import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Separator } from "@/components/ui/separator";
import { salonInfo } from "@/lib/data/salon";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/calgary", label: "Calgary" },
  { href: "/strathmore", label: "Strathmore" },
  { href: "/tanning", label: "Tanning" },
  { href: "/contact", label: "Book Now" },
  { href: "/dashboard/login", label: "Stylist Login" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-gold/20 bg-brand-purple text-primary-foreground">
      <div className="absolute inset-x-0 top-0 h-px brand-gradient opacity-60" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo size="lg" asLink={false} variant="light" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-primary-foreground/75">
              {salonInfo.tagline} {salonInfo.subheadline}
            </p>
            <div className="mt-6 flex gap-5 text-sm">
              {salonInfo.social.instagram && (
                <a
                  href={salonInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-light transition-colors hover:text-gold"
                >
                  Instagram
                </a>
              )}
              {salonInfo.social.facebook && (
                <a
                  href={salonInfo.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-light transition-colors hover:text-gold"
                >
                  Facebook
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
              Visit Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                <span>
                  {salonInfo.address}
                  <br />
                  {salonInfo.city}, {salonInfo.province} {salonInfo.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-gold" />
                <a
                  href={`tel:${salonInfo.phone.replace(/\D/g, "")}`}
                  className="transition-colors hover:text-gold-light"
                >
                  {salonInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${salonInfo.email}`}
                  className="transition-colors hover:text-gold-light"
                >
                  {salonInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-gold/20" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-primary-foreground/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {salonInfo.name}. All rights
            reserved.
          </p>
          <p className="tracking-wide text-gold-light/80">Calgary, Alberta</p>
        </div>
      </div>
    </footer>
  );
}