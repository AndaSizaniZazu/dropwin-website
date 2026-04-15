import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

const CTASection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("You're on the waitlist! We'll be in touch soon.");
      setEmail("");
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-background" />
      <motion.div
        className="max-w-2xl mx-auto relative z-10 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Ready to <span className="gradient-text">Transform</span> Your Dropshipping?
        </h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Join the waitlist for early access and lock in exclusive founder pricing.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded-full h-12 px-5 bg-card border-border"
          />
          <Button type="submit" className="gradient-bg text-primary-foreground rounded-full h-12 px-6 gap-2 hover:opacity-90 shrink-0">
            Join Waitlist <ArrowRight size={16} />
          </Button>
        </form>

        <p className="text-sm text-muted-foreground">
          Investor? <a href="mailto:invest@dropwin.co.za" className="gradient-text font-medium hover:underline">Get in touch →</a>
        </p>
      </motion.div>
    </section>
  );
};

export default CTASection;
