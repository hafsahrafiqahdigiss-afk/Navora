import AuthForm from "../AuthForm";

export const metadata = { title: "Masuk — NAVORA" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <>
      <p className="eyebrow mb-1">Selamat datang kembali</p>
      <h1 className="mb-1 font-serif text-3xl font-semibold text-teal-deep">
        Masuk ke Navora
      </h1>
      <p className="mb-6 text-sm text-muted">
        Lanjutkan jurnal dan rencana perjalanan ASEAN Anda.
      </p>
      <AuthForm mode="login" error={error} />
      <p className="mt-5 rounded-xl border border-teal/15 bg-teal-soft px-3 py-2 text-center text-xs text-teal-deep">
        Akun demo: <span className="font-semibold">demo@navora.app</span> ·{" "}
        <span className="font-semibold">navora123</span>
      </p>
    </>
  );
}
