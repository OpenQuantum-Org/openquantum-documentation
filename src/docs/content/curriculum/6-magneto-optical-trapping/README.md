# 6 - Magneto-Optical Trapping

This module connects the physics of laser cooling to the actual hardware that delivers light to the trap. The pre-lab develops the theory of scattering forces, optical molasses, Zeeman shifts, circular polarization, repumping, and the restoring force of a MOT. The lab focuses on coupling the laser into the monolithic optomechanical beam-launch rig used for the magneto-optical trap.

This module is the handoff from subsystem construction to full-system integration. Students should understand how each earlier module contributes: the laser provides frequency-selective light, spectroscopy and locking define detuning, fiber coupling delivers stable spatial mode, and the vacuum chamber provides the background environment.

## Learning Goals

By the end of this section, students should be able to:

* Explain the scattering force from repeated absorption and spontaneous emission.
* Explain why red-detuned counter-propagating beams create optical molasses.
* Explain how a quadrupole magnetic field and circular polarization produce a position-dependent restoring force.
* Describe the cooling and repump light requirements for rubidium-85.
* Couple locked light into the monolithic MOT beam-launch rig.
* Identify practical integration risks: insufficient power, wrong detuning, wrong fiber input, clipping, poor overlap, and unstable lock.

## Module Pages

* [Pre-Lab](pre-lab.md) covers the MOT force model, cooling and repump cycles, magnetic-field gradient, and the practical meaning of capture velocity.
* [Lab](lab.md) covers routing locked laser light into the monolithic beam-launch rig, checking power and mode quality, and preparing the system for final beam and polarization checkout.

## Practical Endpoint

The endpoint is not yet "optimize every MOT parameter." It is an integrated optical feed into the MOT launch hardware with documented powers, fiber outputs, lock state, and beam-launch readiness.

## Reference Hardware

Two pieces of reference hardware belong in this integration step. First, an **optical isolator** — physically installed after spectroscopy/locking and before the beam is sent onward — protects the locked laser from back-reflections that would otherwise destabilize it; a dual-stage isolator on the reference platform targets roughly 60 dB of isolation. Second, the **control-box signal chain** ties the optical and electronic halves of the system together: photodetector output feeds a bias-tee, which splits into a DC path (slow absorption/offset signal) and an AC path (through an RF amplifier, carrying the modulation sidebands used for the error signal), with the resulting modulation output routed back to the laser board. Understanding this chain end-to-end is what makes the rest of this module's "integrated optical feed" checklist meaningful rather than a list of disconnected measurements.
