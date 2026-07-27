window.__SENTENCE_ANALYSES__ = [
  ...(window.__SENTENCE_ANALYSES__ || []),
  ...[
    {
      match: '太郎は昨日、図書館で花子に本を渡した。',
      spoken: 'たろうはきのう、としょかんではなこにほんをわたした',
      translation: '太郎昨天在图书馆把书交给了花子。',
      predicate: '渡した（渡す）',
      form: '过去・肯定',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '人名；是渡す这一动作的给予者。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '把太郎设为全句谈论的话题。' },
        { text: '昨日', spoken: 'きのう', kind: '时间名词', role: '说明动作发生在昨天；这里不需要助词。' },
        { text: '図書館', spoken: 'としょかん', kind: '名词', role: '表示动作发生的场所。' },
        { text: 'で', spoken: 'で', kind: '格助词', role: '标记渡す这一动作发生的地点。' },
        { text: '花子', spoken: 'はなこ', kind: '名词', role: '人名；是书的接受者。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记渡す的接受者，相当于“交给花子”。' },
        { text: '本', spoken: 'ほん', kind: '名词', role: '被交出去的物品。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记渡す直接作用的对象。' },
        { text: '渡した', spoken: 'わたした', kind: '动词', role: '渡す的た形，表示交付已经发生。' }
      ],
      note: '这是较中性的排列：话题—时间—地点—接受者—物品—述语。'
    },
    {
      match: '本を太郎は花子に渡した。',
      spoken: 'ほんをたろうははなこにわたした',
      translation: '书呢，是太郎交给花子的。',
      predicate: '渡した（渡す）',
      form: '过去・肯定；宾语前置',
      tokens: [
        { text: '本', spoken: 'ほん', kind: '名词', role: '被交出去的物品；被提前到句首以获得更强的话语权重。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '即使移到句首，仍标记本是渡す的直接对象。' },
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '动作的给予者。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '把太郎设为话题，并可能与其他人形成对比。' },
        { text: '花子', spoken: 'はなこ', kind: '名词', role: '书的接受者。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记接受者。' },
        { text: '渡した', spoken: 'わたした', kind: '动词', role: '渡す的过去肯定形。' }
      ],
      note: '移动的是语序，不是格关系；を仍把本连到渡した。'
    },
    {
      match: '花子に本を太郎は渡した。',
      spoken: 'はなこにほんをたろうはわたした',
      translation: '给花子的书，是太郎交的。',
      predicate: '渡した（渡す）',
      form: '过去・肯定；论元重排',
      tokens: [
        { text: '花子', spoken: 'はなこ', kind: '名词', role: '动作的接受者，被放到句首。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记花子是渡す的接受者。' },
        { text: '本', spoken: 'ほん', kind: '名词', role: '被交出去的物品。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记渡す的直接对象。' },
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '动作的给予者。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '把太郎设为话题或对比项。' },
        { text: '渡した', spoken: 'わたした', kind: '动词', role: '表示交付已经发生。' }
      ],
      note: '句子可以理解，但这种排列需要合适的对比和停顿，不能认为与中性语序完全相同。'
    },
    {
      match: '太郎は花子に　本を　渡した。',
      spoken: 'たろうははなこに、ほんを、わたした',
      translation: '太郎交给花子的是书。',
      predicate: '渡した（渡す）',
      form: '过去・肯定；本を受到韵律突出',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '动作的给予者，也是全句话题。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '提示话题。' },
        { text: '花子', spoken: 'はなこ', kind: '名词', role: '书的接受者。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记接受者。' },
        { text: '本', spoken: 'ほん', kind: '名词', role: '动作对象；若在口语中重读，容易成为“交了什么”的焦点。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记本是渡す的对象。' },
        { text: '渡した', spoken: 'わたした', kind: '动词', role: '渡す的过去肯定形。' }
      ],
      note: '空格表示分析上的停顿提示；真正的焦点还要结合重音和上下文判断。'
    },
    {
      match: '[政府が先月公表した調査を詳しく分析した研究者が書いた] 報告書',
      spoken: 'せいふがせんげつこうひょうしたちょうさをくわしくぶんせきしたけんきゅうしゃがかいたほうこくしょ',
      translation: '分析了政府上个月公布的调查的研究者所写的报告书',
      predicate: '書いた（最外层修饰述语）',
      form: '名词短语；三个过去肯定的连体从句',
      tokens: [
        { text: '政府', spoken: 'せいふ', kind: '名词', role: '公表した的主体。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记政府是“公布”的主体。' },
        { text: '先月', spoken: 'せんげつ', kind: '时间名词', role: '说明公布发生在上个月。' },
        { text: '公表した', spoken: 'こうひょうした', kind: '动词', role: '公表する的过去形；整个小句修饰右侧的調査。' },
        { text: '調査', spoken: 'ちょうさ', kind: '名词', role: '是公表した所修饰的名词，也是分析した的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记调查是分析的对象。' },
        { text: '詳しく', spoken: 'くわしく', kind: '副词', role: '詳しい的连用形，在这里修饰分析した，表示“详细地”。' },
        { text: '分析した', spoken: 'ぶんせきした', kind: '动词', role: '分析する的过去形；前面的内容一起修饰研究者。' },
        { text: '研究者', spoken: 'けんきゅうしゃ', kind: '名词', role: '执行分析的人，也是書いた的主体。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记研究者是“写”的主体。' },
        { text: '書いた', spoken: 'かいた', kind: '动词', role: '書く的过去形；最外层从句修饰報告書。' },
        { text: '報告書', spoken: 'ほうこくしょ', kind: '名词', role: '整个长修饰结构最终说明的中心名词。' }
      ],
      note: '从最右边开始拆：書いた→報告書，分析した→研究者，公表した→調査。'
    },
    {
      match: '行ったよ、昨日、あの店に。',
      spoken: 'いったよ、きのう、あのみせに',
      translation: '去过了哦——昨天，去那家店。',
      predicate: '行った（行く）',
      form: '过去・肯定；述语后的补充',
      tokens: [
        { text: '行った', spoken: 'いった', kind: '动词', role: '行く的た形，先说出“去了”这一核心信息。' },
        { text: 'よ', spoken: 'よ', kind: '句末助词', role: '把信息明确告知听者。' },
        { text: '昨日', spoken: 'きのう', kind: '时间名词', role: '在述语后补充动作发生的时间。' },
        { text: 'あの店', spoken: 'あのみせ', kind: '名词短语', role: '指双方可识别的“那家店”。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记行く的目的地；虽然被后置，格关系不变。' }
      ],
      note: '这是会话中的事后补充，不是写作时最中性的语序，朗读时通常有明显停顿。'
    },
    {
      match: '太郎は来なかった。',
      spoken: 'たろうはこなかった',
      translation: '太郎没来。',
      predicate: '来なかった（来る）',
      form: '过去・否定',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '人名；句子谈论的对象。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '提示太郎为话题；重读时也可能表示“至少太郎没来”的对比。' },
        { text: '来なかった', spoken: 'こなかった', kind: '动词', role: '来る的过去否定：来る→来ない→来なかった。' }
      ],
      note: '文字相同，重音可以突出“太郎”“来”或“没来”；书面语要依靠上下文排除歧义。'
    },
    {
      match: '私は学生だ。',
      spoken: 'わたしはがくせいだ',
      translation: '我是学生。',
      predicate: '学生だ',
      form: '非过去・肯定的名词述语',
      tokens: [
        { text: '私', spoken: 'わたし', kind: '代名词', role: '指说话者。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '把“我”设为话题。' },
        { text: '学生', spoken: 'がくせい', kind: '名词', role: '说明“我”所属的身份类别。' },
        { text: 'だ', spoken: 'だ', kind: '系词', role: '构成名词述语的非过去肯定形。' }
      ],
      note: '这里的非过去表示当前状态，不等于所有非过去形都只能表示现在。'
    },
    {
      match: '毎朝新聞を読む。',
      spoken: 'まいあさしんぶんをよむ',
      translation: '每天早晨读报纸。',
      predicate: '読む',
      form: '非过去・肯定；习惯',
      tokens: [
        { text: '毎朝', spoken: 'まいあさ', kind: '时间名词', role: '表示动作反复发生的时间频率。' },
        { text: '新聞', spoken: 'しんぶん', kind: '名词', role: '阅读的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记読む的直接对象。' },
        { text: '読む', spoken: 'よむ', kind: '动词', role: '辞书形；这里的非过去表示习惯，而不是“此刻正在读”。' }
      ],
      note: '主语从上下文省略，可以理解为“我”等已知人物。'
    },
    {
      match: '水は加熱すると沸騰する。',
      spoken: 'みずはかねつするとふっとうする',
      translation: '水一经加热就会沸腾。',
      predicate: '沸騰する',
      form: '非过去・肯定；一般规律',
      tokens: [
        { text: '水', spoken: 'みず', kind: '名词', role: '句子说明其一般性质的对象。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '把水设为话题。' },
        { text: '加熱する', spoken: 'かねつする', kind: '动词', role: '非过去形，表示条件中的“加热”。' },
        { text: 'と', spoken: 'と', kind: '接续助词', role: '表示一旦前项成立，通常就出现后项结果。' },
        { text: '沸騰する', spoken: 'ふっとうする', kind: '动词', role: '非过去形，表示可反复成立的一般规律。' }
      ]
    },
    {
      match: '明日東京へ行く。',
      spoken: 'あしたとうきょうへいく',
      translation: '明天去东京。',
      predicate: '行く',
      form: '非过去・肯定；未来',
      tokens: [
        { text: '明日', spoken: 'あした', kind: '时间名词', role: '把事件定位在发话时间之后。' },
        { text: '東京', spoken: 'とうきょう', kind: '名词', role: '移动的目的地。' },
        { text: 'へ', spoken: 'え', kind: '格助词', role: '标记移动的方向；实际读作え。' },
        { text: '行く', spoken: 'いく', kind: '动词', role: '非过去形；在明日的帮助下表示未来事件。' }
      ],
      note: '因此，日语辞书形不能简单等同于汉语的“现在时”。'
    },
    {
      match: '太郎が走る。',
      spoken: 'たろうがはしる',
      translation: '太郎要跑／太郎会跑。',
      predicate: '走る',
      form: '非过去・肯定；动态事件',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '跑这一动作的主体。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记走る的主格成分。' },
        { text: '走る', spoken: 'はしる', kind: '动词', role: '动态动词的非过去形；脱离语境时通常表示未来、习惯或一般陈述。' }
      ],
      note: '若要明确表示“现在正在跑”，通常说太郎が走っている。'
    },
    {
      match: '太郎が走っている。',
      spoken: 'たろうがはしっている',
      translation: '太郎正在跑。',
      predicate: '走っている（走る）',
      form: '非过去・肯定；进行体',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '跑这一动作的主体。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记动作主体。' },
        { text: '走って', spoken: 'はしって', kind: '动词', role: '走る的て形，用来连接后面的いる。' },
        { text: 'いる', spoken: 'いる', kind: '补助动词', role: '与动态动词て形组合，表示动作正在进行。' }
      ],
      note: '全句时态仍是非过去；“正在进行”主要由ている表达，属于体。'
    },
    {
      match: 'この本は高い。',
      spoken: 'このほんはたかい',
      translation: '这本书很贵。',
      predicate: '高い',
      form: '非过去・肯定的イ形容词述语',
      tokens: [
        { text: 'この', spoken: 'この', kind: '连体词', role: '指示靠近说话者或当前话题的事物，并修饰本。' },
        { text: '本', spoken: 'ほん', kind: '名词', role: '被评价价格的对象。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '把这本书设为话题。' },
        { text: '高い', spoken: 'たかい', kind: 'イ形容词', role: '非过去肯定形；这里直接表示当前价格高的状态。' }
      ]
    },
    {
      match: '答えが分かる。',
      spoken: 'こたえがわかる',
      translation: '明白答案／知道答案。',
      predicate: '分かる',
      form: '非过去・肯定；状态性解释',
      tokens: [
        { text: '答え', spoken: 'こたえ', kind: '名词', role: '被理解的内容。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '按分かる的格框架标记“明白的内容”，初学时不要机械换成を。' },
        { text: '分かる', spoken: 'わかる', kind: '动词', role: '非过去形；这里表示处于理解、知道的状态。' }
      ],
      note: '体验者常由上下文省略，也可以说私には答えが分かる。'
    },
    {
      match: '昨日、太郎が来た。',
      spoken: 'きのう、たろうがきた',
      translation: '昨天太郎来了。',
      predicate: '来た（来る）',
      form: '过去・肯定',
      tokens: [
        { text: '昨日', spoken: 'きのう', kind: '时间名词', role: '把事件定位在发话时间之前。' },
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '来这一事件的主体。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记来る的主格成分。' },
        { text: '来た', spoken: 'きた', kind: '动词', role: '来る的不规则た形，表示已经发生的事件。' }
      ]
    },
    {
      match: 'もう宿題を終えた。',
      spoken: 'もうしゅくだいをおえた',
      translation: '已经做完作业了。',
      predicate: '終えた（終える）',
      form: '过去・肯定；完成',
      tokens: [
        { text: 'もう', spoken: 'もう', kind: '副词', role: '表示预期中的事情已经实现。' },
        { text: '宿題', spoken: 'しゅくだい', kind: '名词', role: '完成的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记終える的直接对象。' },
        { text: '終えた', spoken: 'おえた', kind: '动词', role: '終える的た形，表示作业完成，并与当前状态有关。' }
      ],
      note: '动作执行者从上下文省略。'
    },
    {
      match: 'あ、ここにあった。',
      spoken: 'あ、ここにあった',
      translation: '啊，原来在这里。',
      predicate: 'あった（ある）',
      form: '过去・肯定；当下发现',
      tokens: [
        { text: 'あ', spoken: 'あ', kind: '感叹词', role: '表示说话者刚刚注意到某事。' },
        { text: 'ここ', spoken: 'ここ', kind: '指示代名词', role: '指说话者附近的地点。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记事物存在的位置。' },
        { text: 'あった', spoken: 'あった', kind: '动词', role: 'ある的过去形；这里不是单纯叙述过去，而是表达“现在才发现它原来在这里”。' }
      ],
      note: '存在的事物因现场可知而被省略。'
    },
    {
      match: '帰ったほうがいい。',
      spoken: 'かえったほうがいい',
      translation: '最好回去。',
      predicate: 'いい',
      form: '建议构式；主述语为非过去',
      tokens: [
        { text: '帰った', spoken: 'かえった', kind: '动词', role: '帰る的た形；在这个构式中提出“回去”这一选择，不必解释成已经回去了。' },
        { text: 'ほう', spoken: 'ほう', kind: '形式名词', role: '本义是“那一方”，这里指可选择的做法。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记被评价为更好的“那一方”。' },
        { text: 'いい', spoken: 'いい', kind: 'イ形容词', role: '非过去肯定形，评价该选择更好，从而形成建议。' }
      ],
      note: 'た形在固定结构Vたほうがいい中不等于整句过去时。'
    },
    {
      match: '日本へ行く前に、保険に入った。',
      spoken: 'にほんへいくまえに、ほけんにはいった',
      translation: '去日本之前，加入了保险。',
      predicate: '入った（入る）',
      form: '主句过去；前从句非过去',
      tokens: [
        { text: '日本', spoken: 'にほん', kind: '名词', role: '移动的目的地。' },
        { text: 'へ', spoken: 'え', kind: '格助词', role: '标记移动方向，读作え。' },
        { text: '行く', spoken: 'いく', kind: '动词', role: '非过去形，修饰前；表示“去日本”尚未发生的阶段。' },
        { text: '前', spoken: 'まえ', kind: '形式名词', role: '以“去日本”为参照建立较早的时间区间。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '把“之前”作为主句事件发生的时间点。' },
        { text: '保険', spoken: 'ほけん', kind: '名词', role: '加入的保险制度。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '按保険に入る的搭配标记加入的对象。' },
        { text: '入った', spoken: 'はいった', kind: '动词', role: '入る的た形，是整句的过去主述语。' }
      ],
      note: '行く的时间首先相对于主句“加入保险”判断，而不是只看说话时。'
    },
    {
      match: '日本へ行った後で、友達に会った。',
      spoken: 'にほんへいったあとで、ともだちにあった',
      translation: '去了日本之后，见了朋友。',
      predicate: '会った（会う）',
      form: '主句过去；后从句过去',
      tokens: [
        { text: '日本', spoken: 'にほん', kind: '名词', role: '移动的目的地。' },
        { text: 'へ', spoken: 'え', kind: '格助词', role: '标记移动方向。' },
        { text: '行った', spoken: 'いった', kind: '动词', role: '行く的た形，修饰後；把“去日本”看作已经完成。' },
        { text: '後', spoken: 'あと', kind: '形式名词', role: '以去日本事件为参照建立之后的时间。' },
        { text: 'で', spoken: 'で', kind: '格助词', role: '与後结合成後で，连接后续主句。' },
        { text: '友達', spoken: 'ともだち', kind: '名词', role: '见面对象。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '按人に会う的格框架标记见面对象。' },
        { text: '会った', spoken: 'あった', kind: '动词', role: '会う的た形，表示见面已经发生。' }
      ],
      note: '两个事件都在过去，但行った还说明“去日本”先于会った。'
    },
    {
      match: '東京に着いたとき、雨が降っていた。',
      spoken: 'とうきょうについたとき、あめがふっていた',
      translation: '到达东京时，正在下雨。',
      predicate: '降っていた（降る）',
      form: '主句过去进行；とき从句过去',
      tokens: [
        { text: '東京', spoken: 'とうきょう', kind: '名词', role: '到达的目的地。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记着く的到达点。' },
        { text: '着いた', spoken: 'ついた', kind: '动词', role: '着く的た形，修饰とき；把到达看作已经成立的边界。' },
        { text: 'とき', spoken: 'とき', kind: '形式名词', role: '用前面的事件建立时间参照。' },
        { text: '雨', spoken: 'あめ', kind: '名词', role: '降る这一现象的主格成分。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记下雨现象的主格。' },
        { text: '降っていた', spoken: 'ふっていた', kind: '动词述语', role: '降る＋ている的过去形，表示到达时下雨正在持续。' }
      ]
    },
    {
      match: '東京に着くとき、母に電話した。',
      spoken: 'とうきょうにつくとき、ははにでんわした',
      translation: '在快到东京时，给母亲打了电话。',
      predicate: '電話した',
      form: '主句过去；とき从句非过去',
      tokens: [
        { text: '東京', spoken: 'とうきょう', kind: '名词', role: '到达的目的地。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记到达点。' },
        { text: '着く', spoken: 'つく', kind: '动词', role: '非过去形，修饰とき；常把参照点放在到达过程或到达前后。' },
        { text: 'とき', spoken: 'とき', kind: '形式名词', role: '把到达事件用作打电话的时间参照。' },
        { text: '母', spoken: 'はは', kind: '名词', role: '说话者自己的母亲，是电话的对象。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记電話する的联系对象。' },
        { text: '電話した', spoken: 'でんわした', kind: '动词', role: '電話する的过去肯定形，是整句主述语。' }
      ],
      note: '着く和着いた的差别要相对于電話した来理解，并非只由发话时决定。'
    },
    {
      match: '昨日買った本を今日読む。',
      spoken: 'きのうかったほんをきょうよむ',
      translation: '今天要读昨天买的书。',
      predicate: '読む',
      form: '主句非过去；连体从句过去',
      tokens: [
        { text: '昨日', spoken: 'きのう', kind: '时间名词', role: '说明买书发生在昨天。' },
        { text: '買った', spoken: 'かった', kind: '动词', role: '買う的た形；与昨日一起修饰右侧的本。' },
        { text: '本', spoken: 'ほん', kind: '名词', role: '是買った所修饰的中心名词，也是読む的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '把整个“昨天买的书”标记为読む的宾语。' },
        { text: '今日', spoken: 'きょう', kind: '时间名词', role: '说明读书发生在今天。' },
        { text: '読む', spoken: 'よむ', kind: '动词', role: '主句的非过去形；在语境中表示今天将要进行的阅读。' }
      ],
      note: '从句買った和主句読む各自选择时态，不能把整句只标成一个“过去”或“现在”。'
    },
    {
      match: '来年完成する建物を見に行った。',
      spoken: 'らいねんかんせいするたてものをみにいった',
      translation: '去看了明年将完工的建筑。',
      predicate: '行った（行く）',
      form: '主句过去；连体从句非过去・未来',
      tokens: [
        { text: '来年', spoken: 'らいねん', kind: '时间名词', role: '把完成事件定位在发话时间之后。' },
        { text: '完成する', spoken: 'かんせいする', kind: '动词', role: '非过去形，修饰建物；这里表示明年的未来事件。' },
        { text: '建物', spoken: 'たてもの', kind: '名词', role: '是完成する所修饰的中心名词，也是見る的对象。' },
        { text: 'を', spoken: 'お', kind: '格助词', role: '标记見る的对象。' },
        { text: '見', spoken: 'み', kind: '动词词干', role: '見る的ます形去掉ます后的词干。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '接在动词词干后表示移动的目的：“为了看”。' },
        { text: '行った', spoken: 'いった', kind: '动词', role: '行く的过去形，是整句主述语。' }
      ],
      note: '主句已经过去，不会强迫从句完成する也变成过去；建筑完工仍可在未来。'
    },
    {
      match: '彼は、地球は丸いと言った。',
      spoken: 'かれは、ちきゅうはまるいといった',
      translation: '他说地球是圆的。',
      predicate: '言った（言う）',
      form: '主句过去；引用内容非过去',
      tokens: [
        { text: '彼', spoken: 'かれ', kind: '代名词', role: '说话这一动作的主体，也是主句话题。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '把他设为主句话题。' },
        { text: '地球', spoken: 'ちきゅう', kind: '名词', role: '引用内容内部谈论的对象。' },
        { text: 'は', spoken: 'わ', kind: '提示助词', role: '在引用内容中把地球设为话题。' },
        { text: '丸い', spoken: 'まるい', kind: 'イ形容词', role: '非过去形，陈述不受主句过去影响的一般事实。' },
        { text: 'と', spoken: 'と', kind: '格助词', role: '标记前面的“地球是圆的”为言った的引用内容。' },
        { text: '言った', spoken: 'いった', kind: '动词', role: '言う的た形，表示“说”发生在过去。' }
      ],
      note: '日语没有英语式的强制时态呼应；主句过去时不会自动把一般事实改成过去。'
    }
  ]
];
