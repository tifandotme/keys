# keys

My Corne keymap (VIA firmware), edited with [Remap](https://remap-keys.app/configure) and practised on [keybr.com](https://keybr.com/).

Grey keys are unassigned, `▽` uses the layer below, and blue text is what a key does when held.

## Layer 0: base

![Layer 0](layout/layer-0.svg)

## Layer 1: symbols and numpad (hold Space)

![Layer 1](layout/layer-1.svg)

## Layer 2: brackets and navigation (hold Enter)

![Layer 2](layout/layer-2.svg)

## Layer 3: shortcuts and media (hold Tab or Bspc)

![Layer 3](layout/layer-3.svg)

## Update after changing the keymap

Plug in the Corne over USB, then run:

```sh
mise install
bun install
mise run dump
```
