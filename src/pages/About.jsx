import { ShieldCheck, Target, Eye, Sparkles, TrendingUp, Globe, CheckCircle } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import SEO from "../components/SEO";

export default function About() {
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
    <div className="bg-white text-black">
      <SEO
        title="About Us & Our Mission | FITGENCORE"
        description="Our vision is to become the core of the next generation of fitness, redefining how people experience fitness and inspiring a future where everyone has the opportunity to become stronger, healthier, and better."
        keywords="about FITGENCORE, Wickgen, gym software company, fitness management technology"
        canonical="/about"
      />
      {/* HERO / STORY */}
      <section className="relative min-h-[85vh] flex flex-col justify-center pt-24 pb-12 border-b border-zinc-900 overflow-hidden bg-black text-white">
        {/* Background Gritty Gym Image with Vignette */}
        <div className="absolute inset-0 z-0 bg-black">
          <img
            src="/hero3.webp"
            alt="About Hero"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[center_top] contrast-125 opacity-60 pointer-events-none select-none"
          />
          {/* Radial gradient mask for dark vignette effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3.5 py-1.5 text-[10px] font-display font-medium tracking-[0.25em] text-zinc-350 uppercase select-none w-fit mb-6 backdrop-blur-sm">
            OUR PHILOSOPHY
          </span>
          <h1 className="font-display font-black text-[5.5vw] lg:text-[4vw] italic uppercase tracking-tighter leading-none select-text mb-6">
            <span className="text-white text-glow-outline mr-[0.25em]">
              THE VISION
            </span>{" "}
            <span className="text-white">BEHIND</span>{" "}
            <span className="text-zinc-500">FITGENCORE.</span>
          </h1>
          <p className="font-sans text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            Our vision is to become the core of the next generation of fitness, redefining how people experience fitness and inspiring a future where everyone has the opportunity to become stronger, healthier, and better.
          </p>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-24 bg-zinc-50/30 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="border border-zinc-200 p-8 md:p-12 bg-white flex flex-col gap-6">
              <div className="p-3 border border-zinc-200 bg-zinc-50 w-fit">
                <Target className="w-6 h-6 text-black" />
              </div>
              <h3 className="font-display font-black text-xl uppercase tracking-wider">
                Our Mission
              </h3>
              <p className="font-sans text-sm text-zinc-650 leading-relaxed">
                To shape better fitness experiences through innovation, technology, and forward thinking solutions that empower people, professionals, and businesses to become stronger, perform better, and build healthier lives.
              </p>
            </div>

            {/* Vision */}
            <div className="border border-zinc-200 p-8 md:p-12 bg-white flex flex-col gap-6">
              <div className="p-3 border border-zinc-200 bg-zinc-50 w-fit">
                <Eye className="w-6 h-6 text-black" />
              </div>
              <h3 className="font-display font-black text-xl uppercase tracking-wider">
                Our Vision
              </h3>
              <p className="font-sans text-sm text-zinc-650 leading-relaxed">
                To become the core of the next generation of fitness, shaping a future where innovation, technology, and better fitness experiences empower people to become stronger, live healthier, and achieve more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-24 md:py-32 border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="01 / OUR FOUNDATION"
            title="OUR CORE VALUES"
            subtitle="The principles that define who we are, guide what we create, and drive our ambition to become the core of the next generation of fitness."
            align="center"
            className="mx-auto mb-20"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="border border-zinc-200 p-8 bg-white flex flex-col gap-6 group hover:border-black/30 transition-all shadow-2xs hover:shadow-sm"
                >
                  <div className="p-2.5 border border-zinc-200 bg-zinc-50 w-fit group-hover:border-black group-hover:bg-black group-hover:text-white transition-all">
                    <Icon className="w-5 h-5 transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base uppercase tracking-wider text-black mb-3">
                      {value.title}
                    </h4>
                    <p className="font-sans text-xs text-zinc-600 leading-relaxed">
                      {value.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 md:py-32 border-b border-zinc-200 bg-zinc-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="02 / OUR PURPOSE"
            title="WHY FITGENCORE"
            subtitle="FITGENCORE exists to help shape the next generation of fitness. We bring together innovation, technology, and better fitness experiences to empower people, professionals, and businesses to become stronger, perform better, and build healthier lives."
            align="left"
            className="mb-20"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex gap-4 items-start">
                <CheckCircle className="w-5 h-5 text-black shrink-0 mt-1" />
                <div>
                  <h4 className="font-display font-black text-sm uppercase text-black tracking-wider mb-2">
                    {item.title}
                  </h4>
                  <p className="font-sans text-sm text-zinc-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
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
