import { ChevronLeft, ChevronRight } from "lucide-react";
import { useOrderForm } from "../../hooks/useOrderForm";
import Reveal from "../ui/Reveal/Reveal";
import SectionHeading from "../ui/SectionHeading/SectionHeading";
import OrderStepper from "./OrderStepper";
import StepSelectWater from "./steps/StepSelectWater";
import StepDelivery from "./steps/StepDelivery";
import StepSchedule from "./steps/StepSchedule";
import StepDetails from "./steps/StepDetails";
import StepPayment from "./steps/StepPayment";
import StepConfirm from "./steps/StepConfirm";

const STEP_COMPONENTS = [
  StepSelectWater,
  StepDelivery,
  StepSchedule,
  StepDetails,
  StepPayment,
  StepConfirm,
];

export default function ProductOrdering() {
  const { stepIndex, order, update, error, goNext, goBack, goToStep, STEPS } =
    useOrderForm();

  const StepComponent = STEP_COMPONENTS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;

  return (
    <section id="order" className="bg-navy-950 px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Order Water"
            title="Fast, Easy, Secure."
            description="Pick your size, tell us where to deliver, and send your order straight to AFRIBRIGHT."
            light
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <OrderStepper steps={STEPS} stepIndex={stepIndex} onStepClick={goToStep} />
        </Reveal>

        <Reveal delay={0.15} className="mt-6 max-w-2xl">
          <div className="rounded-2xl bg-mist p-5 sm:p-8">
            <StepComponent order={order} update={update} />

            {error && (
              <p role="alert" className="mt-4 text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            {!isLastStep && (
              <div className="mt-8 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={stepIndex === 0}
                  className="flex items-center gap-1 py-2 text-sm font-medium text-navy-700/60 transition-colors hover:text-navy-950 disabled:opacity-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-navy-950 px-6 py-3.5 font-display text-sm font-semibold text-mist transition-transform duration-300 hover:bg-navy-800 active:scale-[0.97] sm:flex-none"
                >
                  Next Step
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {isLastStep && (
              <button
                type="button"
                onClick={goBack}
                className="mt-4 flex items-center gap-1 text-sm font-medium text-navy-700/60 transition-colors hover:text-navy-950"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
