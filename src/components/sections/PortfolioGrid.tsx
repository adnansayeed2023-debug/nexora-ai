"use client";

import { AnimatePresence, motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { useState } from "react";
import { projects, type Project } from "@/lib/site";
import { ProjectArt } from "./ProjectArt";

const FILTERS = ["All", "Website", "AI", "E-commerce", "Web App"] as const;

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/10">
      <div className="relative overflow-hidden">
        <ProjectArt project={project} className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy-900 backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="text-sm font-semibold text-emerald-600">{project.client}</p>
        <h3 className="mt-1.5 font-display text-xl font-bold text-navy-900">{project.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-slate-600">{project.summary}</p>
        <ul className="mt-5 space-y-2">
          {project.results.map((r) => (
            <li key={r} className="flex items-center gap-2 text-sm font-medium text-navy-800">
              <TrendingUp className="h-4 w-4 text-gold-500" aria-hidden="true" />
              {r}
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5" aria-label="Technologies">
          {project.stack.map((t) => (
            <li key={t} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-slate-600">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function PortfolioGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              filter === f
                ? "bg-navy-900 text-white shadow-lg shadow-navy-900/20"
                : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-400 hover:text-emerald-700"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="sr-only" role="status">
        Showing {visible.length} projects
      </p>
    </div>
  );
}
