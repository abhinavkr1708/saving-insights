import React, { createContext, useContext, useState, ReactNode } from "react";

export interface OnboardingData {
  monthlyIncome: number;
  sideIncome: number;
  essentials: {
    rent: number;
    loans: number;
    bills: number;
    groceries: number;
    schoolFees: number;
    transport: number;
    insurance: number;
    other: number;
  };
  lifestyle: {
    eatingOut: number;
    rides: number;
    shopping: number;
    subscriptions: number;
    other: number;
  };
  comfort: {
    moneyFeeling: "relaxed" | "sometimes-tight" | "often-tight";
    savingStyle: "conservative" | "balanced" | "aggressive";
    minimumBuffer: number;
  };
}

interface OnboardingContextType {
  data: OnboardingData;
  updateData: (newData: Partial<OnboardingData>) => void;
  isPremium: boolean;
  setPremium: (value: boolean) => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const OnboardingProvider = ({ children }: { children: ReactNode }) => {
  const [isPremium, setIsPremium] = useState(false);
  const [data, setData] = useState<OnboardingData>({
    monthlyIncome: 0,
    sideIncome: 0,
    essentials: {
      rent: 0,
      loans: 0,
      bills: 0,
      groceries: 0,
      schoolFees: 0,
      transport: 0,
      insurance: 0,
      other: 0,
    },
    lifestyle: {
      eatingOut: 0,
      rides: 0,
      shopping: 0,
      subscriptions: 0,
      other: 0,
    },
    comfort: {
      moneyFeeling: "relaxed",
      savingStyle: "balanced",
      minimumBuffer: 0,
    },
  });

  const updateData = (newData: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  const setPremium = (value: boolean) => {
    setIsPremium(value);
  };

  return (
    <OnboardingContext.Provider value={{ data, updateData, isPremium, setPremium }}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return context;
};
