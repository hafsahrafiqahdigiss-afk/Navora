import Link from "next/link";
import { requireGuest } from "@/lib/auth";

export const dynamic = "force-dynamic";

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

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireGuest();

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden lg:block">
        <img
          src="/img/hero.jpg"
          alt="Kuil di Asia Tenggara saat matahari terbenam"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9,42,40,.45) 0%, rgba(9,42,40,.12) 45%, rgba(8,35,33,.9) 100%)",
          }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">
          <Link href="/" className="inline-flex items-center gap-2.5 text-white">
            <Star className="h-7 w-7" />
            <span className="font-serif text-2xl font-semibold tracking-[0.22em]">
              NAVORA
            </span>
          </Link>
          <div>
            <p className="eyebrow text-white/70">Travel with confidence</p>
            <h2 className="mt-2 max-w-sm font-serif text-4xl font-semibold leading-tight">
              Temukan ciri khas setiap negara ASEAN.
            </h2>
            <p className="mt-3 max-w-sm text-sm text-white/80">
              Catat jurnal perjalanan, siapkan checkpoint, dan simpan rencana
              kunjungan Anda di satu tempat.
            </p>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-sm">
          <Link href="/" className="brand mb-6 justify-center lg:hidden">
            <Star className="h-6 w-6" />
            <span>NAVORA</span>
          </Link>
          <div className="card p-6">{children}</div>
        </div>
      </section>
    </main>
  );
}
