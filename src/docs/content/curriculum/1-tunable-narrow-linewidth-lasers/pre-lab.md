# Pre-Lab - Tunable, Narrow-Linewidth Lasers

## Why This Matters

A magneto-optical trap only works when the laser frequency is close to an atomic resonance and remains close while the experiment runs. A generic laser diode can produce plenty of optical power near 780 nm, but its free-running spectrum is usually too broad, too unstable, and too poorly controlled for laser cooling. Understanding why requires starting with what a laser actually is.

## What Is A Laser?

**LASER** stands for **L**ight **A**mplification by **S**timulated **E**mission of **R**adiation. Every word is doing work: amplification happens in a gain medium, stimulated emission is the specific mechanism that makes the amplified light coherent (not just brighter), and radiation is the output beam.

Every laser, regardless of type, needs three ingredients:

* A **gain medium with population inversion** — more carriers sitting in an upper energy state than a lower one. This is the opposite of thermal equilibrium, and it's required: without it, a photon passing through is more likely to be absorbed than to stimulate a matching photon, and there's no net amplification.
* An **optical cavity** — reflective boundaries that send light back through the gain medium repeatedly, so amplification builds up over many passes instead of just one.
* A way to **couple light out** — one boundary of the cavity is only partially reflective, leaking a usable beam.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-01-lasing-chain.png" alt="Stimulated emission, resonator feedback, and the buildup of directional narrowband light" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Stimulated emission, resonator feedback, and the buildup of directional narrowband light.</figcaption>
</figure>

Here's how those three ingredients show up in the actual diode used in this course, not some unrelated textbook laser:

* **Gain medium:** the diode's semiconductor active region — a direct-bandgap III-V material engineered to emit near 780 nm.
* **Pumping:** forward current across the diode's p-n junction injects electrons and holes into the active region. Above a threshold current, the injected carrier population is large enough to invert the normal (equilibrium) distribution — more electrons ready to recombine and emit than are being absorbed. This is population inversion, achieved electrically instead of by gas discharge or flash lamp.
* **Cavity:** on a basic Fabry-Perot diode, the chip's own cleaved facets — a refractive-index mismatch at the edge of the crystal — act as partially-reflective mirrors, forming a cavity just hundreds of microns long. On the Photodigm DBR used here specifically, one facet plus an on-chip Bragg grating form the cavity instead of two plain facets.
* **Stimulated emission cascade:** photons from electron-hole recombination that match the cavity's resonance stimulate further recombination events on each pass between the reflective boundaries, building up coherent, amplified light instead of the random, incoherent photons an LED emits.
* **Threshold:** below threshold current, spontaneous emission dominates — dim, broad, incoherent, LED-like. Above threshold, stimulated emission takes over and coherent output turns on. This is the same threshold behavior students identify in the lab procedure's turn-on step.

The cavity here is defined by a facet plus a Bragg grating specifically, not just "two mirrors" — that specific choice, not merely having a cavity at all, is what makes this diode narrow-linewidth, covered next.

## What Makes A Laser Narrow?

Laser light is produced by stimulated emission. If one photon stimulates an excited atom or semiconductor carrier to emit another photon, the emitted photon has the same frequency, phase, direction, and polarization as the first. A resonator reinforces light that matches one of its allowed optical modes and suppresses light that does not.

A DBR's Bragg grating reflects only wavelengths near $$\lambda \approx 2n_\text{eff}\Lambda$$ (where $$\Lambda$$ is the grating period) with high reflectivity — everything else sees weak feedback. This does two things: it strongly favors one longitudinal mode over all its competitors (clean single-frequency output instead of a multimode or hopping-prone spectrum), and it extends the effective optical path the selected mode experiences, which raises the effective cavity Q for that mode. Since a laser's fundamental linewidth scales inversely with photon lifetime in the cavity, a higher-Q selected mode means a narrower line. This is the same trick an external-cavity laser (ECL) uses — wavelength-selective feedback raising effective cavity Q — just built into the chip instead of a free-space cavity.

Linewidth matters because rubidium transitions are narrow. The natural linewidth of the D2 transition is only a few megahertz. Laser cooling does not require an infinitely narrow laser, but it does require the laser frequency to be well controlled on the scale of atomic linewidths and detunings.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-01-internal-ecl-feedback.png" alt="DBR diode showing gain chip, internal Bragg-grating wavelength-selective feedback, output beam, and narrowed spectrum" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Internal wavelength-selective feedback in a DBR diode: the on-chip Bragg grating narrows the output spectrum, the same role an external cavity's grating plays in an ECL.</figcaption>
</figure>

## Cavity Modes and Feedback Selection

A laser cavity supports resonant optical modes. A simplified resonance condition is

$$
m\lambda = 2nL
$$

where $$m$$ is an integer mode number, $$\lambda$$ is wavelength, $$n$$ is refractive index, and $$L$$ is cavity length. In a diode laser, the effective cavity includes semiconductor material, coatings, and any external or internal wavelength-selective feedback. Changing temperature or current changes the refractive index and effective length, so it shifts the mode frequencies.

The gain curve of the diode is broad compared with an atomic transition. The wavelength-selective feedback narrows the competition by favoring one region of the gain curve. Good single-mode operation occurs when the gain peak, cavity mode, and feedback-selected wavelength overlap. Mode hops happen when another mode becomes more favorable.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-01-mode-competition.png" alt="Gain envelope, cavity modes, and feedback peak moving relative to each other until a different mode wins" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Gain envelope, cavity modes, and feedback peak moving relative to each other until a different mode wins.</figcaption>
</figure>

## Current Tuning

Changing diode current changes several things at once. More current usually increases optical power, but it also changes carrier density and heating inside the diode. Those changes alter the refractive index and effective cavity length, which shifts the laser frequency.

Current tuning is useful because it can be relatively fast. It is also dangerous to treat current as just a frequency knob. Too much current can damage the diode, and current changes can also change power, mode stability, and noise. Students should always respect the current limit set by the instructor or hardware documentation.

Current tuning often has a small-signal frequency response that is useful for modulation and locking. At low frequencies, current changes heat the diode as well as changing carrier density. At higher frequencies, the thermal part cannot follow as strongly, and the response can be dominated by faster electronic and refractive-index effects. This is one reason the same current input can be used both for slow tuning and for small frequency modulation in Module 3.

## Temperature Tuning

Changing the laser temperature changes the semiconductor bandgap, refractive index, and cavity length. Temperature tuning is slower than current tuning, but it provides a larger coarse tuning range. A small temperature change can move the wavelength significantly over time.

Temperature tuning also introduces patience into the experiment. A setpoint change may appear to settle electronically before the optical module is fully thermally stable. When recording tuning behavior, wait for the output to settle before deciding whether a feature is real.

Temperature also shifts the gain curve. If the gain maximum moves away from the feedback-selected mode, output power and mode stability can change even when the controller reports a stable temperature. A practical tuning map should therefore record optical power and stability, not only wavelength.

## Mode Hops

The laser does not tune smoothly forever. As current or temperature changes, the preferred cavity mode can jump. This is called a mode hop. On a wavemeter, spectrometer, or spectroscopy signal, a mode hop appears as a sudden discontinuity rather than a smooth drift.

For later modules, students should learn to identify stable operating regions. A good operating point is not merely "near 780 nm"; it is a point where the laser can be scanned across spectroscopy features and then held near a chosen transition.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-01-current-temp-tuning.png" alt="Frequency and power response to current and temperature, including smooth tuning regions and a mode hop" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Frequency and power response to current and temperature, including smooth tuning regions and a mode hop.</figcaption>
</figure>

## What The Next Module Needs

Saturated absorption spectroscopy needs a laser that can be scanned across the rubidium D2 features without repeatedly hopping away. The scan does not have to be perfectly linear, but it must be slow and continuous enough that broad absorption can be found and narrow saturated absorption features can be resolved. If the laser mode hops in the middle of the rubidium spectrum, the spectroscopy trace may look broken or misleading.

## Pre-Lab Questions

1. Why does a laser need population inversion, and how does forward current across the diode's p-n junction produce it?
2. Why is a narrow-linewidth laser useful for laser cooling even though the atom has a finite natural linewidth?
3. Why can diode current change both optical power and optical frequency?
4. Why is temperature tuning usually slower than current tuning?
5. What would a mode hop look like in a scan across an atomic resonance?
6. What safety rules must be satisfied before the laser is powered?
