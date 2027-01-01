// Questions, score et nouvelle tentative.
const bank =
  `Initialiser un nouveau dépôt sur main|git init -b main|git branch main|git clone main|git init crée le dossier .git. L’option -b choisit le nom de la branche initiale.
Préparer uniquement index.html|git add index.html|git add .|git commit -am "index"|Le point inclurait aussi les autres fichiers du dossier. Indique le nom exact du fichier.
Enregistrer l’index localement|git commit -m "Version 1"|git push|git add .|Le commit enregistre localement ce que tu as préparé dans l’index.
Voir les changements préparés|git diff --staged|git diff|git status|Sans option, git diff compare le travail à l’index. Avec --staged, il compare l’index au dernier commit.
Retirer style.css de l’index sans perdre le travail|git restore --staged style.css|git restore style.css|git reset --hard|L’option --staged modifie l’index et laisse le fichier de travail intact.
Annuler un commit déjà publié en conservant l’historique|git revert SHA|git reset --hard SHA|git commit --amend|git revert ajoute un commit inverse et préserve l’historique partagé.
Créer et rejoindre feature-login en une commande|git switch -c feature-login|git branch feature-login|git switch feature-login|L’option -c crée la branche avant de la rejoindre.
Intégrer develop dans main. Sur quelle branche lancer git merge develop ?|main|develop|origin/main|La branche active reçoit les changements. Ici, il faut être sur main.
Après avoir corrigé index.html pendant une fusion, quelle suite choisir ?|git add index.html puis git commit|git push puis git add .|git merge --abort|git add signale la résolution du conflit. Le commit finalise la fusion.
Vérifier les URL de lecture et d’envoi|git remote -v|git branch -r|git log|L’option -v affiche les adresses de récupération et de publication.
Publier main en définissant son suivi|git push -u origin main|git fetch origin|git remote add origin main|L’option -u définit le suivi de la branche distante.
Récupérer sans intégrer|git fetch origin|git pull|git merge origin/main|git fetch met à jour les références distantes locales sans modifier tes fichiers de travail.
Voir les commits de origin/main absents de HEAD|git log HEAD..origin/main|git log origin/main..HEAD|git status|A..B sélectionne les commits accessibles depuis B qui ne le sont pas depuis A.
Lister les branches locales et distantes connues|git branch -a|git branch -r|git branch|L’option -r montre uniquement les branches distantes suivies. L’option -a inclut aussi les branches locales.
Proposer une fonctionnalité à main sur GitHub|Pull Request avec base main|Créer un tag|Supprimer main|Dans GitHub, base désigne la destination et compare la branche qui apporte les modifications.
Créer un tag annoté|git tag -a v1.1 -m "Version 1.1"|git tag v1.1|git show v1.1|L’option -a crée une étiquette annotée. L’option -m fournit le message.
Restaurer le stash et conserver sa sauvegarde|git stash apply|git stash pop|git stash drop|apply conserve la sauvegarde même après une restauration réussie.
Rejouer les commits de ta branche privée sur develop|git rebase develop|git merge develop|git branch develop|Le rebasage rejoue les changements et peut donc modifier les identifiants des commits.
Appliquer un seul correctif identifié|git cherry-pick SHA|git merge hotfix|git tag SHA|git cherry-pick applique les changements du commit choisi sur la branche courante.
Quel fichier définit le pipeline GitLab par défaut ?|.gitlab-ci.yml|.gitignore|README.md|Ce fichier décrit les étapes du pipeline, les commandes et les règles de déclenchement.`
  .split('\n').map(x => x.split('|'))
let qs, pos, score, wrong

function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function quiz(a = bank) {
  qs = shuffle(a);
  pos = score = 0;
  wrong = [];
  ask()
}

function ask() {
  if (pos == qs.length) {
    if (qs.length == 20) {
      state.best = Math.max(score, state.best);
      save()
    }
    show(
      `<div class="box stack"><h1>Résultat • ${score} / ${pos}</h1><p>Meilleur score sur le quiz complet — ${state.best} / 20</p>${wrong.length?'<button class="primary" onclick="quiz(wrong)">Revoir mes erreurs</button>':'Toutes les réponses sont justes !'}<button class="secondary" onclick="quiz()">Refaire les 20 questions</button></div>`
      );
    return
  }
  let q = qs[pos];
  show(
    `<section class="box stack" style="max-width:790px;margin:auto"><div class="row between"><span class="label">Question ${pos+1} / ${qs.length}</span><small>${score} correctes</small></div>${bar(100*pos/qs.length)}<h2>${esc(q[0])}</h2>${shuffle([1,2,3]).map(j=>`<button data-j="${j}" class="choice secondary" onclick="answer(${j})">${esc(q[j])}</button>`).join('')}<div id="feedback" aria-live="polite"></div></section>`
    )
}

function answer(j) {
  let q = qs[pos];
  if (j == 1) score++;
  else wrong.push(q);
  document.querySelectorAll('.choice').forEach(b => {
    b.disabled = true;
    if (b.dataset.j == 1) b.classList.add('ok');
    else if (b.dataset.j == j) b.classList.add('bad')
  });
  $('#feedback').innerHTML = (j == 1 ? '✓ Bonne réponse' : 'Réponse attendue — ' + esc(q[1])) + ar(q[
    4]) +
    `<button class="primary" onclick="pos++;ask()">${pos+1==qs.length?'Résultat':'Suivant'} →</button>`
}
