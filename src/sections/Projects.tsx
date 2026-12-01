import { AnimatePresence } from 'motion/react'
import { useCallback, useMemo, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { projects, type Project, type ProjectCategory } from '../data/portfolio'

const filters: Array<'All' | ProjectCategory> = ['All', 'Full-Stack', 'Frontend', 'IoT']

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [open, setOpen] = useState<Project | null>(null)
  const shown = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter])
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        eyebrow="Featured projects"
        title="Things I've built"
        intro="Academic projects across full-stack web, frontend and IoT. Open any card for the full case study."
      />

      <Reveal className="mb-8">
        <div role="group" aria-label="Filter projects by category" className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-card p-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${filter === f ? 'bg-fg text-bg' : 'text-muted hover:text-fg'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setOpen(p)} />
          ))}
        </AnimatePresence>
      </div>

      <ProjectModal project={open} onClose={close} />
    </section>
  )
}
