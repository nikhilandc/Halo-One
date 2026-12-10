import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { stage, colorways } from './stage'

gsap.registerPlugin(ScrollTrigger)

const features = [
  ['Adaptive noise control', 'Eight microphones sample the room 48,000 times a second and cancel whatever does not belong.'],
  ['Sixty hours a charge', 'Listen through the whole work week. Five minutes on a cable buys another three hours.'],
  ['Sound that stays put', 'Head tracking pins voices in place, so a call does not follow you when you turn around.']
]

export default function Home({ color, setColor, reduce }) {
  const root = useRef(null)

  useEffect(() => {
    const wide = window.innerWidth > 860
    const dx = wide ? 1.2 : 0
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set(stage, { x: dx, y: wide ? 0 : 1.1, turn: 0, zoom: 1 })
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1 } })
        .to(stage, { x: -dx, turn: Math.PI * 1.2, ease: 'none' })
        .to(stage, { x: dx, turn: Math.PI * 2.4, ease: 'none' })
        .to(stage, { x: 0, y: 0, turn: Math.PI * 4, zoom: 1.2, ease: 'none' })

      gsap.utils.toArray('[data-rise]').forEach((el) =>
        gsap.from(el, { opacity: 0, y: 32, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
      )
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(stage, { x: dx, y: wide ? 0 : 1.1, turn: 0, zoom: 1 })
    })

    return () => mm.revert()
  }, [])

  const line = (i) => ({
    initial: { y: '110%' },
    animate: { y: 0 },
    transition: { duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.5 + i * 0.12, ease: [0.22, 1, 0.36, 1] }
  })

  return (
    <div ref={root}>
      <section className="panel left">
        <div className="copy">
          <h1>
            <span className="mask"><motion.span {...line(0)}>Quiet,</motion.span></span>
            <span className="mask"><motion.span {...line(1)}>finally.</motion.span></span>
          </h1>
          <p className="lede">Halo One listens to your surroundings and takes the noise out of them, for sixty hours at a time.</p>
          <div className="row">
            <a className="btn" href="#buy">Preorder for $349</a>
            <a className="btn ghost" href="#/specs">See the specs</a>
          </div>
        </div>
      </section>

      <section className="panel right">
        <div className="copy">
          <h2 data-rise>Built around what you hear</h2>
          <ul className="list">
            {features.map(([title, text]) => (
              <li key={title} data-rise>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel left">
        <div className="copy">
          <h2 data-rise>Pick a finish</h2>
          <div className="swatches" role="radiogroup" aria-label="Finish" data-rise>
            {colorways.map((c) => (
              <button
                key={c.name}
                role="radio"
                aria-checked={color.name === c.name}
                aria-label={c.name}
                onClick={() => setColor(c)}
                style={{ '--c': c.hex }}
              >
                {color.name === c.name && <motion.i layoutId="ring" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              </button>
            ))}
          </div>
          <p className="lede" data-rise><strong>{color.name}.</strong> {color.note}</p>
        </div>
      </section>

      <section className="panel mid" id="buy">
        <div className="copy center">
          <h2 data-rise>Try them for thirty days</h2>
          <p className="lede" data-rise>Free shipping, free returns, and a two year warranty on every pair.</p>
          <a className="btn" href="#buy" data-rise>Preorder for $349</a>
        </div>
      </section>

      <footer className="foot">Nimbus Audio is a fictional brand made for a portfolio project.</footer>
    </div>
  )
}
