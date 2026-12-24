// Bluunbi Mainland: procedural connected open-world region set. Geometry is grouped
// under the destination root so the map can be removed cleanly when leaving.
export function buildMainlandWorld(THREE,root){
 const mat=(color,rough=.85,metal=0,emissive=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal,emissive,emissiveIntensity:1});
 const grass=mat(0x477b45),road=mat(0x343b42,.94),sidewalk=mat(0x8b9695),concrete=mat(0x7c8587),brick=mat(0x8d6251),blue=mat(0x426b8a),glass=mat(0x193e54,.2,.5,0x09263c),roof=mat(0x303a43),tree=mat(0x2d6335),trunk=mat(0x59412c),water=mat(0x176d91,.22,.3,0x073f62),sand=mat(0xb6a27a),military=mat(0x58664c),gold=mat(0xd9b04b,.35,.6,0x60420a),glow=mat(0x62edff,.2,.45,0x087b9a);
 const add=(geo,m,x,y,z,cast=true)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;root.add(o);return o};
 const box=(w,h,d,m,x,y,z)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z);
 const ground=box(420,.8,420,grass,0,-.55,0);ground.receiveShadow=true;
 // Grid of avenues and cross streets, with sidewalks and lane markings.
 for(let k=-180;k<=180;k+=45){box(12,.08,420,road,k,.02,0);box(420,.08,12,road,0,.02,k);box(.45,.025,420,gold,k,.075,0);box(420,.025,.45,gold,0,.075,k);}
 // Central city blocks: varied towers, storefronts, rooftop structures and window bands.
 for(let bx=-150;bx<=150;bx+=30)for(let bz=-150;bz<=150;bz+=30){if(Math.abs(bx)<40&&Math.abs(bz)<40)continue;const height=10+((Math.abs(bx*7+bz*3)%5)*5);const w=15+(Math.abs(bx+bz)%8),d=14+(Math.abs(bx-bz)%7);const m=(Math.abs(bx*bz)%3===0)?blue:brick;box(w,height,d,m,bx,height/2,bz);box(w+.5,.45,d+.5,roof,bx,height+.22,bz);for(let y=3;y<height-1;y+=3){box(w-.8,.22,.18,glass,bx,y,bz-d/2-.08);box(w-.8,.22,.18,glass,bx,y,bz+d/2+.08);box(.18,.22,d-.8,glass,bx-w/2-.08,y,bz);box(.18,.22,d-.8,glass,bx+w/2+.08,y,bz);}box(2,1.2,2,roof,bx+2,height+1,bz-2);}
 // Main shopping strip and walk-in shop interiors with open fronts.
 for(let i=0;i<8;i++){const x=-18+i*5;box(4.2,4.4,8,brick,x,2.2,48);box(3.5,2.3,.16,glass,x,2.4,43.9);box(3.2,.25,.25,gold,x,4.25,43.8);box(3.2,.15,1.3,roof,x,4.5,43.4);}
 // Parks, forest belt, trees, trails and rolling mountain silhouettes at the edge.
 box(65,.2,65,mat(0x376b3b),-115,.05,95);for(let i=0;i<90;i++){const x=-175+(i*37%115),z=42+(i*19%110);add(new THREE.CylinderGeometry(.65,.9,5,7),trunk,x,2.5,z);add(new THREE.ConeGeometry(4.1,9,7),tree,x,8,z);add(new THREE.ConeGeometry(3.2,7,7),tree,x,12,z);}
 for(let i=0;i<22;i++){const x=-205+i*19,z=-205;add(new THREE.ConeGeometry(18+(i%4)*4,35+(i%5)*7,7),mat(0x526a67),x,17.5,z);add(new THREE.ConeGeometry(14,27,7),mat(0x74877d),x,13.5,z+13);}
 // Abandoned military compound with watchtowers, hangars, perimeter and boss bunker.
 box(82,.2,64,military,112,.08,-112);for(const x of [74,150])for(const z of [-143,-81]){box(3,14,3,roof,x,7,z);box(7,1,7,military,x,14.5,z);}box(24,13,25,roof,112,6.5,-113);box(20,3,1,glass,112,7,-125.7);box(8,3,8,military,130,1.5,-92);box(8,3,8,military,94,1.5,-92);box(3,9,3,roof,112,4.5,-145);
 // Harbor basin, docks, moored cruise liner and submarine access.
 box(100,.2,70,water,145,.05,110);box(105,1.2,12,concrete,145,.4,72);box(105,1.2,12,concrete,145,.4,148);box(12,1.2,70,concrete,92,.4,110);box(12,1.2,70,concrete,198,.4,110);
 box(22,5,65,mat(0xe5e2d7),145,3.1,110);box(20,4,44,mat(0xf1f4f5),145,7.4,110);box(18,3,26,mat(0xd7e5eb),145,10.9,110);box(14,1,22,roof,145,12.9,110);for(let z=86;z<137;z+=7)box(1.2,1,.18,glass,135,8,z);box(14,3,18,mat(0x202b35),108,2,112);add(new THREE.SphereGeometry(5,16,10),mat(0x283d4c),108,3,112).scale.set(1,.55,2.2);
 // Subway entrances and an underground corridor represented as an accessible tunnel ramp.
 box(18,1,18,concrete,15,.2,155);box(14,1,12,roof,15,1,155);box(10,4,1,glass,15,2.5,149);box(9,1,8,road,15,-1.2,165);for(let z=164;z<204;z+=8){box(12,.25,1,steelSafe(),15,-2,z);box(.25,5,1,concrete,9,-1.5,z);box(.25,5,1,concrete,21,-1.5,z);}function steelSafe(){return mat(0x697b85,.5,.5)}
 // Airship boarding pad and a dramatic moored skyship silhouette above the mainland.
 box(38,.6,38,concrete,-120,.3,-95);for(let x of [-132,-108])for(let z of [-107,-83])box(2,12,2,roof,x,6,z);const hull=add(new THREE.SphereGeometry(1,20,12),mat(0x536b7b,.38,.7),-120,30,-95);hull.scale.set(22,5,9);box(10,7,12,blue,-120,35,-95);for(let x=-135;x<=-105;x+=10)box(1,5,1,gold,x,35,-95);
 // Safe-zone plaza, supply kiosks, quest boards and a boss-territory beacon.
 box(36,.35,36,concrete,0,.12,0);for(let x of [-12,12])for(let z of [-12,12])box(1,8,1,glow,x,4,z);box(12,4,3,blue,0,2,14);box(8,2,1,gold,0,5,12);box(6,5,6,military,-62,2.5,-62);box(4,1,4,gold,-62,5.5,-62);
 // Region marker beacons create recognizable travel landmarks and future expansion anchors.
 const beacon=(x,z,color)=>{const b=add(new THREE.CylinderGeometry(.3,.6,10,10),mat(color,.3,.5,color),x,5,z);add(new THREE.TorusGeometry(2,.12,8,24),mat(color,.25,.4,color),x,9,z).rotation.x=Math.PI/2;return b};beacon(0,0,0x57eaff);beacon(112,-112,0xffb65a);beacon(145,110,0x5cddff);beacon(-120,-95,0xc3f5ff);
 // Return/home gate near the spawn plaza.
 const returnPad=add(new THREE.CylinderGeometry(2.2,2.5,.3,32),glow,0,.08,25);returnPad.userData.mainlandReturn=true;
 // Named POI tags are rendered as world-space signs.
 const sign=(label,x,y,z,color='#a8f5ff')=>{const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#071522';ctx.fillRect(0,0,512,128);ctx.strokeStyle=color;ctx.lineWidth=5;ctx.strokeRect(4,4,504,120);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='bold 32px Arial';ctx.fillText(label,256,78);const s=add(new THREE.PlaneGeometry(18,4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,side:THREE.DoubleSide}),x,y,z,false);s.rotation.y=Math.PI;};sign('DOWNTOWN · SAFE DISTRICT',0,18,0);sign('FORT BLUUNBI · BOSS ZONE',112,23,-112,'#ffc36b');sign('HARBOR · SHIP & SUB',145,18,72);sign('FOREST TRAILS',-130,20,70);sign('AIRSHIP DOCK',-120,47,-95);
 root.userData={mainland:true,expandableRegions:['north-downtown','pine-forest','fort-bluunbi','harbor','subway-underground','airship-dock'],mapScale:'420x420 world units',poiCount:5};
}