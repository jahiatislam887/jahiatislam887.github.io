import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { motion } from 'motion/react'
import type { Project } from '../data/portfolio'
import { GitHubIcon } from './BrandIcons'
import { ProjectVisual } from './ProjectVisual'

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className="card group flex flex-col overflow-hidden transition-colors hover:border-accent"
    >
      <ProjectVisual visual={project.visual} className="aspect-[16/9] border-b border-line" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">{project.categoryLabel}</p>
          <h3 className="mt-2 text-xl font-bold">{project.title}</h3>
          <p className="text-sm text-muted">{project.subtitle}</p>
        </div>
        <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <button type="button" onClick={onOpen} className="btn-ghost !px-4 !py-2.5" aria-haspopup="dialog">
            Project details <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-3 !py-2.5" aria-label={`${project.title} source code on GitHub`}>
              <GitHubIcon width={16} height={16} />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-3 !py-2.5" aria-label={`${project.title} live demo`}>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
