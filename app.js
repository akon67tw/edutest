(() => {
  const QUESTIONS = window.NUTN_QUESTIONS || [];
  const OPT_KEYS = ["A", "B", "C", "D"];

  const STORAGE_KEYS = {
    wrong: "nutn_edutest_wrong_v1",
    bookmarks: "nutn_edutest_bookmarks_v1",
    history: "nutn_edutest_history_v1",
    prog: "nutn_edutest_program_v1",
    doneSteps: "nutn_edutest_done_steps_v1",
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
  let selectedProgram = loadJson(STORAGE_KEYS.prog, "elem");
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

  // =========================================================
  // STEP-BY-STEP BEGINNER LEARNING CURRICULUM
  // =========================================================
  const PROGRAMS = {
    elem: {
      name: "國小教育學程",
      summary: "你要考 <strong>第 1 卷</strong>（教育理念與實務 20 題＋國語文 15 題，共 70 分）和 <strong>第 2 卷</strong>（國中程度數學 15 題，共 30 分），兩卷合計 100 分。建議依序讀完 <strong>步驟 1 → 2 → 3 → 4A → 5</strong>。",
      required: ["step1", "step2", "step3", "step4a", "step5"],
    },
    sec: {
      name: "中等 / 幼教教育學程",
      summary: "你只需要考 <strong>第 1 卷</strong>（教育理念與實務 20 題＋國語文 15 題，滿分 70 分），<strong>不用考數學和特教導論</strong>！建議集中火力讀完 <strong>步驟 1 → 2 → 3 → 5</strong>。",
      required: ["step1", "step2", "step3", "step5"],
    },
    sped: {
      name: "特殊教育學程（國小階段）",
      summary: "你要考 <strong>第 3 卷：特殊教育導論</strong>（40 題選擇題，每題 2.5 分，滿分 100 分）。如果你完全零基礎，最推薦直接從 <strong>步驟 4B（特教導論）</strong> 開始，最後做 <strong>步驟 5</strong>！",
      required: ["step4b", "step5"],
    },
  };

  const LEARNING_STEPS = [
    {
      id: "step1",
      num: "1",
      title: "教育法規入門（第 1 卷 CP 值最高！）",
      subtitle: "第 1 卷教育題有近一半都考法規，背熟以下 4 張小卡就能先拿 20 分以上",
      quizLabel: "做 5 題驗收：教育法規",
      quizFilter: { subject: "教育理念與實務", topic: "教育法規與政策" },
      mnemonic: "核心口訣：「<strong>自溝社</strong>」＝十二年國教核心素養三大面向（<strong>自</strong>主行動、<strong>溝</strong>通互動、<strong>社</strong>會參與）；「<strong>學受身人</strong>」＝《教育基本法》保障學生 4 大權利（學習權、受教育權、身體自主權、人格發展權）。",
      cards: [
        {
          title: "1. 《教育基本法》考什麼？",
          items: [
            "<strong>積極性差別待遇</strong>：政府給偏鄉或經濟文化弱勢學生更多資源補助，這叫做「垂直公平」（115-1-01）。",
            "<strong>學生 4 大權利</strong>：學習權、受教育權、身體自主權、人格發展權。（陷阱題常混入「專業成長權」，那是老師的，不是學生的！115-1-15）",
            "<strong>禁止體罰與霸凌</strong>：明文規定國家要保護學生不受任何體罰及霸凌行為侵害（114-1-18、115-1-06）。",
            "<strong>老師的權利</strong>：尊重教師「專業自主」（115-1-12）。",
          ],
        },
        {
          title: "2. 《十二年國教課綱總綱》考什麼？",
          items: [
            "<strong>核心素養三大面向</strong>：自主行動、溝通互動、社會參與（沒有「倫理道德」！114-1-20、115-1-17）。",
            "<strong>部定課程 vs. 校訂課程</strong>：<strong>部定課程</strong>由教育部統一規劃（培養基本學力，國小共 8 大領域）；<strong>校訂課程（彈性學習課程）</strong>由學校自己設計（如社團、跨領域主題、特殊需求課程，但不包含本土語文，112-1-20、115-1-11）。",
          ],
        },
        {
          title: "3. 法規必考數字（記這 5 個就好）",
          items: [
            "<strong>4 小時</strong>：國中小每學期至少實施「性別平等教育」課程或活動 4 小時（113-1-11）。",
            "<strong>29 人</strong>：國小每班學生人數以 29 人為原則（113-1-20）。",
            "<strong>2 次</strong>：國小每學期定期紙筆評量（期中、期末）至多 2 次（113-1-13）。",
            "<strong>24 小時</strong>：發現疑似校園霸凌，向主管機關通報最遲不能超過 24 小時（113-1-16）。",
            "<strong>6 年</strong>：偏遠地區公費生分發後，至少實際服務滿 6 年才能申請介聘（113-1-18）。",
          ],
        },
        {
          title: "4. 老師輔導責任與身分區別",
          items: [
            "<strong>三級輔導（學生輔導法）</strong>：國小導師至少一定要做一級「<strong>發展性輔導</strong>」（照顧全班一般身心發展）；二級介入性、三級處遇性由專輔或心理師接手（115-1-10）。",
            "<strong>代課 vs. 代理教師</strong>：用「<strong>部分時間</strong>」代別人課務＝<strong>代課教師</strong>；用「<strong>全部時間</strong>」代課務＝<strong>代理教師</strong>（115-1-19）。",
            "<strong>校事會議</strong>：老師涉嫌體罰或霸凌，校長應召開「校園事件處理會議」，成員含校長、外聘專家、教師會代表、家長會代表，<strong>不需學生代表</strong>（112-1-19、115-1-09）。",
          ],
        },
      ],
    },
    {
      id: "step2",
      num: "2",
      title: "教育心理學、班級經營與社會學",
      subtitle: "這部分不用死背法條，只要搞懂 4 位心理學家和幾個生活化例子就能輕鬆拿分",
      quizLabel: "做 5 題驗收：教心與教育社會學",
      quizFilter: { subject: "教育理念與實務", topic: "教育心理學與發展" },
      mnemonic: "分辨獎懲超簡單：只要讓學生「<strong>少做一件討厭的事</strong>」（例如表現好少掃一次地、少當一次值日生），使好行為變多，這叫<strong>負增強</strong>！不要跟懲罰搞混囉（112-1-17）。",
      cards: [
        {
          title: "1. 四位必考心理學大師",
          items: [
            "<strong>皮亞傑 (Piaget)</strong>：小孩用舊想法硬套新事物叫「<strong>同化</strong>」（如手裡只有鐵鎚，眼裡一切都是釘子，112-1-13）；嬰兒知道東西被遮住還在，叫「<strong>物體恆存性</strong>」（感覺動作期，111-1-11）。",
            "<strong>維高斯基 (Vygotsky)</strong>：小孩「自己能做」跟「大人幫一點就能做」的差距叫「<strong>近側發展區 ZPD</strong>」，大人的幫忙叫「<strong>鷹架作用</strong>」；小孩自言自語的「私語」能幫助思考（111-1-13）。",
            "<strong>艾力克遜 (Erikson)</strong>：國小階段（6–12 歲）最重要的課題是「<strong>勤奮進取 vs. 自貶自卑</strong>」（考試常考挫敗導致自卑，111-1-10、113-1-04）。",
            "<strong>郭爾堡 (Kohlberg)</strong>：班會上大家一起討論訂定班規並遵守，屬於最高的「後習俗道德期－<strong>社會契約取向</strong>」（111-1-20）。",
          ],
        },
        {
          title: "2. 班級經營與增強技巧",
          items: [
            "<strong>普利馬克原則 (Premack)</strong>：先做不喜歡的事，才能做喜歡的事。例：「寫完作業訂正後，才可以看班級圖書／去操場玩」（113-1-06、115-1-05）。",
            "<strong>漣漪效應 (Ripple Effect)</strong>：老師放任某位同學搗蛋不處理，結果其他同學也跟著學壞（115-1-14）。",
            "<strong>閃光燈效應</strong>：宣導防災時剛好廚房冒煙警鈴大作，震撼情緒讓學生記憶超深刻（115-1-03）。",
            "<strong>布魯姆 (Bloom) 教學目標</strong>：分成「<strong>認知、情意、技能</strong>」三大領域（114-1-19）。",
          ],
        },
        {
          title: "3. 教育社會學與資本",
          items: [
            "<strong>文化資本 (Bourdieu)</strong>：爸媽從小培養的談吐氣質、閱讀習慣、藝術品味，讓孩子在學校佔有優勢（115-1-02）。",
            "<strong>結構功能論</strong>：把學校看成和諧合作的社會縮影，負責培養與篩選人才（112-1-05）。",
            "<strong>符號互動論</strong>：老師先放下學生的家庭背景成見，只從每天師生互動去理解學生（112-1-08）。",
          ],
        },
        {
          title: "4. 課程的 4 種樣子與 STEAM",
          items: [
            "<strong>正式課程</strong>：課表上的國語、數學等科目。",
            "<strong>非正式課程</strong>：學校行事曆常態辦的<strong>運動會、校慶、國語文競賽</strong>（115-1-20）。",
            "<strong>潛在課程</strong>：沒寫在課表上，但學生從環境或故事裡默默學到的觀念（112-1-16）。",
            "<strong>懸缺課程</strong>：學校「應該教卻沒教」的內容（112-1-15）。",
            "<strong>STEAM</strong>：科學(S)、科技(T)、工程(E)、藝術(A)、數學(M)，<strong>不包含語文或管理</strong>（115-1-04）。",
          ],
        },
      ],
    },
    {
      id: "step3",
      num: "3",
      title: "國語文高頻考點（第 1 卷 21–35 題）",
      subtitle: "共 15 題佔 30 分！重點不在背整本國學，而是掌握近五年常重複出現的題型",
      quizLabel: "做 5 題驗收：國語文",
      quizFilter: { subject: "國語文", topic: "ALL" },
      mnemonic: "南大國語文超愛考<strong>「應用文題辭」、「修辭辨析」、「國音常識」</strong>與<strong>「經典名篇」</strong>，這四塊掌握好就穩拿基本盤！",
      cards: [
        {
          title: "1. 國音與聲韻必考題",
          items: [
            "<strong>國音三大特點</strong>：<strong>入聲消失</strong>、<strong>鼻音韻尾合併</strong>（-m 併入 -n）、<strong>部分濁聲母清化</strong>；注意「舌尖前音 ㄗㄘㄙ」與「舌尖後音 ㄓㄔㄕㄖ」<strong>並沒有混合</strong>（114-1-35）。",
            "<strong>「ㄕ」和「ㄖ」的差別</strong>：都在舌尖後發音，唯一主要差別在「<strong>清濁音</strong>」（念 ㄖ 時聲帶會振動，114-1-25）。",
          ],
        },
        {
          title: "2. 詞彙與修辭快速分辨",
          items: [
            "<strong>偏義複詞</strong>：兩個相反意思的字湊在一起，只取其中一個字的意思，例如「存亡」（偏亡）、「恩仇」（偏仇）；但「間隔」兩字意思相同，不是偏義複詞（114-1-22）。",
            "<strong>雙重否定＝肯定</strong>：例如「無遠弗屆」、「攻無不克」都表示完全肯定的意思（115-1-29）。",
            "<strong>頂真＋層遞</strong>：「天時不如地利，地利不如人和」（上一句尾接下一句頭＝頂真；意義步步升高＝層遞，115-1-33）。",
            "<strong>回文</strong>：「弟子不必不如師，師不必賢於弟子」（詞語往復調換，114-1-29）。",
          ],
        },
        {
          title: "3. 壽誕題辭、歲次與對聯",
          items: [
            "<strong>男生祝壽</strong>：用「<strong>椿庭日永</strong>」（椿＝父親）；<strong>女生祝壽</strong>：用「慶衍萱疇」、「懿德長昭」（萱＝母親，114-1-34）。",
            "<strong>文章賀辭 vs. 賢才</strong>：「含英咀華、揚葩振藻、繡虎雕龍」是誇文章好；「<strong>鳳振高岡</strong>」是誇賢才出仕（115-1-34）。",
            "<strong>干支歲次推算</strong>：12 年後生肖相同，天干會往後跳 <strong>2 位</strong>！例如「丙午」的下一個馬年＝丙→丁→<strong>戊午</strong>（115-1-28）。",
            "<strong>行業對聯</strong>：「大塊能相假，名山不獨藏」＝<strong>出版業／書店</strong>（115-1-32）。",
          ],
        },
        {
          title: "4. 經典作品與俗諺常客",
          items: [
            "<strong>《禮記‧學記》</strong>：「嚴師為難」的「嚴」＝<strong>尊敬</strong>；「又從而庸之」的「庸」＝<strong>歸功</strong>（114-1-24、26）。",
            "<strong>作家典故</strong>：唐代草堂＝<strong>杜甫</strong>（115-1-31）；「詠絮之才」讚女子才華＝謝道韞（114-1-28）；〈赤壁賦〉寫客吹洞簫＝在描寫<strong>洞簫聲音</strong>的感染力（115-1-35）。",
            "<strong>閩南語俗諺</strong>：「膨風水蛙刣無肉」＝虛有其表；「<strong>六月芥菜</strong>（假有心）」＝<strong>虛情假意</strong>（114-1-33）。",
          ],
        },
      ],
    },
    {
      id: "step4a",
      num: "4A",
      title: "數學核心公式與題型（國小學程必看）",
      subtitle: "第 2 卷共 15 題（30 分），難度相當於「國中教育會考」，這裡幫你濃縮最常考的 4 類解題法",
      quizLabel: "做 5 題驗收：國小學程數學",
      quizFilter: { subject: "數學", topic: "ALL" },
      mnemonic: "數學第 2 卷每題都已附上「官方原卷高畫質圖形」，作答時可以直接看圖形與公式！",
      cards: [
        {
          title: "1. 質因數與最大公因數",
          items: [
            "<strong>平方整除原則</strong>：如果知道兩數乘積 a × b = 2⁵ × 3² × 5，因為最大公因數 d 會同時整除 a 和 b，所以 <strong>d² 一定要能整除 a × b</strong>！因此 d 最多只能有 2² × 3¹，絕對不可能是 8（2³）（115-2-13）。",
            "<strong>折扣與買二送一</strong>：先算總共買幾件才需付錢（例如買 2 送 1、帶 4 件只要付 3 件的錢），加上其他商品後，再檢查有沒有滿 1000 元打 9 折（115-2-11）。",
          ],
        },
        {
          title: "2. 幾何與圖形（出題比例最高！）",
          items: [
            "<strong>竹竿測高（相似三角形）</strong>：記得先把每根高度減掉「眼睛離地高度」（例如眼睛高 1.6m），再用水平距離比＝垂直高度比去算（115-2-07）。",
            "<strong>角平分線＋平行線＝等腰三角形</strong>：看到平行線裡又有角平分線，內錯角相等會立刻生出等腰三角形（兩腰等長），再用相似三角形邊長成比例求解（115-2-14）。",
            "<strong>角柱與角錐公式</strong>：n 角柱有 3n 條邊、n+2 個面；n 角錐有 2n 條邊、n+1 個面（114-2-08）。",
          ],
        },
        {
          title: "3. 一次與二次函數",
          items: [
            "<strong>一次函數 y = ax + b</strong>：a ＞ 0 直線往右上斜（a 越大越陡），b 是跟 y 軸的交點高度（112-2-05）。",
            "<strong>二次函數對稱軸</strong>：若寫成 y = b(x − x₁)(x − x₂)，兩個 x 軸交點就是 x₁ 和 x₂，對稱軸就在正中間 <strong>x = (x₁ + x₂) / 2</strong>！平移只看兩條對稱軸距離（115-2-12）。",
          ],
        },
        {
          title: "4. 盒狀圖與機率",
          items: [
            "<strong>盒狀圖四分位數</strong>：Q₁（第 25%）、Q₂ 中位數（第 50%）、Q₃（第 75%）把全班人數切成 4 等份。例如 36 人中，第 18–19 名在中位數附近，第 27 名在 Q₃ 附近，看分數落點就能推算名次區間（115-2-05）。",
          ],
        },
      ],
    },
    {
      id: "step4b",
      num: "4B",
      title: "特殊教育導論核心（特教學程必看）",
      subtitle: "第 3 卷共 40 題（100 分），聚焦 112 年新修《特殊教育法》、鑑定安置與各類障礙實務",
      quizLabel: "做 5 題驗收：特殊教育導論",
      quizFilter: { subject: "特殊教育導論", topic: "ALL" },
      mnemonic: "最新特教法三大必記數字：身心障礙分 <strong>13 類</strong>（人數最多＝<strong>學習障礙</strong>）、資賦優異分 <strong>6 類</strong>、特教支持網絡須於 <strong>2 星期內</strong> 提供服務！",
      cards: [
        {
          title: "1. 112 年修訂《特殊教育法》核心",
          items: [
            "<strong>身障 13 類 vs. 資優 6 類</strong>：身心障礙共 13 類（115-3-01），其中人數最多為<strong>學習障礙</strong>（115-3-03）；資賦優異共 6 類（一般智能、學術性向、藝術、創造、領導、其他特殊才能，115-3-17）。",
            "<strong>四種個別化計畫別搞混</strong>：身心障礙學生訂 <strong>IEP（個別化教育計畫）</strong>；資賦優異學生訂 <strong>IGP（個別輔導計畫）</strong>（115-3-27）；發展遲緩嬰幼兒家庭訂 <strong>IFSP</strong>。",
            "<strong>支持網絡與鑑輔會</strong>：主管機關設「特殊教育學生鑑定及就學輔導會（鑑輔會）」；學校申請特教支持網絡服務後，須於 <strong>2 星期內</strong>回應提供（115-3-20、21）。",
          ],
        },
        {
          title: "2. 融合教育與課程調整",
          items: [
            "<strong>最少限制環境 (LRE)</strong>：優先安置在普通班＋支持服務；「在家教育／床邊教學」限制最大；讓普通生去特教班一起活動叫「<strong>逆向回歸</strong>」（115-3-10、11、14）。",
            "<strong>通用設計 (UDL)</strong>：一開始設計就讓所有人都能用；「無障礙設計」常是蓋完後再針對身障者補救加裝（115-3-12）。",
            "<strong>特教課程調整 5 向度</strong>：學習內容、學習歷程、學習環境、學習評量、學習節數／學分數（115-3-37）。",
          ],
        },
        {
          title: "3. 評量與行為介入 (FBA / PBS)",
          items: [
            "<strong>轉介前介入 (RTI)</strong>：先在普通班調整教法，減少不必要的特教轉介（115-3-05）。",
            "<strong>動態評量</strong>：用「標準化提示流程」看學生接受提示後的潛能與思考過程（115-3-39）。",
            "<strong>行為功能評量 (FBA)</strong>：找行為的「前事(A) → 行為(B) → 後果/功能(C)」。若學生寫不出來就尖叫，被叫去後面冷靜不用寫功課，功能就是「<strong>逃避任務</strong>」！要配合「正向行為支持 (PBS)」教他舉手說請幫我（115-3-18）。",
          ],
        },
        {
          title: "4. 各類障礙關鍵特質與專業團隊",
          items: [
            "<strong>自閉症 (ASD)</strong>：<strong>心智理論</strong>缺損（不懂換位思考，如當眾說校長講太久，115-3-35）；行程異動需<strong>事前預告＋視覺提示卡</strong>（114-3-29、30）。",
            "<strong>智能障礙</strong>：須同時看「智力」與「適應行為」，教學常採「工作分析法」（步驟依程度調整，非一律硬拆 20 步）與培養「自我決策」（115-3-29、30、31）。",
            "<strong>視障／聽障</strong>：大腦皮質受損有看沒有到叫「視覺皮質盲」（115-3-32）；聽損達 <strong>90 分貝以上</strong>稱「聾」（115-3-24），上課應多用視覺媒體、講義與黑板關鍵字（115-3-40）。",
            "<strong>誰該找哪位治療師？</strong>：手部精細動作與自己吃飯找<strong>職能治療師 (OT)</strong>（115-3-26）；抱持擺位找物理治療師 (PT)；溝通圖卡找語言治療師 (SLP)。翻頁防滑墊是「低科技輔具」（115-3-16）。",
          ],
        },
      ],
    },
    {
      id: "step5",
      num: "5",
      title: "實戰整卷模擬與錯題複習",
      subtitle: "讀完前面重點並通過 5 題小驗收後，就可以挑戰完整的一份歷屆考卷了！",
      quizLabel: "立即前往 115 學年度整卷模擬",
      quizFilter: null,
      mnemonic: "建議模擬順序：先做 <strong>115 學年度（最新）</strong> 測試目前實力，錯題系統會自動幫你收進「題庫與錯題」分頁，再回頭做 114、113 學年度！",
      cards: [
        {
          title: "考試小叮嚀",
          items: [
            "第 1 卷共 35 題（教育 20 題＋國語文 15 題，70 分）；第 2 卷數學 15 題（30 分）；第 3 卷特教導論 40 題（100 分）。",
            "本系統已自動套用南大師培中心歷年公告之「試題疑義更正」與「送分題」，模擬分數會直接反映官方最終給分標準。",
          ],
        },
        {
          title: "官方參考書目（想深入研讀時再買）",
          items: [
            "教育概論：吳清山（2023）。五南圖書。",
            "教育法規：吳明隆、陳國泰（2023）。《教育法規重點精要》。五南圖書。",
            "教育心理學：Robert E. Slavin（2021）張文哲譯；吳俊憲、吳錦惠（2023）。",
            "特殊教育導論：孟瑛如等（2024）。《特殊教育概現況與趨勢》。心理出版社。",
          ],
        },
      ],
    },
  ];

  function renderLearningRoadmap() {
    const prog = PROGRAMS[selectedProgram];
    $$(".prog-btn").forEach((b) => b.classList.toggle("active", b.dataset.prog === selectedProgram));
    $("#program-summary").innerHTML = prog.summary;

    const reqSteps = LEARNING_STEPS.filter((s) => prog.required.includes(s.id));
    const completedCount = reqSteps.filter((s) => doneSteps.has(s.id)).length;
    $("#learn-progress-label").textContent = `${completedCount} / ${reqSteps.length} 步`;
    $("#learn-progress-bar").style.width = `${Math.round((completedCount / reqSteps.length) * 100)}%`;

    $("#learning-steps-container").innerHTML = LEARNING_STEPS.map((st) => {
      const isRequired = prog.required.includes(st.id);
      const isDone = doneSteps.has(st.id);
      const isOpen = openSteps.has(st.id);
      const badgeHtml = isDone
        ? `<span class="tag tag-teal">已完成</span>`
        : isRequired
        ? `<span class="tag tag-amber">必讀單元</span>`
        : `<span class="tag tag-muted">此學程免考（可略過）</span>`;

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
        <article class="step-card ${isOpen ? "is-open" : ""} ${isDone ? "is-done" : ""} ${!isRequired ? "is-optional" : ""}" data-step-id="${st.id}">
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

    // Bind events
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
          // Auto open next required step
          const req = PROGRAMS[selectedProgram].required;
          const idx = req.indexOf(id);
          if (idx >= 0 && idx + 1 < req.length) {
            openSteps.add(req[idx + 1]);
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
          const targetVol = selectedProgram === "sped" ? 3 : 1;
          const qs = QUESTIONS.filter((q) => q.year === 115 && q.volume === targetVol).sort((a, b) => a.num - b.num);
          const volName = targetVol === 3 ? "第 3 卷（特殊教育導論）" : "第 1 卷（教育＋國語文）";
          startQuiz({ title: `115 學年度 ${volName}`, mode: "mock", volume: targetVol, questions: qs, instant: false });
          return;
        }
        const { subject, topic } = st.quizFilter;
        let pool = QUESTIONS.filter((q) => q.subject === subject && (topic === "ALL" || q.topic === topic));
        // Prefer recent 114-115 questions first for clarity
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
        feedbackHtml = `<div class="feedback-banner bad">答錯了（您選 ${esc(chosen)}）。官方正確答案為：<strong>${esc(q.ans)}</strong>，已自動收錄至「題庫與錯題」。</div>`;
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
    let scoreText = `${correctCount} / ${total} 題`;
    if (quizState.mode === "mock") {
      const perQ = quizState.volume === 3 ? 2.5 : 2;
      scoreText = `${correctCount * perQ} / ${total * perQ} 分`;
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
            <h3>國立臺南大學官方試題疑義與更正紀錄總表（111–115 學年度）</h3>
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
              <tr><td>113 學年度</td><td>第 3 卷第 18 題</td><td>答案更改為「B」</td><td>正解為 B</td></tr>
              <tr><td>113 學年度</td><td>第 3 卷第 27 題</td><td>無適合選項，本題「送分」</td><td>送分</td></tr>
              <tr><td>114 學年度</td><td>第 2 卷第 8 題</td><td>答案更改為「A」</td><td>正解為 A</td></tr>
              <tr><td>114 學年度</td><td>第 2 卷第 11 題</td><td>超出國中會考範圍，本題「送分」</td><td>送分</td></tr>
              <tr><td>114 學年度</td><td>第 3 卷第 25 題</td><td>題幹有誤，答案「B」、「C」、「D」皆可</td><td>選 B、C 或 D 皆計為答對</td></tr>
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

    // activeBankView === "all"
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
    syncMockVolumeOptions();
    syncTopicDropdown("#custom-subject", "#custom-topic");
    syncTopicDropdown("#bank-subject", "#bank-topic");

    // Set initial open step based on selected program
    const req = PROGRAMS[selectedProgram].required;
    const firstUndone = req.find((id) => !doneSteps.has(id)) || req[0];
    openSteps = new Set([firstUndone]);
    renderLearningRoadmap();

    $$(".nav-tab").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));

    $$(".prog-btn").forEach((b) => {
      b.addEventListener("click", () => {
        selectedProgram = b.dataset.prog;
        saveJson(STORAGE_KEYS.prog, selectedProgram);
        const nextReq = PROGRAMS[selectedProgram].required;
        const target = nextReq.find((id) => !doneSteps.has(id)) || nextReq[0];
        openSteps = new Set([target]);
        renderLearningRoadmap();
      });
    });

    $("#mock-year").addEventListener("change", syncMockVolumeOptions);
    $("#custom-subject").addEventListener("change", () => syncTopicDropdown("#custom-subject", "#custom-topic"));
    $("#bank-subject").addEventListener("change", () => {
      syncTopicDropdown("#bank-subject", "#bank-topic");
      renderBankSection();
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
