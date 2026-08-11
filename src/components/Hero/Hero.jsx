import { useEffect, useRef } from "react";
import gsap from "gsap";
import Button from "../ui/Button/Button";
import MagneticButton from "../ui/MagneticButton/MagneticButton";
import { scrollToSection } from "../../utils/scrollTo";

export default function Hero() {
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const copyRef = useRef(null);
  const ctaRef = useRef(null);
  const productRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(
        [eyebrowRef.current, headlineRef.current, copyRef.current, ctaRef.current, productRef.current],
        { opacity: 1, y: 0, scale: 1 }
      );
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      productRef.current,
      { opacity: 0, scale: 0.85, x: 40 },
      { opacity: 1, scale: 1, x: 0, duration: 1.2 }
    )
      .fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.9"
      )
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.4"
      )
      .fromTo(
        copyRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.5"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4"
      );

    // Gentle scroll parallax on the product visual.
    const onScroll = () => {
      if (!productRef.current || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
      gsap.to(productRef.current, {
        y: progress * 60,
        scale: 1 + progress * 0.06,
        duration: 0.3,
        overwrite: "auto",
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      tl.kill();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-950 pt-28 pb-16"
    >
      {/* Ambient background field */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-azure-500/20 blur-[140px]" />
        <div className="absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-lime-500/10 blur-[120px]" />
      </div>

      <div className="container-page relative grid items-center gap-8 lg:grid-cols-[0.85fr_1.3fr]">
        <div>
          <p ref={eyebrowRef} className="mb-6 flex items-center gap-3">
            <span className="h-px w-9 bg-lime-400/70" />
            <span className="font-display text-sm font-medium uppercase tracking-[0.28em] text-lime-300 sm:text-base">
              Shining a light on
            </span>
          </p>
          <h1
            ref={headlineRef}
            className="font-display text-[2.6rem] font-semibold leading-[1.05] text-white sm:text-6xl lg:text-[4.2rem]"
          >
            Your Water
            <br />
            <span className="text-lime-400">Issues.</span>
          </h1>
          <p
            ref={copyRef}
            className="mt-6 max-w-md text-base leading-relaxed text-mist/70 sm:text-lg"
          >
            Clean, reliable water delivered to your doorstep, on your
            schedule, for your home or business.
          </p>

          <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-4">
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
            <Button
              as="a"
              href="#solution"
              variant="ghost"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#solution");
              }}
            >
              Learn More
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center overflow-visible lg:justify-end">
          <div
            ref={productRef}
            className="relative w-[135%] max-w-[500px] sm:w-[115%] sm:max-w-[600px] lg:w-[130%] lg:max-w-[820px] lg:-mr-8"
          >
            <img
              src="/assets/hero/afribright-hero-bottle.webp"
              alt="AFRIBRIGHT 20L water bottle with a splash of clean water"
              className="w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
