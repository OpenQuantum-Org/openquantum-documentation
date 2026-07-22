# 1 - Tunable, Narrow-Linewidth Lasers

This module introduces the optical source used throughout the platform: a tunable narrow-linewidth external-cavity laser module near the rubidium D2 line. In this course the laser is treated as an integrated ECL module rather than a from-scratch Littrow build. Students tune the laser using internal temperature and current controls, observe how those controls affect wavelength and power, and connect the behavior to the atomic-physics requirement for laser cooling.

The practical endpoint is a safely operating laser whose output can be routed into spectroscopy. The conceptual endpoint is more important: students should understand why a laser for a MOT is not just "a bright 780 nm diode." It must be close to an atomic transition, narrow enough to resolve useful structure, and stable enough that the rest of the experiment can be built around it.

## Learning Goals

By the end of this section, students should be able to:

* Explain how stimulated emission, optical feedback, and a resonator produce narrowband light.
* Describe the role of the internal grating or wavelength-selective feedback element in an ECL module.
* Predict qualitatively how diode current and temperature affect output power and optical frequency.
* Explain why frequency tuning can include smooth tuning regions and mode hops.
* Operate the laser module safely and record a usable current-temperature tuning map.
* Explain why narrow linewidth and tunability are prerequisites for saturated absorption, locking, and laser cooling.

## Module Pages

* [Pre-Lab](pre-lab.md) introduces lasing, ECL feedback, current and temperature tuning, linewidth, and the laser-cooling requirement.
* [Lab](lab.md) walks through safe turn-on, collimation checks, current and temperature scans, and basic documentation of operating points.

## Hardware Assumption

This module assumes a prebuilt or instructor-prepared ECL module with internal wavelength-selective feedback, current control, and temperature control. It does not assume a piezo actuator. If a local hardware version includes piezo tuning, instructors can add it as an extension after the main current-temperature workflow.

### Reference Hardware

The OpenQuantum reference platform uses a **Photodigm TO-8 DBR diode**, 780 nm, with a diverging elliptical output (approximately 8° × 32° half-angle, a 4:1 aspect ratio). Because the wavelength-selective feedback is built into the diode package, this matches the "integrated ECL module" assumption above rather than a from-scratch Littrow build. The diode is electrostatic-discharge sensitive and will be permanently damaged by a static shock or mishandling — an ESD wrist strap is required whenever it is out of its mount. When installing the diode: use a small dab of thermal paste between the can and the mount for thermal stability, align the tab on the can with the reference mark on the mount, and do not overtighten the retaining collar.
