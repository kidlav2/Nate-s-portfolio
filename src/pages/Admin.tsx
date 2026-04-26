import { useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { logOut } from "@/lib/firebase";

const uploaded = [
  { id: "01", title: "GT3 Pitlane", categories: "Cars" },
  { id: "02", title: "Apex Line", categories: "Motorcycles" },
  { id: "03", title: "Heritage Garage", categories: "Cars, Motorcycles" },
];

export default function Admin() {
  const [title, setTitle] = useState("");

  return (
    <main className="min-h-screen bg-background px-4 py-24 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">Content bay</p>
            <h1 className="font-display text-5xl font-black uppercase leading-none md:text-7xl">Admin panel</h1>
          </div>
          <button onClick={logOut} className="border border-border px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Sign out
          </button>
        </div>

        <section className="grid gap-3 lg:grid-cols-[1fr_1.1fr]">
          <form className="border border-border bg-card p-5">
            <h2 className="font-display text-2xl font-black uppercase">Upload zone</h2>
            <label className="mt-5 grid min-h-44 cursor-pointer place-items-center border border-dashed border-border bg-secondary p-6 text-center font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-accent hover:text-foreground">
              <Upload className="mb-3 size-6 text-accent" />
              Drop file or select image
              <input type="file" accept="image/*" className="sr-only" />
            </label>
            <label className="mt-4 block font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Title
              <input value={title} onChange={(event) => setTitle(event.target.value)} className="mt-2 w-full border border-input bg-background px-3 py-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Rolling shutter study" />
            </label>
            <label className="mt-4 block font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Categories
              <select className="mt-2 w-full border border-input bg-background px-3 py-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option>Cars</option>
                <option>Motorcycles</option>
                <option>Cars, Motorcycles</option>
              </select>
            </label>
            <button type="button" className="mt-5 w-full border border-accent bg-accent px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Save to Firestore
            </button>
          </form>

          <section className="border border-border bg-card p-5">
            <h2 className="font-display text-2xl font-black uppercase">Photo list</h2>
            <div className="mt-5 divide-y divide-border border border-border">
              {uploaded.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-foreground">{item.title}</p>
                    <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">{item.categories}</p>
                  </div>
                  <button aria-label={`Delete ${item.title}`} className="grid size-10 place-items-center border border-border text-muted-foreground hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
