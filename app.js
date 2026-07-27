(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const searchInput = document.getElementById('siteSearch');
  const searchPanel = document.getElementById('searchPanel');
  const searchResults = document.getElementById('searchResults');
  const searchCount = document.getElementById('searchCount');
  const searchEmpty = document.getElementById('searchEmpty');
  const progressBar = document.getElementById('progressBar');
  const toTop = document.getElementById('toTop');
  const currentSection = document.getElementById('currentSection');
  const toast = document.getElementById('toast');
  const menuButton = document.getElementById('menuButton');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const speechStop = document.getElementById('speechStop');
  const bookContent = document.querySelector('.book-content');
  const glossaryDialog = document.getElementById('glossaryDialog');
  const speechRoots = [bookContent, glossaryDialog].filter(Boolean);
  const staticIndex = Array.isArray(window.__GRAMMAR_SEARCH__) ? window.__GRAMMAR_SEARCH__ : [];
  const indexById = new Map(staticIndex.map((item) => [String(item.id), item]));
  bookContent?.querySelectorAll('h1[id], h2[id]').forEach((heading) => {
    const text = [];
    let node = heading.nextElementSibling;
    while (node && !node.matches('h1, h2')) {
      text.push(node.textContent);
      node = node.nextElementSibling;
    }
    indexById.set(heading.id, {
      id: heading.id,
      title: heading.textContent.replace(/#$/, '').trim(),
      level: Number(heading.tagName.slice(1)),
      text: text.join(' ').replace(/\s+/g, ' ').trim()
    });
  });
  const index = [...indexById.values()];
  const ttsRules = window.__JAPANESE_TTS__;
  let toastTimer;

  const showToast = (message, duration = 1600) => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), duration);
  };

  const preferredTheme = () => {
    const saved = localStorage.getItem('grammar-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  root.dataset.theme = preferredTheme();

  document.getElementById('themeButton').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('grammar-theme', next);
    showToast(next === 'dark' ? '已切换到深色主题' : '已切换到浅色主题');
  });

  let fontScale = Number(localStorage.getItem('grammar-font-scale') || '1');
  if (!Number.isFinite(fontScale)) fontScale = 1;
  const setFontScale = (value) => {
    fontScale = Math.min(1.22, Math.max(.86, Number(value.toFixed(2))));
    root.style.setProperty('--font-scale', String(fontScale));
    localStorage.setItem('grammar-font-scale', String(fontScale));
  };
  setFontScale(fontScale);
  document.getElementById('fontDown').addEventListener('click', () => setFontScale(fontScale - .06));
  document.getElementById('fontUp').addEventListener('click', () => setFontScale(fontScale + .06));
  document.getElementById('fontReset').addEventListener('click', () => setFontScale(1));

  const normalize = (text) => text.toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  const escapeHtml = (text) => text.replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  })[char]);

  const renderSearch = () => {
    const query = normalize(searchInput.value);
    if (!query) {
      searchPanel.hidden = true;
      searchResults.innerHTML = '';
      return;
    }
    const tokens = query.split(' ').filter(Boolean);
    const scored = index.map((item) => {
      const title = normalize(item.title || '');
      const text = normalize(item.text || '');
      let score = 0;
      for (const token of tokens) {
        if (title === token) score += 14;
        else if (title.includes(token)) score += 7;
        if (text.includes(token)) score += 2;
      }
      if (String(item.id).startsWith('chapter-')) score += .2;
      return { ...item, score };
    }).filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.level - b.level)
      .slice(0, 24);

    searchPanel.hidden = false;
    searchCount.textContent = scored.length ? `${scored.length} 项` : '';
    searchEmpty.hidden = scored.length > 0;
    searchResults.innerHTML = scored.map((item) => {
      const snippet = (item.text || '').slice(0, 145);
      return `<a class="search-result" href="#${escapeHtml(String(item.id))}"><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(snippet)}</p></a>`;
    }).join('');
  };
  searchInput.addEventListener('input', renderSearch);
  searchInput.addEventListener('focus', renderSearch);
  searchResults.addEventListener('click', () => {
    searchPanel.hidden = true;
    searchInput.blur();
    body.classList.remove('sidebar-open');
  });

  // Japanese click-to-speak -------------------------------------------------
  // Kana is the reliable signal for Japanese in mixed Chinese/Japanese prose.
  // Code examples use a separate speech plan so visual teaching notation never
  // becomes literal audio. Explicit readings live in tts-rules.js.
  const KANA_PATTERN = /[ぁ-ゖァ-ヺー\uFF66-\uFF9F]/u;
  const JAPANESE_RUN_PATTERN = /[\u3400-\u9fff々〆ヵヶぁ-ゖァ-ヺー\uFF66-\uFF9F]+/gu;
  const speechSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let japaneseVoices = [];
  let currentSpeechButton = null;
  let speechRun = 0;

  const speechText = (text) => text.replace(/\s+/g, ' ').trim();
  const speechLabel = (text) => {
    const compact = speechText(text);
    return compact.length > 56 ? `${compact.slice(0, 56)}…` : compact;
  };

  const createSpeechButton = (spokenText, className, visibleText = spokenText) => {
    const button = document.createElement('button');
    const compact = ttsRules ? ttsRules.normalizeSpoken(spokenText) : speechText(spokenText);
    button.type = 'button';
    button.className = `speakable ${className}`;
    button.dataset.speech = compact;
    button.setAttribute('aria-label', `播放日语：${speechLabel(compact)}`);
    button.setAttribute('aria-pressed', 'false');
    button.title = '点击播放日语发音';
    button.lang = 'ja';
    button.textContent = visibleText;
    return button;
  };

  const decorateCodeExamples = (rootElement) => {
    rootElement.querySelectorAll('pre code').forEach((code) => {
      if (code.dataset.speechDecorated !== undefined) return;
      code.dataset.speechDecorated = '';
      if (code.closest('[data-no-speech]')) return;

      const authoredBlock = code.dataset.spoken;
      if (authoredBlock) {
        const spoken = ttsRules?.normalizeSpoken(authoredBlock) || '';
        if (!spoken) return;
        const visible = code.textContent;
        code.replaceChildren(createSpeechButton(spoken, 'speak-line', visible));
        return;
      }

      const lines = code.textContent.replace(/\r\n?/g, '\n').split('\n');
      const fragment = document.createDocumentFragment();
      lines.forEach((line, lineIndex) => {
        const parts = ttsRules?.codeLineSpeechParts(line) || [{ text: line, spoken: '' }];
        const spokenParts = parts.filter((part) => part.spoken);
        const wholeLine = spokenParts.length === 1
          && parts.length === 1
          && parts[0].text === line;

        parts.forEach((part) => {
          if (part.spoken) {
            fragment.append(createSpeechButton(
              part.spoken,
              wholeLine ? 'speak-line' : 'speak-code-part',
              part.text
            ));
          } else {
            fragment.append(document.createTextNode(part.text));
          }
        });
        if (lineIndex < lines.length - 1) fragment.append(document.createTextNode('\n'));
      });
      code.replaceChildren(fragment);
    });

    rootElement.querySelectorAll('code:not(pre code)').forEach((code) => {
      const text = speechText(code.textContent);
      if (!text || code.closest('a, button, [data-no-speech]') || code.dataset.speechDecorated !== undefined) return;
      const authored = code.dataset.spoken;
      const explicitJapanese = code.lang === 'ja' || Boolean(authored);
      if (!ttsRules?.canSpeakInline(text, explicitJapanese)) return;
      const spoken = authored
        ? ttsRules.normalizeSpoken(authored)
        : ttsRules.inlineSpeechText(text);
      if (!spoken) return;

      code.dataset.speechDecorated = '';
      const button = createSpeechButton(spoken, 'speak-inline', '');
      code.lang = 'ja';
      code.replaceWith(button);
      button.append(code);
    });
  };

  const decorateAuthoredSpeech = (rootElement) => {
    const authoredElements = [
      ...(rootElement instanceof Element && rootElement.matches('[data-spoken]') ? [rootElement] : []),
      ...rootElement.querySelectorAll('[data-spoken]')
    ];
    authoredElements.forEach((element) => {
      if (
        !element.dataset.spoken
        || element.matches('code, pre')
        || element.closest('a, button, script, style, [data-no-speech]')
      ) return;

      const spoken = ttsRules?.normalizeSpoken(element.dataset.spoken) || '';
      if (!spoken) return;
      const button = createSpeechButton(spoken, 'speak-fragment speak-authored', '');
      element.replaceWith(button);
      button.append(element);
    });
  };

  const decorateJapaneseText = (rootElement) => {
    const walker = document.createTreeWalker(rootElement, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent || !KANA_PATTERN.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        if (!parent.closest('p, li, td, th, blockquote')) return NodeFilter.FILTER_REJECT;
        if (parent.closest('code, pre, a, button, script, style, [data-no-speech]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach((node) => {
      const source = node.nodeValue;
      const matches = [...source.matchAll(JAPANESE_RUN_PATTERN)]
        .filter((match) => KANA_PATTERN.test(match[0]) && ttsRules?.canSpeakNatural(match[0]));
      if (!matches.length) return;

      const fragment = document.createDocumentFragment();
      let cursor = 0;
      matches.forEach((match) => {
        const start = match.index;
        if (start > cursor) fragment.append(document.createTextNode(source.slice(cursor, start)));
        fragment.append(createSpeechButton(match[0], 'speak-fragment', match[0]));
        cursor = start + match[0].length;
      });
      if (cursor < source.length) fragment.append(document.createTextNode(source.slice(cursor)));
      node.replaceWith(fragment);
    });
  };

  const refreshJapaneseVoices = () => {
    if (!speechSupported) return;
    japaneseVoices = window.speechSynthesis.getVoices()
      .filter((voice) => /^ja(?:-|_)/i.test(voice.lang));
  };

  const preferredJapaneseVoice = () => japaneseVoices.find((voice) =>
    /^ja[-_]JP$/i.test(voice.lang) && voice.localService
  ) || japaneseVoices.find((voice) => /^ja[-_]JP$/i.test(voice.lang))
    || japaneseVoices.find((voice) => voice.localService)
    || japaneseVoices[0];

  const clearSpeakingState = () => {
    if (currentSpeechButton) {
      currentSpeechButton.classList.remove('is-speaking');
      currentSpeechButton.setAttribute('aria-pressed', 'false');
    }
    currentSpeechButton = null;
    body.classList.remove('is-speaking');
    speechStop.hidden = true;
  };

  const stopSpeech = (announce = false) => {
    speechRun += 1;
    if (speechSupported) window.speechSynthesis.cancel();
    const wasSpeaking = Boolean(currentSpeechButton);
    clearSpeakingState();
    if (announce && wasSpeaking) showToast('已停止日语朗读');
  };

  const speakJapanese = (text, button) => {
    const compact = speechText(text);
    if (!compact) return;
    if (!speechSupported) {
      showToast('当前浏览器不支持语音朗读，请尝试最新版 Safari、Chrome 或 Edge。', 3200);
      return;
    }

    speechRun += 1;
    const thisRun = speechRun;
    window.speechSynthesis.cancel();
    clearSpeakingState();

    const utterance = new SpeechSynthesisUtterance(compact);
    const voice = preferredJapaneseVoice();
    utterance.lang = 'ja-JP';
    utterance.rate = .9;
    utterance.pitch = 1;
    utterance.volume = 1;
    if (voice) utterance.voice = voice;

    currentSpeechButton = button;
    button.classList.add('is-speaking');
    button.setAttribute('aria-pressed', 'true');
    body.classList.add('is-speaking');
    speechStop.hidden = false;

    utterance.onend = () => {
      if (thisRun === speechRun) clearSpeakingState();
    };
    utterance.onerror = (event) => {
      if (thisRun !== speechRun) return;
      clearSpeakingState();
      if (event.error !== 'canceled' && event.error !== 'interrupted') {
        showToast('这次没有成功播放，请确认设备已安装日语语音。', 2800);
      }
    };

    // Keep this inside the click task so mobile browsers retain user activation.
    if (thisRun === speechRun) window.speechSynthesis.speak(utterance);
  };

  const decorateSpeechContent = (rootElement) => {
    if (!(rootElement instanceof Element || rootElement instanceof DocumentFragment)) return;
    decorateCodeExamples(rootElement);
    decorateAuthoredSpeech(rootElement);
    decorateJapaneseText(rootElement);
  };

  speechRoots.forEach(decorateSpeechContent);
  document.addEventListener('beginner:content-updated', (event) => {
    decorateSpeechContent(event.detail?.root);
  });

  if (speechSupported) {
    refreshJapaneseVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', refreshJapaneseVoices);
  } else {
    body.classList.add('speech-unavailable');
    speechStop.hidden = true;
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('.speakable[data-speech]');
    if (!button || !speechRoots.some((rootElement) => rootElement.contains(button))) return;
    event.preventDefault();
    event.stopPropagation();
    speakJapanese(button.dataset.speech, button);
  });
  speechStop.addEventListener('click', () => stopSpeech(true));
  addEventListener('pagehide', () => stopSpeech(false));

  document.addEventListener('keydown', (event) => {
    const tag = document.activeElement?.tagName;
    if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      event.preventDefault();
      searchInput.focus();
    }
    if (event.key === 'Escape') {
      stopSpeech(false);
      searchPanel.hidden = true;
      body.classList.remove('sidebar-open');
      menuButton?.setAttribute('aria-expanded', 'false');
      searchInput.blur();
    }
  });
  document.addEventListener('click', (event) => {
    if (!searchPanel.hidden && !searchPanel.contains(event.target) && !searchInput.closest('.search-box').contains(event.target)) {
      searchPanel.hidden = true;
    }
  });

  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const percent = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    toTop.classList.toggle('is-visible', doc.scrollTop > 900);
  };
  addEventListener('scroll', updateProgress, { passive: true });
  addEventListener('resize', updateProgress);
  updateProgress();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  const navLinks = [...document.querySelectorAll('.toc-link, .toc-part[href], .toc-home')];
  const chapter10Link = navLinks.find((link) => link.getAttribute('href') === '#chapter-10');
  const chapter10Label = [...(chapter10Link?.childNodes || [])]
    .find((node) => node.nodeType === Node.TEXT_NODE);
  if (chapter10Link && chapter10Label) {
    chapter10Label.nodeValue = '第10章　助词基础与格助词';
    chapter10Link.dataset.searchTitle = '第10章　助词基础与格助词';
  }
  const linkById = new Map(navLinks.map((link) => [link.getAttribute('href').slice(1), link]));
  const headings = [...document.querySelectorAll('.book-content h1[id], .book-content h2[id]')];
  const primaryHeadings = [...document.querySelectorAll('.book-content h1[id]')]
    .filter((heading) => linkById.has(heading.id));
  const partHeadings = [...document.querySelectorAll('.book-content h2[id^="part-"]')]
    .filter((heading) => linkById.has(heading.id));
  let activeNavId = '';

  const headingTitle = (heading) => heading.textContent.replace(/#$/, '').trim();
  const lastHeadingBefore = (candidates, marker) => {
    if (!candidates.length) return null;
    let current = candidates[0];
    let low = 0;
    let high = candidates.length - 1;
    while (low <= high) {
      const middle = Math.floor((low + high) / 2);
      const heading = candidates[middle];
      if (heading.getBoundingClientRect().top <= marker) {
        current = heading;
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
    return current;
  };
  const setActive = (navId, sectionId, title) => {
    if (navId !== activeNavId) {
      navLinks.forEach((link) => link.classList.remove('is-active'));
      activeNavId = navId;
      const link = linkById.get(navId);
      if (!link) return;
      link.classList.add('is-active');
      const sidebar = document.getElementById('sidebar');
      const linkRect = link.getBoundingClientRect();
      const sideRect = sidebar.getBoundingClientRect();
      // Only move the directory itself. scrollIntoView() here can interrupt
      // the page's smooth, long-distance jump to a hash target.
      if (linkRect.top < sideRect.top) {
        sidebar.scrollTop += linkRect.top - sideRect.top - 8;
      } else if (linkRect.bottom > sideRect.bottom) {
        sidebar.scrollTop += linkRect.bottom - sideRect.bottom + 8;
      }
    }
    currentSection.textContent = title;
    currentSection.href = `#${sectionId}`;
  };

  const updateActiveSection = () => {
    const topbar = document.querySelector('.topbar');
    const marker = (topbar?.getBoundingClientRect().bottom || 0) + 20;
    const doc = document.documentElement;
    const atPageEnd = doc.scrollTop + doc.clientHeight >= doc.scrollHeight - 2;
    const sectionHeading = atPageEnd
      ? headings.at(-1)
      : lastHeadingBefore(headings, marker);
    let navHeading = atPageEnd
      ? primaryHeadings.at(-1)
      : lastHeadingBefore(primaryHeadings, marker);

    // Part headings are useful before the first chapter. Between chapters,
    // however, the preceding chapter owns the full range up to the next h1.
    if (!navHeading || navHeading.id === 'top') {
      const partHeading = lastHeadingBefore(partHeadings, marker);
      if (partHeading?.getBoundingClientRect().top <= marker) navHeading = partHeading;
    }
    if (!sectionHeading || !navHeading) return;
    setActive(navHeading.id, sectionHeading.id, headingTitle(sectionHeading));
  };
  let activeSectionFrame = 0;
  const scheduleActiveSectionUpdate = () => {
    if (activeSectionFrame) return;
    activeSectionFrame = requestAnimationFrame(() => {
      activeSectionFrame = 0;
      updateActiveSection();
    });
  };
  addEventListener('scroll', scheduleActiveSectionUpdate, { passive: true });
  addEventListener('resize', scheduleActiveSectionUpdate);
  addEventListener('hashchange', scheduleActiveSectionUpdate);
  addEventListener('pageshow', scheduleActiveSectionUpdate);
  document.addEventListener('beginner:content-updated', scheduleActiveSectionUpdate);
  document.addEventListener('beginner-mode-change', scheduleActiveSectionUpdate);
  document.addEventListener('toggle', scheduleActiveSectionUpdate, true);
  document.fonts?.ready.then(scheduleActiveSectionUpdate);
  updateActiveSection();

  document.querySelectorAll('.anchor-copy').forEach((button) => {
    button.addEventListener('click', async () => {
      const id = button.dataset.anchor;
      const url = `${location.origin}${location.pathname}#${id}`;
      history.replaceState(null, '', `#${id}`);
      try {
        await navigator.clipboard.writeText(url);
        showToast('本节链接已复制');
      } catch {
        showToast('地址栏已定位到本节');
      }
    });
  });

  const closeSidebar = () => {
    body.classList.remove('sidebar-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  };
  menuButton?.addEventListener('click', () => {
    const open = !body.classList.contains('sidebar-open');
    body.classList.toggle('sidebar-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  });
  sidebarBackdrop?.addEventListener('click', closeSidebar);
  document.getElementById('sidebar')?.addEventListener('click', (event) => {
    if (event.target.closest('a[href^="#"]')) closeSidebar();
  });
})();
