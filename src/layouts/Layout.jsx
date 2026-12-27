import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Layout({
  children,
  hideFooter = false,
  bgClass = "bg-black text-white",
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return (
    <div
      className={`min-h-screen min-h-dvh ${bgClass} flex flex-col antialiased custom-scrollbar w-full overflow-x-clip`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider"
      >
        Skip to main content
      </a>
      <Navbar />
      <main
        id="main-content"
        key={pathname}
        className="flex-grow w-full overflow-x-clip"
      >
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
