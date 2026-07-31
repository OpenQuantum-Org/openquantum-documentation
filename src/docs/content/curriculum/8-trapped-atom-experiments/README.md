# 8 - Trapped Atom Experiments

The final module turns the MOT into a measurement platform. Students use a camera to measure how the atom cloud changes when the trapping beams are shuttered. The main experiment estimates temperature from expansion or escape behavior after release. This module should leave students with a concrete analysis workflow: acquire images with controlled timing, fit them honestly, and quantify the uncertainty in the result.

## Learning Goals

By the end of this section, students should be able to:

* Explain why cloud expansion after release carries temperature information.
* Acquire camera images with repeatable timing relative to shutters and coils.
* Extract cloud size, position, and intensity from images.
* Linearize the expansion model and extract temperature from the slope of $$\sigma^2$$ versus $$t^2$$.
* Propagate uncertainty from the fitted slope, the magnification calibration, and the timing offset into a stated uncertainty on temperature.
* Identify common systematics — saturation, background offsets, exposure blur, residual field, clipped wings — and predict which direction each biases the result.
* Use residuals and the fitted intercept to judge whether a fit should be trusted.

## From Trap To Measurement

Once atoms are trapped, the experiment becomes a measurement platform. The MOT is not only an endpoint. It is a source of cold atoms that can be imaged, released, transferred, and cooled further.

This module focuses on temperature measurement. Temperature in a cold atom cloud is related to the spread of atomic velocities. If the trapping beams are shuttered, atoms move ballistically. Hotter clouds expand or escape faster than colder clouds.

## Imaging The Cloud

A camera records fluorescence or absorption from the atom cloud. The raw image includes background light, camera offsets, possible hot pixels, scattered light, and finite exposure timing. Useful analysis starts by subtracting a background image and fitting the remaining cloud.

The cloud is often approximated by a Gaussian density distribution. The fitted width gives a measure of cloud size. Repeating the measurement after different release times gives expansion information.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-08-gaussian-fit.png" alt="Raw camera image, background subtraction, one-dimensional slice, Gaussian fit, and extracted cloud width" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Raw camera image, background subtraction, one-dimensional slice, Gaussian fit, and extracted cloud width.</figcaption>
</figure>

A two-dimensional Gaussian fit often has the form

$$
I(x,y)=I_\text{bg}+A\exp\left[-\frac{(x-x_0)^2}{2\sigma_x^2}-\frac{(y-y_0)^2}{2\sigma_y^2}\right].
$$

The fitted center $$(x_0,y_0)$$ tracks cloud position. The widths $$\sigma_x$$ and $$\sigma_y$$ track cloud size. The amplitude and integrated signal are related to fluorescence or optical depth, depending on imaging method. Pixel size and magnification are needed to convert camera pixels into physical length.

## Time-of-Flight and Escape Velocity

In a time-of-flight measurement, the trap is turned off for a controlled duration before imaging. The cloud expands according to its velocity distribution. A common model is

$$
\sigma^2(t) = \sigma_0^2 + \frac{k_B T}{m}t^2
$$

where $$\sigma(t)$$ is cloud width after expansion time $$t$$, $$\sigma_0$$ is initial size, $$T$$ is temperature, and $$m$$ is atomic mass.

In this course, the experiment may also be framed as measuring escape behavior after shuttering the beams and observing how quickly atoms leave the imaging region. Either way, timing matters. The camera exposure, shutter delay, coil turn-off, and trigger sequence must be recorded.

### Extracting a Temperature

The expansion model is quadratic in $$t$$, which is awkward to fit directly and easy to fit badly. The standard move is to linearize it: plot $$\sigma^2$$ against $$t^2$$ rather than $$\sigma$$ against $$t$$. The model becomes a straight line,

$$
\sigma^2 = \sigma_0^2 + \left(\frac{k_B T}{m}\right)t^2
$$

with intercept $$\sigma_0^2$$ (the initial cloud size) and slope $$k_BT/m$$. Temperature comes from the slope alone:

$$
T = \frac{m}{k_B}\times\text{slope}
$$

This form is worth using for three reasons. A straight line is trivially checkable by eye, so a bad dataset announces itself. The initial size — which is a nuisance parameter here, not the quantity of interest — separates cleanly into the intercept instead of correlating with the temperature. And the residuals become interpretable: systematic curvature in a plot that *should* be linear is direct evidence of a systematic error, most often a timing offset.

Use a weighted fit if the widths have unequal uncertainties, which they generally do — clouds at long expansion times are larger, dimmer, and fit more poorly than clouds at short times. Weighting each point by $$1/\delta\sigma^2$$ prevents the noisiest points from dominating the slope.

### Propagating the Uncertainty

Because temperature is proportional to a single fitted slope, the fractional uncertainties simply carry through:

$$
\frac{\delta T}{T} = \frac{\delta(\text{slope})}{\text{slope}}
$$

Two other quantities feed in, and both are easy to forget. Cloud widths are measured in pixels, so temperature depends on the *square* of the magnification calibration:

$$
\frac{\delta T}{T} \supset 2\,\frac{\delta M}{M}
$$

A 5% error in magnification is a 10% error in temperature. Calibrate against a known object at the cloud plane — not at the camera, and not from a lens specification.

Timing enters the same way. If the true free-expansion time differs from the programmed delay by a fixed offset $$t_\text{off}$$, every point shifts along the $$t^2$$ axis, and the fitted slope is biased. The bias is worst when $$t_\text{off}$$ is a significant fraction of the shortest expansion time in the dataset — which argues for measuring over as long a lever arm as the signal allows, rather than clustering points at short times.

Quote a temperature with an uncertainty and the number of points it came from. A single-point "temperature" derived from one expansion image is not a measurement; it is one equation with two unknowns ($$\sigma_0$$ and $$T$$) and no way to check either.

### Systematic Errors, and Which Direction They Push

Random noise averages down with more shots. Systematics do not, and each of these biases the answer in a predictable direction:

| Effect | Mechanism | Bias on $$T$$ |
| --- | --- | --- |
| Unmeasured timing offset | true $$t$$ differs from programmed delay | either sign, depending on offset sign |
| Finite camera exposure | cloud expands *during* the exposure, blurring the image | too high |
| Saturated pixels | peak is clipped, so the Gaussian fit widens to compensate | too high |
| Background not subtracted | offset pedestal broadens the fitted wings | too high |
| Stray light / scattered beam | adds a broad component under the cloud | too high |
| Residual magnetic field | cloud is still weakly confined, so it expands more slowly | too low |
| Atoms leaving the field of view | truncated wings narrow the fitted width | too low |

The pattern is worth internalizing: most imaging pathologies make the cloud look *bigger* than it is and therefore report a temperature that is too high. If your measured temperature is far below the Doppler limit from Module 7, be pleased but suspicious — check for residual field and for atoms escaping the frame before claiming sub-Doppler cooling.

### Judging the Fit

Do not accept a fitted number without looking at the fit.

* **Plot the residuals**, not just the fitted curve. Structure in the residuals — a systematic arc, or one side high and the other low — means the model is wrong or a systematic is present. Scatter with no structure is what you want.
* **Check the intercept.** The fitted $$\sigma_0^2$$ should be positive and comparable to the cloud size actually observed at the shortest expansion time. A negative intercept is a clear sign of a timing offset.
* **Compare against expectation.** A MOT temperature far above the Doppler limit suggests heating or a bad fit; far below it suggests residual confinement or clipping.
* **Repeat the whole measurement.** Two independent datasets that disagree by more than their quoted uncertainties mean the uncertainty is underestimated — which is itself a result worth recording.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-08-time-of-flight.png" alt="Cold and hot atom clouds released from a trap, with different expansion rates and escape behavior" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Cold and hot atom clouds released from a trap, with different expansion rates and escape behavior.</figcaption>
</figure>

The time variable should represent the actual free-expansion time, not merely the delay programmed into a computer. Mechanical shutters, AOMs, camera triggers, and coil drivers can all introduce delays. If the release timing is uncertain by a significant fraction of the expansion time, the temperature estimate will be biased.

## Review Questions

1. Why does cloud expansion reveal temperature?
2. Why plot $$\sigma^2$$ against $$t^2$$ rather than fitting $$\sigma(t)$$ directly?
3. Why can a single expansion image never yield a temperature?
4. A 5% error in magnification produces what fractional error in temperature, and why?
5. What timing signals must be recorded for a release-and-image experiment, and why does a fixed timing offset show up as a negative fitted intercept?
6. Why do most imaging systematics bias the temperature *upward* rather than in random directions?
7. Your measured temperature is well below the Doppler limit. What should you check before believing it?
8. What does structure in the fit residuals tell you that the fitted curve alone does not?

## The Lab

The endpoint is a temperature estimate with a transparent analysis record: timing settings, images, background subtraction method, fit model, uncertainty estimate, and a short discussion of the dominant systematic errors.

**[Open the Lab &#8594;](lab.md)**
