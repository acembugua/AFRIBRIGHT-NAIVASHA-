import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { howItWorksStages as stages } from "../../data/howItWorks";
import SectionHeading from "../ui/SectionHeading/SectionHeading";
import Reveal from "../ui/Reveal/Reveal";

gsap.registerPlugin(ScrollTrigger);

function StageContent({ stage }) {
  return (
    <div>
      <span className="font-mono text-xs tracking-[0.2em] text-lime-500">
        {stage.number}
      </span>
      <p className="mt-2 font-display text-lg font-semibold text-navy-950 sm:text-xl">
        {stage.title}
      </p>
      <p className="mt-1 text-sm text-navy-700/60">{stage.description}</p>
    </div>
  );
}

export default function HowItWorks() {
  const wrapperRef = useRef(null);
  const dropletRef = useRef(null);
  const stageRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || window.innerWidth < 1024) return;

    const trigger = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.4,
      onUpdate: (self) => {
        const progress = self.progress;
        if (dropletRef.current) {
          dropletRef.current.style.left = `${progress * 100}%`;
        }
        const activeIndex = Math.min(
          stages.length - 1,
          Math.floor(progress * stages.length)
        );
        stageRefs.current.forEach((el, i) => {
          el?.classList.toggle("is-active", i <= activeIndex);
        });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={wrapperRef}
      className="relative bg-mist lg:h-[320vh]"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:overflow-hidden">
        <div className="container-page w-full py-20 lg:py-0">
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="Four Steps to Clean Water"
              align="center"
            />
          </Reveal>

          {/* Desktop: scroll-driven droplet path */}
          <div className="relative mt-16 hidden lg:block">
            <div className="absolute left-0 right-0 top-2 h-[2px] bg-navy-950/10" />
            <div
              ref={dropletRef}
              className="absolute top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-azure-500 shadow-[0_0_18px_rgba(28,95,196,0.6)] transition-[left] duration-100"
              style={{ left: "0%" }}
            />
            <div className="grid grid-cols-4 gap-8 pt-10">
              {stages.map((stage, i) => (
                <div
                  key={stage.number}
                  ref={(el) => (stageRefs.current[i] = el)}
                  className={`opacity-40 transition-opacity duration-500 [&.is-active]:opacity-100 ${
                    i === 0 ? "is-active" : ""
                  }`}
                >
                  <StageContent stage={stage} />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile / reduced motion: simple stacked reveal */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:hidden">
            {stages.map((stage, i) => (
              <Reveal key={stage.number} delay={i * 0.08}>
                <StageContent stage={stage} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
