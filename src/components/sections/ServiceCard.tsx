import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import type { services } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";

export function ServiceCard({ service, detailed = false }: { service: (typeof services)[number]; detailed?: boolean }) {
  return (
    <article
      id={detailed ? service.slug : undefined}
      className="group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-900/10"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-100 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-600 ring-1 ring-emerald-200 transition-colors group-hover:from-emerald-500 group-hover:to-emerald-600 group-hover:text-white">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
      <h3 className="relative mt-6 font-display text-xl font-bold text-navy-900">{service.title}</h3>
      <p className="relative mt-3 flex-1 leading-relaxed text-slate-600">{service.summary}</p>
      {detailed ? (
        <ul className="relative mt-6 space-y-2.5 border-t border-slate-100 pt-6">
          {service.points.map((p) => (
            <li key={p} className="flex items-center gap-2.5 text-sm text-slate-700">
              <Check className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      ) : (
        <Link
          href={`/services#${service.slug}`}
          className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 after:absolute after:inset-[-200px] after:content-['']"
          aria-label={`Learn more about ${service.title}`}
        >
          Learn more
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
