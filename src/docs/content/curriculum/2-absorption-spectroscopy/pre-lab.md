# Pre-Lab - Absorption Spectroscopy

## Historical Context

Laser spectroscopy transformed atomic physics because lasers made it possible to interrogate atoms with bright, narrow, tunable light. The 1981 Nobel Prize in Physics recognized major contributions to high-resolution spectroscopy, including the laser spectroscopy work of Nicolaas Bloembergen and Arthur Schawlow.

Saturated absorption spectroscopy is a classic example of that revolution. It extracts narrow atomic features from a hot vapor where ordinary absorption is blurred by atomic motion. In this course it becomes the first frequency ruler for the laser.

## Ordinary Absorption

When a laser passes through a vapor cell, atoms absorb light near resonance. The transmitted intensity is lower when the laser frequency matches an allowed transition. A simple model is the Beer-Lambert law:

$$
I = I_0 e^{-\alpha L}
$$

where $$I_0$$ is incident intensity, $$I$$ is transmitted intensity, $$\alpha$$ is the absorption coefficient, and $$L$$ is the path length through the vapor. In practice, $$\alpha$$ depends strongly on laser frequency.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-02-ABSORPTION-BEER-LAMBERT</code><span>Laser through vapor cell with transmitted intensity dipping as the scan crosses resonance.</span></div>

## Doppler Broadening

Atoms in a room-temperature vapor move in many directions with many speeds. Atoms moving toward the laser see the light Doppler shifted upward; atoms moving away see it shifted downward. A single laser frequency therefore interacts with different velocity classes depending on detuning.

The result is Doppler broadening. Instead of seeing only the natural linewidth, the measured absorption is broadened by thermal motion. This broad envelope is useful for finding the line, but too broad to serve as a precise lock point.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-02-LINE-BROADENING</code><span>Narrow natural line broadening into a thermal Doppler envelope with velocity classes labeled.</span></div>

For atoms moving with velocity component $$v_z$$ along the laser axis, the resonance condition is shifted approximately by

$$
\Delta \omega \approx -k v_z
$$

where $$k=2\pi/\lambda$$. A thermal vapor contains many values of $$v_z$$, so the measured absorption is a weighted sum over velocity classes. The width of the Doppler envelope increases with temperature and decreases for heavier atoms.

The important experimental consequence is that a broad absorption dip does not directly show the hyperfine splittings students care about. Narrow features are still present in the atomic structure, but room-temperature motion blurs them in ordinary absorption.

## Saturated Absorption

Saturated absorption uses two counter-propagating beams: a stronger pump and a weaker probe. The probe is measured on a photodetector. The pump modifies the population of atoms that it addresses. For most laser detunings, the pump and probe interact with different velocity classes. At line center, both beams interact with the near-zero-velocity atoms. The pump saturates those atoms, reducing probe absorption and producing a narrow Doppler-free feature.

This is why beam overlap matters so much. If the pump and probe do not overlap inside the vapor cell, they do not address the same atoms and the narrow feature disappears or becomes weak.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-02-PUMP-PROBE-VELOCITY-CLASSES</code><span>Counter-propagating pump and probe beams addressing velocity classes, with the zero-velocity class shared at resonance.</span></div>

The probe should generally be weaker than the pump. If the probe itself strongly saturates the transition, it can distort the interpretation and reduce contrast. The pump should be strong enough to change the population of the addressed atoms, but excessive pump power can power-broaden features and add optical pumping complications.

In rubidium, optical pumping among hyperfine and Zeeman sublevels can change the line strengths. This is one reason saturated absorption spectra are rich: they contain true hyperfine peaks, cross-over resonances, and relative amplitudes that depend on intensity, polarization, beam overlap, and magnetic fields.

## Double-Pass Geometry

Many saturated absorption setups use a double-pass or retro-reflected geometry. A beam passes through the vapor cell, reflects from a mirror, and passes back through the cell in the opposite direction. With suitable pickoff or detection geometry, one direction acts as the pump and the other as the probe.

The double-pass geometry is compact and naturally creates counter-propagating beams, but it is alignment-sensitive. The return beam must overlap the forward beam through the cell. Small angular errors can move the beams apart over the cell length and erase the Doppler-free signal.

A useful alignment test is to place two irises separated by a long distance and make the retro-reflected beam return through both. Overlap at only one iris is not enough; the forward and return beams must be collinear. In practice, students should also check that the return beam does not feed directly back into the laser unless an isolator or optical layout is designed for it.

## Cross-Over Resonances

Rubidium has multiple hyperfine transitions close enough that saturated absorption also produces cross-over resonances. A cross-over occurs when atoms moving at a particular velocity see the pump resonant with one transition and the probe resonant with another. These features appear between true transitions. They are not mistakes; they are expected parts of alkali saturated absorption spectra.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-02-CROSSOVER-RESONANCES</code><span>Two nearby transitions and a moving velocity class creating a cross-over resonance halfway between them.</span></div>

## Reading A Saturated Absorption Trace

A useful trace has several layers:

* a broad Doppler envelope, which says the laser is crossing a thermally broadened absorption band;
* narrow peaks or dips, which appear when pump and probe address the same velocity class;
* cross-over resonances between real hyperfine transitions;
* possible sloped backgrounds from scan nonlinearity, power drift, etalons, or detector offsets.

Students should not expect the trace to look exactly like a textbook plot on the first attempt. The first goal is to distinguish physical atomic structure from electronics saturation, scan artifacts, or beam-overlap failure.

## Pre-Lab Questions

1. Why is ordinary absorption in a room-temperature vapor broader than the natural linewidth?
2. What makes saturated absorption Doppler-free?
3. Why does poor pump-probe overlap weaken the narrow peaks?
4. What is the difference between a true transition peak and a cross-over resonance?
5. Why is a switchable-gain photodetector useful in this lab?
