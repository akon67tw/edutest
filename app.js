(() => {
  const QUESTIONS = window.NUTN_QUESTIONS || [];
  const LESSONS = window.NUTN_LESSONS || [];
  const MICRO_TRACKS = window.NUTN_MICRO_TRACKS || [];
  const MATH_WORKBOOK = window.NUTN_MATH_WORKBOOK || [];
  const MATH_FIGURES = window.NUTN_MATH_FIGURES || {};
  const SCHOLARS = window.NUTN_SCHOLARS || [];
  const renderScholarPortrait = window.renderScholarPortraitSvg || (() => "");
  const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));
  const OPT_KEYS = ["A", "B", "C", "D"];

  function renderMathFigureHtml(q, compact = false) {
    const fig = MATH_FIGURES[q.id];
    if (!fig) return "";
    const html = typeof fig === "string" ? fig : fig.html;
    return `<div class="math-figure-wrap math-figure-vector${compact ? " math-figure-compact" : ""}">${html}</div>`;
  }

  const STORAGE_KEYS = {
    wrong: "nutn_edutest_wrong_v1",
    bookmarks: "nutn_edutest_bookmarks_v1",
    history: "nutn_edutest_history_v1",
    doneSteps: "nutn_edutest_elem_done_v1",
    activeStep: "nutn_edutest_active_step_v1",
    activeTrack: "nutn_edutest_track_id_v1",
    doneByTrack: "nutn_edutest_track_done_v1",
    dayByTrack: "nutn_edutest_track_day_v1",
    microViewMode: "nutn_edutest_micro_view_v1",
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  let wrongIds = new Set(loadJson(STORAGE_KEYS.wrong, []));
  let bookmarkIds = new Set(loadJson(STORAGE_KEYS.bookmarks, []));
  let historyList = loadJson(STORAGE_KEYS.history, []);
  let doneSteps = new Set(loadJson(STORAGE_KEYS.doneSteps, []));
  let activeStepId = loadJson(STORAGE_KEYS.activeStep, LESSONS[0] ? LESSONS[0].id : "step1");
  let activeTrackId = loadJson(STORAGE_KEYS.activeTrack, MICRO_TRACKS[0] ? MICRO_TRACKS[0].id : "edu");
  let doneByTrack = loadJson(STORAGE_KEYS.doneByTrack, { edu: [], chi: [], math: [] });
  let dayByTrack = loadJson(STORAGE_KEYS.dayByTrack, { edu: 1, chi: 1, math: 1 });
  let microViewMode = loadJson(STORAGE_KEYS.microViewMode, "list");
  let microSlideIndex = 0;
  let microSlideFullscreen = false;
  let fullHandoutMode = false;
  let blurMode = false;
  let flippedCards = new Set();

  // Math Concept Workbook state
  let mathWbModule = "ALL";
  let mathWbGroupId = "ALL";
  let mathWbShowAns = true;

  // Hall of Scholars state
  let scholarCategory = "ALL";
  let scholarSource = "ALL";
  let scholarEngOnly = false;
  let scholarExpandAll = false;
  let scholarSearch = "";
  let activeScholarId = null;

  // Pomodoro state (25:00 = 1500 sec)
  let pomoSeconds = 1500;
  let pomoRunning = false;
  let pomoTimerId = null;

  let quizState = null;
  let activeBankView = "all";
  let activePdfId = "115_1";

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function isCorrectAnswer(q, chosenKey) {
    if (q.isBonus) return Boolean(chosenKey);
    return q.validAnswers.includes(chosenKey);
  }

  function getTopicsBySubject(subject) {
    const filtered = subject === "ALL" ? QUESTIONS : QUESTIONS.filter((q) => q.subject === subject);
    return Array.from(new Set(filtered.map((q) => q.topic))).sort((a, b) => a.localeCompare(b, "zh-Hant"));
  }

  function syncTopicDropdown(subjectSelectId, topicSelectId) {
    const subj = $(subjectSelectId).value;
    const topicSel = $(topicSelectId);
    const prev = topicSel.value;
    const topics = getTopicsBySubject(subj);
    topicSel.innerHTML = `<option value="ALL">全部主題</option>` +
      topics.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("");
    if (topics.includes(prev)) topicSel.value = prev;
  }

  function updateReviewCounts() {
    const totalCount = wrongIds.size + bookmarkIds.size;
    $("#nav-review-count").textContent = totalCount;
    $("#wrong-count-pill").textContent = wrongIds.size;
    $("#bookmark-count-pill").textContent = bookmarkIds.size;
    $("#history-count-pill").textContent = historyList.length;
  }

  function updateQuickStats() {
    const avgPct = historyList.length
      ? Math.round(historyList.reduce((acc, h) => acc + h.pct, 0) / historyList.length)
      : "—";
    $("#quick-stats").innerHTML = `
      <div class="stat-chip"><strong>${QUESTIONS.length}</strong><span>國小教程總題數</span></div>
      <div class="stat-chip"><strong>10 年</strong><span>106–115 學年度</span></div>
      <div class="stat-chip"><strong>${historyList.length}</strong><span>已完成測驗</span></div>
      <div class="stat-chip"><strong>${avgPct === "—" ? "—" : avgPct + "%"}</strong><span>平均正確率</span></div>
    `;
  }

  // =========================================================
  // POMODORO FOCUS TIMER
  // =========================================================
  function renderPomodoro() {
    $("#pomo-display").textContent = formatTime(pomoSeconds);
    $("#btn-pomo-toggle").textContent = pomoRunning ? "暫停" : "開始";
  }

  function togglePomodoro() {
    if (pomoRunning) {
      pomoRunning = false;
      clearInterval(pomoTimerId);
    } else {
      pomoRunning = true;
      pomoTimerId = setInterval(() => {
        if (pomoSeconds > 0) {
          pomoSeconds -= 1;
          renderPomodoro();
        } else {
          pomoRunning = false;
          clearInterval(pomoTimerId);
          renderPomodoro();
          alert("25 分鐘專注閱讀結束！休息 5 分鐘再繼續吧。");
        }
      }, 1000);
    }
    renderPomodoro();
  }

  function resetPomodoro() {
    pomoRunning = false;
    clearInterval(pomoTimerId);
    pomoSeconds = 1500;
    renderPomodoro();
  }

  // =========================================================
  // STUDY STUDIO RENDERER
  // =========================================================
  function renderLessonBlocksHtml(blocks) {
    return (blocks || [])
      .map((blk) => {
        if (blk.type === "cards") {
          return `
            <div class="lesson-grid">
              ${blk.items
                .map(
                  (it) => `
                <div class="lesson-card">
                  <h4>${it.title}</h4>
                  <p>${it.body}</p>
                </div>
              `
                )
                .join("")}
            </div>
          `;
        }
        if (blk.type === "table") {
          return `
            <div class="table-scroll" style="margin-bottom:14px;">
              <table class="study-table">
                <thead><tr>${blk.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
                <tbody>
                  ${blk.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          `;
        }
        if (blk.type === "svg") {
          return `
            <div class="svg-figure-card">
              ${blk.svg}
              <div class="svg-caption">${esc(blk.caption)}</div>
            </div>
          `;
        }
        if (blk.type === "callout") {
          return `
            <div class="callout-box ${blk.tone || "tip"}">
              <div class="callout-title">${blk.title}</div>
              <div>${blk.body}</div>
            </div>
          `;
        }
        return "";
      })
      .join("");
  }

  function renderSingleStepHtml(step, { fullHandout, stepIdx, totalSteps }) {
    const isDone = doneSteps.has(step.id);
    const hasImg = Boolean(step.illustration);
    const prevStep = stepIdx > 0 ? LESSONS[stepIdx - 1] : null;
    const nextStep = stepIdx + 1 < totalSteps ? LESSONS[stepIdx + 1] : null;

    const sectionsHtml = step.sections
      .map(
        (sec) => `
        <section class="chapter-section lesson-content">
          <h3>${esc(sec.heading)}</h3>
          <p class="section-lead">${sec.lead}</p>
          ${renderLessonBlocksHtml(sec.blocks)}
        </section>
      `
      )
      .join("");

    const flashcardsHtml = step.flashcards
      .map((fc, idx) => {
        const fcId = `${step.id}-fc-${idx}`;
        const isFlipped = flippedCards.has(fcId);
        return `
          <button type="button" class="flashcard ${isFlipped ? "flipped" : ""}" data-fc-id="${fcId}">
            <div class="fc-q">Q${idx + 1}. ${esc(fc.q)}</div>
            ${isFlipped ? `<div class="fc-a">答：${esc(fc.a)}</div>` : `<div class="fc-hint">點擊翻開答案（主動回憶測驗）</div>`}
            <div class="fc-a-print">答：${esc(fc.a)}</div>
          </button>
        `;
      })
      .join("");

    const refsHtml = (step.references || [])
      .map(
        (r) => `
        <div class="ref-item">
          <div>
            <strong>${esc(r.name)}</strong>
            <span>${esc(r.desc)}</span>
          </div>
          ${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm no-print">前往官方資源 ↗</a>` : `<span class="tag tag-muted">指定參考書目</span>`}
        </div>
      `
      )
      .join("");

    const footerHtml = fullHandout
      ? `
        <div class="chapter-footer no-print">
          <div class="chapter-footer-actions">
            <button type="button" class="done-toggle ${isDone ? "checked" : ""}" data-mark-step="${step.id}">
              ${isDone ? "✓ 已學完步驟 " + step.num + "（點擊取消）" : "☐ 標記步驟 " + step.num + " 已讀懂"}
            </button>
          </div>
          <div class="chapter-footer-actions">
            <button type="button" class="btn btn-primary btn-sm" data-run-step-quiz="${step.id}">${esc(step.quizLabel)} →</button>
          </div>
        </div>
      `
      : `
        <div class="chapter-footer no-print">
          <div class="chapter-footer-actions">
            ${prevStep ? `<button type="button" class="btn btn-ghost" data-jump-step="${prevStep.id}">← 上一步：${esc(prevStep.shortTitle)}</button>` : ""}
            <button type="button" class="done-toggle ${isDone ? "checked" : ""}" id="btn-mark-step-done">
              ${isDone ? "✓ 已學完這一步（點擊取消）" : "☐ 我已讀懂這一步，打勾紀錄"}
            </button>
          </div>
          <div class="chapter-footer-actions">
            <button type="button" class="btn btn-primary" id="btn-run-step-quiz">${esc(step.quizLabel)} →</button>
            ${nextStep ? `<button type="button" class="btn btn-secondary" data-jump-step="${nextStep.id}">下一步：${esc(nextStep.shortTitle)} →</button>` : ""}
          </div>
        </div>
      `;

    return `
      <div class="handout-step-block" id="handout-${step.id}" data-step-id="${step.id}">
        <div class="chapter-hero ${hasImg ? "" : "no-img"}">
          <div>
            <div class="chapter-badges">
              <span class="tag tag-teal">步驟 ${step.num} / ${totalSteps}</span>
              <span class="tag tag-muted">閱讀時間 ${esc(step.readTime)}</span>
              ${isDone ? `<span class="tag tag-teal no-print">✓ 已讀完</span>` : `<span class="tag tag-amber no-print">進行中</span>`}
              ${!fullHandout ? `<button type="button" class="btn btn-ghost btn-xs no-print" id="btn-print-single-step">🖨️ 列印本步驟講義</button>` : ""}
            </div>
            <h2>${esc(step.title)}</h2>
            <p class="chapter-weight">${esc(step.weightNote)}</p>
            <div class="mnemonic-box lesson-content">${step.mnemonic}</div>
            ${
              step.id === "step2"
                ? `<div class="wb-promo-banner no-print">
                     <div>
                       <strong>🏛️ 人名跟流派容易搞混嗎？</strong>
                       <span>我們已整理好本教材＋歷屆題庫共 <strong>66 位教育名人</strong>的專屬畫像、生平故事與純英文考點提醒！</span>
                     </div>
                     <button type="button" class="btn btn-primary btn-sm" data-open-scholars="ALL">開啟教育名人堂 (66 位) →</button>
                   </div>`
                : step.id === "step4"
                ? `<div class="wb-promo-banner no-print">
                     <div>
                       <strong>📐 想直接「以題代學」？</strong>
                       <span>我們已將 106–115 年全部 <strong>150 題數學</strong>依「16 大相同題型概念」濃縮排好（附破題公式、解答開關與 A4 列印）！</span>
                     </div>
                     <button type="button" class="btn btn-primary btn-sm" data-open-mathbook="ALL">開啟數學題型題本 (150 題) →</button>
                   </div>`
                : ""
            }
          </div>
          ${hasImg ? `<div class="chapter-illustration"><img src="${esc(step.illustration)}" alt="${esc(step.illustrationAlt)}" /></div>` : ""}
        </div>

        ${sectionsHtml}

        <section class="practice-lab">
          <div class="study-section-head" style="margin-bottom:8px; padding-bottom:10px;">
            <h3>主動回憶翻卡 ＆ 費曼學習自檢</h3>
            <span class="tag tag-teal no-print">${fullHandout ? "完整講義模式：直接顯示所有翻卡解答" : "先自己想一遍再點擊翻答案"}</span>
          </div>
          <div class="flashcards-grid">${flashcardsHtml}</div>
          <div class="feynman-box">
            <strong>🗣️ 費曼學習法檢核：</strong>${esc(step.feynmanPrompt)}
          </div>
        </section>

        <section class="chapter-section">
          <h3>延伸參考資料與官方資源</h3>
          <div class="ref-list">${refsHtml}</div>
        </section>

        ${footerHtml}
      </div>
    `;
  }

  function renderStudyStudio() {
    if (!LESSONS.length) return;
    let currentIdx = LESSONS.findIndex((s) => s.id === activeStepId);
    if (currentIdx < 0) {
      currentIdx = 0;
      activeStepId = LESSONS[0].id;
    }
    const step = LESSONS[currentIdx];
    const completedCount = LESSONS.filter((s) => doneSteps.has(s.id)).length;

    $("#learn-progress-label").textContent = `${completedCount} / ${LESSONS.length} 步`;
    $("#learn-progress-bar").style.width = `${Math.round((completedCount / LESSONS.length) * 100)}%`;

    const fullHandoutBtn = $("#btn-toggle-full-handout");
    if (fullHandoutBtn) {
      fullHandoutBtn.classList.toggle("active", fullHandoutMode);
      const label = $("#handout-state-label");
      if (label) label.textContent = fullHandoutMode ? "全部展開（完整講義）" : "單步閱讀";
    }

    $("#stepper-nav").innerHTML = LESSONS.map((st) => {
      const isActive = st.id === step.id;
      const isDone = doneSteps.has(st.id);
      return `
        <button type="button" class="stepper-btn ${isActive ? "active" : ""} ${isDone ? "done" : ""}" data-select-step="${st.id}">
          <span class="stepper-num">${isDone && !isActive ? "✓" : st.num}</span>
          <span class="stepper-text">
            <small>步驟 ${st.num}</small>
            <strong>${esc(st.shortTitle)}</strong>
          </span>
        </button>
      `;
    }).join("");

    const container = $("#active-lesson-container");
    container.classList.toggle("blur-mode", blurMode);
    container.classList.toggle("full-handout", fullHandoutMode);

    if (fullHandoutMode) {
      const totalFlashcards = LESSONS.reduce((sum, st) => sum + (st.flashcards ? st.flashcards.length : 0), 0);
      const tocHtml = LESSONS.map(
        (st) => `
          <a href="#handout-${st.id}" class="print-toc-link" data-toc-step="${st.id}">
            <strong>步驟 ${st.num}：${esc(st.title)}</strong>
            <span>${st.sections.length} 大主題 · ${(st.flashcards || []).length} 張翻卡</span>
          </a>
        `
      ).join("");

      const allStepsHtml = LESSONS.map((st, idx) =>
        renderSingleStepHtml(st, { fullHandout: true, stepIdx: idx, totalSteps: LESSONS.length })
      ).join(`<hr class="handout-divider" />`);

      container.innerHTML = `
        <header class="print-handout-header">
          <div class="print-handout-badges">
            <span class="tag tag-teal">完整學習講義（可 A4 列印）</span>
            <span class="tag tag-muted">國立臺南大學 國小教程甄選 · 106–115 歷屆 ${QUESTIONS.length} 題全收錄</span>
          </div>
          <h2>國立臺南大學國小教育學程甄選 — 系統化完整學習講義</h2>
          <p class="print-handout-sub">
            全書共 ${LESSONS.length} 大步驟、涵蓋教育理念與實務（200 題）、國語文（150 題）、數學（150 題）與 ${totalFlashcards} 張主動回憶翻卡（已展開完整解答，直接按瀏覽器列印或上方「列印全部講義」即可輸出 A4 紙本／PDF）。
          </p>
          <div class="print-toc">${tocHtml}</div>
        </header>
        ${allStepsHtml}
      `;
    } else {
      container.innerHTML = renderSingleStepHtml(step, {
        fullHandout: false,
        stepIdx: currentIdx,
        totalSteps: LESSONS.length,
      });
    }

    // Event bindings inside Study Studio
    $$("[data-select-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.selectStep;
        activeStepId = targetId;
        saveJson(STORAGE_KEYS.activeStep, activeStepId);
        if (fullHandoutMode) {
          $$("[data-select-step]").forEach((b) => b.classList.toggle("active", b.dataset.selectStep === targetId));
          const targetEl = $(`#handout-${targetId}`);
          if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          renderStudyStudio();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });

    $$("[data-jump-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStepId = btn.dataset.jumpStep;
        saveJson(STORAGE_KEYS.activeStep, activeStepId);
        renderStudyStudio();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    $$("[data-fc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.fcId;
        if (flippedCards.has(id)) flippedCards.delete(id);
        else flippedCards.add(id);
        renderStudyStudio();
      });
    });

    if (blurMode) {
      $$("#active-lesson-container .lesson-content strong").forEach((el) => {
        el.addEventListener("click", () => el.classList.toggle("revealed"));
      });
    }

    const runStepQuizById = (stId) => {
      const targetStep = LESSONS.find((s) => s.id === stId) || step;
      if (!targetStep.quizFilter) {
        const qs = QUESTIONS.filter((q) => q.year === 115).sort((a, b) => a.volume - b.volume || a.num - b.num);
        startQuiz({ title: "115 學年度 國小教程全套（第 1＋2 卷）", mode: "mock", questions: qs, instant: false });
        return;
      }
      const { subject, topic } = targetStep.quizFilter;
      const pool = QUESTIONS.filter((q) => q.subject === subject && (topic === "ALL" || q.topic === topic));
      const recent = shuffle(pool.filter((q) => q.year >= 114));
      const older = shuffle(pool.filter((q) => q.year < 114));
      const picked = recent.concat(older).slice(0, 5);
      startQuiz({ title: `步驟 ${targetStep.num} 驗收（5 題）`, mode: "custom", questions: picked, instant: true });
    };

    const singleDoneBtn = $("#btn-mark-step-done");
    if (singleDoneBtn) {
      singleDoneBtn.addEventListener("click", () => {
        if (doneSteps.has(step.id)) doneSteps.delete(step.id);
        else doneSteps.add(step.id);
        saveJson(STORAGE_KEYS.doneSteps, Array.from(doneSteps));
        renderStudyStudio();
      });
    }

    const singleQuizBtn = $("#btn-run-step-quiz");
    if (singleQuizBtn) {
      singleQuizBtn.addEventListener("click", () => runStepQuizById(step.id));
    }

    const printSingleBtn = $("#btn-print-single-step");
    if (printSingleBtn) {
      printSingleBtn.addEventListener("click", () => window.print());
    }

    $$("[data-mark-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const stId = btn.dataset.markStep;
        if (doneSteps.has(stId)) doneSteps.delete(stId);
        else doneSteps.add(stId);
        saveJson(STORAGE_KEYS.doneSteps, Array.from(doneSteps));
        renderStudyStudio();
      });
    });

    $$("[data-run-step-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => runStepQuizById(btn.dataset.runStepQuiz));
    });

    $$("[data-open-mathbook]").forEach((btn) => {
      btn.addEventListener("click", () => openMathWorkbook(btn.dataset.openMathbook || "ALL", "ALL"));
    });

    $$("[data-open-scholars]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scholarCategory = btn.dataset.openScholars || "ALL";
        switchTab("scholars");
      });
    });
  }

  // =========================================================
  // ORIGINAL PDF VIEWER & SOURCE DIRECTORY
  // =========================================================
  const OFFICIAL_PDFS = [
    {
      id: "115_1",
      year: "115 學年度",
      category: "歷屆試題",
      officialName: "115學年度(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20260326125033.pdf",
      localPath: "assets/pdfs/115_1.pdf",
      fileName: "115_1.pdf",
    },
    {
      id: "115_2",
      year: "115 學年度",
      category: "歷屆試題",
      officialName: "115學年度(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20260325181359.pdf",
      localPath: "assets/pdfs/115_2.pdf",
      fileName: "115_2.pdf",
    },
    {
      id: "114_1",
      year: "114 學年度",
      category: "歷屆試題",
      officialName: "114學年度(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20250312180514.pdf",
      localPath: "assets/pdfs/114_1.pdf",
      fileName: "114_1.pdf",
    },
    {
      id: "114_2",
      year: "114 學年度",
      category: "歷屆試題",
      officialName: "114學年度(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20250317165422.pdf",
      localPath: "assets/pdfs/114_2.pdf",
      fileName: "114_2.pdf",
    },
    {
      id: "113_1",
      year: "113 學年度",
      category: "歷屆試題",
      officialName: "113學年度(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20240319180618.pdf",
      localPath: "assets/pdfs/113_1.pdf",
      fileName: "113_1.pdf",
    },
    {
      id: "113_2",
      year: "113 學年度",
      category: "歷屆試題",
      officialName: "113學年度(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20240319180642.pdf",
      localPath: "assets/pdfs/113_2.pdf",
      fileName: "113_2.pdf",
    },
    {
      id: "112_1",
      year: "112 學年度",
      category: "歷屆試題",
      officialName: "112學年度(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20230316091144.pdf",
      localPath: "assets/pdfs/112_1.pdf",
      fileName: "112_1.pdf",
    },
    {
      id: "112_2",
      year: "112 學年度",
      category: "歷屆試題",
      officialName: "112學年度(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20230316091209.pdf",
      localPath: "assets/pdfs/112_2.pdf",
      fileName: "112_2.pdf",
    },
    {
      id: "111_1",
      year: "111 學年度",
      category: "歷屆試題",
      officialName: "111學年度(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20220323101033.pdf",
      localPath: "assets/pdfs/111_1.pdf",
      fileName: "111_1.pdf",
    },
    {
      id: "111_2",
      year: "111 學年度",
      category: "歷屆試題",
      officialName: "111學年度(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20220323101058.pdf",
      localPath: "assets/pdfs/111_2.pdf",
      fileName: "111_2.pdf",
    },
    {
      id: "110_1",
      year: "110 學年度",
      category: "歷屆試題",
      officialName: "110學年度(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160359.pdf",
      localPath: "assets/pdfs/110_1.pdf",
      fileName: "110_1.pdf",
    },
    {
      id: "110_2",
      year: "110 學年度",
      category: "歷屆試題",
      officialName: "110學年度(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160422.pdf",
      localPath: "assets/pdfs/110_2.pdf",
      fileName: "110_2.pdf",
    },
    {
      id: "109_1",
      year: "109 學年度",
      category: "歷屆試題",
      officialName: "109學年(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160445.pdf",
      localPath: "assets/pdfs/109_1.pdf",
      fileName: "109_1.pdf",
    },
    {
      id: "109_2",
      year: "109 學年度",
      category: "歷屆試題",
      officialName: "109學年(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160501.pdf",
      localPath: "assets/pdfs/109_2.pdf",
      fileName: "109_2.pdf",
    },
    {
      id: "108_1",
      year: "108 學年度",
      category: "歷屆試題",
      officialName: "108學年(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160520.pdf",
      localPath: "assets/pdfs/108_1.pdf",
      fileName: "108_1.pdf",
    },
    {
      id: "108_2",
      year: "108 學年度",
      category: "歷屆試題",
      officialName: "108學年(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160556.pdf",
      localPath: "assets/pdfs/108_2.pdf",
      fileName: "108_2.pdf",
    },
    {
      id: "107_1",
      year: "107 學年度",
      category: "歷屆試題",
      officialName: "107學年(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160614.pdf",
      localPath: "assets/pdfs/107_1.pdf",
      fileName: "107_1.pdf",
    },
    {
      id: "107_2",
      year: "107 學年度",
      category: "歷屆試題",
      officialName: "107學年(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160633.pdf",
      localPath: "assets/pdfs/107_2.pdf",
      fileName: "107_2.pdf",
    },
    {
      id: "106_1",
      year: "106 學年度",
      category: "歷屆試題",
      officialName: "106學年(第1卷)",
      desc: "教育理念與實務（1–20題）＋ 國語文（21–35題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160650.pdf",
      localPath: "assets/pdfs/106_1.pdf",
      fileName: "106_1.pdf",
    },
    {
      id: "106_2",
      year: "106 學年度",
      category: "歷屆試題",
      officialName: "106學年(第2卷)",
      desc: "國小教程數學（1–15題）",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching13.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20211027160709.pdf",
      localPath: "assets/pdfs/106_2.pdf",
      fileName: "106_2.pdf",
    },
    {
      id: "books_115",
      year: "115 學年度",
      category: "官方參考書目",
      officialName: "115學年（學程甄試歷年參考書目）",
      desc: "國立臺南大學師培中心公告之 115 學年度指定參考用書",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching12.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20260205112440.pdf",
      localPath: "assets/pdfs/books_115.pdf",
      fileName: "books_115.pdf",
    },
    {
      id: "books_114",
      year: "114 學年度",
      category: "官方參考書目",
      officialName: "114學年（學程甄試歷年參考書目）",
      desc: "國立臺南大學師培中心公告之 114 學年度指定參考用書",
      sourcePage: "https://phpweb4.nutn.edu.tw/cte/teaching12.html",
      sourceUrl: "https://phpweb4.nutn.edu.tw/cte/download/teachingFile_20250124102320.pdf",
      localPath: "assets/pdfs/books_114.pdf",
      fileName: "books_114.pdf",
    },
  ];

  function renderPdfLibrary() {
    const container = $("#pdf-library-container");
    if (!container) return;
    const current = OFFICIAL_PDFS.find((p) => p.id === activePdfId) || OFFICIAL_PDFS[0];

    const rowsHtml = OFFICIAL_PDFS.map((item) => {
      const isActive = item.id === current.id;
      return `
        <tr class="${isActive ? "pdf-row-active" : ""}">
          <td>
            <span class="tag ${item.category === "歷屆試題" ? "tag-teal" : "tag-amber"}">${esc(item.category)}</span>
            <div style="font-weight:700; margin-top:4px;">${esc(item.officialName)}</div>
            <div style="font-size:12.5px; color:var(--ink-muted);">${esc(item.desc)}</div>
          </td>
          <td>
            <div style="font-size:12px; color:var(--ink-muted); margin-bottom:3px;">官方原始檔名：<code>${esc(item.sourceUrl.split("/").pop())}</code></div>
            <a class="pdf-source-url" href="${esc(item.sourceUrl)}" target="_blank" rel="noopener">${esc(item.sourceUrl)}</a>
          </td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn ${isActive ? "btn-primary" : "btn-ghost"} btn-xs" data-view-pdf="${esc(item.id)}">${isActive ? "檢視中" : "線上預覽"}</button>
            <a class="btn btn-ghost btn-xs" href="${esc(item.localPath)}" download="${esc(item.fileName)}">下載</a>
          </td>
        </tr>
      `;
    }).join("");

    container.innerHTML = `
      <div class="review-header-card">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:12px;">
          <div>
            <h2>國小教程原始 PDF 試卷與抓取來源一覽（106–115 學年度）</h2>
            <p style="margin-bottom:6px;">所有試卷與書單皆已備份於本網站 <code>assets/pdfs/</code>，可直接於下方預覽原卷，或點擊「原始抓取網址」開啟國立臺南大學官網原檔。</p>
            <p style="margin-bottom:0; font-size:13.5px; color:var(--ink-muted);">
              來源頁面一：<a href="https://phpweb4.nutn.edu.tw/cte/teaching13.html" target="_blank" rel="noopener">國立臺南大學師資培育中心－學程甄試試題（teaching13.html）</a> ｜ 
              來源頁面二：<a href="https://phpweb4.nutn.edu.tw/cte/teaching12.html" target="_blank" rel="noopener">學程甄試歷年參考書目（teaching12.html）</a>
            </p>
          </div>
        </div>
      </div>

      <div class="pdf-studio-grid">
        <div class="pdf-list-card">
          <h3 style="margin-top:0; margin-bottom:10px; font-family:var(--font-serif);">原始抓取清單（共 ${OFFICIAL_PDFS.length} 份 PDF）</h3>
          <div class="table-scroll">
            <table class="study-table">
              <thead>
                <tr>
                  <th>官方連結名稱與內容</th>
                  <th>抓取來源連結與官方檔名</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>

        <div class="pdf-viewer-card">
          <div class="pdf-viewer-toolbar">
            <div>
              <div style="font-size:12px; color:var(--ink-muted);">目前預覽（站內備份：<code>${esc(current.localPath)}</code>）</div>
              <strong style="font-size:16px;">${esc(current.officialName)}</strong>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <a class="btn btn-secondary btn-xs" href="${esc(current.localPath)}" target="_blank" rel="noopener">新分頁開啟 PDF</a>
              <a class="btn btn-ghost btn-xs" href="${esc(current.sourceUrl)}" target="_blank" rel="noopener">南大官網原檔</a>
            </div>
          </div>
          <iframe class="pdf-viewer-frame" src="${esc(current.localPath)}" title="${esc(current.officialName)} PDF 預覽"></iframe>
          <p style="font-size:12.5px; color:var(--ink-muted); margin:10px 0 0;">若使用手機瀏覽器無法直接內嵌顯示 PDF，請點擊上方「新分頁開啟 PDF」或左側「下載」即可查看。</p>
        </div>
      </div>
    `;

    $$("[data-view-pdf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePdfId = btn.dataset.viewPdf;
        renderPdfLibrary();
      });
    });
  }

  // =========================================================
  // TAB 1: 30-DAY MICRO-LEARNING STUDIO
  // =========================================================
  function getQuestionsByIds(ids) {
    return (ids || []).map((id) => QUESTION_MAP.get(id)).filter(Boolean);
  }

  function getTrackDoneSet(trackId) {
    return new Set(Array.isArray(doneByTrack[trackId]) ? doneByTrack[trackId] : []);
  }

  function toggleTrackDayDone(trackId, dayNum) {
    const s = getTrackDoneSet(trackId);
    if (s.has(dayNum)) s.delete(dayNum);
    else s.add(dayNum);
    doneByTrack[trackId] = Array.from(s);
    saveJson(STORAGE_KEYS.doneByTrack, doneByTrack);
  }

  function getTrackWrongCount(subjectName) {
    return QUESTIONS.filter((q) => q.subject === subjectName && wrongIds.has(q.id)).length;
  }

  function getTrackBookmarkCount(subjectName) {
    return QUESTIONS.filter((q) => q.subject === subjectName && bookmarkIds.has(q.id)).length;
  }

  function stripHtmlText(html) {
    return String(html || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildMicroSlides(dayObj) {
    const slides = [];
    if (dayObj.type === "lesson") {
      const contentSlides = [];
      let blockCounter = 0;

      (dayObj.blocks || []).forEach((blk) => {
        if (blk.type === "svg") {
          blockCounter += 1;
          const plainCap = stripHtmlText(blk.caption) || "視覺概念圖解";
          contentSlides.push({
            kind: "svg",
            indexLabel: `視覺圖解`,
            title: plainCap,
            svg: blk.svg,
            caption: blk.caption || "",
          });
        } else if (blk.type === "table") {
          const rows = blk.rows || [];
          const CHUNK = 3;
          const totalChunks = Math.max(1, Math.ceil(rows.length / CHUNK));
          const tableTitle = stripHtmlText(blk.title) || `${dayObj.title} · 完整對照表`;
          for (let c = 0; c < totalChunks; c++) {
            blockCounter += 1;
            const slice = rows.slice(c * CHUNK, (c + 1) * CHUNK);
            const suffix = totalChunks > 1 ? `（${c + 1}/${totalChunks}）` : "";
            contentSlides.push({
              kind: "table",
              indexLabel: totalChunks > 1 ? `完整對照表 (${c + 1}/${totalChunks})` : "完整對照表",
              title: `${tableTitle}${suffix}`,
              headers: blk.headers || [],
              rows: slice,
            });
          }
        } else if (blk.type === "cards") {
          (blk.items || []).forEach((item) => {
            blockCounter += 1;
            const plainTitle = stripHtmlText(item.title) || `核心考點 ${blockCounter}`;
            contentSlides.push({
              kind: "card",
              indexLabel: `重點觀念`,
              titleHtml: item.title,
              title: plainTitle,
              bodyHtml: item.body,
            });
          });
        } else if (blk.type === "callout") {
          blockCounter += 1;
          const plainTitle = stripHtmlText(blk.title) || "考試提點／易錯區分";
          contentSlides.push({
            kind: "callout",
            indexLabel: "老師提點／考試陷阱",
            titleHtml: blk.title,
            title: plainTitle,
            tone: blk.tone || "tip",
            bodyHtml: blk.body,
          });
        }
      });

      const hasRecap = Boolean(dayObj.mnemonic) || Boolean(dayObj.flashcards && dayObj.flashcards.length);
      const totalTeachingSlides = contentSlides.length + (hasRecap ? 1 : 0);

      slides.push({
        kind: "cover",
        badge: `Day ${dayObj.day} · 對應系統教材 ${dayObj.sectionRef}`,
        title: dayObj.title,
        subtitle: `本單元完整收錄系統教材 ${dayObj.sectionRef} 未精簡內容（對應南大 106–115 歷屆 ${dayObj.allIds.length} 題），共拆成 ${totalTeachingSlides} 張投影片，一頁專心看懂一個圖解、表格或考點！`,
        toc: [
          ...contentSlides.map((c, i) => `${i + 1}. ${c.title}`),
          ...(hasRecap ? [`${contentSlides.length + 1}. 速記口訣與隨堂翻卡`] : []),
        ],
      });

      contentSlides.forEach((c) => slides.push(c));

      if (hasRecap) {
        slides.push({
          kind: "recap",
          indexLabel: "口訣記憶 ＆ 主動回憶",
          title: "速記口訣與隨堂翻卡自檢",
          mnemonic: dayObj.mnemonic || "",
          flashcards: dayObj.flashcards || [],
        });
      }

      slides.push({
        kind: "feynman",
        badge: "課堂口頭檢核",
        title: "先停 10 秒，試著用自己的話講給學生聽！",
        prompt: dayObj.feynman,
      });
      slides.push({
        kind: "action",
        badge: "隨堂小驗收",
        title: `太棒了！你已看完 Day ${dayObj.day} 全部重點`,
        subtitle: "趁記憶最鮮明，挑一個最適合現在精神的驗收按鈕：",
      });
    } else if (dayObj.type === "review" || dayObj.type === "mock") {
      slides.push({
        kind: "cover",
        badge: `Day ${dayObj.day} · ${dayObj.subject}`,
        title: dayObj.title,
        subtitle: dayObj.summary,
        toc: (dayObj.tips || []).map((_, i) => `步驟 ${i + 1}`),
      });
      (dayObj.tips || []).forEach((t, i) => {
        slides.push({
          kind: "concept",
          indexLabel: `步驟 ${i + 1}`,
          title: `${dayObj.type === "review" ? "複習重點" : "模考提醒"} ${i + 1}`,
          points: [esc(t)],
          tip: "",
          qids: [],
        });
      });
      slides.push({
        kind: "action",
        badge: dayObj.type === "review" ? "開始本週複習" : "開始全真模擬考",
        title: dayObj.type === "review" ? "選擇今天的複習入口" : `開始 ${dayObj.year} 學年度模擬考`,
        subtitle: "點下方按鈕立刻開練，完成別忘了右上角打卡！",
      });
    }
    return slides;
  }

  function renderActionButtonsHtml(track, current) {
    const subjWrongCnt = getTrackWrongCount(track.subject);
    const subjStarCnt = getTrackBookmarkCount(track.subject);

    if (current.type === "lesson") {
      const hasDistinctMin = current.minimalIds.length < current.allIds.length;
      if (hasDistinctMin) {
        return `
          <div class="micro-quiz-actions">
            <button type="button" class="micro-quiz-btn minimal" data-micro-action="min">
              <strong>🟢 極累 2 分鐘保底（${current.minimalIds.length} 題）</strong>
              <span>沒電也算打卡！只練最關鍵 ${current.minimalIds.length} 題</span>
            </button>
            <button type="button" class="micro-quiz-btn primary" data-micro-action="all">
              <strong>⭐ 今日全部完食（${current.allIds.length} 題）</strong>
              <span>一次清完今日全部真題＋看白話詳解</span>
            </button>
            <button type="button" class="micro-quiz-btn" data-micro-action="jump-learn">
              <strong>📖 對照系統教材 ${esc(current.sectionRef)}</strong>
              <span>跳轉看完整對照表、圖解與翻卡</span>
            </button>
          </div>
        `;
      }
      return `
        <div class="micro-quiz-actions micro-quiz-two">
          <button type="button" class="micro-quiz-btn primary" data-micro-action="all">
            <strong>⭐ 今日全部完食（只要 ${current.allIds.length} 題）</strong>
            <span>3–5 分鐘無痛寫完，附完整白話詳解</span>
          </button>
          <button type="button" class="micro-quiz-btn minimal" data-micro-action="jump-learn">
            <strong>📖 對照系統教材 ${esc(current.sectionRef)}</strong>
            <span>跳轉看完整對照表、圖解與翻卡</span>
          </button>
        </div>
      `;
    }
    if (current.type === "review") {
      return `
        <div class="micro-quiz-actions">
          <button type="button" class="micro-quiz-btn primary" data-micro-action="wrong-subj">
            <strong>🔁 重練「${esc(track.shortName)}」錯題（${subjWrongCnt} 題）</strong>
            <span>把本週答錯的${esc(track.shortName)}題直接消滅</span>
          </button>
          <button type="button" class="micro-quiz-btn minimal" data-micro-action="step-cards">
            <strong>🃏 前往本週系統教材與翻卡</strong>
            <span>快速刷過主動回憶翻卡</span>
          </button>
          <button type="button" class="micro-quiz-btn" data-micro-action="bookmarks-subj">
            <strong>★ 複習「${esc(track.shortName)}」收藏題（${subjStarCnt} 題）</strong>
            <span>專攻星號標記的易忘考點</span>
          </button>
        </div>
      `;
    }
    return `
      <div class="micro-quiz-actions">
        <button type="button" class="micro-quiz-btn primary" data-micro-action="mock-subj">
          <strong>🎯 ${current.year} 年「${esc(track.shortName)}」實戰（${current.subjectCount} 題）</strong>
          <span>正式考題驗收本單科 30 天成果</span>
        </button>
        <button type="button" class="micro-quiz-btn minimal" data-micro-action="mock-all">
          <strong>🏆 ${current.year} 年全套合考（50 題 · 100 分）</strong>
          <span>第 1 卷＋第 2 卷完整全真模擬</span>
        </button>
        <button type="button" class="micro-quiz-btn" data-micro-action="wrong-subj">
          <strong>🔁 重練「${esc(track.shortName)}」錯題（${subjWrongCnt} 題）</strong>
          <span>考前最後掃蕩本單科錯題</span>
        </button>
      </div>
    `;
  }

  function renderSlideDeckHtml(track, current, slides) {
    const safeIdx = Math.max(0, Math.min(microSlideIndex, slides.length - 1));
    microSlideIndex = safeIdx;
    const slide = slides[safeIdx];
    const progressPct = Math.round(((safeIdx + 1) / slides.length) * 100);

    let slideInner = "";
    if (slide.kind === "cover") {
      slideInner = `
        <div class="slide-body slide-cover">
          <span class="slide-kicker">${esc(track.icon)} ${esc(track.shortName)}軌 · ${esc(slide.badge)}</span>
          <h3 class="slide-hero-title">${esc(slide.title)}</h3>
          <p class="slide-hero-sub">${esc(slide.subtitle)}</p>
          <div class="slide-toc-pills">
            ${slide.toc.map((t) => `<span class="slide-toc-pill">${esc(t)}</span>`).join("")}
          </div>
          <p class="slide-hint">提示：點擊右下方「下一頁 →」或按鍵盤方向鍵 <code>←</code> <code>→</code> 開始逐頁上課</p>
        </div>
      `;
    } else if (slide.kind === "card") {
      slideInner = `
        <div class="slide-body slide-block">
          <div class="slide-concept-head">
            <span class="slide-kicker">${esc(slide.indexLabel)}</span>
            ${blurMode ? `<span class="slide-blur-hint">遮罩已開：點灰塊翻開關鍵字</span>` : ""}
          </div>
          <div class="slide-card-panel lesson-content">
            <h3 class="slide-title">${slide.titleHtml}</h3>
            <div class="slide-card-prose">${slide.bodyHtml}</div>
          </div>
        </div>
      `;
    } else if (slide.kind === "table") {
      slideInner = `
        <div class="slide-body slide-block">
          <div class="slide-concept-head">
            <span class="slide-kicker">${esc(slide.indexLabel)}</span>
            ${blurMode ? `<span class="slide-blur-hint">遮罩已開：點灰塊翻開關鍵字</span>` : ""}
          </div>
          <h3 class="slide-title">${esc(slide.title)}</h3>
          <div class="table-scroll lesson-content slide-table-wrap">
            <table class="study-table">
              <thead><tr>${slide.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
              <tbody>
                ${slide.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (slide.kind === "svg") {
      slideInner = `
        <div class="slide-body slide-block">
          <div class="slide-concept-head">
            <span class="slide-kicker">🖼️ ${esc(slide.indexLabel)}</span>
          </div>
          <div class="svg-figure-card slide-svg-card lesson-content">
            ${slide.svg}
            ${slide.caption ? `<div class="svg-caption">${esc(slide.caption)}</div>` : ""}
          </div>
        </div>
      `;
    } else if (slide.kind === "callout") {
      slideInner = `
        <div class="slide-body slide-block">
          <div class="slide-concept-head">
            <span class="slide-kicker amber">💡 ${esc(slide.indexLabel)}</span>
            ${blurMode ? `<span class="slide-blur-hint">遮罩已開：點灰塊翻開關鍵字</span>` : ""}
          </div>
          <div class="callout-box ${esc(slide.tone || "tip")} slide-callout-box lesson-content">
            <div class="callout-title">${slide.titleHtml}</div>
            <div>${slide.bodyHtml}</div>
          </div>
        </div>
      `;
    } else if (slide.kind === "recap") {
      const slideFcHtml = (slide.flashcards || [])
        .map((fc, idx) => {
          const fcId = `slide-${track.id}-d${current.day}-fc-${idx}`;
          const isFlipped = flippedCards.has(fcId);
          return `
            <button type="button" class="flashcard ${isFlipped ? "flipped" : ""}" data-slide-fc-id="${fcId}">
              <div class="fc-q">Q${idx + 1}. ${esc(fc.q)}</div>
              ${isFlipped ? `<div class="fc-a">答：${esc(fc.a)}</div>` : `<div class="fc-hint">點擊翻開答案</div>`}
            </button>
          `;
        })
        .join("");

      slideInner = `
        <div class="slide-body slide-block">
          <div class="slide-concept-head">
            <span class="slide-kicker">🧠 ${esc(slide.indexLabel)}</span>
          </div>
          <h3 class="slide-title">${esc(slide.title)}</h3>
          ${slide.mnemonic ? `<div class="mnemonic-box lesson-content" style="margin:0 0 12px;">${slide.mnemonic}</div>` : ""}
          ${slideFcHtml ? `<div class="flashcards-grid slide-fc-grid">${slideFcHtml}</div>` : ""}
        </div>
      `;
    } else if (slide.kind === "concept") {
      slideInner = `
        <div class="slide-body slide-concept ${blurMode ? "blur-active" : ""}">
          <div class="slide-concept-head">
            <span class="slide-kicker">${esc(slide.indexLabel)}</span>
            ${blurMode ? `<span class="slide-blur-hint">遮罩已開：點灰塊翻開關鍵字</span>` : ""}
          </div>
          <h3 class="slide-title">${esc(slide.title)}</h3>
          <ul class="slide-points">
            ${slide.points.map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
          ${slide.tip ? `<div class="slide-tip-box"><strong>💡 老師提點／常考陷阱：</strong><span>${slide.tip}</span></div>` : ""}
          ${
            slide.qids.length
              ? `<div class="slide-qids-bar"><span>📌 對應考古題：</span>${slide.qids
                  .map((id) => `<span class="slide-qid-chip">${esc(id)}</span>`)
                  .join("")}</div>`
              : ""
          }
        </div>
      `;
    } else if (slide.kind === "feynman") {
      slideInner = `
        <div class="slide-body slide-feynman">
          <span class="slide-kicker amber">🗣️ ${esc(slide.badge)}</span>
          <h3 class="slide-title">${esc(slide.title)}</h3>
          <div class="slide-question-callout">${esc(slide.prompt)}</div>
          <p class="slide-hint">能用白話說出來，代表這段已經真正進入長期記憶！想複習可以按 <code>← 上一頁</code> 回看。</p>
        </div>
      `;
    } else {
      slideInner = `
        <div class="slide-body slide-action">
          <span class="slide-kicker">${esc(slide.badge)}</span>
          <h3 class="slide-title">${esc(slide.title)}</h3>
          <p class="slide-hero-sub" style="margin-bottom:16px;">${esc(slide.subtitle)}</p>
          ${renderActionButtonsHtml(track, current)}
        </div>
      `;
    }

    const dotsHtml = slides
      .map(
        (_, i) =>
          `<button type="button" class="slide-dot ${i === safeIdx ? "active" : ""}" data-slide-jump="${i}" aria-label="切換至第 ${i + 1} 頁" title="第 ${i + 1} 頁"></button>`
      )
      .join("");

    return `
      <div class="slide-stage ${blurMode ? "blur-mode" : ""} ${microSlideFullscreen ? "is-fullscreen" : ""}" id="micro-slide-stage">
        <div class="slide-topbar">
          <div class="slide-topbar-left">
            <span class="slide-counter">📽️ ${esc(track.shortName)}簡報 · 第 <strong>${safeIdx + 1} / ${slides.length}</strong> 頁</span>
            <div class="slide-progress-mini"><div class="slide-progress-fill" style="width:${progressPct}%"></div></div>
          </div>
          <div class="slide-topbar-right">
            <button type="button" class="btn btn-ghost btn-xs" id="btn-slide-blur">${blurMode ? "遮罩：開" : "遮罩：關"}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="btn-slide-fullscreen">${microSlideFullscreen ? "✕ 結束全螢幕 (ESC)" : "⛶ 全螢幕簡報"}</button>
          </div>
        </div>

        <div class="slide-canvas">${slideInner}</div>

        <div class="slide-controls">
          <button type="button" class="btn btn-ghost btn-sm" id="btn-slide-prev" ${safeIdx === 0 ? "disabled" : ""}>← 上一頁</button>
          <div class="slide-dots">${dotsHtml}</div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-slide-next" ${safeIdx === slides.length - 1 ? "disabled" : ""}>${
            safeIdx === slides.length - 1 ? "已是最後一頁" : "下一頁 →"
          }</button>
        </div>
      </div>
    `;
  }

  function renderMicroStudio() {
    const container = $("#micro-studio-container");
    if (!container || !MICRO_TRACKS.length) return;

    const track = MICRO_TRACKS.find((t) => t.id === activeTrackId) || MICRO_TRACKS[0];
    activeTrackId = track.id;
    saveJson(STORAGE_KEYS.activeTrack, activeTrackId);

    const trackDays = track.days;
    const doneSet = getTrackDoneSet(track.id);
    const savedDay = Number(dayByTrack[track.id]) || 1;
    const current = trackDays.find((d) => d.day === savedDay) || trackDays[0];
    dayByTrack[track.id] = current.day;
    saveJson(STORAGE_KEYS.dayByTrack, dayByTrack);

    const doneCount = doneSet.size;
    const totalDays = trackDays.length;
    const pct = Math.round((doneCount / totalDays) * 100);
    const isDone = doneSet.has(current.day);

    const nextUndone = trackDays.find((d) => !doneSet.has(d.day));
    const slides = buildMicroSlides(current);

    const trackCardsHtml = MICRO_TRACKS.map((t) => {
      const tDone = getTrackDoneSet(t.id).size;
      const tPct = Math.round((tDone / t.days.length) * 100);
      const isAct = t.id === track.id;
      return `
        <button type="button" class="track-card ${isAct ? "active" : ""}" data-select-track="${esc(t.id)}">
          <div class="track-card-top">
            <span class="track-card-title">${esc(t.icon)} ${esc(t.name)}</span>
            <span class="track-card-count">${tDone} / 30 天</span>
          </div>
          <div class="track-card-meta">${esc(t.stepRange)} · ${t.totalQuestions} 題 · ${esc(t.dailyLoad)}</div>
          <div class="track-mini-bar"><div class="track-mini-fill" style="width:${tPct}%"></div></div>
        </button>
      `;
    }).join("");

    const dayButtonsHtml = trackDays
      .map((d) => {
        const cls = [
          "micro-day-btn",
          d.day === current.day ? "active" : "",
          doneSet.has(d.day) ? "done" : "",
          d.type !== "lesson" ? "special" : "",
        ]
          .filter(Boolean)
          .join(" ");
        const shortTag =
          d.type === "review"
            ? "複習"
            : d.type === "mock"
            ? `模考${d.year}`
            : String(d.code || "");
        return `
          <button type="button" class="${cls}" data-micro-day="${d.day}" title="Day ${d.day}：${esc(d.title)}">
            <strong>${doneSet.has(d.day) ? "✓" : "D" + d.day}</strong>
            <small>${esc(shortTag)}</small>
          </button>
        `;
      })
      .join("");

    let bodyHtml = "";
    if (microViewMode === "slides") {
      bodyHtml = renderSlideDeckHtml(track, current, slides);
    } else if (current.type === "lesson") {
      const microCardsHtml = (current.flashcards || [])
        .map((fc, idx) => {
          const fcId = `micro-${track.id}-d${current.day}-fc-${idx}`;
          const isFlipped = flippedCards.has(fcId);
          return `
            <button type="button" class="flashcard ${isFlipped ? "flipped" : ""}" data-micro-fc-id="${fcId}">
              <div class="fc-q">Q${idx + 1}. ${esc(fc.q)}</div>
              ${isFlipped ? `<div class="fc-a">答：${esc(fc.a)}</div>` : `<div class="fc-hint">點擊翻開答案</div>`}
            </button>
          `;
        })
        .join("");

      bodyHtml = `
        ${current.mnemonic ? `<div class="mnemonic-box lesson-content" style="margin-top:0;">${current.mnemonic}</div>` : ""}

        <div class="micro-section-box lesson-content">
          <div class="micro-section-head">
            <h3>一、今日完整系統講義（對應教材 ${esc(current.sectionRef)}，完整原版未精簡）</h3>
            <span class="tag tag-teal">${(current.blocks || []).length} 個模組 · ${current.allIds.length} 題真題</span>
          </div>
          ${renderLessonBlocksHtml(current.blocks || [])}
        </div>

        ${
          microCardsHtml
            ? `
          <div class="micro-section-box">
            <div class="micro-section-head">
              <h3>二、今日主動回憶翻卡（${current.flashcards.length} 張）</h3>
              <span class="tag tag-muted">先自己想一遍再點卡片看解答</span>
            </div>
            <div class="flashcards-grid">${microCardsHtml}</div>
          </div>
        `
            : ""
        }

        <div class="micro-feynman">
          <strong>${microCardsHtml ? "三" : "二"}、一句話費曼檢核（試著蓋住上面回答）</strong>
          <div>${esc(current.feynman)}</div>
        </div>

        <div>
          <h3 style="font-size:15.5px; margin:0 0 10px; color:var(--primary);">${microCardsHtml ? "四" : "三"}、立刻小驗收（即時顯示答案＋白話詳解）</h3>
          ${renderActionButtonsHtml(track, current)}
        </div>
      `;
    } else if (current.type === "review") {
      bodyHtml = `
        <div class="micro-section-box">
          <h3>本週間隔複習重點（今天不學新知識！）</h3>
          <p style="margin:0 0 10px; font-size:14.5px; line-height:1.65;">${esc(current.summary)}</p>
          <ul class="micro-bullets">
            ${current.tips.map((t) => `<li>${esc(t)}</li>`).join("")}
          </ul>
        </div>
        ${renderActionButtonsHtml(track, current)}
      `;
    } else if (current.type === "mock") {
      bodyHtml = `
        <div class="micro-section-box">
          <h3>${current.year} 學年度「${esc(track.shortName)}」實戰驗收</h3>
          <p style="margin:0 0 10px; font-size:14.5px; line-height:1.65;">${esc(current.summary)}</p>
          <ul class="micro-bullets">
            ${current.tips.map((t) => `<li>${esc(t)}</li>`).join("")}
          </ul>
        </div>
        ${renderActionButtonsHtml(track, current)}
      `;
    }

    const totalFcAll = LESSONS.reduce((s, st) => s + (st.flashcards ? st.flashcards.length : 0), 0);
    const learnBtnLabel =
      current.type === "lesson"
        ? `📖 在完整系統講義開啟 ${current.sectionRef} →`
        : `📖 查看完整系統教材與 ${totalFcAll} 張翻卡 →`;

    const totalDoneAll = MICRO_TRACKS.reduce((sum, t) => sum + getTrackDoneSet(t.id).size, 0);

    container.innerHTML = `
      <div class="micro-shell">
        <div class="micro-top-card">
          <div class="micro-top-head">
            <div>
              <h2>三科獨立 30 天微嚼學習（106–115 十年 ${QUESTIONS.length} 題全覆蓋）</h2>
              <p class="micro-top-sub">教育、國文、數學各自獨立 30 天打卡！每日講義直接切分「2. 系統教材」完整段落（含完整表格、SVG 圖解與翻卡），完全不精簡。</p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <span class="tag tag-teal">三科累計 ${totalDoneAll} / 90 天</span>
              ${
                track.id === "math"
                  ? `<button type="button" class="tool-pill" id="btn-micro-mathbook">📐 數學 16 題型分類題本 (150 題)</button>`
                  : ""
              }
              <button type="button" class="tool-pill ${blurMode ? "active" : ""}" id="btn-micro-blur">
                主動回憶遮罩：<strong>${blurMode ? "開啟" : "關閉"}</strong>
              </button>
            </div>
          </div>

          <div class="track-grid" role="tablist" aria-label="三科獨立 30 天軌道切換">
            ${trackCardsHtml}
          </div>

          <div class="micro-progress-row">
            <span class="progress-badge">${esc(track.icon)} ${esc(track.shortName)}進度 <strong>${doneCount} / ${totalDays} 天</strong>（${pct}%）</span>
            <div class="micro-progress-track">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            ${nextUndone && nextUndone.day !== current.day ? `<button type="button" class="btn btn-ghost btn-xs" id="btn-micro-next-undone">跳至未完成 Day ${nextUndone.day}</button>` : `<span style="font-size:12.5px; color:var(--ink-muted);">${esc(track.dailyLoad)}</span>`}
          </div>

          <div class="micro-day-grid">${dayButtonsHtml}</div>
        </div>

        <article class="micro-card ${blurMode ? "blur-mode" : ""}">
          <div class="micro-card-head">
            <div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <span class="q-id-badge">${esc(track.icon)} ${esc(track.shortName)} Day ${current.day} / 30</span>
                <span class="tag tag-teal">${esc(current.week)} · 對應 ${esc(current.sectionRef || current.code)}</span>
                ${current.type === "lesson" ? `<span class="tag tag-amber">今日 ${current.allIds.length} 題</span>` : `<span class="tag tag-amber">${esc(current.subject)}</span>`}
                ${isDone ? `<span class="tag" style="background:#dcfce7; color:#166534;">✓ 已完成打卡</span>` : ""}
              </div>
              <h2 class="micro-card-title">${esc(current.title)}</h2>
              ${current.sources ? `<p class="micro-source-note">${esc(current.sources)}</p>` : ""}
            </div>
            <div class="micro-head-controls">
              <div class="mode-switch" role="group" aria-label="顯示模式切換">
                <button type="button" class="mode-switch-btn ${microViewMode === "list" ? "active" : ""}" data-micro-mode="list">📄 完整講義閱讀</button>
                <button type="button" class="mode-switch-btn ${microViewMode === "slides" ? "active" : ""}" data-micro-mode="slides">📽️ 教學簡報（${slides.length} 頁）</button>
              </div>
              <button type="button" class="btn ${isDone ? "btn-ghost" : "btn-primary"} btn-sm" id="btn-micro-toggle-done">
                ${isDone ? "✓ 已打卡（點此取消）" : "✓ 標記 Day " + current.day + " 完成"}
              </button>
            </div>
          </div>

          ${bodyHtml}

          <div class="micro-footer-bar">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-micro-prev" ${current.day <= 1 ? "disabled" : ""}>← Day ${Math.max(1, current.day - 1)}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-micro-to-learn">${esc(learnBtnLabel)}</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-micro-next" ${current.day >= totalDays ? "disabled" : ""}>Day ${Math.min(totalDays, current.day + 1)} →</button>
          </div>
        </article>
      </div>
    `;

    $$("[data-select-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = btn.dataset.selectTrack;
        if (nextId !== activeTrackId) {
          activeTrackId = nextId;
          microSlideIndex = 0;
          microSlideFullscreen = false;
          renderMicroStudio();
        }
      });
    });

    $$("[data-micro-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dayByTrack[track.id] = Number(btn.dataset.microDay);
        microSlideIndex = 0;
        microSlideFullscreen = false;
        renderMicroStudio();
      });
    });

    $$("[data-micro-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.dataset.microMode;
        if (nextMode !== microViewMode) {
          microViewMode = nextMode;
          microSlideIndex = 0;
          microSlideFullscreen = false;
          saveJson(STORAGE_KEYS.microViewMode, microViewMode);
          renderMicroStudio();
        }
      });
    });

    const toggleBlurShared = () => {
      blurMode = !blurMode;
      const learnBlurBtn = $("#btn-toggle-blur");
      if (learnBlurBtn) {
        learnBlurBtn.classList.toggle("active", blurMode);
        $("#blur-state-label").textContent = blurMode ? "開啟（點擊遮罩看答案）" : "關閉";
      }
      renderMicroStudio();
    };

    $("#btn-micro-blur").addEventListener("click", toggleBlurShared);

    const microMathBookBtn = $("#btn-micro-mathbook");
    if (microMathBookBtn) {
      microMathBookBtn.addEventListener("click", () => openMathWorkbook("ALL", "ALL"));
    }

    if (blurMode) {
      $$("#micro-studio-container .lesson-content strong, #micro-studio-container .blur-active strong").forEach((el) => {
        el.addEventListener("click", () => el.classList.toggle("revealed"));
      });
    }

    $$("[data-micro-fc-id], [data-slide-fc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.microFcId || btn.dataset.slideFcId;
        if (flippedCards.has(id)) flippedCards.delete(id);
        else flippedCards.add(id);
        renderMicroStudio();
      });
    });

    const nextUndoneBtn = $("#btn-micro-next-undone");
    if (nextUndoneBtn && nextUndone) {
      nextUndoneBtn.addEventListener("click", () => {
        dayByTrack[track.id] = nextUndone.day;
        microSlideIndex = 0;
        microSlideFullscreen = false;
        renderMicroStudio();
      });
    }

    $("#btn-micro-toggle-done").addEventListener("click", () => {
      const wasDone = doneSet.has(current.day);
      toggleTrackDayDone(track.id, current.day);
      if (!wasDone && current.day < totalDays) {
        dayByTrack[track.id] = current.day + 1;
        microSlideIndex = 0;
      }
      microSlideFullscreen = false;
      renderMicroStudio();
    });

    $("#btn-micro-prev").addEventListener("click", () => {
      if (current.day > 1) {
        dayByTrack[track.id] = current.day - 1;
        microSlideIndex = 0;
        microSlideFullscreen = false;
        renderMicroStudio();
      }
    });

    $("#btn-micro-next").addEventListener("click", () => {
      if (current.day < totalDays) {
        dayByTrack[track.id] = current.day + 1;
        microSlideIndex = 0;
        microSlideFullscreen = false;
        renderMicroStudio();
      }
    });

    const jumpToLearnSection = () => {
      microSlideFullscreen = false;
      if (current.stepId) activeStepId = current.stepId;
      switchTab("learn");
      if (typeof current.sectionIndex === "number") {
        const scope = fullHandoutMode
          ? $(`[data-step-id="${current.stepId || "step1"}"]`) || $("#active-lesson-container")
          : $("#active-lesson-container");
        const targetSec = scope ? scope.querySelectorAll(".chapter-section")[current.sectionIndex] : null;
        if (targetSec) {
          setTimeout(() => targetSec.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
        }
      }
    };

    $("#btn-micro-to-learn").addEventListener("click", jumpToLearnSection);

    if (microViewMode === "slides") {
      const prevBtn = $("#btn-slide-prev");
      const nextBtn = $("#btn-slide-next");
      const fsBtn = $("#btn-slide-fullscreen");
      const slideBlurBtn = $("#btn-slide-blur");

      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (microSlideIndex > 0) {
            microSlideIndex -= 1;
            renderMicroStudio();
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (microSlideIndex < slides.length - 1) {
            microSlideIndex += 1;
            renderMicroStudio();
          }
        });
      }
      if (fsBtn) {
        fsBtn.addEventListener("click", () => {
          microSlideFullscreen = !microSlideFullscreen;
          renderMicroStudio();
        });
      }
      if (slideBlurBtn) {
        slideBlurBtn.addEventListener("click", toggleBlurShared);
      }
      $$("[data-slide-jump]").forEach((dot) => {
        dot.addEventListener("click", () => {
          microSlideIndex = Number(dot.dataset.slideJump);
          renderMicroStudio();
        });
      });
    }

    $$("[data-micro-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.microAction;
        microSlideFullscreen = false;
        if (act === "min") {
          startQuiz({
            title: `${track.shortName} Day ${current.day} 極累保底（${current.minimalIds.length} 題）`,
            mode: "custom",
            questions: getQuestionsByIds(current.minimalIds),
            instant: true,
          });
        } else if (act === "all") {
          startQuiz({
            title: `${track.shortName} Day ${current.day}：${current.title}`,
            mode: "custom",
            questions: getQuestionsByIds(current.allIds),
            instant: true,
          });
        } else if (act === "jump-learn") {
          jumpToLearnSection();
        } else if (act === "wrong-subj") {
          const qs = shuffle(QUESTIONS.filter((q) => q.subject === track.subject && wrongIds.has(q.id)));
          if (!qs.length) return alert(`目前「${track.shortName}」錯題本是空的，表現超棒！`);
          startQuiz({ title: `${track.shortName}錯題複習（${qs.length} 題）`, mode: "custom", questions: qs, instant: true });
        } else if (act === "step-cards") {
          activeStepId = current.stepId || "step1";
          switchTab("learn");
        } else if (act === "bookmarks-subj") {
          const qs = shuffle(QUESTIONS.filter((q) => q.subject === track.subject && bookmarkIds.has(q.id)));
          if (!qs.length) return alert(`目前沒有「${track.shortName}」收藏題，刷題時可點右上角 ☆ 收藏易錯題！`);
          startQuiz({ title: `${track.shortName}收藏題複習（${qs.length} 題）`, mode: "custom", questions: qs, instant: true });
        } else if (act === "mock-subj") {
          const yr = current.year;
          const qs = QUESTIONS.filter((q) => q.year === yr && q.subject === track.subject).sort((a, b) => a.num - b.num);
          startQuiz({ title: `${yr} 學年度「${track.shortName}」實戰（${qs.length} 題）`, mode: "custom", questions: qs, instant: false });
        } else if (act === "mock-all") {
          const yr = current.year;
          const qs = QUESTIONS.filter((q) => q.year === yr).sort((a, b) => a.volume - b.volume || a.num - b.num);
          startQuiz({ title: `${yr} 學年度 國小教程全套合考（50 題）`, mode: "mock", questions: qs, instant: false });
        }
      });
    });
  }

  // =========================================================
  // NAVIGATION
  // =========================================================
  function syncPrintOrientation(tabName) {
    let dynStyle = $("#dynamic-print-page");
    if (tabName === "scholars") {
      if (!dynStyle) {
        dynStyle = document.createElement("style");
        dynStyle.id = "dynamic-print-page";
        document.head.appendChild(dynStyle);
      }
      dynStyle.textContent = "@media print { @page { size: A4 landscape; margin: 10mm 11mm; } }";
    } else if (dynStyle) {
      dynStyle.textContent = "";
    }
  }

  function switchTab(tabName) {
    $$(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
    syncPrintOrientation(tabName);
    if (tabName === "micro") renderMicroStudio();
    if (tabName === "learn") renderStudyStudio();
    if (tabName === "bank") renderBankSection();
    if (tabName === "pdfs") renderPdfLibrary();
    if (tabName === "scholars") renderScholarsHall();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // =========================================================
  // QUIZ ENGINE
  // =========================================================
  function startQuiz({ title, mode, questions, instant = false }) {
    if (!questions.length) {
      alert("沒有符合條件的試題！");
      return;
    }
    if (quizState && quizState.timerId) clearInterval(quizState.timerId);

    quizState = {
      title,
      mode,
      questions,
      answers: {},
      currentIndex: 0,
      instant,
      submitted: false,
      elapsedSec: 0,
      timerId: null,
    };

    $("#quiz-setup").classList.add("hidden");
    $("#quiz-result").classList.add("hidden");
    $("#quiz-runner").classList.remove("hidden");
    $("#runner-title").textContent = title;
    $("#btn-submit-quiz").classList.remove("hidden");
    $("#runner-timer").textContent = "00:00";

    quizState.timerId = setInterval(() => {
      if (!quizState || quizState.submitted) return;
      quizState.elapsedSec += 1;
      $("#runner-timer").textContent = formatTime(quizState.elapsedSec);
    }, 1000);

    switchTab("quiz");
    renderActiveQuestion();
    renderPalette();
  }

  function toggleBookmark(qid) {
    if (bookmarkIds.has(qid)) bookmarkIds.delete(qid);
    else bookmarkIds.add(qid);
    saveJson(STORAGE_KEYS.bookmarks, Array.from(bookmarkIds));
    updateReviewCounts();
  }

  function renderActiveQuestion() {
    if (!quizState) return;
    const { questions, currentIndex, answers, instant, submitted } = quizState;
    const q = questions[currentIndex];
    const total = questions.length;
    const chosen = answers[q.id];
    const reveal = submitted || (instant && Boolean(chosen));
    const isStarred = bookmarkIds.has(q.id);

    $("#runner-progress-text").textContent = `第 ${currentIndex + 1} / ${total} 題`;
    $("#runner-progress-bar").style.width = `${((currentIndex + 1) / total) * 100}%`;
    $("#btn-prev-q").disabled = currentIndex === 0;
    $("#btn-next-q").textContent = currentIndex === total - 1 ? "完成檢視 →" : "下一題 →";

    const errataBadge = q.errata
      ? `<span class="tag tag-errata">${esc(q.errata)}</span>`
      : q.isBonus
      ? `<span class="tag tag-errata">官方公告：本題送分</span>`
      : q.validAnswers.length > 1
      ? `<span class="tag tag-errata">官方釋疑：${esc(q.ans)} 皆可</span>`
      : "";

    const imageHtml = renderMathFigureHtml(q, false);

    const optionsHtml = q.options
      .map((optText, idx) => {
        const key = OPT_KEYS[idx];
        let cls = "option-btn";
        if (reveal) {
          if (q.isBonus) {
            if (chosen === key) cls += " correct";
          } else if (q.validAnswers.includes(key)) {
            cls += " correct";
          } else if (chosen === key) {
            cls += " wrong";
          }
        } else if (chosen === key) {
          cls += " selected";
        }
        return `
          <button type="button" class="${cls}" data-opt="${key}" ${reveal ? "disabled" : ""}>
            <span class="opt-key">${key}</span>
            <span>${esc(optText)}</span>
          </button>
        `;
      })
      .join("");

    let feedbackHtml = "";
    if (reveal) {
      if (q.isBonus) {
        feedbackHtml = `<div class="feedback-banner ok">官方公告本題「送分」，選答任一選項皆計為答對。</div>`;
      } else if (!chosen) {
        feedbackHtml = `<div class="feedback-banner bad">未作答。官方正確答案為：<strong>${esc(q.ans)}</strong></div>`;
      } else if (isCorrectAnswer(q, chosen)) {
        feedbackHtml = `<div class="feedback-banner ok">答對了！官方參考答案：<strong>${esc(q.ans)}</strong></div>`;
      } else {
        feedbackHtml = `<div class="feedback-banner bad">答錯了（您選 ${esc(chosen)}）。官方正確答案為：<strong>${esc(q.ans)}</strong>，已自動收錄至「3. 題庫與錯題」。</div>`;
      }
    }

    const explanationHtml =
      reveal && q.explanation
        ? `<div class="explanation-box"><div class="explanation-title">白話詳解與知識點</div><div class="explanation-body">${esc(q.explanation)}</div></div>`
        : "";

    $("#active-question-card").innerHTML = `
      <div class="q-meta-row">
        <div class="q-tags">
          <span class="q-id-badge">${q.year} 學年度 · 第 ${q.volume} 卷 · 第 ${q.num} 題</span>
          <span class="tag tag-teal">${esc(q.subject)}</span>
          <span class="tag tag-muted">${esc(q.topic)}</span>
          ${errataBadge}
        </div>
        <button type="button" class="star-btn ${isStarred ? "starred" : ""}" id="btn-star-active">
          ${isStarred ? "★ 已收藏" : "☆ 收藏"}
        </button>
      </div>
      <div class="q-stem">${esc(q.stem)}</div>
      ${imageHtml}
      <div class="options-list">${optionsHtml}</div>
      ${feedbackHtml}
      ${explanationHtml}
    `;

    $("#btn-star-active").addEventListener("click", () => {
      toggleBookmark(q.id);
      renderActiveQuestion();
    });

    $$("#active-question-card .option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (reveal) return;
        const key = btn.dataset.opt;
        quizState.answers[q.id] = key;
        if (quizState.instant && !isCorrectAnswer(q, key)) {
          wrongIds.add(q.id);
          saveJson(STORAGE_KEYS.wrong, Array.from(wrongIds));
          updateReviewCounts();
        }
        renderActiveQuestion();
        renderPalette();
      });
    });
  }

  function renderPalette() {
    if (!quizState) return;
    const { questions, answers, currentIndex, instant, submitted } = quizState;
    const answeredCnt = Object.keys(answers).length;
    $("#palette-answered-count").textContent = `已答 ${answeredCnt} / ${questions.length} 題`;

    $("#palette-grid").innerHTML = questions
      .map((q, idx) => {
        const chosen = answers[q.id];
        const reveal = submitted || (instant && Boolean(chosen));
        let cls = "pal-btn";
        if (idx === currentIndex) cls += " current";
        if (reveal && chosen) {
          cls += isCorrectAnswer(q, chosen) ? " correct" : " wrong";
        } else if (chosen) {
          cls += " answered";
        }
        return `<button type="button" class="${cls}" data-idx="${idx}">${idx + 1}</button>`;
      })
      .join("");

    $$("#palette-grid .pal-btn").forEach((b) => {
      b.addEventListener("click", () => {
        quizState.currentIndex = Number(b.dataset.idx);
        renderActiveQuestion();
        renderPalette();
      });
    });
  }

  function submitQuiz() {
    if (!quizState || quizState.submitted) return;
    const unanswered = quizState.questions.length - Object.keys(quizState.answers).length;
    if (unanswered > 0 && !confirm(`尚有 ${unanswered} 題未作答，確定要現在交卷結算嗎？`)) {
      return;
    }

    quizState.submitted = true;
    if (quizState.timerId) clearInterval(quizState.timerId);

    let correctCount = 0;
    const topicStats = {};
    const wrongInRun = [];

    quizState.questions.forEach((q) => {
      const chosen = quizState.answers[q.id];
      const ok = isCorrectAnswer(q, chosen);
      if (!topicStats[q.topic]) topicStats[q.topic] = { total: 0, ok: 0 };
      topicStats[q.topic].total += 1;
      if (ok) {
        correctCount += 1;
        topicStats[q.topic].ok += 1;
      } else {
        wrongInRun.push({ q, chosen });
        wrongIds.add(q.id);
      }
    });

    saveJson(STORAGE_KEYS.wrong, Array.from(wrongIds));

    const total = quizState.questions.length;
    const pct = Math.round((correctCount / total) * 100);
    const scoreText = quizState.mode === "mock"
      ? `${correctCount * 2} / ${total * 2} 分`
      : `${correctCount} / ${total} 題`;

    historyList.unshift({
      date: new Date().toLocaleString("zh-TW", { hour12: false }),
      title: quizState.title,
      correct: correctCount,
      total,
      pct,
      duration: formatTime(quizState.elapsedSec),
    });
    historyList = historyList.slice(0, 30);
    saveJson(STORAGE_KEYS.history, historyList);
    updateReviewCounts();
    updateQuickStats();

    $("#quiz-runner").classList.add("hidden");
    const resEl = $("#quiz-result");
    resEl.classList.remove("hidden");

    const topicRowsHtml = Object.entries(topicStats)
      .sort((a, b) => a[1].ok / a[1].total - b[1].ok / b[1].total)
      .map(([topic, st]) => {
        const tp = Math.round((st.ok / st.total) * 100);
        return `
          <div class="topic-bar-row">
            <span>${esc(topic)}</span>
            <div class="bar-track"><div class="bar-inner" style="width:${tp}%"></div></div>
            <span>${st.ok}/${st.total} (${tp}%)</span>
          </div>
        `;
      })
      .join("");

    const wrongHtml = wrongInRun.length
      ? wrongInRun
          .map(({ q, chosen }) => `
            <div class="bank-item">
              <div class="q-meta-row">
                <div class="q-tags">
                  <span class="q-id-badge">${q.year}-${q.volume}-${String(q.num).padStart(2, "0")}</span>
                  <span class="tag tag-teal">${esc(q.subject)}</span>
                  <span class="tag tag-muted">${esc(q.topic)}</span>
                </div>
                <span class="tag tag-amber">您的作答：${chosen ? esc(chosen) : "未作答"} ｜ 正解：${esc(q.ans)}</span>
              </div>
              <div class="q-stem">${esc(q.stem)}</div>
              ${renderMathFigureHtml(q, false)}
              <div class="bank-opts">
                ${q.options
                  .map((o, i) => {
                    const k = OPT_KEYS[i];
                    const isAns = q.isBonus || q.validAnswers.includes(k);
                    return `<div class="bank-opt ${isAns ? "is-answer" : ""}">(${k}) ${esc(o)}</div>`;
                  })
                  .join("")}
              </div>
              ${q.explanation ? `<div class="explanation-box"><div class="explanation-title">白話詳解與知識點</div><div class="explanation-body">${esc(q.explanation)}</div></div>` : ""}
            </div>
          `)
          .join("")
      : `<div class="feedback-banner ok">太棒了！本次測驗全數答對，沒有任何錯題。</div>`;

    resEl.innerHTML = `
      <div class="result-card">
        <div class="card-head">
          <h2>測驗結果：${esc(quizState.title)}</h2>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-back-learn">回到研讀教材</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-back-setup">測驗設定</button>
            ${wrongInRun.length ? `<button type="button" class="btn btn-primary btn-sm" id="btn-retry-wrong-run">立即重練本次錯題 (${wrongInRun.length})</button>` : ""}
          </div>
        </div>

        <div class="result-summary-grid">
          <div class="result-metric"><div class="label">得分／答對</div><div class="val">${esc(scoreText)}</div></div>
          <div class="result-metric"><div class="label">正確率</div><div class="val">${pct}%</div></div>
          <div class="result-metric"><div class="label">作答題數</div><div class="val">${total} 題</div></div>
          <div class="result-metric"><div class="label">花費時間</div><div class="val">${formatTime(quizState.elapsedSec)}</div></div>
        </div>

        <h3>各主題表現診斷</h3>
        <div class="topic-bars">${topicRowsHtml}</div>

        <h3 style="margin-bottom:12px;">錯題回顧（已同步收錄至錯題本）</h3>
        <div class="bank-list">${wrongHtml}</div>
      </div>
    `;

    $("#btn-back-learn").addEventListener("click", () => {
      resEl.classList.add("hidden");
      $("#quiz-setup").classList.remove("hidden");
      switchTab("learn");
    });

    $("#btn-back-setup").addEventListener("click", () => {
      resEl.classList.add("hidden");
      $("#quiz-setup").classList.remove("hidden");
    });

    const retryBtn = $("#btn-retry-wrong-run");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        startQuiz({
          title: `錯題重練：${quizState.title}`,
          mode: "custom",
          questions: wrongInRun.map((x) => x.q),
          instant: true,
        });
      });
    }
  }

  // =========================================================
  // TAB 3: QUESTION BANK, MATH WORKBOOK, WRONG BOOK, BOOKMARKS, HISTORY, ERRATA
  // =========================================================
  function openMathWorkbook(moduleId = "ALL", groupId = "ALL") {
    activeBankView = "mathbook";
    mathWbModule = moduleId;
    mathWbGroupId = groupId;
    switchTab("bank");
  }

  function renderBankSection() {
    $$("[data-bview]").forEach((b) => b.classList.toggle("active", b.dataset.bview === activeBankView));
    $("#bank-filters-bar").classList.toggle("hidden", activeBankView !== "all");

    const listEl = $("#bank-list");

    if (activeBankView === "mathbook") {
      const modules = [
        { id: "ALL", label: "全部 4 篇 (150 題)" },
        { id: "A", label: "A. 數與量與應用 (48)" },
        { id: "B", label: "B. 代數與函數 (33)" },
        { id: "C", label: "C. 幾何與圖形 (47)" },
        { id: "D", label: "D. 統計與機率 (22)" },
      ];

      const groupsInModule = mathWbModule === "ALL"
        ? MATH_WORKBOOK
        : MATH_WORKBOOK.filter((g) => g.moduleId === mathWbModule);

      if (mathWbGroupId !== "ALL" && !groupsInModule.some((g) => g.id === mathWbGroupId)) {
        mathWbGroupId = "ALL";
      }

      const visibleGroups = mathWbGroupId === "ALL"
        ? groupsInModule
        : groupsInModule.filter((g) => g.id === mathWbGroupId);

      const visibleQuestionIds = visibleGroups.flatMap((g) => g.questionIds);
      const visibleCount = visibleQuestionIds.length;

      const modPillsHtml = modules
        .map(
          (m) => `<button type="button" class="pill-btn ${mathWbModule === m.id ? "active" : ""}" data-wb-mod="${m.id}">${esc(m.label)}</button>`
        )
        .join("");

      const groupChipsHtml = [
        `<button type="button" class="wb-chip ${mathWbGroupId === "ALL" ? "active" : ""}" data-wb-group="ALL">顯示本篇全部（${groupsInModule.length} 題型 · ${groupsInModule.reduce((s, g) => s + g.questionIds.length, 0)} 題）</button>`,
        ...groupsInModule.map(
          (g) => `<button type="button" class="wb-chip ${mathWbGroupId === g.id ? "active" : ""}" data-wb-group="${g.id}">${esc(g.code)}·${esc(g.title.split("、")[0])} (${g.questionIds.length})</button>`
        ),
      ].join("");

      function renderWorkbookItemHtml(q, g, idx, showAns) {
        const isStarred = bookmarkIds.has(q.id);
        const maxOptLen = Math.max(...q.options.map((o) => String(o).length));
        const colsClass =
          maxOptLen <= 12 ? "wb-opts-4col" : maxOptLen <= 28 ? "wb-opts-2col" : "wb-opts-1col";
        const errataTag = q.errata
          ? `<span class="tag tag-errata">${esc(q.errata)}</span>`
          : q.isBonus
          ? `<span class="tag tag-errata">送分</span>`
          : q.validAnswers.length > 1
          ? `<span class="tag tag-errata">正解：${esc(q.ans)}</span>`
          : "";

        return `
          <div class="wb-item" data-qid="${q.id}">
            <div class="wb-item-head">
              <div class="wb-item-tags">
                <span class="wb-num">${idx + 1}.</span>
                <span class="wb-qid">${q.year}-${q.volume}-${String(q.num).padStart(2, "0")}</span>
                <span class="wb-topic">${esc(q.topic)}</span>
                ${errataTag}
                ${showAns ? `<span class="wb-ans-pill">答：${esc(q.ans)}</span>` : ""}
              </div>
              <button type="button" class="star-btn no-print ${isStarred ? "starred" : ""}" data-star-id="${q.id}">
                ${isStarred ? "★ 已收藏" : "☆ 收藏"}
              </button>
            </div>
            <div class="wb-stem">${esc(q.stem)}</div>
            ${renderMathFigureHtml(q, true)}
            <div class="wb-opts ${colsClass}">
              ${q.options
                .map((o, i) => {
                  const k = OPT_KEYS[i];
                  const isAns = showAns && (q.isBonus || q.validAnswers.includes(k));
                  return `<div class="wb-opt ${isAns ? "is-answer" : ""}">(${k}) ${esc(o)}</div>`;
                })
                .join("")}
            </div>
            ${showAns && q.explanation ? `<div class="wb-exp"><strong>解析：</strong>${esc(q.explanation)}</div>` : ""}
          </div>
        `;
      }

      const groupsHtml = visibleGroups
        .map((g) => {
          const qs = getQuestionsByIds(g.questionIds);
          const cardsHtml = qs
            .map((q, idx) => renderWorkbookItemHtml(q, g, idx, mathWbShowAns))
            .join("");
          return `
            <section class="wb-group-section" id="wb-group-${esc(g.id)}">
              <div class="wb-group-header">
                <div class="wb-group-meta">
                  <div class="q-tags" style="margin-bottom:4px;">
                    <span class="q-id-badge">${esc(g.code)}</span>
                    <span class="tag tag-teal">${esc(g.moduleName)}</span>
                    <span class="tag tag-amber">集中練習 ${qs.length} 題</span>
                  </div>
                  <h3>${esc(g.title)}</h3>
                  <p class="wb-group-sub">${esc(g.subtitle)}</p>
                </div>
                <div class="wb-group-actions no-print">
                  <button type="button" class="btn btn-primary btn-sm" data-wb-quiz-group="${esc(g.id)}">🎯 線上練習這 ${qs.length} 題</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-print-group="${esc(g.id)}">🖨️ 單獨列印本題型</button>
                </div>
              </div>
              <div class="wb-formula-box">
                <strong>🔑 破題關鍵公式與陷阱：</strong>${g.keyFormula}
              </div>
              <div class="wb-questions-stack">
                ${cardsHtml}
              </div>
            </section>
          `;
        })
        .join("");

      const answerKeyHtml = !mathWbShowAns
        ? `<section class="wb-answer-key">
            <h4>✅ 數學題本簡答速查表（空白自測後對答案用）</h4>
            <div class="wb-answer-key-grid">
              ${visibleGroups
                .map((g) => {
                  const qs = getQuestionsByIds(g.questionIds);
                  const row = qs
                    .map((q, idx) => `${idx + 1}.${q.isBonus ? "送分" : esc(q.ans)}`)
                    .join("　");
                  return `<div class="wb-ak-group"><strong>${esc(g.code)}：</strong>${row}</div>`;
                })
                .join("")}
            </div>
          </section>`
        : "";

      listEl.innerHTML = `
        <div class="wb-control-card no-print">
          <div class="wb-control-top">
            <div>
              <h3 style="font-size:18px; margin-bottom:4px;">📐 數學 150 題「同概念題型分類題本」（106–115 學年度）</h3>
              <p style="font-size:13.5px; color:var(--ink-muted); margin:0;">依相同解題套路與數學概念濃縮成 16 大題型，建議挑一個弱項單元一次連續做完，直接從題目累積手感！</p>
            </div>
            <div class="wb-top-actions">
              <button type="button" class="btn btn-primary btn-sm" id="btn-wb-quiz-filtered">🎯 線上刷目前篩選（${visibleCount} 題）</button>
              <button type="button" class="btn btn-secondary btn-sm" id="btn-wb-print">🖨️ 列印目前數學題本</button>
            </div>
          </div>

          <div class="wb-module-row">${modPillsHtml}</div>
          <div class="wb-chip-grid">${groupChipsHtml}</div>

          <div class="wb-bottom-bar">
            <label class="checkbox-label">
              <input type="checkbox" id="wb-show-answers" ${mathWbShowAns ? "checked" : ""} />
              顯示答案與破題詳解（取消勾選＝精簡空白練習卷＋末頁簡答速查）
            </label>
            <span class="bank-summary">目前顯示：<strong>${visibleGroups.length}</strong> 個題型、共 <strong>${visibleCount} / 150</strong> 題（純文字已校對重排，54 張幾何與統計圖表以向量重繪）</span>
          </div>
        </div>

        <header class="print-handout-header wb-print-only-header">
          <div class="print-handout-badges">
            <span class="tag tag-teal">國小教程數學題型分類題本（A4 精簡版）</span>
            <span class="tag tag-muted">106–115 學年度 · 共 ${visibleGroups.length} 題型 · ${visibleCount} 題</span>
          </div>
          <h2>國立臺南大學國小教程數學 — 歷屆同概念集中學習題本</h2>
          <p class="print-handout-sub">將相同數學概念與考法集中編排，每題型附「破題關鍵公式」與歷屆真題；54 張必看圖表採高解析向量重繪。</p>
        </header>

        ${groupsHtml}
        ${answerKeyHtml}
      `;

      $$("[data-wb-mod]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mathWbModule = btn.dataset.wbMod;
          mathWbGroupId = "ALL";
          renderBankSection();
        });
      });

      $$("[data-wb-group]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mathWbGroupId = btn.dataset.wbGroup;
          renderBankSection();
        });
      });

      $("#wb-show-answers").addEventListener("change", (e) => {
        mathWbShowAns = e.target.checked;
        renderBankSection();
      });

      $("#btn-wb-quiz-filtered").addEventListener("click", () => {
        const qs = getQuestionsByIds(visibleQuestionIds);
        const modLabel = modules.find((m) => m.id === mathWbModule)?.label || "數學題本";
        const grpLabel = mathWbGroupId !== "ALL"
          ? visibleGroups[0]?.title || mathWbGroupId
          : modLabel;
        startQuiz({ title: `數學題型題本：${grpLabel}`, mode: "custom", questions: qs, instant: true });
      });

      $("#btn-wb-print").addEventListener("click", () => window.print());

      $$("[data-wb-quiz-group]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const g = MATH_WORKBOOK.find((x) => x.id === btn.dataset.wbQuizGroup);
          if (!g) return;
          startQuiz({ title: `數學${g.code}：${g.title}`, mode: "custom", questions: getQuestionsByIds(g.questionIds), instant: true });
        });
      });

      $$("[data-wb-print-group]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const g = MATH_WORKBOOK.find((x) => x.id === btn.dataset.wbPrintGroup);
          if (!g) return;
          mathWbModule = g.moduleId;
          mathWbGroupId = g.id;
          renderBankSection();
          setTimeout(() => window.print(), 80);
        });
      });

      bindStarButtons("#bank-list");
      return;
    }

    if (activeBankView === "history") {
      if (!historyList.length) {
        listEl.innerHTML = `<div class="bank-item">尚無測驗紀錄，先去「1. 步驟研讀教材」讀完一步並做 5 題小驗收吧！</div>`;
        return;
      }
      listEl.innerHTML = `
        <div class="study-section table-scroll">
          <table class="study-table">
            <thead><tr><th>完成時間</th><th>測驗名稱</th><th>答對題數</th><th>正確率</th><th>耗時</th></tr></thead>
            <tbody>
              ${historyList
                .map(
                  (h) => `<tr>
                    <td>${esc(h.date)}</td>
                    <td><strong>${esc(h.title)}</strong></td>
                    <td>${h.correct} / ${h.total}</td>
                    <td><span class="tag ${h.pct >= 70 ? "tag-teal" : "tag-amber"}">${h.pct}%</span></td>
                    <td>${esc(h.duration)}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    if (activeBankView === "errata") {
      listEl.innerHTML = `
        <div class="study-section table-scroll">
          <div class="study-section-head">
            <h3>國小教程官方試題疑義與更正紀錄表（106–115 學年度第 1、2 卷）</h3>
          </div>
          <table class="study-table">
            <thead><tr><th>學年度</th><th>卷別與題號</th><th>官方釋疑公告結果</th><th>系統計分方式</th></tr></thead>
            <tbody>
              <tr><td>108 學年度</td><td>第 1 卷第 6 題</td><td>皮亞傑同化概念題幹語意爭議，本題「送分」</td><td>送分（選任一選項均計分）</td></tr>
              <tr><td>109 學年度</td><td>第 1 卷第 11、12 題</td><td>維果斯基 ZPD／鷹架理論題組選項爭議，兩題「送分」</td><td>送分（選任一選項均計分）</td></tr>
              <tr><td>111 學年度</td><td>第 1 卷第 7 題</td><td>答案更改為「C」</td><td>正解為 C</td></tr>
              <tr><td>111 學年度</td><td>第 2 卷第 5 題</td><td>題目算式有誤，本題「送分」</td><td>送分（選任一選項均計分）</td></tr>
              <tr><td>112 學年度</td><td>第 1 卷第 10 題</td><td>答案更改為「B、C」皆可</td><td>選 B 或 C 皆計為答對</td></tr>
              <tr><td>112 學年度</td><td>第 1 卷第 20 題</td><td>題幹缺乏彈性，本題「送分」</td><td>送分（選任一選項均計分）</td></tr>
              <tr><td>113 學年度</td><td>第 1 卷第 34 題</td><td>答案更改為「B」、「C」皆可</td><td>選 B 或 C 皆計為答對</td></tr>
              <tr><td>113 學年度</td><td>第 2 卷第 1 題</td><td>本題「送分」</td><td>送分</td></tr>
              <tr><td>114 學年度</td><td>第 2 卷第 8 題</td><td>答案更改為「A」</td><td>正解為 A</td></tr>
              <tr><td>114 學年度</td><td>第 2 卷第 11 題</td><td>超出國中會考範圍，本題「送分」</td><td>送分</td></tr>
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    if (activeBankView === "wrong" || activeBankView === "bookmarks") {
      const idSet = activeBankView === "wrong" ? wrongIds : bookmarkIds;
      const list = QUESTIONS.filter((q) => idSet.has(q.id));
      if (!list.length) {
        listEl.innerHTML = `<div class="bank-item">${activeBankView === "wrong" ? "目前錯題本是空的！答錯題目會自動記錄於此。" : "尚未收藏任何試題，可在測驗或題庫中點擊「☆ 收藏」。"}</div>`;
        return;
      }
      const extraBtn = activeBankView === "wrong"
        ? (q) => `<button type="button" class="btn btn-ghost btn-sm" data-remove-wrong="${q.id}">移出錯題本</button>`
        : null;
      listEl.innerHTML = list.map((q) => renderQuestionCardReadonly(q, true, extraBtn)).join("");
      bindStarButtons("#bank-list");
      $$("#bank-list [data-remove-wrong]").forEach((btn) => {
        btn.addEventListener("click", () => {
          wrongIds.delete(btn.dataset.removeWrong);
          saveJson(STORAGE_KEYS.wrong, Array.from(wrongIds));
          updateReviewCounts();
          renderBankSection();
        });
      });
      return;
    }

    const qStr = ($("#bank-search").value || "").trim().toLowerCase();
    const yearVal = $("#bank-year").value;
    const subjVal = $("#bank-subject").value;
    const topicVal = $("#bank-topic").value;
    const showAns = $("#bank-show-answers").checked;

    const filtered = QUESTIONS.filter((q) => {
      if (yearVal !== "ALL" && String(q.year) !== yearVal) return false;
      if (subjVal !== "ALL" && q.subject !== subjVal) return false;
      if (topicVal !== "ALL" && q.topic !== topicVal) return false;
      if (qStr) {
        const hay = `${q.id} ${q.stem} ${q.options.join(" ")} ${q.topic}`.toLowerCase();
        if (!hay.includes(qStr)) return false;
      }
      return true;
    });

    $("#bank-summary").textContent = `共篩選出 ${filtered.length} / ${QUESTIONS.length} 題`;
    const displayLimit = 120;
    const slice = filtered.slice(0, displayLimit);
    const listHtml = slice.map((q) => renderQuestionCardReadonly(q, showAns)).join("");
    const notice = filtered.length > displayLimit
      ? `<div class="bank-item" style="text-align:center; color:var(--ink-muted);">僅顯示前 ${displayLimit} 題，請善用關鍵字或年度／科目篩選縮小範圍。</div>`
      : "";
    listEl.innerHTML = listHtml ? listHtml + notice : `<div class="bank-item">找不到符合條件的試題，請嘗試其他關鍵字。</div>`;
    bindStarButtons("#bank-list");
  }

  function renderQuestionCardReadonly(q, showAns = true, extraAction = null, prefixBadgeHtml = "") {
    const isStarred = bookmarkIds.has(q.id);
    const errataBadge = q.errata
      ? `<span class="tag tag-errata">${esc(q.errata)}</span>`
      : q.isBonus
      ? `<span class="tag tag-errata">送分</span>`
      : q.validAnswers.length > 1
      ? `<span class="tag tag-errata">正解：${esc(q.ans)}</span>`
      : "";

    return `
      <div class="bank-item" data-qid="${q.id}">
        <div class="q-meta-row">
          <div class="q-tags">
            ${prefixBadgeHtml}
            <span class="q-id-badge">${q.year} 年 · 第 ${q.volume} 卷 · 第 ${q.num} 題</span>
            <span class="tag tag-teal">${esc(q.subject)}</span>
            <span class="tag tag-muted">${esc(q.topic)}</span>
            ${errataBadge}
            ${showAns ? `<span class="tag tag-teal">答案：${esc(q.ans)}</span>` : ""}
          </div>
          <div class="no-print" style="display:flex; gap:6px; align-items:center;">
            ${extraAction ? extraAction(q) : ""}
            <button type="button" class="star-btn ${isStarred ? "starred" : ""}" data-star-id="${q.id}">
              ${isStarred ? "★ 已收藏" : "☆ 收藏"}
            </button>
          </div>
        </div>
        <div class="q-stem" style="font-size:15.5px; margin-bottom:10px;">${esc(q.stem)}</div>
        ${renderMathFigureHtml(q, false)}
        <div class="bank-opts">
          ${q.options
            .map((o, i) => {
              const k = OPT_KEYS[i];
              const isAns = showAns && (q.isBonus || q.validAnswers.includes(k));
              return `<div class="bank-opt ${isAns ? "is-answer" : ""}">(${k}) ${esc(o)}</div>`;
            })
            .join("")}
        </div>
        ${showAns && q.explanation ? `<div class="explanation-box"><div class="explanation-title">白話詳解與知識點</div><div class="explanation-body">${esc(q.explanation)}</div></div>` : ""}
      </div>
    `;
  }

  function bindStarButtons(containerSel) {
    $$(containerSel + " [data-star-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.starId;
        toggleBookmark(qid);
        const starred = bookmarkIds.has(qid);
        btn.classList.toggle("starred", starred);
        btn.textContent = starred ? "★ 已收藏" : "☆ 收藏";
        if (activeBankView === "bookmarks" && $("#tab-bank").classList.contains("active")) {
          renderBankSection();
        }
      });
    });
  }

  // =========================================================
  // INIT
  // =========================================================
  function init() {
    updateReviewCounts();
    updateQuickStats();
    renderPomodoro();
    syncTopicDropdown("#custom-subject", "#custom-topic");
    syncTopicDropdown("#bank-subject", "#bank-topic");
    renderMicroStudio();
    renderStudyStudio();

    const params = new URLSearchParams(window.location.search);
    if (params.get("expand") === "1") scholarExpandAll = true;
    const initTab = params.get("tab") || (window.location.hash ? window.location.hash.replace("#", "") : "");
    if (["micro", "learn", "quiz", "bank", "pdfs", "scholars"].includes(initTab)) {
      switchTab(initTab);
    }

    $$(".nav-tab").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));

    $("#btn-toggle-blur").addEventListener("click", () => {
      blurMode = !blurMode;
      $("#btn-toggle-blur").classList.toggle("active", blurMode);
      $("#blur-state-label").textContent = blurMode ? "開啟（點擊遮罩看答案）" : "關閉";
      renderStudyStudio();
    });

    const fullHandoutBtn = $("#btn-toggle-full-handout");
    if (fullHandoutBtn) {
      fullHandoutBtn.addEventListener("click", () => {
        fullHandoutMode = !fullHandoutMode;
        fullHandoutBtn.classList.toggle("active", fullHandoutMode);
        const label = $("#handout-state-label");
        if (label) label.textContent = fullHandoutMode ? "全部展開（完整講義）" : "單步閱讀";
        renderStudyStudio();
      });
    }

    const printHandoutBtn = $("#btn-print-handout");
    if (printHandoutBtn) {
      printHandoutBtn.addEventListener("click", () => {
        if (!fullHandoutMode) {
          fullHandoutMode = true;
          if (fullHandoutBtn) fullHandoutBtn.classList.add("active");
          const label = $("#handout-state-label");
          if (label) label.textContent = "全部展開（完整講義）";
          renderStudyStudio();
        }
        setTimeout(() => window.print(), 80);
      });
    }

    $("#btn-pomo-toggle").addEventListener("click", togglePomodoro);
    $("#btn-pomo-reset").addEventListener("click", resetPomodoro);

    $("#custom-subject").addEventListener("change", () => syncTopicDropdown("#custom-subject", "#custom-topic"));
    $("#bank-subject").addEventListener("change", () => {
      syncTopicDropdown("#bank-subject", "#bank-topic");
      renderBankSection();
    });

    $("#btn-start-mock").addEventListener("click", () => {
      const year = Number($("#mock-year").value);
      const volVal = $("#mock-volume").value;
      const instant = $("#mock-instant").checked;
      let qs;
      let title;
      if (volVal === "ALL") {
        qs = QUESTIONS.filter((q) => q.year === year).sort((a, b) => a.volume - b.volume || a.num - b.num);
        title = `${year} 學年度 國小教程全套合考（第 1＋2 卷）`;
      } else {
        const vol = Number(volVal);
        qs = QUESTIONS.filter((q) => q.year === year && q.volume === vol).sort((a, b) => a.num - b.num);
        title = `${year} 學年度 ${vol === 1 ? "第 1 卷（教育＋國語文）" : "第 2 卷（數學）"}`;
      }
      startQuiz({ title, mode: "mock", questions: qs, instant });
    });

    $("#btn-start-custom").addEventListener("click", () => {
      const subj = $("#custom-subject").value;
      const topic = $("#custom-topic").value;
      const cnt = $("#custom-count").value;
      const order = $("#custom-order").value;
      const instant = $("#custom-instant").checked;
      let qs = QUESTIONS.filter((q) => (subj === "ALL" || q.subject === subj) && (topic === "ALL" || q.topic === topic));
      qs = order === "random" ? shuffle(qs) : qs.slice().sort((a, b) => b.year - a.year || a.volume - b.volume || a.num - b.num);
      if (cnt !== "ALL") qs = qs.slice(0, Number(cnt));
      const label = topic !== "ALL" ? `${subj} · ${topic}` : subj === "ALL" ? "綜合練習" : subj;
      startQuiz({ title: `主題練習：${label}`, mode: "custom", questions: qs, instant });
    });

    const quizMathBookBtn = $("#btn-quiz-to-mathbook");
    if (quizMathBookBtn) {
      quizMathBookBtn.addEventListener("click", () => openMathWorkbook("ALL", "ALL"));
    }

    $("#btn-prev-q").addEventListener("click", () => {
      if (!quizState || quizState.currentIndex === 0) return;
      quizState.currentIndex -= 1;
      renderActiveQuestion();
      renderPalette();
    });

    $("#btn-next-q").addEventListener("click", () => {
      if (!quizState) return;
      if (quizState.currentIndex < quizState.questions.length - 1) {
        quizState.currentIndex += 1;
        renderActiveQuestion();
        renderPalette();
      } else {
        submitQuiz();
      }
    });

    $("#btn-submit-quiz").addEventListener("click", submitQuiz);
    $("#btn-quit-quiz").addEventListener("click", () => {
      if (quizState && quizState.timerId) clearInterval(quizState.timerId);
      quizState = null;
      $("#quiz-runner").classList.add("hidden");
      $("#quiz-result").classList.add("hidden");
      $("#quiz-setup").classList.remove("hidden");
    });

    $$("[data-bview]").forEach((b) => {
      b.addEventListener("click", () => {
        activeBankView = b.dataset.bview;
        renderBankSection();
      });
    });

    $("#bank-search").addEventListener("input", renderBankSection);
    $("#bank-year").addEventListener("change", renderBankSection);
    $("#bank-topic").addEventListener("change", renderBankSection);
    $("#bank-show-answers").addEventListener("change", renderBankSection);

    $("#btn-quiz-wrong").addEventListener("click", () => {
      const qs = shuffle(QUESTIONS.filter((q) => wrongIds.has(q.id)));
      if (!qs.length) return alert("目前錯題本是空的！");
      startQuiz({ title: "錯題本集中複習", mode: "custom", questions: qs, instant: true });
    });

    $("#btn-quiz-bookmarks").addEventListener("click", () => {
      const qs = shuffle(QUESTIONS.filter((q) => bookmarkIds.has(q.id)));
      if (!qs.length) return alert("目前沒有收藏的試題！");
      startQuiz({ title: "個人收藏試題複習", mode: "custom", questions: qs, instant: true });
    });

    $("#btn-clear-wrong").addEventListener("click", () => {
      if (!wrongIds.size) return;
      if (confirm("確定要清空所有錯題紀錄嗎？")) {
        wrongIds.clear();
        saveJson(STORAGE_KEYS.wrong, []);
        updateReviewCounts();
        renderBankSection();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (activeScholarId) {
        if (e.key === "Escape") {
          activeScholarId = null;
          renderScholarModal();
          return;
        }
        if (e.key === "ArrowLeft") {
          const prevBtn = $("#btn-scholar-prev");
          if (prevBtn && !prevBtn.disabled) {
            e.preventDefault();
            prevBtn.click();
          }
          return;
        }
        if (e.key === "ArrowRight") {
          const nextBtn = $("#btn-scholar-next");
          if (nextBtn && !nextBtn.disabled) {
            e.preventDefault();
            nextBtn.click();
          }
          return;
        }
      }

      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;

      // Teaching slide navigation in Tab 1 (30-day micro-learning)
      const microTabActive = $("#tab-micro") && $("#tab-micro").classList.contains("active");
      if (microTabActive && microViewMode === "slides") {
        if (e.key === "Escape" && microSlideFullscreen) {
          microSlideFullscreen = false;
          renderMicroStudio();
          return;
        }
        if (e.key === "ArrowLeft") {
          const prevSlideBtn = $("#btn-slide-prev");
          if (prevSlideBtn && !prevSlideBtn.disabled) {
            e.preventDefault();
            prevSlideBtn.click();
          }
          return;
        }
        if (e.key === "ArrowRight") {
          const nextSlideBtn = $("#btn-slide-next");
          if (nextSlideBtn && !nextSlideBtn.disabled) {
            e.preventDefault();
            nextSlideBtn.click();
          }
          return;
        }
      }

      if (!quizState || quizState.submitted || $("#quiz-runner").classList.contains("hidden")) return;
      const keyMap = { a: "A", b: "B", c: "C", d: "D", 1: "A", 2: "B", 3: "C", 4: "D" };
      const k = keyMap[e.key.toLowerCase()];
      if (k) {
        const optBtn = $(`#active-question-card .option-btn[data-opt="${k}"]`);
        if (optBtn && !optBtn.disabled) optBtn.click();
      } else if (e.key === "ArrowLeft") {
        $("#btn-prev-q").click();
      } else if (e.key === "ArrowRight") {
        $("#btn-next-q").click();
      }
    });
  }

  // =========================================================
  // HALL OF SCHOLARS (教育名人堂 66 位人物專頁)
  // =========================================================
  const scholarQuestionsCache = new Map();
  function getScholarQuestions(scholar) {
    if (scholarQuestionsCache.has(scholar.id)) return scholarQuestionsCache.get(scholar.id);
    const terms = scholar.matchTerms || [scholar.nameZh, scholar.shortEn];
    const matched = QUESTIONS.filter((q) => {
      if (q.subject !== "教育理念與實務") return false;
      const hay = `${q.stem} ${q.options.join(" ")} ${q.explanation || ""}`;
      return terms.some((t) => {
        if (/^[A-Za-z.\s]+$/.test(t)) {
          const escaped = t.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          return new RegExp(`\\b${escaped}\\b`, "i").test(hay);
        }
        return hay.includes(t);
      });
    });
    scholarQuestionsCache.set(scholar.id, matched);
    return matched;
  }

  function getFilteredScholars() {
    const q = scholarSearch.trim().toLowerCase();
    return SCHOLARS.filter((s) => {
      if (scholarCategory !== "ALL" && s.category !== scholarCategory) return false;
      if (scholarSource !== "ALL" && s.sourceBadge !== scholarSource) return false;
      if (scholarEngOnly && !s.engExamAlert) return false;
      if (q) {
        const blob = `${s.nameZh} ${s.nameEn} ${s.shortEn} ${s.categoryLabel} ${s.nationality} ${s.oneLiner} ${s.quote} ${s.achievements.join(" ")} ${s.story}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }

  function renderScholarsGridAndCount() {
    const gridWrap = $("#scholars-grid-wrap");
    const countLabel = $("#scholars-count-label");
    if (!gridWrap) return;

    const filtered = getFilteredScholars();
    if (countLabel) {
      countLabel.innerHTML = `目前顯示：<strong>${filtered.length}</strong> / ${SCHOLARS.length} 位教育名人`;
    }

    if (!filtered.length) {
      gridWrap.innerHTML = `<div class="panel-card" style="text-align:center; padding:32px; color:var(--ink-muted);">找不到符合條件的教育名人，請試著清除關鍵字或切換領域篩選。</div>`;
      return;
    }

    const cardsHtml = filtered
      .map((s) => {
        const relatedQs = getScholarQuestions(s);
        const expandedHtml = scholarExpandAll
          ? `
            <div class="scholar-expanded-body">
              <div class="scholar-quote-mini">${esc(s.quote)}</div>
              <div>
                <strong>📌 重要事蹟與教育考點：</strong>
                <ul class="scholar-bullets">
                  ${s.achievements.map((a) => `<li>${esc(a)}</li>`).join("")}
                </ul>
              </div>
              <div class="scholar-story-mini">
                <strong>📖 人物故事與典故：</strong>${esc(s.story)}
              </div>
            </div>
          `
          : "";

        return `
          <article class="scholar-card" data-scholar-card="${esc(s.id)}">
            <div class="scholar-card-top">
              <div class="scholar-portrait-wrap">
                ${renderScholarPortrait(s)}
              </div>
              <div class="scholar-head-meta">
                <div class="scholar-badges">
                  <span class="tag ${s.sourceBadge === "教材核心" ? "tag-teal" : "tag-muted"}">${esc(s.sourceBadge)}</span>
                  <span class="tag tag-amber">${esc(s.categoryLabel)}</span>
                  ${s.engExamAlert ? `<span class="tag tag-eng-alert">⚠️ 曾考純英文</span>` : ""}
                </div>
                <h3 class="scholar-name-zh">${esc(s.nameZh)}</h3>
                <div class="scholar-name-en">${esc(s.nameEn)}</div>
                <div class="scholar-life">${esc(s.nationality)} · ${esc(s.years)}</div>
              </div>
            </div>
            <p class="scholar-oneliner">${esc(s.oneLiner)}</p>
            ${expandedHtml}
            <div class="scholar-card-actions no-print">
              <span class="scholar-q-count">${relatedQs.length ? `歷屆相關考題：${relatedQs.length} 題` : "教材必背／書目代表"}</span>
              <button type="button" class="btn btn-secondary btn-xs" data-open-scholar="${esc(s.id)}">
                🖼️ 看畫像詳解與故事 →
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    gridWrap.innerHTML = `<div class="scholars-grid ${scholarExpandAll ? "expanded-view" : ""}">${cardsHtml}</div>`;

    $$("[data-open-scholar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeScholarId = btn.dataset.openScholar;
        renderScholarModal();
      });
    });
  }

  function renderScholarModal() {
    const existing = $("#scholar-modal-root");
    if (existing) existing.remove();
    if (!activeScholarId) return;

    const list = getFilteredScholars();
    const pool = list.some((x) => x.id === activeScholarId) ? list : SCHOLARS;
    const idx = pool.findIndex((x) => x.id === activeScholarId);
    const s = pool[idx];
    if (!s) return;

    const prevS = idx > 0 ? pool[idx - 1] : null;
    const nextS = idx < pool.length - 1 ? pool[idx + 1] : null;
    const relatedQs = getScholarQuestions(s);

    const qChipsHtml = relatedQs.length
      ? `
        <div class="scholar-q-chips">
          ${relatedQs
            .slice(0, 12)
            .map((q) => `<span class="q-id-badge">${esc(q.id)}</span>`)
            .join("")}
          ${relatedQs.length > 12 ? `<span class="tag tag-muted">…等共 ${relatedQs.length} 題</span>` : ""}
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-scholar-quiz">
          🎯 立即演練「${esc(s.nameZh)}」相關歷屆試題（${relatedQs.length} 題）
        </button>
      `
      : `<p style="font-size:13.5px; color:var(--ink-muted); margin:0;">此學者目前主要出現於系統教材核心概念、指定書目或科學學習法，暫無單獨命題題號。</p>`;

    const modalRoot = document.createElement("div");
    modalRoot.id = "scholar-modal-root";
    modalRoot.className = "scholar-modal-backdrop no-print";
    modalRoot.innerHTML = `
      <div class="scholar-modal" role="dialog" aria-modal="true" aria-label="${esc(s.nameZh)} 詳細介紹">
        <div class="scholar-modal-head">
          <div class="scholar-portrait-wrap">
            ${renderScholarPortrait(s)}
          </div>
          <div style="flex:1; min-width:0; padding-right:28px;">
            <div class="scholar-badges">
              <span class="tag ${s.sourceBadge === "教材核心" ? "tag-teal" : "tag-muted"}">${esc(s.sourceBadge)}</span>
              <span class="tag tag-amber">${esc(s.categoryLabel)}</span>
              ${s.engExamAlert ? `<span class="tag tag-eng-alert">⚠️ 南大曾考純英文：${esc(s.shortEn)}</span>` : ""}
            </div>
            <h3 class="scholar-name-zh" style="font-size:23px;">${esc(s.nameZh)}</h3>
            <div class="scholar-name-en" style="font-size:14.5px;">${esc(s.nameEn)}（考題常見寫法：${esc(s.shortEn)}）</div>
            <div class="scholar-life" style="font-size:13px;">${esc(s.nationality)} · ${esc(s.years)}</div>
          </div>
          <button type="button" class="scholar-modal-close" id="btn-scholar-modal-close" aria-label="關閉">✕</button>
        </div>

        <div class="scholar-modal-body">
          <div class="scholar-modal-quote">${esc(s.quote)}</div>

          <div class="scholar-modal-section">
            <h4>🔑 一句話秒記</h4>
            <p style="margin:0; font-size:14.5px; line-height:1.65; color:var(--ink);">${esc(s.oneLiner)}</p>
          </div>

          <div class="scholar-modal-section">
            <h4>📌 重要事蹟與教育貢獻（考前必抓）</h4>
            <ul class="scholar-bullets" style="font-size:14px; line-height:1.7;">
              ${s.achievements.map((a) => `<li>${esc(a)}</li>`).join("")}
            </ul>
          </div>

          <div class="scholar-modal-section">
            <h4>📖 人物小故事與經典實驗／典故</h4>
            <div class="scholar-story-box">${esc(s.story)}</div>
          </div>

          <div class="scholar-modal-section">
            <h4>📝 十年歷屆題庫關聯</h4>
            ${qChipsHtml}
          </div>
        </div>

        <div class="scholar-modal-foot">
          <button type="button" class="btn btn-ghost btn-sm" id="btn-scholar-prev" ${prevS ? "" : "disabled"}>
            ← ${prevS ? esc(prevS.nameZh) : "已是第一位"}
          </button>
          <span style="font-size:12.5px; color:var(--ink-muted);">第 ${idx + 1} / ${pool.length} 位（可用 ← → 鍵切換）</span>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-scholar-next" ${nextS ? "" : "disabled"}>
            ${nextS ? esc(nextS.nameZh) : "已是最後一位"} →
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modalRoot);

    modalRoot.addEventListener("click", (e) => {
      if (e.target === modalRoot) {
        activeScholarId = null;
        renderScholarModal();
      }
    });
    $("#btn-scholar-modal-close").addEventListener("click", () => {
      activeScholarId = null;
      renderScholarModal();
    });
    if (prevS) {
      $("#btn-scholar-prev").addEventListener("click", () => {
        activeScholarId = prevS.id;
        renderScholarModal();
      });
    }
    if (nextS) {
      $("#btn-scholar-next").addEventListener("click", () => {
        activeScholarId = nextS.id;
        renderScholarModal();
      });
    }
    const quizBtn = $("#btn-scholar-quiz");
    if (quizBtn && relatedQs.length) {
      quizBtn.addEventListener("click", () => {
        activeScholarId = null;
        renderScholarModal();
        startQuiz({
          title: `教育名人特訓：${s.nameZh} (${s.shortEn})`,
          mode: "custom",
          questions: relatedQs,
          instant: true,
        });
      });
    }
  }

  function renderScholarsHall() {
    const container = $("#scholars-container");
    if (!container) return;

    const cats = [
      { id: "ALL", label: "全部名人" },
      { id: "philosophy", label: "教育哲學與倫理" },
      { id: "psychology", label: "教育心理與發展" },
      { id: "pedagogy", label: "教學與課程評量" },
      { id: "sociology", label: "教育社會學與行政" },
      { id: "contemporary", label: "數位與學習法" },
      { id: "exam_ext", label: "歷屆試題延伸" },
    ];

    const catPillsHtml = cats
      .map((c) => {
        const cnt = c.id === "ALL" ? SCHOLARS.length : SCHOLARS.filter((s) => s.category === c.id).length;
        return `<button type="button" class="pill-btn ${scholarCategory === c.id ? "active" : ""}" data-sch-cat="${c.id}">${esc(c.label)} (${cnt})</button>`;
      })
      .join("");

    const engCount = SCHOLARS.filter((s) => s.engExamAlert).length;
    const coreCount = SCHOLARS.filter((s) => s.sourceBadge === "教材核心").length;
    const extCount = SCHOLARS.filter((s) => s.sourceBadge === "題庫延伸").length;

    container.innerHTML = `
      <div class="scholars-control-card no-print">
        <div class="scholars-hero-row">
          <div>
            <h2>🏛️ 教育名人堂（系統教材 ${coreCount} 位 ＋ 歷屆試題延伸 ${extCount} 位 ＝ 共 ${SCHOLARS.length} 位）</h2>
            <p class="scholars-hero-sub">每位學者皆附專屬向量畫像、名言金句、必考事蹟與生平故事；用「人物故事」記住理論，考場上看到英文名字也能秒速對號入座！</p>
          </div>
          <div class="scholars-top-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-scholars-expand">
              ${scholarExpandAll ? "🗂️ 收合為精簡畫像牆" : "📖 全部展開事蹟與故事"}
            </button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-scholars-print">🖨️ 橫式 A4 雙欄列印圖鑑</button>
          </div>
        </div>

        <div class="scholars-filter-row">${catPillsHtml}</div>

        <div class="scholars-toolbar">
          <div class="scholars-search-wrap">
            <input type="search" id="scholar-search-input" class="scholars-search-input" placeholder="搜尋中文/英文名、理論或故事（例：Peters、鷹架、漣漪、可汗…）" value="${esc(scholarSearch)}" />
            <label class="checkbox-label">
              <input type="checkbox" id="scholar-eng-only" ${scholarEngOnly ? "checked" : ""} />
              ⚠️ 只看曾考純英文（${engCount} 位）
            </label>
            <select id="scholar-source-select" class="select-sm" style="padding:5px 10px; border:1px solid var(--border); border-radius:8px; font:inherit; font-size:13px;">
              <option value="ALL" ${scholarSource === "ALL" ? "selected" : ""}>收錄來源：全部 (${SCHOLARS.length})</option>
              <option value="教材核心" ${scholarSource === "教材核心" ? "selected" : ""}>僅教材核心 (${coreCount})</option>
              <option value="題庫延伸" ${scholarSource === "題庫延伸" ? "selected" : ""}>僅歷屆題庫延伸 (${extCount})</option>
            </select>
          </div>
          <span class="bank-summary" id="scholars-count-label"></span>
        </div>
      </div>

      <header class="print-handout-header scholars-print-header">
        <div class="print-handout-badges">
          <span class="tag tag-teal">臺南大學國小教程甄試 — 教育名人圖鑑</span>
          <span class="tag tag-muted">共 ${SCHOLARS.length} 位教育哲學／心理／社會與教學名人</span>
        </div>
        <h2>教育名人堂：專屬畫像、核心事蹟與故事總整理</h2>
        <p class="print-handout-sub">含系統教材 ${coreCount} 位核心學者與歷屆試題延伸 ${extCount} 位代表人物（標註 ⚠️ 為南大曾考純英文姓名之高頻學者）。</p>
      </header>

      <div id="scholars-grid-wrap"></div>
    `;

    $$("[data-sch-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scholarCategory = btn.dataset.schCat;
        renderScholarsHall();
      });
    });

    $("#scholar-search-input").addEventListener("input", (e) => {
      scholarSearch = e.target.value;
      renderScholarsGridAndCount();
    });

    $("#scholar-eng-only").addEventListener("change", (e) => {
      scholarEngOnly = e.target.checked;
      renderScholarsGridAndCount();
    });

    $("#scholar-source-select").addEventListener("change", (e) => {
      scholarSource = e.target.value;
      renderScholarsGridAndCount();
    });

    $("#btn-scholars-expand").addEventListener("click", () => {
      scholarExpandAll = !scholarExpandAll;
      renderScholarsHall();
    });

    $("#btn-scholars-print").addEventListener("click", () => {
      syncPrintOrientation("scholars");
      if (!scholarExpandAll) {
        scholarExpandAll = true;
        renderScholarsHall();
      }
      setTimeout(() => window.print(), 60);
    });

    renderScholarsGridAndCount();
  }

  init();
})();
