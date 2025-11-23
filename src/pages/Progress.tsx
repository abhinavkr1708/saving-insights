import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Target, TrendingUp, Calendar, Flame } from "lucide-react";
import { useState, useEffect } from "react";

const Progress = () => {
  const navigate = useNavigate();
  const [streak, setStreak] = useState(0);
  const [daysActive, setDaysActive] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [checkIns, setCheckIns] = useState<string[]>([]);

  useEffect(() => {
    // Load from localStorage
    const savedStreak = localStorage.getItem("savingStreak");
    const savedDays = localStorage.getItem("activeDays");
    const savedLongest = localStorage.getItem("longestStreak");
    const savedCheckIns = localStorage.getItem("checkIns");

    if (savedStreak) setStreak(parseInt(savedStreak));
    if (savedDays) setDaysActive(parseInt(savedDays));
    if (savedLongest) setLongestStreak(parseInt(savedLongest));
    if (savedCheckIns) setCheckIns(JSON.parse(savedCheckIns));
  }, []);

  const handleCheckIn = () => {
    const today = new Date().toDateString();
    
    if (!checkIns.includes(today)) {
      const newCheckIns = [...checkIns, today];
      const newStreak = streak + 1;
      const newDaysActive = daysActive + 1;
      const newLongest = Math.max(longestStreak, newStreak);

      setCheckIns(newCheckIns);
      setStreak(newStreak);
      setDaysActive(newDaysActive);
      setLongestStreak(newLongest);

      localStorage.setItem("checkIns", JSON.stringify(newCheckIns));
      localStorage.setItem("savingStreak", newStreak.toString());
      localStorage.setItem("activeDays", newDaysActive.toString());
      localStorage.setItem("longestStreak", newLongest.toString());
    }
  };

  const isCheckedInToday = checkIns.includes(new Date().toDateString());

  const milestones = [
    { days: 7, label: "Week Warrior", achieved: daysActive >= 7 },
    { days: 14, label: "Two Week Champion", achieved: daysActive >= 14 },
    { days: 30, label: "Monthly Master", achieved: daysActive >= 30 },
    { days: 60, label: "Saving Superstar", achieved: daysActive >= 60 },
    { days: 90, label: "Financial Guru", achieved: daysActive >= 90 },
  ];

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
          <h1 className="text-4xl font-bold text-foreground">Progress Tracker</h1>
          <p className="text-muted-foreground">Build your saving habits day by day</p>
        </div>

        <Card className="p-6 gradient-card border-2 border-primary/10">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto shadow-lg shadow-primary/30 animate-pulse-glow">
              <Flame className="w-10 h-10 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Current Streak</p>
              <p className="text-5xl font-bold text-gradient">{streak}</p>
              <p className="text-sm text-muted-foreground">days in a row</p>
            </div>
            {!isCheckedInToday && (
              <Button
                onClick={handleCheckIn}
                size="lg"
                className="w-full gradient-primary text-primary-foreground"
              >
                Check In Today
              </Button>
            )}
            {isCheckedInToday && (
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                <p className="text-green-600 dark:text-green-400 font-semibold">
                  ✓ Checked in today! Great job!
                </p>
              </div>
            )}
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-primary" />
              <p className="text-sm text-muted-foreground">Active Days</p>
            </div>
            <p className="text-3xl font-bold text-foreground">{daysActive}</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <p className="text-sm text-muted-foreground">Longest Streak</p>
            </div>
            <p className="text-3xl font-bold text-foreground">{longestStreak}</p>
          </Card>
        </div>

        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Milestones</h2>
          </div>
          
          <div className="space-y-3">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-xl border ${
                  milestone.achieved
                    ? "bg-gradient-primary border-primary/30"
                    : "bg-gradient-subtle border-border"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className={`font-semibold ${
                        milestone.achieved ? "text-primary-foreground" : "text-foreground"
                      }`}
                    >
                      {milestone.label}
                    </p>
                    <p
                      className={`text-sm ${
                        milestone.achieved
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground"
                      }`}
                    >
                      {milestone.days} days
                    </p>
                  </div>
                  <div
                    className={`text-2xl ${
                      milestone.achieved ? "opacity-100" : "opacity-30"
                    }`}
                  >
                    {milestone.achieved ? "🏆" : "🔒"}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-primary">
          <h3 className="text-lg font-bold text-primary-foreground mb-2">
            💪 Keep Going!
          </h3>
          <p className="text-primary-foreground/90 text-sm">
            Every check-in builds your saving habit. Research shows it takes 21 days to form a habit, 
            and you're {Math.min(daysActive, 21)}/21 of the way there!
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default Progress;
