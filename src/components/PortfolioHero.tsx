import { motion, useScroll, useTransform } from "framer-motion";

export function PortfolioHero() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.35], [1, 1.12]);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-background" aria-labelledby="hero-title">
      <motion.div
        className="absolute inset-0"
        style={{ scale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-hero bg-cover grayscale [background-position:48%_30px] md:[background-position:0%_20px]" />
      </motion.div>
      <div className="absolute inset-0 bg-hero-scrim" />
      <div className="relative z-10 flex min-h-[100svh] items-end px-4 pb-16 pt-28 md:px-8 lg:pb-20">
        <div className="mx-auto w-full max-w-7xl">
          <motion.p
            className="mb-5 font-mono text-xs uppercase tracking-[0.34em] text-accent"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Automotive / Motorcycle Photographer
          </motion.p>
          <motion.h1
            id="hero-title"
            className="max-w-5xl font-display text-6xl font-black uppercase leading-[0.82] text-foreground md:text-8xl lg:text-[10rem]"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            Nate<br />Chan
          </motion.h1>
          <motion.div
            className="mt-8 grid gap-3 border-l-2 border-accent pl-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground md:max-w-xl md:grid-cols-3"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
          >
            <span>Trackside</span>
            <span>Editorial</span>
            <span>Commercial</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
