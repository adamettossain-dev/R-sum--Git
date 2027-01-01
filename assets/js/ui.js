// Accès au DOM et échappement du texte.
const $ = s => document.querySelector(s);
const m = $('main');
const esc = s => String(s).replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// Icônes, état local, thème et navigation.
const paths = ['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', 'M4 5l7 7-7 7M13 19h8',
  'M3 4q5-2 9 1 4-3 9-1v16q-5-2-9 1-4-3-9-1zM12 5v16', 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 12h8M8 16h5',
  'M14 2L4 14h7l-1 8 10-13h-7z', 'M20 14A9 9 0 0 1 10 3a9 9 0 1 1 10 11Z', 'M4 12h16m-6-6 6 6-6 6',
  'M4 4h16v16H4zM8 9l3 3-3 3M13 15h3', 'M6 3v12m0 0a3 3 0 1 0 .01 0M18 9a3 3 0 1 0-.01 0M18 9q0 9-9 9',
  'M6 18a5 5 0 0 1-1-10 7 7 0 0 1 14 2 4 4 0 0 1-1 8M12 21V10m-4 4 4-4 4 4',
  'M3 7l9-5 9 5-9 5zM3 12l9 5 9-5M3 17l9 5 9-5', 'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  'M4 12h16M10 6l-6 6 6 6', 'M5 12l5 5 9-10',
  'M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3',
  'M3 9l9-5 9 5-9 5zM6 11v6q6 5 12 0v-6M21 9v7'
]

const ic = i =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[i]}"/></svg>`
let state = {
    done: [],
    checks: {},
    best: 0
  },
  page = 0
try {
  Object.assign(state, JSON.parse(localStorage.gitprep1 || '{}'))
} catch {}

function save() {
  try {
    localStorage.gitprep1 = JSON.stringify(state)
  } catch {}
}

function theme() {
  document.body.classList.toggle('dark', !!state.dark);
  $('#theme').innerHTML = ic(state.dark ? 14 : 5)
}
$('#theme').onclick = () => {
  state.dark = !state.dark;
  theme();
  save()
};
theme()

function show(s) {
  m.innerHTML = s;
  scrollTo(0, 0)
}

function go(n) {
  page = n;
  $('nav').innerHTML = ['Parcours', 'Commandes', 'TP', 'Contrôles', 'Quiz', 'Schémas'].map((x, i) =>
    `<button class="${n==i?'active':''}" onclick="go(${i})">${ic(i==5?8:i)}${x}</button>`).join('');
  [home, commands, () => list(-1), exams, quiz, () => diagram(0)][n]()
}
