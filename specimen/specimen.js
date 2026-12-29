// The tester itself works in CSS. Enhance it with translated labels, shareable
// choices and a direct link to the file that matches the current sample.
const root = document.documentElement
const language = document.getElementById('language')
const tester = document.getElementById('test')
const dark = document.getElementById('dark')
const ligatures = document.getElementById('ligatures')
const selected = document.getElementById('selected')
let currentSearch = location.search

function translate(lang) {
  const ko = lang === 'ko'
  root.lang = lang
  for (const item of document.querySelectorAll('[data-ko]')) {
    item.dataset.en ??= item.textContent
    item.textContent = ko ? item.dataset.ko : item.dataset.en
  }
  document.querySelector('nav').setAttribute('aria-label', ko ? '견본' : 'Specimen')
  tester.querySelector('textarea').setAttribute('aria-label', ko ? '견본 입력' : 'Type sample text')
  language.lang = ko ? 'en' : 'ko'
  language.textContent = ko ? 'English' : '한국어'
}

function download() {
  const face = tester.querySelector('[name=face]:checked')
  const file = document.getElementById('font-' + face.id)
  selected.href = file.getAttribute('href')
  selected.textContent = root.lang === 'ko'
    ? file.textContent + ' 내려받기 ↓' : 'Download ' + file.textContent + ' ↓'
}

function restore() {
  currentSearch = location.search
  const query = new URLSearchParams(location.search)
  const lang = query.get('lang')
  const fallback = navigator.language.split('-')[0] === 'ko' ? 'ko' : 'en'
  translate(lang === 'en' || lang === 'ko' ? lang : fallback)
  for (const group of tester.querySelectorAll('fieldset')) {
    const choices = [...group.querySelectorAll('input')]
    const match = choices.find(el => el.value === query.get(el.name))
    const choice = match || choices.find(el => el.defaultChecked)
    choice.checked = true
  }
  dark.checked = query.get('paper') === 'dark'
  ligatures.checked = query.get('ligatures') !== 'off'
  download()
}

// Keep the typed sample out of both the address and browser storage.
function update(openTester) {
  download()
  const url = new URL(location.href)
  const query = url.searchParams
  query.set('lang', root.lang)
  for (const choice of tester.querySelectorAll('input[type=radio]:checked')) {
    if (choice.defaultChecked) query.delete(choice.name)
    else query.set(choice.name, choice.value)
  }
  if (dark.checked) query.set('paper', 'dark')
  else query.delete('paper')
  if (ligatures.checked) query.delete('ligatures')
  else query.set('ligatures', 'off')
  if (openTester) url.hash = 'test'
  try {
    history.replaceState(history.state, '', url)
    currentSearch = location.search
  } catch {
    // Some browsers do not allow local files to change the address.
    tester.querySelector('.selection span').hidden = true
  }
}

language.addEventListener('click', () => {
  translate(language.lang)
  update(false)
})
tester.addEventListener('change', event => {
  if (event.target.matches('input')) update(true)
})
window.addEventListener('popstate', () => {
  if (location.search !== currentSearch) restore()
})
restore()
language.hidden = false
tester.querySelector('.selection').hidden = false
