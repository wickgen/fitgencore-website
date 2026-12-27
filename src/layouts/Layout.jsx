import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Layout({ children, hideFooter = false, bgClass = "bg-white text-black" }) {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset scroll to top instantly on route navigation to prevent smooth transition animations on page load
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return (
    <div className={`min-h-screen min-h-dvh ${bgClass} flex flex-col antialiased custom-scrollbar w-full max-w-full overflow-x-hidden`}>
      <Navbar />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex-grow w-full max-w-full overflow-x-hidden"
      >
        {children}
      </motion.main>
      {!hideFooter && <Footer />}
    </div>
  );
}
