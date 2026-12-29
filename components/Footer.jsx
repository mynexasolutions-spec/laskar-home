import Link from "next/link";
import Icon from "./Icon";
import { services } from "@/lib/data";
import { AREAS, BUSINESS_NAME, EMAIL, PHONE_DISPLAY, SOCIAL, mailLink, telLink, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <>
      <footer className="foot">
        <div className="wrap foot-grid">
          <div>
            <Link href="/" className="logo" aria-label="Laskar home"><svg><use href="#i-logo" /></svg></Link>
            <p>Professional full-home deep cleaning in Narsingi, Manikonda and Kokapet, Hyderabad.</p>
            <ul className="foot-contact">
              <li><Icon name="phone" /><a href={telLink}>{PHONE_DISPLAY}</a></li>
              <li><Icon name="mail" /><a href={mailLink}>{EMAIL}</a></li>
            </ul>
            <div className="foot-social">
              <a href={telLink} aria-label="Call us"><Icon name="phone" /></a>
              <a href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp us"><Icon name="wa" /></a>
              {SOCIAL.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener" aria-label={s.name}><Icon name={s.icon} /></a>
              ))}
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/packages">Packages</Link></li>
              <li><Link href="/#reviews">Reviews</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {services.map((s) => <li key={s.img}><Link href={`/services#service-${s.img}`}>{s.title}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>Areas We Serve</h4>
            <ul>
              {AREAS.map((a) => <li key={a}><Icon name="pin" />{a}, Hyderabad</li>)}
            </ul>
            <a className="btn btn-gold btn-sm" href={waLink()} target="_blank" rel="noopener">Book on WhatsApp</a>
          </div>
        </div>
        <div className="wrap foot-bottom">
          <span>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</span>
          <span>*Same-day service depends on slot availability.</span>
        </div>
      </footer>
      <div className="dock">
        <a className="btn btn-fill" href={telLink}><Icon name="phone" />Call Now</a>
        <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener"><Icon name="wa" />Book on WhatsApp</a>
      </div>
      <a className="float-wa float-call" href={telLink} aria-label="Call us"><Icon name="phone" /></a>
      <a className="float-wa" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Icon name="wa" /></a>
    </>
  );
}
