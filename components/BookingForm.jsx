"use client";

import Icon from "./Icon";
import { services } from "@/lib/data";
import { AREAS, SOCIAL, telLink, waMessage } from "@/lib/site";

export default function BookingForm() {
  function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const message = `Hi Laskar, I want to book a cleaning.\nName: ${d.name}\nPhone: ${d.phone}\nArea: ${d.area}\nService: ${d.service}\nPreferred date: ${d.date || "Flexible"}${d.message ? `\nMessage: ${d.message}` : ""}`;
    window.open(waMessage(message), "_blank", "noopener");
  }

  return (
    <section className="section tint" id="contact">
      <div className="wrap booking">
        <header className="head reveal">
          <span className="eyebrow">Book Now</span>
          <h2>Ready for a fresher home?</h2>
          <p>Fill in the details and your booking request opens in WhatsApp, ready to send.</p>
          <div className="actions">
            <a className="btn btn-line" href={telLink}><Icon name="phone" />Call Now</a>
          </div>
          <div className="actions">
            {SOCIAL.map((s) => (
              <a key={s.name} className={`btn btn-social ${s.icon}`} href={s.url} target="_blank" rel="noopener"><Icon name={s.icon} />{s.name}</a>
            ))}
          </div>
        </header>
        <form className="form reveal" onSubmit={submit}>
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Phone number<input type="tel" name="phone" required autoComplete="tel" inputMode="tel" pattern="[0-9+ \-]{10,15}" title="Enter a valid phone number" /></label>
          <label>Area
            <select name="area">{AREAS.map((a) => <option key={a}>{a}</option>)}<option>Others</option></select>
          </label>
          <label>Service
            <select name="service">{services.map((s) => <option key={s.title}>{s.title}</option>)}<option>Others</option></select>
          </label>
          <label className="full">Preferred date<input type="date" name="date" /></label>
          <label className="full">Message<textarea name="message" rows={4} placeholder="Tell us about your home or any special requirement" /></label>
          <button className="btn btn-fill shine" type="submit"><Icon name="wa" />Send on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
