import Image from "next/image";
import type { CSSProperties } from "react";
import frame from "@/assets/frame-cover.webp";
import portrait from "@/assets/cover-portrait.webp";

const NAMES = "Himakshi & Jatan";

/** Gold brocade edging: scalloped arches with lotus buds, and a lotus fan in each corner. */
function Zari() {
  return (
    <div aria-hidden className="zari">
      {["top", "bottom", "left", "right"].map((e) => <i key={e} className={`hem hem-${e}`} />)}
      {["tl", "tr", "bl", "br"].map((e) => <i key={e} className={`fan corner-${e}`} />)}
    </div>
  );
}

export function Cover() {
  return (
    <header className="card" style={{ "--n": 0, zIndex: 40 } as CSSProperties}>
      <div className="sheet cover">
        <Zari />

        <div className="emerge cover-frame relative">
          <Image
            src={portrait} alt="Sepia portrait of Himakshi in a gilded oval frame" preload fetchPriority="high" sizes="300px"
            className="absolute left-[15%] top-[16.5%] h-[66%] w-[69.5%] rounded-[50%] object-cover"
          />
          <div aria-hidden className="dusk absolute left-[15%] top-[16.5%] h-[66%] w-[69.5%] rounded-[50%]" />
          <Image src={frame} alt="" preload sizes="400px" className="absolute inset-0 size-full" />
          <div aria-hidden className="glint absolute inset-0" style={{ maskImage: `url(${frame.src})` }}><span /></div>
        </div>
        <h1 className="mt-5 text-[1.75rem] font-bold leading-tight md:text-5xl">
          <span className="sr-only">{NAMES}</span>
          <span aria-hidden className="whitespace-pre">
            {[...NAMES].map((c, i) => (
              <span key={i} className="key" style={{ "--i": i } as CSSProperties}>{c}</span>
            ))}
          </span>
        </h1>
        <a href="#samarasya" className="cue mt-2 inline-flex min-h-11 items-center underline decoration-gold underline-offset-8 md:text-lg">
          Open the invitation
        </a>
      </div>
    </header>
  );
}
