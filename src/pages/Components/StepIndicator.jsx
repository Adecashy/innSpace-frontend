const steps = [
  { id: 1, label: "Select Room" },
  { id: 2, label: "Guests Details" },
  { id: 3, label: "Payment" },
  { id: 4, label: "Confirmation" }
]

const StepIndicator = ({ currentStep }) => {
  return (
    <div className="mb-10 w-full">

      {/* Mobile Version */}
      <div className="sm:hidden">
        <div className="flex w-full items-center">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-1 items-center" >
               <div className={` flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${ currentStep > step.id ? "bg-green-500 text-white" : currentStep === step.id ? "bg-[#1b4965] text-white" : "border-2 border-gray-300 text-gray-400" } `}>
                 {currentStep > step.id ? "✓" : step.id}
               </div>
               {index !== steps.length - 1 && (
                <div className={` mx-2 h-0.5 flex-1 ${ currentStep > step.id ? "bg-green-500" : "bg-gray-300" } `} />
                )} 
            </div> 
          ))}
        </div>
        <div className="mt-3 text-center">
          <p className="text-sm font-semibold text-[#1b4965]">{steps.find(step => step.id === currentStep)?.label}</p>
          <p className="mt-1 text-xs text-gray-500">Step {currentStep} of {steps.length}</p>
        </div>
      </div>

          {/* Desktop Version */}
          <div className="hidden w-full items-center sm:flex">
            {steps.map((step, index) => (
              <div key={step.id} className="flex min-w-0 flex-1 items-center">
                {/* Step */}
                <div className="flex min-w-0 items-center">
                  {/* Circle */}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold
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
                  {/*Label */}
                  <span
                    className={`ml-2 truncate text-xs font-medium md:ml-3 md:text-sm
                      ${
                        currentStep >= step.id
                          ? "text-[#1b4965]"
                          : "text-gray-400"
                      }
                    `}
                  >
                    {step.label}
                  </span>
                </div>


                {/* Line Connector */}
                {index !== steps.length - 1 && (
                  <div
                    className={`mx-2 h-0.5 flex-1 md:mx-4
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
    </div>
  )
}

export default StepIndicator
