import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { salonInfo } from "@/lib/data/salon";
import { cn } from "@/lib/utils";

export function BookingCtaSection() {
  return (
    <section className="relative w-full overflow-hidden py-20 lg:py-28">
      <div className="absolute inset-0 brand-gradient" />
      <div className="absolute inset-0 bg-brand-purple/15" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Ready for Your Transformation?"
              title="Hair That Feels Like You"
              description="Book with our Goldwell-certified owners for dimensional colour, precision cutting, and personalized transformations designed around your lifestyle."
              light
            />
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "gold", size: "lg" }),
                  "rounded-full px-10 text-sm font-semibold tracking-wide shadow-lg"
                )}
              >
                Book Now
              </Link>
              <a
                href={`tel:${salonInfo.phone.replace(/\D/g, "")}`}
                className={cn(
                  buttonVariants({ variant: "gold-outline", size: "lg" }),
                  "rounded-full border-[#FDF9F3]/40 px-8 text-sm font-semibold tracking-wide text-[#FDF9F3] hover:border-[#FDF9F3] hover:bg-[#FDF9F3]/10"
                )}
              >
                {salonInfo.phone}
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}