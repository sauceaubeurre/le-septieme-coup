# GotyStudio

Studio indépendant. Objectif : un jeu original, candidat crédible au GOTY 2027, entièrement fait de code.
Niveau d'exigence : Hades II (sensation, récit entre les parties), Dead Cells (nervosité), Path of Exile (arbre de talents, builds), Mina the Hollower (action 2D et univers).

## Ligne éditoriale (impérative)

Fixée par le PDG le 28 décembre 2026, après son veto sur ROSACE et RETCON. Une idée qui s'en écarte n'est ni prototypée ni présentée.

**Interdiction absolue** des jeux de réflexion abstraits, des puzzles géométriques et des casse-têtes mathématiques.

**Exigé** : un vrai jeu de gamer, viscéral et nerveux. Action ou stratégie en temps réel ou hybride, en 2D vue du dessus (arène, exploration), centrée sur :

1. **Un gameplay nerveux et gratifiant tout de suite** : combat, esquive, infiltration, gestion de base ou de donjon.
2. **Un arbre de talents profond et un équipement massif** : des dizaines de compétences, de mutations et d'armes qui se combinent entre elles. La montée en puissance est jubilatoire et se voit à l'écran.
3. **Un univers et un lore captivants** : factions, personnages mémorables, histoire qui avance d'une partie à l'autre.

Deux tests avant de présenter une idée :

- Le plaisir vient-il du geste et de la puissance, ou d'un calcul ? Si c'est un calcul, l'idée est refusée, même déguisée en combat.
- Un joueur de Hades veut-il la manette après cinq secondes de vidéo ? S'il faut d'abord lui expliquer, c'est non.

## État du projet

**Concept choisi par le PDG le 28 décembre 2026 : LE SEPTIÈME COUP.** `GDD.md` décrit les règles et le contenu, `ROADMAP.md` l'ordre de construction et les critères de sortie. `PITCH_FINALISTES.md` est une archive.

**Milestone 1 validé par le PDG le 28 décembre 2026, Milestone 2 clos le 30 (avec réserves). Milestone 3 en cours** (`ROADMAP.md`). Mesures et limites dans `DEVLOG.md`.

## Qui décide

- **Le PDG** (l'utilisateur) : la ligne éditoriale, le concept, le passage d'un milestone au suivant, toute dépense, toute publication hors de cette machine.
- **Le studio** : tout le reste, sans demander.
- **`critic-qa-agent`** : droit de veto sur chaque règle, arme, talent, ennemi et visuel. Seul le PDG peut passer outre.

## Contraintes non négociables

1. **100 % code, zéro asset externe.** Pas d'image, de police, de son, de CDN ni d'appel réseau. Tout est dessiné (Canvas/WebGL, GLSL) ou synthétisé (Web Audio) à l'exécution. Aucune dépendance à l'exécution ; les outils de développement sont permis.
2. **Moins de 150 lignes par fichier**, tests et shaders compris. Un fichier trop long se découpe par responsabilité.
3. **TypeScript strict** : `strict` et `noUncheckedIndexedAccess`, aucun `any`, aucun `@ts-ignore`.
4. **Moteur déterministe à pas fixe**, 60 pas par seconde : même graine et mêmes entrées, pas par pas, donnent la même partie. Ni `Math.random`, ni `Date`, ni `performance.now`, ni DOM dans `src/core/`.
5. **Compréhensible en 5 secondes de vidéo, sans son et sans texte.** C'est un critère de rejet.

## Architecture

| Dossier | Contenu | Règle |
|---|---|---|
| `src/core/` | Simulation en fonctions pures, à chaque pas : `(état, entrées) → { état, journal }` | N'importe rien des autres dossiers |
| `src/content/` | Talents, équipement, ennemis, dialogues | Données typées, aucune logique |
| `src/render/`, `src/shaders/` | Canvas/WebGL, GLSL, animations à ressort | Lisent l'état et le journal, ne décident d'aucune règle |
| `src/audio/` | Synthèse Web Audio, musique adaptative | Lit l'état et le journal, ne décide d'aucune règle |
| `src/app/` | Entrées, écrans, sauvegarde | Relie le reste |
| `sim/` | Bots et simulateur Monte-Carlo | Utilise `src/core/` tel quel, jamais une copie |
| `tests/` | Tests unitaires et Playwright | |

Le **journal d'événements** est la pièce centrale : le moteur y écrit chaque coup, esquive et mort, le rendu et le son y réagissent, le simulateur le compte.

Commandes : `npm run play` (lance le jeu et ouvre le navigateur), `npm run dev`, `npm run check` (types, tests unitaires, règles des fichiers), `npm run sim` (2 000 combats par ligne), `npm run test:visual` (Playwright).

## Protocole d'équilibrage

Chaque arme, mutation, talent ou ennemi passe ces cinq tests avant d'entrer dans le jeu. Mesures sur 2 000 combats par ligne, à graines fixes.

1. **Échelle de bots** : immobile, panique (gestes au hasard), correct (réagit en 300 ms), expert (réagit en 150 ms). « Panique » survit au moins 1,5 fois plus longtemps qu'« immobile » ; au-delà, chaque marche gagne au moins 20 points de victoires sur la précédente. Sinon, l'adresse du joueur ne compte pas. **Au plafond** (quand « correct » dépasse 80 % de victoires, 20 points de plus sont impossibles), la marche « correct » → « expert » se juge sur les **victoires sans dégât**, au même seuil de 20 points. Au Milestone 2 : 115 combats sur 2 000 pour « correct » (5,8 %), 1 027 pour « expert » (51,4 %).
2. **Témoin** : on refait la mesure sans l'élément. Si rien ne bouge, il est décoratif et on le retire.
3. **Diversité** : aucun talent ni objet dans plus de 60 % des victoires, ni dans moins de 5 %. Au moins huit builds différents battent le dernier boss.
4. **Montée en puissance** : en fin de partie, on inflige au moins vingt fois plus de dégâts par seconde qu'au début, sans que le meilleur build dépasse trois fois le build médian.
5. **Équité** : tout coup dangereux s'annonce à l'écran au moins 400 ms à l'avance, et le bot « correct » peut l'éviter.

**Exception ratifiée par le PDG le 30 décembre 2026 : le pénitent.** Le retirer change les victoires de moins de 3 points, mais fait tomber les Septièmes Coups par minute du débutant de 0,79 à 0,44. Il reste.

Ces seuils sont des points de départ, choisis sans mesure et à recaler au Milestone 1. Un bot ne ressent rien : la nervosité et la jubilation se jugent manette en main.

## Sous-agents (`.claude/agents/`, modèle `sonnet`)

| Agent | Écrit dans | Rôle |
|---|---|---|
| `creative-director` | `docs/design/`, `src/content/` | Combat, talents, équipement, univers et récit |
| `systems-architect` | `src/core/`, `src/app/` | Moteur, sauvegarde, outillage |
| `juice-shader-artist` | `src/render/`, `src/shaders/`, `src/audio/` | Image, mouvement, impact, son |
| `critic-qa-agent` | `sim/`, `tests/` | Mesure, casse, refuse |

- Une tâche par appel, avec les fichiers concernés et le critère de réussite. En parallèle seulement si les dossiers sont disjoints.
- Ordre habituel : directeur créatif, architecte, critique (simulation), artiste, critique (visuel).
- Celui qui crée ne valide pas. Seul le critique déclare une fonctionnalité terminée.
- Rapport d'agent : 15 lignes au plus, avec les chiffres et ce qui n'a pas été vérifié.

## Terminé veut dire

- `npm run check` passe, et chaque fichier fait moins de 150 lignes.
- Le simulateur tourne sur 2 000 combats et ses résultats sont notés dans `DEVLOG.md`.
- Pour une action de combat : réponse visible en moins de 100 ms, et moins de 8 ms de calcul par image dans la scène la plus chargée.
- Pour un visuel : capture Playwright regardée, en couleur et en niveaux de gris, à 1280×720 et 390×844.
- Aucun texte affiché en dur : les textes sont centralisés, en français et en anglais.

## Conventions

- Documents et échanges en français. Code, identifiants et noms de fichiers en anglais.
- Un commit par changement cohérent. `DEVLOG.md` est mis à jour à chaque décision et à chaque milestone.
- Avant de proposer une mécanique « nouvelle », chercher ce qui existe et citer les voisins les plus proches. En Phase 0, les premières idées venues étaient presque toutes déjà prises.
- **Fin de Milestone, consigne du PDG (28 décembre 2026) :** après le commit de fin de Milestone, toujours `git push origin main`, pour que les consultants externes puissent auditer le projet. Avant de pousser, mettre dans `tests/screenshots/` les captures qui prouvent la validation (couleur et gris, deux tailles). Le dépôt, https://github.com/sauceaubeurre/le-septieme-coup, est **public** : ni secret, ni donnée personnelle, ni PDF dans un commit.
