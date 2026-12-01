// Tooltip (mouse) dan popup (sentuh) untuk detail skill
function pick(list, i) {
    const n = list[i];
    const v = LEVEL[n[0]] || 0;
    $('#meter')
        .hidden = !n[5];
    all('#meter i')
        .forEach((e, k) => e.classList.toggle('on', k < v));
    $('#lvt')
        .textContent = n[5] ? 'Level: ' + LV[v] + (v ? ' dari 4' : '') : '';
    $('#ns')
        .textContent = n[5] ? '✓ SUDAH DIPELAJARI' : 'TERKUNCI · BELUM DIPELAJARI';
    $('#nn')
        .textContent = n[0];
    $('#nd')
        .textContent = n[6];
    $('#np')
        .textContent = n[4].length ? 'Jalur dari: ' + n[4].map(p => list[p][0])
        .join(', ') : 'Awal jalur di cabang ini.'
}
const tip = $('#tip'),
    sk = $('#sk');
let timer, pinned = false;

function hideTip() {
    clearTimeout(timer);
    tip.hidden = true;
    pinned = false;
    const pf = $('#prof');
    if (pf) pf.hidden = true;
    all('.node')
        .forEach(b => {
            b.setAttribute('aria-pressed', false);
            b.removeAttribute('aria-describedby')
        })
}

function showTip(L, i, b) {
    clearTimeout(timer);
    hideTip();
    tip.append($('#info'));
    pick(L, i);
    tip.hidden = false;
    b.setAttribute('aria-describedby', 'tip');
    b.setAttribute('aria-pressed', true);
    const r = b.querySelector('.hex')
        .getBoundingClientRect(),
        w = tip.offsetWidth,
        h = tip.offsetHeight,
        vw = document.documentElement.clientWidth;
    let x = r.right + 14,
        y = r.top + r.height / 2 - h / 2;
    if (x + w > vw - 8) x = r.left - w - 14;
    if (x < 8) x = Math.max(8, (vw - w) / 2), y = r.top - h - 10 < 8 ? r.bottom + 44 : r.top - h - 10;
    tip.style.left = x + scrollX + 'px';
    tip.style.top = Math.max(8, Math.min(y, innerHeight - h - 8)) + scrollY + 'px'
}

function later() {
    clearTimeout(timer);
    timer = setTimeout(hideTip, 180)
}

function openPop(L, i, b) {
    hideTip();
    b.setAttribute('aria-pressed', true);
    sk.append($('#info'));
    pick(L, i);
    sk.showModal()
}
tip.onpointerenter = () => clearTimeout(timer);
tip.onpointerleave = later;
$('#skclose')
    .onclick = () => sk.close();
sk.onclick = e => {
    if (e.target === sk) {
        const r = sk.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sk.close()
    }
};
sk.onclose = () => all('.node')
    .forEach(b => b.setAttribute('aria-pressed', false));
addEventListener('resize', hideTip);
addEventListener('pointerdown', e => {
    if (!e.target.closest('.node,#tip')) hideTip()
});
addEventListener('keydown', e => {
    if (e.key === 'Escape') hideTip()
});
