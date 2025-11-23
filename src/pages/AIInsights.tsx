import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, TrendingUp, AlertCircle } from "lucide-react";
import { useEffect } from "react";

const AIInsights = () => {
  const navigate = useNavigate();
  const { data, isPremium } = useOnboarding();

  useEffect(() => {
    if (!isPremium) {
      navigate("/premium");
    }
  }, [isPremium, navigate]);

  const totalIncome = data.monthlyIncome + data.sideIncome;
  const totalEssentials = Object.values(data.essentials).reduce((a, b) => a + b, 0);
  const totalLifestyle = Object.values(data.lifestyle).reduce((a, b) => a + b, 0);
  const leftover = totalIncome - totalEssentials - totalLifestyle;

  // AI calculations based on comfort level
  const getSavingMultiplier = () => {
    if (data.comfort.savingStyle === "aggressive") return 0.7;
    if (data.comfort.savingStyle === "balanced") return 0.5;
    return 0.3;
  };

  const potentialSaving = Math.floor(leftover * getSavingMultiplier());
  const safeSavingMin = Math.floor(potentialSaving * 0.8);
  const safeSavingMax = Math.floor(potentialSaving * 1.2);

  const categoryBreakdown = [
    {
      category: "Food & Delivery",
      current: data.lifestyle.eatingOut,
      reduction: Math.floor(data.lifestyle.eatingOut * 0.15),
      tip: "Cook at home 2-3 times per week instead of ordering",
    },
    {
      category: "Rides & Travel",
      current: data.lifestyle.rides,
      reduction: Math.floor(data.lifestyle.rides * 0.2),
      tip: "Use public transport for 3-4 trips per month",
    },
    {
      category: "Shopping",
      current: data.lifestyle.shopping,
      reduction: Math.floor(data.lifestyle.shopping * 0.25),
      tip: "Delay one impulse purchase each month",
    },
    {
      category: "Subscriptions",
      current: data.lifestyle.subscriptions,
      reduction: Math.floor(data.lifestyle.subscriptions * 0.3),
      tip: "Cancel or downgrade one unused subscription",
    },
  ];

  if (!isPremium) return null;

  return (
    <div className="min-h-screen bg-background p-4 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto space-y-6 pt-6"
      >
        <Button
          variant="ghost"
          onClick={() => navigate("/dashboard")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto shadow-lg shadow-primary/30">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-foreground">AI Insights</h1>
          <p className="text-muted-foreground">Your personalized saving recommendations</p>
        </div>

        <Card className="p-6 gradient-card border-2 border-primary/20">
          <div className="text-center space-y-3">
            <p className="text-sm text-muted-foreground">You can safely save</p>
            <div className="text-5xl font-bold text-gradient">
              ₹{safeSavingMin.toLocaleString()} - ₹{safeSavingMax.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">per month</p>
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Where It Can Come From</h2>
          </div>
          
          <div className="space-y-4">
            {categoryBreakdown.map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-gradient-subtle rounded-xl border border-border"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-foreground">{item.category}</p>
                    <p className="text-sm text-muted-foreground">
                      Current: ₹{item.current.toLocaleString()}/month
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">
                      ~₹{item.reduction.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">potential saving</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 mt-3 p-3 bg-background/50 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{item.tip}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-gradient-primary">
          <h3 className="text-lg font-bold text-primary-foreground mb-2">
            💡 Your Saving Style: {data.comfort.savingStyle.charAt(0).toUpperCase() + data.comfort.savingStyle.slice(1)}
          </h3>
          <p className="text-primary-foreground/90 text-sm">
            {data.comfort.savingStyle === "aggressive"
              ? "You're comfortable with significant lifestyle adjustments to maximize savings."
              : data.comfort.savingStyle === "balanced"
              ? "You prefer a balanced approach between saving and enjoying life."
              : "You prioritize comfort and prefer gradual, sustainable changes."}
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default AIInsights;
