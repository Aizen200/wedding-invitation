import Image from "next/image";
import type { CSSProperties } from "react";
import frame from "@/assets/frame-cover.webp";
import portrait from "@/assets/cover-portrait.webp";
import medallion from "@/assets/medallion.webp";

export const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;

/** The sealed scroll. Tapping it breaks the seal and the two rods unroll the invitation. */
export function Gate() {
  return (
    <button type="button" className="gate" aria-label="Open the invitation">
      <span className="gate-half gate-top"><i className="rod" /></span>
      <span className="gate-half gate-bottom"><i className="rod" /></span>
      <span className="gate-face">
        <span className="gate-names">Himakshi <em>&amp;</em> Jatan</span>
        <span className="roll">
          <i className="rod" />
          <i className="roll-paper" />
          <i className="thread" /><i className="thread" />
          <span className="seal"><i className="ganesha" /></span>
        </span>
        <span className="gate-date">2nd February 2027</span>
        <span className="gate-cue">Tap to open the invitation</span>
      </span>
    </button>
  );
}

export function Toran() {
  return (
    <div aria-hidden className="toran">
      <i className="swags" />
      {[4, 14, 86, 96].map((x, i) => (
        <i key={x} className={`strand ${i === 1 || i === 2 ? "strand-short" : ""}`} style={{ left: `${x}%`, "--w": `${i * -1.3}s` } as CSSProperties} />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <header className="hero" data-scrub="hero">
      <i aria-hidden className="sun" />
      <i aria-hidden className="palace palace-far" />
      <i aria-hidden className="palace palace-near" />
      <div className="hero-portrait">
        <Image
          src={portrait} alt="Sepia portrait of Himakshi in a gilded oval frame" preload fetchPriority="high" sizes="300px"
          className="absolute left-[15%] top-[16.5%] h-[66%] w-[69.5%] rounded-[50%] object-cover"
        />
        <Image src={frame} alt="" preload sizes="400px" className="absolute inset-0 size-full" />
      </div>
      <div className="hero-text">
        <h1>Himakshi <em>&amp;</em> Jatan</h1>
        <p>2nd February 2027</p>
      </div>
      <Toran />
    </header>
  );
}

/** Carved doors that swing open with the scroll onto Shiva and Parvati. */
export function Doors() {
  return (
    <section className="doors" data-scrub="pin">
      <div className="doors-pin">
        <div className="doorway">
          <div className="inner">
            <Image
              src={medallion} alt="Engraving of Shiva and Parvati dancing among lotuses" loading="eager"
              sizes="(min-width: 768px) 420px, 280px" className="medallion"
            />
            <div className="union">
              <h2 className="rise">Samarasya</h2>
              <p className="rise" style={delay(150)}>Two souls, one harmony</p>
              <p lang="gu" className="union-gu rise" style={delay(300)}>સમરસ્ય</p>
              <p lang="gu" className="rise" style={delay(450)}>બે આત્માઓ, એક સમરસતા</p>
            </div>
          </div>
          <i aria-hidden className="leaf leaf-left"><b /></i>
          <i aria-hidden className="leaf leaf-right"><b /></i>
          <i aria-hidden className="jamb" />
        </div>
        <Toran />
      </div>
    </section>
  );
}

export function Petals() {
  return (
    <div aria-hidden className="petals">
      {[6, 18, 31, 44, 57, 68, 81, 93].map((x, i) => (
        <i key={x} style={{ left: `${x}%`, "--t": `${15 + (i % 4) * 4}s`, "--w": `${i * -4.7}s`, "--s": 0.7 + (i % 3) * 0.25 } as CSSProperties} />
      ))}
    </div>
  );
}
