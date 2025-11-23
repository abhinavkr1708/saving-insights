import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface WelcomeStepProps {
  onNext: () => void;
}

export const WelcomeStep = ({ onNext }: WelcomeStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center space-y-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="flex justify-center"
      >
        <div className="w-24 h-24 rounded-3xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/30">
          <Sparkles className="w-12 h-12 text-primary-foreground" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold text-foreground">
          Welcome to Your
          <span className="block text-gradient mt-2">Saving Journey</span>
        </h1>
        
        <p className="text-lg text-muted-foreground leading-relaxed max-w-sm mx-auto">
          We'll help you figure out how much you can safely save each month using your own numbers
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-accent/10 border-2 border-accent/20 rounded-2xl p-4 mt-6"
        >
          <p className="text-sm text-foreground/80 font-medium">
            ✨ No auto-debits, just smart insights
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Button
          onClick={onNext}
          size="lg"
          className="w-full gradient-primary text-primary-foreground font-semibold text-lg h-14 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
        >
          Let's Get Started
        </Button>
      </motion.div>
    </motion.div>
  );
};
