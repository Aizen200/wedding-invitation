import Image from "next/image";
import { Card, Chain, Pressed, Rolling, delay } from "@/components/Card";
import { Cover } from "@/components/Cover";
import { Deck } from "@/components/Deck";
import { Blossoms, Diyas, EventCards, Sunbeams, Venue } from "@/components/EventCards";
import { FamilyTree } from "@/components/FamilyTree";
import { gada, shah } from "@/content/families";
import medallion from "@/assets/medallion.webp";
import ganesha from "@/assets/ganesha.webp";
import shiva from "@/assets/shiva.webp";
import haldi from "@/assets/scene-haldi.webp";
import wedding from "@/assets/scene-wedding.webp";
import reception from "@/assets/scene-reception.webp";

const gymkhana = "Dadar Parsee Colony Gymkhana, Dr. Babasaheb Ambedkar Road, Dadar East, Mumbai";

export default function Home() {
  return (
    <main>
      <Deck>
        <Chain />
        <Cover />

        <Card order={1} id="samarasya" className="union">
          <Image
            src={medallion} alt="Engraving of Shiva and Parvati dancing among lotuses" loading="eager"
            sizes="(min-width: 768px) 480px, 300px" className="rise union-art"
          />
          <div className="text-rust">
            <h2 className="union-title uppercase"><Pressed>Samarasya</Pressed></h2>
            <p className="rise text-ink" style={delay(900)}>Two souls, one harmony</p>
            <div lang="gu" className="mt-[1.3em] font-guj">
              <p className="union-title"><Pressed at={1200}>સમરસ્ય</Pressed></p>
              <p className="rise text-ink" style={delay(1600)}>બે આત્માઓ, એક સમરસતા</p>
            </div>
          </div>
        </Card>

        <Card order={2} className="message">
          <div className="rise" style={delay(200)}>
            <p>In Shaivism, Samarasya is the perfect union of two cosmic energies: Shiva and Parvati.</p>
            <p>Just as their union is timeless and inseparable, may this new bond between <strong>Himakshi &amp; Jatan</strong> be blessed with enduring love, unwavering commitment and deep understanding, today and always.</p>
          </div>
          <div lang="gu" className="rise font-guj" style={delay(500)}>
            <p>શૈવ દર્શનમાં, સમરસ્ય એટલે બે દિવ્ય શક્તિઓ — શિવ અને પાર્વતીના સંપૂર્ણ મિલનનું પ્રતીક.</p>
            <p>જેમ તેમનું મિલન શાશ્વત અને અતૂટ છે, તેમ <strong>હિમાક્ષી અને જતનના</strong> આ નવા સંબંધને પણ: અખંડ પ્રેમ, અડગ પ્રતિબદ્ધતા અને ઊંડી સમજણનો આશીર્વાદ પ્રાપ્ત થાય — આજે અને સદાય.</p>
          </div>
        </Card>

        <FamilyTree family={shah} order={3} />
        <FamilyTree family={gada} order={4} />

        <EventCards
          order={5} title="Samorta - Mehendi - Haldi" date="31st January 2027" image={haldi} effect={<Sunbeams />}
          alt="Trays of haldi, marigolds and mehendi cones beneath a carved stone arch"
        >
          <div className="rise text-center leading-[1.8]">
            <p>|| Shri Ganeshay Namah ||</p>
            <p>|| Shri Mamal Mataye Namah ||</p>
            <p>|| Shri Jakh Dadaye Namah ||</p>
          </div>
          <p className="rise" style={delay(150)}>Dungarshi Jagshi Shah family invites you to their daughter Himakshi’s</p>
          <h2 className="event-title long-title"><Pressed>Samorta - Mehendi - Haldi</Pressed></h2>
          <p className="rise" style={delay(400)}>31st January 2027</p>
          <p className="rise time" style={delay(400)}><Rolling>11am</Rolling> <span>onwards</span></p>
          <div className="rise" style={delay(650)}>
            <Venue
              lines={["Hotel Sai Palace Grand,", "2nd Floor, Celebration Banquet,", "Evershine Nagar, Link Road, Malad West"]}
              query="Hotel Sai Palace Grand, Evershine Nagar, Link Road, Malad West, Mumbai"
            />
          </div>
          <p className="rise" style={delay(800)}>Valet parking available</p>
        </EventCards>

        <EventCards
          order={7} title="Wedding Ceremony" date="2nd February 2027" image={wedding} effect={<Blossoms />}
          alt="A palace courtyard with a flower-decked palanquin and a caparisoned elephant"
        >
          <div className="text-center">
            <Image src={ganesha} alt="Shri Ganesha" className="rise deity" />
            <h2 className="event-title"><Pressed>Wedding Ceremony</Pressed></h2>
          </div>
          <p className="rise" style={delay(150)}>We, Namrata and Ajay, request your gracious presence on the wedding occasion of our daughter</p>
          <div className="rise" style={delay(300)}>
            <p className="event-title">Himakshi <span className="font-normal">with</span> Jatan</p>
            <p className="text-[.9em]">(S/o Mrs. Nita and Mr. Paresh Mahendra Gada)</p>
          </div>
          <p className="rise" style={delay(400)}>2nd February 2027</p>
          <div className="rise times" style={delay(400)}>
            <p className="time"><span>Samaiyu:</span> <Rolling>3:30pm</Rolling></p>
            <p className="time"><span>Hast Melap:</span> <Rolling>4:00pm</Rolling></p>
          </div>
          <p className="rise" style={delay(600)}>Invite for 2 people</p>
          <div className="rise" style={delay(700)}>
            <Venue lines={["Dadar Parsee Colony Gymkhana", "Dr. Babasaheb Ambedkar Road", "Dadar East"]} query={gymkhana} />
          </div>
          <p className="rise" style={delay(800)}>Valet parking available</p>
        </EventCards>

        <EventCards
          order={9} title="Reception" date="2nd February 2027" image={reception} effect={<Diyas />}
          alt="A vintage convertible with a Just Married sign in a lamplit palace courtyard"
        >
          <div className="text-center">
            <Image src={shiva} alt="Lord Shiva" className="rise deity" />
            <h2 className="event-title"><Pressed>Reception</Pressed></h2>
          </div>
          <p className="rise" style={delay(150)}>Two families, two hearts and one beautiful bond to cherish forever. With immense joy, we invite you to celebrate the reception of</p>
          <p className="event-title rise" style={delay(300)}>Himakshi <span className="font-normal">and</span> Jatan</p>
          <p className="rise" style={delay(400)}>2nd February 2027</p>
          <p className="rise time" style={delay(400)}><Rolling>6pm to 9pm</Rolling></p>
          <div className="rise" style={delay(600)}>
            <Venue lines={["Dadar Parsee Colony Gymkhana", "Dr. Babasaheb Ambedkar Road, Dadar East"]} query={gymkhana} />
          </div>
          <p className="rise italic" style={delay(700)}>Only Blessings</p>
          <div className="rise" style={delay(800)}>
            <p>Awaiting your presence,</p>
            <p>Mrs. Parul &amp; Mr. Manish Shah,</p>
            <p>Mrs. Ami &amp; Mr. Rajesh Shah,</p>
            <p>Mrs. Namrata &amp; Mr. Ajay Shah and family</p>
          </div>
          <p className="rise" style={delay(900)}>Valet parking available</p>
        </EventCards>

        <Card order={11} className="closing">
          <p lang="gu" className="closing-names font-guj">
            <Pressed>હિમાક્ષી</Pressed> <Pressed at={900}>&amp;</Pressed> <Pressed at={1200}>જતન</Pressed>
          </p>
          <p className="rise event-title" style={delay(1500)}>Himakshi &amp; Jatan</p>
          <p className="rise" style={delay(1700)}>2nd February 2027</p>
          <p className="rise" style={delay(1900)} data-countdown />
        </Card>
      </Deck>
    </main>
  );
}
