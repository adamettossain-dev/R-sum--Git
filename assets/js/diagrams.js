// Schémas interactifs et liens vers les leçons.
function badge(i) {
  let n = i >= 10 ? 2 : [3, 4].includes(i) ? 1 : 0
  return `<span class="priority ${['','useful','later'][n]}">${ic([4,2,11][n])}${['Prioritaire','Utile','À approfondir'][n]}</span>`
}

function related(i, g) {
  let d = i <= 4 ? 0 : i <= 6 ? 1 : i == 7 ? 3 : i <= 10 ? 2 : i == 16 ? 4 : -1
  return d < 0 ? '' :
    `<button class="secondary" onclick="diagram(${d},0,${i},${g})">${ic(8)} Voir le schéma</button>`
}
const scenes = [
  ['Du fichier au commit', 'Que contient réellement le commit ?', 2, ['Travail', 'Index', 'Commit'],
    [
      ['Modifier index.html',
        'Le fichier passe à la version 2 sur ton ordinateur. L’index et le dernier commit contiennent encore la version 1.',
        0, 'V2', 'V1', 'V1'
      ],
      ['git add index.html',
        'Git copie le contenu actuel dans l’index. Ce contenu est prêt à être enregistré.', 1, 'V2',
        'V2', 'V1'
      ],
      ['Modifier encore index.html',
        'Ton fichier passe à la version 3. Que va enregistrer git commit si tu ne refais pas git add ?',
        0, 'V3', 'V2', 'V1'
      ],
      ['git commit -m "Titre"',
        'C’est la version 2 qui est enregistrée. La version 3 reste dans ton dossier de travail. Pour voir la différence, lance git diff.',
        2, 'V3', 'V2', 'V2'
      ]
    ]
  ],
  ['Branches', 'Où arrive la fusion ?', 6, null, [
    ['git switch main',
      'A désigne le commit de départ sur main. Chaque cercle représente un commit.'],
    ['git switch -c feature',
      'Le nouveau pointeur feature part du même commit A. Créer une branche ne crée aucun commit.'
    ],
    ['git commit -m "Ajout du formulaire"',
      'Après avoir préparé le formulaire, tu crées B sur feature. main reste sur A.'
    ],
    ['git switch main',
      'Tu reviens sur main. Dans cet exemple, un autre changement indépendant y est ensuite préparé et enregistré dans C.'
    ],
    ['git merge feature',
      'Les historiques ont divergé. Git crée le commit de fusion M, avec C et B comme parents. La branche feature reste sur B.'
    ]
  ]],
  ['Synchronisation', 'Que change git fetch ?', 9, ['GitHub', 'origin/main', 'main'],
    [
      ['Situation initiale',
        'Les trois références désignent le même commit A. origin/main est une référence locale qui mémorise le dernier état connu du serveur.',
        2, 'A', 'A', 'A'
      ],
      ['Un collègue publie B', 'Le serveur avance. Ton dépôt local ignore encore que B existe.', 0,
        'B', 'A', 'A'
      ],
      ['git fetch origin',
        'Git télécharge B et actualise origin/main. Ton travail sur main reste en A. Consulte git log HEAD..origin/main pour voir les nouveautés.',
        1, 'B', 'B', 'A'
      ],
      ['git merge --ff-only origin/main',
        'Comme main n’a pas divergé, elle avance vers B. Depuis la deuxième étape, git pull --ff-only origin main aurait regroupé récupération et intégration.',
        2, 'B', 'B', 'B'
      ]
    ]
  ],
  ['Conflits', 'Pourquoi StockManager se bloque-t-il ?', 7, null, [
    ['Départ commun',
      'Les deux développeurs partent du commit A et vont écrire un titre différent au même endroit.'
    ],
    ['Deux modifications concurrentes',
      'B contient « Gestion des stocks ». C contient « Application StockManager ». Les deux branches partent de A.'
    ],
    ['git merge developpeur-A',
      'Sur main, cette première fusion est une avance rapide vers B. Aucun commit de fusion supplémentaire n’est nécessaire.'
    ],
    ['git merge developpeur-B',
      'Git ne peut pas choisir le titre. Le point d’interrogation représente une fusion en attente. main reste sur B.'
    ],
    ['git add index.html puis git commit',
      'Après avoir enregistré un seul titre et supprimé les marqueurs, prépare le fichier et termine la fusion. M possède les deux parents B et C.'
    ]
  ]],
  ['Pipeline', 'Quand le déploiement démarre-t-il ?', 16, ['Construction', 'Tests', 'Déploiement'],
    [
      ['git push origin main',
        'GitLab lance le pipeline défini dans .gitlab-ci.yml. La première tâche installe les dépendances avec npm ci.',
        0, 'En cours', 'En attente', 'En attente'
      ],
      ['npm test',
        'La construction a réussi. Les tests démarrent. Un échec ici bloque la suite dans cette configuration.',
        1, 'Réussie', 'En cours', 'En attente'
      ],
      ['CI_COMMIT_BRANCH == CI_DEFAULT_BRANCH',
        'Les tests ont réussi sur la branche principale. La règle du TP 17 autorise le déploiement. La commande echo du corrigé ne fait qu’afficher un message.',
        2, 'Réussie', 'Réussis', 'Autorisé'
      ]
    ]
  ]
]

function graph(d, k) {
  let conflict = d == 3,
    purple = '#7955de',
    green = '#07806c',
    orange = '#d85222'
  let node = (x, y, t, c, l) =>
    `<g transform="translate(${x} ${y})"><circle r="20" fill="${c}"/><text y="6" fill="white" font-weight="700">${t}</text><text y="${y>100?44:-32}" fill="currentColor" font-weight="600">${l}</text></g>`
  let edge = (p, c) => `<path class="edge" d="${p}" stroke="${c}" fill="none" stroke-width="5"/>`
  let b = conflict ? k >= 1 : k >= 3,
    c = conflict ? k >= 1 : k >= 2,
    merge = conflict ? k >= 3 : k == 4
  return `<svg role="img" aria-label="Historique des commits" viewBox="0 0 490 225" text-anchor="middle" font-size="17">
${b?edge('M80 67H245',purple):''}${c?edge('M80 67C160 67 135 161 245 161',green):''}
${merge?edge('M245 67H420',purple)+edge('M245 161C350 161 330 67 420 67',green):''}
${node(80,67,'A',purple,conflict?k<2?'main':'':k==1?'main + feature':k<3?'main':'')}
${b?node(245,67,conflict?'B':'C',purple,conflict?k==2||k==3?'main + dev-A':'dev-A':k==3?'main':''):''}
${c?node(245,161,conflict?'C':'B',green,conflict?'dev-B':'feature'):''}
${merge?node(420,67,k==4?'M':'?',k==4?purple:orange,k==4?'main':'Conflit'):''}</svg>`
}

function diagram(d, k = 0, i = -1, g = -1) {
  let [title, h, t, labels, steps] = scenes[d], [cmd, txt, j, ...vals] = steps[k], last = k == steps
    .length - 1
  let call = n => `diagram(${d},${n},${i},${g})`
  let drawing = labels ? labels.map((l, x) =>
    `<div class="node ${x==j?'on':''}">${ic([[2,3,10],[],[9,8,7],[],[10,13,9]][d][x])}<b>${l}</b><small>${vals[x]}</small></div>`
    ).join(`<span>${ic(6)}</span>`) : graph(d, k)
  let content =
    `<div class="diagram stack">${back(i>=0?'lesson('+i+','+g+')':'go(0)')}<h1>Schémas interactifs</h1><div class="row flex tabs">${scenes.map(([name],z)=>`<button aria-pressed="${d==z}" onclick="diagram(${z},0,${i},${g})">${name}</button>`).join('')}</div>
<section class="box stack"><div class="row between"><span class="label">Étape ${k+1} / ${steps.length}</span>${badge(t)}</div><h2>${h}</h2><div class="drawing">${drawing}</div><div class="stepper">${steps.map((_,z)=>`<button class="${z==k?'on':''}" onclick="${call(z)}">${z+1}</button>`).join('')}</div><div aria-live="polite"><code>${esc(cmd)}</code><p>${txt}</p></div><div class="row between"><button class="secondary" ${k?'':'disabled'} onclick="${call(k-1)}">${ic(12)} Précédent</button><button class="primary" onclick="${call(last?0:k+1)}">${last?'Rejouer':'Suivant'} ${ic(6)}</button></div></section>
<div class="row flex"><button onclick="lesson(${t})">Ouvrir le TP ${t+1} →</button>${d==3?'<button class="secondary" onclick="lab()">Résoudre le conflit</button>':''}</div></div>`
  if ($('.diagram')) m.innerHTML = content;
  else show(content)
}
