# keys

My Corne keymap (VIA firmware), edited with [Remap](https://remap-keys.app/configure) and practised on [keybr.com](https://keybr.com/).

Grey keys are unassigned, `▽` uses the layer below, and blue text is what a key does when held.

## MacBook built-in keyboard

![MacBook keyboard](layout/macbook.svg)

- **Tap Caps Lock** for Escape.
- **Hold Caps Lock** and press H J K L for ← ↓ ↑ →, M for End, `,` for Home.
- **Hold Caps Lock + Space** to turn real Caps Lock on or off.
- **Fn and Control are swapped.**

The arrows, End and Home sit on the same letters as the Corne's layer 2. The config is [`kanata.kbd`](https://github.com/tifandotme/dotfiles/blob/master/dot_config/kanata/kanata.kbd) in my dotfiles.

The sections below are the Corne.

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
vp install
vp run dump
```
