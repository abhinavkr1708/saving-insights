import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Sparkles, TrendingUp, PiggyBank, Target } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Smart AI Insights",
      description: "Get personalized saving recommendations based on your actual spending patterns",
    },
    {
      icon: <PiggyBank className="w-6 h-6" />,
      title: "Safe & Realistic",
      description: "Save without stress—we calculate what you can afford based on your lifestyle",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Build Habits",
      description: "Track your progress and build lasting money management habits",
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex justify-center"
            >
              <div className="w-24 h-24 rounded-3xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/30 animate-pulse-glow">
                <Sparkles className="w-12 h-12 text-primary-foreground" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <h1 className="text-5xl font-bold text-foreground">
                Save Smarter,
                <span className="block text-gradient mt-2">Not Harder</span>
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Discover how much you can realistically save each month without sacrificing what matters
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
                  className="bg-gradient-card p-5 rounded-2xl border-2 border-primary/10 text-left hover:border-primary/30 transition-colors"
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="pt-4"
            >
              <Button
                onClick={() => navigate("/onboarding")}
                size="lg"
                className="w-full gradient-primary text-primary-foreground font-semibold text-lg h-14 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
              >
                Get Started Free
              </Button>
              <p className="text-sm text-muted-foreground mt-3">
                Takes less than 3 minutes • No credit card required
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Index;
