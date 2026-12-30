import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, LocateFixed, Maximize2, X } from 'lucide-react'
import { FadeIn, Magnet } from './Motion'
import { Dialog } from './Dialog'
import { projects } from './profile'

type Project = (typeof projects)[number]

function ProjectMedia({ project, open }: { project: Project; open: () => void }) {
  if (project.id === 'activityprofiler')
    return (
      <div className="usage-art" role="img" aria-label="Illustration of ActivityProfiler local usage reports">
        <div className="usage-bars" aria-hidden="true">
          {[28, 45, 70, 54, 30, 77, 89, 55, 40, 30, 45, 73, 100, 66, 87, 53, 31, 40, 62, 49, 80, 35, 24, 19].map((height, index) => (
            <i key={index} style={{ '--h': height + '%' } as React.CSSProperties} />
          ))}
        </div>
        <div className="risk-track">
          <span>Local<small>App activity</small></span>
          <span>SQLite<small>Storage</small></span>
          <span>CSV<small>Export</small></span>
        </div>
      </div>
    )
  if (project.id === 'resqnet')
    return (
      <div
        className="telemetry"
        role="img"
        aria-label="ResQNet tracks live GPS positions and escalates alerts after 30 and 90 seconds."
      >
        <LocateFixed size={54} strokeWidth={1.4} />
        <div className="risk-track">
          <span>
            GPS<small>Live position</small>
          </span>
          <span>
            30s<small>First threshold</small>
          </span>
          <span>
            90s<small>Escalation</small>
          </span>
        </div>
      </div>
    )
  return (
    <button className="project-media" onClick={open} aria-label={'Enlarge ' + project.name + ' screenshots'}>
      <img
        src={'./artwork/work/' + project.id + '.jpg'}
        alt={project.name + ' homepage'}
        width="1360"
        height="844"
        loading="lazy"
      />
      <span>
        <Maximize2 size={18} />
      </span>
    </button>
  )
}

interface CardProps {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
  open: (mode: 'gallery' | 'details') => void
}

function ProjectCard({ project, index, total, progress, open }: CardProps) {
  const reduced = useReducedMotion()
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.03])
  return (
    <div className="stack-layer" id={project.id + '-card'}>
      <motion.article className="project-card" style={{ scale: reduced ? 1 : scale, top: index * 24 }}>
        <div className="project-heading">
          <span className="big-number" aria-hidden="true">
            0{projects.indexOf(project) + 1}
          </span>
          <div className="grow">
            <p className="text-xs font-light uppercase tracking-widest text-ice/80 sm:text-base">
              {project.status}
            </p>
            <h3 className="text-[clamp(1.9rem,4.2vw,4.75rem)] font-medium uppercase leading-none">
              <a href={project.url} target="_blank" rel="noreferrer">
                {project.id === 'activityprofiler' ? <>Activity<wbr />Profiler</> : project.name}
              </a>
            </h3>
          </div>
          <Magnet>
            <a className="outline-link" href={project.url} target="_blank" rel="noreferrer">
              {project.action} <ArrowUpRight size={17} />
            </a>
          </Magnet>
        </div>
        <div className="project-body">
          <div className="project-copy">
            <p className="text-lg font-medium leading-tight md:text-xl lg:text-2xl">{project.metric}</p>
            <p className="mt-3 font-light text-ice/85 lg:text-lg">{project.summary}</p>
            <div className="my-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span className="skill" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <button onClick={() => open('details')} className="text-link" aria-haspopup="dialog">
                Engineering highlights
              </button>
              {'source' in project && project.source && (
                <a className="text-link" href={project.source} target="_blank" rel="noreferrer">
                  Source Code <ArrowUpRight size={16} />
                </a>
              )}
              {project.id !== 'resqnet' && project.id !== 'activityprofiler' && (
                <a className="text-link" href={'akshhq.html#' + project.id}>
                  Case study <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
          <ProjectMedia project={project} open={() => open('gallery')} />
        </div>
      </motion.article>
    </div>
  )
}

function ProjectDialog({
  project,
  gallery,
  close,
}: {
  project: Project
  gallery: boolean
  close: () => void
}) {
  const [index, setIndex] = useState(0)
  const change = () => setIndex((i) => 1 - i)
  return (
    <Dialog
      title={gallery ? project.name : project.title}
      close={close}
      wide
      onArrow={gallery ? change : undefined}
    >
      {gallery ? (
        <>
          <img
            className="max-h-[65svh] w-full rounded-xl object-contain"
            src={'./artwork/work/' + project.id + (index ? '-detail' : '') + '.jpg'}
            alt={project.name + (index ? ' detail' : ' homepage')}
          />
          <div className="mt-4 flex items-center justify-center gap-8">
            <button className="round-btn" aria-label="Previous image" onClick={change}>
              <ChevronLeft />
            </button>
            <span aria-live="polite">0{index + 1} / 02</span>
            <button className="round-btn" aria-label="Next image" onClick={change}>
              <ChevronRight />
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="mb-5 text-ice/70">{project.label}</p>
          <ul className="divide-y divide-ice/20">
            {project.highlights.map((point) => (
              <li className="py-4 font-light md:text-lg" key={point}>
                {point}
              </li>
            ))}
          </ul>
          <a className="outline-link mt-5" href={project.url} target="_blank" rel="noreferrer">
            {project.action} <ArrowUpRight size={16} />
          </a>
        </>
      )}
    </Dialog>
  )
}
export function ProjectsSection({ skill, clear }: { skill: string | null; clear: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState<{ project: Project; gallery: boolean } | null>(null)
  const shown = skill ? projects.filter((p) => p.skills.includes(skill)) : projects
  return (
    <section id="projects" className="section-panel relative z-10 -mt-10 bg-ink sm:-mt-12 md:-mt-14">
      <FadeIn as="h2" className="title hero-heading mb-12 sm:mb-20" y={40}>
        Projects
      </FadeIn>
      {skill && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-5">
          <span>
            {shown.length} {skill} {shown.length === 1 ? 'project' : 'projects'}
          </span>
          <button className="outline-link" onClick={clear}>
            Show all <X size={16} />
          </button>
        </div>
      )}
      <div className="project-stack mx-auto max-w-[1420px]" ref={ref}>
        {shown.map((project, index) => (
          <ProjectCard
            key={project.id}
            {...{ project, index }}
            total={shown.length}
            progress={scrollYProgress}
            open={(mode) => setActive({ project, gallery: mode === 'gallery' })}
          />
        ))}
      </div>
      <div className="mt-12 text-center">
        <a className="outline-link" href="akshhq.html#projects">
          All AkshHQ projects <ArrowUpRight size={16} />
        </a>
      </div>
      {active && <ProjectDialog {...active} close={() => setActive(null)} />}
    </section>
  )
}
