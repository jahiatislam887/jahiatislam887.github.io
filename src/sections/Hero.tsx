import { ArrowDown, Download, FileText, Mail, ShieldCheck, Terminal } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { profile, resume } from '../data/portfolio'
import { asset } from '../utils/asset'

export function Hero() {
  const reduce = useReducedMotion()
  const enter = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0.001, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const } }

  return (
    <section id="home" className="relative overflow-hidden pt-16" aria-label="Introduction">
      {/* Soft background: grid + two blurred colour fields */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[-10%] h-[360px] w-[360px] rounded-full bg-accent-2/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div className="flex min-w-0 flex-col gap-6">
          <motion.p {...enter(0)} className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-card px-3 py-1.5 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-success" style={{ animation: 'pulse-ring 1.8s ease-out infinite' }} />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            {profile.availability}
          </motion.p>

          <motion.div {...enter(0.08)}>
            <p className="font-mono text-sm text-accent">Hello, I&apos;m</p>
            <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">{profile.name}</h1>
          </motion.div>

          <motion.p {...enter(0.16)} className="font-mono text-xs leading-relaxed text-muted sm:text-sm">
            {profile.headline}
          </motion.p>

          <motion.p {...enter(0.22)} className="text-xl font-medium leading-snug sm:text-2xl">
            {profile.tagline.split('. ').map((part, i, arr) => (
              <span key={part} className={i === 1 ? 'text-accent' : undefined}>
                {part}
                {i < arr.length - 1 ? '. ' : ''}
              </span>
            ))}
          </motion.p>

          <motion.p {...enter(0.28)} className="max-w-xl leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <motion.div {...enter(0.34)} className="flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Explore My Work <ArrowDown size={16} aria-hidden="true" />
            </a>
            {resume.available && (
              <a href={asset(resume.file)} download className="btn-ghost">
                <Download size={16} aria-hidden="true" /> Download CV
              </a>
            )}
            {!resume.available && resume.pages.length > 0 && (
              <a href="#resume" className="btn-ghost">
                <FileText size={16} aria-hidden="true" /> View CV
              </a>
            )}
          </motion.div>

          <motion.ul {...enter(0.4)} className="flex flex-wrap items-center gap-2" aria-label="Profiles and email">
            <li>
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="chip !py-2 hover:border-accent">
                <GitHubIcon width={14} height={14} /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="chip !py-2 hover:border-accent">
                <LinkedInIcon width={14} height={14} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="chip !py-2 hover:border-accent">
                <Mail size={14} aria-hidden="true" /> {profile.email}
              </a>
            </li>
          </motion.ul>
        </div>

        <Portrait reduce={!!reduce} />
      </div>
    </section>
  )
}

function Portrait({ reduce }: { reduce: boolean }) {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-[380px] lg:max-w-[420px]"
      initial={reduce ? false : { opacity: 0.001, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Rotating dashed orbit behind the frame */}
      <div aria-hidden="true" className="absolute -inset-6 rounded-full border border-dashed border-accent/30" style={{ animation: 'spin-slow 40s linear infinite' }} />
      <div aria-hidden="true" className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-accent/40 via-transparent to-accent-2/40 blur-xl" />

      <div className="gradient-border relative overflow-hidden !rounded-[1.75rem] p-1.5">
        <img
          src={asset('images/profile.webp')}
          srcSet={['profile-480.webp 480w', 'profile-800.webp 800w', 'profile-1200.webp 1200w'].map((s) => asset(`images/${s}`)).join(', ')}
          sizes="(min-width: 1024px) 420px, 380px"
          alt={profile.photo.alt}
          width={800}
          height={1000}
          fetchPriority="high"
          className="block aspect-[4/5] w-full rounded-[1.4rem] object-cover object-top"
        />
      </div>

      {/* Small technical tags */}
      <FloatTag className="-left-3 top-10 sm:-left-8" delay={0} reduce={reduce}>
        <ShieldCheck size={14} className="text-success" aria-hidden="true" /> botnet detection
      </FloatTag>
      <FloatTag className="-right-2 top-1/3 sm:-right-8" delay={1.2} reduce={reduce}>
        <span className="text-accent">{'{ }'}</span> DNS + NetFlow
      </FloatTag>
      <FloatTag className="-left-2 bottom-24 sm:-left-10" delay={0.6} reduce={reduce}>
        <span className="text-accent-2">ƒ</span> SHAP
      </FloatTag>

      <div className="glass absolute -bottom-6 right-2 left-8 rounded-xl px-4 py-3 font-mono text-xs leading-relaxed shadow-xl sm:left-auto sm:w-64">
        <div className="mb-1 flex items-center gap-1.5 text-muted">
          <Terminal size={12} aria-hidden="true" /> ~/jahiat
        </div>
        <p>
          <span className="text-success">$</span> whoami
        </p>
        <p className="text-muted">cse student @ IIUC · Chattogram</p>
      </div>
    </motion.div>
  )
}

function FloatTag({ children, className, delay, reduce }: { children: React.ReactNode; className: string; delay: number; reduce: boolean }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`glass absolute z-10 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs shadow-lg ${className}`}
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.span>
  )
}
