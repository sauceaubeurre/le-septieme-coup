# Les deux finalistes

Phase 0, 27 décembre 2026. Il reste deux concepts sur six. Les quatre éliminés et les idées écartées avant le tournoi sont dans `DEVLOG.md`.

Les règles de base de ces deux jeux ont été simulées avec de petits programmes jetables, à raison de 2 000 parties par mesure sauf mention contraire. Les scores et les situations cités sont exacts pour ces règles de départ, et ils bougeront à l'équilibrage. Tout ce qui n'a pas été simulé est signalé.

## En une minute

| | ROSACE | RETCON |
|---|---|---|
| Accroche | Un seul fil. Chaque corde tendue fait sonner toutes celles qu'elle croise. | Tu es mort à la case 7. Réécris la case 1. |
| Le joueur… | tisse une harpe et en joue en même temps | insère des cartes dans un combat déjà perdu |
| Genre | roguelike musical à score | roguelike de cartes et de combat |
| Émotion | la montée, puis l'explosion | le tour de passe-passe |
| Ce qu'on partage | l'image de son vitrail | sa planche de bande dessinée |
| Viral en 5 secondes | 8 | 9 |
| Profondeur combinatoire | 8 | 9 |
| Plaisir tactile | 10 | 7 |
| Sécurité technique en 100 % code | 9 | 6 |
| **Total sur 40** | **35** | **31** |
| Plus gros risque | rester un bel objet abstrait | dessiner par code des personnages attachants |

Les titres sont provisoires. Une recherche rapide n'a trouvé aucun jeu du même nom, mais une vérification de marque reste à faire avant toute annonce.

---

# 1. ROSACE

> Un seul fil. Chaque corde tendue fait sonner toutes celles qu'elle croise.

Le mot dit tout : une rosace est à la fois une figure tracée au compas, l'ouverture d'une guitare et le grand vitrail rond d'une cathédrale. Le jeu est les trois à la fois.

## Cinq secondes de vidéo

- **0 à 1 s.** Une roue de douze clous dans le noir. Huit cordes y rougeoient.
- **1 à 3 s.** Le fil part et traverse la roue. Chaque corde touchée vibre, chante, et le compteur grimpe : 1, 48, 552.
- **3 à 5 s.** Trois cordes chauffées à blanc cassent. La lumière remplit les facettes entre les fils : un vitrail apparaît.

## Les règles

1. Douze clous, placés comme les heures d'une horloge. **Un seul fil, continu** : chaque lancer part du clou où le précédent s'est arrêté.
2. On joue une carte de 1 à 6 : le fil avance d'autant de clous, dans le sens de son choix. Quatre cartes en main, dix lancers par rosace, un score à atteindre.
3. **Le fil fait sonner chaque corde qu'il croise, dans l'ordre.** Chaque note s'ajoute au compteur du lancer, qui part de 1. Une corde courte est difficile à toucher, donc elle vaut plus : 6, 4, 3, 2 et 1 points pour les longueurs 2 à 6. Une corde de longueur 1 ne peut pas être croisée ; elle sert à se placer.
4. **Accord.** Deux cordes touchées au même point multiplient le compteur par deux, trois cordes par trois, et ainsi de suite.
5. **Chaleur.** Une corde chauffe à chaque passage : sa note compte une fois, puis deux, puis trois. Au troisième passage, elle casse et double le compteur.

## Pourquoi c'est profond

**La géométrie distribue la rareté, comme les cartes au poker.** La roue compte 66 cordes possibles et 301 points de croisement. Un accord ×2 n'est possible qu'en 73 de ces points, un ×3 en 13, un ×4 ou un ×5 en un seul : le centre. Personne n'a inventé ces raretés, elles sont dans le cercle.

**Plus la figure est belle, plus elle rapporte.** Deux cordes symétriques se croisent sur leur axe de symétrie. Lancer le fil le long de cet axe déclenche donc un accord par paire. Avec des cordes déjà chaudes, un même lancer de 12 h à 6 h donne :

| Paires symétriques sur la roue | Gain du lancer |
|---|---|
| 1 | 104 |
| 2 | 928 |
| 3 | 7 136 |

**Chaque corde a deux métiers.** Longue, elle croise beaucoup mais rapporte peu quand on la croise. Courte, c'est l'inverse. Le joueur construit et joue son instrument avec le même geste.

## Boucle de jeu

Durées visées, pas encore vérifiées.

- **5 secondes** : choisir une carte et un sens, voir l'aperçu, lancer, écouter l'arpège.
- **1 minute** : une rosace de dix lancers. Les premiers préparent, le dernier explose.
- **4 minutes** : un vitrail, soit trois rosaces. La troisième est jouée contre la Nuit, qui impose sa règle. Entre deux rosaces, l'atelier : un nouveau fil, un clou à dorer ou un outil.
- **30 minutes** : une cathédrale de huit vitraux.
- **Entre les parties** : des roues de 8, 10 ou 16 clous, dont la géométrie change toute la table des accords, et un vitrail du jour identique pour tous.

## Une situation palpitante

*Partie réelle du simulateur, sans outil ni bonus.*

Objectif 600. Score 131. Il reste **deux lancers**. Quatre cordes sont brûlantes, à un passage de casser : 12 h–2 h, 12 h–4 h, 1 h–4 h et 2 h–6 h. Le fil est à 9 h. En main : 6, 4, 2 et 1.

**Le coup évident.** Jouer le 6 jusqu'à 3 h : +328, le meilleur gain immédiat. Score 459. Mais trois des quatre cordes brûlantes ont cassé, et le dernier lancer rapportera au mieux 50. Fin à 509 : perdu.

**Le coup de maître.** Jouer le 2 jusqu'à 11 h : **+1**. Score 132. Vu de l'extérieur, la partie est finie.

**Le dernier lancer.** Le 4, de 11 h à 3 h. Le compteur part de 1.

| Le fil touche | Notes | Accord | Casse | Compteur |
|---|---|---|---|---|
| 12 h–4 h et 2 h–9 h, au même point | +9, +2 | ×2 | 12 h–4 h casse : ×2 | 48 |
| 1 h–4 h et 2 h–6 h, au même point | +12, +9 | ×2 | les deux cassent : ×4 | **552** |

Score final : 684. Il fallait refuser 328 points pour en gagner 552.

## Synergies

Trois leviers se croisent : les **fils** (le deck), les **clous** (le plateau) et les **outils** (les reliques). Seul le Miroir a été simulé, les autres sont des propositions.

| Pièce | Effet | Ce qu'elle déclenche |
|---|---|---|
| **Miroir** (outil) | Chaque lancer est doublé par son reflet | Des paires symétriques partout, donc des accords sur l'axe |
| **Boyau** (fil) | Ne casse jamais et reste chaude | Avec le Miroir, des accords permanents |
| **Verre** (fil) | Casse dès le premier passage | L'amorce d'une réaction en chaîne |
| **Cuivre** (fil) | En cassant, réchauffe les cordes accrochées aux mêmes clous | Avec le Verre, la roue entière peut sauter en un lancer |
| **Soie** (fil) | Traverse sans chauffer | Récolte les cordes brûlantes sans les perdre |
| **Capodastre** (outil) | Les cordes neuves comptent déjà un passage | Avec l'Aller-retour, chaque corde croisée au dernier lancer casse à coup sûr |
| **Aller-retour** (outil) | Le dernier lancer revient et rejoue tout à l'envers | L'ordre des notes compte dans les deux sens |
| **Sourdine** (outil) | Les notes ne comptent plus, mais une casse triple | Un jeu entièrement tourné vers la casse |
| **Clou doré** (clou) | Un lancer qui s'y termine compte double | Une destination à préparer trois coups à l'avance |

Quatre styles en sortent : **le Symétriste** (Miroir et Boyau), **l'Incendiaire** (Cuivre, Verre et Sourdine), **le Harpiste** (Boyau et Soie, rien ne casse) et **le Funambule** (cordes courtes et clou doré).

La Nuit y répond avec ses propres règles : un clou s'éteint tous les trois lancers, le fil ne tourne plus que dans un sens, les cordes refroidissent à chaque lancer, ou elles cassent sans doubler.

## Direction artistique

**Image.** Noir profond, laiton, puis la lumière. Chaque corde est un trait de néon, cœur clair et halo coloré. Sa couleur est sa température : bleu nuit, orange, blanc. Son épaisseur et son tremblement disent la même chose, pour qui distingue mal les couleurs. Le vitrail naît d'un seul shader : chaque pixel regarde de quel côté de chaque corde il se trouve, et cette signature, unique pour chaque facette, choisit sa teinte. Il n'y a aucun polygone à calculer. Des rayons de lumière et une poussière en suspension donnent la profondeur.

**Mouvement.** Chaque corde est une onde amortie. Elle ondule quand on la touche et fouette l'air quand elle casse. Le temps ralentit un instant à partir de trois casses.

**Son.** Une corde pincée se synthétise en quelques dizaines de lignes (algorithme de Karplus-Strong). La longueur donne la hauteur, la chaleur donne le brillant, et tout est calé sur un mode : impossible de jouer faux. Un accord sonne réellement comme un accord. Le dernier lancer d'une bonne partie est un glissando dans la réverbération d'une nef.

## Ce que dit la simulation

| Joueur simulé | Score moyen |
|---|---|
| Au hasard | 64 |
| Toujours la carte la plus longue | 91 |
| Glouton : le meilleur gain immédiat | 157 |
| La meilleure stratégie d'une phrase : croiser le plus de cordes possible | 161 |
| Anticipe 2 lancers | 208 |
| Anticipe 3 lancers | **281** |

- Voir plus loin paie toujours, et aucune recette simple ne remplace l'anticipation.
- Chaque règle se justifie. Avec les règles complètes, anticiper trois lancers rapporte 78 % de plus que jouer glouton. Sans les accords, 43 %. Sans la casse, 24 %. Sans casse, ni accords, ni valeurs, 3 % : l'idée nue est creuse, c'est la casse qui fait le jeu.
- Pour un joueur qui anticipe trois lancers, le meilleur lancer fait 55 % du score. La partie monte vraiment vers son sommet.

## Faiblesses relevées par le Critique

| Faiblesse | Gravité | Réponse | État |
|---|---|---|---|
| **Début mou.** Les 4 premiers lancers font 7 % du score. | Forte | Trois cordes offertes au départ : la part passe à 16 %, le score moyen à 556, et anticiper paie toujours autant. | Testé |
| **Les grands accords n'arrivent presque jamais.** Sans outil, un ×3 toutes les 220 parties environ. | Forte | Avec le Miroir, un ×3 toutes les 5 parties environ. Il faudra plusieurs outils de ce type. | Testé en partie |
| **« Encore un Balatro ».** Score à atteindre et boutique : le marché en est saturé. | Forte | Le score ne se calcule pas dans un coin, il court le long du fil. La comparaison viendra quand même. | À prouver |
| **Abstrait.** Ni personnage ni histoire. | Moyenne | La Nuit sert d'adversaire. Cela restera un jeu sans récit. | À prouver |
| **Lisibilité.** L'ordre des croisements se devine mal, et le Miroir monte jusqu'à 18 cordes à l'écran. | Moyenne | Un aperçu complet avant chaque lancer, et un plafond de cordes. | À prouver |
| **Forte variance.** Score moyen de 281, record à 1 828. | Moyenne | Excellent pour les coups d'éclat, délicat pour fixer les objectifs. | À équilibrer |

## Voisins sur le marché

Aucun jeu trouvé où un fil fait sonner ceux qu'il croise. Les plus proches sont [WooLoop](https://devonazure.com/blog/wooloop-string-art-game/), un puzzle de fil tendu sans score ni combos, et [RoGlass](https://store.steampowered.com/app/2582540/RoGlass/), un roguelite de vitrail à tuiles (98 % d'avis positifs sur 90). Le vitrail est donc un décor déjà vu. Le geste de la harpe, non.

## Milestone 1 et condition d'arrêt

Une seule rosace, jouable, avec l'image et le son définitifs, plus le moteur et le simulateur. Pas de boutique.

**On arrête si** lancer le fil à travers six cordes n'est pas un plaisir en soi, sans score ni objectif.

---

# 2. RETCON

> Tu es un personnage de bande dessinée. L'Auteur vient de dessiner ta mort. Tu as volé sa plume.

Dans la bande dessinée, un « retcon » réécrit après coup un événement passé. Ici, c'est la seule arme du joueur.

## Cinq secondes de vidéo

- **0 à 1 s.** Une planche de huit cases, encre fluorescente sur papier noir. Case 7, le héros est mort.
- **1 à 2 s.** Une carte tombe dans la case 1.
- **2 à 4 s.** Une vague d'encre traverse la page. Les cases 2 à 8 s'effacent et se redessinent, l'une après l'autre.
- **4 à 5 s.** Dernière case : le monstre est à terre, le héros est debout.

## Les règles

1. Une planche de huit cases, **déjà dessinée**. L'ennemi y agit case après case, selon un programme de deux ou trois lignes affiché sous son portrait. Sans toi, le héros meurt.
2. Tu as quatre cartes et quatre gouttes d'encre. Tu insères une carte dans **n'importe quelle case vide**, même la première. Tu repioches après chaque carte.
3. **Toutes les cases suivantes sont recalculées et redessinées.** L'ennemi réagit à la nouvelle histoire.
4. **Chaque action ennemie effacée ou modifiée te rend une goutte d'encre.** Plus la vague est grande, plus tu peux continuer.
5. **Paradoxe.** Si une carte conditionnelle (⚡) s'était déclenchée et ne se déclenche plus, elle revient en main, gratuite et deux fois plus forte. Elle laisse un trou de scénario. Au troisième trou, la page se déchire et c'est perdu.
6. C'est gagné quand la dernière case te montre debout et l'ennemi à terre.

### Les douze cartes simulées

| Carte | Encre | Effet |
|---|---|---|
| Coup | 1 | 3 dégâts. |
| Parade | 1 | Bloque 4 dégâts dans cette case. |
| Croche-pied | 1 | L'ennemi n'agit pas dans cette case. Son programme prend un temps de retard. |
| Encre noire | 2 | L'ennemi perd 1 PV par case, d'ici à la fin de la page. |
| Bombe | 2 | Explose trois cases plus loin : 7 dégâts. |
| Élan | 2 | Tes Coups et tes Ripostes suivants font 2 dégâts de plus. |
| Dette | 1 | +5 PV maintenant, −8 PV à la dernière case si l'ennemi est encore debout. |
| Écho | 1 | Rejoue la carte de la case précédente. |
| Riposte ⚡ | 1 | Si un coup te blesse ici, l'ennemi encaisse autant. |
| Esquive ⚡ | 1 | Si un coup te vise ici, il rate. |
| Rancune ⚡ | 1 | Inflige autant de dégâts que tu en as subi depuis le début de la page. |
| Testament ⚡ | 2 | Si tu meurs ici, tu restes debout à 1 PV et l'ennemi en perd 6. |

### Quatre ennemis simulés

- **La Brute** (16 PV) : 2 dégâts, 2 dégâts, massue à 5, et recommence.
- **Le Duelliste** (15 PV) : si tu pares, il arme son bras (+2). Sinon il frappe, et chaque blessure le renforce.
- **L'Enragé** (17 PV) : 1 dégât, plus 1 par tranche de 5 PV perdus, plus 1 à partir de son cinquième coup.
- **La Sangsue** (13 PV) : 2 dégâts. Blessée dans la case, elle regagne 2 PV en frappant. À refaire, voir les faiblesses.

## Pourquoi c'est profond

Le passé est à la fois le plateau, la ressource et le piège. Une carte posée tôt agit longtemps, mais bouscule tout ce qui suit, y compris tes propres combos. L'ennemi est un petit programme que tu lis et que tu apprends à dérégler. Et les paradoxes récompensent une idée contre nature : saboter exprès ce que tu viens de construire.

## Boucle de jeu

Durées visées, pas encore vérifiées. Le nombre de cartes par combat est mesuré.

- **10 secondes** : une insertion et sa vague.
- **1 à 2 minutes** : une planche, soit 4 à 5 insertions.
- **8 minutes** : un chapitre de trois planches, puis une double page de douze cases contre un assistant de l'Auteur.
- **30 minutes** : un album de trois chapitres. On apprend sur des strips de quatre cases.
- **Entre les parties** : les albums terminés s'exportent en images. Chaque victoire est une histoire dessinée, unique et partageable.

## Une situation palpitante

*Combat réel du simulateur, contre l'Enragé. Le héros part de 10 PV ; le tableau donne ce qu'il lui en reste à la fin de chaque case.*

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Encre | PV ennemi |
|---|---|---|---|---|---|---|---|---|---|---|
| Planche d'origine | 9 | 8 | 7 | 6 | 4 | 2 | ☠ | | 4 | 17 |
| ① Testament en case 7 | 9 | 8 | 7 | 6 | 4 | 2 | 1 | ☠ | 2 | 11 |
| ② Écho en case 2 | 9 | 8 | 7 | 6 | 4 | 2 | 1 | ☠ | 1 | 11 |
| ③ Coup en case 1 | 9 | 7 | 5 | 3 | ☠ | | | | 7 | 11 |
| ④ Testament paradoxal en case 5 | 9 | 7 | 5 | 3 | 1 | 1 | 1 | **1** | 7 | **0** |

**①** Tu meurs en case 7, donc tu y poses ton Testament. Tu survis à 1 PV, l'ennemi en perd 6. La page continue d'une case, et tu meurs en case 8.

**②** Tu poses un Écho en case 2. Il n'y a rien à répéter : la carte ne fait rien. Il te reste une goutte d'encre.

**③** Tu frappes en case 1. L'Écho répète le Coup. Blessé plus tôt, l'Enragé enrage plus tôt : les sept cases suivantes se redessinent et te rendent **sept gouttes d'encre**. Mais il cogne plus fort, et tu meurs maintenant en case 5. Ton Testament de la case 7 n'a plus de mort à venger. C'est un paradoxe : il revient en main, gratuit et doublé.

**④** Tu le poses en case 5, là où tu meurs désormais. Il inflige 12. L'ennemi en avait 11.

Tu gagnes à 1 PV. Pour y arriver, il a fallu **avancer ta propre mort de trois cases**.

## Synergies

| Combinaison | Ce qui se passe |
|---|---|
| **Dette + victoire rapide** | Tu empruntes 5 PV au futur, puis tu effaces le futur où il fallait rembourser |
| **Élan, Écho, puis des Coups** | Chaque Coup passe de 3 à 7 dégâts, mais les deux meilleures cases de la page sont prises |
| **Riposte + Duelliste** | Laisse-le armer son bras, puis rends-lui son meilleur coup |
| **Croche-pied + Brute** | La massue tombe dans une autre case, celle où ta Parade l'attend |
| **Rancune contre Esquive** | Moins tu souffres, moins ta Rancune frappe. Il faut choisir |
| **Testament + frappe précoce** | La scène ci-dessus : mourir plus tôt pour frapper double |

Les **lois** (les reliques) détournent la grammaire de la bande dessinée. Seule la première a été simulée.

- **Gomme usée** : un ennemi redessiné perd 1 PV dans cette case. La vague devient une arme. Contre des ennemis renforcés, les victoires passent de 25,4 % à 44,5 %.
- **Sens de lecture japonais** : la planche se lit de droite à gauche.
- **Pleine page** : deux cases fusionnent. Deux cartes, une seule action ennemie.
- **Hors-champ** : une carte par page se glisse entre deux cases. L'ennemi ne la voit pas.
- **Errata** : le premier paradoxe de la page ne laisse pas de trou.

Quatre styles : **le Papillon** (grandes vagues et Gomme usée), **le Faussaire** (paradoxes et Errata), **le Rentier** (tout poser très tôt) et **l'Endetté** (vivre à crédit et tuer avant l'échéance).

Les boss sont les assistants de l'Auteur. L'un rature une case à chaque insertion, un autre inverse l'ordre de lecture. Dans le duel final, l'Auteur répond à chacune de tes cartes en insérant la sienne.

## Direction artistique

**Image.** Papier noir et deux encres fluorescentes, magenta et cyan. La trame de points des vieux comics est un shader : la taille du point suit la lumière. Les deux encres sont légèrement décalées, comme une impression mal calée. Les personnages sont des silhouettes pleines à contour vif, et ce contour est retracé huit fois par seconde, ce qui donne le tremblement d'un dessin à la main. Une forme égale un comportement : la Brute est un bloc, le Duelliste une ligne, l'Enragé se hérisse à mesure qu'il souffre.

**Mise en scène.** Le cadrage est choisi par code selon l'événement : gros plan sur un coup violent, plan large sur une mort, lignes de vitesse, case penchée. C'est ce qui sépare une planche d'un tableau de bord.

**Son.** Huit cases, huit temps. La page se joue comme une boucle musicale où chaque événement a son timbre. Quand on change la case 1, on entend l'histoire changer.

## Ce que dit la simulation

| Joueur simulé | Victoires |
|---|---|
| Au hasard | 3 % |
| Glouton : le meilleur résultat immédiat | 36 % |
| Toujours la plus grande vague | 51 % |
| Anticipe 2 insertions | 54 % |
| Anticipe 3 insertions | **68 %** |
| *Témoin* : anticipe 2, sans jamais revenir en arrière | 28 % |
| *Témoin* : anticipe 2, sans encre rendue | 25 % |

- Les deux idées centrales sont indispensables. Sans l'une ou l'autre, le taux de victoire est divisé par deux.
- Les paradoxes sont un outil d'expert : 0,01 par combat chez le glouton, 0,43 chez celui qui anticipe trois insertions.

## Faiblesses relevées par le Critique

| Faiblesse | Gravité | Réponse | État |
|---|---|---|---|
| **Dessiner par code des personnages attachants.** Ni un bot ni une capture ne peut dire si le héros a du charme. | Très forte | Commencer le Milestone 1 par une seule case. Si elle ne ressemble pas à de la bande dessinée, on arrête. | À prouver |
| **Des combats perdus d'avance.** Part gagnable en jeu presque parfait, sur 150 combats par ennemi : Enragé 99 %, Duelliste 98 %, Brute 84 %, Sangsue 55 %. | Forte | Refaire la Sangsue, et vérifier par calcul que chaque donne a une solution. | Défaut mesuré, remède à prouver |
| **Charge mentale.** Une trentaine d'insertions possibles à chaque tour. | Forte | Aperçu, lien visible entre cause et effet, et strips de quatre cases pour débuter. | À prouver |
| **Un réflexe suffit presque.** « Toujours la plus grande vague » atteint 51 % de victoires. | Moyenne | Des ennemis qui se renforcent quand on les redessine. | À équilibrer |
| **Syndrome du casse-tête.** Le joueur cherche la solution parfaite et se fige. | Moyenne | Récompenser l'encre restante, pour qu'une bonne solution rapide batte la solution parfaite. | À prouver |
| **Testament paradoxal trop fort.** Les cinq scènes les plus spectaculaires du simulateur reposent toutes sur lui. | Moyenne | Baisser ses dégâts et créer d'autres paradoxes de même ampleur. | À équilibrer |

## Voisins sur le marché

Aucun jeu trouvé où l'on insère une carte dans un tour déjà joué avant que tout le combat soit recalculé. Mais l'habillage et l'idée générale ont des parents :

- [Framed](https://en.wikipedia.org/wiki/Framed_(video_game)) (2014) : on réordonne des cases pour changer l'histoire. Casse-tête écrit à la main, 85 sur Metacritic, jeu de l'année 2014 de Hideo Kojima. La preuve que l'image se comprend tout de suite.
- [Storyteller](https://en.wikipedia.org/wiki/Storyteller_(video_game)) (2023) : les cases suivantes réagissent aux précédentes. Pas de combat, 70 sur Metacritic sur PC.
- [The Fable: Manga Build Roguelike](https://store.steampowered.com/app/3187880/) (2025) : un roguelike où l'on compose une page de manga pour combattre, 91 % d'avis positifs sur 247. La page s'y construit vers l'avant.
- [Timelake](https://store.steampowered.com/app/3296330/Timelake_Time_Travel_Tactics/) (annoncé, sans date) : tactique en équipe avec ses versions passées. **Celui à surveiller.**
- Chrononauts, un jeu de cartes de 2000 sur une chronologie modifiable, a fait l'objet d'un [brevet américain accordé en 2002](https://en.wikipedia.org/wiki/Chrononauts_(game)). Il devrait avoir expiré ; à faire confirmer avant une sortie commerciale.

## Milestone 1 et condition d'arrêt

Une seule planche contre un seul ennemi, avec l'image et le son définitifs, plus le moteur, le simulateur et le vérificateur de solutions. Pas de carte du monde ni de boutique.

**On arrête si** un extrait muet de cinq secondes ne fait pas dire « il change le passé » à quatre personnes sur cinq.

---

# Verdict du Critique

RETCON a le plafond le plus haut : une phrase d'accroche qu'on répète à ses amis, une histoire, et la mécanique la plus riche. Il a aussi le plancher le plus bas. Tout repose sur des personnages dessinés par code, et rien dans notre chaîne de production ne sait dire s'ils ont du charme.

ROSACE est taillé pour nos contraintes. Son image, son mouvement et sa musique sortent des mêmes équations que ses règles. Ses deux défauts mesurés ont chacun un début de remède testé. Son risque est commercial plus que technique : passer pour un Balatro de plus.

**Recommandation : ROSACE.** Choisir RETCON si l'ambition narrative passe avant la certitude d'un résultat magnifique.
