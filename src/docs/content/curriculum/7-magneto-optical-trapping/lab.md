# Lab - Magneto-Optical Trapping

## Objective

Energize the quadrupole coils, release rubidium vapor into the chamber, and search systematically for a magneto-optical trap. Verify that what appears is a real trap rather than stray fluorescence, and record the operating parameters that produce it.

## Safety Check

* Confirm all MOT beams and retro-reflections are blocked outside the intended paths.
* Do not look through the chamber along a beam axis.
* Confirm coil current limits and cooling requirements before energizing the anti-Helmholtz coils.
* Treat the dispenser supply as capable of damaging the vacuum system: monitor ion-pump pressure continuously while it is on.

## Apparatus

* Prepared MOT optical system from Module 6 — beams shaped, balanced, and circularly polarized
* Locked cooling laser with repump available
* Anti-Helmholtz coils and current supply
* Rubidium dispenser and its current supply
* Ion-pump controller with pressure readout
* Camera or fluorescence viewing system

## Procedure

Start from the search ranges predicted at the end of Module 6. Those predictions are the point of comparison for everything below — if the trap appears far outside them, something upstream is not what you think it is.

### 1. Energize The Coils

Bring the anti-Helmholtz coils to the target current within approved limits. Reference target: a gradient of 10&#8211;15 G/cm, roughly 1 A through the reference coil geometry. Confirm the polarity convention recorded in Module 6 has not changed.

### 2. Start The Dispenser

The chamber is held under UHV, so rubidium must be released deliberately before there is anything to trap. Set the dispenser to 4 A, wait 30 seconds, and watch for a diffuse glow from the cell — fluorescence, not yet a trap. If none appears, increase by 0.5 A and wait again, up to a 7 A maximum.

**Monitor ion-pump pressure at every step. Abort — turn the dispenser off — immediately if pressure rises above 10⁻⁷ Torr**, and wait for pressure to recover before retrying at a lower current.

Do not proceed to the search until fluorescence is visible. If there is no fluorescence, there is nothing to trap, and adjusting the optics will not help.

### 3. Search For The MOT

With cooling and repump light present, scan detuning, coil current, and beam power around the predicted settings. A MOT appears as a localized bright cloud near the field zero — not merely a diffuse glow along the beams. Optimize gently:

* adjust cooling detuning;
* adjust repump power;
* tune coil current;
* rebalance beam powers;
* check polarization signs;
* verify vapor pressure or dispenser state.

A systematic search changes one parameter at a time. Suggested order: recover laser lock, confirm repump, set coil current near the expected gradient, scan cooling detuning, check camera exposure, then adjust power balance and polarization. If many knobs are changed at once, a successful MOT may be hard to reproduce.

**Reference detuning target:** on the rubidium-85 platform, the cooling light should be red-detuned by 10&#8211;14 MHz from the F=3 &#8594; F'=4 cycling transition — this range produces the velocity-dependent damping force; at zero or blue detuning the force reverses and heats atoms instead.

### 4. Confirm It Is A Real Trap

A bright spot is not automatically a trap. A genuine MOT is confined by a restoring force and should respond to the things that create that force:

* **Block one beam.** The cloud should disappear, and return when the beam is restored.
* **Switch off the coils.** Without the field gradient there is no restoring force; the localized cloud should vanish, leaving at most diffuse fluorescence.
* **Vary the coil current.** The trap should visibly compress or expand as the gradient changes.

If the bright region survives all three tests unchanged, it is scattered light or vapor fluorescence rather than trapped atoms.

### 5. Record Operating Parameters

Once a MOT is visible, record the settings immediately. Then intentionally change one parameter at a time to learn sensitivity. For example, reduce repump, reverse coil polarity if safe, detune the cooling light, or spoil a polarization setting. Return to the working settings after each test.

## Deliverables

* First-MOT image or camera frame.
* Operating settings that produce trapping, compared against the ranges predicted in Module 6.
* Results of the three trap-verification tests.
* Two deliberate failure cases and the observed symptoms.
* Dispenser current and the pressure response observed while it was on.

## Troubleshooting Reference

A MOT requires five conditions to hold simultaneously: correct laser frequency, adequate intensity, correct polarization, correct magnetic field, and adequate vacuum with rubidium vapor present. If any one fails, there is no MOT — and because the symptoms can look similar (dim or absent fluorescence, glow with no localized cloud), it helps to work through them in a fixed order rather than guessing. The order below goes from the most common failure point to the least.

**A. Laser frequency.** Is the laser on? Is repump on — without it, there is no usable error signal for locking (see Module 3's sideband-lock discussion) and searching for a MOT is pointless. Does the spectroscopy signal show troughs? A flat signal near 0 V usually means the beam isn't reaching the photodetector; a railed signal near full scale usually means too much power is reaching it. Once locked, verify the carrier sits on the correct transition: the sideband should be locked to F=2 &#8594; F'=3, and the carrier should then be offset by roughly the VCO frequency, landing on F=3 &#8594; F'=4. Common failure modes: a **mode hop** (spectrum disappears suddenly — fix with a small temperature adjustment), a **lock to the wrong feature** such as a cross-over resonance (stable lock, but no MOT ever appears — re-identify peaks and relock), or **oscillating/frequently unlocking** behavior (PID gains too high — reduce P first).

**B. Intensity and alignment.** Each arm needs enough power to comfortably exceed $$I_\text{sat}$$ (reference: &#8805;3 mW per arm, ~1 cm beam). Only correctly circularly polarized light contributes to the cooling force, so a beam that measures adequate power but has poor circularity is still underpowered in practice. Common failure modes: HWP set wrong before the spectroscopy splitter (too much power diverted away from the main path), low fiber-coupling efficiency (revisit Module 4's alignment — key misalignment, collimator position, or a misplaced asphere are the usual suspects), or one arm significantly weaker than the others (dirty fiber end-face or bad splitter connection).

**C. Polarization.** Verify the PM fiber key is aligned vertically at each fiber port, and that each optic in a rotating mount is actually a QWP, not a HWP — parts get mixed up during assembly and a HWP cannot produce circular polarization at any rotation angle. For the beam along the anti-Helmholtz axis, the output should be LHCP; all other beams should be RHCP.

**D. Magnetic field.** Confirm current is flowing (target ~1 A) and the coils are wired anti-Helmholtz, not Helmholtz (see the compass check in Module 6). If a MOT is present, the trap should visibly compress as coil current increases — if it doesn't respond to current at all, suspect a disconnected or shorted coil.

**E. Vacuum and rubidium.** Confirm fluorescence (a diffuse glow, not yet a trap) is visible before searching for a MOT — if there's no fluorescence, there's nothing to trap regardless of how correct the other four conditions are. If pressure won't recover below 10⁻⁸ Torr after the dispenser is turned off, suspect a vacuum leak rather than a dispenser problem.
