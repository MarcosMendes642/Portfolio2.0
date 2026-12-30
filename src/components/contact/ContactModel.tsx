import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import type { Object3D } from 'three'

interface Props {
  active: boolean
  reduced: boolean
  greeting: number
}

function pose(model: Object3D, time: number, sinceWave: number) {
  const hand = model.getObjectByName('Wave')!
  const head = model.getObjectByName('Head')!
  const phase = Math.min(1, sinceWave / 1.8)
  hand.rotation.z = .24 * Math.sin(phase * Math.PI * 5) * Math.sin(phase * Math.PI)
  head.rotation.z = .08 + .025 * Math.sin(time * 1.6)
  head.rotation.y = -.045 * Math.sin(time * 1.15)
  head.rotation.x = .026 * Math.sin(time * 2)
  model.scale.y = 1 + .006 * Math.sin(time * 1.9)
  const blink = Math.max(0, 1 - Math.abs(time % 4.6 - 2.6) / .135)
  for (const side of ['Left', 'Right']) {
    model.getObjectByName(side + 'Eye')!.scale.y = 1 - .96 * blink
    model.getObjectByName(side + 'Pupil')!.position.x =
      (side === 'Left' ? 4 : -6) - 2 * Math.sin(time * 1.15)
  }
}

function Caller({ active, reduced, greeting }: Props) {
  const { scene } = useGLTF('/models/contato.glb')
  const model = useMemo(() => scene.clone(), [scene])
  const invalidate = useThree(state => state.invalidate)
  const clock = useRef({ time: 0, sinceWave: 2 })
  useEffect(() => {
    clock.current.sinceWave = reduced && !greeting ? 2 : 0
    invalidate()
  }, [active, reduced, greeting, invalidate])

  useFrame((_, delta) => {
    const state = clock.current
    if (active) {
      const dt = Math.min(delta, .05)
      if (!reduced) state.time += dt
      state.sinceWave += dt
      if (reduced && state.sinceWave < 1.8) invalidate()
    }
    pose(model, reduced ? 0 : state.time, state.sinceWave)
  })
  return <primitive object={model} />
}

export default function ContactModel(props: Props) {
  return (
    <Canvas orthographic frameloop={props.active && !props.reduced ? 'always' : 'demand'}
      dpr={[1, 1.5]} camera={{ position: [260, -208, 800], rotation: [0, 0, 0],
        left: -270, right: 270, top: 240, bottom: -240 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
      <hemisphereLight args={['#fff6ed', '#ffdfc8', 1.55]} />
      <directionalLight position={[-400, 550, 650]} intensity={2.1} />
      <directionalLight position={[400, 250, -300]} intensity={2.5} color="#ffd5ae" />
      <Suspense fallback={null}><Caller {...props} /></Suspense>
    </Canvas>
  )
}
