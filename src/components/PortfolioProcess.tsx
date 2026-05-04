import { motion } from "framer-motion";
import { MessageSquare, CalendarRange, Camera, FolderDown } from "lucide-react";

const steps = [
  {
    code: "01",
    icon: MessageSquare,
    title: "Brief & Concept",
    description: "We discuss the vehicle, the mood, and the deliverables. You share references; I scout angles, light and locations.",
  },
  {
    code: "02",
    icon: CalendarRange,
    title: "Schedule & Scout",
    description: "Date is locked, permits handled where needed. A shot list and timing plan is shared 48h before the session.",
  },
  {
    code: "03",
    icon: Camera,
    title: "Shoot Day",
    description: "Static, rolling and detail coverage with cinema-grade lighting. Tethered previews keep direction tight on set.",
  },
  {
    code: "04",
    icon: FolderDown,
    title: "Edit & Delivery",
    description: "Hand-graded files delivered in a private gallery within 7 days. Print-ready masters and web-optimized exports included.",
  },
];

export function PortfolioProcess() {
  return (
    <section id="process" className="bg-background px-4 py-20 md:px-8 md:py-28" aria-labelledby="process-title">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">Workflow / 04 stages</p>
            <h2 id="process-title" className="max-w-3xl font-display text-4xl font-black uppercase leading-none md:text-6xl">
              From brief to final cut
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
            A precise, no-friction process built around your machine and your deadline.
          </p>
        </div>

        <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.li
              key={step.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative flex h-full flex-col border border-border bg-card p-6 transition-colors hover:border-accent"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">{step.code}</span>
                <step.icon className="size-5 text-muted-foreground transition-colors group-hover:text-accent" aria-hidden />
              </div>
              <h3 className="mt-5 font-display text-2xl font-black uppercase leading-none">{step.title}</h3>
              <p className="mt-3 font-mono text-[0.72rem] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
