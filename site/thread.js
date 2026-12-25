// One thread for the whole page. Each section registers a shape in page coordinates; the thread blends between the two nearest.
{
const $ = i => document.getElementById(i), N = 900, RAD = 10, cv = $('gl');
const still = matchMedia('(prefers-reduced-motion:reduce)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = v => (v = clamp(v), v * v * (3 - 2 * v));
const cur = new Float32Array(N * 3), A = new Float32Array(N * 3), B = new Float32Array(N * 3), off = new Float32Array(N), vel = new Float32Array(N);
let W = 1, H = 1, stops = [], time = 0, ready = false, rad = 9;
const shapes = {}, RAD_OF = { nway: .55, bat: .55, traf: .7, fash: .8 };

// Turns a few waypoints into N evenly spaced, softly rounded points.
function path(pts, round = 10) { if (pts.length < 2) pts = [pts[0], pts[0]];
  const L = [0]; for (let i = 1; i < pts.length; i++) L[i] = L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const T = L[L.length - 1] || 1; let o = new Float32Array(N * 3), k = 1;
  for (let i = 0; i < N; i++) { const d = T * i / (N - 1); while (k < pts.length - 1 && L[k] < d) k++; const f = clamp((d - L[k - 1]) / ((L[k] - L[k - 1]) || 1)), a = pts[k - 1], b = pts[k];
    for (let c = 0; c < 3; c++) o[i * 3 + c] = (a[c] || 0) + ((b[c] || 0) - (a[c] || 0)) * f; }
  const r = Math.round(clamp(round / T * N, 0, 40));
  for (let pass = 0; r && pass < 2; pass++) for (let c = 0; c < 3; c++) { const s = new Float32Array(N + 1); for (let i = 0; i < N; i++) s[i + 1] = s[i] + o[i * 3 + c];
    for (let i = 0; i < N; i++) { const q = Math.min(r, i, N - 1 - i); o[i * 3 + c] = (s[i + q + 1] - s[i - q]) / (2 * q + 1); } }
  return o;
}
const rect = e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + scrollY + r.height / 2 }; };
// k: 0 is a full tangle, 1 is a straight line from a to b
function tangle(out, a, b, c, R, k, t) {
  const open = 1 - ease(k), spin = t * .16, cs = Math.cos(spin), sn = Math.sin(spin);
  for (let i = 0; i < N; i++) { const u = i / (N - 1), e = ease((u - .06) / .16) * ease((.94 - u) / .16) * open, w = u * 6.283 * (1 + 0 * k);
    const x = Math.sin(w * 7 + 1) * .74 + Math.sin(w * 11.3) * .42, y = Math.cos(w * 9 + .4) * .7 + Math.sin(w * 5.2 + 2) * .4, z = Math.sin(w * 8.1 + 2) * .7 + Math.cos(w * 12.7) * .35;
    const X = x * cs + z * sn, Z = z * cs - x * sn, lx = a[0] + (b[0] - a[0]) * u, ly = a[1] + (b[1] - a[1]) * u;
    out[i * 3] = lx + (c[0] + X * R[0] - lx) * e; out[i * 3 + 1] = ly + (c[1] + y * R[1] - ly) * e; out[i * 3 + 2] = Z * R[1] * e; }
}

// ---------- Drawing: a two-ply yarn in WebGL, or a flat line where WebGL is missing ----------
let draw, GL = null, slow = 0, ratio = Math.min(devicePixelRatio, 2);
const COL = { red: [.94, .16, .07], pale: [1, .93, .9] };
try {
  const T = THREE, R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' });
  GL = R; const cam = new T.OrthographicCamera(0, 1, 0, -1, -3000, 3000), sc = new T.Scene();
  sc.add(new T.HemisphereLight('#ffffff', '#a02a4a', 1.5)); const sun = new T.DirectionalLight('#ffffff', 2.6); sun.position.set(-.5, .9, .75); sc.add(sun);
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 128);
  for (let i = -130; i < 200; i++) { const m = ((i % 64) + 64) % 64, v = m < 7 ? 105 + m * 16 : 232 + 23 * Math.sin(i * 2.4); g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-2, i); g.lineTo(66, i + 66); g.stroke(); }
  const tx = new T.CanvasTexture(c); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.anisotropy = 4; tx.colorSpace = T.SRGBColorSpace;
  const V = N * (RAD + 1), pos = new T.BufferAttribute(new Float32Array(V * 3), 3), nor = new T.BufferAttribute(new Float32Array(V * 3), 3), uv = new T.BufferAttribute(new Float32Array(V * 2), 2), ix = [];
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < RAD; j++) { const a = i * (RAD + 1) + j, b = a + RAD + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', pos); geo.setAttribute('normal', nor); geo.setAttribute('uv', uv); geo.setIndex(ix);
  const mat = new T.MeshStandardMaterial({ map: tx, bumpMap: tx, bumpScale: 3, roughness: .72, side: T.DoubleSide, toneMapped: false }), yarn = new T.Mesh(geo, mat);
  const shade = new T.Mesh(geo, new T.MeshBasicMaterial({ color: '#24102b', transparent: true, opacity: .17, side: T.DoubleSide, depthFunc: T.LessDepth })); shade.scale.z = 0; shade.position.z = -1500; shade.renderOrder = -1;
  for (const m of [shade, yarn]) { m.frustumCulled = false; sc.add(m); }
  const cos = [], sin = []; for (let j = 0; j <= RAD; j++) { cos[j] = Math.cos(j / RAD * 6.2832); sin[j] = Math.sin(j / RAD * 6.2832); }
  draw = (sy, pale, dt) => {
    const w = innerWidth, h = cv.clientHeight; if (dt > .034 && ratio > 1) { if (++slow > 45) { ratio = Math.max(1, ratio - .35); slow = 0; W = 0; } } else slow = Math.max(0, slow - .3); if (w !== W || h !== H) { W = w; H = h; R.setPixelRatio(ratio); R.setSize(W, H, false); cam.right = W; cam.bottom = -H; cam.updateProjectionMatrix(); }
    mat.color.setRGB(...COL.red.map((v, c) => v + (COL.pale[c] - v) * pale), T.SRGBColorSpace);
    let nx = 0, ny = 0, nz = 1, len = 0; const P = pos.array, Q = nor.array, U = uv.array;
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - 1) * 3, b = Math.min(N - 1, i + 1) * 3, o = i * 3;
      let tx = cur[b] - cur[a], ty = -(cur[b + 1] - cur[a + 1]), tz = cur[b + 2] - cur[a + 2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l; if (i) len += l / 2;
      let d = nx * tx + ny * ty + nz * tz; nx -= d * tx; ny -= d * ty; nz -= d * tz; d = Math.hypot(nx, ny, nz); if (d < .01) { nx = -ty; ny = tx; nz = .01; d = Math.hypot(nx, ny, nz); } nx /= d; ny /= d; nz /= d;
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx, cap = Math.sqrt(clamp(Math.min(i, N - 1 - i) / 3)), r = rad * cap;
      const X = cur[o], Y = -(cur[o + 1] + off[i] - sy), Z = cur[o + 2];
      for (let j = 0; j <= RAD; j++) { const v = i * (RAD + 1) + j, qx = nx * cos[j] + bx * sin[j], qy = ny * cos[j] + by * sin[j], qz = nz * cos[j] + bz * sin[j];
        P[v * 3] = X + qx * r; P[v * 3 + 1] = Y + qy * r; P[v * 3 + 2] = Z + qz * r; Q[v * 3] = qx; Q[v * 3 + 1] = qy; Q[v * 3 + 2] = qz; U[v * 2] = j / RAD; U[v * 2 + 1] = len / (rad * 7); }
    }
    pos.needsUpdate = nor.needsUpdate = uv.needsUpdate = true; shade.position.x = rad * .9; shade.position.y = -rad * 1.5; R.autoClear = false; R.setViewport(0, 0, W, H); R.clear(); window.Worlds?.render?.(sy, dt, W, H, true); R.render(sc, cam);
  };
} catch (e) {
  const g = cv.getContext('2d');
  draw = (sy, pale) => { const w = innerWidth, h = cv.clientHeight; if (w !== W || h !== H) { cv.width = W = w; cv.height = H = h; } if (!g) return; g.clearRect(0, 0, W, H); g.lineCap = g.lineJoin = 'round'; g.lineWidth = rad * 2; g.strokeStyle = pale > .5 ? '#ffede6' : '#ef3319'; g.beginPath(); for (let i = 0; i < N; i++) g.lineTo(cur[i * 3], cur[i * 3 + 1] + off[i] - sy); g.stroke(); };
}

// ---------- Plucking ----------
let px = 0, py = 0, pv = 0;
addEventListener('pointermove', e => { pv = clamp(e.clientY - py, -26, 26); px = e.clientX; py = e.clientY; if (!ready || still.matches) return;
  for (let i = 4; i < N - 4; i++) if (Math.abs(cur[i * 3] - px) < 34 && Math.abs(cur[i * 3 + 1] - scrollY - py) < 20) vel[i] += pv * .16; }, { passive: true });
const string = () => { for (let i = 1; i < N - 1; i++) vel[i] = (vel[i] + (off[i - 1] + off[i + 1] - 2 * off[i]) * .42 - off[i] * .012) * .965; for (let i = 1; i < N - 1; i++) off[i] = clamp(off[i] + vel[i], -46, 46); };

// The opening stays on screen for this many pixels of scrolling
const pinned = () => { const s = $('top'); return Math.max(1, s.offsetHeight - s.firstElementChild.offsetHeight); }; let pin = 0;
function measure() { stops = [...document.querySelectorAll('[data-t]')].map(s => ({ id: s.dataset.t, y: rect(s.querySelector('.stage') || s.querySelector('#time')).cy + (s.id === 'top' ? pinned() - clamp(scrollY, 0, pinned()) : 0) })); }
function frame(dt) {
  time += dt; if (!stops.length) return; const sy = scrollY, mid = sy + innerHeight * .5; let i = 0; while (i < stops.length - 2 && stops[i + 1].y < mid) i++;
  const a = stops[i], b = stops[i + 1], f = ease(((mid - a.y) / (b.y - a.y) - .3) / .4); rad = (innerWidth < 860 ? 6.5 : 9) * ((RAD_OF[a.id] || 1) * (1 - f) + (RAD_OF[b.id] || 1) * f);
  { const p = clamp(sy, 0, pinned()), d = p - pin; pin = p; if (d && a.id === 'hero') for (let j = 1; j < N * 3; j += 3) cur[j] += d * (1 - f); }
  const run = (s, out) => { const r = shapes[s.id]?.(out, time); if (r) out.set(r); };
  if (f < 1) run(a, A); if (f > 0) run(b, B); const src = f < 1 ? A : B, k = !ready || still.matches ? 1 : 1 - Math.pow(.0009, dt);
  for (let j = 0; j < N * 3; j++) { const t = f > 0 && f < 1 ? A[j] + (B[j] - A[j]) * f : src[j]; cur[j] += (t - cur[j]) * k; }
  ready = true; string(); Thread.quiet ? window.Worlds?.render?.(sy, dt, innerWidth, cv.clientHeight, false) : draw(sy, b.id === 'end' ? f : 0, dt);
}
let last = 0, n = 0;
const loop = t => { if (!Thread.stop) { if (!(n++ % 40)) measure(); frame(Math.min(.05, (t - last) / 1000)); last = t; Thread.tick?.(t); } requestAnimationFrame(loop); };
window.Thread = { R: GL, N, cur, shapes, path, rect, tangle, pinned, clamp, ease, still, measure, frame, start() { measure(); new ResizeObserver(measure).observe(document.body); addEventListener('resize', measure); document.fonts?.ready.then(measure); requestAnimationFrame(loop); } };
}
