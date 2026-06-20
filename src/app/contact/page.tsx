import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHero } from "@/components/layout/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/contact/contact-form";
import { salonInfo } from "@/lib/data/salon";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: `Book your appointment at ${salonInfo.name} in Calgary or Strathmore. Contact us by phone, email, or our online booking form.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Book Your Appointment"
        description="We'd love to welcome you at either our Calgary or Strathmore location. Reach out by phone, email, or fill out the form below and we'll confirm your booking within 24 hours."
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <FadeIn className="lg:col-span-2">
              <div className="space-y-6">
                <Card className="border-gold/20">
                  <CardContent className="space-y-6 p-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 size-5 shrink-0 text-gold-dark" />
                      <div>
                        <p className="font-medium text-foreground">Calgary Studio</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {salonInfo.address}
                          <br />
                          {salonInfo.city}, {salonInfo.province}{" "}
                          {salonInfo.postalCode}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 size-5 shrink-0 text-gold-dark" />
                      <div>
                        <p className="font-medium text-foreground">Phone</p>
                        <a
                          href={`tel:${salonInfo.phone.replace(/\D/g, "")}`}
                          className="mt-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {salonInfo.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 size-5 shrink-0 text-gold-dark" />
                      <div>
                        <p className="font-medium text-foreground">Email</p>
                        <a
                          href={`mailto:${salonInfo.email}`}
                          className="mt-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {salonInfo.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 size-5 shrink-0 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">Hours</p>
                        <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                          {salonInfo.hours.map((h) => (
                            <li key={h.day}>
                              <span className="font-medium text-foreground/80">
                                {h.day}:
                              </span>{" "}
                              {h.hours}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="rounded-xl border border-gold/15 bg-secondary/60 p-4 text-sm">
                  <p className="font-medium text-foreground">Strathmore Studio</p>
                  <p className="mt-1 text-muted-foreground">
                    105B 3rd Avenue, Strathmore, AB T1P 1K2
                  </p>
                  <a
                    href="tel:4035550198"
                    className="mt-1 inline-block text-gold-dark hover:underline"
                  >
                    (403) 555-0198
                  </a>
                  <div className="mt-2">
                    <Link
                      href="/strathmore"
                      className="text-xs font-medium text-brand-purple hover:text-gold-dark"
                    >
                      View Strathmore details →
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="lg:col-span-3">
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}