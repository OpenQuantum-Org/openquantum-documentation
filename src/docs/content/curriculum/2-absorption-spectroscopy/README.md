# 2 - Absorption Spectroscopy

This module makes quantization visible. Module 0 introduced rubidium's energy levels as a set of quantum numbers on a diagram; here they become a measurable signal. Sweeping a laser across the D2 line and watching the transmitted light shows the atoms absorbing only at specific frequencies — direct evidence that the level structure is discrete rather than continuous.

Students first observe broad absorption from a vapor cell, then build [saturated absorption spectroscopy](https://en.wikipedia.org/wiki/Saturated_absorption_spectroscopy) to reveal the Doppler-free features hidden inside the thermal envelope. The technique belongs to the Doppler-free laser spectroscopy work recognized by the [1981 Nobel Prize in Physics](https://www.nobelprize.org/prizes/physics/1981/summary/), awarded to Nicolaas Bloembergen and Arthur Schawlow: it lets a room-temperature vapor cell behave like a precise atomic frequency reference.

## Learning Goals

By the end of this section, students should be able to:

* Explain why room-temperature atoms produce Doppler-broadened absorption lines.
* Explain how counter-propagating pump and probe beams isolate the zero-velocity atomic class.
* Recognize Doppler-free peaks and cross-over resonances in rubidium spectra.
* Align pump and probe beams through a vapor cell with good spatial overlap.
* Use a switchable-gain photodetector without saturating the electronics.
* Record a spectroscopy trace that can be used as the frequency reference for later locking.

## Background

A sealed glass cell containing rubidium metal is not empty. Even at room temperature some of the metal evaporates until the gas reaches its **vapor pressure** — for rubidium near 25 °C, of order $$10^{-7}$$ Torr, corresponding to roughly $$10^{10}$$ atoms per cm³. That is a thin gas by everyday standards, but over a few centimetres of path length it is more than enough to absorb a measurable fraction of a resonant laser beam.

Those atoms are in constant random thermal motion. They travel in every direction, with a spread of speeds described by the Maxwell–Boltzmann distribution — hundreds of metres per second on average at room temperature. There is no preferred direction and no single speed.

This matters because **an atom does not care about the frequency of the light in the lab frame — only the frequency it sees in its own frame**, which depends on its velocity relative to the beam. An atom moving *toward* the oncoming light runs into the wavefronts more often and sees a higher frequency: an upward, or blue, Doppler shift. An atom moving *away* sees a lower frequency, a red shift. An atom with no velocity component along the beam sees the laser frequency unshifted.

For an atom with velocity component $$v_z$$ along the laser axis, the resonance condition shifts by approximately

$$
\Delta \omega \approx -k v_z
$$

where $$k = 2\pi/\lambda$$. Every atom in the cell therefore experiences a slightly different laser frequency, set by its own velocity. Essentially all of the behaviour in this module follows from that single fact.

## Setup

The measurement itself is simple. The laser frequency is swept — in this platform by ramping the diode current, using the current-tuning behaviour characterised in Module 1 — while a photodetector watches the light that makes it through the cell. Whenever the light is absorbed by the atoms, less of it reaches the detector, so the detector voltage dips. Sweeping the frequency and recording the detector output traces out the absorption spectrum.

<figure class="animation-figure">
<img src="/docs-assets/images/absorption-spectroscopy-basic.svg" alt="Basic absorption spectroscopy beam path: laser through an optical isolator, through a rubidium vapour cell, onto a photodetector" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>The minimum absorption measurement: sweep the laser, pass it through the vapour cell, and watch the transmitted intensity on a photodetector.</figcaption>
</figure>

A few practical notes on the pieces:

* **The vapour cell** contains natural rubidium, which is a mixture of two isotopes — about 72% rubidium-85 and 28% rubidium-87. Both absorb near 780 nm, so a full sweep shows features from *both* isotopes interleaved. Knowing which group belongs to which isotope is part of reading the trace.
* **The optical isolator** prevents light reflected from downstream optics from travelling back into the laser, where it would destabilise the diode. Its role is covered in more detail in the Lab page.
* **The photodetector** converts transmitted optical power to a voltage. Absorption shows up as a decrease.
* **Linien, running on the RedPitaya FPGA**, generates the frequency sweep and records the detector signal against it — the same software and hardware that will close the frequency lock in Module 3.

## Ordinary Absorption

When a laser passes through a vapor cell, atoms absorb light near resonance. The transmitted intensity is lower when the laser frequency matches an allowed transition. A simple model is the Beer-Lambert law:

$$
I = I_0 e^{-\alpha L}
$$

where $$I_0$$ is incident intensity, $$I$$ is transmitted intensity, $$\alpha$$ is the absorption coefficient, and $$L$$ is the path length through the vapor. In practice, $$\alpha$$ depends strongly on laser frequency.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-02-absorption-beer-lambert.png" alt="Laser through vapor cell with transmitted intensity dipping as the scan crosses resonance" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Laser through vapor cell with transmitted intensity dipping as the scan crosses resonance.</figcaption>
</figure>

## Doppler Broadening

Now combine the two facts above: every atom sees a different frequency, and the detector sums the absorption of all of them at once.

Sweep the laser across a transition and set it to a frequency that is *off* resonance in the lab frame. Naively nothing should absorb. But somewhere in the thermal distribution there is a velocity class whose motion Doppler-shifts that laser frequency into resonance in its own frame — and those atoms absorb. Move the laser a little further off resonance and a different, faster velocity class comes into resonance instead. Atoms take turns absorbing as the sweep proceeds.

The result is that the absorption dip is **broad**: its width reflects the spread of thermal velocities in the cell, not anything about how sharp the atomic transition actually is. This is Doppler broadening, and for rubidium at room temperature it is about 500 MHz wide.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-02-line-broadening.png" alt="Narrow natural line broadening into a thermal Doppler envelope with velocity classes labeled" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Narrow natural line broadening into a thermal Doppler envelope with velocity classes labeled.</figcaption>
</figure>

That 500 MHz should be compared with two other numbers. The natural linewidth of the rubidium D2 transition — the width the atom would show if it were standing still — is only about 6 MHz. And the excited-state hyperfine manifolds ($$F' = 1$$ through $$F' = 4$$, from the Module 0 level diagram) are separated by roughly 30 to 120 MHz.

Both are far smaller than the Doppler width. **The entire excited-state hyperfine structure is buried inside a single broad absorption dip.** Ordinary absorption in a room-temperature vapour simply cannot resolve the transitions this course needs to lock to; the structure is still there in the atom, but thermal motion smears the measurement over it. The Doppler envelope is useful for finding roughly where the line is, and useless as a precision frequency reference.

## Saturated Absorption

The trick that recovers the hidden structure is to send a second, counter-propagating beam through the same atoms — in this platform, by retro-reflecting the beam back through the cell with a mirror.

The two beams travel in opposite directions, so they Doppler-shift in opposite senses. An atom moving toward one beam is moving away from the other. **At almost every laser frequency the two beams therefore talk to two entirely different velocity classes**, and neither knows the other exists.

The exception is at the true transition frequency. There, the atoms in resonance are the ones with *zero* velocity along the beam axis — and an atom with zero velocity is equally resonant with both beams at once. Now the two beams compete for the same atoms, and something measurable happens: the strong beam **saturates** that velocity class, driving so many of those atoms into the excited state that there are few ground-state atoms left to absorb. A saturated atom cannot absorb any more light. The counter-propagating beam consequently passes through with noticeably *less* absorption than it would otherwise suffer.

On the detector this appears as a narrow spike of increased transmission sitting on top of the broad Doppler dip — and, crucially, it sits at the **true transition frequency**, because that is the only place the zero-velocity class is addressed by both beams. These narrow Doppler-free peaks are the actual atomic transitions, resolved at last, and they are what Module 3 locks the laser to.

This is also why beam overlap matters so much. If the two passes do not overlap inside the vapour cell, they never address the same atoms, the saturation effect never happens, and the narrow peaks vanish — leaving only the broad Doppler background.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-02-pump-probe-velocity-classes.png" alt="Counter-propagating pump and probe beams addressing velocity classes, with the zero-velocity class shared at resonance" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Counter-propagating pump and probe beams addressing velocity classes, with the zero-velocity class shared at resonance.</figcaption>
</figure>

The probe should generally be weaker than the pump. If the probe itself strongly saturates the transition, it can distort the interpretation and reduce contrast. The pump should be strong enough to change the population of the addressed atoms, but excessive pump power can power-broaden features and add optical pumping complications.

In rubidium, optical pumping among hyperfine and Zeeman sublevels can change the line strengths. This is one reason saturated absorption spectra are rich: they contain true hyperfine peaks, cross-over resonances, and relative amplitudes that depend on intensity, polarization, beam overlap, and magnetic fields.

## Double-Pass Geometry

Many saturated absorption setups use a double-pass or retro-reflected geometry. A beam passes through the vapor cell, reflects from a mirror, and passes back through the cell in the opposite direction. With suitable pickoff or detection geometry, one direction acts as the pump and the other as the probe.

The double-pass geometry is compact and naturally creates counter-propagating beams, but it is alignment-sensitive. The return beam must overlap the forward beam through the cell. Small angular errors can move the beams apart over the cell length and erase the Doppler-free signal.

A useful alignment test is to place two irises separated by a long distance and make the retro-reflected beam return through both. Overlap at only one iris is not enough; the forward and return beams must be collinear. In practice, students should also check that the return beam does not feed directly back into the laser unless an isolator or optical layout is designed for it.

## Cross-Over Resonances

Rubidium has multiple hyperfine transitions close enough that saturated absorption also produces cross-over resonances. A cross-over occurs when atoms moving at a particular velocity see the pump resonant with one transition and the probe resonant with another. These features appear between true transitions. They are not mistakes; they are expected parts of alkali saturated absorption spectra.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-02-crossover-resonances.png" alt="Two nearby transitions and a moving velocity class creating a cross-over resonance halfway between them" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Two nearby transitions and a moving velocity class creating a cross-over resonance halfway between them.</figcaption>
</figure>

## Reading A Saturated Absorption Trace

A useful trace has several layers:

* a broad Doppler envelope, which says the laser is crossing a thermally broadened absorption band;
* narrow peaks or dips, which appear when pump and probe address the same velocity class;
* cross-over resonances between real hyperfine transitions;
* possible sloped backgrounds from scan nonlinearity, power drift, etalons, or detector offsets.

Students should not expect the trace to look exactly like a textbook plot on the first attempt. The first goal is to distinguish physical atomic structure from electronics saturation, scan artifacts, or beam-overlap failure.

## Review Questions

1. Why is ordinary absorption in a room-temperature vapor broader than the natural linewidth?
2. What makes saturated absorption Doppler-free?
3. Why does poor pump-probe overlap weaken the narrow peaks?
4. What is the difference between a true transition peak and a cross-over resonance?
5. Why is a switchable-gain photodetector useful in this lab?

## The Lab

The endpoint is a stable saturated absorption signal on a scope or data-acquisition trace. Students should be able to identify the broad Doppler envelope, narrow Doppler-free features, photodetector saturation, poor beam overlap, and the effect of changing pump power.

**[Open the Lab &#8594;](lab.md)**
