"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "For solo podcasters just getting started with AI agents.",
    features: [
      "1 active agent",
      "500 RSS feeds scanned/month",
      "50 guest suggestions/month",
      "Basic relevance scoring",
      "Email outreach drafts",
      "7-day result history",
    ],
    cta: "Start Free Trial",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$149",
    period: "/month",
    description: "For serious podcasters who want the full autonomous pipeline.",
    features: [
      "5 active agents",
      "5,000 RSS feeds scanned/month",
      "Unlimited guest suggestions",
      "Advanced AI matching & scoring",
      "Personalized outreach drafts",
      "Real-time dashboard",
      "30-day result history",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Agency",
    price: "$399",
    period: "/month",
    description:
      "For podcast networks and agencies managing multiple shows.",
    features: [
      "Unlimited agents",
      "Unlimited RSS feeds",
      "Unlimited guest suggestions",
      "Custom matching criteria",
      "White-label outreach",
      "API access",
      "Multi-show dashboard",
      "90-day result history",
      "Dedicated account manager",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Simple, Transparent{" "}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            Start free for 14 days. No credit card required. Scale as your
            podcast grows.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.highlight
                  ? "bg-gradient-to-b from-purple-500/10 to-cyan-500/5 border border-purple-500/30 shadow-lg shadow-purple-500/10"
                  : "glass-card"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-purple-600 rounded-full text-white text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-white/30 text-sm">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-bold text-white">
                  {plan.price}
                </span>
                <span className="text-white/30">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-white/60 text-sm"
                  >
                    <svg
                      className="w-5 h-5 text-purple-400 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3.5 rounded-xl font-semibold transition-all ${
                  plan.highlight
                    ? "bg-purple-600 hover:bg-purple-500 text-white hover:shadow-lg hover:shadow-purple-500/25"
                    : "border border-white/10 hover:border-white/30 text-white/80 hover:bg-white/5"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-white/20 text-sm mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          All plans include SSL encryption, 99.9% uptime SLA, and GDPR
          compliance.
        </motion.p>
      </div>
    </section>
  );
}
