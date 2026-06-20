import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/lib/data/services";

export function ServicesSection() {
  return (
    <section className="relative w-full section-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Our Services"
            title="Tailored to You"
            description="Modern colour, precision cutting, and specialized texture care — every service is designed to complement your lifestyle and feel authentically you."
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index * 80}>
              <Card className="h-full border-gold/15 bg-card transition-all duration-300 hover:border-gold/40 hover:shadow-lg hover:shadow-brand-purple/5">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="mb-4 flex size-9 items-center justify-center rounded-full bg-brand-purple/8">
                    <Sparkles className="size-4 text-gold-dark" />
                  </div>
                  <h3 className="font-heading text-xl font-medium text-brand-purple">
                    {service.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={200}>
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-brand-purple transition-colors hover:text-gold-dark"
            >
              Explore All Services
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}