import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Users,
  TrendingUp,
  CreditCard,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Fingerprint,
  ScanFace,
  KeyRound,
  ShieldCheck,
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
  // Testimonials state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [country, setCountry] = useState(() => {
    return localStorage.getItem("fitgencore_country") || "LK";
  });



  useEffect(() => {
    const handleCountryChange = () => {
      setCountry(localStorage.getItem("fitgencore_country") || "LK");
    };
    window.addEventListener("fitgencore_country_change", handleCountryChange);
    return () => window.removeEventListener("fitgencore_country_change", handleCountryChange);
  }, []);

  const testimonials = [
    {
      quote:
        "FITGENCORE has made running our gym incredibly easy. Our daily operations, from member check-ins to billing and attendance, are now smooth and stress-free. The financial tools have been a game changer we can easily track our income and expenses and instantly see whether the gym is operating at a profit or a loss. It has given us better control over the business and more time to focus on our members.",
      author: "Ascend Fitness Studios",
      location: "Matale",
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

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
    <div className="bg-white text-black relative">
      <SEO
        title="Fitgencore"
        description="Fitgencore is the all-in-one SaaS gym management platform. Automate memberships, biometric attendance, billing, workouts, diet plans, and trainer operations."
        keywords="gym management software, gym software, biometric gym attendance, fitness club management, gym billing system, workout planner, fitness saas"
        canonical="/"
      />
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex flex-col justify-between pt-24 pb-12 overflow-hidden border-b border-zinc-200 bg-black">
        {/* Background Gritty Gym Image with Grayscale & Vignette */}
        <div className="absolute inset-0 z-0 bg-black">
          <picture>
            <source media="(max-width: 767px)" srcSet="/hero1-mobile.webp" type="image/webp" />
            <img
              src="/hero1.webp"
              alt="FitgenCore Gym Hero"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-bottom contrast-125 opacity-60 pointer-events-none select-none"
            />
          </picture>
          {/* Radial gradient mask for dark vignette effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        </div>

        {/* Hero Title & Info Row */}
        <div className="relative max-w-7xl mx-auto px-6 w-full flex-grow flex flex-col justify-end z-10 pb-16 lg:pb-24 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Massive Display Title & Details (Left-aligned & shifted down) */}
            <div className="lg:col-span-10 xl:col-span-10 flex flex-col text-left">
              <motion.h1
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="font-display font-black text-[5.5vw] sm:text-[5vw] lg:text-[clamp(2.5rem,3.4vw,3.75rem)] xl:text-[3.75rem] italic uppercase tracking-tighter leading-none select-text mb-6"
              >
                <div className="flex flex-row overflow-hidden flex-nowrap whitespace-nowrap">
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
                        <motion.span
                          key={charIndex}
                          variants={letterVariants}
                          className="inline-block"
                        >
                          {char}
                        </motion.span>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.h1>

              <p className="font-sans text-sm md:text-base text-zinc-300 leading-relaxed max-w-xl mb-6">
                FITGENCORE is shaping the next generation of fitness through
                innovation, technology, and connected experiences. Built to
                empower people, professionals, and businesses to go further.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button
                  to="/about"
                  variant="primary"
                  className="group w-full sm:w-auto !bg-white !text-black hover:!bg-zinc-200"
                >
                  More About Us{" "}
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY FITGENCORE (FEATURE HIGHLIGHTS) */}
      <section className="pt-12 md:pt-16 pb-24 md:pb-32 border-b border-zinc-200 bg-zinc-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="01 / FITGENCORE TECHNOLOGY"
            title="FITGENCORE GYM MANAGEMENT SYSTEM"
            subtitle="Powerful tools designed to simplify gym operations, automate everyday tasks, and give gym owners greater control from a single location to a growing multi-branch business."
            align="left"
            className="mb-16 md:mb-20"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="border border-zinc-200 hover:border-black/20 bg-zinc-50/60 p-8 transition-all duration-300 group flex flex-col justify-between aspect-[4/3] relative">
              <div className="flex justify-between items-start">
                <div className="p-2 border border-zinc-200 bg-zinc-100 group-hover:border-black transition-all duration-300">
                  <Users className="w-6 h-6 text-black" />
                </div>
                <span className="font-mono text-xs text-zinc-400 group-hover:text-zinc-600 transition-colors">
                  01
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-black uppercase mb-3 tracking-wide">
                  Membership Control
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Manage member registrations, memberships, renewals, and
                  records with an intuitive platform that keeps everything
                  organized in one place.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="border border-zinc-200 hover:border-black/20 bg-zinc-50/60 p-8 transition-all duration-300 group flex flex-col justify-between aspect-[4/3] relative">
              <div className="flex justify-between items-start">
                <div className="p-2 border border-zinc-200 bg-zinc-100 group-hover:border-black transition-all duration-300">
                  <CreditCard className="w-6 h-6 text-black" />
                </div>
                <span className="font-mono text-xs text-zinc-400 group-hover:text-zinc-600 transition-colors">
                  02
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-black uppercase mb-3 tracking-wide">
                  Automated Billing
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Automate recurring billing, generate invoices, manage member
                  payments, and track outstanding balances with ease.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="border border-zinc-200 hover:border-black/20 bg-zinc-50/60 p-8 transition-all duration-300 group flex flex-col justify-between aspect-[4/3] relative">
              <div className="flex justify-between items-start">
                <div className="p-2 border border-zinc-200 bg-zinc-100 group-hover:border-black transition-all duration-300">
                  <TrendingUp className="w-6 h-6 text-black" />
                </div>
                <span className="font-mono text-xs text-zinc-400 group-hover:text-zinc-600 transition-colors">
                  03
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-black uppercase mb-3 tracking-wide">
                  Analytics & Insights
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Track attendance, memberships, revenue, and key business
                  metrics through intuitive dashboards and detailed reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DASHBOARD SHOWCASE */}
      <section className="py-24 md:py-32 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="02 / DASHBOARD PREVIEW"
            title="EXPLORE THE FITGENCORE DASHBOARD"
            subtitle="Explore the FITGENCORE dashboard and see how effortlessly you can manage members, billing, attendance, and daily operations all from one powerful, easy to use platform."
            align="center"
            className="mx-auto mb-6 md:mb-8"
          />

          {/* Showcase Device Wrapper */}
          <div className="relative max-w-6xl mx-auto pt-0 pb-6 md:pb-8 flex flex-col items-center">
            {/* Dashboard Laptop Mockup */}
            <div className="w-full max-w-5xl relative z-10 flex justify-center">
              <img
                src="/FITGENCORE Analytics Dashboard Laptop Mockup.webp"
                alt="FitgenCore Analytics Dashboard Laptop Mockup"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain select-none pointer-events-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 z-20 w-full px-4">
              <Button
                to="/features"
                variant="primary"
                className="group w-full sm:w-auto px-8 py-3.5 text-xs font-display font-bold uppercase tracking-wider"
              >
                EXPLORE FITGENCORE
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button
                to="/contact?demo=true#contact-form"
                variant="outline"
                className="group w-full sm:w-auto px-8 py-3.5 text-xs font-display font-bold uppercase tracking-wider"
              >
                REQUEST A DEMO
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="py-20 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center py-6 border-r border-zinc-200 last:border-r-0">
              <h4 className="font-display font-black text-4xl sm:text-6xl text-black mb-2">
                <CountUp value={1000} suffix="+" />
              </h4>
              <p className="font-display text-[10px] text-zinc-500 tracking-widest uppercase">
                MEMBERS
              </p>
            </div>
            <div className="text-center py-6 border-r border-zinc-200 last:border-r-0 lg:border-r">
              <h4 className="font-display font-black text-4xl sm:text-6xl text-black mb-2">
                <CountUp value={98} suffix="%" />
              </h4>
              <p className="font-display text-[10px] text-zinc-500 tracking-widest uppercase">
                MEMBER RETENTION
              </p>
            </div>
            <div className="text-center py-6 border-r border-zinc-200 last:border-r-0">
              <h4 className="font-display font-black text-4xl sm:text-6xl text-black mb-2">
                <CountUp value={350} suffix="+" />
              </h4>
              <p className="font-display text-[10px] text-zinc-500 tracking-widest uppercase">
                DAILY CHECK-INS
              </p>
            </div>
            <div className="text-center py-6 last:border-0">
              <h4 className="font-display font-black text-4xl sm:text-6xl text-black mb-2">
                <CountUp value={4} suffix="+" />
              </h4>
              <p className="font-display text-[10px] text-zinc-500 tracking-widest uppercase">
                GYM PARTNERS
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACCESS CONTROL INTEGRATION */}
      {country === "LK" && (
        <section className="py-24 md:py-32 border-b border-zinc-200 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading
              badge="03 / HARDWARE INTEGRATION"
              title="BIOMETRIC ACCESS CONTROL"
              subtitle="Integrate FITGENCORE with our biometric access control systems for a complete, connected solution that automates member authentication and provides secure, seamless access to your gym."
              align="center"
              className="mx-auto mb-16"
            />

            <div className="max-w-6xl mx-auto border border-zinc-200 rounded-2xl overflow-hidden bg-white shadow-xl grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Terminal Image Display */}
              <div className="lg:col-span-5 relative overflow-hidden bg-black min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-center justify-center">
                <img
                  src="/Modern Gym Entrance Biometric Access.webp"
                  alt="ZKTeco SenseFace 2A Modern Gym Entrance Biometric Access"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center select-none pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Right Column: Details & Capabilities */}
              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between bg-white">
                <div>
                  {/* Brand Logo & 1 Year Warranty Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-zinc-100">
                    <img
                      src="/zkteco_clean.webp"
                      alt="ZKTeco Logo"
                      loading="lazy"
                      decoding="async"
                      className="h-6 md:h-7 w-auto object-contain opacity-90"
                    />

                    {/* 1 Year Warranty Badge (Replacing 15% OFF) */}
                    <div className="inline-flex items-center gap-2 bg-black text-white rounded-xl px-3.5 py-1.5 shadow-sm">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span className="font-display font-black text-xs uppercase tracking-wider">
                        1 Year Warranty
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="mb-8">
                    <span className="font-display font-bold text-[10px] uppercase tracking-widest text-zinc-400 block mb-1">
                      Flagship Hardware
                    </span>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-black uppercase tracking-tight mb-3">
                      ZKTeco SenseFace 2A
                    </h3>
                    <p className="font-sans text-sm text-zinc-650 leading-relaxed">
                      FITGENCORE integrates with the ZKTeco SenseFace 2A to deliver fast, secure, and automated gym access. With facial recognition, fingerprint authentication, RFID card access, and PIN verification, the device connects directly with FITGENCORE to verify members, control entry, and automatically track attendance.
                    </p>
                  </div>

                  {/* Grid of Capability Cards (4 Authentication Methods) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                    {/* Face Recognition */}
                    <div className="bg-zinc-50 border border-zinc-200/70 rounded-xl p-3.5 flex flex-col items-center justify-center text-center gap-2 hover:border-zinc-300 hover:bg-white transition-all duration-300 shadow-xs">
                      <div className="w-9 h-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center">
                        <ScanFace className="w-4.5 h-4.5 text-black" />
                      </div>
                      <span className="text-[11px] font-bold text-zinc-800 uppercase tracking-wider">Face ID</span>
                    </div>

                    {/* Fingerprint */}
                    <div className="bg-zinc-50 border border-zinc-200/70 rounded-xl p-3.5 flex flex-col items-center justify-center text-center gap-3 hover:border-zinc-300 hover:bg-white transition-all duration-300 shadow-xs">
                      <div className="w-9 h-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center">
                        <Fingerprint className="w-4.5 h-4.5 text-black" />
                      </div>
                      <span className="text-[11px] font-bold text-zinc-800 uppercase tracking-wider">Fingerprint</span>
                    </div>

                    {/* RFID */}
                    <div className="bg-zinc-50 border border-zinc-200/70 rounded-xl p-3.5 flex flex-col items-center justify-center text-center gap-2 hover:border-zinc-300 hover:bg-white transition-all duration-300 shadow-xs">
                      <div className="w-9 h-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center">
                        <CreditCard className="w-4.5 h-4.5 text-black" />
                      </div>
                      <span className="text-[11px] font-bold text-zinc-800 uppercase tracking-wider">RFID Card</span>
                    </div>

                    {/* PIN Verification */}
                    <div className="bg-zinc-50 border border-zinc-200/70 rounded-xl p-3.5 flex flex-col items-center justify-center text-center gap-2 hover:border-zinc-300 hover:bg-white transition-all duration-300 shadow-xs">
                      <div className="w-9 h-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center">
                        <KeyRound className="w-4.5 h-4.5 text-black" />
                      </div>
                      <span className="text-[11px] font-bold text-zinc-800 uppercase tracking-wider">PIN Code</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar: 24/7 Support & Pricing CTA */}
                <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h5 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                      24/7 Dedicated Support
                    </h5>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Professional on site installation, setup & continuous warranty support.
                    </p>
                  </div>
                  <Button
                    to="/pricing"
                    variant="outline"
                    className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold uppercase tracking-wider self-start sm:self-auto"
                  >
                    View Hardware Bundle
                    <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MOBILE PLATFORM */}
      <section className="py-24 md:py-32 border-b border-zinc-200 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="04 / MOBILE PLATFORM"
            title="FITGENCORE APP"
            subtitle="Dominate your fitness journey with the FITGENCORE App. Built to complete the FITGENCORE ecosystem, it brings fitness users, personal trainers, and gyms together in one powerful platform designed for the next generation of fitness."
            align="center"
            className="mx-auto mb-16"
          />

          <div className="max-w-5xl mx-auto bg-zinc-50/50 border border-zinc-200 rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-16 shadow-xl relative overflow-hidden">
            {/* Subtle Ambient Glow */}
            <div className="absolute top-1/2 right-1/4 -translate-y-1/2 translate-x-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-zinc-200/50 rounded-full filter blur-3xl pointer-events-none -z-0 max-w-full" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              {/* Left Column: App Info & Download Buttons */}
              <div className="lg:col-span-7 flex flex-col justify-center text-left">
                <div className="inline-flex items-center gap-2 bg-black text-white px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-display font-bold uppercase tracking-wider w-fit mb-4 sm:mb-6 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Launching Soon</span>
                </div>

                <h3 className="font-display font-black text-xl sm:text-3xl lg:text-4xl text-black uppercase tracking-tight mb-3 sm:mb-5 leading-tight">
                  The Complete Fitness Ecosystem In Your Pocket
                </h3>

                <p className="font-sans text-xs sm:text-base text-zinc-650 leading-relaxed mb-6 sm:mb-8 max-w-xl">
                  From smarter workouts and progress tracking to trainers, gyms, challenges, and your fitness community, FITGENCORE brings your entire fitness journey together in one connected experience.
                </p>

                {/* Store Download Buttons */}
                <div className="pt-2 w-full">
                  <span className="text-[9px] sm:text-[10px] font-display font-bold uppercase tracking-widest text-zinc-400 block mb-3">
                    Available Soon On iOS & Android
                  </span>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3.5 max-w-md w-full">
                    {/* Apple App Store */}
                    <Link
                      to="/app-coming-soon"
                      className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 bg-black hover:bg-zinc-800 text-white px-2.5 py-2 sm:px-5 sm:py-2.5 rounded-xl border border-black hover:border-zinc-800 transition-all duration-300 shadow-md group select-none w-full"
                    >
                      <AppleLogo className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-transform duration-300 group-hover:scale-105 shrink-0" />
                      <div className="flex flex-col text-left">
                        <span className="text-[7px] sm:text-[9px] uppercase font-bold text-zinc-400 leading-tight whitespace-nowrap">Download on the</span>
                        <span className="text-[10px] sm:text-xs font-bold text-white leading-tight font-display tracking-wider whitespace-nowrap">App Store</span>
                      </div>
                    </Link>

                    {/* Google Play Store */}
                    <Link
                      to="/app-coming-soon"
                      className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 bg-black hover:bg-zinc-800 text-white px-2.5 py-2 sm:px-5 sm:py-2.5 rounded-xl border border-black hover:border-zinc-800 transition-all duration-300 shadow-md group select-none w-full"
                    >
                      <PlayStoreLogo className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-105 shrink-0" />
                      <div className="flex flex-col text-left">
                        <span className="text-[7px] sm:text-[9px] uppercase font-bold text-zinc-400 leading-tight whitespace-nowrap">GET IT ON</span>
                        <span className="text-[10px] sm:text-xs font-bold text-white leading-tight font-display tracking-wider whitespace-nowrap">Google Play</span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Column: Phone Mockup */}
              <div className="lg:col-span-5 flex justify-center items-center mt-6 lg:mt-0">
                <div className="relative group max-w-full">
                  <div className="absolute -inset-4 bg-gradient-to-b from-black/5 to-black/20 rounded-[40px] filter blur-xl transform group-hover:scale-105 transition-transform duration-500 pointer-events-none" />
                  <img
                    src="/Fitgencore_Fitness_Phone_Promo.webp"
                    alt="FITGENCORE Mobile App"
                    loading="lazy"
                    decoding="async"
                    className="relative w-auto max-h-[340px] sm:max-h-[460px] lg:max-h-[520px] object-contain drop-shadow-2xl transform group-hover:-translate-y-2 transition-transform duration-500 select-none pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32 mb-16 md:mb-24 bg-zinc-50/30">
        <div className="max-w-4xl mx-auto px-6 text-center relative flex flex-col items-center">
          <SectionHeading
            badge="05 / TRUSTED VOICE"
            title="Real Stories. Real Results."
            className="mb-12"
          />

          <div className="min-h-[180px] flex items-center justify-center mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl"
              >
                <p className="font-sans text-lg md:text-xl text-black leading-relaxed italic mb-6">
                  "{testimonials[currentTestimonial].quote}"
                </p>
                <div className="font-display font-extrabold uppercase text-xs tracking-wider text-black">
                  {testimonials[currentTestimonial].author}
                </div>
                <div className="text-xs text-zinc-500 mt-1">
                  {testimonials[currentTestimonial].role && (
                    <>{testimonials[currentTestimonial].role} — </>
                  )}
                  {testimonials[currentTestimonial].location}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-4">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 border border-zinc-200 rounded-full flex items-center justify-center text-zinc-650 hover:text-black hover:border-black transition-all select-none focus:outline-none"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-10 h-10 border border-zinc-200 rounded-full flex items-center justify-center text-zinc-650 hover:text-black hover:border-black transition-all select-none focus:outline-none"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <CTASection isAnimated={true} />
    </div>
  );
}
