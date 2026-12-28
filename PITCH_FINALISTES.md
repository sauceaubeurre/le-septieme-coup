# Les trois finalistes

Phase 0, deuxième tour, 28 décembre 2026. ROSACE et RETCON sont enterrés. Voici trois jeux d'action en 2D vue du dessus : du combat, du loot, des builds qui s'emballent et une histoire qui avance à chaque partie.

Rien n'est encore codé ni joué. Les quantités et les durées annoncées sont des objectifs. Les trois illustrations sont dessinées par du code. Ce ne sont pas des captures : en jeu, on voit toujours la scène du dessus. Les titres sont provisoires. Les idées écartées sont dans `DEVLOG.md`.

## En une minute

| | RATS DE MUSÉE | THE BOSS IS OPEN | HAUT LA MAIN |
|---|---|---|---|
| **Accroche** | Ils ne volent pas le musée. Ils l'enfilent. | Pourquoi y a-t-il toujours un marchand juste avant le boss ? Parce que c'est le boss. | Tu es la main droite du Roi. Le reste du corps a pris le pouvoir. |
| **Tu joues** | une meute de rats qui pilote des pièces de musée | un marchand d'armes le jour, le boss du donjon la nuit | une main coupée, en cire, une flamme par doigt |
| **Genre** | braquage, baston, extraction | service éclair et combat de boss inversé | action-roguelite pur jus |
| **Le geste signature** | tomber en morceaux et se relever avec ce qui traîne | retenir son coup pour cueillir la fin d'une roulade | claquer des doigts et tout faire sauter |
| **Le loot** | Tout ce qui est exposé se porte. | Tout ce que tu vends te revient. | Tout ce qui a un trou au milieu est une bague. |
| **L'arbre de talents** | un arbre généalogique : chaque talent est un rat vivant | ton nom : chaque talent est un titre de plus | ta paume : chaque mort y grave une cicatrice |
| **Une partie** | 25 à 30 minutes | 45 minutes | 30 minutes |

---

# 1. RATS DE MUSÉE

> Ils ne volent pas le musée. Ils l'enfilent.

![La nuit, dans un musée, une meute de rats pilote une armure de samouraï à tête de T. rex](docs/concepts/pack-rats.svg)

Tu diriges une meute de rats qui cambriole, la nuit, le plus grand musée du monde. Au ras du sol, elle est rapide, silencieuse et fragile. Mais dès qu'elle se glisse dans une pièce exposée, la pièce se lève : une armure de samouraï, un sarcophage, un squelette de T. rex. Ce que tu portes en sortant par les égouts est à toi. Si la meute tombe, tout retourne en vitrine.

## Cinq secondes de vidéo

- **0 à 1 s.** Un flot de rats passe sous une porte et s'engouffre dans une armure de samouraï. Ses yeux s'allument.
- **1 à 3 s.** Elle tranche deux gardes. Le troisième frappe : l'armure s'effondre, et ses morceaux filent entre ses jambes, portés par les rats.
- **3 à 5 s.** Le flot traverse la salle des dinosaures et se relève avec une tête de T. rex. Le mur explose.

## La boucle d'action

**Deux corps pour une meute.**

- **À nu**, elle passe sous les portes, ronge les câbles, vole les clés à la ceinture des gardes et submerge un homme isolé. Prise dans une lampe torche, elle fond : tes points de vie sont des rats, on en perd et on en recrute.
- **En pièce**, c'est un combattant en cinq morceaux. Chaque bras a son attaque, la tête donne le coup spécial, le buste encaisse, le socle décide de ta façon de bouger. Elle fracasse les vitrines et réveille tout le bâtiment.

**Le geste signature : se défaire.** C'est ton esquive. L'armure tombe en morceaux, le coup passe au travers, et les rats la remontent une demi-seconde plus tard, là où tu vises. Un bras de catapulte traîne sur le trajet ? Tu te relèves avec. Un garde écrase ta jambe au passage ? Elle reste par terre. On change d'équipement en pleine bagarre, sans ouvrir un menu. Un appui long, et la meute reste à nu jusqu'au prochain. Mais après deux fois de suite, elle est à bout de souffle : l'armure ne se défait plus, et seuls tes coups rendent de l'air aux rats.

**Une nuit.** Jusqu'à cinq ailes, parmi celles que tu as ouvertes. Chacune dure cinq ou six minutes : une de silence, trois ou quatre de casse, une de fuite. On entre sans bruit, on choisit sa pièce, l'alarme finit toujours par sonner, et on casse tout jusqu'à la bouche d'égout. Là, tu rentres avec ton butin, ou tu pousses une aile plus loin avec l'alarme un cran plus haut : les rondes, les projecteurs, les chats, les Conservateurs, le rideau de fer.

**La montée en puissance.** Minute 1, douze rats tout nus et une lampe à éviter. Minute 10, un samouraï avec un bras de catapulte. Minute 25, un T. rex à vapeur qui traverse cinq murs d'affilée.

## Équipement : tout ce qui est exposé se porte

Huit collections de quinze pièces, soit 120 : Crétacé, Égypte, Grèce antique, Japon féodal, Moyen Âge, Machines, Conquête spatiale, Art moderne.

- **Trois pièces d'une même collection** réveillent son pouvoir. Crétacé : ta charge défonce les murs. Égypte : ceux que tu tues se relèvent en momies, de ton côté.
- **Trois pièces d'une collection et deux d'une autre** créent en plus un anachronisme, un pouvoir qui n'aurait jamais dû exister. Il y en a 28, un par paire.
  - *Crétacé et Machines* : le T. rex à vapeur. Chaque ennemi percuté remet du charbon, et la charge ne s'arrête plus.
  - *Égypte et Conquête spatiale* : tes bandelettes arrachent les ennemis à la gravité. Ils montent, puis retombent en météorites.
  - *Grèce et Art moderne* : le discobole cubiste. Son disque a six faces, donc il frappe six fois.
- **Les légendaires sont les morceaux que l'Histoire a perdus** : les bras de la Vénus de Milo, la tête de la Victoire de Samothrace, le nez du Sphinx. Quelqu'un les cachait.

## Arbre de talents : un arbre généalogique

Soixante talents, et chaque talent est un rat : un nom, un métier, un accessoire qu'on reconnaît dans la mêlée. Tu en emmènes douze par nuit. Ton build, c'est cette équipe.

| Famille | Ce qu'elle renforce | Un rat, un talent |
|---|---|---|
| **Les Crocs** | la meute à nu | *Quenotte* : ta première morsure désarme |
| **Les Ombres** | l'infiltration | *Fusible* : un câble rongé plonge toute l'aile dans le noir |
| **Les Rouages** | les pièces | *Boulon* : un morceau perdu revient tout seul |
| **Les Pestes** | les mutations | *Pustule* : tes morsures sont contagieuses |
| **La Cour** | le butin | *Duchesse* : elle sent les légendaires à travers les murs |

Marier deux familles fait naître des talents hybrides : Crocs et Pestes donnent la Rage, Ombres et Rouages une armure qui ne fait plus de bruit. Et un talent peut se faire attraper : si un chat emporte Boulon, son pouvoir s'éteint jusqu'à ce que tu le libères.

## Trois builds dévastateurs

- **Le Tyrannosaure à vapeur.** Trois pièces du Crétacé, deux Machines, et les chauffeurs de la famille des Rouages, qui accélèrent la charge à chaque mur. Tu ne cherches plus la sortie, tu en fais une. *Point faible : tu ne tournes presque plus, et tout le musée t'entend.*
- **La Peste en armure.** Trois pièces du Moyen Âge et six rats des Pestes. Chaque coup reçu fait sauter un rat venimeux sur l'agresseur, et chaque infecté que tu achèves explose sur ses voisins et te rend un rat. Tu te jettes exprès dans le tas. *Point faible : le vernis des Conservateurs, qui te fige sur place.*
- **Le Courant d'air.** Aucune pièce, quarante rats, une majorité d'Ombres. Chaque câble rongé éteint une aile, et dans le noir tes morsures font le triple de dégâts. Les gardes découvrent un par un qu'ils n'ont plus d'arme. *Point faible : les chats voient la nuit.*

## Univers et lore

**Le monde.** Le Grand Musée a tout pris : des dieux, des rois, des dinosaures. Un soir, il a pris ta famille : trente-deux rats liés par la queue, le Roi-de-rats, exposés dans un bocal au quatrième étage. Tu viens les reprendre. (L'objet existe : [32 rats, au Mauritianum d'Altenbourg](https://www.guinnessworldrecords.com/news/2023/4/largest-rat-king-how-32-rats-accidentally-tied-themselves-together-745054), en Allemagne.)

**Les factions**

- **La Meute.** Cinq familles exilées dans les égouts, qui montent leur propre collection : le Contre-Musée.
- **Les Conservateurs.** Gants blancs, visages lisses. Ils veulent que plus rien ne bouge, jamais. Ils vernissent, épinglent, étiquettent. Toi compris.
- **La Brigade féline.** Des chats officiers, très décorés. Ils sont inspirés de ceux qui gardent [les caves du musée de l'Ermitage](https://en.wikipedia.org/wiki/Hermitage_cats).
- **Les Pièces.** Chaque objet que tu portes a une voix, une mémoire et quelque chose à terminer.

**Les personnages**

- *Marcel, gardien de nuit.* Il a tout vu. Personne ne le croit. Tu lis ses rapports entre deux nuits.
- *Dame Tomoe, l'armure.* Elle a un duel à finir, commencé en 1184.
- *Suzie, le T. rex.* Personne n'ose lui dire qu'elle est morte.
- *Le Discobole.* Vingt-cinq siècles qu'il attend de lâcher son disque.
- *La colonelle Zibeline.* Elle t'a attrapé dix fois et relâché dix fois. Elle veut savoir pourquoi tu reviens.

**D'une nuit à l'autre.** Chaque pièce extraite s'installe au Contre-Musée et se réveille. Certaines te demandent de les ramener chez elles : tu les rends, tu gardes leur moulage, et un nouveau rat rejoint la famille. Chaque collection bien avancée ouvre une aile du musée. Les rapports de Marcel deviennent de plus en plus étranges, jusqu'au soir où il laisse la porte ouverte.

**Le secret.** Le bocal du quatrième étage est un faux. Le Conservateur en chef, toujours parfaitement immobile, est un costume trois-pièces. À l'intérieur, il y a trente-deux rats.

## Rendu visuel

- **Lumière et palette.** Bleu nuit, dorures, rouge d'alarme. Des lampes torches découpent le noir et se reflètent sur le marbre. À chaque cran d'alerte, le rouge gagne sur le bleu.
- **Un style de dessin par collection.** Estampe pour le Japon, figures rouges sur fond noir pour la Grèce, vitrail pour le Moyen Âge, fresque de profil pour l'Égypte, aplats purs pour l'Art moderne. Une armure dépareillée devient un collage vivant, du Crétacé à la Lune : ton allure, c'est ton build.
- **Pourquoi le code suffit.** Un rat est une goutte avec une queue. Une pièce est un objet rigide pendu à des ressorts. Une armure portée par douze rats doit trembler, pencher et cliqueter. Notre pari : la raideur d'une animation programmée devient son charme.

## Ce qui peut rater

| Danger | Parade |
|---|---|
| **Trois jeux en un** : infiltration, baston, extraction | Un seul bouton fait passer de l'un à l'autre, et la baston garde les deux tiers du temps. C'est la première chose à essayer |
| **La mêlée illisible** : quarante rats, cinq morceaux, six gardes | Un seul contour lumineux à l'écran, le tien |
| **Le plus gros volume à dessiner des trois** : 120 pièces, huit styles, soixante rats à reconnaître | On n'en dessine que trois collections d'abord. La quatrième attend qu'elles soient finies |
| **Un voisin encombrant** : un autre jeu d'essaim de rats sort en 2027 | Montrer l'armure dès la première seconde. Chez lui, les rats se battent seuls |

**Voisins.** [Ratking: I Am Plague](https://store.steampowered.com/app/5131690/) (prévu en 2027) : essaim de rats et mutations, combats automatiques, ni braquage ni armure. [Ratsky Adventures](https://jordynvanaswegen.itch.io/ratsky) (prototype) : un rat seul reprend des œuvres à un musée, en infiltration, sans combat. [Relooted](https://en.wikipedia.org/wiki/Relooted) (2026) : braquages de musées sans combat, 70 sur Metacritic et 57 joueurs au plus fort du premier jour, preuve que le thème ne suffit pas. [Escape from Duckov](https://opencritic.com/news/22774/escape-from-duckov-sales-reach-2m-in-under-two-weeks-techraptor) (2025) : extraction en solo vue du dessus, deux millions de ventes en moins de deux semaines. Aucun jeu trouvé où l'on enfile les œuvres.

**Milestone 1.** Une salle, la meute, deux pièces (samouraï et T. rex), des gardes et un chat. **On arrête si** se défaire et se refaire n'est pas à la fois lisible et jouissif.

---

# 2. THE BOSS IS OPEN

> Pourquoi y a-t-il toujours un marchand juste avant le boss ? Parce que c'est le boss.

![Le jour, un marchand en tablier vend une épée à un chevalier. La nuit, un colosse au même tablier la lui reprend](docs/concepts/boss-is-open.svg)

Le jour, tu es Basile, petit marchand d'armes en tablier, installé devant la porte du donjon. La nuit, tu fermes boutique, tu passes derrière la porte et tu deviens Basileus. Les héros qui entrent portent les armes que tu leur as vendues le matin.

## Cinq secondes de vidéo

- **0 à 1 s.** Plein jour. Un petit marchand au grand tablier tend une épée à un chevalier ravi.
- **1 à 3 s.** Nuit noire. Le même chevalier, la même épée, face à un colosse cornu. Le colosse porte le même tablier.
- **3 à 5 s.** Il lève la main. L'épée s'arrache au chevalier, trente autres s'arrachent à trente autres, et toutes reviennent vers lui en ligne droite. À travers leurs propriétaires.

## La boucle d'action

**Le jour, 90 secondes.** C'est le coup de feu, comme en cuisine. Les héros se bousculent au comptoir, chacun réclame ce qu'il veut, et la file pousse. Tu n'as qu'un geste : lancer. Au client, à ta ceinture ou dans la forge. Chaque matin, tu choisis la clause que porte ton tampon : un coup au passage, et l'arme part avec ses petits caractères. Aucun prix à fixer, aucun chiffre à l'écran.

Les chefs de compagnie achètent en gros : une seule vente arme tout leur groupe. Un client mal servi s'arme à l'Église, et ces armes-là ne reviennent pas. Ce que tu vends, c'est ton équipement de la nuit, sauf qu'il sera dans les mains d'en face.

**La nuit, 4 minutes.** Un combat de boss dont tu es le boss.

- **Retenir son coup.** Tu maintiens, ton bras s'arme, les héros le voient et roulent. Tu relâches quand ils se relèvent. Ce boss qui attendait pile la fin de ta roulade ? À ton tour.
- **Arracher.** Attrape une lame au moment où elle frappe : elle est à toi, dans l'une de tes mains. Mains pleines, elle fond dans ton poing. Tu commences la semaine avec deux bras et tu peux la finir avec huit.
- **Rappel produit.** Le coup ultime. Chaque lame arrachée le charge. Puis toutes les armes vendues aujourd'hui reviennent vers toi d'un coup.
- **Phase 2.** Ta barre de vie tombe à zéro, les héros lèvent les bras. Puis elle se remplit, ton nom s'affiche deux fois plus gros, et la musique change.

**Tuer ou laisser filer.** L'Église ressuscite les héros, mais elle garde leur bourse et le souvenir de leur mort. Tué, un héros revient donc pauvre et n'a rien appris. Épargné, il revient riche, et il connaît désormais l'un de tes coups. Chaque nuit, tu choisis entre tes secrets et ta caisse, qui paie tes traites, tes monstres et tes pièges.

**Une partie.** Une semaine de sept nuits. La dernière, un champion vient pour ta tête, et l'huissier pour ta porte. Si tu tombes, la semaine s'arrête, et l'Église te ressuscite, toi aussi. À crédit.

**La montée en puissance.** Nuit 1, deux bras et trois héros qui tremblent. Nuit 4, quatre bras, et ta Phase 2 met le feu à la salle. Nuit 7, huit bras, trente héros, et ton nom ne tient plus à l'écran.

## Équipement : tout ce que tu vends te revient

Seize formes, dix matières, trente clauses : 4 800 combinaisons. Chaque arme a trois destins. **Vendue**, elle rapporte de l'or et arme un ennemi. **Portée**, elle occupe une de tes mains. **Fondue**, elle donne sa matière à ton corps jusqu'à la fin de la semaine.

Les clauses sont écrites en petits caractères, et le client ne les lit jamais.

| Clause | Ce qui se passe la nuit |
|---|---|
| *Livraison gratuite* | Au rappel, l'arme revient avec son propriétaire |
| *Satisfait ou remboursé* | Si le héros s'enfuit, elle explose |
| *Garantie limitée* | Au dixième coup, elle vole en éclats sur tout le groupe |
| *Abonnement* | À chaque coup, elle prélève un peu de vie à son porteur et te la verse |
| *Parrainage* | Son porteur attire les autres héros autour de lui |
| *Taille unique* | Elle grandit à chaque coup, jusqu'à écraser son porteur |

Une arme garde la liste de ses anciens propriétaires. Plus la liste est longue, plus elle vaut cher et plus elle frappe fort. Tu vends aussi le guide stratégique de ton propre combat. Il est faux : ceux qui l'ont lu roulent au mauvais moment.

## Arbre de talents : ton nom

Soixante talents, et chaque talent est un titre. Il s'ajoute à ton nom, affiché en lettres énormes au-dessus de ta barre de vie. Chaque nuit gagnée, tu en choisis un parmi ceux que les précédents ont ouverts, et chaque exploit t'en offre un de plus. Tous restent gravés sous ton portrait : à toi de choisir lequel ouvrira la semaine suivante.

| Dynastie | Style | Un titre, un talent |
|---|---|---|
| **L'Arsenal** | bras et armes volées | *aux Six Bras* : tu passes de quatre bras à six, donc deux armes de plus |
| **La Fournaise** | absorber, fondre, brûler | *Avaleur de Braises* : le feu te soigne |
| **Le Contrat** | clauses, or, malédictions | *Celui Qui Rend la Monnaie* : un coup bloqué repart vers l'envoyeur |
| **La Cour** | monstres et pièges | *Maître des Lieux* : les dalles de la salle t'obéissent |

Chaque dynastie mène à une Forme pour ta Phase 2 : le Râtelier Vivant, la Forge en Marche, le Grand Notaire, et le Donjon Lui-même, où tu cesses d'être un personnage pour devenir la salle. Croiser deux dynasties en ouvre six autres, hybrides.

À la fin d'une bonne semaine, les héros affrontent **BASILEUS AUX HUIT BRAS, AVALEUR DE BRAISES, MAÎTRE DES LIEUX, CELUI QUI REND LA MONNAIE**.

## Trois builds dévastateurs

- **Retour à l'envoyeur.** Arsenal et Contrat. Tu vends huit dagues bon marché avec *Livraison gratuite*. La nuit, tu charges le Rappel, tu lâches tout, tu ouvres les bras : huit héros arrivent d'un coup, un par main. *Point faible : les archers n'achètent pas de dagues, et une dague ne rapporte rien.*
- **Ventre de Fonte.** La Fournaise. Tu vends du feu à tous ceux qui l'acceptent, et le feu te soigne. Les héros paient de leur poche pour te remettre sur pied. En Phase 2, tu recraches tout, et la salle devient un lac de lave. *Point faible : au deuxième jour de feu, la Guilde débarque en manteaux ignifugés.*
- **Le Grand Notaire.** Le Contrat. Chaque héros qui te touche signe une ligne. À la troisième, il change de camp jusqu'à l'aube. *Point faible : le champion, à qui deux coups suffisent.*

## Univers et lore

**Le monde.** Un donjon hypothéqué, hérité d'une longue lignée de seigneurs démons. Il faut bien rembourser. Basile a donc ouvert une boutique.

**Les factions**

- **La Guilde des Héros.** Un classement, des sponsors, un héros du mois.
- **L'Église de la Seconde Chance.** Elle ressuscite, contre paiement. Plus on meurt, plus ses cathédrales montent.
- **Le Syndicat des Monstres.** Tes employés. Ils comptent leurs heures et font grève au pire moment.
- **La Maison Basileus.** Tes ancêtres, en portraits dans le couloir. Ta mère a 214 victoires et un avis sur chacune de tes nuits.

**Les personnages**

- *Aude, paladine.* Elle passe chaque matin, achète peu, reste parler. Elle te raconte ses cauchemars : un géant cornu qui la tue. C'est toi.
- *Gontran.* Vingt-sept morts, meilleur client. Tu lui as fait une carte de fidélité.
- *Fémur, squelette.* Délégué syndical, incorruptible, puisqu'il ne lui reste rien à corrompre.
- *Sœur Obole.* Elle quête le dimanche, sourit beaucoup, et connaît tes comptes mieux que toi.

**D'une semaine à l'autre.** Les liens se nouent le jour et se paient la nuit. Chaque fois que tu tues Aude, la résurrection lui prend aussi un souvenir de la boutique. Un matin, elle pousse la porte et te demande ton nom.

**Le secret.** L'Église détient aussi ton hypothèque. Sans boss, pas de morts ; sans morts, pas de résurrections. Tu n'es pas son ennemi, tu es son fournisseur.

## Rendu visuel

- **Un lieu, deux mondes.** Même pièce, même cadrage. Le jour, une aquarelle claire, des ombres courtes, de la poussière dorée. La nuit, de l'encre, des braises, des ombres géantes. La pancarte se retourne, les murs s'ouvrent, le comptoir devient un trône.
- **Le tablier.** Il passe du jour à la nuit, et il raconte tout sans un mot.
- **Le boss.** Une masse d'ombre, des bras articulés, deux yeux. Chaque titre lui ajoute un détail visible.
- **Les héros.** Un casque, une cape, une arme. Jamais de visage, donc jamais de visage raté. Le casque d'Aude garde la marque de chaque mort.
- **La barre de vie.** Tout en bas, immense, celle que tous les joueurs ont appris à détester. Sauf que c'est la tienne.

## Ce qui peut rater

| Danger | Parade |
|---|---|
| **Deux jeux à réussir au lieu d'un.** Si la boutique ennuie, tout s'écroule | 90 secondes, un seul geste, aucun chiffre à l'écran |
| **Tout repose sur l'intelligence des héros.** Trop bêtes, aucune gloire. Trop forts, aucune joie | Des défauts de vrais joueurs : celui qui panique, celui qui roule trop tôt, celui qui boit sa potion devant toi |
| **Le brevet « Nemesis » de Warner**, [actif jusqu'en 2036](https://www.engadget.com/gaming/shadow-of-mordors-innovative-nemesis-system-is-locked-behind-a-patent-until-2036-195437208.html), couvre des ennemis qui se souviennent du joueur | Un avis juridique avant toute vente |

**Voisins.** [The Dark Queen of Mortholme](https://store.steampowered.com/app/3587610/) (2025, 84 % d'avis positifs) : on y joue un boss face à un héros qui apprend, avec une deuxième phase, mais [en 30 minutes](https://vgtimes.com/gaming-news/131740-reverse-dark-souls-launches-on-steam-play-as-the-final-boss-in-the-dark-queen-of-mortholme.html), sans boutique ni builds. [Moonlighter](https://en.wikipedia.org/wiki/Moonlighter_(video_game)) (2018) : boutique le jour, donjon la nuit, mais du côté du héros. [Packed Lair](https://store.steampowered.com/app/3489680/Packed_Lair/) (2026) : un seigneur du mal, en combats automatiques. Aucun jeu trouvé où l'on arme soi-même ceux qu'on va combattre.

**Milestone 1.** Un matin avec trois clients, une nuit à deux bras, le Rappel produit et la Phase 2. **On arrête si** cueillir un héros à la fin de sa roulade ne fait pas rire tout haut, ou si le matin ennuie.

---

# 3. HAUT LA MAIN

> Tu es la main droite du Roi. Le reste du corps a pris le pouvoir.

![À gauche, une main de cire court entre des soldats en forme de dents et leur pose des sceaux. À droite, elle claque des doigts et tout explose](docs/concepts/hands-down.svg)

Le Roi a été écartelé, et chaque morceau s'est taillé un royaume. Les Dents ont levé une armée, les Yeux une police, les Tripes une mafia. Toi, on t'a coupée, trempée dans la cire et allumée comme un chandelier, une flamme par doigt. Tu cours, tu gifles, tu tires à l'index, tu scelles tes ennemis à la cire. Puis tu claques des doigts, et tout explose.

## Cinq secondes de vidéo

- **0 à 2 s.** Dans le noir, une main court sur ses doigts. Elle se faufile entre trente soldats en forme de dents et colle à chacun un sceau de cire rouge.
- **2 à 3 s.** Elle s'arrête. Se dresse. Le pouce contre le majeur. Les rangs se referment sur elle.
- **3 à 5 s.** *Clac.* Tout se fige, puis trente explosions en chaîne. Une bague roule hors de la fumée, et la main plonge pour la rattraper.

## La boucle d'action

**Des gestes que tout le monde connaît déjà.**

| Geste | Effet |
|---|---|
| **Le tir** | L'index vise, le pouce arme. Six coups, puis seule une gifle qui touche recharge |
| **La gifle** | Un revers qui balaie tout devant toi. Maintenue, elle devient un **poing** qui défonce le sol |
| **La prise** | Le pouce et l'index attrapent un ennemi. Tu en fais un projectile |
| **La pirouette** | L'esquive, d'un doigt sur l'autre |
| **Le claquement** | Il fait sauter tous les sceaux de la salle |

Chaque coup porté laisse un sceau, et chaque sceau renforce tous les autres : trois font un pétard, trente rasent la salle. Mais un sceau fond en dix secondes, et pour claquer, il faut s'arrêter une demi-seconde en pleine mêlée. Tout le jeu tient dans cette envie : encore un, encore un, *maintenant*.

**Ta vie, ce sont tes doigts.** Cinq flammes, cinq vies. Un coup encaissé souffle la flamme du doigt touché et fait sauter sa bague, qui roule par terre. Rattrape-la, et la flamme se rallume. Trop tard ? Un ennemi la ramasse, la passe, et se retrouve avec ton pouvoir. Toutes tes flammes éteintes, c'est fini.

**Une partie.** Trois royaumes sur quatre, au choix, puis la Tête. À chaque salle, une récompense : une bague, un doigt, ou de quoi rallumer une flamme.

**La montée en puissance.** Minute 1, un anneau de rideau et une gifle. Minute 15, sept doigts, et chaque claquement vide la salle. Minute 30, neuf doigts, et la couronne du Roi passée à l'index.

## Équipement : tout ce qui a un trou au milieu est une bague

Un anneau de rideau, un nœud coulant, une menotte, une goupille de grenade, l'auréole d'un saint, l'anneau de Saturne, une couronne. Soixante bagues, et chacune change d'effet selon le doigt qui la porte : trois cents combinaisons.

| | Pouce : la prise | Index : le tir | Majeur : le claquement | Annulaire : l'alliance | Auriculaire : la chance |
|---|---|---|---|---|---|
| **Goupille de grenade** | L'ennemi lancé explose à l'arrivée | Un tir sur six est une grenade | Chaque sceau saute deux fois | Un artificier te suit et mine le terrain | Les coffres sont piégés, et deux fois plus pleins |
| **Anneau de Midas** | L'ennemi saisi devient une statue d'or, et une massue | Tu tires des pièces : elles ricochent, et te coûtent de l'or | Les ennemis scellés se figent en or, puis éclatent | Un usurier te suit et rachète ta prochaine mort | Chaque ennemi tué rapporte son poids en or |
| **Auréole volée** | L'ennemi relâché se convertit | Tes six coups partent en un seul rayon | Un claquement de vingt sceaux rallume une flamme | L'ange te suit. Il veut son auréole, mais il frappe en attendant | Une bague perdue revient toute seule |
| **Anneau de Saturne** | L'ennemi lancé se met en orbite autour de toi | Les balles tournent autour de toi, puis partent ensemble | Les sceaux s'attirent avant de sauter | Trois lunes te protègent | Le butin vole vers toi |

**Les doigts greffés** sont le loot le plus rare. Un deuxième index tire avec le premier. Un deuxième majeur claque deux fois. Un deuxième annulaire, c'est de la bigamie : deux alliances en même temps. On monte jusqu'à neuf doigts, chacun avec sa bague et sa flamme.

## Arbre de talents : ta paume

Entre deux parties, la main se retourne et sa paume remplit l'écran. Soixante talents courent le long de quatre lignes. En combat, celles que tu as gravées luisent encore.

| Ligne | Style | Un talent |
|---|---|---|
| **Vie** | flammes, survie | *Mèche longue* : une flamme soufflée couve trois secondes, et une gifle la ranime |
| **Tête** | gestes, maîtrise | *Suspense* : le temps ralentit tant que tu retiens ton claquement |
| **Cœur** | alliés, conversion | *Coup de foudre* : le premier ennemi scellé d'une salle passe dans ton camp |
| **Chance** | butin, paris | *Doigts croisés* : ton prochain coup compte triple s'il touche, et te coûte une bague s'il rate |

**Chaque boss qui te tue laisse une cicatrice**, une seule fois : un raccourci entre deux lignes. L'endroit dépend du boss. Deux joueurs auront rarement la même paume, et mourir ouvre des builds que gagner n'ouvre pas.

## Trois builds dévastateurs

- **Doigts de fée.** Trois majeurs, dont deux greffés, donc trois claquements en un geste. Saturne rassemble tout le monde, la Goupille fait sauter chaque sceau deux fois, l'Auréole rallume une flamme. Cent ennemis deviennent un feu d'artifice qui te soigne. *Point faible : presque rien pour survivre entre deux claquements.*
- **Main basse.** Midas à l'auriculaire et le talent *Cousu d'or* : plus tu es riche, plus tu frappes fort. À la dixième salle, une gifle rase une caserne. *Point faible : chaque coup encaissé éparpille la moitié de ta fortune.*
- **Main de velours.** Deux annulaires, une alliance avec le Cœur, une avec les Dents. Les ennemis scellés tombent amoureux et se battent en rang pour toi. Quand il n'y a plus personne à convertir, tu claques. *Point faible : les Yeux, qui n'aiment personne.*

## Univers et lore

**Le monde.** Un royaume en morceaux, au sens propre. Chaque faction est un organe, et chaque organe se bat comme il est.

| Faction | Ce qu'elle est devenue | Comment elle se bat |
|---|---|---|
| **Les Dents** | Une armée. Les canines sont des chiens, les molaires des blindés | En rangs. Quand deux rangs se font face, la mâchoire se referme |
| **Les Yeux** | La police secrète d'Iris, qui ne cligne jamais | Un seul te voit, tous savent où tu es. Reste immobile deux secondes : tes flammes se mettent en veilleuse, et ils te perdent |
| **Les Tripes** | La mafia des Bas-Morceaux, tenue par Don Boyau | Elles s'enroulent, serrent et avalent tes bagues |
| **Le Cœur** | Une secte ou une révolution, selon qui raconte | Tout frappe en rythme, et le rythme s'emballe |
| **La Langue** | La diplomatie et le commerce | Elle ne se bat pas : elle te vend des bagues, et ment sur une offre sur trois |
| **La Tête** | Le trône. On l'appelle le Chef | Elle crie un ordre. Frappe-la avant la fin de la phrase, ou ta main l'exécute |

**Les personnages**

- *La Sinistre*, la main gauche. Ta jumelle, passée au service de la Tête. Elle porte les bagues que tu as perdues.
- *Le Petit Orteil.* Ton second. Il s'est cogné dans tout ce qui existe et connaît donc très bien le terrain.
- *Le Nombril.* Il se prend pour le centre du monde. Malheureusement, c'est lui qui a la carte.
- *Sagesse*, la dernière dent. Arrivée en retard, de travers et douloureuse. Elle a toujours raison.

**D'une partie à l'autre.** Ton repaire est un gant géant abandonné, une pièce par doigt : la forge, la taverne, la chapelle, le salon de la Langue. Le cinquième doigt est fermé à clé. Chaque organe rallié s'y installe avec ses querelles et ses souvenirs du Roi.

**Le secret.** Le décret qui a condamné le Roi porte un sceau de cire. C'est le tien. Mais une main ne signe jamais toute seule. Il y a trois fins, et ce sont trois gestes qui se font à deux mains : applaudir, prier, étrangler.

## Rendu visuel

- **Clair-obscur à la bougie**, dans l'esprit de Georges de La Tour : noir, cire ivoire, or, vermillon. Tes flammes sont les seules lumières de la salle, et l'ombre de tes doigts balaie les murs. Quand une flamme s'éteint, tu vois moins loin.
- **La main.** Une paume, quatorze phalanges, et des doigts qui cherchent chacun leur appui, comme les pattes d'une araignée. Chaque flamme grimpe au point le plus haut de son doigt : sur la jointure quand la main court, au bout quand elle se dresse. De la cire plutôt que de la chair : elle brille, coule et se fige. C'est macabre, jamais gore. Le modèle vient du folklore : la [Main de gloire](https://whitbymuseum.org.uk/the-hand-of-glory/), une main de pendu changée en bougie par les voleurs.
- **Presque pas d'interface.** La vie et l'équipement se lisent sur les doigts. Vu d'en haut et en petit, cela reste à prouver.
- **Les ennemis.** Des dents, des yeux, des boyaux : des formes que tout le monde reconnaît et que le code dessine bien.
- **Le claquement.** L'image se fige, tout s'éteint sauf les sceaux, puis ils sautent un par un, du plus proche au plus lointain.

## Ce qui peut rater

| Danger | Parade |
|---|---|
| **Tout le monde a deux mains sous les yeux.** Si la nôtre est mal dessinée, ça se voit tout de suite | C'est le premier travail du Milestone 1 : une main qui court, avant tout combat |
| **La spirale.** Perdre une bague affaiblit, donc on en perd une autre | La bague reste au sol quelques secondes, et la rattraper rend tout |
| **Trois cents effets de bagues** à écrire et à équilibrer | Douze bagues d'abord, soit soixante effets. Une bague n'entre que si elle ouvre un build |
| **L'humour macabre divise** | De la cire au lieu du sang, et de la tendresse pour les personnages |

**Un angle médiatique tout trouvé.** On se moque des IA parce qu'elles dessinent des mains à six doigts. Notre jeu est codé par une IA, son héros est une main, et le sixième doigt est le plus beau loot du jeu. Le revers : « jeu fait par une IA » fait aussi fuir des joueurs et des jurys. Voir plus bas.

**Voisins.** Trois jeux mettent déjà des mains en vedette, et ce sont trois jeux de plateforme : [Super Adventure Hand](https://store.steampowered.com/app/1992700/Super_Adventure_Hand/) (2023, 94 % d'avis positifs), [Disembodied](https://uploadvr.com/mixed-reality-platformer-disembodied-is-coming-to-quest-this-october/) (2026, réalité mixte) et [The Magician's Hand](https://www.creativebloq.com/3d/video-game-design/former-animators-turn-their-hand-to-game-design-and-the-result-looks-stunning) (annoncé), où la main d'un magicien cherche son corps. [Die Severed](https://store.steampowered.com/app/4329250) fait payer chaque défaite d'un doigt, mais c'est un jeu de dés. Aucun jeu d'action à builds trouvé avec ce héros, ni ces factions, ni une paume pour arbre de talents.

**Milestone 1.** Une arène, une main, cinq bagues, trois sortes de dents. **On arrête si** claquer des doigts n'est pas un plaisir en soi, sans score ni récompense.

---

# Un risque commun aux trois

Un jeu codé par une IA part avec un handicap. Mieux vaut le savoir avant de choisir.

- **Les Game Awards, donc le GOTY : ouvert.** Leur [règlement 2026](https://thegameawards.com/faq) ne parle pas d'IA et accepte les jeux en accès anticipé. Il fallait être en vente au plus tard le 20 novembre. Si la date ne bouge pas, viser 2027 nous laisse environ onze mois.
- **Les Indie Game Awards : fermé.** Ils excluent tout jeu développé avec une IA générative. En décembre 2025, ils ont [retiré deux prix à Clair Obscur](https://www.engadget.com/gaming/the-indie-game-awards-snatches-back-two-trophies-from-clair-obscur-over-its-use-of-generative-ai-164730842.html) pour cette raison.
- **L'Independent Games Festival : compromis.** Des jurés de l'édition 2027 [refusent de voter](https://aftermath.site/igf-awards-2027-ai-statement-judges/) pour ces jeux.
- **Steam : ouvert, mais il faut le dire.** Les images, les sons et les textes créés avec une IA [se déclarent à Valve](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) avant la sortie.

---

# Verdict

Le critique du studio a relu les trois concepts trois fois, et il garde les trois. Ses notes sont des jugements sur papier : rien n'a encore été joué ni mesuré.

| Note sur 10 | RATS DE MUSÉE | THE BOSS IS OPEN | HAUT LA MAIN |
|---|---|---|---|
| Action nerveuse | 7,5 | 7,5 | **9** |
| Builds et montée en puissance | 7,5 | 7 | **8** |
| Univers et personnages | **8,5** | 8 | 7,5 |
| Compris en cinq secondes | 6 | 6 | **8** |
| Faisable en 100 % code | 4,5 | 6 | **6,5** |
| **Total sur 50** | 34 | 34,5 | **39** |
| **Son avis** | À garder. Le plus gros volume à dessiner | À garder. Deux jeux à réussir au lieu d'un | **À garder. Son favori** |

**Le studio recommande HAUT LA MAIN.** Un seul corps à réussir, un geste que tout le monde connaît, et une puissance qui se voit sur les doigts. Son plus gros risque : que la main soit illisible ou laide, vue d'en haut et en petit. C'est donc par elle que commencerait le Milestone 1.

- **RATS DE MUSÉE** a le meilleur univers, mais c'est le plus gros chantier de dessin.
- **THE BOSS IS OPEN** a l'histoire la plus drôle, mais il faut réussir deux jeux au lieu d'un.

À toi de choisir. Ta décision sera notée dans `DEVLOG.md`, et le Milestone 1 commencera.
