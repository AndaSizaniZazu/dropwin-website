import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Floating gradient orbs */}
      <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-pulse" />
      <div className="absolute bottom-20 -right-32 w-80 h-80 rounded-full bg-secondary/20 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wide gradient-bg text-primary-foreground mb-8">
            AI-POWERED DROPSHIPPING INTELLIGENCE
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Dropshipping{" "}
          <span className="gradient-text">Strategic</span>
          <br />
          Intelligence
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Predict winning products, spy on competitors, and optimize conversions — all powered by AI. The unfair advantage every dropshipper needs.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <Button size="lg" className="gradient-bg text-primary-foreground hover:opacity-90 rounded-full px-8 text-base h-12 gap-2">
            Join the Waitlist <ArrowRight size={18} />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 text-base h-12 border-border hover:bg-muted">
            View for Investors
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
