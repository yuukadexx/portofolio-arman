// peta radial: sudut tiap skill dihitung dari struktur cabang, jari-jari dihitung otomatis agar tidak bertabrakan (lihat relayout), lalu diproyeksikan dengan lensa cembung saat digambar
const box = $('#tree'),
    NS = 'http://www.w3.org/2000/svg',
    names = Object.keys(TREE);
const leaves = (L, i) => {
    const k = L.map((n, j) => n[4][0] === i ? j : -1)
        .filter(j => j >= 0);
    return k.length ? k.reduce((a, j) => a + leaves(L, j), 0) : 1
};
const roots = L => L.map((n, j) => n[4].length ? -1 : j)
    .filter(j => j >= 0);
const weight = k => Math.max(2, roots(TREE[k])
    .reduce((a, i) => a + leaves(TREE[k], i), 0)) + .35;
const total = names.reduce((a, k) => a + weight(k), 0),
    polar = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
const items = [],
    edges = [],
    hubs = {};
const iconObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const image = entry.target;
            image.src = image.dataset.src;
            iconObserver.unobserve(image)
        })
    }, {
        root: box,
        rootMargin: '120px'
    })
    : null;

function make(tag, cls) {
    const e = document.createElement(tag);
    e.className = cls;
    if (tag === 'button') e.type = 'button';
    box.append(e);
    return e
}
const svg = document.createElementNS(NS, 'svg');
svg.setAttribute('aria-hidden', 'true');
box.append(svg);
const path = c => {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('class', c);
    svg.append(p);
    return p
};
const grid = path('grid');
const core = {
    x: 0,
    y: 0
};
let angle = -Math.PI / 2 - weight(names[0]) / total * Math.PI;
names.forEach(name => {
    const L = TREE[name],
        span = weight(name) / total * Math.PI * 2,
        mid = angle + span / 2;
    const count = roots(L)
        .reduce((a, i) => a + leaves(L, i), 0),
        slot = span / Math.max(count, weight(name));
    let cursor = mid - slot * count / 2;
    const pos = [];
    (function lay(ids, depth) {
        ids.forEach(i => {
            const kids = L.map((n, j) => n[4][0] === i ? j : -1)
                .filter(j => j >= 0);
            let a;
            if (kids.length) {
                lay(kids, depth + 1);
                a = (pos[kids[0]].a + pos[kids[kids.length - 1]].a) / 2
            } else {
                a = cursor + slot / 2;
                cursor += slot
            }
            pos[i] = {
                a,
                depth
            }
        })
    })(roots(L), 0);
    const open = L.filter(n => n[5])
        .length,
        [hx, hy] = polar(300, mid);
    const hub = make('button', 'hub');
    hub.append(document.createTextNode(name));
    const hubCount = document.createElement('small');
    hubCount.textContent = `${open}/${L.length} terbuka`;
    hub.append(hubCount);
    hub.onclick = () => goBranch(name);
    const H = {
        el: hub,
        x: hx,
        y: hy,
        a: mid,
        name
    };
    items.push(H);
    hubs[name] = {
        hub: H,
        pts: []
    };
    edges.push([core, H, open > 0]);
    L.forEach((n, i) => {
        const b = make('button', 'node ' + (n[5] ? 'learn' : 'lock'));
        const hex = document.createElement('span');
        hex.className = 'hex';
        const iconWrap = document.createElement('b');
        const image = document.createElement('img');
        image.dataset.src = `${ICON[n[0]]}?v=${ASSET_VERSION}`;
        image.alt = '';
        image.width = 34;
        image.height = 34;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.draggable = false;
        iconWrap.append(image);
        hex.append(iconWrap);
        b.append(hex);
        if (iconObserver) iconObserver.observe(image);
        else image.src = image.dataset.src;
        if (!n[5]) {
            const badge = document.createElement('span');
            badge.className = 'badge';
            const lock = document.createElementNS(NS, 'svg');
            lock.setAttribute('viewBox', '0 0 24 24');
            lock.setAttribute('fill', 'none');
            lock.setAttribute('stroke', 'currentColor');
            lock.setAttribute('stroke-width', '2.5');
            lock.setAttribute('aria-hidden', 'true');
            const lockPath = document.createElementNS(NS, 'path');
            lockPath.setAttribute('d', 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4');
            lock.append(lockPath);
            badge.append(lock);
            b.append(badge);
        }
        const label = document.createElement('em');
        label.textContent = n[0];
        b.append(label);
        b.setAttribute('aria-label', n[0] + (n[5] ? ', sudah dipelajari' : ', terkunci'));
        b.setAttribute('aria-pressed', false);
        const it = {
            el: b,
            x: 0,
            y: 0,
            a: pos[i].a,
            depth: pos[i].depth,
            node: true
        };
        items.push(it);
        hubs[name].pts.push(it);
        let kind = '';
        b.onpointerdown = e => kind = e.pointerType;
        b.onclick = e => {
            const m = e.detail && kind === 'mouse';
            kind = '';
            press(name);
            focusSkill(it, () => {
                if (m) {
                    showTip(L, i, b);
                    pinned = true
                } else openPop(L, i, b)
            })
        };
        b.onpointerenter = e => {
            if (e.pointerType === 'mouse' && !box.classList.contains('drag') && !flying && !pinned) showTip(L, i, b)
        };
        b.onpointerleave = e => {
            if (e.pointerType === 'mouse' && !pinned) later()
        };
        b.onfocus = () => {
            if (b.matches(':focus-visible')) {
                fly(it.x, it.y, cam.z, false);
                showTip(L, i, b)
            }
        };
        b.onblur = () => {
            if (!pinned) later()
        }
    });
    L.forEach((n, i) => edges.push([n[4].length ? hubs[name].pts[n[4][0]] : H, hubs[name].pts[i], !!n[5]]));
    angle += span
});
const coreEl = make('button', 'core');
const die = document.createElement('i');
die.className = 'die';
const coreLabel = document.createElement('span');
coreLabel.append(document.createTextNode('AH'));
const coreCaption = document.createElement('small');
coreCaption.textContent = 'CORE';
coreLabel.append(coreCaption);
die.append(coreLabel);
coreEl.append(die);
coreEl.setAttribute('aria-label', 'Kembali ke pusat skill tree');
coreEl.onclick = () => home();
core.el = coreEl;
items.push(core);
// Tata letak adaptif. Tiap skill punya kotak (lebar, tinggi, dan label dua baris). Lapisan dari pusat ke luar
// dilebarkan sedikit demi sedikit sampai tidak ada kotak yang menimpa kotak lain, jadi menambah skill
// atau cabang baru tidak perlu mengatur posisi manual. `world` menyimpan batas isi peta untuk kamera.
const BASE_R = 680,
    STEP_R = 200,
    world = {
        x0: -1500,
        x1: 1500,
        y0: -1500,
        y1: 1500
    },
    WORLD_PAD = 260;

function rectOf(it, x = it.x, y = it.y) {
    if (it.node) return [x - 72, x + 72, y - 44, y + 106];
    if (it === core) return [x - 90, x + 90, y - 90, y + 90];
    const w = Math.max(150, it.el.offsetWidth) + 48;
    return [x - w / 2, x + w / 2, y - 42, y + 42]
}
const hit = (a, b) => a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3];

function relayout() {
    const placed = [rectOf(core, 0, 0)];
    names.forEach(n => {
        const H = hubs[n].hub;
        let r = 300;
        for (let k = 0; k < 300; k++) {
            const q = polar(r, H.a);
            H.x = q[0];
            H.y = q[1];
            if (!placed.some(p => hit(rectOf(H), p))) break;
            r += 10
        }
        placed.push(rectOf(H))
    });
    const rings = names.map(n => hubs[n].pts),
        rad = names.map(() => []),
        deep = Math.max(...items.filter(i => i.node)
            .map(i => i.depth));
    for (let d = 0; d <= deep; d++) rings.forEach((pts, b) => {
        const ring = pts.filter(p => p.depth === d);
        if (!ring.length) return;
        let r = d ? rad[b][d - 1] + STEP_R : BASE_R;
        for (let k = 0; k < 600; k++) {
            ring.forEach(p => {
                const q = polar(r, p.a);
                p.x = q[0];
                p.y = q[1]
            });
            const rs = ring.map(p => rectOf(p));
            if (!rs.some((a, i) => placed.some(q => hit(a, q)) || rs.some((c, j) => j > i && hit(a, c)))) break;
            r += 12
        }
        rad[b][d] = r;
        ring.forEach(p => placed.push(rectOf(p)))
    });
    const R = items.map(i => rectOf(i));
    world.x0 = Math.min(...R.map(r => r[0])) - WORLD_PAD;
    world.x1 = Math.max(...R.map(r => r[1])) + WORLD_PAD;
    world.y0 = Math.min(...R.map(r => r[2])) - WORLD_PAD;
    world.y1 = Math.max(...R.map(r => r[3])) + WORLD_PAD
}
relayout();
const prof = document.createElement('div');
prof.id = 'prof';
prof.setAttribute('role', 'tooltip');
prof.hidden = true;
const profileKicker = document.createElement('div');
profileKicker.className = 'kicker';
profileKicker.textContent = 'PROFIL ARMAN';
const profileName = document.createElement('b');
profileName.textContent = 'Arman Hardiansyah';
const profileEducation = document.createElement('p');
profileEducation.append(document.createTextNode('Mahasiswa Sistem Informasi'));
profileEducation.append(document.createElement('br'));
profileEducation.append(document.createTextNode('Institut Pendidikan Indonesia'));
const profileStat = document.createElement('p');
profileStat.className = 'stat';
profileStat.textContent = `${Object.values(TREE).flat().filter(n => n[5]).length} keahlian dipelajari · 4 proyek`;
prof.append(profileKicker, profileName, profileEducation, profileStat);
document.body.append(prof);
// hanya mouse: sentuhan dan keyboard tidak memunculkan profil
coreEl.onpointerenter = e => {
    if (e.pointerType !== 'mouse' || box.classList.contains('drag') || flying) return;
    hideTip();
    prof.hidden = false;
    const r = coreEl.getBoundingClientRect(),
        w = prof.offsetWidth,
        vw = document.documentElement.clientWidth;
    let x = r.right + 18;
    if (x + w > vw - 8) x = r.left - w - 18;
    prof.style.left = Math.max(8, x) + scrollX + 'px';
    prof.style.top = Math.max(8, r.top + r.height / 2 - prof.offsetHeight / 2) + scrollY + 'px'
};
coreEl.onpointerleave = () => prof.hidden = true;
edges.forEach(e => {
    if (e[2]) e.push(path('glow'));
    else e.push(null);
    e.push(path('edge' + (e[2] ? ' open' : '')))
});
items.forEach(it => {
    if (it.el.onfocus === null) it.el.onfocus = () => {
        if (it.el.matches(':focus-visible')) fly(it.x, it.y, cam.z, false)
    }
});
const shade = document.createElement('div');
shade.className = 'shade';
box.append(shade);
const tools = document.createElement('div');
tools.className = 'tools';
[
    ['zout', 'Perkecil', '−'],
    ['zin', 'Perbesar', '+'],
    ['zhome', 'Pusat', 'Pusat']
].forEach(([id, label, text]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = id;
    if (id !== 'zhome') button.setAttribute('aria-label', label);
    button.textContent = text;
    tools.append(button);
});
box.append(tools);
