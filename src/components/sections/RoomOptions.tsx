import { Check, Crown } from "lucide-react";
import { motion } from "framer-motion";
import { getWhatsAppUrl, roomVariants, rooms, premiumSpaces } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../../hooks/useAnimations";
import { WhatsAppCTA } from "../ui/WhatsAppButton";

type RoomVariantType = "regular" | "premium";

function RoomCard({ room, variantType }: { room: (typeof rooms)[number]; variantType: RoomVariantType }) {
  const variant = room.variants.find((v) => v.type === variantType)!;
  const variantMeta = roomVariants[variantType];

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
        {variantType === "premium" && (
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

        <div className="mt-4">
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
            variantType === "premium" ? "bg-gold-100 text-gold-700" : "bg-stone-100 text-stone-700"
          }`}>
            {variantMeta.label}
          </span>
          <p className="mt-3 text-xs text-muted">{variantMeta.description}</p>
        </div>

        <div className="mt-6 flex items-baseline justify-between">
          <p className={`font-display text-2xl font-bold ${variantType === "premium" ? "text-gold-600" : "text-brand-700"}`}>
            {variant.price}
          </p>
          <p className="text-xs text-muted">{variant.priceNote}</p>
        </div>

        <ul className="mt-4 flex-1 space-y-2">
          {variant.facilities.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-stone-600">
              <Check
                className={`mt-0.5 h-4 w-4 shrink-0 ${variantType === "premium" ? "text-gold-500" : "text-brand-500"}`}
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
            variantType === "premium"
              ? "bg-gold-500 hover:bg-gold-600 shadow-lg shadow-gold-500/25"
              : "bg-brand-600 hover:bg-brand-700"
          }`}
        >
          Enquire Now
        </a>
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
            subtitle="Regular sharing rooms first, then premium spaces with full flat-style comfort."
          />
        </Reveal>

        <div className="mt-12 space-y-16">
          <div>
            <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-stone-200 bg-stone-50 p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-600">Regular Sharing</p>
                <h2 className="mt-3 text-3xl font-bold text-ink">Affordable shared rooms</h2>
                <p className="mt-3 max-w-2xl text-sm text-stone-600">
                  Choose from single, double, triple, or four sharing rooms with essential amenities, secure access, and easy value living.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {rooms.map((room) => (
                <Reveal key={room.id}>
                  <RoomCard room={room} variantType="regular" />
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-gold-200 bg-gold-50 p-8">
              <div className="flex flex-col gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white">
                  <Crown className="h-4 w-4" />
                  Premium Spaces
                </span>
                <h2 className="text-3xl font-bold text-ink">3BHK flat with kitchen and living room</h2>
                <p className="max-w-2xl text-sm text-stone-600">
                  Premium accommodation is offered as a full 3BHK flat with separate kitchen, living room, and premium furnishings — ideal for guests who want flat-style comfort.
                </p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {premiumSpaces.map((room) => (
                <Reveal key={room.id}>
                  <RoomCard room={room} variantType="premium" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-16">
          <WhatsAppCTA />
        </Reveal>
      </div>
    </section>
  );
}
