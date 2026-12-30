// All movement of the site. Every function also works without movement, for people who switched it off in their system.
const Motion = (() => {
  const off = matchMedia('(prefers-reduced-motion: reduce)'), OUT = 'cubic-bezier(.16,1,.3,1)', SPRING = 'linear(0,.36 8%,.78 17%,1.04 27%,1.09 34%,1.03 46%,.99 58%,1)';
  const still = () => off.matches || !Element.prototype.animate || document.hidden;
  const all = (root, sel) => root ? [...root.querySelectorAll(sel)] : [];
  const run = (el, frames, o = {}) => el && !still() ? el.animate(frames, {duration:460, easing:OUT, fill:'backwards', ...o}) : null;

  // Things with the same data-key glide from their old place to the new one. New things grow into place.
  function morph(roots, change, {lift = false} = {}) {
    if (still()) return change();
    const list = [].concat(roots), old = new Map(); list.forEach(r => all(r, '[data-key]').forEach(e => old.set(e.dataset.key, e.getBoundingClientRect())));
    change(); let fresh = 0;
    list.forEach(r => all(r, '[data-key]').forEach(e => {
      const a = old.get(e.dataset.key), b = e.getBoundingClientRect(); if (!b.width) return;
      if (!a) { if (old.size) run(e, [{opacity:0, transform:'scale(.9)'}, {opacity:1, transform:'none'}], {duration:380, delay:Math.min(fresh++, 8) * 40}); return; }
      const x = a.left - b.left, y = a.top - b.top; if (Math.abs(x) + Math.abs(y) < 2) return;
      const far = lift && Math.abs(x) > 40; e.style.zIndex = far ? 3 : '';
      run(e, far ? [{transform:`translate(${x}px,${y}px)`, boxShadow:'0 0 0 #0000'}, {transform:`translate(${x * .45}px,${y * .45 - 14}px) rotate(${x < 0 ? 2.5 : -2.5}deg) scale(1.04)`, boxShadow:'0 16px 26px #0b102055', offset:.45}, {transform:'none', boxShadow:'0 0 0 #0000'}] : [{transform:`translate(${x}px,${y}px)`}, {transform:'none'}], {duration:far ? 640 : 420, easing:far ? 'cubic-bezier(.45,.05,.2,1)' : OUT})?.finished.then(() => { e.style.zIndex = ''; }, () => {});
    }));
  }
  // One after another, for lines and messages
  const enter = (els, {gap = 90, delay = 0, from = 'translateY(12px)', duration = 420, easing = OUT} = {}) => [...els].forEach((e, i) => run(e, [{opacity:0, transform:from}, {opacity:1, transform:'none'}], {delay:delay + i * gap, duration, easing}));
  // Two screens beside each other: the old one leaves, the new one follows. dir 1 moves to the left.
  function slide(el, change, dir = 1) {
    if (still() || !el.firstElementChild) return change();
    const w = el.clientWidth, ghost = document.createElement('div'); ghost.className = 'ghost'; ghost.setAttribute('aria-hidden', 'true'); ghost.inert = true;
    ghost.append(...[...el.children].filter(c => !c.classList.contains('ghost')).map(c => { const n = c.cloneNode(true); n.removeAttribute('id'); all(n, '[id]').forEach(x => x.removeAttribute('id')); return n; }));
    all(el, ':scope > .ghost').forEach(g => g.remove()); change(); [...el.children].forEach(c => run(c, [{transform:`translateX(${dir * w}px)`}, {transform:'none'}], {duration:480}));
    el.append(ghost); const a = run(ghost, [{transform:'none'}, {transform:`translateX(${-dir * w}px)`}], {duration:480, fill:'both'}); a ? a.finished.then(() => ghost.remove(), () => ghost.remove()) : ghost.remove();
  }
  // Writes a text letter by letter. The whole text is there from the start for screen readers and for the layout.
  function type(el, {delay = 0, speed = 16} = {}) {
    if (still()) return 0;
    const text = el.textContent, time = Math.min(900, text.length * speed); el.style.setProperty('--n', text.length);
    run(el, [{clipPath:'inset(-4px 100% -4px 0)'}, {clipPath:'inset(-4px 0 -4px 0)'}], {delay, duration:time, easing:`steps(${Math.max(1, Math.min(60, text.length))})`}); return time;
  }
  // A marker that glides to the chosen button of a group
  function glide(group) {
    let ink = group.querySelector(':scope > .ink'); const at = group.querySelector('[aria-pressed=true],[aria-current]'); if (!at) { ink?.remove(); return; }
    if (!ink) { ink = document.createElement(/^[OU]L$/.test(group.tagName) ? 'li' : 'i'); ink.className = 'ink'; ink.setAttribute('aria-hidden', 'true'); group.prepend(ink); ink.style.transition = 'none'; requestAnimationFrame(() => { ink.style.transition = ''; }); }
    Object.assign(ink.style, {transform:`translate(${at.offsetLeft}px,${at.offsetTop}px)`, width:at.offsetWidth + 'px', height:at.offsetHeight + 'px'});
  }
  // Calls back when something comes into view for the first time, or each time with every:true
  function seen(el, go, {every = false, share = .35} = {}) {
    if (!el) return; if (!('IntersectionObserver' in window)) return go(true);
    const o = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { go(true); if (!every) o.disconnect(); } else if (every) go(false); }), {threshold:[Math.min(share, .99 * innerHeight / Math.max(el.offsetHeight, 1))]}); o.observe(el);
  }
  // Same page, new content: the browser blends both states and moves what has the same name.
  const blend = change => document.startViewTransition && !still() ? document.startViewTransition(change) : (change(), null);
  const count = (el, to) => { const now = +el.textContent; if (now === to) return; el.textContent = to; run(el, [{transform:'scale(1.7)'}, {transform:'none'}], {duration:420, easing:SPRING}); };
  addEventListener('resize', () => all(document, '.pick').forEach(g => g.querySelector(':scope > .ink') && glide(g))); document.fonts?.ready.then(() => all(document, '.pick').forEach(glide));

  // Headings rise word by word when they come into view
  const root = document.documentElement;
  if (!still()) {
    all(document, 'h1,section h2').forEach(h => { if (h.childElementCount) return; const words = h.textContent.split(' '); h.setAttribute('aria-label', h.textContent); h.innerHTML = ''; words.forEach((w, i) => { const o = document.createElement('span'), t = document.createElement('span'); o.className = 'w1'; o.setAttribute('aria-hidden', 'true'); t.textContent = w; t.style.setProperty('--i', i); o.append(t); h.append(o, i < words.length - 1 ? ' ' : ''); }); h.classList.add('rise'); h.setAttribute('role', 'heading'); h.setAttribute('aria-level', h.tagName[1]); seen(h, () => h.classList.add('up'), {share:.2}); });
  }
  // The bar at the top takes the colour of the section below it and marks where you are
  const top = document.querySelector('.top');
  if (top && document.querySelector('main .band')) {
    const bands = all(document, 'main .band'), links = all(top, '.links a[href^="#"]'), line = document.createElement('i'); line.className = 'line'; line.setAttribute('aria-hidden', 'true'); let tick = 0, was;
    if (links.length) links[0].parentElement.append(line);
    const look = () => { tick = 0; const y = top.getBoundingClientRect().bottom + 24, on = bands.filter(b => !b.hidden && b.getBoundingClientRect().top <= y).pop() || bands.find(b => !b.hidden);
      top.classList.toggle('stuck', scrollY > 24); root.style.setProperty('--s', (scrollY / Math.max(1, innerHeight)).toFixed(3)); if (!on || on === was) return; was = on;
      top.className = top.className.replace(/\b(sky|mint|night)\b/g, '').replace(/ +/g, ' ').trim(); ['sky', 'mint', 'night'].forEach(c => { if (on.classList.contains(c)) top.classList.add(c); });
      const a = links.find(l => l.hash === '#' + on.id); links.forEach(l => l === a ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
      line.style.opacity = a ? 1 : 0; if (a) { Object.assign(line.style, {transform:`translateX(${a.offsetLeft + 10}px)`, width:a.offsetWidth - 20 + 'px'}); const p = a.parentElement; if (p.scrollWidth > p.clientWidth) p.scrollTo({left:a.offsetLeft - p.clientWidth / 3, behavior:still() ? 'auto' : 'smooth'}); } };
    addEventListener('scroll', () => { tick ||= requestAnimationFrame(look); }, {passive:true}); addEventListener('resize', () => { was = null; look(); }); look();
  }
  root.classList.add('moves');
  return {still, run, morph, enter, slide, type, glide, seen, blend, count, SPRING, OUT};
})();
