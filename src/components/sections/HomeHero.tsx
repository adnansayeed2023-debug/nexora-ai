"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, CheckCircle2, Sparkles, TrendingUp, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Section";
import { AskNovaButton } from "@/components/chat/AskNovaButton";

const ease = [0.22, 1, 0.36, 1] as const;

function HeroVisual() {
  const reduce = useReducedMotion();
  const float = (delay: number) =>
    reduce ? {} : { animate: { y: [0, -10, 0] }, transition: { duration: 6, repeat: Infinity, delay, ease: "easeInOut" as const } };

  return (
    <div className="relative mx-auto w-full max-w-xl" aria-hidden="true">
      <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-emerald-500/30 via-transparent to-gold-400/20 blur-3xl" />

      {/* Main dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 12 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease }}
        className="rounded-3xl border border-white/10 bg-navy-900/80 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-slate-400">nexora.ai/dashboard</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Leads", value: "1,284", delta: "+32%" },
            { label: "AI chats", value: "8,920", delta: "+58%" },
            { label: "Hours saved", value: "416", delta: "+21%" },
          ].map((m) => (
            <div key={m.label} className="rounded-2xl border border-white/5 bg-white/[0.04] p-3">
              <p className="text-[11px] text-slate-400">{m.label}</p>
              <p className="mt-1 font-display text-lg font-bold text-white">{m.value}</p>
              <p className="text-[11px] font-semibold text-emerald-400">{m.delta}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-2xl border border-white/5 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-300">Conversions this quarter</p>
            <span className="text-[11px] text-gold-400">Live</span>
          </div>
          <div className="mt-4 flex h-28 items-end gap-2">
            {[38, 52, 44, 66, 58, 74, 70, 88, 80, 96, 90, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.8, delay: 0.6 + i * 0.05, ease }}
                className={`flex-1 rounded-t-md ${i === 11 ? "bg-gradient-to-t from-gold-500 to-gold-300" : "bg-gradient-to-t from-emerald-600 to-emerald-400"}`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating chat card */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease }}
        className="absolute -bottom-10 -left-4 w-64 sm:-left-12"
      >
        <motion.div {...float(0)} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-navy-950/30">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white">
              <Bot className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-navy-900">Nova AI</p>
              <p className="text-[10px] text-emerald-600">● Online</p>
            </div>
          </div>
          <p className="mt-3 rounded-xl rounded-tl-sm bg-mist p-2.5 text-[11px] leading-relaxed text-slate-700">
            I found 3 time slots for your demo this week. Shall I book Tuesday at 10 AM?
          </p>
          <div className="mt-2 flex justify-end">
            <span className="rounded-xl rounded-tr-sm bg-emerald-500 px-2.5 py-1.5 text-[11px] text-white">Yes, book it!</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating KPI card */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.1, ease }}
        className="absolute -right-2 -top-14 sm:-right-8"
      >
        <motion.div {...float(1.5)} className="flex items-center gap-3 rounded-2xl border border-gold-300/30 bg-navy-800/90 px-4 py-3 shadow-xl backdrop-blur">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-400/15 text-gold-400">
            <TrendingUp className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[11px] text-slate-400">Revenue growth</p>
            <p className="font-display text-base font-bold text-white">+147%</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-28 pt-32 sm:pt-40 lg:pb-36">
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 -top-20 h-[30rem] w-[30rem] rounded-full bg-emerald-500/25 blur-[140px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-gold-500/15 blur-[140px]" aria-hidden="true" />

      <Container className="relative grid items-center gap-20 lg:grid-cols-2 lg:gap-12">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <Eyebrow dark>AI-powered digital agency</Eyebrow>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-7 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
          >
            Smart websites and AI that <span className="text-gradient">grow your business</span> while you sleep
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300"
          >
            NEXORA AI designs premium websites, intelligent chatbots and automation that capture more leads,
            answer customers instantly and free your team for the work that matters.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <ButtonLink href="/contact" variant="gold" size="lg">
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
            <AskNovaButton label="Try our AI assistant" />
          </motion.div>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400"
          >
            {[
              { icon: CheckCircle2, text: "Free strategy call" },
              { icon: Zap, text: "Launch in weeks, not months" },
              { icon: Sparkles, text: "AI built in from day one" },
            ].map(({ icon: I, text }) => (
              <li key={text} className="flex items-center gap-2">
                <I className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                {text}
              </li>
            ))}
          </motion.ul>
        </div>
        <HeroVisual />
      </Container>
    </section>
  );
}
