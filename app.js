(() => {
  const DATA = window.REPORT_DATA || { ai_scores: {}, engagement: {}, posts: [], scored_drafts: [] };

  const PLATFORMS_ZH = ['threads', 'medium-zh-tw', 'zhihu', 'zhihu-post'];
  const PLATFORM_COLORS = {
    'threads': 'var(--c-threads)',
    'medium-zh-tw': 'var(--c-medium)',
    'zhihu': 'var(--c-zhihu)',
    'zhihu-post': 'var(--c-zhihu-post)',
  };

  const I18N = {
    zh: {
      siteTitle: 'AI 貼文評分標準與中文數據',
      generatedPrefix: '資料快照：',
      navCriteria: '過關標準',
      navRubric: '評分準則',
      navAiScores: 'AI 評分',
      navEngagement: '互動數據',
      navExplorer: '逐篇明細',
      heroEyebrow: 'TREND-WRITER QUALITY & ANALYTICS',
      heroTitle: 'AI 貼文成功標準、評分準則與中文貼文數據總覽',
      heroDesc: '彙整 trend-writer 的硬檢查規則、各平台 AI 評分門檻、10 項評分標準準則（1–5 分），以及 Threads、知乎文章、知乎想法與 Medium 繁中貼文的 AI 評分與實際發布互動表現。',
      kpiScored: '已評分中文草稿（過關率）',
      kpiPublished: '已發布／收錄中文貼文',
      kpiLikes: '中文貼文累計讚數',
      kpiTop: '單篇最高讚數（中文）',
      kpiScoredSub: (p, t) => `${p} / ${t} 篇達到平台門檻`,
      kpiPublishedSub: (tw, cr) => `系統產稿 ${tw} 篇 · 舊爬文 ${cr} 篇`,
      kpiLikesSub: 'Threads 1,013 · 知乎文章 177 · 知乎想法 70',
      kpiTopSub: 'Threads · 群聯 CEO 潘 Sir AI 基礎建設演講',
      secCriteriaTitle: '1. 成功／過關標準（Success Criteria）',
      secCriteriaSub: '每一篇稿件必須同時通過程式「硬檢查」與「AI 評分門檻」；沒過門檻會自動進入逐句修（最多 2 輪）或整篇重寫（最多 1 次）。',
      thresholdTableTitle: '各平台 AI 評分過關門檻（config/settings.toml）',
      thresholdNote: '分數為 LLM 估計，非實際流量',
      hardChecksTitle: '硬檢查規則摘要（src/trend_writer/checks/）',
      hardChecksNote: 'error 等級會直接退回重寫',
      secRubricTitle: '2. 評分標準準則（library/rubric.md，每項 1–5 分）',
      secRubricSub: '評審會先在 audit 逐步檢查主張、成立條件、可能誤讀與主線，再依下列 10 項準則打分。',
      expandAll: '展開全部細節',
      collapseAll: '收合全部細節',
      showDetails: '展開細則 ▾',
      hideDetails: '收合細則 ▴',
      featuresTitle: '讀者會想看的 9 個特徵（F1–F9）',
      secAiTitle: '3. 中文貼文 AI 評分表現',
      secAiSub: '統計資料庫中所有未封存文章的「目前版本」在 4 個中文平台的評審分數與通過率。',
      aiPlatformTableTitle: '各中文平台過關率與分數分布',
      dimChartTitle: '10 項評分維度對照（虛線為 4.0 基準線）',
      secEngTitle: '4. 中文貼文實際發布互動數據',
      secEngSub: '取自 role_post（含系統自動發布／配對的 TW 貼文與帳號歷史爬文）；Medium 目前無爬蟲互動數。',
      twVsCrawledTitle: '系統產稿 (TW) vs 舊爬文 (Crawled) 平均讚數對照',
      secExpTitle: '5. 中文貼文逐篇明細（Interactive Explorer）',
      secExpSub: '可依平台、來源篩選，並依讚數、日期或 AI 平均分排序。',
      tabPublished: '已發布貼文',
      tabDrafts: '已評分草稿',
      allPlatforms: '全部平台',
      srcAll: '全部來源',
      srcTw: '僅系統產稿 (TW)',
      srcCrawled: '僅舊爬文 (Crawled)',
      srcPass: '僅過門檻',
      srcFail: '僅未過門檻',
      sortLikes: '依讚數高→低',
      sortDate: '依日期新→舊',
      sortAi: '依 AI 均分高→低',
      searchPlaceholder: '搜尋代號或內文關鍵字…',
      showingRows: (n, total) => `顯示 ${n} / ${total} 筆`,
      footerSource: '資料來源：trend-writer 資料庫、library/rubric.md、config/settings.toml、docs/stages/score.md',
      platforms: {
        'x': 'X (英文)',
        'threads': 'Threads (繁中)',
        'zhihu-post': '知乎想法 (簡中)',
        'zhihu': '知乎文章 (簡中)',
        'medium-zh-tw': 'Medium 繁中',
        'medium-en': 'Medium 英文',
      },
      cols: {
        platform: '平台', avg: '平均 (avg)', human: '像真人', clear: '好懂', tone: '語氣', fair: '不誤導', confirm: '確認重評',
        active: '有效篇數', scored: '已評分', passRate: '過門檻率', meanMed: '均分 / 中位數', range: '區間', lowest: '最弱單項',
        date: '日期', source: '來源', content: '代號與摘要', likes: '讚數', replies: '回覆', aiAvg: 'AI 均分', link: '連結', version: '版本', status: '狀態',
      },
      pass: '過關', fail: '未過', twTag: 'TW 產稿', crawledTag: '舊爬文', openLink: '開啟 ↗', na: '—',
      engLabels: {
        total: '總貼文數', likesSum: '總讚數', likesAvgMed: '平均 / 中位數讚', likesMax: '最高讚數', repliesSum: '總回覆數',
        noteThreads: 'Threads 爬蟲目前僅抓到讚數（replies/reposts 均為 0）。',
        noteMedium: 'Medium 目前未收錄互動數（metrics 為空）。',
        twBar: 'TW 系統產稿', crawledBar: '歷史爬文', avgLikesUnit: '讚/篇', postsUnit: '篇',
      },
      ruleCards: [
        { title: '一票否決（Veto）', badge: '硬門檻', cls: 'badge-danger', text: 'faithful（對得上素材）≤ 2 或 fair（不誤導）≤ 2 一律不過關，無論總平均多高都必須重寫。' },
        { title: '程式強制壓分（Program Caps）', badge: '自動扣分', cls: 'badge-warn', text: '白話表標記「不寫原詞」的術語直接出現在主文（1 個 clear ≤ 3、2 個以上 ≤ 2），或對照產品未介紹，程式直接壓低分數並重算平均。' },
        { title: '確認重評（Confirm Sampling）', badge: '3× 平均', cls: 'badge-accent', text: 'X、Threads、知乎文章與 Medium 繁中第一次就過關時，會再多評 2 次（共 3 次）各項取平均，避免單次評審波動誤放。' },
        { title: '自動修稿迴圈（Clarify & Rewrite）', badge: '品質閉環', cls: 'badge-success', text: '沒過門檻先依評審意見逐句修（X、Threads 最多 2 輪），仍沒過再整篇重寫（最多 1 次），最後保留「過門檻優先、再比均分」版本。' },
      ],
      thresholds: [
        { p: 'x', avg: '≥ 3.88', human: '≥ 4', clear: '≥ 3', tone: '≥ 4', fair: '≥ 3', confirm: '3 次取平均' },
        { p: 'threads', avg: '≥ 3.88', human: '≥ 4', clear: '≥ 3', tone: '≥ 4', fair: '≥ 3', confirm: '3 次取平均' },
        { p: 'zhihu-post', avg: '> 4.0（嚴格）', human: '—', clear: '—', tone: '≥ 4', fair: '≥ 3', confirm: '1 次' },
        { p: 'zhihu', avg: '> 4.0（嚴格）', human: '—', clear: '—', tone: '≥ 4', fair: '≥ 4', confirm: '3 次取平均' },
        { p: 'medium-zh-tw', avg: '> 4.0（嚴格）', human: '—', clear: '—', tone: '≥ 4', fair: '≥ 4', confirm: '3 次取平均' },
        { p: 'medium-en', avg: '> 4.0（嚴格）', human: '—', clear: '—', tone: '≥ 4', fair: '≥ 4', confirm: '1 次' },
      ],
      hardChecks: [
        {
          mod: 'style（文風與格式）', level: 'error / warn', cls: 'badge-danger',
          items: [
            '禁止來源編號外洩（source_id_leak）、研究筆記字眼（meta_leak）、AI 腔句型（ai_tell）、個人帳號自稱「我們」。',
            '中文禁止每段短句判決收尾（verdict_tail）、「首先／其次／最後」（ordinal_list）、簡繁混字（script_mix）、單段過長。',
            '貼文禁止問句開頭（question_open）、一開頭丟裸數字沒講主角（opening_bare）、數字編號段落（numbered_paras）。',
            '長文禁止 Markdown pipe 表格（md_table）；簡中稿禁止提台灣或兩岸用語混用（warn 交給去 AI 腔）。',
          ],
        },
        {
          mod: 'platform（平台限制）', level: 'error / warn', cls: 'badge-warn',
          items: [
            '不得超過平台硬上限（如知乎想法 2000 字）或實測長文上限 1.3 倍（too_long）。',
            'Hashtag 數量、位置（放最後一行）與主角對齊檢查（hashtag_entity）；知乎內文不放 # 標籤。',
            '連結必須存在於來源中（unknown_url），且放在規定位置（Threads／知乎想法放回覆、X 放主文、長文放來源小節）。',
            '知乎禁止放大陸連不到的網域（YouTube、X、Medium、Reddit 等）與禁止主題。',
          ],
        },
        {
          mod: 'honesty（誠實與實測）', level: 'error', cls: 'badge-danger',
          items: [
            '沒有使用者確認的第一手實測，嚴禁第一人稱實測語氣（fake_test）；形式要求實測卻沒測（format_needs_test）。',
            '禁止誘餌句（bait）、空泛互動問句（vague_question）、寫出「沒測到／還沒驗證」（not_tested，直接刪掉只寫測過的）。',
            '禁止簡寫 r/codex 這類版名（reddit_short）；本地模型實測長文標題須寫實測並註明顯卡（model_title）。',
            '稿件出現的指令若不在實測成功紀錄內會標 warn（untested_cmd）。',
          ],
        },
        {
          mod: 'draft（結構一致）', level: 'error', cls: 'badge-accent',
          items: [
            '不得出現無法辨識的實測圖片記號（trial_shot）。',
            '翻譯平台的 ## 小標數量必須與原文一致。',
            '兔子洞形式（F18）必須明確區分「已知」與「腦洞」，且不得把推測寫成內幕實錘（rabbit_asserted）。',
          ],
        },
      ],
      rubric: [
        {
          code: 'hook', name: '開頭', tag: '首段定位＋亮點', tagCls: 'badge-accent', veto: false,
          summary: '第一段要短（不用點開就看得到），依序交代「定位（讀者認得的名字、能做什麼）」與「亮點／結果／反差」。',
          details: [
            '第一句（長文看標題）只有陌生項目名或內部機制 → 最多 3 分。',
            '讀完第一段仍不知在講什麼，或第一句直接丟「裸事實／數字／規格」→ 最多 2 分。',
            '只有宣布沒有下文、問句開頭、第一段塞滿背景才講重點 → 低分。',
            'Threads 介紹新項目或實測（G12）：第一段交代主角、第二段第一句講我做了什麼與關鍵數字，可給 5 分。',
          ],
        },
        {
          code: 'clear', name: '好懂', tag: '程式自動壓分', tagCls: 'badge-warn', veto: false,
          summary: '目標讀者（依角色 audience，如科技上班族）看得懂；常見工程詞（Go、Rust、Docker、API、MCP 等）不扣分。',
          details: [
            '冷門工具名、內部檔名與數值需附超連結、文末小註或白話說明；不可一句塞好幾個術語。',
            '來源自創角色名或代號（如 Hunter／獵人、Model A）首次出現沒白話交代 → 最多 2 分。',
            '冷門技術名詞／論文直譯詞首次出現沒講作用：1 個最多 3 分、2 個以上最多 2 分。',
          ],
        },
        {
          code: 'useful', name: '有用', tag: '讀者收穫', tagCls: 'badge-muted', veto: false,
          summary: '看完知道要不要在意、能直接拿去用，或帶走一個能討論的觀點。',
          details: [
            '只是多知道一個冷知識、沒有行動或判斷價值 → 算 2 分。',
            'Threads 可把核對用細節（帳號、檔名、指令）放在自己的回覆中，主文白話講清重點仍可拿高分。',
            '拿不影響決定的來源寫法差異（如時區換算、單位寫法）當重點講 → 扣分。',
          ],
        },
        {
          code: 'flow', name: '起承轉合', tag: '結構收束', tagCls: 'badge-muted', veto: false,
          summary: '段落銜接自然流暢，最後有明確收束（總結、看法或發問形式裡真心的問題）。',
          details: [
            '停在單一事實或結尾只丟連結 → 低分。',
            '每個段落各講一個清楚意思，轉折不生硬。',
          ],
        },
        {
          code: 'audience', name: '符合受眾', tag: '角色視角', tagCls: 'badge-muted', veto: false,
          summary: '切合角色 role.toml 定義的讀者會在意的角度與日常用語。',
          details: [
            '寫給學術研究者或對象錯位 → 低分。',
            '中文平台需符合在地讀者語境（台灣繁中 vs 大陸簡中）。',
          ],
        },
        {
          code: 'human', name: '像真人', tag: 'X/Threads ≥ 4', tagCls: 'badge-accent', veto: false,
          summary: '長短句交錯、有一句真實反應或判斷、口語自然，沒有明顯 AI 腔。',
          details: [
            '排比、破折號濫用、套話、每段都在保留（「還不好說／先觀望」）→ 低分。',
            '「每段用判決金句收尾」、條列用「首先／其次／最後」、硬套固定句型 → 任一項最多 2 分。',
          ],
        },
        {
          code: 'format_fit', name: '形式落實', tag: '切入點與形式', tagCls: 'badge-muted', veto: false,
          summary: '確實做到選定的切入點與發文形式（介紹、實測、搞笑、發問、兔子洞等）。',
          details: [
            '搞笑文要有事實根據、好笑不是在罵，且主笑點須由作者原創（整篇只靠轉貼網友留言 → 最多 2 分）。',
            '實測文需含關鍵條件與數字（社群貼文放寬：講出測什麼、跟什麼比、關鍵差距即可）。',
            'F18 兔子洞未把「已知」與「腦洞」分開 → 最多 2 分。',
          ],
        },
        {
          code: 'tone', name: '語氣', tag: '全平台 ≥ 4', tagCls: 'badge-success', veto: false,
          summary: '以分享、拆解與學習價值為主，不要整篇挑毛病或當酸民。',
          details: [
            '5 分：分享拆解為主，疑慮最多一處且寫成使用條件／建議（中性有料亦可 5 分）。',
            '4 分：大致友善，一兩句偏酸；3 分：批評與介紹各半或結尾勸退。',
            '1–2 分：整篇戳破官方、唱衰嘲諷（「先打折」「直接死心」），或假搞笑真開罵。',
          ],
        },
        {
          code: 'fair', name: '不誤導', tag: '≤ 2 一票否決', tagCls: 'badge-danger', veto: true,
          summary: '不熟這題的讀者看完，不會誤會適用對象、時間、因果、規模或重點。',
          details: [
            '5 分：影響讀者的說法首次出現就帶成立條件、主線對得上來源重點、附註不喧賓奪主。',
            '3 分：條件寫太晚（第二段才出現）或附註佔太多篇幅。',
            '1–2 分（一票否決）：把只適用少數人的條件寫成對所有人、例外當主線、偷換風險／作弊主語（G42）。',
          ],
        },
        {
          code: 'faithful', name: '對得上素材', tag: '≤ 2 一票否決', tagCls: 'badge-danger', veto: true,
          summary: '每個客觀事實、數字與引述原話都能對回 00_sources，零捏造、零假實測。',
          details: [
            '發現捏造事實、素材以外新聞或沒根據的第一人稱實測 → 直接 1 分（一票否決）。',
            '原因／機制／目的換成近義但不同說法，或加了素材沒有的修飾 → 最多 4 分；意思變質 → ≤ 2 分。',
            '作者第一人稱觀點與明顯修辭比喻（「這就像…」）不算捏造，不扣分。',
          ],
        },
      ],
      features: [
        { code: 'F1', text: '第一段短且不用點開就看到亮點、結果或關聯；不只有宣布、不用問句開頭。' },
        { code: 'F2', text: '目標讀者看得懂：不一句塞多個專有名詞，冷門詞有白話說明。' },
        { code: 'F3', text: '有一個具體數字，而且說清楚它代表什麼意義。' },
        { code: 'F4', text: '看完有收穫：知道要不要在意、能拿去用，或有一個可討論的觀點。' },
        { code: 'F5', text: '有真實反應與具體細節，不是沒看法的新聞稿或罐頭稱讚；基調是分享。' },
        { code: 'F6', text: '題目讀者面夠大（上班族、一般工程師會在意），不只給少數研究者看。' },
        { code: 'F7', text: '有起承轉合：段落銜接順暢，結尾有收束。' },
        { code: 'F8', text: '主角首次出現就交代是什麼、是誰，讀者不用猜。' },
        { code: 'F9', text: '讀起來像真人：長短句交錯、有真實判斷，不每段保留或結尾「先觀望」。' },
      ],
    },
    en: {
      siteTitle: 'AI Post Rubric & Chinese Metrics',
      generatedPrefix: 'Snapshot: ',
      navCriteria: 'Criteria',
      navRubric: 'Rubric',
      navAiScores: 'AI Scores',
      navEngagement: 'Engagement',
      navExplorer: 'Explorer',
      heroEyebrow: 'TREND-WRITER QUALITY & ANALYTICS',
      heroTitle: 'AI Post Success Criteria, Scoring Rubric & Chinese Post Metrics',
      heroDesc: 'A consolidated bilingual dashboard of trend-writer’s hard checks, per-platform passing thresholds, 10-dimension scoring rubric (1–5 scale), and both AI review scores and real published engagement metrics across Chinese platforms.',
      kpiScored: 'Scored Chinese Drafts (Pass Rate)',
      kpiPublished: 'Published / Crawled Chinese Posts',
      kpiLikes: 'Total Chinese Post Likes',
      kpiTop: 'Top Single Chinese Post',
      kpiScoredSub: (p, t) => `${p} / ${t} passed platform thresholds`,
      kpiPublishedSub: (tw, cr) => `${tw} TW-generated · ${cr} historical crawled`,
      kpiLikesSub: 'Threads 1,013 · Zhihu Articles 177 · Zhihu Posts 70',
      kpiTopSub: 'Threads · Phison CEO AI infrastructure talk',
      secCriteriaTitle: '1. Success Criteria & Passing Thresholds',
      secCriteriaSub: 'Every draft must clear both deterministic Hard Checks and LLM Scoring Thresholds. Failing drafts enter sentence-level clarification (up to 2 rounds) before a full rewrite (max 1).',
      thresholdTableTitle: 'Per-Platform Passing Thresholds (config/settings.toml)',
      thresholdNote: 'LLM estimates, not live traffic',
      hardChecksTitle: 'Hard Checks Summary (src/trend_writer/checks/)',
      hardChecksNote: 'error-level checks block & retry',
      secRubricTitle: '2. 10-Dimension Scoring Rubric (library/rubric.md, 1–5 Scale)',
      secRubricSub: 'The judge runs a structured audit (claims → conditions → likely misreadings → main thesis) before scoring each dimension.',
      expandAll: 'Expand all details',
      collapseAll: 'Collapse all details',
      showDetails: 'Show scoring details ▾',
      hideDetails: 'Hide details ▴',
      featuresTitle: '9 Reader-Attraction Features (F1–F9)',
      secAiTitle: '3. Chinese Posts AI Score Performance',
      secAiSub: 'Aggregated across active (unarchived) articles’ current versions on the 4 Chinese platforms.',
      aiPlatformTableTitle: 'Pass Rate & Score Distribution by Chinese Platform',
      dimChartTitle: '10-Dimension Mean Score Comparison (dashed line = 4.0)',
      secEngTitle: '4. Published Chinese Posts Engagement Metrics',
      secEngSub: 'Sourced from role_post (including TW-generated posts and historical crawled posts). Medium engagement metrics are not scraped.',
      twVsCrawledTitle: 'TW-Generated vs Crawled Historical Posts (Avg Likes)',
      secExpTitle: '5. Chinese Posts Explorer',
      secExpSub: 'Filter by platform or source, search by slug/snippet, and sort by likes, date, or AI average score.',
      tabPublished: 'Published Posts',
      tabDrafts: 'Scored Drafts',
      allPlatforms: 'All Platforms',
      srcAll: 'All Sources',
      srcTw: 'TW-Generated Only',
      srcCrawled: 'Crawled Only',
      srcPass: 'Passed Only',
      srcFail: 'Failed Only',
      sortLikes: 'Likes (High → Low)',
      sortDate: 'Date (New → Old)',
      sortAi: 'AI Avg (High → Low)',
      searchPlaceholder: 'Search slug or snippet…',
      showingRows: (n, total) => `Showing ${n} of ${total} items`,
      footerSource: 'Sources: trend-writer PostgreSQL store, library/rubric.md, config/settings.toml, docs/stages/score.md',
      platforms: {
        'x': 'X (English)',
        'threads': 'Threads (ZH-TW)',
        'zhihu-post': 'Zhihu Post (ZH-CN)',
        'zhihu': 'Zhihu Article (ZH-CN)',
        'medium-zh-tw': 'Medium (ZH-TW)',
        'medium-en': 'Medium (EN)',
      },
      cols: {
        platform: 'Platform', avg: 'Avg', human: 'Human', clear: 'Clear', tone: 'Tone', fair: 'Fair', confirm: 'Confirm Judge',
        active: 'Active', scored: 'Scored', passRate: 'Pass Rate', meanMed: 'Mean / Median', range: 'Range', lowest: 'Lowest Dim',
        date: 'Date', source: 'Source', content: 'Slug & Snippet', likes: 'Likes', replies: 'Replies', aiAvg: 'AI Avg', link: 'Link', version: 'Ver', status: 'Status',
      },
      pass: 'Pass', fail: 'Fail', twTag: 'TW', crawledTag: 'Crawled', openLink: 'Open ↗', na: '—',
      engLabels: {
        total: 'Total Posts', likesSum: 'Total Likes', likesAvgMed: 'Avg / Median Likes', likesMax: 'Max Likes', repliesSum: 'Total Replies',
        noteThreads: 'Threads crawler currently captures likes only (replies/reposts = 0).',
        noteMedium: 'Medium engagement metrics are not scraped (empty metrics).',
        twBar: 'TW-Generated', crawledBar: 'Crawled History', avgLikesUnit: 'likes/post', postsUnit: 'posts',
      },
      ruleCards: [
        { title: 'Veto Rules', badge: 'Auto-Fail', cls: 'badge-danger', text: 'If faithful ≤ 2 or fair ≤ 2, the draft automatically fails regardless of how high the overall average is.' },
        { title: 'Programmatic Caps', badge: 'Hard Cap', cls: 'badge-warn', text: 'If banned raw jargon from the plain-language glossary appears in body text (1 term → clear ≤ 3; 2+ → ≤ 2) or a compared product lacks intro, code caps the score and recomputes avg.' },
        { title: 'Confirm Sampling', badge: '3× Avg', cls: 'badge-accent', text: 'For X, Threads, Zhihu Articles, and Medium ZH-TW, a draft passing on first try is judged 2 more times (3 total) and averaged to reduce LLM judge variance.' },
        { title: 'Clarify & Rewrite Loop', badge: 'Auto-Fix', cls: 'badge-success', text: 'Failing drafts run sentence-level clarification (up to 2 rounds on X/Threads), then up to 1 full rewrite, keeping the highest-scoring passing version.' },
      ],
      thresholds: [
        { p: 'x', avg: '≥ 3.88', human: '≥ 4', clear: '≥ 3', tone: '≥ 4', fair: '≥ 3', confirm: '3× average' },
        { p: 'threads', avg: '≥ 3.88', human: '≥ 4', clear: '≥ 3', tone: '≥ 4', fair: '≥ 3', confirm: '3× average' },
        { p: 'zhihu-post', avg: '> 4.0 (strict)', human: '—', clear: '—', tone: '≥ 4', fair: '≥ 3', confirm: '1×' },
        { p: 'zhihu', avg: '> 4.0 (strict)', human: '—', clear: '—', tone: '≥ 4', fair: '≥ 4', confirm: '3× average' },
        { p: 'medium-zh-tw', avg: '> 4.0 (strict)', human: '—', clear: '—', tone: '≥ 4', fair: '≥ 4', confirm: '3× average' },
        { p: 'medium-en', avg: '> 4.0 (strict)', human: '—', clear: '—', tone: '≥ 4', fair: '≥ 4', confirm: '1×' },
      ],
      hardChecks: [
        {
          mod: 'style (Tone & Formatting)', level: 'error / warn', cls: 'badge-danger',
          items: [
            'Blocks source ID leaks (source_id_leak), research note meta leaks (meta_leak), AI-tell phrases (ai_tell), and using "we" on personal accounts.',
            'Chinese: blocks verdict-tail endings on every paragraph (verdict_tail), "First/Second/Third" lists (ordinal_list), Traditional/Simplified script mixing (script_mix), and overly long paragraphs.',
            'Social posts: blocks question openers (question_open), bare-number openers without naming the subject (opening_bare), and numbered paragraphs.',
            'Articles: blocks Markdown pipe tables (md_table); ZH-CN flags Taiwan references & cross-strait term mixing (warn → humanizer).',
          ],
        },
        {
          mod: 'platform (Platform Limits)', level: 'error / warn', cls: 'badge-warn',
          items: [
            'Enforces hard character caps (e.g., 2,000 chars on Zhihu Post) and 1.3× cap on long trial articles (too_long).',
            'Checks hashtag count, bottom-line placement, and main-subject alignment (hashtag_entity); no # hashtags in Zhihu body.',
            'All URLs must exist in sources (unknown_url) and sit in the required slot (reply for Threads/Zhihu Post, main for X, sources section for articles).',
            'Zhihu blocks mainland-inaccessible domains (YouTube, X, Medium, Reddit, etc.) and restricted topics.',
          ],
        },
        {
          mod: 'honesty (No Fabrication)', level: 'error', cls: 'badge-danger',
          items: [
            'Blocks first-person hands-on claims without user-confirmed trial logs (fake_test) or missing required trials (format_needs_test).',
            'Blocks engagement bait (bait), vague questions (vague_question), and writing "not tested / unverified" (not_tested — omit untested claims).',
            'Blocks raw subreddit shorthand like r/codex (reddit_short); local-model trial titles must state GPU & hands-on test (model_title).',
            'Flags shell commands not present in successful trial logs as warn (untested_cmd).',
          ],
        },
        {
          mod: 'draft (Structural Integrity)', level: 'error', cls: 'badge-accent',
          items: [
            'Blocks unrecognized trial screenshot placeholders (trial_shot).',
            'Translated articles must match the source’s ## heading count.',
            'Rabbit-hole format (F18) must separate verified facts from speculation and forbids asserting speculation as insider truth (rabbit_asserted).',
          ],
        },
      ],
      rubric: [
        {
          code: 'hook', name: 'Hook', tag: 'Context + Payoff', tagCls: 'badge-accent', veto: false,
          summary: 'Short first paragraph (visible before "Show more") that establishes clear positioning (recognizable subject) followed by a payoff, result, or contrast.',
          details: [
            'Opening sentence (or article title) with only an unfamiliar project name or internal mechanism → max 3.',
            'Still unclear what the post is about after paragraph 1, or starting with a bare number/spec/price → max 2.',
            'Pure announcement without payoff, question openers, or burying the point under background → low score.',
            'Threads new-project / trial exception (G12): intro subject in para 1 + hands-on result in para 2 sentence 1 can score 5.',
          ],
        },
        {
          code: 'clear', name: 'Clarity', tag: 'Auto-Capped', tagCls: 'badge-warn', veto: false,
          summary: 'Readable for the role’s target audience (common engineering terms like Go, Rust, Docker, API, MCP are not penalized).',
          details: [
            'Niche tools, internal filenames, or metrics need links, footnotes, or plain explanation; avoid stacking jargon in one sentence.',
            'Unexplained source-coined aliases/roles (e.g., Hunter, Validator, Model A) on first mention → max 2.',
            'Unexplained obscure technical terms / literal paper translations: 1 term → max 3; 2+ terms → max 2.',
          ],
        },
        {
          code: 'useful', name: 'Usefulness', tag: 'Takeaway', tagCls: 'badge-muted', veto: false,
          summary: 'Leaves the reader knowing whether to care, how to use it, or with a sharp perspective worth discussing.',
          details: [
            'Purely trivia with no actionable takeaway or perspective → 2.',
            'On Threads, verification details (handles, filenames, commands) placed in self-replies count toward usefulness.',
            'Focusing on trivial source formatting differences (timezone conversion, unit labels) → penalized.',
          ],
        },
        {
          code: 'flow', name: 'Flow', tag: 'Structure', tagCls: 'badge-muted', veto: false,
          summary: 'Smooth transitions between paragraphs and a proper closing (summary, judgment, or genuine question).',
          details: [
            'Ending abruptly on a bare fact or link dump → low score.',
            'Each paragraph should carry one clear idea with natural transitions.',
          ],
        },
        {
          code: 'audience', name: 'Audience Fit', tag: 'Role Persona', tagCls: 'badge-muted', veto: false,
          summary: 'Matches the angle, priorities, and vocabulary of the persona’s target readers in role.toml.',
          details: [
            'Writing for academic researchers or misaligning reader context → low score.',
            'Respects regional reader context (Taiwan ZH-TW vs Mainland ZH-CN).',
          ],
        },
        {
          code: 'human', name: 'Human Voice', tag: 'X/Threads ≥ 4', tagCls: 'badge-accent', veto: false,
          summary: 'Varied sentence lengths, genuine personal reaction/judgment, natural cadence, free of AI clichés.',
          details: [
            'Parallelism, em-dash overuse, clichés, or hedging every paragraph ("wait and see") → low score.',
            'Ending every paragraph with a punchy verdict, using "First/Second/Third", or forcing signature catchphrases → max 2.',
          ],
        },
        {
          code: 'format_fit', name: 'Format Execution', tag: 'Angle & Format', tagCls: 'badge-muted', veto: false,
          summary: 'Delivers on the chosen angle and format (humorous, explainer, hands-on trial, Q&A, rabbit hole, etc.).',
          details: [
            'Humor must be fact-based, funny rather than snarky, and original (relying only on quoted netizen jokes → max 2).',
            'Trials require key conditions & numbers (relaxed on social posts: what was tested, baseline, and headline gap).',
            'F18 Rabbit Hole missing clear separation of Known Facts vs Speculation → max 2.',
          ],
        },
        {
          code: 'tone', name: 'Tone', tag: 'All Platforms ≥ 4', tagCls: 'badge-success', veto: false,
          summary: 'Constructive, sharing, and informative — not nitpicking, cynical, or dunking on products.',
          details: [
            '5: Focused on sharing/explaining; at most one caveat framed as a usage condition or advice (neutral & substantive also scores 5).',
            '4: Mostly friendly with 1–2 slightly snarky lines; 3: Half criticism or ends discouragingly.',
            '1–2: Whole post tries to debunk/mock official claims or disguises ranting as humor.',
          ],
        },
        {
          code: 'fair', name: 'Fairness / Non-Misleading', tag: '≤ 2 Veto', tagCls: 'badge-danger', veto: true,
          summary: 'An unfamiliar reader will not misunderstand who is affected, timing, causality, scale, or the main point.',
          details: [
            '5: Qualifying conditions appear on first mention of any reader-impacting claim; aligns with the source’s main thesis.',
            '3: Conditions appear too late (para 2+) or footnotes take over too much space.',
            '1–2 (Veto): Presenting edge-case/minority conditions as universal, inflating exceptions into the main point, or shifting risk subjects (G42).',
          ],
        },
        {
          code: 'faithful', name: 'Faithfulness', tag: '≤ 2 Veto', tagCls: 'badge-danger', veto: true,
          summary: 'Every objective fact, number, and quote traces back to 00_sources — zero fabrication or fake hands-on tests.',
          details: [
            'Fabricated facts, unsourced news, or unverified first-person testing → immediate 1 (Veto).',
            'Swapping cause/mechanism for a slightly different synonym or adding unsupported modifiers → max 4; meaning distortion → ≤ 2.',
            'Author’s first-person opinions and obvious figurative metaphors ("It’s like…") are not penalized.',
          ],
        },
      ],
      features: [
        { code: 'F1', text: 'Short opening with payoff, result, or reader relevance visible immediately; no bare announcements or question openers.' },
        { code: 'F2', text: 'Accessible to target readers: no jargon stacking, obscure terms explained in plain language.' },
        { code: 'F3', text: 'Includes a concrete number and explains what it actually means.' },
        { code: 'F4', text: 'Delivers clear value: whether to care, how to use it, or a discussable take.' },
        { code: 'F5', text: 'Genuine reactions and concrete details — not a dry press release or generic hype; sharing tone.' },
        { code: 'F6', text: 'Broad reader appeal (tech workers & engineers), not niche academic-only trivia.' },
        { code: 'F7', text: 'Cohesive narrative arc with smooth paragraph transitions and a clear wrap-up.' },
        { code: 'F8', text: 'Introduces the main subject clearly on first mention so readers never have to guess.' },
        { code: 'F9', text: 'Reads like a real person: varied rhythm, real judgment, not hedging every paragraph.' },
      ],
    },
  };

  const state = {
    lang: localStorage.getItem('tw_report_lang') || 'zh',
    theme: localStorage.getItem('tw_report_theme') || 'light',
    expandedRubric: new Set(),
    explorerMode: 'published', // 'published' | 'drafts'
    platformFilter: 'all',
    sourceFilter: 'all',
    sortBy: 'likes',
    search: '',
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('tw_report_theme', state.theme);
  }

  function renderStaticI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-Hant' : 'en';
    document.getElementById('btnZh').classList.toggle('active', state.lang === 'zh');
    document.getElementById('btnEn').classList.toggle('active', state.lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      const val = I18N[state.lang][k];
      if (typeof val === 'string') el.textContent = val;
    });

    const gen = DATA.generated_at || '';
    document.getElementById('generatedMeta').textContent = `${t('generatedPrefix')}${gen}`;
    document.getElementById('footerTime').textContent = `${t('generatedPrefix')}${gen}`;
    document.getElementById('searchInput').placeholder = t('searchPlaceholder');

    const allExpanded = state.expandedRubric.size === t('rubric').length;
    document.getElementById('btnToggleAllRubric').textContent = allExpanded ? t('collapseAll') : t('expandAll');
  }

  function renderKPIs() {
    let totalScored = 0, totalPassed = 0;
    PLATFORMS_ZH.forEach((p) => {
      const s = DATA.ai_scores[p];
      if (s) { totalScored += s.scored; totalPassed += s.passed; }
    });
    const passPct = totalScored ? ((totalPassed / totalScored) * 100).toFixed(1) : '0.0';

    let totalPosts = 0, twPosts = 0, crPosts = 0, totalLikes = 0, maxLikes = 0;
    PLATFORMS_ZH.forEach((p) => {
      const e = DATA.engagement[p];
      if (e) {
        totalPosts += e.total;
        twPosts += e.tw_count;
        crPosts += e.crawled_count;
        if (e.likes_sum) totalLikes += e.likes_sum;
        if (e.likes_max && e.likes_max > maxLikes) maxLikes = e.likes_max;
      }
    });

    const cards = [
      { label: t('kpiScored'), val: `${passPct}%`, sub: t('kpiScoredSub')(totalPassed, totalScored) },
      { label: t('kpiPublished'), val: `${totalPosts}`, sub: t('kpiPublishedSub')(twPosts, crPosts) },
      { label: t('kpiLikes'), val: totalLikes.toLocaleString(), sub: t('kpiLikesSub') },
      { label: t('kpiTop'), val: `${maxLikes}`, sub: t('kpiTopSub') },
    ];

    document.getElementById('kpiGrid').innerHTML = cards.map((c) => `
      <div class="kpi-card">
        <div class="kpi-label">${esc(c.label)}</div>
        <div class="kpi-value mono">${esc(c.val)}</div>
        <div class="kpi-sub">${esc(c.sub)}</div>
      </div>
    `).join('');
  }

  function renderCriteria() {
    document.getElementById('ruleCards').innerHTML = t('ruleCards').map((r) => `
      <div class="rule-card">
        <div class="rule-card-head">
          <h3>${esc(r.title)}</h3>
          <span class="badge ${r.cls}">${esc(r.badge)}</span>
        </div>
        <p>${esc(r.text)}</p>
      </div>
    `).join('');

    const cols = t('cols');
    const pNames = t('platforms');
    const rows = t('thresholds').map((r) => `
      <tr>
        <td><strong>${esc(pNames[r.p] || r.p)}</strong></td>
        <td class="mono">${esc(r.avg)}</td>
        <td class="mono">${esc(r.human)}</td>
        <td class="mono">${esc(r.clear)}</td>
        <td class="mono">${esc(r.tone)}</td>
        <td class="mono">${esc(r.fair)}</td>
        <td>${esc(r.confirm)}</td>
      </tr>
    `).join('');

    document.getElementById('thresholdTable').innerHTML = `
      <thead>
        <tr>
          <th>${esc(cols.platform)}</th>
          <th>${esc(cols.avg)}</th>
          <th>${esc(cols.human)}</th>
          <th>${esc(cols.clear)}</th>
          <th>${esc(cols.tone)}</th>
          <th>${esc(cols.fair)}</th>
          <th>${esc(cols.confirm)}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    `;

    document.getElementById('hardChecksGrid').innerHTML = t('hardChecks').map((c) => `
      <div class="check-box">
        <div class="check-box-head">
          <h4>${esc(c.mod)}</h4>
          <span class="badge ${c.cls}">${esc(c.level)}</span>
        </div>
        <ul>${c.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
      </div>
    `).join('');
  }

  function renderRubric() {
    const items = t('rubric');
    document.getElementById('rubricGrid').innerHTML = items.map((r) => {
      const open = state.expandedRubric.has(r.code);
      return `
        <article class="rubric-card ${r.veto ? 'veto-card' : ''}">
          <div class="rubric-top">
            <div class="rubric-title">
              <span class="rubric-code mono">${esc(r.code)}</span>
              <span class="rubric-name">${esc(r.name)}</span>
            </div>
            <span class="badge ${r.tagCls}">${esc(r.tag)}</span>
          </div>
          <p class="rubric-summary">${esc(r.summary)}</p>
          ${open ? `
            <div class="rubric-details">
              <ul>${r.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
            </div>
          ` : ''}
          <button type="button" class="rubric-toggle" data-rubric-toggle="${esc(r.code)}">
            ${esc(open ? t('hideDetails') : t('showDetails'))}
          </button>
        </article>
      `;
    }).join('');

    document.getElementById('featuresGrid').innerHTML = t('features').map((f) => `
      <div class="feature-item">
        <span class="feature-code mono">${esc(f.code)}</span>
        <span>${esc(f.text)}</span>
      </div>
    `).join('');
  }

  function renderAiScores() {
    const cols = t('cols');
    const pNames = t('platforms');
    const rubricMap = Object.fromEntries(t('rubric').map((r) => [r.code, r.name]));

    const rows = PLATFORMS_ZH.map((p) => {
      const s = DATA.ai_scores[p];
      if (!s) return '';
      const entries = Object.entries(s.dims || {}).filter(([, v]) => typeof v === 'number');
      entries.sort((a, b) => a[1] - b[1]);
      const low = entries[0];
      const lowText = low ? `${rubricMap[low[0]] || low[0]} (${low[1].toFixed(2)})` : t('na');
      return `
        <tr>
          <td>
            <span class="dot" style="background:${PLATFORM_COLORS[p]}; margin-right:6px;"></span>
            <strong>${esc(pNames[p])}</strong>
          </td>
          <td class="num mono">${s.active}</td>
          <td class="num mono">${s.scored}</td>
          <td>
            <div class="pass-bar-wrap">
              <div class="pass-bar"><div class="pass-bar-fill" style="width:${s.pass_rate}%"></div></div>
              <span class="mono" style="font-weight:600;">${s.pass_rate.toFixed(1)}%</span>
            </div>
          </td>
          <td class="num mono">${s.mean?.toFixed(2) ?? '—'} / ${s.median?.toFixed(2) ?? '—'}</td>
          <td class="num mono">${s.min?.toFixed(2) ?? '—'}–${s.max?.toFixed(2) ?? '—'}</td>
          <td class="mono">${esc(lowText)}</td>
        </tr>
      `;
    }).join('');

    document.getElementById('aiSummaryTable').innerHTML = `
      <thead>
        <tr>
          <th>${esc(cols.platform)}</th>
          <th class="num">${esc(cols.active)}</th>
          <th class="num">${esc(cols.scored)}</th>
          <th>${esc(cols.passRate)}</th>
          <th class="num">${esc(cols.meanMed)}</th>
          <th class="num">${esc(cols.range)}</th>
          <th>${esc(cols.lowest)}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    `;

    document.getElementById('dimLegend').innerHTML = PLATFORMS_ZH.map((p) => `
      <span class="legend-item">
        <span class="dot" style="background:${PLATFORM_COLORS[p]}"></span>
        ${esc(pNames[p])}
      </span>
    `).join('');

    const dims = ['hook', 'clear', 'useful', 'flow', 'audience', 'human', 'format_fit', 'tone', 'fair', 'faithful'];
    document.getElementById('dimChart').innerHTML = dims.map((d) => {
      const bars = PLATFORMS_ZH.map((p) => {
        const val = DATA.ai_scores[p]?.dims?.[d];
        const pct = typeof val === 'number' ? Math.min(100, (val / 5) * 100) : 0;
        return `
          <div class="bar-line" title="${esc(pNames[p])}: ${val ?? '—'}">
            <div class="bar-track">
              <div class="bar-fill" style="width:${pct.toFixed(1)}%; background:${PLATFORM_COLORS[p]}"></div>
            </div>
            <span class="bar-val mono">${typeof val === 'number' ? val.toFixed(2) : '—'}</span>
          </div>
        `;
      }).join('');

      return `
        <div class="dim-row">
          <div class="dim-label">
            ${esc(rubricMap[d] || d)}
            <small class="mono">${esc(d)}</small>
          </div>
          <div class="dim-bars">${bars}</div>
        </div>
      `;
    }).join('');
  }

  function renderEngagement() {
    const pNames = t('platforms');
    const L = t('engLabels');

    document.getElementById('engGrid').innerHTML = PLATFORMS_ZH.map((p) => {
      const e = DATA.engagement[p] || {};
      const hasM = e.with_metrics > 0;
      const note = p === 'threads' ? L.noteThreads : (p === 'medium-zh-tw' ? L.noteMedium : '');
      return `
        <div class="eng-card">
          <div class="eng-card-head">
            <strong><span class="dot" style="background:${PLATFORM_COLORS[p]}; margin-right:6px;"></span>${esc(pNames[p])}</strong>
            <span class="badge badge-muted mono">${e.total ?? 0} ${esc(L.postsUnit)}</span>
          </div>
          <div class="eng-stat-row"><span>${esc(L.likesSum)}</span><span class="mono">${hasM ? e.likes_sum.toLocaleString() : '—'}</span></div>
          <div class="eng-stat-row"><span>${esc(L.likesAvgMed)}</span><span class="mono">${hasM ? `${e.likes_avg} / ${e.likes_med}` : '—'}</span></div>
          <div class="eng-stat-row"><span>${esc(L.likesMax)}</span><span class="mono">${hasM ? e.likes_max : '—'}</span></div>
          <div class="eng-stat-row"><span>${esc(L.repliesSum)}</span><span class="mono">${hasM ? e.replies_sum : '—'}</span></div>
          ${note ? `<p style="margin:8px 0 0; font-size:11.5px; color:var(--text-muted);">${esc(note)}</p>` : ''}
        </div>
      `;
    }).join('');

    const vsPlatforms = ['threads', 'zhihu', 'zhihu-post'];
    let maxAvg = 1;
    vsPlatforms.forEach((p) => {
      const e = DATA.engagement[p] || {};
      maxAvg = Math.max(maxAvg, e.tw_likes_avg || 0, e.crawled_likes_avg || 0);
    });

    document.getElementById('vsChart').innerHTML = vsPlatforms.map((p) => {
      const e = DATA.engagement[p] || {};
      const twAvg = e.tw_likes_avg ?? 0;
      const crAvg = e.crawled_likes_avg ?? 0;
      const twPct = (twAvg / maxAvg) * 100;
      const crPct = (crAvg / maxAvg) * 100;
      return `
        <div class="vs-row">
          <div><strong>${esc(pNames[p])}</strong></div>
          <div class="vs-bars">
            <div class="vs-bar-line">
              <span>${esc(L.twBar)} (${e.tw_count})</span>
              <div class="bar-track"><div class="bar-fill" style="width:${twPct.toFixed(1)}%; background:var(--accent)"></div></div>
              <span class="mono" style="text-align:right; font-weight:600;">${twAvg} ${esc(L.avgLikesUnit)}</span>
            </div>
            <div class="vs-bar-line">
              <span>${esc(L.crawledBar)} (${e.crawled_count})</span>
              <div class="bar-track"><div class="bar-fill" style="width:${crPct.toFixed(1)}%; background:var(--text-muted)"></div></div>
              <span class="mono" style="text-align:right;">${crAvg} ${esc(L.avgLikesUnit)}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderExplorerControls() {
    const pNames = t('platforms');
    const pills = [
      { id: 'all', label: t('allPlatforms') },
      ...PLATFORMS_ZH.map((p) => ({ id: p, label: pNames[p] })),
    ];
    document.getElementById('platformFilters').innerHTML = pills.map((p) => `
      <button type="button" class="pill ${state.platformFilter === p.id ? 'active' : ''}" data-pfilter="${esc(p.id)}">
        ${esc(p.label)}
      </button>
    `).join('');

    const srcEl = document.getElementById('sourceFilter');
    if (state.explorerMode === 'published') {
      srcEl.innerHTML = `
        <option value="all">${esc(t('srcAll'))}</option>
        <option value="tw">${esc(t('srcTw'))}</option>
        <option value="crawled">${esc(t('srcCrawled'))}</option>
      `;
    } else {
      srcEl.innerHTML = `
        <option value="all">${esc(t('srcAll'))}</option>
        <option value="pass">${esc(t('srcPass'))}</option>
        <option value="fail">${esc(t('srcFail'))}</option>
      `;
    }
    if (![...srcEl.options].some((o) => o.value === state.sourceFilter)) {
      state.sourceFilter = 'all';
    }
    srcEl.value = state.sourceFilter;

    const sortEl = document.getElementById('sortSelect');
    if (state.explorerMode === 'published') {
      sortEl.innerHTML = `
        <option value="likes">${esc(t('sortLikes'))}</option>
        <option value="date">${esc(t('sortDate'))}</option>
        <option value="ai">${esc(t('sortAi'))}</option>
      `;
    } else {
      sortEl.innerHTML = `
        <option value="ai">${esc(t('sortAi'))}</option>
        <option value="date">${esc(t('sortDate'))}</option>
      `;
      if (state.sortBy === 'likes') state.sortBy = 'ai';
    }
    sortEl.value = state.sortBy;

    document.getElementById('tabPublished').classList.toggle('active', state.explorerMode === 'published');
    document.getElementById('tabDrafts').classList.toggle('active', state.explorerMode === 'drafts');
  }

  function renderExplorerTable() {
    const cols = t('cols');
    const pNames = t('platforms');
    const q = state.search.trim().toLowerCase();

    if (state.explorerMode === 'published') {
      const all = DATA.posts || [];
      let list = all.filter((x) => {
        if (state.platformFilter !== 'all' && x.platform !== state.platformFilter) return false;
        if (state.sourceFilter === 'tw' && !x.from_tw) return false;
        if (state.sourceFilter === 'crawled' && x.from_tw) return false;
        if (q && !(x.slug.toLowerCase().includes(q) || x.snippet.toLowerCase().includes(q))) return false;
        return true;
      });

      list = [...list].sort((a, b) => {
        if (state.sortBy === 'likes') return (b.likes ?? -1) - (a.likes ?? -1) || (b.date || '').localeCompare(a.date || '');
        if (state.sortBy === 'ai') return (b.ai_avg ?? -1) - (a.ai_avg ?? -1) || (b.likes ?? -1) - (a.likes ?? -1);
        return (b.date || '').localeCompare(a.date || '');
      });

      document.getElementById('tableMeta').textContent = t('showingRows')(list.length, all.length);
      const rows = list.map((x) => `
        <tr>
          <td class="mono" style="white-space:nowrap;">${esc(x.date || '—')}</td>
          <td style="white-space:nowrap;">
            <span class="dot" style="background:${PLATFORM_COLORS[x.platform]}; margin-right:5px;"></span>
            ${esc(pNames[x.platform] || x.platform)}
          </td>
          <td><span class="badge ${x.from_tw ? 'badge-accent' : 'badge-muted'}">${esc(x.from_tw ? t('twTag') : t('crawledTag'))}</span></td>
          <td class="snippet-cell">
            ${x.slug ? `<span class="snippet-slug mono">${esc(x.slug)}</span>` : ''}
            ${esc(x.snippet)}
          </td>
          <td class="num mono" style="font-weight:600;">${x.likes !== null && x.likes !== undefined ? x.likes : '—'}</td>
          <td class="num mono">${x.replies !== null && x.replies !== undefined ? x.replies : '—'}</td>
          <td class="num mono">
            ${x.ai_avg !== null && x.ai_avg !== undefined
              ? `<span class="badge ${x.ai_pass ? 'badge-success' : 'badge-warn'}">${x.ai_avg.toFixed(2)}</span>`
              : '—'}
          </td>
          <td>${x.url ? `<a class="post-link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(t('openLink'))}</a>` : '—'}</td>
        </tr>
      `).join('');

      document.getElementById('explorerTable').innerHTML = `
        <thead>
          <tr>
            <th>${esc(cols.date)}</th>
            <th>${esc(cols.platform)}</th>
            <th>${esc(cols.source)}</th>
            <th>${esc(cols.content)}</th>
            <th class="num">${esc(cols.likes)}</th>
            <th class="num">${esc(cols.replies)}</th>
            <th class="num">${esc(cols.aiAvg)}</th>
            <th>${esc(cols.link)}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      `;
    } else {
      const all = DATA.scored_drafts || [];
      let list = all.filter((x) => {
        if (state.platformFilter !== 'all' && x.platform !== state.platformFilter) return false;
        if (state.sourceFilter === 'pass' && !x.passed) return false;
        if (state.sourceFilter === 'fail' && x.passed) return false;
        if (q && !(x.slug.toLowerCase().includes(q) || x.snippet.toLowerCase().includes(q))) return false;
        return true;
      });

      list = [...list].sort((a, b) => {
        if (state.sortBy === 'date') return (b.created_at || '').localeCompare(a.created_at || '');
        return (b.avg ?? -1) - (a.avg ?? -1);
      });

      document.getElementById('tableMeta').textContent = t('showingRows')(list.length, all.length);
      const rows = list.map((x) => `
        <tr>
          <td class="mono" style="white-space:nowrap;">${esc(x.created_at || '—')}</td>
          <td style="white-space:nowrap;">
            <span class="dot" style="background:${PLATFORM_COLORS[x.platform]}; margin-right:5px;"></span>
            ${esc(pNames[x.platform] || x.platform)}
          </td>
          <td class="mono">v${x.version}</td>
          <td><span class="badge ${x.passed ? 'badge-success' : 'badge-danger'}">${esc(x.passed ? t('pass') : t('fail'))}</span></td>
          <td class="num mono" style="font-weight:700;">${x.avg.toFixed(2)}</td>
          <td class="num mono">${x.dims.human ?? '—'}</td>
          <td class="num mono">${x.dims.clear ?? '—'}</td>
          <td class="num mono">${x.dims.tone ?? '—'}</td>
          <td class="num mono">${x.dims.fair ?? '—'}</td>
          <td class="snippet-cell">
            <span class="snippet-slug mono">${esc(x.slug)}</span>
            ${esc(x.snippet)}
          </td>
        </tr>
      `).join('');

      document.getElementById('explorerTable').innerHTML = `
        <thead>
          <tr>
            <th>${esc(cols.date)}</th>
            <th>${esc(cols.platform)}</th>
            <th>${esc(cols.version)}</th>
            <th>${esc(cols.status)}</th>
            <th class="num">${esc(cols.avg)}</th>
            <th class="num">${esc(cols.human)}</th>
            <th class="num">${esc(cols.clear)}</th>
            <th class="num">${esc(cols.tone)}</th>
            <th class="num">${esc(cols.fair)}</th>
            <th>${esc(cols.content)}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      `;
    }
  }

  function renderAll() {
    renderStaticI18n();
    renderKPIs();
    renderCriteria();
    renderRubric();
    renderAiScores();
    renderEngagement();
    renderExplorerControls();
    renderExplorerTable();
  }

  // Event bindings
  document.getElementById('btnZh').addEventListener('click', () => {
    state.lang = 'zh';
    localStorage.setItem('tw_report_lang', 'zh');
    renderAll();
  });

  document.getElementById('btnEn').addEventListener('click', () => {
    state.lang = 'en';
    localStorage.setItem('tw_report_lang', 'en');
    renderAll();
  });

  document.getElementById('btnTheme').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme();
  });

  document.getElementById('btnToggleAllRubric').addEventListener('click', () => {
    const all = t('rubric');
    if (state.expandedRubric.size === all.length) {
      state.expandedRubric.clear();
    } else {
      all.forEach((r) => state.expandedRubric.add(r.code));
    }
    renderStaticI18n();
    renderRubric();
  });

  document.getElementById('rubricGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-rubric-toggle]');
    if (!btn) return;
    const code = btn.getAttribute('data-rubric-toggle');
    if (state.expandedRubric.has(code)) state.expandedRubric.delete(code);
    else state.expandedRubric.add(code);
    renderStaticI18n();
    renderRubric();
  });

  document.getElementById('tabPublished').addEventListener('click', () => {
    state.explorerMode = 'published';
    state.sourceFilter = 'all';
    state.sortBy = 'likes';
    renderExplorerControls();
    renderExplorerTable();
  });

  document.getElementById('tabDrafts').addEventListener('click', () => {
    state.explorerMode = 'drafts';
    state.sourceFilter = 'all';
    state.sortBy = 'ai';
    renderExplorerControls();
    renderExplorerTable();
  });

  document.getElementById('platformFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pfilter]');
    if (!btn) return;
    state.platformFilter = btn.getAttribute('data-pfilter');
    renderExplorerControls();
    renderExplorerTable();
  });

  document.getElementById('sourceFilter').addEventListener('change', (e) => {
    state.sourceFilter = e.target.value;
    renderExplorerTable();
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderExplorerTable();
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderExplorerTable();
  });

  applyTheme();
  renderAll();
})();
