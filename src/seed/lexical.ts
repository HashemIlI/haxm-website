/** Minimal Lexical JSON builder for seeding rich-text pages. */
type Node = Record<string, unknown>

const text = (t: string, format = 0): Node => ({ type: 'text', text: t, format, detail: 0, mode: 'normal', style: '', version: 1 })

const base = { direction: null, format: '', indent: 0, version: 1 }

export const p = (t: string): Node => ({ ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: [text(t)] })
export const h = (t: string, tag: 'h2' | 'h3' = 'h2'): Node => ({ ...base, type: 'heading', tag, children: [text(t)] })
export const ul = (items: string[]): Node => ({
  ...base,
  type: 'list',
  listType: 'bullet',
  start: 1,
  tag: 'ul',
  children: items.map((t, i) => ({ ...base, type: 'listitem', value: i + 1, children: [text(t)] })),
})

export const doc = (children: Node[]) => ({ root: { ...base, type: 'root', children } })
