import { Home, Building2, CalendarDays } from "lucide-react";
import { services } from "../../data/services";
import { contact } from "../../data/navigation";
import Reveal from "../ui/Reveal/Reveal";
import SectionHeading from "../ui/SectionHeading/SectionHeading";
import Button from "../ui/Button/Button";
import { scrollToSection } from "../../utils/scrollTo";

const icons = {
  domestic: Home,
  bulk: Building2,
  events: CalendarDays,
};

export default function Services() {
  return (
    <section id="services" className="bg-mist px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="Water Delivery Solutions Tailored For You"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[service.id];
            return (
              <Reveal key={service.id} delay={i * 0.1} className="lg:col-span-1">
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy-950 p-7 shadow-deep transition-transform duration-500 hover:-translate-y-1">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-azure-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />
                  <div>
                    <span className="font-mono text-xs tracking-[0.2em] text-lime-400">
                      {service.number}
                    </span>
                    <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-lime-400">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist/60">
                      {service.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={0.3} className="lg:col-span-1">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-lime-500 p-7 text-ink shadow-glow">
              <div>
                <p className="eyebrow !text-ink/60">Need Water Now?</p>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                  Order in minutes and we'll deliver to your doorstep.
                </h3>
              </div>
              <div className="mt-6 space-y-4">
                <Button
                  as="a"
                  href="#order"
                  variant="dark"
                  className="w-full"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#order");
                  }}
                >
                  Order Water Now
                </Button>
                <a
                  href={`tel:${contact.phone}`}
                  className="block text-center font-mono text-sm text-ink/70 hover:text-ink"
                >
                  or call {contact.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
