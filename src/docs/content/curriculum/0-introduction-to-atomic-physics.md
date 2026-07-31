---
description: >-
  Background pre-course reading on atomic, molecular, and optical (AMO) physics,
  atom-light interactions, and why neutral atoms can be cooled, trapped, and used
  as quantum systems.
---

# 0 - Introduction to AMO Physics

## Atomic, Molecular, and Optical Physics

This course sits inside the broader field of AMO physics:

* **A — Atomic:** the structure and dynamics of individual atoms — energy levels, quantum numbers, transitions. Most of this course is built on this pillar.
* **M — Molecular:** how atoms bond and interact in molecules (molecular spectroscopy, cold chemistry). The third pillar of AMO physics, included here for context — this course does not cover molecular physics.
* **O — Optical:** how light generates, probes, and controls atomic states — lasers, spectroscopy, feedback control. The other pillar this course is built on.

## 1. Electron-Photon Interaction

### Valence Electrons and the Periodic Table

<figure class="animation-figure">
<img src="/docs-assets/images/periodic-table-alkali.svg" alt="Alkali metals column of the periodic table, highlighting one valence electron per atom, with rubidium's configuration called out" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>The alkali metals (group 1) each have exactly one valence electron outside a closed-shell core — this is why rubidium's optical spectrum is tractable enough to build a teaching MOT around.</figcaption>
</figure>

An atom's chemistry — and, more importantly for this course, its optical spectrum — is set almost entirely by its valence electrons: the outermost, least-tightly-bound electrons in an incomplete shell. Rubidium sits in group 1 of the periodic table, the alkali metals: its electron configuration is [Kr] 5s¹, a closed, spherically symmetric core plus one lone valence electron. That single valence electron is why rubidium behaves, to a very good first approximation, like a scaled-up hydrogen atom: one electron, one dominant transition, a comparatively simple optical spectrum. This is precisely why alkali atoms — rubidium, cesium, sodium, potassium — are the workhorses of laser cooling: the physics is close enough to the textbook one-electron atom to be tractable, while still being a real, coolable, trappable atom.

### Quantized Energy Levels

An atom can only absorb a photon if the photon's energy exactly matches the gap between two of the atom's allowed internal energy states. When that happens, an electron jumps from the lower state to the higher one — an excited state simply means one of the atom's electrons is sitting in a higher-energy orbital than it would occupy in the ground configuration. The same gap sets the energy of the photon released if the electron falls back down:

$$
E_e - E_g = h \nu
$$

where $$E_g$$ and $$E_e$$ are the ground and excited state energies, $$h$$ is Planck's constant, and $$\nu$$ is the optical frequency. Because optical frequencies are hundreds of terahertz, small fractional frequency changes can be physically important. This is why tunable, narrow-linewidth lasers matter.

### Quantum Numbers

An atom's quantum state — and therefore its full level structure — can be described by a set of quantum numbers, where each one is restricted to a specific set of allowed values, not a free choice:

| Symbol | Name | Allowed values |
| --- | --- | --- |
| $$n$$ | Principal quantum number | $$n = 1, 2, 3, ...$$ — sets the electron's shell, roughly its energy and orbital size |
| $$l$$ | Orbital angular momentum | $$l = 0, 1, ..., n-1$$, labeled by letters $$s, p, d, f, ...$$ |
| $$m_l$$ | Orbital projection | $$m_l = -l, ..., +l$$ |
| $$s$$ | Electron spin | $$1/2$$ — fixed for every electron, not a variable |
| $$m_s$$ | Spin projection | $$m_s = \pm 1/2$$ |
| $$j$$ | Total electronic angular momentum ($$l + s$$) | $$j = l \pm 1/2$$ — the origin of fine structure |
| $$I$$ | Nuclear spin | fixed by the isotope (rubidium-85: $$I = 5/2$$) |
| $$F$$ | Total atomic angular momentum ($$j + I$$) | $$F = \lvert j-I\rvert, ..., j+I$$ in integer steps — the origin of hyperfine structure |
| $$m_F$$ | Magnetic sublevel | $$m_F = -F, ..., +F$$ ($$2F+1$$ sublevels per $$F$$ level) |

The $$j=l\pm1/2$$ split is why rubidium has two D lines. Absorbing a photon promotes the valence electron from the $$l=0$$ ground orbital to an $$l=1$$ excited orbital ($$\Delta l = \pm1$$ for a single photon). Now orbiting, the electron generates its own magnetic field, which its spin then interacts with (spin-orbit coupling) — splitting the excited state into $$5P_{1/2}$$ and $$5P_{3/2}$$. Each is a separate line: **D1** ($$5S_{1/2}\to5P_{1/2}$$, 795 nm) and **D2** ($$5S_{1/2}\to5P_{3/2}$$, 780 nm). This course uses D2 exclusively — the $$F'=1..4$$ manifolds below belong to $$5P_{3/2}$$, not $$5P_{1/2}$$.

Applying this to rubidium-85 directly: the ground state ($$5^2S_{1/2}$$, $$j=1/2$$) combined with $$I=5/2$$ gives $$F$$ ranging from $$|1/2-5/2|=2$$ to $$1/2+5/2=3$$ — exactly two allowed values. That is why the ground state splits into **two** hyperfine manifolds, $$F=2$$ and $$F=3$$, several gigahertz apart, rather than one. The excited state ($$5^2P_{3/2}$$, $$j=3/2$$) combined with the same $$I=5/2$$ gives four manifolds, $$F'=1,2,3,4$$ (the prime marks the excited state). A transition label like "F=3 &#8594; F'=4" simply names which ground manifold and which excited manifold a given laser addresses — it is the cycling transition this course locks to. "F=2 &#8594; F'=3" is the repump transition, addressing the *other* ground manifold.

<figure class="animation-figure">
<img src="/docs-assets/images/rb85-hyperfine-structure.png" alt="Rubidium-85 D2 hyperfine structure diagram showing the 5S1/2 ground state split into F=2 and F=3 manifolds and the 5P3/2 excited state split into F'=1 through F'=4 manifolds, with transition frequencies labeled" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#FFFAF3;"/>
<figcaption>The rubidium-85 D2 hyperfine structure (Daniel Steck, rubidium-85 alkali data): two ground manifolds (F=2, F=3) from I=5/2 coupling to J=1/2, and four excited manifolds (F'=1 through F'=4) from I=5/2 coupling to J=3/2. "F=3 &#8594; F'=4" is the cycling transition; "F=2 &#8594; F'=3" is the repump transition.</figcaption>
</figure>

## 2. Momentum Transfer and Radiation Pressure

Photons carry momentum. When an atom absorbs a photon from a laser beam, the atom receives momentum in the beam direction:

$$
p_\gamma = \hbar k
$$

The atom later emits a photon spontaneously in a random direction. Over many scattering events the random emission averages to nearly zero net momentum, but absorption remains directional — so a directional force survives, proportional to the photon-scattering rate $$\Gamma_\text{scat}$$ (photons scattered per second, set by beam intensity and detuning):

$$
F = \hbar k \Gamma_\text{scat}
$$

<figure class="animation-figure">
<img src="/docs-assets/images/radiation-pressure-fbd.svg" alt="Free body diagram of an atom absorbing one photon from a fixed direction and re-emitting spontaneously in random directions, producing a net force along the absorption axis" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Absorption is directional; spontaneous emission is not. Averaged over many scattering events, only the directional part of the momentum transfer survives — that residual is the radiation-pressure force used throughout this course.</figcaption>
</figure>

This force is small for one photon, but enormous on atomic scales when repeated millions of times per second. It is the basic radiation-pressure force used in slowing and trapping atoms — and the same physics, at a very different scale, drives real spacecraft: solar sails like IKAROS (JAXA, 2010) and LightSail 2 (The Planetary Society, 2019) use the same directional momentum transfer from sunlight, spread over a sail many meters across, to propel a spacecraft without carrying any propellant at all.

## 3. Doppler Cooling

Atoms in a room-temperature vapor move quickly. If an atom moves toward a laser beam, the light is Doppler shifted upward in the atom's frame. If it moves away, the light is shifted downward. With two counter-propagating red-detuned beams, an atom moving in either direction sees the beam opposing its motion shifted closer to resonance. It scatters more photons from the opposing beam and slows down.

This velocity-dependent force is called optical molasses. It damps motion, but by itself it does not confine atoms to one place. A molasses can cool atoms, but it does not create a restoring force that pushes them back toward the center.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-00-doppler-cooling.png" alt="Optical molasses: an atom between two red-detuned counter-propagating beams, with the beam opposing its motion shifted closer to resonance and scattering more strongly" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Optical molasses: an atom moving between two red-detuned beams; the beam opposing motion becomes closer to resonance and provides damping.</figcaption>
</figure>

## 4. Molasses to a Trap

Optical molasses cools atoms by damping their velocity, but nothing yet pushes a drifting atom back toward the center. A magneto-optical trap adds two more ingredients on top of Doppler cooling: a magnetic-field gradient and circularly polarized light.

Anti-Helmholtz coils — two coils carrying current in opposite senses — create a quadrupole magnetic field: zero at the center, growing roughly linearly away from it in either direction. In a magnetic field, atomic energy levels shift by

$$
\Delta E \approx m_F g_F \mu_B B
$$

where $$m_F$$ labels a magnetic sublevel, $$g_F$$ is the Land&eacute; g-factor, and $$\mu_B$$ is the Bohr magneton. Combined with the position-dependent field of the quadrupole coils, this makes the atomic transition frequency itself position-dependent: an atom displaced from center is detuned differently for the beams along that axis.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-06-zeeman-restoring-force.png" alt="Quadrupole magnetic field shifting sublevels so the atom scatters more from the beam pointing toward the field zero" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Quadrupole magnetic field shifting sublevels so the atom scatters more from the beam pointing toward the field zero.</figcaption>
</figure>

This is where circular polarization does its job. Atomic transitions obey angular-momentum selection rules: circularly polarized light drives transitions that change the magnetic quantum number $$m_F$$ in a specific direction, and that direction is defined relative to the beam's propagation axis, not some fixed lab convention. With the correct handedness on each beam, an atom displaced from center becomes more resonant with whichever beam points back toward the field zero — so it scatters more light from that beam and gets pushed back. Get the handedness wrong on any axis and the force reverses on that axis instead.

The trap therefore combines:

* velocity damping from Doppler cooling (optical molasses);
* a position-dependent restoring force from Zeeman shifts in the quadrupole field;
* optical selection rules from circular polarization, so each beam only pushes the "right" way;
* enough optical power and beam size for a useful capture volume.

Near the center of the trap, the combined force is often modeled qualitatively as a damped spring:

$$
F \approx -\kappa x - \alpha v
$$

where $$-\kappa x$$ is the magnetic restoring force and $$-\alpha v$$ is the Doppler-cooling damping force — except the "spring" is made from light scattering and Zeeman shifts, not a mechanical object.

## From Thermal Vapor to Cold Atoms

At room temperature, rubidium atoms move at hundreds of meters per second. A MOT captures only the low-velocity tail of that distribution and atoms that can be slowed within the beam volume. The capture process is therefore probabilistic: vapor pressure, beam size, intensity, detuning, magnetic-field gradient, and repump power all affect loading rate.

Cooling does not violate energy conservation. The atom loses kinetic energy because laser photons are preferentially absorbed from the direction opposing motion, while spontaneous emission sends photons in random directions. The scattered light carries away energy and momentum. The final temperature is limited by recoil, linewidth, sub-Doppler mechanisms, magnetic fields, intensity imbalance, and technical noise.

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
