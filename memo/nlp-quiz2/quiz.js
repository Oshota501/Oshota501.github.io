/* 自然言語処理 第2回 小テスト — 演習ページ
   QUESTIONS に設問データ、下半分に描画・採点ロジック */
(() => {
'use strict';
const R = String.raw;
const CIR = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];
const K = k => `<span class="kbox" data-k="${k}">${k}</span>`;
const E = t => `<span class="emph">${t}</span>`;           // 太字下線(「誤っているもの」など)

/* =====================================================================
   設問データ
   parts: 解答欄ごとの解答群 { k:'K1', options:[...], answer:番号 }
   type:'fraction' の設問は parts に { ks:['K14','K15'], num, den }
   apps : 応用問題 { q, options, answer, expl }
   ===================================================================== */
const QUESTIONS = [
/* ---------------- 第1問 ---------------- */
{
    no: 1,
    text: R`単語”ball”は複数の意味をもつ。”The ladies dressed for the ball that evening.”という文中の”ball”の意味を特定する処理を ${K('K1')} という。`,
    parts: [{ k: 'K1', options: ['依存構造解析', 'CKY 法', '意味役割付与', '照応解析', 'ゼロ照応解析', '最長一致法', '語義曖昧性解消', '共参照解析'], answer: 6 }],
    expl: R`
<p>1つの単語が複数の語義(意味)をもつとき、文脈からどの語義かを決める処理を<span class="b">語義曖昧性解消</span>(WSD: Word Sense Disambiguation)といいます。この文の ball は「ボール」ではなく「舞踏会」です。手がかりは周辺の語(dressed, evening)で、周辺語を特徴量にした分類問題として解くのが基本です。</p>
<ul>
<li>⓪ 依存構造解析:単語と単語の係り受け関係(どの語がどの語にかかるか)を求める処理。</li>
<li>① CKY 法:文脈自由文法(チョムスキー標準形)による構文解析のアルゴリズム(動的計画法)。</li>
<li>② 意味役割付与:述語に対して「誰が」「何を」などの役割(動作主・対象など)を付ける処理。</li>
<li>③ 照応解析:「それ」「彼」などの照応詞が指す先行詞を求める処理。</li>
<li>④ ゼロ照応解析:日本語でよく省略される主語・目的語(ゼロ代名詞)の指す対象を求める処理。</li>
<li>⑤ 最長一致法:辞書にある最も長い語から順に当てはめていく単語分割の方法。</li>
<li>⑦ 共参照解析:同じ実体を指す表現(「オバマ氏」「大統領」「彼」)をまとめる処理。</li>
</ul>`,
    apps: [
        {
            q: R`"I went to the <b>bank</b> to deposit my salary." の bank の語義(銀行/土手)を決めるとき、<b>最も強い手がかり</b>になる周辺語はどれか。`,
            options: ['went', 'to', 'deposit', 'my'],
            answer: 2,
            expl: R`deposit(預ける)は「銀行」の語義と強く共起します。went, to, my のような語はどちらの語義とも一緒に出てくるため、手がかりとして弱いです。WSD では、このような<b>共起語</b>を特徴量として使います。`
        },
        {
            q: R`「太郎は花子にケーキを渡した。φ とても喜んだ。」のように、省略された主語(φ)が誰を指すかを求める処理はどれか。`,
            options: ['語義曖昧性解消', '照応解析(代名詞)', 'ゼロ照応解析', '依存構造解析'],
            answer: 2,
            expl: R`文中に表れない(ゼロの)要素の指す対象を求めるので<b>ゼロ照応解析</b>です。ここでは「花子」を指すと考えるのが自然です。「それ」「彼女」のように表に出ている語の指示先を求める場合は、照応解析と呼びます。`
        }
    ]
},
/* ---------------- 第2問 ---------------- */
{
    no: 2,
    text: R`10 個の単語からなる入力に対し、幅 3 の畳み込みを行うと、${K('K2')} 個のベクトルが得られる。`,
    parts: [{ k: 'K2', options: ['30', '12', '3', '8', '13', '1', '10', '7'], answer: 3 }],
    expl: R`
<p>幅 $k$ の窓を 1 単語ずつずらしながら、窓の中の $k$ 個の単語ベクトルから 1 つのベクトルを作ります。パディングなし・ストライド 1 のとき、窓を置ける位置は</p>
<p style="text-align:center">$n-k+1 = 10-3+1 = $ <span class="b">8</span> 箇所</p>
<p>なので、8 個のベクトルが得られます(窓の位置:1〜3語目、2〜4語目、…、8〜10語目)。</p>
<div class="box-r"><span class="t">注意:パディングとストライド</span>
一般には、両端に $p$ 個ずつパディングを入れ、ストライドを $s$ にすると、出力の個数は
$\left\lfloor \dfrac{n+2p-k}{s} \right\rfloor + 1$ です。両端に 1 個ずつパディングを入れれば $10+2-3+1=10$ 個になり、入力と同じ長さに揃います。この設問はパディングなしの基本形と考えて 8 です。<br>
なお、1 つ 1 つのベクトルの<b>次元</b>はフィルタ(カーネル)の数で決まります。個数とは別の話です。</div>`,
    apps: [
        {
            q: R`12 個の単語からなる入力に、幅 5 の畳み込みを行う(パディングなし、ストライド 1)。得られるベクトルは何個か。`,
            options: ['5', '7', '8', '12'],
            answer: 2,
            expl: R`$12-5+1 = 8$ 個です。`
        },
        {
            q: R`10 個の単語からなる入力の<b>両端に 1 個ずつ</b>パディングを入れて、幅 3 の畳み込みを行う(ストライド 1)。得られるベクトルは何個か。`,
            options: ['8', '9', '10', '12'],
            answer: 2,
            expl: R`長さは $10+2=12$ になるので $12-3+1=10$ 個です。幅 $k$(奇数)なら、両端に $(k-1)/2$ 個ずつパディングを入れると入力と同じ長さになります。`
        },
        {
            q: R`10 個の単語からなる入力に、幅 3・<b>ストライド 2</b> の畳み込みを行う(パディングなし)。得られるベクトルは何個か。`,
            options: ['3', '4', '5', '8'],
            answer: 1,
            expl: R`窓の開始位置は 1, 3, 5, 7 語目(9 語目から始めると 11 語目が必要になるので不可)。$\lfloor (10-3)/2 \rfloor + 1 = 3+1 = 4$ 個です。`
        }
    ]
},
/* ---------------- 第3問 ---------------- */
{
    no: 3,
    text: R`テストデータ内の単語に、訓練データ中に存在しなかった単語がある場合、その単語の出現確率が適切に求められず、言語モデルでの予測に支障をきたすことを ${K('K3')} と呼ぶ。`,
    parts: [{ k: 'K3', options: ['最長一致問題', '部分問題', 'スムージング', '非交差制約', '選択制限', 'ゼロ頻度問題', 'ゼロ照応問題', 'コスト最小化'], answer: 5 }],
    expl: R`
<p>最尤推定で $P(w)=\dfrac{c(w)}{N}$ とすると、訓練データに一度も出てこない単語(や n-gram)の確率は 0 になります。文の確率は確率の積なので、1 つでも 0 があると文全体の確率が 0 になり、パープレキシティは無限大になってしまいます。これを<span class="b">ゼロ頻度問題</span>といいます。</p>
<ul>
<li>② スムージングは、ゼロ頻度問題への<b>対処法</b>です(加算スムージング、線形補間、バックオフなど)。問題の名前ではありません。</li>
<li>③ 非交差制約:依存構造解析で「係り受けの矢印どうしが交差しない」という制約。</li>
<li>④ 選択制限:動詞などが項に求める意味的な制約(「食べる」のヲ格は食べ物、など)。</li>
<li>⓪ 最長一致、⑦ コスト最小化:単語分割(形態素解析)の方法の名前。</li>
</ul>`,
    apps: [
        {
            q: R`ゼロ頻度問題への対処として<b>適切でないもの</b>はどれか。`,
            options: ['1 加算(ラプラス)スムージング', '線形補間法', 'バックオフ', '最尤推定の値をそのまま使う'],
            answer: 3,
            expl: R`最尤推定(相対頻度)そのものが、出現回数 0 の事象に確率 0 を与えてしまう原因です。ほかの 3 つは、確率 0 を避けるための方法です。`
        },
        {
            q: R`語彙サイズ $|V|=4$、訓練データの総単語数 $N=10$ のユニグラムモデルで、訓練データに一度も出てこなかった単語 $w$ の確率を <b>1 加算スムージング</b>で求めると $P(w)$ はいくつか。`,
            options: [R`$0$`, R`$\frac{1}{10}$`, R`$\frac{1}{14}$`, R`$\frac{1}{4}$`],
            answer: 2,
            expl: R`$P(w)=\dfrac{c(w)+1}{N+|V|}=\dfrac{0+1}{10+4}=\dfrac{1}{14}$ です。分母に $|V|$ を足すのは、語彙全体で確率の合計を 1 にするためです。`
        }
    ]
},
/* ---------------- 第4問 ---------------- */
{
    no: 4,
    text: R`格フレームとは、${K('K4')} のことである。`,
    parts: [{ k: 'K4', options: ['現代日本語書き言葉均衡コーパス', '単語分割の全解候補を簡潔に表現したデータ構造', '導出過程を木で表現したもの', '動詞がとりうる格構造のパターン', '推論結果に有用な特徴', 'コストが最小になる系列', 'マルコフモデル', 'どのような種類の 2 単語が連続して出現しうるかを記述した表'], answer: 3 }],
    expl: R`
<p><span class="b">格フレーム</span>は、動詞(述語)ごとに「どの格に、どんな名詞をとりうるか」をまとめたものです。</p>
<p>例:「食べる」 → { ガ格:人・動物 / ヲ格:食べ物 / デ格:場所・道具 }</p>
<p>格フレームは、構文解析の曖昧性解消や、省略された項(ゼロ照応)の補完に使われます。</p>
<ul>
<li>⓪ BCCWJ(現代日本語書き言葉均衡コーパス)の説明。</li>
<li>① ラティス(単語分割の候補をまとめたグラフ)の説明。</li>
<li>② 構文木(導出木)の説明。</li>
<li>④ 特徴量(素性)の説明。</li>
<li>⑤ 最小コスト法やビタビアルゴリズムが求めるものの説明。</li>
<li>⑦ 連接表(形態素解析で使う、品詞の連接可能性の表)の説明。</li>
</ul>`,
    apps: [
        {
            q: R`「太郎がりんごを食べる」は自然だが「りんごが太郎を食べる」は不自然だ、と判定する根拠になる、述語が項に課す意味的な制約を何というか。`,
            options: ['選択制限', 'ゼロ頻度問題', '最長一致法', '非交差制約'],
            answer: 0,
            expl: R`<b>選択制限</b>です。「食べる」のガ格は動物、ヲ格は食べ物、という制約が格フレームに記述されていれば、2 つ目の文を不自然と判定できます。`
        },
        {
            q: R`「ナイフでパンを切る」という文で、格フレームを使って「ナイフで」の格を判定する。「切る」の格フレームで、ナイフが入るのはどの格か。`,
            options: ['ガ格(主体)', 'ヲ格(対象)', 'デ格(道具)', 'ニ格(相手)'],
            answer: 2,
            expl: R`「ナイフ」は切るための道具なので<b>デ格(道具)</b>です。同じデ格でも「台所でパンを切る」なら場所を表します。どちらの意味かは、格フレームに書かれた名詞の種類から判断します。`
        }
    ]
},
/* ---------------- 第5問 ---------------- */
{
    no: 5,
    text: R`ゲート付き RNN に関する記述として${E('誤っているもの')}は ${K('K5')} である。`,
    parts: [{ k: 'K5', options: [
        'GRU は、リセットゲート、更新ゲートをもつ',
        'LSTM は、GRU よりゲート数が多いという特徴がある',
        'LSTM や GRU におけるゲートの活性化関数には、通常、シグモイド関数が用いられる',
        'LSTM では、直前の記憶セルの情報を次の記憶セルへどの程度伝えるかを出力ゲートで制御している',
        'LSTM は、出力ゲート、忘却ゲート、入力ゲートをもつ',
        'ゲート付き RNN では、畳み込み演算を用いて特徴抽出する構造をもたない',
        'ゲート付き RNN は、単純 RNN に比べて長期依存性を学習しやすい',
        'ゲート付き RNN では、同じ意味となる異なる語順の 2 文を入力すると異なるベクトルが得られる'
    ], answer: 3 }],
    expl: R`
<p>直前の記憶セル $\boldsymbol c_{t-1}$ をどれだけ次へ残すかを決めるのは<span class="b">忘却ゲート</span> $\boldsymbol f_t$ です。出力ゲートではありません。</p>
$$\boldsymbol c_t = \boldsymbol f_t \odot \boldsymbol c_{t-1} + \boldsymbol i_t \odot \tilde{\boldsymbol c}_t, \qquad \boldsymbol h_t = \boldsymbol o_t \odot \tanh(\boldsymbol c_t)$$
<ul>
<li>忘却ゲート $\boldsymbol f_t$:前の記憶セルをどれだけ残すか。</li>
<li>入力ゲート $\boldsymbol i_t$:新しい候補 $\tilde{\boldsymbol c}_t$ をどれだけ書き込むか。</li>
<li>出力ゲート $\boldsymbol o_t$:記憶セルの内容を、隠れ状態 $\boldsymbol h_t$ としてどれだけ<b>外に出すか</b>。</li>
</ul>
<p>各ゲートは $\sigma(W[\boldsymbol x_t;\boldsymbol h_{t-1}]+\boldsymbol b)$ の形をしています。シグモイドの値は $(0,1)$ に入るので「どれだけ通すか」の割合として使えます(②は正しい)。LSTM はゲートが 3 つ、GRU は 2 つ(①④⓪は正しい)。ゲート付き RNN は語順を考慮するため、語順が違えば異なるベクトルになります(⑦は正しい)。</p>`,
    apps: [
        {
            q: R`GRU の<b>更新ゲート</b>は、LSTM のどのゲートの役割をまとめて担っているか。`,
            options: ['入力ゲートと出力ゲート', '入力ゲートと忘却ゲート', '忘却ゲートと出力ゲート', '出力ゲートのみ'],
            answer: 1,
            expl: R`GRU は $\boldsymbol h_t = (1-\boldsymbol z_t)\odot \boldsymbol h_{t-1} + \boldsymbol z_t \odot \tilde{\boldsymbol h}_t$ と書けます。更新ゲート $\boldsymbol z_t$ が「古い状態をどれだけ残すか(忘却)」と「新しい状態をどれだけ入れるか(入力)」を 1 つで決めています。そのぶんゲート数が LSTM より少なくなっています。`
        },
        {
            q: R`ある時刻で LSTM の忘却ゲートの出力が、ほぼすべての要素で 0 になった。このとき何が起きるか。`,
            options: ['直前の記憶セルの情報がほぼ捨てられる', '新しい入力がほぼ無視される', '隠れ状態がほぼ 0 になり何も出力されない', '勾配爆発が起きる'],
            answer: 0,
            expl: R`$\boldsymbol c_t = \boldsymbol f_t \odot \boldsymbol c_{t-1} + \cdots$ で $\boldsymbol f_t \approx \boldsymbol 0$ なので、$\boldsymbol c_{t-1}$ の寄与が消えます。文の区切りなどで記憶をリセットするときの動きです。新しい入力が無視されるのは入力ゲートが 0 のとき、出力が 0 になるのは出力ゲートが 0 のときです。`
        }
    ]
},
/* ---------------- 第6問 ---------------- */
{
    no: 6,
    text: R`bigram の確率値を $P_2'(x_i|x_{i-1}) = \lambda_2 P_2(x_i|x_{i-1}) + \lambda_1 P_1(x_i) + \lambda_0 \dfrac{1}{|V|}$ によって求める方法は ${K('K6')} と呼ばれる。`,
    parts: [{ k: 'K6', options: ['EM アルゴリズム', 'PPMI', 'PCFG', '1 加算スムージング', '線形補間法', '最尤推定', 'PDTB', 'SGNS'], answer: 4 }],
    expl: R`
<p>bigram の確率 $P_2$、unigram の確率 $P_1$、一様分布 $1/|V|$ を重み $\lambda$ で足し合わせる方法を<span class="b">線形補間法</span>(補間スムージング)といいます。重みは $\lambda_2+\lambda_1+\lambda_0=1$、$\lambda_j\ge 0$ を満たすようにします。こうすると、bigram が 0 回でも unigram や一様分布の項によって確率が 0 になりません。</p>
<ul>
<li>⓪ EM アルゴリズムは、$\lambda$ を<b>決める</b>ために使える方法です(開発データの尤度を最大化)。この補間法そのものの名前ではありません。</li>
<li>③ 1 加算スムージング:$\dfrac{c(x_{i-1}x_i)+1}{c(x_{i-1})+|V|}$。</li>
<li>⑤ 最尤推定:$\dfrac{c(x_{i-1}x_i)}{c(x_{i-1})}$(= 式中の $P_2$)。</li>
<li>① PPMI(正の自己相互情報量)は単語ベクトルの作成に、② PCFG(確率文脈自由文法)は構文解析に使います。⑥ PDTB は談話関係のコーパス、⑦ SGNS は word2vec の skip-gram with negative sampling です。</li>
</ul>`,
    apps: [
        {
            q: R`$P_2(x_i|x_{i-1})=0.5$、$P_1(x_i)=0.1$、$|V|=10$、$(\lambda_2,\lambda_1,\lambda_0)=(0.6,\,0.3,\,0.1)$ のとき、線形補間した $P_2'(x_i|x_{i-1})$ はいくつか。`,
            options: ['0.30', '0.33', '0.34', '0.70'],
            answer: 2,
            expl: R`$0.6\times0.5 + 0.3\times0.1 + 0.1\times\frac{1}{10} = 0.30+0.03+0.01 = 0.34$ です。`
        },
        {
            q: R`同じ条件で、bigram が訓練データに<b>一度も出てこなかった</b>($P_2=0$)とすると、$P_2'$ はいくつか。`,
            options: ['0', '0.03', '0.04', '0.10'],
            answer: 2,
            expl: R`$0.6\times0 + 0.3\times0.1 + 0.1\times0.1 = 0.04$ です。bigram の確率が 0 でも、低次のモデルの値が入るので 0 になりません。これがゼロ頻度問題への対処になっています。`
        },
        {
            q: R`補間係数 $\lambda$ の決め方として最も適切なものはどれか。`,
            options: ['テストデータのパープレキシティが最小になるように決める', '訓練データとは別の開発(held-out)データで尤度が最大になるように決める', '訓練データの尤度が最大になるように決める', '常に等しく $1/3$ ずつにする'],
            answer: 1,
            expl: R`訓練データで決めると $\lambda_2=1$(bigram だけを使う)が最適になってしまいます。テストデータを使うのは反則です。開発データを使い、EM アルゴリズムなどで決めます。`
        }
    ]
},
/* ---------------- 第7問 ---------------- */
{
    no: 7,
    text: R`単語ベクトルの合成に関する説明として${E('誤っているもの')}は ${K('K7')} である。`,
    parts: [{ k: 'K7', options: [
        '単語ベクトルを連結する場合、文ベクトルの次元は入力単語数に比例する',
        'RNN では、語順の異なる同じ意味の 2 文のそれぞれから異なる文ベクトルが取得される',
        '単語ベクトルを平均する場合、語順の異なる同じ意味の 2 文のそれぞれから異なる文ベクトルが取得される',
        'RNN では、入力単語数が増えたからといって隠れ状態の次元が増えるわけではない',
        '単語ベクトルを連結する場合、語順の異なる同じ意味の 2 文のそれぞれから異なる文ベクトルが取得される',
        '単語ベクトルを平均する場合、次元は入力単語数によらず一定である',
        'RNN では、各単語の位置により文ベクトルに対する影響の大きさは変わってくる',
        '逆方向 RNN では、文頭位置の隠れ状態ベクトルを文ベクトルとする'
    ], answer: 2 }],
    expl: R`
<p>平均 $\frac{1}{n}\sum_i \boldsymbol w_i$ は足し算の順番を入れ替えても変わりません。そのため、同じ単語の集まりなら、語順が違っても<span class="b">同じ</span>文ベクトルになります。②が誤りです。</p>
<div class="tw"><table>
<tr><th>合成方法</th><th>文ベクトルの次元</th><th>語順の違い</th></tr>
<tr><td>平均(和)</td><td>$d$(単語数によらず一定)</td><td>区別できない</td></tr>
<tr><td>連結</td><td>$n\times d$(単語数に比例)</td><td>区別できる</td></tr>
<tr><td>RNN</td><td>隠れ状態の次元(一定)</td><td>区別できる</td></tr>
</table></div>
<ul>
<li>⑥:RNN では、文末に近い単語ほど最後の隠れ状態に強く残ります。位置によって影響の大きさが変わるので正しいです。</li>
<li>⑦:逆方向 RNN は文末から文頭へ読むため、すべての単語を読み終えた状態は<b>文頭位置</b>の隠れ状態です。正しいです。</li>
</ul>`,
    apps: [
        {
            q: R`300 次元の単語ベクトルで 5 単語の文を表す。<b>連結</b>で作った文ベクトルと、<b>平均</b>で作った文ベクトルの次元の組として正しいものはどれか。`,
            options: ['連結 300 / 平均 300', '連結 1500 / 平均 300', '連結 1500 / 平均 1500', '連結 305 / 平均 60'],
            answer: 1,
            expl: R`連結は $5\times300=1500$ 次元、平均は $300$ 次元のままです。連結は文の長さによって次元が変わるので、可変長の文をそのまま全結合層に入れられないという欠点があります。`
        },
        {
            q: R`「犬が猫を追う」と「猫が犬を追う」は意味が異なる。単語ベクトルから文ベクトルを作るとき、この 2 文が<b>同じベクトルになってしまう</b>方法はどれか。`,
            options: ['順方向 RNN の最後の隠れ状態', '単語ベクトルの連結', '単語ベクトルの平均', '双方向 RNN の両端の隠れ状態の連結'],
            answer: 2,
            expl: R`2 文は使っている単語の集まりが同じなので、平均(や和)では区別できません(bag-of-words と同じ弱点)。語順の情報を残すには、連結や RNN などの方法が必要です。`
        }
    ]
},
/* ---------------- 第8問 ---------------- */
{
    no: 8,
    text: R`$n$-gram モデルは、${K('K8')} 次マルコフモデルである。`,
    parts: [{ k: 'K8', options: [R`$n-1$`, R`$n$`, R`$|n|\pm1$`, R`$n\pm1$`, R`$n-2$`, R`$n+2$`, R`$n\pm2$`, R`$n+1$`], answer: 0 }],
    expl: R`
<p>$n$-gram モデルは、次の単語の確率を<b>直前の $n-1$ 単語だけ</b>で決める近似です。</p>
$$P(w_i \mid w_1,\dots,w_{i-1}) \approx P(w_i \mid w_{i-n+1},\dots,w_{i-1})$$
<p>直前 $m$ 個の状態だけに依存するモデルを $m$ 次マルコフモデルと呼ぶので、$n$-gram は<span class="b">$(n-1)$ 次</span>マルコフモデルです。unigram は 0 次、bigram は 1 次、trigram は 2 次です。</p>`,
    apps: [
        {
            q: R`trigram モデルは何次マルコフモデルか。`,
            options: ['0 次', '1 次', '2 次', '3 次'],
            answer: 2,
            expl: R`$n=3$ なので $3-1=2$ 次。直前の 2 単語を使います。`
        },
        {
            q: R`trigram モデルでは $P(w_5 \mid w_1,w_2,w_3,w_4)$ をどう近似するか。`,
            options: [R`$P(w_5)$`, R`$P(w_5\mid w_4)$`, R`$P(w_5\mid w_3,w_4)$`, R`$P(w_5\mid w_2,w_3,w_4)$`],
            answer: 2,
            expl: R`直前の 2 単語 $w_3, w_4$ だけを条件にします。`
        }
    ]
},
/* ---------------- 第9問 ---------------- */
{
    no: 9,
    text: R`パープレキシティは ${K('K9')} の範囲の値をとる。`,
    parts: [{ k: 'K9', options: [R`$(-\infty,\infty)$`, R`$(0,1)$`, R`$[0,1]$`, R`$[-1,0]$`, R`$[0,\infty)$`, R`$(-\infty,0]$`, R`$[1,\infty)$`, R`$(-\infty,-1]$`], answer: 6 }],
    expl: R`
$$\mathrm{PP} = P(w_1 w_2 \cdots w_N)^{-\frac{1}{N}} = 2^{H}\quad \left(H = -\frac{1}{N}\log_2 P(w_1\cdots w_N)\right)$$
<p>確率は $0 < P \le 1$ なので、$P^{-1/N} \ge 1$ です。すべての単語を確率 1 で当てたときに最小値 1 になります。確率が 0 に近づくほど PP はいくらでも大きくなるので、上限はありません。よって<span class="b">$[1,\infty)$</span> です。</p>
<p>パープレキシティは「平均して何択で迷っているか(分岐数)」と読めます。<b>小さいほど良い</b>言語モデルです。</p>`,
    apps: [
        {
            q: R`語彙サイズ 1000 の語彙から、各単語を等確率 $1/1000$ で予測するモデルのパープレキシティはいくつか。`,
            options: ['1', R`$\log_2 1000 \approx 10$`, '500', '1000'],
            answer: 3,
            expl: R`$\mathrm{PP} = \left((1/1000)^N\right)^{-1/N} = 1000$ です。一様分布のときは語彙サイズと一致し、「毎回 1000 択で迷っている」状態です。`
        },
        {
            q: R`3 単語のテスト文で、言語モデルが各単語に与えた確率が $\frac12, \frac14, \frac18$ だった。パープレキシティはいくつか。`,
            options: ['3', '4', '8', R`$\frac{7}{8}$`],
            answer: 1,
            expl: R`$P = \frac12\cdot\frac14\cdot\frac18 = \frac{1}{64}$ なので、$\mathrm{PP}=64^{1/3}=4$ です。$\log_2$ で考えると、平均情報量は $(1+2+3)/3=2$ ビットで、$2^2=4$ になります。`
        }
    ]
},
/* ---------------- 第10問 ---------------- */
{
    no: 10,
    text: R`テキストの内容と強い関係をもつ ${K('K10')} は、中頻度語から選ぶのが適切である。`,
    parts: [{ k: 'K10', options: ['上位 20', '希少な単語', '一般的な語', 'ロングテール', '上位 N 件の単語', '下位 N 件の単語', '下位 20', '重要語'], answer: 7 }],
    expl: R`
<p>テキストの内容をよく表す語を<span class="b">重要語</span>(キーワード)といいます。</p>
<ul>
<li><b>高頻度語</b>(上位):「の」「は」「the」など、どの文書にも出てくる機能語が中心で、内容を表しません。</li>
<li><b>低頻度語</b>(下位・ロングテール):たまたま 1 回出ただけの語が多く、ノイズになりやすいです。</li>
<li><b>中頻度語</b>:その文書の話題を表す語が多いです(Luhn の考え方)。</li>
</ul>
<p>この考え方を数式にしたのが TF-IDF です。$\mathrm{tfidf}(t,d) = \mathrm{tf}(t,d)\times \log\dfrac{N}{\mathrm{df}(t)}$ で、文書内では多く出て(tf 大)、ほかの文書にはあまり出ない(df 小)語ほど重要とみなします。</p>`,
    apps: [
        {
            q: R`文書数 $N=100$ のコーパスで、単語 $t$ が 10 文書に出現する。$\mathrm{idf}(t)=\log_{10}\dfrac{N}{\mathrm{df}(t)}$ はいくつか。`,
            options: ['0', '1', '2', '10'],
            answer: 1,
            expl: R`$\log_{10}(100/10)=\log_{10}10=1$ です。すべての文書に出てくる語なら $\log_{10}1=0$ になり、重要度は 0 です。`
        },
        {
            q: R`「の」「は」のような機能語の TF-IDF が小さくなる主な理由はどれか。`,
            options: ['tf が小さいから', 'df が大きく idf が小さいから', '文字数が短いから', '品詞が名詞でないから'],
            answer: 1,
            expl: R`機能語は文書内での出現回数(tf)はむしろ大きいです。しかしほぼすべての文書に出るので df が大きく、idf が 0 に近くなります。`
        }
    ]
},
/* ---------------- 第11問 ---------------- */
{
    no: 11,
    text: R`RNN に関する記述として${E('誤っているもの')}は ${K('K11')} である。`,
    parts: [{ k: 'K11', options: [
        '順方向 RNN において BPTT で勾配を計算する際、時系列の古いデータほど勾配爆発しやすい',
        'RNN では、長さが異なる可変長データに対応できる',
        '隠れ状態は、入力が入ってくるたびに更新される',
        '順方向 RNN において BPTT で勾配を計算する際、時系列の古いデータほど勾配消失しやすい',
        '自然言語のような入力長が毎回異なる可能性のあるデータを扱う場合、全結合のみを用いたニューラルネットワークよりも RNN の方が適している',
        '過去の情報を保持するために入力によって隠れ状態を並び替える',
        '過去の入力による隠れ状態を、現在の入力に対する出力を求めるために使う構造をしている',
        '隠れ状態には、それまでの文脈をある意味記憶する働きがある'
    ], answer: 5 }],
    expl: R`
<p>RNN の隠れ状態は</p>
$$\boldsymbol h_t = \tanh(W_h \boldsymbol h_{t-1} + W_x \boldsymbol x_t + \boldsymbol b)$$
<p>のように、前の隠れ状態と現在の入力の<b>重み付き和+非線形変換</b>で更新されます。要素を「並び替える」操作ではないので、<span class="b">⑤が誤り</span>です。</p>
<div class="box-r"><span class="t">⓪と③はどちらも正しい</span>
BPTT では、古い時刻へ勾配を戻すたびに $W_h^\top$(と活性化関数の微分)が掛け算されます。この掛け算が積み重なるので、大きさが 1 より小さければ指数的に小さくなり(勾配消失)、1 より大きければ指数的に大きくなります(勾配爆発)。どちらも<b>古いデータほど</b>起こりやすいです。</div>
<p>入力のたびに同じ重みを使い回すので、系列長が違っても扱えます(①④)。過去の情報は $\boldsymbol h_t$ に要約されて残ります(⑥⑦)。</p>`,
    apps: [
        {
            q: R`RNN の学習で<b>勾配爆発</b>を抑える代表的な対策はどれか。`,
            options: ['勾配クリッピング(勾配のノルムに上限を設ける)', '学習率を大きくする', '系列をできるだけ長くして BPTT する', '活性化関数を恒等関数にする'],
            answer: 0,
            expl: R`勾配のノルムが閾値を超えたら縮める<b>勾配クリッピング</b>が定番です。勾配消失には、LSTM・GRU のようなゲート構造で対処するのが一般的です。`
        },
        {
            q: R`RNN に入力する系列の長さが 10 単語から 100 単語に増えた。RNN の<b>学習パラメータ数</b>はどうなるか。`,
            options: ['10 倍になる', '100 倍になる', '変わらない', '系列長の 2 乗に比例して増える'],
            answer: 2,
            expl: R`$W_h, W_x, \boldsymbol b$ を全時刻で共有しているので、パラメータ数は系列長によらず一定です。これが可変長データを扱える理由です(計算時間は長さに比例して増えます)。`
        }
    ]
},
/* ---------------- 第12問 ---------------- */
{
    no: 12,
    text: R`フィルモアの ${K('K12')} としては、動作主格や対象格が挙げられる。`,
    parts: [{ k: 'K12', options: ['目標格', 'ニ格', '属格', '深層格', 'ガ格', '主格', '表層格', 'ヲ格'], answer: 3 }],
    expl: R`
<p>フィルモアの格文法では、文の表面に現れる格(<b>表層格</b>:ガ格・ヲ格・ニ格など)とは別に、述語に対する意味的な役割として<span class="b">深層格</span>を考えます。</p>
<p>深層格の例:動作主格(Agent)、対象格(Object)、道具格(Instrument)、経験者格(Experiencer)、場所格(Location)、源泉格(Source)、目標格(Goal)、時間格(Time)</p>
<p>⓪の目標格は深層格の<b>1 つ</b>であって、それらの総称ではありません。①④⑦は表層格の例、⑤②は文法上の格の名前です。</p>`,
    apps: [
        {
            q: R`「太郎がドアを開けた」と「ドアが開いた」。2 文で「ドア」の<b>表層格</b>は異なるが、<b>深層格</b>は共通である。その深層格はどれか。`,
            options: ['動作主格', '対象格', '道具格', '目標格'],
            answer: 1,
            expl: R`表層格はヲ格とガ格で異なりますが、どちらの文でも「ドア」は開く動作を受ける<b>対象格</b>です。表層の形が違っても意味的な役割をそろえられる点が、深層格を考える意義です。`
        },
        {
            q: R`「花子は東京から大阪へ新幹線で移動した」で、「東京から」の深層格はどれか。`,
            options: ['源泉格', '目標格', '道具格', '場所格'],
            answer: 0,
            expl: R`移動の出発点は<b>源泉格</b>(Source)です。「大阪へ」は目標格(Goal)、「新幹線で」は道具格(Instrument)、「花子は」は動作主格(Agent)です。`
        }
    ]
},
/* ---------------- 第13問 ---------------- */
{
    no: 13,
    text: R`「健は${E('本')}を取り出し、${E('それ')}を読み始めた。」における「それ」は ${K('K13')} と呼ばれる。`,
    parts: [{ k: 'K13', options: ['目標格', '主格', '先行詞', '源泉格', '与格', '照応詞', '属格', '対格'], answer: 5 }],
    expl: R`
<p>前に出てきた表現を指し直す語を<span class="b">照応詞</span>(anaphor)といい、指されている側の表現を<b>先行詞</b>(antecedent)といいます。この文では「それ」が照応詞、「本」が先行詞です。照応詞と先行詞の対応を求める処理が照応解析です。</p>
<p>②の先行詞は「本」のほうなので逆です。それ以外の選択肢は格の名前で、照応とは関係ありません。</p>`,
    apps: [
        {
            q: R`同じ文「健は本を取り出し、それを読み始めた。」の「本」は何と呼ばれるか。`,
            options: ['照応詞', '先行詞', '深層格', 'ゼロ代名詞'],
            answer: 1,
            expl: R`照応詞「それ」が指している<b>先行詞</b>です。`
        },
        {
            q: R`「健は本を取り出し、φ 読み始めた。」のように「それを」が省略された文で、省略された目的語が「本」であることを求める処理はどれか。`,
            options: ['共参照解析', '語義曖昧性解消', 'ゼロ照応解析', '依存構造解析'],
            answer: 2,
            expl: R`表に出ていない項(ゼロ代名詞)の先行詞を求めるので<b>ゼロ照応解析</b>です。日本語は項の省略が多いため重要なタスクです。「読む」の格フレーム(ヲ格:本・新聞など)が手がかりになります。`
        }
    ]
},
/* ---------------- 第14問 ---------------- */
{
    no: 14,
    type: 'fraction',
    text: R`以下のような X,Y,Z の 3 種類のタイプの記号のみが使われ、8 つの記号列からなるコーパスを考える。このコーパスに対し、記号列の先頭と末尾に EOS という特別な記号を仮定した上で bigram 統計を作成すると、遷移確率を表す表 1 が得られる。表 1 の空欄を埋めよ。
<p>コーパス:</p>
<p class="corpus">(XXY, YZ, ZYX, ZYZ, XY, ZX, ZYZ, ZY)</p>
<div class="tw"><table class="tt">
<caption>表 1: 遷移確率</caption>
<tr><th class="diag"><span class="d1">$x_i$</span><span class="d2">$x_{i-1}$</span></th><th>EOS</th><th>X</th><th>Y</th><th>Z</th></tr>
<tr><th>EOS</th><td></td><td></td><td></td><td></td></tr>
<tr><th>X</th><td></td><td></td><td></td><td>${K('K14')} / ${K('K15')}</td></tr>
<tr><th>Y</th><td>${K('K16')} / ${K('K17')}</td><td></td><td></td><td></td></tr>
<tr><th>Z</th><td></td><td></td><td></td><td></td></tr>
</table></div>`,
    parts: [
        { ks: ['K14', 'K15'], num: 0, den: 5, note: R`$P(\mathrm{Z}\mid\mathrm{X})$` },
        { ks: ['K16', 'K17'], num: 3, den: 7, note: R`$P(\mathrm{EOS}\mid\mathrm{Y})$` }
    ],
    expl: R`
<p>まず、各記号列の両端に EOS を付けて bigram を数えます。</p>
<p class="corpus" style="font-size:.95rem">EOS X X Y EOS / EOS Y Z EOS / EOS Z Y X EOS / EOS Z Y Z EOS / EOS X Y EOS / EOS Z X EOS / EOS Z Y Z EOS / EOS Z Y EOS</p>
<div class="tw"><table>
<caption>bigram の出現回数 $c(x_{i-1}x_i)$(行 = $x_{i-1}$、列 = $x_i$)</caption>
<tr><th></th><th>EOS</th><th>X</th><th>Y</th><th>Z</th><th>行の合計</th></tr>
<tr><th>EOS</th><td>0</td><td>2</td><td>1</td><td>5</td><td>8</td></tr>
<tr><th>X</th><td>2</td><td>1</td><td>2</td><td class="r">0</td><td class="r">5</td></tr>
<tr><th>Y</th><td class="b">3</td><td>1</td><td>0</td><td>3</td><td class="b">7</td></tr>
<tr><th>Z</th><td>3</td><td>1</td><td>4</td><td>0</td><td>8</td></tr>
</table></div>
<p>遷移確率は最尤推定で $P(x_i\mid x_{i-1}) = \dfrac{c(x_{i-1}x_i)}{\sum_{x} c(x_{i-1}x)}$(<b>行ごと</b>に割る)です。</p>
<ul>
<li>K14/K15:$P(\mathrm{Z}\mid\mathrm{X}) = \dfrac{0}{5} = 0$。X の直後に Z が来る列(XZ)はコーパスに一度もありません。</li>
<li>K16/K17:$P(\mathrm{EOS}\mid\mathrm{Y}) = \dfrac{3}{7}$。Y で終わる列は XXY, XY, ZY の 3 つです。</li>
</ul>
<div class="tw"><table>
<caption>完成した表 1(遷移確率)</caption>
<tr><th class="diag"><span class="d1">$x_i$</span><span class="d2">$x_{i-1}$</span></th><th>EOS</th><th>X</th><th>Y</th><th>Z</th></tr>
<tr><th>EOS</th><td>0</td><td>2/8</td><td>1/8</td><td>5/8</td></tr>
<tr><th>X</th><td>2/5</td><td>1/5</td><td>2/5</td><td class="r">0/5</td></tr>
<tr><th>Y</th><td class="b">3/7</td><td>1/7</td><td>0/7</td><td>3/7</td></tr>
<tr><th>Z</th><td>3/8</td><td>1/8</td><td>4/8</td><td>0/8</td></tr>
</table></div>
<div class="box-r"><span class="t">よくあるミス</span>
・分母を「全 bigram 数」や「列の合計」にしてしまう → 分母は<b>直前の記号 $x_{i-1}$ の後ろに何かが続いた回数</b>(行の合計)です。<br>
・末尾の EOS への遷移を数え忘れる → Y の行の合計は 7 です(Y の出現回数そのもの)。<br>
・K14 は分子が 0 なので値は 0 です。分母 5 で表記しますが、このページでは分子 0 なら分母を問わず正解にしています。<br>
・「0 になる遷移」があること自体が、第3問のゼロ頻度問題の具体例です。</div>`,
    apps: [
        {
            q: R`表 1 から $P(\mathrm{Y}\mid\mathrm{Z})$ を求めよ。`,
            options: [R`$\frac{1}{8}$`, R`$\frac{3}{8}$`, R`$\frac{1}{2}$`, R`$\frac{4}{7}$`],
            answer: 2,
            expl: R`Z の後ろに来た記号は EOS が 3 回、X が 1 回、Y が 4 回(ZYX, ZYZ, ZYZ, ZY)で、合計 8 回です。よって $4/8=1/2$ です。`
        },
        {
            q: R`このbigramモデルで、記号列 ZY(つまり EOS Z Y EOS)が生成される確率はいくつか。`,
            options: [R`$\frac{15}{112}$`, R`$\frac{5}{16}$`, R`$\frac{3}{14}$`, R`$\frac{1}{8}$`],
            answer: 0,
            expl: R`$P(\mathrm{Z}\mid\mathrm{EOS})\,P(\mathrm{Y}\mid\mathrm{Z})\,P(\mathrm{EOS}\mid\mathrm{Y}) = \frac58\cdot\frac12\cdot\frac37 = \frac{15}{112}$ です。終わりの EOS への遷移確率まで掛けるのを忘れないようにしましょう。`
        },
        {
            q: R`このモデルで記号列 XZ の生成確率はいくつか。また、それは何という問題の例か。`,
            options: ['0、ゼロ頻度問題', R`$\frac{2}{8}\cdot\frac{3}{8}$、ゼロ頻度問題`, '0、勾配消失問題', R`$\frac{1}{5}$、非交差制約`],
            answer: 0,
            expl: R`$P(\mathrm{Z}\mid\mathrm{X})=0$ なので、ほかの確率に関係なく積は 0 になります。未出現の bigram で文全体の確率が 0 になる<b>ゼロ頻度問題</b>です。第6問の線形補間などで対処します。`
        }
    ]
},
/* ---------------- 第15問 ---------------- */
{
    no: 15,
    text: R`言語モデルによるテキスト生成の説明として最も適切なものは ${K('K18')} である。`,
    parts: [{ k: 'K18', options: [
        R`ビームサーチは $k$ 単語の連接を処理単位とした貪欲法と等価である`,
        '文頭から 1 単語ずつ単語のサンプリングを繰り返す',
        'ビームサーチは貪欲法より計算コストが高い',
        '文末記号がある閾値以上の生成確率でサンプリングされたら終了する',
        '文長は事前に決まる',
        '文長は言語モデルを訓練する際のパラメータから計算できる',
        '文頭記号は常に文頭位置でサンプリングされる',
        '貪欲法では語彙全体を探索するため、生成文全体の確率は常に最大となる'
    ], answer: 1 }],
    expl: R`
<p>言語モデルによる生成は、文頭記号(BOS/EOS)から始めます。$P(w_t\mid w_{<t})$ から次の単語を選んで系列に付け足す、という操作を<b>文末記号が出るまで繰り返します</b>。これが<span class="b">①</span>です。</p>
<ul>
<li>⓪:ビームサーチは各ステップで上位 $k$ 個の<b>候補系列</b>を保持する方法です。$k$ 単語をまとめて扱う貪欲法ではありません(ビーム幅 1 なら貪欲法と同じ)。</li>
<li>③:閾値ではなく、文末記号が<b>選ばれた(生成された)</b>時点で終了します。</li>
<li>④⑤:文長は事前には決まっておらず、文末記号がいつ出るかで決まります。</li>
<li>⑥:文頭記号はサンプリングされるものではなく、最初に<b>与える</b>ものです。</li>
<li>⑦:貪欲法は各ステップで最大確率の 1 単語を選ぶだけです。文全体の確率が最大になる保証はありません。</li>
</ul>
<div class="box-r"><span class="t">②について</span>
ビーム幅 $k>1$ のビームサーチは各ステップで $k$ 系列分の計算をするので、一般には貪欲法より計算コストが高く、②も内容としては誤りではありません。ただし、ビーム幅 1 では貪欲法と同じになります。また設問は「テキスト生成の説明として最も適切なもの」を問うているので、生成の基本手順そのものを述べた①を正解としています。</div>`,
    apps: [
        {
            q: R`ビーム幅を 1 にしたビームサーチは、どの方法と同じになるか。`,
            options: ['貪欲法', 'ランダムサンプリング', '全探索', 'top-k サンプリング'],
            answer: 0,
            expl: R`各ステップで最良の 1 系列だけを残すので、<b>貪欲法</b>と同じ動作になります。`
        },
        {
            q: R`語彙サイズ $|V|=10000$、ビーム幅 $k=5$ のビームサーチで、1 ステップあたりにスコアを計算する候補系列の数はいくつか。`,
            options: ['5', '10000', '50000', R`$10000^5$`],
            answer: 2,
            expl: R`保持している 5 系列それぞれに、10000 通りの次単語を付けて評価するので $5\times10000=50000$ 個です。その中から上位 5 個を残します。全探索なら長さ $T$ で $10000^T$ 通りになるので、それよりはるかに少なく済みます。`
        },
        {
            q: R`サンプリングによる生成で、温度パラメータ $\tau$ を<b>小さく</b>する($P\propto \exp(s/\tau)$)と、生成結果はどうなるか。`,
            options: ['確率の高い単語ばかり選ばれ、貪欲法に近づく', '一様分布に近づき、ランダムになる', '文が必ず長くなる', '語彙サイズが小さくなる'],
            answer: 0,
            expl: R`$\tau\to0$ では分布が最大の単語に集中するので、貪欲法に近づきます。$\tau$ を大きくすると分布が平らになり、多様な(ランダムな)出力になります。`
        }
    ]
},
/* ---------------- 第16問 ---------------- */
{
    no: 16,
    text: R`系列変換モデルのエンコーダは、${K('K19')} を出力する。注意機構はエンコーダの出力と ${K('K20')} との内積を求め、エンコーダ出力の各部分の重要度を計算する。そして、重要度を $[0,1]$ に調整した重みを求め、それとエンコーダ出力との重み付き和を計算することで、再構成後のベクトルを取得する。`,
    parts: [
        { k: 'K19', label: 'K19 の解答群:', options: [
            '入力全体から合成された 1 つの可変長ベクトル',
            '入力の各単語に対応する単語ベクトルの列',
            '入力全体から計算された 1 つの実数値',
            '入力の各単語から生成されたベクトルの列',
            '入力の各単語の単語ベクトルの平均',
            '入力の各単語から計算された実数値の列',
            '入力全体から合成された 1 つの固定長ベクトル',
            '入力のある代表単語に対応する 1 つの単語ベクトル'
        ], answer: 3 },
        { k: 'K20', label: 'K20 の解答群:', options: [
            '入力の各単語に対応する単語ベクトルの列',
            'エンコーダの出力自身',
            'デコーダが出力した前方文脈のベクトル列',
            '入力の各単語から計算された実数値の列',
            '入力の各単語の単語ベクトルの平均',
            'デコーダが出力した前方文脈のベクトル列の平均',
            'エンコーダ出力の平均',
            R`デコーダが出力した位置 $t$ でのベクトル`
        ], answer: 7 }
    ],
    expl: R`
<p>エンコーダ(RNN など)は、入力の各単語の位置で隠れ状態 $\boldsymbol h_1,\dots,\boldsymbol h_n$ を出力します。これは文脈を含んで<b>生成されたベクトルの列</b>です(K19 = <span class="b">③</span>)。単語ベクトル(埋め込み)そのものの列である①とは異なります。また、注意機構なしの初期の seq2seq では最後の隠れ状態 1 つ(⑥の固定長ベクトル)だけを使っていました。</p>
<p>注意機構は、デコーダの<b>位置 $t$ の隠れ状態</b> $\boldsymbol s_t$(K20 = <span class="b">⑦</span>)をクエリとして、次の順に計算します。</p>
$$e_{t,i} = \boldsymbol h_i^\top \boldsymbol s_t \;\;(\text{重要度}),\qquad \alpha_{t,i} = \frac{\exp(e_{t,i})}{\sum_{j}\exp(e_{t,j})} \;\;(\text{softmax で }[0,1]\text{ に}),\qquad \boldsymbol c_t = \sum_i \alpha_{t,i}\,\boldsymbol h_i$$
<p>こうして得た文脈ベクトル $\boldsymbol c_t$ が「再構成後のベクトル」です。デコーダは出力位置 $t$ ごとに、入力のどこに注目するかを変えられます。</p>`,
    apps: [
        {
            q: R`注意機構で、重要度(スコア)を $[0,1]$ の範囲で合計 1 になる重みに変換するのに使う関数はどれか。`,
            options: ['ReLU', 'tanh', 'softmax', '恒等関数'],
            answer: 2,
            expl: R`<b>softmax</b> $\alpha_i = e^{s_i}/\sum_j e^{s_j}$ を使います。各値が $(0,1)$ に入り、合計が 1 になるので、重み付き平均の重みとして使えます。`
        },
        {
            q: R`エンコーダ出力 $\boldsymbol h_1=(1,0)$、$\boldsymbol h_2=(0,1)$、デコーダの位置 $t$ のベクトル $\boldsymbol s_t=(2,0)$ とする。内積でスコアを求め、softmax をかけ、重み付き和をとった文脈ベクトル $\boldsymbol c_t$ に最も近いものはどれか($e^2\approx7.39$)。`,
            options: [R`$(2,\,0)$`, R`$(0.5,\,0.5)$`, R`$(0.88,\,0.12)$`, R`$(0.12,\,0.88)$`],
            answer: 2,
            expl: R`スコアは $\boldsymbol h_1^\top\boldsymbol s_t=2$、$\boldsymbol h_2^\top\boldsymbol s_t=0$。重みは $\alpha_1 = \frac{e^2}{e^2+e^0}\approx\frac{7.39}{8.39}\approx0.88$、$\alpha_2\approx0.12$ です。$\boldsymbol c_t = 0.88\,\boldsymbol h_1 + 0.12\,\boldsymbol h_2 = (0.88, 0.12)$ になり、$\boldsymbol s_t$ と向きが近い $\boldsymbol h_1$ に強く注目しています。`
        }
    ]
}
];

/* =====================================================================
   描画と採点
   ===================================================================== */
const $ = id => document.getElementById(id);
const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
};
const plain = s => s.replace(/<[^>]+>/g, '').replace(/\$[^$]*\$/g, 'xx');

let state;           // { main: {key: bool}, app: {key: bool} }
let totals;

function renderMath(root) {
    if (typeof window.renderMathInElement === 'function') {
        window.renderMathInElement(root, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false }
            ],
            throwOnError: false
        });
    }
}

function updateScore() {
    const m = Object.values(state.main), a = Object.values(state.app);
    $('sc-main').textContent = m.filter(Boolean).length;
    $('sc-main-done').textContent = m.length;
    $('sc-main-total').textContent = totals.main;
    $('sc-app').textContent = a.filter(Boolean).length;
    $('sc-app-done').textContent = a.length;
    $('sc-app-total').textContent = totals.app;
    const sum = $('summary');
    if (sum) {
        if (m.length === totals.main) {
            sum.style.display = '';
            sum.innerHTML = `本問 <b>${m.filter(Boolean).length} / ${totals.main}</b> 正解` +
                (m.every(Boolean) ? '<br>全問正解です!応用問題にも挑戦してみてください。' : '<br>上の「未解答・不正解のみ表示」で、間違えた問題を見直せます。');
        } else sum.style.display = 'none';
    }
    applyFilter();
}

function applyFilter() {
    const only = $('only-todo').checked;
    document.querySelectorAll('.card').forEach(c => {
        const allOk = c.dataset.allok === '1';
        c.classList.toggle('hidden', only && allOk);
    });
}

/* 選択式ブロック */
function choiceBlock(options, answer, onDone) {
    const wrap = el('div', 'choice');
    const isShort = options.every(o => plain(o).length <= 14);
    const list = el('div', 'opts' + (isShort ? ' short' : ''));
    list.setAttribute('role', 'radiogroup');
    let sel = null, done = false;
    const btns = options.map((t, i) => {
        const b = el('button', 'opt', `<span class="no">${CIR[i]}</span><span class="tx">${t}</span>`);
        b.type = 'button';
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', 'false');
        b.addEventListener('click', () => {
            if (done) return;
            sel = i;
            btns.forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
            dec.disabled = false;
        });
        b.addEventListener('dblclick', () => { if (!done) decide(); });
        list.append(b);
        return b;
    });
    const bar = el('div', 'decbar');
    const dec = el('button', 'dec', '決定');
    dec.type = 'button';
    dec.disabled = true;
    const res = el('div', 'res');
    function decide() {
        if (sel === null || done) return;
        done = true;
        const ok = sel === answer;
        btns.forEach((x, i) => {
            x.disabled = true;
            x.classList.remove('sel');
            if (i === answer) x.classList.add('correct');
            if (i === sel && !ok) x.classList.add('wrong');
        });
        dec.disabled = true;
        res.innerHTML = ok
            ? `<span class="ok">○ 正解!</span> 正解は ${CIR[answer]}`
            : `<span class="ng">× 不正解</span> あなたの解答 ${CIR[sel]} → 正解は ${CIR[answer]}`;
        onDone(ok, sel);
    }
    dec.addEventListener('click', decide);
    bar.append(dec, res);
    wrap.append(list, bar);
    return wrap;
}

/* 分数入力ブロック(第14問) */
function fractionBlock(part, onDone) {
    const wrap = el('div', 'frac');
    const mk = () => {
        const s = el('select');
        s.append(new Option('－', ''));
        for (let d = 0; d <= 9; d++) s.append(new Option(String(d), String(d)));
        return s;
    };
    const sn = mk(), sd = mk();
    sn.setAttribute('aria-label', part.ks[0]);
    sd.setAttribute('aria-label', part.ks[1]);
    const dec = el('button', 'dec', '決定');
    dec.type = 'button';
    dec.disabled = true;
    const res = el('span', 'res');
    const upd = () => { dec.disabled = sn.value === '' || sd.value === ''; };
    sn.addEventListener('change', upd);
    sd.addEventListener('change', upd);
    dec.addEventListener('click', () => {
        const n = +sn.value, d = +sd.value;
        let ok;
        if (d === 0) ok = false;
        else if (part.num === 0) ok = n === 0;
        else ok = n * part.den === d * part.num;
        sn.disabled = sd.disabled = dec.disabled = true;
        res.innerHTML = (ok ? '<span class="ok">○ 正解!</span>' : '<span class="ng">× 不正解</span>') +
            ` あなたの解答 ${n}/${d} → 正解は ${part.num}/${part.den}` + (part.num === 0 ? '(= 0)' : '');
        onDone(ok, [n, d]);
    });
    wrap.append(
        el('span', 'flabel', `${part.ks[0]} / ${part.ks[1]}`), el('span', '', `(${part.note})`),
        sn, el('span', 'slash', '/'), sd, dec, res
    );
    return wrap;
}

function setKbox(card, k, text, ok) {
    const box = card.querySelector(`.kbox[data-k="${k}"]`);
    if (!box) return;
    box.textContent = text;
    box.classList.add(ok ? 'ok' : 'ng');
}

function buildCard(q) {
    const card = el('section', 'card');
    card.id = 'q' + q.no;
    const head = el('div', 'qhead');
    const status = el('span', 'status', '未解答');
    head.append(el('div', 'qno', `第 ${q.no} 問`), el('div', 'qtext', q.text), status);
    card.append(head);

    const nParts = q.parts.length;
    let finished = 0, okCount = 0;
    const partDone = (key, ok) => {
        state.main[key] = ok;
        finished++;
        if (ok) okCount++;
        if (finished === nParts) {
            card.classList.add('done');
            card.dataset.allok = okCount === nParts ? '1' : '0';
            status.textContent = okCount === nParts ? '正解' : `${okCount}/${nParts} 正解`;
            status.classList.add(okCount === nParts ? 'ok' : 'ng');
        }
        updateScore();
    };

    q.parts.forEach((p, pi) => {
        const key = `${q.no}-${pi}`;
        if (q.type === 'fraction') {
            card.append(fractionBlock(p, (ok) => {
                setKbox(card, p.ks[0], String(p.num), ok);
                setKbox(card, p.ks[1], String(p.den), ok);
                partDone(key, ok);
            }));
        } else {
            if (p.label) card.append(el('div', 'partlabel', p.label));
            card.append(choiceBlock(p.options, p.answer, (ok) => {
                setKbox(card, p.k, `${p.k} = ${CIR[p.answer]}`, ok);
                partDone(key, ok);
            }));
        }
    });

    const after = el('div', 'after');
    const ex = el('div', 'expl', `<span class="t">解説</span>${q.expl}`);
    after.append(ex);
    if (q.apps && q.apps.length) {
        const apps = el('div', 'apps', `<span class="t">応用問題</span>`);
        q.apps.forEach((a, ai) => {
            const box = el('div', 'app');
            box.append(el('div', 'aq', `(${ai + 1}) ${a.q}`));
            box.append(choiceBlock(a.options, a.answer, (ok) => {
                state.app[`${q.no}-${ai}`] = ok;
                box.classList.add('done');
                updateScore();
            }));
            box.append(el('div', 'aexpl', a.expl));
            apps.append(box);
        });
        after.append(apps);
    }
    card.append(after);
    return card;
}

function init() {
    state = { main: {}, app: {} };
    totals = {
        main: QUESTIONS.reduce((s, q) => s + q.parts.length, 0),
        app: QUESTIONS.reduce((s, q) => s + (q.apps ? q.apps.length : 0), 0)
    };
    const root = $('quiz');
    root.innerHTML = '';
    QUESTIONS.forEach(q => root.append(buildCard(q)));
    const sum = el('div', 'summary');
    sum.id = 'summary';
    sum.style.display = 'none';
    root.append(sum);
    renderMath(root);
    updateScore();
}

$('only-todo').addEventListener('change', applyFilter);
$('reset').addEventListener('click', () => {
    if (Object.keys(state.main).length + Object.keys(state.app).length === 0) return;
    init();
    window.scrollTo({ top: 0 });
});
init();
})();
