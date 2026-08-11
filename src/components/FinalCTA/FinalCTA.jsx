import Button from "../ui/Button/Button";
import MagneticButton from "../ui/MagneticButton/MagneticButton";
import Reveal from "../ui/Reveal/Reveal";
import { scrollToSection } from "../../utils/scrollTo";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy-950 px-6 py-24 sm:px-10 lg:py-32">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40">
        <img
          src="/assets/hero/afribright-hero-bottle.webp"
          alt=""
          aria-hidden="true"
          className="h-[130%] w-auto max-w-none object-contain blur-sm"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/80 to-navy-950" />

      <div className="container-page relative text-center">
        <Reveal>
          <p className="eyebrow mb-5 text-center">Ready When You Are</p>
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Need Water?
            <br />
            <span className="text-lime-400">We'll Bring It To You.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex justify-center">
          <MagneticButton>
            <Button
              as="a"
              href="#order"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#order");
              }}
            >
              Order Water
            </Button>
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
