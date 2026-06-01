import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { business, getGoogleMapsUrl, getMapEmbedUrl, getPhoneUrl } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../../hooks/useAnimations";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact Us"
            title="Visit Us or Reach Out Anytime"
            subtitle="We're here to help you find your perfect room. Schedule a visit or send a WhatsApp message for instant responses."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-6">
              <div className="rounded-2xl bg-white p-6 card-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">Address</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {business.address.line1}
                      <br />
                      {business.address.line2}
                      <br />
                      {business.address.city}, {business.address.state} {business.address.pincode}
                    </p>
                    <a
                      href={getGoogleMapsUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-6 card-shadow">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-ink">Phone</h3>
                      <a href={getPhoneUrl()} className="mt-1 block text-sm font-semibold text-brand-600">
                        {business.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 card-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">Business Hours</h3>
                    <p className="mt-1 text-sm font-semibold text-brand-600">{business.hours.label}</p>
                    <p className="text-sm text-muted">{business.hours.schedule}</p>
                    <p className="mt-1 text-xs text-muted">{business.hours.detail}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="overflow-hidden rounded-3xl card-shadow">
              <iframe
                title={`${business.name} location on Google Maps`}
                src={getMapEmbedUrl()}
                width="100%"
                height="100%"
                style={{ minHeight: "450px", border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[450px] w-full"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
