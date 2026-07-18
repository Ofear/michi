"use client";

import { useEffect } from "react";

export function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
    void navigator.serviceWorker.register("/sw.js", { scope: "/" });
    const synchronize = () => void import("@/lib/offline/database").then(({ syncLearningEvents }) => syncLearningEvents()).catch(() => undefined);
    window.addEventListener("online", synchronize);
    if (navigator.onLine) synchronize();
    return () => window.removeEventListener("online", synchronize);
  }, []);
  return null;
}
