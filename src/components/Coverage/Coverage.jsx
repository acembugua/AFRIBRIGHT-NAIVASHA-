import { useState } from "react";
import { MapPin, Search } from "lucide-react";
import { coverageAreas } from "../../data/coverage";
import { contact } from "../../data/navigation";
import SectionHeading from "../ui/SectionHeading/SectionHeading";
import Reveal from "../ui/Reveal/Reveal";

export default function Coverage() {
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState(false);

  const handleCheck = (e) => {
    e.preventDefault();
    setChecked(true);
  };

  const normalizedQuery = query.trim().toLowerCase();
  const isKnownArea = coverageAreas.some((area) =>
    area.name.toLowerCase().includes(normalizedQuery)
  );

  return (
    <section id="coverage" className="bg-mist px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <SectionHeading eyebrow="Coverage" title="Where We Deliver" />

          <form onSubmit={handleCheck} className="mt-8 max-w-md">
            <label htmlFor="coverage-query" className="mb-1.5 block text-sm font-medium text-navy-950">
              Enter your location
            </label>
            <div className="flex gap-2">
              <input
                id="coverage-query"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setChecked(false);
                }}
                placeholder="e.g. Naivasha"
                className="w-full rounded-lg border border-navy-950/15 bg-white px-4 py-3 text-sm text-navy-950 outline-none placeholder:text-navy-700/30 focus:border-azure-500"
              />
              <button
                type="submit"
                className="flex flex-none items-center gap-1.5 rounded-lg bg-navy-950 px-4 py-3 text-sm font-medium text-mist transition-colors hover:bg-navy-800"
              >
                <Search className="h-4 w-4" />
                Check
              </button>
            </div>

            {checked && (
              <p className="mt-3 text-sm text-navy-700/70">
                {!query.trim()
                  ? "Enter a location above to check delivery availability."
                  : isKnownArea
                  ? `Good news, AFRIBRIGHT delivers to ${query.trim()}.`
                  : `We're still confirming coverage for "${query.trim()}". Reach us directly at ${contact.phone} for the fastest answer.`}
              </p>
            )}
          </form>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-2xl bg-navy-950 p-8">
            <p className="eyebrow !text-lime-400">Delivery Areas</p>
            {coverageAreas.length > 0 ? (
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {coverageAreas.map((area) => (
                  <li
                    key={area.id}
                    className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2.5 text-sm text-mist/80"
                  >
                    <MapPin className="h-3.5 w-3.5 flex-none text-lime-400" />
                    {area.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-sm leading-relaxed text-mist/60">
                AFRIBRIGHT's full delivery area list is being finalized.
                Contact us at{" "}
                <a href={`tel:${contact.phone}`} className="text-lime-400 hover:underline">
                  {contact.phone}
                </a>{" "}
                to confirm delivery to your location.
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
