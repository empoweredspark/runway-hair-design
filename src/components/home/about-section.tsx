import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { salonInfo } from "@/lib/data/salon";
import { cn } from "@/lib/utils";

export function AboutSection() {
  return (
    <section className="relative w-full bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl ring-1 ring-gold/25">
              <Image
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80"
                alt="Runway Hair Design boutique salon"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(76,13,116,0.35) 0%, transparent 60%)",
                }}
              />
              <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-gold/30 bg-background/90 p-4 backdrop-blur-sm">
                <p className="font-heading text-sm font-medium text-brand-purple">
                  Calgary &amp; Strathmore
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Elevated, personalized hair &amp; tanning
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <SectionHeading
              eyebrow="About Us"
              title="Personalized Hair, Elevated"
              align="left"
              description={salonInfo.about}
            />
            <Link
              href="/about"
              className={cn(
                buttonVariants({ variant: "brand" }),
                "mt-8 inline-flex rounded-full px-8"
              )}
            >
              Learn More
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}