import type { Metadata } from "next";
import { Gauge, Lock, MonitorSmartphone, Search } from "lucide-react";
import { services } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { AskNovaButton } from "@/components/chat/AskNovaButton";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, UI/UX design, AI chatbots, business automation, e-commerce and SEO services from NEXORA AI.",
  alternates: { canonical: "/services" },
};

const standards = [
  { icon: Gauge, title: "90+ Lighthouse scores", text: "Optimized images, code splitting and edge caching on every build." },
  { icon: MonitorSmartphone, title: "Fully responsive", text: "Designed mobile-first and tested on phones, tablets and desktops." },
  { icon: Search, title: "SEO-ready structure", text: "Semantic HTML, metadata, sitemaps and structured data included." },
  { icon: Lock, title: "Secure by design", text: "Server-side secrets, input validation and HTTPS everywhere." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Our services"
        title={<>Digital services that <span className="text-gradient">move the needle</span></>}
        description="Choose a single service or combine them into one growth engine. Every engagement includes strategy, design, development and ongoing support."
      >
        <ButtonLink href="/contact" variant="gold" size="lg">Get a free quote</ButtonLink>
        <AskNovaButton prompt="Which of your services would you recommend for a growing small business?" label="Ask which service fits" />
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What we offer"
            title="Six ways we help you grow"
            description="Each service is delivered by senior specialists and built on the same modern, scalable foundation."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.1}>
                <ServiceCard service={s} detailed />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-20 sm:py-24">
        <Container>
          <SectionHeading dark eyebrow="Our standards" title="Quality built into every project" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {standards.map(({ icon: I, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7">
                  <I className="h-8 w-8 text-gold-400" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-400">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSection />
      <CtaBand title="Not sure which service you need?" description="Tell us about your business and goals. We will recommend the right mix and give you a clear, fixed quote." />
    </>
  );
}
