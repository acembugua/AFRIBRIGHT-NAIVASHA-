import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../../data/faq";
import SectionHeading from "../ui/SectionHeading/SectionHeading";
import Reveal from "../ui/Reveal/Reveal";

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-navy-950/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-display text-sm font-medium text-navy-950 sm:text-base">
          {item.question}
        </span>
        <ChevronDown
          className={`h-4 w-4 flex-none text-navy-700/50 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className="grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed text-navy-700/70">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-mist px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
      <div className="container-page max-w-3xl">
        <Reveal>
          <SectionHeading
            eyebrow="FAQs"
            title="Questions, Answered"
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          {faqs.map((item, i) => (
            <FaqItem
              key={item.question}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
