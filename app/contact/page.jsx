import { pageMeta } from "@/lib/seo";
import BookingForm from "@/components/BookingForm";
import Follow from "@/components/Follow";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { AREAS, EMAIL, PHONE_DISPLAY, mailLink, telLink, waLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Laskar | Book Home Cleaning in Hyderabad",
  description: "Call or WhatsApp Laskar to book home deep cleaning in Narsingi, Manikonda and Kokapet, Hyderabad.",
  path: "/contact",
});

export default function Contact() {
  return (
    <main id="top">
      <PageHero eyebrow="Contact Us" title="Let’s Make Your Home Sparkle" text="Call, message on WhatsApp, or send a booking request below." />

      <div className="wrap contact-cards">
        <a className="info-card reveal" href={telLink}>
          <i><Icon name="phone" /></i>
          <h3>Call Us</h3>
          <p>{PHONE_DISPLAY}</p>
          <span className="btn btn-fill btn-sm"><Icon name="phone" />Call Now</span>
        </a>
        <a className="info-card reveal" href={waLink()} target="_blank" rel="noopener">
          <i><Icon name="wa" /></i>
          <h3>WhatsApp</h3>
          <p>Send your home size and area.</p>
          <span className="btn btn-wa btn-sm"><Icon name="wa" />Chat Now</span>
        </a>
        <a className="info-card reveal" href={mailLink}>
          <i><Icon name="mail" /></i>
          <h3>Email Us</h3>
          <p>{EMAIL.split("@")[0]}<wbr />@{EMAIL.split("@")[1]}</p>
          <span className="btn btn-line btn-sm"><Icon name="mail" />Send Email</span>
        </a>
        <div className="info-card reveal">
          <i><Icon name="pin" /></i>
          <h3>Service Areas</h3>
          <p>{AREAS.join(", ")}</p>
          <b>Hyderabad</b>
        </div>
      </div>

      <BookingForm />
      <Follow />
    </main>
  );
}
