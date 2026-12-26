/*
 * PAPER SPEC · 玄界灘冬日摺景
 * BRIEF    12 月的福岡、呼子與唐津，晴冷的日間，手機內可翻動的 11 日行程。
 *          地點及順序取自當日清單，圖案取材自博多織、青海波、朱漆與白壁黑瓦。
 * SUBJECT  一條穿過海松林的剪紙道路，先看 1 號起點，再循路找到當天的 1–10 個模型。
 * STOCK    2% 厚的雙面印花卡紙，米色和紙地頁，2 階纖維斑點，墨層有短投影及受光紙唇。
 * PALETTE  沙地 #f4e4bb、沙丘 #dec692、潮水 #68abb6、深海 #327689、松 #3d7266、
 *          瓦 #24465a、朱漆 #c84532、柑橘 #efa637、白壁 #fff3cf、焦墨 #503632、
 *          海松陰影 #436d70、路標 #0f766e。無霧。
 * LIGHT    左前暖光 #fff1d2，方位 58°、仰角 50°，正面補光約 0.3；藍綠接觸影，無夜燈。
 * LENS     28° 長鏡，俯視 46°，中央約 45% 清晰，景深及畫面邊緣漸糊至 14 px/1080，
 *          近景以松枝、浪花和沙丘遮邊。全幅印紙，沒有地平線。
 * FORMAT   手機主視窗 400×860，場景約 400×339 CSS px，倍率 ≤2，左上保留 130×62。
 *          互動時按顯示器更新，目標 60 fps，動作完成立即停格。
 * GROUND   1 張印有青海波、漂沙碎屑及潮線的海岸圖，沿彎道貼上車線與路旁標記。
 * LAYOUT   按站數配置 1–3 排折返彎道，24 款旅途主件及通用地標，沿岸成組點綴松岩。
 * MOTION   以底邊為軸，升起約 0.22 秒、回彈 11%、0.85 秒內收定，逐件相隔 0.055 秒。
 *          換日時反向收摺後再開。靜止無晃動，減少動態效果時即時切換。
 * LIFE     3 種海港細節（海鷗、帆船、松叢），以靜態剪紙保留手機電量。
 * TYPES    交叉插片松樹、並排的山與碎浪、摺面屋頂與樓體、疊紙浮雕食物及鏤空牌樓。
 * SOUND    靜音。
 * BANNED   塑膠反光、黑灰陰影、白色貼紙框、縮放式彈出、外部素材及實際導航線。
 * QA       800×1720 的第 4 日升起／停定、第 1 日停定及收摺中途，查構圖、紙邊、陰影與點選。
 */
import * as T from '../vendor/three.module.js';
import {stock, random} from './stock.js';
import {lens} from './lens.js';
import {layout, ground, coastline} from './shore.js';
import {landmark} from './models.js';
import {scenery} from './coast.js';

const PITCH = 46 * Math.PI / 180;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Card rise: fast hinge with ~11% overshoot, settled by ~0.85 s (t in seconds since this card started).
function rise(t) {
  if (t <= 0) return 0;
  if (t >= .85) return 1;
  const w = 15, z = .42;
  return 1 - Math.exp(-z * w * t) * Math.cos(w * Math.sqrt(1 - z * z) * t);
}

export function createPaper(container, onPick, onFail, opts = {}) {
  const view = lens(container), {scene, cam, el} = view;
  const badges = document.createElement('div');
  badges.style.cssText = 'position:absolute;inset:0;pointer-events:none';
  container.append(badges);
  let kit = null, page = null, pieces = [], decor = [], dayKey = '', active = false;
  let yaw = 0, pitch = PITCH, zoom = 1, raf = 0, animating = false, dirty = true, shadowDirty = true, t0 = 0, folding = null;

  function clearDay() {
    for (const m of [...pieces.map(p => p.mesh), ...decor]) { scene.remove(m); m.geometry.dispose(); }
    pieces = []; decor = []; badges.replaceChildren();
    kit?.dispose(); page?.dispose(); kit = page = null;
  }

  function build(day, places) {
    clearDay();
    const keys = [...new Set(day.route || day.pins)];
    const spots = layout(Math.min(keys.length, 10));
    kit = stock(); page = coastline(spots); view.setPage(page);
    const rnd = random(day.day * 7919 + keys.length);
    keys.slice(0, 10).forEach((key, i) => {
      const [x, y, s] = spots[i], [u, v, k] = ground(x, y);
      const mesh = kit.model(m => landmark(key, m));
      const scale = s * k / 100;
      mesh.scale.setScalar(scale); mesh.position.set(u, 0, v);
      mesh.userData.key = key; mesh.rotation.x = -Math.PI / 2;
      scene.add(mesh);
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = i + 1;
      b.setAttribute('aria-label', `${i + 1}．${places[key]?.name || key}`);
      b.style.cssText = 'position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:2px solid #fff;'
        + `background:${day.route ? '#0f766e' : '#7b8794'};color:#fff;font:700 13px/26px system-ui,sans-serif;padding:0;pointer-events:auto;`
        + 'box-shadow:0 1px 4px rgba(0,0,0,.35);cursor:pointer;opacity:0;transition:opacity .25s';
      b.onclick = e => { e.stopPropagation(); onPick(key); };
      badges.append(b);
      pieces.push({mesh, key, badge: b, top: new T.Vector3(u, scale * 108, v), delay: i * .065});
    });
    // dressing: pines and rocks beside the stops, boats and gulls out at sea, hills behind
    const add = (type, x, y, s, variant) => {
      const [u, v, k] = ground(x, y), mesh = kit.model(m => scenery(type, m, variant));
      mesh.scale.setScalar(s * k / 100); mesh.position.set(u, 0, v);
      mesh.rotation.x = -Math.PI / 2; mesh.userData.decor = true; mesh.userData.delay = .2 + rnd() * .5;
      scene.add(mesh); decor.push(mesh);
    };
    spots.slice(0, keys.length).forEach(([x, y, s], i) => {
      add(i % 3 ? 'pine' : 'bush', x + (i % 2 ? -1 : 1) * s * .62, y + 10, s * .55, i);
      if (i % 2) add('rock', x - s * .5, y + 22, s * .35, i);
    });
    [[-40, 40, 120], [120, -10, 150], [300, 0, 140], [450, 50, 120]].forEach(([x, y, s], i) => add('hills', x, y, s, i));
    [[430, 160, 50, 'boat'], [-30, 230, 46, 'boat'], [440, 260, 40, 'wave'], [-40, 140, 40, 'wave'], [380, 60, 30, 'gull']]
      .forEach(([x, y, s, t], i) => add(t, x, y, s, i));
    animateIn();
  }

  function animateIn() {
    t0 = performance.now() / 1000; folding = null;
    if (reduced() || opts.manual) { settle(1e3); return redraw(); }
    animating = true; kick();
  }
  // all cards at time t (s) after the day opened
  function settle(t) {
    for (const p of pieces) p.mesh.rotation.x = -Math.PI / 2 * (1 - rise(t - p.delay));
    for (const m of decor) m.rotation.x = -Math.PI / 2 * (1 - rise(t - m.userData.delay));
    shadowDirty = dirty = true;
    return t > 1.6;
  }
  // fold everything flat (reverse order), then build the next day
  function foldThen(next) {
    if (reduced() || !pieces.length || opts.manual) return next();
    const start = performance.now() / 1000, all = [...pieces.map(p => p.mesh), ...decor];
    folding = {start, all, next}; animating = true; kick();
  }

  function placeBadges() {
    const w = el.clientWidth, h = el.clientHeight, v = new T.Vector3();
    for (const p of pieces) {
      v.copy(p.top).project(cam);
      const up = p.mesh.rotation.x > -.4;
      p.badge.style.transform = `translate(${(v.x + 1) / 2 * w}px,${(1 - v.y) / 2 * h}px)`;
      p.badge.style.opacity = up && v.z < 1 ? '1' : '0';
    }
  }

  function frame() {
    raf = 0;
    if (!active) return;
    const now = performance.now() / 1000;
    if (folding) {
      const t = now - folding.start;
      folding.all.forEach((m, i) => { const q = Math.min(1, Math.max(0, (t - (folding.all.length - i) * .012) / .28)); m.rotation.x = -Math.PI / 2 * q * q; });
      shadowDirty = dirty = true;
      if (t > .28 + folding.all.length * .012) { const n = folding.next; folding = null; n(); }
    } else if (animating) {
      if (settle(now - t0)) animating = false;
    }
    if (dirty) {
      view.aim(yaw, zoom, pitch); view.draw(shadowDirty); placeBadges();
      dirty = shadowDirty = false;
    }
    if (animating || folding) kick();
  }
  const kick = () => { if (active && !raf) raf = requestAnimationFrame(frame); };
  const redraw = () => { dirty = true; kick(); };

  // drag to turn, pinch to zoom, double tap to reset
  const pts = new Map(); let last = null, pinch = 0, moved = 0, lastTap = 0;
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; last = [e.clientX, e.clientY]; pinch = 0; });
  el.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (opts.tapOnly) { moved += Math.abs(e.clientX - last[0]) + Math.abs(e.clientY - last[1]); last = [e.clientX, e.clientY]; return; }
    if (pts.size === 2) {
      const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pinch) zoom = Math.min(1.9, Math.max(.75, zoom * d / pinch));
      pinch = d; moved = 99; return redraw();
    }
    const dx = e.clientX - last[0], dy = e.clientY - last[1]; last = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy);
    yaw = Math.min(.7, Math.max(-.7, yaw - dx * .006));
    pitch = Math.min(56 * Math.PI / 180, Math.max(36 * Math.PI / 180, pitch + dy * .004));
    redraw();
  });
  const up = e => {
    pts.delete(e.pointerId); pinch = 0;
    if (moved > 8 || pts.size) return;
    const now = performance.now();
    if (now - lastTap < 300 && !opts.tapOnly) { yaw = 0; pitch = PITCH; zoom = 1; lastTap = 0; return redraw(); }
    lastTap = now;
    const r = el.getBoundingClientRect(), ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), cam);
    const hit = ray.intersectObjects(pieces.map(p => p.mesh), false)[0];
    if (hit) onPick(hit.object.userData.key);
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => { pts.delete(e.pointerId); pinch = 0; });
  if (!opts.tapOnly) el.addEventListener('wheel', e => { e.preventDefault(); zoom = Math.min(1.9, Math.max(.75, zoom * (e.deltaY < 0 ? 1.08 : .93))); redraw(); }, {passive: false});

  const ro = new ResizeObserver(() => {
    const w = container.clientWidth, h = container.clientHeight;
    if (w && h) { view.resize(w, h); redraw(); }
  });
  ro.observe(container);
  const onVis = () => document.visibilityState === 'visible' ? kick() : (cancelAnimationFrame(raf), raf = 0);
  document.addEventListener('visibilitychange', onVis);
  el.addEventListener('webglcontextlost', e => { e.preventDefault(); onFail?.(); });

  return {
    setDay(day, places) {
      const key = day.day + ':' + (day.route || day.pins).join(',');
      if (key === dayKey) return redraw();
      const first = !dayKey; dayKey = key;
      try { first ? build(day, places) : foldThen(() => { try { build(day, places); } catch (e) { onFail?.(e); } }); }
      catch (e) { onFail?.(e); }
    },
    setActive(on) { active = on; if (on) redraw(); else { cancelAnimationFrame(raf); raf = 0; } },
    // for deterministic captures: freeze the opening at t seconds
    seek(t) { animating = false; settle(t); view.aim(yaw, zoom, pitch); view.draw(true); placeBadges(); },
    dispose() {
      active = false; cancelAnimationFrame(raf); ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      clearDay(); view.dispose(); badges.remove();
    }
  };
}
