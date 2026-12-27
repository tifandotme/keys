# keys

My Corne keymap (VIA firmware), edited with [Remap](https://remap-keys.app/configure) and practised on [keybr.com](https://keybr.com/).

## MacBook built-in keyboard

![MacBook keyboard](layout/macbook.svg)

Drawn from [`kanata.kbd`](https://github.com/tifandotme/dotfiles/blob/master/dot_config/kanata/kanata.kbd) in my dotfiles, the only place this layout is defined.

The sections below are the Corne. On it, grey keys are unassigned, `▽` uses the layer below, and blue text is what a key does when held.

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

## License

[MIT](LICENSE)
