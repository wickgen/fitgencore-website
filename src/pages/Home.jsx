import { useState, useEffect, useRef } from "react";
import { m } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Users,
  TrendingUp,
  CreditCard,
  ArrowRight,
  Smartphone,
  QrCode,
  Clock,
  ShieldCheck,
  Sparkles,
  Activity,
  MessageSquare,
} from "lucide-react";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import SEO from "../components/SEO";
import { AppleLogo, PlayStoreLogo } from "../components/SocialIcons";

function CountUp({ value, duration = 1.8, suffix = "" }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min(
              (timestamp - startTimestamp) / (duration * 1000),
              1,
            );
            const easeProgress = progress * (2 - progress); // easeOutQuad
            setCount(Math.floor(easeProgress * value));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(value);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 },
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={elementRef}>
      {count}
      {suffix}
    </span>
  );
}

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08, // typing speed stagger
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.01,
      },
    },
  };

  return (
    <div className="bg-black text-white relative">
      <SEO
        title="FITGENCORE — The Core of Next Generation Fitness"
        ogTitle="FITGENCORE"
        description="FITGENCORE is shaping the next generation of fitness through innovation, technology, and connected experiences—featuring the FITGENCORE Management System, Smart QR Access Control, and FITGENCORE Mobile App."
        keywords="FITGENCORE, FitgenCore, Fitgen Core, FITGENCORE gym management system, FITGENCORE app, next generation fitness, QR gym access control, fitness ecosystem"
        canonical="/"
      />
      {/* HERO SECTION */}
      <section className="relative min-h-[56dvh] sm:min-h-[68dvh] md:min-h-[85dvh] max-h-[960px] flex flex-col justify-between pt-16 sm:pt-20 md:pt-24 pb-6 sm:pb-10 md:pb-12 overflow-hidden border-b border-zinc-900 bg-black">
        {/* Background High-Res Hero Athlete Image — clear, uncropped, sized cleanly below navbar */}
        <div className="absolute inset-0 z-0 bg-black pointer-events-none select-none">
          <div className="absolute inset-x-0 bottom-0 h-[44dvh] sm:h-[56dvh] md:h-[68dvh] lg:h-[70dvh] max-h-[640px] 2xl:max-h-[720px]">
            <img
              src="/hero-home.webp"
              alt="FITGENCORE Athlete Ready to Dominate"
              width="2000"
              height="666"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-[81%_bottom] md:object-contain md:object-right-bottom hero-edge-fade"
            />
          </div>
          {/* Mobile-only bottom fade so text remains legible over lower area */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent md:hidden" />
        </div>

        {/* Hero Title & Info Row */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full flex-grow flex flex-col justify-end z-10 pb-4 sm:pb-10 lg:pb-20 pt-16 sm:pt-20 md:pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Massive Display Title & Details (Positioned closer to the athlete) */}
            <div className="lg:col-span-8 xl:col-span-8 lg:pl-14 xl:pl-28 2xl:pl-36 flex flex-col text-left">
              <m.h1
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="font-display font-black text-[clamp(1.75rem,1rem+3.2vw,4rem)] italic uppercase tracking-tighter leading-[1.02] select-text mb-4 sm:mb-6"
              >
                <div className="flex flex-row flex-wrap sm:flex-nowrap">
                  {"READY TO DOMINATE.".split(" ").map((word, wordIndex) => (
                    <div
                      key={wordIndex}
                      className={`inline-block mr-[0.25em] whitespace-nowrap shrink-0 ${
                        wordIndex === 1
                          ? "text-zinc-500"
                          : "text-white text-glow-outline"
                      }`}
                    >
                      {word.split("").map((char, charIndex) => (
                        <m.span
                          key={charIndex}
                          variants={letterVariants}
                          className="inline-block"
                        >
                          {char}
                        </m.span>
                      ))}
                    </div>
                  ))}
                </div>
              </m.h1>

              <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl mb-6">
                FITGENCORE is shaping the next generation of fitness through
                innovation, technology, and connected experiences. Built to
                empower people, professionals, and businesses to go further.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-fit sm:w-auto">
                <Button
                  to="/about"
                  variant="primary"
                  className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-6 sm:!py-3 !text-[10px] sm:!text-xs !bg-white !text-black hover:!bg-zinc-200"
                >
                  More About Us{" "}
                  <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY FITGENCORE (FEATURE HIGHLIGHTS) */}
      <section className="py-16 sm:pt-16 sm:pb-24 md:pb-32 border-b border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="01 / FITGENCORE TECHNOLOGY"
            title="FITGENCORE GYM MANAGEMENT SYSTEM"
            subtitle="Powerful tools designed to simplify gym operations, automate everyday tasks, and give gym owners greater control from a single location to a growing multi-branch business."
            align="left"
            className="mb-12 sm:mb-16 md:mb-20"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-7">
            {/* Feature 1 */}
            <div className="group relative overflow-hidden rounded-[20px] sm:rounded-[28px] border border-white/[0.1] hover:border-white/25 bg-gradient-to-b from-zinc-900/85 via-zinc-950/95 to-black p-4 sm:p-8 md:p-9 min-h-0 sm:min-h-[290px] md:min-h-[310px] flex flex-col justify-between shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <div className="relative z-10 flex justify-between items-start">
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/[0.08] border border-white/[0.14] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] flex items-center justify-center text-white group-hover:bg-white group-hover:text-black group-hover:scale-105 transition-all duration-300">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white/[0.05] border border-white/[0.08] font-mono text-[10px] sm:text-[11px] text-zinc-400 group-hover:text-white group-hover:border-white/20 transition-colors">
                  01
                </span>
              </div>
              <div className="relative z-10 mt-4 sm:mt-10">
                <h3 className="font-display font-bold text-base sm:text-xl text-white uppercase mb-1.5 sm:mb-3 tracking-wide">
                  Membership Control
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-colors">
                  Manage member registrations, memberships, renewals, and
                  records with an intuitive platform that keeps everything
                  organized in one place.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative overflow-hidden rounded-[20px] sm:rounded-[28px] border border-white/[0.1] hover:border-white/25 bg-gradient-to-b from-zinc-900/85 via-zinc-950/95 to-black p-4 sm:p-8 md:p-9 min-h-0 sm:min-h-[290px] md:min-h-[310px] flex flex-col justify-between shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <div className="relative z-10 flex justify-between items-start">
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/[0.08] border border-white/[0.14] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] flex items-center justify-center text-white group-hover:bg-white group-hover:text-black group-hover:scale-105 transition-all duration-300">
                  <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white/[0.05] border border-white/[0.08] font-mono text-[10px] sm:text-[11px] text-zinc-400 group-hover:text-white group-hover:border-white/20 transition-colors">
                  02
                </span>
              </div>
              <div className="relative z-10 mt-4 sm:mt-10">
                <h3 className="font-display font-bold text-base sm:text-xl text-white uppercase mb-1.5 sm:mb-3 tracking-wide">
                  Automated Billing
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-colors">
                  Automate recurring billing, generate invoices, manage member
                  payments, and track outstanding balances with ease.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="md:col-span-2 lg:col-span-1 group relative overflow-hidden rounded-[20px] sm:rounded-[28px] border border-white/[0.1] hover:border-white/25 bg-gradient-to-b from-zinc-900/85 via-zinc-950/95 to-black p-4 sm:p-8 md:p-9 min-h-0 sm:min-h-[290px] md:min-h-[310px] flex flex-col justify-between shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <div className="relative z-10 flex justify-between items-start">
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/[0.08] border border-white/[0.14] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] flex items-center justify-center text-white group-hover:bg-white group-hover:text-black group-hover:scale-105 transition-all duration-300">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white/[0.05] border border-white/[0.08] font-mono text-[10px] sm:text-[11px] text-zinc-400 group-hover:text-white group-hover:border-white/20 transition-colors">
                  03
                </span>
              </div>
              <div className="relative z-10 mt-4 sm:mt-10">
                <h3 className="font-display font-bold text-base sm:text-xl text-white uppercase mb-1.5 sm:mb-3 tracking-wide">
                  Analytics & Insights
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-colors">
                  Track attendance, memberships, revenue, and key business
                  metrics through intuitive dashboards and detailed reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DASHBOARD SHOWCASE */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="02 / DASHBOARD PREVIEW"
            title="EXPLORE THE FITGENCORE DASHBOARD"
            subtitle="Explore the FITGENCORE dashboard and see how effortlessly you can manage members, billing, attendance, and daily operations all from one powerful, easy to use platform."
            align="center"
            className="mx-auto mb-8 sm:mb-10 md:mb-12"
          />

          {/* Showcase Device Wrapper */}
          <div className="relative max-w-6xl mx-auto pt-2 pb-4 sm:pb-6 md:pb-8 flex flex-col items-center">
            {/* Dashboard Laptop Mockup with Apple-style ambient gradient aura */}
            <div className="w-full max-w-5xl relative flex justify-center">
              {/* Apple-style multi-layered luminous gradient glow behind the laptop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-4 sm:-inset-x-8 sm:-inset-y-6 md:-inset-x-16 md:-inset-y-10 z-0 flex items-center justify-center"
              >
                {/* Wide atmospheric gradient bloom (blue -> violet -> fuchsia) */}
                <div className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] h-[78%] rounded-full bg-gradient-to-r from-blue-600/50 via-violet-500/45 to-fuchsia-500/45 blur-[65px] sm:blur-[80px] md:blur-[120px]" />
                {/* Focused rim backlight directly framing the dark MacBook bezel */}
                <div className="absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[82%] h-[74%] rounded-[40px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.28)_0%,rgba(99,102,241,0.26)_45%,rgba(168,85,247,0.22)_72%,transparent_100%)] blur-[36px] sm:blur-[44px] md:blur-[64px]" />
                {/* Subtle studio floor light bounce beneath the aluminum base */}
                <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2 w-[78%] h-10 md:h-14 rounded-full bg-gradient-to-r from-sky-400/20 via-violet-400/20 to-fuchsia-400/20 blur-2xl" />
              </div>

              <img
                src="/FITGENCORE Analytics Dashboard Laptop Mockup.webp"
                alt="FITGENCORE Analytics Dashboard Laptop Mockup"
                width="1536"
                height="926"
                loading="lazy"
                decoding="async"
                className="relative z-10 w-full h-auto object-contain select-none pointer-events-none brightness-[1.05] contrast-[1.04]"
              />
            </div>

            {/* Action Buttons */}
            <div className="mt-7 sm:mt-10 md:mt-12 flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 z-20 w-full">
              <Button
                to="/features"
                variant="primary"
                className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-8 sm:!py-3.5 !text-[10px] sm:!text-xs font-display font-bold uppercase tracking-wider"
              >
                EXPLORE FITGENCORE
                <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button
                to="/contact?demo=true#contact-form"
                variant="outline"
                className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-8 sm:!py-3.5 !text-[10px] sm:!text-xs font-display font-bold uppercase tracking-wider"
              >
                REQUEST A DEMO
                <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="py-14 sm:py-20 bg-black border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            <div className="text-center py-6 px-3 border-r border-b lg:border-b-0 border-zinc-800">
              <h4 className="font-display font-black text-[clamp(2rem,1.3rem+2.8vw,3.75rem)] leading-none text-white mb-2">
                <CountUp value={1000} suffix="+" />
              </h4>
              <p className="font-display text-[10px] text-zinc-400 tracking-widest uppercase">
                MEMBERS
              </p>
            </div>
            <div className="text-center py-6 px-3 border-b lg:border-b-0 lg:border-r border-zinc-800">
              <h4 className="font-display font-black text-[clamp(2rem,1.3rem+2.8vw,3.75rem)] leading-none text-white mb-2">
                <CountUp value={98} suffix="%" />
              </h4>
              <p className="font-display text-[10px] text-zinc-400 tracking-widest uppercase">
                MEMBER RETENTION
              </p>
            </div>
            <div className="text-center py-6 px-3 border-r border-zinc-800">
              <h4 className="font-display font-black text-[clamp(2rem,1.3rem+2.8vw,3.75rem)] leading-none text-white mb-2">
                <CountUp value={350} suffix="+" />
              </h4>
              <p className="font-display text-[10px] text-zinc-400 tracking-widest uppercase">
                DAILY CHECK-INS
              </p>
            </div>
            <div className="text-center py-6 px-3">
              <h4 className="font-display font-black text-[clamp(2rem,1.3rem+2.8vw,3.75rem)] leading-none text-white mb-2">
                <CountUp value={4} suffix="+" />
              </h4>
              <p className="font-display text-[10px] text-zinc-400 tracking-widest uppercase">
                GYM PARTNERS
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WICKY AI SECTION */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="03 / AI INTELLIGENCE"
            title="MEET WICKY AI"
            subtitle="Your intelligent fitness and operations assistant built into FITGENCORE, turning live gym data into clear insights, retention alerts, and smarter coaching."
            align="center"
            className="mx-auto mb-12 sm:mb-16 md:mb-20"
          />

          <div className="max-w-6xl mx-auto relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-y-6 lg:gap-x-16 items-center relative z-10">
              {/* Intro (Top on mobile, Top-Left on desktop) */}
              <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end flex flex-col text-left">
                <div className="inline-flex items-center bg-white/[0.06] border border-white/15 text-white px-3.5 py-1 rounded-full text-[9px] sm:text-[10px] font-display font-bold uppercase tracking-wider w-fit mb-4 sm:mb-5">
                  <span>Powered by WICKY AI</span>
                </div>

                <h3 className="font-display font-black text-[clamp(1.375rem,1rem+1.6vw,2.25rem)] text-white uppercase tracking-tight mb-3 sm:mb-4 leading-tight">
                  Smarter Decisions. Effortless Operations.
                </h3>

                <p className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                  WICKY AI works right inside FITGENCORE, analyzing attendance
                  trends, flagging upcoming renewal risks early, summarizing
                  daily revenue, and helping trainers craft personalized workout
                  and nutrition guidance in seconds.
                </p>
              </div>

              {/* Wicky AI Mascot (Middle on mobile, Right column spanning both rows on desktop) */}
              <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex justify-center items-center py-2 lg:py-0">
                <div className="relative group flex items-center justify-center max-w-full">
                  {/* Electric blue -> cyan -> violet Apple-style luminous aura matching Wicky */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-8 sm:-inset-12 z-0 flex items-center justify-center"
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] h-[88%] rounded-full bg-gradient-to-br from-blue-600/55 via-sky-500/40 to-violet-600/40 blur-[65px] sm:blur-[85px] md:blur-[105px] transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[72%] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.36)_0%,rgba(37,99,235,0.28)_50%,transparent_100%)] blur-[36px] sm:blur-[48px]" />
                  </div>

                  <img
                    src="/wicky-ai.webp"
                    alt="WICKY AI Assistant for FITGENCORE"
                    width="1254"
                    height="1254"
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 w-auto max-h-[250px] sm:max-h-[340px] lg:max-h-[400px] object-contain drop-shadow-[0_24px_48px_rgba(37,99,235,0.28)] transform group-hover:-translate-y-2 transition-transform duration-500 select-none pointer-events-none"
                  />
                </div>
              </div>

              {/* Open 4-Capability Strip & CTA (Below Wicky on mobile, Bottom-Left on desktop) */}
              <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start flex flex-col">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 py-6 border-y border-zinc-900 mb-7">
                  <div className="flex flex-col items-start gap-2.5">
                    <Sparkles className="w-5 h-5 text-white" />
                    <span className="font-display text-[11px] font-bold text-zinc-200 uppercase tracking-wider">
                      AI Insights
                    </span>
                  </div>

                  <div className="flex flex-col items-start gap-2.5">
                    <TrendingUp className="w-5 h-5 text-white" />
                    <span className="font-display text-[11px] font-bold text-zinc-200 uppercase tracking-wider">
                      Retention Alerts
                    </span>
                  </div>

                  <div className="flex flex-col items-start gap-2.5">
                    <Activity className="w-5 h-5 text-white" />
                    <span className="font-display text-[11px] font-bold text-zinc-200 uppercase tracking-wider">
                      Smart Coaching
                    </span>
                  </div>

                  <div className="flex flex-col items-start gap-2.5">
                    <MessageSquare className="w-5 h-5 text-white" />
                    <span className="font-display text-[11px] font-bold text-zinc-200 uppercase tracking-wider">
                      Instant Answers
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Built Into Your Workflow
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Always-on intelligence synced across your dashboard,
                      trainers, and member activity.
                    </p>
                  </div>
                  <Button
                    to="/features"
                    variant="outline"
                    className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-5 sm:!py-2.5 !text-[10px] sm:!text-xs font-bold uppercase tracking-wider shrink-0"
                  >
                    Explore Wicky
                    <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QR ACCESS CONTROL */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="04 / SMART ACCESS"
            title="QR ACCESS CONTROL"
            subtitle="Connect the FITGENCORE App with the dedicated FITGENCORE QR Scanner Device for fast, contactless gym entry. Members scan their in-app QR pass at the entrance to verify memberships and log attendance automatically in real time."
            align="center"
            className="mx-auto mb-12 sm:mb-16 md:mb-20"
          />

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Transparent FITGENCORE App + QR Scanner Device Showcase */}
            <div className="lg:col-span-6 relative flex items-center justify-center max-w-xl mx-auto lg:max-w-none w-full">
              {/* Apple-style luminous gradient glow framing the phone and scanner hardware */}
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

            {/* Right Column: Details & Capabilities directly on black canvas */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                {/* Brand Logo & Instant Check-In Badge */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-zinc-900">
                  <img
                    src="/fitgencore-navbar-logo.webp"
                    alt="FITGENCORE Logo"
                    width="800"
                    height="135"
                    loading="lazy"
                    decoding="async"
                    className="h-5 md:h-6 w-auto object-contain opacity-95"
                  />

                  <div className="inline-flex items-center gap-2 text-white">
                    <ShieldCheck className="w-4 h-4 text-white" />
                    <span className="font-display font-bold text-[11px] uppercase tracking-wider text-zinc-300">
                      Instant Check-In
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="mb-8">
                  <span className="font-display font-bold text-[10px] uppercase tracking-widest text-zinc-400 block mb-1.5">
                    FITGENCORE App + QR Scanner Device
                  </span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-3">
                    Smart QR Check-In
                  </h3>
                  <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                    FITGENCORE pairs the FITGENCORE App with our dedicated FITGENCORE QR Scanner Device to deliver fast, secure, and automated gym access. Members simply open their unique QR code inside the FITGENCORE App and scan it at the FITGENCORE QR Scanner Device to verify active memberships, control entry, and sync live attendance directly to your dashboard.
                  </p>
                </div>

                {/* Open 4-Feature Row (No Cards) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-zinc-900 mb-8">
                  <div className="flex flex-col items-start gap-2.5">
                    <Smartphone className="w-5 h-5 text-white" />
                    <span className="font-display text-[11px] font-bold text-zinc-200 uppercase tracking-wider">
                      FITGENCORE App
                    </span>
                  </div>

                  <div className="flex flex-col items-start gap-2.5">
                    <QrCode className="w-5 h-5 text-white" />
                    <span className="font-display text-[11px] font-bold text-zinc-200 uppercase tracking-wider">
                      QR Scanner Device
                    </span>
                  </div>

                  <div className="flex flex-col items-start gap-2.5">
                    <Clock className="w-5 h-5 text-white" />
                    <span className="font-display text-[11px] font-bold text-zinc-200 uppercase tracking-wider">
                      Live Attendance
                    </span>
                  </div>

                  <div className="flex flex-col items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-white" />
                    <span className="font-display text-[11px] font-bold text-zinc-200 uppercase tracking-wider">
                      Auto Verify
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Bar: Setup Info & CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider">
                    Dedicated Scanner & App Sync
                  </h5>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Seamless real-time connection between the FITGENCORE App, the FITGENCORE QR Scanner Device, and your dashboard.
                  </p>
                </div>
                <Button
                  to="/pricing"
                  variant="outline"
                  className="group w-full sm:w-auto px-5 py-2.5 text-xs font-bold uppercase tracking-wider self-start sm:self-auto shrink-0"
                >
                  Explore Plans
                  <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE PLATFORM */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="05 / MOBILE PLATFORM"
            title="FITGENCORE APP"
            subtitle="Dominate your fitness journey with the FITGENCORE App. Built to complete the FITGENCORE ecosystem, it brings fitness users, personal trainers, and gyms together in one powerful platform designed for the next generation of fitness."
            align="center"
            className="mx-auto mb-12 sm:mb-16"
          />

          <div className="max-w-6xl mx-auto relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-y-6 lg:gap-x-16 items-center relative z-10">
              {/* App Info (Top on mobile, Top-Left on desktop) */}
              <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end flex flex-col justify-center text-left">
                <div className="inline-flex items-center bg-white/5 border border-white/15 text-white px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-display font-bold uppercase tracking-wider w-fit mb-4 sm:mb-6 shadow-sm">
                  <span>Launching Soon</span>
                </div>

                <h3 className="font-display font-black text-[clamp(1.375rem,1rem+1.6vw,2.25rem)] text-white uppercase tracking-tight mb-3 sm:mb-5 leading-tight">
                  The Complete Fitness Ecosystem In Your Pocket
                </h3>

                <p className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                  From smarter workouts and progress tracking to trainers, gyms, challenges, and your fitness community, FITGENCORE brings your entire fitness journey together in one connected experience.
                </p>
              </div>

              {/* Phone Mockup (Middle on mobile, Right spanning both rows on desktop) */}
              <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex justify-center items-center my-2 lg:my-0">
                <div className="relative group max-w-full flex items-center justify-center">
                  {/* Apple-style multi-layered luminous gradient glow behind the phone */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-10 -inset-y-6 sm:-inset-x-14 sm:-inset-y-8 z-0 flex items-center justify-center"
                  >
                    {/* Wide atmospheric gradient bloom (blue -> violet -> fuchsia) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[82%] rounded-full bg-gradient-to-br from-blue-600/50 via-violet-500/45 to-fuchsia-500/45 blur-[65px] sm:blur-[85px] md:blur-[105px] transition-transform duration-500 group-hover:scale-105" />
                    {/* Focused rim backlight directly framing the phone silhouette */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] h-[76%] rounded-[48px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.34)_0%,rgba(56,189,248,0.3)_45%,rgba(168,85,247,0.22)_72%,transparent_100%)] blur-[36px] sm:blur-[52px]" />
                    {/* Subtle light bounce beneath the phone */}
                    <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[80%] h-10 rounded-full bg-gradient-to-r from-sky-400/25 via-white/30 to-fuchsia-400/25 blur-2xl" />
                  </div>

                  <img
                    src="/Fitgencore_Fitness_Phone_Promo.webp"
                    alt="FITGENCORE Mobile App"
                    width="816"
                    height="1224"
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 w-auto max-h-[300px] sm:max-h-[420px] lg:max-h-[520px] object-contain brightness-[1.06] contrast-[1.04] drop-shadow-[0_0_24px_rgba(255,255,255,0.16)] transform group-hover:-translate-y-2 transition-transform duration-500 select-none pointer-events-none"
                  />
                </div>
              </div>

              {/* Store Download Buttons (Below phone mockup on mobile, Bottom-Left on desktop) */}
              <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start pt-1 lg:pt-2 w-full text-center lg:text-left">
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-zinc-400 block mb-3">
                  Available Soon On iOS & Android
                </span>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  {/* Apple App Store */}
                  <Link
                    to="/app-coming-soon"
                    className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/15 text-white px-3.5 py-2 rounded-full border border-white/20 hover:border-white/40 transition-all duration-300 shadow-md group select-none shrink-0"
                  >
                    <AppleLogo className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white transition-transform duration-300 group-hover:scale-105 shrink-0" />
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[7px] uppercase font-bold text-zinc-400 leading-none whitespace-nowrap">Download on the</span>
                      <span className="text-[11px] font-bold text-white leading-tight font-display tracking-wider whitespace-nowrap mt-0.5">App Store</span>
                    </div>
                  </Link>

                  {/* Google Play Store */}
                  <Link
                    to="/app-coming-soon"
                    className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/15 text-white px-3.5 py-2 rounded-full border border-white/20 hover:border-white/40 transition-all duration-300 shadow-md group select-none shrink-0"
                  >
                    <PlayStoreLogo className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:scale-105 shrink-0" />
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[7px] uppercase font-bold text-zinc-400 leading-none whitespace-nowrap">GET IT ON</span>
                      <span className="text-[11px] font-bold text-white leading-tight font-display tracking-wider whitespace-nowrap mt-0.5">Google Play</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <CTASection />
    </div>
  );
}
