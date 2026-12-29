import Icon from "./Icon";
import SectionHead from "./SectionHead";
import { plans } from "@/lib/data";
import { waLink } from "@/lib/site";

export default function Packages() {
  return (
    <section className="section" id="packages">
      <div className="wrap">
        <SectionHead eyebrow="Packages" title="Deep Cleaning Packages" text="Choose the package for your home and contact us for details." />
        <div className="plans">
          {plans.map((p) => (
            <article className={`plan reveal ${p.popular ? "popular" : ""}`} key={p.size}>
              {p.popular && <span className="tag">MOST POPULAR</span>}
              <i><Icon name="home" /></i>
              <h3>{p.size} Deep Cleaning</h3>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <a className={`btn ${p.popular ? "btn-gold shine" : "btn-line"}`} href={waLink(`${p.size} Deep Cleaning`)} target="_blank" rel="noopener">Contact Now</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
