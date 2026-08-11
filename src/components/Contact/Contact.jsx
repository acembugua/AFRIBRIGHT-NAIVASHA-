import { Phone, Mail, MapPin, Clock, Globe } from "lucide-react";
import { contact } from "../../data/navigation";
import SectionHeading from "../ui/SectionHeading/SectionHeading";
import Reveal from "../ui/Reveal/Reveal";
import Button from "../ui/Button/Button";
import { scrollToSection } from "../../utils/scrollTo";

const PLACEHOLDER_MARKER = "REPLACE_WITH_CONFIRMED";

function ContactRow({ icon: Icon, label, value, href }) {
  const isPlaceholder = value?.includes(PLACEHOLDER_MARKER);
  return (
    <div className="flex items-start gap-4 py-4">
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white/5 text-lime-400">
        <Icon className="h-4 w-4" strokeWidth={1.75} />
      </span>
      <div>
        <p className="text-xs text-mist/50">{label}</p>
        {isPlaceholder ? (
          <p className="text-sm text-mist/30">To be confirmed</p>
        ) : href ? (
          <a href={href} className="text-sm font-medium text-mist hover:text-lime-400">
            {value}
          </a>
        ) : (
          <p className="text-sm font-medium text-mist">{value}</p>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  const socialLinks = [
    { icon: Globe, url: contact.social.facebook },
    { icon: Globe, url: contact.social.instagram },
    { icon: Globe, url: contact.social.twitter },
  ].filter((s) => s.url);

  return (
    <section id="contact" className="bg-navy-950 px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Get in Touch"
            description="Have a question, or ready to order? Reach AFRIBRIGHT directly."
            light
          />

          <div className="mt-8">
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
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="divide-y divide-white/10 rounded-2xl bg-navy-900 px-6">
            <ContactRow icon={Phone} label="Phone / WhatsApp" value={contact.phone} href={`tel:${contact.phone}`} />
            <ContactRow icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
            <ContactRow icon={MapPin} label="Location" value={contact.address} />
            <ContactRow icon={Clock} label="Business Hours" value={contact.hours} />
          </div>

          {socialLinks.length > 0 && (
            <div className="mt-6 flex gap-3">
              {socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-mist/70 transition-colors hover:border-lime-400 hover:text-lime-400"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
