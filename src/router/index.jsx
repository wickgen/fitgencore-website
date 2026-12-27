import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// Keep Home eager for fastest first paint on the primary landing URL
import Home from "../pages/Home";

// Lazy-load secondary routes so initial landing JS stays lean
const Features = lazy(() => import("../pages/Features"));
const About = lazy(() => import("../pages/About"));
// Swap back to ../pages/Pricing when ready to publish full pricing plans
const Pricing = lazy(() => import("../pages/PricingComingSoon"));
const Contact = lazy(() => import("../pages/Contact"));
const AppComingSoon = lazy(() => import("../pages/AppComingSoon"));
const PrivacyPolicy = lazy(() => import("../pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("../pages/TermsOfService"));

function RouteFallback() {
  return <div className="min-h-dvh bg-black" aria-hidden="true" />;
}

// Scroll to top helper that executes on route changes
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname, hash]);

  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/app-coming-soon" element={<AppComingSoon />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
