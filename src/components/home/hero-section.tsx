import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { salonInfo } from "@/lib/data/salon";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative isolate w-full min-h-[min(88vh,900px)]">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
          alt="Runway Hair Design boutique salon in Calgary"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(76,13,116,0.92) 0%, rgba(76,13,116,0.78) 45%, rgba(76,13,116,0.35) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(76,13,116,0.85) 0%, transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            background:
              "linear-gradient(135deg, transparent 40%, rgba(194,146,74,0.35) 100%)",
          }}
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 z-[1] h-[400px] w-[400px] rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, #D2A750 0%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto flex min-h-[min(88vh,900px)] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000 fill-mode-both">
          <div className="mb-6 flex items-center gap-4">
            <span
              className="h-px w-12"
              style={{
                background: "linear-gradient(to right, #C2924A, #D2A750)",
              }}
            />
            <p className="text-xs font-semibold tracking-[0.3em] text-[#D2A750] uppercase">
              Goldwell-Certified · Calgary &amp; Strathmore
            </p>
          </div>

          <h1
            className="font-heading text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{
              background: "linear-gradient(to right, #FDF9F3, #D2A750, #FDF9F3)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {salonInfo.name}
          </h1>

          <p className="mt-5 font-heading text-2xl font-medium italic text-[#D2A750] sm:text-3xl lg:text-4xl">
            {salonInfo.tagline}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FDF9F3]/90 sm:text-lg">
            {salonInfo.subheadline}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "brand", size: "lg" }),
                "rounded-full px-8 text-sm font-semibold tracking-wide shadow-lg"
              )}
            >
              Book Now
            </Link>
            <Link
              href="/#team"
              className={cn(
                buttonVariants({ variant: "gold-outline", size: "lg" }),
                "rounded-full border-[#D2A750]/70 px-8 text-sm font-semibold tracking-wide text-[#D2A750] hover:border-[#C2924A] hover:bg-[#C2924A]/15 hover:text-[#FDF9F3]"
              )}
            >
              Meet Our Stylists
            </Link>
          </div>
        </div>

        <div className="absolute right-8 bottom-8 hidden items-center gap-3 text-xs tracking-[0.2em] text-[#D2A750]/80 uppercase lg:flex">
          <span className="h-px w-12 bg-[#C2924A]/60" />
          Scroll to explore
        </div>
      </div>
    </section>
  );
}