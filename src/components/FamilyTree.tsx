import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import frame from "@/assets/frame-oval.webp";

/** When each portrait and line arrives, in ms: grandparents, then parents, then the couple */
const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;

export type Person = { photo: StaticImageData; name: string; lines?: string[] };
type Side = { grandparents: [Person, Person]; parent: Person };
export type Family = { title: string; sides: [Side, Side]; child: Person };

function Portrait({ person, at }: { person: Person; at: number }) {
  return (
    <figure className="person" style={delay(at)}>
      <div className="relative aspect-[322/448] w-(--f)">
        <Image
          src={person.photo} alt="" sizes="(max-aspect-ratio: 1/1) 27vw, 180px"
          className="absolute left-[2.5%] top-[10%] h-[84.5%] w-[95%] rounded-[50%] object-cover"
        />
        <Image src={frame} alt="" sizes="(max-aspect-ratio: 1/1) 27vw, 180px" className="absolute inset-0 size-full" />
      </div>
      <figcaption>
        {person.lines
          ? person.lines.map((l) => <span key={l} className="block">{l} </span>)
          : person.name}
      </figcaption>
    </figure>
  );
}

export function FamilyTree({ family }: { family: Family }) {
  return (
    <section className="page-text paper tree">
      <h2>{family.title}</h2>
      <div className="branches">
        {family.sides.map(({ grandparents, parent }, s) => (
          <div key={parent.name} className="flex flex-col">
            <div className="pair">
              <span className="line line-h pair-link" style={delay(700)} />
              <span className="line line-v pair-stem" style={delay(1000)} />
              {grandparents.map((p, i) => <Portrait key={p.name} person={p} at={300 + i * 140} />)}
            </div>
            <div className={`parent ${s ? "mother" : "father"}`}>
              <span className="line line-h couple-link" style={delay(1650)} />
              {s === 0 && <span className="line line-v couple-stem" style={delay(2050)} />}
              <Portrait person={parent} at={1300} />
            </div>
          </div>
        ))}
      </div>
      <div className="child"><Portrait person={family.child} at={2350} /></div>
    </section>
  );
}
