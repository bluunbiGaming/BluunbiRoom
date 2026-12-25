# PLAYER MECHANICS — MASTER BLUEPRINT
Status: Saved reference blueprint / recovery documentation
Source repo: bluunbiGaming/BluunbiRoom
Reference implementation: `Gun-Mechanics/` and the current root `game.js`
Purpose: Preserve and reuse the player, camera, mobile controls, weapon handling, shooting, and visual/audio combat feel for the new clean shooter game.

> This is a mechanics-only blueprint. It intentionally excludes map layouts, room/world details, scenery, machines, transporter content, and map-specific activities. The existing game and master recovery copy must remain untouched while this blueprint is reused.

## A. Core player experience
- Real-time 3D third-person character gameplay.
- Keep the established responsive movement and camera-follow feel.
- Player character visibly moves, turns, aims, and holds the selected gun.
- Keep movement and combat connected: camera direction guides player facing and shooting direction.
- Prioritize clean mobile performance, predictable controls, and no stuck camera/input states.

## B. Camera system — code-reference findings
- Three.js perspective camera; current root implementation uses a 68-degree field of view.
- Camera tracks the player from behind; preserve a third-person follow setup.
- Camera-look input rotates yaw and pitch, with pitch clamped for controlled vertical view.
- Camera sensitivity is adjustable in settings.
- Camera updates smoothly during movement and combat.
- Weapon firing adds camera pitch recoil; keep recoil noticeable but controlled.
- Blueprint target: camera aim, character facing, and bullet direction should agree; no shooting vertically or off in a mismatched direction.

## C. Mobile controls — code-reference findings
- Left virtual joystick controls player movement.
- Right-side/open-screen drag camera control is present in the mechanics reference.
- Dedicated attack/shoot button; holding it supports repeated firing when the weapon cadence allows.
- Dedicated side-dodge controls / quick lateral evade behavior.
- Mobile-first responsive UI with safe screen spacing.
- Desktop fallback: WASD or arrow-key movement, drag game view to rotate camera.
- Settings include camera sensitivity, interface audio volume, and player movement speed.
- New-game target: clean, intuitive thumb layout; left thumb moves, right thumb looks/aims, action buttons remain easy to reach and do not overlap.

## D. Character locomotion and animation
- Idle, walking, running/moving, turning, and combat-ready stance.
- Character body turns toward camera aim direction.
- Arm and leg animation should feel coordinated, not sliding or frozen.
- Movement speed setting/multiplier support.
- Dodge: short, quick lateral burst with a defined duration, velocity, and cooldown; preserve responsive evade feel.
- Keep weapon pose stable through movement and switching; avoid clipping through the body or drifting away from hands.

## E. Weapon roster and handling
Reference combat set in the mechanics code:
- Assault rifle (primary; default equipped in combat reference)
- Pistol / Glock-style sidearm
- Machine gun / compact automatic
- Knife exists in the legacy source, but it is NOT part of the user's requested new-game test loadout unless explicitly asked for later.

Weapon selection/switching:
- Switch among weapon types without breaking player controls or camera.
- Each weapon has its own model, hand pose, ammo capacity, firing cadence, recoil, spread, projectile speed, and sound profile.
- Equip/unequip visibly and update the HUD immediately.
- New test game requested loadout: assault rifle, machine gun, and pistol only.

## F. Gun hold, aiming, and animation
- Weapon is attached to the player character and positioned per weapon type.
- Two-hand support pose for rifles/automatic weapons; one-hand sidearm grip for pistol.
- Hands and arms should line up with grip/trigger/support points.
- Weapon barrel orientation must match aim direction and bullet trajectory.
- Aiming should turn upper body/weapon with camera direction; preserve clear sightline.
- Firing animation/recoil should move weapon and camera slightly, then recover smoothly.
- Weapon remains visible in the correct equipped state; no floating weapon, twisted wrist, or wrong-side pose.

## G. Shooting and projectile behavior — code-reference findings
- Shoot action consumes one round per shot; empty magazine starts reload behavior.
- Legacy source uses projectile meshes and velocity-based travel, not an instant-only visual.
- Legacy shot direction is horizontal from player yaw with small weapon-specific random spread; this should be upgraded/kept aligned to camera aim in the new blueprint.
- Reference projectile speeds: pistol 34, assault rifle 36, machine gun 38 (implementation units per second).
- Reference spread factors: pistol 0.006, rifle 0.014, machine gun 0.032.
- Reference recoil increments: pistol 0.018, rifle 0.022, machine gun 0.026 camera-pitch units.
- Combat cadence in the legacy stats: rifle 125 ms, machine gun 92 ms, pistol 330 ms. Tune for readable, fair, stable firing and ensure actual automatic fire respects these rates.
- Hit detection and damage feedback must correspond to the visible bullet path.

## H. Ammo, reload, and HUD
- Ammo count and magazine capacity per weapon.
- Reload timer and clear reloaded feedback.
- Empty-magazine feedback; do not fire while reload is active.
- HUD updates on firing, weapon switching, reload start/completion, and damage.
- Show selected weapon, ammo, crosshair, health, and useful combat feedback only; avoid clutter.
- Legacy reference ammo: assault rifle 30, machine gun 32, pistol 15.

## I. Visual quality and effects
- Solid, readable 3D gun silhouettes (avoid hologram-like weapon appearance for the actual player guns).
- Character and gun models should remain visually consistent in idle, movement, aim, and fire states.
- Shadowed 3D rendering and responsive lighting.
- Muzzle flash / firing flash, visible projectile, impact feedback, and restrained recoil effects.
- Clear weapon differentiation by silhouette, animation, firing cadence, and sound.
- Effects must not obscure aiming or overwhelm mobile performance.

## J. Audio
- Distinct firing sound profile for assault rifle, machine gun, and pistol.
- Reload sound and clear action feedback.
- Audio volume setting and graceful handling if browser audio is initially suspended.
- Avoid repetitive harsh sound; keep volume balanced with UI and future ambience.

## K. Stability and quality checks
- Mobile and desktop both tested.
- Camera stays behind player and never snaps, flips, or gets stuck.
- Left movement stick and right camera-look input work independently and together.
- Player movement follows camera-relative direction.
- Weapon barrel, crosshair, and projectile direction match.
- Gun stays attached to hands through movement, dodge, reload, and switching.
- Firing cadence, ammo, reload, recoil, projectile travel, and hit feedback agree.
- Buttons respond once per input; no stuck firing or stuck movement.
- No JavaScript errors; verify live deployment only after workflow completion.
- Keep the current game and existing master recovery snapshot intact; this blueprint is a reusable reference, not permission to replace the main game.

## L. Exclusions — do not copy into the new game from this blueprint
- Any map/world/room layout or map-specific scenery.
- Machines, crafting stations, pods, transporters, or machine menus.
- Boss/minion lineups, story gates, map activities, or unrelated progression.
- Legacy knife loadout unless the user explicitly requests it.

## M. Source and confidence notes
This document was prepared by inspecting the current repository root `game.js` and the preserved `Gun-Mechanics/README.md` + mechanics code. Code facts are labeled as reference findings; desired camera-to-aim alignment and clean test loadout are blueprint requirements, not a claim that every detail is already flawless in live gameplay. A phone gameplay recording is still needed to capture exact on-screen framing and how the controls feel in-hand.

## Reuse instruction
For the new clean game, implement and test this blueprint first as a standalone mechanics foundation. Add maps or environment content only later and only when requested.