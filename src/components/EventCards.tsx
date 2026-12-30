import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Card, delay } from "./Card";

const vars = (v: Record<string, string>) => v as CSSProperties;

export function Sunbeams() {
  return (
    <>
      <div className="beam" />
      {[[18, 48], [30, 40], [38, 56], [52, 62], [60, 50], [70, 66], [45, 44]].map(([x, y], i) => (
        <span key={i} className="mote size-1 rounded-full bg-[#ffe9b8]"
          style={vars({ left: `${x}%`, top: `${y}%`, "--t": `${6 + (i % 3) * 2}s`, "--w": `${i * -1.7}s` })} />
      ))}
    </>
  );
}

export function Blossoms() {
  return (
    <>
      {[6, 17, 29, 40, 52, 63, 76, 88].map((x, i) => (
        <svg key={x} viewBox="0 0 20 20" className="petal"
          style={vars({ left: `${x}%`, top: `${(i * 7) % 20}%`, width: `${11 + (i % 3) * 4}px`, "--t": `${9 + (i % 4) * 2}s`, "--w": `${i * -2.3}s` })}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="10" cy="5" rx="3" ry="5" fill="#fbeccb" stroke="#8a6a45" strokeWidth=".6" transform={`rotate(${a} 10 10)`} />
          ))}
          <circle cx="10" cy="10" r="1.8" fill="#c9973f" />
        </svg>
      ))}
    </>
  );
}

export function Diyas() {
  // Positions of the painted flames, as percentages of the artwork.
  return [[17.8, 75.9], [81.8, 75.9], [24.5, 81.4], [75.4, 81.4], [8.9, 64.9], [90.8, 64.9]].map(([x, y], i) => (
    <span key={i} className="flame" style={vars({ left: `${x}%`, top: `${y}%`, "--t": `${0.9 + (i % 3) * 0.35}s`, "--w": `${i * -0.4}s` })} />
  ));
}

type EventProps = {
  order: number; title: string; date: string; image: StaticImageData; alt: string; effect: ReactNode; children: ReactNode;
};

function Scene({ image, alt, effect }: Pick<EventProps, "image" | "alt" | "effect">) {
  return (
    <div className="mount">
      <div><div><div>
        <div className="scene relative overflow-hidden">
          <Image src={image} alt={alt} sizes="(min-width: 560px) 480px, 90vw" className="h-auto w-full" />
          <div aria-hidden className="pointer-events-none absolute inset-0">{effect}</div>
        </div>
      </div></div></div>
    </div>
  );
}

/** One card on wide screens. On narrow ones the scene gets its own card before the details. */
export function EventCards({ order, title, date, image, alt, effect, children }: EventProps) {
  const scene = <Scene image={image} alt={alt} effect={effect} />;
  return (
    <>
      <Card order={order} className="event-scene lg:hidden">
        <div className="rise">{scene}</div>
        <div aria-hidden className="rise text-center" style={delay(350)}>
          <p className="event-title">{title}</p>
          <p className="mt-[.4em]">{date}</p>
        </div>
      </Card>
      <Card order={order + 1} className="event">
        <div className="rise event-art">{scene}</div>
        <div className="event-text">{children}</div>
      </Card>
    </>
  );
}

export function Venue({ lines, query }: { lines: string[]; query: string }) {
  return (
    <div>
      <address className="lines not-italic">{lines.map((l) => <span key={l}>{l}</span>)}</address>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
        target="_blank" rel="noopener noreferrer"
        className="inline-flex min-h-9 items-center font-bold text-rust underline underline-offset-4 hover:decoration-2"
      >
        Get directions
      </a>
    </div>
  );
}
