// Stylised illustrations for the five demo themes. These are drawn shapes,
// not photographs: swap in real photography when a theme becomes a client site.

export const PlateArt = () => (
  <svg viewBox="0 0 400 400" role="img" aria-label="Illustration of a plated dish" className="tv-art">
    <circle cx="200" cy="200" r="190" fill="var(--acc2)" opacity=".35" />
    <circle cx="200" cy="200" r="150" fill="#fff" />
    <circle cx="200" cy="200" r="118" fill="none" stroke="var(--acc2)" strokeWidth="2" opacity=".6" />
    <path d="M120 215c30-62 118-62 160 0-40 40-120 40-160 0z" fill="var(--acc)" opacity=".92" />
    <circle cx="170" cy="190" r="14" fill="#e9d9a6" />
    <circle cx="214" cy="178" r="10" fill="#e9d9a6" />
    <circle cx="246" cy="204" r="12" fill="#e9d9a6" />
    <path d="M150 240c20 14 80 14 104-2" stroke="#3d4a22" strokeWidth="6" fill="none" strokeLinecap="round" />
    <g fill="#5b6b3a">
      <ellipse cx="300" cy="120" rx="30" ry="11" transform="rotate(-30 300 120)" />
      <ellipse cx="322" cy="146" rx="28" ry="10" transform="rotate(20 322 146)" />
      <ellipse cx="96" cy="294" rx="30" ry="11" transform="rotate(-24 96 294)" />
    </g>
    <circle cx="332" cy="86" r="9" fill="#2b2a22" /><circle cx="70" cy="262" r="8" fill="#2b2a22" />
  </svg>
);

export const SolarArt = () => (
  <svg viewBox="0 0 440 340" role="img" aria-label="Illustration of rooftop solar panels" className="tv-art">
    <rect width="440" height="340" rx="18" fill="var(--acc2)" opacity=".22" />
    <circle cx="352" cy="76" r="38" fill="#f6c453" />
    {[...Array(10)].map((_, i) => <line key={i} x1={352 + Math.cos(i * 0.628) * 50} y1={76 + Math.sin(i * 0.628) * 50} x2={352 + Math.cos(i * 0.628) * 64} y2={76 + Math.sin(i * 0.628) * 64} stroke="#f6c453" strokeWidth="5" strokeLinecap="round" />)}
    <g transform="translate(48 130) skewX(-14)">
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
        <rect key={`${r}${c}`} x={c * 84} y={r * 56} width="78" height="50" rx="4" fill="var(--bg)" stroke="var(--acc)" strokeWidth="2" opacity="1" />
      )))}
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
        <path key={`l${r}${c}`} d={`M${c * 84 + 26} ${r * 56}v50M${c * 84 + 52} ${r * 56}v50M${c * 84} ${r * 56 + 25}h78`} stroke="var(--acc2)" strokeWidth="1.5" opacity=".7" />
      )))}
    </g>
    <path d="M30 312h380" stroke="var(--acc)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const BlobsArt = () => (
  <svg viewBox="0 0 400 400" role="img" aria-label="Abstract colourful shapes" className="tv-art">
    <circle cx="140" cy="150" r="110" fill="var(--acc)" />
    <rect x="190" y="150" width="170" height="210" rx="85" fill="var(--acc2)" />
    <path d="M70 330c0-60 70-80 110-40s10 90-40 80-70-10-70-40z" fill="var(--acc3)" />
    <circle cx="300" cy="90" r="38" fill="var(--fg)" />
    <path d="M110 150l40 40 70-90" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="330" cy="300" r="16" fill="#fff" stroke="var(--fg)" strokeWidth="5" />
  </svg>
);

export const BottleArt = ({ tone = "var(--acc)", h = 1 }: { tone?: string; h?: number }) => (
  <svg viewBox="0 0 120 200" role="img" aria-label="Product illustration" className="tv-art" style={{ transform: `scaleY(${h})` }}>
    <rect x="46" y="8" width="28" height="30" rx="5" fill="var(--fg)" />
    <rect x="52" y="34" width="16" height="14" fill="var(--fg)" opacity=".7" />
    <rect x="22" y="48" width="76" height="140" rx="22" fill={tone} />
    <rect x="34" y="84" width="52" height="58" rx="6" fill="#fff" opacity=".9" />
    <path d="M42 104h36M42 114h28M42 124h32" stroke="var(--fg)" strokeWidth="2.4" strokeLinecap="round" opacity=".6" />
    <rect x="30" y="56" width="10" height="110" rx="5" fill="#fff" opacity=".25" />
  </svg>
);

export const HouseArt = () => (
  <svg viewBox="0 0 480 320" role="img" aria-label="Illustration of a modern house" className="tv-art">
    <rect width="480" height="320" fill="var(--acc2)" opacity=".28" />
    <rect x="0" y="262" width="480" height="58" fill="var(--fg)" opacity=".92" />
    <rect x="60" y="130" width="230" height="132" fill="#fff" />
    <rect x="260" y="80" width="150" height="182" fill="var(--bg)" stroke="var(--fg)" strokeWidth="2" />
    <rect x="46" y="116" width="260" height="14" fill="var(--fg)" />
    <rect x="80" y="156" width="82" height="106" fill="var(--acc2)" opacity=".55" />
    <rect x="178" y="156" width="82" height="62" fill="var(--acc2)" opacity=".55" />
    <rect x="284" y="104" width="46" height="70" fill="var(--acc2)" opacity=".55" />
    <rect x="344" y="104" width="46" height="70" fill="var(--acc2)" opacity=".55" />
    <rect x="284" y="198" width="106" height="64" fill="var(--acc)" opacity=".85" />
    <path d="M80 156v106M121 156v106M178 156v62M219 156v62" stroke="var(--fg)" strokeWidth="2" opacity=".5" />
    <circle cx="420" cy="60" r="22" fill="#fff" opacity=".7" />
    <path d="M430 262c0-30 14-48 14-70M454 262c0-24 8-40 8-58" stroke="#6b705c" strokeWidth="5" fill="none" strokeLinecap="round" />
  </svg>
);
