# 1 - Tunable, Narrow-Linewidth Lasers

The laser is a Photodigm TO-8 DBR diode at 780 nm. A DBR has a Bragg grating built directly into the chip — no external cavity, no alignment, just current and temperature. That grating is what turns a normal noisy diode into something narrow and single-mode enough to address a rubidium transition. This module covers what current and temperature actually do to the output, and how to find a clean operating point before spectroscopy.

The practical endpoint is a safely operating laser whose output can be routed into spectroscopy. The conceptual endpoint is more important: students should understand why a laser for a MOT is not just "a bright 780 nm diode." It must be close to an atomic transition, narrow enough to resolve useful structure, and stable enough that the rest of the experiment can be built around it.

## Learning Goals

By the end of this section, students should be able to:

* Explain how stimulated emission, optical feedback, and a resonator produce narrowband light.
* Explain how a DBR's built-in Bragg grating selects a single longitudinal mode and narrows the linewidth relative to a bare Fabry-Perot diode — and why that's functionally the same trick an external-cavity laser (ECL) uses (wavelength-selective feedback raising the effective cavity Q), even though the grating lives inside the chip instead of a free-space cavity.
* Predict qualitatively how diode current and temperature affect output power and optical frequency.
* Explain why frequency tuning can include smooth tuning regions and mode hops.
* Operate the laser module safely and record a usable current-temperature tuning map.
* Explain why narrow linewidth and tunability are prerequisites for saturated absorption, locking, and laser cooling.

## Module Pages

* [Pre-Lab](pre-lab.md) introduces lasing, DBR feedback, current and temperature tuning, linewidth, and the laser-cooling requirement.
* [Lab](lab.md) walks through safe turn-on, collimation checks, current and temperature scans, and basic documentation of operating points.
