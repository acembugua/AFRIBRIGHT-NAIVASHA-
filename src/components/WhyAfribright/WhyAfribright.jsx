import { whyAfribright as items } from "../../data/whyAfribright";
import SectionHeading from "../ui/SectionHeading/SectionHeading";
import Reveal from "../ui/Reveal/Reveal";

export default function WhyAfribright() {
  return (
    <section className="bg-navy-950 px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose AFRIBRIGHT"
            title="Built Around What Matters to You"
            light
          />
        </Reveal>

        {/* Desktop: expanding filmstrip, avoids a flat grid of icon cards */}
        <Reveal delay={0.15} className="mt-14 hidden lg:block">
          <div className="flex h-[420px] gap-3">
            {items.map((item, i) => {
              const accent = i % 2 === 0 ? "bg-lime-500/20" : "bg-azure-500/20";
              return (
                <div
                  key={item.title}
                  className="group relative flex-1 overflow-hidden rounded-2xl border border-white/5 bg-navy-900 transition-[flex-grow] duration-500 ease-out hover:flex-[2.6]"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full ${accent} blur-3xl`}
                  />

                  {/* Collapsed: vertical label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-between p-6 opacity-100 transition-opacity duration-300 group-hover:opacity-0">
                    <item.icon className="h-5 w-5 text-lime-400" strokeWidth={1.5} />
                    <span
                      className="font-display text-sm font-medium tracking-wide text-mist/70"
                      style={{ writingMode: "vertical-rl" }}
                    >
                      {item.title}
                    </span>
                  </div>

                  {/* Expanded: full content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100">
                    <item.icon className="h-6 w-6 text-lime-400" strokeWidth={1.5} />
                    <p className="mt-4 font-display text-lg font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-mist/60">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Mobile: clean divided list */}
        <div className="mt-10 divide-y divide-white/10 lg:hidden">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06} className="flex items-center gap-4 py-4">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white/5 text-lime-400">
                <item.icon className="h-4.5 w-4.5" strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {item.title}
                </p>
                <p className="text-xs text-mist/50">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
