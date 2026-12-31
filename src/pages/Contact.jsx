import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { m, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { Instagram, Facebook, Tiktok } from "../components/SocialIcons";
import Button from "../components/Button";
import SEO from "../components/SEO";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      gymName: "",
      inquiryType: "sales",
      message: "",
    },
  });

  // Pre-fill fields based on search query params & scroll to form if requested
  useEffect(() => {
    const isDemo = searchParams.get("demo") === "true";
    const plan = searchParams.get("plan");
    const hardware = searchParams.get("hardware");

    if (isDemo) {
      setValue("inquiryType", "demo");
      setValue(
        "message",
        "I would like to schedule a live demo of the FITGENCORE Management System.",
      );
    } else if (plan) {
      const formattedPlan = plan.toUpperCase();
      setValue("inquiryType", "sales");
      setValue(
        "message",
        hardware === "qr-scanner"
          ? `I am interested in the ${formattedPlan} Plan along with the FITGENCORE QR Scanner Device.`
          : `I am interested in learning more about the ${formattedPlan} Plan pricing.`,
      );
    }

    if (isDemo || window.location.hash === "#contact-form") {
      setTimeout(() => {
        const formEl = document.getElementById("contact-form");
        if (formEl) {
          formEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, [searchParams, setValue]);

  const onSubmit = async (data) => {
    setSubmitError("");
    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/fitgencore@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: data.fullName,
            email: data.email,
            phone: data.phone,
            gym: data.gymName,
            inquiry: data.inquiryType,
            message: data.message,
          }),
        },
      );
      if (!response.ok) {
        throw new Error("Form submission failed");
      }
      setIsSubmitted(true);
    } catch {
      setSubmitError(
        "We couldn't deliver your message right now. Please try again or reach us directly at fitgencore@gmail.com or +94 777 344 299.",
      );
    }
  };

  const contactDetails = [
    {
      icon: Phone,
      title: "Direct Operations",
      detail: "+94 777 344 299",
      subDetail: "Mon – Fri, 9:00 AM – 5:00 PM IST",
      href: "tel:+94777344299",
    },
    {
      icon: Mail,
      title: "Electronic Mail",
      detail: "fitgencore@gmail.com",
      subDetail: "Average response under 2 hours",
      href: "mailto:fitgencore@gmail.com",
    },
    {
      icon: MapPin,
      title: "Corporate HQ",
      detail: "WICKGEN (Pvt) Ltd.",
      subDetail: "No: 63/A Devi Road, Kandy, Sri Lanka.",
    },
  ];

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/fitgencore/",
      name: "Instagram",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/share/1DN5U6D2Yq/?mibextid=wwXIfr",
      name: "Facebook",
    },
    {
      icon: Tiktok,
      href: "https://www.tiktok.com/@fitgencore?_r=1&_t=ZS-985ChZvFwm8",
      name: "TikTok",
    },
  ];

  const inputBaseClass =
    "w-full bg-white/[0.04] hover:bg-white/[0.06] focus:bg-white/[0.06] border px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-zinc-500 rounded-2xl outline-none focus:border-white transition-all duration-200";

  return (
    <div className="bg-black text-white relative">
      <SEO
        title="Contact Us & Get Started | FITGENCORE"
        description="Contact the FITGENCORE team to schedule a live demo, request custom gym software pricing, or ask about FITGENCORE QR Scanner Device integration."
        keywords="contact FITGENCORE, gym software demo, gym management quotation, gym system support"
        canonical="/contact"
      />

      {/* HERO — PURE-BLACK APPLE CONTACT HEADER WITH CORNER GRADIENT GLOWS */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 md:pt-36 pb-10 sm:pb-14 md:pb-16 bg-black text-white">
        {/* Corner luminous gradient blooms */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <div className="absolute -top-24 -left-24 sm:-top-28 sm:-left-20 w-[260px] h-[260px] sm:w-[380px] sm:h-[340px] md:w-[480px] md:h-[400px] rounded-full bg-gradient-to-br from-blue-600/45 via-sky-400/30 to-violet-500/20 blur-[80px] sm:blur-[105px] md:blur-[125px]" />
          <div className="absolute bottom-0 -right-24 sm:-right-20 w-[260px] h-[240px] sm:w-[380px] sm:h-[300px] md:w-[480px] md:h-[340px] rounded-full bg-gradient-to-tl from-fuchsia-500/40 via-violet-500/30 to-blue-600/20 blur-[80px] sm:blur-[105px] md:blur-[125px]" />
          <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-black to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[10px] font-display font-semibold tracking-[0.22em] text-zinc-300 uppercase select-none mb-5 sm:mb-6 backdrop-blur-sm">
            CONNECT WITH US
          </span>

          <h1 className="font-display font-black text-[clamp(2rem,1.2rem+3.4vw,4.25rem)] italic uppercase tracking-tighter leading-[1.02] select-text mb-5 sm:mb-6 max-w-4xl">
            <span className="text-white text-glow-outline">GET IN</span>{" "}
            <span className="text-zinc-500">TOUCH.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base md:text-lg text-zinc-300 max-w-xl leading-relaxed">
            Have questions about FITGENCORE, pricing, or getting started? Our
            team is ready to help you find the best setup for your gym.
          </p>
        </div>
      </section>

      {/* CONTACT DETAILS + OBSIDIAN INQUIRY FORM */}
      <section className="pt-8 sm:pt-12 md:pt-14 pb-20 sm:pb-28 md:pb-32 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* LEFT COLUMN: CARD-FREE EDITORIAL CONTACT INFO */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="mb-8">
                <span className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-400 block mb-2">
                  Operations HQ
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-white mb-3">
                  Talk To Our Team.
                </h2>
                <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-md">
                  Whether you run a single fitness studio or a growing
                  multi-branch network, reach out directly for a personalized
                  walkthrough or custom quotation.
                </p>
              </div>

              {/* Clean Hairline-Divided Contact Rows (No Cards) */}
              <div className="border-y border-zinc-900 divide-y divide-zinc-900">
                {contactDetails.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="py-6 flex items-start gap-4 group"
                    >
                      <Icon className="w-5 h-5 text-white shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="font-display font-semibold text-[10px] uppercase tracking-[0.2em] text-zinc-400 block">
                          {item.title}
                        </span>
                        <p className="font-display font-bold text-base text-white mt-1">
                          {item.href ? (
                            <a
                              href={item.href}
                              className="hover:text-zinc-300 transition-colors"
                            >
                              {item.detail}
                            </a>
                          ) : (
                            item.detail
                          )}
                        </p>
                        <p className="font-sans text-xs text-zinc-400 mt-0.5">
                          {item.subDetail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Office Hours & Social Links */}
              <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-6 sm:gap-8 pt-8">
                <div>
                  <h3 className="font-display text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.2em] mb-3">
                    Office Hours
                  </h3>
                  <p className="font-sans text-xs text-zinc-300 leading-relaxed">
                    Monday – Friday <br />
                    9:00 AM – 5:00 PM IST <br />
                    <span className="text-zinc-400">
                      Weekend responses may vary.
                    </span>
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.2em] mb-3">
                    Connect Online
                  </h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300"
                          aria-label={social.name}
                        >
                          <Icon className="w-4 h-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: SIGNATURE APPLE OBSIDIAN INQUIRY FORM */}
            <div
              id="contact-form"
              className="lg:col-span-7 rounded-[24px] sm:rounded-[28px] border border-white/[0.12] bg-gradient-to-b from-zinc-900/80 via-zinc-950/95 to-black p-6 sm:p-8 md:p-10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_24px_60px_rgba(0,0,0,0.7)]"
            >
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <m.form
                    key="contact-form"
                    onSubmit={handleSubmit(onSubmit)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5 sm:gap-6"
                  >
                    <div className="pb-2 border-b border-white/[0.08]">
                      <h2 className="font-display font-bold text-lg sm:text-xl uppercase tracking-wide text-white">
                        Send An Inquiry
                      </h2>
                      <p className="font-sans text-xs text-zinc-400 mt-1">
                        Fill out the details below and we will get back to you
                        shortly.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="fullName"
                          className="font-display font-semibold text-[10px] uppercase tracking-[0.18em] text-zinc-400"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          autoComplete="name"
                          placeholder="Your full name"
                          {...register("fullName", {
                            required: "Full name is required",
                          })}
                          className={`${inputBaseClass} ${
                            errors.fullName
                              ? "border-red-500/80"
                              : "border-white/[0.12]"
                          }`}
                        />
                        {errors.fullName && (
                          <span className="text-[11px] text-red-400 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {errors.fullName.message}
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="email"
                          className="font-display font-semibold text-[10px] uppercase tracking-[0.18em] text-zinc-400"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          placeholder="name@yourgym.com"
                          {...register("email", {
                            required: "Email is required",
                            pattern: {
                              value:
                                /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: "Invalid email address",
                            },
                          })}
                          className={`${inputBaseClass} ${
                            errors.email
                              ? "border-red-500/80"
                              : "border-white/[0.12]"
                          }`}
                        />
                        {errors.email && (
                          <span className="text-[11px] text-red-400 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Phone */}
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="phone"
                          className="font-display font-semibold text-[10px] uppercase tracking-[0.18em] text-zinc-400"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+94 77 000 0000"
                          {...register("phone", {
                            required: "Phone number is required",
                          })}
                          className={`${inputBaseClass} ${
                            errors.phone
                              ? "border-red-500/80"
                              : "border-white/[0.12]"
                          }`}
                        />
                        {errors.phone && (
                          <span className="text-[11px] text-red-400 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {errors.phone.message}
                          </span>
                        )}
                      </div>

                      {/* Gym Name */}
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="gymName"
                          className="font-display font-semibold text-[10px] uppercase tracking-[0.18em] text-zinc-400"
                        >
                          Gym / Studio Name *
                        </label>
                        <input
                          id="gymName"
                          type="text"
                          autoComplete="organization"
                          placeholder="Your gym name"
                          {...register("gymName", {
                            required: "Gym name is required",
                          })}
                          className={`${inputBaseClass} ${
                            errors.gymName
                              ? "border-red-500/80"
                              : "border-white/[0.12]"
                          }`}
                        />
                        {errors.gymName && (
                          <span className="text-[11px] text-red-400 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {errors.gymName.message}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Inquiry Type */}
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="inquiryType"
                        className="font-display font-semibold text-[10px] uppercase tracking-[0.18em] text-zinc-400"
                      >
                        Inquiry Type
                      </label>
                      <div className="relative">
                        <select
                          id="inquiryType"
                          {...register("inquiryType")}
                          className={`${inputBaseClass} border-white/[0.12] pr-11 appearance-none cursor-pointer`}
                        >
                          <option value="sales" className="bg-zinc-950 text-white">
                            General Product Inquiry
                          </option>
                          <option value="demo" className="bg-zinc-950 text-white">
                            Request live 1-on-1 demo
                          </option>
                          <option value="support" className="bg-zinc-950 text-white">
                            Technical support request
                          </option>
                          <option
                            value="partnership"
                            className="bg-zinc-950 text-white"
                          >
                            Partner integrations
                          </option>
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="message"
                        className="font-display font-semibold text-[10px] uppercase tracking-[0.18em] text-zinc-400"
                      >
                        Message / Notes
                      </label>
                      <textarea
                        id="message"
                        rows="4"
                        placeholder="Tell us about your gym, member count, branches, or current setup..."
                        {...register("message")}
                        className={`${inputBaseClass} border-white/[0.12] resize-none`}
                      />
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-200 leading-relaxed"
                      >
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      className="group w-full py-4 mt-1 !bg-white !text-black hover:!bg-zinc-200"
                    >
                      {isSubmitting ? "Submitting request..." : "Submit Inquiry"}
                      {!isSubmitting && (
                        <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      )}
                    </Button>
                  </m.form>
                ) : (
                  <m.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center justify-center text-center py-14 sm:py-16"
                  >
                    <div className="w-16 h-16 rounded-full bg-white/[0.08] border border-white/20 flex items-center justify-center mb-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]">
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="font-display font-black text-xl sm:text-2xl uppercase tracking-wide text-white mb-3">
                      Inquiry Received
                    </h2>
                    <p className="font-sans text-sm text-zinc-400 max-w-md leading-relaxed mb-8">
                      Your details have been received by our operations team. A
                      FITGENCORE specialist will reach out to your email address
                      within 2 hours.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                    >
                      Submit Another Inquiry
                    </Button>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
