import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, HelpCircle } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import CTASection from "../components/CTASection";
import SEO from "../components/SEO";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("base");
  const [includeZkteco, setIncludeZkteco] = useState(false);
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

  const getCurrencySymbol = (code) => {
    switch (code) {
      case "LK": return "Rs. ";
      case "GB": return "£";
      case "CA": return "CAD ";
      case "AU": return "AUD ";
      default: return "$";
    }
  };

  const currencySymbol = getCurrencySymbol(country);

  const isSriLanka = country === "LK";
  const originalBasePrice = isSriLanka
    ? (selectedPlan === "base" ? 59999 : 79999)
    : (selectedPlan === "base" ? 499 : 799);
  const basePlanPrice = isSriLanka 
    ? (selectedPlan === "base" ? 39999 : 59999) 
    : (selectedPlan === "base" ? 399 : 599);

  const zktecoPrice = 99999;
  const totalSystemPrice =
    basePlanPrice + ((isSriLanka && includeZkteco) ? zktecoPrice : 0);
  const totalOriginalPrice =
    originalBasePrice + ((isSriLanka && includeZkteco) ? zktecoPrice : 0);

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
        "2 Role-Based Access",
        "Personal Trainers Management",
        "Member Documents Management (Workout & Diet Plans)",
        "Member Management",
        "Finance Management",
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
        "3 Role-Based Access",
        "Personal Trainers Management",
        "Member Documents Management (Workout & Diet Plans)",
        "Member Management",
        "Finance Management",
        "Team Chat",
        "Inventory & POS Management",
        "AI Insights",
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
        "Custom Role-Based Access",
        "Personal Trainers Management",
        "Member Documents Management (Workout & Diet Plans)",
        "Member Management",
        "Finance Management",
        "Team Chat",
        "Inventory & POS Management",
        "Multi-branch Support",
        "WICKY AI",
        "FITGENCORE APP",
        "GOD'S EYE Monitoring System",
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
      a: "Yes. You can adjust your plan at any point. Upgrades take effect immediately, while downgrades or cancellations are applied to your next billing cycle.",
    },
    {
      q: "Do all packages support 3-month 0% interest payment options?",
      a: "Yes. Every FITGENCORE package (BASE, PERFORM, and DOMINATE) supports flexible 3-Month 0% Interest installment options ('Pay In 3') for system base setups and hardware integrations.",
    },
    {
      q: "Does the software support multi-branch gym networks?",
      a: "Yes, our DOMINATE (Custom) plan is specifically designed for multi-branch operations, enabling unified reporting, central staff roles, and member roaming across locations.",
    },
    {
      q: "Is ZKTeco SenseFace integration available globally?",
      a: "Our ZKTeco SenseFace hardware bundle is natively sold, installed, and warrantied in Sri Lanka. For international clients, we provide software-only licensing that integrates with standard network access systems.",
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
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": typeof faq.a === "string" ? faq.a : "",
      },
    })),
  };

  return (
    <div className="bg-white text-black">
      <SEO
        title="Pricing & Plans | FITGENCORE Gym Management System"
        description="Transparent pricing for boutique fitness boxes to multi-branch gyms. BASE from Rs. 5,999/mo, PERFORM from Rs. 8,999/mo, with optional ZKTeco hardware bundles."
        keywords="gym software pricing, gym management system cost, fitness studio software subscription, zkteco gym integration cost"
        canonical="/pricing"
        schema={faqSchema}
      />
      {/* HERO */}
      <section className="relative min-h-[85vh] flex flex-col justify-center text-center items-center pt-24 pb-12 border-b border-zinc-900 overflow-hidden bg-black text-white">
        {/* Background Gritty Gym Image with Vignette */}
        <div className="absolute inset-0 z-0 bg-black">
          <img
            src="/hero4.webp"
            alt="Pricing Hero"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[center_bottom] contrast-125 opacity-60 pointer-events-none select-none"
          />
          {/* Radial gradient mask for dark vignette effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        </div>

        <span className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3.5 py-1.5 text-[10px] font-display font-medium tracking-[0.25em] text-zinc-350 uppercase select-none w-fit mb-6 backdrop-blur-sm z-10">
          TRANSPARENT SUBSCRIPTIONS
        </span>
        <h1 className="font-display font-black text-[5.5vw] lg:text-[4vw] italic uppercase tracking-tighter leading-none select-text mb-6 z-10">
          <span className="text-white text-glow-outline mr-[0.25em]">
            THE PRICING
          </span>{" "}
          <br />
          <span className="text-zinc-500">SCHEDULING.</span>
        </h1>
        <p className="font-sans text-base text-zinc-300 max-w-xl leading-relaxed mb-12 z-10">
          Select the operation capacity that fits your fitness studio. Save 20%
          by committing to annual billing cycles.
        </p>

        {/* Annual/Monthly Toggle */}
        <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-1.5 rounded-none z-10 select-none backdrop-blur-sm">
          <button
            onClick={() => setIsAnnual(false)}
            className={`font-display text-[10px] tracking-wider uppercase font-semibold px-4 py-2 transition-all ${
              !isAnnual
                ? "bg-white text-black"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`font-display text-[10px] tracking-wider uppercase font-semibold px-4 py-2 transition-all flex items-center gap-1.5 ${
              isAnnual
                ? "bg-white text-black"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Annually{" "}
            <span className="text-[9px] px-1 bg-black/40 border border-white/10 text-white font-mono">
              -20%
            </span>
          </button>
        </div>
      </section>

      {/* PLAN CARDS */}
      <section className="py-24 md:py-32 border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan, index) => {
              const hasPrice = plan.monthlyPrice !== undefined;
              const currentPrice = isAnnual
                ? plan.annualPrice
                : plan.monthlyPrice;

              return (
                <div
                  key={index}
                  className={`border flex flex-col justify-between p-8 bg-white relative transition-all duration-300 ${
                    plan.recommended
                      ? "border-black border-glow lg:scale-[1.03] z-10"
                      : "border-zinc-200 hover:border-zinc-400"
                  }`}
                >
                  {/* Recommended Badge */}
                  {plan.recommended && (
                    <span className="absolute top-0 right-8 -translate-y-1/2 bg-black text-white font-display font-extrabold uppercase text-[9px] tracking-widest px-3 py-1.5">
                      RECOMMENDED
                    </span>
                  )}

                  {/* Corner styling for premium cards */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-zinc-300" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-zinc-300" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-zinc-300" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-zinc-300" />

                  {/* Top Details */}
                  <div>
                    <h3 className="font-display font-black text-xl uppercase tracking-wider text-black mb-2">
                      {plan.name}
                    </h3>
                    <p className="font-sans text-xs text-zinc-500 leading-relaxed mb-6">
                      {plan.desc}
                    </p>

                    {/* Price display */}
                    <div className="mb-8 pb-8 border-b border-zinc-200">
                      {hasPrice ? (
                        <div className="flex items-baseline gap-1">
                          <span className="font-display font-black text-5xl text-black">
                            {plan.currency || "$"}
                            {isSriLanka ? currentPrice.toLocaleString() : currentPrice.toFixed(2)}
                          </span>
                          <span className="font-sans text-xs text-zinc-500">
                            / month
                          </span>
                        </div>
                      ) : (
                        <div
                          className={`font-display font-black text-black leading-tight ${
                            plan.priceText.length > 15 ? "text-2xl" : "text-5xl"
                          }`}
                        >
                          {plan.priceText}
                        </div>
                      )}
                    </div>

                    {/* Feature bullet lists */}
                    <ul className="flex flex-col gap-4 mb-10">
                      {plan.features.map((feature, fIndex) => (
                        <li
                          key={fIndex}
                          className="flex items-start gap-3 text-xs text-zinc-600"
                        >
                          <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <Button
                    to={plan.ctaLink}
                    variant={plan.recommended ? "primary" : "secondary"}
                    className="w-full text-center"
                  >
                    {plan.ctaText}
                  </Button>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-xs text-zinc-500 text-left border-l-2 border-zinc-200 pl-4 space-y-2.5 max-w-3xl">
            <p className="font-semibold text-zinc-800">
              Need More User Accounts?
            </p>
            <div className="space-y-1 text-zinc-500 italic">
              <p>Additional Admin Access — {isSriLanka ? "Rs. 999/month" : `${currencySymbol}4.99/month`}</p>
              <p>Additional Standard Admin Access — {isSriLanka ? "Rs. 499/month" : `${currencySymbol}2.49/month`}</p>
            </div>
            <p className="text-zinc-500 italic">
              Each additional user account is billed separately and added to
              your monthly subscription.
            </p>
          </div>
        </div>
      </section>

      {/* PLAN SELECTOR & SYSTEM CONFIGURATOR */}
      <section className="py-24 md:py-32 border-b border-zinc-200 bg-zinc-50/30">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading
            badge="01 / PLAN CONFIGURATION"
            title="CHOOSE A PLAN"
            subtitle="Configure your FITGENCORE system base license and optional hardware bundle."
            align="left"
            className="mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left selector form: 7 columns */}
            <div className="lg:col-span-7 space-y-8">
              {/* Plan Choice */}
              <div>
                <label className="block font-display font-bold text-xs uppercase tracking-wider text-zinc-400 mb-4">
                  Select Base Plan
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* BASE Card */}
                  <button
                    onClick={() => setSelectedPlan("base")}
                    className={`p-6 border text-left flex flex-col justify-between transition-all select-none ${
                      selectedPlan === "base"
                        ? "border-black bg-white ring-1 ring-black"
                        : "border-zinc-200 bg-white hover:border-zinc-400"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between w-full mb-4">
                        <span className="font-display font-black text-lg uppercase tracking-wider text-black">
                          BASE
                        </span>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            selectedPlan === "base"
                              ? "border-black bg-black"
                              : "border-zinc-300"
                          }`}
                        >
                          {selectedPlan === "base" && (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </div>
                      </div>
                      <span className="font-sans text-xs text-zinc-500 mb-6 block leading-relaxed">
                        Essential digital operations for boutique fitness boxes.
                      </span>
                    </div>

                    <div className="pt-4 border-t border-zinc-100 flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-xs text-zinc-400 line-through">
                          {isSriLanka ? "Rs. 59,999" : `${currencySymbol}499`}
                        </span>
                        <span className="font-display font-bold text-[9px] uppercase tracking-wider bg-black text-white px-2 py-0.5 rounded-full">
                          Limited Time
                        </span>
                      </div>
                      <span className="font-display font-black text-xl text-black">
                        {isSriLanka ? "Rs. 39,999" : `${currencySymbol}399`}
                      </span>
                    </div>
                  </button>

                  {/* PERFORM Card */}
                  <button
                    onClick={() => setSelectedPlan("perform")}
                    className={`p-6 border text-left flex flex-col justify-between transition-all select-none ${
                      selectedPlan === "perform"
                        ? "border-black bg-white ring-1 ring-black"
                        : "border-zinc-200 bg-white hover:border-zinc-400"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between w-full mb-4">
                        <span className="font-display font-black text-lg uppercase tracking-wider text-black">
                          PERFORM
                        </span>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            selectedPlan === "perform"
                              ? "border-black bg-black"
                              : "border-zinc-300"
                          }`}
                        >
                          {selectedPlan === "perform" && (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </div>
                      </div>
                      <span className="font-sans text-xs text-zinc-500 mb-6 block leading-relaxed">
                        Advanced operations suite for established gyms.
                      </span>
                    </div>

                    <div className="pt-4 border-t border-zinc-100 flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-xs text-zinc-400 line-through">
                          {isSriLanka ? "Rs. 79,999" : `${currencySymbol}799`}
                        </span>
                        <span className="font-display font-bold text-[9px] uppercase tracking-wider bg-black text-white px-2 py-0.5 rounded-full">
                          Limited Time
                        </span>
                      </div>
                      <span className="font-display font-black text-xl text-black">
                        {isSriLanka ? "Rs. 59,999" : `${currencySymbol}599`}
                      </span>
                    </div>
                  </button>
                </div>
              </div>
              {/* Hardware Option */}
              {isSriLanka && (
                <div>
                  <label className="block font-display font-bold text-xs uppercase tracking-wider text-zinc-400 mb-4">
                    Access Control Hardware
                  </label>
                  <button
                    onClick={() => setIncludeZkteco(!includeZkteco)}
                    className={`w-full p-6 border text-left flex items-start gap-4 transition-all bg-white select-none ${
                      includeZkteco
                        ? "border-black ring-1 ring-black"
                        : "border-zinc-200 hover:border-zinc-400"
                    }`}
                  >
                    <div className="mt-1">
                      <div
                        className={`w-5 h-5 border flex items-center justify-center transition-all ${
                          includeZkteco
                            ? "border-black bg-black text-white"
                            : "border-zinc-300"
                        }`}
                      >
                        {includeZkteco && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-black text-sm uppercase tracking-wider text-black">
                            Bundle with ZKTeco SenseFace 2A
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display font-black text-xs text-black bg-zinc-100 px-2 py-0.5">
                            + Rs. {zktecoPrice.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <p className="font-sans text-xs text-zinc-500 leading-relaxed">
                        Integrate your base system with state-of-the-art ZKTeco
                        SenseFace access control hardware supporting RFID card
                        validation, facial recognition, and fingerprint
                        authentication.
                      </p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Right configuration & pricing total card: 5 columns */}
            <div className="lg:col-span-5 bg-white border border-zinc-200 p-8 relative flex flex-col justify-between h-full">
              {/* Corner accent lines */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-zinc-300" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-zinc-300" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-zinc-300" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-zinc-300" />

              <div>
                <span className="inline-block font-display font-bold text-[9px] uppercase tracking-widest text-zinc-400 mb-6">
                  Selected Configuration
                </span>

                <h4 className="font-display font-black text-2xl uppercase tracking-wider text-black mb-2">
                  {selectedPlan === "base"
                    ? "BASE Package"
                    : "PERFORM Package"}
                </h4>
                <p className="font-sans text-xs text-zinc-500 mb-8 leading-relaxed">
                  {includeZkteco && isSriLanka
                    ? "Includes full system base license, software onboarding, and bundled ZKTeco SenseFace 2A-07 biometric hardware integration."
                    : "Base system software license and onboarding access control setup."}
                </p>

                {/* Pricing Display */}
                <div className="mb-8 pb-8 border-b border-zinc-200">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="block font-display font-bold text-[10px] uppercase tracking-wider text-zinc-400">
                      Total System Fee
                    </span>
                    <span className="font-display font-bold text-[9px] uppercase tracking-wider bg-black text-white px-2 py-0.5 rounded-full">
                      Limited Time Offer
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-sans text-xs text-zinc-400 line-through">
                        {isSriLanka ? `Rs. ${totalOriginalPrice.toLocaleString()}` : `${currencySymbol}${totalOriginalPrice}`}
                      </span>
                    </div>
                    <div className="font-display font-black text-4xl sm:text-5xl text-black leading-none tracking-tight">
                      {isSriLanka ? `Rs. ${totalSystemPrice.toLocaleString()}` : `${currencySymbol}${totalSystemPrice}`}
                    </div>
                  </div>
                </div>

                {/* Big Installment Marketing Callout */}
                <div className="mb-8 p-6 bg-zinc-50 border border-zinc-200 text-center">
                  <div className="font-display font-black text-2xl sm:text-3xl text-black tracking-tight uppercase leading-tight">
                    Pay in 3 Monthly Installments
                  </div>
                  <span className="font-sans text-[11px] text-zinc-500 mt-2 block">
                    Pay in 3 Easy Interest-Free Installments
                  </span>
                  <span className="font-sans text-[10px] text-zinc-400 mt-1 block">
                    Only valid for software Intergration
                  </span>
                </div>
              </div>

              <Button
                to={`/contact?plan=${selectedPlan.toUpperCase()}&hardware=${includeZkteco ? "zkteco" : "none"}`}
                variant="primary"
                className="w-full text-center py-4"
              >
                Request Custom Quotation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS Accordion */}
      <section className="py-24 md:py-32 border-b border-zinc-200 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading
            badge="02 / INFORMATION OVERVIEW"
            title="FREQUENTLY ASKED QUESTIONS"
            align="center"
            className="mx-auto mb-16"
          />

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="border border-zinc-200 bg-zinc-50/40 transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-black uppercase tracking-wider">
                      {faq.q}
                    </span>
                    <HelpCircle
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-black" : "text-zinc-400"
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 border-t border-zinc-200/50 font-sans text-sm text-zinc-600 leading-relaxed">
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
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
