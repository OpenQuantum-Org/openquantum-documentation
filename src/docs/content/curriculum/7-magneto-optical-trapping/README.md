# 7 - Magneto-Optical Trapping

This is where the atoms are trapped. Every subsystem built so far now runs at once: the laser provides frequency-selective light, spectroscopy and locking define the detuning, fiber coupling and the launch rig deliver six shaped and correctly polarized beams, the coils supply the quadrupole field, and the vacuum chamber holds rubidium vapor thin enough for cold atoms to survive.

This page develops the theory — scattering forces, optical molasses, repumping, and capture velocity. The lab energizes the coils, releases rubidium into the chamber, and works through a systematic search for the first magneto-optical trap.

## Learning Goals

By the end of this section, students should be able to:

* Explain the scattering force from repeated absorption and spontaneous emission.
* Explain why red-detuned counter-propagating beams create optical molasses.
* Explain how a quadrupole magnetic field and circular polarization produce a position-dependent restoring force, and why $$\nabla\cdot\vec{B}=0$$ forces the axial gradient to be twice the radial one.
* Estimate capture velocity from beam diameter and scattering force, and explain why a MOT captures only the low-velocity tail of the vapour.
* Explain the loading-rate/lifetime trade-off that sets the optimum dispenser current.
* Describe the cooling and repump light requirements for rubidium-85, and explain why repump light is required to sustain the cooling cycle.
* Start a rubidium dispenser safely while monitoring chamber pressure.
* Search for a MOT systematically rather than by changing many parameters at once.
* Diagnose a failed MOT against the five conditions that must hold simultaneously.

## From Scattering To Cooling

Every absorbed photon transfers momentum $$\hbar k$$ to an atom. Spontaneous emission is random, so over many cycles the directional part of the force comes mainly from absorption. A near-resonant laser beam can therefore push atoms through radiation pressure.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-06-scattering-force.png" alt="Atom repeatedly absorbing photons from a laser beam and emitting randomly, producing a net force" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Atom repeatedly absorbing photons from a laser beam and emitting randomly, producing a net force.</figcaption>
</figure>

In optical molasses, two counter-propagating red-detuned beams create a velocity-dependent damping force. An atom moving toward one beam sees that beam Doppler shifted closer to resonance, scatters more from it, and slows down. This cools motion but does not by itself confine the atoms to a point.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-06-optical-molasses.png" alt="Moving atom between red-detuned beams preferentially scattering from the beam opposing its motion" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Moving atom between red-detuned beams preferentially scattering from the beam opposing its motion.</figcaption>
</figure>

For low velocities, the molasses force can be approximated as

$$
F \approx -\alpha v
$$

where $$\alpha$$ is a damping coefficient set by detuning, intensity, linewidth, and wavevector. Red detuning gives the sign needed for damping. Blue detuning reverses the sign and tends to heat rather than cool.

The scale of this force is worth appreciating. The maximum scattering rate is $$\Gamma/2$$, so the peak acceleration is

$$
a_\text{max} = \frac{\hbar k \Gamma}{2m} \approx 1.1\times10^5\ \text{m/s}^2
$$

for rubidium-85 on the D2 line — roughly ten thousand times gravity, produced entirely by light.

## From Molasses To A Trap

Molasses damps velocity but does not care *where* an atom is: an atom drifting slowly across the beam volume feels almost no restoring force, and eventually wanders out. Turning damping into trapping requires making the scattering rate depend on position as well as velocity, and that is what the magnetic field does.

Anti-Helmholtz coils produce a quadrupole field that vanishes at the centre and grows linearly outward. Near the trap centre,

$$
\vec{B} \approx b\,(x\,\hat{x} + y\,\hat{y} - 2z\,\hat{z})
$$

The factor of $$-2$$ on the axial component is not a design choice — it is forced by $$\nabla\cdot\vec{B} = 0$$. With cylindrical symmetry the two radial gradients are equal, so the axial gradient must be twice as large and opposite in sign. A gradient quoted as "10–15 G/cm" therefore needs to say which axis it refers to; the trap is roughly twice as stiff along the coil axis as across it.

The field shifts the excited-state magnetic sublevels by the Zeeman effect, and because that shift is proportional to $$|B|$$, it is proportional to displacement. Take the simplest useful model — a $$J=0 \to J=1$$ transition along one axis, with $$\sigma^+$$ light from one side and $$\sigma^-$$ from the other. An atom displaced to $$+z$$ has its $$m = -1$$ sublevel Zeeman-shifted *toward* resonance with the beam propagating in $$-z$$, and its $$m=+1$$ sublevel shifted away. Selection rules mean the $$\sigma^-$$ beam — the one pushing the atom back toward centre — is the one that becomes resonant. The atom scatters preferentially from the beam that returns it to the origin.

Both effects enter through the same detuning term. Each beam sees an effective detuning

$$
\delta_\pm = \delta \mp \left(kv + \frac{\mu' b z}{\hbar}\right)
$$

where the $$kv$$ term is the Doppler shift and the $$\mu' b z$$ term is the Zeeman shift. Expanding the two-beam force to first order in both small quantities gives the damped-harmonic-oscillator form:

$$
F \approx -\alpha v - \kappa z, \qquad \kappa = \frac{\mu' b}{\hbar k}\,\alpha
$$

The spring constant and the damping coefficient are not independent — they are set by the same scattering physics, related by the ratio of the Zeeman gradient to the Doppler sensitivity. This is why coil current and detuning cannot be optimized separately: changing either moves both $$\alpha$$ and $$\kappa$$.

A real MOT is strongly overdamped. An atom displaced from centre does not oscillate about the trap centre; it creeps back, its motion dominated by the damping term. This is why the cloud looks like a static ball rather than a sloshing one, and why a MOT tolerates surprisingly large imperfections in beam balance — the damping simply drags atoms back to wherever the force balances.

## Cooling and Repump Light

Rubidium-85 is not a perfect two-level atom. Cooling light drives atoms near the F=3 &#8594; F'=4 cycling transition, but off-resonant excitation can leak population into the F=2 ground hyperfine state. Once there, atoms become dark to the cooling light. Repump light returns them to the cooling cycle.

Without repump light, the MOT may be weak or vanish. With poor cooling detuning, the atoms may heat or fail to capture. With wrong polarization or field direction, the restoring force can point outward instead of inward.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-06-repump-cycle.png" alt="Cooling cycle with leakage into a dark hyperfine state and repump light returning atoms to the cycle" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Cooling cycle with leakage into a dark hyperfine state and repump light returning atoms to the cycle.</figcaption>
</figure>

The cooling transition is approximately cycling, not perfectly closed. Off-resonant excitation and spontaneous decay can move population into the other ground hyperfine manifold. Repump light is therefore not an optional brightness enhancer; it maintains the scattering cycle required for force.

## Capture Velocity and Loading

A MOT does not cool a gas — it *selects* from one. An atom entering the beam volume is captured only if the trap can bring it to rest before it crosses to the other side. Setting the stopping distance equal to the beam diameter $$d$$ gives the capture velocity:

$$
v_c \approx \sqrt{2\,a_\text{max}\,d}
$$

For $$a_\text{max} \approx 1.1\times10^5\ \text{m/s}^2$$ and a 1 cm beam, $$v_c \approx 50$$ m/s. Compare that with the most probable speed in room-temperature rubidium vapour, $$v_p = \sqrt{2k_BT/m} \approx 240$$ m/s. The MOT is fishing in the extreme low-velocity tail of the Maxwell–Boltzmann distribution, and the fraction of atoms below $$v_c$$ is well under one percent.

This is why beam diameter matters more than it first appears. Capture velocity grows only as $$\sqrt{d}$$, but the loading rate depends on the number of atoms in that slow tail, which for small $$v_c$$ scales as roughly $$v_c^4$$ — so the loading rate goes as $$d^2$$. Doubling the beam diameter is worth far more than doubling the intensity. It is also why the beam-expansion work in Module 6 is not cosmetic.

Detuning sits at the centre of a genuine trade-off. Larger red detuning increases capture velocity, because a faster atom can still be Doppler-shifted into resonance — a bigger net catches more of the tail. But the final temperature is set by the balance between Doppler cooling and the random-walk heating from spontaneous emission, which is minimized at $$\delta = -\Gamma/2$$ and gives the Doppler limit

$$
T_D = \frac{\hbar\Gamma}{2k_B} \approx 146\ \mu\text{K}
$$

for rubidium-85. So detuning far to the red loads more atoms but leaves them hotter, while detuning near $$-\Gamma/2$$ gives the coldest cloud but catches fewer atoms. The reference value of 10–14 MHz — roughly $$-2\Gamma$$ — sits deliberately on the loading side of that compromise, because for a first MOT a bright, easily visible cloud is worth more than a cold one. (Sub-Doppler mechanisms in real multi-level atoms routinely beat $$T_D$$, which is why measured MOT temperatures are often tens of microkelvin; Module 8 measures this directly.)

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-06-mot-loading.png" alt="Atoms from vapor entering the capture volume, slowing, and accumulating at the beam intersection and field zero" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Atoms from vapor entering the capture volume, slowing, and accumulating at the beam intersection and field zero.</figcaption>
</figure>

The loading curve is often described by

$$
N(t)=N_\infty\left(1-e^{-t/\tau}\right),
$$

where $$N(t)$$ is atom number, $$N_\infty$$ is the steady-state atom number, and $$\tau$$ is a loading time constant. This shape follows from a simple balance: atoms enter at a constant rate $$R$$ set by the vapour density and capture velocity, and leave at a rate proportional to how many are already there,

$$
\frac{dN}{dt} = R - \frac{N}{\tau} \quad\Longrightarrow\quad N_\infty = R\tau
$$

The loss time $$\tau$$ is dominated by collisions with room-temperature background gas, so it scales inversely with pressure — which is the entire justification for Module 5's vacuum work.

The trap here is that rubidium vapour appears in *both* terms. Running the dispenser harder raises $$R$$, but the extra rubidium is itself background gas, which lowers $$\tau$$. Since $$N_\infty = R\tau$$, pushing the dispenser eventually reduces the atom number rather than increasing it, and the symptom is distinctive: the MOT flares brightly and then decays. If the cloud gets *dimmer* as you add rubidium, you are past the optimum. The right operating point is the one that maximizes the product, not either factor alone.

## What A Good MOT Looks Like

Knowing what success looks like saves a great deal of time at the bench:

* **Small and sharply bounded.** A good MOT is a compact ball, typically well under a millimetre across, with a clear edge. A large, soft-edged, diffuse glow filling the beam overlap region is not a trap — it is fluorescing vapour.
* **Localized at the field zero,** not centred on the beam intersection. If the cloud sits off to one side, the beams are imbalanced and are pushing it away from the magnetic centre.
* **Responsive to coil current.** Raising the current should visibly compress the cloud. A bright spot that ignores the coils entirely is stray light or fluorescence.
* **Bright.** A working vapour-cell MOT of this scale typically holds $$10^6$$ to $$10^8$$ atoms — easily visible on a camera, and often faintly visible to a dark-adapted eye through a viewport.
* **Stable over seconds to minutes,** with a loading time constant of order a second. A trap that appears and vanishes within a second is being destroyed by something — usually lock drift or a pressure burst from the dispenser.

A marginal MOT is worth recognizing too: dim, oversized, drifting, and hypersensitive to every parameter. That combination almost always means one of the five conditions in the troubleshooting reference is only just barely satisfied.

## Review Questions

1. Why does optical molasses cool atoms but not trap them spatially?
2. Why is the axial field gradient necessarily twice the radial one, and what does that imply for trap stiffness?
3. Why can coil current and detuning not be optimized independently?
4. A MOT captures well under 1% of the vapour. Why does doubling the beam diameter help far more than doubling the intensity?
5. Why does detuning further to the red load more atoms but produce a hotter cloud?
6. Increasing dispenser current makes the MOT dimmer. What is happening, and what sets the optimum?
7. Why is repump light needed for rubidium-85?
8. You see a large diffuse glow that does not respond to coil current. What is it, and what would you check?

## The Lab

The endpoint is a visible, verified magneto-optical trap with a documented set of operating parameters. Students should record the settings that produce trapping and at least two settings that intentionally destroy or weaken the trap, because those failure cases are often the best diagnostic tools.

**[Open the Lab &#8594;](lab.md)**
