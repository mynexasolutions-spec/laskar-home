import Image from "next/image";
import SectionHead from "./SectionHead";
import { rooms } from "@/lib/data";

export default function Included() {
  return (
    <section className="section" id="included">
      <div className="wrap">
        <SectionHead eyebrow="What's Included" title="Every Corner, Covered" text="Here is what we clean in each area." />
        <div className="rooms">
          {rooms.map((room) => (
            <article className="included reveal" key={room.name}>
              <div className="photo">
                <Image src={`/images/${room.img}.jpg`} alt={room.name} fill sizes="(max-width: 980px) 100vw, 55vw" />
              </div>
              <div className="info">
                <h3>{room.name}</h3>
                <ul>{room.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
