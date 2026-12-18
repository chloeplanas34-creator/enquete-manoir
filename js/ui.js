/* =========================================================
   UI — écrans, tableau d'enquête, interrogatoires, modales
   ========================================================= */
const UI = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const app = $('#app'), layer = $('#layer'), toastBox = $('#toasts');
  const TYPES = { objet: 'Objet', document: 'Document', photo: 'Photographie', temoignage: 'Témoignage', message: 'Messages', analyse: 'Analyse labo' };
  const TABS = [['scene', '🔍', 'Scène'], ['proofs', '🗂️', 'Preuves'], ['board', '📌', 'Tableau'], ['suspects', '👥', 'Suspects'], ['notes', '📓', 'Carnet'], ['concl', '⚖️', 'Conclusion']];
  let screen = 'menu', view = 'scene', ivSid = null, ivMode = 'q', tone = 'neutre', filt = 'all', nbTab = 'notes', sel = null, briefId = null;
  let queue = [], twistOpen = false, modalOpen = false, newClues = new Set(), ivSeen = {}, typing = null, drag = null, boardScroll = [0, 0];
  const stars = (n, max = 3) => '★'.repeat(n) + `<span class="off">${'★'.repeat(max - n)}</span>`;
  const fmtT = ms => { const m = Math.floor(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; };
  const fmtClock = ms => { const s = Math.floor(ms / 1000); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const pips = (n, max = 5) => [...Array(max)].map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  const sfx = n => SND.sfx(n);

  /* ================= toasts & modales ================= */
  function toast(msg, kind = '') {
    const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = msg; toastBox.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 450); }, 2800);
    while (toastBox.children.length > 4) toastBox.firstChild.remove();
  }
  function showModal(html, cls = '') {
    modalOpen = true;
    layer.innerHTML = `<div class="backdrop" data-act="backdrop"><div class="modal paper ${cls}" role="dialog">${html}</div></div>`;
  }
  function closeModal() { layer.innerHTML = ''; modalOpen = false; twistOpen = false; pump(); }
  function pump() {
    if (modalOpen || twistOpen || !queue.length) return;
    const q = queue.shift();
    if (q.type === 'twist') showTwist(q.data); else if (q.type === 'ded') showDed(q.data);
  }
  function showTwist(ev) {
    twistOpen = true; sfx('twist');
    layer.innerHTML = `<div class="twist"><div class="inner"><div class="kick">REBONDISSEMENT</div><div class="big">${ev.twist.ico || '🎭'}</div><h2>${esc(ev.twist.titre)}</h2><p>${ev.twist.txt}</p><button class="btn red big" data-act="closeModal">Continuer l'enquête</button></div></div>`;
  }
  function showDed(d) {
    modalOpen = true;
    layer.innerHTML = `<div class="backdrop" data-act="backdrop"><div class="modal paper ded-pop" role="dialog"><span class="stamp green">DÉDUCTION</span><div class="bolt">💡</div><div class="mtitle">${esc(d.titre)}</div><div class="mbody"><p>${d.txt}</p>${d.refute ? '<p class="note">Un suspect est un peu plus clair… ou une fausse piste s\'éteint.</p>' : ''}</div><div class="modal-actions"><button class="btn ghost" data-act="closeModal">Noté</button><button class="btn" data-act="toBoardView">📌 Voir au tableau</button></div></div></div>`;
  }

  /* ================= navigation ================= */
  function go(name) { screen = name; render(); const a = $('#app'); a.scrollTop = 0; }
  function render() {
    closeModalSilent();
    ({ menu: rMenu, cases: rCases, brief: rBrief, game: rGame, end: rEnd, profile: rProfile }[screen] || rMenu)();
  }
  function closeModalSilent() { layer.innerHTML = ''; modalOpen = false; twistOpen = false; }

  /* ================= MENU ================= */
  function rMenu() {
    const lv = GAME.levelInfo(), P = GAME.P;
    const last = P.last && GAME.hasSave(P.last) && !GAME.isDone(P.last) ? GAME.cases().find(c => c.id === P.last) : null;
    app.innerHTML = `<div class="menu"><div class="bg">${ART.office()}</div>
      <div class="menu-ui"><div>
        <div class="logo"><small>Agence d'investigation · Paris, 1953</small><h1>DOSSIERS<br><em>NOIRS</em></h1>
        <p>Incarnez un détective. Fouillez les scènes de crime, interrogez les suspects, tendez vos ficelles sur le tableau… et démasquez le coupable.</p></div>
        <div class="menu-btns">
          ${last ? `<button class="btn" data-act="resume" data-id="${last.id}">▶ Reprendre l'enquête<span class="k">${esc(last.titre)}</span></button>` : ''}
          <button class="btn ${last ? 'dark' : ''}" data-act="toCases">📂 Les affaires</button>
          <button class="btn dark" data-act="toProfile">🪪 Mon dossier de détective</button>
          <button class="btn dark" data-act="toArchives">🗄️ Archives des affaires</button>
          <button class="btn dark" data-act="options">⚙️ Options &amp; son</button>
        </div></div>
        <div class="rankcard"><div class="lv">${lv.ico} ${P.name ? esc(P.name) + ' — ' : ''}${lv.nom}</div>
          <div class="bar" style="margin-top:8px"><i style="width:${lv.pct}%"></i></div>
          <div class="xp">${P.xp} XP${lv.next ? ` · encore ${lv.next.xp - P.xp} avant « ${lv.next.nom} »` : ' · rang maximal'}</div></div>
      </div></div>`;
  }

  /* ================= AFFAIRES ================= */
  function rCases() {
    const cs = GAME.cases(), P = GAME.P;
    app.innerHTML = `<div class="screen"><div class="screen-head"><button class="btn ghost sm" data-act="toMenu">← Menu</button><div><h1>Les affaires</h1><div class="sub">Chaque dossier est plus difficile que le précédent. Résolvez-en un pour desceller le suivant.</div></div></div>
      <div class="folders">${cs.map((c, i) => {
        const unlocked = GAME.caseUnlocked(i), d = P.done[c.id], prog = GAME.hasSave(c.id) && !GAME.isDone(c.id);
        let st = d && d.solved ? `<span class="st solved">RÉSOLUE</span>` : prog ? `<span class="st prog">EN COURS</span>` : d ? `<span class="st prog">CLASSÉE</span>` : unlocked ? `<span class="st new">NOUVELLE</span>` : '';
        return `<div class="folder ${unlocked ? '' : 'locked'}" data-no="${esc(c.dossier)}" style="animation-delay:${i * .08}s">${st}
          <div class="ico">${c.ico}</div><h3>${esc(c.titre)}</h3><div class="sub">${esc(c.sous)}</div><p>${esc(c.accroche)}</p>
          <div class="meta"><span class="diff">${'●'.repeat(c.difficulte)}${'○'.repeat(4 - c.difficulte)}</span><span>⏱ ${c.duree}</span><span>+${c.xp} XP</span></div>
          ${d ? `<div class="stars" style="margin-bottom:10px">${stars(d.stars)} <span style="font-size:12px;color:#5a4426;font-family:var(--type)">meilleur score ${d.best}/100</span></div>` : ''}
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-act="openBrief" data-id="${c.id}">${prog ? 'Reprendre' : d ? 'Revoir le dossier' : 'Ouvrir le dossier'}</button></div></div>`;
      }).join('')}</div></div>`;
  }

  /* ================= BRIEFING ================= */
  function rBrief() {
    const c = GAME.cases().find(x => x.id === briefId), prog = GAME.hasSave(c.id) && !GAME.isDone(c.id), done = GAME.isDone(c.id);
    app.innerHTML = `<div class="screen"><div class="wrapper"><div class="screen-head"><button class="btn ghost sm" data-act="toCases">← Les affaires</button></div>
      <div class="brief"><div class="side"><div class="polaroid" style="width:210px"><div class="tape"></div><div class="ph">${ART.portrait(c.victime.look, 'calm')}</div><div class="cap">${esc(c.victime.nom)}</div></div>
        <div style="text-align:center;color:var(--muted);font-size:13px;font-family:var(--type)">LA VICTIME<br>${esc(c.victime.profession)}, ${c.victime.age} ans</div></div>
      <div class="paper on-paper"><span class="stamp">CONFIDENTIEL</span><div class="mtype">Brigade criminelle · Dossier ${esc(c.dossier)}</div><h2 style="font-size:28px">${esc(c.titre)}</h2>
        <div class="meta-line"><span><b>Lieu :</b> ${esc(c.lieuTxt)}</span><span><b>Date :</b> ${esc(c.date)}</span><span><b>Cause :</b> ${esc(c.victime.cause)} (${esc(c.victime.heure)})</span><span><b>Difficulté :</b> <span class="diff">${'●'.repeat(c.difficulte)}${'○'.repeat(4 - c.difficulte)}</span></span><span><b>Durée :</b> ${c.duree}</span></div><hr>
        ${c.briefing}
        <h3>Les suspects</h3><div class="suspect-strip">${c.suspects.filter(s => !s.req).map(s => `<div class="polaroid"><div class="tape"></div><div class="ph">${ART.portrait(s.look)}</div><div class="cap">${esc(s.nom.split(' ')[0])}</div><div style="position:absolute;bottom:-1px;left:0;right:0;text-align:center;font-size:10px;color:var(--ink2);font-family:var(--type)">${esc(s.role)}</div></div>`).join('')}</div>
        <div class="modal-actions" style="justify-content:center;margin-top:26px">
          ${prog ? `<button class="btn red big" data-act="startCase" data-id="${c.id}">▶ Reprendre l'enquête</button><button class="btn ghost" data-act="confirmRestart" data-id="${c.id}">↻ Recommencer</button>`
            : done ? `<button class="btn red big" data-act="startCase" data-id="${c.id}" data-fresh="1">↻ Rejouer cette affaire</button>` : `<button class="btn red big" data-act="startCase" data-id="${c.id}" data-fresh="1">🔎 Commencer l'enquête</button>`}
        </div></div></div></div></div>`;
  }

  /* ================= COQUE DE JEU ================= */
  function rGame() {
    const C = GAME.C;
    app.innerHTML = `<div class="game"><header class="topbar"><button class="iconbtn" data-act="quit">☰ Menu</button>
      <div class="ttl"><small>Dossier ${esc(C.dossier)}</small>${esc(C.titre)}</div>
      <div class="prog"><small>Progression de l'enquête</small><div class="bar"><i id="progbar" style="width:0"></i></div></div><div class="grow"></div>
      <div class="timer" id="timer">00:00</div><button class="iconbtn" data-act="help" title="Comment mener l'enquête">❓</button><button class="iconbtn" data-act="hint" title="Demander un conseil (réduit votre score)">💡 Conseil</button>
      <button class="iconbtn" data-act="snd" id="sndbtn">${SND.state.on ? '🔊' : '🔇'}</button></header>
      <nav class="rail" id="rail"></nav><main class="stage" id="stage"></main></div>`;
    refreshGame();
  }
  function refreshGame() {
    if (screen !== 'game') return;
    const S = GAME.S, C = GAME.C; if (!S) return;
    const bsc = $('.board'); if (bsc) boardScroll = [bsc.scrollLeft, bsc.scrollTop];
    const bdg = { proofs: S.found.length, board: S.ded.length };
    $('#rail').innerHTML = TABS.map(([k, i, l]) => `<button class="${view === k ? 'act' : ''}" data-act="tab" data-tab="${k}"><span class="i">${i}</span>${l}${bdg[k] ? `<span class="bdg ${k === 'board' ? 'g' : ''}">${bdg[k]}</span>` : ''}</button>`).join('');
    const pb = $('#progbar'); if (pb) pb.style.width = GAME.progress() + '%';
    const st = $('#stage'); st.classList.toggle('fixed', (view === 'board') || (view === 'suspects' && ivSid));
    S.tab = view;
    const R = { scene: vScene, proofs: vProofs, board: vBoard, suspects: vSuspects, notes: vNotes, concl: vConcl }[view];
    st.innerHTML = `<div class="view" style="${st.classList.contains('fixed') ? 'height:100%' : ''}">${R()}</div>`;
    bindView();
  }
  function bindView() {
    if (view === 'scene') { const w = $('.scene-wrap'); if (w) w.addEventListener('pointermove', e => { const r = w.getBoundingClientRect(); w.style.setProperty('--mx', (e.clientX - r.left) + 'px'); w.style.setProperty('--my', (e.clientY - r.top) + 'px'); }); }
    if (view === 'board') bindBoard();
    if (view === 'suspects' && ivSid) bindInterro();
    if (view === 'notes' && nbTab === 'notes') { const t = $('#notes'); if (t) t.addEventListener('input', () => { GAME.S.notes = t.value; }); }
  }

  /* ---------- SCÈNE ---------- */
  function vScene() {
    const C = GAME.C, S = GAME.S, l = GAME.lieu(S.lieu);
    const objs = GAME.visibleObjs(l);
    const got = objs.filter(o => GAME.has(o.clue)).length;
    return `<div class="scene-layout"><div>
      <div class="scene-title"><h2>${esc(l.nom)}</h2><span>${got} / ${objs.length} éléments examinés</span></div>
      <div class="scene-wrap"><div class="scene-art">${ART.scene(l.deco)}</div>
        ${objs.map(o => `<button class="hs ${GAME.has(o.clue) ? 'found' : ''}" style="left:${o.x}%;top:${o.y}%" data-act="obj" data-clue="${o.clue}" aria-label="${esc(o.label)}">${o.ico}<span class="lbl">${esc(o.label)}</span></button>`).join('')}
        <div class="scene-light"></div></div>
      <p class="scene-note">${esc(l.desc)}</p></div>
      <aside><div class="side-card plan"><h4>🗺️ PLAN DES LIEUX</h4>${ART.plan(C.lieux, S.lieu, l2 => GAME.lieuOpen(l2))}</div>
      <div class="side-card lieu-list"><h4>📍 SE DÉPLACER</h4>${C.lieux.map(x => {
        const open = GAME.lieuOpen(x), vo = open ? GAME.visibleObjs(x) : [], g = vo.filter(o => GAME.has(o.clue)).length;
        return `<button class="${x.id === S.lieu ? 'cur' : ''} ${open ? '' : 'lk'}" data-act="goLieu" data-id="${x.id}">${open ? '🚪' : '🔒'} ${open ? esc(x.nom) : '???'}${open ? `<span class="n">${g}/${vo.length}</span>` : ''}</button>`;
      }).join('')}</div></aside></div>`;
  }

  /* ---------- PREUVES ---------- */
  function vProofs() {
    const S = GAME.S, ids = S.found.slice().reverse();
    const types = ['all', ...Object.keys(TYPES).filter(t => S.found.some(i => GAME.clue(i).type === t))];
    const list = ids.filter(i => filt === 'all' || GAME.clue(i).type === filt);
    return `<div class="scene-title"><h2 style="color:var(--gold2)">🗂️ Pièces à conviction</h2><span>${S.found.length} pièces recueillies</span></div>
      <div class="filters">${types.map(t => `<button class="${filt === t ? 'act' : ''}" data-act="filter" data-t="${t}">${t === 'all' ? 'Tout' : TYPES[t]}</button>`).join('')}</div>
      ${list.length ? `<div class="pgrid">${list.map((id, i) => { const c = GAME.clue(id); return `<button class="pcard t-${c.type} ${newClues.has(id) ? 'new' : ''}" data-act="clue" data-id="${id}" style="animation-delay:${Math.min(i, 12) * .03}s">${c.heure ? `<span class="h">${c.heure.replace(':', ' h ')}</span>` : ''}<div class="ic">${c.ico}</div><b>${esc(c.titre)}</b><div class="t">${TYPES[c.type]}${c.puzzle && !GAME.has('ok:' + id) ? ' · 🔒' : ''}</div></button>`; }).join('')}</div>` : `<div class="empty">Aucune pièce pour l'instant. Explorez la scène : cliquez sur les éléments entourés.</div>`}`;
  }

  /* ---------- fiche pièce ---------- */
  const caesarStr = (str, s) => str.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + s + 26) % 26 + 65));
  function smsHTML(th) {
    return th.map(t => `<div class="sms-th"><h5>💬 ${esc(t.who)}</h5>${t.msgs.map(m => `<div class="bub ${m[0]}">${esc(m[2])}<small>${m[1].replace(':', ' h ')}</small></div>`).join('')}</div>`).join('');
  }
  function puzzleHTML(id) {
    const p = GAME.clue(id).puzzle;
    if (p.type === 'caesar') return `<div class="puzzle"><h4>🔐 Décodeur à décalage</h4><div class="cipher">${esc(p.cipher)}</div>
      <div class="wheel"><span>Décalage</span><input type="range" min="0" max="25" value="0" id="shift" data-id="${id}"><span class="num" id="shnum">0</span></div>
      <div class="decoded" id="dec">${esc(p.cipher)}</div><p style="font-size:13px;color:#b3a685;margin-top:8px;font-style:italic">${esc(p.hint || '')}</p></div>`;
    if (p.type === 'code') return `<div class="puzzle"><h4>🔐 Serrure à code</h4><div class="digits" id="digits">${[...Array(p.len)].map((_, i) => `<div class="dg"><button data-act="dg" data-i="${i}" data-d="1">▲</button><div class="v" data-v="0">0</div><button data-act="dg" data-i="${i}" data-d="-1">▼</button></div>`).join('')}</div>
      <div style="text-align:center"><button class="btn sm" data-act="tryCode" data-id="${id}">Essayer ce code</button></div><p style="font-size:13px;color:#b3a685;margin-top:10px;font-style:italic">${esc(p.hint || '')}</p></div>`;
    return `<div class="puzzle"><h4>🔐 Mot de passe</h4><input type="text" id="pw" autocomplete="off" placeholder="…"><div style="text-align:center;margin-top:10px"><button class="btn sm" data-act="tryWord" data-id="${id}">Valider</button></div><p style="font-size:13px;color:#b3a685;margin-top:10px;font-style:italic">${esc(p.hint || '')}</p></div>`;
  }
  function openClue(id) {
    const c = GAME.clue(id), S = GAME.S, solved = GAME.has('ok:' + id); newClues.delete(id);
    let b = '';
    if (c.photo) b += `<div class="polaroid photo-frame"><div class="tape"></div><div class="ph">${c.photo.ico}</div><div class="cap">${esc(c.photo.cap)}</div></div>`;
    b += c.txt; if (c.sms) b += smsHTML(c.sms);
    if (c.puzzle) {
      if (!solved) b += puzzleHTML(id);
      else { if (c.puzzle.type === 'caesar') b += `<div class="decoded ok">${esc(c.puzzle.clair)}</div>`; if (c.txtOk) b += c.txtOk; }
    }
    if (c.lab) {
      if (GAME.has('lab:' + id)) b += `<div class="labbox">🧪 <span>Analyse reçue :</span> ${c.lab.gives.map(g => `<button class="btn sm dark" data-act="clue" data-id="${g}">${GAME.clue(g).ico} ${esc(GAME.clue(g).titre)}</button>`).join('')}</div>`;
      else if (GAME.ok(c.lab.req)) b += `<div class="labbox"><span>🧪 Cet élément peut être analysé par le laboratoire de police.</span><button class="btn sm" data-act="lab" data-id="${id}">Envoyer au laboratoire</button></div>`;
    }
    const n = S.found.indexOf(id) + 1;
    showModal(`<button class="x" data-act="closeModal">×</button>${c.stamp ? `<span class="stamp">${esc(c.stamp)}</span>` : ''}<div class="mtype">Pièce n° ${String(n).padStart(2, '0')} · ${TYPES[c.type]}${c.heure ? ' · ' + c.heure.replace(':', ' h ') : ''}</div><div class="mtitle">${c.ico} ${esc(c.titre)}</div><div class="mbody">${b}</div>
      <div class="modal-actions"><button class="btn ghost" data-act="toBoardView">📌 Tableau d'enquête</button><button class="btn" data-act="closeModal">Fermer</button></div>`, 'wide');
    const sh = $('#shift');
    if (sh) sh.addEventListener('input', () => {
      const v = +sh.value, p = c.puzzle; $('#shnum').textContent = v; const out = caesarStr(p.cipher, (26 - v) % 26); $('#dec').textContent = out;
      sfx('click');
      if (v === p.shift) { $('#dec').classList.add('ok'); setTimeout(() => { if (GAME.solvePuzzle(id, v)) { sfx('unlock'); openClue(id); } }, 500); }
    });
  }
  function examine(id) {
    const isNew = GAME.discover(id);
    if (isNew) { newClues.add(id); sfx('paper'); }
    openClue(id);
  }

  /* ---------- TABLEAU D'ENQUÊTE ---------- */
  function boardNodes() {
    const C = GAME.C, S = GAME.S, out = [];
    C.suspects.filter(s => GAME.suspectOpen(s)).forEach((s, i) => out.push({ id: s.id, kind: 'sus', i }));
    S.found.forEach((id, i) => out.push({ id, kind: 'clue', i }));
    S.ded.forEach((id, i) => out.push({ id, kind: 'ded', i }));
    out.forEach(n => {
      if (S.pos[n.id]) return;
      if (n.kind === 'sus') S.pos[n.id] = { x: 40 + n.i * 160, y: 36 };
      else if (n.kind === 'clue') S.pos[n.id] = { x: 40 + (n.i % 9) * 190 + (Math.floor(n.i / 9) % 2) * 20, y: 320 + Math.floor(n.i / 9) * 190 };
      else S.pos[n.id] = { x: 1040 + (n.i % 5) * 180, y: 30 + Math.floor(n.i / 5) * 140 };
    });
    return out;
  }
  function cardHTML(n) {
    const S = GAME.S, p = S.pos[n.id], rot = ((hash(n.id) % 70) - 35) / 10;
    const st = `left:${p.x}px;top:${p.y}px;--r:${rot}deg`;
    if (n.kind === 'sus') {
      const s = GAME.sus(n.id); const I = S.ints[n.id];
      return `<div class="bcard sus ${I && I.cracked ? 'cracked' : ''} ${sel === n.id ? 'sel' : ''}" data-id="${n.id}" style="${st}"><button class="info" data-act="boardInfo" data-id="${n.id}" title="Voir la fiche">🔍</button><div class="ph">${ART.portrait(s.look, GAME.mood(n.id))}</div><div class="bt">${esc(s.nom)}</div></div>`;
    }
    if (n.kind === 'ded') { const d = GAME.ded(n.id); return `<div class="bcard ded ${sel === n.id ? 'sel' : ''}" data-id="${n.id}" style="${st}"><button class="info" data-act="boardInfo" data-id="${n.id}">🔍</button><div class="bi">💡</div><div class="bt">${esc(d.titre)}</div></div>`; }
    const c = GAME.clue(n.id);
    return `<div class="bcard c-${c.type} ${sel === n.id ? 'sel' : ''}" data-id="${n.id}" style="${st}"><button class="info" data-act="boardInfo" data-id="${n.id}" title="Examiner">🔍</button><div class="bi">${c.ico}</div><div class="bt">${esc(c.titre)}</div></div>`;
  }
  function vBoard() {
    const S = GAME.S, nodes = boardNodes();
    return `<div class="board-wrap"><div class="btoolbar"><div class="scene-title" style="margin:0"><h2 style="color:var(--gold2);font-size:22px">📌 Tableau d'enquête</h2></div>
      <span class="help" id="bhelp">${sel ? '🧵 Cliquez sur une <b>seconde pièce</b> pour tendre la ficelle (ou cliquez de nouveau pour annuler).' : 'Cliquez sur une pièce, puis sur une autre pour les <b>relier</b>. Glissez les cartes pour les ranger. 🔍 pour examiner.'}</span>
      <span class="chip d">💡 ${S.ded.length} déduction${S.ded.length > 1 ? 's' : ''}</span><span class="chip d">🧵 ${S.links.length} ficelle${S.links.length > 1 ? 's' : ''}</span>
      <button class="btn sm dark" data-act="arrange">Réorganiser</button></div>
      <div class="board" id="board"><div class="board-inner" id="binner"><svg class="threads" id="threads"></svg>${nodes.map(cardHTML).join('')}</div></div></div>`;
  }
  function updateThreads() {
    const svg = $('#threads'), inner = $('#binner'); if (!svg) return;
    const S = GAME.S; let h = '';
    const anchor = id => { const el = $(`.bcard[data-id="${id}"]`, inner); if (!el) return null; return [el.offsetLeft + el.offsetWidth / 2, el.offsetTop + 2]; };
    S.links.forEach(lk => {
      const a = anchor(lk.a), b = anchor(lk.b); if (!a || !b) return;
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + Math.hypot(a[0] - b[0], a[1] - b[1]) * 0.12 + 10;
      const d = `M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`;
      h += `<path class="th ${lk.ok ? 'ok' : 'maybe'}" d="${d}"/><path class="hit" d="${d}" data-a="${lk.a}" data-b="${lk.b}"/>`;
      if (lk.ok) { const dd = GAME.ded(lk.ok); h += `<text class="lblb" x="${mx}" y="${my - 6}" text-anchor="middle">${esc(dd.titre.length > 28 ? dd.titre.slice(0, 27) + '…' : dd.titre)}</text>`; }
    });
    svg.innerHTML = h;
  }
  function bindBoard() {
    const inner = $('#binner'), board = $('#board'); if (!inner) return;
    updateThreads(); board.scrollLeft = boardScroll[0]; board.scrollTop = boardScroll[1];
    inner.addEventListener('pointerdown', e => {
      const card = e.target.closest('.bcard'); if (!card || e.target.closest('[data-act]')) return;
      const p = GAME.S.pos[card.dataset.id];
      drag = { id: card.dataset.id, el: card, sx: e.clientX, sy: e.clientY, ox: p.x, oy: p.y, moved: false }; try { card.setPointerCapture(e.pointerId); } catch (err) {}
    });
    inner.addEventListener('pointermove', e => {
      if (!drag) return; const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.moved && Math.hypot(dx, dy) > 5) drag.moved = true;
      if (drag.moved) { const x = Math.max(0, Math.min(1850, drag.ox + dx)), y = Math.max(0, Math.min(1180, drag.oy + dy)); drag.el.style.left = x + 'px'; drag.el.style.top = y + 'px'; GAME.S.pos[drag.id] = { x, y }; updateThreads(); }
    });
    const end = e => { if (!drag) return; const d = drag; drag = null; if (d.moved) GAME.save(); else boardClick(d.id); };
    inner.addEventListener('pointerup', end); inner.addEventListener('pointercancel', () => { drag = null; });
    inner.addEventListener('click', e => {
      const hit = e.target.closest('.hit'); $$('.cut', inner).forEach(x => x.remove()); if (!hit) return;
      const r = inner.getBoundingClientRect(); const b = document.createElement('button'); b.className = 'cut'; b.textContent = '✂️ Couper la ficelle';
      b.style.left = (e.clientX - r.left) + 'px'; b.style.top = (e.clientY - r.top) + 'px'; b.dataset.act = 'cutLink'; b.dataset.a = hit.dataset.a; b.dataset.b = hit.dataset.b; inner.appendChild(b);
    });
  }
  function boardClick(id) {
    if (!sel) { sel = id; sfx('click'); } else if (sel === id) { sel = null; } else {
      const a = sel; sel = null;
      const r = GAME.link(a, id);
      if (r.r === 'none') toast('🧵 Aucun lien évident pour l\'instant entre ces deux pièces.', 'warn');
      else if (r.r === 'wait') toast('🧵 Il y a bien quelque chose entre ces deux pièces… mais il vous manque un élément pour conclure.', 'ok');
      else if (r.r === 'exists') toast('Ces deux pièces sont déjà reliées.');
      return;
    }
    refreshGame();
  }

  /* ---------- SUSPECTS ---------- */
  function vSuspects() {
    if (ivSid) return vInterro();
    const C = GAME.C;
    return `<div class="scene-title"><h2 style="color:var(--gold2)">👥 Les suspects</h2><span>Choisissez qui interroger — et dans quel ordre.</span></div>
      <div class="sgrid">${C.suspects.filter(s => GAME.suspectOpen(s)).map((s, i) => {
        const open = GAME.suspectOpen(s), I = GAME.S.ints[s.id] || { asked: [], trust: s.trust0 != null ? s.trust0 : 1, press: 0 };
        return `<div class="sfile" data-act="${open ? 'interro' : 'locked'}" data-id="${s.id}" style="animation-delay:${i * .07}s">${I.cracked ? '<span class="badge">A AVOUÉ</span>' : (I.asked.length ? '<span class="badge ok">INTERROGÉ</span>' : '')}
          <div class="polaroid"><div class="tape"></div><div class="ph">${ART.portrait(s.look, GAME.S.ints[s.id] ? GAME.mood(s.id) : 'calm')}</div></div>
          <h3>${esc(s.nom)}</h3><div class="role">${esc(s.role)} · ${s.age} ans</div>
          <div class="tr">${s.perso.map(p => `<span class="chip">${esc(p)}</span>`).join('')}</div>
          <div class="stt"><span>Confiance <span class="meter trust">${pips(I.trust)}</span></span><span>Pression <span class="meter press">${pips(I.press)}</span></span></div>
          <div style="font-size:12px;text-align:center;margin-top:8px;color:#4a3a22;font-family:var(--type)">${I.asked.length} question${I.asked.length > 1 ? 's' : ''} posée${I.asked.length > 1 ? 's' : ''}</div></div>`;
      }).join('')}</div>`;
  }
  function vInterro() {
    const s = GAME.sus(ivSid), I = GAME.IS(ivSid), m = GAME.mood(ivSid), S = GAME.S;
    if (!I.log.length) I.log.push({ w: 'sus', t: s.intro, k: 'a', intro: true });
    const seen = ivSeen[ivSid] == null ? I.log.length : ivSeen[ivSid];
    const log = I.log.map((e, i) => {
      const fresh = i >= seen && e.w === 'sus';
      if (e.w === 'det') return `<div class="msg ${e.k === 'ev' ? 'ev' : 'det'}"><small>${e.k === 'ev' ? '📎 PIÈCE PRÉSENTÉE' : 'VOUS' + (e.tone ? ' · ' + ({ courtois: '🤝 courtois', ferme: '🔨 ferme', neutre: '😐 neutre' }[e.tone]) : '')}</small>${esc(e.t)}</div>`;
      if (e.k === 'sys') return `<div class="msg sys">${esc(e.t)}</div>`;
      if (e.k === 'secret') return `<div class="msg secret" ${fresh ? 'data-new="1"' : ''}><small>${e.crack ? '💥' : '🗝️'} ${esc((e.titre || '').toUpperCase())}</small><span class="tx" data-full="${esc(e.t)}">${fresh ? '' : esc(e.t)}</span></div>`;
      return `<div class="msg sus ${e.vain ? 'vain' : ''} ${e.refus ? 'refus' : ''} ${e.contra ? 'contra' : ''}" ${fresh ? 'data-new="1"' : ''}><small>${esc(s.nom.toUpperCase())}</small><span class="tx" data-full="${esc(e.t)}">${fresh ? '' : esc(e.t)}</span></div>`;
    }).join('');
    ivSeen[ivSid] = I.log.length;
    const pauses = 2 - (I.pauses || 0);
    let panel;
    if (ivMode === 'q') {
      panel = `<div class="qlist">${s.topics.map(t => {
        const st = GAME.topicState(ivSid, t); if (st === 'hidden') return '';
        const tag = st === 'done' ? '✓ posée' : st === 'trust' ? '🔒 CONFIANCE' : st === 'press' ? '🔒 PRESSION' : '';
        return `<button class="q ${st === 'done' ? 'done' : st === 'open' ? '' : 'lock'}" data-act="ask" data-t="${t.id}">${esc(t.q)}<span class="tag">${tag}</span></button>`;
      }).join('')}</div>`;
    } else {
      panel = `<div class="evgrid">${S.found.map(id => { const c = GAME.clue(id); return `<button class="evc ${I.shown.includes(id) ? 'shown' : ''}" data-act="show" data-id="${id}">${c.ico} ${esc(c.titre)}</button>`; }).join('')}</div>`;
    }
    return `<div class="iv"><div class="iv-side"><button class="btn ghost sm" data-act="ivBack">← Suspects</button>
      <div class="polaroid"><div class="tape"></div><div class="ph">${ART.portrait(s.look, m)}</div><div class="cap">${esc(s.nom.split(' ')[0])}</div></div>
      <h2>${esc(s.nom)}</h2><div class="role">${esc(s.role)}, ${s.age} ans</div>
      <div style="text-align:center">${s.perso.map(p => `<span class="chip d">${esc(p)}</span>`).join('')}</div>
      <div class="row"><span>Confiance</span><div class="meter trust">${pips(I.trust)}</div></div><div class="row"><span>Pression</span><div class="meter press">${pips(I.press)}</div></div>
      <button class="btn dark sm" data-act="pause" ${pauses <= 0 ? 'disabled' : ''} title="Apaise le suspect : +1 confiance, −1 pression">☕ Faire une pause (${Math.max(0, pauses)})</button>
      <p style="font-size:12px;color:var(--muted);font-style:italic">${esc(s.bio)}</p></div>
      <div class="iv-main"><div class="chat" id="chat">${log}</div>
        <div class="actions"><div class="atabs"><button class="t ${ivMode === 'q' ? 'act' : ''}" data-act="ivMode" data-m="q">❓ Poser une question</button><button class="t ${ivMode === 'e' ? 'act' : ''}" data-act="ivMode" data-m="e">📎 Présenter une pièce</button>
        ${ivMode === 'q' ? `<span class="tones">Ton : ${['courtois', 'neutre', 'ferme'].map(t => `<button class="${t} ${tone === t ? 'act' : ''}" data-act="tone" data-t="${t}" title="${{ courtois: 'Gagne la confiance', neutre: 'Aucun effet', ferme: 'Met sous pression, mais braque' }[t]}">${{ courtois: '🤝 Courtois', neutre: '😐 Neutre', ferme: '🔨 Ferme' }[t]}</button>`).join('')}</span>` : ''}</div>${panel}</div></div></div>`;
  }
  function bindInterro() {
    const chat = $('#chat'); if (!chat) return;
    const nw = $$('.msg[data-new]', chat); chat.scrollTop = chat.scrollHeight;
    if (typing) { clearInterval(typing); typing = null; }
    if (nw.length) {
      const el = nw[nw.length - 1], tx = $('.tx', el), full = tx.dataset.full; let i = 0;
      nw.slice(0, -1).forEach(x => { const t = $('.tx', x); t.textContent = t.dataset.full; });
      tx.classList.add('caret');
      typing = setInterval(() => { i += 2; tx.textContent = full.slice(0, i); if (i % 6 === 0) sfx('type'); chat.scrollTop = chat.scrollHeight; if (i >= full.length) { clearInterval(typing); typing = null; tx.textContent = full; tx.classList.remove('caret'); } }, 22);
    }
  }

  /* ---------- fiche suspect (modale) ---------- */
  function suspectModal(id) {
    const s = GAME.sus(id), S = GAME.S, I = S.ints[id];
    const known = I ? I.log.filter(e => e.w === 'sus' && e.tid) : [];
    showModal(`<button class="x" data-act="closeModal">×</button><div style="display:flex;gap:18px;flex-wrap:wrap"><div class="polaroid" style="width:150px;flex:0 0 auto"><div class="tape"></div><div class="ph">${ART.portrait(s.look, GAME.mood(id))}</div></div>
      <div style="flex:1;min-width:220px"><div class="mtype">Dossier suspect</div><div class="mtitle" style="padding-right:30px">${esc(s.nom)}</div><div class="note">${esc(s.role)}, ${s.age} ans</div><p>${esc(s.bio)}</p>${s.perso.map(p => `<span class="chip">${esc(p)}</span>`).join('')}</div></div>
      ${known.length ? `<h3>Ce qu'il/elle a déclaré</h3>${known.map(e => { const t = s.topics.find(x => x.id === e.tid); return `<div class="dq"><div class="q1">${esc(t ? t.q : '')}</div><div class="a1">« ${esc(e.t)} »</div></div>`; }).join('')}` : '<p class="note">Aucune déclaration recueillie pour l\'instant.</p>'}
      <div class="modal-actions"><button class="btn" data-act="interroFromModal" data-id="${id}">🗣️ Interroger</button></div>`, 'wide');
  }

  /* ---------- CARNET ---------- */
  function vNotes() {
    const subs = [['notes', '✍️ Notes'], ['decl', '🗣️ Déclarations'], ['chrono', '🕐 Chronologie'], ['hyp', '🧠 Hypothèses'], ['journal', '📜 Journal']];
    let body = '';
    const S = GAME.S, C = GAME.C;
    if (nbTab === 'notes') body = `<div class="notebook"><textarea id="notes" placeholder="Vos notes personnelles… noms, heures, doutes, pistes à creuser.">${esc(S.notes)}</textarea></div>`;
    if (nbTab === 'decl') {
      const bl = C.suspects.filter(s => GAME.suspectOpen(s)).map(s => {
        const I = S.ints[s.id]; if (!I) return '';
        const ans = I.log.filter(e => e.w === 'sus' && (e.tid || e.contra || e.k === 'secret'));
        if (!ans.length) return '';
        const lg = I.log; const out = [];
        lg.forEach((e, i) => {
          if (e.w === 'sus' && e.tid) { const t = s.topics.find(x => x.id === e.tid); out.push(`<div class="dq"><div class="q1">${esc(t.q)}</div><div class="a1">« ${esc(e.t)} »</div></div>`); }
          else if (e.w === 'sus' && e.contra) { const prev = lg[i - 1]; out.push(`<div class="dq contra"><div class="q1">${esc(prev ? prev.t : '')}</div><div class="a1">⚡ « ${esc(e.t)} »</div></div>`); }
          else if (e.k === 'secret') out.push(`<div class="dq contra"><div class="q1">${e.crack ? 'AVEUX' : 'CONFIDENCE'}</div><div class="a1">« ${esc(e.t)} »</div></div>`);
        });
        return `<h3>${esc(s.nom)} <span style="font-size:13px;color:var(--ink2)">— ${esc(s.role)}</span></h3>${out.join('')}`;
      }).join('');
      body = `<div class="notebook" style="background-image:none"><p class="note">Toutes les déclarations recueillies. Cherchez les contradictions : confrontez-les aux pièces. Les ⚡ marquent les contradictions relevées.</p>${bl || '<p class="empty">Aucun interrogatoire pour l\'instant.</p>'}</div>`;
    }
    if (nbTab === 'chrono') {
      const tl = GAME.timeline();
      body = `<div class="notebook" style="background-image:none"><p class="note">Tous les moments connus de la soirée, classés. Les horaires qui se contredisent sont souvent là où se cache le coupable.</p>${tl.length ? `<div class="tl">${tl.map(e => `<div class="h">${e.h.replace(':', ' h ')}</div><div class="dot"></div><div class="e" data-act="clue" data-id="${e.id}"><b>${e.ico} ${esc(e.titre)}</b><small>${esc(e.note)}</small></div>`).join('')}</div>` : '<p class="empty">Pas encore d\'horaire connu.</p>'}</div>`;
    }
    if (nbTab === 'hyp') {
      const hs = S.hyp || [];
      const opts = S.found.map(i => `<option value="${i}">${esc(GAME.clue(i).titre)}</option>`).join('');
      body = `<div class="notebook" style="background-image:none"><p class="note">Construisez vos hypothèses : pour chaque suspect, listez ce qui l'accuse et ce qui le disculpe. L'inspecteur vous signalera les incohérences flagrantes.</p>
        <div class="hypform"><select id="hsus">${C.suspects.filter(s => GAME.suspectOpen(s)).map(s => `<option value="${s.id}">${esc(s.nom)}</option>`).join('')}</select><input id="htit" placeholder="Ex. : « Il est revenu après 21 h »" size="34"><button class="btn sm" data-act="hypNew">＋ Nouvelle hypothèse</button></div>
        ${hs.map(h => {
          const s = GAME.sus(h.sid), warns = [];
          h.pour.forEach(c => { const cl = GAME.clue(c); if (cl.disculpe && cl.disculpe.includes(h.sid)) warns.push(`⚠ « ${cl.titre} » semble plutôt <b>disculper</b> ${s.nom}.`); });
          h.contre.forEach(c => { const cl = GAME.clue(c); if (cl.pour && cl.pour.includes(h.sid)) warns.push(`⚠ Vous écartez « ${cl.titre} », qui pourrait pourtant l'accuser.`); });
          const solid = h.pour.filter(c => (GAME.clue(c).pour || []).includes(h.sid)).length;
          return `<div class="hyp"><button class="x" style="color:#8a6a40" data-act="hypDel" data-id="${h.id}" title="Supprimer">×</button><h4>🧠 ${esc(s.nom)} — ${esc(h.titre || 'hypothèse')}</h4>
            <div class="cols"><div class="col pro"><h5>CE QUI LA SOUTIENT</h5>${h.pour.map(c => `<span class="chip xchip" data-act="hypRm" data-id="${h.id}" data-c="${c}" data-side="pour">${GAME.clue(c).ico} ${esc(GAME.clue(c).titre)} ×</span>`).join('') || '<span class="note">—</span>'}</div>
            <div class="col con"><h5>CE QUI LA CONTREDIT</h5>${h.contre.map(c => `<span class="chip xchip" data-act="hypRm" data-id="${h.id}" data-c="${c}" data-side="contre">${GAME.clue(c).ico} ${esc(GAME.clue(c).titre)} ×</span>`).join('') || '<span class="note">—</span>'}</div></div>
            ${warns.map(w => `<div class="warn">${w}</div>`).join('')}${solid ? `<div class="note" style="margin-top:4px">Pièces solides à l'appui : ${solid}</div>` : ''}
            <div class="add"><select id="hc-${h.id}">${opts}</select><button class="btn sm dark" data-act="hypAdd" data-id="${h.id}" data-side="pour">＋ soutient</button><button class="btn sm dark" data-act="hypAdd" data-id="${h.id}" data-side="contre">＋ contredit</button></div></div>`;
        }).join('') || '<p class="empty">Aucune hypothèse pour l\'instant.</p>'}</div>`;
    }
    if (nbTab === 'journal') {
      const rows = S.log.slice().reverse().map(e => {
        let t = '';
        if (e.t === 'clue') t = `${GAME.clue(e.id).ico} Pièce recueillie : <b>${esc(GAME.clue(e.id).titre)}</b>`;
        else if (e.t === 'ded') t = `💡 Déduction : <b>${esc(GAME.ded(e.id).titre)}</b>`;
        else if (e.t === 'secret') t = `🗝️ ${esc(GAME.sus(e.sid).nom)} se confie ou avoue`;
        else if (e.t === 'puzzle') t = `🔓 Énigme résolue : ${esc(GAME.clue(e.id).titre)}`;
        else if (e.t === 'lab') t = `🧪 Analyse : ${esc(GAME.clue(e.id).titre)}`;
        else if (e.t === 'event') t = `🎭 Rebondissement`;
        return t ? `<div class="jr"><small>${fmtClock(e.at * 1000)}</small>${t}</div>` : '';
      }).join('');
      body = `<div class="notebook" style="background-image:none">${rows || '<p class="empty">Rien à signaler.</p>'}</div>`;
    }
    return `<div class="scene-title"><h2 style="color:var(--gold2)">📓 Carnet d'enquête</h2></div><div class="subtabs">${subs.map(([k, l]) => `<button class="${nbTab === k ? 'act' : ''}" data-act="nbtab" data-t="${k}">${l}</button>`).join('')}</div>${body}`;
  }

  /* ---------- CONCLUSION ---------- */
  function vConcl() {
    const C = GAME.C, S = GAME.S, A = C.accusation; S.acc = S.acc || { ans: {}, proofs: [] };
    const acc = S.acc, ready = A.questions.every(q => acc.ans[q.id]) && acc.proofs.length >= 1;
    const nSus = Object.values(S.ints).filter(i => i.asked.length).length;
    return `<div class="paper on-paper concl"><span class="stamp">VERDICT</span><h2>Le réquisitoire</h2>
      <p>Le procureur vous attend. <b>Vous ne pouvez accuser qu'une seule fois</b> : prenez le temps de relire vos pièces, vos déclarations et votre tableau.</p>
      <div class="meta-line"><span>🗂️ <b>${S.found.length}</b> pièces</span><span>💡 <b>${S.ded.length}</b> déductions</span><span>🗣️ <b>${nSus}/${C.suspects.length}</b> suspects interrogés</span><span>🧵 <b>${S.links.length}</b> ficelles</span></div><hr>
      ${A.questions.map((q, qi) => `<div class="step"><h3>${qi + 1}. ${esc(q.label)}</h3>${q.type === 'suspect' ?
        `<div class="pick-sus">${C.suspects.filter(s => GAME.suspectOpen(s)).map(s => `<div class="polaroid ${acc.ans[q.id] === s.id ? 'sel' : ''}" data-act="accAns" data-q="${q.id}" data-v="${s.id}"><div class="tape"></div><div class="ph">${ART.portrait(s.look)}</div><div class="cap" style="font-size:16px">${esc(s.nom.split(' ')[0])}</div></div>`).join('')}</div>` :
        q.opts.map(o => `<label class="radio ${acc.ans[q.id] === o.id ? 'sel' : ''}" data-act="accAns" data-q="${q.id}" data-v="${o.id}">${esc(o.txt)}</label>`).join('')}</div>`).join('')}
      <div class="step"><h3>${A.questions.length + 1}. Vos preuves</h3><p class="prog-note">Choisissez jusqu'à <b>${A.preuves.max}</b> pièces ou déductions qui étayent votre accusation devant le tribunal. Les preuves matérielles pèsent plus lourd que les impressions.</p>
        <div class="proofs">${S.found.map(id => { const c = GAME.clue(id); return `<span class="pf ${acc.proofs.includes(id) ? 'sel' : ''}" data-act="accPf" data-id="${id}">${c.ico} ${esc(c.titre)}</span>`; }).join('')}${S.ded.map(id => `<span class="pf d ${acc.proofs.includes(id) ? 'sel' : ''}" data-act="accPf" data-id="${id}">💡 ${esc(GAME.ded(id).titre)}</span>`).join('')}</div>
        <p class="prog-note">${acc.proofs.length} / ${A.preuves.max} sélectionnées</p></div>
      <div class="modal-actions" style="justify-content:center"><button class="btn red big" data-act="submitAcc" ${ready ? '' : 'disabled'}>⚖️ Déposer l'accusation</button></div></div>`;
  }

  /* ================= FIN D'AFFAIRE ================= */
  function rEnd() {
    const C = GAME.C, S = GAME.S, r = S.done, P = GAME.P;
    const kick = r.ton === 'win' ? 'AFFAIRE RÉSOLUE' : r.ton === 'partial' ? 'AFFAIRE CLASSÉE' : 'ERREUR JUDICIAIRE';
    const xpBefore = P.xp - r.xp - 0, lvNow = GAME.levelInfo();
    const bd = r.newBadges.map(id => GAME.BADGES.find(b => b.id === id));
    app.innerHTML = `<div class="screen"><div class="end"><div class="verdict ${r.ton}"><div class="kick">${esc(C.titre.toUpperCase())}</div><h1>${esc(r.titre)}</h1><div class="bigstamp">${kick}</div>
      <div class="bigstars">${[0, 1, 2].map(i => `<span class="${i < r.stars ? '' : 'off'}" style="animation-delay:${1 + i * .3}s">★</span>`).join('')}</div></div>
      <div class="scoreline"><div class="box"><div class="n">${r.score}</div><small>SCORE / 100</small></div><div class="box"><div class="n">+${r.xp}</div><small>POINTS D'EXPÉRIENCE</small></div><div class="box"><div class="n">${r.minutes}'</div><small>DURÉE</small></div><div class="box"><div class="n">${r.found}/${r.totalClues}</div><small>PIÈCES</small></div><div class="box"><div class="n">${r.ded}/${r.totalDed}</div><small>DÉDUCTIONS</small></div></div>
      ${r.lvlUp != null ? `<div class="lvlup">${GAME.LEVELS[r.lvlUp].ico} PROMOTION ! Vous êtes maintenant « ${GAME.LEVELS[r.lvlUp].nom} »</div>` : ''}
      <div class="paper on-paper"><h2>Épilogue</h2>${r.txt}</div>
      <div class="paper on-paper" style="margin-top:18px"><h2>Votre accusation</h2><ul class="res-list">${C.accusation.questions.map(q => {
        const ok = r.rm[q.id], mine = q.type === 'suspect' ? (GAME.sus(r.ans[q.id]) || {}).nom : (q.opts.find(o => o.id === r.ans[q.id]) || {}).txt;
        const right = q.type === 'suspect' ? GAME.sus(q.right).nom : q.opts.find(o => o.id === q.right).txt;
        return `<li class="${ok ? 'ok' : 'ko'}"><b>${esc(q.label)}</b><br>${esc(mine)}${ok ? '' : `<br><span style="color:#2e6a37">Réponse exacte : ${esc(right)}</span>`}</li>`;
      }).join('')}<li class="${r.good >= r.need ? 'ok' : 'ko'}"><b>Preuves présentées</b><br>${r.good} preuve${r.good > 1 ? 's' : ''} déterminante${r.good > 1 ? 's' : ''} sur ${r.need} nécessaires</li></ul>
        <div class="modal-actions" style="justify-content:flex-start"><button class="btn ghost" data-act="truth">🔍 Révéler toute la vérité</button></div><div id="truth" style="display:none"><hr>${C.verite}</div></div>
      ${bd.length ? `<h3 style="color:var(--gold2);margin:24px 0 6px">🏅 Récompenses obtenues</h3>${bd.map((b, i) => `<div class="badge-pop" style="animation-delay:${1.5 + i * .25}s"><div class="bi">${b.ico}</div><div><b class="typewriter" style="font-family:var(--type);color:var(--gold2)">${b.nom}</b><br><small style="color:var(--muted)">${b.desc}</small></div></div>`).join('')}` : ''}
      <div class="rankcard" style="margin:24px 0;justify-self:auto"><div class="lv">${lvNow.ico} ${lvNow.nom}</div><div class="bar" style="margin-top:8px"><i id="xpbar" style="width:0"></i></div><div class="xp">${P.xp} XP${lvNow.next ? ` · encore ${lvNow.next.xp - P.xp} avant « ${lvNow.next.nom} »` : ' · rang maximal'}</div></div>
      <div class="modal-actions" style="justify-content:center"><button class="btn" data-act="toCases">📂 Les affaires</button><button class="btn dark" data-act="replay" data-id="${C.id}">↻ Rejouer</button><button class="btn dark" data-act="toProfile">🪪 Mon dossier</button><button class="btn ghost" data-act="toMenu">Menu</button></div>
      </div></div>`;
    setTimeout(() => { const b = $('#xpbar'); if (b) b.style.width = lvNow.pct + '%'; }, 400);
    sfx(r.ton === 'win' ? 'win' : r.ton === 'partial' ? 'chime' : 'fail');
    setTimeout(() => sfx('stamp'), 550);
  }

  /* ================= PROFIL ================= */
  function rProfile(anchor) {
    const P = GAME.P, lv = GAME.levelInfo(), st = P.stats;
    app.innerHTML = `<div class="screen"><div class="wrapper"><div class="screen-head"><button class="btn ghost sm" data-act="toMenu">← Menu</button><h1>Mon dossier de détective</h1></div>
      <div class="pf-top"><div class="insignia">${lv.ico}</div><div><div style="font-family:var(--type);font-size:28px;color:var(--gold2)">${lv.nom}</div>
        <div style="margin:6px 0 10px"><input id="pname" value="${esc(P.name || '')}" placeholder="Votre nom de détective" maxlength="24" style="background:#1c140d;border:1px solid #4a3a28;color:#f0e4c8;padding:8px 12px;border-radius:6px;font-family:var(--type);font-size:15px;width:min(100%,300px)"></div>
        <div class="bar"><i style="width:${lv.pct}%"></i></div><div style="font-size:13px;color:var(--muted);margin-top:6px">${P.xp} XP${lv.next ? ` · prochain rang : « ${lv.next.nom} » à ${lv.next.xp} XP` : ' · rang maximal atteint'}</div>
        <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">${GAME.LEVELS.map((l, i) => `<span class="chip d" style="${i <= lv.i ? 'color:var(--gold2);border-color:var(--gold)' : 'opacity:.45'}">${l.ico} ${l.nom}</span>`).join('')}</div></div></div>
      <h2 style="color:var(--gold2);margin-bottom:10px">Statistiques</h2>
      <div class="stats"><div class="stat"><div class="n">${st.cases}</div><small>affaires jouées</small></div><div class="stat"><div class="n">${st.solved}</div><small>coupables démasqués</small></div><div class="stat"><div class="n">${st.cases ? Math.round(st.solved / st.cases * 100) : 0}%</div><small>taux de réussite</small></div><div class="stat"><div class="n">${st.clues}</div><small>pièces recueillies</small></div><div class="stat"><div class="n">${st.ded}</div><small>déductions</small></div><div class="stat"><div class="n">${st.ints || 0}</div><small>réponses obtenues</small></div><div class="stat"><div class="n">${st.conf || 0}</div><small>aveux</small></div><div class="stat"><div class="n">${Math.round(st.time / 60)}'</div><small>temps d'enquête</small></div></div>
      <h2 style="color:var(--gold2);margin-bottom:10px">Récompenses <span style="font-size:14px;color:var(--muted)">(${P.badges.length}/${GAME.BADGES.length})</span></h2>
      <div class="badges">${GAME.BADGES.map(b => `<div class="badge-c ${P.badges.includes(b.id) ? '' : 'lk'}"><div class="bi">${P.badges.includes(b.id) ? b.ico : '🔒'}</div><div><b>${b.nom}</b><small>${b.desc}</small></div></div>`).join('')}</div>
      <h2 id="archives" style="color:var(--gold2);margin-bottom:10px">Archives — affaires jouées</h2>
      ${P.history.length ? `<table class="hist"><tr><th>Affaire</th><th>Dénouement</th><th>Score</th><th>Étoiles</th><th>Durée</th><th>Date</th></tr>${P.history.map(h => `<tr><td>${esc(h.titre)}</td><td><span class="pill ${h.ton}">${esc(h.ending)}</span></td><td>${h.score}</td><td class="stars">${stars(h.stars)}</td><td>${h.minutes}'</td><td>${new Date(h.date).toLocaleDateString('fr-FR')}</td></tr>`).join('')}</table>` : '<p class="empty">Aucune affaire bouclée pour l\'instant.</p>'}
      </div></div>`;
    const pn = $('#pname'); if (pn) pn.addEventListener('input', () => { GAME.P.name = pn.value; GAME.save(); });
    if (anchor) setTimeout(() => { const a = $('#' + anchor); if (a) a.scrollIntoView({ behavior: 'smooth' }); }, 50);
  }

  /* ================= OPTIONS ================= */
  function optionsModal() {
    const P = GAME.P;
    showModal(`<button class="x" data-act="closeModal">×</button><div class="mtitle">⚙️ Options</div>
      <div class="optrow"><div><b>Effets sonores</b><br><small class="note">Papier, tampons, machine à écrire…</small></div><button class="switch ${P.settings.sound ? 'on' : ''}" data-act="optSound"></button></div>
      <div class="optrow"><div><b>Ambiance : pluie sur la ville</b><br><small class="note">Un fond sonore discret.</small></div><button class="switch ${P.settings.rain ? 'on' : ''}" data-act="optRain"></button></div>
      <div class="optrow"><div><b>Effacer toute ma progression</b><br><small class="note">Niveau, récompenses, historique et enquêtes en cours.</small></div><button class="btn sm red" data-act="resetAll">Effacer</button></div>
      <div class="modal-actions"><button class="btn" data-act="closeModal">Fermer</button></div>`);
  }

  /* ================= ACTIONS ================= */
  const ACT = {
    backdrop(el, e) { if (e.target === el) closeModal(); },
    closeModal() { closeModal(); },
    toMenu() { if (screen === 'game' || screen === 'end') { GAME.leave(); } go('menu'); },
    toCases() { if (screen === 'game' || screen === 'end') GAME.leave(); go('cases'); },
    toProfile() { go('profile'); }, toArchives() { screen = 'profile'; render(); rProfile('archives'); },
    options() { optionsModal(); },
    optSound(el) { const P = GAME.P; P.settings.sound = !P.settings.sound; SND.setOn(P.settings.sound); GAME.save(); optionsModal(); },
    optRain(el) { const P = GAME.P; P.settings.rain = !P.settings.rain; SND.setRain(P.settings.rain); GAME.save(); optionsModal(); },
    resetAll() { if (confirm('Effacer toute votre progression ? Cette action est définitive.')) { GAME.resetAll(); closeModal(); go('menu'); } },
    resume(el) { startCase(el.dataset.id, false); },
    openBrief(el) { briefId = el.dataset.id; go('brief'); },
    startCase(el) { startCase(el.dataset.id, !!el.dataset.fresh); },
    confirmRestart(el) { if (confirm('Recommencer cette enquête depuis le début ? Votre progression sur cette affaire sera perdue.')) startCase(el.dataset.id, true); },
    replay(el) { startCase(el.dataset.id, true); },
    help() {
      showModal(`<button class="x" data-act="closeModal">×</button><span class="stamp">GUIDE</span><div class="mtype">Manuel de l'enquêteur</div><div class="mtitle">Comment mener l'enquête</div><div class="mbody">
        <p><b>🔍 Scène.</b> Explorez chaque lieu : cliquez sur les cercles pour examiner objets et documents. Le plan débloque de nouvelles pièces au fil de l'enquête.</p>
        <p><b>🗂️ Preuves.</b> Toutes vos pièces. Certaines cachent une énigme (code, message chiffré) ou peuvent être <b>envoyées au laboratoire</b>.</p>
        <p><b>👥 Suspects.</b> Interrogez-les. Choisissez votre <b>ton</b> : 🤝 <i>courtois</i> gagne la confiance, 🔨 <i>ferme</i> met sous pression. Certains sujets ne s'ouvrent que par la confiance, d'autres par la pression. <b>Présentez-leur vos pièces</b> pour les confondre : une contradiction les fait céder.</p>
        <p><b>📌 Tableau.</b> Cliquez une pièce, puis une autre pour tendre une ficelle. Si le rapprochement est juste, vous obtenez une <b>déduction</b>, qui devient une nouvelle carte à relier à son tour. Ne reliez pas au hasard : chaque ficelle inutile pèse sur votre score.</p>
        <p><b>📓 Carnet.</b> Vos notes, toutes les déclarations, la chronologie des événements, vos hypothèses et le journal d'enquête.</p>
        <p><b>⚖️ Conclusion.</b> Quand vous êtes prêt, désignez le coupable, expliquez comment et pourquoi, et choisissez vos preuves. <b>Une seule accusation par enquête.</b></p>
        <p class="note">💡 Bloqué ? Le bouton « Conseil » vous guide, mais coûte des points. Votre progression est sauvegardée automatiquement.</p></div>
        <div class="modal-actions"><button class="btn" data-act="closeModal">En route !</button></div>`, 'wide');
    },
    quit() { showModal(`<div class="mtitle" style="padding:0">Quitter l'enquête ?</div><p>Votre progression est sauvegardée automatiquement. Vous pourrez reprendre plus tard.</p><div class="modal-actions"><button class="btn ghost" data-act="closeModal">Rester</button><button class="btn" data-act="toMenu">Retour au menu</button></div>`); },
    tab(el) { view = el.dataset.tab; ivSid = null; sfx('tab'); refreshGame(); },
    toBoardView() { closeModal(); view = 'board'; ivSid = null; refreshGame(); },
    snd(el) { const P = GAME.P; P.settings.sound = !P.settings.sound; SND.setOn(P.settings.sound); GAME.save(); el.textContent = P.settings.sound ? '🔊' : '🔇'; },
    hint() { const S = GAME.S; if (S.hints >= 0 && !confirm('Un conseil du commissaire réduit votre score final de 5 points (3 conseils max pris en compte). Continuer ?')) return; const h = GAME.useHint(); showModal(`<span class="stamp">CONSEIL</span><div class="mtype">Le commissaire vous glisse à l'oreille</div><div class="mtitle" style="font-size:20px">💡 Une piste…</div><p>${esc(h)}</p><div class="modal-actions"><button class="btn" data-act="closeModal">Merci, commissaire</button></div>`); },
    goLieu(el) { const id = el.dataset.id, l = GAME.lieu(id); if (!GAME.lieuOpen(l)) { toast('🔒 Cette zone est inaccessible pour l\'instant.', 'warn'); sfx('err'); return; } sfx('tab'); GAME.visit(id); },
    obj(el) { examine(el.dataset.clue); },
    clue(el) { openClue(el.dataset.id); },
    filter(el) { filt = el.dataset.t; refreshGame(); },
    lab(el) { sfx('chime'); if (GAME.lab(el.dataset.id)) openClue(el.dataset.id); },
    dg(el) { const v = el.parentElement.querySelector('.v'); let n = (+v.dataset.v + +el.dataset.d + 10) % 10; v.dataset.v = n; v.textContent = n; sfx('click'); },
    tryCode(el) { const code = $$('#digits .v').map(v => v.dataset.v).join(''); if (GAME.solvePuzzle(el.dataset.id, code)) { sfx('unlock'); openClue(el.dataset.id); } else { sfx('err'); $('#digits').classList.add('shake'); setTimeout(() => $('#digits') && $('#digits').classList.remove('shake'), 500); toast('❌ Ce n\'est pas le bon code.', 'warn'); } },
    tryWord(el) { const w = $('#pw').value; if (GAME.solvePuzzle(el.dataset.id, w)) { sfx('unlock'); openClue(el.dataset.id); } else { sfx('err'); toast('❌ Mot de passe incorrect.', 'warn'); } },
    arrange() { GAME.S.pos = {}; sel = null; refreshGame(); },
    boardInfo(el) { const id = el.dataset.id, n = GAME.node(id); if (n.kind === 'clue') openClue(id); else if (n.kind === 'sus') suspectModal(id); else showDed(GAME.ded(id)); },
    cutLink(el) { GAME.unlink(el.dataset.a, el.dataset.b); },
    interro(el) { ivSid = el.dataset.id; ivMode = 'q'; sfx('paper'); refreshGame(); },
    locked() { toast('Ce suspect n\'est pas encore disponible.', 'warn'); },
    interroFromModal(el) { closeModal(); view = 'suspects'; ivSid = el.dataset.id; ivMode = 'q'; refreshGame(); },
    ivBack() { ivSid = null; refreshGame(); },
    ivMode(el) { ivMode = el.dataset.m; refreshGame(); },
    tone(el) { tone = el.dataset.t; refreshGame(); },
    ask(el) { sfx('click'); GAME.askTopic(ivSid, el.dataset.t, tone); },
    show(el) { sfx('paper'); const I = GAME.IS(ivSid), n0 = I.log.length; GAME.present(ivSid, el.dataset.id); const added = I.log.slice(n0); if (added.some(e => e.contra)) { toast('⚡ Contradiction relevée !', 'ok'); } },
    pause() { sfx('chime'); GAME.pause(ivSid); },
    nbtab(el) { nbTab = el.dataset.t; refreshGame(); },
    hypNew() { const S = GAME.S, t = $('#htit').value.trim(); S.hyp = S.hyp || []; S.hyp.push({ id: 'h' + Date.now(), sid: $('#hsus').value, titre: t, pour: [], contre: [] }); GAME.save(); refreshGame(); },
    hypDel(el) { const S = GAME.S; S.hyp = S.hyp.filter(h => h.id !== el.dataset.id); GAME.save(); refreshGame(); },
    hypAdd(el) { const S = GAME.S, h = S.hyp.find(x => x.id === el.dataset.id), c = $('#hc-' + h.id).value; if (!c) return; h.pour = h.pour.filter(x => x !== c); h.contre = h.contre.filter(x => x !== c); h[el.dataset.side].push(c); GAME.save(); refreshGame(); },
    hypRm(el) { const S = GAME.S, h = S.hyp.find(x => x.id === el.dataset.id); h[el.dataset.side] = h[el.dataset.side].filter(x => x !== el.dataset.c); GAME.save(); refreshGame(); },
    accAns(el) { const S = GAME.S; S.acc.ans[el.dataset.q] = el.dataset.v; sfx('click'); GAME.save(); refreshGame(); },
    accPf(el) { const S = GAME.S, a = S.acc.proofs, id = el.dataset.id, mx = GAME.C.accusation.preuves.max; if (a.includes(id)) a.splice(a.indexOf(id), 1); else if (a.length < mx) a.push(id); else toast(`Maximum ${mx} preuves.`, 'warn'); GAME.save(); refreshGame(); },
    submitAcc() { showModal(`<span class="stamp">DÉFINITIF</span><div class="mtitle" style="font-size:22px">Déposer l'accusation ?</div><p>Une fois l'accusation déposée, l'enquête est close : le verdict tombera immédiatement et <b>vous ne pourrez plus rien modifier</b>.</p><div class="modal-actions"><button class="btn ghost" data-act="closeModal">Je réfléchis encore</button><button class="btn red" data-act="confirmAcc">⚖️ Oui, j'accuse</button></div>`); },
    confirmAcc() { const S = GAME.S; closeModal(); GAME.conclude(S.acc.ans, S.acc.proofs); go('end'); },
    truth() { const t = $('#truth'); t.style.display = t.style.display === 'none' ? 'block' : 'none'; sfx('paper'); }
  };
  function startCase(id, fresh) {
    if (fresh) GAME.restart(id);
    GAME.start(id, false); GAME.P.last = id; GAME.save();
    if (GAME.S.done) { screen = 'end'; render(); return; }
    view = GAME.S.tab || 'scene'; if (view === 'concl' && false) view = 'scene'; ivSid = null; sel = null; filt = 'all'; newClues = new Set(); ivSeen = {};
    screen = 'game'; render();
    if (fresh) sfx('stamp');
    if (!GAME.P.seenHelp) { GAME.P.seenHelp = true; GAME.save(); setTimeout(() => ACT.help(), 300); }
  }

  /* ================= INIT ================= */
  function init() {
    GAME.load(); SND.state.on = GAME.P.settings.sound; SND.state.rain = GAME.P.settings.rain;
    document.addEventListener('click', e => {
      SND.init();
      const el = e.target.closest('[data-act]'); if (!el) return;
      const f = ACT[el.dataset.act]; if (f) { e.stopPropagation(); f(el, e); }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (sel) { sel = null; refreshGame(); } else if (modalOpen) closeModal(); } });
    GAME.on('toast', (m, k) => { toast(m, k === 'ok' ? 'ok' : ''); if (k === 'clue') sfx('chime'); });
    GAME.on('twist', ev => { queue.push({ type: 'twist', data: ev }); setTimeout(pump, 400); });
    GAME.on('deduce', d => { queue.push({ type: 'ded', data: d }); setTimeout(pump, 350); });
    GAME.on('change', () => { if (screen === 'game') refreshGame(); });
    setInterval(() => {
      if (screen === 'game' && document.visibilityState === 'visible') { GAME.addTime(1000); const t = $('#timer'); if (t && GAME.S) t.textContent = fmtClock(GAME.S.t); }
    }, 1000);
    setInterval(() => { if (screen === 'game') GAME.save(); }, 20000);
    window.addEventListener('beforeunload', () => GAME.save());
    if (GAME.P.settings.rain) document.addEventListener('pointerdown', () => SND.setRain(true), { once: true });
    render();
  }
  return { init, go, render };
})();
window.addEventListener('DOMContentLoaded', () => UI.init());
