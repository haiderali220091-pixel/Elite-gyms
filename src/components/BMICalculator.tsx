import React, { useState } from "react";
import { Scale, HeartPulse, Sparkles, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BMICalculatorProps {
  darkMode: boolean;
}

export default function BMICalculator({ darkMode }: BMICalculatorProps) {
  const [height, setHeight] = useState<string>("175");
  const [weight, setWeight] = useState<string>("70");
  const [age, setAge] = useState<string>("26");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  const [bmiResult, setBmiResult] = useState<{
    bmi: number;
    status: string;
    color: string;
    plan: string;
    recommendation: string;
    rangeMin: number;
    rangeMax: number;
  } | null>(null);

  const [calculating, setCalculating] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!height || !weight || !age) return;

    setCalculating(true);

    setTimeout(() => {
      let h = parseFloat(height);
      let w = parseFloat(weight);

      if (h <= 0 || w <= 0) {
        setCalculating(false);
        return;
      }

      let bmiVal = 0;
      if (unit === "metric") {
        // Height in cm to meters
        bmiVal = w / ((h / 100) * (h / 100));
      } else {
        // Imperial: weight (lbs) / height (inches)^2 * 703
        bmiVal = (w / (h * h)) * 703;
      }

      bmiVal = Math.round(bmiVal * 10) / 10;

      let status = "";
      let color = "text-amber-500";
      let plan = "";
      let recommendation = "";

      if (bmiVal < 18.5) {
        status = "Underweight";
        color = "text-blue-400";
        plan = "Hypertrophy & Strength Gain (Elite VIP Plan)";
        recommendation = "Your primary focus should be building lean tissue, active structural muscle density, and functional bone health. We recommend a slight caloric surplus under Trainer Michael Carter.";
      } else if (bmiVal >= 18.5 && bmiVal < 25) {
        status = "Optimal / Healthy Weight";
        color = "text-emerald-500";
        plan = "Lean Muscle Recomposition (Premium Plan)";
        recommendation = "Incredible! Your body metrics are in the peak optimal zone. We recommend a hybrid mixture of heavy powerlifting, functional HIIT conditioning, and calculated macros.";
      } else if (bmiVal >= 25 && bmiVal < 30) {
        status = "Overweight / High Energy";
        color = "text-amber-500";
        plan = "Thermic HIIT & Metabolic Conditioning (Premium Plan)";
        recommendation = "Your focus should be elevating metabolic rate and structural stamina. A structured combination of high-intensity CrossFit intervals and strict portion coaching will show rapid progress.";
      } else {
        status = "Obese / Critical";
        color = "text-rose-500";
        plan = "Custom Low-Impact Cardio & Core Recovery (Elite VIP Plan)";
        recommendation = "To ensure safe joint mechanics, we recommend low-impact cardio work, custom mobility yoga with Trainer Emma, and an active anti-inflammatory recovery program.";
      }

      setBmiResult({
        bmi: bmiVal,
        status,
        color,
        plan,
        recommendation,
        rangeMin: 18.5,
        rangeMax: 24.9,
      });
      setCalculating(false);
    }, 600);
  };

  const resetCalculator = () => {
    setBmiResult(null);
    if (unit === "metric") {
      setHeight("175");
      setWeight("70");
    } else {
      setHeight("69");
      setWeight("150");
    }
    setAge("26");
  };

  const handleUnitChange = (newUnit: "metric" | "imperial") => {
    setUnit(newUnit);
    setBmiResult(null);
    if (newUnit === "metric") {
      setHeight("175");
      setWeight("70");
    } else {
      setHeight("69");
      setWeight("154");
    }
  };

  return (
    <div className="w-full">
      <div className={`rounded-3xl border shadow-xl overflow-hidden transition-colors duration-300 ${
        darkMode 
          ? "bg-neutral-900/60 border-neutral-800/80 backdrop-blur-md" 
          : "bg-white border-neutral-200/60 shadow-neutral-100"
      }`}>
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Inputs Panel */}
          <div className={`p-6 sm:p-10 lg:col-span-5 ${
            darkMode ? "lg:border-r lg:border-neutral-800/80" : "lg:border-r lg:border-neutral-100"
          }`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
                <Scale className="h-6 w-6" />
              </div>
              <div>
                <h3 className={`font-sans font-bold text-lg ${darkMode ? "text-white" : "text-neutral-900"}`}>
                  Evaluate Metrics
                </h3>
                <p className="font-sans text-xs text-neutral-400">
                  Instant biometric health screening
                </p>
              </div>
            </div>

            {/* Metric/Imperial Unit Selector */}
            <div className="flex p-1 mb-6 rounded-xl bg-neutral-100 dark:bg-neutral-950/80 border border-neutral-200/20">
              <button
                type="button"
                onClick={() => handleUnitChange("metric")}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all focus:outline-none ${
                  unit === "metric"
                    ? "bg-amber-500 text-neutral-950 shadow-sm"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                Metric (cm / kg)
              </button>
              <button
                type="button"
                onClick={() => handleUnitChange("imperial")}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all focus:outline-none ${
                  unit === "imperial"
                    ? "bg-amber-500 text-neutral-950 shadow-sm"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                Imperial (in / lbs)
              </button>
            </div>

            <form onSubmit={handleCalculate} className="space-y-4">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${
                  darkMode ? "text-neutral-300" : "text-neutral-700"
                }`}>
                  Height ({unit === "metric" ? "cm" : "inches"})
                </label>
                <input
                  type="number"
                  required
                  min={unit === "metric" ? "80" : "30"}
                  max={unit === "metric" ? "250" : "100"}
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder={unit === "metric" ? "e.g. 175" : "e.g. 69"}
                  className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors ${
                    darkMode
                      ? "bg-neutral-950/50 border-neutral-800 text-white placeholder-neutral-600"
                      : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400"
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${
                  darkMode ? "text-neutral-300" : "text-neutral-700"
                }`}>
                  Weight ({unit === "metric" ? "kg" : "lbs"})
                </label>
                <input
                  type="number"
                  required
                  min={unit === "metric" ? "30" : "60"}
                  max={unit === "metric" ? "250" : "600"}
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder={unit === "metric" ? "e.g. 70" : "e.g. 154"}
                  className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors ${
                    darkMode
                      ? "bg-neutral-950/50 border-neutral-800 text-white placeholder-neutral-600"
                      : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400"
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${
                  darkMode ? "text-neutral-300" : "text-neutral-700"
                }`}>
                  Age (Years)
                </label>
                <input
                  type="number"
                  required
                  min="12"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 26"
                  className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors ${
                    darkMode
                      ? "bg-neutral-950/50 border-neutral-800 text-white placeholder-neutral-600"
                      : "bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400"
                  }`}
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={resetCalculator}
                  className={`px-4 rounded-xl border transition-all hover:bg-opacity-85 ${
                    darkMode
                      ? "bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-900"
                      : "bg-neutral-50 border-neutral-200 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"
                  }`}
                  aria-label="Reset Calculator"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
                <button
                  type="submit"
                  disabled={calculating}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                >
                  {calculating ? (
                    <div className="h-5 w-5 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>Calculate Body Mass Index</>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Results Panel */}
          <div className="p-6 sm:p-10 lg:col-span-7 flex flex-col justify-center bg-radial-at-tr from-neutral-500/5 to-transparent">
            <AnimatePresence mode="wait">
              {bmiResult ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 text-amber-500 text-xs uppercase tracking-widest font-mono font-bold">
                    <Sparkles className="h-4 w-4" />
                    <span>Your Biometric Analysis</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-5 flex flex-col items-center sm:items-start">
                      <div className="font-sans font-extrabold text-6xl tracking-tight text-neutral-900 dark:text-white flex items-baseline">
                        {bmiResult.bmi}
                        <span className="text-xs text-neutral-400 font-normal ml-1">BMI</span>
                      </div>
                      <span className={`font-sans font-bold text-lg mt-2 ${bmiResult.color}`}>
                        {bmiResult.status}
                      </span>
                    </div>

                    <div className="sm:col-span-7 space-y-2">
                      <div className="flex justify-between text-[11px] text-neutral-400 uppercase tracking-wider font-semibold">
                        <span>Underweight (&lt;18.5)</span>
                        <span>Normal (18.5-24.9)</span>
                        <span>Overweight (&gt;25)</span>
                      </div>
                      {/* Interactive visual gauge bar */}
                      <div className="h-3 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden relative">
                        {/* Status brackets color markers */}
                        <div className="absolute top-0 bottom-0 left-0 w-[40%] bg-blue-400/20" />
                        <div className="absolute top-0 bottom-0 left-[40%] w-[25%] bg-emerald-500/20" />
                        <div className="absolute top-0 bottom-0 left-[65%] w-[15%] bg-amber-500/20" />
                        <div className="absolute top-0 bottom-0 left-[80%] w-[20%] bg-rose-500/20" />

                        {/* Calculated indicator pointer pin */}
                        <motion.div
                          initial={{ left: "0%" }}
                          animate={{
                            left: `${Math.min(Math.max((bmiResult.bmi - 12) * 2.8, 4), 96)}%`
                          }}
                          transition={{ type: "spring", stiffness: 100, damping: 15 }}
                          className="absolute top-0 bottom-0 w-2 bg-amber-500 rounded-full border-2 border-white dark:border-neutral-900 -ml-1 shadow-md"
                        />
                      </div>
                      <p className="font-sans text-[11px] text-neutral-400 text-center sm:text-left">
                        Normal healthy BMI range lies between 18.5 and 24.9.
                      </p>
                    </div>
                  </div>

                  <div className={`p-5 rounded-2xl border text-sm ${
                    darkMode 
                      ? "bg-neutral-950/40 border-neutral-800/60" 
                      : "bg-neutral-50/80 border-neutral-100"
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      <HeartPulse className="h-4 w-4 text-amber-500" />
                      <span className={`font-sans font-bold ${darkMode ? "text-white" : "text-neutral-800"}`}>
                        Recommended Fitness Path:
                      </span>
                    </div>
                    <p className={`font-sans font-bold text-amber-500 mb-2`}>
                      {bmiResult.plan}
                    </p>
                    <p className={`font-sans text-xs leading-relaxed ${darkMode ? "text-neutral-400" : "text-neutral-600"}`}>
                      {bmiResult.recommendation}
                    </p>
                  </div>

                  <p className="font-sans text-[11px] italic text-neutral-500">
                    *Note: BMI is a general indicator. Muscle mass, hydration, and bone structure are not fully cataloged here. Visit our certified trainers for a comprehensive bio-electrical impedance scan.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center p-8 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-amber-500/5 flex items-center justify-center border border-dashed border-amber-500/20">
                    <Scale className="h-8 w-8 text-amber-500/40" />
                  </div>
                  <div>
                    <h4 className={`font-sans font-bold text-base ${darkMode ? "text-neutral-300" : "text-neutral-800"}`}>
                      Enter Metrics for Instant Analysis
                    </h4>
                    <p className="font-sans text-xs text-neutral-400 max-w-sm mt-1 mx-auto leading-relaxed">
                      Provide your height, weight, and age. Our visual screening will instantly generate your optimal health bracket and custom Elite Fitness Club membership workout plan.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
