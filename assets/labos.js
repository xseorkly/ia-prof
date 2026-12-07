/* Laboratoires : générateur d'idées, SCAMPER, six chapeaux, atelier de prompt, pseudonymiseur local. Rien n'est envoyé. */
window.IA = window.IA || {};
{
  const IA = window.IA, esc = IA.esc;
  const pick = a => a[Math.floor(Math.random()*a.length)];
  IA.LABS = {};

  /* ---------- Générateur d'idées pédagogiques ---------- */
  const FORMATS = [
    ["une enquête","les élèves reçoivent des indices et doivent reconstituer une explication"],
    ["un escape game","quatre énigmes à résoudre en équipe pour « sortir » de la situation"],
    ["un procès fictif","accusation, défense, témoins et jury examinent une question"],
    ["une mission spatiale","l'équipage doit résoudre des problèmes pour revenir sur Terre"],
    ["une émission de radio","les élèves préparent et enregistrent une chronique"],
    ["un musée de classe","chaque groupe conçoit une salle et la fait visiter"],
    ["un défi chronométré","des épreuves courtes, en équipes, avec règles du jeu"],
    ["un jeu de rôle","chaque élève incarne un personnage avec des objectifs"],
    ["un laboratoire","hypothèses, protocole, expérience, conclusion"],
    ["un concours d'inventions","concevoir, prototyper et présenter une solution"],
    ["une chasse au trésor","des énigmes dispersées dans l'espace de la classe ou de la cour"],
    ["un journal télévisé","les élèves présentent l'information comme des journalistes"],
    ["un jeu de société","les élèves jouent puis inventent une règle supplémentaire"],
    ["une correspondance","écrire à un personnage, un expert ou une autre classe du réseau"]
  ];
  const TWISTS = [
    "du point de vue d'un objet ou d'un animal","en 2050","avec un personnage historique comme guide","en inversant les rôles : les élèves enseignent à l'enseignant",
    "à partir d'une erreur volontaire","dans les langues de la classe","avec une contrainte surprenante (sans mots, en 3 minutes, avec un seul objet)",
    "en partant des questions des élèves","avec une fin ouverte à imaginer","en reliant deux disciplines","à partir d'un objet mystère posé sur la table"
  ];
  const INTENTS = {intro:"introduire une notion",diff:"différencier",eval:"évaluer sans stress",motiv:"motiver et engager",coop:"faire coopérer",crea:"développer la créativité des élèves",meta:"développer la métacognition",reme:"remédier"};
  const ROLE = cy => ["C1","C2","C3"].includes(cy)
    ? "L'IA est utilisée par l'enseignant seul, pour concevoir les supports ; les élèves n'utilisent pas d'IA générative (cadre d'usage)."
    : cy==="C4" ? "L'IA sert d'abord à l'enseignant ; un usage collectif projeté est possible, et un usage encadré par les élèves en classe à partir de la 4e."
    : "L'IA peut être utilisée par les élèves en classe, de façon encadrée et explicitée, après un temps de travail personnel sans IA.";
  const CYN = {C1:"cycle 1 (maternelle)",C2:"cycle 2 (CP-CE2)",C3:"cycle 3 (CM1-6e)",C4:"cycle 4 (5e-3e)","2de":"seconde",CT:"cycle terminal (1re-Tle)"};

  IA.LABS.gen = {
    html:()=>`<div class="grid g4"><label class="field">Cycle<select id="ge-c">${Object.entries(CYN).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></label>
      <label class="field">Discipline<select id="ge-d">${["Français","Mathématiques","Sciences","Histoire-géographie","Langues vivantes","Arts plastiques","Éducation musicale","EPS","EMC","Technologie","SES","Philosophie","SNT","NSI","Questionner le monde","Langage"].map(d=>`<option>${d}</option>`).join("")}</select></label>
      <label class="field">Intention<select id="ge-i">${Object.entries(INTENTS).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></label>
      <label class="field">Notion ou thème<input id="ge-n" value="le cycle de l'eau"></label></div>
      <div class="row" style="margin:12px 0"><button class="btn r" id="ge-go">Générer une idée</button><button class="btn o" id="ge-x">Une autre idée</button></div>
      <div id="ge-o"></div>`,
    init(el){
      const go=()=>{const c=el.querySelector("#ge-c").value,d=el.querySelector("#ge-d").value,i=el.querySelector("#ge-i").value,n=el.querySelector("#ge-n").value||"la notion";const f=pick(FORMATS),t=pick(TWISTS);
        const titre=`${f[0].charAt(0).toUpperCase()+f[0].slice(1)} sur ${n}, ${t}`;
        const prompt=`Tu es un concepteur pédagogique créatif et rigoureux.\nNiveau : ${CYN[c]}. Discipline : ${d}. Notion : ${n}.\nIntention pédagogique : ${INTENTS[i]}.\nConçois ${f[0]} (${f[1]}), ${t}.\nDonne : 1) l'objectif d'apprentissage précis, en lien avec le programme en vigueur ; 2) le déroulé minuté pour une séance de ${["C1","C2"].includes(c)?"30":"55"} minutes ; 3) le matériel ; 4) le rôle de l'enseignant ; 5) une version plus guidée et une version plus ouverte ; 6) les erreurs ou obstacles probables ; 7) comment savoir si les élèves ont appris.\nContraintes : ${["C1","C2","C3"].includes(c)?"aucune utilisation d'IA par les élèves ; ":""}aucune donnée personnelle ; matériel simple. Signale ce dont tu n'es pas sûr.`;
        const sim=IA.IDEES.filter(x=>x.cy.includes(c)&&(x.d===d||x.k.toLowerCase().includes(INTENTS[i].split(" ")[0]))).slice(0,3);
        el.querySelector("#ge-o").innerHTML=`<div class="grid g2"><div class="lab" style="border-color:var(--rose)"><p class="kick">Idée générée</p><h3>${esc(titre)}</h3><p>${esc(f[1].charAt(0).toUpperCase()+f[1].slice(1))}. Le thème « ${esc(n)} » est abordé ${esc(t)}, pour ${esc(INTENTS[i])}.</p><p class="callout y small"><b>Place de l'IA :</b> ${ROLE(c)}</p>${sim.length?`<p class="small"><b>Dans la galerie, des idées proches :</b> ${sim.map(s=>`<a href="#galerie" data-q="${esc(s.t)}">${esc(s.t)}</a>`).join(" · ")}</p>`:""}</div><div>${IA.prompt(prompt,"Prompt à copier pour développer l'idée")}</div></div>`;
        el.querySelectorAll("[data-q]").forEach(a=>a.onclick=()=>IA.store.set("gq",a.dataset.q));};
      el.querySelector("#ge-go").onclick=go;el.querySelector("#ge-x").onclick=go;go();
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
    html:()=>`<label class="field">Votre séance « habituelle » en une phrase<input id="sc-s" value="Exercices d'application sur les fractions en CM1, correction au tableau"></label>
      <div class="grid g4" id="sc-o" style="margin-top:14px"></div><div id="sc-p" style="margin-top:14px"></div>`,
    init(el){const up=()=>{const s=el.querySelector("#sc-s").value;el.querySelector("#sc-o").innerHTML=SC.map(x=>`<div class="card"><b class="count" style="color:var(--rose)">${x[0]}</b> <b>${x[1]}</b><p class="small">${x[2]}</p><p class="small mute"><i>Exemple :</i> ${x[3]}</p></div>`).join("");
      el.querySelector("#sc-p").innerHTML=IA.prompt(`Voici une séance que je fais habituellement : « ${s} ».\nApplique la méthode SCAMPER pour la transformer : pour chaque lettre (Substituer, Combiner, Adapter, Modifier, Proposer d'autres usages, Éliminer, Réorganiser), propose une transformation concrète, réalisable avec des moyens ordinaires.\nPuis choisis les 2 transformations qui ont le plus de chances d'améliorer les apprentissages (et pas seulement l'ambiance), et explique pourquoi.\nNe change pas l'objectif d'apprentissage.`,"Prompt SCAMPER");};
      el.querySelector("#sc-s").addEventListener("input",up);up();}
  };

  /* ---------- Six chapeaux ---------- */
  const HATS=[["Blanc","#ffffff","Les faits","Que sait-on ? Quelles données ?"],["Rouge","#ff4d4d","Les émotions","Qu'est-ce que je ressens ?"],["Noir","#16133a","Les risques","Qu'est-ce qui pourrait mal tourner ?"],["Jaune","#ffc533","Les avantages","Quels bénéfices ?"],["Vert","#11a36b","La créativité","Quelles idées nouvelles ?"],["Bleu","#1f4bff","L'organisation","Que décide-t-on ? Comment ?"]];
  IA.LABS.hats = {
    html:()=>`<label class="field">Question à débattre avec la classe<input id="ha-q" value="Faut-il une semaine sans écrans au collège ?"></label><div class="hats" style="margin-top:14px">${HATS.map(h=>`<div class="hat" style="border-color:${h[1]==="#ffffff"?"var(--line)":h[1]}"><svg viewBox="0 0 60 30" width="60" aria-hidden="true"><path d="M8 24h44c0-4-6-6-10-6V8c0-3-4-5-12-5S18 5 18 8v10c-4 0-10 2-10 6z" fill="${h[1]}" stroke="#16133a" stroke-width="1.6"/></svg><b>${h[0]}</b>${h[2]}<br><span class="mute">${h[3]}</span></div>`).join("")}</div><div id="ha-p" style="margin-top:14px"></div>`,
    init(el){const up=()=>{el.querySelector("#ha-p").innerHTML=IA.prompt(`Prépare un débat selon la méthode des six chapeaux d'Edward de Bono sur la question : « ${el.querySelector("#ha-q").value} ».\nPour chaque chapeau (blanc, rouge, noir, jaune, vert, bleu) : 2 questions à poser aux élèves et 1 exemple de contribution possible.\nPropose l'ordre de passage des chapeaux, la durée de chaque phase (45 minutes au total) et une trace écrite finale.\nN'impose aucune conclusion : la décision appartient à la classe.`,"Prompt « six chapeaux »");};el.querySelector("#ha-q").addEventListener("input",up);up();}
  };

  /* ---------- Atelier de prompt et dialogue ---------- */
  const ING=[["role","Rôle","Tu es un conseiller pédagogique spécialiste de la différenciation en cycle 3."],["ctx","Contexte","Classe de CM2 de 26 élèves dans un établissement français à l'étranger, dont 6 élèves allophones."],["obj","Objectif","Comprendre et utiliser la notion de proportionnalité dans des situations de la vie courante."],["tache","Tâche","Propose une séance de 50 minutes avec une situation-problème de départ."],["contr","Contraintes","Matériel simple, pas d'écran pour les élèves, trois niveaux d'étayage, programme en vigueur."],["format","Format attendu","Un tableau : phase, durée, rôle de l'enseignant, activité des élèves, différenciation."],["crit","Critères de qualité","Signale ce dont tu n'es pas sûr ; ne mentionne aucune donnée personnelle."]];
  const RELANCES=[["Clarifier","Reformule la consigne élève en phrases de moins de 12 mots, compréhensibles par un élève allophone."],["Approfondir","Quels sont les obstacles didactiques prévisibles dans ta proposition, et comment les anticiper ?"],["Différencier","Ajoute une version pour un élève qui a besoin de manipuler et une version pour un élève qui a déjà compris."],["Critiquer","Critique ta propre proposition selon la cohérence objectif-activité-évaluation. Qu'améliorerais-tu ?"],["Vérifier","Sur quelles affirmations de ta réponse as-tu un doute ? Donne-moi ce que je dois vérifier et où."],["Créativité","Propose une variante beaucoup plus originale, que je n'aurais probablement pas imaginée, avec le même objectif."],["Évaluer","Comment saurai-je, en fin de séance, que chaque élève a appris ? Propose 3 indicateurs observables."]];
  IA.LABS.prompt = {
    html:()=>`<div class="grid g2"><div>${ING.map(i=>`<label class="field">${i[1]}<textarea id="pr-${i[0]}" rows="2">${esc(i[2])}</textarea></label>`).join("")}</div>
      <div><p class="kick">Qualité du prompt</p><div class="meter"><i id="pr-m"></i></div><p class="small mute" id="pr-ml"></p><div id="pr-o"></div>
      <h4 style="margin-top:18px">Puis dialoguer : les relances qui améliorent la réponse</h4><div class="row">${RELANCES.map((r,i)=>`<button class="btn sm o" data-r="${i}">${r[0]}</button>`).join("")}</div><div class="dialog" id="pr-d" style="margin-top:12px"></div></div></div>`,
    init(el){const up=()=>{const v=ING.map(i=>[i,el.querySelector("#pr-"+i[0]).value.trim()]);const n=v.filter(x=>x[1]).length;el.querySelector("#pr-m").style.width=(n/ING.length*100)+"%";el.querySelector("#pr-ml").textContent=`${n} ingrédient${n>1?"s":""} sur ${ING.length}. ${n<4?"Ajoutez du contexte : l'IA comble les vides par des généralités.":n<7?"Bon prompt : pensez au format et aux critères.":"Prompt complet."}`;
      el.querySelector("#pr-o").innerHTML=IA.prompt(v.filter(x=>x[1]).map(x=>x[1]).join("\n"),"Prompt composé");};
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
