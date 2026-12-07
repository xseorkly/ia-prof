/* Le voyage : prologue (#voyage), escales (#escale-1 à #escale-4), épilogue (#epilogue), passeport par escale. */
{
  const IA = window.IA, V = IA.views, esc = IA.esc, E = IA.ESCALES;

  /* ---------- Passeport partagé (mémoire du navigateur, clé « passeport ») ---------- */
  const pass = () => IA.store.get("passeport", {});
  IA.escDone = e => { const p = pass(); return e.comp.filter(i => p[i]).length; };
  IA.passBox = idx => `<div class="ckl">${idx.map(i => `<label><input type="checkbox" data-pi="${i}" ${pass()[i] ? "checked" : ""}> <span>${IA.PASSEPORT[i]}</span></label>`).join("")}</div>`;
  const refreshMeters = () => {
    IA.$$("[data-pm]").forEach(m => { const e = E.find(x => x.n === +m.dataset.pm); const d = e ? IA.escDone(e) : Object.values(pass()).filter(Boolean).length, t = e ? e.comp.length : IA.PASSEPORT.length; m.querySelector("i").style.width = (d / t * 100) + "%"; const l = m.nextElementSibling; if (l && l.classList.contains("pml")) l.textContent = `${d} sur ${t}`; });
    IA.$$("[data-sn]").forEach(s => { const e = E.find(x => x.n === +s.dataset.sn); s.textContent = `${IA.escDone(e)} / ${e.comp.length} compétences`; });
  };
  IA.passMeter = n => `<div class="meter" data-pm="${n}"><i></i></div><p class="small mute pml" style="margin:4px 0 0"></p>`;
  document.addEventListener("change", e => { const i = e.target.closest("[data-pi]"); if (!i) return; const p = pass(); p[i.dataset.pi] = i.checked; IA.store.set("passeport", p); IA.$$(`[data-pi="${i.dataset.pi}"]`).forEach(x => x.checked = i.checked); refreshMeters(); });
  IA.refreshMeters = refreshMeters;

  /* ---------- Escale d'une page ---------- */
  IA.escaleOf = (h, key, arg) => {
    if (key === "escale") return +arg || 0;
    if (key === "situation") { const s = IA.SITUATIONS.find(x => x.id === arg); return s ? IA.ESC_THEME[s.theme] : 0; }
    if (key === "theme") return IA.ESC_THEME[arg] || 0;
    if (key === "outils") return 3;
    if (key === "labos") return arg ? (IA.ESC_LABO[arg] || 0) : 0;
    if (key === "idee") { const i = IA.IDEES.find(x => String(x.id) === String(arg)); return i ? (IA.ESC_THEME[IA.ideaThemes(i)[0]] || 0) : 0; }
    if (key === "projet") return 4;
    return {spirale:4, projets:4, depot:4, travaux:4}[h] || 0;
  };
  IA.escPage = n => n >= 1 && n <= 4 ? {h:"escale-" + n, n:E[n-1].titre, d:E[n-1].question, c:E[n-1].c, g:"Le voyage"} : n > 4 ? IA.findPage("epilogue") : IA.findPage("voyage");

  /* ---------- L'escalier des quatre escales ---------- */
  IA.stairs = () => { const last = IA.store.get("voy", 0);
    return `<div class="stairs">${E.map(e => `<a class="step" href="#${e.id}" style="--c:${e.acc};--k:${e.n - 1}"><span class="sn">${e.n}</span><span class="sb"><b>${e.nom}</b><span>${e.verbe}</span><span class="small mute" data-sn="${e.n}">${IA.escDone(e)} / ${e.comp.length} compétences</span>${last === e.n ? `<span class="chip here">Vous en étiez là</span>` : ""}</span></a>`).join("")}</div>`; };

  const card = (x, lv) => `<a class="card link esc-card" href="${x[0]}"><p class="kick">${x[1]}${lv ? ` <span class="chip ${lv}">${lv === "p" ? "École" : "Collège-lycée"}</span>` : ""}</p><h3>${x[2]}</h3><p class="small mute" style="margin:0">${x[3]}</p></a>`;
  const incOf = e => { if (IA.lvl === "p") return e.inc.p.map(x => [x, ""]); if (IA.lvl === "s") return e.inc.s.map(x => [x, ""]);
    const seen = new Set(), L = []; e.inc.p.forEach(x => { seen.add(x[0]); L.push([x, e.inc.s.some(y => y[0] === x[0]) ? "" : "p"]); }); e.inc.s.forEach(x => { if (!seen.has(x[0])) L.push([x, "s"]); }); return L; };
  const ST = {ok:["ok","Disponible"],an:["an","Annoncé"],ex:["ex","Expérimental"]};

  /* ---------- Prologue ---------- */
  V.voyage = {
    noNext:true,
    html:()=>`${IA.head("Le voyage · prologue","Où en êtes-vous avec l'intelligence artificielle ? Quatre escales mènent de l'enseignant utilisateur à l'enseignant innovateur. À chaque escale, une question de classe, des démonstrations, une nouveauté utile et un réflexe éthique.","#16133a",`<span class="chip">4 escales</span><span class="chip">2 heures en formation</span><span class="chip">à votre rythme ensuite</span>`)}
    <section class="band"><div class="in grid g2" style="align-items:start">
      <div><h2>Le principe du voyage</h2><p class="lead">L'IA ne se substitue pas à l'expertise de l'enseignant. <b>L'enseignant reste le concepteur, le décideur et le garant des apprentissages</b> ; l'IA devient un partenaire de réflexion, de création et d'innovation.</p>
        <h3>Ce qui a changé en deux ans</h3><ul><li>Des réponses aux <b>raisonnements</b> : les modèles réfléchissent avant de répondre.</li><li>Des textes aux <b>applications</b> : on décrit un outil, l'IA le fabrique.</li><li>Des conversations aux <b>agents</b> : l'IA enchaîne des actions.</li><li>Du texte à la <b>voix</b>, à l'image, à la musique et à la vidéo.</li></ul>
        <p class="small mute">Ces nouveautés sont présentées au fil des escales, là où elles servent. La liste complète est dans <a href="#nouveautes">Repères · Nouveautés</a>.</p></div>
      <div class="lab"><h3>Où en suis-je ?</h3><p class="small mute" style="margin-top:-4px">Trois questions pour savoir par quelle escale commencer.</p><form id="pq">
        <fieldset style="border:0;padding:0;margin:0 0 12px"><legend class="kick">1. J'enseigne</legend><div class="tabs" data-q="niv"><button type="button" data-v="primaire">À l'école</button><button type="button" data-v="secondaire">Au collège ou au lycée</button></div></fieldset>
        <fieldset style="border:0;padding:0;margin:0 0 12px"><legend class="kick">2. Avec l'IA, je suis plutôt</legend><div class="tabs" data-q="aise"><button type="button" data-v="0">Je découvre</button><button type="button" data-v="1">J'utilise parfois</button><button type="button" data-v="2">J'utilise souvent</button></div></fieldset>
        <fieldset style="border:0;padding:0;margin:0"><legend class="kick">3. Aujourd'hui, j'ai envie de</legend><div class="tabs" data-q="envie"><button type="button" data-v="comp">Comprendre</button><button type="button" data-v="diff">Différencier</button><button type="button" data-v="eval">Évaluer</button><button type="button" data-v="outil">Fabriquer</button><button type="button" data-v="creer">Inventer</button></div></fieldset>
      </form><div id="po" style="margin-top:14px"></div></div>
    </div></section>
    <section class="band alt"><div class="in"><h2>Les quatre escales</h2><p class="lead">Chaque escale fait franchir une marche. On peut commencer à la sienne et revenir quand on veut : vos compétences cochées restent sur cet appareil.</p>${IA.stairs()}
      <div class="row" style="margin-top:22px"><a class="btn s" href="#escale-1">Commencer à l'escale 1 ▶</a><a class="btn o" href="#epilogue">Aller à l'épilogue</a></div></div></section>`,
    init(){
      const st = IA.store.get("parcours", {niv:IA.lvl === "s" ? "secondaire" : "primaire", aise:"0", envie:"comp"});
      if (!["comp","diff","eval","outil","creer"].includes(st.envie)) st.envie = "comp";
      const f = IA.$("#pq");
      const reco = () => { if (st.aise === "0") return 1; if (st.aise === "1") return st.envie === "outil" ? 3 : st.envie === "creer" ? 4 : 2; return st.envie === "creer" ? 4 : st.envie === "comp" ? 2 : 3; };
      const render = () => { IA.$$("[data-q]", f).forEach(g => IA.$$("button", g).forEach(b => b.setAttribute("aria-pressed", b.dataset.v === st[g.dataset.q])));
        const e = E[reco() - 1], lv = st.niv === "primaire" ? "p" : "s";
        const pick = {comp:0, diff:2, eval:1, outil:0, creer:0}[st.envie] || 0, x = e.inc[lv][Math.min(pick, e.inc[lv].length - 1)];
        IA.$("#po").innerHTML = `<div class="callout y"><p style="margin:0 0 8px"><b>Commencez à l'escale ${e.n} · ${e.nom}.</b> ${e.question}</p><p class="small" style="margin:0 0 10px">Pour entrer dans l'escale : <a href="${x[0]}">${x[2]}</a>.</p><div class="row"><a class="btn sm" href="#${e.id}">Aller à l'escale ${e.n}</a>${IA.lvl !== lv ? `<button type="button" class="btn sm o" data-lv="${lv}">Afficher seulement ${lv === "p" ? "l'école" : "le collège-lycée"}</button>` : ""}</div></div>`; };
      f.addEventListener("click", e => { const b = e.target.closest("button[data-v]"); if (!b) return; st[b.closest("[data-q]").dataset.q] = b.dataset.v; IA.store.set("parcours", st); render(); });
      render();
    }
  };

  /* ---------- Une escale ---------- */
  V.escale = {
    noNext:true,
    html:arg=>{ const e = E[(+arg || 1) - 1] || E[0], prev = E[e.n - 2], next = E[e.n];
      const nv = e.nouv.map(id => IA.NOUV.find(n => n.id === id)).filter(Boolean);
      return `${IA.head(e.titre, e.question, e.c, `<span class="chip">${e.verbe}</span><span class="chip">${e.min} min en formation</span><span class="chip" data-sn="${e.n}"></span>`)}
      <section class="band"><div class="in grid g2" style="align-items:start">
        <div><p class="kick">La scène</p><p class="lead" style="margin-top:4px">${e.scene}</p><p class="kick" style="margin-top:18px">Le pas à franchir</p><p>${e.enjeu}</p></div>
        <div class="lab" style="border-color:${e.acc}"><h3>Ce que vous saurez faire</h3>${IA.passMeter(e.n)}${IA.passBox(e.comp)}<p class="small mute">À cocher quand vous l'avez réellement pratiqué. Reste sur cet appareil.</p></div>
      </div></section>
      <section class="band alt"><div class="in"><h2>Les incontournables</h2><p class="lead">À regarder dans l'ordre, en formation ou seul.${IA.lvl === "tout" ? " Le filtre École ou Collège-lycée, en haut de la page, ne garde que votre niveau." : ""}</p>
        <div class="grid g3" style="margin-top:14px">${incOf(e).map(([x, lv]) => card(x, lv)).join("")}</div></div></section>
      <section class="band"><div class="in grid g2" style="align-items:start">
        <div><h2>Nouveau en décembre 2026</h2><div class="grid" style="gap:10px">${nv.map(n => `<a class="card link" href="#nouveautes" style="border-left:6px solid #1f4bff"><p class="row" style="gap:6px;margin:0 0 6px"><span class="chip ${ST[n.st][0]}">${ST[n.st][1]}</span><span class="chip">${n.cat}</span></p><h3 style="margin:0 0 4px">${n.t}</h3><p class="small mute" style="margin:0">${n.change}</p></a>`).join("")}</div></div>
        <div><h2>Le réflexe</h2><div class="reflexe"><h3>${e.reflexe.t}</h3><p>${e.reflexe.txt}</p><a class="btn sm o" href="${e.reflexe.h}">Le cadre complet et la liste de vérification</a></div></div>
      </div></section>
      <section class="band alt"><div class="in grid g2" style="align-items:start">
        <div class="lab" style="border-color:${e.acc}"><p class="kick">Votre défi après la formation</p><p style="margin:4px 0 0">${e.defi}</p></div>
        <div><h3>Pour aller plus loin</h3><div class="row">${e.biblio.map(b => `<a class="btn sm o" href="${b[0]}">${b[1]}</a>`).join("")}</div></div>
      </div></section>
      <section class="band"><div class="in"><div class="escnav">${prev ? `<a class="btn o" href="#${prev.id}">◀ Escale ${prev.n} · ${prev.nom}</a>` : `<a class="btn o" href="#voyage">◀ Prologue</a>`}${next ? `<a class="btn s" href="#${next.id}">Escale suivante · ${next.nom} ▶</a>` : `<a class="btn s" href="#epilogue">Épilogue · mon prochain pas ▶</a>`}</div></div></section>`; },
    init(arg){ const n = +arg || 1; IA.store.set("voy", n); const vu = IA.store.get("voyvu", {}); vu[n] = true; IA.store.set("voyvu", vu); refreshMeters(); }
  };

  /* ---------- Épilogue ---------- */
  V.epilogue = {
    noNext:true,
    html:()=>`${IA.head("Épilogue · Mon prochain pas","Le voyage ne s'arrête pas à la fin de la formation. Choisissez un pas concret pour les semaines qui viennent, et gardez vos repères.","#8b5cf6")}
    <section class="band"><div class="in"><h2>Mon passeport, escale par escale</h2><p class="lead">Cochez ce que vous avez réellement pratiqué. Tout reste sur cet appareil.</p>${IA.passMeter(0)}
      <div class="grid g2" style="margin-top:16px">${E.map(e => `<div class="lab" style="border-color:${e.acc}"><p class="kick"><a href="#${e.id}">Escale ${e.n} · ${e.nom}</a></p>${IA.passMeter(e.n)}${IA.passBox(e.comp)}</div>`).join("")}</div></div></section>
    <section class="band alt"><div class="in"><h2>Choisir mon prochain pas</h2><div class="grid g3" style="margin-top:12px">
      <a class="card link" href="#projets" style="border-top:6px solid #11a36b"><p class="kick">Projets</p><h3>Réaliser un projet IA</h3><p class="small mute" style="margin:0">15 projets contre les tâches chronophages, à déposer ensuite pour les collègues.</p></a>
      <div class="card" style="border-top:6px solid #ff2e74"><p class="kick">Défis</p><h3>Relever le défi d'une escale</h3><ul class="small" style="margin:0;padding-left:1.1em">${E.map(e => `<li><a href="#${e.id}">Escale ${e.n}</a> : ${e.defi}</li>`).join("")}</ul></div>
      <div class="card" style="border-top:6px solid #16133a"><p class="kick">Repères</p><h3>Garder les bons réflexes</h3><div class="grid" style="gap:8px"><a class="btn sm o" href="#ethique">Liste de vérification</a><a class="btn sm o" href="#nouveautes">Comparateur des assistants</a><a class="btn sm o" href="#boite">Banque de prompts</a></div></div>
    </div><p style="margin-top:20px"><a class="btn o" href="#voyage">Revoir le voyage depuis le prologue</a></p></div></section>`,
    init(){ IA.store.set("voy", 5); refreshMeters(); }
  };

  /* Après chaque affichage : mettre à jour les jauges présentes dans la page. */
  window.addEventListener("hashchange", () => setTimeout(refreshMeters, 0));
}
