import { Briefcase, Building2, Calendar, GraduationCap, Languages, MapPin, Target } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { about, profile } from '../data/portfolio'
import { asset } from '../utils/asset'

const icons: Record<string, LucideIcon> = {
  map: MapPin,
  cap: GraduationCap,
  building: Building2,
  calendar: Calendar,
  target: Target,
  briefcase: Briefcase,
}

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <SectionHeading id="about-title" eyebrow="About me" title="A developer in training, with a researcher's curiosity" />

      {/* Bento grid */}
      <div className="grid auto-rows-auto gap-4 md:grid-cols-4">
        <Reveal className="card flex flex-col gap-4 p-6 sm:p-8 md:col-span-3 md:row-span-2">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? 'text-lg leading-relaxed' : 'leading-relaxed text-muted'}>
              {p}
            </p>
          ))}
          <div className="mt-2 flex flex-wrap gap-1.5" aria-label="Interests">
            {profile.interests.map((i) => (
              <span key={i} className="chip">{i}</span>
            ))}
          </div>
          <p className="flex items-center gap-2 text-sm text-muted">
            <Languages size={16} className="text-accent" aria-hidden="true" />
            {profile.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
          </p>
        </Reveal>

        <Reveal delay={0.05} className="card overflow-hidden md:row-span-2">
          <img
            src={asset(profile.photo.aboutSrc)}
            alt={profile.photo.aboutAlt}
            loading="lazy"
            width={660}
            height={880}
            className="h-full max-h-[460px] w-full object-cover object-[50%_15%] md:max-h-none"
          />
        </Reveal>

        {about.facts.map((f, i) => {
          const Icon = icons[f.icon]
          const wide = f.icon === 'target' || f.icon === 'briefcase'
          return (
            <Reveal key={f.label} delay={0.04 * i} className={`card flex items-start gap-3 p-5 ${wide ? 'md:col-span-2' : ''}`}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-bg-2 text-accent">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{f.label}</p>
                <p className="mt-1 font-medium">{f.value}</p>
              </div>
            </Reveal>
          )
        })}

      </div>
    </section>
  )
}
