import { useState } from "react";
import { Mail, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { m } from "framer-motion";
import SEO from "../components/SEO";
import { AppleLogo, PlayStoreLogo } from "../components/SocialIcons";

export default function AppComingSoon() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;

    setSubmitting(true);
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
            email: email.trim(),
            subject: "Mobile App Early Access Invite Request",
          }),
        },
      );
      if (!response.ok) {
        throw new Error("Submission failed");
      }
      setSubmitted(true);
      setEmail("");
    } catch {
      setSubmitError(
        "We couldn't submit your request right now. Please try again or email fitgencore@gmail.com directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-black text-white relative">
      <SEO
        title="FITGENCORE Mobile App | Coming Soon"
        description="The FITGENCORE Mobile App is launching soon on iOS and Android with instant QR gym check-ins, workout and diet plans, and live fitness progress tracking."
        canonical="/app-coming-soon"
      />

      <section className="relative min-h-[88dvh] flex flex-col justify-center pt-24 pb-16 sm:pt-32 sm:pb-24 md:pt-36 md:pb-28 bg-black text-white overflow-hidden">
        {/* Corner luminous gradient blooms matching Pricing & Contact */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <div className="absolute -top-24 -left-24 sm:-top-28 sm:-left-20 w-[260px] h-[260px] sm:w-[380px] sm:h-[340px] md:w-[480px] md:h-[400px] rounded-full bg-gradient-to-br from-blue-600/40 via-sky-400/25 to-violet-500/15 blur-[85px] sm:blur-[110px] md:blur-[130px]" />
          <div className="absolute -bottom-20 -right-24 sm:-right-20 w-[260px] h-[240px] sm:w-[380px] sm:h-[320px] md:w-[460px] md:h-[360px] rounded-full bg-gradient-to-tl from-fuchsia-500/35 via-violet-500/25 to-blue-600/15 blur-[85px] sm:blur-[110px] md:blur-[130px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-y-8 lg:gap-x-16 items-center">
            {/* Intro: Badge, Title & Description (Top on mobile, Top-Left on desktop) */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end flex flex-col items-start">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[10px] font-display font-semibold tracking-[0.22em] text-zinc-300 uppercase select-none mb-5 sm:mb-6 backdrop-blur-sm">
                FITGENCORE MOBILE APP • LAUNCHING SOON
              </span>

              <h1 className="font-display font-black text-[clamp(2rem,1.25rem+3.5vw,4.25rem)] italic uppercase tracking-tighter leading-[1.02] select-text mb-5 sm:mb-6">
                <span className="text-white text-glow-outline">
                  THE FUTURE IN
                </span>{" "}
                <br />
                <span className="text-zinc-500">YOUR POCKET.</span>
              </h1>

              <p className="font-sans text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                The future of fitness starts with FITGENCORE. We are engineering
                a high-performance mobile application designed to give members,
                athletes, and fitness professionals complete control over
                workouts, smart QR access, and live training progress.
              </p>
            </div>

            {/* Phone Showcase Mockup (Under description on mobile, Right column on desktop) */}
            <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex justify-center items-center relative py-4 lg:py-0">
              <div className="relative w-full max-w-sm sm:max-w-md flex flex-col items-center">
                {/* Apple-style multi-layered luminous gradient glow behind the phone */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-8 -inset-y-4 sm:-inset-x-12 sm:-inset-y-6 z-0 flex items-center justify-center"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] h-[82%] rounded-full bg-gradient-to-br from-blue-600/50 via-violet-500/45 to-fuchsia-500/45 blur-[70px] sm:blur-[100px]" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[74%] h-[72%] rounded-[48px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.34)_0%,rgba(56,189,248,0.3)_45%,rgba(168,85,247,0.22)_72%,transparent_100%)] blur-[40px] sm:blur-[52px]" />
                  <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2 w-[68%] h-10 rounded-full bg-gradient-to-r from-sky-400/25 via-white/30 to-fuchsia-400/25 blur-2xl" />
                </div>

                <m.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 p-4 sm:p-6 flex justify-center items-center w-full"
                >
                  <img
                    src="/Fitgencore_Fitness_Phone_Promo.webp"
                    alt="FITGENCORE Mobile App Interface"
                    width="816"
                    height="1224"
                    fetchPriority="high"
                    decoding="async"
                    className="w-auto max-h-[340px] sm:max-h-[450px] lg:max-h-[540px] object-contain brightness-[1.06] contrast-[1.04] drop-shadow-[0_0_24px_rgba(255,255,255,0.16)] select-none pointer-events-none transition-transform duration-500 hover:-translate-y-1.5"
                  />
                </m.div>
              </div>
            </div>

            {/* Early Access Form & Store Badges (Below phone on mobile, Bottom-Left on desktop) */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start flex flex-col items-start w-full">
              {/* Early Access Invite Form */}
              <div className="w-full max-w-lg mb-9">
                <label
                  htmlFor="beta-email"
                  className="block text-[10px] font-display font-bold uppercase tracking-[0.2em] text-zinc-400 mb-3"
                >
                  Request Priority Beta Access
                </label>

                {!submitted ? (
                  <div className="flex flex-col gap-3">
                    <form
                      onSubmit={handleSubmit}
                      className="flex flex-col sm:flex-row gap-2.5"
                    >
                      <div className="relative flex-1">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                          id="beta-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (submitError) setSubmitError("");
                          }}
                          placeholder="Enter your email address"
                          required
                          className="w-full pl-11 pr-5 py-3 bg-white/[0.05] hover:bg-white/[0.07] focus:bg-white/[0.07] border border-white/15 text-white font-sans text-base sm:text-sm focus:border-white focus:outline-none transition-colors tracking-wide placeholder:text-zinc-500 rounded-full"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group px-6 py-3 bg-white text-black font-display font-bold text-xs tracking-wider uppercase hover:bg-zinc-200 disabled:opacity-60 transition-all shrink-0 flex items-center justify-center gap-2 select-none rounded-full cursor-pointer"
                      >
                        <span>
                          {submitting ? "Sending..." : "Request Invite"}
                        </span>
                        {!submitting && (
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                        )}
                      </button>
                    </form>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-200"
                      >
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>
                          {submitError}{" "}
                          <a
                            href="mailto:fitgencore@gmail.com"
                            className="underline text-white font-medium"
                          >
                            fitgencore@gmail.com
                          </a>
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-white/[0.05] border border-white/20">
                    <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xs uppercase tracking-wider text-white">
                        Invite Request Logged
                      </h2>
                      <p className="font-sans text-xs text-zinc-400 mt-0.5">
                        You're on the priority list. We will notify you when
                        private beta slots unlock.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Store Availability Badges */}
              <div className="flex flex-col gap-3 w-full">
                <span className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Launching Soon On iOS & Android
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {/* Apple App Store Badge */}
                  <div className="inline-flex items-center gap-2 bg-white/5 border border-white/20 px-4 py-2 rounded-full select-none shrink-0">
                    <AppleLogo className="w-4 h-4 text-white shrink-0" />
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[7px] uppercase font-bold text-zinc-400 leading-none whitespace-nowrap">
                        Download on the
                      </span>
                      <span className="text-[11px] font-bold text-white leading-tight font-display tracking-wider whitespace-nowrap mt-0.5">
                        App Store
                      </span>
                    </div>
                  </div>

                  {/* Google Play Store Badge */}
                  <div className="inline-flex items-center gap-2 bg-white/5 border border-white/20 px-4 py-2 rounded-full select-none shrink-0">
                    <PlayStoreLogo className="w-4 h-4 shrink-0" />
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[7px] uppercase font-bold text-zinc-400 leading-none whitespace-nowrap">
                        GET IT ON
                      </span>
                      <span className="text-[11px] font-bold text-white leading-tight font-display tracking-wider whitespace-nowrap mt-0.5">
                        Google Play
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
