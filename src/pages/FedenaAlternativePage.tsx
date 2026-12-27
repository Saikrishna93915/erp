import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Download,
  FileCheck2,
  Globe,
  IndianRupee,
  Info,
  ListChecks,
  Scale,
  Smartphone,
  Users,
} from "lucide-react";
import { LandingHero } from "@/components/marketing/LandingHero";
import { CompareTable, StepCards } from "@/components/marketing/LandingBlocks";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { SEO_ROUTES } from "@/content/seoRoutes";
import { useSiteContent } from "@/lib/content";
import { usePageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

const chooseUs = [
  "You have up to 200 students and want to start with a ₹0 subscription.",
  "You are moving from paper registers and need admissions, attendance, fees and exams first.",
  "You want a parent app without paying for a higher plan.",
  "You also need a basic school website.",
];

const chooseFedena = [
  "You need unlimited users on one yearly price.",
  "You need integrations it lists, such as Tally, QuickBooks, Google Meet or BigBlueButton.",
  "You want modules it lists for alumni, placement or custom forms.",
  "You want to buy the product source code.",
];

const switchSteps = [
  { icon: Download, title: "Export your data", text: "Export student, staff, marks and fee records, and keep a safe copy." },
  { icon: ListChecks, title: "List what you use", text: "Write down the modules your staff use every week and ask to see each one in our demo." },
  { icon: FileCheck2, title: "Test one class", text: "Ask us which of your files can be imported, and test with one class first." },
  { icon: CalendarClock, title: "Switch between terms", text: "Plan the change between terms, not during exams or fee collection." },
];

function PriceCard({ name, plan, price, unit, note, ours }: { name: string; plan: string; price: string; unit: string; note: string; ours?: boolean }) {
  return (
    <div className={cn("flex flex-col rounded-3xl border p-6 shadow-soft", ours ? "border-purple-300 bg-gradient-to-b from-purple-50 to-white ring-2 ring-purple-600/15" : "border-slate-200 bg-white")}>
      <p className={cn("text-xs font-bold uppercase tracking-wider", ours ? "text-purple-700" : "text-slate-600")}>{name}</p>
      <h3 className="mt-1 text-base font-extrabold text-navy-900">{plan}</h3>
      <p className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900">{price}</p>
      <p className="text-sm font-semibold text-slate-600">{unit}</p>
      <p className="mt-4 border-t border-ink/10 pt-4 text-sm leading-6 text-slate-600">{note}</p>
    </div>
  );
}

function ChoiceCard({ title, items, ours, children }: { title: string; items: string[]; ours?: boolean; children?: ReactNode }) {
  return (
    <div className={cn("flex flex-col rounded-3xl border p-7 shadow-soft sm:p-8", ours ? "border-purple-400/30 bg-gradient-to-br from-navy-950 via-[#181138] to-navy-950 text-white" : "border-purple-100 bg-white")}>
      <h3 className={cn("text-2xl font-extrabold", ours ? "text-white" : "text-navy-900")}>{title}</h3>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item} className={cn("flex items-start gap-3 text-base leading-7", ours ? "text-purple-100/85" : "text-slate-600")}>
            <CheckCircle2 className={cn("mt-1 h-5 w-5 shrink-0", ours ? "text-emerald-400" : "text-slate-500")} />
            {item}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

// Fedena facts come from its own public pages. Re-check them and update this date together.
const CHECKED_ON = "27 December 2026";

export default function FedenaAlternativePage() {
  const route = SEO_ROUTES.fedenaAlternative;
  const { plans, site } = useSiteContent();
  const free = plans.find((plan) => plan.id === "free")!;
  const silver = plans.find((plan) => plan.id === "silver")!;

  usePageMeta({ title: route.title, description: route.description, path: route.canonicalPath });

  const rows = [
    ["Free plan", `Yes, ${free.limits.students.toLowerCase()} students`, "No free plan listed on its pricing page"],
    ["Lowest paid price", `₹${silver.annual?.toLocaleString("en-IN")} per year (Silver, proposed starting price)`, "₹50,000 + GST per year (Standard, web app only)"],
    ["Lowest listed price with mobile app", "Parent app included in the Free plan, with core alerts", "₹90,000 + GST per year (Standard, web and mobile app)"],
    ["Users", `Limited by plan: ${free.limits.staff} on Free, ${silver.limits.staff} on Silver`, "Unlimited users on all listed plans"],
    ["Training", "Guided onboarding", "One-to-one online training"],
    ["School website", "Standard school website with no development charge; domain paid separately", "Not listed as a plan inclusion on its pricing page"],
    ["Source code", "Not offered in our listed plans", "Included in the Enterprise plan"],
  ];

  return (
    <>
      <LandingHero
        breadcrumb="Fedena Alternative"
        eyebrow="Side-by-side comparison"
        title={route.h1}
        highlight="Start at ₹0 and pay more only when you grow."
        description="Fedena is a long-established school ERP with a wide module list. IEP Schools is a lower-cost option for smaller Indian schools. Here is how the two compare."
        points={[
          { icon: IndianRupee, title: "₹0 to start", note: "Up to 200 students", accent: "emerald" },
          { icon: Smartphone, title: "Parent app", note: "In the Free plan", accent: "purple" },
          { icon: Globe, title: "School website", note: "₹0 development fee", accent: "fuchsia" },
        ]}
        checks={["Prices from public pages", "Says where Fedena is better"]}
        image="/media/hero-school-plans.webp"
        imageAlt="Illustration of a school connected to cloud software, plans and reports"
        badges={[
          { icon: Scale, title: "Honest comparison", note: `Checked ${CHECKED_ON}`, accent: "purple" },
          { icon: Users, title: "Built for small schools", note: "Upgrade when you grow", accent: "emerald" },
        ]}
      >
        <Button to="/contact?topic=demo" size="lg">
          <CalendarDays className="h-4 w-4" />
          Book a demo
        </Button>
        <Button to="/free-school-erp" variant="light" size="lg">See the Free plan</Button>
      </LandingHero>

      <Section tone="light" className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Price at a glance"
            title="What You Pay Each Year"
            description="The plans have different limits and modules, so compare the details below as well."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <PriceCard ours name="IEP Schools" plan="Free" price="₹0" unit="subscription" note={`${free.limits.students} students, ${free.limits.staff}.`} />
            <PriceCard ours name="IEP Schools" plan="Silver" price={`₹${silver.annual?.toLocaleString("en-IN")}`} unit="per year, proposed starting price" note={`${silver.limits.students} students, ${silver.limits.staff}.`} />
            <PriceCard name="Fedena" plan="Standard, web only" price="₹50,000" unit="+ GST per year" note="Unlimited users. No mobile app." />
            <PriceCard name="Fedena" plan="Standard, web and mobile" price="₹90,000" unit="+ GST per year" note="Unlimited users with the mobile app." />
          </div>
        </div>
      </Section>

      <Section tone="white" className="py-16 sm:py-24">
        <div className="container-x max-w-5xl">
          <SectionHeading eyebrow="Detailed comparison" title="IEP Schools and Fedena Compared" />
          <CompareTable label="What to compare" ours="IEP Schools" theirs="Fedena" rows={rows} />
          <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-purple-100 bg-purple-50/40 p-4 text-sm leading-6 text-slate-700">
            <Info className="mt-1 h-4 w-4 shrink-0 text-purple-600" />
            <span>
              Fedena details are from its{" "}
              <a className="font-bold text-purple-700 underline" href="https://fedena.com/pricing-and-plans" target="_blank" rel="noopener noreferrer">public pricing page</a>, checked on {CHECKED_ON}. Prices and features can change, so confirm them with Fedena. {site.pricingDisclaimer}
            </span>
          </p>
        </div>
      </Section>

      <Section tone="tint" className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Which one fits you" title="Choose What Suits Your School" />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <ChoiceCard ours title="Choose IEP Schools if" items={chooseUs}>
              <Button to="/free-school-erp" variant="light" className="mt-8 self-start">
                See the Free plan
                <ArrowRight className="h-4 w-4" />
              </Button>
            </ChoiceCard>
            <ChoiceCard title="Choose Fedena if" items={chooseFedena} />
          </div>
        </div>
      </Section>

      <Section tone="white" className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Switching"
            title="Before You Switch From Fedena"
            description="Four steps that protect your records."
          />
          <StepCards steps={switchSteps} />
          <p className="mt-10 text-center text-base leading-7 text-slate-600">
            See the <Link className="font-bold text-purple-700 underline" to="/features">full IEP Schools feature list</Link> or <Link className="font-bold text-purple-700 underline" to="/pricing">compare our plans</Link>.
          </p>
          <p className="mt-6 text-center text-xs leading-5 text-slate-600">
            Fedena is a product of Foradian Technologies. IEP Schools is not affiliated with or endorsed by Fedena or Foradian Technologies.
          </p>
        </div>
      </Section>

      <CtaBand secondary="pricing" />
    </>
  );
}
