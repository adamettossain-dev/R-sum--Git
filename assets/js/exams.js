// Contrôles pratiques, corrigés et résolution de conflits.
const names = ['GestionEtudiants', 'StockManager']

function exams() {
  show(
    `<h1>Contrôles pratiques</h1><p>Deux sujets de 2 heures, chacun sur 20 points. Coche tes étapes puis ouvre la correction proposée.</p><div class="grid">${names.map((n,i)=>`<button class="tile" onclick="exam(${i})"><span class="pill">Contrôle ${i?'N° 2':'M1'}</span><h3>${n}</h3><p>${i?'Branches, versions et résolution de conflit.':'Initialisation, publication et synchronisation.'}</p>Ouvrir le sujet →</button>`).join('')}<button class="tile" onclick="lab()"><span class="pill">Atelier • 5 points au contrôle N° 2</span><h3>Résoudre le conflit</h3><p>Modifie index.html et vérifie ta solution.</p>Essayer →</button></div>`
    )
}

function answers(i) {
  let n = names[i],
    f = i ? 'feature-fournisseurs' : 'feature-ajout-etudiant',
    file = i ? 'fournisseurs.html' : 'ajouter-etudiant.html'
  let branch = `git branch ${f}
git switch ${f}
touch ${file}
git add ${file}
git commit -m "Ajout de ${file}"
git push -u origin ${f}
${i?'git branch -a\n':''}git switch main
git merge ${f}
git push origin main`
  let change = i ? `echo "<h1>Produits</h1>" >> produits.html
git diff -- produits.html
git add produits.html
git commit -m "Mise à jour de la gestion des produits"
git push origin main
git log -p` : `echo "<h1>Gestion des étudiants</h1>" >> index.html
git diff
git add index.html
git commit -m "Ajout de la page d'accueil"
git push origin main
git log --oneline`
  return [`mkdir ${n}
cd ${n}
git init -b main
git config user.name "Prénom Nom"
git config user.email "nom@example.com"
touch index.html ${i?'produits.html categories.html style.css':'style.css script.js README.md'}
git status
git add .
git commit -m "${i?'Création initiale du projet':'Initialisation du projet'}"
git log`, `# Sur GitHub, connecte-toi ou crée un compte.
# New repository → ${n} → Create repository
# Laisse le dépôt vide et remplace VOTRE_USER.
git remote add origin https://github.com/VOTRE_USER/${n}.git
git remote -v
git push -u origin main
# Actualise l’onglet Code et vérifie les quatre fichiers.`, i ? branch : change, i ? change : branch,
    i ? `# index.html est encore vide dans cet exercice.
git switch main
git switch -c developpeur-A
echo "<h1>Gestion des stocks</h1>" > index.html
git add index.html
git commit -m "Titre A"
git switch main
git switch -c developpeur-B
echo "<h1>Application StockManager</h1>" > index.html
git add index.html
git commit -m "Titre B"
git switch main
git merge developpeur-A
git merge developpeur-B
# Conflit attendu. Capture l’état avant résolution.
git status
git diff
# Dans l’éditeur, enlève les marqueurs et garde par exemple
# <h1>StockManager — Gestion des stocks</h1>
# Enregistre le fichier avant de continuer.
git add index.html
git commit -m "Résolution du conflit de titre"
git status
git log --oneline --graph --all
git push origin main
# Pour rendre aussi les deux branches visibles sur GitHub
git push origin developpeur-A developpeur-B` : `git switch main
git fetch origin
git log HEAD..origin/main --oneline
git diff HEAD origin/main
# Si seul le collègue a avancé
git pull --ff-only origin main
git log -1
git diff HEAD origin/main
git status
# Diff vide = mêmes contenus dans les deux commits.`, i ?
    `1. Le dépôt local est sur ton poste. Le distant est une autre copie, souvent partagée sur un serveur.
2. git merge intègre l’historique désigné dans la branche active.
3. git status indique la branche et l’état des fichiers, y compris les conflits.
4. Un commit est une version identifiée. Une branche est une référence mobile qui avance avec les commits.` : `1. git add prépare le contenu dans l’index. git commit crée une version locale à partir de cet index.
2. git push envoie les commits et met à jour les références distantes.
3. git fetch actualise origin/main sans modifier main. git pull récupère puis tente l’intégration.
4. Les branches isolent des travaux parallèles avant leur fusion.`
  ]
}

function exam(i) {
  let [ctx, parts, end] = ex[i], ans = answers(i);
  show(
    `<div class="stack">${back('go(3)')}<span class="label">2 heures • 20 points</span><h1>${names[i]}</h1><p>${esc(ctx)}</p>${ar('Essaie de répondre avant de consulter le corrigé. Travaille dans un nouveau dossier, adapte ton identité et vérifie la branche active avant chaque fusion.')}${parts.map(([x,s],j)=>`<section class="box"><h3>${j+1}. ${x}</h3>${checks(s,'e'+i+j)}${i&&j==4?'<button class="primary" onclick="lab()">Atelier de résolution →</button>':''}<details style="margin-top:16px"><summary>Correction proposée</summary>${j==5?`<div class="lines">${ans[j]}</div>`:term(ans[j],'Git Bash • étape par étape',!(i&&j==4))}${ar(tips[[2,8,i?6:3,i?3:6,i?7:9,i?5:2][j]])}</details></section>`).join('')}<div class="box"><h3>À rendre</h3>${checks(end,'end'+i)}</div><button class="primary" onclick="go(4)">Tester mes connaissances →</button></div>`
    )
}

function lab() {
  show(
    `<div class="stack">${back('exam(1)')}<h1>Un seul titre pour StockManager</h1><p>Après git merge developpeur-B, main contient déjà le titre de A. Garde un seul h1 contenant « StockManager » et « Gestion des stocks ». Supprime les marqueurs.</p>${ar('Au-dessus du séparateur, tu vois le contenu de main. En dessous, tu vois celui de la branche B. Réunis les deux idées dans un titre unique.')}<textarea aria-label="index.html" id="edit" rows="7" spellcheck="false">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
&lt;h1&gt;Gestion des stocks&lt;/h1&gt;
=======
&lt;h1&gt;Application StockManager&lt;/h1&gt;
&gt;&gt;&gt;&gt;&gt;&gt;&gt; developpeur-B</textarea><div class="row flex"><button class="primary" onclick="verify()">Vérifier</button><button onclick="lab()">Recommencer</button></div><div id="result" aria-live="polite"></div><details><summary>Un exemple de solution</summary>${term('<h1>StockManager — Gestion des stocks</h1>','index.html')}</details></div>`
    )
}

function verify() {
  let s = $('#edit').value.trim();
  $('#result').innerHTML = /<<<|===|>>>/.test(s) ? 'Il reste des marqueurs de conflit.' : !
    /^<h1>[^<>]+<\/h1>$/i.test(s) ? 'Garde une seule paire de balises h1.' : !/stockmanager/i.test(s) ||
    !/gestion des stocks/i.test(s) ? 'Réunis les deux expressions dans le titre.' :
    '✓ Titre validé. Termine la fusion dans cet ordre.' + term(
      'git add index.html\ngit commit -m "Résolution du conflit"\ngit push origin main')
}
