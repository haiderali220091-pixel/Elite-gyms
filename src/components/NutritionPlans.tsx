import React, { useState } from "react";
import { Apple, CheckCircle2, Flame, FlameKindling, Salad } from "lucide-react";
import { nutritionPlans } from "../data";
import { motion } from "motion/react";

interface NutritionPlansProps {
  darkMode: boolean;
}

export default function NutritionPlans({ darkMode }: NutritionPlansProps) {
  const [selectedId, setSelectedId] = useState(nutritionPlans[0].id);

  const selectedPlan = nutritionPlans.find((p) => p.id === selectedId) || nutritionPlans[0];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Interactive Navigation Tabs */}
        <div className="lg:col-span-4 space-y-3">
          {nutritionPlans.map((plan) => {
            const isSelected = plan.id === selectedId;
            return (
              <button
                key={plan.id}
                onClick={() => setSelectedId(plan.id)}
                className={`w-full text-left p-4.5 rounded-2xl border transition-all duration-300 focus:outline-none flex items-center justify-between ${
                  isSelected
                    ? "bg-amber-500 border-amber-500 text-neutral-950 shadow-lg shadow-amber-500/10"
                    : darkMode
                    ? "bg-neutral-900/50 border-neutral-800 text-neutral-300 hover:bg-neutral-950 hover:text-white"
                    : "bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${
                    isSelected 
                      ? "bg-neutral-950/20 text-neutral-950" 
                      : "bg-amber-500/10 text-amber-500"
                  }`}>
                    {plan.name.includes("Vegan") ? (
                      <Salad className="h-5 w-5" />
                    ) : plan.name.includes("Fat Loss") ? (
                      <Flame className="h-5 w-5" />
                    ) : (
                      <Apple className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm tracking-wide">
                      {plan.name}
                    </h4>
                    <p className={`font-mono text-[11px] font-medium mt-0.5 ${
                      isSelected ? "text-neutral-800" : "text-neutral-400"
                    }`}>
                      {plan.calories}
                    </p>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${isSelected ? "bg-neutral-950" : "bg-transparent"}`} />
              </button>
            );
          })}
        </div>

        {/* Right Side: Detailed Beautiful Plan Layout Card */}
        <div className="lg:col-span-8">
          <motion.div
            key={selectedPlan.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`p-6 sm:p-10 rounded-3xl border shadow-xl transition-colors duration-300 ${
              darkMode 
                ? "bg-neutral-900/60 border-neutral-800/80 backdrop-blur-md" 
                : "bg-white border-neutral-200/60 shadow-neutral-100"
            }`}
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800/20">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber-500 font-bold bg-amber-500/10 px-2.5 py-1 rounded-full">
                  Elite Nutrition Guides
                </span>
                <h3 className={`font-sans font-extrabold text-2xl mt-2 ${
                  darkMode ? "text-white" : "text-neutral-900"
                }`}>
                  {selectedPlan.name}
                </h3>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                <FlameKindling className="h-4 w-4" />
                <span className="font-sans font-bold text-sm">
                  {selectedPlan.calories}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className={`font-sans text-sm mt-6 leading-relaxed ${
              darkMode ? "text-neutral-300" : "text-neutral-600"
            }`}>
              {selectedPlan.description}
            </p>

            {/* Macro splits & visualization bar */}
            <div className="mt-8">
              <h4 className={`font-sans font-bold text-xs uppercase tracking-wider mb-4 ${
                darkMode ? "text-neutral-300" : "text-neutral-700"
              }`}>
                Recommended Macronutrient Split
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {/* Protein */}
                <div className={`p-4 rounded-2xl border text-center ${
                  darkMode ? "bg-neutral-950/40 border-neutral-800/60" : "bg-neutral-50 border-neutral-100"
                }`}>
                  <span className="font-mono text-xs text-neutral-400">Protein</span>
                  <div className="font-sans font-extrabold text-xl sm:text-2xl text-amber-500 mt-1">
                    {selectedPlan.macros.protein}
                  </div>
                </div>
                {/* Carbs */}
                <div className={`p-4 rounded-2xl border text-center ${
                  darkMode ? "bg-neutral-950/40 border-neutral-800/60" : "bg-neutral-50 border-neutral-100"
                }`}>
                  <span className="font-mono text-xs text-neutral-400">Carbs</span>
                  <div className="font-sans font-extrabold text-xl sm:text-2xl text-amber-500 mt-1">
                    {selectedPlan.macros.carbs}
                  </div>
                </div>
                {/* Fats */}
                <div className={`p-4 rounded-2xl border text-center ${
                  darkMode ? "bg-neutral-950/40 border-neutral-800/60" : "bg-neutral-50 border-neutral-100"
                }`}>
                  <span className="font-mono text-xs text-neutral-400">Fats</span>
                  <div className="font-sans font-extrabold text-xl sm:text-2xl text-amber-500 mt-1">
                    {selectedPlan.macros.fats}
                  </div>
                </div>
              </div>

              {/* Stacked Percentage progress bar */}
              <div className="h-3.5 rounded-full overflow-hidden flex bg-neutral-800 mt-4 shadow-inner">
                <div
                  className="bg-amber-500 transition-all duration-500"
                  style={{ width: selectedPlan.macros.protein }}
                  title={`Protein: ${selectedPlan.macros.protein}`}
                />
                <div
                  className="bg-amber-400/80 transition-all duration-500"
                  style={{ width: selectedPlan.macros.carbs }}
                  title={`Carbs: ${selectedPlan.macros.carbs}`}
                />
                <div
                  className="bg-neutral-400 transition-all duration-500"
                  style={{ width: selectedPlan.macros.fats }}
                  title={`Fats: ${selectedPlan.macros.fats}`}
                />
              </div>
              <div className="flex gap-4 mt-2.5 justify-center text-[10px] text-neutral-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Protein
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                  Carbs
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-neutral-400" />
                  Fats
                </span>
              </div>
            </div>

            {/* Sample meal */}
            <div className={`mt-8 p-5 rounded-2xl border ${
              darkMode 
                ? "bg-amber-500/5 border-amber-500/10" 
                : "bg-amber-500/5 border-amber-500/20"
            }`}>
              <h5 className="font-sans font-bold text-xs text-amber-500 uppercase tracking-widest mb-1.5">
                Sample Ideal Meal
              </h5>
              <p className={`font-sans text-sm leading-relaxed font-medium ${
                darkMode ? "text-neutral-200" : "text-neutral-800"
              }`}>
                "{selectedPlan.sampleMeal}"
              </p>
            </div>

            {/* Key benefits list */}
            <div className="mt-8 space-y-3">
              <h4 className={`font-sans font-bold text-xs uppercase tracking-wider ${
                darkMode ? "text-neutral-300" : "text-neutral-700"
              }`}>
                Plan Objectives & Benefits
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedPlan.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                    <span className={`font-sans text-xs ${
                      darkMode ? "text-neutral-400" : "text-neutral-600"
                    }`}>
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
