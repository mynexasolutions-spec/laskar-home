import Icon from "./Icon";
import SectionHead from "./SectionHead";
import { AREAS, waLink } from "@/lib/site";

export default function Areas() {
  return (
    <section className="section" id="areas">
      <div className="wrap">
        <SectionHead eyebrow="Areas We Serve" title="Now Cleaning in West Hyderabad" />
        <div className="areas">
          {AREAS.map((area) => (
            <article className="area reveal" key={area}>
              <Icon name="pin" />
              <h3>{area}</h3>
              <p>Home, kitchen, bathroom and sofa deep cleaning.</p>
              <a className="btn btn-white btn-sm" href={waLink(`a deep cleaning in ${area}`)} target="_blank" rel="noopener">Book in {area}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
