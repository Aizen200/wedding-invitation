import type { CSSProperties, ReactNode } from "react";

/** Artwork seen through a gold cusped arch. */
export function Window({ children }: { children: ReactNode }) {
  return (
    <div className="hall hall-left">
      <div className="window"><div className="view">{children}</div></div>
    </div>
  );
}

/** Details on a carved gold plaque, exactly as tall as the arch beside it. On phones it is written inside the arch, below the artwork. */
export function Plaque({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className="hall hall-right">
      <div className="plaque">
        <i aria-hidden className="crest" />
        <div aria-hidden className="frame"><i /><i /><i /><i /></div>
        <div className={`page-text plaque-text ${className}`}>{children}</div>
      </div>
    </div>
  );
}

/** The palace at dusk, filling a whole page; by night for the countdown. */
export function Palace({ night = false, children }: { night?: boolean; children: ReactNode }) {
  return (
    <div className={`palace-page ${night ? "night" : ""}`}>
      <div aria-hidden className="sky">
        <i className="sun" />
        <i className="palace palace-far" />
        <i className="palace palace-near" />
        <i className="swags" />
      </div>
      {!night && <div aria-hidden className="petals">
        {[6, 18, 31, 44, 57, 68, 81, 93].map((x, i) => (
          <i key={x} style={{ left: `${x}%`, "--dur": `${15 + (i % 4) * 4}s`, "--w": `${i * -4.7}s`, "--s": 0.7 + (i % 3) * 0.25 } as CSSProperties} />
        ))}
      </div>}
      {!night && <><i aria-hidden className="elephant elephant-left" /><i aria-hidden className="elephant elephant-right" /></>}
      <i aria-hidden className="strand strand-left" />
      <i aria-hidden className="strand strand-right" />
      {children}
    </div>
  );
}
