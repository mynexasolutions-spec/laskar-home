import Link from "next/link";
import Icon from "./Icon";
import { waLink } from "@/lib/site";

export default function CtaBanner() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta reveal">
          <h2>Ready for a fresher home?</h2>
          <p>Tell us your home size and area, and pick a date.</p>
          <div className="actions">
            <Link className="btn btn-gold shine" href="/contact">Contact Us <Icon name="arrow" className="arrow" /></Link>
            <a className="btn btn-white" href={waLink()} target="_blank" rel="noopener"><Icon name="wa" />Book on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
