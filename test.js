// Checks the website. "node test.js" checks everything, "node test.js SLUG" also requires this use case.
const fs = require('fs'), vm = require('vm'), path = require('path'), W = path.join(__dirname, 'website'), R = path.join(__dirname, 'reference');
const errors = [], docs = Object.fromEntries(fs.readdirSync(R).map(f => [f, fs.readFileSync(path.join(R, f), 'utf8')])), all = Object.values(docs).join('\n');
const need = (ok, text) => { if (!ok) errors.push(text); }, list = {}; vm.runInNewContext(fs.readFileSync(W + '/cases/list.js', 'utf8') + '\nthis.CASES = CASES; this.AREAS = AREAS;', list);
const anchors = f => new Set([...docs[f].matchAll(/<a id="([\w-]+)"/g)].map(m => m[1]).concat([...docs[f].matchAll(/^#+ (.+)$/gm)].map(m => m[1].toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').trim().replace(/ /g, '-'))));
const KINDS = {terminal: ['cmd', 'out', 'me', 'ai', 'dim'], discord: ['bot', 'you', 'quiet'], github: ['title', 'comment', 'check', 'state'], files: ['dir', 'file'], board: ['col']}, text = (v, max) => typeof v === 'string' && v.trim() === v && v.length > 2 && v.length <= max;
need(new Set(list.CASES).size === list.CASES.length, 'cases/list.js names a use case twice'); let found = 0;
for (const f of fs.readdirSync(W + '/cases')) need(f === 'list.js' || list.CASES.includes(f.replace(/\.js$/, '')), 'cases/' + f + ' is missing in cases/list.js');
if (process.argv[2]) need(fs.existsSync(`${W}/cases/${process.argv[2]}.js`), `cases/${process.argv[2]}.js does not exist`);
for (const slug of list.CASES) {
  const file = `${W}/cases/${slug}.js`; if (!fs.existsSync(file)) continue; found++;
  const got = [], src = fs.readFileSync(file, 'utf8'), n = (ok, t) => need(ok, slug + ': ' + t);
  try { vm.runInNewContext(src, {addCase: c => got.push(c)}); } catch (e) { n(false, String(e)); continue; }
  const c = got[0]; if (got.length !== 1) { n(false, 'needs exactly one addCase'); continue; }
  n(c.slug === slug, 'slug must be the file name'); n(text(c.title, 60), 'title up to 60 characters'); n(list.AREAS.includes(c.area), 'unknown area ' + c.area); n(Number.isInteger(c.minutes) && c.minutes > 0 && c.minutes <= 60, 'minutes from 1 to 60');
  n(text(c.situation, 200), 'situation up to 200 characters'); n(text(c.result, 240), 'result up to 240 characters'); n(Array.isArray(c.steps) && c.steps.length >= 4 && c.steps.length <= 7, '4 to 7 steps');
  for (const [i, s] of (c.steps || []).entries()) { const k = `step ${i + 1}: `; n(text(s.title, 48), k + 'title up to 48 characters'); n(text(s.text, 220), k + 'text up to 220 characters'); n(KINDS[s.screen], k + 'unknown screen'); n(Array.isArray(s.lines) && s.lines.length && s.lines.length <= 9, k + '1 to 9 lines');
    for (const l of s.lines || []) { n(KINDS[s.screen]?.includes(l[0]), k + `unknown line "${l[0]}" for ${s.screen}`); n(s.screen === 'board' ? Array.isArray(l[2]) : text(l[1], 420), k + 'a line needs its text'); if (l[0] === 'cmd') command(l[1], n); } }
  n(new Set((c.steps || []).map(s => s.screen)).size >= 2, 'use at least two different screens'); n(Array.isArray(c.commands) && c.commands.length >= 1 && c.commands.length <= 6, '1 to 6 commands'); (c.commands || []).forEach(x => command(x, n));
  n((c.tips || []).length <= 3 && (c.tips || []).every(t => text(t, 200)), 'up to 3 tips of 200 characters'); n(Array.isArray(c.links) && c.links.length >= 1, 'at least one link');
  for (const [u, name] of c.links || []) { const [f, a] = u.split('#'); n(docs[f], 'unknown page ' + f); if (docs[f] && a) n(anchors(f).has(a), 'unknown section ' + u); n(text(name, 40), 'link needs a name'); }
  n(!/https?:\/\/(?!github\.com\/|localhost)/.test(src), 'no links to other sites'); n(!/\u2014|--(?= [a-z])/.test(src.replace(/['"`][^'"`]*--[^'"`]*['"`]/g, '')), 'no long dashes in texts');
}
// Every CX command has to exist in the handbook: the command, its subcommand and its options.
function command(x, n) { for (const part of x.split(/\n|&&|\|(?!\|)/)) { const m = /^\s*(?:[A-Z_]+=\S+ )*(cx(?:-[a-z]+)?)\b(.*)$/.exec(part); if (!m) continue; const words = m[2].trim().split(/\s+/), sub = words.slice(0, 2).filter(w => /^[a-z][a-z-]+$/.test(w)); if (sub.length && ['accounts', 'sessions', 'workflows', 'discord', 'env', 'cache'].includes(sub[0])) n(all.includes(`cx ${sub.slice(0, 2).join(' ')}`) || all.includes(`cx ${sub[0]}`) && new RegExp('`' + (sub[1] || '')).test(all), `unknown command "${part.trim()}"`); for (const o of part.replace(/"[^"]*"|'[^']*'/g, '').match(/(?<=\s)--[a-z][a-z-]+/g) || []) n(all.includes(o), `unknown option ${o} in "${part.trim()}"`); } }
for (const page of ['index.html', 'usecases.html', '404.html']) { const h = fs.readFileSync(`${W}/${page}`, 'utf8'); for (const [, f] of h.matchAll(/(?:src|href)="((?!https?:|#|\/|mailto:)[^"#]+)/g)) need(fs.existsSync(path.join(W, f)), `${page} links to ${f}, which does not exist`); const ids = [...h.matchAll(/ id="([\w-]+)"/g)].map(m => m[1]); need(new Set(ids).size === ids.length, page + ' uses an id twice'); }
for (const f of ['motion.js', 'app.js', 'data.js', 'cases.js']) try { new vm.Script(fs.readFileSync(`${W}/${f}`, 'utf8')); } catch (e) { need(false, f + ': ' + e.message); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`fine: ${found} of ${list.CASES.length} use cases`);
