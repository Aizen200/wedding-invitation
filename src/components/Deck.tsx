"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Must match the "pinned" media query in globals.css. */
const PINNED = "(prefers-reduced-motion: no-preference) and (min-height: 560px)";
/** How closely a card follows the scroll; lower is softer, with more trailing. */
const STIFFNESS = 6;
/** How far ahead, in cards, the scroll may pull. Keeps a hard flick near three cards a second. */
const MAX_LEAD = 1;
const WEDDING = Date.parse("2027-02-02T15:30:00+05:30");

/** Share of each screen of scrolling, at either end, during which a card lies still. */
const REST = 0.06;

/**
 * A pinned stack of cards over ordinary page scrolling: nothing is locked or snapped. The top
 * card follows the scroll in both directions, tilting back as it is lifted off the stack.
 */
export function Deck({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = ref.current;
    if (!deck) return;
    const pinned = window.matchMedia(PINNED);
    let cards: HTMLElement[] = [];
    let index = -1;
    let pos = 0;
    let speed = 0;
    const chain = deck.querySelector<HTMLElement>(".chain");
    let frame = 0;
    let last = 0;

    // Scroll distance per card, set by the deck height in globals.css.
    const step = () => (deck.offsetHeight - deck.firstElementChild!.clientHeight) / (cards.length - 1);
    const target = () => {
      const x = Math.min(cards.length - 1, Math.max(0, window.scrollY / step()));
      const whole = Math.floor(x);
      const t = Math.min(1, Math.max(0, (x - whole - REST) / (1 - 2 * REST)));
      return whole + t * t * (3 - 2 * t);
    };
    const paint = () => {
      if (!pinned.matches) return;
      const top = Math.round(pos);
      if (top !== index) {
        index = top;
        cards.forEach((c, n) => {
          c.toggleAttribute("data-active", n === top);
          if (n <= top) c.setAttribute("data-seen", "");
        });
      }
      const q = Math.min(1, Math.max(0, pos / (cards.length - 1)));
      chain?.style.setProperty("--q", q.toFixed(5));
      // Transforms are set directly, on the few cards in view, so each frame is compositor work only.
      cards.forEach((c, n) => {
        const d = n - pos;
        const away = d <= -0.999 || d > 3.2;
        c.toggleAttribute("data-away", away);
        c.toggleAttribute("data-near", d > -1 && d < 3);
        if (away) return;
        const lift = Math.min(1, Math.max(0, -d));
        const depth = Math.min(3, Math.max(0, d));
        const lean = ((n % 3) - 1) * Math.min(1, depth);
        c.style.transform =
          `translate3d(0, calc(${(lift * -112).toFixed(3)}svh + ${(depth * 12).toFixed(2)}px), 0) ` +
          `rotateX(${(lift * 42).toFixed(3)}deg) rotate(${(lift * -1.5 + lean).toFixed(3)}deg) scale(${(1 - depth * 0.02).toFixed(4)})`;
      });
    };
    const tick = (now: number) => {
      const dt = Math.min(48, now - last) / 1000;
      last = now;
      const goal = target();
      const t = Math.min(pos + MAX_LEAD, Math.max(pos - MAX_LEAD, goal));
      // A critically damped spring: cards gather speed and settle without a jolt or a bounce.
      const gap = pos - t;
      const pull = (speed + STIFFNESS * gap) * dt;
      const fade = Math.exp(-STIFFNESS * dt);
      pos = t + (gap + pull) * fade;
      speed = (speed - STIFFNESS * pull) * fade;
      if (Math.abs(pos - goal) < 0.0002 && Math.abs(speed) < 0.002) {
        pos = goal;
        speed = 0;
      }
      paint();
      frame = pos === goal ? 0 : requestAnimationFrame(tick);
    };
    // Used by "Open the invitation" and keyboard focus only; any scroll input takes over.
    let glide = 0;
    const halt = () => {
      cancelAnimationFrame(glide);
      glide = 0;
    };
    const glideTo = (n: number, ms: number) => {
      halt();
      const from = window.scrollY;
      const to = Math.round(n * step());
      const start = performance.now();
      const move = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / ms));
        window.scrollTo({ top: from + (to - from) * (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2), behavior: "instant" });
        glide = t < 1 ? requestAnimationFrame(move) : 0;
      };
      glide = requestAnimationFrame(move);
    };
    const wake = () => {
      if (frame || !pinned.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    let distance = 0;
    const measure = () => {
      const current = cards[index];
      if (!pinned.matches) deck.querySelectorAll<HTMLElement>(".card").forEach((c) => c.style.removeProperty("transform"));
      cards = [...deck.querySelectorAll<HTMLElement>(".card")].filter((c) => getComputedStyle(c).display !== "none");
      // Keep the same card on top when the layout changes. A phone's address bar sliding away
      // also fires resize, but leaves the distance per card as it was.
      const n = cards.indexOf(current);
      const changed = Math.abs(step() - distance) > 1;
      distance = step();
      index = -1;
      if (pinned.matches && changed && n >= 0) {
        halt();
        window.scrollTo({ top: Math.round(n * step()), behavior: "instant" });
      }
      wake();
    };

    // Tabbing to a link on a buried card brings that card to the top.
    const onFocus = (e: FocusEvent) => {
      if (!pinned.matches) return;
      const n = cards.findIndex((c) => c.contains(e.target as Node));
      if (n >= 0 && n !== index) glideTo(n, 900);
    };
    const onClick = (e: MouseEvent) => {
      if (!pinned.matches || !(e.target as Element).closest(".cue")) return;
      e.preventDefault();
      glideTo(1, 1500);
    };

    const left = deck.querySelector("[data-countdown]");
    const count = () => {
      if (!left) return;
      const s = Math.floor((WEDDING - Date.now()) / 1000);
      const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
      left.textContent = s <= 0 ? "" : [
        plural(Math.floor(s / 86400), "day"),
        plural(Math.floor(s / 3600) % 24, "hour"),
        plural(Math.floor(s / 60) % 60, "minute"),
      ].join(", ") + " to go";
    };
    count();
    const clock = setInterval(count, 10_000);

    cards = [...deck.querySelectorAll<HTMLElement>(".card")].filter((c) => getComputedStyle(c).display !== "none");
    // Decode every picture up front, one at a time, so none has to be prepared mid-scroll.
    let mounted = true;
    void (async () => {
      for (const img of deck.querySelectorAll("img")) {
        if (!mounted) return;
        await img.decode().catch(() => {});
      }
    })();

    distance = step();
    pos = target();
    paint();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("wheel", halt, { passive: true });
    window.addEventListener("touchstart", halt, { passive: true });
    window.addEventListener("resize", measure);
    pinned.addEventListener("change", measure);
    deck.addEventListener("focusin", onFocus);
    deck.addEventListener("click", onClick);
    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      halt();
      clearInterval(clock);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("wheel", halt);
      window.removeEventListener("touchstart", halt);
      window.removeEventListener("resize", measure);
      pinned.removeEventListener("change", measure);
      deck.removeEventListener("focusin", onFocus);
      deck.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div ref={ref} className="deck">
      <div className="tabletop">{children}</div>
    </div>
  );
}
