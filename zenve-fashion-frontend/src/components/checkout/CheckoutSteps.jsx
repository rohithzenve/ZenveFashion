import { Check } from 'lucide-react'

const steps = ['Bag', 'Address', 'Payment']

const getCircleClasses = (isDone, isCurrent) => {
  if (isDone) return 'border-gold-400 bg-gold-400 text-forest-950'
  if (isCurrent) return 'border-forest-900 bg-forest-900 text-white'
  return 'border-line text-muted'
}

function CheckoutSteps({ currentStep }) {
  return (
    <ol className="mb-10 flex items-center">
      {steps.map((label, index) => {
        const isDone = index < currentStep
        const isCurrent = index === currentStep

        return (
          <li key={label} className="flex items-center">
            <span className="flex items-center gap-2">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold ${getCircleClasses(isDone, isCurrent)}`}
              >
                {isDone ? <Check size={16} /> : index + 1}
              </span>
              <span
                className={`text-sm ${isCurrent ? 'font-medium text-forest-900' : 'text-muted'}`}
              >
                {label}
              </span>
            </span>

            {index < steps.length - 1 && (
              <span className="mx-3 h-px w-8 bg-line sm:mx-4 sm:w-16" />
            )}
          </li>
        )
      })}
    </ol>
  )
}

export default CheckoutSteps