# Tabl3

[Open Tabl3](https://amarasades.github.io/tabl3/) · [N3twork dashboard](https://amarasades.github.io/n3twork-web/) · [Open Not3](https://amarasades.github.io/Not3/)

Desktop and Safari are two editions of Tabl3. This repository publishes the browser canvas. The desktop app keeps its own installation and release process. Use board files to move work between environments. Verify .not3 import in the installed desktop version before relying on it. The public dashboard uses direct links, including `/tabl3/#board-id`. Review the [release rule](AGENTS.md) when shipping changes.

Design boards for the Suit3 apps: an endless canvas with sticky notes, shapes, arrows, drawings,
frames, pictures, doc cards and colour swatches.

**Use it:** open the GitHub Pages site, or install it as an app from Chrome or Edge (the install icon in the address bar).

**Keep boards as files:** menu, then *Open boards folder*, and pick this repo's `boards/` folder.
Every board is a `.tabl3.json` file there, so Claude can read and edit it too. See `docs/BOARD_FORMAT.md`.

**Receive from Not3** on a sibling site by choosing *Share → Send to tabl3* in Not3. Select an existing board or create a new one, then choose *Add note*. Cancelling leaves the board alone. The transfer uses the same browser tab and expires in five minutes.

**Add a Not3 file** with *Boards → Add .not3 notes* or drop one or more `.not3` files on an open canvas. Short notes become stickies and long notes become scrollable documents. The cards are editable copies. The source files stay on disk. One Undo removes the batch. The board follows its existing storage and N3twork sync settings.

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

Use **Boards → Connect N3twork** to pair this browser with a trusted N3twork laptop. The app contacts a sync server only after explicit pairing. Viewers can download board revisions from the dashboard. Editors and admins sync all browser boards to the laptop. Admins can open **Device administration** in the connection dialog to manage viewers and editors, create invitations, or pause and resume board access. The main server grants admin access. See [device privileges](https://github.com/amarasades/n3twork-web/blob/main/docs/DEVICE_ACCESS.md). Private edits are never committed to GitHub by the app. Use one editor tab at a time. The laptop stores revisions and each browser keeps its own offline copy. View **Last check** in the menu and verify a new revision in the laptop dashboard before clearing local data.

Folder mode is separate. Sync includes embedded pictures and preserves external references. Browser storage limits apply. Keep independent backups. The app, paired credentials and board data share the GitHub Pages origin with other projects under the same hostname.
