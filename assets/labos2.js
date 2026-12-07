/* Laboratoires V2 : élève fictif, une ressource cinq supports, fabrique d'escape game, machine à contraintes, quiz pédagogie/didactique. Tout est calculé dans le navigateur, rien n'est envoyé. */
window.IA = window.IA || {};
{
  const IA = window.IA, esc = IA.esc;
  const pick = a => a[Math.floor(Math.random()*a.length)];
  const say = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "fr-FR"; u.rate = .9; speechSynthesis.speak(u); } catch(e) { IA.toast("Synthèse vocale indisponible sur ce navigateur"); } };

  /* ---------- L'élève fictif : tester une consigne ---------- */
  const VERBES = ["lis","lisez","écris","écrivez","entoure","entourez","souligne","soulignez","relie","reliez","colorie","coloriez","calcule","calculez","complète","complétez","explique","expliquez","justifie","justifiez","compare","comparez","observe","observez","découpe","découpez","colle","collez","réponds","répondez","trace","tracez","indique","indiquez","propose","proposez","rédige","rédigez","décris","décrivez","classe","classez","analyse","analysez","argumente","argumentez","cite","citez","range","rangez","dessine","dessinez","recopie","recopiez","choisis","choisissez","vérifie","vérifiez","mesure","mesurez","résous","résolvez"];
  const analyse = t => {
    const phr = t.split(/[.!?;:]+/).map(s => s.trim()).filter(s => s.length > 2);
    const mots = (t.toLowerCase().match(/[a-zàâçéèêëîïôûùüÿœæ'-]+/g) || []);
    const longs = [...new Set(mots.filter(m => m.replace(/['-]/g,"").length >= 10))];
    const verbes = mots.filter(m => VERBES.includes(m));
    const neg = (t.match(/\b(ne|n')\s?\w+\s(pas|plus|jamais|rien|aucun)/gi) || []).length + (t.match(/\bsans\b/gi) || []).length;
    const pron = (t.match(/\b(le|la|les|en|y|lui|leur)\s(?=[a-zé]+(ez|e|s)\b)/gi) || []).length;
    const mpp = mots.length / Math.max(1, phr.length);
    return {phr:phr.length, mots:mots.length, mpp, longs, verbes, neg, pron};
  };
  const PROFILS = [
    ["Inès","CE2, arrivée d'Ukraine il y a 4 mois, français niveau A1, lit l'ukrainien et un peu l'anglais", a => [a.mpp > 12 && "phrases trop longues pour un lecteur A1 (au-delà de 12 mots)", a.longs.length > 1 && `mots peu fréquents : ${a.longs.slice(0,4).join(", ")}`, a.neg && "la négation inverse le sens de la consigne et peut passer inaperçue", a.pron && "pronoms de reprise difficiles à rattacher"].filter(Boolean), "Ajouter un pictogramme par verbe d'action, un exemple fait, et une version de la consigne dans la langue de la famille relue par un adulte."],
    ["Tom","CM1, dyslexique, comprend très bien à l'oral, lecture lente et coûteuse", a => [a.mots > 30 && `${a.mots} mots à décoder avant de commencer`, a.longs.length > 2 && "beaucoup de mots longs, coûteux à déchiffrer", a.phr > 3 && "plusieurs phrases à garder en mémoire"].filter(Boolean), "Proposer la consigne lue (audio), en police plus grande et interlignée, et découper en étapes numérotées."],
    ["Lucas","6e, troubles de l'attention, démarre vite, oublie la deuxième partie", a => [a.verbes.length > 1 && `${a.verbes.length} actions dans une seule consigne (${[...new Set(a.verbes)].join(", ")}) : la deuxième risque d'être oubliée`, a.phr > 2 && "consigne longue : l'attention décroche avant la fin"].filter(Boolean), "Une action par ligne, cases à cocher, et un « contrat » visible : ce que je dois rendre."],
    ["Maya","4e, très à l'aise, finit vite et s'ennuie", a => [a.verbes.length < 2 && "une seule tâche : rien pour aller plus loin", !/justif|expliqu|pourquoi|argument/i.test(a._t) && "pas de demande de justification : réussite possible sans raisonner"].filter(Boolean), "Ajouter un défi facultatif (« et si… ? ») ou une demande d'explication de la démarche."],
    ["Yanis","2de, bon lecteur, mais lit en diagonale et répond à côté", a => [a.neg && "une négation à repérer : piège pour un lecteur pressé", !/\d|tableau|ligne|paragraphe|document/i.test(a._t) && "aucun repère précis (document, ligne, nombre attendu)"].filter(Boolean), "Faire reformuler la consigne par un camarade avant de commencer, et préciser le format attendu."]
  ];
  IA.LABS.eleve = {
    html:()=>`<div class="grid g2"><div><label class="field">Votre consigne<textarea id="el-t" rows="5">Lisez attentivement le document 2 puis, sans utiliser la calculatrice, calculez la consommation moyenne d'énergie de la famille et justifiez si elle peut prétendre à l'aide proposée par la municipalité.</textarea></label><button class="btn s" id="el-go" style="margin-top:10px">Tester sur cinq élèves fictifs</button>
      <div class="out small" id="el-a" style="margin-top:14px"></div></div><div id="el-p"></div></div>
      <p class="callout small" style="margin-top:12px">Analyse locale, simple et volontairement approximative : elle sert à regarder sa consigne avec les yeux d'élèves différents. Les profils sont fictifs. Votre connaissance de vos élèves réels reste la référence.</p><div id="el-pr" style="margin-top:12px"></div>`,
    init(el){ const go = () => { const t = el.querySelector("#el-t").value; const a = analyse(t); a._t = t;
      el.querySelector("#el-a").innerHTML = `<b>Mesures</b> : ${a.phr} phrase(s), ${a.mots} mots, ${a.mpp.toFixed(1)} mots par phrase, ${a.verbes.length} verbe(s) d'action, ${a.neg} négation(s), ${a.longs.length} mot(s) long(s).`;
      el.querySelector("#el-p").innerHTML = PROFILS.map(p => { const r = p[2](a); return `<div class="lab" style="padding:14px;margin-bottom:10px;border-color:${r.length?"#ff6b1a":"#11a36b"}"><b>${p[0]}</b> <span class="small mute">${p[1]}</span><p class="small" style="margin:6px 0">${r.length ? "⚠ " + r.join(" ; ") : "✓ Rien de bloquant repéré pour ce profil."}</p>${r.length?`<p class="small mute" style="margin:0">Piste : ${p[3]}</p>`:""}</div>`; }).join("");
      el.querySelector("#el-pr").innerHTML = `<p class="kick">Pour aller plus loin avec une IA (aucune donnée d'élève réel)</p>` + IA.prompt(`Voici une consigne destinée à une classe hétérogène : « ${t} »\nJoue successivement le rôle de cinq élèves fictifs (un élève allophone débutant, un élève dyslexique, un élève avec des troubles de l'attention, un élève très avancé, un lecteur pressé). Pour chacun, dis ce qu'il comprend, ce qu'il risque de faire, et où il bloque.\nPropose ensuite trois réécritures de la consigne : une version simplifiée en étapes numérotées, une version avec un exemple, une version avec un défi facultatif. Ne change pas l'objectif d'apprentissage. Je choisirai.`, "Prompt élève fictif"); };
      el.querySelector("#el-go").onclick = go; go(); }
  };

  /* ---------- Une ressource, cinq supports (CUA) ---------- */
  const SUPPORTS = [
    ["Texte facile à lire","#ff6b1a","Phrases courtes, un mot difficile expliqué, vocabulaire du quotidien.", t => `Réécris ce texte en français facile à lire et à comprendre (règles FALC) : phrases de moins de 12 mots, une idée par phrase, mots fréquents, explique entre parenthèses les deux mots les plus difficiles. Garde toutes les notions importantes.\n\n${t}`],
    ["Version audio","#1f4bff","Le texte lu à voix haute : écoute autonome, réécoute à volonté.", t => `Écris un script de 1 minute 30 pour lire ce contenu à voix haute à des élèves, avec un ton vivant, deux pauses pour poser une question, et une phrase de résumé à la fin.\n\n${t}`],
    ["Schéma ou carte visuelle","#11a36b","Les idées clés reliées par des flèches, avec pictogrammes.", t => `Transforme ce contenu en carte mentale : une idée centrale, 4 branches maximum, 3 mots par branche, et propose un pictogramme simple pour chaque branche. Donne le résultat sous forme de liste indentée que je pourrai dessiner.\n\n${t}`],
    ["Activité de manipulation","#f5b301","Cartes à trier, objets, mise en scène : comprendre avec les mains.", t => `À partir de ce contenu, propose une activité de manipulation de 15 minutes sans écran (cartes à trier, étiquettes à ranger, objets, mime). Liste le matériel à préparer et la consigne à donner aux élèves.\n\n${t}`],
    ["Version plurilingue","#8b5cf6","Les mots clés traduits dans les langues de la classe, avec l'image.", t => `Extrais les 8 mots clés de ce contenu. Pour chacun, donne une définition très simple en français, puis sa traduction en anglais, en roumain et en arabe (adapte aux langues de ma classe). Signale les traductions à faire vérifier par un locuteur.\n\n${t}`]
  ];
  IA.LABS.cua = {
    html:()=>`<label class="field">Votre ressource (un paragraphe de cours, un texte documentaire…)<textarea id="cu-t" rows="5">Le cycle de l'eau. L'eau des océans et des lacs s'évapore sous l'effet de la chaleur du Soleil. La vapeur d'eau monte, se refroidit en altitude et se condense pour former des nuages. L'eau retombe ensuite sous forme de précipitations : pluie, neige ou grêle. Elle ruisselle, s'infiltre dans le sol ou rejoint les rivières, puis la mer. Le cycle recommence.</textarea></label>
      <div class="row" style="margin-top:10px"><button class="btn s" id="cu-go">Décliner en cinq supports</button><button class="btn o sm" id="cu-say">▶ Écouter le texte</button></div><div class="grid g2" id="cu-o" style="margin-top:14px"></div>
      <p class="callout b small" style="margin-top:12px"><b>Conception universelle des apprentissages</b> : on ne prépare pas une version « pour les élèves en difficulté », on offre plusieurs portes d'entrée à toute la classe. Chaque élève choisit ou alterne. L'objectif d'apprentissage reste le même pour tous.</p>`,
    init(el){ const t = () => el.querySelector("#cu-t").value.trim();
      const go = () => { el.querySelector("#cu-o").innerHTML = SUPPORTS.map(s => `<div class="lab" style="padding:16px;border-color:${s[1]}"><h4 style="margin:0 0 4px;color:${s[1]}">${s[0]}</h4><p class="small mute" style="margin:0 0 8px">${s[2]}</p>${IA.prompt(s[3](t()), s[0])}</div>`).join("") + `<div class="lab" style="padding:16px"><h4 style="margin:0 0 4px">Et l'enseignant ?</h4><p class="small">Il relit chaque support, vérifie l'exactitude scientifique, supprime ce qui n'apporte rien et décide quels supports proposer, à qui et quand. Cinq supports n'est pas une obligation : deux bien choisis valent mieux.</p></div>`; };
      el.querySelector("#cu-go").onclick = go; el.querySelector("#cu-say").onclick = () => say(t()); go(); }
  };

  /* ---------- Fabrique d'escape game ---------- */
  const ENIGMES = {
    code:["Cadenas à code","Un calcul, une date ou un classement donne un code à 3 ou 4 chiffres."],
    mot:["Mot caché","Des lettres trouvées dans les bonnes réponses forment un mot."],
    puzzle:["Puzzle","Remettre dans l'ordre des étapes, des images ou des morceaux de texte."],
    intrus:["Intrus","Trouver l'élément qui ne va pas dans une série et justifier."],
    carte:["Carte au trésor","Se repérer sur un plan ou une carte pour trouver la cachette."],
    message:["Message codé","Décoder un message (miroir, alphabet décalé, pictogrammes)."],
    langue:["Énigme plurilingue","L'indice est écrit dans une autre langue de la classe."]
  };
  const ESC_ST = ["Univers","Notion","Énigmes","Scénario"];
  IA.LABS.escape = {
    html:()=>`<div class="tabs" id="es-st">${ESC_ST.map((s,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===0}">${i+1}. ${s}</button>`).join("")}</div><div id="es-b" style="margin-top:14px"></div><div class="row" style="margin-top:12px"><button class="btn o sm" id="es-prev">◀ Étape précédente</button><button class="btn s sm" id="es-next">Étape suivante ▶</button></div>`,
    init(el){ const S = IA.store.get("escape", {u:"Le laboratoire du professeur Hibou a été fermé par erreur : il faut retrouver la formule avant 45 minutes.", c:"C3", d:"Sciences", n:"Les états de l'eau et les changements d'état", e:["code","puzzle","intrus","mot"], i:0});
      const save = () => IA.store.set("escape", S);
      const B = [
        () => `<label class="field">Le récit de départ<textarea id="es-u" rows="3">${esc(S.u)}</textarea></label><p class="small mute">Idées : un musée fermé, une capsule temporelle, un message d'une classe partenaire du réseau, un robot en panne.</p><div class="row"><button class="btn o sm" data-r="1" type="button">Proposer un autre univers</button></div>`,
        () => `<div class="grid g3"><label class="field">Niveau<select id="es-c">${["C2","C3","C4","2de","CT"].map(c=>`<option ${c===S.c?"selected":""}>${c}</option>`).join("")}</select></label><label class="field">Discipline<input id="es-d" value="${esc(S.d)}"></label><label class="field">Notion à réinvestir<input id="es-n" value="${esc(S.n)}"></label></div><p class="callout y small">Un escape game réinvestit une notion déjà travaillée : il consolide et motive, il ne remplace pas l'apprentissage.</p>`,
        () => `<p class="small">Choisissez 3 à 5 énigmes (l'ordre de clic sera l'ordre du jeu).</p><div class="row" id="es-e">${Object.entries(ENIGMES).map(([k,v])=>`<button type="button" class="btn sm ${S.e.includes(k)?"s":"o"}" data-e="${k}" title="${esc(v[1])}">${S.e.includes(k)?(S.e.indexOf(k)+1)+". ":""}${v[0]}</button>`).join("")}</div><ul class="small" style="margin-top:12px">${S.e.map(k=>`<li><b>${ENIGMES[k][0]}</b> : ${ENIGMES[k][1]}</li>`).join("")}</ul>`,
        () => `<div class="out small"><b>${esc(S.u)}</b><br>${S.c} · ${esc(S.d)} · ${esc(S.n)}<ol>${S.e.map((k,i)=>`<li><b>${ENIGMES[k][0]}</b> → ${i<S.e.length-1?"donne l'indice qui ouvre l'étape suivante":"donne la solution finale"}</li>`).join("")}</ol>Prévoir : une carte « coup de pouce » par énigme, des rôles dans chaque équipe (lecteur, gardien du temps, secrétaire), un débriefing de 10 minutes sur la notion.</div><p class="kick" style="margin-top:12px">Prompt pour faire rédiger les énigmes</p>${IA.prompt(`Je prépare un escape game pédagogique de 45 minutes, niveau ${S.c}, en ${S.d}, pour réinvestir la notion suivante : ${S.n}.\nRécit : ${S.u}\nRédige ${S.e.length} énigmes dans cet ordre : ${S.e.map(k=>ENIGMES[k][0]).join(", ")}. Chaque énigme doit mobiliser la notion (pas seulement de la logique), indiquer la réponse attendue, un coup de pouce, et le lien avec l'énigme suivante.\nVérifie l'exactitude scientifique de chaque énigme. Termine par trois questions de débriefing. Je relirai et adapterai.`,"Prompt escape game")}`
      ];
      const UNIV = ["Une capsule temporelle de 1926 vient d'être découverte dans la cour : elle ne s'ouvrira qu'avec le bon code.","Le robot de la classe a perdu la mémoire : il faut reconstruire son programme.","Une classe partenaire d'un autre lycée du réseau nous a envoyé un message codé.","Le musée de la ville a été fermé : un tableau a disparu et les indices sont dans la salle.","L'équipage d'une station spatiale doit réparer quatre systèmes avant le retour sur Terre."];
      const read = () => { const g = id => el.querySelector(id); if (g("#es-u")) S.u = g("#es-u").value; if (g("#es-c")) { S.c = g("#es-c").value; S.d = g("#es-d").value; S.n = g("#es-n").value; } save(); };
      const show = i => { read(); S.i = Math.max(0, Math.min(3, i)); save(); el.querySelectorAll("#es-st button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === S.i)); el.querySelector("#es-b").innerHTML = B[S.i](); el.querySelector("#es-prev").disabled = S.i === 0; el.querySelector("#es-next").disabled = S.i === 3; };
      el.querySelector("#es-st").onclick = e => { const b = e.target.closest("[data-i]"); if (b) show(+b.dataset.i); };
      el.querySelector("#es-prev").onclick = () => show(S.i - 1); el.querySelector("#es-next").onclick = () => show(S.i + 1);
      el.querySelector("#es-b").addEventListener("click", e => { const r = e.target.closest("[data-r]"); if (r) { S.u = pick(UNIV.filter(u => u !== S.u)); save(); show(0); }
        const b = e.target.closest("[data-e]"); if (b) { const k = b.dataset.e; S.e = S.e.includes(k) ? S.e.filter(x => x !== k) : (S.e.length < 5 ? S.e.concat(k) : S.e); if (S.e.length >= 5 && !S.e.includes(k)) IA.toast("Cinq énigmes au maximum"); save(); show(2); } });
      show(S.i || 0); }
  };

  /* ---------- Machine à contraintes créatives ---------- */
  const DECKS = [
    ["Format", "#ff2e74", ["un podcast de 2 minutes","une bande dessinée de 6 cases","un objet à fabriquer","un jeu de plateau","un journal de 2050","une exposition de 5 objets","un spot publicitaire","une lettre à un personnage","un procès","une chanson","un tutoriel vidéo","une carte au trésor","un débat mouvant","une infographie","un roman-photo"]],
    ["Contrainte", "#1f4bff", ["sans aucun mot écrit","en 3 minutes chrono","avec un seul objet","dans deux langues","du point de vue d'un objet","en commençant par la fin","avec une erreur volontaire cachée","en 50 mots exactement","à la manière d'un conte","en équipe muette","avec seulement des formes géométriques","pour un enfant de 5 ans","en inversant les rôles","avec un budget imaginaire de 10 €","sans le mot le plus évident"]],
    ["Pour qui ?", "#11a36b", ["les parents","une classe de maternelle","un élève nouvellement arrivé","le maire de la ville","un extraterrestre","une classe d'un autre pays du réseau","un scientifique sceptique","les élèves de l'an prochain","un personnage historique","un grand-parent","un journaliste","un inspecteur bienveillant"]]
  ];
  IA.LABS.contraintes = {
    html:()=>`<label class="field">La notion ou le thème travaillé<input id="co-n" value="La photosynthèse"></label><div class="row" style="margin-top:10px"><button class="btn r" id="co-go">Tirer trois cartes</button><span class="small mute">Cliquez sur une carte pour ne retirer qu'elle.</span></div>
      <div class="grid g3" id="co-c" style="margin-top:14px"></div><div id="co-p" style="margin-top:14px"></div>
      <p class="callout small" style="margin-top:12px">La contrainte libère la créativité : elle oblige à quitter les solutions habituelles. Tirez les cartes devant la classe, ou demandez aux élèves de les tirer eux-mêmes. L'IA peut proposer des pistes à l'enseignant, mais la production reste celle des élèves.</p>`,
    init(el){ let cur = DECKS.map(d => pick(d[2]));
      const draw = () => { const n = el.querySelector("#co-n").value;
        el.querySelector("#co-c").innerHTML = DECKS.map((d,i) => `<button type="button" data-k="${i}" class="lab" style="text-align:left;cursor:pointer;border-color:${d[1]};font:inherit;color:inherit"><span class="kick" style="color:${d[1]}">${d[0]}</span><b style="font-size:1.25em;display:block">${cur[i]}</b></button>`).join("");
        el.querySelector("#co-p").innerHTML = `<p class="out"><b>Le défi</b> : sur « ${esc(n)} », réaliser ${cur[0]}, ${cur[1]}, pour ${cur[2]}.</p>` + IA.prompt(`Je suis enseignant. Mes élèves vont relever ce défi créatif : sur la notion « ${n} », réaliser ${cur[0]}, ${cur[1]}, destiné à ${cur[2]}.\nNe fais pas le travail à leur place. Propose-moi : 1) ce que ce défi oblige à comprendre de la notion ; 2) trois questions pour relancer un groupe bloqué ; 3) quatre critères de réussite simples ; 4) une variante plus facile et une plus exigeante.`, "Prompt contraintes"); };
      el.querySelector("#co-go").onclick = () => { cur = DECKS.map(d => pick(d[2])); draw(); };
      el.querySelector("#co-c").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) { const i = +b.dataset.k; cur[i] = pick(DECKS[i][2].filter(x => x !== cur[i])); draw(); } });
      el.querySelector("#co-n").addEventListener("change", draw); draw(); }
  };

  /* ---------- Quiz : pédagogie ou didactique ? ---------- */
  const QZ = [
    ["Je demande à l'IA comment organiser des îlots pour que chacun ait un rôle pendant le travail de groupe.","p","Organisation de la classe et des interactions : c'est pédagogique, transversal à toutes les disciplines."],
    ["Je demande à l'IA quelles conceptions erronées les élèves de CM1 ont sur la flottaison.","d","Les représentations initiales liées à un savoir précis relèvent de la didactique des sciences."],
    ["Je fais analyser l'erreur « 32 − 18 = 26 » pour comprendre son origine.","d","L'erreur est analysée comme symptôme d'un obstacle lié à la numération de position : didactique des mathématiques."],
    ["Je fais proposer trois façons de motiver une classe de 3e en fin de trimestre.","p","La motivation et l'engagement concernent la conduite de la classe : pédagogie."],
    ["Je demande à l'IA de choisir des exemples qui distinguent masse et poids sans ambiguïté.","d","Le choix des exemples et contre-exemples d'une notion est un geste didactique."],
    ["Je fais préparer un plan de travail avec des tâches au choix et un contrat.","p","Le plan de travail est un dispositif de différenciation et d'autonomie : pédagogique."],
    ["Je fais construire une progression sur les temps du passé du CE2 au CM2.","d","Ordonner les savoirs d'une discipline dans le temps, c'est de la didactique."],
    ["Je fais rédiger des rôles (gardien du temps, porte-parole) pour un débat.","p","La gestion des rôles et de la parole relève de la pédagogie."],
    ["Je fais identifier pourquoi les élèves confondent « a » et « à » et quelle activité y remédier.","d","Identifier l'obstacle linguistique et la remédiation ciblée : didactique du français. La forme de l'activité, elle, sera pédagogique."],
    ["Je fais proposer une évaluation par contrat de confiance plutôt qu'un contrôle surprise.","p","Le mode d'évaluation et le climat de classe : pédagogie. Le contenu des questions, lui, est didactique."]
  ];
  IA.LABS.quiz = {
    html:()=>`<p class="small">Pour chaque demande faite à une IA, l'enseignant travaille-t-il surtout sa <b style="color:#ff6b1a">pédagogie</b> (conduite de la classe) ou sa <b style="color:#1f4bff">didactique</b> (le savoir et son appropriation) ?</p><div id="qz-o"></div><div class="row" style="margin-top:12px"><button class="btn o sm" id="qz-r">Recommencer</button><span id="qz-s" class="small"></span></div>`,
    init(el){ let rep = {};
      const draw = () => { const ok = Object.entries(rep).filter(([i,v]) => QZ[i][1] === v).length, n = Object.keys(rep).length;
        el.querySelector("#qz-s").innerHTML = n ? `<b>${ok} / ${n}</b> bonnes réponses${n===QZ.length?" · Dans la vraie vie, une même séance mobilise toujours les deux : la distinction aide à formuler des demandes plus précises à l'IA.":""}` : "";
        el.querySelector("#qz-o").innerHTML = QZ.map((q,i) => { const r = rep[i]; return `<div class="lab" style="padding:14px;margin-top:10px${r?`;border-color:${r===q[1]?"#11a36b":"#ff2e74"}`:""}"><p style="margin:0 0 8px"><b>${i+1}.</b> ${q[0]}</p>${r ? `<p class="small" style="margin:0"><b>${r===q[1]?"✓ Oui":"✗ Plutôt"} ${q[1]==="p"?"pédagogie":"didactique"}</b>. ${q[2]}</p>` : `<div class="row"><button class="btn sm s" data-q="${i}" data-v="p">Pédagogie</button><button class="btn sm m" data-q="${i}" data-v="d">Didactique</button></div>`}</div>`; }).join(""); };
      el.querySelector("#qz-o").addEventListener("click", e => { const b = e.target.closest("[data-q]"); if (b) { rep[b.dataset.q] = b.dataset.v; draw(); } });
      el.querySelector("#qz-r").onclick = () => { rep = {}; draw(); }; draw(); }
  };
}
