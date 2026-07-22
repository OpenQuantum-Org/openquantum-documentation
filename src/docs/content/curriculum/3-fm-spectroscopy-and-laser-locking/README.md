# 3 - FM Spectroscopy and Laser Locking

This module turns spectroscopy into feedback. Students add a small frequency modulation sideband to the laser, demodulate the transmitted spectroscopy signal, generate a zero-crossing error signal, and use that signal to stabilize the laser frequency to an atomic feature.

The practical idea is that an absorption peak is a good landmark, but feedback needs a signed error signal. The system must know not only that the laser is away from resonance, but which direction it should correct. FM spectroscopy and lock-in detection produce that signed signal while rejecting much of the low-frequency technical noise.

## Learning Goals

By the end of this section, students should be able to:

* Explain why direct absorption is useful for finding a resonance but inconvenient for feedback.
* Describe how current modulation or another actuator creates optical frequency sidebands.
* Explain lock-in detection as mixing with a reference followed by low-pass filtering.
* Derive the intuition that a small frequency dither measures the local slope of the absorption signal.
* Tune demodulation phase to obtain a clean zero-crossing error signal.
* Close a laser lock and diagnose gain sign, phase, offset, oscillation, and lock-point errors.

## Module Pages

* [Pre-Lab](pre-lab.md) covers sidebands, frequency-modulated absorption, lock-in detection, error signals, and feedback.
* [Lab](lab.md) covers applying modulation, observing sideband effects in spectroscopy, demodulating the signal, setting the lock point, and stress-testing the lock.

## Practical Endpoint

The endpoint is a laser that can stay fixed to a chosen rubidium spectroscopy feature long enough to feed the downstream fiber and MOT alignment work. Students should document both the locked signal and the failure modes they observed while tuning the loop.

## Reference Hardware

The OpenQuantum reference platform runs the feedback loop on a **RedPitaya FPGA board** using the open-source **Linien** locking software (modulation, demodulation, PID, and lock-point selection all run on the FPGA and are configured through the Linien GUI). The pre-lab's "Reference Implementation" section works through how this platform locks to a microwave-generated sideband rather than the carrier directly — worth reading closely before the lab, since it changes what "the lock point" means in practice.
