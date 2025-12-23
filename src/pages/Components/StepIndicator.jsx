const steps = [
  { id: 1, label: "Select Room" },
  { id: 2, label: "Guests Details" },
  { id: 3, label: "Payment" },
  { id: 4, label: "Confirmation" }
]

const StepIndicator = ({ currentStep }) => {
  return (
    <div className="flex items-center justify-between mb-10">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center w-full">
          
          {/* Step Circle */}
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold
              ${
                currentStep > step.id
                  ? "bg-green-500 text-white"
                  : currentStep === step.id
                  ? "bg-[#1b4965] text-white"
                  : "border-2 border-gray-300 text-gray-400"
              }
            `}
          >
            {currentStep > step.id ? "✓" : step.id}
          </div>

          {/* Step Label */}
          <span
            className={`ml-3 text-sm font-medium
              ${
                currentStep >= step.id
                  ? "text-[#1b4965]"
                  : "text-gray-400"
              }
            `}
          >
            {step.label}
          </span>

          {/* Line Connector */}
          {index !== steps.length - 1 && (
            <div
              className={`flex-1 h-0.5 mx-4
                ${
                  currentStep > step.id
                    ? "bg-green-500"
                    : "bg-gray-300"
                }
              `}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default StepIndicator
