import type { ServiceSlug } from "@/data/services";

/** Line drawings for the four services. All diagonals follow the lean of the logo V. */
export function ServicePlate({ slug }: { slug: ServiceSlug }) {
  const props = { className: `plate plate-${slug}`, fill: "none", "aria-hidden": true, viewBox: "0 0 480 260" } as const;

  if (slug === "salesforce") {
    const nodes = [[96, 196], [178, 118], [262, 176], [338, 82], [404, 148]];
    return (
      <svg {...props}>
        <path className="p-soft" d="M124 226C76 226 46 198 46 162C46 128 72 104 104 102C112 62 146 38 184 38C214 38 240 52 254 76C268 66 284 62 300 62C340 62 370 90 374 126C408 128 434 148 434 178C434 208 410 226 380 226Z" />
        <path className="p-line" d="M124 226C76 226 46 198 46 162C46 128 72 104 104 102C112 62 146 38 184 38C214 38 240 52 254 76C268 66 284 62 300 62C340 62 370 90 374 126C408 128 434 148 434 178C434 208 410 226 380 226Z" />
        <path className="p-accent" d={`M${nodes.map((n) => n.join(" ")).join("L")}`} />
        {nodes.map(([x, y]) => <circle key={x} className="p-node" cx={x} cy={y} r="8" />)}
      </svg>
    );
  }
  if (slug === "digital-transformation") {
    return (
      <svg {...props}>
        {[0, 1, 2, 3, 4].map((n) => (
          <path key={n} className={n === 4 ? "p-fill" : n === 3 ? "p-accent" : "p-line"} d={`M${60 + n * 62} ${232 - n * 34}l${(90 + n * 8) * 0.53} -${90 + n * 8}h74l-${(90 + n * 8) * 0.53} ${90 + n * 8}Z`} />
        ))}
      </svg>
    );
  }
  if (slug === "mobile-web-applications") {
    return (
      <svg {...props}>
        <rect className="p-line" x="34" y="28" width="318" height="204" rx="8" />
        <path className="p-line" d="M34 60H352M54 44H56M68 44H70M82 44H84" />
        <path className="p-soft" d="M58 84H196V208H58Z" />
        <path className="p-line" d="M218 92H326M218 112H300M218 132H314" />
        <path className="p-accent" d="M84 184L118 120L140 160L172 100" />
        <rect className="p-front" x="318" y="70" width="112" height="182" rx="16" />
        <path className="p-line" d="M360 86H388M338 116H410M338 134H390" />
        <path className="p-fill" d="M338 206H410V230H338Z" />
      </svg>
    );
  }
  const bars = [44, 70, 60, 102, 92, 138, 164];
  return (
    <svg {...props}>
      <path className="p-line" d="M30 236H452" />
      {bars.map((h, n) => <path key={h} className={n === bars.length - 1 ? "p-fill" : "p-soft"} d={`M${48 + n * 57} 236V${236 - h}h34V236Z`} />)}
      <path className="p-accent" d={`M${bars.map((h, n) => `${65 + n * 57} ${212 - h}`).join("L")}`} />
      {bars.map((h, n) => <circle key={h} className="p-node" cx={65 + n * 57} cy={212 - h} r="6" />)}
    </svg>
  );
}
