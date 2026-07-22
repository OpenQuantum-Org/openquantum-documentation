# Lab - Magneto-Optical Trapping

## Objective

Couple locked laser light into the monolithic optomechanical beam-launch rig for the magneto-optical trap and verify that the optical feed is ready for beam-size, polarization, and MOT-loading work.

## Safety Check

* Confirm all free-space input and output beams from the launch rig are blocked or contained.
* Treat every launch output as an active laser beam once input light is coupled.
* Do not adjust internal monolithic components unless the instructor says they are adjustable.
* Confirm coil supplies are off while working on optical coupling unless the procedure requires them.

## Apparatus

* Locked cooling laser and repump source or sideband path, depending on local system
* PM fiber output from Module 4
* Monolithic MOT beam-launch rig
* Fiber input coupler or launch input hardware
* Power meters for input and launch outputs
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

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-06-MONOLITHIC-LAUNCH-FEED</code><span>Locked laser through PM fiber into a monolithic MOT beam launch, splitting into the MOT beam outputs.</span></div>

If the launch rig depends on input polarization, rotate only the approved upstream polarization control and watch the output distribution. A change in input polarization can change splitting ratios, fiber axis coupling, or downstream circular polarization preparation. Record the input setting that gives the intended output balance.

### 4. Check Output Paths

With low power, verify the output beam locations and directions. Confirm that beams pass through the intended chamber region or alignment references. Do not optimize final beam waists or circular polarizations here unless instructed; that is the focus of Module 7.

### 5. Verify Power Budget

Measure the power available in each MOT beam path. Estimate whether the beam powers can reach the saturation-parameter targets used in Module 7. If power is low, identify whether loss occurs before the fiber, in the fiber, at the launch input, or inside the launch rig.

Convert total optical power into approximate per-beam power. The MOT force depends on the intensity in each beam, not only the total laser output. A system can have plenty of total power but still fail if one axis is weak or clipped.

### 6. Integration Checklist

Before leaving the module, record:

* laser current and temperature;
* spectroscopy lock point and lock status;
* fiber coupling efficiency;
* launch input power;
* launch output powers;
* any observed clipping or unstable outputs.

### 7. Predict The First MOT Search

Before changing to Module 7, write down the expected first-search ranges for cooling detuning, repump condition, coil current, and beam power. These ranges should come from the measured power budget and the known spectroscopy lock point, not from blind knob turning.

## Deliverables

* Diagram of the optical feed from laser to PM fiber to monolithic launch.
* Table of powers at fiber output, launch input, and launch outputs.
* Notes on lock status and frequency settings.
* Readiness checklist for Module 7 beam waist, polarization, and MOT search.
* A predicted initial MOT search range for detuning, coil current, and beam power.
