import React, { useState, useEffect } from "react";
import { Menu, X, Dumbbell, Sun, Moon, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onOpenBooking: () => void;
  activeSection: string;
}

export default function Header({
  darkMode,
  setDarkMode,
  onOpenBooking,
  activeSection,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Sticky header state
      setScrolled(window.scrollY > 20);

      // Scroll progress indicator
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Classes", href: "#classes" },
    { label: "Memberships", href: "#memberships" },
    { label: "Trainers", href: "#trainers" },
    { label: "Calculator", href: "#calculator" },
    { label: "Nutrition", href: "#nutrition" },
    { label: "Contact", href: "#contact" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky nav
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-amber-500 z-50 transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        id="navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b ${
          scrolled
            ? darkMode
              ? "bg-neutral-950/80 backdrop-blur-md border-white/5 shadow-lg shadow-black/20"
              : "bg-white/80 backdrop-blur-md border-neutral-200/40 shadow-md"
            : darkMode
            ? "bg-transparent border-transparent"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleScrollTo(e, "#home")}
              className="flex items-center gap-2 group focus:outline-none"
              aria-label="Elite Fitness Club Home"
            >
              <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
                <Dumbbell className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className={`font-sans font-extrabold text-xl tracking-tight leading-none ${
                  darkMode ? "text-white" : "text-neutral-900"
                }`}>
                  ELITE
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-500 font-bold">
                  FITNESS CLUB
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-widest transition-all duration-200 relative ${
                      isActive
                        ? "text-amber-500"
                        : darkMode
                        ? "text-neutral-300 hover:text-white"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-amber-500"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2.5 rounded-xl border transition-all duration-300 focus:outline-none hover:scale-105 ${
                  darkMode
                    ? "bg-neutral-900 border-neutral-800 text-amber-400 hover:bg-neutral-800"
                    : "bg-neutral-100 border-neutral-200 text-neutral-600 hover:bg-neutral-200"
                }`}
                aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              {/* Book Now Button */}
              <button
                onClick={onOpenBooking}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-bold text-sm tracking-wide shadow-md shadow-amber-500/10 hover:shadow-lg hover:shadow-amber-500/20 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer flex items-center gap-2"
              >
                <Calendar className="h-4 w-4" />
                Book Free Trial
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-3">
              {/* Theme Toggle (Mobile) */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-xl border focus:outline-none ${
                  darkMode
                    ? "bg-neutral-900 border-neutral-800 text-amber-400"
                    : "bg-neutral-100 border-neutral-200 text-neutral-600"
                }`}
                aria-label="Toggle Theme"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              {/* Mobile Drawer Trigger */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-xl border focus:outline-none ${
                  darkMode
                    ? "bg-neutral-900 border-neutral-800 text-neutral-300"
                    : "bg-neutral-100 border-neutral-200 text-neutral-700"
                }`}
                aria-label={isOpen ? "Close Menu" : "Open Menu"}
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`fixed top-20 left-0 w-full z-30 lg:hidden shadow-xl border-b border-t ${
              darkMode
                ? "bg-neutral-950 border-neutral-800/80"
                : "bg-white border-neutral-200"
            }`}
          >
            <div className="px-4 pt-4 pb-6 space-y-2 max-h-[calc(100vh-80px)] overflow-y-auto">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`block px-4 py-3 rounded-xl text-base font-medium tracking-wide transition-colors ${
                    activeSection === link.href.substring(1)
                      ? "bg-amber-500/10 text-amber-500"
                      : darkMode
                      ? "text-neutral-300 hover:bg-neutral-900"
                      : "text-neutral-700 hover:bg-neutral-50"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-dashed border-neutral-800/60 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-bold text-center text-sm shadow-md flex items-center justify-center gap-2"
                >
                  <Calendar className="h-4 w-4" />
                  Book Free Trial
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
