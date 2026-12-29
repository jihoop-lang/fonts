# Jihoop Gori

[Korean](README.ko.md) · [Type tester](https://jihoop-lang.github.io/fonts/#test) · [GUI preview](specimen/gui.png)

Jihoop Gori pairs a proportional interface face with a coding family.
Both use a high lowercase body, open joins and a leaf-shaped dot. Look for
the same cut on the `i`, the center of `0` and Korean punctuation.

[![Gori and 고리 above a Jihoop code sample and a bilingual heading](specimen/preview.png)](https://jihoop-lang.github.io/fonts/)

| Family | TrueType files |
| --- | --- |
| Jihoop Gori | [Regular](specimen/JihoopGori-Regular.ttf) · [Bold](specimen/JihoopGori-Bold.ttf) |
| Jihoop Gori Mono | [Regular](specimen/JihoopGoriMono-Regular.ttf) · [Bold](specimen/JihoopGoriMono-Bold.ttf) · [Italic](specimen/JihoopGoriMono-Italic.ttf) · [Bold Italic](specimen/JihoopGoriMono-BoldItalic.ttf) |

Try all six styles in the [type tester](https://jihoop-lang.github.io/fonts/#test).
Type your own sample, change the size or background and toggle ligatures.
To use it offline, open `specimen/index.html` in a local copy of this
repository. No font installation is needed.

## Licenses

The six Jihoop Gori and Jihoop Gori Mono fonts use the
[SIL Open Font License 1.1](OFL.txt). There are no Reserved Font Names.
Each TTF includes the copyright notice and the full license. When bundling
the fonts with an application, include `OFL.txt` alongside them.

The [Apache License 2.0](LICENSE) covers the Jihoop generator, outline
definitions, build scripts, tests and the specimen's HTML and CSS.

## Drawing and spacing

Gori uses proportional spacing and tabular numbers. Gori Mono gives Latin
letters and figures 580 units and Hangul 1,160 units on a 1,000-unit em.
The italic has its own forms of `a e f i k y`. Hangul, brackets and operators
stay upright. The standard OpenType `liga` feature joins eight pairs across
exactly two cells.

```text
!=  ->  <-  <=  ==  =>  >=  |>
```

All faces cover the 11,172 modern Hangul syllables, modern jamo, standalone
compatibility jamo, printable ASCII, Latin-1 and Latin Extended-A. They
also include selected punctuation, currency signs, arrows and mathematical
symbols. Use precomposed accented letters. Historical jamo are available
as individual letters. Historical syllable shaping and Hanja are outside
this family.

The [Latin drawings](src/lower.jhp), [capitals](src/upper.jhp),
[italic forms](src/italic.jhp) and [Hangul components](src/hangul.jhp)
are original Jihoop source. The [TrueType writer](src/truetype.jhp)
builds unhinted outlines without reading any installed or external fonts.

## Rebuild

Use Jihoop 0.26.0 or later from this directory.

```sh
jihoop build --offline
jihoop test prototype/specimen prototype/license
jihoop test family/spacing family/hangul family/latin family/checksum
```

The build updates the six TTF files and writes `OFL.txt` from
[the embedded license](src/license.jhp). The tests regenerate each face in
memory, compare every byte and read the licensing records. To write a single
Regular face without replacing an existing file, run
`jihoop run --offline -- my-copy.ttf`.
The PNG files are snapshots. Open `specimen/index.html#poster` at 1440 × 901
to see the print used in this README.

`jihoop build site --offline` prepares the GitHub Pages site in `out/site`.

## In Jihoop GUI

This preview uses a Jihoop GUI checkout configured for Gori, with the six
TTFs and `OFL.txt` in `../gui/assets`. Its controls use `interface_font`
and its file previews use `mono_font`. A label can draw a joined operator
while keeping the caret between its characters.
Individual terminal cells stay independent.

![Jihoop Files showing Gori in the controls and Gori Mono in the source preview](specimen/gui.png)
