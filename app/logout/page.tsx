"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { clearStoredUser } from "@/lib/auth";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    clearStoredUser();
    router.replace("/login");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-slate-400">Signing out...</p>
    </div>
  );
}
