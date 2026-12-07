import { cn } from "@/lib/utils";

/** Festive events get Christmas touches (fairy lights, snow, countdown). */
export function isFestiveEvent(e: { title: string; slug: string }) {
  return /christmas|festive/i.test(`${e.title} ${e.slug}`);
}

const SWAGS = 3;
const BULBS_PER_SWAG = 6;
const HEIGHT = 64; // px; the SVG viewBox height matches so y values are pixels
const TOP = 8;
const SAG = 58;
const COLOURS = ["#f7941d", "#e23b3b", "#ffd36b", "#fff4d6", "#3fbf7f"];

type Bulb = { x: number; y: number; colour: string; delay: number; duration: number };

// Points along each quadratic swag (deterministic, so server and client agree).
const bulbs: Bulb[] = Array.from({ length: SWAGS * BULBS_PER_SWAG }, (_, n) => {
  const swag = Math.floor(n / BULBS_PER_SWAG);
  const t = ((n % BULBS_PER_SWAG) + 0.5) / BULBS_PER_SWAG;
  const x0 = (swag / SWAGS) * 100;
  const x1 = ((swag + 1) / SWAGS) * 100;
  const xm = (x0 + x1) / 2;
  const x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * xm + t ** 2 * x1;
  const y = (1 - t) ** 2 * TOP + 2 * t * (1 - t) * (SAG * 2 - TOP) + t ** 2 * TOP;
  return { x, y, colour: COLOURS[n % COLOURS.length], delay: ((n * 7) % 11) * 0.23, duration: 1.4 + ((n * 5) % 7) * 0.22 };
});

const wire = Array.from({ length: SWAGS }, (_, s) => {
  const x0 = (s / SWAGS) * 1000;
  const x1 = ((s + 1) / SWAGS) * 1000;
  return `${s === 0 ? `M${x0},${TOP}` : ""} Q${(x0 + x1) / 2},${SAG * 2 - TOP} ${x1},${TOP}`;
}).join(" ");

/**
 * A string of twinkling fairy lights draped across the top of a photo.
 * Decorative only; the twinkle stops for people who prefer reduced motion.
 */
export function FairyLights({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 z-10", className)} style={{ height: HEIGHT }}>
      <svg viewBox={`0 0 1000 ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path d={wire} fill="none" stroke="#1d2a1f" strokeWidth="2" vectorEffect="non-scaling-stroke" opacity="0.85" />
      </svg>
      {bulbs.map((b, i) => (
        <span key={i} className="absolute -translate-x-1/2" style={{ left: `${b.x}%`, top: b.y - 2 }}>
          <span className="mx-auto block h-1.5 w-1.5 rounded-[1px] bg-[#2b2b2b]" />
          <span
            className="twinkle block h-3.5 w-2.5 rounded-full"
            style={{
              background: `radial-gradient(circle at 40% 30%, #fff 0%, ${b.colour} 45%, ${b.colour} 100%)`,
              boxShadow: `0 0 8px 2px ${b.colour}, 0 0 18px 4px ${b.colour}66`,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
