import Link from "next/link";

export const dynamic = "force-dynamic";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-teal-deep">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-sm text-muted">
        Tautan ini tidak ada atau sudah dipindahkan.
      </p>
      <Link href="/" className="btn-teal mt-6">
        Kembali ke beranda
      </Link>
    </main>
  );
}
