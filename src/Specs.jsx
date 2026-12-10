import { motion } from 'framer-motion'

const rows = [
  ['Drivers', '40 mm beryllium dome'],
  ['Frequency response', '4 Hz to 40 kHz'],
  ['Noise control', '8 microphones, adaptive hybrid'],
  ['Battery', 'Up to 60 hours, 3 hours from a 5 minute charge'],
  ['Connectivity', 'Bluetooth 5.4, multipoint, USB-C audio'],
  ['Weight', '262 g'],
  ['In the box', 'Hard case, USB-C cable, 3.5 mm cable']
]

export default function Specs({ reduce }) {
  return (
    <section className="specs">
      <h1>Specs</h1>
      <dl>
        {rows.map(([k, v], i) => (
          <motion.div
            key={k}
            initial={reduce ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduce ? 0 : 0.6 + i * 0.06, duration: 0.5 }}
          >
            <dt>{k}</dt>
            <dd>{v}</dd>
          </motion.div>
        ))}
      </dl>
      <a className="btn ghost" href="#/">Back to overview</a>
    </section>
  )
}
