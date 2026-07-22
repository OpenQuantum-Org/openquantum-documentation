# Pre-Lab - Fiber Coupling and Polarization Control

## Why Fiber Coupling Is Hard

A single-mode fiber only accepts light that matches its spatial mode. Good coupling requires the incoming beam to have the right position, angle, waist size, and wavefront curvature at the fiber face. A beam can look well aligned to the eye and still couple poorly because its mode is mismatched.

Polarization-maintaining fiber adds another requirement: the input polarization must align to a principal axis of the fiber. If it does not, light enters both axes and the output polarization can drift or beat as environmental conditions change.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-04-GAUSSIAN-MODE-MATCH</code><span>Incoming Gaussian mode changing waist size and position until it overlaps the PM fiber mode.</span></div>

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

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-04-PBS-WAVEPLATE-POWER</code><span>Half-wave plate rotating polarization before a PBS and smoothly changing transmitted and reflected powers.</span></div>

For an ideal PBS, the transmitted power follows a Malus-law dependence on the angle between the input polarization and the PBS axis:

$$
P = P_0 \cos^2 \theta.
$$

Real optics have finite extinction ratios. A small leakage through the wrong port is normal, but poor extinction can also indicate dirty optics, stress birefringence, incorrect waveplate angle, or a beam that is not well collimated through the optic.

## PM Fiber Slow Axis

A PM fiber is intentionally birefringent. It has a slow axis and a fast axis with different refractive indices. Light launched purely along one axis keeps a stable linear polarization. Light launched at an angle excites both axes, and the output polarization can vary with temperature, stress, and fiber motion.

To align to the slow axis, students prepare linear polarization, rotate it while monitoring output through an analyzer, and maximize the extinction ratio. Some fibers or connectors mark the axis; those marks are helpful, but measurement is still the authority.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-04-PM-FIBER-AXES</code><span>Input polarization projected onto slow and fast fiber axes, showing pure-axis launch versus mixed-axis launch.</span></div>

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

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-04-FIBER-ALIGNMENT-PARAMETERS</code><span>Position, angle, waist size, and waist location errors each reducing coupling efficiency.</span></div>

For two perfectly aligned Gaussian modes, coupling is high when the waist sizes and waist locations match. Lateral offset, angular tilt, and wavefront curvature mismatch all reduce overlap. This is why a fiber coupler often has both steering mirrors upstream and fine translation at the coupler. Upstream mirrors primarily control beam position and angle; lenses control waist size and location.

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

## Pre-Lab Questions

1. Why does a single-mode fiber reject most misaligned beams?
2. What does a half-wave plate do to linear polarization?
3. Why can a PBS plus half-wave plate control power?
4. What happens if light is launched into both axes of a PM fiber?
5. Which coupling adjustments affect position, and which affect angle?
