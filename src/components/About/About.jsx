import { useState } from "react";
import { about } from "../../data/about";
import SectionHeading from "../ui/SectionHeading/SectionHeading";
import Reveal from "../ui/Reveal/Reveal";

const TABS = [
  { id: "story", label: "Our Story", copy: about.story },
  { id: "mission", label: "Mission", copy: about.mission },
  { id: "vision", label: "Vision", copy: about.vision },
];

export default function About() {
  const [activeTab, setActiveTab] = useState("story");
  const active = TABS.find((t) => t.id === activeTab);

  return (
    <section id="about" className="bg-mist px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal className="order-2 lg:order-1">
          <div className="relative flex items-center justify-center overflow-hidden rounded-3xl bg-navy-950 p-14 lg:p-20">
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-lime-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-azure-500/10 blur-3xl" />
            <img
              src="/assets/branding/afribright-logo.webp"
              alt="AFRIBRIGHT logo"
              className="relative w-full max-w-[240px] object-contain"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <SectionHeading eyebrow="About AFRIBRIGHT" title="Who We Are" />

          <div className="mt-8 flex gap-2 border-b border-navy-950/10">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3 font-display text-sm font-medium transition-colors duration-300 ${
                  activeTab === tab.id
                    ? "text-navy-950"
                    : "text-navy-700/40 hover:text-navy-700/70"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute -bottom-px left-0 right-0 h-[2px] bg-lime-500" />
                )}
              </button>
            ))}
          </div>

          <p className="mt-6 min-h-[96px] max-w-lg text-base leading-relaxed text-navy-700/80">
            {active.copy}
          </p>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-navy-700/60">
            AFRIBRIGHT delivers clean water to homes and businesses, with a
            commitment to water quality and a customer-first approach to
            every delivery.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
