// Reads the small part of kanata's config format the MacBook layout uses, and
// throws on anything else so the cheatsheet is never silently wrong.
type Form = string | Form[]

export type Layout = {
  // Source keys that always send something else, as [key, action].
  remaps: [string, string][]
  // The one tap-hold key, and what other keys send while it is held.
  hold?: { key: string; tap: string; layer: [string, string][] }
}

function parse(source: string): Form[] {
  const tokens = source.replace(/#\|[\s\S]*?\|#|;;.*/g, "").match(/"[^"]*"|[()]|[^\s()"]+/g) ?? []
  const stack: Form[][] = [[]]
  for (const token of tokens) {
    if (token === "(") stack.push([])
    else if (token === ")") {
      const list = stack.pop()!
      stack.at(-1)!.push(list)
    } else stack.at(-1)!.push(token)
  }
  return stack[0]!
}

const unsupported = (what: unknown): never => {
  throw new Error(`Unsupported kanata config, update src/kanata.ts: ${JSON.stringify(what)}`)
}
const atom = (form: Form | undefined) => (typeof form === "string" ? form : unsupported(form))

export function readLayout(source: string): Layout {
  let keys: Form[] = []
  const aliases = new Map<string, Form>()
  const layers: Form[][] = []
  for (const form of parse(source)) {
    if (!Array.isArray(form)) unsupported(form)
    const [head, ...rest] = form as Form[]
    if (head === "defsrc") keys = rest
    else if (head === "deflayer") layers.push(rest)
    else if (head === "defalias")
      for (let i = 0; i < rest.length; i += 2) aliases.set(`@${atom(rest[i])}`, rest[i + 1]!)
    else if (head !== "defcfg") unsupported(head)
  }

  const [base, ...others] = layers
  if (!base) unsupported("no deflayer")
  const layout: Layout = { remaps: [] }
  let layerName: string | undefined
  keys.map(atom).forEach((key, i) => {
    const action = atom(base![i + 1])
    if (!action.startsWith("@")) {
      if (action !== "_" && action !== key) layout.remaps.push([key, action])
      return
    }
    const alias = aliases.get(action)
    if (!Array.isArray(alias) || !String(alias[0]).startsWith("tap-hold") || layout.hold)
      unsupported(alias)
    const [, , , tap, held] = alias as Form[]
    if (!Array.isArray(held) || held[0] !== "layer-while-held") unsupported(held)
    layerName = atom((held as Form[])[1])
    layout.hold = { key, tap: atom(tap), layer: [] }
  })

  for (const [name, ...actions] of others) {
    if (name !== layerName) unsupported(name)
    keys.map(atom).forEach((key, i) => {
      const action = atom(actions[i])
      if (action !== "_") layout.hold!.layer.push([key, action])
    })
  }
  return layout
}
