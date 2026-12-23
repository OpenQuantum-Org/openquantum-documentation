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
* **M — Molecular:** how atoms bond and interact in molecules (a molecule is a group of atoms bonded together). The third pillar of AMO physics, included here for context, but this course does not cover it.
* **O — Optical:** how light generates, probes, and controls atomic states — lasers, spectroscopy, feedback control. The other pillar this course is built on.

## 1. Atoms Absorb Only Exact Frequencies

### Valence Electrons and the Periodic Table

<figure class="animation-figure">
<img src="/docs-assets/images/periodic-table-alkali.svg" alt="Alkali metals column of the periodic table, highlighting one valence electron per atom, with rubidium's configuration called out" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>The alkali metals (group 1) each have exactly one valence electron outside a closed-shell core, which keeps rubidium's optical spectrum simple enough to build a teaching MOT around.</figcaption>
</figure>

An atom's behavior is largely set by its valence electrons: the outermost, least tightly bound ones. Rubidium sits in group 1 of the periodic table, the alkali metals, so it has exactly one. That single electron gives rubidium a simple optical spectrum; to a good first approximation it behaves like a scaled-up hydrogen atom. This is why alkali atoms are the workhorses of laser cooling: close enough to the textbook one-electron atom to be tractable, while still being a real atom you can cool and trap.

Natural rubidium is a mix of two isotopes: rubidium-85 (72%) and rubidium-87 (28%). Both have the same single valence electron, so their optical spectra are nearly identical, but their nuclei differ, which changes their hyperfine structure (below). The OpenQuantum reference platform uses rubidium-85, and the numbers on this page are for it.

### Quantized Energy Levels

An atom can absorb a photon only if the photon's energy matches the gap between two of its allowed energy levels. The valence electron then jumps to the higher level. It stays there briefly (26 ns for rubidium's $$5P_{3/2}$$ level) before falling back and emitting a photon of the same frequency in a random direction:

$$
E_e - E_g = h \nu
$$

where $$E_g$$ and $$E_e$$ are the ground and excited state energies, $$h$$ is Planck's constant, and $$\nu$$ is the optical frequency. For rubidium's D2 line, $$\nu$$ is 384 THz, but the line is only 6 MHz wide: about one part in 60 million. Landing on it takes a tunable, narrow-linewidth laser, which is what Modules 1 to 3 build.

### Quantum Numbers

An atom's state is labeled by quantum numbers. For rubidium, the clearest way to see them is as a ladder: each one splits the levels above it into finer levels, and each step is roughly a thousand times smaller than the last.

| Splitting | Labeled by | Size in rubidium-85 | Where it matters in this course |
| --- | --- | --- | --- |
| Gross structure | Shell $$n = 1, 2, 3, \ldots$$ and orbital $$l = 0, \ldots, n-1$$ (written $$S, P, D, \ldots$$). Rubidium: $$5S \to 5P$$ | 384 THz (780 nm) | Sets the laser wavelength |
| Fine structure | $$j = l \pm 1/2$$: the orbit combined with the electron's spin | 7.1 THz: D1 at 795 nm, D2 at 780 nm | This course uses D2 only |
| Hyperfine structure | $$F = \lvert j - I\rvert, \ldots, j + I$$: adds the nuclear spin $$I$$ | 3.04 GHz in the ground state; 29–121 MHz in $$5P_{3/2}$$ | Cooling ($$F=3 \to F'=4$$) and repump ($$F=2 \to F'=3$$) lock points |
| Zeeman | $$m_F = -F, \ldots, +F$$, so $$2F+1$$ sublevels | about $$1.4\,g_F m_F$$ MHz per gauss | The MOT's restoring force (section 4) |

Two of the numbers involved are fixed constants, not variables: the electron spin $$s = 1/2$$, and the nuclear spin $$I$$, set by the isotope ($$I = 5/2$$ for rubidium-85, $$3/2$$ for rubidium-87). Textbooks also list the projections $$m_l$$ and $$m_s$$; once fine structure couples the orbit and spin they stop being useful labels, and this course does not need them.

#### Reading a term symbol

Levels are named with a compact term symbol. Take $$5^2P_{3/2}$$:

* $$5$$ is the shell, $$n$$.
* $$P$$ is the orbital, $$l$$, written as a letter: $$S, P, D, F$$ for $$l = 0, 1, 2, 3$$.
* The superscript $$2$$ is $$2s + 1$$. With one valence electron it is always 2, so it is often dropped ($$5P_{3/2}$$).
* The subscript $$3/2$$ is $$j$$.

Click through the tree below to see how each step splits the one before it.

<rb85-level-tree></rb85-level-tree>

The $$j = l \pm 1/2$$ split is why rubidium has two D lines. Absorbing a photon moves the valence electron from the $$l = 0$$ ground orbital to an $$l = 1$$ excited orbital (a single photon changes $$l$$ by $$\pm 1$$). A 795 nm photon (D1) takes it to $$5P_{1/2}$$; a 780 nm photon (D2) takes it to $$5P_{3/2}$$. This course uses D2 exclusively, so the $$F' = 1 \ldots 4$$ levels that matter are the ones under $$5P_{3/2}$$.

Applying the hyperfine rule to rubidium-85: the ground state $$5^2S_{1/2}$$ has $$j = 1/2$$, and with $$I = 5/2$$ that gives $$F$$ from $$\lvert 1/2 - 5/2 \rvert = 2$$ to $$1/2 + 5/2 = 3$$. Exactly two values, so the ground state splits into two hyperfine levels, $$F = 2$$ and $$F = 3$$, 3.04 GHz apart. The excited state $$5^2P_{3/2}$$ has $$j = 3/2$$, giving four levels, $$F' = 1, 2, 3, 4$$ (the prime marks the excited state). A label like $$F = 3 \to F' = 4$$ names which ground level and which excited level a laser connects. The cooling laser drives $$F = 3 \to F' = 4$$, and a second laser, the repump, drives $$F = 2 \to F' = 3$$; section 2 explains why both are needed.

The same rule gives rubidium-87, with $$I = 3/2$$, ground levels $$F = 1, 2$$ (6.8 GHz apart) and excited levels $$F' = 0 \ldots 3$$, so its cooling and repump transitions are $$F = 2 \to F' = 3$$ and $$F = 1 \to F' = 2$$. Same physics, different labels and frequencies: check which isotope a paper or datasheet is using before borrowing its numbers.

<figure class="animation-figure">
<img src="/docs-assets/images/rb85-hyperfine-structure.png" alt="Rubidium-85 D2 hyperfine structure diagram showing the 5S1/2 ground state split into F=2 and F=3 manifolds and the 5P3/2 excited state split into F'=1 through F'=4 manifolds, with transition frequencies labeled" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#FFFAF3;"/>
<figcaption>The rubidium-85 D2 hyperfine structure (Daniel Steck, rubidium-85 alkali data): two ground manifolds (F=2, F=3) from I=5/2 coupling to j=1/2, and four excited manifolds (F'=1 through F'=4) from I=5/2 coupling to j=3/2. F=3 &#8594; F'=4 is the cycling transition; F=2 &#8594; F'=3 is the repump transition.</figcaption>
</figure>

## 2. Absorbed Light Pushes

Photons carry momentum. When an atom absorbs a photon from a laser beam, it receives momentum along the beam:

$$
p_\gamma = \hbar k
$$

The atom then emits a photon spontaneously, in a random direction. Over many scattering events the random emission kicks average to nearly zero, but the absorption kicks all point the same way. What survives is a force along the beam, proportional to the photon-scattering rate $$\Gamma_\text{scat}$$ (photons scattered per second, set by the beam's intensity and detuning):

$$
F = \hbar k \Gamma_\text{scat}
$$

<radiation-pressure-explorer></radiation-pressure-explorer>

One photon changes a rubidium atom's speed by only 6 mm/s. But an atom can scatter up to $$\Gamma/2 \approx 19$$ million photons per second, so the maximum acceleration is

$$
a_\text{max} = \frac{\hbar k}{m} \frac{\Gamma}{2} \approx 1.1 \times 10^5\ \text{m/s}^2,
$$

about 12,000 times gravity. At that rate an atom moving at 300 m/s could be stopped in under 3 ms and 40 cm, after about 50,000 photons. Real beams push less hard than this ideal, but the scale is right: light is a strong force on an atom. The same momentum transfer, from sunlight on a sail many meters across, propels solar-sail spacecraft such as IKAROS (JAXA, 2010) and LightSail 2 (The Planetary Society, 2019).

### Closing the Cycle: Dark States and Repumping

The push only lasts while the atom keeps scattering photons, which is why the cooling laser drives $$F = 3 \to F' = 4$$. Spontaneous decay can change $$F$$ by at most one, so from $$F' = 4$$ the atom can only fall back to $$F = 3$$: it returns to where it started, ready for the next photon. This is a *cycling transition*.

The cycle leaks. $$F' = 3$$ sits only 121 MHz below $$F' = 4$$, so every so often the cooling laser excites an atom to $$F' = 3$$ instead. From there the atom can decay to $$F = 2$$, which is 3 GHz below $$F = 3$$ and far outside the cooling laser's reach. The atom stops scattering: it is in a *dark state*. This happens roughly once every thousand to ten thousand photons, depending on the laser's intensity and detuning, so without help the atoms go dark within milliseconds.

The fix is the repump laser, tuned to $$F = 2 \to F' = 3$$. It lifts dark atoms back to $$F' = 3$$, from which some decay to $$F = 3$$ and rejoin the cooling cycle. Because it only has to rescue the occasional stray atom, the repump needs far less power than the cooling laser.

## 3. The Doppler Shift Turns the Push into Friction

Atoms in a room-temperature vapor move fast: about 270 m/s on average for rubidium. A moving atom sees laser light at a shifted frequency, the Doppler shift:

$$
\omega_\text{seen} = \omega_L - \mathbf{k} \cdot \mathbf{v}
$$

Moving toward a beam, the atom sees its light shifted up in frequency; moving away, shifted down. At 270 m/s the shift is about 350 MHz, nearly 60 times the 6 MHz natural linewidth.

The trick is to tune the lasers slightly *below* resonance (red detuning, typically one or two linewidths) and shine them from both directions. An atom moving toward one beam sees that beam shifted up, closer to resonance, so it scatters more photons from it, and those photons push against its motion. The beam behind it is shifted further from resonance and pushes less. Whichever way the atom moves, the net force opposes it: a friction force, $$F \approx -\beta v$$. Light used this way is called *optical molasses*.

<doppler-cooling-explorer></doppler-cooling-explorer>

Molasses has three limits:

* **It only grabs slow atoms.** The friction works where the Doppler shift is comparable to the detuning, a few meters per second, so it acts on just the slow tail of the vapor.
* **It cannot cool forever.** Every scattered photon also delivers a random recoil kick, which heats. The balance between friction and these kicks sets the *Doppler limit*, $$T_D = \hbar\Gamma / 2k_B \approx 146\ \mu\text{K}$$ for rubidium. (Real rubidium molasses can get colder still, through sub-Doppler mechanisms beyond the scope of this page.)
* **It does not trap.** Friction slows an atom down but never pushes it back toward the center. Press *Let go* in the figure above: the atom stops wherever it happens to be.

## 4. A Magnetic Field Turns Friction into a Trap

A magneto-optical trap (MOT) adds two ingredients to optical molasses: a magnetic-field gradient from a pair of anti-Helmholtz coils, and circularly polarized light. The field is zero at the center and grows in every direction away from it, and through the Zeeman shifts in the level tree above it tunes each atom's transitions by an amount that depends on where the atom is. With the right polarizations, an atom displaced from the center is shifted closer to resonance with whichever beam points back toward the middle, so it scatters more from that beam and gets pushed home. The scattering force now depends on position as well as velocity.

Because a MOT only captures atoms slow enough to be stopped within the beams, it collects just the low-velocity tail of the room-temperature vapor. Module 7 works through the full mechanism and the numbers behind it.

## References

* Christopher Foot, *Atomic Physics*
* Harold Metcalf and Peter van der Straten, *Laser Cooling and Trapping*
* Daniel Steck, [rubidium-85 alkali data](https://steck.us/alkalidata/rubidium85numbers.pdf) (the isotope used on the OpenQuantum reference platform) and [rubidium-87 alkali data](https://steck.us/alkalidata/rubidium87numbers.pdf)
