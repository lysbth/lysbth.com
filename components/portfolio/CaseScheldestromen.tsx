// @ts-nocheck
// Generated from the design file Case-Scheldestromen.dc.html (lysbth portfolio). Edit the design, then regenerate.
'use client';

import { Component, Fragment } from 'react';


const css = "\n@keyframes x-in{from{transform:rotate(-45deg)}to{transform:rotate(0deg)}}\n.x-ic{animation:x-in 1.1s cubic-bezier(.22,1,.36,1) backwards;transition:transform .6s cubic-bezier(.22,1,.36,1)}\na[aria-label=\"Case sluiten\"]:hover .x-ic{transform:rotate(90deg)}\n\nbody{margin:0;background:#0E0E0E}\na{color:inherit}a:hover{opacity:.75}\n.inset{margin:0 clamp(12px,1.5vw,20px) clamp(12px,1.5vw,20px)}\n.o-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;padding-left:clamp(12px,1.5vw,20px);padding-right:clamp(12px,1.5vw,20px)}\n.o-c1{grid-column:1 / span 4}.o-c5{grid-column:5 / span 4}.o-c9{grid-column:9 / span 3}.o-c12{grid-column:12 / span 1}\n.o-title{grid-column:5 / span 8}\n.o-lead{grid-column:3 / span 6}\n.o-img{grid-column:1 / span 8}.o-info{grid-column:9 / span 4;margin-left:-20px}\n@media (max-width:760px){.o-grid{grid-template-columns:repeat(4,minmax(0,1fr));column-gap:12px}.o-c1{grid-column:1 / span 2}.o-c5{display:none}.o-c9{grid-column:1 / span 3}.o-c12{grid-column:4}.o-title,.o-img,.o-info,.o-lead{grid-column:1 / -1}.o-info{margin-top:24px;margin-left:0}}\n.obj{background:#0E0E0E;color:#FFFFFF;padding:20px;display:flex;flex-direction:column;gap:20px}\n.inset.obj{margin-bottom:clamp(24px,3vw,40px)}\n.obj-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr) minmax(0,8fr);column-gap:20px;font-size:14px;line-height:1.3;padding-bottom:20px}\n.obj-desc{opacity:1}\n.obj-row{display:flex;gap:20px;align-items:flex-start}\n.obj-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}\n@media (max-width:760px){.obj-row{flex-direction:column}.obj-row>div{width:100%}.obj-head{grid-template-columns:auto 1fr;row-gap:6px}.obj-desc{grid-column:1 / -1}.obj-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.h-hero{grid-column:1 / -1;position:relative;aspect-ratio:16 / 9;overflow:hidden;background:#0E0E0E}\n.h-tags{border-bottom:1px solid rgba(255,255,255,0.55);margin:0 clamp(12px,1.5vw,20px);padding-left:0 !important;padding-right:0 !important}\n.t-title{grid-column:1 / span 8}.t-intro{grid-column:9 / span 4;align-self:start}.t-pause{grid-column:3 / span 10}.t-details{grid-column:9 / span 4;align-self:end;display:flex;flex-direction:column;gap:20px}\n@media (max-width:760px){.t-title,.t-intro{grid-column:1 / -1}.h-tags{grid-template-columns:repeat(4,minmax(0,1fr))}}\n.p-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;row-gap:56px}\n.p-left{grid-column:1 / span 8;display:flex;flex-direction:column;gap:72px}\n.p-item{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));column-gap:40px}\n.p-item>span{grid-column:1 / span 2}.p-item>div{grid-column:3 / span 6}\n.p-right{grid-column:10 / span 3;display:flex;flex-direction:column;gap:20px}\n.p-fact{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);column-gap:24px}\n@media (max-width:760px){.p-grid{grid-template-columns:minmax(0,1fr);column-gap:0}.p-left,.p-right{grid-column:1 / -1}.p-item,.p-fact{grid-template-columns:1fr;row-gap:8px}.p-item>span,.p-item>div{grid-column:1 / -1}.t-pause,.t-details{grid-column:1 / -1}.t-details{margin-top:24px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:20px}.p-right{order:-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:20px}.p-fact{align-content:start;align-self:start}.f-klant{grid-column:1;grid-row:1}.f-jaar{grid-column:1;grid-row:2}.f-samen{grid-column:1;grid-row:3}.f-bureau{grid-column:1;grid-row:4}.f-diensten{grid-column:2;grid-row:1 / span 4}}\n.c-meta{grid-column:9 / span 4;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr) auto;column-gap:40px;align-items:start;font-size:14px;line-height:1.3}\n@media (max-width:760px){.c-meta{grid-column:1 / -1;column-gap:12px;margin-top:16px}}\n";

export class CaseScheldestromen extends Component<any, any> {

  componentDidMount() {
    this.items = this.items || {};
    this.io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const key = en.target.getAttribute('data-px');
        this.io.unobserve(en.target);
        this.run(key);
      });
    }, { threshold: 0.15 });
    Object.keys(this.items).forEach((k) => this.watch(k));
    this.safety = setTimeout(() => Object.values(this.items).forEach((it) => { if (it.cv) it.cv.style.opacity = '0'; }), 6000);
  }
  componentWillUnmount() {
    if (this.io) this.io.disconnect();
    clearTimeout(this.safety);
  }
  reg(key, part, el) {
    this.items = this.items || {};
    const it = this.items[key] || (this.items[key] = {});
    if (!el || it[part] === el) return;
    it[part] = el;
    if (part === 'cv') { el.setAttribute('data-px', key); it.watched = false; this.watch(key); }
  }
  watch(key) {
    const it = this.items[key];
    if (!this.io || !it || !it.cv || it.watched) return;
    it.watched = true;
    this.io.observe(it.cv);
  }
  draw(it, k) {
    const img = it.im, cv = it.cv;
    const W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H || !img.naturalWidth) return;
    const cs = getComputedStyle(img);
    const cover = cs.objectFit === 'cover';
    const padL = parseFloat(cs.paddingLeft) || 0, padT = parseFloat(cs.paddingTop) || 0;
    const bw = W - 2 * padL, bh = H - 2 * padT;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const s = cover ? Math.max(bw / iw, bh / ih) : Math.min(bw / iw, bh / ih);
    const dw = iw * s, dh = ih * s;
    const oy = (cs.objectPosition.split(' ')[1] || '50%') === '0%' ? 0 : 0.5;
    const dx = padL + (bw - dw) / 2, dy = padT + (bh - dh) * oy;
    const sw = Math.max(1, Math.ceil(W / k)), sh = Math.max(1, Math.ceil(H / k));
    const off = document.createElement('canvas');
    off.width = sw; off.height = sh;
    const o = off.getContext('2d');
    o.fillStyle = getComputedStyle(cv.parentNode).backgroundColor || '#1C1C1C';
    o.fillRect(0, 0, sw, sh);
    o.drawImage(img, dx / k, dy / k, dw / k, dh / k);
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, sw, sh, 0, 0, sw * k, sh * k);
  }
  run(key) {
    const it = this.items[key];
    if (!it || !it.im || !it.cv) return;
    const go = () => {
      const steps = [48];
      let i = 0;
      it.cv.style.opacity = '1';
      const tick = () => {
        if (i < steps.length) { this.draw(it, steps[i]); i++; it.t = setTimeout(tick, 380); }
        else { it.cv.style.opacity = '0'; }
      };
      clearTimeout(it.t);
      tick();
    };
    if (it.im.complete && it.im.naturalWidth) go(); else it.im.onload = () => { it.im.onload = null; go(); };
  }
  renderVals() {
    const R = (key) => ({ im: (el) => this.reg(key, 'im', el), cv: (el) => this.reg(key, 'cv', el) });
    const faalSrc = [
      ['8e02639b54a896df66880440f2b25710', 'Grasbekleding buitenzijde'],
      ['d0b7b144787feae110a631a3215b91b5', 'Macrostabiliteit binnenwaarts'],
      ['57439787dfd58930510303788fa14d75', 'Hoogte'],
      ['5cdf11a2bb29bcc638c121f9e6686e85', 'Microstabiliteit binnenwaarts'],
      ['4e80a18fb4df47b43cf961fb518462b9', 'Steenbekleding buitenzijde'],
      ['399478ea1eb4e73f14c4d5915e49b327', 'Piping']
    ];
    const faal = faalSrc.map((f, i) => ({ src: '/work/' + f[0] + '.jpg', alt: 'Illustratie faalmechanisme: ' + f[1], ...R('faal' + i) }));
    return {
      P: { pz: R('pz'), m1: R('m1'), m2: R('m2'), m3: R('m3'), m4: R('m4'), m5: R('m5'), vid: R('vid'), main: R('main'), cover: R('cover'), web: R('web'), kaart1: R('kaart1'), bro2: R('bro2'), bro3: R('bro3'), bro4: R('bro4'), illu: R('illu'), kaart2: R('kaart2') },
      faal,
      vidRef: (el) => { if (el && !el._init) { el._init = true; el.muted = true; el.playsInline = true; const pr = el.play(); if (pr && pr.catch) pr.catch(() => {}); } },
      closeClick: (ev) => { if (this.props.onClose) { if (ev && ev.preventDefault) ev.preventDefault(); this.props.onClose(); } }
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{css}</style>
      <div style={{ width: "100%", boxSizing: "border-box", fontFamily: "'Inter Tight', 'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#7A9DEB", color: "#141414" }}>
        <section className={"o-grid"} style={{ paddingTop: "clamp(14px, 1.6vw, 20px)", paddingBottom: "clamp(24px, 3vw, 40px)", alignItems: "start" }}>
          <h1 className={"t-title"} style={{ margin: "0", fontSize: "clamp(48px, 7.4vw, 112px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9" }}>
            {"Dijkversterking"}
            <br />
            {"Scheldestromen"}
          </h1>
          <div className={"c-meta"}>
            <span>
              {"Case 01"}
            </span>
            <span>
              {"Website & beeldtaal"}
            </span>
            <a href={"#werk"} onClick={v.closeClick} aria-label={"Case sluiten"} style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "10px", margin: "-10px -10px -10px 0", color: "#141414" }}>
              <svg className={"x-ic"} aria-hidden={"true"} width={"14"} height={"14"} viewBox={"0 0 16 16"}>
                <path d={"M2 2L14 14M14 2L2 14"} stroke={"currentColor"} strokeWidth={"1.5"} />
              </svg>
            </a>
          </div>
        </section>
        <section className={"o-grid"} style={{ paddingBottom: "clamp(48px, 6vw, 88px)", rowGap: "24px" }}>
          <div className={"t-title"} style={{ position: "relative", aspectRatio: "2500 / 1746", overflow: "hidden", background: "#6F92E0" }}>
            <img src={"/work/1ec8fd4aa5e2161b990c5308282487d3.jpg"} alt={"De geïllustreerde kaart van Zeeland op de website, met pins bij Vlissingen, Zak van Zuid-Beveland, Hansweert en Sint-Annaland"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.35) brightness(1.08)", mixBlendMode: "multiply", display: "block" }} />
          </div>
          <div className={"t-intro"}>
            <p style={{ margin: "0", fontSize: "clamp(24px, 2.2vw, 30px)", lineHeight: "1.2", letterSpacing: "-0.01em" }}>
              {"Tot 2050 versterkt Waterschap Scheldestromen 114 kilometer Zeeuwse kust. De grootste opgave sinds de Deltawerken. Ik heb de plek ontworpen waar bewoners alles over hun dijk vinden, en de beeldtaal die daarna overal terugkomt."}
            </p>
          </div>
        </section>
        <section className={"p-grid"} style={{ padding: "0 clamp(12px, 1.5vw, 20px) clamp(64px, 8vw, 120px)" }}>
          <div className={"p-left"}>
            <div className={"p-item"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Vraag"}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Het waterschap zocht één plek waar bewoners alles over de dijkversterking kunnen vinden. Een website waar alle informatie samenkomt."}
                </p>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Daarna kwam er steeds meer bij: een brochure over de verkenningsfase, een interactieve PDF per dijktraject en de aankleding voor de bewonersavond. Ik heb zelf contact gehad met de opdrachtgever en met DailyCMS, die de website bouwde. Dat werkte prettig."}
                </p>
              </div>
            </div>
            <div className={"p-item"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Uitdaging"}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Het project dijkversterking heeft een eigen stijl, maar moest herkenbaar blijven als onderdeel van het waterschap. De kunst was om die twee naast elkaar te laten werken, zonder dat de een de ander overschreeuwt."}
                </p>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Daarnaast is het onderwerp complex. Woorden als faalmechanismen, MER en voorkeursalternatief zeggen de meeste bewoners weinig. Het moest toegankelijk worden zonder dat het als een rapport leest. En tegelijk moest er ruimte blijven om nieuwe collega's te werven."}
                </p>
              </div>
            </div>
            <div className={"p-item"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Oplossing"}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Ik heb een kaart van Zeeland geïllustreerd met herkenbare Zeeuwse beelden, zoals de vuurtoren en de Zeelandbrug. Elk project heeft zijn eigen pin."}
                </p>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"In de brochure leg ik de verkenningsfase in drie stappen uit. Voor de faalmechanismen waren alleen onduidelijke schetsen. Ik heb eerst zelf uitgezocht hoe elk mechanisme precies werkt, en ze daarna opnieuw getekend in dezelfde beeldtaal als de kaart. Zo zien bewoners in één oogopslag hoe een dijk kan bezwijken, en waarom hij versterkt wordt."}
                </p>
              </div>
            </div>
          </div>
          <div className={"p-right"}>
            <div className={"p-fact f-klant"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Klant"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Waterschap Scheldestromen"}
              </span>
            </div>
            <div className={"p-fact f-jaar"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Jaar"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"2025"}
              </span>
            </div>
            <div className={"p-fact f-diensten"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Diensten"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Webdesign"}
                <br />
                {"Illustratie"}
                <br />
                {"Brochure"}
                <br />
                {"Interactieve PDF"}
                <br />
                {"Banners"}
              </span>
            </div>
            <div className={"p-fact f-samen"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Samenwerking"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"DailyCMS"}
              </span>
            </div>
            <div className={"p-fact f-bureau"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Bureau"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Goddard Agency"}
              </span>
            </div>
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"01"}
            </span>
            <span className={"obj-name"}>
              {"Brochure"}
            </span>
            <span className={"obj-desc"}>
              {"De verkenningsfase uitgelegd · A4, 8 pagina's"}
            </span>
          </div>
          <div className={"obj-row"}>
            <div style={{ flex: "0.718 1 0", minWidth: "0" }}>
              <div style={{ position: "relative" }}>
                <img ref={v.P.cover.im} src={"/work/21ff754782176383b9c21f57fe38650d.jpg"} alt={"Omslag van de brochure De verkenningsfase uitgelegd"} style={{ width: "100%", height: "auto", display: "block" }} />
                <canvas ref={v.P.cover.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
            <div style={{ flex: "1.386 1 0", minWidth: "0" }}>
              <div style={{ position: "relative" }}>
                <img ref={v.P.bro2.im} src={"/work/e8ece44724fe155da715e567740561ab.jpg"} alt={"Brochure spread: wettelijke toetsing, begrippenlijst en onze opgave met de kaart van Zeeland"} style={{ width: "100%", height: "auto", display: "block" }} />
                <canvas ref={v.P.bro2.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
          </div>
          <div className={"obj-row"}>
            <div style={{ flex: "1 1 0", minWidth: "0" }}>
              <div style={{ position: "relative" }}>
                <img ref={v.P.bro3.im} src={"/work/8f988a9d56f90b8774be0338d9b651e0.jpg"} alt={"Brochure spread: de verkenningsfase in drie stappen"} style={{ width: "100%", height: "auto", display: "block" }} />
                <canvas ref={v.P.bro3.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
            <div style={{ flex: "1 1 0", minWidth: "0" }}>
              <div style={{ position: "relative" }}>
                <img ref={v.P.bro4.im} src={"/work/e91e7970f8e9139fe17070e69e34c7a4.jpg"} alt={"Brochure spread: wat maakt een dijk kwetsbaar, met de zes faalmechanismen"} style={{ width: "100%", height: "auto", display: "block" }} />
                <canvas ref={v.P.bro4.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"02"}
            </span>
            <span className={"obj-name"}>
              {"Website"}
            </span>
            <span className={"obj-desc"}>
              {"Alle informatie op één plek · dijkversterking.scheldestromen.nl"}
            </span>
          </div>
          <div style={{ position: "relative", aspectRatio: "1810 / 1080", overflow: "hidden" }}>
            <video ref={v.vidRef} src={"/work/3eb9826f2c3286202c8da12335d2cfce.mp4"} poster={"/work/09fd3f62ef4e8fc4b17d5fe2973da17d.jpg"} autoPlay muted loop playsInline preload={"metadata"} aria-label={"Screenrecording van de website Dijkversterking Zeeland"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"03"}
            </span>
            <span className={"obj-name"}>
              {"Interactieve PDF"}
            </span>
            <span className={"obj-desc"}>
              {"Dijkversterking Zak van Zuid-Beveland · per deelgebied de dijkvakken en faalmechanismen"}
            </span>
          </div>
          <div className={"obj-row"}>
            <div style={{ flex: "1 1 0", minWidth: "0" }}>
              <div style={{ position: "relative" }}>
                <img ref={v.P.kaart1.im} src={"/work/0d3cc7cb7a68cb7c58e7364aac96f182.jpg"} alt={"Interactieve PDF: overzichtskaart Dijkversterking Zak van Zuid-Beveland met zes deelgebieden"} style={{ width: "100%", height: "auto", display: "block" }} />
                <canvas ref={v.P.kaart1.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
            <div style={{ flex: "1 1 0", minWidth: "0" }}>
              <div style={{ position: "relative" }}>
                <img ref={v.P.kaart2.im} src={"/work/0214ed30b3c97206aa5601f04096a214.jpg"} alt={"Interactieve PDF: deelgebied 1 Willem-Annapolder met dijkvakken en faalmechanismen"} style={{ width: "100%", height: "auto", display: "block" }} />
                <canvas ref={v.P.kaart2.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
          </div>
          <div className={"obj-grid"} style={{ gap: "5px" }}>
            {(v.faal || []).map((f, _i0) => (<Fragment key={_i0}>
              <div style={{ position: "relative" }}>
                <img ref={f.im} src={f.src} alt={f.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                <canvas ref={f.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </Fragment>))}
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"04"}
            </span>
            <span className={"obj-name"}>
              {"Informatiebijeenkomst"}
            </span>
            <span className={"obj-desc"}>
              {"Banners en materiaal voor de bewonersavond"}
            </span>
          </div>
          <div className={"obj-row"}>
            <div style={{ flex: "2 1 0", minWidth: "0" }}>
              <div style={{ position: "relative", aspectRatio: "3 / 2", overflow: "hidden" }}>
                <img ref={v.P.m1.im} src={"/work/9105ef3ada7b96459f5e9bfa2c1b06dd.jpg"} alt={"Bewoners in gesprek bij de banner Waarom versterken? tijdens de informatiebijeenkomst"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m1.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
            <div style={{ flex: "1 1 0", minWidth: "0" }}>
              <div style={{ position: "relative", aspectRatio: "3 / 2", overflow: "hidden" }}>
                <img ref={v.P.m2.im} src={"/work/bdfe76a551903160d11b2d4aa7da2abd.jpg"} alt={"Reactiebox met Uw reactie hier achterlaten"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m2.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
          </div>
          <div className={"obj-row"}>
            <div style={{ flex: "1 1 0", minWidth: "0" }}>
              <div style={{ position: "relative", aspectRatio: "3 / 2", overflow: "hidden" }}>
                <img ref={v.P.m5.im} src={"/work/0c5fd9936646038b39c8efd154af5274.jpg"} alt={"Bezoekers bij de banners van deelgebied 3 en 4 tijdens een inloopavond"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m5.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
            <div style={{ flex: "2 1 0", minWidth: "0" }}>
              <div style={{ position: "relative", aspectRatio: "3 / 2", overflow: "hidden" }}>
                <img ref={v.P.m3.im} src={"/work/742bd33a0cd9b2c6408c0ec185a8c19b.jpg"} alt={"Gesprek bij de banner We verkennen in stappen"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m3.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
          </div>
        </section>
      </div>
      </>
    );
  }
}
