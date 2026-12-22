import { Check, X } from 'lucide-react'
import { orderStages } from '../../data/orderOptions'
import { formatDateTime } from '../../utils/orderUtils'

function TrackingTimeline({ order }) {
  const trackingEvents = Array.isArray(order?.trackingEvents)
    ? order.trackingEvents
    : []

  const status = order?.status ?? order?.orderStatus ?? ''
  const isCancelled = status.toLowerCase() === 'cancelled'

  const eventByStatus = Object.fromEntries(
    trackingEvents.map((event) => [event.status, event]),
  )

  const steps = isCancelled
    ? trackingEvents.length
      ? trackingEvents
      : [{ status: 'cancelled', label: 'Cancelled', description: 'This order was cancelled.' }]
    : Array.isArray(orderStages)
      ? orderStages
      : []

  if (steps.length === 0) {
    return (
      <p className="text-sm text-muted">
        Tracking information is not available yet.
      </p>
    )
  }

  return (
    <ol>
      {steps.map((step, index) => {
        const event = eventByStatus[step.status]
        const isReached = Boolean(event)
        const isCurrent = step.status === status
        const isLast = index === steps.length - 1

        const nextStep = steps[index + 1]
        const isNextReached = nextStep
          ? Boolean(eventByStatus[nextStep.status])
          : false

        const isCancelStep = step.status === 'cancelled'

        let circleClasses = 'border-line bg-white text-muted'

        if (isReached) {
          circleClasses =
            'border-gold-400 bg-gold-400 text-forest-950'
        }

        if (isCancelStep) {
          circleClasses = 'border-red-600 bg-red-600 text-white'
        }

        const description =
          event?.description || step.description || ''

        return (
          <li
            key={step.status || index}
            className="relative flex gap-4 pb-8 last:pb-0"
          >
            {!isLast && (
              <span
                className={`absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px ${
                  isNextReached ? 'bg-gold-400' : 'bg-line'
                }`}
              />
            )}

            <span
              className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${circleClasses} ${
                isCurrent && !isCancelStep
                  ? 'ring-4 ring-gold-400/30'
                  : ''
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
                  isReached
                    ? 'font-semibold text-forest-900'
                    : 'text-muted'
                }`}
              >
                {step.label || step.status || 'Order update'}
              </p>

              <p className="text-xs text-muted">
                {description}
              </p>

              {event?.at && (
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