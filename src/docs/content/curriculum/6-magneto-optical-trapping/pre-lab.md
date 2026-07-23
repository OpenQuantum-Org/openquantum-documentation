# Pre-Lab - Magneto-Optical Trapping

## From Scattering To Cooling

Every absorbed photon transfers momentum $$\hbar k$$ to an atom. Spontaneous emission is random, so over many cycles the directional part of the force comes mainly from absorption. A near-resonant laser beam can therefore push atoms through radiation pressure.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-06-SCATTERING-FORCE</code><span>Atom repeatedly absorbing photons from a laser beam and emitting randomly, producing a net force.</span></div>

In optical molasses, two counter-propagating red-detuned beams create a velocity-dependent damping force. An atom moving toward one beam sees that beam Doppler shifted closer to resonance, scatters more from it, and slows down. This cools motion but does not by itself confine the atoms to a point.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-06-OPTICAL-MOLASSES</code><span>Moving atom between red-detuned beams preferentially scattering from the beam opposing its motion.</span></div>

For low velocities, the molasses force can be approximated as

$$
F \approx -\alpha v
$$

where $$\alpha$$ is a damping coefficient set by detuning, intensity, linewidth, and wavevector. Red detuning gives the sign needed for damping. Blue detuning reverses the sign and tends to heat rather than cool.

Molasses alone only damps velocity — turning that damping into a spatially confining trap requires adding a magnetic-field gradient and circular polarization, covered in Module 0's "Molasses to a Trap" section. Review that section before continuing if the anti-Helmholtz quadrupole field, Zeeman-shift restoring force, and the qualitative spring model $$F\approx-\kappa x - \alpha v$$ aren't fresh.

## Cooling and Repump Light

Rubidium-85 is not a perfect two-level atom. Cooling light drives atoms near the F=3 &#8594; F'=4 cycling transition, but off-resonant excitation can leak population into the F=2 ground hyperfine state. Once there, atoms become dark to the cooling light. Repump light returns them to the cooling cycle.

Without repump light, the MOT may be weak or vanish. With poor cooling detuning, the atoms may heat or fail to capture. With wrong polarization or field direction, the restoring force can point outward instead of inward.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-06-REPUMP-CYCLE</code><span>Cooling cycle with leakage into a dark hyperfine state and repump light returning atoms to the cycle.</span></div>

The cooling transition is approximately cycling, not perfectly closed. Off-resonant excitation and spontaneous decay can move population into the other ground hyperfine manifold. Repump light is therefore not an optional brightness enhancer; it maintains the scattering cycle required for force.

## Capture Velocity and Loading

The MOT only captures atoms slow enough to be slowed within the beam volume. Capture velocity depends on detuning, intensity, beam diameter, magnetic-field gradient, vapor pressure, and polarization quality. A larger beam can capture atoms over a longer distance. Higher intensity increases scattering but also changes saturation and broadening. Detuning that is too small or too large can reduce capture.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-06-MOT-LOADING</code><span>Atoms from vapor entering the capture volume, slowing, and accumulating at the beam intersection and field zero.</span></div>

The loading curve is often described by

$$
N(t)=N_\infty\left(1-e^{-t/\tau}\right),
$$

where $$N(t)$$ is atom number, $$N_\infty$$ is the steady-state atom number, and $$\tau$$ is a loading time constant. Increasing rubidium vapor can increase loading rate but also increase collision loss. The best operating point balances loading and lifetime.

## Connection To The Monolithic Beam Launch

In this apparatus, the MOT light is delivered through a monolithic optomechanical beam-launch rig. That changes the lab workflow. Students are not building six independent free-space beam paths from scratch in this module. Instead, they are feeding a designed launch system and verifying that the incoming light has the correct power, mode, polarization preparation, and frequency state for the launch to work.

The launch rig can simplify alignment, but it also makes upstream mistakes matter. Poor fiber coupling, wrong input polarization, insufficient power, bad lock state, or clipping before the launch may appear later as a MOT problem.

## Pre-Lab Questions

1. Why does optical molasses cool atoms but not trap them spatially?
2. What role does the magnetic-field gradient play in a MOT?
3. Why does circular polarization matter?
4. Why is repump light needed for rubidium-85?
5. List three upstream subsystem problems that could prevent MOT loading.
