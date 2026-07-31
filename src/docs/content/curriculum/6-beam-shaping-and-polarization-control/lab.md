# Lab - Beam-Shaping and Polarization Control

## Objective

Couple locked laser light into the monolithic optomechanical beam-launch rig, then shape and characterize the six MOT beams: waists, powers, balance, and circular polarization. Verify the anti-Helmholtz coil configuration. The endpoint is a system optically ready to trap — the trapping itself happens in Module 7.

## Safety Check

* Confirm all free-space input and output beams from the launch rig are blocked or contained.
* Treat every launch output as an active laser beam once input light is coupled.
* Do not adjust internal monolithic components unless the instructor says they are adjustable.
* Use low power for beam profiling and polarization checks when possible.
* Do not look through the chamber along a beam axis.
* Confirm coil current limits and cooling requirements before energizing the anti-Helmholtz coils.

## Apparatus

* Locked cooling laser and repump source or sideband path, depending on local system
* PM fiber output from Module 4
* Monolithic MOT beam-launch rig
* Fiber input coupler or launch input hardware
* Power meters for input and launch outputs
* Power meter and beam profiler or camera-based beam-size tool
* Quarter-wave plates or built-in polarization controls
* Polarization analyzer optics
* Anti-Helmholtz coils and current supply
* Beam cards, irises, and camera viewer rated for the wavelength
* Vacuum chamber and anti-Helmholtz coil assembly

## Procedure

### 1. Confirm Laser Frequency State

Verify that the cooling light is locked to the intended spectroscopy feature or offset. Record lock status, error-signal behavior, and any frequency offsets or sidebands being used. Confirm repump availability according to the local hardware.

Record detuning convention clearly. For example, specify whether a positive voltage or frequency offset moves the cooling light closer to or farther below resonance. Ambiguous detuning signs make later MOT optimization difficult to reproduce.

### 2. Confirm Fiber Output

Measure optical power after the PM fiber. Check polarization state if the launch rig requires a defined input polarization. Record fiber output power and compare it with the power budget needed for the MOT beams.

If an optical isolator is present in the chain before the fiber, verify it: rotate it for maximum forward transmission (some clipping loss at the aperture is expected), then check backward rejection by reversing it and measuring transmitted power in both directions. Isolation in dB is

$$
\text{Isolation (dB)} = 10\log_{10}\left(\frac{P_\text{forward}}{P_\text{backward}}\right)
$$

A reference dual-stage isolator should achieve roughly 60 dB. Inserting or adjusting the isolator can shift upstream alignment slightly — re-check the spectroscopy retro-reflection if needed.

### 3. Couple Into The Beam-Launch Rig

Connect or align the PM fiber output to the monolithic launch input. Use the prescribed alignment controls only. Optimize coupled power into the launch rig without changing the upstream laser lock. If the rig has multiple outputs, measure each output power and note imbalance.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-06-monolithic-launch-feed.png" alt="Locked laser through PM fiber into a monolithic MOT beam launch, splitting into the MOT beam outputs" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Locked laser through PM fiber into a monolithic MOT beam launch, splitting into the MOT beam outputs.</figcaption>
</figure>

If the launch rig depends on input polarization, rotate only the approved upstream polarization control and watch the output distribution. A change in input polarization can change splitting ratios, fiber axis coupling, or downstream circular polarization preparation. Record the input setting that gives the intended output balance.

### 4. Check Output Paths

With low power, verify the output beam locations and directions. Confirm that beams pass through the intended chamber region or alignment references.

### 5. Measure Beam Powers

Measure the power in each MOT beam path at the appropriate diagnostic location. Account for losses between the measurement point and chamber if known. Record total cooling and repump powers separately.

Convert total optical power into approximate per-beam power. The MOT force depends on the intensity in each beam, not only the total laser output. A system can have plenty of total power but still fail if one axis is weak or clipped. If power is low, identify whether loss occurs before the fiber, in the fiber, at the launch input, or inside the launch rig.

### 6. Estimate Beam Waists

Measure beam diameter near the trap region using the approved method. If direct measurement at the trap center is not possible, measure at accessible planes and propagate the estimate. Calculate intensity and saturation parameter for each beam.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-07-beam-waist-measurement.png" alt="Camera or knife-edge beam measurement producing a Gaussian fit and waist estimate near the trap region" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Camera or knife-edge beam measurement producing a Gaussian fit and waist estimate near the trap region.</figcaption>
</figure>

Record the definition used by the measurement tool. A camera fit may report Gaussian sigma, 1/e^2 radius, or full width at half maximum. Convert consistently before calculating intensity. If using a camera, subtract background and avoid saturated pixels.

### 7. Balance The MOT Beams

Adjust launch input, split ratios, or allowed controls so the counter-propagating beam pairs are reasonably balanced. Perfect equality is not required, but severe imbalance pushes the atom cloud, reduces capture, or creates confusing fluorescence.

### 8. Circularize The Beams

Set circular polarization for each beam according to the launch-rig procedure. Use an analyzer method where available. Record the waveplate or control settings. Remember that handedness is defined along each beam's propagation direction.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-07-polarization-checkout.png" alt="Analyzer measurement distinguishing linear, elliptical, and circular polarization after the final optics" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Analyzer measurement distinguishing linear, elliptical, and circular polarization after the final optics.</figcaption>
</figure>

If the beam is retro-reflected, account for the effect of reflection and any double pass through a waveplate. The polarization state at the atoms may differ from the state measured before the retro mirror if the geometry is not treated carefully.

### 9. Verify Coil Configuration

Energize the anti-Helmholtz coils within approved limits. Confirm current direction and field polarity using the local convention. Record coil current, polarity convention, and cooling-beam handedness together — these values cannot be interpreted independently, since it is their *combination* that determines whether the force points inward or outward.

Reference target: a gradient of 10&#8211;15 G/cm, from roughly 1 A through the reference coil geometry (100 turns of 22 AWG wire per coil, wired in series, resistance-matched to within 200 m&#937; — see the module background). Verify the anti-Helmholtz condition before moving on: a compass held near the cell center should show field lines converging toward the coil planes from both sides. Uniform, parallel field lines mean the coils are effectively wired Helmholtz and will not trap regardless of any other setting.

### 10. Readiness Checklist

Before leaving the module, record:

* laser current and temperature;
* spectroscopy lock point and lock status;
* fiber coupling efficiency;
* launch input power and launch output powers;
* per-beam waist and saturation parameter;
* polarization handedness per beam and coil polarity convention;
* any observed clipping or unstable outputs.

Then write down the expected first-search ranges for cooling detuning, repump condition, coil current, and beam power. These ranges should come from the measured power budget and the known spectroscopy lock point, not from blind knob turning. Module 7 begins from these predictions.

## Deliverables

* Diagram of the optical feed from laser to PM fiber to monolithic launch.
* Table of powers at fiber output, launch input, and launch outputs.
* Beam power and waist table with estimated saturation parameters.
* Beam waist definition and intensity calculation used for the saturation-parameter estimate.
* Polarization and coil-polarity record.
* Notes on lock status and frequency settings.
* A predicted initial MOT search range for detuning, coil current, and beam power.
