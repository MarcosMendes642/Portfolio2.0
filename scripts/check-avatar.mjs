import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFile} from 'node:fs/promises'
import sharp from 'sharp'
import {Vector3,Matrix3} from 'three'
import {Vector2} from 'three'
import assert from 'node:assert/strict'
import {createRig, poseAvatar} from '../src/components/avatarMotion.ts'
const data=await readFile('public/models/marcos.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld()
const rig = createRig(scene)
poseAvatar(rig, new Vector2(-1, 0), 0)
assert.ok(rig.head.rotation.y < 0)
const left = rig.pupils[0].position.x
poseAvatar(rig, new Vector2(1, 0), 0)
assert.ok(rig.head.rotation.y > 0 && rig.pupils[0].position.x > left)
poseAvatar(rig, new Vector2(), 3.4)
assert.ok(rig.eyes.every(eye => eye.scale.y < .1))
poseAvatar(rig, new Vector2(), 4)
assert.ok(rig.eyes.every(eye => eye.scale.y === 1))
assert.notEqual(rig.torso.scale.y, 1)
for(const name of ['Torso','Head','LeftEye','RightEye','LeftPupil','RightPupil','RightHand','LeftHand']) {
  if(!scene.getObjectByName(name)) throw new Error('Missing part: '+name)
}
const w=960,h=1050
const depth=new Float32Array(w*h).fill(-Infinity)
const buf=Buffer.alloc(w*h*3,212)
const light=new Vector3(-.5,.8,1).normalize()
scene.traverse(m=>{
 if(!m.isMesh)return
 const {position,normal}=m.geometry.attributes
 const idx=m.geometry.index?.array ?? Array.from({length:position.count},(_,i)=>i)
 const mat=new Matrix3().getNormalMatrix(m.matrixWorld)
 const vertices=Array.from({length:position.count},(_,i)=>{
 const v=new Vector3().fromBufferAttribute(position,i).applyMatrix4(m.matrixWorld)
 const n=new Vector3().fromBufferAttribute(normal,i).applyNormalMatrix(mat)
 return {x:v.x*2,y:-v.y*2,z:v.z,l:.55+.55*Math.max(0,n.dot(light))}
 })
 const color=m.material.color.clone().convertLinearToSRGB().toArray()
 for(let i=0;i<idx.length;i+=3){
 const [a,b,c]=[0,1,2].map(j=>vertices[idx[i+j]])
 const det=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y)
 if(!det)continue
 for(let y=Math.ceil(Math.min(a.y,b.y,c.y));y<=Math.max(a.y,b.y,c.y);y++)
 for(let x=Math.ceil(Math.min(a.x,b.x,c.x));x<=Math.max(a.x,b.x,c.x);x++){
 const u=((b.y-c.y)*(x-c.x)+(c.x-b.x)*(y-c.y))/det
 const v=((c.y-a.y)*(x-c.x)+(a.x-c.x)*(y-c.y))/det
 const t=1-u-v
 if(Math.min(u,v,t)<0)continue
 const j=y*w+x,z=u*a.z+v*b.z+t*c.z
 if(z<=depth[j])continue
 depth[j]=z
 for(let k=0;k<3;k++)buf[j*3+k]=Math.min(255,color[k]*255*(a.l*u+b.l*v+c.l*t))
 }
 }
})
await sharp(buf,{raw:{width:w,height:h,channels:3}}).resize(480).png().toFile('model-preview.png')
