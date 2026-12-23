import { useEffect, useMemo, useState, type KeyboardEvent, type ReactNode } from 'react'
import { arrowHead, CRIMSON, GRID, lerp, MAIN, MATH, NUTMEG, ORANGE, squiggle, SUB, TEXT, toPath, type Pt } from './figureKit'

/**
 * Interactive figures for the curriculum.
 *
 * These are registered as custom element names in DocsApp's markdown component
 * map, so a page can drop one in with e.g.
 *   <error-signal-explorer></error-signal-explorer>
 *
 * Note: inline <svg> written as raw HTML in markdown does not survive
 * rehype-raw -> React, but SVG authored as JSX (here) renders normally.
 */

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  display: string
  onChange: (v: number) => void
}) {
  return (
    <label className="plot-slider">
      <span className="plot-slider-label">
        {label}
        <strong>{display}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}

/* ------------------------------------------------------------------ *
 * 1. FM spectroscopy: from a saturated-absorption line to an error signal
 * ------------------------------------------------------------------ */

// Rubidium-85, F=3 -> F' saturated-absorption features.
// Hyperfine spacings F'=2->3 = 63.5 MHz and F'=3->4 = 120.9 MHz, with the
// three crossover resonances at the midpoints. Offset so the plot centers
// near the middle of the group.
const PEAKS: Array<{ f: number; a: number; label: string }> = [
  { f: -92.2, a: 0.10, label: "F'=2" },
  { f: -60.5, a: 0.24, label: 'CO' },
  { f: -28.8, a: 0.15, label: "F'=3" },
  { f: 0.0, a: 0.32, label: 'CO' },
  { f: 31.7, a: 0.30, label: 'CO' },
  { f: 92.1, a: 0.20, label: "F'=4" },
]

const LINEWIDTH = 9 // MHz, power-broadened
const F_MIN = -300
const F_MAX = 300

function sasSignal(f: number): number {
  const doppler = -0.62 * Math.exp(-((f / 250) ** 2))
  let peaks = 0
  for (const p of PEAKS) {
    peaks += p.a * (LINEWIDTH * LINEWIDTH) / ((f - p.f) ** 2 + LINEWIDTH * LINEWIDTH)
  }
  return 1 + doppler + 0.45 * peaks
}

/**
 * Lock-in output for a carrier at fc.
 *
 * The laser is dithered as fc + depth*cos(theta). Residual amplitude
 * modulation is modelled in quadrature with the frequency modulation, which
 * is what makes the demodulation phase matter: at the wrong phase an
 * absorption-shaped (non-dispersive) term leaks into the error signal.
 */
function demodulate(fc: number, depth: number, phaseDeg: number, am: number): number {
  const phi = (phaseDeg * Math.PI) / 180
  const N = 64
  let sum = 0
  for (let i = 0; i < N; i++) {
    const th = (2 * Math.PI * i) / N
    const s = sasSignal(fc + depth * Math.cos(th)) * (1 + am * Math.cos(th + Math.PI / 2))
    sum += s * Math.cos(th + phi)
  }
  return (2 * sum) / N
}

export function ErrorSignalExplorer() {
  const [depth, setDepth] = useState(12)
  const [phase, setPhase] = useState(0)
  const [am, setAm] = useState(0)
  const [carrier, setCarrier] = useState(31.7)

  const W = 760
  const PAD_L = 54
  const PAD_R = 18
  const topY = 42
  const topH = 122
  const botY = 226
  const botH = 122

  const xOf = (f: number) => PAD_L + ((f - F_MIN) / (F_MAX - F_MIN)) * (W - PAD_L - PAD_R)

  const spectrum = useMemo(() => {
    const pts: Array<{ f: number; s: number }> = []
    for (let i = 0; i <= 600; i++) {
      const f = lerp(F_MIN, F_MAX, i / 600)
      pts.push({ f, s: sasSignal(f) })
    }
    return pts
  }, [])

  const errorCurve = useMemo(() => {
    const pts: Array<{ f: number; e: number }> = []
    for (let i = 0; i <= 300; i++) {
      const f = lerp(F_MIN, F_MAX, i / 300)
      pts.push({ f, e: demodulate(f, depth, phase, am) })
    }
    return pts
  }, [depth, phase, am])

  const sMin = Math.min(...spectrum.map((p) => p.s))
  const sMax = Math.max(...spectrum.map((p) => p.s))
  const yTop = (s: number) => topY + topH - ((s - sMin) / (sMax - sMin || 1)) * topH

  const eAbs = Math.max(...errorCurve.map((p) => Math.abs(p.e)), 1e-6)
  const yBot = (e: number) => botY + botH / 2 - (e / eAbs) * (botH / 2) * 0.92

  const carrierErr = demodulate(carrier, depth, phase, am)

  return (
    <span className="interactive-plot">
      <svg viewBox={`0 0 ${W} 380`} role="img" aria-label="Saturated absorption spectrum and the demodulated error signal derived from it">
        <text x={PAD_L} y={24} fill={TEXT} fontSize="14" fontWeight="600">
          Saturated absorption signal
        </text>
        <text x={PAD_L} y={208} fill={TEXT} fontSize="14" fontWeight="600">
          Demodulated error signal
        </text>

        {/* panel frames */}
        <rect x={PAD_L} y={topY} width={W - PAD_L - PAD_R} height={topH} fill="none" stroke={GRID} />
        <rect x={PAD_L} y={botY} width={W - PAD_L - PAD_R} height={botH} fill="none" stroke={GRID} />

        {/* zero line on error panel */}
        <line x1={PAD_L} y1={botY + botH / 2} x2={W - PAD_R} y2={botY + botH / 2} stroke={SUB} strokeDasharray="4 4" opacity="0.5" />

        {/* dither span on the spectrum */}
        <rect
          x={xOf(carrier - depth)}
          y={topY}
          width={Math.max(xOf(carrier + depth) - xOf(carrier - depth), 1)}
          height={topH}
          fill={ORANGE}
          opacity="0.18"
        />
        <line x1={xOf(carrier)} y1={topY} x2={xOf(carrier)} y2={topY + topH} stroke={ORANGE} strokeWidth="1.5" />
        <line x1={xOf(carrier)} y1={botY} x2={xOf(carrier)} y2={botY + botH} stroke={ORANGE} strokeWidth="1.5" opacity="0.6" />

        {/* spectrum trace */}
        <path d={toPath(spectrum.map((p) => ({ x: xOf(p.f), y: yTop(p.s) })))} fill="none" stroke={NUTMEG} strokeWidth="2" />

        {/* peak labels */}
        {PEAKS.map((p, i) => (
          <text key={i} x={xOf(p.f)} y={topY - 4} fill={SUB} fontSize="9.5" textAnchor="middle">
            {p.label}
          </text>
        ))}

        {/* error trace */}
        <path d={toPath(errorCurve.map((p) => ({ x: xOf(p.f), y: yBot(p.e) })))} fill="none" stroke={CRIMSON} strokeWidth="2" />

        {/* operating point on the error curve */}
        <circle cx={xOf(carrier)} cy={yBot(carrierErr)} r="4.5" fill={ORANGE} />

        {/* axis */}
        <text x={PAD_L} y={372} fill={SUB} fontSize="11">
          &#8722;300 MHz
        </text>
        <text x={(PAD_L + W - PAD_R) / 2} y={372} fill={SUB} fontSize="11" textAnchor="middle">
          laser detuning
        </text>
        <text x={W - PAD_R} y={372} fill={SUB} fontSize="11" textAnchor="end">
          +300 MHz
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="Modulation depth" value={depth} min={1} max={70} step={1} display={`${depth} MHz`} onChange={setDepth} />
        <Slider label="Demodulation phase" value={phase} min={0} max={180} step={5} display={`${phase}°`} onChange={setPhase} />
        <Slider label="Residual AM" value={am} min={0} max={0.4} step={0.02} display={am.toFixed(2)} onChange={setAm} />
        <Slider label="Carrier position" value={carrier} min={F_MIN} max={F_MAX} step={1} display={`${carrier} MHz`} onChange={setCarrier} />
      </span>

      <span className="plot-caption">
        The orange band is the frequency range the dither sweeps out; the dot marks the resulting lock-in output at that carrier
        position. Small modulation depth reproduces the derivative of the spectrum. Increasing it broadens and flattens the error
        signal. Rotating the demodulation phase scales the dispersive signal by cos&#966; and, once residual amplitude modulation is
        present, mixes in an absorption-shaped term that drags the zero crossing off the true line center.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 2. PID servo: closed-loop response with a real loop delay
 * ------------------------------------------------------------------ */

const N_STEPS = 460
const LOOP_DELAY = 6 // samples of round-trip latency
const PLANT_TAU = 7 // actuator response time constant, in samples
const U_LIMIT = 12 // actuator range, sets where integrator wind-up bites

function simulate(kp: number, ki: number, kd: number) {
  const y = new Array<number>(N_STEPS).fill(0) // laser frequency offset
  const u = new Array<number>(N_STEPS).fill(0) // control output
  const e = new Array<number>(N_STEPS).fill(0) // error signal
  let integral = 0
  let ePrev = 0

  // deterministic pseudo-noise so the plot is stable between renders
  let seed = 12345
  const noise = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return (seed / 0x7fffffff - 0.5) * 0.06
  }

  for (let n = 1; n < N_STEPS; n++) {
    // disturbances: a thermal drift step, then a mechanical kick
    let d = 0
    if (n > 60) d += 1.0
    if (n > 240) d += -1.6
    d += noise()

    const measured = y[n - 1] + d
    const err = -measured
    e[n] = err

    integral += err
    // anti-wind-up: clamp the accumulator to what the actuator can deliver
    const iMax = ki > 0 ? U_LIMIT / ki : 0
    integral = Math.max(-iMax, Math.min(iMax, integral))

    let out = kp * err + ki * integral + kd * (err - ePrev)
    out = Math.max(-U_LIMIT, Math.min(U_LIMIT, out))
    u[n] = out
    ePrev = err

    const delayed = n - LOOP_DELAY >= 0 ? u[n - LOOP_DELAY] : 0
    y[n] = y[n - 1] + (delayed - y[n - 1]) / PLANT_TAU
  }
  return { e, u }
}

export function PidServoSimulator() {
  const [kp, setKp] = useState(1.2)
  const [ki, setKi] = useState(0.04)
  const [kd, setKd] = useState(0)

  const { e, u } = useMemo(() => simulate(kp, ki, kd), [kp, ki, kd])

  const W = 760
  const PAD_L = 54
  const PAD_R = 18
  const topY = 42
  const topH = 132
  const botY = 236
  const botH = 96

  const xOf = (n: number) => PAD_L + (n / (N_STEPS - 1)) * (W - PAD_L - PAD_R)

  const eScale = Math.max(...e.map((v) => Math.abs(v)), 0.5)
  const yTop = (v: number) => topY + topH / 2 - (v / eScale) * (topH / 2) * 0.92
  const yBot = (v: number) => botY + botH / 2 - (v / U_LIMIT) * (botH / 2) * 0.92

  // crude stability read-out: RMS of the last quarter of the error trace
  const tail = e.slice(Math.floor(N_STEPS * 0.75))
  const rms = Math.sqrt(tail.reduce((s, v) => s + v * v, 0) / tail.length)
  const verdict = rms > 0.8 ? 'oscillating / unstable' : rms > 0.18 ? 'poorly damped' : 'locked'
  const verdictColor = rms > 0.8 ? CRIMSON : rms > 0.18 ? ORANGE : NUTMEG

  return (
    <span className="interactive-plot">
      <svg viewBox={`0 0 ${W} 360`} role="img" aria-label="Closed-loop error signal and control output for a PID servo with adjustable gains">
        <text x={PAD_L} y={24} fill={TEXT} fontSize="14" fontWeight="600">
          Error signal vs time
        </text>
        <text x={W - PAD_R} y={24} fill={verdictColor} fontSize="13" fontWeight="600" textAnchor="end">
          {verdict}
        </text>
        <text x={PAD_L} y={222} fill={TEXT} fontSize="14" fontWeight="600">
          Control output to the laser
        </text>

        <rect x={PAD_L} y={topY} width={W - PAD_L - PAD_R} height={topH} fill="none" stroke={GRID} />
        <rect x={PAD_L} y={botY} width={W - PAD_L - PAD_R} height={botH} fill="none" stroke={GRID} />

        <line x1={PAD_L} y1={topY + topH / 2} x2={W - PAD_R} y2={topY + topH / 2} stroke={SUB} strokeDasharray="4 4" opacity="0.5" />
        <line x1={PAD_L} y1={botY + botH / 2} x2={W - PAD_R} y2={botY + botH / 2} stroke={SUB} strokeDasharray="4 4" opacity="0.5" />

        {/* disturbance markers */}
        {[60, 240].map((n) => (
          <g key={n}>
            <line x1={xOf(n)} y1={topY} x2={xOf(n)} y2={topY + topH} stroke={ORANGE} strokeDasharray="3 3" opacity="0.75" />
            <text x={xOf(n) + 4} y={topY + 12} fill={ORANGE} fontSize="10">
              disturbance
            </text>
          </g>
        ))}

        {/* actuator rails */}
        <line x1={PAD_L} y1={yBot(U_LIMIT)} x2={W - PAD_R} y2={yBot(U_LIMIT)} stroke={CRIMSON} strokeDasharray="2 4" opacity="0.55" />
        <line x1={PAD_L} y1={yBot(-U_LIMIT)} x2={W - PAD_R} y2={yBot(-U_LIMIT)} stroke={CRIMSON} strokeDasharray="2 4" opacity="0.55" />

        <path d={toPath(e.map((v, n) => ({ x: xOf(n), y: yTop(v) })))} fill="none" stroke={CRIMSON} strokeWidth="1.8" />
        <path d={toPath(u.map((v, n) => ({ x: xOf(n), y: yBot(v) })))} fill="none" stroke={NUTMEG} strokeWidth="1.8" />

        <text x={PAD_L} y={352} fill={SUB} fontSize="11">
          time &#8594;
        </text>
        <text x={W - PAD_R} y={352} fill={SUB} fontSize="11" textAnchor="end">
          dashed red = actuator limit
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="Proportional (P)" value={kp} min={0} max={6} step={0.1} display={kp.toFixed(1)} onChange={setKp} />
        <Slider label="Integral (I)" value={ki} min={0} max={0.4} step={0.005} display={ki.toFixed(3)} onChange={setKi} />
        <Slider label="Derivative (D)" value={kd} min={0} max={4} step={0.1} display={kd.toFixed(1)} onChange={setKd} />
      </span>

      <span className="plot-caption">
        The loop includes a round-trip delay, which is what makes high gain unstable — exactly as on real hardware. Start with
        P only and raise it until the response rings. Add I to remove the steady-state offset the proportional term leaves behind,
        and watch the control output walk toward its rail if I is too aggressive. D can damp the ringing but amplifies the noise
        riding on the error signal.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * Shared pieces for the module-0 figures
 * ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ *
 * 3. Radiation pressure: directed absorption, random emission
 * ------------------------------------------------------------------ */

type Kick = { ex: number; ey: number }

// Spontaneous emission is isotropic in 3D; the figure shows its x-y projection.
function randomEmission(): Kick {
  const z = 2 * Math.random() - 1
  const phi = 2 * Math.PI * Math.random()
  const r = Math.sqrt(1 - z * z)
  return { ex: r * Math.cos(phi), ey: r * Math.sin(phi) }
}

const RP_MAX = 300

const addEvents = (k: Kick[], count: number) => {
  const next = k.slice()
  for (let i = 0; i < count && next.length < RP_MAX; i++) next.push(randomEmission())
  return next
}

export function RadiationPressureExplorer() {
  const [kicks, setKicks] = useState<Kick[]>([])
  const [playing, setPlaying] = useState(false)
  const [rate, setRate] = useState(6)
  const n = kicks.length
  const running = playing && n < RP_MAX

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setKicks((k) => addEvents(k, 1)), 1000 / rate)
    return () => window.clearInterval(id)
  }, [running, rate])

  // atom momentum after each absorption and each emission, in units of hbar*k
  const path = useMemo(() => {
    const pts: Pt[] = [{ x: 0, y: 0 }]
    let px = 0
    let py = 0
    for (const k of kicks) {
      px += 1
      pts.push({ x: px, y: py })
      px -= k.ex
      py -= k.ey
      pts.push({ x: px, y: py })
    }
    return pts
  }, [kicks])
  const end = path[path.length - 1]

  // ---- left: the latest scattering event
  const ax = 175
  const ay = 165
  const latest = kicks[n - 1]
  const dur = Math.min(0.9, 0.85 / rate)
  const outDeg = latest ? (-Math.atan2(latest.ey, latest.ex) * 180) / Math.PI : -50
  const history = kicks.slice(-24)

  // ---- right: momentum space, rescaled as the walk grows
  const X0 = 405
  const X1 = 735
  const YC = 190
  const HALF = 118
  const xMin = -2
  const xMax = Math.max(20, Math.ceil((n + 6) / 10) * 10)
  const yMax = Math.max(6, Math.ceil(Math.max(...path.map((p) => Math.abs(p.y))) + 1))
  const X = (p: number) => X0 + ((p - xMin) / (xMax - xMin)) * (X1 - X0)
  const Y = (p: number) => YC - (p / yMax) * HALF
  const tickStep = [5, 10, 20, 50, 100].find((s) => xMax / s <= 6) ?? 100
  const ticks: number[] = []
  for (let t = tickStep; t <= xMax; t += tickStep) ticks.push(t)

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 370" role="img" aria-label="An atom absorbing photons from a beam and emitting them in random directions, with its momentum plotted after each scattering event">
        <defs>
          {arrowHead('rp-ah-orange', ORANGE)}
          {arrowHead('rp-ah-nutmeg', NUTMEG)}
          {arrowHead('rp-ah-sub', SUB)}
          <radialGradient id="rp-glow">
            <stop offset="0%" stopColor={NUTMEG} stopOpacity="0.35" />
            <stop offset="100%" stopColor={NUTMEG} stopOpacity="0" />
          </radialGradient>
        </defs>

        <text x={20} y={26} fill={TEXT} fontSize="15" fontWeight="600">
          The latest scattering event
        </text>
        <text x={X0} y={26} fill={TEXT} fontSize="15" fontWeight="600">
          Atom momentum after {n} {n === 1 ? 'event' : 'events'}
        </text>
        <line x1={378} y1={14} x2={378} y2={356} stroke={GRID} strokeDasharray="4 5" />

        {/* beam */}
        <rect x={14} y={ay - 9} width={ax - 14} height={18} fill={ORANGE} opacity="0.08" />
        <text x={20} y={ay - 18} fill={ORANGE} fontSize="12">
          laser beam
        </text>

        {/* recent emission directions, projected onto the page */}
        {history.map((k, i) => (
          <line
            key={n - history.length + i}
            x1={ax}
            y1={ay}
            x2={ax + k.ex * 78}
            y2={ay - k.ey * 78}
            stroke={SUB}
            strokeWidth="1"
            opacity={0.12 + (0.45 * (i + 1)) / history.length}
          />
        ))}

        {/* photons: the key restarts the CSS animation on every new event */}
        <g key={`in-${n}`} className={latest ? 'rp-photon-in' : undefined} style={{ animationDuration: `${dur}s` }}>
          <path d={squiggle(100, 4.5, 6)} transform={`translate(${ax - 128},${ay})`} fill="none" stroke={ORANGE} strokeWidth="2.5" />
        </g>
        {latest && (
          <g transform={`translate(${ax},${ay}) rotate(${outDeg})`}>
            <g
              key={`out-${n}`}
              className="rp-photon-out"
              style={{ animationDuration: `${dur}s`, animationDelay: `${dur * 0.5}s` }}
            >
              <path d={squiggle(80, 3.5, 6)} transform="translate(24,0)" fill="none" stroke={NUTMEG} strokeWidth="2.5" />
            </g>
          </g>
        )}

        <circle cx={ax} cy={ay} r={34} fill="url(#rp-glow)" />
        <circle cx={ax} cy={ay} r={14} fill={NUTMEG} />

        {/* recoil kicks from the latest event */}
        {latest ? (
          <g>
            <line x1={ax - 70} y1={300} x2={ax - 6} y2={300} stroke={ORANGE} strokeWidth="3" markerEnd="url(#rp-ah-orange)" />
            <text x={ax - 50} y={290} fill={ORANGE} fontSize="15">
              <tspan style={MAIN}>+ℏ</tspan>
              <tspan style={MATH}>k</tspan>
            </text>
            <line
              x1={ax - 4}
              y1={300}
              x2={ax - 4 - latest.ex * 60}
              y2={300 + latest.ey * 60}
              stroke={NUTMEG}
              strokeWidth="3"
              markerEnd="url(#rp-ah-nutmeg)"
            />
            <text x={ax + 46} y={305} fill={NUTMEG} fontSize="15">
              <tspan style={MAIN}>−ℏ</tspan>
              <tspan style={MATH}>k</tspan>
              <tspan style={MAIN}> ê</tspan>
            </text>
            <text x={ax} y={350} fill={SUB} fontSize="12" textAnchor="middle">
              recoil: along the beam, then a random direction
            </text>
          </g>
        ) : (
          <text x={ax} y={320} fill={SUB} fontSize="12.5" textAnchor="middle">
            press Scatter or Play
          </text>
        )}

        {/* momentum-space axes */}
        <line x1={X(xMin)} y1={YC} x2={X1 + 8} y2={YC} stroke={SUB} strokeWidth="1.2" markerEnd="url(#rp-ah-sub)" />
        <line x1={X(0)} y1={YC + HALF + 6} x2={X(0)} y2={YC - HALF - 10} stroke={SUB} strokeWidth="1.2" markerEnd="url(#rp-ah-sub)" />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={X(t)} y1={YC - 3} x2={X(t)} y2={YC + 3} stroke={SUB} />
            <text x={X(t)} y={YC + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t}
            </text>
          </g>
        ))}
        <text x={X1 + 2} y={YC - 10} fill={SUB} fontSize="14" textAnchor="end">
          <tspan style={MATH}>p</tspan>
          <tspan style={MATH} fontSize="10" dy="3">x</tspan>
        </text>
        <text x={X(0) + 8} y={YC - HALF - 2} fill={SUB} fontSize="14">
          <tspan style={MATH}>p</tspan>
          <tspan style={MATH} fontSize="10" dy="3">y</tspan>
          <tspan dy="-3" fontSize="11" style={MAIN}>
            {'  '}(units of ℏ<tspan style={MATH}>k</tspan>)
          </tspan>
        </text>

        {/* the steady part: one hbar*k per absorption */}
        {n > 0 && (
          <line x1={X(0)} y1={YC} x2={X(n)} y2={YC} stroke={ORANGE} strokeWidth="4" opacity="0.85" markerEnd="url(#rp-ah-orange)" />
        )}
        <path d={toPath(path.map((p) => ({ x: X(p.x), y: Y(p.y) })))} fill="none" stroke={NUTMEG} strokeWidth="1.4" opacity="0.9" />
        <circle cx={X(end.x)} cy={Y(end.y)} r="4.5" fill={TEXT} />

        <text x={X0} y={336} fill={ORANGE} fontSize="13">
          orange: {n} absorptions = {n}ℏk along the beam
        </text>
        <text x={X0} y={354} fill={SUB} fontSize="13">
          wiggly path: emissions only add a random spread
        </text>
      </svg>

      <span className="plot-controls">
        <span className="plot-buttons">
          <button type="button" className="plot-button" onClick={() => setKicks((k) => addEvents(k, 1))} disabled={n >= RP_MAX}>
            Scatter one
          </button>
          <button type="button" className="plot-button" onClick={() => setPlaying((p) => !p)} disabled={n >= RP_MAX}>
            {running ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="plot-button"
            onClick={() => {
              setPlaying(false)
              setKicks([])
            }}
          >
            Reset
          </button>
        </span>
        <Slider label="Events per second" value={rate} min={1} max={40} step={1} display={`${rate}`} onChange={setRate} />
        <span className="plot-readout">
          Average push per event:{' '}
          <strong>{n > 0 ? (end.x / n).toFixed(2) : '—'} ℏk</strong> along the beam, <strong>{n > 0 ? (end.y / n).toFixed(2) : '—'} ℏk</strong>{' '}
          sideways
        </span>
      </span>

      <span className="plot-caption">
        Every absorption pushes the atom one ℏk along the beam. Every emission kicks it the same amount in a random direction.
        Run it for a while: the average push per event settles near 1 ℏk along the beam and near 0 sideways, which is why the
        force is F = ℏk Γ<sub>scat</sub>.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 4. Doppler cooling: two red-detuned beams make a friction force
 * ------------------------------------------------------------------ */

// Scattering rate in units of Gamma, for detuning in units of Gamma.
const rateOf = (det: number, s: number) => (0.5 * s) / (1 + s + 4 * det * det)
// Beam A travels +x, beam B travels -x; v in units of Gamma/k.
// An atom moving at +v sees beam A shifted down (det - v) and beam B shifted up (det + v).
const forceOf = (v: number, det: number, s: number) => rateOf(det - v, s) - rateOf(det + v, s)

const V_MAX = 5
// Converts force to acceleration for the "Let go" animation; only sets how fast it plays.
const RELEASE_GAIN = 8

export function DopplerCoolingExplorer() {
  const [v, setV] = useState(1.5)
  const [det, setDet] = useState(-1)
  const [s, setS] = useState(1)
  const [pos, setPos] = useState(0)
  const [released, setReleased] = useState(false)

  // Fixed-step integration, one step per frame while released.
  useEffect(() => {
    if (!released) return
    const raf = requestAnimationFrame(() => {
      const dt = 1 / 60
      const v1 = v + RELEASE_GAIN * forceOf(v, det, s) * dt
      setPos((p) => Math.max(-140, Math.min(140, p + v1 * dt * 45)))
      if (Math.abs(v1) < 0.005 || Math.abs(v1) >= V_MAX) {
        setV(Math.abs(v1) < 0.005 ? 0 : Math.sign(v1) * V_MAX)
        setReleased(false)
      } else {
        setV(v1)
      }
    })
    return () => cancelAnimationFrame(raf)
  }, [released, v, det, s])

  const rA = rateOf(det - v, s)
  const rB = rateOf(det + v, s)
  const rPeak = rateOf(0, s)
  const F = rA - rB
  const slope = (forceOf(1e-3, det, s) - forceOf(-1e-3, det, s)) / 2e-3

  // ---- left top: beams and atom
  const ax = 190 + pos
  const beamY = { a: 66, b: 112 }
  const beamStyle = (r: number) => ({ strokeWidth: 2 + 9 * (r / rPeak), opacity: 0.35 + 0.65 * (r / rPeak) })

  // ---- left bottom: the absorption line seen by the atom
  const SX0 = 30
  const SX1 = 350
  const SBASE = 318
  const SH = 112
  const D_RANGE = 5
  const SX = (d: number) => SX0 + ((Math.max(-D_RANGE, Math.min(D_RANGE, d)) + D_RANGE) / (2 * D_RANGE)) * (SX1 - SX0)
  const SY = (h: number) => SBASE - h * SH
  const lineShape = useMemo(() => {
    const pts: Pt[] = []
    for (let i = 0; i <= 200; i++) {
      const d = lerp(-D_RANGE, D_RANGE, i / 200)
      pts.push({ x: SX(d), y: SY(rateOf(d, s) / rateOf(0, s)) })
    }
    return toPath(pts)
  }, [s])

  // ---- right: force versus velocity
  const PX0 = 410
  const PX1 = 735
  const PYC = 190
  const PHALF = 130
  const fScale = rPeak * 1.15
  const PX = (vv: number) => PX0 + ((vv + V_MAX) / (2 * V_MAX)) * (PX1 - PX0)
  const PY = (f: number) => PYC - (f / fScale) * PHALF
  const curves = useMemo(() => {
    const a: Pt[] = []
    const b: Pt[] = []
    const t: Pt[] = []
    for (let i = 0; i <= 240; i++) {
      const vv = lerp(-V_MAX, V_MAX, i / 240)
      const fa = rateOf(det - vv, s)
      const fb = -rateOf(det + vv, s)
      a.push({ x: PX(vv), y: PY(fa) })
      b.push({ x: PX(vv), y: PY(fb) })
      t.push({ x: PX(vv), y: PY(fa + fb) })
    }
    return { a: toPath(a), b: toPath(b), t: toPath(t) }
    // PX/PY depend only on s through fScale
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [det, s])

  // tangent at v = 0, trimmed so it stays inside the plot
  const tanV = Math.min(1, (0.9 * fScale) / Math.max(Math.abs(slope), 1e-6))
  const damping = slope < 0
  const tanColor = damping ? CRIMSON : ORANGE

  const dotA = det - v
  const dotB = det + v

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 370" role="img" aria-label="Doppler cooling: an atom between two counter-propagating laser beams, the absorption line it sees, and the resulting force versus velocity">
        <defs>
          {arrowHead('dc-ah-orange', ORANGE)}
          {arrowHead('dc-ah-nutmeg', NUTMEG)}
          {arrowHead('dc-ah-text', TEXT)}
          {arrowHead('dc-ah-sub', SUB)}
          <radialGradient id="dc-glow">
            <stop offset="0%" stopColor={NUTMEG} stopOpacity="0.35" />
            <stop offset="100%" stopColor={NUTMEG} stopOpacity="0" />
          </radialGradient>
        </defs>

        <line x1={385} y1={14} x2={385} y2={356} stroke={GRID} strokeDasharray="4 5" />

        {/* beams: thickness shows how hard each one is scattering */}
        <line x1={20} y1={beamY.a} x2={352} y2={beamY.a} stroke={NUTMEG} markerEnd="url(#dc-ah-nutmeg)" {...beamStyle(rA)} />
        <line x1={352} y1={beamY.b} x2={20} y2={beamY.b} stroke={ORANGE} markerEnd="url(#dc-ah-orange)" {...beamStyle(rB)} />
        <text x={20} y={beamY.a - 14} fill={NUTMEG} fontSize="12.5">
          beam A · scatters {(rA / rPeak).toFixed(2)} of max
        </text>
        <text x={352} y={beamY.b + 26} fill={ORANGE} fontSize="12.5" textAnchor="end">
          beam B · scatters {(rB / rPeak).toFixed(2)} of max
        </text>

        <circle cx={ax} cy={(beamY.a + beamY.b) / 2} r={30} fill="url(#dc-glow)" />
        <circle cx={ax} cy={(beamY.a + beamY.b) / 2} r={12} fill={NUTMEG} />
        {Math.abs(v) > 0.05 && (
          <line
            x1={ax}
            y1={148}
            x2={ax + v * 22}
            y2={148}
            stroke={TEXT}
            strokeWidth="2.5"
            markerEnd="url(#dc-ah-text)"
          />
        )}
        <text x={ax + v * 22 + (v >= 0 ? 10 : -10)} y={153} fill={TEXT} fontSize="15" textAnchor={v >= 0 ? 'start' : 'end'} style={MATH}>
          v
        </text>

        {/* absorption line in the atom's frame */}
        <path d={lineShape} fill="none" stroke={TEXT} strokeWidth="2" />
        <line x1={SX0 - 6} y1={SBASE} x2={SX1 + 8} y2={SBASE} stroke={SUB} strokeWidth="1.2" markerEnd="url(#dc-ah-sub)" />
        <line x1={SX(0)} y1={SBASE} x2={SX(0)} y2={SY(1.08)} stroke={SUB} strokeDasharray="3 3" />
        <text x={SX(0)} y={SBASE + 17} fill={SUB} fontSize="14" textAnchor="middle">
          <tspan style={MATH}>ω</tspan>
          <tspan style={MAIN} fontSize="10" dy="3">0</tspan>
        </text>
        <line x1={SX(det)} y1={SBASE} x2={SX(det)} y2={SBASE - 30} stroke={CRIMSON} strokeWidth="2" strokeDasharray="3 3" />
        <text x={SX(det)} y={SBASE + 17} fill={CRIMSON} fontSize="12" textAnchor="middle">
          laser
        </text>
        {Math.abs(v) > 0.05 && (
          <g>
            <line x1={SX(det)} y1={SBASE - 14} x2={SX(dotA)} y2={SBASE - 14} stroke={NUTMEG} strokeWidth="1.6" markerEnd="url(#dc-ah-nutmeg)" />
            <line x1={SX(det)} y1={SBASE - 22} x2={SX(dotB)} y2={SBASE - 22} stroke={ORANGE} strokeWidth="1.6" markerEnd="url(#dc-ah-orange)" />
          </g>
        )}
        <line x1={SX(dotA)} y1={SBASE} x2={SX(dotA)} y2={SY(rA / rPeak)} stroke={NUTMEG} strokeWidth="3" />
        <circle cx={SX(dotA)} cy={SY(rA / rPeak)} r="5" fill={NUTMEG} />
        <line x1={SX(dotB)} y1={SBASE} x2={SX(dotB)} y2={SY(rB / rPeak)} stroke={ORANGE} strokeWidth="3" />
        <circle cx={SX(dotB)} cy={SY(rB / rPeak)} r="5" fill={ORANGE} />
        <text x={SX(dotA)} y={SY(rA / rPeak) - 10} fill={NUTMEG} fontSize="12" textAnchor="middle">
          A
        </text>
        <text x={SX(dotB)} y={SY(rB / rPeak) - 10} fill={ORANGE} fontSize="12" textAnchor="middle">
          B
        </text>
        <text x={(SX0 + SX1) / 2} y={SBASE + 40} fill={SUB} fontSize="12" textAnchor="middle">
          each beam's frequency as the moving atom sees it
        </text>
        <text x={SX0 - 6} y={SY(1) - 6} fill={SUB} fontSize="12">
          absorption
        </text>

        {/* force versus velocity */}
        <text x={PX0} y={26} fill={TEXT} fontSize="15" fontWeight="600">
          Force on the atom vs. its velocity
        </text>
        <line x1={PX0} y1={PYC} x2={PX1 + 8} y2={PYC} stroke={SUB} strokeWidth="1.2" markerEnd="url(#dc-ah-sub)" />
        <line x1={PX(0)} y1={PYC + PHALF + 4} x2={PX(0)} y2={PYC - PHALF - 8} stroke={SUB} strokeWidth="1.2" markerEnd="url(#dc-ah-sub)" />
        {[-4, -2, 2, 4].map((t) => (
          <g key={t}>
            <line x1={PX(t)} y1={PYC - 3} x2={PX(t)} y2={PYC + 3} stroke={SUB} />
            <text x={PX(t)} y={PYC + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t > 0 ? t : `−${-t}`}
            </text>
          </g>
        ))}
        <text x={PX1 + 4} y={PYC - 10} fill={SUB} fontSize="14" textAnchor="end">
          <tspan style={MATH}>v</tspan>
          <tspan style={MAIN} fontSize="11">{'  '}(Γ/</tspan>
          <tspan style={MATH} fontSize="11">k</tspan>
          <tspan style={MAIN} fontSize="11">)</tspan>
        </text>
        <text x={PX(0) - 8} y={PYC - PHALF - 2} fill={SUB} fontSize="14" textAnchor="end">
          <tspan style={MATH}>F</tspan>
          <tspan style={MAIN} fontSize="11">{'  '}(ℏ</tspan>
          <tspan style={MATH} fontSize="11">k</tspan>
          <tspan style={MAIN} fontSize="11">Γ)</tspan>
        </text>

        <path d={curves.a} fill="none" stroke={NUTMEG} strokeWidth="1.8" strokeDasharray="5 4" />
        <path d={curves.b} fill="none" stroke={ORANGE} strokeWidth="1.8" strokeDasharray="5 4" />
        <path d={curves.t} fill="none" stroke={TEXT} strokeWidth="3" />
        <line x1={PX(-tanV)} y1={PY(-slope * tanV)} x2={PX(tanV)} y2={PY(slope * tanV)} stroke={tanColor} strokeWidth="3" />
        <circle cx={PX(v)} cy={PY(F)} r="6" fill={TEXT} stroke="#181818" strokeWidth="2" />

        <text x={PX1} y={58} fill={NUTMEG} fontSize="12" textAnchor="end">
          - - beam A alone
        </text>
        <text x={PX1} y={74} fill={ORANGE} fontSize="12" textAnchor="end">
          - - beam B alone
        </text>
        <text x={PX1} y={90} fill={TEXT} fontSize="12" textAnchor="end">
          —  both beams
        </text>

        <text x={PX0} y={336} fill={tanColor} fontSize="16">
          <tspan style={MATH}>F</tspan>
          <tspan style={MAIN}>{damping ? ' ≈ −' : ' ≈ +'}</tspan>
          <tspan style={MATH}>βv</tspan>
          <tspan fontSize="13">{damping ? '   friction: motion is damped' : '   blue detuning: motion is amplified'}</tspan>
        </text>
        <text x={PX0} y={356} fill={SUB} fontSize="12.5">
          force on this atom: {F.toFixed(3)} ℏkΓ {Math.abs(v) > 0.05 && (Math.sign(F) === -Math.sign(v) ? '(opposes its motion)' : F === 0 ? '' : '(along its motion)')}
        </text>
      </svg>

      <span className="plot-controls">
        <Slider
          label="Atom velocity v"
          value={v}
          min={-V_MAX}
          max={V_MAX}
          step={0.05}
          display={`${v.toFixed(2)} Γ/k`}
          onChange={(x) => {
            setReleased(false)
            setV(x)
          }}
        />
        <Slider label="Laser detuning δ" value={det} min={-3} max={1.5} step={0.1} display={`${det.toFixed(1)} Γ`} onChange={setDet} />
        <Slider label="Beam intensity s = I/Isat" value={s} min={0.2} max={5} step={0.1} display={s.toFixed(1)} onChange={setS} />
        <span className="plot-buttons">
          <button type="button" className="plot-button" onClick={() => setReleased((r) => !r)}>
            {released ? 'Stop' : 'Let go'}
          </button>
          <button
            type="button"
            className="plot-button"
            onClick={() => {
              setReleased(false)
              setV(1.5)
              setPos(0)
            }}
          >
            Reset
          </button>
        </span>
      </span>

      <span className="plot-caption">
        Drag the velocity: the beam the atom moves toward is Doppler-shifted closer to resonance and scatters more, so the net
        force always points against the motion. Press Let go to watch the atom slow down. It stops wherever it happens to be,
        because molasses damps motion but does not trap. Push the detuning above zero (blue) and the same mechanism speeds the
        atom up instead.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 5. Rubidium-85 level tree: gross -> fine -> hyperfine -> Zeeman
 * ------------------------------------------------------------------ */

// Values from D. A. Steck, "Rubidium 85 D Line Data". g_F from the Lande formula.
const MU_B = 1.3996 // Bohr magneton, MHz per gauss

/** Term symbol 5^2L_j, typeset with KaTeX fonts. */
function Term({ L, j }: { L: string; j?: string }) {
  return (
    <>
      <tspan style={MAIN}>5</tspan>
      {j && (
        <tspan style={MAIN} fontSize="0.68em" dy="-7">
          2
        </tspan>
      )}
      <tspan style={MAIN} dy={j ? 7 : 0}>
        {L}
      </tspan>
      {j && (
        <tspan style={MAIN} fontSize="0.68em" dy="4">
          {j}
        </tspan>
      )}
    </>
  )
}

function FLabel({ F, prime }: { F: number; prime?: boolean }) {
  return (
    <>
      <tspan style={MATH}>F</tspan>
      <tspan style={MAIN}>
        {prime ? '′' : ''} = {F}
      </tspan>
    </>
  )
}

type Level = {
  id: string
  col: 0 | 1 | 2
  y: number
  parent?: string
  label: ReactNode
  title: string
  F?: number
  gF?: number
  gFText?: string
  info: ReactNode
}

const LEVELS: Level[] = [
  { id: '5S', col: 0, y: 318, label: <Term L="S" />, title: '5S', info: <>Shell n = 5, orbital l = 0 (an s orbital). Where rubidium's single valence electron sits when the atom is at rest.</> },
  { id: '5P', col: 0, y: 112, label: <Term L="P" />, title: '5P', info: <>Shell n = 5, orbital l = 1 (a p orbital). About 384 THz (780 nm) above 5S: this gap is the optical transition every laser in the course drives.</> },
  { id: '5S1/2', col: 1, y: 318, parent: '5S', label: <Term L="S" j="1/2" />, title: '5²S₁/₂', info: <>j = 1/2. With l = 0 the electron spin has nothing to couple to, so j = 1/2 is the only option and the ground state does not split at this step.</> },
  { id: '5P1/2', col: 1, y: 165, parent: '5P', label: <Term L="P" j="1/2" />, title: '5²P₁/₂', info: <>j = l − 1/2 = 1/2. Reached by the D1 line at 795.0 nm (377.107 THz). Not used in this course.</> },
  { id: '5P3/2', col: 1, y: 80, parent: '5P', label: <Term L="P" j="3/2" />, title: '5²P₃/₂', info: <>j = l + 1/2 = 3/2. Reached by the D2 line at 780.2 nm (384.230 THz), 7.1 THz above D1. Every laser in this course addresses D2.</> },
  { id: 'g3', col: 2, y: 286, parent: '5S1/2', F: 3, gF: 1 / 3, gFText: '+1/3', label: <FLabel F={3} />, title: 'F = 3 (ground)', info: <>The upper ground level, 3.036 GHz above F = 2. The cooling laser drives F = 3 → F′ = 4 from here.</> },
  { id: 'g2', col: 2, y: 352, parent: '5S1/2', F: 2, gF: -1 / 3, gFText: '−1/3', label: <FLabel F={2} />, title: 'F = 2 (ground)', info: <>The lower ground level. The cooling laser is 3 GHz off resonance here, so an atom that lands in F = 2 goes dark. The repump laser (F = 2 → F′ = 3) brings it back.</> },
  { id: 'e4', col: 2, y: 44, parent: '5P3/2', F: 4, gF: 1 / 2, gFText: '+1/2', label: <FLabel F={4} prime />, title: 'F′ = 4', info: <>120.9 MHz above F′ = 3. The cooling transition's upper level. Decay can only change F by 0 or ±1, so from F′ = 4 the atom must fall back to F = 3: the cycle closes.</> },
  { id: 'e3', col: 2, y: 74, parent: '5P3/2', F: 3, gF: 7 / 18, gFText: '+7/18', label: <FLabel F={3} prime />, title: 'F′ = 3', info: <>63.5 MHz above F′ = 2. The repump transition's upper level. From here the atom can decay to either F = 2 or F = 3, which is how repumping returns it to the cooling cycle.</> },
  { id: 'e2', col: 2, y: 92, parent: '5P3/2', F: 2, gF: 1 / 9, gFText: '+1/9', label: <FLabel F={2} prime />, title: 'F′ = 2', info: <>29.4 MHz above F′ = 1. Shows up as a feature in saturated-absorption spectra (Module 2) but is not a lock point.</> },
  { id: 'e1', col: 2, y: 108, parent: '5P3/2', F: 1, gF: -1, gFText: '−1', label: <FLabel F={1} prime />, title: 'F′ = 1', info: <>The lowest 5P₃/₂ level. Its negative g<sub>F</sub> means its sublevels shift the opposite way to the others in a field.</> },
  { id: 'd3', col: 2, y: 150, parent: '5P1/2', F: 3, gF: 1 / 9, gFText: '+1/9', label: <FLabel F={3} prime />, title: 'F′ = 3 (D1)', info: <>361.6 MHz above the D1 F′ = 2 level. Part of the D1 line, which this course does not use.</> },
  { id: 'd2', col: 2, y: 182, parent: '5P1/2', F: 2, gF: -1 / 9, gFText: '−1/9', label: <FLabel F={2} prime />, title: 'F′ = 2 (D1)', info: <>The lower D1 hyperfine level. Not used in this course.</> },
]
const LEVEL_BY_ID = new Map(LEVELS.map((l) => [l.id, l]))

const COLS = [
  { x0: 36, x1: 112, labelW: 30, head: 'gross', scale: '384 THz' },
  { x0: 176, x1: 256, labelW: 54, head: 'fine', scale: '7 THz' },
  { x0: 330, x1: 404, labelW: 50, head: 'hyperfine', scale: 'GHz → MHz' },
]
const Z_X0 = 528
const Z_X1 = 740
const Z_YC = 200
const Z_PX_PER_MHZ = 2.8

const ancestorsOf = (id: string) => {
  const out = new Set<string>()
  let cur = LEVEL_BY_ID.get(id)
  while (cur) {
    out.add(cur.id)
    cur = cur.parent ? LEVEL_BY_ID.get(cur.parent) : undefined
  }
  return out
}

export function Rb85LevelTree() {
  const [selected, setSelected] = useState('g3')
  const [B, setB] = useState(5)
  const [showCool, setShowCool] = useState(true)
  const [showRepump, setShowRepump] = useState(true)

  const sel = LEVEL_BY_ID.get(selected)!
  const lit = ancestorsOf(selected)
  const zeeman = sel.F !== undefined && sel.gF !== undefined ? sel : undefined

  const select = (id: string) => () => setSelected(id)
  const onKey = (id: string) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSelected(id)
    }
  }

  const sublevels = zeeman
    ? Array.from({ length: 2 * zeeman.F! + 1 }, (_, i) => {
        const m = i - zeeman.F!
        return { m, shift: MU_B * zeeman.gF! * m * B }
      })
    : []
  const slot = zeeman ? (Z_X1 - Z_X0) / sublevels.length : 0
  const maxShift = Math.max(0, ...sublevels.map((s) => Math.abs(s.shift)))

  const transition = (from: string, to: string, x: number, color: string, id: string) => {
    const a = LEVEL_BY_ID.get(from)!
    const b = LEVEL_BY_ID.get(to)!
    return <line x1={x} y1={a.y - 3} x2={x} y2={b.y + 4} stroke={color} strokeWidth="2.5" markerEnd={`url(#${id})`} />
  }

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 400" role="img" aria-label="Rubidium-85 energy level tree, splitting from gross structure through fine and hyperfine structure to Zeeman sublevels">
        <defs>
          {arrowHead('lt-ah-orange', ORANGE)}
          {arrowHead('lt-ah-nutmeg', NUTMEG)}
        </defs>

        {COLS.map((c) => (
          <g key={c.head}>
            <text x={c.x0} y={20} fill={SUB} fontSize="12" letterSpacing="0.06em">
              {c.head.toUpperCase()}
            </text>
            <text x={c.x0} y={392} fill={SUB} fontSize="11" opacity="0.8">
              {c.scale}
            </text>
          </g>
        ))}
        <text x={Z_X0} y={20} fill={SUB} fontSize="12" letterSpacing="0.06em">
          ZEEMAN
        </text>
        <text x={Z_X0} y={392} fill={SUB} fontSize="11" opacity="0.8">
          ≈ 1.4 MHz per gauss × g<tspan fontSize="8" dy="2">F</tspan>
          <tspan dy="-2"> m</tspan>
          <tspan fontSize="8" dy="2">F</tspan>
        </text>
        <text x={COLS[0].x0} y={215} fill={SUB} fontSize="11" opacity="0.7">
          each column zooms in
        </text>
        <text x={COLS[0].x0} y={229} fill={SUB} fontSize="11" opacity="0.7">
          ~1000× (not to scale)
        </text>

        {/* connectors from each level to its children */}
        {LEVELS.filter((l) => l.parent).map((l) => {
          const p = LEVEL_BY_ID.get(l.parent!)!
          const on = lit.has(l.id)
          return (
            <line
              key={`c-${l.id}`}
              x1={COLS[p.col].x1 + COLS[p.col].labelW}
              y1={p.y}
              x2={COLS[l.col].x0}
              y2={l.y}
              stroke={on ? NUTMEG : SUB}
              strokeDasharray="3 4"
              opacity={on ? 0.9 : 0.3}
            />
          )
        })}

        {/* transitions used in the course */}
        {showCool && transition('g3', 'e4', COLS[2].x0 + 16, ORANGE, 'lt-ah-orange')}
        {showRepump && transition('g2', 'e3', COLS[2].x0 + 46, NUTMEG, 'lt-ah-nutmeg')}

        {LEVELS.map((l) => {
          const c = COLS[l.col]
          const isSel = l.id === selected
          const on = lit.has(l.id)
          return (
            <g
              key={l.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSel}
              aria-label={l.title}
              onClick={select(l.id)}
              onKeyDown={onKey(l.id)}
              className="level-hit"
            >
              <rect x={c.x0 - 6} y={l.y - 9} width={c.x1 - c.x0 + 50} height={18} fill="transparent" />
              <line x1={c.x0} y1={l.y} x2={c.x1} y2={l.y} stroke={isSel ? ORANGE : on ? NUTMEG : TEXT} strokeWidth={isSel ? 4 : on ? 3 : 2} opacity={isSel || on ? 1 : 0.75} />
              <text x={c.x1 + 6} y={l.y + 4} fill={isSel ? ORANGE : on ? NUTMEG : TEXT} fontSize="13" opacity={isSel || on ? 1 : 0.8}>
                {l.label}
              </text>
            </g>
          )
        })}

        {/* Zeeman column: the selected hyperfine level's m_F sublevels */}
        <line x1={Z_X0 - 14} y1={30} x2={Z_X0 - 14} y2={378} stroke={GRID} strokeDasharray="4 5" />
        {zeeman ? (
          <g>
            <line x1={COLS[2].x1 + COLS[2].labelW} y1={zeeman.y} x2={Z_X0 - 4} y2={Z_YC} stroke={ORANGE} strokeDasharray="3 4" opacity="0.7" />
            <line x1={Z_X0} y1={Z_YC} x2={Z_X1} y2={Z_YC} stroke={SUB} strokeDasharray="2 5" opacity="0.4" />
            {sublevels.map((s, i) => {
              const cx = Z_X0 + slot * (i + 0.5)
              const y = Z_YC - s.shift * Z_PX_PER_MHZ
              return (
                <g key={s.m}>
                  <line x1={cx - slot * 0.36} y1={y} x2={cx + slot * 0.36} y2={y} stroke={ORANGE} strokeWidth="3" />
                  <text x={cx} y={y + 16} fill={SUB} fontSize="10.5" textAnchor="middle" style={MAIN}>
                    {s.m > 0 ? `+${s.m}` : s.m < 0 ? `−${-s.m}` : '0'}
                  </text>
                </g>
              )
            })}
            <text x={Z_X0} y={52} fill={TEXT} fontSize="13">
              {sublevels.length} sublevels,{' '}
              <tspan style={MATH}>m</tspan>
              <tspan style={MATH} fontSize="9" dy="3">F</tspan>
              <tspan dy="-3"> = −{zeeman.F} … +{zeeman.F}</tspan>
            </text>
            <text x={Z_X0} y={70} fill={SUB} fontSize="12">
              outermost shift at {B} G: ±{maxShift.toFixed(1)} MHz
            </text>
          </g>
        ) : (
          <text x={(Z_X0 + Z_X1) / 2} y={Z_YC} fill={SUB} fontSize="12.5" textAnchor="middle">
            select a hyperfine level (an F)
            <tspan x={(Z_X0 + Z_X1) / 2} dy="17">
              to see its Zeeman sublevels
            </tspan>
          </text>
        )}
      </svg>

      <span className="plot-info">
        <strong>{sel.title}</strong>
        {sel.gFText && (
          <span className="plot-info-tag">
            g<sub>F</sub> = {sel.gFText}
          </span>
        )}
        <span className="plot-info-body">{sel.info}</span>
      </span>

      <span className="plot-controls">
        <Slider label="Magnetic field B" value={B} min={0} max={15} step={0.5} display={`${B} G`} onChange={setB} />
        <span className="plot-buttons">
          <button type="button" className="plot-button" aria-pressed={showCool} onClick={() => setShowCool((x) => !x)}>
            Cooling F=3 → F′=4
          </button>
          <button type="button" className="plot-button" aria-pressed={showRepump} onClick={() => setShowRepump((x) => !x)}>
            Repump F=2 → F′=3
          </button>
        </span>
      </span>

      <span className="plot-caption">
        Click any level. Each column splits the one before it into finer levels, roughly a thousand times smaller each step. Pick
        an F level and raise the field: its 2F+1 sublevels fan out by g<sub>F</sub> m<sub>F</sub> × 1.4 MHz per gauss. That
        position-dependent shift is what the MOT coils exploit in Module 7.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 6. One-dimensional MOT: capture in phase space
 * ------------------------------------------------------------------ */

// Rubidium-85 D2, from Steck: a_max = hbar k Gamma / 2m, Gamma/k in m/s.
const MOT_A_MAX = 1.15e5 // m/s^2
const MOT_G_OVER_K = 4.73 // m/s: the speed whose Doppler shift is one linewidth
const MOT_GAMMA_MHZ = 6.0666
// Model J=0 -> J=1 line, so the Zeeman shift is mu_B B (1.4 MHz/G).
const MOT_ZEE = MU_B / MOT_GAMMA_MHZ / 10 // linewidths per (G/cm * mm)
const MOT_V_P = 239 // most probable speed in 293 K Rb-85 vapor, m/s
const MOT_DT = 2e-6 // s; a 50 m/s atom moves 0.1 mm per step
const MOT_T = 30e-3 // s; long enough for the weakest field to pull atoms in
const MOT_LAUNCH = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48]

type MotParams = { det: number; b: number; s: number; d: number }
type MotRun = { pts: Array<[number, number]>; outcome: 'trapped' | 'stopped' | 'lost' }

function motAccel(x: number, v: number, p: MotParams) {
  if (Math.abs(x) > p.d / 2) return 0
  const u = v / MOT_G_OVER_K
  const z = MOT_ZEE * p.b * x
  const r = (D: number) => p.s / (1 + p.s + 4 * D * D)
  // beam A travels +x, beam B travels -x
  return MOT_A_MAX * (r(p.det - u - z) - r(p.det + u + z))
}

/** Launch an atom at the left edge of the beams and follow it. */
function motFly(v0: number, p: MotParams, record: boolean): MotRun {
  let x = -p.d / 2
  let v = v0
  const pts: Array<[number, number]> = record ? [[x, v]] : []
  for (let i = 1; i * MOT_DT < MOT_T; i++) {
    v += motAccel(x, v, p) * MOT_DT
    x += v * MOT_DT * 1000
    if (record && i % 10 === 0) pts.push([x, v])
    if (Math.abs(x) > p.d / 2 + 0.5) return { pts, outcome: 'lost' }
  }
  if (record) pts.push([x, v])
  return { pts, outcome: Math.abs(x) < 0.3 && Math.abs(v) < 0.5 ? 'trapped' : 'stopped' }
}

/** Fastest launch speed that still ends up trapped (bisection). */
function motCaptureVelocity(p: MotParams) {
  if (motFly(1, p, false).outcome !== 'trapped') return 0
  let lo = 1
  let hi = 120
  if (motFly(hi, p, false).outcome === 'trapped') return hi
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) / 2
    if (motFly(mid, p, false).outcome === 'trapped') lo = mid
    else hi = mid
  }
  return lo
}

/** Fraction of a Maxwell-Boltzmann gas slower than v (Simpson's rule). */
function fractionBelow(v: number) {
  const uc = v / MOT_V_P
  const n = 100
  let sum = 0
  for (let i = 0; i <= n; i++) {
    const u = (uc * i) / n
    const w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2
    sum += w * u * u * Math.exp(-u * u)
  }
  return (4 / Math.sqrt(Math.PI)) * sum * (uc / n / 3)
}

const MOT_REF: MotParams = { det: -2, b: 12, s: 2, d: 10 }

export function MotCaptureExplorer() {
  const [det, setDet] = useState(MOT_REF.det)
  const [b, setB] = useState(MOT_REF.b)
  const [s, setS] = useState(MOT_REF.s)
  const [d, setD] = useState(MOT_REF.d)
  const [reversed, setReversed] = useState(false)

  const runs = useMemo(() => MOT_LAUNCH.map((v0) => motFly(v0, { det, b: reversed ? -b : b, s, d }, true)), [det, b, s, d, reversed])
  const vc = useMemo(() => motCaptureVelocity({ det, b: reversed ? -b : b, s, d }), [det, b, s, d, reversed])
  const vcRef = useMemo(() => motCaptureVelocity(MOT_REF), [])
  const vMaxEstimate = Math.sqrt(2 * MOT_A_MAX * d * 1e-3)
  // Loading rate ~ capture area x slow-tail flux ~ d^2 v_c^4.
  const loading = vc > 0 ? (d / MOT_REF.d) ** 2 * (vc / vcRef) ** 4 : 0

  // ---- phase-space plot
  const X0 = 70
  const X1 = 730
  const Y0 = 34
  const Y1 = 300
  const X_RANGE = 14 // mm
  const V_TOP = 52
  const V_BOT = -14
  const PX = (x: number) => X0 + ((Math.max(-X_RANGE, Math.min(X_RANGE, x)) + X_RANGE) / (2 * X_RANGE)) * (X1 - X0)
  const PY = (v: number) => Y1 - ((Math.max(V_BOT, Math.min(V_TOP, v)) - V_BOT) / (V_TOP - V_BOT)) * (Y1 - Y0)
  const color = { trapped: ORANGE, stopped: NUTMEG, lost: SUB }
  const counts = { trapped: 0, stopped: 0, lost: 0 }
  runs.forEach((r) => counts[r.outcome]++)

  const verdict =
    vc === 0
      ? det > 0
        ? 'Blue detuning: the force pushes atoms out.'
        : reversed
          ? 'Coils reversed: the field pushes atoms away from the center.'
          : b === 0
            ? 'No field: molasses stops atoms but leaves them where they stop.'
            : 'Nothing is trapped.'
      : `Atoms slower than ${vc.toFixed(1)} m/s are trapped.`

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 360" role="img" aria-label="Phase-space trajectories of atoms entering a one-dimensional MOT at different speeds">
        <defs>
          {arrowHead('mot-ah-sub', SUB)}
        </defs>

        {/* beam region */}
        <rect x={PX(-d / 2)} y={Y0} width={PX(d / 2) - PX(-d / 2)} height={Y1 - Y0} fill={CRIMSON} opacity="0.13" />
        <text x={PX(d / 2) - 6} y={Y0 + 16} fill={SUB} fontSize="12" textAnchor="end">
          beams ({d} mm)
        </text>

        {/* axes */}
        <line x1={X0} y1={PY(0)} x2={X1 + 8} y2={PY(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#mot-ah-sub)" />
        <line x1={PX(0)} y1={Y1} x2={PX(0)} y2={Y0 - 10} stroke={SUB} strokeWidth="1.2" markerEnd="url(#mot-ah-sub)" />
        {[-10, -5, 5, 10].map((t) => (
          <g key={t}>
            <line x1={PX(t)} y1={PY(0) - 3} x2={PX(t)} y2={PY(0) + 3} stroke={SUB} />
            <text x={PX(t)} y={PY(0) + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t > 0 ? t : `−${-t}`}
            </text>
          </g>
        ))}
        {[-10, 10, 20, 30, 40, 50].map((t) => (
          <g key={t}>
            <line x1={PX(0) - 3} y1={PY(t)} x2={PX(0) + 3} y2={PY(t)} stroke={SUB} />
            <text x={PX(0) - 7} y={PY(t) + 4} fill={SUB} fontSize="11" textAnchor="end" style={MAIN}>
              {t > 0 ? t : `−${-t}`}
            </text>
          </g>
        ))}
        <text x={X1 + 4} y={PY(0) - 10} fill={SUB} fontSize="14" textAnchor="end">
          <tspan style={MATH}>x</tspan>
          <tspan style={MAIN} fontSize="11">{'  '}(mm)</tspan>
        </text>
        <text x={PX(0) + 10} y={Y0 - 2} fill={SUB} fontSize="14">
          <tspan style={MATH}>v</tspan>
          <tspan style={MAIN} fontSize="11">{'  '}(m/s)</tspan>
        </text>

        {/* capture velocity */}
        {vc > 0 && vc < V_TOP && (
          <g>
            <line x1={X0} y1={PY(vc)} x2={PX(-d / 2)} y2={PY(vc)} stroke={ORANGE} strokeDasharray="4 4" />
            <text x={X0} y={PY(vc) - 6} fill={ORANGE} fontSize="13">
              <tspan style={MATH}>v</tspan>
              <tspan style={MATH} fontSize="10" dy="3">c</tspan>
              <tspan dy="-3"> = {vc.toFixed(1)} m/s</tspan>
            </text>
          </g>
        )}

        {/* trajectories: lost first so trapped ones draw on top */}
        {(['lost', 'stopped', 'trapped'] as const).flatMap((kind) =>
          runs
            .filter((r) => r.outcome === kind)
            .map((r) => (
              <path
                key={`${kind}-${r.pts[0][1]}`}
                d={toPath(r.pts.map(([x, v]) => ({ x: PX(x), y: PY(v) })))}
                fill="none"
                stroke={color[kind]}
                strokeWidth={kind === 'lost' ? 1.4 : 2.2}
                opacity={kind === 'lost' ? 0.55 : 1}
              />
            )),
        )}
        {runs.map((r) => (
          <circle key={r.pts[0][1]} cx={PX(r.pts[0][0])} cy={PY(r.pts[0][1])} r="3" fill={color[r.outcome]} />
        ))}

        <text x={X1} y={Y0 + 16} fill={ORANGE} fontSize="12" textAnchor="end">
          trapped ({counts.trapped})
        </text>
        <text x={X1} y={Y0 + 32} fill={NUTMEG} fontSize="12" textAnchor="end">
          stopped, not trapped ({counts.stopped})
        </text>
        <text x={X1} y={Y0 + 48} fill={SUB} fontSize="12" textAnchor="end">
          escaped ({counts.lost})
        </text>

        <text x={X0} y={330} fill={TEXT} fontSize="14">
          {verdict}
        </text>
        <text x={X0} y={350} fill={SUB} fontSize="12.5">
          {vc > 0
            ? `${(fractionBelow(vc) * 100).toFixed(3)}% of room-temperature vapor is this slow · loading rate ≈ ${loading.toFixed(2)}× the reference settings · full-force estimate √(2a·d) = ${vMaxEstimate.toFixed(0)} m/s`
            : `full-force estimate √(2a·d) = ${vMaxEstimate.toFixed(0)} m/s, but only if the force points inward`}
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="Cooling detuning δ" value={det} min={-5} max={1} step={0.1} display={`${det.toFixed(1)} Γ  (${(det * MOT_GAMMA_MHZ).toFixed(0)} MHz)`} onChange={setDet} />
        <Slider label="Field gradient" value={b} min={0} max={25} step={0.5} display={`${b.toFixed(1)} G/cm`} onChange={setB} />
        <Slider label="Intensity per beam s = I/Isat" value={s} min={0.2} max={6} step={0.1} display={s.toFixed(1)} onChange={setS} />
        <Slider label="Beam diameter d" value={d} min={4} max={24} step={1} display={`${d} mm`} onChange={setD} />
        <span className="plot-buttons">
          <button type="button" className="plot-button" aria-pressed={reversed} onClick={() => setReversed((r) => !r)}>
            Reverse coil current
          </button>
          <button
            type="button"
            className="plot-button"
            onClick={() => {
              setDet(MOT_REF.det)
              setB(MOT_REF.b)
              setS(MOT_REF.s)
              setD(MOT_REF.d)
              setReversed(false)
            }}
          >
            Reset
          </button>
        </span>
      </span>

      <span className="plot-caption">
        Twelve atoms enter the beams from the left at 4–48 m/s. Each curve traces one atom's position and velocity. Atoms slow
        enough to stop inside the beams spiral in to the field zero. Faster ones cross the beams and escape. Set the gradient to
        zero and the atoms still stop, because molasses still damps them, but they stay wherever they stopped. The simulated
        capture velocity comes out well below the full-force estimate, because an atom scatters at the maximum rate only while
        it is close to resonance.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 7. Saturated absorption: which velocity class each beam talks to
 * ------------------------------------------------------------------ */

// Rubidium-85 D2, F=3 -> F'. Frequencies in MHz relative to F'=4; relative
// strengths S_FF' from Steck. Doppler width for 293 K: sigma_v = sqrt(kT/m).
const SAS_LINES = [
  { f: 0, S: 9 / 14, label: "F'=4" },
  { f: -120.86, S: 5 / 18, label: "F'=3" },
  { f: -184.31, S: 5 / 63, label: "F'=2" },
]
const SAS_LAMBDA = 0.780241 // m/s of velocity per MHz of Doppler shift (= wavelength in um)
const SAS_SIGMA_V = 169 // m/s
const SAS_SIGMA_F = SAS_SIGMA_V / SAS_LAMBDA // MHz
const SAS_F_MIN = -420
const SAS_F_MAX = 240
const SAS_V_RANGE = 520

const doppler = (f: number) => Math.exp(-0.5 * (f / SAS_SIGMA_F) ** 2)
// Natural half-width 3 MHz, power broadened, plus ~2 MHz of laser and transit width.
const sasHalfWidth = (s: number) => 3 * Math.sqrt(1 + s) + 2
// Fraction of a resonant velocity class the pump removes from the ground state.
const sasHoleDepth = (s: number) => (0.9 * s) / (1 + s)

/** Probe absorption at laser frequency f, relative to the F'=4 resonance. */
function sasAbsorption(f: number, s: number) {
  const g = sasHalfWidth(s)
  const P = sasHoleDepth(s)
  let a = 0
  for (const i of SAS_LINES) {
    a += i.S * doppler(f - i.f)
    // The probe on line i meets a hole the pump burnt on line j when the two
    // velocity classes coincide: at f = (f_i + f_j) / 2. i != j are crossovers.
    for (const j of SAS_LINES) {
      const c = (i.f + j.f) / 2
      a -= P * i.S * j.S * doppler((i.f - j.f) / 2) / (1 + ((f - c) / g) ** 2)
    }
  }
  return a
}

export function SaturatedAbsorptionExplorer() {
  const [f, setF] = useState(-60.4)
  const [s, setS] = useState(3)

  const g = sasHalfWidth(s)
  const P = sasHoleDepth(s)

  // ---- top: ground-state atoms by velocity, with the pump's holes
  const TX0 = 60
  const TX1 = 730
  const TBASE = 168
  const TH = 120
  const VX = (v: number) => TX0 + ((v + SAS_V_RANGE) / (2 * SAS_V_RANGE)) * (TX1 - TX0)
  const VY = (n: number) => TBASE - n * TH
  const holes = SAS_LINES.map((j) => ({ ...j, v: SAS_LAMBDA * (f - j.f) }))
  const probes = SAS_LINES.map((i) => ({ ...i, v: SAS_LAMBDA * (i.f - f) }))
  const population = (v: number) => {
    let h = 0
    for (const j of holes) h += P * j.S / (1 + ((v - j.v) / (SAS_LAMBDA * g)) ** 2)
    return Math.exp(-0.5 * (v / SAS_SIGMA_V) ** 2) * (1 - h)
  }
  const popPath = useMemo(() => {
    const pts: Pt[] = []
    for (let k = 0; k <= 700; k++) {
      const v = lerp(-SAS_V_RANGE, SAS_V_RANGE, k / 700)
      pts.push({ x: VX(v), y: VY(population(v)) })
    }
    return toPath(pts)
    // population depends only on f and s
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, s])

  // ---- bottom: probe transmission versus laser frequency
  const BX0 = 60
  const BX1 = 730
  const BTOP = 232
  const BBASE = 352
  const FX = (x: number) => BX0 + ((x - SAS_F_MIN) / (SAS_F_MAX - SAS_F_MIN)) * (BX1 - BX0)
  const aMax = useMemo(() => {
    let m = 0
    for (let k = 0; k <= 200; k++) m = Math.max(m, sasAbsorption(lerp(SAS_F_MIN, SAS_F_MAX, k / 200), 0))
    return m
  }, [])
  const TY = (a: number) => BTOP + (a / aMax) * (BBASE - BTOP) * 0.92
  const spectra = useMemo(() => {
    const on: Pt[] = []
    const off: Pt[] = []
    for (let k = 0; k <= 900; k++) {
      const x = lerp(SAS_F_MIN, SAS_F_MAX, k / 900)
      on.push({ x: FX(x), y: TY(sasAbsorption(x, s)) })
      off.push({ x: FX(x), y: TY(sasAbsorption(x, 0)) })
    }
    return { on: toPath(on), off: toPath(off) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s])
  const features = SAS_LINES.flatMap((i, a) =>
    SAS_LINES.slice(a).map((j) => ({ f: (i.f + j.f) / 2, label: i === j ? i.label : 'CO' })),
  )
  const near = features.find((x) => Math.abs(f - x.f) < 1.5 * g)
  const shared = P > 0 && probes.some((pr) => holes.some((h) => Math.abs(pr.v - h.v) < 1.5 * SAS_LAMBDA * g))

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 400" role="img" aria-label="Saturated absorption: ground-state atoms by velocity with the holes the pump burns, and the probe transmission spectrum">
        <defs>
          {arrowHead('sas-ah-sub', SUB)}
        </defs>

        <text x={TX0} y={22} fill={TEXT} fontSize="14" fontWeight="600">
          Ground-state atoms by velocity along the beams
        </text>
        <line x1={TX0} y1={TBASE} x2={TX1 + 8} y2={TBASE} stroke={SUB} strokeWidth="1.2" markerEnd="url(#sas-ah-sub)" />
        {[-400, -200, 0, 200, 400].map((t) => (
          <g key={t}>
            <line x1={VX(t)} y1={TBASE - 3} x2={VX(t)} y2={TBASE + 3} stroke={SUB} />
            <text x={VX(t)} y={TBASE + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t > 0 ? t : t === 0 ? 0 : `−${-t}`}
            </text>
          </g>
        ))}
        <text x={TX1 + 4} y={TBASE - 8} fill={SUB} fontSize="14" textAnchor="end">
          <tspan style={MATH}>v</tspan>
          <tspan style={MAIN} fontSize="11">{'  '}(m/s)</tspan>
        </text>
        <path d={popPath} fill="none" stroke={TEXT} strokeWidth="2" />

        {/* pump holes */}
        {P > 0 &&
          holes.map((h) =>
            Math.abs(h.v) < SAS_V_RANGE ? (
              <text key={h.label} x={VX(h.v)} y={VY(population(h.v)) + 16} fill={ORANGE} fontSize="11" textAnchor="middle">
                {h.label}
              </text>
            ) : null,
          )}
        {/* probe interrogation */}
        {probes.map((pr) =>
          Math.abs(pr.v) < SAS_V_RANGE ? (
            <g key={pr.label}>
              <line x1={VX(pr.v)} y1={TBASE} x2={VX(pr.v)} y2={VY(population(pr.v))} stroke={NUTMEG} strokeWidth="3" />
              <circle cx={VX(pr.v)} cy={VY(population(pr.v))} r="4.5" fill={NUTMEG} />
              <text x={VX(pr.v)} y={VY(population(pr.v)) - 9} fill={NUTMEG} fontSize="11" textAnchor="middle">
                {pr.label}
              </text>
            </g>
          ) : null,
        )}
        <text x={TX1} y={44} fill={ORANGE} fontSize="12" textAnchor="end">
          holes burnt by the pump
        </text>
        <text x={TX1} y={60} fill={NUTMEG} fontSize="12" textAnchor="end">
          atoms the probe can absorb on
        </text>
        <text x={TX1} y={76} fill={shared ? ORANGE : SUB} fontSize="12" textAnchor="end">
          {shared ? 'probe is sampling a hole: less absorption' : 'probe and pump address different atoms'}
        </text>

        {/* probe spectrum */}
        <text x={BX0} y={BTOP - 14} fill={TEXT} fontSize="14" fontWeight="600">
          Probe transmission vs. laser frequency
        </text>
        <path d={spectra.off} fill="none" stroke={SUB} strokeWidth="1.4" strokeDasharray="5 4" />
        <path d={spectra.on} fill="none" stroke={TEXT} strokeWidth="2" />
        {features.map((x, k) => (
          <text key={k} x={FX(x.f)} y={BTOP - 2} fill={SUB} fontSize="10.5" textAnchor="middle">
            {x.label}
          </text>
        ))}
        <line x1={FX(f)} y1={BTOP + 4} x2={FX(f)} y2={BBASE + 4} stroke={CRIMSON} strokeWidth="2" />
        <circle cx={FX(f)} cy={TY(sasAbsorption(f, s))} r="5.5" fill={TEXT} stroke="#181818" strokeWidth="2" />
        <line x1={BX0} y1={BBASE + 4} x2={BX1 + 8} y2={BBASE + 4} stroke={SUB} strokeWidth="1.2" markerEnd="url(#sas-ah-sub)" />
        {[-400, -300, -200, -100, 0, 100, 200].map((t) => (
          <g key={t}>
            <line x1={FX(t)} y1={BBASE + 1} x2={FX(t)} y2={BBASE + 7} stroke={SUB} />
            <text x={FX(t)} y={BBASE + 20} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t > 0 ? t : t === 0 ? 0 : `−${-t}`}
            </text>
          </g>
        ))}
        <text x={BX1 + 4} y={BBASE - 4} fill={SUB} fontSize="12" textAnchor="end">
          MHz from F=3 → F'=4
        </text>
        <text x={BX0} y={392} fill={SUB} fontSize="12">
          - - pump blocked · — pump on{near ? ` · on the ${near.label === 'CO' ? 'crossover' : near.label} feature at ${near.f.toFixed(1)} MHz` : ''}
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="Laser frequency" value={f} min={-400} max={220} step={0.5} display={`${f.toFixed(1)} MHz`} onChange={setF} />
        <Slider label="Pump intensity s = I/Isat" value={s} min={0} max={20} step={0.5} display={s.toFixed(1)} onChange={setS} />
      </span>

      <span className="plot-caption">
        The pump travels one way and the probe the other, so at a given laser frequency they are resonant with atoms of
        opposite velocity. Scan the laser: the probe absorbs only where the pump has not already emptied the ground state.
        At a true transition both beams address the zero-velocity atoms. Halfway between two transitions, one moving class is
        resonant with the pump on one line and the probe on the other, which makes a crossover. Set the pump to zero, as a
        misaligned return beam would, and only the Doppler dip is left. The model ignores optical pumping, which changes the
        real relative heights.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 8. Fiber coupling: walking the beam with two mirrors (one axis)
 * ------------------------------------------------------------------ */

// Mirror-to-coupler distances (mm). A mirror tilt of theta deflects the beam by 2 theta.
const BW_L1 = 300
const BW_L2 = 100
// Tolerances at the coupling lens for a 4.5 mm lens and a 2.5 um fiber-mode radius at
// 780 nm: the collimated waist f lambda / (pi w) = 0.45 mm, and the angle w / f = 0.56 mrad.
const BW_W = 0.447 // mm
const BW_A = 0.556 // mrad
const BW_RANGE = 3 // mrad either side of the optimum shown on the map

/** Beam position (mm) and angle (mrad) at the coupler, relative to the fiber axis. */
const bwBeam = (t1: number, t2: number, o1: number, o2: number) => ({
  x: (2 * (BW_L1 * (t1 - o1) + BW_L2 * (t2 - o2))) / 1000,
  a: 2 * (t1 - o1 + (t2 - o2)),
})
const bwCoupling = (x: number, a: number) => Math.exp(-((x / BW_W) ** 2) - (a / BW_A) ** 2)

export function BeamWalkingExplorer() {
  const [opt, setOpt] = useState({ o1: 0.8, o2: -1.1 })
  const [t1, setT1] = useState(0)
  const [t2, setT2] = useState(0)
  const [trail, setTrail] = useState<Array<[number, number]>>([[0, 0]])
  const [showMap, setShowMap] = useState(false)
  const [best, setBest] = useState(() => {
    const start = bwBeam(0, 0, 0.8, -1.1)
    return bwCoupling(start.x, start.a)
  })

  const { x, a } = bwBeam(t1, t2, opt.o1, opt.o2)
  const eta = bwCoupling(x, a)

  const move = (n1: number, n2: number) => {
    setT1(n1)
    setT2(n2)
    const b = bwBeam(n1, n2, opt.o1, opt.o2)
    setBest((m) => Math.max(m, bwCoupling(b.x, b.a)))
    setTrail((tr) => [...tr.slice(-400), [n1, n2]])
  }

  // ---- map of coupled power over the two tilts (contours are ellipses)
  const MX0 = 40
  const MY0 = 30
  const MS = 320
  const c1 = opt.o1
  const c2 = opt.o2
  const MX = (v: number) => MX0 + ((v - (c1 - BW_RANGE)) / (2 * BW_RANGE)) * MS
  const MY = (v: number) => MY0 + MS - ((v - (c2 - BW_RANGE)) / (2 * BW_RANGE)) * MS
  const contours = useMemo(
    () =>
      [0.9, 0.5, 0.2, 0.05].map((level) => {
        const r = Math.sqrt(-Math.log(level))
        const pts: Pt[] = []
        for (let k = 0; k <= 120; k++) {
          const phi = (2 * Math.PI * k) / 120
          const xx = BW_W * r * Math.cos(phi)
          const aa = BW_A * r * Math.sin(phi)
          // invert x = 2(L1 d1 + L2 d2)/1000, a = 2(d1 + d2)
          const d1 = ((1000 * xx) / 2 - BW_L2 * (aa / 2)) / (BW_L1 - BW_L2)
          const d2 = aa / 2 - d1
          pts.push({ x: MX(opt.o1 + d1), y: MY(opt.o2 + d2) })
        }
        return { level, d: toPath(pts) + ' Z' }
      }),
    // MX/MY depend only on opt
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [opt],
  )
  const inMap = (u: number, v: number) => Math.abs(u - c1) <= BW_RANGE && Math.abs(v - c2) <= BW_RANGE

  // ---- fiber face: where the focused spot lands, and at what angle
  const FCX = 590
  const FCY = 150
  const spotUm = 4.5 * a // focus offset (um) = f (mm) * angle (mrad)
  const coneMrad = (x / 4.5) * 1000 // angle at the fiber (mrad) = position / f
  const UM_PX = 9

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 380" role="img" aria-label="Coupled power as a function of two steering-mirror tilts, with the beam's landing spot on the fiber core">
        <text x={MX0} y={20} fill={TEXT} fontSize="14" fontWeight="600">
          Coupled power over the two mirror tilts
        </text>
        <rect x={MX0} y={MY0} width={MS} height={MS} fill="none" stroke={GRID} />
        {showMap ? (
          contours.map((c) => (
            <path key={c.level} d={c.d} fill={ORANGE} fillOpacity={0.16} stroke={ORANGE} strokeOpacity={0.6} />
          ))
        ) : (
          <text x={MX0 + MS / 2} y={MY0 + MS / 2} fill={SUB} fontSize="13" textAnchor="middle">
            Hidden, as it is at the bench: you only see the power meter.
          </text>
        )}
        <path
          d={toPath(trail.filter(([u, v]) => inMap(u, v)).map(([u, v]) => ({ x: MX(u), y: MY(v) })))}
          fill="none"
          stroke={NUTMEG}
          strokeWidth="1.4"
          opacity="0.8"
        />
        {inMap(t1, t2) && <circle cx={MX(t1)} cy={MY(t2)} r="5.5" fill={TEXT} stroke="#181818" strokeWidth="2" />}
        <text x={MX0 + MS / 2} y={MY0 + MS + 20} fill={SUB} fontSize="12" textAnchor="middle">
          far mirror tilt (M1) →
        </text>
        <text x={MX0 - 10} y={MY0 + MS / 2} fill={SUB} fontSize="12" textAnchor="middle" transform={`rotate(-90 ${MX0 - 10} ${MY0 + MS / 2})`}>
          near mirror tilt (M2) →
        </text>

        {/* power meter */}
        <text x={440} y={20} fill={TEXT} fontSize="14" fontWeight="600">
          Power meter
        </text>
        <rect x={440} y={MY0} width={34} height={MS} fill="none" stroke={SUB} />
        <rect x={440} y={MY0 + MS * (1 - eta)} width={34} height={MS * eta} fill={ORANGE} />
        <line x1={434} y1={MY0 + MS * (1 - best)} x2={480} y2={MY0 + MS * (1 - best)} stroke={TEXT} strokeDasharray="3 3" />
        <text x={486} y={MY0 + MS * (1 - best) + 4} fill={SUB} fontSize="11">
          best so far
        </text>
        <text x={457} y={MY0 + MS + 20} fill={TEXT} fontSize="15" textAnchor="middle" style={MAIN}>
          {(eta * 100).toFixed(1)}%
        </text>

        {/* fiber face */}
        <text x={FCX} y={20} fill={TEXT} fontSize="14" fontWeight="600" textAnchor="middle">
          At the fiber face
        </text>
        <rect x={FCX - 120} y={FCY - 32} width={240} height={64} fill="rgba(197,155,137,0.08)" stroke={GRID} />
        <line x1={FCX - 120} y1={FCY} x2={FCX + 120} y2={FCY} stroke={GRID} strokeDasharray="3 4" />
        <circle cx={FCX} cy={FCY} r={2.5 * UM_PX} fill="none" stroke={NUTMEG} strokeWidth="2" />
        <circle
          cx={FCX + Math.max(-115, Math.min(115, spotUm * UM_PX))}
          cy={FCY}
          r={2.5 * UM_PX}
          fill={ORANGE}
          fillOpacity={0.35}
          stroke={ORANGE}
        />
        <text x={FCX} y={FCY + 52} fill={NUTMEG} fontSize="12" textAnchor="middle">
          fiber mode (2.5 µm radius)
        </text>
        <text x={FCX} y={FCY + 80} fill={SUB} fontSize="12.5" textAnchor="middle">
          spot offset {spotUm.toFixed(2)} µm · entry angle {coneMrad.toFixed(0)} mrad
        </text>
        <text x={FCX} y={FCY + 98} fill={SUB} fontSize="12.5" textAnchor="middle">
          (fiber accepts about ±{((BW_W / 4.5) * 1000).toFixed(0)} mrad)
        </text>
        <text x={FCX} y={FCY + 140} fill={TEXT} fontSize="12.5" textAnchor="middle">
          spot position follows the beam angle;
        </text>
        <text x={FCX} y={FCY + 157} fill={TEXT} fontSize="12.5" textAnchor="middle">
          entry angle follows its position at the lens
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="Far mirror M1 tilt" value={t1} min={-3} max={3} step={0.01} display={`${t1.toFixed(2)} mrad`} onChange={(v) => move(v, t2)} />
        <Slider label="Near mirror M2 tilt" value={t2} min={-4} max={3} step={0.01} display={`${t2.toFixed(2)} mrad`} onChange={(v) => move(t1, v)} />
        <span className="plot-buttons">
          <button type="button" className="plot-button" aria-pressed={showMap} onClick={() => setShowMap((m) => !m)}>
            {showMap ? 'Hide the map' : 'Reveal the map'}
          </button>
          <button
            type="button"
            className="plot-button"
            onClick={() => {
              const o1 = Math.round((Math.random() * 3 - 1.5) * 100) / 100
              const o2 = Math.round((Math.random() * 3 - 2) * 100) / 100
              const start = bwBeam(0, 0, o1, o2)
              setOpt({ o1, o2 })
              setT1(0)
              setT2(0)
              setTrail([[0, 0]])
              setBest(bwCoupling(start.x, start.a))
            }}
          >
            New alignment
          </button>
        </span>
      </span>

      <span className="plot-caption">
        Try it blind first. Peak the power with the near mirror alone, then with the far mirror alone, and watch both stall
        short of 100%. Then walk: nudge the far mirror, recover with the near mirror, and keep the change only if the new peak
        is higher. Reveal the map to see why: the region of high coupling is a long, thin diagonal ridge, and each single-knob
        move only crosses it. One axis is shown, with a 4.5 mm coupling lens and mirrors 300 mm and 100 mm from it.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 9. Time of flight: fitting sigma^2 against t^2, with systematics
 * ------------------------------------------------------------------ */

const TOF_M_OVER_KB = 1.02127e-2 // Rb-85 mass / k_B, in K s^2/m^2 (= K ms^2/mm^2)
const TOF_N = 8
const TOF_NOISE = 0.03 // fractional scatter on each fitted width

/** Small seeded generator, so moving a slider does not redraw the noise. */
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Ordinary least squares, with the slope's standard error from the residuals. */
function lineFit(xs: number[], ys: number[]) {
  const n = xs.length
  const mx = xs.reduce((s, x) => s + x, 0) / n
  const my = ys.reduce((s, y) => s + y, 0) / n
  let sxx = 0
  let sxy = 0
  for (let i = 0; i < n; i++) {
    sxx += (xs[i] - mx) ** 2
    sxy += (xs[i] - mx) * (ys[i] - my)
  }
  const slope = sxy / sxx
  const intercept = my - slope * mx
  const res = xs.map((x, i) => ys[i] - (intercept + slope * x))
  const s2 = res.reduce((s, r) => s + r * r, 0) / (n - 2)
  return { slope, intercept, res, dSlope: Math.sqrt(s2 / sxx) }
}

export function TimeOfFlightExplorer() {
  const [T, setT] = useState(150) // uK
  const [s0, setS0] = useState(0.6) // mm
  const [tMax, setTMax] = useState(12) // ms
  const [late, setLate] = useState(0) // ms; atoms freed this long after the programmed release
  const [magErr, setMagErr] = useState(0) // percent
  const [seed, setSeed] = useState(1)

  const data = useMemo(() => {
    const rand = mulberry32(seed)
    const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand())
    const v2 = (T * 1e-6) / TOF_M_OVER_KB // (mm/ms)^2
    return Array.from({ length: TOF_N }, (_, i) => {
      const tp = (tMax * (i + 1)) / TOF_N
      const t = Math.max(0, tp - late)
      const sigma = Math.sqrt(s0 * s0 + v2 * t * t) * (1 + magErr / 100) * (1 + TOF_NOISE * gauss())
      return { tp, sigma }
    })
  }, [T, s0, tMax, late, magErr, seed])
  const fit = lineFit(
    data.map((d) => d.tp ** 2),
    data.map((d) => d.sigma ** 2),
  )
  const Tfit = fit.slope * TOF_M_OVER_KB * 1e6
  const dT = fit.dSlope * TOF_M_OVER_KB * 1e6

  // ---- left: the clouds as the camera sees them
  const IX0 = 30
  const IW = 64
  const FOV = 12 // mm across each frame
  const PXMM = IW / FOV

  // ---- right: sigma^2 vs t^2 with residuals
  const PX0 = 380
  const PX1 = 730
  const PY0 = 30
  const PY1 = 250
  const xMax = tMax * tMax * 1.05
  const yMax = Math.max(...data.map((d) => d.sigma ** 2), fit.intercept + fit.slope * xMax, 0.5) * 1.1
  const yMin = Math.min(0, fit.intercept) - 0.05 * yMax
  const PX = (x: number) => PX0 + (x / xMax) * (PX1 - PX0)
  const PY = (y: number) => PY1 - ((y - yMin) / (yMax - yMin)) * (PY1 - PY0)
  const RY0 = 300
  const resMax = Math.max(...fit.res.map(Math.abs), 1e-6) * 1.3
  const RY = (r: number) => RY0 - (r / resMax) * 30

  const bias = (Tfit - T) / T

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 380" role="img" aria-label="Simulated time-of-flight images of an expanding atom cloud and a linear fit of width squared against time squared">
        <defs>
          {arrowHead('tof-ah-sub', SUB)}
          <radialGradient id="tof-cloud">
            <stop offset="0%" stopColor={NUTMEG} stopOpacity="0.95" />
            <stop offset="45%" stopColor={NUTMEG} stopOpacity="0.45" />
            <stop offset="100%" stopColor={NUTMEG} stopOpacity="0" />
          </radialGradient>
        </defs>

        <text x={IX0} y={20} fill={TEXT} fontSize="14" fontWeight="600">
          Camera frames after release
        </text>
        {data.map((d, i) => {
          const col = i % 4
          const row = Math.floor(i / 4)
          const x0 = IX0 + col * (IW + 18)
          const y0 = 34 + row * (IW + 40)
          const t = Math.max(0, d.tp - late)
          const fall = 0.5 * 9.81e-3 * t * t // mm, g in mm/ms^2
          // r = 2 sigma marks the visible edge of the gradient
          const r = Math.min(IW, 2 * d.sigma * PXMM)
          return (
            <g key={i}>
              <rect x={x0} y={y0} width={IW} height={IW} fill="#0e0e0e" stroke={GRID} />
              <clipPath id={`tof-clip-${i}`}>
                <rect x={x0} y={y0} width={IW} height={IW} />
              </clipPath>
              <circle cx={x0 + IW / 2} cy={y0 + IW * 0.3 + fall * PXMM} r={r} fill="url(#tof-cloud)" clipPath={`url(#tof-clip-${i})`} />
              <text x={x0 + IW / 2} y={y0 + IW + 14} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
                {d.tp.toFixed(1)} ms
              </text>
            </g>
          )
        })}
        <text x={IX0} y={262} fill={SUB} fontSize="11.5">
          each frame is {FOV} mm across; the cloud also falls under gravity
        </text>

        {/* fit */}
        <text x={PX0} y={20} fill={TEXT} fontSize="14" fontWeight="600">
          σ² against t²
        </text>
        <line x1={PX0} y1={PY(0)} x2={PX1 + 8} y2={PY(0)} stroke={SUB} strokeWidth="1.2" markerEnd="url(#tof-ah-sub)" />
        <line x1={PX0} y1={PY1} x2={PX0} y2={PY0 - 8} stroke={SUB} strokeWidth="1.2" markerEnd="url(#tof-ah-sub)" />
        <text x={PX1 + 4} y={PY(0) - 8} fill={SUB} fontSize="13" textAnchor="end">
          <tspan style={MATH}>t</tspan>
          <tspan style={MAIN} fontSize="9" dy="-5">2</tspan>
          <tspan style={MAIN} fontSize="11" dy="5">{'  '}(ms²)</tspan>
        </text>
        <text x={PX0 + 8} y={PY0} fill={SUB} fontSize="13">
          <tspan style={MATH}>σ</tspan>
          <tspan style={MAIN} fontSize="9" dy="-5">2</tspan>
          <tspan style={MAIN} fontSize="11" dy="5">{'  '}(mm²)</tspan>
        </text>
        <line x1={PX(0)} y1={PY(fit.intercept)} x2={PX(xMax)} y2={PY(fit.intercept + fit.slope * xMax)} stroke={ORANGE} strokeWidth="2.2" />
        {data.map((d, i) => (
          <circle key={i} cx={PX(d.tp ** 2)} cy={PY(d.sigma ** 2)} r="4.5" fill={TEXT} />
        ))}
        <circle cx={PX(0)} cy={PY(fit.intercept)} r="4" fill="none" stroke={fit.intercept < 0 ? CRIMSON : ORANGE} strokeWidth="2" />

        {/* residuals */}
        <text x={PX0} y={RY0 - 40} fill={SUB} fontSize="12">
          residuals
        </text>
        <line x1={PX0} y1={RY0} x2={PX1} y2={RY0} stroke={GRID} />
        {data.map((d, i) => (
          <g key={i}>
            <line x1={PX(d.tp ** 2)} y1={RY0} x2={PX(d.tp ** 2)} y2={RY(fit.res[i])} stroke={NUTMEG} strokeWidth="2" />
            <circle cx={PX(d.tp ** 2)} cy={RY(fit.res[i])} r="3" fill={NUTMEG} />
          </g>
        ))}

        <text x={PX0} y={352} fill={TEXT} fontSize="14">
          fitted <tspan style={MATH}>T</tspan> = {Tfit.toFixed(0)} ± {dT.toFixed(0)} µK
          <tspan fill={Math.abs(bias) > 2 * (dT / T) ? ORANGE : SUB}>
            {'   '}({bias >= 0 ? '+' : '−'}
            {Math.abs(bias * 100).toFixed(0)}% from the true {T} µK)
          </tspan>
        </text>
        <text x={PX0} y={372} fill={fit.intercept < 0 ? ORANGE : SUB} fontSize="12.5">
          intercept σ₀² = {fit.intercept.toFixed(3)} mm²{fit.intercept < 0 ? ' — negative: suspect a timing offset' : ` (true ${(s0 * s0).toFixed(3)})`}
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="True temperature" value={T} min={20} max={400} step={5} display={`${T} µK`} onChange={setT} />
        <Slider label="Initial cloud size σ₀" value={s0} min={0.2} max={1.5} step={0.05} display={`${s0.toFixed(2)} mm`} onChange={setS0} />
        <Slider label="Longest release time" value={tMax} min={3} max={20} step={0.5} display={`${tMax.toFixed(1)} ms`} onChange={setTMax} />
        <Slider label="Release happens late by" value={late} min={-1.5} max={1.5} step={0.05} display={`${late.toFixed(2)} ms`} onChange={setLate} />
        <Slider label="Magnification calibration error" value={magErr} min={-10} max={10} step={0.5} display={`${magErr > 0 ? '+' : ''}${magErr.toFixed(1)}%`} onChange={setMagErr} />
        <span className="plot-buttons">
          <button type="button" className="plot-button" onClick={() => setSeed((n) => n + 1)}>
            Retake the series
          </button>
        </span>
      </span>

      <span className="plot-caption">
        Eight release times, each width with 3% scatter. With no systematics the fit recovers the true temperature within
        its error bar. A late release shrinks every true expansion time, so the slope and the intercept both drop, and for a small cloud the intercept goes negative.
        A magnification error scales every width, which the fit cannot detect: the residuals stay flat and the temperature is
        off by twice the error. Shorten the longest release time to see the error bar grow as the lever arm shrinks.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 10. MOT beam intensity: power and waist to saturation parameter
 * ------------------------------------------------------------------ */

const ISAT_CYCLING = 1.66932 // mW/cm^2, Rb-85 F=3 -> F'=4 with sigma polarization (Steck)
const SAT_R = 16 // mm either side of the beam axis
const SAT_S_TOP = 8 // the plot clips above this

export function SaturationCalculator() {
  const [P, setP] = useState(8) // mW per beam
  const [w, setW] = useState(5) // 1/e^2 radius, mm
  const [det, setDet] = useState(-2)

  const I0 = (2 * P) / (Math.PI * (w / 10) ** 2) // mW/cm^2
  const s0 = I0 / ISAT_CYCLING
  const rate = s0 / (1 + s0 + 4 * det * det) // fraction of Gamma/2
  const rCore = s0 > 1 ? w * Math.sqrt(Math.log(s0) / 2) : 0

  const X0 = 50
  const X1 = 720
  const YB = 290
  const YT = 40
  const PX = (r: number) => X0 + ((r + SAT_R) / (2 * SAT_R)) * (X1 - X0)
  const PY = (s: number) => YB - (Math.min(s, SAT_S_TOP) / SAT_S_TOP) * (YB - YT)
  const profile = useMemo(() => {
    const pts: Pt[] = []
    for (let k = 0; k <= 300; k++) {
      const r = lerp(-SAT_R, SAT_R, k / 300)
      pts.push({ x: PX(r), y: PY(s0 * Math.exp((-2 * r * r) / (w * w))) })
    }
    return toPath(pts)
  }, [s0, w])
  const area = `${profile} L${PX(SAT_R)},${YB} L${PX(-SAT_R)},${YB} Z`

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 370" role="img" aria-label="Intensity profile across a Gaussian MOT beam, in units of the saturation intensity">
        <defs>
          {arrowHead('sat-ah-sub', SUB)}
        </defs>
        <text x={X0} y={22} fill={TEXT} fontSize="14" fontWeight="600">
          Saturation parameter across one MOT beam
        </text>
        <path d={area} fill={ORANGE} fillOpacity={0.14} />
        <path d={profile} fill="none" stroke={ORANGE} strokeWidth="2.4" />
        <line x1={X0} y1={PY(1)} x2={X1} y2={PY(1)} stroke={TEXT} strokeDasharray="5 4" />
        <text x={X1} y={PY(1) - 6} fill={TEXT} fontSize="12" textAnchor="end">
          <tspan style={MATH}>s</tspan> = 1 (<tspan style={MATH}>I</tspan> = <tspan style={MATH}>I</tspan>
          <tspan fontSize="9" dy="3">sat</tspan>
          <tspan dy="-3">)</tspan>
        </text>
        {s0 > SAT_S_TOP && (
          <text x={PX(0)} y={YT - 6} fill={ORANGE} fontSize="12" textAnchor="middle">
            peak s = {s0.toFixed(0)}, off the top of the plot
          </text>
        )}
        {/* 1/e^2 radius bracket */}
        <line x1={PX(-w)} y1={YB + 26} x2={PX(w)} y2={YB + 26} stroke={NUTMEG} strokeWidth="1.6" />
        <line x1={PX(-w)} y1={YB + 20} x2={PX(-w)} y2={YB + 32} stroke={NUTMEG} strokeWidth="1.6" />
        <line x1={PX(w)} y1={YB + 20} x2={PX(w)} y2={YB + 32} stroke={NUTMEG} strokeWidth="1.6" />
        <text x={PX(0)} y={YB + 44} fill={NUTMEG} fontSize="12" textAnchor="middle">
          1/e² diameter {(2 * w).toFixed(0)} mm
        </text>

        <line x1={X0} y1={YB} x2={X1 + 8} y2={YB} stroke={SUB} strokeWidth="1.2" markerEnd="url(#sat-ah-sub)" />
        <line x1={X0} y1={YB} x2={X0} y2={YT - 10} stroke={SUB} strokeWidth="1.2" markerEnd="url(#sat-ah-sub)" />
        {[-15, -10, -5, 0, 5, 10, 15].map((t) => (
          <g key={t}>
            <line x1={PX(t)} y1={YB - 3} x2={PX(t)} y2={YB + 3} stroke={SUB} />
            <text x={PX(t)} y={YB + 15} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t > 0 ? t : t === 0 ? 0 : `−${-t}`}
            </text>
          </g>
        ))}
        {[2, 4, 6, 8].map((t) => (
          <text key={t} x={X0 - 8} y={PY(t) + 4} fill={SUB} fontSize="11" textAnchor="end" style={MAIN}>
            {t}
          </text>
        ))}
        <text x={X1 + 4} y={YB - 8} fill={SUB} fontSize="12" textAnchor="end">
          distance from beam axis (mm)
        </text>
        <text x={X0 + 8} y={YT - 2} fill={SUB} fontSize="13" style={MATH}>
          s
        </text>

        <text x={X0} y={352} fill={TEXT} fontSize="13.5">
          peak <tspan style={MATH}>I</tspan>
          <tspan fontSize="9" dy="3">0</tspan>
          <tspan dy="-3"> = {I0.toFixed(1)} mW/cm² · peak </tspan>
          <tspan style={MATH}>s</tspan> = {s0.toFixed(2)} · scattering at the center: {(rate * 100).toFixed(1)}% of the maximum
          {rCore > 0 ? ` · s > 1 across ${(2 * rCore).toFixed(1)} mm` : ' · s < 1 everywhere'}
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="Power per beam P" value={P} min={0.5} max={30} step={0.5} display={`${P.toFixed(1)} mW`} onChange={setP} />
        <Slider label="1/e² radius w" value={w} min={1} max={15} step={0.25} display={`${w.toFixed(2)} mm`} onChange={setW} />
        <Slider label="Cooling detuning δ" value={det} min={-4} max={0} step={0.1} display={`${det.toFixed(1)} Γ`} onChange={setDet} />
      </span>

      <span className="plot-caption">
        Peak intensity is 2P/πw², so halving the radius quadruples the saturation parameter. Near resonance the scattering
        rate saturates: going from s = 2 to s = 8 raises it by only a third. Large beams at moderate s usually trap
        more atoms than small, intense ones, because the capture volume grows with the beam. Isat = 1.67 mW/cm² is the
        Rb-85 cycling-transition value.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 11. Matching coil polarity to beam handedness (1D, J=0 -> J=1)
 * ------------------------------------------------------------------ */

const PM_Z = 6 // mm either side of the field zero
const PM_DET = -2 // Gamma
const PM_S = 1
const PM_ZEE = 0.6 // linewidths per mm of displacement; about 26 G/cm for a g = 1 level

export function PolarityMatchExplorer() {
  const [coil, setCoil] = useState(1) // +1 or -1: sign of the field gradient
  const [hL, setHL] = useState(1) // helicity of the beam travelling +z, relative to its own direction
  const [hR, setHR] = useState(1) // helicity of the beam travelling -z, relative to its own direction

  // Relative to the fixed +z axis, a beam's sigma label is its helicity times the sign of its direction.
  const qL = hL
  const qR = -hR
  const r = (D: number) => PM_S / (1 + PM_S + 4 * D * D)
  // A transition with Delta m = q shifts by q * coil * PM_ZEE * z linewidths.
  const force = (z: number) => r(PM_DET - qL * coil * PM_ZEE * z) - r(PM_DET - qR * coil * PM_ZEE * z)
  const slope = (force(0.01) - force(-0.01)) / 0.02
  const kind = Math.abs(slope) < 1e-6 ? 'none' : slope < 0 ? 'restoring' : 'anti'

  // ---- left: excited sublevels versus position
  const LX0 = 40
  const LX1 = 360
  const LYC = 175
  const E_PX = 26 // px per linewidth
  const LX = (z: number) => LX0 + ((z + PM_Z) / (2 * PM_Z)) * (LX1 - LX0)
  const LY = (e: number) => LYC - e * E_PX
  const laserY = LY(PM_DET)
  // where a transition with label q crosses the laser
  const crossing = (q: number) => PM_DET / (q * coil * PM_ZEE)

  // ---- right: force versus position
  const RX0 = 410
  const RX1 = 730
  const RYC = 175
  const FS = 120 / 0.5
  const RX = (z: number) => RX0 + ((z + PM_Z) / (2 * PM_Z)) * (RX1 - RX0)
  const RY = (f: number) => RYC - f * FS
  const fPath = useMemo(() => {
    const pts: Pt[] = []
    for (let k = 0; k <= 240; k++) {
      const z = lerp(-PM_Z, PM_Z, k / 240)
      pts.push({ x: RX(z), y: RY(force(z)) })
    }
    return toPath(pts)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coil, hL, hR])

  const sigma = (q: number) => (q > 0 ? 'σ⁺' : 'σ⁻')
  const color = kind === 'restoring' ? ORANGE : kind === 'anti' ? CRIMSON : SUB
  const verdict =
    kind === 'restoring'
      ? 'Restoring: displaced atoms are pushed back to the center.'
      : kind === 'anti'
        ? 'Anti-restoring: atoms are pushed away from the center.'
        : 'No restoring force: both beams drive the same transition, so their pushes cancel.'

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 360" role="img" aria-label="Excited-state Zeeman sublevels versus position in a quadrupole field, and the resulting force for the chosen coil polarity and beam handedness">
        <defs>
          {arrowHead('pm-ah-sub', SUB)}
          {arrowHead('pm-ah-nutmeg', NUTMEG)}
          {arrowHead('pm-ah-orange', ORANGE)}
        </defs>

        <text x={LX0} y={22} fill={TEXT} fontSize="14" fontWeight="600">
          Excited sublevels across the trap
        </text>
        {[-1, 0, 1].map((m) => (
          <g key={m}>
            <line x1={LX(-PM_Z)} y1={LY(m * coil * PM_ZEE * -PM_Z)} x2={LX(PM_Z)} y2={LY(m * coil * PM_ZEE * PM_Z)} stroke={m === qL ? NUTMEG : m === qR ? ORANGE : SUB} strokeWidth={m === qL || m === qR ? 2.4 : 1.2} opacity={m === qL || m === qR ? 1 : 0.6} />
            <text x={LX(PM_Z) + 6} y={LY(m * coil * PM_ZEE * PM_Z) + 4} fill={SUB} fontSize="12" style={MAIN}>
              <tspan style={MATH}>m</tspan> = {m > 0 ? '+1' : m < 0 ? '−1' : '0'}
            </text>
          </g>
        ))}
        <line x1={LX0} y1={laserY} x2={LX1} y2={laserY} stroke={CRIMSON} strokeWidth="2" strokeDasharray="6 4" />
        <text x={LX0} y={laserY + 16} fill={CRIMSON} fontSize="12">
          laser (red-detuned)
        </text>
        {[
          { q: qL, c: NUTMEG, dir: 1, id: 'pm-ah-nutmeg' },
          { q: qR, c: ORANGE, dir: -1, id: 'pm-ah-orange' },
        ].map(({ q, c, dir, id }) => {
          const z = crossing(q)
          if (Math.abs(z) > PM_Z) return null
          return (
            <g key={dir}>
              <circle cx={LX(z)} cy={laserY} r="5" fill={c} />
              <line x1={LX(z)} y1={laserY - 26} x2={LX(z) + dir * 34} y2={laserY - 26} stroke={c} strokeWidth="2.4" markerEnd={`url(#${id})`} />
            </g>
          )
        })}
        <line x1={LX0} y1={318} x2={LX1 + 8} y2={318} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pm-ah-sub)" />
        <text x={LX(0)} y={334} fill={SUB} fontSize="12" textAnchor="middle">
          position <tspan style={MATH}>z</tspan> (field zero at the center)
        </text>
        <text x={LX0} y={48} fill={NUTMEG} fontSize="12">
          beam → (pushes +z) drives {sigma(qL)}
        </text>
        <text x={LX0} y={64} fill={ORANGE} fontSize="12">
          beam ← (pushes −z) drives {sigma(qR)}
        </text>

        <text x={RX0} y={22} fill={TEXT} fontSize="14" fontWeight="600">
          Force on an atom at rest
        </text>
        <line x1={RX0} y1={RYC} x2={RX1 + 8} y2={RYC} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pm-ah-sub)" />
        <line x1={RX(0)} y1={RYC + 130} x2={RX(0)} y2={RYC - 138} stroke={SUB} strokeWidth="1.2" markerEnd="url(#pm-ah-sub)" />
        <text x={RX1 + 4} y={RYC - 8} fill={SUB} fontSize="13" textAnchor="end" style={MATH}>
          z
        </text>
        <text x={RX(0) + 8} y={RYC - 126} fill={SUB} fontSize="13" style={MATH}>
          F
        </text>
        <path d={fPath} fill="none" stroke={color} strokeWidth="3" />
        <text x={RX0} y={334} fill={color} fontSize="13.5">
          {verdict}
        </text>
      </svg>

      <span className="plot-controls">
        <span className="plot-buttons">
          <button type="button" className="plot-button" aria-pressed={coil < 0} onClick={() => setCoil((c) => -c)}>
            Reverse coil current
          </button>
          <button type="button" className="plot-button" aria-pressed={hL < 0} onClick={() => setHL((h) => -h)}>
            Flip handedness of beam →
          </button>
          <button type="button" className="plot-button" aria-pressed={hR < 0} onClick={() => setHR((h) => -h)}>
            Flip handedness of beam ←
          </button>
        </span>
      </span>

      <span className="plot-caption">
        Handedness is defined relative to each beam's own direction, but the selection rule is set by the field axis. Two
        counter-propagating beams with the same handedness therefore drive opposite transitions, σ⁺ and σ⁻. That is what a
        MOT needs. Reverse the coils and the trap pushes atoms out until both beams are flipped too. Flip only one beam and
        both drive the same transition, so the restoring force disappears. Simplified to a J = 0 → J = 1 atom on one axis.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 12. DBR laser: cavity modes walking through the Bragg band
 * ------------------------------------------------------------------ */

// Illustrative values for a 780 nm DBR diode, not the reference diode's datasheet.
// 0.01 nm at 780 nm is 4.93 GHz. Frequencies fall as temperature and current rise.
const DBR_FSR = 30 // GHz, cavity mode spacing
const DBR_MODE_T = -34.5 // GHz/K (about 0.07 nm/K)
const DBR_BRAGG_T = -29.6 // GHz/K (about 0.06 nm/K)
const DBR_MODE_I = -1.5 // GHz/mA
const DBR_BRAGG_I = -0.5 // GHz/mA: the grating section is barely heated by the drive current
const DBR_BRAGG_FWHM = 40 // GHz
const DBR_RB = 45 // GHz: where the Rb-85 D2 line sits on this model's frequency axis
const DBR_T0 = 25
const DBR_I0 = 120

const dbrBragg = (T: number, I: number) => DBR_BRAGG_T * (T - DBR_T0) + DBR_BRAGG_I * (I - DBR_I0)
const dbrModeShift = (T: number, I: number) => DBR_MODE_T * (T - DBR_T0) + DBR_MODE_I * (I - DBR_I0)
/** The lasing mode is the cavity mode closest to the Bragg peak (strongest feedback). */
const dbrLasing = (T: number, I: number) => {
  const shift = dbrModeShift(T, I)
  const m = Math.round((dbrBragg(T, I) - shift) / DBR_FSR)
  return { m, nu: m * DBR_FSR + shift }
}

export function DbrModeExplorer() {
  const [T, setT] = useState(25)
  const [I, setI] = useState(120)

  const nuB = dbrBragg(T, I)
  const shift = dbrModeShift(T, I)
  const { m: mWin, nu } = dbrLasing(T, I)
  const toRb = nu - DBR_RB

  // ---- left: spectrum around the Bragg peak
  const SX0 = 40
  const SX1 = 360
  const SBASE = 290
  const SH = 220
  const SPAN = 100 // GHz either side of the Bragg peak
  const SX = (d: number) => SX0 + ((d + SPAN) / (2 * SPAN)) * (SX1 - SX0)
  const reflect = (d: number) => Math.exp(-4 * Math.LN2 * (d / DBR_BRAGG_FWHM) ** 2)
  const braggPath = useMemo(() => {
    const pts: Pt[] = []
    for (let k = 0; k <= 200; k++) {
      const d = lerp(-SPAN, SPAN, k / 200)
      pts.push({ x: SX(d), y: SBASE - reflect(d) * SH })
    }
    return toPath(pts)
  }, [])
  const modes: Array<{ m: number; d: number }> = []
  for (let m = Math.floor((nuB - SPAN - shift) / DBR_FSR); m <= Math.ceil((nuB + SPAN - shift) / DBR_FSR); m++) {
    const d = m * DBR_FSR + shift - nuB
    if (Math.abs(d) <= SPAN) modes.push({ m, d })
  }

  // ---- right: lasing frequency against current at this temperature
  const RX0 = 420
  const RX1 = 730
  const RY0 = 40
  const RY1 = 290
  const I_MIN = 60
  const I_MAX = 180
  const RX = (i: number) => RX0 + ((i - I_MIN) / (I_MAX - I_MIN)) * (RX1 - RX0)
  const yMid = dbrBragg(T, (I_MIN + I_MAX) / 2) - DBR_RB
  const Y_SPAN = 70
  const RY = (f: number) => RY1 - ((f - (yMid - Y_SPAN)) / (2 * Y_SPAN)) * (RY1 - RY0)
  const tuning = useMemo(() => {
    const segs: Pt[][] = []
    let cur: Pt[] = []
    let last: number | null = null
    for (let k = 0; k <= 600; k++) {
      const i = lerp(I_MIN, I_MAX, k / 600)
      const L = dbrLasing(T, i)
      if (last !== null && L.m !== last) {
        segs.push(cur)
        cur = []
      }
      last = L.m
      cur.push({ x: RX(i), y: RY(L.nu - DBR_RB) })
    }
    segs.push(cur)
    return segs.map(toPath)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [T])
  const rbInView = Math.abs(0 - yMid) < Y_SPAN

  const near = Math.abs(toRb) < 0.5
  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 370" role="img" aria-label="Cavity modes and the Bragg reflection band of a DBR laser, and the lasing frequency versus current with mode hops">
        <defs>
          {arrowHead('dbr-ah-sub', SUB)}
        </defs>

        <text x={SX0} y={22} fill={TEXT} fontSize="14" fontWeight="600">
          Cavity modes inside the Bragg band
        </text>
        <path d={braggPath} fill={NUTMEG} fillOpacity={0.12} stroke={NUTMEG} strokeWidth="1.8" />
        {modes.map(({ m, d }) => (
          <line
            key={m}
            x1={SX(d)}
            y1={SBASE}
            x2={SX(d)}
            y2={m === mWin ? SBASE - SH * 0.98 : SBASE - 18}
            stroke={m === mWin ? ORANGE : SUB}
            strokeWidth={m === mWin ? 3.2 : 1.6}
          />
        ))}
        <line x1={SX0} y1={SBASE} x2={SX1 + 8} y2={SBASE} stroke={SUB} strokeWidth="1.2" markerEnd="url(#dbr-ah-sub)" />
        {[-100, -50, 0, 50, 100].map((t) => (
          <g key={t}>
            <line x1={SX(t)} y1={SBASE - 3} x2={SX(t)} y2={SBASE + 3} stroke={SUB} />
            <text x={SX(t)} y={SBASE + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t > 0 ? t : t === 0 ? 0 : `−${-t}`}
            </text>
          </g>
        ))}
        <text x={SX1 + 4} y={SBASE + 34} fill={SUB} fontSize="12" textAnchor="end">
          GHz from the Bragg peak
        </text>
        <text x={SX0} y={44} fill={NUTMEG} fontSize="12">
          grating reflectivity
        </text>
        <text x={SX0} y={60} fill={ORANGE} fontSize="12">
          lasing mode
        </text>
        <text x={SX0} y={76} fill={SUB} fontSize="12">
          suppressed side modes (30–40 dB down)
        </text>

        <text x={RX0} y={22} fill={TEXT} fontSize="14" fontWeight="600">
          Lasing frequency vs. current at {T.toFixed(1)} °C
        </text>
        {rbInView && (
          <g>
            <line x1={RX0} y1={RY(0)} x2={RX1} y2={RY(0)} stroke={CRIMSON} strokeDasharray="5 4" />
            <text x={RX1} y={RY(0) - 6} fill={CRIMSON} fontSize="12" textAnchor="end">
              Rb-85 D2
            </text>
          </g>
        )}
        {tuning.map((d, k) => (
          <path key={k} d={d} fill="none" stroke={TEXT} strokeWidth="2.2" />
        ))}
        <circle cx={RX(I)} cy={RY(toRb)} r="5.5" fill={ORANGE} stroke="#181818" strokeWidth="2" />
        <line x1={RX0} y1={RY1} x2={RX1 + 8} y2={RY1} stroke={SUB} strokeWidth="1.2" markerEnd="url(#dbr-ah-sub)" />
        {[60, 90, 120, 150, 180].map((t) => (
          <g key={t}>
            <line x1={RX(t)} y1={RY1 - 3} x2={RX(t)} y2={RY1 + 3} stroke={SUB} />
            <text x={RX(t)} y={RY1 + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t}
            </text>
          </g>
        ))}
        <text x={RX1 + 4} y={RY1 + 34} fill={SUB} fontSize="12" textAnchor="end">
          current (mA)
        </text>

        <text x={SX0} y={352} fill={near ? ORANGE : TEXT} fontSize="13.5">
          {near
            ? `On the Rb-85 D2 line (${(toRb * 1000).toFixed(0)} MHz away): close enough for the spectroscopy scan in Module 2.`
            : `Laser is ${Math.abs(toRb).toFixed(1)} GHz ${toRb > 0 ? 'above' : 'below'} the Rb-85 D2 line.`}
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="Temperature" value={T} min={20} max={30} step={0.05} display={`${T.toFixed(2)} °C`} onChange={setT} />
        <Slider label="Current" value={I} min={I_MIN} max={I_MAX} step={0.1} display={`${I.toFixed(1)} mA`} onChange={setI} />
      </span>

      <span className="plot-caption">
        Current and temperature drag the cavity modes faster than they drag the grating's reflection peak, so the modes
        slide through the Bragg band. The laser runs on the mode nearest the peak. When a neighbor gets closer, the laser
        hops by one mode spacing, which shows up as a jump in the tuning curve. Try to land on the rubidium line away from a
        hop. The gain curve is left out: it is terahertz-wide and barely changes across this window. The coefficients are
        typical of a 780 nm DBR diode, not taken from the reference laser's datasheet, and real lasers also show hysteresis
        at the hops.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 13. Vacuum: what a pressure reading means for the atoms
 * ------------------------------------------------------------------ */

const VAC_N_PER_TORR = 3.3e16 // cm^-3 at 293 K, from n = P / k_B T
const VAC_MFP = 5e-3 // cm Torr, air at room temperature
// 1/tau = n sigma v with an effective cross section of 3e-14 cm^2 and v ~ 500 m/s: an
// order-of-magnitude estimate that gives tau ~ 2e-8 Torr s / P.
const VAC_TAU = 1 / (VAC_N_PER_TORR * 3e-14 * 5e4) // Torr s
const VAC_CHAMBER = 10 // cm, a typical chamber dimension
const VAC_REGIMES = [
  { hi: 2.88, lo: 0, name: 'rough' },
  { hi: 0, lo: -3, name: 'medium' },
  { hi: -3, lo: -8, name: 'high vacuum' },
  { hi: -8, lo: -12, name: 'UHV' },
]

/** 3.3e16 -> "3.3 × 10¹⁶" */
function sci(x: number, digits = 1) {
  if (x === 0) return '0'
  const e = Math.floor(Math.log10(Math.abs(x)))
  const m = x / 10 ** e
  const sup = String(e)
    .split('')
    .map((c) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)])
    .join('')
  return e === 0 ? m.toFixed(digits) : `${m.toFixed(digits)} × 10${sup}`
}

function lengthLabel(cm: number) {
  if (cm < 1e-4) return `${(cm * 1e7).toFixed(0)} nm`
  if (cm < 0.1) return `${(cm * 1e4).toFixed(0)} µm`
  if (cm < 100) return `${cm.toFixed(cm < 1 ? 2 : 0)} cm`
  if (cm < 1e5) return `${(cm / 100).toFixed(0)} m`
  return `${sci(cm / 1e5)} km`
}

function timeLabel(s: number) {
  if (s < 1e-3) return `${(s * 1e6).toFixed(1)} µs`
  if (s < 1) return `${(s * 1e3).toFixed(1)} ms`
  if (s < 120) return `${s.toFixed(1)} s`
  if (s < 7200) return `${(s / 60).toFixed(0)} min`
  if (s < 3 * 86400) return `${(s / 3600).toFixed(0)} h`
  return `${(s / 86400).toFixed(0)} days`
}

export function VacuumPressureExplorer() {
  const [logP, setLogP] = useState(-10)
  const P = 10 ** logP
  const n = VAC_N_PER_TORR * P
  const mfp = VAC_MFP / P
  const tau = VAC_TAU / P
  const flow = mfp < VAC_CHAMBER / 100 ? 'viscous flow' : mfp < VAC_CHAMBER ? 'transitional flow' : 'molecular flow'

  // ---- top: pressure axis with regimes
  const AX0 = 40
  const AX1 = 720
  const PX = (lp: number) => AX0 + ((2.88 - lp) / (2.88 + 12)) * (AX1 - AX0)

  // ---- rows: log axes for density, mean free path, and lifetime
  const ROWS = [
    { y: 130, label: 'molecules per cm³', lo: 4, hi: 20, val: Math.log10(n), text: sci(n), refs: [{ v: 19.4, t: 'air' }] },
    {
      y: 200,
      label: 'mean free path',
      lo: -6,
      hi: 9,
      val: Math.log10(mfp),
      text: lengthLabel(mfp),
      refs: [
        { v: Math.log10(VAC_CHAMBER), t: 'chamber' },
        { v: Math.log10(5.3e7), t: 'London–Edinburgh' },
      ],
    },
    {
      y: 270,
      label: 'MOT lifetime (estimate)',
      lo: -10,
      hi: 6,
      val: Math.log10(tau),
      text: timeLabel(tau),
      refs: [
        { v: 0, t: '1 s' },
        { v: Math.log10(60), t: '1 min' },
        { v: Math.log10(3600), t: '1 h' },
      ],
    },
  ]

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 340" role="img" aria-label="Pressure from atmosphere to ultrahigh vacuum, with the number density, mean free path, and estimated MOT lifetime at the chosen pressure">
        <text x={AX0} y={22} fill={TEXT} fontSize="14" fontWeight="600">
          Pressure (Torr)
        </text>
        {VAC_REGIMES.map((r, k) => (
          <g key={r.name}>
            <rect x={PX(r.hi)} y={34} width={PX(r.lo) - PX(r.hi)} height={26} fill={k === 3 ? ORANGE : NUTMEG} opacity={0.1 + 0.08 * k} />
            <text x={(PX(r.hi) + PX(r.lo)) / 2} y={51} fill={TEXT} fontSize="12" textAnchor="middle">
              {r.name}
            </text>
          </g>
        ))}
        {[0, -3, -6, -9, -12].map((e) => (
          <text key={e} x={PX(e)} y={76} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
            {sci(10 ** e, 0).replace('1 × ', '')}
          </text>
        ))}
        <text x={PX(2.88)} y={76} fill={SUB} fontSize="11" textAnchor="start" style={MAIN}>
          760
        </text>
        <line x1={PX(logP)} y1={30} x2={PX(logP)} y2={64} stroke={CRIMSON} strokeWidth="3" />

        {ROWS.map((row) => {
          const RX = (v: number) => AX0 + 160 + ((Math.max(row.lo, Math.min(row.hi, v)) - row.lo) / (row.hi - row.lo)) * (AX1 - AX0 - 160)
          return (
            <g key={row.label}>
              <text x={AX0} y={row.y + 4} fill={SUB} fontSize="12.5">
                {row.label}
              </text>
              <line x1={RX(row.lo)} y1={row.y} x2={RX(row.hi)} y2={row.y} stroke={GRID} strokeWidth="6" strokeLinecap="round" />
              {row.refs.map((ref) => (
                <g key={ref.t}>
                  <line x1={RX(ref.v)} y1={row.y - 9} x2={RX(ref.v)} y2={row.y + 9} stroke={SUB} />
                  <text x={RX(ref.v)} y={row.y + 24} fill={SUB} fontSize="11" textAnchor="middle">
                    {ref.t}
                  </text>
                </g>
              ))}
              <circle cx={RX(row.val)} cy={row.y} r="7" fill={ORANGE} stroke="#181818" strokeWidth="2" />
              <text x={RX(row.val)} y={row.y - 14} fill={TEXT} fontSize="12.5" textAnchor="middle" style={MAIN}>
                {row.text}
              </text>
            </g>
          )
        })}

        <text x={AX0} y={326} fill={TEXT} fontSize="13.5">
          {flow} · {tau > 1 ? 'a MOT can load and hold atoms' : 'background collisions empty the trap faster than it can load'}
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="Pressure" value={logP} min={-12} max={2.88} step={0.05} display={`${sci(P)} Torr`} onChange={setLogP} />
      </span>

      <span className="plot-caption">
        Every quantity here is proportional or inversely proportional to pressure, so each decade on the gauge is a decade
        of lifetime. The lifetime uses 1/τ = nσv with an effective cross section of 3 × 10⁻¹⁴ cm², which gives
        τ ≈ 2 × 10⁻⁸ Torr·s / P. Treat it as an order-of-magnitude guide: the real value depends on the gas species and the
        trap depth. Molecular flow begins once the mean free path exceeds the chamber size, which is where pumps stop
        pushing gas and can only wait for molecules to wander in.
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * 14. Sideband lock: the VCO frequency sets the cooling detuning
 * ------------------------------------------------------------------ */

// Rubidium-85 D2, from Steck: the repump line F=2 -> F'=3 sits a ground splitting
// (3035.73 MHz) minus the F'=4 - F'=3 spacing (120.86 MHz) above the cooling line.
const SB_REPUMP = 3035.73 - 120.86 // MHz
const SB_LINES = [
  { f: 0, label: 'cooling F=3→F′=4' },
  { f: SB_REPUMP, label: 'repump F=2→F′=3' },
]
const SB_GAMMA = 6.0666 // MHz

/** Bessel function of the first kind, by its power series (fine for x < 4). */
function besselJ(n: number, x: number) {
  let sum = 0
  let term = (x / 2) ** n
  for (let k = 1; k <= n; k++) term /= k
  for (let k = 0; k < 25; k++) {
    sum += term
    term *= -(x * x) / 4 / ((k + 1) * (k + 1 + n))
  }
  return sum
}

export function SidebandLockExplorer() {
  const [vco, setVco] = useState(2927) // MHz
  const [beta, setBeta] = useState(0.6)

  // The lock holds carrier + VCO on the repump line, so the carrier sits at repump - VCO.
  const carrier = SB_REPUMP - vco
  const detG = carrier / SB_GAMMA
  const p0 = besselJ(0, beta) ** 2
  const p1 = besselJ(1, beta) ** 2
  const p2 = besselJ(2, beta) ** 2

  // ---- top: the whole optical spectrum
  const X0 = 40
  const X1 = 720
  const F_LO = -3600
  const F_HI = 3600
  const FX = (f: number) => X0 + ((f - F_LO) / (F_HI - F_LO)) * (X1 - X0)
  const BASE = 170
  const H = 120
  const comps = [-2, -1, 0, 1, 2].map((n) => ({
    n,
    f: carrier + n * vco,
    p: besselJ(Math.abs(n), beta) ** 2,
  }))

  // ---- bottom: zoom on the cooling transition
  const Z_SPAN = 60 // MHz
  const ZX = (f: number) => X0 + ((f + Z_SPAN) / (2 * Z_SPAN)) * (X1 - X0)
  const ZBASE = 318
  const ZH = 80
  const zLine = useMemo(() => {
    const pts: Pt[] = []
    for (let k = 0; k <= 300; k++) {
      const f = lerp(-Z_SPAN, Z_SPAN, k / 300)
      pts.push({ x: ZX(f), y: ZBASE - ZH / (1 + 4 * (f / SB_GAMMA) ** 2) })
    }
    return toPath(pts)
  }, [])

  const verdict =
    detG > 0
      ? 'Blue of the cooling line: this heats, no MOT.'
      : detG > -0.5
        ? 'Barely red: weak damping.'
        : detG >= -4
          ? 'Red-detuned in the useful MOT range.'
          : 'Far red: capture weakens.'

  return (
    <span className="interactive-plot">
      <svg viewBox="0 0 760 380" role="img" aria-label="Optical spectrum of a phase-modulated laser with its first sideband locked to the repump transition, and a zoom showing the carrier's detuning from the cooling transition">
        <defs>
          {arrowHead('sb-ah-sub', SUB)}
        </defs>
        <text x={X0} y={22} fill={TEXT} fontSize="14" fontWeight="600">
          Optical spectrum (GHz from F=3 → F′=4)
        </text>
        {SB_LINES.map((l) => (
          <g key={l.label}>
            <line x1={FX(l.f)} y1={BASE + 4} x2={FX(l.f)} y2={BASE - H - 10} stroke={CRIMSON} strokeDasharray="4 4" />
            <text x={FX(l.f)} y={BASE - H - 16} fill={CRIMSON} fontSize="11.5" textAnchor="middle">
              {l.label}
            </text>
          </g>
        ))}
        {comps.map((c) =>
          c.f > F_LO && c.f < F_HI ? (
            <g key={c.n}>
              <line x1={FX(c.f)} y1={BASE} x2={FX(c.f)} y2={BASE - H * c.p} stroke={c.n === 0 ? ORANGE : c.n === 1 ? NUTMEG : SUB} strokeWidth="5" />
              <text x={FX(c.f) + (c.n === 0 ? -8 : 8)} y={BASE - H * c.p - 6} fill={c.n === 0 ? ORANGE : c.n === 1 ? NUTMEG : SUB} fontSize="11" textAnchor={c.n === 0 ? 'end' : 'start'}>
                {c.n === 0 ? 'carrier' : `n = ${c.n > 0 ? '+' : '−'}${Math.abs(c.n)}`}
              </text>
            </g>
          ) : null,
        )}
        <line x1={X0} y1={BASE} x2={X1 + 8} y2={BASE} stroke={SUB} strokeWidth="1.2" markerEnd="url(#sb-ah-sub)" />
        {[-3, -2, -1, 0, 1, 2, 3].map((t) => (
          <g key={t}>
            <line x1={FX(t * 1000)} y1={BASE - 3} x2={FX(t * 1000)} y2={BASE + 3} stroke={SUB} />
            <text x={FX(t * 1000)} y={BASE + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t > 0 ? t : t === 0 ? 0 : `−${-t}`}
            </text>
          </g>
        ))}

        {/* zoom */}
        <text x={X0} y={214} fill={TEXT} fontSize="14" fontWeight="600">
          Zoom on the cooling line (MHz)
        </text>
        <path d={zLine} fill={CRIMSON} fillOpacity={0.15} stroke={CRIMSON} strokeWidth="1.8" />
        <line x1={ZX(Math.max(-Z_SPAN, Math.min(Z_SPAN, carrier)))} y1={ZBASE} x2={ZX(Math.max(-Z_SPAN, Math.min(Z_SPAN, carrier)))} y2={ZBASE - ZH - 14} stroke={ORANGE} strokeWidth="3.5" />
        <line x1={X0} y1={ZBASE} x2={X1 + 8} y2={ZBASE} stroke={SUB} strokeWidth="1.2" markerEnd="url(#sb-ah-sub)" />
        {[-60, -40, -20, 0, 20, 40, 60].map((t) => (
          <g key={t}>
            <line x1={ZX(t)} y1={ZBASE - 3} x2={ZX(t)} y2={ZBASE + 3} stroke={SUB} />
            <text x={ZX(t)} y={ZBASE + 16} fill={SUB} fontSize="11" textAnchor="middle" style={MAIN}>
              {t > 0 ? t : t === 0 ? 0 : `−${-t}`}
            </text>
          </g>
        ))}
        <text x={X1} y={238} fill={ORANGE} fontSize="13" textAnchor="end">
          carrier detuning {carrier.toFixed(1)} MHz = {detG.toFixed(2)} Γ
        </text>
        <text x={X1} y={256} fill={SUB} fontSize="12.5" textAnchor="end">
          {verdict}
        </text>
        <text x={X0} y={368} fill={SUB} fontSize="12.5">
          power in the carrier {(p0 * 100).toFixed(0)}% · in each first sideband {(p1 * 100).toFixed(0)}% · in each second sideband {(p2 * 100).toFixed(1)}%
        </text>
      </svg>

      <span className="plot-controls">
        <Slider label="VCO frequency Ω₀/2π" value={vco} min={2880} max={2960} step={0.5} display={`${(vco / 1000).toFixed(4)} GHz`} onChange={setVco} />
        <Slider label="Modulation index β" value={beta} min={0} max={2.4} step={0.02} display={beta.toFixed(2)} onChange={setBeta} />
      </span>

      <span className="plot-caption">
        The lock holds the n = +1 sideband on the repump line, so the carrier always sits one VCO frequency below it. Turning
        the VCO up moves the carrier further red of the cooling line, without unlocking. Zero detuning needs a VCO at the
        repump–cooling spacing, 2.9149 GHz; 2.927 GHz gives about −12 MHz, or −2Γ. The modulation index sets how the power
        is shared: more sideband for repumping means less carrier for cooling, and near β = 2.4 the carrier vanishes.
      </span>
    </span>
  )
}
