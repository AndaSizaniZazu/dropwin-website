import { motion } from "framer-motion";

const stats = [
  { value: "$1.2T+", label: "Global Dropshipping Market by 2030" },
  { value: "22%", label: "Compound Annual Growth Rate" },
  { value: "12,000", label: "Projected Subscribers by Year 3" },
  { value: "R5M", label: "Seed Funding Target (ZAR)" },
];

const projections = [
  { year: "Year 1", arr: "R3.6M", subscribers: "3,000", highlight: false },
  { year: "Year 2", arr: "R10.8M", subscribers: "7,500", highlight: true },
  { year: "Year 3", arr: "R21.6M", subscribers: "12,000", highlight: false },
];

const MarketSection = () => {
  return (
    <section id="market" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary tracking-wide uppercase">Market Opportunity</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            A <span className="gradient-text">Trillion-Dollar</span> Opportunity
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            The dropshipping industry is booming — and DropWin DSI is positioned to capture the intelligence layer.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {s.value}
              </div>
              <p className="text-muted-foreground text-sm">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl font-semibold text-center mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Revenue Projections
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {projections.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className={`rounded-2xl p-6 text-center ${p.highlight ? "gradient-bg text-primary-foreground shadow-lg scale-105" : "glass"}`}
              >
                <div className="text-sm font-medium opacity-80 mb-1">{p.year}</div>
                <div className="text-2xl font-bold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{p.arr}</div>
                <div className="text-xs opacity-70">{p.subscribers} subscribers</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketSection;
