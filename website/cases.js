// Loads the use cases of cases/list.js and plays them. A use case is one file in cases/ that calls addCase({...}).
const FOUND = [], DOCS = 'https://github.com/BenjaminHerrera/CX/blob/main/docs/';
const addCase = c => FOUND.push(c);
{
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nb = t => esc(t).replace(/(^|\s)(-[^\s]{1,30})/g, '$1<span class="nb">$2</span>');  // An option such as --account stays in one line.
const SCREENS = {
  terminal: s => `<div class="wide"><div class="bar ${s.bar?.startsWith('SSH') ? 'green' : 'blue'}">${esc(s.bar || 'Your computer')}</div><div class="scr">${s.lines.map(([k, t]) => k === 'cmd' ? `<p class="cmd"><span class="g">$</span> ${nb(t)}</p>` : `<p class="${k === 'me' ? 'me' : k === 'dim' || k === 'out' ? 'dim' : ''}">${esc(t)}</p>`).join('')}</div></div>`,
  discord: s => `<div class="mobile"><div class="chan"># ${esc(s.bar || 'my-project')}</div><div class="chat">${s.lines.map(([who, t, buttons]) => `<div class="msg ${who}"><b>${who === 'you' ? 'You' : 'CX'}</b>${esc(t).replace(/\n/g, '<br>')}${buttons ? '<br>' + buttons.map(b => `<i>${esc(b)}</i>`).join('') : ''}</div>`).join('')}</div><div class="write" aria-hidden="true">Message</div></div>`,
  github: s => `<div class="hub">${s.lines.map(([k, a, b]) => k === 'title' ? `<h4>${esc(a)}</h4>` : k === 'state' ? `<p class="st ${esc(a.toLowerCase())}">${esc(a)}</p>` : k === 'check' ? `<p class="ck ${b === 'ok' ? '' : esc(b)}"><i></i>${esc(a)}</p>` : `<p><b>${esc(a)}</b>${esc(b)}</p>`).join('')}</div>`,
  files: s => `<ul class="tree big">${s.lines.map(([k, a, b]) => `<li class="${k === 'file' ? 'in' : ''}">${esc(a)}${b ? `<small>${esc(b)}</small>` : ''}</li>`).join('')}</ul>`,
  board: s => `<div class="kan">${s.lines.map(([, name, cards]) => `<div class="col"><h4>${esc(name)}<span>${cards.length}</span></h4>${cards.map(c => `<div class="card">${esc(c)}</div>`).join('')}</div>`).join('')}</div>`,
};
let at = 0, area = 'All', shown = null;
const tone = a => ['sky', 'mint', 'night'][AREAS.indexOf(a) % 3];  // Each area keeps its colour, from the card to the walkthrough.
const seenCases = new Set();
const seenKey = slug => 'cx.seen.' + slug;
const seenLabel = ' <strong class="seen">Seen</strong>';
function markSeen(slug) {
  if (seenCases.has(slug)) return;
  seenCases.add(slug);
  document.querySelector(`#cases a[data-key="${slug}"] small`)?.insertAdjacentHTML('beforeend', seenLabel);
  try { localStorage.setItem(seenKey(slug), '1'); } catch { /* Keep the mark on this page. */ }
}
let clock = null, follow;
const stop = () => { clock?.cancel(); clock = null; if ($('auto')) $('auto').textContent = 'Play'; };
// The lines of a screen appear in order. What somebody types is written letter by letter. Returns the time it takes.
const appear = delay => { let t = delay; $('stage').querySelectorAll(':scope > :not(.ghost) :is(.scr p,.msg,h4,.hub p,.tree li,.card),:scope > .tree li').forEach(e => { if (e.closest('.ghost')) return; if (e.matches('.cmd,.me')) { Motion.run(e, [{opacity:0}, {opacity:1}], {delay:t, duration:1}); t += Motion.type(e, {delay:t}) + 160; } else { Motion.enter([e], {delay:t, from:e.matches('.msg') ? 'translateY(14px) scale(.95)' : 'translateY(8px)', duration:360}); t += e.matches('.msg') ? 420 : e.matches('.card,.dir,.in') ? 90 : 200; } }); return t; };
const go = (i, focus) => { const from = at, last = shown.steps.length - 1; at = Math.max(0, Math.min(i, last)); const put = () => { $('stage').innerHTML = SCREENS[shown.steps[at].screen](shown.steps[at]); }, a = shown.steps[from], b = shown.steps[at], moves = from !== at && $('stage').firstElementChild;
  if (moves && (a.screen !== b.screen || a.bar !== b.bar)) Motion.slide($('stage'), put, Math.sign(at - from)); else put(); const time = appear(moves ? 300 : 120);
  // A long screen follows its newest line, as in a real chat.
  clearTimeout(follow); const long = [...$('stage').querySelectorAll('.chat,.scr')].find(e => !e.closest('.ghost') && e.scrollHeight > e.clientHeight + 4), end = () => long.scrollTo({top:long.scrollHeight, behavior:Motion.still() ? 'instant' : 'smooth'}); if (long) { if (Motion.still()) end(); else follow = setTimeout(end, Math.max(0, time - 300)); }
  if (at === last) markSeen(shown.slug);
  if (clock) { clock.cancel(); clock = Motion.run($('steps').querySelectorAll('button i')[at], [{transform:'scaleX(0)'}, {transform:'none'}], {duration:time + 1200 + shown.steps[at].text.length * 32, easing:'linear', fill:'both'}); if (clock) { const mine = clock; mine.onfinish = () => { if (clock !== mine) return; if (at === last) stop(); else go(at + 1); }; } }
  $('steps').querySelectorAll('button').forEach((b, k) => { k === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); if (k === at && focus) b.focus({preventScroll:true}); }); $('back').disabled = !at; $('next').textContent = at === last ? 'Start again' : 'Next'; $('next-case').hidden = at !== last; Motion.glide($('steps')); };
function related(c) {
  const words = item => (item.title + ' ' + item.situation).toLowerCase().match(/\p{L}{5,}/gu) || [];
  const seen = new Set([c.slug]), matches = [];
  function collect(accept) {
    for (const item of FOUND) {
      if (seen.has(item.slug) || !accept(item)) continue;
      seen.add(item.slug);
      matches.push(item);
      if (matches.length === 3) break;
    }
  }
  collect(item => item.area === c.area);
  if (matches.length < 3) {
    const current = new Set(words(c));
    collect(item => words(item).some(word => current.has(word)));
  }
  if (!matches.length) return '';
  return `<nav class="related" aria-labelledby="related-title"><h3 id="related-title">Related use cases</h3>
    <div>${matches.map(item => `<a href="#${esc(item.slug)}">${esc(item.title)}</a>`).join('')}</div></nav>`;
}
function play(c) {
  stop(); shown = c; at = 0; $('player').hidden = !c; if (!c) return; $('player').className = 'band ' + tone(c.area); document.title = c.title + ' · CX';
  const nextCase = FOUND[FOUND.indexOf(c) + 1];
  $('player').innerHTML = `<div class="playhead"><a href="#overview">All use cases</a><span>${esc(c.area)} · about ${c.minutes} minutes</span></div><h1>${esc(c.title)}</h1><p class="lead">${esc(c.situation)}</p>
    <div class="play"><div><ol class="steps" id="steps">${c.steps.map((s, i) => `<li><button type="button" data-i="${i}"><b>${esc(s.title)}</b><span>${nb(s.text)}</span><i></i></button></li>`).join('')}</ol><p class="row" style="margin-top:16px"><button type="button" class="btn line" id="back">Back</button><span class="step-actions">
      <button type="button" class="btn" id="next">Next</button>
      <a class="btn line" id="next-case" href="#${nextCase ? esc(nextCase.slug) : 'overview'}" hidden>${nextCase ? 'Next use case' : 'All use cases'}</a>
    </span>${Motion.still() ? '' : '<button type="button" class="btn line" id="auto">Play</button>'}</p></div><div class="stage" id="stage" aria-live="polite"></div></div>
    <div class="foot"><div><h3>What you have at the end</h3><p>${esc(c.result)}</p>${c.tips?.length ? `<h3>Good to know</h3><ul class="plain">${c.tips.map(t => `<li>${nb(t)}</li>`).join('')}</ul>` : ''}</div><div><h3>Commands</h3>${c.commands.map((x, i) => `<div class="cmdline"><pre class="scroll" id="k${i}">${esc(x)}</pre><button type="button" class="copy" data-copy="k${i}">Copy</button></div>`).join('')}<p>${c.links.map(([u, n]) => `<a href="${DOCS + esc(u)}">${esc(n)}</a>`).join(' · ')}</p></div></div>
    ${related(c)}`;
  $('steps').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { stop(); go(+b.dataset.i); } });
  $('back').addEventListener('click', () => { stop(); go(at - 1); }); $('next').addEventListener('click', () => { stop(); go(at === shown.steps.length - 1 ? 0 : at + 1); });
  $('auto')?.addEventListener('click', () => { if (clock) return stop(); clock = {cancel() {}}; $('auto').textContent = 'Pause'; go(at === shown.steps.length - 1 ? 0 : at); }); go(0); scrollTo({top:0, behavior:'instant'});
}
function list() {
  const q = $('q').value.trim().toLowerCase().split(/\s+/);
  const hit = FOUND.filter(c => {
    if (area !== 'All' && c.area !== area) return false;
    const text = (JSON.stringify(c) + ' ' + c.slug.replace(/-/g, ' ')).toLowerCase();
    return q.every(w => text.includes(w));
  });
  $('hits').textContent = hit.length === 1 ? '1 use case' : hit.length + ' use cases';
  Motion.morph($('cases'), () => { $('cases').innerHTML = AREAS.map(a => { const l = hit.filter(c => c.area === a); return l.length ? `<h2>${esc(a)}</h2><div class="grid t-${tone(a)}">${l.map(c => `<a href="#${c.slug}" data-key="${c.slug}"><b>${esc(c.title)}</b><span>${esc(c.situation)}</span><small>${c.steps.length} steps · about ${c.minutes} minutes${seenCases.has(c.slug) ? seenLabel : ''}</small></a>`).join('')}</div>` : ''; }).join('') || '<p>Nothing found. Try a shorter word.</p>'; });
}
// The title of the card becomes the title of the player, and back again.
const route = first => { const c = FOUND.find(c => '#' + c.slug === location.hash) || null, old = shown, card = s => document.querySelector(`#cases a[href="#${s}"] b`), title = () => document.querySelector('#player h1'); if (!first && c === old) return;
  const change = () => { document.querySelectorAll('#cases b').forEach(b => { b.style.viewTransitionName = ''; }); play(c); if (c) title().style.viewTransitionName = 'case'; else { document.title = 'CX use cases'; $('player').innerHTML = ''; if (old && card(old.slug)) { card(old.slug).style.viewTransitionName = 'case'; card(old.slug).scrollIntoView({block:'center', behavior:'instant'}); } } };
  const after = () => dispatchEvent(new Event('resize'));  // The bar at the top looks again where it is.
  if (first === true) { change(); return after(); } if (c && !old && card(c.slug)) card(c.slug).style.viewTransitionName = 'case'; const b = Motion.blend(change); b ? b.updateCallbackDone.then(after) : after(); };
function start() {
  try {
    for (const c of FOUND) if (localStorage.getItem(seenKey(c.slug)) === '1') seenCases.add(c.slug);
  } catch { /* Storage may be blocked. */ }
  const names = ['All', ...AREAS.filter(a => FOUND.some(c => c.area === a))], draw = () => { const b = $('areas').querySelectorAll('button'); if (b.length) b.forEach(x => x.setAttribute('aria-pressed', x.textContent === area)); else $('areas').innerHTML = names.map(n => `<button type="button" aria-pressed="${n === area}">${esc(n)}</button>`).join(''); Motion.glide($('areas')); };
  $('areas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { area = b.textContent; draw(); list(); } }); $('q').addEventListener('input', list); draw(); list(); route(true); if (!shown) Motion.enter([...$('cases').querySelectorAll('.grid a')].slice(0, 12), {gap:45, from:'translateY(26px)', duration:560});
  addEventListener('hashchange', () => route()); addEventListener('keydown', e => { if (shown && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { if (e.key === 'ArrowRight') { stop(); go(at + 1); } if (e.key === 'ArrowLeft') { stop(); go(at - 1); } } });
  document.addEventListener('click', async e => { const b = e.target.closest('[data-copy]'); if (!b) return; try { await navigator.clipboard.writeText($(b.dataset.copy).textContent); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren($(b.dataset.copy)); b.textContent = 'Selected'; } setTimeout(() => { b.textContent = 'Copy'; }, 1600); });
}
let open = CASES.length; const done = () => { if (!--open) { FOUND.sort((a, b) => CASES.indexOf(a.slug) - CASES.indexOf(b.slug)); start(); } };
for (const slug of CASES) { const s = document.createElement('script'); s.src = 'cases/' + slug + '.js'; s.onload = s.onerror = done; document.head.append(s); }  // A planned use case has no file yet.
}
