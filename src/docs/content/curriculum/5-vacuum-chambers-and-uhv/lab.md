# Lab - Vacuum Chambers and UHV

## Objective

Clean, inspect, assemble, and prepare a vacuum chamber for pumpdown and bake-out. If the chamber is already assembled, students should perform the same workflow as an inspection and operating-readiness exercise.

## Safety Check

* Wear gloves when handling vacuum-facing parts.
* Do not touch knife edges, gasket sealing surfaces, or viewport faces.
* Follow local procedures for solvents, compressed gas, high voltage, hot surfaces, and heavy equipment.
* Confirm turbo-pump venting and backing-pump procedures before operating pumps.
* Treat ion pump controllers as high-voltage equipment.

## Apparatus

* Vacuum chamber body, viewports, flanges, and approved hardware
* Copper gaskets or appropriate seals
* Solvents and cleaning supplies approved by the instructor
* Clean gloves, wipes, foil, and covered staging area
* Torque wrench or flange-tightening tools
* Roughing pump, turbomolecular pump, gauges, and ion pump
* Rubidium dispenser assembly if used
* Bake-out heaters, thermocouples, insulation, and temperature controller

## Procedure

### 1. Prepare A Clean Work Area

Clear the bench, lay down clean foil or wipes, and separate vacuum-facing parts from ordinary tools. Put on clean gloves. Assign one student to document the order of parts and another to check cleanliness.

### 2. Inspect Parts

Inspect viewports, flanges, knife edges, feedthroughs, dispenser mounts, and internal hardware. Do not attempt to repair a damaged knife edge without instructor approval. Record any scratches, particles, stains, or questionable parts before assembly.

### 3. Clean Vacuum-Facing Components

Follow the local cleaning procedure. A typical workflow may include solvent rinsing, wiping only approved surfaces, drying, and covered storage. Never leave cleaned parts exposed to dust. Do not use materials that shed fibers inside the chamber.

Record cleaning order and solvent exposure. The order matters because later handling can undo earlier cleaning. If a part touches an unclean surface after cleaning, treat it as contaminated until an instructor decides otherwise.

### 4. Install Internal Components

If the chamber includes a rubidium dispenser, install it according to the wiring and orientation plan. Confirm electrical isolation where required. Record dispenser type, location, lead routing, and expected activation current range. Do not power the dispenser during assembly.

### 5. Assemble Flanges

Install gaskets carefully. Bring flanges together evenly. Tighten bolts gradually in a star pattern using the specified torque or instructor procedure. Uneven tightening can leak or damage hardware. Record which flanges were opened, which gaskets were replaced, and who checked each seal.

For copper-gasket seals, the knife edges deform the gasket to make a metal seal. Reusing a crushed gasket is usually not acceptable for UHV service. Bolts should be tightened in small increments around the flange so the gasket compresses evenly. On the reference platform, the angle valve is torqued to 7 Nm — use the manufacturer's spec for any given valve or flange rather than tightening by feel.

### 6. Pump Down In Stages

Begin with roughing according to the local pump procedure. Bring the turbo online only when pressure and pump conditions are appropriate. Watch pressure trends rather than single readings. A pressure that stalls, rises unexpectedly, or responds strongly to touching a flange may indicate a leak, virtual leak, or outgassing source.

<figure class="animation-figure">
<img src="/docs-assets/animations/anim-05-pumpdown-curve.png" alt="Pressure versus time showing roughing, turbo crossover, high-vacuum pumping, bake-out response, and ion-pump operation" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--docs-line);border-radius:8px;background:#181818;"/>
<figcaption>Pressure versus time showing roughing, turbo crossover, high-vacuum pumping, bake-out response, and ion-pump operation.</figcaption>
</figure>

If the system allows a rate-of-rise test, isolate the chamber from active pumping only under instructor supervision and record how pressure changes with time. A fast linear rise may indicate a leak or large gas load. A decreasing slope can indicate outgassing that is gradually depleting. Do not isolate pumps or close valves unless the procedure explicitly permits it.

### 7. Bake Out

Plan the bake before applying heat. Identify temperature limits for viewports, feedthroughs, dispenser, magnets, adhesives, cables, and nearby optics. Place thermocouples where they measure relevant temperatures. Ramp slowly, hold, and cool slowly. Keep pumps running and log pressure throughout.

Reference schedule (see the module background): ramp to 200&#176;C at &#8804;0.5&#176;C/min, soak at 200&#176;C for 72 hours, ramp down at &#8804;0.5&#176;C/min. Remove permanent magnets and any external power supply from the ion pump before starting the bake. The thermocouple must read as the hottest point in the assembly — if it is loose or misplaced, the controller can overheat and damage the chamber.

During bake-out, pressure often rises as water and other molecules leave surfaces. That pressure rise is expected if pumps can handle the gas load. What matters is the pressure after cooling and continued pumping. A successful bake usually improves the final pressure and the rate at which the chamber recovers after small disturbances.

### 8. Transition To Ion Pump

When pressure is low enough and instructor approval is given, start the ion pump according to its controller procedure. Record voltage, current, and pressure behavior. A high ion-pump current can indicate too much gas load.

As a reference checkpoint: verify the chamber reaches below 10⁻⁸ Torr before starting the ion pump — this can take several hours after the roughing/turbo stage first reaches this range, and the ion pump should not be started if pressure remains above this level for more than 24 hours (a persistent stall at this stage usually indicates a leak or contamination, not a slow pump).

The ion pump current is itself a diagnostic. It is not a calibrated pressure gauge for every gas mixture, but changes in current can indicate changes in gas load. Compare ion-pump current with other gauges when available.

## Deliverables

* Assembly checklist with inspected parts and replaced gaskets.
* Chamber sketch or annotated photo showing pump ports, viewports, dispenser, and gauges.
* Pumpdown and bake-out log with timestamps, pressure, temperatures, and pump states.
* Notes on any suspected leaks, contamination risks, or handling mistakes.
* Short explanation of why each pumping stage is required.
* A qualitative interpretation of the pressure curve: which parts correspond to volume removal, outgassing, bake response, and UHV maintenance.
