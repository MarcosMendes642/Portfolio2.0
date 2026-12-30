import { createStandingRig, poseStanding } from './aboutMotion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { enableAvatarMotion, useAvatarMotion } from '../hooks/useAvatarMotion'
import { Vector2 } from 'three'

function StandingAvatar({ reduced, active }: { reduced: boolean; active: boolean }) {
  const { scene } = useGLTF('/models/sobre.glb')
  const rig = useMemo(() => createStandingRig(scene), [scene])
  const canvas = useThree(state => state.gl.domElement)
  const invalidate = useThree(state => state.invalidate)
  const motion = useRef({
    time: 0, greeting: 0,
    target: new Vector2(), gaze: new Vector2(),
  })

  useEffect(() => {
    const state = motion.current
    if (!active) return
    function greet() {
      state.greeting = state.time
      invalidate()
    }
    function follow(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      state.target.set(Math.tanh((x - .5) * 2), Math.tanh((.18 - y) * 2))
      invalidate()
    }
    function reset() { state.target.set(0, 0); invalidate() }
    greet()
    canvas.addEventListener('pointerdown', greet)
    window.addEventListener('pointermove', follow)
    window.addEventListener('blur', reset)
    document.documentElement.addEventListener('pointerleave', reset)
    return () => {
      canvas.removeEventListener('pointerdown', greet)
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('blur', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [canvas, invalidate, active, reduced])

  useFrame((_, delta) => {
    const state = motion.current
    if (active && !reduced) {
      const dt = Math.min(delta, .05)
      state.time += dt
      state.gaze.lerp(state.target, 1 - Math.exp(-6 * dt))
    }
    const gaze = reduced ? state.target : state.gaze
    poseStanding(rig, reduced ? 0 : state.time, gaze.x, gaze.y,
      reduced ? 2 : state.time - state.greeting)
  })

  return <primitive object={rig.model} />
}

export default function AboutModel() {
  const reduced = useAvatarMotion()
  const host = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      setActive(entries[entries.length - 1].intersectionRatio >= .35)
    }, { threshold: .35 })
    observer.observe(host.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={host}>
    <Canvas orthographic frameloop={active && !reduced ? 'always' : 'demand'} dpr={[1, 1.5]}
      camera={{ position: [240, -430, 800], rotation: [0, 0, 0],
        left: -240, right: 240, top: 430, bottom: -430 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
      <hemisphereLight args={['#fff6ed', '#ffdfc8', 1.55]} />
      <directionalLight position={[-400, 550, 650]} intensity={2.1} />
      <directionalLight position={[400, 250, -300]} intensity={2.5} color="#ffd5ae" />
      <Suspense fallback={null}><StandingAvatar reduced={reduced} active={active} /></Suspense>
    </Canvas>
    {reduced && <button type="button" className="motion-enable" onClick={enableAvatarMotion}>Ativar animações</button>}
    </div>
  )
}

