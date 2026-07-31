# Lab - Trapped Atom Experiments

## Objective

Measure the temperature of the trapped atom cloud by shuttering the beams, imaging the cloud with a camera, and extracting expansion or escape behavior from the images.

## Safety Check

* Keep laser and coil interlocks active during automated timing sequences.
* Confirm that shutters fail safe and do not leave beams unexpectedly open.
* Do not change camera exposure or gain without recording it.
* Verify coil turn-off limits and inductive-load protection before fast switching.

## Apparatus

* Working MOT from Module 7
* Camera or imaging system
* Beam shutters or AOM controls for cooling and repump light
* Coil current control or trigger input if used
* Timing controller, function generator, or software trigger system
* Analysis software for background subtraction and Gaussian fitting

## Procedure

### 1. Acquire Reference Images

Record a MOT image at normal operating settings. Then record a background image with no atoms but the same camera exposure and as much of the same scattered-light condition as possible. Record camera gain, exposure, frame rate, lens settings, and region of interest.

### 2. Build A Timing Sequence

Create a sequence that loads the MOT, shutters the trapping beams or otherwise releases atoms, waits a controlled time, and captures an image. Record the timing diagram. Include shutter delays, camera trigger delay, exposure duration, and whether coils remain on or off during release.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-08-timing-sequence.png" alt="Load, shutter, release time, image pulse or exposure, and camera readout shown on synchronized timing traces" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Load, shutter, release time, image pulse or exposure, and camera readout shown on synchronized timing traces.</figcaption>
</figure>

If the system uses mechanical shutters, measure or use a known shutter delay. If it uses AOMs, record RF turn-off timing. If coils are switched, record whether eddy currents or driver decay times are relevant. The sequence should specify both commanded times and best estimates of physical times at the atoms.

### 3. Take A Release Series

Acquire images for several release times. Include repeated shots at the same delay if time allows. Avoid changing detuning, beam power, camera gain, or vapor conditions during the series unless the change is intentional and documented.

### 4. Analyze Cloud Size Or Escape

Subtract the background from each image. Fit the cloud with a two-dimensional Gaussian or take one-dimensional slices if that is the local analysis workflow. Extract width, center position, and integrated signal. If measuring escape behavior, define the region of interest and track how signal leaves that region after release.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-08-fit-workflow.png" alt="Raw image to background subtraction to Gaussian fit to sigma squared versus release time squared" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Raw image to background subtraction to Gaussian fit to sigma squared versus release time squared.</figcaption>
</figure>

Convert fitted widths from pixels to meters using the imaging magnification or calibration target. If magnification is unknown, report the measurement in camera units and state that the temperature cannot yet be absolute. Avoid saturated images because saturation clips the peak and biases the fitted width.

### 5. Estimate Temperature

For time-of-flight expansion, plot $$\sigma^2$$ versus $$t^2$$ and use the slope to estimate temperature. For escape-velocity analysis, compare the measured decay or escape threshold to the model provided by the instructor. In both cases, report assumptions clearly.

For a ballistic Gaussian cloud,

$$
T = \frac{m}{k_B}\frac{d\sigma^2}{dt^2}.
$$

Use the atom mass for the isotope being trapped. If fitting both horizontal and vertical widths, calculate temperatures for both axes or explain why one axis is more reliable. Disagreement between axes can indicate anisotropic temperature, imaging calibration errors, residual forces during release, or fit artifacts.

### 6. Check Systematics

Repeat at least one timing point. Consider dominant errors:

* camera saturation;
* changing background light;
* finite shutter closing time;
* magnetic fields remaining on during release;
* cloud not being Gaussian;
* fit region chosen too tightly;
* MOT moving during release;
* calibration error in pixel size.

### 7. Report The Result

Report the final temperature with units and at least one uncertainty estimate. A useful report includes the fitted slope, calibration used to convert pixels to length, release times, and the images or filenames used. If the result is not physically plausible, do not hide it; identify the most likely systematic error and what measurement would resolve it.

## Deliverables

* Timing diagram for the measurement sequence.
* Reference MOT image and background image.
* Release image series or escape measurement series.
* Fit results and temperature estimate.
* Short systematic-error discussion naming the largest likely uncertainty.
* Pixel-to-length calibration or an explicit note that the result is relative rather than absolute.
