import type { ReactNode } from 'react'
import { arrowHead, CRIMSON, GRID, lerp, MAIN, MATH, NUTMEG, ORANGE, squiggle, SUB, TEXT, toPath, type Pt } from './figureKit'

/**
 * Static figures for the curriculum, drawn in the same style as the interactive
 * ones. Used from markdown as
 *   <docs-figure name="lasing-chain" caption="..."></docs-figure>
 */

const PANEL_FILL = 'rgba(255, 250, 243, 0.035)'

function Title({ x, y, children, anchor = 'start' }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fill={TEXT} fontSize="14" fontWeight="600" textAnchor={anchor}>
      {children}
    </text>
  )
}

function Label({
  x,
  y,
  children,
  color = SUB,
  anchor = 'start',
  size = 12,
}: {
  x: number
  y: number
  children: ReactNode
  color?: string
  anchor?: 'start' | 'middle' | 'end'
  size?: number
}) {
  return (
    <text x={x} y={y} fill={color} fontSize={size} textAnchor={anchor}>
      {children}
    </text>
  )
}

/** Sampled curve y = f(x) over [x0, x1], mapped through the given pixel transforms. */
function curve(f: (x: number) => number, x0: number, x1: number, X: (x: number) => number, Y: (y: number) => number, n = 200) {
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const x = lerp(x0, x1, i / n)
    pts.push({ x: X(x), y: Y(f(x)) })
  }
  return toPath(pts)
}

const gauss = (x: number, c: number, w: number) => Math.exp(-0.5 * ((x - c) / w) ** 2)

/* ------------------------------------------------------------------ *
 * Module 1
 * ------------------------------------------------------------------ */

function LasingChain() {
  const photon = squiggle(70, 3.5, 6)
  const gain = (x: number) => gauss(x, 0, 0.38)
  const SX = (x: number) => 600 + (x + 1) * 70
  const SY = (y: number) => 250 - y * 120
  return (
    <svg viewBox="0 0 760 320" role="img" aria-label="Stimulated emission, feedback in a resonator, and a single narrow lasing line">
      <defs>
        {arrowHead('lc-ah-sub', SUB)}
        {arrowHead('lc-ah-orange', ORANGE)}
        {arrowHead('lc-ah-nutmeg', NUTMEG)}
      </defs>

      {/* 1: stimulated emission */}
      <Title x={20} y={26}>1 · Stimulated emission</Title>
      <line x1={100} y1={90} x2={170} y2={90} stroke={TEXT} strokeWidth="2" />
      <line x1={100} y1={230} x2={170} y2={230} stroke={TEXT} strokeWidth="2" />
      <Label x={135} y={80} anchor="middle">excited</Label>
      <Label x={135} y={250} anchor="middle">ground</Label>
      <circle cx={135} cy={90} r="6" fill={NUTMEG} />
      <line x1={135} y1={98} x2={135} y2={222} stroke={NUTMEG} strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#lc-ah-nutmeg)" />
      <path d={photon} transform="translate(22 160)" fill="none" stroke={ORANGE} strokeWidth="2" markerEnd="url(#lc-ah-orange)" />
      <Label x={20} y={186}>photon in</Label>
      <path d={photon} transform="translate(150 151)" fill="none" stroke={ORANGE} strokeWidth="2" markerEnd="url(#lc-ah-orange)" />
      <path d={photon} transform="translate(150 169)" fill="none" stroke={ORANGE} strokeWidth="2" markerEnd="url(#lc-ah-orange)" />
      <Label x={176} y={136}>two photons out</Label>
      <Label x={20} y={284} size={11.5}>the copy has the same frequency,</Label>
      <Label x={20} y={300} size={11.5}>phase and direction</Label>

      <line x1={258} y1={160} x2={282} y2={160} stroke={SUB} strokeWidth="1.5" markerEnd="url(#lc-ah-sub)" />

      {/* 2: resonator */}
      <Title x={300} y={26}>2 · Feedback in a resonator</Title>
      <rect x={330} y={120} width={150} height={80} rx="6" fill={ORANGE} fillOpacity="0.1" stroke={ORANGE} strokeOpacity="0.5" />
      <Label x={405} y={225} anchor="middle">gain medium</Label>
      <line x1={310} y1={90} x2={310} y2={230} stroke={TEXT} strokeWidth="6" />
      <line x1={500} y1={90} x2={500} y2={230} stroke={TEXT} strokeWidth="3" strokeDasharray="10 4" />
      <Label x={310} y={252} anchor="middle">high reflector</Label>
      <Label x={500} y={252} anchor="middle">output coupler</Label>
      {[146, 160, 174].map((y, k) => (
        <line key={y} x1={k % 2 ? 494 : 316} y1={y} x2={k % 2 ? 316 : 494} y2={y} stroke={ORANGE} strokeWidth={1.5 + k} markerEnd="url(#lc-ah-orange)" />
      ))}
      <line x1={504} y1={160} x2={556} y2={160} stroke={ORANGE} strokeWidth="5" markerEnd="url(#lc-ah-orange)" />
      <Label x={405} y={56} anchor="middle">each round trip adds gain;</Label>
      <Label x={405} y={72} anchor="middle">part leaks out as the beam</Label>

      {/* 3: spectrum */}
      <Title x={600} y={26}>3 · One line wins</Title>
      <path d={curve(gain, -1, 1, SX, SY)} fill={NUTMEG} fillOpacity="0.12" stroke={NUTMEG} strokeWidth="1.8" />
      {Array.from({ length: 15 }, (_, k) => -0.98 + k * 0.14).map((x) => (
        <line key={x} x1={SX(x)} y1={SY(0)} x2={SX(x)} y2={SY(Math.abs(x - 0.02) < 0.05 ? 1.05 : 0.12)} stroke={Math.abs(x - 0.02) < 0.05 ? ORANGE : SUB} strokeWidth={Math.abs(x - 0.02) < 0.05 ? 3.5 : 1.2} />
      ))}
      <line x1={SX(-1)} y1={SY(0)} x2={SX(1) + 8} y2={SY(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#lc-ah-sub)" />
      <Label x={SX(1)} y={SY(0) + 18} anchor="end">frequency</Label>
      <Label x={SX(-1)} y={SY(0.55)} color={NUTMEG}>gain</Label>
      <Label x={SX(0.1)} y={SY(1.05) - 8} color={ORANGE}>lasing mode</Label>
      <Label x={SX(-1)} y={SY(0) + 36}>cavity modes compete</Label>
      <Label x={SX(-1)} y={SY(0) + 52}>for the same gain</Label>
    </svg>
  )
}

function DbrFeedback() {
  const fp = (x: number) => gauss(x, 0, 0.45)
  const L = { x0: 40, x1: 360 }
  const R = { x0: 420, x1: 740 }
  const base = 300
  const h = 92
  const LX = (x: number) => L.x0 + ((x + 1) / 2) * (L.x1 - L.x0)
  const RX = (x: number) => R.x0 + ((x + 1) / 2) * (R.x1 - R.x0)
  const Y = (y: number) => base - y * h
  const modes = Array.from({ length: 19 }, (_, k) => -0.9 + k * 0.1)
  // a Fabry-Perot diode shares power between several modes, and the split changes with time
  const fpHeights = modes.map((x, k) => fp(x) * (0.55 + 0.45 * Math.abs(Math.sin(k * 2.3))))
  const bragg = (x: number) => gauss(x, 0.1, 0.07)
  return (
    <svg viewBox="0 0 760 340" role="img" aria-label="A DBR diode with a gain section and a Bragg grating, and the spectrum with and without the grating">
      <defs>
        {arrowHead('dbr-ah-orange', ORANGE)}
        {arrowHead('dbr-ah-nutmeg', NUTMEG)}
        {arrowHead('dbr-ah-sub', SUB)}
      </defs>
      <Title x={40} y={24}>DBR diode: the grating is part of the chip</Title>
      {/* grating section */}
      <rect x={80} y={50} width={200} height={56} fill={NUTMEG} fillOpacity="0.08" stroke={GRID} />
      {Array.from({ length: 25 }, (_, k) => (
        <rect key={k} x={84 + k * 8} y={50} width={4} height={56} fill={NUTMEG} fillOpacity="0.35" />
      ))}
      {/* gain section */}
      <rect x={280} y={50} width={300} height={56} fill={ORANGE} fillOpacity="0.14" stroke={GRID} />
      <line x1={580} y1={46} x2={580} y2={110} stroke={TEXT} strokeWidth="2" />
      <line x1={290} y1={78} x2={570} y2={78} stroke={ORANGE} strokeWidth="2" strokeDasharray="6 4" />
      <line x1={584} y1={78} x2={700} y2={78} stroke={ORANGE} strokeWidth="5" markerEnd="url(#dbr-ah-orange)" />
      <Label x={180} y={124} anchor="middle" color={NUTMEG}>Bragg grating, period Λ</Label>
      <Label x={430} y={124} anchor="middle" color={ORANGE}>gain section (driven by the current)</Label>
      <Label x={584} y={124}>output facet</Label>
      <Label x={706} y={82}>beam</Label>
      <line x1={270} y1={140} x2={110} y2={140} stroke={NUTMEG} strokeWidth="1.6" markerStart="url(#dbr-ah-nutmeg)" />
      <Label x={110} y={158} color={NUTMEG}>
        reflects only λ ≈ 2<tspan style={MATH}>n</tspan>
        <tspan fontSize="9" dy="3">eff</tspan>
        <tspan dy="-3">Λ back into the gain</tspan>
      </Label>

      {/* spectra */}
      <Title x={L.x0} y={196}>Without a grating: several modes share the gain</Title>
      <path d={curve(fp, -1, 1, LX, Y)} fill="none" stroke={NUTMEG} strokeWidth="1.4" strokeDasharray="5 4" />
      {modes.map((x, k) => (
        <line key={x} x1={LX(x)} y1={Y(0)} x2={LX(x)} y2={Y(fpHeights[k])} stroke={TEXT} strokeWidth="2.2" />
      ))}
      <line x1={L.x0} y1={Y(0)} x2={L.x1 + 8} y2={Y(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#dbr-ah-sub)" />
      <Label x={L.x1} y={Y(0) + 18} anchor="end">frequency</Label>

      <Title x={R.x0} y={196}>With the grating: one mode, ~1 MHz wide</Title>
      <path d={curve(bragg, -1, 1, RX, Y)} fill={NUTMEG} fillOpacity="0.12" stroke={NUTMEG} strokeWidth="1.6" />
      {modes.map((x) => (
        <line key={x} x1={RX(x)} y1={Y(0)} x2={RX(x)} y2={Y(Math.abs(x - 0.1) < 0.01 ? 1 : 0.05)} stroke={Math.abs(x - 0.1) < 0.01 ? ORANGE : SUB} strokeWidth={Math.abs(x - 0.1) < 0.01 ? 3.5 : 1.4} />
      ))}
      <line x1={R.x0} y1={Y(0)} x2={R.x1 + 8} y2={Y(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#dbr-ah-sub)" />
      <Label x={R.x1} y={Y(0) + 18} anchor="end">frequency</Label>
      <Label x={RX(0.28)} y={Y(0.62)} color={NUTMEG}>grating reflectivity</Label>
      <Label x={RX(-1)} y={Y(0.62)}>side modes:</Label>
      <Label x={RX(-1)} y={Y(0.62) + 16}>30–40 dB down</Label>
    </svg>
  )
}

// Same illustrative DBR coefficients as the Module 1 mode explorer (GHz per K and per mA).
const TM = { modeT: -34.5, braggT: -29.6, modeI: -1.5, braggI: -0.5, fsr: 30, rb: 45 }

function TuningMap() {
  const X0 = 90
  const X1 = 560
  const Y0 = 40
  const Y1 = 300
  const TX = (T: number) => X0 + ((T - 20) / 10) * (X1 - X0)
  const IY = (I: number) => Y1 - ((I - 60) / 120) * (Y1 - Y0)
  // Mode m wins while (Bragg - mode shift)/FSR rounds to m; its edges are lines in (T, I).
  const relRate = { T: TM.braggT - TM.modeT, I: TM.braggI - TM.modeI } // 4.9 GHz/K, 1.0 GHz/mA
  const edgeI = (k: number, T: number) => 120 + (TM.fsr * (k + 0.5) - relRate.T * (T - 25)) / relRate.I
  const bands = []
  for (let k = -5; k <= 4; k++) {
    const pts = [
      { x: TX(20), y: IY(edgeI(k - 1, 20)) },
      { x: TX(30), y: IY(edgeI(k - 1, 30)) },
      { x: TX(30), y: IY(edgeI(k, 30)) },
      { x: TX(20), y: IY(edgeI(k, 20)) },
    ]
    bands.push({ k, d: toPath(pts) + ' Z' })
  }
  // Where mode m sits on the Rb line: 30 m + modeT dT + modeI dI = 45.
  const rbI = (m: number, T: number) => 120 + (TM.rb - TM.fsr * m - TM.modeT * (T - 25)) / TM.modeI
  const rbSegments = bands.map(({ k }) => {
    const pts: Pt[] = []
    for (let i = 0; i <= 80; i++) {
      const T = lerp(20, 30, i / 80)
      const I = rbI(k, T)
      if (I > edgeI(k - 1, T) && I < edgeI(k, T) && I >= 60 && I <= 180) pts.push({ x: TX(T), y: IY(I) })
    }
    return pts
  })
  // the starting point: the middle of the longest stretch of Rb line inside one band
  const longest = rbSegments.reduce((a, b) => (b.length > a.length ? b : a))
  const pick = longest[Math.floor(longest.length / 2)]
  return (
    <svg viewBox="0 0 760 350" role="img" aria-label="Map of current and temperature showing single-mode regions separated by mode hops, the Rb line, and a chosen operating point">
      <defs>
        <clipPath id="tm-clip">
          <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} />
        </clipPath>
        {arrowHead('tm-ah-sub', SUB)}
      </defs>
      <Title x={X0} y={24}>Tuning map: which cavity mode lases</Title>
      <g clipPath="url(#tm-clip)">
        {bands.map(({ k, d }) => (
          <path key={k} d={d} fill={k % 2 ? NUTMEG : ORANGE} fillOpacity={k % 2 ? 0.16 : 0.07} />
        ))}
        {bands.map(({ k }) => (
          <line key={k} x1={TX(20)} y1={IY(edgeI(k, 20))} x2={TX(30)} y2={IY(edgeI(k, 30))} stroke={CRIMSON} strokeWidth="9" strokeOpacity="0.35" />
        ))}
        {bands.map(({ k }) => (
          <line key={k} x1={TX(20)} y1={IY(edgeI(k, 20))} x2={TX(30)} y2={IY(edgeI(k, 30))} stroke={CRIMSON} strokeWidth="1.6" />
        ))}
        {rbSegments.map((pts, i) => (pts.length > 1 ? <path key={i} d={toPath(pts)} fill="none" stroke={TEXT} strokeWidth="2" strokeDasharray="5 4" /> : null))}
      </g>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="none" stroke={GRID} />
      <circle cx={pick.x} cy={pick.y} r="7" fill={ORANGE} stroke="#181818" strokeWidth="2" />
      {[20, 22, 24, 26, 28, 30].map((t) => (
        <text key={t} x={TX(t)} y={Y1 + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
          {t}
        </text>
      ))}
      {[60, 90, 120, 150, 180].map((t) => (
        <text key={t} x={X0 - 8} y={IY(t) + 4} fill={SUB} fontSize="11" textAnchor="end" style={MAIN}>
          {t}
        </text>
      ))}
      <Label x={(X0 + X1) / 2} y={Y1 + 34} anchor="middle">temperature (°C)</Label>
      <text x={X0 - 46} y={(Y0 + Y1) / 2} fill={SUB} fontSize="12" textAnchor="middle" transform={`rotate(-90 ${X0 - 46} ${(Y0 + Y1) / 2})`}>
        current (mA)
      </text>

      {/* legend */}
      <rect x={590} y={52} width={22} height={14} fill={ORANGE} fillOpacity="0.12" stroke={GRID} />
      <Label x={620} y={63}>one stable mode</Label>
      <line x1={590} y1={92} x2={612} y2={92} stroke={CRIMSON} strokeWidth="9" strokeOpacity="0.35" />
      <line x1={590} y1={92} x2={612} y2={92} stroke={CRIMSON} strokeWidth="1.6" />
      <Label x={620} y={96}>mode hop: avoid</Label>
      <line x1={590} y1={124} x2={612} y2={124} stroke={TEXT} strokeWidth="2" strokeDasharray="5 4" />
      <Label x={620} y={128}>on the Rb-85 D2 line</Label>
      <circle cx={601} cy={156} r="6" fill={ORANGE} />
      <Label x={620} y={160}>starting point:</Label>
      <Label x={620} y={176}>on the line, mid-band</Label>
      <Label x={590} y={220} size={11.5}>Each band is one cavity mode.</Label>
      <Label x={590} y={236} size={11.5}>Inside it the laser tunes</Label>
      <Label x={590} y={252} size={11.5}>smoothly; at the edges it hops.</Label>
      <Label x={590} y={290} size={10.5}>Illustrative coefficients, as in</Label>
      <Label x={590} y={304} size={10.5}>the Module 1 mode explorer.</Label>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 * Module 2
 * ------------------------------------------------------------------ */

// Natural-abundance Rb D2 Doppler groups, GHz relative to Rb-85 F=3 -> F'=4. Depths
// follow isotope abundance and ground-state degeneracy; sigma is the 293 K Doppler width.
const D2_GROUPS = [
  { f: -1.25, depth: 0.45, label: 'Rb-87 F=2' },
  { f: -0.08, depth: 1, label: 'Rb-85 F=3' },
  { f: 2.85, depth: 0.6, label: 'Rb-85 F=2' },
  { f: 5.3, depth: 0.27, label: 'Rb-87 F=1' },
]
const D2_SIGMA = 0.217 // GHz
const d2Absorption = (f: number) => D2_GROUPS.reduce((a, g) => a + g.depth * gauss(f, g.f, D2_SIGMA), 0)

// Rb-85 F=3 saturated-absorption features (MHz from F'=4) with the amplitudes used in Module 3.
const SAS85 = [
  { f: -184.31, a: 0.1, label: "F′=2" },
  { f: -152.59, a: 0.24, label: 'CO' },
  { f: -120.86, a: 0.15, label: "F′=3" },
  { f: -92.16, a: 0.32, label: 'CO' },
  { f: -60.43, a: 0.3, label: 'CO' },
  { f: 0, a: 0.2, label: "F′=4" },
]
const lor = (x: number, c: number, hw: number) => 1 / (1 + ((x - c) / hw) ** 2)

function BeerLambert() {
  const X0 = 400
  const X1 = 735
  const FX = (f: number) => X0 + ((f + 2.5) / 9) * (X1 - X0)
  const TY = (t: number) => 270 - ((t - 0.3) / 0.7) * 200
  const trans = (f: number) => Math.exp(-0.9 * d2Absorption(f))
  // beam power falling along the cell, I = I0 exp(-alpha z)
  const beamTop: Pt[] = []
  const beamBot: Pt[] = []
  for (let k = 0; k <= 40; k++) {
    const x = 120 + (192 * k) / 40
    const w = 7 * Math.exp((-1.1 * k) / 40)
    beamTop.push({ x, y: 145 - w })
    beamBot.unshift({ x, y: 145 + w })
  }
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="A laser passing through a rubidium vapor cell, and the transmitted power as the laser is scanned across the D2 line">
      <defs>
        {arrowHead('bl-ah-orange', ORANGE)}
        {arrowHead('bl-ah-sub', SUB)}
      </defs>
      <Title x={20} y={24}>Light through a vapor cell</Title>
      <rect x={24} y={128} width={60} height={34} rx="5" fill={PANEL_FILL} stroke={SUB} />
      <Label x={54} y={150} anchor="middle">laser</Label>
      <rect x={116} y={104} width={196} height={82} rx="30" fill={NUTMEG} fillOpacity="0.07" stroke={NUTMEG} strokeOpacity="0.6" />
      {Array.from({ length: 34 }, (_, k) => (
        <circle key={k} cx={130 + ((k * 53) % 170)} cy={114 + ((k * 37) % 64)} r="2.2" fill={NUTMEG} opacity="0.7" />
      ))}
      <line x1={84} y1={145} x2={120} y2={145} stroke={ORANGE} strokeWidth="14" />
      <path d={toPath([...beamTop, ...beamBot]) + ' Z'} fill={ORANGE} />
      <line x1={312} y1={145} x2={340} y2={145} stroke={ORANGE} strokeWidth={14 * Math.exp(-1.1)} markerEnd="url(#bl-ah-orange)" />
      <rect x={344} y={128} width={14} height={34} fill={SUB} />
      <Label x={351} y={186} anchor="middle">detector</Label>
      <Label x={214} y={96} anchor="middle" color={NUTMEG}>rubidium vapor, length L</Label>
      <text x={214} y={226} fill={TEXT} fontSize="16" textAnchor="middle">
        <tspan style={MATH}>I</tspan>
        <tspan style={MAIN}> = </tspan>
        <tspan style={MATH}>I</tspan>
        <tspan style={MAIN} fontSize="11" dy="4">0</tspan>
        <tspan style={MAIN} dy="-4"> e</tspan>
        <tspan style={MAIN} fontSize="11" dy="-8">−</tspan>
        <tspan style={MATH} fontSize="11">αL</tspan>
      </text>
      <Label x={214} y={252} anchor="middle">each length of vapor absorbs</Label>
      <Label x={214} y={268} anchor="middle">the same fraction of what is left</Label>

      <Title x={X0} y={24}>Transmitted power as the laser scans</Title>
      <path d={curve(trans, -2.5, 6.5, FX, TY, 400)} fill="none" stroke={TEXT} strokeWidth="2" />
      {D2_GROUPS.map((g) => (
        <g key={g.label}>
          <text x={FX(g.f)} y={TY(trans(g.f)) + 18} fill={g.label.startsWith('Rb-85') ? ORANGE : NUTMEG} fontSize="10.5" textAnchor="middle">
            {g.label.split(' ')[0]}
          </text>
          <text x={FX(g.f)} y={TY(trans(g.f)) + 31} fill={g.label.startsWith('Rb-85') ? ORANGE : NUTMEG} fontSize="10.5" textAnchor="middle">
            {g.label.split(' ')[1]}
          </text>
        </g>
      ))}
      <line x1={X0} y1={284} x2={X1 + 8} y2={284} stroke={SUB} strokeWidth="1.2" markerEnd="url(#bl-ah-sub)" />
      {[-2, 0, 2, 4, 6].map((t) => (
        <text key={t} x={FX(t)} y={300} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
          {t > 0 ? t : t === 0 ? 0 : `−${-t}`}
        </text>
      ))}
      <Label x={X1} y={320} anchor="end">GHz from Rb-85 F=3 → F′=4</Label>
      <Label x={X1} y={TY(1) - 8} anchor="end">full power</Label>
      <line x1={X0} y1={TY(1)} x2={X1} y2={TY(1)} stroke={GRID} strokeDasharray="3 4" />
    </svg>
  )
}

function LineBroadening() {
  const X0 = 50
  const X1 = 710
  const FX = (f: number) => X0 + ((f + 800) / 1600) * (X1 - X0)
  const Y = (y: number) => 280 - y * 200
  const sigma = 216.6 // MHz
  const classes = [-480, -320, -160, 0, 160, 320, 480]
  return (
    <svg viewBox="0 0 760 340" role="img" aria-label="Narrow natural lines from individual velocity classes adding up to a broad Doppler profile">
      <defs>{arrowHead('lb-ah-sub', SUB)}</defs>
      <Title x={X0} y={24}>Each velocity class absorbs a narrow line; together they make a broad one</Title>
      <path d={curve((f) => gauss(f, 0, sigma), -800, 800, FX, Y, 300)} fill={NUTMEG} fillOpacity="0.1" stroke={NUTMEG} strokeWidth="2" />
      {classes.map((c) => (
        <g key={c}>
          <path d={curve((f) => gauss(c, 0, sigma) * lor(f, c, 3), c - 40, c + 40, FX, Y, 120)} fill="none" stroke={c === 0 ? ORANGE : TEXT} strokeWidth="1.8" />
          <text x={FX(c)} y={Y(gauss(c, 0, sigma)) - 10} fill={c === 0 ? ORANGE : SUB} fontSize="11" textAnchor="middle" style={MAIN}>
            {c === 0 ? 'v = 0' : `${c > 0 ? '+' : '−'}${Math.round(Math.abs(c) * 0.78)} m/s`}
          </text>
        </g>
      ))}
      <line x1={X0} y1={Y(0)} x2={X1 + 8} y2={Y(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#lb-ah-sub)" />
      {[-750, -500, -250, 0, 250, 500, 750].map((t) => (
        <text key={t} x={FX(t)} y={Y(0) + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
          {t > 0 ? t : t === 0 ? 0 : `−${-t}`}
        </text>
      ))}
      <Label x={X1} y={Y(0) + 34} anchor="end">laser frequency, MHz from resonance</Label>
      {/* widths */}
      <line x1={FX(-255)} y1={Y(0.5)} x2={FX(255)} y2={Y(0.5)} stroke={NUTMEG} strokeWidth="1.4" strokeDasharray="4 3" />
      <Label x={FX(260) + 6} y={Y(0.5) + 4} color={NUTMEG}>Doppler width ≈ 510 MHz</Label>
      <Label x={FX(-790)} y={Y(0.92)}>each spike is one velocity class,</Label>
      <Label x={FX(-790)} y={Y(0.92) + 16}>with the 6 MHz natural width to scale</Label>
      {/* where the hyperfine structure sits */}
      {[0, -120.9, -184.3].map((f) => (
        <line key={f} x1={FX(f)} y1={Y(0) - 6} x2={FX(f)} y2={Y(0) + 6} stroke={ORANGE} strokeWidth="2.5" />
      ))}
      <Label x={FX(-800)} y={Y(0) + 52} color={ORANGE}>orange ticks: the F′ = 2, 3, 4 lines, 64 and 121 MHz apart, all inside one Doppler dip</Label>
    </svg>
  )
}

function DoublePassAlignment() {
  const rows = [
    { y: 92, ok: true, title: 'Overlapped: both passes address the same atoms', angle: 0 },
    { y: 232, ok: false, title: 'Misaligned by a small angle: the passes separate', angle: 0.045 },
  ]
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="Forward and retro-reflected beams through a vapor cell, aligned and misaligned, with the resulting spectra">
      <defs>
        {arrowHead('dp-ah-orange', ORANGE)}
        {arrowHead('dp-ah-nutmeg', NUTMEG)}
        {arrowHead('dp-ah-sub', SUB)}
      </defs>
      {rows.map((r) => {
        const back = (x: number) => r.y + 10 + (520 - x) * r.angle
        const SX = (f: number) => 586 + ((f + 300) / 400) * 160
        const SY = (v: number) => r.y + 40 - (v - 0.2) * 110
        const trace = (f: number) => {
          let a = 0.9 * gauss(f, -90, 216)
          if (r.ok) for (const p of SAS85) a -= p.a * 0.7 * lor(f, p.f, 7)
          return 1 - a
        }
        return (
          <g key={r.y}>
            <Title x={20} y={r.y - 54}>{r.title}</Title>
            <rect x={150} y={r.y - 28} width={300} height={66} rx="26" fill={NUTMEG} fillOpacity="0.07" stroke={NUTMEG} strokeOpacity="0.55" />
            <Label x={300} y={r.y + 56} anchor="middle" color={NUTMEG}>vapor cell</Label>
            <line x1={30} y1={r.y} x2={516} y2={r.y} stroke={ORANGE} strokeWidth="3.5" markerEnd="url(#dp-ah-orange)" />
            <line x1={524} y1={r.y - 34} x2={524 - 34 * r.angle * 4} y2={r.y + 44} stroke={TEXT} strokeWidth="5" />
            <Label x={530} y={r.y - 34}>mirror</Label>
            <line x1={516} y1={back(516)} x2={36} y2={back(36)} stroke={NUTMEG} strokeWidth="3.5" markerEnd="url(#dp-ah-nutmeg)" />
            <Label x={30} y={r.y - 10} color={ORANGE}>pump →</Label>
            <Label x={30} y={back(36) + 20} color={NUTMEG}>← probe, to the detector</Label>
            <path d={curve(trace, -300, 100, SX, SY, 300)} fill="none" stroke={r.ok ? ORANGE : SUB} strokeWidth="1.8" />
            <Label x={586} y={r.y - 34}>probe signal</Label>
            <Label x={586} y={r.y + 66} color={r.ok ? ORANGE : SUB}>{r.ok ? 'narrow peaks appear' : 'only the Doppler dip'}</Label>
          </g>
        )
      })}
    </svg>
  )
}

function SignalBuildup() {
  const X0 = 40
  const X1 = 440
  const FX = (f: number) => X0 + ((f + 2.5) / 9) * (X1 - X0)
  const rowY = [130, 280]
  const Y = (row: number, t: number) => rowY[row] - (t - 0.35) * 150
  const plain = (f: number) => Math.exp(-0.9 * d2Absorption(f))
  // narrow features, drawn on every Doppler group (at this scale each is a hairline)
  const spikes = (f: number) =>
    D2_GROUPS.reduce((a, g) => a + g.depth * [-0.2, -0.13, -0.09, -0.06, 0].reduce((b, o) => b + 0.07 * lor(f, g.f + 0.09 + o, 0.006), 0), 0)
  const withPump = (f: number) => Math.min(1, plain(f) + spikes(f))
  const ZX0 = 500
  const ZX1 = 735
  const ZX = (f: number) => ZX0 + ((f + 230) / 270) * (ZX1 - ZX0)
  const ZY = (t: number) => 290 - (t - 0.2) * 420
  const zoom = (f: number) => 0.25 + 0.08 * gauss(f, -400, 900) + SAS85.reduce((a, p) => a + p.a * 0.95 * lor(f, p.f, 5), 0)
  return (
    <svg viewBox="0 0 760 340" role="img" aria-label="Absorption trace with the pump blocked and with the pump on, and a zoom on the Rb-85 F=3 group">
      <defs>{arrowHead('sb2-ah-sub', SUB)}</defs>
      <Title x={X0} y={24}>Pump blocked</Title>
      <path d={curve(plain, -2.5, 6.5, FX, (t) => Y(0, t), 1600)} fill="none" stroke={SUB} strokeWidth="1.8" />
      <Title x={X0} y={176}>Pump on</Title>
      <path d={curve(withPump, -2.5, 6.5, FX, (t) => Y(1, t), 3000)} fill="none" stroke={TEXT} strokeWidth="1.6" />
      <rect x={FX(-0.33)} y={Y(1, 1.02)} width={FX(0.13) - FX(-0.33)} height={Y(1, 0.35) - Y(1, 1.02)} fill="none" stroke={ORANGE} strokeDasharray="4 3" />
      <line x1={FX(0.13)} y1={Y(1, 0.8)} x2={ZX0 - 10} y2={150} stroke={ORANGE} strokeDasharray="4 3" strokeOpacity="0.6" />
      <Label x={X1} y={318} anchor="end">laser frequency (GHz), 9 GHz scan</Label>

      <Title x={ZX0} y={24}>Zoom: Rb-85 F=3</Title>
      <path d={curve(zoom, -230, 40, ZX, ZY, 800)} fill="none" stroke={ORANGE} strokeWidth="2" />
      {SAS85.map((p, k) => (
        <text key={k} x={ZX(p.f)} y={ZY(zoom(p.f)) - 8} fill={p.label === 'CO' ? SUB : TEXT} fontSize="10.5" textAnchor="middle">
          {p.label}
        </text>
      ))}
      <line x1={ZX0} y1={310} x2={ZX1 + 8} y2={310} stroke={SUB} strokeWidth="1.2" markerEnd="url(#sb2-ah-sub)" />
      {[-200, -100, 0].map((t) => (
        <text key={t} x={ZX(t)} y={326} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
          {t === 0 ? 0 : `−${-t}`}
        </text>
      ))}
      <Label x={ZX1} y={300} anchor="end">MHz from F′=4</Label>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 * Module 3
 * ------------------------------------------------------------------ */

const absLine = (d: number) => 1 / (1 + 4 * d * d) // Lorentzian, d in linewidths
// FM error signal: the upper sideband's absorption minus the lower one's (modulation at 1 linewidth)
const fmError = (d: number) => absLine(d + 1) - absLine(d - 1)

function Sidebands() {
  const rows = [
    { d: -1.1, y: 92, note: 'laser below the line: the upper sideband is absorbed more' },
    { d: 0, y: 182, note: 'on the line: both sidebands absorbed equally' },
    { d: 1.1, y: 272, note: 'laser above the line: the lower sideband is absorbed more' },
  ]
  const X0 = 40
  const X1 = 420
  const FX = (d: number) => X0 + ((d + 3) / 6) * (X1 - X0)
  const EX0 = 490
  const EX1 = 735
  const EX = (d: number) => EX0 + ((d + 3) / 6) * (EX1 - EX0)
  const EY = (e: number) => 175 - e * 100
  const j0 = 0.66 // carrier and first-sideband powers for a modulation index near 0.8
  const j1 = 0.13
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="Carrier and frequency-modulation sidebands at three laser frequencies relative to an absorption line, and the resulting error signal">
      <defs>{arrowHead('sbf-ah-sub', SUB)}</defs>
      <Title x={X0} y={24}>Carrier and sidebands against the absorption line</Title>
      {rows.map((r) => (
        <g key={r.y}>
          <path d={curve(absLine, -3, 3, FX, (a) => r.y + 26 - a * 56)} fill={CRIMSON} fillOpacity="0.22" stroke={CRIMSON} strokeWidth="1.4" />
          <line x1={X0} y1={r.y + 26} x2={X1} y2={r.y + 26} stroke={GRID} />
          {[-1, 0, 1].map((n) => (
            <line
              key={n}
              x1={FX(r.d + n)}
              y1={r.y + 26}
              x2={FX(r.d + n)}
              y2={r.y + 26 - (n === 0 ? j0 : j1 * 2.6) * 70}
              stroke={n === 0 ? ORANGE : NUTMEG}
              strokeWidth={n === 0 ? 3.5 : 3}
            />
          ))}
          <Label x={X0} y={r.y + 44} size={11.5}>{r.note}</Label>
        </g>
      ))}
      <line x1={FX(-0.1)} y1={50} x2={FX(-1.1)} y2={50} stroke={NUTMEG} strokeWidth="1.2" />
      <line x1={FX(-0.1)} y1={45} x2={FX(-0.1)} y2={55} stroke={NUTMEG} strokeWidth="1.2" />
      <line x1={FX(-1.1)} y1={45} x2={FX(-1.1)} y2={55} stroke={NUTMEG} strokeWidth="1.2" />
      <text x={(FX(-0.1) + FX(-1.1)) / 2} y={44} fill={NUTMEG} fontSize="13" textAnchor="middle">
        <tspan style={MATH}>ω</tspan>
        <tspan style={MATH} fontSize="9" dy="3">m</tspan>
      </text>

      <Title x={EX0} y={24}>Error signal</Title>
      <line x1={EX0} y1={EY(0)} x2={EX1 + 8} y2={EY(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#sbf-ah-sub)" />
      <path d={curve(fmError, -3, 3, EX, EY)} fill="none" stroke={TEXT} strokeWidth="2.2" />
      {rows.map((r) => (
        <circle key={r.y} cx={EX(r.d)} cy={EY(fmError(r.d))} r="5.5" fill={ORANGE} stroke="#181818" strokeWidth="2" />
      ))}
      <Label x={EX1} y={EY(0) - 10} anchor="end">laser frequency</Label>
      <Label x={EX0} y={300}>zero exactly on resonance,</Label>
      <Label x={EX0} y={316}>with a sign that says which way</Label>
    </svg>
  )
}

function LockinMixing() {
  const X0 = 150
  const X1 = 730
  const N = 600
  const w = 2 * Math.PI * 6 // six reference cycles across the plot
  const phi = 0.5
  const noise = (k: number) => 0.35 * Math.sin(k * 12.9898) * Math.cos(k * 4.1414) // fixed pseudo-noise
  const sig = (t: number, k: number) => 0.8 * Math.cos(w * t) + noise(k)
  const ref = (t: number) => Math.cos(w * t + phi)
  const rows = [
    { y: 84, label: 'detector', sub: 'signal + noise', f: (t: number, k: number) => sig(t, k), color: TEXT },
    { y: 164, label: 'reference', sub: 'at the modulation frequency', f: (t: number) => ref(t), color: NUTMEG },
    { y: 244, label: 'product', sub: 'DC + ripple at twice it', f: (t: number, k: number) => sig(t, k) * ref(t), color: ORANGE },
  ]
  const path = (f: (t: number, k: number) => number, y: number) => {
    const pts: Pt[] = []
    for (let k = 0; k <= N; k++) pts.push({ x: X0 + ((X1 - X0) * k) / N, y: y - f(k / N, k) * 26 })
    return toPath(pts)
  }
  const dc = 0.4 * Math.cos(phi) // half the signal amplitude times cos(phi)
  return (
    <svg viewBox="0 0 760 350" role="img" aria-label="Lock-in detection: the detector signal is multiplied by the reference and low-pass filtered to a DC level">
      <Title x={20} y={24}>Lock-in detection, step by step</Title>
      {rows.map((r) => (
        <g key={r.y}>
          <Label x={20} y={r.y} color={TEXT} size={13}>{r.label}</Label>
          <Label x={20} y={r.y + 16} size={11.5}>{r.sub}</Label>
          <line x1={X0} y1={r.y} x2={X1} y2={r.y} stroke={GRID} />
          <path d={path(r.f, r.y)} fill="none" stroke={r.color} strokeWidth="1.6" />
        </g>
      ))}
      <Label x={20} y={324} color={TEXT} size={13}>low-pass</Label>
      <Label x={20} y={340} size={11.5}>keeps the average</Label>
      <line x1={X0} y1={324} x2={X1} y2={324} stroke={GRID} />
      <line x1={X0} y1={324 - dc * 26 * 2} x2={X1} y2={324 - dc * 26 * 2} stroke={ORANGE} strokeWidth="3" />
      <text x={X1} y={324 - dc * 52 - 8} fill={ORANGE} fontSize="13" textAnchor="end">
        ∝ <tspan style={MATH}>A</tspan>
        <tspan style={MAIN}> cos </tspan>
        <tspan style={MATH}>φ</tspan>: noise at other frequencies averages away
      </text>
    </svg>
  )
}

function Block({ x, y, w, h = 44, title, sub, accent = false }: { x: number; y: number; w: number; h?: number; title: string; sub?: string; accent?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" fill={accent ? 'rgba(216, 73, 29, 0.12)' : PANEL_FILL} stroke={accent ? ORANGE : SUB} strokeOpacity={accent ? 0.8 : 0.6} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} fill={TEXT} fontSize="13" textAnchor="middle">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 14} fill={SUB} fontSize="11" textAnchor="middle">
          {sub}
        </text>
      )}
    </g>
  )
}

function FeedbackLoop() {
  const arrow = (x1: number, y1: number, x2: number, y2: number, color = SUB, dash?: string) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.8" strokeDasharray={dash} markerEnd={`url(#fl-ah-${color === ORANGE ? 'orange' : color === CRIMSON ? 'crimson' : 'sub'})`} />
  )
  return (
    <svg viewBox="0 0 760 320" role="img" aria-label="Laser lock feedback loop: laser, vapor cell, photodiode, lock-in, servo and actuator, with disturbances">
      <defs>
        {arrowHead('fl-ah-sub', SUB)}
        {arrowHead('fl-ah-orange', ORANGE)}
        {arrowHead('fl-ah-crimson', CRIMSON)}
      </defs>
      <Title x={20} y={24}>The lock is a loop</Title>
      <Block x={60} y={70} w={120} title="laser" accent />
      <Block x={300} y={70} w={130} title="vapor cell" sub="saturated absorption" />
      <Block x={550} y={70} w={130} title="photodiode" />
      <Block x={550} y={210} w={130} title="lock-in" sub="demodulate" />
      <Block x={300} y={210} w={130} title="PID servo" sub="gain, integrate" />
      <Block x={60} y={210} w={120} title="actuator" sub="current or piezo" />
      <Block x={300} y={140} w={130} h={36} title="modulation" />

      {/* light path */}
      <line x1={180} y1={92} x2={296} y2={92} stroke={ORANGE} strokeWidth="3" markerEnd="url(#fl-ah-orange)" />
      <line x1={430} y1={92} x2={546} y2={92} stroke={ORANGE} strokeWidth="3" markerEnd="url(#fl-ah-orange)" />
      <Label x={238} y={84} anchor="middle" color={ORANGE}>light</Label>
      {/* electronics */}
      {arrow(615, 114, 615, 206)}
      {arrow(550, 232, 434, 232)}
      <Label x={492} y={224} anchor="middle" color={TEXT}>error e</Label>
      {arrow(300, 232, 184, 232)}
      <Label x={242} y={224} anchor="middle">correction</Label>
      {arrow(120, 210, 120, 118)}
      {/* modulation feeds the laser and the lock-in reference */}
      {arrow(300, 158, 184, 112, SUB, '4 3')}
      {arrow(430, 158, 576, 208, SUB, '4 3')}
      <Label x={448} y={150} size={11}>reference</Label>
      {/* disturbance */}
      {arrow(24, 60, 64, 76, CRIMSON)}
      <Label x={20} y={52}>disturbances: drift, vibration, temperature</Label>

      <Label x={60} y={292} size={12.5} color={TEXT}>
        The servo drives e back to zero, so the laser follows the atomic line instead of the disturbances.
      </Label>
    </svg>
  )
}

function PhaseRotation() {
  const X0 = 360
  const X1 = 735
  const DX = (d: number) => X0 + ((d + 3) / 6) * (X1 - X0)
  const DY = (e: number) => 165 - e * 120
  const phases = [
    { deg: 0, color: ORANGE, label: 'phase set to the signal: full slope' },
    { deg: 60, color: NUTMEG, label: '60° off: half the slope' },
    { deg: 90, color: SUB, label: '90° off: nothing in this channel' },
  ]
  const C = { x: 160, y: 170 }
  const R = 110
  const sigAngle = 30 // the signal's phase relative to the instrument axes
  const rad = (d: number) => (d * Math.PI) / 180
  return (
    <svg viewBox="0 0 760 340" role="img" aria-label="The demodulated signal as a vector in the I-Q plane, and the in-phase error signal for three demodulation phases">
      <defs>
        {arrowHead('pr-ah-sub', SUB)}
        {arrowHead('pr-ah-orange', ORANGE)}
      </defs>
      <Title x={30} y={24}>Signal in the I–Q plane</Title>
      <circle cx={C.x} cy={C.y} r={R} fill="none" stroke={GRID} />
      <line x1={C.x - R - 14} y1={C.y} x2={C.x + R + 14} y2={C.y} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pr-ah-sub)" />
      <line x1={C.x} y1={C.y + R + 14} x2={C.x} y2={C.y - R - 14} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pr-ah-sub)" />
      <text x={C.x + R + 18} y={C.y + 4} fill={SUB} fontSize="14" style={MATH}>I</text>
      <text x={C.x + 6} y={C.y - R - 14} fill={SUB} fontSize="14" style={MATH}>Q</text>
      <line x1={C.x} y1={C.y} x2={C.x + R * Math.cos(rad(sigAngle))} y2={C.y - R * Math.sin(rad(sigAngle))} stroke={ORANGE} strokeWidth="3" markerEnd="url(#pr-ah-orange)" />
      <Label x={C.x + R * Math.cos(rad(sigAngle)) + 6} y={C.y - R * Math.sin(rad(sigAngle)) - 6} color={ORANGE}>signal</Label>
      <line x1={C.x + R * Math.cos(rad(sigAngle))} y1={C.y - R * Math.sin(rad(sigAngle))} x2={C.x + R * Math.cos(rad(sigAngle))} y2={C.y} stroke={ORANGE} strokeDasharray="3 3" />
      <path d={`M${C.x + 36},${C.y} A36,36 0 0 0 ${C.x + 36 * Math.cos(rad(sigAngle))},${C.y - 36 * Math.sin(rad(sigAngle))}`} fill="none" stroke={NUTMEG} />
      <text x={C.x + 44} y={C.y - 8} fill={NUTMEG} fontSize="13">
        <tspan style={MATH}>φ</tspan>
        <tspan style={MAIN} fontSize="9" dy="3">0</tspan>
      </text>
      <Label x={30} y={312}>Set the demodulation phase to the signal's</Label>
      <Label x={30} y={328}>angle and all of it lands on the I axis.</Label>

      <Title x={X0} y={24}>In-phase output while scanning</Title>
      <line x1={X0} y1={DY(0)} x2={X1 + 8} y2={DY(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pr-ah-sub)" />
      {phases.map((p) => (
        <path key={p.deg} d={curve((d) => fmError(d) * Math.cos(rad(p.deg)), -3, 3, DX, DY)} fill="none" stroke={p.color} strokeWidth={p.deg === 0 ? 2.6 : 1.8} />
      ))}
      {phases.map((p, k) => (
        <Label key={p.deg} x={X0} y={282 + k * 18} color={p.color}>
          {p.label}
        </Label>
      ))}
      <Label x={X1} y={DY(0) - 10} anchor="end">laser frequency</Label>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 * Module 4
 * ------------------------------------------------------------------ */

/** Mode-overlap panel: incoming beam profile over the fiber mode, with the coupling. */
function OverlapPanel({ x, y, w, wi, dx, title }: { x: number; y: number; w: number; wi: number; dx: number; title: string }) {
  const wf = 1
  // 2D overlap of two circular Gaussians: size term squared, times the offset term
  const eta = ((2 * wi * wf) / (wi * wi + wf * wf)) ** 2 * Math.exp((-2 * dx * dx) / (wi * wi + wf * wf))
  const X = (u: number) => x + ((u + 3) / 6) * w
  const Y = (v: number) => y + 70 - v * 60
  return (
    <g>
      <Label x={x} y={y - 6} color={TEXT} size={12.5}>{title}</Label>
      <path d={curve((u) => Math.exp((-2 * u * u) / (wf * wf)), -3, 3, X, Y)} fill={NUTMEG} fillOpacity="0.16" stroke={NUTMEG} strokeWidth="1.6" />
      <path d={curve((u) => (wf / wi) * Math.exp((-2 * (u - dx) ** 2) / (wi * wi)), -3, 3, X, Y)} fill="none" stroke={ORANGE} strokeWidth="2.2" />
      <line x1={x} y1={Y(0)} x2={x + w} y2={Y(0)} stroke={GRID} />
      <text x={x + w} y={y + 4} fill={eta > 0.95 ? ORANGE : TEXT} fontSize="13" textAnchor="end">
        {(eta * 100).toFixed(0)}%
      </text>
    </g>
  )
}

function GaussianModeMatch() {
  // beam envelope through a focusing lens, waist at the fiber face
  const lensX = 240
  const faceX = 560
  const zR = 70
  const w0 = 9
  const env = (z: number) => w0 * Math.sqrt(1 + ((z - faceX) / zR) ** 2)
  const top: Pt[] = []
  const bot: Pt[] = []
  for (let k = 0; k <= 80; k++) {
    const z = lerp(lensX, faceX, k / 80)
    top.push({ x: z, y: 110 - env(z) })
    bot.unshift({ x: z, y: 110 + env(z) })
  }
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="A lens focusing a Gaussian beam to a waist on the fiber face, and overlap of the beam profile with the fiber mode">
      <defs>{arrowHead('gm-ah-sub', SUB)}</defs>
      <Title x={30} y={24}>Focus the beam to the fiber's mode: same size, same place</Title>
      <rect x={30} y={110 - 40} width={lensX - 30} height={80} fill={ORANGE} fillOpacity="0.18" />
      <path d={toPath([...top, ...bot]) + ' Z'} fill={ORANGE} fillOpacity="0.32" />
      <path d={`M${lensX},${60} Q${lensX + 16},110 ${lensX},${160} Q${lensX - 16},110 ${lensX},${60} Z`} fill="rgba(255,250,243,0.12)" stroke={TEXT} strokeWidth="1.4" />
      <Label x={lensX} y={182} anchor="middle">coupling lens</Label>
      <rect x={faceX} y={78} width={190} height={64} fill={PANEL_FILL} stroke={SUB} strokeOpacity="0.6" />
      <rect x={faceX} y={110 - w0} width={190} height={2 * w0} fill={NUTMEG} fillOpacity="0.35" />
      <Label x={faceX + 95} y={164} anchor="middle" color={NUTMEG}>fiber core: mode radius ≈ 2.5 µm</Label>
      <line x1={faceX} y1={66} x2={faceX} y2={154} stroke={TEXT} strokeWidth="1.4" strokeDasharray="3 3" />
      <Label x={faceX - 6} y={62} anchor="end">waist on the face</Label>

      <OverlapPanel x={40} y={226} w={200} wi={1} dx={0} title="matched" />
      <OverlapPanel x={290} y={226} w={200} wi={1.6} dx={0} title="beam 1.6× too large" />
      <OverlapPanel x={540} y={226} w={200} wi={1} dx={0.7} title="offset by 0.7 mode radii" />
      <Label x={40} y={318} size={11.5}>line: incoming beam profile · filled: fiber mode · percentage: fraction coupled into the fiber</Label>
    </svg>
  )
}

function PbsWaveplatePower() {
  const PX0 = 430
  const PX1 = 730
  const TX = (deg: number) => PX0 + (deg / 90) * (PX1 - PX0)
  const PY = (p: number) => 270 - p * 200
  const rad = (d: number) => (d * Math.PI) / 180
  const theta = 22.5 // waveplate angle shown in the sketch
  const pol = 2 * theta
  return (
    <svg viewBox="0 0 760 320" role="img" aria-label="A half-wave plate rotating linear polarization before a polarizing beam splitter, and the transmitted and reflected power versus waveplate angle">
      <defs>
        {arrowHead('pb-ah-orange', ORANGE)}
        {arrowHead('pb-ah-sub', SUB)}
        {arrowHead('pb-ah-nutmeg', NUTMEG)}
      </defs>
      <Title x={30} y={24}>Half-wave plate + PBS: a power dial</Title>
      <line x1={30} y1={150} x2={120} y2={150} stroke={ORANGE} strokeWidth="3" />
      <line x1={70} y1={128} x2={70} y2={172} stroke={TEXT} strokeWidth="1.6" markerEnd="url(#pb-ah-sub)" markerStart="url(#pb-ah-sub)" />
      <Label x={70} y={196} anchor="middle">vertical in</Label>
      <ellipse cx={140} cy={150} rx="8" ry="46" fill="rgba(197,155,137,0.18)" stroke={NUTMEG} />
      <line x1={140} y1={150} x2={140 + 40 * Math.sin(rad(theta))} y2={150 - 40 * Math.cos(rad(theta))} stroke={NUTMEG} strokeWidth="2" />
      <Label x={140} y={214} anchor="middle" color={NUTMEG}>
        λ/2 plate at <tspan style={MATH}>θ</tspan>
      </Label>
      <line x1={148} y1={150} x2={250} y2={150} stroke={ORANGE} strokeWidth="3" />
      <line
        x1={200 - 22 * Math.sin(rad(pol))}
        y1={150 + 22 * Math.cos(rad(pol))}
        x2={200 + 22 * Math.sin(rad(pol))}
        y2={150 - 22 * Math.cos(rad(pol))}
        stroke={TEXT}
        strokeWidth="1.6"
        markerEnd="url(#pb-ah-sub)"
        markerStart="url(#pb-ah-sub)"
      />
      <Label x={200} y={196} anchor="middle">
        rotated by 2<tspan style={MATH}>θ</tspan>
      </Label>
      <rect x={250} y={110} width={80} height={80} fill="rgba(255,250,243,0.06)" stroke={TEXT} strokeWidth="1.4" />
      <line x1={250} y1={190} x2={330} y2={110} stroke={TEXT} strokeWidth="1.2" />
      <Label x={290} y={214} anchor="middle">PBS</Label>
      <line x1={330} y1={150} x2={395} y2={150} stroke={ORANGE} strokeWidth="3" markerEnd="url(#pb-ah-orange)" />
      <Label x={400} y={146} color={ORANGE}>T</Label>
      <line x1={290} y1={110} x2={290} y2={50} stroke={NUTMEG} strokeWidth="3" markerEnd="url(#pb-ah-nutmeg)" />
      <Label x={300} y={58} color={NUTMEG}>R</Label>

      <path d={curve((d) => Math.cos(rad(2 * d)) ** 2, 0, 90, TX, PY)} fill="none" stroke={ORANGE} strokeWidth="2.4" />
      <path d={curve((d) => Math.sin(rad(2 * d)) ** 2, 0, 90, TX, PY)} fill="none" stroke={NUTMEG} strokeWidth="2.4" />
      <line x1={PX0} y1={PY(0)} x2={PX1 + 8} y2={PY(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pb-ah-sub)" />
      <line x1={PX0} y1={PY(0)} x2={PX0} y2={PY(1) - 12} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pb-ah-sub)" />
      {[0, 22.5, 45, 67.5, 90].map((t) => (
        <text key={t} x={TX(t)} y={PY(0) + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
          {t}°
        </text>
      ))}
      <line x1={TX(theta)} y1={PY(0)} x2={TX(theta)} y2={PY(1)} stroke={GRID} strokeDasharray="4 3" />
      <Label x={TX(theta) + 6} y={PY(0.5) - 8}>50 / 50 at 22.5°</Label>
      <Label x={PX1} y={PY(0) + 34} anchor="end">
        waveplate angle <tspan style={MATH}>θ</tspan>
      </Label>
      <text x={PX0 + 8} y={PY(1) - 8} fill={ORANGE} fontSize="13">
        T = cos²2<tspan style={MATH}>θ</tspan>
      </text>
      <text x={PX0 + 120} y={PY(1) - 8} fill={NUTMEG} fontSize="13">
        R = sin²2<tspan style={MATH}>θ</tspan>
      </text>
    </svg>
  )
}

/** A PANDA fiber end-on: core, cladding, and the two stress rods that define the slow axis. */
function PandaFiber({ cx, cy, inputDeg }: { cx: number; cy: number; inputDeg: number }) {
  const rad = (inputDeg * Math.PI) / 180
  return (
    <g>
      <circle cx={cx} cy={cy} r="62" fill="rgba(255,250,243,0.04)" stroke={SUB} strokeOpacity="0.6" />
      <circle cx={cx - 34} cy={cy} r="15" fill={NUTMEG} fillOpacity="0.3" />
      <circle cx={cx + 34} cy={cy} r="15" fill={NUTMEG} fillOpacity="0.3" />
      <circle cx={cx} cy={cy} r="7" fill={NUTMEG} fillOpacity="0.8" />
      <line x1={cx - 80} y1={cy} x2={cx + 80} y2={cy} stroke={GRID} strokeDasharray="4 3" />
      <line x1={cx} y1={cy - 80} x2={cx} y2={cy + 80} stroke={GRID} strokeDasharray="4 3" />
      <Label x={cx + 84} y={cy + 4}>slow</Label>
      <Label x={cx} y={cy - 84} anchor="middle">fast</Label>
      <line
        x1={cx - 52 * Math.cos(rad)}
        y1={cy + 52 * Math.sin(rad)}
        x2={cx + 52 * Math.cos(rad)}
        y2={cy - 52 * Math.sin(rad)}
        stroke={ORANGE}
        strokeWidth="3"
        markerEnd="url(#pm-ah-orange)"
        markerStart="url(#pm-ah-orange)"
      />
    </g>
  )
}

function PmFiberAxes() {
  // output polarization ellipses for a misaligned launch, at several fiber temperatures
  const ellipse = (cx: number, cy: number, phase: number, mix: number) => {
    const pts: Pt[] = []
    for (let k = 0; k <= 60; k++) {
      const t = (2 * Math.PI * k) / 60
      pts.push({ x: cx + 30 * Math.cos(mix) * Math.cos(t), y: cy - 30 * Math.sin(mix) * Math.cos(t + phase) })
    }
    return toPath(pts) + ' Z'
  }
  const mix = (20 * Math.PI) / 180
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="PM fiber cross-sections with the input polarization along the slow axis and at an angle, and the resulting output polarization">
      <defs>{arrowHead('pm-ah-orange', ORANGE)}</defs>
      <Title x={30} y={24}>Launch along one axis, or the output wanders</Title>
      <Label x={30} y={56} color={TEXT} size={13}>input along the slow axis</Label>
      <PandaFiber cx={120} cy={160} inputDeg={0} />
      <Label x={120} y={262} anchor="middle">all the light in one axis</Label>
      <circle cx={290} cy={160} r="44" fill="none" stroke={GRID} />
      <path d={ellipse(290, 160, 0, 0.001)} fill="none" stroke={ORANGE} strokeWidth="2.6" />
      <Label x={290} y={102} anchor="middle">output</Label>
      <Label x={290} y={226} anchor="middle">fixed, linear</Label>

      <Label x={400} y={56} color={TEXT} size={13}>input 20° off the axis</Label>
      <PandaFiber cx={490} cy={160} inputDeg={20} />
      <Label x={490} y={262} anchor="middle">88% slow, 12% fast</Label>
      <Label x={490} y={280} anchor="middle" size={11.5}>(cos² 20° and sin² 20°)</Label>
      <circle cx={665} cy={160} r="44" fill="none" stroke={GRID} />
      {[0, 1.2, 2.4].map((ph, k) => (
        <path key={ph} d={ellipse(665, 160, ph, mix)} fill="none" stroke={ORANGE} strokeWidth="1.8" opacity={1 - k * 0.3} />
      ))}
      <Label x={665} y={102} anchor="middle">output</Label>
      <Label x={665} y={226} anchor="middle">elliptical, and it changes</Label>
      <Label x={665} y={242} anchor="middle">as the fiber warms</Label>
      <Label x={30} y={318} size={11.5}>The two axes travel at different speeds, so their relative phase drifts as the fiber warms or is bent.</Label>
    </svg>
  )
}

function FiberAlignmentParameters() {
  // fiber-mode radius 2.5 um, 780 nm: Rayleigh range pi w^2 / lambda = 25 um
  const cases = [
    { title: 'lateral offset 1.5 µm', eta: Math.exp(-((1.5 / 2.5) ** 2)), dx: 12, tilt: 0, size: 1, dz: 0 },
    { title: 'angle 3°', eta: Math.exp(-(((0.0524 * Math.PI * 2.5) / 0.78) ** 2)), dx: 0, tilt: 0.25, size: 1, dz: 0 },
    { title: 'waist 4 µm, not 2.5', eta: ((2 * 4 * 2.5) / (16 + 6.25)) ** 2, dx: 0, tilt: 0, size: 1.6, dz: 0 },
    { title: 'waist 40 µm in front', eta: 1 / (1 + (40 / (2 * 25.2)) ** 2), dx: 0, tilt: 0, size: 1, dz: -50 },
  ]
  return (
    <svg viewBox="0 0 760 300" role="img" aria-label="Four ways to lose fiber coupling: lateral offset, angle, waist size and waist position">
      <Title x={20} y={24}>Four independent ways to lose coupling</Title>
      {cases.map((c, i) => {
        const x0 = 20 + i * 185
        const face = x0 + 110
        const cy = 140
        const w0 = 10 * c.size
        const zR = 34 * c.size * c.size
        const waistX = face + c.dz
        const pts: Pt[] = []
        const bot: Pt[] = []
        for (let k = 0; k <= 50; k++) {
          const z = lerp(x0 + 10, face, k / 50)
          const wz = w0 * Math.sqrt(1 + ((z - waistX) / zR) ** 2)
          const centre = cy + c.dx + (z - face) * c.tilt
          pts.push({ x: z, y: centre - Math.min(wz, 50) })
          bot.unshift({ x: z, y: centre + Math.min(wz, 50) })
        }
        return (
          <g key={c.title}>
            <rect x={x0} y={52} width={170} height={178} rx="8" fill={PANEL_FILL} stroke={GRID} />
            <rect x={face} y={cy - 26} width={x0 + 170 - face} height={52} fill="rgba(255,250,243,0.05)" />
            <rect x={face} y={cy - 10} width={x0 + 170 - face} height={20} fill={NUTMEG} fillOpacity="0.4" />
            <path d={toPath([...pts, ...bot]) + ' Z'} fill={ORANGE} fillOpacity="0.4" stroke={ORANGE} strokeOpacity="0.8" />
            <line x1={face} y1={64} x2={face} y2={218} stroke={TEXT} strokeWidth="1.2" strokeDasharray="3 3" />
            <Label x={x0 + 85} y={252} anchor="middle" color={TEXT} size={12.5}>{c.title}</Label>
            <Label x={x0 + 85} y={272} anchor="middle" color={ORANGE} size={13}>
              {(c.eta * 100).toFixed(0)}% coupled
            </Label>
          </g>
        )
      })}
      <Label x={20} y={294} size={11.5}>Each error alone, for a 2.5 µm fiber mode at 780 nm. Together they multiply.</Label>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 * Module 5
 * ------------------------------------------------------------------ */

/** "10" with a superscript exponent, set in KaTeX's font like the other axis numbers. */
function Pow10({ x, y, e, anchor = 'middle', color = SUB }: { x: number; y: number; e: number; anchor?: 'start' | 'middle' | 'end'; color?: string }) {
  return (
    <text x={x} y={y} fill={color} fontSize="11" textAnchor={anchor} style={MAIN}>
      10
      <tspan fontSize="8" dy="-5">
        {e < 0 ? `−${-e}` : e}
      </tspan>
    </text>
  )
}

/** Inline "10^e" inside a text element. */
function sup10(e: number) {
  return (
    <>
      10
      <tspan fontSize="0.7em" dy="-0.45em">
        −{-e}
      </tspan>
      <tspan dy="0.45em"> </tspan>
    </>
  )
}

/** Smooth path through points (Catmull-Rom converted to cubic Beziers). */
function smooth(pts: Pt[]) {
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 }
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 }
    d += ` C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`
  }
  return d
}

function PumpingStages() {
  const X0 = 150
  const X1 = 730
  const PX = (lp: number) => X0 + ((3 - lp) / 15) * (X1 - X0)
  const stages = [
    { name: 'roughing pump', how: 'positive displacement', hi: 2.88, lo: -3, y: 96, color: NUTMEG },
    { name: 'turbo pump', how: 'momentum transfer', hi: -3, lo: -10, y: 156, color: ORANGE },
    { name: 'ion pump', how: 'capture: ionize and bury', hi: -6, lo: -11.5, y: 216, color: CRIMSON },
  ]
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="Pressure ranges covered by the roughing, turbo and ion pumps, and the gas flow regime">
      <defs>{arrowHead('ps-ah-sub', SUB)}</defs>
      <Title x={20} y={24}>Three pumps, handing off down the pressure scale</Title>
      {/* flow regimes for a 5 cm chamber */}
      <rect x={PX(2.88)} y={40} width={PX(-1) - PX(2.88)} height={22} fill={NUTMEG} fillOpacity="0.1" />
      <rect x={PX(-1)} y={40} width={PX(-3) - PX(-1)} height={22} fill={NUTMEG} fillOpacity="0.18" />
      <rect x={PX(-3)} y={40} width={PX(-12) - PX(-3)} height={22} fill={NUTMEG} fillOpacity="0.28" />
      <Label x={(PX(2.88) + PX(-1)) / 2} y={55} anchor="middle" color={TEXT} size={11.5}>viscous flow</Label>
      <Label x={(PX(-1) + PX(-3)) / 2} y={55} anchor="middle" color={TEXT} size={11.5}>transitional</Label>
      <Label x={(PX(-3) + PX(-12)) / 2} y={55} anchor="middle" color={TEXT} size={11.5}>molecular flow: molecules only hit walls</Label>

      {stages.map((st) => (
        <g key={st.name}>
          <Label x={20} y={st.y + 2} color={TEXT} size={13}>{st.name}</Label>
          <Label x={20} y={st.y + 18} size={11}>{st.how}</Label>
          <rect x={PX(st.hi)} y={st.y - 12} width={PX(st.lo) - PX(st.hi)} height={24} rx="12" fill={st.color} fillOpacity={st.color === CRIMSON ? 0.55 : 0.45} stroke={st.color} />
        </g>
      ))}
      {/* the ion pump cannot be started above about 1e-5 Torr */}
      <line x1={PX(-5)} y1={196} x2={PX(-5)} y2={236} stroke={TEXT} strokeDasharray="3 3" />
      <Label x={PX(-5) - 6} y={250} anchor="end" size={11}>
        start it below about {sup10(-5)}Torr ({sup10(-8)}in the lab)
      </Label>
      <Label x={PX(-3) + 6} y={140} size={11}>backed by the roughing pump</Label>

      <line x1={X0} y1={282} x2={X1 + 8} y2={282} stroke={SUB} strokeWidth="1.2" markerEnd="url(#ps-ah-sub)" />
      {[3, 0, -3, -6, -9, -12].map((e) => (
        <Pow10 key={e} x={PX(e)} y={300} e={e} />
      ))}
      <Label x={X1} y={322} anchor="end">pressure (Torr), falling to the right</Label>
      <Label x={PX(2.88)} y={322} anchor="middle" size={11}>760</Label>
    </svg>
  )
}

function IonPump() {
  const cy = 150
  // electron path: a tight helix around the field lines inside the anode
  const helix: Pt[] = []
  for (let k = 0; k <= 400; k++) {
    const t = k / 400
    helix.push({ x: 210 + t * 220 + 9 * Math.cos(t * 2 * Math.PI * 14), y: cy - 6 + 22 * Math.sin(t * 2 * Math.PI * 14) * (0.6 + 0.4 * Math.sin(t * Math.PI)) })
  }
  return (
    <svg viewBox="0 0 760 320" role="img" aria-label="A Penning cell ion pump: trapped electrons ionize gas, ions hit the titanium cathodes, and sputtered titanium buries gas">
      <defs>
        {arrowHead('ip-ah-sub', SUB)}
        {arrowHead('ip-ah-orange', ORANGE)}
        {arrowHead('ip-ah-nutmeg', NUTMEG)}
        {arrowHead('ip-ah-text', TEXT)}
      </defs>
      <Title x={20} y={24}>Inside one Penning cell</Title>
      <g transform="translate(-80 0)">
      {/* magnets */}
      <rect x={110} y={60} width={34} height={180} rx="4" fill={CRIMSON} fillOpacity="0.5" />
      <rect x={496} y={60} width={34} height={180} rx="4" fill={CRIMSON} fillOpacity="0.5" />
      <Label x={127} y={256} anchor="middle">magnet</Label>
      <Label x={513} y={256} anchor="middle">magnet</Label>
      {/* titanium cathodes */}
      <rect x={168} y={70} width={10} height={160} fill={SUB} />
      <rect x={462} y={70} width={10} height={160} fill={SUB} />
      <Label x={173} y={62} anchor="middle" size={11}>Ti cathode</Label>
      <Label x={467} y={62} anchor="middle" size={11}>Ti cathode</Label>
      {/* anode tube, seen in section */}
      <rect x={200} y={96} width={240} height={10} fill={NUTMEG} fillOpacity="0.8" />
      <rect x={200} y={194} width={240} height={10} fill={NUTMEG} fillOpacity="0.8" />
      <Label x={320} y={88} anchor="middle" color={NUTMEG} size={11}>anode tube, +several kV</Label>
      {/* field */}
      {[124, 176].map((y) => (
        <line key={y} x1={186} y1={y} x2={452} y2={y} stroke={GRID} strokeWidth="1.2" markerEnd="url(#ip-ah-sub)" />
      ))}
      <text x={444} y={120} fill={SUB} fontSize="13" style={MATH}>B</text>
      <path d={toPath(helix)} fill="none" stroke={ORANGE} strokeWidth="1.3" opacity="0.9" />
      {/* an ion heading for the cathode, and sputtered titanium */}
      <circle cx={300} cy={150} r="6" fill={TEXT} />
      <text x={300} y={154} fill="#181818" fontSize="9" textAnchor="middle" fontWeight="700">+</text>
      <line x1={292} y1={150} x2={186} y2={150} stroke={TEXT} strokeWidth="1.8" markerEnd="url(#ip-ah-text)" />
      {[
        [180, 120, 260, 108],
        [180, 130, 230, 186],
        [180, 170, 280, 190],
      ].map(([x1, y1, x2, y2], k) => (
        <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={NUTMEG} strokeWidth="1.4" strokeDasharray="3 3" markerEnd="url(#ip-ah-nutmeg)" />
      ))}
      </g>

      {/* steps */}
      {[
        ['1', 'Electrons spiral in the magnetic field', 'and travel far before reaching the anode.'],
        ['2', 'They ionize gas molecules on the way.', ''],
        ['3', 'Ions accelerate into the titanium', 'cathode and sputter titanium off it.'],
        ['4', 'Fresh titanium coats the walls, burying', 'or chemically binding the gas.'],
      ].map(([n, a, b], k) => (
        <g key={n}>
          <circle cx={496} cy={74 + k * 54} r="10" fill="none" stroke={ORANGE} />
          <text x={496} y={78 + k * 54} fill={ORANGE} fontSize="11.5" textAnchor="middle">
            {n}
          </text>
          <Label x={514} y={78 + k * 54} color={TEXT} size={11.5}>{a}</Label>
          <Label x={514} y={94 + k * 54} size={11.5}>{b}</Label>
        </g>
      ))}
      <Label x={20} y={300} size={11.5}>No moving parts and no exhaust: the gas is captured inside the pump, so it only works once the pressure is already low.</Label>
    </svg>
  )
}

function OutgassingBakeout() {
  // schematic bake: ramp at 0.5 C/min (~6 h), 72 h soak at 200 C, ramp down
  const X0 = 380
  const X1 = 730
  const TX = (h: number) => X0 + (h / 100) * (X1 - X0)
  const tempAt = (h: number) => (h < 5 ? 22 : h < 11 ? 22 + ((h - 5) / 6) * 178 : h < 83 ? 200 : h < 89 ? 200 - ((h - 83) / 6) * 178 : 22)
  const TY = (c: number) => 150 - (c / 220) * 100
  // log10 pressure: rises with temperature as water desorbs, decays during the soak,
  // and ends well below the starting value once the chamber cools
  const logP = (h: number) => {
    const heat = (tempAt(h) - 22) / 178
    const depleted = h < 11 ? 0 : (1 - Math.exp(-(h - 11) / 24)) / (1 - Math.exp(-72 / 24))
    const base = -8 - 1.6 * Math.min(1, depleted)
    return base + heat * (2.4 - 1.6 * Math.min(1, depleted))
  }
  const PY = (lp: number) => 296 - ((lp + 10) / 5) * 96
  return (
    <svg viewBox="0 0 760 340" role="img" aria-label="Water desorbing from a heated chamber wall, and pressure and temperature during a bake-out">
      <defs>
        {arrowHead('ob-ah-sub', SUB)}
        {arrowHead('ob-ah-nutmeg', NUTMEG)}
        {arrowHead('ob-ah-orange', ORANGE)}
      </defs>
      <Title x={20} y={24}>Heat drives water off the walls, and the pumps carry it away</Title>
      {/* wall */}
      <rect x={30} y={70} width={60} height={220} fill="rgba(255,250,243,0.08)" stroke={SUB} strokeOpacity="0.6" />
      <Label x={60} y={306} anchor="middle">steel wall</Label>
      {Array.from({ length: 11 }, (_, k) => (
        <circle key={k} cx={96} cy={80 + k * 20} r="4" fill={NUTMEG} />
      ))}
      <Label x={104} y={62}>adsorbed water layer</Label>
      {[
        [100, 130, 210, 110],
        [100, 190, 250, 200],
        [100, 250, 200, 270],
      ].map(([x1, y1, x2, y2], k) => (
        <g key={k}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={NUTMEG} strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#ob-ah-nutmeg)" />
          <circle cx={x2 + 8} cy={y2} r="4" fill={NUTMEG} />
        </g>
      ))}
      {[90, 150, 210, 270].map((y) => (
        <path key={y} d={`M14,${y} q4,-6 0,-12 q-4,-6 0,-12`} fill="none" stroke={ORANGE} strokeWidth="1.6" />
      ))}
      <Label x={14} y={60} anchor="middle" color={ORANGE} size={11}>heat</Label>
      <line x1={270} y1={190} x2={330} y2={190} stroke={SUB} strokeWidth="1.6" markerEnd="url(#ob-ah-sub)" />
      <Label x={300} y={180} anchor="middle">to the pumps</Label>

      <Title x={X0} y={52}>Temperature</Title>
      <path d={curve(tempAt, 0, 100, TX, TY, 400)} fill="none" stroke={ORANGE} strokeWidth="2.2" />
      <Label x={TX(47)} y={TY(200) - 8} anchor="middle" color={ORANGE}>200 °C for 72 h</Label>
      <Title x={X0} y={186}>Pressure (log scale, schematic)</Title>
      <path d={curve(logP, 0, 100, TX, PY, 400)} fill="none" stroke={TEXT} strokeWidth="2.2" />
      <line x1={X0} y1={PY(-8)} x2={X1} y2={PY(-8)} stroke={GRID} strokeDasharray="4 3" />
      <Label x={X0 + 4} y={PY(-8) + 14} size={11}>before the bake</Label>
      <Label x={TX(15)} y={PY(logP(15)) - 8} size={11}>rises as water desorbs</Label>
      <Label x={X1} y={PY(logP(95)) + 18} anchor="end" size={11}>lower after cooling</Label>
      {[-6, -8, -10].map((e) => (
        <Pow10 key={e} x={X0 - 6} y={PY(e) + 4} e={e} anchor="end" />
      ))}
      <line x1={X0} y1={312} x2={X1 + 8} y2={312} stroke={SUB} strokeWidth="1.2" markerEnd="url(#ob-ah-sub)" />
      {[0, 24, 48, 72, 96].map((h) => (
        <text key={h} x={TX(h)} y={328} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
          {h === 96 ? '96 h' : h}
        </text>
      ))}
    </svg>
  )
}

function PumpdownCurve() {
  const X0 = 70
  const X1 = 730
  const TX = (lt: number) => X0 + ((lt + 2) / 4.6) * (X1 - X0)
  const PY = (lp: number) => 40 + ((3 - lp) / 14.5) * 240
  // schematic (log10 hours, log10 Torr) waypoints through a typical first pumpdown
  const way: Array<[number, number]> = [
    [-2, 2.88],
    [-1.5, 1.6],
    [-1.1, -1.4],
    [-0.8, -3.6],
    [-0.3, -5.4],
    [0.3, -6.4],
    [0.8, -6.9],
    [1.05, -7.05],
    [1.2, -5.4],
    [1.5, -6.1],
    [1.88, -6.8],
    [1.97, -8.3],
    [2.03, -8.9],
    [2.12, -9.6],
    [2.35, -10.3],
    [2.6, -10.5],
  ]
  const events = [
    { lt: -1.1, label: 'turbo spins up', y: 1.5, anchor: 'start' as const },
    { lt: 1.08, label: 'bake starts', y: 1.5, anchor: 'start' as const },
    { lt: 1.93, label: 'cool down', y: 0.3, anchor: 'end' as const },
    { lt: 2.06, label: 'ion pump on, turbo valved off', y: -0.9, anchor: 'end' as const },
  ]
  return (
    <svg viewBox="0 0 760 340" role="img" aria-label="Pressure against time on log scales through roughing, turbo pumping, bake-out and ion pumping">
      <defs>{arrowHead('pd-ah-sub', SUB)}</defs>
      <Title x={X0} y={24}>A first pumpdown, on log scales</Title>
      <rect x={TX(-2)} y={PY(2.88)} width={TX(-1.1) - TX(-2)} height={PY(-11.5) - PY(2.88)} fill={NUTMEG} fillOpacity="0.06" />
      <rect x={TX(1.08)} y={PY(2.88)} width={TX(1.93) - TX(1.08)} height={PY(-11.5) - PY(2.88)} fill={ORANGE} fillOpacity="0.07" />
      {events.map((e) => (
        <g key={e.label}>
          <line x1={TX(e.lt)} y1={PY(2.88)} x2={TX(e.lt)} y2={PY(-11.5)} stroke={GRID} strokeDasharray="4 3" />
          <Label x={TX(e.lt) + (e.anchor === 'start' ? 5 : -5)} y={PY(e.y)} anchor={e.anchor} size={11}>
            {e.label}
          </Label>
        </g>
      ))}
      <path d={smooth(way.map(([lt, lp]) => ({ x: TX(lt), y: PY(lp) })))} fill="none" stroke={TEXT} strokeWidth="2.4" />
      <Label x={TX(-1.95)} y={PY(-11)} color={NUTMEG} size={11.5}>roughing</Label>
      <Label x={TX(0.0)} y={PY(-7.6)} size={11.5}>slows: water on the walls</Label>
      <Label x={TX(1.12)} y={PY(-3.5)} color={ORANGE} size={11.5}>200 °C bake</Label>
      <line x1={X0} y1={PY(-8)} x2={X1} y2={PY(-8)} stroke={ORANGE} strokeOpacity="0.5" strokeDasharray="2 4" />
      <Label x={TX(-0.9)} y={PY(-8) + 16} size={11} color={ORANGE}>
        below {sup10(-8)}Torr: safe to start the ion pump
      </Label>

      <line x1={X0} y1={PY(-11.5)} x2={X1 + 8} y2={PY(-11.5)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pd-ah-sub)" />
      <line x1={X0} y1={PY(-11.5)} x2={X0} y2={PY(3) - 10} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pd-ah-sub)" />
      {[
        [-2, '36 s'],
        [-1, '6 min'],
        [0, '1 h'],
        [1, '10 h'],
        [2, '4 days'],
      ].map(([lt, t]) => (
        <text key={t} x={TX(lt as number)} y={PY(-11.5) + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
          {t}
        </text>
      ))}
      {[0, -3, -6, -9].map((e) => (
        <Pow10 key={e} x={X0 - 8} y={PY(e) + 4} e={e} anchor="end" />
      ))}
      <Label x={X1} y={PY(-11.5) + 34} anchor="end">time since the roughing pump started</Label>
      <Label x={X0 - 8} y={PY(2.4)} anchor="end" size={11}>Torr</Label>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 * Module 6
 * ------------------------------------------------------------------ */

function Lens({ x, cy, h }: { x: number; cy: number; h: number }) {
  return (
    <path
      d={`M${x},${cy - h} Q${x + 14},${cy} ${x},${cy + h} Q${x - 14},${cy} ${x},${cy - h} Z`}
      fill="rgba(255,250,243,0.12)"
      stroke={TEXT}
      strokeWidth="1.4"
    />
  )
}

function BeamExpander() {
  const cy = 150
  const L1 = 170
  const f1 = 80
  const L2 = L1 + f1 + 3 * f1
  const wIn = 18
  const beam = toPath([
    { x: 30, y: cy - wIn },
    { x: L1, y: cy - wIn },
    { x: L1 + f1, y: cy - 2 },
    { x: L2, y: cy - 3 * wIn },
    { x: 730, y: cy - 3 * wIn },
    { x: 730, y: cy + 3 * wIn },
    { x: L2, y: cy + 3 * wIn },
    { x: L1 + f1, y: cy + 2 },
    { x: L1, y: cy + wIn },
    { x: 30, y: cy + wIn },
  ]) + ' Z'
  return (
    <svg viewBox="0 0 760 300" role="img" aria-label="A two-lens Keplerian telescope expanding a beam three times">
      <defs>{arrowHead('be-ah-sub', SUB)}</defs>
      <Title x={20} y={24}>A two-lens telescope: bigger beam, smaller divergence</Title>
      <path d={beam} fill={ORANGE} fillOpacity="0.3" stroke={ORANGE} strokeOpacity="0.6" />
      <Lens x={L1} cy={cy} h={44} />
      <Lens x={L2} cy={cy} h={84} />
      <line x1={L1 + f1} y1={cy - 70} x2={L1 + f1} y2={cy + 70} stroke={GRID} strokeDasharray="4 3" />
      <Label x={L1 + f1} y={cy - 76} anchor="middle" size={11}>shared focus</Label>
      {/* focal lengths */}
      {[
        [L1, L1 + f1, '1'],
        [L1 + f1, L2, '2'],
      ].map(([a, b, n]) => (
        <g key={n}>
          <line x1={a as number} y1={cy + 104} x2={b as number} y2={cy + 104} stroke={SUB} markerStart="url(#be-ah-sub)" markerEnd="url(#be-ah-sub)" />
          <text x={((a as number) + (b as number)) / 2} y={cy + 122} fill={SUB} fontSize="14" textAnchor="middle" style={MATH}>
            f
            <tspan style={MAIN} fontSize="10" dy="3">
              {n}
            </tspan>
          </text>
        </g>
      ))}
      <Label x={40} y={cy - wIn - 10}>input, diameter D</Label>
      <Label x={730} y={cy - 3 * wIn - 10} anchor="end">output: 3× the diameter, ⅓ the divergence</Label>
      <text x={20} y={286} fill={TEXT} fontSize="13">
        Magnification <tspan style={MATH}>M</tspan>
        <tspan style={MAIN}> = </tspan>
        <tspan style={MATH}>f</tspan>
        <tspan style={MAIN} fontSize="9" dy="3">2</tspan>
        <tspan style={MAIN} dy="-3">/</tspan>
        <tspan style={MATH}>f</tspan>
        <tspan style={MAIN} fontSize="9" dy="3">1</tspan>
        <tspan dy="-3">. Spacing the lenses by the sum of their focal lengths keeps the output collimated.</tspan>
      </text>
    </svg>
  )
}

function CircularHandedness() {
  // rotation sense of the field, drawn as a circle with an arrow; +1 anticlockwise on screen
  const rot = (cx: number, cy: number, sense: 1 | -1) => (
    <g>
      <circle cx={cx} cy={cy} r="24" fill="none" stroke={GRID} />
      <path
        d={sense > 0 ? `M${cx + 24},${cy} A24,24 0 1 0 ${cx},${cy + 24}` : `M${cx - 24},${cy} A24,24 0 1 1 ${cx},${cy + 24}`}
        fill="none"
        stroke={ORANGE}
        strokeWidth="2.2"
        markerEnd="url(#ch-ah-orange)"
      />
      <circle cx={cx} cy={cy} r="2.5" fill={ORANGE} />
    </g>
  )
  const rows = [
    { y: 110, dir: 1, name: 'beam travelling right', lab: 1 as const },
    { y: 230, dir: -1, name: 'beam travelling left', lab: -1 as const },
  ]
  return (
    <svg viewBox="0 0 760 320" role="img" aria-label="Two counter-propagating beams with the same handedness relative to their own direction rotate in opposite senses when seen from one fixed side">
      <defs>
        {arrowHead('ch-ah-orange', ORANGE)}
        {arrowHead('ch-ah-sub', SUB)}
      </defs>
      <Title x={20} y={24}>Handedness belongs to the beam, not to the lab</Title>
      <Label x={360} y={58} anchor="middle" color={TEXT} size={12.5}>looking back at its own source</Label>
      <Label x={600} y={58} anchor="middle" color={TEXT} size={12.5}>seen from the right end of the table</Label>
      {rows.map((r) => (
        <g key={r.y}>
          <Label x={20} y={r.y - 22}>{r.name}</Label>
          <line x1={r.dir > 0 ? 20 : 230} y1={r.y} x2={r.dir > 0 ? 230 : 20} y2={r.y} stroke={ORANGE} strokeWidth="3" markerEnd="url(#ch-ah-orange)" />
          {rot(360, r.y, 1)}
          <Label x={360} y={r.y + 44} anchor="middle" size={11.5}>anticlockwise</Label>
          {rot(600, r.y, r.lab)}
          <Label x={600} y={r.y + 44} anchor="middle" size={11.5}>{r.lab > 0 ? 'anticlockwise' : 'clockwise'}</Label>
        </g>
      ))}
      <Label x={20} y={300} size={11.5}>
        Same handedness for each beam along its own direction means opposite rotation about the fixed field axis: one
      </Label>
      <Label x={20} y={316} size={11.5}>
        drives <tspan style={MATH}>σ</tspan>
        <tspan fontSize="8" dy="-5">+</tspan>
        <tspan dy="5"> and the other </tspan>
        <tspan style={MATH}>σ</tspan>
        <tspan fontSize="8" dy="-5">−</tspan>
        <tspan dy="5">, which is what a MOT needs.</tspan>
      </Label>
    </svg>
  )
}

function LaunchFeed() {
  const C = { x: 420, y: 160 }
  const beams = [0, 90, 180, 270].map((deg) => (deg * Math.PI) / 180)
  return (
    <svg viewBox="0 0 760 320" role="img" aria-label="Locked laser through a PM fiber into the monolithic beam-launch rig, which delivers six beams to the cell">
      <defs>
        {arrowHead('lf-ah-orange', ORANGE)}
        {arrowHead('lf-ah-sub', SUB)}
      </defs>
      <Title x={20} y={24}>From the locked laser to six MOT beams</Title>
      <Block x={20} y={138} w={110} title="locked laser" accent />
      <line x1={130} y1={160} x2={150} y2={160} stroke={ORANGE} strokeWidth="3" />
      {/* fiber coil */}
      <path d="M150,160 C180,160 180,110 200,110 C230,110 230,210 200,210 C180,210 180,160 210,160 L250,160" fill="none" stroke={NUTMEG} strokeWidth="3" />
      <Label x={200} y={234} anchor="middle" color={NUTMEG}>PM fiber</Label>
      {/* launch frame around the cell */}
      <rect x={C.x - 150} y={C.y - 130} width={300} height={260} rx="18" fill={PANEL_FILL} stroke={SUB} strokeOpacity="0.6" />
      <Label x={C.x} y={C.y - 112} anchor="middle">monolithic launch rig</Label>
      <circle cx={C.x} cy={C.y} r="44" fill={NUTMEG} fillOpacity="0.08" stroke={NUTMEG} strokeOpacity="0.6" />
      <Label x={C.x + 36} y={C.y + 50} color={NUTMEG} size={11}>cell</Label>
      <line x1={250} y1={160} x2={C.x - 128} y2={160} stroke={ORANGE} strokeWidth="3" />
      {beams.map((a, k) => (
        <line
          key={k}
          x1={C.x + 128 * Math.cos(a)}
          y1={C.y + 104 * Math.sin(a)}
          x2={C.x + 50 * Math.cos(a)}
          y2={C.y + 50 * Math.sin(a)}
          stroke={ORANGE}
          strokeWidth="9"
          strokeOpacity="0.45"
        />
      ))}
      {beams.map((a, k) => (
        <line
          key={k}
          x1={C.x + 100 * Math.cos(a)}
          y1={C.y + 90 * Math.sin(a)}
          x2={C.x + 52 * Math.cos(a)}
          y2={C.y + 52 * Math.sin(a)}
          stroke={ORANGE}
          strokeWidth="2"
          markerEnd="url(#lf-ah-orange)"
        />
      ))}
      {/* the vertical pair, out of and into the page */}
      <circle cx={C.x - 18} cy={C.y} r="9" fill="none" stroke={ORANGE} strokeWidth="2" />
      <circle cx={C.x - 18} cy={C.y} r="2.5" fill={ORANGE} />
      <circle cx={C.x + 18} cy={C.y} r="9" fill="none" stroke={ORANGE} strokeWidth="2" />
      <line x1={C.x + 12} y1={C.y - 6} x2={C.x + 24} y2={C.y + 6} stroke={ORANGE} strokeWidth="2" />
      <line x1={C.x + 24} y1={C.y - 6} x2={C.x + 12} y2={C.y + 6} stroke={ORANGE} strokeWidth="2" />
      <Label x={590} y={120} size={11.5}>four beams in the plane,</Label>
      <Label x={590} y={136} size={11.5}>two along the vertical</Label>
      <Label x={590} y={152} size={11.5}>axis (dot: toward you,</Label>
      <Label x={590} y={168} size={11.5}>cross: away)</Label>
      <Label x={590} y={196} size={11.5}>each output expanded</Label>
      <Label x={590} y={212} size={11.5}>and circularly polarized</Label>
      <Label x={20} y={300} size={11.5}>Measure power at the fiber output and at every launch output: a weak or clipped axis is a MOT problem.</Label>
    </svg>
  )
}

function BeamWaistMeasurement() {
  // synthetic camera profile: w = 2.4 mm 1/e^2 radius, with a little pixel noise
  const w = 2.4
  const X0 = 360
  const X1 = 730
  const PX = (mm: number) => X0 + ((mm + 6) / 12) * (X1 - X0)
  const PY = (v: number) => 250 - v * 180
  const samples = Array.from({ length: 49 }, (_, k) => {
    const x = -6 + k * 0.25
    return { x, v: Math.exp((-2 * x * x) / (w * w)) + 0.03 * Math.sin(k * 7.31) * Math.cos(k * 2.17) }
  })
  const fit = (x: number) => Math.exp((-2 * x * x) / (w * w))
  const e2 = Math.exp(-2)
  const half = w * Math.sqrt(Math.log(2) / 2)
  return (
    <svg viewBox="0 0 760 320" role="img" aria-label="A camera image of the beam and a Gaussian fit to its profile, with the 1/e^2 radius, FWHM and sigma marked">
      <defs>
        {arrowHead('bw-ah-sub', SUB)}
        <radialGradient id="bw-spot">
          <stop offset="0%" stopColor={ORANGE} stopOpacity="1" />
          <stop offset="50%" stopColor={ORANGE} stopOpacity="0.45" />
          <stop offset="100%" stopColor={ORANGE} stopOpacity="0" />
        </radialGradient>
      </defs>
      <Title x={20} y={24}>Camera image</Title>
      <rect x={30} y={44} width={250} height={210} fill="#0e0e0e" stroke={GRID} />
      <circle cx={155} cy={149} r={86} fill="url(#bw-spot)" />
      <line x1={30} y1={149} x2={280} y2={149} stroke={TEXT} strokeDasharray="4 3" strokeOpacity="0.7" />
      <Label x={155} y={276} anchor="middle">take a line through the center</Label>
      <Label x={155} y={292} anchor="middle" size={11}>(or fit the whole 2D image)</Label>

      <Title x={X0} y={24}>Profile and Gaussian fit</Title>
      <path d={curve(fit, -6, 6, PX, PY)} fill="none" stroke={ORANGE} strokeWidth="2.2" />
      {samples.map((p, k) => (
        <circle key={k} cx={PX(p.x)} cy={PY(p.v)} r="2.6" fill={TEXT} />
      ))}
      <line x1={X0} y1={PY(0)} x2={X1 + 8} y2={PY(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#bw-ah-sub)" />
      {/* widths */}
      <line x1={PX(-w)} y1={PY(e2)} x2={PX(w)} y2={PY(e2)} stroke={NUTMEG} strokeWidth="1.6" />
      <Label x={PX(w) + 8} y={PY(e2) + 4} color={NUTMEG} size={11.5}>2w at 13.5% (1/e²)</Label>
      <line x1={PX(-half)} y1={PY(0.5)} x2={PX(half)} y2={PY(0.5)} stroke={TEXT} strokeWidth="1.4" />
      <Label x={PX(half) + 8} y={PY(0.5) + 4} size={11.5}>FWHM at 50%</Label>
      {[-6, -3, 0, 3, 6].map((t) => (
        <text key={t} x={PX(t)} y={PY(0) + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
          {t > 0 ? t : t === 0 ? 0 : `−${-t}`}
        </text>
      ))}
      <Label x={X1} y={PY(0) + 34} anchor="end">position (mm)</Label>
      <text x={X0} y={306} fill={TEXT} fontSize="13">
        <tspan style={MATH}>w</tspan>
        <tspan style={MAIN}> = 2</tspan>
        <tspan style={MATH}>σ</tspan>
        <tspan style={MAIN}>,   FWHM = 1.18</tspan>
        <tspan style={MATH}>w</tspan>
        <tspan fill={SUB}> · always say which width you quote</tspan>
      </text>
    </svg>
  )
}

function PolarizationCheckout() {
  const cases = [
    { title: 'linear', a: 1, b: 0, note: 'power swings 0 → max' },
    { title: 'elliptical', a: 1, b: 0.5, note: 'swings, never reaches 0' },
    { title: 'circular', a: 1, b: 1, note: 'flat: what the MOT needs' },
  ]
  return (
    <svg viewBox="0 0 760 336" role="img" aria-label="Rotating a linear analyzer after the beam: linear, elliptical and circular polarization give different power curves">
      <defs>{arrowHead('pc-ah-sub', SUB)}</defs>
      <Title x={20} y={24}>Rotate an analyzer and watch the power</Title>
      {cases.map((c, i) => {
        const x0 = 20 + i * 250
        const cx = x0 + 60
        const cy = 110
        // power through an analyzer at angle t for a field with axes a (x) and b (y)
        const P = (t: number) => (c.a * Math.cos(t)) ** 2 + (c.b * Math.sin(t)) ** 2
        const norm = Math.max(c.a * c.a, c.b * c.b)
        const PX = (t: number) => x0 + 10 + (t / Math.PI) * 200
        const PY = (v: number) => 280 - (v / norm) * 90
        return (
          <g key={c.title}>
            <Label x={x0} y={56} color={TEXT} size={13}>{c.title}</Label>
            <ellipse cx={cx} cy={cy} rx={40 * c.a} ry={Math.max(40 * c.b, 0.5)} fill="none" stroke={ORANGE} strokeWidth="2.4" />
            <circle cx={cx} cy={cy} r="44" fill="none" stroke={GRID} />
            <line x1={PX(0)} y1={PY(0)} x2={PX(Math.PI) + 8} y2={PY(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pc-ah-sub)" />
            <path d={curve(P, 0, Math.PI, PX, PY)} fill="none" stroke={TEXT} strokeWidth="2" />
            <Label x={PX(Math.PI)} y={PY(0) + 18} anchor="end" size={11}>analyzer angle, 0–180°</Label>
            <Label x={x0 + 10} y={PY(norm) - 12} size={11.5} color={c.title === 'circular' ? ORANGE : SUB}>
              {c.note}
            </Label>
          </g>
        )
      })}
      <Label x={20} y={330} size={11.5}>A flat curve alone cannot tell circular from unpolarized light; check with a quarter-wave plate before the analyzer.</Label>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 * Module 7
 * ------------------------------------------------------------------ */

function RepumpCycle() {
  const lv = (x: number, y: number, w: number, label: string, color = TEXT) => (
    <g>
      <line x1={x} y1={y} x2={x + w} y2={y} stroke={color} strokeWidth="2.4" />
      <text x={x + w + 8} y={y + 4} fill={SUB} fontSize="12.5">
        {label}
      </text>
    </g>
  )
  const Y = { e4: 70, e3: 100, e2: 120, g3: 240, g2: 290 }
  return (
    <svg viewBox="0 0 760 340" role="img" aria-label="Rubidium-85 cooling cycle with leakage to the dark F=2 ground state and the repump returning atoms">
      <defs>
        {arrowHead('rc-ah-orange', ORANGE)}
        {arrowHead('rc-ah-nutmeg', NUTMEG)}
        {arrowHead('rc-ah-sub', SUB)}
        {arrowHead('rc-ah-crimson', CRIMSON)}
      </defs>
      <Title x={20} y={24}>Rb-85: why the repump is needed</Title>
      {lv(130, Y.e4, 260, "F′=4")}
      {lv(130, Y.e3, 260, "F′=3")}
      {lv(130, Y.e2, 260, "F′=2")}
      {lv(130, Y.g3, 260, 'F=3')}
      {lv(130, Y.g2, 260, 'F=2')}
      <text x={40} y={Y.e3 + 4} fill={SUB} fontSize="13" style={MAIN}>
        5P<tspan fontSize="9" dy="4">3/2</tspan>
      </text>
      <text x={40} y={(Y.g3 + Y.g2) / 2 + 4} fill={SUB} fontSize="13" style={MAIN}>
        5S<tspan fontSize="9" dy="4">1/2</tspan>
      </text>

      {/* 1: cooling cycle */}
      <line x1={170} y1={Y.g3 - 3} x2={170} y2={Y.e4 + 14} stroke={ORANGE} strokeWidth="4" />
      <line x1={170} y1={Y.e4 + 20} x2={170} y2={Y.e4 + 6} stroke={ORANGE} strokeWidth="1.5" markerEnd="url(#rc-ah-orange)" />
      <path d={`M185,${Y.e4 + 4} q16,${(Y.g3 - Y.e4) / 2} 0,${Y.g3 - Y.e4 - 10}`} fill="none" stroke={ORANGE} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#rc-ah-orange)" />
      {/* 2: off-resonant excitation to F'=3 */}
      <line x1={250} y1={Y.g3 - 3} x2={250} y2={Y.e3 + 6} stroke={ORANGE} strokeWidth="1.4" strokeDasharray="2 4" markerEnd="url(#rc-ah-orange)" />
      {/* 3: decay to F=2 */}
      <path d={`M262,${Y.e3 + 4} q22,${(Y.g2 - Y.e3) / 2} 6,${Y.g2 - Y.e3 - 10}`} fill="none" stroke={CRIMSON} strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#rc-ah-crimson)" />
      {/* 4: repump */}
      <line x1={350} y1={Y.g2 - 3} x2={350} y2={Y.e3 + 14} stroke={NUTMEG} strokeWidth="4" />
      <line x1={350} y1={Y.e3 + 20} x2={350} y2={Y.e3 + 6} stroke={NUTMEG} strokeWidth="1.5" markerEnd="url(#rc-ah-nutmeg)" />
      <path d={`M365,${Y.e3 + 4} q16,${(Y.g3 - Y.e3) / 2} 0,${Y.g3 - Y.e3 - 10}`} fill="none" stroke={NUTMEG} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#rc-ah-nutmeg)" />

      {[
        ['1', 170, 'Cooling light drives F=3 → F′=4.; F′=4 can only decay back to F=3, so this cycles.'],
        ['2', 250, 'Occasionally the cooling light excites; F′=3 instead, only 121 MHz away.'],
        ['3', 280, 'F′=3 can decay to F=2, 3 GHz from the; cooling light: the atom goes dark.'],
        ['4', 350, 'Repump light drives F=2 → F′=3,; which returns the atom to F=3.'],
      ].map(([n, x, text], k) => (
        <g key={n as string}>
          <circle cx={x as number} cy={Y.g2 + 24} r="9" fill="#181818" stroke={k === 2 ? CRIMSON : k === 3 ? NUTMEG : ORANGE} />
          <text x={x as number} y={Y.g2 + 28} fill={TEXT} fontSize="11" textAnchor="middle">
            {n}
          </text>
          <circle cx={470} cy={86 + k * 60} r="9" fill="#181818" stroke={k === 2 ? CRIMSON : k === 3 ? NUTMEG : ORANGE} />
          <text x={470} y={90 + k * 60} fill={TEXT} fontSize="11" textAnchor="middle">
            {n}
          </text>
          {(text as string).split('; ').map((line, j) => (
            <Label key={j} x={488} y={90 + k * 60 + j * 16} size={12} color={j ? SUB : TEXT}>
              {line}
            </Label>
          ))}
        </g>
      ))}
      <Label x={470} y={334} size={11}>Level spacings not to scale.</Label>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 * Module 8
 * ------------------------------------------------------------------ */

function GaussianFitPipeline() {
  const N = 18
  const noise = (i: number, j: number, seed: number) => {
    const v = Math.sin(i * 12.9898 + j * 78.233 + seed * 37.719) * 43758.5453
    return v - Math.floor(v)
  }
  const cloud = (i: number, j: number) => Math.exp(-(((i - 9.5) / 3.2) ** 2 + ((j - 8.5) / 2.6) ** 2) / 2)
  const bg = (j: number) => 0.25 + 0.15 * (j / N) // stray light gradient
  const frames = [
    { title: 'atoms image', f: (i: number, j: number) => cloud(i, j) * 0.7 + bg(j) + 0.12 * noise(i, j, 1) },
    { title: 'background image', f: (i: number, j: number) => bg(j) + 0.12 * noise(i, j, 2) },
    { title: 'subtracted', f: (i: number, j: number) => cloud(i, j) * 0.7 + 0.12 * (noise(i, j, 1) - noise(i, j, 2)) },
  ]
  const px = 7
  const slice = Array.from({ length: N }, (_, i) => frames[2].f(i, 8.5 | 0))
  const SX0 = 560
  const SX = (i: number) => SX0 + (i / (N - 1)) * 170
  const SY = (v: number) => 220 - v * 150
  return (
    <svg viewBox="0 0 760 300" role="img" aria-label="Atom image, background image, subtracted image, and a Gaussian fit to a slice through the cloud">
      <defs>{arrowHead('gf-ah-sub', SUB)}</defs>
      <Title x={20} y={24}>From camera frames to a cloud width</Title>
      {frames.map((fr, k) => {
        const x0 = 20 + k * 178
        return (
          <g key={fr.title}>
            <Label x={x0} y={56} color={TEXT} size={12.5}>{fr.title}</Label>
            {Array.from({ length: N * N }, (_, n) => {
              const i = n % N
              const j = Math.floor(n / N)
              const v = Math.max(0, Math.min(1, fr.f(i, j)))
              return <rect key={n} x={x0 + i * px} y={70 + j * px} width={px} height={px} fill={NUTMEG} fillOpacity={v} />
            })}
            <rect x={x0} y={70} width={N * px} height={N * px} fill="none" stroke={GRID} />
            {k < 2 && (
              <text x={x0 + N * px + 18} y={70 + (N * px) / 2 + 6} fill={SUB} fontSize="16" textAnchor="middle">
                {k === 0 ? '−' : '='}
              </text>
            )}
            {k === 2 && <line x1={x0} y1={70 + 8.5 * px} x2={x0 + N * px} y2={70 + 8.5 * px} stroke={ORANGE} strokeDasharray="3 3" />}
          </g>
        )
      })}
      <Label x={SX0} y={56} color={TEXT} size={12.5}>slice through the center, with a Gaussian fit</Label>
      <path d={curve((i) => 0.7 * Math.exp(-(((i - 9.5) / 3.2) ** 2) / 2), 0, N - 1, SX, SY)} fill="none" stroke={ORANGE} strokeWidth="2.2" />
      {slice.map((v, i) => (
        <circle key={i} cx={SX(i)} cy={SY(v)} r="2.8" fill={TEXT} />
      ))}
      <line x1={SX0} y1={SY(0)} x2={SX0 + 178} y2={SY(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#gf-ah-sub)" />
      <line x1={SX(9.5 - 3.2)} y1={SY(0.7 * Math.exp(-0.5))} x2={SX(9.5 + 3.2)} y2={SY(0.7 * Math.exp(-0.5))} stroke={NUTMEG} strokeWidth="1.6" />
      <text x={SX(9.5)} y={SY(0.7 * Math.exp(-0.5)) + 18} fill={NUTMEG} fontSize="13" textAnchor="middle">
        2<tspan style={MATH}>σ</tspan>
      </text>
      <Label x={20} y={286} size={11.5}>Subtract a background taken with the same exposure, then fit. Convert σ from pixels with the magnification calibrated at the cloud.</Label>
    </svg>
  )
}

function TimingSequence() {
  const X0 = 150
  const X1 = 730
  // time axis in ms around the release at t = 0; loading is compressed at the left
  const TX = (t: number) => X0 + ((t + 4) / 20) * (X1 - X0)
  const tof = 8 // free-expansion time shown
  const rows = [
    { name: 'MOT beams', sub: 'shutter', y: 70, color: ORANGE },
    { name: 'coils', sub: 'current', y: 130, color: NUTMEG },
    { name: 'imaging light', sub: 'pulse', y: 190, color: ORANGE },
    { name: 'camera', sub: 'exposure', y: 250, color: TEXT },
  ]
  const H = 30
  const hi = (y: number) => y - H
  const shutterDelay = 1.2
  const shutterFall = 0.4
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="Timing traces for the MOT beams, coils, imaging pulse and camera exposure in a release-and-image sequence">
      <defs>{arrowHead('ts-ah-sub', SUB)}</defs>
      <Title x={20} y={24}>One release-and-image shot</Title>
      {rows.map((r) => (
        <g key={r.name}>
          <Label x={20} y={r.y - 8} color={TEXT} size={12.5}>{r.name}</Label>
          <Label x={20} y={r.y + 7} size={11}>{r.sub}</Label>
          <line x1={X0} y1={r.y} x2={X1} y2={r.y} stroke={GRID} />
        </g>
      ))}
      {/* beams: commanded off at 0, actually dark after the shutter delay */}
      <path
        d={toPath([
          { x: X0, y: hi(70) },
          { x: TX(shutterDelay), y: hi(70) },
          { x: TX(shutterDelay + shutterFall), y: 70 },
          { x: X1, y: 70 },
        ])}
        fill="none"
        stroke={ORANGE}
        strokeWidth="2.2"
      />
      <path d={toPath([{ x: X0, y: hi(70) }, { x: TX(0), y: hi(70) }, { x: TX(0), y: 70 }])} fill="none" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
      <Label x={TX(0) - 4} y={62} anchor="end" size={11}>commanded off</Label>
      {/* coils decay */}
      <path d={curve((t) => (t < 0 ? 1 : Math.exp(-t / 0.6)), -4, 16, TX, (v) => 130 - v * H, 300)} fill="none" stroke={NUTMEG} strokeWidth="2.2" />
      <Label x={TX(1.2)} y={hi(130) + 6} size={11}>eddy currents: field lingers</Label>
      {/* imaging pulse and exposure */}
      <path d={toPath([{ x: X0, y: 190 }, { x: TX(tof), y: 190 }, { x: TX(tof), y: hi(190) }, { x: TX(tof + 0.3), y: hi(190) }, { x: TX(tof + 0.3), y: 190 }, { x: X1, y: 190 }])} fill="none" stroke={ORANGE} strokeWidth="2.2" />
      <path d={toPath([{ x: X0, y: 250 }, { x: TX(tof - 0.4), y: 250 }, { x: TX(tof - 0.4), y: hi(250) }, { x: TX(tof + 0.8), y: hi(250) }, { x: TX(tof + 0.8), y: 250 }, { x: X1, y: 250 }])} fill="none" stroke={TEXT} strokeWidth="2.2" />
      <Label x={TX(tof + 1.2)} y={hi(250) + 12} size={11}>exposure brackets the pulse</Label>

      {/* release and expansion time */}
      <line x1={TX(shutterDelay + shutterFall)} y1={40} x2={TX(shutterDelay + shutterFall)} y2={270} stroke={GRID} strokeDasharray="4 3" />
      <line x1={TX(tof)} y1={40} x2={TX(tof)} y2={270} stroke={GRID} strokeDasharray="4 3" />
      <line x1={TX(shutterDelay + shutterFall)} y1={286} x2={TX(tof)} y2={286} stroke={ORANGE} strokeWidth="1.6" markerStart="url(#ts-ah-sub)" markerEnd="url(#ts-ah-sub)" />
      <text x={(TX(shutterDelay + shutterFall) + TX(tof)) / 2} y={304} fill={ORANGE} fontSize="13" textAnchor="middle">
        true expansion time <tspan style={MATH}>t</tspan>
      </text>
      <Label x={X0} y={322} size={11.5}>Record the delays: the programmed time and the time the atoms actually fly differ by the shutter delay.</Label>
      <Label x={X0} y={88} size={11}>loading before this takes seconds</Label>
    </svg>
  )
}

const FIGURES: Record<string, () => ReactNode> = {
  'lasing-chain': LasingChain,
  'dbr-feedback': DbrFeedback,
  'tuning-map': TuningMap,
  'beer-lambert': BeerLambert,
  'line-broadening': LineBroadening,
  'double-pass-alignment': DoublePassAlignment,
  'signal-buildup': SignalBuildup,
  sidebands: Sidebands,
  'lockin-mixing': LockinMixing,
  'feedback-loop': FeedbackLoop,
  'phase-rotation': PhaseRotation,
  'gaussian-mode-match': GaussianModeMatch,
  'pbs-waveplate-power': PbsWaveplatePower,
  'pm-fiber-axes': PmFiberAxes,
  'fiber-alignment-parameters': FiberAlignmentParameters,
  'pumping-stages': PumpingStages,
  'ion-pump': IonPump,
  'outgassing-bakeout': OutgassingBakeout,
  'pumpdown-curve': PumpdownCurve,
  'beam-expander': BeamExpander,
  'circular-handedness': CircularHandedness,
  'launch-feed': LaunchFeed,
  'beam-waist-measurement': BeamWaistMeasurement,
  'polarization-checkout': PolarizationCheckout,
  'repump-cycle': RepumpCycle,
  'gaussian-fit': GaussianFitPipeline,
  'timing-sequence': TimingSequence,
}

export function DocsFigure({ name, caption }: { name?: string; caption?: string }) {
  const Figure = name ? FIGURES[name] : undefined
  return (
    <span className="interactive-plot">
      {Figure ? <Figure /> : <span className="plot-caption">Unknown figure: {String(name)}</span>}
      {caption && <span className="plot-caption">{caption}</span>}
    </span>
  )
}
