import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, Utensils, Car, ShoppingBag, Tv } from "lucide-react";

const Lifestyle = () => {
  const navigate = useNavigate();
  const { data } = useOnboarding();

  const totalIncome = data.monthlyIncome + data.sideIncome;
  const totalEssentials = Object.values(data.essentials).reduce((a, b) => a + b, 0);
  const totalLifestyle = Object.values(data.lifestyle).reduce((a, b) => a + b, 0);
  const leftover = totalIncome - totalEssentials - totalLifestyle;

  const categories = [
    {
      name: "Essentials",
      icon: <Home className="w-6 h-6" />,
      items: [
        { label: "Rent/EMI", value: data.essentials.rent },
        { label: "Loans", value: data.essentials.loans },
        { label: "Bills", value: data.essentials.bills },
        { label: "Groceries", value: data.essentials.groceries },
        { label: "School Fees", value: data.essentials.schoolFees },
        { label: "Transport", value: data.essentials.transport },
        { label: "Insurance", value: data.essentials.insurance },
        { label: "Other", value: data.essentials.other },
      ],
      total: totalEssentials,
      percentage: (totalEssentials / totalIncome) * 100,
    },
    {
      name: "Food & Delivery",
      icon: <Utensils className="w-6 h-6" />,
      total: data.lifestyle.eatingOut,
      percentage: (data.lifestyle.eatingOut / totalIncome) * 100,
    },
    {
      name: "Rides & Travel",
      icon: <Car className="w-6 h-6" />,
      total: data.lifestyle.rides,
      percentage: (data.lifestyle.rides / totalIncome) * 100,
    },
    {
      name: "Shopping",
      icon: <ShoppingBag className="w-6 h-6" />,
      total: data.lifestyle.shopping,
      percentage: (data.lifestyle.shopping / totalIncome) * 100,
    },
    {
      name: "Subscriptions",
      icon: <Tv className="w-6 h-6" />,
      total: data.lifestyle.subscriptions,
      percentage: (data.lifestyle.subscriptions / totalIncome) * 100,
    },
  ];

  const affordabilityStatus = () => {
    const ratio = leftover / totalIncome;
    if (ratio > 0.2) return { text: "Comfortable", color: "text-green-500" };
    if (ratio > 0.1) return { text: "Moderate", color: "text-yellow-500" };
    return { text: "Tight", color: "text-red-500" };
  };

  const status = affordabilityStatus();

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
          <h1 className="text-4xl font-bold text-foreground">Lifestyle Analysis</h1>
          <p className="text-muted-foreground">What you can afford based on your lifestyle</p>
        </div>

        <Card className="p-6 gradient-card border-2 border-primary/10">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">Affordability Status</p>
            <p className={`text-3xl font-bold ${status.color}`}>{status.text}</p>
            <p className="text-sm text-muted-foreground">
              You have ₹{leftover.toLocaleString()} ({((leftover / totalIncome) * 100).toFixed(1)}%) left after all expenses
            </p>
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-foreground">Monthly Breakdown</h2>
          
          <div className="space-y-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between p-4 bg-gradient-subtle rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <div className="text-primary">{category.icon}</div>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{category.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {category.percentage.toFixed(1)}% of income
                      </p>
                    </div>
                  </div>
                  <p className="text-xl font-bold text-foreground">
                    ₹{category.total.toLocaleString()}
                  </p>
                </div>

                {category.items && (
                  <div className="ml-14 space-y-2">
                    {category.items
                      .filter((item) => item.value > 0)
                      .map((item) => (
                        <div
                          key={item.label}
                          className="flex justify-between text-sm p-2 rounded-lg hover:bg-muted/50"
                        >
                          <span className="text-muted-foreground">{item.label}</span>
                          <span className="text-foreground font-medium">
                            ₹{item.value.toLocaleString()}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-primary">
          <h3 className="text-lg font-bold text-primary-foreground mb-2">
            💰 Financial Health Tip
          </h3>
          <p className="text-primary-foreground/90 text-sm">
            {leftover > totalIncome * 0.2
              ? "Great job! You have healthy financial cushion. Consider increasing your savings or investments."
              : leftover > totalIncome * 0.1
              ? "You're doing well, but there's room to optimize. Look for small cuts in flexible spending."
              : "Your budget is tight. Focus on reducing non-essential expenses and building an emergency buffer."}
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default Lifestyle;
