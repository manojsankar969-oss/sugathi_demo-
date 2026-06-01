import { amenities } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
import { DynamicIcon } from "../ui/DynamicIcon";
import { Reveal } from "../../hooks/useAnimations";

export function Amenities() {
  return (
    <section id="amenities" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Amenities"
            title="Premium Facilities at Your Fingertips"
            subtitle="From high-speed WiFi to biometric security — every detail is designed for your comfort and peace of mind."
          />
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
          {amenities.map((item, i) => (
            <Reveal key={item.name} delay={(i % 8) * 0.05}>
              <div className="group flex flex-col items-center rounded-2xl bg-white p-5 text-center card-shadow transition-all duration-300 hover:-translate-y-1 hover:bg-brand-600 hover:card-shadow-hover">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-white/20 group-hover:text-white">
                  <DynamicIcon name={item.icon} className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-ink transition-colors group-hover:text-white">
                  {item.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
