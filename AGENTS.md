# Working on Jihoop Gori

Read the [README](README.md), check `git status` and preserve local edits.

- Draw original outlines in Jihoop. Share positioned jamo across modern
  Hangul syllables. Keep Hangul upright in both italic faces.
- In Mono, Latin occupies one cell, Hangul and operator pairs two cells.
- Keep the full license embedded in each TTF and ship `OFL.txt` with fonts.

For metric changes, start with `jihoop test --offline family/spacing`.
Check the saved family before regenerating the specimen.
Leave full suites to CI. Push only when authorized. Monitor CI only on request.

Use the relevant section of [AGENTS-full.md](AGENTS-full.md) for
[drawing and spacing](AGENTS-full.md#drawing-and-spacing),
[rebuilding and checks](AGENTS-full.md#rebuilding-and-checks),
[shared tools](AGENTS-full.md#shared-tools)
or [tests and CI](AGENTS-full.md#tests-and-ci).
