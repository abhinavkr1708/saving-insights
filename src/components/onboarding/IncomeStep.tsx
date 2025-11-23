import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OnboardingData } from "@/contexts/OnboardingContext";
import { ArrowLeft, ArrowRight, DollarSign } from "lucide-react";
import { useState } from "react";

interface IncomeStepProps {
  data: OnboardingData;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const IncomeStep = ({ data, updateData, onNext, onBack }: IncomeStepProps) => {
  const [monthlyIncome, setMonthlyIncome] = useState(data.monthlyIncome || "");
  const [sideIncome, setSideIncome] = useState(data.sideIncome || "");

  const totalIncome = (Number(monthlyIncome) || 0) + (Number(sideIncome) || 0);

  const handleNext = () => {
    updateData({
      monthlyIncome: Number(monthlyIncome) || 0,
      sideIncome: Number(sideIncome) || 0,
    });
    onNext();
  };

  const isValid = Number(monthlyIncome) > 0;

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
            <DollarSign className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Step 1 of 7</p>
            <h2 className="text-2xl font-bold text-foreground">Your Income</h2>
          </div>
        </div>
        <p className="text-muted-foreground">Let's start with how much money comes in each month</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label htmlFor="monthlyIncome" className="text-base font-semibold">
            Monthly take-home income *
          </Label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">₹</span>
            <Input
              id="monthlyIncome"
              type="number"
              placeholder="45000"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(e.target.value)}
              className="pl-8 h-14 text-lg rounded-xl border-2 focus:border-primary transition-colors"
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="sideIncome" className="text-base font-semibold">
            Side income (optional)
          </Label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">₹</span>
            <Input
              id="sideIncome"
              type="number"
              placeholder="0"
              value={sideIncome}
              onChange={(e) => setSideIncome(e.target.value)}
              className="pl-8 h-14 text-lg rounded-xl border-2 focus:border-primary transition-colors"
            />
          </div>
        </div>

        {totalIncome > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-card p-5 rounded-2xl border-2 border-primary/20 shadow-sm"
          >
            <p className="text-sm text-muted-foreground mb-1">Total Monthly Income</p>
            <p className="text-3xl font-bold text-primary">₹{totalIncome.toLocaleString('en-IN')}</p>
          </motion.div>
        )}
      </div>

      <div className="flex gap-3 pt-4">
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
          disabled={!isValid}
          size="lg"
          className="flex-1 gradient-primary text-primary-foreground font-semibold text-lg h-14 rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-50"
        >
          Continue
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
};
