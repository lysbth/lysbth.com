// @ts-nocheck
// Generated from the design file Case-Noordwaard.dc.html (lysbth portfolio). Edit the design, then regenerate.
'use client';

import { Component, Fragment } from 'react';


const css = "\n@keyframes x-in{from{transform:rotate(-45deg)}to{transform:rotate(0deg)}}\n.x-ic{animation:x-in 1.1s cubic-bezier(.22,1,.36,1) backwards;transition:transform .6s cubic-bezier(.22,1,.36,1)}\na[aria-label=\"Case sluiten\"]:hover .x-ic{transform:rotate(90deg)}\n\nbody{margin:0;background:#0E0E0E}\na{color:inherit}a:hover{opacity:.75}\n.inset{margin:0 clamp(12px,1.5vw,20px) clamp(12px,1.5vw,20px)}\n.o-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;padding-left:clamp(12px,1.5vw,20px);padding-right:clamp(12px,1.5vw,20px)}\n.o-c1{grid-column:1 / span 4}.o-c5{grid-column:5 / span 4}.o-c9{grid-column:9 / span 3}.o-c12{grid-column:12 / span 1}\n.o-title{grid-column:5 / span 8}\n.o-lead{grid-column:3 / span 6}\n.o-img{grid-column:1 / span 8}.o-info{grid-column:9 / span 4;margin-left:-20px}\n@media (max-width:760px){.o-grid{grid-template-columns:repeat(4,minmax(0,1fr));column-gap:12px}.o-c1{grid-column:1 / span 2}.o-c5{display:none}.o-c9{grid-column:1 / span 3}.o-c12{grid-column:4}.o-title,.o-img,.o-info,.o-lead{grid-column:1 / -1}.o-info{margin-top:24px;margin-left:0}}\n.obj{background:#0E0E0E;color:#FFFFFF;padding:20px;display:flex;flex-direction:column;gap:20px}\n.inset.obj{margin-bottom:clamp(24px,3vw,40px)}\n.obj-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr) minmax(0,8fr);column-gap:20px;font-size:14px;line-height:1.3;padding-bottom:20px}\n.obj-desc{opacity:1}\n.obj-row{display:flex;gap:20px;align-items:flex-start}\n.obj-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}\n@media (max-width:760px){.obj-row{flex-direction:column}.obj-row>div{width:100%}.obj-head{grid-template-columns:auto 1fr;row-gap:6px}.obj-desc{grid-column:1 / -1}.obj-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.h-hero{grid-column:1 / -1;position:relative;aspect-ratio:16 / 9;overflow:hidden;background:#0E0E0E}\n.h-tags{border-bottom:1px solid rgba(255,255,255,0.55);margin:0 clamp(12px,1.5vw,20px);padding-left:0 !important;padding-right:0 !important}\n.t-title{grid-column:1 / span 8}.t-intro{grid-column:9 / span 4;align-self:start}.t-pause{grid-column:3 / span 10}.t-details{grid-column:9 / span 4;align-self:end;display:flex;flex-direction:column;gap:20px}\n@media (max-width:760px){.t-title,.t-intro{grid-column:1 / -1}.h-tags{grid-template-columns:repeat(4,minmax(0,1fr))}}\n.p-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;row-gap:56px}\n.p-left{grid-column:1 / span 8;display:flex;flex-direction:column;gap:72px}\n.p-item{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));column-gap:40px}\n.p-item>span{grid-column:1 / span 2}.p-item>div{grid-column:3 / span 6}\n.p-right{grid-column:10 / span 3;display:flex;flex-direction:column;gap:20px}\n.p-fact{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);column-gap:24px}\n@media (max-width:760px){.p-grid{grid-template-columns:minmax(0,1fr);column-gap:0}.p-left,.p-right{grid-column:1 / -1}.p-item,.p-fact{grid-template-columns:1fr;row-gap:8px}.p-item>span,.p-item>div{grid-column:1 / -1}.t-pause,.t-details{grid-column:1 / -1}.t-details{margin-top:24px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:20px}.p-right{order:-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:20px}.p-fact{align-content:start;align-self:start}.f-klant{grid-column:1;grid-row:1}.f-jaar{grid-column:1;grid-row:2}.f-samen{grid-column:1;grid-row:3}.f-bureau{grid-column:1;grid-row:4}.f-foto{grid-column:1;grid-row:5}.f-diensten{grid-column:2;grid-row:1 / span 4}}\n.c-meta{grid-column:9 / span 4;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr) auto;column-gap:40px;align-items:start;font-size:14px;line-height:1.3}\n@media (max-width:760px){.c-meta{grid-column:1 / -1;column-gap:12px;margin-top:16px}}\n.obj-grid4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}\n@media (max-width:760px){.obj-grid4{grid-template-columns:repeat(2,minmax(0,1fr))}}\n";

export class CaseNoordwaard extends Component<any, any> {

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
      P: { m0: R('m0'), m1: R('m1'), m2: R('m2'), m3: R('m3'), m4: R('m4'), m5: R('m5'), m6: R('m6'), m7: R('m7'), m8: R('m8'), m9: R('m9'), m10: R('m10'), m11: R('m11'), m12: R('m12'), m13: R('m13'), m14: R('m14'), m15: R('m15'), m16: R('m16'), m17: R('m17') },
      closeClick: (ev) => { if (this.props.onClose) { if (ev && ev.preventDefault) ev.preventDefault(); this.props.onClose(); } }
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{css}</style>
      <div style={{ width: "100%", boxSizing: "border-box", fontFamily: "'Inter Tight', 'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#DBD5D5", color: "#141414" }}>
        <section className={"o-grid"} style={{ paddingTop: "clamp(14px, 1.6vw, 20px)", paddingBottom: "clamp(24px, 3vw, 40px)", alignItems: "start" }}>
          <h1 className={"t-title"} style={{ margin: "0", fontSize: "clamp(48px, 7.4vw, 112px)", fontWeight: "700", letterSpacing: "-0.045em", lineHeight: "0.9" }}>
            {"Noordwaard"}
            <br />
            {"Elektrotechniek"}
          </h1>
          <div className={"c-meta"}>
            <span>
              {"Case 03"}
            </span>
            <span>
              {"Huisstijl"}
            </span>
            <a href={"#werk"} onClick={v.closeClick} aria-label={"Case sluiten"} style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "10px", margin: "-10px -10px -10px 0", color: "#141414" }}>
              <svg className={"x-ic"} aria-hidden={"true"} width={"14"} height={"14"} viewBox={"0 0 16 16"}>
                <path d={"M2 2L14 14M14 2L2 14"} stroke={"currentColor"} strokeWidth={"1.5"} />
              </svg>
            </a>
          </div>
        </section>
        <section className={"o-grid"} style={{ paddingBottom: "clamp(48px, 6vw, 88px)", rowGap: "24px" }}>
          <div className={"t-title"} style={{ position: "relative", aspectRatio: "2500 / 1746", overflow: "hidden", background: "#CEC7C7" }}>
            <img src={"/work/65170d987eaf3d3aea91616c77141805.jpg"} alt={"Visitekaartjes van Noordwaard Elektrotechniek met het NW-logo"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.35) brightness(1.08)", mixBlendMode: "multiply", display: "block" }} />
          </div>
          <div className={"t-intro"}>
            <p style={{ margin: "0", fontSize: "clamp(24px, 2.2vw, 30px)", lineHeight: "1.2", letterSpacing: "-0.01em" }}>
              {"Een maritiem elektrotechnisch servicebedrijf kreeg een complete huisstijl, van logo tot busbelettering."}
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
                  {"Noordwaard Elektrotechniek groeide van eenmanszaak naar een bedrijf met personeel, een eigen werkplaats en bedrijfswagens. Daar was een complete branding voor nodig, helemaal vanaf nul."}
                </p>
              </div>
            </div>
            <div className={"p-item"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Uitdaging"}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Noordwaard werkt in het hogere segment van de maritieme sector, en dat moest je aan het merk zien. Tegelijk zocht ik een technische uitstraling die past bij de precisie waarmee Noordwaard werkt."}
                </p>
              </div>
            </div>
            <div className={"p-item"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Oplossing"}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Daarom heb ik alles opgebouwd vanuit een grid. Het logo is uit dat grid ontstaan, en dezelfde maatvoering bepaalt alle toepassingen: van visitekaartjes en social templates tot bedrijfskleding en de busbelettering."}
                </p>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.25", fontWeight: "400" }}>
                  {"Alles staat in een brandbook, zodat Noordwaard er zelf consequent mee verder kan."}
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
                {"Noordwaard Elektrotechniek"}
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
                {"Logo"}
                <br />
                {"Huisstijl"}
                <br />
                {"Brandbook"}
                <br />
                {"Bedrijfskleding"}
                <br />
                {"Busbelettering"}
                <br />
                {"Social templates"}
              </span>
            </div>
            <div className={"p-fact f-samen"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Rol"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Ontwerp en uitvoering, als zzp'er"}
              </span>
            </div>
            <div className={"p-fact f-bureau"}>
              <span style={{ fontSize: "14px", lineHeight: "25px" }}>
                {"Bureau"}
              </span>
              <span style={{ fontSize: "20px", lineHeight: "1.25" }}>
                {"Freelance"}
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
              {"Logo & grid"}
            </span>
            <span className={"obj-desc"}>
              {"Het logo opgebouwd uit het grid"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ width: "100%" }}>
              <div style={{ position: "relative", aspectRatio: "2376 / 1940", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m4.im} src={"/work/1bca413ad65ea5aaded276dc9a6c48be.jpg"} alt={"Het witte NW-logo over een foto van een stuurhuis"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m4.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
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
              {"Drukwerk"}
            </span>
            <span className={"obj-desc"}>
              {"Briefpapier en visitekaartjes"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className={"obj-row"}>
              <div style={{ flex: "0.7147 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1671 / 2338", background: "#0E0E0E", overflow: "hidden" }}>
                  <img ref={v.P.m7.im} src={"/work/03cbd86e6e92274ef3e47a2e534abfb5.jpg"} alt={"Gescand briefpapier van Noordwaard Elektrotechniek BV"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m7.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
                </div>
              </div>
              <div style={{ flex: "0.5689 1 0", minWidth: "0" }}>
                <div style={{ position: "relative", aspectRatio: "1330 / 2338", background: "#0E0E0E", overflow: "hidden" }}>
                  <img ref={v.P.m13.im} src={"/work/950b239505a7cdbbeb164193fde7193e.jpg"} alt={"Gescande voor- en achterkant van het visitekaartje van Jasper Droog"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <canvas ref={v.P.m13.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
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
              {"Kleding"}
            </span>
            <span className={"obj-desc"}>
              {"Shirts met logo op de borst en het grid-logo op de rug"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ width: "100%" }}>
              <div style={{ position: "relative", aspectRatio: "16 / 9", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m6.im} src={"/work/80b14c820f6e5f5211e91ccc4d76a27e.jpg"} alt={"Navy T-shirt voorkant met klein logo en achterkant met groot lijnlogo"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m6.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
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
              {"Social"}
            </span>
            <span className={"obj-desc"}>
              {"Posts in de huisstijl, zoals ze in het feed staan"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className={"obj-grid"} style={{ gap: "5px", padding: "clamp(20px, 2.8vw, 40px)", background: "#0E0E0E" }}>
              <div style={{ position: "relative", aspectRatio: "3 / 4", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m12.im} src={"/work/826cafece2383f43e6f374a1c3b1b63f.jpg"} alt={"Post 6, eerste slide van de vacaturecarrousel: meewerkend voorman elektricien"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m12.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
              <div style={{ position: "relative", aspectRatio: "3 / 4", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m11.im} src={"/work/65df959736e52325f3dfb32aae6d285b.jpg"} alt={"Post met een jacht van bovenaf op het grid"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m11.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
              <div style={{ position: "relative", aspectRatio: "3 / 4", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m10.im} src={"/work/0d764a50ece6521f18b4147a7bc1cf06.jpg"} alt={"Post met portret van Jasper Droog"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m10.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
              <div style={{ position: "relative", aspectRatio: "3 / 4", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m9.im} src={"/work/27366a82f1851869299d868f040dd692.jpg"} alt={"Post met bedrijfsbussen voor een jacht op de werf"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m9.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
              <div style={{ position: "relative", aspectRatio: "3 / 4", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m8.im} src={"/work/146fdcb77c4c5a2a031de9ad557b8f18.jpg"} alt={"Post Over ons: elektrotech voor jachten en meer"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m8.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
              <div style={{ position: "relative", aspectRatio: "3 / 4", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m1.im} src={"/work/25924e952810787c26c971c2405305e8.jpg"} alt={"Het NW-logo groot op het grid met de bedrijfsnaam"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m1.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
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
              {"Busbelettering"}
            </span>
            <span className={"obj-desc"}>
              {"De huisstijl op de weg"}
            </span>
          </div>
          <div className={"obj-row"}>
            <div style={{ flex: "2 1 0", minWidth: "0" }}>
              <div style={{ position: "relative", aspectRatio: "2 / 3", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m16.im} src={"/work/9c6a48d1df90bcf2374617036cd43973.jpg"} alt={"Zijkant van de bedrijfswagen met het grote NW-logo en de diensten"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m16.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
            <div style={{ flex: "4.5 1 0", minWidth: "0" }}>
              <div style={{ position: "relative", aspectRatio: "3 / 2", background: "#3A3A38", overflow: "hidden" }}>
                <img ref={v.P.m17.im} src={"/work/99e6295fe16fd089531bfe0a17d1e2f7.jpg"} alt={"Achterdeuren van de bedrijfswagen met logo en bedrijfsnaam"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <canvas ref={v.P.m17.cv} aria-hidden={"true"} style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", transition: "opacity .25s" }} />
              </div>
            </div>
          </div>
        </section>
      </div>
      </>
    );
  }
}
