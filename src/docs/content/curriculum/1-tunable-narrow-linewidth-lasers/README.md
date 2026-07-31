# 1 - Tunable, Narrow-Linewidth Lasers

The laser is a Photodigm TO-8 DBR diode at 780 nm. A DBR has a Bragg grating built directly into the chip — no external cavity, no alignment, just current and temperature. That grating is what turns a normal noisy diode into something narrow and single-mode enough to address a rubidium transition. This module covers what current and temperature actually do to the output, and how to find a clean operating point before spectroscopy.

The practical endpoint is a safely operating laser whose output can be routed into spectroscopy. The conceptual endpoint is more important: students should understand why a laser for a MOT is not just "a bright 780 nm diode." It must be close to an atomic transition, narrow enough to resolve useful structure, and stable enough that the rest of the experiment can be built around it.

## Learning Goals

By the end of this section, students should be able to:

* Explain how stimulated emission, optical feedback, and a resonator produce narrowband light.
* Explain how a DBR's built-in Bragg grating selects a single longitudinal mode and narrows the linewidth relative to a bare Fabry-Perot diode — and why that's functionally the same trick an external-cavity laser (ECL) uses (wavelength-selective feedback raising the effective cavity Q), even though the grating lives inside the chip instead of a free-space cavity.
* Predict qualitatively how diode current and temperature affect output power and optical frequency.
* Explain why frequency tuning can include smooth tuning regions and mode hops.
* Operate the laser module safely and record a usable current-temperature tuning map.
* Explain why narrow linewidth and tunability are prerequisites for saturated absorption, locking, and laser cooling.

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

The rest of this section unpacks each of those steps properly. The treatment follows the standard framework in Siegman's *Lasers* — Einstein processes, inversion, gain, threshold, and cavity Q — applied to the diode in front of you.

### The Three Einstein Processes

Einstein showed that a two-level system interacting with a radiation field of spectral energy density $$\rho(\nu)$$ has exactly three processes available. Everything a laser does follows from their competition:

| Process | Rate per unit volume | What happens |
| --- | --- | --- |
| Absorption | $$B_{12}\,\rho(\nu)\,N_1$$ | photon destroyed, carrier promoted to the upper state |
| Stimulated emission | $$B_{21}\,\rho(\nu)\,N_2$$ | one photon in, **two identical photons out** |
| Spontaneous emission | $$A_{21}\,N_2$$ | photon emitted at a random time, phase, and direction |

Here $$N_1$$ and $$N_2$$ are the populations of the lower and upper states, and $$A_{21}$$, $$B_{12}$$, $$B_{21}$$ are the Einstein coefficients. Requiring these rates to balance for a system in thermal equilibrium with blackbody radiation fixes the relationships between them:

$$
g_1 B_{12} = g_2 B_{21}, \qquad \frac{A_{21}}{B_{21}} = \frac{8\pi h \nu^3 n^3}{c^3}
$$

where $$g_1, g_2$$ are the state degeneracies and $$n$$ is the refractive index. Two consequences matter for everything that follows.

**Stimulated emission produces a clone.** The photon created by stimulated emission shares the frequency, phase, direction, and polarization of the photon that triggered it. This is the entire source of laser coherence — an ordinary lamp or LED is dominated by spontaneous emission, so every photon is independent and the output is broadband and incoherent.

**Spontaneous emission is the enemy, and it grows as $$\nu^3$$.** That $$A_{21}/B_{21} \propto \nu^3$$ scaling means the ratio of "random" to "coherent" emission climbs steeply with frequency. It is why the maser (microwave) preceded the laser (optical) by several years, and — as the linewidth discussion below shows — spontaneous emission into the lasing mode is the fundamental noise floor that sets how narrow any laser can ever be.

### Population Inversion: Why It Is Hard

Net amplification requires stimulated emission to beat absorption, which from the table above means $$N_2 > (g_2/g_1) N_1$$. That condition is called population inversion, and thermal equilibrium never provides it. Boltzmann statistics give

$$
\frac{N_2}{N_1} = \frac{g_2}{g_1}\exp\!\left(-\frac{E_2-E_1}{k_B T}\right)
$$

For the rubidium D2 photon energy of 1.59 eV at room temperature, $$(E_2-E_1)/k_BT \approx 62$$, so the excited-state population is of order $$10^{-27}$$ of the ground state. A medium in thermal equilibrium at optical frequencies is a near-perfect absorber and can never amplify. Inversion is a genuinely non-equilibrium state — it is sometimes described as a formal "negative temperature," since it would require $$T < 0$$ to fit the Boltzmann expression.

Worse, **you cannot invert a strict two-level system by pumping it optically.** The same field that pumps atoms up also stimulates them back down, and the two rates are equal (up to degeneracy). Pumping harder drives the system asymptotically toward $$N_2 = (g_2/g_1)N_1$$ — transparency — and never past it. Real lasers therefore use three- or four-level schemes, where the pump populates a state that decays into the upper laser level, and the lower laser level empties quickly so it never accumulates population.

A semiconductor diode sidesteps this with a different mechanism entirely. Instead of discrete atomic levels there are conduction and valence *bands*, and instead of optical pumping there is electrical injection. Forward current pushes electrons into the conduction band and holes into the valence band fast enough that each band reaches its own internal equilibrium but the two are not in equilibrium with each other — they are described by separate quasi-Fermi levels $$E_{Fc}$$ and $$E_{Fv}$$. The condition for gain at photon energy $$h\nu$$, the semiconductor analogue of population inversion, is the **Bernard–Duraffourg condition**:

$$
E_{Fc} - E_{Fv} > h\nu > E_g
$$

The quasi-Fermi level separation must exceed the photon energy, which must in turn exceed the bandgap. Below that current the diode is an LED, and an absorber at its own wavelength; above it, the same structure amplifies.

### Gain

Once inverted, the medium amplifies. Light travelling through it grows exponentially — the sign-flipped version of Beer–Lambert absorption:

$$
\frac{dI}{dz} = \gamma I \quad\Longrightarrow\quad I(z) = I(0)\,e^{\gamma z}, \qquad \gamma(\nu) = \Delta N\,\sigma(\nu)
$$

The gain coefficient $$\gamma$$ (units of cm⁻¹) is the product of the inversion density $$\Delta N = N_2 - (g_2/g_1)N_1$$ and the **stimulated emission cross section** $$\sigma(\nu)$$. The cross section is not a free parameter — it is fixed by the same physics as spontaneous emission, scaling roughly as $$\sigma \sim \lambda^2/(2\pi)$$ times the fraction of the transition's linewidth that is radiative. Narrow transitions with short spontaneous lifetimes have large cross sections and make efficient gain media.

Two corrections matter for a real diode:

* **Confinement factor.** The optical mode is physically larger than the thin active layer, so only a fraction $$\Gamma$$ of the mode overlaps the gain region. What matters for lasing is the *modal* gain $$\Gamma\gamma$$, and $$\Gamma$$ is often well below unity.
* **Gain bandwidth.** A semiconductor's gain curve is enormously wide — tens of nanometres, roughly 10 THz at 780 nm — because it comes from a continuum of band states rather than a single sharp atomic transition. As the mode-spacing numbers below show, that means on the order of a hundred cavity modes sit under the gain curve simultaneously. This is precisely why an unaided diode is prone to running multimode and hopping between modes, and why wavelength-selective feedback is not a luxury.

### Threshold: Turning an Amplifier into an Oscillator

A gain medium alone is an amplifier. Adding feedback makes it an oscillator. Consider one round trip in a cavity of length $$L$$ with mirror reflectivities $$R_1, R_2$$, modal gain $$\Gamma\gamma$$, and distributed internal loss $$\alpha_i$$. The intensity returns to its starting point multiplied by

$$
R_1 R_2 \exp\!\left[2(\Gamma\gamma - \alpha_i)L\right]
$$

Oscillation begins when that round-trip factor reaches unity — gain exactly replaces loss — which defines the **threshold gain**:

$$
\Gamma\gamma_\text{th} = \alpha_i + \underbrace{\frac{1}{2L}\ln\!\frac{1}{R_1R_2}}_{\text{mirror loss }\alpha_m}
$$

A diode's cleaved facets need no coating to work as mirrors: the index step from semiconductor ($$n \approx 3.5$$) to air gives $$R = \left(\frac{n-1}{n+1}\right)^2 \approx 31\%$$ by Fresnel reflection alone. For a 500 µm cavity that is a mirror loss of roughly 23 cm⁻¹, comparable to typical internal losses of order 10 cm⁻¹.

The consequence of threshold is **gain clamping**, and it explains the kink students will see in the lab. Below threshold, increasing current raises carrier density and therefore gain. Once gain reaches $$\gamma_\text{th}$$, it cannot rise further: any excess gain would make the photon density grow exponentially, and that growing photon field consumes carriers by stimulated emission faster than the current supplies them. The carrier density — and hence the gain, and hence the optical frequency contribution from carriers — pins itself at the threshold value. Every additional electron injected above threshold is converted into a photon in the lasing mode. That is why the light-versus-current curve is nearly flat below threshold and steeply linear above it, with a sharp corner between.

### Cavity Modes, Photon Lifetime, and Q

The cavity only supports frequencies whose round trip is an integer number of wavelengths. Successive longitudinal modes are separated by the **free spectral range**

$$
\Delta\nu_\text{FSR} = \frac{c}{2 n_g L}
$$

using the group index $$n_g$$ rather than the phase index, because the material is dispersive. How long a photon survives in the cavity before being absorbed or leaking out is the **photon lifetime**:

$$
\frac{1}{\tau_p} = \frac{c}{n_g}\left(\alpha_i + \alpha_m\right)
$$

which sets the cavity's passive linewidth $$\Delta\nu_c = 1/(2\pi\tau_p)$$, its quality factor $$Q = 2\pi\nu\tau_p = \nu/\Delta\nu_c$$, and its finesse $$\mathcal{F} = \Delta\nu_\text{FSR}/\Delta\nu_c$$. Working these through for a representative 500 µm diode cavity ($$n_g \approx 3.6$$, $$\alpha_i \approx 10\ \text{cm}^{-1}$$, $$\alpha_m \approx 23\ \text{cm}^{-1}$$) against a classic 30 cm helium-neon tube with high-reflectivity mirrors:

| Quantity | Diode chip (500 µm) | HeNe tube (30 cm) |
| --- | --- | --- |
| Mode spacing $$\Delta\nu_\text{FSR}$$ | ~83 GHz | ~500 MHz |
| Photon lifetime $$\tau_p$$ | ~3.6 ps | ~180 ns |
| Cavity linewidth $$\Delta\nu_c$$ | ~44 GHz | ~1 MHz |
| Quality factor $$Q$$ | ~10⁴ | ~10⁸ |
| Finesse $$\mathcal{F}$$ | ~2 | ~several hundred |

The diode's numbers look terrible by comparison, and in a sense they are: a short cavity with 31%-reflective facets is a very leaky, very low-finesse resonator. What the diode gets in exchange is enormous gain per unit length — enough to reach threshold in half a millimetre — plus the ability to be tuned electrically and packaged in a can. The photon-lifetime column is the one to remember, because the next section shows that laser linewidth depends on it *quadratically*.

### The Transverse Mode and the Beam You Actually Get

Longitudinal modes set the frequency; the transverse mode sets the beam shape. The diode's active region is a waveguide roughly 1 µm × 3 µm, small enough to support only the fundamental transverse mode — good news, since it means a clean, single-lobed, diffraction-limited beam rather than a messy multi-lobed one.

The bad news is the same fact: an aperture that small diffracts hard. The far-field half-angle is approximately $$\theta \approx \lambda/\pi w_0$$, so the tightly-confined ~0.5 µm direction diverges by roughly 30° while the ~1.5 µm direction diverges by roughly 10°. That is exactly the 8° × 32° elliptical, 4:1 output quoted for this diode — the beam is elliptical for a fundamental waveguide reason, not because anything is misaligned. Module 4 spends real effort on high-numerical-aperture collimation and mode matching precisely because of this.

### Dynamics: Rate Equations and Relaxation Oscillations

The carrier density $$N$$ and photon density $$S$$ are coupled, since carriers create photons and photons consume carriers:

$$
\frac{dN}{dt} = \frac{I}{qV} - \frac{N}{\tau_n} - v_g\,g(N)\,S, \qquad
\frac{dS}{dt} = \Gamma v_g\,g(N)\,S - \frac{S}{\tau_p} + \Gamma\beta\frac{N}{\tau_n}
$$

The terms are, in order: injection, spontaneous carrier decay, stimulated recombination; then modal gain, cavity loss, and the small fraction $$\beta$$ of spontaneous emission that happens to land in the lasing mode (the seed that starts oscillation, and the noise that ultimately limits linewidth). These equations reproduce gain clamping directly: the steady-state solution above threshold pins $$g(N)$$ at the loss.

They also predict a resonance. Perturb the system and carriers and photons exchange energy back and forth with a characteristic **relaxation oscillation frequency** of order gigahertz in a diode, set by the geometric mean of the carrier and photon lifetimes. It is the fundamental dynamical timescale of the device, and it is the reason a laser diode's response to current modulation is flat only up to that resonance — relevant when Module 3 closes a feedback loop through this same current input.

## What Makes A Laser Narrow?

Everything so far explains how a laser oscillates. What sets the *width* of the line it oscillates on is a separate question, and the answer traces back to the one process that cannot be engineered away: spontaneous emission into the lasing mode.

Every spontaneously emitted photon that lands in the lasing mode adds a small vector of random phase to the circulating field. Individually these are tiny; accumulated, they cause the laser's phase to random-walk, and a phase that diffuses is a frequency that is not perfectly sharp. Working this out gives the **Schawlow–Townes limit**:

$$
\Delta\nu_\text{ST} \;\sim\; \frac{2\pi h\nu\,(\Delta\nu_c)^2}{P_\text{out}}\,n_\text{sp}
$$

where $$n_\text{sp} \ge 1$$ is the spontaneous emission factor, which approaches unity for a perfectly inverted medium. The prefactor convention varies between references; the scaling is what matters, and it is worth stating explicitly:

* **Linewidth falls as $$1/P_\text{out}$$.** More photons in the mode means each random spontaneous kick perturbs the total phase less. Running a laser harder makes it spectrally purer.
* **Linewidth falls as $$(\Delta\nu_c)^2$$, and therefore as $$1/\tau_p^2$$.** This is the crucial one. Photon lifetime enters *quadratically*. Doubling how long a photon survives in the cavity narrows the line by a factor of four. Every technique in this course for narrowing a laser — the on-chip Bragg grating here, an external cavity, and eventually locking to an atomic reference in Module 3 — is ultimately a way of buying effective photon lifetime or frequency discrimination.

Semiconductor lasers then pay a penalty no gas laser does. In a diode, carrier density changes both the gain *and* the refractive index — the imaginary and real parts of the susceptibility are coupled. Every spontaneous emission event that perturbs the photon number also perturbs the carrier density, which shifts the index, which shifts the phase. This amplitude-to-phase coupling is quantified by **Henry's linewidth enhancement factor** $$\alpha_H$$, the ratio of the index change to the gain change with carrier density, and it multiplies the linewidth:

$$
\Delta\nu = \Delta\nu_\text{ST}\left(1 + \alpha_H^2\right)
$$

Typical semiconductor values are $$\alpha_H \approx 2$$–$$6$$, so the line is broadened by a factor of 5 to 37 relative to the Schawlow–Townes floor. A HeNe has $$\alpha_H \approx 0$$. Between the low cavity Q from the table above and this factor, a bare Fabry–Perot diode typically runs tens of megahertz wide — comparable to or worse than the rubidium features it is supposed to resolve.

This is what the Bragg grating fixes. A DBR's grating reflects only wavelengths near $$\lambda \approx 2n_\text{eff}\Lambda$$ (where $$\Lambda$$ is the grating period); everything else sees weak feedback. It buys three things at once:

* **Single-mode selection.** Of the ~100 cavity modes under the broad semiconductor gain curve, only the one inside the grating's narrow reflection band gets strong feedback. That suppresses mode partition and delivers a clean single-frequency output, typically with 30–40 dB of side-mode suppression.
* **Longer effective cavity.** Reflection from a grating is distributed, not abrupt: light penetrates some effective depth before turning around. The mode therefore behaves as though the cavity were longer than the gain section alone, raising $$\tau_p$$ — which, being a quadratic lever on linewidth, is worth more than it first appears.
* **Dispersive feedback.** Near the Bragg condition the grating's reflection phase varies steeply with frequency. That steep $$d\phi/d\omega$$ resists frequency excursions, adding frequency discrimination that a plain mirror simply does not provide.

The net result is roughly a megahertz or better, versus tens of megahertz for a bare diode. An external-cavity laser (ECL) plays the same game by a different route — a centimetre-scale physical cavity gives a much longer photon lifetime and reaches ~100 kHz — at the cost of alignment, mechanical stability, and acoustic sensitivity. The DBR trades some ultimate linewidth for a monolithic device with nothing to align, which is the right trade for a teaching platform.

Linewidth matters here because rubidium transitions are narrow. The natural linewidth of the D2 transition is only a few megahertz. Laser cooling does not require an infinitely narrow laser, but it does require the laser frequency to be well controlled on the scale of atomic linewidths and detunings — which a DBR at ~1 MHz satisfies, and a bare Fabry–Perot diode does not.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-01-internal-ecl-feedback.png" alt="DBR diode showing gain chip, internal Bragg-grating wavelength-selective feedback, output beam, and narrowed spectrum" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Internal wavelength-selective feedback in a DBR diode: the on-chip Bragg grating narrows the output spectrum, the same role an external cavity's grating plays in an ECL.</figcaption>
</figure>

## Cavity Modes and Feedback Selection

The cavity resonance condition from above — an integer number of half-wavelengths fitting the round trip, $$m\lambda = 2nL$$ — is the key to understanding how this laser tunes at all. Nothing in the experiment moves the facets. What current and temperature actually change is the refractive index and, slightly, the physical length, and since the mode frequencies depend on the product $$nL$$, changing either drags the whole comb of cavity modes across the spectrum.

But three things move independently as you tune, and they do not move together:

* the **cavity modes**, spaced by the free spectral range, dragged by changes in $$nL$$;
* the **gain curve**, whose peak follows the semiconductor bandgap and shifts mainly with temperature;
* the **Bragg reflection peak**, set by $$\lambda \approx 2n_\text{eff}\Lambda$$ — fixed by the fabricated grating period $$\Lambda$$, and moving only through the index $$n_\text{eff}$$.

Clean single-mode operation happens when all three overlap: a cavity mode sits inside the grating's reflection band, near enough the gain peak to win. Because they tune at different rates, they eventually walk out of alignment — at which point a neighbouring mode becomes the favoured one and the laser hops. That is the underlying reason the tuning behaviour in the next two sections is piecewise-continuous rather than smooth.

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

## Review Questions

1. Why does a laser need population inversion, and how does forward current across the diode's p-n junction produce it?
2. Why can a strict two-level system never be inverted by optical pumping, no matter how hard you pump it?
3. Above threshold, why does the gain stop increasing with current even though the output power keeps rising?
4. Laser linewidth scales as $$1/\tau_p^2$$. Explain why that quadratic dependence makes wavelength-selective feedback such an effective way to narrow a diode laser.
5. A diode cavity has a finesse of about 2, versus several hundred for a HeNe. Why is a diode still a practical laser despite such a leaky resonator?
6. Why is a narrow-linewidth laser useful for laser cooling even though the atom has a finite natural linewidth?
7. Why can diode current change both optical power and optical frequency?
8. Why is temperature tuning usually slower than current tuning?
9. What would a mode hop look like in a scan across an atomic resonance?
10. What safety rules must be satisfied before the laser is powered?

## Further Reading

* Anthony E. Siegman, *Lasers* (University Science Books, 1986) — the standard graduate reference for everything in the "What Is A Laser?" section above. Chapters 1–4 cover the Einstein processes and atomic rate equations, 7 and 10–13 cover gain, pumping, threshold, and oscillation dynamics, 11 and 14–16 cover resonators, photon lifetime, and cavity Q, and 24–25 cover the Schawlow–Townes linewidth limit.
* C. H. Henry, "Theory of the linewidth of semiconductor lasers," *IEEE Journal of Quantum Electronics* **18**, 259 (1982) — the origin of the $$(1 + \alpha_H^2)$$ linewidth enhancement factor.

## The Lab

**[Open the Lab &#8594;](lab.md)**
