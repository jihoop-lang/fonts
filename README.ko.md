# Jihoop Gori · 고리

[English](README.md) · [직접 입력하기](https://jihoop-lang.github.io/fonts/#test) · [GUI 화면](specimen/gui.png)

고리는 화면의 메뉴와 본문에 쓰는 비례체와 코드에 쓰는 고정폭 서체로 구성됩니다.
영문 소문자는 키를 높이고 획이 만나는 곳은 여유 있게 그렸습니다.
`i`의 점, 숫자 `0` 가운데의 점, 한글 문장 부호에는 잎 모양을 넣었습니다.

[![영문 Gori와 한글 고리, Jihoop 코드와 서울의 저녁을 담은 견본](specimen/preview.png)](https://jihoop-lang.github.io/fonts/)

| 서체 | TrueType 파일 |
| --- | --- |
| Jihoop Gori | [보통](specimen/JihoopGori-Regular.ttf) · [굵게](specimen/JihoopGori-Bold.ttf) |
| Jihoop Gori Mono | [보통](specimen/JihoopGoriMono-Regular.ttf) · [굵게](specimen/JihoopGoriMono-Bold.ttf) · [기울임](specimen/JihoopGoriMono-Italic.ttf) · [굵은 기울임](specimen/JihoopGoriMono-BoldItalic.ttf) |

[브라우저에서 한글이나 코드를 직접 입력해 보세요.](https://jihoop-lang.github.io/fonts/#test)
글꼴 여섯 종을 바꿔 가며 크기와 배경, 연산자 합자를 조절할 수 있습니다.
오프라인에서는 저장소를 내려받아 `specimen/index.html`을 여세요.
글꼴을 따로 설치할 필요는 없습니다.

## 라이선스

Jihoop Gori와 Jihoop Gori Mono 글꼴 여섯 종은
[SIL Open Font License 1.1](OFL.txt)을 따릅니다. 예약 글꼴 이름은 없습니다.
각 TTF에 저작권 표시와 라이선스 전문을 넣었습니다. 앱에 글꼴을 포함할 때는
글꼴 파일과 함께 `OFL.txt`도 배포하세요.

글자 윤곽을 정의하는 Jihoop 소스, 생성기, 빌드 스크립트, 테스트와 견본 페이지의
HTML 및 CSS에는 [Apache License 2.0](LICENSE)을 적용합니다.

## 글자 모양과 간격

고리 비례체는 글자에 따라 간격을 조정하고 숫자의 폭은 일정하게 맞춥니다.
고리 모노는 1,000단위가 1em일 때 영문과 숫자는 580단위, 한글은 1,160단위를
씁니다. 기울임체의 `a e f i k y`는 별도로 그렸습니다. 한글과 괄호, 연산자는
기울이지 않았습니다. OpenType `liga` 기능으로 아래 연산자를 각각 두 칸에 이어 그립니다.

```text
!=  ->  <-  <=  ==  =>  >=  |>
```

여섯 글꼴 모두 현대 한글 11,172자와 현대 자모, 호환용 한글 자모, 인쇄 가능한
ASCII, 라틴 1, 라틴 확장 A를 담았습니다. 문장 부호, 통화 기호, 화살표, 수학
기호도 일부 포함합니다. 악센트가 붙은 라틴 문자는 미리 조합된 글자를 사용하세요.
옛한글 호환 자모는 낱자로 쓸 수 있으며 옛한글 음절 조합과 한자는 지원하지 않습니다.

[소문자](src/lower.jhp), [대문자](src/upper.jhp), [기울임꼴](src/italic.jhp),
[한글 자모](src/hangul.jhp) 모두 Jihoop으로 직접 그렸습니다.
[TrueType 생성기](src/truetype.jhp)는 설치된 글꼴이나 외부 글꼴을 읽지 않으며
힌팅을 넣지 않습니다.

## 다시 만들기

이 디렉터리에서 Jihoop 0.26.0 이상으로 실행합니다.

```sh
jihoop build --offline
jihoop test prototype/specimen prototype/license
jihoop test family/spacing family/hangul family/latin family/checksum
```

빌드는 TTF 여섯 개를 갱신하고 [생성기에 포함된 라이선스](src/license.jhp)를
`OFL.txt`에 씁니다. 검사는 각 글꼴을 메모리에서 다시 만들어 저장된 파일과
바이트 단위로 비교하고 라이선스 정보를 읽어 확인합니다.
기존 파일을 덮어쓰지 않고 비례체 보통 굵기 한 개만 만들려면
`jihoop run --offline -- my-copy.ttf`를 실행하세요.
PNG 파일은 화면을 저장한 것입니다. 첫 번째 견본은 `specimen/index.html#poster`를
1440 × 901 크기로 연 화면입니다.

`jihoop build site --offline`을 실행하면 GitHub Pages에 올릴 파일이
`out/site`에 만들어집니다.

## Jihoop GUI에서 사용하기

아래 화면은 고리를 쓰도록 설정한 Jihoop GUI에서 촬영했습니다.
글꼴 여섯 개와 `OFL.txt`를 `../gui/assets`에 넣었습니다.
메뉴와 버튼은 `interface_font`, 파일 탐색기의 텍스트 미리보기는 `mono_font`를 씁니다.
레이블에서 연산자를 이어 그려도 두 글자 사이에 커서를 놓을 수 있습니다.
터미널처럼 셀을 하나씩 그릴 때는 이웃한 글자와 합치지 않습니다.

![고리로 그린 파일 탐색기와 고리 모노로 그린 코드 미리보기](specimen/gui.png)
