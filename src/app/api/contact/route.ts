// Receives contact-form and newsletter submissions.
// Validates input on the server, then forwards it to CONTACT_WEBHOOK_URL when set
// (for example a Zapier, Make, Slack or Formspree webhook). Without a webhook it
// logs the submission so the form still works in local development.
export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Submission =
  | { kind: "newsletter"; email: string }
  | {
      kind: "contact";
      name: string;
      email: string;
      company: string;
      service: string;
      budget: string;
      message: string;
    };

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot field: real users never fill it in.
  if (str(body.website, 200)) return Response.json({ ok: true });

  const email = str(body.email, 254);
  if (!EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Please provide a valid email address." }, { status: 422 });
  }

  let submission: Submission;
  if (body.kind === "newsletter") {
    submission = { kind: "newsletter", email };
  } else {
    const name = str(body.name, 120);
    const message = str(body.message, 5000);
    if (name.length < 2 || message.length < 10) {
      return Response.json(
        { ok: false, error: "Please include your name and a message of at least 10 characters." },
        { status: 422 },
      );
    }
    submission = {
      kind: "contact",
      name,
      email,
      company: str(body.company, 160),
      service: str(body.service, 80),
      budget: str(body.budget, 40),
      message,
    };
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...submission, receivedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (error) {
      console.error("[contact] Failed to forward submission:", error);
      return Response.json(
        { ok: false, error: "We couldn't send your message. Please email us directly." },
        { status: 502 },
      );
    }
  } else {
    console.info("[contact] New submission (set CONTACT_WEBHOOK_URL to forward it):", submission.kind, email);
  }

  return Response.json({ ok: true });
}
