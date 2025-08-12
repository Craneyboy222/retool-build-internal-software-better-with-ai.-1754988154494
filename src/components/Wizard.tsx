import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { label: string; content: React.ReactNode }[];
  initialStep?: number;
  onComplete: () => void;
}

const Wizard: React.FC<WizardProps> = ({ steps, initialStep = 0, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(initialStep);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prevStep) => prevStep + 1);
    } else {
      onComplete();
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prevStep) => prevStep - 1);
    }
  };

  return (
    <div>
      <Stepper
        steps={steps.map((step) => step.label)}
        activeStep={currentStep}
        onStepClick={setCurrentStep}
      />
      <div className="mt-4">{steps[currentStep].content}</div>
      <div className="flex justify-end mt-4">
        <button
          type="button"
          onClick={previousStep}
          disabled={currentStep === 0}
          className="mr-2 btn-secondary"
        >
          Back
        </button>
        <button type="button" onClick={nextStep} className="btn-primary">
          {currentStep < steps.length - 1 ? 'Next' : 'Finish'}
        </button>
      </div>
    </div>
  );
};

export default Wizard;
