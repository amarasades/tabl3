# Tabl3 roadmap

## Done (first version)
- Endless canvas: pan, zoom, pinch, fit everything
- Sticky notes, text, rectangles, circles, arrows between items, pen, frames, pictures (drop, paste, pick)
- Doc cards with simple Markdown and checklists; colour swatches with hex and name
- Select, box-select, move, resize, duplicate, copy and paste, bring to front, undo and redo, keyboard shortcuts
- Several boards; boards as plain `.tabl3.json` files in a folder (Chrome/Edge), or kept in the browser
- Import and download board files, copy a board file to paste to Claude
- Installable app (PWA) with offline start

## N3twork and Not3

- Implemented standalone note import, same-tab board selection and a batch undo path.
- Added server-assigned device roles, remote management for authorised devices and a dashboard link.
- Verify a desktop-to-Safari file round trip, viewer download, editor sync, admin pause and resume, and revocation on physical devices.
- Keep the dashboard and product releases separate. Follow [the release rule](AGENTS.md).

## Next, borrowed from other products
- Figma: artboards at device sizes, alignment guides and snapping, layers list, components that repeat
- FigJam / Miro: comments and reactions, voting, timer, templates (user flow, mood board, retro)
- Milanote / Notion: links to other boards, link cards with a preview, to-do cards
- Excalidraw: hand-drawn style toggle, export a selection as PNG or SVG
- Whimsical: auto-layout flowcharts and mind maps
- Design-system cards: type scale card, icon grid, spacing scale, component spec card
- Live screenshots straight from SC3NE and R3nder into a board
- Evaluate native desktop packaging separately from the existing installable web build
