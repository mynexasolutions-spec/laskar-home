import Link from "next/link";
import Bubbles from "@/components/Bubbles";
import Icon from "@/components/Icon";
import { waLink } from "@/lib/site";

export const metadata = {
  title: { absolute: "Page Not Found | Laskar" },
  description: "This page does not exist. Go back to the Laskar home page or contact us.",
};

export default function NotFound() {
  return (
    <main id="top" className="lost">
      <Bubbles />
      <div className="wrap">
        <p className="lost-code" aria-hidden="true">404</p>
        <h1>This Page Got Cleaned Away</h1>
        <p>The link may be old or typed incorrectly. Let’s get you back.</p>
        <div className="actions">
          <Link className="btn btn-fill" href="/">Back to Home <Icon name="arrow" className="arrow" /></Link>
          <Link className="btn btn-line" href="/services">See Services</Link>
          <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener"><Icon name="wa" />WhatsApp Us</a>
        </div>
      </div>
    </main>
  );
}
