import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

const elements = {
  div: motion.create('div'),
  nav: motion.create('nav'),
  p: motion.create('p'),
  h2: motion.create('h2'),
  li: motion.create('li'),
}

interface FadeProps {
  as?: keyof typeof elements
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  x?: number
  y?: number
}

export function FadeIn({
  as = 'div',
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
}: FadeProps) {
  const Tag = elements[as]
  const reduced = useReducedMotion()
  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, ease: [0.25, 0.1, 0.25, 1], delay }}
    >
      {children}
    </Tag>
  )
}

export function Magnet({
  children,
  padding = 45,
  strength = 5,
}: {
  children: ReactNode
  padding?: number
  strength?: number
}) {
  const box = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const target = box.current
    if (!target || reduced || !matchMedia('(hover: hover)').matches) return
    const item = target.firstElementChild as HTMLElement
    function reset() {
      item.style.transition = 'transform 0.6s ease-in-out'
      item.style.transform = ''
    }
    function move(e: PointerEvent) {
      const rect = target!.getBoundingClientRect()
      const dx = e.clientX - rect.left - rect.width / 2
      const dy = e.clientY - rect.top - rect.height / 2
      if (Math.abs(dx) > rect.width / 2 + padding || Math.abs(dy) > rect.height / 2 + padding) {
        if (item.style.transform) reset()
        return
      }
      item.style.transition = 'transform 0.3s ease-out'
      item.style.transform = 'translate3d(' + dx / strength + 'px,' + dy / strength + 'px,0)'
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', reset)
      reset()
    }
  }, [padding, strength, reduced])
  return (
    <div ref={box} className="inline-block">
      <div className="will-change-transform">{children}</div>
    </div>
  )
}

function Character({
  letter,
  progress,
  start,
  end,
}: {
  letter: string
  progress: MotionValue<number>
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.55, 1])
  return (
    <span className="relative">
      <span className="invisible">{letter}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {letter}
      </motion.span>
    </span>
  )
}

export function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.96', 'end 0.74'] })
  const words = text.split(' ')
  let offset = 0
  return (
    <p ref={ref} className="max-w-[560px] text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed">
      {reduced ? (
        text
      ) : (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {words.map((word, index) => {
              const from = offset
              offset += word.length + 1
              return (
                <span key={index}>
                  {index > 0 && ' '}
                  <span className="whitespace-nowrap">
                    {Array.from(word).map((letter, j) => (
                      <Character
                        key={j}
                        letter={letter}
                        progress={scrollYProgress}
                        start={(from + j) / text.length}
                        end={(from + j + 1) / text.length}
                      />
                    ))}
                  </span>
                </span>
              )
            })}
          </span>
        </>
      )}
    </p>
  )
}
