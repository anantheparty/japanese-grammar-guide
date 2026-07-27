import fs from 'node:fs';
import vm from 'node:vm';

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const html = read('index.html');
const app = read('app.js');
const styles = read('styles.css');
const dataSource = read('beginner-data.js');
const ttsSource = read('tts-rules.js');
const sandbox = { window: {} };

vm.runInNewContext(dataSource, sandbox, { filename: 'beginner-data.js' });
vm.runInNewContext(ttsSource, sandbox, { filename: 'tts-rules.js' });
const guide = sandbox.window.__BEGINNER_GUIDE__;
const tts = sandbox.window.__JAPANESE_TTS__;

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};
const hasTarget = (href) => typeof href === 'string'
  && href.startsWith('#')
  && html.includes(`id="${href.slice(1)}"`);

assert(guide && typeof guide === 'object', 'beginner guide data is missing');
assert(tts && typeof tts === 'object', 'TTS rules are missing');
assert(Object.keys(guide.chapters || {}).length === 30, 'expected 30 chapter notes');
assert(Object.keys(guide.sections || {}).length >= 1, 'expected at least one section note');
assert(Object.keys(guide.glossary || {}).length >= 40, 'expected at least 40 glossary entries');
assert(Array.isArray(guide.roadmap) && guide.roadmap.length === 8, 'expected 8 roadmap cards');
assert(!guide.sections['11-4-词汇他动词与使役不同'], '11.4 should be explained in the main text, not duplicated in a section note');
assert(html.includes('起きる → 起きさせる → 起きさせた'), '11.4 needs the causative formation chain');

for (let number = 1; number <= 30; number += 1) {
  const id = `chapter-${String(number).padStart(2, '0')}`;
  const chapter = guide.chapters[id];
  assert(chapter, `missing ${id}`);
  assert(html.includes(`id="${id}"`), `missing document target ${id}`);
  assert(chapter.goal && chapter.remember && chapter.steps?.length && chapter.examples?.length, `incomplete ${id}`);
}

for (const [id, section] of Object.entries(guide.sections)) {
  assert(html.includes(`id="${id}"`), `missing section-note target ${id}`);
  assert(
    section.title
      && section.intro
      && section.speechSource
      && section.concepts?.length
      && section.stackedExamples?.length
      && section.replacementExamples?.length
      && section.analysisNote
      && section.steps?.length
      && section.remember,
    `incomplete section note: ${id}`
  );
  for (const example of [...section.stackedExamples, ...section.replacementExamples]) {
    assert(
      example.before?.japanese
        && example.before?.spoken
        && example.after?.japanese
        && example.after?.spoken
        && example.relation
        && example.effect,
      `incomplete breakdown example: ${id}`
    );
    for (const authored of [example.before.spoken, example.after.spoken]) {
      assert(tts.normalizeSpoken(authored), `empty authored speech: ${id}`);
      assert(!tts.forbiddenSpokenPattern.test(authored), `invalid authored speech: ${authored}`);
    }
  }
}

for (const [term, entry] of Object.entries(guide.glossary)) {
  assert(entry.definition && entry.why && entry.example, `incomplete glossary entry: ${term}`);
  assert(hasTarget(entry.target), `missing glossary target for ${term}: ${entry.target}`);
}

for (const card of guide.roadmap) {
  assert(card.label && card.plain && card.example, 'incomplete roadmap card');
  assert(hasTarget(card.href), `missing roadmap target: ${card.href}`);
  for (const link of card.links || []) assert(hasTarget(link.href), `missing related target: ${link.href}`);
}

const dataScript = html.indexOf('<script src="beginner-data.js"></script>');
const uiScript = html.indexOf('<script src="beginner.js"></script>');
const ttsScript = html.indexOf('<script src="tts-rules.js"></script>');
const appScript = html.indexOf('<script src="app.js"></script>');
assert(
  dataScript !== -1 && dataScript < uiScript && uiScript < ttsScript && ttsScript < appScript,
  'beginner and TTS scripts must load before app.js'
);
assert(!app.includes('.scrollIntoView('), 'directory tracking must not call scrollIntoView');
assert(/\[hidden\]\s*\{\s*display:\s*none\s*!important;\s*\}/.test(styles), 'hidden elements need an author-level rule');
assert(app.includes('ttsRules?.codeLineSpeechParts(line)'), 'app.js must use semantic code-line speech plans');
assert(app.includes("rootElement.matches('[data-spoken]')"), 'authored speech must support the event root itself');
assert(!html.includes('原文保持不变。下面只补一层白话入口'), 'implementation copy must not appear in the learning UI');
assert(html.includes('<span data-no-speech="true">“可能形前只能用が”</span>'), 'mixed Chinese quote needs an explicit no-speech boundary');
assert(html.includes('<span data-no-speech="true">“て形用法”</span>'), 'mixed Chinese terminology needs an explicit no-speech boundary');

const spokenParts = (line) => tts.codeLineSpeechParts(line)
  .filter((part) => part.spoken)
  .map((part) => part.spoken);
const speechFixtures = new Map([
  ['[V普通形] わけではない', ['わけではない']],
  ['[Vない形] ざるを得ない', ['ざるをえない']],
  ['[N] に基づいて', ['にもとづいて']],
  ['書く → 書かない → 書かなかった', ['書く', '書かない', '書かなかった']],
  ['東京に／へ行く。', ['とうきょうにいく', 'とうきょうへいく']],
  ['A：どこで会った？', ['どこで会った？']],
  ['*高いだ', ['高いだ']],
  ['渡す：给予者が　接受者に　物を　渡す', ['わたす']],
  ['読みませんでした 礼貌过去否定', ['読みませんでした']],
  ['する   → して／した', ['する', 'して', 'した']],
  ['借りた → 修饰 本', ['借りた', 'ほん']],
  ['壊れる：物が 壊れる', ['壊れる。物が壊れる']],
  ['壊す　：人が 物を 壊す', ['壊す。人が物を壊す']],
  ['渡す　：人が 人に 物を 渡す', ['渡す。人が人に物を渡す']],
  ['[[Ø 図書館で 借りた] 本] を', ['図書館で借りた本を']],
  ['政府が 調査結果を 公表した', ['政府が調査結果を公表した']],
  ['若者の読書時間が 減っている', ['若者の読書時間が減っている']],
  ['読解力が 低下した', ['読解力が低下した']],
  ['しか～ない       本しか読まない', ['しか、ない', 'ほんしかよまない']],
  ['めったに～ない   めったに行かない', ['めったに、ない', 'めったにいかない']],
  ['あまり～ない     あまり高くない', ['あまり、ない', 'あまりたかくない']],
  ['決して～ない     決して忘れない', ['けっして、ない', 'けっしてわすれない']],
  ['一度も～ない     一度も会わなかった', ['いちども、ない', 'いちどもあわなかった']],
  ['[昨日買った] 本', ['昨日買った本']],
  ['[駅で会った] 人', ['駅で会った人']],
  ['太郎は [来なかった] らしい', ['太郎は来なかったらしい']],
  ['[彼は来ない の] だ', ['彼は来ないのだ']],
  ['誰が来た？　太郎が来た。', ['誰が来た？太郎が来た']],
  ['前／後', ['まえ', 'あと']],
  ['先生に／へ本を送る。', ['せんせいに、ほんをおくる', 'せんせいへ、ほんをおくる']],
  ['起きる → 起きさせる → 起きさせた', ['起きる', '起きさせる', '起きさせた']],
  ['子どもが起きる → 母が子どもを起きさせる', ['子どもが起きる', '母が子どもを起きさせる']],
  ['子どもが本を読む → 母が子どもに本を読ませる', ['子どもが本を読む', '母が子どもに本を読ませる']]
]);

for (const [visible, expected] of speechFixtures) {
  const plan = tts.codeLineSpeechParts(visible);
  assert(plan.map((part) => part.text).join('') === visible, `TTS plan changed visible text: ${visible}`);
  assert(JSON.stringify(spokenParts(visible)) === JSON.stringify(expected), `unexpected TTS plan: ${visible}`);
}

assert(tts.inlineSpeechText('と／ば／たら／なら') === 'と。ば。たら。なら', 'inline alternatives need spoken pauses');
assert(tts.inlineSpeechText('～に基づいて') === 'にもとづいて', 'inline readings need authored pronunciation');
assert(tts.inlineSpeechText('前／後') === 'まえ。あと', 'ambiguous standalone kanji need authored readings');
assert(tts.inlineSpeechText('昨日') === 'きのう', 'standalone 昨日 needs an authored reading');
assert(tts.canSpeakNatural('昨日買った本'), 'unambiguous Japanese prose should remain speakable');
assert(!tts.canSpeakNatural('把て形和た形看成同一套声音变化'), 'mixed Chinese teaching prose must not be spoken as Japanese');

const decodeCode = (source) => source
  .replace(/<[^>]+>/g, '')
  .replace(/&gt;/g, '>')
  .replace(/&lt;/g, '<')
  .replace(/&amp;/g, '&');
const codeBlocks = [...html.matchAll(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)];
let auditedSpeechParts = 0;

for (const block of codeBlocks) {
  const lines = decodeCode(block[1]).replace(/\r/g, '').split('\n');
  for (const line of lines) {
    if (!/[ぁ-ゖァ-ヺー\uFF66-\uFF9F]/u.test(line)) continue;
    const plan = tts.codeLineSpeechParts(line);
    assert(plan.map((part) => part.text).join('') === line, `TTS plan changed a code line: ${line}`);
    const active = plan.filter((part) => part.spoken);
    assert(active.length > 0, `Japanese code line has no speech plan: ${line}`);
    for (const part of active) {
      assert(!tts.forbiddenSpokenPattern.test(part.spoken), `speech payload contains teaching notation: ${part.spoken}`);
      auditedSpeechParts += 1;
    }
  }
}

const htmlWithoutCodeBlocks = html.replace(/<pre><code[^>]*>[\s\S]*?<\/code><\/pre>/g, '');
const inlineCodes = [...htmlWithoutCodeBlocks.matchAll(/<code([^>]*)>([\s\S]*?)<\/code>/g)];
for (const inlineCode of inlineCodes) {
  const visible = decodeCode(inlineCode[2]).trim();
  const explicitJapanese = /\blang=["']ja["']/u.test(inlineCode[1]);
  if (!tts.canSpeakInline(visible, explicitJapanese)) continue;
  const spoken = tts.inlineSpeechText(visible);
  assert(spoken, `Japanese inline code has no speech text: ${visible}`);
  assert(!tts.forbiddenSpokenPattern.test(spoken), `inline speech contains teaching notation: ${spoken}`);
  auditedSpeechParts += 1;
}

console.log(`Static checks passed: ${Object.keys(guide.chapters).length} chapters, ${Object.keys(guide.sections).length} section notes, ${Object.keys(guide.glossary).length} terms, ${guide.roadmap.length} roadmap cards, ${auditedSpeechParts} speech parts.`);
