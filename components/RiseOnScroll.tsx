"use client";

import { useEffect } from "react";

// Plays the entrance of every `rise-on-scroll` element once, as it comes up the screen.
// Elements that arrive together follow each other. Without JavaScript they are simply visible.
export default function RiseOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let delay = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.style.animationDelay = `${delay}ms`;
          element.dataset.rise = "shown";
          observer.unobserve(element);
          if (entry.boundingClientRect.bottom > 0) delay += 100;
        }
      },
      // Starts 15% up the screen. The tall top margin counts everything already scrolled past.
      { rootMargin: "10000% 0px -15% 0px" },
    );
    document
      .querySelectorAll<HTMLElement>(".rise-on-scroll")
      .forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.dataset.rise = "waiting";
        observer.observe(element);
      });
    return () => observer.disconnect();
  }, []);

  return null;
}
