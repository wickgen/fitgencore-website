import {
  Users,
  QrCode,
  CreditCard,
  UserCheck,
  Activity,
  Apple,
  FileBarChart2,
  Layers,
  ShieldCheck,
  Smartphone,
  ArrowRight,
  Clock,
  Cloud,
  Sparkles,
} from "lucide-react";
import { m } from "framer-motion";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import SEO from "../components/SEO";

export default function Features() {
  const systemPillars = [
    {
      icon: Cloud,
      label: "All-in-One Cloud OS",
      detail: "Web Dashboard & Live Sync",
    },
    {
      icon: QrCode,
      label: "Smart QR Access",
      detail: "App + QR Scanner Device",
    },
    {
      icon: CreditCard,
      label: "Automated Billing",
      detail: "Recurring Plans & Invoices",
    },
    {
      icon: Layers,
      label: "Multi-Branch Ready",
      detail: "Scale Locations Effortlessly",
    },
  ];

  const moduleGroups = [
    {
      label: "Operations & Coaching",
      heading: "Run Every Day Effortlessly.",
      summary:
        "Everything your front desk and coaching team need to manage members, QR check-ins, billing, and personalized plans.",
      items: [
        {
          icon: Users,
          title: "Membership Management",
          desc: "Manage member registrations, active plans, renewals, upgrades, and account status from one centralized dashboard.",
        },
        {
          icon: QrCode,
          title: "QR Attendance Tracking",
          desc: "Track check-ins in real time through the FITGENCORE App and FITGENCORE QR Scanner Device with instant verification.",
        },
        {
          icon: CreditCard,
          title: "Billing & Payments",
          desc: "Automate recurring memberships, generate invoices, and track every payment record from one secure place.",
        },
        {
          icon: UserCheck,
          title: "Trainer Management",
          desc: "Empower trainers to manage assigned members, track fitness goals, handle payouts, and deliver coaching.",
        },
        {
          icon: Activity,
          title: "Workout Plans",
          desc: "Build personalized workout routines, assign them directly to members, and follow training progress over time.",
        },
        {
          icon: Apple,
          title: "Diet Plans",
          desc: "Create tailored nutrition and diet plans matched to each member's goals so they stay consistent every day.",
        },
      ],
    },
    {
      label: "Insights & Ecosystem",
      heading: "Built To Scale With You.",
      summary:
        "Turn daily activity into clear financial insights while expanding seamlessly across branches and mobile devices.",
      items: [
        {
          icon: FileBarChart2,
          title: "Reports & AI Analytics",
          desc: "Monitor income, expenses, retention, and member trends with detailed reports and AI-powered business insights.",
        },
        {
          icon: Layers,
          title: "Multi-Branch Support",
          desc: "Operate multiple gym locations under one unified platform while keeping each branch organized independently.",
        },
        {
          icon: ShieldCheck,
          title: "Security & Encryption",
          desc: "Protect your gym data with encrypted cloud storage, role-based access controls, and custom staff permissions.",
        },
        {
          icon: Smartphone,
          title: "FITGENCORE Mobile App",
          desc: "Let members scan in with their QR pass, view workout and diet plans, and track progress anywhere on mobile.",
        },
      ],
    },
  ];

  const qrFlowSteps = [
    {
      step: "01",
      icon: Smartphone,
      title: "Open Pass in FITGENCORE App",
      desc: "Every active member carries a dynamic, encrypted QR access pass directly inside the FITGENCORE App.",
    },
    {
      step: "02",
      icon: QrCode,
      title: "Scan at FITGENCORE QR Scanner Device",
      desc: "Members tap or hold their phone at the dedicated FITGENCORE QR Scanner Device positioned at your gym entrance.",
    },
    {
      step: "03",
      icon: ShieldCheck,
      title: "Instant Verification & Live Sync",
      desc: "Membership status is validated in milliseconds and live attendance updates automatically inside your Management System.",
    },
  ];

  const timelineSteps = [
    {
      time: "06:00 AM",
      icon: QrCode,
      title: "Seamless QR Check-Ins",
      desc: "Members scan their FITGENCORE App pass on the FITGENCORE QR Scanner Device while attendance logs automatically and keeps your front desk effortless.",
    },
    {
      time: "10:30 AM",
      icon: CreditCard,
      title: "Simplified Billing & Payments",
      desc: "Manage membership payments, renewals, and automated billing records effortlessly while keeping every transaction organized.",
    },
    {
      time: "02:00 PM",
      icon: Activity,
      title: "Personalized Coaching Plans",
      desc: "Trainers create and assign customized workout and diet plans while monitoring each member's progress and fitness milestones.",
    },
    {
      time: "06:30 PM",
      icon: Clock,
      title: "Real-Time Attendance Insights",
      desc: "Monitor peak-hour gym traffic as check-ins happen and gain clear visibility into daily member activity and usage trends.",
    },
    {
      time: "10:00 PM",
      icon: Sparkles,
      title: "Daily Business Insights",
      desc: "Review automated daily reports on income, expenses, active memberships, and AI-powered insights to guide smarter decisions.",
    },
  ];

  return (
    <div className="bg-black text-white relative">
      <SEO
        title="Fitgencore Management System | Features & Capabilities"
        description="Explore the FITGENCORE Management System: centralized membership management, QR access control via the FITGENCORE App and QR Scanner Device, automated billing, workouts, diet plans, and AI analytics."
        keywords="fitgencore management system, gym management software, qr gym attendance, fitness club software, gym CRM, automated billing, workout management software"
        canonical="/features"
      />

      {/* HERO + DASHBOARD CENTERPIECE */}
      <section className="relative pt-24 sm:pt-32 md:pt-36 pb-14 sm:pb-20 md:pb-24 border-b border-zinc-900 overflow-hidden bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[10px] font-display font-semibold tracking-[0.22em] text-zinc-300 uppercase select-none mb-5 sm:mb-6">
            FITGENCORE MANAGEMENT SYSTEM
          </span>

          <h1 className="font-display font-black text-[clamp(2rem,1.2rem+3.4vw,4.25rem)] italic uppercase tracking-tighter leading-[1.02] select-text mb-5 sm:mb-6 max-w-4xl">
            <span className="text-white text-glow-outline">THE PLATFORM</span>{" "}
            <br className="hidden sm:block" />
            <span className="text-zinc-500">CAPABILITIES.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base md:text-lg text-zinc-300 max-w-2xl leading-relaxed mb-7 sm:mb-9">
            Everything you need to run a modern fitness business—unifying
            memberships, QR access control, automated billing, personalized
            coaching, and AI analytics in one seamless system.
          </p>

          {/* Apple-style Curved Pill CTAs */}
          <div className="flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 w-full sm:w-auto mb-10 sm:mb-16 md:mb-20">
            <Button
              to="/pricing"
              variant="primary"
              className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-8 sm:!py-3.5 !text-[10px] sm:!text-xs !bg-white !text-black hover:!bg-zinc-200"
            >
              Explore Plans
              <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button
              to="/contact?demo=true#contact-form"
              variant="outline"
              className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-8 sm:!py-3.5 !text-[10px] sm:!text-xs"
            >
              Request a Demo
              <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Flagship Laptop Dashboard Preview with Apple-style Luminous Gradient Aura */}
          <div className="w-full max-w-5xl relative flex justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -inset-y-4 sm:-inset-x-8 sm:-inset-y-6 md:-inset-x-16 md:-inset-y-10 z-0 flex items-center justify-center"
            >
              {/* Wide atmospheric gradient bloom (blue -> violet -> fuchsia) */}
              <div className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] h-[78%] rounded-full bg-gradient-to-r from-blue-600/50 via-violet-500/45 to-fuchsia-500/45 blur-[65px] sm:blur-[80px] md:blur-[120px]" />
              {/* Focused rim backlight framing the dark MacBook silhouette */}
              <div className="absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[82%] h-[74%] rounded-[40px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.35)_0%,rgba(56,189,248,0.32)_45%,rgba(168,85,247,0.22)_72%,transparent_100%)] blur-[36px] sm:blur-[44px] md:blur-[64px]" />
              {/* Subtle studio floor light bounce beneath the aluminum base */}
              <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2 w-[78%] h-10 md:h-14 rounded-full bg-gradient-to-r from-sky-400/25 via-white/30 to-fuchsia-400/25 blur-2xl" />
            </div>

            <img
              src="/FITGENCORE Analytics Dashboard Laptop Mockup.webp"
              alt="FITGENCORE Management System Dashboard on Laptop"
              width="1536"
              height="926"
              fetchPriority="high"
              decoding="async"
              className="relative z-10 w-full h-auto object-contain select-none pointer-events-none brightness-[1.08] contrast-[1.06] drop-shadow-[0_0_26px_rgba(255,255,255,0.18)]"
            />
          </div>

          {/* Open 4-Pillar System Bar (No Cards) */}
          <div className="w-full max-w-5xl mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-zinc-900 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-left">
            {systemPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.label} className="flex flex-col gap-2">
                  <Icon className="w-5 h-5 text-white" />
                  <h2 className="font-display font-bold text-xs sm:text-sm uppercase tracking-wider text-white">
                    {pillar.label}
                  </h2>
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 01 / PLATFORM MODULES — CLEAN CARD-FREE EDITORIAL INDEX */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="01 / PLATFORM MODULES"
            title="ENGINEERED FOR EFFICIENCY"
            subtitle="Ten tightly integrated modules built to simplify member management, automate everyday operations, and scale effortlessly with your gym."
            align="left"
            className="mb-12 sm:mb-16"
          />

          <div className="divide-y divide-zinc-900 border-t border-zinc-900">
            {moduleGroups.map((group) => (
              <div
                key={group.label}
                className="py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Left Column: Category Intro */}
                <div className="lg:col-span-4 lg:sticky lg:top-28">
                  <span className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-400 block mb-2.5">
                    {group.label}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight text-white mb-3">
                    {group.heading}
                  </h3>
                  <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-xs">
                    {group.summary}
                  </p>
                </div>

                {/* Right Column: Clean Open Feature Grid (No Cards) */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-8 sm:gap-y-10">
                  {group.items.map((feat) => {
                    const Icon = feat.icon;
                    return (
                      <div
                        key={feat.title}
                        className="group flex flex-col items-start gap-3"
                      >
                        <Icon className="w-5 h-5 text-white shrink-0" />
                        <div>
                          <h4 className="font-display font-bold text-sm sm:text-base uppercase tracking-wider text-white mb-1.5">
                            {feat.title}
                          </h4>
                          <p className="font-sans text-sm text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-colors">
                            {feat.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / CONNECTED QR ACCESS — CARD-FREE OPEN EDITORIAL SECTION */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="02 / SMART QR INTEGRATION"
            title="APP TO SCANNER. INSTANTLY SYNCED."
            subtitle="Pair the FITGENCORE Management System with the FITGENCORE App and our dedicated FITGENCORE QR Scanner Device for fast, contactless check-ins with zero front-desk friction."
            align="center"
            className="mx-auto mb-12 sm:mb-16 md:mb-20"
          />

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Showcase: Transparent FITGENCORE App + QR Scanner Device */}
            <div className="lg:col-span-6 relative flex items-center justify-center max-w-xl mx-auto lg:max-w-none w-full">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-4 sm:-inset-x-10 sm:-inset-y-6 z-0 flex items-center justify-center"
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] h-[78%] rounded-full bg-gradient-to-r from-blue-600/45 via-violet-500/40 to-fuchsia-500/40 blur-[65px] sm:blur-[85px] md:blur-[105px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[70%] rounded-[44px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.28)_0%,rgba(56,189,248,0.26)_45%,rgba(168,85,247,0.18)_72%,transparent_100%)] blur-[36px] sm:blur-[52px]" />
              </div>

              <img
                src="/qr-gym-access.webp"
                alt="FITGENCORE App Member QR Pass and FITGENCORE QR Scanner Device"
                width="1536"
                height="1024"
                loading="lazy"
                decoding="async"
                className="relative z-10 w-full h-auto max-h-[340px] sm:max-h-[430px] lg:max-h-[480px] object-contain brightness-[1.04] contrast-[1.03] drop-shadow-[0_0_24px_rgba(255,255,255,0.14)] select-none pointer-events-none"
              />
            </div>

            {/* Right Open 3-Step Flow (No Enclosing Cards) */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="divide-y divide-zinc-900 border-y border-zinc-900">
                {qrFlowSteps.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="py-6 sm:py-7 flex items-start gap-4 sm:gap-5"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-white shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <span className="font-mono text-[11px] text-zinc-400">
                            {item.step}
                          </span>
                          <h3 className="font-display font-bold text-base sm:text-lg uppercase tracking-wide text-white">
                            {item.title}
                          </h3>
                        </div>
                        <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-white">
                  <ShieldCheck className="w-4 h-4 text-white shrink-0" />
                  <span className="font-display font-bold text-[11px] uppercase tracking-wider text-zinc-300">
                    Real-Time Dashboard & Access Sync
                  </span>
                </div>
                <Button
                  to="/app-coming-soon"
                  variant="outline"
                  className="group w-full sm:w-auto px-6 py-2.5 text-xs shrink-0"
                >
                  Explore Mobile App
                  <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / OPERATIONAL LIFECYCLE — REDESIGNED APPLE TIMELINE */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="03 / OPERATIONAL LIFECYCLE"
            title="A DAY WITH FITGENCORE"
            subtitle="From opening the doors at dawn to reviewing daily performance at close, FITGENCORE keeps every operation running smoothly."
            align="center"
            className="mx-auto mb-14 sm:mb-20"
          />

          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Timeline Spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-transparent via-white/25 to-transparent"
            />

            <div className="flex flex-col gap-6 sm:gap-8 md:gap-10">
              {timelineSteps.map((step, index) => {
                const Icon = step.icon;
                const isRight = index % 2 === 0;
                return (
                  <m.div
                    key={step.time}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`relative flex flex-col md:flex-row items-stretch md:items-center pl-9 sm:pl-11 md:pl-0 ${
                      isRight ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white ring-4 ring-black shadow-[0_0_12px_rgba(255,255,255,0.5)] z-10"
                    />

                    {/* Card Side */}
                    <div
                      className={`w-full md:w-1/2 ${
                        isRight ? "md:pl-10 lg:pl-12" : "md:pr-10 lg:pr-12"
                      }`}
                    >
                      <div className="group rounded-[22px] sm:rounded-[26px] border border-white/[0.1] hover:border-white/25 bg-gradient-to-b from-zinc-900/80 via-zinc-950/95 to-black p-6 sm:p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_18px_44px_rgba(0,0,0,0.55)] transition-all duration-400">
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span className="inline-flex items-center rounded-full bg-white/[0.06] border border-white/[0.12] px-3 py-1 font-mono text-[11px] font-medium text-zinc-200 tracking-wider">
                            {step.time}
                          </span>
                          <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>

                        <h3 className="font-display font-bold text-base sm:text-lg text-white uppercase tracking-wide mb-2">
                          {step.title}
                        </h3>
                        <p className="font-sans text-sm text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-colors">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {/* Opposite Spacer */}
                    <div className="hidden md:block w-1/2" />
                  </m.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to transform your gym ?"
        subtitle="Simplify operations, manage finances, and keep your gym running smoothly with FITGENCORE."
      />
    </div>
  );
}
