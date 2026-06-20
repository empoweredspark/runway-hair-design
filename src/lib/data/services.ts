import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "1",
    name: "Dimensional Colour",
    description:
      "Rich tones, colour correction, and full transformations tailored to your features.",
    category: "colour",
    featured: true,
  },
  {
    id: "2",
    name: "Signature Blonde Work",
    description:
      "Custom blonding, balayage, and lived-in colour designed for dimension and longevity.",
    category: "colour",
    featured: true,
  },
  {
    id: "3",
    name: "Precision Cutting",
    description:
      "Modern cuts designed for movement, shape, and effortless styling.",
    category: "cuts",
    featured: true,
  },
  {
    id: "4",
    name: "Texture & Curl Care",
    description:
      "Specialized services for curly, wavy, and natural texture hair.",
    category: "treatments",
    featured: true,
  },
  {
    id: "5",
    name: "Custom Spray Tanning",
    description:
      "Premium airbrush tanning for a natural, streak-free glow. Custom-matched to your skin tone.",
    category: "treatments",
    featured: true,
  },
];

export const categoryLabels: Record<Service["category"], string> = {
  cuts: "Precision Cutting",
  colour: "Colour Services",
  styling: "Styling",
  treatments: "Texture & Curl Care",
  extensions: "Extensions",
  bridal: "Bridal & Events",
};