import { useRef, useState, type ReactNode } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { channels } from './profile'
import { Dialog } from './Dialog'
import { FadeIn, Magnet } from './Motion'

export type Actions = { contact: () => void; resume: () => void }

export function ResumeLink({
  resume,
  children = 'View resume',
  className,
}: {
  resume: Actions['resume']
  children?: ReactNode
  className?: string
}) {
  return (
    <a
      href="aksh_resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={(e) => {
        if (
          matchMedia('(max-width: 820px), (pointer: coarse)').matches &&
          typeof HTMLDialogElement !== 'undefined'
        ) {
          e.preventDefault()
          resume()
        }
      }}
    >
      {children}
    </a>
  )
}

export function ContactButton({ contact }: Pick<Actions, 'contact'>) {
  return (
    <Magnet>
      <button
        className="contact-btn whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
        aria-haspopup="dialog"
        onClick={contact}
      >
        Contact Me
      </button>
    </Magnet>
  )
}

function Channel({ item }: { item: (typeof channels)[number] }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [copied, setCopied] = useState(false)
  const external = item.href.startsWith('https:')
  async function copy() {
    try {
      await navigator.clipboard.writeText(item.value)
      setCopied(true)
    } catch {
      const range = document.createRange()
      range.selectNodeContents(ref.current!)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
    }
  }
  return (
    <div className="channel">
      <a
        href={item.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        ref={ref}
      >
        <span className="channel-label">{item.label}</span>
        <span className="channel-value">
          {item.value} {external && <ArrowUpRight className="inline" size={17} />}
        </span>
      </a>
      {!external && (
        <button onClick={copy} className="round-btn" aria-label={(copied ? 'Copied ' : 'Copy ') + item.label}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      )}
    </div>
  )
}

function ContactLinks({ resume }: Pick<Actions, 'resume'>) {
  return (
    <div className="contact-links">
      {channels.map((item) => (
        <Channel key={item.label} item={item} />
      ))}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <ResumeLink resume={resume} className="outline-link" />
        <a className="text-link" href="akshhq.html#contact">
          Start a project <ArrowUpRight size={17} />
        </a>
      </div>
    </div>
  )
}

const availability =
  'I’m open to internships, collaborations and freelance work in frontend development, full-stack web development and data analytics.'

export function ContactDialog({ close, resume }: { close: () => void; resume: Actions['resume'] }) {
  return (
    <Dialog title="Contact me" close={close}>
      <p className="mb-5 font-light text-ice/80">{availability}</p>
      <ContactLinks resume={resume} />
    </Dialog>
  )
}

export function ResumeDialog({ close }: { close: () => void }) {
  return (
    <Dialog title="Resume preview" close={close} wide>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <a href="aksh_resume.pdf" download className="outline-link">
          <Download size={16} /> Download PDF
        </a>
        <a href="aksh_resume.pdf" target="_blank" rel="noreferrer" className="text-link">
          Open PDF <ArrowUpRight size={16} />
        </a>
      </div>
      <iframe
        title="Aksh Kumar Resume PDF"
        className="h-[55svh] w-full rounded-xl bg-white"
        src="aksh_resume.pdf#toolbar=0"
      />
    </Dialog>
  )
}

export function ContactSection({ resume }: Pick<Actions, 'resume'>) {
  return (
    <section id="contact" className="content-width pb-14 pt-20 sm:pt-28">
      <FadeIn as="h2" className="title hero-heading mb-14 sm:mb-20">
        Get in touch
      </FadeIn>
      <div className="columns-pair">
        <div>
          <h3 className="text-3xl font-medium">Greater Delhi Area, India</h3>
          <p className="copy mt-5">{availability}</p>
          <p className="copy mt-3">
            For roles and project enquiries, email or phone is the quickest way to reach me.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <a className="outline-link" href={channels[0].href}>
              Email me
            </a>
            <a className="outline-link" href={channels[2].href}>
              Call
            </a>
          </div>
        </div>
        <ContactLinks resume={resume} />
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="content-width flex flex-wrap items-center justify-between gap-6 border-t border-ice/20 py-7 text-sm font-light text-ice/80">
      <span>
        © 2026 Aksh Kumar ·{' '}
        <a className="hover:underline" href="https://aksh.is-a.dev">
          aksh.is-a.dev
        </a>
      </span>
      <a href="akshhq.html" className="hover:underline">
        AkshHQ Studio · E-commerce &amp; business automation
      </a>
      <a href="#hero" className="text-link">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  )
}
