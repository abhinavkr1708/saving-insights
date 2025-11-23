import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { OnboardingData } from "@/contexts/OnboardingContext";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { useState } from "react";

interface ComfortStepProps {
  data: OnboardingData;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ComfortStep = ({ data, updateData, onNext, onBack }: ComfortStepProps) => {
  const [comfort, setComfort] = useState(data.comfort);

  const handleNext = () => {
    updateData({ comfort });
    onNext();
  };

  const feelingOptions = [
    { value: "relaxed", label: "Relaxed", description: "Money rarely feels tight" },
    { value: "sometimes-tight", label: "Sometimes Tight", description: "Some months are easier than others" },
    { value: "often-tight", label: "Often Tight", description: "Frequently watching every rupee" },
  ];

  const styleOptions = [
    { value: "conservative", label: "Conservative", description: "Prefer more safety, save steadily" },
    { value: "balanced", label: "Balanced", description: "Mix of saving and spending" },
    { value: "aggressive", label: "Aggressive", description: "Push harder to save more" },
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
            <Heart className="w-6 h-6 text-accent" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Step 4 of 7</p>
            <h2 className="text-2xl font-bold text-foreground">Your Comfort Zone</h2>
          </div>
        </div>
        <p className="text-muted-foreground">Help us understand your financial comfort level</p>
      </div>

      <div className="space-y-8">
        <div className="space-y-4">
          <Label className="text-base font-semibold">How does money usually feel?</Label>
          <RadioGroup
            value={comfort.moneyFeeling}
            onValueChange={(value) =>
              setComfort((prev) => ({ ...prev, moneyFeeling: value as any }))
            }
          >
            {feelingOptions.map((option) => (
              <motion.div
                key={option.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-border hover:border-primary transition-colors cursor-pointer bg-card">
                  <RadioGroupItem value={option.value} id={`feeling-${option.value}`} />
                  <Label
                    htmlFor={`feeling-${option.value}`}
                    className="flex-1 cursor-pointer"
                  >
                    <p className="font-semibold">{option.label}</p>
                    <p className="text-sm text-muted-foreground">{option.description}</p>
                  </Label>
                </div>
              </motion.div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-4">
          <Label className="text-base font-semibold">Saving style preference</Label>
          <RadioGroup
            value={comfort.savingStyle}
            onValueChange={(value) =>
              setComfort((prev) => ({ ...prev, savingStyle: value as any }))
            }
          >
            {styleOptions.map((option) => (
              <motion.div
                key={option.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-border hover:border-primary transition-colors cursor-pointer bg-card">
                  <RadioGroupItem value={option.value} id={`style-${option.value}`} />
                  <Label
                    htmlFor={`style-${option.value}`}
                    className="flex-1 cursor-pointer"
                  >
                    <p className="font-semibold">{option.label}</p>
                    <p className="text-sm text-muted-foreground">{option.description}</p>
                  </Label>
                </div>
              </motion.div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label htmlFor="buffer" className="text-base font-semibold">
            Minimum buffer you like to keep in account
          </Label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">₹</span>
            <Input
              id="buffer"
              type="number"
              placeholder="5000"
              value={comfort.minimumBuffer || ""}
              onChange={(e) =>
                setComfort((prev) => ({ ...prev, minimumBuffer: Number(e.target.value) || 0 }))
              }
              className="pl-8 h-14 text-lg rounded-xl border-2 focus:border-primary transition-colors"
            />
          </div>
        </div>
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
