/* Situations ajoutées en V2 (mêmes 12 rubriques). Données fictives. */
IA.SITUATIONS.push(
{
 id:"motricite-gs", theme:"pedagogie", niveau:"primaire", cycle:"Cycle 1 · grande section", disc:"EPS", icon:"sport",
 titre:"Un parcours de motricité qui raconte une histoire et s'adapte à chaque enfant",
 probleme:"En grande section, le parcours moteur hebdomadaire lasse vite. Certains enfants évitent l'équilibre ou les sauts, d'autres s'ennuient. L'enseignante cherche à donner du sens et à différencier sans multiplier le matériel.",
 objectifs:{peda:"Engager tous les enfants grâce au récit, proposer des variantes de difficulté sur chaque atelier, faire verbaliser les actions.", didac:"Développer les actions motrices fondamentales (ramper, sauter, se déplacer en équilibre, lancer) et le vocabulaire spatial (sur, sous, entre, au-dessus)."},
 habituel:"Le même parcours de six ateliers chaque semaine, avec une seule consigne pour tous.",
 proposition:"L'enseignante décrit son matériel à l'IA et lui demande une histoire en six épisodes (une expédition polaire) où chaque atelier devient une épreuve, avec trois variantes de difficulté et les mots de l'espace à faire dire. Elle fait aussi générer des affiches-pictogrammes pour chaque atelier.",
 prompt:"Je suis enseignante en grande section. Voici mon matériel de motricité : 2 bancs, 6 cerceaux, 1 tunnel, 4 plots, des sacs de graines, une poutre basse, un tapis.\n1. Invente une histoire d'expédition sur la banquise en 6 épisodes ; chaque épisode correspond à un atelier du parcours.\n2. Pour chaque atelier : l'action motrice visée, 3 variantes (plus facile, attendue, défi) sans matériel supplémentaire, et la phrase avec un mot de l'espace que l'enfant dira en passant (« je passe sous le tunnel »).\n3. Propose un rituel de fin de séance pour faire raconter l'expédition.\nRespecte les programmes de l'école maternelle et la sécurité.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Épisode 1 : traverser le pont de glace (banc) ; épisode 3 : la grotte des ours (tunnel)…"},
  {q:"note", t:"La variante « défi » de la poutre propose de marcher les yeux fermés : l'enseignante la juge dangereuse et demande une alternative."},
  {q:"prof", t:"Remplace les variantes qui suppriment la vue. Ajoute pour chaque atelier une aide possible par un camarade « guide »."}
 ],
 resultat:`<span class="tag">Fiche atelier générée puis corrigée</span><table><tr><th>Atelier</th><th>Plus facile</th><th>Attendu</th><th>Défi</th></tr><tr><td>Le pont de glace (banc)</td><td>Marcher en tenant la main du guide</td><td>Marcher seul</td><td>Marcher en portant un sac de graines sur la tête</td></tr><tr><td>Les trous dans la glace (cerceaux)</td><td>Sauter pieds joints dans 3 cerceaux</td><td>Dans 6 cerceaux</td><td>Alterner pied droit, pied gauche</td></tr></table>`,
 demo:"emotions",
 plusValue:"Un récit qui donne du sens, une différenciation systématique sans matériel en plus, un lexique spatial travaillé en situation. La séance est conçue en un quart d'heure.",
 limites:["Vérifier la sécurité de chaque variante : l'IA ne voit pas la salle ni les enfants.","Le récit ne doit pas prendre le pas sur le temps d'activité motrice.","Aucune information sur les enfants (difficultés motrices, santé) ne doit être saisie."],
 adapt:["Cycle 2 : les élèves inventent eux-mêmes l'épisode suivant.","Cycle 3 : parcours d'orientation raconté avec plan de la cour.","Cycle 4 : conception d'un parcours d'échauffement par les élèves, coévalué."],
 loin:"Les enfants dessinent leur épisode préféré ; l'enseignante en fait un album de classe de l'expédition, relu en langage."
},
{
 id:"anglais-cm1", theme:"ressources", niveau:"primaire", cycle:"Cycle 3 · CM1", disc:"Langues vivantes", icon:"langue",
 titre:"Des saynètes en anglais à la mesure de chaque groupe, avec une chanson de la classe",
 probleme:"En CM1, la classe d'anglais réunit des élèves bilingues anglophones et des débutants complets. Les dialogues du manuel sont trop faciles pour les uns, trop difficiles pour les autres.",
 objectifs:{peda:"Organiser des groupes de production orale où chacun parle, avec des supports adaptés à son niveau, sans séparer durablement les élèves.", didac:"Réinvestir les structures du niveau A1 (se présenter, demander, décrire) ; travailler la prononciation et l'intonation."},
 habituel:"Un dialogue unique du manuel, joué par quelques volontaires.",
 proposition:"L'enseignant fait écrire par l'IA une même saynète (au marché) en trois versions : A1 débutant avec images, A1 standard, A2 enrichie pour les bilingues qui jouent les rôles « exigeants ». Les élèves bilingues deviennent tuteurs de prononciation. L'IA propose aussi les paroles d'une chanson sur la structure travaillée, que la classe chante.",
 prompt:"I teach English to a French CM1 class (9-10 year olds) abroad: some pupils are English-speaking, others are complete beginners.\nWrite the same short role-play \"At the market\" in 3 versions:\n1. Pre-A1: 6 lines, very short sentences, each line can be illustrated.\n2. A1: 10 lines using \"How much is…? / Can I have…? / Here you are\".\n3. A2: 12 lines with one unexpected problem to solve, for confident speakers.\nAll 3 versions must be playable together in a mixed group of 4.\nThen write a 2-verse chant (with a clear rhythm) using \"Can I have…, please?\".",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Version 1 : « Hello! » « Hello! Apples, please. »… Chant : « Can I have an apple, please? Yes, you can! »"},
  {q:"note", t:"L'enseignant vérifie que les trois versions sont vraiment jouables ensemble : la version A2 introduit un personnage absent des autres. Il demande d'harmoniser."},
  {q:"prof", t:"Keep the same 4 characters in all versions. Add pronunciation tips for French speakers on 3 tricky words."}
 ],
 resultat:`<span class="tag">Extrait</span><p><b>Version A1</b> — Seller : « Good morning! Can I help you? » — Customer : « Can I have two apples, please? » — Seller : « Here you are. That's one pound. »<br><b>Conseil de prononciation :</b> « apple » : accent sur la première syllabe, [ˈæpəl].</p>`,
 demo:"memory",
 plusValue:"Trois niveaux sur une même scène : les élèves jouent ensemble, chacun à sa mesure. Les élèves bilingues sont valorisés comme experts.",
 limites:["Vérifier la langue produite (naturel, registre adapté aux enfants).","Ne pas enregistrer la voix des élèves dans un outil grand public.","La chanson générée reste un support : la pratique orale prime."],
 adapt:["Cycle 2 : comptine avec gestes et cartes-images.","Cycle 4 : jeu de rôle avec imprévu à résoudre, préparé sans IA puis comparé.","Lycée : simulation d'entretien en langue étrangère."],
 loin:"Les élèves écrivent un nouvel épisode de la saynète ; l'enseignant le fait relire par l'IA pour obtenir trois versions de difficulté, que la classe compare."
},
{
 id:"musique-c3", theme:"creativite", niveau:"primaire", cycle:"Cycle 3 · CM2", disc:"Éducation musicale", icon:"musique",
 titre:"Composer la chanson de la classe : les paroles des élèves, l'arrangement en option",
 probleme:"La classe veut une chanson pour la fête de fin d'année. L'enseignante n'est pas musicienne et craint que le projet se limite à reprendre une chanson connue.",
 objectifs:{peda:"Projet collectif, coopération, valorisation de chaque élève (paroles, rythme, illustration, interprétation).", didac:"Écrire des paroles en respectant une métrique et des rimes ; percevoir le tempo, le refrain, le couplet ; interpréter avec justesse."},
 habituel:"Apprentissage d'une chanson du répertoire, sans création.",
 proposition:"Les élèves écrivent seuls le refrain et les couplets en ateliers. L'enseignante utilise l'IA pour vérifier le nombre de syllabes, proposer deux ou trois mélodies simples notées en lettres (do, ré, mi) et des idées d'accompagnement aux percussions. Elle peut, hors classe, générer une version instrumentale pour aider la classe à chanter juste.",
 prompt:"Voici le refrain et 2 couplets écrits par des élèves de CM2 (ci-dessous).\n1. Compte les syllabes de chaque vers et signale les vers qui ne tiendront pas sur la même mélodie ; propose une solution qui garde leurs mots autant que possible.\n2. Propose 2 mélodies très simples pour le refrain, dans une tessiture d'enfant (do3 à ré4), notées en noms de notes avec la durée.\n3. Propose un accompagnement pour percussions corporelles et instruments de classe.\nNe réécris pas les paroles à la place des élèves.\n\n--- LE REFRAIN ET LES COUPLETS DES ÉLÈVES (à coller ci-dessous) ---\n[Collez ici le refrain et les couplets des élèves]\n--- FIN ---\nSi je n'ai rien collé, demande-le-moi avant de commencer.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus, avec les paroles)"},
  {q:"ia", t:"Le vers 3 a 11 syllabes contre 8 pour les autres : on peut supprimer « vraiment » et « tous »…"},
  {q:"note", t:"L'enseignante ne recopie pas la correction : elle montre le décompte aux élèves, qui trouvent eux-mêmes une autre formulation."}
 ],
 resultat:`<span class="tag">Grille de décompte projetée</span><table><tr><th>Vers</th><th>Syllabes</th></tr><tr><td>« On a grandi sous le même ciel »</td><td>9</td></tr><tr><td>« Chacun sa langue, chacun son nom »</td><td>8</td></tr></table>`,
 demo:"album",
 plusValue:"La créativité reste celle des élèves ; l'IA apporte une expertise musicale que l'enseignante n'a pas, au service de la qualité du projet.",
 limites:["Vérifier les droits et les conditions d'usage avant toute diffusion d'une musique générée.","Ne jamais téléverser la voix des élèves dans un outil grand public.","Garder le chant en direct, la pratique vocale et instrumentale au cœur du projet."],
 adapt:["Cycle 1 : comptine inventée sur un air connu.","Cycle 4 : chanson plurilingue (voir galerie « Le chœur des langues »).","Lycée : création sonore et réflexion sur l'auteur et la machine."],
 loin:"Organiser une écoute comparée : version chantée par la classe, version instrumentale générée. Laquelle émeut le plus ? Pourquoi ?"
},
{
 id:"dys-ce2", theme:"suivi", niveau:"primaire", cycle:"Cycle 2 · CE2", disc:"Lecture-écriture", icon:"livre",
 titre:"Adapter les documents pour un élève dyslexique sans le mettre à part",
 probleme:"Un élève de CE2 bénéficie d'un PAP pour dyslexie. Adapter chaque document (police, espacement, découpage, aide à la lecture) prend beaucoup de temps, et l'élève refuse parfois d'avoir « une fiche différente ».",
 objectifs:{peda:"Rendre les documents accessibles à tous (CUA), réserver les adaptations individuelles à ce qui est indispensable, préserver l'estime de soi.", didac:"Réduire la charge de décodage pour laisser l'attention à la compréhension ; garder les mêmes exigences de compréhension."},
 habituel:"Photocopie agrandie, consignes relues oralement par l'enseignant quand il a le temps.",
 proposition:"L'enseignant demande à l'IA une version de la fiche conforme aux recommandations de lisibilité, utilisable par toute la classe : une consigne par ligne, verbes d'action en gras, illustrations des mots-clés, aération. Il utilise le prototype « Lecteur adapté » (police, espacement, coloration syllabique, lecture à voix haute) pour les textes longs.",
 prompt:"Voici une fiche d'exercices de CE2 (ci-dessous). Réécris-la pour qu'elle soit plus accessible à TOUTE la classe, y compris un élève dyslexique, sans baisser le niveau d'exigence :\n- une consigne par ligne, avec le verbe d'action en début de phrase ;\n- phrases courtes, vocabulaire courant ;\n- numérotation claire, une seule tâche par exercice ;\n- indique où placer un pictogramme ou une image ;\n- signale les mots du texte support qui pourraient être expliqués avant la lecture.\nNe change pas les notions évaluées. Liste à la fin ce que tu as modifié et pourquoi.\n\n--- LA FICHE D'EXERCICES (à coller ci-dessous) ---\n[Collez ici la fiche d'exercices]\n--- FIN ---\nSi je n'ai rien collé, demande-le-moi avant de commencer.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus, avec la fiche)"},
  {q:"ia", t:"Exercice 2 : « Souligne le verbe. » puis « Entoure le sujet. » au lieu de « Souligne le verbe et entoure le sujet de chaque phrase en indiquant… »"},
  {q:"note", t:"L'enseignant vérifie avec le PAP : l'élève a besoin d'un temps majoré et de moins d'items, pas seulement de lisibilité. Il garde la version accessible pour tous et réduit le nombre d'items pour cet élève."}
 ],
 resultat:`<span class="tag">Avant / après</span><div class="ba"><div class="av"><b class="l">Avant</b>Lis le texte puis réponds aux questions en faisant des phrases complètes et en reprenant les mots de la question.</div><div class="ap"><b class="l">Après</b><b>Lis</b> le texte.<br><b>Réponds</b> aux questions.<br><b>Écris</b> une phrase complète.<br><b>Reprends</b> les mots de la question.</div></div>`,
 demo:"lecteur",
 plusValue:"La conception universelle profite à tous ; l'élève n'est pas stigmatisé. Les adaptations individuelles du PAP restent ciblées.",
 limites:["Les adaptations prévues par un PAP ou un PPS ne se réduisent pas à la mise en forme : en parler avec l'équipe et la famille.","Ne jamais saisir le diagnostic ou le nom de l'élève.","La coloration syllabique automatique peut contenir des erreurs : vérifier."],
 adapt:["Cycle 1 : consignes en pictogrammes pour toute la classe.","Cycle 4 : documents structurés, version audio des textes longs.","Lycée : synthèse de cours en carte mentale et version audio."],
 loin:"Faire choisir par la classe ses « règles d'or » d'un document lisible, et les afficher : les élèves deviennent attentifs à l'accessibilité."
},
{
 id:"familles-cp", theme:"suivi", niveau:"primaire", cycle:"Cycle 2 · CP", disc:"Vie de classe", icon:"coeur",
 titre:"Préparer la réunion de rentrée pour des familles qui parlent sept langues",
 probleme:"À la réunion de rentrée de CP, une partie des familles ne maîtrise pas le français. L'information essentielle (apprentissage de la lecture, devoirs, rythme) passe mal, et certaines familles n'osent pas venir.",
 objectifs:{peda:"Associer toutes les familles à la scolarité, rendre explicites les attentes de l'école, encourager le lien école-maison.", didac:"Expliquer simplement comment on apprend à lire au CP et ce que les parents peuvent faire, quelle que soit leur langue."},
 habituel:"Un diaporama dense en français et un mot photocopié.",
 proposition:"L'enseignante prépare avec l'IA un diaporama visuel de 8 diapositives en français facile, un livret de 2 pages traduit (vérifié par des parents relais) et une liste de 5 activités à faire à la maison dans n'importe quelle langue (raconter une histoire, jouer avec les sons…).",
 prompt:"Je prépare la réunion de rentrée d'une classe de CP dans une école française à l'étranger. Les familles parlent français, anglais, roumain, arabe, ukrainien, turc et grec ; beaucoup ne lisent pas le français.\n1. Propose le plan d'un diaporama de 8 diapositives très visuelles : une idée par diapositive, 10 mots maximum, une image suggérée.\n2. Rédige en français facile une page « Comment mon enfant apprend à lire au CP ».\n3. Propose 5 activités simples à faire à la maison dans la langue de la famille, qui aident l'apprentissage de la lecture.\n4. Indique ce qu'il faut absolument faire vérifier par un locuteur après traduction.\nN'utilise aucune donnée personnelle.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Activité 2 : « Racontez une histoire dans votre langue : votre enfant apprend la structure des récits. »"},
  {q:"note", t:"L'enseignante ajoute un point oublié par l'IA : le fonctionnement du cahier de liaison et l'adresse de contact. Elle fait traduire par des parents relais plutôt que publier la traduction automatique."}
 ],
 resultat:`<span class="tag">Extrait du livret en français facile</span><p>Au CP, votre enfant apprend les sons des lettres. Chaque jour, il lit des mots, puis des phrases. À la maison, vous pouvez :<br>• raconter des histoires dans votre langue ;<br>• jouer à trouver des mots qui commencent par le même son ;<br>• regarder un livre ensemble, même sans lire.</p>`,
 demo:null,
 plusValue:"Toutes les familles reçoivent une information claire et valorisante, et leur langue devient une ressource. Le lien école-famille se renforce dès la rentrée.",
 limites:["Une traduction automatique non vérifiée peut produire des contresens : faire relire.","Ne jamais traiter avec l'IA des informations nominatives sur les familles.","Rien ne remplace le contact humain : prévoir des interprètes ou des parents relais."],
 adapt:["Cycle 1 : livret d'accueil en images pour la petite section.","Cycle 4 : réunion d'information sur l'orientation en 3e.","Lycée : présentation de Parcoursup aux familles non francophones."],
 loin:"Créer avec les familles volontaires un « café des langues » où chacune présente une comptine ou un jeu de son pays."
},
{
 id:"temps-cm2", theme:"didactique", niveau:"primaire", cycle:"Cycle 3 · CM2", disc:"Histoire-géographie", icon:"monde",
 titre:"Construire la notion de temps historique : anticiper les confusions des élèves",
 probleme:"En CM2, les élèves confondent les périodes, placent des personnages côte à côte qui ont vécu à des siècles d'écart, et peinent avec les siècles en chiffres romains.",
 objectifs:{peda:"Faire manipuler, comparer, débattre de la place d'un événement sur une frise collective.", didac:"Construire les repères chronologiques (périodes, siècles, durée), passer d'une chronologie vécue à une chronologie historique, distinguer date, durée et période."},
 habituel:"Frise affichée, dates à apprendre, exercices de placement.",
 proposition:"L'enseignant interroge l'IA sur les obstacles connus dans l'apprentissage du temps historique, puis fait préparer une activité de frise humaine (les élèves deviennent des événements) et un jeu de cartes « avant/après » dont certaines cartes sont pièges (anachronismes).",
 prompt:"Je suis enseignant de CM2. Quels sont les principaux obstacles des élèves de 10 ans dans la construction du temps historique (périodes, siècles, durées, simultanéité) ?\nPour chaque obstacle :\n1. un exemple d'erreur typique d'élève ;\n2. une activité courte qui le fait travailler (frise humaine, cartes, comparaison de durées avec des objets) ;\n3. ce que je dois observer pour savoir si l'obstacle est levé.\nPropose aussi 12 cartes « événements » de la préhistoire à la Révolution française, dont 3 contiennent un anachronisme volontaire à repérer.\nVérifie chaque date des cartes « événements » et indique clairement lesquelles contiennent l'anachronisme.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Obstacle 1 : confondre la date et le siècle (« 1515 est au XVe siècle »)…"},
  {q:"note", t:"Une carte « anachronisme » proposée par l'IA (« Vercingétorix lit un journal ») est très bonne ; une autre comporte une date fausse non voulue. L'enseignant vérifie toutes les dates dans le manuel."}
 ],
 resultat:`<span class="tag">Trois obstacles et leurs activités</span><table><tr><th>Obstacle</th><th>Activité</th></tr><tr><td>Date et siècle confondus</td><td>« Le siècle, c'est la centaine plus un » : manipulation avec une bande de 2 000 cases</td></tr><tr><td>Durées non perçues</td><td>Frise à l'échelle dans le couloir : 1 m = 100 ans</td></tr><tr><td>Simultanéité impossible</td><td>Frise humaine : qui pourrait se rencontrer ?</td></tr></table>`,
 demo:"frise",
 plusValue:"L'enseignant part des obstacles et non des contenus. L'IA accélère la préparation des supports ; la vérification historique reste de sa responsabilité.",
 limites:["Vérifier toutes les dates et attributions.","Attention aux simplifications et aux récits nationaux : diversifier les points de vue.","Les images générées de scènes historiques sont souvent fausses : les utiliser comme objet de critique."],
 adapt:["Cycle 2 : frise de la journée et de la vie de l'élève.","Cycle 4 : périodisation et changements d'échelle temporelle.","Lycée : le temps long de Braudel, frise multiscalaire."],
 loin:"Les élèves créent une frise de « l'histoire des langues de la classe » : quand et où sont nées les langues parlées par leurs familles ?"
},
{
 id:"ia-debranchee-cm1", theme:"ethique", niveau:"primaire", cycle:"Cycle 3 · CM1", disc:"Sciences", icon:"bouclier",
 titre:"Comprendre ce qu'est une IA… sans aucun écran",
 probleme:"Les élèves de CM1 parlent de « l'IA qui sait tout » vue à la maison. L'enseignant veut développer une première culture de l'IA, sans faire utiliser d'IA générative aux élèves.",
 objectifs:{peda:"Activité débranchée, coopérative, où les élèves jouent eux-mêmes le rôle de la machine.", didac:"Comprendre qu'une IA apprend à partir d'exemples, qu'elle « devine » à partir de régularités, qu'elle peut se tromper et reproduire les biais de ses exemples."},
 habituel:"Pas d'enseignement spécifique, ou une vidéo de présentation.",
 proposition:"L'enseignant prépare avec l'IA une séquence débranchée : (1) un jeu où les élèves trient des cartes d'animaux et « entraînent » une règle ; (2) un jeu où un groupe devine le mot suivant d'une phrase à partir de phrases déjà lues ; (3) un exemple où des données mal choisies conduisent à une erreur (biais).",
 prompt:"Prépare pour des CM1 une séquence de 3 séances de 45 minutes, sans aucun écran, pour comprendre :\n1. qu'une IA apprend à partir d'exemples (tri de cartes, règle trouvée par les élèves) ;\n2. qu'une IA de langage prédit le mot suivant (jeu de devinettes de phrases) ;\n3. qu'une IA peut se tromper si ses exemples sont mal choisis (biais).\nPour chaque séance : matériel à fabriquer, déroulé, questions à poser, trace écrite d'une phrase.\nConforme au cadre d'usage : les élèves n'utilisent aucune IA générative.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Séance 3 : « Le robot qui ne connaît que les chats noirs » — on l'entraîne avec 10 photos de chats noirs, puis on lui montre un chat roux…"},
  {q:"note", t:"L'enseignant adapte : il utilise des dessins faits par les élèves plutôt que des photos, et relie la séance à l'EMC (stéréotypes)."}
 ],
 resultat:`<span class="tag">Trace écrite construite avec la classe</span><p>« Une intelligence artificielle apprend avec beaucoup d'exemples. Elle devine la réponse la plus probable. Si les exemples sont mal choisis, elle se trompe. Elle ne sait pas si ce qu'elle dit est vrai. »</p>`,
 demo:null,
 plusValue:"Une culture de l'IA accessible dès le cycle 3, conforme au cadre d'usage, qui prépare l'esprit critique des futurs collégiens.",
 limites:["Simplifier sans dire de choses fausses : faire relire la trace par un collègue de sciences ou de technologie.","Éviter l'anthropomorphisme (« l'IA pense, l'IA veut ») dans les formulations.","Pas de recueil des pratiques familiales des élèves."],
 adapt:["Cycle 2 : trier des objets selon une règle secrète.","Cycle 4 : entraîner un petit classifieur et étudier ses biais.","Lycée : SNT, apprentissage automatique et enjeux sociaux."],
 loin:"Les élèves écrivent une « notice » de l'IA pour leurs parents : ce qu'elle sait faire, ce qu'elle ne sait pas faire."
},
{
 id:"eps-4e", theme:"evaluation", niveau:"secondaire", cycle:"Cycle 4 · 4e", disc:"EPS", icon:"sport",
 titre:"Coévaluation en EPS : une grille d'observation construite pour les élèves observateurs",
 probleme:"En demi-fond, les élèves observateurs ne savent pas quoi regarder ; leurs retours se limitent à « c'est bien ». L'enseignant veut que la coévaluation serve vraiment l'apprentissage.",
 objectifs:{peda:"Rendre les élèves acteurs de l'évaluation, développer l'entraide et la responsabilité (rôles sociaux en EPS).", didac:"Identifier les indicateurs observables de la gestion de l'allure (régularité des temps de passage, ressenti, fréquence cardiaque) et les relier au projet de course."},
 habituel:"L'enseignant chronomètre et note ; les élèves attendent leur tour.",
 proposition:"L'enseignant demande à l'IA une grille d'observation pour élèves observateurs, avec 4 indicateurs observables, des mots simples et une phrase de conseil par niveau. Il crée aussi avec l'IA un petit outil local qui calcule l'écart à l'allure visée à partir des temps de passage saisis par l'observateur.",
 prompt:"Je suis professeur d'EPS en 4e, activité demi-fond (3 × 500 m à allure régulière).\n1. Crée une grille d'observation utilisable par un élève observateur : 4 indicateurs observables, 3 niveaux chacun, formulés simplement.\n2. Pour chaque niveau, une phrase de conseil que l'observateur peut dire à son camarade.\n3. Propose une façon de répartir les rôles (coureur, chronométreur, observateur, secrétaire) pour que chacun observe et soit observé.\n4. Ajoute 2 questions d'autoévaluation pour le coureur.\nPas d'analyse vidéo automatique.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Indicateur 1 : régularité des temps au 100 m (écart de moins de 3 s = régulier)…"},
  {q:"note", t:"L'enseignant ajuste les seuils à son groupe et retire un indicateur de posture trop difficile à observer en course."}
 ],
 resultat:`<span class="tag">Grille élève (extrait)</span><table><tr><th>Indicateur</th><th>À travailler</th><th>En progrès</th><th>Réussi</th></tr><tr><td>Mon allure</td><td>Écart &gt; 6 s</td><td>3 à 6 s</td><td>&lt; 3 s</td></tr><tr><td>Mon départ</td><td>Trop rapide</td><td>Un peu rapide</td><td>Comme prévu</td></tr></table>`,
 demo:"grille",
 plusValue:"La coévaluation devient précise et formatrice. Les élèves comprennent les critères et les utilisent pour progresser.",
 limites:["Pas de captation ni d'analyse automatique d'images d'élèves.","Les données de santé (fréquence cardiaque) restent sur la feuille de l'élève.","Ajuster les seuils au groupe : l'IA ne connaît pas vos élèves."],
 adapt:["Cycle 2 : observer un camarade qui lance (un seul critère illustré).","Cycle 3 : grille avec pictogrammes en course d'orientation.","Lycée : projet d'entraînement personnalisé en musculation."],
 loin:"Les élèves conçoivent eux-mêmes un indicateur supplémentaire et le testent sur une séance."
},
{
 id:"espagnol-2de", theme:"pedagogie", niveau:"secondaire", cycle:"Seconde", disc:"Langues vivantes", icon:"langue",
 titre:"Un interlocuteur artificiel pour oser parler espagnol, en classe et sous conduite de l'enseignante",
 probleme:"En seconde, beaucoup d'élèves n'osent pas parler espagnol devant la classe. L'expression orale en interaction reste le point faible.",
 objectifs:{peda:"Multiplier le temps de parole de chaque élève dans un cadre sécurisant, en classe, avec un usage explicite et encadré de l'IA.", didac:"Interaction orale niveau A2-B1 : demander, reformuler, réagir, gérer un malentendu."},
 habituel:"Prise de parole de quelques élèves volontaires ; jeux de rôle entre élèves sans retour sur la langue.",
 proposition:"L'enseignante prépare un scénario (« perdu à Séville ») et les consignes données à l'IA : parler lentement, au niveau B1, ne pas corriger chaque erreur mais reformuler. En classe, sur le poste de l'enseignante ou les comptes établissement validés, les binômes dialoguent à tour de rôle ; la classe note les stratégies utilisées. Le travail se termine par une interaction entre élèves, sans IA.",
 prompt:"Eres un vecino de Sevilla, amable y paciente. Hablas con estudiantes franceses de 15 años de nivel A2-B1.\nSituación: el estudiante está perdido y busca la estación de autobuses.\nReglas:\n- Frases cortas, vocabulario sencillo, habla despacio.\n- Haz una pregunta cada vez y espera la respuesta.\n- Si el estudiante comete un error, repite su frase correctamente sin explicar.\n- Después de 6 intercambios, termina la conversación de forma natural.\n- No pidas ningún dato personal.\n- Empieza tú la conversación: saluda al estudiante y pregúntale si necesita ayuda.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus, testé par l'enseignante avant la séance)"},
  {q:"ia", t:"« ¡Hola! ¿Necesitas ayuda? Pareces un poco perdido. »"},
  {q:"note", t:"Au test, l'IA parle trop vite et utilise le subjonctif. L'enseignante ajoute une règle : « usa solo presente e imperativo »."}
 ],
 resultat:`<span class="tag">Fiche d'observation de la classe</span><table><tr><th>Stratégie</th><th>Exemple entendu</th></tr><tr><td>Demander de répéter</td><td>« ¿Puede repetir, por favor? »</td></tr><tr><td>Reformuler</td><td>« ¿Entonces, a la derecha? »</td></tr></table>`,
 demo:null,
 plusValue:"Chaque élève parle davantage dans un cadre rassurant ; la classe analyse les stratégies d'interaction. L'usage est explicite, encadré et limité dans le temps.",
 limites:["Seulement à partir de la 4e, en classe, avec un outil validé par l'établissement (cadre d'usage).","La voix est une donnée personnelle : privilégier l'écrit ou le poste de l'enseignante.","L'interaction humaine reste l'objectif final."],
 adapt:["Cycle 3 : l'enseignant joue lui-même le personnage préparé avec l'IA.","Cycle 4 : dialogue écrit projeté, la classe propose les réponses.","Cycle terminal : préparation de l'oral du bac, débat avec un interlocuteur contradicteur."],
 loin:"Les élèves écrivent eux-mêmes le « prompt du personnage » pour un autre scénario : ils apprennent ce qu'est une consigne précise."
},
{
 id:"emi-4e", theme:"ethique", niveau:"secondaire", cycle:"Cycle 4 · 4e", disc:"EMI", icon:"bouclier",
 titre:"Vrai, faux ou généré ? Enquêter sur une image virale",
 probleme:"Une image spectaculaire (un monument sous la neige en plein été) circule parmi les élèves. Beaucoup la croient vraie ; d'autres affirment que « tout est faux maintenant ».",
 objectifs:{peda:"Démarche d'enquête en groupes, débat, production d'une affiche de réflexes.", didac:"Évaluer une information : source, date, contexte, indices visuels, recoupement ; comprendre ce qu'est une image générée."},
 habituel:"Cours sur les fausses informations à partir d'exemples anciens.",
 proposition:"Le professeur documentaliste génère lui-même trois images (une réelle, une retouchée, une générée) d'un monument de la ville et prépare avec l'IA une grille d'enquête. Les groupes enquêtent avec la recherche d'image inversée et les métadonnées, puis comparent leurs conclusions.",
 prompt:"Prépare une séance d'EMI de 55 minutes pour des 4e : « Vrai, faux ou généré ? ».\n1. Une grille d'enquête en 5 étapes (source, date, contexte, indices visuels, recoupement), avec pour chaque étape une question et un outil.\n2. Une liste d'indices visuels fréquents dans les images générées, en précisant qu'ils sont de moins en moins fiables.\n3. Un débat final : « Peut-on encore croire une image ? », avec 4 arguments pour chaque position.\n4. Une trace écrite de 5 réflexes.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Indices : mains, textes illisibles, reflets incohérents…"},
  {q:"note", t:"Le documentaliste insiste : les indices visuels deviennent peu fiables avec les modèles récents ; la vérification de la source prime. Il fait reformuler la trace écrite dans ce sens."}
 ],
 resultat:`<span class="tag">Les 5 réflexes (affiche des élèves)</span><ol><li>D'où vient l'image ?</li><li>Quand a-t-elle été publiée pour la première fois ?</li><li>Qui la diffuse et pourquoi ?</li><li>D'autres sources fiables la montrent-elles ?</li><li>Les indices visuels ne suffisent plus : je vérifie la source.</li></ol>`,
 demo:null,
 plusValue:"L'esprit critique se travaille sur un cas concret et actuel. L'IA est à la fois outil de préparation et objet d'étude.",
 limites:["Ne pas utiliser d'images de personnes réelles ou d'élèves.","Éviter de nourrir la défiance généralisée : montrer aussi comment on établit qu'une information est fiable.","Les outils de détection automatique ne sont pas fiables : ne pas les présenter comme une solution."],
 adapt:["Cycle 3 : « Le robot qui se trompe », réponses fausses préparées par l'enseignant.","Seconde : SNT, réseaux sociaux et viralité.","Cycle terminal : désinformation et démocratie, étude de cas."],
 loin:"Les élèves créent eux-mêmes, sous supervision, une image générée « piège » pour une autre classe, avec la fiche d'enquête qui permet de la démasquer."
},
{
 id:"nsi-tle", theme:"outils", niveau:"secondaire", cycle:"Terminale · NSI", disc:"NSI", icon:"code",
 titre:"L'IA comme binôme de programmation qui questionne au lieu de coder",
 probleme:"En NSI, certains élèves font écrire tout leur projet par une IA. Ils rendent du code qui fonctionne mais qu'ils ne savent pas expliquer.",
 objectifs:{peda:"Encadrer l'usage, rendre la démarche visible (journal de bord, versions), valoriser l'explication orale.", didac:"Décomposer un problème, concevoir des tests, comprendre la récursivité et la complexité, déboguer méthodiquement."},
 habituel:"Projet en autonomie, rendu final, note sur le code.",
 proposition:"L'enseignant fournit aux élèves un « prompt de tuteur » à utiliser en classe : l'IA ne donne pas de code complet, elle pose des questions, propose des tests et explique les messages d'erreur. Les élèves tiennent un journal d'usage. L'évaluation inclut un oral où l'élève modifie son code en direct.",
 prompt:"Tu es un tuteur de programmation Python pour un élève de terminale NSI.\nRègles strictes :\n- Ne donne jamais plus de 3 lignes de code à la fois.\n- Commence toujours par une question qui aide l'élève à réfléchir.\n- Si l'élève a une erreur, explique le message d'erreur et demande-lui où il pense qu'elle se trouve.\n- Propose des cas de test (y compris des cas limites) plutôt que des corrections.\n- À la fin de chaque échange, demande à l'élève de résumer ce qu'il a compris.\nSujet : fonction récursive qui calcule la hauteur d'un arbre binaire.\nCommence par demander à l'élève ce qu'il a déjà écrit et ce qui le bloque.",
 dialogue:[
  {q:"prof", t:"Élève : « Ma fonction renvoie toujours 1. »"},
  {q:"ia", t:"« Que renvoie ta fonction pour un arbre vide ? Et pour une feuille ? Écris ces deux tests d'abord. »"},
  {q:"note", t:"L'enseignant consulte les journaux d'usage : il repère que plusieurs élèves bloquent sur le cas de base, et fait une mise au point collective."}
 ],
 resultat:`<span class="tag">Extrait d'un journal d'usage d'élève</span><table><tr><th>Demande</th><th>Ce que j'ai gardé</th><th>Ce que j'ai compris</th></tr><tr><td>« Pourquoi RecursionError ? »</td><td>Ajouter le cas arbre vide</td><td>Sans cas de base, la récursion ne s'arrête jamais</td></tr></table>`,
 demo:"logique",
 plusValue:"L'IA devient un tuteur disponible qui préserve l'effort de l'élève. L'enseignant gagne une visibilité sur les obstacles grâce aux journaux.",
 limites:["Les consignes du « tuteur » peuvent être contournées : l'oral final reste indispensable.","Utiliser des comptes ou outils validés par l'établissement.","Une IA peut se tromper en programmation aussi : toujours tester."],
 adapt:["Cycle 3 : programmation débranchée et robot (voir prototype).","Cycle 4 : Scratch, l'IA pose des questions sur le programme.","Seconde SNT : premiers programmes Python commentés."],
 loin:"Les élèves écrivent eux-mêmes les règles d'un « tuteur idéal » et comparent leurs versions : ce travail fait réfléchir à la manière dont on apprend."
},
{
 id:"philo-tle", theme:"didactique", niveau:"secondaire", cycle:"Terminale", disc:"Philosophie", icon:"philo",
 titre:"Apprendre à problématiser : l'IA comme contradicteur, pas comme rédacteur",
 probleme:"En terminale, l'introduction de dissertation est l'exercice le plus difficile. Les élèves récitent des définitions sans construire de problème ; certains font rédiger leur dissertation par une IA.",
 objectifs:{peda:"Atelier d'écriture par versions successives, échanges entre pairs, usage encadré en classe.", didac:"Passer d'une question à un problème : repérer les présupposés, construire une tension entre deux thèses, définir les termes en fonction du problème."},
 habituel:"Méthode de l'introduction expliquée, introductions corrigées à la maison.",
 proposition:"Chaque élève rédige seul une première problématique. En classe, il la soumet à une IA configurée pour objecter (jamais rédiger). Il améliore sa problématique en deux versions, conserve les trois versions et explique ce qui a changé. L'enseignant évalue la progression.",
 prompt:"Tu es un professeur de philosophie exigeant et bienveillant. Un élève de terminale va te proposer sa problématique pour le sujet : « Le travail nous rend-il libres ? ».\nRègles :\n- Ne rédige jamais de problématique, d'introduction ou de plan à sa place.\n- Formule 2 objections qui montrent une faiblesse de sa problématique (présupposé non interrogé, absence de tension, définition trop vague).\n- Pose une question qui l'aide à aller plus loin.\n- Si l'élève te demande de rédiger, refuse et rappelle-lui l'objectif de l'exercice.\nCommence par demander à l'élève de te donner sa problématique.",
 dialogue:[
  {q:"prof", t:"Élève : « Le travail est-il une contrainte ou une liberté ? »"},
  {q:"ia", t:"« Ta question oppose deux termes, mais pourquoi le travail ne pourrait-il pas être les deux à la fois ? Qu'entends-tu par liberté : absence de contrainte, ou capacité à se réaliser ? »"},
  {q:"note", t:"L'enseignant compare les versions successives de plusieurs élèves : la progression porte surtout sur la définition des termes. Il construit la séance suivante sur ce point."}
 ],
 resultat:`<span class="tag">Trois versions d'un élève</span><ol><li>« Le travail est-il une contrainte ou une liberté ? »</li><li>« Si le travail nous contraint, peut-il aussi être ce par quoi nous nous réalisons ? »</li><li>« Le travail, parce qu'il nous impose une nécessité, n'est-il pas la condition même d'une liberté qui ne soit pas simple absence de contrainte ? »</li></ol>`,
 demo:null,
 plusValue:"L'IA est cantonnée à un rôle qui stimule la pensée. L'évaluation porte sur la progression, ce qui rend la délégation inutile.",
 limites:["Usage en classe, à partir de la 4e et ici en terminale, avec un outil validé.","Les objections de l'IA peuvent être faibles ou fausses : l'élève doit pouvoir les contester.","La dissertation finale reste rédigée sans IA, en temps limité."],
 adapt:["Cycle 3 : discussion à visée philosophique préparée par l'enseignant.","Cycle 4 : formuler une question de débat en EMC.","Seconde : formuler une problématique en histoire."],
 loin:"Inverser : l'élève joue le contradicteur d'une problématique proposée par l'IA et doit en trouver les faiblesses."
},
{
 id:"orientation-3e", theme:"suivi", niveau:"secondaire", cycle:"Cycle 4 · 3e", disc:"Orientation", icon:"idee",
 titre:"Préparer les entretiens d'orientation de 3e sans projeter de profil sur les élèves",
 probleme:"Le professeur principal de 3e doit mener 26 entretiens d'orientation. Certains élèves n'ont aucune idée ; d'autres reproduisent les choix de leurs amis ou les attentes familiales.",
 objectifs:{peda:"Accompagner chaque élève dans une démarche réflexive, préparer des entretiens structurés, associer les familles.", didac:"Développer la connaissance de soi, la connaissance des formations et la capacité à argumenter un choix (parcours Avenir)."},
 habituel:"Questionnaire papier générique, entretien de 10 minutes.",
 proposition:"Le professeur prépare avec l'IA un questionnaire réflexif ouvert (sans test de personnalité), une trame d'entretien, et une banque de questions de relance. Les élèves, en classe, utilisent ensuite le portfolio de compétences ; la recherche sur les formations se fait sur les sites de l'ONISEP.",
 prompt:"Je suis professeur principal de 3e dans un lycée français à l'étranger. Prépare :\n1. un questionnaire réflexif de 10 questions ouvertes pour aider un élève à parler de ses intérêts, de ses réussites, de ce qu'il aime apprendre, sans le classer dans un profil ;\n2. une trame d'entretien de 15 minutes en 4 temps ;\n3. 12 questions de relance pour un élève qui dit « je ne sais pas » ;\n4. une liste de ce que l'élève doit vérifier sur l'ONISEP pour chaque voie (générale, technologique, professionnelle).\nN'oriente vers aucune voie particulière et évite les stéréotypes de genre.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Question 4 : « Raconte un moment où tu as été fier de quelque chose que tu as fait, à l'école ou ailleurs. »"},
  {q:"note", t:"Le professeur retire deux questions trop intrusives sur la famille et adapte la trame aux spécificités de l'établissement (sections internationales, poursuites d'études en France ou dans le pays)."}
 ],
 resultat:`<span class="tag">Trame d'entretien</span><table><tr><th>Temps</th><th>Objectif</th></tr><tr><td>1 · 3 min</td><td>Ce que tu aimes apprendre, tes réussites</td></tr><tr><td>2 · 4 min</td><td>Ce que tu as découvert (stage, ONISEP, forum)</td></tr><tr><td>3 · 5 min</td><td>Tes pistes et ce qu'il faut vérifier</td></tr><tr><td>4 · 3 min</td><td>Prochaines étapes et rendez-vous avec la famille</td></tr></table>`,
 demo:"dashboard",
 plusValue:"Des entretiens mieux préparés et plus personnalisés ; une démarche qui part de l'élève. L'IA aide à structurer, jamais à décider.",
 limites:["Aucune donnée personnelle ni résultat nominatif dans l'outil d'IA.","Aucune recommandation d'orientation automatisée : la décision relève de l'élève, de sa famille et du conseil de classe.","Vérifier les informations sur les formations à la source (ONISEP, établissements)."],
 adapt:["Cycle 3 : découverte des métiers par le jeu.","Seconde : choix des spécialités.","Cycle terminal : vœux Parcoursup et lettres de motivation (rédigées par l'élève)."],
 loin:"Organiser un « forum des métiers inattendus » préparé par les élèves, avec des professionnels anciens élèves du réseau AEFE."
},
{
 id:"projet-1re", theme:"creativite", niveau:"secondaire", cycle:"Première · interdisciplinaire", disc:"Interdisciplinaire", icon:"idee",
 titre:"Un projet interdisciplinaire piloté par les élèves : « Notre ville en 2050 »",
 probleme:"L'équipe de première (histoire-géographie, SES, physique-chimie, anglais) veut un projet commun ; la coordination entre disciplines et le suivi de 8 groupes semblent ingérables.",
 objectifs:{peda:"Démarche de projet, coopération, autonomie, présentation publique ; coordination d'équipe pédagogique.", didac:"Croiser les approches disciplinaires (prospective géographique, transition énergétique, économie, argumentation en anglais)."},
 habituel:"Un exposé par discipline, sans lien entre eux.",
 proposition:"L'équipe utilise l'IA pour construire le cadre : compétences communes, calendrier, livrables, grille d'évaluation partagée. Les élèves utilisent en classe un outil de gestion de projet (prototype Kanban) et, de manière déclarée, l'IA pour explorer des scénarios ; chaque groupe défend son scénario devant un jury.",
 prompt:"Nous sommes 4 enseignants de première (HG, SES, physique-chimie, anglais) et voulons conduire un projet interdisciplinaire de 6 semaines : « Notre ville en 2050 ».\n1. Propose 3 problématiques possibles, chacune mobilisant les 4 disciplines.\n2. Pour la problématique la plus riche : compétences visées par discipline, 4 jalons, livrables, rôles dans les groupes.\n3. Une grille d'évaluation commune (processus et produit, 5 critères).\n4. Les règles d'usage de l'IA par les élèves dans le projet (autorisé, interdit, à déclarer).\nAdapte au fonctionnement d'un lycée français à l'étranger.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Problématique 2 : « Comment rendre notre ville neutre en carbone en 2050 sans exclure personne ? »"},
  {q:"note", t:"Les enseignants trouvent les jalons trop ambitieux pour 6 semaines : ils demandent une version réduite et la grille est discutée en conseil pédagogique."}
 ],
 resultat:`<span class="tag">Jalons retenus</span><table><tr><th>Semaine</th><th>Jalon</th></tr><tr><td>1</td><td>Diagnostic de la ville (données, cartes)</td></tr><tr><td>3</td><td>Deux scénarios comparés</td></tr><tr><td>5</td><td>Maquette ou infographie</td></tr><tr><td>6</td><td>Soutenance bilingue devant un jury</td></tr></table>`,
 demo:"kanban",
 plusValue:"La coordination devient possible ; les élèves conduisent un vrai projet, avec un usage de l'IA explicite et évalué.",
 limites:["Vérifier les données utilisées (sources, dates).","Évaluer la contribution individuelle dans le travail de groupe.","Rester attentif à la charge de travail des élèves."],
 adapt:["Cycle 3 : projet « notre école en 2050 », dessins et maquettes.","Cycle 4 : EPI ou projet de classe sur le climat.","Terminale : grand oral adossé au projet."],
 loin:"Inviter un élu ou un urbaniste de la ville à écouter les propositions des élèves."
},
{
 id:"grand-oral", theme:"evaluation", niveau:"secondaire", cycle:"Terminale", disc:"Interdisciplinaire", icon:"philo",
 titre:"Préparer le grand oral avec un jury d'entraînement qui pose les questions de relance",
 probleme:"Les élèves de terminale préparent leur exposé mais redoutent la phase d'échange avec le jury. L'enseignant ne peut pas organiser assez d'oraux blancs pour tous.",
 objectifs:{peda:"Multiplier les entraînements, développer l'autoévaluation, organiser des oraux blancs entre pairs.", didac:"Maîtriser la question, argumenter, répondre à une objection, relier la question à son projet d'orientation."},
 habituel:"Un oral blanc par élève, en fin d'année.",
 proposition:"En classe, l'enseignant projette une IA configurée comme membre de jury à partir du texte de présentation d'un élève (anonymisé) : elle génère des questions de relance de difficulté croissante. Les élèves s'entraînent ensuite en trios (candidat, jury, observateur) avec ces questions et une grille commune.",
 prompt:"Tu es membre d'un jury de grand oral du baccalauréat. Voici le texte de présentation d'un élève (anonyme, ci-dessous) sur la question : « La géo-ingénierie peut-elle sauver le climat ? ».\n1. Formule 8 questions de relance de difficulté croissante : précision, définition, objection, lien avec une autre discipline, lien avec le projet d'orientation.\n2. Pour chacune, ce que le jury cherche à évaluer.\n3. Rédige une grille d'autoévaluation de 5 critères correspondant à la grille officielle (à vérifier).\nNe réécris pas la présentation de l'élève.\n\n--- LE TEXTE DE PRÉSENTATION DE L'ÉLÈVE (à coller ci-dessous) ---\n[Collez ici le texte de présentation de l'élève]\n--- FIN ---\nSi je n'ai rien collé, demande-le-moi avant de commencer.",
 dialogue:[
  {q:"prof", t:"(prompt ci-dessus)"},
  {q:"ia", t:"Question 5 : « Vous avez évoqué l'injection d'aérosols : qui devrait décider de son usage, et à quelle échelle ? »"},
  {q:"note", t:"L'enseignant compare la grille proposée avec la grille officielle : il corrige deux critères et indique aux élèves de toujours se référer au texte réglementaire."}
 ],
 resultat:`<span class="tag">Banque de relances par type</span><table><tr><th>Type</th><th>Exemple</th></tr><tr><td>Définition</td><td>« Qu'entendez-vous exactement par sauver ? »</td></tr><tr><td>Objection</td><td>« Certains scientifiques jugent ce risque inacceptable : que leur répondez-vous ? »</td></tr><tr><td>Orientation</td><td>« En quoi cette question a-t-elle nourri votre projet ? »</td></tr></table>`,
 demo:"grille",
 plusValue:"Des entraînements plus nombreux et plus exigeants ; les élèves apprennent à anticiper les questions. L'évaluation finale reste humaine.",
 limites:["Anonymiser la présentation, ne pas faire enregistrer la voix des élèves dans un outil grand public.","Vérifier la grille officielle en vigueur.","Préparer aussi les élèves à des questions imprévues, que l'IA ne posera pas."],
 adapt:["Cycle 3 : exposé de CM2 avec questions de la classe.","Cycle 4 : oral du DNB, jury d'élèves.","Seconde : présentation de projet en SNT."],
 loin:"Les élèves de première jouent le jury des terminales, avec les questions générées et leurs propres questions : double entraînement."
}
);
