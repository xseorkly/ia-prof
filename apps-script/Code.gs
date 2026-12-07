/**
 * Dépôt des travaux « L'IA au service de l'enseignant »
 * Reçoit les travaux envoyés depuis le site, les range dans votre Google Drive
 * et renvoie au site la liste des travaux publiés.
 *
 * Installation (une seule fois, 10 minutes) : voir la page « Projets » du site, onglet « Pour le formateur ».
 * 1. Ouvrir https://script.google.com, Nouveau projet, coller ce code à la place du contenu.
 * 2. Exécuter la fonction installer (autoriser l'accès à Drive et Sheets).
 * 3. Déployer > Nouveau déploiement > Application Web : « Exécuter en tant que : moi »,
 *    « Qui a accès : Tout le monde ». Copier l'URL qui se termine par /exec.
 */

// true : les travaux apparaissent sur le site dès leur envoi (vous pouvez ensuite les masquer).
// false : ils attendent que vous passiez leur statut à « publié » dans la feuille.
const PUBLICATION_AUTOMATIQUE = true;
const TAILLE_MAX_MO = 10;
const NOM_DOSSIER = "IA prof - Dépôts des travaux";
const NOM_FEUILLE = "IA prof - Dépôts des travaux";
const COLONNES = ["ID", "Date", "Statut", "Nom affiché", "Établissement", "Courriel (non publié)", "Discipline", "Niveau",
  "Projet", "Titre", "Le besoin et ce que j'ai fait", "Prompt principal", "Ce que j'ai décidé ou modifié", "Test en classe",
  "Temps gagné", "Outil d'IA", "Fichier", "Type de fichier", "Lien", "Licence"];
const PUBLIC = ["ID", "Date", "Nom affiché", "Établissement", "Discipline", "Niveau", "Projet", "Titre",
  "Le besoin et ce que j'ai fait", "Prompt principal", "Ce que j'ai décidé ou modifié", "Test en classe", "Temps gagné",
  "Outil d'IA", "Fichier", "Type de fichier", "Lien", "Licence"];
const CLES = {"ID":"id","Date":"date","Nom affiché":"nom","Établissement":"etab","Discipline":"disc","Niveau":"niv","Projet":"projet",
  "Titre":"titre","Le besoin et ce que j'ai fait":"resume","Prompt principal":"prompt","Ce que j'ai décidé ou modifié":"decision",
  "Test en classe":"test","Temps gagné":"gain","Outil d'IA":"outil","Fichier":"fichier","Type de fichier":"mime","Lien":"lien","Licence":"licence"};

/** À exécuter une fois : crée le dossier et la feuille de suivi dans votre Drive. */
function installer() {
  const p = PropertiesService.getScriptProperties();
  let dossier = p.getProperty("DOSSIER") ? DriveApp.getFolderById(p.getProperty("DOSSIER")) : DriveApp.createFolder(NOM_DOSSIER);
  let ss = p.getProperty("FEUILLE") ? SpreadsheetApp.openById(p.getProperty("FEUILLE")) : SpreadsheetApp.create(NOM_FEUILLE);
  DriveApp.getFileById(ss.getId()).moveTo(dossier);
  const sh = ss.getSheets()[0];
  sh.setName("Dépôts");
  sh.getRange(1, 1, 1, COLONNES.length).setValues([COLONNES]).setFontWeight("bold").setBackground("#ffe7d6");
  sh.setFrozenRows(1);
  const regle = SpreadsheetApp.newDataValidation().requireValueInList(["publié", "en attente", "masqué"], true).build();
  sh.getRange(2, 3, 1000, 1).setDataValidation(regle);
  p.setProperty("DOSSIER", dossier.getId());
  p.setProperty("FEUILLE", ss.getId());
  Logger.log("Dossier : " + dossier.getUrl());
  Logger.log("Feuille de suivi : " + ss.getUrl());
  Logger.log("Étape suivante : Déployer > Nouveau déploiement > Application Web.");
}

function feuille_() {
  const id = PropertiesService.getScriptProperties().getProperty("FEUILLE");
  if (!id) throw new Error("Exécutez d'abord la fonction installer.");
  return SpreadsheetApp.openById(id).getSheetByName("Dépôts");
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function propre_(v, max) {
  return String(v == null ? "" : v).replace(/[<>]/g, "").slice(0, max || 4000).trim();
}

/** Liste des travaux publiés, lue par le site. Le courriel n'est jamais renvoyé. */
function doGet(e) {
  try {
    const sh = feuille_();
    const data = sh.getDataRange().getValues();
    const tete = data.shift();
    const statut = tete.indexOf("Statut");
    const travaux = data.filter(r => r[0] && r[statut] === "publié").map(r => {
      const o = {};
      PUBLIC.forEach(c => { let v = r[tete.indexOf(c)]; if (v instanceof Date) v = Utilities.formatDate(v, "Europe/Paris", "yyyy-MM-dd"); o[CLES[c]] = v; });
      return o;
    }).reverse();
    return json_({ok: true, travaux: travaux});
  } catch (err) {
    return json_({ok: false, erreur: String(err.message || err)});
  }
}

/** Réception d'un dépôt envoyé par le formulaire du site. */
function doPost(e) {
  const verrou = LockService.getScriptLock();
  try {
    verrou.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    if (d.site_web) return json_({ok: true}); // champ piège anti-robots
    const obligatoires = ["nom", "titre", "resume", "projet", "niv"];
    for (const k of obligatoires) if (!propre_(d[k])) return json_({ok: false, erreur: "Champ manquant : " + k});
    if (d.rgpd !== true || d.publication !== true) return json_({ok: false, erreur: "Les deux engagements doivent être cochés."});

    const p = PropertiesService.getScriptProperties();
    const racine = DriveApp.getFolderById(p.getProperty("DOSSIER"));
    const id = Utilities.formatDate(new Date(), "Europe/Paris", "yyyyMMdd-HHmmss") + "-" + Math.floor(Math.random() * 1000);
    let url = "", mime = "";

    if (d.fichier && d.fichier.data) {
      const octets = Utilities.base64Decode(d.fichier.data);
      if (octets.length > TAILLE_MAX_MO * 1024 * 1024) return json_({ok: false, erreur: "Fichier trop lourd (" + TAILLE_MAX_MO + " Mo maximum)."});
      const nomProjet = propre_(d.projet, 80) || "Projet libre";
      const sousDossiers = racine.getFoldersByName(nomProjet);
      const dossier = sousDossiers.hasNext() ? sousDossiers.next() : racine.createFolder(nomProjet);
      const nomFichier = id + " - " + propre_(d.nom, 60) + " - " + propre_(d.fichier.nom, 120);
      const f = dossier.createFile(Utilities.newBlob(octets, d.fichier.type || "application/octet-stream", nomFichier));
      try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) { /* partage refusé par la politique du domaine */ }
      url = f.getUrl();
      mime = f.getMimeType();
    }

    const lien = /^https:\/\//.test(String(d.lien || "")) ? propre_(d.lien, 500) : "";
    const ligne = [id, new Date(), PUBLICATION_AUTOMATIQUE ? "publié" : "en attente", propre_(d.nom, 80), propre_(d.etab, 120),
      propre_(d.courriel, 120), propre_(d.disc, 80), propre_(d.niv, 40), propre_(d.projet, 120), propre_(d.titre, 160),
      propre_(d.resume, 3000), propre_(d.prompt, 4000), propre_(d.decision, 2000), propre_(d.test, 2000), propre_(d.gain, 60),
      propre_(d.outil, 80), url, mime, lien, d.licence ? "CC BY-NC-SA 4.0" : "Tous droits réservés"];
    feuille_().appendRow(ligne);
    return json_({ok: true, id: id, publie: PUBLICATION_AUTOMATIQUE});
  } catch (err) {
    return json_({ok: false, erreur: String(err.message || err)});
  } finally {
    try { verrou.releaseLock(); } catch (e2) {}
  }
}
