import type { SalonInfo } from "@/types";

export const salonInfo: SalonInfo = {
  name: "Runway Hair Design",
  tagline: "Hair that actually feels like you.",
  subheadline:
    "Custom colour, precision cutting, and personalized transformations.",
  description:
    "Custom colour, precision cutting, and personalized transformations.",
  about:
    "Runway Hair Design is a boutique salon with locations in Calgary and Strathmore. Our team of Goldwell-certified stylists specialize in modern colour, precision cutting, texture services, and custom tanning designed to complement your lifestyle.",
  address: "123 Kensington Road NW",
  city: "Calgary",
  province: "Alberta",
  postalCode: "T2N 3P1",
  phone: "(403) 555-0142",
  email: "hello@runwayhairdesign.ca",
  hours: [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday – Friday", hours: "9:00 AM – 7:00 PM" },
    { day: "Saturday", hours: "9:00 AM – 5:00 PM" },
    { day: "Sunday", hours: "10:00 AM – 4:00 PM" },
  ],
  social: {
    instagram: "https://instagram.com/runwayhairdesign",
    facebook: "https://facebook.com/runwaycalgary",
  },
};