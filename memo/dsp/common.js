// デジタル信号処理ノート 共通スクリプト
// - KaTeX による数式描画
// - 記号にカーソルを近づけると意味を表示するツールチップ
// - 練習問題のランダム生成
(() => {
'use strict';

/* ---------- 記号辞書 ---------- */
// 数式中では \sy{キー}{表示するTeX} または下の短縮マクロで参照する
const SYM = {
    xn: ['x[n] — 離散時間信号(入力)', '角括弧 $[\\,]$ は「中身が整数」の合図。$n$ 番目のサンプル値。小文字なので<b>時間領域</b>の量。'],
    yn: ['y[n] — 離散時間信号(出力)', 'システムを通ったあとの $n$ 番目のサンプル値。'],
    hn: ['h[n] — インパルス応答', '入力に $\\delta[n]$ を入れたときの出力。LTIシステムの性質はこれ1本で決まる。フィルタ係数そのもの(FIRの場合)。'],
    xt: ['x(t) — 連続時間信号', '丸括弧 $(\\,)$ は「中身が実数」の合図。サンプリング前のアナログ信号。'],
    n: ['n — 離散時刻(サンプル番号)', '整数。実時間では $t = nT_s$ に対応する。'],
    t: ['t — 連続時間 [s]', '実数。'],
    kc: ['k — ずらし用のダミー変数', '総和をとるためだけの整数。総和の外には残らない。'],
    kf: ['k — 周波数番号(ビン番号)', '$0$ から $N-1$ の整数。周波数 $f_k = k f_s / N$ [Hz] に対応する。'],
    N: ['N — 信号長 / DFT点数', 'DFTに入れるサンプルの個数。大文字だが「変換後」ではなく単なる定数。'],
    dn: ['δ[n] — 単位インパルス(クロネッカーのデルタ)', '$n=0$ のときだけ $1$、それ以外は $0$。連続の $\\delta(t)$(面積1の無限に細いパルス)とは別物。'],
    un: ['u[n] — 単位ステップ', '$n \\ge 0$ で $1$、$n \\lt 0$ で $0$。'],
    conv: ['* — 畳み込み演算', '掛け算ではない。$x[n]*h[n]=\\sum_k x[k]h[n-k]$。右肩の ${}^*$(複素共役)とも別物。'],
    j: ['j — 虚数単位', '$j^2=-1$。電気系では電流 $i$ と区別するため $j$ を使う。Python でも <code>1j</code>。'],
    om: ['ω — 正規化角周波数 [rad/sample]', '1サンプル進むと位相が何ラジアン回るか。$\\omega = \\Omega T_s = 2\\pi f / f_s$。$-\\pi \\le \\omega \\le \\pi$ だけ考えれば十分。'],
    Om: ['Ω — アナログ角周波数 [rad/s]', '連続時間の角周波数。$\\Omega = 2\\pi f$。大文字なのは小文字 $\\omega$(離散側)と区別するため。'],
    f: ['f — 周波数 [Hz]', '1秒間に何回振動するか。'],
    fs: ['f_s — サンプリング周波数 [Hz]', '1秒間に何個サンプルを取るか。$f_s = 1/T_s$。添字 s は sampling。'],
    Ts: ['T_s — サンプリング周期 [s]', 'サンプルとサンプルの時間間隔。$T_s = 1/f_s$。'],
    Xw: ['X(e^{jω}) — 離散時間フーリエ変換 (DTFT)', '$x[n]$ の周波数成分。大文字=変換後。$\\omega$ は連続変数で、$2\\pi$ 周期。引数を $e^{j\\omega}$ と書くのは「$X(z)$ の単位円上の値」だから。'],
    Hw: ['H(e^{jω}) — 周波数応答(周波数特性)', '伝達関数 $H(z)$ に $z=e^{j\\omega}$ を代入したもの。絶対値が振幅特性、偏角が位相特性。'],
    Xk: ['X[k] — 離散フーリエ変換 (DFT)', '$N$ 個の複素数。$X(e^{j\\omega})$ を $\\omega = 2\\pi k/N$ でサンプルした値。角括弧なので $k$ は整数。'],
    Xz: ['X(z) — Z変換', '$x[n]$ を複素変数 $z$ のべき級数にしたもの。$X(z)=\\sum_n x[n]z^{-n}$。'],
    Hz: ['H(z) — 伝達関数', 'インパルス応答 $h[n]$ のZ変換。$H(z)=Y(z)/X(z)$。'],
    XO: ['X(Ω) — 連続時間フーリエ変換', 'アナログ信号 $x(t)$ の周波数成分。'],
    z: ['z — 複素変数', '小文字。$z = re^{j\\omega}$($r$: 原点からの距離、$\\omega$: 角度)。カリグラフィ体の $\\mathcal{Z}$(変換する操作)とは別物。'],
    zi: ['z^{-1} — 1サンプル遅延', '$z^{-1}$ を掛ける = 時間領域で1サンプル遅らせる。ブロック線図ではメモリ(レジスタ)1個。'],
    calF: ['𝓕 — フーリエ変換という「操作」', 'カリグラフィ体(<code>\\mathcal{F}</code>)は演算子。$\\mathcal{F}\\{x\\}$ で「$x$ をフーリエ変換した結果」。普通の $f$(周波数)や $F$ とは別物。'],
    calZ: ['𝓩 — Z変換という「操作」', 'カリグラフィ体(<code>\\mathcal{Z}</code>)は演算子。$\\mathcal{Z}\\{x[n]\\}=X(z)$。小文字の $z$(複素変数)とは別物。'],
    calT: ['𝓣 — システム(入力を出力に写す操作)', '$y[n]=\\mathcal{T}\\{x[n]\\}$。普通の $T$(周期)とは別物。'],
    conj: ['バー付き — 複素共役', '虚部の符号を反転したもの。$z=a+jb$ なら $\\bar z = a-jb$。$z^*$ と書いても同じ意味。バーなしは元の数そのもの。'],
    vec: ['太字 — ベクトル・行列', '太字小文字 $\\mathbf{x}$ は数を縦に並べたベクトル、太字大文字 $\\mathbf{W}$ は行列。細字 $x$ はただの1個の数(スカラー)。'],
    WN: ['W_N — 回転因子', '$W_N = e^{-j2\\pi/N}$。単位円を $N$ 等分した1ステップ分の回転。'],
    wn: ['w[n] — 窓関数', '切り出した信号の両端をなめらかに $0$ に近づけるための重み。小文字 $w$ であり $\\omega$(オメガ)ではない。'],
    a: ['a — 定数(等比の公比 / 極の位置)', '$|a| \\lt 1$ なら減衰、$|a| \\gt 1$ なら発散。'],
    ak: ['a_k — フィードバック係数(分母係数)', '過去の<b>出力</b> $y[n-k]$ に掛かる係数。IIRフィルタにだけ現れる。'],
    bk: ['b_k — フィードフォワード係数(分子係数)', '入力 $x[n-k]$ に掛かる係数。FIRフィルタでは $b_k = h[k]$。'],
    M: ['M — フィルタ次数', '遅延素子の数。タップ数は $M+1$。'],
    r: ['r — 複素数 z の絶対値', '原点からの距離。$r=1$ が単位円。'],
    ROC: ['ROC — 収束領域', 'Region Of Convergence。Z変換の無限級数が収束する $z$ の範囲。'],
    wc: ['ω_c — カットオフ角周波数', '通過域と阻止域の境目。添字 c は cutoff。'],
    Om_s: ['Ω_s — サンプリング角周波数 [rad/s]', '$\\Omega_s = 2\\pi f_s = 2\\pi/T_s$。'],
    Om_m: ['Ω_m — 信号の最高角周波数', '信号に含まれる一番高い周波数成分。添字 m は max。'],
    fmax: ['f_max — 信号の最高周波数 [Hz]', '信号に含まれる一番高い周波数成分。'],
    Delta: ['Δ — 量子化ステップ幅', '隣り合う量子化レベルの間隔。大文字デルタ。$\\delta[n]$(インパルス)とは別物。'],
    B: ['B — 量子化ビット数', '$2^B$ 段階で振幅を表す。'],
    s: ['s — ラプラス変換の複素変数', 'アナログフィルタの世界の変数。$s=j\\Omega$ が周波数軸。'],
};

const MACROS = {
    '\\sy': '\\htmlData{sym=#1}{#2}',
    '\\xn': '\\htmlData{sym=xn}{x[n]}',
    '\\yn': '\\htmlData{sym=yn}{y[n]}',
    '\\hn': '\\htmlData{sym=hn}{h[n]}',
    '\\xt': '\\htmlData{sym=xt}{x(t)}',
    '\\dn': '\\htmlData{sym=dn}{\\delta[n]}',
    '\\un': '\\htmlData{sym=un}{u[n]}',
    '\\conv': '\\mathbin{\\htmlData{sym=conv}{*}}',
    '\\jj': '\\htmlData{sym=j}{j}',
    '\\om': '\\htmlData{sym=om}{\\omega}',
    '\\Om': '\\htmlData{sym=Om}{\\Omega}',
    '\\fs': '\\htmlData{sym=fs}{f_s}',
    '\\Ts': '\\htmlData{sym=Ts}{T_s}',
    '\\Xw': '\\htmlData{sym=Xw}{X(e^{j\\omega})}',
    '\\Hw': '\\htmlData{sym=Hw}{H(e^{j\\omega})}',
    '\\Xk': '\\htmlData{sym=Xk}{X[k]}',
    '\\Xz': '\\htmlData{sym=Xz}{X(z)}',
    '\\Hz': '\\htmlData{sym=Hz}{H(z)}',
    '\\XO': '\\htmlData{sym=XO}{X(\\Omega)}',
    '\\zz': '\\htmlData{sym=z}{z}',
    '\\zi': '\\htmlData{sym=zi}{z^{-1}}',
    '\\calF': '\\htmlData{sym=calF}{\\mathcal{F}}',
    '\\calZ': '\\htmlData{sym=calZ}{\\mathcal{Z}}',
    '\\calT': '\\htmlData{sym=calT}{\\mathcal{T}}',
    '\\NN': '\\htmlData{sym=N}{N}',
    '\\nn': '\\htmlData{sym=n}{n}',
    '\\kf': '\\htmlData{sym=kf}{k}',
    '\\kc': '\\htmlData{sym=kc}{k}',
    '\\WN': '\\htmlData{sym=WN}{W_N}',
    '\\wn': '\\htmlData{sym=wn}{w[n]}',
    '\\cj': '\\htmlData{sym=conj}{\\bar{#1}}',
    '\\vb': '\\htmlData{sym=vec}{\\mathbf{#1}}',
};

const KOPT = {
    delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
    ],
    macros: MACROS,
    trust: true,
    strict: false,
    throwOnError: false,
};
const renderMath = (el) => window.renderMathInElement && window.renderMathInElement(el, KOPT);
window.DSP = { renderMath, MACROS };

/* ---------- ツールチップ ---------- */
let tip, cur;
function showTip(el) {
    const d = SYM[el.dataset.sym];
    if (!d) return;
    if (cur) cur.classList.remove('on');
    cur = el;
    el.classList.add('on');
    tip.innerHTML = `<span class="nm">${d[0]}</span>${d[1]}`;
    renderMath(tip);
    tip.style.display = 'block';
    const r = el.getBoundingClientRect();
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let x = r.left + window.scrollX + r.width / 2 - tw / 2;
    x = Math.max(window.scrollX + 6, Math.min(x, window.scrollX + document.documentElement.clientWidth - tw - 10));
    let y = r.bottom + window.scrollY + 8;
    if (r.bottom + th + 16 > window.innerHeight && r.top - th - 8 > 0) y = r.top + window.scrollY - th - 8;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
}
function hideTip() {
    if (cur) cur.classList.remove('on');
    cur = null;
    tip.style.display = 'none';
}
function initTip() {
    tip = document.createElement('div');
    tip.id = 'symtip';
    document.body.appendChild(tip);
    document.addEventListener('mouseover', (e) => {
        const el = e.target.closest && e.target.closest('[data-sym]');
        if (el && !tip.contains(el)) showTip(el); else if (!el) hideTip();
    });
    // タッチ端末ではタップで表示
    document.addEventListener('click', (e) => {
        const el = e.target.closest && e.target.closest('[data-sym]');
        if (el && !tip.contains(el)) showTip(el); else hideTip();
    });
}

/* ---------- 練習問題 ---------- */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[ri(0, arr.length - 1)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const seq = (a) => `\\{${a.join(',\\,')}\\}`;
const par = (v) => (v < 0 ? `(${v})` : `${v}`);
function frac(p, q) { // 既約分数の TeX
    const g = gcd(p, q) || 1; p /= g; q /= g;
    if (q < 0) { p = -p; q = -q; }
    if (q === 1) return `${p}`;
    return `${p < 0 ? '-' : ''}\\dfrac{${Math.abs(p)}}{${q}}`;
}
function piFrac(p, q) { // (p/q)π
    const g = gcd(p, q) || 1; p /= g; q /= g;
    const num = p === 1 ? '\\pi' : `${p}\\pi`;
    return q === 1 ? num : `\\dfrac{${num}}{${q}}`;
}
function cplx(re, im) { // a + jb
    if (im === 0) return `${re}`;
    const b = Math.abs(im) === 1 ? 'j' : `j${Math.abs(im)}`;
    if (re === 0) return (im < 0 ? '-' : '') + b;
    return `${re} ${im < 0 ? '-' : '+'} ${b}`;
}
function convolve(x, h) {
    const y = new Array(x.length + h.length - 1).fill(0);
    x.forEach((xv, i) => h.forEach((hv, k) => { y[i + k] += xv * hv; }));
    return y;
}

const GEN = {
    conv() {
        const x = [ri(1, 3), ri(-2, 3), ri(1, 3)];
        const h = ri(0, 1) ? [ri(1, 2), ri(-2, 2) || 1] : [1, ri(-1, 2), ri(-2, 2) || -1];
        const y = convolve(x, h);
        const lines = y.map((v, n) => {
            const terms = [];
            for (let k = 0; k < x.length; k++) {
                if (n - k >= 0 && n - k < h.length) terms.push(`${par(x[k])}\\cdot${par(h[n - k])}`);
            }
            return `y[${n}] &= ${terms.join('+')} = ${v}`;
        });
        return {
            q: `$x[n]=${seq(x)}$、$h[n]=${seq(h)}$(どちらも左端が $n=0$、それ以外は $0$)のとき、$y[n]=x[n]\\conv h[n]$ を求めよ。`,
            a: `長さは $${x.length}+${h.length}-1=${y.length}$。$y[n]=\\sum_k x[k]\\,h[n-k]$ を $n$ ごとに計算する。
                $$\\begin{aligned}${lines.join('\\\\')}\\end{aligned}$$
                よって <span class="b">$y[n]=${seq(y)}$</span>(左端が $n=0$)。検算: $\\sum y = (\\sum x)(\\sum h) = ${x.reduce((s, v) => s + v, 0)}\\times${par(h.reduce((s, v) => s + v, 0))}=${y.reduce((s, v) => s + v, 0)}$。`,
        };
    },
    dft() {
        const x = [ri(0, 3), ri(-1, 3), ri(0, 3), ri(-1, 2)];
        const [a, b, c, d] = x;
        return {
            q: `$N=4$、$x[n]=${seq(x)}$($n=0,1,2,3$)の DFT $X[k]$ を求めよ。`,
            a: `$N=4$ では $e^{-j2\\pi kn/4}=(-j)^{kn}$ なので、掛ける数は $1,\\,-j,\\,-1,\\,j$ だけ。
                $$\\begin{aligned}
                X[0]&=x[0]+x[1]+x[2]+x[3]=${a + b + c + d}\\\\
                X[1]&=x[0]-jx[1]-x[2]+jx[3]=${cplx(a - c, d - b)}\\\\
                X[2]&=x[0]-x[1]+x[2]-x[3]=${a - b + c - d}\\\\
                X[3]&=x[0]+jx[1]-x[2]-jx[3]=${cplx(a - c, b - d)}
                \\end{aligned}$$
                実数信号なので $X[3]=\\cj{X[1]}$(複素共役)になっていることを確認しよう。`,
        };
    },
    alias() {
        const fsv = pick([8, 10, 12, 16, 20]);
        let f0;
        do { f0 = ri(fsv / 2 + 1, 2 * fsv - 1); } while (f0 % (fsv / 2) === 0);
        const m = Math.round(f0 / fsv);
        const fa = Math.abs(f0 - m * fsv);
        return {
            q: `$${f0}\\,\\text{kHz}$ の正弦波を $f_s=${fsv}\\,\\text{kHz}$ でサンプリングした。サンプル列は何 kHz の正弦波に見えるか。`,
            a: `ナイキスト周波数は $f_s/2=${fsv / 2}\\,\\text{kHz}$ で、$${f0} \\gt ${fsv / 2}$ なのでエイリアシングが起きる。
                $f_s$ の整数倍を引いて $[-f_s/2,\\,f_s/2]$ に入れる: $${f0}-${m}\\times${fsv}=${f0 - m * fsv}$。
                絶対値をとって <span class="b">$${fa}\\,\\text{kHz}$</span> に見える。`,
        };
    },
    normfreq() {
        const fsv = pick([8000, 16000, 48000]);
        const [p, q] = pick([[1, 2], [1, 4], [1, 8], [3, 4], [1, 3], [1, 6], [2, 3]]);
        const f0 = fsv * p / (2 * q);
        return {
            q: `$f_s=${fsv}\\,\\text{Hz}$ でサンプリングするとき、$f=${f0}\\,\\text{Hz}$ の正弦波の正規化角周波数 $\\om$ [rad/sample] と、1周期あたりのサンプル数を求めよ。`,
            a: `$\\omega = 2\\pi f/f_s = 2\\pi\\times ${f0}/${fsv}=$ <span class="b">$${piFrac(p, q)}$</span> [rad/sample]。
                1周期あたりのサンプル数は $f_s/f = ${frac(fsv, f0)}$ 個。`,
        };
    },
    bin() {
        const [fsv, n] = pick([[8000, 8], [8000, 16], [1000, 10], [1600, 16], [4000, 8], [48000, 48], [1000, 20]]);
        const k = ri(1, n / 2 - 1);
        return {
            q: `$f_s=${fsv}\\,\\text{Hz}$ で $N=${n}$ 点の DFT を計算した。(1) 周波数分解能 $\\Delta f$ は? (2) $X[${k}]$ は何 Hz の成分か? (3) $X[${n - k}]$ と $X[${k}]$ の関係は?(信号は実数)`,
            a: `(1) $\\Delta f=f_s/N=${fsv}/${n}=$ <span class="b">$${fsv / n}\\,\\text{Hz}$</span><br>(2) $f_k=k\\,\\Delta f=${k}\\times${fsv / n}=$ <span class="b">$${k * fsv / n}\\,\\text{Hz}$</span><br>(3) $X[${n - k}]=X[N-${k}]=\\cj{X[${k}]}$。$k \\gt N/2$ は負の周波数($-${k * fsv / n}\\,\\text{Hz}$)を表し、実数信号では複素共役になる。`,
        };
    },
    zfir() {
        const h = [ri(1, 3), ri(-3, 3) || 2, ri(-2, 2) || 1];
        const s1 = h[0] + h[1] + h[2], s2 = h[0] - h[1] + h[2];
        const term = (c, i) => (i === 0 ? `${c}` : `${c < 0 ? '-' : '+'}${Math.abs(c) === 1 ? '' : Math.abs(c)}z^{-${i}}`);
        return {
            q: `$h[n]=${seq(h)}$(左端が $n=0$)の FIR フィルタについて、(1) 伝達関数 $\\Hz$、(2) 差分方程式、(3) $\\omega=0$ と $\\omega=\\pi$ での $\\Hw$ を求めよ。`,
            a: `(1) 定義どおり $h[n]$ に $z^{-n}$ を掛けて足す: <span class="b">$H(z)=${h.map(term).join('')}$</span><br>(2) $z^{-k}$ は $k$ サンプル遅延なので $y[n]=${h.map((c, i) => `${i && c >= 0 ? '+' : ''}${c === 1 ? '' : c === -1 ? '-' : c}x[n${i ? '-' + i : ''}]`).join('')}$<br>(3) $\\omega=0 \\Rightarrow z=1$: $H=${h.join('+').replace(/\+-/g, '-')}=${s1}$(直流ゲイン=係数の和)。
                $\\omega=\\pi \\Rightarrow z=-1$: $H=${h[0]}-${par(h[1])}+${par(h[2])}=${s2}$(符号を交互に反転した和)。`,
        };
    },
    zpole() {
        const [p, q] = pick([[1, 2], [-1, 2], [1, 3], [2, 1], [-2, 1], [3, 4], [3, 2], [-1, 3]]);
        const a = frac(p, q);
        const stable = Math.abs(p / q) < 1;
        const hv = [0, 1, 2, 3].map((n) => frac(p ** n, q ** n));
        return {
            q: `因果的なシステム $y[n]=${a}\\,y[n-1]+x[n]$ について、(1) 伝達関数 $\\Hz$、(2) 極、(3) 安定かどうか、(4) インパルス応答 $h[0]\\sim h[3]$ を求めよ。`,
            a: `(1) 両辺をZ変換: $Y(z)=${a}\\,z^{-1}Y(z)+X(z)$ より <span class="b">$H(z)=\\dfrac{Y(z)}{X(z)}=\\dfrac{1}{1-${p < 0 ? `\\left(${a}\\right)` : a}z^{-1}}$</span><br>(2) 分母 $=0$ となる $z$: 極は $z=${a}$<br>(3) $|${a}|${stable ? '\\lt' : '\\gt'}1$ なので極は単位円の${stable ? '内側' : '外側'} → <span class="b">${stable ? '安定' : '不安定'}</span><br>(4) $h[n]=\\left(${a}\\right)^n u[n]$ より $h[0..3]=\\{${hv.join(',\\,')}\\}$。${stable ? '0 に近づいていく。' : 'どんどん大きくなる(発散)。'}`,
        };
    },
    quant() {
        const b = pick([3, 4, 8, 10, 12, 16]);
        const v = pick([1, 2, 4]);
        return {
            q: `入力範囲 $-${v}\\,\\text{V}\\sim+${v}\\,\\text{V}$ の A/D 変換器が $B=${b}$ ビットのとき、(1) 量子化レベル数、(2) 量子化ステップ $\\sy{Delta}{\\Delta}$、(3) フルスケール正弦波に対する SNR の目安を求めよ。`,
            a: `(1) $2^{${b}}=${2 ** b}$ レベル<br>(2) $\\Delta = \\dfrac{2\\times${v}}{2^{${b}}}=\\dfrac{${2 * v}}{${2 ** b}}=${frac(2 * v, 2 ** b)}\\,\\text{V}$<br>(3) $\\text{SNR}\\approx 6.02B+1.76=6.02\\times${b}+1.76=$ <span class="b">$${(6.02 * b + 1.76).toFixed(1)}\\,\\text{dB}$</span>(1ビット増えるごとに約 6 dB 改善)`,
        };
    },
};

function initExercises() {
    document.querySelectorAll('.exercise[data-gen]').forEach((box) => {
        const gen = GEN[box.dataset.gen];
        if (!gen) return;
        const q = document.createElement('div'); q.className = 'q';
        const a = document.createElement('div'); a.className = 'ans';
        const btns = document.createElement('div'); btns.className = 'btns';
        const bA = document.createElement('button'); bA.className = 'k';
        const bN = document.createElement('button'); bN.className = 'k'; bN.textContent = '別の数値で出題';
        btns.append(bA, bN);
        box.append(q, a, btns);
        const make = () => {
            const p = gen();
            q.innerHTML = p.q; a.innerHTML = p.a;
            box.classList.remove('open'); bA.textContent = '解答を見る';
            renderMath(box);
        };
        bA.onclick = () => { bA.textContent = box.classList.toggle('open') ? '解答を隠す' : '解答を見る'; };
        bN.onclick = make;
        make();
    });
    // 固定問題
    document.querySelectorAll('.exercise:not([data-gen])').forEach((box) => {
        const btns = document.createElement('div'); btns.className = 'btns';
        const bA = document.createElement('button'); bA.className = 'k'; bA.textContent = '解答を見る';
        bA.onclick = () => { bA.textContent = box.classList.toggle('open') ? '解答を隠す' : '解答を見る'; };
        btns.append(bA); box.append(btns);
    });
}

function init() {
    renderMath(document.body);
    initTip();
    initExercises();
    document.dispatchEvent(new Event('dsp-ready'));
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
