import { landmarks } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
import { DynamicIcon } from "../ui/DynamicIcon";
import { Reveal } from "../../hooks/useAnimations";

export function NearbyLandmarks() {
  return (
    <section id="location" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Prime Location"
            title="Everything You Need, Minutes Away"
            subtitle="Strategically located in TNGOs Colony, Financial District — near Q-City with seamless connectivity to IT parks, metro, hospitals, and essentials."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {landmarks.map((place, i) => (
            <Reveal key={place.name} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-2xl bg-white p-5 card-shadow transition-all duration-300 hover:-translate-y-1 hover:card-shadow-hover">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <DynamicIcon name={place.icon} className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                    {place.type}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-ink">{place.name}</h3>
                <div className="mt-auto flex items-center gap-4 pt-4 text-sm">
                  <span className="font-semibold text-brand-600">{place.distance}</span>
                  <span className="text-muted">· {place.time}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
