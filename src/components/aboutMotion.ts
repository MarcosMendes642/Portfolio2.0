import type { Object3D } from 'three'

export function createStandingRig(scene: Object3D) {
  const model = scene.clone()
  const part = (name: string) => model.getObjectByName(name)!
  return {
    model, body: part('UpperBody'), head: part('Head'),
    eyes: [part('LeftEye'), part('RightEye')],
    pupils: [part('LeftPupil'), part('RightPupil')],
  }
}

export function poseStanding(rig: ReturnType<typeof createStandingRig>, t: number, x: number, y: number, greeting = 2) {
  const breath = Math.sin(t * 1.85)
  const { body, head, eyes, pupils } = rig
  const nod = Math.sin(Math.PI * Math.min(greeting / 1.15, 1)) ** 2
  const sway = Math.sin(t * 1.3)
  body.scale.y = 1 + .018 * breath
  body.rotation.z = .035 * sway
  body.rotation.y = .11 * x + .075 * sway
  head.rotation.y = .27 * x + .12 * Math.sin(t * 1.55)
  head.rotation.x = -.14 * y + .04 * breath + .24 * nod
  head.rotation.z = -.035 + .07 * Math.sin(t * 1.15) - .09 * nod
  const blink = Math.max(0, 1 - Math.abs(t % 4.1 - 2.3) / .13)
  eyes.forEach((eye, i) => {
    eye.scale.y = 1 - .96 * blink
    pupils[i].position.x = (i ? -5 : 5) + 3 * x
    pupils[i].position.y = -1 + 2 * y
  })
}
