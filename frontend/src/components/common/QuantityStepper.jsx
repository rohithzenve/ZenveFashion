import { Minus, Plus } from "lucide-react";

const buttonClasses =
  "flex h-10 w-10 items-center justify-center text-forest-900 transition hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40";

function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = null,
  disabled = false,
  onLimitReached,
}) {
  const hasMax = max !== undefined && max !== null;

  const handleIncrease = () => {
    if (disabled) return;
    if (hasMax && value >= max) {
      if (onLimitReached) onLimitReached(max);
      return;
    }
    onChange(value + 1);
  };

  return (
    <div className="inline-flex items-center border border-line bg-white">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disabled || value <= min}
        onClick={() => onChange(value - 1)}
        className={buttonClasses}
      >
        <Minus size={16} />
      </button>
      <span className="w-10 text-center text-sm font-medium">{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disabled || (!onLimitReached && hasMax && value >= max)}
        onClick={handleIncrease}
        className={buttonClasses}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

export default QuantityStepper;
