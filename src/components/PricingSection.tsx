import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "R499",
    period: "/mo",
    description: "Perfect for beginners exploring dropshipping.",
    features: [
      "AI Success Probability (5 scans/day)",
      "Viral Sentiment Dashboard",
      "Basic Supplier Ratings",
      "Community Access",
    ],
    highlight: false,
  },
  {
    name: "Pro",
    price: "R999",
    period: "/mo",
    description: "For serious dropshippers scaling their stores.",
    features: [
      "Unlimited AI Scans",
      "Competitor Creative Intelligence",
      "Advanced Supplier Reliability Index",
      "CRO Auditor (10 audits/mo)",
      "Priority Support",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "R2,499",
    period: "/mo",
    description: "Full-suite intelligence for agencies & power sellers.",
    features: [
      "Everything in Pro",
      "Unlimited CRO Audits",
      "White-label Reports",
      "Dedicated Account Manager",
      "API Access",
      "Custom Integrations",
    ],
    highlight: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary tracking-wide uppercase">Pricing</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Plans That <span className="gradient-text">Scale</span> With You
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Start free during early access. Lock in founder pricing before public launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              viewport={{ once: true }}
              className={`rounded-2xl p-8 flex flex-col ${
                plan.highlight
                  ? "gradient-bg text-primary-foreground shadow-2xl scale-[1.03] relative"
                  : "glass"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background text-foreground text-xs font-semibold px-4 py-1 rounded-full shadow">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {plan.name}
              </h3>
              <div className="mt-4 mb-2">
                <span className="text-4xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {plan.price}
                </span>
                <span className="text-sm opacity-70">{plan.period}</span>
              </div>
              <p className={`text-sm mb-6 ${plan.highlight ? "opacity-80" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className={`rounded-full w-full ${
                  plan.highlight
                    ? "bg-background text-foreground hover:bg-muted"
                    : "gradient-bg text-primary-foreground hover:opacity-90"
                }`}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
