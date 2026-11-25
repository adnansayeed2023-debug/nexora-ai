"use client";

import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";
import { useState } from "react";
import { plans } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function PricingSection() {
  const [yearly, setYearly] = useState(true);

  return (
    <div>
      <div className="flex items-center justify-center gap-4">
        <span className={`text-sm font-semibold ${!yearly ? "text-navy-900" : "text-slate-500"}`}>Monthly</span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label="Bill yearly"
          onClick={() => setYearly((v) => !v)}
          className={`relative h-8 w-14 rounded-full transition-colors ${yearly ? "bg-emerald-500" : "bg-slate-300"}`}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow ${yearly ? "right-1" : "left-1"}`}
          />
        </button>
        <span className={`text-sm font-semibold ${yearly ? "text-navy-900" : "text-slate-500"}`}>
          Yearly <span className="ml-1 rounded-full bg-gold-300/40 px-2 py-0.5 text-xs text-gold-600">Save 20%</span>
        </span>
      </div>

      <div className="mt-14 grid items-stretch gap-7 lg:grid-cols-3">
        {plans.map((plan, i) => {
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <Reveal key={plan.name} delay={i * 0.1}>
              <article
                className={`relative flex h-full flex-col rounded-3xl p-8 sm:p-10 ${
                  plan.featured
                    ? "bg-navy-900 text-white shadow-2xl shadow-navy-900/30 ring-2 ring-gold-400 lg:-my-4"
                    : "border border-slate-200 bg-white text-navy-900"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy-950">
                    <Crown className="h-3.5 w-3.5" aria-hidden="true" /> Most popular
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
                <p className={`mt-2 ${plan.featured ? "text-slate-300" : "text-slate-600"}`}>{plan.description}</p>
                <p className="mt-8 flex items-end gap-1">
                  <motion.span
                    key={price}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-display text-5xl font-extrabold tracking-tight"
                  >
                    ${price.toLocaleString("en-US")}
                  </motion.span>
                  <span className={`mb-1.5 text-sm ${plan.featured ? "text-slate-400" : "text-slate-500"}`}>/month</span>
                </p>
                <p className={`mt-1 text-xs ${plan.featured ? "text-slate-400" : "text-slate-500"}`}>
                  {yearly ? `Billed $${(price * 12).toLocaleString("en-US")} yearly` : "Billed monthly, cancel anytime"}
                </p>
                <ul className="mt-8 flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          plan.featured ? "bg-emerald-400/20 text-emerald-300" : "bg-emerald-50 text-emerald-600"
                        }`}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className={plan.featured ? "text-slate-200" : "text-slate-700"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={`/contact?plan=${plan.name.toLowerCase()}`}
                  variant={plan.featured ? "gold" : "secondary"}
                  size="lg"
                  className="mt-10 w-full"
                >
                  {plan.cta}
                </ButtonLink>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
