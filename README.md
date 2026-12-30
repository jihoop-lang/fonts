# Jihoop Gori

[Korean](README.ko.md) · [Type tester](https://jihoop-lang.github.io/fonts/?lang=en#test) · [GUI preview](specimen/gui.png)

Jihoop Gori pairs a proportional interface face with a coding family.
Both use a high lowercase body, open joins and a leaf-shaped dot. Look for
the same cut on the `i`, the center of `0` and Korean punctuation.

[![Gori and 고리 above a Jihoop code sample and a bilingual heading](specimen/preview.png)](https://jihoop-lang.github.io/fonts/)

| Family | TrueType files |
| --- | --- |
| Jihoop Gori | [Regular](specimen/JihoopGori-Regular.ttf) · [Bold](specimen/JihoopGori-Bold.ttf) |
| Jihoop Gori Mono | [Regular](specimen/JihoopGoriMono-Regular.ttf) · [Bold](specimen/JihoopGoriMono-Bold.ttf) · [Italic](specimen/JihoopGoriMono-Italic.ttf) · [Bold Italic](specimen/JihoopGoriMono-BoldItalic.ttf) |
| Jihoop Gori Emoji | [Color](specimen/JihoopGoriEmoji-Regular.ttf) |
| Jihoop Gori Math | [Regular](specimen/JihoopGoriMath-Regular.ttf) |

Try all six styles in the [type tester](https://jihoop-lang.github.io/fonts/?lang=en#test).
Type your own sample and change the size or background. Use the arrow keys
to compare styles and sizes. In Mono, toggle operator ligatures on or off.
Download the selected style below the sample or copy the address to share
your settings, for example [Mono Bold Italic at 18 px on dark paper](https://jihoop-lang.github.io/fonts/?lang=en&face=mono-bold-italic&size=18&paper=dark#test).
Your text stays in the tab when you change languages and is never added to the link.

To use the tester offline, open `specimen/index.html` in a local copy of
this repository. No font installation is needed. With JavaScript disabled,
the English controls and all eight downloads still work.

## Licenses

All eight fonts use the
[SIL Open Font License 1.1](OFL.txt). There are no Reserved Font Names.
Each TTF includes the copyright notice and the full license. When bundling
the fonts with an application, include `OFL.txt` alongside them.

The [Apache License 2.0](LICENSE) covers the Jihoop generator, outline
definitions, build scripts, tests and the specimen's HTML, CSS and JavaScript.

## Drawing and spacing

Gori uses proportional spacing and tabular numbers. Gori Mono gives Latin
letters and figures 580 units and Hangul 1,160 units on a 1,000-unit em.
The italic has its own forms of `a e f i k y`. Hangul, brackets and operators
stay upright. The standard OpenType `liga` feature joins eight pairs across
exactly two cells.

```text
!=  ->  <-  <=  ==  =>  >=  |>
```

All six text faces cover the 11,172 modern Hangul syllables, modern jamo,
standalone compatibility jamo, printable ASCII, Latin-1, Latin Extended-A
and the basic [Greek alphabet](src/greek.jhp). They also include selected
currency signs and punctuation. Use precomposed accented letters where
available. A combining acute (U+0301) also fits over a preceding `e`.
Historical jamo are available as individual letters. Historical syllable
shaping and Hanja are outside this family.

The [terminal symbols](src/terminal.jhp) include DEC line graphics, control
pictures and keyboard marks such as `⇥`, `⏎` and `⌘`. Each occupies a single
cell in Gori Mono. The [indices](src/signs.jhp) and [math symbols](src/notation.jhp)
let you write `π₁(S¹) ≅ ℤ` and `𝔽₂` directly in code comments. The four
[pictographs](src/pictographs.jhp) are monochrome. In Mono, `☀` and `★`
take one cell each, and `🌒` and `🌱` take two.

The [Latin drawings](src/lower.jhp), [capitals](src/upper.jhp),
[italic forms](src/italic.jhp) and [Hangul components](src/hangul.jhp)
are original Jihoop source. The [TrueType writer](src/truetype.jhp)
builds unhinted outlines without reading any installed or external fonts.

## Emoji and formulas

[Gori Emoji](src/emoji.jhp) draws 241 color glyphs, including skin tones
and joined forms. Try `🤔 🥹 👋🏽 👩🏽‍🔬 🏳️‍🌈 🚀 🇰🇷` in the tester at 18 px
on both backgrounds. In Mono, each takes the same width as `한` or `AA`.

The [faces](src/emoji_faces.jhp), [gestures and professions](src/emoji_people.jhp)
and [symbols](src/emoji_symbols.jhp) share [outlines](src/emoji_art.jhp) and
use COLR and CPAL version 0. Required ligatures match complete sequences.
For symbols with text and emoji forms, VS15 and VS16 choose between them.
Compare `⚠︎ ⚠️` and `✅︎ ✅️`. The set covers project examples and a selection
of common emoji.

[Gori Math](src/mathtype.jhp) adds an OpenType MATH table to the regular
text face. It supplies script positions, fraction and radical spacing,
larger operators, stretchable delimiters, accents and arrows. It includes
Latin script and fraktur, double-struck capitals, and Greek and Latin
math italics. The [specimen](specimen/index.html) includes a MathML sample.

## Rebuild

Use Jihoop 0.26.0 or later from this directory.

```sh
jihoop build --offline
jihoop test prototype/specimen prototype/license
jihoop test family/spacing family/hangul family/latin family/checksum
jihoop test family/terminal family/notation emoji math
```

The build updates the eight TTF files and writes `OFL.txt` from
[the embedded license](src/license.jhp). The tests regenerate each face in
memory, compare every byte and read the licensing records. To write a single
Regular face without replacing an existing file, run
`jihoop run --offline -- my-copy.ttf`.
The PNG files are snapshots. Open `specimen/index.html#poster` at 1440 × 901
to see the print used in this README.

`jihoop build site --offline` prepares the GitHub Pages site in `out/site`.
Run `jihoop test site/tester` to verify its assets. The optional Chromium
check loads the saved and built pages from disk with the network disabled.
It needs Node.js and Playwright Core. Set `CHROME` to a Chromium executable
if Google Chrome is unavailable.

```sh
npm install --prefix out/browser --no-save playwright-core
NODE_PATH="$PWD/out/browser/node_modules" jihoop test --offline browser/tester
```

With `woff2_compress` on PATH, run `jihoop build web --offline` to compress
the saved faces for the web. Copy the eight `.woff2` files and `OFL.txt` from
`out/web/` to Folio's `runtime/public/folio/gori/`. The project homepage uses
the same files except Gori Math in `site/assets/`. Both sites work offline.

## In Jihoop GUI

The Jihoop GUI bundle in `../gui/assets` contains the six text faces,
Gori Emoji and `OFL.txt`. Its controls use `interface_font`
and its file previews use `mono_font`. A label can draw a joined operator
while keeping the caret between its characters.
Individual terminal cells stay independent.

![Jihoop Files showing Gori in the controls and Gori Mono in the source preview](specimen/gui.png)
