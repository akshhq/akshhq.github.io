import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { studio } from './profile'
import { FadeIn } from './Motion'

const names = ['himroots', 'lovybee', 'tryst', 'maurice', 'mauricesolar', 'boatlink']
const details = ['boatlink', 'himroots', 'lovybee', 'mauricesolar', 'tryst', 'maurice']

export function MarqueeSection() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const right = useTransform(scrollYProgress, [0, 1], [-220, 220])
  const left = useTransform(scrollYProgress, [0, 1], [220, -220])
  return (
    <section id="studio" className="pb-16 pt-16 md:pt-24">
      <div aria-hidden="true" ref={ref} className="marquee-window">
        {[names, details].map((row, i) => (
          <motion.div key={i} className="marquee-row" style={{ x: reduced ? 0 : i === 0 ? right : left }}>
            {[...row, ...row, ...row].map((name, j) => (
              <img
                key={j}
                loading="lazy"
                src={'./artwork/work/' + name + (i ? '-detail' : '') + '.jpg'}
                width="1360"
                height="844"
                alt=""
              />
            ))}
          </motion.div>
        ))}
      </div>
      <div className="content-width columns-pair items-center pt-16 md:pt-24">
        <div>
          <FadeIn
            as="h2"
            className="hero-heading text-[clamp(3.5rem,7vw,7.5rem)] font-black uppercase leading-[0.9] tracking-tight"
          >
            AkshHQ
            <br />
            Studio
          </FadeIn>
          <p className="copy mt-7">
            I build business websites, searchable product catalogues and storefronts. At AkshHQ, I help
            clients launch their first site or make an existing one easier to use.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a className="outline-link" href="akshhq.html">
              See studio work
            </a>
            <a className="text-link" href="akshhq.html#contact">
              Start a project <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="divide-y divide-ice/20">
          {studio.map((project) => (
            <a key={project.id} className="studio-item" href={'akshhq.html#' + project.id}>
              <div>
                <h3 className="text-xl font-medium sm:text-2xl">{project.title}</h3>
                <p className="mt-1 text-sm font-light text-ice/75 sm:text-base">{project.summary}</p>
              </div>
              <span className="text-link">
                {project.status} <ArrowUpRight size={16} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
