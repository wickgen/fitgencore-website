import { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Button from "./Button";

export default function CTASection({
  title = "Ready to Get Started ?",
  subtitle = "Bring the next generation of fitness technology to your gym. Explore FITGENCORE plans and choose the solution built to take your business further.",
  secondaryBtnText = "Get Started ",
  secondaryBtnLink = "/pricing",
  isAnimated = false,
}) {
  const [hasScrolledIntoView, setHasScrolledIntoView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!isAnimated) return;

    // Delay setting up the observer to avoid layout calculation issues during initial page load
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setHasScrolledIntoView(true);
            observer.disconnect();
          }
        },
        { threshold: 0.15 }, // Trigger when 15% of the section is visible
      );

      if (sectionRef.current) {
        observer.observe(sectionRef.current);
      }

      return () => observer.disconnect();
    }, 150);

    return () => clearTimeout(timer);
  }, [isAnimated]);

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04, // typing speed stagger
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.01,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      {/* Background Gritty Gym Image with Grayscale & Vignette */}
      <div className="absolute inset-0 z-0 bg-black">
        <img
          src="/cta.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center grayscale contrast-125 opacity-35 pointer-events-none select-none"
        />
        {/* Radial gradient mask for vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#000000_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center flex flex-col items-center z-10">
        {isAnimated ? (
          <motion.h2
            variants={containerVariants}
            initial="hidden"
            animate={hasScrolledIntoView ? "visible" : "hidden"}
            className="font-display font-black text-2xl md:text-4xl italic text-white uppercase tracking-tight max-w-3xl leading-none mb-6 flex flex-row flex-wrap justify-center select-text text-glow-outline"
          >
            {title.split(" ").map((word, wIndex) => (
              <span
                key={wIndex}
                className="inline-block whitespace-nowrap mr-[0.25em] last:mr-0"
              >
                {word.split("").map((char, cIndex) => (
                  <motion.span
                    key={cIndex}
                    variants={letterVariants}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h2>
        ) : (
          <h2 className="font-display font-black text-2xl md:text-4xl italic text-white uppercase tracking-tight max-w-3xl leading-none mb-6 flex flex-row flex-wrap justify-center select-text text-glow-outline">
            {title.split(" ").map((word, wIndex) => (
              <span
                key={wIndex}
                className="inline-block whitespace-nowrap mr-[0.25em] last:mr-0"
              >
                {word}
              </span>
            ))}
          </h2>
        )}
        <p className="font-sans text-sm md:text-base text-zinc-300 max-w-xl mb-10 leading-relaxed">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
          <Button
            to={secondaryBtnLink}
            variant="primary"
            className="group w-full sm:w-auto !bg-white !text-black hover:!bg-zinc-200"
          >
            {secondaryBtnText}{" "}
            <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
