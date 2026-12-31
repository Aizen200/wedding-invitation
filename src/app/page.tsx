import Image from "next/image";
import { Blossoms, Diyas, Event, Sunbeams, Venue } from "@/components/Event";
import { FamilyTree } from "@/components/FamilyTree";
import { Motion } from "@/components/Motion";
import { Doors, Gate, Hero, Petals, Toran, delay } from "@/components/Opening";
import { gada, shah } from "@/content/families";
import shiva from "@/assets/shiva.webp";
import haldi from "@/assets/scene-haldi.webp";
import wedding from "@/assets/scene-wedding.webp";
import reception from "@/assets/scene-reception.webp";

const gymkhana = "Dadar Parsee Colony Gymkhana, Dr. Babasaheb Ambedkar Road, Dadar East, Mumbai";

export default function Home() {
  return (
    <>
      <Motion />
      <Gate />
      <Petals />
      <main>
        <Hero />
        <Doors />

        <div className="parchment">
          <i aria-hidden className="crown" />
          <section className="message" data-reveal>
            <div className="rise">
              <p>In Shaivism, Samarasya is the perfect union of two cosmic energies: Shiva and Parvati.</p>
              <p>Just as their union is timeless and inseparable, may this new bond between <strong>Himakshi &amp; Jatan</strong> be blessed with enduring love, unwavering commitment and deep understanding, today and always.</p>
            </div>
            <div lang="gu" className="rise" style={delay(250)}>
              <p>શૈવ દર્શનમાં, સમરસ્ય એટલે બે દિવ્ય શક્તિઓ — શિવ અને પાર્વતીના સંપૂર્ણ મિલનનું પ્રતીક.</p>
              <p>જેમ તેમનું મિલન શાશ્વત અને અતૂટ છે, તેમ <strong>હિમાક્ષી અને જતનના</strong> આ નવા સંબંધને પણ: અખંડ પ્રેમ, અડગ પ્રતિબદ્ધતા અને ઊંડી સમજણનો આશીર્વાદ પ્રાપ્ત થાય — આજે અને સદાય.</p>
            </div>
          </section>
          <FamilyTree family={shah} />
          <i aria-hidden className="divider" />
          <FamilyTree family={gada} />
        </div>

        <div className="events">
          <i aria-hidden className="hem" />
          <Event image={haldi} effect={<Sunbeams />} alt="Trays of haldi, marigolds and mehendi cones beneath a carved stone arch">
            <div className="rise">
              <p>|| Shri Ganeshay Namah ||</p>
              <p>|| Shri Mamal Mataye Namah ||</p>
              <p>|| Shri Jakh Dadaye Namah ||</p>
            </div>
            <p className="rise" style={delay(120)}>Dungarshi Jagshi Shah family invites you to their daughter Himakshi’s</p>
            <h2 className="rise" style={delay(240)}>Samorta - Mehendi - Haldi</h2>
            <div className="rise when" style={delay(360)}>
              <p>31st January 2027</p>
              <p className="time">11am onwards</p>
            </div>
            <div className="rise" style={delay(480)}>
              <Venue
                lines={["Hotel Sai Palace Grand,", "2nd Floor, Celebration Banquet,", "Evershine Nagar, Link Road, Malad West"]}
                query="Hotel Sai Palace Grand, Evershine Nagar, Link Road, Malad West, Mumbai"
              />
            </div>
            <p className="rise note" style={delay(600)}>Valet parking available</p>
          </Event>

          <Event image={wedding} effect={<Blossoms />} alt="A palace courtyard with a flower-decked palanquin and a caparisoned elephant">
            <div className="rise">
              <i role="img" aria-label="Shri Ganesha" className="ganesha" />
              <h2>Wedding Ceremony</h2>
            </div>
            <p className="rise" style={delay(120)}>We, Namrata and Ajay, request your gracious presence on the wedding occasion of our daughter</p>
            <div className="rise" style={delay(240)}>
              <p className="couple">Himakshi <em>with</em> Jatan</p>
              <p className="note">(S/o Mrs. Nita and Mr. Paresh Mahendra Gada)</p>
            </div>
            <div className="rise when" style={delay(360)}>
              <p>2nd February 2027</p>
              <div className="times">
                <p>Samaiyu: <span className="time">3:30pm</span></p>
                <p>Hast Melap: <span className="time">4:00pm</span></p>
              </div>
            </div>
            <p className="rise" style={delay(440)}>Invite for 2 people</p>
            <div className="rise" style={delay(520)}>
              <Venue lines={["Dadar Parsee Colony Gymkhana", "Dr. Babasaheb Ambedkar Road", "Dadar East"]} query={gymkhana} />
            </div>
            <p className="rise note" style={delay(600)}>Valet parking available</p>
          </Event>

          <Event image={reception} effect={<Diyas />} alt="A vintage convertible with a Just Married sign in a lamplit palace courtyard">
            <div className="rise">
              <Image src={shiva} alt="Lord Shiva" className="mx-auto h-24 w-auto" />
              <h2>Reception</h2>
            </div>
            <p className="rise" style={delay(120)}>Two families, two hearts and one beautiful bond to cherish forever. With immense joy, we invite you to celebrate the reception of</p>
            <p className="rise couple" style={delay(240)}>Himakshi <em>and</em> Jatan</p>
            <div className="rise when" style={delay(360)}>
              <p>2nd February 2027</p>
              <p className="time">6pm to 9pm</p>
            </div>
            <div className="rise" style={delay(480)}>
              <Venue lines={["Dadar Parsee Colony Gymkhana", "Dr. Babasaheb Ambedkar Road, Dadar East"]} query={gymkhana} />
            </div>
            <p className="rise italic" style={delay(540)}>Only Blessings</p>
            <div className="rise" style={delay(600)}>
              <p>Awaiting your presence,</p>
              <p>Mrs. Parul &amp; Mr. Manish Shah,</p>
              <p>Mrs. Ami &amp; Mr. Rajesh Shah,</p>
              <p>Mrs. Namrata &amp; Mr. Ajay Shah and family</p>
            </div>
            <p className="rise note" style={delay(660)}>Valet parking available</p>
          </Event>
        </div>

        <footer className="closing" data-scrub="pass">
          <i aria-hidden className="sun" />
          <i aria-hidden className="palace palace-far" />
          <i aria-hidden className="palace palace-near" />
          <div className="closing-text" data-reveal>
            <p lang="gu" className="closing-gu rise">હિમાક્ષી &amp; જતન</p>
            <p className="closing-names rise" style={delay(200)}>Himakshi &amp; Jatan</p>
            <p className="rise" style={delay(300)}>2nd February 2027</p>
            <div className="countdown rise" style={delay(450)}>
              {["days", "hours", "minutes", "seconds"].map((u) => (
                <div key={u}><b data-unit={u}>--</b><span>{u}</span></div>
              ))}
            </div>
          </div>
          <Toran />
        </footer>
      </main>
    </>
  );
}
