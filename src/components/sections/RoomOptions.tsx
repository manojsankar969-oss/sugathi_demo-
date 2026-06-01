import { useState } from "react";
import { Check, Crown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppUrl, roomVariants, rooms } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../../hooks/useAnimations";
import { WhatsAppCTA } from "../ui/WhatsAppButton";

function RoomCard({ room }: { room: (typeof rooms)[number] }) {
  const [activeVariant, setActiveVariant] = useState<"regular" | "premium">("regular");
  const variant = room.variants.find((v) => v.type === activeVariant)!;
  const variantMeta = roomVariants[activeVariant];

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-stone-100 bg-surface card-shadow transition-all duration-500 hover:-translate-y-2 hover:card-shadow-hover">
      <div className="relative h-48 overflow-hidden">
        <img
          src={`https://images.unsplash.com/photo-${room.image}?w=600&q=80`}
          alt={room.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {room.badge && (
          <span
            className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${
              room.badge === "Most Popular"
                ? "bg-gold-500 text-white"
                : room.badge === "Limited"
                  ? "bg-stone-800 text-white"
                  : "bg-brand-600 text-white"
            }`}
          >
            {room.badge}
          </span>
        )}
        {activeVariant === "premium" && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-white">
            <Crown className="h-3 w-3" />
            Premium
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div>
          <h3 className="font-display text-xl font-bold text-ink">{room.name}</h3>
          <p className="text-sm text-muted">{room.sharing}</p>
          <p className="mt-1 text-sm font-medium text-brand-600">{room.occupancy}</p>
        </div>

        <div className="mt-4 flex rounded-xl bg-stone-100 p-1">
          {(["regular", "premium"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setActiveVariant(type)}
              className={`relative flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
                activeVariant === type ? "text-white" : "text-stone-600 hover:text-stone-800"
              }`}
            >
              {activeVariant === type && (
                <motion.span
                  layoutId={`variant-${room.id}`}
                  className={`absolute inset-0 rounded-lg ${
                    type === "premium" ? "bg-gold-500" : "bg-brand-600"
                  }`}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 inline-flex items-center justify-center gap-1">
                {type === "premium" && <Crown className="h-3.5 w-3.5" />}
                {roomVariants[type].label}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeVariant}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-4 flex flex-1 flex-col"
          >
            <p className="text-xs text-muted">{variantMeta.description}</p>

            <div className="mt-3 flex items-baseline justify-between">
              <p
                className={`font-display text-2xl font-bold ${
                  activeVariant === "premium" ? "text-gold-600" : "text-brand-700"
                }`}
              >
                {variant.price}
              </p>
              <p className="text-xs text-muted">{variant.priceNote}</p>
            </div>

            <ul className="mt-4 flex-1 space-y-2">
              {variant.facilities.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-stone-600">
                  <Check
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      activeVariant === "premium" ? "text-gold-500" : "text-brand-500"
                    }`}
                  />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={getWhatsAppUrl(
                `Hi, I am interested in the ${variantMeta.label} ${room.name} (${room.sharing}) at Sugathi HomeTel PG. Could you please share room details and move-in information?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 block w-full rounded-full py-3.5 text-center text-sm font-semibold text-white transition-all hover:-translate-y-0.5 ${
                activeVariant === "premium"
                  ? "bg-gold-500 hover:bg-gold-600 shadow-lg shadow-gold-500/25"
                  : "bg-brand-600 hover:bg-brand-700"
              }`}
            >
              Enquire Now
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function RoomOptions() {
  return (
    <section id="rooms" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Room Options"
            title="Choose Your Perfect Space"
            subtitle="Every sharing type comes in Regular and Premium variants — pick the comfort level that fits your lifestyle and budget."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {rooms.map((room, i) => (
            <Reveal key={room.id} delay={i * 0.1}>
              <RoomCard room={room} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <WhatsAppCTA />
        </Reveal>
      </div>
    </section>
  );
}
