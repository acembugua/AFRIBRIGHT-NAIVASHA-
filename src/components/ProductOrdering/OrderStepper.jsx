import { Check } from "lucide-react";

export default function OrderStepper({ steps, stepIndex, onStepClick }) {
  return (
    <ol className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-wrap lg:overflow-visible [&::-webkit-scrollbar]:hidden">
      {steps.map((step, i) => {
        const isDone = i < stepIndex;
        const isActive = i === stepIndex;
        const isClickable = i <= stepIndex;

        return (
          <li key={step.id} className="flex-none">
            <button
              type="button"
              disabled={!isClickable}
              onClick={() => onStepClick(i)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2.5 text-xs font-medium transition-all duration-300 ${
                isActive
                  ? "bg-lime-500 text-ink"
                  : isDone
                  ? "bg-navy-950 text-lime-400"
                  : "bg-navy-950/40 text-mist/40"
              } ${isClickable ? "cursor-pointer" : "cursor-not-allowed"}`}
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${
                  isActive
                    ? "bg-ink text-lime-400"
                    : isDone
                    ? "bg-lime-400 text-ink"
                    : "bg-white/10 text-mist/50"
                }`}
              >
                {isDone ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : i + 1}
              </span>
              {step.label}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
