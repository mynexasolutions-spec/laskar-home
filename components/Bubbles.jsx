// Fixed values so server and browser render the same markup
const bubbles = Array.from({ length: 16 }, (_, i) => ({
  width: 10 + ((i * 13) % 34),
  height: 10 + ((i * 13) % 34),
  left: `${(i * 37) % 100}%`,
  animationDuration: `${9 + ((i * 7) % 10)}s`,
  animationDelay: `-${(i * 11) % 15}s`,
}));

export default function Bubbles() {
  return (
    <div className="bubbles" aria-hidden="true">
      {bubbles.map((style, i) => <i key={i} style={style} />)}
    </div>
  );
}
