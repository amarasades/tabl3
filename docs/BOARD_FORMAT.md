# Tabl3 board format

Every board is one plain JSON file named `<id>.tabl3.json`. Pictures sit next to it in `assets/`.
People edit boards in the app; Claude (or any other AI) can read and write the same files directly.
The app notices when the open board's file changes on disk and reloads it within about two seconds.

```json
{
 "format": "tabl3",
 "version": 1,
 "name": "Suit3 master board",
 "created": 1766239200000,
 "updated": 1766239200000,
 "items": [ ... ]
}
```

`created` and `updated` are milliseconds since 1970. `items` is a list; order does not matter, `z` does.

## Items

Every item has `id` (unique text, letters, digits, `-`, `_`), `type`, and `z` (stacking: higher is on top).
Everything except `link` also has `x`, `y`, `w`, `h` in board pixels. `y` grows downwards.

| type | what it is | extra fields |
|---|---|---|
| `sticky` | sticky note | `text`, `color`, `fs` (font size, default 18) |
| `text` | free text | `text`, `color` (`"ink"` = theme text colour), `fs` (default 24). Height follows the text. |
| `rect`, `ellipse` | shape with a label | `text`, `color` (fill) |
| `frame` | named area; moving it moves what is fully inside | `text` (title), `color` (`#ffffff` = plain) |
| `doc` | doc card with simple Markdown | `text`, `color` (tint, `#ffffff` = plain) |
| `swatch` | colour swatch | `color` (hex, the colour itself), `text` (its name) |
| `image` | picture | `file` (path relative to the boards folder, e.g. `assets/x.png`), or `src` (a data: URL), or `asset` (inside the claude.ai version) |
| `pen` | freehand stroke | `pts` ([[x,y],…] relative to the item, in the space `ow`×`oh`), `ow`, `oh`, `color`, `sw` (stroke width) |
| `link` | arrow between two items | `from`, `to` (item ids), `color` |

Colours are hex strings such as `#ffe066`, or `"ink"`. Note colours used by the palette:
`#ffe066` yellow, `#ffb36b` orange, `#ff9ec7` pink, `#c3a6ff` lilac, `#8ecbff` blue, `#8fe3b5` mint, `#ffffff` white, `#d9dce3` grey.

### Doc card Markdown

`#`, `##`, `###` headings, `- ` bullets, `1. ` numbered lists, `- [ ]` / `- [x]` checklist rows,
`**bold**`, `_italic_`, `` `code` ``, and `---` for a rule. Nothing else is interpreted; HTML is shown as text.

## Board list for the website

`boards/index.json` is a list of file names. The website copies those boards into a visitor's browser
the first time it sees them. Add a new board's file name there when it should appear on the site.

## Good habits when writing boards

- Keep ids stable when editing an item, so arrows (`link`) keep pointing at it.
- Put related things inside a `frame` and lay items on a loose grid (multiples of 10 look tidy).
- Default sizes: sticky 200×200, doc 340×260, swatch 160×190, frame 640×420.

## Portals and position locks

Any item except a connector can have two optional properties.

- `"portal": "design-colour"` points to a board ID in the current storage location. In folder mode this is the filename without `.tabl3.json`. A portal stores a reference, so changes to the destination appear on the next visit. Export both boards and preserve their filenames. Renaming a board in the app keeps its ID.
- `"locked": true` pins the position and size. Dragging, arrow keys and moving a surrounding frame leave it in place. Its content can still be edited, copied or deleted.

Select an item and choose the double oval **Portal to…**. Pick a board, then use **Enter** on the selection bar to visit it. The back button returns through the current trail. Opening a board from the menu starts a new trail. Use **Portal to…** to replace or remove a destination, including one that has been deleted. The padlock toggles the position lock.

## Single notes

A [Not3 file](https://github.com/amarasades/Not3/blob/main/FORMAT.md) carries one note. Use **Boards → Add .not3 notes** or drop the file on the canvas to insert a copy. The tag selects the colour. Long text becomes a scrollable document. A batch is one undo operation. An incoming transfer from the Not3 site asks for a destination before changing a board. The card follows the board’s existing storage and device access settings.
