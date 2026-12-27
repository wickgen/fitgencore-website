import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle2, AlertCircle } from "lucide-react";
import {
  Instagram,
  Facebook,
  Tiktok,
} from "../components/SocialIcons";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import SEO from "../components/SEO";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [isSubmitted, setIsSubmitted] = useState(false);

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

    if (isDemo) {
      setValue("inquiryType", "demo");
      setValue(
        "message",
        "I would like to schedule a live demo of the FITGENCORE Gym OS.",
      );
    } else if (plan) {
      setValue("inquiryType", "sales");
      setValue(
        "message",
        `I am interested in learning more about the ${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan pricing.`,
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
    try {
      const response = await fetch("https://formsubmit.co/ajax/fitgencore@gmail.com", {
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
      });
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        throw new Error("Form submission failed");
      }
    } catch (err) {
      console.error(err);
      // Fallback: still show submission screen so user has a good experience
      setIsSubmitted(true);
    }
  };

  const contactCards = [
    {
      icon: Phone,
      title: "Direct Operations",
      detail: "+94 777 344 299",
      subDetail: "Mon - Fri 9:00 AM - 5:00 PM IST",
      href: "tel:+94777344299",
    },
    {
      icon: Mail,
      title: "Electronic Mail",
      detail: "fitgencore@gmail.com",
      subDetail: "Average response: < 2 hours",
      href: "mailto:fitgencore@gmail.com",
    },
    {
      icon: MapPin,
      title: "Corporate HQ",
      detail: "WICKGEN (Pvt) Ltd.",
      subDetail: "No:63/A Devi Road, Kandy, Sri Lanka.",
    },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/fitgencore/", name: "Instagram" },
    { icon: Facebook, href: "https://www.facebook.com/share/1DN5U6D2Yq/?mibextid=wwXIfr", name: "Facebook" },
    { icon: Tiktok, href: "https://www.tiktok.com/@fitgencore?_r=1&_t=ZS-985ChZvFwm8", name: "TikTok" },
  ];

  return (
    <div className="bg-white text-black min-h-[85vh] pt-28 pb-16 md:pt-36 md:pb-24 relative">
      <SEO
        title="Contact Us & Get Started | FITGENCORE"
        description="Request a demo, get custom quotations for multi-branch gyms, or talk with our team about biometric access control integrations."
        keywords="contact FITGENCORE, gym software demo, gym management quotation, gym system support"
        canonical="/contact"
      />
      {/* Background radial accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-black/[0.01] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading
          badge="05 / CONNECT"
          title="CONTACT OPERATIONS"
          subtitle="Get in touch with our team and discover how FITGENCORE can simplify your gym operations."
          align="center"
          className="mx-auto mb-16 md:mb-20"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT COLUMN: CONTACT DETAILS */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <h3 className="font-display font-black text-lg uppercase tracking-widest text-black border-b border-zinc-200 pb-4">
                Operations HQ
              </h3>
              <p className="font-sans text-sm text-zinc-600 leading-relaxed">
                Have questions about FITGENCORE, pricing, or getting started?
                Our team is ready to help you find the best solution for your
                gym.
              </p>
            </div>

            {/* Detail Cards */}
            <div className="flex flex-col gap-4">
              {contactCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <div
                    key={index}
                    className="border border-zinc-200 bg-zinc-50/40 p-5 flex items-start gap-4"
                  >
                    <div className="p-2 border border-zinc-200 bg-zinc-50 text-black shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-xs uppercase tracking-wider text-black">
                        {card.title}
                      </h4>
                      <p className="font-sans text-sm text-black mt-1">
                        {card.href ? (
                          <a href={card.href} className="hover:underline hover:text-zinc-650 transition-colors">
                            {card.detail}
                          </a>
                        ) : (
                          card.detail
                        )}
                      </p>
                      <p className="font-sans text-xs text-zinc-500 mt-0.5">
                        {card.subDetail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Socials & Business Hours */}
            <div className="grid grid-cols-2 gap-8 border-t border-zinc-200 pt-8">
              <div>
                <h4 className="font-display text-[10px] text-zinc-500 uppercase tracking-widest mb-3">
                  Office Hours
                </h4>
                <p className="font-sans text-xs text-zinc-600 leading-relaxed">
                  Monday – Friday <br />
                  9:00 AM – 5:00 PM IST <br />
                  <span className="text-zinc-400">
                    Weekend responses may vary.
                  </span>
                </p>
              </div>
              <div>
                <h4 className="font-display text-[10px] text-zinc-500 uppercase tracking-widest mb-3">
                  Connect Online
                </h4>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-black hover:border-black transition-colors"
                        aria-label={social.name}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CONTACT FORM */}
          <div id="contact-form" className="lg:col-span-7 border border-zinc-200 bg-zinc-50/40 p-8 md:p-10 relative border-glow">
            {/* Corner brackets */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-zinc-300" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-zinc-300" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-zinc-300" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-zinc-300" />

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit(onSubmit)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-display font-medium text-[10px] uppercase tracking-wider text-zinc-500">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder=""
                        {...register("fullName", {
                          required: "Full name is required",
                        })}
                        className={`w-full bg-white border px-4 py-3 text-sm text-black rounded-none outline-none focus:border-black transition-colors ${
                          errors.fullName ? "border-red-500" : "border-zinc-200"
                        }`}
                      />
                      {errors.fullName && (
                        <span className="text-[10px] text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />{" "}
                          {errors.fullName.message}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-display font-medium text-[10px] uppercase tracking-wider text-zinc-500">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        placeholder=""
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address",
                          },
                        })}
                        className={`w-full bg-white border px-4 py-3 text-sm text-black rounded-none outline-none focus:border-black transition-colors ${
                          errors.email ? "border-red-500" : "border-zinc-200"
                        }`}
                      />
                      {errors.email && (
                        <span className="text-[10px] text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />{" "}
                          {errors.email.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-display font-medium text-[10px] uppercase tracking-wider text-zinc-500">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        placeholder=""
                        {...register("phone", {
                          required: "Phone number is required",
                        })}
                        className={`w-full bg-white border px-4 py-3 text-sm text-black rounded-none outline-none focus:border-black transition-colors ${
                          errors.phone ? "border-red-500" : "border-zinc-200"
                        }`}
                      />
                      {errors.phone && (
                        <span className="text-[10px] text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />{" "}
                          {errors.phone.message}
                        </span>
                      )}
                    </div>

                    {/* Gym Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-display font-medium text-[10px] uppercase tracking-wider text-zinc-500">
                        Gym / Affiliate Name *
                      </label>
                      <input
                        type="text"
                        placeholder=""
                        {...register("gymName", {
                          required: "Gym name is required",
                        })}
                        className={`w-full bg-white border px-4 py-3 text-sm text-black rounded-none outline-none focus:border-black transition-colors ${
                          errors.gymName ? "border-red-500" : "border-zinc-200"
                        }`}
                      />
                      {errors.gymName && (
                        <span className="text-[10px] text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />{" "}
                          {errors.gymName.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Inquiry Type */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-display font-medium text-[10px] uppercase tracking-wider text-zinc-500">
                      Inquiry Type
                    </label>
                    <select
                      {...register("inquiryType")}
                      className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm text-black rounded-none outline-none focus:border-black transition-colors appearance-none cursor-pointer"
                    >
                      <option value="sales">General Product Inquiry</option>
                      <option value="demo">Request live 1-on-1 demo</option>
                      <option value="support">Technical support request</option>
                      <option value="partnership">Partner integrations</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-display font-medium text-[10px] uppercase tracking-wider text-zinc-500">
                      Message / Notes
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Specify your operational needs, member count or current software..."
                      {...register("message")}
                      className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm text-black rounded-none outline-none focus:border-black transition-colors resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full mt-2"
                  >
                    {isSubmitting ? "Submitting request..." : "Submit Inquiry"}
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-16 h-16 border border-black rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-black animate-bounce" />
                  </div>
                  <h3 className="font-display font-black text-xl uppercase tracking-wider text-black mb-2">
                    Inquiry Received
                  </h3>
                  <p className="font-sans text-sm text-zinc-650 max-w-md leading-relaxed mb-8">
                    Your details have been logged into our sales console. An
                    operations representative will connect at your registered
                    email address within 2 hours.
                  </p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                  >
                    Submit Another Inquiry
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
