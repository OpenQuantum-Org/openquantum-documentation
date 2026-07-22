---
description: >-
  Background pre-course reading on atomic physics, atom-light interactions, and
  why neutral atoms can be cooled, trapped, and used as quantum systems.
---

# 0 - Introduction to Atomic Physics

This reading prepares students for the hands-on sequence. There is no lab for this unit. The goal is to build enough shared language that the later modules feel like engineering work connected to a physical model, not a collection of optical-table recipes.

Atomic physics is the study of how electrons, nuclei, light, and external fields interact in atoms. The field is old enough to sit near the foundations of quantum mechanics, but it is also a modern engineering discipline. Today's cold-atom experiments use lasers, vacuum chambers, magnetic fields, cameras, and feedback loops to make single atoms and atom clouds behave like controllable quantum systems.

## Why Atomic Physics Matters

The early history of atomic physics is also the early history of quantum theory. Spectral lines showed that atoms absorb and emit only specific colors of light. Bohr's hydrogen model explained those lines by proposing quantized electron orbits. Later, Schrodinger, Heisenberg, Dirac, and many others replaced that picture with quantum states, operators, angular momentum, spin, and selection rules.

The practical message for this course is simple: atoms are not continuous absorbers. They are frequency-selective systems. A laser that is even slightly too far from an atomic transition may do almost nothing, while a laser near resonance can scatter millions of photons per second. That frequency selectivity is what makes laser cooling possible, but it also makes the experiment demanding.

Over the last several decades, atomic physics became a platform for precision measurement and quantum engineering. Laser cooling and trapping, recognized by the 1997 Nobel Prize in Physics, made it possible to slow atoms from thermal speeds to millikelvin and microkelvin temperatures. Evaporative cooling then enabled Bose-Einstein condensation, recognized by the 2001 Nobel Prize. Optical lattices, atom arrays, atomic clocks, and cold-molecule experiments now use the same basic ideas in more specialized forms.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-00-ATOMIC-PHYSICS-TIMELINE</code><span>Timeline from spectral lines and Bohr model to laser cooling, BEC, optical clocks, and neutral-atom arrays.</span></div>

## Quantized Energy Levels

An isolated atom has a set of allowed internal energy states. When an atom absorbs a photon, the photon energy must match the difference between two allowed states:

$$
E_e - E_g = h \nu
$$

where $$E_g$$ and $$E_e$$ are the ground and excited state energies, $$h$$ is Planck's constant, and $$\nu$$ is the optical frequency. Because optical frequencies are hundreds of terahertz, small fractional frequency changes can be physically important. This is why tunable, narrow-linewidth lasers matter.

Real atoms have additional structure beyond a simple two-level model. Electron spin and orbital angular momentum produce fine structure. Nuclear spin couples to electronic angular momentum to produce hyperfine structure. Magnetic fields split levels through the Zeeman effect. Polarization determines which magnetic sublevels can be driven. The complete level diagram can look busy, but most of the course repeatedly uses a few core ideas:

* atoms absorb light only near resonant frequencies;
* optical polarization controls which transitions are allowed;
* magnetic fields shift atomic energy levels;
* repeated absorption and spontaneous emission can produce a mechanical force.

## Frequency, Wavelength, and Linewidth Scales

Optical frequencies are large. Light near 780 nm has a frequency near 384 THz. Atomic linewidths and laser detunings in this course are typically discussed in megahertz, so the experiment routinely cares about changes at the level of one part in $$10^8$$ or smaller. This is why the optical hardware must be stable even when the table looks mechanically ordinary.

It is useful to distinguish three widths:

* **Natural linewidth:** the width associated with the finite excited-state lifetime. For the rubidium D2 line this is on the order of a few megahertz.
* **Laser linewidth:** the frequency spread of the laser itself. A narrower laser makes it easier to resolve and address atomic structure.
* **Observed linewidth:** the width measured in a real spectroscopy setup, including Doppler broadening, power broadening, magnetic fields, scan nonlinearity, detector response, and alignment effects.

The lab sequence uses these scales repeatedly. Module 1 makes light narrow and tunable. Module 2 uses atoms to measure where the light is. Module 3 locks the light to an atomic feature. Modules 6 and 7 use detuning from that feature to make a cooling force.

## Atom-Light Interaction

For a useful first model, treat an atom as a ground state $$|g\rangle$$ and an excited state $$|e\rangle$$. A laser near resonance drives population between those states. The detuning is

$$
\delta = \omega_L - \omega_0
$$

where $$\omega_L$$ is the laser angular frequency and $$\omega_0$$ is the atomic resonance. Red detuning means $$\delta < 0$$. Blue detuning means $$\delta > 0$$.

The scattering rate for a stationary two-level atom is often written as

$$
\Gamma_\text{scat} = \frac{\Gamma}{2}\frac{s}{1+s+(2\delta/\Gamma)^2}
$$

where $$\Gamma$$ is the natural linewidth and $$s=I/I_\text{sat}$$ is the saturation parameter. This equation explains several practical facts that students will see later:

* more intensity increases scattering until the transition saturates;
* detuning by many linewidths strongly reduces scattering;
* the natural linewidth sets the scale for how accurately the laser frequency must be controlled.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-00-SCATTERING-RATE</code><span>Scattering rate versus detuning and intensity, showing linewidth, saturation, and why small frequency changes matter.</span></div>

The saturation parameter is not just a formal variable. It connects optical power and beam size to atom-light force. If the same optical power is spread over a larger beam, the intensity drops and so does $$s$$. If the beam is too small, the intensity may be high but the capture volume is small. This tradeoff appears again when the MOT beams are shaped.

## Selection Rules and Polarization

Atomic transitions obey angular-momentum selection rules. The details depend on the quantum numbers of the states, but the practical message is that polarization matters. Linear polarization can be decomposed into circular components, while circularly polarized light drives transitions that change the magnetic quantum number in a particular direction.

In a magnetic field, Zeeman shifts separate the magnetic sublevels. The same laser frequency and polarization can therefore push atoms differently depending on position. The MOT uses this deliberately: the beam that drives atoms back toward the center is made closer to resonance than the beam that pushes them away.

This is why later modules are careful about circular polarization handedness. The handedness must be defined relative to the beam propagation direction and the magnetic-field convention. It is not enough to say that a beam is "circular"; the sign matters.

## Momentum Transfer and Radiation Pressure

Photons carry momentum. When an atom absorbs a photon from a laser beam, the atom receives momentum in the beam direction:

$$
p_\gamma = \hbar k
$$

The atom later emits a photon spontaneously in a random direction. Over many scattering events the random emission averages to nearly zero momentum, but absorption remains directional. The average force is approximately

$$
F = \hbar k \Gamma_\text{scat}
$$

This force is small for one photon, but enormous on atomic scales when repeated millions of times per second. It is the basic radiation-pressure force used in slowing and trapping.

## Doppler Cooling

Atoms in a room-temperature vapor move quickly. If an atom moves toward a laser beam, the light is Doppler shifted upward in the atom's frame. If it moves away, the light is shifted downward. With two counter-propagating red-detuned beams, an atom moving in either direction sees the beam opposing its motion shifted closer to resonance. It scatters more photons from the opposing beam and slows down.

This velocity-dependent force is called optical molasses. It damps motion, but by itself it does not confine atoms to one place. A molasses can cool atoms, but it does not create a restoring force that pushes them back toward the center.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-00-DOPPLER-COOLING</code><span>Atom moving between two red-detuned beams; the beam opposing motion becomes closer to resonance and provides damping.</span></div>

## Zeeman Shifts and Magnetic Fields

Magnetic fields shift atomic energy levels. For low magnetic fields, a useful form is

$$
\Delta E \approx m_F g_F \mu_B B
$$

where $$m_F$$ labels a magnetic sublevel, $$g_F$$ is the Lande g-factor, $$\mu_B$$ is the Bohr magneton, and $$B$$ is magnetic-field strength. In a quadrupole field from anti-Helmholtz coils, the field is zero near the center and grows with position. That position-dependent shift lets the MOT produce a restoring force.

The magneto-optical trap combines the Doppler effect, Zeeman shifts, and circularly polarized light. Red-detuned beams provide damping. The magnetic-field gradient makes the atom closer to resonance with the beam that pushes it back toward the center. Circular polarization selects the appropriate transitions.

## From Thermal Vapor to Cold Atoms

At room temperature, rubidium atoms move at hundreds of meters per second. A MOT captures only the low-velocity tail of that distribution and atoms that can be slowed within the beam volume. The capture process is therefore probabilistic: vapor pressure, beam size, intensity, detuning, magnetic-field gradient, and repump power all affect loading rate.

Cooling does not violate energy conservation. The atom loses kinetic energy because laser photons are preferentially absorbed from the direction opposing motion, while spontaneous emission sends photons in random directions. The scattered light carries away energy and momentum. The final temperature is limited by recoil, linewidth, sub-Doppler mechanisms, magnetic fields, intensity imbalance, and technical noise.

## Why Rubidium?

Rubidium is a friendly atom for teaching and prototyping neutral-atom experiments. It has a high enough vapor pressure to produce atoms at modest temperatures, strong optical transitions near 780 nm, and diode-laser technology at that wavelength is accessible. It also has well-documented spectroscopy data and a long experimental history.

This course focuses on rubidium-85. The cooling light is near the D2 line, primarily addressing the $$5^2S_{1/2}, F=3 \to 5^2P_{3/2}, F'=4$$ cycling transition. A second optical frequency, called the repump, prevents atoms from accumulating in the $$F=2$$ ground hyperfine state where the cooling light no longer interacts strongly.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-00-RB87-LEVELS</code><span>Simplified hyperfine diagram, shown here for rubidium-87 for illustration only — the OpenQuantum reference platform runs rubidium-85, with the F=3 &#8594; F'=4 cycling transition and F=2 &#8594; F'=3 repump. A matching rubidium-85 diagram is not yet available.</span></div>

## What To Remember Before Lab

Students do not need to memorize every equation before the optical-table work begins. They should leave this reading with a working mental model:

* Atomic transitions are narrow frequency references.
* Laser cooling requires near-resonant, narrow-linewidth, tunable light.
* Red detuning and Doppler shifts produce velocity damping.
* Magnetic-field gradients and polarization turn cooling into trapping.
* Vacuum is required because cold atoms are fragile and background-gas collisions eject them from the trap.

## References

* Christopher Foot, *Atomic Physics*
* Harold Metcalf and Peter van der Straten, *Laser Cooling and Trapping*
* Daniel Steck, [rubidium-85 alkali data](https://steck.us/alkalidata/rubidium85numbers.pdf) (the isotope used on the OpenQuantum reference platform) and [rubidium-87 alkali data](https://steck.us/alkalidata/rubidium87numbers.pdf)
