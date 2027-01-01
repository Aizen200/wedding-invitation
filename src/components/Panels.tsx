import type { CSSProperties, ReactNode } from "react";

type Half = "left" | "right";

/** A giant word across both panels of a page. Each panel carries the whole word and shows its half. */
export function Title({ word, half }: { word: string; half: Half }) {
  const style = { "--n": word.length, "--odd": word.length % 2 } as CSSProperties;
  return <p aria-hidden className={`title title-${half}`} data-word={word} style={style}>{word}</p>;
}

/** The palace at dusk, filling a whole page. */
export function Palace({ night = false, children }: { night?: boolean; children: ReactNode }) {
  return (
    <div className={`palace-page ${night ? "night" : ""}`}>
      <div aria-hidden className="sky">
        <i className="sun" />
        <i className="palace palace-far" />
        <i className="palace palace-near" />
        <i className="swags" />
      </div>
      {!night && (
        <div aria-hidden className="petals">
          {[6, 18, 31, 44, 57, 68, 81, 93].map((x, i) => (
            <i key={x} style={{ left: `${x}%`, "--dur": `${15 + (i % 4) * 4}s`, "--w": `${i * -4.7}s`, "--s": 0.7 + (i % 3) * 0.25 } as CSSProperties} />
          ))}
        </div>
      )}
      {!night && <><i aria-hidden className="elephant elephant-left" /><i aria-hidden className="elephant elephant-right" /></>}
      <i aria-hidden className="strand strand-left" />
      <i aria-hidden className="strand strand-right" />
      {children}
    </div>
  );
}
