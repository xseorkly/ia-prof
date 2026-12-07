/* Noyau : navigation, thèmes, icônes, copie, mémoire locale. Aucune donnée n'est envoyée. */
window.IA = window.IA || {};
{
  const IA = window.IA;

  IA.THEMES = {
    pedagogie: {nom:"Pédagogie", c:"#ff6b1a", court:"Concevoir, diversifier, différencier, engager",
      desc:"Organiser les situations d'apprentissage : séances, séquences, différenciation, coopération, projet, autonomie, engagement."},
    didactique:{nom:"Didactique", c:"#1f4bff", court:"Comprendre la notion et les obstacles des élèves",
      desc:"Penser le savoir lui-même : obstacles, représentations, erreurs, prérequis, progression, situations-problèmes, cohérence objectifs-évaluation."},
    creativite:{nom:"Créativité", c:"#ff2e74", court:"Idéation de l'enseignant, créativité des élèves",
      desc:"Faire de l'IA un partenaire d'idéation : escape games, univers narratifs, SCAMPER, six chapeaux, design thinking, créations multimodales."},
    evaluation:{nom:"Évaluation", c:"#11a36b", court:"Diagnostiquer, réguler, remédier",
      desc:"Évaluations diagnostiques et formatives, grilles critériées, analyse d'erreurs, rétroactions, autoévaluation, évaluer le processus."},
    suivi:{nom:"Suivi et inclusion", o:"Suivi, inclusion", c:"#00a6c7", court:"Accompagner chaque parcours",
      desc:"Données anonymisées, besoins pédagogiques, CUA, allophones, plans de travail, orientation, entretiens avec les familles."},
    outils:{nom:"Créer ses outils", c:"#f5b301", court:"Des applications sans programmer",
      desc:"Décrire en langage naturel un outil dont la classe a besoin, puis le tester, le corriger, le valider : jeux, simulateurs, tableaux de bord."},
    ressources:{nom:"Ressources multimodales", o:"Ressources", c:"#8b5cf6", court:"Une ressource, dix supports",
      desc:"Albums, podcasts, vidéos, infographies, cartes mentales, schémas, documents accessibles : transformer une ressource pour chaque âge et chaque besoin."},
    ethique:{nom:"Éthique et RGPD", c:"#16133a", court:"Garder la main, protéger les élèves",
      desc:"Données personnelles, biais, hallucinations, propriété intellectuelle, sobriété, effort cognitif, posture professionnelle."}
  };

  IA.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  IA.$ = (s, r=document) => r.querySelector(s);
  IA.$$ = (s, r=document) => [...r.querySelectorAll(s)];

  IA.store = {
    get(k, d){ try { const v = localStorage.getItem("iaprof-"+k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
    set(k, v){ try { localStorage.setItem("iaprof-"+k, JSON.stringify(v)); } catch(e){} }
  };

  IA.toast = msg => { const t = IA.$("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(IA._tt); IA._tt = setTimeout(()=>t.classList.remove("on"), 1800); };

  IA.copy = txt => {
    const done = () => IA.toast("Prompt copié ✓");
    const fb = () => { const ta=document.createElement("textarea"); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(e){} ta.remove(); done(); };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, fb); else fb();
  };

  /* Bloc de prompt copiable */
  IA.prompt = (txt, label) => `<div class="prompt">${label?`<b style="display:block;color:#ffc533;font-family:var(--txt);margin-bottom:6px">${IA.esc(label)}</b>`:""}<button class="cp" type="button" data-cp>Copier</button><span class="pt">${IA.esc(txt)}</span></div>`;
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-cp]");
    if (b) { const p = b.parentElement.querySelector(".pt"); IA.copy(p.innerText); b.textContent="Copié ✓"; setTimeout(()=>b.textContent="Copier",1500); }
  });

  /* Icônes simples (SVG) par discipline ou thème */
  const P = {
    livre:'<path d="M6 10c6-3 12-3 18 0v26c-6-3-12-3-18 0z M24 10c6-3 12-3 18 0v26c-6-3-12-3-18 0z" fill="#fff" stroke="#16133a" stroke-width="2.2" stroke-linejoin="round"/>',
    nombre:'<rect x="6" y="6" width="36" height="36" rx="8" fill="#fff" stroke="#16133a" stroke-width="2.2"/><path d="M14 18h8M18 14v8M28 18h8M14 32l6-6M14 26l6 6M28 29h8M32 25v0M32 33v0" stroke="#16133a" stroke-width="2.6" stroke-linecap="round"/>',
    sciences:'<path d="M19 6h10M21 6v12L10 38c-1 2 0 4 3 4h22c3 0 4-2 3-4L27 18V6" fill="#fff" stroke="#16133a" stroke-width="2.2" stroke-linejoin="round"/><circle cx="21" cy="33" r="3" fill="#ff2e74"/><circle cx="28" cy="29" r="2" fill="#1f4bff"/>',
    monde:'<circle cx="24" cy="24" r="17" fill="#fff" stroke="#16133a" stroke-width="2.2"/><path d="M7 24h34M24 7c-6 6-6 28 0 34M24 7c6 6 6 28 0 34" fill="none" stroke="#16133a" stroke-width="2"/>',
    art:'<path d="M24 6C13 6 6 14 6 23c0 8 6 12 11 10 3-1 5 1 4 4-1 4 2 6 6 5 10-2 15-9 15-17C42 14 34 6 24 6z" fill="#fff" stroke="#16133a" stroke-width="2.2"/><circle cx="16" cy="19" r="3" fill="#ff6b1a"/><circle cx="25" cy="14" r="3" fill="#ffc533"/><circle cx="33" cy="20" r="3" fill="#1f4bff"/>',
    musique:'<path d="M18 34V12l20-5v22" fill="none" stroke="#16133a" stroke-width="2.6"/><ellipse cx="13" cy="34" rx="6" ry="5" fill="#fff" stroke="#16133a" stroke-width="2.2"/><ellipse cx="33" cy="30" rx="6" ry="5" fill="#fff" stroke="#16133a" stroke-width="2.2"/>',
    sport:'<circle cx="24" cy="24" r="17" fill="#fff" stroke="#16133a" stroke-width="2.2"/><path d="M24 7c4 6 4 28 0 34M8 18c8 3 24 3 32 0M8 30c8-3 24-3 32 0" fill="none" stroke="#16133a" stroke-width="2"/>',
    techno:'<circle cx="24" cy="24" r="8" fill="#fff" stroke="#16133a" stroke-width="2.2"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" stroke="#16133a" stroke-width="2.6" stroke-linecap="round"/>',
    langue:'<path d="M6 10h24v16H16l-6 6v-6H6z" fill="#fff" stroke="#16133a" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 22h20v14h-4v5l-6-5H22z" fill="#ffc533" stroke="#16133a" stroke-width="2.2" stroke-linejoin="round"/>',
    coeur:'<path d="M24 40S7 30 7 18c0-6 5-10 10-10 3 0 6 2 7 5 1-3 4-5 7-5 5 0 10 4 10 10 0 12-17 22-17 22z" fill="#fff" stroke="#16133a" stroke-width="2.2"/>',
    graph:'<path d="M7 41h34M9 41V7" stroke="#16133a" stroke-width="2.4"/><rect x="14" y="26" width="6" height="13" fill="#fff" stroke="#16133a" stroke-width="2"/><rect x="24" y="17" width="6" height="22" fill="#ffc533" stroke="#16133a" stroke-width="2"/><rect x="34" y="10" width="6" height="29" fill="#fff" stroke="#16133a" stroke-width="2"/>',
    idee:'<path d="M24 6a12 12 0 0 0-7 22c1 1 2 3 2 5h10c0-2 1-4 2-5a12 12 0 0 0-7-22z" fill="#ffc533" stroke="#16133a" stroke-width="2.2"/><path d="M19 37h10M20 42h8" stroke="#16133a" stroke-width="2.4" stroke-linecap="round"/>',
    code:'<rect x="5" y="9" width="38" height="30" rx="6" fill="#fff" stroke="#16133a" stroke-width="2.2"/><path d="M17 19l-6 5 6 5M31 19l6 5-6 5M26 16l-4 16" fill="none" stroke="#16133a" stroke-width="2.4" stroke-linecap="round"/>',
    bouclier:'<path d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z" fill="#fff" stroke="#16133a" stroke-width="2.2"/><path d="M17 24l5 5 9-10" fill="none" stroke="#11a36b" stroke-width="3" stroke-linecap="round"/>',
    philo:'<circle cx="24" cy="16" r="9" fill="#fff" stroke="#16133a" stroke-width="2.2"/><path d="M10 42c1-9 7-14 14-14s13 5 14 14" fill="#fff" stroke="#16133a" stroke-width="2.2"/><path d="M33 7c4 0 7 3 7 6" stroke="#ff2e74" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
  };
  IA.icon = (k, size=48) => `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">${P[k]||P.idee}</svg>`;
  IA.DISC_ICON = {"Français":"livre","Langage":"langue","Lecture-écriture":"livre","Mathématiques":"nombre","Sciences":"sciences","SVT":"sciences","Physique-chimie":"sciences","Technologie":"techno","Questionner le monde":"monde","Histoire-géographie":"monde","EMC":"coeur","Langues vivantes":"langue","Arts plastiques":"art","Éducation musicale":"musique","EPS":"sport","SES":"graph","Philosophie":"philo","SNT":"code","NSI":"code","Interdisciplinaire":"idee","Vie de classe":"coeur","EMI":"monde","Orientation":"idee"};

  IA.views = {};
}
