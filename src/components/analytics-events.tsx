"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type EventName = "contact_click" | "project_click" | "article_engaged";
type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
const projects: Record<string, string> = {
  "coprep.ai": "coprep_ai", "solovio.app": "solovio", "neatsave.com": "neatsave",
  "typeinvoice.com": "typeinvoice", "elevategrad.com": "elevategrad",
  "trycryptex.vercel.app": "cryptex", "tryformflow.vercel.app": "formflow",
};

function emit(name: EventName, params: Record<string, string>) {
  const analytics = window as AnalyticsWindow;
  // Do not send custom data to other services or bypass analytics blocking.
  if (typeof analytics.gtag === "function") analytics.gtag("event", name, params);
}

export default function AnalyticsEvents() {
  const pathname = usePathname();
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      const host = url.hostname.replace(/^www\./, "");
      if (url.protocol === "mailto:") emit("contact_click", { target: "email" });
      else if (host === "linkedin.com") emit("contact_click", { target: "linkedin" });
      else if (projects[host]) emit("project_click", { target: projects[host] });
    };
    document.addEventListener("click", handleClick, true);
    let engagedSeconds = 0;
    let sent = false;
    const timer = window.setInterval(() => {
      if (sent || !pathname.startsWith("/blog/") || document.visibilityState !== "visible" || !document.hasFocus()) return;
      const article = document.querySelector("article");
      if (!article) return;
      const rect = article.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) engagedSeconds++;
      if (engagedSeconds >= 30 && rect.bottom <= window.innerHeight + rect.height * 0.5) {
        sent = true;
        emit("article_engaged", { target: "blog_article" });
      }
    }, 1000);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.clearInterval(timer);
    };
  }, [pathname]);
  return null;
}
