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

Reference target: a gradient of 10&#8211;15 G/cm, from roughly 1 A through the reference coil geometry (100 turns of 22 AWG wire per coil, wired in series, resistance-matched to within 200 m&#937; — see pre-lab). If current is flowing but no trap forms, a compass check at the cell center is a fast diagnostic: converging field lines confirm anti-Helmholtz; uniform parallel lines mean the coils are effectively wired Helmholtz and will not trap regardless of any other setting.

### 6. Search For The MOT

With cooling and repump light present, scan detuning, coil current, and beam power around the expected settings. A MOT should appear as a localized bright cloud near the field zero, not just diffuse glow along the beams. Optimize gently:

* adjust cooling detuning;
* adjust repump power;
* tune coil current;
* rebalance beam powers;
* check polarization signs;
* verify vapor pressure or dispenser state.

A systematic search changes one parameter at a time. Suggested order: recover laser lock, confirm repump, set coil current near expected gradient, scan cooling detuning, check camera exposure, then adjust power balance and polarization. If many knobs are changed at once, a successful MOT may be hard to reproduce.

**Reference detuning target:** on the rubidium-85 platform, the cooling light should be red-detuned by 10&#8211;14 MHz from the F=3 &#8594; F'=4 cycling transition — this range produces the velocity-dependent damping force; at zero or blue detuning the force reverses and heats atoms instead.

**Reference dispenser activation procedure:** with fluorescence not yet visible, set the dispenser to 4 A, wait 30 seconds, and watch for a diffuse glow from the cell. If none appears, increase by 0.5 A and wait again, up to a 7 A maximum. Monitor ion-pump pressure at every step — **abort (turn off the dispenser) immediately if pressure rises above 10⁻⁷ Torr**, and wait for pressure to recover before retrying at a lower current.

### 7. Record Operating Parameters

Once a MOT is visible, record the settings immediately. Then intentionally change one parameter at a time to learn sensitivity. For example, reduce repump, reverse coil polarity if safe, detune the cooling light, or spoil a polarization setting. Return to the working settings after each test.

## Deliverables

* Beam power and waist table with estimated saturation parameters.
* Polarization and coil-polarity record.
* First-MOT image or camera frame.
* Operating settings that produce trapping.
* Two deliberate failure cases and the observed symptoms.
* Beam waist definition and intensity calculation used for the saturation-parameter estimate.

## Troubleshooting Reference

A MOT requires five conditions to hold simultaneously: correct laser frequency, adequate intensity, correct polarization, correct magnetic field, and adequate vacuum with rubidium vapor present. If any one fails, there is no MOT — and because the symptoms can look similar (dim or absent fluorescence, glow with no localized cloud), it helps to work through them in a fixed order rather than guessing. The order below goes from the most common failure point to the least.

**A. Laser frequency.** Is the laser on? Is repump on — without it, there is no usable error signal for locking (see Module 3's sideband-lock discussion) and searching for a MOT is pointless. Does the spectroscopy signal show troughs? A flat signal near 0 V usually means the beam isn't reaching the photodetector; a railed signal near full scale usually means too much power is reaching it. Once locked, verify the carrier sits on the correct transition: the sideband should be locked to F=2 &#8594; F'=3, and the carrier should then be offset by roughly the VCO frequency, landing on F=3 &#8594; F'=4. Common failure modes: a **mode hop** (spectrum disappears suddenly — fix with a small temperature adjustment), a **lock to the wrong feature** such as a cross-over resonance (stable lock, but no MOT ever appears — re-identify peaks and relock), or **oscillating/frequently unlocking** behavior (PID gains too high — reduce P first).

**B. Intensity and alignment.** Each arm needs enough power to comfortably exceed $$I_\text{sat}$$ (reference: &#8805;3 mW per arm, ~1 cm beam). Only correctly circularly polarized light contributes to the cooling force, so a beam that measures adequate power but has poor circularity is still underpowered in practice. Common failure modes: HWP set wrong before the spectroscopy splitter (too much power diverted away from the main path), low fiber-coupling efficiency (revisit Module 4's alignment — key misalignment, collimator position, or a misplaced asphere are the usual suspects), or one arm significantly weaker than the others (dirty fiber end-face or bad splitter connection).

**C. Polarization.** Verify the PM fiber key is aligned vertically at each fiber port, and that each optic in a rotating mount is actually a QWP, not a HWP — parts get mixed up during assembly and a HWP cannot produce circular polarization at any rotation angle. For the beam along the anti-Helmholtz axis, the output should be LHCP; all other beams should be RHCP.

**D. Magnetic field.** Confirm current is flowing (target ~1 A) and the coils are wired anti-Helmholtz, not Helmholtz (see the compass check above). If a MOT is present, the trap should visibly compress as coil current increases — if it doesn't respond to current at all, suspect a disconnected or shorted coil.

**E. Vacuum and rubidium.** Confirm fluorescence (a diffuse glow, not yet a trap) is visible before searching for a MOT — if there's no fluorescence, there's nothing to trap regardless of how correct the other four conditions are. If pressure won't recover below 10⁻⁸ Torr after the dispenser is turned off, suspect a vacuum leak rather than a dispenser problem.
