import type { Object3D, Vector2 } from 'three'

export function createRig(scene: Object3D) {
  const model = scene.clone()
  const part = (name: string) => model.getObjectByName(name)!
  return {
    model, head: part('Head'), torso: part('Torso'),
    eyes: [part('LeftEye'), part('RightEye')],
    pupils: [part('LeftPupil'), part('RightPupil')],
    hands: [part('LeftHand'), part('RightHand')],
  }
}

export function poseAvatar(rig: ReturnType<typeof createRig>, cursor: Vector2, t: number) {
  const { head, torso, eyes, pupils, hands } = rig
  const breath = Math.sin(t * 1.65)
  torso.scale.y = 1 + breath * .006
  head.rotation.y = cursor.x * .16
  head.rotation.x = -cursor.y * .08 + .017 * breath
  const blink = Math.max(0, 1 - Math.abs((t % 4.6) - 3.4) / .12)
  eyes.forEach((eye, i) => {
    eye.scale.y = 1 - .96 * blink
    pupils[i].position.x = (i ? -5 : 5) + cursor.x * 3
    pupils[i].position.y = -1 + cursor.y * 2
    hands[i].rotation.z = .08 * Math.sin(13 * t + i * Math.PI) * Math.max(0, Math.sin(t * 1.4))
  })
}
