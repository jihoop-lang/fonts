# Jihoop Gori · 고리

[English](README.md) · [직접 입력하기](https://jihoop-lang.github.io/fonts/?lang=ko#test) · [GUI 화면](specimen/gui.png)

고리는 화면의 메뉴와 본문에 쓰는 비례체와 코드에 쓰는 고정폭 서체로 구성됩니다.
영문 소문자는 키를 높이고 획이 만나는 곳은 여유 있게 그렸습니다.
`i`의 점, 숫자 `0` 가운데의 점, 한글 문장 부호에는 잎 모양을 넣었습니다.

[![영문 Gori와 한글 고리, Jihoop 코드와 서울의 저녁을 담은 견본](specimen/preview.png)](https://jihoop-lang.github.io/fonts/)

| 서체 | TrueType 파일 |
| --- | --- |
| Jihoop Gori | [보통](specimen/JihoopGori-Regular.ttf) · [굵게](specimen/JihoopGori-Bold.ttf) |
| Jihoop Gori Mono | [보통](specimen/JihoopGoriMono-Regular.ttf) · [굵게](specimen/JihoopGoriMono-Bold.ttf) · [기울임](specimen/JihoopGoriMono-Italic.ttf) · [굵은 기울임](specimen/JihoopGoriMono-BoldItalic.ttf) |
| Jihoop Gori Emoji | [컬러](specimen/JihoopGoriEmoji-Regular.ttf) |
| Jihoop Gori Math | [수식](specimen/JihoopGoriMath-Regular.ttf) |

[브라우저에서 한글이나 코드를 직접 입력해 보세요.](https://jihoop-lang.github.io/fonts/?lang=ko#test)
글꼴 여섯 종과 배경을 바꿔 보세요. 방향키로 글꼴과 크기를 비교할 수 있습니다.
모노에서는 연산자 합자를 켜거나 끌 수 있습니다.
입력란 아래에서 선택한 글꼴을 내려받거나 주소를 복사해
[어두운 배경의 모노 굵은 기울임 18px](https://jihoop-lang.github.io/fonts/?lang=ko&face=mono-bold-italic&size=18&paper=dark#test)처럼
설정을 공유할 수 있습니다. 언어를 바꿔도 입력한 글은 탭에 남고 링크에는 포함되지 않습니다.

오프라인에서는 저장소를 내려받아 `specimen/index.html`을 여세요.
글꼴을 따로 설치할 필요는 없습니다. 자바스크립트를 꺼도 영어로 글꼴을 체험하고
글꼴 여덟 종을 모두 내려받을 수 있습니다.

## 라이선스

글꼴 여덟 종 모두
[SIL Open Font License 1.1](OFL.txt)을 따릅니다. 예약 글꼴 이름은 없습니다.
각 TTF에 저작권 표시와 라이선스 전문을 넣었습니다. 앱에 글꼴을 포함할 때는
글꼴 파일과 함께 `OFL.txt`도 배포하세요.

글자 윤곽을 정의하는 Jihoop 소스, 생성기, 빌드 스크립트, 테스트와 견본 페이지의
HTML, CSS, 자바스크립트에는 [Apache License 2.0](LICENSE)을 적용합니다.

## 글자 모양과 간격

고리 비례체는 글자에 따라 간격을 조정하고 숫자의 폭은 일정하게 맞춥니다.
고리 모노는 1,000단위가 1em일 때 영문과 숫자는 580단위, 한글은 1,160단위를
씁니다. 기울임체의 `a e f i k y`는 별도로 그렸습니다. 한글과 괄호, 연산자는
기울이지 않았습니다. OpenType `liga` 기능으로 아래 연산자를 각각 두 칸에 이어 그립니다.

```text
!=  ->  <-  <=  ==  =>  >=  |>
```

본문용 글꼴 여섯 종은 현대 한글 11,172자와 현대 자모, 호환용 한글 자모,
인쇄 가능한 ASCII, 라틴 1, 라틴 확장 A, 기본 [그리스 문자](src/greek.jhp)를
담았습니다. 통화 기호와 문장 부호도 일부 포함합니다.
악센트가 붙은 라틴 문자는 미리 조합된 글자를 권장합니다. `e` 뒤에 결합용
악센트 기호(U+0301)를 따로 입력해도 `é`로 표시됩니다.
옛한글 호환 자모는 낱자로 쓸 수 있으며 옛한글 음절 조합과 한자는 지원하지 않습니다.

[터미널 기호](src/terminal.jhp)에는 DEC 선 그리기 문자와 제어 문자 그림,
`⇥`, `⏎`, `⌘` 같은 키보드 기호가 있습니다. 고리 모노에서는 각각 한 칸을 차지합니다.
[위첨자와 아래첨자](src/signs.jhp), [수학 기호](src/notation.jhp)를 써서
코드 주석에 `π₁(S¹) ≅ ℤ`, `𝔽₂` 같은 표기를 직접 넣을 수 있습니다.
[그림 문자](src/pictographs.jhp) 네 개는 단색으로 그렸습니다.
고리 모노에서는 `☀`, `★`이 각각 한 칸을, `🌒`, `🌱`이 각각 두 칸을 차지합니다.

[소문자](src/lower.jhp), [대문자](src/upper.jhp), [기울임꼴](src/italic.jhp),
[한글 자모](src/hangul.jhp) 모두 Jihoop으로 직접 그렸습니다.
[TrueType 생성기](src/truetype.jhp)는 설치된 글꼴이나 외부 글꼴을 읽지 않으며
힌팅을 넣지 않습니다.

## 이모지와 수식

[고리 이모지](src/emoji.jhp)에는 피부색과 조합형을 포함해 컬러 글리프 241개가
들어 있습니다. 글꼴 체험에서 18px를 고르고 배경을 바꿔 가며
`🤔 🥹 👋🏽 👩🏽‍🔬 🏳️‍🌈 🚀 🇰🇷`를 입력해 보세요. 고리 모노에서는 이모지 하나가
`한`이나 `AA`와 같은 너비를 차지합니다.

[표정](src/emoji_faces.jhp)과 [손동작·직업](src/emoji_people.jhp),
[기호](src/emoji_symbols.jhp)는 [윤곽선](src/emoji_art.jhp)을 공유합니다.
COLR과 CPAL 버전 0을 사용하고 필수 합자로 이모지 조합 전체를 찾습니다.
두 형태가 있는 기호는 변형 선택자 VS15와 VS16으로 단색과 컬러를 고를 수 있습니다.
`⚠︎ ⚠️`와 `✅︎ ✅️`를 비교해 보세요. 프로젝트의 예제와 자주 쓰는 이모지 일부를 지원합니다.

[고리 수학](src/mathtype.jhp)은 기본체에 OpenType MATH 테이블을 더했습니다.
첨자 위치, 분수와 근호 간격, 큰 연산자, 크기가 바뀌는 괄호와 악센트,
화살표를 제공합니다. 라틴 필기체와 프락투어, 이중선 대문자,
그리스 문자와 라틴 문자의 수학 기울임꼴을 담았습니다.
[견본](specimen/index.html)에서 MathML 수식을 볼 수 있습니다.

## 다시 만들기

이 디렉터리에서 Jihoop 0.26.0 이상으로 실행합니다.

```sh
jihoop build --offline
jihoop test prototype/specimen prototype/license
jihoop test family/spacing family/hangul family/latin family/checksum
jihoop test family/terminal family/notation emoji math
```

빌드는 TTF 여덟 개를 갱신하고 [생성기에 포함된 라이선스](src/license.jhp)를
`OFL.txt`에 씁니다. 검사는 각 글꼴을 메모리에서 다시 만들어 저장된 파일과
바이트 단위로 비교하고 라이선스 정보를 읽어 확인합니다.
기존 파일을 덮어쓰지 않고 비례체 보통 굵기 한 개만 만들려면
`jihoop run --offline -- my-copy.ttf`를 실행하세요.
PNG 파일은 화면을 저장한 것입니다. 첫 번째 견본은 `specimen/index.html#poster`를
1440 × 901 크기로 연 화면입니다.

`jihoop build site --offline`을 실행하면 GitHub Pages에 올릴 파일이
`out/site`에 만들어집니다.
`jihoop test site/tester`로 페이지에 필요한 파일이 모두 있는지 확인할 수 있습니다.
선택 검사인 Chromium 테스트는 네트워크를 끄고 저장소의 견본과 빌드 결과를
디스크에서 읽습니다. Node.js와 Playwright Core가 필요합니다. Google Chrome이
없으면 `CHROME`에 Chromium 실행 파일 경로를 지정하세요.

```sh
npm install --prefix out/browser --no-save playwright-core
NODE_PATH="$PWD/out/browser/node_modules" jihoop test --offline browser/tester
```

`woff2_compress`를 PATH에 두고 `jihoop build web --offline`을 실행하면
저장된 글꼴을 웹용으로 압축합니다. `out/web/`에 생긴 `.woff2` 파일 여덟 개와
`OFL.txt`를 Folio의 `runtime/public/folio/gori/`에 복사하세요. 프로젝트 홈페이지의
`site/assets/`에는 Gori Math를 제외하고 같은 파일을 넣습니다.
두 사이트 모두 외부 글꼴 서비스 없이 동작합니다.

## Jihoop GUI에서 사용하기

아래 화면은 고리를 쓰도록 설정한 Jihoop GUI에서 촬영했습니다.
본문 글꼴 여섯 개와 고리 이모지, `OFL.txt`를 `../gui/assets`에 넣었습니다.
메뉴와 버튼은 `interface_font`, 파일 탐색기의 텍스트 미리보기는 `mono_font`를 씁니다.
레이블에서 연산자를 이어 그려도 두 글자 사이에 커서를 놓을 수 있습니다.
터미널처럼 셀을 하나씩 그릴 때는 이웃한 글자와 합치지 않습니다.

![고리로 그린 파일 탐색기와 고리 모노로 그린 코드 미리보기](specimen/gui.png)
