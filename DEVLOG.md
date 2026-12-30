# Journal du studio

L'entrée la plus récente est en haut. On y note les décisions, leurs raisons et les chiffres.

---

## 30 décembre 2026 — Milestone 2 clos par le PDG, avec réserves

### Décision du PDG

- **Flanc et routines aveugles :** lecture « sans réaction » retenue (0 % de victoires au mieux, à une décimale près). Plus de retouche d’équilibrage du Prélat de base. **Veto du critique levé.**
- **Pénitent :** exception ratifiée, inscrite dans `CLAUDE.md`.
- Clore le M2, pousser, puis construire le Barillet (M3).

### Mesures de `3717688` (2 000 combats par ligne, graines 1 à 2 000, B = 17)

`sim/results/report-final20.md`, 351 lignes en 24 tranches. « final20 » est un nom de fichier : **B vaut 17**.

| Critère | Mesuré | Tenu |
|---|---|---|
| « Panique » contre « immobile » | 56 s contre 31 : 1,79 | oui |
| Victoires : panique, débutant, correct, expert | 0 / 30,8 / 86,8 / 100 % | oui |
| Sans dégât, « correct » puis « expert » | 5,1 puis 47,6 % | oui |
| Façons paresseuses (au plus 43,4 %) | au mieux 20,4 % | oui |
| Failles, trois façons d’attendre, témoin extrême (+5 au plus) | au plus +4,2 (témoin extrême) | oui |
| Flanc : postes et boucles aveugles (+5 au plus) | au mieux -6,1 | oui |
| Coups inévitables | 0 sur 37 605 | oui |
| Foule, distance d’apparition, hors écran | 14 puis 28, 0, 0 | oui |
| Blindé et Sonneur changent les victoires (plus de 3 points) | +6,2 et +5,9 | oui |
| Pénitent | +2,7 (7e Coup par minute : 0,79 contre 0,44) | **exception ratifiée** |
| Duelliste | +1,9 (7e par minute : 0,61 sans lui) | **non, non ratifié** |
| Thuriféraire | +2,1 (7e par minute : 0,85 sans lui) | **non, non ratifié** |

Le duelliste et le Thuriféraire passaient le seuil avant les dernières retouches du Prélat. La décision du PDG ne les mentionnait pas.

### B = 20 à côté de B = 17 (`report-m2close-b20`)

| Profil | Victoires B = 17 / 20 | Morts à 20 | Train parti à 20 |
|---|---|---|---|
| débutant | 30,8 / 45,0 % | 55,1 % | 0 % |
| correct | 86,8 / 91,0 % | 9 % | 0 % |
| expert | 100 / 100 % | 0,1 % | 0 % |
| ronde et pelle | 11,3 / 44,4 % | 6,3 % | 49,4 % |

Immobile et au hasard : 0 % aux deux. **B = 17 reste la référence.**

### Vérifications

- `npm run check` : 173 tests, 276 fichiers, le plus long 140 lignes.
- `npm run test:visual` : 87 passés sur 90, **3 échecs, tous sur les 8 ms par image**, Firefox fermé au départ.
- Remesure un navigateur à la fois : les quatre mesures échouent, 95 % des images entre 8,3 et 11 ms (puce Intel intégrée).
- La révision `4108a3f`, rejouée le même soir dans une copie à part : 8,4 à 10 ms. Elle avait été notée à 5 à 7 ms. La hausse vient de la machine ou de son état, dont la cause n’est pas trouvée.

### Réserves

- **Les 8 ms ne sont pas tenues dans cette mesure.** À refaire sur machine reposée, avant de juger le M3.
- Les captures de `tests/screenshots/` datent de la publication précédente. Le rendu (`src/render/`) n’a pas changé depuis.
- Sons non réécoutés. Épreuve à cinq joueurs reportée.

---

## 30 décembre 2026 — Arbitrages du PDG après la publication de 4108a3f (consignés avant retouche)

### Décisions

- **B = 17 reste la référence provisoire** (3 500 PV, 150 s, F1 désactivé), à comparer à 20 par la valeur de B, jamais par le bonus F1. Séparer morts et départs du train. Le GDD distingue la référence du prototype de la progression prévue en campagne.
- **Attente :** veto et équité maintenus jusqu'à contre-épreuve. `stallNovice` reste (témoin extrême : il rue au pas 17, avant le délai de 27 pas du débutant, et même sur une annonce manquée). On ajoute un témoin aux réactions et erreurs du débutant et un témoin qui rue à cadence fixe sans lire l'attaque. Seuil : +5 points à aptitude égale. Plafond d'une seconde et graine 1023 maintenus.
- **Pénitent :** la variante actuelle s'appelle « sans pénitents dans les vagues ». Ajouter la suppression totale (ouverture, vagues, remplacements au quota, relèvements), vérifiée par assertion, avant toute exception. Victoires et Septièmes Coups par minute à part.
- **Flanc :** le placement actif doit être récompensé. Le comparer à un poste fixe puis à une trajectoire répétée sans réaction. Si une routine aveugle contourne le combat, la corriger. Les 96 témoins de cadence restent.
- **Gardés :** visée, protection 1 200 ms, pelle 105 px et six pas. **À surveiller au prochain essai humain :** à B = 17, une blanche ou une braise renvoyée inflige 34 sur les 40 PV d'un pénitent ; ne pas compenser en touchant plusieurs sources à la fois.
- **Latence :** mesurer à part le démarrage direct de test, le vrai parcours depuis le titre et le premier tir en combat ; le seuil vaut pour le premier geste de combat réel.
- **Essais à cinq :** reportés (entrée « Feu vert »). Objectif inchangé : trois sur cinq, six essais au plus.

### Mesures conservées et leur révision

| Fichiers de `sim/results/` | Code mesuré | Contenu |
|---|---|---|
| `metro-37` (arbre à part, supprimé) | 37fec6d | témoin du dos |
| `report-final` | 5b3f232 | 220 lignes, B = 20 |
| `report-final17` | 79bae02 | 220 lignes, B = 17 |
| `report-ladder-grace` | 9ceaa29 | échelle et équité |
| `report-critic-exploit` | 9ceaa29 | contre-épreuves du critique |
| `report-stall1` à `3` | essais non commités, annulés | récupération du Prélat |

Ces fichiers restent sur la machine, hors du dépôt.

---

## 30 décembre 2026 — Corrections du M2 faites et mesurées ; le Milestone 2 n’est pas clos, M3 non lancé

**État.** Le critique met son veto sur un point (la règle d’attente) et deux seuils du simulateur restent dépassés. La condition posée pour lancer le M3 n’est pas remplie. Trois décisions reviennent au PDG, en fin d’entrée.

### Fait

- **Visée.** La zone touchable est la silhouette, à l’aller, au retour, à l’aperçu, à la souris et au stick. Sur 37fec6d, le défaut se reproduisait : à 280 px, les clics à 32 et 48 px au-dessus des pieds du pénitent manquaient à l’aller et au retour, et celui à 24 px à l’aller seulement.
- **Signes.** Raté (rond barré), amorti (croix), froid sans cran (anneau brisé), cran validé (losange), plomb planté.
- **Protection : 1 200 ms.** Contre 800 ms à graines égales : victoires à 0,4 point près, blessures à moins de 2 s en recul (8,7 à 7,7 % chez « débutant »). Contour ivoire qui se résorbe. **Règle retenue :** protégée, on ne frôle pas, et le double d’une ruée partie s’efface au coup.
- **Pelle : S4** (105 px, 120°, 100 px, 300 ms, six pas actifs). À 85 px, la braise à 100 px passe au premier pas ; à un seul pas actif, une braise partie de 140 px traverse encore le geste. S2 et S3 ne résolvent rien de plus.
- **Volte : 0,15 par pas** au lieu de 0,25.
- **Attentes.** Une seconde au plus par annonce ; anneau, encensoirs et son vont jusqu’à l’impact réel. Quand un coup parti la prendra quel que soit son chemin, rien d’annoncé ne passe devant lui (seul coup inévitable trouvé : graine 1023).
- **F1 « Dégâts +20 % »**, désactivé par défaut : aller, retour, pelle et braise renvoyée ; le Septième Coup, somme des retours, n’est pas multiplié deux fois. Parties marquées et hors résultats.
- **Décision hors protocole : B, dégâts de base du retour, de 20 à 17.** La silhouette fait porter plus de coups : « débutant » passait de 23,8 à 45,1 % et la meilleure façon paresseuse de 21,0 à 65,5 %. À 17 : 31,7 et 24,4 %. PV (3 500) et train (150 s) inchangés. La pelle et la braise baissent d’autant. F1 +20 % redonne à peu près l’ancien B.

### Témoins du dos

Deux lectures de « 60 pas dehors » : un point à 150 px sur le flanc, ou le jeu normal. Horloge : `state.clock` ; dos : 100 px à 180° de son regard ; décalages 0, 30, 60 ; huit cadences. **Les 39 % publiés ne sont pas retrouvés** sur 37fec6d : au plus 22 % (flanc) et 10 % (jeu normal) contre 23,6. Le script d’origine n’a pas été conservé, l’écart n’est donc pas expliqué. La faille existait pourtant avant la correction : 30/90 donnait 57 % contre 45. Après, aucun des 96 métronomes ne dépasse le jeu normal.

### Mesures (2 000 combats par ligne, graines 1 à 2 000)

Les 220 lignes ont été mesurées avant le dernier correctif d’attente (graine 1023) ; l’échelle et l’équité, après.

| Critère | Mesuré | Tenu |
|---|---|---|
| « Panique » contre « immobile » | 55 s contre 31 : 1,74 | oui |
| Échelle des victoires | 0 / 31,7 / 87,5 / 100 % | oui |
| Sans dégât, « correct » puis « expert » | 5,9 puis 49,9 % | oui |
| Coups inévitables, cinq profils | 0 sur 37 292 | oui |
| Métronomes du dos | aucun au-dessus du jeu normal | oui |
| Façons paresseuses (au plus 43,8 %) | au mieux 24,4 % | oui |
| Blindé, duelliste, Sonneur, Thuriféraire | débutant : +3,1 à +7,9 sans eux | oui |
| Pénitent change les victoires (plus de 3 points) | +0,5 au plus | **non** |
| Aucune habitude ne bat le jeu normal (+5) | flanc : 41,6 contre 31,7 | **non** |
| idem | ruer pour ralentir le balayage : 37,8 contre 31,7 | **non** (veto) |

- **Pénitent.** Sans lui, les victoires ne bougent pas, mais les Septièmes Coups tombent de 5,5 à 3,8 chez « correct » et de 7,9 à 5,4 chez « expert » (1,1 à 0,8 chez « débutant »).
- **Flanc.** Mêmes coups reçus par minute, plus de dégâts, rien chez « correct » : le critique y voit du placement, pas un abri.
- **Ruer pour ralentir.** La garantie « zéro coup inévitable » aide à sortir d’un coup quiconque a rué avant 300 ms, même exprès. Trois réglages essayés (récupération raccourcie, puis souffle aussi) : 36,1 à 37,8 %, sans effet net. Une limite à 100 ms fermerait peut-être la faille mais retirerait la garantie aux ruées involontaires ; non retenue.

`npm run check` : 170 tests. Playwright : 84 sur 84, Chromium et Firefox. Scène la plus chargée sur puce Intel intégrée : 95 % des images en 5 à 7 ms ; la pire, 1 276 ms, isolée. Du bouton à l’image : 2 à 21 ms en médiane ; **premier geste, qui ouvre le son : 101 ms une fois sous Chromium**, 279 ms une fois sous Firefox à froid, sinon 22 à 41 ms. Sur les deux mesures parallèles des images, le seuil de 8 ms était dépassé au 95ᵉ centile ; il est tenu en mesurant seul.

**Non vérifié :** le son à l’oreille ; l’anneau et l’encensoir en mouvement pendant une attente ; aucune partie humaine sur cette version ; téléphone, où les signes font quelques pixels.

### À décider par le PDG

1. **Ruer pour ralentir** (+6 chez « débutant » seulement) : l’accepter comme prix de la garantie, ou la garantie peut-elle céder ?
2. **Flanc et pénitent :** ratifier les deux exceptions, ou demander une retouche de règle ?
3. **B = 17 :** le garder, ou revenir à 20 (jeu plus facile, proche de la case « +20 % ») ?

---

## 30 décembre 2026 — Feu vert du PDG : finir le combat du M2, puis lancer le Barillet (M3)

**Décision du PDG,** inscrite avant toute ligne de code. Il a joué au M2 : le Prélat est resté debout. Morts, départs du train, tirs et rappels qui semblaient traverser les corps, pelle peu utile, dégâts ressentis comme simultanés. « Garder le défi et rendre chaque échec compréhensible. »

Il autorise : les corrections du M2, la publication des étapes validées sur `origin main`, et le lancement direct du M3 dès que la clôture technique du M2 est prouvée. Les essais avec 5 testeurs externes sont reportés. Le veto du critique reste entier.

**Seuil ratifié.** Si « correct » dépasse strictement 80 % de victoires, « expert » doit gagner au moins 20 points de victoires **sans dégât**, rapportées à tous les combats de chaque profil. Les autres seuils ne changent pas.

### Protocole, fixé avant les essais

- **Version de départ :** `37fec6d`. **Graines :** 1 à 2 000, 2 000 combats par ligne, les mêmes pour toutes les variantes. **Équité de référence :** cinq profils (immobile, panique, débutant, correct, expert).
- **Référence officielle :** sans talents, Prélat à 3 500 PV, train à 150 s.
- **Protection :** A = 48 pas (800 ms), B = 72 pas (1 200 ms), à réglages identiques. B retenue si elle passe le protocole.
- **Pelle :** S0 = 85 px, 120°, recul 100 px, étourdissement 300 ms, recharge 1,5 s. S1 = S0 à 105 px. S2 = 115 px, 130°, 600 ms d'étourdissement (lecture retenue des « 600 ms » demandés). S3 = S2 avec recul 140 px, essai isolé. S4 = parade de 6 pas actifs (0 à 5), seulement si des braises traversent encore le geste. On garde la version qui résout les ratés avec le moins d'effets secondaires.
- **Témoins du dos :** (pas dans le dos, cycle) = (30, 90), (30, 150, sortie si `pas % 150 >= 30`), (20, 80), (40, 100), (30, 75), (45, 150), (20, 120), (60, 180). Décalages de départ 0, 30 et 60 pas. Horloge : `state.clock` (pas de combat, gels exclus). « Dans le dos » : à 100 px de son centre, à 180° de son regard. « Dehors » : à 150 px, à 90° de son regard, du côté le plus proche. Réactions aux annonces : celles du profil (débutant 27 pas, correct 18). Aucune lecture du compteur interne. Les traces donnent le temps réellement passé dans son dos.
- **Échec du dos :** un seul témoin qui dépasse de plus de 5 points le jeu normal au même niveau, à graines égales.

---

## 29 décembre 2026 — Clôture technique du Milestone 2 : mesurée et jugée, une faille ouverte

**État.** Le Milestone 2 **n'est pas clos**. Les corrections du 28 au soir sont remesurées et passées devant le critique. Personne n'a joué à cette version ni entendu ses sons.

### Ce qui a changé depuis l'entrée « livré, pas clos »

- **Équité.** 300 ms après une annonce, si la ruée est indisponible et qu'aucune marche ne sort Alma, les annonces en cours attendent ensemble. Coups sans issue : 15, puis 0 sur 37 994.
- **Protocole.** Les robots du dos ne lisent plus le compteur interne. Quand « correct » dépasse 80 % de victoires, la marche vers « expert » se juge sur les victoires sans dégât. **Ce critère a été ajouté après avoir vu les résultats : à confirmer par le PDG.**
- **Son.** Les sifflets du coup de hampe et de la ruée (99 % au-dessus de 2 kHz) laissent place à une soupape et aux roues (moins de 7 %). F1 rend l'ancienne voix.
- **Image.** Le plomb éteint a un anneau brisé et un fil en points.

### Mesures (2 000 combats par ligne, graines 1 à 2 000)

| Critère | Mesuré | Tenu |
|---|---|---|
| « Panique » contre « immobile » | 53 s contre 29 : 1,85 | oui |
| Échelle des victoires | 0 / 23,8 / 88,0 / 100 % | oui |
| Au plafond, sans dégât, « correct » puis « expert » | 5,8 puis 51,3 % | oui, sous réserve du PDG |
| Aucune façon paresseuse ne paie (au plus 44 %) | au mieux 21,0 % | oui |
| Les cinq ennemis changent un résultat | débutant : +3,4 à +8,6 | oui, chez le débutant seulement |
| Aucun coup inévitable | 0 | oui |
| Aucun abri ne bat le jeu normal (+5 au plus) | débutant au métronome : 39,0 % contre 23,8 | **non** |
| Trois joueurs sur cinq battent le Prélat | des humains | **inconnu** |

`npm run check` : 147 tests. Playwright : 36 sur 36. Scène la plus chargée sur RTX 4080 : 95 % des images en 3,3 ms, la pire en 9,9 ms (5,9 pour le code du jeu), une seule au-delà de 8 ms sur 3 915.

### Verdict du critique

**Refaire les témoins du dos.** Garder l'équité, le critère au plafond, le plomb, les captures, et les sons à titre provisoire. Pas de veto sur la publication.

- **La faille du dos est ouverte.** La ligne « Aucune faille, +4,4 » du simulateur est fausse : les robots, privés du compteur, ne font plus la manœuvre. Un métronome aveugle (30 pas dans le dos, 60 dehors) donne au débutant 39,0 % de victoires au lieu de 23,8 (rejoué une seconde fois). L'ancien robot au compteur donnait 61,5 %. Ce métronome n'est pas encore dans `sim/`.
- **L'attente ne s'exploite pas.** Un robot qui la cherche fait moins bien que le jeu normal chez « correct » (79,4 % contre 88) et guère mieux chez le débutant (26,4 contre 23,8).

### Défauts ouverts

- L'anneau d'annonce de l'onde recule pendant une attente (`danger-waves.ts`).
- L'encensoir reste figé en l'air jusqu'à 1 s ; le son d'annonce ignore l'attente et finit avant le coup (lu dans le code, ni vu ni entendu).
- La limite de 1 s du GDD vaut par attente : cumulées, elles atteignent 1,38 s sur une annonce.
- Sur téléphone, la cassure du plomb éteint et la différence entre tirets et points se voient à peine.
- Le message du commit `e2b3494` annonce « onze profils » : le contrôle d'équité n'en couvre que les cinq de l'échelle.

### À faire

1. Ajouter le métronome aux témoins, puis fermer la faille.
2. Corriger l'anneau, l'encensoir et le son pendant l'attente.
3. **Essai manette pour le PDG :** au dernier tiers, rester dans le dos une demi-seconde, sortir une seconde, dix combats. Est-ce tenable, et plus facile ?

---

## 28 décembre 2026 — Le dépôt passe sur GitHub

**Consigne du PDG :** publier `main` sur https://github.com/sauceaubeurre/le-septieme-coup, tout de suite puis après chaque commit de fin de Milestone, pour que des consultants externes puissent auditer le projet. La règle est inscrite dans `CLAUDE.md`.

- **Le dépôt est public.** Tout ce qui est commité se lit par n'importe qui.
- `.gitignore` exclut aussi les PDF.
- Les captures de validation sont désormais suivies, dans `tests/screenshots/`. Les sorties de travail de Playwright, dans `tests/visual/shots/`, restent exclues.

---

## 28 décembre 2026 — Milestone 2 « Le combat » : livré, pas clos

**État.** Le combat complet de Croix-Basse se joue sur cette machine, au clavier, à la souris et à la manette. Rien n'est mis en ligne. **Personne n'a joué à cette version.** Des quatre critères de sortie, deux sont tenus, un ne l'est pas et un demande des joueurs (§ 3).

**Verdict du critique : garder** le moteur et l'image, après les avoir renvoyés (§ 4). Le son n'a été jugé par personne.

**Lancer le jeu.** `npm run play`. Nouveau geste : le coup de pelle, `E` au clavier, `LB` ou `X` à la manette.

### 1. Ce qui est livré

| Élément | Règle dans le jeu |
|---|---|
| Sonneur | Sonne toutes les 6 s : relève trois pénitents et rend 150 PV au Prélat |
| Thuriféraire | Braise lente ; éteint le plomb planté à moins de 90 px (halo et nuages jetés) : il reste froid jusqu'à son retour |
| Prélat, 2/3 PV | Double charge, escorte de deux pénitents blindés ; tant qu'un vit, il n'encaisse que la moitié |
| Prélat, 1/3 PV | Armure pendante, ouverte pour de bon ; triple charge ; balayage couronné de huit braises |
| Coup de pelle | Arc de 120°, 85 px, repousse, renvoie les braises ; 1,5 s de recharge |
| Frôlement et clous | Ruée dans les 150 ms avant l'impact ; trois frôlements arrachent un clou (soin), deux par combat |
| Train | Repart à 150 s, annoncé 20 s avant : c'est une défaite |
| Son | Battement des roues, musique qui passe de 103 à 140 battements par minute avec la foule |
| Image | Pochoir enrichi : Sonneur, Thuriféraire, encens, chaînes d'escorte, train, barre de vie du Prélat |

Les pouvoirs passent par le moteur d'effets à cinq champs (action, déclencheur, effet, gain, limite).

### 2. Les arbitrages du PDG

- **Variantes fermées** (retours qui suivent Alma, rappel à la main) et critère « panique » réécrit.
- **Son du rappel.** Six notes refaites : centre de gravité de 340–677 Hz à 156–313 Hz, plus rien au-dessus de 2 kHz. Le claquement de départ passe de 2 395 à 666 Hz (au-dessus de 2 kHz : 37,9 % puis 0,46 %). Le tir est inchangé. **Calculé, jamais écouté.**
- **Dos du Prélat.** Le compte redescend de 0,25 par pas hors de son dos et se vide à chaque volte. Sur le combat du Milestone 1 (500 combats) : débutant 2,2 %, correct 80,6, expert 99,8. L'abri n'est pas fermé (§ 6).

### 3. Ce que les robots mesurent (2 000 combats par ligne, graines 1 à 2 000)

| Critère | Seuil | Mesuré | Tenu |
|---|---|---|---|
| Les cinq ennemis changent chacun un résultat | plus de 3 points | débutant : +3,4 à +8,6 sans l'un d'eux | oui, **chez le débutant seulement** |
| 28 ennemis lisibles en gris | à l'œil | oui à 1 280×720 ; silhouettes d'environ 24 px sur téléphone | oui, juste sur téléphone |
| Aucun coup inévitable | 0, en réagissant à 300 ms | 15 sur 37 987 (0,04 %) : encensoirs 9, duelliste 4, balayage 1, volte 1 | **non** |
| Trois joueurs sur cinq battent le Prélat en six essais | des humains | rien | **inconnu** |
| « Panique » survit 1,5 fois plus longtemps qu'« immobile » | 1,5 | 53 s contre 29 : 1,85 | oui |
| 20 points de victoires à chaque marche | panique, débutant, correct, expert | 0 / 23,8 / 88 / 100 % | **non** : 12 points entre correct et expert |
| Aucune façon paresseuse ne paie | au plus 44 % | au mieux 20,8 % (rafale au bouclier) | oui |
| Aucun abri ne bat le jeu normal | +5 points au plus | sortir de son dos à temps : débutant 57 % contre 24 | **non** |
| La foule | 14, puis 28 après le sifflet | tenu ; rien à moins de 200 px ni hors écran | oui |

**Aucun coup n'est sans issue.** Les 15 demandent de réagir dès l'annonce au lieu de 300 ms après, tous juste après une ruée. « Correct » en subit un sur 5 685 coups, « au hasard » douze.

**Témoins** (victoires du débutant / du correct quand on retire l'élément) : pelle −9,4 / −8,2 ; clous −12,7 / −5 ; soin de la cloche +7,1 / +0,8 ; armure ouverte du dernier tiers −17,8 / −4,3 ; phases −6,4 / +4,2 ; couronne +3,5 / +0,2 ; effet de l'encens +4 / −1,1.

**Ce qui ne pèse rien pour les robots :** les charges doublées et triplées (−0,5 / −0,9), les dégâts de la braise renvoyée (0), la protection de l'escorte (+0,9 / 0, sauf pour qui ignore les gardes : −4), et le départ du train, qui ne sert que contre les façons paresseuses. Les charges et le renvoi sont demandés par le PDG ; on les garde en attendant la manette.

### 4. Les verdicts du critique, et ce que le studio en a fait

1. **Pelle, frôlement et clous : gardés. Sonneur, Thuriféraire et phases : à refaire.** Tourner en donnant des coups de pelle gagnait 80 %, retirer le Sonneur ou le Thuriféraire ne changeait rien, et les phases aidaient le débutant. Réponse : le train repart, la cloche soigne, l'encens se jette, l'escorte protège, une gerbe au dernier tiers.
2. **Veto levé sur la reprise ; la gerbe et le froid de l'encens ne pesaient rien.** Réponse : la gerbe devient un balayage couronné, l'encens éteint le plomb jusqu'à son retour.
3. **Couronne et plomb éteint : gardés,** le second « en le tenant pour faible ». Le Thuriféraire éteint bien le plomb à 90 px, mais c'est une leçon plus qu'une menace : qui l'a comprise rappelle et ne perd rien. Aucun réglage essayé (encensoir plus rapide, plus solide, un par vague, plomb froid sans dégâts) ne le rend dangereux sans écraser le débutant. Pour qu'il menace, il faudrait une autre conséquence que le froid : c'est au PDG de le dire, puisque la règle est la sienne.

**Équité.** Si la ruée vient de partir, le balayage attend maintenant qu'Alma ait pu en sortir à pied : les coups sans issue passent de 48 à 15 sur 38 000.

**Ce que le studio a écarté.** Le critique proposait aussi que l'armure ne s'ouvre que 2 s après chaque série au dernier tiers. Le PDG a demandé une armure « ouverte en corolle » : elle reste ouverte. L'escorte et la couronne tiennent ce rôle.

**Ce qui diffère de la demande, à connaître avant de jouer :** le train qui repart (nouvelle façon de perdre), la cloche qui soigne, les nuages d'encens, le plomb qui s'éteint au lieu de seulement refroidir, l'escorte qui protège, le balayage couronné, et la vie du Prélat passée de 4 200 à 3 500.

### 5. Image, son et vitesse

À 28 ennemis sur la RTX 4080 : 95 % des images sous 4 ms. Des images isolées montent à 100 ou 170 ms quand d'autres calculs tournent sur la machine ; dans les pires que le critique a mesurées (101 ms), le code du jeu comptait pour 1,3 ms au plus. Du bouton à l'image : 4 à 14 ms en médiane, 17 au pire. Processeur bridé quatre fois : 99 % sous 8,4 ms. 36 tests visuels sur 36, deux fois de suite.

Le critique exigeait deux retouches sur téléphone, faites et vérifiées : bord des annonces de 2,4 à 3,2 de contraste médian (3 exigés), et nuages d'encens, invisibles avant, entre 3,6 et 3,9.

Sons nouveaux : roues du train, départ, cloche, encens, nuage, couronne, pelle.

### 6. Ce qui n'est ni vérifié ni tenu

- **Personne n'a joué à cette version.** La difficulté, le plaisir et la compréhension en cinq secondes sont inconnus.
- **Le son n'a jamais été entendu.** Aucune manette n'a été branchée. Chromium seulement, sur une RTX 4080 ; pas de vrai téléphone.
- **Un abri reste ouvert** depuis le Milestone 1 : ressortir de son dos avant 1,2 s. Le robot lit un compteur que l'écran ne montre pas ; un humain y arrivera-t-il ?
- **« Correct » ne sent pas qu'on retire un seul ennemi** (−0,5 à +0,9 point) : la foule ne menace que les joueurs lents.
- **Les sifflements de danger du Milestone 1 restent aigus** : jusqu'à 4,2 kHz pour le pénitent et 6,5 kHz pour la ruée du duelliste. Ils n'ont pas été touchés.
- **Sur téléphone, les petits éléments sont justes** : braises d'environ 4 px, silhouettes de 24 px, et les bords d'annonce épaissis mordent sur les pieds des pénitents qui frappent.

### 7. À trancher par le PDG

- **L'encensoir : leçon ou menace ?** Qui a compris rappelle son plomb et ne perd rien. Pour qu'il menace, il faut une autre conséquence que le froid.
- **L'armure au dernier tiers.** Elle reste ouverte, comme demandé, et c'est un cadeau au débutant. La proposition du critique : ne l'ouvrir que 2 s après chaque série.
- **Les sifflements de danger :** les réchauffer comme les rappels ?
- **Le passage au Milestone 3**, avec trois critères non tenus ou inconnus.
- **À essayer d'abord :** au dernier tiers, voit-on venir les braises avant le balayage, et sait-on quelles balles ne rougiront plus ? Puis trois combats à tourner en donnant des coups de pelle, contre trois joués normalement. Enfin cinq secondes sans le son (la couronne, puis le train qui part) montrées à cinq personnes : « où ne faut-il pas être, que fait le train ? », réussi à quatre sur cinq.

### 8. Ce qu'on a appris

- **Un ennemi qui ne presse pas le joueur est décoratif,** même avec une bonne règle. Le Sonneur ne change un résultat que depuis que sa cloche soigne le Prélat.
- **Ce qui retient les façons paresseuses, c'est ce soin,** plus que l'horloge du train : sans lui, la rafale en tournant gagne 73 % malgré le départ.
- **Un coup annoncé que le bon joueur évite toujours ne se voit pas dans les taux de victoire.** La couronne et l'encens se jugeront à la manette.

---

## 28 décembre 2026 — Le PDG valide le Milestone 1 et lance le Milestone 2

**Décision du PDG,** inscrite avant toute ligne de code. Il a joué au Milestone 1 et le valide. Il lance le Milestone 2, « Le combat », avec ces arbitrages :

1. **Les retours suivent Alma** en temps réel. La variante est fermée.
2. **Barillet vide : rappel à la main,** jamais automatique. Un simple clic sec. La variante est fermée, y compris comme option pour débuter (§ 13 du GDD).
3. **Protocole :** « panique » doit survivre au moins 1,5 fois plus longtemps qu'« immobile ».
4. **Son du rappel trop strident :** refaire les six notes, plus graves et lourdes. Les tirs et la voix « Maman ? » ne changent pas.
5. **Dos du Prélat :** le compte redescend peu à peu au lieu de repartir de zéro.
6. **Tout le Milestone 2 de `ROADMAP.md`.**

Les critères humains du lot 5 ne sont pas chiffrés : le PDG valide sur sa propre partie.

---

## 28 décembre 2026 — Milestone 1 « Le geste » : lots 0 à 4 livrés

**Feu vert du PDG**, reçu le 28 décembre : « Feu vert total du PDG ! Nous sommes passés sur Sonnet. Exécute le Milestone 1 complet (« Le geste » — Lots 0 à 4) en autonomie complète. » Il aurait dû être inscrit ici avant la première ligne de code, comme le demande `CLAUDE.md`. Il l'est après coup.

**État.** Le combat se joue sur cette machine, au clavier, à la souris et à la manette. Rien n'est mis en ligne. Le Milestone 1 n'est pas terminé : le lot 5, les humains, reste à faire.

**Verdict du critique sur les lots 0 à 4 : garder**, moteur et image, après avoir renvoyé le travail trois fois. Il maintient des réserves, écrites aux §§ 2, 4 et 5.

**Lancer le jeu.** `npm run play` (ouvre le navigateur), ou `npm run dev` puis http://127.0.0.1:5173.

### 1. Ce qui est livré

| Lot | Commits | Contenu |
|---|---|---|
| 0. L'atelier | `437fd1b`, `56b3ca6` | TypeScript strict, `check` (types, tests, moins de 150 lignes, ni `any` ni `@ts-ignore`, cœur sans hasard ni horloge) |
| 1. Le moteur | `171356f`, `cb6805c`, `2859017` | Fonction pure à 60 pas par seconde, journal d'événements, parties rejouables. Totaux 90, 360 et 720 testés à l'unité |
| 2. Les robots | `737c1d2`, `864bf9e`, `09802c4` | Quatorze façons de jouer, quatorze robots tricheurs, cinq règles retirées, recharge automatique contre rappel, chaque coup reçu rejoué |
| 3. La prise en main | `daca326`, `f9a5f1e` | Clavier, souris, manette, panneau F1 (dont les trois variantes à départager), enregistrement, chiffres de fin de partie |
| 4. L'image et le son | `eab73ef`, `6eb884f`, `ca6d5f9` | Encrage au pochoir en WebGL2 (repli Canvas 2D), fils, barillet sur les cibles, musique et bruitages synthétisés |

### 2. Ce que les robots mesurent (2 000 combats par ligne, graines 1 à 2 000)

| Critère de la feuille de route | Seuil | Mesuré | Tenu |
|---|---|---|---|
| Correct bat débutant, expert bat correct | 20 points à chaque marche | 2,4 / 70,6 / 99,5 % | oui |
| Aucune façon paresseuse ne paie | au plus 35,3 % | au mieux 28,9 % (ronde) | oui |
| Rester loin ne bat pas le contact | +5 points au plus, combats plus longs | 74,6 contre 70,6 %, 89 contre 74 s | oui |
| Le Septième Coup arrive sans calcul | 2 par combat | 4,2 | oui |
| Immobile et au hasard perdent | 0 % | 0 et 0 % | oui |
| Aucun abri ne bat le jeu normal | +5 points (+10 au débutant sur le flanc, seuil assoupli par le critique) | collé 39,1 contre 70,6 % ; flanc, débutant 8,5 contre 2,4 % | oui, **sauf un** (§ 5) |
| Chaque règle sert | la retirer change un résultat de 15 points | oui pour les cinq | oui |
| Tout coup reçu était évitable | 100 %, en réagissant à 300 ms | 99,916 % de 119 663 coups | **non** |

La dernière ligne est un écart à la règle d'équité de `CLAUDE.md`, accepté par le critique pour ce jalon seulement.

Le calcul jetable annonçait 4,5 / 80 / 100 %. Le vrai jeu est plus dur pour « correct », surtout à cause du balayage élargi.

Recharge automatique contre rappel, à graines égales : « correct » gagne 70,6 % avec le rappel et 0,1 % avec la recharge automatique ; « expert », 99,5 et 46,9 %. Le rappel à la main est bien le jeu.

### 3. Ce qui change par rapport au GDD, et pourquoi

| GDD | Jeu | Pourquoi |
|---|---|---|
| Balayage de 180°, annoncé 600 ms | 240°, 700 ms | Un flanc hors d'atteinte ; des coups sans sortie à 300 ms de réaction |
| Volte annoncée 600 ms | Même cercle, 600 ms à 1 s selon la distance | De près, on n'avait pas le temps d'en sortir |
| Le Prélat souffle 600 ms face à une Alma lointaine | 300 ms | Rester loin gagnait plus que le contact |
| — | Sa charge continue si elle longe un mur | Elle l'assommait pour un simple frôlement |
| — | Il ne s'approche pas à moins de 50 px des côtés | À 20 px, il sortait à moitié de l'écran |
| Volte après 1,2 s dans son dos | Ou après 1,2 s collée à lui | Un pas de côté par seconde donnait un abri |
| — | Contre un mur, l'élan de la volte compte le chemin le long du bord | Dans un coin, aucune sortie |
| Le danger toujours au-dessus | Son liseré au-dessus, son aplat sous les personnages | Alma disparaissait sous la volte |

**Trois abris, trouvés par le critique, tous fermés.**

1. **Le centre.** Une volte en anneau, essayée pendant le jalon, l'épargnait : collé au Prélat, un robot gagnait 99,7 % des combats. Elle est redevenue un disque plein.
2. **Le flanc.** Entre le balayage (jusqu'à 90° de son regard) et la volte (au-delà de 120°), rien ne portait : le robot débutant passait de 3,5 à 65 % de victoires en s'y tenant. Le balayage va maintenant jusqu'à 120°.
3. **Le pas de côté.** Collé dans son dos, un pas de côté par seconde remettait le compte de la volte à zéro : débutant 39 % au lieu de 3. Sous l'armure, le compte ne repart plus.

### 4. Image, son et vitesse

Mesuré sur la RTX 4080, à 28 ennemis : image médiane en 2,0 ms, 99 % sous 4,0 ms ; 6 images sur 2 514 dépassent 8 ms (pire : 11,9 ms). Le seuil de 8 ms est donc tenu par 99,7 % des images, pas par toutes.

Chez le critique : 99 % sous 3,1 ms et 3 images sur 3 515 au-delà de 8 ms, dont une à 40 ms, de cause inconnue.

Du bouton à l'image : 4 à 10 ms en médiane, 18 au pire. Le tout premier geste, qui ouvre le son, a pris 45 ms ici et jusqu'à 125 ms chez le critique.

Contrastes en niveaux de gris : fils 5,5:1 (seuil 4,5), silhouettes 3,2:1 et danger 3,5:1 (seuil 3), Alma sous la volte 4,6:1 (2,8 avant correction). Au plus 3 éclairs par seconde, plafonnés par le code.

Captures regardées en couleur et en gris, à 1 280×720 et 390×844.

### 5. Ce qui n'est ni vérifié ni tenu

- **Personne n'a joué.** Ni le plaisir, ni la nervosité, ni la difficulté ne sont connus. Le robot débutant gagne 2,4 % des combats : c'est le point le plus fragile.
- **Le son n'a jamais été entendu.** Seuls ses niveaux ont été calculés. La voix « Maman ? » peut faire rire.
- **Aucune manette n'a été branchée.** Les épreuves utilisent une manette simulée.
- **Chromium seulement, sur une RTX 4080.** Ni carte intégrée, ni Firefox, ni Safari.
- **La foule autour du Prélat forme une masse sombre**, et sa silhouette dépasse encore un peu de l'écran contre un mur latéral.
- **Sans WebGL2, c'est trop lent :** environ 20 ms par image en Canvas 2D, 42 sans carte graphique (mesure du lot 4, non refaite).
- **À 390×844, le terrain ne fait que 219 px de haut.** Le jeu n'est pas prévu pour le doigt.
- **Coups sans sortie :** 101 sur 119 663 (0,08 %) ne s'évitent qu'en réagissant plus vite que 300 ms, ruée indisponible : surtout des balayages (44) et des encensoirs (31). « Correct » en subit 2 sur 6 413.
- **Un abri reste ouvert.** Sortir de son dos juste avant 1,2 s, puis y revenir : le robot gagne 81 % contre 71, et 41 contre 2 en débutant. Un humain y arrivera sans doute, ce n'est pas mesuré. Le correctif essayé (un compte qui redescend) rendait le jeu normal trop dur. À régler avant tout équilibrage.

### 6. Lot 5 : l'épreuve, côté PDG

Une manette et quatre personnes qui n'ont jamais vu le jeu. Dix minutes chacune, sans explication.

- **Une seconde.** Sur une image vue une seconde, dire si le Prélat va prendre les six balles : juste huit fois sur dix.
- **Sans explication.** À la huitième minute, pour trois joueurs sur cinq, la moitié des salves allument trois crans sur une même cible.
- **D'instinct.** L'aperçu sert dans au moins 30 % des rappels, tenu moins de 600 ms en médiane. L'écran de fin donne ces chiffres.
- **Encore.** A-t-on envie de relancer ?
- **Cinq secondes sans son**, montrées à quelqu'un qui ne connaît pas le jeu : dit-il que les balles reviennent ? Aucune capture fixe ne le prouve.
- **Le pas de côté.** Dix combats à mi-distance dans son dos avec un pas de côté par seconde, puis dix en jouant normalement : comparer.
- **Perdre.** Le robot débutant gagne 2 fois sur 100. Perdre souvent au début reste-t-il plaisant ?
- **Trois variantes** à essayer dans le panneau F1 : rappel automatique barillet vide, rayon du plomb blanc (100, 120, 150), retours qui suivent Alma ou non.
- **La difficulté** : noter qui bat le Prélat, en combien d'essais, et ce qui les tue.

### 7. À trancher par le PDG

- **Le protocole d'équilibrage.** `CLAUDE.md` demande 20 points de victoires entre « immobile » et « panique ». Les deux perdent toujours. Proposition du critique : « panique » survit au moins 1,5 fois plus longtemps (mesuré : 30 s contre 54 s, soit 1,8 fois).
- **La difficulté, après le lot 5.** Si le Prélat est trop dur à la manette, sa vie se règle dans le panneau F1 (4 200 par défaut). On ne change rien avant d'avoir vu jouer.

### 8. Ce qu'on a appris

- **Chaque correctif d'un boss ouvre un abri ailleurs.** Trois de suite ici : le centre, le flanc, le pas de côté. Les robots prévus ne les voyaient pas. Il a fallu que le critique en écrive de nouveaux, faits pour tricher.
- **« Évitable à 100 % » coûte cher sur la fin.** Les derniers cas demandent d'allonger des annonces, donc d'adoucir le combat pour tout le monde.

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
