import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-navy-950 px-5 pt-24 text-center">
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade" aria-hidden="true" />
      <div className="relative">
        <p className="font-display text-8xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white">This page took a wrong turn</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-300">
          The page you are looking for does not exist or has moved. Let&apos;s get you back on track.
        </p>
        <ButtonLink href="/" size="lg" className="mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
