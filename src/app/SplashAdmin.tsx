"use client";

import { useState, type ReactNode } from "react";
import AdminPanel, { SecretStar } from "@/components/AdminGate";

export default function SplashAdmin({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <SecretStar onOpen={() => setOpen(true)} className="mx-auto mb-5 text-white drop-shadow-lg" starClass="h-20 w-20" />
      {children}
      <AdminPanel open={open} onClose={() => setOpen(false)} />
    </>
  );
}
