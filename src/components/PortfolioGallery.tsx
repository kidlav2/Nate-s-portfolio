import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { type GalleryCategory, filterGalleryImages, galleryImages } from "@/lib/gallery";
import { cn } from "@/lib/utils";

const categories: GalleryCategory[] = ["All", "Cars", "Motorcycles"];

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const filteredImages = useMemo(() => filterGalleryImages(galleryImages, activeCategory), [activeCategory]);
  const activeImage = activeIndex === null ? null : filteredImages[activeIndex];

  const moveLightbox = (direction: -1 | 1) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + direction + filteredImages.length) % filteredImages.length;
    });
  };

  return (
    <section id="work" className="bg-surface px-4 py-20 md:px-8 md:py-28" aria-labelledby="work-title">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">Selected frames</p>
            <h2 id="work-title" className="font-display text-4xl font-black uppercase leading-none md:text-6xl">
              Machines in motion
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Gallery filters">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "border px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  activeCategory === category
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground",
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.button
                layout
                key={image.id}
                onClick={() => setActiveIndex(index)}
                className="group relative aspect-[4/5] overflow-hidden bg-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:aspect-[5/6]"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.38, delay: index * 0.04 }}
              >
                <img src={image.imageUrl} alt={image.title} className="size-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" loading="lazy" />
                <div className="absolute inset-0 bg-card-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-display text-2xl font-black uppercase text-foreground">{image.title}</p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">{image.spec}</p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-accent">{image.location}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-background/95 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onPanEnd={(_, info) => {
              if (info.offset.x > 80) moveLightbox(-1);
              if (info.offset.x < -80) moveLightbox(1);
            }}
          >
            <button aria-label="Close lightbox" onClick={() => setActiveIndex(null)} className="absolute right-4 top-4 grid size-11 place-items-center border border-border bg-secondary text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <X className="size-5" />
            </button>
            <button aria-label="Previous image" onClick={() => moveLightbox(-1)} className="absolute left-4 top-1/2 hidden size-11 -translate-y-1/2 place-items-center border border-border bg-secondary text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:grid">
              <ChevronLeft className="size-5" />
            </button>
            <motion.img
              key={activeImage.id}
              src={activeImage.imageUrl}
              alt={activeImage.title}
              className="max-h-[78svh] w-full max-w-5xl object-contain grayscale"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            />
            <button aria-label="Next image" onClick={() => moveLightbox(1)} className="absolute right-4 top-1/2 hidden size-11 -translate-y-1/2 place-items-center border border-border bg-secondary text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:grid">
              <ChevronRight className="size-5" />
            </button>
            <div className="mt-4 w-full max-w-5xl font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <span className="text-foreground">{activeImage.title}</span> / {activeImage.spec} / Swipe to navigate
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
