import { useEffect, useState } from "react";
import { navLinks, contact } from "../../data/navigation";
import { scrollToSection } from "../../utils/scrollTo";
import Button from "../ui/Button/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy-950/90 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="container-page flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex items-center gap-2"
        >
          <img
            src="/assets/branding/afribright-logo.webp"
            alt="AFRIBRIGHT"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="font-body text-sm font-medium text-mist/80 transition-colors hover:text-lime-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${contact.phone}`}
            className="font-mono text-sm text-mist/70 transition-colors hover:text-lime-400"
          >
            {contact.phone}
          </a>
          <Button
            as="a"
            href="#order"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#order");
            }}
          >
            Order Water
          </Button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/20 lg:hidden"
        >
          <span
            className={`block h-[1.5px] w-5 bg-mist transition-transform duration-300 ${
              mobileOpen ? "translate-y-[6.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-5 bg-mist transition-opacity duration-300 ${
              mobileOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-[1.5px] w-5 bg-mist transition-transform duration-300 ${
              mobileOpen ? "-translate-y-[6.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[60] flex h-dvh w-full flex-col overflow-y-auto bg-navy-950 pt-24 transition-transform duration-500 ease-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <ul className="container-page flex flex-1 flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-white/10">
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="block py-4 font-display text-xl font-medium text-mist"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="container-page mb-8 mt-6">
          <Button
            as="a"
            href="#order"
            className="w-full"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#order");
            }}
          >
            Order Water
          </Button>
        </div>
      </div>
    </header>
  );
}
