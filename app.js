/* Display Board by SWC */
const els = {
  display: document.getElementById("display"),
  message: document.getElementById("message"),
  mode: document.getElementById("mode"),
  speed: document.getElementById("speed"),
  fontSize: document.getElementById("fontSize"),
  letterSpace: document.getElementById("letterSpace"),
  fontWeight: document.getElementById("fontWeight"),
  align: document.getElementById("align"),
  fg1: document.getElementById("fg1"),
  fg2: document.getElementById("fg2"),
  bg1: document.getElementById("bg1"),
  bg2: document.getElementById("bg2"),
  glow: document.getElementById("glow"),
  stroke: document.getElementById("stroke"),
  pad: document.getElementById("pad"),
  lineHeight: document.getElementById("lineHeight"),
  flipX: document.getElementById("flipX"),
  flipY: document.getElementById("flipY"),
  btnShare: document.getElementById("btnShare"),
  btnReset: document.getElementById("btnReset"),
  btnFull: document.getElementById("btnFull"),
  btnHideUI: document.getElementById("btnHideUI"),
  controls: document.getElementById("controls"),
};

const state = {
  text: "WELCOME",
  mode: "static",
  speed: 1.2,
  fontSize: 120,
  letterSpace: 0,
  weight: 800,
  align: "center",
  fg1: "#ffffff",
  fg2: "#d0d0ff",
  bg1: "#090b1a",
  bg2: "#131a4d",
  glow: 35,
  stroke: 2,
  pad: 2,
  lineHeight: 1.1,
  flipX: false,
  flipY: false,
};

function applyState(){
  const s = state;
  document.documentElement.style.setProperty("--bg1", s.bg1);
  document.documentElement.style.setProperty("--bg2", s.bg2);
  document.documentElement.style.setProperty("--fg1", s.fg1);
  document.documentElement.style.setProperty("--fg2", s.fg2);
  document.documentElement.style.setProperty("--glow", s.glow + "px");
  document.documentElement.style.setProperty("--stroke", s.stroke + "px");
  document.documentElement.style.setProperty("--fs", s.fontSize + "px");
  document.documentElement.style.setProperty("--ls", s.letterSpace + "px");
  document.documentElement.style.setProperty("--pad", s.pad + "vmin");
  document.documentElement.style.setProperty("--lh", s.lineHeight);
  document.documentElement.style.setProperty("--align", s.align);

  const d = els.display;
  d.textContent = s.text;
  d.style.fontWeight = s.weight;
  d.style.transform = `scaleX(${s.flipX ? -1 : 1}) scaleY(${s.flipY ? -1 : 1})`;

  d.classList.remove("marquee","blink","pulse");
  if(s.mode === "marquee"){
    d.classList.add("marquee");
    d.style.setProperty("--marqueeSpeed", `${Math.max(4, 12 / s.speed)}s`);
  }else if(s.mode === "blink"){
    d.classList.add("blink");
    d.style.setProperty("--speed", s.speed);
  }else if(s.mode === "pulse"){
    d.classList.add("pulse");
    d.style.setProperty("--speed", s.speed);
  }
}

function syncInputs(){
  els.message.value = state.text;
  els.mode.value = state.mode;
  els.speed.value = state.speed;
  els.fontSize.value = state.fontSize;
  els.letterSpace.value = state.letterSpace;
  els.fontWeight.value = state.weight;
  els.align.value = state.align;
  els.fg1.value = state.fg1;
  els.fg2.value = state.fg2;
  els.bg1.value = state.bg1;
  els.bg2.value = state.bg2;
  els.glow.value = state.glow;
  els.stroke.value = state.stroke;
  els.pad.value = state.pad;
  els.lineHeight.value = state.lineHeight;
  els.flipX.checked = state.flipX;
  els.flipY.checked = state.flipY;
}

function parseHash(){
  try{
    const h = location.hash.slice(1);
    if(!h) return;
    const obj = JSON.parse(decodeURIComponent(h));
    Object.assign(state, obj);
  }catch(e){ console.warn("Bad hash", e) }
}

function updateHash(){
  const copy = {...state};
  location.hash = encodeURIComponent(JSON.stringify(copy));
}

function loadLocal(){
  try{
    const v = localStorage.getItem("displayBoardState");
    if(v) Object.assign(state, JSON.parse(v));
  }catch(e){}
}
function saveLocal(){
  try{
    localStorage.setItem("displayBoardState", JSON.stringify(state));
  }catch(e){}
}

function bind(){
  els.message.addEventListener("input", e => { state.text = e.target.value; applyState(); saveLocal(); updateHash(); });
  els.mode.addEventListener("change", e => { state.mode = e.target.value; applyState(); saveLocal(); updateHash(); });
  els.speed.addEventListener("input", e => { state.speed = +e.target.value; applyState(); saveLocal(); updateHash(); });
  els.fontSize.addEventListener("input", e => { state.fontSize = +e.target.value; applyState(); saveLocal(); updateHash(); });
  els.letterSpace.addEventListener("input", e => { state.letterSpace = +e.target.value; applyState(); saveLocal(); updateHash(); });
  els.fontWeight.addEventListener("input", e => { state.weight = +e.target.value; applyState(); saveLocal(); updateHash(); });
  els.align.addEventListener("change", e => { state.align = e.target.value; applyState(); saveLocal(); updateHash(); });
  els.fg1.addEventListener("input", e => { state.fg1 = e.target.value; applyState(); saveLocal(); updateHash(); });
  els.fg2.addEventListener("input", e => { state.fg2 = e.target.value; applyState(); saveLocal(); updateHash(); });
  els.bg1.addEventListener("input", e => { state.bg1 = e.target.value; applyState(); saveLocal(); updateHash(); });
  els.bg2.addEventListener("input", e => { state.bg2 = e.target.value; applyState(); saveLocal(); updateHash(); });
  els.glow.addEventListener("input", e => { state.glow = +e.target.value; applyState(); saveLocal(); updateHash(); });
  els.stroke.addEventListener("input", e => { state.stroke = +e.target.value; applyState(); saveLocal(); updateHash(); });
  els.pad.addEventListener("input", e => { state.pad = +e.target.value; applyState(); saveLocal(); updateHash(); });
  els.lineHeight.addEventListener("input", e => { state.lineHeight = +e.target.value; applyState(); saveLocal(); updateHash(); });
  els.flipX.addEventListener("change", e => { state.flipX = e.target.checked; applyState(); saveLocal(); updateHash(); });
  els.flipY.addEventListener("change", e => { state.flipY = e.target.checked; applyState(); saveLocal(); updateHash(); });

  document.querySelectorAll(".preset").forEach(b => {
    b.addEventListener("click", () => {
      state.text = b.dataset.text.replace(/\\n/g, "\n");
      syncInputs();
      applyState();
      saveLocal();
      updateHash();
    });
  });

  els.btnShare.addEventListener("click", async () => {
    updateHash();
    const url = location.href;
    try{
      await navigator.clipboard.writeText(url);
      toast("Link copied");
    }catch(_){
      prompt("Copy link", url);
    }
  });

  els.btnReset.addEventListener("click", () => {
    Object.assign(state, {
      text: "WELCOME",
      mode: "static",
      speed: 1.2,
      fontSize: 120,
      letterSpace: 0,
      weight: 800,
      align: "center",
      fg1: "#ffffff",
      fg2: "#d0d0ff",
      bg1: "#090b1a",
      bg2: "#131a4d",
      glow: 35,
      stroke: 2,
      pad: 2,
      lineHeight: 1.1,
      flipX: false,
      flipY: false,
    });
    syncInputs();
    applyState();
    saveLocal();
    updateHash();
  });

  document.addEventListener("keydown", e => {
    if(e.key === "F" || e.key === "f"){ toggleFull(); }
    else if(e.key === "H" || e.key === "h"){ toggleUI(); }
    else if(e.code === "Space"){ e.preventDefault(); toggleMarqueePause(); }
    else if(e.key === "ArrowUp"){ state.fontSize = Math.min(220, state.fontSize + 2); els.fontSize.value = state.fontSize; applyState(); saveLocal(); updateHash(); }
    else if(e.key === "ArrowDown"){ state.fontSize = Math.max(24, state.fontSize - 2); els.fontSize.value = state.fontSize; applyState(); saveLocal(); updateHash(); }
  });

  document.getElementById("btnFull").addEventListener("click", toggleFull);
  document.getElementById("btnHideUI").addEventListener("click", toggleUI);
}

function toggleUI(){
  document.body.classList.toggle("controls-hidden");
}

function toggleFull(){
  if(!document.fullscreenElement){
    document.documentElement.requestFullscreen().catch(()=>{});
  }else{
    document.exitFullscreen().catch(()=>{});
  }
}

let marqueePaused = false;
function toggleMarqueePause(){
  const d = els.display;
  if(!d.classList.contains("marquee")) return;
  marqueePaused = !marqueePaused;
  d.style.animationPlayState = marqueePaused ? "paused" : "running";
}

function toast(msg){
  const t = document.createElement("div");
  t.textContent = msg;
  t.style.position = "fixed";
  t.style.bottom = "12px";
  t.style.left = "50%";
  t.style.transform = "translateX(-50%)";
  t.style.padding = ".5rem .8rem";
  t.style.background = "rgba(15,18,60,.9)";
  t.style.border = "1px solid rgba(255,255,255,.2)";
  t.style.borderRadius = "12px";
  t.style.color = "#e8eaff";
  t.style.zIndex = "9999";
  document.body.appendChild(t);
  setTimeout(()=> t.remove(), 1600);
}

function initFromURL(){
  parseHash();
  loadLocal();
  syncInputs();
  applyState();
}

window.addEventListener("load", () => {
  initFromURL();
  bind();
});

// High contrast
;(() => {
  const field = id => document.getElementById(id);
  const control = field('toolExtra');
  control.addEventListener('click', () => {
    const values = {"mode": "static", "fg1": "#ffffff", "fg2": "#ffffff", "bg1": "#000000", "bg2": "#000000", "glow": 0, "stroke": 0};
    for (const [key, value] of Object.entries(values)) {
      const input = field(key);
      input.value = value;
      input.dispatchEvent(new Event('input', {bubbles: true}));
      input.dispatchEvent(new Event('change', {bubbles: true}));
    }
  });
})();
