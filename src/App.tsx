import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SiteContentProvider } from "@/lib/content";

const pages = {
  HomePage: () => import("@/pages/HomePage"),
  FeaturesPage: () => import("@/pages/FeaturesPage"),
  FeatureShowcasePage: () => import("@/pages/FeatureShowcasePage"),
  PortalsPage: () => import("@/pages/PortalsPage"),
  ApplicationsPage: () => import("@/pages/ApplicationsPage"),
  HostingPage: () => import("@/pages/HostingPage"),
  PricingPage: () => import("@/pages/PricingPage"),
  CustomizePage: () => import("@/pages/CustomizePage"),
  TutorialsPage: () => import("@/pages/TutorialsPage"),
  AboutPage: () => import("@/pages/AboutPage"),
  ContactPage: () => import("@/pages/ContactPage"),
  FaqPage: () => import("@/pages/FaqPage"),
  SchoolManagementSystemPage: () => import("@/pages/SchoolManagementSystemPage"),
  FreeSchoolErpPage: () => import("@/pages/FreeSchoolErpPage"),
  FedenaAlternativePage: () => import("@/pages/FedenaAlternativePage"),
  NotFoundPage: () => import("@/pages/NotFoundPage"),
};

const HomePage = lazy(pages.HomePage);
const FeaturesPage = lazy(pages.FeaturesPage);
const FeatureShowcasePage = lazy(pages.FeatureShowcasePage);
const PortalsPage = lazy(pages.PortalsPage);
const ApplicationsPage = lazy(pages.ApplicationsPage);
const HostingPage = lazy(pages.HostingPage);
const PricingPage = lazy(pages.PricingPage);
const CustomizePage = lazy(pages.CustomizePage);
const TutorialsPage = lazy(pages.TutorialsPage);
const AboutPage = lazy(pages.AboutPage);
const ContactPage = lazy(pages.ContactPage);
const FaqPage = lazy(pages.FaqPage);
const SchoolManagementSystemPage = lazy(pages.SchoolManagementSystemPage);
const FreeSchoolErpPage = lazy(pages.FreeSchoolErpPage);
const FedenaAlternativePage = lazy(pages.FedenaAlternativePage);
const NotFoundPage = lazy(pages.NotFoundPage);

const pageByPath: Record<string, keyof typeof pages> = {
  "/": "HomePage",
  "/features": "FeaturesPage",
  "/features/showcase": "FeatureShowcasePage",
  "/solutions": "PortalsPage",
  "/portals": "PortalsPage",
  "/applications": "ApplicationsPage",
  "/hosting": "HostingPage",
  "/pricing": "PricingPage",
  "/customize": "CustomizePage",
  "/tutorials": "TutorialsPage",
  "/about": "AboutPage",
  "/contact": "ContactPage",
  "/faq": "FaqPage",
  "/school-management-system": "SchoolManagementSystemPage",
  "/free-school-erp": "FreeSchoolErpPage",
  "/fedena-alternative": "FedenaAlternativePage",
};

/** Downloads the page's code before hydration, so the prerendered page never flashes to the loader. */
export function preloadPage(path: string) {
  return pages[pageByPath[path] ?? "NotFoundPage"]();
}

function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="flex flex-col items-center gap-4">
        <img
          src="/brand/iep-schools-mark-transparent.png"
          alt="IEP Schools"
          className="h-14 w-auto object-contain animate-pulse"
        />
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/60">
          Loading
        </span>
      </div>
    </div>
  );
}

// The router is supplied by main.tsx (browser) and entry-server.tsx (build-time prerender).
export default function App() {
  return (
      <SiteContentProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<Layout />}>
<Route index element={<HomePage />} />
            <Route path="features" element={<FeaturesPage />} />
            <Route path="features/showcase" element={<FeatureShowcasePage />} />
            <Route path="solutions" element={<PortalsPage />} />
              <Route path="portals" element={<PortalsPage />} />
              <Route path="applications" element={<ApplicationsPage />} />
              <Route path="hosting" element={<HostingPage />} />
              <Route path="pricing" element={<PricingPage />} />
              <Route path="customize" element={<CustomizePage />} />
              <Route path="tutorials" element={<TutorialsPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="faq" element={<FaqPage />} />
              <Route path="school-management-system" element={<SchoolManagementSystemPage />} />
              <Route path="free-school-erp" element={<FreeSchoolErpPage />} />
              <Route path="fedena-alternative" element={<FedenaAlternativePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </SiteContentProvider>
  );
}
