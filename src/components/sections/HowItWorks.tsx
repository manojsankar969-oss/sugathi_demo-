import { howItWorks } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../../hooks/useAnimations";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="Move In Within Days"
            subtitle="A simple, transparent process from enquiry to settling in — no complicated booking systems."
          />
        </Reveal>

        <div className="relative">
          <div className="absolute left-8 top-0 hidden h-full w-0.5 bg-brand-200 md:left-1/2 md:block md:-translate-x-1/2" />

          <div className="space-y-8 md:space-y-12">
            {howItWorks.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.1}>
                <div
                  className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 md:text-right">
                    <div
                      className={`rounded-2xl bg-white p-6 card-shadow md:inline-block md:max-w-md md:text-left ${
                        i % 2 !== 0 ? "md:ml-auto md:text-right" : ""
                      }`}
                    >
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
                        Step {step.step}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-ink">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted">{step.description}</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center self-start rounded-2xl bg-brand-600 font-display text-2xl font-bold text-white shadow-lg shadow-brand-600/30 md:self-center">
                    {step.step}
                  </div>

                  <div className="hidden flex-1 md:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
