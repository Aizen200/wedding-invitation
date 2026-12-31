"use client";

import { useEffect } from "react";

const WEDDING = Date.parse("2027-02-02T15:30:00+05:30");

/**
 * All page motion. Sections marked data-scrub get --p (0 to 1) from a softened copy of the
 * scroll position, so scenery glides while the page itself scrolls natively.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- opening scroll ---
    const gate = document.querySelector<HTMLElement>(".gate");
    history.scrollRestoration = "manual";
    let gone = 0;
    const open = () => {
      if (root.hasAttribute("data-open")) return;
      window.scrollTo({ top: 0, behavior: "instant" });
      root.setAttribute("data-open", "");
      gone = window.setTimeout(() => gate?.setAttribute("hidden", ""), still ? 500 : 3400);
    };
    gate?.addEventListener("click", open);

    // --- scroll-linked scenery ---
    type Scene = { el: HTMLElement; top: number; height: number; pinned: boolean; last: number };
    let scenes: Scene[] = [];
    let y = window.scrollY;
    let frame = 0;
    let last = 0;
    const measure = () => {
      scenes = [...document.querySelectorAll<HTMLElement>("[data-scrub]")].map((el) => ({
        el,
        top: el.getBoundingClientRect().top + window.scrollY,
        height: el.offsetHeight,
        pinned: el.dataset.scrub === "pin",
        last: -1,
      }));
      paint();
    };
    const paint = () => {
      const view = window.innerHeight;
      for (const s of scenes) {
        const raw = s.pinned
          ? (y - s.top) / Math.max(1, s.height - view)
          : (y + view - s.top) / (s.height + view);
        const p = Math.min(1, Math.max(0, raw));
        if (Math.abs(p - s.last) < 0.0002) continue;
        s.last = p;
        s.el.style.setProperty("--p", p.toFixed(4));
        if (s.pinned && p > 0.38) s.el.setAttribute("data-seen", "");
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      const goal = window.scrollY;
      y += (goal - y) * (1 - Math.exp(-dt / 120));
      if (Math.abs(goal - y) < 0.3) y = goal;
      paint();
      frame = y === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame || still) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const sizes = new ResizeObserver(measure);
    if (!still) {
      sizes.observe(document.body);
      window.addEventListener("scroll", wake, { passive: true });
    }

    // --- arrivals, and pausing scenes that are off screen ---
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute("data-seen", "");
        seen.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -20% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => seen.observe(el));
    const live = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-live", e.isIntersecting);
    });
    document.querySelectorAll(".scene").forEach((el) => live.observe(el));

    const reading = new Set<Element>();
    const text = new IntersectionObserver((entries) => {
      for (const e of entries) reading[e.isIntersecting ? "add" : "delete"](e.target);
      root.toggleAttribute("data-reading", reading.size > 0);
    }, { rootMargin: "-35% 0px -35% 0px" });
    document.querySelectorAll(".doors, .parchment, .events").forEach((el) => text.observe(el));

    // --- countdown ---
    const cells = [...document.querySelectorAll<HTMLElement>("[data-unit]")];
    const count = () => {
      const s = Math.max(0, Math.floor((WEDDING - Date.now()) / 1000));
      const parts: Record<string, number> = {
        days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60,
      };
      for (const c of cells) c.textContent = String(parts[c.dataset.unit ?? ""]).padStart(2, "0");
    };
    count();
    const clock = setInterval(count, 1000);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(gone);
      clearInterval(clock);
      gate?.removeEventListener("click", open);
      window.removeEventListener("scroll", wake);
      sizes.disconnect();
      seen.disconnect();
      live.disconnect();
      text.disconnect();
    };
  }, []);

  return null;
}
