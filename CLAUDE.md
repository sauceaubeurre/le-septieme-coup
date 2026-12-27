# GotyStudio

Studio indépendant. Objectif : un jeu original, candidat crédible au GOTY 2027, entièrement fait de code.
Niveau d'exigence : Balatro, Baba Is You, Inscryption, Dome Keeper.

## État du projet

Phase 0 (conception) terminée le 27 décembre 2026. Deux finalistes, ROSACE et RETCON, sont décrits dans `PITCH_FINALISTES.md`.

**Le PDG n'a pas encore choisi et aucun code de jeu n'existe.** Ne commence pas le Milestone 1 avant que son choix soit inscrit dans `DEVLOG.md`.

## Qui décide

- **Le PDG** (l'utilisateur) : le concept, le passage d'un milestone au suivant, toute dépense, toute publication hors de cette machine.
- **Le studio** : tout le reste, sans demander.
- **`critic-qa-agent`** : droit de veto sur chaque règle, carte, ennemi et visuel. Seul le PDG peut passer outre.

## Contraintes non négociables

1. **100 % code, zéro asset externe.** Pas d'image, de police, de son, de CDN ni d'appel réseau. Tout est dessiné (Canvas/WebGL, GLSL) ou synthétisé (Web Audio) à l'exécution. Aucune dépendance à l'exécution ; les outils de développement sont permis.
2. **Moins de 150 lignes par fichier**, tests et shaders compris. Un fichier trop long se découpe par responsabilité.
3. **TypeScript strict** : `strict` et `noUncheckedIndexedAccess`, aucun `any`, aucun `@ts-ignore`.
4. **Moteur déterministe** : même graine et mêmes coups donnent la même partie. Ni `Math.random`, ni `Date`, ni DOM dans `src/core/`.
5. **Compréhensible en 5 secondes de vidéo, sans son et sans texte.** C'est un critère de rejet.

## Architecture cible (à créer au Milestone 1)

| Dossier | Contenu | Règle |
|---|---|---|
| `src/core/` | Règles en fonctions pures : `(état, coup) → { état, journal }` | N'importe rien des autres dossiers |
| `src/content/` | Cartes, ennemis, reliques | Données typées, aucune logique |
| `src/render/`, `src/shaders/` | Canvas/WebGL, GLSL, animations à ressort | Lisent le journal, ne décident d'aucune règle |
| `src/audio/` | Synthèse Web Audio, musique adaptative | Lit le journal, ne décide d'aucune règle |
| `src/app/` | Entrées, écrans, sauvegarde | Relie le reste |
| `sim/` | Bots et simulateur Monte-Carlo | Utilise `src/core/` tel quel, jamais une copie |
| `tests/` | Tests unitaires et Playwright | |

Le **journal d'événements** est la pièce centrale : le moteur l'écrit, le rendu et le son le rejouent, le simulateur le compte.

Commandes à créer au Milestone 1 (aucune n'existe aujourd'hui) : `npm run dev`, `npm run check` (types, tests unitaires, longueur des fichiers), `npm run sim`, `npm run test:visual`.

## Protocole d'équilibrage

Toute règle, carte ou relique passe ces cinq tests avant d'entrer dans le jeu. Mesures sur 2 000 parties par ligne, à graines fixes.

1. **Échelle de bots** : hasard, glouton (meilleur résultat immédiat), anticipe 2, anticipe 3. « Anticipe 3 » doit battre « glouton » d'au moins 30 %. Sinon, survoler les options suffit et le jeu est creux.
2. **Témoin** : on refait la mesure sans la règle. Si rien ne bouge, la règle est décorative et on la retire.
3. **Stratégies d'une phrase** (« toujours la plus longue », « attendre puis tout déclencher ») : aucune ne doit atteindre « anticipe 2 ».
4. **Équité** : si une donne peut être perdue d'avance, au moins 95 % des donnes doivent être gagnables en jeu parfait.
5. **Rythme** : pour « anticipe 3 », le meilleur coup pèse moins de 70 % du score moyen d'une manche.

Ces seuils ont été fixés d'après les mesures de la Phase 0 (voir `DEVLOG.md`). Un bot n'est pas un humain : le plaisir et la lisibilité se jugent en jouant.

## Sous-agents (`.claude/agents/`, modèle `sonnet`)

| Agent | Écrit dans | Rôle |
|---|---|---|
| `creative-director` | `docs/design/`, `src/content/` | Règles, synergies, progression |
| `systems-architect` | `src/core/`, `src/app/` | Moteur, sauvegarde, outillage |
| `juice-shader-artist` | `src/render/`, `src/shaders/`, `src/audio/` | Image, mouvement, son |
| `critic-qa-agent` | `sim/`, `tests/` | Mesure, casse, refuse |

- Une tâche par appel, avec les fichiers concernés et le critère de réussite. En parallèle seulement si les dossiers sont disjoints.
- Ordre habituel : directeur créatif, architecte, critique (simulation), artiste, critique (visuel).
- Celui qui crée ne valide pas. Seul le critique déclare une fonctionnalité terminée.
- Rapport d'agent : 15 lignes au plus, avec les chiffres et ce qui n'a pas été vérifié.

## Terminé veut dire

- `npm run check` passe, et chaque fichier fait moins de 150 lignes.
- Le simulateur tourne sur 2 000 parties et ses résultats sont notés dans `DEVLOG.md`.
- Pour un visuel : capture Playwright regardée, en couleur et en niveaux de gris, à 1280×720 et 390×844.
- Aucun texte affiché en dur : les textes sont centralisés, en français et en anglais.

## Conventions

- Documents et échanges en français. Code, identifiants et noms de fichiers en anglais.
- Un commit par changement cohérent. `DEVLOG.md` est mis à jour à chaque décision et à chaque milestone.
- Avant de proposer une mécanique « nouvelle », chercher ce qui existe et citer les voisins les plus proches. En Phase 0, les premières idées venues étaient presque toutes déjà prises.
