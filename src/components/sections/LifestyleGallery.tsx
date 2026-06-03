import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { gallery } from "../../data/business";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, LazyImage } from "../../hooks/useAnimations";

export function LifestyleGallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Lifestyle Gallery"
            title="See Life at Sugathi HomeTel Premium Rooms"
            subtitle="A glimpse into the spaces where comfort meets community — clean rooms, modern common areas, and a welcoming atmosphere."
          />
        </Reveal>

        <div className="masonry-grid">
          {gallery.map((img, i) => (
            <Reveal key={img.src} delay={(i % 4) * 0.08}>
              <button
                onClick={() => setLightbox(i)}
                className="masonry-item group relative w-full overflow-hidden rounded-2xl card-shadow focus:outline-none focus:ring-2 focus:ring-brand-500"
                aria-label={`View ${img.alt}`}
              >
                <LazyImage
                  src={img.src}
                  alt={img.alt}
                  className={`aspect-[4/3] ${i % 3 === 0 ? "sm:aspect-[3/4]" : ""}`}
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex w-full items-center justify-between p-4">
                    <span className="text-sm font-medium text-white">{img.category}</span>
                    <ZoomIn className="h-5 w-5 text-white" />
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={gallery[lightbox].src.replace("w=800", "w=1200")}
              alt={gallery[lightbox].alt}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
