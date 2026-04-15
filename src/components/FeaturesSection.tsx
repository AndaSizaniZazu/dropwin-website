import { motion } from "framer-motion";
import { Brain, TrendingUp, Eye, ShieldCheck, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Success Probability Engine",
    description: "Predict product success with a 1–100% score using 12+ weighted variables before you invest a single rand.",
  },
  {
    icon: TrendingUp,
    title: "Viral Sentiment & Social Listening",
    description: "Track trending products across TikTok, Instagram, and Pinterest in real-time with sentiment analysis.",
  },
  {
    icon: Eye,
    title: "Competitor Creative Intelligence",
    description: "Spy on winning ads, hooks, thumbnails, and landing pages. Know exactly what's converting right now.",
  },
  {
    icon: ShieldCheck,
    title: "Supplier Reliability Index",
    description: "Real shipping data, dispute rates, and alert scores — so you never get burned by an unreliable supplier.",
  },
  {
    icon: BarChart3,
    title: "CRO Auditor",
    description: "Automated store audit that scans your product pages and checkout flow to maximize conversion rate.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary tracking-wide uppercase">Core Modules</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Five Pillars of <span className="gradient-text">Intelligence</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Everything you need to dominate the dropshipping landscape — powered by AI and real-time data.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={item}
              className={`glass rounded-2xl p-8 hover:shadow-xl transition-shadow group ${i >= 3 ? "lg:col-span-1 md:col-span-1" : ""}`}
            >
              <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-5">
                <f.icon className="text-primary-foreground" size={22} />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {f.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
