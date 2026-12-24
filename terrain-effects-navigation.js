import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

export function addProceduralNature(scene, mobile=false){
 const root=new THREE.Group();root.name='ProceduralNature';
 const grassMat=new THREE.MeshStandardMaterial({color:0x4b8c39,roughness:1,side:THREE.DoubleSide});
 const trunkMat=new THREE.MeshStandardMaterial({color:0x59402a,roughness:1});
 const leafMats=[0x276b38,0x398747,0x4e9850].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:1}));
 const count=mobile?65:150;
 for(let i=0;i<count;i++){const x=(Math.random()-.5)*110,z=(Math.random()-.5)*110;if(Math.abs(x)<9&&Math.abs(z)<16)continue;
  const tree=new THREE.Group();const h=2.8+Math.random()*3.5;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.22,h*.42,6),trunkMat);trunk.position.y=h*.21;tree.add(trunk);
  for(let k=0;k<3;k++){const crown=new THREE.Mesh(new THREE.ConeGeometry(1.15-k*.2,h*.32,7),leafMats[(i+k)%3]);crown.position.y=h*.45+k*h*.17;crown.scale.setScalar(.8+Math.random()*.45);tree.add(crown)}tree.position.set(x,0,z);tree.rotation.y=Math.random()*6.28;tree.scale.setScalar(.75+Math.random()*.6);root.add(tree);
 }
 const grassGeo=new THREE.BufferGeometry(),positions=[];for(let i=0;i<(mobile?650:1800);i++){const x=(Math.random()-.5)*115,z=(Math.random()-.5)*115;if(Math.abs(x)<8&&Math.abs(z)<14)continue;positions.push(x,.04,z,x+.06,.28+Math.random()*.25,z,x-.05,.04,z)}grassGeo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));const grass=new THREE.LineSegments(grassGeo,grassMat);root.add(grass);scene.add(root);return root;
}
export function burstParticles(scene,point,color,count=18){const group=new THREE.Group();for(let i=0;i<count;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.035+Math.random()*.055,5,4),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.95}));m.position.copy(point);m.userData.velocity=new THREE.Vector3((Math.random()-.5)*3,Math.random()*2.8,(Math.random()-.5)*3);m.userData.life=.45+Math.random()*.45;group.add(m)}scene.add(group);return group}
export async function initializeRecastNavigation(){try{return await import('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/navigation/RecastNavigation.js')}catch(e){console.info('Recast Navigation addon unavailable on this CDN build; NPCs keep existing movement fallback.',e);return null}}
