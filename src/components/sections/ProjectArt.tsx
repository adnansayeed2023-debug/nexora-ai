import type { Project } from "@/lib/site";

// Illustrated product mockups drawn in SVG, so the portfolio needs no stock
// photography and every visual is original and license-free.
export function ProjectArt({ project, className = "" }: { project: Project; className?: string }) {
  const [accent, base] = project.palette;
  const id = project.slug;
  return (
    <svg viewBox="0 0 480 300" className={className} role="img" aria-label={`${project.title} interface preview`}>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="480" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor={base} />
          <stop offset="1" stopColor="#050b1a" />
        </linearGradient>
        <linearGradient id={`ac-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={accent} />
          <stop offset="1" stopColor={accent} stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="0.8" cy="0.1" r="0.7">
          <stop stopColor={accent} stopOpacity="0.45" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill={`url(#bg-${id})`} />
      <rect width="480" height="300" fill={`url(#glow-${id})`} />
      <g opacity="0.08" stroke="#fff">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 60} y1="0" x2={i * 60} y2="300" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 60} x2="480" y2={i * 60} />
        ))}
      </g>

      {/* browser window */}
      <g transform="translate(40 52)">
        <rect width="400" height="236" rx="14" fill="#ffffff" />
        <rect width="400" height="26" rx="14" fill="#eef2f7" />
        <rect y="14" width="400" height="12" fill="#eef2f7" />
        <circle cx="16" cy="13" r="4" fill="#f87171" />
        <circle cx="30" cy="13" r="4" fill="#fbbf24" />
        <circle cx="44" cy="13" r="4" fill="#34d399" />
        <rect x="120" y="7" width="160" height="12" rx="6" fill="#ffffff" />

        {project.category === "Web App" ? (
          <g>
            <rect x="0" y="26" width="70" height="214" fill="#0a1628" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x="14" y={46 + i * 22} width={i === 1 ? 42 : 34} height="7" rx="3.5" fill={i === 1 ? accent : "#26467d"} />
            ))}
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${86 + i * 102} 42)`}>
                <rect width="92" height="50" rx="8" fill="#f6f8fb" />
                <rect x="10" y="10" width="34" height="6" rx="3" fill="#cbd5e1" />
                <rect x="10" y="24" width="50" height="12" rx="4" fill={i === 0 ? accent : "#0a1628"} />
              </g>
            ))}
            <rect x="86" y="104" width="296" height="120" rx="10" fill="#f6f8fb" />
            <path d="M100 200 L140 170 L180 182 L220 140 L260 152 L300 118 L340 130 L368 112" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M100 200 L140 170 L180 182 L220 140 L260 152 L300 118 L340 130 L368 112 L368 214 L100 214Z" fill={accent} opacity="0.12" />
          </g>
        ) : project.category === "AI" ? (
          <g>
            <rect x="20" y="42" width="160" height="182" rx="12" fill="#f6f8fb" />
            <rect x="34" y="58" width="80" height="8" rx="4" fill="#0a1628" />
            <rect x="34" y="74" width="120" height="6" rx="3" fill="#cbd5e1" />
            <rect x="34" y="86" width="104" height="6" rx="3" fill="#cbd5e1" />
            <rect x="34" y="110" width="132" height="40" rx="8" fill="#ffffff" stroke="#e2e8f0" />
            <rect x="44" y="122" width="70" height="6" rx="3" fill={accent} />
            <rect x="44" y="134" width="96" height="6" rx="3" fill="#cbd5e1" />
            <rect x="34" y="160" width="132" height="40" rx="8" fill="#ffffff" stroke="#e2e8f0" />
            <rect x="44" y="172" width="56" height="6" rx="3" fill="#0a1628" />
            <rect x="44" y="184" width="86" height="6" rx="3" fill="#cbd5e1" />
            {/* chat panel */}
            <rect x="196" y="42" width="184" height="182" rx="12" fill="#0a1628" />
            <circle cx="216" cy="62" r="9" fill={`url(#ac-${id})`} />
            <rect x="232" y="58" width="60" height="8" rx="4" fill="#ffffff" opacity="0.9" />
            <rect x="210" y="84" width="120" height="30" rx="10" fill="#18305a" />
            <rect x="220" y="94" width="96" height="5" rx="2.5" fill="#cbd5e1" />
            <rect x="220" y="104" width="60" height="5" rx="2.5" fill="#cbd5e1" />
            <rect x="260" y="124" width="106" height="24" rx="10" fill={accent} />
            <rect x="270" y="133" width="80" height="5" rx="2.5" fill="#ffffff" />
            <rect x="210" y="158" width="140" height="30" rx="10" fill="#18305a" />
            <rect x="220" y="168" width="110" height="5" rx="2.5" fill="#cbd5e1" />
            <rect x="220" y="178" width="76" height="5" rx="2.5" fill="#cbd5e1" />
            <rect x="210" y="198" width="156" height="16" rx="8" fill="#26467d" />
          </g>
        ) : project.category === "E-commerce" ? (
          <g>
            <rect x="20" y="40" width="80" height="8" rx="4" fill="#0a1628" />
            <rect x="300" y="38" width="80" height="14" rx="7" fill={accent} />
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${20 + i * 92} 66)`}>
                <rect width="84" height="150" rx="10" fill="#f6f8fb" />
                <rect x="8" y="8" width="68" height="76" rx="8" fill={accent} opacity={0.25 + i * 0.15} />
                <circle cx="42" cy="46" r="18" fill="#ffffff" opacity="0.7" />
                <rect x="8" y="94" width="54" height="6" rx="3" fill="#0a1628" />
                <rect x="8" y="106" width="36" height="6" rx="3" fill="#94a3b8" />
                <rect x="8" y="124" width="68" height="16" rx="8" fill="#0a1628" />
              </g>
            ))}
          </g>
        ) : (
          <g>
            <rect x="0" y="26" width="400" height="128" fill={base} />
            <rect x="0" y="26" width="400" height="128" fill={`url(#glow-${id})`} />
            <rect x="28" y="56" width="170" height="14" rx="7" fill="#ffffff" />
            <rect x="28" y="78" width="130" height="14" rx="7" fill="#ffffff" opacity="0.85" />
            <rect x="28" y="102" width="150" height="6" rx="3" fill="#cbd5e1" opacity="0.7" />
            <rect x="28" y="122" width="74" height="18" rx="9" fill={accent} />
            <rect x="110" y="122" width="64" height="18" rx="9" fill="none" stroke="#ffffff" opacity="0.6" />
            <rect x="236" y="46" width="140" height="92" rx="10" fill={`url(#ac-${id})`} />
            <path d="M250 124 L290 88 L318 110 L340 94 L362 124Z" fill="#ffffff" opacity="0.5" />
            <circle cx="344" cy="68" r="8" fill="#ffffff" opacity="0.7" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${24 + i * 122} 168)`}>
                <rect width="110" height="58" rx="10" fill="#f6f8fb" />
                <rect x="10" y="10" width="18" height="18" rx="6" fill={accent} opacity="0.8" />
                <rect x="10" y="36" width="70" height="6" rx="3" fill="#0a1628" />
                <rect x="10" y="46" width="50" height="5" rx="2.5" fill="#94a3b8" />
              </g>
            ))}
          </g>
        )}
      </g>
    </svg>
  );
}
