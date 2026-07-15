(() => {
  'use strict';

  const KANA_PATTERN = /[ぁ-ゖァ-ヺー\uFF66-\uFF9F]/u;
  const JAPANESE_PATTERN = /[\u3040-\u30ff\u3400-\u9fff々〆ヵヶ\uFF66-\uFF9F]/u;
  const FORBIDDEN_SPOKEN_PATTERN = /[\[\]［］【】{}<>＜＞()（）→←⇒⇢+＋=＝/／*＊~～Ø:：;；]/u;
  const SIMPLIFIED_CHINESE_PATTERN = /[给领词汇续结态过证饰语于据说这为从们纸读书该变现归门间边开闭无难虽权让张种样并认须优选详项标释译义仅还进处类层动发时]/u;
  const SLOT_LABEL_PATTERN = /(?:^|\b)(?:V|N|A|ADJ|NA)(?:\b|$)|普通形|ない形|辞書形|辞书形|連用形|连用形|去ない|名詞|名词|\+/iu;
  const COLON_HEADWORDS = new Set([
    'が', 'は', 'も', 'だけ', 'しか～ない', 'さえ／まで', 'こそ'
  ]);
  const KANJI_ONLY_INLINE = new Set([
    '昨日', '便利', '有名', '報告書', '太郎', '前', '後', '本', '感想', '音', '匂い', '決定', '可能性'
  ]);

  const silent = (text) => ({ text: String(text || ''), spoken: '' });
  const speaking = (text, spoken = text) => ({ text: String(text || ''), spoken: String(spoken || '') });

  const linePlans = new Map([
    ['[V普通形] わけではない', [silent('[V普通形] '), speaking('わけではない')]],
    ['[Vない形] ざるを得ない', [silent('[Vない形] '), speaking('ざるを得ない', 'ざるをえない')]],
    ['[N] に基づいて', [silent('[N] '), speaking('に基づいて', 'にもとづいて')]],
    ['[Vない形去ない + ざる] を得ない', [speaking('[Vない形去ない + ざる] を得ない', 'ざるをえない')]],
    ['[V辞书形] に越したことはない', [silent('[V辞书形] '), speaking('に越したことはない', 'にこしたことはない')]],
    ['渡す：给予者が　接受者に　物を　渡す', [speaking('渡す', 'わたす'), silent('：给予者が　接受者に　物を　渡す')]],
    ['住む：居住者が　地点に　住む', [speaking('住む', 'すむ'), silent('：居住者が　地点に　住む')]],
    ['詳しい：体验者が　领域に　詳しい', [speaking('詳しい', 'くわしい'), silent('：体验者が　领域に　詳しい')]],
    ['借りた → 修饰 本', [speaking('借りた'), silent(' → 修饰 '), speaking('本', 'ほん')]],
    ['本を   → 依存于 読んだ', [speaking('本を', 'ほんを'), silent('   → 依存于 '), speaking('読んだ', 'よんだ')]],
    ['読んだ → 全句主述语', [speaking('読んだ', 'よんだ'), silent(' → 全句主述语')]],
    ['しか～ない       本しか読まない', [speaking('しか～ない', 'しか、ない'), silent('       '), speaking('本しか読まない', 'ほんしかよまない')]],
    ['めったに～ない   めったに行かない', [speaking('めったに～ない', 'めったに、ない'), silent('   '), speaking('めったに行かない', 'めったにいかない')]],
    ['あまり～ない     あまり高くない', [speaking('あまり～ない', 'あまり、ない'), silent('     '), speaking('あまり高くない', 'あまりたかくない')]],
    ['決して～ない     決して忘れない', [speaking('決して～ない', 'けっして、ない'), silent('     '), speaking('決して忘れない', 'けっしてわすれない')]],
    ['一度も～ない     一度も会わなかった', [speaking('一度も～ない', 'いちども、ない'), silent('     '), speaking('一度も会わなかった', 'いちどもあわなかった')]],
    ['読みませんでした 礼貌过去否定', [speaking('読みませんでした'), silent(' 礼貌过去否定')]],
    ['降ったらしい 推断', [speaking('降ったらしい'), silent(' 推断')]],
    ['ことになっている 制度、安排或既定状态', [speaking('ことになっている'), silent(' 制度、安排或既定状态')]],
    ['前／後', [speaking('前', 'まえ'), silent('／'), speaking('後', 'あと')]],
    ['昨日', [speaking('昨日', 'きのう')]],
    ['Xが　Yに　Zを　渡す', [speaking('Xが　Yに　Zを　渡す', 'たろうが、はなこに、ほんを、わたす')]],
    ['Xが　Yに　似ている', [speaking('Xが　Yに　似ている', 'たろうが、はなこに、にている')]],
    ['Xが　Yを　恐れる', [speaking('Xが　Yを　恐れる', 'たろうが、いぬを、おそれる')]],
    ['Xが　Yに　詳しい', [speaking('Xが　Yに　詳しい', 'たろうが、にほんごに、くわしい')]],
    ['Aが Bに Xを あげる。   A 给 B', [speaking('Aが Bに Xを あげる。', 'たろうが、はなこに、ほんを、あげる。'), silent('   A 给 B')]],
    ['Aが 私／内群に Xを くれる。A 给我方', [speaking('Aが 私／内群に Xを くれる。', 'たろうが、わたしに、ほんを、くれる。'), silent('A 给我方')]],
    ['私／接受者が Aに Xを もらう。接受者从 A 得到', [speaking('私／接受者が Aに Xを もらう。', 'わたしが、たろうに、ほんを、もらう。'), silent('接受者从 A 得到')]],
    ['東京に／へ行く。', [speaking('東京に', 'とうきょうにいく'), silent('／'), speaking('へ行く。', 'とうきょうへいく。')]],
    ['先生に／へ本を送る。', [speaking('先生に', 'せんせいに、ほんをおくる'), silent('／'), speaking('へ本を送る。', 'せんせいへ、ほんをおくる。')]],
    ['家に帰る（と／たら）、電話してください。', [speaking('家に帰る（と／たら）、電話してください。', 'いえにかえると、でんわしてください。いえにかえったら、でんわしてください。')]],
    ['人们が 紙の本を 読まなくなった', [speaking('人们が 紙の本を 読まなくなった', 'ひとびとが、かみのほんを、よまなくなった')]],
    ['某人が [低下した] と 結論づける', [speaking('某人が [低下した] と 結論づける', 'だれかが、ていかした、と、けつろんづける')]],
    ['[结论行为] が できない', [speaking('[结论行为] が できない', 'けつろんづけることが、できない')]],
    ['名词、こと、の、そうだ、らしい、と思う、から、けど、なら……', [silent('名词、'), speaking('こと、の、そうだ、らしい、と思う、から、けど、なら……', 'こと、の、そうだ、らしい、とおもう、から、けど、なら。')]]
  ]);

  const inlineOverrides = new Map([
    ['[V普通形] わけではない', 'わけではない'],
    ['[Vない形] ざるを得ない', 'ざるをえない'],
    ['[N] に基づいて', 'にもとづいて'],
    ['東京に／へ行く', 'とうきょうにいく。とうきょうへいく'],
    ['先生に／へ本を送る', 'せんせいに、ほんをおくる。せんせいへ、ほんをおくる'],
    ['家に帰る（と／たら）、電話してください。', 'いえにかえると、でんわしてください。いえにかえったら、でんわしてください。'],
    ['前／後', 'まえ。あと'],
    ['昨日', 'きのう']
  ]);

  const readingReplacements = [
    [/変更せざるを得なかった/gu, 'へんこうせざるをえなかった'],
    [/変更せざるを得ない/gu, 'へんこうせざるをえない'],
    [/認めざるを得なかった/gu, 'みとめざるをえなかった'],
    [/認めざるを得ない/gu, 'みとめざるをえない'],
    [/ざるを得なかった/gu, 'ざるをえなかった'],
    [/ざるを得ない/gu, 'ざるをえない'],
    [/に基づいて/gu, 'にもとづいて'],
    [/に基づく/gu, 'にもとづく'],
    [/に伴って/gu, 'にともなって'],
    [/に伴う/gu, 'にともなう'],
    [/に応じて/gu, 'におうじて'],
    [/に応じる/gu, 'におうじる'],
    [/に越した/gu, 'にこした'],
    [/を問わず/gu, 'をとわず'],
    [/に限らず/gu, 'にかぎらず'],
    [/結論づける/gu, 'けつろんづける']
  ];

  const speechText = (text) => String(text || '').replace(/\s+/gu, ' ').trim();

  const applyReadings = (text) => readingReplacements.reduce(
    (value, [pattern, replacement]) => value.replace(pattern, replacement),
    text
  );

  const normalizeSpoken = (text) => {
    let value = speechText(text);
    if (!value) return '';
    value = value
      .replace(/^\s*[?？*＊]\s*/u, '')
      .replace(/Ø/gu, '')
      .replace(/\s*[\[\]［］【】{}<>＜＞]\s*/gu, '')
      .replace(/[「」『』〈〉《》]/gu, '')
      .replace(/[()（）]/gu, '、')
      .replace(/(?:→|←|⇒|⇢|＝|=|\+|＋|\/|／|〜|～)/gu, '。')
      .replace(/[：:；;]/gu, '。')
      .replace(/[，,]/gu, '、')
      .replace(/\?/gu, '？')
      .replace(/[…]{1,}/gu, '。')
      .replace(/[\-‐‑–—]/gu, '')
      .replace(/\b(?:V|N|A|ADJ|NA|X|Y|Z)\b/giu, '')
      .replace(/[A-Za-z]+/gu, '')
      .replace(/[ \t　]+/gu, '')
      .replace(/、{2,}/gu, '、')
      .replace(/。{2,}/gu, '。')
      .replace(/^[、。]+|[、。]+$/gu, '');
    return applyReadings(value);
  };

  const normalizePlan = (parts) => parts
    .map((part) => ({
      text: String(part?.text || ''),
      spoken: part?.spoken ? normalizeSpoken(part.spoken) : ''
    }))
    .filter((part) => part.text);

  const splitLeadingLabel = (text) => {
    const slot = text.match(/^(\s*\[([^\]]+)\]\s*)([\s\S]+)$/u);
    if (slot && SLOT_LABEL_PATTERN.test(slot[2])) return { prefix: slot[1], core: slot[3], suffix: '' };

    const speaker = text.match(/^(\s*[A-ZＡ-Ｚ]\s*[：:]\s*)([\s\S]+)$/u);
    if (speaker) return { prefix: speaker[1], core: speaker[2], suffix: '' };

    const marker = text.match(/^(\s*[?？*＊]\s*)([\s\S]+)$/u);
    if (marker) return { prefix: marker[1], core: marker[2], suffix: '' };

    return { prefix: '', core: text, suffix: '' };
  };

  const splitTrailingAnnotation = ({ prefix, core, suffix }) => {
    const padded = core.match(/^([\s\S]*?)([ \t]{2,}[\s\S]+)$/u);
    if (padded && JAPANESE_PATTERN.test(padded[1]) && !/^(?:→|←|⇒|⇢)/u.test(padded[2].trim())) {
      return { prefix, core: padded[1], suffix: `${padded[2]}${suffix}` };
    }

    const attached = core.match(/^([\s\S]*?[。！？])([^ぁ-ゖァ-ヺー\uFF66-\uFF9F]*[\u3400-\u9fff][^ぁ-ゖァ-ヺー\uFF66-\uFF9F]*)$/u);
    if (attached) return { prefix, core: attached[1], suffix: `${attached[2]}${suffix}` };

    const singleSpaced = core.match(/^([\s\S]*[ぁ-ゖァ-ヺー\uFF66-\uFF9F。！？])([ \t]+(?:[A-Za-z]|[\u3400-\u9fff])[\s\S]*)$/u);
    const singleSuffix = singleSpaced?.[2].trim() || '';
    const safelyAnnotated = !KANA_PATTERN.test(singleSuffix) && (
      /^(?:→|←|⇒|⇢)/u.test(`${prefix}${core}`.trim())
      || /^[A-Za-z]/u.test(singleSuffix)
    );
    if (singleSpaced && safelyAnnotated) {
      return { prefix, core: singleSpaced[1], suffix: `${singleSpaced[2]}${suffix}` };
    }

    return { prefix, core, suffix };
  };

  const splitColonLabel = ({ prefix, core, suffix }) => {
    const colonAt = core.indexOf('：');
    if (colonAt < 0) return { prefix, core, suffix };
    const left = core.slice(0, colonAt).trim();
    const right = core.slice(colonAt + 1);
    if (!right || !JAPANESE_PATTERN.test(core)) return { prefix, core, suffix };

    if (COLON_HEADWORDS.has(left)) {
      const leftEnd = core.indexOf(left) + left.length;
      return {
        prefix,
        core: core.slice(0, leftEnd),
        suffix: `${core.slice(leftEnd)}${suffix}`
      };
    }

    if (!KANA_PATTERN.test(left) && KANA_PATTERN.test(right)) {
      const rightStart = colonAt + 1;
      return {
        prefix: `${prefix}${core.slice(0, rightStart)}`,
        core: core.slice(rightStart),
        suffix
      };
    }

    return { prefix, core, suffix };
  };

  const splitAlternatives = (core) => {
    const chunks = core.split(/([ \t　]*(?:→|←|⇒|⇢|\/|／|\+|＋|=|＝)[ \t　]*)/u);
    if (chunks.length === 1) return [speaking(core)];
    return chunks.map((chunk, index) => {
      if (!chunk) return null;
      const trimmed = chunk.trim();
      if (
        index % 2 === 1
        || !JAPANESE_PATTERN.test(chunk)
        || (!KANA_PATTERN.test(chunk) && !KANJI_ONLY_INLINE.has(trimmed))
      ) return silent(chunk);
      return speaking(chunk);
    }).filter(Boolean);
  };

  const codeLineSpeechParts = (line) => {
    const source = String(line || '');
    if (!source) return [];
    if (linePlans.has(source)) return normalizePlan(linePlans.get(source));
    if (!KANA_PATTERN.test(source)) return [silent(source)];

    let regions = splitLeadingLabel(source);
    regions = splitTrailingAnnotation(regions);
    regions = splitColonLabel(regions);

    const parts = [];
    if (regions.prefix) parts.push(silent(regions.prefix));
    parts.push(...splitAlternatives(regions.core));
    if (regions.suffix) parts.push(silent(regions.suffix));

    const normalized = normalizePlan(parts);
    if (!normalized.some((part) => part.spoken)) return [silent(source)];
    return normalized;
  };

  const inlineSpeechText = (text) => {
    const source = speechText(text);
    if (!source) return '';
    if (inlineOverrides.has(source)) return normalizeSpoken(inlineOverrides.get(source));
    return normalizeSpoken(source.replace(/^\[([^\]]+)\]\s*/u, (whole, label) => (
      SLOT_LABEL_PATTERN.test(label) ? '' : whole
    )));
  };

  const canSpeakInline = (text, explicitJapanese = false) => {
    const source = speechText(text);
    return Boolean(source && (
      KANA_PATTERN.test(source)
      || explicitJapanese
      || KANJI_ONLY_INLINE.has(source)
    ));
  };

  const canSpeakNatural = (text) => {
    const source = speechText(text);
    return Boolean(source && KANA_PATTERN.test(source) && !SIMPLIFIED_CHINESE_PATTERN.test(source));
  };

  window.__JAPANESE_TTS__ = Object.freeze({
    version: 1,
    forbiddenSpokenPattern: FORBIDDEN_SPOKEN_PATTERN,
    normalizeSpoken,
    codeLineSpeechParts,
    inlineSpeechText,
    canSpeakInline,
    canSpeakNatural
  });
})();
