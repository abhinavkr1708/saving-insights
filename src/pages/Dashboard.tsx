import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Sparkles, Target, Lock } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { data, isPremium } = useOnboarding();

  const totalIncome = data.monthlyIncome + data.sideIncome;
  const totalEssentials = Object.values(data.essentials).reduce((a, b) => a + b, 0);
  const totalLifestyle = Object.values(data.lifestyle).reduce((a, b) => a + b, 0);
  const totalSpend = totalEssentials + totalLifestyle;
  const leftover = totalIncome - totalSpend;

  const features = [
    {
      title: "AI Insights",
      description: "Get personalized saving recommendations",
      icon: <Sparkles className="w-6 h-6" />,
      route: "/ai-insights",
      premium: true,
    },
    {
      title: "Lifestyle Analysis",
      description: "See what you can afford based on your lifestyle",
      icon: <TrendingUp className="w-6 h-6" />,
      route: "/lifestyle",
      premium: false,
    },
    {
      title: "Progress Tracking",
      description: "Build your saving habits and track progress",
      icon: <Target className="w-6 h-6" />,
      route: "/progress",
      premium: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background p-4 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto space-y-6 pt-6"
      >
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Your Money Dashboard</h1>
          <p className="text-muted-foreground">Here's your financial overview</p>
        </div>

        <Card className="p-6 gradient-card border-2 border-primary/10">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Income</p>
              <p className="text-2xl font-bold text-primary">₹{totalIncome.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Spend</p>
              <p className="text-2xl font-bold text-foreground">₹{totalSpend.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Essentials</p>
              <p className="text-xl font-semibold text-foreground">₹{totalEssentials.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Lifestyle</p>
              <p className="text-xl font-semibold text-foreground">₹{totalLifestyle.toLocaleString()}</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">Available to Save</p>
            <p className="text-3xl font-bold text-gradient mt-1">₹{leftover.toLocaleString()}</p>
          </div>
        </Card>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Explore Features</h2>
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className="p-5 hover:border-primary/30 transition-all cursor-pointer group relative overflow-hidden"
                onClick={() => {
                  if (feature.premium && !isPremium) {
                    navigate("/premium");
                  } else {
                    navigate(feature.route);
                  }
                }}
              >
                {feature.premium && !isPremium && (
                  <div className="absolute top-3 right-3">
                    <div className="bg-gradient-primary px-3 py-1 rounded-full flex items-center gap-1">
                      <Lock className="w-3 h-3 text-primary-foreground" />
                      <span className="text-xs font-semibold text-primary-foreground">Premium</span>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <div className="text-primary">{feature.icon}</div>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground text-lg">{feature.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {!isPremium && (
          <Card className="p-6 gradient-primary text-center">
            <Sparkles className="w-12 h-12 text-primary-foreground mx-auto mb-3" />
            <h3 className="text-xl font-bold text-primary-foreground mb-2">
              Unlock AI Insights
            </h3>
            <p className="text-primary-foreground/90 mb-4">
              Get personalized saving recommendations powered by AI
            </p>
            <Button
              onClick={() => navigate("/premium")}
              variant="secondary"
              size="lg"
              className="w-full"
            >
              Upgrade to Premium
            </Button>
          </Card>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
