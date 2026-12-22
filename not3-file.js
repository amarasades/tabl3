// Not3 v1 is one UTF-8 JSON note. Only portable fields cross the file boundary.
const Not3File = (() => {
  const palette = {
    Project: "#ffe066",
    Ideas: "#c3a6ff",
    Personal: "#8fe3b5",
    Work: "#8ecbff",
    Design: "#ffb36b",
    General: "#ffffff",
  };

  function parse(source) {
    let data;
    try {
      data = JSON.parse(source.replace(/^\uFEFF/, ""));
    } catch {
      throw new Error("Couldn’t read this .not3 file.");
    }
    if (data?.format !== "not3") throw new Error("Choose a Not3 note.");
    if (data.version !== 1) throw new Error("Unsupported Not3 file version.");
    const { title, body, tag = "General", updatedAt } = data;
    if (typeof title !== "string" || typeof body !== "string" ||
        typeof tag !== "string" || !Object.hasOwn(palette, tag)) {
      throw new Error("Invalid Not3 title, body or tag.");
    }
    if (!title.trim() && !body.trim()) throw new Error("This note is empty.");
    if (updatedAt !== undefined &&
        (typeof updatedAt !== "string" || !Number.isFinite(Date.parse(updatedAt)))) {
      throw new Error("Invalid Not3 edit time.");
    }
    return { title, body, tag, time: updatedAt === undefined ? Date.now() : Date.parse(updatedAt) };
  }

  // This conversion is for the destination canvas only. Files carry no board data.
  function card(note, index = 0) {
    const title = note.title.trim();
    const text = [title, note.body].filter(Boolean).join("\n\n");
    const lines = text.split(/\r?\n/).reduce(
      (count, line) => count + Math.max(1, Math.ceil(line.length / 19)), 0,
    );
    const doc = lines > 8;
    return {
      id: "not3-" + (index + 1),
      type: doc ? "doc" : "sticky",
      x: (index % 3) * 380, y: Math.floor(index / 3) * 300,
      w: 340, h: 260, z: index + 1,
      color: palette[note.tag],
      text: doc && title ? "# " + text : text,
      ...(doc ? {} : { fs: 18 }),
    };
  }

  return { parse, card };
})();

if (typeof module !== "undefined") module.exports = Not3File;
