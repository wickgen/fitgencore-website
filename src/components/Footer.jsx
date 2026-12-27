import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { Instagram, Facebook, Tiktok, AppleLogo, PlayStoreLogo } from "./SocialIcons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      href: "https://www.instagram.com/fitgencore/",
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: "https://www.facebook.com/share/1DN5U6D2Yq/?mibextid=wwXIfr",
    },
    {
      name: "TikTok",
      icon: Tiktok,
      href: "https://www.tiktok.com/@fitgencore?_r=1&_t=ZS-985ChZvFwm8",
    },
  ];

  const companyLinks = [
    { name: "Management System", path: "/features" },
    { name: "Mobile App", path: "/app-coming-soon" },
    { name: "About Us", path: "/about" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <footer className="bg-black border-t border-zinc-900 pt-14 sm:pt-20 pb-[max(2.5rem,env(safe-area-inset-bottom))] overflow-hidden w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-10 lg:gap-12 mb-12 sm:mb-16">
          {/* Brand Info */}
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
                className="inline-flex items-center w-fit"
              >
                <img
                  src="/fitgencore-navbar-logo.webp"
                  alt="FITGENCORE Logo"
                  width="800"
                  height="135"
                  className="h-7 sm:h-8 w-auto object-contain select-none"
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
                Built to shape the next generation of fitness by connecting 
                people, professionals, and businesses through innovation and technology.
              </p>
            </div>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white transition-all duration-300"
                    aria-label={item.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Company Links */}
          <div className="min-w-0">
            <h3 className="font-display text-xs uppercase tracking-widest text-white mb-4 sm:mb-6">
              Company
            </h3>
            <ul className="flex flex-col gap-3 sm:gap-4">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="min-w-0 flex flex-col gap-5 sm:gap-6">
            <div>
              <h3 className="font-display text-xs uppercase tracking-widest text-white mb-4">
                Contact Info
              </h3>
              <ul className="flex flex-col gap-2.5 sm:gap-3 text-xs sm:text-sm text-zinc-400">
                <li className="flex items-center gap-2 sm:gap-3">
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 shrink-0" />
                  <a href="tel:+94777344299" className="hover:text-white transition-colors whitespace-nowrap">+94 777 344 299</a>
                </li>
                <li className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 shrink-0" />
                  <a href="mailto:fitgencore@gmail.com" className="hover:text-white transition-colors break-all sm:break-normal">fitgencore@gmail.com</a>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 shrink-0 mt-0.5" />
                  <span>WICKGEN (Pvt) Ltd.<br/> No:63/A Devi Road, Kandy, Sri Lanka.</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-display text-xs uppercase tracking-widest text-zinc-400 mb-2">
                Business Hours
              </h3>
              <p className="text-xs text-zinc-400">
                Mon - Fri: 9:00 AM - 5:00 PM IST
              </p>
            </div>
          </div>

          {/* Download App Area */}
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-4 sm:gap-6">
            <h3 className="font-display text-[10px] uppercase tracking-[0.2em] text-white leading-snug">
              DOWNLOAD THE FITGENCORE APP
            </h3>
            <div className="flex flex-row flex-wrap gap-2.5 items-center">
              {/* Apple App Store Button */}
              <Link
                to="/app-coming-soon"
                className="flex items-center gap-2 bg-white hover:bg-zinc-100 text-black px-3.5 py-2 transition-all shadow-md group border border-white rounded-full shrink-0"
              >
                <AppleLogo className="w-4 h-4 text-black transition-transform group-hover:scale-105 shrink-0" />
                <div className="text-left leading-tight">
                  <div className="text-[7px] text-zinc-600 font-sans tracking-wide uppercase leading-none">
                    Download on
                  </div>
                  <div className="text-[10px] text-black font-display font-black uppercase tracking-wider leading-none mt-0.5">
                    App Store
                  </div>
                </div>
              </Link>

              {/* Google Play Store Button */}
              <Link
                to="/app-coming-soon"
                className="flex items-center gap-2 bg-white hover:bg-zinc-100 text-black px-3.5 py-2 transition-all shadow-md group border border-white rounded-full shrink-0"
              >
                <PlayStoreLogo className="w-4 h-4 transition-transform group-hover:scale-105 shrink-0" />
                <div className="text-left leading-tight">
                  <div className="text-[7px] text-zinc-600 font-sans tracking-wide uppercase leading-none">
                    Get it on
                  </div>
                  <div className="text-[10px] text-black font-display font-black uppercase tracking-wider leading-none mt-0.5">
                    Google Play
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <p>© {currentYear} FITGENCORE. All rights reserved.</p>
            <div className="flex gap-4">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-zinc-400 font-sans tracking-wide select-none leading-none">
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
                className="h-2 w-auto object-contain brightness-0 invert opacity-65 hover:opacity-100 transition-opacity select-none"
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
