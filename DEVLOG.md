# Journal du studio

L'entrée la plus récente est en haut. On y note les décisions, leurs raisons et les chiffres.

---

## 28 décembre 2026 — Le PDG choisit LE SEPTIÈME COUP

**Décision du PDG.** Le jeu unique du studio, candidat au GOTY 2027, est **LE SEPTIÈME COUP**. Source : `dossier_selection.pdf`, pages 1, 2, 3 et 8.

**Conséquences.** RATS DE MUSÉE, THE BOSS IS OPEN et HAUT LA MAIN, que le studio recommandait, sont abandonnés. `PITCH_FINALISTES.md` reste en archive. Deux documents font maintenant référence : `GDD.md`, la bible du jeu, et `ROADMAP.md`, les huit milestones.

**Le Milestone 1 n'a pas commencé.** Il attend le feu vert du PDG. Aucun code de jeu n'existe.

### 1. Verdict du critique

**Premier passage, sur le dossier : GARDER, à condition de corriger neuf pièges.** Les parades sont au § 2 du GDD. Quatre devaient être écrites avant tout code : le rappel sur place, le rappel balle par balle, le bouclier du Prélat et l'aperçu qui tourne au casse-tête.

**Deuxième passage, sur le GDD et la feuille de route : À REFAIRE.** Onze points bloquants, dont trois talents qui faisaient gagner sans se placer, une munition qui bloquait l'arme, et une première maîtrise promise dans la démo alors qu'elle n'y était pas accessible. Tout a été corrigé.

**Troisième passage : GARDER** pour les trois documents. Ses derniers textes sont repris, dont la formule exacte des tirs anticipés : sans elle, tourner en rond gagne 49 % des combats.

### 2. Ce que le calcul a montré

Un modèle grossier, jetable et hors du dépôt, a fait se battre quatorze façons de jouer contre le Prélat : de 50 à 200 combats par ligne. Il sert à choisir des règles, pas à équilibrer. Tableaux complets au § 2 du GDD.

- **Le jeu du dossier récompensait le calcul.** Rester loin et tout aligner gagnait 90 % des combats, contre 64 % au contact. C'est le casse-tête que le PDG a refusé. Le plomb frappe maintenant double tout près d'Alma.
- **La rafale gagnait 94 % des combats.** Tirer et rappeler sans arrêt suffisait. On ne peut plus tirer tant que la première balle n'est pas rentrée : 17 %.
- **Traverser le bouclier est spectaculaire, pas obligatoire.** Planter ses six balles dans le bouclier, passer derrière et rappeler gagne 46 % des combats, contre 80 % en le contournant.
- **Un talent peut tout casser.** Neuf ont été essayés. Deux ont été refusés et réécrits : l'un faisait gagner 85 % des combats en tournant en rond.
- **Point ouvert : le débutant.** Notre robot débutant ne gagne que 4,5 % des combats. Treize réglages plus doux ont été essayés : le meilleur donne 20 %, et la plupart rendent les façons paresseuses rentables. À régler au Milestone 1, avec de vrais joueurs.

### 3. Ce qui change par rapport au dossier

| Dossier | GDD | Pourquoi |
|---|---|---|
| Au retour, les balles percent les armures | Oui, sauf un bouclier pris de face | Sinon, le bouclier du Prélat ne sert à rien |
| Rien sur la distance ni sur l'immobilité | Plomb froid sur place, blanc au contact | Le courage doit battre le calcul |
| « Reprendre le tir dès qu'une chambre se remplit » | Pris au mot : aucun tir avant | La rafale |
| Pas de limite de temps | Le train siffle, et la foule grossit | Sinon, tourner en rond paie |
| Scène vue de profil, pénitents en capuche pointue | Vue de trois quarts haut, lanternes à la place du visage | Lire les six fils, et ne pas évoquer le Ku Klux Klan |
| « À qui appartient le souvenir ? », sans réponse | Une réponse, au § 10 | Proposition du studio, à valider par le PDG avant le Milestone 5 |

### 4. Ce qu'on a appris

- **Un critique et un calcul ne voient pas les mêmes choses.** Le critique a trouvé neuf pièges en lisant. Le calcul en a trouvé deux de plus, et a montré qu'une de ses parades était inutile.
- **Tout bonus au retour qui marche de loin profite à celui qui tourne en rond.** Les talents de dégâts paient donc au contact.
- **Le geste n'est pas inédit.** L'arc de 33 Immortals rappelle déjà ses flèches à travers les monstres. Notre différence est d'en faire tout le jeu.
- **Notre protocole a un trou.** Il exige 20 points d'écart entre « immobile » et « panique ». Les deux perdent toujours. À corriger au Milestone 1.

### 5. À trancher par le PDG, plus tard

- **Le titre anglais.** « The Seventh Shot » est trop proche de [The 7th Shot](https://antchu.itch.io/the-7th-shot). À choisir avant la page Steam.
- **Steam.** 100 $ et une inscription avant le 25 avril 2027, si l'on vise le Next Fest de juin.
- **Une exception à la règle « aucune dépendance ».** Vendre sur Steam demande d'emballer le jeu dans une fenêtre native.

---

## 28 décembre 2026 — Veto du PDG et deuxième tour de la Phase 0

**Décision du PDG.** ROSACE et RETCON sont rejetés : trop abstraits, trop mathématiques, trop « scolaires ». Le studio doit proposer un vrai jeu de gamer. La ligne éditoriale est maintenant en tête de `CLAUDE.md` et s'impose à toute idée.

**Résultat.** Trois nouveaux finalistes : **HAUT LA MAIN** (39/50), **THE BOSS IS OPEN** (34,5/50) et **RATS DE MUSÉE** (34/50). Présentation complète dans `PITCH_FINALISTES.md`. Le studio et le critique recommandent HAUT LA MAIN.

**Choix du PDG : aucun des trois.** Il retient LE SEPTIÈME COUP, venu d'un autre dossier. Voir l'entrée ci-dessus.

### 1. Ce qui change dans le studio

- `CLAUDE.md` : la ligne éditoriale et ses deux tests d'entrée, un moteur en temps réel à 60 pas par seconde au lieu du tour par tour, et un nouveau protocole d'équilibrage. Ses seuils sont choisis sans mesure. On les recalera au Milestone 1.
- Les quatre fiches d'agents parlent de combat, d'armes et de talents, et non plus de cartes et de tours.
- Les anciennes fiches restent lisibles : `git show 0749b35:PITCH_FINALISTES.md`.

### 2. Pistes écartées

| Idée | Pourquoi elle n'est pas finaliste |
|---|---|
| **HYDRE.** À chaque tête coupée, il en repousse deux, et tu choisis lesquelles | Aucun jeu trouvé où l'on joue l'hydre ([Hydra Slayer](https://store.steampowered.com/app/432380/Hydra_Slayer/) est l'inverse). Mais c'est le même plaisir que THE BOSS IS OPEN, dans une mythologie que Hades occupe déjà. **Première remplaçante si un finaliste tombe** |
| **PÉRIPH' INFERNAL.** Des dérapages qui tracent des cercles d'invocation | Déjà beaucoup de jeux de dérapage : [Rogue Drifter](https://store.steampowered.com/app/3644130/Rogue_Drifter/), [Driveloop: Survivors](https://store.steampowered.com/app/3183730/Driveloop_Survivors/), [Driving Rogue](https://store.steampowered.com/app/3088700/), [HyperDrift](https://adam178.itch.io/hyperdrift) |
| **OMBRE.** Ton ombre est le monstre | La lumière comme arme est partout : [Shine in Shadows](https://store.steampowered.com/app/5505560/Shine_in_Shadows/), [Lamplighters](https://store.steampowered.com/app/5769770), [Dreadlight](https://store.steampowered.com/app/5003470/Dreadlight/), [Lanternfall](https://github.com/arkigos/Lanternfall). Et placer des lampes, c'est de la géométrie |
| **À FLEUR DE PEAU.** Des tatouages vivants | Il faudrait dessiner un corps humain convaincant. Image trop proche de [Realm of Ink](https://store.steampowered.com/app/2597080/Realm_of_Ink/) |
| **L'ÉPÉE.** Tu joues l'arme, et tu changes de porteur | Déjà fait : [The Cursed Blade](https://wrenchykenku.itch.io/the-cursed-blade), [The Cursed Sword](https://wuyagames.itch.io/the-cursed-sword), [The Sword's Awakening](https://rustyharpy.itch.io/swordsawakening). Et le build se perd à chaque changement de corps |
| **LE COFFRE.** Tu joues le coffre piégé | Déjà fait : [LootMimic](https://2druin.itch.io/lootmimic/devlog/1922805/lootmimic-is-officially-out), [Mimicry](https://store.steampowered.com/app/2251650/Mimicry/) |

### 3. Notes du critique

Notes sur 10, total sur 50. Ce sont des jugements sur papier : rien n'a été codé, joué ni simulé pendant ce tour.

| Note sur 10 | RATS DE MUSÉE | THE BOSS IS OPEN | HAUT LA MAIN |
|---|---|---|---|
| Action nerveuse | 7,5 | 7,5 | **9** |
| Builds et montée en puissance | 7,5 | 7 | **8** |
| Univers et personnages | **8,5** | 8 | 7,5 |
| Compris en cinq secondes | 6 | 6 | **8** |
| Faisable en 100 % code | 4,5 | 6 | **6,5** |
| **Total sur 50** | 34 | 34,5 | **39** |
| **Son avis** | À garder. Le plus gros volume à dessiner | À garder. Deux jeux à réussir au lieu d'un | **À garder. Son favori** |

Le critique a relu trois fois. Au premier passage : HAUT LA MAIN 38, RATS DE MUSÉE 32,5, THE BOSS IS OPEN 31,5, ces deux derniers étant « à refaire ». Au dernier, il garde les trois. Il y a encore relevé trois contradictions dans THE BOSS IS OPEN, corrigées depuis avec ses propres formulations. Ce qu'il a fait changer :

- **HAUT LA MAIN.** La main courait sur ses propres flammes, qui sont aussi ses vies. Chaque flamme grimpe maintenant au point le plus haut du doigt. Tirer de loin risquait de suffire : il faut désormais gifler pour recharger.
- **RATS DE MUSÉE.** L'esquive ne coûtait rien. Elle coûte du souffle, que seuls les coups rendent.
- **THE BOSS IS OPEN.** La journée au comptoir tournait au calcul, ce que la ligne éditoriale interdit. Elle tient maintenant en un geste : lancer. Rien n'empêchait non plus de n'armer personne : un client mal servi s'arme maintenant à l'Église. Et les titres, qui tombaient sans choix, se choisissent.
- **Les images.** Le claquement de doigts se lisait comme un signe « OK ». Les trois illustrations ont été reprises.

### 4. Ce qu'on a appris

- **L'ancienne grille notait ce que nos bots savent mesurer.** ROSACE a gagné parce qu'elle se simulait bien, pas parce qu'elle donnait envie de jouer. La nouvelle part des trois exigences du PDG.
- **Une belle phrase peut cacher une règle cassée.** « Une flamme au bout de chaque doigt » et « elle court sur ses doigts » plaisaient toutes les deux. Seul le critique a vu qu'elles s'excluaient.

### 5. À savoir pour la suite

- **Le public est là.** [Mina the Hollower](https://en.wikipedia.org/wiki/Mina_the_Hollower), action-aventure en 2D, a été sacré meilleur jeu indépendant aux Game Awards du 10 décembre 2026.
- **Les prix et l'IA.** Les Game Awards nous restent ouverts, les Indie Game Awards nous sont fermés. Détail et sources dans `PITCH_FINALISTES.md`. Les BAFTA auraient aussi revu leur règlement 2027 sur ce point : à lire avant toute inscription.
- **Les titres sont provisoires.** Aucun jeu trouvé nommé « Haut la main » ni « The Boss Is Open ». En anglais, « Hands Down » est [un jeu de société de 1964](https://en.wikipedia.org/wiki/Hands_Down_(game)) et « Pack Rats » [un petit jeu de rôle](https://dilletanti-games.itch.io/pack-rats). Une recherche de marque reste à faire.

### 6. Suite

Le PDG choisit un concept. Le choix est noté ici, puis le Milestone 1 démarre : une seule scène jouable, manette en main, avec la condition d'arrêt écrite dans la fiche du concept.

---

## 27 décembre 2026 — Phase 0 : conception et tournoi

**Résultat.** Deux finalistes : **ROSACE** (35/40) et **RETCON** (31/40). Présentation complète dans `PITCH_FINALISTES.md`. Le studio recommande ROSACE.

**Décision du PDG : veto le 28 décembre.** Les deux finalistes sont rejetés. Voir l'entrée ci-dessus.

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
