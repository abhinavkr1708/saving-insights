import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OnboardingData } from "@/contexts/OnboardingContext";
import { ArrowLeft, ArrowRight, Coffee } from "lucide-react";
import { useState } from "react";

interface LifestyleStepProps {
  data: OnboardingData;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const LifestyleStep = ({ data, updateData, onNext, onBack }: LifestyleStepProps) => {
  const [lifestyle, setLifestyle] = useState(data.lifestyle);

  const totalLifestyle = Object.values(lifestyle).reduce((sum, val) => sum + (Number(val) || 0), 0);
  const totalIncome = data.monthlyIncome + data.sideIncome;
  const totalEssentials = Object.values(data.essentials).reduce((sum, val) => sum + val, 0);
  const leftAfterEssentials = totalIncome - totalEssentials;
  const typicalLeftover = leftAfterEssentials - totalLifestyle;

  const updateField = (field: keyof typeof lifestyle, value: string) => {
    setLifestyle((prev) => ({ ...prev, [field]: Number(value) || 0 }));
  };

  const handleNext = () => {
    updateData({ lifestyle });
    onNext();
  };

  const fields = [
    { key: "eatingOut" as const, label: "Eating Out & Delivery", placeholder: "3200" },
    { key: "rides" as const, label: "Rides & Cabs", placeholder: "1600" },
    { key: "shopping" as const, label: "Shopping & Fun", placeholder: "2700" },
    { key: "subscriptions" as const, label: "Subscriptions (OTT, Gym)", placeholder: "800" },
    { key: "other" as const, label: "Other Flexible Spends", placeholder: "0" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <Coffee className="w-6 h-6 text-accent" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Step 3 of 7</p>
            <h2 className="text-2xl font-bold text-foreground">Lifestyle Expenses</h2>
          </div>
        </div>
        <p className="text-muted-foreground">Rough monthly spends on flexible items</p>
      </div>

      <div className="space-y-4 max-h-[45vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
        {fields.map((field, index) => (
          <motion.div
            key={field.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="space-y-2"
          >
            <Label htmlFor={field.key} className="text-sm font-medium">
              {field.label}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
              <Input
                id={field.key}
                type="number"
                placeholder={field.placeholder}
                value={lifestyle[field.key] || ""}
                onChange={(e) => updateField(field.key, e.target.value)}
                className="pl-7 h-12 rounded-xl border-2 focus:border-accent transition-colors"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {totalLifestyle > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-3"
        >
          <div className="bg-gradient-card p-5 rounded-2xl border-2 border-accent/20 shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Total Flexible Spends</p>
            <p className="text-2xl font-bold text-accent">₹{totalLifestyle.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-primary/10 p-5 rounded-2xl border-2 border-primary/20">
            <p className="text-sm text-muted-foreground mb-1">Typical Leftover / Floating Money</p>
            <p className="text-2xl font-bold text-primary">₹{typicalLeftover.toLocaleString('en-IN')}</p>
          </div>
        </motion.div>
      )}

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
          onClick={handleNext}
          size="lg"
          className="flex-1 gradient-accent text-accent-foreground font-semibold text-lg h-14 rounded-xl shadow-md hover:shadow-lg transition-all"
        >
          Continue
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
};
