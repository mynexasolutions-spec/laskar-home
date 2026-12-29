import SectionHead from "./SectionHead";
import { faqs } from "@/lib/data";

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <SectionHead eyebrow="FAQ" title="Questions? Answered." />
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
