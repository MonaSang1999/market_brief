const BRIEF_DATA = {
  date: { en: "December 28, 2026", zh: "2026年12月28日" },
  headline: {
    en: "Trump balks at chip bill; markets eye Fed minutes and $183bn Treasury supply",
    zh: "特朗普拒签芯片管制法案，市场聚焦美联储纪要与1830亿美元美债拍卖"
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
        investment_advice: { en: "Overweight dividend banks and insurers; policy put limits downside.", zh: "超配高股息银行与保险，稳市政策托底限制下行空间。" },
        parts: [
          { type: "seg", text: { en: "CSRC held talks with PBOC, SASAC and NFRA on bolstering market stabilization.", zh: "证监会与央行、国资委、金融监管总局就完善稳市机制交流。" }, what_it_means: { en: "A cross-agency policy put is taking shape for equities.", zh: "跨部门稳市合力成型，为股市构筑政策底。" }, why_it_happened: { en: "A-shares fell for a second week as year-end flows stayed thin.", zh: "年末增量资金不足，A股连续两周调整。" }, where_it_leads: { en: "Better use of Central Huijin's quasi-stabilization fund and insurer inflows.", zh: "优化汇金类平准基金功能，推动险资年金入市。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Regulators pledged incremental policies and long-cycle investment assessment.", zh: "监管层谋划增量政策，落实长周期考核壮大中长期资金。" }, what_it_means: { en: "State-backed buying is becoming institutional rather than ad hoc.", zh: "稳市资金趋于制度化，而非临时救市。" }, why_it_happened: { en: "Broad-base ETF inflows topped RMB 1 trillion since late September.", zh: "9月底以来宽基ETF净流入正式突破万亿元。" }, where_it_leads: { en: "SOE dividend and buyback mandates may underpin index floors.", zh: "国企分红回购加码，有望夯实指数底部。" } }
        ]
      },
      {
        id: "cn2", category: "capital_market", source: "金融界",
        investment_advice: { en: "Use CSI 300 ETF dips to build core exposure; flows provide support.", zh: "逢低借沪深300ETF布局核心仓位，资金流入提供支撑。" },
        parts: [
          { type: "seg", text: { en: "CSI 300 ETFs drew RMB 373.8bn of net buying over the past three months.", zh: "沪深300ETF近3月净买入3738亿元，居全市场首位。" }, what_it_means: { en: "Stabilization money is concentrating in broad, low-fee index vehicles.", zh: "稳市资金集中流向低费率大盘宽基产品。" }, why_it_happened: { en: "Authorities need a liquid, transparent channel to inject liquidity.", zh: "监管需要流动性强、透明度高的注资通道。" }, where_it_leads: { en: "Large-cap value may keep outperforming speculative small caps.", zh: "大盘价值或继续跑赢高波动小盘题材。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "China Merchants Bank ETF alone took in RMB 56.8bn over the period.", zh: "低费率沪深300ETF华夏同期净流入达567.78亿元。" }, what_it_means: { en: "Passive demand is reshaping the marginal pricing of blue chips.", zh: "被动资金正重塑蓝筹股的边际定价。" }, why_it_happened: { en: "Retail and institutional investors rotated out of crowded AI trades.", zh: "资金自拥挤的AI题材转向确定性资产。" }, where_it_leads: { en: "ETF-driven flows could blunt index drawdowns into year-end.", zh: "ETF增量买盘或缓和年末指数回撤。" } }
        ]
      },
      {
        id: "cn3", category: "capital_market", source: "21世纪经济报道",
        investment_advice: { en: "Track A+H listings with strong cornerstone books for pricing upside.", zh: "关注基石认购扎实的A+H新股定价机会。" },
        parts: [
          { type: "seg", text: { en: "Hong Kong has seen 134 IPOs raising HK$411.2bn this year, up over 40%.", zh: "年内134家公司完成港股IPO，募资4112亿港元同比增超40%。" }, what_it_means: { en: "A five-year fundraising high is re-pricing Chinese assets globally.", zh: "五年新高募资正重估中国资产的全球定价。" }, why_it_happened: { en: "A+H pipelines and HK's role as an offshore funding hub expanded.", zh: "A+H密集推进，中国香港离岸融资功能增强。" }, where_it_leads: { en: "More hard-tech firms gain offshore capital before profitability.", zh: "更多未盈利硬科技企业获得境外融资通道。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Cornerstone subscriptions hit HK$164.6bn, half from offshore long-only funds.", zh: "基石认购1646亿港元占募资39.7%，境外资金占一半。" }, what_it_means: { en: "Global long-term capital is setting H-share valuations.", zh: "国际长钱开始主导H股定价坐标。" }, why_it_happened: { en: "BlackRock, Fidelity, Temasek and GIC joined cornerstone books.", zh: "贝莱德、富达、淡马锡与GIC频繁现身基石名单。" }, where_it_leads: { en: "Six-month lock-up expiries will test the durability of this bid.", zh: "六个月解禁潮将检验长钱承接成色。" } }
        ]
      },
      {
        id: "cn4", category: "stock", source: "财联社",
        investment_advice: { en: "Stay defensive until turnover recovers above RMB 1.35tn.", zh: "成交额重返1.35万亿前维持防御，不盲目抄底高位题材。" },
        parts: [
          { type: "seg", text: { en: "Shanghai Composite fell 0.73% to 3,557.74; ChiNext dropped 2.18%.", zh: "沪指收跌0.73%报3557.74点，创业板指跌2.18%。" }, what_it_means: { en: "Tech-heavy indices absorbed the brunt of the year-end de-risking.", zh: "年末去风险压力集中释放在科技成长板块。" }, why_it_happened: { en: "Turnover of RMB 1.23tn met over 4,700 decliners and near 90 limit-downs.", zh: "成交1.23万亿元，超4700股下跌、近百股跌停。" }, where_it_leads: { en: "Watch 3,530 support and whether volume confirms a rebound.", zh: "关注3530点支撑与反弹能否放量确认。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Banks, insurers and rare earths gained while AI hardware and robotics led losses.", zh: "银行保险与稀土逆势走强，AI硬件及机器人领跌。" }, what_it_means: { en: "Funds are rotating from high-multiple themes into dividend certainty.", zh: "资金自高估值题材撤向确定性红利资产。" }, why_it_happened: { en: "Chip export-control uncertainty and margin calls hit crowded trades.", zh: "芯片管制不确定性与年末兑现冲击拥挤交易。" }, where_it_leads: { en: "Style divergence is likely to persist into early 2027.", zh: "红利与成长的跷跷板料延续至2027年初。" } }
        ]
      },
      {
        id: "cn5", category: "stock", source: "证券时报",
        investment_advice: { en: "Favor cash-generative dividend names; avoid unprofitable AI concept stocks.", zh: "偏好现金流稳健的红利品种，规避亏损AI概念股。" },
        parts: [
          { type: "seg", text: { en: "Zhongji Innolight hit a new year-to-date low as optical modules sold off.", zh: "中际旭创再创年内新低，光通信与半导体设备大幅调整。" }, what_it_means: { en: "The AI hardware supply chain is being re-rated on export risk.", zh: "出口风险正触发AI硬件产业链估值重定价。" }, why_it_happened: { en: "US chip legislation and slowing capex growth dented order visibility.", zh: "美芯片法案与资本开支增速放缓压低订单能见度。" }, where_it_leads: { en: "Domestic compute and AI applications may attract rotation next.", zh: "资金下一步或转向国产算力与AI应用端。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Insurance, banking and rare-earth magnet stocks held firm.", zh: "保险、银行与稀土永磁板块逆势护盘。" }, what_it_means: { en: "Defensive cash yields are winning over thematic beta.", zh: "确定性股息收益跑赢题材贝塔。" }, why_it_happened: { en: "Year-end fund window-dressing favours low-valuation sectors.", zh: "年末基金排名与结算偏好低估值板块。" }, where_it_leads: { en: "Dividend support may cap downside while growth searches for a floor.", zh: "红利护盘或限制指数跌幅，成长仍需筑底。" } }
        ]
      },
      {
        id: "cn6", category: "stock", source: "华尔街见闻",
        investment_advice: { en: "Treat first-day pops as sentiment markers, not entry signals.", zh: "首日暴涨只作情绪观察，不宜追高介入。" },
        parts: [
          { type: "seg", text: { en: "Silicon photonics chipmaker Xihe Technology rose 197% on its STAR debut.", zh: "硅光芯片龙头羲禾科技登陆科创板首日收涨197%。" }, what_it_means: { en: "Investors still pay a premium for scarce domestic optical hardware.", zh: "稀缺国产硅光硬件仍获高溢价追捧。" }, why_it_happened: { en: "Nine-month revenue jumped 286% to RMB 1.18bn with RMB 4.53bn backlog.", zh: "前三季营收11.77亿元增286%，在手订单45.25亿元。" }, where_it_leads: { en: "New-chip listings may rekindle appetite for domestic substitution.", zh: "新股赚钱效应或重燃国产替代主线热情。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Market cap topped RMB 41.9bn on an RMB 88.70 IPO price.", zh: "开盘322元较发行价88.70元涨263%，市值破419亿元。" }, what_it_means: { en: "Primary-market valuations have outrun near-term earnings.", zh: "一级市场定价已明显透支短期业绩。" }, why_it_happened: { en: "Guojin Securities initiated coverage with a Buy rating.", zh: "国金证券首次覆盖给予买入评级助推情绪。" }, where_it_leads: { en: "Lock-up unlocks and order delivery will test the valuation.", zh: "解禁与订单交付将检验高估值成色。" } }
        ]
      },
      {
        id: "cn7", category: "macro", source: "国家统计局",
        parts: [
          { type: "seg", text: { en: "Industrial profits rose 14.8% YoY in Jan-Nov; electronics doubled.", zh: "1—11月规上工业企业利润同比增14.8%，电子行业增一倍。" }, what_it_means: { en: "High-tech manufacturing is carrying corporate earnings.", zh: "高技术制造成为工业利润主要支撑。" }, why_it_happened: { en: "High-tech and equipment manufacturing profits grew 51.3% and 18.8%.", zh: "高技术制造业与装备制造业利润分别增51.3%、18.8%。" }, where_it_leads: { en: "Earnings recovery may support 2027 index valuations.", zh: "盈利修复有望为2027年指数估值提供支撑。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "November alone posted 4.9% profit growth, a slower pace.", zh: "11月单月利润同比增4.9%，增速有所放缓。" }, what_it_means: { en: "The recovery is uneven across sectors and months.", zh: "修复节奏在行业与月度间并不均衡。" }, why_it_happened: { en: "Non-ferrous metals and chemicals stayed strong while demand softened.", zh: "有色与化工较快增长，终端需求边际走弱。" }, where_it_leads: { en: "Policymakers may lean on fiscal support to steady momentum.", zh: "政策端或加码财政支持以稳住增长动能。" } }
        ]
      },
      {
        id: "cn8", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "PBOC drained RMB 200bn via MLF and RMB 40.5bn via reverse repos.", zh: "央行当日MLF净回笼2000亿元，隔夜逆回购净回笼405亿元。" }, what_it_means: { en: "Year-end liquidity is tighter despite a loose policy stance.", zh: "政策虽宽松，年末资金面仍阶段性偏紧。" }, why_it_happened: { en: "Holiday settlement and bank balance-sheet windows raised cash demand.", zh: "跨年结算与银行考核窗口推高资金需求。" }, where_it_leads: { en: "Short rates may stay elevated until January reserve cuts.", zh: "短端利率或维持高位直至降准落地。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Overnight Shibor hovered near 1.24%, 3-month at 1.38%.", zh: "隔夜Shibor报1.238%，3个月期报1.379%。" }, what_it_means: { en: "Money-market pricing remains orderly, not stressed.", zh: "货币市场定价平稳，尚未出现流动性紧张。" }, why_it_happened: { en: "PBOC signalled ample liquidity via multiple policy tools.", zh: "央行表态综合运用多种工具保持流动性充裕。" }, where_it_leads: { en: "Bond trading may calm after the regulator's warning.", zh: "监管警示后债市非理性交易或降温。" } }
        ]
      },
      {
        id: "cn9", category: "macro", source: "新华社",
        parts: [
          { type: "seg", text: { en: "National fiscal work conference pledged a more proactive 2027 stance.", zh: "全国财政工作会议明确2027年财政政策更加积极有效。" }, what_it_means: { en: "Fiscal expansion stays the main growth anchor next year.", zh: "财政扩张仍是明年稳增长主要抓手。" }, why_it_happened: { en: "Authorities aim to offset softening external demand and property drag.", zh: "外需与地产拖累下需以财政托举内需。" }, where_it_leads: { en: "Infrastructure and consumption subsidies may broaden.", zh: "基建投资与消费补贴力度有望加码。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Officials vowed to complete local-debt resolution and focus bond proceeds.", zh: "合理分配新增地方债限额，坚决完成化债任务。" }, what_it_means: { en: "Debt swaps cap credit risk while leaving room for new spending.", zh: "化债缓释信用风险，同时保留新增支出空间。" }, why_it_happened: { en: "Hidden liabilities still weigh on local government financing.", zh: "地方隐性债务仍制约财政扩张能力。" }, where_it_leads: { en: "Urban renewal and 「good housing」 standards may benefit.", zh: "城市更新与好房子标准建设有望受益。" } }
        ]
      },
      {
        id: "cn10", category: "policy", source: "中国人民银行",
        parts: [
          { type: "seg", text: { en: "PBOC Q4 council kept a moderately loose stance and named reserve ratios.", zh: "央行四季度例会继续适度宽松，罕见专门点名存款准备金率。" }, what_it_means: { en: "An RRR cut is back on the table for 2027.", zh: "降准重新进入政策工具箱视野。" }, why_it_happened: { en: "Credit growth must match nominal GDP and price targets.", zh: "社融与货币供应需匹配经济增长和价格目标。" }, where_it_leads: { en: "Banks and property credit may see cheaper funding ahead.", zh: "银行与实体融资成本有望进一步下行。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "It flagged 「irrational bond trading」 and market stabilization for the first time.", zh: "首次点出债市非理性交易，并首次写入稳市机制。" }, what_it_means: { en: "Beijing wants stable bond yields and equity floors simultaneously.", zh: "政策同步约束债市波动并托举股市。" }, why_it_happened: { en: "Long-bond yields had moved sharply despite weak data.", zh: "基本面偏弱下长债收益率波动加大。" }, where_it_leads: { en: "Bond volatility may fall while equity support improves.", zh: "债市波动或收敛，股市流动性保障增强。" } }
        ]
      },
      {
        id: "cn11", category: "policy", source: "工信部",
        parts: [
          { type: "seg", text: { en: "MIIT will curb disorderly competition and control solar and lithium capacity.", zh: "工信部部署整治无序非理性竞争，做好光伏、锂电池产能调控。" }, what_it_means: { en: "Supply-side discipline is returning to oversupplied industries.", zh: "供给侧约束重返产能过剩行业。" }, why_it_happened: { en: "Price wars have compressed margins across new-energy chains.", zh: "内卷式价格战持续挤压新能源产业链利润。" }, where_it_leads: { en: "Margins at leading panel and battery makers may stabilize.", zh: "头部光伏与电池企业盈利有望企稳。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "It also pledged 6G R&D, hyperscale compute clusters and AI consumer devices.", zh: "加快推进6G创新，建设超大规模智算集群与AI终端消费应用。" }, what_it_means: { en: "Industrial policy is shifting from hardware build-out to adoption.", zh: "产业政策重心从建算力转向用算力。" }, why_it_happened: { en: "Token demand and intelligent devices are scaling rapidly.", zh: "Token调用与智能终端需求快速放量。" }, where_it_leads: { en: "Domestic compute, 6G and silver-economy products get policy tailwinds.", zh: "国产算力、6G与银发消费获政策催化。" } }
        ]
      },
      {
        id: "cn12", category: "policy", source: "证监会",
        parts: [
          { type: "seg", text: { en: "CSRC proposed dynamic exit rules for inflated credit ratings.", zh: "证监会拟出台评级机构监管新规，虚高评级可注销备案。" }, what_it_means: { en: "Bond rating credibility is being tightened.", zh: "信用评级约束力与区分度将提升。" }, why_it_happened: { en: "Some ratings failed to flag credit risks in time.", zh: "部分评级未及时揭示信用风险。" }, where_it_leads: { en: "Weak credits may face sharper repricing and wider spreads.", zh: "弱资质主体信用利差或走阔。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "A draft financial law enters its third NPC standing committee reading.", zh: "金融法草案提请全国人大常委会三审。" }, what_it_means: { en: "Investor protection is being elevated to statute.", zh: "金融消费者与投资者保护上升至法律层面。" }, why_it_happened: { en: "Regulators want clearer accountability across financial sectors.", zh: "监管拟强化跨金融领域责任边界。" }, where_it_leads: { en: "Compliance costs rise while market integrity improves.", zh: "合规成本上升，市场透明度改善。" } }
        ]
      }
    ] },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      {
        id: "as1", category: "capital_market", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Chipmaker Xintianxia seeks up to HK$709m in a Hong Kong IPO.", zh: "芯天下启动港股招股，最高募资7.09亿港元。" }, what_it_means: { en: "Memory supply-chain firms are tapping offshore equity.", zh: "存储产业链企业加速赴港融资。" }, why_it_happened: { en: "Investor appetite for scarce domestic semiconductor names stays firm.", zh: "稀缺国产半导体标的仍受资金追捧。" }, where_it_leads: { en: "Four new listings are set to debut on December 30.", zh: "芯天下等四只新股料于12月30日挂牌。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Memory producer Jingcun Technology jumped 43.6% on its HK debut.", zh: "晶存科技港股首日收涨43.58%，公开发售获714倍认购。" }, what_it_means: { en: "Primary demand far exceeds secondary-market risk appetite.", zh: "一级打新热度显著强于二级市场风险偏好。" }, why_it_happened: { en: "Cornerstone investors included Qianhai International and GaoTeng.", zh: "前海国际、高腾国际等基石投资者捧场。" }, where_it_leads: { en: "Strong bookbuilding may keep the IPO pipeline active.", zh: "强劲簿记或维持港股新股发行节奏。" } }
        ]
      },
      {
        id: "as2", category: "capital_market", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "SoftBank indefinitely postponed the SB Energy IPO.", zh: "软银据称无限期暂停SB Energy的IPO计划。" }, what_it_means: { en: "Funding risk is rising for the $500bn Stargate data-center project.", zh: "5000亿美元星际之门项目资金链承压。" }, why_it_happened: { en: "Half of Nvidia's $3bn investment and a $3bn credit line hinge on the listing.", zh: "英伟达30亿美元投资半数及信贷额度须与IPO同步。" }, where_it_leads: { en: "2027 lease-financing milestones will test SoftBank's balance sheet.", zh: "2027年租约融资节点考验软银资金实力。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The Ohio site plans 8GW of capacity leased wholly to OpenAI.", zh: "俄亥俄项目规划8吉瓦算力，全部租予OpenAI。" }, what_it_means: { en: "AI infrastructure is now a credit story, not just a capex story.", zh: "AI基建已从资本开支故事转为信用融资故事。" }, why_it_happened: { en: "Public-market windows have narrowed for capital-intensive vehicles.", zh: "重资产载体公开融资窗口收窄。" }, where_it_leads: { en: "Private credit and strategic co-investment may fill the gap.", zh: "私募信贷与战略共投或补上资金缺口。" } }
        ]
      },
      {
        id: "as3", category: "capital_market", source: "财联社",
        parts: [
          { type: "seg", text: { en: "BYD plans to increase its Horizon Robotics stake by up to HK$780m.", zh: "比亚迪拟以股份认购加认股权证增持地平线，涉资约7.8亿港元。" }, what_it_means: { en: "Autos and autonomous-driving chips are forging deeper equity ties.", zh: "车企与智驾芯片商绑定进一步加深。" }, why_it_happened: { en: "The two firms signed a broad strategic cooperation pact.", zh: "双方签署覆盖研发与供应链的全方位战略合作。" }, where_it_leads: { en: "Subscribed shares carry a one-year lock-up, signalling commitment.", zh: "认购股份一年禁售，显示长期绑定意图。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Cooperation extends into embodied intelligence and vehicle-grade chips.", zh: "合作拓展至具身智能与前沿车规级半导体领域。" }, what_it_means: { en: "ADAS suppliers are positioning beyond passenger cars.", zh: "智驾供应商正把能力外延至机器人场景。" }, why_it_happened: { en: "Horizon seeks scale to compete with in-house auto silicon.", zh: "地平线需规模效应对抗车企自研芯片。" }, where_it_leads: { en: "Consolidation among mid-tier ADAS vendors is likely.", zh: "中腰部智驾供应商整合料加速。" } }
        ]
      },
      {
        id: "as4", category: "stock", source: "财联社",
        parts: [
          { type: "seg", text: { en: "KOSPI opened 1.4% lower at 5,173.20 on Monday.", zh: "韩国KOSPI指数开盘跌1.4%报5173.20点。" }, what_it_means: { en: "Korea remains the most policy-sensitive equity market in Asia.", zh: "韩国股市仍是亚太对美政策最敏感的市场。" }, why_it_happened: { en: "Chip export-control headlines hit SK Hynix and Samsung Electronics.", zh: "芯片出口管制消息冲击SK海力士与三星电子。" }, where_it_leads: { en: "Foreign flows may stay negative until the bill's fate is clear.", zh: "法案落地明朗前外资或维持净流出。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Foreign investors sold a net KRW 62.6tn of the two chip giants since July.", zh: "7月至12月11日外资净卖出两家公司约62.62万亿韩元。" }, what_it_means: { en: "Their combined KOSPI weight fell from 57.1% to 44.6%.", zh: "两家公司合计市值占KOSPI比重由57.1%降至44.6%。" }, why_it_happened: { en: "Investors price in a 2027 memory price peak.", zh: "市场提前交易2027年存储价格见顶。" }, where_it_leads: { en: "Index breadth may improve if memory weights keep shrinking.", zh: "存储权重下降反而利于指数广度改善。" } }
        ]
      },
      {
        id: "as5", category: "stock", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Nikkei 225 opened 0.24% lower at 60,102.01.", zh: "日经225指数低开0.24%报60102.01点。" }, what_it_means: { en: "Japanese equities are pause-mode ahead of BOJ guidance.", zh: "日本股市在央行指引前进入观望。" }, why_it_happened: { en: "The index fell 0.61% on December 25 after tech weakness.", zh: "12月25日受科技股拖累收跌0.61%。" }, where_it_leads: { en: "Rate-sensitive banks and exporters will drive direction.", zh: "利率敏感的银行与出口股将决定方向。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "TOPIX closed at 3,925.33, up 0.66% in the prior session.", zh: "东证指数前一交易日收报3925.33点涨0.66%。" }, what_it_means: { en: "Domestic cyclicals are holding up better than AI names.", zh: "内需与周期股表现强于AI相关标的。" }, why_it_happened: { en: "Tokyo inflation reinforced expectations of gradual BOJ tightening.", zh: "东京通胀强化日本央行渐进加息预期。" }, where_it_leads: { en: "A January BOJ hold with hawkish projections may support the yen.", zh: "1月按兵不动但预测偏鹰或支撑日元。" } }
        ]
      },
      {
        id: "as6", category: "stock", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "SK Hynix began mass production of 8-layer 32GB HBM4E.", zh: "SK海力士完成HBM4E开发并量产8层32GB版本。" }, what_it_means: { en: "It has seized an early lead in the next AI-memory generation.", zh: "公司在下一代AI存储竞赛中抢跑。" }, why_it_happened: { en: "Pin speed exceeds 16Gbps with over 20% better energy efficiency.", zh: "单引脚速度超16Gbps，能效提升逾20%。" }, where_it_leads: { en: "Samsung aims to match SK Hynix HBM shipments next year.", zh: "三星料明年HBM出货量与其相当。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Volumes hinge on Nvidia's Vera Rubin Ultra platform timing.", zh: "大规模出货取决于英伟达Vera Rubin Ultra平台进度。" }, what_it_means: { en: "Memory upside is now tied to one customer's roadmap.", zh: "存储增量高度绑定单一客户产品节奏。" }, why_it_happened: { en: "Ramp-up may not start before H2 2027 at the earliest.", zh: "最快或于2027年下半年启动。" }, where_it_leads: { en: "HBM pricing power stays intact through 2027.", zh: "HBM定价权料贯穿2027年。" } }
        ]
      },
      {
        id: "as7", category: "macro", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "Tokyo core CPI accelerated to 3.1%, an 18-month high.", zh: "东京12月核心CPI升至3.1%，创一年半新高。" }, what_it_means: { en: "Inflation persistence strengthens the case for BOJ normalization.", zh: "通胀黏性强化日本央行政策正常化逻辑。" }, why_it_happened: { en: "Electricity prices jumped 11.6% alongside higher lodging costs.", zh: "电价飙升11.6%叠加住宿成本上行。" }, where_it_leads: { en: "BOJ quarterly projections may hint at a March hike.", zh: "季度预测或为明年3月底前加息提供线索。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Dual-core CPI rose to 2.6%, slightly below the 3.2% forecast.", zh: "双核心CPI升至2.6%，略低于预期3.2%。" }, what_it_means: { en: "Underlying demand inflation is firm but not overheating.", zh: "内生通胀稳固但未至失控。" }, why_it_happened: { en: "Energy, not wages, remains the main near-term driver.", zh: "短期推力仍以能源为主而非工资。" }, where_it_leads: { en: "Markets still expect a BOJ hold at the January meeting.", zh: "市场普遍预计1月会议按兵不动。" } }
        ]
      },
      {
        id: "as8", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Japan November retail sales grew 2.2% YoY versus 2.5% expected.", zh: "日本11月零售额同比增2.2%，低于预期2.5%。" }, what_it_means: { en: "Consumption is recovering too slowly to rush rate hikes.", zh: "消费复苏偏慢，制约央行急于加息。" }, why_it_happened: { en: "Real purchasing power is squeezed by food and power costs.", zh: "食品与电价上涨挤压实际购买力。" }, where_it_leads: { en: "A BOJ official urged waiting for stronger consumption.", zh: "央行委员主张等消费复苏再考虑加息。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Industrial output rose 4.8% YoY, short of the 5.6% estimate.", zh: "工业产值同比增4.8%，低于预估5.6%。" }, what_it_means: { en: "Factory momentum is moderating after a strong autumn.", zh: "制造业动能较秋季高位放缓。" }, why_it_happened: { en: "Export-order uncertainty clouded electronics production.", zh: "出口订单不确定性扰动电子生产。" }, where_it_leads: { en: "One committee member flagged flexibility including rate cuts.", zh: "一名委员称动能转变时须灵活应对包括降息。" } }
        ]
      },
      {
        id: "as9", category: "macro", source: "IDC",
        parts: [
          { type: "seg", text: { en: "China's AI cloud market reached RMB 61bn in H1, up 123% YoY.", zh: "上半年中国AI云市场规模609.7亿元，同比大增123%。" }, what_it_means: { en: "Inference demand is outgrowing training spend.", zh: "推理需求增速已超过训练投入。" }, why_it_happened: { en: "Token calls quadrupled on agents, coding and video generation.", zh: "智能体、AI编程与视频生成推动Token调用增超4倍。" }, where_it_leads: { en: "IDC sees the market approaching RMB 1tn by 2030.", zh: "IDC预计2030年市场规模接近万亿元。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Alibaba and Volcano Engine together hold 52.8% share.", zh: "阿里巴巴与火山引擎合计占据52.8%市场份额。" }, what_it_means: { en: "MaaS is concentrating in two hyperscale ecosystems.", zh: "MaaS增量向两大云生态集中。" }, why_it_happened: { en: "Model-as-a-service became the largest source of incremental revenue.", zh: "MaaS成为市场最重要增量来源。" }, where_it_leads: { en: "Independent model vendors may pivot to vertical applications.", zh: "独立模型厂商或转向垂直应用求生。" } }
        ]
      },
      {
        id: "as10", category: "policy", source: "日本央行",
        parts: [
          { type: "seg", text: { en: "BOJ summary: one member urged flexibility including rate cuts.", zh: "央行意见摘要显示一名委员称若动能转变须灵活应对含降息。" }, what_it_means: { en: "The committee is not uniformly hawkish.", zh: "委员会内部并非一致偏鹰。" }, why_it_happened: { en: "Soft retail and industrial data clashed with 3.1% Tokyo CPI.", zh: "偏弱消费生产数据与时隔高企的通胀分歧。" }, where_it_leads: { en: "Policy will stay data-dependent into the March meeting.", zh: "政策料维持数据依赖直至3月会议。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Another member stressed exchange rates as a key inflation channel.", zh: "另一委员强调汇率是影响国内通胀的最重要因素之一。" }, what_it_means: { en: "Yen weakness remains a policy trigger.", zh: "日元贬值仍是政策触发点。" }, why_it_happened: { en: "Imported energy costs are feeding into consumer prices.", zh: "进口能源成本持续传导至消费物价。" }, where_it_leads: { en: "FX intervention risk rises if yen slides further.", zh: "若日元再跌，口头或实际干预风险上升。" } }
        ]
      },
      {
        id: "as11", category: "policy", source: "中国证券报",
        parts: [
          { type: "seg", text: { en: "India's 2026-27 budget launched Semiconductor Mission 2.0.", zh: "印度2026—27财年预算启动印度半导体使命2.0。" }, what_it_means: { en: "Asia is entering an subsidy race for chip capacity.", zh: "亚洲各国掀起芯片产能补贴竞赛。" }, why_it_happened: { en: "Applied Materials and Lam Research pledged over $12bn in investment.", zh: "应用材料与泛林集团承诺投资超120亿美元。" }, where_it_leads: { en: "Back-end assembly and testing may localize first.", zh: "封测环节有望率先本土化落地。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "South Korea earlier rallied Samsung and SK Hynix behind a $1tn project.", zh: "韩国总统年中召集三星与SK海力士推进1万亿美元超级项目。" }, what_it_means: { en: "National industrial policy is now a key chip-cycle variable.", zh: "国家产业政策成为存储周期关键变量。" }, why_it_happened: { en: "Governments seek to anchor AI supply chains domestically.", zh: "各国力争把AI供应链留在本土。" }, where_it_leads: { en: "Capacity additions risk colliding with a 2028 demand slowdown.", zh: "新增产能或撞上2028年需求放缓。" } }
        ]
      },
      {
        id: "as12", category: "policy", source: "中国证券报",
        parts: [
          { type: "seg", text: { en: "Japan launched a JPY 370tn investment plan running to 2040.", zh: "日本启动截至2040年的370万亿日元战略投资计划。" }, what_it_means: { en: "Tokyo is using fiscal muscle to rebuild strategic industries.", zh: "日本以财政力量重塑战略产业。" }, why_it_happened: { en: "Rapidus and AI infrastructure need long-horizon state funding.", zh: "Rapidus与AI基建需长期政府资金。" }, where_it_leads: { en: "JGB yields may stay under upward pressure.", zh: "国债收益率或持续承压上行。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "It has committed around JPY 3tn to chip alliance Rapidus.", zh: "已累计向芯片联盟Rapidus承诺约3万亿日元支持。" }, what_it_means: { en: "Subsidies are substituting for private risk capital.", zh: "财政补贴替代私人风险资本。" }, why_it_happened: { en: "Advanced-node economics deter commercial investors.", zh: "先进制程投资回报劝退商业资本。" }, where_it_leads: { en: "Fiscal sustainability concerns may cap further pledges.", zh: "财政可持续性担忧或限制后续追加。" } }
        ]
      }
    ] },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      {
        id: "us1", category: "capital_market", source: "财联社",
        investment_advice: { en: "Add duration in stages; weak 7-year demand would pressure tech multiples.", zh: "分批拉长久期，7年期拍卖偏弱将压制科技股估值。" },
        parts: [
          { type: "seg", text: { en: "Treasury will auction $183bn of 2-, 5- and 7-year notes this week.", zh: "美财政部本周拍卖合计1830亿美元2、5、7年期国债。" }, what_it_means: { en: "Year-end supply meets thin holiday liquidity.", zh: "年末供给撞上假期稀薄流动性。" }, why_it_happened: { en: "Monday brings $69bn of 2-year and $70bn of 5-year paper.", zh: "周一标售690亿2年期与700亿5年期国债。" }, where_it_leads: { en: "All three settle December 31, tightening year-end funding.", zh: "三项均于12月31日结算，年末资金面收紧。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The 10-year yield sits above 5%, near a valuation danger zone.", zh: "10年期美债收益率维持在5%上方。" }, what_it_means: { en: "Higher real yields challenge long-duration equity multiples.", zh: "实际利率抬升挑战长久期股票估值。" }, why_it_happened: { en: "Consumers remain resilient and the Fed is still tightening.", zh: "消费韧性叠加美联储仍在加息。" }, where_it_leads: { en: "JPMorgan flags 5.5% as the level where P/E compresses sharply.", zh: "摩根大通警示5.5%为估值显著压缩阈值。" } }
        ]
      },
      {
        id: "us2", category: "capital_market", source: "华尔街见闻",
        investment_advice: { en: "Favour AI-linked M&A advisers and equity underwriters into 2027.", zh: "布局AI相关并购财务顾问与股票承销商。" },
        parts: [
          { type: "seg", text: { en: "Morgan Stanley sees 2027 announced M&A rising 10% to $6.6tn.", zh: "摩根士丹利预计2027年全球已宣布并购增10%至6.6万亿美元。" }, what_it_means: { en: "AI is the main engine of dealmaking volume.", zh: "AI成为并购交易增长核心引擎。" }, why_it_happened: { en: "AI deals account for 30% of Americas M&A and 60% of equity issuance.", zh: "AI约占美洲并购额30%、股票发行60%。" }, where_it_leads: { en: "Investment bank fee pools may stay resilient despite rate volatility.", zh: "投行费池在利率波动下仍具韧性。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "It forecasts global equity issuance up 14% next year.", zh: "该行预计股票发行规模2027年增长14%。" }, what_it_means: { en: "Capital markets are reopening for tech balance sheets.", zh: "科技融资窗口正重新打开。" }, why_it_happened: { en: "Hyperscalers and AI vendors need fresh funding for capex.", zh: "云厂商与AI企业需要新股融资支撑资本开支。" }, where_it_leads: { en: "A cold-down in AI expectations would hit issuance first.", zh: "一旦AI预期降温，发行市场将率先受冲击。" } }
        ]
      },
      {
        id: "us3", category: "capital_market", source: "华尔街见闻",
        investment_advice: { en: "Demand cash-flow visibility; discount AI names reliant on new debt.", zh: "看重现金流能见度，折价依赖新增债务的AI标的。" },
        parts: [
          { type: "seg", text: { en: "JPMorgan estimates a $930bn free-cash-flow gap at six AI giants over 3 years.", zh: "摩根大通测算六大AI巨头三年自由现金流缺口约9300亿美元。" }, what_it_means: { en: "Capex is outrunning operating cash generation.", zh: "资本开支已远超经营现金创造。" }, why_it_happened: { en: "Hyperscaler FCF fell from $264bn in early 2025 to just $77bn.", zh: "超大云厂商FCF由2025年初2640亿美元骤降至770亿。" }, where_it_leads: { en: "Credit markets, not equity, will set the AI cycle's pace.", zh: "信贷市场而非股市将决定AI周期节奏。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "SpaceX is projected to contribute $277bn, or the bulk of the fix.", zh: "SpaceX预计贡献2770亿美元，是填坑关键。" }, what_it_means: { en: "Excluding SpaceX, five firms still face a $145bn shortfall.", zh: "剔除SpaceX后其余五家仍有1450亿美元缺口。" }, why_it_happened: { en: "Compute leasing revenue is scaling faster than peers' cash flows.", zh: "算力租赁收入增速快于同业现金流。" }, where_it_leads: { en: "Turning cash-flow positive by 2029 hinges on that ramp.", zh: "2029年转正高度依赖其算力收入放量。" } }
        ]
      },
      {
        id: "us4", category: "stock", source: "财联社",
        investment_advice: { en: "Barbell quality cyclicals with cheap cloud names; broaden beyond semis.", zh: "优质周期股与低估云厂商杠铃配置，降低半导体集中度。" },
        parts: [
          { type: "seg", text: { en: "S&P 500 rose 0.71% to 7,430.93, up 1.78% for the week.", zh: "标普500收涨0.71%报7430.93点，全周累涨1.78%。" }, what_it_means: { en: "The index rebounded 7.8% in seven sessions after a 12% drawdown.", zh: "自10月高点回撤近12%后七个交易日反弹约7.8%。" }, why_it_happened: { en: "US-China trade truce extension and short covering lifted risk appetite.", zh: "中美贸易休战延期与空头回补提振风险偏好。" }, where_it_leads: { en: "It needs another 99.12 points for a fourth straight 10% year.", zh: "再涨99.12点即实现连续第四年两位数涨幅。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Dow gained 1.95% and Nasdaq 1.2% on the week.", zh: "道指全周涨1.95%，纳指涨1.2%。" }, what_it_means: { en: "Breadth improved beyond megacap technology.", zh: "上涨广度由大型科技股向外扩散。" }, why_it_happened: { en: "Financials, Industrials and consumer discretionary beat the index.", zh: "金融、工业与可选消费跑赢标普500。" }, where_it_leads: { en: "Confirmation still requires semiconductor stabilization.", zh: "行情确认仍需半导体板块止跌配合。" } }
        ]
      },
      {
        id: "us5", category: "stock", source: "中泰策略",
        investment_advice: { en: "Prefer cloud platforms over chip-equipment vendors on export risk.", zh: "出口管制风险下偏好云平台，规避半导体设备商。" },
        parts: [
          { type: "seg", text: { en: "Philadelphia Semiconductor Index fell 4.4% last week against rising indices.", zh: "费城半导体指数上周逆势下跌4.4%。" }, what_it_means: { en: "AI trading remains bifurcated between builders and users.", zh: "AI交易在建设端与应用端之间持续分化。" }, why_it_happened: { en: "Three US chip-equipment leaders each dropped over 9%.", zh: "三家美股半导体设备龙头全周均跌逾9%。" }, where_it_leads: { en: "Equipment orders face downside if China restrictions stick.", zh: "若对华限制落地，设备订单面临下修。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Three large cloud providers each gained over 3%.", zh: "三家大型云服务商同期均涨逾3%。" }, what_it_means: { en: "Clouds are viewed as insulated from direct export curbs.", zh: "云厂商受出口管制直接冲击较小。" }, why_it_happened: { en: "Their overseas orders and demand visibility held up.", zh: "海外订单与需求能见度相对稳定。" }, where_it_leads: { en: "Rotation from hardware to software and services may extend.", zh: "资金自硬件转向软件与服务料延续。" } }
        ]
      },
      {
        id: "us6", category: "stock", source: "证券时报",
        investment_advice: { en: "Watch governance discount; avoid leveraged semis exposure near term.", zh: "关注治理折价，短期避免高杠杆半导体敞口。" },
        parts: [
          { type: "seg", text: { en: "S&P cut Nvidia's long-term rating to AA- from AA, outlook negative.", zh: "标普将英伟达长期评级由AA下调至AA-，展望负面。" }, what_it_means: { en: "Governance risk is now a credit consideration for the chip leader.", zh: "治理风险正式进入龙头信用评估。" }, why_it_happened: { en: "S&P cited material internal-control weaknesses and ongoing probes.", zh: "依据内控重大缺陷、监督不足与相关调查。" }, where_it_leads: { en: "Bond spreads could widen if export violations are confirmed.", zh: "若出口违规坐实，债券利差或走阔。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "S&P stressed that business and financial fundamentals remain strong.", zh: "标普称其业务与财务基本面依然强劲。" }, what_it_means: { en: "This is a governance downgrade, not a demand downgrade.", zh: "此次下调针对治理而非需求。" }, why_it_happened: { en: "Investors had already marked down chip names on policy risk.", zh: "市场此前已对政策风险定价。" }, where_it_leads: { en: "Clean audit disclosures would help restore the rating trajectory.", zh: "内控整改与披露透明有助修复评级。" } }
        ]
      },
      {
        id: "us7", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "November core PCE rose 3.4% YoY, well above the 2% target.", zh: "11月核心PCE同比上涨3.4%，明显高于2%目标。" }, what_it_means: { en: "Inflation stickiness keeps the Fed in tightening mode.", zh: "通胀黏性令美联储维持紧缩姿态。" }, why_it_happened: { en: "Service prices and resilient consumer spending sustained pressure.", zh: "服务价格与消费韧性持续推升压力。" }, where_it_leads: { en: "Minutes on December 31 will reveal the 2027 rate path debate.", zh: "12月31日纪要料显示2027年利率路径分歧。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Month-on-month core PCE eased from 0.3% to 0.2%.", zh: "核心PCE环比涨幅由0.3%收窄至0.2%。" }, what_it_means: { en: "Sequential momentum is cooling even as year-ago readings stay high.", zh: "环比动能降温，同比读数仍高。" }, why_it_happened: { en: "Service wage growth has also moderated recently.", zh: "服务业工资增速近期同步回落。" }, where_it_leads: { en: "Zhongtai sees less need for consecutive hikes ahead.", zh: "中泰策略认为后续连续加息必要性下降。" } }
        ]
      },
      {
        id: "us8", category: "macro", source: "央广财经",
        parts: [
          { type: "seg", text: { en: "December consumer confidence fell to 92.2 from a revised 102.4.", zh: "美国12月消费者信心指数92.2，较11月修正值降10.2点。" }, what_it_means: { en: "Household sentiment is deteriorating faster than spending.", zh: "居民信心恶化快于实际消费。" }, why_it_happened: { en: "Equity volatility, high rates, inflation and softer jobs weighed.", zh: "股市下跌、利率高企、通胀与就业走弱共振。" }, where_it_leads: { en: "A sentiment-spending gap raises 2027 recession risk.", zh: "信心与支出背离抬升2027年衰退风险。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The Conference Board survey flagged inflation and rate worries.", zh: "世界大型企业联合会调查指向通胀与利率担忧。" }, what_it_means: { en: "Policy restraint is starting to bite household psychology.", zh: "政策紧缩开始传导至居民预期。" }, why_it_happened: { en: "30-year mortgage rates climbed to 7.21% last week.", zh: "30年期抵押贷款利率上周升至7.21%。" }, where_it_leads: { en: "Housing and discretionary retail may cool further.", zh: "地产与可选消费或进一步降温。" } }
        ]
      },
      {
        id: "us9", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "10-year Treasury yield held above 5%, near 5.03%-5.04%.", zh: "10年期美债收益率维持在5.03%—5.04%高位。" }, what_it_means: { en: "The risk-free anchor is repricing every asset class.", zh: "无风险利率锚正重定价所有资产。" }, why_it_happened: { en: "Strong growth and heavy issuance lifted term premia.", zh: "经济韧性与巨量供给推高期限溢价。" }, where_it_leads: { en: "High-yield borrowing costs for AI capex may rise.", zh: "AI资本开支的发债成本或继续上行。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "2-year yield stood near 4.85%; 30-year mortgage rate hit 7.21%.", zh: "2年期收益率约4.85%，30年房贷利率升至7.21%。" }, what_it_means: { en: "Tight financial conditions are broad-based, not isolated.", zh: "金融条件收紧具普遍性。" }, why_it_happened: { en: "CME pricing shows an 85% chance of a January 25bp hike.", zh: "CME显示1月加息25个基点概率约85%。" }, where_it_leads: { en: "Real rates may keep capping gold's upside.", zh: "实际利率或继续压制金价上行。" } }
        ]
      },
      {
        id: "us10", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Fed hiked 25bp in December to 4%-4.25% on a 12-0 vote.", zh: "美联储12月以12:0加息25个基点至4%—4.25%，为年内第二次。" }, what_it_means: { en: "The tightening cycle is not over despite cooling sequential inflation.", zh: "尽管环比通胀放缓，紧缩周期尚未结束。" }, why_it_happened: { en: "Core CPI beat expectations three times in a row.", zh: "核心CPI连续三次超预期。" }, where_it_leads: { en: "Markets price a 62.4% chance of 50bp cumulative hikes by March.", zh: "市场计价到3月累计加息50bp概率62.4%。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The December minutes arrive at 03:00 Beijing time on December 31.", zh: "12月会议纪要将于北京时间12月31日凌晨3点公布。" }, what_it_means: { en: "Officials' 2027 projections will drive year-end positioning.", zh: "官员对2027年的判断将主导年末仓位。" }, why_it_happened: { en: "The SEP median for end-2027 rose to 4.6% from 4.1%.", zh: "2027年底利率预测中值由4.1%上调至4.6%。" }, where_it_leads: { en: "A hawkish minutes reading could extend the bond selloff.", zh: "纪要偏鹰或延续债市抛售。" } }
        ]
      },
      {
        id: "us11", category: "policy", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "Trump said he will not sign the 2026 Export Control Modernization Act.", zh: "特朗普称不会签署《2026年出口管制现代化法案》，理由是危险。" }, what_it_means: { en: "The bill may still become law without his signature.", zh: "不签署不等于否决，法案仍可能自动生效。" }, why_it_happened: { en: "He called the legislation bad for US national security.", zh: "他称该法案对美国及国家安全极为不利。" }, where_it_leads: { en: "Chip stocks may rebound if automatic enactment is avoided.", zh: "若避免自动成法，芯片股或迎修复。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "He again urged the Fed to cut rates, calling it America's biggest enemy.", zh: "他再度呼吁降息，称美联储才是美国最大敌人。" }, what_it_means: { en: "Political pressure on monetary independence is intensifying.", zh: "政治对央行独立性的施压升温。" }, why_it_happened: { en: "High mortgage and financing costs clash with the White House agenda.", zh: "高房贷与融资成本与白宫目标冲突。" }, where_it_leads: { en: "Any Fed leadership friction could lift term premia.", zh: "美联储领导层摩擦或推高期限溢价。" } }
        ]
      },
      {
        id: "us12", category: "policy", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "New York extended its big data-center permit freeze through end-2027.", zh: "纽约州将大型数据中心审批暂停延至2027年底。" }, what_it_means: { en: "Local grid and community politics now constrain AI capex.", zh: "地方电网与社区政治开始约束AI资本开支。" }, why_it_happened: { en: "Hochul signed rules removing tax breaks and cheap power subsidies.", zh: "霍楚尔签署法案取消销售税豁免与优惠电价。" }, where_it_leads: { en: "Existing in-state compute assets gain scarcity value.", zh: "州内存量算力资产稀缺性提升。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The regulated threshold fell from 50MW to 20MW.", zh: "纳管用电门槛从50兆瓦大幅降至20兆瓦。" }, what_it_means: { en: "More projects face community funds and separate power tariffs.", zh: "更多项目须设立社区基金与独立电价类别。" }, why_it_happened: { en: "Residents pushed back over cost pass-through and noise.", zh: "居民反对成本转嫁与环境扰民。" }, where_it_leads: { en: "Texas grid queues are lengthening too, favouring nuclear PPAs.", zh: "得州并网审查亦推迟，核电直供占先机。" } }
        ]
      }
    ] },
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      {
        id: "eu1", category: "capital_market", source: "MC Markets",
        parts: [
          { type: "seg", text: { en: "Lion Finance agreed to buy up to 90% of Latvia's Citadele Bank for EUR 580m.", zh: "Lion Finance同意以5.8亿欧元收购拉脱维亚Citadele银行最多90%。" }, what_it_means: { en: "Eurozone consolidation is picking up among mid-tier lenders.", zh: "欧洲中型银行整合提速。" }, why_it_happened: { en: "Scale helps banks absorb funding and compliance costs.", zh: "规模效应助银行摊薄融资与合规成本。" }, where_it_leads: { en: "Lion Finance shares jumped 8.6%, leading STOXX 600.", zh: "该股涨8.6%领涨STOXX 600。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "MTU Aero Engines rose about 7% on Melrose/GKN takeover talk.", zh: "MTU航空发动机因考虑收购Melrose旗下GKN航空涨约7%。" }, what_it_means: { en: "Aerospace M&A is reviving on defence budgets.", zh: "国防预算支撑航空航天并购重启。" }, why_it_happened: { en: "Airbus rose 3.9% and Safran 2.6% in the same rally.", zh: "空客涨3.9%、赛峰涨2.6%同步走强。" }, where_it_leads: { en: "Defence consolidators may face closer antitrust scrutiny.", zh: "国防整合或面临更严反垄断审查。" } }
        ]
      },
      {
        id: "eu2", category: "capital_market", source: "国际金融报",
        parts: [
          { type: "seg", text: { en: "EU's SAFE facility offers up to EUR 150bn in defence loans.", zh: "欧盟安全行动计划SAFE提供最高1500亿欧元国防贷款。" }, what_it_means: { en: "Shared borrowing is channeling capital into rearmament.", zh: "共同举债正把资金导向重整军备。" }, why_it_happened: { en: "21 member states have already secured over EUR 141bn.", zh: "已有21个成员国获批逾1410亿欧元额度。" }, where_it_leads: { en: "Air defence, drones and munitions suppliers see ordered demand.", zh: "防空、无人机与弹药供应商订单能见度提升。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "An Industrial Accelerator Act aims to boost local low-carbon output.", zh: "欧盟委员会提出工业加速器法案，扶持本土低碳产品。" }, what_it_means: { en: "Public procurement is being used as industrial stimulus.", zh: "公共采购成为产业刺激工具。" }, why_it_happened: { en: "Steel, cement, aluminium and autos face global competition.", zh: "钢铁、水泥、铝与汽车承压于全球竞争。" }, where_it_leads: { en: "Domestic clean-tech capex may accelerate in 2027.", zh: "本土清洁技术资本开支料提速。" } }
        ]
      },
      {
        id: "eu3", category: "capital_market", source: "国际金融报",
        parts: [
          { type: "seg", text: { en: "EU Council advanced the Savings and Investment Union reform package.", zh: "欧盟理事会就储蓄与投资联盟一体化改革达成进展。" }, what_it_means: { en: "Brussels wants household savings to fund European risk capital.", zh: "欧盟希望居民储蓄转化为本土风险资本。" }, why_it_happened: { en: "Cross-border investment barriers still fragment capital markets.", zh: "跨境投资壁垒割裂欧洲资本市场。" }, where_it_leads: { en: "A single market for listings could deepen equity liquidity.", zh: "统一上市市场有望提升股票流动性。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "European bank stocks lag the index on lending competition and funding costs.", zh: "欧洲银行股今年表现落后大盘。" }, what_it_means: { en: "Union rhetoric has not yet lifted bank valuations.", zh: "一体化叙事尚未转化为银行估值修复。" }, why_it_happened: { en: "Weak growth and higher policy rates squeezed margins.", zh: "增长乏力与高政策利率挤压息差。" }, where_it_leads: { en: "ECB tightening may help net interest income near term.", zh: "央行加息短期或支撑净利息收入。" } }
        ]
      },
      {
        id: "eu4", category: "stock", source: "财联社",
        parts: [
          { type: "seg", text: { en: "STOXX 600 closed at 658.29 for a sixth straight gain, up 4.7% in six sessions.", zh: "STOXX 600平安夜收658.29点实现六连涨，六日累涨4.7%。" }, what_it_means: { en: "European equities have outrun US benchmarks this year.", zh: "欧股年内约11.3%涨幅跑赢标普500。" }, why_it_happened: { en: "Trade truce extension, lower oil and rotation out of AI helped.", zh: "中美休战延期、油价回落与资金撤出AI提振。" }, where_it_leads: { en: "Thin holiday volume makes the rally vulnerable to reversal.", zh: "假期缩量令涨势基础仍不稳固。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "FTSE 100 gained 0.36% to 10,946.32; CAC 40 rose 0.32%.", zh: "英国富时100涨0.36%报10946.32点，法国CAC40涨0.32%。" }, what_it_means: { en: "Gains were broad but modest on shortened Christmas sessions.", zh: "圣诞缩短交易时段内涨幅温和而普遍。" }, why_it_happened: { en: "Energy and industrial exporters led the advance.", zh: "能源与工业出口商领涨。" }, where_it_leads: { en: "Swissquote sees diversification as a 2027 theme.", zh: "Swissquote认为分散化将是2027年主线。" } }
        ]
      },
      {
        id: "eu5", category: "stock", source: "MC Markets",
        parts: [
          { type: "seg", text: { en: "Aerospace and defence stocks jumped 3.5% on spending expectations.", zh: "航空航天与国防板块大涨3.5%。" }, what_it_means: { en: "Defence remains Europe's most durable earnings theme.", zh: "国防仍是欧洲最具持续性的盈利主线。" }, why_it_happened: { en: "SAFE loans and NATO targets underpin multi-year orders.", zh: "SAFE贷款与北约目标支撑多年期订单。" }, where_it_leads: { en: "Rheinmetall and BAE may keep winning budget allocations.", zh: "莱茵金属与BAE有望持续获得预算倾斜。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Autos rose 2.3% after the UK and EU delayed EV trade rules by two years.", zh: "汽车股涨2.3%，英欧同意推迟电动车贸易规则两年。" }, what_it_means: { en: "A 10% tariff on 2027 EV exports was averted for now.", zh: "暂时避免2027年初10%关税冲击。" }, why_it_happened: { en: "Manufacturers needed time to adjust supply chains and pricing.", zh: "车企需要时间调整供应链与定价。" }, where_it_leads: { en: "Chinese competition remains a structural headwind.", zh: "中国竞争仍是结构性逆风。" } }
        ]
      },
      {
        id: "eu6", category: "stock", source: "MoneyDJ",
        parts: [
          { type: "seg", text: { en: "European tech stocks fell 1.6% after the US chip bill passed the House.", zh: "美国众议院通过芯片出口法案后欧股科技板块跌1.6%。" }, what_it_means: { en: "Dutch and German equipment makers bear direct policy exposure.", zh: "荷兰与德国设备商承受直接政策敞口。" }, why_it_happened: { en: "ASML and BE Semiconductor led the decline.", zh: "ASML与BESI领跌。" }, where_it_leads: { en: "Allied export coordination could trim China service revenue.", zh: "盟友协同管制或压缩对华设备销售与维保收入。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Auto and insurance shares gained 1.8% and 1.5%, offsetting tech.", zh: "汽车与保险股分别涨1.8%、1.5%对冲科技跌幅。" }, what_it_means: { en: "Sector rotation is cushioning index-level volatility.", zh: "板块轮动缓冲了指数层面波动。" }, why_it_happened: { en: "Strong November EV demand lifted carmakers.", zh: "11月电动车需求强劲提振车企。" }, where_it_leads: { en: "Autos remain the worst-performing European sector this year.", zh: "汽车仍是年内表现最差板块，反弹空间待验证。" } }
        ]
      },
      {
        id: "eu7", category: "macro", source: "国际金融报",
        parts: [
          { type: "seg", text: { en: "STOXX 600 oil and gas equities gained about 37% this year to early December.", zh: "泛欧斯托克600油气板块年内涨约37%。" }, what_it_means: { en: "Energy giants were the main earnings cushion of 2026.", zh: "能源巨头是2026年盈利主要缓冲。" }, why_it_happened: { en: "Middle East supply disruptions kept crude and refining margins high.", zh: "中东地缘扰动支撑油价与炼油利润。" }, where_it_leads: { en: "Softer oil prices would remove a key index pillar.", zh: "油价回落将抽走指数重要支撑。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Chemicals rose 27.4% and utilities 21% on grid spending.", zh: "化工板块涨27.4%，公用事业涨21%。" }, what_it_means: { en: "Electrification and grid investment are steady European growth drivers.", zh: "电气化与电网投资是稳定增长源。" }, why_it_happened: { en: "Energy-transition capex is backed by EU industrial policy.", zh: "能源转型资本开支获欧盟产业政策支撑。" }, where_it_leads: { en: "Defensive utilities may outperform if rates stay high.", zh: "高利率环境下防御型公用事业或占优。" } }
        ]
      },
      {
        id: "eu8", category: "macro", source: "国际金融报",
        parts: [
          { type: "seg", text: { en: "FTSE 100 broke 11,000 for the first time in December.", zh: "英国富时100指数12月首次突破11000点。" }, what_it_means: { en: "UK equities are on track for a sixth annual gain.", zh: "英股有望实现连续第六年上涨。" }, why_it_happened: { en: "Energy stocks rose over 36% alongside defence names like BAE and Rolls-Royce.", zh: "能源板块涨逾36%，BAE与罗尔斯·罗伊斯获资金关注。" }, where_it_leads: { en: "Multinational weighting ties the index to global commodities.", zh: "跨国企业高权重令指数受全球商品与英镑牵动。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "UK banks fell about 1.3% and miners weakened in H2.", zh: "英国银行股年内跌约1.3%，矿业股下半年走弱。" }, what_it_means: { en: "The rally is narrow beneath the headline index.", zh: "指数上涨结构分化明显。" }, why_it_happened: { en: "Funding costs and volatile metal prices hurt valuations.", zh: "融资成本与金属价格波动压制估值。" }, where_it_leads: { en: "A broader recovery needs banking-sector participation.", zh: "行情扩散需银行板块加入。" } }
        ]
      },
      {
        id: "eu9", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "UK gilt futures saw an unusual GBP 4.5bn block trade on Monday.", zh: "英国中期国债期货突现45亿英镑大额交易。" }, what_it_means: { en: "Unusual positioning is flashing in rate markets.", zh: "利率市场出现异常仓位异动。" }, why_it_happened: { en: "Volume surged from 66 lots to over 45,000 lots in two bursts.", zh: "成交量由66手飙至逾4.5万手，分两波集中出现。" }, where_it_leads: { en: "Traders are watching for year-end balance-sheet repositioning.", zh: "市场关注年末机构资产负债表调整。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The trades occurred between 11:00 and 12:00 London time.", zh: "交易集中在伦敦时间上午11点至中午12点。" }, what_it_means: { en: "The motive remained unclear to market participants.", zh: "市场人士对交易意图感到费解。" }, why_it_happened: { en: "Thin pre-holiday liquidity amplifies block-trade impact.", zh: "节前流动性偏薄放大大额交易影响。" }, where_it_leads: { en: "Gilt volatility could stay elevated into January.", zh: "英债波动料延续至1月。" } }
        ]
      },
      {
        id: "eu10", category: "policy", source: "MC Markets",
        parts: [
          { type: "seg", text: { en: "ECB hiked rates to 2.75% at its last meeting.", zh: "欧洲央行上周将利率上调至2.75%。" }, what_it_means: { en: "Eurozone tightening is keeping pace with inflation risks.", zh: "欧元区紧缩仍在应对通胀风险。" }, why_it_happened: { en: "Services inflation and energy prices remain above target.", zh: "服务通胀与能源价格仍高于目标。" }, where_it_leads: { en: "Borrowing costs are a growing headwind for equity multiples.", zh: "借贷成本正成为股票估值阻力。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "LSEG data implies one more 25bp hike by June 2027.", zh: "LSEG统计显示市场预期明年6月前再加息25个基点。" }, what_it_means: { en: "Rate expectations are firm, limiting multiple expansion.", zh: "加息预期牢固，估值扩张受限。" }, why_it_happened: { en: "Fiscal expansion in Germany and defence spending add demand.", zh: "德国财政扩张与国防开支增添需求。" }, where_it_leads: { en: "Euro staying near $1.07 offers limited import relief.", zh: "欧元徘徊1.07附近，进口缓冲有限。" } }
        ]
      },
      {
        id: "eu11", category: "policy", source: "英国央行",
        parts: [
          { type: "seg", text: { en: "Bank of England held Bank Rate at 4% on a 5-4 vote.", zh: "英国央行以5:4投票维持基准利率在4%不变。" }, what_it_means: { en: "The committee is split between patience and renewed tightening.", zh: "委员会在等待与再加息之间分歧明显。" }, why_it_happened: { en: "Four members backed an immediate 25bp hike to 4.25%.", zh: "4名委员支持立即加息25bp至4.25%。" }, where_it_leads: { en: "February remains the earliest live hike meeting.", zh: "2月会议是最早的加息窗口。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "November CPI was 3.6% with services at 3.7%.", zh: "11月英国CPI同比3.6%，服务业价格涨3.7%。" }, what_it_means: { en: "Services inflation keeps the 2% target distant.", zh: "服务通胀令2%目标仍遥不可及。" }, why_it_happened: { en: "Wage settlements and domestic pricing stay sticky.", zh: "薪资谈判与本土定价黏性较强。" }, where_it_leads: { en: "The BOJ-like peak forecast sees CPI near 4% mid-2027.", zh: "央行预计2027年年中CPI峰值约4%。" } }
        ]
      },
      {
        id: "eu12", category: "policy", source: "MC Markets",
        parts: [
          { type: "seg", text: { en: "UK and EU postponed stricter post-Brexit EV and battery rules by two years.", zh: "英欧同意将电动车与电池脱欧后贸易规则推迟两年。" }, what_it_means: { en: "A 10% tariff cliff at the start of 2027 was removed.", zh: "化解2027年初10%关税悬崖。" }, why_it_happened: { en: "Both sides sought to protect automotive supply chains.", zh: "双方均希望保护汽车供应链稳定。" }, where_it_leads: { en: "Automakers gain time to localize battery sourcing.", zh: "车企获得电池本土化调整窗口。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The deal did not resolve longer-term regulatory divergence.", zh: "协议未消除长期监管与需求挑战。" }, what_it_means: { en: "Trade friction is deferred, not abolished.", zh: "贸易摩擦只是延后而非消除。" }, why_it_happened: { en: "Rules-of-origin and battery-content thresholds remain open.", zh: "原产地与电池含量门槛仍待敲定。" }, where_it_leads: { en: "2029 negotiations will re-price the autos sector.", zh: "2029年谈判将重新定价汽车板块。" } }
        ]
      }
    ] } },
  tech_ai: {
      name: { en: "Technology & AI", zh: "科技与AI" },
      icon: "💻",
      sections: {
        tech_companies: { name: { en: "Tech Companies", zh: "科技公司动态" }, news: [
          {
            id: "ta1", category: "tech_companies", source: "华尔街见闻",
            parts: [
              { type: "seg", text: { en: "SoftBank halted SB Energy's IPO, jeopardizing Stargate funding.", zh: "软银无限期暂停SB Energy IPO，危及星际之门资金链。" }, what_it_means: { en: "OpenAI's $500bn Ohio build-out faces a financing pinch.", zh: "OpenAI的5000亿美元俄亥俄项目融资承压。" }, why_it_happened: { en: "Half of Nvidia's $3bn stake and a $3bn credit line need the listing.", zh: "英伟达30亿美元投资半数及信贷须随IPO交割。" }, where_it_leads: { en: "2027 lease milestones will test SoftBank's funding capacity.", zh: "2027年租约节点将考验软银资金实力。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "SpaceX's $50bn AI data-center plan drew local legal challenges.", zh: "SpaceX 500亿美元AI数据中心遭环保组织与居民上诉抵制。" }, what_it_means: { en: "Community consent is becoming a real capex bottleneck.", zh: "社区审批正成为实际资本开支瓶颈。" }, why_it_happened: { en: "Residents demanded $150m in buyout or soundproofing guarantees.", zh: "附近住户索要1.5亿美元买断或隔音担保。" }, where_it_leads: { en: "Texas and Arizona grid queues may slow 2027 compute supply.", zh: "得州与亚利桑那并网审批或拖慢2027算力供给。" } }
            ]
          },
          {
            id: "ta2", category: "tech_companies", source: "财联社",
            parts: [
              { type: "seg", text: { en: "Google deployed cryptanalysis safeguards inside Gemini.", zh: "谷歌已开始为Gemini模型部署密码分析防护措施。" }, what_it_means: { en: "Frontier models are now treated as a cryptographic threat.", zh: "前沿模型被视作加密体系潜在威胁。" }, why_it_happened: { en: "Banks are accelerating post-quantum migration plans.", zh: "银行正加速后量子密码迁移。" }, where_it_leads: { en: "Cybersecurity spending becomes a structural AI hedge.", zh: "网安支出成为结构性AI对冲。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "Over 50 payment firms were hit by AI-assisted account attacks.", zh: "超50家第三方支付机构遭黑客借AI工具入侵。" }, what_it_means: { en: "China sees its first major AI-driven financial intrusion case.", zh: "中国金融系统首现AI辅助攻击案例。" }, why_it_happened: { en: "Attackers forged transfer instructions via enterprise ERP systems.", zh: "攻击者侵入企业ERP伪造转账指令。" }, where_it_leads: { en: "Goldman's 「AI cybersecurity tax」 thesis gains evidence.", zh: "高盛「AI网安税」判断获得印证。" } }
            ]
          },
          {
            id: "ta3", category: "tech_companies", source: "华尔街见闻",
            parts: [
              { type: "seg", text: { en: "Tesla won German approval to buy part of machine-tool maker Emag.", zh: "德国监管批准特斯拉收购精密机床商埃马克部分资产。" }, what_it_means: { en: "Musk is securing upstream tooling for humanoid production.", zh: "马斯克锁定人形机器人制造上游机床资产。" }, why_it_happened: { en: "Emag machines harmonic-drive flexsplines and planetary rollers.", zh: "埃马克设备可加工柔轮与行星滚柱丝杠。" }, where_it_leads: { en: "Robotics supply chains are moving from assembly to capital goods.", zh: "机器人供应链竞争上移至装备制造。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "Anthropic restricted Claude use for external pretraining research.", zh: "Anthropic被曝限制员工参与开放AI研究并约束Claude预训练用途。" }, what_it_means: { en: "Open-weight tensions are splitting the AI community.", zh: "开放权重之争正撕裂AI社区。" }, why_it_happened: { en: "Origin Starlight barred Anthropic from licensing its inference engine.", zh: "原点星辉以「MIT + NO CLAUDE」许可拒绝向Anthropic授权。" }, where_it_leads: { en: "Domestic Chinese models may accelerate independent ecosystems.", zh: "国产模型或加快构建独立生态。" } }
            ]
          }
        ] },
        market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
          {
            id: "mc1", category: "market_commentary", source: "摩根大通",
            parts: [
              { type: "seg", text: { en: "JPMorgan sees a $930bn three-year FCF gap at six AI giants.", zh: "摩根大通预计六大AI巨头三年自由现金流缺口约9300亿美元。" }, what_it_means: { en: "AI capex has outpaced self-funding by a wide margin.", zh: "AI资本开支大幅超出内生现金能力。" }, why_it_happened: { en: "Hyperscaler FCF sank from $264bn to $77bn in 18 months.", zh: "超大云厂商FCF在18个月内由2640亿降至770亿美元。" }, where_it_leads: { en: "Bond and private-credit access will govern AI winners.", zh: "债券与私募信贷通道将决定AI赢家。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "It expects overall FCF to turn positive only by 2029.", zh: "整体现金流料至2029年才能转正。" }, what_it_means: { en: "The financing window must stay open for three more years.", zh: "融资窗口需再维持三年。" }, why_it_happened: { en: "SpaceX is forecast to supply $277bn of the fix.", zh: "SpaceX预计贡献2770亿美元。" }, where_it_leads: { en: "A credit squeeze would force capex cuts first.", zh: "信用收缩将最先迫使资本开支下修。" } }
            ]
          },
          {
            id: "mc2", category: "market_commentary", source: "贝莱德",
            parts: [
              { type: "seg", text: { en: "BlackRock upgraded US equities to overweight for 2027.", zh: "贝莱德2027年全球展望将美股从中性调回超配。" }, what_it_means: { en: "The bet is on AI adopters, not AI builders.", zh: "押注AI采用端盈利扩散而非建设端。" }, why_it_happened: { en: "The recent de-risking created an attractive entry point.", zh: "近期去杠杆回调提供有吸引力的买点。" }, where_it_leads: { en: "Broad index exposure beats concentrated infrastructure bets.", zh: "宽基配置优于集中押注基建。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "Only 26 S&P 500 adopters have shown financial gains so far.", zh: "标普500中仅26家采用者兑现财务改善。" }, what_it_means: { en: "The adoption thesis is still early and narrow.", zh: "采用端逻辑尚处早期、范围有限。" }, why_it_happened: { en: "Construction spending's contribution to US GDP is fading.", zh: "建设开支对美国增长贡献减弱。" }, where_it_leads: { en: "BlackRock sees 2027 US growth cooling to about 2%.", zh: "贝莱德预计2027年美国增速回落至约2%。" } }
            ]
          },
          {
            id: "mc3", category: "market_commentary", source: "德意志银行",
            parts: [
              { type: "seg", text: { en: "Deutsche Bank modelled a sudden AI capex freeze.", zh: "德银推演AI资本开支骤然降温情景。" }, what_it_means: { en: "AI investment has become a macro growth swing factor.", zh: "AI投资已成美国宏观增长关键变量。" }, why_it_happened: { en: "A capex stall would cut 2027 GDP growth to about 1%.", zh: "开支失速或令2027年GDP增速降至1%。" }, where_it_leads: { en: "Core PCE would fall toward 2%-2.25% in that scenario.", zh: "核心PCE或回落至2%—2.25%。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "The Fed could then pivot to 100-150bp of cuts.", zh: "美联储政策或从加息转向降息100—150个基点。" }, what_it_means: { en: "A growth shock would rapidly reverse the rate outlook.", zh: "增长冲击将迅速逆转利率路径。" }, why_it_happened: { en: "Unemployment would rise as data-center orders vanish.", zh: "数据中心订单消失将推升失业率。" }, where_it_leads: { en: "Duration and defensive sectors would be the main beneficiaries.", zh: "长久期债券与防御板块料成主要受益者。" } }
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
            id: "cu1", category: "china_us", source: "商务部",
            parts: [
              { type: "seg", text: { en: "China and the US extended the Kuala Lumpur trade truce to July 10, 2027.", zh: "中美同意将吉隆坡经贸安排由2027年1月10日延至7月10日。" }, what_it_means: { en: "Tariff ceilings and critical-mineral supplies stay stable for six months.", zh: "关税上限与关键矿产供应维持六个月稳定。" }, why_it_happened: { en: "The deal follows the Miami heads-of-state consensus.", zh: "落实两国元首迈阿密会晤共识。" }, where_it_leads: { en: "Short-term tail risk is lower even as tech curbs persist.", zh: "短期尾部风险下降，科技管制仍在。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "Beijing vowed firm countermeasures if US chip legislation takes effect.", zh: "商务部与外交部警告若美出口管制立法实施必将坚决反制。" }, what_it_means: { en: "Rare earths and supply-chain levers remain on the table.", zh: "稀土与产业链反制工具仍在选项内。" }, why_it_happened: { en: "The House passed the export-control bill 331-0 earlier.", zh: "美众议院以331:0通过出口管制法案。" }, where_it_leads: { en: "Trump's Sunday refusal to sign may defuse immediate escalation.", zh: "特朗普周日表态不签署或缓和短期升级。" } }
            ]
          }
        ] },
        geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
          {
            id: "gp1", category: "geopolitics", source: "华尔街见闻",
            parts: [
              { type: "seg", text: { en: "Iran threatened US AI data centers in the Middle East if attacked again.", zh: "伊朗警告若美再袭将摧毁美在中东AI数据中心。" }, what_it_means: { en: "Compute infrastructure has become an explicit military target.", zh: "算力基础设施首次被列为明确打击目标。" }, why_it_happened: { en: "IRGC also called US warships potential targets.", zh: "革命卫队并称美军舰为潜在目标。" }, where_it_leads: { en: "Energy and cloud-insurance risk premia may rise.", zh: "能源与云设施风险溢价料上行。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "Hezbollah confirmed its military chief was killed in an Israeli strike.", zh: "黎巴嫩真主党证实武装总参谋长在以色列空袭中身亡。" }, what_it_means: { en: "The Lebanon front remains a live escalation channel.", zh: "黎巴嫩战线仍是升级引爆点。" }, why_it_happened: { en: "The IDF struck Dahiyeh on December 26.", zh: "以军26日晚间空袭代希耶地区。" }, where_it_leads: { en: "Oil may retain a geopolitical premium into 2027.", zh: "油价料在2027年保留地缘溢价。" } }
            ]
          }
        ] },
        intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
          {
            id: "io1", category: "intl_orgs", source: "世界贸易组织",
            parts: [
              { type: "seg", text: { en: "WTO raised its 2026 global merchandise trade forecast to 3.9%.", zh: "WTO将2026年全球货物贸易量增长预期上调至3.9%。" }, what_it_means: { en: "AI hardware is propping up world trade.", zh: "AI硬件撑起全球货物贸易增量。" }, why_it_happened: { en: "Semiconductors and servers contributed a sizable share of growth.", zh: "半导体与服务器贡献可观增量。" }, where_it_leads: { en: "A chip-cycle slowdown would hit trade volumes quickly.", zh: "芯片周期转弱将迅速传导至贸易量。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "IMF estimates private-sector AI investment above $2tn this year.", zh: "IMF测算今年全球私营部门AI投资有望突破2万亿美元。" }, what_it_means: { en: "AI capex is now a global macro pillar.", zh: "AI资本开支已成全球宏观支柱。" }, why_it_happened: { en: "Tech-heavy economies leaned on it for growth resilience.", zh: "科技主导经济体借此维持增长韧性。" }, where_it_leads: { en: "IMF warns of a front-loaded demand shock on energy prices.", zh: "IMF警示前置需求推高能源与设备价格。" } }
            ]
          },
          {
            id: "io2", category: "intl_orgs", source: "联合国",
            parts: [
              { type: "seg", text: { en: "UNGA named Guyana's Katherine Pollard acting secretary-general.", zh: "联大任命圭亚那人凯瑟琳·波拉德为联合国代理秘书长。" }, what_it_means: { en: "She becomes the first woman to lead the organization.", zh: "她成为联合国成立80余年首位女性领导人。" }, why_it_happened: { en: "Guterres' second term ends December 31 with succession unresolved.", zh: "古特雷斯任期12月31日结束，继任遴选未决。" }, where_it_leads: { en: "A two-month term begins January 1, 2027.", zh: "两个月任期自2027年1月1日起。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "Guterres urged belligerents to open humanitarian corridors.", zh: "古特雷斯呼吁冲突各方选择和平并开通人道援助通道。" }, what_it_means: { en: "Diplomatic attention returns to conflict zones over the holidays.", zh: "假期外交焦点重回冲突地区。" }, why_it_happened: { en: "Millions remain trapped in active conflicts.", zh: "数百万民众仍身处战火。" }, where_it_leads: { en: "A ceasefire remains unlikely without great-power alignment.", zh: "缺乏大国协调，停火仍难兑现。" } }
            ]
          }
        ] },
        political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
          {
            id: "pr1", category: "political_risk", source: "TS Lombard",
            parts: [
              { type: "seg", text: { en: "TS Lombard flags mid-March to late April 2027 as the peak risk window.", zh: "TS Lombard警告2027年3月中旬至4月底为全年最密集风险窗口。" }, what_it_means: { en: "Policy and political shocks will cluster into one quarter.", zh: "政策与政治冲击将集中于同一季度。" }, why_it_happened: { en: "Two Fed meetings, US funding lapse and France's election coincide.", zh: "两次美联储会议、美国政府资金耗尽与法国大选叠加。" }, where_it_leads: { en: "Cross-asset volatility may spike even if earnings hold.", zh: "即便盈利稳健，跨资产波动亦可能骤升。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "Debt-ceiling brinkmanship and trade shifts add further uncertainty.", zh: "美国债务上限僵局与贸易政策调整持续扰动。" }, what_it_means: { en: "Sovereign risk is returning to the foreground.", zh: "主权风险重回前台。" }, why_it_happened: { en: "Fiscal deficits remain wide despite tighter monetary policy.", zh: "货币紧缩下财政赤字仍处高位。" }, where_it_leads: { en: "Term premia and gold may benefit from hedging demand.", zh: "期限溢价与黄金或获避险买盘。" } }
            ]
          }
        ] },
        forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
          {
            id: "fx1", category: "forex", source: "东方财富",
            parts: [
              { type: "seg", text: { en: "Dollar index held near 106.15, around a 21-month high.", zh: "美元指数维持106.15附近，处于21个月高位。" }, what_it_means: { en: "Dollar strength continues to pressure Asian currencies.", zh: "强美元持续压制亚洲货币。" }, why_it_happened: { en: "US 10-year yields above 5% and a hawkish Fed support the greenback.", zh: "10年期美债破5%与鹰派美联储支撑美元。" }, where_it_leads: { en: "EM capital flows may stay cautious into Q1.", zh: "新兴市场资金流在一季度前料保持谨慎。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "Onshore yuan traded at 6.6809 and offshore at 6.6844.", zh: "在岸人民币报6.6809，离岸报6.6844，波动平稳。" }, what_it_means: { en: "RMB has held a strong, orderly band through year-end.", zh: "人民币年末维持强势平稳区间。" }, why_it_happened: { en: "PBOC signalled a stable rate at a reasonable equilibrium level.", zh: "央行表态保持汇率在合理均衡水平基本稳定。" }, where_it_leads: { en: "A steady yuan gives policymakers room on domestic rates.", zh: "汇率稳定为国内货币政策腾出空间。" } }
            ]
          },
          {
            id: "fx2", category: "forex", source: "日本央行",
            parts: [
              { type: "seg", text: { en: "BOJ minutes stressed FX as a top driver of domestic inflation.", zh: "日本央行意见摘要强调汇率是影响国内通胀最重要因素之一。" }, what_it_means: { en: "Yen weakness is now a policy variable, not just a market outcome.", zh: "日元贬值上升为政策变量。" }, why_it_happened: { en: "Tokyo core CPI hit 3.1% partly on imported energy costs.", zh: "东京核心CPI升至3.1%，进口能源推波助澜。" }, where_it_leads: { en: "A hawkish BOJ tone could narrow the US-Japan yield gap.", zh: "央行偏鹰表态或收窄美日利差。" } },
              { type: "text", text: { en: " ", zh: " " } },
              { type: "seg", text: { en: "Euro traded near $1.07 despite ECB tightening to 2.75%.", zh: "尽管欧洲央行加息至2.75%，欧元仍徘徊1.07附近。" }, what_it_means: { en: "Rate differentials with the US continue to cap EUR/USD.", zh: "美欧利差持续压制欧元。" }, why_it_happened: { en: "US 10-year yields remain roughly 230bp above Bunds.", zh: "美债10年期收益率仍显著高于德债。" }, where_it_leads: { en: "EUR upside depends on a Fed pause rather than ECB action.", zh: "欧元上行更依赖美联储停加息。" } }
            ]
          }
        ] }
      }
    },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,557.74", change: "-0.73%", up: false, points: [3584,3578,3592,3570,3565,3560,3558] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,310.05", change: "-1.60%", up: false, points: [10478,10440,10410,10380,10360,10330,10310] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,189.33", change: "-2.18%", up: false, points: [2240,2225,2210,2200,2180,2195,2189] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,697.41", change: "+0.46%", up: true, points: [22450,22500,22593,22620,22640,22660,22697] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,430.93", change: "+0.71%", up: true, points: [7318,7325,7349,7355,7380,7400,7431] },
      { name: { en: "Nasdaq 100", zh: "纳斯达克100" }, value: "28,003.51", change: "+0.50%", up: true, points: [27650,27720,27780,27800,27900,27870,28004] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "50,539.15", change: "+0.86%", up: true, points: [49799,49850,49920,50000,50100,50120,50539] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,650.00", change: "+0.60%", up: true, points: [2610,2620,2625,2630,2638,2645,2650] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "60,245.04", change: "-0.61%", up: false, points: [60615,60550,60480,60400,60320,60280,60245] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,246.43", change: "+0.44%", up: true, points: [5200,5210,5225,5230,5235,5240,5246] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "658.29", change: "+0.19%", up: true, points: [650,652,654,655,656,657,658] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "25,939.93", change: "+0.59%", up: true, points: [25700,25750,25800,25850,25880,25910,25940] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,946.32", change: "+0.36%", up: true, points: [10800,10830,10860,10880,10900,10920,10946] }
    ]
  },
  links: [
    { title: { en: "BlackRock Investment Institute — 2027 Global Outlook", zh: "贝莱德投资研究所 — 2027年全球展望" }, desc: { en: "Overweight US equities on AI adopters; global strategic allocation.", zh: "超配美股押注AI采用端，全球战略资产配置。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute" },
    { title: { en: "Goldman Sachs — 2027 Outlooks", zh: "高盛 — 2027年展望" }, desc: { en: "Macro, equity and AI capex research for the year ahead.", zh: "宏观、股票与AI资本开支年度研究。" }, link: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks", institution: "Goldman Sachs", has_pdf: true, pdf_url: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks" },
    { title: { en: "J.P. Morgan — Insights & Research", zh: "摩根大通 — 研究与洞察" }, desc: { en: "2027 Global Investment Outlook and memory-sector research.", zh: "2027全球投资展望与存储行业研报。" }, link: "https://www.jpmorgan.com/insights", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights" },
    { title: { en: "Morgan Stanley — Ideas", zh: "摩根士丹利 — 观点" }, desc: { en: "2027 annual outlook: 11 themes and one trade.", zh: "2027年度展望：11大主题与1个交易。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas" },
    { title: { en: "UBS — Global Insights", zh: "瑞银 — 全球洞察" }, desc: { en: "Wealth Management CIO views on dividend and defensive positioning.", zh: "财富管理CIO关于高股息与防御配置的观点。" }, link: "https://www.ubs.com/global/en/insights.html", institution: "UBS", has_pdf: true, pdf_url: "https://www.ubs.com/global/en/insights.html" },
    { title: { en: "PIMCO — Insights", zh: "品浩（PIMCO） — 洞察" }, desc: { en: "Fixed income and macro outlook amid elevated term premia.", zh: "高期限溢价下的固收与宏观展望。" }, link: "https://www.pimco.com/en-us/insights", institution: "PIMCO", has_pdf: true, pdf_url: "https://www.pimco.com/en-us/insights" },
    { title: { en: "Deutsche Bank Research", zh: "德意志银行研究" }, desc: { en: "AI capex downside scenarios and 2027 S&P 500 target.", zh: "AI资本开支下行情景与2027年标普目标。" }, link: "https://www.dbresearch.com/", institution: "Deutsche Bank", has_pdf: false, pdf_url: "" },
    { title: { en: "CitiGPS — Global Perspectives", zh: "花旗 — CitiGPS全球视角" }, desc: { en: "2027 US equity strategy and semiconductor cycle notes.", zh: "2027美股策略与半导体周期研报。" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: false, pdf_url: "" },
    { title: { en: "Barclays — Investment Bank Insights", zh: "巴克莱 — 投行洞察" }, desc: { en: "European rates, credit and cross-asset strategy.", zh: "欧洲利率、信用与跨资产策略。" }, link: "https://www.ib.barclays/our-insights.html", institution: "Barclays", has_pdf: false, pdf_url: "" },
    { title: { en: "Nomura — Global Market Research", zh: "野村 — 全球市场研究" }, desc: { en: "Japan macro, BOJ policy and Asian equity strategy.", zh: "日本宏观、央行政策与亚洲股票策略。" }, link: "https://www.nomuraholdings.com/research/", institution: "Nomura", has_pdf: false, pdf_url: "" },
    { title: { en: "HSBC Global Investment Research", zh: "汇丰 — 全球投资研究" }, desc: { en: "Asia investment flows and China equity outlook.", zh: "亚洲资金流与中国股市展望。" }, link: "https://www.gbm.hsbc.com/en-gb/insights", institution: "HSBC", has_pdf: false, pdf_url: "" },
    { title: { en: "Bernstein — Research", zh: "伯恩斯坦 — 研究" }, desc: { en: "Semiconductor and AI infrastructure sector coverage.", zh: "半导体与AI基础设施行业覆盖。" }, link: "https://www.bernstein.com/", institution: "Bernstein", has_pdf: false, pdf_url: "" },
    { title: { en: "CITIC Securities Research", zh: "中信证券研究" }, desc: { en: "2027 A-share strategy and macro outlook.", zh: "2027年A股策略与宏观展望。" }, link: "https://research.citics.com/", institution: "中信证券", has_pdf: false, pdf_url: "" },
    { title: { en: "China Securities Journal", zh: "中国证券报" }, desc: { en: "Daily A-share, policy and brokerage strategy coverage.", zh: "A股、政策与券商策略每日报道。" }, link: "https://www.cs.com.cn/", institution: "中国证券报", has_pdf: false, pdf_url: "" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "2027 A-Share Strategy", zh: "2027年A股策略" }, source: "中信证券", title: { en: "Three variables for 2027", zh: "展望2027年三大关注点" }, view: { en: "Mingming flags overseas conditions, domestic growth and style rotation; CSI 300 ETFs drew RMB 373.8bn in three months as stabilization capital.", zh: "明明提示关注海外形势、国内经济与市场风格；沪深300ETF近3月净买入3738亿元，稳市资金持续入场。" }, implication: { en: "Use index dips to build large-cap core positions.", zh: "借指数回调布局大盘核心资产。" } },
      { id: "mv2", theme: { en: "A-Share Earnings", zh: "A股盈利增速" }, source: "中金公司", title: { en: "All-A earnings growth to slow to 5%", zh: "全A盈利增速料回落至5%" }, view: { en: "CICC sees all-A earnings growth easing from 8.7% in 2026 to 5% in 2027; Guotai Haitong forecasts a steeper drop from 8.8% to 1.1%.", zh: "中金预计全A盈利增速由2026年8.7%降至2027年5%；国泰海通预测由8.8%降至1.1%。" }, implication: { en: "Valuation repair, not earnings acceleration, drives returns.", zh: "行情驱动转向估值修复而非盈利加速。" } },
      { id: "mv3", theme: { en: "Style Rotation", zh: "风格再平衡" }, source: "国金证券", title: { en: "AI momentum cools, valuation repair takes over", zh: "AI强势放缓，估值修复接棒" }, view: { en: "Mou Yiling expects AI's run to moderate and Fed easing room to open; he favours gold, traditional industrials, defence and new consumption.", zh: "牟一凌认为AI强势大概率放缓、联储降息空间打开，看好黄金、传统工业估值修复及军工与新型消费。" }, implication: { en: "Barbell hard assets and value cyclicals against AI volatility.", zh: "以黄金与价值周期对冲AI波动。" } },
      { id: "mv4", theme: { en: "US Equities", zh: "美股2027展望" }, source: "摩根大通", title: { en: "S&P 500 target 8,200 on three conditions", zh: "标普500看至8200点需三条件" }, view: { en: "Lakos-Bujas targets 8,200 by end-2027 on 17% EPS growth to $430 and 19x P/E, but needs hikes capped at three, open credit and semis delivering 60% of index earnings.", zh: "Lakos-Bujas给出2027年底8200点目标，EPS增17%至430美元；前提是加息止于三次、信贷持续融资、半导体兑现60%盈利增长。" }, implication: { en: "Buy post-selloff AI selectively; 5.5% on 10Y is the valuation line.", zh: "逢跌精选AI资产，10年期美债5.5%为估值警戒线。" } },
      { id: "mv5", theme: { en: "AI Power & Financing", zh: "AI电力与融资" }, source: "摩根士丹利", title: { en: "11 themes for 2027", zh: "2027年11大投资主题" }, view: { en: "S&P 500 target 8,700; US data-center power demand seen at 116GW in 2026-28 with a 38GW gap, and chip-collateralized financing reaching $350bn by 2027.", zh: "标普目标8700点；预计2026—28年美国数据中心电力需求116吉瓦、缺口38吉瓦，芯片抵押融资2027年将达3500亿美元。" }, implication: { en: "Own power and grid bottlenecks; watch credit quality of chip collateral.", zh: "布局电力与电网瓶颈，盯紧芯片抵押品信用。" } },
      { id: "mv6", theme: { en: "US Allocation", zh: "美股资产配置" }, source: "贝莱德", title: { en: "Re-overweight US equities on adopters", zh: "重新超配美股，押注采用端" }, view: { en: "BlackRock lifted US equities to overweight after the pullback, focusing on AI adopters; only 26 S&P 500 firms show financial gains, while 2027 US growth cools to about 2%.", zh: "贝莱德借回调将美股调回超配，押注AI采用端；目前仅26家标普成分股兑现财务改善，2027年美国增速料回落至约2%。" }, implication: { en: "Prefer cap-weighted S&P 500 over concentrated infrastructure names.", zh: "以市值加权标普500替代集中押注基建股。" } },
      { id: "mv7", theme: { en: "China Valuation", zh: "中国资产估值" }, source: "高盛", title: { en: "MSCI China at 9.5x forward P/E", zh: "MSCI中国动态市盈率约9.5倍" }, view: { en: "Goldman sees A- and H-share valuations near five-year lows with MSCI China at 9.5x forward earnings, and targets the S&P 500 at 8,700 on 11% EPS growth.", zh: "高盛称A股与港股估值处近五年低位，MSCI中国动态PE约9.5倍；并看标普500至8700点，盈利增速由36%放缓至11%。" }, implication: { en: "Valuation offers a cushion; favour large cloud platforms in the US.", zh: "估值提供安全垫，美股偏好大型云厂商。" } },
      { id: "mv8", theme: { en: "Rates & Cyclicals", zh: "利率与周期股" }, source: "花旗", title: { en: "S&P 500 target 8,300; cyclicals take over", zh: "标普看8300点，周期股接棒" }, view: { en: "Chronert expects Fed tightening to peak in H1 2027 and ease in H2, lifting laggard cyclicals; 40% of index members are already down at least 20% from 2026 highs.", zh: "Chronert预计美联储上半年紧缩见顶、下半年转松，约40%成分股较高点回撤超20%而基本面未变。" }, implication: { en: "Position early in rate-sensitive cyclical laggards.", zh: "提前布局利率敏感的落后周期股。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "Memory & HBM", zh: "存储与HBM" }, source: "摩根大通", title: { en: "Memory pricing peaks in Q2 2027; stay Overweight", zh: "存储涨价2027年二季度见顶，维持增持" }, view: { en: "JPMorgan sees 2027 DRAM and NAND ASPs up 38% and 24%, falling 10% and 23% in 2028, while HBM ASP nearly doubles in 2027; top pick SK Hynix.", zh: "摩根大通预计2027年DRAM与NAND均价涨38%、24%，2028年跌10%、23%；HBM均价2027年近翻倍，首选SK海力士。" } },
      { id: "iv2", theme: { en: "Semiconductor Equipment", zh: "半导体设备" }, source: "高盛", title: { en: "WFE spend to reach $281bn by 2028", zh: "全球晶圆设备开支2028年达2810亿美元" }, view: { en: "Goldman projects wafer-fab equipment spending at $155bn in 2026, $218bn in 2027 and $281bn in 2028; keeps Micron Buy with a $1,100 target.", zh: "高盛预计晶圆制造设备开支由2026年1550亿增至2027年2180亿、2028年2810亿美元；维持美光买入、目标价1100美元。" } },
      { id: "iv3", theme: { en: "AI Data Storage", zh: "AI数据存储" }, source: "摩根士丹利", title: { en: "Hedge funds slash memory exposure to 2.6%", zh: "对冲基金存储净敞口骤降至2.6%" }, view: { en: "MS found memory net exposure collapsing from a 12.6% peak to 2.6% by mid-December; it prefers Seagate and Western Data on supported 2027 pricing and volumes.", zh: "大摩称存储净敞口由12.6%峰值降至2.6%；看好希捷与西部数据，因2027年售价与出货已有订单支持。" } },
      { id: "iv4", theme: { en: "NAND Downcycle", zh: "NAND下行风险" }, source: "法国巴黎银行", title: { en: "NAND could fall 60%-70% in a bear case", zh: "悲观情景NAND或跌60%—70%" }, view: { en: "BNP warns NAND prices may enter a downcycle from Q1 2027, dropping 60%-70% over 4-6 quarters in the worst case, with DRAM following and Micron/SanDisk exposed.", zh: "法巴警告NAND价格或自2027年一季度转跌，最悲观4—6季跌60%—70%，DRAM亦面临补跌，美光与闪迪承压。" } },
      { id: "iv5", theme: { en: "China Semi Equipment", zh: "国产半导体设备材料" }, source: "国海证券", title: { en: "Triple tailwinds for equipment and materials", zh: "设备与材料迎三重利好窗口" }, view: { en: "AI-driven cloud capex, process-step intensity and Big Fund III support domestic equipment and material suppliers through a high-prosperity window.", zh: "北美云厂商资本开支上调、制程迭代增加工艺次数及大基金三期落地，共同支撑半导体设备与材料高景气。" } },
      { id: "iv6", theme: { en: "Brain-Computer Interface", zh: "脑机接口" }, source: "中信建投", title: { en: "2027 is a key approval year", zh: "2027年重磅产品注册证获批关键期" }, view: { en: "CITIC Construction Investment sees 2027 as pivotal for BCI registration certificates after 28 new domestic clinical trials in 2025, with long-term safety still unproven.", zh: "中信建投预计2027年为脑机接口注册证获批关键阶段，国内2025年新增临床试验28项，但长期安全性仍待验证。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Four trading days remain in 2026. The Fed's December minutes land December 31 alongside $183bn of Treasury auctions, with 10-year yields already above 5%. S&P 500 needs 99.12 points for a fourth straight double-digit year.", zh: "2026年仅剩四个交易日。12月31日美联储会议纪要与1830亿美元美债拍卖来袭，10年期收益率已在5%上方；标普500再涨99.12点即连续第四年两位数上涨。" },
      { en: "In China, the December PMI and third reading of the financial law are due December 31. Trump's refusal to sign the chip bill, if it prevents enactment, could ease pressure on Asian semiconductor supply chains.", zh: "中国12月制造业PMI与金融法草案三审同日落地。特朗普拒签芯片法案若阻断成法，有望缓和亚洲半导体供应链压力。" }
    ]
  }
};
