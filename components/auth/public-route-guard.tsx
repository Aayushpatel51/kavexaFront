"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PublicRouteGuard() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const redirectIfAuthenticated = async () => {
      try {
        const res = await fetch("/api/auth/status", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (!res.ok || !isMounted) {
          if (isMounted) setChecking(false);
          return;
        }

        const data: { authenticated?: boolean } = await res.json();
        if (data.authenticated) {
          router.replace("/dashboard");
          return;
        }

        setChecking(false);
      } catch {
        // Ignore auth status check errors.
        if (isMounted) setChecking(false);
      }
    };

    const onPageShow = () => {
      setChecking(true);
      void redirectIfAuthenticated();
    };

    void redirectIfAuthenticated();
    window.addEventListener("pageshow", onPageShow);

    return () => {
      isMounted = false;
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [router]);

  if (!checking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95">
      <p className="text-sm text-muted-foreground">Checking session...</p>
    </div>
  );
}
