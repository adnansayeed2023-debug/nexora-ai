import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  crumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  crumb: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-36 sm:pb-24 sm:pt-44">
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-gold-500/15 blur-[120px]" aria-hidden="true" />
      <Container className="relative">
        <Reveal className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-slate-400">
            <Link href="/" className="hover:text-emerald-400">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-slate-200" aria-current="page">
              {crumb}
            </span>
          </nav>
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p>
          {children && <div className="mt-9 flex flex-wrap gap-4">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
