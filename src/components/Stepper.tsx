import React, { ReactNode } from 'react';

interface StepperProps {
  steps: string[];
  activeStep: number;
  onStepClick: (stepIndex: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ steps, activeStep, onStepClick }) => {
  return (
    <nav aria-label="Progress">
      <ul className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className="flex-1">
            <button
              type="button"
              className={`group w-full flex items-center justify-center py-2 ${index <= activeStep ? 'text-blue-600' : 'text-gray-500'} focus:outline-none`}
              onClick={() => onStepClick(index)}
              aria-current={index === activeStep ? 'step' : undefined}
            >
              <span className="sr-only">{step}</span>
              <span
                className={`flex items-center justify-center w-10 h-10 border-2 rounded-full ${index <= activeStep ? 'border-blue-600' : 'border-gray-300'}`}
              >
                {index + 1}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Stepper;
