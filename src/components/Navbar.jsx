import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const [selectedCountry, setSelectedCountry] = useState(() => {
    const stored = localStorage.getItem("fitgencore_country") || "LK";
    return stored === "LK" || stored === "US" ? stored : "US";
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(() => {
    return (
      location.pathname === "/features" ||
      location.pathname === "/app-coming-soon"
    );
  });

  const countries = [
    { code: "LK", name: "Sri Lanka", flag: "🇱🇰" },
    { code: "US", name: "United States", flag: "🇺🇸" },
  ];

  const handleCountrySelect = (code) => {
    setSelectedCountry(code);
    localStorage.setItem("fitgencore_country", code);
    window.dispatchEvent(new Event("fitgencore_country_change"));
    setShowDropdown(false);
  };

  useEffect(() => {
    // Only detect country if the user hasn't manually set it yet
    if (!localStorage.getItem("fitgencore_country")) {
      fetch("https://ipapi.co/json/")
        .then((res) => res.json())
        .then((data) => {
          const detectedCode = data.country_code;
          if (detectedCode === "LK") {
            setSelectedCountry("LK");
            localStorage.setItem("fitgencore_country", "LK");
            window.dispatchEvent(new Event("fitgencore_country_change"));
          } else {
            // Any other country defaults to US
            setSelectedCountry("US");
            localStorage.setItem("fitgencore_country", "US");
            window.dispatchEvent(new Event("fitgencore_country_change"));
          }
        })
        .catch((err) => {
          console.error("IP Geolocation detection failed:", err);
          // Fallback default is US
          setSelectedCountry("US");
          localStorage.setItem("fitgencore_country", "US");
          window.dispatchEvent(new Event("fitgencore_country_change"));
        });
    }
  }, []);

  useEffect(() => {
    const handleOutsideClick = () => {
      setShowDropdown(false);
      setShowServicesDropdown(false);
    };
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact Us", path: "/contact" },
  ];

  const serviceLinks = [
    {
      name: "Fitgencore Management System",
      path: "/features",
    },
    {
      name: "Fitgencore Mobile App",
      path: "/app-coming-soon",
    },
  ];

  const isServicesActive =
    location.pathname === "/features" ||
    location.pathname === "/app-coming-soon";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu and dropdowns on route change
  useEffect(() => {
    setIsOpen(false);
    setShowServicesDropdown(false);
    if (location.pathname === "/features" || location.pathname === "/app-coming-soon") {
      setMobileServicesOpen(true);
    }
  }, [location]);

  const handleLinkClick = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 bg-black/90 md:bg-black/75 backdrop-blur-md pt-[env(safe-area-inset-top)] w-full max-w-full ${
        scrolled ? "py-3 md:py-4" : "py-4 md:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={handleLinkClick} className="flex items-center">
          <img
            src="/fitgencoree.webp"
            alt="FitgenCore Logo"
            decoding="async"
            className="h-14 md:h-16 w-auto object-contain brightness-0 invert"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowServicesDropdown(true)}
            onMouseLeave={() => setShowServicesDropdown(false)}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowServicesDropdown((prev) => !prev);
              }}
              className={`group flex items-center gap-1.5 font-display text-xs uppercase tracking-widest transition-colors relative pb-2 pt-1 select-none cursor-pointer ${
                isServicesActive || showServicesDropdown
                  ? "text-white font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showServicesDropdown ? "rotate-180 text-white" : "text-zinc-500 group-hover:text-white"
                }`}
              />
              {isServicesActive ? (
                <motion.span
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-white rounded-full origin-center"
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              ) : (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-white rounded-full origin-center scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
              )}
            </button>

            <AnimatePresence>
              {showServicesDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="border border-white/15 bg-black/95 backdrop-blur-md shadow-2xl py-1.5 rounded-none">
                    {serviceLinks.map((service) => {
                      const isActive = location.pathname === service.path;
                      return (
                        <Link
                          key={service.name}
                          to={service.path}
                          onClick={() => {
                            handleLinkClick();
                            setShowServicesDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-3 text-xs font-display uppercase tracking-wider hover:bg-white/10 flex items-center justify-between transition-colors border-b border-white/5 last:border-b-0 ${
                            isActive
                              ? "text-white font-bold bg-white/5"
                              : "text-zinc-300"
                          }`}
                        >
                          <span>{service.name}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 opacity-60" />
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={handleLinkClick}
                className={`group font-display text-xs uppercase tracking-widest transition-colors relative pb-2 pt-1 ${
                  isActive
                    ? "text-white font-bold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.name}
                {isActive ? (
                  <motion.span
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-white rounded-full origin-center"
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  />
                ) : (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-white rounded-full origin-center scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action */}
        <div className="hidden md:flex items-center gap-4">
          {/* Country Dropdown */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowDropdown(!showDropdown);
              }}
              className="flex items-center gap-2 border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 text-white font-display text-[10px] uppercase tracking-widest px-3 py-2 transition-all select-none"
            >
              <span className="text-sm">{countries.find(c => c.code === selectedCountry)?.flag}</span>
              <span>{selectedCountry}</span>
              <span className="text-zinc-500 text-[8px] ml-0.5">▼</span>
            </button>
            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 border border-white/15 bg-black/95 backdrop-blur-md shadow-2xl py-1.5 z-50 rounded-none"
                >
                  {countries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => handleCountrySelect(country.code)}
                      className={`w-full text-left px-4 py-2 text-xs font-display uppercase tracking-wider hover:bg-white/10 flex items-center gap-3 transition-colors ${
                        selectedCountry === country.code ? "text-white font-bold bg-white/5" : "text-zinc-400"
                      }`}
                    >
                      <span className="text-base">{country.flag}</span>
                      <span>{country.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Button
            to="/pricing"
            onClick={handleLinkClick}
            variant="outline"
            className="group !py-2 !px-4 text-[10px] !text-white hover:!text-black !border-white/30 hover:!border-white hover:!bg-white"
          >
            Get Started{" "}
            <ArrowUpRight className="ml-1 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-zinc-350 focus:outline-none p-1"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-black border-b border-white/10 w-full"
          >
            <div className="px-6 pt-4 pb-8 flex flex-col gap-6">
              {/* Mobile Services Accordion */}
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={`flex items-center justify-between w-full font-display text-sm uppercase tracking-widest transition-colors py-1 ${
                    isServicesActive
                      ? "text-white font-bold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    Services
                    {isServicesActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    )}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180 text-white" : "text-zinc-500"
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="pl-4 flex flex-col gap-3 pt-1 border-l border-white/15 overflow-hidden"
                    >
                      {serviceLinks.map((service) => {
                        const isActive = location.pathname === service.path;
                        return (
                          <Link
                            key={service.name}
                            to={service.path}
                            onClick={() => {
                              handleLinkClick();
                              setIsOpen(false);
                            }}
                            className={`font-display text-xs uppercase tracking-wider transition-colors ${
                              isActive
                                ? "text-white font-bold"
                                : "text-zinc-400 hover:text-white"
                            }`}
                          >
                            {service.name}
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={handleLinkClick}
                    className={`group font-display text-sm uppercase tracking-widest transition-colors relative pb-2 pt-1 self-start ${
                      isActive
                        ? "text-white font-bold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {link.name}
                    {isActive ? (
                      <span className="absolute bottom-0 left-0 w-6 h-0.5 bg-white rounded-full" />
                    ) : (
                      <span className="absolute bottom-0 left-0 w-6 h-0.5 bg-white rounded-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                    )}
                  </Link>
                );
              })}
              <Button
                to="/pricing"
                onClick={handleLinkClick}
                variant="outline"
                className="w-full text-center mt-2 !text-white hover:!text-black !border-white/30 hover:!border-white hover:!bg-white"
              >
                Explore Pricing
              </Button>

              {/* Mobile Country Selector */}
              <div className="border-t border-white/10 pt-4 mt-2">
                <span className="block font-display text-[10px] uppercase tracking-widest text-zinc-500 mb-3">
                  Select Country
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {countries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => handleCountrySelect(country.code)}
                      className={`py-2 px-3 border text-left flex items-center gap-2 transition-all ${
                        selectedCountry === country.code
                          ? "border-white bg-white/10 text-white font-bold"
                          : "border-white/10 bg-white/5 text-zinc-400"
                      }`}
                    >
                      <span className="text-base">{country.flag}</span>
                      <span className="font-display text-[10px] uppercase tracking-wider">{country.code}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
