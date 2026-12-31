import { ArrowRight } from "lucide-react";
import Button from "../components/Button";
import SEO from "../components/SEO";

export default function PricingComingSoon() {
  return (
    <div className="bg-black text-white relative">
      <SEO
        title="Pricing Coming Soon | FITGENCORE"
        description="FITGENCORE gym management plans for studios, growing gyms, and multi-branch networks are coming soon. Contact our team for early access pricing or a demo."
        keywords="fitgencore pricing, gym management software pricing, fitness studio software plans"
        canonical="/pricing"
      />

      <section className="relative min-h-[84dvh] flex flex-col justify-center pt-28 pb-20 sm:pt-32 sm:pb-24 md:pt-36 md:pb-28 bg-black text-white overflow-hidden">
        {/* Corner luminous gradient blooms matching site design */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <div className="absolute -top-24 -left-24 sm:-top-28 sm:-left-20 w-[260px] h-[260px] sm:w-[380px] sm:h-[340px] md:w-[480px] md:h-[400px] rounded-full bg-gradient-to-br from-blue-600/45 via-sky-400/30 to-violet-500/20 blur-[80px] sm:blur-[105px] md:blur-[125px]" />
          <div className="absolute -bottom-20 -right-24 sm:-right-20 w-[260px] h-[240px] sm:w-[380px] sm:h-[320px] md:w-[480px] md:h-[360px] rounded-full bg-gradient-to-tl from-fuchsia-500/40 via-violet-500/30 to-blue-600/20 blur-[80px] sm:blur-[105px] md:blur-[125px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[10px] font-display font-semibold tracking-[0.22em] text-zinc-300 uppercase select-none mb-5 sm:mb-6 backdrop-blur-sm">
            PRICING • COMING SOON
          </span>

          <h1 className="font-display font-black text-[clamp(2rem,1.25rem+3.5vw,4.5rem)] italic uppercase tracking-tighter leading-[1.02] select-text mb-5 sm:mb-6">
            <span className="text-white text-glow-outline">PRICING PLANS</span>{" "}
            <br />
            <span className="text-zinc-500">COMING SOON.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base md:text-lg text-zinc-300 max-w-xl leading-relaxed mb-8 sm:mb-10">
            We are finalizing our new FITGENCORE plans built for boutique
            studios, growing gyms, and multi-branch fitness networks. Reach out
            to our team for early access pricing or a tailored quotation today.
          </p>

          <div className="flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 w-full sm:w-auto">
            <Button
              to="/contact?demo=true#contact-form"
              variant="primary"
              className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-8 sm:!py-3.5 !text-[10px] sm:!text-xs !bg-white !text-black hover:!bg-zinc-200"
            >
              Request a Demo
              <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button
              to="/contact#contact-form"
              variant="outline"
              className="group w-fit sm:w-auto !px-4 !py-2 sm:!px-8 sm:!py-3.5 !text-[10px] sm:!text-xs"
            >
              Contact Sales
              <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
