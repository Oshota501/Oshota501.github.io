(() => {
  "use strict";

  const chapters = window.CURRICULUM;
  const chapterById = new Map(chapters.map((chapter, index) => [chapter.id, { chapter, index }]));
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]
  ));
  const icon = (name, size) => window.icon?.(name, size) ?? "";
  const chapterNumber = (index) => String(index + 1).padStart(2, "0");
  const chapterLink = (id) => `#chapter/${id}`;
  const itemLink = (id, index) => `${chapterLink(id)}/item-${index + 1}`;
  const quizLink = (id) => `#quiz/${id}`;
  const bookmarkKey = (id, index) => `${id}:${index}`;
  const storageKey = "word-roots.learning.v1";

  const home = document.querySelector("#home-view");
  const detail = document.querySelector("#detail-view");
  const grid = document.querySelector("#chapter-grid");
  const sidebar = document.querySelector("#sidebar-nav");
  const progressCount = document.querySelector("#progress-count");
  const progressFill = document.querySelector("#progress-fill");
  const currentPage = document.querySelector("[data-current-page]");
  const menuToggle = document.querySelector("#menu-toggle");
  const mobileOverlay = document.querySelector("#mobile-overlay");
  const dialog = document.querySelector("#utility-dialog");

  const state = loadState();
  const quizAttempts = new Map();
  let route;
  let dialogTrigger;

  function loadState() {
    const initial = { results: {}, bookmarks: [], last: null };

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (!saved || typeof saved !== "object") return initial;

      for (const { id, quiz } of chapters) {
        const score = saved.results?.[id];
        if (Number.isInteger(score) && score >= 0 && score <= quiz.length) initial.results[id] = score;
      }

      const validBookmarks = new Set(chapters.flatMap(({ id, items }) => (
        items.map((_, index) => bookmarkKey(id, index))
      )));
      if (Array.isArray(saved.bookmarks)) {
        initial.bookmarks = [...new Set(saved.bookmarks.filter((key) => validBookmarks.has(key)))];
      }

      if (chapterById.has(saved.last?.id) && ["chapter", "quiz"].includes(saved.last.view)) {
        initial.last = saved.last;
      }
    } catch {
      // The site can still be used if the browser blocks local storage.
    }

    return initial;
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Keep the current session usable when storage is unavailable.
    }
  }

  function readRoute() {
    const hash = location.hash.slice(1);
    if (hash === "curriculum") return { view: "home", curriculum: true };

    const match = /^(chapter|quiz)\/([a-z-]+)(?:\/item-(\d+))?$/.exec(hash);
    if (!match) return { view: "home" };

    const [, view, id, item] = match;
    const entry = chapterById.get(id);
    if (!entry) return { view: "home" };

    const itemIndex = Number(item) - 1;
    return { ...entry, view, itemIndex: view === "chapter" && entry.chapter.items[itemIndex] ? itemIndex : null };
  }

  function hasCompleted(id) {
    return state.results[id] === chapterById.get(id).chapter.quiz.length;
  }

  function renderHome() {
    grid.innerHTML = chapters.map((chapter, index) => {
      const completed = hasCompleted(chapter.id);

      return `
        <a class="chapter-card" data-chapter="${chapter.id}" href="${chapterLink(chapter.id)}">
          <div class="chapter-card-top">
            <span class="chapter-icon" aria-hidden="true">${icon(chapter.icon || chapter.id, 24)}</span>
            <span class="chapter-number" aria-hidden="true">${chapterNumber(index)}</span>
          </div>
          <h3 class="chapter-card-title">${escapeHtml(chapter.title)}</h3>
          <span class="chapter-card-english" lang="en">${escapeHtml(chapter.english)}</span>
          <p class="chapter-card-description">${escapeHtml(chapter.description)}</p>
          <div class="chapter-card-footer">
            <span class="chapter-card-count${completed ? " is-complete" : ""}">
              ${completed ? `${icon("check", 14)} 修了済み` : `${chapter.items.length} 項目`}
            </span>
            <span class="chapter-card-arrow">レッスンを見る ${icon("arrow-right", 15)}</span>
          </div>
        </a>
      `;
    }).join("");
  }

  function renderNavigation() {
    const activeId = route.chapter?.id;
    sidebar.innerHTML = chapters.map((chapter, index) => `
      <a class="sidebar-link" data-chapter="${chapter.id}" href="${chapterLink(chapter.id)}"
        ${chapter.id === activeId ? 'aria-current="page"' : ""}>
        <span class="sidebar-link-icon">${chapterNumber(index)}</span>
        <span class="sidebar-link-label">${escapeHtml(chapter.title)}</span>
        ${hasCompleted(chapter.id) ? `<span class="sidebar-link-check" aria-label="修了済み">${icon("check", 15)}</span>` : ""}
      </a>
    `).join("");

    for (const link of document.querySelectorAll("[data-home-nav]")) {
      if (route.view === "home") link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }

    const completedCount = chapters.filter(({ id }) => hasCompleted(id)).length;
    progressCount.textContent = `${completedCount} / ${chapters.length}`;
    progressFill.style.width = `${completedCount / chapters.length * 100}%`;
    const progress = progressFill.closest('[role="progressbar"]');
    if (progress) {
      progress.setAttribute("aria-valuenow", String(completedCount));
      progress.setAttribute("aria-valuemax", String(chapters.length));
    }

    const next = nextLesson();
    const nextLocation = next.view === "quiz" ? quizLink(next.id) : chapterLink(next.id);
    for (const button of document.querySelectorAll("[data-continue]")) {
      if (button instanceof HTMLAnchorElement) button.href = nextLocation;
      const label = button.querySelector("[data-continue-label]");
      if (label) {
        if (completedCount === chapters.length) label.textContent = "復習をはじめる";
        else if (state.last) label.textContent = "学習をつづける";
      }
    }
  }

  function nextLesson() {
    if (state.last && !hasCompleted(state.last.id)) return state.last;
    const next = chapters.find(({ id }) => !hasCompleted(id));
    return { id: next?.id ?? state.last?.id ?? chapters[0].id, view: "chapter" };
  }

  function breadcrumb(chapter, quiz = false) {
    return `
      <nav class="detail-breadcrumb" aria-label="現在地">
        <a href="#curriculum">カリキュラム</a>
        ${icon("chevron-right", 14)}
        ${quiz
          ? `<a href="${chapterLink(chapter.id)}">${escapeHtml(chapter.title)}</a>${icon("chevron-right", 14)}<span aria-current="page">確認クイズ</span>`
          : `<span aria-current="page">${escapeHtml(chapter.title)}</span>`}
      </nav>
    `;
  }

  function renderLesson({ chapter, index }) {
    const previous = chapters[index - 1];

    detail.innerHTML = `
      ${breadcrumb(chapter)}
      <section class="detail-hero" data-chapter="${chapter.id}">
        <div class="detail-hero-meta">
          <span class="chapter-icon" aria-hidden="true">${icon(chapter.icon || chapter.id, 24)}</span>
          <span class="chapter-number">第 ${chapterNumber(index)} 章</span>
        </div>
        <h1 class="detail-heading" tabindex="-1">${escapeHtml(chapter.title)}</h1>
        <p class="chapter-card-english" lang="en">${escapeHtml(chapter.english)}</p>
        <p class="detail-intro">${escapeHtml(chapter.description)}</p>
        <p class="detail-takeaway">${escapeHtml(chapter.takeaway)}</p>
      </section>
      <nav class="lesson-jumps" aria-label="学ぶ項目">
        ${chapter.items.map((item, itemIndex) => `
          <a href="${itemLink(chapter.id, itemIndex)}">${escapeHtml(item.term)}</a>
        `).join("")}
      </nav>
      <div class="lesson-list">
        ${chapter.items.map((item, itemIndex) => renderItem(chapter, item, itemIndex)).join("")}
      </div>
      <div class="lesson-actions">
        <a class="button button-secondary" href="${previous ? chapterLink(previous.id) : "#curriculum"}">
          ${icon("arrow-left", 18)} ${previous ? "前の章へ" : "カリキュラムへ"}
        </a>
        <a class="button button-primary" href="${quizLink(chapter.id)}">
          確認クイズに進む ${icon("arrow-right", 18)}
        </a>
      </div>
    `;
  }

  function renderItem(chapter, item, index) {
    const key = bookmarkKey(chapter.id, index);
    const isSaved = state.bookmarks.includes(key);

    return `
      <section class="lesson-item" id="lesson-item-${index + 1}" tabindex="-1">
        <div class="lesson-item-header">
          <div>
            <h2 class="lesson-term">${escapeHtml(item.term)}</h2>
            <p class="lesson-meaning">${escapeHtml(item.meaning)}</p>
          </div>
          <button class="lesson-bookmark" type="button" data-bookmark-item="${key}" aria-pressed="${isSaved}"
            aria-label="${escapeHtml(item.term)}をブックマーク">
            ${icon("bookmark", 19)}
          </button>
        </div>
        <p class="lesson-note">${escapeHtml(item.note)}</p>
        <div class="lesson-table-wrap">
          <table class="lesson-examples">
            <thead><tr><th scope="col">単語・語形</th><th scope="col">意味</th><th scope="col">語の成り立ち</th></tr></thead>
            <tbody>
              ${item.examples.map((example) => `
                <tr>
                  <th scope="row" lang="en">${escapeHtml(example.word)}</th>
                  <td>${escapeHtml(example.meaning)}</td>
                  <td>${escapeHtml(example.detail)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderQuiz({ chapter, index }) {
    const attempt = quizAttempts.get(chapter.id) ?? { answers: [], choice: null };
    quizAttempts.set(chapter.id, attempt);

    detail.innerHTML = `
      ${breadcrumb(chapter, true)}
      <section class="detail-hero" data-chapter="${chapter.id}">
        <div class="detail-hero-meta">
          <span class="chapter-icon" aria-hidden="true">${icon(chapter.icon || chapter.id, 24)}</span>
          <span class="chapter-number">第 ${chapterNumber(index)} 章</span>
        </div>
        <h1 class="detail-heading" tabindex="-1">${escapeHtml(chapter.title)}の確認クイズ</h1>
      </section>
      ${attempt.answers.length === chapter.quiz.length
        ? renderQuizResult(chapter, index, attempt)
        : renderQuizQuestion(chapter, attempt)}
    `;
  }

  function renderQuizQuestion(chapter, attempt) {
    const step = attempt.answers.length;
    const question = chapter.quiz[step];
    const answered = attempt.choice !== null;
    const correct = attempt.choice === question.answer;

    return `
      <section class="quiz-panel" aria-labelledby="quiz-question">
        <p class="quiz-progress">問題 ${step + 1} / ${chapter.quiz.length}</p>
        <h2 id="quiz-question" tabindex="-1">${escapeHtml(question.question)}</h2>
        <div class="quiz-options">
          ${question.options.map((option, optionIndex) => {
            let optionState = "";
            if (answered) {
              if (optionIndex === question.answer) optionState = "correct";
              else optionState = optionIndex === attempt.choice ? "incorrect" : "muted";
            }

            return `
              <button class="quiz-option" type="button" data-quiz-option="${optionIndex}" data-state="${optionState}" ${answered ? "disabled" : ""}>
                <span class="quiz-option-label" aria-hidden="true">${String.fromCharCode(65 + optionIndex)}</span>
                ${escapeHtml(option)}
                ${optionState === "correct" ? icon("check", 19) : ""}
              </button>
            `;
          }).join("")}
        </div>
        ${answered ? `
          <div class="quiz-feedback" data-state="${correct ? "correct" : "incorrect"}" tabindex="-1">
            <strong>${correct ? "正解！" : "正解は「" + escapeHtml(question.options[question.answer]) + "」です。"}</strong>
            <p>${escapeHtml(question.explanation)}</p>
          </div>
        ` : ""}
        <div class="quiz-actions">
          <a class="button button-secondary" href="${chapterLink(chapter.id)}">${icon("arrow-left", 18)} レッスンに戻る</a>
          <button class="button button-primary" type="button" data-quiz-next ${answered ? "" : "disabled"}>
            ${step + 1 === chapter.quiz.length ? "結果を見る" : "次の問題へ"} ${icon("arrow-right", 18)}
          </button>
        </div>
      </section>
    `;
  }

  function quizScore(chapter, answers) {
    return answers.filter((answer, index) => answer === chapter.quiz[index].answer).length;
  }

  function renderQuizResult(chapter, index, attempt) {
    const score = quizScore(chapter, attempt.answers);
    const perfect = score === chapter.quiz.length;
    const next = chapters[index + 1];
    const nextHref = perfect ? (next ? chapterLink(next.id) : "#curriculum") : chapterLink(chapter.id);
    const nextLabel = perfect ? (next ? "次の章へ進む" : "カリキュラムに戻る") : "レッスンを見直す";

    return `
      <section class="quiz-panel quiz-result" aria-labelledby="quiz-result">
        <h2 id="quiz-result" tabindex="-1">確認クイズの結果</h2>
        <p class="quiz-score"><strong>${score}</strong> / ${chapter.quiz.length} 問正解</p>
        <p>${perfect ? "全問正解です。この章を修了しました。" : "全問正解するとこの章を修了できます。レッスンを見直して、もう一度挑戦しましょう。"}</p>
        <div class="quiz-actions">
          <button class="button button-secondary" type="button" data-quiz-retry>もう一度挑戦</button>
          <a class="button button-primary" href="${nextHref}">${nextLabel} ${icon("arrow-right", 18)}</a>
        </div>
      </section>
    `;
  }

  function focusPageTarget(selector, scroll = false) {
    const element = document.querySelector(selector);
    if (!element) return;
    if (!element.hasAttribute("tabindex")) element.tabIndex = -1;
    element.focus({ preventScroll: true });
    if (scroll) element.scrollIntoView({ block: "start" });
  }

  function renderRoute(moveFocus = true) {
    const previousRoute = route;
    route = readRoute();
    home.hidden = route.view !== "home";
    detail.hidden = route.view === "home";
    setMenu(false);

    if (route.chapter) {
      state.last = { id: route.chapter.id, view: route.view };
      saveState();
    }

    renderNavigation();
    if (currentPage) currentPage.textContent = route.chapter?.title ?? "学習ホーム";

    if (route.view === "home") {
      if (previousRoute?.view !== "home") renderHome();
      if (route.curriculum) requestAnimationFrame(() => focusPageTarget("#curriculum", true));
      else {
        window.scrollTo(0, 0);
        if (moveFocus) focusPageTarget("#home-view h1");
      }
      return;
    }

    if (route.view === "chapter") {
      if (previousRoute?.view !== "chapter" || previousRoute.chapter !== route.chapter) renderLesson(route);
    } else {
      renderQuiz(route);
    }

    if (route.itemIndex !== null) {
      const selector = `#lesson-item-${route.itemIndex + 1}`;
      requestAnimationFrame(() => focusPageTarget(selector, true));
    } else {
      window.scrollTo(0, 0);
      if (moveFocus) focusPageTarget(".detail-heading");
    }
  }

  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
  }

  function normalizeSearch(text) {
    return String(text).normalize("NFKC").toLocaleLowerCase("ja").replace(/[‐‑‒–—−]/g, "-").trim();
  }

  const searchEntries = chapters.flatMap((chapter, index) => [
    {
      href: chapterLink(chapter.id),
      title: chapter.title,
      meta: `第 ${chapterNumber(index)} 章 · ${chapter.english}`,
      fields: [chapter.title, chapter.english, chapter.description],
    },
    ...chapter.items.map((item, itemIndex) => ({
      href: itemLink(chapter.id, itemIndex),
      title: item.term,
      meta: `${chapter.title} · ${item.meaning}`,
      fields: [item.term, item.meaning, item.note, ...item.examples.flatMap((example) => [example.word, example.meaning])],
      examples: item.examples,
      key: bookmarkKey(chapter.id, itemIndex),
    })),
  ].map((entry) => ({ ...entry, searchFields: entry.fields.map(normalizeSearch) })));

  function showDialog(type, trigger) {
    if (dialog.open) return;
    dialogTrigger = trigger instanceof HTMLElement ? trigger : document.activeElement;
    const search = type === "search";

    dialog.innerHTML = `
      <div class="dialog-header">
        <h2 class="dialog-title" id="utility-title">${search ? "カリキュラムを検索" : "ブックマーク"}</h2>
        <button class="dialog-close" data-dialog-close type="button" aria-label="閉じる" ${search ? "" : "autofocus"}>
          ${icon("close", 20)}
        </button>
      </div>
      ${search ? `
        <label class="dialog-search">
          ${icon("search", 18)}
          <input type="search" aria-label="キーワード" placeholder="単語、語根、章を検索…" autocomplete="off" autofocus>
        </label>
      ` : ""}
      <div class="dialog-results" aria-live="polite"></div>
    `;
    dialog.setAttribute("aria-labelledby", "utility-title");
    dialog.showModal();
    if (search) {
      const input = dialog.querySelector("input");
      input.addEventListener("input", () => renderSearchResults(input.value));
      renderSearchResults("");
    } else {
      const saved = state.bookmarks.map((key) => searchEntries.find((entry) => entry.key === key)).reverse();
      renderDialogResults(saved, "レッスン中にブックマークを付けると、ここから復習できます。");
    }
  }

  function renderSearchResults(query) {
    const normalized = normalizeSearch(query);
    if (!normalized) {
      renderDialogResults(searchEntries.filter((entry) => !entry.key), "");
      return;
    }

    const words = normalized.split(/\s+/);
    const results = searchEntries.map((entry) => {
      const fields = entry.searchFields;
      if (!words.every((word) => fields.some((field) => field.includes(word)))) return null;

      let rank = 3;
      if (fields[0] === normalized) rank = 0;
      else if (fields[0].includes(normalized)) rank = 1;
      else if (fields.includes(normalized)) rank = 2;

      const example = entry.examples?.find(({ word }) => normalizeSearch(word).includes(normalized));
      return { ...entry, rank, title: example ? `${example.word} · ${entry.title}` : entry.title };
    }).filter(Boolean).sort((first, second) => first.rank - second.rank);

    renderDialogResults(results, "見つかりませんでした。別のキーワードで検索してください。");
  }

  function renderDialogResults(items, emptyMessage) {
    const results = dialog.querySelector(".dialog-results");
    results.innerHTML = items.length ? items.map((entry) => `
      <a class="dialog-result" href="${entry.href}">
        <span>
          <strong class="dialog-result-title">${escapeHtml(entry.title)}</strong>
          <span class="dialog-result-meta">${escapeHtml(entry.meta)}</span>
        </span>
        ${icon("chevron-right", 17)}
      </a>
    `).join("") : `<p class="dialog-empty">${escapeHtml(emptyMessage)}</p>`;
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest(".skip-link")) {
      event.preventDefault();
      focusPageTarget("#main-content", true);
      return;
    }
    if (event.target.closest("#sidebar a")) setMenu(false);

    const button = event.target.closest("[data-search], [data-bookmarks], [data-continue], [data-bookmark-item], [data-quiz-option], [data-quiz-next], [data-quiz-retry]");
    if (!button) return;

    if (button.hasAttribute("data-search") || button.hasAttribute("data-bookmarks")) {
      event.preventDefault();
      showDialog(button.hasAttribute("data-search") ? "search" : "bookmarks", button);
      return;
    }

    if (button.hasAttribute("data-continue")) {
      if (!(button instanceof HTMLAnchorElement)) {
        const next = nextLesson();
        location.hash = next.view === "quiz" ? quizLink(next.id) : chapterLink(next.id);
      }
      return;
    }

    if (button.hasAttribute("data-bookmark-item")) {
      const key = button.dataset.bookmarkItem;
      const isSaved = state.bookmarks.includes(key);
      state.bookmarks = isSaved ? state.bookmarks.filter((bookmark) => bookmark !== key) : [...state.bookmarks, key];
      button.setAttribute("aria-pressed", String(!isSaved));
      saveState();
      return;
    }

    if (route.view !== "quiz") return;
    const { chapter } = route;
    const attempt = quizAttempts.get(chapter.id);

    if (button.hasAttribute("data-quiz-option") && attempt.choice === null) {
      attempt.choice = Number(button.dataset.quizOption);
      renderQuiz(route);
      focusPageTarget(".quiz-feedback");
    } else if (button.hasAttribute("data-quiz-next") && attempt.choice !== null) {
      attempt.answers.push(attempt.choice);
      attempt.choice = null;
      const finished = attempt.answers.length === chapter.quiz.length;
      if (finished) {
        state.results[chapter.id] = Math.max(state.results[chapter.id] ?? 0, quizScore(chapter, attempt.answers));
        state.last = { id: chapter.id, view: "chapter" };
        saveState();
        renderNavigation();
      }
      renderQuiz(route);
      focusPageTarget(finished ? "#quiz-result" : "#quiz-question");
    } else if (button.hasAttribute("data-quiz-retry")) {
      quizAttempts.delete(chapter.id);
      renderQuiz(route);
      focusPageTarget("#quiz-question");
    }
  });

  dialog.addEventListener("click", (event) => {
    const result = event.target.closest(".dialog-result");
    if (result) {
      const sameRoute = result.hash === location.hash;
      dialogTrigger = null;
      dialog.close();
      if (sameRoute) renderRoute();
      return;
    }
    if (event.target.closest("[data-dialog-close]")) {
      dialog.close();
      return;
    }
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right
        || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });
  dialog.addEventListener("close", () => {
    if (dialogTrigger?.isConnected) dialogTrigger.focus({ preventScroll: true });
  });

  menuToggle?.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  mobileOverlay?.addEventListener("click", () => {
    setMenu(false);
    menuToggle?.focus();
  });
  document.addEventListener("keydown", (event) => {
    if (dialog.open) {
      if (event.key === "Escape") {
        event.preventDefault();
        dialog.close();
      }
      return;
    }
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
      setMenu(false);
      menuToggle?.focus();
      return;
    }

    const isTyping = event.target.closest?.('input, textarea, select, [contenteditable="true"]');
    const withModifier = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
    if (!withModifier && (event.key !== "/" || isTyping)) return;
    event.preventDefault();
    showDialog("search");
  });

  window.addEventListener("hashchange", () => renderRoute());
  renderRoute(false);
})();
