// Kamera peta: lensa cembung, geser, zoom, dan pemusatan
const cam = {
    x: 0,
    y: 0,
    z: .8
};
let W = 0,
    H = 0,
    anim = 0,
    flying = false;
const baseZ = () => Math.max(.56, Math.min(.82, Math.min(W, H) / 760));
// lensa: pembesaran di tengah, kembali normal di tepi
function project(x, y) {
    const dx = (x - cam.x) * cam.z,
        dy = (y - cam.y) * cam.z,
        R = Math.hypot(W, H) * .52,
        t = Math.min(1, Math.hypot(dx, dy) / R),
        f = 1 - t * t,
        m = 1 + .24 * f;
    return {
        x: W / 2 + dx * m,
        y: H / 2 + dy * m,
        f,
        t
    }
}
const xy = p => p.x.toFixed(1) + ' ' + p.y.toFixed(1);

function render() {
    W = box.clientWidth;
    H = box.clientHeight;
    if (!W) return;
    let d = '';
    const step = 150,
        hw = W / cam.z * .62,
        hh = H / cam.z * .62;
    for (const v of [0, 1]) {
        const c = v ? cam.y : cam.x,
            o = v ? cam.x : cam.y,
            a = v ? hh : hw,
            b = v ? hw : hh;
        for (let g = Math.ceil((c - a) / step) * step; g <= c + a; g += step)
            for (let k = 0; k <= 16; k++) {
                const u = o - b + k * b / 8,
                    p = v ? project(u, g) : project(g, u);
                d += (k ? 'L' : 'M') + xy(p)
            }
    }
    grid.setAttribute('d', d);
    items.forEach(it => {
        const p = project(it.x, it.y),
            s = cam.z * (.88 + .34 * p.f);
        it.el.style.transform = it.node ? `translate(${p.x}px,${p.y}px) translate(-50%,-34px) scale(${s})` : `translate(${p.x}px,${p.y}px) translate(-50%,-50%) scale(${s})`;
        it.el.style.zIndex = it === core ? 2 : 1
    });
    edges.forEach(([a, b, , glow, line]) => {
        const p = project(a.x, a.y),
            q = project(b.x, b.y),
            m = project((a.x + b.x) / 2, (a.y + b.y) / 2),
            c = {
                x: 2 * m.x - (p.x + q.x) / 2,
                y: 2 * m.y - (p.y + q.y) / 2
            },
            s = `M${xy(p)}Q${xy(c)} ${xy(q)}`;
        line.setAttribute('d', s);
        if (glow) glow.setAttribute('d', s)
    })
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
    zMin = () => clamp(Math.min(W / (world.x1 - world.x0), H / (world.y1 - world.y0)) * .95, .12, .4),
    limit = () => {
        cam.x = clamp(cam.x, world.x0, world.x1);
        cam.y = clamp(cam.y, world.y0, world.y1);
        cam.z = clamp(cam.z, zMin(), 1.3)
    };
const calm = matchMedia('(prefers-reduced-motion:reduce)');

function fly(x, y, z, smooth = true, done) {
    stopZoom();
    cancelAnimationFrame(anim);
    flying = false;
    const from = {
            ...cam
        },
        t0 = performance.now();
    if (!smooth || calm.matches) {
        Object.assign(cam, {
            x,
            y,
            z
        });
        limit();
        render();
        if (done) done();
        return
    }
    flying = true;
    (function tick(now) {
        const k = clamp((now - t0) / 600, 0, 1),
            e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        cam.x = from.x + (x - from.x) * e;
        cam.y = from.y + (y - from.y) * e;
        cam.z = from.z + (z - from.z) * e;
        limit();
        render();
        if (k < 1) anim = requestAnimationFrame(tick);
        else {
            flying = false;
            if (done) done()
        }
    })(t0)
}

function focusSkill(it, done) {
    hideTip();
    fly(it.x, it.y, Math.max(cam.z, baseZ()), true, done)
}
const press = n => all('#branches button')
    .forEach(c => c.setAttribute('aria-pressed', c.textContent === n));

function home(smooth = true) {
    hideTip();
    press('Pusat');
    fly(0, 0, W > 760 ? .6 : .56, smooth)
}

function goBranch(name) {
    hideTip();
    press(name);
    const {
        hub,
        pts
    } = hubs[name], P = [hub, ...pts], xs = P.map(p => p.x), ys = P.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const z = clamp(Math.min(W / (x1 - x0 + 220), H / (y1 - y0 + 220)), baseZ() * .9, baseZ() * 1.05);
    // cabang yang lebih besar dari layar dimulai dari sisi dekat pusat
    const aim = (a, b, size, h) => (b - a + 130) * z <= size ? (a + b) / 2 : clamp(h, a + size / z * .32, b - size / z * .32);
    fly(aim(x0, x1, W, hub.x), aim(y0, y1, H, hub.y), z)
}
let zGoal = 0,
    zRaf = 0,
    zAt = [0, 0];
// ax, ay = jarak titik jangkar dari tengah peta, dalam piksel layar
function zoomAt(z, ax, ay) {
    const m = 1 + .24 * (1 - Math.min(1, (Math.hypot(ax, ay) / (Math.hypot(W, H) * .52)) ** 2)),
        old = cam.z;
    cam.z = clamp(z, zMin(), 1.3);
    const d = (1 / old - 1 / cam.z) / m;
    cam.x += ax * d;
    cam.y += ay * d;
    limit()
}

function stopZoom() {
    cancelAnimationFrame(zRaf);
    zRaf = 0;
    zGoal = 0
}

function zoom(k, ax = 0, ay = 0) {
    hideTip();
    cancelAnimationFrame(anim);
    flying = false;
    zGoal = clamp((zGoal || cam.z) * k, zMin(), 1.3);
    zAt = [ax, ay];
    if (calm.matches) {
        zoomAt(zGoal, ax, ay);
        render();
        zGoal = 0;
        return
    }
    if (zRaf) return;
    let last = performance.now();
    zRaf = requestAnimationFrame(function step(now) {
        const dt = Math.min(50, Math.max(0, now - last));
        last = now;
        let z = cam.z * Math.pow(zGoal / cam.z, 1 - Math.exp(-dt / 110));
        const end = Math.abs(z / zGoal - 1) < .002;
        if (end) z = zGoal;
        zoomAt(z, ...zAt);
        render();
        if (end) {
            zRaf = 0;
            zGoal = 0
        } else zRaf = requestAnimationFrame(step)
    })
}
$('#zin')
    .onclick = () => zoom(1.25);
$('#zout')
    .onclick = () => zoom(1 / 1.25);
$('#zhome')
    .onclick = () => home();
// geser satu jari / mouse, cubit dua jari; klik dibatalkan bila sudah menggeser
const ptr = new Map();
let moved = 0,
    dragged = false;
box.addEventListener('pointerdown', e => {
    if (e.target.closest('.tools') || e.button > 0) return;
    stopZoom();
    cancelAnimationFrame(anim);
    flying = false;
    if (!ptr.size) {
        moved = 0;
        dragged = false
    }
    ptr.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY
    })
});
addEventListener('pointermove', e => {
    const p = ptr.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x,
        dy = e.clientY - p.y;
    if (ptr.size === 2) {
        const [a, b] = [...ptr.values()], before = Math.hypot(a.x - b.x, a.y - b.y);
        p.x = e.clientX;
        p.y = e.clientY;
        const r = box.getBoundingClientRect();
        zoomAt(cam.z * Math.hypot(a.x - b.x, a.y - b.y) / (before || 1), (a.x + b.x) / 2 - r.left - W / 2, (a.y + b.y) / 2 - r.top - H / 2);
        cam.x -= dx / 2 / cam.z;
        cam.y -= dy / 2 / cam.z;
        dragged = true
    } else {
        moved += Math.hypot(dx, dy);
        if (!dragged && moved < 7) {
            p.x = e.clientX;
            p.y = e.clientY;
            return
        }
        dragged = true;
        cam.x -= dx / (cam.z * 1.12);
        cam.y -= dy / (cam.z * 1.12);
        p.x = e.clientX;
        p.y = e.clientY
    }
    box.classList.add('drag');
    hideTip();
    press('');
    limit();
    render()
});
const release = e => {
    ptr.delete(e.pointerId);
    if (!ptr.size) box.classList.remove('drag')
};
addEventListener('pointerup', release);
addEventListener('pointercancel', release);
box.addEventListener('click', e => {
    if (dragged && e.detail) {
        e.stopPropagation();
        e.preventDefault();
        dragged = false
    }
}, true);
box.addEventListener('wheel', e => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    const r = box.getBoundingClientRect(),
        d = clamp(e.deltaY * (e.deltaMode ? 16 : 1), -60, 60);
    zoom(Math.exp(-d * .003), e.clientX - r.left - W / 2, e.clientY - r.top - H / 2)
}, {
    passive: false
});
box.addEventListener('keydown', e => {
    const k = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1]
    } [e.key];
    if (!k) return;
    e.preventDefault();
    hideTip();
    fly(cam.x + k[0] * 90 / cam.z, cam.y + k[1] * 90 / cam.z, cam.z, false)
});
box.addEventListener('scroll', () => {
    box.scrollLeft = 0;
    box.scrollTop = 0
});
['Pusat', ...names].forEach(k => {
    const c = document.createElement('button');
    c.type = 'button';
    c.className = 'chip';
    c.textContent = k;
    c.onclick = () => k === 'Pusat' ? home() : goBranch(k);
    $('#branches')
        .append(c)
});
const flat = Object.values(TREE)
    .flat(),
    got = flat.filter(n => n[5])
    .length;
$('#count')
    .textContent = `${got} dipelajari · ${flat.length-got} terkunci · ${names.length} cabang`;
W = box.clientWidth;
H = box.clientHeight;
home(false);
new ResizeObserver(() => {
        hideTip();
        limit();
        render()
    })
    .observe(box);
