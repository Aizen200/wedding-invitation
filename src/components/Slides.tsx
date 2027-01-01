"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type Chapter = {
  id: string;
  name: string;
  /** The artwork, and the details beside it */
  panels: ReactNode[];
};

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

/**
 * Full-screen pages bound along the top, like a wall calendar. Every chapter is one page of
 * one or two panels. Wide screens show a whole chapter at a time; tall screens (`single`)
 * give each panel a page of its own.
 *
 * One number, `pos`, drives the motion: the bottom edge of the current page lifts and turns
 * up over the top, uncovering the next page beneath it.
 */
export function Slides({ chapters }: { chapters: Chapter[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const turnBy = useRef<(step: number) => void>(() => {});
  const [{ page, single }, setView] = useState({ page: 0, single: false });

  // Panels are numbered straight through; `starts` holds the first panel of each chapter.
  const { starts, owner } = useMemo(() => {
    const owner = chapters.flatMap((c, i) => c.panels.map(() => i));
    return { owner, starts: chapters.map((_, i) => owner.indexOf(i)) };
  }, [chapters]);
  const lastPage = owner.length - 1;
  const now = owner[page];

  useEffect(() => {
    const root = stage.current!;
    const slides = [...root.querySelectorAll<HTMLElement>(".slide")];
    const panels = [...root.querySelectorAll<HTMLElement>(".panel")];
    const tall = window.matchMedia("(max-aspect-ratio: 1/1)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let isSingle = tall.matches;
    let current = 0; // panel number
    let pos = 0; // stops: panels when single, chapters otherwise
    let frame = 0;

    const stopOf = (p: number) => (isSingle ? p : owner[p]);
    const pageOf = (stop: number) => (isSingle ? stop : starts[stop]);
    const lastStop = () => stopOf(lastPage);

    const place = (els: HTMLElement[], on: boolean) => els.forEach((el, i) => {
      const turn = on ? pos - i : 0; // 0 to 1: lifting away. Below 0: waiting underneath
      const under = turn < 0 && turn > -1;
      el.style.zIndex = on ? String(els.length - i) : "";
      el.style.transform = turn > 0 && turn < 1 ? `perspective(300svh) rotateX(${(90 * turn ** 0.75).toFixed(3)}deg)` : "";
      el.style.setProperty("--shade", (under ? -turn * 0.72 : turn > 0 ? turn * 0.4 : 0).toFixed(3));
      el.style.visibility = Math.abs(turn) < 1 ? "" : "hidden";
    });
    const paint = () => {
      place(slides, !isSingle);
      place(panels, isSingle);
    };

    /** The page lies flat: let its arrival animation play. It is reset once the page is out of sight. */
    const settle = () => panels.forEach((el, i) => {
      const shown = isSingle ? i === current : owner[i] === owner[current];
      el.toggleAttribute("data-seen", shown);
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

    const go = (stop: number, released = false) => {
      const to = clamp(stop, 0, lastStop());
      current = pageOf(to);
      setView({ page: current, single: isSingle });
      const id = chapters[owner[current]].id;
      history.replaceState(history.state, "", current ? `#${id}` : location.pathname + location.search);
      glide(to, released);
    };
    turnBy.current = (d) => go(stopOf(current) + d);

    const fit = () => {
      isSingle = tall.matches;
      for (const el of root.querySelectorAll<HTMLElement>(".page-text")) el.toggleAttribute("data-scroll", el.scrollHeight > el.clientHeight + 1);
      pos = stopOf(current);
      go(pos);
    };
    /** First panel of the chapter named in the address, or the opening slide */
    const linked = () => starts[Math.max(0, chapters.findIndex((c) => c.id === location.hash.slice(1)))];
    const fromHash = () => go(stopOf(linked()));

    // --- drag up or down, or swipe sideways ---
    let grab: { id: number; x: number; y: number; pos: number; stop: number; axis: "" | "x" | "y"; at: number } | null = null;
    let dragged = false;

    const down = (e: PointerEvent) => {
      dragged = false;
      if (!e.isPrimary || e.button || (e.target as Element).closest("button")) return;
      grab = { id: e.pointerId, x: e.clientX, y: e.clientY, pos, stop: stopOf(current), axis: "", at: e.timeStamp };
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
      pos = clamp(grab.pos - dy / root.clientHeight, Math.max(0, grab.stop - 1), Math.min(lastStop(), grab.stop + 1));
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
      go(stopOf(current) + Math.sign(sum));
      sum = 0;
    };

    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || root.closest("[inert]")) return; // still in the envelope
      const now = stopOf(current);
      const to = { ArrowRight: now + 1, ArrowDown: now + 1, PageDown: now + 1, ArrowLeft: now - 1, ArrowUp: now - 1, PageUp: now - 1, Home: 0, End: lastStop() }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      go(to);
    };
    // The browser's own image and link dragging would cancel the swipe
    const noDrag = (e: Event) => e.preventDefault();
    current = linked(); // a link to a chapter starts there
    fit();
    tall.addEventListener("change", fit);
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
      tall.removeEventListener("change", fit);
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
  }, [chapters, owner, starts, lastPage]);

  const atEnd = single ? page === lastPage : now === chapters.length - 1;

  return (
    <div ref={stage} className="stage">
      <main className="slides">
        {chapters.map((c, i) => (
          <section key={c.id} aria-label={c.name} className="slide">
            {c.panels.map((panel, k) => {
              const open = single ? starts[i] + k === page : i === now;
              return <div key={k} className="panel" inert={!open} data-active={open || undefined}>{panel}</div>;
            })}
          </section>
        ))}
      </main>

      {/* Keyboard and screen-reader controls: they appear only when focused */}
      <div className="controls">
        <button type="button" disabled={page === 0} onClick={() => turnBy.current(-1)}>Previous page</button>
        <button type="button" disabled={atEnd} onClick={() => turnBy.current(1)}>Next page</button>
        <p aria-live="polite">{chapters[now].name}, page {(single ? page : now) + 1} of {single ? lastPage + 1 : chapters.length}</p>
      </div>
    </div>
  );
}
