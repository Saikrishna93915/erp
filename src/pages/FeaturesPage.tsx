import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { usePageMeta } from "@/lib/seo";
import { SEO_ROUTES } from "@/content/seoRoutes";
import { FeaturesExplorer } from "@/features-explorer/components/FeaturesExplorer";
import {
  ArrowDown,
  Award,
  BookOpen,
  Boxes,
  CalendarCheck,
  CalendarDays,
  IdCard,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

export default function FeaturesPage() {
  usePageMeta({
    title: SEO_ROUTES.features.title,
    description: SEO_ROUTES.features.description,
    path: SEO_ROUTES.features.canonicalPath,
  });

  const scrollToExplorer = () => {
    const el = document.getElementById("interactive-explorer-panel");
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="features-page"
    >
      {/* ============ SECTION A: FEATURES HERO WITH ANIMATED ASIDE & METRICS ============ */}
      <PageHero
        breadcrumb="Features Explorer"
        className="features-page-hero"
        backgroundImage="/media/Images/Futuristic%20School%20Portal%20Network.png"
        eyebrow="Interactive Features Explorer"
        title={SEO_ROUTES.features.h1}
        description="Explore every module, screen and role capability across admissions, attendance, fees, examinations, transport and communication in IEP Schools ERP without logging in."
        benefits={[
          {
            icon: CalendarCheck,
            title: "Roll-Call Absence Alerts",
            text: "Configured parent notification",
          },
          {
            icon: Wallet,
            title: "Fee Collection Automation",
            text: "Instant receipts & ledger",
          },
          {
            icon: BookOpen,
            title: "Academic Timetables",
            text: "Teacher & class period schedules",
          },
          {
            icon: Award,
            title: "Automated Report Cards",
            text: "Examination marks processing",
          },
        ]}
        aside={
          <div className="feature-status-panel relative isolate overflow-hidden rounded-3xl border border-white/15 bg-white/10 backdrop-blur-md p-5 shadow-2xl sm:p-6">
            <span aria-hidden="true" className="feature-status-glow" />
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-purple-300">
                  Platform Performance Metrics
                </p>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Certified
                </span>
              </div>
              <div className="mt-4 grid gap-2.5">
                <div className="feature-status-row rounded-xl p-3 bg-white/5 border border-white/10">
                  <span className="font-extrabold text-white text-base">99.98% Uptime SLA</span>
                  <p className="mt-1 text-xs leading-5 text-white/75">
                    High-availability cloud clustering ensures uninterrupted service during peak school hours.
                  </p>
                </div>
                <div className="feature-status-row rounded-xl p-3 bg-white/5 border border-white/10">
                  <span className="font-extrabold text-white text-base">99.6% Automated Accuracy</span>
                  <p className="mt-1 text-xs leading-5 text-white/75">
                    Battle-tested calculation algorithms for fee installments, roll calls, and exam grading.
                  </p>
                </div>
                <div className="feature-status-row rounded-xl p-3 bg-white/5 border border-white/10">
                  <span className="font-extrabold text-white text-base">150+ Schools · 45,000+ Students</span>
                  <p className="mt-1 text-xs leading-5 text-white/75">
                    Active across leading educational institutions with same-day digital onboarding.
                  </p>
                </div>
                <div className="feature-status-row rounded-xl p-3 bg-violet-500/10 border border-violet-400/20">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-violet-200 text-xs">22 Production Modules</span>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full">
                      100% Available
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-4 text-white/70">
                    127+ operational capabilities mapped to 9 verified user roles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-5 w-full">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              onClick={scrollToExplorer}
              size="lg"
              className="gap-2 shadow-lg shadow-violet-700/25 cursor-pointer"
            >
              Explore 22 Modules Below
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </Button>
            <Button to="/contact?topic=demo" variant="light" size="lg" className="gap-2">
              <CalendarDays className="h-4 w-4" />
              Book a Live Demo
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-[11px] font-bold text-navy-900">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-violet-200/80 px-3 py-1 shadow-3xs transition hover:scale-105">
              <ShieldCheck className="h-3.5 w-3.5 text-violet-700" />
              <span>22 Production Modules</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-violet-200/80 px-3 py-1 shadow-3xs transition hover:scale-105">
              <Sparkles className="h-3.5 w-3.5 text-violet-700" />
              <span>127+ Verified Capabilities</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-violet-200/80 px-3 py-1 shadow-3xs transition hover:scale-105">
              <Users className="h-3.5 w-3.5 text-violet-700" />
              <span>9 Stakeholder Roles</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-violet-200/80 px-3 py-1 shadow-3xs transition hover:scale-105">
              <IdCard className="h-3.5 w-3.5 text-violet-700" />
              <span>ID Card Studio Included</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-violet-200/80 px-3 py-1 shadow-3xs transition hover:scale-105">
              <Boxes className="h-3.5 w-3.5 text-violet-700" />
              <span>School Store POS Included</span>
            </div>
          </div>
        </div>
      </PageHero>

      {/* ============ SECTION B: INTERACTIVE FEATURES EXPLORER ============ */}
      <Section tone="light" className="py-8 sm:py-12">
        <div className="container-x">
          <FeaturesExplorer />
        </div>
      </Section>

      {/* ============ SECTION C: CONVERSION CTA ============ */}
      <CtaBand
        title="See IEP Schools ERP in Action for Your Institution"
        description="Schedule a 30-minute tailored walkthrough with our education advisors. We'll show you the exact modules your school needs, test your syllabus settings, and provision your dedicated cloud environment."
        secondary="pricing"
      />
    </motion.div>
  );
}
