// Parcours de révision, leçons et solutions.
const art =
  `<svg viewBox="0 0 550 320" aria-hidden="true"><defs>
<pattern id="grid" width="80" height="44" patternUnits="userSpaceOnUse"><path d="M0 0L80 44M80 0L0 44" stroke="#a799f6" opacity=".35"/></pattern>
<linearGradient id="base"><stop stop-color="#b1a2ff"/><stop offset=".5" stop-color="#8c73ee"/><stop offset="1" stop-color="#583ec4"/></linearGradient><linearGradient id="orange" x2=".8" y2="1"><stop stop-color="#ff975c"/><stop offset="1" stop-color="#fa4525"/></linearGradient>
<filter id="blur" x="-50%" width="200%" y="-100%" height="300%"><feGaussianBlur stdDeviation="10"/></filter>
<path id="top" d="M-116 -10L-18 -64Q0 -74 18 -64L116 -10Q134 0 116 10L18 64Q0 74 -18 64L-116 10Q-134 0 -116 -10"/>
<path id="side" d="M-125 0v16q0 6 9 11l98 54q18 10 36 0l98-54q9-5 9-11V0Z"/>
</defs><rect width="550" height="320" fill="url(#grid)"/>
<g fill="none" stroke="#947cef" stroke-width="2"><path d="M51 109l84 46h65M100 253l62-35h110M345 139l124-68M359 182h71l79 44M302 240l81 45h83"/><path d="M79 65l114 63M410 202l77 42" stroke-dasharray="5 6"/>
${[[51,109],[100,253],[469,71],[509,226],[466,285],[135,155],[430,182]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="white"/>`).join('')}</g>
<g transform="translate(280 200)"><use href="#top" y="30" fill="#6440c9" opacity=".38" filter="url(#blur)"/><use href="#side" fill="url(#base)"/><use href="#top" fill="#cec4ff" stroke="#f5efff" stroke-width="2"/>
<g transform="translate(0 -37)"><use href="#side" fill="#b6a8fa"/><use href="#top" fill="#faf9ff" stroke="white" stroke-width="2"/></g>
<use href="#top" y="-35" fill="#6945bb" opacity=".34" filter="url(#blur)" transform="scale(.83)"/>
<g class="float"><g transform="translate(0 -94) scale(.91)"><use href="#side" fill="#d73823"/><use href="#top" fill="url(#orange)" stroke="#ffb58a" stroke-width="2"/><g transform="scale(1 .55)" fill="white"><path d="M-63-63L39 39M-23-23V55" stroke="white" stroke-width="13"/><circle cx="-23" cy="-23" r="17"/><circle cx="-23" cy="55" r="17"/><circle cx="39" cy="39" r="17"/></g></g></g></g>
<g font-family="monospace" font-size="15" font-weight="bold"><g transform="translate(62 167) rotate(-9)"><rect width="86" height="35" rx="11" fill="#352675"/><text x="13" y="23" fill="white">⎇ main</text></g><g transform="translate(394 94) rotate(9)"><rect width="103" height="35" rx="11" fill="white"/><text x="11" y="23" fill="#6243c9">+ commit</text></g></g><path fill="#7757de" d="M146 35q2 16 15 16-13 2-15 17-2-15-15-17 13 0 15-16M412 233q2 13 13 13-11 2-13 14-2-12-13-14 11 0 13-13"/></svg>`
const mods = [
  ['Les bases de Git', 'Configurer Git, créer un dépôt et enregistrer ton premier commit.', 0, 3, 1,
    '#ffebe3', '#ed562b'
  ],
  ['Historique & branches', 'Comparer les versions, annuler une modification et changer de branche.',
    3, 6, 8, '#eae5ff', '#7150db'
  ],
  ['Fusion & conflits', 'Fusionner deux branches et résoudre un conflit ligne par ligne.', 6, 8, 10,
    '#d8f7ed', '#09886b'
  ],
  ['GitHub & collaboration', 'Publier, synchroniser et travailler en équipe avec les Pull Requests.',
    8, 11, 9, '#dcecff', '#2475ce'
  ],
  ['Git avancé', 'Marquer une version, mettre de côté et réorganiser des commits.', 11, 15, 4,
    '#fff1c9', '#b87709'
  ],
  ['GitLab & CI/CD', 'Relire le code, tester automatiquement et livrer le projet final.', 15, 18, 7,
    '#ffe3ef', '#c43e82'
  ]
]
const tips = [
  "Git garde les versions du projet sur ton ordinateur. GitHub héberge une copie partageable. Le nom et l’adresse électronique identifient tes commits. Avec --global, le réglage vaut pour tous tes dépôts sauf configuration locale contraire.",
  "Place-toi dans le dossier du projet avant git init. Le dossier caché .git contient l’historique et la configuration. Avant le premier commit, il est normal que git log ne trouve rien.",
  "Tu as modifié deux fichiers et tu veux en enregistrer un seul ? Indique son nom après git add. Si tu le modifies encore, relance git add pour inclure les dernières lignes dans le commit.",
  "git restore --staged retire un changement de l’index et conserve ton travail. Sans --staged, git restore peut effacer des modifications locales. Avant de corriger un message avec --amend, vérifie l’index et assure-toi que le commit est encore privé.",
  "HEAD désigne la version courante. HEAD~2 remonte deux générations par le premier parent. Remplace les SHA par les identifiants de ton historique. Sur une branche partagée, préfère git revert. git reset --hard déplace la branche et peut effacer ton travail local.",
  "git branch develop crée une branche sans te déplacer. git switch -c feature-login crée la branche et t’y place. En revenant sur main, tu ne verras pas encore la page de connexion enregistrée uniquement sur feature-login.",
  "Où veux-tu retrouver le résultat ? Place-toi sur cette branche, puis indique la branche source après git merge. Si la branche de destination est un ancêtre de la source, une simple avance du pointeur peut suffire.",
  "Pars de la même version pour les deux branches. Si les modifications de la même ligne sont incompatibles, choisis le texte final, retire les marqueurs et enregistre le fichier. Termine avec git add puis git commit.",
  "Crée un dépôt vide sur GitHub. origin est le nom local de son adresse. Lors du premier envoi, -u définit la branche de suivi pour les prochains git push. Remplace VOTRE_USER par ton identifiant.",
  "Clone le projet dans un nouvel emplacement. git fetch actualise origin/main sans intégrer les changements à main. git pull récupère les changements puis tente de les intégrer par fusion, rebasage ou avance rapide selon la configuration.",
  "Travaille sur une branche par fonctionnalité. Actualise origin/main puis intègre les changements dans ta branche. Dans la demande de fusion, vérifie que la branche de destination est bien main.",
  "Une étiquette fixe un nom sur une version. Une étiquette annotée contient aussi un message et une identité. Supprimer une étiquette locale ne la supprime pas du serveur.",
  "Pars de develop. git stash met le travail de côté. Ajoute -u pour inclure les nouveaux fichiers non suivis. Après un pop réussi, la sauvegarde est déjà supprimée. Un drop supplémentaire risque d’en supprimer une autre. apply conserve la sauvegarde et clear les supprime toutes.",
  "Une fusion conserve les commits existants et peut ajouter un commit de fusion. Un rebasage rejoue les changements sur une nouvelle base, avec de nouveaux identifiants. Réserve cette opération à une branche privée.",
  "Pour récupérer un seul correctif, rejoins la branche de destination et lance git cherry-pick avec le vrai SHA du correctif. Si develop existe déjà, passe l’étape de création.",
  "Sur GitLab, la demande de fusion porte le nom Merge Request. Ici, la branche de fonctionnalité est la source et develop la destination. Pars d’un projet avec un premier commit. Si origin existe déjà, choisis un autre nom pour GitLab et adapte les commandes.",
  "Place le fichier YAML à la racine et respecte l’indentation. Chaque tâche exécute son propre script. Si un test échoue, consulte le journal avant de corriger. La commande echo de cet exemple simule le déploiement.",
  "Répartissez les fonctionnalités sur quatre branches. Après résolution des conflits, publiez les corrections. Pour respecter la règle de revue, faites valider la fusion de develop vers main, actualisez main en local, puis créez l’étiquette de version."
]
const bar = n => `<div class="bar"><i style="width:${n}%"></i></div>`,
  ar = s => `<div class="ar">${s}</div>`,
  back = (f = 'go(0)') => `<button onclick="${f}">${ic(12)} Retour</button>`

function home() {
  let n = tp.findIndex((_, i) => !state.done.includes(i));
  show(
    `<section class="hero">${art}<div class="label row">${ic(15)} Préparation aux contrôles</div><h1>Maîtrise Git &amp; GitHub<span style="color:#6946de">.</span></h1><p>Révise avec 18 TP corrigés, 2 contrôles pratiques et 20 questions pour tester tes connaissances.</p><div class="row flex"><button class="primary" onclick="lesson(${Math.max(n,0)})">${n<0?'Revoir les TP':state.done.length?'Continuer':'Commencer'} ${ic(6)}</button><button class="secondary" onclick="go(5)">${ic(8)} Schémas</button></div></section>
<div class="row between title"><h2>Ton parcours</h2><div class="row"><small>${state.done.length} / 18 TP validés</small><div style="width:90px">${bar(state.done.length*100/18)}</div></div></div><div class="grid">${mods.map(([name,desc,a,b,icon,bg,c],i)=>`<button class="tile" onclick="list(${i})"><div class="row between"><div class="row"><span class="icon" style="background:${bg};color:${c}">${ic(icon)}</span><small class="label" style="color:var(--mut)">Module 0${i+1}</small></div>${badge(i==1?5:a)}</div><h3>${name}</h3><p>${desc}</p><div class="row between"><small>TP ${a+1} à ${b}</small><small>${state.done.filter(x=>x>=a&&x<b).length} / ${b-a} validés</small></div></button>`).join('')}</div>`
    )
}

async function copy(b) {
  let p = b.closest('.terminal').querySelector('pre');
  try {
    await navigator.clipboard.writeText(p.textContent);
    b.textContent = 'Copié ✓'
  } catch {
    let r = document.createRange();
    r.selectNodeContents(p);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    b.textContent = 'Ctrl + C'
  }
  setTimeout(() => b.textContent = 'Copier', 1800)
}

function term(s, name = 'Git Bash', cp = true) {
  return `<div class="terminal"><div class="row between"><small>● ● ●　 ${name}</small>${cp?'<button onclick="copy(this)">Copier</button>':''}</div><pre>${esc(s.trim()).replace(/^(#.*)$/gm,'<em>$1</em>')}</pre></div>`
}

function checks(s, k) {
  return s.split('\n').filter(Boolean).map((x, j) =>
    `<label><input type="checkbox" ${state.checks[k+'_'+j]?'checked':''} onchange="state.checks['${k}_${j}']=this.checked;save()">${esc(x)}</label>`
    ).join('')
}

function list(i) {
  show(
    `<div class="stack">${back()}<h1>${mods[i]?.[0]||'Les 18 travaux pratiques'}</h1><p>Les priorités suivent les deux sujets fournis. « À approfondir » indique les notions qui ne sont pas directement évaluées dans ces sujets.</p>${tp.map(([x],j)=>i<0||j>=mods[i][2]&&j<mods[i][3]?`<button class="secondary row between" style="width:100%;text-align:left" onclick="lesson(${j},${i})"><span><span class="pill">TP ${j+1}</span>　${x} ${badge(j)}</span>${ic(state.done.includes(j)?13:6)}</button>`:'').join('')}</div>`
    )
}

function solution(i) {
  let s = tp[i][2].trim()
  if (i == 9) s +=
    '\nFetch met à jour les références distantes locales. Pull récupère puis intègre selon la stratégie configurée.'
  if (i == 13) s +=
    '\nMerge conserve les commits existants. Rebase rejoue les commits sur une nouvelle base.'
  if (i == 17) s = s.replace('git merge develop',
    'git merge develop # exemple direct uniquement sans protection de branche') + '\n' + tables.slice(
    tables.indexOf('Branche|Rôle')).replaceAll('|', ' → ')
  return s.split(
    /\n(?=(?:Question \d|Attention|Différence|Si develop|[56]\. |Créer un compte|Actualiser|Authentification|Dépôt commun|Pull Request|Revue de code|Conflits |Fusion |Après le|Le commit|Merge Request|Suppression|Dans package|La règle|Résultats|Corriger les|9 à 11|13\. |Branche →|Fetch met|Merge conserve|# \d|git clone https|git switch feature\/ajout-client|git switch main\ngit pull\ngit branch -d|function calculerMoyenne\(notes\) \{\n  if .*?\n  const|image:|# Gestion des|<<<<<<<))/
    ).map(x => /^(#|git |function |image:|<<<<<<<)/.test(x) ? term(x, x.startsWith('image') ?
      '.gitlab-ci.yml' : x.startsWith('# Gestion') ? 'README.md' : x.startsWith('function') ?
      'app.js' : x.startsWith('<<<') ? 'Conflit' : 'Exemple', !x.includes('git merge develop #') && !x
      .includes('reset --hard') && !x.includes('stash clear') && !x.startsWith('<<<')) :
    `<p class="lines">${esc(x)}</p>`).join('')
}

function lesson(i, group = -1) {
  let [x, s] = tp[i], done = state.done.includes(i)
  show(
    `<div class="stack">${back('list('+group+')')}<div class="label">Travail pratique ${i+1} / 18</div><h1>${x}</h1><div class="row flex">${badge(i)} ${related(i,group)}</div>${ar(tips[i])}<section class="box"><h3>À toi de jouer</h3>${checks(s,'t'+i)}</section>
<details><summary>Afficher le corrigé du TP ${i+1}</summary><p>Exemples pour Git Bash. Adapte les noms, URL et SHA. Lis chaque étape avant de l’exécuter. Le symbole &gt; remplace le contenu, &gt;&gt; ajoute à la fin.</p>${solution(i)}</details><div class="row flex"><button class="primary" onclick="state.done=state.done.includes(${i})?state.done.filter(n=>n!=${i}):state.done.concat(${i});save();this.textContent=state.done.includes(${i})?'Validé ✓ · Annuler':'Valider ce TP'">${done?'Validé ✓ · Annuler':'Valider ce TP'}</button><button class="secondary" onclick="${i<17?'lesson('+(i+1)+')':'go(3)'}">${i<17?'TP suivant':'Contrôles'} ${ic(6)}</button></div></div>`
    )
}
