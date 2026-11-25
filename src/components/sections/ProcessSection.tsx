import { processSteps } from "@/lib/site";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessSection() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title="A clear process from idea to launch"
          description="No black boxes. You see progress every week and approve every milestone."
        />
        <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent lg:block" aria-hidden="true" />
          {processSteps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <div className="relative h-full rounded-3xl border border-slate-200 bg-white p-7">
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 font-display text-xl font-bold text-gold-400 shadow-lg shadow-navy-900/20">
                  0{i + 1}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-navy-900">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
