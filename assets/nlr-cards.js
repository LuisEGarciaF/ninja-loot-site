// Ninja Looter Report site: the v0.3.0 trading card, holo foil and card hand.
// Ported from the addon's HTML lookalike (Releases/NinjaLooterReport/holo-src/template.html),
// which mirrors Popup.lua: same textures, alphas, easing, HoloApply/HoloTick maths, FanGeometry,
// SlotPose/CentrePose and hover/click behaviour. ADD blend ~= mix-blend-mode: plus-lighter.
(() => {
"use strict";
const { HOLO_PATTERNS, HOLO_STRENGTH } = window.NLR_HOLO;
const BASE = ((document.currentScript && document.currentScript.src) || location.href).replace(/[^/]*$/, "");
const TEXF = { beams:"beams", diag:"diagonal", glitter:"glitter", noise:"noise", glare:"glare", scan:"scan",
  sunpillar:"sunpillar", crisscross:"crisscross", cosmos:"cosmos", etched:"etched", pastel:"pastel",
  spectrum:"spectrum", brushed:"brushed", shiny:"shiny", sunburst:"sunburst", ice:"ice", ripple:"ripple",
  plasma:"plasma", scales:"scales", aurora:"aurora", stars:"stars",
  refractor:"refractor", prizm:"prizm", mosaic:"mosaic", honeycomb:"honeycomb", xfractor:"xfractor", confetti:"confetti", lightning:"lightning", lava:"lava", frost:"frost", arcane:"arcane", fel:"fel", constellation:"constellation",
  halftone:"halftone", chevron:"chevron", bubbles:"bubbles", galaxy:"galaxy", kaleidoscope:"kaleidoscope", circuit:"circuit",
  tartan:"tartan", waves:"waves", embers:"embers", holy:"holy", nature:"nature", shadow:"shadow", snowflake:"snowflake",
  runes:"runes", dragonscale:"dragonscale", sakura:"sakura", nebula:"nebula", topo:"topo", diamond:"diamond", storm:"storm",
  blood:"blood", void:"void", goldleaf:"goldleaf", prism:"prism", sunset:"sunset", starburst:"starburst", polka:"polka",
  lattice:"lattice", fireworks:"fireworks", ocean:"ocean", pixel:"pixel", feathers:"feathers", web:"web", crystal:"crystal",
  sandstorm:"sandstorm", rainbowarc:"rainbowarc",
  opal:"opal", moonlight:"moonlight", thorns:"thorns", quicksilver:"quicksilver", stainedglass:"stainedglass", comet:"comet", eclipse:"eclipse", bamboo:"bamboo", coins:"coins", dewdrops:"dewdrops", argyle:"argyle", rift:"rift" };
const texURL = k => `${BASE}tex/holo-${TEXF[k]}.webp`;
const iconURL = k => `${BASE}icons/${k}.jpg`;
const handURL = k => `${BASE}tex/hand-card-${k}.webp`;
const portURL = k => `${BASE}portraits/${k}.png`;
const RM = matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => RM.matches;

// ---- values ported from the Lua ---------------------------------------------------
const RARITY = {   // Util.lua NLR.RARITY
  common:    { label:"COMMON",    color:[0.62,0.62,0.62], foil:0 },
  uncommon:  { label:"UNCOMMON",  color:[0.12,1.00,0.00], foil:0 },
  rare:      { label:"RARE",      color:[0.00,0.44,0.87], foil:1 },
  epic:      { label:"EPIC",      color:[0.64,0.21,0.93], foil:2 },
  legendary: { label:"LEGENDARY", color:[1.00,0.50,0.00], foil:3 },
};
const CLASS_RGB = { PRIEST:[1,1,1], MAGE:[.41,.80,.94], ROGUE:[1,.96,.41], PALADIN:[.96,.55,.73],
  WARLOCK:[.58,.51,.79], WARRIOR:[.78,.61,.43] };
const QUALITY = ["#9d9d9d","#ffffff","#1eff00","#0070dd","#a335ee","#ff8000"];
const ART_H = 250, HOLO_TICK = 1/45, HOLO_PARALLAX = 6, HOLO_INFO_MAX = 0.12;

const hex = c => "#" + c.slice(0,3).map(v => Math.round(v*255).toString(16).padStart(2,"0")).join("");
const rgba = (c,a) => `rgba(${Math.round(c[0]*255)},${Math.round(c[1]*255)},${Math.round(c[2]*255)},${a})`;
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[ch]));
const rad = d => d * Math.PI / 180;

// Popup.lua FoilHash / PatternIndexFor (0-based here)
function foilHash(str) {
  let h = 5381;
  for (const ch of new TextEncoder().encode(str)) h = (h * 31 + ch) % 2147483647;
  return (h * 48271) % 2147483647;
}
const patternFor = key => foilHash(key) % HOLO_PATTERNS.length;

// vertex colour (SetVertexColor) == per-channel multiply, done with one shared SVG filter per colour
let defs = null; const filterIds = {};
function tintFilter(col) {
  if (col.every(v => Math.abs(v - 1) < 1e-3)) return "";
  const key = col.map(v => v.toFixed(3)).join("_");
  if (!filterIds[key]) {
    if (!defs) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("width", "0"); svg.setAttribute("height", "0"); svg.setAttribute("aria-hidden", "true");
      svg.style.position = "absolute";
      defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
      svg.appendChild(defs); document.body.appendChild(svg);
    }
    const id = "nlrT" + Object.keys(filterIds).length;
    defs.insertAdjacentHTML("beforeend", `<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${col[0]} 0 0 0 0  0 ${col[1]} 0 0 0  0 0 ${col[2]} 0 0  0 0 0 1 0"/></filter>`);
    filterIds[key] = `url(#${id})`;
  }
  return filterIds[key];
}

// ---- holo layers (HoloBuild / HoloApply) ------------------------------------------
// split: y where the art zone ends and the info zone starts (null = one art zone)
function buildHolo(holoEl, recipe, tier, W, H, split, mini) {
  holoEl.textContent = "";
  const tc = RARITY[tier].color, strength = HOLO_STRENGTH[tier];
  const specs = mini ? recipe.layers.filter(l => !l.hoverOnly).slice(0, 2) : recipe.layers;
  const zones = split == null ? [{ zone:"art", x:0, y:0, w:W, h:H }]
    : [{ zone:"art", x:0, y:0, w:W, h:split }, { zone:"info", x:0, y:split, w:W, h:H - split }];
  return specs.map(spec => {
    const m = spec.tint || 0, base = spec.color || [1,1,1];
    const col = [0,1,2].map(j => base[j] + (tc[j] - base[j]) * m);
    const filter = tintFilter(col);
    const k = spec.glare ? (0.55 + 0.45 * strength) : strength;
    return { spec, zones: zones.map(z => {
      const el = document.createElement("div"); el.className = "nc-zone";
      Object.assign(el.style, { left:z.x+"px", top:z.y+"px", width:z.w+"px", height:z.h+"px" });
      const tx = document.createElement("div"); tx.className = "nc-tex";
      Object.assign(tx.style, { left:-z.x+"px", top:-z.y+"px", width:W+"px", height:H+"px",
        backgroundImage:`url(${texURL(spec.tex)})`, backgroundRepeat: spec.tile ? "repeat" : "no-repeat" });
      if (filter) tx.style.filter = filter;
      if (spec.flip) tx.style.transform = "scaleX(-1)";
      el.appendChild(tx); holoEl.appendChild(el);
      return { el, tx, alpha:(spec[z.zone] || 0) * k, max: z.zone === "info" ? HOLO_INFO_MAX : 1 };
    }) };
  });
}
function applyHolo(layers, recipe, W, H, px, py, s) {
  const dx = px - .5, dy = py - .5, fromCenter = Math.min(1, Math.hypot(dx, dy) / 0.7071);
  for (const L of layers) {
    const sp = L.spec;
    let su, sv, ou, ov;
    if (sp.glare) { su = W/sp.size; sv = H/sp.size; ou = .5 - px*su; ov = .5 - py*sv; }
    else if (sp.tile) { su = W/sp.tile; sv = H/sp.tile; ou = 1 + dx*(sp.tu||0); ov = 1 + dy*(sp.tv||0); }
    else { su = sp.su; sv = sp.sv; ou = (1-su)/2 + dx*(sp.tu||0); ov = (1-sv)/2 + dy*(sp.tv||0); }
    // flip = mirrored texture with the same texcoord window: sample the original's mirrored window, then mirror the layer
    if (sp.flip) ou = sp.tile ? -ou - su : 1 - ou - su;
    const k = sp.hoverOnly ? s : (recipe.rest + (1 - recipe.rest) * s) * (1 + 0.35 * fromCenter * s);
    const bw = W/su, bh = H/sv;
    for (const z of L.zones) {
      z.tx.style.backgroundSize = `${bw}px ${bh}px`;
      z.tx.style.backgroundPosition = `${-ou*bw}px ${-ov*bh}px`;
      z.el.style.opacity = Math.min(z.max, z.alpha * k);
    }
  }
}
// HoloTick: eases the light toward the cursor (or back to rest), only while something moves
function holoDriver(onApply, rest) {
  rest = rest || { x:.5, y:.5, s:0 };
  const st = { x:rest.x, y:rest.y, s:rest.s, tx:.5, ty:.5, hovering:false, acc:0, last:0, running:false };
  function tick(now) {
    if (!st.running) return;
    const el = st.last ? (now - st.last)/1000 : HOLO_TICK; st.last = now; st.acc += el;
    if (st.acc >= HOLO_TICK) {
      const dt = Math.min(st.acc, 0.1); st.acc = 0;
      const tx = st.hovering ? st.tx : rest.x, ty = st.hovering ? st.ty : rest.y, ts = st.hovering ? 1 : rest.s;
      const k = 1 - Math.exp(-dt * (st.hovering ? 14 : 7));
      st.x += (tx-st.x)*k; st.y += (ty-st.y)*k; st.s += (ts-st.s)*k;
      if (!st.hovering && Math.abs(tx-st.x) < .003 && Math.abs(ty-st.y) < .003 && Math.abs(ts-st.s) < .01) {
        st.x = rest.x; st.y = rest.y; st.s = rest.s; onApply(st); st.running = false; st.last = 0; return;
      }
      onApply(st);
    }
    requestAnimationFrame(tick);
  }
  st.start = () => { if (st.running || reduced()) return; st.running = true; st.last = 0; requestAnimationFrame(tick); };
  st.bind = target => {
    const point = e => {
      if (reduced()) return;
      const r = target.getBoundingClientRect();
      st.tx = Math.max(0, Math.min(1, (e.clientX - r.left)/r.width));
      st.ty = Math.max(0, Math.min(1, (e.clientY - r.top)/r.height));
      st.hovering = true; st.start();
    };
    const leave = () => { st.hovering = false; st.start(); };
    target.addEventListener("pointermove", point);
    target.addEventListener("pointerdown", point);
    target.addEventListener("pointerleave", leave);
    target.addEventListener("pointercancel", leave);
    target.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") leave(); });
  };
  return st;
}

// ---- the card (Popup.lua Build/Refresh: no outer chrome; the card is the window) ----
let uidN = 0;
function modelSVG(cc) {   // stand-in for the live 3D PlayerModel: a hooded robe in the class colour
  const u = ++uidN, d = cc.map(v => v*0.38), m = cc.map(v => v*0.66), l = cc.map(v => v*0.9);
  return `<svg class="nc-model" viewBox="0 0 120 190" aria-hidden="true">
    <defs><linearGradient id="ncR${u}" x1="0" x2="1"><stop offset="0" stop-color="${hex(d)}"/><stop offset=".5" stop-color="${hex(m)}"/><stop offset="1" stop-color="${hex(d)}"/></linearGradient>
    <radialGradient id="ncF${u}"><stop offset="0" stop-color="#040308"/><stop offset="1" stop-color="#110d1c"/></radialGradient></defs>
    <path d="M32 60 16 184h88L88 60z" fill="#120e1c"/>
    <path d="M39 58c-8 32-12 82-16 126h74c-4-44-8-94-16-126z" fill="url(#ncR${u})"/>
    <path d="M55 96 51 184h18l-4-88z" fill="${hex(l)}" opacity=".45"/>
    <path d="M37 92q23 7 46 0l1 8q-24 7-48 0z" fill="#0c0a12"/><rect x="55" y="93" width="10" height="9" rx="2" fill="#ff8a3d"/>
    <path d="M37 62c-12 18-16 42-12 62h10c0-20 4-38 10-52z" fill="${hex(m)}"/>
    <path d="M83 62c12 18 16 42 12 62H85c0-20-4-38-10-52z" fill="${hex(m)}"/>
    <circle cx="30" cy="127" r="5" fill="#8a7a8c"/><circle cx="90" cy="127" r="5" fill="#8a7a8c"/>
    <path d="M26 68 17 44l19 13 4-9 9 14z" fill="${hex(l)}"/><path d="M94 68l9-24-19 13-4-9-9 14z" fill="${hex(l)}"/>
    <path d="M60 9C44 13 36 30 37 48c1 12 9 20 23 22 14-2 22-10 23-22 1-18-7-35-23-39z" fill="${hex(m)}"/>
    <path d="M60 22c-10 2-15 12-14 24 1 10 7 16 14 16s13-6 14-16c1-12-4-22-14-24z" fill="url(#ncF${u})"/>
    <ellipse cx="54.5" cy="44" rx="3.2" ry="1.7" fill="#ffb36b"/><ellipse cx="65.5" cy="44" rx="3.2" ry="1.7" fill="#ffb36b"/>
  </svg>`;
}
function xIcon() {
  return `<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7m0-7l-7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
}
function announceLine(d) { return `[Party] [You]: ${d.name} is a dirty ninja looter`; }   // Core.lua default ninjaLines[1]
function whisperLine(d) {   // Core.lua default whisperLine
  return `To [${d.name}]: Hey, you rolled Need on [${d.item}] but it's ${d.reason}. Could you pass it to someone who can use it?`;
}

function makeCard(container, data, opts = {}) {
  const t = RARITY[data.tier], tc = t.color, cc = CLASS_RGB[data.cls];
  const artA = [cc[0]*0.30+0.04, cc[1]*0.30+0.06, cc[2]*0.30+0.08];
  const pi = data.pattern != null ? data.pattern : patternFor(data.key || data.name);
  const recipe = HOLO_PATTERNS[pi];
  const win = document.createElement("div");
  const staged = data.model || data.pt;   // model or 2D portrait: stage + small bottom-right item icon (v0.3.1 SetHero)
  win.className = "nc" + (staged ? " nc-hasmodel" : "") + (opts.outline ? " nc-outline" : "");
  win.dataset.pattern = recipe.key;
  const rows = (data.rows || []).map(r => `<div class="nc-row"><span style="color:${r[1]}">${esc(r[0])}</span>${r[2] ? `<span style="color:${r[1]}">${esc(r[2])}</span>` : ""}</div>`).join("");
  win.innerHTML = `
    <div class="nc-card" style="border-color:${hex(tc)}">
      <div class="nc-art" style="background:linear-gradient(90deg,${hex(artA)},#0d0d12)">
        <div class="nc-stage">
          ${staged ? `<div class="nc-floor" style="background:radial-gradient(ellipse, ${rgba(tc,.35)}, transparent 70%)"></div>` : ""}
          ${data.model ? modelSVG(cc) : data.pt ? `<div class="nc-hport" style="background:${hex(cc)}"><img src="${portURL(data.pt)}" alt="" width="128" height="128" decoding="async"></div>` : ""}
          <div class="nc-iconglow" style="background:radial-gradient(circle, ${rgba(tc,.55)} 0%, ${rgba(tc,.18)} 40%, transparent 70%)"></div>
          <div class="nc-iconframe" style="border-color:${rgba(tc,.95)}"><img src="${iconURL(data.icon)}" alt="" width="56" height="56" decoding="async"></div>
        </div>
        ${staged ? `<div class="nc-ribbon"></div>` : ""}
        <div class="nc-portrait" style="background:${hex(cc)}"><img src="${iconURL("classicon_" + data.cls.toLowerCase())}" alt="" width="38" height="38" decoding="async"></div>
        <div class="nc-pill" style="border-color:${rgba(tc,.30)}"><button type="button" class="nc-x" aria-label="Close the card">${xIcon()}</button></div>
      </div>
      <div class="nc-desc" style="border-color:${rgba(tc,.35)}">
        <div class="nc-name" style="color:${hex(cc)}">${esc(data.name)}</div>
        <div class="nc-badge" style="color:${hex(tc)};border-color:${rgba(tc,.55)};background:${rgba(tc,.14)}"><span class="nc-gem" style="background:${hex(tc)}"></span>${t.label}</div>
        <div class="nc-iname" style="color:${QUALITY[data.q]}">${esc(data.item)}</div>
        <div class="nc-isub">${esc(data.sub)}</div>
        <div class="nc-reason">ROLLED NEED  ·  ${esc(data.reason.toUpperCase())}</div>
        <div class="nc-stats">NINJA x${data.n}   ·   LV ${data.lv} · ${esc(data.zone)} · ${data.date || "Dec 04"}</div>
        ${rows ? `<div class="nc-divider" style="background:${rgba(tc,.25)}"></div><div class="nc-dlabel">ITEM DESCRIPTION</div>${rows}` : ""}
        <div class="nc-actdiv" style="background:${rgba(tc,.25)}"></div>
        <div class="nc-btns"><button type="button" class="nc-btn nc-primary">Announce</button><button type="button" class="nc-btn nc-ghost">Whisper ${esc(data.name)}</button></div>
      </div>
      <div class="nc-foil"><div class="nc-wash" style="background:${rgba(tc, 0.10 + 0.03*(Math.max(1,t.foil)-1))}"></div><div class="nc-holo"></div></div>
    </div>`;
  container.appendChild(win);
  const card = win.querySelector(".nc-card"), holoEl = win.querySelector(".nc-holo"), foil = win.querySelector(".nc-foil");
  const stage = win.querySelector(".nc-stage"), art = win.querySelector(".nc-art");
  const chat = opts.chat;
  const say = s => { if (chat) chat.textContent = s; };
  const done = (b, label) => { b.textContent = label; b.classList.add("nc-done"); b.disabled = true; };
  win.querySelector(".nc-primary").onclick = e => { say(announceLine(data)); done(e.currentTarget, "Announced"); };
  win.querySelector(".nc-ghost").onclick = e => { say(whisperLine(data)); done(e.currentTarget, "Whispered"); };
  win.querySelector(".nc-x").onclick = e => { e.stopPropagation(); if (opts.onClose) opts.onClose(); };

  let W = 0, H = 0, layers = [];
  function measure() {
    W = card.offsetWidth; H = card.offsetHeight;
    const split = art.offsetTop + art.offsetHeight + 4;   // HoloShape: art zone above, info zone below
    layers = buildHolo(holoEl, recipe, data.tier, W, H, split, false);
    apply(drv);
  }
  function apply(st) {
    applyHolo(layers, recipe, W, H, st.x, st.y, st.s);
    if (!reduced()) {   // HoloParallax: the hero stage shifts opposite to the cursor
      const ox = -(st.x - .5)*2*HOLO_PARALLAX, oy = -(st.y - .5)*2*HOLO_PARALLAX;
      stage.style.transform = `translate(${ox.toFixed(2)}px, ${oy.toFixed(2)}px)`;
    }
  }
  const drv = holoDriver(apply);
  drv.bind(card);
  measure();

  function intro() {   // PlayFoil: sweep once (never loops), then wash + holo fade in
    const wash = foil.querySelector(".nc-wash");
    foil.querySelectorAll(".nc-band").forEach(b => b.remove());
    if (reduced() || !card.animate) { wash.style.opacity = 1; holoEl.style.opacity = 1; return; }
    const count = Math.max(1, t.foil), w = Math.max(90, W*0.45);
    let sweepMid = 0;
    for (let i = 1; i <= count; i++) {
      const base = 0.14 + i*0.06, dur = 0.9 + i*0.15, delay = (i-1)*0.12;
      sweepMid = delay + dur*0.5;
      const b = document.createElement("div"); b.className = "nc-band";
      Object.assign(b.style, { width:w+"px", left:(-w)+"px",
        background:`linear-gradient(90deg, ${rgba(tc,0)}, ${rgba(tc,base)} 50%, ${rgba(tc,0)})` });
      foil.insertBefore(b, foil.firstChild);
      b.animate([{ transform:"translateX(0)" }, { transform:`translateX(${W+w}px)` }],
        { duration:dur*1000, delay:(opts.introDelay||0) + delay*1000, easing:"ease-in-out", fill:"forwards" }).onfinish = () => b.remove();
    }
    for (const el of [wash, holoEl]) {
      el.getAnimations().forEach(a => a.cancel());
      el.animate([{ opacity:0 }, { opacity:1 }], { duration:450, delay:(opts.introDelay||0) + sweepMid*1000, easing:"ease-out", fill:"forwards" });
    }
  }
  function settle() { foil.querySelector(".nc-wash").style.opacity = 1; holoEl.style.opacity = 1; }
  return { win, card, intro, settle, measure, recipe, pi };
}

// ---- the hand (Popup.lua FAN_* / HAND_*, FanGeometry, SlotPose, CentrePose, LayoutHand) ----
const CARD_W = 344, FAN_W = 316, FAN_H = 440, FAN_ANGLE = [12, 24], FAN_RADIUS = 760, FAN_SINK = 16, HAND_TEX_PAD = 1/64;
// v0.4.3 full-detail side cards: the centre card's layout scaled by FAN_S (Popup.lua FL table)
const FAN_ART = [9, 9, 307, 231], FAN_INFO = [11, 238, 305, 433], FAN_S = 298/336;
const HERO_PORTRAIT = 128, HERO_RING = 4, HERO_Y = 8;
const FL = {
  INFO_TOP: 12, LABEL_SIZE: 10, PILL_H: 20, PILL_A: 0.35, TEXT_W: CARD_W - 32, DESC_MAX: 10, FOIL_IN: 7,
  TEXT: [ { key:"name", size:21, gap:6, h:24 }, { key:"pill", gap:8, h:20 }, { key:"itemName", size:15, gap:4, h:18 },
          { key:"itemSub", size:11, gap:4, h:14 }, { key:"reason", size:11, gap:6, h:14 }, { key:"stats", size:11, gap:10, h:14 } ],
};
FL.DESC_BOTTOM = (FAN_INFO[3] - FAN_INFO[1]) / FAN_S - 6;
const HAND_DIM = [0.80, 0.68], HAND_LIFT = 14, HAND_MOVE_T = 0.22, HAND_FADE_T = 0.10, HAND_HOVER_T = 0.12;
const fanMeasure = document.createElement("canvas").getContext("2d");
const fanTextW = (txt, size, weight) => { fanMeasure.font = `${weight || 400} ${size}px Archivo, system-ui, sans-serif`; return fanMeasure.measureText(txt).width; };
const HAND_SLOTS = [[1, 1], [1, -1], [2, 1], [2, -1]];   // inner right, inner left, outer right, outer left

function fanGeometry(depth, cardH) {
  const R = FAN_RADIUS, H2 = FAN_H/2, cTop = -(R + H2) - FAN_SINK;
  let minX = -CARD_W/2, maxX = CARD_W/2, minY = cTop, maxY = cTop + cardH;
  for (let d = 1; d <= depth; d++) {
    const c = Math.cos(rad(FAN_ANGLE[d-1])), s = Math.sin(rad(FAN_ANGLE[d-1]));
    const hw = (FAN_W*c + FAN_H*s)/2, hh = (FAN_W*s + FAN_H*c)/2;
    for (const lift of [0, HAND_LIFT]) {
      const x = (R+lift)*s, y = -(R+lift)*c;
      minX = Math.min(minX, -x-hw); maxX = Math.max(maxX, x+hw); minY = Math.min(minY, y-hh); maxY = Math.max(maxY, y+hh);
    }
  }
  minX = Math.floor(minX); maxX = Math.ceil(maxX); minY = Math.floor(minY); maxY = Math.ceil(maxY);
  return { w:maxX-minX, h:maxY-minY, ext:-CARD_W/2-minX, top:cTop-minY, px:-minX, py:-minY };
}
const slotPose = (depth, side, g) => { const a = side*FAN_ANGLE[depth-1];
  return { a, x: g.px + FAN_RADIUS*Math.sin(rad(a)), y: g.py - FAN_RADIUS*Math.cos(rad(a)), k:1, lit:HAND_DIM[depth-1], al:1 }; };
const centrePose = g => { const k = CARD_W/FAN_W;
  return { a:0, x:g.px, y:g.py - FAN_RADIUS - FAN_H/2 - FAN_SINK + FAN_H*k/2, k, lit:1, al:1 }; };

function makeHand(stageEl, allRecords, opts = {}) {
  const handEl = document.createElement("div"); handEl.className = "nh-hand";
  stageEl.appendChild(handEl);
  const chat = opts.chat;
  let records = allRecords.slice(), selIdx = 0, geom = null, centre = null, centreName = null, ghost = null, lastKey = null;
  let maxCards = 5, closed = false;
  const minis = [];
  // tween driver (TweenTick): ease-out cubic, runs only while something moves
  const tweens = new Map(); let raf = 0, lastT = 0; const FADE = {};   // tween target for the ghost cross-fade
  function tick(now) {
    const dt = lastT ? (now - lastT)/1000 : 0; lastT = now;
    const fin = [];
    for (const [obj, tw] of tweens) {
      tw.t += dt; const q = Math.min(1, tw.t/tw.dur), e = 1 - Math.pow(1-q, 3), cur = {};
      for (const k in tw.to) { const a = tw.from[k] ?? tw.to[k]; cur[k] = a + (tw.to[k]-a)*e; }
      obj.pose = cur; tw.apply(obj, cur);
      if (q >= 1) { tweens.delete(obj); if (tw.done) fin.push(tw.done); }
    }
    fin.forEach(fn => fn());
    if (tweens.size) raf = requestAnimationFrame(tick); else { raf = 0; lastT = 0; }
  }
  function moveTo(obj, to, dur, apply, from, done) {
    from = from || obj.pose;
    if (!dur || !from || reduced()) { tweens.delete(obj); obj.pose = to; apply(obj, to); if (done) done(); return; }
    tweens.set(obj, { from, to, t:0, dur, apply, done }); obj.pose = from; apply(obj, from);
    if (!raf) { lastT = 0; raf = requestAnimationFrame(tick); }
  }
  function poseFan(el, p) {   // PoseFanCard
    el.style.left = (p.x - FAN_W/2) + "px"; el.style.top = (p.y - FAN_H/2) + "px";
    el.style.transform = `rotate(${p.a}deg) scale(${p.k})`;
    el.style.filter = `brightness(${p.lit})`;
    el.style.opacity = p.al == null ? 1 : p.al;
  }
  // BuildFanCard + DrawFanCard (v0.4.3): the centre card scaled by FAN_S on the baked body/frame textures:
  // portrait centred in the art (or the big item icon), item icon on the art's OUTER bottom corner, the full
  // info box (name, rarity badge, item, slot/type/iLvl, Need reason, tally line, ITEM DESCRIPTION rows cut
  // whole at the box bottom) and the record's own foil at rest. The whole element is rotated, text included.
  function fanCard(r, mirror) {
    const t = RARITY[r.tier], tc = t.color, cc = CLASS_RGB[r.cls], S = FAN_S;
    const recipe = HOLO_PATTERNS[patternFor(r.key || r.name)], strength = HOLO_STRENGTH[r.tier];
    const el = document.createElement("div"); el.className = "nh-fan"; el.setAttribute("aria-hidden", "true");
    el.dataset.pattern = recipe.key;
    const pad = HAND_TEX_PAD/(1 - 2*HAND_TEX_PAD), iw = FAN_W*(1 + 2*pad), ih = FAN_H*(1 + 2*pad);
    const img = (k, extra) => `<img class="nh-tex" src="${handURL(k)}" alt="" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}" style="left:${-FAN_W*pad}px;top:${-FAN_H*pad}px;width:${iw}px;height:${ih}px;${extra}">`;
    const box = (x, y, w, h, cls, css) => `<div class="${cls}" style="left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;${css}"></div>`;
    const ax = (FAN_ART[0]+FAN_ART[2])/2, ay = (FAN_ART[1]+FAN_ART[3])/2;
    const port = !!r.pt, sx = mirror ? -1 : 1;
    const hero = [ax, ay - HERO_Y*S, HERO_PORTRAIT*S, HERO_RING*S];                          // FL.HERO
    const ic = port ? [FAN_ART[2] - 35*S, FAN_ART[3] - 35*S, 54*S] : [ax, ay - 4*S, 96*S];   // FL.ICON / FL.ICON_BIG
    const ix = FAN_W/2 + sx*(ic[0] - FAN_W/2), iy = ic[1], rim = ic[2], isz = ic[2] - 4*S;
    const gs = port ? 86*S : rim*1.9, ff = tintFilter(tc);
    let html = img("body", "") +
      box(ax, ay, 230, 230, "nh-glow", `background:radial-gradient(circle, ${rgba(cc,.30)}, transparent 70%)`) +
      box(ix, iy, gs, gs, "nh-glow", `background:radial-gradient(circle, ${rgba(tc,.55)}, transparent 70%)`);
    if (port) {
      const pr = hero[2] + 2*hero[3];
      html += box(hero[0], hero[1], pr, pr, "nh-disc", `background:${hex(cc)}`) +
        `<img class="nh-port" src="${portURL(r.pt)}" alt="" width="${Math.round(hero[2])}" height="${Math.round(hero[2])}" style="left:${hero[0]-hero[2]/2}px;top:${hero[1]-hero[2]/2}px;width:${hero[2]}px;height:${hero[2]}px">`;
    }
    html += box(ix, iy, rim, rim, "nh-disc nh-rim", `background:${rgba(tc,.95)}`) +
      `<img class="nh-icon" src="${iconURL(r.icon)}" alt="" width="${Math.round(isz)}" height="${Math.round(isz)}" style="left:${ix-isz/2}px;top:${iy-isz/2}px;width:${isz}px;height:${isz}px">` +
      img("frame", ff ? `filter:${ff};` : "");
    // foil at rest (HoloApply with s = 0): art zone above FAN_INFO top - 4, info zone below (capped)
    const IN = FL.FOIL_IN, x0 = IN, x1 = FAN_W - IN, split = FAN_INFO[1] - 4;
    for (const sp of recipe.layers) {
      if (sp.hoverOnly) continue;
      const k = sp.glare ? (0.55 + 0.45*strength) : strength;
      const m = sp.tint || 0, base = sp.color || [1,1,1], filter = tintFilter([0,1,2].map(j => base[j] + (tc[j]-base[j])*m));
      let su, sv, ou, ov;
      if (sp.tile) { su = FAN_W/(sp.tile*S); sv = FAN_H/(sp.tile*S); ou = 1; ov = 1; }
      else { su = sp.su; sv = sp.sv; ou = (1-su)/2; ov = (1-sv)/2; }
      const bw = FAN_W/su, bh = FAN_H/sv;
      for (const [zone, y0, y1, cap] of [["art", IN, split, 1], ["info", split, FAN_H - IN, HOLO_INFO_MAX]]) {
        const a = Math.min(cap, (sp[zone] || 0) * k * recipe.rest);
        if (a <= 0.002) continue;
        html += `<div class="nh-foil" style="left:${x0}px;top:${y0}px;width:${x1-x0}px;height:${y1-y0}px;opacity:${a.toFixed(3)};` +
          `background-image:url(${texURL(sp.tex)});background-repeat:${sp.tile ? "repeat" : "no-repeat"};` +
          `background-size:${bw}px ${bh}px;background-position:${-ou*bw - x0}px ${-ov*bh - y0}px;` +
          `${sp.flip ? "transform:scaleX(-1);" : ""}${filter ? `filter:${filter};` : ""}"></div>`;
      }
    }
    // info box: FL.TEXT flow in centre-card px from the info box top, times FAN_S
    const top0 = FAN_INFO[1], cx = FAN_W/2, tw = FL.TEXT_W*S;
    const text = (x, y, w, h, size, color, s, cls, css) =>
      `<div class="nh-text${cls ? " " + cls : ""}" style="left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;font-size:${size}px;line-height:${h}px;color:${color};${css || ""}">${esc(s)}</div>`;
    const lines = { name:[hex(cc), r.name, "nh-b"], itemName:[QUALITY[r.q], r.item, "nh-b"], itemSub:["#9494a8", r.sub],
      reason:["#ff8a3d", `ROLLED NEED  ·  ${r.reason.toUpperCase()}`], stats:["#9494a8", `NINJA x${r.n}   ·   LV ${r.lv} · ${r.zone} · ${r.date || "Dec 04"}`] };
    let y = FL.INFO_TOP;
    for (const L of FL.TEXT) {
      const cy = top0 + (y + L.h/2)*S, h = L.h*S;
      if (L.key === "pill") {   // rarity badge: fill + gem + label
        const fs = 10.5*S, lw = fanTextW(t.label, fs, 700) + t.label.length*0.06*fs, pw = 25*S + lw, left = cx - pw/2;
        html += box(cx, cy, pw, h, "nh-pill", `background:${rgba(tc,.14)};border:1px solid ${rgba(tc,.55)}`) +
          box(left + 12*S, cy, 10*S, 10*S, "nh-gem", `background:${hex(tc)}`) +
          text(left + 19*S + lw/2, cy, lw + 2, h, fs, hex(tc), t.label, "nh-b nh-lbl");
      } else {
        const [color, s, cls] = lines[L.key];
        html += text(cx, cy, tw, h, L.size*S, color, s, cls);
      }
      y += L.h + L.gap;
    }
    const rows = (r.rows || []).slice(0, FL.DESC_MAX), lh = 15, rowGap = 3;
    const divY = y, labelY = divY + 8, firstRow = labelY + FL.LABEL_SIZE + 2 + 8;
    if (rows.length && firstRow + lh <= FL.DESC_BOTTOM) {   // divider + label only when a row fits under them
      html += box(cx, top0 + divY*S, tw, Math.max(1, S), "nh-line", `background:${rgba(tc,.25)}`) +
        `<div class="nh-text nh-lbl" style="left:${cx - tw/2 + 10*S}px;top:${top0 + labelY*S}px;width:${tw}px;height:${12*S}px;font-size:${FL.LABEL_SIZE*S}px;line-height:${12*S}px;color:#9494a8;text-align:left">ITEM DESCRIPTION</div>`;
      let ry = firstRow;
      const cw = (FL.TEXT_W - 20), fs = 12*S;
      for (const row of rows) {
        const rw = row[2] ? fanTextW(row[2], 12) : 0, lw = row[2] ? Math.max(40, cw - rw - 8) : cw;
        const n = row[2] ? 1 : Math.min(3, Math.ceil(fanTextW(row[0], 12) / lw));
        const h = lh*n;
        if (ry + h > FL.DESC_BOTTOM) break;   // whole rows only
        const lx = cx - tw/2 + 10*S, top = top0 + ry*S;
        html += `<div class="nh-text nh-row" style="left:${lx}px;top:${top}px;width:${lw*S}px;height:${h*S}px;font-size:${fs}px;line-height:${lh*S}px;color:${row[1]};white-space:${n > 1 ? "normal" : "nowrap"}">${esc(row[0])}</div>`;
        if (row[2]) html += `<div class="nh-text nh-row" style="left:${cx + tw/2 - 10*S - (rw + 2)*S}px;top:${top}px;width:${(rw + 2)*S}px;height:${h*S}px;font-size:${fs}px;line-height:${lh*S}px;color:${row[1]};text-align:right">${esc(row[2])}</div>`;
        ry += h + rowGap;
      }
    }
    el.innerHTML = html;
    handEl.appendChild(el);
    return el;
  }
  const applyMini = (m, p) => poseFan(m.vis, p);
  function miniTarget(m) {
    const p = slotPose(m.depth, m.side, geom);
    if (m.hover) { p.x += HAND_LIFT*Math.sin(rad(p.a)); p.y -= HAND_LIFT*Math.cos(rad(p.a)); p.lit = 1; }
    return p;
  }
  function setLevel(m) {   // SetMiniLevel: centre > inner > outer; hover one step forward
    const rank = (m.depth === 2 ? 0 : 2) + (m.hover ? 3 : 0);
    m.vis.style.zIndex = 10 + rank*5; m.hit.style.zIndex = 11 + rank*5;
  }
  function hitRect(m) {   // ApplyHitRect: axis-aligned over the rest pose; hovered outer stops at the inner edge
    const p = slotPose(m.depth, m.side, geom), c = Math.cos(rad(p.a));
    let x0 = p.x - FAN_W/2/c, x1 = p.x + FAN_W/2/c;
    const y0 = p.y - FAN_H/2*c - HAND_LIFT, y1 = p.y + FAN_H/2*c;
    if (m.depth === 2) {
      const q = slotPose(1, m.side, geom), edge = q.x + m.side*FAN_W/2/Math.cos(rad(q.a));
      if (m.side > 0) x0 = Math.max(x0, edge); else x1 = Math.min(x1, edge);
    }
    Object.assign(m.hit.style, { left:x0+"px", top:y0+"px", width:(x1-x0)+"px", height:(y1-y0)+"px" });
  }
  function setHover(m, on) {
    if (m.hover === on) return;
    m.hover = on; setLevel(m);
    moveTo(m, miniTarget(m), HAND_HOVER_T, applyMini);
  }
  const handList = () => records.slice(0, maxCards);
  function layout() {   // LayoutHand
    const hand = handList();
    if (selIdx >= hand.length) selIdx = 0;
    const sel = records[selIdx], others = hand.filter(r => r !== sel);
    const depth = others.length === 0 ? 0 : others.length <= 2 ? 1 : 2;
    const key = sel.key || sel.name;
    if (!centre || centre.key !== key) {
      if (centre) centre.el.remove();
      const el = document.createElement("div"); el.className = "nh-centre"; handEl.appendChild(el);
      const card = makeCard(el, sel, { chat, outline:true, onClose: closeHand });
      centre = { el, card, key };
      if (key !== lastKey && lastKey !== null) card.intro(); else card.settle();
      lastKey = key;
    }
    const cardH = centre.el.offsetHeight;
    const g = fanGeometry(depth, cardH);
    const dx = geom ? g.ext - geom.ext : 0, dy = geom ? g.top - geom.top : 0, open = !!geom;
    geom = g;
    handEl.style.width = g.w + "px"; handEl.style.height = g.h + "px";
    Object.assign(centre.el.style, { left:g.ext+"px", top:g.top+"px" });
    const was = {}, wasMirror = {};
    if (open && centreName) was[centreName] = centrePose(g);
    for (const m of minis) if (m.pose) { was[m.rec.name] = { ...m.pose, x:m.pose.x+dx, y:m.pose.y+dy, al:1 }; wasMirror[m.rec.name] = m.side < 0; }
    // a clicked side card flies to the centre as a mock, then cross-fades into the real card
    tweens.delete(FADE); if (ghost) { tweens.delete(ghost); ghost.vis.remove(); ghost = null; }
    centre.el.style.opacity = 1;
    if (was[sel.name] && centreName !== sel.name && !reduced()) {
      const gh = ghost = { vis: fanCard(sel, wasMirror[sel.name]) };
      gh.vis.style.zIndex = 50; centre.el.style.opacity = 0;
      moveTo(gh, centrePose(g), HAND_MOVE_T, (o, p) => poseFan(o.vis, p), was[sel.name], () =>
        moveTo(FADE, { a:1 }, HAND_FADE_T, (_, p) => { centre.el.style.opacity = p.a; gh.vis.style.opacity = 1 - p.a;
          if (p.a >= 1) { gh.vis.remove(); if (ghost === gh) ghost = null; } }, { a:0 }));
    }
    centreName = sel.name;
    minis.forEach(m => { m.vis.remove(); m.hit.remove(); tweens.delete(m); });
    minis.length = 0;
    others.forEach((r, i) => {   // most recent nearest the middle
      const [d, side] = HAND_SLOTS[i];
      const m = { rec:r, depth:d, side, hover:false, vis: fanCard(r, side < 0), hit: document.createElement("button") };
      m.hit.type = "button"; m.hit.className = "nh-hit";
      m.hit.setAttribute("aria-label", `Bring ${r.name}'s card (${RARITY[r.tier].label.toLowerCase()}, ${r.item}) to the middle`);
      handEl.appendChild(m.hit);
      m.hit.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") setHover(m, true); });
      m.hit.addEventListener("pointerleave", () => setHover(m, false));
      m.hit.addEventListener("focus", () => setHover(m, true));
      m.hit.addEventListener("blur", () => setHover(m, false));
      m.hit.onclick = () => select(records.indexOf(m.rec));
      setLevel(m); hitRect(m); minis.push(m);
      moveTo(m, miniTarget(m), HAND_MOVE_T, applyMini, was[r.name]);
    });
    fit();
  }
  function select(i) {
    if (i < 0 || i === selIdx) return;
    selIdx = i; if (chat) chat.textContent = ""; layout();
  }
  function closeHand() {
    closed = true; stageEl.classList.add("nh-closed");
    if (chat) chat.textContent = "Card closed. Click the hand to bring it back (in game: /nlr window).";
  }
  stageEl.addEventListener("click", e => { if (closed) { e.stopPropagation(); e.preventDefault(); closed = false; stageEl.classList.remove("nh-closed"); if (chat) chat.textContent = ""; } }, true);
  function fit() {   // phones: three cards, centre card ~80% of the stage, side cards bleed off the edges
    if (!geom) return;
    const cw = stageEl.clientWidth;
    const k = maxCards === 5 ? Math.min(0.94, cw / geom.w) : Math.min(1, cw * 0.80 / CARD_W);
    handEl.style.transform = `scale(${k})`;
    handEl.style.left = ((cw - geom.w * k) / 2) + "px";
    stageEl.style.height = Math.ceil(geom.h * k) + 40 + "px";
  }
  function onResize() {
    const want = stageEl.clientWidth < 720 ? 3 : 5;
    if (want !== maxCards) { maxCards = want; layout(); } else fit();
  }
  maxCards = stageEl.clientWidth < 720 ? 3 : 5;
  layout();
  let rT = 0; window.addEventListener("resize", () => { cancelAnimationFrame(rT); rT = requestAnimationFrame(onResize); });
  return {
    arrive(r) {   // a new ninja always takes the centre
      records = records.filter(x => x.name !== r.name); records.unshift(r); selIdx = 0;
      closed = false; stageEl.classList.remove("nh-closed"); layout();
    },
  };
}

// ---- pattern swatches -------------------------------------------------------------
function makeSwatches(gridEl, tierEl, startTier) {
  let tier = startTier || "epic";
  const REST = { x:.28, y:.22, s:.8 };
  const tiles = HOLO_PATTERNS.map((p, i) => {
    const el = document.createElement("div"); el.className = "sw";
    el.innerHTML = `<div class="sw-face"><div class="sw-wash"></div><div class="sw-holo"></div></div><div class="sw-label"><span>${String(i+1).padStart(2,"0")}</span>${esc(p.name)}</div>`;
    gridEl.appendChild(el);
    const face = el.querySelector(".sw-face"), holoEl = el.querySelector(".sw-holo");
    const tile = { el, face, holoEl, p, layers:[], W:0, H:0 };
    tile.drv = holoDriver(st => applyHolo(tile.layers, p, tile.W, tile.H, st.x, st.y, st.s), REST);
    tile.drv.bind(face);
    return tile;
  });
  function paint() {
    const tc = RARITY[tier].color;
    gridEl.style.setProperty("--sw-tint", rgba(tc, .55));
    for (const t of tiles) {
      t.W = t.face.offsetWidth; t.H = t.face.offsetHeight;
      t.face.style.borderColor = rgba(tc, .6);
      t.el.querySelector(".sw-wash").style.background = `linear-gradient(135deg, ${rgba(tc,.16)}, ${rgba(tc,.04)} 60%, transparent)`;
      t.layers = buildHolo(t.holoEl, t.p, tier, t.W, t.H, null, false);
      applyHolo(t.layers, t.p, t.W, t.H, t.drv.x, t.drv.y, t.drv.s);
    }
  }
  if (tierEl) {
    tierEl.querySelectorAll("button[data-tier]").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.tier === tier ? "true" : "false");
      b.onclick = () => { tier = b.dataset.tier;
        tierEl.querySelectorAll("button[data-tier]").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
        paint(); };
    });
  }
  paint();
  let rT = 0, lastW = gridEl.clientWidth;
  window.addEventListener("resize", () => { cancelAnimationFrame(rT); rT = requestAnimationFrame(() => {
    if (gridEl.clientWidth !== lastW) { lastW = gridEl.clientWidth; paint(); } }); });
}

window.NLRCards = { makeCard, makeHand, makeSwatches, patternFor, HOLO_PATTERNS, RARITY };
})();
