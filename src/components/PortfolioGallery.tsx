import { useMemo, useRef, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import { X } from "lucide-react";
import { type GalleryProject, type ProjectCategory, filterGalleryProjects, galleryProjects } from "@/lib/gallery";
import { cn } from "@/lib/utils";

const categories: ProjectCategory[] = ["All", "Car", "Moto"];

const albumImageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({ opacity: 1, y: 0, transition: { duration: 0.36, delay: index * 0.05 } }),
};

function ProjectView({ project, onClose }: { project: GalleryProject; onClose: () => void }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;
    const lenis = new Lenis({ wrapper, content, lerp: 0.08, smoothWheel: true });
    let frame: number;
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);

  return (
    <motion.div
      ref={wrapperRef}
      className="fixed inset-0 z-50 overflow-y-auto bg-background"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div ref={contentRef}>
      <div className="sticky top-0 z-10 border-b border-border bg-background/95 px-4 py-4 backdrop-blur-xl md:px-8">
        <div className="mx-auto flex max-w-7xl items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">{project.category} / {project.location}</p>
            <h3 className="mt-2 font-display text-2xl font-black uppercase leading-none md:text-5xl">{project.title}</h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{project.spec} / {project.images.length} frames</p>
          </div>
          <button aria-label="Close project" onClick={onClose} className="grid size-11 shrink-0 place-items-center border border-border bg-secondary text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <X className="size-5" />
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-3 px-4 py-4 md:grid-cols-2 md:px-8 md:py-8">
        {project.images.map((image, index) => (
          <motion.figure
            key={image.id}
            custom={index}
            variants={albumImageVariants}
            initial="hidden"
            animate="visible"
            className="bg-card"
          >
            <img src={image.imageUrl} alt={image.alt} className="aspect-[4/5] w-full object-cover md:aspect-[3/4]" loading={index === 0 ? "eager" : "lazy"} sizes="(min-width: 768px) 50vw, 100vw" />
            <figcaption className="px-3 py-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
              {String(index + 1).padStart(2, "0")} / {image.spec}
            </figcaption>
          </motion.figure>
        ))}
      </div>
      </div>
    </motion.div>
  );
}

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<GalleryProject | null>(null);
  const filteredProjects = useMemo(() => filterGalleryProjects(galleryProjects, activeCategory), [activeCategory]);

  return (
    <section id="work" className="bg-surface px-4 py-20 md:px-8 md:py-28" aria-labelledby="work-title">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >Project archive</motion.p>
            <motion.h2
              id="work-title"
              className="font-display text-4xl font-black uppercase leading-none md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              Machines in motion
            </motion.h2>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Project filters">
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

        <motion.div layout className="grid gap-4 md:gap-6 lg:gap-10 md:grid-cols-2 max-w-3xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.button
                layout
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group bg-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.38, delay: index * 0.04 }}
              >
                <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
                  <img src={project.coverImage} alt={`${project.title} cover`} className="size-full object-cover transition duration-700 [@media(hover:hover)]:grayscale motion-safe:[@media(hover:hover)]:group-hover:scale-105 [@media(hover:hover)]:group-hover:grayscale-0" loading="lazy" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                  <div className="absolute inset-0 hidden bg-card-overlay opacity-0 transition-opacity duration-300 [@media(hover:hover)]:block [@media(hover:hover)]:group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 hidden translate-y-4 p-4 opacity-0 transition-all duration-300 [@media(hover:hover)]:block [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                    <p className="font-display text-2xl font-black uppercase text-foreground">{project.title}</p>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">{project.spec}</p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-accent">{project.category} / {project.images.length} frames</p>
                    <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-accent/80">Click to view →</p>
                  </div>
                </div>
                <div className="px-3 py-4 [@media(hover:hover)]:md:hidden">
                  <p className="font-display text-2xl font-black uppercase leading-none text-foreground">{project.title}</p>
                  <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">{project.spec}</p>
                  <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">{project.category} / {project.location} / {project.images.length} frames</p>
                  <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">Tap to view →</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && <ProjectView project={activeProject} onClose={() => setActiveProject(null)} />}
      </AnimatePresence>
    </section>
  );
}
