import { enableAvatarMotion, useAvatarMotion } from '../hooks/useAvatarMotion'
import { createRig, poseAvatar } from './avatarMotion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, useTexture } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import { MathUtils, PlaneGeometry, SRGBColorSpace, Vector2 } from 'three'
import type { Group, Mesh, Texture } from 'three'

type Props = { onReady: () => void; onFailure: () => void }

// One square viewport covers the avatar and all four floating badges.
const size = 480 / 0.945
const badges = [
  ['codigo', 58, 58, 127, 0],
  ['react', 436, 69, 117, -30],
  ['github', 51, 205, 127, 0],
  ['node', 457, 215, 122, -33],
] as const

// Keep the original painted highlights. Raise opaque pixels away from the rim.
function relief(texture: Texture, width: number) {
  const image = texture.image as HTMLImageElement
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 65
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(image, 0, 0, 65, 65)
  const pixels = ctx.getImageData(0, 0, 65, 65).data
  const distance = new Float32Array(65 * 65)
  for (let i = 0; i < distance.length; i++) {
    if (pixels[i * 4 + 3] > 128) distance[i] = 12
  }
  for (let pass = 0; pass < 12; pass++) {
    for (let i = 66; i < distance.length - 66; i++) {
      distance[i] = Math.min(distance[i], 1 + Math.min(
        distance[i - 1], distance[i + 1], distance[i - 65], distance[i + 65],
      ))
    }
  }
  const geo = new PlaneGeometry(width, width * image.height / image.width, 64, 64)
  const positions = geo.attributes.position
  for (let i = 0; i < distance.length; i++) {
    positions.setZ(i, 13 * Math.sqrt(distance[i] / 12) + 4 * pixels[i * 4] / 255)
  }
  geo.computeVertexNormals()
  return geo
}

function Badge({ index, cursor, reduced }: { index: number; cursor: Vector2; reduced: boolean }) {
  const [name, x, y, width, angle] = badges[index]
  const texture = useTexture('/models/' + name + '.webp')
  const geometry = useMemo(() => relief(texture, width), [texture, width])
  const ref = useRef<Mesh>(null!)
  useFrame(({ clock }) => {
    const wave = reduced ? 0 : Math.sin(clock.elapsedTime * (1.2 - index * .1) + index * 2)
    const mesh = ref.current
    mesh.position.set(x + cursor.x * 5, -y + wave * 4 + cursor.y * 5, 200)
    mesh.rotation.set(-cursor.y * .12, cursor.x * .14 + wave * .06, MathUtils.degToRad(angle) + wave * .045)
  })
  return (
    <mesh ref={ref} geometry={geometry}>
      <meshBasicMaterial map={texture} map-colorSpace={SRGBColorSpace} transparent alphaTest={0.04} />
    </mesh>
  )
}

function Character({ onReady, reduced }: Pick<Props, 'onReady'> & { reduced: boolean }) {
  const { scene } = useGLTF('/models/marcos.glb')
  const invalidate = useThree(state => state.invalidate)
  const rig = useMemo(() => createRig(scene), [scene])
  const cursor = useMemo(() => new Vector2(), [])
  const target = useMemo(() => new Vector2(), [])
  const root = useRef<Group>(null!)
  const ready = useRef(false)
  const turn = useRef(0)
  const previous = useRef(0)
  const elapsed = useRef(0)

  useEffect(() => {
    function follow(e: PointerEvent) {
      target.set(2 * e.clientX / innerWidth - 1, 1 - 2 * e.clientY / innerHeight)
      if (e.buttons === 1 && e.target instanceof Element && e.target.closest('.webgl')) {
        turn.current = MathUtils.clamp(turn.current + e.movementX * .006, -.65, .65)
      }
      invalidate()
    }
    function release() { turn.current = 0; invalidate() }
    function reset() { target.set(0, 0); release() }
    function resume() {
      if (!document.hidden) invalidate()
    }
    document.addEventListener('visibilitychange', resume)
    window.addEventListener('pageshow', resume)
    window.addEventListener('focus', resume)
    window.addEventListener('pointerup', release)
    window.addEventListener('pointercancel', release)
    window.addEventListener('pointermove', follow)
    document.documentElement.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    return () => {
      document.removeEventListener('visibilitychange', resume)
      window.removeEventListener('pageshow', resume)
      window.removeEventListener('focus', resume)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', release)
      window.removeEventListener('pointermove', follow)
      document.documentElement.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
    }
  }, [target, invalidate])

  useFrame(() => {
    if (!ready.current) {
      ready.current = true
      onReady()
    }
    const now = performance.now()
    const dt = Math.min((now - previous.current) / 1000, .05)
    previous.current = now
    if (!reduced) elapsed.current += dt
    cursor.lerp(target, reduced ? 1 : 1 - Math.exp(-7 * dt))
    const angle = turn.current + cursor.x * .09
    root.current.rotation.y = reduced ? angle : MathUtils.damp(root.current.rotation.y, angle, 8, dt)
    poseAvatar(rig, cursor, reduced ? 0 : elapsed.current)
    root.current.position.y = 5.25 - Math.min(1, window.scrollY / innerHeight) * 2
  })

  return (
    <>
      <group ref={root} position={[240, 5.25, 55]}>
        <group position={[-240, 0, -55]}><primitive object={rig.model} /></group>
      </group>
      <Suspense fallback={null}>
        {badges.map(([name], i) => <Badge key={name} index={i} cursor={cursor} reduced={reduced} />)}
      </Suspense>
    </>
  )
}

export default function Avatar3D({ onReady, onFailure }: Props) {
  const reduced = useAvatarMotion()
  return (
    <div className="webgl">
      <Canvas orthographic frameloop={reduced ? 'demand' : 'always'} dpr={[1, 1.5]}
        role="img" aria-label="Marcos em 3D, sentado com um notebook no colo"
        camera={{ position: [size / 2, -size / 2, 800], near: 1, far: 1200,
          rotation: [0, 0, 0], left: -size / 2, right: size / 2, top: size / 2, bottom: -size / 2 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', onFailure, { once: true })
        }}>
        <hemisphereLight args={['#fff6ed', '#ffdfc8', 1.55]} />
        <directionalLight position={[-400, 550, 650]} intensity={2.1} />
        <directionalLight position={[400, 250, -300]} intensity={2.5} color="#ffd5ae" />
        <Suspense fallback={null}>
          <Character onReady={onReady} reduced={reduced} />
        </Suspense>
      </Canvas>
      {reduced && (
        <button type="button" className="motion-enable" onClick={enableAvatarMotion}>
          Ativar animações
        </button>
      )}
    </div>
  )
}

