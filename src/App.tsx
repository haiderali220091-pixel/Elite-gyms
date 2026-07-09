import React, { useState, useEffect, useRef } from "react";
import {
  Star,
  Check,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  ArrowUp,
  Calendar,
  Dumbbell,
  Award,
  Sparkles,
  Users,
  Flame,
  ArrowRight,
  Map,
  Compass,
  Play
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Imports from local modules
import { trainers, classes, galleryItems, testimonials, faqs, whyChooseUsFeatures } from "./data";
import Header from "./components/Header";
import BMICalculator from "./components/BMICalculator";
import NutritionPlans from "./components/NutritionPlans";
import PricingComparison from "./components/PricingComparison";
import BookingForm from "./components/BookingForm";

// Inline Counter Helper Component
function CountingStat({ end, suffix = "", duration = 1500 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <div ref={elementRef} className="font-sans font-black text-3xl sm:text-4xl text-amber-500 tracking-tight">
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedPlanFromPricing, setSelectedPlanFromPricing] = useState("");
  const [activeSection, setActiveSection] = useState("home");
  const [bookingRefresh, setBookingRefresh] = useState(0);

  // FAQ Expanded index state
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // Gallery current filter state
  const [galleryFilter, setGalleryFilter] = useState("All");

  // UI helpers
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showFloatingCta, setShowFloatingCta] = useState(false);
  const [loading, setLoading] = useState(true);

  // Initial loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Theme Syncing
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      // Show/Hide Floating buttons
      setShowScrollTop(window.scrollY > 400);
      setShowFloatingCta(window.scrollY > 600 && window.scrollY < document.body.scrollHeight - 1000);

      // Active Section Tracking
      const sections = ["home", "about", "classes", "memberships", "trainers", "calculator", "nutrition", "contact"];
      const offset = 120; // navbar height compensation
      
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= offset && rect.bottom >= offset;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelectPlan = (planName: string) => {
    setSelectedPlanFromPricing(planName);
    const element = document.querySelector("#booking-section");
    if (element) {
      const offset = 80;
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

  const handleScrollToBooking = () => {
    setSelectedPlanFromPricing("");
    const element = document.querySelector("#booking-section");
    if (element) {
      const offset = 80;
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

  const handleScrollToMemberships = () => {
    const element = document.querySelector("#memberships");
    if (element) {
      const offset = 80;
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

  const handleScrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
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

  // Gallery Filters
  const galleryTags = ["All", "General Areas", "Lounge & Recovery", "Specialized Studios"];
  const getTagCategory = (tag: string) => {
    if (tag === "Weight Area" || tag === "Cardio Machines" || tag === "Functional Zone") return "General Areas";
    if (tag === "Reception" || tag === "Locker Rooms" || tag === "Recovery Area") return "Lounge & Recovery";
    if (tag === "Yoga Studio" || tag === "Personal Training") return "Specialized Studios";
    return "";
  };

  const filteredGallery = galleryItems.filter((item) => {
    if (galleryFilter === "All") return true;
    return getTagCategory(item.tag) === galleryFilter;
  });

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 relative overflow-hidden ${
      darkMode ? "bg-neutral-950 text-white" : "bg-neutral-50 text-neutral-900"
    }`}>
      {/* Background Gold Ambient Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[120px] rounded-full -mr-48 -mt-48 pointer-events-none z-0" />
      <div className="absolute top-[30%] left-0 w-[600px] h-[600px] bg-[#D4AF37]/3 blur-[140px] rounded-full -ml-64 pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-0 w-[500px] h-[500px] bg-[#D4AF37]/4 blur-[130px] rounded-full -mr-48 pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[120px] rounded-full -ml-48 -mb-48 pointer-events-none z-0" />
      
      {/* 1. Full-screen Pre-loader Greeting */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-neutral-950 z-50 flex flex-col items-center justify-center text-white"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center space-y-4"
            >
              <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 shadow-xl shadow-amber-500/20 text-neutral-950 animate-pulse">
                <Dumbbell className="h-10 w-10" />
              </div>
              <div className="text-center">
                <span className="font-sans font-black text-2xl tracking-widest block">ELITE</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-amber-500 font-extrabold">
                  FITNESS CLUB
                </span>
              </div>
              <div className="w-16 h-1 rounded-full bg-neutral-800 overflow-hidden relative mt-4">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                  className="absolute top-0 bottom-0 w-1/2 bg-amber-500"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Navigation */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenBooking={handleScrollToBooking}
        activeSection={activeSection}
      />

      <main className="relative z-10 pt-20">
        
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden py-12">
          {/* Background Image with Dark Linear Gradient Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1920&auto=format&fit=crop"
              alt="Elite Fitness Luxury Gym Layout"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-105"
            />
            {/* Dark Mask Overlay */}
            <div className={`absolute inset-0 transition-opacity duration-300 ${
              darkMode 
                ? "bg-gradient-to-r from-neutral-950 via-neutral-950/85 to-transparent" 
                : "bg-gradient-to-r from-neutral-50/98 via-neutral-50/90 to-transparent"
            }`} />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Hero Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Premium Rating Indicator */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 backdrop-blur-sm shadow-sm">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className={`font-mono text-xs font-bold ${darkMode ? "text-amber-400" : "text-neutral-800"}`}>
                  4.9/5 Rating
                </span>
                <span className="text-neutral-500">•</span>
                <span className={`font-sans text-[11px] font-semibold ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                  3,500+ Active Members
                </span>
              </div>

              {/* Headline */}
              <h1 className={`font-serif text-5xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.05] ${
                darkMode ? "text-white" : "text-neutral-950"
              }`}>
                Transform Your <br />
                <span className="text-amber-500 font-medium italic font-serif">Body.</span> <br />
                Transform Your Life.
              </h1>

              {/* Subheading */}
              <p className={`font-sans text-sm sm:text-base max-w-xl leading-relaxed mx-auto lg:mx-0 ${
                darkMode ? "text-neutral-300" : "text-neutral-600"
              }`}>
                Join the city's most premium fitness community with world-class trainers, modern equipment, personalized coaching, and flexible membership plans.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={handleScrollToBooking}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-black text-sm tracking-wide shadow-lg shadow-amber-500/20 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar className="h-4 w-4" />
                  Book Free Trial
                </button>
                <button
                  onClick={handleScrollToMemberships}
                  className={`px-8 py-4 rounded-2xl border font-bold text-sm tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    darkMode
                      ? "bg-neutral-900/60 border-neutral-800 text-white hover:bg-neutral-800"
                      : "bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100 shadow-sm"
                  }`}
                >
                  View Memberships
                  <ArrowRight className="h-4 w-4 text-amber-500" />
                </button>
              </div>

              {/* Key Features bullet lists */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-neutral-800/10 dark:border-neutral-800/60">
                <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                  <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                    <Check className="h-3 w-3" />
                  </div>
                  <span className={`text-xs font-semibold ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                    3,500+ Members
                  </span>
                </div>
                <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                  <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                    <Check className="h-3 w-3" />
                  </div>
                  <span className={`text-xs font-semibold ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                    15 Elite Coaches
                  </span>
                </div>
                <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                  <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                    <Check className="h-3 w-3" />
                  </div>
                  <span className={`text-xs font-semibold ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                    Open 24/7 Access
                  </span>
                </div>
                <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                  <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                    <Check className="h-3 w-3" />
                  </div>
                  <span className={`text-xs font-semibold ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                    Sauna & Steam
                  </span>
                </div>
              </div>

            </div>

            {/* Hero Right Visual Column - Aesthetic Floating Card */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className={`p-8 rounded-3xl border shadow-2xl relative gold-ambient-glow overflow-hidden ${
                darkMode
                  ? "bg-neutral-900/60 border-neutral-800/80 backdrop-blur-md"
                  : "bg-white/95 border-neutral-200"
              }`}>
                {/* Visual Glow Circle inside card */}
                <div className="absolute -top-16 -right-16 w-36 h-36 bg-amber-500/10 rounded-full blur-2xl" />

                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-2.5 py-1 rounded-full">
                    Current Facility Status
                  </span>
                  <div className="flex items-center gap-1.5 text-emerald-500 font-mono text-[11px] font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>OPEN 24/7</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 mt-0.5">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`font-sans font-extrabold text-sm ${darkMode ? "text-white" : "text-neutral-900"}`}>
                        Certified Personal Coaching
                      </h4>
                      <p className="font-sans text-xs text-neutral-400 mt-1 leading-relaxed">
                        Every physical trainer is credentialed internationally with certified sports science credentials.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 mt-0.5">
                      <Compass className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`font-sans font-extrabold text-sm ${darkMode ? "text-white" : "text-neutral-900"}`}>
                        Premium Biometric Profiling
                      </h4>
                      <p className="font-sans text-xs text-neutral-400 mt-1 leading-relaxed">
                        We analyze your metabolic splits, lean mass, and postural alignments before planning.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 mt-0.5">
                      <Flame className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`font-sans font-extrabold text-sm ${darkMode ? "text-white" : "text-neutral-900"}`}>
                        Luxury Post-Workout Recovery
                      </h4>
                      <p className="font-sans text-xs text-neutral-400 mt-1 leading-relaxed">
                        Complement high energy lifting with infrared hot saunas, eucalyptus steam, and recovery pools.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Micro CTA banner inside card */}
                <div className="mt-8 pt-6 border-t border-dashed border-neutral-800/60 text-center">
                  <button
                    onClick={handleScrollToBooking}
                    className="group font-sans text-xs font-bold text-amber-500 hover:text-amber-400 flex items-center justify-center gap-1.5 mx-auto focus:outline-none"
                  >
                    <span>Claim Your Free Trial Pass</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT US & STATISTICS SECTION */}
        <section id="about" className={`py-24 border-t ${
          darkMode ? "border-neutral-900/60 bg-neutral-950" : "border-neutral-200 bg-white"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* About text panel */}
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                    Who We Are
                  </span>
                  <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mt-1 ${
                    darkMode ? "text-white" : "text-neutral-900"
                  }`}>
                    Elite Fitness Club: <br />
                    <span className="font-sans text-amber-500 font-black tracking-tight italic">
                      Dedicated to Sustainable Strength
                    </span>
                  </h2>
                </div>

                <p className={`font-sans text-sm sm:text-base leading-relaxed ${
                  darkMode ? "text-neutral-300" : "text-neutral-600"
                }`}>
                  Elite Fitness Club is dedicated to helping people achieve healthier, stronger lifestyles. Our experienced trainers, premium equipment, and personalized workout plans ensure every member reaches their fitness goals in a motivating environment.
                </p>

                <p className={`font-sans text-sm sm:text-base leading-relaxed ${
                  darkMode ? "text-neutral-400" : "text-neutral-500"
                }`}>
                  Founded on structural biomechanical alignment and bespoke hospitality, we bridges the gap between scientific athletic preparation and the ultimate restorative experience. 
                </p>

                {/* About bullet credentials */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className={`text-xs font-semibold ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                      Luxury Facility & Equipment
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className={`text-xs font-semibold ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                      Sustainable Habit Formulation
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className={`text-xs font-semibold ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                      Complimentary Locker & Parking
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className={`text-xs font-semibold ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                      Unlimited Steam & Recovery
                    </span>
                  </div>
                </div>
              </div>

              {/* Statistics Visual layout */}
              <div className="grid grid-cols-2 gap-6">
                
                {/* Stat 1 */}
                <div className={`p-6 rounded-3xl border ${
                  darkMode ? "bg-neutral-900/40 border-neutral-800/80" : "bg-neutral-50 border-neutral-200"
                }`}>
                  <CountingStat end={10} suffix="+" />
                  <div className={`font-sans font-bold text-sm mt-1.5 ${darkMode ? "text-white" : "text-neutral-900"}`}>
                    Years Experience
                  </div>
                  <p className="font-sans text-[11px] text-neutral-400 mt-1 leading-relaxed">
                    A decade of building physical excellence.
                  </p>
                </div>

                {/* Stat 2 */}
                <div className={`p-6 rounded-3xl border ${
                  darkMode ? "bg-neutral-900/40 border-neutral-800/80" : "bg-neutral-50 border-neutral-200"
                }`}>
                  <CountingStat end={25000} suffix="+" />
                  <div className={`font-sans font-bold text-sm mt-1.5 ${darkMode ? "text-white" : "text-neutral-900"}`}>
                    Sessions Conducted
                  </div>
                  <p className="font-sans text-[11px] text-neutral-400 mt-1 leading-relaxed">
                    Bespoke training sessions led by elite coaches.
                  </p>
                </div>

                {/* Stat 3 */}
                <div className={`p-6 rounded-3xl border ${
                  darkMode ? "bg-neutral-900/40 border-neutral-800/80" : "bg-neutral-50 border-neutral-200"
                }`}>
                  <CountingStat end={98} suffix="%" />
                  <div className={`font-sans font-bold text-sm mt-1.5 ${darkMode ? "text-white" : "text-neutral-900"}`}>
                    Client Satisfaction
                  </div>
                  <p className="font-sans text-[11px] text-neutral-400 mt-1 leading-relaxed">
                    Verified through rigorous third-party surveys.
                  </p>
                </div>

                {/* Stat 4 */}
                <div className={`p-6 rounded-3xl border ${
                  darkMode ? "bg-neutral-900/40 border-neutral-800/80" : "bg-neutral-50 border-neutral-200"
                }`}>
                  <CountingStat end={5} suffix=" Luxury Sites" />
                  <div className={`font-sans font-bold text-sm mt-1.5 ${darkMode ? "text-white" : "text-neutral-900"}`}>
                    Branches
                  </div>
                  <p className="font-sans text-[11px] text-neutral-400 mt-1 leading-relaxed">
                    Convenient luxury branches across the metro region.
                  </p>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* 3. WHY CHOOSE US SECTION */}
        <section className={`py-24 ${
          darkMode ? "bg-neutral-900/30" : "bg-neutral-100/50"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                Uncompromising Quality
              </span>
              <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                darkMode ? "text-white" : "text-neutral-900"
              }`}>
                Why Elite Stands Apart
              </h2>
              <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                We craft an environment of absolute athletic progression and high-end hospitality.
              </p>
            </div>

            {/* Why choose us cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {whyChooseUsFeatures.map((feat) => (
                <div
                  key={feat.id}
                  className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${
                    darkMode
                      ? "bg-neutral-900/50 border-neutral-800/80 hover:border-amber-500/40 hover:bg-neutral-900"
                      : "bg-white border-neutral-200 hover:border-amber-500/30 hover:shadow-neutral-100"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20 mb-4">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className={`font-sans font-bold text-sm tracking-wide ${darkMode ? "text-white" : "text-neutral-900"}`}>
                    {feat.title}
                  </h3>
                  <p className={`font-sans text-xs mt-2 leading-relaxed ${darkMode ? "text-neutral-400" : "text-neutral-600"}`}>
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. FITNESS CLASSES SECTION */}
        <section id="classes" className={`py-24 border-t ${
          darkMode ? "border-neutral-900/60 bg-neutral-950" : "border-neutral-200 bg-white"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                Structured Progression
              </span>
              <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                darkMode ? "text-white" : "text-neutral-900"
              }`}>
                Signature Group Classes
              </h2>
              <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                Whether seeking anaerobic threshold boosts or deep restoration, find your ideal daily class structure.
              </p>
            </div>

            {/* Classes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {classes.map((cls) => (
                <div
                  key={cls.id}
                  className={`rounded-2xl overflow-hidden border flex flex-col justify-between group transition-all duration-300 hover:scale-[1.02] ${
                    darkMode
                      ? "bg-neutral-900/50 border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-900"
                      : "bg-neutral-50 border-neutral-200 hover:border-neutral-300 hover:shadow-lg"
                  }`}
                >
                  <div>
                    {/* Visual Thumb */}
                    <div className="h-44 overflow-hidden relative">
                      <img
                        src={cls.imageUrl}
                        alt={`${cls.name} Class led by ${cls.trainer}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Difficulty Tag */}
                      <span className={`absolute top-3 right-3 px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider ${
                        cls.difficulty === "Advanced"
                          ? "bg-rose-500 text-white"
                          : cls.difficulty === "Intermediate"
                          ? "bg-amber-500 text-neutral-950"
                          : "bg-emerald-500 text-white"
                      }`}>
                        {cls.difficulty}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <div>
                        <h3 className={`font-sans font-extrabold text-base tracking-wide ${
                          darkMode ? "text-white" : "text-neutral-900"
                        }`}>
                          {cls.name}
                        </h3>
                        <p className="font-sans text-xs text-amber-500 mt-0.5">
                          Coach: <span className="font-semibold">{cls.trainer}</span>
                        </p>
                      </div>

                      <p className={`font-sans text-xs leading-relaxed ${
                        darkMode ? "text-neutral-400" : "text-neutral-600"
                      }`}>
                        {cls.description}
                      </p>
                    </div>
                  </div>

                  <div className={`p-5 pt-0 mt-3 border-t ${
                    darkMode ? "border-neutral-800/60" : "border-neutral-200/60"
                  }`}>
                    <div className="flex justify-between items-center text-[10px] text-neutral-400 font-mono">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-amber-500" />
                        {cls.duration}
                      </span>
                      <span>{cls.schedule}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. MEMBERSHIP PLANS SECTION */}
        <section id="memberships" className={`py-24 ${
          darkMode ? "bg-neutral-900/30" : "bg-neutral-100/50"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                Flexible Enrollment
              </span>
              <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                darkMode ? "text-white" : "text-neutral-900"
              }`}>
                Bespoke Membership Plans
              </h2>
              <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                Transparent options designed to support complete workout consistency and restorative wellness.
              </p>
            </div>

            {/* Pricing Section Component */}
            <PricingComparison darkMode={darkMode} onSelectPlan={handleSelectPlan} />
          </div>
        </section>

        {/* 6. PERSONAL TRAINERS SECTION */}
        <section id="trainers" className={`py-24 border-t ${
          darkMode ? "border-neutral-900/60 bg-neutral-950" : "border-neutral-200 bg-white"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                World-Class Instruction
              </span>
              <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                darkMode ? "text-white" : "text-neutral-900"
              }`}>
                Elite Fitness Coaching Staff
              </h2>
              <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                Certified coaches specialized in functional hypertrophy, fat loss, athletic threshold, and body movement.
              </p>
            </div>

            {/* Trainers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {trainers.map((tr) => (
                <div
                  key={tr.id}
                  className={`rounded-3xl overflow-hidden border flex flex-col group transition-all duration-300 hover:scale-[1.01] ${
                    darkMode
                      ? "bg-neutral-900/40 border-neutral-800/80 hover:bg-neutral-900 hover:border-amber-500/30"
                      : "bg-neutral-50 border-neutral-200 hover:bg-white hover:shadow-lg hover:border-neutral-300"
                  }`}
                >
                  {/* Photo with zoom effect */}
                  <div className="h-64 overflow-hidden relative">
                    <img
                      src={tr.imageUrl}
                      alt={tr.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Experience Tag */}
                    <span className="absolute bottom-3 left-3 bg-neutral-950/80 backdrop-blur-sm text-amber-400 font-mono text-[10px] px-2.5 py-1 rounded font-bold uppercase tracking-wider">
                      Exp: {tr.experience}
                    </span>
                  </div>

                  {/* Body Details */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div>
                        <h3 className={`font-sans font-extrabold text-base tracking-wide ${
                          darkMode ? "text-white" : "text-neutral-900"
                        }`}>
                          {tr.name}
                        </h3>
                        <span className="text-[11px] font-mono font-bold text-amber-500 uppercase tracking-widest block mt-0.5">
                          {tr.role}
                        </span>
                      </div>

                      <p className={`font-sans text-xs leading-relaxed ${
                        darkMode ? "text-neutral-400" : "text-neutral-600"
                      }`}>
                        "{tr.bio}"
                      </p>

                      <div className="pt-2">
                        <span className={`text-[10px] font-bold uppercase tracking-wide block mb-1 ${
                          darkMode ? "text-neutral-300" : "text-neutral-700"
                        }`}>
                          Certifications:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {tr.certifications.map((cert) => (
                            <span
                              key={cert}
                              className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded ${
                                darkMode 
                                  ? "bg-neutral-950 text-neutral-400 border border-neutral-800" 
                                  : "bg-neutral-200/60 text-neutral-600"
                              }`}
                            >
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Social networks & action CTA */}
                    <div className="pt-4 border-t border-neutral-800/20 dark:border-neutral-800/60 flex items-center justify-between">
                      <div className="flex gap-2.5 text-neutral-400">
                        <a href="#instagram" aria-label={`${tr.name} Instagram`} className="hover:text-amber-500 transition-colors">
                          <Instagram className="h-4.5 w-4.5" />
                        </a>
                        <a href="#facebook" aria-label={`${tr.name} Facebook`} className="hover:text-amber-500 transition-colors">
                          <Facebook className="h-4.5 w-4.5" />
                        </a>
                        <a href="#linkedin" aria-label={`${tr.name} LinkedIn`} className="hover:text-amber-500 transition-colors">
                          <Linkedin className="h-4.5 w-4.5" />
                        </a>
                      </div>
                      <button
                        onClick={handleScrollToBooking}
                        className="font-sans text-[10px] font-extrabold text-amber-500 hover:text-amber-400 uppercase tracking-widest cursor-pointer"
                      >
                        Book Trainer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. BMI CALCULATOR SECTION */}
        <section id="calculator" className={`py-24 ${
          darkMode ? "bg-neutral-900/30" : "bg-neutral-100/50"
        }`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                Biometric Self-Audit
              </span>
              <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                darkMode ? "text-white" : "text-neutral-900"
              }`}>
                Interactive BMI Calculator
              </h2>
              <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                Evaluate your height-to-weight proportion dynamically. Results will recommend customized athletic tracks automatically.
              </p>
            </div>

            {/* Interactive BMI Calculator Component */}
            <BMICalculator darkMode={darkMode} />
          </div>
        </section>

        {/* 8. NUTRITION MEAL PLANS SECTION */}
        <section id="nutrition" className={`py-24 border-t ${
          darkMode ? "border-neutral-900/60 bg-neutral-950" : "border-neutral-200 bg-white"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                Fuel for Success
              </span>
              <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                darkMode ? "text-white" : "text-neutral-900"
              }`}>
                Elite Nutrition Guides
              </h2>
              <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                Accelerate workouts with optimal calorie totals and custom daily carbohydrate, fat, and protein divisions.
              </p>
            </div>

            {/* Nutrition Plans Tabs Section */}
            <NutritionPlans darkMode={darkMode} />
          </div>
        </section>

        {/* 9. MASONRY GALLERY SECTION */}
        <section className={`py-24 ${
          darkMode ? "bg-neutral-900/30" : "bg-neutral-100/50"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                  Luxury Walkthrough
                </span>
                <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                  darkMode ? "text-white" : "text-neutral-900"
                }`}>
                  Our Facilities Gallery
                </h2>
              </div>

              {/* Gallery category filter pills */}
              <div className="flex flex-wrap gap-2">
                {galleryTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setGalleryFilter(tag)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none ${
                      galleryFilter === tag
                        ? "bg-amber-500 text-neutral-950 shadow-sm font-extrabold"
                        : darkMode
                        ? "bg-neutral-900 text-neutral-400 hover:text-white"
                        : "bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Masonry-Style Responsive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredGallery.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl overflow-hidden border border-neutral-200/10 dark:border-neutral-800/40 relative group h-64 shadow-md transition-all duration-300 hover:scale-[1.01]"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle Dark Vignette Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent opacity-85" />
                  
                  {/* Details Overlay text */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-amber-400 font-bold bg-neutral-950/80 px-2 py-0.5 rounded">
                      {item.tag}
                    </span>
                    <h3 className="font-sans font-extrabold text-sm text-white mt-1.5 drop-shadow-md">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. TESTIMONIALS SECTION */}
        <section className={`py-24 border-t ${
          darkMode ? "border-neutral-900/60 bg-neutral-950" : "border-neutral-200 bg-white"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                Verified Success
              </span>
              <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                darkMode ? "text-white" : "text-neutral-900"
              }`}>
                Stories of Personal Success
              </h2>
              <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                Read how we support our members through sustainable lifestyle shifts and customized training programs.
              </p>
            </div>

            {/* Testimonials 3-column / 2-row grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((test) => (
                <div
                  key={test.id}
                  className={`p-6 sm:p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 hover:shadow-lg ${
                    darkMode
                      ? "bg-neutral-900/40 border-neutral-800/80 hover:bg-neutral-900 hover:border-neutral-700"
                      : "bg-neutral-50 border-neutral-200 hover:bg-white hover:shadow-neutral-100"
                  }`}
                >
                  <div className="space-y-4">
                    {/* Stars */}
                    <div className="flex text-amber-500">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className={`font-sans text-sm italic leading-relaxed ${
                      darkMode ? "text-neutral-300" : "text-neutral-600"
                    }`}>
                      "{test.text}"
                    </p>
                  </div>

                  {/* Customer visual badge */}
                  <div className="flex items-center gap-3 pt-6 mt-6 border-t border-neutral-800/20 dark:border-neutral-800/60">
                    <img
                      src={test.imageUrl}
                      alt={test.name}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border border-amber-500/30"
                    />
                    <div>
                      <h4 className={`font-sans font-extrabold text-sm ${darkMode ? "text-white" : "text-neutral-900"}`}>
                        {test.name}
                      </h4>
                      <p className="font-sans text-[10px] text-neutral-400">
                        {test.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. BOOKING FORM SECTION (IMPORTANT) */}
        <section id="booking-section" className={`py-24 ${
          darkMode ? "bg-neutral-900/30" : "bg-neutral-100/50"
        }`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                Immediate Action
              </span>
              <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                darkMode ? "text-white" : "text-neutral-900"
              }`}>
                Claim Your Free Access Now
              </h2>
              <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                No payment information required. Fill in our secure biometric reservation card to lock in a free assessment or consultation.
              </p>
            </div>

            {/* Interactive Luxury Booking Card */}
            <BookingForm
              darkMode={darkMode}
              selectedPlanFromPricing={selectedPlanFromPricing}
              onBookingSuccess={() => setBookingRefresh((prev) => prev + 1)}
            />
          </div>
        </section>

        {/* 12. FAQ ACCORDION SECTION */}
        <section className={`py-24 border-t ${
          darkMode ? "border-neutral-900/60 bg-neutral-950" : "border-neutral-200 bg-white"
        }`}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                Informed Choices
              </span>
              <h2 className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 ${
                darkMode ? "text-white" : "text-neutral-900"
              }`}>
                Frequently Asked Questions
              </h2>
              <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                Need more information? Click to expand answers or reach out directly.
              </p>
            </div>

            {/* Accordion Rows */}
            <div className="space-y-4">
              {faqs.map((item) => {
                const isExpanded = expandedFaq === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-colors duration-300 ${
                      isExpanded
                        ? darkMode
                          ? "bg-neutral-900 border-amber-500/30"
                          : "bg-white border-neutral-300 shadow-md"
                        : darkMode
                        ? "bg-neutral-900/40 border-neutral-800/80 hover:bg-neutral-900/60"
                        : "bg-neutral-50 border-neutral-200"
                    }`}
                  >
                    <button
                      onClick={() => setExpandedFaq(isExpanded ? null : item.id)}
                      className="w-full text-left p-5 flex items-center justify-between focus:outline-none cursor-pointer"
                      aria-expanded={isExpanded}
                    >
                      <span className={`font-sans font-bold text-sm tracking-wide ${
                        darkMode ? "text-white" : "text-neutral-900"
                      }`}>
                        {item.question}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4.5 w-4.5 text-neutral-400 shrink-0" />
                      )}
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className={`p-5 pt-0 text-xs sm:text-sm leading-relaxed border-t border-neutral-800/10 dark:border-neutral-800/60 ${
                            darkMode ? "text-neutral-400" : "text-neutral-600"
                          }`}>
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 13. CONTACT SECTION & MAP PLACEHOLDER */}
        <section id="contact" className={`py-24 ${
          darkMode ? "bg-neutral-900/30" : "bg-neutral-100/50"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Contact info card column */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold">
                    Corporate Registry
                  </span>
                  <h2 className={`font-serif text-3xl font-extrabold tracking-tight mt-1 ${
                    darkMode ? "text-white" : "text-neutral-900"
                  }`}>
                    Visit Elite Fitness
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-neutral-400 mt-2">
                    Our concierge desk is ready to welcome you. Drop in during operational hours or schedule a structural evaluation.
                  </p>
                </div>

                {/* Details layout rows */}
                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`font-sans font-bold text-xs uppercase tracking-wider ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                        Elite Club Location
                      </h4>
                      <p className={`font-sans text-sm mt-1 leading-relaxed ${darkMode ? "text-white" : "text-neutral-900"}`}>
                        125 Wellness Avenue <br />
                        Toronto, Ontario, Canada
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`font-sans font-bold text-xs uppercase tracking-wider ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                        Direct Concierge Line
                      </h4>
                      <a
                        href="tel:+14165552847"
                        className="font-sans text-sm font-bold text-amber-500 hover:underline mt-1 block"
                      >
                        +1 (416) 555-2847
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`font-sans font-bold text-xs uppercase tracking-wider ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                        Email Inquiries
                      </h4>
                      <a
                        href="mailto:info@elitefitnessclub.ca"
                        className={`font-sans text-sm hover:text-amber-500 transition-colors mt-1 block ${
                          darkMode ? "text-white" : "text-neutral-950"
                        }`}
                      >
                        info@elitefitnessclub.ca
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`font-sans font-bold text-xs uppercase tracking-wider ${darkMode ? "text-neutral-400" : "text-neutral-700"}`}>
                        General Concierge Hours
                      </h4>
                      <div className={`font-sans text-xs mt-1 space-y-1 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                        <p>Monday–Friday: <span className="font-bold">5:00 AM–11:00 PM</span></p>
                        <p>Saturday: <span className="font-bold">6:00 AM–10:00 PM</span></p>
                        <p>Sunday: <span className="font-bold">7:00 AM–9:00 PM</span></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status indicator badge */}
                <div className={`p-4 rounded-2xl border text-xs flex items-center gap-3 justify-center text-center ${
                  darkMode 
                    ? "bg-amber-500/5 border-amber-500/10 text-amber-400" 
                    : "bg-amber-500/5 border-amber-500/20 text-amber-600"
                }`}>
                  <Check className="h-5 w-5 text-amber-500 shrink-0" />
                  <span className="font-sans font-semibold">
                    General facilities are open 24/7 for all Premium & VIP keycard holders.
                  </span>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="lg:col-span-7 h-[350px] lg:h-auto min-h-[350px] relative rounded-3xl overflow-hidden border border-neutral-200/10 dark:border-neutral-800/40 shadow-xl group">
                {/* Visual mock vector grid or styled map background */}
                <div className="absolute inset-0 bg-neutral-900/90 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  {/* Decorative map graphics */}
                  <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-amber-500/15 pointer-events-none" />
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-amber-500/15 pointer-events-none" />

                  <div className="p-4 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/20 group-hover:scale-110 transition-transform duration-300">
                    <Map className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-sans font-extrabold text-base text-white">
                      125 Wellness Avenue, Toronto, ON
                    </h3>
                    <p className="font-sans text-xs text-neutral-400 max-w-sm mt-1 leading-relaxed mx-auto">
                      Located in the pristine health quadrant of downtown Toronto. Complete with free underground multi-level parking validation for Elite members.
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-amber-500 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 focus:outline-none transition-all"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Get Directions
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className={`py-16 border-t ${
        darkMode ? "bg-neutral-950 border-neutral-900" : "bg-neutral-900 text-white border-neutral-800"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
            
            {/* Logo and bio description column */}
            <div className="md:col-span-5 space-y-4">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-2 group focus:outline-none"
              >
                <div className="p-2 rounded-xl bg-amber-500 text-neutral-950 shadow-md">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-sans font-black text-lg tracking-tight leading-none text-white">
                    ELITE
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-amber-500 font-bold">
                    FITNESS CLUB
                  </span>
                </div>
              </a>
              <p className="font-sans text-xs text-neutral-400 max-w-sm leading-relaxed">
                Elite Fitness Club provides high-end resistance facilities, expert personal coaching, customized macro schedules, and premium spa restoration spaces.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-white">
                Quick Navigation Links
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a href="#home" onClick={(e) => { e.preventDefault(); handleScrollToSection("#home"); }} className="text-neutral-400 hover:text-amber-500 transition-colors">Home</a>
                <a href="#about" onClick={(e) => { e.preventDefault(); handleScrollToSection("#about"); }} className="text-neutral-400 hover:text-amber-500 transition-colors">About</a>
                <a href="#classes" onClick={(e) => { e.preventDefault(); handleScrollToSection("#classes"); }} className="text-neutral-400 hover:text-amber-500 transition-colors">Classes</a>
                <a href="#memberships" onClick={(e) => { e.preventDefault(); handleScrollToSection("#memberships"); }} className="text-neutral-400 hover:text-amber-500 transition-colors">Memberships</a>
                <a href="#trainers" onClick={(e) => { e.preventDefault(); handleScrollToSection("#trainers"); }} className="text-neutral-400 hover:text-amber-500 transition-colors">Trainers</a>
                <a href="#calculator" onClick={(e) => { e.preventDefault(); handleScrollToSection("#calculator"); }} className="text-neutral-400 hover:text-amber-500 transition-colors">BMI Calculator</a>
                <a href="#nutrition" onClick={(e) => { e.preventDefault(); handleScrollToSection("#nutrition"); }} className="text-neutral-400 hover:text-amber-500 transition-colors">Nutrition Plans</a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollToSection("#contact"); }} className="text-neutral-400 hover:text-amber-500 transition-colors">Contact Us</a>
              </div>
            </div>

            {/* Social media connections */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-white">
                Social Networks
              </h4>
              <div className="flex gap-3 text-neutral-400">
                <a href="#instagram" aria-label="Elite Fitness Instagram" className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-amber-500 hover:text-amber-500 transition-all">
                  <Instagram className="h-4.5 w-4.5" />
                </a>
                <a href="#facebook" aria-label="Elite Fitness Facebook" className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-amber-500 hover:text-amber-500 transition-all">
                  <Facebook className="h-4.5 w-4.5" />
                </a>
                <a href="#youtube" aria-label="Elite Fitness YouTube" className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-amber-500 hover:text-amber-500 transition-all">
                  <Youtube className="h-4.5 w-4.5" />
                </a>
                <a href="#linkedin" aria-label="Elite Fitness LinkedIn" className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-amber-500 hover:text-amber-500 transition-all">
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
              </div>
              <p className="font-sans text-[10px] text-neutral-500 mt-2">
                Stay updated with dynamic workouts & culinary guides.
              </p>
            </div>

          </div>

          {/* Copyright Divider */}
          <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
            <p className="font-sans text-xs text-neutral-500">
              © 2026 Elite Fitness Club. All Rights Reserved. Designed with structural integrity.
            </p>
            <div className="flex gap-4 text-[10px] text-neutral-500 font-medium">
              <a href="#privacy" className="hover:underline">Privacy Policy</a>
              <span>•</span>
              <a href="#terms" className="hover:underline">Terms of Hospitality</a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING ACTION INTERACTION TOOLS */}

      {/* 1. Floating Book Trial Button (Bottom-Left) */}
      <AnimatePresence>
        {showFloatingCta && (
          <motion.button
            initial={{ opacity: 0, x: -30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.9 }}
            onClick={handleScrollToBooking}
            className="fixed bottom-6 left-6 z-40 px-5 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-extrabold text-xs tracking-widest uppercase shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 border border-amber-400/20"
          >
            <Calendar className="h-4 w-4" />
            Book Now
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. Floating Scroll to Top (Bottom-Right) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`fixed bottom-6 right-6 z-40 p-3.5 rounded-full border shadow-xl hover:scale-105 active:scale-95 transition-all focus:outline-none cursor-pointer ${
              darkMode
                ? "bg-neutral-900/90 border-neutral-800 text-amber-500 hover:bg-neutral-800"
                : "bg-white/95 border-neutral-200 text-neutral-700 hover:bg-neutral-50 shadow-neutral-100"
            }`}
            aria-label="Scroll Back to Top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>



    </div>
  );
}
