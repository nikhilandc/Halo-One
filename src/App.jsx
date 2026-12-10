import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Home from './Home.jsx'
import Specs from './Specs.jsx'
import { colorways } from './stage'

const Scene = lazy(() => import('./Scene.jsx'))

const readRoute = () => (window.location.hash === '#/specs' ? 'specs' : 'home')

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const [color, setColor] = useState(colorways[0])
  const reduce = useReducedMotion()

  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const wipe = {
    initial: { clipPath: 'inset(0 0 100% 0)' },
    animate: { clipPath: 'inset(0 0 0% 0)' },
    exit: { clipPath: 'inset(100% 0 0 0)' },
    transition: { duration: reduce ? 0 : 0.6, ease: [0.76, 0, 0.24, 1] }
  }

  return (
    <>
      <header className="nav">
        <a href="#/" className="brand">Nimbus</a>
        <nav aria-label="Primary">
          <a href="#/" aria-current={route === 'home' ? 'page' : undefined}>Overview</a>
          <a href="#/specs" aria-current={route === 'specs' ? 'page' : undefined}>Specs</a>
          <a href="#buy" className="pill">Preorder</a>
        </nav>
      </header>

      <div className={`stage ${route === 'home' ? 'on' : ''}`}>
        <Suspense fallback={null}>
          <Scene color={color.hex} active={route === 'home'} />
        </Suspense>
      </div>

      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.main key={route} {...wipe}>
          {route === 'home' ? <Home color={color} setColor={setColor} reduce={reduce} /> : <Specs reduce={reduce} />}
        </motion.main>
      </AnimatePresence>
    </>
  )
}
