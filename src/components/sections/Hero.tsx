import { Star, MapPin, Shield, Users } from "lucide-react";
import { motion } from "framer-motion";
import { business } from "../../data/business";
import { WhatsAppButton } from "../ui/WhatsAppButton";
import { getPhoneUrl } from "../../data/business";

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
            <span className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white">
              <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
              {business.rating} Google Rating
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {business.tagline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-200 sm:text-xl">
            Experience premium co-living in {business.address.line2} — safe, secure, and designed for working women & students near Hyderabad's IT hub.
          </p>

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

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:max-w-3xl"
        >
          {[
            { icon: Star, label: "Google Rating", value: `${business.rating}/5` },
            { icon: Users, label: "Room Options", value: "2–4 Share" },
            { icon: Shield, label: "Security", value: "24/7 CCTV" },
            { icon: MapPin, label: "Location", value: "Gachibowli" },
          ].map((badge) => (
            <div key={badge.label} className="glass-dark rounded-2xl p-4 text-center">
              <badge.icon className="mx-auto h-5 w-5 text-brand-300" />
              <p className="mt-2 font-display text-lg font-bold text-white">{badge.value}</p>
              <p className="text-xs text-stone-400">{badge.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
