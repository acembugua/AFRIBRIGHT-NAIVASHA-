import { Droplet, Timer, Wallet, Truck, Building2 } from "lucide-react";
import Reveal from "../ui/Reveal/Reveal";
import Button from "../ui/Button/Button";
import { scrollToSection } from "../../utils/scrollTo";

const solutionPoints = [
  { icon: Droplet, label: "Clean & Safe Water" },
  { icon: Timer, label: "Reliable & On-time" },
  { icon: Wallet, label: "Affordable Pricing" },
  { icon: Truck, label: "Doorstep Delivery" },
  { icon: Building2, label: "For Homes & Businesses" },
];

export default function SolutionSection() {
  return (
    <div
      id="solution"
      className="relative flex flex-col justify-center overflow-hidden bg-mist px-6 py-16 sm:px-10 lg:px-14 lg:py-24"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-azure-400/10 blur-3xl" />

      <Reveal>
        <p className="eyebrow mb-4 !text-lime-500">Our Solution</p>
        <h2 className="font-display text-3xl font-semibold leading-[1.1] text-navy-950 sm:text-4xl">
          We Deliver Clean Water.
          <br className="hidden sm:block" /> You Live Better.
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-navy-700/80">
          AFRIBRIGHT brings clean, safe, and affordable water to your door,
          on a schedule that works for your home or business.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:mt-12 sm:grid-cols-3">
        {solutionPoints.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.07}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-navy-950 text-lime-400">
                <item.icon className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <p className="font-body text-sm font-medium text-navy-950">
                {item.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-10">
        <Button
          as="a"
          href="#about"
          variant="dark"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#about");
          }}
        >
          Learn About AFRIBRIGHT
        </Button>
      </Reveal>
    </div>
  );
}
