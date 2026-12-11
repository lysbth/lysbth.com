// @ts-nocheck
// Generated from the design file Case-Woonmall.dc.html (lysbth portfolio). Edit the design, then regenerate.
'use client';

import { Component, Fragment } from 'react';


const css = "\n@keyframes x-in{from{transform:rotate(-45deg)}to{transform:rotate(0deg)}}\n.x-ic{animation:x-in 1.1s cubic-bezier(.22,1,.36,1) backwards;transition:transform .6s cubic-bezier(.22,1,.36,1)}\na[aria-label=\"Case sluiten\"]:hover .x-ic{transform:rotate(90deg)}\n\nbody{margin:0;background:#0E0E0E}\na{color:inherit}a:hover{opacity:.75}\n.inset{margin:0 clamp(12px,1.5vw,20px) clamp(12px,1.5vw,20px)}\n.o-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;padding-left:clamp(12px,1.5vw,20px);padding-right:clamp(12px,1.5vw,20px)}\n.o-c1{grid-column:1 / span 4}.o-c5{grid-column:5 / span 4}.o-c9{grid-column:9 / span 3}.o-c12{grid-column:12 / span 1}\n.o-title{grid-column:5 / span 8}\n.o-lead{grid-column:3 / span 6}\n.o-img{grid-column:1 / span 8}.o-info{grid-column:9 / span 4;margin-left:-20px}\n@media (max-width:760px){.o-grid{grid-template-columns:repeat(4,minmax(0,1fr));column-gap:12px}.o-c1{grid-column:1 / span 2}.o-c5{display:none}.o-c9{grid-column:1 / span 3}.o-c12{grid-column:4}.o-title,.o-img,.o-info,.o-lead{grid-column:1 / -1}.o-info{margin-top:24px;margin-left:0}}\n.obj{background:#0E0E0E;color:#FFFFFF;padding:20px;display:flex;flex-direction:column;gap:20px}\n.inset.obj{margin-bottom:clamp(24px,3vw,40px)}\n.obj-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr) minmax(0,8fr);column-gap:20px;font-size:14px;line-height:1.3;padding-bottom:20px}\n.obj-desc{opacity:1}\n.obj-row{display:flex;gap:20px;align-items:flex-start}\n.obj-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}\n.obj-half{width:calc(50% - 10px)}\n.social-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}\n@media (max-width:760px){.social-row{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media (max-width:760px){.obj-half{width:100%}}\n@media (max-width:760px){.obj-row{flex-direction:column}.obj-row>div{width:100%}.obj-head{grid-template-columns:auto 1fr;row-gap:6px}.obj-desc{grid-column:1 / -1}.obj-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.h-hero{grid-column:1 / -1;position:relative;aspect-ratio:16 / 9;overflow:hidden;background:#0E0E0E}\n.h-tags{border-bottom:1px solid rgba(255,255,255,0.55);margin:0 clamp(12px,1.5vw,20px);padding-left:0 !important;padding-right:0 !important}\n.t-title{grid-column:1 / span 8}.t-intro{grid-column:9 / span 4;align-self:start}.t-pause{grid-column:3 / span 10}.t-details{grid-column:9 / span 4;align-self:end;display:flex;flex-direction:column;gap:20px}\n@media (max-width:760px){.t-title,.t-intro{grid-column:1 / -1}.h-tags{grid-template-columns:repeat(4,minmax(0,1fr))}}\n.p-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;row-gap:56px}\n.p-left{grid-column:1 / span 8;display:flex;flex-direction:column;gap:72px}\n.p-item{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));column-gap:40px}\n.p-item>span{grid-column:1 / span 2}.p-item>div{grid-column:3 / span 6}\n.p-right{grid-column:10 / span 3;display:flex;flex-direction:column;gap:20px}\n.p-fact{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);column-gap:24px}\n@media (max-width:760px){.p-grid{grid-template-columns:minmax(0,1fr);column-gap:0}.p-left,.p-right{grid-column:1 / -1}.p-item,.p-fact{grid-template-columns:1fr;row-gap:8px}.p-item>span,.p-item>div{grid-column:1 / -1}.t-pause,.t-details{grid-column:1 / -1}.t-details{margin-top:24px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:20px}.p-right{order:-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:20px}.p-fact{align-content:start;align-self:start}.f-klant{grid-column:1;grid-row:1}.f-jaar{grid-column:1;grid-row:2}.f-samen{grid-column:1;grid-row:3}.f-bureau{grid-column:1;grid-row:4}.f-foto{grid-column:1;grid-row:5}.f-diensten{grid-column:2;grid-row:1 / span 4}}\n.c-meta{grid-column:9 / span 4;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr) auto;column-gap:40px;align-items:start;font-size:14px;line-height:1.3}\n@media (max-width:760px){.c-meta{grid-column:1 / -1;column-gap:12px;margin-top:16px}}\n";

export class CaseWoonmall extends Component<any, any> {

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
      P: { m0: R('m0'), m1: R('m1'), m2: R('m2'), m3: R('m3'), m4: R('m4'), m5: R('m5'), m6: R('m6'), m7: R('m7'), m8: R('m8'), m9: R('m9'), m10: R('m10'), m11: R('m11') },
      S: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => R('s' + i)),
      closeClick: (ev) => { if (this.props.onClose) { if (ev && ev.preventDefault) ev.preventDefault(); this.props.onClose(); } }
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{css}</style>
      <div style={{ width: "100%", boxSizing: "border-box", fontFamily: "'Inter Tight', 'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#F3C9D3", color: "#141414" }}>
        <section className={"o-grid"} style={{ paddingTop: "clamp(14px, 1.6vw, 20px)", paddingBottom: "clamp(24px, 3vw, 40px)", alignItems: "start" }}>
          <h1 className={"t-title"} style={{ margin: "0", fontSize: "clamp(48px, 7.4vw, 112px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9" }}>
            {"Woonmall"}
            <br />
            {"30 jaar"}
          </h1>
          <div className={"c-meta"}>
            <span>
              {"Case 05"}
            </span>
            <span>
              {"Campagne"}
            </span>
            <a href={"#werk"} onClick={v.closeClick} aria-label={"Case sluiten"} style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "10px", margin: "-10px -10px -10px 0", color: "#141414" }}>
              <svg className={"x-ic"} aria-hidden={"true"} width={"14"} height={"14"} viewBox={"0 0 16 16"}>
                <path d={"M2 2L14 14M14 2L2 14"} stroke={"currentColor"} strokeWidth={"1.5"} />
              </svg>
            </a>
          </div>
        </section>
        <section className={"o-grid"} style={{ paddingBottom: "clamp(48px, 6vw, 88px)", rowGap: "24px" }}>
          <div className={"t-title"} style={{ position: "relative", aspectRatio: "2500 / 1746", overflow: "hidden", background: "#E6B9C4" }}>
            <img src={"/work/2d184d6a1d9713af15891ce2c7603773.jpg"} alt={"De ijsbaan in Alexandrium Woonmall met de wand 30 jaar en de tekst Je kunt het ijs op"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.35) brightness(1.08)", mixBlendMode: "multiply", display: "block" }} />
          </div>
          <div className={"t-intro"}>
            <p style={{ margin: "0", fontSize: "clamp(24px, 2.2vw, 30px)", lineHeight: "1.2", letterSpacing: "-0.01em" }}>
              {"Woonmall Alexandrium in Rotterdam vierde zijn 30-jarig bestaan met een maand lang evenementen. Het hoogtepunt was de ijsbaan die 4 weken in de woonmall lag!"}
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
                  {"Alexandrium Woonmall bestond 30 jaar en vierde dat anderhalve maand lang, met elk weekend een ander event. Er lag al een overkoepelende campagnestijl. Mijn opdracht was om die door te voeren naar alle uitingen in en rond de mall."}
                </p>
              </div>
            </div>
            <div className={"p-item"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Uitdaging"}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Elk event, of 'binnenkomer', had zijn eigen uiting. Die moesten allemaal zichtbaar bij elkaar horen, en tegelijk werken op formaten die enorm uiteenliepen: van een informatiezuil tot een wand van 20 meter, van print tot digitaal."}
                </p>
              </div>
            </div>
            <div className={"p-item"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Oplossing"}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Ik heb de stijl per formaat vertaald, zodat hij op een ijsbaan van 12 bij 7 meter net zo goed werkt als op een A3-poster of een scherm. Zo kreeg elke binnenkomer een eigen uiting, maar bleef alles één campagne."}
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
                {"Alexandrium Woonmall"}
              </span>
            </div>
            <div className={"p-fact f-jaar"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Jaar"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"2026"}
              </span>
            </div>
            <div className={"p-fact f-diensten"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Diensten"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"IJsbaan"}
                <br />
                {"Muur"}
                <br />
                {"Abri"}
                <br />
                {"Posters"}
                <br />
                {"Digital stills"}
              </span>
            </div>
            <div className={"p-fact f-samen"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Samenwerking"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Gio Mariani"}
              </span>
            </div>
            <div className={"p-fact f-bureau"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Bureau"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"NOSUCH"}
              </span>
            </div>
            <div className={"p-fact f-foto"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Fotografie"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Eigen fotografie"}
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
              {"Campagnebeeld"}
            </span>
            <span className={"obj-desc"}>
              {"De binnenkomers in het abri"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ width: "100%" }}>
              <div style={{ position: "relative", aspectRatio: "1086 / 724", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m1.im} src={"/work/2abc2bd969ead52a82b0a9c5940920e8.jpg"} alt={"Abri langs de weg met de binnenkomers van de campagne"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m1.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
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
              {"Social stills"}
            </span>
            <span className={"obj-desc"}>
              {"Een still per binnenkomer, 9:16"}
            </span>
          </div>
          <div className={"social-row"}>
            <div style={{ position: "relative", aspectRatio: "9 / 16", background: "#3A3A38", overflow: "hidden" }}>
              <img ref={v.S[0].im} src={"/work/social-01-ijsbaan.jpg"} alt={"Social still: Je kunt het ijs op! Kom naar de pop-up ijsbaan bij Woonmall"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <canvas ref={v.S[0].cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
            </div>
            <div style={{ position: "relative", aspectRatio: "9 / 16", background: "#3A3A38", overflow: "hidden" }}>
              <img ref={v.S[1].im} src={"/work/social-02-rudolph.jpg"} alt={"Social still: Wij zijn jarig. Bak mee met Rudolph van Veen"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <canvas ref={v.S[1].cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
            </div>
            <div style={{ position: "relative", aspectRatio: "9 / 16", background: "#3A3A38", overflow: "hidden" }}>
              <img ref={v.S[2].im} src={"/work/social-03-bankhangconcert.jpg"} alt={"Social still: Muziek beleef je beter als je lekker zit. Kom naar het Bankhangconcert"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <canvas ref={v.S[2].cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
            </div>
            <div style={{ position: "relative", aspectRatio: "9 / 16", background: "#3A3A38", overflow: "hidden" }}>
              <img ref={v.S[3].im} src={"/work/social-04-wooncurling.jpg"} alt={"Social still: Curling is leuker in stijl. Kom Wooncurlen op onze pop-up ijsbaan"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <canvas ref={v.S[3].cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
            </div>
            <div style={{ position: "relative", aspectRatio: "9 / 16", background: "#3A3A38", overflow: "hidden" }}>
              <img ref={v.S[4].im} src={"/work/social-05-30-jarigen.jpg"} alt={"Social still: Ook 30 jaar dit jaar? Dan trakteren we. Kom je verjaardagscadeau ophalen"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <canvas ref={v.S[4].cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
            </div>
            <div style={{ position: "relative", aspectRatio: "9 / 16", background: "#3A3A38", overflow: "hidden" }}>
              <img ref={v.S[5].im} src={"/work/social-06-groenadvies.jpg"} alt={"Social still: Soms mist binnen een beetje buiten. Krijg groenadvies en een plantje voor thuis"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <canvas ref={v.S[5].cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
            </div>
            <div style={{ position: "relative", aspectRatio: "9 / 16", background: "#3A3A38", overflow: "hidden" }}>
              <img ref={v.S[6].im} src={"/work/social-07-win-30k.jpg"} alt={"Social still: Wie jarig is, trakteert. €30.000,- Stuur je kassabon in en maak kans op vele prijzen"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <canvas ref={v.S[6].cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
            </div>
            <div style={{ position: "relative", aspectRatio: "9 / 16", background: "#3A3A38", overflow: "hidden" }}>
              <img ref={v.S[7].im} src={"/work/social-30-finale.jpg"} alt={"Social still: Finale weekend. Krijg groenadvies en een plantje voor thuis"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <canvas ref={v.S[7].cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
            </div>
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"03"}
            </span>
            <span className={"obj-name"}>
              {"IJsbaan"}
            </span>
            <span className={"obj-desc"}>
              {"12 bij 7 meter"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className={"obj-row"}>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1448 / 2172", background: "#3A3A38", overflow: "hidden" }}>
                  <img ref={v.P.m5.im} src={"/work/d9f34caa347d18a4138f52ccd6f59b9c.jpg"} alt={"Bovenaanzicht van de ijsbaan met schaatsers en de tekst Je kunt het ijs op"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m5.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1086 / 724", background: "#3A3A38", overflow: "hidden" }}>
                  <img ref={v.P.m6.im} src={"/work/da47ccebf32241fdba90f0cba6922164.jpg"} alt={"De ijsbaan met de 30 jaar-wand op de achtergrond"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m6.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
            </div>
            <div style={{ width: "100%" }}>
              <div style={{ position: "relative", aspectRatio: "1192 / 659", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m7.im} src={"/work/a6d2c95aab7994472b3e098dbcf09d3c.jpg"} alt={"De ijsbaan recht van boven met schaatsers"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m7.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"04"}
            </span>
            <span className={"obj-name"}>
              {"Muur"}
            </span>
            <span className={"obj-desc"}>
              {"Een wand van 20 meter met quotes"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ width: "100%" }}>
              <div style={{ position: "relative", aspectRatio: "1086 / 724", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m8.im} src={"/work/63134fcc1d2448670bf1ccba61af705c.jpg"} alt={"Detail van de wand met quotes en illustraties"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m8.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
          </div>
        </section>
        <section className={"inset obj"}>
          <div className={"obj-head"}>
            <span className={"obj-nr"}>
              {"05"}
            </span>
            <span className={"obj-name"}>
              {"Digital stills"}
            </span>
            <span className={"obj-desc"}>
              {"Schermen en informatiezuilen in de mall"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className={"obj-row"}>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "724 / 1086", background: "#3A3A38", overflow: "hidden" }}>
                  <img ref={v.P.m9.im} src={"/work/8905c0dddd2d21abb1384702c14fbd57.jpg"} alt={"Informatiezuil met de curling-binnenkomer"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m9.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1086 / 724", background: "#3A3A38", overflow: "hidden" }}>
                  <img ref={v.P.m10.im} src={"/work/db91719c0626edc8a8499d9f0e15847d.jpg"} alt={"Informatiezuil met Je kunt het ijs op"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m10.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
            </div>
            <div style={{ width: "100%" }}>
              <div style={{ position: "relative", aspectRatio: "1086 / 724", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m11.im} src={"/work/9b0dd5e242cdc21116c890af814e85c6.jpg"} alt={"Groot scherm boven de roltrap in de mall met de pop-up ijsbaan, gratis en op 5 minuten loopafstand"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m11.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
          </div>
        </section>
      </div>
      </>
    );
  }
}
