import { ArrowRight, CalendarCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { AskNovaButton } from "@/components/chat/AskNovaButton";

export function CtaBand({
  title = "Ready to put AI to work for your business?",
  description = "Book a free 30-minute strategy call. We will review your goals and show you exactly where AI and a better website can save time and grow revenue.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0 bg-grid mask-fade" aria-hidden="true" />
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/25 blur-[100px]" aria-hidden="true" />
            <div className="relative mx-auto max-w-2xl">
              <CalendarCheck className="mx-auto h-10 w-10 text-gold-400" aria-hidden="true" />
              <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">{description}</p>
              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <ButtonLink href="/contact" variant="gold" size="lg">
                  Book a Free Call
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </ButtonLink>
                <AskNovaButton prompt="I'd like help choosing the right solution for my business." />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
