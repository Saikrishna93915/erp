import { Link } from "react-router-dom";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { SEO_ROUTES } from "@/content/seoRoutes";
import { useSiteContent } from "@/lib/content";
import { usePageMeta } from "@/lib/seo";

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
      <PageHero
        breadcrumb="Fedena Alternative"
        eyebrow="Side-by-side comparison"
        title={route.h1}
        description="Fedena is a long-established school ERP with a wide module list. IEP Schools is a lower-cost option for smaller Indian schools. Here is how the two compare."
      >
        <Button to="/contact?topic=demo" size="lg">Book a demo</Button>
        <Button to="/free-school-erp" variant="light" size="lg">See the Free plan</Button>
      </PageHero>

      <Section tone="white">
        <div className="container-x">
          <SectionHeading title="IEP Schools and Fedena compared" />
          <div className="mx-auto mt-10 max-w-5xl overflow-x-auto rounded-2xl border border-ink/10">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-surface text-navy-900">
                <tr>
                  <th scope="col" className="p-4">What to compare</th>
                  <th scope="col" className="p-4">IEP Schools</th>
                  <th scope="col" className="p-4">Fedena</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, iep, fedena]) => (
                  <tr key={label} className="border-t border-ink/10 text-ink/75">
                    <th scope="row" className="p-4 font-semibold text-navy-900">{label}</th>
                    <td className="p-4">{iep}</td>
                    <td className="p-4">{fedena}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-4 max-w-5xl text-sm leading-6 text-ink/65">
            Fedena details are from its{" "}
            <a className="underline" href="https://fedena.com/pricing-and-plans" target="_blank" rel="noopener noreferrer">public pricing page</a>, checked on {CHECKED_ON}. Prices and features can change, so confirm them with Fedena. {site.pricingDisclaimer}
          </p>
        </div>
      </Section>

      <Section>
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Choose IEP Schools if</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-7 text-ink/75">
              <li>You have up to 200 students and want to start with a ₹0 subscription.</li>
              <li>You are moving from paper registers and need admissions, attendance, fees and exams first.</li>
              <li>You want a parent app without paying for a higher plan.</li>
              <li>You also need a basic school website.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Choose Fedena if</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-7 text-ink/75">
              <li>You need unlimited users on one yearly price.</li>
              <li>You need integrations it lists, such as Tally, QuickBooks, Google Meet or BigBlueButton.</li>
              <li>You want modules it lists for alumni, placement or custom forms.</li>
              <li>You want to buy the product source code.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="container-x max-w-4xl">
          <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Before you switch from Fedena</h2>
          <ol className="mt-6 list-decimal space-y-3 pl-5 text-base leading-7 text-ink/75">
            <li>Export your student, staff, marks and fee records, and keep a safe copy.</li>
            <li>List the modules your staff use every week and ask to see each one in our demo.</li>
            <li>Ask us which of your files can be imported, and test with one class first.</li>
            <li>Plan the change between terms, not during exams or fee collection.</li>
          </ol>
          <p className="mt-6 text-base leading-7 text-ink/75">
            See the <Link className="font-bold text-violet-700 underline" to="/features">full IEP Schools feature list</Link> or <Link className="font-bold text-violet-700 underline" to="/pricing">compare our plans</Link>.
          </p>
          <p className="mt-8 text-sm leading-6 text-ink/65">
            Fedena is a product of Foradian Technologies. IEP Schools is not affiliated with or endorsed by Fedena or Foradian Technologies.
          </p>
        </div>
      </Section>

      <CtaBand secondary="pricing" />
    </>
  );
}
