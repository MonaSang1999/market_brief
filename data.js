const BRIEF_DATA = {
  date: { en: "December 26, 2026", zh: "2026年12月26日" },
  headline: { en: "Global Tightening Meets Holiday Thinning; Chip Bill Tests Trade Truce", zh: "全球紧缩遭遇假期淡市，芯片法案考验经贸休战" },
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
      id: "cn1", category: "capital_market", source: "财联社",
      investment_advice: { en: "Bank capital overhang clears; precedence lifts dividend certainty for big-four holders.", zh: "大行资本补充收官，分红确定性提升，可关注国有行配置价值。" },
      parts: [
        { type: "seg", text: { en: "ICBC and ABC completed A-share private placements of RMB100bn and RMB160bn to replenish CET1 capital.", zh: "工行、农行分别完成1000亿、1600亿元A股定增补充核心一级资本。" }, what_it_means: { en: "All six state-owned banks have now finished capital top-ups.", zh: "六家国有大行资本补充全部落地，系统重要性银行达标压力解除。" }, why_it_happened: { en: "The Ministry of Finance and China Tobacco subscribed to bolster lending capacity.", zh: "财政部与中国烟草等认购，为信贷投放与风险吸收夯实资本。" }, where_it_leads: { en: "Lower dilution risk ahead and steadier payout capacity.", zh: "后续再融资摊薄风险下降，分红节奏更稳。" } },
        { type: "seg", text: { en: "The PBOC and CSRC discussed strengthening the Central Huijin quasi-stabilisation fund.", zh: "央行与证监会会谈，优化中央汇金类平准基金功能并保障流动性。" }, what_it_means: { en: "Policy put protection is becoming institutionalised.", zh: "稳市机制从临时干预转向制度化托底。" }, why_it_happened: { en: "Authorities seek to cushion growth-name volatility and stabilise year-end sentiment.", zh: "年末成长股波动加大，监管需稳定预期与资金面。" }, where_it_leads: { en: "Downside protected, but index upside still earnings-dependent.", zh: "下行有托底，指数上行仍取决于盈利兑现。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn2", category: "capital_market", source: "上交所",
      investment_advice: { en: "Strong debut pricing shows appetite for scarce silicon-photonics assets; avoid chasing extended valuations.", zh: "硅光稀缺性获资金追捧，但69倍发行市盈率已高，忌追高。" },
      parts: [
        { type: "seg", text: { en: "XPHOR (688815) debuted on the STAR Market at RMB88.70, rising 197% on day one.", zh: "羲禾科技科创板上市，发行价88.70元，首日涨197.07%。" }, what_it_means: { en: "IPO appetite remains intact despite weak secondary trading.", zh: "二级市场走弱但一级打新热度不减，结构性资金充裕。" }, why_it_happened: { en: "The firm is a leading independent silicon-photonics IC designer with a 69.31x issue PE.", zh: "公司为独立第三方硅光集成芯片龙头，发行市盈率69.31倍。" }, where_it_leads: { en: "More hard-tech listings may be fast-tracked into 2027.", zh: "硬科技IPO节奏有望延续至2027年。" } },
        { type: "seg", text: { en: "Huapu Microelectronics received CSRC registration approval for its ChiNext IPO.", zh: "华普微创业板IPO注册生效，壹连转债同日发行11.8亿元。" }, what_it_means: { en: "Equity and convertible pipelines are both reopening.", zh: "股权与可转债融资同步恢复，直接融资功能修复。" }, why_it_happened: { en: "Registration-based review has kept a steady pace into year-end.", zh: "注册制审核年末保持常态节奏，存量项目集中落地。" }, where_it_leads: { en: "Supply of new paper could divert turnover from small caps.", zh: "新股供给增加或分流中小盘存量成交。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn3", category: "capital_market", source: "财联社",
      investment_advice: { en: "ETF flows are the marginal bid; track brokerages for beta to a stabilisation rally.", zh: "ETF为当前增量买盘，稳市加码下券商板块具备弹性。" },
      parts: [
        { type: "seg", text: { en: "Two broad ETFs saw record turnover: STAR 50 ETF GF near RMB9bn and CSI 300 ETF ChinaAMC RMB8.35bn.", zh: "科创50ETF广发成交近90亿创天量，沪深300ETF华夏成交83.5亿。" }, what_it_means: { en: "Passive vehicles absorbed active selling in growth names.", zh: "被动资金承接成长股抛压，成为日内主要流动性来源。" }, why_it_happened: { en: "Turnover jumped over 11x and 13x day-on-day amid institutional rebalancing.", zh: "机构调仓叠加月末再平衡，成交额环比激增逾11倍与13倍。" }, where_it_leads: { en: "Index-level support persists while single-stock dispersion widens.", zh: "指数层面支撑仍在，但个股分化加剧。" } },
        { type: "seg", text: { en: "Brokerage sector PB sits near the 3rd percentile of the past decade.", zh: "证券板块PB估值处于近十年约3%分位，稳市政策持续加码。" }, what_it_means: { en: "Valuation offers asymmetry if market-support measures expand.", zh: "低估值叠加政策托底，赔率占优。" }, why_it_happened: { en: "The Politburo included market-stabilisation reform in annual economic work.", zh: "中央政治局已将完善稳市机制纳入年度经济工作安排。" }, where_it_leads: { en: "Brokers could lead a sentiment rebound on further reforms.", zh: "若长周期考核与并购政策落地，券商或领涨反弹。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn4", category: "stock", source: "财联社",
      investment_advice: { en: "Rotate toward dividend and quality defensives while growth de-levers.", zh: "成长去杠杆阶段，建议向高股息与低波质量资产倾斜。" },
      parts: [
        { type: "seg", text: { en: "The Shanghai Composite fell 0.72% to 3,557.74, with Shenzhen down 1.60% and ChiNext 2.18%.", zh: "沪指跌0.72%报3557.74点，深成指跌1.60%，创业板指跌2.18%。" }, what_it_means: { en: "Over 4,700 stocks declined and about 90 hit limit-down.", zh: "超4700股下跌，约90股跌停，中小盘与科技承压最重。" }, why_it_happened: { en: "Northbound flows were closed for Christmas and funds cut crowded AI and robotics positions.", zh: "圣诞假期北向暂停，资金减仓拥挤的AI与机器人主线。" }, where_it_leads: { en: "Style rotation favours value until overseas flows return.", zh: "外资回归前，风格切换料继续偏向价值防御。" } },
        { type: "seg", text: { en: "Dividend names including China Merchants Port and CITIC Bank hit record highs.", zh: "招商港口、中信银行、瀚蓝环境等多只红利股创历史新高。" }, what_it_means: { en: "Low-rate assets are being repriced on cash-flow certainty.", zh: "低利率环境下，稳定现金流资产估值中枢上移。" }, why_it_happened: { en: "RMB1.23tn turnover and year-end risk-off pushed funds into high-yield defensives.", zh: "成交1.23万亿元，年末避险资金集中涌向高股息。" }, where_it_leads: { en: "Banks and utilities may hold up into the new year.", zh: "银行、公用事业等红利板块跨年料保持韧性。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn5", category: "stock", source: "财联社",
      investment_advice: { en: "Rare-earth tightness is structural; favour integrated magnet and separation chains.", zh: "稀土供给刚性属结构性逻辑，优先配置冶炼分离与磁材一体化标的。" },
      parts: [
        { type: "seg", text: { en: "Rare-earth magnet stocks rallied, with Shenghe Resources and Huahong Technology hitting limit-up.", zh: "稀土永磁逆势活跃，盛和资源、华宏科技涨停，中国稀土跟涨。" }, what_it_means: { en: "Supply tightening is being priced ahead of spring restocking.", zh: "市场提前交易供给收缩与春节前备库预期。" }, why_it_happened: { en: "Goldman raised its 2027 PrNd oxide deficit forecast from 2,400t to 6,900t.", zh: "高盛将2027年氧化镨钕缺口预测由2400吨上调至6900吨。" }, where_it_leads: { en: "Refining and separation, not mining, is the bottleneck.", zh: "瓶颈集中在冶炼分离环节，价格弹性或高于上游矿端。" } },
        { type: "seg", text: { en: "The MIIT issued finer penalty benchmarks under the rare-earth regulations.", zh: "工信部印发稀土管理条例行政处罚裁量权基准，压实全链条监管。" }, what_it_means: { en: "Total-quota enforcement becomes more predictable and stricter.", zh: "总量调控与全链条监管细化，违规供给空间收窄。" }, why_it_happened: { en: "Authorities are formalising controls over strategic minerals.", zh: "战略矿产管理由审批登记转向物权登记与刚性约束。" }, where_it_leads: { en: "Compliant leaders gain share as informal output exits.", zh: "合规龙头份额提升，灰色产能加速出清。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn6", category: "stock", source: "财联社",
      investment_advice: { en: "Solid-state battery themes have catalyst support, but limit-up chases carry near-term risk.", zh: "固态电池催化明确，但连续涨停后短线追高风险上升。" },
      parts: [
        { type: "seg", text: { en: "Solid-state battery names gained as Toyota confirmed 2027-28 commercialisation targets.", zh: "丰田称全固态电池进入生产准备，目标2027至2028年上市，板块走强。" }, what_it_means: { en: "The theme shifted from lab narrative to equipment ordering.", zh: "主题由概念验证转向产线工艺与设备订单预期。" }, why_it_happened: { en: "EVTank sees 614.1GWh global shipments by 2030, near 30% of EV batteries.", zh: "EVTank预计2030年全球出货614.1GWh，占动力电池近30%。" }, where_it_leads: { en: "Equipment and electrolyte suppliers capture early capex.", zh: "设备与电解质环节率先受益于中试线投资。" } },
        { type: "seg", text: { en: "Quantum-security stocks extended gains after IOSCO urged post-quantum migration.", zh: "国际证监会组织敦促加快后量子密码迁移，量子科技概念延续强势。" }, what_it_means: { en: "Regulatory guidance creates a compliance-driven demand cycle.", zh: "监管建议带来合规驱动的信息安全升级需求。" }, why_it_happened: { en: "Tianrongxin and Hengbao notched multi-session limit-ups on the news.", zh: "天融信、恒宝股份受消息催化连板，主题情绪升温。" }, where_it_leads: { en: "Financial IT budgets may rotate toward PQC upgrades.", zh: "金融IT预算或向后量子加密改造倾斜。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn7", category: "macro", source: "经济参考报",
      parts: [
        { type: "seg", text: { en: "The PBOC rolled over RMB200bn of one-year MLF against RMB400bn maturing, a net RMB200bn drain.", zh: "央行开展2000亿元1年期MLF操作，对冲4000亿元到期，净回笼2000亿元。" }, what_it_means: { en: "Medium-term liquidity was fully neutral once outright reverse repos are included.", zh: "叠加买断式逆回购净投放2000亿元，全月中期流动性等量对冲。" }, why_it_happened: { en: "DR001 and DR007 stayed near 1.22%-1.25%, indicating ample funding.", zh: "DR001与DR007维持1.22%至1.25%低位，资金面平稳。" }, where_it_leads: { en: "Policy signals term-structure management, not tightening.", zh: "央行重在期限结构削峰填谷，并非转向收紧。" } },
        { type: "seg", text: { en: "Overnight reverse repo rate held at 1.25% with RMB18bn injected on Christmas Day.", zh: "12月25日开展180亿元隔夜逆回购，利率1.25%，全额满足需求。" }, what_it_means: { en: "Short-end policy anchors remain stable across year-end.", zh: "跨年时点短端利率锚保持稳定，平滑资金波动。" }, why_it_happened: { en: "Government bond issuance was back-loaded into December.", zh: "政府债发行节奏后置，12月融资规模同比增多需流动性配合。" }, where_it_leads: { en: "January credit peak will see targeted liquidity support.", zh: "明年1月信贷高峰前，工具组合仍将精准投放。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn8", category: "macro", source: "新华社",
      parts: [
        { type: "seg", text: { en: "The National Fiscal Work Conference pledged more proactive and effective fiscal policy in 2027.", zh: "全国财政工作会议定调2027年财政政策更加积极有效，扩大支出规模。" }, what_it_means: { en: "Fiscal impulse will carry growth as property and local investment lag.", zh: "地产与民间投资偏弱背景下，财政继续托举总需求。" }, why_it_happened: { en: "Authorities aim to raise fund efficiency and strengthen fiscal-financial coordination.", zh: "强调提效与财政金融协同，放大资金乘数效应。" }, where_it_leads: { en: "Infrastructure, livelihood and local transfer payments are key channels.", zh: "基建、惠民生与加大对地方转移支付是主要落点。" } },
        { type: "seg", text: { en: "Local government bond quota allocation will be more focused on productive use.", zh: "合理分配新增地方政府债务限额，债券资金使用更加聚焦。" }, what_it_means: { en: "Debt expansion is being steered away from low-return projects.", zh: "化债与稳增长并行，资金投向效率约束增强。" }, why_it_happened: { en: "Land revenue pressure and declining debt-swap funds tighten fiscal balance.", zh: "土地财政承压、化债资金退坡加大财政平衡压力。" }, where_it_leads: { en: "Bond supply could stay heavy in H1 2027.", zh: "2027年上半年政府债供给或维持高位。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn9", category: "macro", source: "经济日报",
      parts: [
        { type: "seg", text: { en: "The PBOC Q4 monetary policy committee reaffirmed a moderately loose stance.", zh: "央行货币政策委员会四季度例会重申继续实施适度宽松的货币政策。" }, what_it_means: { en: "Rate and RRR tools remain available for 2027.", zh: "降准降息仍在政策工具箱内，流动性保持充裕。" }, why_it_happened: { en: "Credit costs are low and financing conditions remain supportive of growth.", zh: "社会融资成本低位运行，货币政策传导效率改善。" }, where_it_leads: { en: "CITIC Securities sees one rate cut in 2027 and CNY at 6.4-6.5.", zh: "中信证券预计2027年内或降息一次，人民币年底至6.4至6.5。" } },
        { type: "seg", text: { en: "The committee flagged irrational bond trading by major investors from a macro-prudential angle.", zh: "例会要求从宏观审慎角度评估债市，密切关注非理性交易行为。" }, what_it_means: { en: "Long-end bond yields are under official scrutiny.", zh: "长端利率过快波动受到监管关注，防风险权重上升。" }, why_it_happened: { en: "AI capex has drained bond liquidity and lifted global long yields.", zh: "AI资本开支虹吸债市资金，推升全球长端利率。" }, where_it_leads: { en: "Curve stability favours high-grade credit over aggressive duration.", zh: "曲线维稳背景下，高等级信用债性价比优于激进久期。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn10", category: "policy", source: "财联社",
      parts: [
        { type: "seg", text: { en: "Regulators held an expert symposium on long-cycle performance assessment and market support.", zh: "上市公司与证券基金机构座谈会围绕稳市机制、长周期考核听取建议。" }, what_it_means: { en: "Institutional incentives are being aligned with longer holding periods.", zh: "考核周期拉长有助降低机构顺周期抛售行为。" }, why_it_happened: { en: "Policymakers want to encourage dividends, buybacks and M&A.", zh: "监管引导分红回购增持，并优化再融资与并购重组。" }, where_it_leads: { en: "Dividend payout ratios and buyback frequency may rise.", zh: "上市公司分红率与回购频次有望继续抬升。" } },
        { type: "seg", text: { en: "The CSRC plans tighter filing rules for credit rating agencies in securities business.", zh: "证监会拟加强资信评级机构从事证券评级业务备案管理。" }, what_it_means: { en: "Bond rating quality and accountability will be raised.", zh: "评级监管趋严，有助于压缩评级虚高与套利空间。" }, why_it_happened: { en: "Credit stress at some developers underscored rating lag.", zh: "部分房企信用事件暴露评级预警滞后问题。" }, where_it_leads: { en: "High-grade bonds benefit relative to weaker credits.", zh: "高等级信用债相对受益，低资质主体再定价延续。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn11", category: "policy", source: "自然资源部",
      parts: [
        { type: "seg", text: { en: "The Ministry of Natural Resources issued four mining-rights rules with 42 detailed clauses.", zh: "自然资源部集中印发四份矿业权规范性文件，主文件设置42条细则。" }, what_it_means: { en: "Five strategic minerals shift to ministerial-level allocation.", zh: "石油、天然气、铀、钨、稀土由部级负责出让，管控升级。" }, why_it_happened: { en: "Mining rights are moving from administrative approval to property-rights registration.", zh: "矿业权由审批登记转为物权登记，明晰权责与保护。" }, where_it_leads: { en: "State-led consolidation of strategic resources accelerates.", zh: "战略资源向合规龙头集中，供给纪律增强。" } },
        { type: "seg", text: { en: "Lithium and high-purity quartz are among 19 minerals under provincial implementation plans.", zh: "锂、高纯石英等19种战略性矿产由部定计划、省级实施。" }, what_it_means: { en: "Local permitting becomes standardised under a national quota.", zh: "地方执行纳入国家计划框架，避免无序扩张。" }, why_it_happened: { en: "Authorities seek to balance critical-mineral security with price stability.", zh: "兼顾产业链安全与价格稳定，防止产能过剩。" }, where_it_leads: { en: "Project approval visibility improves for qualified miners.", zh: "合规矿企项目审批确定性提升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "cn12", category: "policy", source: "工信部",
      parts: [
        { type: "seg", text: { en: "The MIIT published discretionary penalty benchmarks for rare-earth violations effective immediately.", zh: "工信部印发稀土管理条例行政处罚裁量权基准表，自公布之日起施行。" }, what_it_means: { en: "Enforcement consistency improves across provinces.", zh: "行政处罚尺度统一，地方执法弹性收窄。" }, why_it_happened: { en: "Total-volume control requires enforceable penalties along the whole chain.", zh: "总量调控与全链条监管需要可执行的处罚细项配套。" }, where_it_leads: { en: "Illegal separation capacity faces faster shutdowns.", zh: "违规冶炼分离产能出清速度加快。" } },
        { type: "seg", text: { en: "Eight ministries issued guidance for private firms joining major national projects.", zh: "八部门联合发文，为民企参与国家重大项目划重点。" }, what_it_means: { en: "Private capital gets clearer entry channels in strategic sectors.", zh: "民企参与重大工程的路径与配套机制进一步明确。" }, why_it_happened: { en: "Policymakers aim to revive private investment amid weak fixed-asset data.", zh: "前11月固投偏弱，政策着力提振民间投资信心。" }, where_it_leads: { en: "Equipment, energy and digital infrastructure could see private bids.", zh: "设备、能源与数字基建或迎更多民企参与。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
  ] },
  asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
    {
      id: "as1", category: "capital_market", source: "解放日报",
      parts: [
        { type: "seg", text: { en: "Japan approved a ¥370bn five-year plan to develop seabed rare earths near Minamitorishima from FY2027.", zh: "日本批准五年投3700亿日元开发南鸟岛近海海底稀土，2027年度启动。" }, what_it_means: { en: "Tokyo is spending to cut critical-mineral import dependence.", zh: "日本以国家大型项目定位，谋求降低关键矿产对外依赖。" }, why_it_happened: { en: "China's tighter rare-earth controls exposed supply-chain vulnerability.", zh: "稀土管控升级与出口管制博弈凸显资源安全短板。" }, where_it_leads: { en: "Commercial output is targeted for FY2031, but economics remain unproven.", zh: "目标2031年度商业生产，但成本与提炼技术仍受质疑。" } },
        { type: "seg", text: { en: "Hong Kong saw a string of December listings, including industrial robotics firm Weiyi Intelligent raising HK$450m.", zh: "港股12月新股持续，微亿智造募资约4.50亿港元，公开发售超购2543倍。" }, what_it_means: { en: "Primary activity is recovering on targeted institutional demand.", zh: "港股一级市场回暖，硬科技与消费标签获资金认购。" }, why_it_happened: { en: "Improved secondary-market sentiment and lower valuation baselines drew issuers back.", zh: "估值修复与南向资金活跃推动企业重启赴港上市。" }, where_it_leads: { en: "Pipeline momentum could extend into Q1 2027.", zh: "上市储备项目充足，2027年一季度发行料延续。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as2", category: "capital_market", source: "经济时报",
      parts: [
        { type: "seg", text: { en: "India's InCred Holdings launched a roughly ₹1,494 crore IPO combining a ₹750 crore fresh issue and OFS.", zh: "印度InCred Holdings启动约149.4亿卢比IPO，含75亿卢比新股与老股出售。" }, what_it_means: { en: "NBFC funding access remains open despite tighter global liquidity.", zh: "全球流动性偏紧下，印度非银金融融资渠道仍保持畅通。" }, why_it_happened: { en: "KKR and Moore Strategic Ventures are selling part of their stakes.", zh: "KKR与Moore Strategic Ventures减持退出，估值约947.5亿卢比。" }, where_it_leads: { en: "Further PE exits may test domestic absorption capacity.", zh: "后续私募股权退出将考验印度本土承接力。" } },
        { type: "seg", text: { en: "South Korea's Financial Services Commission said it may expand its ₩100tn market-stabilisation plan.", zh: "韩国金融监管部门称必要时扩大100万亿韩元稳市计划。" }, what_it_means: { en: "Authorities stand ready to backstop memory-driven equity swings.", zh: "监管为存储主线高波动预留托底工具。" }, why_it_happened: { en: "KOSPI futures surged 5% and triggered a circuit breaker earlier this month.", zh: "本月KOSPI 200期货涨5%触发熔断，波动显著放大。" }, where_it_leads: { en: "Policy support lowers tail risk but not valuation risk.", zh: "托底缓解流动性尾部风险，但难消除估值波动。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as3", category: "capital_market", source: "财联社",
      parts: [
        { type: "seg", text: { en: "SK Hynix is preparing an AI-memory test data centre in San Jose, California, on a site bought for $49.5m.", zh: "SK海力士拟在加州圣何塞建设AI内存测试数据中心，购地耗资4950万美元。" }, what_it_means: { en: "Memory makers are moving validation closer to US hyperscalers.", zh: "存储厂商将验证环节前移至美国客户腹地，绑定大客户。" }, why_it_happened: { en: "HBM4 qualification cycles are tightening with AI infrastructure demand.", zh: "HBM4认证周期随AI基建需求提速，需贴近客户协同。" }, where_it_leads: { en: "More upstream capex will follow into US test and packaging capacity.", zh: "后续美国测试与封装产能投资有望跟进。" } },
        { type: "seg", text: { en: "Samsung Electronics granted its memory division a 100% target-achievement bonus for H2.", zh: "三星电子存储器事业部下半年TAI奖金获上限100%，HBM供货与涨价驱动。" }, what_it_means: { en: "Memory profitability is translating directly into compensation.", zh: "存储超级周期兑现为利润与员工激励，景气度获内部印证。" }, why_it_happened: { en: "HBM shipments and higher DRAM and NAND prices lifted division earnings.", zh: "AI基建拉动HBM出货，通用DRAM与NAND价格同步上行。" }, where_it_leads: { en: "Capacity expansion bias may intensify into 2028.", zh: "高盈利或刺激2028年扩产，须警惕周期拐点。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as4", category: "stock", source: "华尔街日报",
      parts: [
        { type: "seg", text: { en: "Nikkei 225 closed down 0.61% at 60,245.04, tracking a 0.7% earlier gain gave way to profit-taking.", zh: "日经225收跌0.61%报60245.04点，前一日涨0.7%后获利回吐。" }, what_it_means: { en: "Japanese equities are range-bound near record levels.", zh: "日股在历史高位附近震荡，缺乏新增驱动。" }, why_it_happened: { en: "SoftBank fell over 4% and higher yields weighed on valuation multiples.", zh: "软银盘中跌超4%，利率上行压制成长股估值。" }, where_it_leads: { en: "Earnings and yen direction will set the next leg.", zh: "后续走势取决于企业盈利与日元汇率。" } },
        { type: "seg", text: { en: "Australia's S&P/ASX 200 rose 0.65% to 9,026.9, with the All Ordinaries up 0.65%.", zh: "澳大利亚ASX 200涨0.65%报9026.9点，全普通股指数同步走高。" }, what_it_means: { en: "Resource and financial weights cushioned the index.", zh: "资源与金融权重提供支撑，表现强于多数亚太市场。" }, why_it_happened: { en: "Gold and base-metal gains offset weakness in Asian tech.", zh: "黄金与基本金属走强，对冲亚洲科技股回落。" }, where_it_leads: { en: "Commodity-linked names remain the ASX ballast.", zh: "大宗商品相关板块仍是澳股稳定器。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as5", category: "stock", source: "国际金融报",
      parts: [
        { type: "seg", text: { en: "KOSPI edged up 0.44% to 5,246.43, supported by Samsung Electronics and SK Hynix.", zh: "韩国KOSPI涨0.44%报5246.43点，三星电子与SK海力士提供支撑。" }, what_it_means: { en: "Memory remains the dominant index driver.", zh: "存储双雄仍是韩股核心定价因子。" }, why_it_happened: { en: "KB Securities projects memory to reach 57% of hyperscaler AI capex in 2027.", zh: "KB证券预计存储占超大规模AI资本开支比重2027年升至57%。" }, where_it_leads: { en: "Index concentration risk stays elevated.", zh: "指数集中度风险居高，回调弹性同样放大。" } },
        { type: "seg", text: { en: "Hong Kong's Hang Seng rose 0.46% to 22,697.41 and the H-share index gained 0.55%.", zh: "恒生指数涨0.46%报22697.41点，国企指数涨0.55%，恒生科技涨0.81%。" }, what_it_means: { en: "HK equities held firm despite a weak mainland session.", zh: "港股在A股调整中逆势收红，体现独立定价。" }, why_it_happened: { en: "Lower US-China trade tensions and high-dividend bank buying supported sentiment.", zh: "中美关税休战延长与高股息银行买盘提振情绪。" }, where_it_leads: { en: "Southbound flows remain the key marginal buyer.", zh: "南向资金仍是港股边际定价力量。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as6", category: "stock", source: "华尔街日报",
      parts: [
        { type: "seg", text: { en: "India's Sensex fell 0.95% to 82,179.20 and Nifty dropped 0.96% to 25,280.40.", zh: "印度Sensex跌0.95%报82179.20点，Nifty跌0.96%报25280.40点。" }, what_it_means: { en: "Indian equities lagged peers amid valuation and flow concerns.", zh: "估值偏高与外资流向谨慎令印度跑输亚太同业。" }, why_it_happened: { en: "Morgan Stanley forecasts India GDP growth slowing from 8.0% to 7.0% in 2027.", zh: "摩根士丹利预计印度增速由8.0%放缓至7.0%，压制风险偏好。" }, where_it_leads: { en: "Earnings delivery becomes critical to defend multiples.", zh: "盈利兑现成为支撑高估值的关键。" } },
        { type: "seg", text: { en: "Indonesia's JSX index was flat at 5,189.20, down nearly 40% year to date.", zh: "印尼JSX指数微涨0.05%报5189.20点，年内累计跌近40%。" }, what_it_means: { en: "Southeast Asian markets remain detached from the AI trade.", zh: "东南亚市场与AI主线脱节，资金持续流出。" }, why_it_happened: { en: "Commodity dependence and currency pressure weighed on local equities.", zh: "大宗商品依赖与汇率压力拖累本地股市。" }, where_it_leads: { en: "Valuation reset may attract selective long-term capital.", zh: "深度回调后或吸引长期资金选择性布局。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as7", category: "macro", source: "新华财经",
      parts: [
        { type: "seg", text: { en: "Japan's November core CPI rose 2.6% year on year, a third straight month above the 2% target.", zh: "日本11月核心CPI同比涨2.6%，连续第三个月高于2%目标。" }, what_it_means: { en: "Underlying inflation is broad rather than solely energy-driven.", zh: "通胀并非单一能源扰动，工资向价格传导持续。" }, why_it_happened: { en: "Energy prices jumped 7.7%, electricity 10.2%, and AI-linked chip costs rose.", zh: "能源涨7.7%、电价涨10.2%，AI相关半导体涨价叠加。" }, where_it_leads: { en: "Further BoJ tightening remains likely in 2027.", zh: "2027年日本央行继续加息的概率较高。" } },
        { type: "seg", text: { en: "Super-core CPI excluding food and energy held at 2.2%, while producer prices rose 7.7%.", zh: "剔除生鲜与能源的超级核心CPI持平2.2%，企业物价指数涨7.7%。" }, what_it_means: { en: "Pipeline cost pressure has yet to fully pass through to consumers.", zh: "企业端成本压力仍高于消费端，后续传导未完。" }, why_it_happened: { en: "Yen weakness pushed import prices up 28% year on year.", zh: "日元贬值令进口价格同比大涨28%，输入型压力显著。" }, where_it_leads: { en: "Real wages staying negative caps domestic consumption.", zh: "实际工资再度转负，制约内需修复力度。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as8", category: "macro", source: "东亚银行",
      parts: [
        { type: "seg", text: { en: "Japan's real policy rate stood at -1.4% in November despite the December hike to 1.5%.", zh: "东亚银行测算日本11月实际政策利率为-1.4%，尽管12月已加息至1.5%。" }, what_it_means: { en: "Monetary conditions stay accommodative and explain yen weakness.", zh: "实际利率仍为负，政策尚未收紧，解释日元持续承压。" }, why_it_happened: { en: "Core inflation outpaced the policy rate and the BoJ's neutral range is 1.1%-2.5%.", zh: "核心通胀高于政策利率，央行中性利率区间为1.1%至2.5%。" }, where_it_leads: { en: "Derivatives price at least two more 25bp hikes by end-2027.", zh: "衍生品市场定价2027年底前至少再加息两次。" } },
        { type: "seg", text: { en: "Japan's economy is forecast to grow 0.9% in 2026 and 0.5% in 2027 per Morgan Stanley.", zh: "摩根士丹利预计日本经济2026年增长0.9%，2027年放缓至0.5%。" }, what_it_means: { en: "Energy costs and tighter policy will moderate expansion.", zh: "高能源成本与政策正常化共同压低增速。" }, why_it_happened: { en: "Government measures and global AI demand provide the main offsets.", zh: "财政措施与全球AI需求构成主要支撑。" }, where_it_leads: { en: "Growth-inflation trade-off complicates the BoJ path.", zh: "增长与通胀两难令加息节奏更趋渐进。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as9", category: "macro", source: "凤凰财经",
      parts: [
        { type: "seg", text: { en: "KB Securities estimates 2027 hyperscaler AI capex at $1.3tn, up about 60% year on year.", zh: "KB证券预计2027年全球超大规模AI基建投资达1.3万亿美元，同比增约60%。" }, what_it_means: { en: "Korea's export engine remains tied to memory and AI components.", zh: "韩国出口景气仍高度绑定存储与AI零部件。" }, why_it_happened: { en: "Memory's share of AI infrastructure spend is set to climb from 14% in 2025 to 57% in 2027.", zh: "存储占AI基建投资比重预计从2025年14%升至2027年57%。" }, where_it_leads: { en: "Korean semiconductor exports should stay strong into H1 2027.", zh: "韩国半导体出口2027年上半年料维持强势。" } },
        { type: "seg", text: { en: "RBI kept its policy framework focused on price stability while issuing new digital-payment and AI guidance.", zh: "印度央行发布数字支付与金融业AI负责任采用指引，维持价格稳定优先。" }, what_it_means: { en: "Regulation is tightening alongside 7% growth.", zh: "高增长下金融监管补位，侧重支付安全与AI治理。" }, why_it_happened: { en: "Morgan Stanley expects India's CPI to average 5.2% in 2027.", zh: "摩根士丹利预计印度2027年CPI均值5.2%，通胀压力仍在。" }, where_it_leads: { en: "Policy rate is forecast to rise to 6.25% by end-2027.", zh: "2027年底政策利率或升至6.25%，抑制估值扩张。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as10", category: "policy", source: "日本央行",
      parts: [
        { type: "seg", text: { en: "The Bank of Japan raised its overnight call rate 25bp to 1.5% on a 7-2 vote, effective December 21.", zh: "日本央行7比2投票加息25个基点至1.5%，12月21日起生效，创1995年来新高。" }, what_it_means: { en: "Third hike of 2026, the first three-in-one-year since 1989.", zh: "年内第三次加息，为1989年以来首次单年三度收紧。" }, why_it_happened: { en: "Core CPI above target, yen depreciation and AI demand lifted price risks.", zh: "核心CPI超标、日元贬值与AI需求共同推升物价风险。" }, where_it_leads: { en: "Governor Ueda signalled further gradual normalisation ahead.", zh: "植田和男保留继续渐进加息空间，未承诺固定路径。" } },
        { type: "seg", text: { en: "The yen barely rallied, staying above ¥160 per dollar, while the Nikkei rose 1.2% on the decision day.", zh: "决议后日元仅小幅回升，仍徘徊160上方，日经当日反涨1.2%。" }, what_it_means: { en: "The move was fully priced and real yields stay negative.", zh: "加息已被充分定价，实际利率仍负，日元缺乏支撑。" }, why_it_happened: { en: "The Fed's 4.00%-4.25% range keeps the rate differential wide.", zh: "美联储利率维持4.00%至4.25%，美日利差依旧悬殊。" }, where_it_leads: { en: "FX intervention risk rises if yen slides further.", zh: "若日元继续走弱，汇率干预风险抬升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as11", category: "policy", source: "印度央行",
      parts: [
        { type: "seg", text: { en: "The RBI ordered payment system operators to report security breaches and confidential leaks immediately.", zh: "印度央行要求支付系统运营商立即通报安全漏洞与机密信息泄露。" }, what_it_means: { en: "Digital-payment resilience moves to the top of the regulatory agenda.", zh: "数字支付安全成为监管优先项，合规成本上升。" }, why_it_happened: { en: "Rapid UPI expansion has widened the operational attack surface.", zh: "UPI快速普及放大系统暴露面与数据风险。" }, where_it_leads: { en: "Fintechs may face stricter audit and disclosure duties.", zh: "金融科技公司审计与披露义务料进一步加严。" } },
        { type: "seg", text: { en: "South Korea convened Samsung and other chipmakers to assess the US export-control bill's supply impact.", zh: "韩国政府召集三星等企业评估美国芯片出口管制法案的供应链冲击。" }, what_it_means: { en: "Seoul is preparing contingency plans for extraterritorial controls.", zh: "韩企需应对美国长臂管辖带来的合规与产能扰动。" }, why_it_happened: { en: "Trump said he would sign the Export Controls Modernization Act of 2026.", zh: "特朗普表态将签署《2026年出口管制现代化法案》。" }, where_it_leads: { en: "Allied pushback may soften enforcement scope.", zh: "盟友反对或在执行细则上争取豁免空间。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "as12", category: "policy", source: "央视新闻",
      parts: [
        { type: "seg", text: { en: "Japan's government approved the deep-sea rare-earth project as a national economic-security flagship.", zh: "日本将南鸟岛深海稀土列为经济安保「K计划」国家大型项目。" }, what_it_means: { en: "Industrial policy is explicitly targeting supply-chain autonomy.", zh: "产业政策直指关键矿产自主可控，财政投入长期化。" }, why_it_happened: { en: "Rare-earth export controls highlighted concentrated processing outside Japan.", zh: "稀土管控暴露冶炼分离环节高度依赖海外。" }, where_it_leads: { en: "Domestic critics doubt commercial viability even after extraction.", zh: "日本国内质疑即便开采成功亦难解决提炼与成本难题。" } },
        { type: "seg", text: { en: "Australia's ASX and Japan's exchange saw normal year-end operations as Asia markets stayed open.", zh: "亚太主要交易所维持正常交易，成为圣诞期间全球资金定价窗口。" }, what_it_means: { en: "Regional price discovery temporarily carries global risk sentiment.", zh: "欧美休市期间，亚太承担全球风险偏好定价。" }, why_it_happened: { en: "US and European markets closed or shortened for Christmas.", zh: "美股全天休市、欧股提前收盘，跨区联动减弱。" }, where_it_leads: { en: "January reopening may bring catch-up gaps.", zh: "节后开盘或出现补涨补跌跳空。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
  ] },
  us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
    {
      id: "us1", category: "capital_market", source: "财联社",
      investment_advice: { en: "Trade-detente extension lowers near-term tariff tail risk; favour cyclicals into the holiday window.", zh: "关税休战延长缓释短期尾部风险，顺周期板块可适度增配。" },
      parts: [
        { type: "seg", text: { en: "The US and China extended their tariff truce to July 10, 2027, lifting pre-Christmas risk appetite.", zh: "中美关税休战延长至2027年7月10日，提振圣诞前风险偏好。" }, what_it_means: { en: "A near-term escalation scenario is pushed out by six months.", zh: "短期关税升级风险延后半年，企业备货与资本开支可见度提升。" }, why_it_happened: { en: "Both sides sought stability after the Miami G20 leaders' meeting.", zh: "迈阿密G20会晤后，双方均需为经贸磋商留出缓冲期。" }, where_it_leads: { en: "Focus shifts to the chip bill as the next friction point.", zh: "市场焦点转向芯片出口管制法案这一新摩擦点。" } },
        { type: "seg", text: { en: "The VIX fell to a two-month low and NYSE advancers outnumbered decliners roughly 4 to 1.", zh: "VIX盘中降至两个多月低位，纽交所涨跌家数比约4比1。" }, what_it_means: { en: "Broad participation, not just mega-cap strength, drove the rally.", zh: "上涨广度改善，并非仅靠大型科技股拉动。" }, why_it_happened: { en: "Short pre-holiday trading amplified position squaring ahead of year-end.", zh: "假期前缩短交易日放大了获利了结与头寸调整。" }, where_it_leads: { en: "Thin liquidity may exaggerate moves in the first week of January.", zh: "年初清淡流动性或放大指数波动。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us2", category: "capital_market", source: "SPAC merger filing",
      investment_advice: { en: "SPAC structures are reviving for strategic materials; diligence on federal funding dependence.", zh: "先进材料SPAC上市回暖，需审慎评估对联邦资金依赖度。" },
      parts: [
        { type: "seg", text: { en: "Advanced-materials maker 6K agreed to merge with D. Boral Acquisition I at a $550m pre-money enterprise value.", zh: "先进材料公司6K与SPAC D. Boral签署合并协议，投前估值5.5亿美元。" }, what_it_means: { en: "Public markets are reopening for domestic critical-material assets.", zh: "美国本土关键材料资产重获公开市场融资通道。" }, why_it_happened: { en: "6K secured $250m conditional DoD loan support and a $50m DOE grant.", zh: "6K获国防部战略资本办公室2.5亿美元有条件贷款与能源部5000万美元补助。" }, where_it_leads: { en: "Completion is targeted for H1 2027 subject to $100m PIPE financing.", zh: "预计2027年上半年完成，需配套1亿美元PIPE融资。" } },
        { type: "seg", text: { en: "Legal-tech platform Atticor agreed to go public via Irenic Acquisition at about $2.6bn valuation.", zh: "法律科技平台Atticor借壳Irenic上市，估值约26亿美元。" }, what_it_means: { en: "SPAC dealmaking is broadening beyond industrials.", zh: "SPAC并购从工业材料扩展至软件与专业服务。" }, why_it_happened: { en: "The deal includes $150m in institutional PIPE and $252.5m in trust cash.", zh: "交易获1.5亿美元PIPE及2.525亿美元信托现金支持。" }, where_it_leads: { en: "Execution quality will decide whether new issues hold their valuation.", zh: "上市后业绩兑现决定新上市公司估值能否站稳。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us3", category: "capital_market", source: "SEC filings",
      investment_advice: { en: "Small-cap energy and nuclear names still find placement demand, but dilution terms are demanding.", zh: "小盘能源与核能仍有定增需求，但摊薄与认股权证条款偏苛刻。" },
      parts: [
        { type: "seg", text: { en: "Nuclear-fuel startup LIS Technologies completed a $18.6m IPO at $6.00 per share on Nasdaq.", zh: "核燃料技术公司LIS Technologies以每股6美元完成1860万美元IPO。" }, what_it_means: { en: "Investors are funding domestic uranium-enrichment capacity.", zh: "资金仍愿意为美国本土铀浓缩技术提供早期资本。" }, why_it_happened: { en: "Its CRISLA laser enrichment platform targets commercial reactor and SMR customers.", zh: "CRISLA激光浓缩平台面向商业堆与小型模块化反应堆客户。" }, where_it_leads: { en: "Nuclear supply-chain listings may increase in 2027.", zh: "核能产业链IPO数量或在2027年增加。" } },
        { type: "seg", text: { en: "Energy-storage firm NeoVolta priced a $15m registered direct offering at $1.69 per share with warrants.", zh: "储能公司NeoVolta以每股1.69美元定价1500万美元注册直接发行并附认股权证。" }, what_it_means: { en: "Small-cap capital raising relies on warrants to clear demand.", zh: "小盘股融资需附认股权证才能吸引机构认购。" }, why_it_happened: { en: "Proceeds will fund working capital and debt repayment amid high rates.", zh: "高利率下募资用于营运资金与提前偿债。" }, where_it_leads: { en: "Dilution pressure limits near-term upside for smaller issuers.", zh: "摊薄压力制约中小市值发行人短期股价空间。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us4", category: "stock", source: "财联社",
      investment_advice: { en: "Santa Claus rally is intact but narrow; keep hedges given 5% 10-year yield.", zh: "圣诞行情延续但结构偏窄，10年期美债5%附近宜保留对冲。" },
      parts: [
        { type: "seg", text: { en: "The Dow rose 0.86% to 50,539.15, the S&P 500 gained 0.71% to 7,430.93 and Nasdaq added 0.63%.", zh: "道指涨0.86%报50539.15点，标普500涨0.71%报7430.93点，纳指涨0.63%。" }, what_it_means: { en: "The S&P posted a second straight weekly gain for the first time since early September.", zh: "标普500自9月初以来首次连涨两周，风险偏好修复。" }, why_it_happened: { en: "Mega-cap technology and the tariff-truce extension carried thin holiday trading.", zh: "大型科技股与关税休战延长支撑清淡假期交投。" }, where_it_leads: { en: "Full-week gains were 1.95% Dow, 1.78% S&P and 1.2% Nasdaq.", zh: "全周道指涨1.95%、标普涨1.78%、纳指涨1.2%。" } },
        { type: "seg", text: { en: "Financial and energy stocks advanced broadly while the Philadelphia Semiconductor Index fell 0.90%.", zh: "金融与能源股全线走高，费城半导体指数逆势跌0.90%，本周累跌4.4%。" }, what_it_means: { en: "Rotation out of chips into cyclicals and value is underway.", zh: "资金自芯片板块轮动至金融、能源等顺周期价值股。" }, why_it_happened: { en: "Export-control concerns and memory-cycle jitters hit chip names.", zh: "出口管制担忧与存储周期分歧压制半导体板块。" }, where_it_leads: { en: "Breadth improvement is constructive if earnings hold up.", zh: "只要盈利跟上，市场广度改善对指数是积极信号。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us5", category: "stock", source: "每日经济新闻",
      investment_advice: { en: "Data scarcity is a real moat, but record prices leave little margin for safety missteps.", zh: "高质量语料确属壁垒，但股价新高后对安全事件容错率极低。" },
      parts: [
        { type: "seg", text: { en: "Anthropic climbed 2.71% to $157.05, an intraday and closing record, after launching Claude Opus 5.6.", zh: "Anthropic涨2.71%报157.05美元，盘中及收盘均创上市新高。" }, what_it_means: { en: "New professional-grade models are being rewarded despite AI-capex scepticism.", zh: "尽管市场质疑AI资本开支，专业模型迭代仍获估值认可。" }, why_it_happened: { en: "Opus and Sonnet 5.6 kept prior pricing while upgrading coding and legal tasks.", zh: "新模型维持原价并强化编程、法律等专业能力与安全防护。" }, where_it_leads: { en: "Enterprise adoption metrics will be the next test.", zh: "企业端付费渗透率将成为下一验证点。" } },
        { type: "seg", text: { en: "A Korean publishers' survey found Anthropic bought over 850 tonnes of physical books for training.", zh: "韩国出版协会调查显示，Anthropic累计采购超850吨纸质书用于训练。" }, what_it_means: { en: "AI data competition has extended from web text to physical archives.", zh: "训练数据争夺从数字内容延伸至实体图书，优质语料稀缺。" }, why_it_happened: { en: "Over a quarter of 121 publishers received bulk anonymous orders in three years.", zh: "121家受访出版社中逾四分之一曾收到陌生大批量购书请求。" }, where_it_leads: { en: "Content licensing costs may rise for all model developers.", zh: "内容授权成本上升将抬升全行业训练门槛。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us6", category: "stock", source: "中新经纬",
      investment_advice: { en: "Memory divergence between bulls and bears is extreme; prefer valuation discipline over momentum.", zh: "存储多空分歧极大，宜以估值纪律替代趋势追涨。" },
      parts: [
        { type: "seg", text: { en: "Micron fell over 1% and SK Hynix dropped more than 2% in the US session.", zh: "美光科技跌超1%，SK海力士跌超2%，存储芯片股走弱。" }, what_it_means: { en: "The memory supercycle trade is splitting on 2028 supply risk.", zh: "市场开始交易2028年新增产能，存储超级周期定价分化。" }, why_it_happened: { en: "Bernstein warned NAND could peak within six months and DRAM within twelve.", zh: "伯恩斯坦警告NAND或六个月内见顶、DRAM十二个月内见顶。" }, where_it_leads: { en: "Contract-price data and hyperscaler capex guidance are key catalysts.", zh: "合约价与超大规模资本开支指引将是关键催化。" } },
        { type: "seg", text: { en: "Goldman raised Micron to Buy with a $1,100 target while Bernstein cut it to Market Perform at $760.", zh: "高盛上调美光至买入、目标价1100美元，伯恩斯坦下调至与大盘持平、目标760美元。" }, what_it_means: { en: "Wall Street is split on whether 2027 tightness offsets 2028 supply.", zh: "分歧核心在于2027年紧缺能否抵消2028年供给释放。" }, why_it_happened: { en: "Micron has fallen over 40% from its June peak near $1,253.", zh: "美光自6月约1253美元高点回落逾40%，估值倍数显著压缩。" }, where_it_leads: { en: "Expect elevated volatility around memory earnings.", zh: "存储股财报前后波动率料维持高位。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us7", category: "macro", source: "新华社",
      parts: [
        { type: "seg", text: { en: "The Fed unanimously hiked 25bp to 4.00%-4.25% on December 9, its second increase of 2026.", zh: "美联储12月9日全票加息25个基点至4.00%至4.25%，为年内第二次。" }, what_it_means: { en: "Policy is actively restraining sticky inflation rather than merely observing.", zh: "美联储转向主动压制价格压力，不再仅评估前次加息效果。" }, why_it_happened: { en: "October core PCE rose 3.3% and 52% of PCE categories exceeded 3% gains.", zh: "10月核心PCE同比3.3%，199个分项中52%涨幅超过3%。" }, where_it_leads: { en: "Chair Warsh signalled financial conditions are not yet tight.", zh: "主席沃什称整体金融环境尚未紧缩，后续仍有收紧空间。" } },
        { type: "seg", text: { en: "The Fed lifted its 2026 GDP forecast from 2.3% to 2.9% and 2027 PCE forecast to 2.4%.", zh: "美联储将2026年GDP预测由2.3%上调至2.9%，2027年PCE预测升至2.4%。" }, what_it_means: { en: "Growth resilience gives the central bank room to stay hawkish.", zh: "经济韧性为继续加息提供现实基础，软着陆仍是基准情形。" }, why_it_happened: { en: "AI capex and resilient consumer spending offset higher borrowing costs.", zh: "AI资本开支与消费韧性抵消了融资成本上升。" }, where_it_leads: { en: "JPMorgan expects two more hikes to 4.50%-4.75% in 2027.", zh: "摩根大通预计2027年再加息两次至4.50%至4.75%。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us8", category: "macro", source: "金十数据",
      parts: [
        { type: "seg", text: { en: "The 30-year Treasury yield rose 2.24bp to 5.433% while the 10-year sat near 5.028%.", zh: "30年期美债收益率涨2.24个基点报5.433%，10年期报5.028%。" }, what_it_means: { en: "Long-end yields remain close to JPMorgan's 5.5% valuation ceiling.", zh: "长端利率逼近摩根大通划定的5.5%估值压缩阈值。" }, why_it_happened: { en: "Sticky inflation, heavy AI-related debt issuance and fiscal deficits kept term premia elevated.", zh: "通胀黏性、AI债务融资与财政赤字共同推高期限溢价。" }, where_it_leads: { en: "A break above 5.5% would pressure equity multiples.", zh: "若突破5.5%，股市估值倍数将面临显著压缩。" } },
        { type: "seg", text: { en: "COMEX gold gained 0.91% to $3,651.5/oz and silver jumped 2.4% to $42.81/oz.", zh: "COMEX黄金涨0.91%报3651.5美元/盎司，白银涨2.4%报42.81美元。" }, what_it_means: { en: "Precious metals are hedging both inflation and geopolitical risk.", zh: "贵金属同时对冲通胀黏性与地缘冲突风险。" }, why_it_happened: { en: "Middle East tensions and dollar softening on the chip bill boosted bullion.", zh: "中东局势与芯片法案拖累美元，共同提振金银。" }, where_it_leads: { en: "Morgan Stanley retains gold as its top commodity pick for 2027.", zh: "摩根士丹利维持黄金为2027年首选大宗商品。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us9", category: "macro", source: "金十数据",
      parts: [
        { type: "seg", text: { en: "WTI crude settled at $80.59 a barrel and Brent at $90.52 after Middle East supply fears eased.", zh: "WTI原油收跌0.42%报80.59美元/桶，布伦特报90.52美元。" }, what_it_means: { en: "Energy-driven inflation pressure is stabilising near elevated levels.", zh: "能源通胀压力在高位企稳，但回落速度仍偏慢。" }, why_it_happened: { en: "Trump ruled out immediate military action on Iran, while OPEC exports neared targets.", zh: "特朗普排除立即对伊动武，欧佩克出口接近预期门槛。" }, where_it_leads: { en: "BlackRock sees energy's inflation impulse turning negative by end-2027.", zh: "贝莱德预计能源对通胀的推动到2027年底转为拖累。" } },
        { type: "seg", text: { en: "The dollar index slipped 0.20% to 106.11 even as it headed for its best year since 2022.", zh: "美元指数跌0.20%报106.11，但全年仍有望创2022年来最佳表现。" }, what_it_means: { en: "Rate differentials dominate over short-term policy noise.", zh: "利差逻辑主导美元，短期政治噪音难改强势格局。" }, why_it_happened: { en: "Trump's chip-bill comments weighed on the dollar against a hawkish Fed backdrop.", zh: "芯片法案表态短线压制美元，但鹰派美联储构成支撑。" }, where_it_leads: { en: "Morgan Stanley sees modest further dollar strength in 2027.", zh: "摩根士丹利预计2027年美元温和走强。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us10", category: "policy", source: "财联社",
      parts: [
        { type: "seg", text: { en: "The December dot plot raised the 2027 median fed funds projection from 4.1% to 4.6%.", zh: "12月点阵图将2027年底联邦基金利率中值从4.1%上调至4.6%。" }, what_it_means: { en: "17 of 18 officials expect at least two more hikes next year.", zh: "18位官员中17位预期2027年加息，其中8人预计加三次。" }, why_it_happened: { en: "Core inflation has repeatedly surprised to the upside.", zh: "核心通胀连续超预期，迫使政策路径整体上移。" }, where_it_leads: { en: "Markets price roughly 70% odds of a January move.", zh: "利率期货定价1月再加息概率约70%，3月约50%。" } },
        { type: "seg", text: { en: "NY Fed President Williams said AI-driven price pressure has become a lasting inflation factor.", zh: "纽约联储主席威廉姆斯称AI热潮带来的价格压力已成持续通胀因素。" }, what_it_means: { en: "Technology investment is now part of the monetary policy reaction function.", zh: "AI投资从增长变量转为通胀变量，增加联储决策难度。" }, why_it_happened: { en: "Data-centre buildout is straining power, equipment and skilled labour supply.", zh: "数据中心建设推高电力、设备与技工成本。" }, where_it_leads: { en: "Higher neutral-rate assumptions may persist into 2028.", zh: "中性利率上移的判断或延续至2028年。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us11", category: "policy", source: "环球时报",
      parts: [
        { type: "seg", text: { en: "Trump said he would sign the Export Controls Modernization Act of 2026 despite reservations.", zh: "特朗普表示虽心存疑虑，仍将签署《2026年出口管制现代化法案》。" }, what_it_means: { en: "Broader controls on commercial chips and general compute are becoming law.", zh: "商业芯片与通用算力被纳入管制框架，长臂管辖风险上升。" }, why_it_happened: { en: "He opted against a veto battle with congressional hawks while hinting at lenient enforcement.", zh: "避免与国会鹰派对决，同时暗示行政执行层面放宽范围。" }, where_it_leads: { en: "Implementation rules and licence practices will determine real impact.", zh: "最终影响取决于许可细则与行政执行力度。" } },
        { type: "seg", text: { en: "Chip stocks fell on the news and EU and Japanese officials publicly objected to the extraterritorial reach.", zh: "消息公布后美芯片股下挫，欧盟与日本官员公开反对外延式域外管辖。" }, what_it_means: { en: "Allied resistance is unusually unified across competitors and partners.", zh: "竞争对手与盟友罕见一致反对，凸显单边管制成本。" }, why_it_happened: { en: "The bill risks fragmenting global semiconductor and AI supply chains.", zh: "法案可能割裂全球半导体与AI产供链，抬升企业成本。" }, where_it_leads: { en: "China has vowed resolute countermeasures if implemented.", zh: "中方已警告若落地将坚决反制，供应链波动风险上升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "us12", category: "policy", source: "金元证券",
      parts: [
        { type: "seg", text: { en: "Trump signed the first farm bill passed by Congress since 2018.", zh: "特朗普签署国会自2018年以来通过的首部农业法案。" }, what_it_means: { en: "Multiyear agricultural support returns after eight years of extensions.", zh: "多年期农业补贴框架恢复，减少政策不确定性。" }, why_it_happened: { en: "Lawmakers sought to stabilise farm income amid elevated input costs.", zh: "高投入成本挤压农场收益，立法需稳定预期。" }, where_it_leads: { en: "Ag commodities and rural credit visibility improves.", zh: "农产品与农村信贷政策可见度提升。" } },
        { type: "seg", text: { en: "The Pentagon released its 2026 Cyber Strategy, expanding offensive cyber operations.", zh: "美国国防部发布《2026年网络战略》，加码进攻性网络行动。" }, what_it_means: { en: "Cyber defence budgets and private security demand are set to grow.", zh: "网络攻防常态化，信息安全支出具备政策支撑。" }, why_it_happened: { en: "AI-powered attacks have driven a surge in incident response volumes.", zh: "AI驱动的网络攻击激增，Cloudflare称12月响应需求暴增3000%。" }, where_it_leads: { en: "Cybersecurity vendors may see contract tailwinds in 2027.", zh: "网络安全厂商2027年订单有望受益。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
  ] },
  europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
    {
      id: "eu1", category: "capital_market", source: "Euronext",
      parts: [
        { type: "seg", text: { en: "Imperial Brands' board backed a £30.2bn takeover approach from Altria and Japan Tobacco.", zh: "帝国品牌董事会支持奥驰亚与日本烟草302亿英镑收购要约。" }, what_it_means: { en: "Tobacco consolidation is returning at a premium to prior valuations.", zh: "烟草行业整合重启，估值溢价获董事会认可。" }, why_it_happened: { en: "Four earlier bids were rejected over valuation before terms improved.", zh: "此前四次报价因估值偏低被拒，新方案提高对价。" }, where_it_leads: { en: "Imperial shares jumped 4.9% and UK M&A activity may pick up.", zh: "帝国品牌涨4.9%，英国大型并购活跃度或回升。" } },
        { type: "seg", text: { en: "STOXX Europe 600's quarterly review took effect December 21, adding PGE, Camurus and Helios Towers.", zh: "欧洲斯托克600季度调整12月21日生效，纳入PGE、Camurus等，剔除Delivery Hero等。" }, what_it_means: { en: "Index composition rotates toward utilities, biotech and telecom towers.", zh: "成分向公用事业、生物科技与通信铁塔倾斜。" }, why_it_happened: { en: "Regular quarterly rebalancing reflected market-cap and sector shifts.", zh: "常规季度调整反映市值与行业权重变化。" }, where_it_leads: { en: "Passive flows will rebalance into the new constituents.", zh: "被动资金将按新权重完成调仓。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu2", category: "capital_market", source: "新华财经",
      parts: [
        { type: "seg", text: { en: "Agricultural Bank of China helped Abu Dhabi First Bank issue its first panda bond.", zh: "农业银行助力阿布扎比第一银行发行首单熊猫债。" }, what_it_means: { en: "RMB debt is gaining traction as a Middle Eastern funding currency.", zh: "人民币债券获中东发行人认可，国际化使用场景拓宽。" }, why_it_happened: { en: "Onshore RMB funding costs remain low relative to USD and EUR.", zh: "在岸人民币融资成本低于美元与欧元，吸引力提升。" }, where_it_leads: { en: "More sovereign and Gulf issuer panda deals are plausible in 2027.", zh: "2027年或迎来更多主权与海湾发行人熊猫债。" } },
        { type: "seg", text: { en: "European corporate bond supply stayed measured into year-end as ECB tightening kept yields elevated.", zh: "欧央行加息推高收益率，欧洲企业债发行年末保持克制。" }, what_it_means: { en: "Issuers are waiting for a clearer 2027 rate peak.", zh: "发行人观望2027年利率顶点，避免高成本锁定。" }, why_it_happened: { en: "The ECB hiked 25bp on December 17 and raised its 2027 inflation forecast to 3.1%.", zh: "欧央行12月17日加息25个基点，将2027年通胀预期上调至3.1%。" }, where_it_leads: { en: "Refinancing walls will test credit spreads in H1 2027.", zh: "2027年上半年再融资高峰将检验信用利差韧性。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu3", category: "capital_market", source: "新华社",
      parts: [
        { type: "seg", text: { en: "London's FTSE 100 snapped a two-week losing streak, rising 0.36% to 10,946.32 on banking strength.", zh: "富时100涨0.36%报10946.32点，终结两周连跌，银行股连涨六日。" }, what_it_means: { en: "Financials are the index's anchor as tech exposure stays light.", zh: "低科技权重叠加金融走强，令英股脱离AI抛售。" }, why_it_happened: { en: "The Bank of England's surprise rate hold supported bank margins.", zh: "英国央行意外按兵不动，缓解银行净息差担忧。" }, where_it_leads: { en: "FTSE 100 is set for a sixth straight annual gain, up about 10.3%.", zh: "富时100有望连续第六年上涨，年内涨幅约10.3%。" } },
        { type: "seg", text: { en: "HSBC and Lion Finance Group rose about 1% each in thin Christmas Eve trading.", zh: "汇丰与Lion Finance各涨约1%，贵金属矿商板块涨1.8%。" }, what_it_means: { en: "Value and income names attracted pre-holiday inflows.", zh: "假期前资金偏向价值与高收益资产。" }, why_it_happened: { en: "Gold and silver rallies lifted miners while the trade truce aided sentiment.", zh: "金银走强提振矿业股，中美休战改善整体情绪。" }, where_it_leads: { en: "Breadth of 2-to-1 advancers supports near-term stability.", zh: "涨跌家数比2比1，短期市场结构稳健。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu4", category: "stock", source: "新华社",
      parts: [
        { type: "seg", text: { en: "France's CAC 40 gained 0.32% to 8,382.20, with weekly gains of 2.79%.", zh: "法国CAC40涨0.32%报8382.20点，全周累涨2.79%。" }, what_it_means: { en: "French equities rebounded from December's ECB-driven selloff.", zh: "法股自欧央行决议引发的下跌中修复。" }, why_it_happened: { en: "Schneider Electric, LVMH and BNP Paribas led turnover on the holiday-shortened session.", zh: "施耐德、LVMH与法巴成交居前，节前仓位回补。" }, where_it_leads: { en: "Fiscal consolidation still caps French multiple expansion.", zh: "财政整顿仍制约法国股市估值扩张。" } },
        { type: "seg", text: { en: "Germany's DAX climbed 1.41% to 26,305.62 before the Christmas market closure.", zh: "德国DAX涨1.41%报26305.62点，圣诞前收高。" }, what_it_means: { en: "German assets outperformed on fiscal and industrial resilience.", zh: "财政扩张与工业韧性支撑德股跑赢欧股同业。" }, why_it_happened: { en: "Goldman forecasts German Q4 2027 GDP growth of 1.2% versus France's 0.3%.", zh: "高盛预计2027年四季度同比德国增1.2%、法国仅0.3%。" }, where_it_leads: { en: "The growth gap favours German equities over French in 2027.", zh: "增长分化料令2027年德股继续优于法股。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu5", category: "stock", source: "MoneyDJ",
      parts: [
        { type: "seg", text: { en: "European media stocks slid after BofA warned AI agents could erode online classifieds and ad agencies.", zh: "美银示警AI代理削弱分类广告平台与传统广告商护城河，阳狮与WPP下挫。" }, what_it_means: { en: "AI disruption is broadening from software into advertising budgets.", zh: "AI冲击从软件延伸至广告预算分配，传统中介承压。" }, why_it_happened: { en: "Ad spend is shifting toward large technology platforms.", zh: "广告预算向科技巨头集中，代理商溢价被压缩。" }, where_it_leads: { en: "Legacy media multiples face structural de-rating.", zh: "传统媒体估值面临结构性下修。" } },
        { type: "seg", text: { en: "Puma plunged 14.5% after cutting guidance on a North American licence partner's payment default.", zh: "彪马因北美授权伙伴未履约下调财测，股价暴跌14.5%。" }, what_it_means: { en: "Consumer discretionary names remain vulnerable to idiosyncratic shocks.", zh: "可选消费个股在弱宏观下对经营意外高度敏感。" }, why_it_happened: { en: "The firm warned operating losses would exceed prior expectations.", zh: "公司预计营业亏损较先前指引进一步扩大。" }, where_it_leads: { en: "Selective stock-picking matters more than sector beta in Europe.", zh: "欧股配置更需自下而上选股，而非押注板块贝塔。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu6", category: "macro", source: "欧盟统计局",
      parts: [
        { type: "seg", text: { en: "Eurozone November inflation was confirmed at 3.7%, down from 4.0% in October but near twice target.", zh: "欧元区11月通胀终值3.7%，低于10月4.0%，但仍接近目标两倍。" }, what_it_means: { en: "Disinflation is too slow for the ECB to pivot.", zh: "回落速度不足以支持欧央行转向宽松。" }, why_it_happened: { en: "Energy prices rose 17.9% year on year while services gained 3.1%.", zh: "能源价格同比涨17.9%，服务价格涨3.1%，传导仍在持续。" }, where_it_leads: { en: "Core inflation is projected to climb to 2.8% in 2027.", zh: "2027年核心通胀预计升至2.8%，政策需维持限制性。" } },
        { type: "seg", text: { en: "Eurozone December composite PMI fell to 51.3, the slowest expansion in six months.", zh: "欧元区12月综合PMI初值降至51.3，扩张速度创六个月最慢。" }, what_it_means: { en: "Growth is losing momentum as financing conditions tighten.", zh: "融资条件收紧拖累经济活动，增长动能放缓。" }, why_it_happened: { en: "France contracted and German momentum moderated.", zh: "法国经济活动萎缩加剧、德国增速减弱。" }, where_it_leads: { en: "Stagflation risk limits the ECB's ability to keep hiking.", zh: "类滞胀风险约束欧央行后续加息空间。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu7", category: "macro", source: "财联社",
      parts: [
        { type: "seg", text: { en: "The ECB raised its 2027 eurozone inflation forecast sharply from 2.5% to 3.1%.", zh: "欧央行将2027年欧元区通胀预期由2.5%大幅上调至3.1%。" }, what_it_means: { en: "Inflation is not expected to return to 2% until 2029.", zh: "按最新预测，整体通胀要到2029年才回到2%目标。" }, why_it_happened: { en: "The March energy shock proved more persistent and is feeding into core prices.", zh: "3月以来能源冲击比预想持久，并逐步向核心通胀传导。" }, where_it_leads: { en: "Swaps still price one more 25bp hike by summer 2027.", zh: "利率互换仍定价2027年夏季前再加息25个基点。" } },
        { type: "seg", text: { en: "GDP growth forecasts were 1.1% for 2026 and 1.4% for both 2027 and 2028.", zh: "欧央行预计GDP 2026年增1.1%，2027与2028年均增1.4%。" }, what_it_means: { en: "AI investment and public infrastructure and defence spending underpin growth.", zh: "全球AI建设与政府基建、国防支出托举欧元区经济。" }, why_it_happened: { en: "The ECB upgraded 2026 growth from 0.9% despite higher rates.", zh: "尽管利率抬升，2026年增速预期仍从0.9%上修。" }, where_it_leads: { en: "Weak productivity and fiscal strain remain medium-term drags.", zh: "生产率疲弱与财政压力仍是中期掣肘。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu8", category: "macro", source: "Euronext",
      parts: [
        { type: "seg", text: { en: "UK Q3 GDP grew 0.6%, slightly below the initial 0.7% estimate.", zh: "英国三季度GDP环比增0.6%，略低于初值0.7%。" }, what_it_means: { en: "Domestic demand is cooling but has not broken.", zh: "内需边际降温但尚未失速，经济仍具韧性。" }, why_it_happened: { en: "Higher borrowing costs and soft consumer confidence weighed on spending.", zh: "融资成本偏高与消费者信心偏弱抑制开支。" }, where_it_leads: { en: "The BoE can pause without an immediate recession signal.", zh: "英国央行得以观望，无需应对即时衰退。" } },
        { type: "seg", text: { en: "UK inflation stood at 3.6% in November with services inflation at 3.7%.", zh: "英国11月CPI为3.6%，服务业通胀维持3.7%。" }, what_it_means: { en: "Second-round wage effects remain incomplete but not absent.", zh: "工资与服务价格二轮传导证据有限但未消失。" }, why_it_happened: { en: "The BoE cut its 2027 inflation peak forecast from about 5% to 4% on lower oil.", zh: "油价回落令英国央行把2027年通胀峰值预测从约5%下调至4%。" }, where_it_leads: { en: "A February 2027 hike remains on the table.", zh: "2027年2月加息仍是政策选项。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu9", category: "policy", source: "欧洲央行",
      parts: [
        { type: "seg", text: { en: "The ECB raised all three key rates by 25bp on December 17, taking the deposit rate to 2.75%.", zh: "欧央行12月17日上调三大关键利率25个基点，存款机制利率升至2.75%。" }, what_it_means: { en: "Third hike of 2026 and 75bp of cumulative tightening this year.", zh: "年内第三次加息、累计收紧75个基点，新利率12月23日生效。" }, why_it_happened: { en: "Persistent energy-driven inflation threatened to unanchor longer-term expectations.", zh: "能源冲击持续，需收紧融资条件以稳定长期通胀预期。" }, where_it_leads: { en: "German two-year yields rose and the euro briefly spiked then faded.", zh: "德国两年期国债收益率上行，欧元短线冲高回落。" } },
        { type: "seg", text: { en: "Deutsche Bank's chief Europe economist argued this may be Lagarde's final hike of the cycle.", zh: "德意志银行欧洲首席经济学家称这或是拉加德任内及本轮最后一次加息。" }, what_it_means: { en: "The market is split between one more hike and a terminal pause.", zh: "市场对终端利率路径分歧明显，紧缩尾声博弈升温。" }, why_it_happened: { en: "Growth is slowing while the energy base effect will turn favourable in 2027.", zh: "增长放缓叠加2027年能源基数效应转利，限制加息空间。" }, where_it_leads: { en: "Morgan Stanley still sees ECB reaching 3.00% in March 2027.", zh: "摩根士丹利仍预计2027年3月欧央行升至3.00%。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu10", category: "policy", source: "新华财经",
      parts: [
        { type: "seg", text: { en: "The Bank of England held its bank rate at 4% on a 5-4 vote, defying market expectations.", zh: "英国央行5比4投票维持基准利率4%不变，出乎市场预料。" }, what_it_means: { en: "The MPC's consensus has fractured sharply from November's unanimous hike.", zh: "委员会共识快速瓦解，政策进入两难观望期。" }, why_it_happened: { en: "Falling energy prices and limited second-round effects argued for patience.", zh: "能源回落与二轮效应证据不足支持暂缓加息。" }, where_it_leads: { en: "Governor Bailey flagged February 2027 as the next review point.", zh: "贝利暗示2027年2月新一轮预测发布时将再评估。" } },
        { type: "seg", text: { en: "Morgan Stanley forecasts the BoE to hike in February 2027 to 4.50% and hold through year-end.", zh: "摩根士丹利预计英国央行2027年2月加息至4.50%并维持至年底。" }, what_it_means: { en: "Sterling and UK rate curves remain sensitive to February data.", zh: "英镑与英债曲线对2月前经济数据高度敏感。" }, why_it_happened: { en: "Services inflation near 3.7% keeps underlying price pressure above target.", zh: "服务业通胀接近3.7%，基础价格压力仍高于目标。" }, where_it_leads: { en: "UK bank equities have rallied six sessions on the pause.", zh: "暂停加息已推动英国银行股连涨六个交易日。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu11", category: "policy", source: "央视财经",
      parts: [
        { type: "seg", text: { en: "Norway's central bank held its policy rate at 4.5%, in line with expectations.", zh: "挪威央行维持政策利率4.5%不变，符合市场预期。" }, what_it_means: { en: "Nordic tightening has paused alongside the UK, diverging from the euro area.", zh: "北欧与英国同步暂停，与欧元区继续加息形成分化。" }, why_it_happened: { en: "The committee judged the current outlook did not require an immediate move.", zh: "货币政策与金融稳定委员会认为当前前景无需立即行动。" }, where_it_leads: { en: "Further increases remain possible if inflation persists.", zh: "若通胀维持高企，后续仍有上调可能。" } },
        { type: "seg", text: { en: "Netherlands' court ordered Meta to halt sales of camera-equipped smart glasses in the country.", zh: "荷兰法院临时裁决Meta立即停售带摄像头智能眼镜并禁止用于AI训练。" }, what_it_means: { en: "European privacy enforcement is tightening on AI-linked hardware.", zh: "欧洲隐私执法向AI硬件延伸，合规约束实质化。" }, why_it_happened: { en: "The court found the recording indicator insufficient to alert bystanders.", zh: "法院认为拍摄指示灯不足以提醒旁人，存在持续侵权风险。" }, where_it_leads: { en: "EU-wide scrutiny of wearable devices may follow.", zh: "欧盟范围内可穿戴设备监管料跟进。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
    {
      id: "eu12", category: "stock", source: "财联社",
      parts: [
        { type: "seg", text: { en: "European Parliament trade chair Bernd Lange called US chip controls a crossing of red lines.", zh: "欧洲议会国际贸易委员会主席朗格称美方芯片管制「正在跨越红线」。" }, what_it_means: { en: "EU sovereignty concerns are hardening against US extraterritorial rules.", zh: "欧盟对美国域外管辖的主权反弹升温。" }, why_it_happened: { en: "The bill would force third countries to align with unilateral US export restrictions.", zh: "法案强迫他国与美国单边管制对齐，冲击欧洲产业利益。" }, where_it_leads: { en: "Retaliatory or carve-out negotiations may shape final implementation.", zh: "后续或展开豁免谈判与反制博弈。" } },
        { type: "seg", text: { en: "Barclays upgraded European autos to Neutral, its least bearish stance in five years.", zh: "巴克莱将欧洲汽车股评级上调至中立，为近五年最不悲观看法。" }, what_it_means: { en: "Sector pessimism may be near an inflection despite structural challenges.", zh: "行业极端悲观定价或接近拐点，但结构性压力未解。" }, why_it_happened: { en: "Autos fell 20.2% this year on Chinese competition, EV costs and US tariffs.", zh: "中国车企竞争、电动化投入与美国关税令板块年内重挫20.2%。" }, where_it_leads: { en: "A durable re-rating still requires margin and share stabilisation.", zh: "持续估值修复仍需利润率与市场份额企稳。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]
    },
  ] } },
  tech_ai: {
    name: { en: "Technology & AI", zh: "科技与AI" },
    icon: "💻",
    sections: {
      tech_companies: { name: { en: "Tech Companies", zh: "科技公司动态" }, news: [
        {
          id: "tc1", category: "stock", source: "每日经济新闻",
          parts: [
            { type: "seg", text: { en: "Anthropic launched Claude Opus 5.6 and Sonnet 5.6 at unchanged prices, focusing on coding and legal work.", zh: "Anthropic发布Claude Opus 5.6与Sonnet 5.6，维持原价，强化编程与法律能力。" }, what_it_means: { en: "Professional workflow quality is advancing faster than list prices.", zh: "专业场景能力提升而定价不变，性价比继续改善。" }, why_it_happened: { en: "Competition from GPT-6.3 Astra and enterprise demand for agentic tools is intensifying.", zh: "GPT-6.3 Astra竞争与企业智能体需求共同推高迭代速度。" }, where_it_leads: { en: "Enterprise seat expansion becomes the key revenue lever.", zh: "企业席位渗透将是收入增长核心变量。" } },
            { type: "seg", text: { en: "OpenAI released GPT-6.2 Cyber and a ChatGPT for Financial Services edition built on GPT-6.3 Astra.", zh: "OpenAI推出GPT-6.2 Cyber与搭载GPT-6.3 Astra的ChatGPT金融服务版。" }, what_it_means: { en: "Verticalised models are moving into regulated, high-value industries.", zh: "垂直模型加速切入金融与网络安全等高付费场景。" }, why_it_happened: { en: "Firms are monetising domain-specific reasoning and financial data tools.", zh: "厂商通过金融推理、公司筛选与安全研究工具变现。" }, where_it_leads: { en: "Incumbent data and compliance vendors face disruption.", zh: "传统金融数据与安全服务商面临替代压力。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "tc2", category: "stock", source: "上海证券报",
          parts: [
            { type: "seg", text: { en: "Nvidia and SpaceX's AI unit joined the Frontier Model Forum, expanding membership to eight.", zh: "英伟达与SpaceX旗下AI部门加入前沿模型论坛，成员增至八家。" }, what_it_means: { en: "AI safety governance is shifting from unilateral rules to industry coordination.", zh: "前沿AI治理由企业自定规则转向行业协同机制。" }, why_it_happened: { en: "The forum hired outside counsel to build an incident-reporting framework for early 2027.", zh: "论坛聘请外部律所，计划2027年初推出AI事故上报框架。" }, where_it_leads: { en: "Compliance reporting could become a de facto operating requirement.", zh: "重大故障上报或成为行业事实标准。" } },
            { type: "seg", text: { en: "SpaceX won FCC approval for up to one million data-centre satellites.", zh: "SpaceX获FCC批准部署至多100万颗数据中心卫星。" }, what_it_means: { en: "Orbital compute is being tested as a remedy for terrestrial power limits.", zh: "太空算力被视为突破地面电力与土地瓶颈的候选路径。" }, why_it_happened: { en: "AI buildout is constrained by grid connections and six-year gas turbine lead times.", zh: "电网接入需约五年、燃气轮机交付周期约六年。" }, where_it_leads: { en: "Astronomers warn of orbital congestion and spectrum conflicts.", zh: "天文学界警告轨道拥挤与频谱干扰风险。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "tc3", category: "stock", source: "每日经济新闻",
          parts: [
            { type: "seg", text: { en: "Netherlands barred Meta from selling camera smart glasses and using Dutch user footage for AI training.", zh: "荷兰法院禁售Meta摄像头智能眼镜，并禁止用当地用户影像训练AI。" }, what_it_means: { en: "Privacy rulings are directly constraining AI data collection hardware.", zh: "隐私裁决直接约束AI数据采集终端，监管风险实体化。" }, why_it_happened: { en: "The court ruled the recording light was inadequate to protect bystanders.", zh: "法院认定拍摄指示灯不足以提示被拍摄者，构成侵权隐患。" }, where_it_leads: { en: "Wearable AI rollouts in Europe will need redesign.", zh: "欧洲可穿戴AI产品需重新设计提示与数据处理机制。" } },
            { type: "seg", text: { en: "Michael Burry disclosed a long position in Broadcom common stock and long-dated calls.", zh: "迈克尔·伯里披露买入博通股票及长期看涨期权。" }, what_it_means: { en: "High-profile investors are rotating within AI compute from GPUs to ASICs.", zh: "知名投资者在AI算力内部由GPU转向定制ASIC。" }, why_it_happened: { en: "He expects Broadcom revenue to accelerate as Nvidia faces regulatory and governance scrutiny.", zh: "其预计英伟达受监管与治理风波影响，博通营收将超高速增长。" }, where_it_leads: { en: "Custom-silicon competition is becoming a core AI trade.", zh: "定制芯片竞争格局成为AI投资主线之一。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        {
          id: "mc1", category: "stock", source: "JPMorgan",
          parts: [
            { type: "seg", text: { en: "JPMorgan set a 8,200 year-end 2027 S&P 500 target on 17% EPS growth to $430 and a 19x multiple.", zh: "摩根大通给出2027年底标普500目标8200点，预计EPS增17%至430美元、估值19倍。" }, what_it_means: { en: "The call is constructive but the least bullish among major banks except BofA.", zh: "观点偏多但在华尔街目标中近乎最保守，保守在估值而非盈利。" }, why_it_happened: { en: "The bank sees AI demand understated and hyperscaler capex leaping 87% to $1.7tn in 2027.", zh: "该行认为AI需求被低估，2027年超大规模资本开支跃升87%至1.7万亿美元。" }, where_it_leads: { en: "Three conditions must hold: capped Fed hikes, open credit and semiconductor earnings delivery.", zh: "需同时满足加息止步、信贷持续融资与半导体兑现盈利。" } },
            { type: "seg", text: { en: "Hyperscaler free cash flow collapsed from $264bn in early 2025 to just $77bn over twelve months.", zh: "超大云厂商过去12个月自由现金流由2025年初2640亿美元骤降至770亿美元。" }, what_it_means: { en: "The AI capex cycle is increasingly debt-financed and rate-sensitive.", zh: "AI资本开支日益依赖债务融资，对利率高度敏感。" }, why_it_happened: { en: "SpaceX investment-grade secured bond coupons exceeded 8%, versus under 6% at IPO.", zh: "SpaceX投资级担保债票息超8%，高于IPO时不足6%的无担保债。" }, where_it_leads: { en: "A 10-year yield above 5.5% would trigger valuation compression.", zh: "10年期美债突破5.5%将触发估值显著压缩。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "mc2", category: "stock", source: "Morgan Stanley",
          parts: [
            { type: "seg", text: { en: "Morgan Stanley Research forecasts the S&P 500 reaching 8,700 in 12 months, about 15% above mid-November.", zh: "摩根士丹利预计标普500未来12个月升至8700点，较11月中涨约15%。" }, what_it_means: { en: "Maximum overweight equities is the firm's core 2027 allocation.", zh: "全球股票最高超配是大摩2027年核心配置建议。" }, why_it_happened: { en: "Global equities trade near 15x forward earnings, the cheapest since 2023, with an intact AI cycle.", zh: "全球股市远期市盈率约15倍，为2023年来最低，AI投资周期完整。" }, where_it_leads: { en: "The firm favours US, Japan and Europe funded out of cash and commodities.", zh: "超配美股、日股与欧股，资金来自现金与大宗商品。" } },
            { type: "seg", text: { en: "Its economists see the Fed hiking in December and March to 4.375% before pausing until Q2 2028.", zh: "大摩经济学家预计美联储12月与3月加息至4.375%，随后暂停至2028年二季度。" }, what_it_means: { en: "Policy clarity, not dovishness, is the supportive factor.", zh: "支撑风险资产的是政策路径清晰，而非转向宽松。" }, why_it_happened: { en: "US GDP is projected at 2.4% in 2026 and 2.5% in 2027 on AI capex and consumption.", zh: "AI资本开支与消费支撑美国2026年增2.4%、2027年增2.5%。" }, where_it_leads: { en: "Bear case of 6,000 hinges on a sharper tightening cycle.", zh: "6000点熊市情景对应更陡峭的加息路径。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "mc3", category: "stock", source: "BlackRock",
          parts: [
            { type: "seg", text: { en: "BlackRock's 2027 outlook shifts focus from AI infrastructure to companies adopting AI profitably.", zh: "贝莱德2027展望将焦点从AI基建转向能用AI提升收入与盈利的企业。" }, what_it_means: { en: "Token usage is not equivalent to economic value.", zh: "词元消耗量不等于经济价值，需衡量每美元算力的回报。" }, why_it_happened: { en: "US 10-year real yields above 2.9% raise the hurdle for capital-intensive AI bets.", zh: "美债10年期实际收益率超2.9%，抬高资本密集型AI投资门槛。" }, where_it_leads: { en: "The firm is overweight US equities and favours short-dated Treasuries.", zh: "贝莱德超配美股，并偏好短久期美债获取收益与保护。" } },
            { type: "seg", text: { en: "Goldman Sachs Asset Management says scarcity is shifting from chips to power, equipment and skilled labour.", zh: "高盛资管称稀缺性正从芯片转向电力、设备与熟练技工。" }, what_it_means: { en: "Compute can be bought far faster than it can be powered.", zh: "算力采购速度远快于供电建设，瓶颈环节具备定价权。" }, why_it_happened: { en: "Large gas turbine lead times have tripled to six years and US grid links take about five.", zh: "大型燃气轮机交付延至六年，美国并网约需五年。" }, where_it_leads: { en: "Diversify across credit, infrastructure and life sciences beyond AI.", zh: "应通过优质信用、基础设施与生命科学分散AI敞口。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] }
    }
  },
  intl_politics: {
    name: { en: "International Politics", zh: "国际政治" },
    icon: "🌐",
    sections: {
      china_us: { name: { en: "China-US Relations", zh: "中美关系" }, news: [
        {
          id: "cu1", category: "policy", source: "商务部",
          parts: [
            { type: "seg", text: { en: "China's MOFCOM vowed resolute countermeasures if the US chip export-control bill is implemented.", zh: "商务部表示若美芯片出口管制法案落地，中方必将坚决反制。" }, what_it_means: { en: "Bilateral tech friction is re-escalating despite the tariff truce.", zh: "关税休战之外，科技管制摩擦重新升温。" }, why_it_happened: { en: "The bill labels commercial chips and general compute as national-security items.", zh: "法案将商业芯片、通用算力贴上国家安全标签，强制盟友对齐。" }, where_it_leads: { en: "Export licensing, rare earths and supply-chain rules are likely retaliation channels.", zh: "出口许可、稀土与供应链合规或成反制工具。" } },
            { type: "seg", text: { en: "The two sides nonetheless extended their tariff truce to July 10, 2027.", zh: "双方同时将关税休战安排延长至2027年7月10日。" }, what_it_means: { en: "Economic interdependence still imposes restraint on escalation.", zh: "经贸相互依存仍对冲突升级形成约束。" }, why_it_happened: { en: "Leaders met at the Miami G20 weeks ahead of the old truce expiry.", zh: "两国元首在迈阿密G20会晤，为到期前磋商争取时间。" }, where_it_leads: { en: "Markets will price chip rules separately from tariff stability.", zh: "市场将把芯片管制与关税稳定分开定价。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        {
          id: "gp1", category: "policy", source: "澎湃新闻",
          parts: [
            { type: "seg", text: { en: "Putin signed a decree to conscript 286,000 Russians for military service throughout 2027.", zh: "普京签署总统令，2027年全年征召28.6万名18至30岁公民服兵役。" }, what_it_means: { en: "Russia is sustaining a long-war manpower posture into next year.", zh: "俄方为长期冲突维持稳定兵源补充，停火未改战备基调。" }, why_it_happened: { en: "A short holiday ceasefire began December 24 with both sides alleging violations.", zh: "12月24日起俄乌短期节日停火，双方互指对方违规。" }, where_it_leads: { en: "European defence spending and energy risk premia stay elevated.", zh: "欧洲国防开支与能源风险溢价维持高位。" } },
            { type: "seg", text: { en: "Finland reported a Russian military aircraft allegedly violated its airspace near Porvoo on Christmas Day.", zh: "芬兰称俄军机25日晚涉嫌在波尔沃附近侵犯领空，已展开调查。" }, what_it_means: { en: "NATO-Russia friction around the Baltic remains live.", zh: "波罗的海周边北约与俄罗斯军事摩擦持续。" }, why_it_happened: { en: "The incident followed heightened regional air and missile alerts.", zh: "事件发生于地区空域与导弹警戒升温之际。" }, where_it_leads: { en: "Further airspace incidents could tighten Nordic security posture.", zh: "若类似事件增加，北欧安全戒备将升级。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "gp2", category: "policy", source: "新华社",
          parts: [
            { type: "seg", text: { en: "Iran's military said 11 tankers and vessels struck mines or caught fire near Hormuz and the Gulf of Oman.", zh: "伊朗军方称霍尔木兹海峡东部及阿曼湾已有11艘油轮与船只触雷起火。" }, what_it_means: { en: "Shipping risk in the key energy chokepoint has not disappeared.", zh: "关键能源通道航运风险未消，战争险与运费仍有支撑。" }, why_it_happened: { en: "Tehran said the vessels hid location data and breached transit rules.", zh: "伊朗称涉事船只关闭定位并违反通行规定。" }, where_it_leads: { en: "Oil prices stayed near $80 WTI and $90 Brent despite the truce.", zh: "油价仍维持WTI 80美元、布伦特90美元附近。" } },
            { type: "seg", text: { en: "Israel was reported to be preparing military options against Iran in coordination with US pressure.", zh: "报道称以色列配合美国封锁措施制定对伊军事行动方案。" }, what_it_means: { en: "A renewed Middle East escalation remains a live oil and inflation tail risk.", zh: "中东再升级仍是油价与通胀的尾部风险。" }, why_it_happened: { en: "Trump called the Iran war a key 2026 achievement while ruling out immediate action.", zh: "特朗普称对伊战争为2026年重要成就，但排除立即动武。" }, where_it_leads: { en: "Gold above $3,600 reflects persistent hedging demand.", zh: "金价站上3600美元反映持续避险配置。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        {
          id: "io1", category: "policy", source: "中国网",
          parts: [
            { type: "seg", text: { en: "The US-hosted Miami G20 excluded the UN, IMF, World Bank and founding member South Africa.", zh: "美国主办的迈阿密G20未邀请联合国、IMF、世行及创始成员南非。" }, what_it_means: { en: "Long-standing multilateral representation norms were broken.", zh: "延续多年的多边机制列席惯例被打破，代表性受损。" }, why_it_happened: { en: "Washington narrowed the agenda and invited only sovereign leaders.", zh: "东道主将议题收缩至经济并仅邀请主权国家领导人。" }, where_it_leads: { en: "The UK's 2027 presidency plans to restore financial-institution participation.", zh: "下任主席国英国拟邀请国际金融机构参会。" } },
            { type: "seg", text: { en: "China, Brazil, Russia, Indonesia and the African Union blocked a US bid to weaken MFN trade principles.", zh: "中国、巴西、俄罗斯、印尼与非盟抵制美方削弱最惠国待遇的提议。" }, what_it_means: { en: "The Global South is moving from growth participant to rule-maker.", zh: "全球南方由增长参与者转向规则制定力量。" }, why_it_happened: { en: "IMF data show emerging markets growing 3.9% and 4.3% in 2026-27 versus about 2% in advanced economies.", zh: "IMF预计新兴市场2026至2027年增速3.9%与4.3%，约为发达经济体两倍。" }, where_it_leads: { en: "BRICS and regional blocs will play a larger standard-setting role.", zh: "金砖与区域机制将在规则塑造中承担更大作用。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        {
          id: "pr1", category: "policy", source: "新华社",
          parts: [
            { type: "seg", text: { en: "Trump said the US will assess within weeks whether to take military action against Cuba.", zh: "特朗普称未来几周将评估是否对古巴采取军事行动。" }, what_it_means: { en: "Latin American geopolitical risk has re-entered the headline set.", zh: "拉美地缘风险重新进入市场关注清单。" }, why_it_happened: { en: "He signalled the issue is early on the agenda rather than imminent.", zh: "其暗示行动并非迫在眉睫，政策仍留灵活空间。" }, where_it_leads: { en: "Energy and regional equities face headline-driven volatility.", zh: "能源与区域资产面临消息面驱动的波动。" } },
            { type: "seg", text: { en: "Turkey began transferring its Russian S-400 systems, potentially to Indonesia.", zh: "土耳其启动放弃俄制S-400进程，或向印尼移交。" }, what_it_means: { en: "Ankara is moving to clear legal obstacles to US sanctions relief and F-35 access.", zh: "土方意在为解除美国制裁与重返F-35项目扫清法律障碍。" }, why_it_happened: { en: "The transfer follows renewed Türkiye-US defence diplomacy.", zh: "此举源于土美防务关系修复需求。" }, where_it_leads: { en: "NATO procurement alignment may reshape regional arms flows.", zh: "北约装备体系靠拢或改变地区军贸格局。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        {
          id: "fx1", category: "macro", source: "中国外汇交易中心",
          parts: [
            { type: "seg", text: { en: "The dollar index held near 106.13 while USD/CNY fixing strengthened 36 pips to 6.7004.", zh: "美元指数报106.13，人民币对美元中间价调升36基点至6.7004。" }, what_it_means: { en: "The CNY fixing continues to signal orderly two-way flexibility.", zh: "中间价释放有序双向波动信号，汇率预期总体平稳。" }, why_it_happened: { en: "CFETS RMB index rose 0.27% to 106.19 and offshore CNY traded near 6.684.", zh: "CFETS人民币汇率指数涨0.27%至106.19，离岸人民币报6.684。" }, where_it_leads: { en: "CITIC sees a flatter or mildly weaker CNY aiding exporters in Q1 2027.", zh: "中信预计人民币走平或温和走弱，利好明年初出海板块盈利。" } },
            { type: "seg", text: { en: "The yen hovered above ¥160 per dollar even after the BoJ's third hike of 2026.", zh: "日本央行年内第三次加息后，美元兑日元仍徘徊160上方。" }, what_it_means: { en: "Negative real rates and a wide US-Japan differential keep the yen weak.", zh: "实际利率为负且美日利差悬殊，日元缺乏升值基础。" }, why_it_happened: { en: "The Fed's 4.00%-4.25% range far exceeds Japan's 1.5% policy rate.", zh: "美联储4.00%至4.25%显著高于日本1.5%，利差压力持续。" }, where_it_leads: { en: "Morgan Stanley sees the yen strengthening only gradually toward 2028.", zh: "摩根士丹利预计日元走强节奏缓慢，2028年方更明显。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] }
    }
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,954.77", change: "+0.37%", up: true, points: [3920,3930,3940,3935,3945,3950,3955] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "12,345.67", change: "+0.52%", up: true, points: [12200,12250,12300,12280,12320,12340,12345] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,567.89", change: "-0.15%", up: false, points: [2580,2575,2570,2565,2570,2568,2567] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "18,420.30", change: "+1.2%", up: true, points: [18100,18150,18200,18180,18210,18230,18420] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "6,785.40", change: "+0.3%", up: true, points: [6750,6760,6770,6765,6778,6780,6785] },
      { name: { en: "Nasdaq 100", zh: "纳斯达克100" }, value: "25,120.00", change: "-0.1%", up: false, points: [25140,25150,25130,25110,25125,25122,25120] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "47,360.00", change: "+0.5%", up: true, points: [47000,47080,47150,47120,47250,47300,47360] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,453.00", change: "+1.4%", up: true, points: [2410,2420,2430,2425,2440,2448,2453] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "39,420.00", change: "+1.4%", up: true, points: [38800,38900,39050,39000,39150,39280,39420] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "2,730.00", change: "+2.0%", up: true, points: [2680,2690,2700,2710,2720,2725,2730] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "592.00", change: "+0.8%", up: true, points: [580,583,586,585,588,590,592] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "24,180.00", change: "+0.9%", up: true, points: [23800,23900,24000,23950,24050,24120,24180] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "9,720.00", change: "+0.6%", up: true, points: [9600,9630,9650,9680,9690,9705,9720] }
    ]
  },
  links: [
    { title: { en: "BlackRock Investment Institute — 2027 Investment Outlook", zh: "贝莱德投资研究院 — 2027年投资展望" }, desc: { en: "Macro regime, asset allocation and AI capex themes for 2027.", zh: "2027年宏观格局、资产配置与AI资本开支主题。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/publications/2027-investment-outlook" },
    { title: { en: "Goldman Sachs Insights — 2027 Outlooks", zh: "高盛洞察 — 2027年展望" }, desc: { en: "Global growth, rates and equity strategy from Goldman Research.", zh: "高盛研究部对全球增长、利率与股票策略的最新判断。" }, link: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks", institution: "Goldman Sachs", has_pdf: false },
    { title: { en: "JPMorgan — 2027 Global Market Outlook", zh: "摩根大通 — 2027年全球市场展望" }, desc: { en: "Cross-asset views on inflation, policy and credit cycles.", zh: "通胀、政策与信用周期的跨资产观点。" }, link: "https://www.jpmorgan.com/insights/global-research", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights/global-research/outlook/global-market-outlook" },
    { title: { en: "Morgan Stanley Ideas — Global Strategy", zh: "摩根士丹利观点 — 全球策略" }, desc: { en: "Equity, rates and semiconductor cycle research notes.", zh: "股票、利率与半导体周期研究随笔。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas/2027-global-equity-outlook" },
    { title: { en: "UBS Insights — Global Research", zh: "瑞银洞察 — 全球研究" }, desc: { en: "Multi-asset outlook, China policy and semiconductor supply chain.", zh: "多资产展望、中国政策与半导体供应链研究。" }, link: "https://www.ubs.com/global/en/insights.html", institution: "UBS", has_pdf: true, pdf_url: "https://www.ubs.com/global/en/insights/fundamental/2026/global-outlook.html" },
    { title: { en: "Deutsche Bank Research — Global Economic Outlook", zh: "德意志银行研究 — 全球经济展望" }, desc: { en: "Macro forecasts, ECB path and euro area growth.", zh: "宏观预测、欧央行路径与欧元区增长。" }, link: "https://www.dbresearch.com", institution: "Deutsche Bank", has_pdf: false },
    { title: { en: "Citi Research — Global Perspectives", zh: "花旗研究 — 全球视角" }, desc: { en: "Cross-asset strategy, FX and emerging markets positioning.", zh: "跨资产策略、外汇与新兴市场配置。" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: false },
    { title: { en: "Nomura Research — Global Macro", zh: "野村研究 — 全球宏观" }, desc: { en: "Japan monetary policy, BoJ trajectory and Asia FX.", zh: "日本货币政策、日央行路径与亚洲外汇。" }, link: "https://www.nomuraholdings.com/research/", institution: "Nomura", has_pdf: false },
    { title: { en: "Barclays Research — Equity Strategy", zh: "巴克莱研究 — 股票策略" }, desc: { en: "European and US sector allocation, autos and AI infrastructure.", zh: "欧美行业配置、汽车与AI基础设施研究。" }, link: "https://www.barclays.co.uk/insights/", institution: "Barclays", has_pdf: false },
    { title: { en: "PIMCO — Secular Outlook", zh: "品浩 — 长期展望" }, desc: { en: "Bond yields, inflation persistence and private credit.", zh: "债券收益率、通胀黏性与私募信贷展望。" }, link: "https://www.pimco.com/en-us/insights", institution: "PIMCO", has_pdf: true, pdf_url: "https://www.pimco.com/en-us/insights/viewpoints/secular-outlook" },
    { title: { en: "HSBC Global Research — Trade & Rates", zh: "汇丰全球研究 — 贸易与利率" }, desc: { en: "Asia trade flows, supply chains and rate differentials.", zh: "亚洲贸易流向、供应链与利差分析。" }, link: "https://www.gbm.hsbc.com/insights", institution: "HSBC", has_pdf: false },
    { title: { en: "中信证券 — 2027年投资策略", zh: "中信证券 — 2027年投资策略" }, desc: { en: "A-share earnings recovery and policy-driven allocation.", zh: "A股盈利修复与政策驱动配置思路。" }, link: "https://research.citics.com/", institution: "中信证券", has_pdf: false },
    { title: { en: "世界黄金协会 — 黄金需求趋势", zh: "世界黄金协会 — 黄金需求趋势" }, desc: { en: "Central bank buying, ETF flows and gold demand outlook.", zh: "央行购金、ETF流向与黄金需求展望。" }, link: "https://www.gold.org/goldhub/research/gold-demand-trends", institution: "世界黄金协会", has_pdf: true, pdf_url: "https://www.gold.org/goldhub/research/gold-demand-trends" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "2027 Global Growth", zh: "2027年全球增长" }, source: "高盛", title: { en: "Goldman Sachs 2027 Global Outlook", zh: "高盛2027年全球经济展望" }, view: { en: "Goldman sees global growth near 2.8% in 2027 as AI capex offsets tight policy, with US outperforming Europe.", zh: "高盛预计2027年全球增长约2.8%，AI资本开支对冲紧缩，美国强于欧洲。" }, implication: { en: "Favor US equities and capex-linked industrials over broad euro exposure.", zh: "超配美股及资本开支相关工业，低配泛欧敞口。" } },
      { id: "mv2", theme: { en: "Rates & Fed Path", zh: "利率与美联储路径" }, source: "摩根大通", title: { en: "JPMorgan Rates Strategy", zh: "摩根大通利率策略" }, view: { en: "JPMorgan argues 10-year Treasury yields stay near 4.5%–5% as term premium rises, limiting multiple expansion.", zh: "摩根大通认为期限溢价抬升令10年期美债维持4.5%至5%，估值扩张受限。" }, implication: { en: "Keep duration short and prefer cash-rich quality over long-duration growth.", zh: "维持短久期，偏好现金流充裕的优质股而非长久期成长股。" } },
      { id: "mv3", theme: { en: "Asset Allocation", zh: "资产配置" }, source: "贝莱德", title: { en: "BlackRock Investment Institute Outlook", zh: "贝莱德投资研究院展望" }, view: { en: "BlackRock stays overweight US equities and private credit, citing resilient earnings and structurally higher rates.", zh: "贝莱德维持超配美股与私募信贷，理由是盈利韧性与利率中枢上移。" }, implication: { en: "Use income and private markets to carry portfolio returns.", zh: "以票息与私募市场贡献组合回报。" } },
      { id: "mv4", theme: { en: "China Domestic Demand", zh: "中国内需" }, source: "中信证券", title: { en: "CITIC 2027 A-Share Strategy", zh: "中信证券2027年A股策略" }, view: { en: "CITIC expects earnings recovery to broaden beyond tech as fiscal support lifts consumption and industrial profits.", zh: "中信证券预计盈利修复由科技向消费与工业利润扩散，财政发力托举内需。" }, implication: { en: "Balance tech growth with cyclical consumption and high-dividend SOEs.", zh: "科技成长与顺周期消费、高股息央企均衡配置。" } },
      { id: "mv5", theme: { en: "Japan Policy", zh: "日本政策" }, source: "野村", title: { en: "Nomura on BoJ Normalization", zh: "野村论日央行正常化" }, view: { en: "Nomura sees the BoJ hiking gradually toward 2% through 2027 as wage growth holds, pressuring JPY carry trades.", zh: "野村预计薪资维持增长下日央行2027年渐进加息至2%，日元套息承压。" }, implication: { en: "Hedge yen carry exposure and favor Japanese banks.", zh: "对冲日元套息敞口，偏好日本银行股。" } },
      { id: "mv6", theme: { en: "Gold & Real Assets", zh: "黄金与实物资产" }, source: "摩根士丹利", title: { en: "Morgan Stanley Commodities View", zh: "摩根士丹利大宗商品观点" }, view: { en: "Morgan Stanley flags persistent central-bank gold buying and supply constraints supporting real assets into 2027.", zh: "摩根士丹利指出央行持续购金与供给约束支撑黄金等实物资产至2027年。" }, implication: { en: "Retain a strategic gold allocation as a fiscal and debasement hedge.", zh: "保留黄金战略配置，对冲财政与货币贬值风险。" } },
      { id: "mv7", theme: { en: "China Rates & FX", zh: "中国利率与汇率" }, source: "广发证券", title: { en: "GF Securities on Rates", zh: "广发证券利率展望" }, view: { en: "GF expects PBOC to keep policy accommodative with modest rate cuts, anchoring RMB around 7.0 amid a softer dollar.", zh: "广发证券预计央行维持适度宽松、小幅降息，美元偏弱下人民币锚定7.0附近。" }, implication: { en: "Bond carry remains attractive; exporters should hedge FX volatility.", zh: "债券票息仍有吸引力，出口企业宜对冲汇率波动。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "AI Infrastructure", zh: "AI算力" }, source: "伯恩斯坦", title: { en: "Bernstein on AI Capex", zh: "伯恩斯坦AI资本开支研究" }, view: { en: "Bernstein projects hyperscaler AI capex staying above $300bn in 2027, keeping accelerators and networking tight.", zh: "伯恩斯坦预计2027年云厂商AI资本开支超3000亿美元，加速器与网络持续紧缺。" } },
      { id: "iv2", theme: { en: "Memory & HBM", zh: "存储与HBM" }, source: "摩根士丹利", title: { en: "Morgan Stanley Memory Outlook", zh: "摩根士丹利存储展望" }, view: { en: "Morgan Stanley sees HBM and DDR5 supply tight through 2027, supporting pricing power at Korean and Japanese makers.", zh: "摩根士丹利认为HBM与DDR5供应2027年前偏紧，支撑日韩厂商定价权。" } },
      { id: "iv3", theme: { en: "Semiconductors", zh: "半导体" }, source: "高盛", title: { en: "Goldman Sachs Semiconductor Outlook", zh: "高盛半导体展望" }, view: { en: "Goldman expects advanced-node foundry and CoWoS capacity to remain sold out, favoring equipment and packaging names.", zh: "高盛预计先进制程与CoWoS产能持续满载，看好设备与封测环节。" } },
      { id: "iv4", theme: { en: "Power & Grid", zh: "电力与电网" }, source: "瑞银", title: { en: "UBS on Data-Center Power", zh: "瑞银数据中心电力研究" }, view: { en: "UBS highlights grid bottlenecks as the key constraint on data-center buildout, lifting demand for turbines and grid gear.", zh: "瑞银指出电网瓶颈是数据中心扩张核心约束，带动燃机与电网设备需求。" } },
      { id: "iv5", theme: { en: "Autos & Robotics", zh: "汽车与机器人" }, source: "中信建投", title: { en: "CSC on Humanoid Robotics", zh: "中信建投人形机器人研报" }, view: { en: "CSC sees 2027 as the pilot-production year for humanoid robots, with domestic supply chain cutting BOM costs sharply.", zh: "中信建投认为2027年是人形机器人小批量量产元年，国产供应链压降BOM成本。" } },
      { id: "iv6", theme: { en: "Pharma & Biotech", zh: "医药生物" }, source: "光大证券", title: { en: "Everbright on Innovative Drugs", zh: "光大证券创新药研究" }, view: { en: "Everbright notes rising out-licensing deals and BD milestones improving cash flow for innovative drug developers.", zh: "光大证券指出对外授权交易与BD里程碑放量，改善创新药企现金流。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Holiday-thinned trading keeps headlines muted, but policy divergence is setting up 2027: the BoJ and ECB are still tightening while the PBOC stays accommodative and the Fed pauses.", zh: "假期淡市令消息面偏静，但政策分化正在定调2027：日央行与欧央行仍在紧缩，中国央行维持宽松、美联储按兵不动。" },
      { en: "Watch 10-year Treasury yields near 5% and AI capex commitments as the two swing factors for equity multiples; narrow US leadership argues for hedged, income-tilted positioning.", zh: "10年期美债5%附近与AI资本开支承诺是左右股票估值的两大变量；美股领涨面偏窄，宜对冲并偏向票息资产。" }
    ]
  }
};
