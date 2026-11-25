import { ArrowRight, Bot, Check } from "lucide-react";
import { aiSolutions, projects, services } from "@/lib/site";
import { HomeHero } from "@/components/sections/HomeHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProjectCard } from "@/components/sections/PortfolioGrid";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { AskNovaButton } from "@/components/chat/AskNovaButton";

const brands = ["MediCore", "Luxe Living", "GreenBasket", "FinPulse", "Atlas Legal", "Skyline"];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section aria-label="Clients" className="border-b border-slate-200 bg-white py-10">
        <Container>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Trusted by growing companies across 18 countries
          </p>
          <ul className="mt-6 grid grid-cols-2 items-center gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((b) => (
              <li key={b} className="font-display text-lg font-bold tracking-tight text-slate-300 transition-colors hover:text-navy-700">
                {b}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title={<>Everything you need to <span className="text-emerald-600">lead online</span></>}
            description="From a beautiful first impression to AI that works around the clock, we build the digital foundation your business runs on."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.1}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <StatsBand />

      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade" aria-hidden="true" />
        <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-emerald-500/20 blur-[140px]" aria-hidden="true" />
        <Container className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              dark
              align="left"
              eyebrow="AI solutions"
              title={<>AI that actually <span className="text-gradient">does the work</span></>}
              description="We build practical AI tools trained on your business: assistants that answer customers, qualify leads and process documents, all connected securely to the systems you already use."
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-3">
                {["Answers grounded in your own content", "Secure server-side API integration", "Human handoff when it matters"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-slate-200">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href="/ai-solutions" variant="gold" size="lg">
                  Explore AI Solutions <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <AskNovaButton prompt="How could an AI assistant help a business like mine?" label="Chat with Nova" />
              </div>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {aiSolutions.slice(0, 4).map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:border-emerald-400/40 hover:bg-white/[0.07]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-gold-400">{s.outcome}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Featured work"
              title="Results our clients can measure"
              description="A selection of recent websites, AI assistants and web apps."
            />
            <ButtonLink href="/portfolio" variant="secondary">
              View all projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div className="bg-mist">
        <ProcessSection />
      </div>
      <Testimonials />

      <section className="pt-20 sm:pt-28">
        <Container>
          <Reveal>
            <div className="flex flex-col items-center gap-6 rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-white p-8 text-center sm:p-10 md:flex-row md:text-left">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                <Bot className="h-7 w-7" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h2 className="font-display text-xl font-bold text-navy-900">Have a question right now?</h2>
                <p className="mt-1 text-slate-600">Nova, our AI assistant, can explain our services and pricing in seconds.</p>
              </div>
              <AskNovaButton variant="primary" size="md" label="Ask Nova" />
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
