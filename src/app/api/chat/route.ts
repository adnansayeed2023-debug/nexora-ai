import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt } from "@/lib/chat-knowledge";

// Server-only route: the API key is read from the environment here and is never
// sent to the browser.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";
const MAX_MESSAGES = 20;
const MAX_CHARS = 2000;

const SYSTEM_PROMPT = buildSystemPrompt();

// Simple per-IP rate limit (best effort; per server instance). For production at
// scale, swap this for a shared store such as Redis or Vercel KV.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 15;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    if (hits.size > 5000) {
      for (const [key, value] of hits) if (value.reset < now) hits.delete(key);
    }
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

type IncomingMessage = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): IncomingMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_MESSAGES) return null;

  const messages: IncomingMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (!text) continue;
    messages.push({ role, content: text });
  }
  // The conversation sent to the API must start and end with a user turn.
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;
  return messages;
}

function json(status: number, error: string, message: string) {
  return Response.json({ error, message }, { status });
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return json(
      503,
      "not_configured",
      "Live AI answers are switched off on this site right now. You can still reach our team on the [Contact](/contact) page.",
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return json(429, "rate_limited", "You are sending messages quickly. Please wait a moment and try again.");
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, "bad_request", "Invalid request body.");
  }
  const messages = parseMessages(body);
  if (!messages) return json(400, "bad_request", "Invalid conversation format.");

  const client = new Anthropic();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const response = client.beta.messages.stream(
          {
            model: MODEL,
            max_tokens: 1024,
            output_config: { effort: "low" },
            // If the primary model declines a request, the API retries it on a
            // suitable fallback model inside the same call.
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            cache_control: { type: "ephemeral" },
            system: SYSTEM_PROMPT,
            messages,
          },
          { signal: request.signal },
        );

        for await (const event of response) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }

        const final = await response.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(
            encoder.encode(
              "\n\nI can't help with that one, but I'm happy to answer questions about our services, pricing or projects.",
            ),
          );
        }
        controller.close();
      } catch (error) {
        let message = "Sorry, I'm having trouble responding right now. Please try again in a moment.";
        if (error instanceof Anthropic.AuthenticationError) {
          console.error("[chat] Invalid ANTHROPIC_API_KEY");
          message = "The assistant is temporarily unavailable. Please reach us through the Contact page.";
        } else if (error instanceof Anthropic.RateLimitError) {
          message = "We're receiving a lot of questions right now. Please try again in a few seconds.";
        } else if (error instanceof Anthropic.APIUserAbortError) {
          controller.close();
          return;
        } else if (error instanceof Anthropic.APIError) {
          console.error(`[chat] API error ${error.status}:`, error.message);
        } else {
          console.error("[chat] Unexpected error:", error);
        }
        controller.enqueue(encoder.encode(`\u0000ERROR:${message}`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
