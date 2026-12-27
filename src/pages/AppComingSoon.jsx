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
      <div className="relative min-h-[92vh] flex flex-col justify-center pt-32 pb-20 md:pt-40 md:pb-28 bg-black text-white overflow-hidden">
        {/* Subtle Ambient Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-white/[0.03] rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Information & Early Access */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2.5 border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-display font-medium tracking-[0.25em] text-zinc-300 uppercase select-none mb-6 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>01 / MOBILE ACCESS • COMING SOON</span>
              </div>

              <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tighter leading-none select-text mb-6">
                THE FUTURE IN <br />
                <span className="text-zinc-500">YOUR POCKET.</span>
              </h1>

              <p className="font-sans text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed mb-10">
                The future of fitness starts with FITGENCORE. We are engineering a high-performance mobile application designed to give members, athletes, and fitness professionals complete control over workouts, smart biometric access, and live training progress.
              </p>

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
                        className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/15 text-white font-sans text-sm focus:border-white focus:outline-none transition-colors tracking-wide placeholder:text-zinc-500 rounded-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-white text-black font-display font-black text-xs tracking-widest uppercase hover:bg-zinc-200 transition-colors shrink-0 flex items-center justify-center gap-2 select-none"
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
              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-zinc-500">
                  Launching Soon On
                </span>
                <div className="grid grid-cols-2 gap-2 sm:gap-3 max-w-sm w-full">
                  {/* Apple App Store Button */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 bg-white/5 border border-white/15 hover:border-white/30 px-2.5 py-2 sm:px-4 sm:py-2.5 transition-colors select-none w-full">
                    <AppleLogo className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
                    <div className="text-left leading-tight">
                      <div className="text-[7px] sm:text-[8px] text-zinc-400 font-sans uppercase tracking-wider whitespace-nowrap">
                        Download on the
                      </div>
                      <div className="text-[10px] sm:text-xs text-white font-display font-black uppercase tracking-wider whitespace-nowrap">
                        App Store
                      </div>
                    </div>
                  </div>

                  {/* Google Play Store Button */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 bg-white/5 border border-white/15 hover:border-white/30 px-2.5 py-2 sm:px-4 sm:py-2.5 transition-colors select-none w-full">
                    <PlayStoreLogo className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <div className="text-left leading-tight">
                      <div className="text-[7px] sm:text-[8px] text-zinc-400 font-sans uppercase tracking-wider whitespace-nowrap">
                        Get it on
                      </div>
                      <div className="text-[10px] sm:text-xs text-white font-display font-black uppercase tracking-wider whitespace-nowrap">
                        Google Play
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Phone Showcase Mockup */}
            <div className="lg:col-span-5 flex justify-center items-center relative">
              <div className="relative w-full max-w-sm sm:max-w-md flex flex-col items-center">
                {/* Back Light Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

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
                  className="relative p-6 sm:p-8 flex justify-center items-center w-full"
                >
                  <img
                    src="/Fitgencore_Fitness_Phone_Promo.webp"
                    alt="FITGENCORE Mobile App Interface"
                    fetchPriority="high"
                    decoding="async"
                    className="w-auto max-h-[500px] sm:max-h-[560px] object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.8)] select-none pointer-events-none transition-transform duration-500 hover:scale-[1.02]"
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

          </div>
        </div>
      </div>
    </div>
  );
}
