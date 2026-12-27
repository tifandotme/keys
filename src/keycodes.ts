// QMK 16-bit keycodes to labels. An unknown code is shown as its hex value.
export type Label = { tap: string; hold?: string };

const basic: Record<number, string> = {};
const add = (start: number, names: string) =>
  names.split(" ").forEach((name, i) => (basic[start + i] = name));
add(0x04, "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z 1 2 3 4 5 6 7 8 9 0");
add(0x28, "Enter Esc Bspc Tab Space - = [ ] \\");
add(0x33, "; ' ` , . / Caps F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12");
add(0x46, "PrtSc ScrLk Pause Ins Home PgUp Del End PgDn → ← ↓ ↑");
add(0x53, "NumLk KP/ KP* KP- KP+ KPEnt KP1 KP2 KP3 KP4 KP5 KP6 KP7 KP8 KP9 KP0 KP.");
add(0x7f, "Mute Vol+ Vol-");
add(0xa8, "Mute Vol+ Vol- Next Prev Stop Play");
add(0xbd, "Bri+ Bri-");
add(0xc1, "Mission Launchpad");
add(0xe0, "⌃ ⇧ ⌥ ⌘ ⌃ ⇧ ⌥ ⌘");

const shifted: Record<string, string> = Object.fromEntries(
  "`1234567890-=[]\\;',./".split("").map((key, i) => [key, '~!@#$%^&*()_+{}|:"<>?'[i]!]),
);

// Bit 0x10 marks the right-hand modifier, which is labelled like the left one.
const mods = (bits: number) => ["⌃", "⇧", "⌥", "⌘"].filter((_, i) => bits & (1 << i)).join("");

const hex = (code: number) => code.toString(16).padStart(4, "0");

export function label(code: number): Label {
  if (code === 0x0000) return { tap: "" };
  if (code === 0x0001) return { tap: "▽" };
  if (code <= 0x00ff) return { tap: basic[code] ?? hex(code) };
  const key = label(code & 0xff).tap;
  const bits = (code >> 8) & 0x1f;
  if (code <= 0x1fff) {
    const symbol = (bits & 0x0f) === 2 ? shifted[key] : undefined;
    return { tap: symbol ?? mods(bits) + key };
  }
  if (code <= 0x3fff) return { tap: key, hold: mods(bits) };
  if (code <= 0x4fff) return { tap: key, hold: `L${(code >> 8) & 0x0f}` };
  if (code >= 0x5220 && code <= 0x523f) return { tap: `L${code & 0x1f}`, hold: "hold" };
  return { tap: hex(code) };
}
