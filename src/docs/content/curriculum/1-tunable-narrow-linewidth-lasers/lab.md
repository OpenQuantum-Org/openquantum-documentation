# Lab - Tunable, Narrow-Linewidth Lasers

## Objective

Set up and characterize the Photodigm TO-8 DBR laser diode module using current and temperature tuning. The goal is to identify safe operating conditions, understand the tuning behavior, and prepare the laser for spectroscopy.

## Safety Check

Before powering the laser:

* Complete local laser safety requirements.
* Verify that beam blocks are installed and that the beam path is below eye level where possible.
* Confirm the current limit and temperature range with the instructor.
* Never view the beam directly or through alignment tools that are not rated for the wavelength and power.
* Keep the laser disabled while changing mounts, cables, or beam-path hardware.
* If the diode is ever removed from its mount, wear an ESD wrist strap — the reference diode (Photodigm TO-8 DBR) is static-sensitive and can be permanently damaged by handling without one.

## Apparatus

* Photodigm TO-8 DBR laser diode module, 780 nm
* Low-noise current controller
* Temperature controller
* Collimator or fiber-coupled output, depending on hardware version
* Optical isolator if available
* Power meter
* Wavemeter, spectrometer, or rubidium spectroscopy reference if available
* Mirrors, irises, beam blocks, and alignment card rated for near-IR use

## Procedure

### 1. Inspect and Document the Setup

Record the laser model, serial number if available, current limit, temperature range, output style, and any instructor-provided operating notes. Sketch the beam path before turning on the laser. Mark every beam block and the expected output direction.

### 2. Turn On at a Conservative Setpoint

Set the current and temperature to the instructor-provided starting values. Enable temperature control first and wait for it to settle. Enable current at a low value, then slowly increase to the starting operating current. Record threshold behavior if the module documentation allows operation near threshold.

### 3. Check Output Power and Beam Quality

Measure output power as a function of current over a safe range. Record whether the beam position or shape changes noticeably. If the module has a collimated free-space output, use irises to check pointing stability. If it has a fiber output, record the fiber type and output polarization notes.

### 4. Map Current Tuning

At a fixed temperature, scan current slowly over the approved range. For each point, record current, output power, and optical frequency or wavelength if a measurement device is available. If the only available reference is a rubidium cell in a later setup, record qualitative observations now and repeat the scan once spectroscopy is assembled.

Look for smooth tuning regions, sudden jumps, power discontinuities, or unstable behavior. Do not chase an unstable point by repeatedly increasing current.

If a wavemeter or spectrometer is available, plot optical frequency against current and note the local slope. If no frequency measurement is available, use output power, beam quality, and later spectroscopy continuity as indirect stability indicators. A stable current scan should not show abrupt beam jumps, sudden power dropouts, or rapid uncontrolled drift after each step.

### 5. Map Temperature Tuning

Choose a safe current and step the temperature across the approved range. Allow the module to settle at each setpoint before recording. Temperature tuning may take minutes, so record timestamps. A useful tuning map includes both the final settled value and notes about drift during settling.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-01-tuning-map.png" alt="Current-temperature grid showing stable tuning regions, mode hops, and a chosen spectroscopy starting point" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Current-temperature grid showing stable tuning regions, mode hops, and a chosen spectroscopy starting point.</figcaption>
</figure>

For each temperature point, record whether the power and wavelength are still changing after the controller reaches its setpoint. This separates controller stability from optical stability. If the laser is later used for locking, long thermal drift will appear as a slowly moving lock point or a servo output that walks toward its rail.

### 6. Choose a Starting Operating Point

Select a current-temperature pair that gives stable output and is near the rubidium D2 wavelength if wavelength information is available. Record why this point was chosen. The next module will use saturated absorption spectroscopy to turn this approximate point into an atomic reference.

### 7. Estimate Tuning Sensitivity

Use the recorded scans to estimate tuning sensitivities:

$$
\frac{\Delta \nu}{\Delta I}
\qquad\text{and}\qquad
\frac{\Delta \nu}{\Delta T}
$$

or the corresponding wavelength changes if frequency is not available. These numbers do not need to be perfect. They help students choose scan amplitudes in spectroscopy and modulation amplitudes in FM locking. If the response is clearly nonlinear, estimate the local slope near the chosen operating point rather than averaging over the whole range.

## Deliverables

* A labeled sketch or photo of the laser setup and beam path.
* A table or plot of output power versus current.
* A current-temperature tuning record with notes about mode hops or drift.
* A selected starting operating point for spectroscopy.
* A short explanation of why current and temperature are not interchangeable tuning knobs.
* An estimated local current-tuning or temperature-tuning sensitivity near the chosen operating point, if measurement hardware permits.
