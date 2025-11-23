import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { OnboardingData } from "@/contexts/OnboardingContext";
import { ArrowLeft, ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";

interface SavingSuggestionStepProps {
  data: OnboardingData;
  onNext: () => void;
  onBack: () => void;
}

export const SavingSuggestionStep = ({ data, onNext, onBack }: SavingSuggestionStepProps) => {
  const totalIncome = data.monthlyIncome + data.sideIncome;
  const totalEssentials = Object.values(data.essentials).reduce((sum, val) => sum + val, 0);
  const totalLifestyle = Object.values(data.lifestyle).reduce((sum, val) => sum + val, 0);
  const leftover = totalIncome - totalEssentials - totalLifestyle;

  // Calculate AI suggestion based on comfort level
  const calculateSuggestion = () => {
    const baseAmount = Math.max(0, leftover * 0.6);
    const lifestyleReduction = totalLifestyle * 0.15;
    
    let multiplier = 1;
    if (data.comfort.savingStyle === "conservative") multiplier = 0.7;
    if (data.comfort.savingStyle === "aggressive") multiplier = 1.3;

    const suggestedAmount = (baseAmount + lifestyleReduction) * multiplier;
    const min = Math.floor(suggestedAmount * 0.8);
    const max = Math.ceil(suggestedAmount * 1.2);

    return { min, max, suggested: Math.round(suggestedAmount) };
  };

  const { min, max, suggested } = calculateSuggestion();
  const [selectedAmount, setSelectedAmount] = useState(suggested);

  useEffect(() => {
    setSelectedAmount(suggested);
  }, [suggested]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-8"
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/30">
            <Sparkles className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Step 5 of 7</p>
            <h2 className="text-2xl font-bold text-foreground">AI Saving Suggestion</h2>
          </div>
        </div>
        <p className="text-muted-foreground">Based on your numbers, here's what you can safely save</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-6"
      >
        <div className="bg-gradient-card p-8 rounded-3xl border-2 border-primary/30 shadow-xl shadow-primary/10">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <p className="text-sm font-semibold text-primary">Your Personalized Goal</p>
          </div>
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="space-y-2"
          >
            <p className="text-sm text-muted-foreground">You can safely save</p>
            <p className="text-5xl font-bold text-gradient">
              ₹{selectedAmount.toLocaleString('en-IN')}
            </p>
            <p className="text-sm text-muted-foreground">per month</p>
          </motion.div>

          <div className="mt-6 pt-6 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-2">Recommended Range</p>
            <p className="text-lg font-semibold text-foreground">
              ₹{min.toLocaleString('en-IN')} - ₹{max.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-medium text-foreground">Adjust your monthly saving target</p>
          <Slider
            value={[selectedAmount]}
            onValueChange={(value) => setSelectedAmount(value[0])}
            min={Math.max(0, min - 1000)}
            max={max + 2000}
            step={100}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>₹{Math.max(0, min - 1000).toLocaleString('en-IN')}</span>
            <span>₹{(max + 2000).toLocaleString('en-IN')}</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-accent/10 border-2 border-accent/20 rounded-2xl p-4"
        >
          <p className="text-sm text-foreground/90">
            <span className="font-semibold">💡 Pro Tip:</span> This calculation considers your comfort level, fixed expenses, and leaves room for flexibility. You're in control!
          </p>
        </motion.div>
      </motion.div>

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
          See Where It Comes From
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
};
