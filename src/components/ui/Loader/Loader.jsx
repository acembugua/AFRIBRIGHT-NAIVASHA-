import { useEffect, useState } from "react";
import gsap from "gsap";

/**
 * Brief branded loading sequence shown once per page load. Skipped
 * entirely under prefers-reduced-motion so nothing flashes or delays
 * content for people who've asked for less motion.
 */
export default function Loader() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setMounted(false);
      return;
    }

    setVisible(true);
    const logo = document.getElementById("loader-logo");
    const drop = document.getElementById("loader-drop");

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to("#loader-screen", {
          opacity: 0,
          duration: 0.5,
          onComplete: () => setMounted(false),
        });
      },
    });

    tl.fromTo(logo, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" })
      .fromTo(
        drop,
        { scaleY: 0, transformOrigin: "top" },
        { scaleY: 1, duration: 0.5, ease: "power2.out" },
        "-=0.1"
      )
      .to({}, { duration: 0.3 });

    return () => tl.kill();
  }, []);

  if (!mounted) return null;

  return (
    <div
      id="loader-screen"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-navy-950 ${
        visible ? "" : "opacity-0"
      }`}
    >
      <div className="flex flex-col items-center">
        <img
          id="loader-logo"
          src="/assets/branding/afribright-logo.webp"
          alt="AFRIBRIGHT"
          className="h-12 w-auto opacity-0"
        />
        <div
          id="loader-drop"
          className="mt-4 h-8 w-[2px] scale-y-0 bg-lime-400"
        />
      </div>
    </div>
  );
}
