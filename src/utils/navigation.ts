import { useEffect, useState } from "react";

const NAV_EVENT = "portfolio:navigate";

export function getCurrentPath(): string {
  if (typeof window === "undefined") return "/";
  return window.location.pathname || "/";
}

export function parseProjectSlug(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/i);
  return match ? decodeURIComponent(match[1]) : null;
}

export function scrollToSectionId(id: string, behavior: ScrollBehavior = "smooth"): void {
  const element = document.getElementById(id);
  if (!element) return;
  const offset = 80; // Fixed navbar height
  const bodyRect = document.body.getBoundingClientRect().top;
  const elementRect = element.getBoundingClientRect().top;
  const offsetPosition = elementRect - bodyRect - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior,
  });
}

export interface NavigateOptions {
  /** Optional section id to scroll to after navigation (e.g. "projects") */
  scrollToId?: string;
  /** Replace the current history entry instead of pushing */
  replace?: boolean;
}

export function navigateTo(path: string, options: NavigateOptions = {}): void {
  if (typeof window === "undefined") return;

  const targetUrl = path || "/";
  const currentUrl = window.location.pathname + window.location.search + window.location.hash;

  if (currentUrl !== targetUrl) {
    if (options.replace) {
      window.history.replaceState(null, "", targetUrl);
    } else {
      window.history.pushState(null, "", targetUrl);
    }
    window.dispatchEvent(new Event(NAV_EVENT));
  }

  if (options.scrollToId) {
    // Wait briefly so the homepage sections mount before scrolling
    requestAnimationFrame(() => {
      setTimeout(() => {
        scrollToSectionId(options.scrollToId!, "smooth");
      }, 60);
    });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

export function usePathname(): string {
  const [pathname, setPathname] = useState<string>(() => getCurrentPath());

  useEffect(() => {
    const handleRouteChange = () => {
      setPathname(getCurrentPath());
    };

    window.addEventListener("popstate", handleRouteChange);
    window.addEventListener(NAV_EVENT, handleRouteChange);

    return () => {
      window.removeEventListener("popstate", handleRouteChange);
      window.removeEventListener(NAV_EVENT, handleRouteChange);
    };
  }, []);

  return pathname;
}
