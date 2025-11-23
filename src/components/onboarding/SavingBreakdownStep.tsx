import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { OnboardingData } from "@/contexts/OnboardingContext";
import { ArrowLeft, ArrowRight, PieChart } from "lucide-react";

interface SavingBreakdownStepProps {
  data: OnboardingData;
  onNext: () => void;
  onBack: () => void;
}

export const SavingBreakdownStep = ({ data, onNext, onBack }: SavingBreakdownStepProps) => {
  const totalLifestyle = Object.values(data.lifestyle).reduce((sum, val) => sum + val, 0);

  const breakdown = [
    {
      category: "Food & Delivery",
      current: data.lifestyle.eatingOut,
      saving: Math.round(data.lifestyle.eatingOut * 0.12),
      color: "bg-accent",
      icon: "🍔",
    },
    {
      category: "Rides & Travel",
      current: data.lifestyle.rides,
      saving: Math.round(data.lifestyle.rides * 0.15),
      color: "bg-warning",
      icon: "🚗",
    },
    {
      category: "Shopping & Fun",
      current: data.lifestyle.shopping,
      saving: Math.round(data.lifestyle.shopping * 0.18),
      color: "bg-primary",
      icon: "🛍️",
    },
    {
      category: "Subscriptions",
      current: data.lifestyle.subscriptions,
      saving: Math.round(data.lifestyle.subscriptions * 0.25),
      color: "bg-success",
      icon: "📺",
    },
  ];

  const totalFromChanges = breakdown.reduce((sum, item) => sum + item.saving, 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <PieChart className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Step 6 of 7</p>
            <h2 className="text-2xl font-bold text-foreground">Where It Comes From</h2>
          </div>
        </div>
        <p className="text-muted-foreground">Small changes across categories add up to big savings</p>
      </div>

      <div className="space-y-4">
        {breakdown.map((item, index) => (
          <motion.div
            key={item.category}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gradient-card p-5 rounded-2xl border-2 border-border shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="font-semibold text-foreground">{item.category}</p>
                  <p className="text-sm text-muted-foreground">
                    Current: ₹{item.current.toLocaleString('en-IN')}/mo
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Potential Saving</p>
                <p className={`text-xl font-bold ${item.color.replace('bg-', 'text-')}`}>
                  ~₹{item.saving.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
            <div className="w-full bg-secondary/50 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.saving / item.current) * 100}%` }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                className={`h-2 rounded-full ${item.color}`}
              />
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-primary/10 border-2 border-primary/30 p-6 rounded-2xl mt-6"
        >
          <p className="text-sm text-muted-foreground mb-2">Total from Small Changes</p>
          <p className="text-3xl font-bold text-primary">
            ₹{totalFromChanges.toLocaleString('en-IN')}/month
          </p>
          <p className="text-sm text-muted-foreground mt-3">
            Plus what naturally stays in your account = Your saving goal! 🎯
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-accent/10 border-2 border-accent/20 rounded-2xl p-4"
        >
          <p className="text-sm text-foreground/90">
            <span className="font-semibold">✨ Remember:</span> These are gentle suggestions, not strict rules. Small shifts in behavior can lead to meaningful savings without sacrificing what matters.
          </p>
        </motion.div>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={onBack}
          variant="outline"
          size="lg"
          className="rounded-xl h-14 border-2"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <Button
          onClick={onNext}
          size="lg"
          className="flex-1 gradient-primary text-primary-foreground font-semibold text-lg h-14 rounded-xl shadow-md hover:shadow-lg transition-all"
        >
          Almost Done
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
};
