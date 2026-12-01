import { Trophy } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { achievements } from '../data/portfolio'

export function Achievements() {
  // Empty categories are hidden automatically.
  const groups = Object.entries(achievements).filter(([, items]) => items.length > 0)
  if (groups.length === 0) return null

  return (
    <section id="achievements" className="section !pt-0" aria-labelledby="achievements-title">
      <SectionHeading id="achievements-title" eyebrow="Achievements" title="Contests & activities" />
      <div className="flex flex-col gap-8">
        {groups.map(([category, items]) => (
          <div key={category}>
            <h3 className="mb-3 font-mono text-xs tracking-[0.14em] text-muted uppercase">{category}</h3>
            <ul className="grid gap-4 md:grid-cols-2">
              {items.map((a) => (
                <li key={a.title}>
                  <Reveal className="card flex items-start gap-4 p-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent" aria-hidden="true">
                      <Trophy size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">{a.title}</p>
                      <p className="mt-0.5 font-mono text-xs text-accent">{a.date}</p>
                      <p className="mt-1 text-sm text-muted">{a.detail}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
