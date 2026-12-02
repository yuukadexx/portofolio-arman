// Detail proyek, filter, Cipher Lab, salin kontak, dan menu aktif
const $ = s => document.querySelector(s),
    all = s => document.querySelectorAll(s);
let cur = 0;

function show(i) {
    cur = (i + 4) % 4;
    const q = Q[cur];
    $('#dk').textContent = 'DETAIL PROYEK 0' + (cur + 1);
    $('#dt').textContent = q[0];
    $('#dd').replaceChildren(...[
        ['Kategori', q[1]],
        ['Tentang', q[2]],
        ['Fokus', q[3]]
    ].flatMap(([a, b]) => {
        const t = document.createElement('dt'),
            d = document.createElement('dd');
        t.textContent = a;
        d.textContent = b;
        return [t, d]
    }));
    if (!$('#dlg').open) $('#dlg').showModal()
}
all('[data-open]').forEach(b => b.onclick = () => show(b.dataset.open - 1));
all('[data-mission]').forEach(b => b.onclick = () => show(b.dataset.mission - 1));
$('#prev').onclick = () => show(cur - 1);
$('#next').onclick = () => show(cur + 1);
$('#close').onclick = () => $('#dlg').close();
$('#dlg').onclick = e => {
    if (e.target === $('#dlg')) $('#dlg').close()
};
all('.chip[data-f]').forEach(c => c.onclick = () => {
    all('.chip[data-f]').forEach(x => x.setAttribute('aria-pressed', x === c));
    all('.quest').forEach(q => q.hidden = c.dataset.f !== 'all' && q.dataset.type !== c.dataset.f)
});

function enc() {
    const n = +$('#shift').value;
    $('#sv').textContent = n;
    $('#out').textContent = $('#msg').value.replace(/[a-z]/gi, c => {
        const b = c <= 'Z' ? 65 : 97;
        return String.fromCharCode((c.charCodeAt(0) - b + n) % 26 + b)
    })
}
$('#msg').oninput = $('#shift').oninput = enc;
all('[data-copy]').forEach(b => b.onclick = () => {
    const t = b.dataset.copy,
        done = m => {
            b.textContent = m;
            setTimeout(() => b.textContent = 'Salin', 1800)
        };
    const fallback = () => {
        const r = document.createRange();
        r.selectNodeContents(b.closest('li').querySelector('.val'));
        getSelection().removeAllRanges();
        getSelection().addRange(r);
        done('Teks dipilih')
    };
    navigator.clipboard ? navigator.clipboard.writeText(t).then(() => done('Tersalin ✓'), fallback) : fallback()
});
const links = [...all('nav a')],
    sections = links.map(a => $(a.hash));
let navFrame = 0,
    activeSection = '';

function updateActiveNav() {
    navFrame = 0;
    let id = 'lobby';
    sections.forEach(section => {
        if (section.getBoundingClientRect().top < innerHeight * .4) id = section.id
    });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = 'kontak';
    if (id === activeSection) return;
    activeSection = id;
    links.forEach(a => {
        const active = a.hash === '#' + id;
        a.classList.toggle('on', active);
        if (active) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current')
    })
}

addEventListener('scroll', () => {
    if (!navFrame) navFrame = requestAnimationFrame(updateActiveNav)
}, {
    passive: true
});