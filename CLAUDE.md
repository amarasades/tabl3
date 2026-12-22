# Tabl3

Board app (Miro-style, plus doc cards and colour swatches) for planning and designing the Suit3 apps.
Amara and Claude both make the boards.

- The app is one static page: `index.html` (no build step). `sw.js` + `manifest.webmanifest` make it installable.
- Boards live in `boards/` as `*.tabl3.json`. The format is in `docs/BOARD_FORMAT.md`. To change a board, edit its JSON.
- New boards that should show on the website go in `boards/index.json`.
- Pictures go in `boards/assets/` and are referenced as `"file": "assets/<name>"`.
- Plans and ideas: `ROADMAP.md`. Handoff notes: `HANDOFF.md`.
- UX rule from Amara: plain words, no jargon, "Blender if Apple made it".

## Law: every window, panel and button is measured before anyone sees it

The owner should never have to find a crooked corner. Looking at a screenshot
is not a check; these are measured on the page as it is drawn, at every level
(icon in button, button in window, window on screen), in every state that
changed (empty, filled, hovered, selected, the next step).

1. **Corners share a centre.** A rounded thing in the corner of a rounded
   thing: outer radius = inner radius + the gap between them, and the gap is
   the same on both sides. A 28 px pill (radius 14) that sits 12 px in needs
   a 26 px corner around it.
2. **A title sits in its corner like a button does.** Letters must not crowd
   the curve: give the title a row as tall as the buttons, inset the same.
3. **Content goes to the edges.** Small, equal margins outside (12 px in
   panels and windows) and the room between the parts, not a tight clump in
   the middle with wide empty margins around it.
4. **One left edge for text.** Title, help, labels and the words inside a box
   start on the same line. Nothing starts 1 to 3 px off its neighbour.
5. **Centred means centred.** Text and icons in a button, tab or pill: equal
   left and right, equal above and below, counted from the letters.
6. **Nothing hangs out, nothing wraps alone.** No text, icon or badge past an
   edge; no label on two lines beside neighbours on one.
7. **Run the check, then look.** `node tools/ui-measure.mjs <url> --click "<selector>"
   --root "<selector>" --shot out.png` measures 1, 2, 4, 5 and 6 and must say
   "0 to fix". Then open the screenshot, zoomed in on all four corners, for 3
   and for what a number can't see. Say in the hand-over what was run and
   what it said. If the interface isn't a web page, measure the same things
   another way and say how.
