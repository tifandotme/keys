// Draws the MacBook built-in keyboard cheatsheet. The layout is copied by hand from
// dot_config/kanata/kanata.kbd in tifandotme/dotfiles.
import { writeFileSync } from "node:fs"

const UNIT = 52
const HOLD = "#0969da"
const SWAPPED = "#bc4c00"

// Physical keys without the function row, as [printed label, width in key units].
type Key = [name: string, width?: number]
const keys = (names: string): Key[] => names.split(" ").map((name) => [name])
const rows: Key[][] = [
  [...keys("` 1 2 3 4 5 6 7 8 9 0 - ="), ["delete", 1.5]],
  [["tab", 1.5], ...keys("Q W E R T Y U I O P [ ] \\")],
  [["caps lock", 1.75], ...keys("A S D F G H J K L ; '"), ["return", 1.75]],
  [["shift", 2.25], ...keys("Z X C V B N M , . /"), ["shift", 2.25]],
  [
    ["fn"],
    ["control"],
    ["option"],
    ["command", 1.25],
    ["space", 5.5],
    ["command", 1.25],
    ["option"],
  ],
]

// What a changed key does, keyed by its printed label.
const changes: Record<string, { does: string; color: string }> = {
  "caps lock": { does: "hold", color: HOLD },
  H: { does: "←", color: HOLD },
  J: { does: "↓", color: HOLD },
  K: { does: "↑", color: HOLD },
  L: { does: "→", color: HOLD },
  M: { does: "End", color: HOLD },
  ",": { does: "Home", color: HOLD },
  space: { does: "Caps Lock on / off", color: HOLD },
  fn: { does: "Control", color: SWAPPED },
  control: { does: "Fn", color: SWAPPED },
}

const text = (x: number, y: number, size: number, fill: string, value: string) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}">${value}</text>`

const shapes: string[] = []
rows.forEach((row, r) => {
  let x = 12
  const y = 36 + r * UNIT
  for (const [name, units = 1] of row) {
    const width = units * UNIT - 4
    const middle = x + width / 2
    const change = changes[name]
    shapes.push(
      `<rect x="${x}" y="${y}" width="${width}" height="48" rx="7" fill="${change ? "#fff" : "#eaeef2"}" stroke="${change?.color ?? "#d0d7de"}" stroke-width="${change ? 2 : 1}"/>`,
    )
    if (name === "caps lock") {
      shapes.push(
        text(middle, y + 21, 15, "#1f2328", "tap: Esc"),
        text(middle, y + 39, 13, HOLD, "hold: blue keys"),
      )
    } else if (change) {
      shapes.push(
        text(middle, y + 15, 10, "#656d76", name),
        text(
          middle,
          y + 37,
          change.does.length > 4 ? 13 : change.does.length > 2 ? 15 : 19,
          change.color,
          change.does,
        ),
      )
    } else {
      shapes.push(text(middle, y + 29, 13, "#8c959f", name))
    }
    x += units * UNIT
  }
})

const width = 14.5 * UNIT + 20
const height = 36 + rows.length * UNIT + 36
writeFileSync(
  "layout/macbook.svg",
  [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="-apple-system, Segoe UI, sans-serif" text-anchor="middle">`,
    `<rect width="${width}" height="${height}" rx="10" fill="#f6f8fa"/>`,
    text(width / 2, 24, 15, "#1f2328", "MacBook built-in keyboard"),
    ...shapes,
    text(width / 2 - 140, height - 13, 13, HOLD, "Blue: while holding Caps Lock"),
    text(width / 2 + 140, height - 13, 13, SWAPPED, "Orange: swapped, always"),
    "</svg>",
    "",
  ].join("\n"),
)
console.log("Wrote layout/macbook.svg")
