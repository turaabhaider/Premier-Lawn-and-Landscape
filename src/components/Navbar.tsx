import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "../data/premierLawnData";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = scrolled || isOpen;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-[#F7F7F0]/95 backdrop-blur-md border-b premier-line shadow-sm py-3.5"
          : "bg-[#173D2B]/90 backdrop-blur-md border-b border-white/10 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <a href="#home" className="flex flex-col leading-none shrink-0">
          <span
            className={`font-serif text-lg sm:text-xl font-semibold transition-colors ${
              isSolid ? "text-[#173D2B]" : "text-white"
            }`}
          >
            Premier Lawn and Landscape
          </span>
          <span className="text-[9px] uppercase tracking-[0.24em] text-[#6D984B] font-bold mt-0.5">
            Outdoor Property Care
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs uppercase tracking-[0.16em] font-semibold transition-colors ${
                isSolid
                  ? "text-[#242B27]/80 hover:text-[#173D2B]"
                  : "text-white/85 hover:text-[#D8D2C4]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block shrink-0">
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full bg-[#6D984B] text-white text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#173D2B] transition-colors shadow-soft"
          >
            Get a Free Estimate
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden p-2 rounded-full transition-colors ${
            isSolid
              ? "text-[#173D2B] hover:bg-[#D8D2C4]/40"
              : "text-white hover:bg-white/15"
          }`}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#F7F7F0] border-b premier-line"
            aria-label="Mobile navigation"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm uppercase tracking-[0.15em] font-semibold text-[#173D2B] py-2 border-b premier-line"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-center px-5 py-3 rounded-full bg-[#6D984B] text-white text-xs uppercase tracking-[0.15em] font-bold"
              >
                Get a Free Estimate
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;