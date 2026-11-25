import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { AskNovaButton } from "@/components/chat/AskNovaButton";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free strategy call with NEXORA AI or send us a message about your website, AI or automation project.",
  alternates: { canonical: "/contact" },
};

const details = [
  { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Call us", value: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
  { icon: MapPin, label: "Visit us", value: site.address },
  { icon: Clock, label: "Office hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact"
        title={<>Let&apos;s build something <span className="text-gradient">remarkable</span></>}
        description="Tell us about your project and we will get back to you within one business day with ideas, a timeline and a clear quote."
      />
      <section className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="space-y-4">
              {details.map(({ icon: I, label, value, href }) => (
                <div key={label} className="flex gap-4 rounded-3xl border border-slate-200 bg-white p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <I className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-500">{label}</p>
                    {href ? (
                      <a href={href} className="mt-0.5 block break-words font-semibold text-navy-900 hover:text-emerald-700">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-semibold text-navy-900">{value}</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="rounded-3xl bg-navy-900 p-7 text-white">
                <h2 className="font-display text-lg font-bold">Need a quick answer?</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Our AI assistant can answer questions about services, pricing and timelines instantly.
                </p>
                <div className="mt-5">
                  <AskNovaButton size="md" label="Chat with Nova" />
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-navy-900/5 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-navy-900">Start your project</h2>
              <p className="mt-2 text-slate-600">Fields marked * are required.</p>
              <div className="mt-8">
                <Suspense fallback={null}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
