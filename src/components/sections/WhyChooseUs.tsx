import { whyChooseUs, business } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
import { DynamicIcon } from "../ui/DynamicIcon";
import { Reveal, AnimatedCounter } from "../../hooks/useAnimations";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Everything You Need for Comfortable Living"
            subtitle="Owner-managed care with premium amenities — because your second home should feel like a sanctuary."
          />
        </Reveal>

        <div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { value: business.stats.residents, suffix: "+", label: "Happy Residents" },
            { value: business.stats.years, suffix: "+", label: "Years of Trust" },
            { value: business.stats.rooms, suffix: "", label: "Premium Rooms" },
            { value: business.stats.satisfaction, suffix: "%", label: "Satisfaction Rate" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="rounded-2xl bg-white p-6 text-center card-shadow">
                <p className="font-display text-3xl font-bold text-brand-700 md:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="group h-full rounded-2xl bg-white p-6 card-shadow transition-all duration-500 hover:-translate-y-2 hover:card-shadow-hover">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <DynamicIcon name={item.icon} className="h-7 w-7" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
