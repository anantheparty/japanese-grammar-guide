(() => {
  'use strict';

  window.__SENTENCE_ANALYSES__ = [
    {
      match: '太郎も来た。',
      spoken: 'たろうもきた',
      translation: '太郎也来了。',
      predicate: '来た（来る）',
      form: '过去・肯定',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '人名；是这句话特别提出的人。' },
        { text: 'も', spoken: 'も', kind: '取り立て助词', role: '表示追加，相当于“也”；暗示还有别人来了。' },
        { text: '来た', spoken: 'きた', kind: '动词', role: '来る的た形，表示“来”已经发生。' }
      ]
    },
    {
      match: '太郎だけ来た。',
      spoken: 'たろうだけきた',
      translation: '只有太郎来了。',
      predicate: '来た（来る）',
      form: '过去・肯定',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '人名；是被限定的对象。' },
        { text: 'だけ', spoken: 'だけ', kind: '取り立て助词', role: '表示限定：来的人限于太郎。' },
        { text: '来た', spoken: 'きた', kind: '动词', role: '来る的た形，过去肯定。' }
      ]
    },
    {
      match: '太郎しか来なかった。',
      spoken: 'たろうしかこなかった',
      translation: '除了太郎以外，没有别人来。',
      predicate: '来なかった（来る）',
      form: '过去・否定',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '人名；是唯一没有被排除的选项。' },
        { text: 'しか', spoken: 'しか', kind: '取り立て助词', role: '表示“除此以外不成立”，要求后面的述语使用否定形。' },
        { text: '来なかった', spoken: 'こなかった', kind: '动词', role: '来る的过去否定：来ない→来なかった。' }
      ]
    },
    {
      match: '太郎さえ来た。',
      spoken: 'たろうさえきた',
      translation: '连太郎都来了。',
      predicate: '来た（来る）',
      form: '过去・肯定',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '人名；在当前语境中被当作不太可能来的人。' },
        { text: 'さえ', spoken: 'さえ', kind: '取り立て助词', role: '把太郎放在出乎预期的极端位置，相当于“连……都”。' },
        { text: '来た', spoken: 'きた', kind: '动词', role: '来る的た形，过去肯定。' }
      ]
    },
    {
      match: '太郎こそ適任だ。',
      spoken: 'たろうこそてきにんだ',
      translation: '太郎才正是合适的人选。',
      predicate: '適任だ',
      form: '非过去・肯定的名词述语',
      tokens: [
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '人名；被选为最符合判断的对象。' },
        { text: 'こそ', spoken: 'こそ', kind: '取り立て助词', role: '强烈指定这一项，相当于“正是……才……”。' },
        { text: '適任', spoken: 'てきにん', kind: '名词', role: '表示“适合担任这项工作的人”。' },
        { text: 'だ', spoken: 'だ', kind: '系词', role: '让名词適任成为句子的肯定述语。' }
      ]
    },
    {
      match: '花子が来た。太郎も来た。',
      spoken: 'はなこがきた。たろうもきた',
      translation: '花子来了，太郎也来了。',
      predicate: '来た（两次）',
      form: '两个小句都是过去・肯定',
      tokens: [
        { text: '花子', spoken: 'はなこ', kind: '名词', role: '人名；第一个小句中“来”的主体。' },
        { text: 'が', spoken: 'が', kind: '格助词', role: '标记来る的主格成分。' },
        { text: '来た', spoken: 'きた', kind: '动词', role: '来る的过去肯定。' },
        { text: '太郎', spoken: 'たろう', kind: '名词', role: '第二个小句中新追加的人。' },
        { text: 'も', spoken: 'も', kind: '取り立て助词', role: '承接花子，表示太郎也属于“来的人”。' },
        { text: '来た', spoken: 'きた', kind: '动词', role: '来る的过去肯定。' }
      ]
    },
    {
      match: '三時間も待った。',
      spoken: 'さんじかんもまった',
      translation: '竟然等了三个小时之久。',
      predicate: '待った（待つ）',
      form: '过去・肯定',
      tokens: [
        { text: '三時間', spoken: 'さんじかん', kind: '数量名词', role: '表示等待持续的时间长度。' },
        { text: 'も', spoken: 'も', kind: '取り立て助词', role: '表示数量超出说话者预期，不是简单的“也”。' },
        { text: '待った', spoken: 'まった', kind: '动词', role: '待つ的た形；つ→った，表示等待已经发生。' }
      ]
    },
    {
      match: '誰も知っている。',
      spoken: 'だれもしっている',
      translation: '谁都知道。',
      predicate: '知っている（知る）',
      form: '非过去・肯定（状态）',
      tokens: [
        { text: '誰', spoken: 'だれ', kind: '疑问代名词', role: '本来询问“谁”，与も结合后遍及所有人。' },
        { text: 'も', spoken: 'も', kind: '取り立て助词', role: '在肯定结构中可形成“人人、无论谁”的全称解释。' },
        { text: '知っている', spoken: 'しっている', kind: '动词述语', role: '知る＋ている；这里表示“处于知道的状态”，不是正在开始知道。' }
      ],
      note: '现代普通表达中，单独说“人人都知道”通常更常用みんな知っている。'
    },
    {
      match: '誰も知らない。',
      spoken: 'だれもしらない',
      translation: '谁都不知道。',
      predicate: '知らない（知る）',
      form: '非过去・否定',
      tokens: [
        { text: '誰', spoken: 'だれ', kind: '疑问代名词', role: '与も和否定述语组合，范围覆盖所有人。' },
        { text: 'も', spoken: 'も', kind: '取り立て助词', role: '与否定呼应，形成“没有任何人”的解释。' },
        { text: '知らない', spoken: 'しらない', kind: '动词', role: '知る的非过去否定：知る→知らない。' }
      ]
    },
    {
      match: 'どこにも行かない。',
      spoken: 'どこにもいかない',
      translation: '哪里也不去。',
      predicate: '行かない（行く）',
      form: '非过去・否定',
      tokens: [
        { text: 'どこ', spoken: 'どこ', kind: '疑问代名词', role: '表示不确定的地点。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记行く的目的地。' },
        { text: 'も', spoken: 'も', kind: '取り立て助词', role: '与疑问词和否定述语呼应，表示任何地点都不包括。' },
        { text: '行かない', spoken: 'いかない', kind: '动词', role: '行く的非过去否定：行く→行かない。' }
      ]
    },
    {
      match: '水だけ飲んだ。',
      spoken: 'みずだけのんだ',
      translation: '只喝了水。',
      predicate: '飲んだ（飲む）',
      form: '过去・肯定',
      tokens: [
        { text: '水', spoken: 'みず', kind: '名词', role: '飲む所涉及的对象。' },
        { text: 'だけ', spoken: 'だけ', kind: '取り立て助词', role: '把喝的对象限定为水；这里宾格关系可以不写を。' },
        { text: '飲んだ', spoken: 'のんだ', kind: '动词', role: '飲む的た形；む→んだ，过去肯定。' }
      ]
    },
    {
      match: '水しか飲まなかった。',
      spoken: 'みずしかのまなかった',
      translation: '除了水以外什么也没喝。',
      predicate: '飲まなかった（飲む）',
      form: '过去・否定',
      tokens: [
        { text: '水', spoken: 'みず', kind: '名词', role: '唯一没有被排除的饮用对象。' },
        { text: 'しか', spoken: 'しか', kind: '取り立て助词', role: '表示“除水以外不成立”，必须与否定述语呼应。' },
        { text: '飲まなかった', spoken: 'のまなかった', kind: '动词', role: '飲む的过去否定：飲まない→飲まなかった。' }
      ]
    },
    {
      match: '水だけは飲んだ。',
      spoken: 'みずだけはのんだ',
      translation: '至少水还是喝了。',
      predicate: '飲んだ（飲む）',
      form: '过去・肯定',
      tokens: [
        { text: '水', spoken: 'みず', kind: '名词', role: '飲む的对象。' },
        { text: 'だけ', spoken: 'だけ', kind: '取り立て助词', role: '先把范围限定到水。' },
        { text: 'は', spoken: 'わ', kind: '取り立て助词', role: '再把“只说水这一项”拿来对比，常产生“至少水……”的意思。' },
        { text: '飲んだ', spoken: 'のんだ', kind: '动词', role: '飲む的过去肯定。' }
      ]
    },
    {
      match: '名前さえ書けない。',
      spoken: 'なまえさえかけない',
      translation: '连名字都不会写。',
      predicate: '書けない（書く）',
      form: '非过去・可能否定',
      tokens: [
        { text: '名前', spoken: 'なまえ', kind: '名词', role: '書く所涉及的对象；被选作“本来应该最容易”的项目。' },
        { text: 'さえ', spoken: 'さえ', kind: '取り立て助词', role: '表示极端项，相当于“连……都”。' },
        { text: '書けない', spoken: 'かけない', kind: '动词', role: '書く的可能形書ける再否定，表示“不能写／不会写”。' }
      ]
    },
    {
      match: '先生まで笑った。',
      spoken: 'せんせいまでわらった',
      translation: '连老师也笑了。',
      predicate: '笑った（笑う）',
      form: '过去・肯定',
      tokens: [
        { text: '先生', spoken: 'せんせい', kind: '名词', role: '笑う的主体；被当作不太会笑的极端项。' },
        { text: 'まで', spoken: 'まで', kind: '取り立て助词', role: '表示范围扩展到意外的一项；这里不是地点或时间终点。' },
        { text: '笑った', spoken: 'わらった', kind: '动词', role: '笑う的た形；う→った，过去肯定。' }
      ]
    },
    {
      match: '今度こそ成功する。',
      spoken: 'こんどこそせいこうする',
      translation: '这次一定要成功／这次才会成功。',
      predicate: '成功する',
      form: '非过去・肯定；依语境可指将来',
      tokens: [
        { text: '今度', spoken: 'こんど', kind: '名词', role: '表示“这一次／下一次”的时间或场合。' },
        { text: 'こそ', spoken: 'こそ', kind: '取り立て助词', role: '强烈指定这一次，常暗示以前没有成功。' },
        { text: '成功する', spoken: 'せいこうする', kind: '动词', role: 'サ变动词，非过去形；这里通常指尚未实现的将来结果或决心。' }
      ]
    },
    {
      match: '学生にだけ話した。',
      spoken: 'がくせいにだけはなした',
      translation: '只对学生说了。',
      predicate: '話した（話す）',
      form: '过去・肯定',
      tokens: [
        { text: '学生', spoken: 'がくせい', kind: '名词', role: '話す所面向的对象。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '先标记“对谁说”的目标关系。' },
        { text: 'だけ', spoken: 'だけ', kind: '取り立て助词', role: '限定整个学生に：说话对象只有学生。' },
        { text: '話した', spoken: 'はなした', kind: '动词', role: '話す的た形，过去肯定。' }
      ]
    },
    {
      match: '学生だけに話した。',
      spoken: 'がくせいだけにはなした',
      translation: '只对学生说了。',
      predicate: '話した（話す）',
      form: '过去・肯定',
      tokens: [
        { text: '学生', spoken: 'がくせい', kind: '名词', role: '被限定的人群。' },
        { text: 'だけ', spoken: 'だけ', kind: '取り立て助词', role: '先把人群限定为学生。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '再把“只有学生”这个整体标记为話す的目标。' },
        { text: '話した', spoken: 'はなした', kind: '动词', role: '話す的过去肯定。' }
      ],
      note: '这个顺序还可能与表示原因的“だけに”构式重合，实际解释要看上下文。'
    },
    {
      match: '学生には話した。',
      spoken: 'がくせいにははなした',
      translation: '至于学生，我已经说了。',
      predicate: '話した（話す）',
      form: '过去・肯定',
      tokens: [
        { text: '学生', spoken: 'がくせい', kind: '名词', role: '話す所面向的对象。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记“对学生说”的目标关系。' },
        { text: 'は', spoken: 'わ', kind: '取り立て助词', role: '把学生这一对象拿来对比：学生已经说了，其他人未必。' },
        { text: '話した', spoken: 'はなした', kind: '动词', role: '話す的过去肯定。' }
      ]
    },
    {
      match: '学生にしか話さなかった。',
      spoken: 'がくせいにしかはなさなかった',
      translation: '除了学生以外，没有对别人说。',
      predicate: '話さなかった（話す）',
      form: '过去・否定',
      tokens: [
        { text: '学生', spoken: 'がくせい', kind: '名词', role: '唯一没有被排除的说话对象。' },
        { text: 'に', spoken: 'に', kind: '格助词', role: '标记話す的目标关系。' },
        { text: 'しか', spoken: 'しか', kind: '取り立て助词', role: '限定学生に，并要求后面使用否定形式。' },
        { text: '話さなかった', spoken: 'はなさなかった', kind: '动词', role: '話す的过去否定：話さない→話さなかった。' }
      ]
    },
    {
      match: '本ばかり読んでいる。',
      spoken: 'ほんばかりよんでいる',
      translation: '净在读书／大多只读书。',
      predicate: '読んでいる（読む）',
      form: '非过去・肯定（持续或反复）',
      tokens: [
        { text: '本', spoken: 'ほん', kind: '名词', role: '読む所涉及的对象。' },
        { text: 'ばかり', spoken: 'ばかり', kind: '取り立て助词', role: '表示同类行为或对象过度集中在书上，常带说话者评价。' },
        { text: '読んでいる', spoken: 'よんでいる', kind: '动词述语', role: '読む＋ている，依语境表示正在持续或反复进行。' }
      ]
    },
    {
      match: '三時ばかり。',
      spoken: 'さんじばかり',
      translation: '大约三点。',
      predicate: '省略',
      form: '无显式动词，也没有写出的时态',
      tokens: [
        { text: '三時', spoken: 'さんじ', kind: '时间名词', role: '给出钟点“三点”。' },
        { text: 'ばかり', spoken: 'ばかり', kind: '副助词', role: '这里表示概数，相当于“大约”；不是“净是”的限定用法。' }
      ],
      note: '这是依赖上下文的省略表达；完整句可能是“三時ばかりです”等。'
    },
    {
      match: '食べたばかりだ。',
      spoken: 'たべたばかりだ',
      translation: '刚吃过。',
      predicate: 'ばかりだ',
      form: '主句非过去・肯定；内层动词使用た形',
      tokens: [
        { text: '食べた', spoken: 'たべた', kind: '动词', role: '食べる的た形，先把“吃”界定为已经完成。' },
        { text: 'ばかり', spoken: 'ばかり', kind: '形式名词／构式成分', role: '接在た形后表示事情发生后不久。' },
        { text: 'だ', spoken: 'だ', kind: '系词', role: '完成整个非过去肯定述语。' }
      ]
    },
    {
      match: '食べてばかりいる。',
      spoken: 'たべてばかりいる',
      translation: '一味地吃／总是在吃。',
      predicate: '食べてばかりいる',
      form: '非过去・肯定（持续或反复）',
      tokens: [
        { text: '食べて', spoken: 'たべて', kind: '动词て形', role: '食べる的て形，为后续成分提供连接位置。' },
        { text: 'ばかり', spoken: 'ばかり', kind: '构式成分', role: '限定行为种类，表示同一行为过多或反复。' },
        { text: 'いる', spoken: 'いる', kind: '补助动词', role: '使整个行为呈现为持续或反复状态。' }
      ]
    }
  ];
})();
