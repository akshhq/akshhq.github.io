import {
  acts,
  colors,
  frames,
  gaze,
  hover,
  rotation,
  tap,
  zoneAt,
  type Face,
  type Point,
  type Step,
  type Zone,
} from './expressions'
import { createSheet } from './sheet'

const idleDelay = () => 30_000 + Math.random() * 15_000
const blinkDelay = () => 2200 + Math.random() * 3400
const url = (face: Face) => './artwork/face/' + face + '.webp'

export function startPortrait(wrap: HTMLElement, reduced: boolean) {
  const canvas = wrap.querySelector('canvas')!
  const fallback = wrap.querySelector('img')!
  const hand = wrap.querySelector<SVGElement>('#faceHand')!
  const fly = wrap.querySelector<SVGElement>('#faceFly')!
  const listeners = new AbortController()
  const { signal } = listeners
  const passive = { passive: true, signal }
  const pointer = matchMedia('(any-hover: hover)')
  const pictures = new Map<Face, HTMLImageElement>()
  let sheet = reduced ? null : createSheet(canvas)
  canvas.hidden = !sheet
  let visible = true,
    animation = 0
  let previous = performance.now(),
    idleAt = previous + idleDelay(),
    nextAct = 0
  let awakeAt = 0,
    blinkAt = Infinity,
    scrollingUntil = 0
  let u = 0.5,
    v = 0.44,
    last: Point | null = null
  let zone: Zone | undefined,
    zoneSince = 0,
    speed = 0,
    shake = 0
  let hair = -1,
    mood: Face = 'rest',
    moodUntil = 0
  let drag: { id: number; start: number; u: number; v: number; length: number } | null = null
  let pulls: number[] = []
  let leanX = 0,
    leanY = 0,
    velocityX = 0,
    velocityY = 0
  let current: Face = 'closed',
    old: Face = 'closed',
    changed = 0,
    duration = 1
  let sequence: Step[] | null = null,
    index = 0,
    stepStart = 0,
    idle = false
  let from: Point = [0, 0],
    grip = false

  // Only visible pixels accept a grab. Transparent corners stay available for page scrolling.
  const hit = document.createElement('canvas')
  hit.width = hit.height = 128
  const mask = hit.getContext('2d', { willReadFrequently: true })!
  let pixels: Uint8ClampedArray | undefined
  function solid(x: number, y: number) {
    return (
      x >= 0 &&
      x < 1 &&
      y >= 0 &&
      y < 1 &&
      pixels &&
      pixels[(Math.floor(y * 128) * 128 + Math.floor(x * 128)) * 4 + 3] > 40
    )
  }
  function point(e: PointerEvent): Point {
    const rect = wrap.getBoundingClientRect()
    return [(e.clientX - rect.left) / rect.width - leanX, (e.clientY - rect.top) / rect.height - leanY]
  }
  function stop() {
    if (grip) sheet?.release()
    sequence = null
    grip = idle = false
    fly.style.opacity = hand.style.opacity = '0'
    hand.classList.remove('shut')
  }
  function advance(now: number) {
    if (!sequence) return
    const before = sequence[index]?.[3]
    const step = sequence[++index]
    if (!step) {
      stop()
      return
    }
    stepStart = now
    const extras = step[3]
    if (extras?.jolt) sheet?.poke(...extras.jolt)
    if (extras?.hand || extras?.fly) {
      from = before?.hand ?? before?.fly ?? (extras.hand ? [1.3, 0.86] : [1.35, 0.02])
      const prop = extras.hand ? hand : fly
      prop.style.opacity = '1'
      if (extras.grip && !grip) sheet?.takeHold(...from)
      if (!extras.grip && grip) sheet?.release()
      grip = !!extras.grip
      hand.classList.toggle('shut', grip)
    }
  }
  function play(steps: Step[], now: number, auto: boolean) {
    stop()
    sequence = steps
    idle = auto
    index = -1
    advance(now)
  }
  function animateProps(now: number, step: Step) {
    const extras = step[3]
    const to = extras?.hand ?? extras?.fly
    if (!to) return
    const t = Math.min(1, (now - stepStart) / (step[2] * 0.85))
    const ease = t * t * (3 - 2 * t)
    const x = from[0] + (to[0] - from[0]) * ease + (extras?.fly ? Math.sin(now * 0.02) * 0.009 : 0)
    const y = from[1] + (to[1] - from[1]) * ease + (extras?.fly ? Math.cos(now * 0.027) * 0.009 : 0)
    const prop = extras?.hand ? hand : fly
    prop.style.left = x * 100 + '%'
    prop.style.top = y * 100 + '%'
    if (grip) sheet?.pull(x, y)
  }
  function wake() {
    const now = performance.now()
    if (idle) stop()
    if (!awakeAt) {
      awakeAt = now
      blinkAt = now + blinkDelay()
    }
    idleAt = now + idleDelay()
    return now
  }
  function react(face: Face, ms: number) {
    mood = face
    moodUntil = performance.now() + ms
  }
  function move(e: PointerEvent) {
    if (!e.isPrimary) return
    const now = wake()
    if (!visible) return
    ;[u, v] = point(e)
    const dx = last ? e.clientX - last[0] : 0,
      dy = last ? e.clientY - last[1] : 0
    last = [e.clientX, e.clientY]
    const currentZone = solid(u, v) ? zoneAt(u, v) : undefined
    if (zone !== currentZone) {
      zone = currentZone
      zoneSince = now
    }
    wrap.style.cursor = drag ? 'grabbing' : zone ? 'grab' : ''
    if (drag) {
      drag.length = Math.hypot(u - drag.u, v - drag.v)
      sheet?.pull(u, v)
    } else {
      speed += Math.min(250, Math.hypot(dx, dy)) * 0.004
      if (zone) sheet?.poke(u, v, dx * 0.00035, dy * 0.00035, 0.07)
    }
  }
  function press(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return
    const start = wake()
    ;[u, v] = point(e)
    if (!solid(u, v)) return
    stop()
    drag = { id: e.pointerId, start, u, v, length: 0 }
    sheet?.takeHold(u, v)
    wrap.setPointerCapture(e.pointerId)
    wrap.style.cursor = 'grabbing'
    moodUntil = 0
    e.preventDefault()
  }
  function release(e: PointerEvent) {
    if (!drag || e.pointerId !== drag.id) return
    const { start, u: x, v: y, length } = drag
    drag = null
    sheet?.release()
    wrap.style.cursor = zone ? 'grab' : ''
    if (e.pointerType === 'touch') zone = undefined
    if (e.type !== 'pointerup') return
    const now = wake()
    if (length < 0.03) {
      if (now - start > 380) return
      const area = zoneAt(x, y)
      if (area === 'hair') hair = hair === colors.length - 1 ? -1 : hair + 1
      else if (area === 'nose') play(acts.sneeze, now, false)
      else react(tap[area], 1100)
      sheet?.poke(x, y, 0, 0.5, 0.06)
      return
    }
    pulls = pulls.filter((at) => now - at < 14000)
    pulls.push(now)
    const n = pulls.length
    react(
      n >= 8 ? 'cry' : n >= 5 ? 'angry' : length > 0.32 ? 'dizzy' : length > 0.1 ? 'scrunch' : 'deadpan',
      n >= 5 ? 2600 : 700 + Math.min(length, 0.24) * 2800,
    )
  }
  window.addEventListener('pointermove', move, passive)
  window.addEventListener('pointerdown', wake, passive)
  window.addEventListener('keydown', wake, { signal })
  window.addEventListener(
    'pointerleave',
    () => {
      zone = undefined
      last = null
    },
    { signal },
  )
  window.addEventListener(
    'scroll',
    () => {
      scrollingUntil = wake() + 500
      zone = undefined
    },
    passive,
  )
  wrap.addEventListener('pointerdown', press, { signal })
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const)
    wrap.addEventListener(type, release, { signal })
  document.querySelectorAll('.contact-btn').forEach((b) => {
    const love = () => {
      wake()
      react('hearts', Infinity)
    }
    const smile = () => react('grin', 700)
    b.addEventListener('pointerenter', love, { signal })
    b.addEventListener('pointerleave', smile, { signal })
    b.addEventListener('focus', love, { signal })
    b.addEventListener('blur', smile, { signal })
  })
  canvas.addEventListener(
    'webglcontextlost',
    () => {
      sheet?.dispose()
      sheet = null
      canvas.hidden = true
      fallback.style.visibility = 'visible'
      fallback.src = url(current)
    },
    { signal },
  )

  function expression(now: number): Face {
    if (sequence) return sequence[index][0]
    if (drag) return drag.length > 0.24 ? 'scared' : drag.length > 0.1 ? 'ouch' : 'shock'
    if (now < scrollingUntil && hair < 0) return 'down'
    if (now < moodUntil) return mood
    if (shake > 0.55) return shake > 0.92 ? 'sick' : 'wind'
    if (pointer.matches && zone && now - zoneSince > 80 && hover[zone]) return hover[zone]!
    if (hair >= 0) return colors[hair]
    if (!awakeAt) return reduced ? 'rest' : 'closed'
    if (now - awakeAt < 110 && !reduced) return 'half'
    if (!reduced && now >= blinkAt) {
      const t = now - blinkAt
      if (t < 186) return t >= 62 && t < 124 ? 'closed' : 'half'
      blinkAt = now + blinkDelay()
    }
    return gaze(u - 0.5, v - 0.44)
  }
  function frame(now: number) {
    if (signal.aborted || !visible) return
    animation = requestAnimationFrame(frame)
    const dt = Math.min(0.04, Math.max(0, (now - previous) / 1000))
    previous = now
    speed *= Math.exp(-dt * 6)
    shake += ((speed > 1.5 ? 1 : 0) - shake) * (1 - Math.exp(-dt * (speed > 1.5 ? 1.2 : 0.9)))
    if (sequence && now - stepStart >= sequence[index][2]) advance(now)
    if (now > idleAt && !sequence && !reduced && !drag && !document.querySelector('dialog[open]')) {
      wake()
      play(acts[rotation[nextAct++ % rotation.length]], now, true)
    }
    const step = sequence?.[index]
    if (step) animateProps(now, step)
    const face = expression(now)
    if (face !== current && pictures.has(face)) {
      old = now - changed > duration * 0.5 ? current : old
      current = face
      changed = now
      duration = step?.[1] ?? (face === 'half' || face === 'closed' ? 20 : 60)
    }
    if (wrap.dataset.face !== current) {
      wrap.dataset.face = current
      if (!sheet) fallback.src = url(current)
    }
    if (!sheet) return
    const lean = step?.[3]?.lean
    const tx =
      (drag ? Math.tanh((u - drag.u) * 4) * 0.04 : (u - 0.5) * 0.012) +
      (lean?.[0] ?? 0) +
      Math.sin(now * 0.0009) * 0.0015
    const ty =
      (drag ? Math.tanh((v - drag.v) * 4) * 0.04 : (v - 0.44) * 0.008) +
      (lean?.[1] ?? 0) +
      Math.sin(now * 0.0013) * 0.0022
    velocityX += ((tx - leanX) * 70 - velocityX * 8) * dt
    velocityY += ((ty - leanY) * 70 - velocityY * 8) * dt
    leanX += velocityX * dt
    leanY += velocityY * dt
    sheet.draw(
      dt,
      pictures.get(old)!,
      pictures.get(current)!,
      Math.min(1, (now - changed) / duration),
      leanX,
      leanY,
    )
    fallback.style.visibility = 'hidden'
  }

  let ready = false
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    cancelAnimationFrame(animation)
    if (visible && ready) animation = requestAnimationFrame(frame)
    if (!visible) {
      if (sequence) stop()
      last = null
      zone = undefined
      shake = speed = 0
    }
  })
  observer.observe(wrap)
  async function load(name: Face) {
    const image = new Image()
    image.src = url(name)
    try {
      await image.decode()
      if (!signal.aborted) pictures.set(name, image)
    } catch {
      /* Keep the last complete portrait when a file is unavailable. */
    }
  }
  async function prepare() {
    await Promise.all(frames.slice(0, 3).map(load))
    if (signal.aborted) return
    const base = pictures.get('rest') ?? pictures.get('closed')
    if (!base) return
    if (!pictures.has('closed')) old = current = 'rest'
    mask.drawImage(base, 0, 0, 128, 128)
    pixels = mask.getImageData(0, 0, 128, 128).data
    ready = true
    if (visible) animation = requestAnimationFrame(frame)
    let i = 3
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        while (!signal.aborted && i < frames.length) await load(frames[i++])
      }),
    )
  }
  void prepare()
  return () => {
    listeners.abort()
    cancelAnimationFrame(animation)
    observer.disconnect()
    stop()
    sheet?.dispose()
    fallback.style.visibility = 'visible'
    delete wrap.dataset.face
  }
}
