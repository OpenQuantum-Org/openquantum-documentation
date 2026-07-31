# 4 - Fiber Coupling and Polarization Control

This module teaches students how to deliver clean light from the laser and spectroscopy table into the rest of the apparatus. The main experimental task is coupling the locked laser into a polarization-maintaining fiber.

Fiber coupling is both a practical skill and a conceptual bridge. A single-mode fiber accepts only one spatial mode, so it acts like a spatial filter. A polarization-maintaining fiber preserves a preferred linear polarization only when the input polarization is aligned to one of its principal axes. The lab therefore combines Gaussian mode matching, careful steering, polarization optics, and power budgeting.

## Learning Goals

By the end of this section, students should be able to:

* Explain linear, circular, and elliptical polarization using electric-field components.
* Predict how mirrors, half-wave plates, quarter-wave plates, and polarizing beam splitters affect polarization.
* Explain how total internal reflection and the V-number determine whether a fiber is single-mode, and why a single-mode fiber acts as a spatial filter.
* Explain how strain rods create the stress birefringence that defines a PM fiber's slow and fast axes.
* Align input polarization to the PM fiber slow axis and measure polarization extinction.
* Explain why fiber-coupling efficiency depends on mode overlap, angle, position, waist size, and wavefront curvature.
* Explain why two steering mirrors are required to couple into a fiber, and why optimizing one knob at a time stalls on a ridge.
* Couple light into a PM fiber using the beam-walking technique, without chasing false maxima.

## Why Fiber Coupling Is Hard

A single-mode fiber only accepts light that matches its spatial mode. Good coupling requires the incoming beam to have the right position, angle, waist size, and wavefront curvature at the fiber face. A beam can look well aligned to the eye and still couple poorly because its mode is mismatched.

Polarization-maintaining fiber adds another requirement: the input polarization must align to a principal axis of the fiber. If it does not, light enters both axes and the output polarization can drift or beat as environmental conditions change.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-04-gaussian-mode-match.png" alt="Incoming Gaussian mode changing waist size and position until it overlaps the PM fiber mode" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Incoming Gaussian mode changing waist size and position until it overlaps the PM fiber mode.</figcaption>
</figure>

## How a Single-Mode Fiber Works

A fiber guides light by total internal reflection. The core is doped to have a slightly higher refractive index than the surrounding cladding, so a ray striking the boundary shallowly enough is reflected back into the core rather than escaping. That sets the acceptance cone, described by the numerical aperture:

$$
\text{NA} = \sqrt{n_\text{core}^2 - n_\text{clad}^2}
$$

Light arriving at a steeper angle than $$\arcsin(\text{NA})$$ simply is not guided — it leaks into the cladding and is lost. This is the first thing that limits coupling: your focused beam's convergence angle must fit inside the fiber's acceptance cone.

But the ray picture is not the whole story, and the part it misses is exactly what makes single-mode fiber useful. A fiber core is a waveguide, and a waveguide supports a discrete set of **modes** — specific transverse field patterns that propagate without changing shape. How many exist is set by the dimensionless V-number:

$$
V = \frac{2\pi a}{\lambda}\,\text{NA}
$$

where $$a$$ is the core radius. Below $$V = 2.405$$ — the first zero of the Bessel function $$J_0$$ — every higher-order mode is cut off, and the fiber supports exactly one guided mode, the fundamental LP$$_{01}$$, whose transverse profile is very nearly Gaussian.

This is a demanding condition at 780 nm. A typical single-mode fiber for this wavelength has a core diameter of roughly 4–5 µm and NA ≈ 0.13, giving $$V \approx 2.3$$ — just under cutoff. For comparison, a 50 µm multimode fiber has $$V \approx 40$$ and supports on the order of a thousand modes; light emerging from it is a speckled mess whose pattern changes when you touch the fiber.

The single guided mode is what makes the fiber a **spatial filter**, and this is the property the experiment actually wants:

* Whatever the input beam looks like — astigmatic, elliptical, aberrated by a misplaced asphere — only the component that overlaps LP$$_{01}$$ is guided. Everything else radiates away in the first few centimetres.
* The output is therefore always the same clean, near-Gaussian mode, and its shape does not depend on the input alignment. Misalignment costs you *power*, not beam quality.
* The fiber also decouples the two ends mechanically. Wherever the laser drifts, the beam leaving the fiber points where the fiber port points.

The catch is the same fact seen from the other side. Because only the LP$$_{01}$$ overlap is transmitted, the fiber is ruthless about mismatch: a beam that looks perfectly aligned by eye can couple almost nothing. The mode-field diameter — slightly larger than the core, since the mode extends a little into the cladding — is roughly 5 µm here, so the focused spot must land on a target a few micrometres across, at the right angle, with the right waist size. That is what the rest of this module is about.

## Polarization Basics

Light is an electromagnetic wave. For a beam propagating along a given direction, the electric field oscillates in the transverse plane. Linear polarization means the field oscillates along a fixed line. Circular polarization means the field vector rotates with constant magnitude. Elliptical polarization is the general case.

A half-wave plate rotates linear polarization. If the input polarization is at angle $$\theta$$ relative to the waveplate axis, the output polarization rotates by $$2\theta$$. A quarter-wave plate converts linear polarization to circular polarization when the input is at 45 degrees to the waveplate axes.

Using Jones vectors, horizontal and vertical linear polarization can be represented as

$$
\begin{pmatrix}1\\0\end{pmatrix}
\qquad\text{and}\qquad
\begin{pmatrix}0\\1\end{pmatrix}.
$$

Waveplates change the relative phase between components along their fast and slow axes. A half-wave plate adds a phase difference of $$\pi$$. A quarter-wave plate adds a phase difference of $$\pi/2$$. The axes printed on a mount are therefore not just mechanical marks; they define which field component is delayed.

## Mirrors and Polarizing Beam Splitters

Mirrors can change the handedness convention for circular polarization because handedness is defined relative to propagation direction. This is one reason polarization diagrams must include arrows showing beam direction.

A polarizing beam splitter transmits one linear polarization and reflects the orthogonal one. With a half-wave plate before a PBS, students can build a variable power splitter: rotating the waveplate changes how much power goes into each PBS output.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-04-pbs-waveplate-power.png" alt="Half-wave plate rotating polarization before a PBS and smoothly changing transmitted and reflected powers" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Half-wave plate rotating polarization before a PBS and smoothly changing transmitted and reflected powers.</figcaption>
</figure>

For an ideal PBS, the transmitted power follows a Malus-law dependence on the angle between the input polarization and the PBS axis:

$$
P = P_0 \cos^2 \theta.
$$

Real optics have finite extinction ratios. A small leakage through the wrong port is normal, but poor extinction can also indicate dirty optics, stress birefringence, incorrect waveplate angle, or a beam that is not well collimated through the optic.

## PM Fiber and Strain Rods

An ordinary single-mode fiber does *not* preserve polarization, and the reason is worth understanding. The fundamental mode actually comes in two orthogonal polarization states, and in a perfectly circular, unstressed core they have identical propagation constants — they are degenerate. Degenerate modes couple readily: any small perturbation, a gentle bend, a twist, a temperature change, mixes them. Light that goes in linearly polarized comes out in a polarization state that wanders as the room warms up or someone nudges the cable.

A polarization-maintaining fiber fixes this by deliberately destroying the symmetry, using **stress-applying parts** — usually called strain rods. Two rods of a different glass, typically boron-doped borosilicate with a much larger thermal expansion coefficient than pure silica, are embedded in the cladding on either side of the core.

The mechanism is thermal. The fiber is drawn hot, with everything soft and stress-free. As it cools, the rods try to contract substantially more than the surrounding silica, but they are fused in place and cannot. The result is a permanent, strongly asymmetric stress field frozen across the core — squeezed along the axis joining the rods, relatively relieved perpendicular to it.

Glass is photoelastic: its refractive index depends on mechanical stress. That asymmetric stress therefore produces asymmetric refractive index — a **slow axis** (higher index, along one direction) and a **fast axis** (lower index, perpendicular). The two polarization states are no longer degenerate. Common geometries are named for how the rods look in cross-section: PANDA (two round rods flanking the core), bow-tie, and elliptical-clad.

The size of the effect is described by the beat length, the distance over which the two axes accumulate one full wave of relative phase:

$$
L_B = \frac{\lambda}{\Delta n}
$$

With a typical $$\Delta n \approx 3\text{–}5 \times 10^{-4}$$, the beat length at 780 nm is only a couple of millimetres. That is the whole point: to couple light between two modes, a perturbation has to vary on the scale of their beat length. Ordinary bends, twists, and thermal gradients are far too gradual to supply that spatial frequency, so the coupling is strongly suppressed and light launched on one axis *stays* on it.

That last clause is the catch, and it is why the connector key matters so much. The fiber only maintains polarization for light travelling along a principal axis. Launch at some angle $$\theta$$ to the slow axis and you split the power between both axes — $$\cos^2\theta$$ on one, $$\sin^2\theta$$ on the other — and the two components accumulate a relative phase that drifts with temperature and handling. The output then cycles through elliptical states unpredictably, which is the exact failure the fiber was chosen to prevent. The key on the connector is a mechanical registration feature that holds the fiber's slow axis at a known orientation relative to the port, so the launch angle is repeatable.

Misalignment is unforgiving in decibels but forgiving in power, which makes it easy to miss:

$$
\text{ER} = -20\log_{10}(\tan\theta)
$$

A 1° launch error still couples 99.97% of the power, so nothing looks wrong on a power meter — but it caps the extinction ratio at about 35 dB. At 2° it is 29 dB, and at 5° about 21 dB. You cannot diagnose this by watching transmitted power; it has to be measured with an analyzer.

To align to the slow axis, students prepare linear polarization, rotate it while monitoring output through an analyzer, and maximize the extinction ratio. Some fibers or connectors mark the axis; those marks are helpful, but measurement is still the authority.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-04-pm-fiber-axes.png" alt="Input polarization projected onto slow and fast fiber axes, showing pure-axis launch versus mixed-axis launch" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Input polarization projected onto slow and fast fiber axes, showing pure-axis launch versus mixed-axis launch.</figcaption>
</figure>

The extinction ratio is commonly expressed as

$$
\text{ER} = 10\log_{10}\left(\frac{P_\text{max}}{P_\text{min}}\right)\ \text{dB}.
$$

Large extinction ratio means the output is close to a single linear polarization state. If extinction changes when the fiber is moved gently, the launch may not be aligned to a principal axis or the fiber may be stressed.

## Mode Matching

The coupling efficiency can be understood as an overlap integral between the incoming optical mode and the fiber mode. Practically, students optimize:

* lateral position at the fiber face;
* beam angle into the fiber;
* waist size;
* waist location;
* polarization alignment for PM fiber;
* cleanliness of optics and connector faces.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-04-fiber-alignment-parameters.png" alt="Position, angle, waist size, and waist location errors each reducing coupling efficiency" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Position, angle, waist size, and waist location errors each reducing coupling efficiency.</figcaption>
</figure>

For two perfectly aligned Gaussian modes, coupling is high when the waist sizes and waist locations match. Lateral offset, angular tilt, and wavefront curvature mismatch all reduce overlap. This is why a fiber coupler often has both steering mirrors upstream and fine translation at the coupler. Upstream mirrors primarily control beam position and angle; lenses control waist size and location.

## Beam Walking: Why Two Mirrors

Once the lenses have set the waist, four things remain adjustable, and all four must be right at once: the beam's horizontal and vertical **position** at the fiber face, and its horizontal and vertical **angle** going in. Four degrees of freedom.

A steering mirror on a kinematic mount has exactly two: tilt about horizontal and vertical axes. So two mirrors give four adjustments for four unknowns — which is not a coincidence, it is why fiber-coupling setups almost always have exactly two mirrors before the coupler.

One mirror is provably not enough, and the reason is geometric. Tilting a single mirror pivots the beam about a fixed point on its surface, so it changes position and angle at the fiber **together**, in a fixed ratio set by the distance to the coupler. There is no tilt of one mirror that moves the beam sideways without also tipping it. To reach an arbitrary (position, angle) pair you need two pivot points separated along the beam — then the near mirror's tilt is felt mostly as an angle change at the fiber, the far mirror's mostly as a position change, and their combination spans the full space.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-04-hill-climb-coupling.png" alt="Coupled power as a two-dimensional peak, with mirror and coupler adjustments climbing toward maximum transmission" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Coupled power as a two-dimensional peak, with mirror and coupler adjustments climbing toward maximum transmission.</figcaption>
</figure>

### Why Optimizing One Knob at a Time Fails

The natural instinct — tweak each knob for maximum power, then move to the next — does not converge, and understanding why saves a lot of time at the bench.

Coupled power is a function over that four-dimensional space, and its peak is **narrow and diagonal**. Position error and angle error can partially compensate each other: a beam that is offset sideways but tilted back toward the core still couples reasonably well. The result is a long, thin ridge in the parameter space, running diagonally rather than along any single knob's axis.

Optimizing one mirror alone walks you to the top of a *cross-section* through that ridge. Every individual knob then reads as already-optimal — turning any of them makes things worse — while the true maximum may be far away along the ridge. This is a genuine local optimum for coordinate-wise search, not impatience or bad technique.

### The Walk

Beam walking escapes the ridge by moving two knobs as a coordinated pair, so the step travels *along* the ridge instead of across it:

1. Peak the coupled power using the second mirror alone. Note the value.
2. Deliberately turn one axis of the **first** mirror a small amount. The power will drop.
3. Recover the peak using the **same axis** of the second mirror.
4. Compare the new peak with the old one. If it is higher, you walked the right way — repeat step 2 in the same direction. If it is lower, walk the other way.
5. When that axis stops improving, repeat for the other axis (horizontal, then vertical), and shrink the step size as you converge.

Each pair of moves keeps the beam roughly on the core while scanning the angle through it — which is precisely the diagonal direction that single-knob optimization cannot reach. The operating principle is simple enough to state as a rule: **your number should always be going up.** When it plateaus, do not turn the same knob harder — change which pair you are walking, or go back and revisit the collimation and waist.

A useful practical trick before any laser light is involved: inject a fault finder (a visible-light source) into the far end of the fiber. Light travels backward through it and emerges from the coupler, marking the exact axis the beam needs to land on. Overlapping the laser with that visible reference gets you close enough that first light appears, which is the hardest part of the whole procedure — from there the walk takes over.

## Reference Optics: Two-Lens Diode-to-Fiber Coupling

The mode-matching picture above is general. On the OpenQuantum reference platform it is implemented with a matched pair of mounted aspheric lenses — referred to as **CM230** (near the laser diode) and **CM240** (near the fiber port) — that split the job of "capture the diode's divergent output" from "focus into the fiber's small mode" into two stages.

**Collimating the diode (CM230).** The bare diode emits from a small, point-like facet with a large, asymmetric divergence (on the reference hardware, roughly 8&#176; &#215; 32&#176; half-angle, a 4:1 ellipse). To collimate a diverging point source, the lens sits one focal length from the source:

$$
d = f
$$

CM230 uses a **short** focal length (on the order of 4.5 mm) specifically because two things need to be true at once: the lens numerical aperture must satisfy $$\text{NA}_\text{lens} \geq \sin\theta_\text{half-angle}$$ to capture the wide-angle wings of the beam without clipping them, and the resulting collimated beam diameter, $$D \approx 2f\tan\theta$$, needs to stay small enough for downstream 1" optics. A longer focal length would fail both constraints.

**Focusing into the fiber (CM240).** The second lens works with an already-collimated, lower-divergence beam and focuses it down to match the fiber's acceptance — a PM fiber near 780 nm has a much lower NA (roughly 0.12) and a small mode-field diameter than the raw diode output. For a collimated beam of waist $$w$$ through a lens of focal length $$f$$, the resulting focus is approximately

$$
w_0' \approx \frac{f\lambda}{\pi w}
$$

CM240 uses a **longer** focal length (on the order of 8.0 mm) chosen so this focused spot matches the fiber's mode-field diameter.

**Why aspheric, not spherical.** At the NA needed to capture the diode's wide emission cone, a spherical lens introduces spherical aberration: outer rays focus short of paraxial rays, distorting the wavefront. An asphere placed off its focal-length working distance reproduces the same failure. This is the direct mechanism behind a practical symptom: a collimating lens placed at the wrong distance from the diode does not just look "a bit soft," it produces a visibly non-Gaussian output mode.

**Coupling efficiency as mode overlap.** As stated generally above, coupling efficiency is an overlap integral between the incoming mode and the fiber mode:

$$
\eta = \frac{\left|\int E_\text{beam}\,E_\text{fiber}^{*}\,dA\right|^2}{\int|E_\text{beam}|^2\,dA \int|E_\text{fiber}|^2\,dA}
$$

In practice this reduces to two knobs matching the two lenses' jobs: **mode-size matching** (waist vs. mode-field diameter, set by CM240's focal length) and **angular/lateral alignment** (set by the steering mirrors before the coupler) — which is why the lab's optimization procedure is iterative rather than a single calculation: "the number should always be going up."

**Sanity check.** Because both lenses operate near their own focal-length working distance, the pair behaves like a simple beam expander, with focal-length ratio setting the magnification between the near-diode and near-fiber beam sizes:

$$
M \approx \frac{f_{\text{CM240}}}{f_{\text{CM230}}} \approx \frac{8.0\text{ mm}}{4.5\text{ mm}} \approx 1.8\times
$$

The beam should look visibly larger and less divergent after CM240 than right after CM230 — a quick visual check that both lenses are doing their intended job.

*(The focal lengths and NAs above are reference values for the C230/C240 aspheric lens family; confirm the exact part suffix on your BOM, since it sets coating and mount but not the core focal length or NA.)*

## Review Questions

1. Why does a single-mode fiber reject most misaligned beams, and what does it do to the beam that *does* get through?
2. A fiber has $$V = 2.3$$ at 780 nm. What happens to its mode structure if the same fiber is used at 500 nm?
3. Why does an ordinary single-mode fiber fail to preserve polarization, and how do strain rods fix it?
4. A PM fiber is launched 2° off its slow axis. Why is this nearly invisible on a power meter but obvious on an analyzer?
5. What does a half-wave plate do to linear polarization, and why can a PBS plus half-wave plate control power?
6. Why is one steering mirror geometrically insufficient to couple into a fiber?
7. Every knob is at a local maximum but the coupling is poor. What is going on, and what do you do about it?

## The Lab

The endpoint is usable optical power exiting a PM fiber with a documented coupling efficiency and polarization extinction ratio. This output becomes the input to the MOT beam-launch hardware in the later modules.

**[Open the Lab &#8594;](lab.md)**
