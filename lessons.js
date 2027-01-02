window.NUTN_LESSONS = [
  {
    id: "step1",
    num: "1",
    shortTitle: "教育法規",
    title: "教育法規與制度完整精讀（第 1 卷 CP 值最高！）",
    readTime: "約 18 分鐘",
    weightNote: "第 1 卷教育理念 20 題（40 分）中，教育法規與課綱常佔 9～11 題（近 50%）。本章除了歷屆考點，更補齊所有「水平 vs. 垂直公平」、「各類特教計畫」、「實驗教育三法」等完整對照組，避免下次考出鄰近概念時失分！",
    illustration: "assets/illustrations/step1_law.jpg",
    illustrationAlt: "教育法規與學生權益保護傘插圖",
    quizLabel: "做 5 題驗收步驟 1（教育法規）",
    quizFilter: { subject: "教育理念與實務", topic: "教育法規與政策" },
    feynmanPrompt: "試著用白話回答：① 什麼是「水平公平」與「垂直公平」？為什麼發給偏鄉學校較多經費反而才叫真公平？② 如果身心障礙學生用 IEP，那資賦優異與學前嬰幼兒分別用什麼計畫？",
    mnemonic: "法規四大口訣：① 核心素養「<strong>自溝社</strong>」；② 學生四權「<strong>學受身人</strong>」；③ 特教計畫「<strong>身 IEP、資 IGP、幼 IFSP、轉 ITP</strong>」；④ 水平＝<strong>起點一樣給一樣</strong>，垂直＝<strong>弱勢多給一點</strong>。",
    sections: [
      {
        heading: "1.1 《教育基本法》與教育機會公平完整光譜",
        lead: "考古題曾考過「垂直公平」，但整個教育公平與機會均等體系包含<strong>水平公平、垂直公平、教育機會均等三階段</strong>，一次讀通才能應付所有變形考題！",
        blocks: [
          {
            type: "table",
            headers: ["公平與機會均等概念", "核心定義（完整對照）", "學校實務舉例與命題陷阱"],
            rows: [
              ["<strong>水平公平<br>(Horizontal Equity)</strong>", "條件相同者給予「相同」的對待，確保人人享有平等的基本起點與資源。", "例：國民義務教育免學費、常態編班、每位學生基本生均經費相同。（注意：下次考題若描述「不管地區或家庭背景，每人分配相同基本資源」，就要選<strong>水平公平</strong>！）"],
              ["<strong>垂直公平<br>(Vertical Equity)</strong>", "起點或條件不同者給予「差異化」對待；對弱勢者給予更多補助，又稱「<strong>積極性差別待遇</strong>」（呼應羅爾斯 Rawls 正義論的「差異原則」）。", "例：《教育基本法》第 4 條對原住民、身心障礙、偏遠地區及經濟文化弱勢給予特別資源與經費補助（<strong>教育優先區</strong>）。<span class='ref-tag'>111-1-17 · 115-1-01</span>"],
              ["<strong>教育機會均等三大階段</strong>", "① <strong>入學機會均等</strong>（不因性別、階級被拒於校門外）<br>② <strong>教育過程均等</strong>（校內師資、設備、常態編班）<br>③ <strong>教育結果（成就）相對均等</strong>（補救教學拉近學習落差）", "早期重視「入學」均等，現代更強調「過程」與「結果」均等，故推動學習扶助與多元文化課程（111-1-18）。"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "教育權主體 vs. 學生四權 vs. 教師專業自主",
                body: "• <strong>教育權主體</strong>：第 2 條明定「<strong>人民</strong>」為教育權之主體（不是國家、教師或學校！114-1-11）。<br>• <strong>學生四大權利</strong>：第 8 條保障國教階段學生「<strong>學習權、受教育權、身體自主權、人格發展權</strong>」（陷阱選項常混入「專業成長權」→ 那是教師的！115-1-15）。<br>• <strong>教師權利</strong>：第 8 條明定教師之「<strong>專業自主</strong>」應予以尊重（113-1-14、115-1-12）。",
              },
              {
                title: "禁止體罰反霸凌 &amp; 實驗教育三法完整對照",
                body: "• <strong>反體罰與霸凌</strong>：《教育基本法》第 8 條明定不受任何<strong>體罰及霸凌</strong>侵害（113-1-03、114-1-18、115-1-06）；《校園霸凌防制準則》即由該法授權訂定（114-1-10）。<br>• <strong>實驗教育三種型態完整比較</strong>：<br>1. <strong>學校型態</strong>：整所學校依特定教育理念辦學。<br>2. <strong>非學校型態（個人在家自學／團體／機構）</strong>：想參加實驗教育又<strong>保留原校學籍</strong>，選這類（112-1-18）。<br>3. <strong>委託私人辦理（公辦民營）</strong>：公立學校委託民間團體經營。",
              },
            ],
          },
        ],
      },
      {
        heading: "1.2 《十二年國民基本教育課程綱要總綱》（108 課綱）完整架構",
        lead: "讀 108 課綱不能只背「自溝社」，還要一併掌握<strong>四大學習階段、部定 vs. 校訂課程、英語文起始年級</strong>與<strong>19 項法定議題</strong>。",
        blocks: [
          {
            type: "table",
            headers: ["核心素養三大面向", "九大項目（完整條列）", "常見考題陷阱"],
            rows: [
              ["<strong>A. 自主行動</strong>", "A1 身心素質與自我精進、A2 系統思考與解決問題、A3 規劃執行與創新應變", "強調個人主動學習、批判思考與問題解決"],
              ["<strong>B. 溝通互動</strong>", "B1 符號運用與溝通表達、B2 科技資訊與媒體素養、B3 藝術涵養與美感素養", "涵蓋語文、數學符號、數位科技與美感"],
              ["<strong>C. 社會參與</strong>", "C1 道德實踐與公民意識、C2 人際關係與團隊合作、C3 多元文化與國際理解", "「道德實踐」包在 C1 裡，<strong>沒有</strong>獨立叫「倫理道德」的面向！（114-1-20、115-1-17）"],
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "學習階段、部定課程 vs. 校訂課程、以及英語文起始年級",
            body: "• <strong>學習階段（共五階段，國中小佔前四階段）</strong>：第一階段（國小 1–2 年級）、第二階段（國小 3–4 年級）、第三階段（國小 5–6 年級）、第四階段（國中 7–9 年級）、第五階段（高中 10–12 年級）。<br>• <strong>部定課程（中央教育部統一規劃）</strong>：養成基本學力（115-1-11）。國小共有 <strong>8 大領域</strong>（語文、數學、社會、自然科學、藝術、綜合活動、健康與體育；注意<strong>低年級將社會、自然、藝術統整為「生活課程」</strong>，且<strong>本土語文／新住民語文屬於部定語文領域，不是校訂課程！</strong> 112-1-20、113-1-02）。<br>• <strong>英語文起始年級</strong>：英語文自<strong>第二學習階段（國小 3 年級）</strong>起列入部定課程（114-1-07）。<br>• <strong>校訂課程（彈性學習課程，各校發展）</strong>：分為四類—① 統整性主題/專題/議題探究課程、② 社團活動與技藝課程、③ 特殊需求領域課程、④ 其他類課程（含本土語文/新住民語文社團、服務學習等，111-1-15）。",
          },
          {
            type: "callout",
            tone: "note",
            title: "延伸必看：108 課綱總綱「19 項法定議題」完整清單（防干擾選項！）",
            body: "總綱表列 19 項議題：<strong>性別平等、人權、環境、海洋、品德、生命、法治、科技、資訊、能源、安全、防災、家庭教育、生涯規劃、多元文化、閱讀素養、戶外教育、國際教育、原住民族教育</strong>。（考古題 114-1-01 曾以「<strong>食農教育</strong>」作為非 19 項之干擾選項；另注意像「金融理財」、「交通安全」雖有單行計畫，但總綱 19 項寫的是「安全教育」，選題時要認清精確名稱！）",
          },
        ],
      },
      {
        heading: "1.3 《學生輔導法》、《性平法》與《特殊教育法》四大計畫",
        lead: "校園三大保護網—輔導三級分工、性平法通報與紀念日、以及特教四大個別計畫一次對照記憶。",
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
            type: "table",
            headers: ["《特殊教育法》四大計畫", "英文簡稱", "適用對象（完整對照）"],
            rows: [
              ["<strong>個別化教育計畫</strong>", "<strong>IEP</strong>", "<strong>身心障礙學生</strong>（國小入學後最常考！114-1-16）"],
              ["<strong>個別輔導計畫</strong>", "<strong>IGP</strong>", "<strong>資賦優異學生</strong>（含獨立研究、加速或充實輔導）"],
              ["<strong>個別化家庭服務計畫</strong>", "<strong>IFSP</strong>", "<strong>0–6 歲學前發展遲緩嬰幼兒及其家庭</strong>（強調家庭支持與早療）"],
              ["<strong>個別化轉銜計畫</strong>", "<strong>ITP</strong>", "跨越教育階段（如幼小銜接、國小升國中、高中畢業轉就業）之特教生"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "《性別平等教育法》三種行為與政策措施",
                body: "• <strong>三類事件區辨</strong>：① <strong>性侵害</strong>（涉刑法強制性交、猥褻）；② <strong>性騷擾</strong>（性意味言詞/行為侵犯尊嚴）；③ <strong>性霸凌</strong>（針對<strong>性別特徵、性別特質、性傾向或性別認同</strong>貶抑攻擊且非屬性騷擾，115-1-18）。<br>• <strong>關鍵措施與數字</strong>：每年 <strong>4 月 20 日</strong>為「性別平等教育日」；推動友善提供<strong>多元生理用品</strong>；疑似校園性別事件應於 <strong>24 小時內通報</strong>（非 36 小時！114-1-08）；國中小每學期至少 <strong>4 小時</strong>性平課程（113-1-11）。",
              },
              {
                title: "輔導管教一般措施 vs. 國小獎懲準則",
                body: "• <strong>《教師輔導與管教學生辦法注意事項》一般管教限制</strong>：可口頭道歉或書面自省；站立反省每次不得超過 1 堂課、每日累計不得超過 <strong>2 小時</strong>（考題寫 1 小時是錯的！114-1-12）；在教學場所一隅暫時隔離以 <strong>2 堂課</strong>為限。<br>• <strong>《國民小學及國民中學學生獎懲準則》</strong>：國小<strong>沒有</strong>書面警告、小過、大過等處分（115-1-13）。",
              },
            ],
          },
        ],
      },
      {
        heading: "1.4 教師身分、學校重要委員會與行政必背數字",
        lead: "把「誰跟誰很容易搞混」的教師身分、學校委員會代表比例、以及法規數字全部放進這兩張總表！",
        blocks: [
          {
            type: "table",
            headers: ["身分／委員會", "完整規定與對照", "考點與陷阱"],
            rows: [
              ["<strong>兼任 vs. 代課 vs. 代理教師</strong>", "• 兼任：以部分時間擔任編制內教師之教學工作。<br>• <strong>代課</strong>：以<strong>部分時間</strong>擔任編制內教師因差假所遺課務。<br>• <strong>代理</strong>：以<strong>全部時間</strong>擔任編制內教師因差假或出缺所遺課務。", "題目看到「部分時間＋所遺課務」＝<strong>代課教師</strong>（115-1-19）；「全部時間」＝代理教師。"],
              ["<strong>《教師法》權利 vs. 義務</strong>", "• <strong>權利</strong>：待遇與福利保險、參加在職進修研究、對校務提出興革意見、提起申訴及訴訟、參與教師組織。<br>• <strong>義務</strong>：遵守聘約、積極維護學生受教權益、實施輔導管教、嚴守職分維護校譽。", "遵守聘約是「義務」，不是權利（115-1-16）；教師法未強制規定「必須進行家庭訪問」（113-1-17、114-1-14）。"],
              ["<strong>校事會議 vs. 學生申訴評議委員會</strong>", "• <strong>校事會議</strong>（處理涉體罰/霸凌/不適任教師）：含校長、外聘學者專家、教師會/未兼行政教師代表、家長會代表（<strong>不含學生代表</strong>）。<br>• <strong>學生申評會</strong>（處理學生不服懲處或權益申訴）：家長代表比例<strong>不得少於 1/5</strong>。", "校事會議無學生代表（112-1-19、115-1-09）；學生申評會家長代表 ≥ <strong>1/5</strong>（113-1-15）。"],
              ["<strong>《師資培育法》＆ 常態編班</strong>", "• 師培中心甄選資格：<strong>大學二年級以上</strong>及碩、博士班在校生（大一新生除外）。<br>• 國小編班方式：<strong>S 型排列、電腦亂數、公開抽籤</strong>等常態編班。", "不可依成績或能力編班（113-1-19）；師培甄選不含大一（114-1-17）。"],
            ],
          },
          {
            type: "table",
            headers: ["必考數字", "對應法規項目", "出題年度"],
            rows: [
              ["<strong>29 人</strong>", "國小每班學生人數編制原則", "113-1-20"],
              ["<strong>至多 2 次</strong>", "國小定期評量中「紙筆測驗」每學期至多次數（含低年級亦同）", "113-1-13 · 114-1-13"],
              ["<strong>4 小時</strong>", "國中小每學期至少實施性別平等教育課程或活動時數", "113-1-11"],
              ["<strong>24 小時</strong>", "疑似校園霸凌事件／疑似校園性別事件，學校向主管機關通報最遲時限", "113-1-16 · 114-1-08"],
              ["<strong>6 年</strong>", "偏遠地區公費生分發聘任後，至少須實際服務滿 6 年始得申請介聘", "113-1-18"],
            ],
          },
        ],
      },
    ],
    flashcards: [
      { q: "「水平公平」與「垂直公平（積極性差別待遇）」有何不同？", a: "水平公平＝相同條件者給予相同對待（人人基本相同）；垂直公平＝起點不同者給予差異對待，對弱勢多給資源以達實質均等。" },
      { q: "《教育基本法》中，「教育權的主體」是誰？學生哪 4 項權利受保障？", a: "教育權主體是「人民」；學生四大權利為「學習權、受教育權、身體自主權、人格發展權」（不含專業成長權）。" },
      { q: "英語文自 108 課綱第幾學習階段（幾年級）開始列入部定課程？", a: "第二學習階段（國小三年級）。本土語文／新住民語文則從小一即屬部定語文領域。" },
      { q: "特教四大計畫 IEP、IGP、IFSP、ITP 分別給誰用？", a: "IEP＝身心障礙學生；IGP＝資賦優異學生；IFSP＝0–6歲學前發展遲緩嬰幼兒家庭；ITP＝轉銜階段學生。" },
      { q: "校事會議不需要哪一種代表？學生申評會家長代表比例不得少於多少？", a: "校事會議不必有「學生代表」；學生申訴評議委員會的家長代表不得少於 1/5。" },
      { q: "《教師輔導與管教辦法》中，站立反省每日累計上限與教室一隅隔離上限分別是多少？", a: "站立反省每日累計不得超過 2 小時（每次不超過 1 堂課）；暫時保持距離以 2 堂課為限。" },
      { q: "108 課綱國小部定八大領域包含「科技領域」嗎？核心素養三大面向是什麼？", a: "國小不含「科技領域」（國中起才列部定）；核心素養三大面向為「自主行動、溝通互動、社會參與」。" },
      { q: "依《教師法》，「擔任導師」與「遵守聘約」屬於教師的權利還是義務？", a: "兩者皆屬教師「義務」，不是權利（常見考題陷阱：問以下何者非教師權利）。" },
      { q: "依《性平法》與《校園霸凌防制準則》，學校知悉疑似事件須在幾小時內通報？國小性平課程每學期至少幾小時？", a: "皆須於 24 小時內通報；國小每學期性平教育課程或活動至少 4 小時，且每年 4/20 為性別平等教育日。" },
      { q: "國小低年級（一、二年級）每學期定期評量紙筆測驗至多幾次？國小每班人數原則為幾人？", a: "低年級每學期至多 2 次（中高年級至多 3 次）；國小每班以 29 人為原則。" },
      { q: "家長想讓孩子參與實驗教育又想保留原國小學籍，應申請哪一種實驗教育？", a: "非學校型態實驗教育（個人／團體／機構皆可與原校合作設籍）。" },
      { q: "偏遠地區公費分發教師須實際服務至少幾年？《學生輔導法》中導師至少應執行哪一級輔導？", a: "偏遠公費教師須服務至少 6 年；國小導師依法至少須執行第一級「發展性輔導」。" },
    ],
    references: [
      { name: "全國法規資料庫（免費線上條文查詢）", url: "https://law.moj.gov.tw/", desc: "可查《教育基本法》、《教師法》、《學生輔導法》、《性平法》、《特教法》最新全文。" },
      { name: "教育部《十二年國民基本教育課程綱要總綱》", url: "https://www.naer.edu.tw/", desc: "國家教育研究院課綱專區，熟悉三大面向九大項目與 19 項法定議題。" },
      { name: "南大官方推薦書目：吳明隆、陳國泰（2023）", url: "", desc: "《教育法規重點精要》（五南圖書）— 本校師培中心指定參考書。" },
    ],
  },
  {
    id: "step2",
    num: "2",
    shortTitle: "教心哲學社會",
    title: "教育哲學、心理學、評量與社會學完整研讀",
    readTime: "約 20 分鐘",
    weightNote: "涵蓋第 1 卷其餘 9～11 題！我們把原本散落的考點補齊成「哲學四大思潮」、「學習理論三大學派」、「完整防衛機轉」、「Bourdieu 四種資本」與「評量／課程完整分類」，讀完才不會只見樹木不見森林！",
    illustration: "assets/illustrations/step2_psych.jpg",
    illustrationAlt: "教育心理學認知鷹架插圖",
    quizLabel: "做 5 題驗收步驟 2（教心與理論）",
    quizFilter: { subject: "教育理念與實務", topic: "教育心理學與發展" },
    feynmanPrompt: "試著口語比較兩組最常搞混的概念：①「常模參照評量」vs.「標準參照評量」有什麼差別？②「負增強」為什麼不是懲罰？",
    mnemonic: "五大必背組：① Peters 三規準「<strong>價認願</strong>」；② Bandura 觀察四階段「<strong>注保再動</strong>」；③ Bourdieu 四資本「<strong>經文社象</strong>」；④ 評量時機「<strong>安形診總</strong>」；⑤ Erikson 國小「<strong>勤奮 vs 自卑</strong>」。",
    sections: [
      {
        heading: "2.1 教育本質、規準與教育哲學思潮（完整架構）",
        lead: "先弄懂「什麼才算教育？」（Peters 三規準）與「各派哲學家如何看待老師和學生？」，哲學題就能用邏輯推出答案。",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Peters 教育三大規準 ＆ 知識論三標準",
                body: "• <strong>R. S. Peters 教育三規準</strong>：① <strong>合價值性</strong>（引導向善）；② <strong>合認知性</strong>（傳授真實有根據的知識，非洗腦灌輸）；③ <strong>合自願性</strong>（尊重學習者意願）。注意：<strong>沒有「合社會性」</strong>（111-1-04）。<br>• <strong>知識論判斷真偽三標準</strong>：① 外在經驗符合度（符應說）；② 內部邏輯一致性（融貫說）；③ 解決問題效用性（實用說）。「存在時代久遠性」不是標準（112-1-09）。",
              },
              {
                title: "Spranger 六種人格類型 ＆ 教育目的說",
                body: "• <strong>Spranger 文化價值六型</strong>：理論型（求<strong>真</strong>）、經濟型（求<strong>利</strong>）、審美型（求<strong>美</strong>）、<strong>社會型（重愛與善，最適合當教師！112-1-07）</strong>、政治型（權力）、宗教型（聖）。<br>• <strong>教育目的說對比</strong>：Spencer <strong>生活預備說</strong>（為未來成人生活做準備） vs. Dewey <strong>教育無目的說</strong>（教育即生長、教育即生活，教育本身之外無他目的，111-1-14）。",
              },
            ],
          },
          {
            type: "table",
            headers: ["四大教育哲學派別", "代表人物與核心主張", "教室裡的教師角色與處置"],
            rows: [
              ["<strong>理想主義 (Idealism)</strong>", "柏拉圖 (Plato)、康德；重視永恆真理、心靈修養與道德典範。", "教師是道德與知識的權威典範，重視經典閱讀與思辨。"],
              ["<strong>自然主義 (Naturalism)</strong>", "<strong>盧梭 (Rousseau)</strong>《愛彌兒》；主張「消極教育」，順應兒童天性與自然發展。", "「<strong>自然懲罰後果</strong>」：寒流不穿外套就讓他自行承受微涼感冒的後果，藉自然後果學習（112-1-06）。"],
              ["<strong>實用／進步主義 (Pragmatism)</strong>", "<strong>杜威 (John Dewey)</strong>；「做中學 (Learning by Doing)」、教育是民主生活的準備與經驗重組。", "教師不是單向灌輸者，而是民主討論中的<strong>鼓勵者與協助者</strong>（113-1-01）。"],
              ["<strong>存在主義 (Existentialism)</strong>", "沙特、布伯；重視個體獨特性、自由選擇與自我負責（存在先於本質）。", "強調師生「吾—汝」平等對話、尊重學生自主選擇與生命意義。"],
            ],
          },
        ],
      },
      {
        heading: "2.2 認知發展、學習三大學派與記憶系統",
        lead: "把皮亞傑、維高斯基、Ausubel、Bandura 與訊息處理論串起來：思考孩子怎麼「看懂世界、模仿別人、記進腦袋」。",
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
            headers: ["皮亞傑 4 大階段", "約略年齡", "關鍵特徵（完整記憶）"],
            rows: [
              ["<strong>感覺動作期</strong>", "0–2 歲", "透過感官動作認識世界；最重要成就是建立「<strong>物體恆存性</strong>」（看不見仍知存在，111-1-11）。"],
              ["<strong>前運思期</strong>", "2–7 歲", "能用符號語言，但有「自我中心主義」、直覺單向思考（不可逆）、尚無質量/體積保留概念。"],
              ["<strong>具體運思期</strong>", "7–11 歲（國小）", "具備「保留概念」、「可逆性」、「去集中化」、分類序列與「<strong>遞移推理</strong>」（若 A&gt;B 且 B&gt;C，則 A&gt;C，111-1-02）。"],
              ["<strong>形式運思期</strong>", "11 歲以上", "具備抽象思考、假設演繹推理、組合推理能力。"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "Ausubel 意義學習論 vs. Bruner 發現學習論",
                body: "• <strong>Ausubel 意義學習論</strong>：強調新知識必須與學生腦中的「<strong>先備知識／舊經驗</strong>」產生實質連結，教學前宜用「<strong>前導組織 (Advance Organizer)</strong>」搭橋（111-1-01）。<br>• <strong>Bruner 發現學習論</strong>：主張螺旋式課程，引導學生透過探究自己「發現」原理原則。",
              },
              {
                title: "Bandura 社會學習論（觀察學習）＆ 維高斯基私語",
                body: "• <strong>Bandura 觀察學習</strong>：人只要以旁觀者觀察楷模示範就能學習（教師身教示範，111-1-12、113-1-05），歷經四階段：<strong>注意 → 保持 → 再生 → 動機</strong>。<br>• <strong>幼兒自言自語（私語）</strong>：皮亞傑稱其為不成熟的自我中心語言；<strong>維高斯基</strong>認為私語是協助思考與自我調節的工具，後會內化為內在語言（111-1-13）。",
              },
              {
                title: "訊息處理論：三層記憶系統",
                body: "• <strong>感覺記憶</strong>（極短暫 1–3 秒，靠「注意」進入下一層）。<br>• <strong>短期／工作記憶</strong>（容量約 <strong>7 ± 2</strong> 個項目）：把「2020520520」切為「2020-520-520」是<strong>意元集組 (Chunking)</strong>（112-1-12）。<br>• <strong>長期記憶</strong>：分陳述性（情節記憶＋語意記憶）與程序性記憶；突發強烈情緒事件造成極清晰記憶稱為「<strong>閃光燈效應</strong>」（114-1-03、115-1-03）。",
              },
            ],
          },
        ],
      },
      {
        heading: "2.3 發展任務、道德階梯、操作制約與心理防衛機轉",
        lead: "不僅要知道國小階段的答案，也要認得前、後鄰近階段與整套防衛機轉，考題怎麼換角度都考不倒！",
        blocks: [
          {
            type: "table",
            headers: ["發展理論", "完整階段對照（務必連貫看！）", "教室情境舉例"],
            rows: [
              ["<strong>Erikson<br>心理社會發展<br>（前五階段）</strong>", "① 0–1 歲：信任 vs. 不信任<br>② 1–3 歲：自主行動 vs. 羞愧懷疑<br>③ 3–6 歲：自動自發 vs. 退縮內疚<br>④ <strong>6–12 歲（國小）：勤奮進取 vs. 自貶自卑</strong><br>⑤ 12–18 歲（國高中）：自我統合 vs. 角色混淆", "小五甲生功課起伏、同學不願和他同組而變得消極 → 面臨「<strong>自貶自卑</strong>」危機（111-1-10、113-1-04）。"],
              ["<strong>Kohlberg<br>道德發展三期六階</strong>", "<strong>前習俗期</strong>：Stage 1 避罰服從、Stage 2 相對功利<br><strong>習俗期</strong>：Stage 3 <strong>尋求認可（好孩子）</strong>、Stage 4 遵守法規<br><strong>後習俗期</strong>：Stage 5 <strong>社會契約導向</strong>、Stage 6 普遍倫理", "• 做完打掃就等導師稱讚才開心 → Stage 3 <strong>尋求認可</strong>（114-1-05）。<br>• 班會共同討論合理性制定公約並遵守 → Stage 5 <strong>社會契約</strong>（111-1-20）。"],
            ],
          },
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
              <text x="237" y="170" text-anchor="middle" font-size="11.5" fill="#134e4a">移除「討厭的」→ 免掃地/免倒垃圾（114-1-04）</text>
              <text x="237" y="188" text-anchor="middle" font-size="11" fill="#134e4a">結果：好行為變多（這不是懲罰！）</text>

              <rect x="380" y="126" width="245" height="80" rx="10" fill="#fef3c7" stroke="#b45309"/>
              <text x="502" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#78350f">剝奪式懲罰 (懲罰 II / 隔離)</text>
              <text x="502" y="170" text-anchor="middle" font-size="11.5" fill="#78350f">移除「喜歡的」→ 不准下課（111-1-09）</text>
              <text x="502" y="188" text-anchor="middle" font-size="11" fill="#78350f">結果：壞行為減少</text>
            </svg>`,
          },
          {
            type: "table",
            headers: ["心理防衛機轉（完整比較）", "心理意義", "生活／校園實例"],
            rows: [
              ["<strong>補償作用 (Compensation)</strong>", "因某方面缺憾，改在另一領域努力取得成功來彌補。", "學科成績不好，改在美術繪畫努力獲得肯定（111-1-16）。"],
              ["<strong>昇華作用 (Sublimation)</strong>", "把不被社會接受的衝動轉化為高尚、有建設性的活動。", "把滿腔憤怒與精力投入創作小說、打球或公益服務。"],
              ["<strong>合理化 (Rationalization)</strong>", "找看似合理的藉口掩飾挫折（「酸葡萄」與「甜檸檬」）。", "沒考上就說「那間學校校風不好」（酸葡萄）；考差說「重考一年更穩」（甜檸檬）。"],
              ["<strong>投射作用 (Projection)</strong>", "把自己內心不被接受的念頭或過錯推給別人。", "自己想偷懶卻指責「全班同學都不認真」。"],
              ["<strong>替代／轉移 (Displacement)</strong>", "對強者生氣卻不敢發作，轉向對弱者或物品發洩。", "被老師罵完不敢頂嘴，回家踢小狗或摔課本。"],
              ["<strong>退化作用 (Regression)</strong>", "遇到壓力退回較幼稚的早期發展行為。", "剛上小一或家裡添弟妹後，突然開始吸手指或尿床。"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "Premack 原則 ＆ 課室管理三學派",
                body: "• <strong>普利馬克原則</strong>：先完成低頻行為（訂正作業），才能從事高頻喜歡的行為（借閱圖書，113-1-06、115-1-05）。<br>• <strong>課室管理學派比較</strong>：<strong>行為主義</strong>（獎懲、代幣、增強）；<strong>人本主義</strong>（聆聽雙方陳述、接納尊重引導達成共識，112-1-11）；<strong>認知學派</strong>（教導自我監控）。",
              },
              {
                title: "班級效應、Bloom 目標、創造力 4 力與提問／教學法",
                body: "• <strong>班級經營效應</strong>：<strong>漣漪效應</strong>（Kounin：處置或放任一人影響全班，115-1-14）、<strong>比馬龍效應</strong>（教師期望成真）、<strong>暈輪效應</strong>（以偏概全）。<br>• <strong>Bloom 教學目標</strong>：<strong>認知、情意、技能</strong>三大領域（114-1-19）；<strong>創造力 4 力</strong>：流暢力（數量多）、變通力（種類跨度大）、<strong>獨創力</strong>（別出心裁，115-1-07）、精進力（細節完整）。<br>• <strong>教學法與提問</strong>：行為派含編序／精熟／操作制約，<strong>建構式教學法屬認知／建構派</strong>（非行為派，111-1-03）；啟發兒童思考宜用無標準答案的<strong>開放式／擴散性發問</strong>（112-1-14）。",
              },
            ],
          },
        ],
      },
      {
        heading: "2.4 教育社會學典範、四資本、社會流動與評量／課程分類",
        lead: "考過文化資本就要順便讀經濟/社會/象徵資本；考過常模參照評量就要同時看懂標準參照評量！這一段幫你把所有對照組一次排好。",
        blocks: [
          {
            type: "table",
            headers: ["教育社會學三大典範", "核心觀點", "相關概念與考點"],
            rows: [
              ["<strong>結構功能論</strong><br>(Durkheim, Parsons)", "社會如有機體，靠價值共識維持和諧；學校負責社會化與「才智擇優 (Meritocracy)」分流。", "強調和諧、共識、組織規範（111-1-08、112-1-05）；孔德 Comte 人類思想三進程：<strong>神學 → 玄學 → 科學</strong>（112-1-01）。"],
              ["<strong>衝突論 &amp; 資本理論</strong><br>(Marx, Bourdieu)", "學校常複製既得階層優勢；掌握四種資本者更容易在教育競爭中勝出。", "<strong>Bourdieu 四大資本（必記全！）</strong>：① 經濟資本（金錢財富）；② <strong>文化資本</strong>（內化如談吐氣質 115-1-02、客體如藏書、制度化如<strong>學歷與專業技能</strong> 114-1-02）；③ 社會資本（人脈關係）；④ 象徵資本（聲望榮耀）。"],
              ["<strong>符號互動論（解釋論）</strong>", "關注教室微觀互動、師生自我概念與標籤效應。", "擱置學生家世背景與過去分數，純粹透過日常互動理解學生（112-1-08）；老師受歡迎群體帶動閱讀風氣屬於「同儕參考團體」影響（115-1-08）。"],
            ],
          },
          {
            type: "table",
            headers: ["社會流動與學校組織領導（完整對照）", "分類說明", "考題舉例"],
            rows: [
              ["<strong>社會流動方向與階層</strong>", "• <strong>垂直流動</strong>：階級向上（如農夫之子成為教師 112-1-03）或向下流動；階層<strong>並非固定不變</strong>（112-1-02）。<br>• <strong>水平流動</strong>：同階層職務轉換（如甲校轉乙校）。<br>• <strong>代內流動</strong>（個人一生變化） vs. <strong>代間流動</strong>（兩代之間比較）。", "通用階級評定三指標：收入、職業階層（聲望）、教育程度（<strong>不含種族</strong>，112-1-04）。"],
              ["<strong>學校組織文化 ＆ 權變領導</strong>", "• <strong>科層體制文化 (Weber)</strong>：明確命令層級、角色分工與法定職權（111-1-19）。<br>• <strong>權變領導 (Contingency)</strong>：沒有唯一最佳領導法，校長須依組織氛圍、班級規模、社區特性<strong>因人、因地、因時制宜</strong>（113-1-08）。", "「命令層級、法定職權」＝<strong>科層體制</strong>；「因校制宜彈性領導」＝<strong>權變領導</strong>。"],
            ],
          },
          {
            type: "table",
            headers: ["教學評量分類（完整兩大維度）", "各類定義（一網打盡）", "經典分辨題"],
            rows: [
              ["<strong>依時機與功能分（4 種）</strong>", "① <strong>安置性</strong>（教學前分班分組）<br>② <strong>形成性</strong>（單元中/後隨堂測驗，立刻補救調整教學，112-1-10）<br>③ <strong>診斷性</strong>（針對長期學習困難找出病因）<br>④ <strong>總結性</strong>（期末考評定等第成績）", "「單元結束隨堂測驗找需加強概念」＝<strong>形成性</strong>（112 釋疑 B 或 C 皆可）；「期末結算分數」＝<strong>總結性</strong>。"],
              ["<strong>依分數解釋參照分（2 種）</strong>", "• <strong>常模參照評量</strong>：把分數跟「團體中其他同學的相對位置／PR值／排名」比較（114-1-09）。<br>• <strong>標準參照評量</strong>：把分數跟「預先設定的精熟/及格標準」比較（如闖關十個門檻，113-1-12）。", "段考公布全校 PR 或排名＝<strong>常模參照</strong>；過預設門檻達標＝<strong>標準參照</strong>！<br>• <strong>信度 vs. 效度</strong>：有效度必有信度；有信度未必有效度。"],
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "課程型態完整光譜 ＋ STEAM（不要漏看任何一種！）",
            body: "• <strong>學校常見四類課程</strong>：① <strong>正式課程</strong>（課表科目）；② <strong>非正式課程</strong>（行事曆常態活動：運動會、校慶、體育表演會、結業式、國語文競賽，114-1-06、115-1-20）；③ <strong>潛在課程</strong>（環境氛圍與故事裡無意間學到的態度價值，112-1-16）；④ <strong>懸缺課程</strong>（應該教卻未教的內容，112-1-15）。<br>• <strong>Goodlad 課程決定五層次</strong>：理想課程 → 正式課程 → 知覺課程（教師認知）→ 運作課程（課堂實教）→ 經驗課程（學生真正學到的）。<br>• <strong>STEAM</strong>：Science（科學）、Technology（科技）、Engineering（工程）、Arts（藝術）、Mathematics（數學）— <strong>不包含語文</strong>（115-1-04）。",
          },
        ],
      },
    ],
    flashcards: [
      { q: "R. S. Peters 提出的教育三大規準是哪三個？（哪一個不是？）", a: "合價值性、合認知性、合自願性（沒有「合社會性」）。" },
      { q: "「寒流沒穿外套就讓他自己承受感冒後果」反映哪位哲學家的教育觀？", a: "盧梭（Rousseau）的自然主義「自然懲罰後果」。" },
      { q: "Bourdieu 提出哪四種資本？「學歷與專業技能」屬於哪一種？", a: "經濟資本、文化資本、社會資本、象徵資本；學歷與專業技能屬於「文化資本」（制度化狀態）。" },
      { q: "「常模參照評量」與「標準參照評量」如何區分？", a: "常模參照比的是「自己在團體中的相對位置（排名/PR）」；標準參照比的是「有沒有達到預定精熟及格門檻」。" },
      { q: "「形成性評量」與「診斷性評量」有什麼差異？", a: "形成性評量在教學過程中檢查學習進度並微調教學；診斷性評量專門針對嚴重學習困難進行深層病因分析。" },
      { q: "心理防衛機轉中，「酸葡萄心理」屬於哪一種？「學科不好改在美術獲肯定」呢？", a: "酸葡萄＝合理化作用；學科不好改在美術找肯定＝補償作用。" },
      { q: "Kounin 班級經營中，忽略一位學生的偏差行為導致全班效仿增加，稱為什麼效應？", a: "漣漪效應（Ripple Effect）。" },
      { q: "創造力四指標（流暢、變通、獨創、精進）中，想出別人想不到的迴紋針用途屬於哪一項？", a: "獨創力（Originality）。流暢＝數量多、變通＝類別多、精進＝細節周延。" },
      { q: "校長依據不同學校規模、組織氛圍與社區特性調整領導方式，屬於哪一種領導理論？", a: "權變領導（Contingency Leadership，因人、因地、因時制宜）。" },
      { q: "操作制約中，「表現好免輪值一次值日生」與「寫完作業才能看班級圖書」分別是什麼原理？", a: "免輪值日生＝負增強（移除嫌惡刺激以增加行為）；先寫完作業再看圖書＝普力馬克原則（祖母法則）。" },
      { q: "「建構式教學法」屬於行為學派嗎？布魯姆（Bloom）把教學目標分為哪三大領域？", a: "建構式教學屬於認知／建構學派（非行為學派）；布魯姆三大領域為「認知、情意、技能」。" },
      { q: "皮亞傑的「同化」與「調適」有何不同？「只有鐵鎚就把一切看成釘子」是哪一種？", a: "同化＝套用既有基模解釋新事物（鐵鎚看釘子）；調適＝修改既有基模以適應新環境。" },
      { q: "測驗的「信度」與「效度」關係口訣是什麼？", a: "「有效度必有信度；有信度未必有效度」（信度＝穩定一致，效度＝測到想測的）。" },
      { q: "運動會、國語文競賽屬於哪一類課程？「學校應教卻未教」又叫什麼課程？", a: "運動會／競賽＝非正式課程；應教卻未教＝懸缺課程（空無課程）。" },
    ],
    references: [
      { name: "南大官方推薦書目：Robert E. Slavin（2021）", url: "", desc: "《教育心理學：理論與實際》（4 版，張文哲譯，學富文化）。" },
      { name: "南大官方推薦書目：吳俊憲、吳錦惠（2023）", url: "", desc: "《圖解教育心理學》（2 版，五南圖書）— 最推薦零基礎入門。" },
      { name: "南大官方推薦書目：吳清山（2023）", url: "", desc: "《教育概論》（五南圖書）— 涵蓋教育哲學、社會學、評量與課程架構。" },
    ],
  },
  {
    id: "step3",
    num: "3",
    shortTitle: "國語文",
    title: "國語文完整知識家族精讀（第 1 卷 21–35 題）",
    readTime: "約 16 分鐘",
    weightNote: "第 1 卷 21–35 題（30 分）考國音常識、詞彙文法、修辭、應用文與古文經典。本次補齊「上升 vs. 下降複元音」、「春聯上仄下平鐵律」、「書信提稱語全表」與「日月意象代稱」，不留死角！",
    illustration: "assets/illustrations/step3_chinese.jpg",
    illustrationAlt: "國語文經典詩詞與筆墨山水插圖",
    quizLabel: "做 5 題驗收步驟 3（國語文）",
    quizFilter: { subject: "國語文", topic: "ALL" },
    feynmanPrompt: "試著不看筆記說明：① 貼春聯時怎麼判斷哪一句該貼右邊（上聯）、哪一句貼左邊（下聯）？② 什麼是「下降複元音」與「上升複元音」？",
    mnemonic: "國語文五組口訣：① 下降複元音「<strong>愛(ai)欸(ei)傲(ao)歐(ou)</strong>」；② 春聯「<strong>上仄下平，面門右上下左</strong>」；③ 男<strong>椿</strong>女<strong>萱</strong>；④ 月＝<strong>嬋娟/冰輪/玉鉤</strong>，日＝<strong>金烏/曦和</strong>；⑤ 12 年<strong>天干＋2</strong>。",
    sections: [
      {
        heading: "3.1 國音學完整系統：聲母、複韻母與古今演變",
        lead: "上次考「下降複元音」，下次就可能考「上升複元音」或「捲舌／不捲舌聲母部位」！把這張聲韻系統看熟就全盤掌握。",
        blocks: [
          {
            type: "table",
            headers: ["國音分類項目", "完整分類與分辨原則", "歷屆與必備考點"],
            rows: [
              ["<strong>複韻母三類<br>（依響度變化分）</strong>", "• <strong>下降複元音</strong>（前響後弱）：<strong>ㄞ(ai)、ㄟ(ei)、ㄠ(ao)、ㄡ(ou)</strong><br>• <strong>上升複元音</strong>（前弱後響）：<strong>ㄧㄚ(ia)、ㄧㄛ(io)、ㄧㄝ(ie)、ㄨㄚ(ua)、ㄨㄛ(uo)、ㄩㄝ(üe)</strong><br>• <strong>居中三合元音</strong>：ㄧㄠ(iao)、ㄧㄡ(iou)、ㄨㄞ(uai)、ㄨㄟ(uei)", "考題問「下降複元音」選 ㄞㄟㄠ歐（111-1-22）；若考「上升複元音」就找 ㄧ/ㄨ/ㄩ 開頭的結合韻！"],
              ["<strong>現代國音三大歷史演變</strong>", "① <strong>入聲消失</strong>（-p, -t, -k 韻尾派入平上去三聲；閩南語仍保留）<br>② <strong>鼻音韻尾 -m 併入 -n</strong>（現只剩 -n ㄣ 與 -ng ㄥ）<br>③ <strong>全濁聲母清化</strong>（平聲變送氣、仄聲變不送氣）", "⚠️ 錯誤選項：「舌尖前音ㄗㄘㄙ與舌尖後音ㄓㄔㄕㄖ混同」— 標準國音依然嚴格區分！（114-1-35）"],
              ["<strong>聲母發音部位與清濁</strong>", "• 雙唇：ㄅㄆㄇ｜唇齒：ㄈ｜舌尖中：ㄉㄊㄋㄌ<br>• 舌尖前（平舌）：ㄗㄘㄙ｜<strong>舌尖後（捲舌）：ㄓㄔㄕㄖ</strong><br>• 舌面前：ㄐㄑㄒ｜舌根：ㄍㄎㄏ", "「<strong>ㄕ</strong>」與「<strong>ㄖ</strong>」同為舌尖後擦音，最大差別在「<strong>清音(ㄕ，聲帶不震) vs. 濁音(ㄖ，聲帶震動)</strong>」（114-1-25）。"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "南大歷屆高頻易錯字音總表（一）",
                body: "• <strong>溯／塑</strong>：追本「溯」源（ㄙㄨˋ）＝「塑」造形象（ㄙㄨˋ，111-1-32）。<br>• <strong>齜／貲／趑</strong>：「齜」牙咧嘴＝所費不「貲」＝「趑」趄不前（皆讀 <strong>ㄗ</strong>，113-1-26）。<br>• <strong>竣／浚 vs. 逡</strong>：「竣」工（ㄐㄩㄣˋ）、疏「浚」（ㄐㄩㄣˋ）≠「逡」巡（<strong>ㄑㄩㄣ</strong>）。<br>• <strong>落 vs. 賂</strong>：「落」落寡歡（ㄌㄨㄛˋ）≠ 賄「賂」（<strong>ㄌㄨˋ</strong>，113-1-28）。",
              },
              {
                title: "南大歷屆高頻易錯字音總表（二）",
                body: "• <strong>斗杓／鑣局</strong>：斗「杓」（<strong>ㄅㄧㄠ</strong>，北斗星柄，非ㄕㄠˊ）＝「鑣」局（ㄅㄧㄠ，114-1-21）。<br>• <strong>曙／倏</strong>：「曙」光乍現（ㄕㄨˋ）＝「倏」陰忽明（ㄕㄨˋ，115-1-27）。<br>• <strong>同音填字</strong>：雜「<strong>蕪</strong>」不整／去「<strong>蕪</strong>」存菁皆作「蕪」（114-1-23）；注意嫵媚≠憮然、囹圄≠螟蛉、矍鑠≠攫取。",
              },
            ],
          },
        ],
      },
      {
        heading: "3.2 詞彙結構、設問／轉化修辭完整家族與字形改錯",
        lead: "看到「偏義複詞」要同時認識「同義複詞／聯綿詞」；看到「反詰（激問）」要順便認清「提問」與「懸問」，並把歷屆易錯字形與成語一次收齊！",
        blocks: [
          {
            type: "table",
            headers: ["詞彙／修辭家族", "完整對比分類", "真題例句與陷阱"],
            rows: [
              ["<strong>複詞結構三兄弟</strong>", "• <strong>偏義複詞</strong>：兩相反詞素只取其一義（存亡、恩仇、動靜、國家）。<br>• <strong>同義複詞</strong>：兩相近詞素合起來共表一義（如「<strong>間隔</strong>」、「朋友」、「尋找」）。<br>• <strong>聯綿詞</strong>：雙聲或疊韻，兩字不可拆解單獨解釋（彷彿、徘徊、崎嶇）。", "陷阱：「間隔」兩字義近，是同義複詞，不是偏義複詞！（111-1-33、112-1-34、114-1-22）"],
              ["<strong>設問修辭三兄弟</strong>", "• <strong>提問</strong>：自問自答（如「何以解憂？唯有杜康。」）。<br>• <strong>激問（反詰）</strong>：無疑而問，答案在問題反面（111-1-24）。<br>• <strong>懸問（疑問）</strong>：心中真的有疑問而發問（114-1-32）。", "《戰國策》「乃有意欲為收責於薛<strong>乎</strong>？」真的想知道對方有沒有這個意願 → <strong>懸問（真實疑問句）</strong>。"],
              ["<strong>轉化修辭三兄弟</strong>", "• <strong>擬人</strong>：把物當人寫（星的眼永不疲憊）。<br>• <strong>擬物</strong>：把人當物寫或甲物當乙物（風這流浪漢）。<br>• <strong>形象化（擬虛為實）</strong>：把抽象概念具體化（如「知道<strong>思念從此生根</strong>」，112-1-22）。", "詩歌題最愛考「形象化轉化」，找把情緒／時間等抽象詞加上具體動作的句子。"],
              ["<strong>對偶 vs. 排比與經典句構</strong>", "• <strong>頂真</strong>（上尾接下頭）｜• <strong>層遞</strong>（大小深淺遞增減）<br>• <strong>回文</strong>（詞序往復）｜• <strong>對偶</strong>（兩句字數詞性相對）｜• <strong>排比</strong>（須三句以上！）<br>• <strong>誇飾</strong>（超過事實渲染）｜• <strong>映襯</strong>（正反對比凸顯）", "「天時不如地利，地利不如人和」＝<strong>頂真＋層遞</strong>（115-1-33）；「弟子不必不如師，師不必賢於弟子」＝<strong>回文</strong>；「欲窮千里目，更上一層樓」是<strong>對偶非排比</strong>（114-1-29）；「滴翠亭楊妃戲彩蝶／埋香冢飛燕泣殘紅」（113-1-21）。"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "齒部五兄弟 ＆ 高頻錯別字急救",
                body: "• <strong>齒部五兄弟</strong>：牙<strong>齦</strong>（ㄧㄣˊ）、<strong>齟</strong>齬（ㄐㄩˇ）、<strong>齧</strong>咬（ㄋㄧㄝˋ）、<strong>齜</strong>牙咧嘴（ㄗ）、齷<strong>齪</strong>（ㄔㄨㄛˋ）（111-1-29）。<br>• <strong>正確寫法</strong>：枵腹從公／分道揚鑣（111-1-35）、返樸歸真／大快朵頤（113-1-34 B或C皆可）、直言不諱（115-1-24）。<br>• <strong>常考錯字糾正</strong>：如坐針「砧」→<strong>氈</strong>；為人「垢」病→<strong>詬</strong>；德高望「眾」→<strong>重</strong>；「急急」可危→<strong>岌岌</strong>；「滋」事體大→<strong>茲</strong>。",
              },
              {
                title: "成語典故、詞語褒貶與疊字轉義",
                body: "• <strong>詠絮之才</strong>：東晉謝道韞，比喻<strong>女子有文才</strong>（114-1-28）。<br>• <strong>門無蹄轍</strong>：與「門前冷落」同義（反義：車馬盈門、戶限為穿、門庭若市，113-1-24）。<br>• <strong>植物成語</strong>：「作作有芒」指星光閃耀（非畏忌不安，112-1-29）；抱蔓摘瓜＝株連無辜；瓜瓞綿綿＝子孫繁盛。<br>• <strong>褒貶與疊字</strong>：效尤（貶義學壞）、莞爾（微笑非大笑）、漠然（冷淡，115-1-21）；指點→<strong>指指點點</strong>由正轉負（115-1-23）。",
              },
            ],
          },
          {
            type: "callout",
            tone: "note",
            title: "雙重否定 vs. 並列否定 ｜ 數量詞實指 vs. 虛指",
            body: "• <strong>雙重否定＝強烈肯定</strong>：「無遠弗屆」、「攻無不克」、「未嘗不」。陷阱：「無法無天」、「不學無術」、「非親非故」是兩個否定詞並列，仍表<strong>否定</strong>（115-1-29）！<br>• <strong>數量詞實虛指</strong>：「<strong>一片風帆</strong>望已極」真的看見一艘船帆（實指，115-1-25）；「一片春愁／一片冰心／一片蛙聲」則是形容滿懷或瀰漫感（虛指）。",
          },
        ],
      },
      {
        heading: "3.3 應用文完整規則：春聯平仄、書信稱謂、題辭與干支",
        lead: "春聯考「上下聯順序」、書信考「提稱語對象」、題辭考「男女與行業」，全部都有標準規則可循！",
        blocks: [
          {
            type: "table",
            headers: ["應用文類別", "完整判斷規則", "經典考題範例"],
            rows: [
              ["<strong>對聯／春聯順序<br>（111-1-23、112-1-25）</strong>", "<strong>鐵律：「上仄下平」</strong><br>• <strong>上聯</strong>末字必為<strong>仄聲</strong>（國語三、四聲，或古入聲字）。<br>• <strong>下聯</strong>末字必為<strong>平聲</strong>（國語一、二聲）。<br>• 張貼位置：面向大門時，<strong>右手邊貼上聯、左手邊貼下聯</strong>。", "若兩句末字分別為「春(一聲平)」與「福(古入聲仄)」，則「福」結尾的是上聯、「春」結尾的是下聯！"],
              ["<strong>書信「提稱語」<br>完整對照表</strong>", "• 對<strong>師長</strong>：<strong>函丈</strong>、壇席、道鑒、尊鑒<br>• 對<strong>父母／祖父母</strong>：<strong>膝下</strong>、膝前<br>• 對<strong>平輩／友人</strong>：<strong>大鑒</strong>、台鑒、惠鑒<br>• 對<strong>晚輩</strong>：如晤、青覽、知悉", "信封開頭寫「<strong>函丈</strong>」代表收信人是自己的<strong>老師</strong>（112-1-33）。"],
              ["<strong>謙辭 vs. 敬辭<br>常見誤用</strong>", "原則：<strong>抬高對方（敬）、貶低自己（謙）</strong>，絕對不能互換！", "• 「<strong>洗耳恭聽</strong>」：謙稱自己敬聽對方（對！115-1-22）。<br>• 錯用例：「請您拜讀我的書」（拜讀只能自己讀別人）、「我們笑納您的禮物」（笑納只能請對方收下）。"],
              ["<strong>壽誕／文章／行業題辭</strong>", "• 遷居：<strong>喬木鶯聲</strong>（111-1-28）。<br>• 男壽：<strong>椿庭日永</strong>（椿＝父）｜女壽：<strong>慶衍萱疇</strong>（萱＝母，114-1-34）。<br>• 誇文章：含英咀華、揚葩振藻、繡虎雕龍｜誇賢才高升：<strong>鳳振高岡</strong>（115-1-34）。<br>• 書店／出版業對聯：「大塊能相假，名山不獨藏」（115-1-32）。", "<strong>干支歲次 12 年推算法</strong>：地支不變，天干往後數 <strong>2</strong> 位（因 12÷10 餘 2）。例：今年丙午 → 下個馬年是<strong>戊午</strong>（115-1-28）。"],
            ],
          },
        ],
      },
      {
        heading: "3.4 古文經典、一詞多義、詩詞格律意象與臺語俗諺",
        lead: "把文言高頻一詞多義、顏色與時間副詞、絕句排序、詩詞代稱與重要文人典故一次整理完畢，閱讀與國學常識題輕鬆過關！",
        blocks: [
          {
            type: "table",
            headers: ["文言高頻考點", "完整字義／用法解析", "歷屆真題舉例"],
            rows: [
              ["<strong>一詞多義（一）</strong>", "• <strong>比</strong>：「比鄰而坐」＝「比肩而行」（緊靠並列，ㄅㄧˋ）<br>• <strong>風流</strong>：多指才華／遺風；「雲散而風流」指<strong>隨風消散</strong><br>• <strong>然</strong>：詞尾「……的樣子」（蹴然、坦然）≠ 代詞「如此」（已而復然）<br>• <strong>文</strong>：〈天論〉「以文之也」＝讀 <strong>ㄨㄣˋ，文飾政事</strong>", "111-1-25（比）、111-1-26（風流）、112-1-23（然）、112-1-26（文）。"],
              ["<strong>一詞多義（二）</strong>", "• <strong>區區</strong>：「一心抱區區」＝「感君區區懷」＝<strong>忠愛誠摯之情</strong>（≠渺小）<br>• <strong>緣</strong>：「緣其肚上戲」＝「緣木求魚」（<strong>攀爬</strong>，≠因為）<br>• <strong>數</strong>：「識盈虛之有數」＝<strong>規律</strong>｜• <strong>不中於款</strong>＝<strong>不合乎標準</strong><br>• <strong>嚴</strong>：尊敬（114-1-26）｜• <strong>庸</strong>：歸功感激（114-1-24）｜• <strong>賊</strong>：殘害（動詞，111-1-34）", "113-1-27（區區）、113-1-30（緣）、113-1-32（促織）、113-1-33（數）。"],
              ["<strong>顏色詞 ＆ 時間副詞</strong>", "• <strong>古文顏色</strong>：<strong>縞／皓＝白色</strong>；朱／絳＝紅；玄／皂＝黑；緗＝淺黃。<br>• <strong>時間副詞</strong>：<strong>尋</strong>（不久）、<strong>即</strong>（立刻）、<strong>倏而</strong>（忽然）；「乃」表竟然（非時間副詞）。", "112-1-32（縞衣皓齒皆白色）、112-1-35（尋／即／倏而）。"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "詩詞「月亮 vs. 太陽」代稱 ＆ 詠物線索",
                body: "• <strong>月亮代稱</strong>：<strong>嬋娟</strong>（「千里共嬋娟」）、<strong>玉鉤</strong>、<strong>冰輪</strong>、玉壺、玉兔、桂魄（113-1-25）。<br>• <strong>太陽代稱</strong>：<strong>金烏</strong>、陽烏、曦和（小心考題常把「金烏」混進月亮選項！）。<br>• <strong>詠物線索</strong>：荷花（浮香繞曲岸、圓影覆華池，113-1-22）、海浪（飄著白鬣的藍馬，113-1-23）、芙蓉（秋江不向東風怨未開，112-1-28）。",
              },
              {
                title: "絕句排序法 ＆ 必背文人經典",
                body: "• <strong>絕句重組</strong>：一二四句末字押<strong>平聲韻</strong>，<strong>第三句不押韻且為仄聲</strong>（113-1-35）。<br>• <strong>詩教與詩經</strong>：孔子「詩教」＝<strong>溫柔敦厚</strong>（113-1-31）；〈七月〉「十月蟋蟀入我床下」主詞為<strong>蟋蟀</strong>（111-1-21）；余光中「在水中央」化用《詩經．<strong>蒹葭</strong>》（114-1-27）。<br>• <strong>文人標籤</strong>：<strong>杜甫</strong>（草堂、秋風破茅屋、劍外春雷，114-1-31、115-1-31）；<strong>朱熹</strong>（半畝方塘源頭活水，非程子，112-1-27）；<strong>莊子</strong>「躊躇滿志」＝從容自得（111-1-30）；<strong>柳宗元</strong>「廉之欲其節」＝剪裁之法（112-1-31）。",
              },
              {
                title: "現代詩賞析、散文與閩南語俗諺",
                body: "• <strong>現代詩</strong>：余光中「蟬聲沉落、蛙聲升起、紅蓮」＝<strong>夏天黃昏</strong>（111-1-31）；向明「溫床、母親召喚」＝<strong>家</strong>（111-1-27）；席慕蓉〈為什麼〉＝<strong>好景難留，良辰易逝</strong>（114-1-30）。<br>• <strong>散文</strong>：〈赤壁賦〉摹寫<strong>洞簫聲音</strong>（115-1-35）；〈岳陽樓記〉呈<strong>動靜交錯</strong>（115-1-30）；蔣勳〈捨得〉<strong>因景生情</strong>（115-1-26）；〈天淨沙〉羈旅孤寂呼應〈楓橋夜泊〉（112-1-24）。<br>• <strong>閩南語俗諺</strong>：「<strong>六月芥菜</strong>（假有心）」＝虛情假意（114-1-33）；「膨風水蛙刣無肉」＝虛有其表。",
              },
            ],
          },
        ],
      },
    ],
    flashcards: [
      { q: "哪些韻母屬於「下降複元音」？哪些屬於「上升複元音」？", a: "下降（前響後弱）：ㄞ(ai)、ㄟ(ei)、ㄠ(ao)、ㄡ(ou)；上升（前弱後響）：ㄧㄚ、ㄧㄝ、ㄨㄚ、ㄨㄛ、ㄩㄝ 等。" },
      { q: "春聯或對聯如何判別「上聯」與「下聯」？要怎麼貼？", a: "「上仄下平」：上聯末字為仄聲（三四入），下聯末字為平聲（一二）；面對大門時，右手貼上聯、左手貼下聯。" },
      { q: "書信開頭寫「函丈」與「膝下」，分別是寄給誰？", a: "「函丈」是寄給師長；「膝下」是寄給父母或祖父母。" },
      { q: "設問修辭分為哪三種？「激問（反詰）」和「懸問」有何不同？", a: "提問（自問自答）、激問（無疑而問，答案在反面）、懸問（心中真有疑惑而問）。" },
      { q: "詩詞中「嬋娟、冰輪、玉鉤」與「金烏、曦和」分別代稱什麼？", a: "前者（嬋娟、冰輪、玉鉤）皆指「月亮」；後者（金烏、曦和）指「太陽」。" },
      { q: "齒部五兄弟「牙□、□齬、□咬、□牙咧嘴、齷□」依序填入哪五個字？", a: "齦（ㄧㄣˊ）、齟（ㄐㄩˇ）、齧（ㄋㄧㄝˋ）、齜（ㄗ）、齪（ㄔㄨㄛˋ）。" },
      { q: "南大歷屆易考字音：斗「杓」、賄「賂」、「曙」光、「倏」忽，正確讀音各為何？", a: "斗杓（ㄅㄧㄠ，非ㄕㄠˊ）、賄賂（ㄌㄨˋ，非ㄌㄨㄛˋ）、曙光與倏忽皆讀（ㄕㄨˋ）。" },
      { q: "謙敬詞避坑：「洗耳恭聽、笑納、拋磚引玉、拜讀」哪一個只能用於請對方收禮？哪兩個是自謙？", a: "「笑納」是敬詞，只能請對方收自己的禮；「洗耳恭聽、拋磚引玉、拜讀」都是謙詞，用於自己。" },
      { q: "古文《學記》「凡學之道，嚴師為難」的「嚴」與「又從而庸之」的「庸」各是什麼意思？", a: "「嚴」＝尊敬（非嚴厲）；「庸」＝歸功、感激其功勞。" },
      { q: "「天時不如地利，地利不如人和」與「弟子不必不如師，師不必賢於弟子」分別運用什麼修辭？", a: "前者＝頂真＋層遞；後者＝回文。另外兩句相對（如欲窮千里目，更上一層樓）是對偶，排比須三句以上。" },
      { q: "「椿庭日永」與「慶衍萱疇」分別賀誰的壽？「大塊能相假，名山不獨藏」適用什麼行業？", a: "椿庭賀男壽（父）、萱疇賀女壽（母）；「名山不獨藏」適用出版業／書店。" },
      { q: "「縞衣、皓齒」是什麼顏色？「玄、皂」與「朱、絳」又各是什麼顏色？", a: "縞、皓＝白色；玄、皂＝黑色；朱、絳＝紅色。" },
    ],
    references: [
      { name: "教育部《國語辭典簡編本》（免費線上版）", url: "https://dict.concised.moe.edu.tw/", desc: "查詢一字多音審訂表、成語用字與字義辨析。" },
      { name: "高中學測 15 篇核心古文複習", url: "", desc: "重點溫習〈赤壁賦〉、〈岳陽樓記〉、〈師說〉、〈勸學〉與《禮記‧學記》。" },
    ],
  },
  {
    id: "step4",
    num: "4",
    shortTitle: "國小數學",
    title: "國小教程數學完整攻略（第 2 卷 15 題 · 佔 30 分）",
    readTime: "約 18 分鐘",
    weightNote: "第 2 卷考國中會考範圍（15 題 × 2 分＝30 分）。「數與量應用題」佔了 45%、「幾何」佔 33%！本次補齊「三角形三心比較」、「圓周角／直徑性質」、「平均速率與濃度折扣陷阱」及「取後放回 vs. 不放回機率」，徹底讀透！",
    illustration: "assets/illustrations/step4_math.jpg",
    illustrationAlt: "國小教程數學幾何與統計圖解插圖",
    quizLabel: "做 5 題驗收步驟 4（數學）",
    quizFilter: { subject: "數學", topic: "ALL" },
    feynmanPrompt: "試著解釋給自己聽：① 為什麼上山時速 30、下山時速 60，來回「平均速率」不是 45？（提示：用總距離除以總時間算！）② 三角形的外心、內心、重心分別是誰的交點？",
    mnemonic: "數學五大核心公式：① 平均速率＝<strong>總距離 ÷ 總時間</strong>；② 邊長比 <i>k</i> → 面積比 <strong><i>k</i><sup>2</sup></strong>；③ gcd(<i>a</i>,<i>b</i>)×lcm(<i>a</i>,<i>b</i>)＝<strong><i>a</i>×<i>b</i></strong>；④ 直徑對圓周角＝<strong>90°</strong>；⑤ 二次函數對稱軸 <strong><i>x</i>＝(<i>x</i><sub>1</sub>+<i>x</i><sub>2</sub>)/2</strong>。",
    sections: [
      {
        heading: "4.1 幾何與圖形完整工具箱（佔比 1/3 必搶！）",
        lead: "幾何題最怕不知道從哪條線下手，把相似、K 型全等、三角形三心與圓性質這四組工具記熟，圖形題自然迎刃而解。",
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
            headers: ["三角形三心（完整對照）", "作圖交點", "核心性質與特例（必考！）"],
            rows: [
              ["<strong>外心 (O)</strong>", "三邊<strong>中垂線</strong>交點（外接圓圓心）", "到<strong>三頂點等距</strong>（OA=OB=OC=<i>R</i>）。<strong>直角三角形外心在斜邊中點</strong>，斜邊長＝2<i>R</i>。"],
              ["<strong>內心 (I)</strong>", "三內角<strong>角平分線</strong>交點（內切圓圓心）", "到<strong>三邊等距</strong>（皆＝內切圓半徑 <i>r</i>）；面積公式：<strong>△ABC＝(周長 × <i>r</i>) / 2</strong>；直角三角形 <i>r</i>＝(兩股和 − 斜邊)/2。"],
              ["<strong>重心 (G)</strong>", "三<strong>中線</strong>（頂點連對邊中點）交點", "頂點到重心 : 重心到邊中點 ＝ <strong>2 : 1</strong>；三中線將三角形切成 <strong>6 塊面積相等</strong>的小三角形。"],
            ],
          },
          {
            type: "table",
            headers: ["圓與多邊形幾何定律", "核心性質", "真題應用"],
            rows: [
              ["<strong>角平分線＋平行線</strong>", "平行內錯角相等 ＋ 角平分線相等 → 必產生「<strong>等腰三角形</strong>」（兩腰相等）。", "115-2-14：DE // BC 且 CD 平分 ∠ACB → DE ＝ EC，再搭相似形比例秒解。"],
              ["<strong>圓心角、圓周角與垂徑</strong>", "① 弦心距垂直平分弦，搭半徑用畢氏定理。<br>② 同弧所對<strong>圓周角＝圓心角的一半</strong>；<strong>半圓（直徑）所對圓周角必為 90°</strong>。<br>③ 弧長＝<i>rθ</i>；圓內接四邊形對角互補（180°）。", "115-2-09：半徑與弦心距求法；113-2-09：弧長加弦長求圓心角。"],
              ["<strong>立體：角柱 vs. 角錐</strong>", "• <strong><i>n</i> 角柱</strong>：頂點 <strong>2<i>n</i>（必偶數）</strong>、邊 <strong>3<i>n</i></strong>、面 <i>n</i>+2<br>• <strong><i>n</i> 角錐</strong>：頂點 <i>n</i>+1、邊 <strong>2<i>n</i></strong>、面 <i>n</i>+1", "114-2-08：任意角柱頂點必偶數；112-2-03：展開圖共有稜邊檢查；115-2-03：拼圖周長。"],
              ["<strong>三角形全等／相似、面積比與鈍角</strong>", "• <strong>全等</strong>：SSS、SAS、ASA、AAS、RHS（無 SSA、AAA）。<br>• <strong>面積比</strong>：同高看底邊比（111-2-02）；<strong>相似面積比＝邊長比²</strong>（111-2-15）。<br>• <strong>鈍角三角形</strong>：最長邊 <i>c</i> 滿足 <strong><i>c</i>² &gt; <i>a</i>² + <i>b</i>²</strong> 且 <i>a</i>+<i>b</i> &gt; <i>c</i>（112-2-11）。<br>• <strong>外角平分線交角</strong>：∠APC＝<strong>90° − ∠B/2</strong>（115-2-08）。", "115-2-01（三邊比例相似）、111-2-03（坐標全等）、113-2-07（內部點到三邊距離面積和）。"],
              ["<strong>四邊形對角線 ＆ 梯形兩中點連線</strong>", "• 平行四邊形（互平分）、矩形（等長平分）、菱形（垂直平分）、正方形（等長垂直平分）。<br>• <strong>梯形兩腰中點連線＝(上底＋下底)/2</strong>；<strong>兩對角線中點連線＝|下底−上底|/2</strong>。", "113-2-12（四邊形判別）、115-2-15（對角線中點連線）、112-2-09（矩形減三直角三角形求面積）。"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "坐標距離、線對稱與直線對稱點速解",
                body: "• <strong>兩點距離與方位</strong>：東西為 <i>x</i> 軸、南北為 <i>y</i> 軸，距離＝√[(<i>x</i><sub>1</sub>−<i>x</i><sub>2</sub>)²＋(<i>y</i><sub>1</sub>−<i>y</i><sub>2</sub>)²]（112-2-12、113-2-11）。<br>• <strong>重疊圖形周長</strong>：外周長＝兩圖形原周長和 − 重疊四邊形周長（113-2-02）。<br>• <strong>線對稱軸</strong>：正 <i>n</i> 邊形有 <i>n</i> 條、長方形 2 條、圓無限多條（114-2-03）。<br>• <strong>原點對直線對稱點</strong>：滿足「中點在線上且連線垂直」，(0,0) 對 <i>ax</i>+<i>by</i>=<i>d</i> 對稱點為 <strong>(2<i>ad</i>/(<i>a</i>²+<i>b</i>²), 2<i>bd</i>/(<i>a</i>²+<i>b</i>²))</strong>（114-2-02）。",
              },
            ],
          },
        ],
      },
      {
        heading: "4.2 數與量、因倍數、速率比例與級數（佔比 45%）",
        lead: "數與量應用題是第 2 卷出題最大宗！記熟 gcd/lcm 性質、12 倍數判別、對消級數，以及「買 a 送 b／公倍數設總價／月曆規律」。",
        blocks: [
          {
            type: "table",
            headers: ["數與量核心題型", "必背公式與秒殺方法", "歷屆真題與陷阱"],
            rows: [
              ["<strong>質數互質、質因數與 12 倍數</strong>", "• <strong>1 不是質數</strong>、2 是唯一偶質數；互質＝gcd 為 1（如 8 與 9，112-2-15）。<br>• 因數的質因數次方必 ≤ 原數（111-2-04）。<br>• <strong>12 倍數判別</strong>：同時為 <strong>4 倍數</strong>（末兩位）且 <strong>3 倍數</strong>（數字和，114-2-09）。", "若 (<i>a</i>,4)=2 且 (<i>b</i>,4)=2 ⇒ <i>a</i>,<i>b</i> 除 4 皆餘 2 ⇒ <strong><i>a</i>+<i>b</i> 必為 4 倍數</strong>（113-2-06、111-2-12）。"],
              ["<strong>根式化簡、指數律與數線四則</strong>", "• 根式成對提至根號外（111-2-01）。<br>• <strong>2<sup>20</sup> − 2<sup>19</sup> ＝ 2<sup>19</sup>(2−1) ＝ 2<sup>19</sup></strong>（切勿指數相減！113-2-08）。<br>• 注意負號位置：<strong>(−4²)＝−16 ≠ (−4)²＝16</strong>（112-2-02、114-2-01）。", "數線運算正負判別：依位置<strong>直接代近似數值</strong>（如 −4.7, −2.3, 3.3）驗算最快（112-2-04、113-2-15）。"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "因倍數兩大核心公式（115-2-13）",
                body: "• <strong>公式一</strong>：gcd(<i>a</i>, <i>b</i>) × lcm(<i>a</i>, <i>b</i>) = <strong><i>a</i> × <i>b</i></strong>。<br>• <strong>公式二</strong>：令 <i>d</i> = gcd(<i>a</i>, <i>b</i>)，因 <i>a</i> 與 <i>b</i> 皆為 <i>d</i> 的倍數，故 <i>a</i> × <i>b</i> 必為 <strong><i>d</i><sup>2</sup> 的倍數</strong>！若 <i>a</i>×<i>b</i> = 2<sup>5</sup>×3<sup>2</sup>×5，<i>d</i> 的質因數次方最多取半（2<sup>2</sup>×3<sup>1</sup>），絕不可能是 8（=2<sup>3</sup>，平方變 2<sup>6</sup> 超過 2<sup>5</sup>）。",
              },
              {
                title: "分數連加對消技巧（113-2-05、114-2-12）",
                body: "• 求 1/1 + 1/(1+2) + … + 1/(1+2+…+30)：第 <i>k</i> 項分母為 <i>k</i>(<i>k</i>+1)/2，取倒數為 2/[<i>k</i>(<i>k</i>+1)] = <strong>2 × (1/<i>k</i> − 1/(<i>k</i>+1))</strong>！<br>• 前後項互相抵消後，前 <i>n</i> 項和直接等於 <strong>2<i>n</i> / (<i>n</i>+1)</strong>（例 <i>n</i>=30 得 <strong>60/31</strong>）。",
              },
              {
                title: "速率、等價公倍數、買 a 送 b 與倒扣應用",
                body: "• <strong>平均速率＝總距離 ÷ 總時間</strong>（上山 30、下山 60 ⇒ 設 60 公里，平均＝120÷3＝<strong>40</strong>，絕非 45！）。<br>• <strong>等價兌換設公倍數</strong>：15 蝦仁＝20 韭菜 → 設帶 <strong>60 元</strong>秒算單價（111-2-07）。<br>• <strong>買 <i>a</i> 送 <i>b</i></strong>：買 2 送 1 ＝ 3 件付 2 件錢 ＝ 原價 <strong>2/3</strong> 倍（115-2-11）。<br>• <strong>轉學／小隊／倒扣</strong>：善設比例常數 <i>r</i> 或答對 <i>x</i> 答錯 <i>y</i> 列聯立式（111-2-13、111-2-14、113-2-10、113-2-14）。",
              },
              {
                title: "月曆方框與邏輯推理（112-2-07、114-2-07）",
                body: "• <strong>月曆 2×2 方框</strong>：同一列左右差 <strong>1</strong>、同一欄上下差 <strong>7</strong>，設左上角為 <i>x</i>，四格總和＝4<i>x</i>＋16 即可反推日期（114-2-07）。<br>• <strong>方格數獨／電梯／按鍵</strong>：先填唯一可能格，再循條件逐步追蹤（112-2-07、114-2-10、114-2-14）。",
              },
            ],
          },
        ],
      },
      {
        heading: "4.3 代數函數圖形、統計圖表與古典機率",
        lead: "多項式除法、方程式驗根與兩根相反數、一次／二次函數、數列定位、盒狀圖 IQR 陷阱與機率抽球一次完全打通。",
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
            type: "table",
            headers: ["代數與數列必考模組", "核心性質與解法", "歷屆真題"],
            rows: [
              ["<strong>多項式除法 ＆ 乘法公式</strong>", "• <strong>餘式次數必小於除式次數</strong>（11x²+8x 除以 4x² 餘 8x）。<br>• (<i>a</i>±<i>b</i>)²＝<i>a</i>²±2<i>ab</i>+<i>b</i>²，比對係數求未知數。", "112-2-01、113-2-13（114-2-11 高中餘式定理送分）。"],
              ["<strong>分式方程式 ＆ 一元二次根</strong>", "• 分式方程式求解後<strong>務必代回驗根（分母≠0）</strong>。<br>• 一元二次 <i>ax</i>²+<i>bx</i>+<i>c</i>=0 <strong>兩根互為相反數 ⇔ 一次項 <i>b</i>=0</strong> 且 Δ≥0。<br>• 已知有正整數根可直接代 <i>x</i>=1,2,3 反推參數。", "114-2-05（分式驗根）、114-2-06（兩根相反數）、112-2-13（正整數根）、111-2-06（方位直線）。"],
              ["<strong>遞迴數列 ＆ 分群數列</strong>", "• 遞迴數列列出相鄰幾項關係式相加消元。<br>• 分群數列 1,2,2,3,3,3… 前 <i>n</i> 群共 <strong><i>n</i>(<i>n</i>+1)/2</strong> 項，先定位第 200 項所在群組（19×20/2＝190）。", "112-2-10（遞迴）、113-2-04（分群數列）。"],
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "函數、盒狀圖四分位數與古典機率必備工具",
            body: "• <strong>一次函數 <i>y</i> = <i>ax</i> + <i>b</i></strong>：<i>a</i> &gt; 0 往右上斜、|<i>a</i>| 越大越陡；<i>b</i> 為 <i>y</i> 軸截距（112-2-05）。<br>• <strong>二次函數</strong>：頂點式 <i>y</i>=<i>a</i>(<i>x</i>−<i>h</i>)²+<i>k</i> 頂點 (<i>h</i>,<i>k</i>)（111-2-08）；兩根式 <i>y</i> = <i>b</i>(<i>x</i>−<i>x</i><sub>1</sub>)(<i>x</i>−<i>x</i><sub>2</sub>) 對稱軸取平均 <strong><i>x</i> = (<i>x</i><sub>1</sub>+<i>x</i><sub>2</sub>)/2</strong>（115-2-12）。<br>• <strong>盒狀圖與四分位數（112-2-06、114-2-04、114-2-15、115-2-05）</strong>：排序共 <i>n</i> 筆，算 <i>n</i>×(<i>k</i>/4)，整數取第 <i>m</i> 與 <i>m</i>+1 筆平均、非整數無條件進位；<strong>無法從盒狀圖直接讀出平均數或單一分數確切人數</strong>；算術平均數最易受極端值影響。<br>• <strong>古典機率樣本空間</strong>：2 名小孩等機率組合有 4 種（男男、男女、女男、女女），一男一女＝<strong>2/4＝1/2</strong>（絕非 1/3！115-2-02）；多箱等球數混合抽球設每箱為分母公倍數（115-2-04、112-2-14）；區分取後放回與不放回。",
          },
        ],
      },
    ],
    flashcards: [
      { q: "三角形「外心、內心、重心」分別是什麼線的交點？直角三角形外心在哪？", a: "外心＝中垂線（斜邊中點，到三頂點等距）；內心＝角平分線（到三邊等距）；重心＝中線（頂點到重心 2:1）。" },
      { q: "上山時速 20 公里、下山時速 30 公里，來回平均速率是多少？", a: "24 公里/時（設距離 60 公里：上山 3 時＋下山 2 時＝5 時，120÷5＝24，不是 25！）。" },
      { q: "圓中「直徑所對的圓周角」一定等於幾度？", a: "90 度（直角）。" },
      { q: "如果正整數 a × b = 2⁵ × 3² × 5，為什麼最大公因數不可能是 8？", a: "因為 d = gcd(a,b) 的平方 d² 必整除 a × b，8² = 2⁶ 超過 2⁵ 了。" },
      { q: "平均數、中位數、眾數中，哪一個最容易受到極端大或極端小的離群值影響？", a: "算術平均數。" },
      { q: "連考兩年的級數神技：1/1 + 1/(1+2) + 1/(1+2+3) + ... + 1/(1+...+n) 怎麼秒算？", a: "分母為 k(k+1)/2，倒數即 2[1/k − 1/(k+1)]，裂項相消後直接等於 2n/(n+1)！" },
      { q: "梯形「兩腰中點連線」與「兩對角線中點連線」公式分別是什麼？", a: "兩腰中點連線＝(上底＋下底)/2；兩對角線中點連線＝|下底−上底|/2。" },
      { q: "一個 n 角柱和一個 n 角錐的頂點數分別是多少？哪一種頂點數「必為偶數」？", a: "n 角柱頂點＝2n（必為偶數）、邊 3n、面 n+2；n 角錐頂點＝n+1、邊 2n、面 n+1。" },
      { q: "一元二次方程式 ax² + bx + c = 0 兩根互為相反數時，係數要滿足什麼條件？", a: "兩根和 −b/a = 0，故一次項係數 b = 0（同時檢查判別式 b²−4ac ≥ 0 確保有實根）。" },
      { q: "盒狀圖的四分位距 IQR 怎麼算？從盒狀圖能直接讀出「全班平均數」嗎？", a: "IQR = Q3 − Q1（代表中間 50% 資料的分散度）；盒狀圖「不能」直接讀出平均數或特定單一分數確切人數。" },
      { q: "12 的倍數怎麼判別？2²⁰ − 2¹⁹ 等於多少？", a: "同時滿足 3 的倍數（數字和為 3 的倍數）且為 4 的倍數（末兩位為 4 的倍數）；2²⁰−2¹⁹ = 2¹⁹(2−1) = 2¹⁹。" },
      { q: "一個有 2 名小孩的家庭，一男一女的機率是 1/2 還是 1/3？為什麼？", a: "1/2！等機率樣本空間有 4 種（男男、男女、女男、女女），一男一女佔 2/4 = 1/2。" },
    ],
    references: [
      { name: "國中教育會考歷屆數學試題（臺師大心測中心）", url: "https://cap.rcpet.edu.tw/", desc: "第 2 卷命題範圍完全對標國中會考，考前可挑會考選擇題 1–20 題維持手感。" },
      { name: "均一教育平台－國中數學總複習", url: "https://www.junyiacademy.org/", desc: "免費中文影音教學，補齊相似形、三心、二次函數、盒狀圖與機率觀念。" },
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
                body: "<strong>怎麼做</strong>：每讀完一個步驟，試著閉上眼睛，假裝眼前有一位非教育科系的同學，用最白話的一兩句話把「水平 vs. 垂直公平」「負增強 vs. 懲罰」「上仄下平」解釋給他聽。講到卡住的地方，就代表還需要回頭看一次該段詳解！",
              },
              {
                title: "② 主動回憶（Active Recall ＆ 遮罩模式）",
                body: "<strong>怎麼做</strong>：與其重複看 5 遍，不如點右上角「<strong>主動回憶遮罩</strong>」把關鍵字遮起來自己考自己，再打開每步底部的「<strong>翻卡自測</strong>」或點「<strong>做 5 題驗收</strong>」。",
              },
              {
                title: "③ 間隔重複（Spaced Repetition · 1-3-7 法則）",
                body: "<strong>怎麼做</strong>：不要一天把 250 題全部刷完。<br>• <strong>第 1–2 天</strong>：讀完步驟 1（法規）＋步驟 2（教心哲社）並各做 5 題。<br>• <strong>第 3–4 天</strong>：讀步驟 3（國語文）＋步驟 4（數學），同時去「3. 題庫與錯題」重練前兩天錯過的題目。<br>• <strong>第 7 天以後</strong>：做完 115、114、113 學年度全真 50 題模擬考，考前專門清空錯題本。",
              },
              {
                title: "④ 番茄鐘專注節奏（Pomodoro）",
                body: "<strong>怎麼做</strong>：頁面右上角已內建「<strong>25 分鐘專注計時器</strong>」。每次按下開始，只專心讀完一個步驟並完成 5 題小驗收，休息 5 分鐘再進行下一步。",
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
              ["<strong>國中教育會考歷屆試題 / 均一教育平台</strong>", "第 2 卷數學", "免費補充國中幾何、三心、函數、統計基礎觀念與影音解題。"],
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
