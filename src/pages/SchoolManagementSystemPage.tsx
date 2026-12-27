import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  Boxes,
  Briefcase,
  Building2,
  Bus,
  CalendarCheck,
  CheckCircle2,
  FileText,
  GraduationCap,
  HeartPulse,
  IdCard,
  Layers,
  QrCode,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/ui/CtaBand";
import { usePageMeta } from "@/lib/seo";
import { SEO_ROUTES } from "@/content/seoRoutes";

export default function SchoolManagementSystemPage() {
  usePageMeta({
    title: SEO_ROUTES.schoolManagementSystem.title,
    description: SEO_ROUTES.schoolManagementSystem.description,
    path: SEO_ROUTES.schoolManagementSystem.canonicalPath,
  });

  const institutionTypes = [
    {
      title: "K-12 & High Schools",
      description: "CBSE, ICSE, and State Board compliant grading, report cards, class teacher periods, and parent WhatsApp updates.",
      icon: SchoolIcon,
    },
    {
      title: "Junior & Degree Colleges",
      description: "Departmental course mapping, semester fee schedules, lecture attendance, and campus gate-pass controls.",
      icon: GraduationCap,
    },
    {
      title: "Multi-Branch Educational Trusts",
      description: "Centralized institutional dashboard, cross-campus fee audits, uniform student records, and branch federation.",
      icon: Building2,
    },
    {
      title: "Residential & Boarding Schools",
      description: "Hostel room and bed allotments, warden outing gate passes, mess meal scheduling, and campus clinic logs.",
      icon: Layers,
    },
  ];

  const stakeholderBenefits = [
    {
      role: "School Owners & Trustees",
      points: [
        "Consolidated campus visibility across fee collections, student enrollments, and teacher attendance.",
        "Strict multi-tenant security ensuring complete institutional data sovereignty.",
        "Immutable financial audit trails preventing retroactive ledger modifications.",
      ],
      icon: Award,
    },
    {
      role: "Principals & Academic Directors",
      points: [
        "Automated timetable generation and rapid substitute teacher allocation.",
        "Comprehensive student risk signals and CBSE CCE-compliant report card publication.",
        "Instant circular broadcasts to parents, faculty, and administrative staff.",
      ],
      icon: GraduationCap,
    },
    {
      role: "Teachers & Faculty Members",
      points: [
        "Fast morning roll-call attendance in under 60 seconds with automatic parent SMS.",
        "Streamlined term marks entry with automated grade calculations.",
        "Digital lesson plans, homework sharing, and study material uploads.",
      ],
      icon: BookOpen,
    },
    {
      role: "Fee Accountants & Cashiers",
      points: [
        "High-speed counter fee collection supporting Cash, UPI, Cheques, and Online Gateways.",
        "Instant thermal and standard GST fee receipt generation with serial numbers.",
        "Defaulters lists, penalty rules, sibling concessions, and daybook closing reports.",
      ],
      icon: Wallet,
    },
    {
      role: "Parents & Guardians",
      points: [
        "Real-time bus trip GPS updates, boarding notifications, and instant Emergency SOS safety alerts via FCM push.",
        "Direct mobile notifications for attendance, homework, report cards, and floating Ask AI student queries.",
        "Transparent fee ledger breakdown, downloadable receipts, and Admin-governed teacher messaging.",
      ],
      icon: Users,
    },
    {
      role: "School Bus Drivers & Fleet Safety",
      points: [
        "Persistent Android background GPS foreground tracking with offline ping recovery across active routes.",
        "Pre-trip vehicle safety checklists, fuel logs, student boarding attendance, and photo evidence reporting.",
        "One-Tap Emergency SOS immediately sounds the Admin Control Center alert siren and notifies parents.",
      ],
      icon: Bus,
    },
  ];

  const highlightedModules = [
    { title: "Student Admissions & KYC", desc: "Online enquiry pipeline, document uploads, and student directory.", icon: Users },
    { title: "Daily Attendance & Biometrics", desc: "Student roll-call and staff biometric hardware sync with instant SMS.", icon: CalendarCheck },
    { title: "Fee Collection & Daybook", desc: "Counter collections, UPI QR, receipts, concessions, and ledgers.", icon: Wallet },
    { title: "Exams & CCE Report Cards", desc: "CBSE/State board grading, marks entry, and tamper-proof cards.", icon: FileText },
    { title: "Student ID Cards & Studio", desc: "Drag-and-drop visual designer, photo cropping, and batch PVC print.", icon: IdCard },
    { title: "Inventory & School Store POS", desc: "Retail POS billing, uniform/book variants, and supplier GRN.", icon: Boxes },
    { title: "Transport GPS & Emergency SOS", desc: "Persistent background GPS, One-Tap Driver SOS alerts, Admin siren & parent push.", icon: Bus },
    { title: "Human Resources & Payroll", desc: "Staff service books, automated payslips, and statutory deductions.", icon: Briefcase },
    { title: "Hostel & Room Allotment", desc: "Bed assignments, warden outing gate passes, and mess schedules.", icon: Building2 },
    { title: "Digital Library Circulation", desc: "ISBN barcode scanning, book issues/returns, and overdue fines.", icon: BookOpen },
    { title: "Official Certificate Studio", desc: "Instant Transfer Certificates (TC), Bonafide, and conduct letters.", icon: ScrollText },
    { title: "Campus Health & Infirmary", desc: "Student allergy profiles, clinic visit logs, and medical alerts.", icon: HeartPulse },
  ];

  const faqs = [
    {
      q: "What is a school management system?",
      a: "A school management system (also known as school ERP software) is an integrated digital platform that automates daily educational and administrative operations. It connects student admissions, attendance, fees, timetable scheduling, exams, transport, student ID cards, and school store operations into one unified database with role-based access for administrators, teachers, accountants, and parents.",
    },
    {
      q: "Is there really a free school management system plan available?",
      a: "Yes. IEP Schools ERP provides a genuine ₹0 Free School Automation Plan. This plan includes dedicated cloud isolation with 6 GB RAM, 10 GB SSD storage, and core administrative capabilities without charging an upfront license fee. As your student body grows, institutions can upgrade to advanced enterprise hosting tiers or add custom modules.",
    },
    {
      q: "How does school ERP software help schools in India?",
      a: "Schools in India face unique regulatory and operational requirements, such as CBSE, ICSE, and State Board CCE grading systems, regional language report cards, Indian Rupee (₹) fee ledgers, transport tracking for complex city routes, and parent communication via WhatsApp and SMS. IEP Schools ERP is specifically architected for Indian educational institutions.",
    },
    {
      q: "How are student records and financial ledgers kept secure?",
      a: "IEP Schools ERP enforces strict multi-tenant isolation. Each school instance is isolated by a unique school ID, and tuition fee ledgers are separated from merchandise store purchases. Sensitive operations (such as fee receipt reversals or marks alterations) generate immutable audit logs.",
    },
    {
      q: "Can we migrate our existing student data from Excel or other software?",
      a: "Yes. IEP Schools ERP includes a bulk CSV import/export engine. You can upload existing student registers, parent contact numbers, staff service books, and fee structures in minutes with automated validation.",
    },
  ];

  return (
    <>
      {/* ============ HERO SECTION ============ */}
      <PageHero
        breadcrumb="School Management System"
        className="sms-page-hero"
        backgroundImage="/media/Images/Smart%20School%20Management%20Dashboard.png"
        eyebrow="Enterprise School ERP Software in India"
        title={SEO_ROUTES.schoolManagementSystem.h1}
        description="Transform your educational institution with intelligent automation. From student admissions and biometric attendance to fee collection, CBSE report cards, student ID card design, and campus store POS — IEP Schools connects your entire campus."
      >
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-bold text-navy-900">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-violet-200/80 px-3.5 py-1.5 shadow-3xs">
            <ShieldCheck className="h-4 w-4 text-violet-700" />
            <span>₹0 Free Tier Available (6 GB RAM / 10 GB SSD)</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-violet-200/80 px-3.5 py-1.5 shadow-3xs">
            <Sparkles className="h-4 w-4 text-violet-700" />
            <span>22 Production Modules</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-violet-200/80 px-3.5 py-1.5 shadow-3xs">
            <QrCode className="h-4 w-4 text-violet-700" />
            <span>CBSE & State Board Compliant</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact?topic=demo"
            className="rounded-xl bg-violet-700 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-violet-800 transition"
          >
            Book a Live Interactive Demo
          </Link>
          <Link
            to="/features"
            className="rounded-xl bg-white/90 border border-ink/15 px-6 py-3 text-xs sm:text-sm font-bold text-navy-950 hover:bg-violet-50 transition"
          >
            Explore All 22 Modules & Screens →
          </Link>
        </div>
      </PageHero>

      {/* ============ WHAT IS IEP SCHOOLS ERP ============ */}
      <Section tone="light" className="py-12 sm:py-16">
        <div className="container-x">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-xs font-bold uppercase tracking-wider text-violet-700">
              Complete Educational Institution Management
            </h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mt-1">
              What IEP Schools ERP Does for Your Campus
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/75">
              IEP Schools ERP replaces fragmented spreadsheets, paper registers, and disconnected software with one seamless, cloud-connected operating system. Designed specifically for Indian schools, it simplifies daily administration while keeping teachers focused on teaching and parents deeply engaged.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {institutionTypes.map((inst, idx) => {
              const Icon = inst.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-ink/10 bg-white p-5 shadow-xs hover:border-violet-300 hover:shadow-md transition"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700 mb-4">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="text-base font-bold text-navy-950">{inst.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink/70">
                    {inst.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ============ 22 MODULES PORTFOLIO HIGHLIGHT ============ */}
      <Section tone="white" className="py-12 sm:py-16">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-violet-700">
                Extensive ERP Module Portfolio
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mt-1">
                22 Modules Tailored for School Administration
              </h3>
              <p className="mt-2 text-sm text-ink/70 max-w-2xl">
                Every tool your campus requires, pre-integrated and ready to use without expensive custom development.
              </p>
            </div>
            <Link
              to="/features"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-violet-700 hover:text-violet-900 self-start md:self-auto"
            >
              <span>View Interactive Features Explorer</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {highlightedModules.map((mod, idx) => {
              const Icon = mod.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-ink/10 bg-surface p-4 hover:border-violet-300 hover:bg-white hover:shadow-xs transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100/80 text-violet-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-navy-900 leading-snug">
                        {mod.title}
                      </h4>
                      <p className="text-[11px] text-ink/65 line-clamp-2 mt-0.5">
                        {mod.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ============ STAKEHOLDER BENEFITS ============ */}
      <Section tone="light" className="py-12 sm:py-16">
        <div className="container-x">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-violet-700">
              Role-Based Value
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mt-1">
              Designed for Every Person in Your School
            </h3>
            <p className="mt-2 text-sm text-ink/70">
              Tailored interfaces, strict permission controls, and dedicated mobile portals for every educational role.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {stakeholderBenefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-ink/10 bg-white p-5 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-700 text-white shadow-xs">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h4 className="text-base font-extrabold text-navy-950">{b.role}</h4>
                    </div>
                    <ul className="space-y-2.5">
                      {b.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-navy-800 leading-relaxed">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ============ FREQUENTLY ASKED QUESTIONS (SEO & Rich Snippets) ============ */}
      <Section tone="white" className="py-12 sm:py-16">
        <div className="container-x max-w-4xl">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-violet-700">
              Educational Software Guide
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mt-1">
              Frequently Asked Questions About School ERP Software
            </h3>
            <p className="mt-2 text-sm text-ink/70">
              Key considerations school correspondents, principals, and IT coordinators evaluate when selecting a school management system.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-3xs"
              >
                <h4 className="text-sm sm:text-base font-bold text-navy-950">
                  {faq.q}
                </h4>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink/75">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ============ CONVERSION CALL TO ACTION ============ */}
      <CtaBand
        title="Ready to Automate Your School with IEP ERP?"
        description="Schedule a 30-minute tailored walkthrough. Our educational technology advisors will demonstrate your syllabus setup, fee rules, and provision your dedicated cloud environment."
        secondary="pricing"
      />
    </>
  );
}

function SchoolIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m4 6 8-4 8 4" />
      <path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2" />
      <path d="M14 22v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4" />
      <path d="M18 5v17" />
      <path d="M6 5v17" />
      <circle cx="12" cy="9" r="2" />
    </svg>
  );
}
