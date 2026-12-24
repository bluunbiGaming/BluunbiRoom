export function buildBossTestingWorld(THREE, root, scene, enemies) {
  scene.background = new THREE.Color(0x101b2b);
  scene.fog = new THREE.Fog(0x101b2b, 125, 245);
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x263747, roughness: .82 });
  const gridMat = new THREE.MeshStandardMaterial({ color: 0x49c8e8, emissive: 0x126a80, emissiveIntensity: .45, metalness: .45, roughness: .35 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(230, 120), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, -.02, -15); floor.receiveShadow = true; root.add(floor);
  for (let x = -110; x <= 110; x += 4) { const line = new THREE.Mesh(new THREE.BoxGeometry(.025, .015, 120), gridMat); line.position.set(x, .01, -15); root.add(line); }
  for (let z = -75; z <= 45; z += 4) { const line = new THREE.Mesh(new THREE.BoxGeometry(230, .015, .025), gridMat); line.position.set(0, .01, z); root.add(line); }
  const factions = [
    { boss: 'Blood Crew Boss', color: 0x8d1730, minions: ['Red Caps','Street Runners','Block Guards','Heavy Crew','Lookouts'] },
    { boss: 'Crip Crew Boss', color: 0x164fbd, minions: ['Blue Caps','Corner Runners','Block Guards','Heavy Crew','Lookouts'] },
    { boss: 'Business Tycoon', color: 0x4d555d, minions: ['Assistants','Security','Accountants','Executives','Couriers'] },
    { boss: 'Angry Witch', color: 0x6c2b92, minions: ['Coven Scouts','Hex Casters','Potion Keepers','Broom Riders','Shadow Cats'] },
    { boss: 'Huge Dragon', color: 0xb74622, minions: ['Wyrmlings','Fire Drakes','Wing Guards','Scale Brutes','Claw Stalkers'] },
    { boss: 'Werewolf', color: 0x51402b, minions: ['Wolf Scouts','Moon Howlers','Pack Guards','Feral Runners','Alpha Cubs'] },
    { boss: 'Studio Engineer Boss', color: 0x263a52, minions: ['Sound Techs','Stage Hands','Mix Engineers','Road Crew','Studio Security'] },
    { boss: 'Chef Cook', color: 0x9b7445, minions: ['Line Cooks','Dishwashers','Sous Chefs','Waiters','Pantry Guards'] },
    { boss: 'Giant Roach', color: 0x4c7428, minions: ['Nymph Roaches','Winged Bugs','Shell Tanks','Swarmers','Larva Brutes'] },
    { boss: 'Giant Alien', color: 0x398b9b, minions: ['Gray Scouts','Probe Drones','Tentacle Guards','Void Brutes','Alien Slimes'] }
  ];
  function sign(text, x, color) {
    const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 96;
    const ctx = canvas.getContext('2d'); ctx.fillStyle = '#09131e'; ctx.fillRect(0, 0, 512, 96);
    ctx.strokeStyle = '#' + color.toString(16).padStart(6, '0'); ctx.lineWidth = 6; ctx.strokeRect(4, 4, 504, 88);
    ctx.fillStyle = '#effaff'; ctx.font = 'bold 30px Arial'; ctx.textAlign = 'center'; ctx.fillText(text.toUpperCase(), 256, 60);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, side: THREE.DoubleSide }));
    mesh.position.set(x, 3.4, -4); root.add(mesh);
  }
  function character(x, z, color, faction, minion, index, minionName = '') {
    const g = new THREE.Group(); g.position.set(x, 0, z); if (!minion) g.scale.setScalar(10);
    g.userData = { hp: 999999, big: !minion, world: 'bosses_testing', testingFrozen: true, faction, minionType: minion ? minionName : null, leader: !minion };
    const armor = new THREE.MeshStandardMaterial({ color, roughness: .82, metalness: faction === 'Business Tycoon' ? .22 : .05 });
    const skinColor = faction === 'Angry Witch' ? 0xcab5d9 : faction === 'Huge Dragon' ? 0x8d4b2d : faction === 'Giant Alien' ? 0x8bd0c2 : 0xb58b70;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(minion ? .34 : .58, minion ? .5 : 1.05, 5, 10), armor);
    body.position.y = minion ? 1.05 : 1.45; body.castShadow = true; g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(minion ? .23 : .4, 16, 12), new THREE.MeshStandardMaterial({ color: skinColor, roughness: .8 }));
    head.position.y = minion ? 1.82 : 2.35; head.castShadow = true; g.add(head);
    const eyeMat = new THREE.MeshBasicMaterial({ color: faction === 'Angry Witch' ? 0xff35f5 : faction === 'Huge Dragon' ? 0xffa42a : faction === 'Giant Alien' ? 0x45f7ff : 0xff3328 });
    for (const ex of [-.11, .11]) { const eye = new THREE.Mesh(new THREE.SphereGeometry(minion ? .045 : .07, 8, 8), eyeMat); eye.position.set(ex, minion ? 1.86 : 2.4, -.2); g.add(eye); }
    const accent = new THREE.MeshStandardMaterial({ color, metalness: .35, roughness: .4 });
    if (['Huge Dragon','Giant Alien'].includes(faction)) for (const side of [-1,1]) { const horn = new THREE.Mesh(new THREE.ConeGeometry(.16, .65, 7), accent); horn.position.set(side*.28, minion ? 2.04 : 2.58, .02); horn.rotation.z = side*.4; g.add(horn); }
    if (faction === 'Angry Witch') { const hat = new THREE.Mesh(new THREE.ConeGeometry(.48, .8, 8), accent); hat.position.y = 2.62; g.add(hat); }
    if (faction === 'Studio Engineer Boss') { const headset = new THREE.Mesh(new THREE.TorusGeometry(.3, .06, 8, 18), accent); headset.position.y = 2.02; headset.rotation.x = Math.PI/2; g.add(headset); }
    if (faction === 'Chef Cook') { const hat = new THREE.Mesh(new THREE.CylinderGeometry(.32, .22, .45, 12), new THREE.MeshStandardMaterial({ color: 0xf4f4f0 })); hat.position.y = 2.35; g.add(hat); }
    if (faction === 'Giant Roach') for (let k = 0; k < 3; k++) { const shell = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), accent); shell.scale.set(1.3, .6, 1.1); shell.position.set(0, 1.4, -.35+k*.3); g.add(shell); }
    if (faction === 'Werewolf') { for (const side of [-1,1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(.13,.38,6), accent); ear.position.set(side*.18,2.12,.02); g.add(ear); } }
    scene.add(g); enemies.push(g);
  }
  factions.forEach((f, i) => { const x = -54 + i*12; sign(f.boss, x, f.color); character(x, -20, f.color, f.boss, false, i); f.minions.forEach((m, j) => character(x-4+j*2, -7-(j%2)*2, f.color, f.boss, true, j, m)); });
  return factions;
}