# Jihoop Gori development guide

## Drawing and spacing

Keep the text outlines in the Jihoop sources, including the
[Latin](src/lower.jhp), [italic](src/italic.jhp) and [Hangul](src/hangul.jhp)
drawings. The [TrueType writer](src/truetype.jhp) builds the fonts without
reading installed fonts. Share jamo components and position them for each
syllable. Keep digits tabular in the proportional face.

Mono uses 580 units per cell. Latin letters and terminal marks take one,
Hangul and joined operator pairs take two. Hangul, brackets and operators
stay upright in italics. Check [emoji](src/emoji.jhp) sequences, variation
selectors and color layers separately from [math layout](src/mathtype.jhp).

## Rebuilding and checks

- Before refreshing files, compare saved bytes and embedded notices with
  `jihoop test --offline prototype/specimen prototype/license`. Use `family/spacing`,
  `family/hangul`, `family/latin`, `family/terminal` or `family/checksum` for
  specific changes. Select the `emoji` or `math` group for those families.
- When the source design changes, `jihoop build --offline` rewrites the
  eight TTFs and [OFL.txt](OFL.txt) from [the license source](src/license.jhp).
  Recheck the affected faces and inspect [the specimen](specimen/index.html).
  Keep the font license alongside every redistributed copy.
- The tester keeps custom text in the tab and out of shared URLs. Use
  `jihoop test --offline site/tester` for assets. The optional `browser/tester`
  checks the offline page with Node.js, Playwright Core and Chromium.
- For web packaging, `jihoop build web --offline` needs `woff2_compress`.
  Check the eight WOFF2 files and license under `out/web/`. See
  [Rebuild](README.md#rebuild) for the subsets used by each consumer.

## Shared tools

Look for problems in dependencies even when only this project shows them.
When you copy a helper, rely on a private API, pack typed values into an
integer or rebuild arguments as text, reduce the problem to a small example.
Check the public API, the revision in use and other callers. Prefer an
existing operation and improve its examples if it was hard to find.

Check the affected consumer at its actual font size. Compare the same
glyph in the specimen and gui. Keep caret positioning and terminal cell
behavior in the renderer. Correct outline or advance errors here.

Fix shared behavior in the component that owns it. Use the smallest useful
change here and test both the owner and the original workflow, including
boundaries and failures. Remove obsolete workarounds. If an upstream fix
is out of scope or its source is unavailable, report the reproducer, impact,
paths, proposed fix and when any remaining workaround can go.

## Tests and CI

Keep the entry, dependencies and resources in [project.jhp](project.jhp),
targets in [build.jhp](build.jhp) and repeatable jobs in [ci.jhp](ci.jhp).
Write scripts and helpers in Jihoop. Use `std.task` with separate arguments.
Register one file per topic with `pub import` in `tests/main.jhp` or use
`tests/optional.jhp` for groups that need extra tools. Use `std.testing` and
put shared helpers under `testing/`. Do not add private runners.

Give each `pub fn test_name` a stable ID, a short behavior description and
an observable expectation. Use `jihoop test --groups`, `jihoop test --list`
and `jihoop test --show GROUP/CASE` to choose cases. Run each new case by
ID and its group when relevant. Check affected script modes and arguments.
Write guides, default docs and examples in English. Put Korean translations
in `*.ko.md` or `docs/ko/`. Test behavior independently of each edition's
examples. Check changed links, examples and workflow commands.

In each checkout, read the README and local instructions, check Git status
and preserve local work. Reuse valid caches. Leave full suites,
installation sweeps and unrelated optional checks to CI unless requested
or needed to reproduce a failure. Push commits or tags only when authorized.
Report the commit or tag, local results and an Actions link. Leave CI,
deployments and releases running unless asked to monitor them.
