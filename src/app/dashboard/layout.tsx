import Link from "next/link";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "NAVORA — Dashboard" };

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <polygon
        points="32,2 34.5,26 44.5,19.5 38,29.5 62,32 38,34.5 44.5,44.5 34.5,38 32,62 29.5,38 19.5,44.5 26,34.5 2,32 26,29.5 19.5,19.5 29.5,26"
        fill="currentColor"
      />
    </svg>
  );
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  const firstName = user.name.split(" ")[0];

  return (
    <div className="min-h-screen bg-cream pb-28">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5">
          <Link href="/dashboard" className="brand">
            <Star className="h-5 w-5" />
            <span>NAVORA</span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm md:flex" aria-label="Navigasi">
            <a href="/dashboard#tab-peta" className="rounded-full px-3 py-1.5 text-muted hover:bg-white hover:text-teal-deep">
              Peta
            </a>
            <a href="/dashboard#tab-teman" className="rounded-full px-3 py-1.5 text-muted hover:bg-white hover:text-teal-deep">
              Cari Teman
            </a>
            <a href="/dashboard#tab-eksplorasi" className="rounded-full px-3 py-1.5 text-muted hover:bg-white hover:text-teal-deep">
              Eksplorasi
            </a>
            <a href="/dashboard#tab-jurnal" className="rounded-full px-3 py-1.5 text-muted hover:bg-white hover:text-teal-deep">
              Jurnal
            </a>
            <a href="/dashboard#tab-checkpoint" className="rounded-full px-3 py-1.5 text-muted hover:bg-white hover:text-teal-deep">
              Checkpoint
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <p className="hidden text-xs text-muted md:block">
              Halo, <span className="font-semibold text-teal-deep">{firstName}</span>
            </p>
            <form action="/api/auth/logout" method="post">
              <button type="submit" className="btn-ghost px-3.5 py-1.5 text-xs">
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-7">{children}</main>

      <footer className="mx-auto max-w-6xl px-5 pb-4 text-center text-xs text-muted">
        © 2026 Navora · Discover ASEAN, Travel with Confidence.
      </footer>
    </div>
  );
}
