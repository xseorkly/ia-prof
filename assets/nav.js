/* Navigation : menu à 5 entrées (Le voyage, Bibliothèque, Projets, Repères, Mode formateur), panneaux, tiroir mobile, filtre « Mon niveau », recherche globale, fil d'Ariane, « Et ensuite ? », retour au déroulé formateur, routeur. */
{
  const IA = window.IA, esc = IA.esc, T = IA.THEMES;

  const EC = (IA.ESCALES || []);
  IA.MENU = [
    {k:"voyage", n:"Le voyage", items:[
      ["voyage","Prologue · Où en êtes-vous ?","Le principe, les quatre escales, par où commencer","#16133a"],
      ...EC.map(e => [e.id, `Escale ${e.n} · ${e.nom}`, e.verbe, e.acc]),
      ["epilogue","Épilogue · Mon prochain pas","Passeport, projet, défis","#8b5cf6"]]},
    {k:"biblio", n:"Bibliothèque", items:[
      ["bibliotheque","Vue d'ensemble","La carte des usages et tout le contenu","#00a6c7"],
      ["primaire","Univers · École","Cycles 1, 2 et 3 : de la maternelle à la 6e","#ff6b1a"],
      ["secondaire","Univers · Collège-lycée","Cycle 4, seconde et cycle terminal","#1f4bff"],
      ["galerie","Galerie d'inspiration","Toutes les idées, avec recherche et filtres","#00a6c7"],
      ["outils","Prototypes fonctionnels","Des applications prêtes à tester en classe","#b86e00"],
      ["labos","Laboratoires de créativité","Générer, transformer, tester ses idées","#ff2e74"],
      ["spirale","Une idée, du cycle 1 à la terminale","Sept progressions spiralaires","#8b5cf6"]]},
    {k:"proj", n:"Projets", items:[
      ["projets","Choisir un projet IA","15 projets contre les tâches chronophages","#11a36b"],
      ["depot","Déposer mon travail","Partager sa réalisation avec les collègues","#ff6b1a"],
      ["travaux","Travaux des collègues","Tout ce que le réseau a réalisé","#1f4bff"]]},
    {k:"rep", n:"Repères", items:[
      ["nouveautes","Nouveautés · décembre 2026","Modèles, agents, outils, comparateur","#1f4bff"],
      ["ethique","Éthique, RGPD, posture","Les trois cercles d'usage et les bons réflexes","#16133a"],
      ["boite","Boîte à outils","Prompts, sources, passeport, défis","#11a36b"]]},
    {k:"form", n:"Mode formateur", href:"formateur"}
  ];
  /* Pages des thèmes : hors menu, rangées dans la Bibliothèque (fil d'Ariane, recherche). */
  const HIDDEN = Object.keys(T).map(k => ({h:"theme-"+k, n:T[k].nom, d:T[k].court, c:T[k].c, g:"Bibliothèque"}));
  const ALL = IA.MENU.flatMap(g => (g.items||[]).map(i => ({h:i[0], n:i[1], d:i[2], c:i[3], g:g.n}))).concat(HIDDEN);
  IA.findPage = h => ALL.find(x => x.h === h);

  /* ---------- Filtre « Mon niveau » ---------- */
  IA.lvl = IA.store.get("niv", "tout");
  IA.lvlOK = v => IA.lvl === "tout" || (Array.isArray(v) ? v.some(c => (IA.lvl === "p") === ["C1","C2","C3"].includes(c)) : (v === "primaire" || v === "p") === (IA.lvl === "p"));
  const lvlHTML = () => [["tout","Tout"],["p","École"],["s","Collège-lycée"]].map(([v,n]) => `<button type="button" data-lv="${v}" aria-pressed="${IA.lvl===v}">${n}</button>`).join("");
  const setLvl = v => { IA.lvl = v; IA.store.set("niv", v); IA.$$("[data-lv]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lv === v)); IA.render(true); IA.toast(v === "tout" ? "Tous les niveaux affichés" : v === "p" ? "Filtre : école (cycles 1 à 3)" : "Filtre : collège-lycée"); };
  IA.$("#lvl").innerHTML = lvlHTML();
  document.addEventListener("click", e => { const b = e.target.closest("[data-lv]"); if (b) setLvl(b.dataset.lv); });

  /* ---------- Menu et panneaux ---------- */
  const menu = IA.$("#menu"), mega = IA.$("#mega");
  menu.innerHTML = IA.MENU.map(g => g.href ? `<a class="mi form" href="#${g.href}">${g.n}</a>` : `<button class="mi" type="button" data-g="${g.k}" aria-expanded="false">${g.n}<svg viewBox="0 0 12 8" width="12" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>`).join("");
  const panel = g => `<div class="mega-in"><p class="kick">${g.n}</p><div class="mgrid">${g.items.map(i => `<a href="#${i[0]}" class="mcard" style="--c:${i[3]}"><b>${i[1]}</b><span>${i[2]}</span></a>`).join("")}</div></div>`;
  const closeMega = () => { mega.hidden = true; IA.$$(".mi[data-g]").forEach(b => b.setAttribute("aria-expanded", "false")); };
  menu.addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (!b) return; const open = b.getAttribute("aria-expanded") === "true"; closeMega(); if (open) return; mega.innerHTML = panel(IA.MENU.find(g => g.k === b.dataset.g)); mega.hidden = false; b.setAttribute("aria-expanded", "true"); });
  document.addEventListener("click", e => { if (!mega.hidden && !e.target.closest("#mega") && !e.target.closest("#menu")) closeMega(); });
  mega.addEventListener("click", e => { if (e.target.closest("a")) closeMega(); });

  /* ---------- Tiroir mobile ---------- */
  IA.$("#drawernav").innerHTML = `<div class="row sp"><b style="font-family:var(--disp);font-size:20px">Menu</b><button class="close" type="button" aria-label="Fermer le menu" id="dclose">×</button></div><p class="kick" style="margin-top:12px">Mon niveau</p><div class="lvl">${lvlHTML()}</div>` +
    IA.MENU.map(g => g.href ? `<a href="#${g.href}" class="dform" data-k="${g.href}">${g.n}</a>` : `<h4>${g.n}</h4>` + g.items.map(i => `<a href="#${i[0]}" data-k="${i[0]}"><i style="background:${i[3]}"></i>${i[1]}</a>`).join("")).join("");
  IA.nav = open => { document.body.classList.toggle("nav-open", open); IA.$("#burger").setAttribute("aria-expanded", open); };
  IA.$("#burger").addEventListener("click", () => IA.nav(!document.body.classList.contains("nav-open")));
  IA.$("#veil").addEventListener("click", () => IA.nav(false));
  IA.$("#dclose").addEventListener("click", () => IA.nav(false));

  /* ---------- Recherche globale ---------- */
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  let INDEX = null;
  const buildIndex = () => {
    const L = [];
    ALL.forEach(p => L.push({ty:"Page", t:p.n, s:p.d, h:p.h, c:p.c, x:p.n+" "+p.d}));
    IA.SITUATIONS.forEach(s => L.push({ty:"Situation", t:s.titre, s:s.cycle+" · "+s.disc+" · "+T[s.theme].nom, h:"sit-"+s.id, c:T[s.theme].c, x:[s.titre,s.cycle,s.disc,T[s.theme].nom,s.probleme,s.proposition,s.prompt].join(" "), lv:s.niveau}));
    IA.PROTOS.forEach(p => L.push({ty:"Prototype", t:p.nom, s:p.cyc, h:"proto-"+p.id, c:"#b86e00", x:[p.nom,p.cyc,p.desc].join(" "), lv:p.niv}));
    (IA.LABLIST||[]).forEach(l => L.push({ty:"Laboratoire", t:l[1], s:l[2], h:"labo-"+l[0], c:"#ff2e74", x:l[1]+" "+l[2]+" "+(l[3]||"")}));
    IA.IDEES.forEach(i => L.push({ty:"Idée", t:i.t, s:i.d+" · "+i.k, h:"idee-"+i.id, c:"#00a6c7", x:[i.t,i.d,i.k,i.b,i.p,i.o].join(" "), lv:i.cy}));
    (IA.PROJETS||[]).forEach(p => L.push({ty:"Projet", t:p.titre, s:p.chrono, h:"projet-"+p.id, c:"#11a36b", x:[p.titre,p.chrono,p.objectif,p.livrable].join(" "), lv:p.niv==="tous"?undefined:p.niv}));
    IA.NOUV.forEach(n => L.push({ty:"Nouveauté", t:n.t, s:n.cat, h:"nouveautes", c:"#1f4bff", x:[n.t,n.quoi,n.cat].join(" ")}));
    L.forEach(e => e.n = norm(e.x)); return L;
  };
  const sbox = IA.$("#search");
  IA.openSearch = (q="") => {
    INDEX = INDEX || buildIndex();
    sbox.innerHTML = `<div class="s-in"><div class="row" style="flex-wrap:nowrap"><input id="sq" type="search" placeholder="Rechercher : allophone, escape game, simulateur, évaluation, CE1…" aria-label="Rechercher" autocomplete="off"><button class="btn o" id="sx" type="button">Fermer</button></div><p class="small mute" id="sn" style="margin:8px 2px"></p><div id="sr"></div></div>`;
    sbox.hidden = false; const inp = IA.$("#sq"); inp.value = q; inp.focus();
    const run = () => { const Q = norm(inp.value.trim()).split(/\s+/).filter(Boolean);
      if (!Q.length) { IA.$("#sn").textContent = "Tapez un mot : la recherche porte sur les pages, situations, prototypes, laboratoires, idées et nouveautés."; IA.$("#sr").innerHTML = `<div class="row">${["allophone","escape game","simulateur","grille","maternelle","créativité","RGPD","podcast"].map(w=>`<button class="chip" data-w="${w}" type="button" style="border:0;cursor:pointer;min-height:36px">${w}</button>`).join("")}</div>`; return; }
      const R = INDEX.filter(e => Q.every(w => e.n.includes(w)) && (!e.lv || IA.lvlOK(e.lv)));
      IA.$("#sn").textContent = `${R.length} résultat${R.length>1?"s":""}${IA.lvl!=="tout"?" (filtre de niveau actif)":""}`;
      const G = ["Page","Situation","Prototype","Laboratoire","Nouveauté","Idée"];
      IA.$("#sr").innerHTML = G.map(g => { const r = R.filter(e => e.ty === g); if (!r.length) return ""; return `<h4>${g}s <span class="mute">(${r.length})</span></h4>` + r.slice(0, g === "Idée" ? 12 : 8).map(e => `<a class="sres" href="#${e.h}" style="--c:${e.c}"><b>${esc(e.t)}</b><span class="small mute">${esc(e.s)}</span></a>`).join("") + (g === "Idée" && r.length > 12 ? `<a class="sres" href="#galerie" data-gq="${esc(inp.value)}"><b>Voir les ${r.length} idées dans la galerie</b></a>` : ""); }).join("") || `<p class="mute">Aucun résultat. Essayez un mot plus court.</p>`; };
    inp.addEventListener("input", run); run();
    sbox.onclick = e => { const w = e.target.closest("[data-w]"); if (w) { inp.value = w.dataset.w; run(); return; } const gq = e.target.closest("[data-gq]"); if (gq) IA.store.set("gq", gq.dataset.gq); if (e.target.closest("a") || e.target.id === "sx" || e.target === sbox) closeSearch(); };
  };
  const closeSearch = () => { sbox.hidden = true; sbox.innerHTML = ""; };
  IA.$("#sbtn").addEventListener("click", () => IA.openSearch());
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { IA.nav(false); closeMega(); if (!sbox.hidden) closeSearch(); }
    if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) { e.preventDefault(); IA.openSearch(); }
  });

  /* ---------- Fil d'Ariane ---------- */
  const crumb = (h, key, arg) => {
    if (h === "accueil") return "";
    let parts = [];
    const p = IA.findPage(h);
    if (p) parts = [p.g, p.n];
    else if (key === "situation") { const s = IA.SITUATIONS.find(x => x.id === arg); if (s) parts = [`<a href="#theme-${s.theme}">${T[s.theme].nom}</a>`, "Situation"]; }
    else if (key === "outils") { const x = IA.PROTOS.find(q => q.id === arg); parts = ["Expérimenter", `<a href="#outils">Prototypes</a>`, x ? x.nom : ""]; }
    else if (key === "projet") parts = [`<a href="#projets">Projets</a>`, "Fiche projet"];
    else if (key === "labos") parts = ["Expérimenter", `<a href="#labos">Laboratoires</a>`];
    else if (key === "idee") parts = ["Expérimenter", `<a href="#galerie">Galerie</a>`, "Idée"];
    else if (h === "formateur") parts = ["Mode formateur"];
    if (key === "escale") { const e = (IA.ESCALES||[]).find(x => x.n === +arg); parts = [`<a href="#voyage">Le voyage</a>`, e ? `Escale ${e.n} · ${e.nom}` : ""]; }
    const lv = IA.lvl === "tout" ? "" : `<span class="chip ${IA.lvl}" style="margin-left:auto">Niveau : ${IA.lvl === "p" ? "école" : "collège-lycée"} <button type="button" data-lv="tout" aria-label="Retirer le filtre de niveau" style="border:0;background:none;cursor:pointer;font-weight:800">×</button></span>`;
    const n = IA.escaleOf ? IA.escaleOf(h, key, arg) : 0, vu = IA.store.get("voyvu", {});
    const frise = n ? `<span class="frise" aria-label="Escale ${n} du voyage">${(IA.ESCALES||[]).map(e => `<a href="#${e.id}" class="fd${e.n === n ? " on" : ""}${vu[e.n] ? " vu" : ""}" style="--c:${e.acc}" title="Escale ${e.n} · ${e.nom}"${e.n === n ? ' aria-current="step"' : ""}>${e.n}</a>`).join("")}<b>Escale ${n} · ${IA.ESCALES[n-1].nom}</b></span>` : "";
    return `<div class="cr-in"><span class="mute">Vous êtes ici :</span> <a href="#accueil">Accueil</a>${parts.filter(Boolean).map(x => ` <span class="mute">›</span> ${x}`).join("")}${frise}${lv}</div>`;
  };

  /* ---------- « Et ensuite ? » ---------- */
  const NEXT = {
    primaire:["theme-pedagogie","outils","spirale"], secondaire:["theme-didactique","outils","spirale"], spirale:["galerie","labos","primaire"], bibliotheque:["galerie","outils","labos"],
    "theme-pedagogie":["theme-didactique","labos","galerie"], "theme-didactique":["theme-evaluation","labos","spirale"], "theme-creativite":["labos","galerie","outils"], "theme-evaluation":["theme-suivi","labos","boite"],
    "theme-suivi":["theme-ressources","outils","ethique"], "theme-outils":["outils","labos","galerie"], "theme-ressources":["theme-creativite","galerie","outils"], "theme-ethique":["boite","nouveautes","voyage"],
    labos:["galerie","outils","theme-creativite"], outils:["labos","galerie","theme-outils"], galerie:["labos","boite","spirale"], nouveautes:["ethique","voyage","boite"], ethique:["boite","nouveautes","voyage"], boite:["galerie","epilogue","voyage"], projets:["depot","travaux","labos"], depot:["travaux","projets","ethique"], travaux:["projets","depot","galerie"]
  };
  const nextBlock = (h, key, arg) => { const n = IA.escaleOf ? IA.escaleOf(h, key, arg) : 0;
    let L = [];
    if (n) L.push(Object.assign({}, IA.escPage(n + 1), {kick: n < 4 ? "Escale suivante" : "Le voyage"}), Object.assign({}, IA.escPage(n), {kick: "Revenir à l'escale " + n}));
    (NEXT[h] || (n ? [] : ["voyage","galerie","bibliotheque"])).map(IA.findPage).filter(Boolean).forEach(p => { if (L.length < 3 && !L.some(x => x.h === p.h)) L.push(p); });
    if (n && key !== "escale" && L.length < 3) L.push(IA.findPage("bibliotheque"));
    if (!L.length) return "";
    return `<section class="band alt next"><div class="in"><h2>Et ensuite ?</h2><div class="grid g3">${L.slice(0,3).map(p => `<a class="card link" href="#${p.h}" style="border-top:6px solid ${p.c}"><p class="kick">${p.kick || p.g}</p><h3 style="margin:0 0 4px">${p.n}</h3><p class="small mute" style="margin:0">${p.d}</p></a>`).join("")}</div></div></section>`; };

  /* ---------- Retour au déroulé formateur ---------- */
  document.addEventListener("click", e => { if (e.target.closest("#fdet a")) IA.store.set("ff", true); });
  const ffBack = h => { const on = IA.store.get("ff", false) && h !== "formateur"; if (h === "formateur") IA.store.set("ff", false);
    const st = IA.store.get("form", {cur:0}); IA.$("#ffback").innerHTML = on ? `<a class="ffb" href="#formateur">◀ Retour au déroulé · bloc ${st.cur + 1}</a>` : ""; };

  /* ---------- Routeur ---------- */
  IA.render = keep => {
    const h = (location.hash || "#accueil").slice(1) || "accueil";
    let key = h, arg = null;
    for (const [pre, k] of [["projet-","projet"],["theme-","theme"],["sit-","situation"],["proto-","outils"],["idee-","idee"],["labo-","labos"],["escale-","escale"]]) if (h.startsWith(pre)) { key = k; arg = h.slice(pre.length); }
    if (h === "parcours") key = "voyage";
    const v = IA.views[key] || IA.views.accueil, main = IA.$("#main"), y = window.scrollY;
    try { main.innerHTML = v.html(arg) + (v.noNext ? "" : nextBlock(h, key, arg)); v.init && v.init(arg); }
    catch (err) { main.innerHTML = `<section class="band"><div class="in"><h2>Cette page n'a pas pu s'afficher</h2><p class="mute">${esc(err.message)}</p><a class="btn" href="#accueil">Revenir à l'accueil</a></div></section>`; console.error(err); }
    IA.$("#crumbs").innerHTML = crumb(h, key, arg);
    IA.$$(".mi").forEach(b => { const g = IA.MENU.find(m => m.k === b.dataset.g); b.classList.toggle("on", g ? g.items.some(i => i[0] === h) || (g.k === "biblio" && ["theme","outils","labos","idee","situation"].includes(key)) || (g.k === "voyage" && key === "escale") || (g.k === "proj" && key === "projet") : h === "formateur"); });
    IA.$$("#drawernav [data-k]").forEach(a => a.classList.toggle("on", a.dataset.k === h));
    ffBack(h); IA.nav(false); closeMega();
    if (keep === true) window.scrollTo(0, y); else { window.scrollTo(0, 0); if (!IA.present) main.focus({preventScroll:true}); }
  };
  window.addEventListener("hashchange", () => IA.render());
  IA.render();
}
