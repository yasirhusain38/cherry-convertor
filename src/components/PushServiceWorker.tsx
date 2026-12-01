"use client";

import { useEffect } from "react";

const SERVICE_WORKER_URL = "/sw.js";

/**
 * Registers the push-notification service worker that lives in `public/sw.js`.
 * The worker itself only bootstraps the third-party SDK; this component is what
 * actually installs it, so every page load re-checks for an updated worker.
 */
export function PushServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;

    navigator.serviceWorker
      .register(SERVICE_WORKER_URL, { scope: "/", updateViaCache: "none" })
      .catch(() => {
        // Push network unreachable or blocked — nothing to recover here.
      });
  }, []);

  return null;
}
