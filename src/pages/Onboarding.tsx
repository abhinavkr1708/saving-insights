import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { WelcomeStep } from "@/components/onboarding/WelcomeStep";
import { IncomeStep } from "@/components/onboarding/IncomeStep";
import { EssentialsStep } from "@/components/onboarding/EssentialsStep";
import { LifestyleStep } from "@/components/onboarding/LifestyleStep";
import { ComfortStep } from "@/components/onboarding/ComfortStep";
import { SavingSuggestionStep } from "@/components/onboarding/SavingSuggestionStep";
import { SavingBreakdownStep } from "@/components/onboarding/SavingBreakdownStep";
import { HabitTrackingStep } from "@/components/onboarding/HabitTrackingStep";
import { ProgressBar } from "@/components/onboarding/ProgressBar";

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { data, updateData } = useOnboarding();

  const totalSteps = 8;

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const steps = [
    <WelcomeStep key="welcome" onNext={nextStep} />,
    <IncomeStep key="income" data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />,
    <EssentialsStep key="essentials" data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />,
    <LifestyleStep key="lifestyle" data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />,
    <ComfortStep key="comfort" data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />,
    <SavingSuggestionStep key="suggestion" data={data} onNext={nextStep} onBack={prevStep} />,
    <SavingBreakdownStep key="breakdown" data={data} onNext={nextStep} onBack={prevStep} />,
    <HabitTrackingStep key="habit" data={data} />,
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {steps[currentStep]}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
