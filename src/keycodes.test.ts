import { expect, test } from "vite-plus/test";
import { label } from "./keycodes.ts";

test("decodes each kind of QMK keycode", () => {
  expect(label(0x0014)).toEqual({ tap: "Q" });
  expect(label(0x021f)).toEqual({ tap: "@" });
  expect(label(0x0914)).toEqual({ tap: "⌃⌘Q" });
  expect(label(0x2104)).toEqual({ tap: "A", hold: "⌃" });
  expect(label(0x340f)).toEqual({ tap: "L", hold: "⌥" });
  expect(label(0x432b)).toEqual({ tap: "Tab", hold: "L3" });
  expect(label(0x7e00)).toEqual({ tap: "7e00" });
});
