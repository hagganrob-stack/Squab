import { cn } from "@/lib/utils";

/*
 * One repeating tile of a Christmas jumper pattern, drawn stitch by stitch.
 * o = Squab orange, w = cream, . = background stitch.
 */
const TILE = [
  "................",
  "o...o...o...o...",
  ".o.o.o.o.o.o.o.o",
  "..o...o...o...o.",
  "................",
  "...o....w..w..w.",
  "..ooo....w.w.w..",
  ".ooooo....www...",
  "..ooo...wwwwwww.",
  ".ooooo....www...",
  "ooooooo..w.w.w..",
  "...w....w..w..w.",
  "................",
  "..o...o...o...o.",
  ".o.o.o.o.o.o.o.o",
  "o...o...o...o...",
  "................",
];

const COLS = TILE[0].length;
const ROWS = TILE.length;
const FILL: Record<string, string> = { o: "#f4941e", w: "#f6efe2", ".": "#262a30" };

/** The tile as an SVG data URI, so it can repeat (and drift) as a CSS background. */
function tileUri(cell: number) {
  const stitches = TILE.flatMap((row, y) =>
    [...row].map((c, x) => {
      // Each stitch is a small "V": two rounded strokes leaning together.
      const cx = x * cell + cell / 2;
      const top = y * cell + cell * 0.18;
      const bottom = y * cell + cell * 0.88;
      const half = cell * 0.26;
      const w = (cell * 0.34).toFixed(2);
      return `<path d="M${cx - half} ${top}L${cx} ${bottom}L${cx + half} ${top}" stroke="${FILL[c]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    }),
  ).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${COLS * cell}" height="${ROWS * cell}"><rect width="100%" height="100%" fill="#16181c"/>${stitches}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/**
 * A strip of Christmas-jumper knitting in Squab colours: zigzags, trees and
 * snowflakes. Decorative; it drifts slowly sideways unless motion is reduced.
 */
export function KnitStrip({ cell = 6, className }: { cell?: number; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("knit-drift w-full", className)}
      style={{
        height: ROWS * cell,
        backgroundImage: tileUri(cell),
        backgroundRepeat: "repeat-x",
        backgroundSize: `${COLS * cell}px ${ROWS * cell}px`,
        ["--knit-tile" as string]: `${COLS * cell}px`,
      }}
    />
  );
}
