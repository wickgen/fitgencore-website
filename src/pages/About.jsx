import {
  ShieldCheck,
  Target,
  Eye,
  Sparkles,
  TrendingUp,
  Globe,
  ArrowRight,
  Users,
  Dumbbell,
  Building2,
} from "lucide-react";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import SEO from "../components/SEO";

export default function About() {
  const audiencePillars = [
    {
      icon: Users,
      label: "People & Athletes",
      detail: "Connected training and everyday fitness experiences.",
    },
    {
      icon: Dumbbell,
      label: "Trainers & Coaches",
      detail: "Precision tools for coaching, workouts, and progress.",
    },
    {
      icon: Building2,
      label: "Gyms & Businesses",
      detail: "Modern cloud operations built to scale effortlessly.",
    },
  ];

  const missionVision = [
    {
      num: "01",
      icon: Target,
      title: "Our Mission",
      desc: "To shape better fitness experiences through innovation, technology, and forward thinking solutions that empower people, professionals, and businesses to become stronger, perform better, and build healthier lives.",
    },
    {
      num: "02",
      icon: Eye,
      title: "Our Vision",
      desc: "To become the core of the next generation of fitness, shaping a future where innovation, technology, and better fitness experiences empower people to become stronger, live healthier, and achieve more.",
    },
  ];

  const coreValues = [
    {
      icon: Sparkles,
      title: "Innovation with Purpose",
      desc: "We challenge what already exists and explore better ways forward, using innovation and technology to create meaningful change in fitness.",
    },
    {
      icon: TrendingUp,
      title: "Driven by Progress",
      desc: "We believe there is always a better way to train, operate, grow, and experience fitness. We continuously evolve, improve, and push beyond what is possible today.",
    },
    {
      icon: ShieldCheck,
      title: "Built on Integrity",
      desc: "Trust is at the foundation of everything we do. We act with responsibility, transparency, and commitment to the people, professionals, and businesses that rely on us.",
    },
    {
      icon: Globe,
      title: "Impact Beyond Fitness",
      desc: "Our purpose goes beyond building products and businesses. We aim to inspire stronger people, healthier lifestyles, and a future where better fitness experiences can make a lasting difference.",
    },
  ];

  const whyChooseUs = [
    {
      title: "Built for the Future of Fitness",
      desc: "We look beyond how fitness works today, creating new ideas, experiences, and solutions designed for where the industry is going next.",
    },
    {
      title: "Innovation with Purpose",
      desc: "For us, innovation is not simply about introducing new technology. It is about solving real problems, removing limitations, and creating meaningful improvements in the way people experience fitness.",
    },
    {
      title: "Empowering the Fitness Industry",
      desc: "From individuals and fitness professionals to gyms and businesses, we aim to give every part of the fitness industry better ways to grow, perform, and achieve more.",
    },
    {
      title: "Building Healthier Lives",
      desc: "Everything we create ultimately serves a greater purpose: helping people become stronger, stay active, and build healthier lives through better fitness experiences.",
    },
  ];

  return (
    <div className="bg-black text-white relative">
      <SEO
        title="About Us & Our Mission | FITGENCORE"
        description="Our vision is to become the core of the next generation of fitness, redefining how people experience fitness and inspiring a future where everyone has the opportunity to become stronger, healthier, and better."
        keywords="about FITGENCORE, Wickgen, gym software company, fitness management technology"
        canonical="/about"
      />

      {/* HERO — APPLE EDITORIAL MANIFESTO & MONOCHROME TEAM SHOWCASE */}
      <section className="relative pt-24 sm:pt-32 md:pt-36 pb-14 sm:pb-20 md:pb-24 border-b border-zinc-900 overflow-hidden bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[10px] font-display font-semibold tracking-[0.22em] text-zinc-300 uppercase select-none mb-5 sm:mb-6">
            OUR PHILOSOPHY
          </span>

          <h1 className="font-display font-black text-[clamp(2rem,1.2rem+3.4vw,4.25rem)] italic uppercase tracking-tighter leading-[1.02] select-text mb-5 sm:mb-6 max-w-4xl">
            <span className="text-white text-glow-outline">
              THE VISION BEHIND
            </span>{" "}
            <br className="hidden sm:block" />
            <span className="text-zinc-500">FITGENCORE.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base md:text-lg text-zinc-300 max-w-2xl leading-relaxed mb-7 sm:mb-9">
            Our vision is to become the core of the next generation of fitness,
            redefining how people experience fitness and inspiring a future
            where everyone has the opportunity to become stronger, healthier,
            and better.
          </p>

          {/* Apple-style Curved Pill CTAs */}
          <div className="flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 w-full sm:w-auto mb-10 sm:mb-16">
            <Button
              to="/features"
              variant="primary"
              className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-8 sm:!py-3.5 !text-[10px] sm:!text-xs !bg-white !text-black hover:!bg-zinc-200"
            >
              Explore Platform
              <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button
              to="/contact"
              variant="outline"
              className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-8 sm:!py-3.5 !text-[10px] sm:!text-xs"
            >
              Contact Us
              <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>

          {/* FitgenCore Team Showcase seamlessly blended into pure black */}
          <div className="w-full max-w-6xl relative overflow-hidden bg-black">
            <img
              src="/about-team.webp"
              alt="FITGENCORE Athletes and Community"
              width="2000"
              height="666"
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto object-contain select-none pointer-events-none"
            />
            {/* Seamless edge melt from studio dark into pure #000000 black */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-black to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-black to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-6 sm:h-10 bg-gradient-to-b from-black to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-16 bg-gradient-to-t from-black to-transparent" />
          </div>

          {/* Open 3-Pillar Ecosystem Strip (No Cards) */}
          <div className="w-full max-w-6xl mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-zinc-900 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 text-left">
            {audiencePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.label} className="flex flex-col gap-2">
                  <Icon className="w-5 h-5 text-white" />
                  <h2 className="font-display font-bold text-xs sm:text-sm uppercase tracking-wider text-white">
                    {pillar.label}
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 01 / MISSION & VISION — TWO SIGNATURE APPLE OBSIDIAN CARDS */}
      <section className="py-16 sm:py-24 md:py-32 bg-black border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="01 / DIRECTION"
            title="MISSION & VISION"
            subtitle="Driven by purpose and built for longevity—how we approach the future of fitness technology."
            align="left"
            className="mb-12 sm:mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7">
            {missionVision.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-white/[0.1] hover:border-white/25 bg-gradient-to-b from-zinc-900/85 via-zinc-950/95 to-black p-7 sm:p-9 md:p-11 min-h-[260px] sm:min-h-[300px] flex flex-col justify-between shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.08] border border-white/[0.14] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] flex items-center justify-center text-white group-hover:bg-white group-hover:text-black group-hover:scale-105 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] font-mono text-[11px] text-zinc-400 group-hover:text-white group-hover:border-white/20 transition-colors">
                      {item.num}
                    </span>
                  </div>

                  <div className="relative z-10 mt-8 sm:mt-10">
                    <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-wide text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 / CORE VALUES — CLEAN CARD-FREE EDITORIAL GRID */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="02 / OUR FOUNDATION"
            title="OUR CORE VALUES"
            subtitle="The principles that define who we are, guide what we create, and drive our ambition to become the core of the next generation of fitness."
            align="left"
            className="mb-12 sm:mb-16"
          />

          <div className="border-t border-zinc-900 grid grid-cols-1 md:grid-cols-2 md:gap-x-14 lg:gap-x-20">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              const num = String(index + 1).padStart(2, "0");
              return (
                <div
                  key={value.title}
                  className="group py-8 sm:py-10 border-b border-zinc-900 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-5 h-5 text-white shrink-0" />
                    <span className="font-mono text-[11px] text-zinc-400">
                      {num}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg uppercase tracking-wider text-white mb-2.5">
                      {value.title}
                    </h3>
                    <p className="font-sans text-sm text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-colors">
                      {value.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 / WHY FITGENCORE — STICKY EDITORIAL SPLIT (NO CARDS) */}
      <section className="py-16 sm:py-24 md:py-32 border-b border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Heading + Wickgen Attribution */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeading
                badge="03 / OUR PURPOSE"
                title="WHY FITGENCORE"
                subtitle="FITGENCORE exists to help shape the next generation of fitness. We bring together innovation, technology, and better fitness experiences to empower people, professionals, and businesses to become stronger, perform better, and build healthier lives."
                align="left"
              />

              <div className="mt-8 pt-6 border-t border-zinc-900 flex items-center gap-3">
                <span className="font-display text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  Powered by
                </span>
                <a
                  href="https://wickgen.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Wickgen"
                  className="inline-flex items-center"
                >
                  <img
                    src="/wickgen_clean.webp"
                    alt="Wickgen"
                    width="558"
                    height="62"
                    loading="lazy"
                    decoding="async"
                    className="h-2.5 w-auto object-contain brightness-0 invert opacity-70 hover:opacity-100 transition-opacity select-none"
                  />
                </a>
              </div>
            </div>

            {/* Right Column: Clean Numbered Rows */}
            <div className="lg:col-span-7 divide-y divide-zinc-900 border-y border-zinc-900">
              {whyChooseUs.map((item, index) => {
                const num = String(index + 1).padStart(2, "0");
                return (
                  <div
                    key={item.title}
                    className="group py-7 sm:py-8 flex items-start gap-4 sm:gap-6"
                  >
                    <span className="font-mono text-xs text-zinc-400 pt-1 shrink-0">
                      {num}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-base sm:text-lg uppercase text-white tracking-wide mb-2">
                        {item.title}
                      </h3>
                      <p className="font-sans text-sm text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-colors">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Meet the Team?"
        subtitle="Connect with the people behind FITGENCORE and discover how we're working to shape the next generation of fitness through innovation, technology, and better fitness experiences."
        secondaryBtnText="Contact Us"
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
