import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Plus, X } from 'lucide-react'
import { ResumeLink, type Actions } from './Contact'
import { FadeIn } from './Motion'
import { education, experience, projects, skills, snapshot } from './profile'

interface StackProps extends Pick<Actions, 'resume'> {
  skill: string | null
  select: (skill: string | null) => void
}

export function Stack({ skill, select, resume }: StackProps) {
  const [hover, setHover] = useState<string | null>(null)
  const current = hover || skill
  const matches = projects.filter((p) => current && p.skills.includes(current))
  const count = skill ? projects.filter((p) => p.skills.includes(skill)).length : 0
  return (
    <section id="stack" className="content-width columns-pair pb-24 pt-12 md:pb-36">
      <div>
        <h2 className="subhead">At a glance</h2>
        <p className="copy my-6">
          I’m a third-year computer science undergraduate at{' '}
          <a className="underline" href="#experience">
            KMV, Delhi University
          </a>
          . I work across frontend development, backend systems and data analytics.
        </p>
        <dl className="mb-8 divide-y divide-ice/15">
          {snapshot.map((row) => (
            <div
              key={row.label}
              className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 py-4"
            >
              <dt className="font-light text-ice/70">{row.label}</dt>
              <dd>
                {row.href ? (
                  <a className="hover:underline" href={row.href}>
                    {row.value} <ArrowUpRight className="inline" size={15} />
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        <ResumeLink className="outline-link" resume={resume} />
      </div>
      <div>
        <h2 className="subhead">Tech stack</h2>
        <p className="mt-5 font-light text-ice/75">Select an outlined skill to see where I’ve used it.</p>
        {skills.map((group) => (
          <div className="mt-6" key={group.title}>
            <h3 className="mb-2 font-medium">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.tags.map((tag) =>
                projects.some((project) => project.skills.includes(tag)) ? (
                  <button
                    key={tag}
                    className="skill interactive"
                    aria-pressed={skill === tag}
                    onMouseEnter={() => setHover(tag)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(tag)}
                    onBlur={() => setHover(null)}
                    onClick={() => {
                      select(tag === skill ? null : tag)
                      setHover(null)
                    }}
                  >
                    {tag}
                  </button>
                ) : (
                  <span className="skill" key={tag}>
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>
        ))}
        <div className="mt-6 min-h-16">
          {skill && (
            <div className="mb-3 flex items-center gap-3">
              <a className="text-link" href="#projects">
                View {count} {skill} {count === 1 ? 'project' : 'projects'} <ArrowDown size={16} />
              </a>
              <button onClick={() => select(null)} aria-label="Clear skill" className="p-1">
                <X size={18} />
              </button>
            </div>
          )}
          <p className="text-sm font-light text-ice/80" aria-live="polite">
            {matches.map((p) => p.name).join(' · ')}
          </p>
        </div>
      </div>
    </section>
  )
}

const clients = [
  ['Himroots Wellness', projects.find((project) => project.id === 'himroots')!.url],
  ['Maurice Appliances', 'https://mauriceappliances.in/'],
  ['Boat Link', projects.find((project) => project.id === 'boatlink')!.url],
  ['LovyBee', projects.find((project) => project.id === 'lovybee')!.url],
  ['Maurice Solar', 'https://mauricesolar.com/'],
]

function RecordRow({ entry }: { entry: (typeof experience)[number] }) {
  return (
    <article className="record">
      <p className="text-sm font-medium tracking-wide text-ink/65">{entry.dates}</p>
      <h4 className="my-2 text-[clamp(1.3rem,2vw,2rem)] font-medium leading-tight">{entry.role}</h4>
      <div className="font-normal md:text-lg">
        {entry.href ? (
          <a
            className="hover:underline"
            href={entry.href}
            target={entry.href.startsWith('https') ? '_blank' : undefined}
            rel="noreferrer"
          >
            {entry.org} <ArrowUpRight size={17} className="inline" />
          </a>
        ) : (
          entry.org
        )}
      </div>
      <p className="mt-3 font-light text-ink/75 md:text-lg">{entry.summary}</p>
      {entry.href === 'akshhq.html' && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {clients.map(([name, url]) => (
            <a
              className="underline underline-offset-4"
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              {name}
            </a>
          ))}
        </div>
      )}
      {entry.details.length > 0 && (
        <details className="mt-4">
          <summary className="flex w-fit cursor-pointer items-center gap-2 text-sm font-medium">
            <Plus size={17} />
            {entry.label}
          </summary>
          <ul className="mt-4 list-disc space-y-2 pl-5 font-light text-ink/80">
            {entry.details.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </details>
      )}
    </article>
  )
}

export function Journey() {
  return (
    <section id="experience" className="section-panel bg-white text-ink" aria-labelledby="journey-title">
      <FadeIn as="h2" className="title mb-14 md:mb-24">
        <span id="journey-title">Journey</span>
      </FadeIn>
      <div className="columns-pair mx-auto max-w-[1250px]">
        <div className="self-start lg:sticky lg:top-28">
          <h3 className="subhead">Education</h3>
          {education.map((entry) => (
            <RecordRow key={entry.role} entry={entry} />
          ))}
        </div>
        <div>
          <h3 className="subhead">Experience</h3>
          {experience.map((entry) => (
            <RecordRow key={entry.role} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  )
}
