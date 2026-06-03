import { MapPin, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { business } from "../../data/business";
import { WhatsAppButton } from "../ui/WhatsAppButton";
import { getPhoneUrl } from "../../data/business";
import { InteractiveWaves } from "../ui/InteractiveWaves";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=85"
          alt={`${business.fullName} - Premium ladies PG in ${business.address.city}`}
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="hero-gradient absolute inset-0" />
        <InteractiveWaves lineColor="rgba(45, 212, 191, 0.2)" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white">
              <Shield className="h-4 w-4 text-brand-300" />
              Women Only · Professionally Managed
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {business.tagline}
          </h1>

          <div className="mt-4 flex items-center gap-2 text-stone-300">
            <MapPin className="h-5 w-5 shrink-0 text-brand-300" />
            <span className="text-sm sm:text-base">{business.address.line2}, {business.address.city}</span>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <WhatsAppButton size="lg" />
            <a
              href={getPhoneUrl()}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:-translate-y-0.5"
            >
              Schedule a Visit
            </a>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
