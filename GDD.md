# LE SEPTIÈME COUP — Bible du jeu

**Version 0.1, 28 décembre 2026.** Source : `dossier_selection.pdf`, pages 1, 2, 3 et 8.

> **Que valent les nombres ?** Aucun code de jeu n'existe. Les règles de combat (§ 4) et le Prélat (§ 9) ont été contrôlés par un petit calcul jetable, où des robots se battent à la place des joueurs. Tout le reste est une proposition, à mesurer au milestone indiqué dans `ROADMAP.md`.

1. [Le jeu en une page](#1-le-jeu-en-une-page)
2. [Les pièges du concept, et nos parades](#2-les-pièges-du-concept-et-nos-parades)
3. [Commandes](#3-commandes)
4. [Règles du combat](#4-règles-du-combat)
5. [Lisibilité](#5-lisibilité)
6. [Une partie](#6-une-partie)
7. [Le Barillet : 54 talents](#7-le-barillet--54-talents)
8. [L'équipement : 54 pièces](#8-léquipement--54-pièces)
9. [Ennemis et boss](#9-ennemis-et-boss)
10. [Récit](#10-récit) (révèle la fin)
11. [Image](#11-image)
12. [Son](#12-son)
13. [Options et accessibilité](#13-options-et-accessibilité)

---

## 1. Le jeu en une page

Alma est fossoyeuse sur le dernier train de l'Ouest. Elle vide ses six balles, se jette au milieu de ses ennemis, puis rappelle son plomb, qui traverse tout pour revenir à elle. Quand six retours frappent la même cible, une septième balle part. Personne ne l'a tirée.

**Le geste : tire, plonge, rappelle.**

| De 0 à 1 s | De 1 à 3 s | De 3 à 5 s |
|---|---|---|
| Six coups trouent la procession. Le plomb rougit dans le bois du quai. | Alma glisse sous la masse du Prélat. Six fils lui passent dans le dos. | Le barillet claque. L'armure s'ouvre en corolle et une voix souffle « Maman ? ». |

**Quatre règles, que le joueur apprend avec ses mains**

1. À l'aller, tes balles étourdissent et se plantent dans le décor.
2. Au retour, elles traversent tout ce qui te sépare d'elles.
3. Si tu n'as pas bougé, ton plomb rentre froid et ne fait presque rien. S'il frappe tout près de toi, il est chauffé à blanc et frappe double.
4. Six retours sur la même cible en un seul rappel, et le Septième Coup part.

**Trois piliers**

- **Le courage remplace le calcul.** Tous les fils se rejoignent sur Alma. Plus elle est près de sa cible, plus il en passe à travers, sans viser.
- **Recharger, c'est attaquer.** Le moment le plus faible des autres jeux de tir est ici le plus fort.
- **Les morts parlent.** Chaque balle porte le nom d'un mort, et c'est lui qui revient vers Alma, parce qu'elle est la seule à l'écouter.

**Ce qu'on refuse.** Un aperçu qui fige le temps, un ricochet à calculer, un talent qui n'est qu'un pourcentage.

### Ce qui existe déjà

Le geste « tirer, se replacer, rappeler » n'est pas inédit. Il faut le savoir avant d'en faire notre argument.

| Voisin | Ce qu'il fait | Ce que nous ajoutons |
|---|---|---|
| L'arc de **33 Immortals** (le plus proche) | Les flèches rappelées [blessent sur leur passage et rechargent l'arme](https://allthings.how/33-immortals-1-0-weapon-tier-list-every-weapon-ranked/) | C'est une arme parmi d'autres. Ici, c'est tout le jeu : la chaleur du plomb, les crans, l'arbre, les ennemis et l'histoire en dépendent |
| **Xayah**, dans League of Legends | [Rappelle ses plumes](https://wiki.leagueoflegends.com/en-us/Xayah) ; trois plumes sur une cible l'immobilisent | Six crans et une détonation, et le retour est aussi la recharge |
| **Titan Souls** | [Une seule flèche](https://en.wikipedia.org/wiki/Titan_Souls), qu'on récupère en restant immobile | Six balles, et l'immobilité est punie |
| **Seven Rounds** | Vu de dessus, [une parade recharge le revolver](https://store.steampowered.com/app/4838390) | Autre geste, même envie d'une recharge active |
| **The 7th Shot** | [Un western de tir à la première personne](https://antchu.itch.io/the-7th-shot), avec six balles et une septième | Le jeu n'a rien de commun, mais le titre anglais « The Seventh Shot » est trop proche. À changer avant la page Steam |

---

## 2. Les pièges du concept, et nos parades

**Verdict de `critic-qa-agent` : GARDER, à condition de corriger neuf pièges.** Quatre devaient l'être avant tout code. Le calcul jetable a confirmé la plupart de ses solutions, en a rendu une inutile, et a révélé deux pièges que ni le dossier ni lui n'avaient vus. Au second passage, il a relu ce document et la feuille de route, et fait corriger onze points bloquants.

### Les deux pièges révélés par le calcul

**1. Le casse-tête déguisé.** Avec les règles du dossier, un joueur qui reste loin et aligne parfaitement ses six trajectoires gagne 90 % des combats, contre 64 % pour celui qui va au contact. Le jeu récompensait donc le calcul, c'est-à-dire ce que le PDG a refusé.
*Parade :* le plomb frappe double à moins de 120 px d'Alma, et le Prélat attaque plus vite quand elle s'éloigne. Les deux façons de jouer gagnent maintenant autant (81 et 80 %), et le contact va plus vite : 72 s contre 84.

**2. La rafale.** Tirer et rappeler sans arrêt, en tournant, gagne 94 % des combats si l'on peut tirer pendant le retour.
*Parade :* le **barillet ouvert**. Du rappel jusqu'à la première balle rentrée, impossible de tirer. La rafale tombe à 17 %. La phrase du dossier, « tu peux reprendre le tir dès qu'une chambre se remplit », dit exactement cela.

### Les trois points signalés par le PDG

**La maniabilité de l'aperçu.** Le rappel ne se vise pas : il dépend seulement de la place d'Alma. La souris n'a donc aucun avantage au retour. Les vrais dangers sont ailleurs :

- **Le pouce qui quitte le stick.** Une esquive sur A oblige à lâcher la visée en plein geste. Elle passe sur RB.
- **Le rappel involontaire.** La gâchette gauche s'arme à 35 % de course et ne se relâche que sous 20 %.
- **L'aperçu qui endort.** Il ne ralentit rien : Alma court, esquive et tire pendant qu'elle le tient.
- **Le pavé tactile**, qui ne sait pas faire deux clics à la fois. Une touche de rappel existe aussi au clavier.

*Preuve attendue :* dix minutes sur chaque appareil sans un seul rappel involontaire, et un aperçu tenu moins de 600 ms en général.

**La lisibilité des six trajectoires.** On ne demande pas au joueur de lire six lignes, mais de regarder ses victimes. Un petit barillet s'allume autour de chaque ennemi que les fils vont traverser, un cran par balle, et claque quand il est plein. Les fils inutiles s'effacent. Les encres sont choisies pour rester lisibles en gris (§ 5).

*Preuve attendue :* le PDG voit une image une seconde et dit si le Prélat va prendre les six balles. Juste huit fois sur dix.

**L'équilibre du Prélat de fer.** Le dossier se contredit : si le retour « perce les armures », son bouclier ne sert à rien. Règle retenue : le retour perce tout, sauf un bouclier pris de face. Ensuite, trois défauts à éviter :

- **Le tourniquet.** Rester dans son dos plus de 1,2 s déclenche une volte à 360°.
- **La fuite.** Il vise là où tu vas, pas là où tu es, et il enchaîne plus vite de loin.
- **Le sac à points de vie.** Un Septième Coup ouvre son armure pendant 3 s. Pendant ce temps, tout le blesse, et tu peux enfin lui tirer dessus de face.

*Preuve attendue :* au moins 20 points de victoires entre un joueur correct et un expert, et aucune mort sans issue sur 2 000 combats.

### Les autres pièges

| Piège | Parade exacte |
|---|---|
| **Rappeler sur place.** Les balles refont le trajet de l'aller et retouchent les mêmes cibles | Plomb froid : à moins de 96 px de l'endroit du tir, une balle fait moitié moins de dégâts et n'allume aucun cran |
| **Rappeler après chaque balle** | Rien à ajouter. Le critique proposait un bonus de 0,6 à 1,35 selon la taille de la salve. Le calcul montre qu'il ne sert à rien : une demi-salve ne gagne que 14 % des combats, contre 80 % pour une salve complète |
| **Tourner en rond ou reculer** | Duellistes qui coupent la route, arènes fermées, et le train siffle : après 100 s, une vague arrive toutes les 3 s |
| **Le Septième Coup en deux fois.** Des crans qui restent allumés 3 s font gagner la ronde (60 %) et la rafale (62 %) | Les crans s'éteignent à la fin de chaque rappel |
| **L'arbre à faux choix** | Quatre paliers de deux talents opposés par branche, et aucun talent qui ne soit qu'un pourcentage |
| **La puissance qui ne se voit pas** | Chaque maîtrise change la forme du rappel, chaque gare la taille de la foule |
| **Des pénitents en cagoule pointue.** Dans un western, l'image évoquerait le Ku Klux Klan | Une lanterne de chemin de fer à la place du visage. Elle sert aussi à lire le danger |

### Les mesures

Un combat contre le Prélat, sa procession et des duellistes, avec les règles du § 4. De 50 à 200 combats par ligne, soit une marge d'erreur de 6 à 14 points.

| Façon de jouer | Victoires | Durée d'une victoire |
|---|---|---|
| Immobile, au hasard, sur place, balle par balle ou à reculons | 0 % | |
| Débutant : réagit en 450 ms, rate quatre attaques sur dix | 4,5 % | 102 s |
| Demi-salve : rappelle toutes les trois balles | 14 % | 95 s |
| Rafale : tire et rappelle sans arrêt | 17 % | 196 s |
| Ronde : tourne autour de la foule | 20 % | 202 s |
| Rafale collée au bouclier du Prélat | 21 % | 81 s |
| Traverse le bouclier : y plante ses six balles, passe derrière, rappelle | 46 % | 68 s |
| Se place bien, mais reste loin | 81 % | 84 s |
| **Correct : se place au contact** | **80 %** | **72 s** |
| **Expert : même jeu, réagit en 150 ms** | **100 %** | **70 s** |

| Règle retirée | Conséquence |
|---|---|
| Barillet ouvert | La rafale passe de 17 à 94 % |
| Plomb froid | La rafale passe à 62 %, la ronde à 36 % |
| Plomb blanc et pression à distance | Rester loin bat le contact, 90 à 64 % |
| Crans limités à un rappel | La rafale passe à 62 %, la ronde à 60 % |
| Sifflet du train | La rafale passe à 66 %, la ronde à 38 % |

**Le point encore ouvert : le débutant.** Notre robot débutant ne gagne que 4,5 % des combats. Nous avons essayé treize réglages plus doux : plus de vies, un Prélat plus faible, des annonces plus longues, une zone blanche plus large. Le meilleur le monte à 20 %, et la plupart rendent la ronde ou la rafale rentables, jusqu'à 68 %. On garde donc les valeurs de départ. La difficulté se réglera au Milestone 1, avec de vrais joueurs.

**Depuis le Milestone 1,** le vrai moteur a ses propres mesures, dans `DEVLOG.md`. Elles font foi ; les tableaux ci-dessus gardent la trace du calcul jetable qui a fixé les règles.

**Ce que ces chiffres ne disent pas.** Les robots alignent leurs tirs à la perfection et ne ressentent rien. Le plaisir, la lisibilité et la difficulté réelle se jugeront manette en main.

---

## 3. Commandes

| Action | Manette | Clavier et souris |
|---|---|---|
| Se déplacer | Stick gauche | ZQSD ou WASD, selon la place des touches et non leur lettre |
| Viser | Stick droit, avec 6° d'aide à l'aller | Souris |
| Tirer | RT, maintien possible | Clic gauche, maintien possible |
| Voir les fils | LT maintenue | Clic droit maintenu |
| **Rappeler** | **Relâcher LT** | **Relâcher le clic droit**, ou touche R |
| Esquiver (la ruée) | RB, ou A au choix | Espace |
| Geste (pelle, dynamite…) | LB, ou X au choix | E |

- **Appui bref** sur LT ou le clic droit : le rappel part aussitôt, sans passer par l'aperçu.
- **Mémoire de 100 ms.** Une action demandée un peu trop tôt part dès qu'elle devient possible.
- **La ruée** suit le déplacement, ou la visée si Alma est immobile. Elle n'annule pas l'aperçu.
- **Barillet vide.** Tirer fait un clic sec, et les fils s'allument 250 ms. C'est la seule leçon sur la recharge, et elle n'a pas besoin de texte.
- Tout est réassignable. Le jeu se joue au clavier ou à la manette, pas au doigt.

---

## 4. Règles du combat

**Repères.** Toutes les distances sont en pixels au sol, avant l'écrasement de la vue (§ 5). L'arène mesure 1 280 × 720. Le moteur avance de 60 pas par seconde, et chaque durée tombe sur un nombre entier de pas. **B** désigne les dégâts de base d'une balle : 20 dans la première gare, 36 dans la deuxième, 65 dans la troisième.

### Alma

| | Valeur |
|---|---|
| Vie | 5 coups. Chacun plante un clou dans le cercueil affiché en bas de l'écran ; le cinquième ferme le couvercle. **Arracher un clou** veut dire regagner une vie |
| Taille | Un cercle de 10 px de rayon |
| Vitesse | 260 px/s |
| Ruée | 140 px en 183 ms, invulnérable 150 ms, prête 600 ms après. Elle traverse les ennemis, pas les murs |
| Après un coup reçu | Invulnérable 1 200 ms, un contour ivoire la compte |
| **Frôler** | Lancer sa ruée dans les 150 ms qui précèdent un coup qui aurait touché. « Aurait touché » : la ruée a traversé le coup, ou sans elle Alma, en continuant sa marche, l'aurait pris. Une fois par ruée, jamais dans les 1 200 ms qui suivent un coup reçu. Plusieurs talents s'en servent. Tant que la protection dure, on ne frôle pas, et le double d'une ruée déjà partie s'efface au coup : aucun soin ne se gagne derrière le contour ivoire |
| **Soin** | Chaque frôlement ébranle un clou quand il en reste un à arracher ; le troisième l'arrache (une vie rendue). Deux clous au plus par combat |

### L'aller

- Six chambres. Une balle toutes les 150 ms, à 1 400 px/s, jusqu'à 520 px.
- Elle traverse la chair : 3 points de dégâts, et la cible est étourdie 350 ms. Son attaque est interrompue, sauf pour un boss. Elle ne peut plus être étourdie pendant 2 s.
- Elle se plante dans le décor, ou dans un bouclier. À bout de course, elle tombe au sol. Dans tous les cas, elle se rappelle.

### Le plomb

| État | Quand | Dégâts | Cran |
|---|---|---|---|
| **Froid** | Alma ne s'est pas encore trouvée à 96 px ou plus de l'endroit du tir | × 0,5 | Non |
| **Rouge** | Elle s'en est écartée de 96 px, une fois suffit. Une ruée fait l'affaire | × 1 | Oui |
| **Blanc** | Une balle rouge frappe **au contact** : à moins de 120 px d'Alma, mesurés au bord de la cible | × 2 | Oui |

**L'encens.** Le plomb planté à moins de 90 px d'un Thuriféraire, ou d'un nuage tombé, **s'éteint** : il redevient froid et le reste jusqu'à son retour dans le barillet. S'écarter n'y fait plus rien, il faut le rappeler.

Certains effets rendent une balle **blanche de bout en bout** : elle frappe double sur tout son trajet. Elle doit être rouge, sauf mention contraire.

### Le rappel

- **Maintenir** montre les fils. Le temps ne ralentit pas.
- **Relâcher** rappelle toutes les balles plantées, dans l'ordre du tir, une toutes les 50 ms. C'est une **salve**, même avec une seule balle.
- Elles volent à 1 400 px/s vers l'endroit où se trouve Alma à chaque instant. Courir ou ruer pendant le retour fait donc balayer les fils.
- Elles traversent les murs, les corps et les armures. Rien ne bloque un retour.
- **Barillet ouvert :** aucun tir avant que la première balle soit rentrée, ou que la salve soit finie si aucune ne rentre. Ensuite, chaque chambre pleine peut tirer.
- Une nouvelle salve attend la fin de la précédente.

### Toucher

- Au retour, une balle touche ce qui passe à moins de 24 px d'elle, en plus du corps de la cible. Une fois par cible et par salve. À l'aller, cette marge n'est que de 4 px.
- **Bouclier.** Il couvre 120° devant son porteur. Un retour qui arrive de ce côté fait × 0,25 et n'allume pas de cran. Dans le dos, sur 120°, il fait × 1,5. Sur les flancs, × 1.
- **Balle plantée dans un bouclier.** Elle suit son porteur. Si Alma est devant, elle revient sans le blesser. Si Alma est passée derrière, à plus de 90° de son regard, elle le traverse : × 1, et un cran.

### Crans et Septième Coup

- Chaque balle rouge ou blanche allume un cran sur sa cible. Les crans s'éteignent à la fin de la salve.
- Une cible à zéro point de vie n'agit plus, mais elle compte encore jusqu'à la fin de la salve : elle peut recevoir le Septième Coup.
- **Au sixième cran, tout se fige 100 ms, puis le Septième Coup part dans le dos de la cible.** Il fait autant de dégâts que les retours qu'elle vient d'encaisser, et la moitié à 120 px autour.
- **Le compte est tenu par cible.** Il additionne les dégâts de retour jusqu'au sixième cran compris. Il repart de zéro après le Septième Coup, ou quand les crans s'éteignent. Un seul Septième Coup par cible et par salve.
- Il ouvre l'armure 3 s : le bouclier tombe, il n'y a plus ni face ni dos, et tout fait × 1,5. Sur un boss, un Septième Coup au plus toutes les 4 s.

### Formules

```
retour         = B × munition × chaleur × côté × armure ouverte × talents
Septième Coup  = somme des retours reçus par la cible, jusqu'au sixième cran compris
autour         = moitié du Septième Coup, à 120 px
glas           = 2 × B × armure ouverte
```

- Chaleur : 0,5, 1 ou 2. Côté : 0,25, 1 ou 1,5. Armure ouverte : 1,5, et le côté vaut alors 1. Munition : § 8.
- Chaque talent ou pièce qui multiplie est un facteur à part : les effets se multiplient entre eux. Résultat arrondi à l'entier, 1 au minimum.
- Un **glas** est une onde de 90 px. Ni le glas ni le Septième Coup n'allument de cran. Aucun effet secondaire ne se redéclenche lui-même.

**Six balles dans le dos du Prélat (4 200 points de vie), selon la façon de jouer :**

| | Par balle | Les six | Septième Coup | Total |
|---|---|---|---|---|
| Sur place, plomb froid | 13 | 78 | aucun | **78** |
| De loin, plomb rouge | 26 | 156 | 156 | **312** |
| Au contact, plomb blanc | 51 | 306 | 306 | **612** |

### Ordre dans un pas

1. Lire les entrées. 2. Vagues. 3. Ruée et déplacement d'Alma. 4. Geste de la main gauche. 5. Tir. 6. Balles à l'aller. 7. Chaleur du plomb, encens compris. 8. Départ et vol des balles rappelées. 9. Touches, balle par balle dans l'ordre du tir, puis de la cible la plus proche de la balle à la plus lointaine. Une cible à zéro point de vie n'agit plus à partir d'ici. 10. Crans et Septième Coup. 11. Ennemis et leurs coups. 12. Braises. 13. Ondes et encensoirs. 14. Frôlement et clous. 15. Fin de salve. 16. Retrait des morts.

Les fiches (§ 8) s'appliquent au geste et au frôlement, dans l'ordre où Alma les porte, 64 par pas au plus ; au-delà, le moteur l'écrit au journal.

### Cas limites

| Situation | Règle |
|---|---|
| Alma n'a plus de balle en main | Le rappel reste toujours possible |
| Rappel avec une à cinq balles dehors | Permis. Celles qui sont dans le barillet y restent |
| Balle encore à l'aller au moment du rappel | Elle finit sa course et attend la salve suivante |
| Balle tirée pendant une salve | Elle n'en fait pas partie |
| Balle qui se brise ou se replante au retour | Sa chambre compte comme rentrée si elle se brise, comme encore dehors si elle se replante |
| Porteur du bouclier mort ou désarmé | Ses balles tombent au sol, toujours rappelables |
| Pendant le gel de 100 ms | Toute la simulation s'arrête 6 pas. Les entrées restent en mémoire. Un seul gel par salve |
| Deux cibles atteignent six crans dans la même salve | Un gel, puis deux Septièmes Coups à 100 ms d'écart |
| Alma et le boss meurent au même pas | Victoire |
| Le train repart à 150 s | Il prévient 20 s avant et se met en branle au fond. À 150 s, le combat est perdu, sauf si le Prélat est déjà tombé |
| Pelle sur une braise | Elle repart dans la direction visée à 600 px/s et brûle pour 2 B le premier qu'elle touche. Un bouclier de face l'arrête |
| Ennemi que la cloche relève | Il ne bouge pas pendant 600 ms. Tout peut le toucher |

---

## 5. Lisibilité

**On regarde ses victimes, pas des lignes.** Tant que l'aperçu est tenu, chaque ennemi que les fils vont traverser porte un petit barillet de six chambres. Une chambre s'allume par balle attendue. Quand les six sont pleines, le barillet claque et se met à tourner.

| Élément | Règle |
|---|---|
| Fil utile | Ivoire, 3 px, cerné de 2 px de noir. Des chevrons avancent vers Alma. Il passe à 5 px là où le plomb est blanc |
| Fil qui ne touche personne | Même tracé, à 35 % d'opacité |
| Fil froid | Pointillé, sans lueur |
| Autour d'Alma | Aucun trait dans un rayon de 48 px : on la voit toujours |
| Danger | Une encre réservée, le **vert-de-gris**. Rien d'autre n'a le droit de l'utiliser |
| Tirs ennemis | Pointe pleine cernée de noir, dessinée par-dessus les étincelles |
| Annonce d'une attaque | 400 ms au moins. La lanterne du pénitent vire au vert-de-gris avant qu'il frappe |
| Foule d'annonces | Un boss n'en montre jamais plus de deux à la fois, et laisse toujours une sortie |
| Éclairs | 80 ms au plus, trois par seconde au plus |

**Les encres.** Le sol a une teinte moyenne, pour que les fils clairs et les silhouettes noires s'en détachent tous les deux. Contrastes calculés ; il faut 4,5 pour les fils et 3 pour le reste.

| Gare | Sol | Fils ivoire `#FFF1D6` | Silhouettes `#12080C` | Danger `#58D6C0` |
|---|---|---|---|---|
| Croix-Basse | Brique `#A8432C` | 5,4 | 3,3 | 3,4 |
| Blancsel | Ocre `#80662E` | 4,9 | 3,6 | 3,1 |
| Terminus | Bleu nuit `#3D6C8E` | 5,0 | 3,5 | 3,2 |

En vision simulée sans rouge (protanopie), le vert-de-gris se rapproche de l'ivoire. La forme porte donc toujours l'information, jamais la couleur seule.

**La vue.** Les planches du dossier montrent la scène de profil. Le jeu, lui, se voit de trois quarts haut : le sol est un plan écrasé à 75 % en hauteur, et les silhouettes se dressent dessus. Une ligne droite y reste droite, donc les fils ne mentent pas. L'arène occupe 1 280 × 540 px à l'écran. Les 180 px du haut sont pour le ciel : le grand soleil au pochoir s'y lève, et les boss entrent devant lui. Il reste hors du terrain : un fil ivoire devant le soleil serait presque invisible (contraste de 1,9).

---

## 6. Une partie

Trois gares, quatre combats chacune, environ 20 minutes.

| Étape | Durée visée |
|---|---|
| Le quai | 70 s |
| Premier embranchement | 75 s |
| Second embranchement | 75 s |
| Le boss de la gare | 100 s |
| Après chaque combat : un talent et une pièce | 12 s |
| Retour au train | 25 s |

**Un embranchement** oppose deux sémaphores. Chacun montre la famille de la pièce à gagner et les ennemis qui attendent.

**Le fourgon postal** apparaît une fois par gare, sur l'une des routes. Le dévaliser donne une relique, mais deux Chasseurs se joignent à chaque combat de la gare suivante. À Terminus, ils attendent avec le boss.

**Soins.** Chaque combat gagné arrache deux clous.

**Le train n'attend pas.** Il siffle à 100 s contre un boss, à 90 s ailleurs. Ensuite, une vague arrive toutes les 3 s, et la foule peut monter jusqu'à 28.

**Mourir** ramène au wagon, avec une voix à écouter. L'histoire avance même après une défaite.

### La montée en puissance

| | Croix-Basse | Blancsel | Terminus |
|---|---|---|---|
| B, dégâts de base | 17 | 31 | 55 |
| Points de vie des ennemis | × 1 | × 2,5 | × 6 |
| Foule : à l'entrée / au plus | 8 / 14 | 12 / 20 | 16 / 28 |
| Points de talent à la sortie | 5 | 9 | 12 |

**Deux choses à ne pas confondre.** B = 17 est la **référence du prototype** : un combat sans talent ni pièce, à 3 500 points de vie et 150 s, réglée au simulateur et pas encore jugée par des joueurs. Le tableau ci-dessus est la **progression prévue pour la campagne**, qui n'existe pas encore : 31 et 55 ne sont mesurés par rien avant le Milestone 6, et la référence peut bouger sans que le facteur 1,8 change.

Après chaque boss, le forgeron du train refond le plomb : les balles grossissent et B est multiplié par 1,8. Les vingt améliorations d'une partie (douze talents, huit pièces) doivent chacune ajouter environ 10 % à ce qu'on faisait juste avant. Ensemble, cela donne 3,2 × 6,7, soit près de vingt-deux fois plus de dégâts à la fin qu'au début, pour un objectif de vingt. À mesurer au Milestone 6.

**Ce qui se voit.** Au début, un rappel couche trois pénitents. À la fin, il rase un quai. La première maîtrise arrive au mieux vers 6 min 30, la seconde vers 14 min 30, et chacune change la forme du rappel.

---

## 7. Le Barillet : 54 talents

Six branches en cercle, huit talents chacune, et six passerelles entre voisines. Au centre, une septième chambre que personne n'a jamais ouverte (§ 10).

- **Douze points par partie :** un au départ, puis un après chaque combat, sauf le dernier.
- **Quatre paliers** de deux talents par branche. Le palier II demande 1 point dans la branche, le III en demande 2, le IV en demande 3.
- **Le cinquième point d'une branche ouvre sa maîtrise**, sans la payer. La maîtrise ne compte pas dans les 54.
- **Une passerelle** demande 2 points dans chacune des deux branches, et coûte 1 point.
- Entre deux gares, on peut reprendre un point.

| Forme d'un Barillet fini | Douze points |
|---|---|
| Deux maîtrises voisines | 5 + 5, leur passerelle, 1 talent ailleurs |
| Deux maîtrises éloignées | 5 + 5, 2 talents ailleurs |
| Une maîtrise et deux passerelles | 5 + 2 + 2, deux passerelles, 1 talent |
| Trois passerelles, aucune maîtrise | 2 + 2 + 2 + 2, trois passerelles, 1 talent |

Le critique proposait d'ouvrir une passerelle avec 2 points d'un côté et 1 de l'autre. On garde la règle du dossier : elle donne un sens à la place des branches, puisque deux voisines gagnent une passerelle et deux éloignées un talent de plus.

**Vocabulaire.** *Petit* et *gros* : voir § 9. *Frôler*, *glas*, *blanche de bout en bout* : voir § 4. Ce catalogue donne la règle exacte. En jeu, chaque texte tiendra en quinze mots, et chaque fiche aura les cinq champs du dossier : action, déclencheur, effet, gain, limite.

### Poudre — le tir

*La voix de Josefa, artificière.*

| Palier | Talent | Règle |
|---|---|---|
| I | **Éventail** | Chaque tir lâche aussi deux éclats, à 12° de part et d'autre : 0,4 B, portée 260 px. Ils ne se plantent pas |
| I | **À bout portant** | À moins de 120 px, ton tir emporte un petit ennemi sur 200 px au plus et l'y cloue 700 ms. Compte comme un étourdissement |
| II | **Recul de mule** | La dernière balle du barillet te projette de 160 px en arrière, invulnérable 100 ms |
| II | **Braises** | Une balle rouge plantée brûle ce qui passe à 60 px : 1 B par seconde. Deux braises au plus se cumulent |
| III | **Clou de cercueil** | Tes balles se clouent dans la première chair touchée et la suivent, trois au plus par corps. Le rappel les en arrache : un retour normal, compté du côté où elles sont entrées |
| III | **Fait exprès** | Une balle qui n'a touché personne à l'aller frappe × 3 au contact, au lieu de × 2 |
| IV | **Traînée de poudre** | L'aller sème de la poudre. Au rappel, chaque ligne tirée s'embrase : 1 B à tout ce qui s'y trouve, sans cran |
| IV | **Boulet** | Après un Septième Coup, ton prochain tir frappe 6 B et traverse les boucliers |
| Maîtrise | **Grande salve** | L'aller frappe 1 B au lieu de 3 points de dégâts |

### Aimant — le retour

*La voix de Télesphore, télégraphiste.*

| Palier | Talent | Règle |
|---|---|---|
| I | **Sous tension** | Tant que tu tiens l'aperçu, tes fils rouges coupent : 0,4 B, sans cran, une seule fois par fil et par cible |
| I | **Morse** | Un appui bref ne rappelle que ta balle la plus ancienne, et elle frappe × 1,3. Les appuis rapprochés forment une seule salve, qui se ferme à la sixième balle ou 1,2 s après le premier |
| II | **Crochet** | Après sa première touche, la balle fait un détour par l'ennemi le plus proche, à 160 px au plus |
| II | **Ronde** | Avant de rentrer, chaque balle tourne une fois autour de toi, à 80 px : 1 B, sans cran |
| III | **Long courrier** | Une balle plantée à plus de 400 px de toi allume deux crans au contact, au lieu d'un |
| III | **Court-circuit** | À trois crans, la cible est étourdie 1 s. Boss : 300 ms, une fois par salve |
| IV | **Navette** | Rappuie pendant le retour : les balles te traversent et se replantent 320 px plus loin, déjà rouges. Une fois par barillet |
| IV | **Coupe-feu** | Ton plomb qui rentre efface les tirs ennemis à 40 px. Chaque tir effacé lui ajoute 0,5 B |
| Maîtrise | **Écho** | 400 ms après la salve, chaque balle refait son trajet en fantôme : la moitié des dégâts, sans cran |

### Éperons — la ruée

*La voix de Rosalía, courrière à cheval.*

| Palier | Talent | Règle |
|---|---|---|
| I | **Reprise** | Dès qu'un retour touche, ta ruée se réarme. Une fois par salve |
| I | **Poncho** | Ta première ruée après chaque rappel laisse ton poncho debout 1 s : les ennemis à moins de 200 px l'attaquent à ta place. Boss : 400 ms |
| II | **Frôler la mort** | Frôler un coup rend tout ton plomb planté blanc de bout en bout |
| II | **Coup d'éperon** | Ta ruée frappe 1 B ce qu'elle traverse. Pendant une salve, elle allume aussi un cran |
| III | **Glissade** | Un ennemi traversé en ruée ne peut pas se retourner pendant 800 ms. Boss : 500 ms |
| III | **À-coup** | Chaque ruée arrache ton plomb planté et le replante 160 px plus près de toi. En chemin, il frappe 0,5 B, sans cran |
| IV | **Galop** | Tant que tu cours, ta vitesse monte de 10 % par demi-seconde, jusqu'à 40 %. T'arrêter ou être touchée la remet à zéro |
| IV | **Deux chevaux** | Deux ruées d'affilée, de 110 px chacune |
| Maîtrise | **Cavalcade** | Pendant une salve, ta ruée est prête dès qu'elle finit |

### Fer — la traction

*La voix de Lin Bao, chef de pose.*

| Palier | Talent | Règle |
|---|---|---|
| I | **Tire-fond** | Chaque cartouche qui rentre tire sa cible de 60 px vers toi, un gros ennemi de 20 px |
| I | **Plastron** | Un Septième Coup te forge une plaque qui encaisse un coup. Une seule à la fois, et une toutes les 30 s au plus |
| II | **Tamponnement** | Un ennemi tiré dans un autre, ou dans le décor : 2 B à chacun, étourdis 500 ms |
| II | **Otage** | Le premier petit ennemi tiré jusqu'à toi te sert de bouclier : il encaisse les coups pendant 1,5 s |
| III | **Pied-de-biche** | Une balle rappelée depuis un bouclier l'ébranle. À la troisième, il est arraché. Boss : pendant 3 s |
| III | **Attelage** | Deux cibles touchées par la même balle sont enchaînées 3 s : chacune prend 40 % des coups directs que l'autre reçoit |
| IV | **Enclume** | Quand la salve est rentrée, le sol cède à 110 px autour de toi : 1 B par balle rouge rentrée |
| IV | **Convoi** | Les petits ennemis tirés restent accrochés à toi 2 s, six au plus. Tu les traînes en courant, et ils ne frappent plus |
| Maîtrise | **Voie ferrée** | Les trajets du retour deviennent des rails pendant 3 s. Ce qui s'y trouve glisse vers toi et prend 1 B par seconde, sans cumul |

### Veillée — les spectres

*La voix d'Ozanne, veilleuse de nuit.* Un **Veilleur** est un spectre immobile qui dure 10 s, quatre au plus. À chaque rappel, il court vers toi en ligne droite : 1 B, sans cran. Puis il retourne à sa place.

| Palier | Talent | Règle |
|---|---|---|
| I | **Veilleur** | Un ennemi tué pendant une salve laisse un Veilleur |
| I | **Cierge** | Une balle restée plantée 2 s allume un Veilleur à côté d'elle, une fois par barillet et par balle |
| II | **Tour de garde** | Quand tu tires, chaque Veilleur tire aussi sur ta cible : 0,3 B, et il l'étourdit |
| II | **À ta place** | Un coup qui t'aurait touchée éteint le Veilleur le plus proche, à 200 px au plus. Une fois toutes les 8 s |
| III | **Témoins à charge** | Le passage d'un Veilleur allume un cran, deux au plus par cible et par salve |
| III | **Relève** | Rue vers un Veilleur, à 360 px au plus : vous échangez vos places |
| IV | **Procession** | Jusqu'à huit Veilleurs, et ils avancent vers l'ennemi le plus proche |
| IV | **Dernières volontés** | Un Veilleur qui s'éteint sonne un glas |
| Maîtrise | **Nuit blanche** | Chaque ennemi tué par une salve se relève et court avec elle jusqu'à toi : 2 B à ce qu'il traverse. Une seule génération |

### Glas — les détonations

*La voix de Barnabé, sonneur.*

| Palier | Talent | Règle |
|---|---|---|
| I | **Unisson** | Tous les trois impacts de retour sur une même cible, un glas sonne sur elle |
| I | **Chaux vive** | Quand la salve est rentrée, chaque ennemi à moins de 80 px du point de rappel explose : un glas chacun |
| II | **Report de peine** | Dès qu'une cible meurt, ses crans et les dégâts déjà comptés sautent sur l'ennemi le plus proche, à 160 px au plus. Elle n'en reçoit plus |
| II | **Minute de silence** | Après un Septième Coup, le monde se fige 800 ms. Toi seule bouges. Une fois toutes les 6 s |
| III | **Volée de cloches** | Quand un Septième Coup part, toute autre cible à trois crans ou plus détone aussi, à moitié. Ces détonations ne comptent pas comme des Septièmes Coups |
| III | **Sursis** | Les crans tiennent 1 s de plus après la salve |
| IV | **Fosse commune** | Le Septième Coup ouvre une fosse de 90 px pendant 4 s. Les petits ennemis y tombent, les gros s'y embourbent |
| IV | **Rémission** | Le premier Septième Coup de chaque combat t'arrache un clou |
| Maîtrise | **Bourdon** | Chaque retour qui touche sonne : une onde de 60 px, 0,5 B, sans cran |

### Passerelles

| Entre | Talent | Règle |
|---|---|---|
| Poudre et Aimant | **Contrecoup** | Quand la salve est rentrée, ton arme crache un cône de feu vers ta visée, sur 220 px : 0,5 B par balle rouge rentrée |
| Aimant et Éperons | **Coup de fouet** | Ruer pendant le retour permet aux balles encore en vol de frapper une seconde fois les mêmes cibles |
| Éperons et Fer | **Lasso** | Ta ruée accroche le premier petit ennemi traversé et le traîne jusqu'à ton arrivée, étourdi 600 ms |
| Fer et Veillée | **Croque-morts** | En courant vers toi, tes Veilleurs emportent les petits ennemis sur 120 px |
| Veillée et Glas | **Requiem** | Une balle qui traverse un Veilleur sonne un glas à cet endroit, une fois par Veilleur et par salve |
| Glas et Poudre | **Poudrière** | Un glas qui atteint une balle plantée la fait exploser : 2 B à 60 px, une fois par seconde. Elle reste plantée |

### Déjà passés au calcul

Certains talents touchent aux règles qui empêchent de gagner sans se placer. Nous en avons essayé neuf, un par un, dans le calcul jetable : les 60 mêmes combats pour chaque façon de jouer, à 13 points près. « Paresseux » désigne la meilleure des façons de jouer sans se placer. Les 99 autres talents et pièces restent à mesurer.

| Essai | Correct | Paresseux | Décision |
|---|---|---|---|
| Sans rien | 78 % | 12 % | |
| *Reprise* | 80 % | 13 % | Gardé |
| *Coup de fouet* | 78 % | 8 % | Gardé |
| *Clou de cercueil*, trois balles par corps | 80 % | 23 % | Gardé |
| *Fait exprès*, × 3 au contact | 87 % | 28 % | Gardé |
| Corde de pendu | 88 % | 27 % | Gardée |
| *Grande salve* | 78 % | 38 % | À surveiller |
| *Sursis*, 1,5 s | 88 % | 42 % | Réduit à 1 s |
| *Long courrier*, deux crans au contact | 87 % | 45 % | À surveiller |
| *À bout portant*, première version : plomb blanc de loin | 77 % | 48 % | **Refusé et réécrit** |
| *Long courrier*, première version : balles plus larges | 93 % | 85 % | **Refusé et réécrit** |

**La leçon.** Tout bonus au retour qui marche de loin profite à celui qui tourne en rond. Nos talents de dégâts paient donc au contact.

---

## 8. L'équipement : 54 pièces

Sept emplacements : une carcasse, un barillet, des munitions, des éperons, une relique et deux techniques, **un rappel** et **un geste**. Après un combat, on choisit une pièce parmi trois. Elle remplace celle que l'on porte.

On part avec les six pièces marquées *départ*, sans relique. Dix-huit autres peuvent tomber dès la première partie. Les trente dernières se débloquent au wagon, une par déposition (§ 10).

### Carcasses — comment part la balle

| Pièce | Règle |
|---|---|
| **La Fossoyeuse** (*départ*) | Une balle toutes les 150 ms, portée 520 px |
| **Canon scié** | Portée 260 px. L'aller frappe 0,5 B et repousse de 90 px |
| **La Longue** | Maintiens 350 ms : la balle frappe 2 B à l'aller, traverse les boucliers et porte à 900 px. Tir simple : une balle toutes les 300 ms |
| **Dos à dos** | Chaque pression tire deux balles, une devant et une derrière. S'il n'en reste qu'une, elle part devant |
| **L'Harmonica** | Chaque pression tire jusqu'à trois balles en éventail de 20°, puis 350 ms d'attente |
| **Mortier de quai** | La balle passe au-dessus de la foule et se plante où tu vises, à 520 px au plus : 1 B à 50 px autour. À la manette, plus le stick est penché, plus elle va loin |

### Barillets — combien de balles, et comment elles comptent

| Pièce | Règle |
|---|---|
| **Ordonnance** (*départ*) | Six chambres |
| **Barillet à un coup** | Une seule balle, lourde : 3 B. Ses crans tiennent 4 s, mais un retour qui rate la cible les efface |
| **Trinité** | Trois chambres, 1,4 B par balle. Chacune allume deux crans |
| **Neuvaine** | Neuf chambres, 0,75 B par balle. Six crans suffisent toujours |
| **Roulette** | À chaque barillet, une balle tirée au sort brille : elle revient blanche de bout en bout et allume deux crans |
| **Métronome** | Le rappel part tout seul, 1,2 s après la dernière balle plantée. Une salve entièrement rouge gagne un cran |

### Munitions — ce que la balle fait à la chair

| Pièce | Règle |
|---|---|
| **Plomb nu** (*départ*) | 1 B |
| **Mitraille de chœur** | Trois grains par cartouche, 0,45 B chacun, dispersés sur 14°. Une cartouche n'allume qu'un cran par cible |
| **Balles barbelées** | 0,8 B. Les petites cibles touchées sont traînées jusqu'au point de rappel, six au plus |
| **Balles de sel** | 0,6 B, puis 0,9 B en 3 s. Les brûlures se cumulent |
| **Balles de verre** | Éclatent sur la première cible du retour : 1,4 B à 70 px autour, un cran sur la cible seule. Elles ne vont pas plus loin, et leur chambre se remplit aussitôt |
| **Balles ramées** | 0,7 B. Une chaîne relie chaque balle à la suivante : 0,6 B à ce qui passe entre les deux. Seule, une balle s'enchaîne à toi |

### Éperons — ce que devient l'esquive

| Pièce | Règle |
|---|---|
| **Éperons de deuil** (*départ*) | Ruée de 140 px, invulnérable 150 ms, prête 600 ms après |
| **Talon ferré** | Plus de déplacement : un coup de talon pare pendant 200 ms. Un coup paré étourdit l'attaquant 1 s et compte comme un frôlement. Pour les talents, c'est une ruée, sauf cinq (voir plus bas) |
| **Patins de rail** | Maintiens pour glisser à 420 px/s, 1,2 s au plus. Invulnérable les 120 premières ms |
| **Éperons fantômes** | Tu disparais et reparais 190 px plus loin, à travers les murs. Prête 800 ms après |
| **Éperons de rodéo** | Rue sur un ennemi : tu le montes 1,5 s et tu le diriges contre les siens. Il encaisse les coups à ta place. Boss : 600 ms |
| **Éperons à mèche** | La ruée laisse une mèche : 500 ms plus tard, tout son trajet explose, 1,5 B |

### Rappels, première technique — comment revient le plomb

| Pièce | Règle |
|---|---|
| **Au poignet** (*départ*) | Tout rentre en ligne droite, une balle toutes les 50 ms |
| **Pas fantôme** | Frôler un coup rappelle aussitôt tout ton plomb, blanc de bout en bout, même les balles pas encore rouges. Tout autre rappel rentre froid |
| **Caveau mobile** | Appuyer pose un cercueil à tes pieds, relâcher y rappelle ton plomb. Le couvercle claque : un glas. Touche le cercueil pour reprendre tes balles. Sinon, elles rentrent seules après 4 s, ce qui compte comme une salve |
| **La Traîne** | Tant que tu maintiens, 3 s au plus, ton plomb te suit à 140 px et frappe 0,15 B toutes les 250 ms, sans cran. Relâche, et il rentre |
| **L'Appelée** | C'est toi qui vas au plomb. Tu files à 1 400 px/s jusqu'à ta balle la plus lointaine, invulnérable : 3 B à ce que tu traverses. Les autres te rejoignent. Une fois toutes les 3 s ; sinon, tout rentre au poignet |
| **La Faux** | Avant de rentrer, ton plomb pivote d'un quart de tour autour de toi, à 260 px au plus : 1 B, sans cran |

### Gestes, seconde technique — ce que fait l'autre main

| Pièce | Règle |
|---|---|
| **Coup de pelle** (*départ*) | Un arc de 120° sur 105 px, dangereux pendant six pas (100 ms) : 1 B (un quart sur un bouclier de face), repousse de 100 px et renvoie les tirs. Un petit est étourdi 300 ms et son coup est coupé ; un gros ne recule que de 25 px ; un boss ne bouge pas. Toutes les 1,5 s |
| **Drap mortuaire** | Un drap tendu à 240 px pendant 3 s arrête les tirs ennemis, et ton plomb s'y plante. Toutes les 8 s |
| **Dynamite** | Explose après 700 ms : 5 B sur 110 px. Le plomb planté dedans rougit. Toutes les 9 s |
| **Sifflet de quai** | 900 ms plus tard, une draisine traverse l'arène sur ta ligne de visée : 6 B. Toutes les 18 s |
| **Duel au soleil** | La foule recule et se fige 2,5 s. Ta cible et toi seules bougez. Toutes les 25 s |
| **Mise en terre** | Tu t'enterres 800 ms, invulnérable, et ressors jusqu'à 160 px plus loin : 2 B autour. Toutes les 10 s |

### Reliques — ce qui casse une règle

| Pièce | Règle |
|---|---|
| **Cloche fêlée** | Chaque glas sonne deux fois : la seconde onde, 300 ms plus tard, porte à 130 px. Un Septième Coup sonne aussi un glas |
| **Montre arrêtée** | Le coup qui devait te tuer arrête le temps 1 s et te laisse une vie. Une fois par gare |
| **Corde de pendu** | Toute cible a toujours au moins un cran allumé |
| **Miroir de poche** | La première balle de chaque salve a un reflet, qui arrive du côté opposé et allume aussi un cran |
| **Clou rouillé** | Quand il ne te reste qu'une vie, tout ton plomb est blanc de bout en bout |
| **Fer à cheval** | Une balle qui n'a touché personne au retour te traverse et se replante 200 px derrière toi, déjà rouge |
| **Bague de fiançailles** | Les deux premières cibles touchées par une salve partagent leurs crans |
| **Lanterne sourde** | Après un frôlement, les ennemis te perdent de vue pendant 1 s |
| **Flasque de la veuve** | Entrer dans une gare arrache tous tes clous |
| **Dé pipé** | Le butin propose quatre pièces au lieu de trois |
| **Billet simple** | Un treizième point de talent, et deux vies de moins |
| **Boîte à musique** | Elle joue une note toutes les 8 s. Un rappel lancé sur la note, à 250 ms près, est blanc de bout en bout |
| **Dent en or** | Un Septième Coup qui tue glisse une balle de plus dans ton prochain barillet |
| **Voilette** | Les tirs ennemis qui croisent tes fils ralentissent de moitié |
| **Œil de verre** | Chaque attaque s'annonce 150 ms plus tôt |
| **Semelle aimantée** | Marcher sur une balle plantée la reprend aussitôt. Elle frappe 3 B à son prochain aller |
| **Chapelet de douilles** | Chaque Septième Coup du combat élargit le suivant de 20 px |
| **Horaire falsifié** | Le train siffle deux fois plus tôt, mais chaque combat gagné rapporte deux pièces |

### Trois builds à rechercher

Une salve parfaite dans le dos d'un boss, sans rien d'autre, vaut **36 B** : dix-huit pour les six balles blanches, dix-huit pour le Septième Coup.

| | Les grandes orgues | L'enterrement express | La sixième danse |
|---|---|---|---|
| **Pièces et talent** | Mitraille de chœur, *Unisson*, cloche fêlée | Balles barbelées, caveau mobile, *Chaux vive* | Barillet à un coup, pas fantôme, *Reprise* |
| **Le geste** | Tirer dix-huit grains, se coller au boss, tout rappeler | Poser le cercueil au milieu d'eux, fuir, relâcher | Attendre le coup, le frôler, recommencer six fois |
| **Ce que ça donne** | Dix-huit retours et sept glas, sonnés deux fois : **74 B** sur la cible et 39 B sur chaque voisin | Avec six prisonniers : **15 B** sur chacun, 89 B en tout | 6 B par passage. Au sixième, **72 B** en tout |
| **Point faible** | De loin, la gerbe se disperse | Un boss seul ne se laisse pas traîner, et il faut revenir chercher son plomb | Un seul raté efface la série, et c'est l'ennemi qui donne le rythme |

### Ce qui se marie

Huit combinaisons à chercher, en plus des trois builds. Chacune crée un geste, pas un pourcentage.

| Nom | Pièces et talents | Ce qu'on fait |
|---|---|---|
| **Le ressac** | Mitraille, *Navette*, *Bourdon* | La gerbe te traverse, se replante, et revient : trente-six impacts, autant d'ondes |
| **La gifle** | Talon ferré, *Frôler la mort* | Parer chauffe à blanc tout le plomb planté |
| **Le carambolage** | *Tire-fond*, *Tamponnement*, *Convoi* | La foule se fracasse contre elle-même, puis te suit en laisse |
| **La veillée d'armes** | *Cierge*, *Dernières volontés*, *Poudrière* | Les balles allument des spectres, qui explosent et font sauter les balles |
| **La vrille** | *Glissade*, *Coup d'éperon*, *Cavalcade* | Traverser le Prélat trois fois pendant que le plomb rentre : trois crans de plus |
| **La contagion** | Balles ramées, *Report de peine*, *Volée de cloches* | Un mort passe ses crans au suivant, et toute la file détone |
| **Les pompes funèbres** | Caveau mobile, barbelées, *Fosse commune* | On attire, on enferme, on enterre |
| **La diligence** | Patins de rail, *À-coup*, *Galop* | On ne s'arrête plus : le plomb suit la course et laboure la foule |

### Ce qui se contredit

**Règle générale.** Un talent sans effet avec l'équipement porté est grisé dans l'arbre, et le butin le signale avant le choix. On ne perd jamais un point par surprise.

| Si l'on porte | Alors |
|---|---|
| **Talon ferré** | On ne se déplace plus en parant : *Coup d'éperon*, *Glissade*, *Relève*, *Lasso* et *Deux chevaux* sont grisés. Les autres talents de ruée marchent |
| **Mortier de quai** | L'aller ne touche que sous l'impact : *Clou de cercueil*, *Grande salve* et *Éventail* partent de là |
| **Barillet à un coup** | *Unisson* et *Court-circuit* comptent d'un rappel à l'autre, tant que la série tient |
| **Pas fantôme** | Tout rappel sans frôlement rentre froid, y compris ceux du Métronome, de *Morse* et de la Boîte à musique |
| **Caveau mobile** | *Enclume*, *Chaux vive*, *Convoi* et *Tire-fond* visent le cercueil. Le plomb blanc, lui, se mesure toujours depuis Alma |
| **La Traîne** | *Sous tension* est grisé : c'est la même main |
| **Métronome** | Il lance le rappel que tu portes. Avec La Traîne, le plomb rentre tout droit |
| **L'Appelée** | *Navette* est grisée : c'est Alma qui voyage |
| **Clou rouillé** | *Rémission* te soigne, donc l'éteint. C'est voulu |

### 36 pistes : six munitions, six rappels

| | Au poignet | Pas fantôme | Caveau mobile | La Traîne | L'Appelée | La Faux |
|---|---|---|---|---|---|---|
| **Plomb nu** | La base : plonger, rappeler | La contre-attaque pure | L'appât : ils entourent le cercueil | Un fléau au bout du bras | Tu es la septième balle | La moisson |
| **Mitraille** | **Les grandes orgues** | La gerbe en riposte | Le cercueil clouté | Un râteau de dix-huit dents | Tu fends la foule, la gerbe la referme | Un rideau de plomb |
| **Barbelées** | La foule ramenée à tes pieds | Qui frappe est happé | **L'enterrement express** | Le chalut | Rendez-vous forcé à l'autre bout | Le troupeau rabattu |
| **Sel** | Saler, puis fuir | Chaque erreur s'infecte | Le saloir | Un sillage qui brûle | La traversée brûlante | La terre salée |
| **Verre** | Six grenades qui rentrent | La vitrine brisée au dernier instant | La mine sous tes pieds | Un lustre qu'on fait tournoyer | Tu arrives, tout éclate | Du verre pilé en arc |
| **Ramées** | Le filet qui se referme | Le collet | Le cercueil cadenassé | La herse | Le fil à couper le beurre | La faucheuse |

Le critique écartera au Milestone 4 les pistes qui se jouent de la même façon.

---

## 9. Ennemis et boss

**Règles communes**

- Un coup reçu plante un clou, quel que soit l'ennemi.
- Un **petit** ennemi se laisse tirer, traîner et projeter. Un **gros** bouge à peine. Un boss ne se déplace que de lui-même.
- Dans la foule, quatre ennemis au plus attaquent en même temps.
- Rien n'apparaît à moins de 200 px d'Alma, et rien n'attaque depuis l'extérieur de l'écran.

**Douze ennemis.** Chacun oblige à jouer autrement. Points de vie donnés pour Croix-Basse : × 2,5 à Blancsel, × 6 à Terminus.

| Ennemi | Taille | Vie | Vitesse | Ce qu'il fait | Ce qu'il oblige à faire |
|---|---|---|---|---|---|
| **Pénitent** | Petit | 40 | 70 px/s | Marche en rangs. Coup à 58 px, annoncé 500 ms | Traverser une foule |
| **Pénitent blindé** | Gros | 60 | 55 px/s | Bouclier de 120°, qu'il tourne à 120°/s. Coup annoncé 600 ms | Passer derrière |
| **Duelliste** | Petit | 60 | 190 px/s | Rôde entre 230 et 300 px, puis charge sur 320 px. Annoncé 450 ms | Ne pas tourner en rond |
| **Sonneur** | Petit | 50 | 60 px/s | Toutes les 6 s, sa cloche relève trois pénitents. Annoncé 800 ms | Choisir une cible dans la masse |
| **Thuriféraire** | Petit | 50 | 65 px/s | Lance une braise lente, annoncée 500 ms. Son encens éteint le plomb planté à moins de 90 px | Surveiller son plomb |
| **Limier** | Petit | 20 | 230 px/s | Chasse en meute de cinq. Morsure annoncée 400 ms | Rappeler tout contre soi |
| **Contrôleur** | Petit | 70 | 110 px/s | Ramasse ton plomb planté, trois balles au plus. Rappelle-les : elles lui déchirent le ventre, blanches | Se servir d'un ennemi comme décor |
| **Pleureuse** | Petit | 60 | 150 px/s | N'attaque pas. Elle vole une balle et s'enfuit. Rappelle-la à temps, ou perds cette chambre pour le combat et gagne une voix de plus au wagon. Elle ne prend jamais ta dernière balle | Choisir entre son plomb et son histoire |
| **Chasseur au lasso** | Gros | 90 | 120 px/s | Lasso à 320 px, annoncé 600 ms : il t'attire de 180 px | En profiter pour plonger |
| **Chasseur à la longue-vue** | Petit | 50 | 80 px/s | Une ligne de visée pendant 900 ms, puis un tir à 1 200 px/s. Il change de place ensuite | Bouger |
| **Riveteur** | Gros | 110 | 50 px/s | Trois rivets en éventail, annoncés 500 ms. La pelle les renvoie | Lire des tirs croisés |
| **Wagonnet** | Gros | 150 | 300 px/s | Traverse l'arène sur ses rails, annoncé 800 ms. Il écrase tout le monde, les siens compris | Attirer la foule sur la voie |

Les cinq premiers vivent à Croix-Basse. Limier, Contrôleur et Pleureuse arrivent à Blancsel, Riveteur et Wagonnet à Terminus. Les deux Chasseurs ne viennent que si l'on a dévalisé un fourgon.

**Le mélange de base** vient du dossier : des rangs blindés, qui obligent à se placer, et des duellistes, qui empêchent d'attendre.

**Le Sonneur** (16 px de rayon) reste entre 260 et 430 px d'Alma. Sa première cloche sonne à 3 s, puis toutes les 6 s, et relève jusqu'à trois pénitents : sur les tombes les plus récentes à plus de 200 px d'Alma, sinon autour de lui. Jamais au-delà du plafond de la foule. **Menée au bout, la cloche rend 150 PV au Prélat.** Une balle ou la pelle qui la coupe la reporte de 4 s. Un seul à la fois. Il ne compte pas parmi les quatre attaquants.

**Le Thuriféraire** (15 px) va vers le milieu du plomb planté, sans jamais approcher Alma à moins de 170 px ; sans plomb, il rôde à 260 px. Il jette sa braise toutes les 2,5 s, à 430 px au plus : 200 px/s (plus lente qu'Alma), 9 px de rayon, visée là où elle va, éteinte après 4 s. **Toutes les 2,5 s aussi, il jette un nuage d'encens au milieu du plomb planté,** de n'importe où : le nuage tombe après 500 ms, fume 3 s et éteint le plomb comme lui, à 90 px. Deux au plus.

### Le Prélat de fer — Croix-Basse

L'aumônier de la ligne. Il porte une armure forgée dans l'épave du train qu'il avait béni.

**4 200 points de vie au Milestone 1, 3 500 au Milestone 2** (phases, escorte et cloche comprises), contre une Alma sans talent. Environ 8 000 dans une vraie partie, où elle arrive avec six améliorations.

| Attaque | Quand | Annonce | Effet | L'ouverture |
|---|---|---|---|---|
| Balayage | Alma à moins de 230 px | 700 ms, un peu plus si ta ruée vient de partir | 240° devant lui, sur 170 px | Il ne tourne plus : passe dans son dos |
| Charge | Au-delà | 700 ms | Fonce vers l'endroit où tu vas, 520 px/s, 700 px au plus (500 laissait une boucle aveugle contourner le combat) | Contre un mur, il reste sonné 1,2 s |
| Onde de cloche | Partout | 800 ms | Un anneau qui s'élargit à 300 px/s, jusqu'à 420 px | Se traverse d'une ruée |
| Encensoirs | Au-delà de 170 px | 700 ms | Trois cercles de 62 px sur ta route | Rapproche-toi |
| Volte | Alma dans son dos, ou collée à lui, depuis 1,2 s | 600 ms, plus long de près et contre un mur | Tout autour, sur 170 px | Sors du cercle : l'élan t'en laisse le temps |

- **Il marche** à 80 px/s et pivote à 70°/s. À 150 px de lui, Alma tourne à 99°/s : elle finit toujours par le déborder.
- **Pendant une attaque et 500 ms après, il ne pivote plus.** C'est l'ouverture normale.
- **Il souffle** 1 s entre deux attaques, 100 ms seulement si Alma est à plus de 200 px. Sans cela, rester loin gagne plus que le contact. À 300 ms, un aller-retour fait sans le regarder le contournait.
- **Il n'est jamais étourdi** par l'aller.
- **Un coup peut attendre**, quand aucune marche ne sortirait Alma de tout ce qui vient : jamais plus d'une seconde par annonce. L'anneau, les encensoirs et le son continuent d'avancer jusqu'à l'impact réel.
- **Phases, à partir du Milestone 2.** Aux deux tiers de sa vie, sa charge part deux fois de suite et deux pénitents blindés l'escortent. Au dernier tiers, son armure pend, ouverte pour de bon : tout le blesse, et il charge trois fois de suite. Chaque charge suivante revise et s'annonce 600 ms ; un mur rompt la série et le sonne. Les deux blindés entrent à ses côtés, une seule fois, et restent près de lui tant qu'Alma est à plus de 120 px d'eux ; **tant que l'un d'eux vit, le Prélat n'encaisse que la moitié.** Si la foule est au plafond, ce sont deux pénitents proches de lui qui revêtent l'armure. **Au dernier tiers, son balayage est couronné :** annoncé 700 ms comme le balayage, il crache en plus huit braises en rond à 400 px/s, la première droit sur Alma. La pelle peut les lui renvoyer. Chaque phase neuve appelle aussitôt une charge.

**Le geste des vidéos.** Tire-lui dessus de face : les six balles se plantent dans son bouclier. Traverse-le d'une ruée et rappelle. Elles lui passent toutes au travers. Dans notre calcul, ne jouer que cela gagne au mieux 46 % des combats, contre 80 % en le contournant, mais déclenche presque deux fois plus de Septièmes Coups. C'est spectaculaire et risqué, sans être obligatoire.

### Le combat de référence du Milestone 1

Ces valeurs sont celles du calcul jetable. Avec elles et des robots semblables (décrits dans `ROADMAP.md`), le vrai moteur doit donner des résultats proches du § 2. S'il s'en écarte, on cherche pourquoi avant d'aller plus loin. Les portées vont du centre de l'ennemi au bord d'Alma.

| | Rayon | Forme du coup | Annonce | Coup | Récupération | Repos |
|---|---|---|---|---|---|---|
| **Pénitent** | 16 px | Secteur de 70°, portée 58 px | 500 ms | 83 ms | 600 ms | 0,8 à 1,5 s |
| **Pénitent blindé** | 18 px | Secteur de 70°, portée 62 px | 600 ms | 83 ms | 700 ms | 1 à 1,7 s |
| **Duelliste** | 15 px | Charge de 320 px à 600 px/s, large comme lui. S'arrête à 230 px, attaque dès 300 | 450 ms | 533 ms | 700 ms | 1,5 à 2,2 s |
| **Prélat** | 44 px | Voir plus haut. Sa charge est large comme lui, son onde épaisse de 28 px | 600 à 800 ms | 83 ms, ou la charge | 500 ms | 1 s, ou 100 ms de loin |

- **Choix du Prélat.** À moins de 230 px : balayage sept fois sur dix, onde sinon. Au-delà : charge sept fois sur dix, onde sinon. À plus de 170 px, les encensoirs remplacent l'attaque prévue une fois sur trois.
- **Visée.** Le Prélat et le Duelliste tirent là où tu vas. C'est indispensable : sans cela, tourner en rond gagne 49 % des combats. À chaque pas, la vitesse lissée d'Alma vaut `v = 0,85 v + 0,15 × vitesse du pas`. La charge du Prélat vise `Alma + v × (42 + distance / 8,7)`, celle du Duelliste `Alma + v × (27 + distance / 10)`. Les trois encensoirs visent `Alma + v × 26`, `42` et `58`, et tombent ensemble après 700 ms.
- **Marche.** Le Prélat s'arrête à 120 px d'Alma. Pénitents et Duellistes se tournent aussitôt, seuls les boucliers prennent du temps. Les ennemis se repoussent entre eux, et les toucher ne blesse pas.
- **Volte.** Alma doit rester 1,2 s dans les 120° de son dos, à moins de 260 px, ou sous son armure, à moins de 44 px, de quelque côté que ce soit : sans cela, un pas de côté par seconde donnait un abri. En sortir ne remet pas le compte à zéro (arbitrage du PDG, Milestone 2) : il redescend près de sept fois moins vite qu’il ne monte (0,15 par pas), et la volte le vide. À 0,25, un joueur aveugle qui alternait 30 pas dans le dos et 60 sur le flanc gagnait 12 points de plus que le débutant. L'élan dure 600 ms, et davantage de près : 300 ms de réaction plus le temps de sortir à pied, recalculé à la fin de ces 300 ms d'après l'endroit où la ruée en cours la pose. Contre un mur, on compte le chemin le long du bord : jusqu'à 1,2 s dans un coin. Une volte en anneau, qui épargnait le centre, laissait un abri d'où un robot gagnait 99,7 % des combats : ne pas y revenir.
- **Sans ruée, le coup attend (Milestone 2).** 300 ms après une annonce, si la ruée d'Alma est partie ou se recharge et qu'aucune marche ne la sort de tout ce qui est annoncé, les annonces en cours attendent ensemble, 1 s au plus : balayage, volte, charge, pénitents, duelliste, braise et encensoirs, qui restent en l'air. L'onde de cloche, plus rapide qu'elle, attend que la ruée soit revenue. Un coup déjà parti n'attend pas. Le balayage garde en plus sa règle : il attend qu'on ait pu sortir de sa portée. Pour un joueur normal, cela arrive dans 2 combats sur 100, le plus souvent quelques centièmes de seconde. Les coups sans issue passent de 15 à 0 sur les cinq profils de 2 000 combats.
- **Charge du Prélat.** Elle touche à moins de 54 px, de centre à centre. Contre un mur, elle s'arrête à 50 px du bord, et lui ne s'approche jamais plus près des côtés, pour ne pas sortir de l'écran ; en le longeant à moins de 30°, elle continue.
- **Terrain.** Quatre murs, aucun obstacle : les balles se plantent dans les bords ou tombent au sol. Alma part en (240, 360).
- **Vagues.** Huit pénitents à l'entrée, en x 1 020 et 1 080, y 150, 290, 430 et 570. Premier repos : 0,5 à 1,5 s. Puis, toutes les 9 s, en alternance : quatre pénitents et un duelliste, ou deux blindés et deux pénitents. Quatorze à l'écran au plus. Chaque ennemi entre en x 30 ou 1 250, au hasard, et en y 110, 235, 360, 485 ou 610. **À partir du Milestone 2,** quatre vagues se suivent : quatre pénitents et un duelliste ; deux blindés, un Thuriféraire et un pénitent ; trois pénitents, un Sonneur et un duelliste ; deux blindés et deux pénitents. Un pénitent remplace un Sonneur ou un Thuriféraire en trop.
- **Le Prélat entre à 30 s,** en (1 200, 360). Le train siffle à 100 s : une vague toutes les 3 s, et 28 à l'écran au plus.
- **Fin.** Le combat est gagné à la mort du Prélat.

Le calcul ne limitait pas le nombre d'attaquants. Les limiter à quatre ne change rien pour « correct » (78 %).

### Midi-Moins-Une — Blancsel

La meilleure gâchette de la Compagnie. Elle a le même revolver qu'Alma, et ses balles reviennent aussi. Environ 46 000 points de vie.

- **Son rappel.** Elle plante trois balles derrière toi, puis les rappelle. Ses fils s'allument en vert-de-gris 700 ms avant : sors des lignes.
- **Elle voit tes fils.** Si tu tiens l'aperçu plus de 500 ms, elle s'écarte, une fois toutes les 3 s. Il faut rappeler d'instinct, ou la laisser fuir et frapper à l'arrivée. Elle ne réagit ni à La Traîne ni à l'aperçu par bascule.
- **Son barillet s'ouvre aussi.** Après son rappel, elle ne peut plus tirer pendant 1,2 s. C'est l'ouverture.
- **Les plombs se croisent.** Si vous rappelez ensemble, tes balles rouges abattent les siennes.
- **Phases :** trois balles, puis quatre, puis six.

### La Graveuse et Hector Traverse — Terminus

La locomotive qui grave les noms, et le directeur qui les choisit. Environ 183 000 points de vie à eux deux.

- **Acte 1, la Graveuse.** Elle traverse l'arène sur trois voies, et les rails tremblent 900 ms avant. Elle porte six plaques de blindage, qui absorbent les trois quarts des dégâts. Un Septième Coup en arrache une.
- **Acte 2, Hector.** Debout sur l'épave, il grave une balle pour elle, une lettre toutes les 20 s. Les lettres ne sont pas celles d'ALMA. Un Septième Coup fait sauter la dernière lettre, qui reste lisible en cicatrice : il retarde la balle, pas l'indice. Au nom complet, la balle part : trois clous. Elle s'annonce 1,2 s et s'esquive. Puis il recommence.
- **À zéro,** tout se fige, et le rappel s'inverse (§ 10).

---

## 10. Récit

> **Cette section révèle la fin.** Le dossier pose une question, « À qui appartient le souvenir ? », sans y répondre. La réponse ci-dessous est une proposition du studio. Le PDG la valide ou la change avant le Milestone 5, car la démo contient déjà deux voix.

### La règle du monde

La Compagnie du Rail grave le nom des morts sur ses munitions. **Un nom gravé dans le plomb s'efface partout ailleurs** : des registres, des tombes, puis des mémoires. C'est sa façon d'enterrer ses fautes.

Alma est la seule à écouter ces noms. C'est pour cela que les balles lui reviennent. Six retours dans un même corps, ce sont six témoins qui disent la même chose. Le Septième Coup est leur verdict.

*Inspirations :* la légende du [Freischütz](https://en.wikipedia.org/wiki/Freisch%C3%BCtz), où six balles obéissent au tireur et la septième au diable, et le [revolver LeMat](https://en.wikipedia.org/wiki/LeMat_Revolver), dont le barillet tourne autour d'un second canon.

### La nuit du quai 7

Il y a vingt ans, pour tenir son horaire, la Compagnie a lancé un train de nuit sur un viaduc inachevé. Puis elle a gravé les passagers, un par un. Officiellement, ce train n'a jamais existé.

### Les six voix

Chacune habite une chambre du barillet, donne son nom à une branche, et connaît un morceau de cette nuit.

| Voix | Branche | Qui | Ce qu'elle sait |
|---|---|---|---|
| **Josefa « Mèche » Ibarra** | Poudre | Artificière, rit trop fort | On lui a commandé de quoi faire sauter le viaduc. Après le passage du train, pas avant |
| **Télesphore Quill** | Aimant | Télégraphiste, parle en télégrammes | Il a reçu l'avis « voie inachevée ». On lui a dicté la réponse |
| **Rosalía « Grand Galop » Vega** | Éperons | Courrière à cheval | Elle portait l'ordre d'arrêter le train. Elle est arrivée quatre minutes trop tard |
| **Lin Bao** | Fer | Chef d'équipe de pose | Le registre de paie disait « équipe 41 ». Il connaît les trente et un noms, et veut qu'on les écrive |
| **Ozanne, la Veilleuse** | Veillée | Gardienne de la salle d'attente | Elle a compté cent douze billets et cent treize manteaux. Elle recompte toutes les nuits |
| **Barnabé** | Glas | Sonneur, sourd | Il a sonné l'alarme jusqu'à l'aube. Personne ne lui a dit que la cloche était fêlée |

Lin Bao vient de l'histoire réelle : le registre de paie du Central Pacific [ne nommait pas la plupart des ouvriers chinois](https://chineserailroadworkers.stanford.edu/faqs), seulement des chefs d'équipe ou des intermédiaires.

**Elles se parlent aussi entre elles.** Rosalía a galopé cette nuit-là parce que Télesphore s'était tu. Josefa minait la montagne où travaillaient les hommes de Lin Bao. Ozanne parle toute la nuit à Barnabé, qui n'entend rien. Elle lui dit tout, sauf qu'elle l'aime : il sait lire sur les lèvres.

### Les vivants

| Personnage | Rôle | Ce qui le rend mémorable |
|---|---|---|
| **Alma** | Fossoyeuse du train, elle cherche sa fille | Elle a oublié le prénom de la petite. « Quelle mère oublie ça ? » |
| **Ambroise** | Aiguilleur | Il jure avoir vu la petite sur le quai. Il ne dit pas que c'était il y a vingt ans |
| **Mère Sourdine** | Mène les Pleureuses, qui recopient les dépositions | Recopier une déposition la sauve de l'oubli, mais l'efface de la balle |
| **Midi-Moins-Une** | Duelliste, boss de Blancsel | On a gravé son nom de son vivant. Chaque matin, elle oublie quelque chose. Elle te chasse pour récupérer sa balle |
| **Le Prélat de fer** | Aumônier, boss de Croix-Basse | Ses pénitents ont juré de n'avoir rien vu. La Compagnie leur a retiré le visage |
| **Hector Traverse** | Directeur, boss de Terminus | « Un train en retard est une faute. Un train qui n'a jamais existé n'en est pas une. » |

### Le wagon des témoins

Un wagon, six sièges, un poêle. À chaque retour, victoire ou défaite, trois voix demandent à parler et Alma en choisit une. **Une déposition tient en cinq répliques et débloque une pièce d'équipement.** Il y en a trente, cinq par voix.

Ensuite, il faut décider quoi en faire :

| Choix | Pour la partie suivante | Pour l'histoire |
|---|---|---|
| **Garder** la voix dans la balle | Un talent de palier I de sa branche est offert | Personne d'autre ne saura |
| **La confier** aux Pleureuses | Un duel devient un sauvetage : une Pleureuse à protéger, une relique à la clé | Un nom revient sur une tombe, mais cette déposition ne se réentendra plus |

**Écouter Ambroise** ouvre la voie de service : une troisième route aux embranchements, plus dangereuse, où la pièce se choisit parmi cinq.

**En combat,** chaque voix commente sa branche en une phrase, une fois par gare au plus.

### La vérité

Elle n'a jamais eu de fille. **La petite du quai 7, c'était elle.** Le souvenir qui la hante est celui de sa mère, montée dans le train et gravée avec les autres. Sa balle est dans la septième chambre, celle qu'on croit grippée.

**Elle ne s'appelle pas Alma non plus.** Alma, c'était sa mère. L'enfant restée seule sur le quai n'entendait plus que cette balle. Elle en a pris la mémoire, puis le nom.

« Maman ? », la voix du Septième Coup, est la dernière chose que sa mère ait entendue.

**Ce que le joueur peut deviner, et quand**

| Moment | Indice |
|---|---|
| Dès le début | Dans son souvenir, elle voit la petite d'en haut. Elle ne retrouve pas son prénom. Ambroise la reconnaît, et détourne les yeux |
| Vers la sixième déposition | Ozanne compte un manteau de trop : celui de la petite, resté dans le train |
| À la douzième | **La photo du quai :** Alma, enfant, dans la robe de « sa fille ». On comprend qui était la petite |
| Pendant le dernier combat | Hector grave une balle pour elle. V, E, R, A. Ce nom ne lui dit rien |
| À la fin | La septième voix |

### La fin

Elle s'ouvre quand chaque voix a déposé trois fois, soit dix-huit retours. Hector tombe, tout se fige, et le rappel s'inverse : les six balles sont loin, Alma ne bouge plus, et la septième chambre s'ouvre. La voix n'est plus celle d'une enfant. C'est une femme, et elle dit : « Vera. »

C'était le prénom qu'elle cherchait. C'était le sien.

| Fin | Ce qui se passe |
|---|---|
| **Garder** | Sa mère reste dans l'arme. Elle reste Alma. Le train repart |
| **Rendre** | Elle dicte la dernière déposition. Les noms reviennent sur les tombes, la septième chambre est vide, et on l'appelle Vera |

*Elle cherchait sa fille. C'est sa mère qui l'a trouvée.*

### Le ton

Western funéraire, humour noir, tendresse. Des phrases courtes, et jamais de leçon.

- **Alma :** « J'ai fait exprès de tirer à côté. Regarde quand je recharge. »
- **Josefa :** « J'ai ouvert des montagnes pour eux. Ils m'ont remerciée avec une pelle. »
- **Télesphore :** « REÇU AVIS STOP RÉPONDU BIEN REÇU STOP C'EST TOUT CE QUE J'AI FAIT STOP »
- **Rosalía :** « Quatre minutes. J'ai refait la route dix mille fois. »
- **Lin Bao :** « Trente et un hommes. Prends un crayon. »
- **Barnabé :** « Je sentais la corde. J'ai cru qu'on m'entendait. »
- **Midi-Moins-Une :** « Je t'aurais bien dit mon nom. »

**Volume visé :** 30 dépositions, 40 conversations avec les vivants, 150 phrases de combat, en français et en anglais.

---

## 11. Image

**Un pochoir qui bouge.** Cinq encres : le sol, le noir, l'ivoire, le soleil, et le vert-de-gris du danger. Une sixième, le vermillon, n'appartient qu'à Alma. Tout est dessiné par le code.

| Couche | Technique |
|---|---|
| Silhouettes | Canvas 2D dessine les pièces au démarrage : chapeaux, écharpe, manteaux, lanternes, cuirasses. En jeu, on les place, on les tourne et on les étire, avec des ressorts |
| Sol, fils, traînées | WebGL2. Chaque balle tire un ruban de cuivre, du blanc au rouge |
| Encrage | Un shader GLSL ronge les bords de 2 px, trame les ombres en points, et décale les encres de 1 px. Pendant un Septième Coup, de 4 px |
| Ordre d'affichage | Sol, aplat du danger, plomb, ombres, silhouettes, fils, étincelles, puis le liseré du danger, toujours au-dessus. L'aplat au-dessus des personnages faisait disparaître Alma (contraste 2,8) |

**Les personnages**

- **Alma :** un chapeau large et une longue écharpe vermillon, cernée d'ivoire. Sans ce liseré, elle se perdrait sur la brique (contraste de 1,6). L'écharpe retombe tant que la ruée n'est pas prête.
- **Les pénitents :** une lanterne à la place du visage. La planche du dossier leur met une capuche pointue, à changer (§ 2).
- **Le Prélat :** des cornes, une masse, un bouclier plus grand qu'Alma. Son armure s'ouvre en corolle.

**Chaque geste a sa réponse**

| Moment | Réponse |
|---|---|
| Tir | Éclair de 50 ms, l'image recule de 3 px |
| Balle plantée | Éclats de bois. Elle rougit dès qu'Alma s'en écarte |
| Rappel | Les fils se tendent, tout le décor penche de 2 px vers Alma |
| Retour qui touche | La cible se fige 33 ms, et un cran s'allume |
| Sixième cran | Tout se fige 100 ms, le fond vire au soleil pendant 80 ms, l'armure s'ouvre |
| Balle rentrée | Une chambre s'allume et Alma encaisse le recul |
| Coup reçu | Image en négatif 80 ms, un clou se plante dans le cercueil |

**La puissance change la silhouette du rappel**

| Maîtrise | Ce qu'on voit |
|---|---|
| Grande salve | L'aller brûle autant que le retour |
| Écho | Une seconde volée, transparente, suit la première |
| Cavalcade | Alma galope d'un bord à l'autre pendant que le plomb rentre |
| Voie ferrée | Des rails de feu restent au sol |
| Nuit blanche | Les morts se relèvent et courent avec les balles |
| Bourdon | Chaque impact dessine un anneau |

**Contraintes.** Réponse visible en moins de 100 ms, et moins de 8 ms de calcul par image avec 28 ennemis et 18 balles. Les éclats sont décoratifs : aucun ne décide d'une collision.

---

## 12. Son

Tout est synthétisé par Web Audio, sans un seul fichier.

| Son | Recette |
|---|---|
| **Les six retours** | Une barre de métal frappée : quatre partiels, aux rapports 1 ; 2,756 ; 5,404 ; 8,933, et un clic de 3 ms. Les notes montent, et partent des côtés pour finir au centre |
| **Le sixième cran** | Tout se tait 100 ms |
| **Le Septième Coup** | Un seul grave, de 55 à 38 Hz |
| **La voix** | Un souffle filtré qui dessine « Maman ? », toujours au centre. C'est le son le plus incertain. On l'essaie au Milestone 1, et on s'en passe s'il est raté |
| **L'aperçu** | Une corde qui se tend. Elle monte d'un ton par cran attendu : on entend si les six vont toucher |
| **Le danger** | Un sifflement de gaz quand une lanterne tourne au vert-de-gris |
| **Le train** | Le battement des roues porte la musique, de 104 à 140 battements par minute selon la foule. Son sifflet annonce la fin du temps calme |

**Priorité :** le danger, puis le rappel, puis le reste. Au-delà de 24 sons à la fois, les moins importants se taisent.

---

## 13. Options et accessibilité

| Besoin | Réglage |
|---|---|
| Doigts | Aperçu par bascule : un appui l'ouvre, un autre rappelle. Tir continu. Toutes les touches au choix |
| Vitesse | Le jeu entier, de 70 à 100 % |
| Résistance | De 5 à 8 clous |
| Vue | Couleur du danger au choix, fils plus épais, fond assombri |
| Sensibilité | Tremblements de 0 à 100 %, éclairs coupés, vibrations de 0 à 100 % |
| Audition | Voix sous-titrées. Chaque son de danger a déjà son image |
| Lecture | Trois tailles de texte, français et anglais |

Aucune option ne ferme une partie de l'histoire. Les captures verticales en 390 × 844 servent à vérifier la lisibilité des vidéos sur téléphone.
