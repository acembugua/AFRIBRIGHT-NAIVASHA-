import { contact } from "./navigation";

// Every answer here is either a confirmed fact or an honest description
// of how the process works today. Where a specific number (price,
// minimum order, delivery time) hasn't been confirmed by AFRIBRIGHT,
// the answer says how that detail is handled rather than showing a
// raw placeholder — nothing here should ever read as unfinished.

export const faqs = [
  {
    question: "How does water delivery work?",
    answer:
      "Choose your bottle size and quantity, share your delivery details, and review your order. AFRIBRIGHT confirms it and delivers to your door.",
  },
  {
    question: "What areas do you deliver to?",
    answer:
      "AFRIBRIGHT currently serves Naivasha, with coverage expanding as we grow.",
  },
  {
    question: "What bottle sizes are available?",
    answer: "Small Bottle, 1L, 5L, 10L, and 20L.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "There's no fixed minimum shown here yet, AFRIBRIGHT confirms this with you directly when you place your order.",
  },
  {
    question: "How much does delivery cost?",
    answer:
      "Delivery cost depends on your location and order size, and is confirmed with you directly before delivery.",
  },
  {
    question: "What payment methods are supported?",
    answer: `AFRIBRIGHT currently accepts M-PESA, paid to ${contact.phone}.`,
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery timing is confirmed with you directly after you order. You can also request ASAP or a scheduled delivery time.",
  },
  {
    question: "Can I schedule a delivery?",
    answer: "Yes. You can choose a preferred date and time when you order.",
  },
  {
    question: "Do you handle bulk orders?",
    answer: "Yes, through AFRIBRIGHT's Bulk & Commercial Supply service.",
  },
  {
    question: "Do you supply events?",
    answer: "Yes, through AFRIBRIGHT's Events & Occasions service.",
  },
  {
    question: "Can I cancel an order?",
    answer:
      "Orders are confirmed by AFRIBRIGHT directly, so contact us on WhatsApp or by phone as soon as possible to cancel or adjust an order.",
  },
  {
    question: "What is the refund policy?",
    answer:
      "Refunds are handled directly with AFRIBRIGHT depending on your order, contact us to discuss.",
  },
  {
    question: "How can I contact AFRIBRIGHT?",
    answer: `Call or WhatsApp AFRIBRIGHT at ${contact.phone}.`,
  },
];
