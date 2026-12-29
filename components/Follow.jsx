import Icon from "./Icon";
import SectionHead from "./SectionHead";
import { SOCIAL } from "@/lib/site";

export default function Follow() {
  return (
    <section className="section" id="follow">
      <div className="wrap">
        <SectionHead eyebrow="Follow Us" title="Stay Connected" text="See our latest updates on Instagram and Facebook." />
        <div className="follow">
          {SOCIAL.map((s) => (
            <a key={s.name} className={`follow-card reveal ${s.icon}`} href={s.url} target="_blank" rel="noopener">
              <Icon name={s.icon} />
              <h3>{s.name}</h3>
              <span className="btn btn-white btn-sm">Follow</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
