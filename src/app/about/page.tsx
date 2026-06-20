import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { TestimonialCarousel } from "@/components/ui/testimonial-carousel";
import { salonInfo } from "@/lib/data/salon";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Runway",
  description:
    "Modern hair, personalized for you. Discover the story behind Runway Hair Design, our Goldwell Certified Master Colorists, and the elevated, personalized experience we create for every client in Calgary and Strathmore.",
};

const testimonials = [
  {
    quote: "Ksenija and Mario didn't just do my hair — they transformed how I feel about myself. The level of care, artistry, and precision is unlike anything I've experienced.",
    name: "Isabella Chen",
    location: "Calgary",
  },
  {
    quote: "The attention to my curly hair was extraordinary. Mario created a cut that finally works with my natural texture instead of against it. Worth every minute.",
    name: "Marcus Laurent",
    location: "Strathmore",
  },
  {
    quote: "I came in for a colour correction and left with the most beautiful, dimensional blonde I've ever had. The entire experience felt like a private luxury appointment.",
    name: "Sophia Patel",
    location: "Calgary",
  },
  {
    quote: "From the moment you walk in, everything feels intentional and elevated. My go-to for every important occasion and regular maintenance.",
    name: "Elena Voss",
    location: "Calgary",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* DRAMATIC PREMIUM HERO */}
      <section className="luxe-hero">
        <div 
          className="luxe-hero-bg" 
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1562322140-8baeececf3df?w=2000&q=90')" 
          }} 
        />
        <div className="luxe-hero-overlay" />
        
        <div className="luxe-hero-content px-6 pb-16 pt-20 text-center lg:pt-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-1.5 text-sm tracking-[0.2em] text-white/90 backdrop-blur-md">
              EST. 2011 · CALGARY &amp; STRATHMORE
            </div>

            <h1 className="luxe-hero-title">About Runway</h1>
            <p className="luxe-hero-subtitle">Modern hair, personalized for you.</p>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/90">
              A family-driven vision grown into one of the most refined salon experiences in Alberta.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className={cn(buttonVariants({ variant: "brand", size: "lg" }), "glowing-cta px-12 text-base")}
              >
                Book Your Appointment
              </Link>
              <Link
                href="#owners"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-3.5 text-sm font-medium tracking-wide text-white/90 backdrop-blur transition hover:bg-white/10 hover:text-white"
              >
                Meet the Owners
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 hidden -translate-x-1/2 lg:block">
          <div className="flex flex-col items-center text-[10px] tracking-[3px] text-white/60">
            SCROLL TO BEGIN <div className="mt-2 h-px w-8 bg-white/40" />
          </div>
        </div>
      </section>

      {/* Opening Story — generous whitespace */}
      <section className="premium-section">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <div className="gold-divider mx-auto mb-8 w-20" />
            <p className="text-[21px] leading-[1.65] tracking-[-0.01em] text-foreground">
              Runway Hair Design was built on a simple idea, that great hair should feel personal, 
              modern, and effortless. What started as a family-driven vision has grown into a space 
              where artistry and technique come together to create results that feel uniquely yours.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Expertise + Image — dramatic split */}
      <section className="border-y border-gold/20 bg-[#f8f4ed] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <FadeIn>
              <div className="max-w-lg">
                <div className="inline-block rounded-full border border-gold/30 bg-white px-5 py-1 text-xs font-semibold tracking-[0.18em] text-gold-dark">
                  EXPERTISE YOU CAN TRUST
                </div>
                <h2 className="mt-6 font-heading text-5xl tracking-[-0.03em] text-brand-purple">
                  Goldwell Certified<br />Master Colorists
                </h2>
                <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
                  With multiple Goldwell Certified Master Colorists on our team, we bring an elevated 
                  level of technical precision and colour expertise to every appointment, ensuring 
                  results that are not only beautiful, but long-lasting.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={120}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-gold/20">
                <img
                  src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1400&q=85"
                  alt="Runway Hair Design — luxurious modern salon interior"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-purple/40 via-brand-purple/10 to-transparent" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* What sets Runway apart */}
      <section className="premium-section">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <div className="gold-divider mx-auto mb-8 w-20" />
            <h2 className="font-heading text-4xl tracking-[-0.02em] text-brand-purple">What sets Runway apart</h2>
            <p className="mt-8 text-xl leading-relaxed text-muted-foreground">
              Every appointment begins with a personalized consultation, allowing us to understand 
              your hair, your lifestyle, and your goals. We don’t believe in one-size-fits-all services. 
              Every look is designed to enhance your natural features and fit seamlessly into your everyday life.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* MEET THE OWNERS — Premium cards with photos */}
      <section id="owners" className="border-y border-gold/20 bg-[#f8f4ed] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs tracking-[0.2em] text-gold-dark">THE TEAM BEHIND THE VISION</p>
            <h2 className="mt-3 font-heading text-5xl tracking-[-0.025em] text-brand-purple">Meet the Owners</h2>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {/* Ksenija — Premium Owner Card */}
            <FadeIn delay={40}>
              <div className="owner-card group flex flex-col md:flex-row">
                <div className="owner-photo relative h-72 w-full md:h-auto md:w-5/12 lg:w-2/5">
                  <img 
                    src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=900&q=85" 
                    alt="Ksenija Sajkunovic, Goldwell Certified Master Colorist"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-brand-purple/70 to-transparent" />
                  <div className="absolute bottom-5 left-5 text-white">
                    <div className="text-[10px] tracking-[2px] text-gold-light/90">GOLDWELL CERTIFIED</div>
                    <div className="text-xl font-medium tracking-tight">25+ YEARS</div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-9">
                  <div>
                    <div className="font-heading text-3xl tracking-[-0.02em] text-brand-purple">Ksenija Sajkunovic</div>
                    <div className="mt-1 flex items-center gap-2 text-sm">
                      <span className="text-gold-dark">She/Her</span>
                      <span className="text-gold/60">•</span>
                      <span className="tracking-widest text-xs text-muted-foreground">OWNER &amp; STYLIST</span>
                    </div>
                  </div>

                  <div className="mt-6 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    Ksenija Sajkunovic is a Goldwell Certified Master Colorist with over 25 years of experience. 
                    Trained in Croatia, she brings a refined European approach to colour, texture, and styling. 
                    Known for her expertise in blonding, curly hair, and creative colour, she combines technical 
                    precision with a deeply personalized approach to every client.
                  </div>

                  <Link 
                    href="/stylists/ksenija-sajkunovic" 
                    className="mt-8 inline-flex items-center text-sm font-medium text-brand-purple hover:text-gold-dark"
                  >
                    View Ksenija’s Portfolio →
                  </Link>
                </div>
              </div>
            </FadeIn>

            {/* Mario — Premium Owner Card */}
            <FadeIn delay={120}>
              <div className="owner-card group flex flex-col md:flex-row">
                <div className="owner-photo relative h-72 w-full md:h-auto md:w-5/12 lg:w-2/5">
                  <img 
                    src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=900&q=85" 
                    alt="Mario Sajkunovic, Goldwell Artist and Educator"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-brand-purple/70 to-transparent" />
                  <div className="absolute bottom-5 left-5 text-white">
                    <div className="text-[10px] tracking-[2px] text-gold-light/90">GOLDWELL ARTIST &amp; EDUCATOR</div>
                    <div className="text-xl font-medium tracking-tight">25+ YEARS</div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-9">
                  <div>
                    <div className="font-heading text-3xl tracking-[-0.02em] text-brand-purple">Mario Sajkunovic</div>
                    <div className="mt-1 flex items-center gap-2 text-sm">
                      <span className="text-gold-dark">He/Him</span>
                      <span className="text-gold/60">•</span>
                      <span className="tracking-widest text-xs text-muted-foreground">OWNER &amp; STYLIST</span>
                    </div>
                  </div>

                  <div className="mt-6 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    Mario Sajkunovic is a Goldwell Artist and Educator with over 25 years of experience. 
                    Specializing in natural wavy and curly hair, textured creative cutting, and multidimensional 
                    coloring, he brings both technical expertise and artistic vision to his work. Refining his 
                    craft in Croatia, he has been bringing a touch of European sophistication to his work in 
                    Canada since 2011.
                  </div>

                  <Link 
                    href="/stylists/mario-sajkunovic" 
                    className="mt-8 inline-flex items-center text-sm font-medium text-brand-purple hover:text-gold-dark"
                  >
                    View Mario’s Portfolio →
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* The Runway Experience */}
      <section className="premium-section">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <div className="gold-divider mx-auto mb-8 w-20" />
            <h2 className="font-heading text-4xl tracking-[-0.02em] text-brand-purple">The Runway Experience</h2>
            <p className="mt-8 text-xl leading-relaxed text-muted-foreground">
              From consultation to final result, every detail is designed to create a seamless and elevated 
              salon experience. Our goal is simple, to make you feel confident, comfortable, and completely yourself.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* TESTIMONIAL CAROUSEL — Premium & Elegant */}
      <section className="border-y border-gold/15 bg-[#f8f4ed] py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark">CLIENT VOICES</p>
            <h3 className="mt-3 font-heading text-4xl tracking-tight text-brand-purple">What our clients say</h3>
          </div>

          <div className="mt-12">
            <TestimonialCarousel testimonials={testimonials} />
          </div>
        </div>
      </section>

      {/* Final Strong CTA */}
      <section className="py-20 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <FadeIn>
            <p className="font-heading text-3xl tracking-tight text-brand-purple">{salonInfo.tagline}</p>
            <p className="mt-3 text-muted-foreground">{salonInfo.subheadline}</p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="glowing-cta text-base"
              >
                Book Your Appointment
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "gold-outline", size: "lg" }),
                  "rounded-full border-gold/70 px-10 text-sm font-medium tracking-wider"
                )}
              >
                Explore Services
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
