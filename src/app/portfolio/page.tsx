import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Case studies of websites, AI assistants, e-commerce stores and web apps built by NEXORA AI.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        crumb="Portfolio"
        eyebrow="Our work"
        title={<>Projects that deliver <span className="text-gradient">real results</span></>}
        description="Explore a selection of websites, AI assistants and web applications we have designed and built for clients around the world."
      />
      <section className="py-20 sm:py-28">
        <Container>
          <PortfolioGrid />
        </Container>
      </section>
      <Testimonials />
      <CtaBand title="Your project could be next" description="Share your idea and we will show you how we would design, build and launch it." />
    </>
  );
}
