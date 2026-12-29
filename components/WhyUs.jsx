import Icon from "./Icon";
import SectionHead from "./SectionHead";
import { whyUs } from "@/lib/data";

export default function WhyUs() {
  return (
    <section className="section tint">
      <div className="wrap">
        <SectionHead eyebrow="Why Laskar" title="A Clean You Can Count On" />
        <ul className="why">
          {whyUs.map((w) => (
            <li className="reveal" key={w.title}>
              <i><Icon name={w.icon} /></i>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
