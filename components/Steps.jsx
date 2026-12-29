import SectionHead from "./SectionHead";

const steps = [
  ["Book", "Call us or send a WhatsApp message with your home size and area."],
  ["We Clean", "Our trained team arrives with equipment and eco-friendly chemicals."],
  ["Inspect & Relax", "Check the work with our team, then enjoy your fresh home."],
];

export default function Steps() {
  return (
    <section className="section tint">
      <div className="wrap">
        <SectionHead eyebrow="How it works" title="Spotless in 3 Simple Steps" />
        <ol className="steps">
          {steps.map(([title, text], i) => (
            <li className="reveal" key={title}><b>{i + 1}</b><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
