import { expect, test } from "vite-plus/test"

import { readLayout } from "./kanata.ts"

const config = `
;; a comment (with parens)
(defcfg macos-dev-names-include ("Apple Internal Keyboard / Trackpad"))
(defsrc caps fn lctl h , spc)
(defalias cap (tap-hold-release 200 200 esc (layer-while-held nav)))
(deflayer base @cap lctl fn h , spc)
(deflayer nav _ _ _ left home caps)
`

test("reads remaps and the hold layer", () => {
  expect(readLayout(config)).toEqual({
    remaps: [
      ["fn", "lctl"],
      ["lctl", "fn"],
    ],
    hold: {
      key: "caps",
      tap: "esc",
      layer: [
        ["h", "left"],
        [",", "home"],
        ["spc", "caps"],
      ],
    },
  })
})

test("refuses config it would draw wrongly", () => {
  expect(() => readLayout(config + "(defchords x 50)")).toThrow("defchords")
  expect(() => readLayout(config.replace("h , spc)", "(multi a b) , spc)"))).toThrow("multi")
})
