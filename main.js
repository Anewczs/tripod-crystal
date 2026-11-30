import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

import en from './locales/en.json';
import zhCN from './locales/zh-CN.json';
import zhTW from './locales/zh-TW.json';
import {IDS, drawIcon} from './icons.js';

// ---------- i18n ----------
const MESSAGES = {en, 'zh-CN': zhCN, 'zh-TW': zhTW};
function normLang(l) {
  l = String(l || '');
  if (MESSAGES[l]) return l;
  const s = l.toLowerCase();
  if (s.startsWith('zh')) return /tw|hk|mo|hant/.test(s) ? 'zh-TW' : 'zh-CN';
  const hit = Object.keys(MESSAGES).find((k) => k.toLowerCase().split('-')[0] === s.split('-')[0]);
  return hit || 'en';
}
const defLang = normLang(new URLSearchParams(location.search).get('lang') || navigator.language);

const controls = {
  lang: {type: 'select', label: 'Language / 语言', value: defLang, options: [{value: 'en', label: 'English'}, {value: 'zh-CN', label: '简体中文'}, {value: 'zh-TW', label: '繁體中文'}]},
  spin: {type: 'slider', label: '旋转速度 Spin', value: 0.12, min: 0, max: 1, step: 0.01},
  frost: {type: 'slider', label: '水晶雾度 Frost', value: 0.13, min: 0, max: 0.6, step: 0.01},
  flame: {type: 'slider', label: '火焰强度 Flame', value: 1, min: 0.4, max: 1.6, step: 0.05},
};
let readyResolve, readyReject;
const ready = new Promise((a, b) => { readyResolve = a; readyReject = b; });
window.youartPreview?.waitUntil?.(ready);
window.youartPreview?.controls?.(controls, (id) => { if (id === 'lang') applyLang(); if (id === 'frost') crystalMat.roughness = controls.frost.value; });
let lang = normLang(controls.lang.value);
const msg = () => MESSAGES[lang] || MESSAGES.en;
const svc = (id) => msg().services?.[id] || MESSAGES.en.services[id] || {name: id, desc: ''};

const $ = (id) => document.getElementById(id);
const tip = $('tip'), tipName = $('tipName'), tipDesc = $('tipDesc'), tipNo = $('tipNo');
function applyLang() {
  lang = normLang(controls.lang.value);
  document.documentElement.lang = lang;
  $('tag').textContent = msg().ui?.tag ?? MESSAGES.en.ui.tag;
  $('hint').textContent = msg().ui?.hint ?? MESSAGES.en.ui.hint;
  if (hovered >= 0) fillTip(hovered);
}
function fillTip(i) {
  tipNo.textContent = String(i + 1).padStart(2, '0') + ' / ' + IDS.length;
  tipName.textContent = svc(IDS[i]).name;
  tipDesc.textContent = svc(IDS[i]).desc;
}
// Public API for the host site.
window.TripodCrystal = {
  services: IDS,
  getLocale: () => lang,
  setLocale(l) { controls.lang.value = normLang(l); applyLang(); },
  addLocale(l, messages) { MESSAGES[l] = messages; },
};
addEventListener('message', (e) => { if (e.data && e.data.type === 'tripodcrystal:setLocale') window.TripodCrystal.setLocale(e.data.locale); });

const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enablePan = false; orbit.enableZoom = false; orbit.enableDamping = true;
orbit.minPolarAngle = 0.9; orbit.maxPolarAngle = 1.9;

function canvasTex(size, draw) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
scene.background = canvasTex(512, (g, s) => {
  const r = g.createRadialGradient(s / 2, s * 0.48, 0, s / 2, s / 2, s * 0.75);
  r.addColorStop(0, '#2a1634'); r.addColorStop(0.45, '#120b1f'); r.addColorStop(1, '#040308');
  g.fillStyle = r; g.fillRect(0, 0, s, s);
});
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;
const rim = new THREE.DirectionalLight(0x9fd8ff, 1.6); rim.position.set(-4, 5, -3); scene.add(rim);
const key = new THREE.DirectionalLight(0xffe2b0, 0.9); key.position.set(3, 4, 6); scene.add(key);

// ---------- Ding (tripod cauldron) ----------
const ding = new THREE.Group(); ding.position.y = -0.78; ding.scale.setScalar(0.98); scene.add(ding);
const gold = new THREE.MeshStandardMaterial({color: 0xd9a233, metalness: 1, roughness: 0.3, side: THREE.DoubleSide});
const prof = [[0, 0], [0.3, 0.02], [0.5, 0.1], [0.62, 0.25], [0.66, 0.42], [0.62, 0.58], [0.56, 0.66], [0.56, 0.7], [0.65, 0.72], [0.65, 0.79], [0.54, 0.79], [0.52, 0.7], [0.5, 0.62], [0, 0.6]]
  .map((p) => new THREE.Vector2(p[0], p[1]));
ding.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 64), gold));
for (const y of [0.3, 0.54]) { const b = new THREE.Mesh(new THREE.TorusGeometry(y < 0.4 ? 0.645 : 0.64, 0.014, 8, 80), gold); b.rotation.x = Math.PI / 2; b.position.y = y; ding.add(b); }
for (let i = 0; i < 3; i++) {
  const a = Math.PI / 2 + i * Math.PI * 2 / 3;
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.065, 0.66, 20), gold);
  leg.position.set(Math.cos(a) * 0.44, -0.2, Math.sin(a) * 0.44);
  leg.rotation.set(Math.sin(a) * 0.16, 0, -Math.cos(a) * 0.16);
  ding.add(leg);
  const foot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 12), gold); foot.scale.y = 0.6;
  foot.position.set(Math.cos(a) * 0.49, -0.53, Math.sin(a) * 0.49); ding.add(foot);
}
for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.032, 10, 32), gold); h.position.set(s * 0.68, 0.6, 0); ding.add(h); }
const medalTex = canvasTex(512, (g, s) => {
  const c = s / 2; g.fillStyle = '#c8922a'; g.fillRect(0, 0, s, s);
  const r = g.createRadialGradient(c, c * 0.8, 10, c, c, c); r.addColorStop(0, '#ffe08a'); r.addColorStop(1, '#b57a1c');
  g.fillStyle = r; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
  g.strokeStyle = '#5a3608'; g.lineWidth = 6;
  for (const rr of [0.95, 0.66]) { g.beginPath(); g.arc(c, c, c * rr, 0, 7); g.stroke(); }
  for (let i = 0; i < 18; i++) { g.save(); g.translate(c, c); g.rotate(i * Math.PI / 9); g.translate(0, -c * 0.805);
    g.strokeRect(-22, -22, 44, 44); g.beginPath(); g.moveTo(-10, 10); g.lineTo(-10, -10); g.lineTo(10, -10); g.lineTo(10, 10); g.lineTo(0, 10); g.lineTo(0, 0); g.stroke(); g.restore(); }
  g.fillStyle = '#3d2203'; g.font = '700 250px "Songti SC","STSong","Noto Serif CJK TC","PMingLiU",serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('龍', c, c + 14);
});
const medalMat = new THREE.MeshStandardMaterial({map: medalTex, metalness: 0.85, roughness: 0.38});
for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.08, 48), [gold, medalMat, medalMat]);
  m.rotation.x = s * Math.PI / 2; m.position.set(0, 0.4, s * 0.625); ding.add(m); }
const coals = new THREE.Mesh(new THREE.CircleGeometry(0.5, 40), new THREE.MeshBasicMaterial({color: 0xff5a14}));
coals.rotation.x = -Math.PI / 2; coals.position.y = 0.64; ding.add(coals);
const fireLight = new THREE.PointLight(0xff7a2a, 14, 9, 1.6); fireLight.position.set(0, 1.25, 0); ding.add(fireLight);

// ---------- Fire ----------
const fireMat = new THREE.ShaderMaterial({
  uniforms: {t: {value: 0}, power: {value: 1}},
  blending: THREE.AdditiveBlending, depthWrite: false, transparent: false, side: THREE.DoubleSide,
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `precision highp float; varying vec2 vUv; uniform float t, power;
  float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
  float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
  void main(){
    float x=(vUv.x-.5)*2., y=vUv.y;
    x += (fbm(vec2(x*1.4+3., y*2.0-t*1.2))-.5)*0.85*y;
    float a1=fbm(vec2(x*2.6, y*2.2-t*2.3));
    float a2=fbm(vec2(x*6.5+9., y*4.5-t*3.8));
    float w=0.92*pow(max(1.-y,0.),0.65)+0.02;
    float body=1.-abs(x)/w;
    float f=body*(0.5+a1*1.25)+(a2-.5)*0.45-y*0.22;
    f*=smoothstep(0.,0.07,y)*power;
    float al=smoothstep(0.14,0.42,f);
    vec3 c=mix(vec3(0.85,0.10,0.01), vec3(1.0,0.30,0.02), smoothstep(0.14,0.5,f));
    c=mix(c, vec3(1.0,0.72,0.22), smoothstep(0.5,0.85,f));
    c=mix(c, vec3(1.0,0.96,0.8), smoothstep(1.05,1.5,f));
    gl_FragColor=vec4(c*1.45, al);
  }`,
});
const fire = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.9), fireMat);
fire.position.y = 0.6 + 0.95; fire.renderOrder = 2; ding.add(fire);
const glow = new THREE.Sprite(new THREE.SpriteMaterial({map: canvasTex(128, (g, s) => { const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  r.addColorStop(0, 'rgba(255,140,50,.55)'); r.addColorStop(1, 'rgba(255,80,10,0)'); g.fillStyle = r; g.fillRect(0, 0, s, s); }), blending: THREE.AdditiveBlending, depthWrite: false, transparent: false}));
glow.scale.setScalar(3.2); glow.position.y = 1.3; glow.renderOrder = 1; ding.add(glow);
const EN = 70, ePos = new Float32Array(EN * 3), eVel = [];
const resetEmber = (i, y) => { ePos[i * 3] = (Math.random() - 0.5) * 0.7; ePos[i * 3 + 1] = y; ePos[i * 3 + 2] = (Math.random() - 0.5) * 0.7; eVel[i] = [(Math.random() - 0.5) * 0.25, 0.5 + Math.random() * 0.8, (Math.random() - 0.5) * 0.25]; };
for (let i = 0; i < EN; i++) resetEmber(i, 0.7 + Math.random() * 1.6);
const eGeo = new THREE.BufferGeometry(); eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
const embers = new THREE.Points(eGeo, new THREE.PointsMaterial({color: 0xffa040, size: 0.035, blending: THREE.AdditiveBlending, depthWrite: false, transparent: false}));
embers.renderOrder = 2; ding.add(embers);

// ---------- Luopan disc & dust ----------
const luopan = new THREE.Mesh(new THREE.CircleGeometry(4.4, 96), new THREE.MeshBasicMaterial({
  blending: THREE.AdditiveBlending, depthWrite: false, transparent: false, side: THREE.DoubleSide,
  map: canvasTex(1024, (g, s) => {
    const c = s / 2; g.fillStyle = '#000'; g.fillRect(0, 0, s, s); g.translate(c, c);
    g.strokeStyle = '#c9a050'; g.fillStyle = '#d8b566';
    [[0.98, 3], [0.9, 1], [0.74, 2], [0.6, 1], [0.44, 2], [0.3, 1]].forEach(([r, w]) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, c * r, 0, 7); g.stroke(); });
    for (let i = 0; i < 120; i++) { g.save(); g.rotate(i * Math.PI / 60); g.lineWidth = i % 5 ? 1 : 2.5; g.beginPath(); g.moveTo(0, -c * 0.98); g.lineTo(0, -c * (i % 5 ? 0.955 : 0.93)); g.stroke(); g.restore(); }
    const f = '"Songti SC","STSong","Noto Serif CJK TC","PMingLiU",serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const ring = (chars, r, px) => { g.font = px + 'px ' + f; [...chars].forEach((ch, i) => { g.save(); g.rotate(i * Math.PI * 2 / chars.length); g.fillText(ch, 0, -c * r); g.restore(); }); };
    ring('子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬', 0.82, 30);
    ring('甲乙丙丁戊己庚辛壬癸', 0.67, 26);
    [7, 3, 5, 1, 0, 4, 2, 6].forEach((bits, i) => { g.save(); g.rotate(i * Math.PI / 4); g.translate(0, -c * 0.52);
      for (let l = 0; l < 3; l++) { const yy = (l - 1) * 15; if ((bits >> l) & 1) g.fillRect(-32, yy - 4, 64, 8); else { g.fillRect(-32, yy - 4, 26, 8); g.fillRect(6, yy - 4, 26, 8); } } g.restore(); });
    for (let i = 0; i < 24; i++) { g.save(); g.rotate(i * Math.PI / 12 + Math.PI / 24); g.lineWidth = 1; g.beginPath(); g.moveTo(0, -c * 0.9); g.lineTo(0, -c * 0.74); g.stroke(); g.restore(); }
  }),
}));
luopan.rotation.x = -Math.PI / 2; luopan.position.y = -2.95; luopan.renderOrder = -1; luopan.material.color.setScalar(0.55); scene.add(luopan);
const DN = 260, dPos = new Float32Array(DN * 3);
for (let i = 0; i < DN; i++) { const r = 3.4 + Math.random() * 6, a = Math.random() * 6.283; dPos[i * 3] = Math.cos(a) * r; dPos[i * 3 + 1] = (Math.random() - 0.5) * 9; dPos[i * 3 + 2] = Math.sin(a) * r - 2; }
const dGeo = new THREE.BufferGeometry(); dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({color: 0xe8c987, size: 0.03, blending: THREE.AdditiveBlending, depthWrite: false, transparent: false}));
dust.renderOrder = -1; scene.add(dust);

// ---------- Crystal icosahedron ----------
const R = 2.35;
const crystal = new THREE.Group(); crystal.rotation.set(0.18, 0.3, 0.06); scene.add(crystal);
const icoGeo = new THREE.IcosahedronGeometry(R, 0);
const crystalMat = new THREE.MeshPhysicalMaterial({color: 0xe9e4ff, transmission: 1, roughness: controls.frost.value, thickness: 0.9, ior: 1.42, metalness: 0,
  clearcoat: 1, clearcoatRoughness: 0.08, iridescence: 0.7, iridescenceIOR: 1.3, attenuationColor: 0xb9a4ff, attenuationDistance: 9, flatShading: true, envMapIntensity: 1.2});
const ico = new THREE.Mesh(icoGeo, crystalMat); crystal.add(ico);
crystal.add(new THREE.LineSegments(new THREE.EdgesGeometry(icoGeo), new THREE.LineBasicMaterial({color: 0xf3d48c, transparent: true, opacity: 0.55})));
const pos = icoGeo.getAttribute('position'), faces = [];
for (let i = 0; i < 20; i++) {
  const v = [0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(pos, i * 3 + k));
  const c = v[0].clone().add(v[1]).add(v[2]).divideScalar(3);
  const tex = canvasTex(256, (g, s) => {
    const m = s / 2; const r = g.createRadialGradient(m, m, 20, m, m, m * 0.92);
    r.addColorStop(0, 'rgba(58,24,10,.86)'); r.addColorStop(1, 'rgba(24,10,6,.66)');
    g.fillStyle = r; g.beginPath(); g.arc(m, m, m * 0.9, 0, 7); g.fill();
    g.strokeStyle = '#e6bb6a'; g.lineWidth = 4; g.beginPath(); g.arc(m, m, m * 0.9, 0, 7); g.stroke(); g.strokeStyle = '#c8431f';
    g.lineWidth = 1.5; g.beginPath(); g.arc(m, m, m * 0.8, 0, 7); g.stroke();
    drawIcon(g, IDS[i], m, m, 132);
  });
  const icon = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.86), new THREE.MeshBasicMaterial({map: tex, transparent: true, depthWrite: false, toneMapped: false}));
  icon.position.copy(c).multiplyScalar(1.012); icon.lookAt(c.clone().multiplyScalar(3)); icon.renderOrder = 5; crystal.add(icon);
  faces.push({v, c, icon, s: 1});
}
const hlGeo = new THREE.BufferGeometry(); hlGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
const hl = new THREE.Mesh(hlGeo, new THREE.MeshBasicMaterial({color: 0xffc860, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide}));
hl.renderOrder = 4; crystal.add(hl);

// ---------- Interaction ----------
let hovered = -1, pointer = null;
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
const el = renderer.domElement;
el.addEventListener('pointermove', (e) => { pointer = {x: e.clientX, y: e.clientY}; });
el.addEventListener('pointerdown', (e) => { pointer = {x: e.clientX, y: e.clientY}; });
el.addEventListener('pointerleave', () => { pointer = null; });
let downAt = null;
el.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
el.addEventListener('pointerup', (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6 || hovered < 0) return;
  const detail = {id: IDS[hovered], index: hovered, locale: lang};
  dispatchEvent(new CustomEvent('tripodcrystal:select', {detail}));
  if (parent !== window) parent.postMessage({type: 'tripodcrystal:select', ...detail}, '*');
});
function pick() {
  let f = -1;
  if (pointer) { ndc.set(pointer.x / innerWidth * 2 - 1, -(pointer.y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(ico, false)[0]; if (hit) f = hit.faceIndex; }
  if (f !== hovered) {
    hovered = f;
    if (f >= 0) { const a = hlGeo.getAttribute('position'); faces[f].v.forEach((p, k) => a.setXYZ(k, p.x * 1.004, p.y * 1.004, p.z * 1.004)); a.needsUpdate = true; fillTip(f); }
    tip.classList.toggle('on', f >= 0); el.style.cursor = f >= 0 ? 'pointer' : 'grab';
  }
}
const tmp = new THREE.Vector3();
function placeTip() {
  if (hovered < 0) return;
  tmp.copy(faces[hovered].c).multiplyScalar(1.03); crystal.localToWorld(tmp); tmp.project(camera);
  const x = (tmp.x + 1) / 2 * innerWidth, y = (1 - tmp.y) / 2 * innerHeight;
  const off = Math.min(innerWidth, innerHeight) * 0.115;
  const below = y < innerHeight * 0.5;
  tip.classList.toggle('below', below);
  const w = tip.offsetWidth / 2 + 12;
  tip.style.left = Math.max(w, Math.min(innerWidth - w, x)) + 'px';
  tip.style.top = (below ? y + off : y - off) + 'px';
}
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h); camera.aspect = w / h;
  const d = 10.2 * Math.max(1, 1.2 / camera.aspect), dir = camera.position.lengthSq() ? camera.position.clone().normalize() : new THREE.Vector3(0, 0.07, 1).normalize();
  camera.position.copy(dir.multiplyScalar(d)); camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize(); applyLang();

const clock = new THREE.Clock(); let first = true;
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  orbit.update();
  if (hovered < 0) crystal.rotation.y += dt * controls.spin.value;
  crystal.updateMatrixWorld();
  pick();
  faces.forEach((f, i) => { const target = i === hovered ? 1.75 : 1; f.s += (target - f.s) * Math.min(1, dt * 9); f.icon.scale.setScalar(f.s);
    f.icon.position.copy(f.c).multiplyScalar(1.012 + (f.s - 1) * 0.09); });
  hl.material.opacity += ((hovered >= 0 ? 0.2 : 0) - hl.material.opacity) * Math.min(1, dt * 8);
  const p = controls.flame.value;
  fireMat.uniforms.t.value = t; fireMat.uniforms.power.value = p;
  fire.quaternion.copy(camera.quaternion); fire.scale.set(0.9 + p * 0.1, 0.75 + p * 0.25, 1); fire.position.y = 0.6 + 0.95 * fire.scale.y;
  const fl = 0.8 + 0.2 * Math.sin(t * 13) * Math.sin(t * 7.3) + 0.1 * Math.sin(t * 31);
  fireLight.intensity = 14 * p * fl; glow.material.opacity = 0.75 * fl; glow.material.color.setScalar(p * fl);
  for (let i = 0; i < EN; i++) { ePos[i * 3] += eVel[i][0] * dt + Math.sin(t * 3 + i) * 0.002; ePos[i * 3 + 1] += eVel[i][1] * dt * p; ePos[i * 3 + 2] += eVel[i][2] * dt;
    if (ePos[i * 3 + 1] > 2.5) resetEmber(i, 0.7); }
  eGeo.getAttribute('position').needsUpdate = true;
  luopan.rotation.z = t * 0.03; dust.rotation.y = t * 0.01;
  renderer.render(scene, camera);
  placeTip();
  if (first) { first = false; readyResolve(); window.__ready = true; }
  requestAnimationFrame(frame);
}
try { frame(); } catch (e) { readyReject(e); document.body.insertAdjacentHTML('beforeend', '<p style="position:fixed;inset:auto 0 40% 0;text-align:center;color:#f1cf80">3D could not start: ' + e.message + '</p>'); }
