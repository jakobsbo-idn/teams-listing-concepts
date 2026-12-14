(() => {
const D = window.DATA, L = D.limits, $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[(.+?)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
const toHtml = (src) => md(src).replace(/h4>/g, 'h3>').replace(/<(\/?)b>/g, '<$1strong>').replace(/ target="_blank" rel="noopener"/g, '').replace(/<\/(p|h3|ul|li)>/g, '</$1>\n').replace(/<ul>/g, '<ul>\n');
const toMd = (src) => src.trim().replace(/^## (.*)$/gm, '**$1**\n');
const plain = (md) => md.replace(/^## /gm, '').replace(/^- /gm, '• ').replace(/\*\*/g, '').replace(/\[(.+?)\]\((.+?)\)/g, '$1: $2');
const words = (s) => (s.match(/\S+/g) || []).filter((w) => /[\p{L}\p{N}]/u.test(w) && !/^\d+\.$/.test(w)).length; // ignore bullets and list numbers

// description: "## heading", "- bullet", blank line = paragraph
function md(src, raw) {
  if (raw) return src.trim().split('\n').filter((l) => l.trim()).map((l) => `<p>${esc(l)}</p>`).join('');
  let out = '', list = false;
  for (const line of src.trim().split('\n')) {
    const li = line.startsWith('- ');
    if (list && !li) { out += '</ul>'; list = false; }
    if (!line.trim()) continue;
    if (line.startsWith('## ')) out += `<h4>${inline(line.slice(3))}</h4>`;
    else if (li) { if (!list) { out += '<ul>'; list = true; } out += `<li>${inline(line.slice(2))}</li>`; }
    else out += `<p>${inline(line)}</p>`;
  }
  return out + (list ? '</ul>' : '');
}
const opening = (c) => c.long.trim().split('\n').find((l) => l.trim() && !l.startsWith('## '));

// ---- the one wireframe component ----
const lines = (n) => Array.from({ length: n }, (_, i) => `<span class="ln" style="width:${[70, 52, 62][i % 3]}%"></span>`).join('');
const an = (t) => (t ? `<span class="an">← ${esc(t)}</span>` : '');
const chips = (a = []) => a.map((t) => `<span class="chip${t[0] === '*' ? ' k' : ''}">${esc(t.replace(/^\*/, ''))}</span>`).join('');
const layouts = {
  chat: (s) => s.msgs.map((m) => `<div class="row"><i class="c"></i><div class="b${m.hl ? ' hl' : ''}">${esc(m.t)}${m.sub ? `<div>${chips(m.sub)}</div>` : ''}</div>${m.hl ? an(s.note) : ''}</div>`).join(''),
  card: (s) => `<div class="row grow"><div class="b hl grow">${esc(s.title)}<div style="font-weight:400">${lines(s.lines || 2)}</div><div>${chips(s.chips)}</div></div>${an(s.note)}</div>${s.under ? `<div class="row"><i class="c"></i><div class="b">${esc(s.under)}</div></div>` : ''}`,
  form: (s) => `<div class="b hl">${esc(s.q)}</div>${s.fields.map((f) => `<div class="b">${esc(f)}</div>`).join('')}<div class="row"><span class="chip k">${esc(s.btn)}</span>${an(s.note)}</div>`,
  board: (s) => `<div class="colz">${s.cols.map((c) => `<div class="col"><span>${esc(c.n)}</span>${c.cards.map((k) => (k ? `<div class="b hl">${esc(k)}</div>` : '<div class="b">&nbsp;</div>')).join('')}</div>`).join('')}</div>${s.note ? `<div class="row">${an(s.note)}</div>` : ''}`,
  stats: (s) => `<div class="tiles">${s.tiles.map((t, i) => `<div class="b${i === (s.hl ?? -1) ? ' hl' : ''}"><strong>${esc(t[0])}</strong>${esc(t[1])}</div>`).join('')}</div>${s.rows ? s.rows.map((r) => `<div class="row"><div class="b grow">${esc(r)}</div></div>`).join('') : lines(3)}${s.note ? `<div class="row">${an(s.note)}</div>` : ''}`,
  flow: (s) => s.steps.map((t) => `<div class="row"><span class="chip k" style="min-width:9cqw;text-align:center">${esc(t[0])}</span><div class="b grow${t[2] ? ' hl' : ''}">${esc(t[1])}</div>${t[2] ? an(s.note) : ''}</div>`).join(''),
  pipe: (s) => `<div class="tiles">${s.tiles.map((t, i) => `<div class="b${i === s.hl ? ' hl' : ''}" style="padding:.4cqw 1cqw"><strong style="font-size:3.4cqw">${esc(t[0])}</strong>${esc(t[1])}</div>`).join('')}</div>${layouts.board(s)}`,
  check: (s) => { const half = Math.ceil(s.rows.length / 2), col = (r) => `<div class="ck"><div class="ckr ckh"><span>Ideanote</span><span>Others</span><span></span></div>${r.map((t) => `<div class="ckr"><span class="y">✓</span><span>–</span><span>${esc(t)}</span></div>`).join('')}</div>`; return `<div class="row grow" style="gap:3cqw">${col(s.rows.slice(0, half))}${col(s.rows.slice(half))}</div>`; },
  phones: (s) => `<div class="row grow" style="justify-content:center;height:100%">${s.screens.map((p) => (typeof p === 'string' ? `<div class="ph"><b>${esc(p)}</b>${lines(3)}</div>` : `<div class="ph wide"><b>${esc(p.t)}</b>${p.items.map((i) => `<div class="b${i[0] === '*' ? ' hl' : ''}">${esc(i.replace(/^\*/, ''))}</div>`).join('')}</div>`)).join('')}</div>`,
};
function wf(s) {
  return `<figure class="wf${s.kind === 'phones' || s.kind === 'check' ? ' m' : ''}"><div class="wf-h">${esc(s.h)}</div><div class="wf-win"><div class="wf-rail"><i></i><i></i><i class="on"></i><i></i></div><div class="wf-main"><div class="wf-bar">${inline(s.bar || '')}</div><div class="wf-body">${layouts[s.kind](s)}</div></div></div></figure>`;
}

// ---- state ----
const H = new URLSearchParams(location.hash.slice(1));
let cur = H.get('c') || D.start;
let open = false, shot = 0;
const C = () => D.concepts.find((c) => c.id === cur) || D.concepts[1];

function counts(c) {
  const p = plain(c.long), rows = [
    ['App name (short)', c.name.length, L.name], ['Short description', c.short.length, L.short],
    ['Long description, characters', p.length, L.long], ['Long description, words', words(p), L.words],
    ['Screenshots', c.shots.length, L.shots],
  ];
  return rows.map(([n, v, max]) => `<tr><td>${n}</td><td class="${v > max ? 'bad' : 'okc'}">${v.toLocaleString('en-US')} / ${max.toLocaleString('en-US')}</td></tr>`).join('');
}
function autoWarn(c) {
  const w = [], p = plain(c.long);
  if (c.name.length > L.name) w.push('App name exceeds the 30-character short-name limit.');
  if (/teams|microsoft/i.test(c.name)) w.push('App name uses a Microsoft product name, which validation rejects.');
  if (c.short.length > L.short) w.push('Short description exceeds 80 characters.');
  if (/\bapp\b/i.test(c.short)) w.push('Short description uses the word “app” (Microsoft: good to fix).');
  if (c.short.toLowerCase().includes('ideanote')) w.push('Short description repeats the app name.');
  if (toMd(c.long).length > L.long) w.push('The Markdown version exceeds the 4,000-character manifest limit.');
  if (words(p) > L.words) w.push('Long description exceeds 500 words. Microsoft lists that as a must-fix, but longer listings are live; the cap that holds is 4,000 characters.');
  if (p.includes(c.short)) w.push('Short description is repeated inside the long description.');
  return w;
}

function render() {
  const c = C();
  $('#seg').innerHTML = D.concepts.map((k) => `<button role="tab" aria-selected="${k.id === cur}" data-c="${k.id}">${esc(k.tab)}<small>${esc(k.tabSub)}</small></button>`).join('');
  $('#store').innerHTML = `<div class="store">
    <div class="st-head"><div class="icon">i</div><div><p class="st-name">${esc(c.name)}</p><p class="st-pub">${esc(D.publisher)}</p><p class="st-short">${esc(c.short)}</p><p class="st-meta">${esc(c.ratingLine)}</p></div><button class="add" tabindex="-1">Add</button></div>
    <div class="st-tabs"><span>Overview</span><span>Reviews</span><span>Permissions</span></div>
    <div class="gal">${c.shots.map((s, i) => `<button data-shot="${i}" aria-label="Enlarge screenshot ${i + 1}">${wf(s)}</button>`).join('')}</div>
    <div class="st-body"><div class="desc${open ? '' : ' clamp'}">${md(c.long, c.raw)}</div><button class="more" id="more">${open ? 'Show less' : 'Read the full description'}</button></div>
    <div class="st-foot">${c.foot.map(([a, b]) => `<div><b>${esc(a)}</b>${esc(b)}</div>`).join('')}</div></div>
    <div class="under"><h3>How the ${c.shots.length} screenshots work together</h3><ol class="order">${c.shots.map((s) => `<li>${esc(s.job)}</li>`).join('')}</ol><p class="note">Select a sketch to enlarge it and see what it should communicate.</p></div>${c.raw ? '' : `<details class="html"><summary>Copy-ready description, in both formats</summary><p class="note">The description lives in two places that must say the same thing. The app manifest takes Markdown and is what people see inside Teams. The Partner Center listing takes HTML and is what Microsoft Marketplace shows on the web. Partner Center has no preview.</p><h3>Markdown for the app manifest · ${toMd(c.long).length.toLocaleString('en-US')} characters</h3><button data-copy="mdsrc">Copy Markdown</button><pre id="mdsrc">${esc(toMd(c.long))}</pre><h3>HTML for Partner Center · ${toHtml(c.long).length.toLocaleString('en-US')} characters including tags (tags do not appear to count toward the limit)</h3><button data-copy="htmlsrc">Copy HTML</button><pre id="htmlsrc">${esc(toHtml(c.long))}</pre></details>`}`;
  const warns = [...autoWarn(c), ...(c.warn || [])];
  $('#side').innerHTML = `
    <div class="block"><h3>${esc(c.kicker)}</h3><p class="hyp">${esc(c.hyp)}</p></div>
    <div class="block"><h3>Audience</h3><p>${inline(c.audience)}</p><h3 style="margin-top:10px">Search intent</h3><p>${inline(c.intent)}</p></div>
    <div class="block"><h3>Tradeoffs</h3><ul>${c.trade.map((t) => `<li>${inline(t)}</li>`).join('')}</ul></div>
    <div class="block"><h3>Keywords and metadata</h3><p>${inline(c.metaNote)}</p><ul class="kw">${c.kw.map((k) => `<li>${esc(k)}</li>`).join('')}</ul><p style="margin-top:8px;font-size:13px;color:var(--mute)">Categories: ${esc(c.cats)}</p></div>
    <div class="block"><h3>Submission check</h3><table class="counts">${counts(c)}</table><ul class="warns">${warns.length ? warns.map((w) => `<li>${inline(w)}</li>`).join('') : ''}${(c.fine || []).map((w) => `<li class="fine">${inline(w)}</li>`).join('')}</ul></div>`;
  const s = c.serp;
  $('#serp').innerHTML = `
    <div class="surf"><p class="label">Teams Store search result <span class="ill">Illustrative</span></p><span class="q">${esc(s.q)}</span><div class="tile"><div class="icon s">i</div><div><b>${esc(c.name)}</b><small>${esc(D.publisher)}</small><p class="cl2">${esc(c.short)}</p></div></div><p class="note">Name and short description do all the work here. Screenshots are not visible yet.</p></div>
    <div class="surf"><p class="label">Microsoft Marketplace card <span class="ill">Illustrative</span></p><span class="q">${esc(s.q)}</span><div class="tile"><div class="icon s">i</div><div><b>${esc(c.name)}</b><small>By ${esc(D.publisher)} · Teams</small><p class="cl1">${esc(c.short)}</p><small style="margin-top:6px">${esc(c.ratingLine)}</small></div></div><p class="note">${esc(D.cardNote)}</p></div>
    <div class="surf"><p class="label">Web search result <span class="ill">Illustrative</span></p><span class="q">${esc(s.webq)}</span><p class="g-url">marketplace.microsoft.com › product › WA200003876</p><p class="g-t">${esc(s.webTitle)}</p><p class="g-s">${esc(s.webSnip)}</p><p class="note">${esc(D.webNote)}</p></div>
    <div class="surf"><p class="label">AI assistant answer <span class="ill">Illustrative, not real output</span></p><span class="q">${esc(s.aiq)}</span><p class="ai">${inline(s.ai).replace(/==(.+?)==/g, '<mark>$1</mark>')}</p><p class="note">${esc(s.aiNote)}</p></div>`;
  $('#cmp').innerHTML = D.concepts.map((k) => `<article data-c="${k.id}" class="${k.id === cur ? 'on' : ''}"><span class="tag">${esc(k.tab)} · ${esc(k.tabSub)}</span><h3>${esc(k.name)}</h3><p class="sh">${esc(k.short)}</p><p class="op">${esc(opening(k))}</p>${wf(k.shots[0])}</article>`).join('');
}

function lightbox() {
  const c = C(), s = c.shots[shot];
  $('#lbwf').innerHTML = wf(s);
  $('#lbnote').innerHTML = `<div><b>What it should communicate</b>${esc(s.say)}</div><div><b>Notice first</b>${esc(s.see)}</div>`;
  $('#lbc').textContent = `${c.name} · ${shot + 1} of ${c.shots.length}`;
}

document.addEventListener('click', (e) => {
  const pick = e.target.closest('[data-c]'), sh = e.target.closest('[data-shot]');
  if (pick) { const jump = pick.tagName === 'ARTICLE'; cur = pick.dataset.c; open = false; history.replaceState(null, '', '#c=' + cur); render(); if (jump) $('#listing').scrollIntoView(); }
  else if (sh) { shot = +sh.dataset.shot; lightbox(); $('#lb').showModal(); }
  else if (e.target.id === 'more') { open = !open; render(); }
  else if (e.target.dataset.copy) { navigator.clipboard.writeText($('#' + e.target.dataset.copy).textContent).then(() => { e.target.textContent = 'Copied'; }); }
  else if (e.target.id === 'lbx' || e.target.id === 'lb') $('#lb').close();
  else if (e.target.id === 'lbp' || e.target.id === 'lbn') { const n = C().shots.length; shot = (shot + (e.target.id === 'lbn' ? 1 : n - 1)) % n; lightbox(); }
});
document.addEventListener('keydown', (e) => {
  if (!$('#lb').open) return;
  if (e.key === 'ArrowRight') $('#lbn').click();
  if (e.key === 'ArrowLeft') $('#lbp').click();
});

// static sections
$('#date').textContent = D.date;
$('#lede').textContent = D.lede;
$('#recbody').innerHTML = D.rec;
$('#res').innerHTML = D.research.map((g, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(g.title)}</summary><div>${g.html || ''}${(g.items || []).map((f) => `<div class="f"><span class="t ${f.tag}">${f.tag}</span><div>${inline(f.text)}<br>${(f.src || []).map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join('')}</div></div>`).join('')}</div></details>`).join('');
render();
if (H.get('shot')) { shot = Math.min(C().shots.length, +H.get('shot') || 1) - 1; lightbox(); $('#lb').showModal(); }
})();
