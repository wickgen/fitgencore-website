import {
  Users,
  Clock,
  CreditCard,
  UserCheck,
  Activity,
  Apple,
  FileBarChart2,
  Layers,
  ShieldAlert,
  Smartphone,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import SEO from "../components/SEO";
import { motion } from "framer-motion";

export default function Features() {
  const coreFeatures = [
    {
      icon: Users,
      title: "Membership Management",
      desc: "Manage member registrations, memberships, renewals, plan upgrades, and account status all from one centralized dashboard.",
    },
    {
      icon: Clock,
      title: "Attendance Tracking",
      desc: "Track member attendance in real time with fast, reliable check-ins and gain valuable insights into gym activity.",
    },
    {
      icon: CreditCard,
      title: "Billing & Payments",
      desc: "Manage member payments, recurring memberships, invoices, and payment history from one secure platform.",
    },
    {
      icon: UserCheck,
      title: "Trainer Management",
      desc: "Everything your trainers need to manage members, track fitness goals, collect payments, and provide personalized coaching plans.",
    },
    {
      icon: Activity,
      title: "Workout Plans",
      desc: "Create personalized workout plans, assign them to members, and track fitness progress throughout their journey.",
    },
    {
      icon: Apple,
      title: "Diet Plans",
      desc: "Create personalized diet plans tailored to each member's goals and help them stay on track with healthier nutrition.",
    },
    {
      icon: FileBarChart2,
      title: "Reports & AI Analytics",
      desc: "Track business performance with comprehensive reports, income and expense analysis, member statistics, and AI-powered insights.",
    },
    {
      icon: Layers,
      title: "Multi-Branch Support",
      desc: "Manage multiple gym branches from one platform while keeping each location organized and independently operated.",
    },
    {
      icon: ShieldAlert,
      title: "Security & Encryption",
      desc: "Keep your gym data secure with role-based access controls and customizable staff permissions.",
    },
    {
      icon: Smartphone,
      title: "Mobile App",
      desc: " Members can view workout and diet plans, track their progress with the FITGENCORE app and stay connected on the go.",
    },
  ];

  const timelineSteps = [
    {
      time: "06:00 AM",
      title: "Seamless Member Check-ins",
      desc: "Members check in quickly, while FITGENCORE automatically records attendance and keeps your front desk running efficiently.",
    },
    {
      time: "10:30 AM",
      title: "Simplified Billing & Payments",
      desc: "Manage membership payments, renewals, and billing records effortlessly while keeping every transaction organized.",
    },
    {
      time: "02:00 PM",
      title: "Personalized Workout Plans",
      desc: "Trainers create and assign customized workout plans while monitoring each member's progress and fitness journey.",
    },
    {
      time: "06:30 PM",
      title: "Real-Time Attendance Insights",
      desc: "Monitor member attendance as it happens and gain valuable insights into daily gym activity and usage trends.",
    },
    {
      time: "10:00 PM",
      title: "Daily Business Insights",
      desc: "Access detailed reports on income, expenses, member activity, and attendance to make informed business decisions.",
    },
  ];

  return (
    <div className="bg-white text-black">
      <SEO
        title="Features & Capabilities | FITGENCORE Gym Software"
        description="Explore FITGENCORE features: real-time biometric access control, member management, automated billing, SMS alerts, POS, and AI fitness insights."
        keywords="gym software features, biometric gym attendance, fitness club software, gym CRM, automated billing, workout management software"
        canonical="/features"
      />
      {/* HERO */}
      <section className="relative min-h-[85vh] flex flex-col justify-center pt-24 pb-12 border-b border-zinc-900 overflow-hidden bg-black text-white">
        {/* Background Gritty Gym Image with Grayscale & Vignette */}
        <div className="absolute inset-0 z-0 bg-black">
          <img
            src="/hero2.webp"
            alt="Features Hero"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center contrast-125 opacity-60 pointer-events-none select-none"
          />
          {/* Radial gradient mask for dark vignette effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3.5 py-1.5 text-[10px] font-display font-medium tracking-[0.25em] text-zinc-350 uppercase select-none w-fit mb-6 backdrop-blur-sm">
            CAPABILITIES
          </span>
          <h1 className="font-display font-black text-[5.5vw] lg:text-[4vw] italic uppercase tracking-tighter leading-none select-text mb-6">
            <span className="text-white text-glow-outline mr-[0.25em]">
              THE PLATFORM
            </span>{" "}
            <br />
            <span className="text-zinc-500">CAPABILITIES.</span>
          </h1>
          <p className="font-sans text-base sm:text-lg text-zinc-350 max-w-xl leading-relaxed">
            Built to simplify every aspect of gym management. Explore the
            features that keep your operations running smoothly.
          </p>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="pt-12 md:pt-16 pb-24 md:pb-32 border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="01 / PLATFORM MODULES"
            title="ENGINEERED FOR EFFICIENCY"
            subtitle="Built to simplify member management, automate daily operations, and keep your gym running efficiently."
            align="left"
            className="mb-16 md:mb-20"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-200 border border-zinc-200">
            {coreFeatures.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 md:p-12 hover:bg-zinc-50/40 transition-all duration-300 group flex flex-col gap-6"
                >
                  <div className="flex justify-between items-start">
                    <div className="p-3 border border-zinc-200 bg-zinc-50 text-black group-hover:border-black transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs text-zinc-400">
                      MOD-{index + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg uppercase tracking-wider text-black mb-3">
                      {feat.title}
                    </h3>
                    <p className="font-sans text-sm text-zinc-600 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIFE CYCLE / TIMELINE */}
      <section className="py-24 md:py-32 border-b border-zinc-200 bg-zinc-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="02 / OPERATIONAL LIFECYCLE"
            title="A DAY WITH FITGENCORE"
            subtitle="From opening your gym to closing the day, FITGENCORE helps you manage every task with confidence and efficiency."
            align="center"
            className="mx-auto mb-20"
          />

          {/* Vertical Timeline */}
          <div className="relative max-w-4xl mx-auto">
            <div className="flex flex-col gap-12 md:gap-16">
              {timelineSteps.map((step, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`relative flex flex-col md:flex-row items-start ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Timeline Content */}
                    <div className="w-full md:w-1/2 md:px-8">
                      <div
                        className={`flex flex-col ${isEven ? "md:items-start" : "md:items-end"} gap-2`}
                      >
                        <span className="font-mono text-xs text-zinc-650 bg-zinc-50 border border-zinc-200 px-2 py-0.5 w-fit">
                          {step.time}
                        </span>
                        <h3
                          className={`font-display font-black text-base md:text-lg text-black uppercase tracking-wider border-b border-zinc-100 pb-2 w-full ${
                            isEven ? "md:text-left" : "md:text-right"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p
                          className={`font-sans text-sm text-zinc-600 leading-relaxed max-w-md ${
                            isEven ? "md:text-left" : "md:text-right"
                          }`}
                        >
                          {step.desc}
                        </p>
                      </div>
                    </div>
                    {/* Spacer for other side in layout */}
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to transform your gym ?"
        subtitle="Simplify operations, manage finances, and keep your gym running smoothly with FITGENCORE."
      />
    </div>
  );
}
