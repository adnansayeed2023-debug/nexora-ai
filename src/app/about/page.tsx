import type { Metadata } from "next";
import { Award, Globe2, HeartHandshake, Users } from "lucide-react";
import { team, values } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet NEXORA AI, a team of engineers, designers and AI specialists helping businesses grow with smart websites and practical AI.",
  alternates: { canonical: "/about" },
};

const gradients = [
  "from-emerald-400 to-emerald-700",
  "from-gold-300 to-gold-600",
  "from-navy-600 to-navy-900",
  "from-emerald-300 to-navy-700",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About NEXORA AI"
        title={<>We turn technology into <span className="text-gradient">business growth</span></>}
        description="NEXORA AI was founded on a simple belief: every business deserves world-class digital tools, not just the largest enterprises. We combine engineering, design and applied AI to make that happen."
      >
        <ButtonLink href="/contact" variant="gold" size="lg">Work with us</ButtonLink>
        <ButtonLink href="/portfolio" variant="ghost" size="lg">See our work</ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Users, label: "Specialists", value: "25+" },
                  { icon: Globe2, label: "Countries served", value: "18" },
                  { icon: Award, label: "Industry awards", value: "9" },
                  { icon: HeartHandshake, label: "Client retention", value: "92%" },
                ].map(({ icon: I, label, value }, i) => (
                  <div
                    key={label}
                    className={`rounded-3xl p-7 ${i === 1 || i === 2 ? "bg-navy-900 text-white" : "border border-slate-200 bg-white"} ${i % 2 ? "translate-y-8" : ""}`}
                  >
                    <I className={`h-7 w-7 ${i === 1 || i === 2 ? "text-gold-400" : "text-emerald-500"}`} aria-hidden="true" />
                    <p className="mt-6 font-display text-4xl font-extrabold">{value}</p>
                    <p className={`mt-1 text-sm ${i === 1 || i === 2 ? "text-slate-300" : "text-slate-500"}`}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="Built by builders, for business owners"
            />
            <Reveal delay={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              <p>
                We started NEXORA AI after years of building software for large tech companies and watching small and
                mid-sized businesses struggle with slow websites, scattered tools and no time to adopt AI.
              </p>
              <p>
                Today our distributed team of engineers, designers and AI specialists partners with clinics, retailers,
                law firms, real estate agencies and startups across 18 countries. Our mission is to make premium
                technology practical, affordable and measurable.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Our values" title="What guides every project" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <Icon name={v.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold text-navy-900">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="The people behind your project"
            description="You work directly with senior specialists, never a rotating cast of juniors."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.1}>
                <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white text-center">
                  <div className={`relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${gradients[i % gradients.length]}`}>
                    <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
                    <span className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/40 bg-white/15 font-display text-3xl font-extrabold text-white backdrop-blur transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
                      {m.initials}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-navy-900">{m.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">{m.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <StatsBand />
      <Testimonials />
      <CtaBand />
    </>
  );
}
