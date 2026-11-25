import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nx-g" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="#0a1628" />
      <path d="M11 29V11l18 18V11" stroke="url(#nx-g)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="29" cy="11" r="3" fill="#e8c25a" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="NEXORA AI home">
      <LogoMark />
      <span className={`font-display text-lg font-extrabold tracking-tight ${dark ? "text-white" : "text-navy-900"}`}>
        NEXORA<span className="text-emerald-500"> AI</span>
      </span>
    </Link>
  );
}
