const BRIEF_DATA = {
  date: { en: "December 30, 2026", zh: "2026年12月30日" },
  headline: {
    en: "Dollar and Treasury Yields Surge as AI Capex Fears Weigh on Tech; China Rolls Out 2027 Demand Support",
    zh: "美元与美债收益率齐升压制科技股，中国部署2027年内需与稳市组合拳"
  },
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
        investment_advice: { en: "Favour dividend banks and broad-base ETFs; keep bond duration neutral.", zh: "偏好高股息银行与宽基ETF，债市久期维持中性。" },
        parts: [
          { type: "seg", text: { en: "PBOC injected RMB103bn overnight and RMB200bn via 7-day reverse repos on Dec 29, net draining RMB153bn.", zh: "12月29日央行开展1030亿元隔夜及2000亿元7天逆回购，单日净回笼1530亿元。" }, what_it_means: { en: "Overnight supply smoothed year-end funding; short rates stayed low.", zh: "隔夜投放配合跨年备付，短端资金价格维持低位。" }, why_it_happened: { en: "Year-end settlement demand concentrated, so the PBOC used short tenors to calm volatility.", zh: "跨年资金需求集中，央行以短期工具平抑波动而非全面放水。" }, where_it_leads: { en: "Post-holiday liquidity withdrawal will drive January bond and equity flows.", zh: "跨年后回笼节奏将左右1月债市与权益资金面。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Broad-base ETFs took in RMB1.3trn since July, recovering 70% of the first-half outflow.", zh: "7月以来宽基ETF累计净流入1.3万亿元，回补上半年净流出规模约七成。" }, what_it_means: { en: "Institutional buying has become a steady floor under A-shares.", zh: "机构资金已成为A股重要托底力量。" }, why_it_happened: { en: "National-team stabilisation and low index valuations drew allocations.", zh: "稳市机制与低估值吸引中长期资金持续入场。" }, where_it_leads: { en: "Sustained ETF intake supports index breadth into the new year.", zh: "ETF持续净流入有利于新年行情宽度扩散。" } }
        ]
      },
      {
        id: "cn2", category: "capital_market", source: "证券时报",
        investment_advice: { en: "Watch CSRC active-ETF feeder approvals and market-maker liquidity beneficiaries.", zh: "关注主动ETF联接基金落地及做市制度受益标的。" },
        parts: [
          { type: "seg", text: { en: "A-share IPOs raised over RMB230bn across 144 listings in 2026, up roughly 80% year on year.", zh: "2026年A股已有144只新股上市，募资总额超2300亿元，同比增长约八成。" }, what_it_means: { en: "Primary supply recovered but stayed below the 2020-2023 peak.", zh: "一级发行明显回暖，仍低于2020至2023年水平。" }, why_it_happened: { en: "Hard-tech issuers in machinery and electronics dominated the pipeline.", zh: "机械设备与电子等硬科技企业构成发行主力。" }, where_it_leads: { en: "A heavier 2027 IPO calendar could cap small-cap valuations.", zh: "2027年新股供给增加或压制小盘股估值。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The CSRC is studying active-ETF feeder funds and a second batch of active ETFs.", zh: "证监会正研究推出主动ETF联接基金及第二批主动ETF。" }, what_it_means: { en: "Off-exchange investors gain a lower-cost, transparent equity channel.", zh: "为场外资金开辟低费率、透明的入市渠道。" }, why_it_happened: { en: "Regulators aim to broaden incremental equity inflows.", zh: "监管层意图拓宽增量权益资金入口。" }, where_it_leads: { en: "Asset managers with active ETF capabilities stand to win share.", zh: "具备主动ETF能力的机构有望抢占增量份额。" } }
        ]
      },
      {
        id: "cn3", category: "capital_market", source: "证券日报",
        investment_advice: { en: "Panda bond supply offers yield pick-up for RMB fixed-income portfolios.", zh: "熊猫债扩容为人民币固收组合提供票息选择。" },
        parts: [
          { type: "seg", text: { en: "Panda bond issuance hit RMB315.6bn in 2026, up 71.9% and a record high.", zh: "截至12月29日，年内熊猫债发行3156亿元，同比增71.94%，创历史新高。" }, what_it_means: { en: "RMB bond market internationalisation accelerated with 174 new issues.", zh: "174只发行创纪录，人民币债券国际化提速。" }, why_it_happened: { en: "Sovereign issuers and multinationals tapped onshore RMB funding.", zh: "主权国家与跨国企业首次大规模进入在岸人民币融资。" }, where_it_leads: { en: "Longer tenors and diverse issuers deepen the onshore curve.", zh: "期限拉长与主体多元将深化在岸债市曲线。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "HK IPOs raised over HK$410bn across 138 deals in 2026, second globally.", zh: "2026年港股138家公司上市，募资逾4100亿港元，居全球第二。" }, what_it_means: { en: "A+H listings and hard tech carried the Hong Kong primary market.", zh: "A+H与硬科技大项目撑起港股一级市场。" }, why_it_happened: { en: "Cross-border listings and chip supply-chain demand drove mega-deals.", zh: "跨境上市与半导体产业链需求催生超大项目。" }, where_it_leads: { en: "Fourth-quarter polarisation signals selectivity in 2027 listings.", zh: "四季度冷热分化预示2027年新股更需精选。" } }
        ]
      },
      {
        id: "cn4", category: "stock", source: "金十数据",
        investment_advice: { en: "Overweight cybersecuity leaders; avoid chasing small-cap theme spikes.", zh: "超配网安龙头，避免追高小盘题材涨停股。" },
        parts: [
          { type: "seg", text: { en: "The Shanghai Composite rose 0.25% to 3,562.50 as cybersecurity stocks limit-up.", zh: "沪指涨0.25%报3562.50点，网络安全概念集体涨停。" }, what_it_means: { en: "AI-driven attack risks turned cybersecurity into the day's main theme.", zh: "AI攻击风险升温使网安成为盘面主线。" }, why_it_happened: { en: "Police warned that AI hacking breached bank-enterprise payment links.", zh: "公安部提示银企直联遭AI攻击，催化板块情绪。" }, where_it_leads: { en: "Enterprise security budgets may accelerate in 2027.", zh: "企业安全预算有望在2027年加速释放。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Five bank stocks hit yearly highs as the CSI Bank Index neared its November peak.", zh: "中证银行指数逼近年内高点，招行、宁波银行等5只银行股创新高。" }, what_it_means: { en: "Defensive dividend demand is rotating into financials.", zh: "防御性红利资金正轮动至银行板块。" }, why_it_happened: { en: "Year-end risk appetite fell ahead of January insurance fund inflows.", zh: "年末风险偏好回落，险资开门红资金即将入市。" }, where_it_leads: { en: "Banks may extend their relative strength into early 2027.", zh: "银行股相对强势或延续至2027年初。" } }
        ]
      },
      {
        id: "cn5", category: "stock", source: "证券时报",
        investment_advice: { en: "Prefer semiconductor equipment and optical names with order visibility.", zh: "优选订单能见度高的半导体设备与光通信标的。" },
        parts: [
          { type: "seg", text: { en: "Hong Kong chip IPO Yaoxin Micro jumped 94% on debut; optical and PCB shares led.", zh: "瑶芯微港股首日涨94.32%，光通信与PCB板块领涨。" }, what_it_means: { en: "Primary and secondary chip markets rebounded on import-substitution demand.", zh: "一二级市场芯片热度同步回升，国产替代逻辑强化。" }, why_it_happened: { en: "Strong southbound participation in hard-tech listings lifted sentiment.", zh: "硬科技新股赚钱效应带动板块估值修复。" }, where_it_leads: { en: "Selective chip strength may persist while US export rules stay tight.", zh: "出口管制趋严下，国产芯片结构性行情或延续。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "TCL Zhonghuan plans RMB8.2bn investment in a Hefei silicon-wafer project.", zh: "TCL中环拟约82亿元投建合肥半导体大硅片项目。" }, what_it_means: { en: "Wafer capacity expansion signals tight supply for 12-inch substrates.", zh: "大硅片扩产反映12英寸衬底供给仍偏紧。" }, why_it_happened: { en: "Domestic fabs and memory makers are localising material sourcing.", zh: "晶圆厂与存储厂加速材料国产化配套。" }, where_it_leads: { en: "Equipment and materials suppliers should capture capex orders.", zh: "设备与材料环节有望承接扩产订单。" } }
        ]
      },
      {
        id: "cn6", category: "stock", source: "财联社",
        investment_advice: { en: "Trim lower-tier lithium and solar names until supply discipline is verified.", zh: "在供给收缩兑现前，减持二三线锂电与光伏标的。" },
        parts: [
          { type: "seg", text: { en: "Lithium batteries, solar and property shares fell as 160 A-shares slipped below RMB2.", zh: "锂电、光伏与地产走弱，沪深两市2元以下个股达160只创年内新高。" }, what_it_means: { en: "Market breadth hides deep weakness in cyclical and property names.", zh: "指数上涨掩盖周期与地产链个股的持续出清。" }, why_it_happened: { en: "Capacity curtailment and weak property sales pressured earnings expectations.", zh: "产能调控与地产销售疲弱压制盈利预期。" }, where_it_leads: { en: "Anti-involution supply discipline will determine the 2027 bottoming pace.", zh: "反内卷执行力度将决定2027年见底节奏。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Nasdaq Golden Dragon China Index dropped 3.79%, with Meituan down 3% and JD 2.7%.", zh: "纳斯达克中国金龙指数跌3.79%，美团跌3%、京东跌2.7%。" }, what_it_means: { en: "Offshore Chinese equities sold off despite a firmer onshore session.", zh: "离岸中概股与A股走势背离，承压明显。" }, why_it_happened: { en: "Higher US yields and chip-export legislation raised discount rates.", zh: "美债收益率上行与芯片出口法案抬升折现率。" }, where_it_leads: { en: "A-share/H-share spread may favour onshore assets near term.", zh: "短期A股相对离岸资产的稳定性更优。" } }
        ]
      },
      {
        id: "cn7", category: "macro", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "China's November industrial profit growth slowed, with steel swinging to a loss.", zh: "中国11月工业利润增速回落，钢铁行业由盈转亏解释约七成降幅。" }, what_it_means: { en: "Upstream margin compression is weighing on aggregate corporate earnings.", zh: "上游利润收缩拖累工业企业整体盈利。" }, why_it_happened: { en: "Steel price weakness and high raw-material costs squeezed margins.", zh: "钢价走弱叠加原料成本偏高挤压吨钢利润。" }, where_it_leads: { en: "December PMI on Dec 31 will test whether demand stabilised.", zh: "12月31日官方PMI将检验需求是否企稳。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The digital economy core industries added RMB15.34trn in 2025, 11% of GDP.", zh: "2025年数字经济核心产业增加值15.34万亿元，占GDP比重11%。" }, what_it_means: { en: "Digital application services account for 44.9% of the core sector.", zh: "数字技术应用业占比44.9%，为最大细分。" }, why_it_happened: { en: "Enterprise cloud adoption and industrial software spending kept expanding.", zh: "企业上云与工业软件投入持续扩张。" }, where_it_leads: { en: "Software and data infrastructure remain structural growth areas.", zh: "软件与数据基础设施仍是结构性增长方向。" } }
        ]
      },
      {
        id: "cn8", category: "macro", source: "证券时报",
        parts: [
          { type: "seg", text: { en: "The 2027 trade-in programme supports NEV purchases up to RMB20,000 and cleaning robots.", zh: "2027年以旧换新支持新能源乘用车最高补贴2万元，并纳入家庭清洁机器人。" }, what_it_means: { en: "Fiscal support shifts toward higher-value upgrades and smart devices.", zh: "补贴从传统家电转向高价值升级与智能设备。" }, why_it_happened: { en: "Policymakers seek to sustain consumption without over-subsidising saturated categories.", zh: "政策意在避免饱和品类过度补贴，聚焦新增需求。" }, where_it_leads: { en: "NEV retail penetration could reach about 75% in 2027, per CPCA.", zh: "乘联会预计2027年新能源渗透率有望达75%左右。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Onshore yuan closed at 6.6722, up 120.5 pips; midpoint set at 6.7002.", zh: "在岸人民币收报6.6722，涨120.5点；中间价报6.7002。" }, what_it_means: { en: "RMB strength persisted even as the dollar index hit a 22-month high.", zh: "美元指数创22个月新高，人民币仍逆势走强。" }, why_it_happened: { en: "Large trade surplus and exporter FX conversion offset dollar pressure.", zh: "庞大贸易顺差与企业结汇对冲美元走强。" }, where_it_leads: { en: "A firmer yuan gives PBOC more room on domestic policy.", zh: "汇率稳中偏强为国内货币政策留出空间。" } }
        ]
      },
      {
        id: "cn9", category: "macro", source: "新华社",
        parts: [
          { type: "seg", text: { en: "Six ministries released the 15th Five-Year urban infrastructure plan with 9 targets.", zh: "六部门印发全国城市基础设施建设「十五五」规划，提出9项发展指标。" }, what_it_means: { en: "Public works will provide a multi-year fiscal anchor for fixed investment.", zh: "市政基建将成为固定投资多年期财政抓手。" }, why_it_happened: { en: "Ageing underground pipes and congestion require systematic renewal.", zh: "管网老化与反复开挖倒逼系统性更新。" }, where_it_leads: { en: "Water, gas and urban-monitoring contractors should see order visibility.", zh: "水务、燃气与城市监测设备商订单能见度提升。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The plan calls for building or upgrading 770,000 km of underground pipelines.", zh: "规划提出建设改造地下管网77万公里，并部署7个重大工程。" }, what_it_means: { en: "Pipe manufacturing and engineering demand extends through 2030.", zh: "管材与工程施工需求将延续至2030年。" }, why_it_happened: { en: "Urban resilience and safety standards are being tightened.", zh: "城市韧性与安全标准提高推动投资加码。" }, where_it_leads: { en: "Local-government funding remains the execution bottleneck.", zh: "地方资金来源仍是项目落地关键约束。" } }
        ]
      },
      {
        id: "cn10", category: "policy", source: "人民日报",
        parts: [
          { type: "seg", text: { en: "SASAC ordered central SOEs to institutionalise share buybacks and stake increases.", zh: "国资委要求央企健全常态化稳市机制，加大回购增持力度。" }, what_it_means: { en: "Buyback loans and performance-score bonuses make stabilisation permanent.", zh: "回购增持贷款与考核加分使稳市安排常态化。" }, why_it_happened: { en: "Regulators want a durable buyer of last resort for irrational sell-offs.", zh: "监管意图为非理性下跌建立长期承接力量。" }, where_it_leads: { en: "Central SOE dividend and buyback yields become a valuation floor.", zh: "央企股息与回购收益率构成估值底。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "China Chengtong and China Reform will fully use share buyback and increase loans.", zh: "国资委指导中国诚通、中国国新用好用足股票回购增持贷款。" }, what_it_means: { en: "State stabilisation funds gain cheap, dedicated financing.", zh: "稳市平台获得低成本专项资金支持。" }, why_it_happened: { en: "Losses from stabilisation purchases are excluded from some performance metrics.", zh: "因稳市产生的考核负面影响予以剔除，降低操作顾虑。" }, where_it_leads: { en: "Expect more announced buyback programmes in early 2027.", zh: "2027年初央企回购公告有望继续增加。" } }
        ]
      },
      {
        id: "cn11", category: "policy", source: "证券时报",
        parts: [
          { type: "seg", text: { en: "SZSE launched ChiNext market-maker rules; SSE revised STAR Market guidance.", zh: "深交所正式落地创业板做市商制度，上交所修订科创板做市指南。" }, what_it_means: { en: "Double-innovation boards gain dedicated liquidity providers.", zh: "双创板块引入专门流动性提供方，定价效率提升。" }, why_it_happened: { en: "Regulators seek to reduce intraday volatility and improve market resilience.", zh: "监管旨在降低股价波动、增强市场韧性。" }, where_it_leads: { en: "Revised STAR guidance takes effect on March 21, 2027.", zh: "修订后的科创板做市指南将于2027年3月21日实施。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Six ministries extended four categories of loan interest subsidies to end-2027.", zh: "六部门将中小微、设备更新等四类贷款贴息延至2027年底。" }, what_it_means: { en: "Cheaper credit for SMEs and consumers is locked in for another year.", zh: "小微与消费信贷贴息延续，降低融资成本。" }, why_it_happened: { en: "Fiscal and monetary tools are being coordinated to support domestic demand.", zh: "财政与货币协同发力扩内需。" }, where_it_leads: { en: "RMB10bn capital injection into the national financing guarantee fund follows.", zh: "中央财政将向国家融资担保基金增资100亿元。" } }
        ]
      },
      {
        id: "cn12", category: "policy", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "China's AI law draft received its first reading at the NPC Standing Committee.", zh: "人工智能法草案提请全国人大常委会初次审议。" }, what_it_means: { en: "Formal AI legislation moves from guidelines to statutory rules.", zh: "AI治理从政策指引迈入立法阶段。" }, why_it_happened: { en: "Rapid generative-AI adoption raised data and security risks.", zh: "生成式AI快速普及带来数据与安全风险。" }, where_it_leads: { en: "Compliance costs rise for model vendors and platform firms.", zh: "模型厂商与平台企业合规成本将上升。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Police warned that AI-assisted hackers breached bank-enterprise payment portals.", zh: "公安部刑侦局提示黑客借AI攻击银企直联端口，已有资金被盗。" }, what_it_means: { en: "Corporate treasury and ERP security becomes an urgent spend item.", zh: "企业资金与ERP系统安全成为紧迫支出。" }, why_it_happened: { en: "AI tools let attackers scan OA and ERP systems for vulnerabilities at scale.", zh: "AI工具使批量扫描漏洞与伪造付款指令更易实施。" }, where_it_leads: { en: "Cybersecurity and payment-redundancy demand should accelerate.", zh: "网络安全与支付冗余建设需求有望加速。" } }
        ]
      }
    ]
  },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      {
        id: "ap1", category: "capital_market", source: "证券时报",
        parts: [
          { type: "seg", text: { en: "Hong Kong listed 138 companies in 2026, raising over HK$410bn, second globally.", zh: "2026年港股138家公司上市，募资逾4100亿港元，居全球第二。" }, what_it_means: { en: "Only 2010 raised more in a single year in Hong Kong.", zh: "集资额仅次于2010年约4450亿港元的历史峰值。" }, why_it_happened: { en: "A+H listings and hard-tech chip deals dominated the pipeline.", zh: "A+H与硬科技大项目撑起一级市场。" }, where_it_leads: { en: "Q4 divergence points to more selective 2027 pricing.", zh: "四季度冷热分化预示2027年定价更趋理性。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Xintianxia and Xihua Technology debuted in Hong Kong on Dec 30, closing the year.", zh: "12月30日芯天下、曦华科技在港交所挂牌，为全年IPO收官。" }, what_it_means: { en: "Semiconductor names remain the exchange's main primary draw.", zh: "半导体仍是港股新股最核心的吸引点。" }, why_it_happened: { en: "Mainland chip designers sought offshore capital and global customer access.", zh: "内地芯片设计企业赴港融资并拓展国际客户。" }, where_it_leads: { en: "More A-to-H conversions are likely in early 2027.", zh: "2027年初A股公司赴港上市或继续增加。" } }
        ]
      },
      {
        id: "ap2", category: "capital_market", source: "21世纪经济报道",
        parts: [
          { type: "seg", text: { en: "Hong Kong's Hang Seng rose 0.5% to 22,496.09 on HK$138.7bn turnover.", zh: "恒指涨0.5%报22496.09点，大市成交1386.61亿港元。" }, what_it_means: { en: "Turnover stayed healthy despite southbound net selling of HK$2.42bn.", zh: "南向净卖出24.21亿港元，但成交保持活跃。" }, why_it_happened: { en: "Chip and biotech buying offset weakness in large internet platforms.", zh: "半导体与生物医药走强对冲大型科网股回落。" }, where_it_leads: { en: "Rotation from platform names to hard tech may extend.", zh: "资金由平台经济向硬科技轮动或延续。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Zejing Pharmaceutical scrapped its H-share listing plan citing market conditions.", zh: "泽璟制药公告终止发行H股并在港交所上市。" }, what_it_means: { en: "Biotech issuers are becoming more sensitive to valuation and liquidity.", zh: "创新药企对港股估值与流动性更趋谨慎。" }, why_it_happened: { en: "Fourth-quarter IPO performance diverged sharply across deals.", zh: "四季度新股表现剧烈分化提高发行门槛。" }, where_it_leads: { en: "Only scaled A+H or scarce hard-tech issues may clear easily.", zh: "仅大规模A+H或稀缺硬科技发行易获认购。" } }
        ]
      },
      {
        id: "ap3", category: "capital_market", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Shoucheng Holdings' fund invested in Ant Lingbo, an embodied-AI foundation model startup.", zh: "首程控股旗下基金投资蚂蚁灵波，布局具身原生基础模型。" }, what_it_means: { en: "Hong Kong capital is funding the software and control layer.", zh: "港股资本正加注机器人通用大脑赛道。" }, why_it_happened: { en: "Embodied AI commercialisation is accelerating across China.", zh: "具身智能商业化落地提速吸引产业资本。" }, where_it_leads: { en: "More robotics private placements may follow in 2027.", zh: "2027年机器人相关融资与配售有望增多。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Hao Te Energy priced a HK$12.35m-share offering at up to HK$25.46 for Jan 12 listing.", zh: "广州豪特节能环保赴港发售1235万股，最高25.46港元，预计1月12日上市。" }, what_it_means: { en: "Small-cap industrial IPOs are testing post-year-end demand.", zh: "中小工业股开始试探新年港股一级需求。" }, why_it_happened: { en: "Issuers aim to complete listings before the Lunar New Year lull.", zh: "发行方抢在春节淡季前完成挂牌。" }, where_it_leads: { en: "Order books will gauge 2027 small-cap appetite.", zh: "认购倍数将检验2027年小盘新股承接力。" } }
        ]
      },
      {
        id: "ap4", category: "stock", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "Nikkei 225 gained 1.30% to 60,755.81 and KOSPI jumped 1.93% to 5,238.44.", zh: "日经225涨1.30%报60755.81点，韩国综指涨1.93%报5238.44点。" }, what_it_means: { en: "Short-covering bought into AI semiconductor names across both markets.", zh: "空头回补买盘涌入日韩AI半导体板块。" }, why_it_happened: { en: "Advantest, Tokyo Electron, Samsung and SK Hynix each rose around 2-3%.", zh: "爱德万测试、东京电子涨约3%，三星与SK海力士涨约2%。" }, where_it_leads: { en: "Korean memory swings will keep index volatility elevated.", zh: "韩国存储股波动仍将推高指数振幅。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Foreign investors booked an estimated KRW48.31trn profit in Korean equities in 2026.", zh: "年内外资在韩股估算收益达48.31万亿韩元，散户与机构则亏损。" }, what_it_means: { en: "The rally was externally driven rather than broad domestic wealth creation.", zh: "行情由外资主导，内资并未普遍分享涨幅。" }, why_it_happened: { en: "Global AI memory demand concentrated gains in a few export champions.", zh: "全球AI存储需求将涨幅集中于少数出口龙头。" }, where_it_leads: { en: "Retail deleveraging could amplify corrections.", zh: "散户去杠杆可能放大回调幅度。" } }
        ]
      },
      {
        id: "ap5", category: "stock", source: "金十数据",
        parts: [
          { type: "seg", text: { en: "Yaoxin Micro surged 94.32% on its Hong Kong debut; Basic Semiconductor rose over 9%.", zh: "瑶芯微港股首日涨94.32%，基本半导体等芯片股涨超9%。" }, what_it_means: { en: "Investor appetite for domestic chip supply chains remains intense.", zh: "资金对国产半导体产业链的偏好依然强烈。" }, why_it_happened: { en: "Tight US export controls reinforced import-substitution logic.", zh: "美方出口管制趋严强化国产替代预期。" }, where_it_leads: { en: "First-month chip IPO performance may stay volatile.", zh: "芯片新股首月表现或维持高波动。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Hong Kong tech giants reversed intraday gains; Meituan fell 1.4% and Tencent 1%.", zh: "港股大型科网股午后集体转跌，美团跌1.4%、腾讯跌1%。" }, what_it_means: { en: "Capital is rotating away from platform stocks into semiconductors.", zh: "资金从平台股切向半导体与医药。" }, why_it_happened: { en: "China's draft AI law and higher global rates weighed on valuations.", zh: "AI立法审议与全球高利率压制平台估值。" }, where_it_leads: { en: "Platform earnings delivery is needed to attract dip buyers.", zh: "平台股需业绩兑现才能吸引逢低买盘。" } }
        ]
      },
      {
        id: "ap6", category: "stock", source: "陆家嘴财经早餐",
        parts: [
          { type: "seg", text: { en: "India's SENSEX 30 slipped 0.41% to 82,181.98 as global rate fears persisted.", zh: "印度SENSEX30指数跌0.41%报82181.98点。" }, what_it_means: { en: "High domestic and US yields kept Indian equity multiples capped.", zh: "印度与美国高利率共同压制估值扩张。" }, why_it_happened: { en: "A stronger dollar prompted foreign outflows from emerging equities.", zh: "美元走强引发外资从新兴市场权益撤出。" }, where_it_leads: { en: "BlackRock still prefers India for its low AI-capex linkage.", zh: "贝莱德仍因印度与AI资本开支关联低而偏好该市场。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Japan's 30-year JGB yield eased 1bp to 4.080% after December's BOJ hike.", zh: "日本30年期国债收益率回落1个基点至4.080%。" }, what_it_means: { en: "Long-end JGBs found buyers after the policy-rate reset to 1.50%.", zh: "日央行加息至1.50%后，长端国债获得配置买盘。" }, why_it_happened: { en: "BOJ signalled a gradual normalisation path rather than rapid tightening.", zh: "日央行释放渐进正常化信号，缓和激进紧缩担忧。" }, where_it_leads: { en: "Yen carry trades remain sensitive to 163-164 intervention risk.", zh: "163至164区间干预风险仍制约日元套息交易。" } }
        ]
      },
      {
        id: "ap7", category: "macro", source: "陆家嘴财经早餐",
        parts: [
          { type: "seg", text: { en: "Korea's presidential office proposed raising the lower income-tax bracket ceilings.", zh: "韩国总统办公室公布税改提案，拟上调最低两档所得税级距上限。" }, what_it_means: { en: "Household tax relief targets weak domestic consumption.", zh: "减税旨在提振偏弱的内需消费。" }, why_it_happened: { en: "Export-led chip gains have not broadened into domestic demand.", zh: "半导体出口景气未有效传导至内需。" }, where_it_leads: { en: "December CPI on Dec 31 will shape BOK's 2027 rate path.", zh: "12月31日CPI将影响韩国央行2027年利率路径。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Korea's 6% tax bracket ceiling rises to KRW15m and 15% bracket to KRW53m.", zh: "6%税率收入上限调至1500万韩元，15%档调至5300万韩元。" }, what_it_means: { en: "Lower-income households get modest disposable-income support.", zh: "中低收入群体可支配收入获得小幅支撑。" }, why_it_happened: { en: "Rising energy prices squeezed real purchasing power in 2026.", zh: "2026年能源涨价挤压居民实际购买力。" }, where_it_leads: { en: "Fiscal easing may complicate inflation control at 3.25% policy rate.", zh: "财政宽松或增加3.25%利率下控通胀难度。" } }
        ]
      },
      {
        id: "ap8", category: "macro", source: "澳大利亚储备银行",
        parts: [
          { type: "seg", text: { en: "Australia's cash rate held at 4.85% on Dec 8 after five hikes in 2026.", zh: "澳洲联储12月维持4.85%现金利率不变，全年累计加息125个基点。" }, what_it_means: { en: "The RBA paused but kept a hawkish bias on sticky inflation.", zh: "暂停加息但通胀顽固，政策立场仍偏鹰。" }, why_it_happened: { en: "October CPI ran at 4.9% on energy, housing and AI-related tech prices.", zh: "10月CPI达4.9%，能源、住房与科技价格推升通胀。" }, where_it_leads: { en: "The next decision on Feb 9 remains live.", zh: "2月9日议息会议仍存在再次加息可能。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Indonesia will take 60% of the economic returns from selected mining projects.", zh: "印尼新规规定政府将获取部分矿山60%的经济收益。" }, what_it_means: { en: "Resource nationalism raises effective costs for miners.", zh: "资源民族主义抬升矿企实际税负与成本。" }, why_it_happened: { en: "Jakarta seeks greater fiscal capture from nickel and coal exports.", zh: "印尼希望从镍与煤炭出口中获取更大财政分成。" }, where_it_leads: { en: "Southeast Asian commodity equities face margin compression.", zh: "东南亚资源股利润率面临压缩。" } }
        ]
      },
      {
        id: "ap9", category: "macro", source: "21世纪经济报道",
        parts: [
          { type: "seg", text: { en: "China's December official PMI is due Dec 31, after November manufacturing read 49.4.", zh: "12月31日将公布中国12月官方PMI，11月制造业为49.4。" }, what_it_means: { en: "A second sub-50 print would keep pressure on Asian manufacturing sentiment.", zh: "若连续两月低于荣枯线，将压制亚洲制造业情绪。" }, why_it_happened: { en: "Weak property and soft external orders continued to weigh on factories.", zh: "地产偏弱与外需订单放缓拖累生产。" }, where_it_leads: { en: "Policy stimulus expectations hinge on the PMI surprise.", zh: "PMI读数将左右市场对增量政策的预期。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Japan's 10-year JGB yield fell 1bp to 2.770% on Dec 30.", zh: "12月30日日本10年期国债收益率下降1个基点至2.770%。" }, what_it_means: { en: "Domestic bond demand absorbed the post-hike supply.", zh: "国内配置需求消化了加息后的债券供给。" }, why_it_happened: { en: "Investors favour coupons after yields normalised from decades of lows.", zh: "收益率脱离长期低位后，票息吸引力回升。" }, where_it_leads: { en: "Banks and insurers may repatriate more capital into JGBs.", zh: "银行与险资或增加日债配置。" } }
        ]
      },
      {
        id: "ap10", category: "policy", source: "经济通通讯社",
        parts: [
          { type: "seg", text: { en: "BOJ raised its policy rate 25bp to 1.50% on Dec 18, the highest since 1995.", zh: "日本央行12月18日加息25个基点至1.50%，为1995年以来最高。" }, what_it_means: { en: "Japan completed a third hike in 2026, ending ultra-loose policy.", zh: "全年三度加息，超宽松政策正式退场。" }, why_it_happened: { en: "Wage growth, AI demand and imported inflation supported normalisation.", zh: "工资增长、AI需求与输入型通胀支撑正常化。" }, where_it_leads: { en: "Yen volatility around 163 may trigger Ministry of Finance intervention.", zh: "日元在163附近波动，财务省干预风险升温。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "BOJ's December meeting summary is due this week for rate-path clues.", zh: "日本央行本周公布12月会议意见摘要，提供利率路径线索。" }, what_it_means: { en: "Board members' tone on yen pass-through will guide expectations.", zh: "委员对汇率传导的看法将引导市场预期。" }, why_it_happened: { en: "A 7-2 vote showed a narrowing but persistent dovish minority.", zh: "7比2投票显示鸽派少数仍存。" }, where_it_leads: { en: "Further hikes depend on spring wage negotiations.", zh: "后续加息取决于明年春斗薪资结果。" } }
        ]
      },
      {
        id: "ap11", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Korea raised its base rate three times in 2026 to 3.25% to guard financial stability.", zh: "韩国央行年内三次加息至3.25%，兼顾通胀与金融稳定。" }, what_it_means: { en: "Household debt and FX volatility tightened the policy reaction function.", zh: "家庭债务与汇率波动使政策反应函数更偏紧缩。" }, why_it_happened: { en: "Energy prices and supply constraints kept inflation above target.", zh: "能源价格与供应链约束令通胀持续高于目标。" }, where_it_leads: { en: "December CPI on Dec 31 decides whether tightening continues.", zh: "12月31日通胀数据决定紧缩是否延续。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Korea's tax reform also raises the tax-free meal allowance ceiling.", zh: "韩国税改同时提高免税餐费标准。" }, what_it_means: { en: "Targeted relief offsets part of the 2026 hiking cycle's household drag.", zh: "定向减税部分对冲加息对居民的冲击。" }, why_it_happened: { en: "Real wage growth lagged headline inflation for much of the year.", zh: "实际工资增速全年多数时间落后于通胀。" }, where_it_leads: { en: "Domestic consumption may recover modestly in Q1 2027.", zh: "2027年一季度内需或温和修复。" } }
        ]
      },
      {
        id: "ap12", category: "policy", source: "21世纪经济报道",
        parts: [
          { type: "seg", text: { en: "Shanghai targets 85% agent adoption in priority sectors and 20,000 robots by 2028.", zh: "上海提出到2028年重点领域智能体应用普及率85%、推动2万台具身机器人应用。" }, what_it_means: { en: "Local industrial policy is shifting from models to deployment.", zh: "地方政策重心从模型研发转向场景落地。" }, why_it_happened: { en: "Authorities aim to build an AI industry exceeding RMB850bn.", zh: "目标推动人工智能产业规模超8500亿元。" }, where_it_leads: { en: "Robot integrators and edge-compute vendors gain order visibility.", zh: "机器人集成商与端侧算力厂商订单能见度提高。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "China will cut import tariffs on key components, minerals and medical goods from Jan 1.", zh: "中国自1月1日起降低部分关键零部件、矿产资源品与医疗产品进口关税。" }, what_it_means: { en: "Lower input costs help domestic manufacturers and hospitals.", zh: "进口成本下降利好国内制造与医疗机构。" }, why_it_happened: { en: "Beijing is opening further to support supply-chain resilience.", zh: "扩大开放以强化产业链韧性。" }, where_it_leads: { en: "Trade partners may see modest export relief into China.", zh: "贸易伙伴对华出口有望小幅受益。" } }
        ]
      }
    ]
  },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      {
        id: "us1", category: "capital_market", source: "新华财经",
        investment_advice: { en: "Favour short-to-intermediate Treasuries for carry; avoid long-duration chase.", zh: "配置中短久期美债获取票息，暂不追长久期。" },
        parts: [
          { type: "seg", text: { en: "US Treasury's $44bn 7-year auction tailed by the most in three years, with bid-to-cover at a five-year low.", zh: "美国440亿美元7年期国债标售遇冷，尾部利差创三年最高，投标倍数五年最低。" }, what_it_means: { en: "Foreign demand weakened and primary dealers absorbed the largest share in three years.", zh: "海外需求降至2021年2月来低位，一级交易商被迫包销。" }, why_it_happened: { en: "Fed hike expectations pushed yields near 5% and lifted term premia.", zh: "美联储加息预期推高收益率逼近5%，抬升期限溢价。" }, where_it_leads: { en: "Weak auctions keep upward pressure on the long end and equity discount rates.", zh: "标售疲弱持续推升长端利率与股票折现率。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The 10-year Treasury yield rose 4.3bp to 5.066% and the 30-year reached 5.462%.", zh: "10年期美债收益率涨4.3个基点报5.066%，30年期升至5.462%。" }, what_it_means: { en: "Long yields above 5% are now a structural headwind for rich multiples.", zh: "长端突破5%成为高估值资产的结构性压力。" }, why_it_happened: { en: "Hawkish Fed pricing and heavy year-end issuance coincided.", zh: "鹰派加息定价与年末集中供给共振。" }, where_it_leads: { en: "Dec 30 FOMC minutes will frame January rate expectations.", zh: "12月30日会议纪要将为1月利率预期定调。" } }
        ]
      },
      {
        id: "us2", category: "capital_market", source: "华尔街见闻",
        investment_advice: { en: "Prefer established AI adopters over debt-funded neoclouds.", zh: "优先选择现金流稳健的AI应用方，回避举债新云厂商。" },
        parts: [
          { type: "seg", text: { en: "Morgan Stanley estimates Anthropic, SpaceX and SK Hynix IPOs raised $182.8bn in 2026.", zh: "大摩统计Anthropic、SpaceX与SK海力士三大IPO合计融资1828亿美元。" }, what_it_means: { en: "Those three deals accounted for nearly 80% of base US IPO supply.", zh: "三宗交易占全年IPO基础发行规模近八成。" }, why_it_happened: { en: "Private AI champions tapped public markets at peak valuations.", zh: "AI巨头在估值高位集中登陆公开市场。" }, where_it_leads: { en: "2027 unlock schedules add a supply overhang to tech shares.", zh: "2027年解禁潮将构成科技股供给压力。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Revto Ecological Solutions completed a $6m registered direct offering on Nasdaq.", zh: "瑞图生态方案完成约600万美元纳斯达克注册直接发行。" }, what_it_means: { en: "Small-cap offshore issuers still access US capital despite tighter conditions.", zh: "中小中概仍能融资，但规模明显偏小。" }, why_it_happened: { en: "Investors demanded warrants and cash yields in exchange for risk.", zh: "投资者要求认股权证与现金回报作为风险补偿。" }, where_it_leads: { en: "Financing costs for smaller issuers stay elevated.", zh: "小盘发行人的融资成本仍居高不下。" } }
        ]
      },
      {
        id: "us3", category: "capital_market", source: "财联社",
        investment_advice: { en: "Treat structured crypto-linked notes as high-risk yield, not principal protection.", zh: "将加密挂钩结构化票据视为高风险收益工具，勿当保本产品。" },
        parts: [
          { type: "seg", text: { en: "Citi filed for structured notes linked to BlackRock's IBIT bitcoin ETF.", zh: "花旗向SEC提交挂钩贝莱德IBIT比特币ETF的结构化债券说明书。" }, what_it_means: { en: "Wall Street is packaging crypto exposure into yield products.", zh: "华尔街正将加密资产打包为收益型产品。" }, why_it_happened: { en: "ETF inflows created demand for memory-coupon and autocall structures.", zh: "ETF资金流入催生记忆票息与自动赎回结构需求。" }, where_it_leads: { en: "A 40% IBIT drop could trigger 25% principal loss.", zh: "IBIT下跌40%时投资者或承担25%本金损失。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The notes price at $1,000 with a one-year tenor and autocall feature.", zh: "产品每份1000美元，期限一年并设自动提前赎回机制。" }, what_it_means: { en: "Upside participation is capped while downside is leveraged 1.25x.", zh: "上行收益受限，下行损失则放大1.25倍。" }, why_it_happened: { en: "Banks monetise volatility to manufacture attractive headline coupons.", zh: "券商借波动率设计高票息卖点。" }, where_it_leads: { en: "Regulatory scrutiny of retail crypto-linked debt may increase.", zh: "面向散户的加密挂钩票据或招致更严监管。" } }
        ]
      },
      {
        id: "us4", category: "stock", source: "财联社",
        investment_advice: { en: "Reduce pure AI hardware exposure; favour cash-generative software and energy.", zh: "降低纯AI硬件敞口，偏向现金流软件与能源板块。" },
        parts: [
          { type: "seg", text: { en: "The Dow fell 0.05% to 50,455.94, S&P 500 dropped 0.34% and Nasdaq lost 0.61%.", zh: "道指跌0.05%报50455.94点，标普500跌0.34%，纳指跌0.61%。" }, what_it_means: { en: "US equities declined for a second straight session as tech led losses.", zh: "美股连续两日收跌，科技股为主要拖累。" }, why_it_happened: { en: "AI return doubts, a Google code theft and 5% long yields hit sentiment.", zh: "AI回报质疑、谷歌代码失窃与5%长端收益率压制情绪。" }, where_it_leads: { en: "Energy gained 1.26% while telecom fell 1.16%, showing defensive rotation.", zh: "能源涨1.26%、电信跌1.16%，防御轮动显现。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The Philadelphia Semiconductor Index slid 1.94%; Micron fell over 4%.", zh: "费城半导体指数跌1.94%，美光跌超4%、SK海力士跌超3%。" }, what_it_means: { en: "Memory names led the sell-off on fears of a 2027 price peak.", zh: "存储股领跌，市场提前交易2027年价格见顶。" }, why_it_happened: { en: "Samsung and SK Hynix reportedly shifted NAND capex to process upgrades.", zh: "三星与SK海力士据传由扩产转向制程升级。" }, where_it_leads: { en: "NAND contract prices may fall 0-5% qoq in Q1 2027.", zh: "NAND合约价2027年一季度或环比下跌0%至5%。" } }
        ]
      },
      {
        id: "us5", category: "stock", source: "华尔街见闻",
        investment_advice: { en: "Own select hyperscalers with in-house silicon; avoid second-tier compute concepts.", zh: "持有自研芯片的超大规模云龙头，回避二线算力概念。" },
        parts: [
          { type: "seg", text: { en: "Alphabet fell 1.59% after confirming hackers stole two Gemini model code copies.", zh: "谷歌确认两款Gemini模型代码被窃，股价跌1.59%。" }, what_it_means: { en: "AI model intellectual property became a disclosed financial risk.", zh: "AI模型知识产权首次成为公开披露的财务风险。" }, why_it_happened: { en: "Intruders entered a cloud test environment; the FBI is investigating.", zh: "黑客入侵云端测试环境，FBI已介入调查。" }, where_it_leads: { en: "Cyber-insurance and security spending by AI labs should rise.", zh: "AI实验室网络安全与保险支出将上升。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Nvidia slipped 1.23% as Google and AMD gained ground in custom AI silicon.", zh: "英伟达跌1.23%，谷歌与AMD加紧抢夺AI芯片份额。" }, what_it_means: { en: "GPU monopoly pricing is gradually giving way to diversified buying.", zh: "客户多元化采购削弱GPU单一供应溢价。" }, why_it_happened: { en: "Google's 2027 TPU output may match Nvidia's, and Meta leased TPU capacity.", zh: "谷歌2027年AI芯片产量或持平英伟达，Meta租用TPU算力。" }, where_it_leads: { en: "ASIC supply-chain winners may outperform pure GPU plays.", zh: "定制芯片产业链或跑赢纯GPU标的。" } }
        ]
      },
      {
        id: "us6", category: "stock", source: "财联社",
        investment_advice: { en: "Use rare-earth strength as a hedge, not a core overweight.", zh: "将稀土股作为对冲配置，不宜作为核心超配。" },
        parts: [
          { type: "seg", text: { en: "US rare-earth stocks rallied: Critical Metals rose over 19% and USA Rare Earth nearly 5%.", zh: "美股稀土股大涨，Critical Metals涨超19%，USA Rare Earth涨近5%。" }, what_it_means: { en: "Supply-chain security spending is finding equity expression.", zh: "供应链安全预算正在转化为稀土股行情。" }, why_it_happened: { en: "Export controls and geopolitical tension highlighted critical mineral scarcity.", zh: "出口管制与地缘紧张凸显关键矿产稀缺性。" }, where_it_leads: { en: "Domestic refining capacity remains the main execution hurdle.", zh: "本土冶炼产能仍是产业落地瓶颈。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The Nasdaq Golden Dragon China Index dropped 3.79%, with Alibaba down 1.9%.", zh: "纳斯达克中国金龙指数收跌3.79%，阿里巴巴跌1.9%、京东跌2.6%。" }, what_it_means: { en: "Offshore China risk premium widened on US policy and rate moves.", zh: "美方政策与利率变动推升中概股风险溢价。" }, why_it_happened: { en: "Chip-export legislation and higher Treasury yields hit valuations.", zh: "芯片出口立法与美债收益率上行压制估值。" }, where_it_leads: { en: "A stable trade truce is needed to restore offshore flows.", zh: "需贸易休战稳定才能恢复离岸资金流入。" } }
        ]
      },
      {
        id: "us7", category: "macro", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "Atlanta Fed GDPNow cut Q4 US growth to 0.78% on net-export drag.", zh: "亚特兰大联储GDPNow将美国四季度增速下修至0.78%，受净出口拖累。" }, what_it_means: { en: "Headline weakness masks still-solid private domestic final purchases at 3.11%.", zh: "总量走弱掩盖私人国内最终购买3.11%的稳健动能。" }, why_it_happened: { en: "Inventory and trade swings distorted the quarterly nowcast.", zh: "库存与贸易波动扭曲单季即时预测。" }, where_it_leads: { en: "Soft headline GDP will not by itself stop a January Fed hike.", zh: "总量GDP偏弱本身不足以阻挡美联储1月加息。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "CME futures price roughly an 85% chance of a 25bp January Fed hike.", zh: "芝商所显示1月加息25个基点的概率已升至85%。" }, what_it_means: { en: "Markets now treat further tightening as the base case.", zh: "市场已将再度加息视为基准情形。" }, why_it_happened: { en: "Energy-driven inflation and resilient consumption kept pressure on officials.", zh: "能源通胀与消费韧性令官员保持紧缩压力。" }, where_it_leads: { en: "Dec 30 minutes will reveal how unified the hawks are.", zh: "12月30日公布的纪要料显示鹰派共识程度。" } }
        ]
      },
      {
        id: "us8", category: "macro", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "FHFA October house prices fell 0.6% mom versus a 0.1% expected gain.", zh: "FHFA 10月房价指数环比意外下跌0.6%，预期为涨0.1%。" }, what_it_means: { en: "Mortgage rates above 7% are finally cooling housing demand.", zh: "房贷利率高于7%开始明显抑制住房需求。" }, why_it_happened: { en: "Affordability deteriorated as mortgage rates rose alongside policy rates.", zh: "政策利率上行推高按揭成本，购买力下滑。" }, where_it_leads: { en: "Slower shelter inflation could ease core CPI in 2027.", zh: "住房通胀降温或缓解2027年核心CPI压力。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "S&P Case-Shiller 20-city home prices slowed to 2.45% year on year.", zh: "标普Case-Shiller 20城房价同比涨幅放缓至2.45%。" }, what_it_means: { en: "Housing is no longer a growth engine but not yet a recession trigger.", zh: "地产不再是增长引擎，但尚未构成衰退导火索。" }, why_it_happened: { en: "Existing-home sales dropped 6.2% mom in November.", zh: "11月成屋销售环比下降6.2%。" }, where_it_leads: { en: "December Chicago PMI on Dec 30 tests broader manufacturing demand.", zh: "12月30日芝加哥PMI将检验制造业需求。" } }
        ]
      },
      {
        id: "us9", category: "macro", source: "金十数据",
        parts: [
          { type: "seg", text: { en: "WTI crude fell 1.71% to $78.75 after API inventories surged over 8m barrels.", zh: "API原油库存大增超800万桶，WTI原油收跌1.71%报78.75美元/桶。" }, what_it_means: { en: "Supply pressure overwhelmed geopolitical risk premia.", zh: "供应压力盖过地缘风险溢价。" }, why_it_happened: { en: "API stockbuild far exceeded consensus and Cuban strikes did not hit supply.", zh: "库存增幅远超预期，古巴局势未冲击实际供应。" }, where_it_leads: { en: "EIA inventory data on Dec 30 will confirm the bearish signal.", zh: "12月30日EIA库存将验证偏空信号。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "COMEX gold dropped 1.30% to $3,556.2, down over 36% from January's peak.", zh: "COMEX黄金跌1.30%报3556.2美元/盎司，较1月高点跌超36%。" }, what_it_means: { en: "Geopolitical hedging flowed into the dollar rather than bullion.", zh: "避险资金流向美元而非黄金。" }, why_it_happened: { en: "Real yields above 2.8% and a 22-month dollar high crushed non-yielding assets.", zh: "实际利率高于2.8%与美元创22个月新高压制无息资产。" }, where_it_leads: { en: "UBS still sees gold at $5,000/oz by end-2027.", zh: "瑞银仍看2027年底金价至5000美元/盎司。" } }
        ]
      },
      {
        id: "us10", category: "policy", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "The Fed will release December FOMC minutes on Dec 30 US time.", zh: "美联储将于美东12月30日公布12月货币政策会议纪要。" }, what_it_means: { en: "Details on the December hike and 2027 dot bias will move the front end.", zh: "12月加息细节与2027年点阵倾向将牵动短端利率。" }, why_it_happened: { en: "Officials hiked in December with inflation still above target.", zh: "通胀仍高于目标背景下官员12月实施加息。" }, where_it_leads: { en: "A hawkish minutes surprise risks another leg up in Treasury yields.", zh: "纪要偏鹰可能推动美债收益率再上台阶。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Goldman Sachs puts 12-month US recession odds near 20%, citing tightening financial conditions.", zh: "高盛预估未来12个月美国衰退概率约20%，考虑金融环境趋紧。" }, what_it_means: { en: "Growth risk is rising but not yet the baseline case.", zh: "增长风险上升但尚未成为基准情景。" }, why_it_happened: { en: "AI capex and tighter credit create a two-sided policy trade-off.", zh: "AI资本开支与信贷收紧形成政策两难。" }, where_it_leads: { en: "Fed could reverse course if labour or AI spending cracks.", zh: "若就业或AI支出走弱，美联储可能转向。" } }
        ]
      },
      {
        id: "us11", category: "policy", source: "人民日报",
        parts: [
          { type: "seg", text: { en: "Congress passed the 2026 Export Controls Modernization Act tightening AI chip and tool rules.", zh: "美国国会通过《2026年出口管制现代化法案》，扩大AI芯片与设备管制。" }, what_it_means: { en: "MATCH Act demands aligned controls from the Netherlands and Japan within 150 days.", zh: "MATCH法案要求荷日在150天内出台对齐管制。" }, why_it_happened: { en: "Lawmakers seek to close third-country and cloud-compute loopholes.", zh: "立法者意图堵住第三国与云端算力漏洞。" }, where_it_leads: { en: "JPMorgan estimates ASML revenue could lose about 10% by 2028.", zh: "摩根大通预计阿斯麦2028年收入或损失约10%。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Trump signed an order lifting flight restrictions over parts of Cuba.", zh: "美国解除对古巴哈瓦那等部分空域的民航限制。" }, what_it_means: { en: "Military pressure continues alongside selective de-escalation.", zh: "军事施压与局部缓和并行。" }, why_it_happened: { en: "Senate summoned Rubio over the strike while UN debate intensified.", zh: "参议院就动武传唤鲁比奥，联合国安理会紧急讨论。" }, where_it_leads: { en: "Escalation risk stays a live dollar and energy wildcard.", zh: "局势升级仍是美元与能源的盘中变量。" } }
        ]
      },
      {
        id: "us12", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Five AI CEOs agreed to testify before Congress on Feb 9, 2027.", zh: "马斯克、奥尔特曼、阿莫代伊、扎克伯格与皮查伊同意2月9日赴国会作证。" }, what_it_means: { en: "The first joint hearing marks a sharp escalation in federal AI scrutiny.", zh: "五大掌门人首次同台，联邦AI监管压力显著升级。" }, why_it_happened: { en: "Democrats took both chambers and prioritised AI safety oversight.", zh: "民主党重掌两院后将AI监管列为优先事项。" }, where_it_leads: { en: "Hearing outcomes could shape model-release and compute rules.", zh: "听证结果或影响模型发布与算力监管。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "A US judge ordered a seven-day halt to perpetual stock contracts on Coinbase and peers.", zh: "美国法官裁定Coinbase等平台股票永续合约暂停7天，理由是风险过高。" }, what_it_means: { en: "Regulators are drawing a line under tokenised leveraged equity products.", zh: "监管对代币化杠杆股票产品划出边界。" }, why_it_happened: { en: "Retail leverage and market-integrity concerns prompted intervention.", zh: "散户杠杆与市场完整性担忧引发介入。" }, where_it_leads: { en: "Crypto exchanges may pivot to compliant spot products.", zh: "加密交易所或转向合规现货产品。" } }
        ]
      }
    ]
  },
  europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
    {
      id: "eu1", category: "capital_market", source: "财联社",
      parts: [
        { type: "seg", text: { en: "STOXX 600 rose 0.07% to 662.01 for an eighth straight gain, just below its November record.", zh: "欧洲斯托克600涨0.07%报662.01点，连涨八日，距11月纪录高位仅一步之遥。" }, what_it_means: { en: "Banks and energy drove the advance while thin year-end volume was a third of average.", zh: "银行与能源领涨，年末成交量仅为均值的三分之一。" }, why_it_happened: { en: "Brent near US$90 lifted Shell, BP and TotalEnergies; Orlen gained 3.5%.", zh: "布油逼近90美元提振壳牌、英国石油与道达尔，波兰Orlen涨3.5%。" }, where_it_leads: { en: "The index is up about 12% this year, leaving limited room for a December breakout.", zh: "指数年内累涨约12%，年底再向上突破的空间有限。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "German 10-year Bund yields rose 2.9bp to 3.282% and Italian yields climbed 4.5bp to 4.355%.", zh: "德国10年期国债收益率升2.9基点报3.282%，意债升4.5基点报4.355%。" }, what_it_means: { en: "Global rate pressure is overriding Europe's own softer inflation picture.", zh: "全球利率上行压力盖过欧洲自身通胀缓和。" }, why_it_happened: { en: "US Treasury yields jumped after a weak seven-year auction and hawkish Fed expectations.", zh: "美债标售遇冷与美联储加息预期推高全球长端收益率。" }, where_it_leads: { en: "Peripheral spreads will stay sensitive to French fiscal headlines in January.", zh: "1月法国财政消息仍将牵动外围国债利差。" } }
      ]
    },
    {
      id: "eu2", category: "capital_market", source: "华尔街见闻",
      parts: [
        { type: "seg", text: { en: "European equities neared record highs as banks and energy outperform into year-end.", zh: "欧股逼近历史高位，银行与能源板块在年末领跑。" }, what_it_means: { en: "Sector leadership has rotated from tech toward cash-generative cyclicals.", zh: "板块主线由科技转向现金流充裕的周期股。" }, why_it_happened: { en: "Higher yields support bank net interest margins and oil firms gain from shipping attacks.", zh: "高利率支撑银行净息差，航运遇袭利好油气企业。" }, where_it_leads: { en: "A record close needs either earnings upgrades or a relief in bond yields.", zh: "创新高需盈利上修或债券收益率回落配合。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "UK 10-year gilt yields added 4.4bp to 5.070%, the sharpest rise in the region.", zh: "英国10年期国债收益率升4.4基点报5.070%，升幅居欧洲之首。" }, what_it_means: { en: "Fiscal credibility and inflation worries keep a risk premium on sterling assets.", zh: "财政可信度与通胀担忧令英镑资产维持风险溢价。" }, why_it_happened: { en: "Investors price a longer Bank of England hold alongside heavy gilt supply.", zh: "市场预期英央行更久按兵不动，叠加国债供给压力。" }, where_it_leads: { en: "Mortgage and household credit conditions will remain restrictive in early 2027.", zh: "2027年初房贷与居民信贷环境仍将偏紧。" } }
      ]
    },
    {
      id: "eu3", category: "capital_market", source: "证券时报",
      parts: [
        { type: "seg", text: { en: "European corporate issuance stayed subdued over the holiday fortnight as fund managers closed books.", zh: "年末两周欧洲企业发债与IPO节奏放缓，基金经理陆续结账。" }, what_it_means: { en: "Primary markets are waiting on 2027 supply after spread volatility eases.", zh: "一级市场待利差波动回落后集中释放2027年供给。" }, why_it_happened: { en: "Investment-grade spreads are expected to widen from 88bp to 105bp next year.", zh: "高盛预计明年投资级利差由88基点走阔至105基点。" }, where_it_leads: { en: "AI-linked borrowers will face wider spreads than traditional industrial issuers.", zh: "AI相关发行人利差将明显阔于传统工业发行人。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "Goldman forecasts European credit dispersion as AI debt issuance reaches US$687bn globally.", zh: "全球AI相关债务发行已达6870亿美元，高盛提示欧洲信用分化。" }, what_it_means: { en: "Selective credit selection matters more than broad beta in 2027.", zh: "2027年信用精选比整体贝塔更重要。" }, why_it_happened: { en: "Higher funding costs begin crowding out non-AI capital projects.", zh: "融资成本上升开始挤出非AI资本项目。" }, where_it_leads: { en: "Watch January high-yield refinancing windows for early stress signals.", zh: "关注1月高收益债再融资窗口的早期压力信号。" } }
      ]
    },
    {
      id: "eu4", category: "stock", source: "财联社",
      parts: [
        { type: "seg", text: { en: "Shell, BP and TotalEnergies were the top contributors to STOXX 600 gains.", zh: "壳牌、英国石油与道达尔能源对斯托克600涨幅贡献居前。" }, what_it_means: { en: "Energy equities are trading as a hedge against Middle East shipping disruption.", zh: "能源股正作为中东航运扰动的对冲工具被定价。" }, why_it_happened: { en: "Brent held near US$90 amid continued attacks on regional shipping.", zh: "中东航运持续遇袭支撑布伦特在90美元附近。" }, where_it_leads: { en: "A US-Iran de-escalation would quickly erase this relative outperformance.", zh: "美伊缓和将迅速抹去这一相对超额表现。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "STOXX 600 technology stocks rose 0.3% even as US chip shares slid 1.94%.", zh: "欧洲科技股逆势涨0.3%，同期美国芯片指数下跌1.94%。" }, what_it_means: { en: "European tech has less AI-capex concentration and held up better.", zh: "欧洲科技AI资本开支集中度较低，抗跌性更强。" }, why_it_happened: { en: "ASML and equipment names faced MATCH Act risk but limited index weight.", zh: "阿斯麦等设备股受MATCH法案风险扰动，但指数权重有限。" }, where_it_leads: { en: "Relative resilience may attract rotation if US AI volatility persists.", zh: "若美国AI波动延续，欧股科技或承接资金轮动。" } }
      ]
    },
    {
      id: "eu5", category: "stock", source: "华尔街见闻",
      parts: [
        { type: "seg", text: { en: "European bank shares led the eight-day winning streak on higher bond yields.", zh: "欧股银行板块在债券收益率走高下领跑八连涨。" }, what_it_means: { en: "Steep curves and resilient loan books support near-term bank earnings.", zh: "陡峭收益率曲线与稳健信贷账簿支撑银行短期盈利。" }, why_it_happened: { en: "ECB rates remain restrictive while euro-area activity avoids contraction.", zh: "欧央行利率仍处限制性水平，欧元区经济活动未陷入收缩。" }, where_it_leads: { en: "Credit-loss provisions in 2027 will test whether margins have peaked.", zh: "2027年拨备将检验净息差是否已见顶。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "Polish refiner Orlen jumped 3.5% after Warsaw extended fuel-price protection measures.", zh: "波兰政府延长油价消费者保护措施，Orlen大涨3.5%。" }, what_it_means: { en: "State intervention is cushioning refinement margins and retail demand.", zh: "政策干预缓冲炼油利润与终端需求。" }, why_it_happened: { en: "Brent near US$90 raised household fuel-cost pressure across the region.", zh: "布油逼近90美元推升居民燃油负担。" }, where_it_leads: { en: "Similar fiscal relief may spread to other EU members if crude stays elevated.", zh: "若油价居高，类似财政纾困或扩散至其他欧盟国家。" } }
      ]
    },
    {
      id: "eu6", category: "stock", source: "环球市场播报",
      parts: [
        { type: "seg", text: { en: "CAC 40 edged down 0.06% to 8,396.09, lagging its European peers.", zh: "法国CAC 40微跌0.06%报8396.09点，跑输欧洲同业。" }, what_it_means: { en: "French equities carry a fiscal and political discount into the 2027 election.", zh: "法国股市在2027年大选前承受财政与政治折价。" }, why_it_happened: { en: "The finance ministry website was breached, exposing cadastral and property data.", zh: "法国财政部网站遭入侵，地籍与房产业主信息外泄。" }, where_it_leads: { en: "Public-sector cyber spending and defence names may see incremental orders.", zh: "政府网安开支与国防股或获增量订单。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "French 10-year OAT yields held at 4.710%, roughly 143bp above Bunds.", zh: "法国10年期国债收益率报4.710%，较德债高约143基点。" }, what_it_means: { en: "The spread remains the cleanest gauge of French sovereign risk.", zh: "法德利差仍是法国主权风险最直观的刻度。" }, why_it_happened: { en: "2017 budget passage improved near-term visibility but debt concerns persist.", zh: "2027预算案推进改善短期能见度，债务隐忧仍在。" }, where_it_leads: { en: "Spread widening would pressure French banks and industrial multinationals.", zh: "利差走阔将压制法国银行与跨国工业股。" } }
      ]
    },
    {
      id: "eu7", category: "macro", source: "金十数据",
      parts: [
        { type: "seg", text: { en: "Euro-area inflation is estimated at 3.7%, keeping the ECB in restrictive territory.", zh: "欧元区通胀预计为3.7%，令欧洲央行维持限制性立场。" }, what_it_means: { en: "Disinflation has stalled above target, limiting room for policy relief.", zh: "去通胀停在目标上方，政策宽松空间受限。" }, why_it_happened: { en: "Services prices and energy pass-through remain firm across the bloc.", zh: "服务业价格与能源传导仍然坚挺。" }, where_it_leads: { en: "Wage data in January will decide whether the ECB pauses or hikes again.", zh: "1月薪资数据将决定欧央行暂停还是再加息。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "The ECB projects euro-area GDP growth of 1.4% in 2027.", zh: "欧洲央行预计2027年欧元区GDP增速为1.4%。" }, what_it_means: { en: "Growth is too weak to absorb tighter policy without rising fiscal strain.", zh: "增长过弱，难以在不加重财政压力下承受紧缩。" }, why_it_happened: { en: "Export demand and household consumption remain subdued.", zh: "出口需求与居民消费依旧疲软。" }, where_it_leads: { en: "Germany and France will lean on targeted fiscal support rather than broad stimulus.", zh: "德法更可能依靠定向财政而非全面刺激。" } }
      ]
    },
    {
      id: "eu8", category: "macro", source: "华尔街见闻",
      parts: [
        { type: "seg", text: { en: "London metal prices fell broadly, with LME tin down 7.68% and copper off 1.54%.", zh: "伦敦基本金属普跌，LME锡跌7.68%，铜跌1.54%。" }, what_it_means: { en: "A firmer dollar and year-end de-risking outweighed supply tightness.", zh: "强美元与年末去风险压过供应偏紧逻辑。" }, why_it_happened: { en: "The dollar index climbed 0.35% to 106.80, pressuring dollar-priced commodities.", zh: "美元指数涨0.35%报106.80，压制美元计价商品。" }, where_it_leads: { en: "Copper's direction in January will hinge on Chinese grid orders and AI power demand.", zh: "1月铜价取决于中国电网订单与AI电力需求。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "Goldman sees Brent averaging US$88 in 2027 and ending the year near US$78.", zh: "高盛预计2027年布伦特均价88美元，年末回落至78美元。" }, what_it_means: { en: "Energy's drag on European growth should fade after 2026.", zh: "2027年能源对欧洲增长的拖累有望减弱。" }, why_it_happened: { en: "War risk premia have already compressed sharply from midterm-election peaks.", zh: "战争风险溢价已较中期选举前高点大幅收敛。" }, where_it_leads: { en: "An upside oil shock above US$130 remains the main inflation tail risk.", zh: "油价冲破130美元仍是主要通胀尾部风险。" } }
      ]
    },
    {
      id: "eu9", category: "macro", source: "大河财立方",
      parts: [
        { type: "seg", text: { en: "Spanish 10-year yields rose 3.3bp to 3.850%, outperforming Italy's 4.355%.", zh: "西班牙10年期国债收益率升3.3基点报3.850%，强于意大利。" }, what_it_means: { en: "Peripheral dispersion is narrow relative to past stress episodes.", zh: "外围国债分化程度较历次压力期偏窄。" }, why_it_happened: { en: "Solid growth and EU fund inflows support Spain's fiscal metrics.", zh: "稳健增长与欧盟基金流入支撑西班牙财政指标。" }, where_it_leads: { en: "Investors should watch French budget execution as the next spread catalyst.", zh: "法国预算执行将是下一个利差催化因素。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "European industrial output remains constrained by energy costs and weak external demand.", zh: "能源成本与外需疲弱继续制约欧洲工业产出。" }, what_it_means: { en: "Manufacturing recovery is uneven across the single currency area.", zh: "欧元区制造业复苏节奏不均。" }, why_it_happened: { en: "Higher bond yields and a strong euro have tightened financial conditions.", zh: "高债券收益率与强欧元收紧了金融条件。" }, where_it_leads: { en: "ECB rate cuts remain unlikely before core inflation clearly returns to 2%.", zh: "核心通胀明确回到2%前，欧央行降息概率仍低。" } }
      ]
    },
    {
      id: "eu10", category: "policy", source: "央视新闻",
      parts: [
        { type: "seg", text: { en: "Dutch and EU leaders criticised the US chip bill as an infringement of policy autonomy.", zh: "荷兰与欧盟领导人批评美国芯片法案损害政策自主权。" }, what_it_means: { en: "Transatlantic export-control friction has become openly political.", zh: "跨大西洋出口管制分歧已公开政治化。" }, why_it_happened: { en: "MATCH Act demands aligned controls from the Netherlands and Japan within 150 days.", zh: "MATCH法案要求荷日在150天内对齐管制。" }, where_it_leads: { en: "Brussels may accelerate its own semiconductor and capital-markets union measures.", zh: "欧盟或加快半导体与资本市场联盟举措。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "JPMorgan estimates ASML revenue could lose about 10% by 2028 under full alignment.", zh: "摩根大通测算完全对齐管制下阿斯麦2028年收入或损失约10%。" }, what_it_means: { en: "Compliance costs are now a valuation factor for European toolmakers.", zh: "合规成本已成为欧洲设备商估值变量。" }, why_it_happened: { en: "Washington aims to close third-country and cloud-compute loopholes.", zh: "美方意图堵住第三国与云端算力漏洞。" }, where_it_leads: { en: "Alliance negotiations in Q1 will set the effective scope of the curbs.", zh: "一季度盟友谈判将决定管制实际边界。" } }
      ]
    },
    {
      id: "eu11", category: "policy", source: "华尔街见闻",
      parts: [
        { type: "seg", text: { en: "Multiple European governments urged citizens to hold emergency cash amid AI cyberattacks.", zh: "英国、加拿大与新西兰等多国呼吁民众备好应急现金应对AI网络攻击。" }, what_it_means: { en: "Payment-system resilience is now treated as a national-security issue.", zh: "支付系统韧性已上升为国家安全议题。" }, why_it_happened: { en: "AI-assisted attacks target bank payments, clearing and cold-chain logistics.", zh: "AI辅助攻击瞄准银行支付、跨行清算与冷链物流。" }, where_it_leads: { en: "Banks will accelerate redundant settlement infrastructure spending.", zh: "银行将加快清算冗余基础设施投入。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "France's finance ministry shut a cadastral lookup service after a data breach.", zh: "法国财政部在发生数据泄露后关停地籍查询服务。" }, what_it_means: { en: "Public digital infrastructure is an exposed attack surface.", zh: "公共数字基础设施成为暴露的攻击面。" }, why_it_happened: { en: "Hackers stole user accounts and property ownership records over Dec 23-24.", zh: "黑客于12月23至24日窃取账户与房产业主信息。" }, where_it_leads: { en: "EU cyber-compliance enforcement will tighten through 2027.", zh: "2027年欧盟网安合规执法将趋严。" } }
      ]
    },
    {
      id: "eu12", category: "policy", source: "财联社",
      parts: [
        { type: "seg", text: { en: "UN Security Council held emergency talks after the US strike on Cuba.", zh: "美国打击古巴后联合国安理会召开紧急会议。" }, what_it_means: { en: "European capitals are pushing diplomatic containment of the hemispheric crisis.", zh: "欧洲各国推动以外交方式遏制西半球危机。" }, why_it_happened: { en: "Russia and China strongly condemned the military action.", zh: "俄罗斯与中国强烈谴责军事行动。" }, where_it_leads: { en: "Sanction and trade spillovers remain contained unless the conflict broadens.", zh: "除非冲突扩大，制裁与贸易外溢暂可控。" } },
        { type: "text", text: { en: " ", zh: " " } },
        { type: "seg", text: { en: "Poland extended most consumer fuel-protection measures to shield households.", zh: "波兰延长大部分燃油消费者保护措施以缓冲居民压力。" }, what_it_means: { en: "Energy affordability is forcing targeted fiscal intervention in the EU.", zh: "能源可负担性倒逼欧盟出台定向财政干预。" }, why_it_happened: { en: "Brent near US$90 kept pump prices elevated ahead of winter.", zh: "布油逼近90美元令入冬前油价居高。" }, where_it_leads: { en: "New fiscal packages could complicate euro-area deficit targets.", zh: "新增财政支出或扰乱欧元区赤字目标。" } }
      ]
    }
  ]
  },
  },
  tech_ai: {
    name: { en: "Technology & AI", zh: "科技与AI" },
    icon: "💻",
    sections: {
      tech_companies: { name: { en: "Tech Companies", zh: "科技公司动态" }, news: [
        {
          id: "tc1", source: "财联社",
          parts: [
            { type: "seg", text: { en: "The FBI is probing a cyberattack that stole proprietary code for two top Google AI models.", zh: "FBI正调查谷歌遭黑客入侵事件，两款顶级AI模型专有代码被窃。" }, what_it_means: { en: "One of the first public disclosures of major AI model theft raises security costs.", zh: "这是硅谷首次公开披露大型AI技术失窃，安全成本抬升。" }, why_it_happened: { en: "Attackers exploited AI-assisted tools to breach internal repositories.", zh: "黑客借助AI辅助工具攻破内部代码库。" }, where_it_leads: { en: "Google fell 1.06% and AI labs will tighten model-weight controls.", zh: "谷歌盘中跌1.06%，各实验室将收紧模型权重管控。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "SpaceX applied to build Lunarlink, a lunar communications network.", zh: "SpaceX申请建设名为Lunarlink的月球通信网络。" }, what_it_means: { en: "Space-based infrastructure is extending the AI-era capex frontier.", zh: "太空基建正把资本开支边界延伸至月地通信。" }, why_it_happened: { en: "Demand for resilient off-Earth links is rising with government contracts.", zh: "政府合同带动对高可靠地外链路的需求。" }, where_it_leads: { en: "Expect more spectrum and orbital-rights filings in 2027.", zh: "2027年频谱与轨道权申报有望增多。" } }
          ]
        },
        {
          id: "tc2", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "Samsung and SK Hynix are tightening NAND expansion, relying on node upgrades instead.", zh: "三星与SK海力士收紧NAND扩产，转向制程升级增加供应。" }, what_it_means: { en: "Memory discipline is an attempt to keep contract pricing from sliding.", zh: "存储厂控产意在守住合约价格。" }, why_it_happened: { en: "NAND contract prices are seen peaking in Q4 2026 and falling 0-5% in Q1.", zh: "市场预计NAND合约价四季度见顶，一季度环比跌0%至5%。" }, where_it_leads: { en: "Memory equities sold off, with Micron down over 4% and SK Hynix off 3%.", zh: "存储股走弱，美光跌超4%，SK海力士跌超3%。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Google and AMD are gaining share in AI accelerators, challenging Nvidia's dominance.", zh: "谷歌与AMD加速抢占AI加速器份额，挑战英伟达霸主地位。" }, what_it_means: { en: "In-house silicon and open alternatives are eroding single-vendor pricing power.", zh: "自研芯片与开放方案正削弱单一供应商定价权。" }, why_it_happened: { en: "Hyperscalers seek to cut inference cost and reduce supply concentration.", zh: "超大云厂商意在压低推理成本并分散供应。" }, where_it_leads: { en: "Nvidia fell 1.23% while the US chip index dropped 1.94%.", zh: "英伟达跌1.23%，美国芯片指数跌1.94%。" } }
          ]
        },
        {
          id: "tc3", source: "财联社",
          parts: [
            { type: "seg", text: { en: "Five US AI CEOs agreed to testify jointly before Congress on Feb 9, 2027.", zh: "马斯克、奥尔特曼等五大AI公司掌门人同意2月9日同台赴国会作证。" }, what_it_means: { en: "Federal AI oversight is moving from draft bills to direct executive scrutiny.", zh: "联邦AI监管正从立法草案转向企业高管直接问责。" }, why_it_happened: { en: "Democrats control both chambers and have made AI safety a priority.", zh: "民主党掌控两院并将AI安全列为优先事项。" }, where_it_leads: { en: "Hearing outcomes could shape model-release and compute-threshold rules.", zh: "听证结果或影响模型发布与算力门槛规则。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Michael Burry said the AI bubble has burst while warning that some stocks may still hit highs.", zh: "迈克尔·伯里称AI泡沫已破，但警告部分个股仍可能创新高。" }, what_it_means: { en: "Financing stress on Nvidia-linked builds could bring AI capex forward to a peak.", zh: "英伟达相关融资压力或令AI资本开支提前见顶。" }, why_it_happened: { en: "AI debt issuance reached US$687bn and hyperscaler free cash flow has collapsed.", zh: "AI相关发债达6870亿美元，超大云厂商自由现金流骤降。" }, where_it_leads: { en: "He sees shorting as too early even as bubble and new highs can coexist.", zh: "他认为做空尚早，泡沫破裂与股价新高可以并存。" } }
          ]
        }
      ] },
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        {
          id: "mc1", source: "Goldman Sachs",
          parts: [
            { type: "seg", text: { en: "Goldman says AI investment growth peaks in H1 2027, hitting markets harder than GDP.", zh: "高盛认为AI投资增速将于2027年上半年见顶，对市场冲击大于对经济影响。" }, what_it_means: { en: "AI drives 62% of S&P earnings growth but only 21% of US GDP growth.", zh: "AI贡献标普盈利增长的62%，却仅贡献美国GDP增长的21%。" }, why_it_happened: { en: "Valuations already price in productivity gains that have not yet materialised.", zh: "估值已提前计入尚未兑现的生产率提升。" }, where_it_leads: { en: "The bank keeps an S&P 500 target of 8,700 and favours hyperscalers at 19.7x.", zh: "维持标普8700点目标，看好19.7倍市盈率的超大云厂商。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Goldman expects 2027 US growth near 2% and core PCE easing to 2.4%.", zh: "高盛预计2027年美国增长约2%，核心PCE回落至2.4%。" }, what_it_means: { en: "One more January hike is followed by cuts from November as price shocks fade.", zh: "1月再加息一次后，随价格冲击消退自11月启动降息。" }, why_it_happened: { en: "Tariff, energy and AI-related price contributions each fade 30-40bp.", zh: "关税、能源与AI价格贡献各回落30至40基点。" }, where_it_leads: { en: "Recession probability is lifted to 20%, with 10-year yields seen at 4.60%.", zh: "衰退概率上调至20%，10年期美债收益率目标4.60%。" } }
          ]
        },
        {
          id: "mc2", source: "JPMorgan",
          parts: [
            { type: "seg", text: { en: "JPMorgan's 8,200 S&P 500 target needs three conditions to hold.", zh: "摩根大通标普8200点目标需三项条件同时成立。" }, what_it_means: { en: "Fed hikes stop at three, credit funds US$1.7tn capex, and semis deliver 60% of growth.", zh: "加息止步三次、信贷支撑1.7万亿美元开支、半导体贡献六成盈利。" }, why_it_happened: { en: "Hyperscaler free cash flow fell from US$264bn to US$77bn in twelve months.", zh: "超大云厂商自由现金流一年内由2640亿降至770亿美元。" }, where_it_leads: { en: "10-year yields above 5.5% would trigger sharp multiple compression.", zh: "10年期美债破5.5%将触发估值大幅压缩。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "The bank argues AI is workflow penetration rather than a capex cycle.", zh: "该行认为AI是智能向工作流渗透，而非单纯资本开支周期。" }, what_it_means: { en: "Real compute demand still exceeds current supply by multiples.", zh: "真实算力需求仍是当前供给的数倍。" }, why_it_happened: { en: "Deleveraging has extended rather than ended the AI supercycle.", zh: "去杠杆反而延长而非终结AI超级周期。" }, where_it_leads: { en: "Concentration risk stays extreme with Nvidia alone at 29% of index growth.", zh: "集中度风险极高，英伟达单家贡献指数增长的29%。" } }
          ]
        },
        {
          id: "mc3", source: "BlackRock",
          parts: [
            { type: "seg", text: { en: "BlackRock's 2027 outlook overweight US equities on AI adopters converting tech into margins.", zh: "贝莱德2027展望超配美股，押注AI采用端把技术转化为利润。" }, what_it_means: { en: "Broad adoption rather than infrastructure pledges is the validation test.", zh: "验证逻辑看采用端盈利扩散，而非资本开支承诺。" }, why_it_happened: { en: "October's selloff and de-leveraging improved the entry point.", zh: "10月回调与去杠杆提供了更有吸引力的买点。" }, where_it_leads: { en: "Only 26 S&P 500 adopters have shown financial gains so far.", zh: "目前仅26家标普成分股兑现财务改善，盈利需扩散。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Morgan Stanley's Mike Wilson sees hawkishness peaking and calls dips a buying chance.", zh: "摩根士丹利Wilson认为鹰派已达顶峰，回调是买入机会。" }, what_it_means: { en: "Market-implied 2027 EPS decline of 5% contrasts with the bank's 14% growth forecast.", zh: "市场隐含2027年EPS跌5%，与大摩预期增14%形成预期差。" }, why_it_happened: { en: "Two-year yields fell after the December hike and inflation pressure eased.", zh: "12月加息后2年期美债不升反降，通胀压力缓和。" }, where_it_leads: { en: "The bank sets an 8,700 base case and a 6,000 bear case for end-2027.", zh: "给出2027年底基准8700点、熊市6000点情景。" } }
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
            { type: "seg", text: { en: "Trump let the 2026 Export Controls Modernisation Act become law without signing it.", zh: "特朗普不签署芯片管制法案，但允许其自动生效。" }, what_it_means: { en: "Tighter advanced-AI-chip controls take effect on January 1 despite his objections.", zh: "更严AI芯片限制1月1日生效，尽管他本人反对。" }, why_it_happened: { en: "He called the bill harmful to US-China relations yet declined to veto it.", zh: "他称法案损害美中关系，却未动用否决权。" }, where_it_leads: { en: "Beijing's retaliation scope from rare earths to materials is the key watch.", zh: "中方从稀土到材料设备的反制范围成焦点。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "China's Foreign Ministry urged Washington to stop weaponising trade and technology.", zh: "外交部敦促美方停止将经贸科技问题武器化。" }, what_it_means: { en: "The six-month trade truce is under strain from the technology clause.", zh: "半年经贸休战因科技条款承压。" }, why_it_happened: { en: "US allies also objected to the bill's extraterritorial reach.", zh: "美国盟友亦反对法案的域外管辖。" }, where_it_leads: { en: "January could bring targeted controls on critical inputs.", zh: "1月或出台针对关键投入品的定向反制。" } }
          ]
        },
        {
          id: "cu2", source: "财联社",
          parts: [
            { type: "seg", text: { en: "The Pentagon removed CXMT from its list of Chinese military companies.", zh: "美国防部将长鑫存储移出中国军方企业名单。" }, what_it_means: { en: "A narrow commercial carve-out emerged alongside tighter statutory controls.", zh: "总体收紧之际出现局部商业豁免。" }, why_it_happened: { en: "Apple reportedly sought approval to buy memory chips from CXMT.", zh: "据报苹果申请从长鑫存储采购存储芯片。" }, where_it_leads: { en: "Licence discretion will decide how strictly the new law bites.", zh: "许可裁量决定新法实际执行力度。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "US curbs are redirecting Chinese AI capex toward domestic hardware and power.", zh: "美方管制倒逼中国AI资本开支转向国产硬件与电力。" }, what_it_means: { en: "The same budget now funds local chips, cooling and grid capacity.", zh: "同等预算转为国产芯片、散热与电网投入。" }, why_it_happened: { en: "Export restrictions raise the cost and uncertainty of imported accelerators.", zh: "出口限制抬高进口加速器成本与不确定性。" }, where_it_leads: { en: "Domestic semiconductor equipment and power chains benefit structurally.", zh: "国产半导体设备与电力链结构性受益。" } }
          ]
        }
      ] },
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        {
          id: "gp1", source: "新华社",
          parts: [
            { type: "seg", text: { en: "US forces struck Cuban military sites and Havana said it would not give up self-defence.", zh: "美军打击古巴军事设施，古巴称绝不放弃自卫权且武装部队全面战备。" }, what_it_means: { en: "A sudden hemispheric flashpoint lifted the dollar but failed to sustain bond demand.", zh: "突发西半球冲突推升美元，却未形成持续国债避险。" }, why_it_happened: { en: "Markets instead priced higher US defence spending and fiscal deficits.", zh: "市场转而定价国防开支增加与财政赤字扩大。" }, where_it_leads: { en: "The FAA extended flight restrictions over eastern Cuba through Dec 30.", zh: "美国联邦航空局将古巴东部空域限制延长至30日。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Oil fell despite the strike, with WTI settling down 1.20% at US$78.93.", zh: "油价逆势回落，WTI结算价跌1.20%报78.93美元。" }, what_it_means: { en: "Cuba is not a major producer, so supply fundamentals dominate.", zh: "古巴并非主要产油国，供需基本面主导定价。" }, why_it_happened: { en: "Brent slipped 0.87% to US$89.37 as Middle East shipping risk was already priced.", zh: "布油跌0.87%报89.37美元，中东航运风险已提前反映。" }, where_it_leads: { en: "Geopolitical premia are fading back toward 2027 surplus expectations.", zh: "地缘溢价正回归2027年供应过剩预期。" } }
          ]
        },
        {
          id: "gp2", source: "金十数据",
          parts: [
            { type: "seg", text: { en: "Shipping attacks continued near the Strait of Hormuz with Brent holding near US$90.", zh: "霍尔木兹海峡附近航运遇袭持续，布伦特维持90美元附近。" }, what_it_means: { en: "Energy shares outperform while crude requires proof of physical loss to spike.", zh: "能源股跑赢，但油价需实质断供证据才能冲高。" }, why_it_happened: { en: "Diplomatic channels have so far contained the most acute shipping risk.", zh: "外交渠道暂时压住最紧迫的航运风险。" }, where_it_leads: { en: "US-Iran talks remain the swing factor for 2027 oil pricing.", zh: "美伊谈判仍是2027年油价定价变量。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Russia and Ukraine are exchanging their final 1,400 prisoners on Dec 30-31.", zh: "俄乌双方最后1400名战俘于12月30日至31日在白俄罗斯交换释放。" }, what_it_means: { en: "The exchange offers a modest humanitarian de-escalation signal.", zh: "换俘释放温和的人道缓和信号。" }, why_it_happened: { en: "Both sides completed the final tranche under prior agreements.", zh: "双方依此前协议完成最后一批交换。" }, where_it_leads: { en: "European defence budgets remain supported regardless of tactical talks.", zh: "无论战术谈判进展，欧洲国防预算仍获支撑。" } }
          ]
        }
      ] },
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        {
          id: "io1", source: "央视新闻",
          parts: [
            { type: "seg", text: { en: "The UN Security Council convened emergency talks after the US strike on Cuba.", zh: "联合国安理会就美国打击古巴举行紧急讨论。" }, what_it_means: { en: "Multilateral pressure is building on Washington despite limited legal leverage.", zh: "尽管约束力有限，多边施压正在升温。" }, why_it_happened: { en: "Russia and China strongly condemned the military action.", zh: "俄罗斯与中国强烈谴责军事行动。" }, where_it_leads: { en: "Further diplomatic statements may calm escalation risks in early January.", zh: "后续外交表态或缓和1月初升级风险。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Dutch and EU leaders opposed the US chip bill as an infringement of autonomy.", zh: "荷兰与欧盟领导人反对美国芯片法案，指其损害政策自主。" }, what_it_means: { en: "Export-control coordination is fracturing along alliance lines.", zh: "出口管制协调在盟友间出现裂痕。" }, why_it_happened: { en: "European equipment makers face direct compliance costs from MATCH Act rules.", zh: "欧洲设备商需直接承担MATCH法案合规成本。" }, where_it_leads: { en: "Brussels may speed up its own semiconductor funding and capital-market union.", zh: "欧盟或加快半导体资金与资本市场联盟建设。" } }
          ]
        },
        {
          id: "io2", source: "环球市场播报",
          parts: [
            { type: "seg", text: { en: "Several governments urged citizens to store three days of food, water and cash.", zh: "加拿大、新西兰与英国等国敦促民众储备三天食品、饮水与应急现金。" }, what_it_means: { en: "Cyber risk is entering national civil-emergency planning.", zh: "网络风险正式进入民事应急规划。" }, why_it_happened: { en: "AI-assisted attacks threaten bank payments and interbank clearing.", zh: "AI辅助攻击威胁银行支付与跨行清算。" }, where_it_leads: { en: "Fedwire's US$5tn daily flow underscores systemic redundancy needs.", zh: "Fedwire日均5万亿美元流量凸显系统冗余必要性。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "The US and Iran agreed to pause mutual attacks ahead of Hormuz talks.", zh: "据报美伊同意在霍尔木兹海峡谈判前暂停互相攻击。" }, what_it_means: { en: "Diplomacy is containing the most acute energy-supply tail risk.", zh: "外交暂时控制住最紧迫的能源供应尾部风险。" }, why_it_happened: { en: "Both sides sought to avoid a wider confrontation over shipping.", zh: "双方避免航运冲突全面升级。" }, where_it_leads: { en: "A durable deal would remove a key 2027 oil upside risk.", zh: "持久协议将消除2027年油价上行风险之一。" } }
          ]
        }
      ] },
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        {
          id: "pr1", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "Five AI CEOs will face a US congressional hearing on Feb 9, 2027.", zh: "五大AI巨头CEO将于2027年2月9日出席美国国会听证会。" }, what_it_means: { en: "Regulatory risk shifts from abstract legislation to named executive accountability.", zh: "监管风险从抽象立法转向具名高管问责。" }, why_it_happened: { en: "Democrats took both chambers and prioritised AI safety oversight.", zh: "民主党重掌两院并将AI安全列为优先事项。" }, where_it_leads: { en: "Model-release rules and compute thresholds may emerge ahead of the hearing.", zh: "听证前或出台模型发布与算力门槛规则。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "France's fiscal strains and 2027 presidential race continue to weigh on CAC 40.", zh: "法国财政压力与2027年大选担忧继续压制CAC 40。" }, what_it_means: { en: "France remains the euro area's main political risk discount.", zh: "法国仍是欧元区主要政治风险折价来源。" }, why_it_happened: { en: "High public debt and a hacked finance ministry added to investor unease.", zh: "高企公共债务与财政部遭入侵加剧投资者不安。" }, where_it_leads: { en: "OAT-Bund spread volatility will stay elevated into the election.", zh: "选前法德利差波动难降。" } }
          ]
        },
        {
          id: "pr2", source: "财联社",
          parts: [
            { type: "seg", text: { en: "AI-driven cyberattacks hit banks in ten countries over the Christmas period.", zh: "圣诞前后全球10国银行密集曝出AI驱动的网络安全事件。" }, what_it_means: { en: "Financial-security spending is shifting from cost item to board-level necessity.", zh: "金融安全开支从成本项转为董事会级刚需。" }, why_it_happened: { en: "Attackers used AI to breach legacy ERP and fourth-party payment links cheaply.", zh: "黑客用AI低成本攻破老旧ERP与第四方支付链路。" }, where_it_leads: { en: "Order momentum, not token hype, will drive cybersecurity valuations.", zh: "网安行情需靠订单而非概念兑现。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Over 50 Chinese payment institutions saw bank-enterprise direct links compromised.", zh: "国内50余家支付机构银企直连端口遭AI黑客入侵。" }, what_it_means: { en: "Operational risk is now a measurable earnings factor for banks.", zh: "操作风险已成为银行可量化的盈利因素。" }, why_it_happened: { en: "Automated signature mechanisms bypassed manual review controls.", zh: "自动化签名机制绕过人工复核。" }, where_it_leads: { en: "Police have warned firms to audit bank-enterprise interfaces.", zh: "公安部已提示企业排查银企直联安全风险。" } }
          ]
        }
      ] },
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        {
          id: "fx1", source: "陆家嘴财经早餐",
          parts: [
            { type: "seg", text: { en: "The dollar index rose 0.35% to 106.80, near a 21-month high, as non-US currencies fell.", zh: "美元指数涨0.35%报106.80，逼近21个月高位，非美货币普跌。" }, what_it_means: { en: "Rate differentials and fiscal-risk repricing continue to favour the greenback.", zh: "利差与财政风险重定价继续支撑美元。" }, why_it_happened: { en: "10-year Treasury yields jumped 4.26bp to 5.066% after a weak auction.", zh: "国债标售遇冷推升10年期美债收益率4.26基点至5.066%。" }, where_it_leads: { en: "Today's Fed minutes could extend dollar strength if the tone stays hawkish.", zh: "若美联储纪要偏鹰，美元强势或延续。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "EUR/USD fell 0.41% to 1.0625 and GBP/USD dropped 0.34% to 1.2730.", zh: "欧元兑美元跌0.41%报1.0625，英镑兑美元跌0.34%报1.2730。" }, what_it_means: { en: "European currencies remain pinned by rate gaps and political discounts.", zh: "欧洲货币受制于利差与政治折价。" }, why_it_happened: { en: "Euro-area yields rose less than US yields, widening the rate differential.", zh: "欧债收益率升幅小于美债，利差走阔。" }, where_it_leads: { en: "Goldman sees EUR/USD rebounding to 1.15 only after the dollar's final leg up.", zh: "高盛预计美元最后一涨后欧元才有望回升至1.15。" } }
          ]
        },
        {
          id: "fx2", source: "高盛",
          parts: [
            { type: "seg", text: { en: "Goldman sees the dollar as an AI trade that reverses once capex expectations peak.", zh: "高盛将美元视作AI交易，资本开支预期见顶后或迎来拐点。" }, what_it_means: { en: "Trade-weighted dollar is about 13% overvalued and low hedge ratios add downside risk.", zh: "贸易加权美元高估约13%，低对冲比率加大下行风险。" }, why_it_happened: { en: "Foreign investors hold record US equities and bonds largely on unrealised gains.", zh: "外资持有创纪录美债美股，多为账面浮盈。" }, where_it_leads: { en: "A structural rise in hedge ratios alone could pressure the dollar in 2027.", zh: "仅对冲比率结构性上移便足以压制2027年美元。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "USD/JPY held at 162.7595 while offshore yuan strengthened 105 pips to 6.6717.", zh: "美元兑日元持平报162.7595，离岸人民币升105点报6.6717。" }, what_it_means: { en: "Yen remains the weakest G10 currency despite a sizable valuation gap.", zh: "尽管估值明显偏低，日元仍是G10最弱货币。" }, why_it_happened: { en: "Goldman expects three BOJ hikes to 2% by June 2027, above market pricing.", zh: "高盛预计日央行2027年6月前加息三次至2%，高于市场定价。" }, where_it_leads: { en: "Its USD/JPY path is 158 in three months and 150 in twelve.", zh: "高盛预测美元兑日元三个月158、十二个月150。" } }
          ]
        }
      ] }
  },
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,562.50", change: "+0.25%", up: true, points: [3548,3552,3551,3556,3555,3560,3562.5] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,317.81", change: "+0.42%", up: true, points: [10260,10272,10280,10288,10295,10305,10317.81] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,199.48", change: "+0.23%", up: true, points: [2186,2189,2191,2190,2194,2196,2199.48] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,496.09", change: "+0.50%", up: true, points: [22340,22380,22410,22460,22430,22470,22496.09] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,393.40", change: "-0.34%", up: false, points: [7428,7420,7415,7408,7410,7400,7393.4] },
      { name: { en: "Nasdaq Composite", zh: "纳斯达克综合" }, value: "24,936.33", change: "-0.61%", up: false, points: [25120,25080,25040,25010,24980,24960,24936.33] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "50,455.94", change: "-0.05%", up: false, points: [50510,50490,50500,50470,50480,50465,50455.94] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,686.33", change: "-0.22%", up: false, points: [2698,2695,2692,2690,2691,2688,2686.33] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "60,755.81", change: "+1.35%", up: true, points: [59947,60080,60190,60280,60390,60500,60755.81] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,238.44", change: "+1.93%", up: true, points: [5139,5160,5180,5195,5205,5218,5238.44] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "662.01", change: "+0.07%", up: true, points: [659.5,660,660.4,660.8,661.2,661.6,662.01] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "26,493.64", change: "+0.15%", up: true, points: [26420,26440,26435,26455,26460,26475,26493.64] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,945.47", change: "+0.07%", up: true, points: [10915,10925,10920,10930,10935,10938,10945.47] }
    ]
  },
  links: [
    { title: { en: "BlackRock Investment Institute: 2027 Global Outlook", zh: "贝莱德投资研究所：2027年全球展望" }, desc: { en: "Overweight US equities on AI adopters turning technology into margins.", zh: "超配美股，押注AI采用端盈利扩散。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/publications", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/publications" },
    { title: { en: "Goldman Sachs: 2027 Outlooks", zh: "高盛：2027年度展望" }, desc: { en: "AI growth peaking in H1 2027, US macro path, FX and credit spreads.", zh: "AI增速上半年见顶、美国宏观路径、汇率与信用利差。" }, link: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks", institution: "Goldman Sachs", has_pdf: true, pdf_url: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks" },
    { title: { en: "JPMorgan Research: Global Equity Outlook 2027", zh: "摩根大通研究：2027全球股市展望" }, desc: { en: "S&P 500 8,200 target, three conditions and hyperscaler cash-flow stress.", zh: "标普8200点目标、三大前提与云厂商现金流压力。" }, link: "https://www.jpmorgan.com/insights/research", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights/research" },
    { title: { en: "Morgan Stanley Ideas", zh: "摩根士丹利观点" }, desc: { en: "Mike Wilson on peak hawkishness, earnings gap and 2027 US equity scenarios.", zh: "Wilson论鹰派见顶、盈利预期差与2027美股情景。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas" },
    { title: { en: "UBS CIO Insights", zh: "瑞银首席投资官洞察" }, desc: { en: "2027 regional equity allocation and AI concentration hedges.", zh: "2027区域股票配置与AI集中度对冲。" }, link: "https://www.ubs.com/global/en/wealth-management/insights.html", institution: "UBS", has_pdf: false },
    { title: { en: "Citi GPS & Research", zh: "花旗全球视角与研究" }, desc: { en: "Thematic work on AI infrastructure financing and global capital flows.", zh: "AI基建融资与全球资本流动主题研究。" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: false },
    { title: { en: "Barclays Research", zh: "巴克莱研究" }, desc: { en: "2027 US equity targets and European credit outlook.", zh: "2027美股目标与欧洲信用展望。" }, link: "https://www.barclays.co.uk/investments/research/", institution: "Barclays", has_pdf: false },
    { title: { en: "Bernstein Research", zh: "伯恩斯坦研究" }, desc: { en: "Memory cycle timing, semiconductor margins and AI disillusionment scenarios.", zh: "存储周期时点、半导体毛利与AI幻灭情景。" }, link: "https://www.bernstein.com/", institution: "Bernstein", has_pdf: false },
    { title: { en: "Deutsche Bank News & Views", zh: "德意志银行观点" }, desc: { en: "FX hedging ratios, datacentre bottlenecks and 2027 market strategy.", zh: "外汇对冲比率、数据中心瓶颈与2027市场策略。" }, link: "https://www.db.com/news", institution: "Deutsche Bank", has_pdf: false },
    { title: { en: "HSBC News and Views", zh: "汇丰环球观点" }, desc: { en: "Asia macro, trade flows and 2027 investment themes.", zh: "亚洲宏观、贸易流向与2027投资主题。" }, link: "https://www.hsbc.com/news-and-views", institution: "HSBC", has_pdf: false },
    { title: { en: "Nomura Insights", zh: "野村洞察" }, desc: { en: "BoJ policy path, yen valuation and Asia rates strategy.", zh: "日央行路径、日元估值与亚洲利率策略。" }, link: "https://www.nomura.com/", institution: "Nomura", has_pdf: false },
    { title: { en: "Macquarie Insights", zh: "麦格理洞察" }, desc: { en: "Commodities, energy transition and Asia-Pacific equity themes.", zh: "大宗商品、能源转型与亚太股票主题。" }, link: "https://www.macquarie.com/au/en/insights.html", institution: "Macquarie", has_pdf: false },
    { title: { en: "CITIC Securities Research", zh: "中信证券研究" }, desc: { en: "China macro, 2027 demand policy and A-share strategy reports.", zh: "中国宏观、2027内需政策与A股策略研报。" }, link: "https://research.citics.com/", institution: "中信证券", has_pdf: true, pdf_url: "https://research.citics.com/" },
    { title: { en: "World Gold Council Research", zh: "世界黄金协会研究" }, desc: { en: "Central-bank gold demand and 2027 price scenarios.", zh: "央行购金需求与2027年金价情景。" }, link: "https://www.gold.org/goldhub/research", institution: "World Gold Council", has_pdf: true, pdf_url: "https://www.gold.org/goldhub/research" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "China Demand", zh: "中国内需" }, source: "中信证券", title: { en: "2027 China Macro Outlook", zh: "2027年中国宏观经济展望" }, view: { en: "Sees 2027 growth near 4.5% as the expanded trade-in scheme and loan interest subsidies support consumption and equipment upgrades.", zh: "预计2027年增速约4.5%，以旧换新扩围与贷款贴息支撑消费及设备更新。" }, implication: { en: "Position for gradual domestic repair rather than a credit-led surge.", zh: "按温和内需修复布局，勿押注信贷强刺激。" } },
      { id: "mv2", theme: { en: "A-share Strategy", zh: "A股策略" }, source: "中金公司", title: { en: "Steady Through Turbulence", zh: "激流稳渡：2027年A股展望" }, view: { en: "All-A earnings growth is seen slowing to about 5% in 2027, with CSI 300 at 13.6x and a 5.7% equity risk premium.", zh: "预计全A盈利增速回落至约5%，沪深300市盈率13.6倍、风险溢价5.7%。" }, implication: { en: "Keep a dividend-plus-prosperity barbell and lean on stabilisation flows.", zh: "维持红利加景气哑铃，借力稳市资金托底。" } },
      { id: "mv3", theme: { en: "US Macro", zh: "美国宏观" }, source: "高盛", title: { en: "2027 US Economic Ten Calls", zh: "高盛2027年美国经济十大判断" }, view: { en: "Forecasts roughly 2% growth, core PCE easing to 2.4%, one more January hike then November cuts, and 20% recession risk.", zh: "预计增长约2%、核心PCE降至2.4%，1月再加息后11月降息，衰退概率20%。" }, implication: { en: "Short-to-intermediate Treasuries offer carry with room for duration later.", zh: "中短久期美债兼具票息，久期可待数据转弱再加。" } },
      { id: "mv4", theme: { en: "Rate Peak", zh: "加息周期顶部" }, source: "摩根士丹利", title: { en: "US Equity Strategy: Hawkish Peak", zh: "美股策略：鹰派立场见顶" }, view: { en: "Mike Wilson argues December's hike did not lift two-year yields as inflation eased, signalling the policy peak is behind us.", zh: "Wilson认为12月加息后2年期美债不升反降，鹰派立场或已见顶。" }, implication: { en: "Use volatility to add quality growth; 2027 EPS growth of 14% versus -5% priced.", zh: "借波动增配优质成长，市场隐含EPS跌5%而大摩看增14%。" } },
      { id: "mv5", theme: { en: "Dollar Cycle", zh: "美元周期" }, source: "高盛", title: { en: "2027 Global FX Outlook", zh: "2027全球外汇展望" }, view: { en: "Calls the dollar an AI trade, about 13% overvalued on a trade-weighted basis, with a reversal once AI capex expectations peak.", zh: "称美元为AI交易，贸易加权高估约13%，AI资本开支见顶后反转。" }, implication: { en: "Avoid chasing dollar highs; use cheap options to hedge both tails.", zh: "勿追美元高位，用低价期权对冲双向尾部风险。" } },
      { id: "mv6", theme: { en: "AI & Credit", zh: "AI与信用" }, source: "贝莱德", title: { en: "2027 Global Outlook", zh: "2027年全球展望" }, view: { en: "Overweights US equities on AI adopters, noting only 26 S&P 500 firms have shown financial gains so far.", zh: "超配美股并押注AI采用端，目前仅26家标普公司兑现财务改善。" }, implication: { en: "Prefer broad adopter exposure over debt-funded infrastructure names.", zh: "偏好宽基采用者，回避依赖债务融资的基建标的。" } },
      { id: "mv7", theme: { en: "Euro Area", zh: "欧元区" }, source: "德意志银行", title: { en: "European Outlook: Growth and Spreads", zh: "欧洲展望：增长与利差" }, view: { en: "With 2027 euro-area growth seen at 1.4% and inflation at 3.7%, fiscal dispersion keeps French and Italian spreads sensitive.", zh: "2027年欧元区增长1.4%、通胀3.7%，财政分化令法意利差敏感。" }, implication: { en: "Stay selective in peripheral duration and favour bank and energy equities.", zh: "外围久期精选，偏向银行与能源股。" } },
      { id: "mv8", theme: { en: "Japan Rates", zh: "日本利率" }, source: "野村", title: { en: "BoJ Policy and Yen Strategy", zh: "日本央行政策与日元策略" }, view: { en: "Expects gradual BoJ normalisation to contain imported inflation, with yen weakness near 163 raising official intervention risk.", zh: "预计日央行渐进正常化以压制输入通胀，日元近163加大干预风险。" }, implication: { en: "Yen carry remains attractive but needs stop-loss discipline around 165.", zh: "日元套息仍有收益，但须在165附近设止损。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "Memory Cycle", zh: "存储芯片" }, source: "摩根大通", title: { en: "Global Memory Outlook", zh: "全球存储市场展望" }, view: { en: "Keeps overweight on tight HBM supply through 2028, even as NAND contract prices peak in Q4 2026 and dip 0-5% in Q1.", zh: "维持增持，HBM紧至2028，但NAND合约价四季度见顶、一季度跌0%至5%。" } },
      { id: "iv2", theme: { en: "Semiconductor Equipment", zh: "半导体设备" }, source: "高盛", title: { en: "2027 Semiconductor Outlook", zh: "2027年半导体行业展望" }, view: { en: "AI fab equipment spending grows about 40% with etch and deposition leading, while MATCH Act rules add compliance drag on ASML.", zh: "设备开支增约40%，刻蚀与薄膜领先；MATCH法案拖累阿斯麦合规。" } },
      { id: "iv3", theme: { en: "AI Credit", zh: "AI债务链" }, source: "伯恩斯坦", title: { en: "AI Financing and Bubble Risk", zh: "AI融资与泡沫风险" }, view: { en: "Warns AI-related debt issuance of US$687bn raises refinancing risk, with hyperscaler CDS widening and 2028 private-credit maturities crowded.", zh: "6870亿美元AI发债抬升再融资风险，云厂商CDS走阔、2028私募债集中到期。" } },
      { id: "iv4", theme: { en: "Cybersecurity", zh: "网络安全" }, source: "东方证券", title: { en: "AI-Driven Cyber Risk", zh: "AI驱动的网络安全风险" }, view: { en: "Google model-code theft and breaches at 50-plus Chinese payment firms make security budgets a necessity across banking and AI labs.", zh: "谷歌模型代码被窃与50余家支付机构遇袭，推动银行与AI实验室安全刚需。" } },
      { id: "iv5", theme: { en: "Optical & PCB", zh: "光通信与PCB" }, source: "天风证券", title: { en: "2027 AI Computing Chain Outlook", zh: "2027算力产业链展望" }, view: { en: "Optical modules stay undersupplied in 2027 and silicon photonics penetration rises, supporting Hong Kong-listed component leaders.", zh: "2027年光模块供不应求，硅光渗透提升，支撑港股光通信与PCB龙头。" } },
      { id: "iv6", theme: { en: "Energy & Defence", zh: "能源与国防" }, source: "麦格理", title: { en: "Commodities and European Equities", zh: "大宗商品与欧洲股票" }, view: { en: "Brent near US$90 and elevated European defence budgets keep energy and defence among the most resilient 2027 earnings pockets.", zh: "布油近90美元与欧洲国防高开支，令能源和国防成为2027年盈利韧性板块。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Thin year-end liquidity makes the December 31 Fed minutes, Chicago PMI and remaining Treasury supply the immediate tone-setters. With the 10-year yield at 5.066% and the dollar at 106.80, richly valued AI equities stay vulnerable to any hawkish surprise.", zh: "年末流动性偏薄，12月31日美联储纪要、芝加哥PMI与国债供给将定调年初行情。10年期美债5.066%、美元106.80之下，鹰派意外仍将压制高估值AI股。" },
      { en: "In China, the 2027 trade-in scheme, interest subsidies and SASAC stabilisation mechanism support domestic demand and A-share flows, while US chip curbs favour self-sufficiency. Watch January insurance inflows and Hong Kong's offshore rate relief.", zh: "国内2027年以旧换新、贷款贴息与央企稳市机制托底内需和A股，美方芯片管制利好自主可控。关注1月保险资金入市与港股离岸利率缓和。" }
    ]
  }
};
