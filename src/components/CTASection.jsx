import { ArrowRight } from "lucide-react";
import Button from "./Button";

export default function CTASection({
  title = "Ready to Get Started ?",
  subtitle = "Bring the next generation of fitness technology to your gym. Explore FITGENCORE plans and choose the solution built to take your business further.",
  secondaryBtnText = "Get Started ",
  secondaryBtnLink = "/pricing",
}) {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-28 md:py-32 lg:min-h-[440px] flex items-center">
      {/* Background FitgenCore Athletes Image */}
      <div className="absolute inset-0 z-0 bg-black pointer-events-none select-none">
        <img
          src="/cta-bg.webp"
          alt="FITGENCORE athletes"
          width="2000"
          height="666"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-[72%_top] md:object-right-top opacity-80 sm:opacity-85 md:opacity-95"
        />
        {/* Light scrim & soft edge blend while keeping athletes bright and clear */}
        <div className="absolute inset-0 bg-black/25 md:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 md:via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/35" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full z-10">
        <div className="max-w-xl text-center md:text-left flex flex-col items-center md:items-start mx-auto md:mx-0">
          <h2 className="font-display font-black text-[clamp(1.625rem,1rem+2.2vw,2.75rem)] italic text-white uppercase tracking-tight leading-[1.08] mb-5 select-text text-glow-outline">
            {title}
          </h2>
          <p className="font-sans text-sm md:text-base text-zinc-300 max-w-lg mb-8 sm:mb-10 leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center w-fit sm:w-auto">
            <Button
              to={secondaryBtnLink}
              variant="primary"
              className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-6 sm:!py-3 !text-[10px] sm:!text-xs !bg-white !text-black hover:!bg-zinc-200"
            >
              {secondaryBtnText}{" "}
              <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
