import AuthForm from "../AuthForm";

export const metadata = { title: "Buat akun — NAVORA" };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <>
      <p className="eyebrow mb-1">Mulai perjalanan</p>
      <h1 className="mb-1 font-serif text-3xl font-semibold text-teal-deep">
        Buat akun Navora
      </h1>
      <p className="mb-6 text-sm text-muted">
        Simpan destinasi, jurnal traveler, dan checkpoint Anda.
      </p>
      <AuthForm mode="register" error={error} />
    </>
  );
}
