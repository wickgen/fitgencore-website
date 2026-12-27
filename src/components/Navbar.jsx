import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import Button from "./Button";
import { Instagram, Facebook, Tiktok } from "./SocialIcons";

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
  const servicesCloseTimerRef = useRef(null);
  const resetScrollOnCloseRef = useRef(false);

  const cancelServicesClose = () => {
    if (servicesCloseTimerRef.current) {
      clearTimeout(servicesCloseTimerRef.current);
      servicesCloseTimerRef.current = null;
    }
  };

  const openServicesDropdown = () => {
    cancelServicesClose();
    setShowDropdown(false);
    setShowServicesDropdown(true);
  };

  const closeServicesImmediately = () => {
    cancelServicesClose();
    setShowServicesDropdown(false);
  };

  const scheduleServicesClose = () => {
    cancelServicesClose();
    servicesCloseTimerRef.current = setTimeout(() => {
      setShowServicesDropdown(false);
      servicesCloseTimerRef.current = null;
    }, 110);
  };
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
    if (localStorage.getItem("fitgencore_country")) return;

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const tzFallback = tz === "Asia/Colombo" ? "LK" : "US";

    const applyCountry = (code) => {
      setSelectedCountry(code);
      localStorage.setItem("fitgencore_country", code);
      window.dispatchEvent(new Event("fitgencore_country_change"));
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    fetch("https://ipapi.co/json/", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Geolocation unavailable");
        return res.json();
      })
      .then((data) => {
        applyCountry(data?.country_code === "LK" ? "LK" : "US");
      })
      .catch(() => {
        // Reliable offline/rate-limit fallback using device timezone
        applyCountry(tzFallback);
      })
      .finally(() => {
        clearTimeout(timeoutId);
      });

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = () => {
      setShowDropdown(false);
      closeServicesImmediately();
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowDropdown(false);
        setIsOpen(false);
        closeServicesImmediately();
      }
    };
    window.addEventListener("click", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("click", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
      cancelServicesClose();
    };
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

  const isServicesActive =
    location.pathname === "/features" ||
    location.pathname === "/app-coming-soon";

  useEffect(() => {
    const handleScroll = () => {
      if (document.body.style.position === "fixed") return;
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background page scrolling while the mobile menu is open (iOS Safari & Android safe)
  useEffect(() => {
    if (!isOpen) return;

    resetScrollOnCloseRef.current = false;
    const scrollY = window.scrollY;
    const openedPath = window.location.pathname;
    const html = document.documentElement;
    const body = document.body;

    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overscrollBehavior = "none";

    const mq = window.matchMedia("(min-width: 768px)");
    const handleViewportChange = (e) => {
      if (e.matches) setIsOpen(false);
    };
    mq.addEventListener("change", handleViewportChange);

    return () => {
      mq.removeEventListener("change", handleViewportChange);
      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      body.style.overscrollBehavior = prevBodyOverscroll;

      const targetTop =
        resetScrollOnCloseRef.current || window.location.pathname !== openedPath
          ? 0
          : scrollY;
      window.scrollTo({ top: targetTop, left: 0, behavior: "instant" });
    };
  }, [isOpen]);

  // Close mobile menu and dropdowns on route change
  useEffect(() => {
    setIsOpen(false);
    setShowServicesDropdown(false);
    if (location.pathname === "/features" || location.pathname === "/app-coming-soon") {
      setMobileServicesOpen(true);
    }
  }, [location]);

  const handleLinkClick = () => {
    resetScrollOnCloseRef.current = true;
    setIsOpen(false);
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  };

  return (
    <>
      {/* Full-screen frosted backdrop overlay when hovering Services (desktop) */}
      <AnimatePresence>
        {showServicesDropdown && (
          <m.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={closeServicesImmediately}
            onPointerEnter={closeServicesImmediately}
            className="hidden md:block fixed inset-0 z-40 apple-glass-backdrop"
          />
        )}
      </AnimatePresence>

      {/* Full-screen frosted backdrop overlay when opening mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <m.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsOpen(false)}
            className="md:hidden fixed inset-0 z-40 apple-glass-backdrop touch-none overscroll-none"
          />
        )}
      </AnimatePresence>

      <header
        onPointerEnter={cancelServicesClose}
        onPointerLeave={scheduleServicesClose}
        className="fixed top-0 left-0 right-0 z-50 w-full max-w-full"
      >
        <div
          className={`relative transition-all duration-300 pt-[env(safe-area-inset-top)] ${
            scrolled ? "py-3 md:py-4" : "py-4 md:py-5"
          }`}
        >
          <div
            aria-hidden="true"
            className={`apple-glass-nav ${
              scrolled || showServicesDropdown || isOpen
                ? "apple-glass-nav-scrolled"
                : ""
            }`}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          to="/"
          onClick={handleLinkClick}
          onMouseEnter={closeServicesImmediately}
          className="flex items-center shrink-0"
        >
          <img
            src="/fitgencore-navbar-logo.webp"
            alt="FitgenCore Logo"
            width="800"
            height="135"
            fetchPriority="high"
            decoding="async"
            className="h-6 sm:h-7 md:h-6 lg:h-8 xl:h-9 w-auto object-contain max-w-[140px] sm:max-w-[200px] lg:max-w-none"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          {/* Services Flyout Trigger */}
          <button
            type="button"
            onMouseEnter={openServicesDropdown}
            onClick={(e) => {
              e.stopPropagation();
              if (showServicesDropdown) {
                closeServicesImmediately();
              } else {
                openServicesDropdown();
              }
            }}
            aria-expanded={showServicesDropdown}
            aria-controls="services-mega-flyout"
            className={`group flex items-center gap-1.5 font-display text-xs uppercase tracking-widest transition-colors relative pb-2 pt-1 select-none cursor-pointer text-white ${
              isServicesActive || showServicesDropdown
                ? "font-bold"
                : "hover:text-zinc-200"
            }`}
          >
            <span>Services</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-white transition-transform duration-300 ${
                showServicesDropdown ? "rotate-180" : ""
              }`}
            />
            {isServicesActive ? (
              <m.span
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-white rounded-full origin-center"
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            ) : (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-white rounded-full origin-center scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            )}
          </button>

          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={handleLinkClick}
                onMouseEnter={closeServicesImmediately}
                className={`group font-display text-xs uppercase tracking-widest transition-colors relative pb-2 pt-1 text-white ${
                  isActive
                    ? "font-bold"
                    : "hover:text-zinc-200"
                }`}
              >
                {link.name}
                {isActive ? (
                  <m.span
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

        {/* Right Actions: Country Selector + Desktop CTA + Mobile Menu Button */}
        <div
          onMouseEnter={closeServicesImmediately}
          className="flex items-center gap-2 lg:gap-4 shrink-0"
        >
          {/* Country Dropdown (Mobile & Desktop) */}
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
                setShowDropdown(!showDropdown);
              }}
              aria-label="Select country"
              aria-expanded={showDropdown}
              className="flex items-center gap-1.5 bg-transparent border-0 text-white hover:text-zinc-200 font-display text-[11px] uppercase tracking-widest px-1.5 py-1 transition-colors select-none cursor-pointer"
            >
              <span className="text-base leading-none">{countries.find(c => c.code === selectedCountry)?.flag}</span>
              <span>{selectedCountry}</span>
            </button>
            <AnimatePresence>
              {showDropdown && (
                <m.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 apple-glass-panel py-1.5 z-50 rounded-xl overflow-hidden"
                >
                  {countries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => handleCountrySelect(country.code)}
                      className={`w-full text-left px-4 py-2 text-xs font-display uppercase tracking-wider hover:bg-white/10 flex items-center gap-3 transition-colors text-white ${
                        selectedCountry === country.code ? "font-bold bg-white/10" : ""
                      }`}
                    >
                      <span className="text-base">{country.flag}</span>
                      <span>{country.name}</span>
                    </button>
                  ))}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden md:block">
            <Button
              to="/pricing"
              onClick={handleLinkClick}
              variant="primary"
              className="group !py-2 !px-4 text-[10px]"
            >
              Get Started{" "}
              <ArrowUpRight className="ml-1 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => {
              setShowDropdown(false);
              setIsOpen(!isOpen);
            }}
            className="md:hidden text-white hover:text-zinc-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full min-w-11 min-h-11 inline-flex items-center justify-center -mr-2"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        </div>
      </div>

      {/* Full-width transparent Services flyout over blurred backdrop */}
      <AnimatePresence>
        {showServicesDropdown && (
          <m.div
            id="services-mega-flyout"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block w-full bg-transparent"
          >
            <div className="max-w-4xl 2xl:max-w-5xl mx-auto px-4 sm:px-6 pt-9 pb-12">
              <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
                {/* Service Pages */}
                <div className="flex flex-col gap-4">
                  {serviceLinks.map((service) => {
                    const isActive = location.pathname === service.path;
                    return (
                      <Link
                        key={service.name}
                        to={service.path}
                        onClick={() => {
                          handleLinkClick();
                          closeServicesImmediately();
                        }}
                        className={`w-fit font-display text-base lg:text-lg uppercase tracking-wider text-white hover:text-zinc-300 transition-colors ${
                          isActive ? "font-extrabold" : "font-semibold"
                        }`}
                      >
                        {service.name}
                      </Link>
                    );
                  })}
                </div>

                {/* Quick Links & Socials */}
                <div className="flex flex-col gap-4">
                  <span className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 select-none">
                    Quick Links
                  </span>
                  <div className="flex items-center gap-3">
                    {socialLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeServicesImmediately}
                          aria-label={item.name}
                          className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300"
                        >
                          <Icon className="w-4 h-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Menu (floats directly over full-screen frosted backdrop) */}
      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden w-full bg-transparent max-h-[calc(100dvh-4.25rem)] overflow-y-auto overscroll-contain"
          >
            <div className="px-4 sm:px-6 pt-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] flex flex-col gap-5">
              {/* Mobile Services Accordion */}
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={`flex items-center justify-between w-full font-display text-sm uppercase tracking-widest transition-colors py-1 text-white ${
                    isServicesActive
                      ? "font-bold"
                      : "hover:text-zinc-200"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 text-white transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <m.div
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
                            className={`font-display text-xs uppercase tracking-wider transition-colors text-white ${
                              isActive
                                ? "font-bold"
                                : "hover:text-zinc-200"
                            }`}
                          >
                            {service.name}
                          </Link>
                        );
                      })}
                    </m.div>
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
                    className={`group font-display text-sm uppercase tracking-widest transition-colors relative pb-2 pt-1 self-start text-white ${
                      isActive
                        ? "font-bold"
                        : "hover:text-zinc-200"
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

              {/* Quick Links & Social Icons */}
              <div className="border-t border-white/15 pt-5 mt-1 flex flex-col gap-4">
                <span className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 select-none">
                  Quick Links
                </span>
                <div className="flex items-center gap-3">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsOpen(false)}
                        aria-label={item.name}
                        className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
      </header>
    </>
  );
}
