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
  check: (s) => `<div class="ck"><div class="ckr ckh"><span></span><span class="o1"></span><span class="o2"></span><span class="me">${MARK.replace('class="wf-mark"', '')}Ideanote</span></div><div class="ckb">${s.rows.map((t) => `<div class="ckr"><span>${esc(t)}</span><span class="o1"><i class="no"></i></span><span class="o2"><i class="no"></i></span><span class="me"><i class="yes">✓</i></span></div>`).join('')}</div></div>`,
  home: (s) => {
    const banner = `<div class="workspace-cover"><b>${esc(s.brand)}</b><span>Idea Hub</span></div>`;
    const cards = s.collections.map(([title, count, cover]) =>
      `<div class="collection"><img src="assets/${esc(cover)}.svg" alt=""><b>${esc(title)}</b><span>${count} ideas</span></div>`);
    const pointer = id => `<div class="participant" aria-hidden="true">
      <svg viewBox="0 0 32 32"><path d="M3 3 29 14 17 17 14 29Z" fill="currentColor" stroke="white" stroke-width="2.2" stroke-linejoin="round"/></svg>
      <img src="assets/face-${id}.webp" alt=""></div>`;
    return `<div class="devices">
      <div class="desktop">
        <div class="teams-top"><b>Microsoft Teams</b><span>⌕　 Search</span><i>MC</i></div>
        <div class="teams-rail">
          <svg viewBox="0 0 24 24"><path d="M3 17c4-5 0-13 9-13s5 8 9 13zM10 20q2 3 4 0M12 2v2"/></svg>
          <svg viewBox="0 0 24 24"><path d="M4 17a10 10 0 1 1 4 4l-6 1zM8 10h8m-8 4h5"/></svg>
          <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/></svg>
          <div>${MARK}Ideanote</div>•••
        </div>
        <div class="teams-tabs"><b>Ideanote</b><strong>Home</strong>Feed　 Ideas　 Analytics　 •••</div>
        <div class="catalog">${banner}<div class="collections">${cards.join('')}</div></div>
      </div>
      <div class="handset">
        <div class="notch"></div><div class="phone-title">‹　${MARK} Ideanote</div>
        ${banner}${cards[0]}
        <div class="home-bar"></div>
      </div>
      ${pointer('02')}${pointer('04')}
    </div>`;
  },
  reply: (s) => `<div class="mobile"><b>Microsoft Teams</b>
    <div class="alert">${MARK} Ideanote</div>Priya commented on your idea<b>${esc(s.idea)}</b></div>
    <div class="focus response"><small>${esc(s.idea)}</small>
    <b>Priya Shah</b>${esc(s.comment)}</div>`,
  pipeline: ({ collection, phases, implemented, total, savingsByMonthK }) => {
    const savings = savingsByMonthK.reduce((sum, value) => sum + value, 0);
    const peak = Math.max(...savingsByMonthK);
    return `<div class="collage">
      <div class="progress-window">
        <i style="--share:${implemented / total * 100}%" aria-hidden="true"></i>
        <div><b>${implemented} of ${total}</b>Ideas implemented</div>
      </div>
      <div class="savings-window">
        <div><b>$${savings}k</b>Total savings</div>
        <div class="trend" aria-hidden="true">${savingsByMonthK.map(value =>
          `<i style="height:${value / peak * 100}%"></i>`).join('')}</div>
      </div>
      <div class="board-window">
        <div class="board-title">${esc(collection)}<span>Kanban</span></div>
        <div class="pipeline">${phases.map(([phase, idea, result]) =>
          `<div><b>${esc(phase)}</b><div class="ticket">${esc(idea)}<small>${esc(result)}</small></div></div>`
        ).join('')}</div>
      </div>
    </div>`;
  },
  route: (s) => `<div class="workflow">
    <svg class="wires" viewBox="0 0 900 400" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
      <path d="M190 99v53m-8-10 8 10 8-10M365 252h40"/>
      ${s.routes.map(([category], index) => `<g class="${category === s.category ? '' : 'alternate'}">
        <path d="${index ? 'M405 252Q425 252 425 272V280Q425 300 445 300H627' : 'M405 252Q425 252 425 232V120Q425 100 445 100H627'}"/>
        <path d="M618 ${index ? 291 : 91}l9 9-9 9"/>
      </g>`).join('')}
      <circle cx="405" cy="252" r="6" fill="currentColor"/>
    </svg>
    <div class="trigger"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 1 3 14h7l-1 9L21 9h-8z"/></svg>New idea</div>
    <div class="ai-summary"><b><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M13 5Q15 16 26 18Q15 20 13 31Q11 20 0 18Q11 16 13 5M25 0Q26 6 32 7Q26 8 25 14Q24 8 18 7Q24 6 25 0"/></svg>AI summary</b>
      ${esc(s.summary)}<strong>${esc(s.category)}</strong></div>
    ${s.routes.map(([category, person, team]) => `<div class="branch${category === s.category ? '' : ' alternate'}">
      <span>${esc(category)}</span>
      <div><b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17c4-5 0-13 9-13s5 8 9 13zM10 20q2 3 4 0M12 2v2"/></svg>Notify ${esc(person)}</b>${esc(team)}</div>
    </div>`).join('')}
  </div>`,
  phones: (s) => `<div class="row grow" style="justify-content:center;height:100%">${s.screens.map((p) => (typeof p === 'string' ? `<div class="ph"><b>${esc(p)}</b>${lines(3)}</div>` : `<div class="ph wide"><b>${esc(p.t)}</b>${p.items.map((i) => `<div class="b${i[0] === '*' ? ' hl' : ''}">${esc(i.replace(/^\*/, ''))}</div>`).join('')}</div>`)).join('')}</div>`,
};
const MARK = '<svg class="wf-mark" viewBox="0 0 32 32" aria-hidden="true"><path fill="#2b2b2b" d="M24,0 L4,0 C1.790861,4.05812251e-16 -2.705415e-16,1.790861 0,4 L0,28 C2.705415e-16,30.209139 1.790861,32 4,32 L28,32 C30.209139,32 32,30.209139 32,28 L32,24 L32,4 C32,1.790861 30.209139,-4.05812251e-16 28,0 L24,0 Z M8.7,15.6 C9.3,15.3 10,15.1 10.6,14.8 L14.4,13.2 C14.8,13 15.3,13.1 15.6,13.5 C15.9,13.9 15.7,14.4 15.3,14.7 C15.3,14.7 15.2,14.7 15.1,14.8 L13.0497702,15.5810399 C13.0165915,15.5936794 12.9835826,15.6067601 12.9507523,15.6202785 L9.95843259,16.8524101 C9.72003592,16.9505734 9.47270716,17.0254586 9.21989791,17.0760204 L9.1,17.1 L9.1,17.1 C8.7,17.1 8.3,16.8 8.2,16.4 C8.1,16.1 8.3,15.7 8.7,15.6 Z M18.6,14.5 C18.8,14.4 18.9,14.4 19.1,14.3 C19.5,14.3 19.8,14.6 20,15 C20.1,15.4 19.9,15.8 19.5,16 L17.8023863,16.6990174 C17.8007954,16.6996725 17.7992042,16.7003265 17.7976125,16.7009795 L13.9,18.3 L13.9,18.3 C13.7,18.4 13.5,18.4 13.4,18.4 C12.9,18.4 12.6,17.9 12.6,17.5 C12.6,17.2 12.8,16.9 13.1,16.8 C13.5,16.6 14,16.4 14.5,16.2 L18.6,14.5 Z M7.3,21.1 C6.9,21.3 6.4,21.2 6.2,20.8 C6.2,20.7 6.1,20.7 6.1,20.6 L6.1,20.5 L6.1,20.1 L6.1,20.1 C6.2,19.8 6.5,19.5 6.8,19.4 C8,18.9 9.2,18.4 10.4,17.9 C10.7,17.8 11,17.8 11.2,17.9 C11.6,18.1 11.8,18.6 11.6,19.1 C11.5,19.3 11.4,19.4 11.2,19.5 L9.00423591,20.3982671 C9.00141197,20.3994224 8.99858936,20.4005809 8.99576807,20.4017426 L7.3,21.1 L7.3,21.1 Z M11.5,22.4 C11.1,22.4 10.7,22.1 10.6,21.7 C10.5,21.3 10.7,20.9 11.1,20.7 L12.7898759,20.0041688 C12.7966253,20.0013896 12.8033671,19.998592 12.8101012,19.9957759 L18.3,17.7 L18.3,17.7 C18.5,17.6 18.7,17.6 18.9,17.6 C19.3,17.6 19.6,17.9 19.7,18.3 C19.8,18.7 19.6,19.1 19.2,19.2 L17.0042359,20.0982671 C17.001412,20.0994224 16.9985894,20.1005809 16.9957681,20.1017426 L11.9,22.2 L11.9,22.2 C11.8,22.3 11.7,22.3 11.5,22.4 Z M20,24.2 C19.4,24.4 18.7,24.5 18.1,24.6 L17.9,24.6 L16.7,24.6 L16.7,24.6 C16.2,24.5 15.7,24.4 15.2,24.3 C14.7,24.2 14.3,23.7 14.4,23.2 L14.4,23.1 C14.5,22.6 15,22.2 15.6,22.3 L15.7,22.3 C19.3,23.2 22.9,21.1 23.8,17.6 C24,16.9 24,16.3 24,15.6 C23.9,12.4 21.5,9.8 18.3,9.3 C15.7,8.9 13.2,10.1 11.8,12.3 C11.6,12.6 11.4,12.9 11,13 C10.6,13.1 10.2,12.9 10,12.6 C9.8,12.3 9.7,11.8 9.9,11.5 C10.8,10 12.1,8.8 13.6,8.1 C14.5,7.7 15.5,7.4 16.4,7.3 C16.5,7.3 16.5,7.3 16.6,7.3 L17.8,7.3 C18.3,7.4 18.7,7.4 19.2,7.5 C23.9,8.6 26.7,13.3 25.6,17.9 C25,21 22.9,23.3 20,24.2 L20,24.2 Z"/></svg>';
function wf(s) {
  if (['home', 'reply', 'pipeline', 'route', 'check'].includes(s.kind)) {
    return `<figure class="wf story${s.kind === 'route' ? ' automation' : ''}"><div class="title">${MARK}${esc(s.h)}</div><div class="stage">${layouts[s.kind](s)}</div></figure>`;
  }
  const bare = s.kind === 'phones';
  const app = bare ? `<div class="wf-body">${layouts[s.kind](s)}</div>` : `<div class="wf-win"><div class="wf-rail"><i></i><i></i><i class="on"></i><i></i></div><div class="wf-main"><div class="wf-bar">${inline(s.bar || '')}</div><div class="wf-body">${layouts[s.kind](s)}</div></div></div>`;
  return `<figure class="wf"><div class="wf-l">${MARK}<div class="wf-h">${esc(s.h)}</div>${s.sub ? `<div class="wf-sub">${esc(s.sub)}</div>` : ''}</div><div class="wf-r${bare ? ' bare' : ''}">${app}</div></figure>`;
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
    <div class="st-head"><div class="icon">${MARK}</div><div><p class="st-name">${esc(c.name)}</p><p class="st-pub">${esc(D.publisher)}</p><p class="st-short">${esc(c.short)}</p><p class="st-meta">${esc(c.ratingLine)}</p></div><button class="add" tabindex="-1">Add</button></div>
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
    <div class="surf"><p class="label">Teams Store search result <span class="ill">Illustrative</span></p><span class="q">${esc(s.q)}</span><div class="tile"><div class="icon s">${MARK}</div><div><b>${esc(c.name)}</b><small>${esc(D.publisher)}</small><p class="cl2">${esc(c.short)}</p></div></div><p class="note">Name and short description do all the work here. Screenshots are not visible yet.</p></div>
    <div class="surf"><p class="label">Microsoft Marketplace card <span class="ill">Illustrative</span></p><span class="q">${esc(s.q)}</span><div class="tile"><div class="icon s">${MARK}</div><div><b>${esc(c.name)}</b><small>By ${esc(D.publisher)} · Teams</small><p class="cl1">${esc(c.short)}</p><small style="margin-top:6px">${esc(c.ratingLine)}</small></div></div><p class="note">${esc(D.cardNote)}</p></div>
    <div class="surf"><p class="label">Web search result <span class="ill">Illustrative</span></p><span class="q">${esc(s.webq)}</span><p class="g-url">marketplace.microsoft.com › product › WA200003876</p><p class="g-t">${esc(s.webTitle)}</p><p class="g-s">${esc(s.webSnip)}</p><p class="note">${esc(D.webNote)}</p></div>
    <div class="surf"><p class="label">AI assistant answer <span class="ill">Illustrative, not real output</span></p><span class="q">${esc(s.aiq)}</span><p class="ai">${inline(s.ai).replace(/==(.+?)==/g, '<mark>$1</mark>')}</p><p class="note">${esc(s.aiNote)}</p></div>`;
  $('#cmp').innerHTML = D.concepts.map((k) => `<article data-c="${k.id}" class="${k.id === cur ? 'on' : ''}"><span class="tag">${esc(k.tab)} · ${esc(k.tabSub)}</span><h3>${esc(k.name)}</h3><p class="sh">${esc(k.short)}</p><p class="op">${esc(opening(k))}</p>${wf(k.shots[0])}</article>`).join('');
}

function lightbox() {
  const c = C(), s = c.shots[shot];
  syncView();
  $('#lbwf').innerHTML = wf(s);
  $('#lb').append($('#views'));
  expanded=true;
  $('#lbnote').innerHTML = `<div><b>What it should communicate</b>${esc(s.say)}</div><div><b>Notice first</b>${esc(s.see)}</div>`;
  if (s.kind === 'check') $('#lbnote').insertAdjacentHTML('beforeend',
    `<details><summary>Read the full checklist</summary><ul>${s.rows.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>`);
  $('#lbc').textContent = `${c.name} · ${shot + 1} of ${c.shots.length}`;
}

document.addEventListener('click', (e) => {
  const pick = e.target.closest('[data-c]'), sh = e.target.closest('[data-shot]');
  if (pick) { const jump = pick.tagName === 'ARTICLE'; shot = 0; cur = pick.dataset.c; open = false; syncView(); render(); if (jump) $('#listing').scrollIntoView(); }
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
// Compare the Teams desktop listing with the original review at the same slide.
const params = new URLSearchParams(location.search);
let inTeams = params.get('variant') !== 'review' && (params.has('variant') || !location.hash || H.has('c'));
let tab = 'Overview', added = false, expanded = false;
const tabs = ['Overview', 'Reviews', 'Details', 'Permissions', 'Discover more apps'];
const glyph = name => `<svg class="ms-icon" aria-hidden="true"><use href="#ms-${name}"/></svg>`;
const logo = MARK.replace('wf-mark', 'ms-logo');
const apps = [
  ['Ideanote','Collaboration'], ['Polly','Productivity'], ['Miro','Collaboration'],
  ['Power BI','Microsoft'], ['Trello','Productivity'], ['Excel','Microsoft'],
  ['GitHub','Productivity'], ['OneNote','Microsoft'], ['Forms','Education']
];
const categories = ['Featured','Popular on Teams',"Editor’s picks","What’s new",'Best selling','Microsoft','Education','Productivity','Collaboration'];
function catalog(){
  $('#catalog').innerHTML = `
    <div class="ms-bar"><span class="ms-brand">T</span>
      ${glyph('chevron_left')}${glyph('chevron_right')}
      <label>${glyph('search')}<input placeholder="Search" aria-label="Search Teams"></label>
      ${glyph('more_horizontal')}<span class="ms-user">JB</span>
    </div>
    <div class="ms-rail">${['Activity','Chat','Teams','Calendar','Calls','OneDrive','','Apps'].map((name,i)=>
      `<button data-rail="${name || 'More apps'}" title="${name || 'More apps'}">${glyph(['alert','chat','people_team','calendar_ltr','call','cloud','more_horizontal','apps'][i])}${name}</button>`).join('')}</div>
    <div class="ms-side"><strong>Apps</strong>
      <label><input type="search" placeholder="Search apps and more" aria-label="Search apps and more">${glyph('search')}</label>
      <b>${glyph('apps')} Apps</b>
      ${categories.map((name,i)=>`${i===5?'<strong>Categories</strong>':''}<button data-cat="${i}">${name}</button>`).join('')}
      <b>${glyph('laptop')} Devices</b><b>${glyph('puzzle_piece')} Workflows</b>
      <button data-cat="9">${glyph('apps_list')} Manage your apps</button>
    </div>
    <div class="ms-results"></div>`;
  results();
}
function results(query='',category=0){
  const list = apps.filter(([name,type],i)=> (category===9 ? added && !i : category<5 || type===categories[category]) &&
    (i ? name : C().name+' '+C().short).toLowerCase().includes(query.toLowerCase().trim()));
  document.querySelectorAll('[data-cat]').forEach(b=>b.ariaPressed=String(+b.dataset.cat===category));
  const card = ([name,type])=>{
    const i=apps.findIndex(a=>a[0]===name);
    return `<button class="ms-card" data-app="${i}">${i?`<span style="background:${['','#2464bc','#f9cc38','#e4ac12','#0875ce','#12764b','#222','#7934aa','#008474'][i]}">${name[0]}</span>`:logo}
      <div><b>${i?name:esc(C().name)}</b><small>${i?type:esc(D.publisher)}</small></div><em>${!i&&added?'Open':'Add'}</em></button>`;
  };
  const home=!query && !category;
  $('.ms-results').innerHTML = `${home?`<div class="ms-banner"><div>Add apps to increase<br>your productivity<small>Find new ways to save time and effort.</small></div>
    <div>${[2,3,5,6].map(i=>card(apps[i])).join('')}</div></div>`:''}
    <strong>${query?'Search results':home?'Built for your org':categories[category]||'Manage your apps'}</strong>
    ${home?'<small>Created and approved by your organization’s technology team</small>':''}
    <div class="ms-grid">${list.map(card).join('') || (category===9?'No apps added in this preview.':'No apps found.')}</div>
    ${home?'<strong>Popular in your org</strong><div class="ms-grid">'+apps.slice(1,7).map(card).join('')+'</div>':''}`;
}
function syncView(){
  const url = new URL(location.href);
  url.searchParams.set('variant',inTeams?'teams':'review');
  url.hash = 'c='+C().id+(expanded || $('#lb').open ? '&shot='+(shot+1):'');
  history.replaceState(null,'',url);
}
function gallery(){
  const slides=C().shots;
  $('#ms-gallery').innerHTML = `<div class="ms-stage">
    <button data-step="-1" aria-label="Previous screenshot">${glyph('chevron_left')}</button>
    <button class="ms-slide" data-action="zoom" aria-label="${expanded?'Shrink':'Enlarge'} screenshot ${shot+1}">${wf(slides[shot])}</button>
    <button data-step="1" aria-label="Next screenshot">${glyph('chevron_right')}</button></div>
    <div class="ms-dots">${slides.map((s,i)=>`<button data-dot="${i}" aria-label="Screenshot ${i+1}" aria-pressed="${shot===i}"></button>`).join('')}</div>`;
}
function panel(){
  const c=C();
  const [rating, count] = c.ratingLine.split(' out of 5 · ');
  const content = {
    Overview:`<div id="ms-gallery"></div><div class="desc"><b>${esc(c.short)}</b>${md(c.long,c.raw)}</div>`,
    Reviews:`<b>${esc(c.ratingLine)}</b><p>Individual reviews are unavailable in this prototype.</p>`,
    Details:c.foot.map(([k,v])=>`<p><b>${esc(k)}</b><br>${esc(v)}</p>`).join(''),
    Permissions:'<b>App permissions</b><p>Open the live Teams listing to review the permissions requested by Ideanote.</p>',
    'Discover more apps':'<button class="ms-primary" data-action="close">Browse apps</button>'
  };
  $('#detail').innerHTML = `<button class="ms-close" data-action="close" aria-label="Close listing">${glyph('dismiss')}</button>
    <div class="ms-head">${logo}<div><div id="app-name">${esc(c.name)}</div>
      <div class="ms-pub">${esc(D.publisher)} <button data-tab="Reviews"><span class="ms-stars"><span>${glyph('star').repeat(5)}</span><span style="width:${Number(rating)*20}%">${glyph('star').repeat(5)}</span></span><b>${esc(rating)}</b> (${esc(count)})</button></div>
      <div class="ms-actions"><button class="ms-primary" data-action="add">${added?'Open':'Add'}</button>
      <button data-tab="Details">View plans</button><button aria-label="Copy preview link" data-action="share">${glyph('share')}${glyph('chevron_down')}</button></div></div></div>
    <div class="ms-tabs">${tabs.map(t=>`<button data-tab="${t}" aria-pressed="${tab===t}">${t}</button>`).join('')}</div>
    <div class="ms-content">${content[tab]}</div>`;
  if(tab==='Overview') gallery();
}
function showView(){
  $('#teams').hidden=!inTeams;
  $('#review').hidden=inTeams;
  document.querySelectorAll('[data-view]').forEach(b=>b.ariaPressed=String((b.dataset.view==='teams')===inTeams));
  if(inTeams){
    catalog();
    tab='Overview';
    $('#shade').hidden=false;
    $('#catalog').inert=true;
    panel();
    $('#detail').classList.toggle('zoom',expanded);
  } else if(expanded){
    lightbox();
    $('#lb').showModal();
  }
}
function zoom(on){
  expanded=on;
  $('#detail').classList.toggle('zoom',on);
  gallery();
  syncView();
}
function move(i){
  shot=(i+C().shots.length)%C().shots.length;
  const active=document.activeElement;
  gallery();
  if(active.dataset.step) $(`[data-step="${active.dataset.step}"]`).focus({preventScroll:true});
  if(active.dataset.dot) $(`[data-dot="${shot}"]`).focus({preventScroll:true});
  syncView();
}
let timeout;
function notice(message){
  let el=$('#ms-notice');
  if(!el){ el=document.createElement('div'); el.id='ms-notice'; el.role='status'; $('#teams').append(el); }
  el.textContent=message;
  clearTimeout(timeout);
  timeout=setTimeout(()=>el.remove(),2600);
}
function closeListing(){
  if(expanded) return zoom(false);
  $('#shade').hidden=true;
  $('#catalog').inert=false;
  $('[data-app="0"]')?.focus({preventScroll:true});
}
$('#views').onclick=e=>{
  if(!e.target.dataset.view) return;
  if(e.target.ariaPressed==='true') return;
  inTeams=e.target.dataset.view==='teams';
  if($('#lb').open) $('#lb').close();
  showView();
  syncView();
};
$('#catalog').oninput=e=>results(e.target.value);
$('#teams').onclick=async e=>{
  if(e.target.id==='shade') return closeListing();
  const b=e.target.closest('button');
  if(!b) return;
  const {step,dot,action,app,rail,cat,tab:next}=b.dataset;
  if(step) move(shot+Number(step));
  if(dot!==undefined) move(+dot);
  if(next){tab=next; panel(); $(`.ms-tabs [data-tab="${tab}"]`).focus();}
  if(action==='close') closeListing();
  if(action==='zoom') zoom(!expanded);
  if(action==='share'){
    syncView();
    try{await navigator.clipboard.writeText(location.href);notice('Preview link copied');}
    catch{notice('Copy the preview link from your address bar.');}
  }
  if(action==='add'){
    if(added){notice('Opening the app is unavailable in this preview.');}
    else {added=true;b.textContent='Open';notice('Added in this preview only');results();}
  }
  if(app==='0'){tab='Overview';panel();$('#shade').hidden=false;$('#catalog').inert=true;$('.ms-close').focus();}
  else if(app || (rail && rail!=='Apps')) notice('This preview covers the Ideanote listing only.');
  if(cat!==undefined || rail==='Apps'){document.querySelectorAll('#catalog input').forEach(i=>i.value='');results('',Number(cat)||0);}
};
document.addEventListener('keydown',e=>{
  if(!inTeams || $('#shade').hidden) return;
  if(e.key==='Escape') closeListing();
  if(tab==='Overview' && e.key.startsWith('Arrow') && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();move(shot+(e.key==='ArrowRight'?1:-1));
  }
});
let touch;
$('#detail').addEventListener('touchstart',e=>{touch=e.target.closest('.ms-stage') && e.touches[0];});
$('#detail').addEventListener('touchend',e=>{
  if(!touch) return;
  const dx=touch.clientX-e.changedTouches[0].clientX;
  if(Math.abs(dx)>Math.max(45,Math.abs(touch.clientY-e.changedTouches[0].clientY))) move(shot+Math.sign(dx));
  touch=null;
});
$('#lb').onclose=()=>{
  document.body.append($('#views'));
  if(!inTeams){expanded=false;syncView();}
};
function loadSelection(hash){
  cur=hash.get('c')||D.start;
  shot=Math.max(0,Math.min(C().shots.length,parseInt(hash.get('shot'),10)||1)-1);
  expanded=hash.has('shot');
  render();
  showView();
}
window.addEventListener('hashchange',()=>{
  const hash=new URLSearchParams(location.hash.slice(1));
  if(hash.has('c')) loadSelection(hash);
});
loadSelection(H);
})();
