export default function SectionHead({ eyebrow, title, text }) {
  return (
    <header className="head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </header>
  );
}
