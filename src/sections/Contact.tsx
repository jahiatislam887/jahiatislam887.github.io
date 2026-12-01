import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { profile } from '../data/portfolio'
import { copyText } from '../utils/asset'

export function Contact() {
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')
  const [opened, setOpened] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onCopy = async () => {
    const ok = await copyText(profile.email)
    setCopied(ok ? 'ok' : 'fail')
    window.setTimeout(() => setCopied('idle'), 2000)
  }

  // GitHub Pages has no backend, so the form prepares an email in the visitor's own email app.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  const input =
    'w-full rounded-xl border border-line bg-bg-2 px-4 py-3 text-sm text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none'

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <SectionHeading
        id="contact-title"
        eyebrow="Contact"
        title="Let's Build Something Meaningful Together."
        intro="I am interested in software engineering internships, development projects, research collaborations, and opportunities to learn and contribute."
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="flex flex-col gap-4">
          <div className="card flex flex-col gap-4 p-6">
            <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">Email</p>
            <p className="break-all font-display text-xl font-semibold sm:text-2xl">{profile.email}</p>
            <div className="flex flex-wrap gap-2">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail size={16} aria-hidden="true" /> Send an email
              </a>
              <button type="button" onClick={onCopy} className="btn-ghost" aria-live="polite">
                {copied === 'ok' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed, select it above' : 'Copy email'}
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-3 p-5 hover:border-accent">
              <LinkedInIcon /> <span className="font-medium">LinkedIn</span>
            </a>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-3 p-5 hover:border-accent">
              <GitHubIcon /> <span className="font-medium">GitHub</span>
            </a>
          </div>
          <div className="card flex items-center gap-3 p-5 text-muted">
            <MapPin size={18} className="text-accent" aria-hidden="true" /> {profile.location}
          </div>
          {profile.showPhone && profile.phone && (
            <div className="card flex items-center gap-3 p-5 text-muted">
              <Phone size={18} className="text-accent" aria-hidden="true" /> {profile.phone}
            </div>
          )}
        </Reveal>

        <Reveal delay={0.05}>
          <form onSubmit={onSubmit} className="card flex flex-col gap-4 p-6" aria-describedby="form-note">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-sm font-medium">
                Your name
                <input id="contact-name" required className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" placeholder="Jane Doe" />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-medium">
                Your email <span className="sr-only">(optional)</span>
                <input id="contact-email" type="email" className={input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" placeholder="you@example.com" />
              </label>
            </div>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Message
              <textarea id="contact-message" required rows={5} className={input} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Hi Jahiat, I'd like to talk about..." />
            </label>
            <button type="submit" className="btn-primary self-start">
              <Send size={16} aria-hidden="true" /> Open in my email app
            </button>
            <p id="form-note" className="text-xs text-muted" aria-live="polite">
              {opened
                ? `Your email app should now be open with this message filled in. Press send there. If nothing opened, email ${profile.email} directly.`
                : 'This form opens your own email app with the message ready to send. Nothing is sent from this website.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
