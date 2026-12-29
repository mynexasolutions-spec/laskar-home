import Icon from "./Icon";
import SectionHead from "./SectionHead";
import { plans } from "@/lib/data";
import { waLink } from "@/lib/site";

export default function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <SectionHead eyebrow="Pricing" title="Transparent Pricing. Spotless Results." text="Choose the right deep cleaning package for your home." />
        <div className="plans">
          {plans.map((p) => (
            <article className={`plan reveal ${p.popular ? "popular" : ""}`} key={p.size}>
              {p.popular && <span className="tag">MOST POPULAR</span>}
              <i><Icon name="home" /></i>
              <h3>{p.size} Deep Cleaning</h3>
              <div className="price">₹<span data-count={p.price}>{p.price.toLocaleString("en-IN")}</span></div>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <a className={`btn ${p.popular ? "btn-gold shine" : "btn-line"}`} href={waLink(`${p.size} Deep Cleaning`)} target="_blank" rel="noopener">Book {p.size}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
