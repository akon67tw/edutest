(() => {
  const QUESTIONS = window.NUTN_QUESTIONS || [];
  const OPT_KEYS = ["A", "B", "C", "D"];

  const STORAGE_KEYS = {
    wrong: "nutn_edutest_wrong_v1",
    bookmarks: "nutn_edutest_bookmarks_v1",
    history: "nutn_edutest_history_v1",
    doneSteps: "nutn_edutest_elem_done_v1",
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
  let openSteps = new Set(["step1"]);

  let quizState = null;
  let activeBankView = "all";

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
      <div class="stat-chip"><strong>5 年</strong><span>111–115 學年度</span></div>
      <div class="stat-chip"><strong>${historyList.length}</strong><span>已完成測驗</span></div>
      <div class="stat-chip"><strong>${avgPct === "—" ? "—" : avgPct + "%"}</strong><span>平均正確率</span></div>
    `;
  }

  // =========================================================
  // ELEMENTARY PROGRAM 5-STEP LEARNING ROADMAP
  // =========================================================
  const LEARNING_STEPS = [
    {
      id: "step1",
      num: "1",
      title: "教育法規入門（第 1 卷 CP 值最高！）",
      subtitle: "教育理念 20 題（40 分）裡有近一半考法規，先讀熟這 4 張小卡最快拿分",
      quizLabel: "做 5 題驗收：教育法規",
      quizFilter: { subject: "教育理念與實務", topic: "教育法規與政策" },
      mnemonic: "必背口訣：「<strong>自溝社</strong>」＝十二年國教核心素養三大面向（<strong>自</strong>主行動、<strong>溝</strong>通互動、<strong>社</strong>會參與）；「<strong>學受身人</strong>」＝《教育基本法》保障學生 4 大權利（學習權、受教育權、身體自主權、人格發展權）。",
      cards: [
        {
          title: "1. 《教育基本法》考什麼？",
          items: [
            "<strong>積極性差別待遇</strong>：政府給偏鄉或經濟文化弱勢學生更多資源補助，這叫做「垂直公平」（115-1-01）。",
            "<strong>學生 4 大權利</strong>：學習權、受教育權、身體自主權、人格發展權。（陷阱選項常混入「專業成長權」，那是老師的，不是學生的！115-1-15）",
            "<strong>禁止體罰與霸凌</strong>：明文規定國家應使學生不受任何體罰及霸凌行為侵害（114-1-18、115-1-06）。",
            "<strong>老師的權利</strong>：明定對教師「專業自主」應予以尊重（115-1-12）。",
          ],
        },
        {
          title: "2. 《十二年國教課綱總綱》考什麼？",
          items: [
            "<strong>核心素養三大面向</strong>：自主行動、溝通互動、社會參與（沒有「倫理道德」！114-1-20、115-1-17）。",
            "<strong>部定課程 vs. 校訂課程</strong>：<strong>部定課程</strong>由中央統一規劃（國小共 8 大領域）；<strong>校訂課程（彈性學習課程）</strong>由學校規劃（社團、跨領域主題等，不含本土語文，112-1-20、115-1-11）。",
          ],
        },
        {
          title: "3. 國小法規必考數字（記這 5 個）",
          items: [
            "<strong>4 小時</strong>：國中小每學期至少實施「性別平等教育」課程或活動 4 小時（113-1-11）。",
            "<strong>29 人</strong>：國小每班學生人數以 29 人為原則（113-1-20）。",
            "<strong>2 次</strong>：國小每學期定期紙筆測驗（期中、期末）至多 2 次（113-1-13）。",
            "<strong>24 小時</strong>：發現疑似校園霸凌，向主管機關通報最遲不得超過 24 小時（113-1-16）。",
            "<strong>6 年</strong>：偏遠地區公費生分發後，至少實際服務滿 6 年始得申請介聘（113-1-18）。",
          ],
        },
        {
          title: "4. 國小導師責任與教師身分",
          items: [
            "<strong>三級輔導（學生輔導法）</strong>：國小導師依法至少應執行一級「<strong>發展性輔導</strong>」（115-1-10）。",
            "<strong>代課 vs. 代理教師</strong>：以「<strong>部分時間</strong>」擔任遺留課務＝<strong>代課教師</strong>；以「<strong>全部時間</strong>」擔任＝<strong>代理教師</strong>（115-1-19）。",
            "<strong>校事會議</strong>：老師涉嫌體罰或霸凌，校長應召開「校園事件處理會議」，成員含校長、外聘專家、教師會代表、家長會代表，<strong>不需學生代表</strong>（112-1-19、115-1-09）。",
          ],
        },
      ],
    },
    {
      id: "step2",
      num: "2",
      title: "教育心理學、班級經營與社會學",
      subtitle: "理解概念與生活化案例就能得分，掌握 4 位心理學家與班級常見效應",
      quizLabel: "做 5 題驗收：教心與教育社會學",
      quizFilter: { subject: "教育理念與實務", topic: "教育心理學與發展" },
      mnemonic: "分辨獎懲超簡單：讓學生「<strong>少做一件討厭的事</strong>」（例如表現好少輪值一次值日生），使好行為變多，這叫<strong>負增強</strong>！剝奪喜歡的東西（如不准下課）才叫懲罰。",
      cards: [
        {
          title: "1. 四位必考心理學大師",
          items: [
            "<strong>皮亞傑 (Piaget)</strong>：用舊基模解釋新事物叫「<strong>同化</strong>」（如手裡只有鐵鎚，眼裡一切都是釘子，112-1-13）；嬰兒知道東西遮住還在叫「<strong>物體恆存性</strong>」（感覺動作期，111-1-11）。",
            "<strong>維高斯基 (Vygotsky)</strong>：自己能做與大人協助間的差距叫「<strong>近側發展區 ZPD</strong>」，協助叫「<strong>鷹架作用</strong>」；兒童自言自語的「私語」是思考工具（111-1-13）。",
            "<strong>艾力克遜 (Erikson)</strong>：國小階段（6–12 歲）發展任務為「<strong>勤奮進取 vs. 自貶自卑</strong>」（111-1-10、113-1-04）。",
            "<strong>郭爾堡 (Kohlberg)</strong>：班會大家一起討論訂定班規並遵守，屬於後習俗道德期「<strong>社會契約取向</strong>」（111-1-20）。",
          ],
        },
        {
          title: "2. 班級經營與記憶效應",
          items: [
            "<strong>普利馬克原則 (Premack)</strong>：先完成低頻任務（寫完作業訂正），才可做高頻喜歡的事（借閱班級圖書／去操場玩，113-1-06、115-1-05）。",
            "<strong>漣漪效應 (Ripple Effect)</strong>：老師忽略某位學生偏差行為不管，導致其他學生偏差行為也跟著增加（115-1-14）。",
            "<strong>閃光燈效應</strong>：強烈情緒震撼事件（宣導火災時廚房剛好冒煙警鈴大作）使記憶特別鮮明（115-1-03）。",
            "<strong>布魯姆 (Bloom) 教學目標</strong>：分成「<strong>認知、情意、技能</strong>」三大領域（114-1-19）。",
          ],
        },
        {
          title: "3. 教育社會學三大觀點",
          items: [
            "<strong>文化資本 (Bourdieu)</strong>：家庭給予的談吐氣質、生活習慣與學習優勢（115-1-02）。",
            "<strong>結構功能論</strong>：重視社會和諧共識與人才篩選機制（112-1-05）。",
            "<strong>符號互動論</strong>：先擱置學生的家庭社經背景，純粹從師生日常互動去理解學生（112-1-08）。",
          ],
        },
        {
          title: "4. 課程 4 型態與 STEAM",
          items: [
            "<strong>非正式課程</strong>：國小行事曆常態安排的<strong>運動會、國語文競賽</strong>（115-1-20）。",
            "<strong>潛在課程</strong>：非預期學到的態度與價值觀（112-1-16）；<strong>懸缺課程</strong>：學校應教卻未教的內容（112-1-15）。",
            "<strong>STEAM</strong>：科學(S)、科技(T)、工程(E)、藝術(A)、數學(M)，<strong>不含語文</strong>（115-1-04）。",
          ],
        },
      ],
    },
    {
      id: "step3",
      num: "3",
      title: "國語文高頻考點（第 1 卷 21–35 題 · 佔 30 分）",
      subtitle: "把握國音特點、修辭辨析、壽誕題辭、歲次干支與經典名篇",
      quizLabel: "做 5 題驗收：國語文",
      quizFilter: { subject: "國語文", topic: "ALL" },
      mnemonic: "南大國語文常考「<strong>應用文題辭</strong>」、「<strong>修辭辨析</strong>」、「<strong>國音常識</strong>」與「<strong>經典名篇</strong>」，每類都有固定考法！",
      cards: [
        {
          title: "1. 國音與聲韻必考題",
          items: [
            "<strong>國音特點</strong>：入聲消失、鼻音韻尾合併（-m 併入 -n）、部分濁聲母清化；「舌尖前音 ㄗㄘㄙ」與「舌尖後音 ㄓㄔㄕㄖ」並未混合（114-1-35）。",
            "<strong>「ㄕ」與「ㄖ」差別</strong>：主要差別在於「<strong>清濁音</strong>」（念 ㄖ 時聲帶振動，114-1-25）。",
          ],
        },
        {
          title: "2. 詞彙與修辭快速分辨",
          items: [
            "<strong>偏義複詞</strong>：由相反詞組合但只取其一義，如「存亡」、「恩仇」；「間隔」為同義複詞，非偏義（114-1-22）。",
            "<strong>雙重否定＝肯定</strong>：「無遠弗屆／攻無不克」皆表肯定（115-1-29）。",
            "<strong>頂真＋層遞</strong>：「天時不如地利，地利不如人和」（115-1-33）；<strong>回文</strong>：「弟子不必不如師，師不必賢於弟子」（114-1-29）。",
            "<strong>數量詞實虛指</strong>：「一片風帆」實指船帆；「一片春愁」為虛指（115-1-25）。",
          ],
        },
        {
          title: "3. 壽誕題辭、對聯與歲次",
          items: [
            "<strong>男生祝壽</strong>：「<strong>椿庭日永</strong>」（椿＝父）；<strong>女生祝壽</strong>：「慶衍萱疇」、「懿德長昭」（114-1-34）。",
            "<strong>文章賀辭 vs. 賢才</strong>：「含英咀華、揚葩振藻、繡虎雕龍」誇文章，「<strong>鳳振高岡</strong>」喻賢才出仕（115-1-34）。",
            "<strong>行業對聯</strong>：「大塊能相假，名山不獨藏」＝<strong>出版業／書店</strong>（115-1-32）。",
            "<strong>干支歲次</strong>：12 年後同生肖，天干進 <strong>2 位</strong>！例：丙午的下個馬年為「<strong>戊午</strong>」（115-1-28）。",
          ],
        },
        {
          title: "4. 經典作品與俗諺",
          items: [
            "<strong>《禮記‧學記》</strong>：「嚴師為難」的嚴＝<strong>尊敬</strong>；「又從而庸之」的庸＝<strong>歸功</strong>（114-1-24、26）。",
            "<strong>作家典故</strong>：唐代草堂＝<strong>杜甫</strong>（115-1-31）；「詠絮之才」指謝道韞（114-1-28）；〈赤壁賦〉寫客吹洞簫＝描寫<strong>洞簫的聲音</strong>（115-1-35）。",
            "<strong>閩南語俗諺</strong>：「膨風水蛙刣無肉」＝虛有其表；「<strong>六月芥菜</strong>（假有心）」＝<strong>虛情假意</strong>（114-1-33）。",
          ],
        },
      ],
    },
    {
      id: "step4",
      num: "4",
      title: "國小教程必考數學（第 2 卷 15 題 · 佔 30 分）",
      subtitle: "範圍為國中教育會考數學，幾何與因倍數出現比例最高，測驗中會附上原卷清晰圖形",
      quizLabel: "做 5 題驗收：國小教程數學",
      quizFilter: { subject: "數學", topic: "ALL" },
      mnemonic: "數學第 2 卷每題都附上「<strong>官方原卷高畫質圖形</strong>」，不用擔心符號或幾何圖看不清楚！",
      cards: [
        {
          title: "1. 質因數與最大公因數",
          items: [
            "<strong>平方整除原則</strong>：若 a × b = 2⁵ × 3² × 5，因為最大公因數 d 同時整除 a 和 b，所以 <strong>d² 必整除 a × b</strong>，因此 d 最多只能有 2² × 3¹，不可能為 8（2³）（115-2-13）。",
            "<strong>買二送一與折扣</strong>：先算實際付錢件數（如買 2 送 1 帶 4 件付 3 件），加其他商品後再算滿千打 9 折（115-2-11）。",
          ],
        },
        {
          title: "2. 幾何與圖形（最高頻！）",
          items: [
            "<strong>竹竿測高（相似三角形）</strong>：先把竿高與杆高扣掉「眼睛離地高度」（例 1.6m），再用水平距離比＝垂直高度比求解（115-2-07）。",
            "<strong>角平分線＋平行線＝等腰三角形</strong>：內錯角相等會得出等腰三角形（兩腰等長），再搭配相似三角形比例求解（115-2-14）。",
            "<strong>角柱與角錐</strong>：n 角柱有 3n 邊、n+2 面；n 角錐有 2n 邊、n+1 面（114-2-08）。",
          ],
        },
        {
          title: "3. 一次與二次函數",
          items: [
            "<strong>一次函數 y = ax + b</strong>：a ＞ 0 往右上斜、b 為與 y 軸交點高度（112-2-05）。",
            "<strong>二次函數對稱軸</strong>：若 y = b(x − x₁)(x − x₂)，對稱軸就在兩根正中間 <strong>x = (x₁ + x₂) / 2</strong>！圖形平移只要算兩對稱軸差距（115-2-12）。",
          ],
        },
        {
          title: "4. 盒狀圖與機率",
          items: [
            "<strong>盒狀圖四分位數</strong>：Q₁(25%)、Q₂ 中位數(50%)、Q₃(75%) 將全班人數四等分，例如 36 人中第 18–19 名為中位數、第 27 名在 Q₃ 附近（115-2-05）。",
            "<strong>合箱抽球機率</strong>：先算各箱紅球數再相加除以總球數（115-2-04）。",
          ],
        },
      ],
    },
    {
      id: "step5",
      num: "5",
      title: "國小教程全真模擬考（第 1 卷＋第 2 卷合考 50 題 · 100 分）",
      subtitle: "讀完前面 4 步並通過 5 題小驗收後，就能來挑戰完整一套國小教程考古題了！",
      quizLabel: "立即挑戰 115 學年度國小教程全套（50 題 · 100 分）",
      quizFilter: null,
      mnemonic: "建議模擬順序：先做 <strong>115 學年度（最新）</strong> 測試目前實力，錯題會自動收進「3. 題庫與錯題」，再依序刷 114、113 學年度！",
      cards: [
        {
          title: "國小教程考卷配分結構",
          items: [
            "<strong>第 1 卷（70 分）</strong>：第 1–20 題教育理念與實務（40 分）＋第 21–35 題國語文（30 分）。",
            "<strong>第 2 卷（30 分）</strong>：第 1–15 題數學（國中教育會考範圍）。",
            "本系統已自動套用南大師培中心歷年公告之「試題疑義更正」與「送分題」。",
          ],
        },
        {
          title: "官方參考書目（想深入補充再買）",
          items: [
            "吳清山（2023）。《教育概論》。五南圖書。",
            "吳明隆、陳國泰（2023）。《教育法規重點精要》。五南圖書。",
            "Robert E. Slavin（2021）。《教育心理學：理論與實際》（4 版，張文哲譯）。學富文化。",
            "吳俊憲、吳錦惠（2023）。《圖解教育心理學》（2 版）。五南圖書。",
          ],
        },
      ],
    },
  ];

  function renderLearningRoadmap() {
    const completedCount = LEARNING_STEPS.filter((s) => doneSteps.has(s.id)).length;
    $("#learn-progress-label").textContent = `${completedCount} / ${LEARNING_STEPS.length} 步`;
    $("#learn-progress-bar").style.width = `${Math.round((completedCount / LEARNING_STEPS.length) * 100)}%`;

    $("#learning-steps-container").innerHTML = LEARNING_STEPS.map((st) => {
      const isDone = doneSteps.has(st.id);
      const isOpen = openSteps.has(st.id);
      const badgeHtml = isDone
        ? `<span class="tag tag-teal">已完成</span>`
        : `<span class="tag tag-amber">必讀步驟</span>`;

      const cardsHtml = st.cards
        .map(
          (c) => `
          <div class="lesson-card">
            <h4>${c.title}</h4>
            <ul>${c.items.map((it) => `<li>${it}</li>`).join("")}</ul>
          </div>
        `
        )
        .join("");

      return `
        <article class="step-card ${isOpen ? "is-open" : ""} ${isDone ? "is-done" : ""}" data-step-id="${st.id}">
          <div class="step-header" data-toggle-step="${st.id}">
            <div class="step-title-group">
              <div class="step-num">${isDone ? "✓" : st.num}</div>
              <div>
                <h3>步驟 ${st.num}：${esc(st.title)}</h3>
                <p class="step-subtitle">${esc(st.subtitle)}</p>
              </div>
            </div>
            <div class="step-header-right">
              ${badgeHtml}
              <span class="btn btn-ghost btn-sm">${isOpen ? "收合 ▲" : "展開學習 ▼"}</span>
            </div>
          </div>

          <div class="step-body">
            <div class="mnemonic-box">${st.mnemonic}</div>
            <div class="lesson-grid">${cardsHtml}</div>
            <div class="step-footer">
              <button type="button" class="done-toggle ${isDone ? "checked" : ""}" data-mark-done="${st.id}">
                ${isDone ? "✓ 已讀懂這一步（點擊可取消）" : "☐ 我已讀懂這一步，打勾紀錄進度"}
              </button>
              <button type="button" class="btn btn-primary" data-step-quiz="${st.id}">
                ${esc(st.quizLabel)} →
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    $$("[data-toggle-step]").forEach((hdr) => {
      hdr.addEventListener("click", () => {
        const id = hdr.dataset.toggleStep;
        if (openSteps.has(id)) openSteps.delete(id);
        else openSteps.add(id);
        renderLearningRoadmap();
      });
    });

    $$("[data-mark-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.markDone;
        if (doneSteps.has(id)) doneSteps.delete(id);
        else {
          doneSteps.add(id);
          const idx = LEARNING_STEPS.findIndex((x) => x.id === id);
          if (idx >= 0 && idx + 1 < LEARNING_STEPS.length) {
            openSteps.add(LEARNING_STEPS[idx + 1].id);
          }
        }
        saveJson(STORAGE_KEYS.doneSteps, Array.from(doneSteps));
        renderLearningRoadmap();
      });
    });

    $$("[data-step-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = LEARNING_STEPS.find((x) => x.id === btn.dataset.stepQuiz);
        if (!st) return;
        if (!st.quizFilter) {
          const qs = QUESTIONS.filter((q) => q.year === 115).sort((a, b) => a.volume - b.volume || a.num - b.num);
          startQuiz({ title: "115 學年度 國小教程全套（第 1 卷＋第 2 卷）", mode: "mock", questions: qs, instant: false });
          return;
        }
        const { subject, topic } = st.quizFilter;
        const pool = QUESTIONS.filter((q) => q.subject === subject && (topic === "ALL" || q.topic === topic));
        const recent = shuffle(pool.filter((q) => q.year >= 114));
        const older = shuffle(pool.filter((q) => q.year < 114));
        const picked = recent.concat(older).slice(0, 5);
        startQuiz({ title: `步驟 ${st.num} 驗收（5 題）`, mode: "custom", questions: picked, instant: true });
      });
    });
  }

  // =========================================================
  // NAVIGATION
  // =========================================================
  function switchTab(tabName) {
    $$(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
    if (tabName === "learn") renderLearningRoadmap();
    if (tabName === "bank") renderBankSection();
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
        feedbackHtml = `<div class="feedback-banner bad">答錯了（您選 ${esc(chosen)}）。官方正確答案為：<strong>${esc(q.ans)}</strong>，已自動收錄至「3. 題庫與錯題」。</div>`;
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
    // In Elementary exam, every question in Vol 1 & Vol 2 is worth 2 points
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
            <button type="button" class="btn btn-ghost btn-sm" id="btn-back-learn">回到學習路線</button>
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
  // TAB 3: QUESTION BANK, WRONG BOOK, BOOKMARKS, HISTORY, ERRATA
  // =========================================================
  function renderBankSection() {
    $$("[data-bview]").forEach((b) => b.classList.toggle("active", b.dataset.bview === activeBankView));
    $("#bank-filters-bar").classList.toggle("hidden", activeBankView !== "all");

    const listEl = $("#bank-list");

    if (activeBankView === "history") {
      if (!historyList.length) {
        listEl.innerHTML = `<div class="bank-item">尚無測驗紀錄，先去「1. 從零開始學」讀完一步並做 5 題小驗收吧！</div>`;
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
            <h3>國小教程官方試題疑義與更正紀錄表（111–115 學年度第 1、2 卷）</h3>
          </div>
          <table class="study-table">
            <thead><tr><th>學年度</th><th>卷別與題號</th><th>官方釋疑公告結果</th><th>系統計分方式</th></tr></thead>
            <tbody>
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
    syncTopicDropdown("#custom-subject", "#custom-topic");
    syncTopicDropdown("#bank-subject", "#bank-topic");

    const firstUndone = LEARNING_STEPS.find((s) => !doneSteps.has(s.id)) || LEARNING_STEPS[0];
    openSteps = new Set([firstUndone.id]);
    renderLearningRoadmap();

    $$(".nav-tab").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));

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
