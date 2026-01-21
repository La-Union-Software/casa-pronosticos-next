import React, { useState, useEffect, useRef } from 'react';

interface Step {
  description: string;
  completed: boolean;
  highlighted: boolean;
  selected: boolean;
}

interface StepperProps {
  steps: string[];
  currentStepNumber: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStepNumber }) => {
  const [stepperSteps, setStep] = useState<Step[]>([]);
  const stepsStateRef = useRef<Step[]>([]);

useEffect(() => {
const stepsState = steps.map((step, index) => {
    const stepObj: Step = {
    description: step,
    completed: false,
    highlighted: index === 0,
    selected: index === 0,
    };
    return stepObj;
});
stepsStateRef.current = stepsState;
const currentSteps = updateStep(currentStepNumber - 1, stepsState);
setStep(currentSteps);
}, [steps, currentStepNumber]);

  useEffect(() => {
    const currentSteps = updateStep(currentStepNumber - 1, stepsStateRef.current);
    setStep(currentSteps);
  }, [currentStepNumber]);

  const updateStep = (stepNumber: number, steps: Step[]): Step[] => {
    const newSteps = [...steps];
    let stepCounter = 0;

    while (stepCounter < newSteps.length) {
      if (stepCounter === stepNumber) {
        newSteps[stepCounter] = {
          ...newSteps[stepCounter],
          highlighted: true,
          selected: true,
          completed: false,
        };
      } else if (stepCounter < stepNumber) {
        newSteps[stepCounter] = {
          ...newSteps[stepCounter],
          highlighted: false,
          selected: true,
          completed: true,
        };
      } else {
        newSteps[stepCounter] = {
          ...newSteps[stepCounter],
          highlighted: false,
          selected: false,
          completed: false,
        };
      }
      stepCounter++;
    }

    return newSteps;
  };

  const stepsDisplay = stepperSteps.map((step, index) => (
    <div
      key={index}
      className={index !== stepperSteps.length - 1 ? "w-full flex items-center" : "flex items-center"}
    >
      <div className="relative flex flex-col items-center text-[#5C7E96]">
        <div
          className={`rounded-full transition duration-500 ease-in-out border-2 border-[#5C7E96] h-14 w-14 flex items-center justify-center py-3 ${step.selected ? "bg-[#5C7E96] text-white font-bold" : ""}`}
        >
          {step.completed ? (
            <span className="text-white font-bold text-xl">✓</span>
          ) : (
            index + 1
          )}
        </div>
      </div>
      <div className="flex-auto border-t-2 transition duration-500 ease-in-out border-gray-300"></div>
    </div>
  ));

  return (
    <div className="lg:mx-4 p-4 flex justify-between items-center">
      {stepsDisplay}
    </div>
  );
};

export default Stepper;
