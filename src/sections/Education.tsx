import { BookOpen, GraduationCap, School } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { education } from '../data/portfolio'

const icons = [GraduationCap, School, BookOpen]

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <SectionHeading id="education-title" eyebrow="Education" title="Academic timeline" />

      <ol className="relative flex flex-col gap-6 border-l border-line pl-8 sm:pl-10">
        {education.map((e, i) => {
          const Icon = icons[i] ?? BookOpen
          return (
            <li key={e.degree} className="relative">
              <span
                className={`absolute -left-[3.05rem] top-5 grid h-9 w-9 place-items-center rounded-full border bg-card sm:-left-[3.55rem] ${i === 0 ? 'border-accent text-accent' : 'border-line text-muted'}`}
                aria-hidden="true"
              >
                <Icon size={16} />
              </span>
              <Reveal delay={i * 0.06} className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-muted [font-variant-numeric:tabular-nums]">{e.period}</p>
                    <h3 className="mt-1 text-lg font-bold sm:text-xl">{e.degree}</h3>
                    <p className="text-muted">{e.institution}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {e.status && <span className="chip !border-success/40 !text-success">{e.status}</span>}
                    {e.detail && <span className="chip">{e.detail}</span>}
                    {e.grade && <span className="chip !border-accent/40 !text-accent [font-variant-numeric:tabular-nums]">{e.grade}</span>}
                  </div>
                </div>
                {e.coursework && (
                  <div className="mt-4">
                    <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">Relevant coursework</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {e.coursework.map((c) => (
                        <li key={c} className="chip">{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
