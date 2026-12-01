import { ArrowUpRight } from 'lucide-react'
import { GitHubIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { profile } from '../data/portfolio'

/** GitHub section: just the profile ID and a link, no repository list. */
export function GitHub() {
  return (
    <section id="github" className="section" aria-labelledby="github-title">
      <SectionHeading id="github-title" eyebrow="GitHub & open source" title="Code on GitHub" />
      <Reveal>
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub profile @${profile.socials.githubUser}`}
          className="card group flex flex-wrap items-center justify-between gap-6 p-6 transition-colors hover:border-accent sm:p-8"
        >
          <div className="flex min-w-0 items-center gap-5">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-fg text-bg">
              <GitHubIcon width={32} height={32} />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">GitHub ID</p>
              <p className="mt-1 break-all font-display text-2xl font-bold sm:text-3xl">@{profile.socials.githubUser}</p>
            </div>
          </div>
          <span className="flex max-w-sm items-center gap-3 text-sm leading-relaxed text-muted">
            Where my code, coursework and experiments live. Always building, always learning.
            <ArrowUpRight size={20} className="shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </a>
      </Reveal>
    </section>
  )
}
