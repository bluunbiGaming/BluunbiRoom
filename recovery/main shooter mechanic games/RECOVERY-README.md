# MAIN SHOOTER MECHANIC GAMES — RECOVERY

**Recovery snapshot created:** 2026-12-23  
**Repository:** https://github.com/bluunbiGaming/BluunbiRoom  
**Browser game:** https://bluunbigaming.github.io/BluunbiRoom/  
**Source commit captured:** 0fc2eaf773898f96d679a09e4cde23878050ffd8  
**Game implementation commit:** a0fc920baf9628d7bbe9b8938d5f038169d24c32

## What this recovery contains

The `snapshot-2026-12-23/` folder is a full repository-tree snapshot of every tracked file at the source commit above. It includes the root playable game and all other tracked files, assets, archives, configuration, and workflows. The existing `Gun-Mechanics/` folder is preserved inside the snapshot as well; it is a separate reference copy and must not be confused with the root live game.

The root game is the live **BLUUNBI — Abandoned Warehouse Combat** build. Its systems include:
- Third-person player character and follow camera.
- Desktop and mobile input, including mobile movement joystick and camera controls.
- Dodge movement and combat actions.
- Weapon handling, aiming, shooting, enemies, health/ammo HUD, and progression.
- Warehouse scene and world/game interface.
- Shared runtime support in `runtime-systems.js`.
- GitHub Pages deployment workflow in `.github/workflows/static.yml`.

## Recovery rules

1. Keep this project in `bluunbiGaming/BluunbiRoom`. Do not copy changes into SquadWatch, MainHOTEL-LAST-FLOOR, Bluunbi-Room, or other repositories unless explicitly asked.
2. Before major changes, create a new dated snapshot folder under this recovery directory. Never overwrite this baseline.
3. Restore the root game from the snapshot by copying the snapshot's root files and folders back to the repository root, preserving paths and binary files. Do not copy the contents of `snapshot-2026-12-23/Gun-Mechanics/` over the root game; that folder is a separate preserved reference copy.
4. Keep the GitHub Pages workflow and required runtime files. The workflow deploys the repository root (`path: '.'`).
5. Verify the actual live browser build after every deployment. A successful commit alone does not prove the browser has loaded the new build.

## GitHub connection and deployment incident log

### Incident: shirt remained red after first blue change
- The GitHub connection was working: repository files and commits were readable/writable.
- The root `game.js` player shirt material was changed from red to blue in commit `3f20fd3ab6849976df0bdc7596824701cc365171`.
- GitHub Actions reported the Pages deployment successful, but the user's mobile screenshot still showed a red shirt.
- The first blue source edit was therefore not treated as proof of a successful visual result. The live browser display had not yet been verified, and caching / stale script delivery was suspected.

### Corrective update: brighter blue plus cache-busting
- Root `game.js` shirt material was changed to vivid blue `0x087cff` and its comment updated in commit `a0fc920baf9628d7bbe9b8938d5f038169d24c32`.
- Root `index.html` script URL was changed to `game.js?v=warehouse-shirt-blue-20261223-2` in commit `0fc2eaf773898f96d679a09e4cde23878050ffd8` to force a fresh script request.
- The corresponding GitHub Pages Actions run `51326576990` initially showed `queued`, then later completed with `success`.
- The user then confirmed: "Ok yea we are back."

## Troubleshooting checklist for future connection/deployment issues

1. Confirm the target repository is exactly `bluunbiGaming/BluunbiRoom` and the branch is `main`.
2. Fetch the exact source file from GitHub and inspect the intended code change. Do not infer from a previous assistant message.
3. Confirm the commit SHA contains the expected change.
4. Check GitHub Actions for the commit. `queued` means waiting for a runner; it is not a failure. Wait for `completed` and inspect `conclusion`.
5. If Actions fails, inspect the job steps and logs before editing more files.
6. If Actions succeeds but the browser still shows old behavior, check the deployed page URL, script path, cache, and whether the visible character is actually using the edited model/material.
7. Use a cache-busting query string on the script URL when necessary; increment it for each new version.
8. Reopen the game in a fresh tab or reload after deployment. Ask for a screenshot if the visual result still differs.
9. Never claim a visual fix is confirmed until the live browser display is checked by the user or an actual browser test.
10. Avoid broad color replacements: the game contains other red materials for UI, enemies, and environment that are not the player's shirt.

## Known limitations of this recovery

This snapshot preserves the tracked repository files at the stated commit. GitHub repository history also preserves earlier commits. It does not prove that the game has been newly tested on every device. External CDN dependencies (including Three.js) still require network access when running the game.


## Mandatory change, recovery, and deployment process

Use this process for every future game edit and recovery restore. This workflow is part of the recovery instructions and must be preserved in future recovery snapshots:

1. Confirm the exact target repository and game before editing. Keep projects separate; never edit another game repo unless the user explicitly asks.
2. Before a major change, create a new dated recovery snapshot. Never overwrite the original baseline or existing recovery copies.
3. Make the requested edit in the correct source files, then inspect the changed files and check for errors, broken references, missing assets, and unintended duplicates.
4. Commit the change to the intended branch and record the commit SHA.
5. Check the GitHub Actions run(s) for that commit. A queued or running job is not complete; wait until every required deployment run is completed and inspect its conclusion.
6. If a run fails, inspect its logs, fix the cause, recommit, and repeat the checks. Do not call the change live or complete while runs are pending or failed.
7. After successful Actions runs, verify the deployed files/site and test the actual browser build where possible. If the browser still shows old content, investigate caching, script paths, and the live model; use cache-busting when needed.
8. Report the result honestly, including any limits to verification. Share the live game link only after the deployment is confirmed successful.
9. For restores, preserve file paths and binary assets, keep required workflows/runtime files, and verify the restored deployment using the same steps above.


## Feature snapshot: SquadWatch machines in Bosses Testing
- Pre-change snapshot folder: `machines-bosses-testing-lineup-before-2026-12-23/` contains exact `game.js`, `bosses-testing.js`, and `index.html` files plus a manifest from commit `9ec0bcfcb427001384545a260224e92d1353c135`.
- The Bosses Testing room adds a left-to-right row of eight machine stations: Weapon Forge, Gear Armor, Fabricator, Home Fabricator, Companion Pod, Drone Builder, Shop Terminal, and Home Customizer.
- Walk close and tap the USE button to open the existing station menu. The room's 10 boss factions and 50 minions remain frozen for inspection.
- Existing UI functionality is reused: weapon/gear/companion/home station upgrades, supply crafting, drone blueprint preview, shop purchases, and player/home progression. Drone assembly/deployment and some weapon blueprint unlocks remain previews/unfinished in the existing game; this layout does not falsely mark them complete.
- Always make a unique pre-change recovery snapshot, preserve all features, verify files and commit, and wait for Actions deployment to complete before reporting live status.


## Black Knight Boss faction (2026-12-23)
- Pre-change snapshot: `black-knight-boss-minions-before-2026-12-23/` preserves `bosses-testing.js`, `game.js`, `index.html`, and a recovery manifest.
- Bosses Testing faction added: Black Knight, type `knight`, with 5 frozen inspection minions: Black Guard Squires, Darksteel Shieldmen, Raven Knights, Obsidian Lancers, Dreadblade Footmen.
- Knight look includes dark full plate, closed crowned helmet, glowing red visor/runes, shield and long sword; leader remains scaled with the existing boss-size system.
- The room remains an inspection/test lineup: characters are frozen dummy displays, not combat AI.
- Preserve game systems, create a full pre-change recovery snapshot before edits, verify source and commit, and check Actions before reporting deployment.


## Black Knight Bullet Upgrade Machine (2026-12-23)
- Full pre-change snapshot saved in `recovery/main shooter mechanic games/black-knight-bullet-upgrade-machine-before-2026-12-23/` before editing.
- Added central-floor BLACK KNIGHT BULLET UPGRADE machine in Bosses Testing. Walk up and press USE to access five-tier ammo upgrade menu.
- Player weapon bullets gain tier-based damage, velocity, size and fire trails. Level 1 is plain yellow with no blaze; levels 2-5 progressively stronger visible fire, level 5 intense blazing rounds.
- Upgrade levels persist in localStorage for this browser/device. RAM costs for tiers 2-5: 90, 180, 320, 500.
- Preserve all existing maps, mechanics, machines, bosses, and recovery workflow. Verify JS syntax, commit and check Actions deployment before reporting live.


## Black Knight story mission / player bullet machine lock (2026-12-23)
- Before this edit, full files saved at `recovery/main shooter mechanic games/black-knight-story-mission-player-upgrade-before-2026-12-23/` with manifest.
- Player (not boss) owns five-tier bullet upgrade progression. Machine is locked until player beats the Black Knight story boss.
- Bosses Testing carries story mission sign; use player upgrade machine and start the mission, defeat boss, receive rewards and unlock machine. Completion stored locally on device.
- Keep recovery-first policy; preserve all game systems. Story mission combat, boss projectile collision, unlock flag and player machine gate were added in game.js; boss story sign in bosses-testing.js.
