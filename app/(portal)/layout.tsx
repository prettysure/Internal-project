"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { getStoredUser } from "@/lib/auth";
import { Sidebar } from "@/components/Sidebar";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const user = getStoredUser();
    if (!user && !pathname.startsWith("/login")) {
      router.replace("/login");
    }
  }, [pathname, router]);

  const user = getStoredUser();
  if (!user) return null;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-56 flex-1 p-8">{children}</main>
    </div>
  );
}
