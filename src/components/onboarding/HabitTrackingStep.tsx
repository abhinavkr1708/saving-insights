import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { OnboardingData } from "@/contexts/OnboardingContext";
import { Target, CheckCircle2, TrendingUp, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HabitTrackingStepProps {
  data: OnboardingData;
}

export const HabitTrackingStep = ({ data }: HabitTrackingStepProps) => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Daily Check-ins",
      description: "Track the days you engage with your money insights",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Progress Streaks",
      description: "Build momentum with consecutive active days",
    },
    {
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: "Action Tracking",
      description: "Mark when you try or complete saving suggestions",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="flex justify-center"
      >
        <div className="w-24 h-24 rounded-3xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/30 animate-pulse-glow">
          <Target className="w-12 h-12 text-primary-foreground" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold text-foreground">
          You're All Set! 🎉
        </h1>
        
        <p className="text-lg text-muted-foreground leading-relaxed max-w-md mx-auto">
          Now let's build your saving habit. We'll help you track engagement and celebrate your progress.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="space-y-4"
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className="bg-gradient-card p-5 rounded-2xl border-2 border-primary/20 text-left"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="text-primary">{feature.icon}</div>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">{feature.title}</p>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="bg-accent/10 border-2 border-accent/20 rounded-2xl p-5"
      >
        <p className="text-sm text-foreground/90 font-medium">
          💪 Saving is not just about numbers—it's about showing up and building the habit of being mindful with money.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
        className="pt-4"
      >
        <Button
          onClick={() => navigate("/dashboard")}
          size="lg"
          className="w-full gradient-primary text-primary-foreground font-semibold text-lg h-14 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
        >
          Go to Dashboard
        </Button>
      </motion.div>
    </motion.div>
  );
};
