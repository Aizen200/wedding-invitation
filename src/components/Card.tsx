import type { CSSProperties, ReactNode } from "react";
import { Star } from "./Star";

export const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;

/** One parchment page of the stack. */
export function Card({ order, id, className = "", children }: {
  order: number; id?: string; className?: string; children: ReactNode;
}) {
  return (
    <section id={id} className={`card ${className}`} style={{ "--n": order, zIndex: 40 - order } as CSSProperties}>
      <div className="sheet paper"><Border /><div className="page">{children}</div></div>
    </section>
  );
}

/** Gold rules around a page, with interlocked corners and a star set into the top. */
function Border() {
  return (
    <div aria-hidden className="border-gold">
      <div className="rules"><i /><i /><i /></div>
      {["tl", "tr", "bl", "br"].map((c) => (
        <svg key={c} viewBox="0 0 80 80" className={`corner corner-${c}`} fill="none">
          <g className="corner-light" transform="translate(1.2 1.2)"><path d="M0 44H44V0M10 64V10H64M20 78V20H78" /></g>
          <path className="corner-gold" d="M0 44H44V0M10 64V10H64M20 78V20H78" />
          <path className="corner-star" d="M32 23l2.4 6.6L41 32l-6.6 2.4L32 41l-2.4-6.6L23 32l6.6-2.4z" />
        </svg>
      ))}
      <Star className="crest" />
    </div>
  );
}

/** A gold chain above the stack; the ruby pendant slides along it as the guest reads. */
export function Chain() {
  return (
    <div aria-hidden className="chain">
      <div className="links" />
      <div className="links links-lit" />
      <div className="pendant-track">
        <svg viewBox="-30 -30 60 60" className="pendant">
          <defs>
            <linearGradient id="kundan" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#fff3c9" /><stop offset=".5" stopColor="#dca84e" /><stop offset="1" stopColor="#8a5a1f" />
            </linearGradient>
            <radialGradient id="ruby" cx=".38" cy=".3" r=".8">
              <stop stopColor="#ff8a86" /><stop offset=".4" stopColor="#c81f38" /><stop offset="1" stopColor="#5c0714" />
            </radialGradient>
            <radialGradient id="halo"><stop stopColor="#ffd98a" stopOpacity=".6" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
          </defs>
          <circle r="30" fill="url(#halo)" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45})`}>
              <path d="M0 -21C5 -16 5 -11 0 -7C-5 -11 -5 -16 0 -21Z" fill="url(#kundan)" stroke="#6b4214" strokeWidth=".7" />
              <circle cy="-13.4" r="1.7" fill="url(#ruby)" />
            </g>
          ))}
          <circle r="9.4" fill="url(#kundan)" stroke="#6b4214" strokeWidth=".7" />
          <circle r="6.6" fill="url(#ruby)" stroke="#ffe9b3" strokeWidth=".8" />
          <path d="M-3.6 -2.6Q-1.6 -5 1.4 -4.4" stroke="#fff" strokeOpacity=".75" strokeWidth="1.1" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    </div>
  );
}

/** Lettering pressed into the paper that then takes ink. */
export function Pressed({ children, at = 500 }: { children: ReactNode; at?: number }) {
  return <span className="pressed" style={delay(at)}>{children}</span>;
}

/** A time whose digits roll into place. */
export function Rolling({ children }: { children: string }) {
  return (
    <span className="rolling">
      <span className="sr-only">{children}</span>
      <span aria-hidden>
        {[...children].map((c, i) =>
          /\d/.test(c) ? (
            <span key={i} className="digit" style={{ "--v": Number(c) + 10, "--d": 500 + i * 110 } as CSSProperties}>
              <span>{Array.from({ length: Number(c) + 11 }, (_, n) => <b key={n}>{n % 10}</b>)}</span>
            </span>
          ) : <span key={i} className="whitespace-pre">{c}</span>,
        )}
      </span>
    </span>
  );
}
