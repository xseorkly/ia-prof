/* Projets IA : catalogue, fiche projet, dépôt des travaux, galerie des travaux, espace formateur.
   Seul le formulaire de dépôt transmet des informations, au Google Drive du formateur, et seulement quand on l'envoie. */
window.IA = window.IA || {};
{
  const IA = window.IA, esc = IA.esc, V = IA.views, T = IA.THEMES;
  const C = () => IA.CONFIG || {};
  const NIVP = {tous:"Tous niveaux", p:"École", s:"Collège-lycée"};
  const chipNiv = n => `<span class="chip ${n==="tous"?"":n}">${NIVP[n]}</span>`;
  const okNiv = p => p.niv === "tous" || IA.lvlOK(p.niv);
  const https = u => /^https:\/\//.test(String(u||"")) ? String(u) : "";
  const driveId = u => (String(u||"").match(/\/d\/([\w-]{10,})/) || [])[1] || "";

  const tile = p => { const th = T[p.theme]; return `<a class="tile" href="#projet-${p.id}" style="--c:${th.c}"><div class="tt"><span class="ic">${IA.icon(p.icon,34)}</span><span>${chipNiv(p.niv)}<br><span class="small mute">${th.nom} · ${p.duree}</span></span></div><div class="tb"><h3>${p.titre}</h3><p><b>Tâche visée :</b> ${p.chrono}</p><span class="go">Voir les consignes →</span></div></a>`; };

  const ETAPES = [["Choisir","Un projet ci-dessous, ou votre propre tâche chronophage.","#11a36b"],["Réaliser","Suivre les consignes et le prompt de départ, vérifier, décider.","#1f4bff"],["Tester","En classe si possible, et noter ce qui a fonctionné.","#ff2e74"],["Déposer","Le formulaire envoie votre travail au formateur.","#ff6b1a"],["Partager","Il apparaît dans la galerie des travaux des collègues.","#8b5cf6"]];

  const REGLES = `<div class="grid g2"><div class="blk"><h4><em>1</em>Ce que contient chaque dépôt</h4><ul><li>Le <b>besoin</b> : la tâche qui vous prenait du temps.</li><li>Le <b>prompt principal</b> utilisé (sans aucune donnée personnelle).</li><li>La <b>production</b> : fichier ou lien.</li><li><b>Ce que vous avez décidé</b> : ce que vous avez gardé, corrigé, refusé.</li><li>Si possible, le <b>test en classe</b> et le <b>temps gagné</b>.</li></ul></div>
    <div class="blk"><h4><em>2</em>Ce qu'un dépôt ne contient jamais</h4><ul><li>Aucun nom, prénom, photo, voix, copie ou résultat d'élève identifiable.</li><li>Aucune information de santé, de handicap ou de situation familiale.</li><li>Aucun document protégé par le droit d'auteur sans autorisation.</li><li>Aucun identifiant ni mot de passe.</li></ul><p class="small">En cas de doute, utilisez le <a href="#labo-pseudo">pseudonymiseur</a> ou retirez l'élément.</p></div></div>`;

  /* ---------- Catalogue ---------- */
  V.projets = {
    html:()=>{ const L = IA.PROJETS.filter(okNiv);
      return `${IA.head("Projets IA : gagner du temps sur ce qui en prend trop", "Choisissez une tâche chronophage de votre métier, menez un projet court avec l'IA en suivant des consignes claires, puis partagez votre réalisation : elle rejoint la galerie des travaux des collègues du réseau.", "#11a36b", `<span class="chip">${IA.PROJETS.length} projets</span><span class="chip">1 à 2 heures chacun</span><span class="chip">Partage entre collègues</span>`)}
      <section class="band"><div class="in"><h2>Comment ça marche</h2><div class="steps7" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr))">${ETAPES.map((e,i)=>`<div style="--c:${e[2]}"><b>${i+1}. ${e[0]}</b>${e[1]}</div>`).join("")}</div>
        <div class="row" style="margin-top:16px"><a class="btn s" href="#depot">Déposer mon travail</a><a class="btn o" href="#travaux">Voir les travaux des collègues</a></div></div></section>
      <section class="band alt"><div class="in"><h2>Choisir un projet</h2><div class="row" id="pj-f" style="margin-bottom:14px"><button class="btn sm s" data-f="" type="button">Tous</button>${[...new Set(IA.PROJETS.map(p=>p.theme))].map(k=>`<button class="btn sm o" data-f="${k}" type="button">${T[k].nom}</button>`).join("")}</div>
        ${IA.lvl!=="tout"?`<p class="callout ${IA.lvl==="p"?"y":"b"} small">Filtre de niveau actif : ${IA.lvl==="p"?"école":"collège-lycée"}. Les projets « tous niveaux » restent affichés.</p>`:""}
        <div class="tiles" id="pj-l">${L.map(tile).join("")}</div></div></section>
      <section class="band"><div class="in"><h2>Les règles communes à tous les projets</h2>${REGLES}
        <p class="callout small" style="margin-top:14px"><b>L'enseignant reste le concepteur et le décideur.</b> Un bon dépôt ne montre pas « ce que l'IA a fait », mais ce que vous en avez fait : vos choix, vos corrections, votre regard professionnel.</p></div></section>`; },
    init(){ IA.$("#pj-f").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; const f = b.dataset.f;
      IA.$$("#pj-f [data-f]").forEach(x => x.className = "btn sm " + (x === b ? "s" : "o"));
      IA.$("#pj-l").innerHTML = IA.PROJETS.filter(p => okNiv(p) && (!f || p.theme === f)).map(tile).join(""); }); }
  };

  /* ---------- Fiche projet ---------- */
  V.projet = {
    noNext:true,
    html:id=>{ const p = IA.PROJETS.find(x => x.id === id) || IA.PROJETS[0], th = T[p.theme], i = IA.PROJETS.indexOf(p);
      const prev = IA.PROJETS[(i-1+IA.PROJETS.length)%IA.PROJETS.length], next = IA.PROJETS[(i+1)%IA.PROJETS.length];
      return `${IA.head(p.titre, p.objectif, th.c, `${chipNiv(p.niv)}<span class="chip">${th.nom}</span><span class="chip">Durée : ${p.duree}</span>`)}
      <section class="band"><div class="in">
        <div class="grid g2"><div class="callout y"><b>La tâche chronophage visée</b><br>${p.chrono}</div><div class="callout b"><b>Ce que vous y gagnez</b><br>${p.gain}</div></div>
        <h2 style="margin-top:26px">Ce que vous allez produire</h2><p>${p.livrable}</p>
        <h2 style="margin-top:22px">Les étapes</h2><div class="grid" style="gap:10px">${p.etapes.map((e,k)=>`<div class="blk"><h4><em>${k+1}</em>${e}</h4></div>`).join("")}</div>
        <h2 style="margin-top:22px">Le prompt de départ</h2><p class="small mute">Remplacez les crochets par votre contexte. Ne mettez jamais de nom ni d'information personnelle d'élève. Ensuite, dialoguez : demandez des variantes, critiquez, précisez.</p>${IA.prompt(p.prompt + "\nSi une information entre crochets n'a pas été remplacée, pose-moi la question avant de répondre.", "Prompt à adapter")}
        <div class="grid g2" style="margin-top:22px"><div class="blk"><h4>Critères de réussite</h4><ul>${p.criteres.map(c=>`<li>${c}</li>`).join("")}</ul></div><div class="blk"><h4>Point de vigilance</h4><p>${p.vigilance}</p></div></div>
        <div class="row" style="margin-top:22px"><a class="btn s" href="#depot" id="pj-dep">Déposer mon travail sur ce projet</a><a class="btn o" href="#travaux" id="pj-tr">Voir les travaux déjà déposés</a></div>
        <div class="sitnav" style="margin-top:26px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><a href="#projet-${prev.id}">◀ ${prev.titre}</a><a href="#projets">Tous les projets</a><a href="#projet-${next.id}">${next.titre} ▶</a></div>
      </div></section>`; },
    init(id){ const p = IA.PROJETS.find(x => x.id === id) || IA.PROJETS[0];
      IA.$("#pj-dep").onclick = () => IA.store.set("depot-projet", p.id);
      IA.$("#pj-tr").onclick = () => IA.store.set("travaux-projet", p.titre); }
  };

  /* ---------- Dépôt ---------- */
  const CHAMPS = ["nom","etab","courriel","disc","niv","projet","titre","resume","prompt","decision","test","gain","outil","lien"];
  const NIVEAUX = ["Cycle 1","Cycle 2","Cycle 3","Cycle 4","Seconde","Cycle terminal","Plusieurs niveaux"];
  const GAINS = ["Pas encore mesuré","Moins de 30 minutes","30 minutes à 1 heure","1 à 3 heures","Plus de 3 heures"];
  const fichierTexte = d => `FICHE DE DÉPÔT - L'IA au service de l'enseignant\n\nNom affiché : ${d.nom}\nÉtablissement : ${d.etab}\nDiscipline : ${d.disc}\nNiveau : ${d.niv}\nProjet : ${d.projet}\nTitre : ${d.titre}\n\nLe besoin et ce que j'ai fait :\n${d.resume}\n\nPrompt principal :\n${d.prompt}\n\nCe que j'ai décidé ou modifié :\n${d.decision}\n\nTest en classe :\n${d.test}\n\nTemps gagné : ${d.gain}\nOutil d'IA : ${d.outil}\nLien : ${d.lien}\n`;

  V.depot = {
    html:()=>{ const pre = IA.PROJETS.find(p => p.id === IA.store.get("depot-projet", "")); const actif = !!https(C().depotUrl);
      return `${IA.head("Déposer mon travail", "Partagez votre réalisation avec les collègues du réseau. Votre dépôt est rangé dans le Google Drive du formateur et apparaît dans la galerie des travaux.", "#ff6b1a")}
      <section class="band"><div class="in">
        ${actif ? "" : `<p class="callout y"><b>Le dépôt en ligne n'est pas encore activé.</b> Vous pouvez déjà remplir la fiche et la télécharger ; l'envoi sera possible dès que le formateur aura branché le dépôt.</p>`}
        <form id="dp" class="grid" style="gap:14px" novalidate>
          <div class="grid g3"><label class="field">Nom affiché *<input name="nom" required maxlength="80" placeholder="Prénom NOM"></label><label class="field">Établissement (ville)<input name="etab" maxlength="120" placeholder="Lycée français de…"></label><label class="field">Courriel (facultatif, jamais publié)<input name="courriel" type="email" maxlength="120"></label></div>
          <div class="grid g3"><label class="field">Discipline<input name="disc" maxlength="80" placeholder="Polyvalent, SVT, anglais…"></label><label class="field">Niveau *<select name="niv" required><option value="">Choisir…</option>${NIVEAUX.map(n=>`<option>${n}</option>`).join("")}</select></label><label class="field">Projet *<select name="projet" required><option value="">Choisir…</option>${IA.PROJETS.map(p=>`<option ${pre&&pre.id===p.id?"selected":""}>${esc(p.titre)}</option>`).join("")}</select></label></div>
          <label class="field">Titre de votre travail *<input name="titre" required maxlength="160" placeholder="Ex. : Trois versions d'un problème sur les fractions en CM2"></label>
          <label class="field">Le besoin et ce que j'ai fait *<textarea name="resume" required maxlength="3000" rows="4" placeholder="Quelle tâche vous prenait du temps ? Qu'avez-vous réalisé avec l'IA ?"></textarea></label>
          <label class="field">Prompt principal utilisé<textarea name="prompt" maxlength="4000" rows="4" placeholder="Collez le prompt, sans aucune donnée personnelle."></textarea></label>
          <label class="field">Ce que j'ai décidé ou modifié<textarea name="decision" maxlength="2000" rows="3" placeholder="Ce que vous avez gardé, corrigé, refusé, et pourquoi."></textarea></label>
          <label class="field">Test en classe (facultatif)<textarea name="test" maxlength="2000" rows="3" placeholder="Comment les élèves ont réagi, ce que vous changeriez."></textarea></label>
          <div class="grid g3"><label class="field">Temps gagné (estimation)<select name="gain">${GAINS.map(g=>`<option>${g}</option>`).join("")}</select></label><label class="field">Outil d'IA utilisé<input name="outil" maxlength="80" placeholder="Claude, Le Chat, ChatGPT…"></label><label class="field">Lien (facultatif)<input name="lien" type="url" maxlength="500" placeholder="https://…"></label></div>
          <label class="field">Fichier (facultatif, ${10} Mo maximum : PDF, image, document, HTML…)<input name="fichier" type="file" accept=".pdf,.png,.jpg,.jpeg,.gif,.webp,.doc,.docx,.odt,.ppt,.pptx,.odp,.xls,.xlsx,.ods,.html,.txt,.mp3,.m4a"></label>
          <input name="site_web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
          <label class="row" style="align-items:flex-start;gap:10px;font-weight:400"><input type="checkbox" name="rgpd" style="width:22px;height:22px;flex:none;margin-top:2px"> <span><b>J'atteste</b> que mon dépôt ne contient aucune donnée personnelle d'élève (nom, photo, voix, copie ou résultat identifiable, santé, famille) ni document dont je n'ai pas les droits. *</span></label>
          <label class="row" style="align-items:flex-start;gap:10px;font-weight:400"><input type="checkbox" name="publication" style="width:22px;height:22px;flex:none;margin-top:2px"> <span><b>J'accepte</b> que mon travail, mon nom affiché et mon établissement soient publiés sur ce site de formation et conservés dans le Google Drive du formateur. *</span></label>
          <label class="row" style="align-items:flex-start;gap:10px;font-weight:400"><input type="checkbox" name="licence" checked style="width:22px;height:22px;flex:none;margin-top:2px"> <span>Je partage mon travail sous licence <b>CC BY-NC-SA 4.0</b> : les collègues peuvent le réutiliser et l'adapter, en me citant, sans usage commercial.</span></label>
          <div class="row"><button class="btn s" type="submit" id="dp-go" ${actif?"":"disabled"}>Envoyer mon travail</button><button class="btn o" type="button" id="dp-dl">Télécharger ma fiche</button><button class="btn o sm" type="button" id="dp-rz">Effacer le brouillon</button></div>
          <div id="dp-msg" role="status" aria-live="polite"></div>
        </form>
        <details class="blk" style="margin-top:22px"><summary><b>Protection des données : ce que devient votre dépôt</b></summary>
          <ul class="small"><li><b>Finalité</b> : partager les travaux réalisés dans le cadre de la formation « L'IA au service de l'enseignant » (réseau AEFE, zones ZECO et ZESE).</li><li><b>Données</b> : celles que vous saisissez. Le courriel est facultatif et n'est jamais publié.</li><li><b>Où</b> : une feuille de suivi et un dossier dans le Google Drive du formateur ; le fichier joint est accessible par lien pour être consulté depuis la galerie.</li><li><b>Publication</b> : nom affiché, établissement et travail apparaissent dans la galerie du site.</li><li><b>Durée</b> : jusqu'à la fin de l'année scolaire 2026-2027, sauf demande de retrait plus tôt.</li><li><b>Vos droits</b> : accès, rectification, retrait à tout moment, ${C().contact ? `en écrivant à ${esc(C().contact)}` : "en le demandant au formateur"}.</li></ul>
          <p class="small mute">Le brouillon du formulaire est gardé uniquement dans votre navigateur tant que vous ne l'envoyez pas.</p></details>
        ${REGLES.replace('class="grid g2"','class="grid g2" style="margin-top:18px"')}
      </div></section>`; },
    init(){ const f = IA.$("#dp"), msg = IA.$("#dp-msg"), B = IA.store.get("depot-brouillon", {});
      CHAMPS.forEach(k => { if (B[k] && f[k] && !(k === "projet" && f[k].value)) f[k].value = B[k]; });
      const lire = () => { const d = {}; CHAMPS.forEach(k => d[k] = f[k].value.trim()); ["rgpd","publication","licence"].forEach(k => d[k] = f[k].checked); d.site_web = f.site_web.value; return d; };
      f.addEventListener("input", () => { const d = lire(); delete d.rgpd; delete d.publication; IA.store.set("depot-brouillon", d); });
      IA.$("#dp-rz").onclick = () => { IA.store.set("depot-brouillon", {}); IA.store.set("depot-projet", ""); f.reset(); msg.innerHTML = ""; IA.toast("Brouillon effacé"); };
      IA.$("#dp-dl").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([fichierTexte(lire())], {type:"text/plain;charset=utf-8"})); a.download = "fiche-depot-ia.txt"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
      const dire = (t, c) => msg.innerHTML = `<p class="callout ${c||""}">${t}</p>`;
      f.addEventListener("submit", async ev => { ev.preventDefault(); const url = https(C().depotUrl); if (!url) return;
        const d = lire(), manque = [["nom","le nom affiché"],["niv","le niveau"],["projet","le projet"],["titre","le titre"],["resume","le besoin et ce que vous avez fait"]].filter(([k]) => !d[k]).map(x => x[1]);
        if (manque.length) return dire("Il manque : " + manque.join(", ") + ".", "y");
        if (!d.rgpd || !d.publication) return dire("Merci de cocher les deux engagements marqués d'un astérisque.", "y");
        if (d.lien && !https(d.lien)) return dire("Le lien doit commencer par https://", "y");
        const file = f.fichier.files[0];
        if (file && file.size > 10*1024*1024) return dire("Le fichier dépasse 10 Mo. Déposez-le dans votre propre Drive et indiquez le lien de partage.", "y");
        const btn = IA.$("#dp-go"); btn.disabled = true; btn.textContent = "Envoi en cours…";
        try {
          if (file) d.fichier = await new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok({nom:file.name, type:file.type, data:String(r.result).split(",")[1]}); r.onerror = ko; r.readAsDataURL(file); });
          let rep = null;
          try { const r = await fetch(url, {method:"POST", body:JSON.stringify(d)}); rep = await r.json(); }
          catch (e) { await fetch(url, {method:"POST", mode:"no-cors", body:JSON.stringify(d)}); rep = {ok:true, aveugle:true}; }
          if (rep && rep.ok) { IA.store.set("depot-brouillon", {}); IA.store.set("depot-projet", ""); sessionStorage.removeItem("iaprof-travaux"); f.reset();
            dire(`<b>Merci, votre travail est envoyé.</b> ${rep.aveugle ? "Il apparaîtra dans la galerie dans quelques minutes." : rep.publie === false ? "Il apparaîtra dans la galerie après validation par le formateur." : "Il est déjà visible dans la galerie."} <a href="#travaux">Voir la galerie des travaux</a>`, "b"); }
          else dire("L'envoi n'a pas abouti : " + esc((rep && rep.erreur) || "erreur inconnue") + ". Téléchargez votre fiche pour ne rien perdre.", "y");
        } catch (e) { dire("L'envoi n'a pas abouti (connexion ou fichier). Téléchargez votre fiche pour ne rien perdre, et réessayez.", "y"); }
        btn.disabled = false; btn.textContent = "Envoyer mon travail"; });
    }
  };

  /* ---------- Galerie des travaux ---------- */
  const EXEMPLES = [
    {id:"ex1", date:"2026-12-07", nom:"Exemple fictif", etab:"LFI Marie-Curie de Valmont", disc:"Mathématiques", niv:"Cycle 3", projet:"Une même activité en trois niveaux", titre:"Problèmes de fractions en trois versions (CM2)", resume:"Je préparais chaque semaine trois fiches de problèmes. Avec l'IA, j'ai obtenu une première trame en trois versions, que j'ai beaucoup retouchée.", prompt:"Je suis enseignant en CM2, en mathématiques. Objectif : résoudre des problèmes de partage avec des fractions…", decision:"J'ai supprimé les aides qui donnaient la réponse et remplacé les contextes par des situations du pays d'accueil.", test:"Les élèves ont choisi librement leur version ; plusieurs sont passés à la version suivante.", gain:"1 à 3 heures", outil:"Claude", fichier:"", mime:"", lien:"", licence:"CC BY-NC-SA 4.0"},
    {id:"ex2", date:"2026-12-07", nom:"Exemple fictif", etab:"LFI Marie-Curie de Valmont", disc:"Anglais", niv:"Cycle 4", projet:"Ma banque de commentaires de correction", titre:"Banque de commentaires pour l'expression écrite en 4e", resume:"Quatre critères, trois niveaux, deux commentaires par case, réécrits avec mes mots.", prompt:"Je corrige des productions écrites d'élèves de 4e en anglais. Mes critères sont…", decision:"J'ai gardé 24 commentaires sur 48 et ajouté un conseil en anglais simple.", test:"", gain:"30 minutes à 1 heure", outil:"Le Chat", fichier:"", mime:"", lien:"", licence:"CC BY-NC-SA 4.0"}
  ];
  const carte = (t, demo) => { const id = driveId(t.fichier), img = id && /^image\/|pdf/.test(t.mime||"");
    return `<details class="card" style="padding:0;overflow:hidden;border-top:6px solid #1f4bff"><summary style="cursor:pointer;list-style:none">${img?`<img src="https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w600" alt="" loading="lazy" style="width:100%;height:170px;object-fit:cover;display:block;background:var(--bg2)" onerror="this.remove()">`:""}<div style="padding:16px"><span class="row" style="gap:6px"><span class="chip">${esc(t.niv)}</span>${t.disc?`<span class="chip">${esc(t.disc)}</span>`:""}${demo?'<span class="chip ex">Exemple fictif</span>':""}</span><h3 style="margin:8px 0 4px">${esc(t.titre)}</h3><p class="small mute" style="margin:0">${esc(t.nom)}${t.etab?" · "+esc(t.etab):""}</p><p class="small" style="margin:6px 0 0"><b>Projet :</b> ${esc(t.projet)}${t.gain&&t.gain!=="Pas encore mesuré"?` · <b>Gain :</b> ${esc(t.gain)}`:""}</p><span class="go small">Lire la fiche ▾</span></div></summary>
      <div style="padding:0 16px 16px"><p>${esc(t.resume)}</p>${t.prompt?IA.prompt(t.prompt,"Prompt utilisé"):""}${t.decision?`<p style="margin-top:10px"><b>Ce que l'enseignant a décidé :</b> ${esc(t.decision)}</p>`:""}${t.test?`<p><b>Test en classe :</b> ${esc(t.test)}</p>`:""}
      <p class="small mute">${t.outil?"Outil : "+esc(t.outil)+" · ":""}${esc(t.licence||"")}${t.date?" · "+esc(t.date):""}</p><div class="row">${https(t.fichier)?`<a class="btn sm s" href="${esc(t.fichier)}" target="_blank" rel="noopener">Ouvrir le fichier</a>`:""}${https(t.lien)?`<a class="btn sm o" href="${esc(t.lien)}" target="_blank" rel="noopener">Ouvrir le lien</a>`:""}</div></div></details>`; };

  V.travaux = {
    html:()=>`${IA.head("Travaux des collègues", "Les projets réalisés par les enseignants du réseau : des besoins réels, des prompts, des productions et surtout des choix professionnels. Inspirez-vous, réutilisez, adaptez.", "#1f4bff", `<a class="chip" href="#depot" style="text-decoration:none">+ Déposer mon travail</a>`)}
      <section class="band"><div class="in"><div class="grid g3" style="margin-bottom:14px"><label class="field">Rechercher<input id="tr-q" placeholder="fractions, allophone, grille…"></label><label class="field">Projet<select id="tr-p"><option value="">Tous les projets</option>${IA.PROJETS.map(p=>`<option>${esc(p.titre)}</option>`).join("")}</select></label><label class="field">Niveau<select id="tr-n"><option value="">Tous les niveaux</option>${NIVEAUX.map(n=>`<option>${n}</option>`).join("")}</select></label></div>
      <p id="tr-s" class="small mute">Chargement…</p><div class="grid" id="tr-l" style="align-items:start;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr))"></div></div></section>`,
    init(){ let L = [], demo = false;
      const pp = IA.store.get("travaux-projet", ""); if (pp) { IA.$("#tr-p").value = pp; IA.store.set("travaux-projet", ""); }
      const norm = s => String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      const draw = () => { const q = norm(IA.$("#tr-q").value), p = IA.$("#tr-p").value, n = IA.$("#tr-n").value;
        const R = L.filter(t => (!p || t.projet === p) && (!n || t.niv === n) && (!q || norm([t.titre,t.resume,t.disc,t.projet,t.nom,t.etab,t.prompt].join(" ")).includes(q)));
        IA.$("#tr-s").innerHTML = demo ? `<span class="callout y" style="display:block">${https(C().depotUrl) ? "La galerie n'a pas pu être chargée (connexion, ou page ouverte hors ligne)." : "Le dépôt n'est pas encore activé par le formateur."} En attendant, voici deux exemples fictifs pour montrer à quoi ressemblera un dépôt.</span>` : `${R.length} ${R.length>1?"travaux":"travail"} sur ${L.length}`;
        IA.$("#tr-l").innerHTML = R.length ? R.map(t => carte(t, demo)).join("") : `<p class="empty">Aucun travail ne correspond. <a href="#depot">Soyez le premier à déposer !</a></p>`; };
      ["#tr-q","#tr-p","#tr-n"].forEach(s => IA.$(s).addEventListener("input", draw));
      const url = https(C().depotUrl); const cache = sessionStorage.getItem("iaprof-travaux");
      if (!url) { L = EXEMPLES; demo = true; return draw(); }
      if (cache) { try { L = JSON.parse(cache); draw(); } catch(e){} }
      fetch(url + (url.includes("?") ? "&" : "?") + "action=liste").then(r => r.json()).then(j => { if (!j.ok) throw new Error(j.erreur); L = j.travaux || []; demo = false; try { sessionStorage.setItem("iaprof-travaux", JSON.stringify(L)); } catch(e){} draw(); })
        .catch(() => { if (!cache) { L = EXEMPLES; demo = true; draw(); } });
    }
  };

  /* ---------- Espace formateur : installation et prompt de synthèse ---------- */
  const PROMPT_SITE = `Tu as accès à mon Google Drive. Je suis formateur (EF2D, réseau AEFE, zones ZECO et ZESE). Des enseignants ont déposé leurs travaux réalisés avec l'IA dans le cadre de ma formation « L'IA au service de l'enseignant ».

1. Ouvre la feuille de calcul « IA prof - Dépôts des travaux » (dossier du même nom). Ne retiens que les lignes dont le statut est « publié ».
2. Ne reprends jamais la colonne « Courriel (non publié) ».
3. Pour chaque dépôt, lis aussi le fichier joint (colonne « Fichier ») quand il est lisible, pour en résumer le contenu en trois lignes.
4. Contrôle chaque dépôt : s'il contient une donnée personnelle d'élève (nom, prénom, photo, résultat identifiable, santé, famille) ou un contenu inapproprié, exclus-le et signale-le-moi à la fin, sans recopier la donnée.
5. Crée un site web complet en un seul fichier HTML (CSS et JavaScript inclus, aucune ressource externe sauf les liens vers les fichiers Drive), intitulé « Recueil des projets IA des enseignants du réseau », avec :
   - un accueil qui présente la démarche et des chiffres clés (nombre de travaux, de projets, de niveaux, d'établissements, temps gagné déclaré) ;
   - les travaux regroupés par projet, avec des filtres par niveau, discipline et projet, et une recherche ;
   - pour chaque travail une fiche : titre, auteur affiché, établissement, besoin, résumé du fichier, prompt (avec un bouton Copier), décisions de l'enseignant, test en classe, temps gagné, lien vers le fichier, licence ;
   - une page « Ce que nous apprenons » : 5 enseignements transversaux, les 5 prompts les plus réutilisables, les points de vigilance qui reviennent, et des pistes pour la suite ;
   - le principe « l'IA enrichit, l'enseignant décide » rappelé en pied de page, avec la mention « Formation conçue par Fehmi KLABI, EF2D Technologie et SNT ».
   Style moderne, clair, coloré, lisible sur téléphone, accessible (contrastes, navigation au clavier).
6. Termine par la liste des dépôts exclus et la raison, et par ce que tu n'as pas pu lire.`;

  const PROMPT_SYNTHESE = `Tu as accès à mon Google Drive. À partir de la feuille « IA prof - Dépôts des travaux » (lignes au statut « publié » uniquement, sans jamais utiliser la colonne courriel), prépare la restitution de 15 minutes de ma prochaine session de formation : 5 diapositives (titre, 3 points, une citation d'enseignant), les 3 travaux les plus inspirants et pourquoi, les besoins chronophages qui reviennent le plus, et 3 questions à poser aux participants.`;

  V["projets-admin"] = {
    noNext:true,
    html:()=>`${IA.head("Espace formateur : brancher le dépôt sur votre Drive", "Le site est statique : pour recevoir les travaux, il s'appuie sur un petit script Google (Apps Script) installé dans votre compte. Il range chaque dépôt dans un dossier de votre Drive, le note dans une feuille de suivi, et renvoie au site la liste des travaux publiés.", "#16133a")}
      <section class="band"><div class="in"><h2>Installer en 10 minutes</h2><div class="grid" style="gap:10px">${[
        "Ouvrez <a href=\"https://script.google.com\" target=\"_blank\" rel=\"noopener\">script.google.com</a> avec le compte Google qui doit recevoir les travaux, puis « Nouveau projet ». Nommez-le « IA prof dépôts ».",
        "Effacez le contenu de l'éditeur et collez le code ci-dessous (bouton Copier). Enregistrez.",
        "En haut, choisissez la fonction <b>installer</b> puis <b>Exécuter</b>. Autorisez l'accès à Drive et Sheets (écran « Google n'a pas validé cette application » : Paramètres avancés, puis Accéder). Le journal affiche l'adresse du dossier et de la feuille de suivi.",
        "<b>Déployer › Nouveau déploiement</b>, type <b>Application Web</b>. Exécuter en tant que : <b>moi</b>. Qui a accès : <b>Tout le monde</b>. Déployer, puis copiez l'URL qui se termine par <code>/exec</code>.",
        "Donnez-moi cette URL : je l'inscris dans le fichier <code>assets/config.js</code> du site et je republie. Le formulaire et la galerie s'activent aussitôt.",
        "Pour modérer : dans la feuille de suivi, la colonne <b>Statut</b> vaut « publié », « en attente » ou « masqué ». Passez un dépôt à « masqué » pour le retirer du site. Pour tout valider avant publication, mettez <code>PUBLICATION_AUTOMATIQUE = false</code> dans le script puis redéployez (Gérer les déploiements › Modifier › Nouvelle version)."
      ].map((e,i)=>`<div class="blk"><h4><em>${i+1}</em><span style="font-weight:400">${e}</span></h4></div>`).join("")}</div>
      <p class="callout ${https(C().depotUrl)?"b":"y"} small" style="margin-top:14px">${https(C().depotUrl)?"Le dépôt est branché sur ce site.":"Le dépôt n'est pas encore branché : le formulaire permet seulement de télécharger la fiche, et la galerie montre des exemples fictifs."}</p>
      <h2 style="margin-top:24px">Le code à coller</h2><div style="max-height:420px;overflow:auto;border-radius:14px">${IA.prompt(IA.APPS_SCRIPT||"", "Code Apps Script (Code.gs)")}</div></div></section>
      <section class="band alt"><div class="in"><h2>Le prompt pour créer un site à partir du Drive</h2><p>À coller dans Claude (avec le connecteur Google Drive activé) quand les dépôts sont arrivés : il lit la feuille de suivi et les fichiers, écarte ce qui pose problème, et crée un site de restitution.</p>${IA.prompt(PROMPT_SITE, "Prompt : recueil des projets")}
        <h3 style="margin-top:20px">Variante : préparer la restitution en formation</h3>${IA.prompt(PROMPT_SYNTHESE, "Prompt : restitution")}</div></section>
      <section class="band"><div class="in"><h2>Points de vigilance</h2><ul><li><b>Données personnelles</b> : les enseignants attestent qu'il n'y a aucune donnée d'élève, mais un contrôle reste nécessaire. Masquez tout dépôt douteux.</li><li><b>Partage des fichiers</b> : chaque fichier déposé est lisible par toute personne qui a le lien, pour être consulté depuis la galerie. Avec un compte académique ou d'établissement, ce partage peut être bloqué : un compte Google personnel dédié à la formation est plus simple.</li><li><b>RGPD</b> : le texte d'information du formulaire (finalité, durée, droits) est une proposition à faire valider, par exemple par le DPO de l'AEFE.</li><li><b>Quotas Google</b> : largement suffisants pour une formation (fichiers de 10 Mo maximum).</li></ul></div></section>`
  };
}
