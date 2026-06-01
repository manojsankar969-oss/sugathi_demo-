import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { reviews, business } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../../hooks/useAnimations";

export function ResidentExperience() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="bg-brand-900 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Resident Experience"
            title="Trusted by Women Who Call It Home"
            subtitle={`${business.rating}★ rated on Google — hear from residents who chose Sugathi HomeTel PG for comfort, safety, and community.`}
            light
          />
        </Reveal>

        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl bg-white/10 p-8 backdrop-blur-sm md:p-12"
            >
              <Quote className="h-10 w-10 text-brand-400 opacity-60" />
              <p className="mt-4 font-display text-xl leading-relaxed text-white md:text-2xl">
                "{reviews[current].text}"
              </p>
              <div className="mt-8 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{reviews[current].name}</p>
                  <p className="text-sm text-brand-200">{reviews[current].role}</p>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: reviews[current].rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrent((c) => (c - 1 + reviews.length) % reviews.length)}
              className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? "w-8 bg-brand-400" : "w-2 bg-white/30"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent((c) => (c + 1) % reviews.length)}
              className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 0.1}>
              <div className="rounded-2xl bg-white p-6 card-shadow">
                <div className="flex gap-1">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-stone-600">"{review.text}"</p>
                <div className="mt-4 border-t border-stone-100 pt-4">
                  <p className="font-semibold text-ink">{review.name}</p>
                  <p className="text-xs text-muted">{review.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
