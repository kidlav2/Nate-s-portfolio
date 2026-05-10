import { useEffect } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "framer-motion";
import { Instagram, Mail, MapPin } from "lucide-react";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { PortfolioHero } from "@/components/PortfolioHero";
import { PortfolioPricing } from "@/components/PortfolioPricing";
import { PortfolioProcess } from "@/components/PortfolioProcess";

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

  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <motion.div className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-accent" style={{ scaleX }} />
      <PortfolioHeader />
      <main>
        <PortfolioHero />
        <PortfolioGallery />
        <PortfolioProcess />
        <PortfolioPricing />
      </main>
      <footer className="border-t border-border bg-surface" aria-labelledby="footer-title">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <motion.p
                className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-accent"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
              >Let&apos;s build the next frame</motion.p>
              <motion.h2
                id="footer-title"
                className="mt-4 font-display text-4xl font-black uppercase leading-[0.9] md:text-5xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.08 }}
              >
                Got a machine<br />worth shooting?
              </motion.h2>
              <motion.a
                href="https://instagram.com/nate.flicksss"
                className="mt-8 inline-flex items-center gap-3 border border-accent bg-accent px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent-foreground transition-colors hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.18 }}
              >
                <Instagram className="size-4" /> Start a project
              </motion.a>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">Navigate</p>
              <ul className="mt-4 space-y-3 font-mono text-xs uppercase tracking-[0.14em]">
                <li><a href="#work" className="transition-colors hover:text-accent">Work</a></li>
                <li><a href="#process" className="transition-colors hover:text-accent">Process</a></li>
                <li><a href="#pricing" className="transition-colors hover:text-accent">Pricing</a></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">Contact</p>
              <ul className="mt-4 space-y-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                <li className="flex items-center gap-3"><Mail className="size-4 text-accent" aria-hidden /><a href="mailto:nathaniel.chan1005@gmail.com" className="transition-colors hover:text-accent">nathaniel.chan1005@gmail.com</a></li>
                <li className="flex items-center gap-3"><Instagram className="size-4 text-accent" aria-hidden /><a href="https://instagram.com/nate.flicksss" target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">@nate.flicksss</a></li>
                <li className="flex items-center gap-3"><MapPin className="size-4 text-accent" aria-hidden /> Vancouver, BC</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 font-mono text-[12px] text-muted-foreground md:flex-row md:items-center md:justify-between text-center md:text-left">
            <span className="uppercase tracking-[0.18em]">© {year} Nate Chan — All frames reserved</span>
            <span>
              Design &amp; Dev: {" "}
              <a href="https://bbvs.site/" target="_blank" rel="noreferrer" className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                bbvs.site
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
