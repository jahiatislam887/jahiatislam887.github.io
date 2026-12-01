import type { Project } from '../data/portfolio'

/**
 * Conceptual illustrations for each project. These are NOT screenshots;
 * each one carries a visible "Concept illustration" label.
 * To use a real screenshot instead, set an image in the project data and render it here.
 */
export function ProjectVisual({ visual, className = '' }: { visual: Project['visual']; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-bg-2 grid-bg ${className}`}>
      <span className="absolute left-3 top-3 z-10 rounded-md bg-card/90 px-2 py-0.5 font-mono text-xs tracking-wider text-muted uppercase">
        Concept illustration
      </span>
      {visual === 'hungerfree' && <HungerFree />}
      {visual === 'wristcraft' && <WristCraft />}
      {visual === 'smarthome' && <SmartHome />}
    </div>
  )
}

const box = 'fill-[var(--card)] stroke-[var(--line)]'
const text = 'fill-[var(--fg)] font-mono'
const muted = 'fill-[var(--muted)] font-mono'

function HungerFree() {
  // Donor -> listing -> request -> tracking, around a Django + SQLite core.
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Diagram: donors and recipients connected through a Django app with a SQLite database">
      <g strokeWidth="1">
        <rect x="16" y="40" width="74" height="40" rx="8" className={box} />
        <text x="53" y="58" textAnchor="middle" className={text} fontSize="9">Donor</text>
        <text x="53" y="70" textAnchor="middle" className={muted} fontSize="7">lists food</text>
        <rect x="230" y="40" width="74" height="40" rx="8" className={box} />
        <text x="267" y="58" textAnchor="middle" className={text} fontSize="9">Recipient</text>
        <text x="267" y="70" textAnchor="middle" className={muted} fontSize="7">requests food</text>
        <rect x="118" y="30" width="84" height="60" rx="10" className="fill-[var(--card)] stroke-[var(--accent)]" />
        <text x="160" y="56" textAnchor="middle" className={text} fontSize="10" fontWeight="600">Django</text>
        <text x="160" y="70" textAnchor="middle" className={muted} fontSize="7">auth · listings</text>
        <text x="160" y="80" textAnchor="middle" className={muted} fontSize="7">requests · tracking</text>
        <path d="M90 60 H118 M202 60 H230" className="stroke-[var(--accent)]" strokeDasharray="4 4" style={{ animation: 'dash 1.6s linear infinite' }} />
        <path d="M160 90 V120" className="stroke-[var(--accent)]" strokeDasharray="4 4" style={{ animation: 'dash 1.6s linear infinite' }} />
        <ellipse cx="160" cy="126" rx="30" ry="7" className={box} />
        <path d="M130 126 V146 A30 7 0 0 0 190 146 V126" className={box} />
        <text x="160" y="145" textAnchor="middle" className={text} fontSize="8">SQLite</text>
      </g>
      <text x="160" y="170" textAnchor="middle" className="fill-[var(--accent)] font-mono" fontSize="7">UN SDG 2 · ZERO HUNGER</text>
    </svg>
  )
}

function WristCraft() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Illustration: watch product cards and a cart total in Bangladeshi Taka">
      <g strokeWidth="1">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${18 + i * 72} 34)`}>
            <rect width="62" height="92" rx="8" className={box} />
            <circle cx="31" cy="34" r="16" fill="none" className={i === 1 ? 'stroke-[var(--accent)]' : 'stroke-[var(--muted)]'} strokeWidth="2" />
            <path d={`M31 34 L31 24 M31 34 L38 38`} className="stroke-[var(--fg)]" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="8" y="58" width="46" height="5" rx="2" className="fill-[var(--line)]" />
            <text x="8" y="78" className={text} fontSize="8">৳ —</text>
            <rect x="38" y="70" width="16" height="12" rx="3" className="fill-[var(--accent)]" />
            <text x="46" y="79" textAnchor="middle" fontSize="8" className="fill-[var(--bg)] font-mono">+</text>
          </g>
        ))}
        <rect x="236" y="34" width="68" height="92" rx="8" className="fill-[var(--card)] stroke-[var(--accent)]" />
        <text x="246" y="52" className={text} fontSize="8" fontWeight="600">Cart</text>
        <text x="246" y="68" className={muted} fontSize="7">Subtotal</text>
        <text x="246" y="80" className={muted} fontSize="7">Delivery</text>
        <text x="246" y="92" className={muted} fontSize="7">Discount</text>
        <line x1="246" y1="100" x2="294" y2="100" className="stroke-[var(--line)]" />
        <text x="246" y="114" className={text} fontSize="8">Total ৳</text>
      </g>
      <text x="160" y="160" textAnchor="middle" className={muted} fontSize="7">Products loaded from a custom JSON API · demo checkout</text>
    </svg>
  )
}

function SmartHome() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Diagram: phone app talks to Blynk cloud, which controls an ESP32 switching appliances">
      <g strokeWidth="1">
        <rect x="16" y="46" width="44" height="76" rx="8" className={box} />
        <rect x="24" y="58" width="28" height="10" rx="3" className="fill-[var(--accent)]" />
        <rect x="24" y="74" width="28" height="10" rx="3" className="fill-[var(--line)]" />
        <rect x="24" y="90" width="28" height="10" rx="3" className="fill-[var(--accent)]" />
        <text x="38" y="138" textAnchor="middle" className={muted} fontSize="7">Blynk app</text>
        <path d="M98 70 a26 18 0 0 1 50 -6 a18 14 0 0 1 20 22 h-74 a14 12 0 0 1 4 -16Z" className={box} />
        <text x="130" y="80" textAnchor="middle" className={text} fontSize="8">Blynk IoT</text>
        <rect x="196" y="62" width="44" height="44" rx="6" className="fill-[var(--card)] stroke-[var(--accent)]" />
        <text x="218" y="88" textAnchor="middle" className={text} fontSize="8" fontWeight="600">ESP32</text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(270 ${44 + i * 32})`}>
            <circle cx="12" cy="10" r="10" className={box} />
            <circle cx="12" cy="10" r="3" className={i === 1 ? 'fill-[var(--line)]' : 'fill-[var(--success)]'} />
          </g>
        ))}
        <path d="M60 84 H94 M168 84 H196 M240 84 L270 54 M240 84 H270 M240 84 L270 118" className="stroke-[var(--accent)]" fill="none" strokeDasharray="4 4" style={{ animation: 'dash 1.6s linear infinite' }} />
      </g>
      <text x="282" y="160" textAnchor="middle" className={muted} fontSize="7">Appliances</text>
      <text x="160" y="160" textAnchor="middle" className={muted} fontSize="7">Remote control · real-time status</text>
    </svg>
  )
}
