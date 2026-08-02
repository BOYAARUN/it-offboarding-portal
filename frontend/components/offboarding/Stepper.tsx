interface StepperProps {
  currentStep: number;
}

const steps = [
  "Employee",
  "Review",
  "Actions",
  "Schedule",
  "Execute",
];

export default function Stepper({ currentStep }: StepperProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, index) => (
        <div key={step} className="flex-1 flex flex-col items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold
            ${
              currentStep > index
                ? "bg-green-600 text-white"
                : currentStep === index
                ? "bg-blue-600 text-white"
                : "bg-gray-300 text-gray-700"
            }`}
          >
            {index + 1}
          </div>

          <span className="text-sm mt-2">{step}</span>
        </div>
      ))}
    </div>
  );
}