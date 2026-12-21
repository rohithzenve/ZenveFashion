import { Check, X } from 'lucide-react'
import { orderStages } from '../../data/orderOptions'
import { formatDateTime } from '../../utils/orderUtils'

function TrackingTimeline({ order }) {
  const isCancelled = order.status === 'cancelled'
  const eventByStatus = Object.fromEntries(
    order.trackingEvents.map((event) => [event.status, event]),
  )
  const steps = isCancelled ? order.trackingEvents : orderStages

  return (
    <ol>
      {steps.map((step, index) => {
        const event = eventByStatus[step.status]
        const isReached = Boolean(event)
        const isCurrent = step.status === order.status
        const isLast = index === steps.length - 1
        const isNextReached =
          !isLast && Boolean(eventByStatus[steps[index + 1].status])
        const isCancelStep = step.status === 'cancelled'

        let circleClasses = 'border-line bg-white text-muted'
        if (isReached) circleClasses = 'border-gold-400 bg-gold-400 text-forest-950'
        if (isCancelStep) circleClasses = 'border-red-600 bg-red-600 text-white'

        return (
          <li key={step.status} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast && (
              <span
                className={`absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px ${
                  isNextReached ? 'bg-gold-400' : 'bg-line'
                }`}
              />
            )}

            <span
              className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${circleClasses} ${
                isCurrent && !isCancelStep ? 'ring-4 ring-gold-400/30' : ''
              }`}
            >
              {isCancelStep ? (
                <X size={16} />
              ) : isReached ? (
                <Check size={16} />
              ) : (
                index + 1
              )}
            </span>

            <div>
              <p
                className={`text-sm ${
                  isReached ? 'font-semibold text-forest-900' : 'text-muted'
                }`}
              >
                {step.label}
              </p>
              <p className="text-xs text-muted">
                {isReached ? step.description || event.description : step.description}
              </p>
              {event && (
                <p className="mt-0.5 text-xs text-forest-800">
                  {formatDateTime(event.at)}
                </p>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default TrackingTimeline