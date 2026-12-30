# Feuille de route : LE SEPTIÈME COUP

**Version 0.1, 28 décembre 2026.** Les règles et les contenus sont décrits dans `GDD.md`. Ce document dit dans quel ordre on les construit, comment on sait que c'est réussi, et quand on s'arrête.

**Trois principes**

1. **Le geste d'abord.** Tant que tirer, plonger et rappeler ne donne pas envie de recommencer, on n'ajoute rien.
2. **Chaque milestone se termine par un jeu jouable**, un verdict de `critic-qa-agent` et l'accord du PDG.
3. **Si une date est menacée, on coupe du contenu.** Jamais le geste, ni la lisibilité.

## Vue d'ensemble

| # | Milestone | Ce qu'on prouve | Date limite | Ce que le PDG décide |
|---|---|---|---|---|
| 1 | **Le geste** | Rappeler ses balles est un plaisir, même sans contenu | 31 janvier 2027 | On continue, ou on arrête |
| 2 | **Le combat** | Un combat entier tient, avec toute la foule de Croix-Basse | 28 février | |
| 3 | **Le Barillet** | 54 talents donnent des façons de jouer différentes | 28 mars | |
| 4 | **L'arsenal** | 54 pièces, et une puissance qui explose | 25 avril | Créer le jeu chez Steam (100 $) et s'inscrire au Next Fest de juin |
| 5 | **La démo** | La première gare est finie, du menu au boss | 10 mai | La vérité du récit, la page Steam, le titre anglais, l'emballage |
| 6 | **La ligne entière** | Trois gares, trois boss, vingt minutes | 31 juillet | |
| 7 | **Le wagon des témoins** | On rejoue pour savoir la suite | 31 août | |
| 8 | **Gold 1.0** | Le jeu peut sortir | 15 octobre | Prix, date de sortie, candidatures |

**D'où viennent ces dates ?** Ce ne sont pas des durées estimées. On part des échéances extérieures et on remonte :

- **Steam Next Fest de juin :** [inscription avant le 25 avril, démo déposée le 10 mai pour la presse, version finale le 24 mai](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest/june_2027), événement du 14 au 21 juin. Un jeu n'y participe qu'une fois. L'édition de février est [annulée](https://partner.steamgames.com/doc/marketing/upcoming_events).
- **Game Awards 2027 :** la date limite de sortie n'est pas annoncée. En 2026, c'était [le vendredi 20 novembre](https://thegameawards.com/faq). On vise la mi-octobre pour garder un mois de marge.

Une date ratée ne tue pas le jeu. Elle fait perdre une échéance, et c'est alors au PDG de choisir entre couper et décaler.

---

## Milestone 1 — Le geste

**But.** Répondre à une seule question : a-t-on envie de relancer le combat, sans talent, sans équipement et sans histoire ?

**Contenu.** Le quai de Croix-Basse, six chambres, cinq clous, l'aperçu et le rappel, une foule (pénitents, pénitents blindés, duellistes) et le Prélat de fer, sans ses phases. L'image au pochoir et les six notes de métal sont déjà celles du jeu final.

**Pas maintenant.** Talents, équipement, geste de la main gauche, soins, menus, récit.

### Six lots, dans l'ordre

| Lot | Qui | Contenu | Fini quand |
|---|---|---|---|
| **0. L'atelier** | `systems-architect` | Projet TypeScript strict, `npm run dev`, `check`, `sim`, `test:visual` | `check` passe à vide, et refuse un fichier de 150 lignes, un `any` ou un `Math.random` dans `src/core/` |
| **1. Le moteur** | `systems-architect` | Les règles du § 4 du GDD et le combat de référence du § 9, sans image | Les totaux 90, 360 et 720 du GDD sortent à l'unité près. Une partie rejouée donne le même état à chaque pas |
| **2. Les robots** | `critic-qa-agent` | Quatorze façons de jouer, cinq règles retirées une par une, 2 000 combats par ligne | Le rapport est dans `DEVLOG.md`, et les critères mesurés ci-dessous sont tenus |
| **3. La prise en main** | `systems-architect` | Manette, clavier et souris, enregistrement des entrées, un panneau pour régler les nombres en jouant. Des formes simples à l'écran | **Le PDG joue une première fois.** Aucun rappel involontaire en dix minutes sur chaque appareil |
| **4. L'image et le son** | `juice-shader-artist` | Silhouettes, fils, barillet autour des cibles, encrage au pochoir, traînées de cuivre, six notes et un grave. Essai de la voix | Captures regardées en couleur et en gris, contrastes mesurés, moins de 8 ms par image |
| **5. L'épreuve** | PDG et `critic-qa-agent` | Cinq personnes jouent dix minutes, sans explication | Les critères humains ci-dessous |

Les lots 2 et 3 avancent en même temps : ils n'écrivent pas dans les mêmes dossiers.

### Les fichiers

Chacun fait moins de 150 lignes.

| Dossier | Fichiers |
|---|---|
| `src/core/` | `types`, `tuning` (tous les nombres du GDD, en un seul endroit), `rng`, `vec`, `alma`, `shoot`, `heat`, `recall`, `hit`, `notch`, `preview`, `waves`, `step`, `replay` |
| `src/core/foes/` | `penitent`, `shieldbearer`, `duelist`, `prelate-moves`, `prelate-attacks` |
| `sim/` | `bots/` (un fichier par famille), `run`, `ablation`, `report` |
| `src/app/` | `loop`, `gamepad`, `keyboard`, `tuning-panel`, `strings.fr`, `strings.en` |
| `src/render/`, `src/shaders/` | `atlas`, `alma`, `foes`, `prelate`, `threads`, `notches`, `danger`, `camera`, `springs` ; `stencil`, `copper`, `ground` |
| `src/audio/` | `metal`, `seventh`, `tension`, `whisper`, `mixer` |

`preview` est dans le moteur, et non dans le rendu : les fils affichés et les touches réelles viennent du même calcul. L'aperçu montre donc exactement ce qui se passerait si personne ne bougeait.

### Les robots

Trois robots représentent des joueurs :

| Robot | Réagit en | Attaques qu'il ne voit pas | Erreur de visée | Se place à | Rappelle dès que |
|---|---|---|---|---|---|
| Débutant | 450 ms | 40 % | 8° | 170 px | 2 balles toucheront sa cible |
| Correct | 300 ms | 25 % | 4° | 130 px | 4 balles toucheront sa cible |
| Expert | 150 ms | 5 % | 2° | 105 px | 5 balles toucheront sa cible |

Ils tirent à côté du bouclier, contournent leur cible et rappellent quand elle est entre eux et leur plomb. S'ils n'y arrivent pas, ils rappellent quand même après deux à trois secondes.

Onze autres cherchent la faille : immobile, au hasard, sur place, à reculons, balle par balle, demi-salve, rafale en tournant, rafale collée au bouclier, ronde, loin, et « traverse le bouclier ».

### Critères de réussite

**Mesurés par les robots,** sur 2 000 combats par ligne :

| Critère | Seuil | Dans le calcul jetable |
|---|---|---|
| Correct bat débutant, expert bat correct | 20 points d'écart à chaque marche | 4,5 / 80 / 100 % |
| Aucune façon paresseuse ne paie (sur place, recul, balle par balle, demi-salve, rafales, ronde) | Deux fois moins de victoires que « correct », au moins | 21 % au mieux |
| Rester loin ne bat pas le contact | Cinq points de plus au maximum, et des combats plus longs | 81 contre 80 %, 84 contre 72 s |
| Le Septième Coup arrive sans calcul | Au moins deux par combat pour « correct » | 4,1 |
| Chaque règle sert | La retirer change au moins un résultat de 15 points | Oui pour les cinq |
| Tout coup reçu était évitable | 100 %, vérifié coup par coup | Non mesuré |

« Immobile » et « panique » perdent tous leurs combats. L'écart de 20 points demandé par `CLAUDE.md` entre ces deux-là n'a donc pas de sens ici : le protocole est à corriger au lot 2.

**La comparaison demandée par le dossier.** Recharge automatique après chaque tir, contre rappel après déplacement : les robots rejouent les mêmes combats, à graines égales, avec les deux règles.

**Mesurés par la machine :**

- Moins de 100 ms entre le bouton et sa réponse à l'écran.
- Moins de 8 ms de calcul par image avec 28 ennemis, le maximum après le sifflet.
- En niveaux de gris : contraste d'au moins 4,5 pour les fils, 3 pour les silhouettes et le danger.

**Jugés par des humains :**

- **Une seconde.** Le PDG voit une image une seconde et dit si le Prélat va prendre les six balles. Juste huit fois sur dix.
- **Sans explication.** À la huitième minute, pour trois joueurs sur cinq, la moitié des salves allument au moins trois crans sur une même cible. Se déplacer ne suffit pas : il faut avoir compris qu'on se place.
- **D'instinct.** L'aperçu sert dans au moins 30 % des rappels, et il est tenu moins de 600 ms en médiane.
- **Encore.** Le PDG a envie de relancer.

### On s'arrête si

- Après deux séries de réglages, une façon paresseuse gagne autant que « correct ».
- Moins de trois joueurs sur cinq cherchent un angle avant de rappeler. On suit alors la consigne du dossier : revoir la salle et le tir avant de fabriquer quoi que ce soit d'autre.
- Le PDG repose la manette après dix minutes sans vouloir recommencer.

### Le point le plus fragile : la difficulté

Notre robot débutant ne gagne que 4,5 % des combats, et les treize réglages plus doux essayés profitent surtout aux façons paresseuses (GDD, § 2). Les robots ne trancheront pas. On note donc combien des cinq joueurs battent le Prélat, en combien d'essais, et ce qui les tue. Ces mesures caleront le robot débutant, puis la difficulté.

### Trois variantes à départager manette en main

1. **Barillet vide :** tranché par le PDG le 28 décembre 2026, un clic sec et des fils qui s'allument. Jamais de rappel automatique.
2. **Rayon du plomb blanc :** 100, 120 ou 150 px. Encore ouvert.
3. **Retours :** tranché le même jour, les balles rappelées suivent Alma.

### Ce qu'il faut côté PDG

Une manette, et quatre personnes qui n'ont jamais vu le jeu. Tout se passe sur cette machine : rien n'est mis en ligne.

---

## Milestone 2 — Le combat

**Clos le 30 décembre 2026 par le PDG**, avec réserves (`DEVLOG.md`) : duelliste et Thuriféraire sous le seuil, 8 ms à remesurer, épreuve à cinq joueurs reportée.

**But.** Un combat complet, nerveux et juste, avec tout ce que Croix-Basse peut envoyer.

| | |
|---|---|
| **Contenu** | Sonneur et Thuriféraire. Les phases du Prélat. Le coup de pelle. Le frôlement. Les soins. Le moteur d'effets, avec ses fiches à cinq champs. Le battement des roues et la musique qui suit la foule |
| **Qui** | Architecte, artiste, puis critique |
| **Fini quand** | 28 ennemis à l'écran restent lisibles en gris. Les cinq ennemis changent chacun un résultat des robots. Aucun coup inévitable sur 2 000 combats. Trois joueurs sur cinq battent le Prélat en six essais au plus |
| **On s'arrête si** | La foule cache les fils malgré deux reprises de l'image. On réduit alors la foule avant d'aller plus loin |

## Milestone 3 — Le Barillet

**But.** Douze points, et deux joueurs qui ne jouent plus au même jeu.

| | |
|---|---|
| **Contenu** | 54 talents, 6 maîtrises, l'écran de l'arbre. Les robots apprennent à choisir des talents |
| **Qui** | Directeur créatif, architecte, critique, artiste pour les six maîtrises |
| **Fini quand** | Chaque talent passe les cinq tests de `CLAUDE.md`. Aucun n'apparaît dans plus de 60 % des victoires ni dans moins de 5 %. Chacun marche avec 1, 6 et 18 projectiles. Sur une capture muette, on reconnaît la maîtrise |
| **À mesurer en premier** | *Grande salve*, *Long courrier*, *Sursis*, *Morse*, *Navette*, *Chaux vive*, *Traînée de poudre*. Passerelle à 2 + 2 points, ou 2 + 1 |
| **On s'arrête si** | Moins de 36 talents changent un geste. On en refait avant d'ouvrir l'arsenal |

## Milestone 4 — L'arsenal

**But.** La puissance explose, et on veut essayer une autre arme.

| | |
|---|---|
| **Contenu** | 54 pièces, le choix parmi trois, les trois builds du dossier, les 36 pistes munition × rappel |
| **Qui** | Directeur créatif, architecte, critique, artiste |
| **Fini quand** | Les trois builds gagnent, chacun avec sa faiblesse. Au moins huit builds battent le Prélat. Le meilleur ne dépasse pas trois fois le build médian. Le critique a joué les 36 pistes et retiré les jumelles |
| **On s'arrête si** | Deux builds font tous les résultats. On corrige les règles, pas les pourcentages |
| **Décision du PDG** | Avant le 25 avril : créer le jeu chez Steam ([100 $](https://partner.steamgames.com/doc/gettingstarted/appfee)) et s'inscrire au Next Fest de juin. S'inscrire engage peu : on peut [se retirer jusqu'au 14 juin](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest/june_2027) et garder sa participation pour une autre édition. Le studio conseille juin, car une démo en octobre laisserait trop peu de temps avant la fin des sorties éligibles |

## Milestone 5 — La démo

**But.** Une gare finie de bout en bout, que l'on peut mettre dans les mains d'un inconnu.

| | |
|---|---|
| **Contenu** | Croix-Basse complète : quatre combats, deux embranchements, fourgon postal, Prélat. Puis un dernier combat pour essayer sa première maîtrise, que le Prélat vient d'ouvrir. Les deux Chasseurs y attendent ceux qui ont dévalisé le fourgon. Un wagon avec deux voix, Josefa et Ozanne. Menu, sauvegarde, options, français et anglais. Une image et une vidéo de cinq secondes |
| **Qui** | Tout le studio |
| **Fini quand** | Un inconnu termine la démo sans aide, et joue avec sa première maîtrise. Les options d'accessibilité du § 13 marchent. Aucun défaut bloquant sur 2 000 parties de robots |
| **On s'arrête si** | Moins de la moitié des testeurs relancent une partie d'eux-mêmes. On ne publie pas, et on revient au combat |
| **Décisions du PDG** | Avant d'écrire les deux voix : valider ou changer la vérité proposée au § 10 du GDD. Publier la page Steam, [obligatoire pour participer](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest/june_2027) : [examen de 3 à 5 jours ouvrés](https://partner.steamgames.com/doc/store/releasing), puis [deux semaines au moins](https://partner.steamgames.com/doc/store/coming_soon) avant de pouvoir sortir le jeu. Choisir le titre anglais. Accepter une exception : sur Steam, un jeu web a besoin d'une fenêtre native, donc d'une dépendance à l'exécution |

## Milestone 6 — La ligne entière

**But.** Une partie de vingt minutes, de la première balle à Hector.

| | |
|---|---|
| **Contenu** | Blancsel et Terminus, les cinq derniers ennemis, Midi-Moins-Une, la Graveuse et Hector. Le plomb refondu entre les gares |
| **Qui** | Tout le studio |
| **Fini quand** | Une partie gagnée dure de 18 à 22 minutes. Les dégâts sont multipliés par vingt au moins entre le début et la fin. Huit builds différents battent Hector. 28 ennemis et 18 balles tiennent en 8 ms |
| **On s'arrête si** | Une gare ennuie plus que Croix-Basse. On la refait au lieu d'en ajouter |

## Milestone 7 — Le wagon des témoins

**But.** On relance une partie pour entendre la suite.

| | |
|---|---|
| **Contenu** | 30 dépositions, 40 conversations, garder ou confier, les sauvetages, la voie de service, la photo, la dernière salve et les deux fins. La musique définitive |
| **Qui** | Directeur créatif, architecte, artiste |
| **Fini quand** | Chaque retour au wagon apporte quelque chose de neuf jusqu'à la fin. Trois lecteurs sur cinq n'ont pas deviné la vérité avant la douzième déposition, et la trouvent évidente après coup. Aucun texte affiché en dur |
| **On s'arrête si** | Les joueurs passent les dialogues. On coupe la moitié du texte avant de continuer |

## Milestone 8 — Gold 1.0

**But.** Un jeu que l'on peut vendre.

| | |
|---|---|
| **Contenu** | Équilibrage final, stabilité, machines modestes, relecture des deux langues, page et vidéos définitives, version Steam |
| **Qui** | Critique et architecte, puis PDG |
| **Fini quand** | 10 000 parties de robots sans plantage ni blocage. Tous les seuils de `CLAUDE.md` sont tenus. Dix joueurs finissent une partie, manette et clavier confondus. Aucun défaut bloquant ouvert. Le critique signe |
| **Décisions du PDG** | Prix, date, candidatures. Les Game Awards nous restent ouverts et les Indie Game Awards nous sont fermés, comme expliqué dans `PITCH_FINALISTES.md` |

---

## Risques

| Risque | On le saura | Parade |
|---|---|---|
| Le geste n'amuse pas | Milestone 1 | On s'arrête avant d'avoir fabriqué du contenu |
| Trop dur pour un débutant, ou trop facile pour qui tourne en rond | Milestone 1 | Régler avec de vrais joueurs, puis recaler les robots sur eux |
| Les six fils deviennent illisibles dans la foule | Milestones 1 et 2 | Regarder les victimes, pas les lignes (GDD, § 5). Sinon, réduire la foule |
| Un build casse tout | Milestones 3 et 4 | 64 effets par pas au plus. Aucun effet ne se redéclenche lui-même. Diversité mesurée à chaque ajout |
| Trop de contenu | Milestone 4 | L'ordre de coupe ci-dessous |
| La voix synthétisée fait rire | Milestone 1 | Le grave seul, sans voix |
| Un jeu proche sort avant nous | À chaque milestone | Refaire la recherche des voisins et noter le résultat dans `DEVLOG.md` |

**Si une date est menacée, on coupe dans cet ordre :**

1. Les deux Chasseurs et le fourgon.
2. Les reliques, de dix-huit à douze.
3. L'acte 1 du dernier boss.
4. La moitié des conversations avec les vivants.

Le geste, le Prélat, l'arbre et les deux fins ne se coupent pas.
