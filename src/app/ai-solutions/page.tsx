import type { Metadata } from "next";
import { ArrowRight, Brain, Database, Lock, Plug } from "lucide-react";
import { aiSolutions } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { AskNovaButton } from "@/components/chat/AskNovaButton";

export const metadata: Metadata = {
  title: "AI Solutions",
  description:
    "Custom AI chatbots, lead qualification bots, document intelligence and AI automation built securely on your business data.",
  alternates: { canonical: "/ai-solutions" },
};

const architecture = [
  { icon: Database, title: "Your knowledge", text: "Website content, FAQs, documents and product data become the assistant's source of truth." },
  { icon: Lock, title: "Secure server layer", text: "API keys stay on the server. Requests are validated, rate limited and logged." },
  { icon: Brain, title: "Leading AI models", text: "We use proven large language models such as Claude, tuned for your tone and rules." },
  { icon: Plug, title: "Your tools", text: "Connect to CRM, calendar, helpdesk and email so the AI can take real action." },
];

const demoQuestions = [
  "What's the difference between the Starter and Growth plans?",
  "Can you build a chatbot that books appointments?",
  "Show me examples of your AI projects.",
];

export default function AiSolutionsPage() {
  return (
    <>
      <PageHero
        crumb="AI Solutions"
        eyebrow="AI solutions"
        title={<>Practical AI, built around <span className="text-gradient">your business</span></>}
        description="We design AI assistants and automations that solve real problems: answering customers, qualifying leads, processing documents and surfacing insights. Secure, measurable and ready for production."
      >
        <AskNovaButton variant="gold" label="Try the live AI demo" />
        <ButtonLink href="/contact" variant="ghost" size="lg">Plan your AI project</ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Solutions"
            title="AI that pays for itself"
            description="Start with one high-impact use case and expand as results come in."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aiSolutions.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.1}>
                <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-900/10">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-emerald-400 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-navy-900">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-slate-600">{s.description}</p>
                  <p className="mt-6 inline-flex w-fit items-center rounded-full bg-gold-300/30 px-3 py-1 text-sm font-semibold text-gold-600">
                    {s.outcome}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            dark
            eyebrow="How it works"
            title="Secure architecture, end to end"
            description="The same architecture powers Nova, the assistant on this website."
          />
          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {architecture.map(({ icon: I, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1} className="relative">
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7">
                  <span className="font-display text-sm font-bold text-gold-400">0{i + 1}</span>
                  <I className="mt-4 h-8 w-8 text-emerald-400" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
                </div>
                {i < architecture.length - 1 && (
                  <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 text-emerald-400 lg:block" aria-hidden="true" />
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 rounded-[2rem] border border-slate-200 bg-mist p-8 sm:p-12 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">See it for yourself</h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">
                  Nova is a live AI assistant connected to a real language model. Pick a question below or open the
                  chat in the corner to ask anything about our services.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {demoQuestions.map((q) => (
                  <AskNovaButton key={q} prompt={q} label={q} variant="secondary" size="md" />
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand title="Let's find your first AI win" description="In a free 30-minute session we will map your workflows and identify the AI project with the fastest return." />
    </>
  );
}
