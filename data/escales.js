/* Le voyage en quatre escales : de l'enseignant utilisateur à l'enseignant innovateur.
   Chaque escale : une question, une scène de classe, ce que l'on saura faire (indices du passeport),
   les incontournables par public (p : école, s : collège-lycée), les nouveautés utiles, le réflexe éthique, le défi. */
window.IA = window.IA || {};

/* Passeport d'enseignant concepteur. L'ordre des 10 premiers ne change pas : les cases déjà cochées sont conservées. */
IA.PASSEPORT = [
  "Formuler un prompt avec rôle, contexte, objectif et contraintes",
  "Relancer et critiquer une réponse de l'IA",
  "Faire analyser les obstacles d'une notion",
  "Différencier une ressource en plusieurs supports",
  "Créer une ressource multimodale (image, son, vidéo)",
  "Créer un outil numérique simple par dialogue",
  "Utiliser l'IA pour concevoir une évaluation critériée",
  "Pseudonymiser des données avant usage",
  "Vérifier une production (faits, sources, biais)",
  "Concevoir une activité où l'IA stimule la créativité des élèves sans la remplacer",
  "Partager une réalisation avec les collègues (projet déposé)"
];

IA.ESCALES = [
  { n:1, id:"escale-1", nom:"Utilisateur", c:"#b86e00", acc:"#ffc533", min:15,
    titre:"Escale 1 · L'enseignant utilisateur",
    verbe:"Je demande, je relance, je vérifie.",
    question:"Comment obtenir une réponse utile, et savoir si elle est fiable ?",
    scene:"Vous avez déjà demandé un texte ou un quiz à une IA. Le résultat était correct mais générique : il ne connaissait ni vos élèves, ni votre progression. Et une date était fausse.",
    enjeu:"Passer de la commande à la conversation : donner un rôle, un contexte, un objectif et des contraintes, relancer, puis vérifier avant de transmettre quoi que ce soit aux élèves.",
    comp:[0,1,8],
    inc:{
      p:[["#labo-prompt","Laboratoire","Atelier de prompt et de dialogue","Composer un prompt complet, puis l'améliorer par relances."],
         ["#sit-familles-cp","Situation · CP","Préparer la réunion de rentrée","Un usage simple et utile, avec un regard critique sur la réponse."],
         ["#labo-pseudo","Laboratoire","Pseudonymiseur","Retirer les noms avant d'envoyer quoi que ce soit."]],
      s:[["#labo-prompt","Laboratoire","Atelier de prompt et de dialogue","Composer un prompt complet, puis l'améliorer par relances."],
         ["#sit-grand-oral","Situation · terminale","Un jury d'entraînement pour le grand oral","Un dialogue qui s'améliore à chaque relance."],
         ["#labo-pseudo","Laboratoire","Pseudonymiseur","Retirer les noms avant d'envoyer quoi que ce soit."]]
    },
    nouv:["raison","memoire"],
    reflexe:{t:"Vérifier et protéger", txt:"Une IA peut inventer une source, une date ou une citation avec assurance : tout ce qui ira aux élèves est relu. Aucun nom, aucune photo, aucune information de santé d'élève dans un outil grand public.", h:"#ethique"},
    defi:"Reprenez une demande que vous avez déjà faite à une IA. Réécrivez-la avec un rôle, un contexte, un objectif et des contraintes, relancez deux fois, puis comparez les trois réponses.",
    biblio:[["#galerie","Galerie d'inspiration"],["#boite","Banque de prompts"],["#theme-ethique","Éthique et RGPD"]]
  },
  { n:2, id:"escale-2", nom:"Concepteur", c:"#ff6b1a", acc:"#ff6b1a", min:35,
    titre:"Escale 2 · L'enseignant concepteur",
    verbe:"L'IA m'aide à penser le savoir, l'erreur, l'évaluation.",
    question:"Et si l'IA m'aidait à penser mon enseignement ?",
    scene:"Une notion résiste chaque année : les mêmes erreurs reviennent, les mêmes élèves décrochent. Vous ne cherchez pas un exercice de plus, mais à comprendre ce qui bloque et à adapter votre enseignement.",
    enjeu:"L'IA devient un partenaire de réflexion pédagogique et didactique : anticiper les obstacles, varier les explications, concevoir une évaluation qui mesure le raisonnement, différencier sans étiqueter.",
    comp:[2,6,3,7],
    inc:{
      p:[["#sit-soustraction-obstacles","Situation · CE1","Anticiper les erreurs en soustraction","Didactique : obstacles et représentations."],
         ["#sit-fluence-autoeval","Situation · CE1","Une grille d'autoévaluation de la lecture","Évaluation comprise par les élèves."],
         ["#sit-allophone-ce2","Situation · CE2","Accueillir un élève allophone","Différencier et inclure sans mettre à l'écart."],
         ["#labo-eleve","Laboratoire","L'élève fictif","Tester une consigne avant la classe."]],
      s:[["#sit-forces-representations","Situation · seconde","Expliquer un concept de cinq manières","Didactique : dépasser une conception tenace."],
         ["#sit-evaluer-raisonnement","Situation · première","Évaluer le raisonnement plutôt que le produit","Repenser l'évaluation à l'heure de l'IA."],
         ["#sit-plan-travail-3e","Situation · 3e","Des plans de travail personnalisés","Suivi à partir de résultats anonymisés."],
         ["#labo-eleve","Laboratoire","L'élève fictif","Tester une consigne avant la classe."]]
    },
    nouv:["notebook","voix"],
    reflexe:{t:"Des données anonymisées, une décision humaine", txt:"Les résultats d'élèves sont anonymisés avant tout usage. Les groupes de besoin sont temporaires, jamais des étiquettes. La note, l'orientation et le message aux familles restent la décision de l'enseignant ; les détecteurs de textes générés ne sont pas fiables.", h:"#ethique"},
    defi:"Faites analyser par l'IA les erreurs probables d'une notion que vous enseignerez bientôt, comparez avec votre expérience, puis construisez une grille critériée que vos élèves comprennent.",
    biblio:[["#theme-didactique","Didactique"],["#theme-evaluation","Évaluation"],["#theme-suivi","Suivi et inclusion"],["#theme-pedagogie","Pédagogie"]]
  },
  { n:3, id:"escale-3", nom:"Créateur", c:"#ff2e74", acc:"#ff2e74", min:30,
    titre:"Escale 3 · L'enseignant créateur",
    verbe:"Je fabrique mes ressources et mes propres outils.",
    question:"Et si je fabriquais mes propres ressources et mes propres outils ?",
    scene:"L'application dont votre classe aurait besoin n'existe pas, ou elle affiche des publicités et demande des comptes élèves. Le document du manuel ne convient ni à l'élève dyslexique, ni à l'élève qui vient d'arriver.",
    enjeu:"Décrire en langage naturel ce dont la classe a besoin, puis tester, corriger et valider : une ressource en plusieurs supports, un album sonore, un jeu, un simulateur, sans écrire une ligne de code.",
    comp:[4,5],
    inc:{
      p:[["#outils","Créer son outil","Les 7 étapes et les prototypes","De l'idée à l'outil validé, sans programmer."],
         ["#proto-lettres","Prototype · CP","Lettres et sons","Un jeu créé par dialogue avec une IA."],
         ["#proto-album","Prototype · cycles 1 et 2","Générateur d'albums illustrés","Une ressource multimodale sur mesure."],
         ["#sit-album-plurilingue","Situation · cycles 1 et 2","Un album illustré et sonore en quatre langues","Créer avec la classe et les familles."]],
      s:[["#outils","Créer son outil","Les 7 étapes et les prototypes","De l'idée à l'outil validé, sans programmer."],
         ["#proto-chute","Prototype · seconde","Simulateur de chute et de frottements","Manipuler un modèle physique."],
         ["#proto-marche","Prototype · première","Simulateur de marché","Faire manipuler un modèle économique."],
         ["#sit-cua-svt","Situation · 4e","Une ressource, cinq supports","La conception universelle des apprentissages."]]
    },
    nouv:["vibe","images","musique"],
    reflexe:{t:"Des droits, de la sobriété, aucune collecte", txt:"Vérifiez les droits des images, des voix et des musiques. Préférez une génération réfléchie à dix essais. Privilégiez des outils qui fonctionnent sans compte et sans envoyer de données, comme les prototypes de ce site.", h:"#ethique"},
    defi:"Créez un petit outil (jeu, générateur, minuteur) ou une ressource en trois supports par dialogue avec une IA, puis testez-le avec un collègue avant de l'utiliser en classe.",
    biblio:[["#theme-ressources","Ressources multimodales"],["#theme-outils","Créer ses outils"],["#labo-cua","Une ressource, cinq supports"]]
  },
  { n:4, id:"escale-4", nom:"Innovateur", c:"#1f4bff", acc:"#1f4bff", min:20,
    titre:"Escale 4 · L'enseignant innovateur",
    verbe:"J'invente, je fais créer les élèves, je partage.",
    question:"Et si j'inventais une situation que je n'aurais jamais imaginée seul ?",
    scene:"Vous connaissez votre séance par cœur, et vos élèves aussi. Vous aimeriez la réinventer, faire créer les élèves plutôt que consommer, et partager ce qui fonctionne avec les collègues du réseau.",
    enjeu:"Générer des idées, les transformer (SCAMPER, six chapeaux, contraintes), les décliner du cycle 1 à la terminale, faire de l'IA un objet de questionnement pour les élèves, puis partager et observer l'effet sur les apprentissages.",
    comp:[9,10],
    inc:{
      p:[["#labo-gen","Laboratoire","Générateur d'idées","Une idée pour une discipline proposée par la salle."],
         ["#labo-scamper","Laboratoire","SCAMPER","Transformer une séance existante."],
         ["#sit-escape-game-c3","Situation · CM2 et 6e","Un escape game de liaison","Concevoir une aventure en une soirée."],
         ["#spirale","Progression","Une idée, du cycle 1 à la terminale","Sept situations déclinées en spirale."],
         ["#travaux","Projets","Travaux des collègues","Ce que le réseau a déjà réalisé."]],
      s:[["#labo-gen","Laboratoire","Générateur d'idées","Une idée pour une discipline proposée par la salle."],
         ["#labo-scamper","Laboratoire","SCAMPER","Transformer une séance existante."],
         ["#sit-scamper-techno","Situation · seconde","Design thinking avec les élèves","L'IA comme partenaire critique des idées des élèves."],
         ["#spirale","Progression","Une idée, du cycle 1 à la terminale","Sept situations déclinées en spirale."],
         ["#travaux","Projets","Travaux des collègues","Ce que le réseau a déjà réalisé."]]
    },
    nouv:["agents","skills"],
    reflexe:{t:"Préserver l'effort et la créativité des élèves", txt:"Les élèves créent d'abord, l'IA questionne ensuite. Au primaire, les élèves n'utilisent pas d'IA générative. À partir de la 4e, l'usage se fait en classe, encadré par l'enseignant, avec des outils respectant le RGPD.", h:"#ethique"},
    defi:"Transformez une séance habituelle avec SCAMPER ou le générateur d'idées, testez-la en classe, puis déposez-la pour vos collègues dans la galerie des travaux.",
    biblio:[["#theme-creativite","Créativité"],["#spirale","Spirale"],["#galerie","Galerie d'inspiration"],["#projets","Choisir un projet IA"]]
  }
];

/* Escale d'une page (pour la frise du fil d'Ariane et « Escale suivante »). 0 = page de repère, hors escale. */
IA.ESC_THEME = {pedagogie:2, didactique:2, evaluation:2, suivi:2, ressources:3, outils:3, creativite:4, ethique:0};
IA.ESC_LABO = {prompt:1, pseudo:1, eleve:2, quiz:2, cua:3, gen:4, scamper:4, hats:4, escape:4, contraintes:4};
