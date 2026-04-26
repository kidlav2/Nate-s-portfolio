import { Instagram } from "lucide-react";

const packages = [
  { name: "Static", price: "$650", meta: "12 edited frames", details: ["1 vehicle", "90 minute shoot", "Private gallery"] },
  { name: "Apex", price: "$1,450", meta: "32 edited frames", details: ["Rolling + static", "Half-day coverage", "Commercial license"] },
  { name: "Campaign", price: "$3,900", meta: "Full delivery", details: ["Multi-vehicle story", "Track or launch day", "Art direction included"] },
];

export function PortfolioPricing() {
  return (
    <section id="pricing" className="bg-background px-4 py-20 md:px-8 md:py-28" aria-labelledby="pricing-title">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">Commission data</p>
        <h2 id="pricing-title" className="max-w-3xl font-display text-4xl font-black uppercase leading-none md:text-6xl">
          Precision packages for serious machines
        </h2>
        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          {packages.map((item) => (
            <article key={item.name} className="border border-border bg-card p-5 transition-colors hover:border-accent">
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
              <a href="https://instagram.com" className="inline-flex w-full items-center justify-center gap-2 border border-accent bg-accent px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Instagram className="size-4" /> Book via Instagram
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
