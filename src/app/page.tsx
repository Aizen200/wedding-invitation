import Image from "next/image";
import { Countdown } from "@/components/Countdown";
import { Envelope } from "@/components/Envelope";
import { Blossoms, Diyas, Scene, Sunbeams, Venue } from "@/components/Event";
import { FamilyTree } from "@/components/FamilyTree";
import { Palace, Plaque, Window } from "@/components/Panels";
import { Slides, type Chapter } from "@/components/Slides";
import { gada, shah } from "@/content/families";
import medallion from "@/assets/medallion.webp";
import shiva from "@/assets/shiva.webp";
import haldi from "@/assets/scene-haldi.webp";
import wedding from "@/assets/scene-wedding.webp";
import reception from "@/assets/scene-reception.webp";

const gymkhana = "Dadar Parsee Colony Gymkhana, Dr. Babasaheb Ambedkar Road, Dadar East, Mumbai";

// One chapter per page.
const chapters: Chapter[] = [
  {
    id: "invitation", name: "Invitation",
    panels: [
        <Palace key="hero">
          <div className="invite">
            <i aria-hidden className="invite-arch" />
            <div className="names">
              <i role="img" aria-label="Shri Ganesha" className="ganesha" />
              <p>Together with their families</p>
              <h1><span>Himakshi</span> <em>&amp;</em> <span>Jatan</span></h1>
              <p>are getting married!</p>
              <p className="names-date">2nd February 2027</p>
            </div>
          </div>
        </Palace>,
    ],
  },
  {
    id: "samarasya", name: "Samarasya",
    panels: [
        <Window key="sam-l">
          <div className="union">
            <Image src={medallion} alt="Engraving of Shiva and Parvati dancing among lotuses" sizes="(max-aspect-ratio: 1/1) 80vw, 36vw" loading="eager" className="medallion" />
            <div>
              <p>Two souls, one harmony</p>
              <p lang="gu">બે આત્માઓ, એક સમરસતા</p>
            </div>
          </div>
        </Window>,
        <Plaque key="sam-r" className="message">
          <h2>Samarasya</h2>
          <div className="tall-only">
            <p>Two souls, one harmony</p>
            <p lang="gu">બે આત્માઓ, એક સમરસતા</p>
          </div>
          <p>In Shaivism, Samarasya is the perfect union of two cosmic energies: Shiva and Parvati.</p>
          <p>Just as their union is timeless and inseparable, may this new bond between <strong>Himakshi &amp; Jatan</strong> be blessed with enduring love, unwavering commitment and deep understanding, today and always.</p>
          <i aria-hidden className="divider" />
          <div lang="gu">
            <p>શૈવ દર્શનમાં, સમરસ્ય એટલે બે દિવ્ય શક્તિઓ — શિવ અને પાર્વતીના સંપૂર્ણ મિલનનું પ્રતીક.</p>
            <p>જેમ તેમનું મિલન શાશ્વત અને અતૂટ છે, તેમ <strong>હિમાક્ષી અને જતનના</strong> આ નવા સંબંધને પણ: અખંડ પ્રેમ, અડગ પ્રતિબદ્ધતા અને ઊંડી સમજણનો આશીર્વાદ પ્રાપ્ત થાય — આજે અને સદાય.</p>
          </div>
        </Plaque>,
    ],
  },
  {
    id: "families", name: "Families", split: true,
    panels: [
        <FamilyTree key="shah" family={shah} />,
        <FamilyTree key="gada" family={gada} />,
    ],
  },
  {
    id: "haldi", name: "Haldi",
    panels: [
        <Window key="haldi-l">
          <Scene focus={0.55} image={haldi} effect={<Sunbeams />} alt="Trays of haldi, marigolds and mehendi cones beneath a carved stone arch" />
        </Window>,
        <Plaque key="haldi-r">
          <div className="invocation">
            <p>|| Shri Ganeshay Namah ||</p>
            <p>|| Shri Mamal Mataye Namah ||</p>
            <p>|| Shri Jakh Dadaye Namah ||</p>
          </div>
          <p>Dungarshi Jagshi Shah family invites you to their daughter Himakshi’s</p>
          <h2>Samorta - Mehendi - Haldi</h2>
          <div className="when">
            <p>31st January 2027</p>
            <p className="time">11am onwards</p>
          </div>
          <Venue
            lines={["Hotel Sai Palace Grand,", "2nd Floor, Celebration Banquet,", "Evershine Nagar, Link Road, Malad West"]}
            query="Hotel Sai Palace Grand, Evershine Nagar, Link Road, Malad West, Mumbai"
          />
          <p className="note">Valet parking available</p>
        </Plaque>,
    ],
  },
  {
    id: "wedding", name: "Wedding",
    panels: [
        <Window key="wedding-l">
          <Scene focus={0.5} image={wedding} effect={<Blossoms />} alt="A palace courtyard with a flower-decked palanquin and a caparisoned elephant" />
        </Window>,
        <Plaque key="wedding-r" className="dense">
          <i role="img" aria-label="Shri Ganesha" className="ganesha" />
          <h2>Wedding Ceremony</h2>
          <p>We, Namrata and Ajay, request your gracious presence on the wedding occasion of our daughter</p>
          <div>
            <p className="couple">Himakshi <em>with</em> Jatan</p>
            <p className="note">(S/o Mrs.&nbsp;Nita and Mr.&nbsp;Paresh Mahendra Gada)</p>
          </div>
          <div className="when">
            <p>2nd February 2027</p>
            <div className="times">
              <p>Samaiyu: <span className="time">3:30pm</span></p>
              <p>Hast Melap: <span className="time">4:00pm</span></p>
            </div>
          </div>
          <p>Invite for 2 people</p>
          <Venue lines={["Dadar Parsee Colony Gymkhana", "Dr. Babasaheb Ambedkar Road", "Dadar East"]} query={gymkhana} />
          <p className="note">Valet parking available</p>
        </Plaque>,
    ],
  },
  {
    id: "reception", name: "Reception",
    panels: [
        <Window key="reception-l">
          <Scene focus={0.6} image={reception} effect={<Diyas />} alt="A vintage convertible with a Just Married sign in a lamplit palace courtyard" />
        </Window>,
        <Plaque key="reception-r" className="dense">
          <Image src={shiva} alt="Lord Shiva" className="shiva" />
          <h2>Reception</h2>
          <p>Two families, two hearts and one beautiful bond to cherish forever. With immense joy, we invite you to celebrate the reception of</p>
          <p className="couple">Himakshi <em>and</em> Jatan</p>
          <div className="when">
            <p>2nd February 2027</p>
            <p className="time">6pm to 9pm</p>
          </div>
          <Venue lines={["Dadar Parsee Colony Gymkhana", "Dr. Babasaheb Ambedkar Road, Dadar East"]} query={gymkhana} />
          <p className="blessings">Only Blessings</p>
          <div>
            <p>Awaiting your presence,</p>
            <p>Mrs. Parul &amp; Mr.&nbsp;Manish&nbsp;Shah,</p>
            <p>Mrs. Ami &amp; Mr.&nbsp;Rajesh&nbsp;Shah,</p>
            <p>Mrs. Namrata &amp; Mr.&nbsp;Ajay&nbsp;Shah and family</p>
          </div>
          <p className="note">Valet parking available</p>
        </Plaque>,
    ],
  },
  {
    id: "countdown", name: "Countdown",
    panels: [
        <Palace key="end" night>
          <div className="closing">
            <p lang="gu" className="closing-gu">હિમાક્ષી &amp; જતન</p>
            <p className="closing-names">Himakshi &amp; Jatan</p>
            <p>2nd February 2027</p>
            <Countdown />
          </div>
        </Palace>,
    ],
  },
];

export default function Home() {
  return (
    <Envelope>
      <Slides chapters={chapters} />
    </Envelope>
  );
}
