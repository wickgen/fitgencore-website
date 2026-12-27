import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus, QrCode, ArrowRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import CTASection from "../components/CTASection";
import SEO from "../components/SEO";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("base");
  const [includeQrScanner, setIncludeQrScanner] = useState(false);
  const [country, setCountry] = useState(() => {
    return localStorage.getItem("fitgencore_country") || "LK";
  });

  useEffect(() => {
    const handleCountryChange = () => {
      setCountry(localStorage.getItem("fitgencore_country") || "LK");
    };
    window.addEventListener("fitgencore_country_change", handleCountryChange);
    return () =>
      window.removeEventListener(
        "fitgencore_country_change",
        handleCountryChange,
      );
  }, []);

  const getCurrencySymbol = (code) => {
    switch (code) {
      case "LK":
        return "Rs. ";
      case "GB":
        return "£";
      case "CA":
        return "CAD ";
      case "AU":
        return "AUD ";
      default:
        return "$";
    }
  };

  const currencySymbol = getCurrencySymbol(country);
  const isSriLanka = country === "LK";

  const originalBasePrice = isSriLanka
    ? selectedPlan === "base"
      ? 59999
      : 79999
    : selectedPlan === "base"
      ? 499
      : 799;

  const basePlanPrice = isSriLanka
    ? selectedPlan === "base"
      ? 39999
      : 59999
    : selectedPlan === "base"
      ? 399
      : 599;

  const plans = [
    {
      name: "BASE",
      desc: "Perfect for small gyms looking to simplify daily operations and grow with confidence.",
      monthlyPrice: isSriLanka ? 5999 : 29.99,
      annualPrice: isSriLanka ? 4799 : 23.99,
      currency: currencySymbol,
      features: [
        "Unlimited Members",
        "Unlimited SMS Alerts & Payment Reminders",
        "Role-Based Access",
        "Personal Trainers Management",
        "Member Documents Management (Workout & Diet Plans)",
        "Member Management",
        "Finance Management",
        "FITGENCORE APP",
        "WICKGUARD+",
        "24/7 Support",
      ],
      ctaText: "Get Started",
      ctaLink: "/contact?plan=BASE",
      recommended: false,
    },
    {
      name: "PERFORM",
      desc: "Built for growing and established gyms that require advanced management tools and greater operational flexibility.",
      monthlyPrice: isSriLanka ? 8999 : 49.99,
      annualPrice: isSriLanka ? 7199 : 39.99,
      currency: currencySymbol,
      features: [
        "Unlimited Members",
        "Unlimited SMS Alerts & Payment Reminders",
        "Role-Based Access",
        "Personal Trainers Management",
        "Member Documents Management (Workout & Diet Plans)",
        "Member Management",
        "Finance Management",
        "Inventory & POS Management",
        "AI Insights",
        "FITGENCORE APP",
        "WICKGUARD+",
        "24/7 Priority Support",
      ],
      ctaText: "Get Started",
      ctaLink: "/contact?plan=PERFORM",
      recommended: true,
    },
    {
      name: "DOMINATE",
      desc: "Tailored for multi-branch fitness businesses that require a fully customized solution, enterprise-grade management, and a complete digital fitness ecosystem.",
      priceText: "Custom",
      features: [
        "Unlimited Members",
        "Unlimited SMS Alerts & Payment Reminders",
        "Role-Based Access",
        "Personal Trainers Management",
        "Member Documents Management (Workout & Diet Plans)",
        "Member Management",
        "Finance Management",
        "Inventory & POS Management",
        "Multi-branch Support",
        "WICKY AI",
        "FITGENCORE APP",
        "WICKGUARD+",
        "Dedicated Onboarding & Migration",
        "24/7 Priority Support",
      ],
      ctaText: "Coming Soon",
      ctaLink: "/contact?plan=DOMINATE",
      recommended: false,
    },
  ];

  const faqs = [
    {
      q: "Can I upgrade or downgrade my base plan?",
      a: "Yes. You can adjust your plan at any point. Upgrades take effect immediately, while downgrades or cancellations apply to your next billing cycle.",
    },
    {
      q: "Do all packages support 3-month 0% interest payment options?",
      a: "Yes. Every FITGENCORE package (BASE, PERFORM, and DOMINATE) supports flexible 3-Month 0% Interest installment options ('Pay In 3') for software setup and integration.",
    },
    {
      q: "Does the software support multi-branch gym networks?",
      a: "Yes. Our DOMINATE (Custom) plan is specifically engineered for multi-branch operations, enabling unified reporting, centralized staff roles, and member roaming across locations.",
    },
    {
      q: "How does QR Access Control work with the FITGENCORE App?",
      a: "Members open their unique QR access pass inside the FITGENCORE App and scan it at the dedicated FITGENCORE QR Scanner Device at your gym entrance. Membership status is verified instantly and attendance syncs live to your dashboard.",
    },
    {
      q: "How does additional admin user pricing work?",
      a: isSriLanka
        ? "Additional admin access is Rs. 999/month per user account, and standard admin access is Rs. 499/month. The fee is added dynamically to your active monthly subscription."
        : `Additional admin access is ${currencySymbol}4.99/month per user account, and standard admin access is ${currencySymbol}2.49/month. The fee is added dynamically to your active monthly subscription.`,
    },
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: typeof faq.a === "string" ? faq.a : "",
      },
    })),
  };

  return (
    <div className="bg-black text-white relative">
      <SEO
        title="Pricing & Plans | FITGENCORE Gym Management System"
        description="Transparent pricing for boutique studios to multi-branch gyms. BASE from Rs. 5,999/mo, PERFORM from Rs. 8,999/mo, with optional FITGENCORE QR Scanner Device integration."
        keywords="gym software pricing, gym management system cost, fitness studio software subscription, qr gym access system"
        canonical="/pricing"
        schema={faqSchema}
      />

      {/* HERO — PURE-BLACK APPLE PRICING HEADER */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 md:pt-36 pb-10 sm:pb-14 md:pb-16 bg-black text-white">
        {/* Apple-style luminous gradient blooms in the section corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          {/* Top-left corner glow (blue -> cyan/violet) */}
          <div className="absolute -top-24 -left-24 sm:-top-28 sm:-left-20 w-[260px] h-[260px] sm:w-[380px] sm:h-[340px] md:w-[480px] md:h-[400px] rounded-full bg-gradient-to-br from-blue-600/50 via-sky-400/35 to-violet-500/20 blur-[80px] sm:blur-[105px] md:blur-[125px]" />
          {/* Bottom-right corner glow (violet -> fuchsia) */}
          <div className="absolute bottom-0 -right-24 sm:-right-20 w-[260px] h-[240px] sm:w-[380px] sm:h-[300px] md:w-[480px] md:h-[340px] rounded-full bg-gradient-to-tl from-fuchsia-500/45 via-violet-500/35 to-blue-600/20 blur-[80px] sm:blur-[105px] md:blur-[125px]" />
          {/* Smooth bottom fade into pure #000000 so there is no hard cutoff line */}
          <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-black to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[10px] font-display font-semibold tracking-[0.22em] text-zinc-300 uppercase select-none mb-5 sm:mb-6 backdrop-blur-sm">
            TRANSPARENT PRICING
          </span>

          <h1 className="font-display font-black text-[clamp(2rem,1.2rem+3.4vw,4.25rem)] italic uppercase tracking-tighter leading-[1.02] select-text mb-5 sm:mb-6 max-w-4xl">
            <span className="text-white text-glow-outline">PLANS BUILT</span>{" "}
            <br className="hidden sm:block" />
            <span className="text-zinc-500">TO SCALE.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base md:text-lg text-zinc-300 max-w-xl leading-relaxed mb-8 sm:mb-10">
            Select the operational capacity that fits your gym today and grow
            with confidence. Save 20% with annual billing.
          </p>

          {/* Apple Segmented Pill Billing Toggle */}
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] select-none"
          >
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`font-display text-[11px] tracking-wider uppercase font-semibold px-5 py-2 rounded-full transition-all duration-300 cursor-pointer ${
                !isAnnual
                  ? "bg-white text-black shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`font-display text-[11px] tracking-wider uppercase font-semibold px-5 py-2 rounded-full transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                isAnnual
                  ? "bg-white text-black shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <span>Annually</span>
              <span
                className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold transition-colors ${
                  isAnnual
                    ? "bg-black text-white"
                    : "bg-white/10 text-zinc-200"
                }`}
              >
                -20%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* SUBSCRIPTION PLAN CARDS */}
      <section className="pt-8 sm:pt-12 md:pt-14 pb-16 sm:pb-24 md:pb-28 border-b border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch">
            {plans.map((plan, index) => {
              const hasPrice = plan.monthlyPrice !== undefined;
              const currentPrice = isAnnual
                ? plan.annualPrice
                : plan.monthlyPrice;

              return (
                <div
                  key={plan.name}
                  className={`group relative overflow-hidden rounded-[24px] sm:rounded-[28px] p-7 sm:p-8 md:p-9 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 ${
                    index === 2 ? "md:col-span-2 lg:col-span-1" : ""
                  } ${
                    plan.recommended
                      ? "border border-white/40 bg-gradient-to-b from-zinc-800/70 via-zinc-950/95 to-black shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_24px_64px_rgba(0,0,0,0.75)]"
                      : "border border-white/[0.1] hover:border-white/25 bg-gradient-to-b from-zinc-900/85 via-zinc-950/95 to-black shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.6)]"
                  }`}
                >
                  <div>
                    {/* Plan Header */}
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <h2 className="font-display font-black text-xl uppercase tracking-wider text-white">
                        {plan.name}
                      </h2>
                      {plan.recommended && (
                        <span className="rounded-full bg-white text-black font-display font-extrabold uppercase text-[9px] tracking-widest px-3 py-1 shrink-0">
                          Recommended
                        </span>
                      )}
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed mb-7">
                      {plan.desc}
                    </p>

                    {/* Price Display */}
                    <div className="mb-7 pb-7 border-b border-white/[0.08]">
                      {hasPrice ? (
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                            <span className="font-display font-black text-[clamp(2rem,1.5rem+1.6vw,2.85rem)] leading-none tracking-tight text-white">
                              {plan.currency || "$"}
                              {isSriLanka
                                ? currentPrice.toLocaleString()
                                : currentPrice.toFixed(2)}
                            </span>
                            <span className="font-sans text-xs text-zinc-400">
                              / month
                            </span>
                          </div>
                          {isAnnual && (
                            <p className="font-sans text-[11px] text-zinc-400 mt-2">
                              Billed annually{" "}
                              <span className="text-zinc-500 line-through ml-1">
                                {plan.currency || "$"}
                                {isSriLanka
                                  ? plan.monthlyPrice.toLocaleString()
                                  : plan.monthlyPrice.toFixed(2)}
                              </span>
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="font-display font-black text-[clamp(2rem,1.5rem+1.6vw,2.85rem)] text-white leading-none tracking-tight">
                          {plan.priceText}
                        </div>
                      )}
                    </div>

                    {/* Feature List */}
                    <ul className="flex flex-col gap-3.5 mb-9">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-xs sm:text-[13px] text-zinc-300 leading-snug"
                        >
                          <span className="w-4 h-4 rounded-full bg-white/[0.08] border border-white/[0.12] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 text-white" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action CTA */}
                  <Button
                    to={plan.ctaLink}
                    variant={plan.recommended ? "primary" : "outline"}
                    className="group w-full text-center py-3.5"
                  >
                    {plan.ctaText}
                    <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              );
            })}
          </div>

          {/* Open Additional User Accounts Strip (No Card) */}
          <div className="mt-12 sm:mt-14 pt-8 border-t border-zinc-900 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start">
            <div className="md:col-span-4">
              <h3 className="font-display font-bold text-xs uppercase tracking-widest text-white">
                Need More User Accounts?
              </h3>
              <p className="font-sans text-xs text-zinc-500 mt-1">
                Billed separately and added to your active monthly subscription.
              </p>
            </div>
            <div className="md:col-span-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
              <div>
                <span className="font-sans text-xs text-zinc-400 block">
                  Additional Admin Access
                </span>
                <span className="font-display font-bold text-sm text-white">
                  {isSriLanka ? "Rs. 999 / month" : `${currencySymbol}4.99 / month`}
                </span>
              </div>
              <div className="hidden sm:block h-8 w-px bg-zinc-900" />
              <div>
                <span className="font-sans text-xs text-zinc-400 block">
                  Additional Standard Admin Access
                </span>
                <span className="font-display font-bold text-sm text-white">
                  {isSriLanka ? "Rs. 499 / month" : `${currencySymbol}2.49 / month`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / ONE-TIME SYSTEM SETUP CONFIGURATOR */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="01 / SYSTEM SETUP"
            title="CONFIGURE YOUR LICENSE"
            subtitle="Select your one-time FITGENCORE system setup package and optionally pair it with our dedicated QR Scanner Device."
            align="left"
            className="mb-12 sm:mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
            {/* Left Selector Column: 7 cols */}
            <div className="lg:col-span-7 space-y-8">
              {/* Base Setup Choice */}
              <div>
                <span className="block font-display font-bold text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-4">
                  Select System Package
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* BASE Setup Tile */}
                  <button
                    type="button"
                    onClick={() => setSelectedPlan("base")}
                    aria-pressed={selectedPlan === "base"}
                    className={`p-6 sm:p-7 rounded-[22px] sm:rounded-[24px] text-left flex flex-col justify-between transition-all duration-300 select-none cursor-pointer ${
                      selectedPlan === "base"
                        ? "border border-white bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-black shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.6)]"
                        : "border border-white/[0.1] hover:border-white/25 bg-gradient-to-b from-zinc-900/50 via-zinc-950/90 to-black"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between w-full mb-3">
                        <span className="font-display font-black text-lg uppercase tracking-wider text-white">
                          BASE
                        </span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                            selectedPlan === "base"
                              ? "border-white bg-white"
                              : "border-zinc-600"
                          }`}
                        >
                          {selectedPlan === "base" && (
                            <span className="w-1.5 h-1.5 rounded-full bg-black" />
                          )}
                        </span>
                      </div>
                      <span className="font-sans text-xs text-zinc-400 mb-6 block leading-relaxed">
                        Essential digital operations and onboarding for boutique
                        gyms and studios.
                      </span>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-xs text-zinc-500 line-through">
                          {isSriLanka ? "Rs. 59,999" : `${currencySymbol}499`}
                        </span>
                        <span className="font-display font-bold text-[9px] uppercase tracking-wider bg-white text-black px-2 py-0.5 rounded-full">
                          Limited Time
                        </span>
                      </div>
                      <span className="font-display font-black text-xl text-white">
                        {isSriLanka ? "Rs. 39,999" : `${currencySymbol}399`}
                      </span>
                    </div>
                  </button>

                  {/* PERFORM Setup Tile */}
                  <button
                    type="button"
                    onClick={() => setSelectedPlan("perform")}
                    aria-pressed={selectedPlan === "perform"}
                    className={`p-6 sm:p-7 rounded-[22px] sm:rounded-[24px] text-left flex flex-col justify-between transition-all duration-300 select-none cursor-pointer ${
                      selectedPlan === "perform"
                        ? "border border-white bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-black shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.6)]"
                        : "border border-white/[0.1] hover:border-white/25 bg-gradient-to-b from-zinc-900/50 via-zinc-950/90 to-black"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between w-full mb-3">
                        <span className="font-display font-black text-lg uppercase tracking-wider text-white">
                          PERFORM
                        </span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                            selectedPlan === "perform"
                              ? "border-white bg-white"
                              : "border-zinc-600"
                          }`}
                        >
                          {selectedPlan === "perform" && (
                            <span className="w-1.5 h-1.5 rounded-full bg-black" />
                          )}
                        </span>
                      </div>
                      <span className="font-sans text-xs text-zinc-400 mb-6 block leading-relaxed">
                        Advanced operations suite with POS and AI Insights for
                        established gyms.
                      </span>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-xs text-zinc-500 line-through">
                          {isSriLanka ? "Rs. 79,999" : `${currencySymbol}799`}
                        </span>
                        <span className="font-display font-bold text-[9px] uppercase tracking-wider bg-white text-black px-2 py-0.5 rounded-full">
                          Limited Time
                        </span>
                      </div>
                      <span className="font-display font-black text-xl text-white">
                        {isSriLanka ? "Rs. 59,999" : `${currencySymbol}599`}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Optional QR Access Hardware Add-On */}
              <div>
                <span className="block font-display font-bold text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-4">
                  Optional Access Control Hardware
                </span>
                <button
                  type="button"
                  onClick={() => setIncludeQrScanner((prev) => !prev)}
                  aria-pressed={includeQrScanner}
                  className={`w-full p-6 sm:p-7 rounded-[22px] sm:rounded-[24px] text-left flex items-start gap-4 transition-all duration-300 select-none cursor-pointer ${
                    includeQrScanner
                      ? "border border-white bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-black shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.6)]"
                      : "border border-white/[0.1] hover:border-white/25 bg-gradient-to-b from-zinc-900/50 via-zinc-950/90 to-black"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                        includeQrScanner
                          ? "border-white bg-white text-black"
                          : "border-zinc-600"
                      }`}
                    >
                      {includeQrScanner && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-white shrink-0" />
                        <span className="font-display font-bold text-sm uppercase tracking-wider text-white">
                          FITGENCORE QR Scanner Device
                        </span>
                      </div>
                      <span className="rounded-full bg-white/[0.08] border border-white/[0.12] px-2.5 py-0.5 font-display font-semibold text-[10px] uppercase tracking-wider text-zinc-200">
                        Quoted on Request
                      </span>
                    </div>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                      Pair your Management System with our dedicated FITGENCORE
                      QR Scanner Device and the FITGENCORE App for instant
                      contactless member check-ins and live attendance sync.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Right Summary Card: 5 cols */}
            <div className="lg:col-span-5 rounded-[24px] sm:rounded-[28px] border border-white/[0.14] bg-gradient-to-b from-zinc-900/85 via-zinc-950/95 to-black p-7 sm:p-9 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_24px_60px_rgba(0,0,0,0.7)] flex flex-col justify-between">
              <div>
                <span className="inline-block font-display font-semibold text-[10px] uppercase tracking-[0.22em] text-zinc-400 mb-4">
                  Selected Configuration
                </span>

                <h3 className="font-display font-black text-2xl uppercase tracking-wide text-white mb-2">
                  {selectedPlan === "base" ? "BASE Package" : "PERFORM Package"}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-zinc-400 mb-7 leading-relaxed">
                  {includeQrScanner
                    ? "Includes full one-time system setup, onboarding, and a tailored hardware quote for the FITGENCORE QR Scanner Device."
                    : "Includes one-time system software license, cloud configuration, and team onboarding."}
                </p>

                {/* Total Fee */}
                <div className="mb-7 pb-7 border-b border-white/[0.08]">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-display font-semibold text-[10px] uppercase tracking-widest text-zinc-400">
                      System Setup Fee
                    </span>
                    <span className="font-display font-bold text-[9px] uppercase tracking-wider bg-white text-black px-2.5 py-0.5 rounded-full">
                      Limited Time Offer
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-sans text-xs text-zinc-500 line-through">
                      {isSriLanka
                        ? `Rs. ${originalBasePrice.toLocaleString()}`
                        : `${currencySymbol}${originalBasePrice}`}
                    </span>
                    <div className="font-display font-black text-[clamp(2rem,1.4rem+2vw,2.85rem)] text-white leading-none tracking-tight">
                      {isSriLanka
                        ? `Rs. ${basePlanPrice.toLocaleString()}`
                        : `${currencySymbol}${basePlanPrice}`}
                    </div>
                    {includeQrScanner && (
                      <span className="font-sans text-xs text-zinc-400 mt-1.5">
                        + FITGENCORE QR Scanner Device (quoted with your setup)
                      </span>
                    )}
                  </div>
                </div>

                {/* Pay in 3 Callout */}
                <div className="mb-8 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-center">
                  <div className="font-display font-black text-lg sm:text-xl text-white tracking-tight uppercase leading-snug">
                    Pay in 3 Monthly Installments
                  </div>
                  <span className="font-sans text-xs text-zinc-300 mt-1.5 block">
                    3 easy interest-free installments
                  </span>
                  <span className="font-sans text-[11px] text-zinc-500 mt-1 block">
                    Valid for software integration
                  </span>
                </div>
              </div>

              <Button
                to={`/contact?plan=${selectedPlan.toUpperCase()}&hardware=${includeQrScanner ? "qr-scanner" : "none"}`}
                variant="primary"
                className="group w-full text-center py-4 !bg-white !text-black hover:!bg-zinc-200"
              >
                Request Custom Quotation
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / FREQUENTLY ASKED QUESTIONS — CLEAN CARD-FREE HAIRLINE ACCORDION */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="02 / INFORMATION OVERVIEW"
            title="FREQUENTLY ASKED QUESTIONS"
            align="center"
            className="mx-auto mb-12 sm:mb-16"
          />

          <div className="border-y border-zinc-900 divide-y divide-zinc-900">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="w-full py-6 sm:py-7 text-left flex items-center justify-between gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm cursor-pointer group"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-white uppercase tracking-wide group-hover:text-zinc-200 transition-colors">
                      {faq.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full border border-white/15 flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-white text-black border-white rotate-45"
                          : "text-zinc-400 group-hover:border-white/40 group-hover:text-white"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 sm:pb-7 pr-8 sm:pr-12 font-sans text-sm text-zinc-400 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Still have questions?"
        subtitle="Schedule a 1-on-1 demo call. Our onboarding experts will build a sample configuration for your gym."
        secondaryBtnText="Contact Us"
        secondaryBtnLink="/contact?demo=true#contact-form"
      />
    </div>
  );
}
