// Bottle sizes reflect the confirmed AFRIBRIGHT product lineup reference.
// Prices are NOT confirmed yet, so price is left null/placeholder rather
// than invented. Replace price once AFRIBRIGHT confirms real pricing.
// Individual bottle images are not available yet, so every entry falls
// back to the shared lineup image until per-size photos are supplied.

const LINEUP_IMAGE = "/assets/products/bottle-lineup.webp";

export const products = [
  {
    id: "small",
    name: "Small Bottle",
    size: "Small",
    image: LINEUP_IMAGE,
    price: null,
    description: "A grab-and-go size for personal, everyday hydration.",
    available: true,
  },
  {
    id: "1l",
    name: "1L Bottle",
    size: "1L",
    image: LINEUP_IMAGE,
    price: null,
    description: "Convenient for one person across a full day.",
    available: true,
  },
  {
    id: "5l",
    name: "5L Bottle",
    size: "5L",
    image: LINEUP_IMAGE,
    price: null,
    description: "A household size that covers drinking and cooking needs.",
    available: true,
  },
  {
    id: "10l",
    name: "10L Bottle",
    size: "10L",
    image: LINEUP_IMAGE,
    price: null,
    description: "Built for busier homes or small offices.",
    available: true,
  },
  {
    id: "20l",
    name: "20L Bottle",
    size: "20L",
    image: LINEUP_IMAGE,
    price: null,
    description: "AFRIBRIGHT's largest size, for households, offices, and events.",
    available: true,
  },
];
