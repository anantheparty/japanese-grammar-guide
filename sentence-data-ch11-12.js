(() => {
  'use strict';

  const entries = [
    {
      match: '太郎が窓を壊した。',
      spoken: 'たろうがまどをこわした',
      translation: '太郎把窗户弄坏了。',
      predicate: '壊した（壊す）',
      form: '过去・肯定・他动词',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '人名；壊す这一动作的实施者。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记动作的主体太郎。' },
        { text: '窓', spoken: 'まど', kind: '名词', role: '窗户；受到壊す影响的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记他动词壊す的宾语。' },
        { text: '壊した', spoken: 'こわした', kind: '动词', role: '壊す的た形，表示“弄坏”已经发生。' }
      ],
      note: '这里同时说出作用者和受影响的对象，是典型的他动词句。'
    },
    {
      match: '窓が壊れた。',
      spoken: 'まどがこわれた',
      translation: '窗户坏了。',
      predicate: '壊れた（壊れる）',
      form: '过去・肯定・自动词',
      tokens: [
        { text: '窓', spoken: 'まど', kind: '名词', role: '发生损坏变化的事物。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记壊れる的主体，也就是发生变化的对象。' },
        { text: '壊れた', spoken: 'こわれた', kind: '动词', role: '自动词壊れる的た形，表示损坏已经发生。' }
      ],
      note: '句子只把“窗户发生变化”说出来，没有说明是谁造成的。'
    },
    {
      match: 'ドアが開いた。',
      spoken: 'どあがあいた',
      translation: '门开了。',
      predicate: '開いた（開く）',
      form: '过去・肯定・自动词',
      tokens: [
        { text: 'ドア', spoken: 'どあ', kind: '名词', role: '发生打开变化的事物。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记自动词開く的主体。' },
        { text: '開いた', spoken: 'あいた', kind: '动词', role: '自动词開く的た形；表示门从关闭变为打开。' }
      ],
      note: '開く在这里读あく，是自动词；与他动词開ける相对。'
    },
    {
      match: '電気が消えた。',
      spoken: 'でんきがきえた',
      translation: '灯灭了。',
      predicate: '消えた（消える）',
      form: '过去・肯定・自动词',
      tokens: [
        { text: '電気', spoken: 'でんき', kind: '名词', role: '这里指电灯或灯光，是发生消失变化的事物。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记消える的主体。' },
        { text: '消えた', spoken: 'きえた', kind: '动词', role: '自动词消える的た形，表示灯光已经熄灭。' }
      ]
    },
    {
      match: '予定が変わった。',
      spoken: 'よていがかわった',
      translation: '计划变了。',
      predicate: '変わった（変わる）',
      form: '过去・肯定・自动词',
      tokens: [
        { text: '予定', spoken: 'よてい', kind: '名词', role: '计划；发生变化的对象。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记自动词変わる的主体。' },
        { text: '変わった', spoken: 'かわった', kind: '动词', role: '自动词変わる的た形，表示计划已经发生改变。' }
      ]
    },
    {
      match: '太郎がドアを開けた。',
      spoken: 'たろうがどあをあけた',
      translation: '太郎把门打开了。',
      predicate: '開けた（開ける）',
      form: '过去・肯定・他动词',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '执行开门动作的人。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记动作的主体太郎。' },
        { text: 'ドア', spoken: 'どあ', kind: '名词', role: '被打开的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记他动词開ける的宾语。' },
        { text: '開けた', spoken: 'あけた', kind: '动词', role: '他动词開ける的た形，表示开门动作已经完成。' }
      ],
      note: '開ける是他动词，与“门自己开了”的開く（あく）形成自他对。'
    },
    {
      match: '係員が予定を変えた。',
      spoken: 'かかりいんがよていをかえた',
      translation: '工作人员更改了计划。',
      predicate: '変えた（変える）',
      form: '过去・肯定・他动词',
      tokens: [
        { text: '係員', spoken: 'かかりいん', kind: '名词', role: '工作人员；实施更改的人。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记动作的主体。' },
        { text: '予定', spoken: 'よてい', kind: '名词', role: '被更改的计划。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记他动词変える的宾语。' },
        { text: '変えた', spoken: 'かえた', kind: '动词', role: '他动词変える的た形，表示更改已经完成。' }
      ],
      note: '予定が変わった只说“计划变了”；这句还明确说出是谁改了计划。'
    },
    {
      match: '子どもが起きた。',
      spoken: 'こどもがおきた',
      translation: '孩子起床了。',
      predicate: '起きた（起きる）',
      form: '过去・肯定・自动词',
      tokens: [
        { text: '子ども', spoken: 'こども', kind: '名词', role: '起床的人。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记自动词起きる的主体。' },
        { text: '起きた', spoken: 'おきた', kind: '动词', role: '一段动词起きる的た形，表示孩子已经醒来或起床。' }
      ]
    },
    {
      match: '母が子どもを起こした。',
      spoken: 'ははがこどもをおこした',
      translation: '母亲叫醒了孩子。',
      predicate: '起こした（起こす）',
      form: '过去・肯定・他动词',
      tokens: [
        { text: '母', spoken: 'はは', kind: '名词', role: '实施叫醒动作的人。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记他动词起こす的主体。' },
        { text: '子ども', spoken: 'こども', kind: '名词', role: '被叫醒的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记他动词起こす的宾语。' },
        { text: '起こした', spoken: 'おこした', kind: '动词', role: '独立他动词起こす的た形；不是起きる的使役变形。' }
      ]
    },
    {
      match: '母が子どもを起きさせた。',
      spoken: 'ははがこどもをおきさせた',
      translation: '母亲让孩子起床了。',
      predicate: '起きさせた（起きる）',
      form: '过去・肯定・使役',
      tokens: [
        { text: '母', spoken: 'はは', kind: '名词', role: '使役者，也就是促使孩子行动的人。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记整个使役事件的主体。' },
        { text: '子ども', spoken: 'こども', kind: '名词', role: '被使役者，也是真正执行起床动作的人。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记自动词使役句中的被使役者；这里不需要改成に。' },
        { text: '起きさせた', spoken: 'おきさせた', kind: '使役动词', role: '起きる去る后接させる，再变成过去形させた。' }
      ],
      note: '自动词的使役常用“人を＋使役形”。有意志动词在某些许可语境中也可能用に。'
    },
    {
      match: '子どもが起きる → 母が子どもを起きさせる',
      spoken: 'こどもがおきる。ははがこどもをおきさせる',
      translation: '孩子起床 → 母亲让孩子起床。',
      predicate: '起きさせる（起きる）',
      form: '非过去・肯定；自动词的使役',
      tokens: [
        { text: '子ども', spoken: 'こども', kind: '名词', role: '左句中是起床的主体；右句中变成被使役者。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '左句标记起きる的主体。' },
        { text: '起きる', spoken: 'おきる', kind: '动词', role: '一段自动词的词典形，非过去肯定。' },
        { text: '母', spoken: 'はは', kind: '名词', role: '右句新增的使役者。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '右句标记整个使役事件的主体。' },
        { text: '子ども', spoken: 'こども', kind: '名词', role: '右句中真正起床的被使役者。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '在这个自动词使役句中标记被使役者。' },
        { text: '起きさせる', spoken: 'おきさせる', kind: '使役动词', role: '起きる→起き＋させる，非过去肯定。' }
      ]
    },
    {
      match: '子どもが本を読む → 母が子どもに本を読ませる',
      spoken: 'こどもがほんをよむ。ははがこどもにほんをよませる',
      translation: '孩子读书 → 母亲让孩子读书。',
      predicate: '読ませる（読む）',
      form: '非过去・肯定；他动词的使役',
      tokens: [
        { text: '子ども', spoken: 'こども', kind: '名词', role: '左句中是读书的人；右句中是被使役者。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '左句标记読む的主体。' },
        { text: '本', spoken: 'ほん', kind: '名词', role: '読む所涉及的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '左句和右句都为本标记宾语关系。' },
        { text: '読む', spoken: 'よむ', kind: '动词', role: '五段他动词的词典形，非过去肯定。' },
        { text: '母', spoken: 'はは', kind: '名词', role: '右句新增的使役者。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '右句标记整个使役事件的主体。' },
        { text: '子ども', spoken: 'こども', kind: '名词', role: '右句中真正执行读书动作的被使役者。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记被使役者；因为本已经用を标记，子ども通常用に。' },
        { text: '本', spoken: 'ほん', kind: '名词', role: '右句中仍然是読む的宾语。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '右句标记読む的宾语本。' },
        { text: '読ませる', spoken: 'よませる', kind: '使役动词', role: '読む的使役形；词尾む变为ませる，非过去肯定。' }
      ]
    },
    {
      match: '太郎がドアを開けている。',
      spoken: 'たろうがどあをあけている',
      translation: '太郎正在开门／让门保持开着。',
      predicate: '開けている（開ける）',
      form: '非过去・肯定・ている',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '开门或保持门开启的人。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记动作的主体。' },
        { text: 'ドア', spoken: 'どあ', kind: '名词', role: '被打开或保持开启的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记他动词開ける的宾语。' },
        { text: '開けている', spoken: 'あけている', kind: '动词述语', role: '開ける的て形＋いる；依语境表示动作进行或有意维持的状态。' }
      ],
      note: 'ている不一律等于中文“正在”；这里必须结合现场和上下文判断。'
    },
    {
      match: 'ドアが開いている。',
      spoken: 'どあがあいている',
      translation: '门开着。',
      predicate: '開いている（開く）',
      form: '非过去・肯定・结果状态',
      tokens: [
        { text: 'ドア', spoken: 'どあ', kind: '名词', role: '处于打开状态的事物。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记自动词開く的主体。' },
        { text: '開いている', spoken: 'あいている', kind: '动词述语', role: '自动词開く的て形＋いる；这里表示打开之后的结果仍然存在。' }
      ],
      note: '这句通常不是说门“正在自己打开”，而是描述门现在开着。'
    },
    {
      match: '英語が話せる。',
      spoken: 'えいごがはなせる',
      translation: '会说英语。',
      predicate: '話せる（話す）',
      form: '非过去・肯定・可能形',
      tokens: [
        { text: '英語', spoken: 'えいご', kind: '名词', role: '能力所涵盖的语言。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '在可能构式中标记能够处理的对象，突出能力范围。' },
        { text: '話せる', spoken: 'はなせる', kind: '可能动词', role: '五段动词話す的可能形：す段变为せる，表示“能够说”。' }
      ],
      note: '说话者通常由语境省略，例如可理解为“我会说英语”。'
    },
    {
      match: '英語を話せる。',
      spoken: 'えいごをはなせる',
      translation: '会说英语。',
      predicate: '話せる（話す）',
      form: '非过去・肯定・可能形',
      tokens: [
        { text: '英語', spoken: 'えいご', kind: '名词', role: '話す所涉及的语言对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '保留基础他动词話す的宾语标记；现代日语中这种说法也很常见。' },
        { text: '話せる', spoken: 'はなせる', kind: '可能动词', role: '話す的可能形，表示具备说英语的能力。' }
      ],
      note: '这里的が和を都可能成立，不要背成“可能形前只能用が”。'
    },
    {
      match: 'A：田中さんは？',
      spoken: 'たなかさんは',
      translation: '田中先生呢？',
      predicate: '省略（依语境补足）',
      form: '话题提示；述语和时态均未明说',
      tokens: [
        { text: '田中さん', spoken: 'たなかさん', kind: '名词', role: '田中加敬称さん；被提出询问的人。' },
        { text: 'は', spoken: 'わ', kind: '主题助词', role: '把田中设为当前话题；后面的具体问题由语境补足。' }
      ],
      note: '这不是固定省略某一个动词；根据现场，它可能是在问“田中在哪里、怎么样、回去了吗”等。'
    },
    {
      match: 'B：もう帰りました。',
      spoken: 'もうかえりました',
      translation: '已经回去了。',
      predicate: '帰りました（帰る）',
      form: '过去・肯定・礼貌体；主格成分省略',
      tokens: [
        { text: 'もう', spoken: 'もう', kind: '副词', role: '表示事情已经发生，相当于“已经”。' },
        { text: '帰りました', spoken: 'かえりました', kind: '动词', role: '帰る的礼貌过去形：帰る→帰ります→帰りました。' }
      ],
      note: '谁回去了没有在这句中发音；承接上一句的话题，通常理解为田中。'
    },
    {
      match: '田中さんはもう帰りました。',
      spoken: 'たなかさんはもうかえりました',
      translation: '田中先生已经回去了。',
      predicate: '帰りました（帰る）',
      form: '过去・肯定・礼貌体',
      tokens: [
        { text: '田中さん', spoken: 'たなかさん', kind: '名词', role: '回去的人；さん是礼貌称呼。' },
        { text: 'は', spoken: 'わ', kind: '主题助词', role: '把田中设为句子的话题。' },
        { text: 'もう', spoken: 'もう', kind: '副词', role: '表示回去这件事已经发生。' },
        { text: '帰りました', spoken: 'かえりました', kind: '动词', role: '帰る的礼貌过去肯定，表示“回去了”。' }
      ],
      note: '上一组对话的回答省略了田中さんは；本句把这一成分明确说出来。'
    },
    {
      match: 'その本、もう読んだ。',
      spoken: 'そのほん、もうよんだ',
      translation: '那本书，已经读过了。',
      predicate: '読んだ（読む）',
      form: '过去・肯定・普通体；读者省略',
      tokens: [
        { text: 'その', spoken: 'その', kind: '连体词', role: '指示靠近听话者或前文已经提到的事物。' },
        { text: '本', spoken: 'ほん', kind: '名词', role: '読む的对象；这里作为话题式成分提出，没有写を。' },
        { text: 'もう', spoken: 'もう', kind: '副词', role: '表示读书动作已经完成。' },
        { text: '読んだ', spoken: 'よんだ', kind: '动词', role: '読む的た形，过去肯定。' }
      ],
      note: '是谁读、是在陈述还是提问，要由会话语境和语调判断。'
    },
    {
      match: 'この薬を飲むと眠くなる。',
      spoken: 'このくすりをのむとねむくなる',
      translation: '一吃这种药就会困。',
      predicate: '眠くなる（眠い）',
      form: '非过去・肯定・と条件；泛指规律',
      tokens: [
        { text: 'この', spoken: 'この', kind: '连体词', role: '指示靠近说话者的药。' },
        { text: '薬', spoken: 'くすり', kind: '名词', role: '飲む所涉及的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记他动词飲む的宾语。' },
        { text: '飲む', spoken: 'のむ', kind: '动词', role: '五段动词的非过去形；这里不是只指某一次将来动作。' },
        { text: 'と', spoken: 'と', kind: '接续助词', role: '连接条件与通常结果，表示“一……就……”。' },
        { text: '眠く', spoken: 'ねむく', kind: 'イ形容词连用形', role: '眠い变为眠く，连接变化动词なる。' },
        { text: 'なる', spoken: 'なる', kind: '动词', role: '非过去肯定，表示状态变成“困”。' }
      ],
      note: '服药者和变困的人没有明确说出，通常泛指任何服用这种药的人。'
    },
    {
      match: '開店した。',
      spoken: 'かいてんした',
      translation: '开业了／店开门营业了。',
      predicate: '開店した（開店する）',
      form: '过去・肯定・サ变动词；参与者省略',
      tokens: [
        { text: '開店', spoken: 'かいてん', kind: '动作名词', role: '表示店铺开始营业这一事件。' },
        { text: 'した', spoken: 'した', kind: '动词', role: 'する的た形，与開店组成サ变动词的过去肯定。' }
      ],
      note: '句子只报告开业事件，没有说明是谁经营、谁执行了开店准备；这些信息可能不重要。'
    },
    {
      match: '先生が資料を送ってくださった。すぐ確認した。',
      spoken: 'せんせいがしりょうをおくってくださった。すぐかくにんした',
      translation: '老师给我方发来了资料。我马上确认了。',
      predicate: '送ってくださった／確認した',
      form: '两个小句均为过去・肯定；第二句主语和宾语省略',
      tokens: [
        { text: '先生', spoken: 'せんせい', kind: '名词', role: '发送资料的人。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记送る的主体。' },
        { text: '資料', spoken: 'しりょう', kind: '名词', role: '被发送、随后被确认的资料。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记送る的宾语。' },
        { text: '送って', spoken: 'おくって', kind: '动词て形', role: '送る的て形，连接授受补助动词くださる。' },
        { text: 'くださった', spoken: 'くださった', kind: '授受补助动词', role: 'くださる的过去形，表示地位较高者为说话者一方做了此事。' },
        { text: 'すぐ', spoken: 'すぐ', kind: '副词', role: '表示确认紧接着发生。' },
        { text: '確認した', spoken: 'かくにんした', kind: '动词', role: '確認する的过去肯定；执行者通常理解为说话者，宾语通常理解为资料。' }
      ],
      note: '第二句没有明说“我”和“资料”，但授受方向、前句内容和事件连贯性共同支持这一理解。'
    }
  ];

  window.__SENTENCE_ANALYSES__ = [...(window.__SENTENCE_ANALYSES__ || []), ...entries];
})();
