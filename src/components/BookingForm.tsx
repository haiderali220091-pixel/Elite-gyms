import React, { useState, useEffect } from "react";
import { CalendarCheck2, ShieldAlert, Sparkles, UserCheck2, CheckCircle } from "lucide-react";
import { trainers } from "../data";
import { Booking } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface BookingFormProps {
  darkMode: boolean;
  selectedPlanFromPricing?: string;
  onBookingSuccess: () => void;
}

export default function BookingForm({
  darkMode,
  selectedPlanFromPricing = "",
  onBookingSuccess,
}: BookingFormProps) {
  // Form States
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState("");
  const [preferredTrainer, setPreferredTrainer] = useState("");
  const [membershipPlan, setMembershipPlan] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");

  // UI Flow States
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // Sync selected plan from pricing component if set
  useEffect(() => {
    if (selectedPlanFromPricing) {
      setMembershipPlan(selectedPlanFromPricing);
    }
  }, [selectedPlanFromPricing]);

  const handleSubmit = (e: React.FormEvent, bookingType: "Consultation" | "Trial") => {
    e.preventDefault();
    setErrorMsg("");

    // Validation
    if (!fullName || !email || !phoneNumber || !age || !gender || !fitnessGoal || !membershipPlan || !preferredDate || !preferredTime) {
      setErrorMsg("Please fill in all required fields marked with * before submitting.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    const parsedAge = parseInt(age);
    if (isNaN(parsedAge) || parsedAge < 12 || parsedAge > 100) {
      setErrorMsg("Please enter a valid age between 12 and 100.");
      return;
    }

    setLoading(true);

    // Simulate server-side latency
    setTimeout(() => {
      try {
        const newBooking: Booking = {
          id: `book-${Math.random().toString(36).substring(2, 9)}`,
          fullName,
          email,
          phoneNumber,
          age: parsedAge,
          gender,
          fitnessGoal,
          preferredTrainer: preferredTrainer || "Any Trainer",
          membershipPlan,
          preferredDate,
          preferredTime,
          additionalNotes: additionalNotes || `Requested ${bookingType}`,
          status: "Pending",
          createdAt: new Date().toISOString(),
        };

        // Save to localStorage
        const stored = localStorage.getItem("elite_bookings");
        const list: Booking[] = stored ? JSON.parse(stored) : [];
        list.unshift(newBooking);
        localStorage.setItem("elite_bookings", JSON.stringify(list));

        // Trigger Popup
        setShowPopup(true);

        // Reset fields
        setFullName("");
        setEmail("");
        setPhoneNumber("");
        setAge("");
        setGender("");
        setFitnessGoal("");
        setPreferredTrainer("");
        setMembershipPlan("");
        setPreferredDate("");
        setPreferredTime("");
        setAdditionalNotes("");
        onBookingSuccess();
      } catch (err) {
        setErrorMsg("An error occurred while saving your booking. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="w-full relative">
      {/* Main glass card booking container */}
      <div className={`p-6 sm:p-10 rounded-3xl border shadow-2xl overflow-hidden transition-all duration-300 ${
        darkMode 
          ? "bg-neutral-900/70 border-neutral-800/80 backdrop-blur-xl" 
          : "bg-white/95 border-neutral-200/80 shadow-neutral-100"
      }`}>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-500">
              <CalendarCheck2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className={`font-sans font-extrabold text-xl ${darkMode ? "text-white" : "text-neutral-900"}`}>
                Book Your Experience
              </h3>
              <p className="font-sans text-xs text-neutral-400 mt-0.5">
                Take the first step towards physical excellence
              </p>
            </div>
          </div>

          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-rose-500 text-xs font-semibold leading-relaxed"
            >
              <ShieldAlert className="h-4.5 w-4.5 shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. John Doe"
                className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors ${
                  darkMode
                    ? "bg-neutral-950/50 border-neutral-800 text-white placeholder-neutral-600"
                    : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400"
                }`}
              />
            </div>

            {/* Email Address */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. john@example.com"
                className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors ${
                  darkMode
                    ? "bg-neutral-950/50 border-neutral-800 text-white placeholder-neutral-600"
                    : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400"
                }`}
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="e.g. +1 (416) 555-0199"
                className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors ${
                  darkMode
                    ? "bg-neutral-950/50 border-neutral-800 text-white placeholder-neutral-600"
                    : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400"
                }`}
              />
            </div>

            {/* Age & Gender Row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                  Age *
                </label>
                <input
                  type="number"
                  required
                  min="12"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Yrs"
                  className={`w-full px-3 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors ${
                    darkMode
                      ? "bg-neutral-950/50 border-neutral-800 text-white placeholder-neutral-600"
                      : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400"
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                  Gender *
                </label>
                <select
                  required
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className={`w-full px-3 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors cursor-pointer ${
                    darkMode
                      ? "bg-neutral-950/50 border-neutral-800 text-neutral-400 focus:text-white"
                      : "bg-neutral-50 border-neutral-200 text-neutral-600 focus:text-neutral-900"
                  }`}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="PreferNotToSay">Prefer not to say</option>
                </select>
              </div>
            </div>

            {/* Fitness Goal */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                Fitness Goal *
              </label>
              <select
                required
                value={fitnessGoal}
                onChange={(e) => setFitnessGoal(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors cursor-pointer ${
                  darkMode
                    ? "bg-neutral-950/50 border-neutral-800 text-neutral-400 focus:text-white"
                    : "bg-neutral-50 border-neutral-200 text-neutral-600 focus:text-neutral-900"
                }`}
              >
                <option value="">Choose your objective</option>
                <option value="Fat Loss">Fat Loss & Leaning Out</option>
                <option value="Muscle Gain">Muscle Hypertrophy & Bulk</option>
                <option value="Powerlifting">Heavy Strength & Powerlifting</option>
                <option value="Cardio & Endurance">Cardio & Physical Endurance</option>
                <option value="Flexibility & Yoga">Flexibility, Recovery & Yoga</option>
                <option value="General Health">General Conditioning & Wellness</option>
              </select>
            </div>

            {/* Preferred Trainer */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                Preferred Trainer
              </label>
              <select
                value={preferredTrainer}
                onChange={(e) => setPreferredTrainer(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors cursor-pointer ${
                  darkMode
                    ? "bg-neutral-950/50 border-neutral-800 text-neutral-400 focus:text-white"
                    : "bg-neutral-50 border-neutral-200 text-neutral-600 focus:text-neutral-900"
                }`}
              >
                <option value="">Any Elite Trainer</option>
                {trainers.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name} ({t.role.split(" ")[0]})
                  </option>
                ))}
              </select>
            </div>

            {/* Membership Plan */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                Membership Tier *
              </label>
              <select
                required
                value={membershipPlan}
                onChange={(e) => setMembershipPlan(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors cursor-pointer ${
                  darkMode
                    ? "bg-neutral-950/50 border-neutral-800 text-neutral-400 focus:text-white"
                    : "bg-neutral-50 border-neutral-200 text-neutral-600 focus:text-neutral-900"
                }`}
              >
                <option value="">Select Membership / Pass</option>
                <option value="Starter">Starter - $39/mo</option>
                <option value="Premium">Premium - $69/mo</option>
                <option value="Elite VIP">Elite VIP - $109/mo</option>
                <option value="Free Trial Pass">Free 1-Day Trial Pass</option>
              </select>
            </div>

            {/* Date & Time Row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className={`w-full px-3 py-3 rounded-xl border font-sans text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors cursor-pointer ${
                    darkMode
                      ? "bg-neutral-950/50 border-neutral-800 text-white"
                      : "bg-neutral-50 border-neutral-200 text-neutral-900"
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                  Preferred Time *
                </label>
                <select
                  required
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className={`w-full px-3 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors cursor-pointer ${
                    darkMode
                      ? "bg-neutral-950/50 border-neutral-800 text-neutral-400 focus:text-white"
                      : "bg-neutral-50 border-neutral-200 text-neutral-600 focus:text-neutral-900"
                  }`}
                >
                  <option value="">Select Time</option>
                  <option value="Morning (5:00 AM - 11:00 AM)">Morning (5am - 11am)</option>
                  <option value="Afternoon (11:00 AM - 4:00 PM)">Afternoon (11am - 4pm)</option>
                  <option value="Evening (4:00 PM - 11:00 PM)">Evening (4pm - 11pm)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="mt-5">
            <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
              Additional Health Notes or Injuries
            </label>
            <textarea
              rows={3}
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="e.g. Any prior knee operations, heart status, or custom requests..."
              className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors resize-none ${
                darkMode
                  ? "bg-neutral-950/50 border-neutral-800 text-white placeholder-neutral-600"
                  : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400"
              }`}
            />
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              disabled={loading}
              onClick={(e) => handleSubmit(e, "Trial")}
              className={`py-4 rounded-2xl border font-bold text-sm tracking-wide transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
                darkMode
                  ? "bg-neutral-950 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900 text-white"
                  : "bg-neutral-50 border-neutral-300 hover:border-neutral-400 hover:bg-neutral-100 text-neutral-900"
              }`}
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-neutral-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Book Free 1-Day Trial</>
              )}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={(e) => handleSubmit(e, "Consultation")}
              className="py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-extrabold text-sm tracking-wide shadow-md shadow-amber-500/10 hover:shadow-lg hover:shadow-amber-500/30 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <UserCheck2 className="h-4.5 w-4.5" />
                  Book Free Consultation
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Elegant Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className={`max-w-md w-full p-8 rounded-3xl border text-center shadow-2xl relative ${
                darkMode ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-200"
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
                <CheckCircle className="h-9 w-9 animate-bounce" />
              </div>

              <h4 className={`font-sans font-extrabold text-2xl ${darkMode ? "text-white" : "text-neutral-900"}`}>
                Booking Confirmed
              </h4>

              <p className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold mt-2">
                Elite Fitness Club
              </p>

              <p className={`font-sans text-sm leading-relaxed mt-4 ${
                darkMode ? "text-neutral-400" : "text-neutral-600"
              }`}>
                Thank you for choosing Elite Fitness Club. Our dedicated fitness consultant will contact you within 24 hours to confirm your scheduled appointment.
              </p>

              <div className="mt-8">
                <button
                  onClick={() => setShowPopup(false)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-bold text-sm tracking-wide shadow-md shadow-amber-500/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  Return to Exploration
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
