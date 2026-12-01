import { useReducedMotion } from 'motion/react'
import { ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { nowTicker, skillGroups } from '../data/portfolio'

/**
 * Skills "orbit": the tools circle a central shield, a radar sweep scans the rings,
 * data packets travel along them, and the categorised list
 * on the right highlights in step. Hovering or focusing either side links them.
 * Reduced-motion visitors get a still orbit with no auto-cycling.
 */

// Short labels + colours for the orbit tiles (monograms, not brand logos).
const tile: Record<string, { label: string; color: string }> = {
  python: { label: 'Py', color: '#3b82f6' },
  c: { label: 'C', color: '#60a5fa' },
  cpp: { label: 'C++', color: '#2563eb' },
  js: { label: 'JS', color: '#eab308' },
  sql: { label: 'SQL', color: '#06b6d4' },
  django: { label: 'Dj', color: '#22c55e' },
  api: { label: 'API', color: '#14b8a6' },
  sqlite: { label: 'SQLi', color: '#0ea5e9' },
  html: { label: 'HTML', color: '#f97316' },
  css: { label: 'CSS', color: '#6366f1' },
  tailwind: { label: 'TW', color: '#38bdf8' },
  bootstrap: { label: 'BS', color: '#8b5cf6' },
  xgb: { label: 'XGB', color: '#f43f5e' },
  pytorch: { label: 'PT', color: '#ef4444' },
  shap: { label: 'SHAP', color: '#a855f7' },
  git: { label: 'Git', color: '#f97316' },
  github: { label: 'GH', color: '#94a3b8' },
  vscode: { label: 'VS', color: '#0ea5e9' },
  arduino: { label: 'Ard', color: '#14b8a6' },
  blynk: { label: 'Bly', color: '#22c55e' },
}

type OrbitItem = { name: string; icon: string }

export function Skills() {
  const reduce = useReducedMotion()
  const orbitItems = useMemo<OrbitItem[]>(
    () => skillGroups.flatMap((g) => g.skills.filter((s) => s.icon && tile[s.icon]).map((s) => ({ name: s.name, icon: s.icon! }))),
    [],
  )
  const inner = orbitItems.slice(0, 5) // programming languages
  const outer = orbitItems.slice(5)

  const [active, setActive] = useState<string>(orbitItems[0].name)
  const [paused, setPaused] = useState(false)

  // Auto-cycle the highlight through the orbit, like a scanner.
  useEffect(() => {
    if (reduce || paused) return
    const t = window.setInterval(() => {
      setActive((cur) => {
        const i = orbitItems.findIndex((o) => o.name === cur)
        return orbitItems[(i + 1) % orbitItems.length].name
      })
    }, 1600)
    return () => window.clearInterval(t)
  }, [reduce, paused, orbitItems])

  const hover = (name: string) => ({
    onMouseEnter: () => {
      setPaused(true)
      setActive(name)
    },
    onMouseLeave: () => setPaused(false),
    onFocus: () => {
      setPaused(true)
      setActive(name)
    },
    onBlur: () => setPaused(false),
  })

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        eyebrow="Technical skills"
        title="Tools I work with"
        intro="Taken from my CV. No percentages: the list says what I have used, and marks where I am still at the familiar stage."
      />

      <Reveal>
        <div className="gradient-border overflow-hidden">
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
          <div className="relative flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-8">
            <p className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-accent uppercase">
              <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              // Toolkit · scan active
            </p>
            <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">{skillGroups.reduce((n, g) => n + g.skills.length, 0)} skills · 6 areas</p>
          </div>

          <div className="relative grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
            {/* Orbit, styled like a network security scanner */}
            <div className="relative mx-auto aspect-square w-full max-w-[420px]" onMouseLeave={() => setPaused(false)}>
              <SecurityLayer reduce={!!reduce} />
              <Ring items={outer} radius={47} duration={70} reverse={false} active={active} reduce={!!reduce} hover={hover} />
              <Ring items={inner} radius={27} duration={45} reverse active={active} reduce={!!reduce} hover={hover} />
              <div className="absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-0.5 rounded-full border-2 border-accent bg-card text-accent shadow-[0_0_40px_-8px_var(--accent)]">
                <ShieldCheck size={30} aria-hidden="true" />
                <span className="font-mono text-[0.65rem] font-semibold tracking-wider text-fg">SECURE</span>
              </div>
            </div>

            {/* Categorised list */}
            <div className="grid min-w-0 gap-5 sm:grid-cols-2">
              {skillGroups.map((g) => (
                <div key={g.id} className="min-w-0">
                  <h3 className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                    {g.title}
                    {g.kind === 'research' && <span className="rounded bg-accent-2/15 px-1.5 py-0.5 text-xs text-accent-2">research</span>}
                  </h3>
                  <ul className="flex flex-wrap gap-1.5">
                    {g.skills.map((s) => {
                      const on = active === s.name
                      return (
                        <li key={s.name}>
                          <span
                            tabIndex={s.icon ? 0 : -1}
                            {...(s.icon ? hover(s.name) : {})}
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition-all duration-300 ${
                              on ? 'border-accent bg-accent/10 text-fg shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_15%,transparent)]' : 'border-line bg-bg-2 text-fg'
                            }`}
                          >
                            {s.icon && tile[s.icon] && <span className="h-1.5 w-1.5 rounded-full" style={{ background: tile[s.icon].color }} />}
                            {s.name}
                            {s.note && <span className="text-xs text-muted">· {s.note}</span>}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Ticker */}
          <div className="relative overflow-hidden border-t border-line py-3" aria-label="Current focus">
            <div className="flex w-max gap-10 whitespace-nowrap font-mono text-xs tracking-[0.14em] text-muted uppercase" style={reduce ? undefined : { animation: 'marquee 38s linear infinite' }}>
              {[...nowTicker, ...nowTicker].map((t, i) => (
                <span key={i} aria-hidden={i >= nowTicker.length} className="flex items-center gap-10">
                  {t}
                  <span className="text-accent">◆</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function Ring({
  items,
  radius,
  duration,
  reverse,
  active,
  reduce,
  hover,
}: {
  items: OrbitItem[]
  radius: number // percent of the box
  duration: number
  reverse: boolean
  active: string
  reduce: boolean
  hover: (n: string) => Record<string, () => void>
}) {
  const spin = reduce ? undefined : `spin-slow ${duration}s linear infinite${reverse ? ' reverse' : ''}`
  const counter = reduce ? undefined : `counter-spin ${duration}s linear infinite${reverse ? ' reverse' : ''}`
  return (
    <div className="absolute inset-0" style={{ animation: spin }}>
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line"
        style={{ width: `${radius * 2}%`, height: `${radius * 2}%` }}
      />
      {items.map((it, i) => {
        const a = (i / items.length) * Math.PI * 2 - Math.PI / 2
        const x = 50 + radius * Math.cos(a)
        const y = 50 + radius * Math.sin(a)
        const t = tile[it.icon]
        const on = active === it.name
        return (
          <div key={it.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
            <div style={{ animation: counter }}>
              <button
                type="button"
                {...hover(it.name)}
                aria-label={it.name}
                title={it.name}
                className={`grid h-10 w-10 place-items-center rounded-xl border font-mono text-xs font-bold text-fg transition-all duration-300 sm:h-11 sm:w-11 cursor-default ${on ? 'scale-125' : ''}`}
                style={{
                  background: `color-mix(in srgb, ${t.color} 22%, var(--card))`,
                  borderColor: on ? t.color : `color-mix(in srgb, ${t.color} 45%, var(--line))`,
                  boxShadow: on ? `0 0 0 4px color-mix(in srgb, ${t.color} 20%, transparent), 0 0 24px -4px ${t.color}` : undefined,
                }}
              >
                {t.label}
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/**
 * Cybersecurity layer behind the orbit: a rotating radar sweep, pulsing
 * detection rings, and small data packets travelling around both rings.
 */
function SecurityLayer({ reduce }: { reduce: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Radar sweep */}
      <div
        className="absolute inset-[3%] rounded-full opacity-60"
        style={{
          background: 'conic-gradient(from 0deg, color-mix(in srgb, var(--accent) 38%, transparent), transparent 22%, transparent)',
          animation: reduce ? undefined : 'radar 6s linear infinite',
        }}
      />
      {/* Detection pulses from the centre */}
      {!reduce &&
        [0, 1.3, 2.6].map((d) => (
          <span
            key={d}
            className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent"
            style={{ animation: `pulse-ring 3.9s ease-out ${d}s infinite` }}
          />
        ))}
      {/* Data packets on both rings */}
      {!reduce &&
        [
          { r: 47, dur: 9, delay: 0 },
          { r: 47, dur: 9, delay: -4.5 },
          { r: 27, dur: 6, delay: -1 },
          { r: 27, dur: 6, delay: -4 },
        ].map((p, i) => (
          <div key={i} className="absolute inset-0" style={{ animation: `spin-slow ${p.dur}s linear ${p.delay}s infinite${i > 1 ? ' reverse' : ''}` }}>
            <span
              className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-success shadow-[0_0_10px_2px_var(--success)]"
              style={{ top: `${50 - p.r}%` }}
            />
          </div>
        ))}
    </div>
  )
}
