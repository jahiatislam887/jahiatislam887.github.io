import { ArrowUp, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon, Logo } from './BrandIcons'

const year = new Date().getFullYear() // updates automatically on every build and page load

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_auto]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="font-display text-lg font-semibold">{profile.name}</span>
          </div>
          <p className="max-w-sm text-sm text-muted">{profile.tagline}</p>
          <div className="flex gap-2 pt-1">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card hover:border-accent">
              <GitHubIcon />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card hover:border-accent">
              <LinkedInIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card hover:border-accent">
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-muted hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <a href="#home" className="btn-ghost !px-4" aria-label="Back to top">
            <ArrowUp size={16} aria-hidden="true" /> Top
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-5 text-xs text-muted sm:px-6">
          <span>© {year} {profile.name}. All rights reserved.</span>
          <span>Designed &amp; Developed by {profile.name}</span>
        </div>
      </div>
    </footer>
  )
}
