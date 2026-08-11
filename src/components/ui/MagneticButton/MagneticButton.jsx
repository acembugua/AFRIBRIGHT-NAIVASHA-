import { useRef } from "react";
import gsap from "gsap";

/**
 * Wraps a button-like child with a subtle magnetic pull toward the
 * cursor. Desktop only (pointer: fine) and skipped for reduced motion.
 */
export default function MagneticButton({ children, strength = 0.35 }) {
  const wrapperRef = useRef(null);

  const isEligible = () => {
    if (typeof window === "undefined") return false;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return finePointer && !reducedMotion;
  };

  const handleMouseMove = (e) => {
    if (!isEligible() || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(wrapperRef.current, {
      x: x * strength,
      y: y * strength,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    if (!wrapperRef.current) return;
    gsap.to(wrapperRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.4)",
    });
  };

  return (
    <span
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {children}
    </span>
  );
}
