# Tabl3 handoff

Written by Claude on 2026-12-20 for whoever picks up Tabl3 next (ChatGPT or another AI).

## Current integrations

[Open Tabl3](https://amarasades.github.io/tabl3/) · [N3twork dashboard](https://amarasades.github.io/n3twork-web/) · [Not3](https://amarasades.github.io/Not3/)

The public dashboard links to this site, including board IDs in the URL fragment. Tabl3 desktop and Safari releases stay with the product. Review [the release rules](AGENTS.md) before publishing.

A single `.not3` file opens as an editable copy using **Boards → Add .not3 notes** or file drop. For same-tab transfers the board picker checks a one-use session entry. It leaves the board alone on cancellation. See [the file contract](docs/BOARD_FORMAT.md#single-notes).

The latest N3twork host assigns Viewer, Editor or Admin to each device. Only editors and admins sync changes. Admins can manage lower roles and pause or resume board transfers from the connection dialog. See [device privileges](https://github.com/amarasades/n3twork-web/blob/main/docs/DEVICE_ACCESS.md).

The new transfer and role logic was exercised in JavaScript with simulated inputs. Physical Safari, the installed desktop build and a paired laptop still need an end-to-end check.

## What Tabl3 is
A board app for Amara: Miro-style canvas plus features from other kinds of products (Figma, FigJam,
Milanote, Notion, Excalidraw, Whimsical). Its job is **master design boards for her whole app suite
("Suit3": SC3NE, the R3nder engines, CAD3T, r3mesher, Tabl3 itself)**, made by Amara and AIs together.
She wants it as a website (GitHub Pages) and an app.

## Where things are
- Repo: https://github.com/amarasades/tabl3 (public). Push to `main` and the site updates itself.
- Website: https://amarasades.github.io/tabl3/
- The browser app uses plain HTML, CSS and JavaScript. `index.html` loads `not3-file.js` for the file reader and `n3twork.js` for pairing and permissions. There is no build step.
- `sw.js` + `manifest.webmanifest` + `icon-*.png`: installable app (PWA) with offline start. Bump `CACHE` in `sw.js` when you change the shell files.
- `boards/*.tabl3.json`: boards as plain JSON. `boards/index.json` lists the ones the website shows.
- `docs/BOARD_FORMAT.md`: the board file format. Read this before touching boards or item types.
- `ROADMAP.md`: what's done and the feature ideas, grouped by the product they come from.
- `CLAUDE.md`: short rules for AI agents working here.
- A second copy of the app also runs as a claude.ai artifact (saves to that artifact's own database). Ignore it unless Amara asks; GitHub is the main home.

## How the code is laid out (index.html script)
Read top to bottom; sections are marked with `/* ---------- name ---------- */` comments.
- **storage**: three modes picked at start. `folder` (Chrome/Edge File System Access: a folder of `.tabl3.json` files, checked every 2 s for outside edits so an AI can change a file and the open board reloads), `browser` (localStorage; on the website it copies in `boards/index.json` boards the first time), `db` (claude.ai only). `persist()` diffs `objs` against `saved` and writes only what changed.
- **history**: undo/redo keep whole-board JSON snapshots. Call `snap()` before a change and `commit()` after it.
- **geometry / render**: items are DOM elements in a CSS-transformed `#world`; arrows (`link`) are one SVG redrawn each render. `render()` is keyed by id, so it is cheap to call.
- **context bar**: the floating bar over a selection (colours, text size, order, duplicate, delete).
- **create / edit**: `make(type,…)` gives default sizes and colours; `startEdit`/`stopEdit` handle text editing (contentEditable). Doc cards use a tiny safe Markdown renderer (`md()`, escapes first).
- **pictures**: shrunk on a canvas, then stored as a file in `assets/` (folder mode), a data URL (browser mode) or an upload (claude.ai).
- **pointer**: one pointer handler with modes `pan`, `move`, `resize`, `pen`, `link`, `create`, `marq`, plus two-finger pinch.
- **keyboard & clipboard**, **boards menu**, **dialogs**, **boot**.

Item types: `sticky`, `text`, `rect`, `ellipse`, `frame`, `doc`, `swatch`, `image`, `pen`, `link`. To add a type: add it to `make()` defaults, `build()`/`update()` in render, the toolbar (`data-t`), the shortcut map, the create-tool lists, CSS, and `docs/BOARD_FORMAT.md`.

## Amara's rules that apply here
- Plain words in the interface, no jargon. "Blender if Apple made it."
- Never remove a feature for speed unless something clearly better replaces it.
- When work is finished, push it to `main` and update the docs and roadmap without waiting to be asked.
- Naming: a `3` replaces the first E (Tabl3, Suit3, SC3NE).

## State at handoff
- Works and tested in headless Chrome (desktop and 400 px phone width, light and dark): create, edit, move, resize, arrows, undo, boards, folder/browser saving logic, no script errors.
- Not yet tested by hand on a real phone or with a real folder in Chrome on Windows. Do that first.
- Known gaps: no snapping or alignment guides, no multi-select resize, arrows are straight only, no comments, no real-time collaboration on the website (the claude.ai copy has shared storage), no export to PNG/SVG.
- Suggested next steps are in `ROADMAP.md` ("Next"). Ask Amara which ones first; she cares most about features that help design the suite (artboards, design-system cards, links between boards, screenshots from SC3NE/R3nder).

## Sync status release (116b683)

Synced, sending, waiting and conflict states with a dot on the menu button. Checked in a browser against a stand-in server as editor and viewer, and the sync window measured at 390 and 1280. No storage key, file format or protocol change. Not checked: the live Pages site, N3twork home navigation, note transfer from the dashboard, a real iPhone, or desktop.

## One N3twork client

This repository is again the only source for Tabl3. It now includes the N3twork desktop's copy changes (host bridge for the desktop app, pairing through /n3twork/ when a N3twork computer serves the page, board marks, save-status icon, wordmarks) alongside roles, device management and .not3 import. On github.io pages pairing stays in the board's own N3twork window. Checked in a browser with a stand-in server as editor and viewer; the window measured at 390 and 1280 on a github.io and a N3twork address. Not checked: the live site, a real iPhone, the desktop app.
