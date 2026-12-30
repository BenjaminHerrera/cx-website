// The demos of the CX website. Everything runs in the browser.
{
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const says = {me:'me', ai:'', dim:'dim', g:'g', w:'w', big:'big'}, lines = rows => rows.map(([k, t]) => `<p class="say ${says[k] || ''}">${esc(t)}</p>`).join('');
const pick = (el, names, at, go) => { el.innerHTML = names.map((n, k) => `<button type="button" aria-pressed="${k === at}" data-i="${k}">${esc(n)}</button>`).join(''); Motion.glide(el); let was = at;
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); Motion.glide(el); b.scrollIntoView({block:'nearest', inline:'nearest', behavior:Motion.still() ? 'auto' : 'smooth'}); const i = +b.dataset.i, dir = Math.sign(i - was); was = i; if (dir) go(i, dir); }); go(at, 0); };

// Copy buttons
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const text = $(b.dataset.copy).textContent;
  try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($(b.dataset.copy)); b.textContent = 'Selected'; }
  setTimeout(() => { b.textContent = 'Copy'; }, 1600);
});

// The Sessions menu
const FILTERS = {CLI:['All','Codex','Claude'], Status:['Active','Archived','All'], Sort:['Updated','Name'], Workflows:['Hide','All','Only']};
const T = {view:'menu', row:0, q:'', mode:'', text:'', at:-1, f:{CLI:0,Status:0,Sort:0,Workflows:0}, prefix:false, cur:null, note:'', back:'menu', ssh:[]}, all = CONVERSATIONS.map(c => ({draft:'', ...c, log:[...c.log]}));
const val = k => FILTERS[k][T.f[k]], ago = m => m < 60 ? m + 'm ago' : m < 1440 ? Math.round(m/60) + 'h ago' : Math.round(m/1440) + 'd ago';
const rows = () => all.filter(c => (val('CLI') === 'All' || c.cli === val('CLI').toLowerCase()) && (val('Status') === 'All' || !!c.archived === (val('Status') === 'Archived')) && (val('Workflows') === 'All' || !!c.flow === (val('Workflows') === 'Only')) && (c.name + c.project + c.cli + c.id).toLowerCase().includes(T.q.toLowerCase()))
  .sort((a, b) => val('Sort') === 'Name' ? a.name.localeCompare(b.name) : a.ago - b.ago);
const ORDER = ['menu','talk','ssh','help'], cursor = '<span class="cur"> </span>', SERVER = {pwd:'/remote/projects/app', ls:'README.md  data  results  train.py', hostname:'login1', 'git status':'On branch main. Nothing to commit.'};
function draw() {
  const list = rows(); T.row = Math.max(0, Math.min(T.row, list.length - 1)); const c = list[T.row]; let bar, body, color = 'blue';
  if (T.view === 'menu') {
    bar = '<span>Sessions</span><span>Ctrl-] ?: Help Menu</span>';
    const line = T.mode === 'search' ? 'Search: ' + esc(T.q) + cursor : T.mode === 'rename' ? 'New name: ' + esc(T.text) + cursor : T.mode === 'delete' ? '<span class="w">Delete “' + esc(c.name) + '”? y confirms, n cancels</span>' : T.q ? 'Search: ' + esc(T.q) + ' <span class="dim">(Esc clears)</span>' : '<span class="dim">/ Type to search by name, project or ID</span>';
    body = `<div class="filt">${Object.keys(FILTERS).map((k, i) => `<span data-f="${k}" class="${i === T.at ? 'at' : ''}">${k}: <b>${val(k)}</b></span>`).join('')}</div><p>${line}</p><ul class="rows">${list.map((s, i) => `<li data-r="${i}" class="${s.cli}${i === T.row ? ' on' : ''}"><span>${i === T.row ? '› ' : '  '}${s.flow ? '[CX-WORKFLOW] ' : ''}${esc(s.name)}${s.running ? ' <span class="mark">[running]</span>' : ''}${s.archived ? ' <span class="dim">archived</span>' : ''}</span><span>${s.cli} · ${ago(s.ago)}</span></li>`).join('') || '<li class="dim"><span>Nothing found. Change the search or the filters.</span></li>'}</ul><p class="dim">${esc(T.note || (c ? c.cli + ' · ' + c.id : ''))}</p>`;
  } else if (T.view === 'talk') {
    bar = `<span>${T.cur.cli === 'codex' ? 'Codex' : 'Claude Code'} · personal · ${esc(T.cur.project)}</span><span>Ctrl-] s: Sessions</span>`;
    body = lines(T.cur.log) + `<p class="prompt"><span class="g">›</span> ${esc(T.cur.draft)}${cursor}${T.cur.draft ? '' : ' <span class="dim">Type something, then open Sessions without sending it</span>'}</p>`;
  } else if (T.view === 'ssh') {
    color = 'green'; bar = '<span>SSH · my-server</span><span>Ctrl-] c: Assistant</span>';
    body = `<p class="dim">Last login from your computer</p>${T.ssh.map(([a, b]) => `<p><span class="g">alex@my-server:/remote/projects/app$</span> ${esc(a)}</p><p class="say">${esc(b)}</p>`).join('')}<p><span class="g">alex@my-server:/remote/projects/app$</span> ${esc(T.text)}${cursor}</p><p class="dim">Try pwd, ls, hostname or git status</p>`;
  } else {
    bar = '<span>Help</span><span>Esc closes it</span>';
    body = [['Ctrl-] s','Sessions'],['Ctrl-] r','The server'],['Ctrl-] c','The assistant'],['Ctrl-] ?','This help'],['Ctrl-] m','Mouse wheel on or off'],['Ctrl-] b','Back to the live screen after scrolling'],['Ctrl-] q','Exit CX']].map(([k, v]) => `<p><span class="codex">${k.padEnd(10, '\u00a0')}</span> ${v}</p>`).join('') + '<p class="dim"><br>Press Ctrl and ], let go, then the second key.</p>';
  }
  const put = () => { $('term').innerHTML = `<div class="bar ${color}">${bar}</div><div class="view">${body}</div>`; const on = $('term').querySelector('.on'), box = on?.parentElement, v = $('term').querySelector('.view'); if (on) box.scrollTop = Math.max(on.offsetTop + on.offsetHeight - box.offsetTop - box.clientHeight, 0); if (T.view === 'talk') v.scrollTop = v.scrollHeight; };
  if (T.seen && T.seen !== T.view) Motion.slide($('term'), put, Math.sign(ORDER.indexOf(T.view) - ORDER.indexOf(T.seen))); else put(); T.seen = T.view;
  if (T.sent) { T.sent = false; Motion.enter([...$('term').querySelectorAll('.say')].slice(-2), {gap:520}); }
  const keys = T.view === 'menu' ? (T.mode === 'delete' ? [['y','Delete'],['n','Cancel']] : T.mode ? [['Enter','Done'],['Esc','Cancel']] : [['↑','Up'],['↓','Down'],['Enter','Open'],['n','New'],['/','Search'],['r','Rename'],[c?.archived ? 'u' : 'a', c?.archived ? 'Restore' : 'Archive'],['d','Delete']])
    : T.view === 'talk' ? [['abc','Write a draft'],['Enter','Send'],['Ctrl-] s','Sessions'],['Ctrl-] r','Server'],['Ctrl-] ?','Help']] : T.view === 'ssh' ? [['ls','Run ls'],['Ctrl-] c','Assistant'],['Ctrl-] s','Sessions']] : [['Esc','Close']];
  $('keys').innerHTML = keys.map(([k, n]) => `<button type="button" data-k="${k}"><kbd>${k}</kbd>${n}</button>`).join('');
}
const open = c => { all.forEach(x => { if (x === T.cur && x !== c) x.running = true; }); if (c.archived) c.archived = false; c.running = false; T.cur = c; T.view = 'talk'; T.q = ''; };
const REPLY = 'This page only shows the interface. In CX, the assistant would work on it now.';
function key(k) {
  T.note = '';
  if (T.prefix) { T.prefix = false; if (k === 's') { T.view = 'menu'; T.mode = ''; if (T.cur) { T.cur.ago = 0; T.cur.running = true; T.row = Math.max(0, rows().indexOf(T.cur)); T.note = 'Your draft and the assistant are still there. Open the row marked [running].'; } }
    else if (k === 'r') { T.view = 'ssh'; T.text = ''; } else if (k === 'c') { if (T.cur) { T.view = 'talk'; T.cur.running = false; } else T.view = 'menu'; } else if (k === '?') { T.back = T.view; T.view = 'help'; } return draw(); }
  if (k === 'prefix') { T.prefix = true; return; }
  const edit = s => k === 'Backspace' ? s.slice(0, -1) : k.length === 1 ? s + k : s;
  if (T.view === 'help') { if (k === 'Esc') T.view = T.back; }
  else if (T.view === 'ssh') { if (k === 'Enter') { const cmd = T.text.trim(); if (cmd) T.ssh = [...T.ssh, [cmd, SERVER[cmd] ?? 'This demo knows pwd, ls, hostname and git status.']].slice(-4); T.text = ''; } else T.text = edit(T.text); }
  else if (T.view === 'talk') { const c = T.cur; if (k === 'Enter') { if (c.draft.trim()) { c.log.push(['me', c.draft], ['ai', REPLY]); c.draft = ''; c.ago = 0; T.sent = true; } } else c.draft = edit(c.draft); }
  else {
    const list = rows(), c = list[T.row];
    if (T.mode === 'search') { if (k === 'Enter') { T.mode = ''; if (c) open(c); } else if (k === 'Esc') { T.mode = ''; } else if (k === '↓' || k === '↑') { T.mode = ''; return key(k); } else { T.q = edit(T.q); T.row = 0; } }
    else if (T.mode === 'rename') { if (k === 'Enter') { if (T.text.trim()) c.name = T.text.trim(); T.mode = ''; } else if (k === 'Esc') T.mode = ''; else T.text = edit(T.text); }
    else if (T.mode === 'delete') { if (k === 'y') { all.splice(all.indexOf(c), 1); if (T.cur === c) T.cur = null; T.note = 'Deleted.'; T.mode = ''; } else if (k === 'n' || k === 'Esc') T.mode = ''; }
    else if (k === '↑') T.row--; else if (k === '↓') T.row++; else if (k === 'Enter') { if (c) open(c); } else if (k === '/') { T.mode = 'search'; } else if (k === 'Esc') T.q = '';
    else if (k === 'n') { const s = {id:crypto.randomUUID?.() ?? '7c1d…', name:'New conversation', cli:all.filter(x => x.cli === 'codex').length > all.length/2 ? 'claude' : 'codex', ago:0, project:'app', draft:'', log:[]}; all.unshift(s); open(s); }
    else if (k === 'r' && c) { T.mode = 'rename'; T.text = c.name; } else if (k === 'a' && c) { if (c.running) T.note = 'It is still running. Stop it before you archive it.'; else { c.archived = true; T.note = 'Archived. Set Status to Archived to see it, u restores it.'; } } else if (k === 'u' && c) { c.archived = false; T.note = 'Restored.'; } else if (k === 'd' && c) T.mode = 'delete';
    else if (k === '←' || k === '→') { const n = Object.keys(FILTERS)[Math.max(0, T.at)]; T.at = Math.max(0, T.at); T.f[n] = (T.f[n] + (k === '→' ? 1 : FILTERS[n].length - 1)) % FILTERS[n].length; }
  }
  draw();
}
const NAMES = {ArrowUp:'↑', ArrowDown:'↓', ArrowLeft:'←', ArrowRight:'→', Escape:'Esc', Enter:'Enter', Backspace:'Backspace'};
$('term').addEventListener('keydown', e => {
  if (e.key === 'Tab' || e.metaKey || e.altKey) return;  // Tab leaves the demo, as everywhere on the web.
  if (e.ctrlKey) { if (e.key === ']' || e.code === 'BracketRight') { e.preventDefault(); key('prefix'); } return; }
  const k = NAMES[e.key] || (e.key.length === 1 ? e.key : ''); if (!k) return; e.preventDefault(); key(k);
});
$('term').addEventListener('click', e => { const f = e.target.closest('[data-f]'), r = e.target.closest('[data-r]'); if (f) { T.at = Object.keys(FILTERS).indexOf(f.dataset.f); key('→'); } else if (r) { if (T.row === +r.dataset.r) key('Enter'); else { T.row = +r.dataset.r; draw(); } } $('term').focus({preventScroll:true}); });
$('keys').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k;
  if (k.startsWith('Ctrl-]')) { key('prefix'); key(k.slice(-1)); } else if (k === 'abc') { T.cur.draft = 'Please also check the French texts'; draw(); } else if (k === 'ls') { T.text = 'ls'; key('Enter'); } else key(k);
  $('term').focus({preventScroll:true}); });
draw();

// What is shared
const O = {agent:'codex', account:'personal'}; OPTIONS.forEach(o => { if (!o.type) O[o.k] = !!o.on; });
$('opts').innerHTML = OPTIONS.map(o => o.type ? `<label for="o-${o.k}">${o.label}<select id="o-${o.k}">${o.values.map(v => `<option>${v}</option>`).join('')}</select></label>` : `<label for="o-${o.k}"><input type="checkbox" id="o-${o.k}"${o.on ? ' checked' : ''}><span>${o.label}<small>${esc(o.small)}</small></span></label>`).join('');
function build() {
  OPTIONS.forEach(o => { const e = $('o-' + o.k); if (o.needs) { e.disabled = !O[o.needs]; if (e.disabled) e.checked = false; } O[o.k] = o.type ? e.value : e.checked; });
  const parts = ['cx ~/projects/app', `--agent ${O.agent} --account ${O.account}`, O.dir && '--add-dir ../shared', O.file && '--add-file ~/notes.md', O.ssh && '--ssh my-server --remote-dir /remote/app', O.mount && '--ssh-mount', O.exec && 'exec "Run the tests"'].filter(Boolean);
  const id = n => n.replace(/^~\/(projects\/)?|\/$/g, ''), li = ([n, s, c = '']) => `<li data-key="${esc(id(n))}" class="${c}">${esc(n)}${s ? `<small>${esc(s)}</small>` : ''}</li>`;
  Motion.morph([$('cmd'), $('tree'), $('out')], () => {
  $('cmd').innerHTML = parts.map((p, i) => `<span class="ln" data-key="$${p.split(' ')[0]}">${i ? '  ' : ''}${esc(p)}${i < parts.length - 1 ? ' \\\n' : ''}</span>`).join('');
  $('tree').innerHTML = [['/workspace/main/','Your project, the real files'],['src/  README.md','','in'],['.env', O.hide ? 'Looks empty, because .codexignore lists it' : 'Readable, like every file of the project','in'],['/workspace/cx-external/', O.dir || O.file ? 'What you added' : 'Empty'], O.dir && ['shared/','Writable','in new'], O.file && ['notes.md','Writable. Only this file, not its folder','in new'], ['/workspace/remote/', O.mount ? 'The folder /remote/app of the server, read-only' : 'Empty', O.mount ? 'new' : '']].filter(Boolean).map(li).join('');
  $('out').innerHTML = [['~/Documents'],['~/.ssh', O.ssh ? 'Your keys stay here. CX connects for you' : ''],[`~/.${O.agent === 'codex' ? 'codex' : 'claude'}`,'Your normal installation'],[`The account “${O.account === 'personal' ? 'work' : 'personal'}”`,'Only the chosen account is there'], !O.dir && ['~/projects/shared'], !O.file && ['~/notes.md'],['Other projects']].filter(Boolean).map(li).join('');
  }, {lift:true});
  $('optnote').textContent = O.exec ? 'With exec, CX runs the task without a menu and exits.' : O.ssh ? 'You log in on the SSH screen, then the assistant can run commands on the server.' : 'Your changes and those of the assistant go straight to your real files.';
}
$('opts').addEventListener('change', build); $('opts').addEventListener('submit', e => e.preventDefault()); build();

// Phone and computer
const PLOT = '<svg viewBox="0 0 260 120" role="img" aria-label="Sample plot of response times with a peak on Tuesday"><path d="M8 100H252M8 60H252M8 20H252" stroke="#ffffff22"/><path class="draw" pathLength="1" d="M8 88L40 84 66 30 84 80 120 86 156 78 192 84 252 80" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linejoin="round"/><circle cx="66" cy="30" r="5" fill="#f0936f"/><text x="76" y="30" fill="#e6e9f0" font-size="13">Tuesday, 9:00</text></svg>plot.png';
const ring = delay => Motion.run(document.querySelector('.mobile'), [0, -2.2, 2.2, -1.8, 1.8, -.8, 0].map(r => ({transform:`rotate(${r}deg)`})), {delay, duration:520, easing:'linear'});
const arrive = () => { const n = $('pc').children.length, m = [...$('chat').children]; Motion.enter($('pc').children, {gap:150}); Motion.enter(m, {gap:340, delay:n * 110, from:'translateY(16px) scale(.94)', easing:Motion.SPRING, duration:560}); const at = m.findLastIndex(x => x.classList.contains('bot')); if (at >= 0) ring(n * 110 + at * 340 + 120); };
pick($('scenes'), SCENES.map(s => s.name), 0, (i, dir) => { const s = SCENES[i];
  $('pcbar').className = 'bar ' + (s.grey ? 'grey' : 'blue'); $('pcbar').textContent = s.bar; $('pc').innerHTML = lines(s.pc); $('chan').textContent = '# ' + ['add-an-export','add-an-export','response-times','watch-the-training','build-the-app'][i];
  $('chat').innerHTML = s.chat.map(([who, t, buttons, file]) => `<div class="msg ${who}"><b>${who === 'you' ? 'You' : 'CX'}</b>${esc(t).replace(/\n/g, '<br>')}${buttons ? '<br>' + buttons.map(b => `<i>${esc(b)}</i>`).join('') : ''}${file ? `<span class="fil">${PLOT}</span>` : ''}</div>`).join(''); $('scenenote').textContent = s.note; if (dir) arrive(); });
Motion.seen($('phone').querySelector('.devices'), arrive);

// The board
$('path').innerHTML = PATH.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('');
const COLS = ['Backlog','Todo','In progress','In review','Done'], B = {cards:[], log:[], on:false, pause:0, next:41, left:0, id:0, count:[]};
const say = (t, quiet) => { B.log.unshift([t, quiet, ++B.id]); B.log.length = Math.min(B.log.length, 40); };
const doneAll = c => c.deps.every(d => B.cards.find(x => x.n === d)?.s === 'done'), busy = () => B.cards.filter(c => ['work','review'].includes(c.s)).length;
function step() {
  if (B.pause && !--B.pause) { say('The account has room again. CX goes on.', 1); B.cards.forEach(c => { if (c.s === 'limit') c.s = 'work'; }); }
  for (const c of B.cards) {
    if (c.s === 'ask' && !--c.wait) { c.s = 'todo'; c.asked = 1; say(`#${c.n}: an assistant decided, “the smaller solution”.`, 1); }
    else if (c.s === 'cut' && !--c.wait) { c.s = c.was; say(`#${c.n} was recovered. Its commits are still there.`, 1); }
    else if (c.s === 'work' && !B.pause && (c.p += 9 + c.n % 4) >= 100) { c.s = 'review'; c.p = 0; }
    else if (c.s === 'review' && !B.pause && (c.p += 14) >= 100) { if (c.n % 5 === 3 && !c.back) { c.back = 1; c.s = 'work'; c.p = 45; say(`#${c.n}: the reviewer found a problem. Back to work.`, 1); } else { c.s = 'done'; c.fx = 'fin'; say(`✅ Issue #${c.n}: Finished`); } }
  }
  if (!B.pause) for (const c of B.cards) if (c.s === 'todo' && doneAll(c) && busy() < +$('max').value) { c.s = 'work'; c.p = c.p || 0; }
  if (B.cards.every(c => ['done','park'].includes(c.s)) && !B.told) { B.told = 1; say('Everything on the board is done. CX keeps looking for new cards.'); toggle(false); }
}
function show() {
  const at = c => c.s === 'done' ? 4 : c.s === 'review' || c.s === 'cut' && c.was === 'review' ? 3 : c.s === 'todo' ? 1 : c.s === 'park' ? 0 : 2;
  const why = c => c.s === 'ask' ? 'Has a question. An assistant decides' : c.s === 'cut' ? 'Interrupted. CX recovers it' : c.s === 'limit' ? 'Waits for the usage limit' : c.s === 'park' ? 'CX leaves this column alone' : c.s === 'todo' ? (doneAll(c) ? (B.pause ? 'Waits for the usage limit' : 'Next free place') : 'Waits for ' + c.deps.filter(d => B.cards.find(x => x.n === d)?.s !== 'done').map(d => '#' + d).join(' and ')) : '';
  Motion.morph([$('kan'), $('log')], () => {
  $('kan').innerHTML = COLS.map((name, i) => { const list = B.cards.filter(c => at(c) === i); return `<div class="col"><h4>${name}<span>${list.length}</span></h4>${(i === 4 ? list.slice().reverse() : list).map(c => `<div data-key="${c.n}" class="card ${c.fx || ''} ${c.s === 'ask' ? 'q' : c.s === 'cut' || c.s === 'limit' ? 'x' : c.s === 'done' ? 'f' : ''}"><b>#${c.n}</b> ${esc(c.t)}${why(c) ? `<small>${why(c)}</small>` : ''}${['work','review'].includes(c.s) ? `<div class="meter"><i data-n="${c.n}" style="width:${Math.min(100, c.p)}%"></i></div>` : ''}</div>`).join('')}</div>`; }).join('');
  $('log').innerHTML = B.log.map(([t, q, id]) => `<li data-key="m${id}" class="${q ? 'quiet' : ''}">${esc(t)}</li>`).join('');
  }, {lift:true});
  $('kan').querySelectorAll('.meter i').forEach(m => { const c = B.cards.find(c => c.n === +m.dataset.n), to = Math.min(100, c.p), from = c.shown > to ? 0 : c.shown || 0; c.shown = to; if (B.on) Motion.run(m, [{width:from + '%'}, {width:to + '%'}], {duration:700, easing:'linear'}); });
  $('kan').querySelectorAll('h4 span').forEach((e, i) => { const n = +e.textContent; if (B.count[i] !== undefined && B.count[i] !== n) Motion.run(e, [{transform:'scale(1.7)'}, {transform:'none'}], {easing:Motion.SPRING}); B.count[i] = n; }); B.cards.forEach(c => { c.fx = ''; });
}
function reset() { Object.assign(B, {cards:ISSUES.map(([n, t, deps]) => ({n, t, deps, s:'todo', p:0})).concat({n:50, t:'Maybe: a mobile app', deps:[], s:'park', p:0}), log:[], pause:0, next:51, told:0}); B.cards.at(-1).s = 'park'; say('A session has started a queue for the board. An assistant decides ordinary questions.'); for (let i = 0; i < 26; i++) step(); show(); }
let timer; function toggle(on) { B.on = on; clearInterval(timer); if (on) timer = setInterval(() => { step(); show(); }, 700); $('play').textContent = on ? 'Pause' : 'Start'; }
$('play').addEventListener('click', () => { if (!B.on && B.told) reset(); toggle(!B.on); });
document.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => { const d = b.dataset.do, work = B.cards.filter(c => ['work','review'].includes(c.s));
  if (d === 'again') { reset(); return; } if (!B.on && !B.told) toggle(true);
  if (d === 'ask') { const c = work.find(c => c.s === 'work' && !c.asked) || work[0]; if (c) { c.s = 'ask'; c.wait = 5; say(`#${c.n} has a question. The next card can start meanwhile.`, 1); } }
  if (d === 'kill' && work.length) { work.forEach((c, i) => { c.was = c.s; c.s = 'cut'; c.fx = 'hit'; c.wait = 4 + i; }); say('The container is gone. CX starts it again.', 1); }
  if (d === 'limit' && !B.pause) { B.pause = 9; work.forEach(c => { c.s = 'limit'; }); say('The account is at its usage limit. CX tries again in 30 minutes. You do not need to do anything.'); }
  if (d === 'card') { const n = B.next++; B.cards.push({n, t:['Add a print view','Shorten the start time','Fix a typo on the start page'][n % 3], deps:[], s:'todo', p:0}); B.told = 0; say(`#${n} is new on the board and joins the queue.`, 1); if (!B.on) toggle(true); }
  show(); }));
reset();
let auto = true; $('play').addEventListener('click', () => { auto = B.on; });  // It runs by itself while you look at it, until somebody presses Pause.
Motion.seen(document.querySelector('#board .kan').parentElement, v => { if (v && auto && !B.on && !B.told && !Motion.still()) toggle(true); else if (!v && B.on) toggle(false); }, {every:true, share:.5});

// Servers and watching
$('srvfacts').innerHTML = SERVER_FACTS.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('');
pick($('screens'), SCREENS.map(s => s.name + '  ·  ' + s.key), 0, (i, dir) => { const s = SCREENS[i]; const put = () => { $('srvbar').className = 'bar ' + s.color; $('srvbar').textContent = s.bar; $('srv').innerHTML = lines(s.lines); }; if (dir) { Motion.slide($('srvbar').parentElement, put, dir); Motion.enter($('srv').children, {gap:130, delay:260, from:'none'}); } else put(); });
function tick() { Motion.type($('wcmd')); Motion.enter($('wlog').children, {gap:260, delay:380, from:'translateX(-14px)'}); }
pick($('kinds'), WATCHES.map(w => w.name), 0, (i, dir) => { const w = WATCHES[i]; $('wcmd').textContent = w.cmd; $('wlog').innerHTML = w.log.map(([t, a, b, hot]) => `<li class="${hot ? 'hot' : ''}"><time>${t}</time><span><b>${esc(a)}</b><code>${esc(b)}</code></span></li>`).join(''); if (dir) tick(); });
Motion.seen($('wlog'), tick);
$('cards').innerHTML = TOOLS.map((t, i) => `<article><h3>${t.h}</h3><p>${t.p}</p><div class="cmdline"><pre class="scroll" id="t${i}">${esc(t.c)}</pre><button type="button" class="copy" data-copy="t${i}">Copy</button></div></article>`).join('');

// Every feature
const areas = ['All', ...new Set(FEATURES.map(f => f[0]))]; let area = 'All';
function find() { const q = $('q').value.trim().toLowerCase().split(/\s+/), hit = FEATURES.filter(f => (area === 'All' || f[0] === area) && q.every(w => f.join(' ').toLowerCase().includes(w)));
  $('hits').textContent = hit.length === 1 ? '1 feature' : hit.length + ' features';
  $('list').innerHTML = areas.slice(1).map(a => { const list = hit.filter(f => f[0] === a); return list.length ? `<h3>${a}</h3>` + list.map(([, n, c, d, u]) => `<div class="feat"><a href="${DOCS + u}">${esc(n)}</a><code>${esc(c)}</code><span>${esc(d)}</span></div>`).join('') : ''; }).join('') || '<p>Nothing found. Try a shorter word.</p>'; }
$('q').addEventListener('input', find); pick($('groups'), areas, 0, (i, dir) => { area = areas[i]; find(); if (dir) Motion.enter([...$('list').querySelectorAll('h3,.feat')].slice(0, 16), {gap:28, duration:320}); });
Motion.seen($('cards'), () => Motion.enter($('cards').children, {gap:110, from:'translateY(34px)', duration:640}));

// The crane sets the container down, and its doors open
if (!Motion.still() && scrollY < 200 && !location.hash) {
  const box = $('try'), doors = document.createElement('div'); doors.className = 'doors'; doors.setAttribute('aria-hidden', 'true'); doors.innerHTML = '<i><b></b><b></b></i><i><b></b><b></b></i>'; box.append(doors); box.classList.add('lands');
  const ropes = document.createElement('div'); ropes.className = 'ropes'; ropes.setAttribute('aria-hidden', 'true'); box.append(ropes);
  setTimeout(() => { doors.remove(); ropes.remove(); box.classList.remove('lands'); }, 2600);
}
}
