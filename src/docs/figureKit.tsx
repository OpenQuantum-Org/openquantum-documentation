/** Palette, fonts and drawing helpers shared by the interactive and static figures. */

export const TEXT = '#FFFAF3'
export const SUB = '#BABBB7'
export const CRIMSON = '#89161A'
export const ORANGE = '#D8491D'
export const NUTMEG = '#C59B89'
export const GRID = 'rgba(245, 242, 235, 0.14)'

export type Pt = { x: number; y: number }

export const toPath = (pts: Pt[]) =>
  pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ')

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

// Math is set in KaTeX's fonts (loaded with katex.min.css) so symbols in the
// figures match the equations in the surrounding text; prose stays in Geist.
export const MATH = { fontFamily: 'KaTeX_Math, serif', fontStyle: 'italic' } as const
export const MAIN = { fontFamily: 'KaTeX_Main, serif' } as const

/** A photon drawn as a wave packet along +x, starting at the origin. */
export function squiggle(len: number, waves: number, amp: number) {
  const pts: Pt[] = []
  for (let i = 0; i <= 90; i++) {
    const t = i / 90
    pts.push({ x: t * len, y: amp * Math.sin(2 * Math.PI * waves * t) * Math.sin(Math.PI * t) ** 0.6 })
  }
  return toPath(pts)
}

export function arrowHead(id: string, color: string) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill={color} />
    </marker>
  )
}
