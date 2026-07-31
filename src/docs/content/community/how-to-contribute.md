---
description: >-
  How to contribute documentation, curriculum, and hardware improvements to the
  OpenQuantum project.
---

# How to Contribute

OpenQuantum is open source. The documentation, the curriculum, and the hardware designs all live in public repositories under [OpenQuantum-Org](https://github.com/OpenQuantum-Org), and contributions are welcome from anyone — students, instructors, researchers, and hobbyists.

## A Note on the State of Things

This documentation is very much a work in progress, and we would rather say so than pretend otherwise.

Somewhere in these pages is a factor of two in the wrong place, a diagram that contradicts the text beside it, a part number that was accurate two revisions ago, and at least one sentence that made complete sense to the person writing it at 2 a.m. We have already caught an entire module confidently describing the wrong laser architecture and another built around the wrong isotope of rubidium. We assume this is not the end of that genre.

None of that is an excuse — it is an invitation. A MOT is an unforgiving referee: it either traps atoms or it does not, and it does not care how confident the documentation sounded. If you follow a procedure here and it does not work, that is worth telling us about, whether or not you figured out why. "This section is wrong and here is what I actually measured" is the single most valuable thing you can send.

## Ways to Help

* **Fix or clarify documentation.** Typos, broken links, confusing explanations, missing steps. Small corrections are genuinely useful and are the easiest way to start.
* **Improve the curriculum.** Better derivations, worked examples, diagrams, or review questions. If something was hard to understand when you worked through it, that is worth reporting even if you do not write the fix yourself.
* **Contribute hardware.** Improvements to CAD, bills of materials, PCB designs, or assembly procedures — particularly if you have built the platform and found something that does not match the documentation.
* **Report what broke.** Open an issue describing what you expected and what actually happened. A clear bug report is a contribution.

If you are building or teaching with this platform at your institution, we would like to know — open an issue and tell us what you are doing with it.

## Editing the Documentation

This site is a Vite + React app; all pages are plain Markdown.

1. Fork and clone [openquantum-documentation](https://github.com/OpenQuantum-Org/openquantum-documentation).
2. Install and start the dev server:

```bash
npm install
npm run dev
```

3. Make your edits. The relevant locations are:

| What | Where |
| --- | --- |
| Page content | `src/docs/content/**/*.md` |
| Sidebar order and page titles | `src/docs/content/SUMMARY.md` |
| Images, diagrams, video | `public/docs-assets/` |

4. Check your work before opening a pull request:

```bash
npm run lint
npm run build
```

5. Open a pull request against `main` describing what you changed and why.

## Notes

* A new page only appears in the sidebar once it is listed in `SUMMARY.md`.
* Reference images and diagrams from Markdown with a root-relative path, for example `/docs-assets/images/your-diagram.svg`.
* Keep physics claims checkable. Where a number matters — a linewidth, a torque spec, a bake-out temperature — cite the source or the measurement it came from.

## Questions and Issues

Open an issue on the [documentation repository](https://github.com/OpenQuantum-Org/openquantum-documentation/issues). Questions about the physics or the build are as welcome as bug reports; if something is unclear enough to ask about, the documentation can probably be improved.
