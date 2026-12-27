import { useMemo } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { comparisonRows } from "@/content/plans";
import { SEO_ROUTES } from "@/content/seoRoutes";
import { useSiteContent } from "@/lib/content";
import { usePageMeta, useStructuredData } from "@/lib/seo";

const extraCosts = [
  { item: "Domain name", detail: "Registration and yearly renewal are paid to the domain registrar." },
  { item: "Automated SMS and WhatsApp", detail: "Automated parent SMS and WhatsApp alerts start with the Silver plan. The Free plan sends core alerts through the parent app." },
  { item: "Staff and driver mobile apps", detail: "On the Free plan, staff use the web ERP. Mobile access for supported staff roles starts with Silver, and the full staff and driver app with Advanced." },
  { item: "More students, staff or storage", detail: "Going past the Free plan limits needs a paid plan." },
  { item: "Third-party services", detail: "Services you choose to buy from other companies are billed by them." },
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
    { label: "Subscription price", value: "₹0" },
    { label: "Students", value: free.limits.students },
    { label: "Staff logins", value: free.limits.staff },
    { label: "Storage", value: free.limits.storage },
    { label: "Schools", value: free.limits.branches },
    { label: "Support", value: free.support },
  ];

  return (
    <>
      <PageHero
        breadcrumb="Free School ERP"
        eyebrow="₹0 subscription plan"
        title={route.h1}
        description={`Run admissions, attendance, fees and exams online without a subscription fee. The Free plan is for one school with ${free.limits.students.toLowerCase()} students and ${free.limits.staff}.`}
      >
        <Button to="/contact?plan=free" size="lg">Request the Free plan</Button>
        <Button to="/pricing" variant="light" size="lg">Compare all plans</Button>
      </PageHero>

      <Section tone="white">
        <div className="container-x">
          <SectionHeading
            title="Free plan limits"
            description="Check these first. If your school is larger, a paid plan will suit you better."
          />
          <dl className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {limits.map((limit) => (
              <div key={limit.label} className="rounded-2xl border border-ink/10 bg-surface p-5">
                <dt className="text-sm text-ink/65">{limit.label}</dt>
                <dd className="mt-1 text-xl font-extrabold text-navy-900">{limit.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">What is included free</h2>
            <ul className="mt-6 space-y-3">
              {free.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-base leading-7 text-ink/75">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                  <span>{feature.replace("FREE BENEFIT: ", "")}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">What costs extra</h2>
            <dl className="mt-6 space-y-5">
              {extraCosts.map((cost) => (
                <div key={cost.item}>
                  <dt className="font-bold text-navy-900">{cost.item}</dt>
                  <dd className="mt-1 text-base leading-7 text-ink/75">{cost.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="container-x">
          <SectionHeading
            title="Free plan compared with Silver"
            description={`Silver covers ${silver.limits.students.toLowerCase()} students and ${silver.limits.staff}.`}
          />
          <div className="mx-auto mt-10 max-w-4xl overflow-x-auto rounded-2xl border border-ink/10">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-surface text-navy-900">
                <tr>
                  <th scope="col" className="p-4">Feature</th>
                  <th scope="col" className="p-4">Free (₹0)</th>
                  <th scope="col" className="p-4">Silver (₹{silver.monthly}/month)</th>
                </tr>
              </thead>
              <tbody>
                {erpRows.map((row) => (
                  <tr key={row.label} className="border-t border-ink/10 text-ink/75">
                    <th scope="row" className="p-4 font-semibold text-navy-900">{row.label}</th>
                    <td className="p-4">{row.values.free}</td>
                    <td className="p-4">{row.values.silver}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-4 max-w-4xl text-sm leading-6 text-ink/65">{site.pricingDisclaimer}</p>
        </div>
      </Section>

      <Section>
        <div className="container-x max-w-4xl">
          <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">How to choose a free school ERP</h2>
          <p className="mt-4 text-base leading-7 text-ink/75">Ask every provider these questions, including us, before you move a full academic year of records:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-ink/75">
            <li>What are the student, staff and storage limits, and what does the next plan cost?</li>
            <li>Can you export student records, marks and fee ledgers if you leave?</li>
            <li>Which charges are separate, such as SMS, WhatsApp, payment gateway and domain?</li>
            <li>Who helps you during admissions, fee collection and exams?</li>
          </ul>
          <p className="mt-4 text-base leading-7 text-ink/75">
            Comparing paid options too? Read our <Link className="font-bold text-violet-700 underline" to="/fedena-alternative">IEP Schools and Fedena comparison</Link>.
          </p>

          <h2 className="mt-14 text-2xl font-extrabold text-navy-900 sm:text-3xl">Common questions</h2>
          <div className="mt-6 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="text-lg font-bold text-navy-900">{faq.q}</h3>
                <p className="mt-2 text-base leading-7 text-ink/75">{faq.a}</p>
              </div>
            ))}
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
