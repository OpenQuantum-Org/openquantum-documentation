import { useMemo, useState } from 'react'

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

const TEXT = '#FFFAF3'
const SUB = '#BABBB7'
const CRIMSON = '#89161A'
const ORANGE = '#D8491D'
const NUTMEG = '#C59B89'
const GRID = 'rgba(245, 242, 235, 0.14)'

type Pt = { x: number; y: number }

const toPath = (pts: Pt[]) =>
  pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ')

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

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
// Hyperfine spacings F'=2->3 = 63.4 MHz and F'=3->4 = 120.9 MHz, with the
// three cross-over resonances at the midpoints. Offset so the plot centres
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
        present, mixes in an absorption-shaped term that drags the zero crossing off the true line centre.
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
