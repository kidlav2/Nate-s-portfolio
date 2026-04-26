import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { Navigate } from "react-router-dom";
import { auth, isOwner, signInWithGoogle } from "@/lib/firebase";

export function AdminRoute({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-background px-4 pt-28 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Checking credentials...</div>;
  }

  if (!user) {
    return (
      <main className="grid min-h-screen place-items-center bg-background px-4">
        <section className="w-full max-w-sm border border-border bg-card p-6">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-accent">Restricted system</p>
          <h1 className="font-display text-4xl font-black uppercase leading-none">Admin access</h1>
          <p className="mt-4 text-sm text-muted-foreground">Google sign-in is required and access is limited to the owner email.</p>
          <button onClick={signInWithGoogle} className="mt-6 w-full border border-accent bg-accent px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Continue with Google
          </button>
        </section>
      </main>
    );
  }

  if (!isOwner(user)) return <Navigate to="/" replace />;

  return <>{children}</>;
}
