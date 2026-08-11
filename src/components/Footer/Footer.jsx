import { Globe } from "lucide-react";
import { navLinks, contact } from "../../data/navigation";
import { services } from "../../data/services";
import { scrollToSection } from "../../utils/scrollTo";

const helpLinks = [
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
  { label: "Coverage Areas", href: "#coverage" },
];

const PLACEHOLDER_MARKER = "REPLACE_WITH_CONFIRMED";

export default function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = [
    { icon: Globe, url: contact.social.facebook },
    { icon: Globe, url: contact.social.instagram },
    { icon: Globe, url: contact.social.twitter },
  ].filter((s) => s.url);

  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-14 sm:px-10 lg:px-14">
      <div className="container-page">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-2">
            <img
              src="/assets/branding/afribright-logo.webp"
              alt="AFRIBRIGHT"
              className="h-9 w-auto object-contain"
              loading="lazy"
            />
            <p className="mt-2 font-mono text-[11px] tracking-wide text-lime-400/80">
              Shining a Light on Your Water Issues
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist/50">
              Clean, reliable water delivered to homes and businesses.
            </p>
            {socialLinks.length > 0 && (
              <div className="mt-5 flex gap-3">
                {socialLinks.map((s, i) => (
                  <a
                    key={i}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-mist/60 transition-colors hover:border-lime-400 hover:text-lime-400"
                  >
                    <s.icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wide text-mist/40">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-sm text-mist/50 transition-colors hover:text-lime-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wide text-mist/40">
              Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("#services");
                    }}
                    className="text-sm text-mist/50 transition-colors hover:text-lime-400"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wide text-mist/40">
              Help
            </p>
            <ul className="mt-4 space-y-2.5">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-sm text-mist/50 transition-colors hover:text-lime-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-display text-xs font-semibold uppercase tracking-wide text-mist/40">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-mist/50">
              <li>{contact.phone}</li>
              {!contact.email.includes(PLACEHOLDER_MARKER) && <li>{contact.email}</li>}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-mist/40">
            © {year} AFRIBRIGHT Water Delivery. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-mist/25">
            <span title="Not yet published">Terms & Conditions</span>
            <span title="Not yet published">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
