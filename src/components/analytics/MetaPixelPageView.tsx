"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gaTrack?: (...args: unknown[]) => void;
  }
}

/**
 * Tracks a Meta Pixel PageView on client-side navigations (next/link),
 * which don't reload the page. The first PageView comes from the base code
 * in MetaPixel, so the initial render is skipped to avoid double-counting.
 */
export default function MetaPixelPageView() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.fbq?.("track", "PageView");
  }, [pathname]);

  return null;
}
