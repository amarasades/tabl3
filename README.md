# Tabl3

Design boards for the Suit3 apps: an endless canvas with sticky notes, shapes, arrows, drawings,
frames, pictures, doc cards and colour swatches.

**Use it:** open the GitHub Pages site, or install it as an app from Chrome or Edge (the install icon in the address bar).

**Keep boards as files:** menu, then *Open boards folder*, and pick this repo's `boards/` folder.
Every board is a `.tabl3.json` file there, so Claude can read and edit it too. See `docs/BOARD_FORMAT.md`.

Shortcuts: press `?` in the app.

## Interface design

Tabl3 uses the shared Suit3 design language. Copy DESIGN.md and app/src/tokens.css
from amarasades/SC3NE into this directory unchanged (current revision a58fec7).
Keep board-specific styling in index.html. Geist Latin comes from
@fontsource-variable/geist 5.3.1 under the SIL Open Font License.
Bump the cache version in sw.js when updating the shell or its assets.

## Suit3 design master

[Read the visual review](https://amarasades.github.io/tabl3/design.html) or
[open the master board](https://amarasades.github.io/tabl3/#design-master).
The review includes source links, theme comparisons and a browser-local checklist.
Select a master card and choose **Enter** to visit its board. See
[Portals and position locks](docs/BOARD_FORMAT.md#portals-and-position-locks).
The five design boards are separate from existing board files. For folder mode
copy the five design JSON files and their assets directory together.

## Optional N3twork sync

Use **Boards → Connect N3twork** to pair this browser with a trusted N3twork laptop. The app contacts a sync server only after explicit pairing. It sends all browser boards to that laptop. Private edits are never committed to GitHub by the app. Use one editor tab at a time. The laptop stores revisions and each browser keeps its own offline copy. View **Last check** in the menu and verify a new revision in the laptop dashboard before clearing local data.

Folder mode is separate. Sync includes embedded pictures and preserves external references. Browser storage limits apply. Keep independent backups. The app, paired credentials and board data share the GitHub Pages origin with other projects under the same hostname.
