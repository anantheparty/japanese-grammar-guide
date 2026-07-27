(() => {
  'use strict';

  const init = () => {
    const guide = window.__BEGINNER_GUIDE__;
    const book = document.querySelector('.book-content');
    if (!guide || !book) return;

    const chapters = guide.chapters && typeof guide.chapters === 'object' ? guide.chapters : {};
    const sectionNotes = guide.sections && typeof guide.sections === 'object' ? guide.sections : {};
    const sentenceAnalyses = Array.isArray(window.__SENTENCE_ANALYSES__) ? window.__SENTENCE_ANALYSES__ : [];
    const foundationGuides = Array.isArray(window.__FOUNDATION_GUIDES__) ? window.__FOUNDATION_GUIDES__ : [];
    const glossary = guide.glossary && typeof guide.glossary === 'object' ? guide.glossary : {};
    const roadmap = Array.isArray(guide.roadmap) ? guide.roadmap : [];
    const beginnerToggle = document.getElementById('beginnerToggle');
    const glossaryButton = document.getElementById('glossaryButton');
    const MODE_KEY = 'grammar-beginner-mode';
    let enabled = true;
    let lastFocused = null;
    let dialogUsesNativeModal = false;

    const element = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined && text !== null) node.textContent = String(text);
      return node;
    };

    const appendLabelledText = (parent, label, value, className = '') => {
      if (!value) return;
      const paragraph = element('p', className);
      paragraph.dataset.noSpeech = 'true';
      paragraph.append(element('strong', '', label), document.createTextNode(String(value)));
      parent.append(paragraph);
    };

    const appendMixedPoint = (parent, point, japanese) => {
      const text = String(point || '');
      const source = String(japanese || '');
      const chunks = source.split(/[\s。、，；：！？「」『』（）()［］【】〈〉《》…—・／/→←＋+＝=]+/u).filter(Boolean);
      const candidates = new Set();
      chunks.forEach((chunk) => {
        const chars = Array.from(chunk);
        for (let start = 0; start < chars.length; start += 1) {
          for (let length = 1; length <= Math.min(20, chars.length - start); length += 1) {
            const candidate = chars.slice(start, start + length).join('');
            if (/[ぁ-ゖァ-ヺー\uFF66-\uFF9F]/u.test(candidate)) candidates.add(candidate);
          }
        }
      });
      const ordered = [...candidates].sort((a, b) => [...b].length - [...a].length);
      let cursor = 0;
      let plainStart = 0;
      while (cursor < text.length) {
        const explicitMatch = ordered.find((candidate) => text.startsWith(candidate, cursor));
        const kanaMatch = text.slice(cursor).match(/^[ぁ-ゖァ-ヺー\uFF66-\uFF9F]+/u)?.[0] || '';
        const hanKanaCandidate = text.slice(cursor).match(/^[\u3400-\u9fff々〆ヵヶ]{1,6}[ぁ-ゖァ-ヺー\uFF66-\uFF9F]+/u)?.[0] || '';
        const hanPrefix = hanKanaCandidate.match(/^[\u3400-\u9fff々〆ヵヶ]+/u)?.[0] || '';
        const hanKanaMatch = hanPrefix && chunks.some((chunk) => chunk.includes(hanPrefix)) ? hanKanaCandidate : '';
        const match = [explicitMatch || '', kanaMatch, hanKanaMatch].sort((a, b) => b.length - a.length)[0];
        if (!match) {
          cursor += 1;
          continue;
        }
        if (cursor > plainStart) {
          const plain = element('span', '', text.slice(plainStart, cursor));
          plain.dataset.noSpeech = 'true';
          parent.append(plain);
        }
        const japanesePoint = element('span', 'beginner-japanese-point', match);
        japanesePoint.lang = 'ja';
        const particleReading = { は: 'わ', へ: 'え', を: 'お' }[match];
        if (particleReading) japanesePoint.dataset.spoken = particleReading;
        parent.append(japanesePoint);
        cursor += match.length;
        plainStart = cursor;
      }
      if (plainStart < text.length) {
        const plain = element('span', '', text.slice(plainStart));
        plain.dataset.noSpeech = 'true';
        parent.append(plain);
      }
    };

    const appendExample = (parent, example, className = 'beginner-example') => {
      if (!example) return;
      const row = element('div', className);
      const japanese = typeof example === 'string' ? example : example.japanese;
      const spoken = typeof example === 'object' ? example.spoken : '';
      const translation = typeof example === 'object' ? example.translation : '';
      const point = typeof example === 'object' ? (example.point || example.note) : '';

      if (japanese) {
        const line = element('p', 'beginner-example-line');
        const japaneseText = element('span', 'beginner-japanese', japanese);
        japaneseText.lang = 'ja';
        if (spoken) japaneseText.dataset.spoken = spoken;
        line.append(japaneseText);
        if (translation) {
          const translationText = element('span', 'beginner-translation', `　${translation}`);
          translationText.dataset.noSpeech = 'true';
          line.append(translationText);
        }
        row.append(line);
      }
      if (point) {
        const pointLine = element('p', 'beginner-example-point');
        appendMixedPoint(pointLine, point, japanese);
        row.append(pointLine);
      }
      parent.append(row);
    };

    const japaneseSpan = (example) => {
      const node = element('span', 'beginner-japanese', example?.japanese || '');
      node.lang = 'ja';
      if (example?.spoken) node.dataset.spoken = example.spoken;
      return node;
    };

    const sentenceJapaneseSpan = (text, spoken, className = '') => {
      const node = element('span', `beginner-japanese${className ? ` ${className}` : ''}`, text);
      node.lang = 'ja';
      if (spoken) node.dataset.spoken = spoken;
      return node;
    };

    const createSentenceCard = (analysis) => {
      const card = element('article', 'sentence-analysis-card');
      const heading = element('h3', 'sentence-analysis-title');
      heading.append(sentenceJapaneseSpan(analysis.match, analysis.spoken, 'sentence-analysis-japanese'));
      card.append(heading);

      const translation = element('p', 'sentence-analysis-translation', analysis.translation);
      translation.dataset.noSpeech = 'true';
      card.append(translation);

      const meta = element('div', 'sentence-analysis-meta');
      [
        ['述语', analysis.predicate],
        ['时态／极性', analysis.form]
      ].forEach(([label, value]) => {
        if (!value) return;
        const item = element('span', 'sentence-analysis-meta-item');
        item.dataset.noSpeech = 'true';
        item.append(element('strong', '', `${label}：`), document.createTextNode(value));
        meta.append(item);
      });
      card.append(meta);

      const tokenGrid = element('div', 'sentence-token-grid');
      (analysis.tokens || []).forEach((token) => {
        const tokenCard = element('div', 'sentence-token-card');
        const tokenHeader = element('div', 'sentence-token-header');
        const kind = element('span', 'sentence-token-kind', token.kind);
        kind.dataset.noSpeech = 'true';
        tokenHeader.append(sentenceJapaneseSpan(token.text, token.spoken, 'sentence-token-text'), kind);
        const role = element('p', 'sentence-token-role', token.role);
        role.dataset.noSpeech = 'true';
        tokenCard.append(tokenHeader, role);
        tokenGrid.append(tokenCard);
      });
      card.append(tokenGrid);

      if (analysis.note) {
        const note = element('p', 'sentence-analysis-note', analysis.note);
        note.dataset.noSpeech = 'true';
        card.append(note);
      }
      return card;
    };

    const createSentenceBreakdown = (analyses) => {
      const details = element('details', 'sentence-breakdown');
      details.dataset.sentenceCount = String(analyses.length);

      const summary = element('summary', 'sentence-breakdown-summary');
      summary.append(
        element('span', 'sentence-breakdown-kicker', '逐句拆解'),
        element('span', 'sentence-breakdown-summary-text', `${analyses.length} 句：查看名词、助词、动词与时态`)
      );
      details.append(summary);

      const body = element('div', 'sentence-breakdown-body');
      analyses.forEach((analysis) => body.append(createSentenceCard(analysis)));
      details.append(body);
      return details;
    };

    const installSentenceAnalyses = () => {
      if (!sentenceAnalyses.length) return;
      const ordered = sentenceAnalyses
        .filter((analysis) => analysis?.match)
        .sort((a, b) => b.match.length - a.match.length);

      book.querySelectorAll('pre code').forEach((code) => {
        const pre = code.closest('pre');
        if (!pre || pre.nextElementSibling?.classList.contains('sentence-breakdown')) return;
        const found = [];
        const seen = new Set();
        code.textContent.replace(/\r/g, '').split('\n').forEach((line) => {
          const visible = line.trim();
          if (!visible) return;
          const analysis = ordered.find((candidate) => visible.startsWith(candidate.match));
          if (!analysis || seen.has(analysis.match)) return;
          seen.add(analysis.match);
          found.push(analysis);
        });
        if (found.length) pre.after(createSentenceBreakdown(found));
      });
    };

    const createFoundationGuide = (entry) => {
      const details = element('details', 'foundation-guide');
      details.open = true;
      details.dataset.foundationTarget = entry.target;

      const summary = element('summary', 'foundation-guide-summary');
      summary.append(
        element('span', 'foundation-guide-kicker', '基础说明'),
        element('span', 'foundation-guide-summary-text', '先弄懂这是什么、怎么构成')
      );
      details.append(summary);

      const body = element('div', 'foundation-guide-body');
      appendLabelledText(body, '这是什么：', entry.plain, 'foundation-guide-plain');
      appendLabelledText(body, '基本结构：', entry.pattern, 'foundation-guide-pattern');

      if (entry.example?.japanese) {
        const example = element('div', 'foundation-guide-example');
        const exampleLine = element('p', 'foundation-guide-example-line');
        exampleLine.append(sentenceJapaneseSpan(
          entry.example.japanese,
          entry.example.spoken,
          'foundation-guide-japanese'
        ));
        if (entry.example.translation) {
          const translation = element('span', 'foundation-guide-translation', `　${entry.example.translation}`);
          translation.dataset.noSpeech = 'true';
          exampleLine.append(translation);
        }
        example.append(exampleLine);
        appendLabelledText(example, '拆开看：', entry.example.breakdown, 'foundation-guide-breakdown');
        body.append(example);
      }

      appendLabelledText(body, '先记住：', entry.remember, 'foundation-guide-remember');
      details.append(body);
      return details;
    };

    const installFoundationGuides = () => {
      foundationGuides.forEach((entry) => {
        if (!entry?.target) return;
        const heading = document.getElementById(entry.target);
        if (!heading || !book.contains(heading)) return;
        if (heading.nextElementSibling?.classList.contains('foundation-guide')) return;
        heading.after(createFoundationGuide(entry));
      });
    };

    const createChapterNote = (chapterId, chapter) => {
      const details = element('details', 'beginner-note');
      details.dataset.chapter = chapterId;

      const summary = element('summary', 'beginner-note-summary');
      summary.append(
        element('span', 'beginner-note-kicker', '初心者解读'),
        element('span', 'beginner-note-summary-text', '这章讲什么、怎么读、先记住什么')
      );
      details.append(summary);

      const body = element('div', 'beginner-note-body');
      appendLabelledText(body, '这章解决什么：', chapter.goal, 'beginner-goal');

      if (Array.isArray(chapter.steps) && chapter.steps.length) {
        const section = element('section', 'beginner-steps');
        section.append(element('h2', 'beginner-subtitle', '读懂顺序'));
        const list = element('ol', 'beginner-step-list');
        chapter.steps.forEach((step) => {
          const item = element('li', '', step);
          item.dataset.noSpeech = 'true';
          list.append(item);
        });
        section.append(list);
        body.append(section);
      }

      appendLabelledText(body, '先记住：', chapter.remember, 'beginner-remember');

      if (Array.isArray(chapter.examples) && chapter.examples.length) {
        const section = element('section', 'beginner-examples');
        section.append(element('h2', 'beginner-subtitle', '最小例子'));
        chapter.examples.forEach((example) => appendExample(section, example));
        body.append(section);
      }

      details.append(body);
      return details;
    };

    const installChapterNotes = () => {
      Object.entries(chapters).forEach(([chapterId, chapter]) => {
        const heading = document.getElementById(chapterId);
        if (!heading || !chapter || heading.nextElementSibling?.matches(`.beginner-note[data-chapter="${chapterId}"]`)) return;
        heading.insertAdjacentElement('afterend', createChapterNote(chapterId, chapter));
      });
    };

    const appendBreakdown = (parent, example, speechSource = '') => {
      const card = element('article', 'beginner-breakdown-card');
      const comparison = element('p', 'beginner-comparison-line');
      const arrow = element('span', 'beginner-comparison-arrow', example.separator || '→');
      arrow.dataset.noSpeech = 'true';
      comparison.append(japaneseSpan(example.before), arrow, japaneseSpan(example.after));
      card.append(comparison);
      [
        [example.relationLabel || '不变的关系：', example.relation],
        [example.effectLabel || '新增的信息：', example.effect]
      ].forEach(([label, value]) => {
        const detail = element('p', 'beginner-breakdown-detail');
        const detailLabel = element('strong', '', label);
        detailLabel.dataset.noSpeech = 'true';
        detail.append(detailLabel);
        appendMixedPoint(detail, value, `${example.before?.japanese || ''} ${example.after?.japanese || ''} ${speechSource}`);
        card.append(detail);
      });
      parent.append(card);
    };

    const createSectionNote = (sectionId, note) => {
      const details = element('details', 'beginner-note beginner-section-note');
      details.dataset.section = sectionId;
      details.open = true;

      const summary = element('summary', 'beginner-note-summary');
      summary.append(
        element('span', 'beginner-note-kicker', '初心者详解'),
        element('span', 'beginner-note-summary-text', note.title || '逐步拆开这一节')
      );
      details.append(summary);

      const body = element('div', 'beginner-note-body beginner-section-body');
      const speechSource = [
        note.speechSource || '',
        ...(note.concepts || []).map((concept) => concept?.japanese || ''),
        ...[...(note.stackedExamples || []), ...(note.replacementExamples || [])]
          .flatMap((example) => [example?.before?.japanese || '', example?.after?.japanese || ''])
      ].join(' ');
      const intro = element('p', 'beginner-section-intro');
      appendMixedPoint(intro, note.intro, speechSource);
      body.append(intro);

      if (Array.isArray(note.concepts) && note.concepts.length) {
        const grid = element('div', 'beginner-concept-grid');
        note.concepts.forEach((concept) => {
          const card = element('article', 'beginner-concept-card');
          const conceptTitle = element('h3', 'beginner-concept-title', concept.label);
          conceptTitle.dataset.noSpeech = 'true';
          const conceptText = element('p', 'beginner-concept-text');
          appendMixedPoint(conceptText, concept.text, speechSource);
          card.append(conceptTitle, conceptText);
          grid.append(card);
        });
        body.append(grid);
      }

      if (Array.isArray(note.stackedExamples) && note.stackedExamples.length) {
        const section = element('section', 'beginner-breakdown-section');
        section.append(element('h2', 'beginner-subtitle', note.stackedTitle || '一、格助词保留，は／も接在后面'));
        const explanation = element('p', 'beginner-section-lead');
        appendMixedPoint(explanation, note.stackedLead || '从左到右比较：前一句只表达基础关系，后一句在这个关系上再增加对比或“也”。', speechSource);
        const list = element('div', 'beginner-breakdown-list');
        note.stackedExamples.forEach((example) => appendBreakdown(list, example, speechSource));
        section.append(explanation, list);
        body.append(section);
      }

      if (Array.isArray(note.replacementExamples) && note.replacementExamples.length) {
        const section = element('section', 'beginner-breakdown-section');
        section.append(element('h2', 'beginner-subtitle', note.replacementTitle || '二、が／を不同时保留'));
        const explanation = element('p', 'beginner-section-lead');
        appendMixedPoint(explanation, note.replacementIntro, speechSource);
        const list = element('div', 'beginner-breakdown-list');
        note.replacementExamples.forEach((example) => appendBreakdown(list, example, speechSource));
        section.append(explanation, list);
        body.append(section);
      }

      if (note.analysisNote) {
        const analysis = element('p', 'beginner-analysis-note');
        const analysisLabel = element('strong', '', note.analysisLabel || '“还原”是什么意思：');
        analysisLabel.dataset.noSpeech = 'true';
        analysis.append(analysisLabel);
        appendMixedPoint(analysis, note.analysisNote, speechSource);
        body.append(analysis);
      }

      if (Array.isArray(note.steps) && note.steps.length) {
        const section = element('section', 'beginner-steps');
        section.append(element('h2', 'beginner-subtitle', note.stepsTitle || '遇到新句子时这样判断'));
        const list = element('ol', 'beginner-step-list');
        note.steps.forEach((step) => {
          const item = element('li');
          appendMixedPoint(item, step, speechSource);
          list.append(item);
        });
        section.append(list);
        body.append(section);
      }

      if (note.remember) {
        const remember = element('p', 'beginner-remember');
        const rememberLabel = element('strong', '', '先记住：');
        rememberLabel.dataset.noSpeech = 'true';
        remember.append(rememberLabel);
        appendMixedPoint(remember, note.remember, speechSource);
        body.append(remember);
      }
      details.append(body);
      return details;
    };

    const installSectionNotes = () => {
      Object.entries(sectionNotes).forEach(([sectionId, note]) => {
        const heading = document.getElementById(sectionId);
        if (!heading || !note || book.querySelector(`.beginner-note[data-section="${sectionId}"]`)) return;

        let sibling = heading.nextElementSibling;
        let callout = null;
        while (sibling && !sibling.matches('h1, h2')) {
          if (!callout && sibling.matches('blockquote.callout')) callout = sibling;
          sibling = sibling.nextElementSibling;
        }

        const sectionNote = createSectionNote(sectionId, note);
        if (callout) callout.before(sectionNote);
        else if (sibling) sibling.before(sectionNote);
        else book.append(sectionNote);
      });
    };

    const createRoadmap = () => {
      const details = element('details', 'beginner-roadmap');
      details.open = true;
      const summary = element('summary', 'beginner-roadmap-summary');
      summary.append(
        element('span', 'beginner-note-kicker', '初心者拆解'),
        element('span', 'beginner-note-summary-text', '8 个核心概念：先看例子，再进入对应章节')
      );
      details.append(summary);

      const body = element('div', 'beginner-roadmap-body');
      const grid = element('div', 'beginner-roadmap-grid');

      roadmap.forEach((item, itemIndex) => {
        if (!item) return;
        const card = element('article', 'beginner-roadmap-card');
        const heading = element('h3', 'beginner-roadmap-title');
        const link = element('a', 'beginner-roadmap-link', item.label || `第 ${itemIndex + 1} 项`);
        link.href = typeof item.href === 'string' && item.href.startsWith('#') ? item.href : '#top';
        heading.append(link);
        card.append(heading);
        if (item.plain) {
          const plain = element('p', 'beginner-roadmap-plain', item.plain);
          plain.dataset.noSpeech = 'true';
          card.append(plain);
        }
        if (Array.isArray(item.links) && item.links.length) {
          const related = element('nav', 'beginner-roadmap-links');
          related.setAttribute('aria-label', `${item.label || '本项'}的相关章节`);
          item.links.forEach((relatedItem) => {
            if (!relatedItem || typeof relatedItem.href !== 'string' || !relatedItem.href.startsWith('#')) return;
            const relatedLink = element('a', 'beginner-roadmap-related', relatedItem.label || '查看正文');
            relatedLink.href = relatedItem.href;
            related.append(relatedLink);
          });
          card.append(related);
        }
        appendExample(card, item.example, 'beginner-roadmap-example');
        grid.append(card);
      });

      body.append(grid);
      details.append(body);
      return details;
    };

    const installRoadmap = () => {
      const heading = document.getElementById('1-4-核心语法的最低集合');
      if (!heading || !roadmap.length || heading.nextElementSibling?.classList.contains('beginner-roadmap')) return;
      heading.insertAdjacentElement('afterend', createRoadmap());
    };

    const isStandaloneOccurrence = (term, text, index) => {
      if ([...term].length > 1) return true;
      const wordLike = /[\p{L}\p{N}]/u;
      const before = index > 0 ? text[index - 1] : '';
      const after = index + term.length < text.length ? text[index + term.length] : '';
      return (!before || !wordLike.test(before)) && (!after || !wordLike.test(after));
    };

    const eligibleGlossaryNode = (node) => {
      const parent = node.parentElement;
      if (!parent || !node.nodeValue?.trim()) return false;
      return !parent.closest([
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'a', 'button', 'code', 'pre', 'script', 'style',
        'textarea', 'select', 'option', 'kbd', 'samp', 'svg', 'math', 'dialog', '[data-no-glossary]',
        '.beginner-note', '.beginner-roadmap', '.sentence-breakdown', '.foundation-guide',
        '.glossary-dialog', '.term-trigger'
      ].join(','));
    };

    const findFirstTermNode = (term) => {
      const walker = document.createTreeWalker(book, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => eligibleGlossaryNode(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
      });
      while (walker.nextNode()) {
        const node = walker.currentNode;
        let index = node.nodeValue.indexOf(term);
        while (index !== -1) {
          if (isStandaloneOccurrence(term, node.nodeValue, index)) return { node, index };
          index = node.nodeValue.indexOf(term, index + term.length);
        }
      }
      return null;
    };

    const createTermTrigger = (term) => {
      const button = element('button', 'term-trigger', term);
      button.type = 'button';
      button.dataset.term = term;
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', 'glossaryDialog');
      button.setAttribute('aria-label', `解释术语：${term}`);
      button.title = `用白话解释“${term}”`;
      return button;
    };

    const installGlossaryTriggers = () => {
      const terms = Object.keys(glossary).sort((a, b) => [...b].length - [...a].length);
      terms.forEach((term) => {
        const match = findFirstTermNode(term);
        if (!match) return;
        const { node, index } = match;
        const fragment = document.createDocumentFragment();
        if (index) fragment.append(document.createTextNode(node.nodeValue.slice(0, index)));
        fragment.append(createTermTrigger(term));
        const end = index + term.length;
        if (end < node.nodeValue.length) fragment.append(document.createTextNode(node.nodeValue.slice(end)));
        node.replaceWith(fragment);
      });
    };

    const safeId = (term, index) => `glossary-term-${index + 1}-${Array.from(term).map((char) => char.codePointAt(0).toString(16)).join('-')}`;

    const ensureDialog = () => {
      let dialog = document.getElementById('glossaryDialog');
      if (!dialog) {
        dialog = element('dialog', 'glossary-dialog');
        dialog.id = 'glossaryDialog';
        document.body.append(dialog);
      }
      dialog.setAttribute('aria-labelledby', 'glossaryTitle');
      dialog.setAttribute('aria-modal', 'true');

      let shell = dialog.querySelector('.glossary-shell');
      if (!shell) {
        shell = element('div', 'glossary-shell');
        dialog.append(shell);
      }

      let title = document.getElementById('glossaryTitle');
      if (!title) {
        title = element('h2', '', '初心者术语表');
        title.id = 'glossaryTitle';
        shell.prepend(title);
      }

      let close = document.getElementById('glossaryClose');
      if (!close) {
        close = element('button', 'icon-button glossary-close', '×');
        close.id = 'glossaryClose';
        close.type = 'button';
        close.setAttribute('aria-label', '关闭术语表');
        shell.prepend(close);
      }

      let content = document.getElementById('glossaryContent');
      if (!content) {
        content = element('div');
        content.id = 'glossaryContent';
        shell.append(content);
      }

      return { dialog, close, content };
    };

    const buildGlossary = () => {
      const refs = ensureDialog();
      const { dialog, close, content } = refs;
      if (content.dataset.ready === 'true') return { ...refs, selectTerm: () => {}, search: null };
      content.dataset.ready = 'true';

      const tools = element('div', 'glossary-tools');
      const label = element('label', 'glossary-search-label', '筛选术语');
      label.htmlFor = 'glossarySearch';
      const search = element('input', 'glossary-search');
      search.id = 'glossarySearch';
      search.type = 'search';
      search.autocomplete = 'off';
      search.placeholder = '输入“作用域”“从句”…';
      label.append(search);
      tools.append(label);

      const layout = element('div', 'glossary-layout');
      const indexPanel = element('nav', 'glossary-index');
      indexPanel.setAttribute('aria-label', '术语索引');
      const list = element('ul', 'glossary-list');
      const empty = element('p', 'glossary-empty', '没有匹配的术语。');
      empty.id = 'glossaryEmpty';
      empty.hidden = true;
      const details = element('div', 'glossary-details');
      details.id = 'glossaryDetails';
      details.setAttribute('aria-live', 'polite');

      const termEntries = Object.entries(glossary);
      const listItems = new Map();
      const termButtons = new Map();
      const panels = new Map();

      termEntries.forEach(([term, entry], index) => {
        const panelId = safeId(term, index);
        const item = element('li', 'glossary-list-item');
        const button = element('button', 'glossary-term-button', term);
        button.type = 'button';
        button.dataset.term = term;
        button.setAttribute('aria-controls', panelId);
        button.setAttribute('aria-pressed', 'false');
        item.append(button);
        list.append(item);
        listItems.set(term, item);
        termButtons.set(term, button);

        const panel = element('section', 'glossary-detail-panel');
        panel.id = panelId;
        panel.dataset.term = term;
        panel.hidden = true;
        const panelTitle = element('h3', 'glossary-detail-title', term);
        panelTitle.tabIndex = -1;
        panel.append(panelTitle);
        appendLabelledText(panel, '一句话解释：', entry?.definition, 'glossary-definition');
        appendLabelledText(panel, '为什么要懂：', entry?.why, 'glossary-why');
        if (entry?.example) {
          const exampleSection = element('div', 'glossary-example');
          exampleSection.append(element('h4', 'glossary-detail-subtitle', '最小例子'));
          appendExample(exampleSection, entry.example, 'glossary-example-card');
          panel.append(exampleSection);
        }
        if (typeof entry?.target === 'string' && entry.target.startsWith('#')) {
          const link = element('a', 'glossary-read-more', '去正文看精确说明 →');
          link.href = entry.target;
          panel.append(link);
        }
        details.append(panel);
        panels.set(term, panel);
      });

      indexPanel.append(list, empty);
      layout.append(indexPanel, details);
      content.append(tools, layout);

      let activeTerm = termEntries[0]?.[0] || '';
      const selectTerm = (term, focusDetail = false) => {
        if (!panels.has(term)) term = termEntries[0]?.[0];
        if (!term || !panels.has(term)) return;
        activeTerm = term;
        panels.forEach((panel, name) => { panel.hidden = name !== term; });
        termButtons.forEach((button, name) => button.setAttribute('aria-pressed', String(name === term)));
        if (focusDetail) {
          const heading = panels.get(term).querySelector('.glossary-detail-title');
          window.requestAnimationFrame(() => heading?.focus({ preventScroll: false }));
        }
      };

      termButtons.forEach((button, term) => button.addEventListener('click', () => selectTerm(term)));
      selectTerm(activeTerm);

      search.addEventListener('input', () => {
        const query = search.value.toLocaleLowerCase().replace(/\s+/g, ' ').trim();
        let visibleCount = 0;
        termEntries.forEach(([term, entry]) => {
          const haystack = [term, entry?.definition, entry?.why].filter(Boolean).join(' ').toLocaleLowerCase();
          const visible = !query || haystack.includes(query);
          listItems.get(term).hidden = !visible;
          if (visible) visibleCount += 1;
        });
        empty.hidden = visibleCount !== 0;
      });

      return { dialog, close, content, search, selectTerm, get activeTerm() { return activeTerm; } };
    };

    installSentenceAnalyses();
    installFoundationGuides();
    installGlossaryTriggers();
    installChapterNotes();
    installSectionNotes();
    installRoadmap();
    const glossaryUi = buildGlossary();
    const { dialog, close, search, selectTerm } = glossaryUi;

    const restoreFocus = () => {
      const target = lastFocused;
      lastFocused = null;
      if (target?.isConnected) window.requestAnimationFrame(() => target.focus());
    };

    const isDialogOpen = () => dialog.hasAttribute('open') && !dialog.hidden;

    const closeDialog = () => {
      if (!isDialogOpen()) return;
      if (typeof dialog.close === 'function') {
        try {
          dialog.close();
          return;
        } catch (_) {
          // Fall through for browsers that expose an incomplete dialog API.
        }
      }
      dialog.removeAttribute('open');
      dialog.hidden = true;
      document.body.classList.remove('glossary-open');
      restoreFocus();
    };

    const showDialog = () => {
      dialog.hidden = false;
      dialogUsesNativeModal = false;
      if (typeof dialog.showModal === 'function' && !dialog.open) {
        try {
          dialog.showModal();
          dialogUsesNativeModal = true;
        } catch (_) {
          dialog.setAttribute('open', '');
        }
      } else {
        dialog.setAttribute('open', '');
      }
      document.body.classList.add('glossary-open');
    };

    const openGlossary = (term = '', focusDetail = false) => {
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (term) selectTerm(term, false);
      showDialog();
      if (focusDetail && term) selectTerm(term, true);
      else window.requestAnimationFrame(() => search?.focus());
    };

    glossaryButton?.addEventListener('click', () => openGlossary());
    close.addEventListener('click', closeDialog);
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeDialog();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('glossary-open');
      restoreFocus();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target.closest('.glossary-read-more')) {
        lastFocused = null;
        closeDialog();
        return;
      }
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !dialogUsesNativeModal) {
        event.preventDefault();
        closeDialog();
        return;
      }
      if (event.key !== 'Tab' || dialogUsesNativeModal) return;
      const focusable = [...dialog.querySelectorAll('button:not([disabled]):not([hidden]), input:not([disabled]):not([hidden]), a[href]:not([hidden]), [tabindex]:not([tabindex="-1"]):not([hidden])')]
        .filter((node) => node.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    book.addEventListener('click', (event) => {
      const trigger = event.target.closest('.term-trigger[data-term]');
      if (!trigger || trigger.disabled || !book.contains(trigger)) return;
      openGlossary(trigger.dataset.term, true);
    });

    const readSavedMode = () => {
      try {
        const saved = localStorage.getItem(MODE_KEY);
        return saved === null ? true : saved !== 'false';
      } catch (_) {
        return true;
      }
    };

    const setMode = (next, persist = false) => {
      enabled = Boolean(next);
      document.body.classList.toggle('beginner-enabled', enabled);
      beginnerToggle?.setAttribute('aria-pressed', String(enabled));
      if (beginnerToggle) {
        beginnerToggle.dataset.state = enabled ? 'on' : 'off';
        beginnerToggle.title = enabled ? '隐藏初心者解读' : '显示初心者解读';
      }
      book.querySelectorAll('.term-trigger').forEach((trigger) => {
        trigger.disabled = !enabled;
        trigger.tabIndex = enabled ? 0 : -1;
      });
      if (!enabled && isDialogOpen()) closeDialog();
      if (persist) {
        try { localStorage.setItem(MODE_KEY, String(enabled)); } catch (_) { /* Storage can be unavailable. */ }
      }
      document.dispatchEvent(new CustomEvent('beginner-mode-change', { detail: { enabled } }));
    };

    setMode(readSavedMode());
    beginnerToggle?.addEventListener('click', () => setMode(!enabled, true));
  };

  if (document.querySelector('.book-content')) init();
  else document.addEventListener('DOMContentLoaded', init, { once: true });
})();
