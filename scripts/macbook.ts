// Draws the MacBook built-in keyboard cheatsheet from the installed kanata config,
// which tifandotme/dotfiles manages.
import { readFileSync, writeFileSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"

import { readLayout } from "../src/kanata.ts"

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

// kanata key names that differ from the printed label or need a nicer one.
const printed: Record<string, string> = {
  caps: "caps lock",
  lctl: "control",
  lsft: "shift",
  lalt: "option",
  lmet: "command",
  spc: "space",
  tab: "tab",
  ret: "return",
  bspc: "delete",
  grv: "`",
}
const shown: Record<string, string> = {
  esc: "Esc",
  lctl: "Control",
  fn: "Fn",
  left: "←",
  down: "↓",
  up: "↑",
  rght: "→",
  end: "End",
  home: "Home",
  caps: "Caps Lock on / off",
}

const keyName = (key: string) => {
  const name = printed[key] ?? (key.length === 1 ? key.toUpperCase() : key)
  if (!rows.flat().some(([label]) => label === name)) throw new Error(`No drawn key for ${key}`)
  return name
}
const title = (name: string) => name.replace(/\b[a-z]/g, (letter) => letter.toUpperCase())

const config = join(homedir(), ".config/kanata/kanata.kbd")
const { remaps, hold } = readLayout(readFileSync(config, "utf8"))
const changes = new Map<string, { does: string; color: string }>()
const change = (key: string, does: string, color: string) => {
  const name = keyName(key)
  if (changes.has(name)) throw new Error(`${name} changes twice, update scripts/macbook.ts`)
  changes.set(name, { does: shown[does] ?? does, color })
}
for (const [key, action] of remaps) change(key, action, SWAPPED)
for (const [key, action] of hold?.layer ?? []) change(key, action, HOLD)
if (hold) change(hold.key, hold.tap, HOLD)
const holdName = hold && keyName(hold.key)

const text = (x: number, y: number, size: number, fill: string, value: string) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}">${value}</text>`

const shapes: string[] = []
rows.forEach((row, r) => {
  let x = 12
  const y = 36 + r * UNIT
  for (const [name, units = 1] of row) {
    const width = units * UNIT - 4
    const middle = x + width / 2
    const changed = changes.get(name)
    shapes.push(
      `<rect x="${x}" y="${y}" width="${width}" height="48" rx="7" fill="${changed ? "#fff" : "#eaeef2"}" stroke="${changed?.color ?? "#d0d7de"}" stroke-width="${changed ? 2 : 1}"/>`,
    )
    if (name === holdName) {
      shapes.push(
        text(middle, y + 21, 15, "#1f2328", `tap: ${changed!.does}`),
        text(middle, y + 39, 13, HOLD, "hold: blue keys"),
      )
    } else if (changed) {
      shapes.push(
        text(middle, y + 15, 10, "#656d76", name),
        text(
          middle,
          y + 37,
          changed.does.length > 4 ? 13 : changed.does.length > 2 ? 15 : 19,
          changed.color,
          changed.does,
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
    text(
      width / 2 - 140,
      height - 13,
      13,
      HOLD,
      hold ? `Blue: while holding ${title(holdName!)}` : "",
    ),
    text(width / 2 + 140, height - 13, 13, SWAPPED, "Orange: remapped, always"),
    "</svg>",
    "",
  ].join("\n"),
)
console.log("Wrote layout/macbook.svg")
