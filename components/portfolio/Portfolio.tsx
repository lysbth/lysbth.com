// @ts-nocheck
// Generated from the design file Main.dc.html (lysbth portfolio). Edit the design, then regenerate.
'use client';

import { Component, Fragment } from 'react';
import { CaseScheldestromen } from './CaseScheldestromen';
import { CaseNoordwaard } from './CaseNoordwaard';
import { CaseLunchbunch } from './CaseLunchbunch';
import { CaseWoonmall } from './CaseWoonmall';
import { CaseExact } from './CaseExact';

const css = "\nbody{margin:0;background:#FBFBF9}\na{color:#141414}a:hover{color:#555}\n.row{transition:background .2s}\n.row:hover{background:#F0F0EC}\n.k-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;padding-left:clamp(12px,1.5vw,20px);padding-right:clamp(12px,1.5vw,20px)}\n.k-title{grid-column:1 / span 8}.k-intro{grid-column:9 / span 4;align-self:start}\n.k-meta{grid-column:9 / span 4;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr) auto;column-gap:40px;align-items:start;font-size:14px;line-height:1.3}\n.k-img{position:relative;aspect-ratio:2500 / 960}.k-img.k-full{aspect-ratio:2500 / 1746}\n@media (max-width:760px){.k-grid{grid-template-columns:repeat(4,minmax(0,1fr));column-gap:12px}.k-title,.k-intro{grid-column:1 / -1}.k-meta{grid-column:1 / -1;column-gap:12px;margin-top:16px}.k-img{height:auto;aspect-ratio:2500 / 1746}}\n@media (max-width:760px){.k-img,.k-img.k-full{aspect-ratio:2500 / 1400 !important;height:auto !important;overflow:hidden}.k-intro p{font-size:19px !important;line-height:1.25 !important}}\n.dk-card{transition:transform .7s cubic-bezier(.22,1,.36,1)}\n.dk-card,.dk-card:hover,.stack-card:hover{opacity:1 !important}\n@media (hover:hover) and (pointer:fine) and (min-width:761px){#werk:not(.dk-busy) .dk-item.dk-shut:has(> .dk-card > .k-grid:first-child:hover) ~ .dk-item > .dk-card{transform:translateY(clamp(48px, 7vh, 88px))}}\nhtml{scrollbar-gutter:stable}\n.close-fab{position:fixed;top:16px;right:16px;z-index:25;width:34px;height:34px;border:0;border-radius:0;padding:0;background:transparent;color:#141414;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;pointer-events:none}\n.close-fab.on{opacity:1;pointer-events:auto}\n.close-fab svg,.pl-ic{transition:transform .6s cubic-bezier(.22,1,.36,1)}\n.close-fab:hover svg{transform:rotate(90deg)}\n.dk-card > .k-grid:first-child:hover .pl-ic{transform:rotate(90deg)}\n@keyframes x-in{from{transform:rotate(-45deg)}to{transform:rotate(0deg)}}\n.x-ic{animation:x-in 1.1s cubic-bezier(.22,1,.36,1) backwards;transition:transform .6s cubic-bezier(.22,1,.36,1)}\n@keyframes x-out{from{transform:rotate(0deg)}to{transform:rotate(-45deg)}}\n.x-ic.x-out{animation:x-out 1.1s cubic-bezier(.22,1,.36,1) forwards}\na[aria-label=\"Case sluiten\"]:hover .x-ic{transform:rotate(90deg)}\n.er-co{grid-column:5 / span 3}.er-role{grid-column:8 / span 3}.er-yr{grid-column:11 / span 2}\n.er-full{grid-column:5 / span 8}.ft-title{grid-column:1 / span 4}\n@media (max-width:760px){.ft-title{grid-column:1 / -1}.ft-mail{white-space:normal !important;font-size:clamp(28px,8vw,48px) !important}}\n@media (max-width:760px){.er-full{grid-column:1 / -1}}\n.ft-mail{color:#141414;text-decoration:none;transition:color .25s ease}.ft-mail:hover{color:#7A9DEB}\n.ft-a{color:#141414;text-decoration:none;transition:color .25s ease}.ft-a:hover{color:#7A9DEB}\n@media (max-width:760px){.er-head .er-role,.er-head .er-yr{display:none}.er-head .er-co{font-weight:400}.er-row,.er-head{grid-template-columns:minmax(0,1fr) 96px !important}.er-co{grid-column:1 / -1;font-weight:600}.er-role{grid-column:1 / span 1}.er-yr{grid-column:2 / span 1;white-space:nowrap}.er-row{font-size:17px !important}}\n";

export class Portfolio extends Component<any, any> {

  componentDidMount() {
    this.tick = () => {
      this.raf = null;
      const vw = window.innerWidth, vh = window.innerHeight;
      let p = 0;
      if (this.hero) {
        const r = this.hero.getBoundingClientRect();
        const Z = vh * 1.6;
        p = Math.min(1, Math.max(0, -r.top / Z));
        if (this.heroText && !this.heroTextMove) this.heroText.style.transform = '';
        if (this.heroText && this.heroTextMove) { const over = Math.max(0, -r.top - Z); const k = this.heroScale || 1; this.heroText.style.transform = 'translateY(' + (-over / k).toFixed(1) + 'px)'; }
      }
      const s = this.state || {};
      let nameFs = s.nameFs || 0;
      if (vw < 640 && this.heroName && this.heroNameIn && this.fitVw !== vw) {
        const cs = parseFloat(getComputedStyle(this.heroName).fontSize) || 0, colW = this.heroName.clientWidth, tw = this.heroNameIn.getBoundingClientRect().width / (this.heroScale || 1);
        if (cs && colW && tw) { nameFs = Math.round(cs * colW / tw * 0.985 * 10) / 10; this.fitVw = vw; }
      }
      if (s.vw !== vw || s.vh !== vh || Math.abs((s.p || 0) - p) > 0.0005 || nameFs !== (s.nameFs || 0)) this.setState({ vw, vh, p, nameFs });
      this.layoutDeck();
    };
    this.onScroll = () => { if (this.deckSec) this.deckSec.classList.add('dk-busy'); if (!this.raf) this.raf = requestAnimationFrame(this.tick); };
    this.onMove = () => { if (this.deckSec) this.deckSec.classList.remove('dk-busy'); };
    window.addEventListener('mousemove', this.onMove, { passive: true });
    window.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
    window.addEventListener('resize', this.onScroll);
    this.tick();
    document.documentElement.classList.add('dc-ready');
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { this.fitVw = 0; this.onScroll(); });
  }
  componentWillUnmount() {
    window.removeEventListener('scroll', this.onScroll, { capture: true });
    window.removeEventListener('resize', this.onScroll);
    window.removeEventListener('mousemove', this.onMove);
    if (this.raf) cancelAnimationFrame(this.raf);
  }
  layoutDeck() {
    const sec = this.deckSec, dk = this.dk;
    if (!sec || !dk) return;
    const raw = -sec.getBoundingClientRect().top;
    const t = Math.min(Math.max(raw, 0), dk.end);
    const vhNow = window.innerHeight || 900;
    const pre = Math.min(1, Math.max(0, -raw / vhNow));
    const trail = 0;
    const ys = [];
    let acc = dk.c0;
    (this.deckCards || []).forEach((el, i) => {
      if (!el) return;
      const r = dk.r[i];
      let y;
      if (dk.flat) {
        // mobiel: kaarten liggen onder elkaar en plakken bovenin vast, met telkens een strook van de vorige zichtbaar
        y = Math.max(dk.top + i * dk.s, acc - t);
        const card = el.firstElementChild;
        acc += card ? card.offsetHeight : vhNow;
        el.style.visibility = '';
      } else {
        const anchor = dk.top + i * dk.s - dk.v * t;
        if (i === 0) y = Math.max(anchor, dk.c0 - t);
        else {
          const wait = dk.w[i];
          y = t < r ? wait : Math.max(anchor, wait - (t - r));
        }
        el.style.visibility = '';
      }
      if (this.hiddenCard === i) el.style.visibility = 'hidden';
      y += i * trail;
      if (this.slideIdx !== null && this.slideIdx !== undefined && i > this.slideIdx) y += (this.slideK || 0) * (this.slideDist || vhNow);
      el.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
      ys[i] = y;
    });
    if (dk.flat && (this.deckCards || []).length === dk.n) {
      let sum = dk.c0;
      for (let i = 0; i < dk.n - 1; i++) { const c = this.deckCards[i] && this.deckCards[i].firstElementChild; sum += c ? c.offsetHeight : vhNow; }
      const end = Math.max(0, Math.round(sum - dk.top - (dk.n - 1) * dk.s));
      if (Math.abs(end - dk.end) > 1) { dk.end = end; this.flatEnd = end; sec.style.height = (vhNow + end) + 'px'; }
    }
    (this.deckCards || []).forEach((el, i) => { if (el) el.classList.toggle('dk-shut', !dk.flat && ys[i + 1] !== undefined && ys[i + 1] - ys[i] <= dk.s + 2); });
    if (this.deckHead) {
      let hy = dk.head;
      if (!dk.flat && ys[0] !== undefined) {
        const hs = Math.min(104, Math.max(48, (window.innerWidth || 1440) * 0.07));
        hy = Math.max(dk.head - Math.max(0, -raw), ys[0] - hs * 0.9 - hs * ((window.innerWidth || 1440) < 640 ? 0.6 : 0.3));
      }
      this.deckHead.style.transform = 'translateY(' + hy.toFixed(1) + 'px)';
    }
  }
  componentDidUpdate() { this.measure(); this.layoutDeck(); }
  measure() {
    if (this.deckIntro) { const ih = this.deckIntro.offsetHeight; if (ih && Math.abs(((this.state && this.state.introH) || 0) - ih) > 1) { this.setState({ introH: ih }); return; } }
    const els = (this.introEls || []).filter(Boolean);
    if (!els.length) return;
    const m = Math.ceil(Math.max(...els.map((e) => e.offsetHeight)));
    if (Math.abs(((this.state && this.state.rowH) || 0) - m) > 1) { this.setState({ rowH: m }); return; }
    const cs = (this.cardEls || []).filter(Boolean).slice(0, -1);
    if (cs.length) {
      const h = Math.round(Math.max(...cs.map((e) => e.offsetHeight)));
      if (Math.abs(((this.state && this.state.cardH) || 0) - h) > 1) this.setState({ cardH: h });
    }
    if (!this.fontsHooked && document.fonts && document.fonts.ready) { this.fontsHooked = true; document.fonts.ready.then(() => this.measure()); }
  }
  slideBelow(i, on, dist) {
    if (on) { this.slideIdx = i; this.slideDist = dist || (window.innerHeight || 900); }
    const from = this.slideK || 0, to = on ? 1 : 0, t0 = performance.now(), dur = 1300;
    const ease = (x) => 1 - Math.pow(1 - x, 5);
    if (this.slideRaf) cancelAnimationFrame(this.slideRaf);
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      this.slideK = from + (to - from) * ease(k);
      if (this.winDrive) this.applyWin(this.slideK);
      this.layoutDeck();
      if (k < 1) this.slideRaf = requestAnimationFrame(step);
      else { this.slideRaf = null; if (!on) this.slideIdx = null; }
    };
    this.slideRaf = requestAnimationFrame(step);
  }
  lockPage(on) {
    const h = document.documentElement;
    h.style.overflow = on ? 'hidden' : '';
  }
  cardGeo(i, extraTop) {
    const el = this.deckCards && this.deckCards[i];
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const next = this.deckCards[i + 1];
    const pushed = (this.slideIdx !== null && this.slideIdx !== undefined && i + 1 > this.slideIdx) ? (this.slideK || 0) * (this.slideDist || window.innerHeight || 900) : 0;
    const vis = next ? Math.max(0, Math.min(r.height, next.getBoundingClientRect().top - pushed - r.top)) : Math.min(r.height, (window.innerHeight || 900) - r.top);
    return { i, from: r.top + (extraTop || 0), vis, left: r.left, width: r.width };
  }
  openCase(i) {
    clearTimeout(this.closeT);
    this.lockPage(true);
    const g = this.dk ? this.cardGeo(i, 0) : null;
    if (g) {
      this.openAnim = g;
      this.setState({ open: i, anim: 'start' });
      requestAnimationFrame(() => { this.hiddenCard = i; const it = this.deckCards[i]; if (it) it.style.visibility = 'hidden'; requestAnimationFrame(() => {
        const vh = window.innerHeight || 900, pad = (window.innerWidth || 1440) < 640 ? 0 : 40;
        const win = this.overlayEl && this.overlayEl.firstElementChild;
        const H = win ? win.offsetHeight : vh;
        g.H = H; g.pad = pad; g.edgeTo = vh + 24; this.winEl = win;
        this.winDrive = !!win;
        this.applyWin(0);
        this.setState({ anim: 'js' });
        this.slideBelow(i, true, g.edgeTo - g.from - g.vis);
        clearTimeout(this.fabT); this.fabT = setTimeout(() => this.placeFab(), 1320);
      }); });
    } else {
      this.openAnim = null;
      this.setState({ open: i, anim: null });
    }
  }
  closeCase() {
    if (this.closing) return;
    clearTimeout(this.fabT);
    const unFab = () => { if (this.closeFab) this.closeFab.classList.remove('on'); if (this.fabSrc) { const ic = this.fabSrc.querySelector('.x-ic'); if (ic) ic.classList.add('x-out'); this.fabSrc.style.visibility = ''; this.fabSrc = null; } };
    const done = () => { this.closing = false; this.winDrive = false; this.winLive = null; const hc = this.hiddenCard; this.hiddenCard = null; const it = this.deckCards && this.deckCards[hc]; if (it) it.style.visibility = ''; this.openAnim = null; this.lockPage(false); this.setState({ open: null, anim: null }); };
    if (!this.openAnim) { done(); return; }
    this.closing = true;
    const fold = () => {
      const g = this.cardGeo(this.openAnim.i, 0), prev = this.openAnim;
      if (g) { g.H = prev.H; g.pad = prev.pad; g.edgeTo = (window.innerHeight || 900) + 24; this.openAnim = g; }
      const win = this.overlayEl && this.overlayEl.firstElementChild;
      if (win) { this.winEl = win; this.openAnim.H = win.offsetHeight; }
      this.winDrive = !!win && this.openAnim.pad !== undefined;
      if (this.winDrive) { const o = this.openAnim, vh = window.innerHeight || 900; o.edgeTo = vh + 24; this.slideDist = o.edgeTo - o.from - o.vis; this.applyWin(1); this.setState({ anim: 'js' }); } else this.setState({ anim: 'close' });
      this.slideBelow(this.openAnim.i, false);
      clearTimeout(this.closeT);
      this.closeT = setTimeout(done, 1320);
    };
    const ov = this.overlayEl, from = ov ? ov.scrollTop : 0;
    if (from < 4) { unFab(); fold(); return; }
    // diep in de case: eerst rustig terug naar boven scrollen, dan terugvouwen naar de stapel
    const dur = Math.min(1000, 450 + from * 0.12), t0 = performance.now();
    const ez = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const up = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      ov.scrollTop = from * (1 - ez(k));
      if (k < 1) requestAnimationFrame(up); else { ov.scrollTop = 0; unFab(); fold(); }
    };
    requestAnimationFrame(up);
  }
  placeFab() {
    const f = this.closeFab, win = this.winEl || (this.overlayEl && this.overlayEl.firstElementChild);
    if (!f || !win || this.closing) return;
    const x = win.querySelector('[aria-label="Case sluiten"]');
    if (!x) return;
    const r = x.getBoundingClientRect();
    const vw = document.documentElement.clientWidth || window.innerWidth;
    let ink = '#141414', e = x;
    while (e && e !== win.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c)) { ink = c; break; } e = e.parentElement; }
    // duotone-difference: op de casekleur wordt het kruisje zwart, op zwart krijgt het de casekleur
    Object.assign(f.style, { top: r.top + 'px', left: 'auto', right: (vw - r.right) + 'px', width: r.width + 'px', height: r.height + 'px', background: 'transparent', color: ink, mixBlendMode: 'difference' });
    f.classList.add('on');
    x.style.visibility = 'hidden'; this.fabSrc = x;
  }
  applyWin(k) {
    const a = this.openAnim, win = this.winEl;
    if (!a || a.H === undefined) return;
    const shift = Math.round((a.from - a.pad) * (1 - k) * 10) / 10;
    const edge = a.from + a.vis + k * ((a.edgeTo || a.from + a.vis) - a.from - a.vis);
    const vis = Math.min(a.H, edge - (a.pad + shift));
    const clip = k >= 1 ? 'inset(0 0 0 0)' : 'inset(0 0 calc(100% - ' + vis.toFixed(1) + 'px) 0)';
    this.winLive = { winShift: shift, winClip: clip };
    if (win) { win.style.transition = 'none'; win.style.transform = 'translateY(' + shift + 'px)'; win.style.clipPath = clip; }
  }
  winVals(pad) {
    const a = this.openAnim, st = (this.state && this.state.anim) || null;
    if (a && st === 'js' && this.winLive) return { ...(pad ? { winML: Math.round(a.left - 104) + 'px', winW: Math.round(a.width) + 'px' } : { winML: 'auto', winW: 'auto' }), ...this.winLive, winTrans: 'none' };
    const ease = 'cubic-bezier(.22,1,.36,1)';
    const geo = a && pad ? { winML: Math.round(a.left - 104) + 'px', winW: Math.round(a.width) + 'px' } : { winML: 'auto', winW: 'auto' };
    if (!a || !st) return { ...geo, winShift: 0, winClip: 'none', winTrans: 'none' };
    const folded = { winShift: Math.round(a.from - pad), winClip: 'inset(0 0 calc(100% - ' + Math.round(a.vis) + 'px) 0)' };
    if (st === 'start') return { ...geo, ...folded, winTrans: 'none' };
    if (st === 'close') return { ...geo, ...folded, winTrans: 'transform 1.3s ' + ease + ', clip-path 1.3s ' + ease };
    return { ...geo, winShift: 0, winClip: 'inset(0 0 0 0)', winTrans: 'transform 1.3s ' + ease + ', clip-path 1.3s ' + ease };
  }
  renderVals() {
    const s = this.state || {};
    const vw = s.vw || 1440;
    const vh = s.vh || 900;
    const p = s.p || 0;
    const mobile = vw < 640;
    const t = Math.min(1, p / 0.8);
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const inset0 = mobile ? 40 : Math.round(Math.max(76, Math.min(vw * 0.085, 128)));
    const L = mobile ? 14 : 22, g = mobile ? 6 : 8, b = mobile ? 6 : 9, Lb = mobile ? 7 : 11;
    const ratio = vw >= vh ? 297 / 210 : 210 / 297;
    const insetV = mobile ? inset0 : Math.max(56, Math.round(inset0 / 2));
    const availW = vw - 2 * inset0, availH = vh - 2 * insetV;
    const kf = Math.min((availW - 2 * b) / vw, (availH - 2 * b) / vh);
    const fw = kf * vw + 2 * b, fh = kf * vh + 2 * b;
    const insetX = (vw - fw) / 2, insetY = (vh - fh) / 2;
    const Sf = Math.max(vw / (fw - 2 * b), vh / (fh - 2 * b));
    const gPad = Math.min(20, Math.max(12, vw * 0.015));
    const gAvail = vw - (mobile ? 0 : 64 + 80);
    const gridL = (mobile ? 0 : 64) + gPad;
    const gridW = ((typeof document !== 'undefined' && s.vw && document.documentElement.clientWidth) || vw) - (mobile ? 0 : 64) - 2 * gPad;
    const sc = 1 + (Sf - 1) * e;
    const cx = vw / 2, cy = vh / 2;
    const navL = Math.max(0, cx + (insetX + b - cx) * sc), navR = Math.min(vw, cx + (vw - insetX - b - cx) * sc);
    const navT = Math.max(0, cy + (insetY + b - cy) * sc), navB = Math.min(vh, cy + (vh - insetY - b - cy) * sc);
    const pad = (n) => String(n).padStart(2, '0');
    const d = new Date();
    const stamp = !s.vw ? '' : pad(d.getDate()) + '-' + pad(d.getMonth() + 1) + '-' + String(d.getFullYear()).slice(2) + '  ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    const file = 'lysbth_portfolio_2027.pdf';
    const greys = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10].map((k) => ({ c: 'rgb(' + Math.round(255 - k * 2.3) + ',' + Math.round(255 - k * 2.3) + ',' + Math.round(255 - k * 2.25) + ')' }));
    const inks = ['#7A9DEB', '#C5DE3C', '#DBD5D5', '#AE9CF0', '#F3C9D3', '#141414'].map((c) => ({ c }));
    const todo = (x) => [
      { label: 'Vraag', text: '[case-tekst volgt: wat vroeg ' + x + '?]' },
      { label: 'Uitdaging', text: '[case-tekst volgt]' },
      { label: 'Oplossing', text: '[case-tekst volgt]' }
    ];
    const data = [
      { name: 'Dijkversterking Scheldestromen', client: 'Waterschap Scheldestromen', tag: 'Website & beeldtaal', year: '2025', services: 'Website, brochure, interactieve PDF, banners', bg: '#7A9DEB', fg: '#141414',
        intro: 'Hoe vertel je bewoners over een dijkversterking van 114 kilometer? Met één heldere plek waar alles samenkomt.',
        parts: [
          { label: 'Vraag', text: 'Het waterschap zocht een website als centraal informatiepunt voor bewoners, waar alle andere communicatie naar verwijst. Later volgden een brochure en een digitale PDF.' },
          { label: 'Uitdaging', text: 'De dijkversterking heeft een eigen letter, maar moet passen binnen de huisstijl van het waterschap. Daarbinnen: een helder platform voor bewoners, en ook ruimte voor werving.' },
          { label: 'Oplossing', text: 'Een interactieve kaart als ingang, geïllustreerd met herkenbare Zeeuwse elementen, met per project een tijdlijn in vier fases. Brochure, banners voor de bewonersavond en de interactieve PDF sluiten daarop aan.' }
        ] },
      { name: 'Noordwaard Elektrotechniek', client: 'Noordwaard Elektrotechniek', tag: 'Huisstijl', year: '[jaar]', services: 'Branding, logo, brandbook, bedrijfskleding, busbelettering, social', bg: '#DBD5D5', fg: '#141414',
        intro: '[intro volgt]', parts: todo('Noordwaard') },
      { name: 'Lunchbunch', client: 'Lunchbunch', tag: 'Merk & verpakking', year: '[jaar]', services: 'Verpakkingen, autobelettering, toepassingen', bg: '#C5DE3C', fg: '#141414',
        intro: '[intro volgt]', parts: todo('Lunchbunch') },
      { name: 'Woonmall 30 jaar', client: 'Alexandrium Woonmall', tag: 'Campagne', year: '[jaar]', services: 'IJsbaan 12×7 m, wand van 20 m, social, flyer, posters', bg: '#F3C9D3', fg: '#141414',
        intro: '[intro volgt]', parts: todo('de woonmall') },
      { name: 'Exact Live', client: 'Exact', tag: 'Event design', year: '2025', services: 'Bewegwijzering, plattegrond, informatietorens, wanden', bg: '#AE9CF0', fg: '#141414',
        intro: '[intro volgt]', parts: todo('Exact') }
    ];
    const op = s.open !== undefined ? s.open : this.props.openCase;
    const open = (op === 0 || op) ? op : null;
    const heads = {"Exact Live": ["Exact Live", "", "Exact Live is het jaarlijkse event van Exact voor ondernemers, accountants en softwarepartners. Voor de editie van 2025 heb ik de aankleding van het hele event uitgewerkt, in Rotterdam Ahoy en in de Brabanthal in Leuven."], "Dijkversterking Scheldestromen": ["Dijkversterking", "Scheldestromen", "Tot 2050 versterkt Waterschap Scheldestromen 114 kilometer Zeeuwse kust. De grootste opgave sinds de Deltawerken. Ik heb de plek ontworpen waar bewoners alles over hun dijk vinden, en de beeldtaal die daarna overal terugkomt."], "Noordwaard Elektrotechniek": ["Noordwaard", "Elektrotechniek", "Een maritiem elektrotechnisch servicebedrijf kreeg een complete huisstijl, van logo tot busbelettering."], "Lunchbunch": ["Lunchbunch", "", "Een cateraar die werkt met mensen met een afstand tot de arbeidsmarkt. Brood op de plank voor iedereen: een kleurrijk merk met foodillustraties, uitgewerkt tot op de verpakking."], "Woonmall 30 jaar": ["Woonmall", "30 jaar", "Woonmall Alexandrium in Rotterdam vierde zijn 30-jarig bestaan met een maand lang evenementen. Het hoogtepunt was de ijsbaan die 4 weken in de woonmall lag!"]};
    const imgs = ['/work/1ec8fd4aa5e2161b990c5308282487d3.jpg', '/work/65170d987eaf3d3aea91616c77141805.jpg', '/work/f1895385693a3a38d3e30c38451b7850.jpg', '/work/2d184d6a1d9713af15891ce2c7603773.jpg', '/work/b22a88561274923b0b871cd328cdbe04.jpg'];
    const imgBgs = ['#6F92E0', '#CEC7C7', '#B5CD33', '#E6B9C4', '#A694EC'];
    const pageKeys = ['schelde', 'noordwaard', 'lunchbunch', 'woonmall', 'exact'];
    data.forEach((c, i) => { c._img = imgs[i]; c._imgBg = imgBgs[i]; c.key = pageKeys[i]; });
    // volgorde van de cases
    const orderKeys = ['schelde', 'lunchbunch', 'noordwaard', 'exact', 'woonmall'];
    data.sort((a, b) => orderKeys.indexOf(a.key) - orderKeys.indexOf(b.key));
    const titleSize = Math.min(112, Math.max(48, vw * 0.074));
    const padY = Math.min(20, Math.max(14, vw * 0.016));
    const headTop = mobile ? 56 : 72;
    const cardTop = Math.round(headTop + Math.min(104, Math.max(48, vw * 0.07)) * 0.9 + (mobile ? 20 : 36));
    const step = Math.round(padY + titleSize * 0.75);
    const variant = this.props.werkVariant ?? 'bladeren';
    const showDeck = variant === 'bladeren';
    const dk = { n: data.length, s: step, top: mobile ? 52 : Math.round(vh * 0.08), v: 0.1, flat: false, head: mobile ? 72 : Math.round((0.167 * fw - b) * Sf + 28) };
    dk.c0 = Math.round(dk.head + Math.min(104, Math.max(48, vw * 0.07)) * 0.9 + 40);
    dk.bottom = Math.max(dk.c0 + step, vh - (dk.n - 1) * step);
    dk.c0 = dk.bottom - step;
    let D = 0;
    const solve = () => {
      D = mobile ? (dk.bottom - dk.top) : (dk.bottom - dk.top - step) / (1 - dk.v);
      dk.r = [0, (dk.c0 - dk.top) / (1 - dk.v)];
      for (let i = 2; i < dk.n; i++) dk.r.push(dk.r[i - 1] + D);
      dk.end = dk.r[dk.n - 1] + D;
    };
    if (true) {
      // bovenin: stroken van een grotere hoogte die langzaam omhoog driften; onderin: de dichte stapel staat stil
      dk.s = step;
      dk.top = mobile ? Math.max(120, Math.round(vh * 0.16)) : Math.round(vh * 0.15);
      const keep = mobile ? 64 : 12;
      dk.w = data.map((_, i) => i === 0 ? dk.c0 : dk.bottom + (i - 1) * step);
      const sim = (v) => { const r = [0]; for (let i = 0; i < dk.n; i++) r.push(r[i] + Math.max(1, dk.w[i] - (dk.top + i * dk.s - v * r[i])) / (1 - v)); return r; };
      let lo = mobile ? 0.02 : 0.1, hi = 0.35;
      for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2, rr = sim(m); if (dk.top - m * rr[2] > keep) lo = m; else hi = m; }
      dk.v = lo;
      const rr = sim(lo);
      dk.r = rr.slice(0, dk.n);
      dk.end = rr[dk.n];
    } else { solve(); if (this.flatEnd) dk.end = this.flatEnd; }
    this.dk = showDeck ? dk : null;
    const cases = data.map((c, i) => ({ ...c, deckRef: (el) => { this.deckCards = this.deckCards || []; this.deckCards[i] = el; }, minH: Math.round(vh - dk.top), deck0: Math.round(i === 0 ? dk.c0 : dk.bottom + (i - 1) * step), nr: pad(i + 1), img: c._img, hasImg: !!c._img, noImg: !c._img, imgBg: c._imgBg, cardRef: (el) => { this.cardEls = this.cardEls || []; this.cardEls[i] = el; }, extra: Math.max(0, Math.round((data.length - 1 - i) * ((((this.state && this.state.cardH) || 0)) - step))), introRef: (el) => { this.introEls = this.introEls || []; this.introEls[i] = el; }, fullCls: i === data.length - 1 ? 'k-full' : '', padB: i === data.length - 1 ? 'clamp(12px, 1.5vw, 20px)' : 'clamp(20px, 2vw, 28px)', t1: heads[c.name][0], t2: heads[c.name][1], intro: heads[c.name][2], stickTop: cardTop + i * step, open: (ev) => { if (ev && ev.preventDefault) ev.preventDefault(); this.openCase(i); } }));
    const cur = open !== null ? cases[open] : cases[0];
    const openKey = open !== null && cases[open] ? cases[open].key : null;
    return {
      heroRef: (el) => { this.hero = el; },
      vh,
      heroH: Math.round(showDeck ? vh * 1.1 + Math.round(vh + dk.end) : vh * 2.6),
      heroHold: showDeck ? Math.round(vh + dk.end) : 0,
      _htm: (this.heroTextMove = false, 0),
      deckInk: mobile ? '#141414' : '#FFFFFF',
      heroTextRef: (el) => { this.heroText = el; },
      heroNameRef: (el) => { this.heroName = el; },
      heroNameInRef: (el) => { this.heroNameIn = el; },
      insetX: insetX.toFixed(1), insetY: insetY.toFixed(1),
      scale: sc.toFixed(4),
      _hs: (this.heroScale = sc, 0),
      ...(open !== null ? { navL: 0, navT: 0, navK: 1, navWu: vw, navHu: vh } : { navL: navL.toFixed(1), navT: navT.toFixed(1), navK: (sc / Sf).toFixed(4), navWu: ((navR - navL) * Sf / sc).toFixed(1), navHu: ((navB - navT) * Sf / sc).toFixed(1) }),
      markColor: this.props.markColor ?? '#141414',
      heroPad: mobile ? '21cqw 6cqw 8cqw 6cqw' : '3.2cqw 0 3.2cqw 0',
      heroGridL: mobile ? '0px' : (gridL / Sf + b).toFixed(1) + 'px',
      heroGridW: mobile ? '100%' : (gridW / Sf).toFixed(1) + 'px',
      heroGap: mobile ? '2.6cqw' : (40 / Sf).toFixed(2) + 'px',
      headML: Math.round(gridL - (mobile ? 0 : 64)),
      gridW: Math.round(gridW),
      heroAlign: mobile ? 'space-between' : 'start',
      heroNameCols: mobile ? '1 / -1' : '1 / span 8',
      heroIntroCols: mobile ? '1 / span 11' : '9 / span 4',
      heroNameSize: mobile ? (s.nameFs ? s.nameFs + 'px' : '24cqw') : '15cqw',
      heroIntroSize: mobile ? '7.8cqw' : '2.85cqw',
      heroShade: mobile ? 'linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0) 35%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.35))' : 'linear-gradient(105deg, rgba(0,0,0,0.32), rgba(0,0,0,0) 45%), linear-gradient(255deg, rgba(0,0,0,0.3), rgba(0,0,0,0) 40%)',
      heroColor: this.props.heroColor ?? '#12668E',
      heroInk: (() => { const h = String(this.props.heroColor ?? '#12668E').replace('#', ''); const n = parseInt(h.length === 3 ? h.split('').map((x) => x + x).join('') : h, 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#141414' : '#FFFFFF'; })(),
      heroDir: vw >= vh ? 'row' : 'column',
      heroTagPad: mobile ? '0px' : 'max(0px, 4.5cqw)',
      heroColDir: mobile ? 'column-reverse' : 'column',
      heroTagPadR: mobile ? '40px' : '0px',
      desktop: !mobile,
      b, L, Lb,
      cropOff: g + L,
      bleedOff: g + Lb,
      regOff: g + L / 2 + 9,
      barOff: g + L / 2 + 6,
      barRight: mobile ? 28 : 48,
      sw: mobile ? 9 : 14,
      infoOff: g + L / 2 + 5,
      infoLeft: mobile ? 20 : 48,
      infoSize: mobile ? 8 : 10,
      greys, inks,
      pageInfo: mobile ? file : file + '    pag. 1    ' + stamp,
      formatLabel: Math.round(vw * 25.4 / 96) + ' × ' + Math.round(vh * 25.4 / 96) + ' mm  ·  afloop 3 mm',
      cases,
      caseCount: pad(cases.length),
      stackTail: 0,
      headTop,
      mobile,
      showDeck, showStack: !showDeck,
      deckH: Math.round(vh + dk.end),
      hoverPush: (() => { const tH = padY + titleSize * 0.9 * 2 + Math.min(40, Math.max(24, vw * 0.03)); const iW = (gridW - 11 * 40) / 12 * 8 + 7 * 40; return Math.max(120, Math.round(tH + iW * 960 / 2500 * 0.5 - step)); })(),
      deckCardMin: Math.round(vh - dk.top),
      deckHead0: dk.head,
      deckSecRef: (el) => { this.deckSec = el; },
      deckHeadRef: (el) => { this.deckHead = el; },
      deckIntroRef: (el) => { this.deckIntro = el; },
      rowH: mobile ? 0 : ((this.state && this.state.rowH) || 0),
      stackL: mobile ? 0 : 40,
      stackR: mobile ? 0 : 40,
      colGap: mobile ? 12 : 40,
      cardPadX: mobile ? 14 : 20,
      cardPadY: padY,
      cardPadB: mobile ? 20 : 28,
      titleCols: mobile ? '1 / -1' : '1 / span 8',
      metaCols: mobile ? '1 / -1' : '9 / span 4',
      metaOrder: mobile ? -1 : 0,
      titleSize,
      introSize: mobile ? 20 : Math.round(Math.min(28, Math.max(20, vw * 0.019))),
      jobCount: '03',
      jobs: [
        { co: 'NOSUCH', role: 'Grafisch ontwerper', yr: '2026' },
        { co: 'Goddard Agency', role: 'Grafisch ontwerper', yr: '2023–2025' },
        { co: 'Freelance', role: 'Grafisch ontwerper / fotograaf', yr: '2022–2026' }
      ],
      isOpen: open !== null,
      hasPageA: openKey === 'schelde' && this.props.caseVariant !== 'B',
      hasPageB: openKey === 'schelde' && this.props.caseVariant === 'B',
      hasPage1: openKey === 'noordwaard',
      hasPage2: openKey === 'lunchbunch',
      hasPage3: openKey === 'woonmall',
      hasPage4: openKey === 'exact',
      ordA: open !== null ? (4 - open) % 4 : 0, ordB: open !== null ? (4 - open) % 4 : 0, ord1: open !== null ? (5 - open) % 4 : 0, ord2: open !== null ? (6 - open) % 4 : 0, ord3: open !== null ? (7 - open) % 4 : 0,
      winGap: 0,
      noPage: open !== null && open > 3,
      showSideNav: !mobile,
      showBottomNav: mobile && open === null,
      vw,
      navPad: mobile ? 0 : 64,
      cur,
      sheetPad: mobile ? 0 : 40,
      sheetPadL: mobile ? 0 : 104,
      navClick: (ev) => {
        const a = ev && (ev.currentTarget && ev.currentTarget.getAttribute ? ev.currentTarget : (ev.target && ev.target.closest ? ev.target.closest('a') : null));
        const h = a ? a.getAttribute('href') : '';
        if (!h || h[0] !== '#') return;
        if (ev.preventDefault) ev.preventDefault();
        const wasOpen = this.state && (this.state.open === 0 || this.state.open);
        if (wasOpen) this.closeCase();
        const go = () => {
          const doc = (this.hero && this.hero.ownerDocument) || document;
          const t = doc.getElementById(h.slice(1));
          if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        if (wasOpen) setTimeout(go, 450); else go();
      },
      close: () => this.closeCase(),
      overlayClick: (ev) => { if (ev && ev.target === ev.currentTarget) this.closeCase(); },
      overlayRef: (el) => { this.overlayEl = el; if (el && !el._fabHooked) { el._fabHooked = true;  } },
      closeFabRef: (el) => { this.closeFab = el; if (el) el.classList.remove('on'); },
      ...this.winVals(mobile ? 0 : 40)
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{css}</style>
      <div style={{ fontFamily: "'Inter Tight', 'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#FBFBF9", color: "#141414" }}>
        <section ref={v.heroRef} style={{ position: "relative", height: `${v.heroH}px` }}>
          <div style={{ position: "sticky", top: "0", height: `${v.vh}px`, overflow: "hidden", background: "#FBFBF9" }}>
            <div style={{ position: "absolute", top: `${v.insetY}px`, left: `${v.insetX}px`, right: `${v.insetX}px`, bottom: `${v.insetY}px`, transform: `scale(${v.scale})`, transformOrigin: "50% 50%", willChange: "transform" }}>
              <img src={"/work/c0ad90dadb8d872d9653e94fd9e49638.jpg"} alt={"Een aangespoelde kwal op groen zeewier, van bovenaf gefotografeerd"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 47%", display: "block" }} />
              <div style={{ position: "absolute", top: "0", left: "0", right: "0", bottom: "0", containerType: "size", pointerEvents: "none", color: "#FFFFFF", textShadow: "0 1px 18px rgba(0,0,0,0.22)", willChange: "transform", fontFamily: "'Inter Tight', 'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
                <div style={{ position: "absolute", top: "0", left: v.heroGridL, width: v.heroGridW, bottom: "0", boxSizing: "border-box", padding: v.heroPad, display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", columnGap: v.heroGap, rowGap: "2.6cqw", alignContent: v.heroAlign }}>
                  <h1 ref={v.heroNameRef} style={{ gridColumn: v.heroNameCols, margin: "0", fontSize: v.heroNameSize, fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9", whiteSpace: "nowrap" }}>
                    <span ref={v.heroNameInRef} style={{ display: "inline-block" }}>
                      {"lysbth"}
                    </span>
                  </h1>
                  <p ref={v.heroTextRef} style={{ gridColumn: v.heroIntroCols, margin: "0", willChange: "transform", fontSize: v.heroIntroSize, lineHeight: "1.2", letterSpacing: "-0.01em" }}>
                    {"Ik ben Lysbeth, "}
                    <span style={{ whiteSpace: "nowrap" }}>
                      {"grafisch ontwerper"}
                    </span>
                    {" in Rotterdam. Ik werk aan huisstijlen, websites en alles wat daarbij hoort, online en in print. Hieronder vind je vijf projecten waar ik trots op ben."}
                  </p>
                </div>
              </div>
              <div aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", right: "0", bottom: "0", pointerEvents: "none" }}>
                <div style={{ position: "absolute", top: `${v.b}px`, left: `-${v.cropOff}px`, width: `${v.L}px`, height: "1px", background: v.markColor }} />
                <div style={{ position: "absolute", left: `${v.b}px`, top: `-${v.cropOff}px`, width: "1px", height: `${v.L}px`, background: v.markColor }} />
                <div style={{ position: "absolute", top: `${v.b}px`, right: `-${v.cropOff}px`, width: `${v.L}px`, height: "1px", background: v.markColor }} />
                <div style={{ position: "absolute", right: `${v.b}px`, top: `-${v.cropOff}px`, width: "1px", height: `${v.L}px`, background: v.markColor }} />
                <div style={{ position: "absolute", bottom: `${v.b}px`, left: `-${v.cropOff}px`, width: `${v.L}px`, height: "1px", background: v.markColor }} />
                <div style={{ position: "absolute", left: `${v.b}px`, bottom: `-${v.cropOff}px`, width: "1px", height: `${v.L}px`, background: v.markColor }} />
                <div style={{ position: "absolute", bottom: `${v.b}px`, right: `-${v.cropOff}px`, width: `${v.L}px`, height: "1px", background: v.markColor }} />
                <div style={{ position: "absolute", right: `${v.b}px`, bottom: `-${v.cropOff}px`, width: "1px", height: `${v.L}px`, background: v.markColor }} />
                <div style={{ position: "absolute", top: "0", left: `-${v.bleedOff}px`, width: `${v.Lb}px`, height: "1px", background: v.markColor, opacity: "0.45" }} />
                <div style={{ position: "absolute", left: "0", top: `-${v.bleedOff}px`, width: "1px", height: `${v.Lb}px`, background: v.markColor, opacity: "0.45" }} />
                <div style={{ position: "absolute", top: "0", right: `-${v.bleedOff}px`, width: `${v.Lb}px`, height: "1px", background: v.markColor, opacity: "0.45" }} />
                <div style={{ position: "absolute", right: "0", top: `-${v.bleedOff}px`, width: "1px", height: `${v.Lb}px`, background: v.markColor, opacity: "0.45" }} />
                <div style={{ position: "absolute", bottom: "0", left: `-${v.bleedOff}px`, width: `${v.Lb}px`, height: "1px", background: v.markColor, opacity: "0.45" }} />
                <div style={{ position: "absolute", left: "0", bottom: `-${v.bleedOff}px`, width: "1px", height: `${v.Lb}px`, background: v.markColor, opacity: "0.45" }} />
                <div style={{ position: "absolute", bottom: "0", right: `-${v.bleedOff}px`, width: `${v.Lb}px`, height: "1px", background: v.markColor, opacity: "0.45" }} />
                <div style={{ position: "absolute", right: "0", bottom: `-${v.bleedOff}px`, width: "1px", height: `${v.Lb}px`, background: v.markColor, opacity: "0.45" }} />
                <svg width={"18"} height={"18"} viewBox={"0 0 18 18"} style={{ position: "absolute", top: `-${v.regOff}px`, left: "50%", marginLeft: "-9px", color: v.markColor }}>
                  <circle cx={"9"} cy={"9"} r={"5.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1"} />
                  <circle cx={"9"} cy={"9"} r={"2.2"} fill={"currentColor"} />
                  <path d={"M9 0V18M0 9H18"} stroke={"currentColor"} strokeWidth={"1"} />
                </svg>
                <svg width={"18"} height={"18"} viewBox={"0 0 18 18"} style={{ position: "absolute", top: "50%", marginTop: "-9px", left: `-${v.regOff}px`, color: v.markColor }}>
                  <circle cx={"9"} cy={"9"} r={"5.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1"} />
                  <circle cx={"9"} cy={"9"} r={"2.2"} fill={"currentColor"} />
                  <path d={"M9 0V18M0 9H18"} stroke={"currentColor"} strokeWidth={"1"} />
                </svg>
                <svg width={"18"} height={"18"} viewBox={"0 0 18 18"} style={{ position: "absolute", top: "50%", marginTop: "-9px", right: `-${v.regOff}px`, color: v.markColor }}>
                  <circle cx={"9"} cy={"9"} r={"5.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1"} />
                  <circle cx={"9"} cy={"9"} r={"2.2"} fill={"currentColor"} />
                  <path d={"M9 0V18M0 9H18"} stroke={"currentColor"} strokeWidth={"1"} />
                </svg>
                {v.desktop ? (<>
                  <svg width={"18"} height={"18"} viewBox={"0 0 18 18"} style={{ position: "absolute", bottom: `-${v.regOff}px`, left: "50%", marginLeft: "-9px", color: v.markColor }}>
                    <circle cx={"9"} cy={"9"} r={"5.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1"} />
                    <circle cx={"9"} cy={"9"} r={"2.2"} fill={"currentColor"} />
                    <path d={"M9 0V18M0 9H18"} stroke={"currentColor"} strokeWidth={"1"} />
                  </svg>
                  <div style={{ position: "absolute", top: `-${v.barOff}px`, left: "48px", display: "flex" }}>
                    {(v.greys || []).map((g, _i0) => (<Fragment key={_i0}>
                      <div style={{ width: `${v.sw}px`, height: "11px", background: g.c, outline: "0.5px solid rgba(20,20,20,0.25)" }} />
                    </Fragment>))}
                  </div>
                </>) : null}
                <div style={{ position: "absolute", top: `-${v.barOff}px`, right: `${v.barRight}px`, display: "flex" }}>
                  {(v.inks || []).map((k, _i1) => (<Fragment key={_i1}>
                    <div style={{ width: `${v.sw}px`, height: "11px", background: k.c }} />
                  </Fragment>))}
                </div>
                <div style={{ position: "absolute", bottom: `-${v.infoOff}px`, left: `${v.infoLeft}px`, fontFamily: "'Cutive Mono', 'Courier New', monospace", fontSize: `${v.infoSize}px`, lineHeight: "1", whiteSpace: "nowrap", color: v.markColor }}>
                  {v.pageInfo}
                </div>
                {v.desktop ? (<>
                  <div style={{ position: "absolute", bottom: `-${v.infoOff}px`, right: "48px", fontFamily: "'Cutive Mono', 'Courier New', monospace", fontSize: "10px", lineHeight: "1", whiteSpace: "nowrap", color: v.markColor }}>
                    {v.formatLabel}
                  </div>
                </>) : null}
              </div>
            </div>
          </div>
        </section>
        {v.showSideNav ? (<>
          <nav aria-label={"Hoofdmenu"} style={{ position: "fixed", top: `${v.navT}px`, left: `${v.navL}px`, height: `${v.navHu}px`, zIndex: "30", width: "64px", transform: `scale(${v.navK})`, transformOrigin: "0 0", padding: "32px 0 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", color: "#FFFFFF", mixBlendMode: "difference" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "40px" }}>
              <a onClick={v.navClick} href={"#werk"} style={{ color: "#FFFFFF", textDecoration: "none", writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: "18px", fontWeight: "600", letterSpacing: "-0.01em", padding: "4px 10px" }}>
                {"portfolio"}
              </a>
              <a onClick={v.navClick} href={"#ervaring"} style={{ color: "#FFFFFF", textDecoration: "none", writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: "18px", fontWeight: "600", letterSpacing: "-0.01em", padding: "4px 10px" }}>
                {"ervaring"}
              </a>
              <a onClick={v.navClick} href={"#contact"} style={{ color: "#FFFFFF", textDecoration: "none", writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: "18px", fontWeight: "600", letterSpacing: "-0.01em", padding: "4px 10px" }}>
                {"contact"}
              </a>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
              <a href={"mailto:hello@lysbth.com"} target={"_blank"} rel={"noopener"} aria-label={"Mail"} style={{ color: "#FFFFFF", width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden={"true"} width={"40"} height={"40"} viewBox={"0 0 40 40"} fill={"none"} stroke={"currentColor"} strokeWidth={"1"}>
                  <circle cx={"20"} cy={"20"} r={"13"} />
                  <circle cx={"20"} cy={"20"} r={"3"} />
                  <path d={"M23 20v1.3a2 2 0 0 0 4 0V20a7 7 0 1 0-2.7 5.5"} />
                </svg>
              </a>
              <a href={"https://www.linkedin.com/in/lysbth"} target={"_blank"} rel={"noopener"} aria-label={"LinkedIn"} style={{ color: "#FFFFFF", width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden={"true"} width={"40"} height={"40"} viewBox={"0 0 40 40"} fill={"none"} stroke={"currentColor"} strokeWidth={"1"}>
                  <circle cx={"20"} cy={"20"} r={"13"} />
                  <path d={"M15.5 18.5V26M19 26V18.5M19 22a3 3 0 0 1 6 0V26"} />
                  <circle cx={"15.5"} cy={"15.3"} r={"0.8"} fill={"currentColor"} />
                </svg>
              </a>
            </div>
          </nav>
        </>) : null}
        {v.showBottomNav ? (<>
          <nav aria-label={"Hoofdmenu"} style={{ position: "fixed", top: `${v.navT}px`, left: `${v.navL}px`, width: `${v.navWu}px`, height: `${v.navHu}px`, zIndex: "10", transform: `scale(${v.navK})`, transformOrigin: "0 0", pointerEvents: "none", color: "#FFFFFF", mixBlendMode: "difference" }}>
            <div style={{ position: "absolute", top: "12px", left: "16px", display: "flex", gap: "20px", pointerEvents: "auto" }}>
              <a onClick={v.navClick} href={"#werk"} style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "21px", fontWeight: "600", letterSpacing: "-0.01em", padding: "10px 0" }}>
                {"portfolio"}
              </a>
              <a onClick={v.navClick} href={"#ervaring"} style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "21px", fontWeight: "600", letterSpacing: "-0.01em", padding: "10px 0" }}>
                {"ervaring"}
              </a>
              <a onClick={v.navClick} href={"#contact"} style={{ color: "#FFFFFF", textDecoration: "none", fontSize: "21px", fontWeight: "600", letterSpacing: "-0.01em", padding: "10px 0" }}>
                {"contact"}
              </a>
            </div>
            <div style={{ position: "absolute", bottom: "12px", right: "8px", display: "flex", flexDirection: "column", pointerEvents: "auto" }}>
              <a href={"mailto:hello@lysbth.com"} target={"_blank"} rel={"noopener"} aria-label={"Mail"} style={{ color: "#FFFFFF", width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden={"true"} width={"34"} height={"34"} viewBox={"0 0 40 40"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.1"}>
                  <circle cx={"20"} cy={"20"} r={"13"} />
                  <circle cx={"20"} cy={"20"} r={"3"} />
                  <path d={"M23 20v1.3a2 2 0 0 0 4 0V20a7 7 0 1 0-2.7 5.5"} />
                </svg>
              </a>
              <a href={"https://www.linkedin.com/in/lysbth"} target={"_blank"} rel={"noopener"} aria-label={"LinkedIn"} style={{ color: "#FFFFFF", width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden={"true"} width={"34"} height={"34"} viewBox={"0 0 40 40"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.1"}>
                  <circle cx={"20"} cy={"20"} r={"13"} />
                  <path d={"M15.5 18.5V26M19 26V18.5M19 22a3 3 0 0 1 6 0V26"} />
                  <circle cx={"15.5"} cy={"15.3"} r={"0.8"} fill={"currentColor"} />
                </svg>
              </a>
            </div>
          </nav>
        </>) : null}
        <div style={{ paddingLeft: `${v.navPad}px` }}>
          {v.showStack ? (<>
            <section id={"top"} style={{ maxWidth: "1320px", margin: "0 auto", padding: "120px 5vw 96px" }}>
              <p style={{ margin: "0 0 32px", fontFamily: "'Cutive Mono', 'Courier New', monospace", fontSize: "13px" }}>
                {"Grafisch ontwerper · Rotterdam"}
              </p>
              <p style={{ margin: "0", maxWidth: "980px", fontSize: "clamp(28px, 3.6vw, 52px)", lineHeight: "1.12", fontWeight: "600", letterSpacing: "-0.025em" }}>
                {"Ik ontwerp voor print en scherm, van een complete huisstijl tot een ijsbaan van 12 bij 7 meter. Precies in de uitvoering, strategisch in het denken."}
              </p>
            </section>
          </>) : null}
          {v.showDeck ? (<>
            <section id={"werk"} ref={v.deckSecRef} style={{ "--hoverPush": `${v.hoverPush}px`, position: "relative", height: `${v.deckH}px`, marginTop: `-${v.heroHold}px` }}>
              <div style={{ position: "sticky", top: "0", height: `${v.vh}px`, overflow: "hidden" }}>
                <div ref={v.deckHeadRef} style={{ position: "absolute", top: "0", left: "0", right: "0", transform: `translateY(${v.deckHead0}px)`, willChange: "transform" }}>
                  <div style={{ marginLeft: `${v.headML}px`, width: `${v.gridW}px`, padding: "0", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px" }}>

                  </div>
                </div>
                <div style={{ position: "absolute", top: "0", bottom: "0", left: `${v.stackL}px`, right: `${v.stackR}px` }}>
                  <div style={{ position: "relative", maxWidth: "1240px", height: "100%", margin: "0 auto" }}>
                    {(v.cases || []).map((c, _i2) => (<Fragment key={_i2}>
                      <div className={"dk-item"} ref={c.deckRef} style={{ position: "absolute", top: "0", left: "0", right: "0", transform: `translateY(${c.deck0}px)`, willChange: "transform" }}>
                        <a href={"#werk"} className={"dk-card"} onClick={c.open} style={{ display: "block", minHeight: `${c.minH}px`, overflow: "hidden", background: c.bg, color: c.fg, textDecoration: "none", cursor: "pointer" }}>
                          <div className={"k-grid"} style={{ paddingTop: "clamp(14px, 1.6vw, 20px)", paddingBottom: "clamp(24px, 3vw, 40px)", alignItems: "start" }}>
                            <h3 className={"k-title"} style={{ margin: "0", fontSize: "clamp(48px, 7.4vw, 112px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9" }}>
                              <span style={{ display: "block" }}>
                                {c.t1}
                              </span>
                              <span style={{ display: "block" }}>
                                {c.t2}
                              </span>
                            </h3>
                            <div className={"k-meta"}>
                              <span>
                                {"Case "}{c.nr}
                              </span>
                              <span>
                                {c.tag}
                              </span>
                              <span aria-hidden={"true"} style={{ width: "24px", boxSizing: "border-box", paddingLeft: "10px", lineHeight: "0" }}>
                                <svg className={"pl-ic"} width={"14"} height={"14"} viewBox={"0 0 16 16"} style={{ display: "block" }}>
                                  <path d={"M8 1V15M1 8H15"} stroke={"currentColor"} strokeWidth={"1.5"} />
                                </svg>
                              </span>
                            </div>
                          </div>
                          <div className={"k-grid"} style={{ paddingBottom: c.padB, rowGap: "24px" }}>
                            <div className={`k-title k-img ${c.fullCls}`}>
                              <div style={{ position: "absolute", top: "0", left: "0", width: "100%", aspectRatio: "2500 / 1746", overflow: "hidden", background: c.imgBg }}>
                                {c.hasImg ? (<>
                                  <img src={c.img} alt={""} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.35) brightness(1.08)", mixBlendMode: "multiply", display: "block" }} />
                                </>) : null}
                                {c.noImg ? (<>
                                  <div style={{ position: "absolute", top: "0", left: "0", right: "0", bottom: "0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
                                    {"[duotoon-illustratie]"}
                                  </div>
                                </>) : null}
                              </div>
                            </div>
                            <div className={"k-intro"} style={{ minHeight: `${v.rowH}px` }}>
                              <p ref={c.introRef} style={{ margin: "0", fontSize: "clamp(24px, 2.2vw, 30px)", lineHeight: "1.2", letterSpacing: "-0.01em" }}>
                                {c.intro}
                              </p>
                            </div>
                          </div>
                        </a>
                      </div>
                    </Fragment>))}
                  </div>
                </div>
              </div>
            </section>
          </>) : null}
          {v.showStack ? (<>
            <section id={"werk"} style={{ padding: "32px 0 120px" }}>
              <div style={{ position: "sticky", top: `${v.headTop}px`, maxWidth: "1320px", margin: "0 auto", padding: "0 5vw 40px", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px" }}>

              </div>
              <div style={{ padding: `0 ${v.stackR}px 0 ${v.stackL}px` }}>
                <div style={{ maxWidth: "1240px", margin: "0 auto", paddingBottom: `${v.stackTail}px` }}>
                  {(v.cases || []).map((c, _i3) => (<Fragment key={_i3}>
                    <div style={{ marginBottom: `-${c.extra}px` }}>
                      <a href={"#werk"} ref={c.cardRef} className={"stack-card"} onClick={c.open} style={{ position: "sticky", top: `${c.stickTop}px`, display: "block", overflow: "hidden", background: c.bg, color: c.fg, textDecoration: "none", cursor: "pointer" }}>
                        <div className={"k-grid"} style={{ paddingTop: "clamp(14px, 1.6vw, 20px)", paddingBottom: "clamp(24px, 3vw, 40px)", alignItems: "start" }}>
                          <h3 className={"k-title"} style={{ margin: "0", fontSize: "clamp(48px, 7.4vw, 112px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9" }}>
                            <span style={{ display: "block" }}>
                              {c.t1}
                            </span>
                            <span style={{ display: "block" }}>
                              {c.t2}
                            </span>
                          </h3>
                          <div className={"k-meta"}>
                            <span>
                              {"Case "}{c.nr}
                            </span>
                            <span>
                              {c.tag}
                            </span>
                            <span aria-hidden={"true"} style={{ width: "24px", boxSizing: "border-box", paddingLeft: "10px", lineHeight: "0" }}>
                              <svg className={"pl-ic"} width={"14"} height={"14"} viewBox={"0 0 16 16"} style={{ display: "block" }}>
                                <path d={"M8 1V15M1 8H15"} stroke={"currentColor"} strokeWidth={"1.5"} />
                              </svg>
                            </span>
                          </div>
                        </div>
                        <div className={"k-grid"} style={{ paddingBottom: c.padB, rowGap: "24px" }}>
                          <div className={`k-title k-img ${c.fullCls}`}>
                            <div style={{ position: "absolute", top: "0", left: "0", width: "100%", aspectRatio: "2500 / 1746", overflow: "hidden", background: c.imgBg }}>
                              {c.hasImg ? (<>
                                <img src={c.img} alt={""} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.35) brightness(1.08)", mixBlendMode: "multiply", display: "block" }} />
                              </>) : null}
                              {c.noImg ? (<>
                                <div style={{ position: "absolute", top: "0", left: "0", right: "0", bottom: "0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
                                  {"[duotoon-illustratie]"}
                                </div>
                              </>) : null}
                            </div>
                          </div>
                          <div className={"k-intro"} style={{ minHeight: `${v.rowH}px` }}>
                            <p ref={c.introRef} style={{ margin: "0", fontSize: "clamp(24px, 2.2vw, 30px)", lineHeight: "1.2", letterSpacing: "-0.01em" }}>
                              {c.intro}
                            </p>
                          </div>
                        </div>
                      </a>
                      <div aria-hidden={"true"} style={{ height: `${c.extra}px` }} />
                    </div>
                  </Fragment>))}
                </div>
              </div>
            </section>
          </>) : null}
          <section id={"ervaring"} style={{ position: "relative", background: "#FBFBF9", padding: `clamp(80px, 9vw, 140px) ${v.stackR}px clamp(32px, 3vw, 48px) ${v.stackL}px` }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
              <div className={"k-grid"} style={{ rowGap: "0", alignItems: "start", paddingBottom: "clamp(40px, 5vw, 72px)" }}>
                <h2 className={"k-title"} style={{ margin: "0", fontSize: "clamp(48px, 7.4vw, 112px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9" }}>
                  {"ervaring"}
                </h2>
              </div>
              <div className={"k-grid er-head"} style={{ fontSize: "13px", lineHeight: "1.3", paddingBottom: "14px" }}>
                <span className={"er-co"}>
                  {"Bureau"}
                </span>
                <span className={"er-role"}>
                  {"Rol"}
                </span>
                <span className={"er-yr"}>
                  {"Jaar"}
                </span>
              </div>
              {(v.jobs || []).map((j, _i4) => (<Fragment key={_i4}>
                <div className={"k-grid er-row"} style={{ fontSize: "17px", lineHeight: "1.35", paddingBottom: "10px" }}>
                  <span className={"er-co"}>
                    {j.co}
                  </span>
                  <span className={"er-role"}>
                    {j.role}
                  </span>
                  <span className={"er-yr"}>
                    {j.yr}
                  </span>
                </div>
              </Fragment>))}
              <div className={"k-grid er-head"} style={{ fontSize: "13px", lineHeight: "1.3", paddingTop: "clamp(32px, 3vw, 48px)", paddingBottom: "14px" }}>
                <span className={"er-co"}>
                  {"Opleiding"}
                </span>
                <span className={"er-role"}>
                  {"Studie"}
                </span>
                <span className={"er-yr"}>
                  {"Jaar"}
                </span>
              </div>
              <div className={"k-grid er-row"} style={{ fontSize: "17px", lineHeight: "1.35", paddingBottom: "10px" }}>
                <span className={"er-co"}>
                  {"Willem de Kooning Academie"}
                </span>
                <span className={"er-role"}>
                  {"Grafisch Ontwerpen"}
                </span>
                <span className={"er-yr"}>
                  {"2017–2022"}
                </span>
              </div>
            </div>
          </section>
          <footer id={"contact"} style={{ position: "relative", background: "#FBFBF9", color: "#141414", marginLeft: `-${v.navPad}px`, padding: `clamp(32px, 3vw, 48px) ${v.stackR}px 0 calc(${v.stackL}px + ${v.navPad}px)` }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
              <div className={"k-grid ft-row"} style={{ rowGap: "16px", alignItems: "baseline", paddingBottom: "clamp(96px, 10vw, 160px)" }}>
                <h2 className={"ft-title"} style={{ margin: "0", fontSize: "clamp(40px, 6.4vw, 100px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9" }}>
                  {"contact"}
                </h2>
                <a className={"ft-mail er-full"} href={"mailto:hello@lysbth.com"} target={"_blank"} rel={"noopener"} style={{ fontSize: "clamp(40px, 6.4vw, 100px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9", whiteSpace: "nowrap" }}>
                  {"hello@lysbth.com"}
                </a>
              </div>
            </div>
          </footer>
        </div>
        {v.isOpen ? (<>
          <button type={"button"} ref={v.closeFabRef} onClick={v.close} aria-label={"Case sluiten"} className={"close-fab"}>
            <svg aria-hidden={"true"} width={"14"} height={"14"} viewBox={"0 0 16 16"}>
              <path d={"M2 2L14 14M14 2L2 14"} stroke={"currentColor"} strokeWidth={"1.5"} />
            </svg>
          </button>
          <div ref={v.overlayRef} onClick={v.overlayClick} style={{ position: "fixed", top: "0", left: "0", right: "0", bottom: "0", zIndex: "20", background: "transparent", overflowY: "auto", overscrollBehavior: "contain", padding: `${v.sheetPad}px ${v.sheetPad}px ${v.sheetPad}px ${v.sheetPadL}px` }}>
            <div style={{ maxWidth: "1240px", margin: "0 auto", marginLeft: v.winML, width: v.winW, display: "flex", flexDirection: "column", gap: `${v.winGap}px`, transform: `translateY(${v.winShift}px)`, clipPath: v.winClip, transition: v.winTrans, willChange: "transform" }}>
              {v.hasPageA ? (<>
                <div style={{ background: "#7A9DEB", display: "flex", flexDirection: "column", alignItems: "stretch", order: v.ordA }}>
                  <CaseScheldestromen onClose={v.close} />
                </div>
              </>) : null}
              {v.hasPage1 ? (<>
                <div style={{ background: "#DBD5D5", display: "flex", flexDirection: "column", alignItems: "stretch", order: v.ord1 }}>
                  <CaseNoordwaard onClose={v.close} />
                </div>
              </>) : null}
              {v.hasPage2 ? (<>
                <div style={{ background: "#C5DE3C", display: "flex", flexDirection: "column", alignItems: "stretch", order: v.ord2 }}>
                  <CaseLunchbunch onClose={v.close} />
                </div>
              </>) : null}
              {v.hasPage3 ? (<>
                <div style={{ background: "#F3C9D3", display: "flex", flexDirection: "column", alignItems: "stretch", order: v.ord3 }}>
                  <CaseWoonmall onClose={v.close} />
                </div>
              </>) : null}
              {v.hasPage4 ? (<>
                <div style={{ background: "#F3C9D3", display: "flex", flexDirection: "column", alignItems: "stretch", order: v.ord3 }}>
                  <CaseExact onClose={v.close} />
                </div>
              </>) : null}
            </div>
            {v.noPage ? (<>
              <article style={{ maxWidth: "1240px", margin: "0 auto", minHeight: "100%", background: v.cur.bg, color: v.cur.fg, padding: "clamp(24px, 4vw, 56px)", boxSizing: "border-box" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 40px", fontFamily: "'Cutive Mono', 'Courier New', monospace", fontSize: "13px", fontWeight: "700" }}>
                    <span style={{ position: "relative", padding: "4px 8px" }}>
                      {"Case "}{v.cur.nr}
                      <svg aria-hidden={"true"} viewBox={"0 0 120 40"} preserveAspectRatio={"none"} style={{ position: "absolute", left: "-10px", top: "-8px", width: "calc(100% + 20px)", height: "calc(100% + 16px)", overflow: "visible" }}>
                        <path d={"M8 22 C 6 8, 60 2, 108 9 C 122 12, 118 32, 70 35 C 30 38, 2 32, 10 18 C 14 12, 40 6, 64 6"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"} strokeLinecap={"round"} />
                      </svg>
                    </span>
                    <span style={{ padding: "4px 0" }}>
                      {v.cur.client}
                    </span>
                    <span style={{ padding: "4px 0" }}>
                      {v.cur.year}
                    </span>
                  </div>
                  <button type={"button"} aria-label={"Case sluiten"} onClick={v.close} style={{ flex: "none", width: "44px", height: "44px", border: "1px solid currentColor", borderRadius: "50%", background: "transparent", color: "inherit", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden={"true"} width={"16"} height={"16"} viewBox={"0 0 16 16"}>
                      <path d={"M2 2L14 14M14 2L2 14"} stroke={"currentColor"} strokeWidth={"1.5"} />
                    </svg>
                  </button>
                </div>
                <h2 style={{ margin: "64px 0 0", fontSize: "clamp(44px, 7vw, 104px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.92" }}>
                  {v.cur.name}
                </h2>
                <p style={{ margin: "28px 0 0", maxWidth: "760px", fontSize: "clamp(20px, 2vw, 26px)", lineHeight: "1.3", fontWeight: "400" }}>
                  {v.cur.intro}
                </p>
                <div style={{ marginTop: "48px", aspectRatio: "16 / 9", background: "rgba(255,255,255,0.18)", outline: "1px dashed currentColor", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cutive Mono', 'Courier New', monospace", fontSize: "13px" }}>
                  {"[ beeld: "}{v.cur.name}{" ]"}
                </div>
                <div style={{ marginTop: "32px", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "16px 0", borderTop: "1px solid currentColor", borderBottom: "1px solid currentColor", fontFamily: "'Cutive Mono', 'Courier New', monospace", fontSize: "13px" }}>
                  <span>
                    {"Diensten: "}{v.cur.services}
                  </span>
                </div>
                <div style={{ marginTop: "48px", paddingBottom: "80px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "40px" }}>
                  {(v.cur.parts || []).map((pt, _i5) => (<Fragment key={_i5}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      <h3 style={{ margin: "0", fontSize: "24px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                        {pt.label}
                      </h3>
                      <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.5" }}>
                        {pt.text}
                      </p>
                    </div>
                  </Fragment>))}
                </div>
              </article>
            </>) : null}
          </div>
        </>) : null}
      </div>
      </>
    );
  }
}
