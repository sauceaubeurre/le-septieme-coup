# Journal du studio

L'entrée la plus récente est en haut. On y note les décisions, leurs raisons et les chiffres.

---

## 27 décembre 2026 — Phase 0 : conception et tournoi

**Résultat.** Deux finalistes : **ROSACE** (35/40) et **RETCON** (31/40). Présentation complète dans `PITCH_FINALISTES.md`. Le studio recommande ROSACE.

**Décision du PDG : en attente.** Le Milestone 1 ne commence pas avant.

### 1. Filtre d'antériorité

Avant le tournoi, chaque piste a été cherchée sur le web. Celles-ci étaient déjà prises et n'ont pas concouru.

| Idée | Déjà fait ou annoncé par |
|---|---|
| Plier une feuille 42 fois jusqu'à la Lune | [42 FOLDS](https://itch.io/t/7968572/42-folds-an-action-roguelite-where-you-fold-the-world-onto-your-enemies-free-browser), [42 Folds to the Moon](https://kabi-to-kabi.itch.io/42-folds-to-the-moon), [Cartapli](https://store.steampowered.com/app/4314560/Cartapli__Fold_Quest/) (98 % d'avis positifs sur 850) |
| Réaction en chaîne de dominos | [Dominova](https://store.steampowered.com/app/3399130/Dominova/), [Domino Descent](https://store.steampowered.com/app/5027590), [Topple](https://store.steampowered.com/app/3440990/Topple/) |
| Câbler un synthétiseur modulaire | [Rogue Voltage](https://roguevoltage.itch.io/) |
| Tisser des fils de couleur sur un métier | [Ruin Weaver](https://me-text.itch.io/ruin-weaver), [Loom of Fates](https://github.com/canbejo/loom-of-fates) |
| Aligner des planètes | [starforge-orrery-deckbuilder](https://github.com/irwan11795/starforge-orrery-deckbuilder) |
| Composer des feux d'artifice | [Starfire Skies](https://emirljuca.itch.io/starfire-skies) |
| Des monstres figés par la lumière | [Turn The Lights On](https://riveting-studios.itch.io/turn-the-lights-on/devlog/1574478/turn-the-lights-on-is-out-a-strategy-horror-game-about-monsters-and-light) |

La recherche a aussi fait ressortir une vague récente de deckbuilders de navigateur, dont plusieurs créés pour un concours (make.fun). Origami, métier à tisser, planétarium et prisme y reviennent souvent : ces thèmes sont à éviter.

### 2. Les six concepts en lice

Notes sur 10. La sécurité technique vaut 10 quand le rendu en 100 % code ne présente aucun risque.

| Concept | Viral en 5 s | Profondeur | Tactile | Sécurité technique | Total | Verdict |
|---|---|---|---|---|---|---|
| **ROSACE** | 8 | 8 | 10 | 9 | **35** | Finaliste |
| **RETCON** | 9 | 9 | 7 | 6 | **31** | Finaliste |
| BAR FIGHT | 9 | 4 | 9 | 7 | 29 | Éliminé |
| RORSCHACH | 9 | 5 | 8 | 5 | 27 | Éliminé |
| LE GRAIN DE TROP | 7 | 3 | 7 | 10 | 27 | Éliminé |
| ŒIL POUR ŒIL | 8 | 6 | 5 | 4 | 23 | Éliminé |

La profondeur a été mesurée par simulation pour ROSACE, RETCON, BAR FIGHT et LE GRAIN DE TROP. Les autres notes sont des jugements.

**ROSACE.** *Un seul fil. Chaque corde tendue fait sonner toutes celles qu'elle croise.* On tisse une harpe sur une roue de douze clous et on en joue du même geste. Les cordes chauffent, puis cassent en doublant le score.

**RETCON.** *Tu es mort à la case 7. Réécris la case 1.* Le combat est une planche de bande dessinée déjà dessinée. On insère des cartes dans le passé, et tout ce qui suit se redessine.

**BAR FIGHT.** *Ta barre de vie est ton arme.* On arrache un morceau de sa propre barre de vie pour le lancer, et on recolle à la sienne ce qui tombe de l'adversaire.
> Critique : la meilleure blague du tournoi, et le jeu le plus court. Les combats durent trois à quatre tours. Le dilemme promis (garder sa vie ou la lancer) n'existe pas : après deux tours, ceux à qui il reste le moins de vie gagnent le plus souvent, donc garder la sienne ne paie pas. Anticiper trois coups ne fait passer les victoires que de 62 % à 78 %. L'accroche a déjà servi dans [un jeu de jam](https://robot-rabbits.itch.io/your-health-bar-is-a-weapon).

**RORSCHACH.** *Fais une tache. Plie. Elle ouvre les yeux.* On dépose de l'encre sur une demi-feuille. La tache symétrique prend vie, ses trous deviennent des yeux et ses pointes des griffes, puis elle combat.
> Critique : l'image la plus forte du tournoi, mais le joueur regarde le combat au lieu de le jouer. Le lien entre la forme et le pouvoir demande un tableau d'explication, soit l'inverse des cinq secondes. Et aucun de nos outils ne peut dire si une créature est touchante ou ratée. Non simulé.

**LE GRAIN DE TROP.** *Un grain de plus et tout s'écroule.* Un tas de sable au bord de l'avalanche : on pose des grains, on déclenche des cascades.
> Critique : hypnotique, mais la meilleure façon de jouer que nous ayons trouvée est de ne rien faire. Le bot qui anticipe attend le tour 19 sur 20, puis déclenche 40 éboulements d'un coup : 89 % de son score. Et personne ne peut prévoir 40 éboulements de tête, donc le joueur ne comprendrait ni ses réussites ni ses échecs.

**ŒIL POUR ŒIL.** *Elle ment. Regarde ses yeux.* Un jeu de bluff contre des yeux géants. Chaque œil gagné se porte, et change l'image : l'un voit la chaleur, l'autre le mensonge.
> Critique : la plus belle idée de shader du lot (chaque œil est un filtre), mais tout repose sur des signes subtils. Nets, ils se résolvent une fois pour toutes. Brouillés, ils deviennent injustes. Ce réglage demande des yeux humains, que nos bots n'ont pas. Le bluff contre des démons existe déjà ([Liar's Dice](https://store.steampowered.com/app/3274940/Liars_Dice/)). Non simulé.

### 3. Mesures

Prototypes de règles jetables, hors du dépôt. Aucun code de jeu n'a été écrit. Ils servent à comparer des idées, pas à équilibrer. Le vrai simulateur sera écrit au Milestone 1.

2 000 parties par case, sauf † (200 parties).

| Joueur simulé | ROSACE (score) | RETCON (victoires) | BAR FIGHT (victoires) | LE GRAIN DE TROP (score) |
|---|---|---|---|---|
| Au hasard | 64 | 3 % | 14 % | 82 |
| Glouton | 157 | 36 % | 62 % | 155 |
| Anticipe 2 | 208 | 54 % | 74 % | 1 055 † |
| Anticipe 3 | 281 | 68 % | 78 % | non mesuré |
| Meilleure stratégie d'une phrase | 161 | 51 % | 41 % | 467 |

Témoins, qui retirent une règle pour voir si elle compte :

| Règle retirée | Effet |
|---|---|
| ROSACE sans la casse | L'avantage d'anticiper 3 lancers sur le glouton tombe de 78 % à 24 % |
| ROSACE sans les accords | Il tombe à 43 % |
| ROSACE sans casse, ni accords, ni valeurs | Il tombe à 3 % |
| RETCON sans retour dans le passé (anticipe 2) | 28 % de victoires au lieu de 54 % |
| RETCON sans encre rendue (anticipe 2) | 25 % au lieu de 54 % |

### 4. Ce qu'on a appris

- **La première idée est déjà prise.** Le studio était parti sur le pliage. La recherche d'antériorité l'a écarté avant qu'on y passe du temps.
- **Tester contre un témoin.** La première version des paradoxes de RETCON était décorative : 73,5 % de victoires avec, 72,7 % sans. On a ajouté l'encre rendue par les événements effacés, et c'est elle qui fait tourner le jeu.
- **Le critique se trompe aussi.** Il attendait une spirale de la mort dans BAR FIGHT. La simulation a montré l'inverse. L'élimination tient, mais pour une autre raison.
- **L'équité se mesure tôt.** Un ennemi de RETCON paraît imbattable dans environ 45 % des donnes (recherche presque exhaustive, 150 combats). Sans simulation, on l'aurait découvert en production.

### 5. Suite

Le PDG choisit un finaliste. Le choix est noté ici, puis le Milestone 1 démarre : une seule rosace ou une seule planche, jouable, avec l'image et le son définitifs, le moteur et le simulateur.
