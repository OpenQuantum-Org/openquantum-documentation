# Lab - FM Spectroscopy and Laser Locking

## Objective

Generate a frequency-modulated absorption signal, demodulate it to produce a zero-crossing error signal, and use that signal to lock the laser to a rubidium spectroscopy feature.

## Safety Check

* Keep all spectroscopy beams blocked and enclosed as in Module 2.
* Do not exceed the approved current modulation amplitude or laser current limits.
* Confirm that the feedback output cannot drive the laser outside safe operating conditions.
* Make changes slowly when the feedback loop is closed.

## Apparatus

* Saturated absorption setup from Module 2
* Laser current modulation input or equivalent actuator
* Function generator or modulation source
* Lock-in amplifier or software demodulation system
* Servo controller or feedback electronics
* Oscilloscope with at least two channels
* Optional frequency counter, wavemeter, or diagnostic photodiode

### Reference Hardware

On the OpenQuantum reference platform, this loop runs on a RedPitaya FPGA via the Linien locking software, and locks a microwave-generated sideband to the F=2 &#8594; F'=3 repump feature rather than the carrier directly (see the "Reference Implementation" section of the module background). Reference operating parameters, as a starting point rather than a fixed prescription: modulation frequency 3 MHz, modulation amplitude 0.6 Vpp, sweep speed 59 Hz, 1st-order filter 18000 Hz, 2nd-order filter 9000 Hz. Starting PID gains: P = 900, I = 30, D = 0 (a Ziegler&#8211;Nichols starting point, per Step 5 below) — tune from there using the loop's own noise-analysis tool.

## Procedure

### 1. Recover Saturated Absorption

Start with the pump-probe spectroscopy signal working and documented. Record a reference trace before adding modulation. This gives a baseline for identifying whether later changes are caused by modulation, demodulation, or feedback.

### 2. Apply A Small Frequency Modulation

Apply a small sinusoidal modulation to the laser actuator. Begin with conservative amplitude. Observe the detector signal on the oscilloscope while scanning the laser. The modulation should be visible but should not wash out the spectroscopy feature or drive the laser across multiple resonances.

Record modulation frequency, amplitude, and coupling point. Note whether the modulation introduces visible amplitude modulation.

If a frequency scale was estimated in Module 2, compare the modulation-induced frequency excursion with the width of the chosen feature. A useful starting point is usually small compared with the separation between neighboring features. If the modulation depth is too large, the demodulated signal can become distorted or contain contributions from multiple resonances.

### 3. Demodulate The Signal

Send the detector signal and reference into the lock-in. Adjust the time constant or low-pass filter so that the demodulated output is smooth but still responds during a scan. Tune the demodulation phase to maximize a clean dispersive shape around the chosen feature.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-03-phase-rotation.png" alt="In-phase and quadrature signals rotating as demodulation phase changes, with the useful error slope highlighted" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>In-phase and quadrature signals rotating as demodulation phase changes, with the useful error slope highlighted.</figcaption>
</figure>

Record both in-phase and quadrature outputs if possible. A strong quadrature component can indicate phase error, residual amplitude modulation, or a delay in the detection chain. The selected phase should produce a steep zero crossing and minimal offset drift near the desired lock point.

### 4. Choose The Lock Point

Identify a zero crossing with a steep, clean slope and enough capture range. Adjust offset if needed so the desired crossing is at zero volts. Record the unlocked error signal and the corresponding absorption trace.

### 5. Close The Loop

Start with low servo gain. Close the feedback loop and watch the error signal. If the lock runs away immediately, open the loop and reverse the sign or reduce gain as instructed. Increase gain gradually until the error signal is held near zero without oscillation.

Watch the actuator monitor if one is available. A locked error signal is not sufficient if the actuator is quietly drifting toward its voltage or current limit. A healthy lock should keep the error near zero while leaving correction range for future disturbances.

### 6. Stress Test The Lock

Gently disturb the system within safe limits: tap the table lightly away from optics, change scan offset slightly, or introduce a small controlled frequency perturbation. Observe whether the lock recovers. Record the failure mode when gain is too low, gain is too high, or the laser begins too far from the lock point.

### 7. Measure Short-Term Lock Quality

With the lock closed, record the error signal for a fixed time interval. Estimate peak-to-peak noise and root-mean-square noise if the instrument supports it. If the spectroscopy trace can be scanned before and after the lock, compare how far the laser drifts over the same time with the loop open and closed. This measurement does not need to be a full noise spectrum; it should show that feedback improves frequency stability on the time scale needed for the next modules.

## Deliverables

* Reference saturated absorption trace before modulation.
* Error signal trace with modulation settings and demodulation phase.
* Locked error signal or frequency record.
* Notes on feedback sign, gain range, and failure modes.
* A short explanation of why the selected zero crossing was chosen.
* A short record of lock stability or drift reduction with the loop closed.
