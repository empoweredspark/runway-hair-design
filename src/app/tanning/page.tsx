import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tanning Services",
  description:
    "Custom airbrush spray tanning at Runway Hair Design in Calgary and Strathmore. Natural-looking, streak-free tans by our trained technicians. Perfect for every skin tone and occasion.",
};

const tanningServices = [
  {
    name: "Signature Custom Spray Tan",
    duration: "45 min",
    desc: "Our most popular service. A full-body, customized airbrush tan using premium, skin-friendly formulas. Choose from light, medium, or deep for a natural, sun-kissed glow that develops beautifully.",
    benefits: "Flawless coverage, no orange tones, lasts 7–10 days",
  },
  {
    name: "Express Face & Body Tan",
    duration: "30 min",
    desc: "Focused application for face, neck, décolleté, arms and legs. Ideal for last-minute events or maintenance between full tans.",
    benefits: "Quick, targeted glow for photos and special occasions",
  },
  {
    name: "Bridal & Event Tanning",
    duration: "60 min",
    desc: "Premium bridal tanning experience with a pre-tan consultation, custom shade matching, and touch-up guidance for your big day or important event. Includes aftercare kit.",
    benefits: "Perfect for weddings, formals, photoshoots, and vacations",
  },
  {
    name: "Tanning Membership",
    duration: "Ongoing",
    desc: "Maintain your glow year-round with our monthly tanning membership. Includes one full-body tan per month plus discounts on additional services and retail products.",
    benefits: "Consistent colour, better value, priority booking",
  },
];

export default function TanningPage() {
  return (
    <>
      <PageHero
        eyebrow="Tanning"
        title="Custom Spray Tanning"
        description="Flawless, natural-looking colour for your skin — the perfect complement to beautiful hair. Available at both our Calgary and Strathmore locations."
      />

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Our custom airbrush tans are applied by trained technicians using
                high-quality, vegan-friendly solutions. Every tan is tailored to
                your skin tone, undertone, and lifestyle so the result looks
                like you — just sun-kissed.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {[
              "No orange, no streaks — just even, natural colour",
              "DHA-based formulas that are kind to skin",
              "Shades matched perfectly to you",
              "Develops in 4–8 hours, lasts up to 10 days",
              "Safe for sensitive skin and all skin tones",
              "Great for men and women",
            ].map((point, i) => (
              <FadeIn key={i} delay={i * 30}>
                <div className="flex items-start gap-3 rounded-xl border border-gold/15 bg-card px-5 py-4">
                  <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  <p className="text-sm text-muted-foreground">{point}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Our Tanning Menu"
              title="Services &amp; Packages"
              description="Choose the tan that fits your schedule and goals. All services include a pre-tan skin prep consultation."
            />
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {tanningServices.map((service, index) => (
              <FadeIn key={index} delay={index * 60}>
                <Card className="h-full border-gold/15 transition hover:border-gold/30">
                  <CardContent className="flex h-full flex-col p-8">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-heading text-2xl font-medium text-brand-purple">
                        {service.name}
                      </h3>
                      <span className="shrink-0 rounded-full border border-gold/30 px-3 py-0.5 text-xs font-medium text-gold-dark">
                        {service.duration}
                      </span>
                    </div>

                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.desc}
                    </p>

                    <div className="mt-6 border-t border-gold/15 pt-4">
                      <p className="text-xs font-semibold tracking-[0.15em] text-gold-dark uppercase">
                        BEST FOR
                      </p>
                      <p className="mt-1 text-sm text-foreground/80">
                        {service.benefits}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-3xl border border-gold/20 bg-card p-10 text-center md:p-14">
              <h2 className="font-heading text-3xl font-medium text-brand-purple">
                Prepare for Your Perfect Tan
              </h2>
              <div className="mt-8 grid gap-x-10 gap-y-6 text-left sm:grid-cols-2">
                {[
                  {
                    title: "Before Your Tan",
                    items: [
                      "Exfoliate 24 hours prior (no lotion or deodorant day-of)",
                      "Shave or wax at least 24 hrs before",
                      "Wear loose, dark clothing to your appointment",
                    ],
                  },
                  {
                    title: "After Your Tan",
                    items: [
                      "Avoid water, sweat, and tight clothing for 8+ hours",
                      "Moisturize daily to extend your glow",
                      "Use our recommended after-tan products",
                    ],
                  },
                ].map((col, i) => (
                  <div key={i}>
                    <p className="font-medium text-foreground">{col.title}</p>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      {col.items.map((item, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="text-gold-dark">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "brand", size: "lg" }),
                    "rounded-full px-10"
                  )}
                >
                  Book Your Tan
                </Link>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Available at both Calgary &amp; Strathmore studios
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-gold/20 bg-background py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <FadeIn>
            <p className="font-heading text-xl text-brand-purple">
              Pair your tan with a fresh cut or colour.
            </p>
            <p className="mt-2 text-muted-foreground">
              Many clients love booking a hair service and tanning appointment
              the same day.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "gold-outline", size: "lg" }),
                  "rounded-full px-8"
                )}
              >
                Explore Hair Services
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "rounded-full px-8"
                )}
              >
                Book Appointment
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
