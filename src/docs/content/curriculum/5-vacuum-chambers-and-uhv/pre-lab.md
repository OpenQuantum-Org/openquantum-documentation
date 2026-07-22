# Pre-Lab - Vacuum Chambers and UHV

## Why UHV Matters

Laser-cooled atoms are cold because their center-of-mass motion has been reduced dramatically. A collision with a room-temperature background molecule transfers far more energy than the trap can tolerate. Even if the lasers and magnetic fields are perfect, background-gas collisions limit lifetime.

Ultrahigh vacuum reduces the background gas density enough that atoms can remain trapped long enough to observe, cool, image, and measure them. Vacuum quality is therefore not just an engineering preference. It is part of the atom-trapping physics.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-05-COLLISION-LIFETIME</code><span>Cold atom cloud surviving longer as background gas density decreases from poor vacuum to UHV.</span></div>

## Pressure Ranges

Atmospheric pressure is roughly $$10^3$$ mbar. Rough vacuum is many orders of magnitude below atmosphere but still far too dense for cold atoms. High vacuum and ultrahigh vacuum require specialized pumps, clean materials, leak-free seals, and time.

Pressure is connected to mean free path and collision rate. At lower pressure, molecules travel farther between collisions, and trapped atoms collide with background gas less often. Students should think of the pressure gauge as a lifetime predictor, not just a number on a controller.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-05-VACUUM-RANGES</code><span>Pressure axis from atmosphere to UHV with particle density and mean free path changing by orders of magnitude.</span></div>

For an ideal gas, number density is approximately

$$
n = \frac{P}{k_B T}.
$$

Reducing pressure by a factor of one million reduces the number of background gas molecules by the same factor at fixed temperature. The trap lifetime is roughly related to the collision rate,

$$
\frac{1}{\tau} \sim n\sigma v,
$$

where $$\sigma$$ is an effective collision cross section and $$v$$ is the relative speed. The exact lifetime depends on gas species and trap depth, but the proportionality explains why pressure matters so strongly.

## Pumping Stages

No single pump covers every pressure range well.

A roughing pump removes gas from atmosphere down to rough vacuum. It creates the conditions that allow a turbomolecular pump to operate safely. A turbo pump uses rapidly spinning blades to push gas molecules from the chamber side toward the backing side. It can reach high vacuum, but it needs a backing pump and must not be exposed carelessly to atmosphere while spinning.

An ion pump maintains UHV after the chamber is clean and already pumped down. It uses high voltage and magnetic fields to ionize residual gas. Ions are accelerated into cathode surfaces, where gas is buried or chemically bound. Ion pumps have no moving parts and are clean, but they are not a substitute for roughing and turbo stages.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-05-PUMPING-STAGES</code><span>Roughing pump, turbo pump, and ion pump taking over at different pressure ranges during pumpdown.</span></div>

Pump speed is not the only limitation. Conductance through tubes, valves, viewports, and small apertures can limit how quickly gas reaches the pump. A chamber with a high-speed pump connected through a narrow tube may pump much more slowly than the pump rating suggests. This matters when interpreting pressure curves and deciding where to place gauges.

## Ion Pump Operation

Inside an ion pump, electrons spiral in a magnetic field and ionize residual gas molecules. Positive ions accelerate toward titanium cathodes. Some gases are buried by impact; reactive gases can be gettered by freshly sputtered titanium. Noble gases are more difficult, which is one reason pump history and gas load matter.

Ion pumps use high voltage. Treat the pump and controller as energized equipment. Follow local lockout and discharge procedures before touching any pump electrical connection.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-05-ION-PUMP</code><span>Electrons ionize gas, ions accelerate into cathodes, titanium sputters, and residual gas is buried or gettered.</span></div>

## Rubidium Dispensers

Rubidium is often introduced using a dispenser, such as a rubidium chromate source. When current heats the dispenser, chemical reactions release rubidium vapor into the chamber. The dispenser is useful because it can be activated electrically after the chamber is sealed, but it is also a contamination source if overdriven.

Students should know that more rubidium is not always better. Too little vapor makes loading slow; too much vapor can increase background pressure, contaminate viewports, and shorten trap lifetime.

The dispenser behaves thermally, not instantly. Current heats the dispenser, rubidium release increases, and the chamber pressure or MOT loading rate may respond with a delay. When tuning vapor pressure, make small changes and wait. Record current, duration, pressure response, and MOT response if a trap is already operating.

## Cleaning, Outgassing, and Bake-Out

Vacuum chambers are limited not only by leaks but also by outgassing. Water, solvents, oils, fingerprints, plastics, and trapped volumes release gas slowly. Cleaning removes contaminants before assembly. Bake-out heats the chamber to drive adsorbed gases, especially water, off internal surfaces while pumps remove them.

Bake-out must be controlled. Temperature gradients can stress viewports. Components have maximum bake temperatures. Cables, magnets, seals, and dispensers may impose limits.

<div class="animation-placeholder"><strong>Animation placeholder</strong><code>ANIM-05-OUTGASSING-BAKEOUT</code><span>Water and contaminants leaving chamber walls during bake-out, with pressure response and pump removal.</span></div>

Two different problems can look similar on a pressure gauge: a real leak and outgassing. A real leak admits new gas from outside the chamber. Outgassing releases molecules already on or in chamber materials. Bake-out helps with outgassing but does not fix a bad seal. A leak check, rate-of-rise test, or response to local probing may be needed to distinguish them.

## Reference Bakeout Schedule and Cleanliness Protocol

The generic guidance above ("ramp slowly, hold, and cool slowly") corresponds to a concrete schedule on the OpenQuantum reference platform, useful as a starting point:

| Phase | Target temp | Rate / Duration | Notes |
| --- | --- | --- | --- |
| Ramp up | 200&#176;C | &#8804; 0.5&#176;C/min | Do not rush; thermal shock can crack the glass cell |
| Soak | 200&#176;C | 72 hours | Pump continuously; monitor pressure throughout |
| Ramp down | Room temp | &#8804; 0.5&#176;C/min | Do not rush; thermal shock can crack the glass cell |

Thermocouple placement is not a minor detail: it must sit directly against the heater tape and read as the **hottest** component in the assembly, or the temperature controller can overheat and damage the chamber before the controller "sees" the real peak temperature.

On cleanliness: the reference build's vacuum-facing parts arrive pre-cleaned from the manufacturer to a standard beyond what manual cleaning can reproduce — cleaning them again is a contamination risk, not a precaution. If contamination is suspected, the approved solvent sequence is Acetone (or Methanol) &#8594; IPA &#8594; DI water, 5 minutes of sonication per solvent, using clean nitrile gloves throughout. Flanges are tightened in a star pattern (opposite bolts in sequence, not adjacent ones) for an even, leak-free seal.

## Safety and Fragility

Vacuum chambers can be damaged by surprisingly ordinary mistakes:

* touching knife edges;
* over-tightening or unevenly tightening flanges;
* scratching viewports;
* trapping dust or lint on seals;
* venting too quickly;
* exposing a hot turbo pump to atmosphere;
* heating a viewport unevenly;
* running dispenser current without pressure monitoring.

## Pre-Lab Questions

1. Why does a MOT require UHV rather than merely low pressure?
2. Why is a roughing pump needed before a turbo pump?
3. Why can an ion pump maintain UHV but not pump from atmosphere?
4. What does bake-out remove from chamber walls?
5. Name three actions that could damage or contaminate a vacuum chamber.
