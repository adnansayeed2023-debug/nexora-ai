"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { services } from "@/lib/site";
import { Button } from "@/components/ui/Button";

type Fields = { name: string; email: string; company: string; service: string; budget: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const BUDGETS = ["Under $1,000", "$1,000 to $5,000", "$5,000 to $15,000", "$15,000+"];

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  return e;
}

const inputCls =
  "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-navy-900 placeholder:text-slate-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15";

export function ContactForm() {
  const params = useSearchParams();
  const plan = params.get("plan");
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: plan ? `I'm interested in the ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan. ` : "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerError("");
    const honeypot = (new FormData(e.currentTarget).get("website") as string) || "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "contact", ...fields, website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("sent");
    } catch (err) {
      setServerError((err as Error).message);
      setStatus("error");
    }
  }

  const field = (k: keyof Fields) => ({
    id: `contact-${k}`,
    value: fields[k],
    onChange: set(k),
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
    className: `${inputCls} ${errors[k] ? "border-red-400" : "border-slate-200"}`,
  });

  const errorText = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-1.5 text-sm text-red-600">
        {errors[k]}
      </p>
    ) : null;

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex min-h-[480px] flex-col items-center justify-center text-center"
          role="status"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle2 className="h-10 w-10 text-emerald-500" aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-display text-2xl font-bold text-navy-900">Message received!</h3>
          <p className="mt-3 max-w-sm text-slate-600">
            Thanks, {fields.name.split(" ")[0]}. A member of our team will reply within one business day.
          </p>
          <Button
            variant="secondary"
            className="mt-8"
            onClick={() => {
              setFields({ name: "", email: "", company: "", service: "", budget: "", message: "" });
              setStatus("idle");
            }}
          >
            Send another message
          </Button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} noValidate className="space-y-5" exit={{ opacity: 0 }}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="text-sm font-semibold text-navy-900">
                Full name <span className="text-red-500">*</span>
              </label>
              <input type="text" autoComplete="name" placeholder="Jane Cooper" {...field("name")} />
              {errorText("name")}
            </div>
            <div>
              <label htmlFor="contact-email" className="text-sm font-semibold text-navy-900">
                Work email <span className="text-red-500">*</span>
              </label>
              <input type="email" autoComplete="email" placeholder="jane@company.com" {...field("email")} />
              {errorText("email")}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-company" className="text-sm font-semibold text-navy-900">
                Company
              </label>
              <input type="text" autoComplete="organization" placeholder="Company name" {...field("company")} />
            </div>
            <div>
              <label htmlFor="contact-service" className="text-sm font-semibold text-navy-900">
                Service needed
              </label>
              <select {...field("service")}>
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Not sure yet">Not sure yet</option>
              </select>
            </div>
          </div>
          <fieldset>
            <legend className="text-sm font-semibold text-navy-900">Estimated budget</legend>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {BUDGETS.map((b) => (
                <label
                  key={b}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-sm font-medium transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-emerald-500 ${
                    fields.budget === b
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="budget"
                    value={b}
                    checked={fields.budget === b}
                    onChange={set("budget")}
                    className="sr-only"
                  />
                  {b}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="contact-message" className="text-sm font-semibold text-navy-900">
              Project details <span className="text-red-500">*</span>
            </label>
            <textarea rows={5} placeholder="Tell us about your goals, timeline and current website..." {...field("message")} />
            {errorText("message")}
          </div>
          {/* Honeypot for spam bots, hidden from people and screen readers */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          {status === "error" && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              {serverError}
            </p>
          )}
          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...
              </>
            ) : (
              <>
                Send message <Send className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
          <p className="text-xs text-slate-500">We reply within one business day. Your details are never shared.</p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
