/** Hand-drawn style botanical line art used as decoration (aria-hidden). */

type SvgProps = { className?: string; strokeWidth?: number; animated?: boolean };

const leaves = [
  { y: 250, s: 1, side: -1 },
  { y: 215, s: 0.95, side: 1 },
  { y: 178, s: 0.9, side: -1 },
  { y: 142, s: 0.82, side: 1 },
  { y: 108, s: 0.72, side: -1 },
  { y: 76, s: 0.6, side: 1 },
  { y: 48, s: 0.48, side: -1 },
];

export function Sprig({ className, strokeWidth = 1.2, animated }: SvgProps) {
  return (
    <svg viewBox="0 0 120 300" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M60 296C57 230 64 150 60 18" className={animated ? "draw" : undefined} style={{ ["--len" as string]: 300 }} />
      {leaves.map((l, i) => {
        const w = 40 * l.s * l.side;
        const h = 34 * l.s;
        const d = `M60 ${l.y}C${60 + w * 0.2} ${l.y - h * 0.9} ${60 + w * 0.85} ${l.y - h * 1.1} ${60 + w} ${l.y - h * 1.15}C${60 + w * 0.95} ${l.y - h * 0.4} ${60 + w * 0.55} ${l.y + h * 0.05} 60 ${l.y}Z`;
        const vein = `M60 ${l.y}C${60 + w * 0.4} ${l.y - h * 0.55} ${60 + w * 0.7} ${l.y - h * 0.85} ${60 + w * 0.92} ${l.y - h * 1.1}`;
        return (
          <g key={i}>
            <path d={d} className={animated ? "draw" : undefined} style={{ ["--len" as string]: 160, ["--d" as string]: `${300 + i * 140}ms` }} />
            <path d={vein} strokeOpacity={0.6} className={animated ? "draw" : undefined} style={{ ["--len" as string]: 80, ["--d" as string]: `${500 + i * 140}ms` }} />
          </g>
        );
      })}
      <path d="M60 18C52 10 54 2 60 0C66 2 68 10 60 18Z" />
    </svg>
  );
}

/** A single broad leaf outline. */
export function Leaf({ className, strokeWidth = 1.2 }: SvgProps) {
  return (
    <svg viewBox="0 0 100 160" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M50 156C50 156 8 120 10 70C12 30 40 8 50 4C60 8 88 30 90 70C92 120 50 156 50 156Z" />
      <path d="M50 156V18" />
      {[40, 62, 84, 106, 128].map((y) => (
        <g key={y}>
          <path d={`M50 ${y + 10}C40 ${y} 30 ${y - 4} 22 ${y - 6}`} strokeOpacity={0.7} />
          <path d={`M50 ${y + 10}C60 ${y} 70 ${y - 4} 78 ${y - 6}`} strokeOpacity={0.7} />
        </g>
      ))}
    </svg>
  );
}

/** Ornamental divider: line – leaf pair – line. */
export function Divider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M0 12H86" />
      <path d="M134 12H220" />
      <path d="M110 12C102 4 94 3 88 4C92 12 100 15 110 12Z" />
      <path d="M110 12C118 4 126 3 132 4C128 12 120 15 110 12Z" />
      <path d="M110 12C104 18 106 22 110 24C114 22 116 18 110 12Z" />
    </svg>
  );
}

/** Concentric rings motif echoing the logo's circle. */
export function Rings({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <circle cx="200" cy="200" r="198" strokeOpacity="0.5" />
      <circle cx="200" cy="200" r="170" strokeOpacity="0.3" strokeDasharray="2 8" />
      <circle cx="200" cy="200" r="140" strokeOpacity="0.2" />
    </svg>
  );
}
