import Link from "next/link";
import Bubbles from "./Bubbles";
import Icon from "./Icon";
import { AREAS, waLink } from "@/lib/site";

const delay = (d) => ({ "--d": d });

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" id="heroBg" />
        <Bubbles />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <span className="chip in" style={delay("0s")}>Professional Home Deep Cleaning in Hyderabad</span>
            <h1>
              <span className="line"><span style={delay(".12s")}>A Cleaner Home.</span></span>
              <span className="line"><span style={delay(".26s")}>A <em>Fresher Way</em> to Live.</span></span>
            </h1>
            <p className="in" style={delay(".45s")}>Expert full-home deep cleaning services in Narsingi, Manikonda and Kokapet, Hyderabad.</p>
            <div className="actions in" style={delay(".58s")}>
              <Link href="/contact" className="btn btn-fill shine">Book Your Cleaning <Icon name="arrow" className="arrow" /></Link>
              <a className="btn btn-line" href={waLink()} target="_blank" rel="noopener"><Icon name="wa" />Book on WhatsApp</a>
            </div>
            <ul className="trust in" style={delay(".72s")}>
              <li><i><Icon name="team" /></i>Trained<br />Cleaning Staff</li>
              <li><i><Icon name="leaf" /></i>Eco-Friendly<br />Chemicals</li>
              <li><i><Icon name="bolt" /></i>Same-Day<br />Service*</li>
            </ul>
          </div>
          <aside className="serving">
            <strong><Icon name="pin" />Serving in</strong>
            <ul>{AREAS.map((a) => <li key={a}>{a}</li>)}</ul>
          </aside>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[0, 1].map((copy) =>
            ["Full Home Deep Cleaning", "Kitchen Degreasing", "Bathroom Descaling", "Sofa Shampooing", "Move-In / Move-Out", "Post-Construction"].map((t) => (
              <span key={copy + t}>{t}</span>
            ))
          )}
        </div>
      </div>
    </>
  );
}
