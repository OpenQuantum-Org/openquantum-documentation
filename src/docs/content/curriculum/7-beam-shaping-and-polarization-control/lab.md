# Lab - Beam-Shaping and Polarization Control

## Objective

Verify MOT beam waists, set beam powers and circular polarizations, match polarization handedness to the anti-Helmholtz field polarity, and achieve a visible magneto-optical trap.

## Safety Check

* Confirm all MOT beams and retro-reflections are blocked outside the intended paths.
* Use low power for beam profiling and polarization checks when possible.
* Do not look through the chamber along a beam axis.
* Confirm coil current limits and cooling requirements before energizing the anti-Helmholtz coils.

## Apparatus

* Monolithic MOT beam-launch rig from Module 6
* Power meter and beam profiler or camera-based beam-size tool
* Quarter-wave plates or built-in polarization controls
* Polarization analyzer optics
* Anti-Helmholtz coils and current supply
* Camera or fluorescence viewing system
* Shutters or beam controls for cooling and repump light

## Procedure

### 1. Measure Beam Powers

Measure the power in each MOT beam path at the appropriate diagnostic location. Account for losses between the measurement point and chamber if known. Record total cooling and repump powers separately.

### 2. Estimate Beam Waists

Measure beam diameter near the trap region using the approved method. If direct measurement at the trap center is not possible, measure at accessible planes and propagate the estimate. Calculate intensity and saturation parameter for each beam.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-07-BEAM-WAIST-MEASUREMENT</code><span>Camera or knife-edge beam measurement producing a Gaussian fit and waist estimate near the trap region.</span></div>

Record the definition used by the measurement tool. A camera fit may report Gaussian sigma, 1/e^2 radius, or full width at half maximum. Convert consistently before calculating intensity. If using a camera, subtract background and avoid saturated pixels.

### 3. Balance The MOT Beams

Adjust launch input, split ratios, or allowed controls so the counter-propagating beam pairs are reasonably balanced. Perfect equality is not required, but severe imbalance pushes the atom cloud, reduces capture, or creates confusing fluorescence.

### 4. Circularize The Beams

Set circular polarization for each beam according to the launch-rig procedure. Use an analyzer method where available. Record the waveplate or control settings. Remember that handedness is defined along each beam's propagation direction.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-07-POLARIZATION-CHECKOUT</code><span>Analyzer measurement distinguishing linear, elliptical, and circular polarization after the final optics.</span></div>

If the beam is retro-reflected, account for the effect of reflection and any double pass through a waveplate. The polarization state at the atoms may differ from the state measured before the retro mirror if the geometry is not treated carefully.

### 5. Match Coil Polarity

Energize the anti-Helmholtz coils within approved limits. Confirm current direction and field polarity using the local convention. If the MOT does not appear, one diagnostic is to reverse coil polarity or correct beam handedness according to instructor procedure. Record which combination produces trapping.

Measure or calculate the approximate magnetic-field gradient if the apparatus provides a calibration. Record coil current, polarity convention, and cooling-beam handedness together. These values cannot be interpreted independently.

### 6. Search For The MOT

With cooling and repump light present, scan detuning, coil current, and beam power around the expected settings. A MOT should appear as a localized bright cloud near the field zero, not just diffuse glow along the beams. Optimize gently:

* adjust cooling detuning;
* adjust repump power;
* tune coil current;
* rebalance beam powers;
* check polarization signs;
* verify vapor pressure or dispenser state.

A systematic search changes one parameter at a time. Suggested order: recover laser lock, confirm repump, set coil current near expected gradient, scan cooling detuning, check camera exposure, then adjust power balance and polarization. If many knobs are changed at once, a successful MOT may be hard to reproduce.

### 7. Record Operating Parameters

Once a MOT is visible, record the settings immediately. Then intentionally change one parameter at a time to learn sensitivity. For example, reduce repump, reverse coil polarity if safe, detune the cooling light, or spoil a polarization setting. Return to the working settings after each test.

## Deliverables

* Beam power and waist table with estimated saturation parameters.
* Polarization and coil-polarity record.
* First-MOT image or camera frame.
* Operating settings that produce trapping.
* Two deliberate failure cases and the observed symptoms.
* Beam waist definition and intensity calculation used for the saturation-parameter estimate.
