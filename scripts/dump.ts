import { writeFileSync } from "node:fs";
import HID from "node-hid";
import { label } from "../src/keycodes.ts";
import { layerSvg } from "../src/svg.ts";

const ROWS = 8;
const COLUMNS = 6;

const info = HID.devices().find((d) => d.vendorId === 0x4653 && d.usagePage === 0xff60);
if (!info?.path) throw new Error("Corne not found. Plug it in over USB and try again.");
const device = new HID.HID(info.path);

// VIA raw HID: 32-byte reports, the reply echoes the command id.
function query(...bytes: number[]): number[] {
  device.write([0, ...bytes, ...Array(32 - bytes.length).fill(0)]);
  const reply = device.readTimeout(1000);
  if (reply[0] !== bytes[0]) throw new Error("No VIA reply. Close Remap and try again.");
  return reply;
}

const layerCount = query(0x11)[1]!;
const total = layerCount * ROWS * COLUMNS * 2;
const bytes: number[] = [];
while (bytes.length < total) {
  const size = Math.min(28, total - bytes.length);
  const offset = bytes.length;
  bytes.push(...query(0x12, offset >> 8, offset & 0xff, size).slice(4, 4 + size));
}
device.close();

const layers = Array.from({ length: layerCount }, (_, l) =>
  Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLUMNS }, (_, c) => {
      const i = ((l * ROWS + r) * COLUMNS + c) * 2;
      return (bytes[i]! << 8) | bytes[i + 1]!;
    }),
  ),
);

const describe = (code: number) => {
  const { tap, hold } = label(code);
  return `${code.toString(16).padStart(4, "0")} ${hold ? `${tap}/${hold}` : tap}`.trim();
};
writeFileSync(
  "layout/keymap.json",
  JSON.stringify(
    layers.map((layer) => layer.map((row) => row.map(describe))),
    null,
    2,
  ) + "\n",
);
for (const [i, layer] of layers.entries())
  writeFileSync(`layout/layer-${i}.svg`, layerSvg(layer, `Layer ${i}`));
console.log(`Wrote ${layerCount} layers to layout/`);
