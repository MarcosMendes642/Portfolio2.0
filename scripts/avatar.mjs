import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'

// Coordinates follow the 480px wide reference. Z points toward the visitor.
const point = (x,y,z) => new T.Vector3(x,-y,z)
const avatar = new T.Group()
avatar.name = 'Marcos'
const skin = 0xe79060, hair = 0x331f1d, shirt = 0x241f23, pants = 0x30292c
const white = 0xffede1, ink = 0x251715
const materials = new Map()
const sphere = new T.SphereGeometry(1,24,16)
function mesh(parent, geo, color, x=0,y=0,z=0) {
  if (!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,roughness:.78}))
  const obj = new T.Mesh(geo,materials.get(color))
  obj.position.copy(point(x,y,z))
  parent.add(obj)
  return obj
}
function oval(parent,c,x,y,z,w,h,d,angle=0,geo=sphere) {
  const obj=mesh(parent,geo,c,x,y,z)
  obj.scale.set(w,h,d)
  obj.rotation.z=angle
  return obj
}
function box(parent,c,x,y,z,w,h,d,r) {
  return mesh(parent,new RoundedBoxGeometry(w,h,d,3,r),c,x,y,z)
}
function line(parent,c,r,points,caps=true) {
  const path=new T.CatmullRomCurve3(points.map(p=>point(...p)))
  mesh(parent,new T.TubeGeometry(path,Math.max(10,points.length*4),r,10),c)
  if(caps) for(const p of [points[0],points.at(-1)]) oval(parent,c,...p,r,r,r)
}
function group(parent,name) {
  const g=new T.Group()
  parent.add(g)
  g.name=name
  return g
}
function pivot(g,x,y,z) {
  g.position.copy(point(x,y,z))
  for(const obj of g.children) obj.position.sub(g.position)
}
function softCube(power) {
  const geo=new T.SphereGeometry(1,48,32)
  const p=geo.attributes.position
  for(let i=0;i<p.array.length;i++) p.array[i]=Math.sign(p.array[i])*Math.abs(p.array[i])**power
  geo.computeVertexNormals()
  return geo
}
const soft=softCube(.74)
const torso=group(avatar,'Torso')
oval(torso,shirt,250,334,-14,90,103,65,0,soft)
oval(torso,0x191619,257,248,0,36,17,38)
oval(torso,skin,257,230,0,23,32,24,0,soft)
for(const s of [-1,1]) {
  const x=254+s*73
  oval(torso,shirt,x,304,-4,29,55,36,s*.39,soft)
  oval(torso,0x191619,x+s*13,333,0,30,10,36,s*.39)
  oval(torso,skin,x+s*14,352,1,21,30,22,s*.27)
  oval(torso,skin,x-10*s,365,34,43,17,22)
  const hand=group(torso,s>0?'RightHand':'LeftHand')
  oval(hand,skin,x-s*40,362,63,26,19,22)
  for(let i=0;i<4;i++) {
    const u=x-s*(32+i*9)
    line(hand,skin,5,[[u,361,74],[u-6*s,362+i*2,85],[u-12*s,373,88]])
  }
  pivot(hand,x,361,42)
}
const head=group(torso,'Head')
oval(head,skin,252,140,0,72,88,69,0,soft)
oval(head,hair,248,97,-29,85,73,65)
for(const s of [-1,1]) {
  const x=252+82*s
  oval(head,skin,x,171,-2,23,26,15)
  oval(head,0xc26b49,x+s*3,170,10,12,15,5)
  oval(head,skin,x-s*4,177,14,8,10,4)
  oval(head,white,x-s*5,189,16,4.5,4.5,4.5)
  for(let i=0;i<5;i++) oval(head,hair,252+s*(75-i*2),80+i*14,2,12-i,23,21,-s*.08)
}
for(let row=0;row<3;row++) {
  for(let i=0;i<8-row;i++){
    const t=(i/(7-row)-.5)*2
    oval(head,i%2?hair:0x3b2521,247+t*(73-row*10),51+39*t*t-row*10,
      39-row*28,18,21,19,-t*.62+Math.sin(i*4)*.25)
  }
}
const lidGeo=new T.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI*.46)
for(const s of [-1,1]) {
  const x=248+s*34
  const eye=group(head,s>0?'RightEye':'LeftEye')
  oval(eye,white,x,139,60,20,21,12)
  const pupil=oval(eye,ink,x-s*6,140,70,9.8,11,3)
  pupil.name=s>0?'RightPupil':'LeftPupil'
  oval(eye,skin,x,139,60,21,22,19,0,lidGeo)
  pivot(eye,x,139,60)
  line(head,hair,7,[[x-s*13,101,65],[x,100,62],[x+s*12,104,56],[x+s*17,109,53]])
}
oval(head,0xe5794b,249,154,73,13,12,11)
line(head,0x662c20,1.65,[[239,181,67],[252,182,68],[265,180,69],[274,174,69]])
pivot(head,252,211,0)
head.rotation.z=.077
pivot(torso,250,389,-12)

// Crossed legs and layered sneakers
for(const s of [-1,1]){
  const knee=232+s*128
  oval(avatar,pants,knee,412,44,47,62,55,-s*.5,soft)
  const shoe=group(avatar,'Shoe'+(s+1))
  const foot=232-s*80, z=s>0?118:80
  oval(shoe,white,foot,470,z,64,36,40,0,soft)
  oval(shoe,0xe8d5c9,foot-s*28,470,z,23,37,41,0,soft)
  oval(shoe,white,foot-s*32,470,z+4,18,32,40,0,soft)
  for(let i=0;i<4;i++) {
    const x=foot+s*(10+i*10)
    line(shoe,0xfff7ec,3,[[x,446,z+32],[x+s*4,462,z+41],[x,487,z+38]])
  }
  pivot(shoe,foot,470,z)
  shoe.rotation.z=s*.14
  const shin=group(avatar,'Shin'+(s+1))
  oval(shin,pants,232+s*65,427,z,113,41,46,s*.48,soft)
  oval(shin,0x261f22,232-s*15,468,z,12,41,46,s*.48,soft)
}
box(avatar,0x463b3e,214,386,94,218,10,89,5)
const laptop=group(avatar,'Notebook')
box(laptop,0x534348,181,336,162,169,118,13,6)
box(laptop,0x483a3e,181,336,168,165,114,4,2)
for(const s of [-1,1]) line(laptop,white,3.4,[[181+s*14,326,173],[181+s*25,335,173],[181+s*14,344,173]])
line(laptop,white,3.4,[[177,351,173],[185,319,173]])
pivot(laptop,181,336,162)
laptop.rotation.y=-.18
laptop.rotation.x=.18
laptop.rotation.z=.02
for(const m of laptop.children) {
  m.position.x-=m.position.y*.22
  m.geometry=m.geometry.clone()
  m.geometry.applyMatrix4(new T.Matrix4().makeShear(0,0,-.22,0,0,0))
}

// GLTFExporter uses only this browser API when writing untextured binary scenes.
globalThis.FileReader=class {
  async readAsArrayBuffer(blob) {
    this.result=await blob.arrayBuffer()
    this.onloadend()
  }
}
// Standing portrait for the About section, sharing the Hero's face and materials.
const standing = new T.Group()
standing.name = 'MarcosStanding'
const upper=group(standing,'UpperBody')
const portrait=head.clone()
portrait.scale.setScalar(1.09)
portrait.position.copy(point(240,233,5))
portrait.rotation.z=-.035
upper.add(portrait)
oval(upper,skin,240,258,0,25,34,25,0,soft)
// One continuous shirt silhouette, rounded shoulders and a soft hem.
const profile=[[0,486],[77,486],[93,483],[98,476],[98,457],[95,421],
  [96,372],[97,335],[92,304],[80,285],[60,274],[33,268],[0,268]]
const contour=new T.SplineCurve(profile.map(([r,y])=>new T.Vector2(r,-y)))
const fabric=new T.LatheGeometry(contour.getPoints(60),48)
mesh(upper,fabric,shirt,240,0,0).scale.z=.64
oval(upper,0x191619,240,272,0,37,13,42)
oval(upper,skin,240,266,4,26,11,34)
// Contact portrait uses the same head and shirt before adding the crossed arms.
if (!process.argv.includes('--about-only')) {
  const contact=upper.clone()
  contact.name='Contact'
  const face=contact.getObjectByName('Head')
  face.rotation.z=.08
  for (const s of [-1,1]) {
    oval(contact,shirt,240+s*96,321,0,34,59,40,s*.77,soft)
    oval(contact,0x191619,240+s*124,348,3,35,10,43,s*.77)
  }
  line(contact,skin,23,[[117,350,0],[94,365,27],[91,327,53],[120,227,64]])
  const phone=group(contact,'Phone')
  box(phone,0x352a2d,135,184,48,52,110,15,7)
  box(phone,0xff751c,135,184,54,49,107,10,5)
  box(phone,0x522a24,124,151,61,20,32,7,3)
  for(const y of [144,158]) oval(phone,0x18161d,124,y,65,6,6,3)
  oval(phone,white,141,148,60,3,3,2)
  pivot(phone,135,184,48)
  phone.rotation.z=-.15
  oval(contact,skin,115,212,66,23,31,17,-.24)
  for(let i=0;i<4;i++) oval(contact,skin,125-i*2,183+i*12,78,22-i,7,8,.12)
  line(contact,skin,23,[[363,350,0],[399,366,20],[411,328,40],[414,254,55]])
  const wave=group(contact,'Wave')
  oval(wave,skin,414,224,55,32,40,18,.04,soft)
  for(const [x,y,angle] of [[389,179,.21],[405,166,.09],[424,169,-.05],[442,183,-.23]]) {
    oval(wave,skin,x,y,55,9,31,10,angle,soft)
  }
  oval(wave,skin,379,224,64,12,28,13,.72)
  pivot(wave,414,256,55)
  const data=await new GLTFExporter().parseAsync(contact,{binary:true,trs:true})
  await writeFile(new URL('../public/models/contato.glb',import.meta.url),new Uint8Array(data))
  if (process.argv.includes('--contact-only')) process.exit(0)
}
oval(standing,pants,240,487,0,94,45,50,0,soft)
for (const s of [-1,1]) {
  const x=240+s*51
  const leg=softCube(.52)
  const vertices=leg.attributes.position
  for(let i=0;i<vertices.count;i++) {
    const y=vertices.getY(i)
    const taper=1+.16*y
    vertices.setX(i,vertices.getX(i)*taper)
    vertices.setZ(i,vertices.getZ(i)*taper)
  }
  leg.computeVertexNormals()
  oval(standing,pants,x,635,0,44,168,46,s*.045,leg)
  oval(standing,0x211d20,x+s*8,784,0,36,18,37,0,soft)
  const foot=x+s*13
  oval(standing,white,foot,810,10,49,35,63,0,soft)
  oval(standing,0xe6cebb,foot,834,10,50,9,64,0,soft)
  for(let i=0;i<3;i++) {
    line(standing,0xfff8f1,3,[[foot-17,788+i*8,66+i*4],[foot,786+i*8,70+i*4],[foot+17,788+i*8,66+i*4]])
  }
  const arm=240+s*86
  oval(upper,shirt,arm,336,0,33,59,40,s*.38,soft)
  oval(upper,0x191619,arm+s*16,374,3,34,10,43,s*.38)
  oval(upper,skin,arm+s*14,398,9,22,37,23,-s*.17)
  const z=s>0?101:62
  line(upper,skin,21,[[arm+s*16,388,26],[arm+s*5,424,54],[240+s*49,426,z],[240-s*46,388,z]])
  oval(upper,skin,240-s*65,382,z,30,20,16,-s*.33)
  for(let i=0;i<3;i++) {
    oval(upper,skin,240-s*75,371+8*i,z+10,19,5,6,-s*.33)
  }
}
pivot(upper,240,475,0)
const standingBytes=await new GLTFExporter().parseAsync(standing,{binary:true,trs:true})
await writeFile(new URL('../public/models/sobre.glb',import.meta.url),new Uint8Array(standingBytes))
if (process.argv.includes('--about-only')) process.exit(0)

avatar.traverse(obj => obj.geometry?.normalizeNormals())
const bytes=await new GLTFExporter().parseAsync(avatar,{binary:true,trs:true})
await writeFile(new URL('../public/models/marcos.glb',import.meta.url),new Uint8Array(bytes))
for (const name of ['codigo','react','github','node']) {
  await sharp('public/images/'+name+'.png').resize(320).webp({quality:90}).toFile('public/models/'+name+'.webp')
}




