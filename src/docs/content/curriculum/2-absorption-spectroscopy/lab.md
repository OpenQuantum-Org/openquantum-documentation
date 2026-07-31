# Lab - Absorption Spectroscopy

## Objective

Build and observe rubidium saturated absorption spectroscopy. Students should see the broad Doppler absorption envelope and the narrow Doppler-free saturated absorption features that will become the reference for laser locking.

## Safety Check

* Confirm all beams are blocked after the vapor cell and after retro-reflection.
* Treat the return beam as a full laser beam, not as harmless reflected light.
* Keep the vapor cell secure and avoid stress on glass components.
* Start with low optical power and low detector gain to avoid saturating the photodetector or scope input.

## Apparatus

* Tunable DBR laser from Module 1
* Optical isolator
* Rubidium vapor cell and mount
* Mirrors, irises, beam splitter or pickoff optics
* Retro-reflection mirror for double-pass geometry
* Half-wave plate, polarizing beam splitter, and quarter-wave plate
* Switchable-gain photodetector
* Oscilloscope or data-acquisition device
* Function generator or laser scan control, depending on hardware

## Optical Setup

The OpenQuantum reference platform uses the light path below: **laser &#8594; isolator &#8594; half-wave plate &#8594; polarizing beam splitter &#8594; quarter-wave plate &#8594; rubidium vapour cell &#8594; retro-reflecting mirror**, with the return beam picked off by the beam splitter and sent to the photodetector.

<figure class="animation-figure">
<img src="/docs-assets/images/sas-optical-setup.svg" alt="Saturated absorption spectroscopy optical setup: laser, optical isolator, half-wave plate, polarizing beam splitter, quarter-wave plate, rubidium vapour cell, retro-reflecting mirror, and photodetector on the beam splitter reflection port" style="width:100%;display:block;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>The saturated absorption beam path. The forward and retro-reflected passes overlap inside the cell to create the counter-propagating pump and probe.</figcaption>
</figure>

### What Each Component Does

**Optical isolator — a one-way valve for light.** It transmits the forward beam with low loss and strongly attenuates anything travelling backward. This is not optional here: the retro-reflecting mirror at the end of the beam path sends light straight back along the input axis, aimed directly at the laser. Light fed back into a diode laser competes with the diode's own internal feedback (the DBR grating from Module 1), and the result is mode hops, broadened linewidth, or an output that will not sit still. The isolator makes the retro-reflection geometry safe to use.

**Half-wave plate (HWP) — rotates linear polarization.** Light entering at an angle $$\theta$$ to the waveplate's fast axis leaves with its polarization rotated by $$2\theta$$. On its own that is not very useful; paired with the beam splitter that follows it, it becomes a continuously variable power splitter. Rotating the HWP changes how the beam's polarization projects onto the splitter's axes, and therefore how much power continues into the spectroscopy arm — power control with no change to the laser current, and no moving of any beam.

**Polarizing beam splitter (PBS) — sorts light by polarization.** It transmits one linear polarization and reflects the orthogonal one. It does two separate jobs in this setup. With the HWP before it, it sets the pump/probe power split. More importantly, it is the mechanism that separates the returning beam from the outgoing one, so the return can be delivered to the detector rather than continuing back toward the laser.

**Quarter-wave plate (QWP) — converts linear to circular polarization,** for light entering at 45° to its fast axis. The reason it sits between the PBS and the cell is a double-pass trick: the beam passes through it on the way out *and again* on the way back from the mirror, and two passes through a quarter-wave plate add up to one pass through a half-wave plate. The returning beam's linear polarization is therefore rotated by 90° relative to the outgoing beam. It arrives at the PBS orthogonal to what the PBS transmits, so the PBS reflects it — cleanly steering the return beam down to the photodetector.

### Setting It Up

Set the half-wave plate before the beam splitter to control the power split: rotate for maximum power on the main beam path, then back off a few degrees until roughly 1 mW reaches the spectroscopy arm. Start the photodetector gain at its minimum setting; a railed (saturated) signal near the top of its range is a common early failure mode, not an alignment problem.

## Procedure

### 1. Align Ordinary Absorption

Send a low-power beam through the vapor cell and onto the photodetector. Use irises to define a straight beam path through the cell. Set the photodetector to a low or moderate gain so the signal is not saturated. Scan the laser current or temperature slowly across the expected rubidium region and look for broad absorption.

If no absorption appears, check that the laser is near the correct wavelength, the detector is not saturated, and the beam passes through the cell rather than clipping the mount.

### 2. Set Photodetector Gain

Use the switchable gain intentionally. High gain is useful for weak signals, but it can saturate when the beam power is too high. Saturation can flatten peaks, invert intuition, or hide real changes. Record the gain setting with every trace. A good spectroscopy trace should use enough gain to resolve features while leaving headroom on the detector and scope.

Check the detector output with the laser blocked and unblocked. The blocked signal gives the electronic offset and noise floor. The unblocked off-resonant signal gives the baseline transmission. If the detector output clips or responds slowly to changes, reduce optical power or gain before optimizing the spectroscopy.

### 3. Add Counter-Propagating Pump Light

Create the pump beam using the course hardware geometry. In a double-pass setup, retro-reflect the beam through the vapor cell so it overlaps the incoming path. In a separate pump-probe setup, align the pump beam counter-propagating through the same region of the cell.

Use two irises or alignment targets to make the return beam overlap the forward beam over distance, not just at one point. Beam overlap inside the cell is the core alignment requirement.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-02-double-pass-alignment.png" alt="Forward and retro-reflected beams through a vapor cell, showing good and bad overlap over the cell length" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Forward and retro-reflected beams through a vapor cell, showing good and bad overlap over the cell length.</figcaption>
</figure>

If the setup uses a polarizing beam splitter or waveplate to separate pump and probe paths, record the polarization settings. If it uses a simple retro-reflection, record how the detector samples the probe and how unwanted reflected light is prevented from reaching the laser or detector.

### 4. Optimize Saturated Absorption Features

Scan the laser across the absorption line while adjusting pump power, probe power, detector gain, and beam overlap. Narrow features should appear on the Doppler-broadened background. If features are weak:

* improve pump-probe overlap;
* check that the pump beam is not blocked on the return path;
* reduce detector saturation;
* adjust pump power;
* slow the scan if the signal is distorted by electronics or thermal lag.

Optimize one variable at a time. First recover broad absorption with the pump blocked. Then unblock the pump and adjust only overlap. Then adjust pump power. Then adjust detector gain. This order helps distinguish an atomic-physics problem from a measurement problem.

### 5. Record and Annotate A Trace

Save a trace with visible Doppler envelope and Doppler-free features. Label the scan direction, detector gain, approximate laser settings, pump condition, and any known transitions. If possible, record a comparison trace with the pump blocked so the saturated absorption features disappear.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-02-signal-buildup.png" alt="Broad absorption trace with narrow saturated absorption peaks appearing when the pump beam is enabled" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Broad absorption trace with narrow saturated absorption peaks appearing when the pump beam is enabled.</figcaption>
</figure>

### 6. Estimate A Frequency Scale

If the trace contains identifiable hyperfine or cross-over features, use known frequency spacings supplied by the instructor to estimate the scan's frequency axis. This does not require a perfect calibration. A rough megahertz-per-volt or megahertz-per-sample scale is enough to help choose modulation depth and lock point in Module 3.

On the reference platform (rubidium-85), the cooling cycling transition F=3 &#8594; F'=4 is the third peak from the left within the rubidium-85 group — a useful anchor for identifying which feature is which before attempting to lock in Module 3.

## Deliverables

* A sketch of the spectroscopy geometry, including pump, probe, detector, and beam blocks.
* A detector-gain and optical-power record.
* A trace with pump blocked and a trace with saturated absorption visible.
* A short note identifying the main alignment adjustment that improved the narrow features.
* A rough frequency calibration or labeled feature spacing if identifiable features are available.
