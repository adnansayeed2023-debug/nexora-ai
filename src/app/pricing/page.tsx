import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { PricingSection } from "@/components/sections/PricingSection";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for websites, AI chatbots and automation. Monthly or yearly plans with no long-term contracts.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumb="Pricing"
        eyebrow="Pricing"
        title={<>Simple plans, <span className="text-gradient">serious results</span></>}
        description="Transparent pricing with everything included: design, development, hosting setup, AI integration and ongoing support. No hidden fees and no long-term contracts."
      />
      <section className="py-20 sm:py-28">
        <Container>
          <PricingSection />
          <p className="mt-14 flex items-center justify-center gap-2 text-center text-sm text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            30-day satisfaction guarantee on every plan. Need something custom? We offer fixed-price quotes.
          </p>
        </Container>
      </section>
      <section className="bg-mist py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions, answered" description="Still curious? Ask Nova in the chat or reach out to our team." />
          <div className="mt-14">
            <Faq />
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
