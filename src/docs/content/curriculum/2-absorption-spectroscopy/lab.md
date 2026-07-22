# Lab - Absorption Spectroscopy

## Objective

Build and observe rubidium saturated absorption spectroscopy. Students should see the broad Doppler absorption envelope and the narrow Doppler-free saturated absorption features that will become the reference for laser locking.

## Safety Check

* Confirm all beams are blocked after the vapor cell and after retro-reflection.
* Treat the return beam as a full laser beam, not as harmless reflected light.
* Keep the vapor cell secure and avoid stress on glass components.
* Start with low optical power and low detector gain to avoid saturating the photodetector or scope input.

## Apparatus

* Tunable ECL from Module 1
* Rubidium vapor cell and mount
* Mirrors, irises, beam splitter or pickoff optics
* Retro-reflection mirror for double-pass geometry
* Half-wave plate and polarizing optics if used for pump-probe power control
* Switchable-gain photodetector
* Oscilloscope or data-acquisition device
* Function generator or laser scan control, depending on hardware

### Reference Hardware

The OpenQuantum reference platform uses this light path: **half-wave plate &#8594; polarizing beam splitter &#8594; quarter-wave plate &#8594; rubidium vapor cell &#8594; counter-propagating mirror &#8594; quarter-wave plate &#8594; photodetector**. The half-wave plate before the beam splitter sets the pump/probe power split — rotate for maximum power on the main beam path, then back off a few degrees until roughly 1 mW reaches the spectroscopy arm. Start the photodetector gain at its minimum setting; a railed (saturated) signal near the top of its range is a common early failure mode, not an alignment problem.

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

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-02-DOUBLE-PASS-ALIGNMENT</code><span>Forward and retro-reflected beams through a vapor cell, showing good and bad overlap over the cell length.</span></div>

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

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-02-SIGNAL-BUILDUP</code><span>Broad absorption trace with narrow saturated absorption peaks appearing when the pump beam is enabled.</span></div>

### 6. Estimate A Frequency Scale

If the trace contains identifiable hyperfine or cross-over features, use known frequency spacings supplied by the instructor to estimate the scan's frequency axis. This does not require a perfect calibration. A rough megahertz-per-volt or megahertz-per-sample scale is enough to help choose modulation depth and lock point in Module 3.

On the reference platform (rubidium-85), the cooling cycling transition F=3 &#8594; F'=4 is the third peak from the left within the rubidium-85 group — a useful anchor for identifying which feature is which before attempting to lock in Module 3.

## Deliverables

* A sketch of the spectroscopy geometry, including pump, probe, detector, and beam blocks.
* A detector-gain and optical-power record.
* A trace with pump blocked and a trace with saturated absorption visible.
* A short note identifying the main alignment adjustment that improved the narrow features.
* A rough frequency calibration or labeled feature spacing if identifiable features are available.
