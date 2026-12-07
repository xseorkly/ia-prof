/* Situations professionnelles détaillées (12 rubriques). Élèves, classes et productions fictifs.
   Établissement fictif : Lycée français international Marie-Curie de Valmont (de la petite section à la terminale). */
window.IA = window.IA || {};
IA.SITUATIONS = [
{
 id:"album-langage", theme:"pedagogie", niveau:"primaire", cycle:"Cycle 1 · moyenne section", disc:"Langage", icon:"langue",
 titre:"Faire parler toute la classe autour d'un album… dans les langues des familles",
 probleme:"En moyenne section, sur 24 élèves, 9 parlent une autre langue à la maison (roumain, bulgare, anglais, arabe, ukrainien). En regroupement, ce sont toujours les mêmes 5 enfants qui prennent la parole.",
 objectifs:{peda:"Organiser des situations de langage en petits groupes, ritualisées et différenciées, où chaque enfant a des raisons de parler.", didac:"Travailler le lexique des émotions et la structure du récit (début, problème, fin) ; s'appuyer sur la langue première comme ressource et non comme obstacle."},
 habituel:"Lecture offerte de l'album en grand groupe, questions de compréhension, rappel du récit avec les images. Les petits parleurs restent silencieux ; le lexique n'est pas réinvesti.",
 proposition:"L'enseignante demande à l'IA de concevoir un dispositif complet autour de l'album étudié : 4 ateliers de langage en petits groupes, des cartes-images à imprimer (générées par l'IA puis vérifiées), un imagier des émotions bilingue à faire compléter par les familles, et un « sac à histoire » qui circule. L'IA n'est jamais utilisée par les enfants.",
 prompt:"Tu es conseiller pédagogique en maternelle, spécialiste du langage oral et du plurilinguisme.\nContexte : classe de moyenne section d'une école française à l'étranger, 24 élèves, dont 9 parlent une autre langue à la maison. Album étudié : une histoire de petit loup qui a peur du noir (résumé ci-dessous).\nObjectif : que chaque enfant produise au moins trois phrases sur les émotions du personnage d'ici trois semaines.\nPropose :\n1. Quatre ateliers de langage en groupes de 6 (10 minutes chacun), avec le rôle de l'adulte et les relances possibles.\n2. La liste des 12 mots du lexique des émotions à travailler, classés du plus simple au plus complexe.\n3. Une idée pour associer les langues des familles sans mettre aucun enfant en difficulté.\n4. Trois indicateurs observables pour suivre les progrès, sans évaluation chiffrée.\nContraintes : programme du cycle 1 en vigueur, aucune utilisation d'écran par les enfants, phrases adaptées à des enfants de 4 ans.\n\n--- LE RÉSUMÉ DE L'ALBUM (à coller ci-dessous) ---\n[Collez ici le résumé de l'album]\n--- FIN ---\nSi je n'ai rien collé, demande-le-moi avant de commencer.",
 dialogue:[
  {q:"prof", t:"(premier prompt ci-dessus, avec le résumé de l'album)"},
  {q:"ia", t:"Propose 4 ateliers : « la boîte à émotions », « le loup raconte », « jeu du miroir », « la nuit de la classe »… et 12 mots de « content » à « inquiet »."},
  {q:"note", t:"L'enseignante repère que « inquiet » et « effrayé » sont trop proches pour des MS et qu'un atelier demande de jouer dans le noir : à écarter pour deux enfants."},
  {q:"prof", t:"Remplace « effrayé » par un mot plus contrasté. L'atelier « nuit de la classe » doit être possible sans obscurité. Ajoute pour chaque atelier une version pour un enfant qui ne parle pas encore français : il peut montrer, mimer, répondre en un mot."},
  {q:"ia", t:"Remplace par « fier », propose une lampe-torche et un tissu plutôt que le noir, et ajoute pour chaque atelier un niveau « je montre / je nomme / je dis une phrase »."}
 ],
 resultat:`<span class="tag">Extrait de la réponse retenue, après deux relances</span><table><tr><th>Atelier</th><th>Je montre</th><th>Je nomme</th><th>Je dis une phrase</th></tr><tr><td>La boîte à émotions</td><td>Je pioche la carte du loup qui a peur</td><td>« peur »</td><td>« Le loup a peur parce qu'il fait noir. »</td></tr><tr><td>Le loup raconte</td><td>Je pose l'image au bon endroit</td><td>« le début », « la fin »</td><td>« Au début, il est tout seul. »</td></tr></table><p class="small mute">Imagier bilingue : chaque famille enregistre ou écrit le mot « peur » dans sa langue ; la classe découvre qu'il existe 7 façons de le dire.</p>`,
 demo:"emotions",
 plusValue:"Gain de temps sur la conception des 4 ateliers et des cartes, mais surtout un étayage gradué (montrer, nommer, dire) que l'enseignante n'aurait pas formalisé aussi vite. Les langues des familles deviennent une ressource visible.",
 limites:["Les images générées peuvent véhiculer des stéréotypes (un seul type de famille, de prénom) : les trier.","Vérifier que le lexique proposé correspond aux attendus de fin de cycle 1.","Aucune donnée sur les enfants n'est saisie : on décrit la classe, jamais un enfant identifiable."],
 adapt:["Cycle 2 : les élèves écrivent une phrase sur la carte émotion et l'enregistrent.","Cycle 3 : réécrire l'album du point de vue d'un autre personnage.","Cycle 4 : étudier comment une même émotion se dit et se représente dans plusieurs cultures (EMC, LV)."],
 loin:"Faire inventer par la classe une suite à l'album, dictée à l'adulte, que l'enseignante illustre ensuite avec l'IA en présence des enfants : ils décident des couleurs, des personnages, et comparent avec leurs propres dessins."
},
{
 id:"investigation-svt", theme:"pedagogie", niveau:"secondaire", cycle:"Cycle 4 · 5e", disc:"SVT", icon:"sciences",
 titre:"Transformer un cours sur la respiration en véritable démarche d'investigation",
 probleme:"Le chapitre « respiration et activité physique » se réduit souvent à un schéma à compléter. Les élèves retiennent des mots sans comprendre pourquoi le rythme cardiaque augmente pendant l'effort.",
 objectifs:{peda:"Faire formuler des hypothèses, organiser un travail de groupes coopératif, rendre les élèves acteurs de la démarche.", didac:"Construire le lien entre effort, besoins en dioxygène des muscles et adaptation des appareils respiratoire et circulatoire ; dépasser la représentation « on respire plus vite parce qu'on est essoufflé »."},
 habituel:"Cours dialogué, schéma du trajet du dioxygène, exercice d'application, contrôle.",
 proposition:"L'enseignant utilise l'IA comme partenaire de conception : il lui demande les représentations initiales fréquentes, puis un scénario d'enquête en 3 séances avec une situation déclenchante, des protocoles réalisables en classe et des coups de pouce gradués. Il co-construit avec l'EPS une mesure réelle de la fréquence cardiaque.",
 prompt:"Agis comme didacticien des SVT au collège. Je suis professeur de SVT dans un collège français à l'étranger, classe de 5e.\n1. Liste les 6 représentations initiales les plus fréquentes chez des élèves de 5e sur la question « Pourquoi respire-t-on plus vite pendant un effort ? », en citant des travaux de didactique uniquement si tu es sûr de leur référence (auteur, année) ; sinon, dis-le.\n2. Propose une situation déclenchante surprenante, réalisable en classe, qui fasse émerger ces représentations.\n3. Construis une démarche d'investigation en 3 séances de 55 minutes : problème, hypothèses attendues, protocoles possibles (matériel d'un collège ordinaire), résultats attendus, conclusion.\n4. Prévois 3 coups de pouce gradués par étape, sous forme de questions et non de réponses.\nRéférence : programme de cycle 4 en vigueur. Signale ce dont tu n'es pas sûr.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Représentations : « on manque d'air », « les poumons grossissent », « le cœur pompe de l'air »… Situation déclenchante : comparer deux sportifs au repos et après une course."},
  {q:"note", t:"L'enseignant vérifie : la référence de recherche citée est introuvable. Il demande de la retirer et garde les représentations, qui correspondent à ce qu'il observe."},
  {q:"prof", t:"Retire la source que tu ne peux pas vérifier. Adapte le protocole pour des élèves qui n'ont pas de capteurs : chronomètre et mesure manuelle du pouls. Prévois un rôle pour chaque élève d'un groupe de 4."},
  {q:"ia", t:"Rôles : chronométreur, mesureur, secrétaire, porte-parole. Tableau de relevés prêt à imprimer…"}
 ],
 resultat:`<span class="tag">Situation déclenchante retenue</span><p><b>« Le mystère de Léa »</b> : Léa, 12 ans, monte les 5 étages du lycée en courant. Au sommet, elle respire vite et son cœur bat fort, alors qu'elle n'a « pas manqué d'air » dans l'escalier. Que se passe-t-il dans son corps ?</p><p class="small mute">Production attendue : une affiche par groupe avec hypothèse, protocole, mesures et conclusion, présentée en 2 minutes.</p>`,
 demo:null,
 plusValue:"Didactique : l'inventaire des représentations prépare la régulation. Pédagogique : une structure d'enquête coopérative avec rôles et coups de pouce, obtenue en un quart d'heure d'échange.",
 limites:["Les « références de recherche » proposées par une IA doivent toujours être vérifiées : elles peuvent être inventées.","La démarche n'est pas linéaire dans la réalité : garder la place des imprévus et des hypothèses non attendues.","Mesures physiologiques : respecter les éventuels certificats et la confidentialité de la santé des élèves."],
 adapt:["Cycle 2 : « Que se passe-t-il dans mon corps quand je cours ? » en observant et en dessinant.","Cycle 3 : mesurer son pouls avant et après un effort en EPS, construire un graphique simple.","Seconde : exploiter des données de capteurs (fréquence, saturation) dans un tableur."],
 loin:"Demander à l'IA de jouer un « élève sceptique » qui conteste les conclusions de chaque groupe : la classe doit argumenter avec ses mesures."
},
{
 id:"soustraction-obstacles", theme:"didactique", niveau:"primaire", cycle:"Cycle 2 · CE1", disc:"Mathématiques", icon:"nombre",
 titre:"Anticiper les erreurs en soustraction avant même de lancer la séance",
 probleme:"En CE1, la soustraction avec retenue provoque des erreurs récurrentes (32 − 18 = 26). L'enseignant corrige au cas par cas sans toujours identifier l'origine de l'erreur.",
 objectifs:{peda:"Préparer des groupes de besoin et des activités de remédiation ciblées.", didac:"Identifier les obstacles liés à la numération décimale (valeur positionnelle, échange d'une dizaine contre dix unités) et choisir des représentations adaptées."},
 habituel:"Enseignement de la technique opératoire, entraînement, correction collective. Les erreurs sont traitées comme des « fautes d'inattention ».",
 proposition:"L'enseignant donne à l'IA 8 réponses d'élèves anonymisées et lui demande de classer les erreurs par origine probable, puis de proposer pour chaque type une représentation (matériel de numération, droite numérique, calcul en ligne) et une activité courte. Il compare avec sa propre analyse.",
 prompt:"Voici 8 réponses fictives d'élèves de CE1 à des soustractions (élèves désignés par des lettres) :\nA : 32 − 18 = 26 ; B : 32 − 18 = 14 ; C : 45 − 27 = 22 ; D : 45 − 27 = 18 ; E : 50 − 23 = 33 ; F : 50 − 23 = 27 ; G : 61 − 9 = 68 ; H : 61 − 9 = 52.\n1. Pour chaque réponse fausse, formule l'hypothèse d'erreur la plus probable (procédure de l'élève).\n2. Regroupe les erreurs en 3 types maximum, en lien avec la numération décimale.\n3. Pour chaque type, propose une activité de remédiation de 15 minutes avec du matériel manipulable, et la trace écrite associée.\n4. Indique ce qu'il faudrait observer ou demander à l'élève pour confirmer l'hypothèse (entretien d'explicitation).",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"A, C, E : l'élève soustrait le plus petit chiffre du plus grand dans chaque colonne (2 − 8 devient 8 − 2)… G : l'élève ajoute au lieu de soustraire, ou confond…"},
  {q:"note", t:"Pour G (61 − 9 = 68), l'IA hésite. L'enseignant sait que cet élève compte souvent sur ses doigts « en avançant » : il ajoute cette information et demande une remédiation sur le sens de la soustraction."},
  {q:"prof", t:"Pour G, ajoute une hypothèse sur le sens de l'opération (retirer, écart, complément) et une activité avec la droite numérique. Formule tout en phrases que je pourrai dire à l'élève."}
 ],
 resultat:`<span class="tag">Classement obtenu puis validé par l'enseignant</span><table><tr><th>Type d'erreur</th><th>Élèves</th><th>Remédiation</th></tr><tr><td>« Le plus grand moins le plus petit » dans chaque colonne</td><td>A, C, E</td><td>Matériel en barres et cubes : « J'ai 3 dizaines et 2 unités, je dois en enlever 8 : est-ce que je peux ? »</td></tr><tr><td>Échange de dizaine oublié dans le calcul des dizaines</td><td>—</td><td>Tableau de numération avec cases d'échange coloriées</td></tr><tr><td>Sens de l'opération</td><td>G</td><td>Droite numérique : « Je pars de 61 et je recule de 9 »</td></tr></table>`,
 demo:"dizaines",
 plusValue:"La didactique devient visible : on passe d'une « faute » à une procédure, d'une procédure à un obstacle, d'un obstacle à une représentation. Le dialogue avec l'IA oblige l'enseignant à expliciter son propre diagnostic.",
 limites:["Une hypothèse d'erreur n'est qu'une hypothèse : seul l'échange avec l'élève la confirme.","Ne jamais saisir de nom d'élève : lettres ou codes uniquement.","L'IA peut proposer des méthodes non conformes aux pratiques de l'école (pose de la soustraction) : harmoniser avec l'équipe de cycle."],
 adapt:["Cycle 3 : erreurs sur les nombres décimaux (2,5 > 2,45 ?).","Cycle 4 : erreurs de calcul littéral (3x + 2 = 5x).","Lycée : erreurs de raisonnement en probabilités conditionnelles."],
 loin:"Faire jouer les élèves au « détective des erreurs » : on leur montre une erreur fictive et ils doivent expliquer ce que « l'élève imaginaire » a pensé."
},
{
 id:"forces-representations", theme:"didactique", niveau:"secondaire", cycle:"Seconde", disc:"Physique-chimie", icon:"sciences",
 titre:"Expliquer un même concept de cinq manières pour dépasser une conception tenace",
 probleme:"En seconde, beaucoup d'élèves pensent qu'un objet en mouvement « a une force en lui » qui s'épuise (conception aristotélicienne de l'impetus). Les exercices réussis masquent cette conception qui ressurgit plus tard.",
 objectifs:{peda:"Varier les entrées pour atteindre des élèves aux parcours différents ; organiser un débat scientifique.", didac:"Faire évoluer la conception « mouvement = force » vers le principe d'inertie ; distinguer force, vitesse et variation de vitesse."},
 habituel:"Énoncé du principe d'inertie, schémas de forces, exercices d'application.",
 proposition:"L'enseignante demande à l'IA cinq stratégies d'explication différentes (analogie, expérience de pensée, simulation, histoire des sciences, situation du quotidien), puis lui fait jouer un élève qui défend la conception erronée pour préparer ses contre-arguments. Un simulateur créé avec l'IA permet d'« enlever » les frottements.",
 prompt:"Je suis professeure de physique-chimie en seconde. Mes élèves pensent qu'un palet lancé s'arrête parce que « sa force s'épuise ».\n1. Explique pourquoi cette conception est si résistante (origine, cohérence avec l'expérience quotidienne).\n2. Propose 5 manières différentes de faire évoluer cette conception : une analogie, une expérience de pensée (Galilée), une manipulation en classe, une simulation interactive, un épisode d'histoire des sciences.\n3. Pour chacune, indique le niveau d'abstraction et le profil d'élève qu'elle aide le plus.\n4. Ensuite, quand j'écrirai « À toi », joue le rôle d'un élève de seconde convaincu de sa conception : je vais essayer de te convaincre ; résiste avec des arguments d'élève réalistes, et ne cède que face à un argument ou une expérience vraiment convaincants.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"…En tant qu'élève : « Mais si je ne pousse plus mon vélo, il s'arrête ! Donc il faut une force pour avancer. »"},
  {q:"prof", t:"Et si tu roulais sur une patinoire parfaitement lisse ?"},
  {q:"ia", t:"« Il irait plus loin… mais il finirait quand même par s'arrêter, non ? »"},
  {q:"note", t:"L'enseignante récupère ces objections pour son débat : elles sont plus vraies que nature et préparent ses relances."}
 ],
 resultat:`<span class="tag">Les cinq entrées retenues</span><ol><li><b>Analogie</b> : le palet de curling et les balayeurs qui « enlèvent » les frottements.</li><li><b>Expérience de pensée</b> : la bille de Galilée sur des plans inclinés de moins en moins pentus.</li><li><b>Manipulation</b> : mobile autoporteur sur table à coussin d'air.</li><li><b>Simulation</b> : régler le coefficient de frottement jusqu'à zéro (voir le simulateur).</li><li><b>Histoire</b> : d'Aristote à Newton, pourquoi il a fallu 2 000 ans.</li></ol>`,
 demo:"chute",
 plusValue:"Didactique forte : l'IA aide à analyser l'obstacle et à multiplier les registres de représentation. Le jeu de rôle prépare l'enseignante aux objections réelles.",
 limites:["Vérifier les éléments d'histoire des sciences (dates, citations) dans des sources fiables.","Une simulation n'est pas une preuve : expliciter ses hypothèses (frottement nul, etc.).","Ne pas faire « deviner » la bonne réponse : la conception évolue par le conflit cognitif, pas par la récitation."],
 adapt:["Cycle 3 : pourquoi une bille roule-t-elle plus loin sur le carrelage que sur le tapis ?","Cycle 4 : interactions et mouvements, chronophotographies.","Terminale : deuxième loi de Newton et modélisation numérique en Python."],
 loin:"Les élèves écrivent un dialogue entre Aristote et Newton, puis comparent avec celui que proposerait une IA : lequel est le plus juste ? le plus convaincant ?"
},
{
 id:"escape-game-c3", theme:"creativite", niveau:"primaire", cycle:"Cycle 3 · CM2 et 6e", disc:"Interdisciplinaire", icon:"idee",
 titre:"Concevoir un escape game de liaison CM2-6e en une soirée",
 probleme:"Pour la liaison école-collège, l'équipe veut une activité commune CM2-6e qui mobilise mathématiques, français et histoire. Concevoir un escape game cohérent demande d'habitude des dizaines d'heures.",
 objectifs:{peda:"Coopération entre élèves d'écoles et de niveaux différents, engagement, prise de rôles.", didac:"Réinvestir des compétences du cycle 3 : lire un document historique, résoudre un problème à étapes, utiliser un plan à l'échelle."},
 habituel:"Visite du collège, cours « découverte » de 30 minutes, questionnaire.",
 proposition:"L'enseignant utilise l'IA comme co-scénariste : univers narratif, 6 énigmes liées aux programmes, cadenas, fausses pistes, indices gradués, mise en scène. Il exige pour chaque énigme la compétence travaillée et la solution, puis teste le jeu avec des collègues.",
 prompt:"Tu es game designer spécialisé dans les escape games pédagogiques.\nCrée un escape game de 50 minutes pour des groupes mixtes de 6 élèves (3 de CM2, 3 de 6e) dans un établissement français à l'étranger.\nUnivers : le carnet perdu d'une exploratrice qui a voyagé dans les pays de nos élèves.\nContraintes :\n- 6 énigmes : 2 en mathématiques (cycle 3), 2 en français, 1 en histoire-géographie, 1 en sciences.\n- Chaque énigme doit nécessiter la coopération d'un CM2 et d'un 6e.\n- Pour chaque énigme : compétence du programme, matériel, solution, 3 indices gradués.\n- Matériel peu coûteux : papier, 4 cadenas, une lampe UV.\n- Propose aussi le texte d'introduction lu par l'enseignant et une fin qui valorise chaque élève.\n- Vérifie que chaque énigme a une seule solution possible et que tous les calculs et faits sont exacts.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Énigme 3 : « La carte au trésor » — calculer une distance réelle à partir d'une échelle 1/100 000…"},
  {q:"note", t:"L'enseignant teste chaque énigme : l'énigme 5 a deux solutions possibles et l'énigme 2 se résout sans coopération. Il le signale."},
  {q:"prof", t:"L'énigme 5 accepte deux réponses : rends-la univoque. L'énigme 2 doit obliger à croiser deux documents tenus par deux élèves différents."},
  {q:"ia", t:"Version corrigée : chaque élève reçoit la moitié d'un document…"}
 ],
 resultat:`<span class="tag">Fiche d'énigme générée puis corrigée</span><p><b>Énigme 3 · La carte de l'exploratrice</b> — Compétence : utiliser une échelle (cycle 3). Le CM2 a la carte, le 6e a la règle et la légende. Distance trouvée : 23 km → code du cadenas 2-3. Indice 1 : « Que veut dire 1 cm sur la carte ? » Indice 2 : « Mesure en cm d'abord. » Indice 3 : « 2,3 cm × 100 000 = ? »</p>`,
 demo:"histoire",
 plusValue:"Une créativité démultipliée : l'enseignant reste le concepteur et le testeur, l'IA propose des mécaniques de jeu et une cohérence narrative auxquelles il n'aurait pas pensé.",
 limites:["Tester réellement le jeu : une IA ne voit ni les ambiguïtés ni les durées réelles.","Veiller à l'équilibre : que les énigmes ne valorisent pas toujours les mêmes élèves.","Images et textes générés : vérifier les représentations des pays et des cultures."],
 adapt:["Cycle 2 : chasse au trésor dans la cour avec des énigmes de lecture.","Cycle 4 : les élèves conçoivent eux-mêmes l'escape game pour les CM2.","Lycée : escape game numérique de révision du bac, créé par les élèves en SNT."],
 loin:"Inverser les rôles : les élèves de 6e inventent une énigme supplémentaire et demandent à l'IA de trouver la faille. Si l'IA échoue, l'énigme est validée."
},
{
 id:"scamper-techno", theme:"creativite", niveau:"secondaire", cycle:"Seconde · SNT et technologie", disc:"Technologie", icon:"techno",
 titre:"Design thinking : l'IA comme « sparring partner » des idées des élèves",
 probleme:"En projet d'innovation, les élèves s'arrêtent à la première idée ou demandent directement la solution à une IA, ce qui appauvrit leur créativité.",
 objectifs:{peda:"Démarche de projet, coopération, itérations successives, prise d'initiative.", didac:"Méthodes de créativité (divergence puis convergence), formulation d'un besoin, critères de choix, prototypage rapide."},
 habituel:"Cahier des charges donné par l'enseignant, une seule solution étudiée, maquette finale.",
 proposition:"Le protocole impose l'ordre : 1) idées des élèves seuls (12 minutes, sans écran) ; 2) l'enseignant projette une IA à qui la classe demande de critiquer et de transformer ces idées par la méthode SCAMPER ; 3) les groupes choisissent avec une grille de critères. L'IA ne propose jamais la première idée.",
 prompt:"Tu es un coach de créativité. Voici l'idée d'un groupe d'élèves de seconde pour réduire le gaspillage à la cantine : « une application qui dit combien on a gaspillé ».\nNe propose pas d'autre idée à la place des élèves.\n1. Pose-leur 3 questions pour préciser le besoin réel des usagers.\n2. Applique la méthode SCAMPER à leur idée (Substituer, Combiner, Adapter, Modifier, Proposer d'autres usages, Éliminer, Réorganiser) : une piste courte par lettre.\n3. Indique les 2 pistes les plus faciles à prototyper en 2 heures avec du carton ou un micro:bit.\nÉcris pour des élèves de 15 ans, en phrases courtes.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus, projeté et lu avec la classe)"},
  {q:"ia", t:"Questions : « Qui gaspille le plus : les élèves ou la cuisine ? » … Éliminer : et si on supprimait l'application et qu'on rendait le gaspillage visible dans la salle ?"},
  {q:"note", t:"Un élève rebondit : « une poubelle transparente avec une jauge ». La classe choisit cette piste, issue d'un élève, et non de l'IA."},
  {q:"prof", t:"Le groupe a choisi la poubelle-jauge. Quels sont les 3 risques de ce prototype et comment les tester en une semaine ?"}
 ],
 resultat:`<span class="tag">Carte SCAMPER projetée en classe</span><table><tr><th>Lettre</th><th>Piste</th></tr><tr><td>S</td><td>Remplacer l'écran par un affichage lumineux</td></tr><tr><td>C</td><td>Combiner avec le menu de la semaine</td></tr><tr><td>E</td><td>Éliminer l'application : rendre le gaspillage visible</td></tr><tr><td>R</td><td>Peser avant le service plutôt qu'après</td></tr></table>`,
 demo:"scamper",
 plusValue:"L'IA n'invente pas à la place des élèves : elle relance, déplace le regard, oblige à justifier. La créativité reste humaine et l'itération devient visible.",
 limites:["Ordre impératif : idées humaines d'abord, sinon effet d'ancrage sur la proposition de l'IA.","Usage collectif sous la responsabilité de l'enseignant (écran projeté), conforme au cadre d'usage.","Évaluer le processus (carnet de bord, versions successives) et non seulement le produit final."],
 adapt:["Cycle 2 : « Et si… ? » : transformer un objet de la classe avec les cartes SCAMPER illustrées, sans IA.","Cycle 3 : améliorer le coin lecture de la classe par la méthode des six chapeaux.","Terminale : grand oral, défendre un projet innovant face à une IA « jury critique »."],
 loin:"Organiser un « concours d'idées impossibles » : la classe cherche l'idée la plus absurde, puis demande à l'IA comment la rendre réalisable. Souvent, la meilleure idée naît de là."
},
{
 id:"fluence-autoeval", theme:"evaluation", niveau:"primaire", cycle:"Cycle 2 · CE1", disc:"Lecture-écriture", icon:"livre",
 titre:"Une grille d'autoévaluation de la lecture à voix haute que les élèves comprennent",
 probleme:"Les grilles d'évaluation de la lecture à voix haute sont écrites pour les adultes. Les élèves de CE1 ne savent pas ce qu'on attend d'eux ni comment progresser.",
 objectifs:{peda:"Rendre les critères visibles, développer l'autoévaluation et la coévaluation entre pairs.", didac:"Décomposer la fluence : précision du décodage, vitesse, respect de la ponctuation, expressivité."},
 habituel:"Évaluation individuelle par l'enseignant, note ou appréciation, peu de retour exploitable par l'élève.",
 proposition:"L'enseignant fait reformuler sa grille experte en une grille à pictogrammes pour des enfants de 7 ans, avec trois niveaux par critère et une phrase « Je peux m'entraîner en… ». L'IA propose aussi des textes d'entraînement gradués sur un même thème.",
 prompt:"Voici ma grille d'évaluation de la lecture à voix haute (CE1) : précision, vitesse en mots lus correctement par minute, respect de la ponctuation, expressivité.\n1. Transforme-la en grille d'autoévaluation pour des élèves de 7 ans : 4 critères, 3 niveaux chacun, des phrases de moins de 8 mots, en commençant par « Je ».\n2. Pour chaque niveau, ajoute un conseil concret pour progresser.\n3. Écris 3 textes courts sur le même thème (un renard dans la ville) : 60, 90 et 120 mots, en vocabulaire décodable en milieu de CE1.\n4. Propose une façon de faire écouter et évaluer un camarade avec bienveillance.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"« Je lis tous les mots sans me tromper. » « Je m'arrête aux points. »…"},
  {q:"note", t:"Les textes de 120 mots contiennent des mots irréguliers (« monsieur », « femme ») non encore étudiés : l'enseignant demande de les remplacer et fournit sa liste de graphèmes déjà vus."}
 ],
 resultat:`<span class="tag">Grille élève</span><table><tr><th>Critère</th><th>Je commence</th><th>J'y suis presque</th><th>Je sais faire</th></tr><tr><td>Les mots</td><td>Je me trompe souvent</td><td>Je me trompe parfois</td><td>Je lis tous les mots</td></tr><tr><td>Les points</td><td>Je ne m'arrête pas</td><td>Je m'arrête parfois</td><td>Je respire aux points</td></tr><tr><td>Ma voix</td><td>Je lis comme un robot</td><td>Je mets un peu le ton</td><td>Je fais vivre l'histoire</td></tr></table>`,
 demo:"lettres",
 plusValue:"L'évaluation devient formative et partagée : l'élève sait ce qu'il vise et comment progresser. Les textes gradués permettent de différencier sans stigmatiser.",
 limites:["Vérifier le caractère décodable des textes par rapport à la progression de la classe.","Les outils de mesure automatique de la lecture (reconnaissance vocale) traitent des données vocales d'enfants : à proscrire hors solutions institutionnelles validées.","Le jugement de l'enseignant reste déterminant : une grille ne remplace pas l'écoute."],
 adapt:["Cycle 1 : affichage des « super-pouvoirs de l'écouteur ».","Cycle 3 : lecture à voix haute préparée d'un poème, coévaluation filmée.","Lycée : grille d'autoévaluation de l'oral du bac de français ou du grand oral."],
 loin:"Les élèves créent eux-mêmes un pictogramme pour chaque critère : la grille devient la leur."
},
{
 id:"evaluer-raisonnement", theme:"evaluation", niveau:"secondaire", cycle:"Première · enseignement scientifique et HG", disc:"Histoire-géographie", icon:"monde",
 titre:"Repenser une évaluation pour évaluer le raisonnement plutôt que le produit",
 probleme:"Un devoir maison d'analyse de document peut être entièrement produit par une IA. Les copies se ressemblent, l'enseignant ne sait plus ce qu'il évalue.",
 objectifs:{peda:"Diversifier les modalités d'évaluation, valoriser le processus, prévenir la fraude sans suspicion généralisée.", didac:"Évaluer la capacité à contextualiser un document, à le critiquer et à construire une argumentation."},
 habituel:"Devoir maison rédigé, noté sur 20, rendu en une fois.",
 proposition:"L'enseignant utilise l'IA pour transformer le devoir en évaluation en trois temps : préparation libre (IA autorisée et déclarée), carnet de traces, puis oral court de 5 minutes en classe où l'élève défend un choix. Une grille critériée évalue la démarche.",
 prompt:"Je veux transformer ce devoir maison d'histoire (analyse d'une affiche de propagande de 1917) pour que l'évaluation porte sur le raisonnement de l'élève, dans un contexte où l'IA est accessible.\n1. Propose 3 formats d'évaluation qui rendent visible la démarche (traces, versions, oral, comparaison critique).\n2. Pour le format le plus faisable avec 30 élèves, rédige une grille critériée de 4 critères sur 4 niveaux.\n3. Rédige la consigne élève, y compris les règles d'usage de l'IA (ce qui est autorisé, comment le déclarer).\n4. Propose 5 questions d'oral de 5 minutes qui vérifient la compréhension réelle.\n\n--- LA CONSIGNE ACTUELLE DU DEVOIR ET UNE DESCRIPTION DE L'AFFICHE (à coller ci-dessous) ---\n[Collez ici la consigne actuelle du devoir et une description de l'affiche]\n--- FIN ---\nSi je n'ai rien collé, demande-le-moi avant de commencer.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Format 2 : « l'élève critique une analyse produite par une IA » — repérer 3 erreurs ou oublis et les corriger avec le cours…"},
  {q:"note", t:"L'enseignant choisit ce format : il génère lui-même une analyse imparfaite, en vérifiant qu'elle contient bien les erreurs qu'il souhaite faire repérer."}
 ],
 resultat:`<span class="tag">Consigne élève (extrait)</span><p>« Voici une analyse de l'affiche produite par une IA. Elle contient au moins 3 erreurs ou oublis. 1) Repère-les et corrige-les en citant le cours ou le document. 2) Ajoute un élément de contexte que l'IA n'a pas vu. 3) Si tu as utilisé une IA pour t'aider, indique laquelle et ce que tu lui as demandé. »</p>`,
 demo:null,
 plusValue:"L'évaluation devient une situation d'esprit critique : critiquer une production d'IA mobilise des connaissances solides. Elle est cohérente avec le cadre d'usage, qui demande de diversifier les modalités d'évaluation.",
 limites:["La notation et l'appréciation finale ne sont pas déléguées à l'IA (recommandation CNIL et cadre d'usage).","Les détecteurs de textes générés par IA ne sont pas fiables : ne pas fonder une sanction sur eux.","Prévoir une alternative pour les élèves sans accès à l'IA à la maison."],
 adapt:["Cycle 3 : « Le robot s'est trompé » : repérer les erreurs d'un résumé d'histoire préparé par l'enseignant.","Cycle 4 : EMI, vérifier une information générée en remontant aux sources.","Terminale : philosophie, évaluer une dissertation générée et en améliorer la problématique."],
 loin:"Créer avec la classe une charte d'usage de l'IA pour les devoirs, présentée aux familles."
},
{
 id:"allophone-ce2", theme:"suivi", niveau:"primaire", cycle:"Cycle 2 · CE2", disc:"Questionner le monde", icon:"langue",
 titre:"Accueillir un élève allophone arrivé en cours d'année sans le mettre à l'écart",
 probleme:"Un élève arrive en janvier en CE2, parlant ukrainien et un peu anglais. La classe travaille sur le cycle de l'eau. L'enseignante n'a pas de ressource adaptée immédiatement.",
 objectifs:{peda:"Inclure l'élève dans l'activité commune avec des supports adaptés, en s'appuyant sur ses compétences.", didac:"Accès au lexique scientifique de base (évaporation, condensation, pluie) par l'image, le geste et la langue première."},
 habituel:"Activité parallèle (fiches de vocabulaire génériques), l'élève est seul avec une tablette de traduction.",
 proposition:"L'enseignante demande à l'IA une version de la séance en « français facile » avec un imagier de 10 mots en français, ukrainien et anglais (vérifié par un parent ou un collègue), une version de la trace écrite avec phrases à trous et images, et un rôle pour l'élève dans le groupe (manipulateur, illustrateur).",
 prompt:"Je reçois en CE2 un élève qui parle ukrainien, quelques mots d'anglais, et qui sait lire dans l'alphabet cyrillique. La classe étudie le cycle de l'eau (questionner le monde).\n1. Crée un imagier de 10 mots-clés : mot français, article, traduction ukrainienne, traduction anglaise, description d'une image simple à dessiner.\n2. Réécris la trace écrite de la classe (ci-dessous) en français facile : phrases de 6 mots maximum, présent, sujet-verbe-complément.\n3. Propose 3 rôles possibles pour cet élève dans un groupe de 4 lors de l'expérience d'évaporation, qui valorisent ce qu'il sait faire.\n4. Indique ce qu'il faut faire vérifier par un locuteur natif.\nNe mentionne aucune information personnelle sur l'élève.\n\n--- LA TRACE ÉCRITE DE LA CLASSE (à coller ci-dessous) ---\n[Collez ici la trace écrite de la classe]\n--- FIN ---\nSi je n'ai rien collé, demande-le-moi avant de commencer.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus, avec la trace écrite de la classe)"},
  {q:"ia", t:"1. l'eau — вода — water… 2. « Le soleil chauffe l'eau. L'eau monte dans l'air… »"},
  {q:"note", t:"Une maman ukrainophone de l'école vérifie l'imagier : deux traductions sont corrigées. L'enseignante le signale à l'IA et garde la version corrigée."}
 ],
 resultat:`<span class="tag">Imagier trilingue (extrait vérifié)</span><table><tr><th>Français</th><th>Українська</th><th>English</th></tr><tr><td>l'eau</td><td>вода</td><td>water</td></tr><tr><td>le nuage</td><td>хмара</td><td>cloud</td></tr><tr><td>la pluie</td><td>дощ</td><td>rain</td></tr></table>`,
 demo:"memory",
 plusValue:"L'élève participe dès le premier jour à l'activité commune. L'enseignante gagne un temps précieux et peut se consacrer à l'accueil. La langue première est valorisée.",
 limites:["Les traductions automatiques contiennent des erreurs : faire vérifier par un locuteur.","Ne saisir ni le nom, ni le pays d'origine précis, ni le parcours de l'élève (données sensibles).","L'outil ne remplace pas l'accompagnement par les dispositifs d'accueil (UPE2A ou équivalents dans l'établissement)."],
 adapt:["Cycle 1 : imagier sonore enregistré par les familles.","Cycle 4 : glossaire disciplinaire bilingue construit par l'élève lui-même au fil des séances.","Lycée : texte d'étude en version simplifiée et version intégrale, avec notes de lecture."],
 loin:"Faire de l'élève l'expert : il enseigne à la classe les 10 mots en ukrainien. L'imagier devient trilingue pour toute la classe."
},
{
 id:"plan-travail-3e", theme:"suivi", niveau:"secondaire", cycle:"Cycle 4 · 3e", disc:"Mathématiques", icon:"graph",
 titre:"Des plans de travail personnalisés à partir de résultats anonymisés",
 probleme:"Après une évaluation diagnostique de début de 3e, l'enseignant a 28 profils de réussite différents sur 12 compétences. Construire un plan de travail adapté pour chacun prendrait des heures.",
 objectifs:{peda:"Personnaliser sans enfermer : des plans de travail évolutifs, choisis en partie par l'élève, avec des temps de tutorat entre pairs.", didac:"Cibler les prérequis manquants (fractions, proportionnalité, calcul littéral) avant le travail sur les fonctions."},
 habituel:"Une fiche de remédiation commune, ou trois groupes de niveau fixes.",
 proposition:"L'enseignant exporte un tableau anonymisé (codes E01 à E28, réussite par compétence), le donne à l'IA et lui demande de repérer des besoins communs, de proposer 5 groupes de besoin temporaires et un plan de travail par groupe avec une part de choix. Il crée ensuite avec l'IA un tableau de bord interactif local.",
 prompt:"Voici un tableau anonymisé de résultats d'une évaluation diagnostique de 3e (élèves codés E01 à E28 ; 12 compétences ; 0 = non acquis, 1 = en cours, 2 = acquis).\n1. Repère les 4 à 5 besoins les plus fréquents et les élèves concernés (par code).\n2. Propose des groupes de besoin temporaires (pour 3 semaines), en évitant de mettre toujours les mêmes élèves ensemble.\n3. Pour chaque groupe, rédige un plan de travail de 3 séances avec : une activité obligatoire, deux activités au choix, une autoévaluation.\n4. Identifie 4 élèves qui pourraient être tuteurs sur une compétence précise.\nNe fais aucune hypothèse sur les causes personnelles des difficultés.\n\n--- LE TABLEAU ANONYMISÉ (UNE LIGNE PAR ÉLÈVE CODÉ, UNE COLONNE PAR COMPÉTENCE) (à coller ci-dessous) ---\n[Collez ici le tableau anonymisé (une ligne par élève codé, une colonne par compétence)]\n--- FIN ---\nSi je n'ai rien collé, demande-le-moi avant de commencer.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus, avec le tableau)"},
  {q:"ia", t:"Besoin 1 : proportionnalité (11 élèves : E02, E05…). Besoin 2 : priorités opératoires…"},
  {q:"note", t:"L'enseignant vérifie le comptage sur 3 compétences : l'IA a mal compté un élève. Il demande à l'IA de produire le calcul sous forme de tableau pour contrôle, puis corrige."}
 ],
 resultat:`<span class="tag">Tableau de bord local (données fictives)</span><p>Le prototype « Tableau de bord des compétences » ci-dessous a été créé par dialogue avec une IA : il fonctionne dans le navigateur, sans envoyer aucune donnée.</p>`,
 demo:"dashboard",
 plusValue:"Le traitement des données libère du temps pour l'essentiel : les entretiens, le tutorat, l'ajustement. La personnalisation devient réaliste avec 28 élèves.",
 limites:["Données strictement anonymisées : codes sans table de correspondance dans l'outil d'IA.","Les erreurs de calcul d'une IA sont fréquentes sur les tableaux : vérifier ou faire produire un tableur.","Les groupes sont temporaires : un profil n'est pas une étiquette. Les décisions restent celles de l'enseignant."],
 adapt:["Cycle 2 : plan de travail en images pour la semaine.","Cycle 3 : contrat de lecture personnalisé.","Lycée : préparation personnalisée au bac à partir des évaluations communes."],
 loin:"Les élèves construisent leur propre plan de travail à partir de leur profil et le négocient avec l'enseignant : métacognition et autonomie."
},
{
 id:"album-plurilingue", theme:"ressources", niveau:"primaire", cycle:"Cycle 1 et cycle 2", disc:"Arts plastiques", icon:"art",
 titre:"Créer un album illustré et sonore avec la classe, dans quatre langues",
 probleme:"La classe a inventé une histoire collective. Les enfants voudraient en faire « un vrai livre » à offrir aux familles, mais le temps d'illustration et de mise en page manque.",
 objectifs:{peda:"Valoriser une production collective, associer les familles, travailler la chronologie et le langage d'évocation.", didac:"Structure du récit, relation texte-image, éveil à la diversité des langues."},
 habituel:"Dictée à l'adulte, dessins photocopiés, livret agrafé.",
 proposition:"Les enfants dessinent les personnages. L'enseignante photographie les dessins et demande à un outil de génération d'images de créer des décors « dans le style des dessins des enfants », en gardant les personnages des élèves. Les familles enregistrent le texte dans leurs langues ; un livret numérique sonore est assemblé.",
 prompt:"Voici le texte d'une histoire inventée par une classe de grande section (8 pages, ci-dessous). Pour chaque page :\n1. Propose une description de décor simple, sans personnage (les personnages seront dessinés par les enfants), dans un style « peinture au doigt et feutres d'enfant », couleurs vives.\n2. Simplifie la phrase pour qu'elle tienne en une ligne lisible par un adulte à voix haute.\n3. Propose un bruitage ou une petite musique que les enfants pourraient produire eux-mêmes avec des instruments de la classe.\nNe crée aucun personnage réaliste et aucun visage d'enfant.\n\n--- LE TEXTE DES 8 PAGES (à coller ci-dessous) ---\n[Collez ici le texte des 8 pages]\n--- FIN ---\nSi je n'ai rien collé, demande-le-moi avant de commencer.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Page 3 : une forêt de sapins violets sous une lune ronde, ciel étoilé à la craie… Bruitage : bâton de pluie et triangle."},
  {q:"note", t:"Les enfants votent pour les décors. Deux décors trop « parfaits » sont refusés par la classe : « Ça ne ressemble pas à nos dessins ! » Les enfants refont ces pages à la main."}
 ],
 resultat:`<span class="tag">Production finale</span><p>Un album de 8 pages : personnages dessinés par les enfants, décors générés puis choisis, texte en français, roumain, anglais et arabe enregistré par les familles, bruitages réalisés par la classe.</p>`,
 demo:"album",
 plusValue:"Une ressource multimodale riche, créée par et pour la classe, qui associe les familles. L'IA prend en charge une partie technique, pas la créativité des enfants.",
 limites:["Ne jamais téléverser de photo d'enfant ni de voix d'enfant dans un outil grand public.","Droits : les images générées n'ont pas toujours un statut clair ; préférer un usage interne à l'école.","Préserver la place du dessin et du geste : l'IA complète, elle ne remplace pas."],
 adapt:["Cycle 3 : roman-photo ou bande dessinée en langue vivante.","Cycle 4 : podcast fiction en plusieurs épisodes.","Lycée : exposition virtuelle commentée sur un mouvement artistique."],
 loin:"Organiser une « lecture partagée » avec une classe d'un autre établissement du réseau, en visioconférence : chaque classe lit l'album de l'autre."
},
{
 id:"cua-svt", theme:"ressources", niveau:"secondaire", cycle:"Cycle 4 · 4e", disc:"SVT", icon:"sciences",
 titre:"Une même ressource déclinée en cinq supports selon la conception universelle des apprentissages",
 probleme:"Un texte documentaire sur la tectonique des plaques est trop dense pour une partie de la classe (dyslexie, allophones, faible lecteur), et trop simple pour d'autres.",
 objectifs:{peda:"Appliquer la CUA : offrir plusieurs moyens de représentation, d'action et d'engagement à toute la classe, sans étiqueter.", didac:"Construire les notions de plaque, de dorsale et de subduction à partir de plusieurs registres (texte, schéma, modèle analogique, carte)."},
 habituel:"Un texte unique, questions de compréhension. Une version simplifiée photocopiée pour les élèves « en difficulté ».",
 proposition:"L'enseignante demande à l'IA de décliner le texte en 5 supports : texte en français facile, version enrichie avec défi, schéma à légender, script de podcast de 2 minutes, carte mentale. Tous les élèves choisissent librement leur entrée, puis échangent en groupes « experts ».",
 prompt:"Voici un texte documentaire de 4e sur la tectonique des plaques (ci-dessous). Applique les principes de la conception universelle des apprentissages.\nDécline-le en 5 supports, tous accessibles à toute la classe :\n1. Version « facile à lire et à comprendre » (phrases courtes, mots-clés en gras, une idée par paragraphe).\n2. Version « pour aller plus loin » avec une question ouverte de recherche.\n3. Description précise d'un schéma à légender (éléments, flèches, légendes).\n4. Script de podcast de 2 minutes, dialogue entre deux élèves.\n5. Carte mentale en texte structuré (niveaux).\nVérifie que les 5 supports contiennent les mêmes 4 notions essentielles et liste-les.\n\n--- LE TEXTE DOCUMENTAIRE (à coller ci-dessous) ---\n[Collez ici le texte documentaire]\n--- FIN ---\nSi je n'ai rien collé, demande-le-moi avant de commencer.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Notions communes : plaques lithosphériques, dorsale, subduction, séismes et volcans aux frontières…"},
  {q:"note", t:"Le script de podcast contient une erreur (« le manteau est liquide »). L'enseignante la repère et en fait une activité : quel support contient une erreur ?"}
 ],
 resultat:`<span class="tag">Matrice des supports</span><table><tr><th>Support</th><th>Représentation</th><th>Action</th></tr><tr><td>Texte facile</td><td>Écrit simplifié</td><td>Surligner les 4 notions</td></tr><tr><td>Podcast</td><td>Oral</td><td>Écouter, mettre en pause, noter</td></tr><tr><td>Schéma</td><td>Visuel</td><td>Légender, flécher</td></tr></table>`,
 demo:null,
 plusValue:"La différenciation devient universelle : on ne fabrique pas un support « pour les élèves en difficulté » mais un choix pour tous. Gain de temps considérable pour l'enseignante.",
 limites:["Une erreur scientifique peut se glisser dans un support : tout relire.","Le choix libre doit être accompagné : certains élèves choisissent toujours le même support.","Respecter les aménagements prévus par les PAP ou PPS, qui ne se résument pas à la simplification."],
 adapt:["Cycle 2 : même album en version lue, signée, mimée.","Cycle 3 : leçon d'histoire en frise, en BD et en texte.","Lycée : un cours de SES en vidéo courte, en infographie et en étude de cas."],
 loin:"Demander aux élèves de créer un sixième support (jeu, maquette, saynète) et d'expliquer pourquoi il aide à comprendre."
},
{
 id:"jeu-sons-cp", theme:"outils", niveau:"primaire", cycle:"Cycle 2 · CP", disc:"Lecture-écriture", icon:"code",
 titre:"Créer son propre jeu de sons et de lettres en décrivant ce qu'on veut",
 probleme:"Les applications de lecture disponibles ne suivent pas la progression de la classe, contiennent de la publicité ou demandent des comptes élèves.",
 objectifs:{peda:"Disposer d'un outil d'entraînement autonome, adapté à la progression de la classe, utilisable en atelier.", didac:"Correspondances graphèmes-phonèmes étudiées, discrimination auditive, combinatoire."},
 habituel:"Fiches photocopiées, applications génériques.",
 proposition:"L'enseignant décrit en langage naturel à une IA capable de créer des applications (artefacts, canvas) le jeu dont il a besoin : sons de la semaine, mots illustrés, retour sonore, aucune donnée enregistrée. Il teste, demande des corrections, puis enregistre le fichier HTML sur l'ordinateur de la classe.",
 prompt:"Crée une petite application web en un seul fichier HTML, sans connexion internet ni enregistrement de données, pour des élèves de CP.\nLe jeu : le son est affiché en gros (par exemple « oi ») et la synthèse vocale du navigateur le fait entendre dans un mot repère (« Écoute bien : moi. Trouve le mot où on entend le même son qu'à la fin de moi »). Ne fais jamais prononcer un son isolé : la synthèse vocale le lit lettre par lettre. L'élève clique sur le mot qui contient ce son parmi 3 mots illustrés par un grand dessin simple (émoji).\nSons de la semaine : ou, on, an, oi. Chaque mot doit contenir un seul des quatre sons, écrit avec la graphie affichée (pas « dent » pour « an », pas « poisson » qui contient « oi » et « on »).\nContraintes : très gros boutons, pas de texte de consigne (tout est oral), retour sonore « bravo » ou « essaie encore », compteur d'étoiles, couleurs vives mais pas d'animation clignotante. Je dois pouvoir modifier facilement la liste des mots en haut du code.\nAprès le code, liste les mots choisis pour chaque son afin que je vérifie qu'ils conviennent.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Voici l'application… (fichier HTML)"},
  {q:"note", t:"Test en classe : les élèves cliquent avant la fin du son. Un mot (« moto ») ne contient pas le son affiché à cause d'une erreur de liste."},
  {q:"prof", t:"Bloque les clics pendant que le son est prononcé. Remplace « moto » par « loup ». Ajoute un bouton pour réécouter."}
 ],
 resultat:`<span class="tag">Voir le prototype</span><p>Le jeu « Lettres et sons » de la page Prototypes a été conçu selon ce processus.</p>`,
 demo:"lettres",
 plusValue:"L'enseignant devient concepteur de ses outils : ils correspondent exactement à sa progression, sans publicité, sans compte et sans collecte de données.",
 limites:["Tester avant toute utilisation : un outil peut contenir une erreur de contenu.","La synthèse vocale varie selon les appareils : vérifier la prononciation.","Ces outils restent un complément aux manipulations et au travail avec l'adulte."],
 adapt:["Cycle 1 : jeu de reconnaissance des lettres de son prénom.","Cycle 3 : jeu de conjugaison au présent avec verbes du programme.","Cycle 4 et lycée : application de vocabulaire de langue vivante avec répétition espacée."],
 loin:"Partager ses outils avec les collègues du réseau AEFE dans un espace commun, avec une fiche « mode d'emploi et validation pédagogique »."
},
{
 id:"simulateur-ses", theme:"outils", niveau:"secondaire", cycle:"Première · SES", disc:"SES", icon:"graph",
 titre:"Construire un simulateur de marché pour faire manipuler un modèle économique",
 probleme:"Le modèle de l'offre et de la demande reste abstrait : les élèves apprennent des courbes sans comprendre ce qui se passe quand une taxe ou un choc intervient.",
 objectifs:{peda:"Faire manipuler, émettre des hypothèses, comparer prévision et résultat.", didac:"Comprendre l'équilibre de marché, les déplacements de courbes, le rôle des hypothèses et les limites d'un modèle."},
 habituel:"Graphiques au tableau, exercices de déplacement de courbes.",
 proposition:"L'enseignante décrit à une IA un simulateur interactif : curseurs pour le prix, la taxe, un choc de demande ; courbes qui se déplacent ; calcul de l'équilibre ; une zone « ce que le modèle ne dit pas ». Elle teste la justesse des calculs avant usage.",
 prompt:"Crée une application web autonome (un fichier HTML, sans données envoyées) : un simulateur de marché pour des élèves de première SES.\n- Demande linéaire et offre linéaire, paramètres modifiables par curseurs.\n- Curseurs : choc de demande, choc d'offre, taxe unitaire.\n- Afficher les courbes, le prix et la quantité d'équilibre, le surplus du consommateur et du producteur.\n- Ajouter une zone de texte « Hypothèses du modèle » et une « Ce que le modèle ne dit pas ».\n- Afficher les formules utilisées pour que je puisse vérifier les calculs.\nÉcris toutes les étiquettes en français.\nUn seul fichier HTML, sans bibliothèque externe, qui fonctionne hors connexion. Vérifie les calculs de surplus sur un exemple chiffré que tu me donnes.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Voici le simulateur…"},
  {q:"note", t:"Vérification à la main : avec la taxe, le prix payé par le consommateur est juste mais le prix reçu par le producteur est mal affiché. L'enseignante le signale."},
  {q:"prof", t:"Affiche séparément le prix payé par l'acheteur et le prix reçu par le vendeur quand il y a une taxe, et la recette fiscale."}
 ],
 resultat:`<span class="tag">Voir le prototype</span><p>Le simulateur « Marché » de la page Prototypes en est une version simplifiée et testée.</p>`,
 demo:"marche",
 plusValue:"Le modèle devient manipulable : l'élève prévoit, teste, constate, explique. La discussion sur les limites du modèle est intégrée à l'outil.",
 limites:["Vérifier chaque formule : une erreur de signe change toute l'interprétation.","Un modèle simplifié peut renforcer l'idée que l'économie est mécanique : expliciter les hypothèses.","Ne pas multiplier les outils au détriment de l'analyse."],
 adapt:["Cycle 3 : simulateur de « marché de la classe » avec des billes.","Cycle 4 : simulateur de budget d'un projet de classe.","Terminale : simulateur de politique climatique (taxe carbone, quotas)."],
 loin:"Les élèves rédigent eux-mêmes le cahier des charges d'un simulateur sur un autre thème et le font construire : ils apprennent ce qu'est un modèle en le spécifiant."
}
];
