# Pre-Lab - Beam-Shaping and Polarization Control

## Why Beam Waist Matters

The MOT force depends on intensity, detuning, magnetic-field gradient, and polarization. Intensity depends on optical power and beam area. For a Gaussian beam, the peak intensity is related to the beam waist, so a small change in waist can change the saturation parameter substantially.

The saturation parameter is

$$
s = \frac{I}{I_\text{sat}}
$$

where $$I_\text{sat}$$ is the saturation intensity for the transition. When $$s$$ is too low, scattering is weak and capture suffers. When $$s$$ is high, scattering increases but power broadening and imbalances can matter. The lab goal is not maximum possible intensity; it is a balanced MOT beam configuration that captures atoms reliably.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-07-SATURATION-INTENSITY</code><span>Changing beam waist at fixed power changes intensity, saturation parameter, and approximate MOT capture behavior.</span></div>

For a Gaussian beam with power $$P$$ and 1/e^2 radius $$w$$, the peak intensity is

$$
I_0 = \frac{2P}{\pi w^2}.
$$

This equation makes beam-size measurement important. A factor of two error in beam radius gives a factor of four error in peak intensity. Students should keep track of whether a quoted beam size is radius, diameter, full width at half maximum, or 1/e^2 diameter.

## Gaussian Beams and Beam Size

A Gaussian beam is described by its waist, divergence, and Rayleigh range. In the MOT, the relevant quantity is the beam size near the atom cloud. If the beams are too small, capture volume is reduced and alignment becomes unforgiving. If they are too large for the available power, intensity may be too low.

Beam-shaping optics, telescopes, and the monolithic launch geometry set the final beam size. Students should measure or estimate the waist rather than assume it from a lens label.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-07-BEAM-EXPANDER</code><span>Two-lens telescope changing Gaussian beam diameter and divergence, with waist location indicated.</span></div>

The Rayleigh range is

$$
z_R = \frac{\pi w_0^2}{\lambda},
$$

where $$w_0$$ is the waist radius. Over distances much smaller than $$z_R$$, the beam size changes slowly. Over longer distances, divergence matters. MOT beam design usually aims for beams that are large and reasonably collimated across the trapping region.

## Circular Polarization

Circular polarization is required because the MOT force uses optical selection rules. The handedness must be defined relative to each beam's propagation direction. A quarter-wave plate can produce circular polarization from linear polarization when its axes are set correctly, but reflections and beam direction can change how handedness should be interpreted.

Students should avoid saying "this is sigma plus" without also specifying the propagation direction and magnetic-field convention.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-07-CIRCULAR-POLARIZATION-HANDEDNESS</code><span>Electric-field vector rotating relative to propagation direction, showing why handedness must be defined beam by beam.</span></div>

A practical circular-polarization check often uses a quarter-wave plate followed by a linear analyzer. If the beam is circular before the analyzer, rotating the analyzer should produce nearly constant transmitted power. Strong sinusoidal modulation indicates residual linear or elliptical polarization.

## Matching Field Polarity

The anti-Helmholtz coils create a quadrupole magnetic field. Reversing the coil current reverses the field gradient. For a given field polarity, each beam needs the handedness that pushes displaced atoms toward the center. If the handedness or coil polarity is wrong, the MOT can become anti-trapping.

This is one of the most important diagnostics in the course. A bright vapor fluorescence signal does not guarantee a trapping force. A real MOT should appear localized near the field zero and respond strongly to coil current, detuning, repump, and polarization.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-07-FIELD-POLARIZATION-MATCH</code><span>Correct and incorrect combinations of quadrupole field polarity and beam circular polarization, showing restoring versus anti-restoring force.</span></div>

The anti-Helmholtz field is approximately linear near the trap center:

$$
B_i \approx b_i x_i,
$$

where $$b_i$$ is the field gradient along an axis. Maxwell's equation $$\nabla\cdot B=0$$ means the gradients along different axes are related. In a common coil geometry, the axial gradient is twice the radial gradient in magnitude with opposite sign. This matters when comparing trap stiffness along different directions.

## Pre-Lab Questions

1. How does beam waist affect saturation parameter at fixed power?
2. Why is a larger beam not always better?
3. Why must circular polarization handedness be defined relative to propagation direction?
4. What changes when anti-Helmholtz coil polarity is reversed?
5. How would you distinguish a real MOT from diffuse vapor fluorescence?
