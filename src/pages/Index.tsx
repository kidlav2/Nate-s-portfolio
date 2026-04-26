import { useEffect } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "framer-motion";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { PortfolioHero } from "@/components/PortfolioHero";
import { PortfolioPricing } from "@/components/PortfolioPricing";

const Index = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <motion.div className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-accent" style={{ scaleX }} />
      <PortfolioHeader />
      <main>
        <PortfolioHero />
        <PortfolioGallery />
        <PortfolioPricing />
      </main>
      <footer className="border-t border-border bg-background px-4 py-8 font-mono text-[12px] text-muted-foreground md:px-8">
        <div className="mx-auto flex max-w-7xl justify-center md:justify-end">
          <span>
            Design &amp; Dev: {" "}
            <a href="https://bbvs.site/" target="_blank" rel="noreferrer" className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              bbvs.site
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
