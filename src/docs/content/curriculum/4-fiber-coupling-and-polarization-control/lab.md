# Lab - Fiber Coupling and Polarization Control

## Objective

Couple the locked laser into a polarization-maintaining fiber, align the input polarization to the fiber slow axis, and document transmission and polarization quality.

## Safety Check

* Keep fiber outputs capped or blocked until their direction is known.
* Treat a fiber output as a laser beam; it can emerge at unexpected height or angle.
* Use low power for initial coupling and increase only after the beam path is controlled.
* Do not touch exposed fiber faces or optics with bare fingers.

## Apparatus

* Locked laser output from Module 3
* Half-wave plate and polarizing beam splitter
* Steering mirrors
* Fiber coupling lens or objective
* PM fiber patch cable and mount
* Power meter for input and output power
* Linear polarizer or analyzer for extinction measurement
* Optional camera or beam profiler

### Reference Hardware and Targets

The OpenQuantum reference platform's fiber coupler uses a two-lens pair (CM230 near the diode, CM240 near the fiber port — see the "Reference Optics" section of the module background for why two different focal lengths are used) feeding a 1&#215;3 fiber splitter. Reference coupling-efficiency targets: **~53.2% expected, &#8805;40% minimum acceptable**. Downstream, each of the three MOT beam arms needs **&#8805;3 mW after splitter losses** for a working MOT — use these as sanity checks on whether a given coupling result is workable, not just "better than before." The PM fiber connector's key must align to the polarization of the light entering it (vertical, in the reference build, matching the spectroscopy path) — a correct-looking mechanical connection with the key rotated 90&#176; off will still couple power while failing to maintain polarization.

## Procedure

### 1. Prepare Input Polarization

Use a half-wave plate and PBS to set power and define a clean linear polarization. Measure the power before the fiber coupler. If the PM fiber axis is marked, set the input polarization approximately parallel to the slow-axis mark. If it is not marked, begin with a reasonable linear polarization and plan to optimize after coupling.

Measure power in both PBS ports while rotating the half-wave plate. This verifies that the waveplate and PBS are behaving as expected and gives a controlled way to set input power. Record the waveplate angle used for the initial fiber launch.

### 2. Establish A Clean Beam Into The Coupler

Use two steering mirrors to place the beam through the coupling lens. The beam should be centered on the lens and approximately normal to the fiber face. Avoid clipping. Use irises before the coupler if available so you can distinguish upstream pointing errors from coupler adjustments.

If a mode-matching lens is adjustable, record its position before changing it. Large lens moves change waist size and waist location, while mirror moves change beam position and angle. Separating these effects makes the optimization reproducible.

### 3. Find First Light

Set the detector or power meter at the fiber output. Start with low power. Adjust coarse position until any transmitted light appears. Once first light is found, optimize gently. Large random knob turns often lose the signal; small paired adjustments are more effective.

### 4. Optimize Coupling

Optimize by **walking the beam** between the two steering mirrors — see the module background for why adjusting one knob at a time stalls short of the peak. The procedure:

1. Peak the coupled power using the second mirror alone, and note the value.
2. Turn one axis of the first mirror slightly. The power drops.
3. Recover the peak using the same axis of the second mirror.
4. If the new peak is higher than the old one, keep walking that way; if lower, reverse direction.
5. When that axis stops improving, switch to the other axis, and shrink the step size as you converge.

Check periodically that the beam is still centred on the coupling lens and not clipping. If the power plateaus well below target, stop walking and revisit collimation and waist position rather than turning the same knobs harder.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-04-hill-climb-coupling.png" alt="Coupled power as a two-dimensional peak, with mirror and coupler adjustments climbing toward maximum transmission" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Coupled power as a two-dimensional peak, with mirror and coupler adjustments climbing toward maximum transmission.</figcaption>
</figure>

### 5. Align To The PM Fiber Axis

Place a linear analyzer after the fiber. Rotate the input half-wave plate and observe the output polarization extinction. The goal is high extinction when analyzing along orthogonal axes, indicating that most light is launched into one PM axis. Record the waveplate angle that gives best extinction and whether that axis is believed to be the slow axis.

To measure extinction, rotate the analyzer after the fiber to find maximum and minimum transmitted powers. Keep the input power fixed during this measurement. If the minimum is near the detector noise floor, report the measurement as a lower bound on extinction ratio rather than an exact value.

### 6. Record Transmission And Stability

Measure input power before the coupler and output power after the fiber. Calculate coupling efficiency. Watch the output power for a few minutes and note drift. Gently move the fiber in a controlled way if instructed and observe whether polarization or power changes.

If output power is high but extinction is poor, do not simply maximize coupling further. Revisit input polarization and PM-axis alignment. If extinction is high but coupled power is low, the polarization is likely acceptable and the spatial mode matching should be improved.

## Deliverables

* Fiber-coupling sketch with steering mirrors, waveplate, PBS, coupler, and PM fiber.
* Input power, output power, and coupling efficiency.
* Best waveplate angle for PM-axis launch.
* Polarization extinction measurement after the fiber.
* Notes on the adjustments that most improved coupling.
* A distinction between the settings that optimized coupled power and the settings that optimized polarization extinction.
