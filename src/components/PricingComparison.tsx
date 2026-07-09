import React, { useState } from "react";
import { Check, X, Shield, Sparkles, Award } from "lucide-react";
import { motion } from "motion/react";

interface PricingComparisonProps {
  darkMode: boolean;
  onSelectPlan: (planName: string) => void;
}

export default function PricingComparison({ darkMode, onSelectPlan }: PricingComparisonProps) {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("monthly");

  const plans = [
    {
      name: "Starter",
      desc: "Perfect for independent grinders who want high-end facilities.",
      priceMonthly: 39,
      priceAnnually: 31, // ~20% off
      features: [
        "Gym Access (Standard Hours)",
        "Premium Cardio Zone",
        "Personal Security Locker",
        "Complimentary Fitness Assessment",
      ],
      notIncluded: [
        "Personal Trainer Support",
        "Customized Nutrition Plan",
        "Instructor-Led Group Classes",
        "Eucalyptus Recovery Lounge Access",
        "Priority Booking & Concierge Support",
      ],
      badge: null,
      cta: "Join Now",
      accent: "border-neutral-200 dark:border-neutral-800",
    },
    {
      name: "Premium",
      desc: "Our most popular tier, combining elite coaching and community classes.",
      priceMonthly: 69,
      priceAnnually: 55, // ~20% off
      features: [
        "Everything in Starter Plan",
        "24/7 Unlimited Access",
        "1-on-1 Personal Trainer Sessions",
        "Monthly Customized Nutrition Plan",
        "Instructor-Led Group Classes (Unlimited)",
        "Sauna & Himalayan Steam Room",
      ],
      notIncluded: [
        "Dedicated Daily Health Coach",
        "Advanced Biometric Body Analysis",
        "Priority VIP Class Bookings",
      ],
      badge: "Most Popular",
      cta: "Join Now",
      accent: "border-amber-500 ring-2 ring-amber-500/30",
    },
    {
      name: "Elite VIP",
      desc: "The ultimate luxury fitness and recovery experience with absolute concierge care.",
      priceMonthly: 109,
      priceAnnually: 87, // ~20% off
      features: [
        "Everything in Premium Plan",
        "Dedicated Daily Health Coach",
        "Unlimited Advanced Body Analysis",
        "Priority VIP Class Bookings",
        "Full Eucalyptus Recovery Spa Access",
        "24/7 Dedicated Concierge Support",
        "Free Chilled Towel & Shake Bar Service",
      ],
      notIncluded: [],
      badge: "Elite Level",
      cta: "Join Now",
      accent: "border-neutral-800 dark:border-amber-500/20",
    },
  ];

  const comparisonData = [
    { feature: "24/7 Gym Access", starter: "Standard Hours", premium: "✓ Unlimited", vip: "✓ Unlimited + Multi-branch" },
    { feature: "Personal Trainer", starter: "✗ No", premium: "✓ 2 Sessions / Month", vip: "✓ Dedicated Daily Coach" },
    { feature: "Nutrition Plan", starter: "✗ No", premium: "✓ Monthly Standard Plan", vip: "✓ Fully Customized Dynamic Coaching" },
    { feature: "Group Classes", starter: "✗ No", premium: "✓ Unlimited Access", vip: "✓ Priority Premium Bookings" },
    { feature: "Recovery Spa Access", starter: "✗ No", premium: "✓ Sauna & Steam Room Only", vip: "✓ Unlimited (Ice, Steam, Massage Chairs)" },
    { feature: "Priority Support & Perks", starter: "✗ No", premium: "✗ No", vip: "✓ 24/7 Dedicated Concierge + Drink Bar" },
  ];

  return (
    <div className="w-full">
      {/* Billing toggle */}
      <div className="flex justify-center items-center gap-3 mb-12">
        <span className={`text-sm font-medium ${darkMode ? "text-neutral-400" : "text-neutral-600"}`}>
          Monthly Billing
        </span>
        <button
          onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "annually" : "monthly")}
          className={`relative w-14 h-7 rounded-full transition-colors focus:outline-none ${
            billingPeriod === "annually" ? "bg-amber-500" : "bg-neutral-300 dark:bg-neutral-800"
          }`}
          aria-label="Toggle billing interval"
        >
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 left-1 w-5 h-5 bg-white dark:bg-neutral-950 rounded-full"
            style={{ x: billingPeriod === "annually" ? 28 : 0 }}
          />
        </button>
        <span className="text-sm font-semibold flex items-center gap-1.5 text-amber-500">
          Annual Billing
          <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full font-bold">
            Save 20%
          </span>
        </span>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
        {plans.map((plan, index) => {
          const isHighlighted = plan.name === "Premium";
          const isVip = plan.name === "Elite VIP";
          const price = billingPeriod === "monthly" ? plan.priceMonthly : plan.priceAnnually;

          return (
            <div
              key={plan.name}
              className={`rounded-3xl border p-6 sm:p-8 flex flex-col justify-between relative transition-all duration-300 ${plan.accent} ${
                isHighlighted
                  ? darkMode
                    ? "bg-gradient-to-b from-neutral-900 to-neutral-950 shadow-2xl shadow-amber-500/10"
                    : "bg-white shadow-2xl shadow-neutral-200"
                  : darkMode
                  ? "bg-neutral-900/40 hover:bg-neutral-900/60"
                  : "bg-neutral-50/60 hover:bg-neutral-50"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                  isHighlighted
                    ? "bg-amber-500 text-neutral-950 shadow-md"
                    : "bg-neutral-800 text-amber-400 border border-neutral-700"
                }`}>
                  {plan.badge}
                </div>
              )}

              {/* Header */}
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-bold">
                  {plan.name} Tier
                </span>
                <h3 className={`font-sans font-extrabold text-2xl mt-1 ${darkMode ? "text-white" : "text-neutral-900"}`}>
                  {plan.name}
                </h3>
                <p className={`font-sans text-xs mt-2 leading-relaxed ${darkMode ? "text-neutral-400" : "text-neutral-600"}`}>
                  {plan.desc}
                </p>

                {/* Price */}
                <div className="mt-6 flex items-baseline">
                  <span className={`font-sans font-extrabold text-5xl tracking-tight ${darkMode ? "text-white" : "text-neutral-900"}`}>
                    ${price}
                  </span>
                  <span className="text-neutral-500 font-medium text-sm ml-1">/month</span>
                </div>
                {billingPeriod === "annually" && (
                  <p className="text-[10px] text-amber-500 font-mono mt-1 font-bold">
                    Billed annually (${price * 12}/yr)
                  </p>
                )}

                {/* Features divider */}
                <div className="h-[1px] bg-neutral-800/15 dark:bg-neutral-800/60 my-6" />

                {/* Features list */}
                <ul className="space-y-3">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2.5">
                      <div className="p-0.5 rounded-full bg-emerald-500/10 text-emerald-500 shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className={`font-sans text-xs font-medium ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                  {plan.notIncluded.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2.5 opacity-40">
                      <div className="p-0.5 rounded-full bg-neutral-500/10 text-neutral-400 shrink-0 mt-0.5">
                        <X className="h-3.5 w-3.5" />
                      </div>
                      <span className={`font-sans text-xs ${darkMode ? "text-neutral-500" : "text-neutral-500"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Join CTA */}
              <div className="mt-8">
                <button
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-3.5 rounded-2xl font-bold text-sm tracking-wide transition-all duration-200 cursor-pointer ${
                    isHighlighted
                      ? "bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 shadow-md shadow-amber-500/15 hover:shadow-lg hover:shadow-amber-500/35 hover:scale-[1.02]"
                      : isVip
                      ? darkMode
                        ? "bg-neutral-950 border border-amber-500/30 hover:border-amber-500 hover:bg-neutral-900 text-white"
                        : "bg-white border border-neutral-300 hover:border-neutral-500 hover:bg-neutral-50 text-neutral-900"
                      : darkMode
                      ? "bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700"
                      : "bg-neutral-200 hover:bg-neutral-300 text-neutral-800 hover:text-neutral-950"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison Grid Title */}
      <div className="text-center mb-8">
        <h4 className={`font-sans font-extrabold text-lg flex items-center justify-center gap-2 ${darkMode ? "text-white" : "text-neutral-900"}`}>
          <Award className="h-5 w-5 text-amber-500" />
          Side-By-Side Feature Comparison
        </h4>
        <p className="font-sans text-xs text-neutral-400 mt-1">
          Detailed comparison of Starter, Premium, and Elite VIP tiers
        </p>
      </div>

      {/* Comparative Grid Table */}
      <div className={`border rounded-2xl overflow-hidden transition-colors ${
        darkMode ? "border-neutral-800 bg-neutral-950/40" : "border-neutral-200 bg-white"
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className={`border-b text-xs uppercase tracking-wider font-bold ${
                darkMode ? "border-neutral-800/80 bg-neutral-900/30" : "border-neutral-200/80 bg-neutral-50"
              }`}>
                <th className={`p-4 font-sans ${darkMode ? "text-neutral-300" : "text-neutral-700"}`}>Feature Checklist</th>
                <th className="p-4 font-sans text-neutral-500">Starter</th>
                <th className="p-4 font-sans text-amber-500 font-bold">Premium</th>
                <th className="p-4 font-sans text-amber-600 font-bold">Elite VIP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/10 dark:divide-neutral-800/50">
              {comparisonData.map((row, rIndex) => (
                <tr key={rIndex} className={`hover:bg-neutral-50/50 dark:hover:bg-neutral-900/10 transition-colors`}>
                  <td className={`p-4 text-xs font-semibold ${darkMode ? "text-neutral-200" : "text-neutral-800"}`}>
                    {row.feature}
                  </td>
                  <td className="p-4 text-xs text-neutral-400">
                    {row.starter}
                  </td>
                  <td className="p-4 text-xs text-neutral-400 font-medium">
                    {row.premium}
                  </td>
                  <td className="p-4 text-xs text-neutral-400 font-semibold">
                    {row.vip}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
