import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OnboardingData } from "@/contexts/OnboardingContext";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";
import { useState } from "react";

interface EssentialsStepProps {
  data: OnboardingData;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const EssentialsStep = ({ data, updateData, onNext, onBack }: EssentialsStepProps) => {
  const [essentials, setEssentials] = useState(data.essentials);

  const totalEssentials = Object.values(essentials).reduce((sum, val) => sum + (Number(val) || 0), 0);
  const totalIncome = data.monthlyIncome + data.sideIncome;
  const leftAfterEssentials = totalIncome - totalEssentials;

  const updateField = (field: keyof typeof essentials, value: string) => {
    setEssentials((prev) => ({ ...prev, [field]: Number(value) || 0 }));
  };

  const handleNext = () => {
    updateData({ essentials });
    onNext();
  };

  const fields = [
    { key: "rent" as const, label: "Rent / EMI", placeholder: "18000" },
    { key: "loans" as const, label: "Loans", placeholder: "0" },
    { key: "bills" as const, label: "Bills & Utilities", placeholder: "3500" },
    { key: "groceries" as const, label: "Groceries", placeholder: "6000" },
    { key: "schoolFees" as const, label: "School Fees", placeholder: "0" },
    { key: "transport" as const, label: "Work Transport", placeholder: "2000" },
    { key: "insurance" as const, label: "Insurance", placeholder: "1500" },
    { key: "other" as const, label: "Other Must-Pay", placeholder: "0" },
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
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Home className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Step 2 of 7</p>
            <h2 className="text-2xl font-bold text-foreground">Essential Expenses</h2>
          </div>
        </div>
        <p className="text-muted-foreground">What are your must-pay monthly expenses?</p>
      </div>

      <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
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
                value={essentials[field.key] || ""}
                onChange={(e) => updateField(field.key, e.target.value)}
                className="pl-7 h-12 rounded-xl border-2 focus:border-primary transition-colors"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {totalEssentials > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-3"
        >
          <div className="bg-gradient-card p-5 rounded-2xl border-2 border-primary/20 shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Total Essentials</p>
            <p className="text-2xl font-bold text-foreground">₹{totalEssentials.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-success/10 p-5 rounded-2xl border-2 border-success/20">
            <p className="text-sm text-muted-foreground mb-1">Money Left After Essentials</p>
            <p className="text-2xl font-bold text-success">₹{leftAfterEssentials.toLocaleString('en-IN')}</p>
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
          className="flex-1 gradient-primary text-primary-foreground font-semibold text-lg h-14 rounded-xl shadow-md hover:shadow-lg transition-all"
        >
          Continue
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
};
