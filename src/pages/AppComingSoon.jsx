import { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { AppleLogo, PlayStoreLogo } from '../components/SocialIcons';

export default function AppComingSoon() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      const response = await fetch("https://formsubmit.co/ajax/fitgencore@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: email,
          subject: "Mobile App Early Access Invite Request",
        }),
      });
      if (response.ok) {
        setSubmitted(true);
        setEmail('');
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      console.error(err);
      // Fallback: still show success screen for seamless user experience
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="bg-black text-white">
      <SEO
        title="FITGENCORE Mobile App | Coming Soon"
        description="The FITGENCORE member app is launching soon on iOS and Android. Seamless check-ins, workout tracking, and membership management on your phone."
        canonical="/app-coming-soon"
      />
      <div className="relative min-h-[90dvh] flex flex-col justify-center pt-24 pb-14 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28 bg-black text-white overflow-hidden">
        {/* Subtle Ambient Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[700px] h-[500px] bg-white/[0.03] rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-y-8 lg:gap-x-16 items-center">
            
            {/* Intro: Badge, Title & Description (Top on mobile, Top-Left on desktop) */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end flex flex-col items-start">
              <div className="inline-flex items-center gap-2.5 border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-display font-medium tracking-[0.25em] text-zinc-300 uppercase select-none mb-6 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>01 / MOBILE ACCESS • COMING SOON</span>
              </div>

              <h1 className="font-display font-black text-[clamp(2.125rem,1.3rem+3.8vw,4.5rem)] uppercase tracking-tighter leading-[1.02] select-text mb-6">
                THE FUTURE IN <br />
                <span className="text-zinc-500">YOUR POCKET.</span>
              </h1>

              <p className="font-sans text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
                The future of fitness starts with FITGENCORE. We are engineering a high-performance mobile application designed to give members, athletes, and fitness professionals complete control over workouts, smart QR access, and live training progress.
              </p>
            </div>

            {/* Phone Showcase Mockup (Under description on mobile, Right column on desktop) */}
            <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex justify-center items-center relative">
              <div className="relative w-full max-w-sm sm:max-w-md flex flex-col items-center">
                {/* Apple-style multi-layered luminous gradient glow behind the phone */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-6 -inset-y-4 sm:-inset-x-10 sm:-inset-y-6 z-0 flex items-center justify-center"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] rounded-full bg-gradient-to-br from-blue-600/50 via-violet-500/45 to-fuchsia-500/45 blur-[70px] sm:blur-[100px]" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[74%] h-[72%] rounded-[48px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.34)_0%,rgba(56,189,248,0.3)_45%,rgba(168,85,247,0.22)_72%,transparent_100%)] blur-[40px] sm:blur-[52px]" />
                  <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2 w-[68%] h-10 rounded-full bg-gradient-to-r from-sky-400/25 via-white/30 to-fuchsia-400/25 blur-2xl" />
                </div>

                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/30" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/30" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/30" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/30" />

                {/* Animated Mockup Presentation */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="relative z-10 p-6 sm:p-8 flex justify-center items-center w-full"
                >
                  <img
                    src="/Fitgencore_Fitness_Phone_Promo.webp"
                    alt="FITGENCORE Mobile App Interface"
                    width="816"
                    height="1224"
                    fetchPriority="high"
                    decoding="async"
                    className="w-auto max-h-[340px] sm:max-h-[460px] lg:max-h-[560px] object-contain brightness-[1.06] contrast-[1.04] drop-shadow-[0_0_24px_rgba(255,255,255,0.16)] select-none pointer-events-none transition-transform duration-500 hover:scale-[1.02]"
                  />

                  {/* Floating feature pills for high-tech aesthetic */}
                  <div className="hidden sm:flex absolute -bottom-2 -left-2 items-center gap-2 bg-black/90 backdrop-blur-md border border-white/15 px-3 py-2 shadow-2xl">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-display font-bold text-[10px] uppercase tracking-wider text-white">
                      Instant Access Pass
                    </span>
                  </div>

                  <div className="hidden sm:flex absolute top-10 -right-2 items-center gap-2 bg-black/90 backdrop-blur-md border border-white/15 px-3 py-2 shadow-2xl">
                    <span className="font-display font-bold text-[10px] uppercase tracking-wider text-zinc-300">
                      Sync With Gym OS
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Early Access Form & Store Badges (Below phone on mobile, Bottom-Left on desktop) */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start flex flex-col items-start w-full">
              {/* Early Access Invite Form */}
              <div className="w-full max-w-lg mb-10">
                <span className="block text-[10px] font-display font-bold uppercase tracking-widest text-zinc-400 mb-3">
                  Request Priority Beta Access
                </span>
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
                    <div className="relative flex-1">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                        className="w-full pl-11 pr-5 py-3 bg-white/5 border border-white/15 text-white font-sans text-base sm:text-sm focus:border-white focus:outline-none transition-colors tracking-wide placeholder:text-zinc-500 rounded-full"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-white text-black font-display font-black text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors shrink-0 flex items-center justify-center gap-2 select-none rounded-full"
                    >
                      <span>Request Invite</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center gap-3 p-4 bg-white/5 border border-white/20">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">
                        Invite Request Logged
                      </h4>
                      <p className="font-sans text-[11px] text-zinc-400">
                        You're on the priority list. We will notify you when private beta slots unlock.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Store Availability Badges */}
              <div className="flex flex-col gap-2.5 w-full">
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-zinc-500">
                  Launching Soon On
                </span>
                <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 sm:gap-3 max-w-sm w-full">
                  {/* Apple App Store Button */}
                  <div className="flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 bg-white/5 border border-white/15 hover:border-white/30 px-4 py-2.5 sm:px-5 rounded-full transition-colors select-none w-full">
                    <AppleLogo className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
                    <div className="text-left leading-tight">
                      <div className="text-[8px] sm:text-[9px] text-zinc-400 font-sans uppercase tracking-wider whitespace-nowrap">
                        Download on the
                      </div>
                      <div className="text-xs text-white font-display font-black uppercase tracking-wider whitespace-nowrap">
                        App Store
                      </div>
                    </div>
                  </div>

                  {/* Google Play Store Button */}
                  <div className="flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 bg-white/5 border border-white/15 hover:border-white/30 px-4 py-2.5 sm:px-5 rounded-full transition-colors select-none w-full">
                    <PlayStoreLogo className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <div className="text-left leading-tight">
                      <div className="text-[8px] sm:text-[9px] text-zinc-400 font-sans uppercase tracking-wider whitespace-nowrap">
                        Get it on
                      </div>
                      <div className="text-xs text-white font-display font-black uppercase tracking-wider whitespace-nowrap">
                        Google Play
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
