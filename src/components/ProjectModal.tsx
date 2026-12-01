import { Check, ExternalLink, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { Project } from '../data/portfolio'
import { GitHubIcon } from './BrandIcons'
import { ProjectVisual } from './ProjectVisual'

/** Accessible project case-study dialog: Escape closes, focus is trapped and restored. */
export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!project) return
    lastFocus.current = document.activeElement as HTMLElement
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('button')?.focus(), 30)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lastFocus.current?.focus()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-card sm:rounded-3xl"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-xl border border-line bg-card cursor-pointer"
              aria-label="Close project details"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <ProjectVisual visual={project.visual} className="aspect-[16/8] border-b border-line" />
            <div className="flex flex-col gap-6 p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">{project.categoryLabel}</p>
                <h3 id="project-modal-title" className="mt-2 text-2xl font-bold sm:text-3xl">
                  {project.title} <span className="text-muted">· {project.subtitle}</span>
                </h3>
                <p className="mt-2 text-sm text-muted">
                  <span className="font-semibold text-fg">Role:</span> {project.role}
                </p>
                {project.highlight && <p className="mt-3 inline-flex rounded-md bg-bg-2 px-2.5 py-1 font-mono text-xs text-success">{project.highlight}</p>}
              </div>
              <p className="leading-relaxed text-muted">{project.description}</p>
              <div className="grid gap-6 sm:grid-cols-[1.4fr_1fr]">
                <div>
                  <h4 className="font-mono text-xs tracking-[0.14em] text-muted uppercase">Key features</h4>
                  <ul className="mt-3 flex flex-col gap-2">
                    {project.features.map((f) => (
                      <li key={f} className="flex gap-2 text-sm">
                        <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-xs tracking-[0.14em] text-muted uppercase">Built with</h4>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {(project.repo || project.demo) && (
                <div className="flex flex-wrap gap-2">
                  {project.repo && (
                    <a className="btn-ghost" href={project.repo} target="_blank" rel="noopener noreferrer">
                      <GitHubIcon width={16} height={16} /> Source code
                    </a>
                  )}
                  {project.demo && (
                    <a className="btn-primary" href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} aria-hidden="true" /> Live demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
