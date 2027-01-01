(() => {
  const QUESTIONS = window.NUTN_QUESTIONS || [];
  const OPT_KEYS = ["A", "B", "C", "D"];

  const STORAGE_KEYS = {
    wrong: "nutn_edutest_wrong_v1",
    bookmarks: "nutn_edutest_bookmarks_v1",
    history: "nutn_edutest_history_v1",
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

  let quizState = null; // { title, mode, volume, questions, answers, currentIndex, instant, submitted, startTime, timerId }
  let activeReviewView = "wrong";
  let activeStudyModule = "overview";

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
      <div class="stat-chip"><strong>${QUESTIONS.length}</strong><span>收錄總題數</span></div>
      <div class="stat-chip"><strong>5 年</strong><span>111–115 學年度</span></div>
      <div class="stat-chip"><strong>${historyList.length}</strong><span>已完成測驗</span></div>
      <div class="stat-chip"><strong>${avgPct === "—" ? "—" : avgPct + "%"}</strong><span>平均正確率</span></div>
    `;
  }

  function syncMockVolumeOptions() {
    const year = Number($("#mock-year").value);
    const volSel = $("#mock-volume");
    const opt3 = volSel.querySelector('option[value="3"]');
    const hasVol3 = year >= 113;
    opt3.disabled = !hasVol3;
    opt3.textContent = hasVol3
      ? "第 3 卷：特殊教育導論－特教學程（40 題 · 100 分）"
      : "第 3 卷：特殊教育導論（113 學年度起開設）";
    if (!hasVol3 && volSel.value === "3") {
      volSel.value = "1";
    }
  }

  // Navigation
  function switchTab(tabName) {
    $$(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
    if (tabName === "bank") renderBank();
    if (tabName === "review") renderReview();
    if (tabName === "study") renderStudyModule(activeStudyModule);
  }

  // Quiz Engine
  function startQuiz({ title, mode, volume = null, questions, instant = false }) {
    if (!questions.length) {
      alert("沒有符合條件的試題！");
      return;
    }
    if (quizState && quizState.timerId) clearInterval(quizState.timerId);

    quizState = {
      title,
      mode,
      volume,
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

    const passageHtml = q.passage
      ? `<div class="passage-box"><strong>題組情境：</strong>${esc(q.passage)}</div>`
      : "";

    const imageHtml = q.image
      ? `<div class="math-figure-wrap">
           <img src="${esc(q.image)}" alt="${esc(q.year)}學年度數學第${q.num}題原卷圖形" loading="lazy" />
           <div class="math-figure-caption">官方原卷題目與圖形（第 ${q.num} 題）</div>
         </div>`
      : "";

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
        feedbackHtml = `<div class="feedback-banner bad">答錯了（您選 ${esc(chosen)}）。官方正確答案為：<strong>${esc(q.ans)}</strong>，已自動加入錯題本。</div>`;
      }
    }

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
      ${passageHtml}
      <div class="q-stem">${esc(q.stem)}</div>
      ${imageHtml}
      <div class="options-list">${optionsHtml}</div>
      ${feedbackHtml}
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
        if (quizState.instant) {
          if (!isCorrectAnswer(q, key)) {
            wrongIds.add(q.id);
            saveJson(STORAGE_KEYS.wrong, Array.from(wrongIds));
            updateReviewCounts();
          }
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
    if (!quizState) return;
    if (quizState.submitted) return;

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
    let scoreText = `${correctCount} / ${total} 題`;
    if (quizState.mode === "mock") {
      const perQ = quizState.volume === 3 ? 2.5 : 2;
      const maxPts = total * perQ;
      const pts = correctCount * perQ;
      scoreText = `${pts} / ${maxPts} 分`;
    }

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
              ${q.passage ? `<div class="passage-box">${esc(q.passage)}</div>` : ""}
              <div class="q-stem">${esc(q.stem)}</div>
              ${q.image ? `<div class="math-figure-wrap"><img src="${esc(q.image)}" alt="題圖" /></div>` : ""}
              <div class="bank-opts">
                ${q.options
                  .map((o, i) => {
                    const k = OPT_KEYS[i];
                    const isAns = q.isBonus || q.validAnswers.includes(k);
                    return `<div class="bank-opt ${isAns ? "is-answer" : ""}">(${k}) ${esc(o)}</div>`;
                  })
                  .join("")}
              </div>
            </div>
          `)
          .join("")
      : `<div class="feedback-banner ok">太棒了！本次測驗全數答對，沒有任何錯題。</div>`;

    resEl.innerHTML = `
      <div class="result-card">
        <div class="card-head">
          <h2>測驗結果：${esc(quizState.title)}</h2>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-back-setup">返回出題設定</button>
            ${wrongInRun.length ? `<button type="button" class="btn btn-primary btn-sm" id="btn-retry-wrong-run">立即重練本次錯題 (${wrongInRun.length})</button>` : ""}
          </div>
        </div>

        <div class="result-summary-grid">
          <div class="result-metric"><div class="label">得分／答對</div><div class="val">${esc(scoreText)}</div></div>
          <div class="result-metric"><div class="label">正確率</div><div class="val">${pct}%</div></div>
          <div class="result-metric"><div class="label">作答題數</div><div class="val">${total} 題</div></div>
          <div class="result-metric"><div class="label">花費時間</div><div class="val">${formatTime(quizState.elapsedSec)}</div></div>
        </div>

        <h3>各主題表現診斷（由待加強排序）</h3>
        <div class="topic-bars">${topicRowsHtml}</div>

        <h3 style="margin-bottom:12px;">錯題回顧（已同步收錄至錯題本）</h3>
        <div class="bank-list">${wrongHtml}</div>
      </div>
    `;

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

  // Question Bank Explorer
  function renderBank() {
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
        const hay = `${q.id} ${q.stem} ${q.options.join(" ")} ${q.passage || ""} ${q.topic}`.toLowerCase();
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

    $("#bank-list").innerHTML = listHtml ? listHtml + notice : `<div class="bank-item">找不到符合條件的試題，請嘗試其他關鍵字。</div>`;
    bindStarButtons("#bank-list");
  }

  function renderQuestionCardReadonly(q, showAns = true, extraAction = null) {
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
            <span class="q-id-badge">${q.year} 年 · 第 ${q.volume} 卷 · 第 ${q.num} 題</span>
            <span class="tag tag-teal">${esc(q.subject)}</span>
            <span class="tag tag-muted">${esc(q.topic)}</span>
            ${errataBadge}
            ${showAns ? `<span class="tag tag-teal">答案：${esc(q.ans)}</span>` : ""}
          </div>
          <div style="display:flex; gap:6px; align-items:center;">
            ${extraAction ? extraAction(q) : ""}
            <button type="button" class="star-btn ${isStarred ? "starred" : ""}" data-star-id="${q.id}">
              ${isStarred ? "★ 已收藏" : "☆ 收藏"}
            </button>
          </div>
        </div>
        ${q.passage ? `<div class="passage-box"><strong>題組情境：</strong>${esc(q.passage)}</div>` : ""}
        <div class="q-stem" style="font-size:15.5px; margin-bottom:10px;">${esc(q.stem)}</div>
        ${q.image ? `<div class="math-figure-wrap"><img src="${esc(q.image)}" alt="${esc(q.id)}" loading="lazy" /></div>` : ""}
        <div class="bank-opts">
          ${q.options
            .map((o, i) => {
              const k = OPT_KEYS[i];
              const isAns = showAns && (q.isBonus || q.validAnswers.includes(k));
              return `<div class="bank-opt ${isAns ? "is-answer" : ""}">(${k}) ${esc(o)}</div>`;
            })
            .join("")}
        </div>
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
        if (activeReviewView === "bookmarks" && $("#tab-review").classList.contains("active")) {
          renderReview();
        }
      });
    });
  }

  // Review Tab
  function renderReview() {
    $$(".review-tabs .pill-btn").forEach((b) => b.classList.toggle("active", b.dataset.rview === activeReviewView));
    const container = $("#review-list");

    if (activeReviewView === "history") {
      if (!historyList.length) {
        container.innerHTML = `<div class="bank-item">尚無測驗紀錄，快去「線上測驗」挑戰第一份考古題吧！</div>`;
        return;
      }
      container.innerHTML = `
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

    const idSet = activeReviewView === "wrong" ? wrongIds : bookmarkIds;
    const list = QUESTIONS.filter((q) => idSet.has(q.id));
    if (!list.length) {
      container.innerHTML = `<div class="bank-item">${activeReviewView === "wrong" ? "目前錯題本是空的！答錯題目會自動記錄於此。" : "尚未收藏任何試題，可在測驗或題庫瀏覽中點擊「☆ 收藏」。"}</div>`;
      return;
    }

    const extraBtn = activeReviewView === "wrong"
      ? (q) => `<button type="button" class="btn btn-ghost btn-sm" data-remove-wrong="${q.id}">移出錯題本</button>`
      : null;

    container.innerHTML = list.map((q) => renderQuestionCardReadonly(q, true, extraBtn)).join("");
    bindStarButtons("#review-list");
    $$("#review-list [data-remove-wrong]").forEach((btn) => {
      btn.addEventListener("click", () => {
        wrongIds.delete(btn.dataset.removeWrong);
        saveJson(STORAGE_KEYS.wrong, Array.from(wrongIds));
        updateReviewCounts();
        renderReview();
      });
    });
  }

  // Study Hub Modules
  function practiceTopic(subject, topic = "ALL") {
    let qs = QUESTIONS.filter((q) => (subject === "ALL" ? true : q.subject === subject) && (topic === "ALL" ? true : q.topic === topic));
    qs = shuffle(qs);
    const label = topic === "ALL" ? subject : `${subject} · ${topic}`;
    startQuiz({ title: `主題練習：${label}`, mode: "custom", questions: qs, instant: true });
  }

  function renderStudyModule(mod) {
    activeStudyModule = mod;
    $$("#study-subtabs .pill-btn").forEach((b) => b.classList.toggle("active", b.dataset.module === mod));
    const el = $("#study-content");

    if (mod === "overview") {
      // Topic distribution bars
      const counts = {};
      QUESTIONS.forEach((q) => {
        const key = `${q.subject}｜${q.topic}`;
        counts[key] = (counts[key] || 0) + 1;
      });
      const maxCnt = Math.max(...Object.values(counts));
      const distHtml = Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .map(([k, cnt]) => {
          const [subj, topic] = k.split("｜");
          const w = Math.round((cnt / maxCnt) * 100);
          return `
            <div class="topic-bar-row" style="grid-template-columns: 240px 1fr 90px;">
              <span><strong>${esc(subj)}</strong> · ${esc(topic)}</span>
              <div class="bar-track"><div class="bar-inner" style="width:${w}%"></div></div>
              <span>${cnt} 題 <button type="button" class="btn btn-ghost btn-sm" style="padding:2px 7px; font-size:11.5px;" data-practice-subj="${esc(subj)}" data-practice-topic="${esc(topic)}">練習</button></span>
            </div>
          `;
        })
        .join("");

      el.innerHTML = `
        <div class="study-section table-scroll">
          <div class="study-section-head">
            <h3>1. 考試架構、計分方式與適用學程</h3>
          </div>
          <table class="study-table">
            <thead><tr><th>考卷</th><th>科目與題號</th><th>題數與配分</th><th>適用學程</th><th>命題範圍</th></tr></thead>
            <tbody>
              <tr><td><strong>第 1 卷</strong></td><td>教育理念與實務（1–20 題）<br>國語文（21–35 題）</td><td>35 題選擇題 × 2 分 = <strong>70 分</strong></td><td>中等、國小、幼教學程</td><td>教育概論、法規、教心；學測國語文範圍</td></tr>
              <tr><td><strong>第 2 卷</strong></td><td>數學（1–15 題）</td><td>15 題選擇題 × 2 分 = <strong>30 分</strong></td><td>國小學程加考</td><td>國民中學教育會考數學範圍</td></tr>
              <tr><td><strong>第 3 卷</strong></td><td>特殊教育導論（1–40 題）</td><td>40 題選擇題 × 2.5 分 = <strong>100 分</strong></td><td>特教學程（113 學年度起）</td><td>112 年修訂《特殊教育法》、身心障礙與資優教育</td></tr>
            </tbody>
          </table>
        </div>

        <div class="study-section">
          <div class="study-section-head">
            <h3>2. 國立臺南大學官方參考書目（114–115 學年度）</h3>
          </div>
          <div class="study-notes-grid">
            <div class="note-box">
              <h4>第 1 卷－教育理念與實務</h4>
              <ul>
                <li>吳清山（2023）。《教育概論》。五南圖書。</li>
                <li>吳明隆、陳國泰（2023）。《教育法規重點精要》。五南圖書。</li>
                <li>Robert E. Slavin（2021）。《教育心理學：理論與實際》（4 版，張文哲譯）。學富文化。</li>
                <li>吳俊憲、吳錦惠（2023）。《圖解教育心理學》（2 版）。五南圖書。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>第 1 卷國語文 / 第 2 卷數學 / 第 3 卷特教</h4>
              <ul>
                <li><strong>國語文</strong>：學科能力測驗範圍（字音字形字義、閱讀理解、國學常識）。</li>
                <li><strong>數學</strong>：國民中學教育會考範圍。</li>
                <li><strong>特殊教育導論</strong>：孟瑛如等著（2024）。《特殊教育概現況與趨勢》。心理出版社。</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="study-section">
          <div class="study-section-head">
            <h3>3. 近五年（111–115 學年度）370 題考點熱度分布</h3>
          </div>
          <div class="topic-bars">${distHtml}</div>
        </div>
      `;
    } else if (mod === "edu") {
      el.innerHTML = `
        <div class="study-section table-scroll">
          <div class="study-section-head">
            <h3>教育法規高頻速查表（佔教育題近 50%）</h3>
            <button type="button" class="btn btn-primary btn-sm" data-practice-subj="教育理念與實務" data-practice-topic="教育法規與政策">練習教育法規 (49 題)</button>
          </div>
          <table class="study-table">
            <thead><tr><th>法規名稱</th><th>關鍵條文與高頻數字</th><th>對應考題</th></tr></thead>
            <tbody>
              <tr><td><strong>教育基本法</strong></td><td>弱勢「積極性差別待遇」；學生學習權、受教育權、身體自主權、人格發展權（不含專業成長權）；禁止任何體罰及霸凌；尊重教師專業自主。</td><td>113-1-03, 114-1-18, 115-1-01, 115-1-15</td></tr>
              <tr><td><strong>十二年國教總綱</strong></td><td>核心素養三大面向：<strong>自主行動、溝通互動、社會參與</strong>；部定課程（國小 8 領域）由中央規劃；校訂彈性課程（不含本土語）。</td><td>112-1-20, 113-1-02, 114-1-20, 115-1-11, 115-1-17</td></tr>
              <tr><td><strong>性別平等教育法</strong></td><td>國中小每學期至少實施 <strong>4 小時</strong>性平課程／活動；區分性侵害、性騷擾與<strong>性霸凌</strong>（針對性別特徵／特質／性傾向／認同）。</td><td>113-1-11, 115-1-18</td></tr>
              <tr><td><strong>學生輔導法</strong></td><td>三級輔導：一級<strong>發展性輔導</strong>（導師與全體教師）、二級介入性輔導、三級處遇性輔導。</td><td>115-1-10</td></tr>
              <tr><td><strong>解聘不續聘停聘辦法</strong></td><td>涉體罰或霸凌召開<strong>校事會議</strong>，含校長、外聘專家、教師會代表（或未兼行政教師代表）、家長會代表（無需學生代表）。</td><td>112-1-19, 115-1-09</td></tr>
              <tr><td><strong>常態編班與成績評量</strong></td><td>國小每班以 <strong>29 人</strong>為原則；定期紙筆測驗每學期<strong>至多 2 次</strong>；校園霸凌通報至遲不逾 <strong>24 小時</strong>；偏遠公費生服務至少 <strong>6 年</strong>。</td><td>113-1-13, 113-1-16, 113-1-18, 113-1-20</td></tr>
            </tbody>
          </table>
        </div>

        <div class="study-section">
          <div class="study-section-head">
            <h3>教育心理學、社會學與課程核心重點</h3>
            <button type="button" class="btn btn-secondary btn-sm" data-practice-subj="教育理念與實務" data-practice-topic="教育心理學與發展">練習教育心理學 (24 題)</button>
          </div>
          <div class="study-notes-grid">
            <div class="note-box">
              <h4>發展與道德理論</h4>
              <ul>
                <li><strong>Piaget</strong>：同化 vs. 調適；感覺動作期關鍵成就「物體恆存性」。</li>
                <li><strong>Vygotsky</strong>：近側發展區（ZPD）、鷹架作用、私語（思考工具）。</li>
                <li><strong>Erikson</strong>：國小（6–12 歲）為「勤奮進取 vs. 自貶自卑」。</li>
                <li><strong>Kohlberg</strong>：班會共同訂定規範屬後習俗期「社會契約取向」。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>行為改變與教學理論</h4>
              <ul>
                <li><strong>操作制約</strong>：負增強＝移除討厭刺激（少輪值值日生）使行為增加；剝奪式懲罰＝移除喜歡刺激（不准下課）。</li>
                <li><strong>Premack 原則</strong>：寫完作業才能玩／借書。</li>
                <li><strong>Bloom 目標分類</strong>：認知、情意、技能三大領域。</li>
                <li><strong>班級效應</strong>：漣漪效應（Kounin）、破窗效應、比馬龍效應、月暈效應。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>教育社會學三大典範</h4>
              <ul>
                <li><strong>結構功能論</strong>：和諧、共識、人才篩選與社會化。</li>
                <li><strong>衝突論</strong>：階級再製；<strong>Bourdieu 文化資本</strong>（談吐氣質、閱讀品味）。</li>
                <li><strong>解釋／符號互動論</strong>：擱置標籤、從師生日常互動理解學生。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>課程四型態與跨領域</h4>
              <ul>
                <li><strong>非正式課程</strong>：行事曆常態之運動會、國語文競賽（115-1-20）。</li>
                <li><strong>潛在課程</strong>：非預期學到的價值態度；<strong>懸缺課程</strong>：應教未教。</li>
                <li><strong>STEAM</strong>：Science, Technology, Engineering, Arts, Mathematics。</li>
              </ul>
            </div>
          </div>
        </div>
      `;
    } else if (mod === "chi") {
      el.innerHTML = `
        <div class="study-section">
          <div class="study-section-head">
            <h3>國語文高頻考點總整理（字音字義、修辭、國學與應用文）</h3>
            <button type="button" class="btn btn-primary btn-sm" data-practice-subj="國語文" data-practice-topic="ALL">練習國語文全題庫 (75 題)</button>
          </div>
          <div class="study-notes-grid">
            <div class="note-box">
              <h4>聲韻與字詞文法</h4>
              <ul>
                <li><strong>國音特點</strong>：入聲消失、鼻音韻尾合併（-m 併 -n）、全濁聲母清化；舌尖前音與舌尖後音仍區分（114-1-35）。</li>
                <li><strong>清濁音區辨</strong>：「ㄕ」為清擦音，「ㄖ」為濁擦音（聲帶是否振動）。</li>
                <li><strong>偏義複詞</strong>：「存亡」、「恩仇」、「動靜」；「間隔」為同義複詞（114-1-22）。</li>
                <li><strong>雙重否定</strong>：「無不」、「莫非」、「未嘗不」表強烈肯定（115-1-29）。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>修辭格與題辭對聯</h4>
              <ul>
                <li><strong>頂真＋層遞</strong>：「天時不如地利，地利不如人和」（115-1-33）。</li>
                <li><strong>回文</strong>：「弟子不必不如師，師不必賢於弟子」。</li>
                <li><strong>壽誕題辭</strong>：男壽「椿庭日永」；女壽「慶衍萱疇」、「懿德長昭」（114-1-34）。</li>
                <li><strong>干支歲次</strong>：12 年後同地支，天干進 2 位（丙午 → 戊午，115-1-28）。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>必讀經典與作者典故</h4>
              <ul>
                <li><strong>《禮記‧學記》</strong>：「嚴師」＝尊敬老師；「庸之」＝歸功於老師（114-1-24, 26）。</li>
                <li><strong>《詩經‧蒹葭》</strong>：「在水中央」衍生余光中〈迴旋曲〉（114-1-27）。</li>
                <li><strong>《世說新語》</strong>：「詠絮之才」指謝道韞（讚女子才華，114-1-28）。</li>
                <li><strong>名篇與草堂</strong>：蘇軾〈赤壁賦〉摹寫洞簫聲；杜甫「草堂」（115-1-31, 35）。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>閩南語俗諺與語用</h4>
              <ul>
                <li>「膨風水蛙刣無肉」：虛有其表。</li>
                <li>「六月芥菜（假有心）」：虛情假意（114-1-33）。</li>
                <li>數量詞實虛指：「一片風帆」實指船帆；「一片春愁」為虛指（115-1-25）。</li>
              </ul>
            </div>
          </div>
        </div>
      `;
    } else if (mod === "math") {
      el.innerHTML = `
        <div class="study-section">
          <div class="study-section-head">
            <h3>數學重點攻略（國小學程第 2 卷 · 國中會考範圍）</h3>
            <button type="button" class="btn btn-primary btn-sm" data-practice-subj="數學" data-practice-topic="ALL">練習數學全題庫 (75 題)</button>
          </div>
          <div class="study-notes-grid">
            <div class="note-box">
              <h4>幾何與圖形（約佔 1/3）</h4>
              <ul>
                <li><strong>相似三角形</strong>：竹竿測高問題先扣人眼高度，再依比例解電線杆高（115-2-07）。</li>
                <li><strong>K 型全等與勾股</strong>：等腰直角三角形外切垂直線，利用兩股全等求斜邊（115-2-06）。</li>
                <li><strong>平行線＋角平分線</strong>：必出等腰三角形（115-2-14）。</li>
                <li><strong>角柱／角錐</strong>：n 角柱（2n 頂點、3n 邊、n+2 面）；n 角錐（n+1 頂點、2n 邊、n+1 面）。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>數與量、代數函數與統計</h4>
              <ul>
                <li><strong>因倍數限制</strong>：若 a×b 已知，gcd(a,b) 的平方必整除 a×b（115-2-13）。</li>
                <li><strong>二次函數對稱軸</strong>：y = b(x − x₁)(x − x₂) 對稱軸為 x = (x₁ + x₂)/2（115-2-12）。</li>
                <li><strong>盒狀圖判讀</strong>：Q₁ (25%)、Q₂ 中位數 (50%)、Q₃ (75%) 分割全班人數區間（115-2-05）。</li>
                <li><strong>圓與弧度</strong>：垂徑定理平分弦（115-2-09）、弧長 ℓ = rθ（113-2-09）。</li>
              </ul>
            </div>
          </div>
        </div>
      `;
    } else if (mod === "sped") {
      el.innerHTML = `
        <div class="study-section">
          <div class="study-section-head">
            <h3>特殊教育導論重點整理（第 3 卷 · 112 年修訂《特殊教育法》）</h3>
            <button type="button" class="btn btn-primary btn-sm" data-practice-subj="特殊教育導論" data-practice-topic="ALL">練習特教全題庫 (120 題)</button>
          </div>
          <div class="study-notes-grid">
            <div class="note-box">
              <h4>特教法規與安置核心</h4>
              <ul>
                <li><strong>身心障礙 13 類</strong>（115-3-01）；人數最多為<strong>學習障礙</strong>（115-3-03）；<strong>資賦優異 6 類</strong>（115-3-17）。</li>
                <li><strong>計畫區分</strong>：身障生訂 <strong>IEP</strong>、資優生訂 <strong>IGP</strong>（個別輔導計畫，115-3-27）、早療訂 <strong>IFSP</strong>。</li>
                <li><strong>支持網絡時限</strong>：各單位應於學校申請後 <strong>2 星期內</strong>提供服務（115-3-21）。</li>
                <li><strong>LRE 與逆向回歸</strong>：特殊學校／在家教育限制最大；逆向回歸指普通生至特教班融合互動（115-3-11）。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>課程調整、評量與行為介入</h4>
              <ul>
                <li><strong>課程調整五大向度</strong>：學習內容、學習歷程、學習環境、學習評量、學習節數／學分數（115-3-37）。</li>
                <li><strong>轉介前介入 (RTI)</strong>：先調整普通班教學排除非障礙因素（115-3-05）。</li>
                <li><strong>動態評量</strong>：透過標準化提示觀察學習潛能與歷程（115-3-39）。</li>
                <li><strong>行為功能評量 (FBA)</strong>：前事 A → 行為 B → 後果/功能 C（獲得或逃避，114-3-39, 115-3-18）。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>自閉症、學障與智障實務</h4>
              <ul>
                <li><strong>自閉症 (ASD)</strong>：心智理論缺損（115-3-35）、行程異動須事先預告與視覺提示卡（114-3-29, 30）。</li>
                <li><strong>學習障礙 (LD)</strong>：神經心理功能異常致聽說讀寫算困難（114-3-34）。</li>
                <li><strong>智能障礙 (ID)</strong>：智力＋適應行為雙標準，強調工作分析法與自我決策（115-3-29, 30, 31）。</li>
              </ul>
            </div>
            <div class="note-box">
              <h4>感官障礙、專業團隊與輔具</h4>
              <ul>
                <li><strong>視障／聽障</strong>：大腦皮質視障 CVI（115-3-32）；聽損達 <strong>90 分貝以上</strong>為「聾」（115-3-24），宜佐以視覺媒體與講義（115-3-40）。</li>
                <li><strong>專業團隊分工</strong>：進食與精細動作找<strong>職能治療師 (OT)</strong>（115-3-26）；抱持擺位找物理治療師 (PT)；溝通圖卡找語言治療師 (SLP)。</li>
                <li><strong>低科技輔具</strong>：翻頁泡棉膠、防滑墊（115-3-16）。</li>
              </ul>
            </div>
          </div>
        </div>
      `;
    } else if (mod === "errata") {
      el.innerHTML = `
        <div class="study-section table-scroll">
          <div class="study-section-head">
            <h3>國立臺南大學官方試題疑義與更正紀錄總表（111–115 學年度）</h3>
          </div>
          <table class="study-table">
            <thead><tr><th>學年度</th><th>卷別與題號</th><th>官方釋疑公告結果</th><th>本系統計分方式</th></tr></thead>
            <tbody>
              <tr><td>111 學年度</td><td>第 1 卷第 7 題</td><td>答案更改為「C」</td><td>正解為 C</td></tr>
              <tr><td>111 學年度</td><td>第 2 卷第 5 題</td><td>題目算式有誤，本題「送分」</td><td>送分（選任一選項均計分）</td></tr>
              <tr><td>112 學年度</td><td>第 1 卷第 10 題</td><td>答案更改為「B、C」皆可</td><td>選 B 或 C 皆計為答對</td></tr>
              <tr><td>112 學年度</td><td>第 1 卷第 20 題</td><td>題幹缺乏彈性，本題「送分」</td><td>送分（選任一選項均計分）</td></tr>
              <tr><td>113 學年度</td><td>第 1 卷第 34 題</td><td>答案更改為「B」、「C」皆可</td><td>選 B 或 C 皆計為答對</td></tr>
              <tr><td>113 學年度</td><td>第 2 卷第 1 題</td><td>本題「送分」</td><td>送分</td></tr>
              <tr><td>113 學年度</td><td>第 3 卷第 18 題</td><td>答案更改為「B」</td><td>正解為 B</td></tr>
              <tr><td>113 學年度</td><td>第 3 卷第 27 題</td><td>無適合選項，本題「送分」</td><td>送分</td></tr>
              <tr><td>114 學年度</td><td>第 2 卷第 8 題</td><td>答案更改為「A」</td><td>正解為 A</td></tr>
              <tr><td>114 學年度</td><td>第 2 卷第 11 題</td><td>超出國中會考範圍，本題「送分」</td><td>送分</td></tr>
              <tr><td>114 學年度</td><td>第 3 卷第 25 題</td><td>題幹有誤，答案「B」、「C」、「D」皆可</td><td>選 B、C 或 D 皆計為答對</td></tr>
            </tbody>
          </table>
        </div>
      `;
    }

    $$("#study-content [data-practice-subj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        practiceTopic(btn.dataset.practiceSubj, btn.dataset.practiceTopic || "ALL");
      });
    });
  }

  // Init Event Listeners
  function init() {
    updateReviewCounts();
    updateQuickStats();
    syncMockVolumeOptions();
    syncTopicDropdown("#custom-subject", "#custom-topic");
    syncTopicDropdown("#bank-subject", "#bank-topic");

    $$(".nav-tab").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));

    $("#mock-year").addEventListener("change", syncMockVolumeOptions);
    $("#custom-subject").addEventListener("change", () => syncTopicDropdown("#custom-subject", "#custom-topic"));
    $("#bank-subject").addEventListener("change", () => {
      syncTopicDropdown("#bank-subject", "#bank-topic");
      renderBank();
    });

    $("#btn-start-mock").addEventListener("click", () => {
      const year = Number($("#mock-year").value);
      const vol = Number($("#mock-volume").value);
      const instant = $("#mock-instant").checked;
      const qs = QUESTIONS.filter((q) => q.year === year && q.volume === vol).sort((a, b) => a.num - b.num);
      const volNames = { 1: "第 1 卷（教育＋國語文）", 2: "第 2 卷（數學）", 3: "第 3 卷（特殊教育導論）" };
      startQuiz({ title: `${year} 學年度 ${volNames[vol]}`, mode: "mock", volume: vol, questions: qs, instant });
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

    // Explorer controls
    $("#bank-search").addEventListener("input", renderBank);
    $("#bank-year").addEventListener("change", renderBank);
    $("#bank-topic").addEventListener("change", renderBank);
    $("#bank-show-answers").addEventListener("change", renderBank);

    // Study subtabs
    $$("#study-subtabs .pill-btn").forEach((b) => {
      b.addEventListener("click", () => renderStudyModule(b.dataset.module));
    });

    // Review controls
    $$(".review-tabs .pill-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeReviewView = b.dataset.rview;
        renderReview();
      });
    });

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
        renderReview();
      }
    });

    // Keyboard shortcuts during quiz
    document.addEventListener("keydown", (e) => {
      if (!quizState || quizState.submitted || $("#quiz-runner").classList.contains("hidden")) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;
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

  init();
})();
