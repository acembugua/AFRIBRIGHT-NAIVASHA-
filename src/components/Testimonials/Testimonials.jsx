import { Quote } from "lucide-react";
import { testimonials } from "../../data/testimonials";
import SectionHeading from "../ui/SectionHeading/SectionHeading";
import Reveal from "../ui/Reveal/Reveal";

export default function Testimonials() {
  if (testimonials.length === 0) {
    // No real customer testimonials have been supplied yet — this stays
    // an honest empty state rather than showing invented quotes.
    return (
      <section className="bg-navy-950 px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="What Customers Say"
              title="Customer Stories, Coming Soon"
              description="Real feedback from AFRIBRIGHT customers will appear here as it comes in."
              light
            />
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-navy-950 px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow="What Customers Say" title="Real People, Real Experiences" light />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <figure className="relative h-full rounded-2xl bg-navy-900 p-6">
                {item.isSample && (
                  <span className="absolute right-5 top-5 rounded-full bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-mist/40">
                    Sample
                  </span>
                )}
                <Quote className="h-5 w-5 text-lime-400" strokeWidth={1.5} />
                <blockquote className="mt-4 text-sm leading-relaxed text-mist/80">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-5">
                  <p className="font-display text-sm font-semibold text-white">
                    {item.name}
                  </p>
                  {item.role && (
                    <p className="text-xs text-mist/50">{item.role}</p>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-mist/40">
          Sample testimonials shown for presentation. Verified customer
          reviews will replace these as they come in.
        </p>
      </div>
    </section>
  );
}
