/* Laboratoires : générateur d'idées, SCAMPER, six chapeaux, atelier de prompt, pseudonymiseur local. Rien n'est envoyé. */
window.IA = window.IA || {};
{
  const IA = window.IA, esc = IA.esc;
  const pick = a => a[Math.floor(Math.random()*a.length)];
  IA.LABS = {};

  /* ---------- Outils communs : niveaux, disciplines, construction des prompts ---------- */
  const CYN = {C1:"cycle 1 (maternelle)",C2:"cycle 2 (CP, CE1, CE2)",C3:"cycle 3 (CM1, CM2, 6e)",C4:"cycle 4 (5e, 4e, 3e)","2de":"seconde",CT:"cycle terminal (1re, terminale)"};
  const DISC = {
    C1:["Langage oral","Entrer dans l'écrit","Premiers outils mathématiques","Explorer le monde","Activités physiques","Activités artistiques"],
    C2:["Français","Mathématiques","Questionner le monde","Langues vivantes","Arts plastiques","Éducation musicale","EPS","EMC"],
    C3:["Français","Mathématiques","Sciences et technologie","Histoire-géographie","Langues vivantes","Arts plastiques","Éducation musicale","EPS","EMC"],
    C4:["Français","Mathématiques","SVT","Physique-chimie","Technologie","Histoire-géographie","Langues vivantes","Arts plastiques","Éducation musicale","EPS","EMC"],
    "2de":["Français","Mathématiques","SVT","Physique-chimie","SES","SNT","Histoire-géographie","Langues vivantes","EPS","EMC"],
    CT:["Philosophie","Français (1re)","Mathématiques","Enseignement scientifique","SVT","Physique-chimie","SES","NSI","HGGSP","Histoire-géographie","Langues vivantes","EPS","EMC"]};
  const NOTION = {C1:"les saisons",C2:"le cycle de l'eau",C3:"le cycle de l'eau",C4:"le cycle de l'eau","2de":"le cycle de l'eau",CT:"le cycle de l'eau"};
  const DUREE = c => c==="C1" ? 25 : c==="C2" ? 45 : 55;
  const PRIM = c => ["C1","C2","C3"].includes(c);
  const IA_ELEVES = c => PRIM(c) ? "Les élèves n'utilisent pas d'IA : c'est moi qui l'utilise pour préparer (cadre d'usage de l'IA en éducation)." : "Les élèves n'utilisent pas d'IA pendant cette séance, sauf si je le précise.";
  const selCycle = (id, v) => `<label class="field">Niveau<select id="${id}">${Object.entries(CYN).map(([k,n])=>`<option value="${k}" ${k===v?"selected":""}>${n}</option>`).join("")}</select></label>`;
  const selDisc = (id, c, v) => `<label class="field">Discipline<select id="${id}">${DISC[c].map(d=>`<option ${d===v?"selected":""}>${d}</option>`).join("")}</select></label>`;
  const linkDisc = (el, ci, di) => el.querySelector("#"+ci).addEventListener("change", () => { const c = el.querySelector("#"+ci).value, d = el.querySelector("#"+di); const old = d.value; d.outerHTML = selDisc(di, c, old).replace(/^<label class="field">Discipline/,"").replace(/<\/label>$/,""); });
  /* Un prompt lisible par l'IA comme par l'enseignant : rôle, contexte, demande, format de réponse, règles. */
  const P = o => [o.role, "", "CONTEXTE", ...o.ctx.filter(Boolean).map(x=>"- "+x), "", "CE QUE JE TE DEMANDE", o.demande, "", "PRÉSENTE TA RÉPONSE AINSI", ...o.format.map((x,i)=>`${i+1}. ${x}`), "", "RÈGLES", ...o.regles.filter(Boolean).map(x=>"- "+x)].join("\n");
  const REGLES = c => [IA_ELEVES(c), "Respecte les programmes en vigueur. Si tu n'es pas sûr d'un point du programme ou d'un fait, dis-le clairement.", "Sois concret : des consignes, des exemples, des durées. Pas de généralités.", "Aucune donnée personnelle d'élève."];
  IA.LABHELP = {CYN, DISC, NOTION, DUREE, PRIM, P, REGLES, selCycle, selDisc, linkDisc};

  /* ---------- Générateur d'idées pédagogiques ---------- */
  const FORMATS = [
    ["une enquête","les élèves reçoivent des indices et reconstituent une explication",["C1","C2","C3","C4","2de","CT"]],
    ["un escape game","trois ou quatre énigmes à résoudre en équipe, chacune mobilisant la notion",["C2","C3","C4","2de","CT"]],
    ["un procès fictif","accusation, défense, témoins et jury examinent une question",["C3","C4","2de","CT"]],
    ["une mission","l'équipe doit résoudre une suite de problèmes pour réussir sa mission",["C1","C2","C3","C4","2de"]],
    ["une émission de radio","les élèves préparent et enregistrent une courte chronique",["C2","C3","C4","2de","CT"]],
    ["un musée de classe","chaque groupe conçoit une salle et la fait visiter",["C2","C3","C4","2de"]],
    ["un défi en équipes","des épreuves courtes, chronométrées, avec des règles du jeu",["C1","C2","C3","C4","2de","CT"]],
    ["un jeu de rôle","chaque élève incarne un personnage qui a un objectif",["C1","C2","C3","C4","2de","CT"]],
    ["une démarche d'investigation","question, hypothèses, expérience, conclusion",["C1","C2","C3","C4","2de","CT"]],
    ["un concours d'inventions","concevoir, fabriquer et présenter une solution à un problème",["C2","C3","C4","2de"]],
    ["une chasse au trésor","des énigmes dispersées dans la classe ou la cour",["C1","C2","C3"]],
    ["un jeu de société","les élèves jouent, puis inventent une règle supplémentaire",["C1","C2","C3","C4"]],
    ["une correspondance","écrire à un personnage, un expert ou une classe d'un autre établissement du réseau",["C2","C3","C4","2de","CT"]],
    ["un débat réglé","des rôles, des arguments préparés, un temps de synthèse",["C3","C4","2de","CT"]]];
  const TWISTS = ["en partant d'un objet mystère posé sur la table","en partant d'une erreur volontaire à repérer","en partant des questions des élèves","du point de vue d'un objet ou d'un animal","avec un personnage historique comme guide","en utilisant les langues parlées par les élèves de la classe","en inversant les rôles : les élèves expliquent à l'enseignant","avec une fin ouverte à imaginer","en reliant deux disciplines"];
  const INTENTS = {intro:"introduire une notion nouvelle",diff:"différencier pour une classe hétérogène",eval:"évaluer sans stress",motiv:"motiver et engager les élèves",coop:"faire coopérer les élèves",crea:"développer la créativité des élèves",meta:"développer la métacognition",reme:"remédier à une difficulté repérée"};
  const ROLE = c => PRIM(c) ? "L'IA est utilisée par l'enseignant seul, pour concevoir la séance ; les élèves n'utilisent pas d'IA générative (cadre d'usage)."
    : c==="C4" ? "L'IA sert d'abord à l'enseignant ; un usage par les élèves n'est envisageable qu'à partir de la 4e, encadré et expliqué."
    : "L'IA peut être utilisée par les élèves en classe, de façon encadrée et explicitée, après un temps de travail personnel sans IA.";

  IA.LABS.gen = {
    html:()=>`<div class="grid g3">${selCycle("ge-c","C3")}${selDisc("ge-d","C3","Sciences et technologie")}<label class="field">Notion ou thème précis<input id="ge-n" value="le cycle de l'eau"></label></div>
      <div class="grid g3" style="margin-top:10px"><label class="field">Intention<select id="ge-i">${Object.entries(INTENTS).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></label>
      <label class="field">Format<select id="ge-f"><option value="">Laisser l'IA proposer trois idées</option>${FORMATS.map((f,i)=>`<option value="${i}">${f[0]}</option>`).join("")}</select></label>
      <label class="field">Contrainte créative<select id="ge-t"><option value="">Aucune</option>${TWISTS.map((t,i)=>`<option value="${i}">${t}</option>`).join("")}</select></label></div>
      <div class="row" style="margin:12px 0"><button class="btn r" id="ge-x" type="button">Surprends-moi (format et contrainte au hasard)</button></div>
      <div id="ge-o"></div>`,
    init(el){
      const $ = s => el.querySelector(s);
      const fOK = () => { const c = $("#ge-c").value; [...$("#ge-f").options].forEach(o => { if (o.value) o.disabled = !FORMATS[+o.value][2].includes(c); }); if ($("#ge-f").value && FORMATS[+$("#ge-f").value] && !FORMATS[+$("#ge-f").value][2].includes(c)) $("#ge-f").value = ""; };
      const go = () => { const c = $("#ge-c").value, d = $("#ge-d").value, i = $("#ge-i").value, n = $("#ge-n").value.trim() || "(précisez la notion)";
        const f = $("#ge-f").value ? FORMATS[+$("#ge-f").value] : null, t = $("#ge-t").value ? TWISTS[+$("#ge-t").value] : null;
        const prompt = P({role:`Tu es conseiller pédagogique, spécialiste de la didactique de la discipline « ${d} » et des programmes français en vigueur.`,
          ctx:[`Niveau : ${CYN[c]}, dans un établissement français à l'étranger. Classe hétérogène, avec des élèves allophones.`, `Discipline : ${d}. Notion travaillée : ${n}.`, `Intention pédagogique principale : ${INTENTS[i]}.`, `Durée de la séance : ${DUREE(c)} minutes.`,
            f ? `Format imposé : ${f[0]} (${f[1]}).` : null, t ? `Contrainte créative à intégrer : ${t}.` : null],
          demande: f ? `Conçois une séance originale mais réaliste qui prend cette forme : ${f[0]}${t?`, ${t}`:""}. L'originalité doit servir l'apprentissage de la notion, pas seulement l'ambiance.`
            : `Propose d'abord trois idées de séance très différentes (par exemple un jeu, une enquête, un défi ou une création), en trois lignes chacune${t?`, qui intègrent toutes la contrainte : ${t}`:""}. Puis développe entièrement celle qui sert le mieux l'intention pédagogique, et dis pourquoi tu la choisis.`,
          format:["L'objectif d'apprentissage en une phrase, et le lien avec le programme du cycle.","Le déroulé minuté, sous forme de tableau : phase, durée, ce que fait l'enseignant, ce que font les élèves.","Le matériel à préparer (simple, disponible dans une classe ordinaire).","La consigne donnée aux élèves, mot pour mot, en phrases courtes adaptées à leur âge.","La différenciation : une aide pour les élèves en difficulté ou allophones, un prolongement pour les plus rapides.","Les erreurs ou obstacles prévisibles, et comment y réagir.","Comment je vérifie, en fin de séance, ce que chaque élève a appris."],
          regles:REGLES(c)});
        const titre = f ? `${f[0].charAt(0).toUpperCase()+f[0].slice(1)} sur ${n}${t?`, ${t}`:""}` : `Trois idées de séance sur ${n}${t?`, ${t}`:""}`;
        const sim = IA.IDEES.filter(x => x.cy.includes(c) && (x.d === d || x.k.toLowerCase().includes(INTENTS[i].split(" ")[0]))).slice(0,3);
        $("#ge-o").innerHTML = `<div class="grid g2"><div class="lab" style="border-color:var(--rose)"><p class="kick">Votre demande</p><h3>${esc(titre)}</h3><p>${esc(CYN[c])} · ${esc(d)} · ${DUREE(c)} minutes. Intention : ${esc(INTENTS[i])}.${f?` ${esc(f[1].charAt(0).toUpperCase()+f[1].slice(1))}.`:" L'IA propose trois pistes contrastées, puis développe la meilleure."}</p><p class="callout y small"><b>Place de l'IA :</b> ${ROLE(c)}</p><p class="small">Après la réponse, relancez : « Qu'est-ce qui pourrait ne pas fonctionner avec mes élèves ? », puis décidez ce que vous gardez.</p>${sim.length?`<p class="small"><b>Dans la galerie, des idées proches :</b> ${sim.map(s=>`<a href="#idee-${s.id}">${esc(s.t)}</a>`).join(" · ")}</p>`:""}</div><div>${IA.prompt(prompt,"Prompt à copier dans votre IA")}</div></div>`; };
      linkDisc(el, "ge-c", "ge-d");
      $("#ge-c").addEventListener("change", () => { const c = $("#ge-c").value; if ([...Object.values(NOTION)].includes($("#ge-n").value)) $("#ge-n").value = NOTION[c]; fOK(); go(); });
      el.addEventListener("change", e => { if (e.target.matches("select,input")) go(); });
      $("#ge-n").addEventListener("input", go);
      $("#ge-x").onclick = () => { const c = $("#ge-c").value, ok = FORMATS.map((f,i)=>[f,i]).filter(x => x[0][2].includes(c)); $("#ge-f").value = String(pick(ok)[1]); $("#ge-t").value = String(pick(TWISTS.map((x,i)=>i).filter(i => !(c==="C1" && /historique|deux disciplines/.test(TWISTS[i]))))); go(); };
      fOK(); go();
    }
  };

  /* ---------- SCAMPER ---------- */
  const SC=[["S","Substituer","Que pourrait-on remplacer : le support, le lieu, le rôle de l'enseignant, l'outil ?","Remplacer la fiche d'exercices par une enquête où chaque exercice est un indice."],
    ["C","Combiner","Avec quelle autre discipline, quel événement, quel outil combiner la séance ?","Combiner la séance avec l'EPS : chaque bonne réponse fait avancer l'équipe sur un parcours."],
    ["A","Adapter","Quelle pratique d'un autre domaine (sport, jeu vidéo, cuisine, théâtre) pourrait-on adapter ?","Adapter le format d'une émission de cuisine : les élèves « présentent la recette » de la méthode."],
    ["M","Modifier","Que pourrait-on agrandir, réduire, accélérer, ralentir, rendre visible ?","Réduire la séance à 3 défis de 5 minutes avec un minuteur géant."],
    ["P","Proposer d'autres usages","À quoi d'autre pourrait servir la production des élèves ?","La production devient un tutoriel pour la classe de l'année suivante."],
    ["E","Éliminer","Que se passe-t-il si l'on supprime la consigne écrite, le cahier, la correction collective ?","Supprimer la consigne : les élèves doivent deviner l'objectif à partir d'un objet mystère."],
    ["R","Réorganiser","Et si l'on commençait par la fin, si les élèves corrigeaient avant de faire ?","Commencer par l'évaluation : les élèves corrigent une copie fictive avant de s'entraîner."]];
  IA.LABS.scamper = {
    html:()=>`<div class="grid g3">${selCycle("sc-c","C3")}${selDisc("sc-d","C3","Mathématiques")}<label class="field">Objectif d'apprentissage<input id="sc-o2" value="Comparer et ranger des fractions simples"></label></div>
      <label class="field" style="margin-top:10px">Votre séance habituelle, décrite en deux ou trois phrases<textarea id="sc-s" rows="3">Je présente la règle au tableau avec deux exemples. Les élèves font ensuite une fiche de 10 exercices d'application en autonomie. On corrige collectivement au tableau en fin de séance.</textarea></label>
      <div class="grid g4" id="sc-o" style="margin-top:14px"></div><div id="sc-p" style="margin-top:14px"></div>`,
    init(el){const $=s=>el.querySelector(s);
      $("#sc-o").innerHTML=SC.map(x=>`<div class="card"><b class="count" style="color:var(--rose)">${x[0]}</b> <b>${x[1]}</b><p class="small">${x[2]}</p><p class="small mute"><i>Exemple :</i> ${x[3]}</p></div>`).join("");
      const up=()=>{const c=$("#sc-c").value;$("#sc-p").innerHTML=IA.prompt(P({role:"Tu es conseiller pédagogique et tu maîtrises la méthode de créativité SCAMPER.",
        ctx:[`Niveau : ${CYN[c]}. Discipline : ${$("#sc-d").value}.`,`Objectif d'apprentissage (à ne pas changer) : ${$("#sc-o2").value}.`,`Ma séance habituelle : ${$("#sc-s").value}`,`Durée : ${DUREE(c)} minutes, classe hétérogène avec des élèves allophones.`],
        demande:"Transforme cette séance avec la méthode SCAMPER. Pour chacune des sept lettres, propose une transformation concrète, réalisable avec les moyens d'une classe ordinaire, et différente des autres. Puis choisis les deux transformations qui ont le plus de chances d'améliorer réellement les apprentissages (et pas seulement l'ambiance), et développe-les.",
        format:["Un tableau de sept lignes : lettre, transformation proposée (2 phrases), ce que l'élève fait de plus qu'avant.","Les deux transformations retenues, avec pour chacune : pourquoi elle sert l'objectif, le nouveau déroulé minuté, le matériel, la consigne aux élèves mot pour mot.","Un risque à anticiper pour chacune."],
        regles:REGLES(c)}),"Prompt SCAMPER à copier");};
      linkDisc(el,"sc-c","sc-d");el.addEventListener("input",up);el.addEventListener("change",up);up();}
  };

  /* ---------- Six chapeaux ---------- */
  const HATS=[["Blanc","#ffffff","Les faits","Que sait-on ? Quelles données ?"],["Rouge","#ff4d4d","Les émotions","Qu'est-ce que je ressens ?"],["Noir","#16133a","Les risques","Qu'est-ce qui pourrait mal tourner ?"],["Jaune","#ffc533","Les avantages","Quels bénéfices ?"],["Vert","#11a36b","La créativité","Quelles idées nouvelles ?"],["Bleu","#1f4bff","L'organisation","Que décide-t-on ? Comment ?"]];
  IA.LABS.hats = {
    html:()=>`<div class="grid g3">${selCycle("ha-c","C4")}${selDisc("ha-d","C4","EMC")}<label class="field">Durée (minutes)<input id="ha-t" type="number" min="20" max="120" value="50"></label></div>
      <label class="field" style="margin-top:10px">Question à débattre avec la classe<input id="ha-q" value="Faut-il une semaine sans écrans au collège ?"></label><div class="hats" style="margin-top:14px">${HATS.map(h=>`<div class="hat" style="border-color:${h[1]==="#ffffff"?"var(--line)":h[1]}"><svg viewBox="0 0 60 30" width="60" aria-hidden="true"><path d="M8 24h44c0-4-6-6-10-6V8c0-3-4-5-12-5S18 5 18 8v10c-4 0-10 2-10 6z" fill="${h[1]}" stroke="#16133a" stroke-width="1.6"/></svg><b>${h[0]}</b>${h[2]}<br><span class="mute">${h[3]}</span></div>`).join("")}</div><div id="ha-p" style="margin-top:14px"></div>`,
    init(el){const $=s=>el.querySelector(s);const up=()=>{const c=$("#ha-c").value,t=+$("#ha-t").value||50;$("#ha-p").innerHTML=IA.prompt(P({role:"Tu es enseignant expérimenté en éducation au débat et tu maîtrises la méthode des six chapeaux de la réflexion d'Edward de Bono.",
        ctx:[`Niveau : ${CYN[c]}. Discipline : ${$("#ha-d").value}.`,`Question à débattre : « ${$("#ha-q").value} »`,`Durée totale : ${t} minutes, classe hétérogène avec des élèves allophones.`],
        demande:"Prépare une séance de débat où la classe examine la question en « portant » successivement les six chapeaux (blanc : faits ; rouge : émotions ; noir : risques ; jaune : avantages ; vert : idées nouvelles ; bleu : organisation et décision). Toute la classe porte le même chapeau en même temps.",
        format:[`Le déroulé minuté (total ${t} minutes) : ordre de passage des chapeaux, durée de chaque phase, modalité (oral, groupes, écrit).`,"Pour chaque chapeau : la consigne aux élèves mot pour mot, deux questions de relance, et un exemple de contribution d'élève de cet âge.","Les informations factuelles fiables à fournir pour le chapeau blanc, avec les points à vérifier.","Une aide pour les élèves allophones ou timides (amorces de phrases, étiquettes).","La trace écrite finale, rédigée par les élèves à partir du chapeau bleu."],
        regles:[...REGLES(c),"N'impose aucune conclusion : la décision appartient à la classe."]}),"Prompt « six chapeaux » à copier");};
      linkDisc(el,"ha-c","ha-d");el.addEventListener("input",up);el.addEventListener("change",up);up();}
  };

  /* ---------- Atelier de prompt et dialogue ---------- */
  const ING=[["role","Rôle","Tu es un conseiller pédagogique spécialiste de la différenciation en cycle 3."],["ctx","Contexte","Classe de CM2 de 26 élèves dans un établissement français à l'étranger, dont 6 élèves allophones."],["obj","Objectif","Comprendre et utiliser la proportionnalité dans des situations de la vie courante (recettes, prix)."],["tache","Tâche","Propose une séance de 50 minutes qui commence par une situation-problème."],["contr","Contraintes","Matériel simple, pas d'écran pour les élèves, trois niveaux d'aide, programme de cycle 3 en vigueur."],["format","Format attendu","Un tableau : phase, durée, rôle de l'enseignant, activité des élèves, différenciation. Puis la consigne élève mot pour mot."],["crit","Critères de qualité","Signale ce dont tu n'es pas sûr. Aucune donnée personnelle. Sois concret, sans généralités."]];
  const RELANCES=[["Clarifier","Reformule la consigne élève en phrases de moins de 12 mots, compréhensibles par un élève allophone."],["Approfondir","Quels sont les obstacles didactiques prévisibles dans ta proposition, et comment les anticiper ?"],["Différencier","Ajoute une version pour un élève qui a besoin de manipuler et une version pour un élève qui a déjà compris."],["Critiquer","Critique ta propre proposition selon la cohérence objectif-activité-évaluation. Qu'améliorerais-tu ?"],["Vérifier","Sur quelles affirmations de ta réponse as-tu un doute ? Donne-moi ce que je dois vérifier et où."],["Créativité","Propose une variante beaucoup plus originale, que je n'aurais probablement pas imaginée, avec le même objectif."],["Évaluer","Comment saurai-je, en fin de séance, que chaque élève a appris ? Propose 3 indicateurs observables."]];
  const LIB = {role:"", ctx:"CONTEXTE : ", obj:"OBJECTIF D'APPRENTISSAGE : ", tache:"CE QUE JE TE DEMANDE : ", contr:"CONTRAINTES : ", format:"PRÉSENTE TA RÉPONSE AINSI : ", crit:"RÈGLES : "};
  IA.LABS.prompt = {
    html:()=>`<div class="grid g2"><div>${ING.map(i=>`<label class="field">${i[1]}<textarea id="pr-${i[0]}" rows="2">${esc(i[2])}</textarea></label>`).join("")}</div>
      <div><p class="kick">Qualité du prompt</p><div class="meter"><i id="pr-m"></i></div><p class="small mute" id="pr-ml"></p><div id="pr-o"></div>
      <h4 style="margin-top:18px">Puis dialoguer : les relances qui améliorent la réponse</h4><p class="small mute">Cliquez sur une relance : elle est copiée, à coller dans la même conversation après la première réponse.</p><div class="row">${RELANCES.map((r,i)=>`<button class="btn sm o" data-r="${i}">${r[0]}</button>`).join("")}</div><div class="dialog" id="pr-d" style="margin-top:12px"></div></div></div>`,
    init(el){const up=()=>{const v=ING.map(i=>[i,el.querySelector("#pr-"+i[0]).value.trim()]);const n=v.filter(x=>x[1]).length;el.querySelector("#pr-m").style.width=(n/ING.length*100)+"%";el.querySelector("#pr-ml").textContent=`${n} ingrédient${n>1?"s":""} sur ${ING.length}. ${n<4?"Ajoutez du contexte : l'IA comble les vides par des généralités.":n<7?"Bon prompt : pensez au format et aux critères.":"Prompt complet."}`;
      el.querySelector("#pr-o").innerHTML=IA.prompt(v.filter(x=>x[1]).map(x=>LIB[x[0][0]]+x[1]).join("\n\n"),"Prompt composé, à copier");};
      el.querySelectorAll("textarea").forEach(t=>t.addEventListener("input",up));
      el.addEventListener("click",ev=>{const b=ev.target.closest("[data-r]");if(!b)return;const r=RELANCES[+b.dataset.r];el.querySelector("#pr-d").insertAdjacentHTML("beforeend",`<div class="bub prof"><b>Relance · ${r[0]}</b>${esc(r[1])}</div>`);IA.copy(r[1]);});up();}
  };
  /* ---------- Pseudonymiseur local ---------- */
  IA.LABS.pseudo = {
    html:()=>`<div class="grid g2"><div><label class="field">Texte à préparer avant de le confier à une IA<textarea id="ps-t" rows="9">Compte rendu de l'équipe éducative du 12 novembre. Léna Petrova (CE2) progresse en lecture mais reste en difficulté en calcul. Sa mère, Mme Petrova, joignable au +40 721 555 014 ou lena.parent@exemple.ro, souhaite un rendez-vous. Karim Haddad aide Léna pendant les ateliers.</textarea></label><label class="field">Noms à masquer en plus (séparés par des virgules)<input id="ps-n" value=""></label><button class="btn s" id="ps-go" style="margin-top:10px">Pseudonymiser</button></div>
      <div><p class="kick">Texte pseudonymisé (à copier dans l'IA)</p><div class="out" id="ps-o" style="white-space:pre-wrap"></div><button class="btn sm" id="ps-cp" style="margin-top:8px">Copier</button><p class="kick" style="margin-top:14px">Table de correspondance (reste sur cet appareil, à ne jamais transmettre)</p><div id="ps-m" class="small"></div></div></div>
      <p class="callout small" style="margin-top:12px">Démonstration pédagogique : la détection automatique est imparfaite (un prénom rare, une information de contexte comme « la seule élève ukrainienne de la classe » restent identifiants). Relire toujours. Pour un usage réel, préférer un outil validé par le DPO, comme le pseudonymiseur hors ligne présenté dans la formation « IA administrative ».</p>`,
    init(el){const go=()=>{let t=el.querySelector("#ps-t").value;const map=[];let k=0;const add=(re,lab)=>{t=t.replace(re,m=>{let e=map.find(x=>x[0]===m);if(!e){e=[m,`[${lab} ${++k}]`];map.push(e);}return e[1];});};
      add(/[\w.+-]+@[\w-]+\.[\w.]+/g,"COURRIEL");add(/\+?\d[\d .-]{7,}\d/g,"TÉLÉPHONE");add(/\b\d{1,2}[\/.]\d{1,2}[\/.]\d{2,4}\b/g,"DATE");
      const extra=el.querySelector("#ps-n").value.split(",").map(s=>s.trim()).filter(Boolean);
      const caps=[...new Set((t.match(/(?:M(?:me|\.|lle)\s)?[A-ZÉÈÂÎÔÛÇ][a-zéèêëàâîïôöûüç]+(?:\s[A-ZÉÈÂÎÔÛÇ][a-zéèêëàâîïôöûüç]+)?/g)||[]))].filter(w=>!/^(Compte|Sa|Sa mère|Mme|Le|La|Les|Il|Elle|Pendant|Il|Une|Un|Lundi|Mardi|Mercredi|Jeudi|Vendredi|CE2|CM1|CM2)$/.test(w));
      [...extra,...caps].sort((a,b)=>b.length-a.length).forEach(n=>{const parts=n.replace(/^(Mme|M\.|Mlle)\s/,"").split(" ");parts.concat([n]).forEach(p=>{if(p.length>2)add(new RegExp("(?<![\\w\\[])"+p.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\w\\]])","g"),"PERSONNE");});});
      el.querySelector("#ps-o").textContent=t;el.querySelector("#ps-m").innerHTML=map.length?`<table class="t"><tr><th>Code</th><th>Valeur d'origine</th></tr>${map.map(m=>`<tr><td>${esc(m[1])}</td><td>${esc(m[0])}</td></tr>`).join("")}</table>`:"Aucune donnée détectée.";};
      el.querySelector("#ps-go").onclick=go;el.querySelector("#ps-cp").onclick=()=>IA.copy(el.querySelector("#ps-o").textContent);go();}
  };
}
