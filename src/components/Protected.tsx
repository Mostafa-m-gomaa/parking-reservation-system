"use client";
import { useAuth } from "@/store/auth.store"; 
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function Protected({
  role,
  children,
}: {
  role: "admin" | "employee";
  children: React.ReactNode;
}) {
  const user = useAuth((s) => s.user);
  const router = useRouter();

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsub = (useAuth as any).persist?.onFinishHydration?.(() =>
      setHydrated(true)
    );
    setHydrated((useAuth as any).persist?.hasHydrated?.() ?? true);
    return () => unsub?.();
  }, []);

  useEffect(() => {
    if (!hydrated) return; 
    if (!user) router.replace("/login");
    else if (user.role !== role)
      router.replace(user.role === "admin" ? "/admin" : "/checkpoint");
  }, [hydrated, user, role, router]);

  if (!hydrated) return null;             
  if (!user || user.role !== role) return null;

  return <>{children}</>;
}
