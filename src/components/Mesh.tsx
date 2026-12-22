/** Fine woven lines used on the dark bands. Drawn on the server, no script needed. */
export function Mesh({ className, lines = 30 }: { className?: string; lines?: number }) {
  const paths = Array.from({ length: lines }, (_, i) => {
    const t = i / (lines - 1);
    const y = (v: number) => (v * 300).toFixed(1);
    return `M-20 ${y(0.02 + t * 0.95)}C140 ${y(-0.15 + t * 0.7)} 210 ${y(1.05 - t * 0.55)} 340 ${y(0.62 - t * 0.12)}S520 ${y(0.1 + t * 0.5)} 640 ${y(0.3 + t * 0.55)}`;
  });
  return (
    <svg className={className} viewBox="0 0 600 300" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mesh" x1="0" x2="1">
          <stop stopColor="#38d6b0" stopOpacity=".85" />
          <stop offset=".55" stopColor="#38d6b0" stopOpacity=".4" />
          <stop offset="1" stopColor="#38d6b0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#mesh)" strokeWidth=".8">
        {paths.map((d) => <path key={d} d={d} vectorEffect="non-scaling-stroke" />)}
      </g>
    </svg>
  );
}
