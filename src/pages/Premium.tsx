import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, Check, CreditCard } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Premium = () => {
  const navigate = useNavigate();
  const { isPremium, setPremium } = useOnboarding();
  const { toast } = useToast();
  const [processing, setProcessing] = useState(false);

  const handlePayment = () => {
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setPremium(true);
      setProcessing(false);
      toast({
        title: "Welcome to Premium! 🎉",
        description: "You now have access to AI Insights and all premium features.",
      });
      navigate("/ai-insights");
    }, 2000);
  };

  const features = [
    "AI-powered saving recommendations",
    "Personalized category breakdown",
    "Smart spending insights",
    "Advanced habit tracking",
    "Priority support",
    "Monthly progress reports",
  ];

  if (isPremium) {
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

          <Card className="p-8 text-center gradient-card border-2 border-primary/20">
            <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto shadow-lg shadow-primary/30 mb-4">
              <Sparkles className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              You're a Premium Member!
            </h1>
            <p className="text-muted-foreground mb-6">
              Enjoy all premium features and AI insights
            </p>
            <Button
              onClick={() => navigate("/ai-insights")}
              size="lg"
              className="gradient-primary text-primary-foreground"
            >
              View AI Insights
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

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
          <h1 className="text-4xl font-bold text-foreground">Upgrade to Premium</h1>
          <p className="text-muted-foreground">Unlock AI-powered saving insights</p>
        </div>

        <Card className="p-8 gradient-card border-2 border-primary/10">
          <div className="text-center space-y-4 mb-8">
            <p className="text-sm text-muted-foreground">Premium Plan</p>
            <div>
              <span className="text-5xl font-bold text-gradient">₹299</span>
              <span className="text-muted-foreground ml-2">/month</span>
            </div>
            <p className="text-sm text-primary font-medium">
              7-day free trial • Cancel anytime
            </p>
          </div>

          <div className="space-y-3 mb-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 p-3 bg-background/50 rounded-xl"
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <p className="text-foreground">{feature}</p>
              </motion.div>
            ))}
          </div>

          <Button
            onClick={handlePayment}
            disabled={processing}
            size="lg"
            className="w-full gradient-primary text-primary-foreground text-lg h-14"
          >
            {processing ? (
              <>Processing...</>
            ) : (
              <>
                <CreditCard className="w-5 h-5 mr-2" />
                Start Free Trial
              </>
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground mt-4">
            By subscribing, you agree to our Terms of Service and Privacy Policy.
            You won't be charged during the free trial period.
          </p>
        </Card>

        <Card className="p-6 border-primary/20">
          <h3 className="text-lg font-bold text-foreground mb-3">
            Why Premium?
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Our AI analyzes your spending patterns and creates personalized recommendations 
            that actually work for your lifestyle. Unlike generic budgeting apps, we understand 
            that every rupee matters and help you save without sacrificing what's important to you.
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default Premium;
