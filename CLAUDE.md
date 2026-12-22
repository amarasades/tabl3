# Tabl3

Board app (Miro-style, plus doc cards and colour swatches) for planning and designing the Suit3 apps.
Amara and Claude both make the boards.

- `index.html` loads `not3-file.js` and `n3twork.js` without a build step. `sw.js` + `manifest.webmanifest` make it installable.
- Boards live in `boards/` as `*.tabl3.json`. The format is in `docs/BOARD_FORMAT.md`. To change a board, edit its JSON.
- New boards that should show on the website go in `boards/index.json`.
- Pictures go in `boards/assets/` and are referenced as `"file": "assets/<name>"`.
- Plans and ideas: `ROADMAP.md`. Handoff notes: `HANDOFF.md`.
- UX rule from Amara: plain words, no jargon, "Blender if Apple made it".

## Release check

Follow [AGENTS.md](AGENTS.md). Develop Tabl3 here. The N3twork dashboard links to this Pages site and keeps no copy of the app. Check transfers from Not3, device privileges and desktop file compatibility. Update the dashboard contract when paths or behaviour change.
