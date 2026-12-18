/** Designed hero illustration: youth gathered under the cross, Mount Kenya behind. Pure SVG, no photo. */
export function YouthIllustration({ className }: { className?: string }) {
  const people = [
    { x: 150, h: 1.0, c: "#F0C400", arms: true },
    { x: 215, h: 0.92, c: "#8FA6FF", arms: false },
    { x: 280, h: 1.08, c: "#FFFFFF", arms: true },
    { x: 345, h: 0.95, c: "#F6E7A4", arms: false },
    { x: 410, h: 1.02, c: "#B9C6FF", arms: true },
    { x: 182, h: 0.8, c: "#5C6BD6", arms: false, back: true },
    { x: 312, h: 0.84, c: "#5C6BD6", arms: false, back: true },
    { x: 378, h: 0.78, c: "#5C6BD6", arms: true, back: true },
  ];
  return (
    <svg viewBox="0 0 560 420" className={className} role="img" aria-label="Young people gathered together under the cross">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0F2340" />
          <stop offset="0.6" stopColor="#1B2A6B" />
          <stop offset="1" stopColor="#302090" />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.3" r="0.55">
          <stop offset="0" stopColor="#F0C400" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#F0C400" stopOpacity="0.12" />
          <stop offset="1" stopColor="#F0C400" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A4A9A" />
          <stop offset="1" stopColor="#1B2440" />
        </linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B1730" />
          <stop offset="1" stopColor="#050D18" />
        </linearGradient>
      </defs>

      <rect width="560" height="420" fill="url(#sky)" />
      <rect width="560" height="420" fill="url(#glow)" />

      {/* light rays */}
      <g opacity="0.16" fill="#F6E7A4">
        {[-50, -30, -12, 12, 30, 50].map((a) => (
          <polygon key={a} points="280,95 272,420 288,420" transform={`rotate(${a} 280 95)`} />
        ))}
      </g>

      {/* stars */}
      <g fill="#FFFFFF">
        {[[60,50,1.4],[110,95,1],[470,60,1.6],[505,120,1],[420,35,1],[150,30,1.2],[40,140,1],[525,180,1.2]].map(([x,y,r],i)=>(
          <circle key={i} cx={x} cy={y} r={r} opacity="0.7" />
        ))}
      </g>

      {/* Mount Kenya */}
      <path d="M0 300 L120 225 L175 250 L250 170 L268 150 L282 165 L300 158 L360 230 L420 205 L560 290 L560 420 L0 420 Z" fill="url(#mtn)" />
      <path d="M250 170 L268 150 L282 165 L300 158 L318 182 L300 176 L284 186 L268 172 L256 184 Z" fill="#E6EBFA" opacity="0.9" />

      {/* cross */}
      <g>
        <rect x="273" y="60" width="14" height="78" rx="2" fill="#F0C400" />
        <rect x="252" y="80" width="56" height="13" rx="2" fill="#F0C400" />
        <circle cx="280" cy="95" r="46" fill="none" stroke="#F0C400" strokeOpacity="0.25" strokeWidth="1.5" />
      </g>

      {/* ground */}
      <path d="M0 330 Q280 290 560 330 L560 420 L0 420 Z" fill="url(#ground)" />

      {/* people */}
      {people.sort((a,b)=>Number(!!b.back)-Number(!!a.back)).map((p, i) => {
        const base = p.back ? 352 : 372;
        const s = p.h * (p.back ? 0.85 : 1);
        const headY = base - 118 * s;
        return (
          <g key={i} opacity={p.back ? 0.75 : 1}>
            {p.arms ? (
              <path d={`M${p.x-14*s} ${base-82*s} L${p.x-30*s} ${base-135*s} M${p.x+14*s} ${base-82*s} L${p.x+30*s} ${base-135*s}`} stroke={p.c} strokeWidth={9*s} strokeLinecap="round" />
            ) : null}
            <path d={`M${p.x-24*s} ${base} Q${p.x-26*s} ${base-88*s} ${p.x} ${base-92*s} Q${p.x+26*s} ${base-88*s} ${p.x+24*s} ${base} Z`} fill={p.c} />
            <circle cx={p.x} cy={headY} r={15*s} fill={p.c} />
          </g>
        );
      })}

      <rect x="0" y="372" width="560" height="48" fill="#050D18" opacity="0.6" />
    </svg>
  );
}
