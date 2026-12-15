import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, Phone, X } from 'lucide-react'
import { AnimatedText, FadeIn } from './Motion'
import {
  ContactButton,
  ContactDialog,
  ContactSection,
  Footer,
  ResumeDialog,
  ResumeLink,
  type Actions,
} from './Contact'
import { MarqueeSection } from './Marquee'
import { Journey, Stack } from './Journey'
import { ProjectsSection } from './Projects'
import { Portrait } from './portrait/Portrait'
import { about, channels } from './profile'
import './style.css'

const navLinks = [
  ['About', '#about'],
  ['Journey', '#experience'],
  ['Projects', '#projects'],
  ['AkshHQ Studio', 'akshhq.html'],
  ['Contact', '#contact'],
]

function Navigation({ resume }: Pick<Actions, 'resume'>) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
    function update() {
      setScrolled(scrollY > 24)
      const section = sections.filter((node) => node.getBoundingClientRect().top <= 110).pop()
      const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      setActive(end ? 'contact' : (section?.id ?? ''))
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', escape)
    }
  }, [open])
  return (
    <header className={'top-nav ' + (scrolled || open ? 'solid' : '')}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <FadeIn as="nav" y={-20} className="site-nav">
        <a href="#hero" onClick={() => setOpen(false)} className="md:hidden font-black">
          Aksh Kumar
        </a>
        <button
          ref={toggle}
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-controls="nav-links"
          aria-expanded={open}
          className="order-last md:hidden p-2 -mr-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="nav-links" className={open ? 'nav-items open' : 'nav-items'}>
          {navLinks.map(([name, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={href === '#' + active ? 'location' : undefined}
            >
              {name}
            </a>
          ))}
        </div>
        <ResumeLink
          className="ml-auto md:ml-0 flex items-center gap-1"
          resume={() => {
            setOpen(false)
            resume()
          }}
        >
          Resume <ArrowUpRight size={18} />
        </ResumeLink>
      </FadeIn>
      {open && (
        <button
          className="menu-scrim md:hidden"
          tabIndex={-1}
          aria-label="Dismiss navigation"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  )
}

function HeroSection({ contact }: Pick<Actions, 'contact'>) {
  return (
    <section id="hero" className="hero relative isolate flex flex-col overflow-x-clip bg-ink">
      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full whitespace-nowrap text-center text-[15.7vw] font-black uppercase leading-none tracking-tight md:text-[16vw] lg:text-[17.5vw]">
            Hi, I&apos;m Aksh<span className="sr-only"> Kumar</span>
          </h1>
        </FadeIn>
      </div>
      <Portrait />
      <div className="hero-bottom pointer-events-none relative z-20 mt-auto flex items-end justify-between gap-3 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20} className="pointer-events-auto hero-intro">
          <p className="font-light uppercase leading-snug tracking-wide">
            Full-stack web developer and founder of{' '}
            <a className="font-medium hover:underline" href="akshhq.html">
              AkshHQ
            </a>
          </p>
          <a href="#projects" className="text-link mt-4">
            Browse projects <ArrowDown size={16} />
          </a>
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="pointer-events-auto shrink-0 text-right">
          <ContactButton contact={contact} />
          <div className="profile-icons">
            {(
              [
                [channels[3], Github],
                [channels[4], Linkedin],
                [channels[0], Mail],
                [channels[2], Phone],
              ] as const
            ).map(([item, Icon]) => {
              const { label, href, value } = item
              return (
                <a
                  key={label}
                  href={href}
                  title={value}
                  aria-label={label + ' ' + value}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  <Icon size={18} strokeWidth={1.6} />
                </a>
              )
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

const ornaments = [
  ['moon', 0.1, -80, 'top-[4%] left-[4%] w-[210px]'],
  ['sculpture', 0.25, -80, 'bottom-[8%] left-[8%] w-[180px]'],
  ['lego', 0.15, 80, 'top-[4%] right-[4%] w-[210px]'],
  ['group', 0.3, 80, 'bottom-[8%] right-[8%] w-[220px]'],
] as const

function AboutSection({ contact }: Pick<Actions, 'contact'>) {
  return (
    <section
      id="about"
      className="relative flex flex-col items-center justify-center gap-12 px-5 py-28 text-center md:gap-16"
    >
      {ornaments.map(([name, delay, x, position]) => (
        <FadeIn
          key={name}
          className={'ornament pointer-events-none absolute ' + position}
          {...{ delay, x }}
          y={0}
          duration={0.9}
        >
          <img src={'./artwork/' + name + '.png'} alt="" loading="lazy" />
        </FadeIn>
      ))}
      <FadeIn as="h2" y={40} className="hero-heading title">
        About me
      </FadeIn>
      <div className="relative flex flex-col items-center gap-5">
        <AnimatedText text={about[0]} />
        <p className="max-w-[570px] font-light leading-relaxed text-ice/80 md:text-lg">{about[1]}</p>
        <p className="max-w-[570px] font-light leading-relaxed text-ice/80 md:text-lg">{about[2]}</p>
      </div>
      <ContactButton contact={contact} />
    </section>
  )
}

function App() {
  const [dialog, setDialog] = useState<'contact' | 'resume' | null>(null)
  const [skill, setSkill] = useState<string | null>(null)
  const contact = () => setDialog('contact')
  const resume = () => setDialog('resume')
  const close = () => setDialog(null)
  useEffect(() => {
    // React mounts after the initial document fragment has been parsed.
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return (
    <MotionConfig reducedMotion="user">
      <Navigation resume={resume} />
      <main id="main" className="overflow-x-clip bg-ink text-ice">
        <HeroSection contact={contact} />
        <MarqueeSection />
        <AboutSection contact={contact} />
        <Stack skill={skill} select={setSkill} resume={resume} />
        <Journey />
        <ProjectsSection skill={skill} clear={() => setSkill(null)} />
        <ContactSection resume={resume} />
      </main>
      <Footer />
      {dialog === 'contact' && <ContactDialog close={close} resume={resume} />}
      {dialog === 'resume' && <ResumeDialog close={close} />}
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
