import React, { useState, useEffect, useRef } from "react";
import Button from "@/components/Buttons/StepButton";
import { CheckIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

interface Step {
  description: string;
  completed: boolean;
  highlighted: boolean;
  selected: boolean;
}

interface StepperProps {
  currentStepNumber: number;
  steps: string[];
  onNextStep: () => void;
  isLastStep: boolean;
  onResetStep: () => void;
  onStepChange: (stepNumber: number) => void;
  button: number;
  propiedad?: any;
}

const Stepper: React.FC<StepperProps> = ({ 
  steps, 
  currentStepNumber, 
  onNextStep, 
  isLastStep, 
  onResetStep,
  onStepChange,
  button,
  propiedad
}) => {
  const [stepperSteps, setStep] = useState<Step[]>([]);
  const stepsStateRef = useRef<Step[]>([]);
    const router = useRouter();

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
    const currentSteps = updateStep(
      currentStepNumber - 1,
      stepsStateRef.current
    );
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

  const handleView = (propiedad: any) => {
    router.push(`/admin/propiedades/editar-propiedad/${propiedad.id_propiedad}`);
};

  const handleStepClick = (stepNumber: number) => {
    onStepChange(stepNumber + 1);
  };

  const stepsDisplay = stepperSteps.map((step, index) => (
    <div
      key={index}
      className="flex items-center mb-4 cursor-pointer"
      onClick={() => handleStepClick(index)}
    >
      <div className="relative flex items-center">
        <div
          className={`rounded-full transition duration-500 ease-in-out border-2 border-[#5C7E96] h-10 w-10 flex items-center justify-center py-2 text-sm ${step.selected ? "bg-[#5C7E96] text-white font-bold" : ""}`}
        >
          {step.completed ? (
            <span className="text-white font-bold text-xl">✓</span>
          ) : (
            index + 1
          )}
        </div>
        <span className="ml-3 text-xs text-[#5C7E96]">
          {step.description}
        </span>
      </div>
    </div>
  ));

  return (
    <div className="p-4 flex flex-col items-start">
      {stepsDisplay}

      <div className="mt-20 flex justify-center w-full">

        {button === 1 ? (
          <>
            {!isLastStep ? (
              <Button spacing="mt-6" title="Siguiente" onClick={onNextStep}></Button>
            ) : (
              <Button spacing="mt-6" route="/admin/propiedades" title="Completado" onClick={onResetStep}>
                <CheckIcon className="w-5 ml-2" />
              </Button>
            )}
          </>
        ) : button === 2 ? (
          <Button spacing="mt-6" title="Editar" onClick={(e: any) => {
            e.stopPropagation();
            handleView(propiedad);
          }}></Button>
        ) : null}
      </div>
    </div>
  );
};

export default Stepper;
