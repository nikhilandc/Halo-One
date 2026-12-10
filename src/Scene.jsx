import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { stage } from './stage'

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function build(body, trim, pad) {
  const g = new THREE.Group()
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.075, 24, 120, Math.PI), trim)
  band.position.y = 0.1
  band.scale.z = 2.4
  g.add(band)
  for (const s of [-1, 1]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.34, 64), body)
    cup.rotation.z = Math.PI / 2
    cup.position.set(s * 1.35, -0.15, 0)
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 48), trim)
    cap.rotation.z = Math.PI / 2
    cap.position.set(s * 1.55, -0.15, 0)
    const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.15, 24, 64), pad)
    cushion.rotation.y = Math.PI / 2
    cushion.position.set(s * 1.1, -0.15, 0)
    g.add(cup, cap, cushion)
  }
  return g
}

export default function Scene({ color, active }) {
  const host = useRef(null)
  const live = useRef({ body: null, active })
  live.current.active = active

  useEffect(() => {
    live.current.body?.color.set(color)
  }, [color])

  useEffect(() => {
    const el = host.current
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    const key = new THREE.DirectionalLight('#ffffff', 1.3)
    key.position.set(3, 4, 5)
    scene.add(key)

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)
    const body = new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.35 })
    const trim = new THREE.MeshStandardMaterial({ color: '#c9ced8', roughness: 0.22, metalness: 1 })
    const pad = new THREE.MeshStandardMaterial({ color: '#1b1e27', roughness: 0.9 })
    live.current.body = body
    const model = build(body, trim, pad)
    scene.add(model)

    const resize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.position.set(0, 0.3, w / h < 0.8 ? 10.5 : 8)
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const tilt = { x: 0, y: 0, tx: 0, ty: 0 }
    const move = (e) => {
      tilt.tx = (e.clientX / window.innerWidth) * 2 - 1
      tilt.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (!reduce) window.addEventListener('pointermove', move)

    const clock = new THREE.Clock()
    let raf
    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!live.current.active || document.hidden) return
      tilt.x += (tilt.tx - tilt.x) * 0.06
      tilt.y += (tilt.ty - tilt.y) * 0.06
      const bob = reduce ? 0 : Math.sin(clock.getElapsedTime() * 1.2) * 0.06
      model.position.set(stage.x, stage.y + bob, 0)
      model.rotation.set(tilt.y * 0.18, 0.55 + stage.turn + tilt.x * 0.35, 0)
      model.scale.setScalar(stage.zoom)
      renderer.render(scene, camera)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', move)
      model.traverse((o) => o.geometry?.dispose())
      ;[body, trim, pad].forEach((m) => m.dispose())
      scene.environment?.dispose()
      pmrem.dispose()
      renderer.dispose()
      el.removeChild(renderer.domElement)
    }
  }, [])

  return <div className="scene" ref={host} aria-hidden="true" />
}
