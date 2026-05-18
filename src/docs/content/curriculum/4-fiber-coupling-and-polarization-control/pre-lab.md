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

## Pre-Lab Questions

1. Why does a single-mode fiber reject most misaligned beams?
2. What does a half-wave plate do to linear polarization?
3. Why can a PBS plus half-wave plate control power?
4. What happens if light is launched into both axes of a PM fiber?
5. Which coupling adjustments affect position, and which affect angle?
