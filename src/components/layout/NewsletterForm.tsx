"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "done" | "error">("idle");

  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState("error");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "newsletter", email }),
      });
      if (!res.ok) throw new Error();
      setState("done");
      setEmail("");
    } catch {
      setState("error");
    } finally {
      setBusy(false);
    }
  }

  if (state === "done") {
    return (
      <p className="mt-6 flex items-center gap-2 text-sm text-emerald-400" role="status">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Thanks! You are on the list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 max-w-sm" noValidate>
      <label htmlFor="newsletter" className="text-sm font-semibold text-white">
        Monthly AI insights for business owners
      </label>
      <div className="mt-3 flex rounded-full border border-white/15 bg-white/5 p-1 focus-within:border-emerald-400">
        <input
          id="newsletter"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          placeholder="you@company.com"
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? "newsletter-error" : undefined}
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus-visible:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          disabled={busy}
          className="rounded-full bg-emerald-500 p-2.5 text-white transition-colors hover:bg-emerald-600"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {state === "error" && (
        <p id="newsletter-error" className="mt-2 text-xs text-red-400">
          Please enter a valid email address and try again.
        </p>
      )}
    </form>
  );
}
