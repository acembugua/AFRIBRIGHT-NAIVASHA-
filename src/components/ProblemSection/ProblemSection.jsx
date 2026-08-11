import { Droplets, Clock, TrendingDown, CalendarX } from "lucide-react";
import Reveal from "../ui/Reveal/Reveal";

const problems = [
  {
    icon: Droplets,
    title: "Inconsistent Supply",
    description: "Water that shows up when it feels like it.",
  },
  {
    icon: Clock,
    title: "Long Queues & Wasted Time",
    description: "Hours lost waiting instead of living.",
  },
  {
    icon: TrendingDown,
    title: "High Costs & Poor Quality",
    description: "Paying more for water you can't fully trust.",
  },
  {
    icon: CalendarX,
    title: "Inconvenient & Unpredictable",
    description: "No fixed schedule to plan your week around.",
  },
];

export default function ProblemSection() {
  return (
    <div className="relative flex flex-col justify-center overflow-hidden bg-navy-950 px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
      {/* Muted, dry texture: faint cracked-line field, desaturated */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <svg className="h-full w-full" preserveAspectRatio="none">
          <pattern id="crackPattern" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M0 40 L20 30 L35 45 L50 20 L80 35" fill="none" stroke="white" strokeWidth="1" />
            <path d="M10 70 L30 60 L45 75 L70 55" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#crackPattern)" />
        </svg>
      </div>

      <Reveal>
        <p className="eyebrow mb-4 !text-white/40">The Problem</p>
        <h2 className="font-display text-3xl font-semibold leading-[1.1] text-white sm:text-4xl">
          Unreliable Water Shouldn't Be Your
          <br className="hidden sm:block" /> Everyday Struggle.
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-6 sm:mt-12 sm:gap-8">
        {problems.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <item.icon className="h-6 w-6 text-white/35" strokeWidth={1.5} />
            <p className="mt-3 font-display text-sm font-medium text-white/70 sm:text-base">
              {item.title}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
