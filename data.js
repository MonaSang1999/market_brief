const BRIEF_DATA = {
  date: { en: "December 19, 2026", zh: "2026年12月19日" },
  headline: { en: "Central banks tighten in unison; AI trades stabilize after a violent repricing", zh: "央行同步收紧，AI交易在剧烈重定价后企稳" },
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
      { id: "cn1", category: "capital_market", source: "中国证监会", investment_advice: { en: "Overweight undervalued, high-yield central SOEs; watch broker consolidation.", zh: "超配低估值高股息央企，关注券商并购重组主题。" }, parts: [
        { type: "seg", text: { en: "CSRC chair Wu Qing held a forum on deepening investment-financing reform, pledging a stabilization mechanism and longer horizons for long-term capital.", zh: "证监会主席吴清召开座谈会，听取深化投融资综合改革意见，明确健全稳市机制、推动中长期资金长周期考核。" }, what_it_means: { en: "Market support is being elevated from ad-hoc to institutional.", zh: "稳市从临时托底升级为制度安排。" }, why_it_happened: { en: "Year-end liquidity swings and weak confidence need a credible signal.", zh: "年末资金波动与信心修复需要确定性信号。" }, where_it_leads: { en: "Insurance and pension inflows should accelerate.", zh: "保险、社保等长钱入市节奏有望加快。" } },
        { type: "seg", text: { en: "SASAC told state groups to raise the investment value of listed units and strengthen shareholder returns as a standing mandate.", zh: "国资委印发意见，把提升央企控股上市公司投资价值、强化投资者回报列为长期工作。" }, what_it_means: { en: "SOE market-cap management is becoming a scored mandate.", zh: "央企市值管理进入考核化阶段。" }, why_it_happened: { en: "Cheap state stocks weigh on returns and refinancing capacity.", zh: "低估值央企拖累国资回报与再融资能力。" }, where_it_leads: { en: "High-yield and below-book SOEs face a re-rating window.", zh: "高股息与破净央企迎来估值修复窗口。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn2", category: "capital_market", source: "财联社", investment_advice: { en: "Track the internet fund's deployment into AI and data infrastructure.", zh: "关注互联网基金投向的AI与数据基础设施链条。" }, parts: [
        { type: "seg", text: { en: "ICBC pledged 10 billion yuan and ABC 5 billion yuan to the China Internet Investment Fund, replacing an earlier 1.45 billion yuan stake.", zh: "工商银行拟向中国互联网投资基金出资100亿元，农业银行出资50亿元，置换前期已实缴的14.5亿元。" }, what_it_means: { en: "State banks are channeling capital into strategic tech.", zh: "国有大行资金正定向导入战略科技领域。" }, why_it_happened: { en: "The 100-billion-yuan fund is backed by the cyberspace regulator and finance ministry.", zh: "该基金由中央网信办与财政部联合发起，总规模1000亿元。" }, where_it_leads: { en: "Expect more patient capital for domestic AI and chips.", zh: "国产AI与芯片有望获得更多耐心资本。" } },
        { type: "seg", text: { en: "The China Semiconductor ETF has raised its stake in six STAR Market firms, with assets at 71.75 billion yuan, up 71% since September.", zh: "科创半导体ETF年内六次举牌科创板公司，规模达717.52亿元，较9月末增长71%。" }, what_it_means: { en: "Passive inflows are absorbing the tech-sector chip overhang.", zh: "被动资金正在承接科技板块的筹码出清。" }, why_it_happened: { en: "Units rose 91% even as net value fell over 10%.", zh: "份额逆势增长91%，净值却下跌逾10%。" }, where_it_leads: { en: "Index-linked demand supports semiconductor equipment names.", zh: "指数化买盘将持续支撑半导体设备龙头。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn3", category: "capital_market", source: "财政部", investment_advice: { en: "Treat the stamp-duty surge as confirmation of revived turnover, not a standalone catalyst.", zh: "将印花税高增视作成交回暖的印证，而非独立催化。" }, parts: [
        { type: "seg", text: { en: "Securities-transaction stamp duty reached 267.5 billion yuan in the first eleven months, up 44.2% year on year.", zh: "前11个月证券交易印花税2675亿元，同比增长44.2%。" }, what_it_means: { en: "Turnover has structurally recovered from last year's trough.", zh: "市场成交较去年低点已结构性回升。" }, why_it_happened: { en: "Higher volumes and stabilization policies lifted activity.", zh: "成交量放大与稳市政策共同推升活跃度。" }, where_it_leads: { en: "Brokerage commissions should stay resilient into 2027.", zh: "券商经纪业务收入有望延续韧性。" } },
        { type: "seg", text: { en: "Regulators fined two traders 212 million yuan for manipulating three stocks, confiscating 53 million yuan of illegal gains.", zh: "证监会罚没两名操纵者合计2.12亿元，没收违法所得5316万元。" }, what_it_means: { en: "Enforcement is tightening alongside the stabilization push.", zh: "强监管与稳市同步推进。" }, why_it_happened: { en: "The CSRC is balancing risk control with market quality.", zh: "证监会兼顾防风险与市场生态治理。" }, where_it_leads: { en: "Small-cap speculation risk is rising.", zh: "小盘题材炒作风险上升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn4", category: "stock", source: "上海证券交易所", investment_advice: { en: "Favor dividend and regional消费 plays over crowded AI hardware into year-end.", zh: "年末配置偏向红利与区域消费，回避拥挤的AI硬件。" }, parts: [
        { type: "seg", text: { en: "The Shanghai Composite rose 0.10% to 3619.74, while the Shenzhen Component fell 0.84% and ChiNext dropped 1.19% on 1.35 trillion yuan turnover.", zh: "上证指数涨0.10%报3619.74点，深成指跌0.84%，创业板指跌1.19%，成交1.35万亿元。" }, what_it_means: { en: "Index divergence signals a stock-picking, not beta, market.", zh: "指数分化意味着这是选股而非贝塔的市场。" }, why_it_happened: { en: "Funds rotated from tech hardware into consumption and regional themes.", zh: "资金从科技硬件转向消费与区域主题。" }, where_it_leads: { en: "Structural rotation should persist in thin year-end trading.", zh: "年末清淡成交下结构性轮动延续。" } },
        { type: "seg", text: { en: "Hainan free-trade-port, tourism and power stocks surged, while property and AI PC names led declines.", zh: "海南自贸区、旅游酒店与电力板块领涨，地产与AI PC板块领跌。" }, what_it_means: { en: "Policy catalysts, not earnings, are driving leadership.", zh: "领涨主线由政策催化而非盈利驱动。" }, why_it_happened: { en: "Holiday demand and a cold wave lifted travel and utilities.", zh: "假期出行预期与寒潮推升旅游与电力。" }, where_it_leads: { en: "Momentum themes may fade quickly once catalysts pass.", zh: "题材热度过后动能或快速消退。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn5", category: "stock", source: "财联社", investment_advice: { en: "Use southbound buying of banks as a value anchor, not a momentum trade.", zh: "将南向资金增持银行视为价值锚，而非趋势交易。" }, parts: [
        { type: "seg", text: { en: "Hang Seng rose 0.61% to 22006.64, with the five big state banks all gaining over 2% and HSBC up 1.7%.", zh: "恒生指数涨0.61%报22006.64点，五大内行涨幅均超2%，汇控升1.7%。" }, what_it_means: { en: "Defensive bank value is attracting mainland flows.", zh: "防御性银行价值正吸引内地资金。" }, why_it_happened: { en: "Investors sought yield and low valuation amid tech volatility.", zh: "科技波动中投资者追求股息与低估值。" }, where_it_leads: { en: "Bank-led leadership may steady the index near term.", zh: "银行领涨有望短期稳住指数。" } },
        { type: "seg", text: { en: "Southbound funds sold a net 12.6 billion HK dollars on Friday despite five straight days of net buying into dips earlier.", zh: "南向资金周五净卖出超126亿港元，此前曾连续五日净买入。" }, what_it_means: { en: "Mainland money is trading tactically around levels.", zh: "内地资金在区间内做战术性交易。" }, why_it_happened: { en: "Index gains prompted profit-taking after recent dip-buying.", zh: "指数反弹引发逢低买入后的获利了结。" }, where_it_leads: { en: "Expect two-way flows while the index finds a floor.", zh: "指数筑底期间预计资金双向波动。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn6", category: "stock", source: "同花顺财经", investment_advice: { en: "Avoid leveraged property exposure; prefer cash-rich utilities.", zh: "回避高杠杆地产敞口，偏好现金流充裕的公用事业。" }, parts: [
        { type: "seg", text: { en: "Property developers led losses, with Greeland and Jinke hitting limit-down, as power and transport names rallied on cold-weather demand.", zh: "绿地控股、金科股份跌停，电力与交运板块受寒潮负荷创新高提振走强。" }, what_it_means: { en: "The property deleveraging drag remains unresolved.", zh: "地产去杠杆拖累尚未解除。" }, why_it_happened: { en: "Sales weakness and funding stress continue to weigh on developers.", zh: "销售疲弱与资金压力持续压制地产股。" }, where_it_leads: { en: "Policy support may stabilize but not reverse the trend.", zh: "政策或托底但难逆转趋势。" } },
        { type: "seg", text: { en: "Over 3,700 stocks fell even as index-heavy sectors held up, showing narrow breadth.", zh: "全市场超3700只个股下跌，指数靠权重板块支撑，市场宽度狭窄。" }, what_it_means: { en: "Index resilience masks broad weakness underneath.", zh: "指数坚挺掩盖了个股普跌。" }, why_it_happened: { en: "Stock-specific risk-off dominates a rotation market.", zh: "存量博弈下个股避险情绪占主导。" }, where_it_leads: { en: "Breadth must improve before a durable rally forms.", zh: "市场宽度改善前难有持续上涨。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn7", category: "macro", source: "财政部", parts: [
        { type: "seg", text: { en: "General public budget revenue reached 20.96 trillion yuan in eleven months, up 4.5%, while spending rose just 0.7% to 25.03 trillion.", zh: "前11月全国一般公共预算收入20.96万亿元，同比增4.5%；支出25.03万亿元，仅增0.7%。" }, what_it_means: { en: "Revenue is recovering faster than spending, leaving fiscal room.", zh: "收入回升快于支出，财政仍有空间。" }, why_it_happened: { en: "Personal income tax jumped 22.3% on offshore-trust settlements.", zh: "个人所得税因离岸信托补缴增长22.3%。" }, where_it_leads: { en: "Year-end fiscal deployment could accelerate.", zh: "年末财政发力节奏可能加快。" } },
        { type: "seg", text: { en: "The central rural work conference set 2027 priorities on stable grain output and higher farmer incomes.", zh: "中央农村工作会议部署2027年三农工作，强调粮食稳产保供与农民增收。" }, what_it_means: { en: "Food security and rural demand remain policy pillars.", zh: "粮食安全与农村需求仍是政策支柱。" }, why_it_happened: { en: "Leaders sought to secure supplies amid external uncertainty.", zh: "外部不确定性下强调稳产保供。" }, where_it_leads: { en: "Agricultural input and rural消费 names may benefit.", zh: "农资与乡村消费板块或受益。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn8", category: "macro", source: "国家统计局", parts: [
        { type: "seg", text: { en: "November CPI rose 0.6% while PPI climbed 5.3%, and M2 money supply grew 7.1% to 361 trillion yuan.", zh: "11月CPI同比涨0.6%，PPI涨5.3%，M2余额361.04万亿元，同比增长7.1%。" }, what_it_means: { en: "Mild reflation is underway without overheating.", zh: "温和再通胀正在推进，未现过热。" }, why_it_happened: { en: "Energy prices and steady credit supported the readings.", zh: "能源价格与信贷平稳支撑数据。" }, where_it_leads: { en: "Policy can stay supportive without urgency to tighten.", zh: "政策可维持支持，无需急收紧。" } },
        { type: "seg", text: { en: "The 10-year government bond yield held near 1.48%, staying low despite equity volatility.", zh: "10年期国债收益率维持在1.48%附近，股指波动下仍处低位。" }, what_it_means: { en: "Ample liquidity is anchoring the bond market.", zh: "流动性充裕为债市提供支撑。" }, why_it_happened: { en: "The central bank net-injected 390.5 billion yuan for year-end.", zh: "央行全周净投放3905亿元护航跨年。" }, where_it_leads: { en: "Low yields keep equities' relative appeal intact.", zh: "低收益率维持股票的相对吸引力。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn9", category: "macro", source: "中国人民银行", parts: [
        { type: "seg", text: { en: "The PBOC net-injected 390.5 billion yuan over the week via reverse repos, with the overnight rate at 1.25%.", zh: "央行全周通过逆回购净投放3905亿元，隔夜逆回购利率1.25%。" }, what_it_means: { en: "The central bank is prioritizing a smooth year-end.", zh: "央行优先确保跨年资金面平稳。" }, why_it_happened: { en: "Seasonal cash demand and bond issuance needed cover.", zh: "季节性取现与债券发行需要流动性对冲。" }, where_it_leads: { en: "Funding conditions should stay benign into January.", zh: "资金面有望平稳跨入1月。" } },
        { type: "seg", text: { en: "The one-year LPR stands at 3.00% and the five-year at 3.50%, with MLF at 2.50%.", zh: "1年期LPR为3.00%，5年期以上LPR为3.50%，MLF利率2.50%。" }, what_it_means: { en: "Policy rates are on hold after earlier easing.", zh: "政策利率在前期宽松后保持不动。" }, why_it_happened: { en: "Banks' margins and currency stability argue for patience.", zh: "银行息差与汇率稳定需要政策耐心。" }, where_it_leads: { en: "Further cuts depend on 2027 growth data.", zh: "进一步降息取决于2027年增长数据。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn10", category: "policy", source: "新华社", parts: [
        { type: "seg", text: { en: "The State Council vowed to deepen public-hospital reform and align medical, insurance and drug policies, while advancing zero-based budgeting.", zh: "国常会部署深化公立医院改革，推动医疗医保医药协同，并深化零基预算改革。" }, what_it_means: { en: "Healthcare and fiscal discipline are being restructured together.", zh: "医疗体系与财政纪律同步改革。" }, why_it_happened: { en: "Authorities aim to contain costs and protect grassroots services.", zh: "管理层力求控费并兜牢基层三保。" }, where_it_leads: { en: "Generic drug and hospital-efficiency themes may gain.", zh: "仿制药与医院效率主题或受益。" } },
        { type: "seg", text: { en: "A new rule governing financial-consumer complaint handling at banks and insurers takes effect April 1, 2027.", zh: "银行保险机构金融消费投诉处理管理办法将于2027年4月1日起施行。" }, what_it_means: { en: "Conduct regulation is tightening across financial services.", zh: "金融业行为监管全面趋严。" }, why_it_happened: { en: "Regulators want faster, fairer dispute resolution.", zh: "监管要求更高效公平的纠纷处理。" }, where_it_leads: { en: "Compliance costs rise for retail-facing lenders.", zh: "零售金融机构的合规成本上升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn11", category: "policy", source: "新华社", parts: [
        { type: "seg", text: { en: "Hainan free-trade port marked one year of island-wide customs closure, with new firms up 46.4% and zero-tariff cargo value at 38.6 billion yuan.", zh: "海南自贸港全岛封关满一年，新设企业同比增46.4%，零关税受惠货值386.4亿元。" }, what_it_means: { en: "Trade liberalization is translating into real activity.", zh: "贸易自由化正转化为实际经济活动。" }, why_it_happened: { en: "Cross-border financial innovation lowered operating costs.", zh: "跨境金融制度创新降低运营成本。" }, where_it_leads: { en: "Logistics, tourism and offshore finance should expand.", zh: "物流、旅游与离岸金融有望扩张。" } },
        { type: "seg", text: { en: "Nine ministries published a standards roadmap for humanoid robots, targeting at least 100 key standards by 2028.", zh: "九部门印发人形机器人标准体系建设指南，目标2028年完成至少100项关键标准。" }, what_it_means: { en: "Standardization marks a shift from concept to scale.", zh: "标准化标志产业从概念走向规模化。" }, why_it_happened: { en: "Coordinated rules are needed for supply-chain compatibility.", zh: "产业协同需要统一的接口与安全规范。" }, where_it_leads: { en: "Component makers in sensors and actuators look well placed.", zh: "传感器与执行器零部件厂商受益。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn12", category: "policy", source: "央视新闻", parts: [
        { type: "seg", text: { en: "The central economic work conference called for monitoring AI's employment impact and balancing fast adoption with job stability.", zh: "中央经济工作会议提出加强AI就业影响监测评估，平衡AI发展与饭碗稳定。" }, what_it_means: { en: "AI policy now spans development, jobs and governance.", zh: "AI政策扩展为发展、就业、治理三线并行。" }, why_it_happened: { en: "Rapid automation raises concerns about displacement.", zh: "快速自动化引发就业替代担忧。" }, where_it_leads: { en: "Reskilling and AI-safety services may see support.", zh: "职业再培训与AI安全服务或获支持。" } },
        { type: "seg", text: { en: "The CSRC pledged stronger IPO and refinancing counter-cyclical adjustment and encouraged buybacks and dividends.", zh: "证监会强调加强IPO与再融资逆周期调节，鼓励分红回购增持。" }, what_it_means: { en: "Supply of new shares will be paced to demand.", zh: "新股供给将按市场需求调节节奏。" }, why_it_happened: { en: "Authorities want to rebuild investor confidence.", zh: "管理层希望重建投资者信心。" }, where_it_leads: { en: "Shareholder-return stories should keep a premium.", zh: "股东回报主题有望维持溢价。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      { id: "as1", category: "capital_market", source: "路透社", parts: [
        { type: "seg", text: { en: "Samsung raised its Texas investment ceiling to as much as 133 billion dollars from 37 billion, adding three chip plants.", zh: "三星将在美得州投资上限从370亿美元提高至最高1330亿美元，新增三座芯片厂。" }, what_it_means: { en: "The chip subsidy race is escalating in the US.", zh: "芯片补贴竞赛在美国进一步升级。" }, why_it_happened: { en: "Tariff threats and CHIPS incentives pushed capacity onshore.", zh: "关税威胁与芯片法案激励推动产能回流。" }, where_it_leads: { en: "Equipment and materials suppliers see a multi-year cycle.", zh: "设备与材料供应商迎来多年周期。" } },
        { type: "seg", text: { en: "TSMC agreed to invest 22.6 billion dollars in a Texas fab, with over 260 million dollars of state subsidies.", zh: "台积电决定在得州投资226亿美元建厂，州政府提供超2.6亿美元补贴。" }, what_it_means: { en: "Advanced logic capacity is being diversified away from Taiwan.", zh: "先进逻辑产能正从台湾向外分散。" }, why_it_happened: { en: "Geopolitical risk is prompting supply-chain hedging.", zh: "地缘风险促使供应链对冲布局。" }, where_it_leads: { en: "Local US construction and engineering firms gain.", zh: "美国本土建筑与工程企业受益。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as2", category: "capital_market", source: "彭博社", parts: [
        { type: "seg", text: { en: "Anthropic is in talks to raise about 17 billion dollars in debt, arranged by Goldman Sachs, Apollo and BlackRock, to buy Nvidia chips.", zh: "Anthropic洽谈约170亿美元债务融资，由高盛、阿波罗与黑石安排，用于购买英伟达芯片。" }, what_it_means: { en: "AI infrastructure is being financed with leverage, not just equity.", zh: "AI基建融资正从股权转向杠杆。" }, why_it_happened: { en: "It is the first deal under Nvidia's 500-billion-dollar financing plan.", zh: "这是英伟达5000亿美元融资计划首笔交易。" }, where_it_leads: { en: "Credit risk becomes a key AI-sector variable.", zh: "信用风险成为AI板块关键变量。" } },
        { type: "seg", text: { en: "Elon Musk's Colossus 3 cluster won approval in Arizona: 1.5 gigawatts in phase one at 50 billion dollars, 6 gigawatts at full build.", zh: "马斯克Colossus 3算力集群获批，一期1.5吉瓦投资500亿美元，满载6吉瓦。" }, what_it_means: { en: "Power access, not chips, is the binding constraint on AI.", zh: "电力而非芯片成为AI扩张的瓶颈。" }, why_it_happened: { en: "Data-center power demand is straining US grids.", zh: "数据中心用电需求正挤压美国电网。" }, where_it_leads: { en: "Power equipment and grid infrastructure are structural winners.", zh: "电力设备与电网基建是结构性赢家。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as3", category: "capital_market", source: "中央社", parts: [
        { type: "seg", text: { en: "Taiwan said it is broadening export controls on advanced chips and servers, with several diversion cases already under judicial probe.", zh: "台湾表示正扩大高阶芯片与服务器出口管制，数起转运案件已进入司法调查。" }, what_it_means: { en: "Compliance costs are rising across the AI supply chain.", zh: "AI供应链合规成本全面上升。" }, why_it_happened: { en: "Taipei is honoring US-aligned export commitments.", zh: "台湾正履行对美出口管制承诺。" }, where_it_leads: { en: "Traceability and KYC services gain structural demand.", zh: "溯源与KYC服务需求结构性增长。" } },
        { type: "seg", text: { en: "South Korean President Lee Jae-myung pledged to protect the Bank of Korea's independence in setting rates.", zh: "韩国总统李在明表示将保障韩国央行利率政策独立性。" }, what_it_means: { en: "Institutional credibility supports the won and bonds.", zh: "制度可信度支撑韩元与债券。" }, why_it_happened: { en: "Fiscal expansion concerns had raised policy-coordination fears.", zh: "财政扩张引发政策协调担忧。" }, where_it_leads: { en: "Expect a measured, data-driven easing path.", zh: "预计货币政策将保持数据驱动的渐进路径。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as4", category: "stock", source: "朝日新闻", parts: [
        { type: "seg", text: { en: "The Nikkei 225 rose 1.2% to about 60,480, tracking Wall Street's AI rebound, with Nintendo up 5.2% but Renesas down 8%.", zh: "日经225上涨1.2%至约60482点，跟随美股AI反弹，任天堂涨5.2%，瑞萨跌8%。" }, what_it_means: { en: "Japan is riding the AI cycle without owning all of it.", zh: "日本分享AI周期红利但并非核心受益者。" }, why_it_happened: { en: "A softer yen and US chip strength lifted exporters.", zh: "日元走弱与美股芯片走强提振出口股。" }, where_it_leads: { en: "Rate-sensitive domestics may lag exporters.", zh: "利率敏感的国内股或落后于出口股。" } },
        { type: "seg", text: { en: "The Hang Seng gained 0.8% to 22,006, while Hang Seng Tech was flat and mainland property fell 0.8%.", zh: "恒生指数涨0.8%至22006点，恒生科技持平，内房股跌0.8%。" }, what_it_means: { en: "Value is outperforming growth in Hong Kong.", zh: "港股价值风格跑赢成长。" }, why_it_happened: { en: "Banks and miners led while tech and property lagged.", zh: "银行与矿业领涨，科技与地产落后。" }, where_it_leads: { en: "Index upside depends on a property stabilisation.", zh: "指数上行依赖地产企稳。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as5", category: "stock", source: "腾讯新闻", parts: [
        { type: "seg", text: { en: "Hong Kong's five big state banks each rose over 2% and HSBC gained 1.7%, even as tech heavyweights Tencent and Meituan slipped.", zh: "港股中农工建交五大行涨幅均超2%，汇控升1.7%，腾讯与美团等科技股走弱。" }, what_it_means: { en: "Rate expectations are repricing bank margins upward.", zh: "加息预期推动银行净息差重估。" }, why_it_happened: { en: "Global tightening improved the outlook for lenders.", zh: "全球收紧改善银行业盈利前景。" }, where_it_leads: { en: "Banks may keep leading if yields stay high.", zh: "利率高位下银行或持续领涨。" } },
        { type: "seg", text: { en: "South Korea's KOSPI ended flat near 5,150 after an early dip, while Australia's ASX 200 added 0.7%.", zh: "韩国KOSPI早盘下挫后基本收平于5150点附近，澳洲ASX200涨0.7%。" }, what_it_means: { en: "Regional gains were narrow and index-dependent.", zh: "亚太涨势狭窄且依赖权重。" }, why_it_happened: { en: "Investors trimmed risk before the weekend.", zh: "投资者周末前降低风险敞口。" }, where_it_leads: { en: "Follow-through needs a fresh US catalyst.", zh: "后续走势需要新的美国催化。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as6", category: "stock", source: "市场脉搏", parts: [
        { type: "seg", text: { en: "Asian equities recovered only part of prior losses: the Nikkei regained about half of its 3.8% drop, the KOSPI just 23%.", zh: "亚股仅收复部分跌幅：日经收复前期3.8%跌幅约一半，KOSPI仅收复23%。" }, what_it_means: { en: "This is a rebound, not a reversal.", zh: "这是反弹而非反转。" }, why_it_happened: { en: "Buyers stepped in after the sell-off but chased cautiously.", zh: "买盘在急跌后入场但追高谨慎。" }, where_it_leads: { en: "Confirmation requires earnings, not just short covering.", zh: "确认趋势需要盈利支撑而非空头回补。" } },
        { type: "seg", text: { en: "Taiwan's weighted index rose 0.4% with TSMC up 2%, while India's Sensex was little changed.", zh: "台湾加权指数涨0.4%，台积电涨2%，印度Sensex基本持平。" }, what_it_means: { en: "Chip-linked markets remain the regional bellwether.", zh: "芯片相关市场仍是区域风向标。" }, why_it_happened: { en: "AI capex expectations are driving valuation swings.", zh: "AI资本开支预期驱动估值波动。" }, where_it_leads: { en: "Watch Nvidia and Micron for direction.", zh: "关注英伟达与美光指引定调。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as7", category: "macro", source: "路透社", parts: [
        { type: "seg", text: { en: "Japan's core CPI rose 2.6% year on year in November, a third straight month above the 2% target, with energy up 7.7%.", zh: "日本11月核心CPI同比涨2.6%，连续三个月高于2%目标，能源价格涨7.7%。" }, what_it_means: { en: "Inflation is broad enough to justify further tightening.", zh: "通胀广度足以支持进一步加息。" }, why_it_happened: { en: "Energy costs and a tight labour market kept prices firm.", zh: "能源成本与紧俏劳动力市场支撑物价。" }, where_it_leads: { en: "More BOJ hikes are likely in 2027.", zh: "日本央行2027年可能继续加息。" } },
        { type: "seg", text: { en: "The BOJ's December tankan showed large manufacturers' sentiment at +27, the highest since 1991, but firms expect conditions to worsen.", zh: "日本央行12月短观大型制造业信心升至+27，创1991年最高，但企业预期未来转差。" }, what_it_means: { en: "Current strength masks a softening outlook.", zh: "现况强劲掩盖前景转弱。" }, why_it_happened: { en: "AI share volatility and Middle East uncertainty clouded expectations.", zh: "AI股波动与中东不确定性影响展望。" }, where_it_leads: { en: "Capex plans may be revised down in coming quarters.", zh: "未来数季资本开支计划或下修。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as8", category: "macro", source: "共同社", parts: [
        { type: "seg", text: { en: "The dollar traded around 161 yen after the BOJ hike, leaving intervention risk firmly on the table.", zh: "日本央行加息后美元兑日元维持在161附近，干预风险高企。" }, what_it_means: { en: "Policy divergence is keeping the yen weak.", zh: "政策分化令日元持续疲弱。" }, why_it_happened: { en: "US yields rose even as Japan tightened.", zh: "美债收益率上行抵消日本加息影响。" }, where_it_leads: { en: "Watch for official yen support near 162.", zh: "关注162附近的官方干预。" } },
        { type: "seg", text: { en: "Australia's economy grew modestly as commodity prices stayed elevated, supporting the ASX 200's resource weight.", zh: "澳洲经济温和增长，商品价格高企支撑ASX200资源权重。" }, what_it_means: { en: "Resources remain the buffer against domestic slowing.", zh: "资源板块是对冲国内放缓的缓冲。" }, why_it_happened: { en: "Iron ore and energy demand held up.", zh: "铁矿石与能源需求保持韧性。" }, where_it_leads: { en: "The RBA is likely to stay patient.", zh: "澳洲联储预计保持耐心。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as9", category: "macro", source: "印度快报", parts: [
        { type: "seg", text: { en: "India's Sensex was flat as foreign investors weighed rich valuations against steady growth.", zh: "印度Sensex基本持平，外资在偏高估值与稳健增长间权衡。" }, what_it_means: { en: "Valuation, not growth, is the near-term constraint.", zh: "短期约束在估值而非增长。" }, why_it_happened: { en: "Global rate rises lifted discount rates.", zh: "全球加息推高贴现率。" }, where_it_leads: { en: "Earnings delivery matters more than headline GDP.", zh: "盈利兑现比GDP增速更关键。" } },
        { type: "seg", text: { en: "Southeast Asian markets, including Singapore and Thailand, edged higher on improved global risk appetite.", zh: "新加坡与泰国等东南亚市场随全球风险偏好改善小幅走高。" }, what_it_means: { en: "Regional beta is recovering with US equities.", zh: "区域贝塔随美股修复。" }, why_it_happened: { en: "AI optimism returned after a violent sell-off.", zh: "AI乐观情绪在急跌后回归。" }, where_it_leads: { en: "Flows remain volatile and sentiment-driven.", zh: "资金流仍波动且受情绪驱动。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as10", category: "policy", source: "路透社", parts: [
        { type: "seg", text: { en: "The Bank of Japan raised its policy rate 25 basis points to 1.5%, a 31-year high and its third hike of 2026.", zh: "日本央行加息25个基点至1.5%，创31年最高，为2026年第三次加息。" }, what_it_means: { en: "Japan is normalizing after decades of easy money.", zh: "日本正结束数十年的宽松货币。" }, why_it_happened: { en: "Persistent inflation and tight labour markets forced the move.", zh: "持续通胀与紧俏就业市场推动加息。" }, where_it_leads: { en: "Global funding costs edge higher as yen carry unwinds.", zh: "日元套息交易平仓推高全球融资成本。" } },
        { type: "seg", text: { en: "The BOJ signaled it will keep hiking as economic and price conditions evolve.", zh: "日本央行表示将根据经济与物价形势继续加息。" }, what_it_means: { en: "A higher terminal rate is now the base case.", zh: "更高的终端利率成为基准情形。" }, why_it_happened: { en: "Wage growth is feeding into services inflation.", zh: "工资增长正传导至服务业通胀。" }, where_it_leads: { en: "Japanese bonds face further yield pressure.", zh: "日本国债收益率面临进一步上行。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as11", category: "policy", source: "商务部", parts: [
        { type: "seg", text: { en: "Taipei is drafting stricter export rules for advanced chips and servers, including end-user and end-use checks.", zh: "台湾正研拟更严格的高阶芯片与服务器出口规定，纳入最终用户与用途审查。" }, what_it_means: { en: "Dual-use controls now cover systems, not just chips.", zh: "两用管制从芯片延伸至系统。" }, why_it_happened: { en: "US pressure over chip diversion to China intensified.", zh: "美国对芯片流入中国的施压加剧。" }, where_it_leads: { en: "Server ODMs face longer compliance lead times.", zh: "服务器代工厂面临更长合规周期。" } },
        { type: "seg", text: { en: "Taiwan's November manufacturing PMI stayed at 58.6, but new export orders stalled at 50.0.", zh: "台湾11月制造业PMI维持58.6，但新出口订单指数降至50.0。" }, what_it_means: { en: "The export cycle is losing momentum.", zh: "出口周期动能正在减弱。" }, why_it_happened: { en: "Tighter screening is delaying shipments.", zh: "审查趋严导致交付延迟。" }, where_it_leads: { en: "Q1 growth could be dented by compliance friction.", zh: "一季度增长或受合规摩擦拖累。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as12", category: "policy", source: "韩国中央社", parts: [
        { type: "seg", text: { en: "South Korea confirmed it will keep rate decisions independent of the presidency after political pressure on the central bank.", zh: "韩国确认央行利率决策不受总统干预，回应对央行的政治施压。" }, what_it_means: { en: "Credibility is being defended explicitly.", zh: "央行可信度被明确捍卫。" }, why_it_happened: { en: "Expansionary fiscal Plans had raised concern over monetary financing.", zh: "扩张性财政计划引发货币化担忧。" }, where_it_leads: { en: "Korean bond yields may stay anchored.", zh: "韩债收益率或保持平稳。" } },
        { type: "seg", text: { en: "Australia and several Asian peers are weighing tighter policy as global inflation proves sticky.", zh: "澳洲与多个亚洲经济体因全球通胀黏性考虑收紧政策。" }, what_it_means: { en: "The regional tightening cycle is broadening.", zh: "区域加息周期正在扩散。" }, why_it_happened: { en: "US and European hikes raised the global rate floor.", zh: "欧美加息抬升全球利率中枢。" }, where_it_leads: { en: "Equity valuations face a persistent discount-rate drag.", zh: "股价估值面临持续贴现率压力。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      { id: "us1", category: "capital_market", source: "摩根大通", investment_advice: { en: "Use rebalancing-driven strength to trim crowded AI exposure, not to add leverage.", zh: "利用再平衡带来的强势削减拥挤的AI敞口，而非加杠杆。" }, parts: [
        { type: "seg", text: { en: "JPMorgan raised its year-end estimate of rebalancing-driven equity buying to 140 billion dollars from 100 billion.", zh: "摩根大通将年底再平衡带来的股票买盘预估从1000亿上调至1400亿美元。" }, what_it_means: { en: "Mechanical flows, not fundamentals, may lift stocks.", zh: "推动上涨的是机械资金流而非基本面。" }, why_it_happened: { en: "Pensions, sovereign funds and balanced funds are resetting weights.", zh: "养老金、主权基金与平衡基金正在调整配置。" }, where_it_leads: { en: "The support fades after year-end, leaving January exposed.", zh: "支撑在年末后消退，1月风险敞口上升。" } },
        { type: "seg", text: { en: "Anthropic's 12.8% surge took its value above 2 trillion dollars ahead of its December 21 Nasdaq-100 inclusion.", zh: "Anthropic大涨12.8%，市值突破2万亿美元，12月21日纳入纳斯达克100。" }, what_it_means: { en: "Index inclusion is concentrating AI weight further.", zh: "指数纳入进一步集中AI权重。" }, why_it_happened: { en: "Passive funds must buy on the inclusion date.", zh: "被动基金须在纳入日买入。" }, where_it_leads: { en: "Index concentration risk is rising.", zh: "指数集中度风险上升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us2", category: "capital_market", source: "彭博社", investment_advice: { en: "Treat AI credit growth as a systemic risk signal, not merely a sector story.", zh: "将AI信贷扩张视作系统性风险信号，而非单一行业故事。" }, parts: [
        { type: "seg", text: { en: "AI-chip collateral financing has swelled to 232 billion dollars, and Goldman Sachs and Morgan Stanley see 320–350 billion in 2027.", zh: "AI芯片抵押融资规模已达2320亿美元，高盛与摩根士丹利预计2027年增至3200至3500亿美元。" }, what_it_means: { en: "Leverage is now central to the AI trade.", zh: "杠杆已成为AI交易的核心。" }, why_it_happened: { en: "Capital-intensive data centres need debt beyond cash flow.", zh: "资本密集型数据中心需要超越现金流的债务。" }, where_it_leads: { en: "Depreciation and weak resale markets raise default risk.", zh: "折旧与二手市场疲弱推高违约风险。" } },
        { type: "seg", text: { en: "Micron added 36 billion dollars to its buyback authorization after record quarterly revenue of 63.6 billion.", zh: "美光在季度营收创636.1亿美元纪录后新增360亿美元回购授权。" }, what_it_means: { en: "Cash returns are being used to support the stock.", zh: "公司用现金回报支撑股价。" }, why_it_happened: { en: "Guidance disappointed despite a 366% revenue jump.", zh: "营收飙升366%但指引不及预期。" }, where_it_leads: { en: "Buybacks cannot fix a weakening demand outlook.", zh: "回购无法扭转需求前景转弱。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us3", category: "capital_market", source: "纽约时报", investment_advice: { en: "Favor IPOs with real revenue over story-driven listings in a rate-heavy market.", zh: "在高利率市场偏好有真实收入的IPO，而非故事驱动上市。" }, parts: [
        { type: "seg", text: { en: "Pfizer-backed oncology firm Artios Pharma filed for a US IPO under ticker DDR.", zh: "辉瑞支持的肿瘤药企Artios Pharma赴美IPO，股票代码DDR。" }, what_it_means: { en: "Biotech issuance is testing the new-issue window.", zh: "生物科技发行正在测试新股窗口。" }, why_it_happened: { en: "FDA approvals have revived investor interest in the sector.", zh: "FDA批准重燃投资者对该板块兴趣。" }, where_it_leads: { en: "Pricing will signal broader IPO appetite.", zh: "定价将反映更广泛的IPO意愿。" } },
        { type: "seg", text: { en: "DeepSeek is reportedly preparing a Shanghai listing at a valuation near 250 billion dollars.", zh: "据报道DeepSeek筹备上海上市，估值约2500亿美元。" }, what_it_means: { en: "AI valuations remain extreme even after a global reset.", zh: "AI估值在全球重估后仍处极端水平。" }, why_it_happened: { en: "Over 150 billion yuan was raised in two private rounds.", zh: "两轮私募融资累计超1500亿元。" }, where_it_leads: { en: "A landmark listing could reset the sector's benchmark.", zh: "标志性上市或重设板块估值基准。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us4", category: "stock", source: "华尔街日报", investment_advice: { en: "Keep quality and cash flow as the core; trade the AI rebound tactically.", zh: "以质量与现金流为核心，AI反弹仅作战术交易。" }, parts: [
        { type: "seg", text: { en: "The S&P 500 rose 1.46% to 7301.33, the Nasdaq 1.92% to 24888 and the Dow 1.23%, capping a 3.3% weekly gain.", zh: "标普500涨1.46%报7301.33点，纳指涨1.92%报24888点，道指涨1.23%，全周涨3.33%。" }, what_it_means: { en: "A sharp rebound followed a near-bear leg in AI names.", zh: "AI股接近熊市后迎来急剧反弹。" }, why_it_happened: { en: "Nvidia's nearly 12% jump restored risk appetite.", zh: "英伟达近12%的涨幅恢复风险偏好。" }, where_it_leads: { en: "Breadth, not the index, will confirm a durable bottom.", zh: "确认底部要看市场宽度而非指数。" } },
        { type: "seg", text: { en: "Nvidia remains roughly half below its October peak, having lost about 2.9 trillion dollars of market value.", zh: "英伟达较10月高点仍近乎腰斩，市值蒸发约2.9万亿美元。" }, what_it_means: { en: "The AI loser narrative is not fully reversed.", zh: "AI退潮叙事尚未完全逆转。" }, why_it_happened: { en: "Investors questioned the returns on massive capex.", zh: "投资者质疑巨额资本开支的回报。" }, where_it_leads: { en: "Earnings visibility matters more than daily price swings.", zh: "盈利能见度比日内波动更关键。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us5", category: "stock", source: "彭博社", investment_advice: { en: "Accumulate quality semiconductor equipment on weakness; avoid leveraged chip borrowers.", zh: "逢低吸纳优质半导体设备股，回避高杠杆芯片借款方。" }, parts: [
        { type: "seg", text: { en: "The Philadelphia semiconductor index surged 6% as Nvidia, Broadcom and memory names rebounded sharply.", zh: "费城半导体指数暴涨6%，英伟达、博通与存储股大幅反弹。" }, what_it_means: { en: "Short covering is amplifying the move.", zh: "空头回补放大涨幅。" }, why_it_happened: { en: "Oversold technicals and a short squeeze aligned.", zh: "超卖技术面与逼空行情共振。" }, where_it_leads: { en: "Sustainable gains require AI capex confirmation.", zh: "持续上涨需AI资本开支确认。" } },
        { type: "seg", text: { en: "Wolfspeed jumped 37% premarket after Micron took a 200-million-dollar stake at a 20% premium for HBM packaging.", zh: "美光溢价20%入股2亿美元布局HBM封装，Wolfspeed盘前暴涨37%。" }, what_it_means: { en: "Strategic capital is validating advanced packaging.", zh: "战略资本正在验证先进封装价值。" }, why_it_happened: { en: "The deal also cuts Wolfspeed's interest bill by 100 million a year.", zh: "交易每年为Wolfspeed节省1亿美元利息。" }, where_it_leads: { en: "SiC and packaging suppliers stay in focus.", zh: "碳化硅与封装供应商持续受关注。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us6", category: "stock", source: "金融时报", investment_advice: { en: "Trim mega-cap concentration; rotate toward value and defensives.", zh: "削减巨头集中度，向价值与防御板块轮动。" }, parts: [
        { type: "seg", text: { en: "The Dow's 30 components all fell in one session earlier in the week, with banks and retailers among the biggest drags.", zh: "道指30只成分股曾单日全线下跌，银行与零售股拖累最大。" }, what_it_means: { en: "Selling was broad, not confined to technology.", zh: "抛售范围广泛，不局限于科技。" }, why_it_happened: { en: "Rate-hike fears hit rate-sensitive and consumer names.", zh: "加息担忧冲击利率敏感与消费股。" }, where_it_leads: { en: "Defensive rotation may extend into 2027.", zh: "防御性轮动或延续至2027年。" } },
        { type: "seg", text: { en: "Nike plans to freeze hiring and cut travel as sales keep declining, underscoring consumer softness.", zh: "耐克计划冻结招聘并削减差旅，销售持续下滑。" }, what_it_means: { en: "Discretionary demand is under pressure.", zh: "可选消费需求承压。" }, why_it_happened: { en: "Weak orders and inventory forced cost action.", zh: "订单疲弱与库存压力迫使降本。" }, where_it_leads: { en: "Earnings downgrades remain a risk for retailers.", zh: "零售股盈利下修风险仍存。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us7", category: "macro", source: "美国国会预算办公室", parts: [
        { type: "seg", text: { en: "The CBO lifted its 2026 US growth forecast to 2.6% from 2.2% and sees inflation above its earlier path.", zh: "美国国会预算办公室将2026年增长预期从2.2%上调至2.6%，并上调通胀路径。" }, what_it_means: { en: "Stronger growth keeps rates higher for longer.", zh: "更强增长令利率维持高位更久。" }, why_it_happened: { en: "Consumer resilience and AI investment supported activity.", zh: "消费韧性与AI投资支撑经济活动。" }, where_it_leads: { en: "The 2027 rate path skews upward.", zh: "2027年利率路径偏上行。" } },
        { type: "seg", text: { en: "The University of Michigan's December consumer sentiment reading came in at 56.4, highlighting a gap between hard data and confidence.", zh: "密歇根大学12月消费者信心指数为56.4，硬数据与信心之间存在落差。" }, what_it_means: { en: "Household optimism lags spending.", zh: "居民乐观情绪落后于支出。" }, why_it_happened: { en: "Price and rate worries weigh on sentiment.", zh: "物价与利率担忧压制信心。" }, where_it_leads: { en: "Consumption could slow if confidence keeps falling.", zh: "信心持续下滑或拖累消费。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us8", category: "macro", source: "华尔街见闻", parts: [
        { type: "seg", text: { en: "The 10-year Treasury yield held near 4.98% and the two-year near 4.81%, both up on the week.", zh: "美国10年期国债收益率约4.98%，2年期约4.81%，全周均上行。" }, what_it_means: { en: "The bond market is repricing a higher terminal rate.", zh: "债市正在重估更高的终端利率。" }, why_it_happened: { en: "Hawkish Fed signals and stronger growth data dominated.", zh: "鹰派美联储信号与强劲增长数据主导。" }, where_it_leads: { en: "High yields cap equity multiple expansion.", zh: "高收益率限制股票估值扩张。" } },
        { type: "seg", text: { en: "November retail sales were flat while industrial production fell for the first time in three months.", zh: "美国11月零售销售持平，制造业产值三个月来首次下降。" }, what_it_means: { en: "Growth is losing breadth beneath the surface.", zh: "增长的表面之下宽度减弱。" }, why_it_happened: { en: "Lower gasoline sales masked stronger other spending.", zh: "汽油销售下滑掩盖其他消费强劲。" }, where_it_leads: { en: "Mixed data keeps the Fed on hold but hawkish.", zh: "喜忧参半的数据令美联储按兵不动但偏鹰。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us9", category: "macro", source: "东方财富", parts: [
        { type: "seg", text: { en: "WTI crude rose over 5% and Brent over 6% on the week after tanker attacks in the Middle East.", zh: "中东油轮遇袭后，全周美油涨超5%，布油涨超6%。" }, what_it_means: { en: "Energy is re-emerging as an inflation risk.", zh: "能源重新成为通胀风险源。" }, why_it_happened: { en: "Supply fears outweighed weak demand signals.", zh: "供应担忧盖过需求疲弱信号。" }, where_it_leads: { en: "Higher oil complicates the Fed's inflation task.", zh: "油价上行增加美联储控通胀难度。" } },
        { type: "seg", text: { en: "Goldman Sachs expects Brent to fall to around 70 dollars a barrel by end-2027 as supply normalizes.", zh: "高盛预计到2027年底布伦特原油将回落至每桶70美元区间。" }, what_it_means: { en: "The current spike is seen as temporary.", zh: "当前油价上涨被视为暂时。" }, why_it_happened: { en: "New supply and demand destruction should rebalance markets.", zh: "新增供应与需求破坏将再平衡市场。" }, where_it_leads: { en: "Energy equities may be a fade, not a buy.", zh: "能源股或宜逢高减持而非追买。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us10", category: "policy", source: "美联储", parts: [
        { type: "seg", text: { en: "The Fed hiked 25 basis points to 4.00–4.25%, its second increase since restarting tightening in September.", zh: "美联储加息25个基点至4.00%-4.25%，为9月重启紧缩以来第二次加息。" }, what_it_means: { en: "The easing cycle is firmly over.", zh: "宽松周期已彻底结束。" }, why_it_happened: { en: "Core inflation remains well above the 2% goal.", zh: "核心通胀仍远高于2%目标。" }, where_it_leads: { en: "Markets price another hike in January.", zh: "市场预期1月再次加息。" } },
        { type: "seg", text: { en: "The dot plot shows most officials expecting two more hikes in 2027, with the median rate at 4.6% by end-year.", zh: "点阵图显示多数官员预计2027年再加息两次，年底利率中值4.6%。" }, what_it_means: { en: "A higher-for-longer regime is now official.", zh: "更高更久的利率体制已获官方确认。" }, why_it_happened: { en: "AI-related demand was flagged as a new inflation variable.", zh: "AI相关需求被列为新的通胀变量。" }, where_it_leads: { en: "Long-duration equities face a structural discount.", zh: "长久期股票面临结构性折价。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us11", category: "policy", source: "路透社", parts: [
        { type: "seg", text: { en: "Commerce Secretary Lutnick said new rules will require chipmakers to embed location-verification software within weeks.", zh: "美国商务部长卢特尼克称数周内将出台新规，要求芯片嵌入位置验证软件。" }, what_it_means: { en: "Enforcement is shifting from paperwork to technology.", zh: "执法正从纸面审查转向技术验证。" }, why_it_happened: { en: "Lawmakers demanded answers on chips reaching China.", zh: "议员追问先进芯片如何流入中国。" }, where_it_leads: { en: "Compliance costs rise for global chip vendors.", zh: "全球芯片厂商合规成本上升。" } },
        { type: "seg", text: { en: "The Senate Banking Committee grilled officials over export controls while Nvidia faced separate scrutiny on chip diversion.", zh: "参议院银行委员会就出口管制质询官员，英伟达因芯片流向受额外审查。" }, what_it_means: { en: "Tech policy is now a bipartisan political risk.", zh: "科技政策成为两党共同的政治风险。" }, why_it_happened: { en: "National-security concerns dominate the agenda.", zh: "国家安全议题主导议程。" }, where_it_leads: { en: "Expect tighter rules irrespective of administration.", zh: "无论政府更迭，规则料持续收紧。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us12", category: "policy", source: "彭博社", parts: [
        { type: "seg", text: { en: "OpenAI proposed a federal AI regulator and an international body to coordinate global rules.", zh: "OpenAI提议美国成立联邦AI监管机构，并设立国际组织协调全球规则。" }, what_it_means: { en: "Industry is seeking predictable guardrails.", zh: "行业寻求可预期的监管框架。" }, why_it_happened: { en: "Patchwork state laws are raising compliance complexity.", zh: "各州分散立法推高合规复杂度。" }, where_it_leads: { en: "Regulation may favour well-resourced incumbents.", zh: "监管或利好资源雄厚的头部企业。" } },
        { type: "seg", text: { en: "The US created a licensing exception for commercial space activity, easing rules for private launches.", zh: "美国为商业航天活动设立许可例外条款，放松私营发射监管。" }, what_it_means: { en: "Deregulation is targeting strategic growth sectors.", zh: "放松监管瞄准战略增长行业。" }, why_it_happened: { en: "Officials want to speed up space commercialization.", zh: "管理层希望加快航天商业化。" }, where_it_leads: { en: "Space supply-chain firms gain a policy tailwind.", zh: "航天供应链企业获政策助力。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] },
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      { id: "eu1", category: "capital_market", source: "彭博社", parts: [
        { type: "seg", text: { en: "MTU Aero Engines fell 9.5% as it weighed a rival bid for Melrose Industries, owner of GKN Aerospace.", zh: "MTU航空发动机考虑竞购GKN母公司Melrose，股价下跌9.5%。" }, what_it_means: { en: "Consolidation is returning to European aerospace.", zh: "欧洲航空航天业整合重启。" }, why_it_happened: { en: "Scale is needed to compete with US and Asian rivals.", zh: "规模扩张是与美亚对手竞争的必然。" }, where_it_leads: { en: "Defence and engine suppliers may re-rate on deals.", zh: "国防与发动机供应商或因并购重估。" } },
        { type: "seg", text: { en: "Volvo Cars agreed to sell most of its Ghent plant to a Geely joint venture, narrowing its European manufacturing footprint.", zh: "沃尔沃汽车同意将根特工厂大部分出售给吉利合资企业。" }, what_it_means: { en: "Chinese ownership of European auto assets is deepening.", zh: "中国资本对欧洲汽车资产的掌控加深。" }, why_it_happened: { en: "Cost pressure and EV investment needs forced restructuring.", zh: "成本压力与电动化投资迫使重组。" }, where_it_leads: { en: "Expect more cross-border asset swaps.", zh: "预计更多跨境资产置换。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu2", category: "capital_market", source: "摩根大通", parts: [
        { type: "seg", text: { en: "JPMorgan cut Stellantis to underweight with a two-euro target, sending shares down about 5%.", zh: "摩根大通将Stellantis下调至减持，目标价2欧元，股价跌约5%。" }, what_it_means: { en: "The sell-side is capitulating on European autos.", zh: "卖方对欧洲汽车股转向悲观。" }, why_it_happened: { en: "Production cuts and Chinese competition are eroding margins.", zh: "减产与中国竞争侵蚀利润率。" }, where_it_leads: { en: "Barclays' recent upgrade to neutral looks isolated.", zh: "巴克莱近期上调至中立显得孤立。" } },
        { type: "seg", text: { en: "Stellantis will cut output at nine plants in the first quarter of 2027 to reduce inventory.", zh: "Stellantis将于2027年一季度削减九座工厂产量以降低库存。" }, what_it_means: { en: "Demand is weaker than nameplate capacity implies.", zh: "需求弱于名义产能所暗示的水平。" }, why_it_happened: { en: "EV transition costs and tariffs squeezed volumes.", zh: "电动化成本与关税挤压销量。" }, where_it_leads: { en: "Supplier orders and jobs are at risk.", zh: "供应商订单与就业面临风险。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu3", category: "capital_market", source: "瑞银", parts: [
        { type: "seg", text: { en: "UBS stays constructive on European equities, citing reasonable valuations and increasingly diverse earnings growth.", zh: "瑞银仍看好欧股，理由是估值合理且盈利增长来源日益多元。" }, what_it_means: { en: "Europe's discount to the US is seen as warranted support.", zh: "欧股相对美股的折价被视为支撑。" }, why_it_happened: { en: "Bank and healthcare earnings have broadened the base.", zh: "银行与医疗盈利拓宽了增长基础。" }, where_it_leads: { en: "Fund flows could rotate from the US to Europe.", zh: "资金或从美国轮动至欧洲。" } },
        { type: "seg", text: { en: "The STOXX 600 ended the week roughly flat after a five-day slide, then a two-day rebound.", zh: "欧洲斯托克600在连跌五日后两日反弹，全周基本持平。" }, what_it_means: { en: "Volatility is high but direction is unresolved.", zh: "波动加剧但方向未明。" }, why_it_happened: { en: "US sentiment drove the reversal more than local news.", zh: "美国情绪而非本地消息主导反转。" }, where_it_leads: { en: "Thin year-end volumes may exaggerate moves.", zh: "年末清淡成交或放大波动。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu4", category: "stock", source: " WiseWallet", parts: [
        { type: "seg", text: { en: "The STOXX 600 rose 1.2% to 644.3, with the DAX up 1.2%, CAC 40 up 1.1% and FTSE 100 up 1.05%.", zh: "欧洲斯托克600涨1.2%至644.3点，德国DAX涨1.2%，法国CAC40涨1.1%，英国富时100涨1.05%。" }, what_it_means: { en: "European indices track Wall Street more than local earnings.", zh: "欧股走势更跟随美股而非本地盈利。" }, why_it_happened: { en: "A US tech rally lifted sentiment late in the session.", zh: "美股科技尾盘反弹提振情绪。" }, where_it_leads: { en: "Correlation risk leaves Europe exposed to a US reversal.", zh: "高相关性令欧洲易受美股反转冲击。" } },
        { type: "seg", text: { en: "Chipmakers Infineon and ASML rose 3.6% and 1.2%, shrugging off Micron's soft outlook.", zh: "芯片股英飞凌涨3.6%，阿斯麦涨1.2%，无视美光疲弱指引。" }, what_it_means: { en: "European semis are decoupling from US memory worries.", zh: "欧洲半导体与美国存储担忧脱钩。" }, why_it_happened: { en: "Auto and industrial demand supports the order book.", zh: "汽车与工业需求支撑订单。" }, where_it_leads: { en: "Relative strength may persist into 2027.", zh: "相对强势或延续至2027年。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu5", category: "stock", source: "新华社", parts: [
        { type: "seg", text: { en: "London's FTSE 100 rose 0.95% to 10,596, led by Polar Capital, Computacenter and Barclays.", zh: "伦敦富时100涨0.95%至10596点，极地资本、康普塔森特与巴克莱领涨。" }, what_it_means: { en: "Financials and tech services are driving UK gains.", zh: "金融与科技服务驱动英股上涨。" }, why_it_happened: { en: "Higher rates improved bank margin expectations.", zh: "加息改善银行息差预期。" }, where_it_leads: { en: "FTSE's value tilt suits a high-rate world.", zh: "富时价值风格适配高利率环境。" } },
        { type: "seg", text: { en: "Puma plunged 14.5% after cutting its outlook, while Burberry and Kingfisher also fell sharply.", zh: "彪马因下调财测暴跌14.5%，博柏利与翠丰集团亦大跌。" }, what_it_means: { en: "Consumer discretionary remains the weak link.", zh: "可选消费仍是薄弱环节。" }, why_it_happened: { en: "Weak licensing income and demand hit guidance.", zh: "授权收入与需求疲弱冲击指引。" }, where_it_leads: { en: "Earnings downgrades may continue into Q1.", zh: "盈利下修或延续至一季度。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu6", category: "stock", source: "投资网", parts: [
        { type: "seg", text: { en: "Banks extended gains after the ECB hike, with BNP Paribas up 1.6% and Spanish IBEX 35 up 1.1%.", zh: "欧洲央行加息后银行股延续涨势，法国巴黎银行涨1.6%，西班牙IBEX35涨1.1%。" }, what_it_means: { en: "Higher policy rates support net interest margins.", zh: "政策利率上行支撑净息差。" }, why_it_happened: { en: "Borrowing costs moved above the neutral range.", zh: "借贷成本升破中性区间。" }, where_it_leads: { en: "Bank earnings should stay resilient in 2027.", zh: "银行盈利在2027年料保持韧性。" } },
        { type: "seg", text: { en: "German defence name Rheinmetall slipped 1.3% after the recent rally, while Novo's obesity-drug approval lifted healthcare.", zh: "德国军工股莱茵金属在近期上涨后回落1.3%，诺和诺德减肥药获批提振医疗板块。" }, what_it_means: { en: "Leadership is rotating within Europe.", zh: "欧洲板块领导权正在轮动。" }, why_it_happened: { en: "Profit-taking hit defence while pharma got a catalyst.", zh: "军工遭获利了结，医药获催化。" }, where_it_leads: { en: "Diversification across sectors is warranted.", zh: "跨行业分散配置更为可取。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu7", category: "macro", source: "欧盟统计局", parts: [
        { type: "seg", text: { en: "Euro-area inflation eased to 3.7% in November from 4%, but the ECB still sees 3.1% average inflation in 2026 and 2027.", zh: "欧元区11月通胀从4%回落至3.7%，但欧洲央行预计2026与2027年平均通胀仍达3.1%。" }, what_it_means: { en: "Disinflation is too slow for early rate cuts.", zh: "去通胀速度不足以支持早期降息。" }, why_it_happened: { en: "Energy costs are feeding into core prices.", zh: "能源成本正传导至核心通胀。" }, where_it_leads: { en: "Rates will stay restrictive through 2027.", zh: "利率将在2027年维持限制性。" } },
        { type: "seg", text: { en: "The ECB expects inflation to return to its 2% target only in 2029.", zh: "欧洲央行预计通胀要到2029年才回到2%目标。" }, what_it_means: { en: "The inflation problem is structural, not transitory.", zh: "通胀问题是结构性而非暂时。" }, why_it_happened: { en: "Energy and wage pressures are embedded.", zh: "能源与工资压力已根深蒂固。" }, where_it_leads: { en: "Long-end yields face an upward bias.", zh: "长端收益率面临上行压力。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu8", category: "macro", source: "德国央行", parts: [
        { type: "seg", text: { en: "Bundesbank raised its 2027 growth forecast while warning that inflation stickiness remains a risk.", zh: "德国央行上调2027年增长预期，同时警告通胀黏性风险。" }, what_it_means: { en: "Growth and inflation risks are both skewed up.", zh: "增长与通胀风险均偏上行。" }, why_it_happened: { en: "Fiscal support and easing energy shocks helped activity.", zh: "财政支持与能源冲击缓解支撑活动。" }, where_it_leads: { en: "The ECB has little room to pivot dovish.", zh: "欧洲央行转向鸽派空间有限。" } },
        { type: "seg", text: { en: "Germany's DAX gained about 0.6% over the week despite early losses, reflecting resilience in industrial names.", zh: "德国DAX全周仍涨约0.6%，工业股展现韧性。" }, what_it_means: { en: "Equities are looking past the rate cycle.", zh: "股市正淡化利率周期影响。" }, why_it_happened: { en: "Export orders and defence spending supported earnings.", zh: "出口订单与国防开支支撑盈利。" }, where_it_leads: { en: "DAX may outperform other European indices.", zh: "DAX或跑赢其他欧洲指数。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu9", category: "macro", source: "巴克莱", parts: [
        { type: "seg", text: { en: "Barclays upgraded European autos to neutral, its least bearish stance in five years, but structural issues persist.", zh: "巴克莱将欧洲汽车股上调至中立，为五年来最不悲观立场，但结构性问题仍在。" }, what_it_means: { en: "Valuations, not fundamentals, drove the call.", zh: "该判断由估值而非基本面驱动。" }, why_it_happened: { en: "The sector has fallen 20% this year on tariffs and EV costs.", zh: "该板块今年因关税与电动化成本下跌20%。" }, where_it_leads: { en: "A contrarian bounce is possible, not a re-rating.", zh: "或现逆向反弹，但难言重估。" } },
        { type: "seg", text: { en: "European telecoms drew interest as Kepler Cheuvreux saw limited threat from Starlink direct-to-device technology.", zh: "Kepler Cheuvreux认为星链直连手机威胁有限，欧洲电信股受关注。" }, what_it_means: { en: "Incumbent networks retain a defensive moat.", zh: "现有网络仍具防御性护城河。" }, why_it_happened: { en: "Spectrum and regulation slow new entrants.", zh: "频谱与监管延缓新进入者。" }, where_it_leads: { en: "Telecoms may be a low-beta holding.", zh: "电信股可作为低贝塔配置。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu10", category: "policy", source: "欧洲央行", parts: [
        { type: "seg", text: { en: "The ECB raised all three key rates by 25 basis points, lifting the deposit rate to 2.75% and entering mildly restrictive territory.", zh: "欧洲央行三大关键利率上调25个基点，存款利率升至2.75%，进入轻度限制性区间。" }, what_it_means: { en: "The tightening cycle is not yet over.", zh: "紧缩周期尚未结束。" }, why_it_happened: { en: "Energy-driven inflation required a firm response.", zh: "能源驱动的通胀需要坚决应对。" }, where_it_leads: { en: "Borrowing costs stay elevated through 2027.", zh: "借贷成本将在2027年维持高位。" } },
        { type: "seg", text: { en: "Lagarde signaled a data-dependent, meeting-by-meeting approach without pre-committing to further hikes.", zh: "拉加德表示将依赖数据逐次会议决策，不预先承诺进一步加息。" }, what_it_means: { en: "Markets took relief from the lack of hawkish guidance.", zh: "市场因缺乏鹰派指引而松口气。" }, why_it_happened: { en: "The hike was fully priced in advance.", zh: "加息已被市场充分消化。" }, where_it_leads: { en: "Equities can rally on a soft tone despite hikes.", zh: "即便加息，温和措辞仍可提振股市。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu11", category: "policy", source: "英格兰银行", parts: [
        { type: "seg", text: { en: "The Bank of England held rates at 4% in a 5–4 vote, defying expectations of another increase.", zh: "英格兰银行以5比4投票维持利率4%不变，出乎市场预期。" }, what_it_means: { en: "The UK is diverging from the ECB and Fed.", zh: "英国与欧洲央行及美联储分化。" }, why_it_happened: { en: "Growth weakness argued against further tightening.", zh: "增长疲弱反对进一步收紧。" }, where_it_leads: { en: "Sterling faces pressure against the dollar.", zh: "英镑兑美元面临压力。" } },
        { type: "seg", text: { en: "UK finance ministry and regulators were asked to prepare for a longer period of high rates.", zh: "英国财政部与监管机构被要求为更长时间的高利率做准备。" }, what_it_means: { en: "Fiscal planning assumes no quick relief.", zh: "财政规划假设不会快速宽松。" }, why_it_happened: { en: "Persistent services inflation limits policy flexibility.", zh: "服务业通胀黏性限制政策灵活性。" }, where_it_leads: { en: "Mortgage and consumer stress may linger.", zh: "房贷与消费者压力或持续。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu12", category: "policy", source: "德意志银行", parts: [
        { type: "seg", text: { en: "Deutsche Bank called December's ECB increase the last of the cycle, absent broad evidence of energy pass-through.", zh: "德意志银行称若无能源广泛传导证据，12月加息将是本轮最后一次。" }, what_it_means: { en: "A dovish pivot is being priced for 2027.", zh: "市场正为2027年转鸽定价。" }, why_it_happened: { en: "Core inflation has not yet responded fully to energy.", zh: "核心通胀尚未完全跟随能源上涨。" }, where_it_leads: { en: "Front-end yields may peak sooner than expected.", zh: "短端收益率或早于预期见顶。" } },
        { type: "seg", text: { en: "The ECB's staff projections show inflation falling to 2.3% in 2028 and 2% in 2029.", zh: "欧洲央行工作人员预计2028年通胀降至2.3%，2029年回到2%。" }, what_it_means: { en: "The path to target is unusually long.", zh: "回归目标的路径异常漫长。" }, why_it_happened: { en: "Supply shocks have proven persistent.", zh: "供给冲击持续性强。" }, where_it_leads: { en: "Long breakevens may stay elevated.", zh: "长期盈亏平衡通胀率或维持高位。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] }
  },
  tech_ai: { name: { en: "Technology & AI", zh: "科技与AI" }, icon: "💻", sections: {
    tech_companies: { name: { en: "Tech Companies", zh: "科技公司动态" }, news: [
      { id: "tc1", category: "tech_companies", source: "华尔街见闻", parts: [
        { type: "seg", text: { en: "Nvidia extended payment terms to 364 days for Amazon and 90 days for Meta on large AI chip purchases.", zh: "英伟达向亚马逊提供最长364天的AI芯片付款期限，Meta获90天账期。" }, what_it_means: { en: "The vendor is financing its own demand.", zh: "供应商正在为自己的需求融资。" }, why_it_happened: { en: "Receivables doubled and collection periods rose from 51 to 64 days.", zh: "应收账款翻倍，平均回款周期从51天升至64天。" }, where_it_leads: { en: "Hidden leverage in AI capex is rising.", zh: "AI资本开支中的隐性杠杆上升。" } },
        { type: "seg", text: { en: "Nvidia shares jumped nearly 12% after Michael Burry closed his puts and bought long-dated calls.", zh: "英伟达大涨近12%，此前迈克尔·伯里平掉看跌期权并买入长期看涨期权。" }, what_it_means: { en: "The bounce is positioning-driven, not fundamental.", zh: "反弹由仓位驱动而非基本面。" }, why_it_happened: { en: "Burry said he was hedging a bear-market squeeze.", zh: "伯里称此举为防范熊市逼空。" }, where_it_leads: { en: "Volatility around AI names will remain extreme.", zh: "AI个股波动将保持剧烈。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "tc2", category: "tech_companies", source: "华尔街见闻", parts: [
        { type: "seg", text: { en: "Amazon CEO Jassy said 2026 capex will reach 220 billion dollars, with more planned for 2027.", zh: "亚马逊CEO称2026年资本支出将达2200亿美元，2027年还将增加。" }, what_it_means: { en: "Cash flow is being sacrificed for AI scale.", zh: "公司为AI规模牺牲现金流。" }, why_it_happened: { en: "AWS is seen as a future trillion-dollar revenue business.", zh: "AWS被视为未来万亿美元收入业务。" }, where_it_leads: { en: "Free cash flow will stay compressed for years.", zh: "自由现金流多年内将受压。" } },
        { type: "seg", text: { en: "Meta plans an enterprise AI assistant, Muse, in the first half of 2027 to monetize its 145-billion-dollar capex.", zh: "Meta计划2027年上半年推出企业AI助手Muse，以变现1450亿美元资本支出。" }, what_it_means: { en: "Monetization is catching up to spending.", zh: "变现正追赶支出。" }, why_it_happened: { en: "Investors are demanding returns on AI investment.", zh: "投资者要求AI投资回报。" }, where_it_leads: { en: "Enterprise software competition will intensify.", zh: "企业软件竞争将加剧。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "tc3", category: "tech_companies", source: "网易财经", parts: [
        { type: "seg", text: { en: "Microsoft moved its post-quantum encryption deadline to end-2027, two years earlier than planned.", zh: "微软将后量子加密部署期限提前至2027年底，比原计划提前两年。" }, what_it_means: { en: "Quantum risk is being treated as imminent.", zh: "量子威胁被视为迫近。" }, why_it_happened: { en: "Agentic AI lowers the barrier to sophisticated attacks.", zh: "智能体AI降低复杂攻击门槛。" }, where_it_leads: { en: "Cybersecurity spending becomes a structural growth area.", zh: "网络安全支出成为结构性增长领域。" } },
        { type: "seg", text: { en: "JPMorgan CEO Dimon wants the bank post-quantum ready by July 1 next year, pulling suppliers along.", zh: "摩根大通CEO要求2027年7月1日前完成后量子加密准备，并推动供应商跟进。" }, what_it_means: { en: "Financial infrastructure is leading the migration.", zh: "金融基础设施引领迁移。" }, why_it_happened: { en: "Systemic risk demands early action.", zh: "系统性风险要求提前行动。" }, where_it_leads: { en: "Migration costs will absorb tech budgets.", zh: "迁移成本将占用科技预算。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] },
    market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
      { id: "mc1", category: "market_commentary", source: "摩根士丹利", parts: [
        { type: "seg", text: { en: "Morgan Stanley's Wilson says the Fed's hawkish peak is behind us and recommends buying the second support test.", zh: "摩根士丹利威尔逊称美联储鹰派已见顶，建议利用二次探底布局。" }, what_it_means: { en: "Financial conditions, not the dots, are the signal.", zh: "金融条件而非点阵图才是信号。" }, why_it_happened: { en: "Two-year yields fell despite a hike; S&P EPS upgrades run 10%.", zh: "加息后两年期收益率反降，标普盈利上调10%。" }, where_it_leads: { en: "Semis and AI infrastructure may stabilize in 2027.", zh: "半导体与AI基建2027年有望企稳。" } },
        { type: "seg", text: { en: "Wilson forecasts 14% S&P 500 EPS growth for 2027 versus consensus mid-single-digit contraction.", zh: "威尔逊预测2027年标普500盈利增长14%，而市场预期中个位数萎缩。" }, what_it_means: { en: "He is positioned well ahead of consensus.", zh: "其观点显著领先市场共识。" }, why_it_happened: { en: "Valuations at 16.7 times look cheap to his model.", zh: "16.7倍市盈率在其模型中偏低。" }, where_it_leads: { en: "A bull case hinges on earnings delivery.", zh: "多头逻辑取决于盈利兑现。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "mc2", category: "market_commentary", source: "高盛", parts: [
        { type: "seg", text: { en: "Goldman projects global AI capital spending of 1.8 trillion dollars in 2027, higher in size but slower in growth.", zh: "高盛预计2027年全球AI资本开支1.8万亿美元，规模更高但增速放缓。" }, what_it_means: { en: "The spending plateau is the key equity variable.", zh: "开支增速见顶是股票关键变量。" }, why_it_happened: { en: "Diminishing returns are appearing after two years of build-out.", zh: "两年建设后边际回报下降。" }, where_it_leads: { en: "Rotation from hardware to applications is likely.", zh: "从硬件转向应用成大概率。" } },
        { type: "seg", text: { en: "Goldman upgraded semiconductors, healthcare and consumer services to overweight, while cutting tech hardware to neutral.", zh: "高盛将半导体、医疗与消费者服务上调至超配，科技硬件下调至中性。" }, what_it_means: { en: "The AI trade is being re-underwritten.", zh: "AI交易正在被重新定价。" }, why_it_happened: { en: "Valuation and positioning matter as much as growth.", zh: "估值与仓位同增长一样重要。" }, where_it_leads: { en: "Barbell strategies are the institutional consensus.", zh: "杠铃策略成为机构共识。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "mc3", category: "market_commentary", source: "美国银行", parts: [
        { type: "seg", text: { en: "Bank of America named gold the top asset for 2027 with a 5,000-dollar target.", zh: "美国银行将黄金列为2027年最优资产，目标价5000美元。" }, what_it_means: { en: "Real-asset hedges are being favored over duration.", zh: "实物资产对冲优于久期资产。" }, why_it_happened: { en: "Fiscal stress and persistent inflation erode confidence in paper assets.", zh: "财政压力与持续通胀削弱纸币资产信心。" }, where_it_leads: { en: "Central-bank buying should keep gold bid.", zh: "央行购金将继续支撑金价。" } },
        { type: "seg", text: { en: "Wall Street's initial Anthropic coverage averages a 159-dollar target, with 2028 adjusted profitability expected.", zh: "华尔街对Anthropic初始覆盖平均目标价159美元，预计2028年实现调整后盈利。" }, what_it_means: { en: "Analysts are modeling hypergrowth into the outer years.", zh: "分析师将超高增长预期推至远期。" }, why_it_happened: { en: "Enterprise AI penetration is still very low.", zh: "企业AI渗透率仍极低。" }, where_it_leads: { en: "Lock-up expiries and OpenAI competition are key risks.", zh: "解禁潮与OpenAI竞争是主要风险。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] }
  }
},
  intl_politics: { name: { en: "International Politics", zh: "国际政治" }, icon: "🌐", sections: {
    china_us: { name: { en: "China-US Relations", zh: "中美关系" }, news: [
      { id: "cu1", category: "china_us", source: "央视新闻", parts: [
        { type: "seg", text: { en: "President Xi and President Trump met for the fourth time in 2026 on the sidelines of the G20 in Miami.", zh: "习近平主席与特朗普总统在迈阿密G20峰会期间实现2026年第四次会晤。" }, what_it_means: { en: "The relationship is being managed toward stability.", zh: "中美关系正被管理向稳定。" }, why_it_happened: { en: "Both sides sought to reduce friction ahead of 2027.", zh: "双方希望在2027年前减少摩擦。" }, where_it_leads: { en: "A working channel lowers tail risk.", zh: "工作机制降低尾部风险。" } },
        { type: "seg", text: { en: "Trump said the US is open to exporting more chips to China and signaled firm opposition to Taiwan independence moves.", zh: "特朗普称愿向中国出口更多芯片，并对台独举动表达明确反对。" }, what_it_means: { en: "Pragmatism is tempering the tech hawks.", zh: "务实主义正在制约科技强硬派。" }, why_it_happened: { en: "Mutual commercial interests favor controlled trade.", zh: "共同商业利益支持受控贸易。" }, where_it_leads: { en: "Chip restrictions may ease at the margin, not end.", zh: "芯片限制或边际放松而非取消。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cu2", category: "china_us", source: "路透社", parts: [
        { type: "seg", text: { en: "The US will require location-verification software in chips within weeks, targeting diversion to restricted countries.", zh: "美国数周内将要求芯片嵌入位置验证软件，以管控流向受限制国家。" }, what_it_means: { en: "Export control is moving into the product itself.", zh: "出口管制正嵌入产品本身。" }, why_it_happened: { en: "Enforcement gaps were exposed in congressional testimony.", zh: "国会听证暴露执法漏洞。" }, where_it_leads: { en: "Compliance costs will be passed down the chain.", zh: "合规成本将沿产业链传导。" } },
        { type: "seg", text: { en: "China said mutually beneficial cooperation serves both sides, while reiterating its stance on US chip supplies.", zh: "中方表示互利合作符合双方共同利益，并重申在美输华芯片问题上的立场。" }, what_it_means: { en: "Beijing is keeping the door open.", zh: "中方保持对话大门敞开。" }, why_it_happened: { en: "Tech needs and export markets argue for de-escalation.", zh: "技术需求与出口市场需要降温。" }, where_it_leads: { en: "A managed tech pipeline remains possible.", zh: "受控技术贸易仍有空间。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] },
    geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
      { id: "gp1", category: "geopolitics", source: "路透社", parts: [
        { type: "seg", text: { en: "A tanker caught fire east of the Strait of Hormuz as Iran reported the incident, keeping energy risk premia elevated.", zh: "伊朗称霍尔木兹海峡以东一艘油轮起火，能源风险溢价维持高位。" }, what_it_means: { en: "Shipping security remains the dominant oil variable.", zh: "航运安全仍是油价主导变量。" }, why_it_happened: { en: "Regional tensions have repeatedly targeted energy infrastructure.", zh: "地区紧张反复波及能源设施。" }, where_it_leads: { en: "Volatile oil complicates the inflation outlook.", zh: "油价波动增加通胀前景难度。" } },
        { type: "seg", text: { en: "Eight foreign ministers including Germany, France and the UK met in Berlin to call for preventing further Gulf escalation.", zh: "德法英等八国外长在柏林开会，呼吁防止海湾局势进一步升级。" }, what_it_means: { en: "Diplomatic pressure is being coordinated.", zh: "外交施压正在协调。" }, why_it_happened: { en: "Escalation threatens global energy flows.", zh: "局势升级威胁全球能源流动。" }, where_it_leads: { en: "Oil stabilized modestly on the statement.", zh: "声明令油价小幅企稳。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "gp2", category: "geopolitics", source: "商业周刊", parts: [
        { type: "seg", text: { en: "Commerce Secretary Lutnick warned that a Chinese move on Taiwan would be deeply disruptive, underscoring chip dependence.", zh: "商务部长卢特尼克警告若中国大陆攻台将造成严重冲击，凸显芯片依赖。" }, what_it_means: { en: "Taiwan risk is now a market-pricing factor.", zh: "台海风险已成为定价因素。" }, why_it_happened: { en: "Most advanced chips are made on the island.", zh: "多数先进芯片在台湾生产。" }, where_it_leads: { en: "Supply-chain diversification will accelerate.", zh: "供应链多元化将加速。" } },
        { type: "seg", text: { en: "US officials described 1.2 billion dollars of chips and hardware reaching China via regional networks over 18 months.", zh: "美国官员称18个月内约12亿美元芯片与硬件经区域网络流入中国。" }, what_it_means: { en: "Controls are porous without allied enforcement.", zh: "缺乏盟友执法时管制存在漏洞。" }, why_it_happened: { en: "Transshipment routes exploited enforcement lags.", zh: "转运渠道利用执法滞后。" }, where_it_leads: { en: "Expect tighter end-user screening across Asia.", zh: "亚洲最终用户审查将趋严。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] },
    intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
      { id: "io1", category: "intl_orgs", source: "央视新闻", parts: [
        { type: "seg", text: { en: "The G20 summit in Miami closed with China pushing open growth, multilateralism and energy transition.", zh: "迈阿密G20峰会闭幕，中国倡导开放增长、多边主义与能源转型。" }, what_it_means: { en: "Multilateral framing is regaining policy relevance.", zh: "多边框架重获政策 relevance。" }, why_it_happened: { en: "Fragmentation risks are weighing on global growth.", zh: "碎片化风险拖累全球增长。" }, where_it_leads: { en: "Coordination may ease trade tensions at the margin.", zh: "协调或边际缓解贸易紧张。" } },
        { type: "seg", text: { en: "Leaders emphasized support for Global South financing and technology access.", zh: "与会领导人强调为全球南方提供资金与技术支援。" }, what_it_means: { en: "Development finance is becoming a strategic tool.", zh: "发展融资正成为战略工具。" }, why_it_happened: { en: "Emerging markets face high funding costs.", zh: "新兴市场面临高融资成本。" }, where_it_leads: { en: "Multilateral lending may expand in 2027.", zh: "多边贷款2027年或扩张。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "io2", category: "intl_orgs", source: "国际能源署", parts: [
        { type: "seg", text: { en: "The IEA said oil demand may weaken over the longer term even as geopolitical supply risks persist.", zh: "国际能源署称尽管地缘供应风险持续，长期石油需求或走弱。" }, what_it_means: { en: "The oil market is caught between two opposing forces.", zh: "油市受两股相反力量拉扯。" }, why_it_happened: { en: "Efficiency and EV adoption are eroding demand growth.", zh: "能效提升与电动车普及削弱需求增长。" }, where_it_leads: { en: "Spikes should fade without a supply shock.", zh: "无供给冲击时涨势应消退。" } },
        { type: "seg", text: { en: "Sovereign wealth funds invested 14.2 billion dollars in mainland China and Hong Kong in the first nine months, up 190% year on year.", zh: "主权财富基金前9个月对中国内地及香港投资142亿美元，同比增190%。" }, what_it_means: { en: "Long-horizon capital is returning to Chinese assets.", zh: "长期资金正回流中国资产。" }, why_it_happened: { en: "Valuations and AI exposure look attractive.", zh: "估值与AI敞口具吸引力。" }, where_it_leads: { en: "Funds favour AI and advanced manufacturing.", zh: "资金偏好AI与先进制造。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] },
    political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
      { id: "pr1", category: "political_risk", source: "金融时报", parts: [
        { type: "seg", text: { en: "Democratic midterm gains have raised expectations of tighter tech regulation in the United States.", zh: "美国中期选举后民主党胜选，市场预期科技监管趋严。" }, what_it_means: { en: "Policy risk is back on the AI trade.", zh: "政策风险重回AI交易。" }, why_it_happened: { en: "Lawmakers are scrutinizing chip exports and market power.", zh: "议员正审查芯片出口与市场支配力。" }, where_it_leads: { en: "Regulatory discounts may widen for mega-caps.", zh: "巨头监管折价或扩大。" } },
        { type: "seg", text: { en: "Nvidia faces eight new lawsuits, including three securities class actions, after a delayed 10-Q filing.", zh: "英伟达延迟提交10-Q后面临8起新诉讼，含3起证券集体诉讼。" }, what_it_means: { en: "Legal overhang adds to valuation pressure.", zh: "法律阴影加剧估值压力。" }, why_it_happened: { en: "A board probe into the CEO triggered disclosure delays.", zh: "董事会对CEO的调查导致披露延迟。" }, where_it_leads: { en: "Governance will matter to institutional holders.", zh: "治理问题将影响机构持仓。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "pr2", category: "political_risk", source: "路透社", parts: [
        { type: "seg", text: { en: "France issued travel advisories ahead of nationwide demonstrations, adding to Europe's political risk backdrop.", zh: "法国就全国游行发布领事提醒，增加欧洲政治风险。" }, what_it_means: { en: "Domestic instability is a live European risk.", zh: "国内不稳定是欧洲现实风险。" }, why_it_happened: { en: "Fiscal discontent is fueling protests.", zh: "财政不满情绪推动抗议。" }, where_it_leads: { en: "French assets may carry a modest risk premium.", zh: "法国资产或带小幅风险溢价。" } },
        { type: "seg", text: { en: "Several semiconductor and AI restrictions face a January 10 expiry, keeping policy uncertainty elevated into 2027.", zh: "多项半导体与AI限制措施将于1月10日到期，政策不确定性延续至2027年。" }, what_it_means: { en: "A January decision point is building.", zh: "1月将成为政策观察节点。" }, why_it_happened: { en: "Trade truces and control pauses end simultaneously.", zh: "贸易休战与管制暂停同时到期。" }, where_it_leads: { en: "Expect a fresh round of negotiations.", zh: "预计展开新一轮谈判。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] },
    forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
      { id: "fx1", category: "forex", source: "中国外汇交易中心", parts: [
        { type: "seg", text: { en: "The dollar index rose to about 106.4 on divergent rate expectations, pressuring emerging-market currencies.", zh: "美元指数因利率预期分化升至106.4附近，新兴市场货币承压。" }, what_it_means: { en: "US exceptionalism is back in FX pricing.", zh: "美国例外论重回外汇定价。" }, why_it_happened: { en: "Fed hikes outpaced other central banks.", zh: "美联储加息快于其他央行。" }, where_it_leads: { en: "Dollar strength may persist into Q1.", zh: "美元强势或延续至一季度。" } },
        { type: "seg", text: { en: "The yuan's midpoint was set at 6.7060, with onshore trading at 6.7027 and offshore at 6.7099.", zh: "人民币中间价报6.7060，在岸收报6.7027，离岸报6.7099。" }, what_it_means: { en: "The currency is being kept stable, not weakened.", zh: "汇率维持稳定而非走弱。" }, why_it_happened: { en: "A strong fixing countered dollar pressure.", zh: "偏强中间价对冲美元压力。" }, where_it_leads: { en: "Stability supports foreign inflows into Chinese equities.", zh: "汇率稳定支撑外资流入A股。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "fx2", category: "forex", source: "路透社", parts: [
        { type: "seg", text: { en: "The dollar hovered near 161 yen after the BOJ hike, as the rate gap remained wide.", zh: "日本央行加息后美元兑日元维持在161附近，利差仍然巨大。" }, what_it_means: { en: "Policy normalization has not yet moved the yen.", zh: "政策正常化尚未推动日元升值。" }, why_it_happened: { en: "US yields rose in tandem with Japanese rates.", zh: "美债收益率随日本利率同步上行。" }, where_it_leads: { en: "Intervention risk rises above 162.", zh: "162上方干预风险上升。" } },
        { type: "seg", text: { en: "The euro traded around 1.073 dollars as the ECB's hawkish hold offered limited support.", zh: "欧元兑美元在1.073附近，欧洲央行鹰派立场支撑有限。" }, what_it_means: { en: "Europe's tightening is already priced.", zh: "欧洲加息已被消化。" }, why_it_happened: { en: "Growth concerns offset rate support.", zh: "增长担忧抵消利率支撑。" }, where_it_leads: { en: "EUR/USD may stay range-bound.", zh: "欧元兑美元或维持区间震荡。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ] }
  }
},
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,619.74", change: "+0.10%", up: true, points: [3605,3610,3608,3615,3612,3617,3619] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,722.55", change: "-0.84%", up: false, points: [10820,10795,10800,10770,10760,10735,10722] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,338.39", change: "-1.19%", up: false, points: [2370,2365,2355,2360,2348,2342,2338] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,006.64", change: "+0.61%", up: true, points: [21870,21900,21950,21930,21980,22000,22006] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,301.33", change: "+1.46%", up: true, points: [7196,7205,7220,7240,7255,7280,7301] },
      { name: { en: "Nasdaq 100", zh: "纳斯达克100" }, value: "24,888.18", change: "+1.92%", up: false, points: [24420,24460,24520,24600,24700,24780,24888] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "49,574.63", change: "+1.23%", up: true, points: [48960,49000,49080,49150,49220,49350,49574] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,453.00", change: "+1.10%", up: true, points: [2380,2395,2405,2415,2425,2440,2453] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "60,482.35", change: "+1.20%", up: true, points: [59400,59600,59750,59900,60050,60180,60482] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,150.48", change: "+0.30%", up: true, points: [5110,5120,5135,5125,5140,5145,5150] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "644.30", change: "+1.20%", up: true, points: [636,638,640,639,641,643,644] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "25,479.00", change: "+1.20%", up: true, points: [25100,25180,25260,25220,25300,25380,25479] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,707.00", change: "+1.05%", up: true, points: [10596,10610,10630,10620,10650,10680,10707] }
    ]
  },
  links: [
    { title: { en: "BlackRock Investment Institute — 2027 Outlook", zh: "贝莱德投资研究所 — 2027年展望" }, desc: { en: "Strategic views on rates, AI and private markets.", zh: "关于利率、AI与私募市场的战略观点。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute" },
    { title: { en: "Goldman Sachs Insights — Outlooks", zh: "高盛洞察 — 展望" }, desc: { en: "Global macro and market outlook research.", zh: "全球宏观与市场展望研究。" }, link: "https://www.goldmansachs.com/insights/outlooks", institution: "Goldman Sachs", has_pdf: false, pdf_url: "" },
    { title: { en: "J.P. Morgan — Global Markets Outlook", zh: "摩根大通 — 全球市场展望" }, desc: { en: "Weekly strategy and cross-asset research.", zh: "每周策略与跨资产研究。" }, link: "https://www.jpmorgan.com/insights/global-research", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights/global-research" },
    { title: { en: "Morgan Stanley — Ideas", zh: "摩根士丹利 — 观点" }, desc: { en: "Investment ideas and market commentary.", zh: "投资观点与市场评论。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas" },
    { title: { en: "UBS — Insights", zh: "瑞银 — 洞察" }, desc: { en: "Wealth and institutional investment research.", zh: "财富与机构投资研究。" }, link: "https://www.ubs.com/global/en/wealthmanagement/insights.html", institution: "UBS", has_pdf: false, pdf_url: "" },
    { title: { en: "Deutsche Bank — Research", zh: "德意志银行 — 研究" }, desc: { en: "Economic and market analysis.", zh: "经济与市场分析。" }, link: "https://www.db.com/insights/", institution: "Deutsche Bank", has_pdf: false, pdf_url: "" },
    { title: { en: "Citi — Global Perspectives", zh: "花旗 — 全球视角" }, desc: { en: "Macro strategy and market forecasts.", zh: "宏观策略与市场预测。" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: false, pdf_url: "" },
    { title: { en: "Nomura — Market Insights", zh: "野村 — 市场洞察" }, desc: { en: "Japan and global macro research.", zh: "日本与全球宏观研究。" }, link: "https://www.nomura.com/insights/", institution: "Nomura", has_pdf: false, pdf_url: "" },
    { title: { en: "Barclays — Research Insights", zh: "巴克莱 — 研究洞察" }, desc: { en: "Cross-asset and sector research.", zh: "跨资产与行业研究。" }, link: "https://www.barclays.com/insights/", institution: "Barclays", has_pdf: false, pdf_url: "" },
    { title: { en: "Bernstein — Research", zh: "伯恩斯坦 — 研究" }, desc: { en: "Fundamental sector and strategy research.", zh: "基本面行业与策略研究。" }, link: "https://www.bernstein.com/research/", institution: "Bernstein", has_pdf: false, pdf_url: "" },
    { title: { en: "PIMCO — Insights", zh: "PIMCO — 洞察" }, desc: { en: "Fixed income and macro commentary.", zh: "固收与宏观评论。" }, link: "https://www.pimco.com/global/en/insights", institution: "PIMCO", has_pdf: true, pdf_url: "https://www.pimco.com/global/en/insights" },
    { title: { en: "HSBC — Global Research", zh: "汇丰 — 全球研究" }, desc: { en: "Economics and investment strategy.", zh: "经济与投资策略。" }, link: "https://www.hsbc.com/insights/", institution: "HSBC", has_pdf: false, pdf_url: "" },
    { title: { en: "中信证券研究", zh: "中信证券研究" }, desc: { en: "China A-share strategy and sector research.", zh: "中国A股策略与行业研究。" }, link: "https://www.citics.com/newsite/yjy/", institution: "中信证券", has_pdf: false, pdf_url: "" },
    { title: { en: "世界黄金协会", zh: "世界黄金协会" }, desc: { en: "Gold demand trends and outlook.", zh: "黄金需求趋势与展望。" }, link: "https://www.gold.org/goldhub/research", institution: "World Gold Council", has_pdf: true, pdf_url: "https://www.gold.org/goldhub/research" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "2027 China Equity Strategy", zh: "2027年中国股市策略" }, source: "高盛", title: { en: "Earnings-led upside, balanced allocation", zh: "盈利驱动上行，均衡配置" }, view: { en: "Goldman sees MSCI China at 85 and CSI 300 at 4500 by end-2027, over 20% and 10% upside; it upgraded semis, healthcare and consumer services to overweight.", zh: "高盛预计2027年底MSCI中国指数85点、沪深300 4500点，上行超20%与10%；上调半导体、医疗与消费者服务至超配。" }, implication: { en: "Use a barbell of selective AI growth and reliable shareholder returns.", zh: "采用精选AI成长与稳定股东回报的杠铃组合。" } },
      { id: "mv2", theme: { en: "A-shares vs Offshore", zh: "A股与海外上市股" }, source: "摩根士丹利", title: { en: "Prefer onshore A-shares", zh: "偏好在岸A股" }, view: { en: "Morgan Stanley sets MSCI China at 76 for end-2027 and forecasts EPS growth improving from 6% in 2026 to 8% in 2027 and 11% in 2028.", zh: "摩根士丹利给出2027年底MSCI中国76点，预计每股盈利增速从2026年6%升至2027年8%、2028年11%。" }, implication: { en: "Favour A-shares for richer exposure to new productive forces.", zh: "偏好A股以获得更集中的新质生产力敞口。" } },
      { id: "mv3", theme: { en: "CSI 300 Target", zh: "沪深300目标" }, source: "摩根大通", title: { en: "Base case 4800, bull case 5600", zh: "基准4800点，乐观5600点" }, view: { en: "JPMorgan sees 23% base-case upside to the CSI 300 by end-2027, with EPS of 310 yuan and 13% growth, and recommends overweights in both A and H shares.", zh: "摩根大通预计2027年底沪深300基准情景上行23%，每股盈利310元、增速13%，建议同时超配A股与港股。" }, implication: { en: "Pair domestic AI supply chains with high-dividend defensives.", zh: "以国产AI供应链搭配高股息防御资产。" } },
      { id: "mv4", theme: { en: "Valuation and Safety Margin", zh: "估值与安全边际" }, source: "瑞银", title: { en: "AI tech sell-off creates a margin of safety", zh: "AI科技抛售创造安全边际" }, view: { en: "UBS sets MSCI China at 76 and Hang Seng at 26000; its AI basket implies 20% EPS growth versus 60% sell-side expectations, a 40-point gap.", zh: "瑞银给出MSCI中国76点、恒指26000点；其AI组合隐含20%盈利增速，较卖方60%预期低40个百分点。" }, implication: { en: "Buy quality AI hardware on weakness, keep high-dividend banks.", zh: "逢低买入优质AI硬件，同时持有高股息银行。" } },
      { id: "mv5", theme: { en: "2027 A-share Structure", zh: "2027年A股结构" }, source: "中信证券", title: { en: "K-shaped convergence, wider breadth", zh: "K型收敛，行情宽度拓展" }, view: { en: "CITIC expects valuation compression to be largely done; technology diverges internally while non-AI sectors see broad repair on low expectations.", zh: "中信证券认为估值收缩主要完成，科技内部走势分化，非AI板块在低预期下广泛修复。" }, implication: { en: "Diversify across quality value, domestic demand and chip leaders.", zh: "在优质价值、内需与芯片龙头间分散配置。" } },
      { id: "mv6", theme: { en: "A-share Earnings", zh: "A股盈利" }, source: "中金公司", title: { en: "An unexercised call option", zh: "一张尚未行权的看涨期权" }, view: { en: "CICC forecasts 2027 all-A and non-financial earnings growth of 5.0% and 6.7% and says mid-term trends need not be pessimistic.", zh: "中金预计2027年全A与非金融盈利增速约5.0%和6.7%，认为中期趋势不必悲观。" }, implication: { en: "Stay patient with a barbell of dividends and growth.", zh: "以红利与成长的哑铃结构保持耐心。" } },
      { id: "mv7", theme: { en: "Style Rotation", zh: "风格切换" }, source: "华泰证券", title: { en: "Style rotation is underway", zh: "风格切换进行时" }, view: { en: "Huatai expects 2027 non-financial net profit growth of 5.1% as profit cycles bottom and asks investors to focus on earnings delivery over narratives.", zh: "华泰预计2027年全A非金融净利润增速约5.1%，盈利周期见底，投资重心转向盈利兑现。" }, implication: { en: "Focus on physical AI, edge AI and power; verify capex returns.", zh: "关注物理AI、端侧AI与电力，验证资本开支回报。" } },
      { id: "mv8", theme: { en: "Gold as Top Asset", zh: "黄金配置" }, source: "美国银行", title: { en: "Gold is the best asset for 2027", zh: "黄金是2027年最优资产" }, view: { en: "Bank of America names gold its top 2027 asset with a 5000-dollar target, citing persistent inflation and fiscal stress.", zh: "美国银行将黄金列为2027年最优资产，目标价5000美元，理由是持续通胀与财政压力。" }, implication: { en: "Hold gold as a strategic hedge against policy error.", zh: "将黄金作为对冲政策失误的战略配置。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "Semiconductors", zh: "半导体" }, source: "高盛", title: { en: "Upgrade semis to overweight", zh: "半导体上调至超配" }, view: { en: "Goldman upgraded semiconductors to overweight for 2027, alongside healthcare and consumer services, while cutting tech hardware to neutral.", zh: "高盛将半导体与医疗、消费者服务一并上调至超配，科技硬件下调至中性。" }, implication: { en: "Favour equipment and materials over hardware assemblers.", zh: "偏好设备与材料，回避硬件组装。" } },
      { id: "iv2", theme: { en: "European Autos", zh: "欧洲汽车" }, source: "巴克莱", title: { en: "Upgrade to neutral, first time in five years", zh: "五年多来首次上调至中立" }, view: { en: "Barclays raised European autos to neutral after a 20% YTD decline, though tariffs, EV spending and Chinese competition remain structural drags.", zh: "巴克莱在欧洲汽车股年内下跌20%后上调至中立，但关税、电动化投入与中国竞争仍是结构性拖累。" }, implication: { en: "Trade a bounce, do not chase a re-rating.", zh: "可交易反弹，不宜追估值重估。" } },
      { id: "iv3", theme: { en: "Autos / Stellantis", zh: "汽车与Stellantis" }, source: "摩根大通", title: { en: "Cut Stellantis to underweight", zh: "下调Stellantis至减持" }, view: { en: "JPMorgan cut Stellantis to underweight with a 2-euro target as nine plants face output cuts in Q1 2027 and inventories stay high.", zh: "摩根大通将Stellantis下调至减持，目标价2欧元，因九座工厂一季度减产且库存高企。" }, implication: { en: "Avoid European mass-market OEMs; prefer suppliers with cash.", zh: "回避欧洲大众市场整车厂，偏好有现金的供应商。" } },
      { id: "iv4", theme: { en: "Domestic AI Compute", zh: "国产算力" }, source: "中信证券", title: { en: "Bet on self-reliant compute", zh: "押注自主可控算力" }, view: { en: "CITIC favours advanced domestic logic and compute, citing HBM, advanced packaging and process breakthroughs, plus a consumer electronics earnings recovery.", zh: "中信证券看好国产先进逻辑与算力，理由是HBM、先进封装与制程突破，并期待消费电子盈利修复。" }, implication: { en: "Overweight semiconductor equipment and wafer foundry leaders.", zh: "超配半导体设备与晶圆代工龙头。" } },
      { id: "iv5", theme: { en: "AI Applications", zh: "AI应用" }, source: "广发证券", title: { en: "Applications drive the next leg", zh: "应用驱动下一阶段" }, view: { en: "GF Securities highlights physical AI, AI4S, AI video and self-reliance as 2027 themes, with hardware re-rated only if models unlock new demand.", zh: "广发证券强调物理AI、AI4S、AI视频与自主可控为2027年主线，硬件重估需模型催生新需求。" }, implication: { en: "Shift from compute infrastructure to monetizing applications.", zh: "从算力基础设施转向应用变现。" } },
      { id: "iv6", theme: { en: "New Infrastructure", zh: "新型基础设施" }, source: "中金公司", title: { en: "Power and compute networks lead", zh: "电网与算力网领跑" }, view: { en: "CICC sees investment opportunities in power grids and compute networks as the 15th Five-Year Plan's 109 major projects accelerate.", zh: "中金认为十五五109项重大工程加速，电网与算力网建设迎来投资机遇。" }, implication: { en: "Position in grid equipment, power and data-centre supply chains.", zh: "布局电网设备、电力与数据中心产业链。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Global markets are being repriced around one fact: central banks are tightening together while AI spending slows at the margin. The Fed, ECB and BOJ all moved this month, and the UK held only narrowly. Higher discount rates cap multiples even as earnings remain resilient.", zh: "全球市场围绕一个事实重定价：央行同步收紧，而AI开支边际放缓。美联储、欧洲央行与日本央行本月均行动，英国仅以微弱多数按兵不动。更高贴现率压制估值，即便盈利仍有韧性。" },
      { en: "The AI trade is not over, but its character is changing. Nvidia's near-12% rebound was driven by positioning and short covering, not fresh fundamental news. Watch credit: chip-collateral financing has reached 232 billion dollars and Goldman sees 320–350 billion in 2027.", zh: "AI交易并未结束，但性质在变。英伟达近12%的反弹由仓位与空头回补驱动，而非新的基本面。关注信贷：芯片抵押融资已达2320亿美元，高盛预计2027年增至3200至3500亿美元。" },
      { en: "For China, the setup is more constructive. Stabilization is now an explicit policy mandate, foreign banks see 8%–23% index upside on earnings, and AI tech trades at a wide discount to sell-side growth estimates. Barbells—AI growth plus dividends—are the dominant institutional recommendation.", zh: "中国市场的配置更为积极。稳市已成明确政策任务，外资看指数上行8%至23%且由盈利驱动，AI科技相对卖方增长预期大幅折价。杠铃策略——AI成长加红利——成为机构主流建议。" },
      { en: "Near-term risks are political and energy-related: chip-export rules tighten, January brings several policy expiries, and tanker attacks keep oil volatile. Use the year-end rebalancing bid to reduce crowded positions rather than to add risk.", zh: "短期风险来自政治与能源：芯片出口规则收紧，1月多项政策到期，油轮遇袭令油价波动。利用年末再平衡买盘降低拥挤仓位，而非增加风险。" }
    ]
  }
};
