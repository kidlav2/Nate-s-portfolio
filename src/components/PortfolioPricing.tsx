import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const packages = [
  { name: "Basic", price: "$70", meta: "15–20 edited photos", details: ["1 vehicle", "30 minute shoot", "1 location"] },
  { name: "Standard", price: "$100", meta: "25–40 edited photos", details: ["2 locations", "Roller shots included", "Fully edited delivery"] },
  { name: "Full", price: "$150", meta: "40+ edited photos", details: ["3+ locations", "Full vehicle coverage", "Roller shots included"] },
];

export function PortfolioPricing() {
  return (
    <section id="pricing" className="bg-background px-4 py-20 md:px-8 md:py-28" aria-labelledby="pricing-title">
      <div className="mx-auto max-w-7xl">
        <motion.p
          className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >Commission data</motion.p>
        <motion.h2
          id="pricing-title"
          className="max-w-3xl font-display text-4xl font-black uppercase leading-none md:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          Precision packages for serious machines
        </motion.h2>
        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          {packages.map((item, index) => (
            <motion.article
              key={item.name}
              className="border border-border bg-card p-5 transition-colors hover:border-accent"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
                <div>
                  <h3 className="font-display text-3xl font-black uppercase">{item.name}</h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{item.meta}</p>
                </div>
                <p className="font-mono text-xl text-accent">{item.price}</p>
              </div>
              <ul className="my-6 space-y-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {item.details.map((detail) => (
                  <li key={detail} className="flex gap-3"><span className="text-accent">//</span>{detail}</li>
                ))}
              </ul>
              <a href="https://instagram.com/nate.flicksss" className="inline-flex w-full items-center justify-center gap-2 border border-accent bg-accent px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Instagram className="size-4" /> Book via Instagram
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
