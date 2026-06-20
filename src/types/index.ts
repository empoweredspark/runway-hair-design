export interface Stylist {
  id: string;
  slug: string;
  name: string;
  pronouns: string;
  title: string;
  bio: string;
  specialties: string[];
  imageUrl: string;
  galleryUrls: string[];
  bookingUrl: string;
  yearsExperience: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  priceFrom?: number;
  priceTo?: number;
  duration?: string;
  featured?: boolean;
}

export type ServiceCategory =
  | "cuts"
  | "colour"
  | "styling"
  | "treatments"
  | "extensions"
  | "bridal";

export interface SalonInfo {
  name: string;
  tagline: string;
  subheadline: string;
  description: string;
  about: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  hours: { day: string; hours: string }[];
  social: { instagram?: string; facebook?: string };
}

export interface StylistProfile {
  id: string;
  user_id: string;
  slug: string;
  name: string;
  title: string;
  bio: string;
  specialties: string[];
  image_url: string | null;
  gallery_urls: string[];
  booking_url: string | null;
  years_experience: number;
  created_at: string;
  updated_at: string;
}