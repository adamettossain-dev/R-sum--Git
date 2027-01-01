# GitPrep

[Ouvrir GitPrep](https://adamettossain-dev.github.io/R-sum--Git/)

Révise Git et GitHub en français, avec des explications en darija. Commence par les 18 TP, retrouve une commande par son nom ou prépare un contrôle avec les deux sujets corrigés. Le quiz de 20 questions permet de rejouer les erreurs.

## Lancer le site

Depuis la racine du dépôt, lance `python -m http.server 8000` puis ouvre [localhost:8000](http://localhost:8000). Le site fonctionne sans compilation ni installation de dépendances.

## Modifier le contenu

| Dans `assets/js/` | Rôle |
| --- | --- |
| `course.js` | Énoncés et corrections des TP, sujets de contrôle et tableaux de référence |
| `lessons.js`, `practice.js` | Parcours, leçons et saisie des commandes |
| `commands.js`, `diagrams.js` | Filtres de recherche et schémas interactifs |
| `exams.js`, `quiz.js` | Contrôles, simulation de conflit, questions et calcul du score |
| `ui.js`, `main.js` | Navigation, thème, sauvegarde locale et démarrage |

La page `index.html` charge les scripts classiques dans l’ordre de leurs dépendances. Le style est dans `assets/css/style.css`. Les TP sont identifiés par leur position dans le tableau `tp`. Garde cet ordre pour conserver la progression déjà enregistrée dans `localStorage.gitprep1`.

## Vérifier une modification

- Ouvre un TP, affiche son corrigé puis reviens au parcours.
- Recherche une commande et parcours les étapes d’un schéma.
- Termine un quiz, change le thème et recharge la page. Vérifie le meilleur score et le thème.
