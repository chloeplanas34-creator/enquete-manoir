/* =========================================================
   GAME — moteur d'enquête (état, faits, déductions, interrogatoires, progression)
   Aucune dépendance au DOM : tout passe par les écouteurs (GAME.on).
   ========================================================= */
const GAME = (() => {
  const LS_KEY = 'enquete.v2';
  const LEVELS = [
    { xp: 0, nom: 'Stagiaire', ico: '🪪' }, { xp: 100, nom: 'Agent', ico: '🔰' }, { xp: 280, nom: 'Inspecteur', ico: '🕵️' },
    { xp: 500, nom: 'Inspecteur principal', ico: '🎖️' }, { xp: 750, nom: 'Commissaire', ico: '⭐' }, { xp: 950, nom: 'Grand Détective', ico: '👑' }
  ];
  const BADGES = [
    { id: 'premiere', nom: 'Première affaire', ico: '📁', desc: 'Boucler une première enquête.', test: c => true },
    { id: 'resolue', nom: 'Justice rendue', ico: '⚖️', desc: 'Démasquer un coupable.', test: c => c.culprit },
    { id: 'sansfaute', nom: 'Sans faute', ico: '🎯', desc: 'Toutes les réponses justes et des preuves solides.', test: c => c.allRight && c.good >= c.need },
    { id: 'lynx', nom: 'Œil de lynx', ico: '🔎', desc: "Trouver toutes les pièces d'une affaire.", test: c => c.allClues },
    { id: 'flair', nom: 'Flair', ico: '🧠', desc: 'Démasquer un coupable sans aucun conseil.', test: c => c.culprit && c.hints === 0 },
    { id: 'aveux', nom: 'Aveux complets', ico: '🗣️', desc: 'Faire craquer un suspect en interrogatoire.', test: c => c.cracked > 0 },
    { id: 'toile', nom: "Toile d'araignée", ico: '🕸️', desc: 'Valider 8 déductions dans une même enquête.', test: c => c.ded >= 8 },
    { id: 'eclair', nom: 'Éclair', ico: '⚡', desc: 'Résoudre une affaire en moins de 25 minutes.', test: c => c.culprit && c.minutes < 25 },
    { id: 'coup', nom: 'Coup de théâtre', ico: '🎭', desc: 'Déclencher un rebondissement.', test: c => c.twists > 0 },
    { id: 'avocat', nom: 'Avocat du doute', ico: '🛡️', desc: 'Innocenter deux suspects par vos déductions.', test: c => c.refuted >= 2 },
    { id: 'trois', nom: 'Triple étoile', ico: '🌟', desc: 'Obtenir 3 étoiles sur une affaire.', test: c => c.stars === 3 },
    { id: 'dossiers', nom: 'Dossiers classés', ico: '🗄️', desc: 'Démasquer le coupable de chaque affaire.', test: () => CASES().every(k => P.done[k.id] && P.done[k.id].solved) },
    { id: 'legende', nom: 'Légende du Yard', ico: '👑', desc: 'Atteindre le rang de Grand Détective.', test: () => levelIdx(P.xp) >= 5 }
  ];
  const TONES = { courtois: [1, 0], neutre: [0, 0], ferme: [-1, 1] };

  let P = null, SAVES = {}, CASE = null, ST = null;
  const L = { change: [], twist: [], toast: [], deduce: [], levelup: [], secret: [] };
  const on = (k, f) => L[k].push(f);
  const emit = (k, ...a) => L[k].forEach(f => { try { f(...a); } catch (e) { console.error(e); } });
  const CASES = () => window.CASES || [];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

  /* ---------- persistance ---------- */
  function newProfile() {
    return { xp: 0, badges: [], history: [], done: {}, stats: { cases: 0, solved: 0, clues: 0, ded: 0, ints: 0, conf: 0, time: 0, twists: 0, hints: 0 }, settings: { sound: true, rain: true }, name: '' };
  }
  function load() {
    try { const o = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); if (o) { P = o.profile; SAVES = o.saves || {}; } } catch (e) {}
    if (!P) P = newProfile();
    P.settings = Object.assign({ sound: true, rain: true }, P.settings);
  }
  function save() { try { localStorage.setItem(LS_KEY, JSON.stringify({ profile: P, saves: SAVES })); } catch (e) {} }
  function resetAll() { P = newProfile(); SAVES = {}; CASE = null; ST = null; save(); }

  /* ---------- niveaux ---------- */
  function levelIdx(xp) { let i = 0; LEVELS.forEach((l, k) => { if (xp >= l.xp) i = k; }); return i; }
  function levelInfo() {
    const i = levelIdx(P.xp), cur = LEVELS[i], nxt = LEVELS[i + 1];
    return { i, ...cur, next: nxt || null, pct: nxt ? Math.round((P.xp - cur.xp) / (nxt.xp - cur.xp) * 100) : 100 };
  }

  /* ---------- accès données ---------- */
  const clue = id => CASE.indices[id];
  const sus = id => CASE.suspects.find(s => s.id === id);
  const ded = id => (CASE.deductions || []).find(d => d.id === id);
  const lieu = id => CASE.lieux.find(l => l.id === id);
  function node(id) {
    if (CASE.indices[id]) { const c = CASE.indices[id]; return { kind: 'clue', id, titre: c.titre, ico: c.ico, type: c.type }; }
    const s = sus(id); if (s) return { kind: 'sus', id, titre: s.nom, ico: '👤', s };
    const d = ded(id); if (d) return { kind: 'ded', id, titre: d.titre, ico: '💡', d };
    return null;
  }

  /* ---------- faits ---------- */
  function has(id) {
    if (!id) return true;
    if (id[0] === '!') return !has(id.slice(1));
    const m = /^(trust|press):([\w-]+)>=(\d+)$/.exec(id);
    if (m) { const I = ST.ints[m[2]]; return !!I && I[m[1]] >= +m[3]; }
    return ST.facts.includes(id);
  }
  const ok = req => !req || req.every(has);
  function addFact(id) { if (id && !ST.facts.includes(id)) { ST.facts.push(id); return true; } return false; }
  const addFacts = a => (a || []).forEach(addFact);
  const logAdd = (t, o) => ST.log.push(Object.assign({ t, at: Math.round(ST.t / 1000) }, o));

  /* ---------- démarrage ---------- */
  function newState(c) {
    return { v: 1, t: 0, found: [], facts: [], ded: [], links: [], pos: {}, ints: {}, notes: '', hyp: [], log: [], hints: 0, badLinks: 0, ev: [], done: null,
      tab: 'scene', lieu: c.lieux[0].id, visited: {}, twists: 0, wrongShown: 0, contradictions: 0 };
  }
  function start(id, fresh) {
    CASE = CASES().find(c => c.id === id); if (!CASE) return false;
    if (fresh || !SAVES[id]) { SAVES[id] = newState(CASE); }
    ST = SAVES[id];
    if (!ST.started) {
      ST.started = Date.now();
      (CASE.depart || []).forEach(i => discover(i, true));
      addFacts(CASE.faitsDepart);
    }
    ST.visited[ST.lieu] = true;
    tick(true);
    return true;
  }
  function restart(id) { delete SAVES[id]; save(); }
  function leave() { save(); CASE = null; ST = null; }
  const hasSave = id => !!SAVES[id] && !!SAVES[id].started;
  const isDone = id => !!(SAVES[id] && SAVES[id].done);

  /* ---------- découvertes ---------- */
  function discover(id, silent) {
    const c = clue(id); if (!c) { console.warn('indice inconnu', id); return false; }
    if (ST.found.includes(id)) return false;
    ST.found.push(id); addFact(id); addFacts(c.facts);
    logAdd('clue', { id });
    if (!silent) { emit('toast', `${c.ico} Nouvelle pièce : ${c.titre}`, 'clue'); }
    (c.gives || []).forEach(g => discover(g, silent));
    if (!silent) tick();
    return true;
  }
  function visit(id) { ST.lieu = id; ST.visited[id] = true; save(); emit('change'); }
  const lieuOpen = l => ok(l.req);
  const visibleObjs = l => (l.objets || []).filter(o => ok(o.req));

  function solvePuzzle(id, answer) {
    const c = clue(id), p = c.puzzle; if (!p || has('ok:' + id)) return true;
    let good = false;
    if (p.type === 'caesar') good = (+answer % 26) === p.shift;
    else if (p.type === 'code' || p.type === 'mot') good = norm(answer) === norm(p.answer);
    if (!good) { return false; }
    addFact('ok:' + id); addFacts(p.facts); logAdd('puzzle', { id });
    emit('toast', '🔓 ' + (p.okMsg || 'Déverrouillé !'), 'ok');
    (p.gives || []).forEach(g => discover(g, true));
    tick();
    return true;
  }
  function lab(id) {
    const c = clue(id); if (!c.lab || has('lab:' + id)) return false;
    if (c.lab.req && !ok(c.lab.req)) return false;
    addFact('lab:' + id); logAdd('lab', { id });
    (c.lab.gives || []).forEach(g => discover(g, true));
    addFacts(c.lab.facts);
    emit('toast', '🧪 Résultats du laboratoire reçus', 'clue');
    tick();
    return true;
  }

  /* ---------- tableau : ficelles & déductions ---------- */
  const nodeAvail = id => { const n = node(id); if (!n) return false; if (n.kind === 'sus') return true; return has(id); };
  const pairMatch = (d, a, b) => (d.a === a && d.b === b) || (d.a === b && d.b === a);
  function linkExists(a, b) { return ST.links.find(l => (l.a === a && l.b === b) || (l.a === b && l.b === a)); }
  function link(a, b) {
    if (a === b || !nodeAvail(a) || !nodeAvail(b)) return { r: 'bad' };
    if (linkExists(a, b)) return { r: 'exists' };
    const lk = { a, b, ok: null };
    ST.links.push(lk);
    const cand = (CASE.deductions || []).find(d => pairMatch(d, a, b));
    if (!cand) { ST.badLinks++; SND_safe('thread'); save(); emit('change'); return { r: 'none' }; }
    SND_safe('thread');
    const res = evalLinks();
    save(); emit('change');
    if (res.length) return { r: 'ded', d: res[0] };
    return { r: 'wait' };           // la déduction existe mais il manque des éléments
  }
  function unlink(a, b) { ST.links = ST.links.filter(l => !((l.a === a && l.b === b) || (l.a === b && l.b === a))); save(); emit('change'); }
  function evalLinks() {
    const made = [];
    ST.links.forEach(lk => {
      if (lk.ok) return;
      const d = (CASE.deductions || []).find(x => !has(x.id) && pairMatch(x, lk.a, lk.b));
      if (d && ok(d.req) && nodeAvail(lk.a) && nodeAvail(lk.b)) {
        lk.ok = d.id; ST.ded.push(d.id); addFact(d.id); addFacts(d.facts); logAdd('ded', { id: d.id });
        (d.gives || []).forEach(g => discover(g, true));
        made.push(d);
      }
    });
    made.forEach(d => { SND_safe('deduce'); emit('deduce', d); });
    if (made.length) runEvents();
    return made;
  }

  /* ---------- événements / rebondissements ---------- */
  function runEvents() {
    let again = true, guard = 0;
    while (again && guard++ < 20) {
      again = false;
      (CASE.events || []).forEach(ev => {
        if (!has('ev:' + ev.id) && ok(ev.req)) {
          addFact('ev:' + ev.id); ST.ev.push(ev.id); addFacts(ev.facts);
          (ev.gives || []).forEach(g => discover(g, true));
          logAdd('event', { id: ev.id });
          if (ev.twist) { ST.twists++; emit('twist', ev); }
          if (ev.toast) emit('toast', ev.toast, 'ok');
          again = true;
        }
      });
      if (evalLinksQuiet()) again = true;
    }
  }
  function evalLinksQuiet() {   // réévalue sans re-déclencher runEvents (évite la récursion)
    let any = false;
    ST.links.forEach(lk => {
      if (lk.ok) return;
      const d = (CASE.deductions || []).find(x => !has(x.id) && pairMatch(x, lk.a, lk.b));
      if (d && ok(d.req)) { lk.ok = d.id; ST.ded.push(d.id); addFact(d.id); addFacts(d.facts); logAdd('ded', { id: d.id }); (d.gives || []).forEach(g => discover(g, true)); SND_safe('deduce'); emit('deduce', d); any = true; }
    });
    return any;
  }
  function tick(silent) {
    runEvents();
    if (!silent) { save(); emit('change'); }
  }
  function SND_safe(n) { try { if (window.SND) SND.sfx(n); } catch (e) {} }

  /* ---------- interrogatoires ---------- */
  function IS(sid) {
    if (!ST.ints[sid]) { const s = sus(sid); ST.ints[sid] = { asked: [], shown: [], press: 0, trust: s.trust0 != null ? s.trust0 : 1, log: [], secrets: [], tried: {}, cracked: false, turns: 0 }; }
    return ST.ints[sid];
  }
  const suspectOpen = s => ok(s.req);
  function mood(sid) { const I = IS(sid); return I.cracked ? 'craque' : I.press >= 3 ? 'nerveux' : I.trust >= 4 ? 'detendu' : 'calm'; }
  function say(sid, w, t, k, extra) { const I = IS(sid); I.log.push(Object.assign({ w, t, k }, extra || {})); if (I.log.length > 120) I.log.shift(); }
  function bump(I, s, tone) {
    const [dt, dp] = (s.tone && s.tone[tone]) || TONES[tone] || [0, 0];
    I.trust = clamp(I.trust + dt, 0, 5); I.press = clamp(I.press + dp, 0, 5);
  }
  function topicState(sid, t) {
    const I = IS(sid), s = sus(sid);
    if (!ok(t.req)) return 'hidden';
    if (I.asked.includes(t.id)) return 'done';
    if (t.needTrust && I.trust < t.needTrust) return 'trust';
    if (t.needPress && I.press < t.needPress) return 'press';
    return 'open';
  }
  function askTopic(sid, tid, tone) {
    const s = sus(sid), I = IS(sid), t = s.topics.find(x => x.id === tid); if (!t) return;
    const st = topicState(sid, t); if (st === 'hidden') return;
    I.turns++; addFact('met:' + sid);
    if (st === 'done') { say(sid, 'det', t.q, 'q'); say(sid, 'sus', t.again || "Je vous l'ai déjà dit, inspecteur.", 'a'); save(); emit('change'); return; }
    say(sid, 'det', t.q, 'q', { tone });
    if (st === 'trust' || st === 'press') {
      if (!I.tried[tid]) { I.tried[tid] = 1; if (st === 'trust' && tone === 'courtois') I.trust = clamp(I.trust + 1, 0, 5); if (st === 'press' && tone === 'ferme') { I.press = clamp(I.press + 1, 0, 5); } }
      say(sid, 'sus', (st === 'trust' ? s.refuse && s.refuse.trust : s.refuse && s.refuse.press) || (st === 'trust' ? "Je ne vous connais pas assez pour en parler." : "Je n'ai rien à ajouter. Pas maintenant."), 'a', { refus: st });
      checkSecrets(sid); save(); emit('change'); return;
    }
    const txt = (tone === 'ferme' && t.aF) || (tone === 'courtois' && t.aC) || t.a;
    I.asked.push(tid); addFact('topic:' + sid + ':' + tid);
    bump(I, s, tone);
    say(sid, 'sus', txt, 'a', { tid });
    addFacts(t.facts); (t.gives || []).forEach(g => discover(g, true));
    stat('ints');
    checkSecrets(sid); runEvents(); save(); emit('change');
  }
  function present(sid, cid) {
    const s = sus(sid), I = IS(sid), c = clue(cid); if (!c) return;
    I.turns++; addFact('met:' + sid);
    say(sid, 'det', 'Vous présentez : ' + c.titre, 'ev', { cid });
    const r = s.preuves && s.preuves[cid];
    if (I.shown.includes(cid)) { say(sid, 'sus', "Vous m'avez déjà montré cela. Ma réponse n'a pas changé.", 'a'); save(); emit('change'); return; }
    if (!r || !ok(r.req)) {
      ST.wrongShown++;
      say(sid, 'sus', (r && r.refus) || (s.defaut || "Et alors ? Je ne vois pas le rapport avec moi."), 'a', { vain: true });
      save(); emit('change'); return;
    }
    I.shown.push(cid); addFact('shown:' + sid + ':' + cid);
    I.press = clamp(I.press + (r.press || 0), 0, 5); I.trust = clamp(I.trust + (r.trust || 0), 0, 5);
    say(sid, 'sus', r.a, 'a', { contra: !!r.contradiction });
    if (r.contradiction) { ST.contradictions++; addFact('contra:' + sid + ':' + cid); SND_safe('secret'); }
    addFacts(r.facts); (r.gives || []).forEach(g => discover(g, true));
    checkSecrets(sid); runEvents(); save(); emit('change');
  }
  function pause(sid) {
    const I = IS(sid), s = sus(sid);
    if ((I.pauses || 0) >= 2) return false;
    I.pauses = (I.pauses || 0) + 1; I.trust = clamp(I.trust + 1, 0, 5); I.press = clamp(I.press - 1, 0, 5);
    say(sid, 'sys', "Vous proposez un verre d'eau et quelques minutes de répit. L'atmosphère se détend.", 'sys');
    say(sid, 'sus', s.apaise || '… Merci. Posez votre question, je vous écoute.', 'a');
    save(); emit('change'); return true;
  }
  function checkSecrets(sid) {
    const s = sus(sid), I = IS(sid);
    (s.secrets || []).forEach(sec => {
      if (I.secrets.includes(sec.id)) return;
      if (sec.press && I.press < sec.press) return;
      if (sec.trust && I.trust < sec.trust) return;
      if (!ok(sec.req)) return;
      I.secrets.push(sec.id); addFact('secret:' + sid + ':' + sec.id); addFacts(sec.facts);
      if (sec.crack) { I.cracked = true; addFact('cracked:' + sid); stat('conf'); }
      say(sid, 'sus', sec.a, 'secret', { titre: sec.titre || (sec.crack ? 'Il craque !' : 'Une confidence'), crack: !!sec.crack });
      (sec.gives || []).forEach(g => discover(g, true));
      logAdd('secret', { sid, id: sec.id });
      emit('secret', s, sec);
    });
  }
  const stat = k => { P.stats[k] = (P.stats[k] || 0) + 1; };

  /* ---------- conseils ---------- */
  function hint() {
    const nm = id => (node(id) || {}).titre || id;
    // 1. lieu jamais visité
    const nv = CASE.lieux.find(l => lieuOpen(l) && !ST.visited[l.id]);
    if (nv) return `Vous n'avez pas encore exploré « ${nv.nom} ».`;
    // 2. objets non examinés
    for (const l of CASE.lieux) { if (!lieuOpen(l)) continue; const left = visibleObjs(l).filter(o => !has(o.clue)); if (left.length) return `Il reste des éléments à examiner dans « ${l.nom} ».`; }
    // 3. suspect jamais interrogé
    const ns = CASE.suspects.find(s => suspectOpen(s) && !has('met:' + s.id));
    if (ns) return `Vous n'avez pas encore interrogé ${ns.nom}.`;
    // 4. énigmes
    for (const id of ST.found) { const c = clue(id); if (c.puzzle && !has('ok:' + id)) return `« ${c.titre} » cache un secret : ${c.puzzle.hint || 'examinez-le attentivement.'}`; }
    // 5. laboratoire
    for (const id of ST.found) { const c = clue(id); if (c.lab && !has('lab:' + id) && ok(c.lab.req)) return `« ${c.titre} » pourrait être analysé au laboratoire.`; }
    // 6. preuves à présenter
    for (const s of CASE.suspects) { if (!suspectOpen(s)) continue; const I = IS(s.id);
      for (const cid of Object.keys(s.preuves || {})) { const r = s.preuves[cid]; if (has(cid) && ok(r.req) && !I.shown.includes(cid)) return `Confrontez ${s.nom} à la pièce « ${nm(cid)} ».`; } }
    // 7. sujets verrouillés par la confiance / la pression
    for (const s of CASE.suspects) { if (!suspectOpen(s)) continue; for (const t of s.topics) { const stt = topicState(s.id, t); if (stt === 'trust') return `${s.nom} ne se confiera que si vous gagnez sa confiance (ton courtois).`; if (stt === 'press') return `${s.nom} esquive : peut-être faut-il le mettre sous pression (ton ferme, preuves à l'appui).`; } }
    // 8. déductions
    const pd = (CASE.deductions || []).find(d => !has(d.id) && nodeAvail(d.a) && nodeAvail(d.b));
    if (pd) return pd.hint || `Sur le tableau, essayez de rapprocher « ${nm(pd.a)} » et « ${nm(pd.b)} ».`;
    const pd2 = (CASE.deductions || []).find(d => !has(d.id));
    if (pd2) return 'Il vous manque encore des éléments : retournez interroger, ou confrontez les suspects aux pièces.';
    return 'Vous avez rassemblé de quoi conclure. Rendez-vous dans l\'onglet « Conclusion ».';
  }
  function useHint() { ST.hints++; P.stats.hints++; save(); return hint(); }

  /* ---------- chronologie ---------- */
  function timeline() {
    return ST.found.map(id => clue(id)).filter(c => c.heure).map(c => ({ h: c.heure, titre: c.titre, ico: c.ico, id: c.id, note: c.heureTxt || '' })).sort((a, b) => a.h.localeCompare(b.h));
  }
  function progress() {
    const tc = Object.keys(CASE.indices).length, td = (CASE.deductions || []).length;
    return Math.round((ST.found.length + ST.ded.length) / (tc + td) * 100);
  }

  /* ---------- conclusion ---------- */
  function conclude(ans, proofs) {
    const A = CASE.accusation, rm = {}; let rightN = 0, totalN = 0;
    A.questions.forEach(q => { const r = ans[q.id] === q.right; rm[q.id] = r; if (q.id !== 'coupable') { totalN++; if (r) rightN++; } });
    const culprit = !!rm.coupable;
    const good = proofs.filter(p => A.preuves.good.includes(p)).length;
    const ctx = { ans, culprit, rm, rightN, totalN, allRight: culprit && rightN === totalN, good, need: A.preuves.need, nProofs: proofs.length, has, ST };
    const end = A.endings.find(e => e.when(ctx)) || A.endings[A.endings.length - 1];
    const totalClues = Object.keys(CASE.indices).length, totalDed = (CASE.deductions || []).length;
    const comp = (ST.found.length / totalClues) * 0.5 + (totalDed ? ST.ded.length / totalDed : 1) * 0.5;
    const refuted = ST.ded.filter(i => (ded(i) || {}).refute).length;
    const cracked = Object.values(ST.ints).filter(i => i.cracked).length;
    let score = (end.base != null ? end.base : 50) + comp * 30 - Math.min(15, ST.hints * 5) - Math.min(10, Math.round(ST.badLinks * 0.5));
    score = clamp(Math.round(score), 0, 100);
    const stars = end.ton === 'lose' ? 0 : score >= 80 ? 3 : score >= 55 ? 2 : 1;
    const prev = P.done[CASE.id];
    const mult = end.ton === 'lose' ? 0.15 : prev && prev.solved ? 0.3 : 1;
    let xp = Math.round(CASE.xp * score / 100 * mult);
    const minutes = Math.round(ST.t / 60000);
    const bctx = { culprit, allRight: ctx.allRight, good, need: ctx.need, allClues: ST.found.length >= totalClues, hints: ST.hints, cracked, ded: ST.ded.length, minutes, twists: ST.twists, refuted, stars };
    const oldLvl = levelIdx(P.xp);
    // statistiques
    P.stats.cases++; if (culprit) P.stats.solved++; P.stats.clues += ST.found.length; P.stats.ded += ST.ded.length; P.stats.time += Math.round(ST.t / 1000); P.stats.twists += ST.twists;
    P.done[CASE.id] = { solved: !!(culprit || (prev && prev.solved)), best: Math.max(score, prev ? prev.best : 0), stars: Math.max(stars, prev ? prev.stars : 0), count: (prev ? prev.count : 0) + 1 };
    const newBadges = [];
    BADGES.forEach(b => { if (!P.badges.includes(b.id) && b.test(bctx)) { P.badges.push(b.id); newBadges.push(b); } });
    xp += newBadges.length * 15;
    P.xp += xp;
    BADGES.forEach(b => { if (!P.badges.includes(b.id) && (b.id === 'legende' || b.id === 'dossiers') && b.test(bctx)) { P.badges.push(b.id); newBadges.push(b); } });
    const newLvl = levelIdx(P.xp);
    const res = { ending: end.id, titre: end.titre, ton: end.ton, txt: end.txt, score, stars, xp, minutes, culprit, rm, good, need: ctx.need, rightN, totalN, newBadges: newBadges.map(b => b.id),
      lvlUp: newLvl > oldLvl ? newLvl : null, found: ST.found.length, totalClues, ded: ST.ded.length, totalDed, hints: ST.hints, ans, proofs, at: Date.now() };
    ST.done = res;
    P.history.unshift({ caseId: CASE.id, titre: CASE.titre, date: Date.now(), ending: end.titre, ton: end.ton, score, stars, minutes, xp, culprit });
    if (P.history.length > 60) P.history.pop();
    save(); emit('change');
    return res;
  }

  /* ---------- API ---------- */
  return {
    LEVELS, BADGES, TONES, on, emit, load, save, resetAll, levelInfo, levelIdx,
    get P() { return P; }, get C() { return CASE; }, get S() { return ST; },
    cases: CASES, start, restart, leave, hasSave, isDone, clue, sus, ded, lieu, node, has, ok, addFact,
    discover, visit, lieuOpen, visibleObjs, solvePuzzle, lab, nodeAvail, link, unlink, linkExists,
    IS, suspectOpen, mood, topicState, askTopic, present, pause, hint, useHint, timeline, progress, conclude, tick, evalLinks,
    caseUnlocked(i) { return i === 0 || !!P.done[CASES()[i - 1].id]; },
    addTime(ms) { if (ST && !ST.done) ST.t += ms; },
    stat
  };
})();
