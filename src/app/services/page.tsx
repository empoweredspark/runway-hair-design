import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHero } from "@/components/layout/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { services } from "@/lib/data/services";
import { salonInfo } from "@/lib/data/salon";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore hair services at ${salonInfo.name} in Calgary and Strathmore — dimensional colour, precision cutting, texture care, and custom spray tanning.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Tailored Transformations"
        description="Modern colour, precision cutting, and specialized texture care — every service at Runway Hair Design is personalized to complement your lifestyle."
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service, index) => (
              <FadeIn key={service.id} delay={index * 80}>
                <Card className="h-full border-gold/15 transition-colors hover:border-gold/40 hover:shadow-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="font-heading text-xl font-medium text-brand-purple">
                      {service.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={200}>
            <div className="mt-16 rounded-2xl border border-gold/20 bg-secondary/50 p-8 text-center">
              <p className="text-muted-foreground">
                Every service begins with a personalized consultation. Contact us
                to book with Ksenija or Mario and discover the right approach for
                your hair.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-cream border-t border-gold/20 py-16 text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-heading text-xl font-medium text-brand-purple">
              {salonInfo.tagline}
            </p>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "brand" }),
                "mt-6 rounded-full px-8"
              )}
            >
              Book an Appointment
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}