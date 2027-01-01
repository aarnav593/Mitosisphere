// A double helix computed from two sine waves half a turn apart. The rungs are
// base pairs; each strand fades where it passes behind the other.
const WIDTH = 320;
const HEIGHT = 200;
const AMPLITUDE = 52;
const PERIOD = 128;

const phase = (x) => (2 * Math.PI * x) / PERIOD;
const y = (x, shift) => +(HEIGHT / 2 + AMPLITUDE * Math.sin(phase(x) + shift)).toFixed(1);
const xs = Array.from({ length: 81 }, (_, i) => i * 4);
const strand = (shift) => xs.map((x, i) => `${i ? "L" : "M"}${x} ${y(x, shift)}`).join("");
const rungs = Array.from({ length: 20 }, (_, i) => 8 + i * 16);

function Helix() {
  return (
    <svg className="preview" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
      {rungs.map((x) => (
        <g key={x} strokeWidth="3" strokeLinecap="round">
          <line x1={x} y1={y(x, 0)} x2={x} y2={HEIGHT / 2} stroke="#bddded" />
          <line x1={x} y1={HEIGHT / 2} x2={x} y2={y(x, Math.PI)} stroke="#d5dee3" />
        </g>
      ))}
      <path d={strand(Math.PI)} fill="none" stroke="#33677f" strokeWidth="4" />
      <path d={strand(0)} fill="none" stroke="#72b7da" strokeWidth="4" />
    </svg>
  );
}

export default function Preview({ program, small }) {
  const image = (small && program.thumb) || program.preview;
  if (!image) return <Helix />;
  return <img className="preview" src={image.src} alt={image.alt} loading="lazy" />;
}
