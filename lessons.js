window.NUTN_LESSONS = [
  {
    id: "step1",
    num: "1",
    shortTitle: "教育法規",
    title: "教育法規完全精讀（第 1 卷 CP 值最高！）",
    readTime: "約 12 分鐘",
    weightNote: "第 1 卷教育理念 20 題（40 分）中，教育法規與課綱常佔 9～11 題（近 50%），零基礎最推薦從這裡開始！",
    illustration: "assets/illustrations/step1_law.jpg",
    illustrationAlt: "教育法規與學生權益保護傘插圖",
    quizLabel: "做 5 題驗收步驟 1（教育法規）",
    quizFilter: { subject: "教育理念與實務", topic: "教育法規與政策" },
    feynmanPrompt: "試著用白話回答：如果家長問你「為什麼偏鄉學生補助比較多？」「國小導師要負責哪一級輔導？」，你能不看筆記說出來嗎？",
    mnemonic: "兩組必背口訣：① 核心素養三大面向「<strong>自溝社</strong>」（<strong>自</strong>主行動、<strong>溝</strong>通互動、<strong>社</strong>會參與）；② 學生四大基本權利「<strong>學受身人</strong>」（<strong>學</strong>習權、<strong>受</strong>教育權、<strong>身</strong>體自主權、<strong>人</strong>格發展權）。",
    sections: [
      {
        heading: "1.1 《教育基本法》：臺灣教育的根本憲法",
        lead: "所有教育法規題中，《教育基本法》出現頻率最高（5 年考了 9 次）。考點集中在第 4 條「公平原則」與第 8 條「師生權利與零體罰」。",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "積極性差別待遇（垂直公平）",
                body: "第 4 條規定，對原住民、身心障礙者及經濟文化弱勢學生，國家應給予特別的資源補助。這不是不公平，而是為了讓起跑點不同的人達到實質機會均等，教育學稱為「<strong>積極性差別待遇</strong>」或「<strong>垂直公平</strong>」（相對地，「人人發一樣多」叫水平公平）。<span class='ref-tag'>111-1-17 · 115-1-01</span>",
              },
              {
                title: "學生四大權利 vs. 老師專業自主",
                body: "第 8 條明定：國家應保障國民基本教育階段學生的「<strong>學習權、受教育權、身體自主權及人格發展權</strong>」（注意考題常塞入「專業成長權」作為錯誤選項，那是教師進修的權利！）。同時明定教師的「<strong>專業自主</strong>」應予以尊重。<span class='ref-tag'>113-1-09 · 115-1-12 · 115-1-15</span>",
              },
              {
                title: "禁止體罰與反霸凌條款",
                body: "第 8 條第 2 項明文規定：「國家應使學生不受任何<strong>體罰及霸凌</strong>行為之侵害，造成身心之侵害。」考題若問「哪部法律明文規定學生不受體罰／霸凌侵害？」，選《<strong>教育基本法</strong>》就對了！<span class='ref-tag'>113-1-03 · 114-1-18 · 115-1-06</span>",
              },
              {
                title: "家長的教育權與實驗教育",
                body: "第 8 條亦保障家長為子女選擇受教育方式（如參與實驗教育）及參與學校教育的權利。想讓孩子參加實驗教育又想保留原校學籍，應選擇「<strong>非學校型態實驗教育（個人／團體／機構）</strong>」。<span class='ref-tag'>112-1-18</span>",
              },
            ],
          },
        ],
      },
      {
        heading: "1.2 《十二年國民基本教育課程綱要總綱》（108 課綱）",
        lead: "108 課綱的核心精神是培養「終身學習者」，考題固定考兩件事：<strong>核心素養三大面向</strong>、以及<strong>部定課程與校訂課程的區分</strong>。",
        blocks: [
          {
            type: "table",
            headers: ["核心素養三大面向", "包含之九大項目", "常見考題陷阱"],
            rows: [
              ["<strong>A. 自主行動</strong>", "A1 身心素質與自我精進、A2 系統思考與解決問題、A3 規劃執行與創新應變", "強調個人主動學習與問題解決"],
              ["<strong>B. 溝通互動</strong>", "B1 符號運用與溝通表達、B2 科技資訊與媒體素養、B3 藝術涵養與美感素養", "涵蓋語文、數學符號、數位與美感"],
              ["<strong>C. 社會參與</strong>", "C1 道德實踐與公民意識、C2 人際關係與團隊合作、C3 多元文化與國際理解", "注意：「道德實踐」在 C 裡面，<strong>沒有</strong>獨立叫「倫理道德」的面向！（114-1-20、115-1-17）"],
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "部定課程 vs. 校訂課程（彈性學習課程）怎麼分？",
            body: "<strong>部定課程</strong>：由中央（教育部）統一規劃，養成學生基本學力（115-1-11）。國小階段共有 <strong>8 大領域學習課程</strong>（語文、數學、社會、自然科學、藝術、綜合活動、健康與體育，低年級社自藝合為「生活課程」）。注意：<strong>本土語文／新住民語文屬於部定語文領域，不是校訂課程！</strong>（112-1-20）<br><strong>校訂課程（彈性學習課程）</strong>：由各校自行發展，包含四大類：① 統整性主題/專題/議題探究課程、② 社團活動與技藝課程、③ 特殊需求領域課程、④ 其他類課程（如本土語言社團或服務學習）。",
          },
        ],
      },
      {
        heading: "1.3 《學生輔導法》三級輔導與《性平法》",
        lead: "校園現場每天都會遇到學生情緒輔導與性別平等議題，法規明確切分了「誰該做什麼」與「法定義務時數」。",
        blocks: [
          {
            type: "svg",
            caption: "圖 1-1：《學生輔導法》三級輔導分工金字塔",
            svg: `<svg viewBox="0 0 640 230" class="concept-svg" role="img" aria-label="三級輔導金字塔圖解">
              <polygon points="320,16 210,82 430,82" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
              <text x="320" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#78350f">三級：處遇性輔導</text>
              <text x="320" y="72" text-anchor="middle" font-size="11" fill="#78350f">嚴重適應困難｜心理師、社工師</text>
              <polygon points="200,90 440,90 500,152 140,152" fill="#ccfbf1" stroke="#0f5c5e" stroke-width="2"/>
              <text x="320" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#0f5c5e">二級：介入性輔導</text>
              <text x="320" y="138" text-anchor="middle" font-size="12" fill="#134e4a">適應欠佳、高關懷｜專任輔導教師、兼任輔導教師</text>
              <polygon points="130,160 510,160 570,218 70,218" fill="#0f5c5e"/>
              <text x="320" y="186" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">一級：發展性輔導（全班普及預防）</text>
              <text x="320" y="206" text-anchor="middle" font-size="12" fill="#e6f2f2">國小導師與全體教師依法均須執行（115-1-10）</text>
            </svg>`,
          },
          {
            type: "cards",
            items: [
              {
                title: "《性別平等教育法》三種行為區辨",
                body: "① <strong>性侵害</strong>：涉及刑法強制性交、猥褻等犯罪行為。<br>② <strong>性騷擾</strong>：以明示或暗示之性要求、具有性意味或性別歧視之言詞或行為，致侵犯人格尊嚴或影響學習工作。<br>③ <strong>性霸凌</strong>：透過語言、肢體或其他暴力，對於他人之<strong>性別特徵、性別特質、性傾向或性別認同</strong>進行貶抑、攻擊或威脅之行為，且非屬性騷擾者（115-1-18）。",
              },
              {
                title: "國小性平時數與《教師獎懲準則》",
                body: "國中小每學期應實施性別平等教育相關課程或活動至少 <strong>4 小時</strong>（113-1-11）。另依《國民小學及國民中學學生獎懲準則》，國小<strong>沒有</strong>「書面警告、小過、大過」等懲處，可用口頭糾正、靜坐反省或通知法定代理人帶回管教等正向管教措施（115-1-13）。",
              },
            ],
          },
        ],
      },
      {
        heading: "1.4 教師身分、校事會議與國小行政必背數字",
        lead: "考前把這兩張表格掃過一次，碰到法規數字題就能秒殺作答！",
        blocks: [
          {
            type: "table",
            headers: ["身分／法規", "正確定義與規定", "考試常考辨析"],
            rows: [
              ["<strong>兼任 vs. 代課 vs. 代理教師</strong>", "兼任：部分時間擔任教學。<br>代課：以<strong>部分時間</strong>擔任編制內教師因差假等所遺課務。<br>代理：以<strong>全部時間</strong>擔任編制內教師因差假等所遺課務。", "題幹看到「部分時間＋所遺課務」＝<strong>代課教師</strong>（115-1-19）"],
              ["<strong>《教師法》權利與義務</strong>", "權利：保險權益、在職進修、提出行政建議、申訴。<br>義務：遵守聘約、輔導管教、維護校譽。", "遵守聘約是「義務」，不是權利（115-1-16）；教師法未強制規定「必須家訪」（113-1-17）"],
              ["<strong>校事會議組成</strong>", "處理教師涉體罰、霸凌或不適任：含校長、外聘學者專家、學校教師會代表（無則由未兼行政教師代表）、家長會代表。", "<strong>不需要學生代表</strong>參加校事會議（112-1-19、115-1-09）"],
              ["<strong>《師資培育法》甄選</strong>", "設有師培中心之大學得甄選<strong>大學二年級以上</strong>及碩、博士班在校生修習教育學程。", "大一新生（非全師培學系）尚不可參加中心甄選（114-1-17）"],
            ],
          },
          {
            type: "table",
            headers: ["必考數字", "對應法規項目", "出題年度"],
            rows: [
              ["<strong>29 人</strong>", "國小每班學生人數編制原則（並採 S 型、電腦亂數或公開抽籤常態編班）", "113-1-19, 20"],
              ["<strong>至多 2 次</strong>", "國小定期評量中「紙筆測驗」每學期至多次數", "113-1-13"],
              ["<strong>4 小時</strong>", "國中小每學期至少實施性別平等教育課程或活動時數", "113-1-11"],
              ["<strong>24 小時</strong>", "學校知悉疑似校園霸凌事件，向主管機關通報之最遲時限", "113-1-16"],
              ["<strong>6 年</strong>", "偏遠地區公費生分發聘任後，至少須實際服務滿 6 年始得申請介聘", "113-1-18"],
            ],
          },
        ],
      },
    ],
    flashcards: [
      { q: "《教育基本法》保障國民基本教育階段學生的哪 4 項權利？", a: "學習權、受教育權、身體自主權、人格發展權（不含「專業成長權」）。" },
      { q: "十二年國教核心素養的「三大面向」是什麼？", a: "自主行動、溝通互動、社會參與（口訣：自溝社；沒有「倫理道德」）。" },
      { q: "國小導師依《學生輔導法》至少要負責哪一級輔導？", a: "一級「發展性輔導」（針對全班一般學生）。" },
      { q: "以「部分時間」擔任編制內教師請假所遺課務者，稱為什麼教師？", a: "代課教師（全部時間才叫代理教師）。" },
      { q: "發現疑似校園霸凌事件，最晚幾小時內要向主管機關通報？", a: "24 小時內。" },
      { q: "國小每班編制幾人為原則？每學期定期紙筆測驗最多幾次？", a: "每班以 29 人為原則；紙筆測驗每學期至多 2 次。" },
    ],
    references: [
      { name: "全國法規資料庫（免費線上條文查詢）", url: "https://law.moj.gov.tw/", desc: "可查《教育基本法》、《教師法》、《學生輔導法》、《性別平等教育法》最新全文。" },
      { name: "教育部《十二年國民基本教育課程綱要總綱》", url: "https://www.naer.edu.tw/", desc: "國家教育研究院課綱專區，熟悉核心素養三大面向九大項目與國小 8 領域課程節數。" },
      { name: "南大官方推薦書目：吳明隆、陳國泰（2023）", url: "", desc: "《教育法規重點精要》（五南圖書）— 本校師培中心指定參考書。" },
    ],
  },
  {
    id: "step2",
    num: "2",
    shortTitle: "教心與社會",
    title: "教育心理學、班級經營與社會學深度研讀",
    readTime: "約 15 分鐘",
    weightNote: "理解理論背後的「教室情境」就能拿分！考題常給一段老師與學生的互動故事，讓你判斷屬於哪位學者或哪種效應。",
    illustration: "assets/illustrations/step2_psych.jpg",
    illustrationAlt: "教育心理學認知鷹架插圖",
    quizLabel: "做 5 題驗收步驟 2（教心與班經）",
    quizFilter: { subject: "教育理念與實務", topic: "教育心理學與發展" },
    feynmanPrompt: "試著舉一個教室裡的例子，說明「負增強」跟「懲罰」到底哪裡不一樣？（提示：一個是讓學生少做討厭的事，一個是罰他做討厭的事或沒收喜歡的東西。）",
    mnemonic: "記憶抓關鍵字：<strong>皮亞傑</strong>看「基模／同化調適／物體恆存」；<strong>維高斯基</strong>看「ZPD／鷹架／私語」；<strong>艾力克遜</strong>國小＝「勤奮 vs 自卑」；<strong>Premack</strong>＝「先做苦差事再玩」。",
    sections: [
      {
        heading: "2.1 認知發展雙巨頭：皮亞傑 (Piaget) vs. 維高斯基 (Vygotsky)",
        lead: "這兩位大師幾乎年年輪流考！皮亞傑重視「孩子自己和物理環境互動如何建構知識」，維高斯基重視「老師或同儕在社會互動中拉他一把」。",
        blocks: [
          {
            type: "svg",
            caption: "圖 2-1：皮亞傑認知平衡歷程（左）與維高斯基近側發展區 ZPD（右）",
            svg: `<svg viewBox="0 0 660 220" class="concept-svg" role="img" aria-label="皮亞傑與維高斯基理論圖解">
              <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f5c5e"/></marker></defs>
              <rect x="10" y="10" width="315" height="200" rx="12" fill="#f8f6f0" stroke="#ddd6c7"/>
              <text x="167" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#0f5c5e">皮亞傑：認知平衡與基模調整</text>
              <rect x="30" y="52" width="110" height="36" rx="8" fill="#ccfbf1" stroke="#0f5c5e"/>
              <text x="85" y="75" text-anchor="middle" font-size="12" font-weight="600" fill="#172526">既有基模</text>
              <path d="M142 70 L186 70" stroke="#0f5c5e" stroke-width="2" marker-end="url(#arr)"/>
              <rect x="190" y="52" width="115" height="36" rx="8" fill="#fff" stroke="#0f5c5e"/>
              <text x="247" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#0f5c5e">同化 (Assimilation)</text>
              <text x="247" y="83" text-anchor="middle" font-size="10" fill="#526364">用舊想法解釋新事物</text>
              <path d="M247 90 L247 116" stroke="#b45309" stroke-width="2"/>
              <rect x="180" y="116" width="130" height="34" rx="8" fill="#fef3c7" stroke="#b45309"/>
              <text x="245" y="137" text-anchor="middle" font-size="11.5" font-weight="600" fill="#78350f">無法解釋 → 失衡</text>
              <path d="M180 133 L142 133" stroke="#b45309" stroke-width="2"/>
              <rect x="25" y="114" width="115" height="40" rx="8" fill="#0f5c5e"/>
              <text x="82" y="132" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">調適 (Accomm.)</text>
              <text x="82" y="147" text-anchor="middle" font-size="10" fill="#e6f2f2">修改舊基模達新平衡</text>
              <text x="167" y="186" text-anchor="middle" font-size="11" fill="#526364">例：手裡只有鐵鎚，眼裡一切都是釘子＝同化（112-1-13）</text>

              <rect x="338" y="10" width="312" height="200" rx="12" fill="#f8f6f0" stroke="#ddd6c7"/>
              <text x="494" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#0f5c5e">維高斯基：近側發展區 (ZPD)</text>
              <circle cx="494" cy="122" r="74" fill="#fef3c7" stroke="#b45309" stroke-dasharray="4 3"/>
              <circle cx="494" cy="122" r="52" fill="#ccfbf1" stroke="#0f5c5e" stroke-width="2"/>
              <circle cx="494" cy="122" r="27" fill="#0f5c5e"/>
              <text x="494" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">獨立完成</text>
              <text x="494" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#0f5c5e">ZPD（鷹架協助可達成）</text>
              <text x="494" y="61" text-anchor="middle" font-size="10.5" fill="#78350f">目前尚無法達成</text>
            </svg>`,
          },
          {
            type: "table",
            headers: ["皮亞傑 4 大階段", "約略年齡", "關鍵特徵與考題關鍵字"],
            rows: [
              ["<strong>感覺動作期</strong>", "0–2 歲", "透過感官動作認識世界；最重要成就是建立「<strong>物體恆存性</strong>」（看不見仍知道物體存在，111-1-11）。"],
              ["<strong>前運思期</strong>", "2–7 歲", "開始使用語言符號，但有「自我中心主義」、單向思考（不可逆）、尚無質量/體積保留概念。"],
              ["<strong>具體運思期</strong>", "7–11 歲（國小）", "具備「保留概念」、「可逆性」、「去集中化」、分類與序列能力，但需靠具體實物思考。"],
              ["<strong>形式運思期</strong>", "11 歲以上", "具備抽象思考、假設演繹推理能力。"],
            ],
          },
          {
            type: "callout",
            tone: "note",
            title: "考題常比較：幼兒自言自語（私語 Private Speech）",
            body: "皮亞傑認為幼兒自言自語是不成熟的「自我中心語言」；但<strong>維高斯基 (Vygotsky)</strong> 認為<strong>私語是幼兒思考與自我調節的重要工具</strong>，隨著年齡增長會內化為內在語言（111-1-13）。",
          },
        ],
      },
      {
        heading: "2.2 心理社會發展（Erikson）與道德發展（Kohlberg）",
        lead: "國小生（6–12 歲）最常考的階段名稱一定要精準記下來！",
        blocks: [
          {
            type: "table",
            headers: ["理論家", "關鍵階段（國小與鄰近階段）", "教室實例與考題重點"],
            rows: [
              ["<strong>Erikson<br>心理社會發展</strong>", "• 學齡前 (3–6 歲)：自動自發 vs. 退縮內疚<br>• <strong>國小階段 (6–12 歲)：勤奮進取 vs. 自貶自卑</strong><br>• 青少年 (12–18 歲)：自我統合 vs. 角色混淆", "小五甲生考試成績起伏、同學不願和他同組，導致態度日益消極 → 面臨「<strong>自貶自卑</strong>」危機（111-1-10、113-1-04）。"],
              ["<strong>Kohlberg<br>道德發展三期</strong>", "• <strong>前習俗期</strong>：Stage 1 避罰服從、Stage 2 相對功利<br>• <strong>習俗期</strong>：Stage 3 好孩子(尋求認可)、Stage 4 遵守法規<br>• <strong>後習俗期</strong>：Stage 5 <strong>社會契約</strong>、Stage 6 普遍倫理", "班會上師生透過「共同討論合理性」制定生活常規並遵守 → 偏向「<strong>社會契約導向</strong>」（111-1-20）。"],
            ],
          },
        ],
      },
      {
        heading: "2.3 行為主義操作制約（Skinner）與班級經營效應",
        lead: "「負增強」不是懲罰！先看懂下面這個四象限圖，這類題目再也不會選錯。",
        blocks: [
          {
            type: "svg",
            caption: "圖 2-2：Skinner 操作制約四象限（分辨增強 vs. 懲罰的關鍵）",
            svg: `<svg viewBox="0 0 640 215" class="concept-svg" role="img" aria-label="操作制約四象限圖">
              <text x="235" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f5c5e">目標：讓好行為「增加」（增強）</text>
              <text x="505" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#b91c1c">目標：讓壞行為「減少」（懲罰）</text>
              <text x="65" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#172526">給予刺激</text>
              <text x="65" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#172526">移除刺激</text>

              <rect x="115" y="36" width="245" height="80" rx="10" fill="#dcfce7" stroke="#15803d"/>
              <text x="237" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">正增強 (Positive Reinforcement)</text>
              <text x="237" y="80" text-anchor="middle" font-size="11.5" fill="#14532d">給予「喜歡的」→ 蓋印章、發代幣（113-1-10）</text>
              <text x="237" y="98" text-anchor="middle" font-size="11" fill="#14532d">結果：好行為變多</text>

              <rect x="380" y="36" width="245" height="80" rx="10" fill="#fee2e2" stroke="#b91c1c"/>
              <text x="502" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#7f1d1d">施予式懲罰 (懲罰 I)</text>
              <text x="502" y="80" text-anchor="middle" font-size="11.5" fill="#7f1d1d">給予「討厭的」→ 罰站、責罵、多寫作業</text>
              <text x="502" y="98" text-anchor="middle" font-size="11" fill="#7f1d1d">結果：壞行為減少</text>

              <rect x="115" y="126" width="245" height="80" rx="10" fill="#ccfbf1" stroke="#0f5c5e" stroke-width="2"/>
              <text x="237" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#0f5c5e">負增強 (Negative Reinforcement)</text>
              <text x="237" y="170" text-anchor="middle" font-size="11.5" fill="#134e4a">移除「討厭的」→ 表現好少掃一次地（112-1-17）</text>
              <text x="237" y="188" text-anchor="middle" font-size="11" fill="#134e4a">結果：好行為變多（這不是懲罰！）</text>

              <rect x="380" y="126" width="245" height="80" rx="10" fill="#fef3c7" stroke="#b45309"/>
              <text x="502" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#78350f">剝奪式懲罰 (懲罰 II / 隔離)</text>
              <text x="502" y="170" text-anchor="middle" font-size="11.5" fill="#78350f">移除「喜歡的」→ 不准下課（111-1-09）</text>
              <text x="502" y="188" text-anchor="middle" font-size="11" fill="#78350f">結果：壞行為減少</text>
            </svg>`,
          },
          {
            type: "cards",
            items: [
              {
                title: "普利馬克原則 (Premack Principle)",
                body: "又稱「老祖母原則」：用學生本來就喜歡的<strong>高頻行為</strong>（如借閱班級圖書、去操場玩），作為完成<strong>低頻行為</strong>（如訂正作業、寫完功課）的增強條件。<span class='ref-tag'>113-1-06 · 115-1-05</span>",
              },
              {
                title: "班級經營四大心理效應",
                body: "• <strong>漣漪效應</strong>（Kounin）：老師對某生的處置（或放任不管）會像水波一樣影響全班行為（115-1-14）。<br>• <strong>比馬龍效應</strong>：老師的期待讓學生真的變好（自我應驗預言）。<br>• <strong>暈輪（月暈）效應</strong>：因某一優缺點而以偏概全。<br>• <strong>閃光燈效應</strong>：強烈突發情緒事件讓當時記憶特別鮮明（115-1-03）。",
              },
              {
                title: "布魯姆 (Bloom) 目標與記憶技巧",
                body: "教學目標分三大領域：<strong>認知、情意、技能</strong>（114-1-19）；擴散性思考看流暢力、變通力、<strong>獨創力</strong>（想出別人想不到的用途，115-1-07）、精進力。把長數字「2020520520」切塊成「2020-520-520」是訊息處理論的<strong>意元集組 (Chunking)</strong>（112-1-12）。",
              },
              {
                title: "心理防衛機轉：補償作用",
                body: "學生在學科成績受挫，改在美術繪畫上努力取得師生肯定，這屬於「<strong>補償作用</strong>」（以另一領域的成功彌補缺憾，111-1-16）。",
              },
            ],
          },
        ],
      },
      {
        heading: "2.4 教育社會學三大典範與課程型態",
        lead: "教育社會學從「巨觀制度」與「微觀互動」看學校，最常考布迪厄 (Bourdieu) 的資本理論與課程分類。",
        blocks: [
          {
            type: "table",
            headers: ["學派／理論", "核心主張", "經典考法"],
            rows: [
              ["<strong>結構功能論</strong><br>(Durkheim, Parsons)", "社會像有機體，各制度合作維持和諧與共識；學校負責社會化與人才選擇。", "強調和諧、共識、人才分流（111-1-08、112-1-05）。"],
              ["<strong>衝突論 &amp; 文化資本</strong><br>(Bourdieu)", "教育常複製階級不平等。家庭傳遞的<strong>生活習慣、談吐氣質、閱讀品味</strong>屬於「<strong>文化資本</strong>」。", "優勢家庭孩子因談吐氣質而在學習佔優勢 → 文化資本（115-1-02）。"],
              ["<strong>符號互動論（解釋論）</strong>", "關注師生日常微觀互動與標籤效應，主張暫時擱置社經背景，透過互動去理解學生。", "擱置過去成績與背景，從實際互動理解學生（112-1-08）。"],
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "課程的四種型態 ＋ STEAM",
            body: "① <strong>正式課程</strong>：課表上的領域學習課程。<br>② <strong>非正式課程</strong>：學校行事曆常態辦理之<strong>運動會、校慶、國語文競賽</strong>（115-1-20）。<br>③ <strong>潛在課程</strong>：非預期但從校園氛圍、規則、故事聽講中學到的態度（112-1-16）。<br>④ <strong>懸缺課程 (Null Curriculum)</strong>：學校「應該教卻未教」的內容（112-1-15）。<br>⑤ <strong>STEAM</strong>：Science（科學）、Technology（科技）、Engineering（工程）、Arts（藝術）、Mathematics（數學）— <strong>不包含語文</strong>（115-1-04）。",
          },
        ],
      },
    ],
    flashcards: [
      { q: "幼兒把新看到的事物硬套進既有經驗裡解釋，皮亞傑稱之為何？", a: "同化（Assimilation）；修改舊基模以適應新事物才叫「調適」。" },
      { q: "艾力克遜 (Erikson) 指出國小學童 (6–12 歲) 的發展任務為何？", a: "勤奮進取 vs. 自貶自卑（Industry vs. Inferiority）。" },
      { q: "老師宣稱「表現好的同學少輪值一次值日生」，屬於操作制約哪一種？", a: "負增強（移除討厭的刺激，使好行為增加）。" },
      { q: "經由家庭獲得談吐氣質與生活品味，使學習具備優勢，屬於布迪厄哪種資本？", a: "文化資本（Cultural Capital）。" },
      { q: "國小行事曆固定舉辦的運動會、國語文競賽屬於哪一種課程？", a: "非正式課程（不是正式課表科目，也不是隱藏未宣的潛在課程）。" },
    ],
    references: [
      { name: "南大官方推薦書目：Robert E. Slavin（2021）", url: "", desc: "《教育心理學：理論與實際》（4 版，張文哲譯，學富文化）。" },
      { name: "南大官方推薦書目：吳俊憲、吳錦惠（2023）", url: "", desc: "《圖解教育心理學》（2 版，五南圖書）— 圖片多、最適合零基礎快速建立概念。" },
      { name: "南大官方推薦書目：吳清山（2023）", url: "", desc: "《教育概論》（五南圖書）— 涵蓋教育哲學、社會學與課程基礎。" },
    ],
  },
  {
    id: "step3",
    num: "3",
    shortTitle: "國語文",
    title: "國語文高頻考點深度研讀（第 1 卷 21–35 題）",
    readTime: "約 12 分鐘",
    weightNote: "第 1 卷第 21–35 題固定考國語文（15 題 × 2 分＝30 分），難度為高中學測範圍，加上少量國音常識與臺語俗諺。",
    illustration: "assets/illustrations/step3_chinese.jpg",
    illustrationAlt: "國語文經典詩詞與筆墨山水插圖",
    quizLabel: "做 5 題驗收步驟 3（國語文）",
    quizFilter: { subject: "國語文", topic: "ALL" },
    feynmanPrompt: "試著不看表推算一次：今年如果是「丙午」年（馬年），那下一個馬年（12 年後）的歲次是什麼？（提示：地支不變，天干順推 2 位！）",
    mnemonic: "國語文搶分 4 關鍵：<strong>① 國音三大特點</strong>（入聲消失、-m 併 -n、全濁清化）；<strong>② 修辭對比</strong>（頂真接尾＋層遞遞升）；<strong>③ 男椿女萱</strong>；<strong>④ 12 年天干＋2</strong>。",
    sections: [
      {
        heading: "3.1 國音學常識與聲韻發音（常考 1–2 題）",
        lead: "小學老師需教授國語注音符號，因此南大甄試常考注音發音原理與國語語音演變。",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "現代國音的三大演變特點",
                body: "① <strong>入聲消失</strong>：中古漢語的 -p、-t、-k 入聲韻尾消失，派入平、上、去三聲（閩南語則保留入聲）。<br>② <strong>鼻音韻尾合併</strong>：雙唇鼻音尾 -m 併入舌尖鼻音尾 -n（只剩 -n ㄣ 與 -ng ㄥ）。<br>③ <strong>部分（全）濁聲母清化</strong>：古全濁聲母變成清音（平聲變送氣、仄聲變不送氣）。<br>⚠️ <strong>常考錯誤選項</strong>：「舌尖前音（ㄗㄘㄙ）與舌尖後音（ㄓㄔㄕㄖ）混合」— 錯！標準國音依然嚴格區分這兩組音！（114-1-35）",
              },
              {
                title: "發音部位與清濁音判斷",
                body: "例如「<strong>ㄕ</strong>」與「<strong>ㄖ</strong>」同為舌尖後擦音（捲舌），主要差別在「<strong>清音 vs. 濁音</strong>」——發「ㄖ」時聲帶振動，發「ㄕ」時聲帶不振動（114-1-25）。",
              },
            ],
          },
        ],
      },
      {
        heading: "3.2 詞彙結構、謙敬辭與文法陷阱",
        lead: "詞語題不只考錯別字，更愛考「詞彙結構」與「人稱敬謙禮貌用法」。",
        blocks: [
          {
            type: "table",
            headers: ["文法／語用類別", "判斷原則", "真題例句精選"],
            rows: [
              ["<strong>偏義複詞</strong>", "由兩個「意義相反」的單字組成，實際只取其中一個字的意思。", "• 「此誠危急<strong>存亡</strong>之秋也」（偏「亡」）<br>• 「相逢一笑泯<strong>恩仇</strong>」（偏「仇」）<br>• 陷阱：「<strong>間隔</strong>」兩字意思相近，是同義複詞，非偏義！（114-1-22）"],
              ["<strong>雙重否定</strong>", "包含兩個否定詞（無…不…、莫非、未嘗不），負負得正表強烈「肯定」。", "• 「無遠弗屆」（沒有遠處不到＝無處不到）<br>• 「攻無不克」（沒有攻打不下的）<br>• 陷阱：「無法無天」、「不學無術」是兩件事都「沒有」，仍表否定！（115-1-29）"],
              ["<strong>謙辭 vs. 敬辭</strong>", "抬高對方、貶低自己才正確，不可張冠李戴。", "• 「<strong>洗耳恭聽</strong>」：謙稱自己恭敬聽對方講（對！115-1-22）<br>• 「<strong>笑納</strong>」：請對方收下自己的禮物，不可說「我們笑納」（錯！）<br>• 「<strong>拋磚引玉</strong>」：謙稱自己拋出粗淺意見，不可用來誇校長（錯！）<br>• 「<strong>拜讀</strong>」：指自己讀別人的書，不可說「請您拜讀我的新書」（錯！）"],
              ["<strong>數量詞實虛指</strong>", "「一＋量詞」究竟是真的一件物品，還是形容詞性的滿溢感。", "• 「<strong>一片風帆</strong>望已極」＝真的看見一艘船帆（實指，115-1-25）<br>• 「一片春愁 / 一片傷心 / 一片蛙聲」＝形容瀰漫或滿懷（虛指）"],
            ],
          },
        ],
      },
      {
        heading: "3.3 高頻修辭格與應用文（題辭、對聯、干支）",
        lead: "修辭看句型結構，題辭對聯看對象性別與行業，天干地支用除法秒算！",
        blocks: [
          {
            type: "table",
            headers: ["修辭名稱", "關鍵特徵", "經典例句"],
            rows: [
              ["<strong>頂真</strong>", "上一句的結尾詞語，作為下一句的開頭", "「天時不如<strong>地利</strong>，<strong>地利</strong>不如人和」（兼「層遞」，115-1-33）"],
              ["<strong>層遞</strong>", "依大小、輕重、深淺順序漸進排列", "「知之者不如好之者，好之者不如樂之者」"],
              ["<strong>回文</strong>", "上下句詞語相同但順序相反往復", "「弟子不必不如師，師不必賢於弟子」（114-1-29）"],
              ["<strong>對偶</strong>", "上下兩句字數相等、詞性相同、結構對稱", "「書到用時方恨少，事非經過不知難」（「欲窮千里目，更上一層樓」結構不同，非排比或嚴格對偶！）"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "壽誕與文章賀辭速記",
                body: "• <strong>男壽（爸爸）</strong>：「<strong>椿庭日永</strong>」、南極星輝（椿＝父親）。<br>• <strong>女壽（媽媽）</strong>：「慶衍萱疇」、懿德長昭、彤管揚芬（萱＝母親，114-1-34）。<br>• <strong>誇文章文采</strong>：「含英咀華」、「揚葩振藻」、「繡虎雕龍」。<br>• <strong>誇賢才／政治開明</strong>：「<strong>鳳振高岡</strong>」（《詩經》典故，與前三者用途不同！115-1-34）。",
              },
              {
                title: "干支歲次推算公式 &amp; 行業對聯",
                body: "• <strong>歲次算法</strong>：12 生肖（地支）每 12 年輪一次；10 天干每 10 年輪一次。12 ÷ 10 餘 <strong>2</strong>，所以下一個同生肖年份，<strong>天干往後數 2 位，地支不變</strong>！<br>例：今年「丙午」（馬）→ 丙(+2)＝丁→<strong>戊</strong> → 下個馬年是「<strong>戊午</strong>」（115-1-28）。<br>• <strong>行業對聯</strong>：「大塊能相假，名山不獨藏」講藏書著書＝<strong>出版業／書店</strong>（115-1-32）。",
              },
            ],
          },
        ],
      },
      {
        heading: "3.4 必讀古文經典、文人意象與臺語俗諺",
        lead: "《禮記‧學記》是師培考試最愛引用的教育經典，幾乎必看！",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "《禮記‧學記》高頻字義",
                body: "• 「凡學之道，<strong>嚴師</strong>為難」：嚴＝<strong>尊敬</strong>（114-1-26）。<br>• 「善學者，師逸而功倍，又從而<strong>庸</strong>之」：庸＝<strong>歸功</strong>（感謝老師之功勞，114-1-24）。<br>• 「教學相長」、「玉不琢，不成器」。",
              },
              {
                title: "古典韻文與詩人意象配對",
                body: "• <strong>蘇軾〈赤壁賦〉</strong>：「其聲嗚嗚然，如怨如慕…舞幽壑之潛蛟」主要在摹寫<strong>洞簫聲音</strong>的感染力（115-1-35）。<br>• <strong>范仲淹〈岳陽樓記〉</strong>：「沙鷗翔集，錦鱗游泳，岸芷汀蘭」呈現<strong>動靜交錯</strong>的寫景（115-1-30）。<br>• <strong>杜甫</strong>＝成都浣花「<strong>草堂</strong>」、「安得廣廈千萬間」（115-1-31）；<strong>謝道韞</strong>＝「<strong>詠絮之才</strong>」（讚美女子才思敏捷，114-1-28）。",
              },
              {
                title: "臺灣閩南語俗諺考點",
                body: "• 「膨風水蛙刣無肉」＝虛有其表、只會吹牛。<br>• 「<strong>六月芥菜</strong>（假有心）」＝「芥菜」與「假有心」諧音雙關，比喻<strong>虛情假意</strong>（114-1-33）。",
              },
              {
                title: "語氣助詞「乎、哉、焉、歟」",
                body: "「先生不羞，乃有意欲為收責於薛<strong>乎</strong>？」（《戰國策‧馮諼客孟嘗君》）詢問對方「難道有意去收債嗎？」是真實<strong>疑問句</strong>；「嘻，異哉！」則是感嘆句（114-1-32）。",
              },
            ],
          },
        ],
      },
    ],
    flashcards: [
      { q: "「ㄕ」與「ㄖ」發音時最大的語音學差異是什麼？", a: "清濁音差異（發「ㄖ」時聲帶振動，發「ㄕ」時不振動）。" },
      { q: "「天時不如地利，地利不如人和」同時用了哪兩種修辭？", a: "頂真 ＋ 層遞。" },
      { q: "今年歲次「丙午」（馬年），下一個馬年的歲次是什麼？", a: "戊午（地支不變，天干丙往後數 2 位：丙→丁→戊）。" },
      { q: "父親八十大壽適合送哪句題辭：「椿庭日永」還是「慶衍萱疇」？", a: "椿庭日永（椿＝父，萱＝母）。" },
      { q: "閩南語俗諺「六月芥菜」的意思是什麼？", a: "假有心（虛情假意）。" },
    ],
    references: [
      { name: "教育部《國語辭典簡編本》（免費線上版）", url: "https://dict.concised.moe.edu.tw/", desc: "查詢一字多音審訂表、成語用字與字義辨析最權威免費工具。" },
      { name: "高中學測 15 篇核心古文複習", url: "", desc: "重點溫習〈赤壁賦〉、〈岳陽樓記〉、〈師說〉、〈勸學〉與《禮記‧學記》重要字義。" },
    ],
  },
  {
    id: "step4",
    num: "4",
    shortTitle: "國小數學",
    title: "國小教程數學完全攻略（第 2 卷 15 題 · 佔 30 分）",
    readTime: "約 15 分鐘",
    weightNote: "第 2 卷考國中會考範圍，只有 15 題但每題 2 分佔總分 30%！把幾何、因倍數、函數對稱軸與盒狀圖弄懂就能搶下高分。",
    illustration: "assets/illustrations/step4_math.jpg",
    illustrationAlt: "國小教程數學幾何與統計圖解插圖",
    quizLabel: "做 5 題驗收步驟 4（數學）",
    quizFilter: { subject: "數學", topic: "ALL" },
    feynmanPrompt: "試著自己畫出「人眼看竹竿頂與電線杆頂重疊」的三角形，想一想為什麼要先扣掉眼睛離地高度 1.6 公尺？",
    mnemonic: "數學四大秒殺公式：① gcd(<i>a</i>, <i>b</i>)<sup>2</sup> 必整除 <i>a</i> × <i>b</i>；② 二次函數對稱軸 <i>x</i> = (<i>x</i><sub>1</sub> + <i>x</i><sub>2</sub>) / 2；③ 平行線＋角平分線＝等腰三角形；④ <i>n</i> 角柱 3<i>n</i> 邊、<i>n</i> 角錐 2<i>n</i> 邊。",
    sections: [
      {
        heading: "4.1 幾何與圖形（第 2 卷出題比例最高！）",
        lead: "近五年數學 75 題中有 25 題（1/3）都是幾何！學會看輔助線與對應比例，就能解開大部分題目。",
        blocks: [
          {
            type: "svg",
            caption: "圖 4-1：相似三角形竹竿測高（左）與等腰直角三角形 K 型全等（右）",
            svg: `<svg viewBox="0 0 660 215" class="concept-svg" role="img" aria-label="數學幾何相似三角形與K型全等圖解">
              <rect x="10" y="10" width="320" height="195" rx="12" fill="#f8f6f0" stroke="#ddd6c7"/>
              <text x="170" y="32" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f5c5e">1. 竹竿測高（先扣眼睛高度！）</text>
              <line x1="35" y1="172" x2="310" y2="172" stroke="#526364" stroke-width="2"/>
              <line x1="65" y1="172" x2="65" y2="132" stroke="#0f5c5e" stroke-width="3"/>
              <circle cx="65" cy="126" r="6" fill="#0f5c5e"/>
              <line x1="150" y1="172" x2="150" y2="108" stroke="#b45309" stroke-width="4"/>
              <line x1="275" y1="172" x2="275" y2="66" stroke="#172526" stroke-width="5"/>
              <line x1="65" y1="126" x2="275" y2="66" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="5 3"/>
              <line x1="65" y1="126" x2="275" y2="126" stroke="#0f5c5e" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="52" y="156" font-size="10.5" fill="#0f5c5e">1.6m</text>
              <text x="150" y="188" text-anchor="middle" font-size="10.5" fill="#b45309">竹竿 2m</text>
              <text x="275" y="188" text-anchor="middle" font-size="10.5" fill="#172526">電線杆 ?</text>
              <text x="108" y="139" text-anchor="middle" font-size="10" fill="#526364">2m</text>
              <text x="212" y="139" text-anchor="middle" font-size="10" fill="#526364">3m</text>
              <text x="170" y="54" text-anchor="middle" font-size="11" fill="#b91c1c">(2−1.6) : (杆高−1.6) = 2 : (2+3)</text>

              <rect x="342" y="10" width="308" height="195" rx="12" fill="#f8f6f0" stroke="#ddd6c7"/>
              <text x="496" y="32" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f5c5e">2. K 型全等（115-2-06）</text>
              <line x1="365" y1="158" x2="625" y2="158" stroke="#526364" stroke-width="2"/>
              <polygon points="495,158 430,86 575,66" fill="#ccfbf1" fill-opacity="0.65" stroke="#0f5c5e" stroke-width="2.5"/>
              <line x1="430" y1="86" x2="430" y2="158" stroke="#b45309" stroke-width="2" stroke-dasharray="4 3"/>
              <line x1="575" y1="66" x2="575" y2="158" stroke="#b45309" stroke-width="2" stroke-dasharray="4 3"/>
              <text x="495" y="174" text-anchor="middle" font-size="11" fill="#172526">A（直角頂點）</text>
              <text x="424" y="174" text-anchor="middle" font-size="11" fill="#b45309">D (AD=4)</text>
              <text x="575" y="174" text-anchor="middle" font-size="11" fill="#b45309">E (AE=5)</text>
              <text x="496" y="194" text-anchor="middle" font-size="11" fill="#526364">△ABD ≅ △CAE ⇒ AB = √(4²+5²) = √41，BC = √82</text>
            </svg>`,
          },
          {
            type: "table",
            headers: ["幾何定理／立體圖形", "核心性質", "真題應用"],
            rows: [
              ["<strong>角平分線＋平行線</strong>", "平行線內錯角相等 ＋ 角平分線兩角相等 → 必產生「<strong>等腰三角形</strong>」（兩腰相等）。", "115-2-14：DE // BC 且 CD 平分 ∠ACB → DE ＝ EC；再用 △ADE ~ △ABC 比例解出 DE ＝ 40/9。"],
              ["<strong>圓的垂徑與弧度</strong>", "① 弦心距垂直平分弦，搭半徑用畢氏定理。<br>② 平行線所夾兩弧度數相等。<br>③ 弧長＝半徑 × 圓心角弧度（<i>ℓ</i> = <i>rθ</i>）。", "115-2-09：半徑 5、弦心距求法；113-2-09：弧長加弦長求弧度。"],
              ["<strong>角柱與角錐</strong>", "• <strong><i>n</i> 角柱</strong>：頂點 2<i>n</i>、邊 <strong>3<i>n</i></strong>、面 <i>n</i>+2<br>• <strong><i>n</i> 角錐</strong>：頂點 <i>n</i>+1、邊 <strong>2<i>n</i></strong>、面 <i>n</i>+1", "114-2-08：角柱邊＋面＝4<i>n</i>+2（必偶數）；角錐邊＋面＝3<i>n</i>+1（隨 <i>n</i> 奇偶而定）。"],
            ],
          },
        ],
      },
      {
        heading: "4.2 數與量、因倍數與連消級數",
        lead: "這類題型只要記住關鍵拆解技巧，30 秒就能算完，不需要暴力硬算。",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "質因數乘積與最大公因數（115-2-13）",
                body: "<strong>題型</strong>：已知正整數 <i>a</i> × <i>b</i> = 2<sup>5</sup> × 3<sup>2</sup> × 5，問何者「不可能」是 gcd(<i>a</i>, <i>b</i>)？<br><strong>解法</strong>：令 <i>d</i> = gcd(<i>a</i>, <i>b</i>)，因 <i>a</i> 和 <i>b</i> 皆為 <i>d</i> 的倍數，故 <i>a</i> × <i>b</i> 必為 <strong><i>d</i><sup>2</sup> 的倍數</strong>！把質因數次方除以 2 取整數，<i>d</i> 最多只能含 2<sup>2</sup> × 3<sup>1</sup>，故 <i>d</i> 可為 1, 2, 3, 4, 6, 12，<strong>不可能為 8（= 2<sup>3</sup>，平方變 2<sup>6</sup> 超過 2<sup>5</sup>）</strong>。",
              },
              {
                title: "分數連加對消技巧（113-2-05、114-2-12）",
                body: "<strong>題型</strong>：求 1/1 + 1/(1+2) + 1/(1+2+3) + … + 1/(1+2+…+30)。<br><strong>解法</strong>：第 <i>k</i> 項分母為梯形公式 <i>k</i>(<i>k</i>+1)/2，取倒數變成 2 / [<i>k</i>(<i>k</i>+1)] = <strong>2 × (1/<i>k</i> − 1/(<i>k</i>+1))</strong>！全部展開前後項互相對消，最後只剩 2 × (1 − 1/31) = <strong>60/31</strong>。",
              },
            ],
          },
        ],
      },
      {
        heading: "4.3 函數圖形與統計盒狀圖",
        lead: "一次函數看斜率與截距、二次函數看對稱軸、盒狀圖把人數切成 4 等份。",
        blocks: [
          {
            type: "svg",
            caption: "圖 4-2：盒狀圖四分位數判讀（以 115-2-05 全班 36 人為例）",
            svg: `<svg viewBox="0 0 640 155" class="concept-svg" role="img" aria-label="盒狀圖四分位數圖解">
              <line x1="50" y1="70" x2="590" y2="70" stroke="#526364" stroke-width="2"/>
              <line x1="80" y1="52" x2="80" y2="88" stroke="#172526" stroke-width="3"/>
              <line x1="560" y1="52" x2="560" y2="88" stroke="#172526" stroke-width="3"/>
              <rect x="200" y="42" width="240" height="56" rx="4" fill="#ccfbf1" stroke="#0f5c5e" stroke-width="2.5"/>
              <line x1="330" y1="42" x2="330" y2="98" stroke="#b45309" stroke-width="3"/>
              <text x="80" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#172526">最小值</text>
              <text x="200" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f5c5e">Q₁ (第25%)</text>
              <text x="330" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">Q₂ 中位數</text>
              <text x="440" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f5c5e">Q₃ (第75%)</text>
              <text x="560" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#172526">最大值</text>
              <text x="140" y="28" text-anchor="middle" font-size="11" fill="#526364">25% (約9人)</text>
              <text x="265" y="28" text-anchor="middle" font-size="11" fill="#0f5c5e">25% (第10–18名)</text>
              <text x="385" y="28" text-anchor="middle" font-size="11" fill="#b45309">25% (第19–27名)</text>
              <text x="500" y="28" text-anchor="middle" font-size="11" fill="#526364">25% (最高9人)</text>
              <text x="320" y="142" text-anchor="middle" font-size="11.5" fill="#526364">盒身寬度 = Q₃ − Q₁ = 四分位距 (IQR)，代表中間 50% 資料的分散程度（111-2-10）</text>
            </svg>`,
          },
          {
            type: "callout",
            tone: "tip",
            title: "一次函數與二次函數秒解心法",
            body: "• <strong>一次函數 <i>y</i> = <i>ax</i> + <i>b</i></strong>：<i>a</i> &gt; 0 直線往右上傾斜（<i>a</i> 越大越陡），<i>b</i> 為直線與 <i>y</i> 軸交點高度（截距）。若 <i>a</i> &gt; <i>b</i> &gt; 0，則 <i>y</i> = <i>ax</i> + <i>b</i> 較陡且 <i>y</i> 截距較低（112-2-05）。<br>• <strong>二次函數對稱軸</strong>：看到兩根交點式 <i>y</i> = <i>b</i>(<i>x</i> − <i>x</i><sub>1</sub>)(<i>x</i> − <i>x</i><sub>2</sub>)，不用展開！直接取兩根平均 <strong><i>x</i> = (<i>x</i><sub>1</sub> + <i>x</i><sub>2</sub>) / 2</strong> 就是對稱軸。例：(<i>x</i>+1)(<i>x</i>−7) 對稱軸 <i>x</i>=3，(<i>x</i>+1)(<i>x</i>−15) 對稱軸 <i>x</i>=7，把後者<strong>向左平移 4 單位</strong>就會重疊（115-2-12）。",
          },
        ],
      },
    ],
    flashcards: [
      { q: "如果 a × b = 2⁵ × 3² × 5，為什麼最大公因數不可能是 8？", a: "因為 d = gcd(a,b) 的平方 d² 必須整除 a × b，8² = 2⁶ 超過 2⁵ 了。" },
      { q: "三角形問題中，看到「平行線」加上「角平分線」，會立刻出現什麼圖形？", a: "等腰三角形（因內錯角相等＋角平分線使兩底角相等）。" },
      { q: "盒狀圖的「盒子寬度 (Q₃ − Q₁)」稱為什麼？代表什麼意思？", a: "四分位距 (IQR)，代表成績位於中間 50% 的資料分散程度。" },
      { q: "二次函數 y = b(x + 1)(x − 15) 的對稱軸方程式為何？", a: "x = (−1 + 15) ÷ 2 = 7。" },
    ],
    references: [
      { name: "國中教育會考歷屆數學試題（臺師大心測中心）", url: "https://cap.rcpet.edu.tw/", desc: "第 2 卷命題範圍完全對標國中會考，考前可挑會考選擇題 1–20 題維持手感。" },
      { name: "均一教育平台－國中數學總複習", url: "https://www.junyiacademy.org/", desc: "免費中文影音教學，若「相似三角形」「盒狀圖」「二次函數」忘記了，看 10 分鐘影片馬上恢復記憶。" },
    ],
  },
  {
    id: "step5",
    num: "5",
    shortTitle: "學習法與模考",
    title: "科學學習法、備考計畫與國小教程全真模擬考",
    readTime: "約 8 分鐘",
    weightNote: "讀完前 4 步不是結束，透過「主動回憶＋間隔重複＋全真模擬考」把分數穩穩留在腦袋裡！",
    illustration: "",
    illustrationAlt: "",
    quizLabel: "開始 115 學年度國小教程全套模擬（50 題 · 100 分）",
    quizFilter: null,
    feynmanPrompt: "恭喜讀到最後一步！試著用下面的「14 天備考節奏」排進你的行事曆，現在就挑戰一份 115 學年度完整 50 題模擬考吧！",
    mnemonic: "不要一直重複「重讀」筆記！研究顯示「<strong>主動回憶測驗 ＋ 隔天重練錯題</strong>」的記憶保留效果比單純畫螢光筆高出 2 倍以上。",
    sections: [
      {
        heading: "5.1 怎麼運用科學學習法準備南大國小教程？",
        lead: "這套網頁把四種認知心理學最有效的學習法做進工具裡，建議照這樣操作：",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "① 費曼學習法（Feynman Technique）",
                body: "<strong>怎麼做</strong>：每讀完一個步驟，試著閉上眼睛，假裝眼前有一位非教育科系的同學，用最白話的一兩句話把「垂直公平」「負增強」「頂真層遞」解釋給他聽。講到卡住的地方，就代表你還需要回頭看一次該段詳解！",
              },
              {
                title: "② 主動回憶（Active Recall）",
                body: "<strong>怎麼做</strong>：與其重複把重點看 5 遍，不如看 1 遍後立刻打開本頁每一步底部的「<strong>翻卡自測</strong>」或點「<strong>做 5 題驗收</strong>」。大腦費力把答案想出來的過程，才是真正強化長期記憶的關鍵。",
              },
              {
                title: "③ 間隔重複（Spaced Repetition · 1-3-7 法則）",
                body: "<strong>怎麼做</strong>：不要一天把 250 題全部刷完。<br>• <strong>第 1–2 天</strong>：讀完步驟 1（法規）＋步驟 2（教心）並各做 5 題。<br>• <strong>第 3–4 天</strong>：讀步驟 3（國語文）＋步驟 4（數學），同時回頭去「3. 題庫與錯題」重練前兩天錯過的題目。<br>• <strong>第 7 天以後</strong>：做完 115、114、113 學年度全真 50 題模擬考，考前專門清空錯題本。",
              },
              {
                title: "④ 番茄鐘專注節奏（Pomodoro）",
                body: "<strong>怎麼做</strong>：頁面右上角已內建「<strong>25 分鐘專注計時器</strong>」。每次按下開始，只專心讀完一個步驟並完成 5 題小驗收，休息 5 分鐘再進行下一步，學習零壓力、不容易半途而廢！",
              },
            ],
          },
        ],
      },
      {
        heading: "5.2 國立臺南大學官方參考書目與免費進修資源總整理",
        lead: "如果你準備時間充足，想針對特定弱科進一步翻書或查官方文件，以下是南大師培中心公告的標準書單與免費線上資源：",
        blocks: [
          {
            type: "table",
            headers: ["資源／書目名稱", "適用科目", "用途說明"],
            rows: [
              ["<strong>國立臺南大學師資培育中心－學程甄試專區</strong>", "全科官方資訊", "下載最新學年度甄試簡章、說明會簡報、官方原始試題 PDF 與試題疑義公告。"],
              ["<strong>吳明隆、陳國泰（2023）。《教育法規重點精要》</strong>", "教育理念（法規）", "南大官方指定書目，完整整理各條文比較表（五南圖書）。"],
              ["<strong>吳清山（2023）。《教育概論》</strong>", "教育理念（概論）", "南大官方指定書目，掌握教育哲學、社會學、行政與課程大架構（五南圖書）。"],
              ["<strong>Robert E. Slavin（2021）《教育心理學》/ 吳俊憲《圖解教育心理學》</strong>", "教育理念（心理）", "南大官方指定書目；零基礎特別推薦先翻《圖解教育心理學》（2 版，五南）。"],
              ["<strong>全國法規資料庫 / 國家教育研究院課綱專區</strong>", "教育法規與 108 課綱", "免費查詢最新修正條文，確認條文是否有近期修法異動。"],
              ["<strong>國中教育會考歷屆試題 / 均一教育平台</strong>", "第 2 卷數學", "免費補充國中幾何、函數、統計基礎觀念與影音解題。"],
            ],
          },
        ],
      },
    ],
    flashcards: [
      { q: "國小教程筆試合計有幾題？第 1 卷與第 2 卷各佔幾分？", a: "共 50 題選擇題、滿分 100 分。第 1 卷 35 題佔 70 分（教育 40＋國語文 30）；第 2 卷數學 15 題佔 30 分。" },
      { q: "遇到會考級數學或教育心理學寫錯的題目，考前最有效率的做法是什麼？", a: "善用「3. 題庫與錯題」的錯題本，以間隔重複（第 1、3、7 天）反覆重練錯題，直到徹底搞懂為止。" },
    ],
    references: [
      { name: "國立臺南大學師資培育中心－學程甄試試題與簡章", url: "https://phpweb4.nutn.edu.tw/cte/teaching13.html", desc: "官方原始 PDF 與歷年參考書目公告位置。" },
    ],
  },
];
