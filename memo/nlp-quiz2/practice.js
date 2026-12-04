'use strict';

const slot = (key) => `<span class="slot" data-slot="${key}">${key}</span>`;
const choice = (key, options, answer) => ({ key, options, answer });
const app = (prompt, options, answer, explanation) => ({ prompt, options, answer, explanation });

const questions = [
  {
    no: 1,
    prompt: `“The crane lifted a steel beam.” の <i>crane</i> が鳥と建設機械のどちらを意味するか、周囲の語を使って特定する処理は ${slot('K1')} である。`,
    parts: [choice('K1', ['ゼロ照応解析', '共参照解析', '語義曖昧性解消', '最長一致法', '依存構造解析', '意味役割付与', 'CKY法', '照応解析'], 2)],
    explanation: '同じ語形がもつ複数の意味から、文脈に合うものを選ぶ処理が語義曖昧性解消（WSD）。ここでは lifted a steel beam が手がかりになり、建設機械を指す。',
    application: app('“A crane flew over the lake.” で、鳥の語義を選ぶ手がかりとして最も直接的な語はどれか。',
      ['A', 'flew', 'the', 'over'], 1, 'flew は「飛んだ」の意味で、この文での鳥の語義を強く支持する。')
  },
  {
    no: 2,
    prompt: `13語の入力を幅4の窓で畳み込む。パディングなし、ストライド1のとき、出力ベクトルは ${slot('K2')} 個である。`,
    parts: [choice('K2', ['4', '9', '13', '16', '52', '10', '3', '17'], 5)],
    explanation: '窓の開始位置は1〜10語目。したがって 13−4＋1＝10 個。各ベクトルの次元はフィルタ数で決まる。',
    application: app('11語に幅4・ストライド2の窓を置く。パディングなしで何個のベクトルが得られるか。',
      ['3', '4', '5', '8'], 1, '窓の開始位置は1、3、5、7語目。⌊(11−4)/2⌋＋1＝4。')
  },
  {
    no: 3,
    prompt: `訓練コーパスには「港」も「走る」も現れるが、「港 走る」は出現しない。最尤推定のbigramモデルでこの遷移が0となり、これを含む系列の確率も0になる現象は ${slot('K3')} である。`,
    parts: [choice('K3', ['勾配消失', 'ゼロ照応', '選択制限', 'コスト最小化', 'ゼロ頻度問題', '最長一致', 'スムージング', '非交差制約'], 4)],
    explanation: '未観測の組合せに最尤推定が0を与えるのがゼロ頻度問題。個々の単語が既知でも起こる。スムージングは、その0を回避する方法。',
    application: app('個々の単語が既知でもゼロ頻度問題が起こるのはどれか。',
      ['相対頻度で推定した未観測のtrigram', '学習済み語のワンホット表現', '貪欲法でEOSを選ぶ場合', '既知語のベクトルを平均する場合'], 0, '三語の組合せが未観測なら、構成語が既知でも高次のn-gramの最尤推定値は0になりうる。')
  },
  {
    no: 4,
    prompt: `「贈る」に対して、ガ格に贈り手、ヲ格に品物、ニ格に受け手をとれるという述語ごとのパターンは ${slot('K4')} である。`,
    parts: [choice('K4', ['連接表', '特徴量', '格フレーム', 'BCCWJ', 'ラティス', 'マルコフモデル', '構文木', '最小コスト系列'], 2)],
    explanation: '格フレームは述語がとる格構造のパターン。どの格が必要か、どんな名詞が各格に入れるかなどを記述できる。',
    application: app('「贈る」のニ格に受け手になりうる対象を要求するような、述語が項に課す意味的な条件を何と呼ぶか。',
      ['共参照', '選択制限', '深層格', '文書頻度'], 1, '格ごとに入れる項の意味を制約する条件が選択制限。')
  },
  {
    no: 5,
    prompt: `LSTMとGRUの説明のうち、<strong>誤っているもの</strong>は ${slot('K5')} である。`,
    parts: [choice('K5', [
      'LSTMの入力ゲートは、新しい候補情報を書き込む量を制御する。',
      'GRUにはリセットゲートと更新ゲートがある。',
      'ゲート値には通常シグモイド関数を使う。',
      'LSTMの忘却ゲートは、直前の記憶セルから残す情報の量を制御する。',
      'LSTMは入力・忘却・出力の3種類のゲートをもつ。',
      'LSTMの出力ゲートは、過去の記憶を現在の記憶セルに残す比率を直接決める。',
      'GRUの方がLSTMよりゲートの種類が少ない。',
      'ゲートを使うと、単純RNNに比べ長い依存関係を学習しやすい。'
    ], 5)],
    explanation: '過去の記憶の保持は忘却ゲート f。出力ゲート o は、現在の記憶セルの内容を隠れ状態 h にどれだけ出すかを制御する。入力ゲート i は新しい情報の書き込みを制御する。',
    application: app('LSTMの忘却ゲートがほぼ1、入力ゲートがほぼ0のとき、記憶セルはどうなるか。',
      ['ほぼ0になる', '直前の記憶がほぼそのまま残る', '候補情報でほぼ全て上書きされる', 'その値から出力ゲートが必ず1になる'], 1, '記憶セルは f × 直前の記憶 ＋ i × 候補情報。f≈1、i≈0 なら前の記憶を保持する。')
  },
  {
    no: 6,
    prompt: `trigram・bigram・unigram・一様分布を、和が1となる非負の係数で重み付けして加えるスムージング法は ${slot('K6')} である。`,
    parts: [choice('K6', ['PPMI', '最尤推定', 'SGNS', 'PDTB', '1加算スムージング', 'EMアルゴリズム', '線形補間法', 'PCFG'], 6)],
    explanation: '複数の次数のモデルを重み付きで混ぜるのが線形補間法。最尤推定は各モデルの相対頻度、1加算は各候補の出現回数に1を足す方法。',
    application: app('P₂＝0、P₁＝0.2、語彙数5、(λ₂, λ₁, λ₀)＝(0.5, 0.3, 0.2) のとき、bigramの補間後確率はいくつか。',
      ['0.06', '0.10', '0.20', '0.26'], 1, '0.5×0 ＋ 0.3×0.2 ＋ 0.2×(1/5)＝0.10。')
  },
  {
    no: 7,
    prompt: `単語ベクトルから文ベクトルを作る方法について、<strong>誤っているもの</strong>は ${slot('K7')} である。`,
    parts: [choice('K7', [
      '同じ単語を並べ替えても、単語ベクトルの平均は変わらない。', '順方向RNNは文末位置の状態で系列全体を表現できる。',
      '逆方向RNNは文頭位置の状態で系列全体を表現できる。', '連結は入力順序を反映できる。',
      '固定したRNNでは、隠れ状態の次元は単語数に比例する。', '同じ次元の単語ベクトルを平均した結果は、元と同じ次元になる。',
      'RNNでは入力位置によって単語の影響の大きさが変わりうる。', '各単語ベクトルがd次元なら、n語を連結した結果はnd次元となる。'
    ], 4)],
    explanation: '平均はd次元で語順に不変。連結はnd次元で語順を保持。RNNは隠れ状態の次元が固定で、語順を表現できる。',
    application: app('64次元のベクトルをもつ6語について、連結と平均の次元の組はどれか。',
      ['384 / 64', '64 / 384', '64 / 64', '384 / 384'], 0, '連結は 6×64＝384 次元、平均は 64 次元。')
  },
  {
    no: 8,
    prompt: `次の語を予測するのに直前の3語だけを参照するモデルは ${slot('K8')} である。`,
    parts: [choice('K8', ['3-gram・2次', '3-gram・3次', '4-gram・4次', '4-gram・3次', '2-gram・2次', '4-gram・2次', '5-gram・4次', '5-gram・3次'], 3)],
    explanation: 'n-gramが数えるn語には予測対象の1語も入る。履歴はn−1語なので、直前の3語を使うのは4-gram、3次マルコフモデル。',
    application: app('trigramで6語目 w₆ を予測するとき、条件にする単語はどれか。',
      ['w₅', 'w₃, w₄, w₅', 'w₄, w₅', 'w₁, …, w₅'], 2, 'trigramの履歴は2語なので、直前の w₄ と w₅ が条件。')
  },
  {
    no: 9,
    prompt: `全ての正解語に非ゼロの確率を与える言語モデルを考える。パープレキシティの取りうる値の範囲は ${slot('K9')} である。`,
    parts: [choice('K9', ['(0, 1]', '[0, 1]', '[1, ∞)', '(1, ∞)', '[0, ∞)', '(−∞, ∞)', '(−∞, 0]', '[−1, 1]'], 2)],
    explanation: 'PPL＝(正解語に与えた確率の積)⁻¹⁄ᴺ。確率の積は最大1なので、PPLの最小は1。小さいほど予測がよく、正解語の確率が0ならPPLは∞になる。',
    application: app('正解2語の確率がそれぞれ 1/2 と 1/8 だったとき、PPLはいくつか。',
      ['1', '2', '4', '16'], 2, '2語の確率の積は1/16。その逆数16の平方根をとると4。')
  },
  {
    no: 10,
    prompt: `単語を文書内頻度で並べ、ルーンの考え方でその文書の話題をよく表す重要語を抽出する。まず候補とするのは ${slot('K10')} である。`,
    parts: [choice('K10', ['一般的な語', '出現回数1回の語のみ', '低頻度語', '最上位20語', '下位N語', '中頻度語', 'ストップワード', '全ての高頻度語'], 5)],
    explanation: '高頻度域には助詞など一般的な機能語が多く、低頻度域には偶然現れた語が多い。ルーンの考え方では中頻度域から内容を表す語を探す。',
    application: app('順位rと頻度fの積がほぼ一定という経験則はどれか。',
      ['ジップの法則', 'パレートの法則', 'マルコフ性', 'ルーンの重要語抽出'], 0, 'ジップの法則は r×fᵣ≈一定。出現頻度は順位にほぼ反比例する。')
  },
  {
    no: 11,
    prompt: `RNNについて、<strong>誤っているもの</strong>は ${slot('K11')} である。`,
    parts: [choice('K11', [
      '同じ更新を反復して可変長の系列を処理できる。', '隠れ状態の更新には現在の入力と直前の隠れ状態が使われる。',
      'BPTTは時間方向に誤差を逆伝播する。', '遠い時刻へ伝わる勾配は連続する変換で小さくなることがある。',
      '隠れ状態は途中まで読んだ文脈の情報を保持できる。', '勾配爆発は古い時刻へ逆伝播する過程でも起こりうる。',
      '時刻ごとに専用の重みが必要なので、入力が長いほど学習パラメータ数が増える。', '逆方向RNNは文末側から順に入力を処理する。'
    ], 6)],
    explanation: '重みは時刻間で共有する。長い系列は更新回数が増えるが、モデルの学習パラメータ数と各時刻の隠れ状態の次元は一定。',
    application: app('同じRNNで10語と20語の入力を処理した場合、必ず増えるものはどれか。',
      ['学習する重みの種類', '隠れ状態の次元', '語彙サイズ', '隠れ状態を更新する回数'], 3, '入力ごとに同じ重みで一度更新するため、増えるのは更新回数。')
  },
  {
    no: 12,
    prompt: `「整備士が装置を直した」と「装置が直った」で「装置」の助詞は異なるが、意味上の役割はいずれも ${slot('K12')} である。`,
    parts: [choice('K12', ['動作主格', 'ガ格', '対象格', '源泉格', 'ヲ格', '道具格', '経験者格', '目標格'], 2)],
    explanation: '表層格は最初がヲ格、次がガ格。どちらも「装置」は修理・状態変化の対象であり、深層格は対象格になる。',
    application: app('「駅から電動自転車で図書館へ向かった」の「図書館へ」の深層格はどれか。',
      ['源泉格', '場所格', '目標格', '道具格'], 2, '移動の終点は目標格。起点の「駅から」は源泉格。')
  },
  {
    no: 13,
    prompt: `「美咲はカメラを買った。翌日、それを使った。」の「それ」が指している「カメラ」は ${slot('K13')} と呼ばれる。`,
    parts: [choice('K13', ['照応詞', '源泉格', 'ゼロ代名詞', '属格', '対格', '先行詞', '与格', '目標格'], 5)],
    explanation: '指される「カメラ」が先行詞、指す「それ」が照応詞。同じ実体を指すので、この組には共参照関係もある。',
    application: app('「美咲はカメラを買った。翌日、φ を持って出かけた。」で、省略した目的語φの指す対象を求める処理はどれか。',
      ['語義曖昧性解消', 'ゼロ照応解析', '選択制限', 'ゼロ頻度への対処'], 1, '表現されていない要素φを補って参照先を特定する処理がゼロ照応解析。')
  },
  { no: 14 },
  {
    no: 15,
    prompt: `自己回帰型の言語モデルで行う<strong>確率に従ったサンプリング</strong>について、最も適切な説明は ${slot('K18')} である。`,
    parts: [choice('K18', [
      '文全体を一度に生成し、最後に単語の順番を決める。', '文頭の記号も最初にランダムに決める。',
      '各位置で最大確率の語だけを選ぶ。', '次語の確率分布から1語を選び、生成済みの語列に追加する。',
      '文末記号の確率が0.5を超えた時点で、選ばれた語にかかわらず終了する。', '文長は学習パラメータの数だけから決まる。',
      '常に同じ入力から同一の系列を返す。', 'どの時点でもビーム幅と同じ数の候補系列を保持する。'
    ], 3)],
    explanation: '文頭記号を初期条件として1語ずつ確率に従って選び、EOSが選ばれたら終了する。最大確率の語を選ぶのは貪欲法、上位の候補系列を複数残すのはビームサーチ。',
    application: app('各位置で同じ基準で候補を評価するとき、ビーム幅1に相当する方法はどれか。',
      ['全探索', '貪欲法', '一様サンプリング', '線形補間'], 1, '各段階で最良の候補を1本だけ残すので、貪欲法に相当する。')
  },
  {
    no: 16,
    prompt: `内積型のエンコーダ・デコーダ注意を考える。参照先としてエンコーダが渡すのは ${slot('K19')} である。出力位置 t で、それぞれの参照先との内積をとる照会側は ${slot('K20')} である。`,
    parts: [
      choice('K19', ['入力語の生の埋め込みだけを並べた列', 'ソフトマックス後の注意重みの列', '入力全体についての一つの確率', '入力語の埋め込みの平均', '入力各位置の文脈を含む隠れ状態の列', 'デコーダ各位置の隠れ状態の列', '入力全体の一つの最終状態だけ', '出力側の語彙全体にわたる分布'], 4),
      choice('K20', ['全入力位置の隠れ状態の平均', '出力位置 t のデコーダの隠れ状態', '文末のエンコーダの隠れ状態', '出力語彙のサイズ', '入力のワンホット表現の列', 'エンコーダが出力した同じ隠れ状態自身', 'デコーダ全位置の隠れ状態の平均', '出力単語の生成確率の合計'], 1)
    ],
    explanation: '入力側のベクトル hᵢ と出力位置tの状態 sₜ の内積でスコアを作る。入力位置iにわたりsoftmaxで重みαᵢ（合計1）に変換し、Σαᵢhᵢ で出力位置t用の文脈を得る。',
    application: app('入力側の2ベクトルが (2,0) と (0,4) で、注意スコアが同じ値だった。文脈ベクトルはどれか。',
      ['(2,4)', '(0,0)', '(2,0)', '(1,2)'], 3, '同じスコアのsoftmax重みは各1/2。両ベクトルの重み付き和は (1,2)。')
  }
];

const tableVariants = [
  { symbols: ['A', 'B', 'C'], corpus: ['ABA', 'BC', 'CAB', 'BCA', 'AB', 'CB', 'BCA', 'CA'], blanks: [['A', 'C'], ['C', 'A']], followUp: ['EOS', 'B'] },
  { symbols: ['P', 'Q', 'R'], corpus: ['PQP', 'QR', 'RQP', 'RPR', 'QP', 'PR', 'RQ', 'RPQ'], blanks: [['Q', 'P'], ['EOS', 'R']], followUp: ['R', 'EOS'] },
  { symbols: ['M', 'N', 'O'], corpus: ['MNM', 'NO', 'OMN', 'OM', 'NMO', 'MO', 'NO', 'OM'], blanks: [['O', 'N'], ['N', 'M']], followUp: ['N', 'EOS'] }
];
const circles = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦'];
const solutions = new Map();
let variantIndex = 0;
const quiz = document.querySelector('#quiz');
const filter = document.querySelector('#only-todo');
const score = document.querySelector('#score');

function element(tag, className, html = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.innerHTML = html;
  return node;
}

function transitionTable(symbols, label, cell, rowTotal) {
  const head = `<tr><th scope="col">前 → 次</th>${symbols.map((x) => `<th scope="col">${x}</th>`).join('')}${rowTotal ? '<th scope="col">行合計</th>' : ''}</tr>`;
  const rows = symbols.map((from) => `<tr><th scope="row">${from}</th>${symbols.map((to) =>
    `<td>${cell(from, to)}</td>`).join('')}${rowTotal ? `<td>${rowTotal(from)}</td>` : ''}</tr>`).join('');
  return `<div class="table-wrap"><table class="transitions"><caption>${label}</caption><thead>${head}</thead><tbody>${rows}</tbody></table></div>`;
}

function makeTableQuestion(index) {
  const variant = tableVariants[index];
  const symbols = ['EOS', ...variant.symbols];
  const padded = variant.corpus.map((word) => ['EOS', ...word, 'EOS']);
  const counts = Object.fromEntries(symbols.map((from) => [from, Object.fromEntries(symbols.map((to) => [to, 0]))]));
  for (const row of padded) {
    for (let i = 1; i < row.length; i += 1) counts[row[i - 1]][row[i]] += 1;
  }
  const total = (from) => Object.values(counts[from]).reduce((sum, count) => sum + count, 0);
  const parts = variant.blanks.map(([from, to], i) => ({
    key: `F${i + 1}`, from, to, slots: [`K${14 + 2 * i}`, `K${15 + 2 * i}`], answer: [counts[from][to], total(from)]
  }));
  const table = transitionTable(symbols, '表1　bigramの遷移確率', (from, to) => {
    const part = parts.find((item) => item.from === from && item.to === to);
    return part ? `<span class="blank">${part.slots.map(slot).join(' / ')}</span>` : '';
  });
  const countsTable = transitionTable(symbols, '隣接ペアの回数', (from, to) => counts[from][to], total);
  const solvedTable = transitionTable(symbols, '完成した遷移確率表', (from, to) => `${counts[from][to]}/${total(from)}`);
  const [from, to] = variant.followUp;
  const probability = `P(${to}｜${from})`;
  const correct = `${counts[from][to]}/${total(from)}`;
  const followUp = [
    ['2/8', correct, '3/7', '3/28'],
    ['3/8', '3/6', correct, '3/28'],
    ['1/8', '1/7', '1/27', correct]
  ][index];
  return {
    no: 14,
    prompt: `次の8つの記号列の先頭と末尾にEOSを付ける。スムージングを行わずにbigramの遷移確率を求め、枠のある2か所に分子と分母を入れよ。<p class="corpus">(${variant.corpus.join(', ')})</p>${table}`,
    parts,
    explanation: `<p>各記号列を独立して囲み、隣り合うペアを数える。記号列の境界をまたぐEOS→EOSは集計から除く。</p>
      <p class="corpus">${padded.map((row) => row.join(' ')).join(' / ')}</p>${countsTable}
      <p><b>P(次｜前)＝該当ペアの回数 ÷「前」の行合計</b>。出現確率と聞かれた場合は、分母を全ペアの合計に替える。</p>
      <ul>${parts.map((part) => `<li>P(${part.to}｜${part.from})＝${part.answer.join('/')}。${part.from}→${part.to} は ${part.answer[0]} 回、${part.from} から出る遷移は ${part.answer[1]} 回。</li>`).join('')}</ul>${solvedTable}`,
    application: app(`表1から ${probability} を求めよ。`, followUp, followUp.indexOf(correct),
      `${from}→${to} は ${counts[from][to]} 回。${from} の行合計 ${total(from)} で割り、${correct}。各行の確率の和は1になる。`)
  };
}

function resultText(target, solution, correct, submitted) {
  target.className = `result ${solution.ok ? 'ok' : 'bad'}`;
  target.textContent = solution.ok ? `○ 正解　${correct}` : `× 不正解　解答 ${submitted} → 正解 ${correct}`;
}

function renderChoice(part, prefix, onDone) {
  const key = `${prefix}:${part.key}`;
  const group = element('fieldset', '', `<legend>${part.key === 'app' ? '応用の解答群' : `${part.key} の解答群`}</legend>`);
  const options = element('div', part.options.every((label) => label.length <= 13) ? 'options short' : 'options');
  const labels = part.options.map((label, i) => {
    const option = element('label', 'option', `<input type="radio" name="${key}" value="${i}"><span>${circles[i]} ${label}</span>`);
    options.append(option);
    return option;
  });
  const inputs = labels.map((label) => label.querySelector('input'));
  const actions = element('div', 'answer-line', '<button type="button" class="decide" disabled>決定</button><span class="result" role="status"></span>');
  const button = actions.querySelector('button');
  const result = actions.querySelector('[role="status"]');
  const show = (solution) => {
    for (const input of inputs) input.disabled = true;
    inputs[solution.value].checked = true;
    button.disabled = true;
    labels[part.answer].classList.add('ok');
    if (!solution.ok) labels[solution.value].classList.add('bad');
    resultText(result, solution, circles[part.answer], circles[solution.value]);
  };
  options.addEventListener('change', () => { button.disabled = false; });
  button.addEventListener('click', () => {
    const value = inputs.findIndex((input) => input.checked);
    if (value === -1) return;
    const solution = { value, ok: value === part.answer };
    solutions.set(key, solution);
    show(solution);
    onDone();
  });
  group.append(options, actions);
  if (solutions.has(key)) show(solutions.get(key));
  return group;
}

function renderFraction(part, prefix, onDone) {
  const key = `${prefix}:${part.key}`;
  const group = element('fieldset', '', `<legend>${part.slots.join(' / ')}　P(${part.to}｜${part.from})</legend>`);
  const digits = Array.from({ length: 10 }, (_, i) => `<option value="${i}">${i}</option>`).join('');
  const select = (slotName, role) => `<label>${role} <select aria-label="${slotName} ${role}"><option value="">－</option>${digits}</select></label>`;
  const row = element('div', 'fractions', `${select(part.slots[0], '分子')} / ${select(part.slots[1], '分母')} <button type="button" class="decide" disabled>決定</button><span class="result" role="status"></span>`);
  const [numerator, denominator] = row.querySelectorAll('select');
  const button = row.querySelector('button');
  const result = row.querySelector('[role="status"]');
  row.addEventListener('change', () => { button.disabled = numerator.value === '' || denominator.value === ''; });
  const show = (solution) => {
    [numerator.value, denominator.value] = solution.value.map(String);
    numerator.disabled = denominator.disabled = button.disabled = true;
    resultText(result, solution, part.answer.join('/'), solution.value.join('/'));
  };
  button.addEventListener('click', () => {
    const n = Number(numerator.value);
    const d = Number(denominator.value);
    const [correctN, correctD] = part.answer;
    const solution = { value: [n, d], ok: d > 0 && n * correctD === d * correctN };
    solutions.set(key, solution);
    show(solution);
    onDone();
  });
  group.append(row);
  if (solutions.has(key)) show(solutions.get(key));
  return group;
}

function renderQuestion(question, index = variantIndex) {
  const isTable = question.no === 14;
  const prefix = isTable ? `14-${index}` : String(question.no);
  if (isTable) question = makeTableQuestion(index);
  const section = element('section', 'question');
  section.id = `q${question.no}`;
  section.setAttribute('aria-labelledby', `heading-${question.no}`);
  const heading = element('h2', '', `第${question.no}問${isTable ? '　bigram遷移確率表' : ''}`);
  heading.id = `heading-${question.no}`;
  const status = element('span', 'status');
  heading.append(status);
  section.append(heading);
  if (isTable) {
    const selector = element('label', 'variant', '表のパターン <select id="table-variant"><option value="0">A・B・C</option><option value="1">P・Q・R</option><option value="2">M・N・O</option></select>');
    const select = selector.querySelector('select');
    select.value = String(index);
    select.addEventListener('change', () => {
      variantIndex = Number(select.value);
      section.replaceWith(renderQuestion({ no: 14 }));
      updateProgress();
      document.querySelector('#table-variant').focus();
    });
    section.append(selector);
  }
  section.append(element('div', 'prompt', question.prompt));
  if (isTable) section.append(element('p', 'count', '分母は正の整数。同じ値の分数も正解です。回数を確認できるよう、約分前の値での解答がおすすめです。'));

  const reveal = element('div', 'reveal');
  const explanation = element('section', 'explanation', `<h3>解説</h3>${isTable ? question.explanation : `<p>${question.explanation}</p>`}`);
  const application = element('section', 'application', `<h3>応用問題</h3><p>${question.application.prompt}</p>`);
  const appExplanation = element('p', 'app-explanation', question.application.explanation);
  const update = () => {
    const entries = question.parts.map((part) => solutions.get(`${prefix}:${part.key}`));
    const done = entries.every(Boolean);
    const correct = done && entries.every((entry) => entry.ok);
    const appAnswer = solutions.get(`${prefix}:app`);
    section.dataset.correct = String(correct && Boolean(appAnswer?.ok));
    section.dataset.mainDone = String(entries.filter(Boolean).length);
    section.dataset.mainCorrect = String(entries.filter((entry) => entry?.ok).length);
    section.dataset.appDone = String(Number(Boolean(appAnswer)));
    section.dataset.appCorrect = String(Number(Boolean(appAnswer?.ok)));
    status.className = `status ${done ? (correct ? 'ok' : 'bad') : 'count'}`;
    status.textContent = done ? (correct ? '本問 ○' : '本問 ×') : `未解答 ${entries.filter((entry) => !entry).length}`;
    reveal.hidden = !done;
    appExplanation.hidden = !appAnswer;
    question.parts.forEach((part, i) => {
      const entry = entries[i];
      if (!entry) return;
      const slots = part.slots ?? [part.key];
      const answers = part.slots ? entry.value : [circles[entry.value]];
      slots.forEach((name, j) => {
        const box = section.querySelector(`[data-slot="${name}"]`);
        box.textContent = answers[j];
        box.classList.add(entry.ok ? 'ok' : 'bad');
      });
    });
  };
  const onDone = () => { update(); updateProgress(); };
  question.parts.forEach((part) => section.append(isTable ? renderFraction(part, prefix, onDone) : renderChoice(part, prefix, onDone)));
  application.append(renderChoice({ key: 'app', ...question.application }, prefix, onDone), appExplanation);
  reveal.append(explanation, application);
  section.append(reveal);
  update();
  return section;
}

function updateProgress() {
  const sections = [...quiz.querySelectorAll('.question')];
  const sum = (key) => sections.reduce((total, section) => total + Number(section.dataset[key]), 0);
  const mainTotal = questions.reduce((total, q) => total + (q.parts?.length ?? tableVariants[variantIndex].blanks.length), 0);
  score.innerHTML = `<span>本問 <b>${sum('mainCorrect')} / ${mainTotal}</b> 正解 <small>（解答済 ${sum('mainDone')}）</small></span>
    <span>応用 <b>${sum('appCorrect')} / ${questions.length}</b> 正解 <small>（解答済 ${sum('appDone')}）</small></span>`;
  sections.forEach((section) => { section.hidden = filter.checked && section.dataset.correct === 'true'; });
  document.querySelector('#filter-empty').hidden = sections.some((section) => !section.hidden);
}

function renderQuiz() {
  quiz.replaceChildren(...questions.map((question) => renderQuestion(question)));
  updateProgress();
}

filter.addEventListener('change', updateProgress);
document.querySelector('#reset').addEventListener('click', () => {
  if (!solutions.size || window.confirm('すべての解答をリセットしますか？')) {
    solutions.clear();
    filter.checked = false;
    renderQuiz();
  }
});
document.querySelector('a[href="#q14"]').addEventListener('click', () => {
  if (document.querySelector('#q14').hidden) {
    filter.checked = false;
    updateProgress();
  }
});
renderQuiz();
