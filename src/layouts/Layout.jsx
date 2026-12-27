import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Layout({ children, hideFooter = false, bgClass = "bg-black text-white" }) {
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
    <div className={`min-h-screen min-h-dvh ${bgClass} flex flex-col antialiased custom-scrollbar w-full overflow-x-clip`}>
      <Navbar />
      <main key={pathname} className="flex-grow w-full overflow-x-clip">
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
