/* Une même idée, du cycle 1 au cycle terminal : progression spiralaire.
   qui : "E" = l'enseignant utilise l'IA seul ; "C" = usage collectif conduit par l'enseignant ; "É" = usage encadré par les élèves (à partir de la 4e). */
window.IA = window.IA || {};
IA.NIVEAUX = ["Cycle 1","Cycle 2","Cycle 3","Cycle 4","Lycée"];
IA.SPIRALE = [
 {t:"Raconter une histoire", c:"#ff6b1a", s:[
  ["Raconter avec des marottes","L'enseignante fait générer des cartes-images des personnages ; les enfants racontent en les manipulant.","E","Langage d'évocation"],
  ["Inventer la suite","Dictée à l'adulte de la suite ; l'enseignant fait illustrer 3 fins possibles, la classe choisit et justifie.","C","Structure du récit"],
  ["Écrire à plusieurs mains","Les élèves écrivent ; l'IA projetée propose des questions de relecture (pas de réécriture).","C","Réviser son texte"],
  ["Récit interactif à embranchements","Les élèves écrivent une histoire à choix ; l'IA aide à vérifier la cohérence des branches.","É","Cohérence narrative"],
  ["Pastiche et point de vue","Comparer un pastiche généré et un pastiche d'élève : qu'est-ce qui fait un style ?","É","Analyse stylistique"]]},
 {t:"Résoudre un problème", c:"#1f4bff", s:[
  ["Problèmes vécus","L'enseignant fait générer des situations de partage avec les objets de la classe.","E","Premiers nombres"],
  ["Problèmes contextualisés","Énoncés générés dans les contextes des élèves (marché, voyage), avec 3 niveaux.","E","Résoudre des problèmes"],
  ["Problèmes à étapes","La classe analyse une résolution erronée « d'un robot » et la corrige.","C","Raisonner, justifier"],
  ["Tâche complexe","Les élèves cherchent seuls, puis comparent leur démarche avec celle d'une IA.","É","Modéliser"],
  ["Problème ouvert et algorithme","Modéliser, programmer une simulation, critiquer les limites.","É","Démarche algorithmique"]]},
 {t:"Imaginer un objet", c:"#ff2e74", s:[
  ["L'objet magique","Les enfants dessinent un objet ; l'enseignante le fait « animer » en image pour relancer la parole.","E","Imagination, langage"],
  ["Inventer un objet utile","Cartes SCAMPER illustrées générées par l'enseignant, sans écran pour les élèves.","E","Créativité"],
  ["Du croquis au prototype","L'IA projetée pose des questions de conception sur les croquis des élèves.","C","Démarche de conception"],
  ["Design thinking","Empathie, idéation humaine puis critique SCAMPER par l'IA, prototype carton.","É","Innovation"],
  ["Objet connecté","Cahier des charges, prototypage micro:bit, code assisté et expliqué.","É","Ingénierie, programmation"]]},
 {t:"Concevoir une expérience", c:"#11a36b", s:[
  ["Ça flotte, ça coule","L'enseignante fait générer une banque de questions de relance pour l'atelier.","E","Explorer la matière"],
  ["Germination","Fiche d'observation illustrée générée ; les élèves prédisent puis observent.","E","Observer, prévoir"],
  ["Tester une variable","La classe propose un protocole ; l'IA projetée cherche ce qui n'est pas contrôlé.","C","Démarche scientifique"],
  ["Protocole et incertitudes","Les élèves rédigent, l'IA joue un relecteur critique.","É","Investigation"],
  ["Plan d'expérience et données","Analyse de données réelles, régression, discussion des biais.","É","Statistique, rigueur"]]},
 {t:"Créer une production artistique", c:"#8b5cf6", s:[
  ["À la manière de","L'enseignante fait générer des images inspirées d'un artiste pour comparer avec les œuvres réelles.","E","Regarder, comparer"],
  ["Musée de la classe","Cartels écrits par les élèves, mis en page par l'enseignant.","E","S'exprimer sur une œuvre"],
  ["Original ou généré ?","Jeu collectif : retrouver l'œuvre humaine parmi des images générées.","C","Regard critique"],
  ["Création hybride","Les élèves créent à la main puis transforment avec un outil, en documentant chaque étape.","É","Démarche de création"],
  ["Auteur et machine","Débat sur la propriété intellectuelle, projet artistique argumenté.","É","Esthétique, droit"]]},
 {t:"Expliquer un phénomène", c:"#00a6c7", s:[
  ["Pourquoi il pleut ?","L'enseignante fait générer des explications à hauteur d'enfant pour s'en inspirer.","E","Questionner"],
  ["Le cycle de l'eau","Schéma généré puis vérifié, légendé par les élèves.","E","Représenter"],
  ["Trois explications","Comparer trois explications générées : laquelle est juste ? pourquoi ?","C","Esprit critique"],
  ["Modèle analogique","Les élèves conçoivent un modèle ; l'IA en cherche les limites.","É","Modéliser"],
  ["Vulgarisation","Expliquer un phénomène complexe à un enfant de 8 ans, puis comparer avec l'IA.","É","Maîtrise du concept"]]},
 {t:"Construire un projet collectif", c:"#f5b301", s:[
  ["La fête de la classe","L'enseignante fait générer un planning illustré des étapes.","E","Vivre ensemble"],
  ["Le potager","Calendrier des semis généré et vérifié, rôles tournants.","E","Coopérer"],
  ["Journal de l'école","Les élèves rédigent ; l'IA projetée propose une maquette, la classe décide.","C","Écrire pour être lu"],
  ["Projet humanitaire","Gestion de projet assistée (rétroplanning, budget), décisions des élèves.","É","Engagement"],
  ["Projet interdisciplinaire","Agent de veille, outil de pilotage créé par les élèves, bilan réflexif.","É","Autonomie, conduite de projet"]]}
];
