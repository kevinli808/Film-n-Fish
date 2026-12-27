# Film 'n Fish

Film 'n Fish is a low-poly fishing and field-journal game built with React, Vite, and Three.js.

## Patch Notes

### v1.1.0 — 2026-12-26

#### Added
- The pond now changes with the time of day. Dawn, morning, noon, golden hour, dusk, and night all look different.
- Mist over the pond at dawn, fireflies at night, and pollen drifting around in the morning.
- Ripples in the water when the bobber lands, when a fish bites, and when a fish splashes.
- Touch controls, so the game is playable on mobile.
- MORE GRASS.

#### Changed
- The game now starts in the morning instead of the middle of the night.
- The camera follows the character, and zooming in no longer clips into the forest.
- Fish sizes now depend on the species.
- The Cozy Blanket actually does something now.
- Settings that did nothing were removed. The ones that are left actually work.

#### Fixed
- Holding to reel now works.
- Clicking the HUD no longer cancels your cast.
- Closing Options on the title screen no longer starts the game.
- The game no longer keeps running behind the title screen.
- Unstuck now works from the edge of the map.
- The tent sleep menu only opens when you are actually near the tent.
- F2 screenshots are no longer blank.
- Saves are backed up and validated, so a damaged save no longer wipes your journal.

### v1.0.2 — 2026-08-02
Remove node_modules

### v1.0.1 — 2026-08-02
Vercel Deployment 

### v1.0.0 — 2026-08-02
First major release of Film 'n Fish

#### Added
- First-person crosshair and first-person click targeting.
- Left-click cancel for active fishing casts.
- Basic movement using WASD. Movement is relative to the camera in third-person and relative to the crosshair in first-person. Movement is restricted to land and the dock.
- Particles appear on the water to simulate fish movement before a bite and at random.
- The fishing rod bobber now dips underwater when there is a bite and creates small ripples in the water.
- Fishing line breaks when character is too far away from bobber.
- Users are able to release fish while still earning coins.
- Unstuck button added in "More..." options menu that resets the player position to a nearby area.
- MORE TREES.

#### Changed
- Renamed game title branding to `FILM 'N FISH`.
- First-person POV invert now only affects horizontal aim.
- The default waiting time for a fish bite is lengthened to between 5 - 30s.
- Film picture design modified.

#### Fixed
- First-person POV now allows for casting and interaction with the tent. 
- Casting is only limited to the water area.
- Stars are no longer visible during daytime.
- Skybox no longer turns black when looking South in first-person. 
- Lilypads can no longer spawn on land.



### v0.0.2 — 2026-08-01

#### Added
- A title screen with Play, Options, and Reset Progress.
- A confirmation step before resetting progress, so it is less likely to happen by accident.
- First-person mode with a hidden cursor and pointer-lock controls.
- A cleaner journal layout.
- More trees in the grass field on the far side of the pond.

#### Changed
- The dock sign now says “Film 'n Fin.”
- The green cone objects near the tent were removed.
- Escape opens the settings menu and closes other menus when needed.
- The shop and coin display were moved so the journal feels a bit less cluttered.

#### Fixed
- A lantern now sits on the ground instead of floating.
- The fish bite indicator was cleaned up so it does not look duplicated in first-person.
- The title screen buttons work properly even when first-person mode is on.