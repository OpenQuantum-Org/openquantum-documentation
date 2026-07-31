# 5 - Vacuum Chambers and UHV

This module covers the vacuum system that makes trapped atoms possible. Cold atoms are slow and fragile. A single collision with room-temperature background gas can eject an atom from the trap, so the experiment needs ultrahigh vacuum, careful cleaning, correct chamber assembly, staged pumping, and bake-out discipline.

The lab focuses on assembling a vacuum chamber without damaging it or contaminating the inside. Students learn why roughing pumps, turbomolecular pumps, and ion pumps each occupy different pressure ranges, how rubidium dispensers provide vapor, and why bake-out is not an optional polish step but part of reaching useful pressure.

## Learning Goals

By the end of this section, students should be able to:

* Name the vacuum regimes from atmosphere to UHV and connect pressure to number density, mean free path, and collision rate.
* Use the Knudsen number to distinguish viscous, transitional, and molecular flow, and explain why molecular flow means gas no longer flows toward a pump.
* Identify outgassing, leaks, virtual leaks, fingerprints, trapped solvents, and dust as practical vacuum problems.
* Explain the mechanism of each pump — positive displacement, momentum transfer, and capture — and identify which flow regime each requires.
* Explain why the three pumps must be used in sequence rather than any one of them alone.
* Explain why an ion pump can maintain UHV without moving parts, and why that matters next to an optical table.
* Describe how a rubidium chromate dispenser releases rubidium vapor.
* Follow safe cleaning, handling, flange assembly, bake-out, and pumpdown practices.
* Recognize actions that can crack viewports, damage knife edges, contaminate the chamber, or overload a pump.

## Why UHV Matters

Laser-cooled atoms are cold because their center-of-mass motion has been reduced dramatically. A collision with a room-temperature background molecule transfers far more energy than the trap can tolerate. Even if the lasers and magnetic fields are perfect, background-gas collisions limit lifetime.

Ultrahigh vacuum reduces the background gas density enough that atoms can remain trapped long enough to observe, cool, image, and measure them. Vacuum quality is therefore not just an engineering preference. It is part of the atom-trapping physics.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-05-collision-lifetime.png" alt="Cold atom cloud surviving longer as background gas density decreases from poor vacuum to UHV" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Cold atom cloud surviving longer as background gas density decreases from poor vacuum to UHV.</figcaption>
</figure>

## Pressure Ranges

Vacuum is not one condition but a span of roughly fifteen orders of magnitude, and the physics changes qualitatively along the way. The conventional divisions:

| Regime | Pressure (Torr) | Number density (cm⁻³) | Mean free path |
| --- | --- | --- | --- |
| Atmosphere | 760 | 2.5 × 10¹⁹ | ~70 nm |
| Rough / low vacuum | 760 – 1 | 10¹⁹ – 10¹⁶ | ~50 µm at 1 Torr |
| Medium vacuum | 1 – 10⁻³ | 10¹⁶ – 10¹³ | ~5 cm at 10⁻³ Torr |
| High vacuum (HV) | 10⁻³ – 10⁻⁸ | 10¹³ – 10⁸ | ~50 m at 10⁻⁶ Torr |
| Ultra-high vacuum (UHV) | 10⁻⁸ – 10⁻¹² | 10⁸ – 10⁴ | ~500 km at 10⁻¹⁰ Torr |

This apparatus operates in UHV, below 10⁻¹⁰ Torr. Note what that means physically: there are still a few million molecules per cubic centimetre — "vacuum" never means empty — but a given molecule would travel roughly the distance from London to Vienna before hitting another one.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-05-vacuum-ranges.png" alt="Pressure axis from atmosphere to UHV with particle density and mean free path changing by orders of magnitude" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Pressure axis from atmosphere to UHV with particle density and mean free path changing by orders of magnitude.</figcaption>
</figure>

For an ideal gas, number density is

$$
n = \frac{P}{k_B T}
$$

and the mean free path — the average distance a molecule travels between collisions — is

$$
\lambda = \frac{k_B T}{\sqrt{2}\,\pi d^2 P}
$$

where $$d$$ is the molecular diameter. For air at room temperature this reduces to a useful rule of thumb: $$\lambda\,[\text{cm}] \approx 5\times10^{-3} / P\,[\text{Torr}]$$.

Trap lifetime follows from the collision rate,

$$
\frac{1}{\tau} \sim n\sigma v
$$

where $$\sigma$$ is an effective collision cross section and $$v$$ the relative speed. The exact lifetime depends on gas species and trap depth, but the proportionality is why pressure matters so strongly: a trapped atom is held by a fraction of a kelvin of trap depth, and a single collision with a room-temperature molecule carries enough energy to eject it instantly. Students should read the pressure gauge as a lifetime predictor, not just a number on a controller.

## Flow Regimes: Why One Pump Is Not Enough

The mean free path column above is the key to understanding pumping, because gas does not behave the same way at every pressure. What matters is not $$\lambda$$ alone but its size relative to the apparatus — captured by the **Knudsen number**:

$$
\mathrm{Kn} = \frac{\lambda}{D}
$$

where $$D$$ is a characteristic dimension, typically a tube or chamber diameter. Three regimes follow:

**Viscous (continuum) flow — $$\mathrm{Kn} < 0.01$$.** The mean free path is far shorter than the apparatus, so molecules collide overwhelmingly with *each other* rather than with the walls. The gas behaves as a continuous fluid: it has a bulk velocity, it responds to pressure gradients, and it genuinely *flows* toward a low-pressure region. For a 5 cm chamber this holds above roughly 0.1 Torr.

**Transitional (Knudsen) flow — $$0.01 < \mathrm{Kn} < 1$$.** Mean free path comparable to the apparatus. Neither description is clean, and conductance formulas here are empirical.

**Molecular flow — $$\mathrm{Kn} > 1$$.** The mean free path exceeds the apparatus, so molecules essentially never meet each other — they fly ballistically from wall to wall, bouncing in random directions. For a 5 cm chamber this holds below about 10⁻³ Torr, which is to say for the entire HV and UHV range this experiment cares about.

That last regime changes the problem completely, and it is the single most important idea in this module. **In molecular flow there is no such thing as gas flowing toward a pump.** There is no pressure gradient to push it, because there are no intermolecular collisions to transmit one. Each molecule performs an independent random walk between wall collisions and arrives at the pump — if it ever does — purely by chance. A pump cannot suck; it can only wait for molecules to wander in, and then prevent them from wandering back out.

Two practical consequences follow immediately. First, conductance becomes a purely geometric property, independent of pressure — a narrow tube throttles a big pump no matter how good the pump is. Second, no single pump can span the whole range, because a mechanism that works on a fluid is useless on a random walk, and vice versa.

## Pumping Stages

Three pumps, three mechanisms, three regimes. Each hands off to the next.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-05-pumping-stages.png" alt="Roughing pump, turbo pump, and ion pump taking over at different pressure ranges during pumpdown" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Roughing pump, turbo pump, and ion pump taking over at different pressure ranges during pumpdown.</figcaption>
</figure>

### 1. Roughing Pump — Positive Displacement (760 → 10⁻³ Torr)

A roughing pump — rotary vane, scroll, or diaphragm — is a mechanical gas mover. It traps a volume of gas at the inlet, mechanically compresses it, and exhausts it to atmosphere, then repeats. This is the only stage that discharges directly to air, and it works precisely because it operates in **viscous flow**: gas is a fluid here, so it flows into the pump inlet on its own once the pump lowers the pressure there.

Its limits are what end the stage. The compression ratio is finite, gas leaks back past the seals, and in oil-sealed pumps the oil's own vapour pressure sets a floor. As pressure falls the flow turns transitional and the gas stops obligingly flowing in, so the pump reaches an ultimate pressure around 10⁻² – 10⁻³ Torr and stalls there. Dry scroll pumps are preferred for UHV work because oil-sealed pumps can backstream hydrocarbons into the chamber — contamination that is extremely difficult to remove afterwards.

### 2. Turbomolecular Pump — Momentum Transfer (10⁻³ → 10⁻¹⁰ Torr)

A turbo pump is a stack of angled rotor blades spinning at 20,000–90,000 rpm, interleaved with fixed stator blades. Blade tip speeds reach several hundred metres per second — comparable to the mean thermal speed of the molecules themselves (about 470 m/s for nitrogen at room temperature), and that comparability is the whole design. A molecule striking the face of a fast-moving angled blade is not reflected randomly; it picks up momentum along the blade's direction of travel and is preferentially knocked toward the exhaust. Each stage biases the random walk slightly downstream, and dozens of stages in series compound that bias into a large compression ratio.

Two constraints follow directly from the mechanism:

* **It requires molecular flow to function.** The directional kick only survives if the molecule then flies ballistically to the next blade row. If it collides with other molecules on the way, the imparted momentum is randomized and the effect vanishes. Starting a turbo at atmosphere does not merely fail to pump — it churns viscous gas, overheats the rotor, and can destroy the bearings. This is why the roughing stage is mandatory, not optional.
* **It cannot exhaust to atmosphere.** A turbo maintains a compression *ratio* between its inlet and outlet, not an absolute output pressure, so its exhaust must be held at rough vacuum by the backing pump. The two run together.

One consequence is worth knowing when reading a residual gas analysis: the achievable compression ratio rises steeply with molecular mass, so a turbo compresses nitrogen by a factor of 10⁸–10⁹ but hydrogen by only 10²–10⁴. Hydrogen is therefore the dominant residual gas in a well-baked UHV system — it is the one species the turbo is worst at removing, and it diffuses out of the stainless steel walls besides.

### 3. Ion Pump — Capture (10⁻⁶ Torr and below)

An ion pump does not move gas anywhere. It has no moving parts at all. It captures molecules and holds them permanently in its own walls, which is the only strategy that works when there is no flow to exploit.

Inside is a Penning cell: an anode held at several kilovolts, titanium cathode plates, and a strong axial magnetic field from permanent magnets. The magnetic field prevents electrons from travelling straight to the anode, forcing them into long helical orbits instead. That enormously extends their path length, so even at 10⁻¹⁰ Torr — where a molecule is a rare event — an electron will eventually ionize one. The resulting positive ion is accelerated into the titanium cathode, where two things happen:

* the ion is **buried** by implantation into the metal;
* the impact **sputters** fresh titanium onto surrounding surfaces, and that clean, highly reactive film chemically getters reactive species — nitrogen, oxygen, carbon monoxide, water — as they land on it.

This dual action explains the pump's characteristic weakness. Noble gases such as argon and helium are chemically inert, so they cannot be gettered — only buried, and buried atoms can be released again when subsequent sputtering uncovers them. This produces the well-known "argon instability," where pressure periodically burps upward.

Its advantages are exactly what this experiment needs. No moving parts means **no vibration** — a turbo running next to a MOT would shake the optics — and no oil means nothing that can coat the glass cell or the viewports. It runs silently and indefinitely once started.

The constraints are equally sharp. An ion pump cannot start at high pressure: above roughly 10⁻⁵ Torr the discharge current becomes large enough to overheat the pump, and the gas load exceeds what the titanium can absorb. It must be handed a chamber that a turbo has already brought into the HV range. Its capacity is also finite — it is burying gas in a fixed amount of metal — so pump history matters.

Usefully, the discharge current is roughly proportional to the number of molecules being ionized, so an ion pump controller reads out pressure directly from its own operating current. The pump is its own gauge.

### The Handoff

The sequence follows the regimes. The roughing pump takes the chamber from atmosphere through viscous flow to about 10⁻² Torr. The turbo, backed by that roughing pump, then works the molecular-flow range down into HV — and it is during this stage that the bake-out is performed, because at these pressures the gas load is no longer air but water desorbing from the chamber walls. Once the chamber is clean and cool and the pressure is low enough, the angle valve is closed, the turbo and roughing pumps are removed entirely, and the ion pump maintains UHV on its own with no vibration and no moving parts.

Pump speed is not the only limitation at any stage. Conductance through tubes, valves, viewports, and small apertures limits how quickly gas reaches the pump, and in molecular flow that conductance is fixed by geometry alone. A chamber with a high-speed pump connected through a narrow tube pumps far more slowly than the pump rating suggests. This matters when interpreting pressure curves and deciding where to place gauges.

Ion pumps use high voltage. Treat the pump and controller as energized equipment, and follow local lockout and discharge procedures before touching any pump electrical connection.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-05-ion-pump.png" alt="Electrons ionize gas, ions accelerate into cathodes, titanium sputters, and residual gas is buried or gettered" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Electrons ionize gas, ions accelerate into cathodes, titanium sputters, and residual gas is buried or gettered.</figcaption>
</figure>

## Rubidium Dispensers

Rubidium is often introduced using a dispenser, such as a rubidium chromate source. When current heats the dispenser, chemical reactions release rubidium vapor into the chamber. The dispenser is useful because it can be activated electrically after the chamber is sealed, but it is also a contamination source if overdriven.

Students should know that more rubidium is not always better. Too little vapor makes loading slow; too much vapor can increase background pressure, contaminate viewports, and shorten trap lifetime.

The dispenser behaves thermally, not instantly. Current heats the dispenser, rubidium release increases, and the chamber pressure or MOT loading rate may respond with a delay. When tuning vapor pressure, make small changes and wait. Record current, duration, pressure response, and MOT response if a trap is already operating.

## Cleaning, Outgassing, and Bake-Out

Vacuum chambers are limited not only by leaks but also by outgassing. Water, solvents, oils, fingerprints, plastics, and trapped volumes release gas slowly. Cleaning removes contaminants before assembly. Bake-out heats the chamber to drive adsorbed gases, especially water, off internal surfaces while pumps remove them.

Bake-out must be controlled. Temperature gradients can stress viewports. Components have maximum bake temperatures. Cables, magnets, seals, and dispensers may impose limits.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-05-outgassing-bakeout.png" alt="Water and contaminants leaving chamber walls during bake-out, with pressure response and pump removal" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Water and contaminants leaving chamber walls during bake-out, with pressure response and pump removal.</figcaption>
</figure>

Two different problems can look similar on a pressure gauge: a real leak and outgassing. A real leak admits new gas from outside the chamber. Outgassing releases molecules already on or in chamber materials. Bake-out helps with outgassing but does not fix a bad seal. A leak check, rate-of-rise test, or response to local probing may be needed to distinguish them.

## Reference Bakeout Schedule and Cleanliness Protocol

The generic guidance above ("ramp slowly, hold, and cool slowly") corresponds to a concrete schedule on the OpenQuantum reference platform, useful as a starting point:

| Phase | Target temp | Rate / Duration | Notes |
| --- | --- | --- | --- |
| Ramp up | 200&#176;C | &#8804; 0.5&#176;C/min | Do not rush; thermal shock can crack the glass cell |
| Soak | 200&#176;C | 72 hours | Pump continuously; monitor pressure throughout |
| Ramp down | Room temp | &#8804; 0.5&#176;C/min | Do not rush; thermal shock can crack the glass cell |

Thermocouple placement is not a minor detail: it must sit directly against the heater tape and read as the **hottest** component in the assembly, or the temperature controller can overheat and damage the chamber before the controller "sees" the real peak temperature.

On cleanliness: the reference build's vacuum-facing parts arrive pre-cleaned from the manufacturer to a standard beyond what manual cleaning can reproduce — cleaning them again is a contamination risk, not a precaution. If contamination is suspected, the approved solvent sequence is Acetone (or Methanol) &#8594; IPA &#8594; DI water, 5 minutes of sonication per solvent, using clean nitrile gloves throughout. Flanges are tightened in a star pattern (opposite bolts in sequence, not adjacent ones) for an even, leak-free seal.

## Safety and Fragility

Vacuum chambers can be damaged by surprisingly ordinary mistakes:

* touching knife edges;
* over-tightening or unevenly tightening flanges;
* scratching viewports;
* trapping dust or lint on seals;
* venting too quickly;
* exposing a hot turbo pump to atmosphere;
* heating a viewport unevenly;
* running dispenser current without pressure monitoring.

## Review Questions

1. Why does a MOT require UHV rather than merely low pressure?
2. At 10⁻¹⁰ Torr there are still millions of molecules per cm³. Why is that acceptable when a single collision ejects a trapped atom?
3. What is the Knudsen number, and what changes physically when it crosses 1?
4. In molecular flow there is no pressure gradient to push gas toward a pump. How does each of the three pumps deal with that?
5. Why is a roughing pump needed before a turbo pump — what actually goes wrong if you start a turbo at atmosphere?
6. Why can an ion pump maintain UHV but not pump from atmosphere?
7. Why is hydrogen the dominant residual gas in a well-baked UHV system?
8. Why is an ion pump, rather than a turbo, used to hold pressure during MOT operation?
9. What does bake-out remove from chamber walls, and why is it done while the turbo is still attached?
10. Name three actions that could damage or contaminate a vacuum chamber.

## The Lab

The endpoint is a cleanly assembled chamber and a documented pumpdown plan or pumpdown record. If the chamber is already assembled by instructors, students should still practice inspection, safe handling, pump sequencing, and reading pressure behavior.

**[Open the Lab &#8594;](lab.md)**
