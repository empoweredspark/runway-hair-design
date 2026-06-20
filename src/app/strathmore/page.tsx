import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { LuxeAccordion, LuxeAccordionItem } from "@/components/ui/luxe-accordion";
import { stylists } from "@/lib/data/stylists";
import type { Stylist } from "@/types";

export const metadata: Metadata = {
  title: "Strathmore",
  description:
    "Modern hair and tanning services, designed for your everyday lifestyle. Visit Runway Hair Design Strathmore at 510 AB-1, Suite D for personalized hair services and professional tanning.",
};

export default function StrathmorePage() {
  return (
    <>
      {/* DRAMATIC LOCATION HERO */}
      <section className="luxe-hero min-h-[88vh]">
        <div 
          className="luxe-hero-bg" 
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=2000&q=90')" 
          }} 
        />
        <div className="luxe-hero-overlay" />

        <div className="luxe-hero-content px-6 pt-20 pb-16">
          <div className="mx-auto max-w-5xl">
            <div className="mb-5 inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs tracking-[3px] text-white/80 backdrop-blur">
              STRATHMORE, ALBERTA
            </div>

            <h1 className="luxe-hero-title">Strathmore</h1>
            <p className="luxe-hero-subtitle">Modern hair and tanning services, designed for your everyday lifestyle.</p>

            <p className="luxe-hero-description mt-6 max-w-xl">
              A welcoming boutique studio bringing the same refined Runway experience closer to home.
            </p>

            <div className="mt-10">
              <Link href="/contact" className="glowing-cta inline-block text-base">
                Book Your Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="premium-section">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <p className="text-[20px] leading-[1.7] text-muted-foreground">
              Runway Hair Design Strathmore is a boutique space offering personalized hair services 
              alongside professional tanning. Our focus is on delivering results that feel effortless, 
              natural, and tailored to your lifestyle.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What to expect */}
      <section className="border-y border-gold/15 bg-[#f8f4ed] py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeIn>
            <div className="text-center">
              <div className="gold-divider mx-auto mb-7 w-16" />
              <h2 className="font-heading text-4xl tracking-[-0.02em] text-brand-purple">What to expect</h2>
            </div>
            <p className="mt-8 text-center text-xl leading-relaxed text-muted-foreground">
              Every appointment begins with a personalized consultation to understand your hair, 
              your goals, and your lifestyle. From there, our stylists create a look that feels 
              effortless, wearable, and uniquely yours.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services — Elegant Accordion */}
      <section className="premium-section">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className="text-xs tracking-[0.2em] text-gold-dark">AT THIS LOCATION</p>
            <h2 className="mt-2 font-heading text-4xl tracking-tight text-brand-purple">Services in Strathmore</h2>
          </div>

          <div className="mt-12">
            <LuxeAccordion>
              <LuxeAccordionItem title="Dimensional Colour" defaultOpen>
                Rich tones, colour correction, and full transformations tailored to your features.
              </LuxeAccordionItem>
              <LuxeAccordionItem title="Signature Blonde Work">
                Custom blonding, balayage, and lived-in colour designed for dimension and longevity.
              </LuxeAccordionItem>
              <LuxeAccordionItem title="Precision Cutting">
                Modern cuts designed for movement, shape, and effortless styling.
              </LuxeAccordionItem>
              <LuxeAccordionItem title="Texture & Curl Care">
                Specialized services for curly, wavy, and natural texture hair.
              </LuxeAccordionItem>
            </LuxeAccordion>
          </div>

          <div className="mt-8 text-center">
            <Link href="/services" className="group inline-flex items-center gap-2 text-sm tracking-wide text-brand-purple hover:text-gold-dark">
              View full service menu <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </Link>
            <span className="mx-3 text-gold/40">•</span>
            <Link href="/tanning" className="group inline-flex items-center gap-2 text-sm tracking-wide text-brand-purple hover:text-gold-dark">
              Explore tanning services
            </Link>
          </div>
        </div>
      </section>

      {/* Visit Us — Address + Elegant Accordions + Interactive Map */}
      <section className="border-t border-gold/15 bg-[#f8f4ed] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="gold-divider mx-auto mb-6 w-16" />
            <h2 className="font-heading text-4xl tracking-[-0.02em] text-brand-purple">Visit Us!</h2>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            {/* Info + Accordions */}
            <div className="space-y-6">
              <FadeIn>
                <div className="premium-card p-8">
                  <div className="flex items-start gap-4">
                    <MapPin className="mt-1 size-5 text-gold-dark" />
                    <div>
                      <div className="text-xs tracking-widest text-gold-dark">ADDRESS</div>
                      <div className="mt-2 text-xl leading-tight text-foreground">
                        510 AB-1, Suite D<br />Strathmore, AB T1P 1M6
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <LuxeAccordion>
                <LuxeAccordionItem title="Hours of Operation">
                  <div className="space-y-2 pt-1 text-[15px]">
                    <div className="flex justify-between"><span>Tuesday – Thursday</span> <span className="font-medium text-foreground">9:00 AM – 7:00 PM</span></div>
                    <div className="flex justify-between"><span>Friday</span> <span className="font-medium text-foreground">9:00 AM – 5:00 PM</span></div>
                    <div className="flex justify-between"><span>Saturday</span> <span className="font-medium text-foreground">9:00 AM – 3:00 PM</span></div>
                    <div className="flex justify-between text-muted-foreground/70"><span>Sunday &amp; Monday</span> <span>Closed</span></div>
                  </div>
                </LuxeAccordionItem>

                <LuxeAccordionItem title="Contact Information">
                  <div className="space-y-3 pt-1 text-[15px]">
                    <div>
                      <span className="text-gold-dark">Email: </span>
                      <a href="mailto:info@runwayhairdesign.ca" className="hover:text-brand-purple">info@runwayhairdesign.ca</a>
                    </div>
                    <div>
                      <span className="text-gold-dark">Phone: </span>
                      <a href="tel:4039836685" className="hover:text-brand-purple">403-983-6685</a>
                    </div>
                  </div>
                </LuxeAccordionItem>
              </LuxeAccordion>

              <div className="pt-4">
                <Link href="/contact" className="glowing-cta inline-block w-full text-center text-base sm:w-auto sm:px-16">
                  Book Now at Strathmore
                </Link>
              </div>
            </div>

            {/* Interactive Google Map */}
            <FadeIn delay={80}>
              <div>
                <div className="luxe-map-container aspect-[16/11]">
                  <iframe
                    title="Runway Hair Design Strathmore Location"
                    src="https://www.google.com/maps?q=510+AB-1,+Suite+D,+Strathmore,+AB+T1P+1M6&output=embed"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=510+AB-1,+Suite+D,+Strathmore,+AB+T1P+1M6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-xs tracking-widest text-gold-dark hover:text-brand-purple"
                >
                  OPEN IN GOOGLE MAPS <ArrowRight className="size-3" />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Our Strathmore Stylists */}
      <section className="border-t border-gold/20 py-16 section-cream">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-10">
            <div className="gold-divider mx-auto mb-4 w-16" />
            <h2 className="font-heading text-3xl tracking-tight text-brand-purple">Our Strathmore Stylists</h2>
            <p className="text-muted-foreground mt-2">The talented team serving the Strathmore community.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {["ksenija-sajkunovic", "mario-sajkunovic", "magdalena-sajkunovic", "brandi-romeo", "faith-connelly", "danika-belanger"].map((slug) => {
              const s = stylists.find((st: Stylist) => st.slug === slug);
              if (!s) return null;
              return (
                <Link key={slug} href={`/stylists/${slug}`} className="group block premium-card p-6 hover:border-gold/40 transition">
                  <div className="flex gap-4">
                    <div className="h-16 w-16 rounded-xl overflow-hidden ring-1 ring-gold/20 flex-shrink-0">
                      <img src={s.imageUrl} alt={s.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <div className="font-heading text-xl text-brand-purple group-hover:text-gold-dark transition">{s.name}</div>
                      <div className="text-sm text-gold-dark">{s.pronouns} · {s.title}</div>
                      <div className="mt-2 text-xs text-muted-foreground line-clamp-2">{s.bio}</div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link href="/contact" className="text-sm tracking-wide text-brand-purple hover:text-gold-dark">Book with any of our Strathmore team →</Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 text-center">
        <div className="mx-auto max-w-xl px-6">
          <FadeIn>
            <p className="font-heading text-3xl tracking-tight text-brand-purple">Ready to book your appointment?</p>
            <p className="mt-3 text-muted-foreground">We can’t wait to welcome you at our Strathmore location.</p>
            <Link href="/contact" className="glowing-cta mt-9 inline-block text-base">Book Now</Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
