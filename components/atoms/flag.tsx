/** The flags the bio names, drawn in place so no emoji font is needed (Windows shows emoji flags as letters). */
export type FlagCode = 'kr' | 'my' | 'hk';

const STRIPES = Array.from({ length: 14 }, (_, i) => i);
const PETALS = [0, 72, 144, 216, 288];

/** A 14-point star, as the Malaysian flag carries, centred on (cx, cy). */
function starPoints(cx: number, cy: number, outer: number, inner: number) {
  return Array.from({ length: 28 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / 14) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

function Korea() {
  const bars = 'M-6-25H6M-6-22H6M-6-19H6M-6 19H6M-6 22H6M-6 25H6';
  return (
    <svg viewBox="-36 -24 72 48">
      <rect x="-36" y="-24" width="72" height="48" fill="#fff" />
      <g transform="rotate(-56.31)">
        <path d={bars} stroke="#000" strokeWidth="2" />
        <path d="M0 17v10" stroke="#fff" strokeWidth="1" />
        <circle r="12" fill="#cd2e3a" />
        <path
          d="M0-12A6 6 0 0 0 0 0A6 6 0 0 1 0 12A12 12 0 0 1 0-12Z"
          fill="#0047a0"
        />
      </g>
      <g transform="rotate(-123.69)">
        <path d={bars} stroke="#000" strokeWidth="2" />
        <path d="M0-23.5v3M0 17v3.5M0 23.5v3" stroke="#fff" strokeWidth="1" />
      </g>
    </svg>
  );
}

function Malaysia() {
  return (
    <svg viewBox="0 0 2800 1400">
      {STRIPES.map((i) => (
        <rect
          key={i}
          y={i * 100}
          width="2800"
          height="100"
          fill={i % 2 === 0 ? '#cc0001' : '#fff'}
        />
      ))}
      <rect width="1600" height="800" fill="#010066" />
      <circle cx="590" cy="400" r="300" fill="#fc0" />
      <circle cx="675" cy="400" r="255" fill="#010066" />
      <polygon points={starPoints(1090, 400, 250, 110)} fill="#fc0" />
    </svg>
  );
}

function HongKong() {
  return (
    <svg viewBox="-30 -20 60 40">
      <rect x="-30" y="-20" width="60" height="40" fill="#de2910" />
      {PETALS.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d="M0.4-1.2C-4.5-3.6-6.6-9.6-2.6-13.6C0.4-15.6 3.6-14.2 3.4-11C2.2-11.6 0.4-11 0.6-9.4C1.2-6.4 2.6-3.8 0.4-1.2Z"
            fill="#fff"
          />
          <path
            d="M0-1.5Q-0.6-6-0.2-10"
            stroke="#de2910"
            strokeWidth="0.45"
            fill="none"
          />
        </g>
      ))}
    </svg>
  );
}

const FLAGS = { kr: Korea, my: Malaysia, hk: HongKong };

/** One flag, sized to sit in a line of text; decorative, since the text already names the place. */
export default function Flag({ code }: { code: FlagCode }) {
  const Drawing = FLAGS[code];
  return (
    <span
      aria-hidden="true"
      data-flag={code}
      className="border-line mr-[0.08em] ml-[0.1em] inline-flex h-[0.8em] translate-y-[0.05em] overflow-hidden rounded-[2px] border align-baseline [&>svg]:h-full [&>svg]:w-auto"
    >
      <Drawing />
    </span>
  );
}
