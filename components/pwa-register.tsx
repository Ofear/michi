"use client";

import { useEffect } from "react";
import { learnerPersistenceWarningEvent, learnerStateInvalidatedEvent } from "@/lib/learner/client-state";

export function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
    void navigator.serviceWorker.register("/sw.js", { scope: "/" });
    const synchronize = () => void import("@/lib/offline/database")
      .then(({ syncLearningEvents }) => syncLearningEvents())
      .then((result) => {
        if (result.synced > 0) window.dispatchEvent(new Event(learnerStateInvalidatedEvent));
        if (result.failed > 0) window.dispatchEvent(new Event(learnerPersistenceWarningEvent));
      })
      .catch(() => window.dispatchEvent(new Event(learnerPersistenceWarningEvent)));
    window.addEventListener("online", synchronize);
    if (navigator.onLine) synchronize();
    return () => window.removeEventListener("online", synchronize);
  }, []);
  return null;
}
