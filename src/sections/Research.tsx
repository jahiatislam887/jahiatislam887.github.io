import { Activity, CheckCircle2, FlaskConical, Lightbulb, Pause, Play, Target } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { research } from '../data/portfolio'

export function Research() {
  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <SectionHeading id="research-title" eyebrow="Research & thesis" title="Explainable botnet detection" />

      <Reveal>
        <article className="gradient-border overflow-hidden">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent-2/15 blur-3xl" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/40 bg-success/10 px-3 py-1 font-mono text-xs text-success">
                <Activity size={12} aria-hidden="true" /> {research.status}
              </span>
              <span className="chip">{research.type}</span>
            </div>
            <h3 className="max-w-4xl text-2xl font-bold leading-tight sm:text-3xl">{research.title}</h3>
            <p className="max-w-3xl leading-relaxed text-muted">{research.overview}</p>
          </div>

          <Workflow />

          <div className="relative grid gap-px border-t border-line bg-line md:grid-cols-2">
            <Panel icon={<Target size={16} />} title="Research objectives">
              <ul className="flex flex-col gap-2.5">
                {research.objectives.map((o) => (
                  <li key={o} className="flex gap-2 text-sm leading-relaxed">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel icon={<FlaskConical size={16} />} title="Focus areas, tools & techniques">
              <ul className="flex flex-wrap gap-1.5" aria-label="Focus areas">
                {research.focus.map((f) => (
                  <li key={f} className="chip !border-accent/30">{f}</li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools and techniques">
                {research.tools.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </Panel>
            <Panel icon={<Lightbulb size={16} />} title="Explainable AI component">
              <p className="text-sm leading-relaxed text-muted">
                Detection alone is not enough for security teams; they need to know <em>why</em> traffic was flagged. SHAP assigns each
                feature a contribution to every prediction, so analysts can see whether DNS behaviour, traffic patterns, or both drove a decision.
              </p>
            </Panel>
            <Panel icon={<Lightbulb size={16} />} title="Potential future directions">
              <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-muted">
                {research.directions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="mt-3 font-mono text-xs text-muted">Ideas under consideration, not committed work.</p>
            </Panel>
          </div>

          <div className="relative border-t border-line bg-bg-2 px-6 py-4 sm:px-10">
            <p className="text-sm text-muted">
              <span className="font-semibold text-fg">Current status: </span>
              {research.statusNote}
            </p>
          </div>
        </article>
      </Reveal>
    </section>
  )
}

function Panel({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card p-6 sm:p-8">
      <h4 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-accent uppercase">
        <span aria-hidden="true">{icon}</span>
        {title}
      </h4>
      {children}
    </div>
  )
}

/** Interactive methodology diagram. Steps auto-advance; click a step to inspect it. */
function Workflow() {
  const reduce = useReducedMotion()
  const steps = research.workflow
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(!reduce)

  useEffect(() => {
    if (!playing || reduce) return
    const t = window.setInterval(() => setActive((a) => (a + 1) % steps.length), 2600)
    return () => window.clearInterval(t)
  }, [playing, reduce, steps.length])

  const step = steps[active]

  return (
    <div className="relative border-t border-line bg-bg/40 p-6 sm:p-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">Methodology · planned workflow</p>
          <p className="mt-1 text-sm text-muted">Select a step to see what happens there.</p>
        </div>
        {!reduce && (
          <button type="button" onClick={() => setPlaying((p) => !p)} className="btn-ghost !px-3 !py-2 text-xs" aria-pressed={!playing}>
            {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            {playing ? 'Pause' : 'Play'}
          </button>
        )}
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => {
          const on = i === active
          const done = i < active
          return (
            <li key={s.id} className="relative">
              <button
                type="button"
                onClick={() => {
                  setActive(i)
                  setPlaying(false)
                }}
                aria-current={on ? 'step' : undefined}
                className={`relative flex h-full w-full flex-col items-start gap-1 overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                  on ? 'border-accent bg-card shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_15%,transparent)]' : 'border-line bg-card hover:border-accent/50'
                }`}
              >
                <span className={`font-mono text-xs tracking-[0.14em] uppercase ${on || done ? 'text-accent' : 'text-muted'}`}>Step {i + 1}</span>
                <span className="font-display text-sm font-semibold leading-snug">{s.title}</span>
                <span className="text-xs text-muted">{s.short}</span>
                {on && !reduce && playing && (
                  <motion.span
                    key={`bar-${active}`}
                    className="absolute bottom-0 left-0 h-0.5 bg-accent"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2.6, ease: 'linear' }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ol>

      <div className="mt-4 rounded-xl border border-line bg-card p-5" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center"
          >
            <div>
              <p className="font-display font-semibold">
                <span className="text-accent">{String(active + 1).padStart(2, '0')}</span> · {step.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.detail}</p>
            </div>
            {step.id === 'fusion' && <FusionMini />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/** Tiny side-by-side of early vs late fusion, shown on the fusion step. */
function FusionMini() {
  const node = 'rounded-md border border-line bg-bg-2 px-2 py-1'
  return (
    <div className="grid grid-cols-2 gap-3 font-mono text-xs" aria-label="Early fusion versus late fusion">
      <div className="flex flex-col items-center gap-1 rounded-lg border border-line p-2">
        <span className="text-accent">EARLY</span>
        <div className="flex gap-1"><span className={node}>DNS</span><span className={node}>Flow</span></div>
        <span className="text-muted">↓ concat</span>
        <span className={node}>model</span>
      </div>
      <div className="flex flex-col items-center gap-1 rounded-lg border border-line p-2">
        <span className="text-accent-2">LATE</span>
        <div className="flex gap-1"><span className={node}>DNS→m</span><span className={node}>Flow→m</span></div>
        <span className="text-muted">↓ combine</span>
        <span className={node}>decision</span>
      </div>
    </div>
  )
}
