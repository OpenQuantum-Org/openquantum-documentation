# Pre-Lab - FM Spectroscopy and Laser Locking

## Why Direct Absorption Is Not Enough

The saturated absorption signal from Module 2 gives a stable atomic reference, but direct absorption is not yet an ideal feedback signal. At the top or bottom of a feature, the signal changes weakly with frequency. On one side of a feature the signal increases with frequency; on the other side it decreases. A feedback loop needs a signal that is zero at the desired lock point and has a sign that tells the actuator which way to correct.

Frequency-modulated spectroscopy creates that signal by adding a small periodic frequency dither to the laser and measuring how the spectroscopy signal responds.

## Sidebands and Frequency Modulation

If the laser frequency is modulated sinusoidally, the optical field can be viewed as a carrier plus sidebands. For small modulation depth, most of the power remains in the carrier, with weaker sidebands offset by the modulation frequency.

In the lab this modulation may be applied through the laser current or another available actuator. Current modulation is convenient because it can be fast, but it also introduces amplitude modulation and can couple to diode power. The measured signal is therefore a real experimental object, not a perfect textbook derivative.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-03-SIDEBANDS</code><span>Carrier and FM sidebands moving across an absorption line as the laser frequency is scanned.</span></div>

A frequency-modulated optical field can be written schematically as

$$
E(t)=E_0 \cos\left(\omega_0 t+\beta \sin \omega_m t\right)
$$

where $$\omega_0$$ is the carrier frequency, $$\omega_m$$ is the modulation frequency, and $$\beta$$ is the modulation index. For small $$\beta$$, the first sidebands are the most important. In practice, the modulation index is set by the actuator response and the applied modulation amplitude.

The modulation frequency should be chosen with the experiment in mind. It should be high enough to move away from slow technical noise, but not so high that the detector, lock-in, laser actuator, or atomic response cannot follow. It should also avoid obvious electronic pickup frequencies when possible.

## Lock-In Detection

A lock-in amplifier multiplies the detector signal by a reference at the modulation frequency and then low-pass filters the product. Components of the detector signal that are phase-coherent with the reference survive. Broadband noise and unrelated fluctuations are strongly reduced.

The demodulation phase matters. If the reference phase is wrong, useful signal can appear in the quadrature channel or be mixed with unwanted amplitude modulation. Phase tuning is therefore part of the experiment, not a cosmetic setting.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-03-LOCKIN-MIXING</code><span>Detector signal multiplied by a reference, high-frequency term removed, and phase-sensitive output retained.</span></div>

For a detector signal $$V(t)$$ and reference $$\cos(\omega_m t+\phi)$$, the lock-in forms a product and then averages over time. The averaging time is set by the time constant or low-pass filter. A longer time constant reduces noise but also slows the response. During a laser scan, too long a time constant can smear the signal and shift apparent zero crossings.

## From Dither To Error Signal

For small frequency modulation, the lock-in output is approximately proportional to the local slope of the absorption signal. When the carrier is on one side of a resonance, the modulation samples a rising slope. On the other side, it samples a falling slope. At the chosen lock point, the demodulated signal crosses zero.

This zero crossing is the error signal. It has three important features:

* a lock point, where the error signal is zero;
* a slope, which converts frequency errors into voltage errors;
* a capture range, outside of which the signal no longer provides useful correction.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-03-ERROR-SIGNAL</code><span>Absorption curve, small frequency dither, sampled slope, and resulting dispersive zero-crossing error signal.</span></div>

For small modulation, the demodulated signal resembles the derivative of the absorption signal. This derivative picture is useful, but not exact when modulation depth is large, absorption is saturated, amplitude modulation is present, or the line shape is asymmetric. Students should therefore judge an error signal by whether it gives a clean, reproducible, signed zero crossing at the desired frequency.

## Feedback and Laser Locking

A feedback loop measures the error signal, filters or amplifies it, and sends a correction back to the laser actuator. If the laser frequency drifts high, the correction pushes it low. If it drifts low, the correction pushes it high. The sign must be correct.

Too little gain gives a weak lock that drifts away. Too much gain can oscillate. Too much offset locks to the wrong point. Too little capture range means the laser must be manually brought near the feature before the lock can engage.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-03-FEEDBACK-LOOP</code><span>Laser, vapor cell, photodiode, lock-in, servo, and actuator with disturbances corrected by feedback.</span></div>

The servo can be understood as a filter between the error signal and the actuator. Proportional gain reacts to present error. Integral action corrects long-term offsets but can wind up if the laser is far from the lock. Derivative or lead compensation can improve stability in some loops but also amplifies noise if used carelessly. In this course, the important concept is loop sign and bandwidth: the correction must push the laser toward the zero crossing, and the loop must not try to correct faster than the actuator and measurement can respond.

## Pre-Lab Questions

1. Why does a feedback loop need a signed error signal?
2. What is the physical meaning of the zero crossing?
3. Why does demodulation phase affect the error-signal shape?
4. What symptoms would indicate that the feedback sign is wrong?
5. Why can current modulation produce both frequency modulation and unwanted amplitude modulation?
