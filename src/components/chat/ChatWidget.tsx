"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUp, Bot, MessageCircle, RotateCcw, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChatMarkdown } from "./ChatMarkdown";

type Message = { id: string; role: "user" | "assistant"; content: string; error?: boolean };

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi, I'm Nova, the NEXORA AI assistant. I can explain our services, compare pricing plans or help you find the right page. What brings you here today?",
};

const SUGGESTIONS = [
  "What services do you offer?",
  "Which pricing plan fits a small business?",
  "How can an AI chatbot help my company?",
  "How long does a project take?",
];

/** Opens the chat from anywhere on the site, optionally sending a question. */
export function openChat(prompt?: string) {
  window.dispatchEvent(new CustomEvent("nexora:open-chat", { detail: { prompt } }));
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [notConfigured, setNotConfigured] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => abortRef.current?.abort(), []);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || loading) return;

      const userMsg: Message = { id: crypto.randomUUID(), role: "user", content };
      const assistantId = crypto.randomUUID();
      const history = [...messagesRef.current.filter((m) => m.id !== "welcome" && !m.error), userMsg];

      setMessages((prev) => [...prev, userMsg, { id: assistantId, role: "assistant", content: "" }]);
      setInput("");
      setLoading(true);

      const update = (patch: Partial<Message>) =>
        setMessages((prev) => prev.map((m) => (m.id === assistantId ? { ...m, ...patch } : m)));

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.slice(-20).map(({ role, content }) => ({ role, content })),
          }),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          const data = (await res.json().catch(() => null)) as { error?: string; message?: string } | null;
          if (data?.error === "not_configured") setNotConfigured(true);
          update({
            content: data?.message ?? "Sorry, something went wrong. Please try again.",
            error: true,
          });
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let full = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          full += decoder.decode(value, { stream: true });
          const errorAt = full.indexOf("\u0000ERROR:");
          if (errorAt !== -1) {
            const before = full.slice(0, errorAt).trim();
            const msg = full.slice(errorAt + 7);
            update({ content: before ? `${before}\n\n${msg}` : msg, error: !before });
            return;
          }
          update({ content: full });
        }
        if (!full.trim()) update({ content: "Sorry, I didn't catch that. Could you rephrase?", error: true });
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        update({ content: "Connection problem. Please check your internet and try again.", error: true });
      } finally {
        setLoading(false);
        abortRef.current = null;
      }
    },
    [loading],
  );

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const prompt = (e as CustomEvent<{ prompt?: string }>).detail?.prompt;
      if (prompt) void send(prompt);
    };
    window.addEventListener("nexora:open-chat", onOpen);
    return () => window.removeEventListener("nexora:open-chat", onOpen);
  }, [send]);

  function reset() {
    abortRef.current?.abort();
    setMessages([WELCOME]);
    setLoading(false);
  }

  const lastIsEmptyAssistant =
    loading && messages[messages.length - 1]?.role === "assistant" && !messages[messages.length - 1].content;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-label="Chat with Nova, the NEXORA AI assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-24 z-[60] flex max-h-[calc(100dvh-8rem)] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_30px_80px_-20px_rgb(5_11_26/0.45)] sm:inset-x-auto sm:right-6 sm:w-[400px] sm:max-h-[min(640px,calc(100dvh-8rem))]"
          >
            <header className="relative flex items-center gap-3 overflow-hidden bg-navy-900 px-5 py-4 text-white">
              <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-emerald-500/30 blur-3xl" aria-hidden="true" />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600">
                <Bot className="h-5 w-5" aria-hidden="true" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-navy-900 bg-gold-400" aria-hidden="true" />
              </div>
              <div className="relative flex-1">
                <p className="font-display font-semibold">Nova</p>
                <p className="text-xs text-slate-300">NEXORA AI assistant · Powered by Claude</p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="relative rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                aria-label="Start a new conversation"
                title="New conversation"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="relative rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                aria-label="Close chat"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto bg-mist px-4 py-5" aria-live="polite">
              {messages.map((m) =>
                m.role === "assistant" && !m.content ? null : (
                  <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        m.role === "user"
                          ? "rounded-br-md bg-emerald-500 text-white"
                          : m.error
                            ? "rounded-bl-md border border-amber-200 bg-amber-50 text-amber-900"
                            : "rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-sm"
                      }`}
                    >
                      {m.error && <AlertCircle className="mb-1 h-4 w-4" aria-hidden="true" />}
                      {m.role === "assistant" ? (
                        <ChatMarkdown text={m.content} onNavigate={() => setOpen(false)} />
                      ) : (
                        m.content
                      )}
                    </div>
                  </div>
                ),
              )}

              {lastIsEmptyAssistant && (
                <div className="flex justify-start" aria-label="Nova is typing">
                  <div className="flex gap-1 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3.5 shadow-sm">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-2 w-2 rounded-full bg-emerald-500"
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {messages.length === 1 && (
                <div className="space-y-2 pt-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Popular questions</p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className="rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-emerald-700 transition-colors hover:border-emerald-400 hover:bg-emerald-50"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {notConfigured && (
                <p className="rounded-xl border border-dashed border-slate-300 bg-white p-3 text-xs text-slate-500">
                  Site owner: set <code className="font-mono text-navy-900">ANTHROPIC_API_KEY</code> in your
                  environment (see README) to activate live AI answers.
                </p>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
              className="border-t border-slate-200 bg-white p-3"
            >
              <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-mist p-1.5 focus-within:border-emerald-400">
                <label htmlFor="chat-input" className="sr-only">
                  Type your message
                </label>
                <textarea
                  id="chat-input"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={2000}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send(input);
                    }
                  }}
                  placeholder="Ask about services, pricing..."
                  className="max-h-28 min-h-[40px] flex-1 resize-none bg-transparent px-3 py-2 text-base focus-visible:outline-none sm:text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white transition-colors hover:bg-emerald-600 disabled:bg-slate-300"
                >
                  <ArrowUp className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-center text-[11px] text-slate-400">
                AI answers can contain mistakes. Please confirm important details with our team.
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 z-[60] flex h-15 w-15 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_15px_40px_-10px_rgb(16_185_129/0.8)] sm:right-6 sm:bottom-6"
      >
        {!open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-30" aria-hidden="true" />
        )}
        {open ? <X className="h-6 w-6" aria-hidden="true" /> : <MessageCircle className="h-6 w-6" aria-hidden="true" />}
        {!open && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-400 text-navy-950">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
          </span>
        )}
      </motion.button>
    </>
  );
}
