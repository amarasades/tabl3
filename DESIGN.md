# Design language: SC3NE, r3mesher, CAD3T and what comes next

One look for all three apps. The values live in **`app/src/tokens.css`**; this
page holds only what a value can't say. If the two ever disagree, the
tokens file wins and this page is wrong.

## How the apps stay the same

This page and a few files are the design language. **SC3NE holds the
canonical copies; every other app takes them unchanged.** A change to how
any app looks or behaves that the others should share is made here first,
then copied out, never edited in the other app.

**Shared files** (`design/sync.mjs` lists them):

| File | What it is | Taken by |
|---|---|---|
| `DESIGN.md` | This page: the rules a value can't say | every app |
| `app/src/tokens.css` | Every colour, size, radius, timing | every app |
| `app/src/panels.ts` | Panels that move, fold and snap into lanes (vanilla TS) | SC3NE, CAD3T |

**To change one:** edit it in SC3NE, add a line to *Changes* below, then run
`node design/sync.mjs` from SC3NE with the other apps checked out beside it
(`../Cad3t`, `../r3mesher`). It copies the files and writes each app a
`design-sync.json` of fingerprints; each app's own checks fail if a copy is
later edited in place (CAD3T: `npm test`). `node design/sync.mjs --check`
only reports.

- A stylesheet may use a colour, size, radius or timing only through a
  token. A raw hex or pixel value in `styles.css` is a bug, unless it is a
  one-off layout measurement (a panel's width, an offset), declared once as a
  local variable at the top of that stylesheet.
- r3mesher is React, so it can't take `panels.ts`; it builds the same
  behaviour from the *Panels* spec below. Other code is shared as written
  specs, not as files.
- A new token needs a second use. One use is a local value.
- CAD3T (the NURBS modeller, Nov 20) is the first app built on the tokens
  from the start; look there for how a component comes out in practice. In
  CAD3T the model is the picture, as the garment is here.

## Principles

1. **The garment is the picture.** Interface floats over it as glass and
   gets out of the way. Nothing in the interface is more saturated than
   the clothes.
2. **Ink is the accent.** The primary button is ink, the selected chip is
   ink. There is no brand colour.
3. **Colour means something.** Green, amber and red are status. Blue is
   "the keyboard is here" or "this is on". The muted red, green and blue of
   `--axis-x`, `--axis-y`, `--axis-z` mean X, Y and Z, and appear only on
   axes. Nothing else is coloured.
4. **Paper for lists, glass for tools.** Opaque warm paper where you browse
   (the Library); translucent glass where you work on a garment or a scene.
5. **A 1px difference is a decision.** 14px text for reading, 13px where
   controls are packed. Don't blur them into 13.5.
6. **Corners nest.** Anything rounded inside something rounded shares its
   centre of curvature: **inner radius = outer radius − inset**. A pill
   inside a pill bar sits with the same inset on every side, **(bar height −
   control height) / 2**: a 28px control in a 44px bar is inset 8 at its ends
   too, not 6 or 12. Where the inset is larger than the outer radius the rule
   no longer bites. The left end of CAD3T's view bar (a 28px segmented well
   in a 36px bar, inset 4) is the reference.

## Settled (owner, Nov 16)

| | Choice | Was |
|---|---|---|
| Font | Geist, bundled | r3mesher used the system font (SF on a Mac, Segoe or Inter on Windows) |
| Ink | `#161616` | r3mesher used `#0b0b0f` |
| Focus ring | blue `#0a84ff`, 2px, 2px offset | SC3NE used ink |
| Text size | 14px body, 13px dense panels | SC3NE's root said 14 but most rules typed 13; r3mesher was 13 |

Chosen by Claude to fill the gaps; change them if they look wrong:

- **Token names** follow r3mesher (`--ink-2`, `--hair`, `--well`, `--glass`,
  `--rim`, `--lift`), because it was the cleaner set.
- **Status colours** are SC3NE's values under general names: `--good`,
  `--warn`, `--bad`, `--neutral`. SC3NE's approved, in review and draft map
  to good, warn and neutral.
- **Secondary text is ink at 62%**, not a fixed grey, so it works on glass
  over any backdrop. On paper it lands within a shade of SC3NE's old
  `--muted`.
- **One blue.** SC3NE's `#2f6bff` (selection outline, pressed dot, the key
  being recorded) becomes `--blue`.
- **Dark theme** is `data-theme="dark"` on the element that flips.
  SC3NE's `.dark` class goes.

## Components

Each is one spec, built twice.

- **Button.** Height `--h` (`--h-sm` in dense panels), pill radius (the
  owner's standing look; this said `--r-sm` until Nov 20), weight medium. Three kinds: *primary* (ink fill, one per view), *ghost*
  (hairline border, clear), *danger* (red text, clear; never a red fill).
  Hover darkens the fill or shows a well. Disabled is `--ink-3` with no
  hover.
- **Chip.** A filter you toggle. Pill radius, hairline border, secondary
  text; on is ink fill with white text. Counts use tabular numbers.
- **Pill.** A status label you can't press. `--text-xs`, semibold, status
  colour on its `-bg` tint.
- **Segmented control.** A well with radius `--r-sm` holding 2 to 4
  choices; the chosen one is a raised thumb (`--thumb`, `--thumb-shadow`).
  More than 4 choices is a select. Choices can be **icons** (18px, each
  choice 30px wide) when words would make a bar wider than what it sits
  over; the name and its key go in the tooltip and the accessible name, and
  something nearby names the chosen one (the panel the bar steers).
- **Field.** Label on the left in secondary text, `--text-dense`; the input
  is a well, not an outlined box. Focus shows the blue ring.
- **Row.** A setting in a panel: its name on the left in medium weight,
  with a one-line hint under it in secondary text at `--text-sm` (what it
  does, or what the value means now), and its control on the right.
  r3mesher's `Row`; SC3NE's `.row` / `.row-label`.
- **Switch.** A setting that is on or off and takes effect at once: a 44 x
  26 pill, a 22px knob (`--thumb-shadow`), `--blue` when on, on the right of
  its Row. A checkbox is for choosing things (items in a list, "keep
  proportions" beside two numbers), never for a setting (owner, Nov 26: a
  two-choice segmented control "looks like it has a third option").
- **Fold-out.** Things a person rarely changes sit under a closed fold-out
  (a chevron and its title, the body sliding open) at the end of their
  section, so a panel opens with what most people need.
- **Scroll thumb.** A scrolling panel body has no native bar. A 4px pill
  in `--ink-3`, inset 5px from the edge and kept clear of the rounded
  corners, shows while the body scrolls and fades out after; it can be
  dragged, and widens under the pointer. The wheel, trackpad and keys
  scroll as usual. r3mesher's `ScrollArea`, SC3NE's `scrollarea.ts`
  (owner, Nov 26: "that's actually the standard"). Where there is more to
  scroll to, a 36px white fade covers that edge (owner, Dec 6).
- **Card.** Paper only. `--surface`, hairline border, radius `--r-md`; lifts
  2px with a soft shadow on hover.
- **Glass panel.** `--glass` fill, `--blur` behind, `--rim` as a 1px lit
  edge, `--sheen` falling from the top, `--lift` as its shadow, radius
  `--r-panel`. It sits 12 to 16px off the window edge and never touches it.
  Over a dark backdrop the panel takes `data-theme="dark"`. Glass on glass
  uses `--glass-solid` so text stays readable.
- **Focus ring.** `outline: 2px solid var(--focus); outline-offset: 2px`,
  on `:focus-visible` only, on every control.
- **Bar.** A glass pill `--h-bar` (44px) tall floating over the view (the
  command line, the status bar, CAD3T's select bar); `--h-lg` for the display
  bar and the name bar under the view gizmo.
  Controls in it are pills inset by (bar − control) / 2 at the ends. Chips
  and segmented choices inside bars are 24px; a segmented well is 28px. A
  lone on/off control in a bar of segmented controls is a one-choice
  segmented control (on = the raised thumb), not a chip, so its end matches.
- **Movable bar.** A Bar the user can move (CAD3T's select bar, SC3NE's
  scene toolbar) has no grip button. It is
  `--h-lg` (36px) tall, its segmented wells inset 4. Any empty part of it
  drags it: floated anywhere over the view, docked when pushed into an
  edge. Its sign is the divider between its groups, a rounded grab line
  3px wide and 16px tall in `--ink-3`; while the pointer is over an empty
  part of the bar, or it is being dragged, the line swells to a 7px pill in
  `--ink-2` over `--t`, and gives back the width it gains so nothing
  beside it moves. The pointer is a grab hand there. No dots, no handle at
  an end.
- **Selection bar.** A Bar centred low over the view that says what is
  selected and what can be done to it: the selection's name in semibold
  (or, when the picks can be for more than one thing, a segmented control
  in its place), a line of numbers in secondary text at `--text-sm`, then
  the tools behind a hairline: 28px pills, so the right end is inset 8.
  SC3NE: the scene's selbar (a garment, fixture, wall). r3mesher: what a
  click on the garment picks (a piece, a loose part, a material) and what
  the picks are for (kept as they came, or single-sided). It shows while
  there is something to pick.
- **Mode bar.** A bar that sets what a panel shows (CAD3T's select bar:
  Vertex, Edge, Face, Object on Ctrl+1 to 4). It sits on top of that panel's
  lane as the lanes' top bar (`setLaneBar` in `panels.ts`, `data-dock="top"`),
  as wide as the panel, so the two read as one column. The panel's title
  names the mode and it holds only that mode's tools and settings; what is
  selected stays in the properties panel on the other side.
- **View gizmo.** How a 3D view is seen from, in place of view buttons. A
  96px disc of glass in the top right of the view, inside the
  right lane's panels and below the bars. In it, the three axes turn with the
  camera: the near end of each a filled `--axis-*` ball lettered in
  `--text-xs` bold, the far end a hollow ring of the same colour, named on
  hover; nearer ends are drawn on top and farther ones fade. Click an end to
  look along it, drag the disc to orbit; the current view's end has a blue
  ring. Under it, a `--h-lg` bar: the view's name (click: back to
  perspective; muted when already there) and Fit. Its glass is the panel
  recipe on a circle plus a sheen cap at the top and a darker lip at the
  bottom, and it gives a little (scale 1.04 on hover, 0.97 while dragged).
- **Window controls.** The three Mac-style dots (minimize amber, maximize
  green, close red, in that order) at the right end of the white header,
  12px, 8px apart; the marks show on hover; grey while another window has
  the focus. Always shown, in the desktop app and the browser preview.
- **Panels.** Every floating glass panel can be **moved** (drag its bar),
  **folded** to its bar (the chevron, or double-click the bar) and **snaps
  into a lane** along the view's left or right side when dropped near it
  (anywhere else it floats where dropped; right-click the bar sends it
  home). A lane stacks its panels top to bottom; when they don't fit, the
  one used least recently folds. Places are remembered per app on that
  computer. The bar is the panel's first row: a `--h-sm` pill inset 8 from
  the panel's edges (8 + 14 = `--r-panel`), its title in `--text-xs`
  semibold capitals in secondary ink, the chevron a 24px round button inset
  2 at its right end. Folded, a panel is a 44px pill, the same as a bar.
  `panels.ts` is the implementation.
  In a lane, panels **conform to each other**: they all take the lane's
  width (its widest panel's). A person sizes **height only**: drag a
  panel's bottom edge; double-click that edge to give the height back.
  Never the width (owner, Dec 16).
- **Icons name themselves.** Every icon-only control (toolbar buttons,
  panel tabs, eyes, the bottom chips) shows its name when the pointer rests
  on it: the name widens out of the icon's pill after a short rest
  (`namebubble.ts`, `nameOnDwell`), over its neighbours, and goes when the
  pointer leaves. No icon without a name to show, and no name typed out
  beside an icon that already has one (owner, Dec 16: "You hover over it,
  text, expansion").
- **Properties and Scene.** The right lane holds the **property editor**:
  every value of what is selected, its Shape nodes and Material nodes a
  click away. Beside it, merged as the next tab, is **Scene**: everything
  placed, in Walls, Fixtures and Items, each with an **eye** (hidden for
  looking only, not saved, and the engines leave it out); click to select,
  Ctrl or Shift click to pick several, or *Pick by material* to pick every
  piece wearing one. Drag the Scene tab out to place it anywhere, the left
  lane too. The left side is otherwise the library. Parenting is not shown
  (owner: "parenting ... not really").
- **Node editor.** One editor for every graph (CAD3T's `nodeeditor.ts`;
  SC3NE holds an exact copy, wrapped by `nodedock.ts`; r3mesher, being
  React, would build it from this spec). Drag a node by its title; drag dot
  to dot to link; click a link to cut it; drag the background to look
  around; wheel to zoom; letting go of a slider is one undo step. **N**
  calls it up for what is selected and puts it away again: a key, not only
  buttons. **Materials** (owner, Dec 16; SC3NE builds it first, the gold
  standard): one *material* node holds every setting of a material, as a
  Principled BSDF does and as the material property editor lists them, and
  every input of it that a picture can drive takes a *map* node. Each map
  node carries its own placement: tiling, offset, rotation and stretch, with
  a lock that keeps the picture's aspect. Names may change; these functions
  stay. The same in every app that has materials.
  **Sides of the window** (owner, Dec 16; the plan): the left side is the
  library, as now. The right side is the *property editor*: it shows
  whatever is selected, its properties and, below them, its nodes (the
  node editor opens from there, or with N).
  **Spaces** (owner, Dec 16; the plan, not built): two. *World* is the whole
  scene: sky, HDRI, sun, ground, land, water, sand, and the compositor.
  *Object* is what is selected: its *geometry* nodes (Blender's geometry
  nodes, as compatible as we can make them: their node names, sockets
  (Geometry, Mesh, Curve, Instances, fields) and order, so a Blender tree
  reads in; Mesh is one kind of data beside NURBS and curves from CAD3T's
  kernel; Subdivision first), and each of its materials as a node opened in
  place. A material stays one graph shared by everything wearing it. Never
  "make single user": a material on several things shows a pill, *On 12
  things*. The first change asks once, there: *Change all 12* or *Only this
  one*, and that answer holds for every change after it (it never asks
  again; the pill says which it is, *On all 12* or *Only here*, and a tap
  on it changes the answer or shows where else it is used). Beside it a
  floppy-disk button saves the material, and its menu *Save as* keeps it
  under a new name, in the library: the plain way to make a material its
  own, with one line under the pill saying so. Plain words, no setting,
  asked once at the moment it matters (owner: "a 3D software that is not
  annoying to use").
- **Dialog.** `--glass-solid`, radius `--r-lg`, 24px padding, title
  `--text-xl` semibold, actions bottom right (primary last). A dialog whose
  work shows on the model (an editor with a live preview) sits to the left
  with no tint behind it, so the model stays in view.

## Tabs, menus and checkboxes

SC3NE is the first implementation of these interaction rules for the suite.

- **Section tabs** use CAD3T's 26px pill with 8px inline padding, 2px gaps and medium 12px type. The active section uses the primary ink fill and contrasting foreground. Hover uses the recessed well. Keep a visible keyboard focus ring.
- **Menus** grow to fit their labels. When the window limits their width, wrap the text and let each row grow from its 32px minimum. Measure the completed menu before positioning it around its trigger. Keep at least 8px clear at the viewport edges.
- **Dialogs** grow with their content up to a readable line length and the available viewport. A short panel should open with all choices visible. When content exceeds the available height, scroll the content region and keep persistent actions within reach.
- **Scrollbars** appear on overflow. Use a thin system thumb in the theme's tertiary ink on a transparent track. Preserve wheel, trackpad and keyboard access.
- **Checkboxes** use a native input with a 16px rounded square, a 5px radius and a contrasting tick on the selected ink fill. The associated label is clickable. Preserve Space activation, focus visibility and the system checkbox in forced-colour mode.

## Tabs, menus and checkboxes

SC3NE is the first implementation of these interaction rules for the suite.

- **Section tabs** use CAD3T's 26px pill with 8px inline padding, 2px gaps and medium 12px type. The active section uses the primary ink fill and contrasting foreground. Hover uses the recessed well. Keep a visible keyboard focus ring.
- **Menus** grow to fit their labels. When the window limits their width, wrap the text and let each row grow from its 32px minimum. Measure the completed menu before positioning it around its trigger. Keep at least 8px clear at the viewport edges.
- **Dialogs** grow with their content up to a readable line length and the available viewport. A short panel should open with all choices visible. When content exceeds the available height, scroll the content region and keep persistent actions within reach.
- **Scrollbars** appear on overflow. Use a thin system thumb in the theme's tertiary ink on a transparent track. Preserve wheel, trackpad and keyboard access.
- **Checkboxes** use a native input with a 16px rounded square, a 5px radius and a contrasting tick on the selected ink fill. The associated label is clickable. Preserve Space activation, focus visibility and the system checkbox in forced-colour mode.

## Backdrop

The default behind a garment is **Studio**: soft grey with a lilac glow top
left and a peach glow bottom right. Same in both apps (`STUDIO_GLOWS` in
SC3NE's `viewer.ts`, `data-backdrop="studio"` in r3mesher). The others are
plain: white, grey, black. For judging a fabric's colour, use a plain one:
a tinted surround shifts how a colour reads.

## App icons

One family, so the three read as siblings in a taskbar (owner, Nov 25):

- A **white tile** filling the 1024 canvas (radius 227) with a `#d6d6d6`
  hairline (6 of 1024), so the edge holds on a white taskbar or Dock. The
  apps open white; so do their icons.
- On it, **one isometric cube outline**, the same hexagon in every app
  (about 710 by 820, centred), drawn in **110-px ink `#161616` lines** (owner, Dec 6: "much thicker", then 120 so they look as heavy as r3mesher's, then 10 lighter; was 50). r3mesher's quad-mesh cube has twice the lines and uses 70, which carries the same black; an icon with that many lines inside may go lighter, by eye, to match. nois3 is not a 3D app: no hexagon, its own weight, 60, and a smooth burst of sound in ink over its opposite in grey `#a3a3a3` (the wave that cancels it), filling the height the hexagon takes (owner, Dec 6) (measured on the render, not
  only set in the file), round
  caps and joins, no fills, no colour.
- Each app says what it is with the lines inside the hexagon: SC3NE a room
  seen from inside (floor and corner), r3mesher a cube with every face split 2 by 2
  (a quad mesh, what it makes; owner, Dec 6, replacing a wireframe gem), CAD3T a solid block with its top-right edge rounded (solid modelling: a
  fillet). A new
  app keeps the hexagon and the line weight and changes only the inside.
- **Small sizes are drawn heavier, not shrunk** (owner, Dec 6: shrunk, the
  lines came out "way, way thinner"). A line is at least 2 px at 16, 2.5 at
  24, 3 at 32 and 3.5 at 44 to 50; `node design/small-icons.mjs` (in SC3NE)
  renders those sizes from the SVG and rebuilds `icon.ico`, after `npx
  tauri icon`.
- Check every icon at 16 and 32 px: one idea, readable at that size.
- Sources: SC3NE's, CAD3T's and nois3's `app/src-tauri/icons/icon-source.py`, r3mesher's `app/src-tauri/icon-source.py` (the
  shared geometry is the same few lines in each). Render to a 1024 PNG and run `npx tauri
  icon` for every size.

## Words

- Sentence case everywhere: "Bake normal map", not "Bake Normal Map".
- Labels are nouns or short verb phrases with no full stop. Hints under a
  control say what it does in a few plain words.
- Work in progress ends in an ellipsis character: "Loading garment…".
- The wordmarks are capitals, letterspaced, with a 3 for the E: SC3NE,
  R3MESHER. In running text the product names are written the same way the
  repositories are.

## Don't

- No colour for decoration, and no second accent.
- No red fills, no gradients on controls, no drop shadows on paper except
  a card's hover.
- No font sizes or weights outside the scale. 13.5px, 17px, 20px, and the
  450 and 550 weights fold into the nearest step.
- No pure black text and no pure white page.

## Open

- **Which glass recipe.** The tokens carry r3mesher's (flat fill, masked
  gradient rim, sheen). SC3NE's is a gradient fill with a border and an
  inset top edge, at 190% saturation and a 22px radius; r3mesher's panels
  are 26px. The tokens take r3mesher's recipe with SC3NE's 22px. Needs the
  owner's eye on both apps side by side.
- **The wordmark.** SC3NE sets it in Outfit at weight 700; r3mesher in its
  body font at 800. A drawn logotype is on the roadmap and would settle it.
- **Bar height.** SC3NE's top bar is 52px; r3mesher's floating bar moved to
  the tokens' 44px on Nov 22 (the Bar spec). SC3NE's is not reconciled.
- **SC3NE's stylesheet doesn't use the tokens yet.** r3mesher's does (Nov
  22). See `ROADMAP.md`.
- **Display numerals.** r3mesher's big read-outs (the ratio, the face count,
  the result's hero number) are 34, 40 and 44px, outside the type scale. They
  are local values at the top of its stylesheet until the scale gets a
  display step or they fold into `--text-2xl`.
## Changes

- **Dec 16 (4).** *Panels*: a lane's panels take one width; height is sized by the bottom edge (saved as `h`), never width. `dockable` takes `mergedWith`, to start merged with another panel. *Icons name themselves* written down as a rule. *Properties and Scene* (new, SC3NE). Not yet synced to CAD3T and r3mesher.
- **Dec 16 (3).** *Node editor*: a shared material asks *Change all* or *Only this one* once and keeps the answer; a floppy-disk save button with *Save as* makes a material its own; the right side becomes the property editor for the selection, holding its nodes; the left side stays the library (owner). Built since in SC3NE (ROADMAP, 16 Dec).
- **Dec 16 (2).** *Node editor*: the spaces are World and Object; materials open inside Object and stay shared; geometry nodes follow Blender's; shared materials ask *Change all* or *Only this one* in place of "make single user" (owner). The plan: nothing built yet.
- **Dec 16.** *Node editor* (new in Components): N calls it up and puts it away; materials are one material node with every setting, fed by map nodes that each carry tiling, offset, rotation and stretch with an aspect lock (owner). SC3NE builds it first; r3mesher has a note on its roadmap (branch `claude/nodes-note`). Not yet synced: `design/sync.mjs` waits for the hold on runs to end.
- **Dec 13 (3).** *Movable bar*: SC3NE's scene toolbar is one now (36px, tools 28, wells inset 4 with 24px tools and 16px icons, everything 4 apart, one grab line between what builds and what shows, 36 wide when docked left or right). No rule changed.
- **Dec 13 (2).** *Movable bar* (new): a bar that moves has no grip button; it is 36px tall, dragged by any empty part, and the divider between its groups is a grab line that swells into a darker pill under the pointer (owner's pick of seven looks and seven hover states, replacing the four dots). Built in CAD3T's select bar (`selectbar.ts`); SC3NE's scene toolbar still has the four dots and is to be redone. Whether such bars should move at all is still open (CAD3T PR 46).
- **Dec 13.** *Panels* (`panels.ts`): panels with an icon in their bar merge when one is dropped on another's bar: one panel, a tab per open member's icon (`.dock-tabs`, `.dock-tab`, `.grouped`, `.group-away`, `.merge-target`); drag a tab out or right-click it to separate. Saved per panel as `group` and `front`. A merged panel is as wide as its widest member on every tab (`--group-w`), so switching tabs never makes it jump. New in SC3NE only (`namebubble.ts`, not yet shared): an icon's name widens out of its pill after 450 ms of rest, over its neighbours. Not yet synced to CAD3T and r3mesher.
- **Dec 6 (2).** *App icons*: lines 80 of 1024, was 50 (owner: the icons read too thin, most of all small, as the badge on Explorer thumbnails). All three icons redrawn.
- **Dec 6 (8).** *App icons*: nois3 drops the hexagon: a sound wave and its grey opposite (owner's pick of six).
- **Dec 6 (7).** *App icons*: the 3D apps 10 lighter: SC3NE and CAD3T 110, r3mesher 70.
- **Dec 6 (6).** *App icons*: nois3, a different family from the 3D apps, gets its own 60-px weight and a burst of sound in the hexagon (owner's pick of eight).
- **Dec 6 (5).** *App icons*: SC3NE, CAD3T and nois3 at 120-px lines so they look as heavy as r3mesher's mesh cube (owner picked 120 of 80, 104, 120); r3mesher stays at 80. `design/small-icons.mjs` reads each drawing's own weight.
- **Dec 6 (4).** *App icons*: r3mesher's gem becomes a cube with a 2 by 2 quad mesh on every face (owner's pick of three).
- **Dec 6 (3).** *App icons*: sizes up to 50 px are drawn at their own size with heavier lines (2 px at 16, 3 at 32) instead of shrunk (`design/small-icons.mjs`).
- **Dec 6.** *Scroll thumb* gains white fades at the edges that have more
  to scroll to (SC3NE `scrollarea.ts`). Panel bars in SC3NE lose their title
  words: icons and the fold arrow, buttons as circles set in so their curves
  run parallel to the panel's corners. Synced to CAD3T and r3mesher on Dec 6 (with the icon change).
- **Nov 27.** *Row, Switch, Fold-out, Scroll thumb* added to Components,
  from r3mesher (owner, Nov 26: copy the remesher's UI, it "will become the
  standard"). SC3NE's settings that were checkboxes are switches.

- **Nov 25.** *App icons*: the three icons are one family, a white tile with
  the same isometric hexagon in 50-px ink lines (r3mesher's size and
  weight). SC3NE's room corner was redrawn to it; CAD3T's curve and control
  polygon became a block with a rounded top-right edge.

- **Nov 22 (2).** r3mesher builds *Panels* for React (`app/src/ui/panels.tsx`
  there, after `panels.ts`: the lanes write only data attributes and position
  styles, so React's class names can't undo them) and shows the *Window
  controls* with its native title bar gone. Nothing here changed.

- **Nov 22.** r3mesher moved onto the tokens: Geist, ink `#161616`, the blue
  focus ring and blue for "on" (switches were green), 14px body and 13px
  dense panels, 44px bars with 28px segmented wells inset 8 (*Corners nest*),
  Wire as a one-choice segmented control, dialogs to the spec. Added the
  *Selection bar* spec (SC3NE's selbar, now in r3mesher too) and the *Tabs,
  menus and checkboxes* rules (written in SC3NE's checkout on Nov 22). Copied
  into r3mesher with its `design-sync.json`.
- **Nov 22.** Axis colours (`--axis-x`, `--axis-y`, `--axis-z`) as tokens
  and in principle 3; specs for Mode bar and View gizmo; icon choices in a
  segmented control; the Bar spec names CAD3T's select bar (its gizmo bar is
  gone). From CAD3T's select bar and view gizmo.

- **Nov 20 (2).** The rule *Corners nest* (principle 6); specs for Bar,
  Window controls, Panels and Dialog; buttons are pills. Shared files and
  `design/sync.mjs` added so SC3NE's look and behaviour is copied, not
  re-made, in CAD3T and later apps. `panels.ts` became shared (its storage key
  comes from `<html data-app>`). CAD3T fixed its bar ends to the rule, shows
  the window controls in the browser too, and its panels now move, fold and
  snap like SC3NE's.

- **Nov 20.** CAD3T joins, with an identical `tokens.css`. It draws buttons,
  inputs and segmented controls as pills (the owner's standing look) where the
  Button spec above says `--r-sm`; that spec should follow.

- **Nov 16.** First version, from a comparison of SC3NE `app/src/styles.css`
  and r3mesher `app/src/styles.css` on branch `claude/nifty-bardeen-bb0dlz`.
