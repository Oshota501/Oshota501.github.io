// デジタル信号処理ノート シミュレータ群
// 該当する要素があるページでだけ動く
(() => {
'use strict';
const RED = '#d0021b', BLUE = '#0b4fd8', GRAY = '#999';
const $ = (id) => document.getElementById(id);
const TAU = 2 * Math.PI;

/* ---------- canvas ヘルパ ---------- */
function setup(cv, h) {
    const dpr = window.devicePixelRatio || 1;
    const H = h || +(cv.dataset.h || (cv.dataset.h = cv.getAttribute('height')));
    cv.style.height = H + 'px';
    const W = cv.clientWidth || 600;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    c.font = '11px sans-serif';
    c.lineWidth = 1;
    return { c, W, H };
}
// 枠と目盛りを描き、座標変換を返す
function frame(c, a, xr, yr, o = {}) {
    const X = (v) => a.x + (v - xr[0]) / (xr[1] - xr[0]) * a.w;
    const Y = (v) => a.y + a.h - (v - yr[0]) / (yr[1] - yr[0]) * a.h;
    c.save();
    c.strokeStyle = '#ccc'; c.fillStyle = '#333'; c.lineWidth = 1;
    c.strokeRect(a.x, a.y, a.w, a.h);
    c.textAlign = 'center'; c.textBaseline = 'top';
    (o.xt || []).forEach((v) => {
        c.beginPath(); c.moveTo(X(v), a.y + a.h); c.lineTo(X(v), a.y + a.h + 3); c.stroke();
        c.fillText(o.xf ? o.xf(v) : v, X(v), a.y + a.h + 4);
    });
    c.textAlign = 'right'; c.textBaseline = 'middle';
    (o.yt || []).forEach((v) => {
        c.strokeStyle = '#eee';
        c.beginPath(); c.moveTo(a.x, Y(v)); c.lineTo(a.x + a.w, Y(v)); c.stroke();
        c.fillText(v, a.x - 4, Y(v));
    });
    if (yr[0] < 0 && yr[1] > 0) {
        c.strokeStyle = '#000';
        c.beginPath(); c.moveTo(a.x, Y(0)); c.lineTo(a.x + a.w, Y(0)); c.stroke();
    }
    if (o.title) { c.textAlign = 'left'; c.textBaseline = 'bottom'; c.fillStyle = '#000'; c.fillText(o.title, a.x, a.y - 3); }
    if (o.xl) { c.textAlign = 'right'; c.textBaseline = 'bottom'; c.fillStyle = '#333'; c.fillText(o.xl, a.x + a.w, a.y - 3); }
    c.restore();
    return { X, Y };
}
function stem(c, x, y0, y, color, fill = true, r = 3) {
    c.strokeStyle = color; c.fillStyle = fill ? color : '#fff'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y); c.stroke();
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke();
    c.lineWidth = 1;
}
function curve(c, f, n, color, dash, lw = 1.5) {
    c.save();
    c.strokeStyle = color; c.lineWidth = lw; c.setLineDash(dash || []);
    c.beginPath();
    for (let i = 0; i <= n; i++) { const [x, y] = f(i / n); if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.stroke();
    c.restore();
}
const clip = (c, a, fn) => { c.save(); c.beginPath(); c.rect(a.x, a.y, a.w, a.h); c.clip(); fn(); c.restore(); };
const range = (a, b, s = 1) => { const r = []; for (let v = a; v <= b + 1e-9; v += s) r.push(+v.toFixed(6)); return r; };
function niceTicks(lo, hi, n = 5) {
    const raw = (hi - lo) / n, p = 10 ** Math.floor(Math.log10(raw));
    const s = [1, 2, 2.5, 5, 10].map((m) => m * p).find((v) => v >= raw);
    return range(Math.ceil(lo / s) * s, hi, s);
}
const tex = (el, s) => { el.innerHTML = s; window.DSP && window.DSP.renderMath(el); };
function bind(ids, draw) {
    ids.forEach((id) => {
        const el = $(id), out = $(id + 'v');
        const upd = () => { if (out) out.textContent = el.value; };
        el.addEventListener('input', () => { upd(); draw(); });
        upd();
    });
    window.addEventListener('resize', draw);
    draw();
}

/* ---------- 2章: 畳み込み ---------- */
function initConv() {
    if (!$('cv-canvas')) return;
    const parse = (s) => { const a = s.split(/[,\s]+/).filter(Boolean).map(Number).filter((v) => isFinite(v)); return a.length ? a.slice(0, 8) : [0]; };
    const draw = () => {
        const x = parse($('cv-x').value), h = parse($('cv-h').value);
        const L = x.length, M = h.length, ny = L + M - 1;
        const y = new Array(ny).fill(0);
        x.forEach((xv, i) => h.forEach((hv, k) => { y[i + k] += xv * hv; }));
        const sl = $('cv-n'); sl.max = ny; if (+sl.value > ny) sl.value = ny;
        const n = +sl.value; $('cv-nv').textContent = n;
        const { c, W, H } = setup($('cv-canvas'));
        const kr = [-M - 0.5, ny + 0.5], kt = range(-M, ny);
        const rh = (H - 3 * 34) / 3;
        const amp = (a) => { const m = Math.max(1, ...a.map(Math.abs)); return [-m * 1.25, m * 1.25]; };
        const rows = [0, 1, 2].map((i) => ({ x: 34, y: 18 + i * (rh + 34), w: W - 46, h: rh }));
        // x[k]
        let f = frame(c, rows[0], kr, amp(x), { xt: kt, title: 'x[k]', xl: 'k' });
        x.forEach((v, k) => stem(c, f.X(k), f.Y(0), f.Y(v), '#000'));
        // h[n-k]
        f = frame(c, rows[1], kr, amp(h), { xt: kt, title: `h[n−k]   (n = ${n})`, xl: 'k' });
        for (let k = n - M + 1; k <= n; k++) stem(c, f.X(k), f.Y(0), f.Y(h[n - k]), RED);
        c.fillStyle = 'rgba(208,2,27,.08)';
        c.fillRect(f.X(n - M + 0.5), rows[1].y, f.X(n + 0.5) - f.X(n - M + 0.5), rows[1].h);
        // y[n]
        f = frame(c, rows[2], kr, amp(y), { xt: kt, title: 'y[n] = x[n] * h[n]', xl: 'n' });
        y.forEach((v, i) => stem(c, f.X(i), f.Y(0), f.Y(v), BLUE, i === n, i === n ? 5 : 3));
        // 式
        const terms = [];
        for (let k = 0; k < L; k++) if (n - k >= 0 && n - k < M) terms.push([k, n - k]);
        const val = n >= 0 && n < ny ? y[n] : 0;
        const p = (v) => (v < 0 ? `(${v})` : `${v}`);
        const s = terms.length
            ? `$y[${n}]=${terms.map(([k, m]) => `x[${k}]h[${m}]`).join('+')}=${terms.map(([k, m]) => `${p(x[k])}\\cdot${p(h[m])}`).join('+')}=$ <span class="b">$${+val.toFixed(6)}$</span>`
            : `$y[${n}]=0$ ($x[k]$ と $h[n-k]$ が重ならない)`;
        tex($('cv-expr'), `${s} 全体: $y[n]=\\{${y.map((v) => +v.toFixed(6)).join(',\\,')}\\}$(長さ $${L}+${M}-1=${ny}$)`);
    };
    ['cv-x', 'cv-h'].forEach((id) => $(id).addEventListener('input', draw));
    bind(['cv-n'], draw);
}

/* ---------- 5章: 極と周波数特性 ---------- */
function initPole() {
    if (!$('pz-canvas')) return;
    const draw = () => {
        const r = +$('pz-r').value, thd = +$('pz-th').value, th = thd * Math.PI / 180;
        const cv = $('pz-canvas');
        const stack = (cv.clientWidth || 600) < 560;
        const { c, W, H } = setup(cv, stack ? 720 : 300);
        const pan = stack
            ? [0, 1, 2].map((i) => ({ x: 40, y: 22 + i * 240, w: W - 54, h: 190 }))
            : [0, 1, 2].map((i) => ({ x: 40 + i * (W / 3), y: 22, w: W / 3 - 54, h: H - 48 }));
        // z 平面
        let a = pan[0];
        const side = Math.min(a.w, a.h), sq = { x: a.x + (a.w - side) / 2, y: a.y + (a.h - side) / 2, w: side, h: side };
        let f = frame(c, sq, [-1.4, 1.4], [-1.4, 1.4], { xt: [-1, 0, 1], yt: [-1, 0, 1], title: 'z 平面' });
        c.strokeStyle = '#000'; c.beginPath(); c.moveTo(f.X(0), sq.y); c.lineTo(f.X(0), sq.y + side); c.stroke();
        c.setLineDash([4, 3]); c.beginPath(); c.arc(f.X(0), f.Y(0), f.X(1) - f.X(0), 0, TAU); c.stroke(); c.setLineDash([]);
        c.strokeStyle = RED; c.lineWidth = 2.5;
        [th, -th].forEach((t) => {
            const px = f.X(r * Math.cos(t)), py = f.Y(r * Math.sin(t));
            c.beginPath(); c.moveTo(px - 5, py - 5); c.lineTo(px + 5, py + 5); c.moveTo(px - 5, py + 5); c.lineTo(px + 5, py - 5); c.stroke();
        });
        c.lineWidth = 1.5; c.strokeStyle = '#000';
        c.beginPath(); c.arc(f.X(0), f.Y(0), 4, 0, TAU); c.stroke();   // 原点の2重零点
        // 振幅特性
        a = pan[1];
        const a1 = -2 * r * Math.cos(th), a2 = r * r;
        const mag = (w) => {
            const re = 1 + a1 * Math.cos(w) + a2 * Math.cos(2 * w), im = -a1 * Math.sin(w) - a2 * Math.sin(2 * w);
            return -10 * Math.log10(re * re + im * im + 1e-12);
        };
        f = frame(c, a, [0, Math.PI], [-20, 50], { xt: [0, Math.PI / 2, Math.PI], xf: (v) => (v === 0 ? '0' : v < 2 ? 'π/2' : 'π'), yt: [-20, 0, 20, 40], title: '|H(e^{jω})| [dB]', xl: 'ω' });
        clip(c, a, () => curve(c, (u) => [f.X(u * Math.PI), f.Y(Math.max(-30, Math.min(60, mag(u * Math.PI))))], 300, BLUE, null, 2));
        // インパルス応答
        a = pan[2];
        const NH = 40, h = [1, -a1];
        for (let n = 2; n <= NH; n++) h.push(-a1 * h[n - 1] - a2 * h[n - 2]);
        const m = Math.min(Math.max(1, ...h.map(Math.abs)), 1e6) * 1.15;
        f = frame(c, a, [-1, NH + 1], [-m, m], { xt: [0, 10, 20, 30, 40], title: 'h[n]', xl: 'n' });
        clip(c, a, () => h.forEach((v, n) => stem(c, f.X(n), f.Y(0), f.Y(Math.max(-2 * m, Math.min(2 * m, v))), '#000', true, 2)));
        const st = r < 1 ? '<span class="b">安定</span>(極が単位円の内側。$h[n]$ は減衰)'
            : r === 1 ? '<span class="r">安定限界</span>(極が単位円上。$h[n]$ は減衰せず振動し続ける)'
            : '<span class="r">不安定</span>(極が単位円の外側。$h[n]$ は発散)';
        tex($('pz-info'), `極: $z=${r.toFixed(2)}\\,e^{\\pm j${thd}^\\circ}$、 分母: $1${a1 < 0 ? '-' : '+'}${Math.abs(a1).toFixed(3)}z^{-1}+${a2.toFixed(3)}z^{-2}$ → ${st}。ピーク周波数はおよそ $\\omega\\approx\\theta=${(thd / 180).toFixed(2)}\\pi$`);
    };
    bind(['pz-r', 'pz-th'], draw);
}

/* ---------- 7.1: サンプリングと DFT ---------- */
const WIN = {
    rect: () => 1,
    hann: (n, N) => 0.5 - 0.5 * Math.cos(TAU * n / (N - 1)),
    hamming: (n, N) => 0.54 - 0.46 * Math.cos(TAU * n / (N - 1)),
    blackman: (n, N) => 0.42 - 0.5 * Math.cos(TAU * n / (N - 1)) + 0.08 * Math.cos(2 * TAU * n / (N - 1)),
};
function dftMag(x) {
    const N = x.length, out = [];
    for (let k = 0; k <= N / 2; k++) {
        let re = 0, im = 0;
        for (let n = 0; n < N; n++) { const p = TAU * k * n / N; re += x[n] * Math.cos(p); im -= x[n] * Math.sin(p); }
        out.push({ re, im, abs: Math.hypot(re, im) });
    }
    return out;
}
function initSampling() {
    if (!$('sa-time')) return;
    const draw = () => {
        const f1 = +$('sa-f1').value, A1 = +$('sa-a1').value, f2 = +$('sa-f2').value, A2 = +$('sa-a2').value;
        const fs = +$('sa-fs').value, N = +$('sa-N').value, win = WIN[$('sa-win').value];
        const comp = [[f1, A1, 'f₁'], [f2, A2, 'f₂']].map(([f, A, nm]) => ({ f, A, nm, fa: Math.abs(f - Math.round(f / fs) * fs), al: f > fs / 2 }));
        const xt = (t) => comp.reduce((s, q) => s + q.A * Math.cos(TAU * q.f * t), 0);
        const xr = (t) => comp.reduce((s, q) => s + q.A * Math.cos(TAU * q.fa * t), 0);
        const T = N / fs, ym = Math.max(1, A1 + A2) * 1.15;
        // 時間領域
        let { c, W, H } = setup($('sa-time'));
        let a = { x: 40, y: 20, w: W - 54, h: H - 44 };
        let f = frame(c, a, [0, T], [-ym, ym], { xt: niceTicks(0, T, 6), yt: niceTicks(-ym, ym, 4), title: '時間領域  x(t) と x[n]', xl: 't [s]' });
        clip(c, a, () => {
            curve(c, (u) => [f.X(u * T), f.Y(xt(u * T))], Math.min(2000, Math.max(400, a.w * 2)), '#000', null, 1.2);
            if (comp.some((q) => q.al && q.A > 0)) curve(c, (u) => [f.X(u * T), f.Y(xr(u * T))], 600, RED, [5, 4], 1.5);
            for (let n = 0; n < N; n++) stem(c, f.X(n / fs), f.Y(0), f.Y(xt(n / fs)), BLUE, true, N > 64 ? 1.5 : 2.5);
        });
        // 周波数領域
        const w = Array.from({ length: N }, (_, n) => win(n, N)), sw = w.reduce((s, v) => s + v, 0);
        const X = dftMag(w.map((v, n) => v * xt(n / fs)));
        const ampl = X.map((v, k) => v.abs / sw * (k === 0 || k === N / 2 ? 1 : 2));
        ({ c, W, H } = setup($('sa-spec')));
        a = { x: 40, y: 20, w: W - 54, h: H - 44 };
        const am = Math.max(1, A1, A2, ...ampl) * 1.15;
        f = frame(c, a, [-fs / N / 2, fs / 2 + fs / N / 2], [0, am], { xt: niceTicks(0, fs / 2, 8), yt: niceTicks(0, am, 4), title: '周波数領域  片側振幅スペクトル', xl: 'f [Hz]' });
        comp.forEach((q) => {
            if (q.A === 0) return;
            c.save(); c.strokeStyle = RED; c.fillStyle = RED; c.lineWidth = 1.5; c.setLineDash(q.al ? [5, 4] : []);
            c.beginPath(); c.moveTo(f.X(q.fa), a.y); c.lineTo(f.X(q.fa), a.y + a.h); c.stroke();
            c.textAlign = f.X(q.fa) > a.x + a.w - 70 ? 'right' : 'left'; c.textBaseline = 'top';
            c.fillText(q.al ? `${q.nm}=${q.f}→${+q.fa.toFixed(2)}Hz` : `${q.nm}=${q.f}Hz`, f.X(q.fa) + (c.textAlign === 'left' ? 4 : -4), a.y + 3 + (q.nm === 'f₂' ? 13 : 0));
            c.restore();
        });
        ampl.forEach((v, k) => stem(c, f.X(k * fs / N), f.Y(0), f.Y(v), BLUE, true, N > 64 ? 1.5 : 2.5));
        const msg = comp.filter((q) => q.A > 0).map((q) => {
            const bin = q.fa * N / fs, onBin = Math.abs(bin - Math.round(bin)) < 1e-9;
            return `$${q.nm === 'f₁' ? 'f_1' : 'f_2'}=${q.f}\\,\\text{Hz}$: ` + (q.al
                ? `<span class="r">エイリアシング</span> → $${+q.fa.toFixed(2)}\\,\\text{Hz}$ に見える`
                : 'サンプリング定理を満たす') + (onBin ? `、ビン $k=${Math.round(bin)}$ の真上(漏れなし)` : `、ビン $k=${bin.toFixed(2)}$(ビンの間 → <span class="r">漏れ</span>)`);
        });
        tex($('sa-info'), `ナイキスト周波数 $f_s/2=${fs / 2}\\,\\text{Hz}$、 分解能 $\\Delta f=f_s/N=${+(fs / N).toFixed(3)}\\,\\text{Hz}$、 観測時間 $N/f_s=${+T.toFixed(3)}\\,\\text{s}$<br>${msg.join('<br>')}`);
    };
    ['sa-N', 'sa-win'].forEach((id) => $(id).addEventListener('change', draw));
    bind(['sa-f1', 'sa-a1', 'sa-f2', 'sa-a2', 'sa-fs'], draw);
}

/* ---------- 7.2: DFT = 相関 ---------- */
function initCorr() {
    if (!$('sc-canvas')) return;
    const N = 16;
    const draw = () => {
        const m = +$('sc-m').value, ph = +$('sc-ph').value * Math.PI / 180, k = +$('sc-k').value;
        const xf = (n) => Math.cos(TAU * m * n / N - ph), bf = (n) => Math.cos(TAU * k * n / N);
        const x = Array.from({ length: N }, (_, n) => xf(n));
        const X = dftMag(x);
        const { c, W, H } = setup($('sc-canvas'));
        const rh = (H - 3 * 34) / 3;
        const rows = [0, 1, 2].map((i) => ({ x: 34, y: 18 + i * (rh + 34), w: W - 46, h: rh }));
        const nt = range(0, N - 1);
        let f = frame(c, rows[0], [-0.7, N - 0.3], [-1.3, 1.3], { xt: nt, title: `x[n](黒) と cos(2π·${k}·n/N)(赤)`, xl: 'n' });
        curve(c, (u) => [f.X(u * (N - 1)), f.Y(xf(u * (N - 1)))], 300, GRAY, null, 1);
        curve(c, (u) => [f.X(u * (N - 1)), f.Y(bf(u * (N - 1)))], 300, RED, [4, 3], 1);
        x.forEach((v, n) => { stem(c, f.X(n), f.Y(0), f.Y(v), '#000'); c.fillStyle = RED; c.beginPath(); c.arc(f.X(n), f.Y(bf(n)), 3, 0, TAU); c.fill(); });
        f = frame(c, rows[1], [-0.7, N - 0.3], [-1.3, 1.3], { xt: nt, title: '積 x[n]·cos(2πkn/N)   → 全部足すと Re X[k]', xl: 'n' });
        x.forEach((v, n) => stem(c, f.X(n), f.Y(0), f.Y(v * bf(n)), BLUE));
        f = frame(c, rows[2], [-0.5, N / 2 + 0.5], [0, N / 2 * 1.2], { xt: range(0, N / 2), yt: [0, 4, 8], title: '|X[k]|', xl: 'k' });
        X.forEach((v, i) => stem(c, f.X(i), f.Y(0), f.Y(v.abs), BLUE, i === k, i === k ? 5 : 3));
        const z = (v) => (Math.abs(v) < 1e-9 ? 0 : +v.toFixed(3));
        const q = X[k];
        tex($('sc-info'), `$\\mathrm{Re}\\,X[${k}]=\\sum x[n]\\cos(\\cdot)=${z(q.re)}$、 $\\mathrm{Im}\\,X[${k}]=-\\sum x[n]\\sin(\\cdot)=${z(q.im)}$、 <span class="b">$|X[${k}]|=${z(q.abs)}$</span>`
            + (Number.isInteger(m) ? (m === k ? ' — 周波数が一致。積がすべて同符号になり、和が大きく残る。' : ' — 周波数が違う。積の正負が打ち消し合って和は $0$。') : ' — 周期数が整数でないので、どの $k$ にも少しずつ漏れる。'));
    };
    bind(['sc-m', 'sc-ph', 'sc-k'], draw);
}

/* ---------- 7.3: フーリエ級数 ---------- */
const WAVE = {
    square: { t: (th) => Math.sign(Math.sin(th)), c: (m) => (m % 2 ? 4 / (Math.PI * m) : 0), tex: '\\dfrac{4}{\\pi}\\sum_{m=1,3,5,\\dots}\\dfrac{\\sin m\\theta}{m}' },
    saw: { t: (th) => { const u = ((th / Math.PI + 1) % 2 + 2) % 2 - 1; return u; }, c: (m) => (m % 2 ? 1 : -1) * 2 / (Math.PI * m), tex: '\\dfrac{2}{\\pi}\\sum_{m=1}^{\\infty}\\dfrac{(-1)^{m+1}}{m}\\sin m\\theta' },
    tri: { t: (th) => 2 / Math.PI * Math.asin(Math.sin(th)), c: (m) => (m % 2 ? (((m - 1) / 2) % 2 ? -1 : 1) * 8 / (Math.PI * Math.PI * m * m) : 0), tex: '\\dfrac{8}{\\pi^2}\\sum_{m=1,3,5,\\dots}\\dfrac{(-1)^{(m-1)/2}}{m^2}\\sin m\\theta' },
};
function initSeries() {
    if (!$('sb-canvas')) return;
    const draw = () => {
        const wv = WAVE[$('sb-wave').value], K = +$('sb-K').value;
        const sum = (th) => { let s = 0; for (let m = 1; m <= K; m++) s += wv.c(m) * Math.sin(m * th); return s; };
        let { c, W, H } = setup($('sb-canvas'));
        let a = { x: 40, y: 20, w: W - 54, h: H - 44 };
        let f = frame(c, a, [0, 2 * TAU], [-1.4, 1.4], { xt: [0, Math.PI, TAU, 3 * Math.PI, 2 * TAU], xf: (v) => ['0', 'π', '2π', '3π', '4π'][Math.round(v / Math.PI)], yt: [-1, 0, 1], title: '波形(2周期分)', xl: 'θ' });
        curve(c, (u) => [f.X(u * 2 * TAU), f.Y(wv.t(u * 2 * TAU + 1e-9))], 1200, GRAY, null, 2.5);
        curve(c, (u) => [f.X(u * 2 * TAU), f.Y(sum(u * 2 * TAU))], 1200, BLUE, null, 1.8);
        ({ c, W, H } = setup($('sb-spec')));
        a = { x: 40, y: 20, w: W - 54, h: H - 44 };
        const KM = Math.max(K, 10);
        f = frame(c, a, [0, KM + 1], [0, 1.4], { xt: range(1, KM, Math.ceil(KM / 12)), yt: [0, 0.5, 1], title: '各高調波の振幅 |c_m|', xl: '次数 m' });
        for (let m = 1; m <= K; m++) stem(c, f.X(m), f.Y(0), f.Y(Math.abs(wv.c(m))), RED, true, K > 30 ? 1.5 : 3);
        let peak = 0;
        for (let i = 0; i <= 4000; i++) peak = Math.max(peak, sum(i / 4000 * TAU));
        tex($('sb-info'), `$x(\\theta)=${wv.tex}$ を $m\\le${K}$ まで足した。部分和の最大値 $=${peak.toFixed(3)}$`
            + ($('sb-wave').value === 'square' && K >= 9 ? '(目標は $1$。高調波を増やしても約 $1.18$ から下がらない = ギブス現象。跳びの大きさ $2$ の約 9%)' : ''));
    };
    $('sb-wave').addEventListener('change', draw);
    bind(['sb-K'], draw);
}

function init() { initConv(); initPole(); initSampling(); initCorr(); initSeries(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
