import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { stylists } from "@/lib/data/stylists";

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative w-full scroll-mt-20 bg-background py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Meet the Owners"
            title="Ksenija & Mario"
            description="Goldwell-certified owners and stylists with over 25 years of experience, bringing European training and artistry to Calgary since 2011."
          />
        </FadeIn>

        <div className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-2">
          {stylists.map((stylist, index) => (
            <FadeIn key={stylist.id} delay={index * 80}>
              <Link
                href={`/stylists/${stylist.slug}`}
                className="group block"
              >
                <div className="overflow-hidden rounded-2xl ring-1 ring-gold/20 transition-all duration-500 group-hover:ring-gold/50 group-hover:shadow-xl group-hover:shadow-brand-purple/10">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src={stylist.imageUrl}
                      alt={`${stylist.name}, ${stylist.title}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(76,13,116,0.85) 0%, rgba(76,13,116,0.15) 55%, transparent 100%)",
                      }}
                    />

                    <div className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full border border-gold/40 bg-brand-purple/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      <ArrowUpRight className="size-4 text-gold-light" />
                    </div>

                    <div className="absolute right-0 bottom-0 left-0 p-5">
                      <div
                        className="mb-3 h-px w-10 transition-all duration-300 group-hover:w-16"
                        style={{
                          background: "linear-gradient(to right, #C2924A, #D2A750)",
                        }}
                      />
                      <h3 className="font-heading text-xl font-medium text-[#FDF9F3]">
                        {stylist.name}
                      </h3>
                      <p className="mt-1 text-xs tracking-wide text-[#D2A750]/90">
                        {stylist.pronouns}
                      </p>
                      <p className="mt-1 text-xs tracking-wide text-[#D2A750] uppercase">
                        {stylist.title}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 px-1">
                  <div className="flex flex-wrap gap-1.5">
                    {stylist.specialties.slice(0, 3).map((specialty) => (
                      <Badge
                        key={specialty}
                        variant="gold"
                        className="text-xs font-normal"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                  <p className="mt-3 text-xs font-medium tracking-wide text-gold-dark uppercase">
                    View Portfolio &rarr;
                  </p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}