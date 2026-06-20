"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getEffectiveStylist } from "@/lib/stylist-data";
import { salonInfo } from "@/lib/data/salon";
import { cn } from "@/lib/utils";
import type { Stylist } from "@/types";

interface StylistPageProps {
  params: Promise<{ slug: string }>;
}

export default function StylistPage({ params }: StylistPageProps) {
  const [stylist, setStylist] = useState<Stylist | null>(null);
  const [slug, setSlug] = useState<string>("");

  useEffect(() => {
    async function load() {
      const p = await params;
      const s = p.slug;
      setSlug(s);
      const effective = getEffectiveStylist(s);
      setStylist(effective || null);
    }
    load();
  }, [params]);

  if (stylist === null && slug) {
    // still loading or not found
  }

  if (stylist === null) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-muted-foreground">Loading stylist...</div>
      </div>
    );
  }

  if (!stylist) {
    notFound();
  }

  return (
    <>
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/#team"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold-dark"
          >
            <ArrowLeft className="size-4" />
            Back to Owners
          </Link>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-gold/25">
                <Image
                  src={stylist.imageUrl}
                  alt={stylist.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="text-xs font-semibold tracking-[0.25em] text-gold-dark uppercase">
                {stylist.title}
              </p>
              <h1 className="mt-2 font-heading text-4xl font-medium text-brand-purple sm:text-5xl">
                {stylist.name}
              </h1>
              <p className="mt-2 text-sm text-gold-dark">
                {stylist.pronouns} · {stylist.yearsExperience}+ years of
                experience
              </p>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                {stylist.bio}
              </p>
              <div className="mt-6">
                <p className="text-sm font-medium text-foreground">
                  Specialties
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {stylist.specialties.map((s) => (
                    <Badge key={s} variant="gold">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
              <Link
                href={stylist.bookingUrl}
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "mt-8 rounded-full px-8"
                )}
              >
                Book with {stylist.name.split(" ")[0]}
              </Link>
            </FadeIn>
          </div>

          {stylist.galleryUrls.length > 0 && (
            <FadeIn>
              <div className="mt-24">
                <div className="flex items-center gap-4">
                  <span className="gold-divider" />
                  <h2 className="font-heading text-2xl font-medium text-brand-purple sm:text-3xl">
                    Portfolio
                  </h2>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {stylist.galleryUrls.map((url, i) => (
                    <div
                      key={url}
                      className="group relative aspect-square overflow-hidden rounded-xl ring-1 ring-gold/20 transition-all hover:ring-gold/50 hover:shadow-lg"
                    >
                      <Image
                        src={url}
                        alt={`${stylist.name} portfolio work ${i + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      <section className="section-cream border-t border-gold/20 py-16 text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-muted-foreground">
            Visit {salonInfo.name} in {salonInfo.city} for your next
            transformation.
          </p>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "brand" }),
              "mt-6 rounded-full px-8"
            )}
          >
            Book Now
          </Link>
        </div>
      </section>
    </>
  );
}