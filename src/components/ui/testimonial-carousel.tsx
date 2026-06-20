"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface Testimonial {
  quote: string;
  name: string;
  location?: string;
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => {
    const newIndex = current === 0 ? testimonials.length - 1 : current - 1;
    goTo(newIndex);
  };

  const next = () => {
    const newIndex = current === testimonials.length - 1 ? 0 : current + 1;
    goTo(newIndex);
  };

  const currentTestimonial = testimonials[current];

  return (
    <div className="testimonial-carousel relative mx-auto max-w-4xl px-4">
      <div className="relative overflow-hidden rounded-3xl border border-gold/15 bg-white/70 px-8 py-14 shadow-[0_30px_100px_-20px_rgb(76,13,116,0.1)] backdrop-blur-sm md:px-14 md:py-16">
        <div className="absolute left-8 top-8 text-gold/40">
          <Quote className="size-12" />
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
            transition={{ duration: 0.55, ease: [0.23, 1.0, 0.32, 1] }}
            className="relative pt-8"
          >
            <blockquote className="testimonial-quote">
              “{currentTestimonial.quote}”
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-px w-10 bg-gold/50" />
              <div>
                <p className="font-medium text-brand-purple">{currentTestimonial.name}</p>
                {currentTestimonial.location && (
                  <p className="text-sm text-gold-dark/80">{currentTestimonial.location}</p>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between px-2">
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === current 
                  ? "w-8 bg-gold-dark" 
                  : "w-1.5 bg-gold/30 hover:bg-gold/50"
              )}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={prev}
            className="flex size-11 items-center justify-center rounded-full border border-gold/30 bg-white text-gold-dark transition hover:border-gold hover:bg-cream hover:text-brand-purple"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            onClick={next}
            className="flex size-11 items-center justify-center rounded-full border border-gold/30 bg-white text-gold-dark transition hover:border-gold hover:bg-cream hover:text-brand-purple"
            aria-label="Next testimonial"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

