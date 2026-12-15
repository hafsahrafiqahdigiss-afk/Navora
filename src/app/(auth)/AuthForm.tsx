"use client";

import Link from "next/link";
import { useState } from "react";

export default function AuthForm({
  mode,
  error,
}: {
  mode: "login" | "register";
  error?: string;
}) {
  const isLogin = mode === "login";
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);

  return (
    <form
      action={isLogin ? "/api/auth/login" : "/api/auth/register"}
      method="post"
      className="space-y-4"
      onSubmit={() => setBusy(true)}
    >
      {!isLogin && (
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-ink/80">
            Nama lengkap
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Nama Anda"
            className="input"
            required
            minLength={2}
          />
        </div>
      )}

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-ink/80">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nama@email.com"
          className="input"
          required
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-ink/80">
          Kata sandi
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPw ? "text" : "password"}
            autoComplete={isLogin ? "current-password" : "new-password"}
            placeholder={isLogin ? "Kata sandi Anda" : "Minimal 6 karakter"}
            className="input pr-16"
            required
            minLength={isLogin ? undefined : 6}
          />
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-teal hover:text-teal-deep"
            aria-label={showPw ? "Sembunyikan kata sandi" : "Lihat kata sandi"}
          >
            {showPw ? "Sembunyikan" : "Lihat"}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-orange/30 bg-orange/10 px-3 py-2 text-xs text-orange-2">
          {error}
        </p>
      )}

      <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
        {busy ? "Memproses…" : isLogin ? "Masuk" : "Buat akun"}
      </button>

      <p className="pt-1 text-center text-xs text-muted">
        {isLogin ? (
          <>
            Belum punya akun?{" "}
            <Link href="/register" className="font-semibold text-teal hover:underline">
              Daftar
            </Link>
          </>
        ) : (
          <>
            Sudah punya akun?{" "}
            <Link href="/login" className="font-semibold text-teal hover:underline">
              Masuk
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
