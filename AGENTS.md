# keys

Public repo for the keymap of my Corne (VIA firmware) and my typing practice.

- I edit the keymap in [Remap](https://remap-keys.app/configure) and practise on [keybr.com](https://keybr.com/).
- The board is the source of truth. `layout/` is a snapshot: run `mise run dump` with the Corne plugged in before reasoning about the current keymap.
- Read from the board freely. Write to it, or flash it, only when I ask.
- keybr exports (profile page, "Download data") go in the gitignored `keybr/`: keep practice history out of this public repo.
- `layout/remap-cheatsheet.pdf` is a manual Remap export and can lag behind the board.
- When layer roles change, update the headings in `README.md`.

Run `mise run check` before committing.
