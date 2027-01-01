// Référence des commandes Git et filtres.
const defs = `--version|Vérifier la version installée
config|Lire ou régler l’identité et les options de Git
init|Initialiser un dépôt dans le dossier courant
status|Voir les fichiers non suivis, préparés ou modifiés
add|Préparer le contenu actuel pour le prochain commit
commit|Enregistrer localement les changements préparés
diff|Comparer le dossier de travail à l’index, ou deux versions indiquées
log|Lire l’historique des commits
restore|Restaurer un fichier ou le retirer de l’index avec --staged
reset|Déplacer HEAD ou désindexer des fichiers selon la forme utilisée
revert|Créer un commit qui inverse un changement
checkout|Changer de branche, consulter une version ou restaurer un fichier
branch|Lister, créer, renommer ou supprimer une branche
switch|Changer de branche ou la créer avec -c
merge|Intégrer une branche dans la branche courante
remote|Configurer ou consulter les dépôts distants
clone|Copier un dépôt existant avec son historique
push|Publier les commits ou tags vers le dépôt distant
fetch|Récupérer les références distantes sans intégrer à la branche
pull|Récupérer puis intégrer sur la branche courante
tag|Nommer une version ou gérer ses étiquettes
show|Afficher les détails d’un objet Git
stash|Mettre temporairement des changements de côté ou les récupérer
rebase|Rejouer des commits sur une autre base
cherry-pick|Appliquer un commit précis sur la branche actuelle`.split('\n').map(x => x.split('|'))
const extra = `git diff --staged|Voir ce qui partira au prochain commit
git diff HEAD -- produits.html|Comparer le fichier actuel au dernier commit
git diff HEAD~1 HEAD|Comparer les deux derniers commits sur la première lignée
git checkout -- app.js|Abandonner les modifications non préparées
git checkout -b feature-login|Créer et rejoindre la branche
git checkout develop|Rejoindre develop
git reset HEAD style.css|Retirer le fichier de l’index
git merge --no-ff feature-inscription|Créer un commit de fusion même si une avance rapide est possible
git merge --abort|Annuler une fusion en conflit
git merge --continue|Terminer la fusion après résolution et ajout
git pull --rebase origin main|Récupérer main et rejouer le travail local
git pull --ff-only origin main|Avancer uniquement si les historiques n’ont pas divergé
git stash|Mettre les changements suivis de côté
git stash apply|Restaurer sans retirer la sauvegarde
git stash push -u|Inclure les fichiers non suivis
git rebase --continue|Continuer après résolution et ajout
git rebase --abort|Abandonner le rebase
git push origin :refs/tags/v1.0|Supprimer le tag distant
git commit --amend -m "Message corrigé"|Remplacer le dernier commit local
git log -p|Voir les commits avec les différences`.split('\n').map(x => x.split('|'))

function commands() {
  show(
    `<div class="row between flex"><h1>Les commandes Git</h1><button class="primary" onclick="practice(0)">Écrire les commandes →</button></div><p>Cherche une commande, une action ou un nom de fichier. Les SHA et URL sont des exemples.</p><input type="search" placeholder="Rechercher…  git add, fusion, README" oninput="filterCmd(this.value)"><div class="stack" id="results" style="margin-top:20px"></div>`
    );
  filterCmd('')
}

function filterCmd(q) {
  let norm = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  q = norm(q.trim())
  $('#results').innerHTML = defs.map(([k, d]) => {
    let cmds = new Map(extra.filter(([s]) => s.split(' ')[1] == k))
    tp.forEach(([, , s], i) => s.split(/\n| && /).forEach(l => {
      l = l.split(/\s+#/)[0].trim();
      if (l.split(' ')[1] == k && l.startsWith('git ') && !cmds.has(l)) cmds.set(l, i)
    }))
    let a = [...cmds].filter(([s, j]) => norm('git ' + k + ' ' + d + ' ' + s + ' ' + (typeof j ==
      'string' ? j : 'TP ' + (j + 1))).includes(q))
    return a.length ?
      `<details ${q?'open':''}><summary><span class="pill">git ${k}</span>　${d} (${a.length})</summary>${a.map(([s,j])=>`${typeof j=='number'?`<button onclick="lesson(${j})">Voir le TP ${j+1} →</button>`:esc(j)}${/--hard|--delete|:refs|stash (drop|clear)|restore app|checkout --|--amend|branch -[dM]|tag -d/.test(s)?'<p>⚠ Vérifie la cible avant de supprimer, remplacer ou réécrire des données.</p>':''}${term(s)}`).join('')}</details>` :
      ''
  }).join('') || '<p>Aucun résultat. Essaie un mot plus court.</p>'
}
