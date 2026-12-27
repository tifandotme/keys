import { label } from "./keycodes.ts";

const SIZE = 56;
const GAP = 4;
// Column stagger of the left half, outer pinky to inner index.
const STAGGER = [22, 22, 8, 0, 8, 12];

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The matrix is 8 rows by 6 columns: rows 0-3 left, 4-7 right. The right half
// is wired mirrored (column 0 is outermost). Rows 3 and 7 hold thumbs in 3-5.
export function layerSvg(layer: number[][], title: string): string {
  const keys: string[] = [];
  const draw = (code: number, x: number, y: number) => {
    const { tap, hold } = label(code);
    const size = tap.length > 5 ? 10 : tap.length > 2 ? 13 : 18;
    keys.push(
      `<rect x="${x}" y="${y}" width="${SIZE}" height="${SIZE}" rx="7" fill="${code ? "#fff" : "#eaeef2"}" stroke="#8c959f"/>`,
      `<text x="${x + SIZE / 2}" y="${y + (hold ? 30 : 35)}" font-size="${size}">${escape(tap)}</text>`,
    );
    if (hold)
      keys.push(
        `<text x="${x + SIZE / 2}" y="${y + 48}" font-size="11" fill="#0969da">${escape(hold)}</text>`,
      );
  };
  const step = SIZE + GAP;
  const left = 12;
  const right = left + 7 * step;
  const top = 36;
  for (let column = 0; column < 6; column++) {
    for (let row = 0; row < 3; row++) {
      const y = top + row * step + STAGGER[column]!;
      draw(layer[row]![column]!, left + column * step, y);
      draw(layer[row + 4]![column]!, right + (5 - column) * step, y);
    }
  }
  [3, 4, 5].forEach((column, i) => {
    const y = top + 3 * step + 14 + i * 8;
    draw(layer[3]![column]!, left + (3.5 + i) * step, y);
    draw(layer[7]![column]!, right + (1.5 - i) * step, y);
  });
  const width = right + 6 * step - GAP + left;
  const height = top + 4 * step + 46;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="-apple-system, Segoe UI, sans-serif" text-anchor="middle" fill="#1f2328">`,
    `<rect width="${width}" height="${height}" rx="10" fill="#f6f8fa"/>`,
    `<text x="${width / 2}" y="24" font-size="15" font-weight="600">${escape(title)}</text>`,
    ...keys,
    "</svg>",
    "",
  ].join("\n");
}
