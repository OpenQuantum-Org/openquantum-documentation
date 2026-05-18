from __future__ import annotations

from dataclasses import dataclass
from math import cos, exp, log10, pi, sin, tau
from typing import Callable

import numpy as np
from manim import *


BG = ManimColor("#181818")
PANEL = ManimColor("#242424")
TEXT = ManimColor("#FFFAF3")
SUBTEXT = ManimColor("#BABBB7")
CRIMSON = ManimColor("#89161A")
ROSE = ManimColor("#702646")
ORANGE = ManimColor("#D8491D")
NUTMEG = ManimColor("#C59B89")
SHADOW = ManimColor("#000706")

config.background_color = BG


@dataclass(frozen=True)
class AnimationSpec:
    title: str
    template: str
    note: str
    labels: tuple[str, ...] = ()


SPECS: dict[str, AnimationSpec] = {
    "ANIM-00-ATOMIC-PHYSICS-TIMELINE": AnimationSpec(
        "Atomic physics timeline",
        "timeline",
        "A compressed historical timeline highlighting only the landmarks needed for the curriculum.",
        ("spectra", "Bohr", "QM", "laser cooling", "BEC", "clocks", "arrays"),
    ),
    "ANIM-00-SCATTERING-RATE": AnimationSpec(
        "Scattering rate vs detuning",
        "scattering_rate",
        "Uses the standard two-level Lorentzian saturation shape, shown qualitatively.",
        ("low s", "high s", "linewidth", "detuning"),
    ),
    "ANIM-00-DOPPLER-COOLING": AnimationSpec(
        "Doppler cooling",
        "doppler_cooling",
        "Shows one dimension of Doppler cooling with red-detuned counter-propagating beams.",
        ("red detuned", "stronger scatter", "damping"),
    ),
    "ANIM-00-RB87-LEVELS": AnimationSpec(
        "Rb-87 D2 levels",
        "rb87_levels",
        "Simplified hyperfine diagram; individual magnetic sublevels are intentionally omitted.",
        ("cooling", "repump", "leakage"),
    ),
    "ANIM-01-LASING-CHAIN": AnimationSpec(
        "Lasing chain",
        "lasing_chain",
        "Conceptual gain and resonator feedback diagram, not a rate-equation simulation.",
        ("gain", "feedback", "coherent output"),
    ),
    "ANIM-01-INTERNAL-ECL-FEEDBACK": AnimationSpec(
        "Integrated ECL feedback",
        "ecl_feedback",
        "Shows a wavelength-selective internal feedback path without a piezo actuator.",
        ("gain chip", "filter", "narrow spectrum"),
    ),
    "ANIM-01-MODE-COMPETITION": AnimationSpec(
        "Mode competition",
        "mode_competition",
        "Gain envelope, cavity modes, and feedback peak are schematic; one mode hop is emphasized.",
        ("gain", "cavity modes", "feedback", "mode hop"),
    ),
    "ANIM-01-CURRENT-TEMP-TUNING": AnimationSpec(
        "Current and temperature tuning",
        "current_temp",
        "Qualitative tuning curves with one mode-hop discontinuity.",
        ("current: fast", "temperature: wide", "mode hop"),
    ),
    "ANIM-01-TUNING-MAP": AnimationSpec(
        "Current-temperature map",
        "tuning_map",
        "Stable regions and mode-hop boundaries are schematic rather than device-specific.",
        ("stable", "mode hop", "start point"),
    ),
    "ANIM-02-ABSORPTION-BEER-LAMBERT": AnimationSpec(
        "Beer-Lambert absorption",
        "absorption_cell",
        "Vapor-cell transmission and absorption trace are qualitative.",
        ("I0", "It", "alpha"),
    ),
    "ANIM-02-LINE-BROADENING": AnimationSpec(
        "Line broadening",
        "line_broadening",
        "Natural, Doppler, and collisional contributions are shown as layered schematic linewidths.",
        ("natural", "Doppler", "collisional"),
    ),
    "ANIM-02-PUMP-PROBE-VELOCITY-CLASSES": AnimationSpec(
        "Pump-probe velocity classes",
        "pump_probe",
        "Velocity classes are shown as representative atoms rather than a continuous Maxwell distribution.",
        ("red class", "zero velocity", "blue class"),
    ),
    "ANIM-02-CROSSOVER-RESONANCES": AnimationSpec(
        "Crossover resonances",
        "crossover",
        "Shows a moving velocity class producing a resonance midway between two true transitions.",
        ("transition A", "crossover", "transition B"),
    ),
    "ANIM-02-DOUBLE-PASS-ALIGNMENT": AnimationSpec(
        "Double-pass alignment",
        "double_pass",
        "Compares a well-overlapped retro beam with a return beam that only crosses once.",
        ("good overlap", "poor overlap"),
    ),
    "ANIM-02-SIGNAL-BUILDUP": AnimationSpec(
        "Saturated absorption signal buildup",
        "signal_buildup",
        "Narrow features are drawn on top of a broad Doppler envelope when the pump is enabled.",
        ("Doppler envelope", "pump on", "narrow features"),
    ),
    "ANIM-03-SIDEBANDS": AnimationSpec(
        "FM sidebands",
        "sidebands",
        "Carrier and first-order sidebands are shown; higher orders are omitted.",
        ("sideband", "carrier", "mod spacing"),
    ),
    "ANIM-03-LOCKIN-MIXING": AnimationSpec(
        "Lock-in mixing",
        "lockin_mixing",
        "Mixer output is decomposed into high-frequency ripple and low-pass output schematically.",
        ("detector", "reference", "low-pass"),
    ),
    "ANIM-03-ERROR-SIGNAL": AnimationSpec(
        "Error signal",
        "error_signal",
        "Dither-to-error conversion is shown around one absorption feature.",
        ("dither", "slope", "zero crossing"),
    ),
    "ANIM-03-FEEDBACK-LOOP": AnimationSpec(
        "Laser feedback loop",
        "feedback_loop",
        "Feedback blocks are conceptual and do not assume a particular servo implementation.",
        ("laser", "cell", "lock-in", "servo", "actuator"),
    ),
    "ANIM-03-PHASE-ROTATION": AnimationSpec(
        "Demodulation phase",
        "phase_rotation",
        "I/Q vector rotation is shown geometrically with a selected useful phase.",
        ("I", "Q", "best phase"),
    ),
    "ANIM-04-GAUSSIAN-MODE-MATCH": AnimationSpec(
        "Gaussian mode match",
        "gaussian_match",
        "Mode overlap is represented by beam waist size and position matching.",
        ("input mode", "fiber mode", "coupling"),
    ),
    "ANIM-04-PBS-WAVEPLATE-POWER": AnimationSpec(
        "HWP plus PBS power split",
        "pbs_waveplate",
        "Uses the qualitative Malus-law tradeoff between transmitted and reflected powers.",
        ("HWP", "PBS", "transmitted", "reflected"),
    ),
    "ANIM-04-PM-FIBER-AXES": AnimationSpec(
        "PM fiber axes",
        "pm_axes",
        "Shows projection onto slow and fast axes; beat length physics is not simulated.",
        ("slow axis", "fast axis", "mixed launch"),
    ),
    "ANIM-04-FIBER-ALIGNMENT-PARAMETERS": AnimationSpec(
        "Fiber alignment parameters",
        "fiber_alignment",
        "Four common coupling errors are shown as overlap reductions.",
        ("x", "y", "angle x", "angle y"),
    ),
    "ANIM-04-HILL-CLIMB-COUPLING": AnimationSpec(
        "Hill-climb coupling",
        "hill_climb",
        "Coupling landscape is a smooth two-dimensional Gaussian peak.",
        ("adjust", "power", "maximum"),
    ),
    "ANIM-05-COLLISION-LIFETIME": AnimationSpec(
        "Collision-limited lifetime",
        "collision_lifetime",
        "Background gas density and trap survival are shown qualitatively.",
        ("poor vacuum", "UHV", "longer lifetime"),
    ),
    "ANIM-05-VACUUM-RANGES": AnimationSpec(
        "Vacuum pressure ranges",
        "vacuum_ranges",
        "Particle density and mean free path are represented across an order-of-magnitude pressure axis.",
        ("atmosphere", "rough", "HV", "UHV"),
    ),
    "ANIM-05-PUMPING-STAGES": AnimationSpec(
        "Pumping stages",
        "pumping_stages",
        "Pump handoff pressures are approximate and intended for teaching.",
        ("roughing", "turbo", "ion"),
    ),
    "ANIM-05-ION-PUMP": AnimationSpec(
        "Ion pump",
        "ion_pump",
        "Simplified Penning ion pump with ionization, sputtering, and burial/gettering.",
        ("HV", "ions", "cathode", "getter"),
    ),
    "ANIM-05-OUTGASSING-BAKEOUT": AnimationSpec(
        "Outgassing and bake-out",
        "bakeout",
        "Bake-out pressure response is schematic, not a chamber-specific model.",
        ("temperature", "water leaves", "pressure bump"),
    ),
    "ANIM-05-PUMPDOWN-CURVE": AnimationSpec(
        "Pumpdown curve",
        "pumpdown_curve",
        "Log-pressure curve shows stage transitions and a bake-out bump qualitatively.",
        ("roughing", "turbo", "bake-out", "ion pump"),
    ),
    "ANIM-06-SCATTERING-FORCE": AnimationSpec(
        "Scattering force",
        "scattering_force",
        "Absorption has directed momentum; spontaneous emission is randomized.",
        ("absorb", "random emit", "net force"),
    ),
    "ANIM-06-OPTICAL-MOLASSES": AnimationSpec(
        "Optical molasses",
        "doppler_cooling",
        "One-dimensional molasses view with a velocity-dependent damping force.",
        ("red detuned", "Doppler shift", "slower atom"),
    ),
    "ANIM-06-ZEEMAN-RESTORING-FORCE": AnimationSpec(
        "Zeeman restoring force",
        "zeeman_restoring",
        "Magnetic sublevel shifts and circular polarization are shown schematically.",
        ("B=0", "sigma+", "sigma-", "restoring"),
    ),
    "ANIM-06-REPUMP-CYCLE": AnimationSpec(
        "Repump cycle",
        "repump_cycle",
        "Simplified cooling cycle with one dark hyperfine state.",
        ("cooling", "dark state", "repump"),
    ),
    "ANIM-06-MOT-LOADING": AnimationSpec(
        "MOT loading",
        "mot_loading",
        "Atoms from vapor slow and accumulate at the beam overlap and field zero.",
        ("vapor", "capture", "cold cloud"),
    ),
    "ANIM-06-MONOLITHIC-LAUNCH-FEED": AnimationSpec(
        "Monolithic MOT launch feed",
        "monolithic_feed",
        "Beam-launch splitter is represented as a compact optical block.",
        ("PM fiber", "splitter", "MOT beams"),
    ),
    "ANIM-07-SATURATION-INTENSITY": AnimationSpec(
        "Saturation intensity",
        "saturation_intensity",
        "Fixed power is redistributed over changing beam waist.",
        ("fixed power", "waist", "s = I/Isat"),
    ),
    "ANIM-07-BEAM-EXPANDER": AnimationSpec(
        "Beam expander",
        "beam_expander",
        "Two-lens telescope drawn in paraxial optics style.",
        ("lens 1", "lens 2", "larger beam"),
    ),
    "ANIM-07-CIRCULAR-POLARIZATION-HANDEDNESS": AnimationSpec(
        "Circular polarization handedness",
        "circular_handedness",
        "Field rotation is defined relative to propagation direction.",
        ("propagation", "E field", "handedness"),
    ),
    "ANIM-07-FIELD-POLARIZATION-MATCH": AnimationSpec(
        "Field and polarization match",
        "field_polarization_match",
        "Restoring versus anti-restoring cases are shown side by side.",
        ("correct", "incorrect", "restoring", "anti-restoring"),
    ),
    "ANIM-07-BEAM-WAIST-MEASUREMENT": AnimationSpec(
        "Beam waist measurement",
        "waist_measurement",
        "Beam image and fit are schematic, with a visible waist estimate.",
        ("camera", "Gaussian fit", "waist"),
    ),
    "ANIM-07-POLARIZATION-CHECKOUT": AnimationSpec(
        "Polarization checkout",
        "polarization_checkout",
        "Analyzer traces distinguish linear, elliptical, and circular polarization.",
        ("linear", "elliptical", "circular"),
    ),
    "ANIM-08-GAUSSIAN-FIT": AnimationSpec(
        "Cloud Gaussian fit",
        "gaussian_fit",
        "Synthetic atom image is background-subtracted and fit with a Gaussian profile.",
        ("raw image", "background", "sigma"),
    ),
    "ANIM-08-TIME-OF-FLIGHT": AnimationSpec(
        "Time of flight",
        "time_of_flight",
        "Cold and hot clouds expand at different schematic rates after release.",
        ("cold", "hot", "release"),
    ),
    "ANIM-08-BEC-COOLING-PATH": AnimationSpec(
        "BEC cooling path",
        "bec_path",
        "Cooling path is conceptual, not a quantitative phase-space-density plot.",
        ("vapor", "MOT", "trap", "evap", "BEC"),
    ),
    "ANIM-08-ATOM-ARRAYS": AnimationSpec(
        "Atom arrays",
        "atom_arrays",
        "Tweezers are loaded from a MOT and rearranged into a defect-free grid.",
        ("MOT", "tweezers", "rearrange", "blockade"),
    ),
    "ANIM-08-YB-FIFTH-FORCE": AnimationSpec(
        "Yb isotope-shift nonlinearity",
        "yb_fifth_force",
        "King plot deviation is exaggerated for visibility and labeled as conceptual.",
        ("expected line", "small deviation", "new-force test"),
    ),
    "ANIM-08-TIMING-SEQUENCE": AnimationSpec(
        "Timing sequence",
        "timing_sequence",
        "Timing traces show relative order and overlap, not hardware-specific timings.",
        ("MOT load", "shutter", "release", "image", "camera"),
    ),
    "ANIM-08-FIT-WORKFLOW": AnimationSpec(
        "Temperature fit workflow",
        "fit_workflow",
        "Sigma-squared versus time-squared slope is shown as the temperature observable.",
        ("image", "fit", "sigma^2", "temperature"),
    ),
}


def slug(animation_id: str) -> str:
    return animation_id.lower()


def scene_name(animation_id: str) -> str:
    parts = animation_id.lower().split("-")
    return "".join(part.capitalize() if not part.isdigit() else part for part in parts)


def text_mob(value: str, size: int = 24, color: ManimColor = TEXT, weight=NORMAL) -> Text:
    return Text(value, font_size=size, color=color, weight=weight)


def curve_from_points(points: list[np.ndarray], color: ManimColor = TEXT, width: float = 3, opacity: float = 1) -> VMobject:
    curve = VMobject(color=color)
    curve.set_points_smoothly(points)
    curve.set_stroke(color, width=width, opacity=opacity)
    return curve


def gaussian(x: float, mu: float = 0.0, sigma: float = 1.0, amp: float = 1.0) -> float:
    return amp * exp(-0.5 * ((x - mu) / sigma) ** 2)


class CurriculumAnimation(Scene):
    animation_id = "ANIM-00-ATOMIC-PHYSICS-TIMELINE"

    def construct(self) -> None:
        self.camera.background_color = BG
        self.camera.frame_width = 16
        self.camera.frame_height = 9
        self.spec = SPECS[self.animation_id]
        self.phase = ValueTracker(0.0)
        self.add(self.background())
        if not self.animation_id.startswith("ANIM-00-"):
            title = text_mob(self.spec.title, 30, TEXT, BOLD).to_corner(UL, buff=0.42)
            id_tag = text_mob(slug(self.animation_id), 15, SUBTEXT).to_corner(UR, buff=0.45)
            self.add(title, id_tag)
        getattr(self, f"template_{self.spec.template}")()
        self.play(self.phase.animate.set_value(1), run_time=5.0, rate_func=linear)
        self.wait(0.35)

    def background(self) -> VGroup:
        base = Rectangle(width=16.2, height=9.2).set_fill(BG, opacity=1).set_stroke(width=0)
        panel = RoundedRectangle(width=14.8, height=7.35, corner_radius=0.18)
        panel.move_to(DOWN * 0.28).set_fill(PANEL, opacity=0.82).set_stroke("#383838", width=1)
        return VGroup(base, panel)

    def caption(self, value: str, pos: np.ndarray, size: int = 20, color: ManimColor = SUBTEXT) -> Text:
        mob = text_mob(value, size, color)
        mob.move_to(pos)
        self.add(mob)
        return mob

    def axes(self, x_label: str = "", y_label: str = "", origin=LEFT * 4.8 + DOWN * 2.45, width=9.5, height=4.8) -> VGroup:
        x_axis = Line(origin, origin + RIGHT * width, color=SUBTEXT).set_stroke(width=1.6, opacity=0.62)
        y_axis = Line(origin, origin + UP * height, color=SUBTEXT).set_stroke(width=1.6, opacity=0.62)
        ticks = VGroup()
        for i in range(1, 6):
            x = origin + RIGHT * width * i / 6
            ticks.add(Line(x + DOWN * 0.06, x + UP * 0.06, color=SUBTEXT).set_stroke(width=1, opacity=0.45))
        for i in range(1, 4):
            y = origin + UP * height * i / 4
            ticks.add(Line(y + LEFT * 0.06, y + RIGHT * 0.06, color=SUBTEXT).set_stroke(width=1, opacity=0.45))
        labels = VGroup()
        if x_label:
            labels.add(text_mob(x_label, 18, SUBTEXT).next_to(x_axis, DOWN, buff=0.18))
        if y_label:
            labels.add(text_mob(y_label, 18, SUBTEXT).next_to(y_axis, LEFT, buff=0.18).rotate(PI / 2))
        group = VGroup(x_axis, y_axis, ticks, labels)
        self.add(group)
        return group

    def plot_curve(self, fn: Callable[[float], float], x_min=-1, x_max=1, origin=LEFT * 4.8 + DOWN * 2.45,
                   width=9.5, height=4.8, color=CRIMSON, stroke=4, opacity=1) -> VMobject:
        points = []
        for x in np.linspace(x_min, x_max, 180):
            xn = (x - x_min) / (x_max - x_min)
            y = fn(x)
            points.append(origin + RIGHT * (xn * width) + UP * (y * height))
        curve = curve_from_points(points, color, stroke, opacity)
        self.add(curve)
        return curve

    def laser(self, start: np.ndarray, end: np.ndarray, color=CRIMSON, width=8, opacity=0.78, glow=True) -> VGroup:
        parts = VGroup()
        if glow:
            parts.add(Line(start, end, color=color).set_stroke(width=width * 2.8, opacity=0.14))
        parts.add(Line(start, end, color=color).set_stroke(width=width, opacity=opacity))
        parts.add(Line(start, end, color=TEXT).set_stroke(width=max(1, width * 0.12), opacity=0.22))
        self.add(parts)
        return parts

    def atom(self, pos: np.ndarray, radius=0.18, color=NUTMEG) -> VGroup:
        glow = Circle(radius=radius * 2.2, color=color).move_to(pos).set_fill(color, opacity=0.08).set_stroke(width=0)
        core = Dot(pos, radius=radius, color=color)
        return VGroup(glow, core)

    def vapor_cell(self, center=ORIGIN, width=4.4, height=1.4) -> VGroup:
        cell = RoundedRectangle(width=width, height=height, corner_radius=0.18)
        cell.move_to(center).set_fill("#303030", opacity=0.45).set_stroke(NUTMEG, width=2, opacity=0.75)
        vapor = VGroup()
        rng = np.random.default_rng(3)
        for _ in range(22):
            vapor.add(Dot(center + np.array([rng.uniform(-width * 0.42, width * 0.42), rng.uniform(-height * 0.28, height * 0.28), 0]), radius=0.025, color=SUBTEXT).set_opacity(0.42))
        self.add(cell, vapor)
        return VGroup(cell, vapor)

    def template_timeline(self) -> None:
        events = [
            ("spectra", "discrete colors", "1850s", NUTMEG),
            ("Bohr", "quantized orbits", "1913", NUTMEG),
            ("QM", "states + rules", "1920s", TEXT),
            ("laser cooling", "photons slow atoms", "1975+", CRIMSON),
            ("BEC", "matter wave", "1995", ROSE),
            ("clocks", "Hz-level references", "2000s", ORANGE),
            ("arrays", "programmable atoms", "today", CRIMSON),
        ]
        start = LEFT * 6.2 + DOWN * 0.95
        length = 12.4
        rail = Line(start, start + RIGHT * length, color=SUBTEXT).set_stroke(width=2.2, opacity=0.38)
        self.add(rail)

        def add_icon(kind: str, center: np.ndarray, color: ManimColor) -> VGroup:
            icon = VGroup()
            if kind == "spectra":
                icon.add(Rectangle(width=0.92, height=0.48, color=SUBTEXT).move_to(center).set_stroke(width=1.2, opacity=0.55))
                for j, c in enumerate([NUTMEG, CRIMSON, ORANGE, ROSE]):
                    icon.add(Line(center + LEFT * 0.32 + RIGHT * j * 0.2 + DOWN * 0.16, center + LEFT * 0.32 + RIGHT * j * 0.2 + UP * 0.16, color=c).set_stroke(width=2.2))
            elif kind == "Bohr":
                icon.add(Circle(radius=0.34, color=color).move_to(center).set_stroke(width=1.5, opacity=0.75))
                icon.add(Ellipse(width=1.02, height=0.38, color=color).move_to(center).rotate(0.4).set_stroke(width=1.3, opacity=0.55))
                icon.add(Dot(center + RIGHT * 0.34 + UP * 0.06, radius=0.045, color=ORANGE))
            elif kind == "QM":
                pts = [center + LEFT * 0.55 + RIGHT * (1.1 * t) + UP * (0.22 * sin(2 * tau * t)) for t in np.linspace(0, 1, 70)]
                icon.add(curve_from_points(pts, color, 2.4, 0.9))
                icon.add(Rectangle(width=1.12, height=0.58, color=SUBTEXT).move_to(center).set_stroke(width=1, opacity=0.25))
            elif kind == "laser cooling":
                icon.add(Line(center + LEFT * 0.55, center + LEFT * 0.08, color=CRIMSON).set_stroke(width=5, opacity=0.75))
                icon.add(Line(center + RIGHT * 0.55, center + RIGHT * 0.08, color=CRIMSON).set_stroke(width=5, opacity=0.75))
                icon.add(Dot(center, radius=0.105, color=NUTMEG))
                icon.add(Arrow(center + UP * 0.45, center + UP * 0.15, buff=0, color=ORANGE, stroke_width=3, max_tip_length_to_length_ratio=0.28))
            elif kind == "BEC":
                icon.add(Ellipse(width=1.0, height=0.52, color=color).move_to(center).set_fill(color, opacity=0.16).set_stroke(width=2, opacity=0.75))
                icon.add(Ellipse(width=0.52, height=0.26, color=TEXT).move_to(center).set_fill(TEXT, opacity=0.13).set_stroke(width=1, opacity=0.38))
            elif kind == "clocks":
                icon.add(Circle(radius=0.36, color=color).move_to(center).set_stroke(width=1.8, opacity=0.75))
                icon.add(Line(center, center + UP * 0.24, color=TEXT).set_stroke(width=2))
                icon.add(Line(center, center + RIGHT * 0.2 + DOWN * 0.08, color=TEXT).set_stroke(width=2))
                for a in np.linspace(0, tau, 8, endpoint=False):
                    icon.add(Dot(center + np.array([0.3 * cos(a), 0.3 * sin(a), 0]), radius=0.014, color=SUBTEXT))
            else:
                for ix in range(4):
                    for iy in range(3):
                        icon.add(Dot(center + np.array([(ix - 1.5) * 0.22, (iy - 1) * 0.22, 0]), radius=0.035, color=color))
                icon.add(RoundedRectangle(width=1.06, height=0.84, corner_radius=0.08, color=color).move_to(center).set_stroke(width=1.2, opacity=0.35))
            return icon

        for i, (name, note, year, color) in enumerate(events):
            x = start + RIGHT * (length * i / (len(events) - 1))
            self.add(Line(x + DOWN * 0.16, x + UP * 0.16, color=SUBTEXT).set_stroke(width=1.2, opacity=0.45))
            self.add(Dot(x, radius=0.065, color=color))
            icon_y = 1.15 if i % 2 else 0.15
            icon = add_icon(name, x + UP * icon_y, color)
            self.add(icon)
            display_name = "laser\ncooling" if name == "laser cooling" else name
            self.caption(display_name, x + UP * (icon_y + 0.62), 15, TEXT)
            self.caption(year, x + DOWN * 0.36, 14, SUBTEXT)
            if i in (0, 3, 6):
                self.caption(note, x + DOWN * 0.78, 13, SUBTEXT)
        sweep = VGroup(
            Dot(start, radius=0.1, color=ORANGE),
            Circle(radius=0.26, color=ORANGE).move_to(start).set_stroke(width=2.0, opacity=0.35),
        )
        sweep.add_updater(lambda m: m.move_to(start + RIGHT * length * self.phase.get_value()))
        self.add(sweep)
        self.caption("spectra -> quantum theory -> laser cooling -> quantum devices", DOWN * 3.15, 20, SUBTEXT)

    def template_scattering_rate(self) -> None:
        origin = LEFT * 5.35 + DOWN * 2.65
        width = 10.7
        height = 5.25
        self.axes("detuning delta / Gamma", "scattering rate / (Gamma/2)", origin=origin, width=width, height=height)

        def rate(delta: float, s_value: float) -> float:
            return s_value / (1 + s_value + (2 * delta) ** 2)

        def point(delta: float, y: float) -> np.ndarray:
            return origin + RIGHT * ((delta + 5.0) / 10.0 * width) + UP * (y * height)

        for delta, label in [(-2, "-2"), (0, "0"), (2, "+2")]:
            x = point(delta, 0)
            self.add(Line(x + DOWN * 0.07, x + UP * 0.07, color=SUBTEXT).set_stroke(width=1.0, opacity=0.5))
            self.caption(label, x + DOWN * 0.24, 13, SUBTEXT)
        self.add(DashedLine(point(0, 0.0), point(0, 0.96), color=SUBTEXT).set_stroke(width=1.4, opacity=0.45))
        self.caption("resonance", point(0, 0.98) + UP * 0.12, 15, SUBTEXT)

        low_s = 0.12
        low_curve = curve_from_points([point(d, rate(d, low_s)) for d in np.linspace(-5, 5, 220)], NUTMEG, 3, 0.62)
        self.add(low_curve)
        self.caption("low intensity", point(-3.35, rate(-3.35, low_s)) + UP * 0.28, 15, NUTMEG)

        def current_s() -> float:
            return 0.12 + 7.5 * self.phase.get_value()

        def active_curve() -> VMobject:
            s_value = current_s()
            return curve_from_points([point(d, rate(d, s_value)) for d in np.linspace(-5, 5, 240)], CRIMSON, 4.2, 0.96)

        self.add(always_redraw(active_curve))
        s_label = always_redraw(lambda: text_mob(f"s = I / Isat = {current_s():.1f}", 20, ORANGE).move_to(RIGHT * 3.25 + UP * 2.25))
        self.add(s_label)

        detuning = -1.55
        self.add(DashedLine(point(detuning, 0), point(detuning, 0.72), color=ORANGE).set_stroke(width=2, opacity=0.72))
        operating_dot = always_redraw(lambda: Dot(point(detuning, rate(detuning, current_s())), radius=0.085, color=ORANGE))
        self.add(operating_dot)
        self.caption("red detuned cooling light", point(detuning, 0.75) + LEFT * 0.55, 16, ORANGE)
        self.add(DoubleArrow(point(-0.5, 0.47), point(0.5, 0.47), buff=0, color=SUBTEXT, stroke_width=2.2, max_tip_length_to_length_ratio=0.12))
        self.caption("natural linewidth scale", point(0, 0.53) + UP * 0.12, 15, SUBTEXT)
        self.caption("higher intensity raises the rate, then power broadens the line", DOWN * 3.18, 20, SUBTEXT)

    def template_doppler_cooling(self) -> None:
        center_y = -0.2
        left_source = LEFT * 6.0 + UP * center_y
        right_source = RIGHT * 6.0 + UP * center_y
        self.laser(left_source, RIGHT * 4.9 + UP * center_y, CRIMSON, 4.5, opacity=0.38)
        self.laser(right_source, LEFT * 4.9 + UP * center_y, CRIMSON, 9.5, opacity=0.82)
        self.add(Arrow(left_source + RIGHT * 0.2, left_source + RIGHT * 1.15, buff=0, color=CRIMSON, stroke_width=3.2, max_tip_length_to_length_ratio=0.22))
        self.add(Arrow(right_source + LEFT * 0.2, right_source + LEFT * 1.15, buff=0, color=CRIMSON, stroke_width=4.2, max_tip_length_to_length_ratio=0.22))

        atom = self.atom(LEFT * 0.75 + UP * center_y, 0.24)
        self.add(atom)
        atom.add_updater(lambda m: m.move_to(LEFT * (0.75 - 0.95 * self.phase.get_value()) + UP * center_y))
        v_arrow = always_redraw(lambda: Arrow(
            atom.get_center() + DOWN * 0.58,
            atom.get_center() + DOWN * 0.58 + RIGHT * (1.05 - 0.55 * self.phase.get_value()),
            buff=0,
            color=TEXT,
            stroke_width=3.6,
            max_tip_length_to_length_ratio=0.22,
        ))
        force_arrow = always_redraw(lambda: Arrow(
            atom.get_center() + UP * 0.6,
            atom.get_center() + UP * 0.6 + LEFT * (1.35 - 0.45 * self.phase.get_value()),
            buff=0,
            color=ORANGE,
            stroke_width=5,
            max_tip_length_to_length_ratio=0.2,
        ))
        self.add(v_arrow, force_arrow)
        self.caption("v", LEFT * 0.18 + DOWN * 0.88, 17, TEXT)
        self.caption("damping force", LEFT * 1.45 + UP * 0.98, 17, ORANGE)

        axis_start = LEFT * 4.4 + UP * 2.45
        axis_len = 8.8
        self.add(Line(axis_start, axis_start + RIGHT * axis_len, color=SUBTEXT).set_stroke(width=1.5, opacity=0.55))
        resonance_x = axis_start + RIGHT * 6.35
        self.add(Line(resonance_x + DOWN * 0.36, resonance_x + UP * 0.36, color=TEXT).set_stroke(width=1.8, opacity=0.7))
        self.caption("atomic resonance", resonance_x + UP * 0.64, 16, TEXT)

        def detuning_x(delta: float) -> np.ndarray:
            return axis_start + RIGHT * ((delta + 4.0) / 5.6 * axis_len)

        def doppler_shift() -> float:
            return 1.05 * (1 - 0.55 * self.phase.get_value())

        base_delta = -1.75
        co_dot = always_redraw(lambda: Dot(detuning_x(base_delta - doppler_shift()), radius=0.075, color=NUTMEG))
        counter_dot = always_redraw(lambda: Dot(detuning_x(base_delta + doppler_shift()), radius=0.095, color=ORANGE))
        self.add(co_dot, counter_dot)
        self.caption("co-prop beam: farther red", detuning_x(-3.2) + DOWN * 0.55, 15, NUTMEG)
        self.caption("opposing beam: closer", detuning_x(-0.95) + DOWN * 0.55, 15, ORANGE)

        bar_base = RIGHT * 4.55 + DOWN * 2.1
        self.caption("scatter rate", bar_base + UP * 1.28, 16, SUBTEXT)
        for xoff, color, label, scale in [(-0.45, NUTMEG, "with v", 0.38), (0.45, ORANGE, "against v", 1.0)]:
            outline = Rectangle(width=0.33, height=1.25, color=SUBTEXT).move_to(bar_base + RIGHT * xoff + UP * 0.55)
            outline.set_stroke(width=1, opacity=0.35)
            self.add(outline)
            fill = always_redraw(lambda xoff=xoff, color=color, scale=scale: Rectangle(
                width=0.28,
                height=0.16 + (1.0 - 0.45 * self.phase.get_value()) * scale,
                color=color,
            ).set_fill(color, opacity=0.68).set_stroke(width=0).align_to(outline, DOWN).shift(RIGHT * xoff * 0 + UP * 0.02).move_to(
                bar_base + RIGHT * xoff + UP * (0.08 + (0.16 + (1.0 - 0.45 * self.phase.get_value()) * scale) / 2)
            ))
            self.add(fill)
            self.caption(label, bar_base + RIGHT * xoff + DOWN * 0.25, 12, color)
        self.caption("red detuning turns Doppler shift into velocity damping", DOWN * 3.16, 20, SUBTEXT)

    def template_rb87_levels(self) -> None:
        x0 = -3.4
        x1 = 4.3
        ground = [(-2.55, "F=1"), (-1.82, "F=2")]
        excited = [(0.95, "F'=0"), (1.23, "F'=1"), (1.58, "F'=2"), (2.10, "F'=3")]
        for y, lab in ground:
            line = Line(LEFT * 2.0 + UP * y, RIGHT * 3.35 + UP * y, color=TEXT).set_stroke(width=2.8, opacity=0.9)
            self.add(line)
            self.caption(lab, RIGHT * 3.75 + UP * y, 18, TEXT)
        for y, lab in excited:
            line = Line(LEFT * 2.0 + UP * y, RIGHT * 3.35 + UP * y, color=TEXT).set_stroke(width=2.1, opacity=0.72)
            self.add(line)
            self.caption(lab, RIGHT * 3.75 + UP * y, 17, TEXT)
        self.caption("5S1/2", LEFT * 3.05 + DOWN * 2.18, 19, SUBTEXT)
        self.caption("5P3/2", LEFT * 3.05 + UP * 1.62, 19, SUBTEXT)

        split = DoubleArrow(LEFT * 1.15 + DOWN * 2.55, LEFT * 1.15 + DOWN * 1.82, buff=0, color=SUBTEXT, stroke_width=2, max_tip_length_to_length_ratio=0.24)
        self.add(split)
        self.caption("6.835 GHz", LEFT * 0.45 + DOWN * 2.2, 15, SUBTEXT)

        cooling = Arrow(RIGHT * 0.82 + DOWN * 1.72, RIGHT * 0.82 + UP * 1.98, buff=0, color=CRIMSON, stroke_width=6, max_tip_length_to_length_ratio=0.09)
        repump = Arrow(LEFT * 0.82 + DOWN * 2.45, LEFT * 0.82 + UP * 1.47, buff=0, color=ORANGE, stroke_width=5, max_tip_length_to_length_ratio=0.09)
        off_res = DashedLine(RIGHT * 1.38 + DOWN * 1.72, RIGHT * 1.38 + UP * 1.47, color=ROSE).set_stroke(width=3, opacity=0.58)
        self.add(cooling, repump, off_res)
        self.caption("cooling", RIGHT * 1.53 + UP * 0.25, 18, CRIMSON)
        self.caption("repump", LEFT * 1.52 + DOWN * 0.28, 18, ORANGE)
        self.caption("weak off-resonant leak", RIGHT * 2.45 + DOWN * 0.2, 15, ROSE)

        decay1 = CurvedArrow(RIGHT * 1.22 + UP * 1.78, RIGHT * 1.65 + DOWN * 1.62, color=SUBTEXT, radius=-4.5)
        decay2 = CurvedArrow(LEFT * 0.55 + UP * 1.34, LEFT * 1.55 + DOWN * 2.35, color=SUBTEXT, radius=4.8)
        decay3 = CurvedArrow(LEFT * 0.95 + UP * 1.34, LEFT * 0.25 + DOWN * 1.62, color=SUBTEXT, radius=-4.5)
        for decay in [decay1, decay2, decay3]:
            decay.set_stroke(width=2.1, opacity=0.55)
            self.add(decay)
        self.caption("spontaneous decay", LEFT * 3.05 + DOWN * 0.35, 15, SUBTEXT)
        self.caption("cooling: F=2 -> F'=3     repump: F=1 -> F'=2     F=1 is dark to cooling light", DOWN * 3.16, 18, SUBTEXT)

    def template_lasing_chain(self) -> None:
        atoms = VGroup()
        for i in range(5):
            a = self.atom(LEFT * 4.6 + RIGHT * i * 0.55 + UP * (0.35 * sin(i)), 0.12, NUTMEG)
            atoms.add(a)
        self.add(atoms)
        for x in [-1.7, 2.2]:
            mirror = Rectangle(width=0.12, height=2.4, color=NUTMEG).move_to(RIGHT * x)
            mirror.set_fill(NUTMEG, opacity=0.3)
            self.add(mirror)
        beam = self.laser(LEFT * 1.7, RIGHT * 5.5, CRIMSON, 8)
        loop = CurvedArrow(RIGHT * 2.0 + UP * 1.25, LEFT * 1.45 + UP * 1.25, color=ROSE)
        self.add(loop)
        self.caption("stimulated emission", LEFT * 3.6 + DOWN * 1.35, 18)
        self.caption("resonator feedback", UP * 1.75, 18, ROSE)
        self.caption("narrowband tunable output", RIGHT * 3.6 + DOWN * 1.35, 18, CRIMSON)
        beam.add_updater(lambda m: m.set_opacity(0.65 + 0.25 * sin(tau * self.phase.get_value()) ** 2))

    def template_ecl_feedback(self) -> None:
        chip = RoundedRectangle(width=2.0, height=1.1, corner_radius=0.12).move_to(LEFT * 3.8)
        chip.set_fill(NUTMEG, opacity=0.28).set_stroke(NUTMEG, width=2)
        filt = Rectangle(width=0.25, height=1.75, color=ROSE).move_to(LEFT * 0.95).rotate(-0.24)
        filt.set_fill(ROSE, opacity=0.28)
        spec = self.spectrum(RIGHT * 3.0 + DOWN * 0.7, narrowed=True)
        self.add(chip, filt, spec)
        self.laser(LEFT * 2.75, RIGHT * 5.25, CRIMSON, 7)
        self.add(CurvedArrow(LEFT * 0.75 + UP * 1.15, LEFT * 3.1 + UP * 0.75, color=ORANGE))
        self.caption("gain chip", LEFT * 3.8 + DOWN * 1.05, 18)
        self.caption("wavelength selective feedback", LEFT * 1.3 + UP * 1.8, 18, ORANGE)
        self.caption("narrowed spectrum", RIGHT * 3.0 + DOWN * 2.35, 18)

    def spectrum(self, center: np.ndarray, narrowed=False) -> VGroup:
        axis = Line(center + LEFT * 1.8, center + RIGHT * 1.8, color=SUBTEXT).set_stroke(width=1.3, opacity=0.5)
        peaks = VGroup(axis)
        widths = [0.35, 0.16, 0.08] if narrowed else [0.7, 0.45, 0.3]
        xs = [-0.7, 0, 0.7] if not narrowed else [0]
        for i, x0 in enumerate(xs):
            pts = []
            for x in np.linspace(-1.5, 1.5, 80):
                y = gaussian(x, x0, widths[min(i, len(widths) - 1)], 1.0)
                pts.append(center + RIGHT * x + UP * y)
            peaks.add(curve_from_points(pts, CRIMSON if narrowed else NUTMEG, 3, 0.9))
        return peaks

    def template_mode_competition(self) -> None:
        self.axes("optical frequency", "relative selection")
        origin = LEFT * 4.8 + DOWN * 2.45
        width = 9.5
        height = 4.8
        gain = self.plot_curve(lambda x: 0.12 + 0.72 * gaussian(x, -0.08, 0.72), -1.8, 1.8, color=NUTMEG, stroke=4, opacity=0.8)
        def feedback_curve() -> VMobject:
            pts = []
            center = -0.42 + 0.86 * self.phase.get_value()
            for x in np.linspace(-1.8, 1.8, 180):
                xn = (x + 1.8) / 3.6
                y = 0.05 + 0.92 * gaussian(x, center, 0.18)
                pts.append(origin + RIGHT * (xn * width) + UP * (y * height))
            return curve_from_points(pts, ROSE, 4, 0.85)

        feedback = always_redraw(
            feedback_curve
        )
        self.add(feedback)
        modes = VGroup()
        mode_xs = np.linspace(-1.35, 1.35, 8)
        for x in mode_xs:
            xn = (x + 1.8) / 3.6
            line = Line(origin + RIGHT * (xn * width) + UP * 0.08, origin + RIGHT * (xn * width) + UP * 3.95, color=SUBTEXT)
            line.set_stroke(width=2, opacity=0.36)
            modes.add(line)
        self.add(modes)
        winners = VGroup()
        for start, end, offset in [(-0.58, -0.27, 0.0), (0.20, 0.53, 0.5)]:
            xn0 = (start + 1.8) / 3.6
            xn1 = (end + 1.8) / 3.6
            arrow = Arrow(
                origin + RIGHT * (xn0 * width) + UP * (4.05 + offset * 0.18),
                origin + RIGHT * (xn1 * width) + UP * (4.05 + offset * 0.18),
                buff=0,
                color=ORANGE,
                stroke_width=4,
                max_tip_length_to_length_ratio=0.18,
            )
            winners.add(arrow)
        self.add(winners)
        hop = DashedLine(origin + RIGHT * 5.0 + UP * 0.15, origin + RIGHT * 5.0 + UP * 4.35, color=ORANGE)
        hop.set_stroke(width=2, opacity=0.75)
        self.add(hop)
        self.caption("gain envelope", LEFT * 2.25 + UP * 2.55, 18, NUTMEG)
        self.caption("feedback peak", RIGHT * 2.9 + UP * 2.8, 18, ROSE)
        self.caption("mode hop", origin + RIGHT * 5.35 + UP * 4.5, 18, ORANGE)
        self.caption("another cavity mode wins when overlap changes", DOWN * 3.15, 19, SUBTEXT)
        gain.add_updater(lambda m: m.set_opacity(0.65 + 0.2 * sin(pi * self.phase.get_value()) ** 2))
        modes.add_updater(lambda m: m.set_stroke(opacity=0.3 + 0.22 * sin(tau * self.phase.get_value()) ** 2))

    def template_current_temp(self) -> None:
        self.axes("control setting", "frequency / power")
        origin = LEFT * 4.8 + DOWN * 2.45
        self.plot_curve(lambda x: 0.18 + 0.18 * (x + 1) + 0.04 * sin(8 * x), -1, 1, color=CRIMSON)
        pts = []
        for x in np.linspace(-1, 1, 160):
            y = 0.22 + 0.48 * ((x + 1) / 2)
            if x > 0.18:
                y += 0.18
            pts.append(origin + RIGHT * ((x + 1) / 2 * 9.5) + UP * (y * 4.8))
        self.add(curve_from_points(pts, ORANGE, 4))
        hop_x = origin + RIGHT * 5.65
        self.add(DashedLine(hop_x + UP * 0.2, hop_x + UP * 4.3, color=ORANGE).set_stroke(width=2, opacity=0.7))
        self.caption("current: fast, small range", RIGHT * 2.5 + UP * 2.5, 18, CRIMSON)
        self.caption("temperature: slow, wider range", RIGHT * 2.5 + UP * 2.05, 18, ORANGE)
        self.caption("mode hop", hop_x + UP * 4.55, 18, ORANGE)

    def template_tuning_map(self) -> None:
        origin = LEFT * 4.7 + DOWN * 2.6
        w, h = 9.4, 5.1
        self.add(Rectangle(width=w, height=h, color=SUBTEXT).move_to(origin + RIGHT * w / 2 + UP * h / 2).set_stroke(width=1.4, opacity=0.45))
        for i in range(7):
            x = origin + RIGHT * (w * i / 6)
            boundary = curve_from_points([x + UP * y + RIGHT * (0.35 * sin(y * 1.4 + i)) for y in np.linspace(0.2, h - 0.2, 30)], ROSE, 2, 0.6)
            self.add(boundary)
        for x, y in [(2.0, 1.0), (4.2, 3.5), (7.0, 2.2)]:
            reg = RoundedRectangle(width=1.7, height=0.72, corner_radius=0.1).move_to(origin + RIGHT * x + UP * y)
            reg.set_fill(CRIMSON, opacity=0.24).set_stroke(CRIMSON, width=1.5)
            self.add(reg)
        marker = Dot(origin + RIGHT * 6.5 + UP * 2.7, radius=0.12, color=ORANGE)
        self.add(marker)
        marker.add_updater(lambda m: m.move_to(origin + RIGHT * (5.3 + 1.2 * self.phase.get_value()) + UP * (2.0 + 0.7 * self.phase.get_value())))
        self.caption("current", origin + RIGHT * w / 2 + DOWN * 0.38, 18)
        self.caption("temperature", origin + LEFT * 0.5 + UP * h / 2, 18)
        self.caption("selected spectroscopy start", RIGHT * 2.25 + UP * 2.75, 18, ORANGE)

    def template_absorption_cell(self) -> None:
        self.vapor_cell(LEFT * 1.8 + UP * 0.65)
        self.laser(LEFT * 6.2 + UP * 0.65, LEFT * 4.0 + UP * 0.65, CRIMSON, 8)
        out = self.laser(RIGHT * 0.4 + UP * 0.65, RIGHT * 4.9 + UP * 0.65, CRIMSON, 8)
        out.set_opacity(0.52)
        self.caption("I0", LEFT * 5.35 + UP * 1.15, 18, CRIMSON)
        self.caption("It", RIGHT * 3.1 + UP * 1.15, 18, CRIMSON)
        self.axes("laser frequency", "transmission", origin=LEFT * 5.3 + DOWN * 3.05, width=10.2, height=2.4)
        self.plot_curve(lambda x: 0.78 - 0.45 * gaussian(x, 0, 0.25), -1.8, 1.8, origin=LEFT * 5.3 + DOWN * 3.05, width=10.2, height=2.4, color=ORANGE)
        scan = Dot(LEFT * 5.3 + DOWN * 3.05, radius=0.08, color=TEXT)
        scan.add_updater(lambda m: m.move_to(LEFT * 5.3 + DOWN * 3.05 + RIGHT * 10.2 * self.phase.get_value() + UP * 2.4 * (0.78 - 0.45 * gaussian(-1.8 + 3.6 * self.phase.get_value(), 0, 0.25))))
        self.add(scan)

    def template_line_broadening(self) -> None:
        self.axes("frequency", "absorption")
        origin = LEFT * 4.8 + DOWN * 2.45
        natural = self.plot_curve(lambda x: gaussian(x, 0, 0.08, 0.95), -1.5, 1.5, color=NUTMEG)
        doppler = self.plot_curve(lambda x: gaussian(x, 0, 0.55, 0.72), -1.5, 1.5, color=CRIMSON)
        coll = self.plot_curve(lambda x: 0.86 * gaussian(x, 0, 0.65, 0.72), -1.5, 1.5, color=ORANGE, opacity=0.72)
        self.caption("natural", origin + RIGHT * 6.2 + UP * 4.0, 18, NUTMEG)
        self.caption("thermal Doppler envelope", origin + RIGHT * 6.8 + UP * 2.9, 18, CRIMSON)
        self.caption("small collisional broadening", origin + RIGHT * 7.2 + UP * 2.25, 18, ORANGE)
        doppler.add_updater(lambda m: m.set_stroke(opacity=0.45 + 0.5 * self.phase.get_value()))
        coll.add_updater(lambda m: m.set_stroke(opacity=0.1 + 0.7 * self.phase.get_value()))
        natural.add_updater(lambda m: m.set_stroke(opacity=1 - 0.3 * self.phase.get_value()))

    def template_pump_probe(self) -> None:
        self.vapor_cell(ORIGIN, 5.2, 1.35)
        self.laser(LEFT * 6.1, RIGHT * 6.1, CRIMSON, 7)
        self.laser(RIGHT * 6.1 + UP * 0.35, LEFT * 6.1 + UP * 0.35, ORANGE, 5)
        positions = [LEFT * 1.7 + DOWN * 1.6, ORIGIN + DOWN * 1.6, RIGHT * 1.7 + DOWN * 1.6]
        labs = ["v < 0", "v = 0", "v > 0"]
        for pos, lab in zip(positions, labs):
            a = self.atom(pos, 0.15, NUTMEG)
            self.add(a)
            self.caption(lab, pos + DOWN * 0.45, 17)
        high = SurroundingRectangle(VGroup(*[m for m in self.mobjects[-6:]]), color=ORANGE, buff=0.15)
        high.set_stroke(width=2, opacity=0)
        high.add_updater(lambda m: m.set_opacity(0.8 * sin(pi * self.phase.get_value()) ** 2))
        self.add(high)
        self.caption("pump and probe select velocity classes", DOWN * 2.85, 19, SUBTEXT)

    def template_crossover(self) -> None:
        self.axes("laser frequency", "signal")
        for mu, lab in [(-0.55, "A"), (0.55, "B")]:
            self.plot_curve(lambda x, m=mu: 0.15 + 0.55 * gaussian(x, m, 0.1), -1.3, 1.3, color=NUTMEG)
            self.caption(f"transition {lab}", LEFT * 0.5 + RIGHT * (mu * 2.8) + UP * 2.15, 17, NUTMEG)
        cross = self.plot_curve(lambda x: 0.1 + 0.42 * gaussian(x, 0, 0.09), -1.3, 1.3, color=ORANGE)
        cross.add_updater(lambda m: m.set_stroke(opacity=0.2 + 0.8 * self.phase.get_value()))
        self.caption("moving class sees pump on A and probe on B", DOWN * 2.9, 18)

    def template_double_pass(self) -> None:
        cell = self.vapor_cell(ORIGIN, 5.6, 1.35)
        self.laser(LEFT * 6.2 + UP * 0.25, RIGHT * 6.2 + UP * 0.25, CRIMSON, 6)
        good = self.laser(RIGHT * 6.2 + DOWN * 0.05, LEFT * 6.2 + DOWN * 0.05, ORANGE, 5)
        bad = Line(RIGHT * 6.1 + DOWN * 1.25, LEFT * 6.1 + UP * 0.95, color=ROSE).set_stroke(width=4, opacity=0.55)
        self.add(bad)
        self.caption("good overlap through cell", DOWN * 1.55 + LEFT * 2.2, 18, ORANGE)
        self.caption("bad return crosses only once", DOWN * 2.25 + RIGHT * 2.3, 18, ROSE)
        cell.add_updater(lambda m: m.set_opacity(0.82 + 0.12 * sin(tau * self.phase.get_value()) ** 2))

    def template_signal_buildup(self) -> None:
        self.axes("frequency", "absorption")
        origin = LEFT * 4.8 + DOWN * 2.45
        self.plot_curve(lambda x: 0.12 + 0.66 * gaussian(x, 0, 0.72), -1.6, 1.6, color=NUTMEG, stroke=4, opacity=0.6)
        narrow = VGroup()
        for mu in [-0.65, 0, 0.65]:
            narrow.add(self.plot_curve(lambda x, m=mu: 0.12 + 0.66 * gaussian(x, 0, 0.72) + 0.2 * gaussian(x, m, 0.06), -1.6, 1.6, color=ORANGE, stroke=3, opacity=0))
        narrow.add_updater(lambda m: m.set_opacity(self.phase.get_value()))
        self.add(narrow)
        self.caption("pump off: broad Doppler trace", origin + RIGHT * 6.4 + UP * 3.8, 18, NUTMEG)
        self.caption("pump on: narrow features appear", origin + RIGHT * 7.0 + UP * 3.2, 18, ORANGE)

    def template_sidebands(self) -> None:
        self.axes("frequency", "absorption")
        self.plot_curve(lambda x: 0.75 * gaussian(x, 0, 0.32), -1.7, 1.7, color=NUTMEG, stroke=4, opacity=0.55)
        group = VGroup()
        for offset, color, size in [(-0.42, ROSE, 0.09), (0, CRIMSON, 0.16), (0.42, ROSE, 0.09)]:
            line = Line(DOWN * 2.55, DOWN * 0.6, color=color).set_stroke(width=5 if offset == 0 else 3)
            line.shift(RIGHT * offset)
            group.add(line)
        group.add_updater(lambda m: m.move_to(LEFT * 3.2 + RIGHT * 6.4 * self.phase.get_value() + DOWN * 1.58))
        self.add(group)
        self.caption("carrier", DOWN * 3.0, 18, CRIMSON)
        self.caption("FM sidebands", RIGHT * 2.6 + UP * 2.35, 18, ROSE)

    def template_lockin_mixing(self) -> None:
        blocks = self.block_chain(["detector", "mixer", "low-pass", "output"], y=0.2)
        ref = RoundedRectangle(width=1.4, height=0.65, corner_radius=0.08).move_to(DOWN * 1.55 + LEFT * 1.5)
        ref.set_fill(PANEL, opacity=1).set_stroke(ORANGE, width=2)
        self.add(ref, text_mob("reference", 18, TEXT).move_to(ref))
        self.add(Arrow(ref.get_top(), blocks[1].get_bottom(), color=ORANGE, buff=0.12, stroke_width=4))
        self.signal_trace(LEFT * 5.7 + UP * 2.05, "detector signal", CRIMSON, high_freq=True)
        self.signal_trace(RIGHT * 2.1 + UP * 2.05, "filtered output", ORANGE, high_freq=False)

    def block_chain(self, names: list[str], y=0) -> VGroup:
        blocks = VGroup()
        for i, name in enumerate(names):
            box = RoundedRectangle(width=1.55, height=0.82, corner_radius=0.1).move_to(LEFT * 4.8 + RIGHT * i * 3.0 + UP * y)
            box.set_fill("#2d2d2d", opacity=1).set_stroke(NUTMEG if i == 0 else CRIMSON, width=1.7)
            blocks.add(box)
            self.add(box, text_mob(name, 18, TEXT).move_to(box))
            if i:
                self.add(Arrow(blocks[i - 1].get_right(), box.get_left(), buff=0.12, color=SUBTEXT, stroke_width=3))
        return blocks

    def signal_trace(self, center: np.ndarray, label: str, color: ManimColor, high_freq=False) -> VMobject:
        pts = []
        for t in np.linspace(0, 1, 120):
            y = 0.25 * sin(tau * (8 if high_freq else 1.2) * t) * (0.45 if not high_freq else 1)
            if high_freq:
                y += 0.22 * sin(tau * 1.2 * t)
            pts.append(center + RIGHT * (t * 2.4) + UP * y)
        curve = curve_from_points(pts, color, 2.8)
        self.add(curve)
        self.caption(label, center + RIGHT * 1.2 + DOWN * 0.55, 16, color)
        return curve

    def template_error_signal(self) -> None:
        self.axes("frequency", "signal")
        self.plot_curve(lambda x: 0.72 - 0.48 * gaussian(x, 0, 0.32), -1.4, 1.4, color=NUTMEG, stroke=4)
        err = self.plot_curve(lambda x: 0.5 + 0.5 * x * exp(-2.7 * x * x), -1.4, 1.4, color=ORANGE, stroke=4)
        dot = Dot(color=TEXT, radius=0.08)
        dot.add_updater(lambda m: m.move_to(LEFT * 4.8 + DOWN * 2.45 + RIGHT * (4.75 + 0.45 * sin(tau * self.phase.get_value())) + UP * 3.1))
        self.add(dot)
        self.caption("dither samples slope", LEFT * 2.3 + UP * 2.4, 18, SUBTEXT)
        self.caption("dispersive zero crossing", RIGHT * 2.6 + DOWN * 1.2, 18, ORANGE)

    def template_feedback_loop(self) -> None:
        names = ["laser", "cell", "PD", "lock-in", "servo", "actuator"]
        blocks = self.block_chain(names, y=0.1)
        self.add(CurvedArrow(blocks[-1].get_top(), blocks[0].get_top(), color=ORANGE, radius=8.8))
        disturb = Arrow(LEFT * 5.0 + UP * 2.45, blocks[0].get_top(), color=ROSE, stroke_width=4)
        self.add(disturb)
        self.caption("frequency disturbance", LEFT * 3.8 + UP * 2.75, 18, ROSE)
        corr = Dot(blocks[-1].get_center(), radius=0.09, color=ORANGE)
        corr.add_updater(lambda m: m.move_to(blocks[-1].get_center() + LEFT * 14.9 * self.phase.get_value()))
        self.add(corr)

    def template_phase_rotation(self) -> None:
        center = ORIGIN + DOWN * 0.25
        self.add(Line(center + LEFT * 2.2, center + RIGHT * 2.2, color=SUBTEXT), Line(center + DOWN * 2.2, center + UP * 2.2, color=SUBTEXT))
        self.caption("I", center + RIGHT * 2.45, 20)
        self.caption("Q", center + UP * 2.45, 20)
        vec = Arrow(center, center + RIGHT * 1.6, color=ORANGE, buff=0, stroke_width=6)
        vec.add_updater(lambda m: m.become(Arrow(center, center + 1.65 * np.array([cos(tau * self.phase.get_value()), sin(tau * self.phase.get_value()), 0]), color=ORANGE, buff=0, stroke_width=6)))
        self.add(vec)
        best = Line(center, center + np.array([1.2, 1.2, 0]), color=CRIMSON).set_stroke(width=3)
        self.add(best)
        self.caption("best phase", center + RIGHT * 2.2 + UP * 1.55, 18, CRIMSON)

    def template_gaussian_match(self) -> None:
        fiber = Circle(radius=0.95, color=NUTMEG).move_to(RIGHT * 3.2).set_stroke(width=3).set_fill(NUTMEG, opacity=0.08)
        self.add(fiber)
        self.caption("PM fiber mode", RIGHT * 3.2 + DOWN * 1.3, 18)
        mode = self.gaussian_blob(LEFT * 2.8, 1.45, 0.65, CRIMSON)
        mode.add_updater(lambda m: m.become(self.gaussian_blob(LEFT * (2.8 - 6.0 * self.phase.get_value()) + RIGHT * 3.2, 1.45 - 0.5 * self.phase.get_value(), 0.65 - 0.2 * self.phase.get_value(), CRIMSON, add=False)))
        self.add(mode)
        bar = self.power_bar(DOWN * 2.55, "coupling efficiency")
        bar[1].add_updater(lambda m: m.stretch_to_fit_width(4.9 * self.phase.get_value()).align_to(bar[0], LEFT))

    def gaussian_blob(self, center: np.ndarray, width: float, height: float, color: ManimColor, add=True) -> VGroup:
        blob = Ellipse(width=width, height=height, color=color).move_to(center)
        blob.set_fill(color, opacity=0.18).set_stroke(color, width=2.2, opacity=0.8)
        inner = Ellipse(width=width * 0.52, height=height * 0.52, color=color).move_to(center)
        inner.set_fill(color, opacity=0.22).set_stroke(width=0)
        group = VGroup(blob, inner)
        if add:
            self.add(group)
        return group

    def power_bar(self, pos: np.ndarray, label: str) -> VGroup:
        frame = Rectangle(width=5.0, height=0.28, color=SUBTEXT).move_to(pos).set_stroke(width=1, opacity=0.55)
        fill = Rectangle(width=0.05, height=0.24).move_to(frame.get_left() + RIGHT * 0.025)
        fill.set_fill(ORANGE, opacity=0.82).set_stroke(width=0)
        self.add(frame, fill)
        self.caption(label, pos + UP * 0.42, 17)
        return VGroup(frame, fill)

    def template_pbs_waveplate(self) -> None:
        hwp = Rectangle(width=0.18, height=1.35, color=NUTMEG).move_to(LEFT * 1.8).rotate(0.45)
        pbs = Square(side_length=1.0, color=SUBTEXT).move_to(RIGHT * 0.35).rotate(PI / 4).set_fill("#303030", opacity=0.45)
        self.add(hwp, pbs)
        self.laser(LEFT * 5.4, LEFT * 2.2, CRIMSON, 7)
        trans = self.laser(RIGHT * 0.95, RIGHT * 5.2, CRIMSON, 7)
        refl = self.laser(RIGHT * 0.35 + UP * 0.85, RIGHT * 0.35 + UP * 3.0, ORANGE, 7)
        trans.add_updater(lambda m: m.set_opacity(0.25 + 0.7 * cos(pi * self.phase.get_value()) ** 2))
        refl.add_updater(lambda m: m.set_opacity(0.25 + 0.7 * sin(pi * self.phase.get_value()) ** 2))
        hwp.add_updater(lambda m: m.rotate(0.02, about_point=m.get_center()))
        self.caption("transmitted", RIGHT * 3.2 + DOWN * 0.55, 18, CRIMSON)
        self.caption("reflected", RIGHT * 1.2 + UP * 2.65, 18, ORANGE)

    def template_pm_axes(self) -> None:
        fiber = Circle(radius=1.35, color=NUTMEG).move_to(ORIGIN).set_stroke(width=3).set_fill(NUTMEG, opacity=0.07)
        self.add(fiber)
        self.add(Line(LEFT * 1.2, RIGHT * 1.2, color=CRIMSON).set_stroke(width=4), Line(DOWN * 1.2, UP * 1.2, color=ORANGE).set_stroke(width=4))
        self.caption("slow axis", RIGHT * 2.1, 18, CRIMSON)
        self.caption("fast axis", UP * 1.75, 18, ORANGE)
        vec = Arrow(ORIGIN, RIGHT * 1.2, color=TEXT, stroke_width=5, buff=0)
        vec.add_updater(lambda m: m.become(Arrow(ORIGIN, np.array([1.2 * cos(0.9 * self.phase.get_value()), 1.2 * sin(0.9 * self.phase.get_value()), 0]), color=TEXT, stroke_width=5, buff=0)))
        self.add(vec)
        self.caption("aligned launch stays stable; mixed launch projects onto both axes", DOWN * 2.75, 18)

    def template_fiber_alignment(self) -> None:
        centers = [LEFT * 4.2 + UP * 0.95, LEFT * 1.4 + UP * 0.95, RIGHT * 1.4 + UP * 0.95, RIGHT * 4.2 + UP * 0.95]
        labs = ["x error", "y error", "angle x", "angle y"]
        for i, (c, lab) in enumerate(zip(centers, labs)):
            self.add(Circle(radius=0.58, color=NUTMEG).move_to(c).set_stroke(width=2))
            blob = self.gaussian_blob(c + np.array([0.45 if i == 0 else 0, 0.38 if i == 1 else 0, 0]), 1.0, 0.55, CRIMSON, add=False)
            if i >= 2:
                blob.rotate(0.55 if i == 2 else -0.55)
            self.add(blob)
            self.caption(lab, c + DOWN * 1.0, 17)
        bar = self.power_bar(DOWN * 2.35, "overlap drops with each error")
        bar[1].set_width(2.2).align_to(bar[0], LEFT)

    def template_hill_climb(self) -> None:
        grid = VGroup()
        origin = LEFT * 3.2 + DOWN * 2.4
        for r in [0.8, 1.4, 2.0, 2.6]:
            grid.add(Ellipse(width=r * 2.1, height=r * 1.35, color=SUBTEXT).move_to(ORIGIN).set_stroke(width=1, opacity=0.22))
        self.add(grid)
        path = [LEFT * 3.0 + DOWN * 1.9, LEFT * 2.2 + DOWN * 1.1, LEFT * 1.4 + DOWN * 0.55, LEFT * 0.55 + DOWN * 0.15, ORIGIN]
        self.add(curve_from_points(path, ORANGE, 3))
        marker = Dot(path[0], radius=0.12, color=ORANGE)
        marker.add_updater(lambda m: m.move_to(path[min(int(self.phase.get_value() * (len(path) - 1)), len(path) - 1)]))
        self.add(marker)
        self.caption("coupled power landscape", UP * 2.65, 19)
        self.caption("mirror and coupler knobs climb toward maximum", DOWN * 3.0, 18, SUBTEXT)

    def template_collision_lifetime(self) -> None:
        cloud = VGroup(*[self.atom(np.array([0.6 * cos(i), 0.4 * sin(1.7 * i), 0]), 0.07, NUTMEG) for i in np.linspace(0, tau, 28)])
        self.add(cloud)
        gas = VGroup()
        rng = np.random.default_rng(4)
        for i in range(38):
            d = Dot(np.array([rng.uniform(-6.0, 6.0), rng.uniform(-2.2, 2.1), 0]), radius=0.025, color=SUBTEXT)
            d.add_updater(lambda m, j=i: m.set_opacity(max(0.08, 0.72 * (1 - self.phase.get_value()) + 0.05 * sin(j))))
            gas.add(d)
        self.add(gas)
        cloud.add_updater(lambda m: m.set_opacity(0.4 + 0.55 * self.phase.get_value()))
        self.caption("lower pressure -> fewer collisions -> longer trap lifetime", DOWN * 2.9, 19)

    def template_vacuum_ranges(self) -> None:
        start = LEFT * 5.8 + DOWN * 0.4
        axis = Line(start, start + RIGHT * 11.6, color=SUBTEXT).set_stroke(width=2)
        self.add(axis)
        labs = [("atm", 0), ("rough", 0.28), ("HV", 0.58), ("UHV", 0.9)]
        for lab, f in labs:
            x = start + RIGHT * 11.6 * f
            self.add(Dot(x, color=ORANGE if lab == "UHV" else NUTMEG, radius=0.08))
            self.caption(lab, x + DOWN * 0.42, 18)
        density = VGroup()
        for i in range(70):
            x = -5.5 + 11 * (i / 69)
            dot = Dot(np.array([x, 1.3 + 0.55 * sin(i), 0]), radius=0.025, color=NUTMEG)
            dot.add_updater(lambda m, xx=x: m.set_opacity(0.1 + 0.75 * max(0, 1 - (xx + 5.5) / 11) ** 1.5))
            density.add(dot)
        self.add(density)
        self.caption("particle density falls; mean free path grows", UP * 2.55, 19)

    def template_pumping_stages(self) -> None:
        self.axes("time", "pressure", origin=LEFT * 5.2 + DOWN * 2.6, width=10.4, height=4.8)
        self.plot_curve(lambda x: 0.86 - 0.68 * ((x + 1) / 2) ** 0.55, -1, 1, origin=LEFT * 5.2 + DOWN * 2.6, width=10.4, height=4.8, color=ORANGE)
        for f, lab in [(0.18, "roughing"), (0.46, "turbo"), (0.78, "ion")]:
            x = LEFT * 5.2 + DOWN * 2.6 + RIGHT * 10.4 * f
            self.add(DashedLine(x, x + UP * 4.4, color=NUTMEG).set_stroke(width=1.5, opacity=0.6))
            self.caption(lab, x + UP * 4.65, 17, NUTMEG)

    def template_ion_pump(self) -> None:
        anode = Rectangle(width=1.0, height=2.4, color=NUTMEG).move_to(ORIGIN).set_stroke(width=3)
        cath1 = Rectangle(width=0.28, height=2.8, color=CRIMSON).move_to(LEFT * 2.2).set_fill(CRIMSON, opacity=0.25)
        cath2 = cath1.copy().move_to(RIGHT * 2.2)
        self.add(anode, cath1, cath2)
        self.caption("HV", UP * 2.35, 22, ORANGE)
        for i in range(8):
            ion = Dot(ORIGIN + np.array([0.2 * sin(i), -1.0 + 0.25 * i, 0]), radius=0.055, color=ORANGE)
            ion.add_updater(lambda m, j=i: m.shift((LEFT if j % 2 else RIGHT) * 0.015))
            self.add(ion)
        self.add(Arrow(LEFT * 0.8, LEFT * 1.9, color=ORANGE, stroke_width=4), Arrow(RIGHT * 0.8, RIGHT * 1.9, color=ORANGE, stroke_width=4))
        self.caption("ions bury gas in cathodes; sputtered titanium getters more gas", DOWN * 3.0, 18)

    def template_bakeout(self) -> None:
        chamber = RoundedRectangle(width=4.6, height=1.5, corner_radius=0.22).move_to(UP * 0.8)
        chamber.set_fill(PANEL, opacity=1).set_stroke(NUTMEG, width=2)
        self.add(chamber)
        for i in range(14):
            dot = Dot(chamber.get_center() + np.array([-2 + 4 * (i / 13), -0.6, 0]), radius=0.05, color=SUBTEXT)
            dot.add_updater(lambda m, j=i: m.shift(UP * 0.018 * (1 + j % 3)).set_opacity(max(0, 1 - self.phase.get_value() * 0.7)))
            self.add(dot)
        self.axes("time", "temperature / pressure", origin=LEFT * 5.2 + DOWN * 2.7, width=10.4, height=2.5)
        self.plot_curve(lambda x: 0.2 + 0.5 / (1 + exp(-7 * x)), -1, 1, origin=LEFT * 5.2 + DOWN * 2.7, width=10.4, height=2.5, color=ORANGE)
        self.plot_curve(lambda x: 0.18 + 0.38 * gaussian(x, 0.15, 0.28), -1, 1, origin=LEFT * 5.2 + DOWN * 2.7, width=10.4, height=2.5, color=CRIMSON)
        self.caption("water and contaminants leave chamber walls", UP * 2.45, 18)

    def template_pumpdown_curve(self) -> None:
        self.axes("time", "log pressure", origin=LEFT * 5.2 + DOWN * 2.6, width=10.4, height=4.8)
        def fn(x):
            t = (x + 1) / 2
            return 0.9 - 0.78 * (1 - exp(-3.2 * t)) + 0.18 * gaussian(t, 0.68, 0.07)
        self.plot_curve(fn, -1, 1, origin=LEFT * 5.2 + DOWN * 2.6, width=10.4, height=4.8, color=ORANGE)
        for f, lab in [(0.2, "roughing"), (0.43, "turbo"), (0.68, "bake-out"), (0.86, "ion pump")]:
            x = LEFT * 5.2 + DOWN * 2.6 + RIGHT * 10.4 * f
            self.add(DashedLine(x, x + UP * 4.5, color=SUBTEXT).set_stroke(width=1.2, opacity=0.5))
            self.caption(lab, x + UP * 4.75, 16)

    def template_scattering_force(self) -> None:
        atom = self.atom(ORIGIN, 0.28, NUTMEG)
        self.add(atom)
        self.laser(LEFT * 6, LEFT * 0.5, CRIMSON, 8)
        net = Arrow(ORIGIN + DOWN * 1.0, RIGHT * 1.4 + DOWN * 1.0, color=ORANGE, stroke_width=5)
        self.add(net)
        for i in range(8):
            ray = Line(ORIGIN, 0.9 * np.array([cos(tau * i / 8), sin(tau * i / 8), 0]), color=SUBTEXT).set_stroke(width=1.5, opacity=0.35)
            self.add(ray)
        self.caption("absorption is directional", LEFT * 3.8 + DOWN * 0.8, 18, CRIMSON)
        self.caption("emission averages random", RIGHT * 2.8 + UP * 1.5, 18, SUBTEXT)
        self.caption("net force", RIGHT * 1.9 + DOWN * 1.0, 18, ORANGE)

    def template_zeeman_restoring(self) -> None:
        self.quadrupole_field(ORIGIN)
        levels = VGroup()
        for x in [-2.7, 0, 2.7]:
            levels.add(Line(np.array([x - 0.7, -2.2, 0]), np.array([x + 0.7, -2.2 + 0.35 * x, 0]), color=NUTMEG).set_stroke(width=3))
            levels.add(Line(np.array([x - 0.7, -1.55, 0]), np.array([x + 0.7, -1.55 - 0.35 * x, 0]), color=ROSE).set_stroke(width=3))
        self.add(levels)
        atom = self.atom(RIGHT * 2.0 + UP * 0.25, 0.18, NUTMEG)
        self.add(atom)
        self.add(Arrow(RIGHT * 1.8 + UP * 0.75, LEFT * 0.4 + UP * 0.75, color=ORANGE, stroke_width=5))
        self.caption("quadrupole field shifts sublevels", DOWN * 3.0, 18)
        self.caption("force toward B=0", LEFT * 0.1 + UP * 1.15, 18, ORANGE)

    def quadrupole_field(self, center: np.ndarray) -> VGroup:
        field = VGroup()
        for c in [0.18, 0.32, 0.52, 0.78, 1.08, 1.42]:
            for sx, sy in [(1, 1), (-1, -1), (1, -1), (-1, 1)]:
                pts = []
                for x in np.linspace(max(0.36, c / 2.1), 2.9, 65):
                    pts.append(center + np.array([sx * x, sy * (c / x) * 0.88, 0]))
                field.add(curve_from_points(pts, ORANGE if c > 1 else NUTMEG, 1.5, 0.42))
        self.add(field)
        return field

    def template_repump_cycle(self) -> None:
        positions = [LEFT * 3.3 + DOWN * 1.5, LEFT * 0.3 + UP * 1.1, RIGHT * 3.0 + DOWN * 1.5]
        labs = ["ground F=2", "excited", "dark F=1"]
        for p, lab in zip(positions, labs):
            self.add(Circle(radius=0.55, color=NUTMEG).move_to(p).set_fill(NUTMEG, opacity=0.08).set_stroke(width=2))
            self.caption(lab, p + DOWN * 0.9, 17)
        self.add(Arrow(positions[0], positions[1], color=CRIMSON, stroke_width=5, buff=0.6))
        self.add(Arrow(positions[1], positions[0], color=SUBTEXT, stroke_width=3, buff=0.6))
        self.add(CurvedArrow(positions[1] + RIGHT * 0.25, positions[2] + UP * 0.35, color=ROSE))
        self.add(Arrow(positions[2], positions[1], color=ORANGE, stroke_width=5, buff=0.6))
        self.caption("repump returns atoms to cooling cycle", DOWN * 3.0, 18, ORANGE)

    def template_mot_loading(self) -> None:
        self.quadrupole_field(ORIGIN)
        for a in [0, PI / 2, -0.42]:
            self.laser(5.8 * np.array([cos(a), sin(a), 0]), -5.8 * np.array([cos(a), sin(a), 0]), CRIMSON, 6)
        rng = np.random.default_rng(7)
        atoms = VGroup()
        for i in range(48):
            start = np.array([rng.uniform(-6.0, 6.0), rng.uniform(-2.9, 2.7), 0])
            target = np.array([rng.normal(0, 0.32), rng.normal(0, 0.22), 0])
            a = self.atom(start, 0.055, NUTMEG)
            a.add_updater(lambda m, s=start, t=target: m.move_to(s * (1 - self.phase.get_value()) + t * self.phase.get_value()))
            atoms.add(a)
        self.add(atoms)
        self.caption("vapor atoms slow and accumulate at beam overlap", DOWN * 3.25, 18)

    def template_monolithic_feed(self) -> None:
        self.laser(LEFT * 6.2, LEFT * 2.2, CRIMSON, 7)
        fiber = Line(LEFT * 6.2 + DOWN * 0.4, LEFT * 2.2 + DOWN * 0.4, color=NUTMEG).set_stroke(width=4)
        block = RoundedRectangle(width=2.2, height=1.5, corner_radius=0.15).move_to(ORIGIN)
        block.set_fill(PANEL, opacity=1).set_stroke(NUTMEG, width=2)
        self.add(fiber, block, text_mob("beam launch", 20, TEXT).move_to(block))
        for a in [0, PI, PI / 2, -PI / 2, 0.52, PI + 0.52]:
            self.laser(0.9 * np.array([cos(a), sin(a), 0]), 5.4 * np.array([cos(a), sin(a), 0]), CRIMSON, 4)
        self.caption("locked laser through PM fiber", LEFT * 4.0 + UP * 0.7, 18)
        self.caption("power splits into MOT outputs", RIGHT * 3.0 + DOWN * 2.6, 18)

    def template_saturation_intensity(self) -> None:
        beam = self.gaussian_blob(LEFT * 1.5, 3.2, 1.1, CRIMSON)
        beam.add_updater(lambda m: m.become(self.gaussian_blob(LEFT * 1.5, 3.2 - 1.8 * self.phase.get_value(), 1.1 - 0.55 * self.phase.get_value(), CRIMSON, add=False)))
        bar = self.power_bar(RIGHT * 3.0 + DOWN * 2.2, "saturation parameter")
        bar[1].add_updater(lambda m: m.stretch_to_fit_width(1.3 + 3.5 * self.phase.get_value()).align_to(bar[0], LEFT))
        self.caption("same power, smaller waist -> higher intensity", DOWN * 3.05, 18)

    def template_beam_expander(self) -> None:
        for x, lab in [(-2.2, "lens 1"), (1.8, "lens 2")]:
            lens = Ellipse(width=0.25, height=2.6 if x > 0 else 1.8, color=NUTMEG).move_to(RIGHT * x)
            lens.set_fill(NUTMEG, opacity=0.16)
            self.add(lens)
            self.caption(lab, RIGHT * x + DOWN * 1.7, 17)
        self.laser(LEFT * 6, LEFT * 2.4, CRIMSON, 4)
        self.add(Polygon(LEFT * 2.1 + UP * 0.35, RIGHT * 1.55 + UP * 1.0, RIGHT * 1.55 + DOWN * 1.0, LEFT * 2.1 + DOWN * 0.35, color=CRIMSON).set_fill(CRIMSON, opacity=0.12).set_stroke(CRIMSON, width=2))
        self.laser(RIGHT * 2.05 + UP * 0.95, RIGHT * 6.0 + UP * 0.95, CRIMSON, 4)
        self.laser(RIGHT * 2.05 + DOWN * 0.95, RIGHT * 6.0 + DOWN * 0.95, CRIMSON, 4)
        self.caption("expanded beam with lower divergence", DOWN * 3.0, 18)

    def template_circular_handedness(self) -> None:
        center = ORIGIN
        self.add(Arrow(LEFT * 3.5, RIGHT * 3.4, color=SUBTEXT, stroke_width=4))
        self.caption("propagation direction", DOWN * 0.55 + RIGHT * 2.2, 18)
        vec = Arrow(center, center + UP * 1.4, color=ORANGE, buff=0, stroke_width=6)
        vec.add_updater(lambda m: m.become(Arrow(center, center + 1.4 * np.array([cos(tau * self.phase.get_value()), sin(tau * self.phase.get_value()), 0]), color=ORANGE, buff=0, stroke_width=6)))
        self.add(Circle(radius=1.4, color=NUTMEG).set_stroke(width=1.5, opacity=0.35), vec)
        self.caption("rotating E field", UP * 2.25, 18, ORANGE)
        self.caption("handedness is defined looking along the beam", DOWN * 2.8, 18)

    def template_field_polarization_match(self) -> None:
        for side, title, color in [(-1, "correct", ORANGE), (1, "incorrect", ROSE)]:
            cx = side * 3.6
            self.add(RoundedRectangle(width=5.4, height=4.8, corner_radius=0.12).move_to(RIGHT * cx + DOWN * 0.15).set_fill("#202020", opacity=1).set_stroke(color, width=1.5))
            self.caption(title, RIGHT * cx + UP * 2.6, 20, color)
            self.add(Arrow(RIGHT * cx + RIGHT * 1.2, RIGHT * cx + (LEFT if side < 0 else RIGHT) * 0.55, color=color, stroke_width=5))
            self.add(Dot(RIGHT * cx + RIGHT * 1.2, color=NUTMEG, radius=0.13))
            self.add(Line(RIGHT * cx + LEFT * 1.8 + DOWN * 1.1, RIGHT * cx + RIGHT * 1.8 + UP * 1.1, color=NUTMEG).set_stroke(width=2, opacity=0.5))
        self.caption("field polarity and circular polarization must match", DOWN * 3.25, 18)

    def template_waist_measurement(self) -> None:
        self.gaussian_blob(LEFT * 3.8 + UP * 0.4, 2.2, 1.1, CRIMSON)
        self.caption("camera image", LEFT * 3.8 + DOWN * 0.55, 18)
        self.axes("position", "intensity", origin=RIGHT * 0.3 + DOWN * 2.4, width=5.8, height=3.6)
        self.plot_curve(lambda x: gaussian(x, 0, 0.42), -1.4, 1.4, origin=RIGHT * 0.3 + DOWN * 2.4, width=5.8, height=3.6, color=ORANGE)
        self.caption("Gaussian fit gives waist w", RIGHT * 3.5 + UP * 2.2, 18, ORANGE)

    def template_polarization_checkout(self) -> None:
        centers = [LEFT * 4.0 + UP * 0.4, ORIGIN + UP * 0.4, RIGHT * 4.0 + UP * 0.4]
        labs = ["linear", "elliptical", "circular"]
        for c, lab in zip(centers, labs):
            self.add(Circle(radius=1.0, color=SUBTEXT).move_to(c).set_stroke(width=1, opacity=0.28))
            if lab == "linear":
                shape = Line(c + LEFT * 0.9, c + RIGHT * 0.9, color=ORANGE).set_stroke(width=4)
            elif lab == "elliptical":
                shape = Ellipse(width=1.6, height=0.75, color=ORANGE).move_to(c).rotate(0.5).set_stroke(width=4)
            else:
                shape = Circle(radius=0.78, color=ORANGE).move_to(c).set_stroke(width=4)
            self.add(shape)
            self.caption(lab, c + DOWN * 1.35, 18)
        self.caption("analyzer measurement distinguishes output polarization", DOWN * 3.05, 18)

    def template_gaussian_fit(self) -> None:
        self.gaussian_blob(LEFT * 4.0 + UP * 0.4, 1.65, 1.2, NUTMEG)
        self.caption("raw camera", LEFT * 4.0 + DOWN * 0.75, 18)
        self.add(Arrow(LEFT * 2.7 + UP * 0.4, LEFT * 1.6 + UP * 0.4, color=SUBTEXT))
        self.gaussian_blob(LEFT * 0.5 + UP * 0.4, 1.4, 1.0, CRIMSON)
        self.caption("background subtracted", LEFT * 0.5 + DOWN * 0.75, 18)
        self.axes("x", "counts", origin=RIGHT * 2.2 + DOWN * 2.3, width=4.7, height=3.3)
        self.plot_curve(lambda x: gaussian(x, 0, 0.42), -1.4, 1.4, origin=RIGHT * 2.2 + DOWN * 2.3, width=4.7, height=3.3, color=ORANGE)
        self.caption("fit sigma", RIGHT * 4.9 + UP * 1.6, 18, ORANGE)

    def template_time_of_flight(self) -> None:
        cold = self.gaussian_blob(LEFT * 2.2, 0.9, 0.65, CRIMSON)
        hot = self.gaussian_blob(RIGHT * 2.2, 0.9, 0.65, ORANGE)
        cold.add_updater(lambda m: m.become(self.gaussian_blob(LEFT * 2.2, 0.9 + 0.6 * self.phase.get_value(), 0.65 + 0.4 * self.phase.get_value(), CRIMSON, add=False)))
        hot.add_updater(lambda m: m.become(self.gaussian_blob(RIGHT * 2.2, 0.9 + 2.4 * self.phase.get_value(), 0.65 + 1.7 * self.phase.get_value(), ORANGE, add=False)))
        self.add(cold, hot)
        self.caption("cold cloud", LEFT * 2.2 + DOWN * 1.4, 18, CRIMSON)
        self.caption("hot cloud", RIGHT * 2.2 + DOWN * 1.4, 18, ORANGE)
        self.caption("release: expansion rate measures temperature", DOWN * 3.0, 18)

    def template_bec_path(self) -> None:
        pts = [LEFT * 5.3 + UP * 2.0, LEFT * 3.1 + UP * 0.8, LEFT * 0.8 + DOWN * 0.25, RIGHT * 1.9 + DOWN * 1.35, RIGHT * 4.8 + DOWN * 2.05]
        labs = ["vapor", "MOT", "trap", "evap", "BEC"]
        self.add(curve_from_points(pts, ORANGE, 4))
        for p, lab in zip(pts, labs):
            self.add(Dot(p, radius=0.11, color=CRIMSON if lab == "BEC" else NUTMEG))
            self.caption(lab, p + UP * 0.42, 18)
        self.caption("cooler and denser toward quantum degeneracy", DOWN * 3.05, 18)

    def template_atom_arrays(self) -> None:
        rng = np.random.default_rng(9)
        atoms = VGroup()
        starts = [np.array([rng.uniform(-3.5, 0.5), rng.uniform(-1.8, 1.8), 0]) for _ in range(16)]
        targets = [RIGHT * 2.5 + np.array([(i % 4 - 1.5) * 0.55, (i // 4 - 1.5) * 0.55, 0]) for i in range(16)]
        for s, t in zip(starts, targets):
            a = Dot(s, radius=0.075, color=NUTMEG)
            a.add_updater(lambda m, s=s, t=t: m.move_to(s * (1 - self.phase.get_value()) + t * self.phase.get_value()))
            atoms.add(a)
        for t in targets:
            self.add(Circle(radius=0.16, color=CRIMSON).move_to(t).set_stroke(width=1.5, opacity=0.45))
        self.add(atoms)
        self.add(Circle(radius=0.6, color=ORANGE).move_to(RIGHT * 2.5).set_stroke(width=2, opacity=0.35))
        self.caption("MOT loads tweezers; atoms rearrange into an array", DOWN * 3.0, 18)
        self.caption("Rydberg blockade radius", RIGHT * 4.6 + UP * 0.95, 16, ORANGE)

    def template_yb_fifth_force(self) -> None:
        self.axes("isotope shift 1", "isotope shift 2")
        origin = LEFT * 4.8 + DOWN * 2.45
        self.add(Line(origin + RIGHT * 0.7 + UP * 0.5, origin + RIGHT * 8.7 + UP * 4.1, color=NUTMEG).set_stroke(width=3))
        for i in range(6):
            x = 1.0 + i * 1.35
            y = 0.55 + i * 0.62 + (0.18 if i == 4 else 0)
            color = ORANGE if i == 4 else TEXT
            self.add(Dot(origin + RIGHT * x + UP * y, radius=0.08, color=color))
        self.caption("expected linear King plot", RIGHT * 2.2 + UP * 2.6, 18, NUTMEG)
        self.caption("small nonlinearity", RIGHT * 1.8 + UP * 1.0, 18, ORANGE)

    def template_timing_sequence(self) -> None:
        labels = ["MOT load", "shutter", "release", "image", "camera"]
        origin = LEFT * 5.4 + UP * 2.0
        for i, lab in enumerate(labels):
            y = origin + DOWN * i * 0.9
            self.caption(lab, y + LEFT * 0.7, 16)
            self.add(Line(y, y + RIGHT * 9.5, color=SUBTEXT).set_stroke(width=1, opacity=0.35))
            start = [0.0, 3.8, 4.4, 5.3, 5.1][i]
            dur = [3.5, 0.8, 0.85, 0.45, 1.5][i]
            rect = Rectangle(width=dur, height=0.28).move_to(y + RIGHT * (start + dur / 2))
            rect.set_fill(ORANGE if i >= 3 else CRIMSON, opacity=0.62).set_stroke(width=0)
            self.add(rect)
        scan = Line(origin + DOWN * 4.25, origin + DOWN * 4.25 + UP * 4.5, color=TEXT).set_stroke(width=2, opacity=0.7)
        scan.add_updater(lambda m: m.move_to(origin + RIGHT * (9.5 * self.phase.get_value()) + DOWN * 2.0))
        self.add(scan)

    def template_fit_workflow(self) -> None:
        xs = [LEFT * 5.0, LEFT * 2.0, RIGHT * 1.0, RIGHT * 4.4]
        labs = ["image", "subtract", "Gaussian fit", "sigma^2 vs t^2"]
        for x, lab in zip(xs, labs):
            box = RoundedRectangle(width=2.0, height=1.35, corner_radius=0.12).move_to(x + UP * 0.4)
            box.set_fill("#2a2a2a", opacity=1).set_stroke(NUTMEG, width=1.5)
            self.add(box)
            self.caption(lab, x + DOWN * 0.55, 16)
        for i in range(3):
            self.add(Arrow(xs[i] + RIGHT * 1.1 + UP * 0.4, xs[i + 1] + LEFT * 1.1 + UP * 0.4, color=SUBTEXT, stroke_width=3))
        self.plot_curve(lambda x: 0.15 + 0.55 * ((x + 1) / 2), -1, 1, origin=RIGHT * 3.65 + UP * 0.0, width=1.5, height=1.0, color=ORANGE, stroke=3)
        self.caption("slope gives temperature", DOWN * 2.8, 18, ORANGE)


for anim_id in SPECS:
    globals()[scene_name(anim_id)] = type(scene_name(anim_id), (CurriculumAnimation,), {"animation_id": anim_id})


SCENE_NAMES = {anim_id: scene_name(anim_id) for anim_id in SPECS}
