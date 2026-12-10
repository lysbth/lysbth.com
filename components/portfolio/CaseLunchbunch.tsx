// @ts-nocheck
// Generated from the design file Case-Lunchbunch.dc.html (lysbth portfolio). Edit the design, then regenerate.
'use client';

import { Component, Fragment } from 'react';


const css = "\n@keyframes x-in{from{transform:rotate(-45deg)}to{transform:rotate(0deg)}}\n.x-ic{animation:x-in 1.1s cubic-bezier(.22,1,.36,1) backwards;transition:transform .6s cubic-bezier(.22,1,.36,1)}\na[aria-label=\"Case sluiten\"]:hover .x-ic{transform:rotate(90deg)}\n\nbody{margin:0;background:#0E0E0E}\na{color:inherit}a:hover{opacity:.75}\n.inset{margin:0 clamp(12px,1.5vw,20px) clamp(12px,1.5vw,20px)}\n.o-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;padding-left:clamp(12px,1.5vw,20px);padding-right:clamp(12px,1.5vw,20px)}\n.o-c1{grid-column:1 / span 4}.o-c5{grid-column:5 / span 4}.o-c9{grid-column:9 / span 3}.o-c12{grid-column:12 / span 1}\n.o-title{grid-column:5 / span 8}\n.o-lead{grid-column:3 / span 6}\n.o-img{grid-column:1 / span 8}.o-info{grid-column:9 / span 4;margin-left:-20px}\n@media (max-width:760px){.o-grid{grid-template-columns:repeat(4,minmax(0,1fr));column-gap:12px}.o-c1{grid-column:1 / span 2}.o-c5{display:none}.o-c9{grid-column:1 / span 3}.o-c12{grid-column:4}.o-title,.o-img,.o-info,.o-lead{grid-column:1 / -1}.o-info{margin-top:24px;margin-left:0}}\n.obj{background:#0E0E0E;color:#FFFFFF;padding:20px;display:flex;flex-direction:column;gap:20px}\n.inset.obj{margin-bottom:clamp(24px,3vw,40px)}\n.obj-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr) minmax(0,8fr);column-gap:20px;font-size:14px;line-height:1.3;padding-bottom:20px}\n.obj-desc{opacity:1}\n.obj-row{display:flex;gap:20px;align-items:flex-start}\n.obj-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}\n@media (max-width:760px){.obj-row{flex-direction:column}.obj-row>div{width:100%}.obj-head{grid-template-columns:auto 1fr;row-gap:6px}.obj-desc{grid-column:1 / -1}.obj-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.h-hero{grid-column:1 / -1;position:relative;aspect-ratio:16 / 9;overflow:hidden;background:#0E0E0E}\n.h-tags{border-bottom:1px solid rgba(255,255,255,0.55);margin:0 clamp(12px,1.5vw,20px);padding-left:0 !important;padding-right:0 !important}\n.t-title{grid-column:1 / span 8}.t-intro{grid-column:9 / span 4;align-self:start}.t-pause{grid-column:3 / span 10}.t-details{grid-column:9 / span 4;align-self:end;display:flex;flex-direction:column;gap:20px}\n@media (max-width:760px){.t-title,.t-intro{grid-column:1 / -1}.h-tags{grid-template-columns:repeat(4,minmax(0,1fr))}}\n.p-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;row-gap:56px}\n.p-left{grid-column:1 / span 8;display:flex;flex-direction:column;gap:72px}\n.p-item{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));column-gap:40px}\n.p-item>span{grid-column:1 / span 2}.p-item>div{grid-column:3 / span 6}\n.p-right{grid-column:10 / span 3;display:flex;flex-direction:column;gap:20px}\n.p-fact{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);column-gap:24px}\n@media (max-width:760px){.p-grid{grid-template-columns:minmax(0,1fr);column-gap:0}.p-left,.p-right{grid-column:1 / -1}.p-item,.p-fact{grid-template-columns:1fr;row-gap:8px}.p-item>span,.p-item>div{grid-column:1 / -1}.t-pause,.t-details{grid-column:1 / -1}.t-details{margin-top:24px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:20px}.p-right{order:-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:20px}.p-fact{align-content:start;align-self:start}.f-klant{grid-column:1;grid-row:1}.f-jaar{grid-column:1;grid-row:2}.f-samen{grid-column:1;grid-row:3}.f-bureau{grid-column:1;grid-row:4}.f-foto{grid-column:1;grid-row:5}.f-diensten{grid-column:2;grid-row:1 / span 4}}\n.c-meta{grid-column:9 / span 4;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr) auto;column-gap:40px;align-items:start;font-size:14px;line-height:1.3}\n@media (max-width:760px){.c-meta{grid-column:1 / -1;column-gap:12px;margin-top:16px}}\n";

export class CaseLunchbunch extends Component<any, any> {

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
    return {
      P: Object.fromEntries(Array.from({ length: 40 }, (_, i) => ['m' + i, R('m' + i)])),
      closeClick: (ev) => { if (this.props.onClose) { if (ev && ev.preventDefault) ev.preventDefault(); this.props.onClose(); } }
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{css}</style>
      <div style={{ width: "100%", boxSizing: "border-box", fontFamily: "'Inter Tight', 'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#C5DE3C", color: "#141414" }}>
        <section className={"o-grid"} style={{ paddingTop: "clamp(14px, 1.6vw, 20px)", paddingBottom: "clamp(24px, 3vw, 40px)", alignItems: "start" }}>
          <h1 className={"t-title"} style={{ margin: "0", fontSize: "clamp(48px, 7.4vw, 112px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9" }}>
            {"Lunchbunch"}
            <br />
            {" "}
          </h1>
          <div className={"c-meta"}>
            <span>
              {"Case 02"}
            </span>
            <span>
              {"Merk & verpakking"}
            </span>
            <a href={"#werk"} onClick={v.closeClick} aria-label={"Case sluiten"} style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "10px", margin: "-10px -10px -10px 0", color: "#141414" }}>
              <svg className={"x-ic"} aria-hidden={"true"} width={"14"} height={"14"} viewBox={"0 0 16 16"}>
                <path d={"M2 2L14 14M14 2L2 14"} stroke={"currentColor"} strokeWidth={"1.5"} />
              </svg>
            </a>
          </div>
        </section>
        <section className={"o-grid"} style={{ paddingBottom: "clamp(48px, 6vw, 88px)", rowGap: "24px" }}>
          <div className={"t-title"} style={{ position: "relative", aspectRatio: "2500 / 1746", overflow: "hidden", background: "#B5CD33" }}>
            <img src={"/work/f1895385693a3a38d3e30c38451b7850.jpg"} alt={"Medewerkers van Lunchbunch aan het werk in de keuken, een van hen in een shirt met de Lunchbunch-illustraties"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.35) brightness(1.08)", mixBlendMode: "multiply", display: "block" }} />
          </div>
          <div className={"t-intro"}>
            <p style={{ margin: "0", fontSize: "clamp(24px, 2.2vw, 30px)", lineHeight: "1.2", letterSpacing: "-0.01em" }}>
              {"Een cateraar die werkt met mensen met een afstand tot de arbeidsmarkt. Brood op de plank voor iedereen: een kleurrijk merk met foodillustraties, uitgewerkt tot op de verpakking."}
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
                  {"Lunchbunch is een cateraar die werk biedt aan mensen met een afstand tot de arbeidsmarkt. Goddard Agency ontwikkelde de strategie, het merk en de payoff \"brood op de plank voor iedereen\". Ik heb de laatste richting van het merk vormgegeven en doorgevoerd op alles wat Lunchbunch nodig had."}
                </p>
              </div>
            </div>
            <div className={"p-item"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Uitdaging"}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Als start-up was Lunchbunch afhankelijk van investeerders. Daardoor liep het project van 2022 tot 2024, met een jaar pauze ertussen. De uitdaging was om een stijl die over zo'n lange tijd is opgebouwd consistent te houden."}
                </p>
              </div>
            </div>
            <div className={"p-item"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Oplossing"}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Ik heb het merk doorgevoerd op van alles: verpakkingsdozen, broodjeswrappers en saladbowls, servetten, stickers en prikkers, koksbuizen, petten en T-shirts, flyers, bedankkaartjes, tafelkaartjes en de autowrapper. De kleurrijke foodillustraties maken het merk overal herkenbaar en vrolijk."}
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
                {"Lunchbunch"}
              </span>
            </div>
            <div className={"p-fact f-jaar"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Jaar"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"2022 – 2024"}
              </span>
            </div>
            <div className={"p-fact f-diensten"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Diensten"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Verpakkingen"}
                <br />
                {"Drukwerk"}
                <br />
                {"Merchandise"}
                <br />
                {"Autobelettering"}
              </span>
            </div>
            <div className={"p-fact f-samen"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Rol"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Uitwerking van alle toepassingen"}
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
            <div className={"p-fact f-foto"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Fotografie"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Kim de Hoop"}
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
              {"Beeldtaal"}
            </span>
            <span className={"obj-desc"}>
              {"Fotografie gecombineerd met illustraties en stickers"}
            </span>
          </div>
          <div className={"obj-row"}>
            <div style={{ flex: "1 1 0", minWidth: "0" }}>
              <div style={{ position: "relative", aspectRatio: "1 / 1", background: "#0E0E0E", overflow: "hidden" }}>
                <img ref={v.P.m0.im} src={"/work/ebdadac7e60e4f5f0403a4d0fbd1b195.jpg"} alt={"Kok in de keuken van Lunchbunch met de sticker Altijd verse ingrediënten"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m0.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
            <div style={{ flex: "1 1 0", minWidth: "0" }}>
              <div style={{ position: "relative", aspectRatio: "1 / 1", background: "#0E0E0E", overflow: "hidden" }}>
                <img ref={v.P.m1.im} src={"/work/a3d84bb2652840184afdebd0f6e91924.jpg"} alt={"Verse groenten in twee organische vormen met foodillustraties"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m1.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
            <div style={{ flex: "1 1 0", minWidth: "0" }}>
              <div style={{ position: "relative", aspectRatio: "1 / 1", background: "#0E0E0E", overflow: "hidden" }}>
                <img ref={v.P.m2.im} src={"/work/34d691fe3367d3e814f687faeef7f865.jpg"} alt={"Bakker met vers brood en de sticker Nr 1 Sociaalste Lunch"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m2.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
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
              {"Verpakkingen"}
            </span>
            <span className={"obj-desc"}>
              {"Alles samen op tafel · fotografie Kim de Hoop"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className={"obj-row"}>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1067 / 1600", background: "#3A3A38", overflow: "hidden" }}>
                  <img ref={v.P.m3.im} src={"/work/b39c1440c4eddfd9c587a39ba1a60385.jpg"} alt={"Twee Lunchbunch-prikkervlaggetjes op een houten plank naast een saladbowl"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m3.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1067 / 1600", background: "#3A3A38", overflow: "hidden" }}>
                  <img ref={v.P.m4.im} src={"/work/ae4ba2303caea446bbe05995ae784fc3.jpg"} alt={"Tosti met prikker op een plank, met saladbowl en wrapper op een groene achtergrond"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m4.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1067 / 1600", background: "#3A3A38", overflow: "hidden" }}>
                  <img ref={v.P.m5.im} src={"/work/09b6db7b7382e6913de9d862d545ffce.jpg"} alt={"Drie sapflessen met de sticker Met liefde bereid op het Lunchbunch-papier"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m5.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
            </div>
            <div className={"obj-row"}>
              <div style={{ flex: "1.4996 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1600 / 1067", background: "#3A3A38", overflow: "hidden" }}>
                  <img ref={v.P.m6.im} src={"/work/0756512b951f13964aa5b6997dfe60d9.jpg"} alt={"Het team van Lunchbunch in witte koksbuizen in de keuken"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m6.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
              <div style={{ flex: "0.6669 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1067 / 1600", background: "#3A3A38", overflow: "hidden" }}>
                  <img ref={v.P.m7.im} src={"/work/851833b3c186afb34f2a56975242931c.jpg"} alt={"Broodjes op het Lunchbunch-papier met prikkers, stickers en een flyer"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m7.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"03"}
            </span>
            <span className={"obj-name"}>
              {"Stickers"}
            </span>
            <span className={"obj-desc"}>
              {"Resultaten en boodschappen in losse stickers"}
            </span>
          </div>
          <div style={{ position: "relative", aspectRatio: "2100 / 1440", background: "#0E0E0E", overflow: "hidden" }}>
            <img ref={v.P.m8.im} src={"/work/dc6a38a708a5bd8464915e12bc955d78.jpg"} alt={"Twintig Lunchbunch-stickers, onder andere 90.000 lunches, 30 banen en good food good mood"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            <canvas ref={v.P.m8.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"04"}
            </span>
            <span className={"obj-name"}>
              {"Lunchbox"}
            </span>
            <span className={"obj-desc"}>
              {"De doos met De Lunch Game, en het bedankkaartje dat erbij zit"}
            </span>
          </div>
          <div style={{ position: "relative", aspectRatio: "1600 / 1050", background: "#0E0E0E", overflow: "hidden" }}>
            <img src={"/work/3e4f49a42c31d3a7e52477f94cab9a25.webp"} alt={"Voorkant van de Lunchbunch-lunchdoos met logo en illustratiepatroon"} style={{ position: "absolute", left: "3%", top: "6%", width: "44%", height: "auto", display: "block", filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.35))" }} />
            <img src={"/work/2eea697f808c2dbd6683d95ba127668d.webp"} alt={"Achterkant van de lunchdoos met De Lunch Game, een ganzenbordspel met vragen"} style={{ position: "absolute", left: "17%", top: "36%", width: "44%", height: "auto", display: "block", filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.35))" }} />
            <img src={"/work/0b1eb76009343c326e2d6eb0c0b4c2bf.jpg"} alt={"Achterkant bedankkaartje: Meer dan een lunch"} style={{ position: "absolute", left: "64%", top: "14%", width: "30%", height: "auto", display: "block", transform: "rotate(5deg)", boxShadow: "0 4px 10px rgba(0,0,0,0.35)" }} />
            <img src={"/work/815cef63a620580a2d40b6f4d189eac1.jpg"} alt={"Voorkant bedankkaartje: Bedankt voor je bestelling"} style={{ position: "absolute", left: "66%", top: "42%", width: "30%", height: "auto", display: "block", transform: "rotate(-4deg)", boxShadow: "0 4px 10px rgba(0,0,0,0.35)" }} />
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"05"}
            </span>
            <span className={"obj-name"}>
              {"Merchandise"}
            </span>
            <span className={"obj-desc"}>
              {"Pet en sweater"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className={"obj-row"}>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1024 / 1536", background: "#0E0E0E", overflow: "hidden" }}>
                  <img ref={v.P.m9.im} src={"/work/49ae55cc8ad81bd07c3ebb55d0e36921.jpg"} alt={"Groene pet met geborduurd Lunchbunch-logo in oranje"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m9.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1024 / 1536", background: "#0E0E0E", overflow: "hidden" }}>
                  <img ref={v.P.m10.im} src={"/work/08a24757c51a01bf8ca3a74cd556734e.jpg"} alt={"Achterkant van de pet met de tekst brood op de plank"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m10.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1024 / 1536", background: "#0E0E0E", overflow: "hidden" }}>
                  <img ref={v.P.m11.im} src={"/work/7dc114ede9309956d5c02439a4f4439d.jpg"} alt={"Roze sweater met logo, illustraties en gezichten op de rug"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m11.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"06"}
            </span>
            <span className={"obj-name"}>
              {"Menu"}
            </span>
            <span className={"obj-desc"}>
              {"De menukaart, uitgevouwen"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ position: "relative", aspectRatio: "2000 / 1500", background: "#0E0E0E", overflow: "hidden" }}>
              <img ref={v.P.m12.im} src={"/work/e90247d364181ae0535704447d8a00ac.jpg"} alt={"Uitgevouwen menukaart van Lunchbunch, binnen- en buitenkant"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <canvas ref={v.P.m12.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
            </div>
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"07"}
            </span>
            <span className={"obj-name"}>
              {"Autowrapper"}
            </span>
            <span className={"obj-desc"}>
              {"De bezorgauto in het patroon"}
            </span>
          </div>
          <div style={{ position: "relative", aspectRatio: "1123 / 564", background: "#0E0E0E", overflow: "hidden" }}>
            <img ref={v.P.m13.im} src={"/work/55bd339fd6b7ce312395958030e29338.jpg"} alt={"Zijaanzicht van de groene bezorgauto met Lunchbunch-logo en illustraties"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            <canvas ref={v.P.m13.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
          </div>
        </section>
      </div>
      </>
    );
  }
}
