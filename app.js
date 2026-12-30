const $ = s => document.querySelector(s);
const el = (tag, props = {}, html) => { const e = Object.assign(document.createElement(tag), props); if (html !== undefined) e.innerHTML = html; return e; };
const cm = v => v.toFixed(1).replace(".", ",");
const root = document.documentElement;
let team = "karasuno";

/* Equipes */
const SPOTS = [[80,80],[50,83],[20,80],[20,20],[50,16],[80,20]]; // três no fundo, três na frente
function setTeam(id) {
  team = id; const t = TEAMS[id]; first = [id, RIVAL[id]]; scene = 0; time = playing ? 0 : 3.05;
  root.style.setProperty("--a", t.a); root.style.setProperty("--b", t.b); root.style.setProperty("--t", t.t);
  document.querySelectorAll("#teamTabs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === id));
  const ps = PLAYERS.filter(p => p.e === id).slice(0, 6);
  const lb = ps.findIndex(p => p.p === "LB"); if (lb > 2) ps.splice(1, 0, ps.splice(lb, 1)[0]); // líbero joga no fundo
  const mags = ps.map((p, i) => `<span class="mag" style="left:${SPOTS[i][0]}%;top:${SPOTS[i][1]}%">${p.c}<small>${p.n.split(" ").pop()}</small></span>`).join("");
  $("#teamCard").innerHTML = `<div><h3>${t.n}</h3><p>${t.d}</p><dl><dt>Província</dt><dd>${STAFF[id][0]}</dd><dt>Capitão</dt><dd>${STAFF[id][1]}</dd>${STAFF[id][2] ? `<dt>Treinador</dt><dd>${STAFF[id][2]}</dd>` : ""}<dt>Símbolo</dt><dd>${t.s}</dd><dt>Ponto forte</dt><dd>${t.k}</dd></dl><button class="btn ghost" type="button">Ver jogadores</button></div><div><div class="court">${mags}</div></div>`;
  $("#teamCard button").onclick = () => { $("#fTeam").value = id; list(); $("#jogadores").scrollIntoView(); };
}
for (const [id, t] of Object.entries(TEAMS)) {
  const b = el("button", { type: "button", textContent: t.n, onclick: () => setTeam(id) });
  b.dataset.id = id; b.style.cssText = `--ta:${t.a};--tb:${t.b};--tt:${t.t}`;
  $("#teamTabs").append(b);
  $("#fTeam").append(new Option(t.n, id));
}
for (const [k, v] of Object.entries(POS)) $("#fPos").append(new Option(v, k));

/* Jogadores */
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function list() {
  const e = $("#fTeam").value, p = $("#fPos").value, q = norm($("#fName").value.trim());
  const r = PLAYERS.filter(x => (!e || x.e === e) && (!p || x.p === p) && (!q || norm(x.n).includes(q) || String(x.c) === q));
  $("#count").textContent = r.length ? `${r.length} ${r.length === 1 ? "jogador" : "jogadores"}` : "Ninguém com esses filtros. Tente outra equipe ou posição.";
  $("#players").innerHTML = r.map(x => { const t = TEAMS[x.e]; return `<li tabindex="0" data-n="${x.n}"><span class="mag" style="--ma:${t.a};--mb:${t.b};--mt:${t.t}">${x.c}</span><span><b>${x.n}</b>${t.n}, ${POS[x.p].toLowerCase()}<br>${cm(x.h)} cm<em>${NOTES[x.n]}</em></span></li>`; }).join("");
}
["#fTeam", "#fPos", "#fName"].forEach(s => $(s).addEventListener("input", list));

const dedo = matchMedia("(hover:none),(max-width:760px)"); // celular: o cartão vira um painel no rodapé
/* Cartão ao passar o mouse, focar ou tocar: ímã com o número e o mascote original do time */
function art(p) {
  const t = TEAMS[p.e];
  return `<svg viewBox="0 0 270 180" aria-hidden="true"><rect width="270" height="180" fill="${t.b}"/><path d="M150 0h120v180H110z" fill="#fffaf0"/>
  <circle cx="74" cy="97" r="54" fill="#0004"/><circle cx="70" cy="90" r="52" fill="${t.a}" stroke="#111" stroke-width="6"/><circle cx="70" cy="90" r="42" fill="none" stroke="${t.b}" stroke-width="5"/>
  <text x="70" y="111" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="56" fill="${t.t}">${p.c}</text>
  <image href="${retrato(p.e, p.p === "C" || p.p === "P" || p.p === "O")}" x="134" y="8" width="140" height="165"/></svg>`;
}
const card = el("div", { id: "card", className: "card", hidden: true }); card.setAttribute("role", "tooltip"); document.body.append(card);
let shown = null;
function showCard(li) {
  if (!li) { card.hidden = true; shown = null; return; } if (li === shown) return; shown = li;
  const p = PLAYERS.find(x => x.n === li.dataset.n), t = TEAMS[p.e];
  card.innerHTML = `${art(p)}<div style="--fundo:${t.a};color:${t.t}"><b>${p.n}</b><span>${t.n}, ${POS[p.p].toLowerCase()}, ${cm(p.h)} cm</span><p>${NOTES[p.n]}</p><small>Toque para fechar</small></div>`; card.hidden = false;
  const q = li.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
  card.style.left = Math.max(8, Math.min(innerWidth - w - 8, q.left + 40)) + "px"; card.style.top = (q.top - h - 6 > 70 ? q.top - h - 6 : Math.min(innerHeight - h - 8, q.bottom + 6)) + "px";
}
const pick = e => e.target.closest("#players li");
$("#players").addEventListener("mouseover", e => showCard(pick(e))); $("#players").addEventListener("mouseleave", () => showCard(null));
$("#players").addEventListener("focusin", e => showCard(pick(e))); $("#players").addEventListener("focusout", () => showCard(null));
document.addEventListener("click", e => showCard(pick(e))); document.addEventListener("keydown", e => { if (e.key === "Escape") showCard(null); }); addEventListener("scroll", () => { if (!dedo.matches) showCard(null); }, { passive: true });

/* Frente a frente */
const vs = [$("#vsA"), $("#vsB")];
PLAYERS.forEach(p => vs.forEach(s => s.append(new Option(`${p.n} (${TEAMS[p.e].n})`, p.n))));
vs[0].value = "Shoyo Hinata"; vs[1].value = "Wakatoshi Ushijima";
function duel() {
  const [a, b] = vs.map(s => PLAYERS.find(p => p.n === s.value)), d = Math.abs(a.h - b.h);
  $("#duel").innerHTML = [a, b].map(p => { const t = TEAMS[p.e]; return `<div style="background:${t.a};color:${t.t};border-bottom-color:${t.b}"><strong>${p.c}</strong><b>${p.n}</b><span>${t.n}, ${POS[p.p].toLowerCase()}</span><span>${cm(p.h)} cm</span><p>${NOTES[p.n]}</p></div>`; }).join("<i>VS</i>");
  $("#duelInfo").textContent = a === b ? "Escolha dois jogadores diferentes." : d ? `${(a.h > b.h ? a : b).n} é ${cm(d)} cm mais alto.` : "Os dois têm a mesma altura.";
}
vs.forEach(s => s.addEventListener("input", duel)); duel();
$("#seasons").innerHTML = SEASONS.map(([y, n, d]) => `<li><b>${y}</b><div><h3>${n}</h3><p>${d}</p></div></li>`).join("");

/* Infográficos */
[...PLAYERS].sort((a, b) => a.h - b.h).forEach(p => {
  const t = TEAMS[p.e], b = el("button", { type: "button", textContent: p.c });
  b.setAttribute("aria-label", `${p.n}, ${cm(p.h)} cm`);
  b.style.cssText = `height:${p.h / 243 * 339}px;background:${t.a};color:${t.t};border-top-color:${t.b}`;
  const show = () => {
    document.querySelectorAll(".heights .on").forEach(x => x.classList.remove("on")); b.classList.add("on");
    $("#heightInfo").textContent = `${p.n} (${t.n}) tem ${cm(p.h)} cm: faltam ${cm(243 - p.h)} cm até a borda da rede.`;
  };
  b.onmouseenter = b.onfocus = b.onclick = show;
  $("#heights").append(b);
});
const bar = (label, pct, color, val) => `<div class="bar"><span>${label}</span><i style="width:${pct}%;background:${color}"></i><b>${val}</b></div>`;
$("#avg").innerHTML = Object.entries(TEAMS).map(([id, t]) => { const h = PLAYERS.filter(p => p.e === id).map(p => p.h), m = h.reduce((a, b) => a + b) / h.length; return [m, t]; })
  .sort((a, b) => b[0] - a[0]).map(([m, t]) => bar(t.n, m / 2, t.a, cm(m) + " cm")).join("");
$("#posChart").innerHTML = Object.entries(POS).map(([k, v]) => { const n = PLAYERS.filter(p => p.p === k).length; return bar(v, n * 10, "var(--a)", n); }).join("");

// Ranking, altura x peso, aniversários, pontos por jogo e tabela
const FP = PLAYERS.map(p => { const [kg, nasc, ad] = FICHA[p.n]; return { ...p, kg, nasc, ad, t: TEAMS[p.e] }; });
function chips(box, names, pick) {
  names.forEach((n, i) => $(box).append(el("button", { type: "button", textContent: n, onclick: () => go(i) })));
  const go = i => { [...$(box).children].forEach((b, k) => b.setAttribute("aria-pressed", k === i)); pick(i); }; go(0);
}
const linha = (p, pct, val) => bar(`${p.n}<small>${p.t.n}</small>`, pct, p.t.a, val);
const RANK = [
  ["Mais pesados", () => [...FP].sort((a, b) => b.kg - a.kg).slice(0, 10).map(p => linha(p, p.kg, cm(p.kg) + " kg"))],
  ["Mais leves", () => [...FP].sort((a, b) => a.kg - b.kg).slice(0, 10).map(p => linha(p, p.kg, cm(p.kg) + " kg"))],
  ["Quem mais cresceu", () => FP.filter(p => p.ad).sort((a, b) => (b.ad - b.h) - (a.ad - a.h)).slice(0, 10).map(p => linha(p, (p.ad - p.h) * 10, "+" + cm(p.ad - p.h) + " cm"))]
];
chips("#rankTabs", RANK.map(r => r[0]), i => $("#rank").innerHTML = RANK[i][1]().join(""));

const DX = h => 48 + (h - 155) / 45 * 540, DY = k => 330 - (k - 45) / 45 * 310;
const grade = [160, 170, 180, 190, 200].map(v => `<path d="M${DX(v)} 20V330"/><text x="${DX(v)}" y="354" text-anchor="middle">${v}</text>`).join("") + [50, 60, 70, 80, 90].map(v => `<path d="M48 ${DY(v)}H588"/><text x="40" y="${DY(v) + 6}" text-anchor="end">${v}</text>`).join("");
function ponto(p) {
  document.querySelectorAll("#dots .on").forEach(g => g.classList.remove("on"));
  $(`#dots [data-i="${FP.indexOf(p)}"]`).classList.add("on");
  $("#dotInfo").textContent = `${p.n} (${p.t.n}): ${cm(p.h)} cm e ${cm(p.kg)} kg.`;
}
chips("#dotTabs", Object.values(TEAMS).map(t => t.n), i => {
  const id = Object.keys(TEAMS)[i], ord = FP.map((p, k) => [p, k]).sort((a, b) => (a[0].e === id) - (b[0].e === id));
  $("#dots").innerHTML = `<svg viewBox="0 -24 620 420" role="img" aria-label="Altura e peso dos 28 jogadores, com a equipe ${TEAMS[id].n} em destaque"><g class="grade">${grade}</g><text x="318" y="384" text-anchor="middle">Altura (cm)</text><text x="48" y="2">Peso (kg)</text>${ord.map(([p, k]) => `<g data-i="${k}" class="${p.e === id ? "sel" : ""}"><circle cx="${DX(p.h)}" cy="${DY(p.kg)}" r="22" fill="#0000"/><circle class="pt" cx="${DX(p.h)}" cy="${DY(p.kg)}" r="${p.e === id ? 11 : 7}" fill="${p.e === id ? p.t.a : "#aaa69c"}"/></g>`).join("")}</svg>`;
  ponto(FP.filter(p => p.e === id).sort((a, b) => b.kg - a.kg)[0]);
});
// o ponto mais perto do toque responde, mesmo quando há outros por perto
const perto = e => { const s = $("#dots svg"); if (!s) return; const r = s.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 620, y = (e.clientY - r.top) / r.height * 420 - 24; const d = p => Math.hypot(DX(p.h) - x, DY(p.kg) - y), p = FP.reduce((a, b) => d(b) < d(a) ? b : a); if (d(p) < 34) ponto(p); };
$("#dots").addEventListener("click", perto); $("#dots").addEventListener("pointermove", e => { if (e.pointerType === "mouse") perto(e); });

$("#cal").innerHTML = "Janeiro Fevereiro Março Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro".split(" ").map((m, i) => {
  const ps = FP.filter(p => +p.nasc.split("/")[1] === i + 1).sort((a, b) => parseInt(a.nasc) - parseInt(b.nasc));
  return `<div><b>${m}</b>${ps.map(p => `<span><i style="background:${p.t.a}"></i>${parseInt(p.nasc)}, ${p.n}</span>`).join("") || "<span>Ninguém da lista</span>"}</div>`; }).join("");

$("#games").innerHTML = JOGOS.map(([n, id, fase, ps]) => {
  const [k, r] = [0, 1].map(i => ps.reduce((s, x) => s + x[i], 0)), w = ps.filter(x => x[0] > x[1]).length;
  return `<div class="jogo"><h4>Karasuno ${w} x ${ps.length - w} ${n}</h4><p>${fase}. Parciais: ${ps.map(x => x.join(" a ")).join(", ")}.${(w > ps.length - w) !== (k > r) ? " Quem venceu fez menos pontos no total." : ""}</p>${bar("Karasuno", k / 1.3, TEAMS.karasuno.a, k)}${bar(n, r / 1.3, id ? TEAMS[id].a : "#777", r)}</div>`; }).join("");

$("#ficha").innerHTML = "<thead><tr><th>Jogador</th><th>Equipe</th><th>Altura</th><th>Peso</th><th>Altura adulta</th><th>Aniversário</th></tr></thead><tbody>" + FP.map(p => `<tr><th>${p.n}</th><td>${p.t.n}</td><td>${cm(p.h)}</td><td>${cm(p.kg)}</td><td>${p.ad ? cm(p.ad) : "sem registro"}</td><td>${p.nasc}</td></tr>`).join("") + "</tbody>";

/* Dicas e curiosidades */
const acc = ([t, d], i) => `<details${i ? "" : " open"}><summary>${t}</summary><p>${d}</p></details>`;
$("#tips").innerHTML = TIPS.map(acc).join("");
$("#facts").innerHTML = FACTS.map(acc).join("");

/* Rodízio: índice 0 = posição 1 */
const ROT = [[80,78],[80,20],[50,20],[20,20],[20,78],[50,78]];
const ROLE = ["Levantador","Ponteiro","Central","Oposto","Ponteiro","Central"], AB = ["L","P1","C1","O","P2","C2"];
let turn = 0;
const rm = AB.map(a => { const m = el("span", { className: "mag", textContent: a }); $("#rot").append(m); return m; });
function rotate() {
  rm.forEach((m, i) => { const p = (i - turn % 6 + 6) % 6; m.style.left = ROT[p][0] + "%"; m.style.top = ROT[p][1] + "%"; });
  const s = turn % 6; $("#rotInfo").textContent = `No saque: ${ROLE[s].toLowerCase()} (${AB[s]}).`;
}
$("#rotate").onclick = () => { turn++; rotate(); };

/* Prancheta tática */
const tac = $("#tactic"), ink = $("#ink"), ic = ink.getContext("2d"); let strokes = [];
const at = e => { const r = ink.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; };
function drawInk() {
  const w = ink.width = ink.clientWidth * 2, h = ink.height = ink.clientHeight * 2;
  ic.lineWidth = 9; ic.lineCap = ic.lineJoin = "round"; ic.strokeStyle = "#1c3fae";
  for (const s of strokes) { ic.beginPath(); s.forEach(([x, y]) => ic.lineTo(x * w, y * h)); ic.stroke(); }
}
let cur = null;
ink.onpointerdown = e => { ink.setPointerCapture(e.pointerId); cur = [at(e)]; strokes.push(cur); };
ink.onpointermove = e => { if (cur) { cur.push(at(e)); drawInk(); } };
ink.onpointerup = ink.onpointercancel = () => { cur = null; };
const tm = AB.map((a, i) => {
  const m = el("button", { type: "button", className: "mag", textContent: a }); m.setAttribute("aria-label", `${ROLE[i]}, mova com as setas`);
  const pos = [...ROT[i]]; const put = () => { m.style.left = pos[0] + "%"; m.style.top = pos[1] + "%"; };
  let drag = false;
  m.onpointerdown = e => { drag = true; m.setPointerCapture(e.pointerId); };
  m.onpointermove = e => { if (drag) { const [x, y] = at(e); pos[0] = x * 100; pos[1] = y * 100; put(); } };
  m.onpointerup = m.onpointercancel = () => { drag = false; };
  m.onkeydown = e => { const d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key]; if (d) { e.preventDefault(); d.forEach((v, k) => pos[k] = Math.min(100, Math.max(0, pos[k] + v))); put(); } };
  tac.append(m); put();
  return () => { [pos[0], pos[1]] = ROT[i]; put(); };
});
const pen = $("#pen"), caneta = on => { tac.classList.toggle("riscando", on); pen.setAttribute("aria-pressed", on); pen.textContent = on ? "Guardar caneta" : "Usar caneta"; };
pen.onclick = () => caneta(!tac.classList.contains("riscando")); caneta(!dedo.matches);
$("#undo").onclick = () => { strokes.pop(); drawInk(); };
$("#clear").onclick = () => { strokes = []; drawInk(); tm.forEach(f => f()); };

/* Quiz com níveis */
const mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
let qs = [], qi = 0, hits = 0, lvl = "";
const qb = (textContent, onclick) => el("button", { type: "button", textContent, onclick });
let best = {}; try { best = JSON.parse(localStorage.getItem("quiz-recordes")) || {}; } catch {}
const pts = (n, w) => `${n * w} ${n * w === 1 ? "ponto" : "pontos"}`;
function quiz() {
  const box = $("#quiz"); box.innerHTML = "";
  if (!lvl) { const d = el("div", { className: "levels" }); Object.keys(QUIZ).forEach(n => d.append(qb(best[n] ? `${n} (recorde: ${best[n]})` : n, () => { lvl = n; qs = mix(QUIZ[n]); qi = hits = 0; quiz(); }))); box.append(d); return; }
  const w = Object.keys(QUIZ).indexOf(lvl) + 1; // fechar volta à escolha de nível, sem gravar recorde
  const x = qb("Fechar quiz ✕", () => { lvl = ""; quiz(); $("#quiz button").focus(); }); x.className = "quiz-close"; box.append(x);
  if (qi === qs.length) {
    const rec = hits * w > (best[lvl] || 0); if (rec) { best[lvl] = hits * w; try { localStorage.setItem("quiz-recordes", JSON.stringify(best)); } catch {} }
    box.append(el("p", { className: "note", textContent: `Nível ${lvl.toLowerCase()}: ${hits} de ${qs.length} acertos, ${pts(hits, w)} de ${qs.length * w}.${rec ? " Novo recorde!" : ` Recorde: ${best[lvl] || 0}.`}` }), qb("Escolher outro nível", () => { lvl = ""; quiz(); })); return; }
  const [q, opts] = qs[qi], sb = el("p", { className: "quiz-score" }), sc = () => sb.textContent = `Placar: ${pts(hits, w)}   Acertos: ${hits}   Recorde: ${best[lvl] || 0}`;
  sb.setAttribute("aria-live", "polite"); sc(); box.append(sb, el("p", { textContent: `${lvl}, ${qi + 1} de ${qs.length}: ${q}` }));
  const bs = mix(opts).map(o => qb(o, e => {
    const ok = o === opts[0]; if (ok) { hits++; sc(); } bs.forEach(b => { b.disabled = true; if (b.textContent === opts[0]) b.className = "ok"; }); if (!ok) e.target.className = "no";
    const n = qb(qi + 1 < qs.length ? "Próxima pergunta" : "Ver resultado", () => { qi++; quiz(); }); box.append(n); n.focus();
  }));
  box.append(...bs);
}

/* Abertura: jogada original vista de cima, com mascotes originais das equipes e traços de caneta */
const cv = $("#rally"); let c = cv.getContext("2d");
// Jogadas genéricas de vôlei. Cada toque: x, y, balão, lado (1 casa, -1 rival, 0 chão), mascote que toca, salto
const PLAYS = [
  ["Ataque pela ponta", [.93,.74,"Saque",-1,0], [.24,.48,"Recepção",1,1], [.45,.18,"Levantamento",1,3], [.44,.60,"Ataque!",1,5,1], [.72,.62,"Ponto!",0]],
  ["Bola rápida no meio", [.93,.74,"Saque",-1,0], [.20,.50,"Recepção",1,1], [.45,.17,"Levantamento",1,3], [.45,.45,"Rápida!",1,4,1], [.74,.32,"Ponto!",0]],
  ["Ataque do fundo", [.93,.74,"Saque",-1,0], [.22,.40,"Recepção",1,1], [.45,.18,"Levantamento",1,3], [.25,.68,"Do fundo!",1,2,1], [.90,.56,"Ponto!",0]],
  ["Largada", [.93,.74,"Saque",-1,0], [.24,.52,"Recepção",1,1], [.45,.20,"Levantamento",1,3], [.45,.66,"Largada!",1,5,1], [.69,.80,"Ponto!",0]],
  ["Bloqueio", [.07,.24,"Saque",1,0], [.84,.44,"Recepção",-1,1], [.56,.20,"Levantamento",-1,3], [.55,.50,"Ataque rival",-1,4,1], [.475,.50,"Bloqueio!",1,4,1], [.70,.60,"Ponto!",0]],
  ["Ponto de saque", [.07,.72,"Saque!",1,2,1], [.79,.55,"Ace!",0]]
];
const MATCHES = [["karasuno","nekoma"],["fukurodani","inarizaki"],["seijoh","shiratorizawa"],["nekoma","fukurodani"],["karasuno","seijoh"],["inarizaki","nekoma"],["shiratorizawa","karasuno"]];
let scene = 0, first = null; // depois de escolher uma equipe, ela abre a sequência
const sceneNow = () => ({ play: PLAYS[scene % PLAYS.length], pair: scene === 0 && first ? first : MATCHES[scene % MATCHES.length] });
const HOME = [[.11,.24],[.24,.66],[.11,.72],[.35,.20],[.33,.44],[.36,.76]], AWAY = [[.88,.70],[.87,.44],[.80,.20],[.59,.20],[.59,.47],[.59,.74]];
// Mascotes: cor da cabeça, cor do rosto e desenho próprio de cada um
const PET = { karasuno: ["#34343f", "#34343f"], nekoma: ["#f0d9b8", "#fff6e6"], seijoh: ["#d5efcf", "#f3fff0"], shiratorizawa: ["#fff", "#fff"], fukurodani: ["#a8825c", "#fbeed8"], inarizaki: ["#e8823a", "#fff6ea"] };
function chibi(px, py, C, id, name, arms, hop, side) {
  const t = TEAMS[id], [h1, h2] = PET[id], S = "#111", y0 = py - hop;
  const shape = (fill, f, lw = C * .1) => { c.beginPath(); f(); c.fillStyle = fill; c.fill(); if (lw) { c.lineWidth = lw; c.strokeStyle = S; c.stroke(); } };
  const tri = (a, b, d, e, f, g) => () => { c.moveTo(a, b); c.lineTo(d, e); c.lineTo(f, g); c.closePath(); };
  const oval = (x, y, rx, ry, a = 0) => () => c.ellipse(x, y, rx, ry, a, 0, 7);
  c.save(); c.lineJoin = c.lineCap = "round"; c.translate(px, py); shape("#0003", oval(0, C * 1.3, C * (.75 - hop / C * .15), C * .2), 0); c.translate(0, y0 - py);
  for (const m of [-1, 1]) { shape(h1, oval(m * C * .27, C * 1.18, C * .2, C * .15)); // pés e braços
    c.strokeStyle = S; c.lineWidth = C * .34; const ax = m * C * .45, ay = C * .72, bx = m * C * (arms ? .95 : .72), by = arms ? -C * .35 : C * 1.0;
    c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); c.strokeStyle = h1; c.lineWidth = C * .18; c.stroke(); }
  shape(t.a, oval(0, C * .82, C * .52, C * .42)); shape(t.b, oval(0, C * .58, C * .42, C * .12), C * .06);
  if (id === "nekoma" || id === "inarizaki") for (const m of [-1, 1]) { shape(h1, tri(m * C * .82, -C * .25, m * C * .72, -C * 1.12, m * C * .18, -C * .72)); shape(t.a, tri(m * C * .68, -C * .5, m * C * .64, -C * .88, m * C * .36, -C * .7), 0); }
  if (id === "fukurodani") for (const m of [-1, 1]) shape(h1, tri(m * C * .8, -C * .3, m * C * .88, -C * .98, m * C * .3, -C * .7));
  if (id === "karasuno") shape(h1, () => { c.moveTo(-C * .3, -C * .65); c.quadraticCurveTo(-C * .2, -C * 1.1, C * .1, -C * 1.14); c.quadraticCurveTo(0, -C * .95, C * .3, -C * .68); });
  if (id === "shiratorizawa") shape(t.b, () => { c.moveTo(-C * .3, -C * .65); c.lineTo(-C * .38, -C * 1.05); c.lineTo(-C * .08, -C * .85); c.lineTo(C * .06, -C * 1.12); c.lineTo(C * .32, -C * .65); });
  if (id === "seijoh") for (const m of [-1, 1]) shape(t.a, oval(m * C * .26, -C * .98, C * .3, C * .15, m * -.5));
  shape(h1, oval(0, 0, C * .92, C * .8));
  if (h2 !== h1) for (const m of [-1, 1]) shape(h2, oval(m * C * .34, id === "fukurodani" ? C * .02 : C * .26, C * .38, C * (id === "fukurodani" ? .42 : .34)), 0);
  const dark = id === "karasuno", ex = side * C * .06; // olhos, bochechas e focinho ou bico
  for (const m of [-1, 1]) { if (dark) shape("#fff", oval(m * C * .34 + ex, C * .04, C * .21, C * .25), 0); shape("#111", oval(m * C * .34 + ex, C * .05, C * .13, C * .18), 0); shape("#fff", oval(m * C * .34 + ex + C * .04, -C * .03, C * .05, C * .06), 0); shape("#ff7f7f99", oval(m * C * .6, C * .33, C * .13, C * .08), 0); }
  if (["karasuno", "shiratorizawa", "fukurodani"].includes(id)) shape("#ffc23d", tri(-C * .17 + ex, C * .2, C * .17 + ex, C * .2, ex, C * .5), C * .06);
  else { shape("#4a2a22", oval(ex, C * .24, C * .08, C * .055), 0); c.strokeStyle = "#4a2a22"; c.lineWidth = C * .06; c.beginPath(); c.arc(ex - C * .1, C * .32, C * .1, 0, 3.1); c.moveTo(ex + C * .2, C * .32); c.arc(ex + C * .1, C * .32, C * .1, 0, 3.1); c.stroke(); }
  c.restore(); c.font = `700 ${C * (C < 40 ? .76 : .62)}px "Barlow Condensed",sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
  c.lineWidth = C * .2; c.strokeStyle = "#fffaf0"; c.strokeText(name, px, py + C * 1.78); c.fillStyle = "#111"; c.fillText(name, px, py + C * 1.78);
}
// Mascote grande para o cartão: o mesmo desenho da animação, em imagem própria (braços para cima em quem ataca ou bloqueia)
const retratos = {};
function retrato(id, arms) {
  const k = id + arms; if (retratos[k]) return retratos[k];
  const tela = Object.assign(document.createElement("canvas"), { width: 560, height: 660 }), antes = c;
  c = tela.getContext("2d"); chibi(280, 295, 215, id, "", arms, 0, -1); c = antes;
  return retratos[k] = tela.toDataURL("image/png");
}
let playing = !matchMedia("(prefers-reduced-motion:reduce)").matches, time = 0, last = 0;
const ease = x => x * x * (3 - 2 * x);
// Emblema original do site: escudo com gomos de bola e a inicial do time (não é o emblema das escolas da obra)
function escudo(x, y, r, t) {
  const forma = () => { c.beginPath(); c.moveTo(-r * .86, -r * .82); c.quadraticCurveTo(0, -r * 1.16, r * .86, -r * .82); c.lineTo(r * .86, r * .1); c.quadraticCurveTo(r * .74, r * .78, 0, r * 1.1); c.quadraticCurveTo(-r * .74, r * .78, -r * .86, r * .1); c.closePath(); };
  c.save(); c.translate(x, y); c.lineJoin = "round"; forma(); c.strokeStyle = "#fffaf0"; c.lineWidth = r * .42; c.stroke(); c.fillStyle = t.a; c.fill();
  c.save(); forma(); c.clip(); c.strokeStyle = t.b; c.lineWidth = r * .2; for (const k of [-1, 1]) { c.beginPath(); c.arc(k * r * 1.5, r * .1, r * .95, 0, 7); c.stroke(); } c.restore();
  forma(); c.strokeStyle = "#111"; c.lineWidth = r * .13; c.stroke();
  c.font = `400 ${r * 1.12}px Anton,Impact,sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = t.t; c.fillText(t.n[0], 0, r * .04); c.restore();
}
function frame(now) {
  let { play, pair } = sceneNow(); let N = play.length - 2;
  if (playing) { time += Math.min(.05, (now - last) / 1000) * .85; if (time >= N + 1.1) { time = 0; scene++; ({ play, pair } = sceneNow()); N = play.length - 2; } } last = now;
  const PATH = play.slice(1), [us, foe] = pair, K = PATH.findIndex(p => p[5]), big = PATH.findLastIndex(p => p[5]);
  const w = cv.width = cv.clientWidth * 2, h = cv.height = cv.clientHeight * 2, t = TEAMS[us], R = Math.max(26, w * .017), C = Math.max(35, Math.min(54, w * .027));
  if (time > big && time < big + 1.35) { // linhas de velocidade no ataque
    c.fillStyle = t.a; const ox = w * .62, oy = h * .56; for (let i = 0; i < 70; i++) { const a = i / 70 * 6.283 + (i * 37 % 11) * .008, r0 = w * (.34 + (i * 53 % 17) / 90), e = .006 + (i * 29 % 7) * .002; c.beginPath(); c.moveTo(ox + Math.cos(a) * r0, oy + Math.sin(a) * r0); c.lineTo(ox + Math.cos(a - e) * w, oy + Math.sin(a - e) * w); c.lineTo(ox + Math.cos(a + e) * w, oy + Math.sin(a + e) * w); c.fill(); }
  }
  c.strokeStyle = "#fff"; c.lineWidth = 9; c.strokeRect(w * .04, h * .08, w * .92, h * .84);
  for (const x of [.347, .653]) { c.beginPath(); c.moveTo(w * x, h * .08); c.lineTo(w * x, h * .92); c.stroke(); }
  c.strokeStyle = "#22252b"; c.lineWidth = 12; c.beginPath(); c.moveTo(w / 2, h * .04); c.lineTo(w / 2, h * .96); c.stroke();
  const seg = Math.min(N - 1, Math.floor(time)), k = Math.min(1, time - seg), hold = time >= N;
  const P = (i, f) => { const a = PATH[i], b = PATH[i + 1]; return [(a[0] + (b[0] - a[0]) * f) * w, (a[1] + (b[1] - a[1]) * f) * h]; };
  c.strokeStyle = "#111"; c.lineWidth = 7; c.setLineDash([22, 18]); c.beginPath(); c.moveTo(...P(0, 0));
  for (let i = 0; i < seg; i++) c.lineTo(...P(i, 1)); const ball = P(seg, hold ? 1 : k); c.lineTo(...ball); c.stroke(); c.setLineDash([]);
  const go = (from, to, s) => { const f = ease(Math.max(0, Math.min(1, time - s))); return [from[0] + (to[0] - from[0]) * f, from[1] + (to[1] - from[1]) * f]; };
  const idle = i => Math.abs(Math.sin(time * Math.PI * 1.6 + i)) * C * .1, near = (a, b) => time > a && time < b, all = [];
  for (const [side, id, base] of [[-1, foe, AWAY], [1, us, HOME]]) base.forEach((p, i) => {
    let q = p, arms = false, hop = idle(i);
    PATH.forEach((b, n) => { if (b[3] !== side || b[4] !== i) return;
      q = go(p, [b[0] - side * .025, b[1] + .08], n - 1); if (near(n - .35, n + .35)) { arms = true; if (b[5]) hop = Math.sin((time - n + .35) / .7 * Math.PI) * C * .9; } });
    const a = PATH[K]; // bloqueio de quem está na rede, perto do ataque
    if (K > 0 && a[3] === -side && i > 2 && Math.abs(p[1] - a[1]) < .3 && near(K - .2, K + .45) && !arms) { arms = true; hop = Math.sin((time - K + .2) / .65 * Math.PI) * C * .7; }
    all.push([q, id, LINEUP[id][i], arms, hop, side]);
  });
  all.sort((a, b) => a[0][1] - b[0][1]).forEach(([p, id, n, arms, hop, side]) => chibi(p[0] * w, p[1] * h, C, id, n, arms, hop, side));
  const fs = Math.min(h * .05, w * .052), er = fs * .72, ty = h * .042; // escudo e nome nos cantos de cima
  for (const [id, x, d] of [[us, .04, 1], [foe, .96, -1]]) { escudo(w * x + d * er, ty, er, TEAMS[id]);
    c.font = `400 ${fs}px Anton,Impact,sans-serif`; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = 10; c.strokeStyle = "#fffaf0"; c.textAlign = d > 0 ? "left" : "right";
    const tx = w * x + d * er * 2.45; c.strokeText(TEAMS[id].n, tx, ty); c.fillStyle = TEAMS[id].a; c.fillText(TEAMS[id].n, tx, ty); }
  const lift = hold ? 0 : Math.sin(k * Math.PI) * (PATH[seg][5] && N > 1 ? .2 : 1), r = R * (.55 + lift * .5);
  c.beginPath(); c.arc(ball[0] + lift * 26, ball[1] + lift * 40, r * .9, 0, 7); c.fillStyle = "#0003"; c.fill();
  c.save(); c.translate(...ball); c.rotate(time * 3); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = "#fffdf4"; c.fill(); c.lineWidth = 4; c.strokeStyle = "#22252b"; c.stroke();
  for (let i = 0; i < 3; i++) { c.rotate(Math.PI * 2 / 3); c.beginPath(); c.arc(r, 0, r, Math.PI * .67, Math.PI); c.stroke(); } c.restore();
  if (hold) { c.beginPath(); c.arc(...ball, R * (1 + (time - N) * 2), 0, 7); c.strokeStyle = "#c51f1f"; c.lineWidth = 9; c.stroke(); }
  $("#phase").textContent = PATH[hold ? N : seg][2];
  const cap = `${play[0]}: ${TEAMS[us].n} x ${TEAMS[foe].n}`; if ($("#play").textContent !== cap) $("#play").textContent = cap;
  requestAnimationFrame(frame);
}
const pl = () => $("#pause").textContent = playing ? "Pausar jogada" : "Rodar jogada";
$("#next").onclick = () => { scene++; time = playing ? 0 : 1.5; };
$("#pause").onclick = () => { playing = !playing; pl(); };

setTeam(team); list(); rotate(); quiz(); drawInk(); pl(); addEventListener("resize", drawInk); requestAnimationFrame(frame);

// Ilustrações 3D: cada uma é gerada quando chega perto da tela, uma por vez
const fila = []; let gerando = false;
const gerar = () => { const im = fila.shift(); if (!im) { gerando = false; return; } gerando = true;
  im.src = foto(JSON.parse(im.dataset.foto), +im.getAttribute("width"), +im.getAttribute("height")); im.classList.add("pronta"); setTimeout(gerar, 60); };
const olho = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { olho.unobserve(e.target); fila.push(e.target); if (!gerando) { gerando = true; setTimeout(gerar, 60); } } }), { rootMargin: "300px" });
document.querySelectorAll("img[data-foto]").forEach(im => window.foto ? olho.observe(im) : im.remove());
