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
* **M — Molecular:** how atoms bond and interact in molecules. The third pillar of AMO physics, included here for context, but this course does not cover it.
* **O — Optical:** how light generates, probes, and controls atomic states — lasers, spectroscopy, feedback control. The other pillar this course is built on.

## 1. Electron-Photon Interaction

### Valence Electrons and the Periodic Table

<figure class="animation-figure">
<img src="/docs-assets/images/periodic-table-alkali.svg" alt="Alkali metals column of the periodic table, highlighting one valence electron per atom, with rubidium's configuration called out" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>The alkali metals (group 1) each have exactly one valence electron outside a closed-shell core — this is why rubidium's optical spectrum is tractable enough to build a teaching MOT around.</figcaption>
</figure>

An atom's behaviour and chemistry is largely a function of its valence electrons: the outermost, least-tightly-bound electrons. Rubidium, the atom of interest in this course, sits in group 1 of the periodic table, the alkali metals. That single valence electron is why rubidium has a simple optical spectrum and behaves, to a very good first approximation, like a scaled-up hydrogen atom. This is precisely why alkali atoms are the workhorses of laser cooling: their physics is close enough to the textbook one-electron atom to be tractable, while still being a real, coolable, trappable atom.

### Quantized Energy Levels

An atom can only absorb a photon if the photon's energy exactly matches the gap between two of the atom's allowed internal energy states. When that happens, an electron from the valence shell jumps from the lower energy state to the higher energy one. This effect is temporary as the photon is re-released with the same energy when the electron falls back to the ground state:

$$
E_e - E_g = h \nu
$$

where $$E_g$$ and $$E_e$$ are the ground and excited state energies, $$h$$ is Planck's constant, and $$\nu$$ is the optical frequency. Because optical frequencies are hundreds of terahertz, small fractional frequency changes can be physically important. This is why tunable, narrow-linewidth lasers matter.

### Quantum Numbers

An atom's state can be described by a set of quantum numbers. These each have a specific set of allowed values:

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

The $$j=l\pm1/2$$ split is why rubidium has two D lines. Absorbing a photon promotes the valence electron from the $$l=0$$ ground orbital to an $$l=1$$ excited orbital ($$\Delta l = \pm1$$ for a single photon). If the photon was 795nm it will go into $$5P_{1/2}$$ excited state, vs 780nm photon $$5P_{3/2}$$. This course uses D2 exclusively — the $$F'=1..4$$ manifolds below belong to $$5P_{3/2}$$, not $$5P_{1/2}$$.

Applying this to rubidium-85 directly: the ground state ($$5^2S_{1/2}$$, $$j=1/2$$) combined with $$I=5/2$$ gives $$F$$ ranging from $$|1/2-5/2|=2$$ to $$1/2+5/2=3$$ — exactly two allowed values. That is why the ground state splits into **two** hyperfine manifolds, $$F=2$$ and $$F=3$$, several gigahertz apart, rather than one. The excited state ($$5^2P_{3/2}$$, $$j=3/2$$) combined with the same $$I=5/2$$ gives four manifolds, $$F'=1,2,3,4$$ (the prime marks the excited state). A transition label like "F=3 &#8594; F'=4" simply names which ground manifold and which excited manifold a given laser addresses — it is the cycling transition "cooling". Sometimes electrons can fall into other ground state: ethis course locks to. "F=2 &#8594; F'=3">  is the repump transition, addressing the *other* ground manifold.

<figure class="animation-figure">
<img src="/docs-assets/images/rb85-hyperfine-structure.png" alt="Rubidium-85 D2 hyperfine structure diagram showing the 5S1/2 ground state split into F=2 and F=3 manifolds and the 5P3/2 excited state split into F'=1 through F'=4 manifolds, with transition frequencies labeled" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#FFFAF3;"/>
<figcaption>The rubidium-85 D2 hyperfine structure (Daniel Steck, rubidium-85 alkali data): two ground manifolds (F=2, F=3) from I=5/2 coupling to J=1/2, and four excited manifolds (F'=1 through F'=4) from I=5/2 coupling to J=3/2. "F=3 &#8594; F'=4" is the cycling transition; "F=2 &#8594; F'=3" is the repump transition.</figcaption>
</figure>

## Why Atoms Fall Into the Dark State

   1. The Target: The cooling laser drives the $F=3 \rightarrow F'=4$ transition.
   2. The Mistake: Due to off-resonant excitation, the laser occasionally pushes an atom into the nearby $F'=3$ state instead.
   3. The Leakage: From $F'=3$, quantum selection rules allow the atom to decay into the $F=2$ ground state.
   4. The Dark State: The $F=2$ state sits 3 GHz away. The cooling laser cannot reach it. The atom stops scattering photons and drops out of the cooling cycle.

------------------------------
## Why a Repump Laser is Needed

   1. The Problem: Atoms leak into $F=2$ every ~1,000 cycles, emptying the trap within milliseconds.
   2. The Fix: A repump laser is tuned specifically to the $F=2 \rightarrow F'=3$ transition.
   3. The Return: It excites the lost atoms out of the dark state. From $F'=3$, they decay back into the $F=3$ cooling state to rejoin the process.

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

Atoms in a room-temperature vapor move quickly. If an atom moves toward a laser beam, the light experienced by the atom has a higher freqency. This is reffered to as a Doppler shift. If it moves away, the light is shifted downward. This phenomena can be used to apply force on atoms. This velocity-dependent force is called optical molasses. It damps motion, but by itself it does not confine atoms to one place. A molasses can cool atoms, but it does not create a restoring force that pushes them back toward the center.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-00-doppler-cooling.png" alt="Optical molasses: an atom between two red-detuned counter-propagating beams, with the beam opposing its motion shifted closer to resonance and scattering more strongly" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Optical molasses: an atom moving between two red-detuned beams; the beam opposing motion becomes closer to resonance and provides damping.</figcaption>
</figure>

## 4. Molasses to a Trap

Optical molasses cools atoms by damping their velocity, but nothing yet pushes a drifting atom back toward the center. A magneto-optical trap adds two more ingredients on top of Doppler cooling: a magnetic-field gradient from a pair of anti-Helmholtz coils, and circularly polarized light. Together they make the scattering force position-dependent as well as velocity-dependent, so an atom displaced from center scatters more from whichever beam points back toward the middle and gets pushed home. Because a MOT only pulls in atoms slow enough to be caught within the beam volume, it captures just the low-velocity tail of the room-temperature vapor. Module 7 works through the full mechanism and the numbers behind it.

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
