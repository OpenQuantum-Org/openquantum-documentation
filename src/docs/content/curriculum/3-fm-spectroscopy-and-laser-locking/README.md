# 3 - FM Spectroscopy and Laser Locking

This module turns spectroscopy into feedback. Students add a small frequency modulation sideband to the laser, demodulate the transmitted spectroscopy signal, generate a zero-crossing error signal, and use that signal to stabilize the laser frequency to an atomic feature.

The practical idea is that an absorption peak is a good landmark, but feedback needs a signed error signal. The system must know not only that the laser is away from resonance, but which direction it should correct. FM spectroscopy and lock-in detection produce that signed signal while rejecting much of the low-frequency technical noise.

## Learning Goals

By the end of this section, students should be able to:

* Explain why direct absorption is useful for finding a resonance but inconvenient for feedback.
* Describe how current modulation or another actuator creates optical frequency sidebands.
* Explain lock-in detection as mixing with a reference followed by low-pass filtering.
* Derive the intuition that a small frequency dither measures the local slope of the absorption signal.
* Tune demodulation phase to obtain a clean zero-crossing error signal.
* Close a laser lock and diagnose gain sign, phase, offset, oscillation, and lock-point errors.

## Reference Hardware

The OpenQuantum reference platform runs the feedback loop on a **RedPitaya FPGA board** using the open-source **Linien** locking software (modulation, demodulation, PID, and lock-point selection all run on the FPGA and are configured through the Linien GUI). The "Reference Implementation" section below works through how this platform locks to a microwave-generated sideband rather than the carrier directly — worth reading closely before the lab, since it changes what "the lock point" means in practice.

## Why Direct Absorption Is Not Enough

The saturated absorption signal from Module 2 gives a stable atomic reference, but direct absorption is not yet an ideal feedback signal. At the top or bottom of a feature, the signal changes weakly with frequency. On one side of a feature the signal increases with frequency; on the other side it decreases. A feedback loop needs a signal that is zero at the desired lock point and has a sign that tells the actuator which way to correct.

Frequency-modulated spectroscopy creates that signal by adding a small periodic frequency dither to the laser and measuring how the spectroscopy signal responds.

## Sidebands and Frequency Modulation

If the laser frequency is modulated sinusoidally, the optical field can be viewed as a carrier plus sidebands. For small modulation depth, most of the power remains in the carrier, with weaker sidebands offset by the modulation frequency.

In the lab this modulation may be applied through the laser current or another available actuator. Current modulation is convenient because it can be fast, but it also introduces amplitude modulation and can couple to diode power. The measured signal is therefore a real experimental object, not a perfect textbook derivative.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-03-sidebands.png" alt="Carrier and FM sidebands moving across an absorption line as the laser frequency is scanned" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Carrier and FM sidebands moving across an absorption line as the laser frequency is scanned.</figcaption>
</figure>

A frequency-modulated optical field can be written schematically as

$$
E(t)=E_0 \cos\left(\omega_0 t+\beta \sin \omega_m t\right)
$$

where $$\omega_0$$ is the carrier frequency, $$\omega_m$$ is the modulation frequency, and $$\beta$$ is the modulation index. For small $$\beta$$, the first sidebands are the most important. In practice, the modulation index is set by the actuator response and the applied modulation amplitude.

The modulation frequency should be chosen with the experiment in mind. It should be high enough to move away from slow technical noise, but not so high that the detector, lock-in, laser actuator, or atomic response cannot follow. It should also avoid obvious electronic pickup frequencies when possible.

## Lock-In Detection

A lock-in amplifier multiplies the detector signal by a reference at the modulation frequency and then low-pass filters the product. Components of the detector signal that are phase-coherent with the reference survive. Broadband noise and unrelated fluctuations are strongly reduced.

The demodulation phase matters. If the reference phase is wrong, useful signal can appear in the quadrature channel or be mixed with unwanted amplitude modulation. Phase tuning is therefore part of the experiment, not a cosmetic setting.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-03-lockin-mixing.png" alt="Detector signal multiplied by a reference, high-frequency term removed, and phase-sensitive output retained" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Detector signal multiplied by a reference, high-frequency term removed, and phase-sensitive output retained.</figcaption>
</figure>

For a detector signal $$V(t)$$ and reference $$\cos(\omega_m t+\phi)$$, the lock-in forms a product and then averages over time. The averaging time is set by the time constant or low-pass filter. A longer time constant reduces noise but also slows the response. During a laser scan, too long a time constant can smear the signal and shift apparent zero crossings.

## From Dither To Error Signal

For small frequency modulation, the lock-in output is approximately proportional to the local slope of the absorption signal. When the carrier is on one side of a resonance, the modulation samples a rising slope. On the other side, it samples a falling slope. At the chosen lock point, the demodulated signal crosses zero.

This zero crossing is the error signal. It has three important features:

* a lock point, where the error signal is zero;
* a slope, which converts frequency errors into voltage errors;
* a capture range, outside of which the signal no longer provides useful correction.

For small modulation, the demodulated signal resembles the derivative of the absorption signal. This derivative picture is useful, but not exact when modulation depth is large, absorption is saturated, amplitude modulation is present, or the line shape is asymmetric. Students should therefore judge an error signal by whether it gives a clean, reproducible, signed zero crossing at the desired frequency.

The figure below is live — drag the sliders. The upper panel is a simulated rubidium-85 saturated absorption spectrum (real hyperfine spacings, with the cross-over resonances); the lower panel is the error signal that lock-in detection produces from it.

<error-signal-explorer></error-signal-explorer>

Three things are worth doing with it before the lab:

* **Start with a small modulation depth and increase it.** At a few megahertz the error signal is a clean derivative of the spectrum. As the dither grows past the linewidth the dispersive shape broadens, flattens, and eventually neighbouring features start to merge — you gain slope and capture range at the cost of resolution and lock-point accuracy.
* **Rotate the demodulation phase with residual AM set to zero.** The error signal simply scales by $$\cos\phi$$ and vanishes at 90°. Pure frequency modulation gives you no way to get the *shape* wrong, only the size.
* **Now add residual AM and rotate the phase again.** This is the realistic case, because modulating a diode's current modulates its power as well as its frequency. An absorption-shaped term now leaks into the demodulated output, riding on the dispersive signal and pushing the zero crossing away from the true line centre. Tuning the phase in the lab is the act of nulling exactly this contamination.

## Feedback and Laser Locking

A feedback loop measures the error signal, filters or amplifies it, and sends a correction back to the laser actuator. If the laser frequency drifts high, the correction pushes it low. If it drifts low, the correction pushes it high. The sign must be correct.

Too little gain gives a weak lock that drifts away. Too much gain can oscillate. Too much offset locks to the wrong point. Too little capture range means the laser must be manually brought near the feature before the lock can engage.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-03-feedback-loop.png" alt="Laser, vapor cell, photodiode, lock-in, servo, and actuator with disturbances corrected by feedback" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Laser, vapor cell, photodiode, lock-in, servo, and actuator with disturbances corrected by feedback.</figcaption>
</figure>

The servo can be understood as a filter between the error signal and the actuator. Proportional gain reacts to present error. Integral action corrects long-term offsets but can wind up if the laser is far from the lock. Derivative or lead compensation can improve stability in some loops but also amplifies noise if used carelessly. In this course, the important concept is loop sign and bandwidth: the correction must push the laser toward the zero crossing, and the loop must not try to correct faster than the actuator and measurement can respond.

The simulator below runs a closed loop with a realistic round-trip delay. Two disturbances are injected — a drift-like step and a sharper kick — and the servo has to reject them:

<pid-servo-simulator></pid-servo-simulator>

Working through it in the order you would tune real hardware:

* **P alone.** Raise the proportional gain from zero. The response gets faster, but a steady-state offset remains: proportional gain needs a non-zero error to produce any output at all, so it can never fully null the error it is correcting. Push P high enough and the loop rings, then oscillates — because the correction arrives late relative to the error that caused it.
* **Add I.** Integral gain accumulates error over time, so it keeps pushing until the error is genuinely zero, eliminating the offset P leaves behind. Too much I and the loop overshoots and hunts. Watch the control-output panel: if I drives the output onto its rail, the integrator has wound up and the loop will be sluggish to recover when the error reverses.
* **Add D last, if at all.** Derivative gain responds to the rate of change, which damps ringing — but it also multiplies the high-frequency noise on the error signal. On this platform the recommended starting point is $$D = 0$$, and that is usually where it stays.

The instability at high gain is not an artifact of the simulation. It comes from the loop delay, and understanding where that delay comes from is the next section.

## How the PID Runs on the FPGA

The servo in this experiment is not an analogue circuit and not a program running on a normal computer. It is a digital control loop implemented directly in FPGA logic on a RedPitaya, and that choice determines what the loop can and cannot do.

### Why an FPGA

The RedPitaya STEMlab 125-14 is built around a Xilinx Zynq system-on-chip, which contains two distinct kinds of processor: a dual-core ARM CPU and a block of reconfigurable FPGA fabric. Its analogue front end samples at 125 MS/s with 14-bit resolution — one new sample every **8 nanoseconds**.

A general-purpose CPU cannot service that. Linux is not a real-time operating system: interrupt latency and scheduler jitter run from microseconds to milliseconds, which is hundreds to millions of sample periods. Worse than being slow, it is *unpredictably* slow, and variable delay is fatal in a feedback loop — delay is phase shift, and enough phase shift turns negative feedback into positive feedback. A loop whose latency jitters has a stability margin that jitters with it.

An FPGA solves this by not being a processor at all. Rather than fetching and executing instructions, the design is laid down as actual digital circuitry: a multiplier here, an accumulator there, wired together. The mixer, the low-pass filters, the PID arithmetic, and the sweep generator are separate hardware blocks that all operate **simultaneously**, each producing a result on every clock edge. The latency through that chain is a fixed number of clock cycles — the same on every sample, forever.

The two halves of the Zynq split the work accordingly:

| | FPGA fabric | ARM CPU |
| --- | --- | --- |
| Handles | demodulation, filtering, PID, DAC output | GUI, network, plotting, parameter changes |
| Timescale | nanoseconds | milliseconds |
| Timing | deterministic, fixed latency | jittery, best-effort |

Nothing time-critical happens on the CPU. When you drag a gain slider in Linien, the CPU writes an integer into a register; the FPGA reads that register and uses the new value on its next clock cycle. The user interface can be as slow and irregular as it likes without touching the loop's timing.

### The Discrete-Time PID

The textbook controller is continuous:

$$
u(t) = K_p\,e(t) + K_i\!\int_0^t\! e(t')\,dt' + K_d\,\frac{de}{dt}
$$

The FPGA works on samples, so each term becomes its discrete equivalent with sample period $$T$$:

$$
u[n] = K_p\,e[n] \;+\; K_i T\sum_{k=0}^{n} e[k] \;+\; \frac{K_d}{T}\big(e[n] - e[n-1]\big)
$$

Each maps onto something physically simple in hardware:

* **Proportional** is a single multiply.
* **Integral** is an accumulator register — add the current error to a running total, once per clock.
* **Derivative** is one subtraction against a single stored previous sample.

All of it is fixed-point integer arithmetic; there is no floating-point unit, and gains are implemented as an integer multiply followed by a bit shift. This is why Linien's gains are dimensionless integers like $$P = 900$$, $$I = 30$$ rather than values in volts per hertz — they are register settings scaling fixed-point maths, and their absolute magnitude means nothing outside this particular signal chain.

### What Actually Limits the Bandwidth

It is tempting to conclude that a 125 MHz loop gives a 125 MHz servo. It does not, and the reason is worth understanding.

The bottleneck is the demodulation low-pass filter. Mixing the detector signal against the 3 MHz reference produces the wanted DC-ish term *and* an unwanted term at twice the modulation frequency, and the filter has to reject the latter. Rejecting a 6 MHz component means averaging over many modulation cycles, and averaging is delay. On the reference platform those filters sit at 18 kHz and 9 kHz, so the servo bandwidth is a few kilohertz at best — three or four orders of magnitude below the sample rate.

The actuator adds its own limit. The laser's response to current changes crosses over from carrier-mediated (fast) to thermal (slow) as frequency drops, so the plant does not have a flat response for the servo to work against either.

The practical consequence is a familiar trade: raising the filter cutoffs buys loop bandwidth but lets more $$2\omega$$ ripple through onto the error signal, while lowering them cleans up the error signal but slows the loop until it can no longer track real disturbances.

### Integrator Wind-Up

One failure mode deserves naming because students will hit it. If the laser sits far from the lock point — during acquisition, or after a mode hop — the error is large and one-signed for a long time, and the integrator accumulates without limit. By the time the laser reaches the lock point, the accumulated integral is enormous and continues driving the output hard in the wrong direction. The loop overshoots badly or fails to catch at all.

The standard fix, and the one implemented here, is to clamp the accumulator so it can never demand more than the actuator can deliver, and to stop integrating while the output is saturated. This is part of what Linien's "Robust" lock mode manages on your behalf; the simulator above includes the same clamp, which is why pushing the integral gain up drives the control trace onto its rail rather than off the chart.

## Reference Implementation: Sideband Locking on the OpenQuantum Platform

The generic picture above modulates the laser's own frequency and locks the carrier directly. The OpenQuantum reference platform does something more indirect: it locks a **microwave-generated sideband** to the repump transition, and the carrier's frequency is a *consequence* of that lock rather than the thing being locked directly. Working through why clarifies what "lock point" and "detuning" actually mean on this hardware.

**Sideband generation.** A microwave voltage-controlled oscillator (VCO), free-running near $$\Omega_0 \approx 2\pi \times 2.915\text{ GHz}$$, phase-modulates the diode's optical output. Modeling the field under this modulation and expanding with the Jacobi&#8211;Anger identity:

$$
E(t) = E_0\exp\!\big[i\omega_c t + i\beta\sin(\Omega_0 t)\big] = E_0\sum_n J_n(\beta)\,e^{i(\omega_c+n\Omega_0)t}
$$

gives a carrier ($$n=0$$) near the rubidium-85 F=3 &#8594; F'=4 cycling transition, and an $$n=1$$ sideband offset by $$\Omega_0$$ that lands near the F=2 &#8594; F'=3 repump transition. It is this sideband — not the carrier — that spectroscopy and locking act on.

**The 3 MHz dither modulates the microwave tuning, not the light directly.** Rather than dithering the laser frequency itself, the reference lock dithers the VCO's own tuning input:

$$
\Omega(t) = \Omega_0 + \delta\Omega\cos(\omega_d t), \qquad \omega_d = 2\pi \times 3\text{ MHz}
$$

This makes the $$n=1$$ sideband's optical frequency wobble across the repump feature at 3 MHz — the same FM-spectroscopy idea covered above, just applied to a synthesized sideband instead of to the whole laser.

**Demodulation still extracts a slope.** Taylor-expanding the photodetector response $$S(\delta)$$ around the sideband's mean detuning $$\delta_0$$ produces a term oscillating at $$\omega_d$$ with amplitude proportional to $$S'(\delta_0)$$. Lock-in demodulation at 3 MHz extracts exactly this dispersive error signal — and rejects any carrier-side contribution, since dithering $$\Omega_0$$ does not move the carrier line at all.

**Closing the loop locks the carrier through the fixed offset.** The servo holds

$$
\omega_c + \Omega_0 = \nu(F{=}2\to F'{=}3) \quad\Longrightarrow\quad \omega_c = \nu(F{=}2\to F'{=}3) - \Omega_0
$$

The atomic transition frequency is fixed by nature, but $$\Omega_0$$ — the VCO's center frequency, set by the front-panel repump-frequency knob — is a free electronic parameter. Turning that knob changes $$\Omega_0$$, and the loop responds by re-settling the carrier at a new frequency, changing its detuning from the F=3 &#8594; F'=4 cycling transition without ever unlocking or re-finding a different atomic feature. This is the mechanism behind sweeping the repump-frequency knob to search for the correct cooling detuning during MOT acquisition (Module 7).

## Review Questions

1. Why does a feedback loop need a signed error signal?
2. What is the physical meaning of the zero crossing?
3. Why does demodulation phase affect the error-signal shape?
4. What symptoms would indicate that the feedback sign is wrong?
5. Why can current modulation produce both frequency modulation and unwanted amplitude modulation?
6. Why is *jitter* in loop latency more damaging to a servo than latency that is merely large but constant?
7. The FPGA processes a new sample every 8 ns, yet the servo bandwidth is only a few kilohertz. What sets the real limit, and why?
8. Using the simulator above: raise P until the loop rings, then add I. What does the integral term fix that proportional gain alone cannot, and what new failure mode does it introduce?

## The Lab

The endpoint is a laser that can stay fixed to a chosen rubidium spectroscopy feature long enough to feed the downstream fiber and MOT alignment work. Students should document both the locked signal and the failure modes they observed while tuning the loop.

**[Open the Lab &#8594;](lab.md)**
