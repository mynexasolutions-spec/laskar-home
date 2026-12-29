import Image from "next/image";
import Icon from "./Icon";
import SectionHead from "./SectionHead";
import { services } from "@/lib/data";
import { waLink } from "@/lib/site";

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <SectionHead eyebrow="Our Services" title="Complete Cleaning Solutions for Every Home" text="From full-home deep cleaning to specific areas, we keep every corner of your home spotless." />
        <div className="services">
          {services.map((s) => (
            <article className="card reveal tilt" id={`service-${s.img}`} key={s.title}>
              <div className="pic">
                <Image src={`/images/${s.img}.jpg`} alt={s.title} fill sizes="(max-width: 720px) 100vw, (max-width: 980px) 50vw, 33vw" style={{ objectFit: "cover", objectPosition: s.position }} />
              </div>
              <i className="badge"><Icon name={s.icon} /></i>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <footer>
                <div><small>Starting at</small><b>₹{s.price}</b></div>
                <a className="btn btn-fill btn-sm" href={waLink(s.title)} target="_blank" rel="noopener">Contact Now</a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
