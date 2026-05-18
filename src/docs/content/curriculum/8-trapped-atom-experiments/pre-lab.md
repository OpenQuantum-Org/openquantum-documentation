# Pre-Lab - Trapped Atom Experiments

## From Trap To Measurement

Once atoms are trapped, the experiment becomes a measurement platform. The MOT is not only an endpoint. It is a source of cold atoms that can be imaged, released, transferred, cooled further, arranged into arrays, or used for precision spectroscopy.

This module focuses on temperature measurement. Temperature in a cold atom cloud is related to the spread of atomic velocities. If the trapping beams are shuttered, atoms move ballistically. Hotter clouds expand or escape faster than colder clouds.

## Imaging The Cloud

A camera records fluorescence or absorption from the atom cloud. The raw image includes background light, camera offsets, possible hot pixels, scattered light, and finite exposure timing. Useful analysis starts by subtracting a background image and fitting the remaining cloud.

The cloud is often approximated by a Gaussian density distribution. The fitted width gives a measure of cloud size. Repeating the measurement after different release times gives expansion information.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-08-GAUSSIAN-FIT</code><span>Raw camera image, background subtraction, one-dimensional slice, Gaussian fit, and extracted cloud width.</span></div>

A two-dimensional Gaussian fit often has the form

$$
I(x,y)=I_\text{bg}+A\exp\left[-\frac{(x-x_0)^2}{2\sigma_x^2}-\frac{(y-y_0)^2}{2\sigma_y^2}\right].
$$

The fitted center $$(x_0,y_0)$$ tracks cloud position. The widths $$\sigma_x$$ and $$\sigma_y$$ track cloud size. The amplitude and integrated signal are related to fluorescence or optical depth, depending on imaging method. Pixel size and magnification are needed to convert camera pixels into physical length.

## Time-of-Flight and Escape Velocity

In a time-of-flight measurement, the trap is turned off for a controlled duration before imaging. The cloud expands according to its velocity distribution. A common model is

$$
\sigma^2(t) = \sigma_0^2 + \frac{k_B T}{m}t^2
$$

where $$\sigma(t)$$ is cloud width after expansion time $$t$$, $$\sigma_0$$ is initial size, $$T$$ is temperature, and $$m$$ is atomic mass.

In this course, the experiment may also be framed as measuring escape behavior after shuttering the beams and observing how quickly atoms leave the imaging region. Either way, timing matters. The camera exposure, shutter delay, coil turn-off, and trigger sequence must be recorded.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-08-TIME-OF-FLIGHT</code><span>Cold and hot atom clouds released from a trap, with different expansion rates and escape behavior.</span></div>

The time variable should represent the actual free-expansion time, not merely the delay programmed into a computer. Mechanical shutters, AOMs, camera triggers, and coil drivers can all introduce delays. If the release timing is uncertain by a significant fraction of the expansion time, the temperature estimate will be biased.

## Bose-Einstein Condensates

A MOT is not cold or dense enough by itself to make a Bose-Einstein condensate, but it is often the first cooling stage. BEC experiments typically load atoms from a MOT into magnetic or optical traps, then cool further by evaporation until a macroscopic fraction occupies the quantum ground state. The result is a matter-wave system where quantum statistics become visible at the scale of the whole cloud.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-08-BEC-COOLING-PATH</code><span>Cooling path from hot vapor to MOT to tighter trap to evaporative cooling and BEC phase transition.</span></div>

The MOT teaches many of the required habits for BEC work: stable lasers, calibrated imaging, magnetic-field control, vacuum discipline, and reproducible timing. The additional BEC steps mainly require higher density, lower temperature, and more precise control of conservative traps.

## Atom Arrays For Quantum Computing

Neutral-atom quantum computers often begin with laser-cooled atoms and then load individual atoms into optical tweezers. The tweezers are rearranged into ordered arrays. Rydberg interactions can entangle atoms separated by micrometers. The MOT provides a cold source that makes efficient loading possible.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-08-ATOM-ARRAYS</code><span>MOT loading optical tweezers, rearranging single atoms into an array, and highlighting Rydberg blockade interaction.</span></div>

In an atom-array system, the MOT is usually followed by additional cooling and optical trapping stages. The basic measurement skills remain recognizable: image atoms, threshold camera counts, estimate loading probability, and track loss or rearrangement over many shots.

## Precision Spectroscopy and New Forces

Cold atoms and narrow optical transitions are also precision-measurement tools. Ytterbium spectroscopy experiments, for example, can compare isotope shifts or transition frequencies with high precision to search for physics beyond the Standard Model, including possible fifth-force signatures. The details are more advanced than this course, but the ingredients are familiar: stable lasers, careful spectroscopy, controlled atoms, and systematic-error discipline.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-08-YB-FIFTH-FORCE</code><span>Conceptual isotope-shift spectroscopy plot for ytterbium with a small deviation representing a possible new-force signal.</span></div>

The common thread is that atoms provide reproducible quantum references. Whether the target is temperature, atom number, transition frequency, or a possible new interaction, the experiment becomes credible only when timing, calibration, noise, and systematic shifts are controlled.

## Pre-Lab Questions

1. Why does cloud expansion reveal temperature?
2. What timing signals must be recorded for a release-and-image experiment?
3. Why is background subtraction necessary before fitting the cloud?
4. How does a MOT relate to a BEC experiment?
5. How does a MOT relate to neutral-atom arrays?
