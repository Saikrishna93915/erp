import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ChevronRight, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Accent = "purple" | "emerald" | "fuchsia";

const accents: Record<Accent, { icon: string; note: string; border: string }> = {
  purple: { icon: "bg-purple-500/20 text-purple-300", note: "text-purple-200/80", border: "border-purple-400/30" },
  emerald: { icon: "bg-emerald-500/20 text-emerald-300", note: "text-emerald-200/80", border: "border-emerald-400/30" },
  fuchsia: { icon: "bg-fuchsia-500/20 text-fuchsia-300", note: "text-fuchsia-200/80", border: "border-fuchsia-400/30" },
};

export interface HeroPoint {
  icon: LucideIcon;
  title: string;
  note: string;
  accent: Accent;
}

/** Split hero with framed artwork, in the same style as the Pricing page hero. */
export function LandingHero({
  breadcrumb,
  eyebrow,
  title,
  highlight,
  description,
  points,
  checks,
  image,
  imageAlt,
  badges,
  children,
}: {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  points: HeroPoint[];
  checks: string[];
  image: string;
  imageAlt: string;
  /** Up to two cards that float over the artwork: top left, then bottom right. */
  badges: HeroPoint[];
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-16 pt-24 text-white sm:pb-20 lg:pb-24 lg:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-purple-600/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-[600px] w-[600px] rounded-full bg-indigo-600/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/3 h-[450px] w-[450px] rounded-full bg-fuchsia-600/15 blur-3xl" />

      <div className="container-x relative z-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
          <Link to="/" className="transition-colors hover:text-white">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-white/85">{breadcrumb}</span>
        </nav>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 xl:gap-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-purple-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-purple-300" />
              {eyebrow}
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              {title}
            </h1>
            <p className="mt-3 bg-gradient-to-r from-[#A78BFA] via-[#C084FC] to-[#F472B6] bg-clip-text text-lg font-extrabold text-transparent sm:text-2xl">
              {highlight}
            </p>
            <p className="mt-5 text-base leading-7 text-purple-100/80 sm:text-lg sm:leading-8">
              {description}
            </p>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
              {points.map((point) => (
                <div key={point.title} className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-sm">
                  <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl", accents[point.accent].icon)}>
                    <point.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-tight text-white">{point.title}</p>
                    <p className={cn("mt-0.5 text-xs", accents[point.accent].note)}>{point.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">{children}</div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-purple-200/80">
              {checks.map((check) => (
                <span key={check} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {check}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="rounded-[26px] border border-purple-400/30 bg-navy-900/80 p-2.5 shadow-[0_30px_90px_rgba(0,0,0,0.7),0_0_50px_rgba(103,56,245,0.25)] backdrop-blur-md">
              <img src={image} alt={imageAlt} className="aspect-[16/10] w-full rounded-2xl object-cover object-right" />
            </div>
            {badges.map((badge, index) => (
              <div
                key={badge.title}
                className={cn(
                  "absolute hidden items-center gap-2.5 rounded-2xl border bg-navy-950/90 px-3.5 py-2.5 shadow-lift backdrop-blur-md animate-float motion-reduce:animate-none sm:flex",
                  accents[badge.accent].border,
                  index === 0 ? "-top-5 left-5" : "-bottom-5 right-5 [animation-delay:2s]",
                )}
              >
                <span className={cn("grid h-8 w-8 place-items-center rounded-xl", accents[badge.accent].icon)}>
                  <badge.icon className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-sm font-bold leading-tight text-white">{badge.title}</span>
                  <span className={cn("text-xs", accents[badge.accent].note)}>{badge.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
