// Exercices de terminal et validation des commandes.
const tasks = `Tu es dans StockManager. Initialise le dépôt avec main comme branche par défaut.|git init -b main|git init --initial-branch=main
Les fichiers ont été créés. Vérifie l’état du dépôt.|git status|git status -s
Depuis la racine, prépare tous les fichiers.|git add .|git add -A|git add --all
Enregistre avec le message exact « Création initiale du projet ».|git commit -m "Création initiale du projet"
Le distant origin est configuré. Vérifie ses URL.|git remote -v|git remote --verbose
Publie main sur origin en définissant le suivi.|git push -u origin main|git push --set-upstream origin main
Crée feature-fournisseurs et rejoins-la en une commande.|git switch -c feature-fournisseurs|git checkout -b feature-fournisseurs
Prépare uniquement le nouveau fichier fournisseurs.html.|git add fournisseurs.html|git add -- fournisseurs.html
Le commit et le push de la fonctionnalité sont faits. Liste les branches locales et distantes.|git branch -a|git branch --all
Reviens sur main.|git switch main|git checkout main
Fusionne la fonctionnalité dans main.|git merge feature-fournisseurs
Publie le résultat sur origin en précisant la branche.|git push origin main`.split('\n').map(s => s
  .split('|'))

function practice(n) {
  let [q, a] = tasks[n];
  show(
    `<div class="stack">${back('go(1)')}<h1>StockManager • Terminal guidé</h1><p>Simulation sans exécution. Seules les syntaxes prévues sont reconnues. Utilise les noms exacts du sujet.</p>${bar(100*n/tasks.length)}<section class="box stack"><small>Étape ${n+1} / ${tasks.length}</small><h3>${q}</h3><form class="row flex" onsubmit="event.preventDefault();checkLine(${n})"><input autocomplete="off" spellcheck="false" placeholder="git …" aria-label="Commande Git" id="line"><button class="primary">Vérifier ↵</button></form><div id="out" aria-live="polite"></div><details><summary>Voir la solution</summary>${term(a)}</details></section></div>`
    );
  $('#line').focus({
    preventScroll: true
  })
}

function checkLine(n) {
  let v = $('#line').value.trim().replace(/^[$]\s*/, '').replaceAll("'", '"').replace(/\s+/g, ' ');
  $('#out').innerHTML = tasks[n].slice(1).includes(v) ?
    `<button class="ok" onclick="${n==11?'go(3)':'practice('+(n+1)+')'}">✓ ${n==11?'Terminé • Ouvrir les contrôles':'Correct • Étape suivante'} →</button>` :
    'Essaie encore. Vérifie les options et la casse, ou consulte la solution.'
}
