import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Bus,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  GraduationCap,
  Globe,
  HardDrive,
  Headphones,
  IndianRupee,
  Info,
  KeyRound,
  MessageCircle,
  PhoneCall,
  Plug,
  Rocket,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { LandingHero } from "@/components/marketing/LandingHero";
import { CompareTable, IconCard, StepCards } from "@/components/marketing/LandingBlocks";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { comparisonRows } from "@/content/plans";
import { SEO_ROUTES } from "@/content/seoRoutes";
import { useSiteContent } from "@/lib/content";
import { usePageMeta, useStructuredData } from "@/lib/seo";

const included = [
  { icon: UserPlus, title: "Admissions and students", text: "Register students, handle admission enquiries at a basic desk and keep student records in one place." },
  { icon: CalendarCheck, title: "Attendance", text: "Take roll-call online and keep a digital attendance register." },
  { icon: Wallet, title: "Fee collection", text: "Collect fees at the cashier counter and print receipts." },
  { icon: GraduationCap, title: "Exams and grading", text: "Basic academic management, exam grading and marksheets." },
  { icon: Smartphone, title: "Parent mobile app", text: "Parents get core alerts and attendance notices on their phone." },
  { icon: KeyRound, title: "Role-based logins", text: "Separate access for Admin, Principal, Teacher and Cashier." },
  { icon: Cloud, title: "Cloud hosting", text: "6 GB RAM and 10 GB storage allocation, with unlimited bandwidth under the fair-use policy." },
  { icon: Globe, title: "School website", text: "A basic school website with no development charge for eligible schools. You pay for the domain." },
  { icon: Headphones, title: "Guided onboarding", text: "Our team helps with standard setup and configuration." },
];

const extraCosts = [
  { icon: Globe, title: "Domain name", text: "Registration and yearly renewal are paid to the domain registrar." },
  { icon: MessageCircle, title: "Automated SMS and WhatsApp", text: "Automated parent SMS and WhatsApp alerts start with the Silver plan." },
  { icon: Bus, title: "Staff and driver apps", text: "Free plan staff use the web ERP. Mobile access for supported roles starts with Silver, and the full staff and driver app with Advanced." },
  { icon: TrendingUp, title: "Higher limits", text: "More students, staff logins or storage than the Free plan allows needs a paid plan." },
  { icon: Plug, title: "Third-party services", text: "Services you choose to buy from other companies are billed by them." },
];

const steps = [
  { icon: PhoneCall, title: "Contact us", text: "Send the form or a WhatsApp message with your school's name and student count." },
  { icon: ClipboardCheck, title: "We review your needs", text: "We check your school size and modules, and tell you honestly if the Free plan fits." },
  { icon: Building2, title: "We set up your school", text: "Our team guides you through onboarding and standard configuration." },
  { icon: Rocket, title: "Your staff start", text: "Begin with student records and attendance, then add fees and exams." },
];

const questionsToAsk = [
  "What are the student, staff and storage limits, and what does the next plan cost?",
  "Can you export student records, marks and fee ledgers if you leave?",
  "Which charges are separate, such as SMS, WhatsApp, payment gateway and domain?",
  "Who helps you during admissions, fee collection and exams?",
];

const erpRows = comparisonRows.filter(
  (row) =>
    ["School Management ERP", "Hosting & Infrastructure", "Support & Services"].includes(row.group) &&
    row.label !== "Ongoing website content updates",
);

export default function FreeSchoolErpPage() {
  const route = SEO_ROUTES.freeSchoolErp;
  const { plans, site } = useSiteContent();
  const free = plans.find((plan) => plan.id === "free")!;
  const silver = plans.find((plan) => plan.id === "silver")!;

  usePageMeta({ title: route.title, description: route.description, path: route.canonicalPath });

  const faqs = useMemo(
    () => [
      {
        q: "Is there a free school ERP in India?",
        a: `Yes. The IEP Schools Free plan has a ₹0 subscription for one school with ${free.limits.students.toLowerCase()} students and ${free.limits.staff}. It covers admissions, attendance, basic exams, counter fee collection and a parent mobile app.`,
      },
      {
        q: "Do I need a credit card to start?",
        a: "No. There is no online checkout. You contact our team, we review your school's needs, and then arrange guided onboarding.",
      },
      {
        q: "What happens when my school crosses the student limit?",
        a: `You would need a paid plan. Silver covers ${silver.limits.students.toLowerCase()} students. Our team reviews the change and coordinates the upgrade with you.`,
      },
      {
        q: "Does the free plan include a parent app?",
        a: "Yes, with core alerts and attendance notices. Expanded app features are available on paid plans.",
      },
      {
        q: "Is a school website included?",
        a: "Yes. Eligible Free plan schools get a standard-template school website with no development charge. The domain name and its yearly renewal are paid separately.",
      },
    ],
    [free, silver],
  );

  const schema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    }),
    [faqs],
  );
  useStructuredData(schema);

  const limits = [
    { icon: IndianRupee, label: "Subscription price", value: "₹0" },
    { icon: Users, label: "Students", value: free.limits.students },
    { icon: KeyRound, label: "Staff access", value: free.limits.staff },
    { icon: HardDrive, label: "Cloud storage", value: free.limits.storage },
    { icon: Building2, label: "Campus", value: free.limits.branches },
    { icon: Headphones, label: "Support", value: free.support },
  ];

  return (
    <>
      <LandingHero
        breadcrumb="Free School ERP"
        eyebrow="₹0 subscription plan"
        title={route.h1}
        highlight="Admissions, attendance, fees and exams in one place."
        description={`Move from paper registers to one online system without a subscription fee. The Free plan is for one school with ${free.limits.students.toLowerCase()} students and ${free.limits.staff}.`}
        points={[
          { icon: Users, title: "200 students", note: "Plus 10 staff logins", accent: "purple" },
          { icon: Smartphone, title: "Parent app", note: "Core alerts included", accent: "emerald" },
          { icon: Globe, title: "School website", note: "₹0 development fee", accent: "fuchsia" },
        ]}
        checks={["No credit card needed", "Guided onboarding", "Clear limits"]}
        image="/media/hero-free-school-erp.webp"
        imageAlt="Example IEP Schools dashboard on a laptop with the parent app on a phone"
        badges={[
          { icon: IndianRupee, title: "₹0 subscription", note: "Free / Starter Plan", accent: "emerald" },
          { icon: Smartphone, title: "Web ERP and parent app", note: "Both included", accent: "purple" },
        ]}
      >
        <Button to="/contact?plan=free" size="lg">
          <Rocket className="h-4 w-4" />
          Request the Free plan
        </Button>
        <Button to="/pricing" variant="light" size="lg">Compare all plans</Button>
      </LandingHero>

      <Section tone="light" className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Plan limits"
            title="What the Free Plan Covers"
            description="Check these first. If your school is larger, a paid plan will suit you better."
          />
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {limits.map((limit) => (
              <div key={limit.label} className="flex items-center gap-4 rounded-3xl border border-purple-100 bg-white p-5 shadow-soft">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-purple-50 text-purple-600 ring-1 ring-purple-100">
                  <limit.icon className="h-6 w-6" />
                </span>
                <div>
                  <dt className="text-sm text-slate-600">{limit.label}</dt>
                  <dd className="mt-0.5 text-lg font-extrabold leading-tight text-navy-900">{limit.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="white" className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Included free"
            title="Everything You Get for ₹0"
            description="The core tools a small school needs for daily work."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item) => (
              <IconCard key={item.title} icon={item.icon} title={item.title}>{item.text}</IconCard>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="dark" className="relative overflow-hidden py-16 sm:py-24">
        <div aria-hidden="true" className="absolute inset-0 dark-glow opacity-60" />
        <div className="container-x relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Clear costs"
              title="What Costs Extra"
              description="We would rather tell you now than surprise you later."
            />
            <Button to="/pricing" variant="light" className="mt-7">
              See paid plans
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <dl className="grid gap-3">
            {extraCosts.map((cost) => (
              <div key={cost.title} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple-500/20 text-purple-300">
                  <cost.icon className="h-5 w-5" />
                </span>
                <div>
                  <dt className="font-bold text-white">{cost.title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-purple-100/80">{cost.text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="white" className="py-16 sm:py-24">
        <div className="container-x max-w-5xl">
          <SectionHeading
            eyebrow="Compare"
            title="Free Plan or Silver?"
            description={`Silver covers ${silver.limits.students.toLowerCase()} students and ${silver.limits.staff}.`}
          />
          <CompareTable
            label="Feature"
            ours={<>Free<span className="mt-1 block text-xs font-semibold text-purple-700">₹0</span></>}
            theirs={<>Silver<span className="mt-1 block text-xs font-semibold text-slate-600">₹{silver.monthly}/month</span></>}
            rows={erpRows.map((row) => [row.label, row.values.free, row.values.silver])}
          />
          <p className="mt-4 text-center text-xs leading-5 text-slate-600">{site.pricingDisclaimer}</p>
        </div>
      </Section>

      <Section tone="light" className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Getting started" title="Four Steps to Start Free" />
          <StepCards steps={steps} />
        </div>
      </Section>

      <Section tone="white" className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Buying guide"
              title="How to Choose a Free School ERP"
              description="Ask every provider these questions, including us."
            />
            <ul className="mt-6 space-y-3">
              {questionsToAsk.map((question) => (
                <li key={question} className="flex items-start gap-3 rounded-2xl border border-purple-100 bg-purple-50/40 p-4 text-sm leading-6 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-purple-600" />
                  {question}
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-start gap-2 text-sm leading-6 text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
              <span>
                Comparing paid options too? Read our{" "}
                <Link className="font-bold text-purple-700 underline" to="/fedena-alternative">IEP Schools and Fedena comparison</Link>.
              </span>
            </p>
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold text-navy-900">
              <ShieldCheck className="h-6 w-6 text-purple-600" />
              Common questions
            </h2>
            <div className="mt-6 rounded-3xl border border-purple-100 bg-white px-6 py-2 shadow-soft sm:px-8">
              <Accordion>
                {faqs.map((faq, index) => (
                  <AccordionItem key={faq.q} question={faq.q} answer={faq.a} defaultOpen={index === 0} />
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="See if the Free plan fits your school"
        description="Tell us your student count and what you use today. We will confirm what the Free plan covers before you start."
        secondary="features"
      />
    </>
  );
}
