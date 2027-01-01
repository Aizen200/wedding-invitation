"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type Chapter = {
  id: string;
  name: string;
  /** The artwork, and the details beside it */
  panels: ReactNode[];
  /** On phones, give each panel a page of its own instead of sharing one */
  split?: boolean;
};

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

/**
 * Full-screen pages bound along the top, like a wall calendar. Every chapter is one page of
 * one or two panels, which sit side by side on wide screens and share one column on phones.
 *
 * One number, `pos`, drives the motion: the bottom edge of the current page lifts and turns
 * up over the top, uncovering the next page beneath it.
 */
export function Slides({ chapters }: { chapters: Chapter[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const turnBy = useRef<(step: number) => void>(() => {});
  // `panel` is set only while a split chapter is showing one panel at a time.
  const [now, setNow] = useState<{ page: number; pages: number; chapter: number; panel?: number }>({ page: 0, pages: chapters.length, chapter: 0 });

  useEffect(() => {
    const root = stage.current!;
    const slides = [...root.querySelectorAll<HTMLElement>(".slide")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tall = window.matchMedia("(max-aspect-ratio: 1/1)");

    /** What turns as one page: a whole chapter, or a single panel of a split chapter on phones */
    type Page = { el: HTMLElement; chapter: number; panel?: number };
    const paginate = (): Page[] => slides.flatMap((el, chapter): Page[] =>
      tall.matches && chapters[chapter].split
        ? [...el.querySelectorAll<HTMLElement>(".panel")].map((p, panel) => ({ el: p, chapter, panel }))
        : [{ el, chapter }]);
    let pages = paginate();

    let current = 0;
    let pos = 0;
    let frame = 0;

    const paint = () => pages.forEach(({ el }, i) => {
      const turn = pos - i; // 0 to 1: lifting away. Below 0: waiting underneath
      const under = turn < 0 && turn > -1;
      el.style.zIndex = String(pages.length - i);
      el.style.transform = turn > 0 && turn < 1 ? `perspective(300svh) rotateX(${(90 * turn ** 0.75).toFixed(3)}deg)` : "";
      el.style.setProperty("--shade", (under ? -turn * 0.72 : turn > 0 ? turn * 0.4 : 0).toFixed(3));
      el.style.visibility = Math.abs(turn) < 1 ? "" : "hidden";
    });

    /** The page lies flat: let its arrival animation play. It is reset once the page is out of sight. */
    const settle = () => pages.forEach(({ el, panel }, i) => {
      for (const p of panel === undefined ? el.children : [el]) p.toggleAttribute("data-seen", i === current);
    });

    const glide = (to: number, released = false) => {
      cancelAnimationFrame(frame);
      frame = 0;
      const from = pos;
      const far = Math.abs(to - from);
      if (still.matches || far < 0.001) {
        pos = to;
        paint();
        settle();
        return;
      }
      const time = released ? 260 + 500 * Math.min(1, far) : 750 + 300 * Math.min(4, far);
      const began = performance.now();
      const step = (now: number) => {
        const x = clamp((now - began) / time);
        const e = released ? 1 - (1 - x) ** 3 : x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2;
        pos = x === 1 ? to : from + (to - from) * e;
        paint();
        frame = x === 1 ? 0 : requestAnimationFrame(step);
        if (x === 1) settle();
      };
      frame = requestAnimationFrame(step);
    };

    const go = (to: number, released = false) => {
      current = clamp(to, 0, pages.length - 1);
      const { chapter, panel } = pages[current];
      setNow({ page: current, pages: pages.length, chapter, panel });
      history.replaceState(history.state, "", current ? `#${chapters[chapter].id}` : location.pathname + location.search);
      glide(current, released);
    };
    turnBy.current = (d) => go(current + d);

    /** On phones a page that is slightly too long is set a little smaller, so it never needs scrolling. */
    const fit = () => {
      for (const el of root.querySelectorAll<HTMLElement>(".page-text")) {
        const over = () => el.scrollHeight > el.clientHeight + 1;
        el.style.removeProperty("--fit");
        for (let size = 0.97; tall.matches && over() && size > 0.78; size -= 0.03) el.style.setProperty("--fit", size.toFixed(2));
        el.toggleAttribute("data-scroll", over());
      }
    };
    /** The chapter named in the address, or the opening page */
    const linked = () => Math.max(0, pages.findIndex((p) => chapters[p.chapter].id === location.hash.slice(1)));

    /** The phone was turned: the same chapter may now be one page or two. */
    const repaginate = () => {
      const { chapter } = pages[current];
      for (const { el } of pages) el.removeAttribute("style");
      pages = paginate();
      pos = pages.findIndex((p) => p.chapter === chapter);
      go(pos);
    };
    const fromHash = () => go(linked());

    // --- drag up or down, or swipe sideways ---
    let grab: { id: number; x: number; y: number; pos: number; stop: number; axis: "" | "x" | "y"; at: number } | null = null;
    let dragged = false;

    const down = (e: PointerEvent) => {
      dragged = false;
      if (!e.isPrimary || e.button || (e.target as Element).closest("button")) return;
      grab = { id: e.pointerId, x: e.clientX, y: e.clientY, pos, stop: current, axis: "", at: e.timeStamp };
    };
    const move = (e: PointerEvent) => {
      if (!grab || e.pointerId !== grab.id) return;
      const dx = e.clientX - grab.x;
      const dy = e.clientY - grab.y;
      if (!grab.axis) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
        grab.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        root.setPointerCapture(grab.id);
        if (grab.axis === "y") {
          cancelAnimationFrame(frame);
          frame = 0;
          grab.pos = pos;
          grab.y = e.clientY;
        }
        return;
      }
      if (still.matches || grab.axis === "x") return;
      pos = clamp(grab.pos - dy / root.clientHeight, Math.max(0, grab.stop - 1), Math.min(pages.length - 1, grab.stop + 1));
      paint();
    };
    const up = (e: PointerEvent) => {
      if (!grab || e.pointerId !== grab.id) return;
      const g = grab;
      grab = null;
      if (!g.axis) return;
      dragged = true;
      const d = g.axis === "x" ? e.clientX - g.x : e.clientY - g.y;
      const flick = Math.abs(d) > 24 && e.timeStamp - g.at < 350;
      const enough = flick || Math.abs(d) > (g.axis === "x" ? 60 : root.clientHeight * 0.16);
      go(e.type === "pointerup" && enough ? g.stop - Math.sign(d) : g.stop, g.axis === "y");
    };
    // Clicks never turn a page. The one that ends a drag must not open a link either.
    const click = (e: MouseEvent) => {
      if (dragged) e.preventDefault();
      dragged = false;
    };

    // --- wheel: one gesture, one page ---
    let sum = 0;
    let lastWheel = 0;
    let turnedAt = -Infinity;
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const text = (e.target as Element).closest<HTMLElement>(".page-text");
      if (text && text.scrollHeight > text.clientHeight + 1) {
        const room = d > 0 ? text.scrollHeight - text.clientHeight - text.scrollTop : text.scrollTop;
        if (room > 1) return;
      }
      e.preventDefault();
      const quiet = e.timeStamp - lastWheel > 90;
      lastWheel = e.timeStamp;
      if (quiet) sum = 0;
      // A trackpad keeps coasting after the fingers lift: wait for it to stop.
      if (e.timeStamp - turnedAt < (quiet ? 650 : 1500)) return;
      sum += d * (e.deltaMode ? 30 : 1);
      if (Math.abs(sum) < 30) return;
      turnedAt = e.timeStamp;
      go(current + Math.sign(sum));
      sum = 0;
    };

    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || root.closest("[inert]")) return; // still in the envelope
      const now = current;
      const to = { ArrowRight: now + 1, ArrowDown: now + 1, PageDown: now + 1, ArrowLeft: now - 1, ArrowUp: now - 1, PageUp: now - 1, Home: 0, End: pages.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      go(to);
    };
    // The browser's own image and link dragging would cancel the swipe
    const noDrag = (e: Event) => e.preventDefault();
    current = linked(); // a link to a chapter starts there
    pos = current;
    go(current);
    fit();
    document.fonts.ready.then(fit);
    tall.addEventListener("change", repaginate);
    window.addEventListener("resize", fit);
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("keydown", key);
    root.addEventListener("wheel", wheel, { passive: false });
    root.addEventListener("dragstart", noDrag);
    root.addEventListener("pointerdown", down);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerup", up);
    root.addEventListener("pointercancel", up);
    root.addEventListener("click", click, true);
    return () => {
      cancelAnimationFrame(frame);
      tall.removeEventListener("change", repaginate);
      window.removeEventListener("resize", fit);
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener("keydown", key);
      root.removeEventListener("wheel", wheel);
      root.removeEventListener("dragstart", noDrag);
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerup", up);
      root.removeEventListener("pointercancel", up);
      root.removeEventListener("click", click, true);
    };
  }, [chapters]);

  return (
    <div ref={stage} className="stage">
      <main className="slides">
        {chapters.map((c, i) => (
          <section key={c.id} aria-label={c.name} className="slide" data-split={c.split || undefined}>
            {c.panels.map((panel, k) => {
              const open = i === now.chapter && (now.panel ?? k) === k;
              return <div key={k} className="panel" inert={!open} data-active={open || undefined}>{panel}</div>;
            })}
          </section>
        ))}
      </main>

      {/* Keyboard and screen-reader controls: they appear only when focused */}
      <div className="controls">
        <button type="button" disabled={now.page === 0} onClick={() => turnBy.current(-1)}>Previous page</button>
        <button type="button" disabled={now.page === now.pages - 1} onClick={() => turnBy.current(1)}>Next page</button>
        <p aria-live="polite">{chapters[now.chapter].name}, page {now.page + 1} of {now.pages}</p>
      </div>
    </div>
  );
}
