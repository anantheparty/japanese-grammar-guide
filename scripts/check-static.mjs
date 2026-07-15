import fs from 'node:fs';
import vm from 'node:vm';

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const html = read('index.html');
const app = read('app.js');
const styles = read('styles.css');
const dataSource = read('beginner-data.js');
const sandbox = { window: {} };

vm.runInNewContext(dataSource, sandbox, { filename: 'beginner-data.js' });
const guide = sandbox.window.__BEGINNER_GUIDE__;

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};
const hasTarget = (href) => typeof href === 'string'
  && href.startsWith('#')
  && html.includes(`id="${href.slice(1)}"`);

assert(guide && typeof guide === 'object', 'beginner guide data is missing');
assert(Object.keys(guide.chapters || {}).length === 30, 'expected 30 chapter notes');
assert(Object.keys(guide.glossary || {}).length >= 40, 'expected at least 40 glossary entries');
assert(Array.isArray(guide.roadmap) && guide.roadmap.length === 8, 'expected 8 roadmap cards');

for (let number = 1; number <= 30; number += 1) {
  const id = `chapter-${String(number).padStart(2, '0')}`;
  const chapter = guide.chapters[id];
  assert(chapter, `missing ${id}`);
  assert(html.includes(`id="${id}"`), `missing document target ${id}`);
  assert(chapter.goal && chapter.remember && chapter.steps?.length && chapter.examples?.length, `incomplete ${id}`);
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
const appScript = html.indexOf('<script src="app.js"></script>');
assert(dataScript !== -1 && dataScript < uiScript && uiScript < appScript, 'beginner scripts must load before app.js');
assert(!app.includes('.scrollIntoView('), 'directory tracking must not call scrollIntoView');
assert(/\[hidden\]\s*\{\s*display:\s*none\s*!important;\s*\}/.test(styles), 'hidden elements need an author-level rule');

console.log(`Static checks passed: ${Object.keys(guide.chapters).length} chapters, ${Object.keys(guide.glossary).length} terms, ${guide.roadmap.length} roadmap cards.`);
