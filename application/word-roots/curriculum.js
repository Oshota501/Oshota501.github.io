window.CURRICULUM = [
  {
    id: "prefixes",
    title: "接頭辞",
    english: "Prefixes",
    description: "単語のはじめにつくパーツから、意味の方向を読み取ります。",
    takeaway: "接頭辞とその後ろの部分を分けて、単語全体の意味を予想してみましょう。",
    items: [
      {
        term: "pre-",
        meaning: "前に・あらかじめ",
        note: "時間や順序が前であることを表します。熱する前、見る前、注文する前など、何に先立つかを考えましょう。",
        examples: [
          { word: "preheat", meaning: "予熱する", detail: "pre- ＋ heat（熱する）。料理を始める前にオーブンを温めること。" },
          { word: "preview", meaning: "下見・予告", detail: "pre- ＋ view（見る）。本番に先立って内容を見ること。" },
          { word: "preorder", meaning: "予約注文する", detail: "pre- ＋ order（注文する）。発売前に注文しておくこと。" },
        ],
      },
      {
        term: "re-",
        meaning: "再び・元に",
        note: "同じことをもう一度する意味や、何かをもとの場所に戻す意味があります。",
        examples: [
          { word: "rewrite", meaning: "書き直す", detail: "re- ＋ write（書く）。文章に手を入れて、もう一度書くこと。" },
          { word: "rebuild", meaning: "建て直す", detail: "re- ＋ build（建てる）。壊れたものをもう一度建てること。" },
          { word: "reconnect", meaning: "再接続する", detail: "re- ＋ connect（つなぐ）。切れていた接続を元に戻すこと。" },
        ],
      },
      {
        term: "con-",
        meaning: "共に・一緒に",
        note: "ラテン語の「共に」に由来します。後ろの音に合わせて com-、col-、cor- などの形も現れます。",
        examples: [
          { word: "connect", meaning: "つなぐ", detail: "ラテン語の con- と nectere（結ぶ）に由来し、二つ以上のものを結びつけること。" },
          { word: "combine", meaning: "組み合わせる", detail: "com- は con- の仲間。別々のものを一緒にすること。" },
          { word: "collaborate", meaning: "協力する", detail: "col- は con- の仲間。labor（労働）とつながりがあり、共に取り組むこと。" },
        ],
      },
      {
        term: "trans-",
        meaning: "越えて・別の場所や状態へ",
        note: "境目を越えるイメージです。場所に加えて、形や言語が変わる場面にも使われます。",
        examples: [
          { word: "transport", meaning: "運ぶ・輸送する", detail: "trans- ＋ port（運ぶ）。人や物をある場所から別の場所へ運ぶこと。" },
          { word: "transform", meaning: "変形させる", detail: "trans- ＋ form（形）。ある形から別の形へ変えること。" },
          { word: "translate", meaning: "翻訳する", detail: "ラテン語の「向こうへ運ぶ」という表現に由来し、内容を別の言語に移すこと。" },
        ],
      },
      {
        term: "sub-",
        meaning: "下に・一部として",
        note: "物理的な下に加え、大きな区分の中にある小さな区分も表せます。",
        examples: [
          { word: "submarine", meaning: "潜水艦", detail: "sub- ＋ marine（海の）。海面の下を進む船。" },
          { word: "subway", meaning: "地下鉄", detail: "sub- ＋ way（道）。アメリカ英語では地下鉄を指します。" },
          { word: "subgroup", meaning: "下位グループ", detail: "sub- ＋ group（集団）。大きな集団の中にある小さな集団。" },
        ],
      },
    ],
    quiz: [
      {
        question: "preheat an oven の pre- が表す意味はどれですか？",
        options: ["一緒に", "あらかじめ", "下に", "別の場所へ"],
        answer: 1,
        explanation: "pre- は「前に・あらかじめ」。preheat an oven は、料理を始める前にオーブンを温めることです。",
      },
      {
        question: "「もう一度書く」という意味の単語はどれですか？",
        options: ["preview", "connect", "transport", "rewrite"],
        answer: 3,
        explanation: "re- は「再び」。write（書く）と組み合わさった rewrite は「書き直す」です。",
      },
      {
        question: "人や物を場所の境目を越えて移す transport。trans- の意味はどれですか？",
        options: ["越えて", "下に", "前に", "元に"],
        answer: 0,
        explanation: "trans- は「越えて」。port は「運ぶ」を表し、transport は「輸送する」です。",
      },
      {
        question: "combine の com- と同じ由来をもつ接頭辞はどれですか？",
        options: ["sub-", "pre-", "con-", "re-"],
        answer: 2,
        explanation: "com- は con- の形の一つで、「共に」の意味を持ちます。combine は「組み合わせる」です。",
      },
    ],
  },
  {
    id: "suffixes",
    title: "接尾辞",
    english: "Suffixes",
    description: "単語の終わりに注目し、名詞・動詞・形容詞の手がかりを見つけます。",
    takeaway: "語尾から品詞を予想し、文の中の働きと照らし合わせてみましょう。",
    items: [
      {
        term: "-able",
        meaning: "〜できる・〜するのに適した",
        note: "動詞などをもとに形容詞を作ります。readable のように「読みやすい」と自然に訳せる語もあります。",
        examples: [
          { word: "readable", meaning: "読みやすい", detail: "read（読む）＋ -able。文字や文章を無理なく読めること。" },
          { word: "reusable", meaning: "再利用できる", detail: "reuse（再利用する）＋ -able。ボトルなどを繰り返し使えること。" },
          { word: "washable", meaning: "洗える", detail: "wash（洗う）＋ -able。洗濯できる服などに使います。" },
        ],
      },
      {
        term: "-ate",
        meaning: "動詞では「〜にする」など",
        note: "activate では「活動できる状態にする」という働きがあります。accurate（正確な）のように -ate で終わる形容詞もあります。",
        examples: [
          { word: "activate", meaning: "作動させる", detail: "active（活動している）と同じ語族で、機能やアカウントを利用できる状態にすること。" },
          { word: "motivate", meaning: "やる気を起こさせる", detail: "motive（動機）と同じ語族で、誰かが行動を起こすよう促すこと。" },
          { word: "separate", meaning: "分ける・別々の", detail: "動詞と形容詞の両方で使え、標準的な発音では語尾の音も変わります。" },
        ],
      },
      {
        term: "-tion",
        meaning: "行為・結果を表す名詞の語尾",
        note: "教育する行為、翻訳した結果など、動作に関連する名詞に多い語尾です。対応する動詞と並べると形の変化に気づけます。",
        examples: [
          { word: "education", meaning: "教育", detail: "educate（教育する）と対応します。education は人を教育することや、その仕組みを表します。" },
          { word: "translation", meaning: "翻訳・訳文", detail: "translate（翻訳する）と対応します。作業そのものにも、できあがった訳文にも使えます。" },
          { word: "invention", meaning: "発明・発明品", detail: "invent（発明する）と対応します。新しく考え出された物も表せます。" },
        ],
      },
      {
        term: "-ity",
        meaning: "性質・状態を表す名詞の語尾",
        note: "形容詞などと結びついた名詞に見られます。綴りや発音が変わることがあるので、語の組で覚えましょう。",
        examples: [
          { word: "equality", meaning: "平等", detail: "equal（等しい）に対応する名詞。待遇や権利が等しい状態を表せます。" },
          { word: "activity", meaning: "活動", detail: "active（活動している）に対応する名詞。具体的な活動のことにも使います。" },
          { word: "possibility", meaning: "可能性", detail: "possible（可能な）に対応する名詞。語の終わりが -ble から -bility に変わっています。" },
        ],
      },
      {
        term: "-ive",
        meaning: "〜する性質がある",
        note: "動作に関わる性質や働きを表す形容詞によく見られます。名詞を説明する使い方で覚えましょう。",
        examples: [
          { word: "attractive", meaning: "魅力的な", detail: "attract（引きつける）と対応します。人の関心を引くものを説明できます。" },
          { word: "productive", meaning: "生産的な", detail: "produce（生産する）と同じ語族です。a productive day は、実りの多い一日です。" },
          { word: "creative", meaning: "創造的な", detail: "create（作り出す）と対応します。creative ideas は創意に富むアイデアです。" },
        ],
      },
    ],
    quiz: [
      {
        question: "washable の -able はどんな意味を加えますか？",
        options: ["行為や結果", "性質を表す名詞", "もう一度", "〜できる"],
        answer: 3,
        explanation: "washable は「洗える」という形容詞です。a washable coat なら「洗えるコート」です。",
      },
      {
        question: "possible に対応する「可能性」という名詞はどれですか？",
        options: ["possibility", "productivity", "possible", "personal"],
        answer: 0,
        explanation: "possible（可能な）に対応する名詞は possibility（可能性）です。",
      },
      {
        question: "creative ideas の creative は、ideas を説明する何の品詞ですか？",
        options: ["動詞", "名詞", "形容詞", "前置詞"],
        answer: 2,
        explanation: "creative は「創造的な」という形容詞です。creative ideas では名詞 ideas を説明します。",
      },
      {
        question: "「翻訳する」に対応し、翻訳の行為や訳文を表す名詞はどれですか？",
        options: ["translate", "translation", "translatable", "transport"],
        answer: 1,
        explanation: "translate に対応する名詞は translation。-tion は行為や結果を表す名詞によく見られます。",
      },
    ],
  },
  {
    id: "roots",
    title: "ラテン語・ギリシャ語の語根",
    english: "Latin & Greek Roots",
    description: "単語の中心にある語根を手がかりに、離れて見える英単語を結びつけます。",
    takeaway: "語根の意味と、接頭辞や接尾辞が加える意味を組み合わせてみましょう。",
    items: [
      {
        term: "port",
        meaning: "運ぶ",
        note: "ラテン語 portāre（運ぶ）に由来する語根です。どこへ運ぶかを接頭辞が示すことがあります。",
        examples: [
          { word: "import", meaning: "輸入する", detail: "im-（中へ）＋ port（運ぶ）。国外から国内へ品物を運び入れること。" },
          { word: "export", meaning: "輸出する", detail: "ex-（外へ）＋ port（運ぶ）。国内から国外へ品物を送り出すこと。" },
          { word: "portable", meaning: "持ち運びできる", detail: "port（運ぶ）と -able（〜できる）が手がかり。携帯用の物に使います。" },
        ],
      },
      {
        term: "dict",
        meaning: "言う",
        note: "ラテン語 dīcere（言う）の関連形に由来します。言葉で知らせる、言い返すなどの意味に広がります。",
        examples: [
          { word: "predict", meaning: "予測する", detail: "pre-（前に）＋ dict（言う）。まだ起きていないことを前もって見通すこと。" },
          { word: "dictate", meaning: "口述する・指図する", detail: "後から書き取ってもらうように話すことや、強い立場から指示すること。" },
          { word: "contradict", meaning: "反論する・矛盾する", detail: "contra-（反対に）＋ dict（言う）。発言や証拠が食い違うときにも使います。" },
        ],
      },
      {
        term: "struct",
        meaning: "組み立てる",
        note: "ラテン語 struere（積み上げる・組み立てる）の関連形に由来します。建物、文章、考えなどの構成を考える手がかりです。",
        examples: [
          { word: "structure", meaning: "構造・構成", detail: "いくつかの部分が組み合わさった形。建物や文章について使えます。" },
          { word: "construct", meaning: "建設する・組み立てる", detail: "con-（共に）＋ struct（組み立てる）。部品や材料を組み合わせて作ること。" },
          { word: "reconstruct", meaning: "再建する・再構成する", detail: "re-（再び）＋ construct（組み立てる）。建物の再建や出来事の再現に使います。" },
        ],
      },
      {
        term: "spect",
        meaning: "見る",
        note: "ラテン語の specere（見る）やその関連形にさかのぼります。見る人、向き、目的に注目して覚えましょう。",
        examples: [
          { word: "inspect", meaning: "検査する", detail: "設備や製品などをよく見て、状態を調べること。" },
          { word: "spectator", meaning: "観客", detail: "試合や催しを見ている人。a football spectator ならサッカーの観客です。" },
          { word: "retrospect", meaning: "回顧", detail: "retro-（後ろへ）＋ spect（見る）。in retrospect は「振り返ってみると」です。" },
        ],
      },
      {
        term: "log",
        meaning: "言葉・理性・学問",
        note: "ギリシャ語 lógos（言葉・説明・理性）に由来する要素です。語尾の -logy は学問分野の名前によく現れます。",
        examples: [
          { word: "dialogue", meaning: "対話", detail: "ギリシャ語で「言葉・話」を表す lógos の仲間。人と人の話し合いを表します。" },
          { word: "logic", meaning: "論理", detail: "筋道を立てて考えること。ギリシャ語で理性に関わる語から来ています。" },
          { word: "biology", meaning: "生物学", detail: "bio-（生命）＋ -logy（学問）。生き物と生命の仕組みを研究する学問。" },
        ],
      },
    ],
    quiz: [
      {
        question: "import と export に共通する port が表す意味はどれですか？",
        options: ["運ぶ", "見る", "言う", "組み立てる"],
        answer: 0,
        explanation: "port は「運ぶ」。import は外から運び入れること、export は外へ運び出すことです。",
      },
      {
        question: "predict を pre- と dict に分けると、どんな意味になりますか？",
        options: ["共に運ぶ", "後ろを見る", "前もって言う", "再び組み立てる"],
        answer: 2,
        explanation: "pre- は「前に」、dict は「言う」。predict は先のことを見通して「予測する」です。",
      },
      {
        question: "「見る」を表す語根が、観客を表す spectator にあります。どれですか？",
        options: ["port", "spect", "struct", "log"],
        answer: 1,
        explanation: "spect は「見る」。spectator は、競技や催しを見ている人です。",
      },
      {
        question: "biology の -logy は、この単語の中で何を表しますか？",
        options: ["生命", "道具", "運ぶ人", "学問"],
        answer: 3,
        explanation: "bio- が「生命」、-logy が「学問」。biology は生命を研究する「生物学」です。",
      },
    ],
  },
  {
    id: "germanic",
    title: "ゲルマン系の基礎語彙",
    english: "Germanic Core Words",
    description: "毎日使う短い動詞を、意味の広がりとよく使う組み合わせから覚えます。",
    takeaway: "動詞を覚えるときは、過去形と過去分詞、よく一緒に使う語も声に出してみましょう。",
    items: [
      {
        term: "stand",
        meaning: "立つ・立っている",
        note: "古英語の standan にさかのぼります。活用は stand – stood – stood。姿勢のほか、ある場にとどまる意味にも広がります。",
        examples: [
          { word: "stand up", meaning: "立ち上がる", detail: "Please stand up. は「立ってください」。up が起き上がる動きを表します。" },
          { word: "stand in line", meaning: "列に並ぶ", detail: "We stood in line for an hour. は「私たちは1時間列に並びました」。" },
          { word: "stand for", meaning: "〜を表す", detail: "What does UK stand for? は「UK は何の略ですか？」。" },
        ],
      },
      {
        term: "take",
        meaning: "取る・持っていく",
        note: "古ノルド語 taka に由来するゲルマン系の動詞です。活用は take – took – taken。移動や所要時間にも使います。",
        examples: [
          { word: "take a seat", meaning: "席に着く", detail: "Please take a seat. は「どうぞお座りください」。" },
          { word: "take the train", meaning: "電車で行く", detail: "I take the train to school. は「電車で通学します」。" },
          { word: "take time", meaning: "時間がかかる", detail: "It takes ten minutes. は「それには10分かかります」。" },
        ],
      },
      {
        term: "give",
        meaning: "与える・渡す",
        note: "古英語の giefan などにさかのぼります。活用は give – gave – given。give の後に「誰に」「何を」の順で言えます。",
        examples: [
          { word: "give someone a hand", meaning: "誰かを手伝う", detail: "Can you give me a hand? は「手を貸してくれますか？」。" },
          { word: "give advice", meaning: "助言する", detail: "She gave me some advice. は「彼女はいくつか助言をくれました」。" },
          { word: "give back", meaning: "返す", detail: "Please give it back. は「それを返してください」。back が元に戻すことを表します。" },
        ],
      },
      {
        term: "hold",
        meaning: "持つ・保つ",
        note: "古英語の healdan にさかのぼります。活用は hold – held – held。何かをそのまま保つ意味や、催しを開く意味があります。",
        examples: [
          { word: "hold hands", meaning: "手をつなぐ", detail: "They held hands. は「彼らは手をつなぎました」。" },
          { word: "hold a meeting", meaning: "会議を開く", detail: "We held a meeting on Monday. は「月曜日に会議を開きました」。" },
          { word: "hold on", meaning: "ちょっと待つ", detail: "Hold on a second. は「ちょっと待って」。会話でよく使います。" },
        ],
      },
      {
        term: "bear",
        meaning: "担う・耐える",
        note: "古英語の beran にさかのぼる動詞です。活用は通常 bear – bore – borne。誕生を表す be born では born の形を使います。",
        examples: [
          { word: "bear responsibility", meaning: "責任を負う", detail: "持ち運ぶイメージから、責任を引き受ける意味にも広がります。" },
          { word: "bear the pain", meaning: "痛みに耐える", detail: "I can't bear the pain. は「その痛みに耐えられません」。" },
          { word: "be born", meaning: "生まれる", detail: "I was born in Japan. は「私は日本で生まれました」。" },
        ],
      },
    ],
    quiz: [
      {
        question: "「昨日、列に並びました」の空欄に入る語はどれですか？ I ___ in line yesterday.",
        options: ["stand", "take", "stood", "taken"],
        answer: 2,
        explanation: "stand の過去形は stood。stand in line で「列に並ぶ」です。",
      },
      {
        question: "「それには10分かかります」を表す文はどれですか？",
        options: ["It gives ten minutes.", "It holds ten minutes.", "It stands ten minutes.", "It takes ten minutes."],
        answer: 3,
        explanation: "take は時間がかかることも表します。It takes ten minutes. で「それには10分かかります」。",
      },
      {
        question: "「会議を開く」に合う組み合わせはどれですか？",
        options: ["hold a meeting", "stand a meeting", "bear a meeting", "take a meeting"],
        answer: 0,
        explanation: "hold a meeting は「会議を開く」。hold は会議や催しを開催するときにも使います。",
      },
      {
        question: "Can you give me a hand? と言われました。何を頼まれていますか？",
        options: ["会議を開くこと", "手伝うこと", "席に座ること", "電車に乗ること"],
        answer: 1,
        explanation: "give someone a hand は「手を貸す」。この文は「手伝ってくれますか？」です。",
      },
    ],
  },
  {
    id: "sound",
    title: "音韻変化の法則",
    english: "Sound Changes",
    description: "同じ祖先を持つ語の音の違いから、英語が受け継いだ変化をたどります。",
    takeaway: "一つの単語を見比べたら、ほかの単語にも同じ音の対応があるか探しましょう。",
    items: [
      {
        term: "グリムの法則",
        meaning: "ゲルマン語派の規則的な子音変化",
        note: "英語の祖先であるゲルマン祖語では、印欧祖語の *p、*t、*k などが一定の条件で変化しました。ラテン語と英語の同系語を比べると、その跡を確認できます。",
        examples: [
          { word: "father", meaning: "父", detail: "ラテン語の pater と同系です。語頭の p と f の対応が見えます。" },
          { word: "three", meaning: "三", detail: "ラテン語の trēs と同系です。語頭の t と th（/θ/）の対応が見えます。" },
          { word: "ten", meaning: "十", detail: "ラテン語の decem と同系です。語頭の d と t の対応が見えます。" },
        ],
      },
      {
        term: "母音交替",
        meaning: "同じ語の仲間で母音が交替する",
        note: "英語の一部の不規則動詞では、活用に母音の違いが残っています。この歴史的な交替はアプラウトと呼ばれます。",
        examples: [
          { word: "sing – sang – sung", meaning: "歌う・歌った・歌ったことがある等", detail: "原形・過去形・過去分詞の母音を比べます。I sang. と I have sung. で形が異なります。" },
          { word: "drink – drank – drunk", meaning: "飲む・飲んだ・飲んだことがある等", detail: "sing と同じように i、a、u の綴りが交替します。" },
          { word: "drive – drove – driven", meaning: "運転する・運転した・運転したことがある等", detail: "過去分詞では母音の音も変わり、語末に -n が残ります。" },
        ],
      },
      {
        term: "子音の同化",
        meaning: "隣の音に近い音へ変わる",
        note: "発音の位置や方法が隣の音に似てくることです。英語に入ったラテン語由来の語には、同化が綴りにも残っているものがあります。",
        examples: [
          { word: "impossible", meaning: "不可能な", detail: "否定の in- の n が、後ろの p と同じく唇を閉じて出す m になっています。" },
          { word: "illegal", meaning: "違法な", detail: "否定の in- が、後ろの l の前で il- になっています。" },
          { word: "irregular", meaning: "不規則な", detail: "否定の in- が、後ろの r の前で ir- になっています。" },
        ],
      },
      {
        term: "大母音推移",
        meaning: "英語の長母音が歴史の中で大きく変化",
        note: "中英語から近代英語へ移る時期に、多くの長母音が段階的に変化しました。英語の綴りと発音のずれを理解する手がかりです。",
        examples: [
          { word: "time", meaning: "時間", detail: "昔の長いイに近い音 /iː/ が、現代ではアイに近い音 /aɪ/ になりました。" },
          { word: "house", meaning: "家", detail: "名詞 house の昔の長いウに近い音 /uː/ が、現代ではアウに近い音 /aʊ/ になりました。" },
          { word: "meet", meaning: "会う", detail: "かつての長いエに近い音 /eː/ が、現代では長いイに近い音 /iː/ になりました。" },
        ],
      },
      {
        term: "i-変音",
        meaning: "後ろの i に引かれて母音が変化する",
        note: "古いゲルマン系の語では、後ろの音節に i や y に近い音があると、先にある母音が変わることがありました。後ろの音が消えた後も、変わった母音が複数形などに残っています。",
        examples: [
          { word: "foot – feet", meaning: "足の単数と複数", detail: "一つの足は foot、複数の足は feet。複数形に母音の変化が見えます。" },
          { word: "tooth – teeth", meaning: "歯の単数と複数", detail: "一つの歯は tooth、複数の歯は teeth。foot – feet と同じ種類の変化です。" },
          { word: "goose – geese", meaning: "ガチョウの単数と複数", detail: "一羽なら goose、複数なら geese。今の複数形の綴りにも、変化の跡が残っています。" },
        ],
      },
    ],
    quiz: [
      {
        question: "ラテン語の pater と英語の father。語頭の対応はどれですか？",
        options: ["t と th", "d と t", "s と sh", "p と f"],
        answer: 3,
        explanation: "pater の p と father の f が対応します。どちらも共通の祖先を持っています。",
      },
      {
        question: "アプラウトの例として紹介した語の組はどれですか？",
        options: ["sing – sang – sung", "walk – walked – walked", "impossible – possible", "three – trēs"],
        answer: 0,
        explanation: "sing、sang、sung では、活用に応じて母音が交替します。",
      },
      {
        question: "impossible の m のように、子音が隣の音に近づく現象は何ですか？",
        options: ["大母音推移", "母音交替", "子音の同化", "複合語"],
        answer: 2,
        explanation: "in- の n が後ろの p に近い m に変わっています。このように近くの音に似ることを同化と呼びます。",
      },
      {
        question: "foot – feet の複数形の母音に跡を残した変化はどれですか？",
        options: ["子音の同化", "i-変音", "グリムの法則", "ラテン語からの借用"],
        answer: 1,
        explanation: "古い複数形では後ろに i に近い音があり、それが前の母音を変えました。その跡が feet に残っています。",
      },
    ],
  },
  {
    id: "pie",
    title: "インド・ヨーロッパ祖語",
    english: "Proto-Indo-European",
    description: "英語・ラテン語・ギリシャ語などを横断して、共通の祖先にさかのぼります。",
    takeaway: "星印（*）は、同系語の音の対応をもとに専門家が再建した形を表します。",
    items: [
      {
        term: "*bʰer-",
        meaning: "運ぶ・担う",
        note: "英語の bear に受け継がれた語根です。ラテン語の ferre や古代ギリシャ語の phérein も「運ぶ」を表す同系語です。",
        examples: [
          { word: "bear", meaning: "担う・耐える", detail: "ゲルマン系の動詞。同じ語根の古い「運ぶ」から、負担を担う意味に広がっています。" },
          { word: "transfer", meaning: "移す・移動する", detail: "ラテン語由来。trans-（向こうへ）と ferre（運ぶ）が結びついています。" },
          { word: "metaphor", meaning: "比喩・メタファー", detail: "ギリシャ語由来。意味を別の対象に移すという考えが語の成り立ちにあります。" },
        ],
      },
      {
        term: "*ped- / *pod-",
        meaning: "足",
        note: "同じ語根に再建される母音の違う形です。英語 foot、ラテン語の ped-、ギリシャ語の pod- を比べてみましょう。",
        examples: [
          { word: "foot", meaning: "足", detail: "ゲルマン系を通じて受け継がれた基本語。語頭の f とラテン語やギリシャ語の p が対応します。" },
          { word: "pedal", meaning: "ペダル", detail: "ラテン語系の ped-（足）に由来します。足で踏んで操作する部品です。" },
          { word: "tripod", meaning: "三脚", detail: "ギリシャ語系の tri-（三）と pod-（足）が手がかり。カメラなどを支える三本脚の台です。" },
        ],
      },
      {
        term: "*ḱerd-",
        meaning: "心臓・心",
        note: "英語の heart、ラテン語の cor（語幹 cord-）、ギリシャ語の kardía にさかのぼって見つかる共通の語根です。",
        examples: [
          { word: "heart", meaning: "心臓・心", detail: "ゲルマン系の基本語。体の器官と、人の気持ちの両方を表します。" },
          { word: "cordial", meaning: "心のこもった", detail: "ラテン語系の cord-（心）に由来します。a cordial welcome は「心のこもった歓迎」です。" },
          { word: "cardiac", meaning: "心臓の", detail: "ギリシャ語の kardía（心臓）に由来します。医学用語でよく見かけます。" },
        ],
      },
      {
        term: "*déḱm̥",
        meaning: "十",
        note: "英語 ten、ラテン語 decem、ギリシャ語 déka の祖先にあたる数詞です。英語の中にも、歴史をたどる道筋が異なる仲間が見つかります。",
        examples: [
          { word: "ten", meaning: "十", detail: "ゲルマン系の基本語。ラテン語の decem と語頭の t・d が対応します。" },
          { word: "decimal", meaning: "十進法の・小数", detail: "ラテン語で「第十の」を表す decimus に由来します。" },
          { word: "decathlon", meaning: "十種競技", detail: "ギリシャ語の déka（十）と競技を表す語をもとに作られた言葉です。" },
        ],
      },
      {
        term: "*weid-",
        meaning: "見る・知る",
        note: "目で見ることと、見て知ることの両方につながる語根です。ゲルマン系・ラテン語・サンスクリットの語を比べることができます。",
        examples: [
          { word: "wit", meaning: "機知・知恵", detail: "ゲルマン系の語。a person of wit は「機知に富む人」です。" },
          { word: "video", meaning: "映像・動画", detail: "ラテン語 videō（私は見る）をもとにした語です。" },
          { word: "Veda", meaning: "ヴェーダ", detail: "サンスクリットで「知識」を表す語に由来する、古代インドの聖典の呼び名です。" },
        ],
      },
    ],
    quiz: [
      {
        question: "祖語の形 *bʰer- の星印には、どんな意味がありますか？",
        options: ["広く使われる現代語", "同系語の比較から再建した形", "英語の借用語", "古文書に書かれた形"],
        answer: 1,
        explanation: "星印は、その語形を言語学者が同系語の比較から再建したことを表します。",
      },
      {
        question: "foot、pedal、tripod を結ぶ共通の意味はどれですか？",
        options: ["十", "見る", "運ぶ", "足"],
        answer: 3,
        explanation: "足を表す *ped- / *pod- の仲間です。ゲルマン系・ラテン語系・ギリシャ語系の形が比べられます。",
      },
      {
        question: "ラテン語を経て英語に入った transfer と同じ祖語の語根を持つ、ゲルマン系の英単語はどれですか？",
        options: ["bear", "foot", "ten", "heart"],
        answer: 0,
        explanation: "transfer の fer- と bear は、どちらも *bʰer-（運ぶ・担う）までたどれます。",
      },
      {
        question: "サンスクリット由来の Veda とラテン語由来の video に共通する語根の意味はどれですか？",
        options: ["足", "十", "見る・知る", "心臓"],
        answer: 2,
        explanation: "Veda と video は *weid-（見る・知る）の仲間です。「見る」から「知る」へ意味のつながりが見えます。",
      },
    ],
  },
];
