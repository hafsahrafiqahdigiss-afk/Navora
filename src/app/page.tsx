import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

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

export default async function Home() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden">
      <img
        src="/img/hero.jpg"
        alt="Kuil di Asia Tenggara saat matahari terbenam"
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(9,42,40,.55) 0%, rgba(9,42,40,.08) 32%, rgba(9,42,40,.12) 52%, rgba(8,35,33,.9) 100%)",
        }}
      />

      <section className="relative z-10 mx-auto flex min-h-dvh w-full max-w-lg flex-col items-center justify-between px-7 py-10 text-center text-white">
        <div className="pt-6">
          <Star className="mx-auto mb-5 h-20 w-20 drop-shadow-lg" />
          <h1 className="font-serif text-5xl font-semibold tracking-[0.24em] indent-[0.24em] drop-shadow-md">
            NAVORA
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/90">
            Jelajahi ASEAN,
            <br />
            perjalanan dengan percaya diri.
          </p>
        </div>

        <div className="w-full max-w-sm space-y-3">
          <div className="grid gap-3">
            <Link href="/login" className="btn-primary w-full text-base">
              Masuk
            </Link>
            <Link href="/register" className="btn-ghost-light w-full py-3.5 text-base">
              Daftar
            </Link>
            <Link
              href="/login"
              className="block px-2 py-2 text-xs text-white/85 hover:text-white"
            >
              atau coba akun demo <span className="ml-1">→</span>
            </Link>
          </div>
          <p className="text-[11px] tracking-wide text-white/65">
            11 negara ASEAN · Jurnal traveler · Checkpoint perjalanan
          </p>
        </div>
      </section>
    </main>
  );
}
