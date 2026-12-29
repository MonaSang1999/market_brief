const BRIEF_DATA = {
  date: { en: "December 29, 2026", zh: "2026年12月29日" },
  headline: { en: "US strike on Cuba and chip curbs lift dollar; year-end trading stays thin", zh: "美军打击古巴与芯片管制推升美元，年末交投清淡" },
  sources: {
    international: [
      { name: "Financial Times", zh: "金融时报", highlight: true },
      { name: "Bloomberg", zh: "彭博社", highlight: false },
      { name: "Reuters", zh: "路透社", highlight: false },
      { name: "New York Times", zh: "纽约时报", highlight: false },
      { name: "New Yorker", zh: "纽约客", highlight: false },
      { name: "Wall Street Journal", zh: "华尔街日报", highlight: true },
      { name: "Morgan Stanley", zh: "摩根士丹利", highlight: true, tag: "Strategy Note" },
      { name: "Goldman Sachs", zh: "高盛", highlight: true, tag: "Weekly Outlook" },
      { name: "JPMorgan", zh: "摩根大通", highlight: true, tag: "Weekly Outlook" },
      { name: "BlackRock", zh: "贝莱德", highlight: false, tag: "Investment Ideas" }
    ],
    domestic: [
      { name: "财新网", en: "Caixin" },
      { name: "21世纪经济报道", en: "21st Century Business Herald" },
      { name: "华尔街见闻", en: "Wall Street CN" },
      { name: "财联社", en: "Cailian Press" },
      { name: "证券时报", en: "Securities Times" },
      { name: "新华社", en: "Xinhua" },
      { name: "人民日报", en: "People's Daily" },
      { name: "央视新闻", en: "CCTV News" }
    ]
  },
  regions: {
    china: { name: { en: "China", zh: "中国" }, flag: "🇨🇳", news: [
      {
        id: "cn1", category: "capital_market", source: "中国证券报",
        investment_advice: { en: "Focus on quality A+H issuers and hard-tech listings; avoid retail oversubscription chases.", zh: "关注优质A+H与硬科技新股，避免盲目追高散户超额认购。" },
        parts: [
          { type: "seg", text: { en: "HKEX hosted 135 listings in 2026, a five-year high, with 12 more cleared to list.", zh: "港交所年内已有135家公司上市，创近五年新高，另有12家过聆讯。" }, what_it_means: { en: "Hong Kong has regained its role as the primary offshore equity funding hub.", zh: "香港重回中企境外股权融资主渠道。" }, why_it_happened: { en: "A+H dual listings and hard-tech issuers met strong institutional demand.", zh: "A+H与硬科技供给叠加机构需求回暖。" }, where_it_leads: { en: "2027 shifts from volume to issuer quality as supply stays ample.", zh: "2027年供给仍足，竞争从融资规模转向发行人质量。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Yaoxin Micro and Kunlun New Material drew 3,371x and 1,944x retail subscriptions.", zh: "瑶芯微、昆仑新材公开发售分别获3371倍与1944倍认购。" }, what_it_means: { en: "Retail appetite for semiconductor names remains intense despite weak secondary trading.", zh: "二级市场偏弱，但散户打新半导体热情未减。" }, why_it_happened: { en: "Small float and chip-localisation themes amplified scarcity pricing.", zh: "小发行盘与国产替代主题放大稀缺溢价。" }, where_it_leads: { en: "Listing-day volatility and uneven aftermarket performance are likely.", zh: "上市首日波动与后续分化都将加剧。" } }
        ]
      },
      {
        id: "cn2", category: "capital_market", source: "观点网",
        investment_advice: { en: "Prefer central-SOE property bonds with short duration; credit spread compression looks priced in.", zh: "优选央企地产短久期债券，利差压缩空间已有限。" },
        parts: [
          { type: "seg", text: { en: "Poly Developments won registration for an RMB 8.5bn medium-term note programme.", zh: "保利发展获交易商协会接受85亿元中期票据注册。" }, what_it_means: { en: "Central SOEs retain smooth bond market access at falling funding costs.", zh: "央企融资通道顺畅，边际成本继续下行。" }, why_it_happened: { en: "Prior 5-year MTNs priced at 2.20%-2.30%, below legacy debt cost.", zh: "此前5年期中票票息2.20%-2.30%，低于存量负债成本。" }, where_it_leads: { en: "A 143bn exchange bond filing and 20bn private placement keep refinancing active.", zh: "143亿元公司债与50亿元定转接续，再融资延续。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Total approved and pending financing lines reach RMB 50.8bn across three channels.", zh: "可转债、中票、公司债三线上限合计达508亿元。" }, what_it_means: { en: "Debt capacity is ample but sales recovery determines real drawdown.", zh: "额度充裕，实际提款仍取决于销售去化。" }, why_it_happened: { en: "Contract liabilities fell RMB 9.65bn and completions dropped 48% year on year.", zh: "合同负债减少96.5亿元，竣工面积同比降48%。" }, where_it_leads: { en: "New lines mainly refinance maturing debt unless core-city sales rebound.", zh: "若核心城市销售不回暖，新额度更多用于债务置换。" } }
        ]
      },
      {
        id: "cn3", category: "capital_market", source: "证券时报",
        investment_advice: { en: "Buyback plans support sentiment, but cash flow and cancellation matter more than announcements.", zh: "回购托底情绪，需甄别现金流与注销比例而非公告规模。" },
        parts: [
          { type: "seg", text: { en: "Hong Kong internet and media firms stepped up buybacks after 40%-plus index drops this year.", zh: "恒生互联网科技与传媒指数年内跌超40%，相关公司集中回购。" }, what_it_means: { en: "Management is signalling valuation bottoming through real cash returns.", zh: "管理层以真金白银回购释放估值见底信号。" }, why_it_happened: { en: "Tencent, Kuaishou, Bilibili and Baidu face persistent multiple compression.", zh: "腾讯、快手、B站与百度估值持续受压。" }, where_it_leads: { en: "Kuaishou gained over 12% since late November, outperforming Hang Seng Tech.", zh: "快手11月底以来涨超12%，明显跑赢恒生科技。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Nanshan Aluminium pledged RMB 300-600m of buybacks solely for cancellation.", zh: "南山铝业拟3亿至6亿元回购股份并全部注销减资。" }, what_it_means: { en: "Cancellation directly lifts per-share earnings and shareholder return.", zh: "注销式回购直接增厚每股收益与股东回报。" }, why_it_happened: { en: "Low-cost relending and state-owned market-cap management rules support buybacks.", zh: "低成本再贷款与市值管理考核推动回购。" }, where_it_leads: { en: "Expect more cancellation-driven returns from cash-rich SOEs.", zh: "现金流充裕的国企有望跟进注销式回购。" } }
        ]
      },
      {
        id: "cn4", category: "stock", source: "华尔街见闻",
        investment_advice: { en: "Stay barbell: high-dividend SOEs plus domestic substitution names; watch year-end volume.", zh: "维持红利加国产替代哑铃配置，留意年末缩量风险。" },
        parts: [
          { type: "seg", text: { en: "Shanghai Composite fell 0.11% to 3,553.67 and Shenzhen Component dropped 0.34%.", zh: "沪指收跌0.11%报3553.67点，深成指跌0.34%。" }, what_it_means: { en: "A-shares ended the session mixed with subdued turnover of RMB 1.13tn.", zh: "A股涨跌不一，成交1.13万亿元，交投偏淡。" }, why_it_happened: { en: "Chip export-curb worries offset support from policy stabilisation measures.", zh: "芯片管制担忧与稳市政策支撑相互抵消。" }, where_it_leads: { en: "Range-bound trading is likely before the Spring Festival rally window.", zh: "春节前大概率维持区间震荡。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "ChiNext rose 0.23% as optical fibre, machine tools and rare earths led gains.", zh: "创业板指涨0.23%，光纤、工业母机与稀土概念活跃。" }, what_it_means: { en: "Capital rotated into domestic substitution and resource-security themes.", zh: "资金转向自主可控与资源安全主题。" }, why_it_happened: { en: "Export controls on legged robots and rare-earth retaliation expectations raised bets.", zh: "腿式机器人出口管制与稀土反制预期升温。" }, where_it_leads: { en: "Thematic rotation may stay fast with low follow-through ahead.", zh: "题材轮动仍快，持续性偏弱。" } }
        ]
      },
      {
        id: "cn5", category: "stock", source: "央广财经",
        investment_advice: { en: "Avoid sub-RMB 1 and sub-RMB 500m market-cap stocks; delisting risk is rising.", zh: "规避面值退市与市值退市风险股，年末退市节奏加快。" },
        parts: [
          { type: "seg", text: { en: "ST Yijing closed at RMB 0.29 for a 14th straight day below par value.", zh: "*ST亿晶收报0.29元，连续14个交易日低于1元。" }, what_it_means: { en: "Compulsory delisting is now mathematically unavoidable even with six limit-ups.", zh: "即便后续6日连板也无法避开交易类强制退市。" }, why_it_happened: { en: "Market value also stayed under RMB 500m for four sessions.", zh: "收盘总市值3.43亿元，连续4日低于5亿元。" }, where_it_leads: { en: "Year-end delisting pressure will keep small-cap speculative names under stress.", zh: "年末退市压力持续压制绩差小盘股。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "ST Nuotai will resume trading as Nuotai Bio after removing risk warnings.", zh: "ST诺泰停牌一天后撤销风险警示，更名诺泰生物。" }, what_it_means: { en: "Compliance recovery restores normal 20% daily limits and institutional access.", zh: "合规修复恢复20%涨跌幅与机构可投性。" }, why_it_happened: { en: "Regulatory review of the earlier disclosure issue concluded.", zh: "此前风险警示事项完成整改与核查。" }, where_it_leads: { en: "Selective re-rating is possible for companies clearing warnings.", zh: "摘帽个股存在结构性估值修复机会。" } }
        ]
      },
      {
        id: "cn6", category: "stock", source: "华尔街见闻",
        investment_advice: { en: "Wait for offshore liquidity relief before adding Hang Seng Tech; focus on buyback names.", zh: "港股科技待离岸流动性缓和再加仓，优先回购标的。" },
        parts: [
          { type: "seg", text: { en: "Hang Seng fell 1.38% to 22,383.55 and Hang Seng Tech slid 3.48% to 3,495.72.", zh: "恒指跌1.38%报22383.55点，恒生科技跌3.48%失守3500点。" }, what_it_means: { en: "Offshore Chinese equities remain the weakest leg of Greater China assets.", zh: "离岸中资股仍是大中华资产中最弱一环。" }, why_it_happened: { en: "Higher US yields and chip restrictions hit AI and semiconductor names.", zh: "美债收益率高企与芯片管制冲击AI及半导体板块。" }, where_it_leads: { en: "HSBC and Morgan Stanley see Hong Kong liquidity improving only in H2 2027.", zh: "机构预计港股流动性改善要到2027年下半年。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Zhipu fell over 19%, leading declines in domestic AI concept stocks.", zh: "智谱跌逾19%，领跌港股AI概念股。" }, what_it_means: { en: "High-beta AI listings are de-rating as funding costs rise.", zh: "融资成本抬升令高估值AI新股快速去估值。" }, why_it_happened: { en: "Global investors reassess AI monetisation and lock-up supply.", zh: "全球资金重估AI变现节奏与解禁供给。" }, where_it_leads: { en: "Earnings visibility, not narratives, will separate 2027 winners.", zh: "2027年盈利可见度将取代叙事成为定价核心。" } }
        ]
      },
      {
        id: "cn7", category: "macro", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "November industrial profits grew 4.9% year on year, slowing sharply from 20.1% in October.", zh: "11月工业利润同比增4.9%，较10月20.1%明显回落。" }, what_it_means: { en: "Profit momentum is fading after a resource- and AI-led rebound.", zh: "资源与AI拉动后的利润修复动能减弱。" }, why_it_happened: { en: "Steel swung to a loss and explained about 70% of the monthly slowdown.", zh: "钢铁由盈转亏，解释了约七成降幅。" }, where_it_leads: { en: "Upstream margin pressure will weigh on Q4 corporate earnings.", zh: "上游利润率承压将拖累四季度企业盈利。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "January-November industrial profits rose 14.8% to RMB 7.45tn, with computing up 100%.", zh: "1至11月工业利润增14.8%至7.45万亿元，计算机通信翻倍。" }, what_it_means: { en: "Growth remains highly concentrated in tech and upstream commodities.", zh: "增长高度集中于电子与上游资源。" }, why_it_happened: { en: "AI capex and commodity prices lifted high-tech and mining margins.", zh: "AI资本开支与涨价推升高技术、采矿业利润。" }, where_it_leads: { en: "Domestic-demand recovery is needed to broaden profit growth in 2027.", zh: "2027年内需回暖是利润扩散的关键。" } }
        ]
      },
      {
        id: "cn8", category: "macro", source: "国家统计局",
        parts: [
          { type: "seg", text: { en: "Final verification put 2025 nominal GDP at RMB 140.06tn, down RMB 130.6bn from preliminary.", zh: "2025年GDP现价总量最终核实为140.0573万亿元，调减1306亿元。" }, what_it_means: { en: "The level revision is minor and leaves the growth rate unchanged.", zh: "总量小幅下修，增速维持不变。" }, why_it_happened: { en: "Real GDP growth stayed at 5.0% after final accounting adjustments.", zh: "不变价同比增长仍为5.0%。" }, where_it_leads: { en: "A stable base supports the 2027 growth target without mechanical drag.", zh: "基数稳定，对2027年增速目标无机械拖累。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "China's 2026 statistical bulletin will be released on February 28, 2027.", zh: "2026年国民经济和社会发展统计公报将于2月28日发布。" }, what_it_means: { en: "Investors get a full-year check on policy targets and structural shifts.", zh: "全年目标完成情况与结构变化将迎来系统核验。" }, why_it_happened: { en: "Annual verification follows the standard statistical calendar.", zh: "按年度统计发布惯例安排。" }, where_it_leads: { en: "Consumption and PPI readings will shape March policy expectations.", zh: "消费与PPI数据将左右3月政策预期。" } }
        ]
      },
      {
        id: "cn9", category: "macro", source: "证券日报",
        parts: [
          { type: "seg", text: { en: "The first batch of five-year pension wealth products all matured with annualised returns above 2%.", zh: "首批5年期养老理财全部到期，4只产品年化收益均超2%。" }, what_it_means: { en: "Low-volatility fixed-income products delivered steady compounding in a falling-rate cycle.", zh: "利率下行周期中，固收为主产品兑现稳健复利。" }, why_it_happened: { en: "Cumulative returns ranged from 11.03% to 15.31% over five years.", zh: "五年累计收益率介于11.03%至15.31%。" }, where_it_leads: { en: "Long-duration pension products will draw more household savings.", zh: "长期养老产品对居民储蓄吸引力上升。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Returns diverged across products despite the common fixed-income tilt.", zh: "各产品收益表现仍有分化。" }, what_it_means: { en: "Asset allocation and credit selection drove the spread.", zh: "资产配置与信用选择决定收益差距。" }, why_it_happened: { en: "Bond yield decline was partly offset by equity and credit exposure differences.", zh: "债市下行红利与权益、信用风险敞口差异并存。" }, where_it_leads: { en: "Product due diligence matters more than headline annualised yields.", zh: "选品能力比表面年化收益率更重要。" } }
        ]
      },
      {
        id: "cn10", category: "policy", source: "中国人民银行",
        parts: [
          { type: "seg", text: { en: "PBOC will inject RMB 200bn via 7-day reverse repos on December 29.", zh: "央行12月29日开展2000亿元7天期逆回购操作。" }, what_it_means: { en: "Policy keeps year-end interbank liquidity ample without broad easing.", zh: "跨年流动性合理充裕，信号稳健中性。" }, why_it_happened: { en: "Fixed-quantity, multiple-price bidding meets calendar-driven cash demand.", zh: "固定数量、多重价位中标回应跨年资金需求。" }, where_it_leads: { en: "Short-end funding costs should stay contained into January.", zh: "短端资金利率有望平稳跨入1月。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The operation uses fixed amount and rate tenders with multiple-price bidding.", zh: "操作采用固定数量、利率招标、多重价位中标。" }, what_it_means: { en: "Auction reform preserves price discovery while anchoring the 1.4% policy rate.", zh: "招标机制兼顾价格发现与1.4%政策利率锚。" }, why_it_happened: { en: "PBOC has normalised this format for routine liquidity management.", zh: "该方式已成为日常流动性管理常规工具。" }, where_it_leads: { en: "A January RRR or rate cut still depends on credit and FX conditions.", zh: "1月降准降息仍取决于信贷与汇率约束。" } }
        ]
      },
      {
        id: "cn11", category: "policy", source: "央视新闻",
        parts: [
          { type: "seg", text: { en: "The PBOC Law revision draft adds an explicit macroprudential management objective.", zh: "中国人民银行法修改草案拟明确宏观审慎管理目标。" }, what_it_means: { en: "Systemic-risk prevention gains statutory status alongside monetary policy.", zh: "防范系统性风险与货币政策并列获得法律定位。" }, why_it_happened: { en: "Legislators responded to calls for a formal two-pillar framework.", zh: "回应双支柱框架制度化的审议意见。" }, where_it_leads: { en: "Coordination with housing, credit and capital-market stabilisation will deepen.", zh: "与地产、信贷及稳市政策的协同将加强。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The draft defines the goal as safeguarding financial-system health and stability.", zh: "草案明确目标是维护金融体系整体健康与稳定。" }, what_it_means: { en: "Macroprudential tools can be deployed earlier in the credit cycle.", zh: "宏观审慎工具可更前置地逆周期启用。" }, why_it_happened: { en: "Second reading follows public consultation after June's first review.", zh: "6月初审后经公开征求意见进入二次审议。" }, where_it_leads: { en: "Expect clearer rules on systemic-risk disposal and platform oversight.", zh: "系统性风险处置与金融基础设施监管规则将更清晰。" } }
        ]
      },
      {
        id: "cn12", category: "policy", source: "新华社",
        parts: [
          { type: "seg", text: { en: "The AI Law draft entered its first legislative reading with six chapters and 81 articles.", zh: "人工智能法草案提请初审，共6章81条。" }, what_it_means: { en: "China is codifying tiered governance across the full AI lifecycle.", zh: "中国以分级分类与全生命周期治理规范AI发展。" }, why_it_happened: { en: "Policymakers balance innovation support against safety and risk control.", zh: "立法兼顾技术研发应用与风险防治。" }, where_it_leads: { en: "Compliance spending on AI safety and data governance will rise.", zh: "AI安全与数据合规投入将持续抬升。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Export controls on legged-robot components took effect on December 29.", zh: "部分腿式机器人相关物项出口管制12月29日实施。" }, what_it_means: { en: "Beijing is extending strategic export controls to embodied-AI hardware.", zh: "出口管制延伸至具身智能硬件领域。" }, why_it_happened: { en: "Commerce Ministry and Customs issued the joint 2026 announcement No. 63.", zh: "商务部与海关总署发布2026年第63号公告。" }, where_it_leads: { en: "Rare-earth and robotics supply chains may see reciprocal pricing pressure.", zh: "稀土与机器人供应链或面临双向定价扰动。" } }
        ]
      }
    ] },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      {
        id: "as1", category: "capital_market", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Yaoxin Micro's Hong Kong IPO drew 3,371 times retail subscription at HK$26.40.", zh: "瑶芯微港股IPO发行价26.4港元，公开发售获3371倍认购。" }, what_it_means: { en: "Retail demand for domestic chip suppliers far exceeds available float.", zh: "散户对国产芯片新股需求远超发行盘。" }, why_it_happened: { en: "Export curbs sharpened scarcity value of local semiconductor supply chains.", zh: "出口管制强化本土半导体供应链稀缺性。" }, where_it_leads: { en: "International tranches at 2.55x show institution appetite is more measured.", zh: "国际发售仅2.55倍，机构态度明显更克制。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Kunlun New Material raised HK$403.5m with 1,944x retail and 1.32x international demand.", zh: "昆仑新材募资4.035亿港元，公开发售获1944倍认购。" }, what_it_means: { en: "The retail-institutional gap highlights stretched small-cap IPO pricing.", zh: "散户与机构认购落差反映新股定价偏紧。" }, why_it_happened: { en: "Both listings debuted on December 29 amid a year-end issuance rush.", zh: "两股均于12月29日挂牌，赶上年末发行窗口。" }, where_it_leads: { en: "Post-listing volatility is likely as allocated retail shares Unlock.", zh: "解禁与获利了结可能放大上市后波动。" } }
        ]
      },
      {
        id: "as2", category: "capital_market", source: "阿斯达克财经",
        parts: [
          { type: "seg", text: { en: "Samsung Electronics and SK Hynix are set to unveil investment plans worth up to US$1.3tn.", zh: "三星电子与SK海力士将公布十年投资计划，传合共达1.3万亿美元。" }, what_it_means: { en: "Korea is doubling down on memory and advanced packaging capacity.", zh: "韩国存储与先进封装扩产进入超大规模阶段。" }, why_it_happened: { en: "President Lee Jae-myung will host the announcement on December 29.", zh: "韩国总统李在明29日举行发布会公布方案。" }, where_it_leads: { en: "Equipment and materials suppliers across Asia stand to benefit.", zh: "亚洲半导体设备与材料链有望受益。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The pledge comes as Korean chip stocks slid on US export-control fears.", zh: "消息公布之际，韩国芯片股因美国出口管制担忧下挫。" }, what_it_means: { en: "Policy commitment contrasts with near-term equity de-rating.", zh: "长期产业投入与短期估值回调形成反差。" }, why_it_happened: { en: "Trump allowed the 2026 Export Control Modernisation Act to become law.", zh: "特朗普放行《2026年出口管制现代化法案》。" }, where_it_leads: { en: "Execution risk and financing terms will determine the capex multiplier.", zh: "落地节奏与融资安排决定资本开支乘数。" } }
        ]
      },
      {
        id: "as3", category: "capital_market", source: "新浪财经",
        parts: [
          { type: "seg", text: { en: "Yuanli Holdings will issue a HK$140m convertible bond in a control change.", zh: "元力控股拟发行1.4亿港元可换股债券，控股权将易主。" }, what_it_means: { en: "The new investor gains 53.84% of enlarged capital via conversion.", zh: "要约人悉数换股后将持扩大后股本53.84%。" }, why_it_happened: { en: "Proceeds will repay about HK$100.7m of debt and fund working capital.", zh: "募资约1.007亿港元还债，其余补充营运资金。" }, where_it_leads: { en: "A mandatory general offer follows at HK$0.2382 per share.", zh: "随后将以每股0.2382港元发起全面要约。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The offer price carries a 2.33% premium to the December 28 close.", zh: "要约价较12月28日收盘价溢价约2.33%。" }, what_it_means: { en: "Small-cap Hong Kong shell valuations remain fragile.", zh: "港股小盘壳资源估值依然脆弱。" }, why_it_happened: { en: "Low liquidity and weak earnings limit bidder pricing power.", zh: "流动性低与盈利疲弱压低买方出价空间。" }, where_it_leads: { en: "Distressed balance-sheet takeovers may pick up in early 2027.", zh: "2027年初债务重组型并购或增多。" } }
        ]
      },
      {
        id: "as4", category: "stock", source: "大河财立方",
        parts: [
          { type: "seg", text: { en: "Nikkei 225 fell 0.49% to 59,947.27, slipping below the 60,000 mark.", zh: "日经225跌0.49%报59947.27点，失守60000点关口。" }, what_it_means: { en: "Japanese equities stalled after a sharp earlier rally on chip worries.", zh: "芯片担忧令日股高位回落。" }, why_it_happened: { en: "Kioxia dropped 3.24% and SoftBank slid 2.34% on export-control headlines.", zh: "铠侠跌3.24%、软银跌2.34%，受出口管制消息拖累。" }, where_it_leads: { en: "A firmer yen or clearer US chip rules is needed to restart the uptrend.", zh: "需日元走强或美方规则明朗才能重启升势。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Memory and AI-linked names led declines across Tokyo trading.", zh: "存储与AI相关个股领跌东京市场。" }, what_it_means: { en: "Global AI capex sensitivity is now the dominant driver of Japanese tech.", zh: "全球AI资本开支预期主导日本科技股定价。" }, why_it_happened: { en: "Bernstein's memory cycle-peaking call weighed on regional sentiment.", zh: "伯恩斯坦存储见顶观点压制区域情绪。" }, where_it_leads: { en: "Earnings guidance in January will test the bull case.", zh: "1月业绩指引将检验多头逻辑。" } }
        ]
      },
      {
        id: "as5", category: "stock", source: "大河财立方",
        parts: [
          { type: "seg", text: { en: "KOSPI fell 2.05% to 5,139.09, with SK Hynix down 3.74% and Samsung off 2.72%.", zh: "韩国综指跌2.05%报5139.09点，SK海力士跌3.74%。" }, what_it_means: { en: "Korea's index heaviness reflects outsized memory weightings.", zh: "存储权重过高放大韩国指数波动。" }, why_it_happened: { en: "Apple's reported bid to buy CXMT chips pressured incumbent memory makers.", zh: "传苹果申请采购长鑫存储芯片，冲击现有存储龙头。" }, where_it_leads: { en: "Samsung and SK Hynix investment announcements may stabilise sentiment.", zh: "两巨头投资计划或阶段性稳定情绪。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The US Defense Department removed CXMT from its Chinese military-company list.", zh: "美国国防部将长鑫存储移出中国军方企业名单。" }, what_it_means: { en: "A narrow licence pathway opened even as wider chip curbs advanced.", zh: "在总体管制收紧下出现局部许可松动。" }, why_it_happened: { en: "Pentagon list revisions accompanied the export-control bill's automatic effect.", zh: "法案自动生效同期国防部调整清单。" }, where_it_leads: { en: "Memory supply-chain realignment will stay uneven and policy-driven.", zh: "存储供应链重构将延续政策驱动与不均衡。" } }
        ]
      },
      {
        id: "as6", category: "stock", source: "阿斯达克财经",
        parts: [
          { type: "seg", text: { en: "India's SENSEX gained 0.41% to 82,519.08 while Singapore and Australia edged higher.", zh: "印度SENSEX涨0.41%报82519.08点，新澳股市小幅走高。" }, what_it_means: { en: "Non-chip Asian markets decoupled from North Asian semiconductor weakness.", zh: "非芯片亚太市场与北亚半导体脱钩。" }, why_it_happened: { en: "Domestic demand resilience offset higher RBI rates and a strong dollar.", zh: "内需韧性抵消央行加息与强美元压力。" }, where_it_leads: { en: "Rate-sensitive sectors will watch the next inflation print.", zh: "利率敏感板块将紧盯下一期通胀数据。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Indonesia's IDX fell 6.3% after MSCI suspended inclusion of local shares.", zh: "印尼雅加达指数挫6.3%，受MSCI暂停纳入影响。" }, what_it_means: { en: "Index-provider decisions can trigger forced passive outflows quickly.", zh: "指数编制调整会迅速引发被动资金外流。" }, why_it_happened: { en: "Free-float and accessibility concerns prompted the MSCI move.", zh: "可投资性与流通盘问题触发调整。" }, where_it_leads: { en: "Reform of market access becomes essential for ASEAN flows.", zh: "市场准入改革成为东盟资金回流前提。" } }
        ]
      },
      {
        id: "as7", category: "macro", source: "共同社",
        parts: [
          { type: "seg", text: { en: "Japan's November core CPI rose 2.6% year on year, the fastest in a year.", zh: "日本11月核心CPI同比涨2.6%，创一年来最大涨幅。" }, what_it_means: { en: "Imported-cost pass-through is strengthening despite three 2026 rate hikes.", zh: "年内三次加息下，进口成本传导仍在增强。" }, why_it_happened: { en: "A weak yen lifted energy and food prices as firms raised consumer prices.", zh: "日元疲软推高能源食品价格，企业加速转嫁。" }, where_it_leads: { en: "Wage negotiations in spring will decide whether inflation stays above 2%.", zh: "春季劳资谈判决定通胀能否稳在2%上方。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Ueda warned that yen weakness now has a larger effect on consumer prices.", zh: "植田和男警告日元贬值对物价影响加大。" }, what_it_means: { en: "FX has become a direct input to the BOJ's inflation forecast.", zh: "汇率已成为日央行通胀预测的关键变量。" }, why_it_happened: { en: "Companies are passing import-price increases to households more readily.", zh: "企业向家庭转嫁进口涨价的意愿提高。" }, where_it_leads: { en: "Another hike remains live if USD/JPY stays near 163.", zh: "若美元兑日元维持在163附近，再度加息仍有可能。" } }
        ]
      },
      {
        id: "as8", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "The Bank of Korea raised its 2026-2028 potential growth estimate to 2.4% a year.", zh: "韩国央行将2026至2028年潜在增速预估上调至2.4%。" }, what_it_means: { en: "AI ecosystem demand is lifting Korea's estimated supply capacity.", zh: "AI生态需求抬升韩国潜在增长水平。" }, why_it_happened: { en: "The previous 2024 estimate for 2024-2026 was about 2%.", zh: "2024年对2024至2026年的估值为约2%。" }, where_it_leads: { en: "Higher potential growth gives policymakers room to look past chip volatility.", zh: "潜在增速上移让政策可淡化芯片周期波动。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Australia's RBA held at 4.85%, pausing after five consecutive hikes.", zh: "澳洲联储维持4.85%不变，暂停年内五连加。" }, what_it_means: { en: "Strong inflation and housing downside are pulling policy in opposite directions.", zh: "高通胀与地产下行风险令政策两难。" }, why_it_happened: { en: "Governor Bullock flagged upside inflation risks and stagflation watch.", zh: "布洛克提示通胀上行风险与滞胀迹象。" }, where_it_leads: { en: "Data dependence will keep the Australian dollar range-bound.", zh: "数据依赖令澳元维持区间震荡。" } }
        ]
      },
      {
        id: "as9", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "India's October CPI hit 6.09%, breaching the RBI's 2%-6% tolerance band.", zh: "印度10月CPI升至6.09%，突破2%至6%容忍上限。" }, what_it_means: { en: "Food and energy pressures forced a sharper-than-expected policy response.", zh: "食品与能源压力迫使央行超预期收紧。" }, why_it_happened: { en: "The RBI hiked 50bp to 6.00% on December 4 after a 25bp move in October.", zh: "继10月加25基点后，12月4日再加50基点至6%。" }, where_it_leads: { en: "Further tightening remains possible if inflation expectations de-anchor.", zh: "若通胀预期失锚，仍有继续加息可能。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The RBI also raised FY2026-27 GDP growth forecast from 7.1% to 7.5%.", zh: "印度央行同时将2026-27财年GDP预期由7.1%上调至7.5%。" }, what_it_means: { en: "Growth resilience and inflation loss of control are coexisting.", zh: "增长韧性与通胀失控并存。" }, why_it_happened: { en: "Domestic demand and investment stayed robust despite tighter money.", zh: "紧缩下内需与投资仍具韧性。" }, where_it_leads: { en: "Indian equities face an earnings-versus-valuation trade-off.", zh: "印度股市将面临盈利与估值的拉锯。" } }
        ]
      },
      {
        id: "as10", category: "policy", source: "日本央行",
        parts: [
          { type: "seg", text: { en: "The BOJ raised its policy rate to 1.50%, a 31-year high and third hike in 2026.", zh: "日央行加息至1.50%，创31年新高，为年内第三次。" }, what_it_means: { en: "Japan recorded three same-year hikes for the first time since 1989.", zh: "1989年以来首次同一年三次加息。" }, why_it_happened: { en: "Yen depreciation and imported inflation overrode growth concerns.", zh: "日元贬值输入通胀压过增长顾虑。" }, where_it_leads: { en: "Two committee members dissented, citing cumulative tightening effects.", zh: "两名委员反对，主张观察累计加息影响。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The BOJ will pause bond-purchase tapering from April 2027 at about JPY 2tn a month.", zh: "2027年4月起暂停缩减购债，月度规模维持约2万亿日元。" }, what_it_means: { en: "Quantity easing steps back even as price tightening advances.", zh: "价格工具收紧同时数量工具退让。" }, why_it_happened: { en: "Debt sustainability and market-functioning constraints limit balance-sheet runoff.", zh: "债务可持续与市场功能约束缩表节奏。" }, where_it_leads: { en: "JGB term premium stays sensitive to any faster tapering signal.", zh: "日债期限溢价仍对缩表信号高度敏感。" } }
        ]
      },
      {
        id: "as11", category: "policy", source: "高盛",
        parts: [
          { type: "seg", text: { en: "Goldman expects a further BOJ hike in March 2027 after reading December minutes.", zh: "高盛解读12月纪要，预计日央行2027年3月再加息。" }, what_it_means: { en: "Hawkish internal commentary keeps a tightening bias intact.", zh: "内部鹰派表态令紧缩放派延续。" }, why_it_happened: { en: "Several members cited yen weakness and still-loose financial conditions.", zh: "多名委员提及日元贬值与金融环境宽松。" }, where_it_leads: { en: "A consumption-tax cut could temporarily soften inflation, not the rate path.", zh: "消费税下调或短期压低通胀，不改利率方向。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Goldman sees limited risk of an AI-driven demand slowdown for Japan's cycle.", zh: "高盛认为AI需求放缓对日本周期风险有限。" }, what_it_means: { en: "Capital-goods and semiconductor orders remain supportive.", zh: "资本品与半导体订单仍构成支撑。" }, why_it_happened: { en: "Global datacentre buildout continues into 2027.", zh: "全球数据中心建设延续至2027年。" }, where_it_leads: { en: "FX and wage data remain the key triggers for the next move.", zh: "汇率与薪资仍是下次行动的关键触发。" } }
        ]
      },
      {
        id: "as12", category: "policy", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "Japan and the US agreed to close coordination on FX and excessive volatility.", zh: "日美同意就外汇及市场动向保持密切协调。" }, what_it_means: { en: "Tokyo gained a diplomatic channel amid USD/JPY near 163.", zh: "美元兑日元逼近163，日本获得沟通渠道。" }, why_it_happened: { en: "Finance Minister Katayama met US Treasury Secretary Bessent.", zh: "财务大臣片山皋月与美国财长贝森特会谈。" }, where_it_leads: { en: "Joint intervention risk rises if yen weakness becomes disorderly.", zh: "若日元无序贬值，联合干预风险上升。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The RBA and Bank of Korea kept policy restrictive while defending flexibility.", zh: "澳洲与韩国央行维持限制性立场并强调灵活性。" }, what_it_means: { en: "Asia-Pacific central banks remain broadly hawkish into 2027.", zh: "亚太央行进入2027年仍整体偏鹰。" }, why_it_happened: { en: "Energy-driven inflation keeps policy rates above pre-shock levels.", zh: "能源冲击令政策利率维持高位。" }, where_it_leads: { en: "Regional bond yields will stay anchored by policy uncertainty.", zh: "区域债收益率将受政策不确定性支撑。" } }
        ]
      }
    ] },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      {
        id: "us1", category: "capital_market", source: "上海证券报",
        investment_advice: { en: "Keep duration short until the December 31 Fed minutes and auction results clarify 2027 pricing.", zh: "在12月31日纪要及拍卖结果明确前，久期宜偏短。" },
        parts: [
          { type: "seg", text: { en: "The Treasury will auction US$183bn of 2-, 5- and 7-year notes this week.", zh: "美国财政部本周集中拍卖1830亿美元2年、5年与7年期国债。" }, what_it_means: { en: "Year-end supply tests demand just as liquidity thins.", zh: "年末供给在流动性收缩期检验承接力。" }, why_it_happened: { en: "All three tranches settle on December 31 ahead of the Fed minutes.", zh: "三笔债券均于12月31日结算，紧邻纪要发布。" }, where_it_leads: { en: "Weak demand could push long-end yields further above 5%.", zh: "需求疲软或推动长端收益率进一步站上5%。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Monday's 2- and 5-year auctions drew soft demand.", zh: "周一的2年期与5年期国债拍卖需求偏弱。" }, what_it_means: { en: "Investors are demanding more compensation for 2027 hike risk.", zh: "投资者要求更高风险补偿以对冲2027加息。" }, why_it_happened: { en: "Core PCE at 3.4% keeps the Fed's tightening path live.", zh: "核心PCE达3.4%，美联储紧缩路径未结束。" }, where_it_leads: { en: "High long yields remain a headwind for richly valued tech equities.", zh: "高长端利率继续压制高估值科技股。" } }
        ]
      },
      {
        id: "us2", category: "capital_market", source: "摩根士丹利",
        investment_advice: { en: "Treat 2027 IPO supply as a valuation cap; favour cash-generative incumbents.", zh: "将2027年IPO供给视作估值上限，偏好现金流稳健的存量龙头。" },
        parts: [
          { type: "seg", text: { en: "Anthropic, SpaceX and SK Hynix raised US$182.8bn in 2026's three biggest IPOs.", zh: "Anthropic、SpaceX与SK海力士三大IPO合计融资1828亿美元。" }, what_it_means: { en: "Three deals accounted for nearly 80% of annual base IPO issuance.", zh: "三笔交易占全年基础发行规模近八成。" }, why_it_happened: { en: "AI infrastructure and private-market valuations drove record listings.", zh: "AI基建与一级市场高估值推动史诗级上市。" }, where_it_leads: { en: "Lock-up expiries in 2027 will test market absorption capacity.", zh: "2027年解禁潮将考验市场承接能力。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "JPMorgan estimates hyperscaler capex at US$1.7tn in 2027, up 87%.", zh: "摩根大通预计2027年超大云厂商资本开支增87%至1.7万亿美元。" }, what_it_means: { en: "Funding that spending requires an unusually open credit market.", zh: "巨额开支依赖高度通畅的信用市场。" }, why_it_happened: { en: "Hyperscaler free cash flow fell from US$264bn to US$77bn in twelve months.", zh: "超大云厂商自由现金流一年内由2640亿降至770亿美元。" }, where_it_leads: { en: "Any spread widening directly threatens the AI capex consensus.", zh: "信用利差走阔将直接冲击AI资本开支共识。" } }
        ]
      },
      {
        id: "us3", category: "capital_market", source: "新华财经",
        investment_advice: { en: "Position for a flatter curve: 2-year yields already price a near-pause.", zh: "布局曲线趋平：2年期收益率已接近定价暂停加息。" },
        parts: [
          { type: "seg", text: { en: "Treasury yields fell across maturities, with the 10-year at 5.026% and 2-year at 4.851%.", zh: "美债收益率全线小降，10年期报5.026%，2年期4.851%。" }, what_it_means: { en: "Higher-for-longer pricing is loosening at the front end only.", zh: "更高更久定价仅在短端出现边际松动。" }, why_it_happened: { en: "Soft economic data offset weak 5-year auction demand.", zh: "偏弱经济数据与疲软5年期拍卖相互抵消。" }, where_it_leads: { en: "The front end is pricing roughly 60bp over the policy rate.", zh: "短端较政策利率仅余约60基点溢价。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The 30-year yield held at 5.427%, anchored by inflation and term premium.", zh: "30年期收益率守在5.427%，受通胀与期限溢价锚定。" }, what_it_means: { en: "The curve splits policy expectations from long-run supply risk.", zh: "曲线分层反映政策预期与长期供给风险的分野。" }, why_it_happened: { en: "Fiscal deficits and energy-driven inflation keep long-end demand weak.", zh: "财政赤字与能源通胀压制长端配置需求。" }, where_it_leads: { en: "MUFG's forecast of 4.375% 10-year yields by end-2027 is the contrarian tail.", zh: "三菱日联预测2027年底10年期降至4.375%，属逆向情形。" } }
        ]
      },
      {
        id: "us4", category: "stock", source: "新华财经",
        investment_advice: { en: "Stay selective in tech; broad index upside requires 10-year yields below 5.5%.", zh: "科技股精选为主，指数上行需10年期美债收益率低于5.5%。" },
        parts: [
          { type: "seg", text: { en: "The Dow fell 0.11% to 50,481.92, S&P 500 0.16% to 7,418.97 and Nasdaq 0.38% to 25,090.63.", zh: "道指跌0.11%报50481.92点，标普跌0.16%，纳指跌0.38%。" }, what_it_means: { en: "Thin year-end trade produced modest losses rather than a broad sell-off.", zh: "年末清淡交投下小幅收跌，抛压有限。" }, why_it_happened: { en: "Cuba strike and chip-export legislation weighed on risk appetite.", zh: "古巴遇袭与芯片管制法案压制风险偏好。" }, where_it_leads: { en: "The S&P remains over 5% below its October 6 record high.", zh: "标普仍较10月6日高点低逾5%。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The Philadelphia Semiconductor Index rose 0.84%, led by equipment makers.", zh: "费城半导体指数逆势涨0.84%，设备股支撑。" }, what_it_means: { en: "Chip equipment proved more resilient than pure-play AI names.", zh: "半导体设备较纯AI标的更具韧性。" }, why_it_happened: { en: "ASML gained over 4% as export-curb fears eased from earlier extremes.", zh: "阿斯麦涨超4%，管制担忧较前期缓和。" }, where_it_leads: { en: "Equipment orders remain the cleanest read on 2027 WFE spending.", zh: "设备订单是2027年晶圆厂开支最直接的验证。" } }
        ]
      },
      {
        id: "us5", category: "stock", source: "每日经济新闻",
        investment_advice: { en: "Use rare-earth strength as a hedge, not a core allocation; policy headlines drive swings.", zh: "稀土股宜作对冲而非底仓，政策消息主导波动。" },
        parts: [
          { type: "seg", text: { en: "Communications and consumer discretionary led S&P declines at 0.96% and 0.41%.", zh: "通信服务与非必需消费品分别跌0.96%和0.41%，领跌标普。" }, what_it_means: { en: "Mega-cap AI and advertising exposure drove the weakness.", zh: "大型AI与广告权重股主导回调。" }, why_it_happened: { en: "Alphabet fell 0.9%, Meta 1.1% and Oracle 1.9% on capex scrutiny.", zh: "Alphabet跌0.9%、Meta跌1.1%、Oracle跌1.9%。" }, where_it_leads: { en: "Cash-return discipline will matter more than capex guidance in 2027.", zh: "2027年现金回报纪律比资本开支指引更关键。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Rare-earth stocks jumped, with Critical Metals up 19.4% and USA Rare Earth 13.1%.", zh: "稀土股大涨，Critical Metals涨19.4%，USA Rare Earth涨13.1%。" }, what_it_means: { en: "Markets are pricing Chinese export retaliation against chip controls.", zh: "市场提前定价中方对芯片管制的反制。" }, why_it_happened: { en: "Energy and materials were the only positive S&P sectors, up 0.50% and 0.24%.", zh: "能源与材料为标普仅有的上涨板块。" }, where_it_leads: { en: "Supply-security trades stay volatile until retaliation scope is clear.", zh: "反制范围明朗前，供应链安全交易波动难降。" } }
        ]
      },
      {
        id: "us6", category: "stock", source: "大河财立方",
        investment_advice: { en: "Avoid crowded China-ADR beta until offshore liquidity and chip rules stabilise.", zh: "离岸流动性与芯片规则稳定前，规避高Beta中概抱团。" },
        parts: [
          { type: "seg", text: { en: "Chinese ADRs fell broadly, with Bilibili down over 8% and XPeng nearly 6%.", zh: "中概股多数下跌，哔哩哔哩跌超8%，小鹏跌近6%。" }, what_it_means: { en: "Offshore Chinese growth names remain highly sensitive to US policy headlines.", zh: "离岸中资成长股对美政策消息仍高度敏感。" }, why_it_happened: { en: "Export-control legislation and higher Treasury yields hit risk appetite.", zh: "芯片法案与美债收益率上行压制风险偏好。" }, where_it_leads: { en: "Buyback-backed internet names may stabilise before high-beta autos.", zh: "有回购支撑的互联网股或先于高Beta车企企稳。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Nvidia held flat while memory names Micron and SK Hynix slipped over 1%.", zh: "英伟达持平，美光跌1.8%，热门存储股普遍下挫。" }, what_it_means: { en: "Leadership narrowed rather than broadened during the rebound.", zh: "反弹过程中领涨面收窄而非扩散。" }, why_it_happened: { en: "Bernstein's target cuts on memory names prompted profit-taking.", zh: "伯恩斯坦下调存储目标价引发获利了结。" }, where_it_leads: { en: "Index concentration risks remain elevated into Q1 earnings.", zh: "一季度财报前指数集中度风险仍高。" } }
        ]
      },
      {
        id: "us7", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "November goods trade deficit widened 8.7% to a record US$162.7bn.", zh: "11月商品贸易逆差扩大8.7%至1627亿美元，创历史新高。" }, what_it_means: { en: "Net exports are set to subtract from Q4 GDP growth.", zh: "净出口将成为四季度GDP增长拖累项。" }, why_it_happened: { en: "Capital-goods imports jumped 76.9% year on year on AI datacentre equipment.", zh: "AI数据中心设备推动资本品进口同比激增76.9%。" }, where_it_leads: { en: "Atlanta Fed GDPNow estimates Q4 growth at just 0.8%.", zh: "亚特兰大联储GDPNow预计四季度增速仅0.8%。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "PIIE estimates datacentre-related goods deficit at 2.1% of GDP in Q1-Q3.", zh: "PIIE测算前三季度数据中心相关逆差相当于GDP的2.1%。" }, what_it_means: { en: "AI capex is reshaping the US external balance, not just investment.", zh: "AI资本开支正在重塑美国外部收支。" }, why_it_happened: { en: "Imports of computers, semiconductors and comms gear dominate the gap.", zh: "计算机、半导体和通信设备主导进口增量。" }, where_it_leads: { en: "Supply-chain localisation will be a persistent policy theme.", zh: "供应链本土化将成持久政策主题。" } }
        ]
      },
      {
        id: "us8", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "November core PCE inflation rose 3.4% year on year, well above the 2% target.", zh: "11月核心PCE同比涨3.4%，远高于2%目标。" }, what_it_means: { en: "Sticky underlying inflation keeps another Fed hike on the table.", zh: "核心通胀黏性令再次加息仍在议程上。" }, why_it_happened: { en: "Energy shock pass-through and tariff effects continue to feed services prices.", zh: "能源冲击传导与关税效应继续推升服务价格。" }, where_it_leads: { en: "Markets price an 82.7% chance of a January 25bp hike.", zh: "市场定价1月加息25个基点概率82.7%。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Dallas Fed December manufacturing index fell to -1.9 from 6.8 in November.", zh: "达拉斯联储12月制造业景气指数由6.8降至-1.9。" }, what_it_means: { en: "Regional factory activity contracted even as production rose.", zh: "区域制造业转入收缩，尽管产出分项走强。" }, why_it_happened: { en: "Higher financing costs and weak external demand weighed on orders.", zh: "融资成本抬升与外需疲弱压制订单。" }, where_it_leads: { en: "Stagflation-style divergence complicates the Fed's 2027 reaction function.", zh: "类滞胀分化令美联储2027年反应函数更复杂。" } }
        ]
      },
      {
        id: "us9", category: "macro", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "US strategic petroleum reserves fell 3.7m barrels to 255.7m, a fourth straight record low.", zh: "美国战略石油储备减少370万桶至2.557亿桶，连续四周创新低。" }, what_it_means: { en: "The stockpile is approaching the 252.4m statutory threshold on release authority.", zh: "库存逼近限制总统放储权限的法定门槛。" }, why_it_happened: { en: "Borrowed crude is being returned only gradually from early next year.", zh: "石油企业明年初才开始逐步归还原油。" }, where_it_leads: { en: "EIA expects a rebound to about 345m barrels by end-2027.", zh: "EIA预计2027年底恢复至约3.45亿桶。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "WTI fell 1.29% to US$79.89 and COMEX gold dropped 1.18% to US$3,588.20.", zh: "WTI跌1.29%报79.89美元，COMEX黄金跌1.18%报3588.20美元。" }, what_it_means: { en: "Safe-haven demand rotated into the dollar rather than commodities.", zh: "避险资金转向美元而非黄金与原油。" }, why_it_happened: { en: "Cuba is not a major producer and Hormuz shipping attacks did not halt supply.", zh: "古巴非主要产油国，霍尔木兹遇袭未造成实质断供。" }, where_it_leads: { en: "Oil pricing is returning from geopolitical premium to supply-demand fundamentals.", zh: "油价定价从地缘溢价回归供需基本面。" } }
        ]
      },
      {
        id: "us10", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "The Fed hiked 25bp to 4.00%-4.25% in December, its second rise of 2026.", zh: "美联储12月加息25个基点至4.00%-4.25%，为年内第二次。" }, what_it_means: { en: "The tightening cycle has resumed under Chair Kevin Warsh.", zh: "沃什主席任内紧缩周期重启。" }, why_it_happened: { en: "Inflation stayed persistently above target despite cooling labour demand.", zh: "通胀持续高于目标，尽管就业需求降温。" }, where_it_leads: { en: "December 8-9 meeting minutes on December 31 will frame the 2027 path.", zh: "12月31日公布纪要，将定调2027路径。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The vote was unanimous, but the dot plot shows deep disagreement on 2027.", zh: "会议全票通过，但点阵图显示2027年路径分歧明显。" }, what_it_means: { en: "Several members favour a faster pace than the median two hikes.", zh: "部分官员主张快于中位数两次加息的节奏。" }, why_it_happened: { en: "Core inflation surprised to the upside repeatedly through late 2026.", zh: "2026年末核心通胀反复超预期。" }, where_it_leads: { en: "FOMC internal dynamics become a larger market variable in 2027.", zh: "2027年FOMC内部博弈将成为重要市场变量。" } }
        ]
      },
      {
        id: "us11", category: "policy", source: "上海证券报",
        parts: [
          { type: "seg", text: { en: "Of 18 dot-plot submissions, nine see 50bp of 2027 hikes and eight see 75bp.", zh: "18名官员中9人预计2027加息50基点，8人预计75基点。" }, what_it_means: { en: "Only one participant expects a cut, underscoring a hawkish median.", zh: "仅1人预期降息，中位数明显偏鹰。" }, why_it_happened: { en: "Energy-price persistence forced a repricing of neutral-rate estimates.", zh: "能源价格黏性迫使中性利率重估。" }, where_it_leads: { en: "JPMorgan and BofA sit near consensus; MUFG expects a forced pivot to cuts.", zh: "小摩与美银接近共识，三菱日联则预期被迫转降。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "CME futures assign a 60.7% probability to 50bp of cumulative hikes by March.", zh: "CME定价到明年3月累计加息50个基点概率60.7%。" }, what_it_means: { en: "Rate traders are positioned for at least two more tightening steps.", zh: "利率交易员押注至少还有两次加息。" }, why_it_happened: { en: "Strong nominal growth and 3.4% core PCE kept hike odds elevated.", zh: "名义增长强劲与核心PCE高企支撑加息概率。" }, where_it_leads: { en: "January payrolls and CPI will decide whether March follows January.", zh: "1月非农与CPI决定3月是否接续加息。" } }
        ]
      },
      {
        id: "us12", category: "policy", source: "央视新闻",
        parts: [
          { type: "seg", text: { en: "Trump will not sign the 2026 Export Control Modernisation Act but will let it take effect.", zh: "特朗普不会签署《2026年出口管制现代化法案》，但允许其自动生效。" }, what_it_means: { en: "Tighter AI-chip export rules become law without a presidential signature.", zh: "更严AI芯片出口规则无需签署即成法。" }, why_it_happened: { en: "He called the bill unnecessary and harmful to US-China relations.", zh: "他称法案无必要且严重损害美中关系。" }, where_it_leads: { en: "The law takes effect January 1, with Beijing's retaliation in focus.", zh: "法案1月1日生效，中方反制成为焦点。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The Pentagon removed CXMT from its list of Chinese military companies.", zh: "美国国防部将长鑫存储移出中国军方企业名单。" }, what_it_means: { en: "Selective easing coexists with broader statutory restrictions.", zh: "局部清单松动与整体立法收紧并存。" }, why_it_happened: { en: "Apple reportedly sought approval to source chips from CXMT.", zh: "据报苹果寻求批准从长鑫存储采购芯片。" }, where_it_leads: { en: "Licensing discretion will shape actual enforcement in 2027.", zh: "许可裁量将决定2027年实际执行力度。" } }
        ]
      }
    ] },
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      {
        id: "eu1", category: "capital_market", source: "环球市场播报",
        parts: [
          { type: "seg", text: { en: "STOXX 600 rose 0.4% to 661.52, a six-week high, taking 2026 gains to 11.2%.", zh: "泛欧斯托克600涨0.4%报661.52点，创六周新高，年内涨11.2%。" }, what_it_means: { en: "European equities entered the final week with firmer momentum than Wall Street.", zh: "欧股收官周动能强于美股。" }, why_it_happened: { en: "Energy and defensive sectors offset chip-export headlines and thin volume.", zh: "能源与防御板块对冲芯片管制消息与清淡成交。" }, where_it_leads: { en: "UBS prefers Eurozone equities to US stocks on valuation and lower tech concentration.", zh: "瑞银因估值与科技集中度更低，看好欧元区胜过美股。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "London stayed shut for a second day while most European markets reopened.", zh: "伦敦市场继续休市，欧洲多数市场恢复交易。" }, what_it_means: { en: "Holiday-thin liquidity amplified index drift rather than fundamental repricing.", zh: "假期薄量放大指数缓升，并非基本面重估。" }, why_it_happened: { en: "Interactive Brokers noted shorting a light tape is historically a poor bet.", zh: "盈透证券指出清淡盘面做空胜率偏低。" }, where_it_leads: { en: "Volume normalisation on December 29 will test the move's durability.", zh: "12月29日成交量恢复将检验涨势成色。" } }
        ]
      },
      {
        id: "eu2", category: "capital_market", source: "瑞银",
        parts: [
          { type: "seg", text: { en: "UBS favours 5-7 year dollar and sterling investment-grade bonds and 7-10 year euros.", zh: "瑞银看好5至7年期美元及英镑投资级债，偏好7至10年期欧元投资级债。" }, what_it_means: { en: "High-grade European credit offers carry without equity-style AI concentration.", zh: "高等级欧债提供票息且避开AI集中风险。" }, why_it_happened: { en: "ECB rate hikes pushed core yields to levels attractive for duration buyers.", zh: "欧央行加息将核心收益率推至久期买方可接受水平。" }, where_it_leads: { en: "Asian high yield is preferred over Asian investment grade on improving fundamentals.", zh: "亚洲基本面改善，瑞银更看好亚洲高收益债。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "European sovereign spreads have narrowed, limiting further euro upside from carry alone.", zh: "欧洲主权债利差收窄，仅靠利差难以继续推升欧元。" }, what_it_means: { en: "Credit compression is largely priced after the December ECB meeting.", zh: "12月欧央行会议后信用压缩已较充分。" }, why_it_happened: { en: "TPI backstop reduced tail risk around peripheral debt.", zh: "传导保护工具降低边缘国债务尾部风险。" }, where_it_leads: { en: "FX and gold diversification remain necessary hedges in 2027.", zh: "2027年仍需外汇与黄金多元化对冲。" } }
        ]
      },
      {
        id: "eu3", category: "capital_market", source: "欧洲央行",
        parts: [
          { type: "seg", text: { en: "The ECB is letting APP and PEPP portfolios shrink as maturing principal is not reinvested.", zh: "欧洲央行不再再投资到期本金，APP与PEPP组合有序缩减。" }, what_it_means: { en: "Quantitative tightening continues alongside higher policy rates.", zh: "量化紧缩与加息并行。" }, why_it_happened: { en: "The Eurosystem is normalising its balance sheet after the energy shock.", zh: "能源冲击后欧央行推进资产负债表正常化。" }, where_it_leads: { en: "Peripheral sovereign issuance must absorb less central-bank demand in 2027.", zh: "2027年边缘国发债需消化更少央行买盘。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The Transmission Protection Instrument remains available against disorderly spreads.", zh: "传导保护工具仍可用于应对无序利差波动。" }, what_it_means: { en: "The ECB retains a targeted backstop rather than broad bond purchases.", zh: "欧央行保留定向兜底而非全面购债。" }, why_it_happened: { en: "Fragmentation risk persists as fiscal worries resurface in France.", zh: "法国财政担忧令碎片化风险未消。" }, where_it_leads: { en: "Italian and French spreads will stay sensitive to 2027 budget plans.", zh: "意法利差将继续对2027预算案敏感。" } }
        ]
      },
      {
        id: "eu4", category: "stock", source: "环球市场播报",
        parts: [
          { type: "seg", text: { en: "European tech reversed early losses to close 0.8% higher, with ASML up 2%.", zh: "欧洲科技股由跌转涨收高0.8%，阿斯麦逆势涨2%。" }, what_it_means: { en: "Export-control shock absorbers proved stronger in Europe than in the US.", zh: "欧股对出口管线的消化能力强于美股。" }, why_it_happened: { en: "AT&S added 3.5% and BE Semiconductor gained 1.3% as fears eased.", zh: "奥特斯涨3.5%，贝思半导体涨1.3%，担忧缓和。" }, where_it_leads: { en: "Equipment orders remain supported by 2027 global WFE growth.", zh: "2027年全球设备开支增长仍支撑订单。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "ASML gained more than 4% in the broader US-listed session.", zh: "阿斯麦在美股时段涨幅扩大至超4%。" }, what_it_means: { en: "Lithography demand is viewed as a structurally protected bottleneck.", zh: "光刻需求被视为难以替代的结构瓶颈。" }, why_it_happened: { en: "Goldman forecasts TSMC capex of US$85bn in 2027 for 2nm expansion.", zh: "高盛预计台积电2027年资本开支850亿美元扩产2纳米。" }, where_it_leads: { en: "Bookings cadence will be the key test in January.", zh: "1月订单节奏将成为核心验证。" } }
        ]
      },
      {
        id: "eu5", category: "stock", source: "环球市场播报",
        parts: [
          { type: "seg", text: { en: "Energy shares gained 0.8% as oil held near US$80-90 despite Cuba headlines.", zh: "能源板块涨0.8%，油价在古巴消息下仍守80至90美元。" }, what_it_means: { en: "European energy equities are trading on cash yields, not geopolitical spikes.", zh: "欧洲能源股按现金流收益率而非地缘溢价定价。" }, why_it_happened: { en: "Brent pared an early jump as no material supply disruption emerged.", zh: "未见实质断供，布油回吐早盘涨幅。" }, where_it_leads: { en: "Sustained high crude would support energy权重 but pressure consumers.", zh: "油价持续高企利多能源权重、压制消费。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Healthcare and chemicals rose 0.6% and 0.4% in defensive rotation.", zh: "医疗保健与化工分别上涨0.6%和0.4%。" }, what_it_means: { en: "Defensive positioning dominated as year-end catalysts thinned.", zh: "年末催化稀少，防御配置占优。" }, why_it_happened: { en: "Investors favoured stable cash flows amid 5% US long yields.", zh: "美债长端在5%附近，资金偏好稳定现金流。" }, where_it_leads: { en: "Style rotation may reverse only if inflation visibly cools.", zh: "仅通胀明显回落才可能逆转风格轮动。" } }
        ]
      },
      {
        id: "eu6", category: "stock", source: "环球市场播报",
        parts: [
          { type: "seg", text: { en: "France's CAC 40 is on track to be Europe's worst major index in 2026.", zh: "法国CAC 40预计成为2026年欧洲表现最差主要股指。" }, what_it_means: { en: "French assets carry a distinct political and fiscal risk premium.", zh: "法国资产存在独立的政治与财政风险溢价。" }, why_it_happened: { en: "October protests, weak growth and rising debt weighed on sentiment.", zh: "10月暴力抗议、增长乏力与债务攀升压制情绪。" }, where_it_leads: { en: "The 2027 presidential election will keep the discount in place.", zh: "2027年总统大选将使折价延续。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "German DAX and Italian MIB closed up 0.52% and 0.40% on December 28.", zh: "德国DAX与意大利MIB 12月28日分别涨0.52%与0.40%。" }, what_it_means: { en: "Industrial and banking names drove broad gains outside France.", zh: "法国以外市场由工业与银行股带动。" }, why_it_happened: { en: "German fiscal spending and defence orders underpinned earnings expectations.", zh: "德国财政支出与国防订单支撑盈利预期。" }, where_it_leads: { en: "Dispersion across euro-area indices will remain wide.", zh: "欧元区各指数分化仍将显著。" } }
        ]
      },
      {
        id: "eu7", category: "macro", source: "欧洲央行",
        parts: [
          { type: "seg", text: { en: "Eurozone inflation eased to 3.7% in November from 4.0% in October.", zh: "欧元区11月通胀由10月4.0%回落至3.7%。" }, what_it_means: { en: "Headline inflation is falling but remains well above the 2% goal.", zh: "总体通胀回落，但仍显著高于2%目标。" }, why_it_happened: { en: "Energy inflation slowed to 17.9% from 21.0%, remaining the main driver.", zh: "能源通胀由21.0%放缓至17.9%，仍是主因。" }, where_it_leads: { en: "Gas and electricity price gains keep the disinflation path bumpy.", zh: "燃气与电价续涨令去通胀路径颠簸。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Inflation excluding energy edged down to 2.2% from 2.3%, while food rose to 1.6%.", zh: "剔除能源通胀微降至2.2%，食品通胀升至1.6%。" }, what_it_means: { en: "Core pressures are contained so far despite the energy shock.", zh: "能源冲击下核心压力暂可控。" }, why_it_happened: { en: "Lower oil and refining margins brought diesel and petrol prices down.", zh: "油价与炼油利润回落拉低柴油汽油价格。" }, where_it_leads: { en: "Wage negotiations in 2027 will determine second-round effects.", zh: "2027年薪资谈判决定二轮效应强弱。" } }
        ]
      },
      {
        id: "eu8", category: "macro", source: "欧洲央行",
        parts: [
          { type: "seg", text: { en: "ECB staff see headline inflation averaging 3.1% in both 2026 and 2027.", zh: "欧央行 staff 预计2026与2027年通胀均值均为3.1%。" }, what_it_means: { en: "The inflation path was revised up versus September projections.", zh: "通胀预测较9月上调。" }, why_it_happened: { en: "Persistently high energy prices are gradually feeding into core inflation.", zh: "高能源价格逐步传导至核心通胀。" }, where_it_leads: { en: "Inflation is not seen returning to 2% until 2029.", zh: "通胀要到2029年才回落至2%。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Euro-area GDP growth is projected at 1.1% in 2026 and 1.4% in 2027-2029.", zh: "欧元区GDP预计2026年增1.1%，2027至2029年增1.4%。" }, what_it_means: { en: "AI buildout and public infrastructure spending offset weak consumers.", zh: "AI建设与公共基建对冲消费疲软。" }, why_it_happened: { en: "Defence and infrastructure outlays supported activity despite tight policy.", zh: "国防与基建支出在紧缩下支撑经济。" }, where_it_leads: { en: "Growth risks remain tilted to the downside in the near term.", zh: "短期增长风险仍偏下行。" } }
        ]
      },
      {
        id: "eu9", category: "macro", source: "标普全球",
        parts: [
          { type: "seg", text: { en: "Eurozone composite PMI slipped to 51.3 in December, a six-month low.", zh: "欧元区12月综合PMI初值降至51.3，创六个月新低。" }, what_it_means: { en: "Expansion continues but momentum is fading into 2027.", zh: "仍处扩张区间，但动能转入2027年前放缓。" }, why_it_happened: { en: "Services slowed to 50.9 while manufacturing held at 52.1.", zh: "服务业降至50.9，制造业维持52.1。" }, where_it_leads: { en: "German composite PMI missed at 53.1, tempering recovery hopes.", zh: "德国综合PMI 53.1低于预期，降温复苏预期。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Manufacturers increased purchasing and hiring for a fifth straight month.", zh: "制造商采购连续五个月扩张并于年末增加招聘。" }, what_it_means: { en: "Industrial demand is proving more resilient than consumer sentiment.", zh: "工业需求韧性优于消费者信心。" }, why_it_happened: { en: "Defence and AI-linked capital orders sustain factory activity.", zh: "国防与AI相关资本订单支撑工厂活动。" }, where_it_leads: { en: "UBS expects 15% Eurozone earnings growth in 2027.", zh: "瑞银预计2027年欧元区盈利增长15%。" } }
        ]
      },
      {
        id: "eu10", category: "policy", source: "欧洲央行",
        parts: [
          { type: "seg", text: { en: "The ECB raised all three key rates by 25bp effective December 23.", zh: "欧洲央行加息25个基点，12月23日起生效。" }, what_it_means: { en: "The deposit facility reached 2.75% and main refinancing 2.90%.", zh: "存款便利利率升至2.75%，主要再融资利率2.90%。" }, why_it_happened: { en: "The March energy shock proved more persistent than expected.", zh: "3月起能源冲击比预期更持久。" }, where_it_leads: { en: "Policy is now modestly restrictive with a data-dependent stance.", zh: "政策进入温和限制性区间，坚持数据依赖。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The Governing Council made no pre-commitment to a particular rate path.", zh: "管委会未对特定利率路径作出预先承诺。" }, what_it_means: { en: "Each meeting remains live rather than following a preset hiking cycle.", zh: "每次会议独立决策，非预设加息周期。" }, why_it_happened: { en: "Growth downside and inflation upside risks have become more balanced.", zh: "增长下行与通胀上行风险更趋均衡。" }, where_it_leads: { en: "Markets will parse January wage and CPI data for a pause signal.", zh: "1月薪资与CPI将成为暂停加息信号来源。" } }
        ]
      },
      {
        id: "eu11", category: "policy", source: "环球市场播报",
        parts: [
          { type: "seg", text: { en: "ECB Governing Council member Stounaras signalled a likely pause at the next meeting.", zh: "欧央行管委斯图纳拉斯释放下次会议很可能暂停加息的信号。" }, what_it_means: { en: "The December hike may mark the end of this tightening leg.", zh: "12月加息或为本轮收紧终点。" }, why_it_happened: { en: "He saw no need for a harsher response to elevated inflation.", zh: "认为无需对高通胀采取更强硬措施。" }, where_it_leads: { en: "PIMCO sees roughly 50bp of hikes by mid-2027 as fairly priced.", zh: "PIMCO认为至2027年中约50基点加息已合理定价。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Core inflation, wage growth and softer activity argue against sustained hikes.", zh: "核心通胀、薪资增速与活动放缓均不支持持续加息。" }, what_it_means: { en: "The hurdle for another 25bp move is now meaningfully higher.", zh: "再度加息门槛明显抬高。" }, why_it_happened: { en: "Services inflation and wage deals remain the main upside risk.", zh: "服务业通胀与薪资协议仍是主要上行风险。" }, where_it_leads: { en: "Euro-area duration could find support if the pause is confirmed.", zh: "若暂停确认，欧元区久期资产将获支撑。" } }
        ]
      },
      {
        id: "eu12", category: "policy", source: "央视新闻",
        parts: [
          { type: "seg", text: { en: "Dutch and EU leaders criticised the US chip bill for harming policy autonomy.", zh: "荷兰与欧盟领导人批评美芯片法案损害各国政策自主权。" }, what_it_means: { en: "Allies are pushing back against extraterritorial US export controls.", zh: "盟友抵制美国出口管制域外适用。" }, why_it_happened: { en: "The rules force European firms to align with US policy at their own cost.", zh: "规则迫使欧洲企业为美政策买单。" }, where_it_leads: { en: "EU strategic-autonomy measures on semiconductors may accelerate.", zh: "欧盟半导体战略自主举措或提速。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "China's Foreign Ministry urged Washington to stop weaponising trade and tech issues.", zh: "外交部敦促美方停止将经贸科技问题武器化。" }, what_it_means: { en: "The dispute now spans transatlantic allies as well as China.", zh: "争端已从双边扩展至跨大西洋盟友。" }, why_it_happened: { en: "Trump let the export-control bill become law without signing it.", zh: "特朗普未签署但放行法案自动生效。" }, where_it_leads: { en: "January 1 implementation will test compliance across European supply chains.", zh: "1月1日实施将考验欧洲供应链合规能力。" } }
        ]
      }
    ] } },
  tech_ai: {
    name: { en: "Technology & AI", zh: "科技与AI" },
    icon: "💻",
    sections: {
      tech_companies: { name: { en: "Tech Companies", zh: "科技公司动态" }, news: [
        {
          id: "tc1", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "Nvidia reorganised its system-level test division under Liang Xue as GPU complexity rises.", zh: "英伟达重组系统级测试部门，由Liang Xue领导并扩大职责。" }, what_it_means: { en: "Pre-shipment quality control is becoming a bottleneck for annual product cadence.", zh: "出厂前质量把关成为年更产品节奏的关键。" }, why_it_happened: { en: "SLT simulates real-world workloads as GPU designs grow more complex.", zh: "SLT在真实场景模拟测试，随GPU复杂度升级。" }, where_it_leads: { en: "Test and validation capacity will matter for Rubin and next-generation ramps.", zh: "测试验证产能将决定Rubin等新品放量速度。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "The company also tightened compliance measures and accelerated compensation reviews.", zh: "公司同步强化安全合规措施并加快薪酬评估。" }, what_it_means: { en: "Talent retention and export compliance are rising operational priorities.", zh: "留人与出口合规成为运营重点。" }, why_it_happened: { en: "Regulatory scrutiny of AI chips intensified into 2027.", zh: "AI芯片监管审查在2027年前升温。" }, where_it_leads: { en: "Expect higher operating overhead alongside sustained product velocity.", zh: "高速迭代将伴随更高合规与管理成本。" } }
          ]
        },
        {
          id: "tc2", source: "财联社",
          parts: [
            { type: "seg", text: { en: "OpenAI's revenue growth has slowed since hitting a US$50bn annualised run rate in summer.", zh: "OpenAI自夏季年化营收达500亿美元后增速放缓。" }, what_it_means: { en: "The path to a US$1tn IPO valuation now hinges on proving profitability.", zh: "万亿美元IPO估值需先证明盈利能力。" }, why_it_happened: { en: "Q4 results fell short of internal targets as compute costs stayed heavy.", zh: "四季度业绩未达内部目标，算力烧钱持续。" }, where_it_leads: { en: "Enterprise software, advertising and in-house chips are the chosen levers.", zh: "企业业务、广告与自研芯片成为主要抓手。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "MiniMax shipped a voice-driven browser-control preview two weeks after OpenAI's Skydive.", zh: "OpenAI发布Skydive两周后，MiniMax跟进语音操控浏览器预研。" }, what_it_means: { en: "Agentic interface competition is compressing innovation cycles to weeks.", zh: "智能体交互竞争将迭代周期压至数周。" }, why_it_happened: { en: "A speech-to-text workaround avoids high compute thresholds for fast positioning.", zh: "语音转文字折中方案绕开高算力门槛抢位。" }, where_it_leads: { en: "Workflow automation, not chat quality, is the next monetisation battleground.", zh: "工作流自动化取代对话体验成变现焦点。" } }
          ]
        },
        {
          id: "tc3", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "TSMC reportedly settled 2027 advanced-node price increases of 5%-10%.", zh: "台积电被曝敲定2027年先进制程涨价5%至10%。" }, what_it_means: { en: "Leading-edge foundry pricing power remains intact despite AI capex doubts.", zh: "AI开支疑虑下，先进制程定价权依旧稳固。" }, why_it_happened: { en: "2nm orders are booked out to 2028, supporting a fourth straight annual rise.", zh: "2纳米订单排到2028年，支撑连续四年涨价。" }, where_it_leads: { en: "Higher wafer costs will squeeze fabless margins unless passed through.", zh: "晶圆涨价若无转嫁将挤压无晶圆厂毛利。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Goldman projects TSMC capital expenditure of US$64bn in 2026 and US$85bn in 2027.", zh: "高盛预计台积电2026与2027年资本开支为640亿与850亿美元。" }, what_it_means: { en: "Capacity expansion is pulling forward equipment demand.", zh: "扩产节奏前置设备需求。" }, why_it_happened: { en: "2nm ramp and sustained AI customer orders drive the outlay.", zh: "2纳米爬坡与AI客户订单支撑投入。" }, where_it_leads: { en: "Etch and deposition tool makers are the primary beneficiaries.", zh: "刻蚀与薄膜沉积设备商为主要受益者。" } }
          ]
        }
      ] },
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        {
          id: "mc1", source: "BlackRock",
          parts: [
            { type: "seg", text: { en: "BlackRock upgraded US equities to overweight in its 2027 Global Outlook.", zh: "贝莱德《2027年全球展望》将美股调回超配。" }, what_it_means: { en: "The bet is on AI adopters converting technology into revenue and margins.", zh: "核心押注AI采用端把技术转化为收入与利润。" }, why_it_happened: { en: "The October selloff and de-leveraging created a more attractive entry point.", zh: "10月回调与去杠杆提供了更有吸引力的买点。" }, where_it_leads: { en: "Only 26 S&P 500 adopters have shown financial gains so far; breadth must widen.", zh: "目前仅26家采用者兑现财务改善，盈利需扩散。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "The firm expects US growth to slow to about 2% as construction's contribution fades.", zh: "贝莱德预计建设开支贡献减弱，2027年美国增速回落至约2%。" }, what_it_means: { en: "Macro deceleration and equity overweight coexist via a broad-market ETF stance.", zh: "宏观减速与超配美股通过宽基配置并存。" }, why_it_happened: { en: "Hyperscalers plan nearly US$6tn of spending over 2025-2030.", zh: "超大云厂商计划2025至2030年投入近6万亿美元。" }, where_it_leads: { en: "Adoption evidence, not capex pledges, will validate the call.", zh: "验证逻辑靠采用端财报，而非资本开支承诺。" } }
          ]
        },
        {
          id: "mc2", source: "JPMorgan",
          parts: [
            { type: "seg", text: { en: "JPMorgan sets a 8,200 year-end 2027 S&P 500 target on US$430 EPS and 19x multiples.", zh: "摩根大通给出2027年底标普8200点目标，EPS 430美元、19倍估值。" }, what_it_means: { en: "The call assumes derisking has extended rather than ended the AI supercycle.", zh: "该判断视去杠杆为延长而非终结AI超级周期。" }, why_it_happened: { en: "The bank expects 2027 hyperscaler capex to jump 87% to US$1.7tn.", zh: "预计2027年超大云厂商资本开支增87%至1.7万亿美元。" }, where_it_leads: { en: "Hikes must stop at three, credit must fund capex and semis must deliver 60% of growth.", zh: "须同时满足加息止步三次、信用融资与半导体兑现。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Hyperscaler free cash flow dropped from US$264bn to US$77bn in twelve months.", zh: "超大云厂商自由现金流一年内由2640亿降至770亿美元。" }, what_it_means: { en: "AI leadership is increasingly debt-funded and concentration-sensitive.", zh: "AI主线愈发依赖债务融资且集中度高。" }, why_it_happened: { en: "Buybacks shrank from US$103bn to US$27bn as capex absorbed cash.", zh: "回购规模由1030亿萎缩至270亿美元。" }, where_it_leads: { en: "10-year yields above 5.5% would trigger sharp multiple compression.", zh: "10年期美债破5.5%将触发估值大幅压缩。" } }
          ]
        },
        {
          id: "mc3", source: "SemiAnalysis",
          parts: [
            { type: "seg", text: { en: "SemiAnalysis argues Nvidia's inference moat has ended as software efficiency gains compound.", zh: "SemiAnalysis认为推理端GPU护城河终结，软件效率提升胜过硬件迭代。" }, what_it_means: { en: "Efficiency deflation could pressure AI capex and chip pricing power.", zh: "效率通缩将压制AI资本开支与芯片定价权。" }, why_it_happened: { en: "Algorithm and software optimisation is outpacing incremental hardware gains.", zh: "算法与软件优化速度超过硬件迭代。" }, where_it_leads: { en: "At least four new-cloud M&A deals above US$500m are forecast.", zh: "预计至少4起超5亿美元新云厂商并购。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "CPU shipment growth is seen matching GPU growth in 2027.", zh: "2027年CPU出货增速有望与GPU处于同一量级。" }, what_it_means: { en: "Agentic workloads broaden compute demand beyond accelerators.", zh: "智能体负载令算力需求从加速器扩散至CPU。" }, why_it_happened: { en: "Even if accelerator capex dips in 2028, CPU demand may keep growing.", zh: "即便2028年加速器开支回落，CPU仍可增长。" }, where_it_leads: { en: "Portfolio weight should diversify from pure GPU exposure.", zh: "组合需从纯GPU敞口向更广计算链分散。" } }
          ]
        }
      ] }
  },
  },
  intl_politics: {
    name: { en: "International Politics", zh: "国际政治" },
    icon: "🌐",
    sections: {
      china_us: { name: { en: "China-US Relations", zh: "中美关系" }, news: [
        {
          id: "cu1", source: "央视新闻",
          parts: [
            { type: "seg", text: { en: "Trump let the 2026 Export Control Modernisation Act become law without signing it.", zh: "特朗普不签署芯片管制法案，但允许其自动生效。" }, what_it_means: { en: "Stricter advanced-AI-chip curbs take effect January 1 despite his objections.", zh: "更严AI芯片限制1月1日生效，尽管他本人反对。" }, why_it_happened: { en: "He called the bill harmful to US-China relations yet declined to block it.", zh: "他称法案损害美中关系，却未动用否决。" }, where_it_leads: { en: "Beijing's retaliation scope, from rare earths to materials, is the key watch.", zh: "中方从稀土到材料设备的反制范围成焦点。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "China's Foreign Ministry urged the US to stop weaponising trade and technology.", zh: "外交部敦促美方停止将经贸科技问题武器化。" }, what_it_means: { en: "The six-month trade truce is under strain from the technology clause.", zh: "半年经贸休战因科技条款承压。" }, why_it_happened: { en: "US allies also objected to the bill's extraterritorial reach.", zh: "美国盟友亦反对法案域外管辖。" }, where_it_leads: { en: "January could bring targeted export controls on critical inputs.", zh: "1月或出台针对关键投入品的定向反制。" } }
          ]
        },
        {
          id: "cu2", source: "财联社",
          parts: [
            { type: "seg", text: { en: "The Pentagon removed CXMT from its list of Chinese military companies.", zh: "美国防部将长鑫存储移出中国军方企业名单。" }, what_it_means: { en: "A narrow commercial carve-out emerged alongside tighter statutory controls.", zh: "总体收紧之际出现局部商业豁免。" }, why_it_happened: { en: "Apple reportedly sought approval to buy memory chips from CXMT.", zh: "据报苹果申请从长鑫存储采购芯片。" }, where_it_leads: { en: "Licence discretion will decide how strictly the new law bites.", zh: "许可裁量决定新法实际执行力度。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "US chip controls are pushing Chinese AI capex toward domestic hardware.", zh: "美方管制倒逼中国AI资本开支转向国产硬件。" }, what_it_means: { en: "Domestic compute, power and cooling budgets absorb the same spend.", zh: "同等预算转为机房、电力、散热与国产芯片。" }, why_it_happened: { en: "JPMorgan sees China datacentre capex doubling by 2029.", zh: "摩根大通预计中国数据中心开支2029年前翻倍。" }, where_it_leads: { en: "Local semiconductor equipment and power names benefit structurally.", zh: "国产半导体设备与电力链结构性受益。" } }
          ]
        }
      ] },
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        {
          id: "gp1", source: "新华社",
          parts: [
            { type: "seg", text: { en: "US forces struck Cuban military sites, and Havana severed diplomatic ties.", zh: "美军对古巴军事设施发动打击，古巴宣布与美国断交。" }, what_it_means: { en: "A sudden hemispheric flashpoint lifted the dollar and safe-haven demand.", zh: "突发西半球冲突推升美元与避险需求。" }, why_it_happened: { en: "Trump said 32 precision bombs destroyed drone and missile programmes.", zh: "特朗普称32枚精确制导弹药摧毁其无人机与导弹项目。" }, where_it_leads: { en: "Rubio is in direct talks with Havana to prevent escalation.", zh: "鲁比奥正与古巴直接沟通以避免局势升级。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Oil pared its spike because Cuba is not a major crude producer.", zh: "油价冲高回落，因古巴并非主要产油国。" }, what_it_means: { en: "Energy markets are demanding proof of physical supply loss.", zh: "能源市场要求看到实质供应中断证据。" }, why_it_happened: { en: "WTI settled down 1.29% at US$79.89 despite the strike.", zh: "WTI逆势收跌1.29%报79.89美元。" }, where_it_leads: { en: "Geopolitical premia are fading back toward supply-demand fundamentals.", zh: "地缘溢价正回归供需基本面定价。" } }
          ]
        },
        {
          id: "gp2", source: "金十数据",
          parts: [
            { type: "seg", text: { en: "Ships were attacked near the Strait of Hormuz, yet Brent stayed below US$91.", zh: "霍尔木兹海峡接连有船只遇袭，布油仍低于91美元。" }, what_it_means: { en: "Regional supply recovery and 2027 surplus expectations capped crude.", zh: "地区供应恢复与明年过剩预期封住油价。" }, why_it_happened: { en: "Traders require evidence of sustained disruption before paying a premium.", zh: "交易员要求实质断供证据才愿支付溢价。" }, where_it_leads: { en: "US-Iran talks remain the swing factor for Middle East risk pricing.", zh: "美伊谈判仍是中东风险定价变量。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Putin confirmed a Russian missile entered Finnish airspace and ordered an inquiry.", zh: "普京确认俄导弹曾飞入芬兰，称将展开调查。" }, what_it_means: { en: "Nato-border incidents keep European security risk elevated.", zh: "北约边境事件令欧洲安全风险居高。" }, why_it_happened: { en: "Moscow said it would investigate the navigation incident.", zh: "俄方表示将调查该越境事件。" }, where_it_leads: { en: "Defence spending stays supported across Northern Europe.", zh: "北欧国防开支预期仍获支撑。" } }
          ]
        }
      ] },
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        {
          id: "io1", source: "央视新闻",
          parts: [
            { type: "seg", text: { en: "Dutch and EU leaders opposed the US chip bill as an infringement of policy autonomy.", zh: "荷兰与欧盟领导人反对美芯片法案，指其损害政策自主权。" }, what_it_means: { en: "Transatlantic friction over export controls is now openly political.", zh: "出口管制分歧已公开政治化。" }, why_it_happened: { en: "European chip equipment firms face compliance costs from US rules.", zh: "欧洲设备企业需承担美方规则合规成本。" }, where_it_leads: { en: "EU may accelerate its own semiconductor and capital-market union measures.", zh: "欧盟或加快半导体与资本市场联盟举措。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "China's Foreign Ministry cited broad international opposition to the bill.", zh: "外交部援引各方对法案的广泛反对意见。" }, what_it_means: { en: "Washington's unilateral tech rules lack alliance consensus.", zh: "美方单边科技规则缺乏盟友共识。" }, why_it_happened: { en: "Many US companies also flagged commercial damage.", zh: "多家美国企业亦表达担忧。" }, where_it_leads: { en: "Multilateral workaround negotiations may intensify in Q1.", zh: "一季度多边协调与规避安排或增多。" } }
          ]
        },
        {
          id: "io2", source: "阿斯达克财经",
          parts: [
            { type: "seg", text: { en: "The US and Iran agreed to halt mutual attacks before Hormuz Strait talks.", zh: "据报美伊同意在霍尔木兹海峡谈判前停止互相攻击。" }, what_it_means: { en: "Diplomatic channels are containing the most acute shipping risk.", zh: "外交渠道暂时压住最紧迫的航运风险。" }, why_it_happened: { en: "Both sides sought to avoid a wider energy-supply confrontation.", zh: "双方避免能源供应冲突全面升级。" }, where_it_leads: { en: "A durable deal would remove a key 2027 oil upside risk.", zh: "持久协议将消除2027年油价上行风险之一。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "MSCI's suspension of Indonesian shares triggered a 6.3% local equity plunge.", zh: "MSCI暂停纳入印尼股份，当地股市挫6.3%。" }, what_it_means: { en: "Index providers hold de facto regulatory leverage over emerging markets.", zh: "指数机构对新兴市场具备实质约束影响力。" }, why_it_happened: { en: "Investability and free-float concerns drove the decision.", zh: "可投资性与流通盘问题促成决定。" }, where_it_leads: { en: "Jakarta will need access reforms to restore passive inflows.", zh: "印尼需推进准入改革才能恢复被动资金流入。" } }
          ]
        }
      ] },
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        {
          id: "pr1", source: "环球市场播报",
          parts: [
            { type: "seg", text: { en: "French fiscal strains and the 2027 presidential race are weighing on CAC 40.", zh: "法国财政状况与2027年大选担忧持续压制CAC 40。" }, what_it_means: { en: "France is the main euro-area political risk discount.", zh: "法国是欧元区主要政治风险折价来源。" }, why_it_happened: { en: "October violent protests compounded weak growth and rising public debt.", zh: "10月暴力抗议叠加增长乏力与债务攀升。" }, where_it_leads: { en: "French spread volatility will stay elevated into the election.", zh: "选前法国国债利差波动难降。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Trump publicly attacked the Fed as America's biggest enemy.", zh: "特朗普称美联储是美国最大且最危险的敌人。" }, what_it_means: { en: "Central-bank independence rhetoric adds policy uncertainty", zh: "央行独立性言论加剧政策不确定性。" }, why_it_happened: { en: "He renewed pressure for lower rates while the Fed is hiking.", zh: "美联储加息之际他再度施压降息。" }, where_it_leads: { en: "Any Fed leadership friction would amplify rate volatility.", zh: "若引发美联储人事摩擦，利率波动将放大。" } }
          ]
        },
        {
          id: "pr2", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "AI-driven cyberattacks hit banks in ten countries over the Christmas period.", zh: "圣诞前后全球10国银行密集曝出网络安全事件。" }, what_it_means: { en: "Financial-security spending is shifting from cost item to necessity.", zh: "金融安全开支从成本项转为刚需。" }, why_it_happened: { en: "Attackers used AI to breach legacy ERP and fourth-party payment links for about US$30.", zh: "黑客用AI攻破老旧ERP与第四方支付链路，单次成本低至30美元。" }, where_it_leads: { en: "China's Ministry of Industry listed cybersecurity as a 2027 priority.", zh: "工信部将网络和数据安全列入明年重点工作。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Over 50 Chinese payment institutions saw bank-enterprise direct links compromised.", zh: "国内50余家支付机构银企直连端口遭AI黑客入侵。" }, what_it_means: { en: "Operational risk is now a measurable earnings factor for fintech and banks.", zh: "操作风险已成为银行与金融科技的可量化盈利因素。" }, why_it_happened: { en: "Automated signature mechanisms bypassed manual review controls.", zh: "自动化签名机制绕过人工复核。" }, where_it_leads: { en: "Order momentum, not token hype, will drive cybersecurity valuations.", zh: "网安行情需靠订单而非Token概念兑现。" } }
          ]
        }
      ] },
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        {
          id: "fx1", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "The ICE dollar index rose 0.33% to 106.417, near a 21-month high.", zh: "ICE美元指数涨0.33%报106.417，逼近21个月高位。" }, what_it_means: { en: "Safe-haven flows and rate differentials continue to favour the greenback.", zh: "避险需求与利差继续支撑美元。" }, why_it_happened: { en: "The Cuba strike and chip curbs drove demand for dollar liquidity.", zh: "古巴遇袭与芯片管制推升美元流动性需求。" }, where_it_leads: { en: "A hawkish Fed minutes release could extend the dollar's run.", zh: "鹰派纪要或令美元强势延续。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Offshore yuan traded near 6.6845 and USD/JPY touched 162.91.", zh: "离岸人民币报6.6845附近，美元兑日元触及162.91。" }, what_it_means: { en: "Asian currencies are pinned between dollar strength and local policy response.", zh: "亚洲货币受制于强美元与本地政策博弈。" }, why_it_happened: { en: "A 250bp US-Japan rate gap keeps yen carry selling alive.", zh: "美日约250基点利差令日元套息卖压持续。" }, where_it_leads: { en: "Morgan Stanley sees USD/CNY at 6.60 by end-2027.", zh: "摩根士丹利预计2027年底美元兑人民币降至6.60。" } }
          ]
        },
        {
          id: "fx2", source: "高盛",
          parts: [
            { type: "seg", text: { en: "Goldman advises against long euro positions despite recent dollar strength.", zh: "高盛警示当前不宜做多欧元。" }, what_it_means: { en: "Euro weakness is fundamentally consistent with rate and risk cycles.", zh: "欧元走弱与利差及风险周期模型相符。" }, why_it_happened: { en: "Sovereign-spread narrowing offers only limited support to the currency.", zh: "主权债利差收窄对欧元提振有限。" }, where_it_leads: { en: "A durable euro rebound requires US inflation cooling and a Fed pivot.", zh: "欧元持续反弹需美国通胀回落与美联储转鸽。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Japan and the US agreed to coordinate closely on excessive FX volatility.", zh: "日美同意就汇率过度波动保持密切协调。" }, what_it_means: { en: "Official resistance to disorderly yen selling is becoming more explicit.", zh: "官方对无序抛售日元的抵触更明确。" }, why_it_happened: { en: "Yen weakness is feeding imported inflation in Japan.", zh: "日元贬值正在推高日本输入性通胀。" }, where_it_leads: { en: "Intervention risk rises if USD/JPY extends toward 165.", zh: "若美元兑日元逼近165，干预风险上升。" } }
          ]
        }
      ] }
  },
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,553.67", change: "-0.11%", up: false, points: [3562,3558,3560,3555,3557,3554,3553.67] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,274.88", change: "-0.34%", up: false, points: [10320,10310,10305,10295,10288,10280,10274.88] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,194.40", change: "+0.23%", up: true, points: [2185,2188,2186,2190,2192,2191,2194.4] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,383.55", change: "-1.38%", up: false, points: [22720,22650,22580,22520,22460,22390,22383.55] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,418.97", change: "-0.16%", up: false, points: [7435,7428,7430,7422,7425,7416,7418.97] },
      { name: { en: "Nasdaq Composite", zh: "纳斯达克综合" }, value: "25,090.63", change: "-0.38%", up: false, points: [25200,25160,25180,25130,25140,25100,25090.63] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "50,481.92", change: "-0.11%", up: false, points: [50560,50540,50520,50535,50500,50490,50481.92] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,453.00", change: "-0.34%", up: false, points: [2468,2462,2465,2458,2460,2455,2453] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "59,947.27", change: "-0.49%", up: false, points: [60270,60180,60120,60050,60010,59980,59947.27] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,139.09", change: "-2.05%", up: false, points: [5245,5220,5200,5175,5160,5148,5139.09] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "661.52", change: "+0.40%", up: true, points: [657,658,659,658.5,660,660.8,661.52] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "24,860.00", change: "+0.52%", up: true, points: [24700,24740,24780,24750,24810,24835,24860] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,420.00", change: "+0.36%", up: true, points: [10370,10385,10395,10390,10405,10412,10420] }
    ]
  },
  links: [
    { title: { en: "BlackRock Investment Institute: 2027 Global Outlook", zh: "贝莱德投资研究所：2027年全球展望" }, desc: { en: "Why we upgraded US equities and shifted focus to AI adopters.", zh: "上调美股至超配、押注AI采用端盈利扩散。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/publications", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/publications" },
    { title: { en: "Goldman Sachs: 2027 Outlooks", zh: "高盛：2027年度展望" }, desc: { en: "Global macro, equity and semiconductor capital spending forecasts.", zh: "全球宏观、股票与半导体资本开支预测。" }, link: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks", institution: "Goldman Sachs", has_pdf: true, pdf_url: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks" },
    { title: { en: "JPMorgan Research: Global Outlook 2027", zh: "摩根大通研究：2027年全球展望" }, desc: { en: "S&P 500 8,200 target, AI capex funding and memory cycle analysis.", zh: "标普8200点目标、AI资本开支融资与存储周期。" }, link: "https://www.jpmorgan.com/insights/research", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights/research" },
    { title: { en: "Morgan Stanley Ideas", zh: "摩根士丹利观点" }, desc: { en: "2027 China equity strategy and year-end US market report.", zh: "2027中国股票策略与美股年终报告。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas" },
    { title: { en: "UBS CIO Insights", zh: "瑞银首席投资官洞察" }, desc: { en: "2027 equity outlook favouring Eurozone over US equities.", zh: "2027股票展望：欧元区优于美股。" }, link: "https://www.ubs.com/global/en/wealth-management/insights.html", institution: "UBS", has_pdf: true, pdf_url: "https://www.ubs.com/global/en/wealth-management/insights.html" },
    { title: { en: "Deutsche Bank Research", zh: "德意志银行研究" }, desc: { en: "European macro, rates and 2027 market strategy notes.", zh: "欧洲宏观、利率与2027市场策略。" }, link: "https://www.dbresearch.com/", institution: "Deutsche Bank", has_pdf: false },
    { title: { en: "Citi GPS & Research", zh: "花旗全球视角与研究" }, desc: { en: "Thematic research on AI infrastructure, trade and capital flows.", zh: "AI基建、贸易与资本流动主题研究。" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: false },
    { title: { en: "Nomura Global Research", zh: "野村全球研究" }, desc: { en: "Asia rates, yield-curve and Japanese macro strategy.", zh: "亚洲利率、收益率曲线与日本宏观策略。" }, link: "https://www.nomuraholdings.com/research/", institution: "Nomura", has_pdf: false },
    { title: { en: "Barclays Research", zh: "巴克莱研究" }, desc: { en: "2027 US equity targets and European credit outlook.", zh: "2027美股目标与欧洲信用展望。" }, link: "https://www.barclays.co.uk/investments/research/", institution: "Barclays", has_pdf: false },
    { title: { en: "Bernstein Research Insights", zh: "伯恩斯坦研究洞察" }, desc: { en: "Global memory cycle and semiconductor valuation framework.", zh: "全球存储周期与半导体估值框架。" }, link: "https://www.bernstein.com/insights", institution: "Bernstein", has_pdf: false },
    { title: { en: "PIMCO Insights", zh: "品浩（PIMCO）洞察" }, desc: { en: "ECB policy path and fixed-income positioning for 2027.", zh: "欧洲央行路径与2027固收配置。" }, link: "https://www.pimco.com/en-us/insights", institution: "PIMCO", has_pdf: false },
    { title: { en: "HSBC Global Investment Research", zh: "汇丰环球投资研究" }, desc: { en: "2027 global investment outlook and Asia credit views.", zh: "2027全球投资展望与亚洲信用观点。" }, link: "https://www.research.hsbc.com/", institution: "HSBC", has_pdf: false },
    { title: { en: "CITIC Securities Research", zh: "中信证券研究" }, desc: { en: "China macro and 2027 A-share strategy reports.", zh: "中国宏观与2027年A股策略研报。" }, link: "https://research.citics.com/", institution: "中信证券", has_pdf: true, pdf_url: "https://research.citics.com/" },
    { title: { en: "World Gold Council Research", zh: "世界黄金协会研究" }, desc: { en: "Gold demand trends and 2027 scenarios.", zh: "黄金需求趋势与2027情景分析。" }, link: "https://www.gold.org/goldhub/research", institution: "World Gold Council", has_pdf: true, pdf_url: "https://www.gold.org/goldhub/research" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "China Growth", zh: "中国内需" }, source: "中信证券", title: { en: "2027 China Macro Outlook", zh: "2027年中国宏观经济展望" }, view: { en: "Chief economist Ming Ming sees 2027 real GDP growth near 4.5%, with infrastructure and consumption recovering at the margin.", zh: "明明预计2027年实际GDP增速约4.5%，基建投资与消费边际回暖。" }, implication: { en: "Position for modest domestic demand repair rather than a sharp credit-led rebound.", zh: "按温和内需修复布局，勿押注信贷强刺激。" } },
      { id: "mv2", theme: { en: "A-share Earnings", zh: "A股盈利与估值" }, source: "中金公司", title: { en: "Steady Through Turbulence", zh: "激流稳渡：2027年A股展望" }, view: { en: "All-A earnings growth is forecast to slow from 8.7% in 2026 to about 5% in 2027; CSI 300 trades at 13.6x with a 5.7% equity risk premium.", zh: "预计全A盈利增速由2026年8.7%回落至2027年约5%，沪深300市盈率13.6倍。" }, implication: { en: "Maintain a dividend-plus-prosperity barbell; wait for AI applications or stronger stimulus.", zh: "维持红利加景气哑铃，待AI应用或内需政策催化。" } },
      { id: "mv3", theme: { en: "US Equities", zh: "美股策略" }, source: "摩根大通", title: { en: "2027 Global Equity Outlook", zh: "2027全球股市展望" }, view: { en: "Target of 8,200 on the S&P 500 with US$430 EPS and 19x multiple; assumes three or fewer Fed hikes and US$1.7tn hyperscaler capex.", zh: "标普目标8200点、EPS 430美元；假设加息不超三次与1.7万亿美元云资本开支。" }, implication: { en: "Buy post-pullback AI assets selectively, but cap duration and credit risk.", zh: "逢回调精选AI资产，同时控制久期与信用风险。" } },
      { id: "mv4", theme: { en: "AI Adoption", zh: "AI投资主线" }, source: "贝莱德", title: { en: "2027 Global Outlook", zh: "2027年全球展望" }, view: { en: "Upgraded US equities to overweight, focusing on AI adopters; 2027 US growth seen slowing to about 2% as construction's contribution fades.", zh: "美股调回超配，押注AI采用端；预计2027年美国增速回落至约2%。" }, implication: { en: "Favour broad adopter exposure over concentrated infrastructure suppliers.", zh: "以宽基覆盖AI采用者，减少基建供应商集中度。" } },
      { id: "mv5", theme: { en: "China Equities", zh: "A/H配置" }, source: "摩根士丹利", title: { en: "2027 China Equity Strategy", zh: "2027年中国股票策略" }, view: { en: "Prefers A-shares over offshore; CSI 300 target 4,550 and Hang Seng 26,000, with 2027 MSCI China EPS growth of 8% versus 14% consensus.", zh: "偏好A股胜过港股，沪深300目标4550、恒指26000，EPS预测低于共识。" }, implication: { en: "Overweight domestic tech autonomy, banks and materials; underweight internet.", zh: "超配国产自主可控、银行与材料，低配互联网。" } },
      { id: "mv6", theme: { en: "Rates & FX", zh: "利率与汇率" }, source: "高盛", title: { en: "2027 FX and Rates View", zh: "2027汇率与利率展望" }, view: { en: "A US inflation slowdown and capex fade could weaken the dollar and lift euro in 2027, but advises against long euro now.", zh: "若美国通胀放缓、资本开支回落，美元或转弱利好欧元，但当前勿做多。" }, implication: { en: "Wait for softer US data before adding euro duration or FX beta.", zh: "等美国数据实质转弱再加欧元敞口。" } },
      { id: "mv7", theme: { en: "ECB Path", zh: "欧央行路径" }, source: "PIMCO", title: { en: "ECB Policy Assessment", zh: "欧洲央行政策评估" }, view: { en: "After the December hike to 2.75%, roughly 50bp more by mid-2027 is fairly priced and reasons to pause are increasing.", zh: "12月加息至2.75%后，至2027年中约50基点加息已合理定价，暂停理由增加。" }, implication: { en: "Add selectively to high-grade European duration on wage softening.", zh: "薪资转弱时择机增配高等级欧洲久期。" } },
      { id: "mv8", theme: { en: "Cross-Asset Risk", zh: "跨资产风险" }, source: "瑞银", title: { en: "UBS CIO 2027 Outlook", zh: "瑞银CIO 2027展望" }, view: { en: "Eurozone equities rated attractive versus neutral US stocks; S&P 500 base target 8,200 for end-2027, bear case 5,500 on an AI capex bust.", zh: "欧元区股票评级优于美股，标普基准8200点，AI开支泡沫破裂情景5500点。" }, implication: { en: "Diversify regionally and hold gold and FX hedges against AI concentration.", zh: "跨区域分散，并配黄金与外汇对冲AI集中度。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "Semiconductor Equipment", zh: "半导体设备" }, source: "高盛", title: { en: "2027 Semiconductor Outlook", zh: "2027年半导体行业展望" }, view: { en: "AI datacentre deployments rise from 20GW in 2026 to 35GW in 2027; wafer fab equipment spending grows about 40% with etch and deposition leading.", zh: "AI数据中心部署由2026年20GW增至2027年35GW，设备开支增约40%。" } },
      { id: "iv2", theme: { en: "Memory", zh: "存储芯片" }, source: "摩根大通", title: { en: "Global Memory Deep Dive", zh: "全球存储市场深度研报" }, view: { en: "Maintains overweight; forecasts 2027 ASP gains of 38% for DRAM, 96% for HBM and 24% for NAND, with HBM tightness through 2028.", zh: "维持增持，预计2027年DRAM/HBM/NAND均价涨38%/96%/24%，HBM紧至2028。" } },
      { id: "iv3", theme: { en: "Memory Cycle Risk", zh: "存储周期风险" }, source: "伯恩斯坦", title: { en: "Global Memory: Cycle Peaking", zh: "全球存储：周期见顶" }, view: { en: "Sees NAND peaking within six months and DRAM within twelve, cutting Micron's target from US$1,300 to US$760 and rating to Market-Perform.", zh: "预计NAND半年内、DRAM一年内见顶，美光目标价由1300砍至760美元。" } },
      { id: "iv4", theme: { en: "Optical Communications", zh: "光通信" }, source: "天风证券", title: { en: "2027 AI Computing Chain Outlook", zh: "2027算力产业链展望" }, view: { en: "Optical modules stay undersupplied in 2027 with demand growth above prior cycles; silicon photonics penetration should rise sharply.", zh: "2027年光模块供不应求，需求增速高于以往周期，硅光渗透率大幅提升。" } },
      { id: "iv5", theme: { en: "AI Infrastructure & Power", zh: "AI基建与电力" }, source: "中信建投", title: { en: "2027 Future Industries Strategy", zh: "2027未来产业策略" }, view: { en: "Global AI capex growth peaked in 2026 and slows in 2027; focus on high-end PCB, grid equipment and energy storage as spending shifts to applications.", zh: "全球AI资本开支增速2026年初见顶，关注高端PCB、电网设备与储能。" } },
      { id: "iv6", theme: { en: "Cybersecurity", zh: "网络安全" }, source: "东方证券", title: { en: "AI-Driven Cyber Risk", zh: "AI驱动的网络安全风险" }, view: { en: "Attacks on over 50 payment institutions turn security from a cost item into a necessity, supporting sustained enterprise cybersecurity budgets.", zh: "50余家支付机构遭AI攻击，安全从成本项变刚需，网安开支持续抬升。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Year-end liquidity is thin, so the December 31 Fed minutes and remaining Treasury auctions will set the tone for early January. A 10-year yield above 5% keeps pressure on richly valued AI equities.", zh: "年末流动性偏薄，12月31日美联储纪要与剩余国债拍卖将定调1月初行情。10年期美债在5%上方继续压制高估值AI股。" },
      { en: "In China, PBOC liquidity support and the stabilisation mechanism put a floor under A-shares, while chip-control escalation favours domestic substitution and rare earths. Hong Kong needs offshore rate relief.", zh: "国内央行呵护流动性与稳市机制托底A股，芯片管制升级利好自主可控与稀土；港股仍待离岸利率压力缓和。" }
    ]
  }
};
