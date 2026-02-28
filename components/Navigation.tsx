"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Festivals", href: "#festivals" },
  { name: "Contact", href: "#contact" },
];

const easeSmooth = [0.22, 1, 0.36, 1];

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (): void => setIsMobileMenuOpen(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: easeSmooth }}
      className={`fixed top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 z-40 ${
        isScrolled ? "top-2 sm:top-3" : ""
      }`}
    >
      <motion.header
        className={`
          rounded-2xl border transition-all duration-300
          ${isScrolled
            ? "border-white/15 bg-plum-noir-950/80 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
            : "border-white/10 bg-plum-noir-950/40 backdrop-blur-sm"
          }
        `}
        animate={{ scale: isScrolled ? 0.98 : 1 }}
        transition={{ duration: 0.3, ease: easeSmooth }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo - 2026 minimal */}
            <Link
              href="#home"
              className="font-logo text-xl sm:text-2xl font-normal bg-gradient-to-r from-jade-400 to-persimmon-400 bg-clip-text text-transparent hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-jade-400 focus-visible:ring-offset-2 focus-visible:ring-offset-plum-noir-950 rounded-lg"
            >
              Smarty
            </Link>

            {/* Desktop nav - 2026 pills / underline */}
            <div className="hidden md:flex items-center gap-3">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative px-4 py-2.5 rounded-full text-sm font-medium text-plum-noir-300 hover:text-plum-noir-50 transition-colors duration-300"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <span className="relative z-10">{item.name}</span>
                  <AnimatePresence>
                    {hoveredIndex === index && (
                      <motion.span
                        className="absolute inset-0 rounded-full border border-jade-500/30 bg-jade-500/10"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </AnimatePresence>
                </Link>
              ))}
            </div>

            {/* Mobile menu button - 2026 minimal */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 bg-white/5 text-plum-noir-300 hover:text-plum-noir-50 hover:border-white/20 hover:bg-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-jade-400 focus-visible:ring-offset-2 focus-visible:ring-offset-plum-noir-950"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5" strokeWidth={1.5} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu - 2026 minimal */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: easeSmooth }}
            className="md:hidden mt-3 rounded-2xl border border-white/10 bg-plum-noir-950/80 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.3)] overflow-hidden"
          >
            <nav className="p-3" aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <Link
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-3 rounded-xl text-plum-noir-200 hover:text-plum-noir-50 hover:bg-jade-500/10 font-medium text-sm transition-all duration-200 min-h-[44px] flex items-center"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
