import { Check, Copy, Download, ExternalLink, Mail, Maximize2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { LinkedInIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { profile, resume } from '../data/portfolio'
import { asset, copyText } from '../utils/asset'

const cvMailto = `mailto:${profile.email}?subject=${encodeURIComponent('CV request')}&body=${encodeURIComponent(
  'Hi Jahiat,\n\nCould you please send me a copy of your CV?\n\nThank you,\n',
)}`

// The CV is shown as an image to read on the page. There is no download button,
// and right-click / drag saving is discouraged (it cannot be fully prevented on the web).
const noSave = {
  draggable: false,
  onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  style: { WebkitUserSelect: 'none', userSelect: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties,
}

/** Shows the address as text with a copy button, in case the visitor's device has no email app set up. */
function CvRequestNote() {
  const [copied, setCopied] = useState(false)
  return (
    <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
      The button opens your email app. If nothing opens, email
      <span className="select-all font-medium text-fg">{profile.email}</span>
      <button
        type="button"
        onClick={async () => {
          if (await copyText(profile.email)) {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 2000)
          }
        }}
        className="inline-flex items-center gap-1 font-medium text-accent underline-offset-4 hover:underline cursor-pointer"
      >
        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </p>
  )
}

export function Resume() {
  const [open, setOpen] = useState(false)
  const hasPages = resume.pages.length > 0
  const close = useCallback(() => setOpen(false), [])

  return (
    <section id="resume" className="section" aria-labelledby="resume-title">
      <SectionHeading id="resume-title" eyebrow="Resume" title="My CV" />
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
          {hasPages && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group relative block overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm transition-colors hover:border-accent cursor-zoom-in"
              aria-label="Open the CV to read it full size"
            >
              <img
                src={asset(resume.pages[0])}
                alt={resume.pageAlt}
                width={1700}
                height={2200}
                loading="lazy"
                className="block w-full"
                {...noSave}
              />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0b1222]/85 px-3 py-1.5 text-xs font-medium text-white opacity-90 transition-opacity group-hover:opacity-100">
                <Maximize2 size={14} aria-hidden="true" /> Read full size
              </span>
            </button>
          )}

          <div className="card flex min-w-0 flex-col gap-5 p-6 sm:p-8">
            <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">At a glance</p>
            <ul className="flex flex-col gap-3">
              {resume.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              {hasPages && (
                <button type="button" onClick={() => setOpen(true)} className="btn-primary">
                  <Maximize2 size={16} aria-hidden="true" /> Read my CV
                </button>
              )}
              {resume.available ? (
                <>
                  <a href={asset(resume.file)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <ExternalLink size={16} aria-hidden="true" /> Open PDF
                  </a>
                  <a href={asset(resume.file)} download className="btn-ghost">
                    <Download size={16} aria-hidden="true" /> Download CV
                  </a>
                </>
              ) : (
                <a href={cvMailto} className="btn-ghost">
                  <Mail size={16} aria-hidden="true" /> Request a copy
                </a>
              )}
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <LinkedInIcon width={16} height={16} /> LinkedIn
              </a>
            </div>
            {!resume.available && <CvRequestNote />}
          </div>
        </div>
      </Reveal>

      <CvViewer open={open} onClose={close} />
    </section>
  )
}

/** Full-screen reader for the CV image(s). Escape or the close button closes it. */
function CvViewer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const last = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => closeBtn.current?.focus(), 30)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        e.preventDefault() // the close button is the only control
        closeBtn.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      last?.focus()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="CV of Jahiat Islam"
          className="fixed inset-0 z-[70] overflow-y-auto bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            className="fixed right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-xl bg-white text-[#0b1222] shadow-lg cursor-pointer"
            aria-label="Close CV"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-16" onClick={(e) => e.stopPropagation()}>
            {resume.pages.map((src, i) => (
              <img
                key={src}
                src={asset(src)}
                alt={`${resume.pageAlt}, page ${i + 1}`}
                width={1700}
                height={2200}
                className="block w-full rounded-lg bg-white shadow-2xl"
                {...noSave}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
