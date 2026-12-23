const BRIEF_DATA = {
  date: { en: "December 23, 2026", zh: "2026年12月23日" },
  headline: { en: "Chip curbs slam AI hardware as oil spikes; US 2027 outlooks stay upbeat", zh: "芯片管制重挫AI硬件，油价飙升；外资行维持2027年看多" },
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
      { id: "cn1", category: "capital_market", source: "证券时报", investment_advice: { en: "Favor tech-board leaders with strong pricing power over broad IPO exposure.", zh: "优选定价能力强的科创板龙头，回避盲目打新。" }, parts: [
        { type: "seg", text: { en: "144 A-share IPOs raised RMB 236.5bn YTD, averaging RMB 1.64bn each.", zh: "年内144家公司首发募资2364.85亿元，单家均值16.42亿元。" }, what_it_means: { en: "Primary supply stays steady despite secondary-market volatility.", zh: "二级市场波动未明显拖累一级发行节奏。" }, why_it_happened: { en: "Tech-board listings and large tech financings dominated the calendar.", zh: "科创板与大型科技公司融资主导发行结构。" }, where_it_leads: { en: "Hard-tech issuance is set to remain the policy priority in 2027.", zh: "硬科技融资仍将是2027年政策重点。" } },
        { type: "seg", text: { en: "CXMT led with a RMB 66.6bn listing, the year's largest.", zh: "长鑫科技募资666.07亿元居首，为年内最大IPO。" }, what_it_means: { en: "Capital markets are directly funding domestic memory self-sufficiency.", zh: "资本市场正为国产存储自主化提供大额资金。" }, why_it_happened: { en: "Export curbs accelerated domestic semiconductor investment needs.", zh: "出口管制抬升了本土半导体扩产融资需求。" }, where_it_leads: { en: "More memory and equipment listings are likely ahead.", zh: "存储与设备链后续上市有望继续增多。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn2", category: "capital_market", source: "华尔街见闻", investment_advice: { en: "Watch PBOC liquidity operations for year-end funding direction.", zh: "关注央行月末操作对跨年资金面的指引。" }, parts: [
        { type: "seg", text: { en: "PBOC will auction RMB 60bn of central bank bills in Hong Kong.", zh: "央行将在香港招标发行合计600亿元两期央票。" }, what_it_means: { en: "Offshore RMB liquidity is being actively managed.", zh: "离岸人民币流动性获主动调节。" }, why_it_happened: { en: "CNH stayed firm near 6.71 amid a pullback in the dollar.", zh: "美元回落之际离岸人民币稳于6.71附近。" }, where_it_leads: { en: "Stable offshore rates support RMB asset demand.", zh: "离岸利率平稳有利于人民币资产需求。" } },
        { type: "seg", text: { en: "The PBOC also net drained RMB 149bn via overnight reverse repos.", zh: "公开市场隔夜逆回购单日净回笼1490亿元。" }, what_it_means: { en: "Draining reflects ample bank liquidity, not tightening.", zh: "净回笼反映银行间资金充裕而非转向收紧。" }, why_it_happened: { en: "DR001 fell over 4bp to around 1.25%.", zh: "DR001下行超4bp至1.25%附近。" }, where_it_leads: { en: "Easy funding should cushion bond markets into year-end.", zh: "宽松资金面有望支撑跨年债市。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn3", category: "capital_market", source: "陆家嘴财经早餐", investment_advice: { en: "Private funds' expansion supports long-term equity inflows.", zh: "私募扩容为权益市场中长期资金提供支撑。" }, parts: [
        { type: "seg", text: { en: "Private fund AUM reached RMB 25.18trn, up nearly 14% YoY.", zh: "11月末私募存续规模25.18万亿元，同比增近14%。" }, what_it_means: { en: "Long-term institutional capital keeps expanding.", zh: "中长期机构资金扩张趋势未破。" }, why_it_happened: { en: "Wealth allocation shifted toward diversified private strategies.", zh: "居民与机构配置向多元私募策略倾斜。" }, where_it_leads: { en: "More private capital may flow into A-share equities.", zh: "增量私募资金或进一步配置A股。" } },
        { type: "seg", text: { en: "Manager count fell by 1,025 to 18,289, concentrating the industry.", zh: "私募管理人减少1025家至18289家，行业加速集中。" }, what_it_means: { en: "Scale and compliance advantages are widening.", zh: "规模与合规优势正加速向头部集中。" }, why_it_happened: { en: "Registration rules and performance pressure squeezed small firms.", zh: "备案趋严与业绩压力挤出中小机构。" }, where_it_leads: { en: "Top managers will command greater pricing power.", zh: "头部机构议价能力将进一步提升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn4", category: "stock", source: "金十数据", investment_advice: { en: "Trim crowded AI hardware exposure; favor high-dividend value as a hedge.", zh: "减配拥挤的AI硬件，以高股息价值对冲。" }, parts: [
        { type: "seg", text: { en: "Shanghai Composite fell 0.59% to 3,603.06; ChiNext dropped 3.40%.", zh: "上证指数收跌0.59%报3603.06点，创业板指跌3.40%。" }, what_it_means: { en: "A sharp style rotation hit growth names.", zh: "市场出现剧烈风格切换，成长股承压。" }, why_it_happened: { en: "US chip curbs triggered a global AI-hardware selloff.", zh: "美国芯片管制引发全球AI硬件抛售。" }, where_it_leads: { en: "Volatility may persist until policy headlines fade.", zh: "政策扰动消退前波动或延续。" } },
        { type: "seg", text: { en: "Turnover reached RMB 1.43trn with over 4,400 decliners; CPO and memory led losses.", zh: "成交1.43万亿元，超4400股下跌，CPO与存储领跌。" }, what_it_means: { en: "Heavy volume signals concentrated profit-taking, not panic liquidation.", zh: "放量更多是筹码集中兑现而非恐慌抛售。" }, why_it_happened: { en: "Crowded trades in optical modules and storage unwound together.", zh: "光模块与存储拥挤交易同步平仓。" }, where_it_leads: { en: "Valuation reset could open selective re-entry points.", zh: "估值回落后或现结构性再配置窗口。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn5", category: "stock", source: "陆家嘴财经早餐", investment_advice: { en: "Treat ETF volume spikes as a sign of stabilization support, not a buy signal.", zh: "将ETF放量视作护盘信号，而非直接买入信号。" }, parts: [
        { type: "seg", text: { en: "Huatai-PineBridge CSI 300 ETF saw RMB 19.56bn turnover, an 11-month high.", zh: "沪深300ETF华泰柏瑞成交195.6亿元，创近11个月天量。" }, what_it_means: { en: "Institutional and stabilizing funds absorbed the selling.", zh: "机构与稳市资金承接了部分抛压。" }, why_it_happened: { en: "Broad-based index dips prompted large ETF subscriptions.", zh: "宽基指数回调触发大额ETF申购。" }, where_it_leads: { en: "Index downside looks cushioned by steady ETF demand.", zh: "持续ETF需求为指数下方提供缓冲。" } },
        { type: "seg", text: { en: "STAR 50 and CSI 500 ETF turnover also jumped two- to five-fold.", zh: "科创50、中证500等ETF成交额同步放大数倍。" }, what_it_means: { en: "Buying spanned both large- and small-cap benchmarks.", zh: "买盘覆盖大小盘宽基，非单一板块。" }, why_it_happened: { en: "Volatility spurred rebalancing across index products.", zh: "波动加剧推动指数产品再平衡。" }, where_it_leads: { en: "Watch whether ETF inflows persist into January.", zh: "需观察资金流入能否延续至明年1月。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn6", category: "stock", source: "金十数据", investment_advice: { en: "Banks and liquor names offer defensive carry while growth digests.", zh: "成长消化估值期间，银行与白酒具备防御配置价值。" }, parts: [
        { type: "seg", text: { en: "Liquor, duty-free, banks and coal rallied against the broader decline.", zh: "白酒、免税、银行与煤炭板块逆势走强。" }, what_it_means: { en: "Funds rotated from high-beta tech into value.", zh: "资金从高弹性科技切向低估值价值。" }, why_it_happened: { en: "Risk appetite fell on external tech restrictions.", zh: "外部科技限制压低整体风险偏好。" }, where_it_leads: { en: "Dividend and consumption names may lead near term.", zh: "红利与消费短期或继续占优。" } },
        { type: "seg", text: { en: "CSI Dividend rose 0.65% even as the broad market dropped.", zh: "中证红利指数逆势上涨0.65%。" }, what_it_means: { en: "Low-volatility style is regaining pricing power.", zh: "低波动风格重获定价权。" }, why_it_happened: { en: "Insurers and long-only funds sought stable cash yields.", zh: "险资与绝对收益资金追求稳定现金回报。" }, where_it_leads: { en: "Dividend allocation aligns with 2027 brokerage plays.", zh: "红利配置与券商2027年哑铃策略一致。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn7", category: "macro", source: "陆家嘴财经早餐", parts: [
        { type: "seg", text: { en: "Interbank funding eased, with DR001 down over 4bp to about 1.25%.", zh: "银行间资金面转宽，DR001下行超4bp至1.25%附近。" }, what_it_means: { en: "Short-term liquidity is comfortably loose.", zh: "短端流动性保持宽松。" }, why_it_happened: { en: "PBOC injections and seasonal cash demand remained mild.", zh: "央行投放与年末季节性资金需求均较温和。" }, where_it_leads: { en: "Low funding costs support bond carry trades.", zh: "低资金成本有利于债券套息。" } },
        { type: "seg", text: { en: "DR007 fell more than 5bp to below 1.29%.", zh: "DR007降超5bp至1.29%下方。" }, what_it_means: { en: "Policy rate guidance remains accommodative.", zh: "政策利率指引仍偏宽松。" }, why_it_happened: { en: "Bank reserves stayed ample after recent tools.", zh: "结构性工具投放后银行准备金充裕。" }, where_it_leads: { en: "Rate-cut expectations for 2027 stay alive.", zh: "2027年降息预期仍有空间。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn8", category: "macro", source: "国际金融要情", parts: [
        { type: "seg", text: { en: "China's 1-year LPR stands at 3.00% and 5-year-plus at 3.50%.", zh: "12月LPR维持1年期3.00%、5年期以上3.50%。" }, what_it_means: { en: "Mortgage and corporate borrowing costs are stable.", zh: "居民房贷与企业融资成本保持稳定。" }, why_it_happened: { en: "PBOC prioritized currency stability and bank margins.", zh: "央行兼顾汇率稳定与银行净息差。" }, where_it_leads: { en: "Any 2027 cut is likely small and data-dependent.", zh: "2027年降息料幅度有限且视数据而定。" } },
        { type: "seg", text: { en: "The 10-year CGB yield edged down to 1.501%.", zh: "中国10年期国债收益率小幅回落至1.501%。" }, what_it_means: { en: "Bonds are pricing in continued monetary ease.", zh: "债市已计入货币持续宽松预期。" }, why_it_happened: { en: "Equity weakness boosted demand for safe duration.", zh: "股市走弱推升避险久期需求。" }, where_it_leads: { en: "Low domestic yields contrast with 5% US Treasuries.", zh: "低利率与5%美债形成鲜明反差。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn9", category: "macro", source: "证券时报", parts: [
        { type: "seg", text: { en: "Nearly 600 foreign institutions visited A-share firms in H2, over 4,500 trips.", zh: "下半年近600家外资机构调研A股，累计超4500次。" }, what_it_means: { en: "Foreign interest is rising despite market volatility.", zh: "波动之下外资调研热度反而升温。" }, why_it_happened: { en: "Valuation compression and industrial upgrades drew attention.", zh: "估值回落与产业升级吸引外资关注。" }, where_it_leads: { en: "Incremental foreign allocation could follow in 2027.", zh: "2027年或转化为增量外资配置。" } },
        { type: "seg", text: { en: "Electronics and machinery topped their research focus.", zh: "电子与机械设备成为调研重点方向。" }, what_it_means: { en: "Investors are probing hard-tech earnings delivery.", zh: "外资重点验证硬科技盈利兑现。" }, why_it_happened: { en: "Semiconductor localization and automation remain key themes.", zh: "半导体国产化与自动化仍是核心主线。" }, where_it_leads: { en: "Export-oriented manufacturers may see renewed coverage.", zh: "出口型制造企业有望获更多覆盖。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn10", category: "policy", source: "新华社", parts: [
        { type: "seg", text: { en: "Eight ministries said private firms may lead national AI and integration projects.", zh: "发改委等8部门明确民企可牵头AI等新兴产业国家重大项目。" }, what_it_means: { en: "Private capital gains formal access to strategic sectors.", zh: "民营资本获准进入战略新兴产业重大项目。" }, why_it_happened: { en: "Policy aims to counter weak private investment sentiment.", zh: "政策意在提振民间投资信心。" }, where_it_leads: { en: "Private AI, chip and embodied-AI orders may accelerate.", zh: "民企AI、芯片与具身智能订单有望提速。" } },
        { type: "seg", text: { en: "Firms will also get wider infrastructure access and legal safeguards.", zh: "方案同时扩大基建参与范围并保障民企合法权益。" }, what_it_means: { en: "Policy shifts from tolerance to active support.", zh: "政策由放宽准入转向主动扶持。" }, why_it_happened: { en: "Growth pressure requires mobilizing private balance sheets.", zh: "稳增长需要动员民间资本力量。" }, where_it_leads: { en: "Execution details and project lists are the next catalyst.", zh: "细则与项目清单落地是下一催化。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn11", category: "policy", source: "华尔街见闻", parts: [
        { type: "seg", text: { en: "CAR-T cancer therapies will be included in medical insurance payment.", zh: "国家医保局将CAR-T肿瘤治疗纳入医保支付。" }, what_it_means: { en: "High-cost cell therapy gains public reimbursement.", zh: "高价细胞治疗首次进入医保支付范围。" }, why_it_happened: { en: "Negotiated pricing improved affordability.", zh: "价格谈判降低了支付门槛。" }, where_it_leads: { en: "Patient volume for CAR-T makers could expand sharply.", zh: "CAR-T厂商放量空间有望打开。" } },
        { type: "seg", text: { en: "Implementation rules are due before January 15.", zh: "落实政策将于明年1月15日前出台。" }, what_it_means: { en: "A near-term catalyst for biotech valuation.", zh: "创新药板块迎来短期催化。" }, why_it_happened: { en: "Regulators set a tight rollout timetable.", zh: "监管部门明确了较快落地时点。" }, where_it_leads: { en: "Watch reimbursement caps and hospital adoption.", zh: "需关注支付上限与医院落地节奏。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "cn12", category: "policy", source: "财联社", parts: [
        { type: "seg", text: { en: "Commerce Ministry vowed countermeasures if Washington enforces the chip bill.", zh: "商务部称若美方一意孤行，中方必将坚决反制。" }, what_it_means: { en: "Retaliation risk now hangs over tech supply chains.", zh: "科技供应链面临反制升级风险。" }, why_it_happened: { en: "US Congress passed the 2026 Export Control Modernization Act.", zh: "美国会审议通过《2026年出口管制现代化法案》。" }, where_it_leads: { en: "Export controls on critical inputs remain a live option.", zh: "关键材料出口管制仍是潜在反制工具。" } },
        { type: "seg", text: { en: "China's semiconductor association pledged full support for government action.", zh: "中国半导体行业协会表态全力支持政府必要措施。" }, what_it_means: { en: "Industry aligns behind national response.", zh: "产业链与政策立场保持一致。" }, why_it_happened: { en: "Firms face restrictions on overseas sales and equipment.", zh: "企业海外销售与设备获取受冲击。" }, where_it_leads: { en: "Domestic substitution urgency rises across the stack.", zh: "全链条国产替代紧迫性上升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ]},
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      { id: "as1", category: "capital_market", source: "华尔街见闻", parts: [
        { type: "seg", text: { en: "HKEX will move cash equities to T+1 settlement in H2 2028.", zh: "港交所将于2028年下半年实施股票现货T+1结算。" }, what_it_means: { en: "Hong Kong aligns with global settlement standards.", zh: "港股结算制度向国际主流靠拢。" }, why_it_happened: { en: "Shorter cycles cut counterparty and margin risk.", zh: "缩短周期可降低对手方与保证金风险。" }, where_it_leads: { en: "Longer derivatives after-hours trading helps liquidity.", zh: "衍生品延长盘后交易将改善流动性。" } },
        { type: "seg", text: { en: "RMB gold futures will launch next year.", zh: "人民币黄金期货明年登场。" }, what_it_means: { en: "Offshore RMB hedging tools broaden.", zh: "离岸人民币避险工具进一步丰富。" }, why_it_happened: { en: "Gold volatility rose amid global rate tightening.", zh: "全球加息背景下金价波动加剧。" }, where_it_leads: { en: "Hong Kong's commodity hub role strengthens.", zh: "香港大宗商品枢纽地位获巩固。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as2", category: "capital_market", source: "华尔街见闻", parts: [
        { type: "seg", text: { en: "Korea activated its first market stabilization fund since 2008.", zh: "韩国2008年来首次启动稳市基金。" }, what_it_means: { en: "Authorities are ready to backstop equities.", zh: "监管层为股市提供托底工具。" }, why_it_happened: { en: "Chip-heavy KOSPI dropped 2.21% on export curbs.", zh: "芯片权重高的韩综指受管制拖累跌2.21%。" }, where_it_leads: { en: "Fund expansion and curbs on single-stock leverage ETFs are mulled.", zh: "扩容及清退单一股票杠杆ETF正被考虑。" } },
        { type: "seg", text: { en: "IT now accounts for 23.1% of Korea's nominal GDP.", zh: "前三季度韩国信息技术产业占名义GDP达23.1%。" }, what_it_means: { en: "Equity and macro cycles are tightly linked to chips.", zh: "股市与经济周期高度绑定半导体。" }, why_it_happened: { en: "Memory and foundry weight kept rising.", zh: "存储与晶圆代工比重持续上升。" }, where_it_leads: { en: "Korea faces amplified global chip-cycle sensitivity.", zh: "韩国对全球芯片周期波动更敏感。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as3", category: "capital_market", source: "金十数据", parts: [
        { type: "seg", text: { en: "Bank of Japan released October policy meeting minutes.", zh: "日本央行公布10月货币政策会议纪要。" }, what_it_means: { en: "Investors parse the path beyond the December hike.", zh: "市场研判12月加息后的后续路径。" }, why_it_happened: { en: "BOJ raised rates to 1.5% on December 18.", zh: "日央行12月18日加息至1.5%。" }, where_it_leads: { en: "March is seen as the next likely tightening window.", zh: "3月被视为下一个可能加息窗口。" } },
        { type: "seg", text: { en: "Japan's 10-year JGB yield has pressed above 2%.", zh: "日本10年期国债收益率已突破2%。" }, what_it_means: { en: "Higher yields weigh on fiscal sustainability.", zh: "利率上行加剧财政可持续性担忧。" }, why_it_happened: { en: "Expansionary subsidies and rate hikes pushed yields up.", zh: "产业补贴与加息共同推升长端利率。" }, where_it_leads: { en: "Carry-trade unwinding could add to regional volatility.", zh: "套息交易平仓或放大区域波动。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as4", category: "stock", source: "陆家嘴财经早餐", parts: [
        { type: "seg", text: { en: "Nikkei 225 fell 0.69% to 61,013.60.", zh: "日经225指数收跌0.69%报61013.60点。" }, what_it_means: { en: "Japanese equities tracked the global AI pullback.", zh: "日股跟随全球AI板块回调。" }, why_it_happened: { en: "US chip legislation hit Tokyo Electron and Advantest.", zh: "美国芯片法案拖累东京电子与爱德万测试。" }, where_it_leads: { en: "Energy shares gained on the crudeoil spike.", zh: "油价飙升提振日本能源股。" } },
        { type: "seg", text: { en: "Advantest dropped 3.64% and Tokyo Electron 3.22%.", zh: "爱德万测试跌3.64%，东京电子跌3.22%。" }, what_it_means: { en: "Toolmakers face potential China-service restrictions.", zh: "设备商在华服务面临潜在限制。" }, why_it_happened: { en: "The bill pressures allies to tighten export rules.", zh: "法案施压盟友同步收紧出口管制。" }, where_it_leads: { en: "Earnings risk stays until Washington clarifies scope.", zh: "管制范围明朗前，盈利风险仍存。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as5", category: "stock", source: "21财经", parts: [
        { type: "seg", text: { en: "KOSPI fell 2.21% to 5,173.41 as SK Hynix dropped 5.21%.", zh: "韩国综指跌2.21%报5173.41点，SK海力士跌5.21%。" }, what_it_means: { en: "Memory names bore the brunt of AI sentiment reversal.", zh: "存储双雄成为AI情绪逆转的主要承压方。" }, why_it_happened: { en: "US chip curbs and S&P's Nvidia downgrade spooked holders.", zh: "美芯片管制与标普下调英伟达评级打击持仓信心。" }, where_it_leads: { en: "Volatility stays high around policy headlines.", zh: "政策消息扰动下波动料维持高位。" } },
        { type: "seg", text: { en: "On December 23 KOSPI rebounded over 2%, with Samsung up 3%.", zh: "23日韩综指反弹超2%，三星电子涨3%。" }, what_it_means: { en: "Dip-buying emerged quickly after the selloff.", zh: "急跌后买盘迅速承接。" }, why_it_happened: { en: "Cloud capex outlook stayed supportive for memory pricing.", zh: "云厂商资本开支预期仍支撑存储价格。" }, where_it_leads: { en: "Memory cycle fundamentals remain the key anchor.", zh: "存储周期基本面仍是核心锚。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as6", category: "stock", source: "陆家嘴财经早餐", parts: [
        { type: "seg", text: { en: "Hang Seng edged up 0.07% to 22,230.68; Hang Seng Tech fell 2.66%.", zh: "恒指微涨0.07%报22230.68点，恒生科技跌2.66%。" }, what_it_means: { en: "Defensive banks offset tech weakness.", zh: "防御性银行股抵消科技板块跌幅。" }, why_it_happened: { en: "Big-four mainland banks rallied while optical and HBM names slid.", zh: "四大行走强，光通信与HBM板块深度调整。" }, where_it_leads: { en: "Style split mirrors A-shares.", zh: "港股风格分化与A股同步。" } },
        { type: "seg", text: { en: "Southbound flows turned net sellers of over HKD 1.4bn.", zh: "南向资金净卖出超14亿港元。" }, what_it_means: { en: "Mainland investors trimmed risk after the tech slide.", zh: "内地资金在科技回调后降低仓位。" }, why_it_happened: { en: "Profit-taking in high-beta Hong Kong tech.", zh: "高弹性港股科技股遭获利了结。" }, where_it_leads: { en: "Watch whether southbound buying resumes on dips.", zh: "关注南向资金是否逢跌回补。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as7", category: "macro", source: "陆家嘴财经早餐", parts: [
        { type: "seg", text: { en: "Korea expects hyperscalers to keep lifting capex next year.", zh: "韩国政府预计全球云厂商明年继续大幅增加资本开支。" }, what_it_means: { en: "Memory demand has a solid demand-side backstop.", zh: "存储需求端仍有较强支撑。" }, why_it_happened: { en: "AI infrastructure buildouts remain in full swing.", zh: "AI基建扩张仍在推进。" }, where_it_leads: { en: "Chip prices should stay supported near term.", zh: "短期芯片价格有望维持坚挺。" } },
        { type: "seg", text: { en: "Semiconductor concentration makes Korea more cycle-exposed.", zh: "半导体占比上升使韩国经济更易受芯片周期冲击。" }, what_it_means: { en: "A single-sector slowdown would hit GDP and FX.", zh: "单一行业放缓将同时冲击增长与汇率。" }, why_it_happened: { en: "IT reached 23.1% of nominal GDP in Q1-Q3.", zh: "前三季度IT占名义GDP达23.1%。" }, where_it_leads: { en: "Diversification remains a structural policy challenge.", zh: "产业多元化仍是长期政策难题。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as8", category: "macro", source: "陆家嘴财经早餐", parts: [
        { type: "seg", text: { en: "India's Sensex slipped 0.54% to 82,831.56.", zh: "印度SENSEX30指数跌0.54%报82831.56点。" }, what_it_means: { en: "Higher borrowing costs are weighing on equities.", zh: "融资成本抬升压制印度股市。" }, why_it_happened: { en: "RBI hiked the repo rate 50bp to 6% this month.", zh: "印度央行本月超预期加息50bp至6%。" }, where_it_leads: { en: "Further tightening is possible if inflation persists.", zh: "若通胀顽固仍可能继续加息。" } },
        { type: "seg", text: { en: "Rupee and Indonesian rupiah remain pressured by high oil and a strong dollar.", zh: "高油价与强美元持续压制印度卢比及印尼盾。" }, what_it_means: { en: "Energy importers face terms-of-trade strain.", zh: "能源进口经济体贸易条件承压。" }, why_it_happened: { en: "Brent crude jumped above USD 93 a barrel.", zh: "布伦特原油升至93美元上方。" }, where_it_leads: { en: "Asian central banks may stay hawkish longer.", zh: "亚洲央行鹰派立场或维持更久。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as9", category: "macro", source: "央行圆桌汇", parts: [
        { type: "seg", text: { en: "Australia's RBA held its cash rate at 4.85%, an 18-year high.", zh: "澳洲联储维持现金利率4.85%不变，处18年高位。" }, what_it_means: { en: "The RBA is pausing after five hikes this year.", zh: "年内五次加息后澳联储进入观望。" }, why_it_happened: { en: "Inflation remains uncomfortably high but growth is slowing.", zh: "通胀仍高但增长放缓，政策陷入两难。" }, where_it_leads: { en: "HSBC sees the first cut as early as Q3 2027.", zh: "汇丰预计最快2027年三季度降息。" } },
        { type: "seg", text: { en: "Governor Bullock warned of stagflation and housing downside risks.", zh: "澳洲联储主席布洛克警示滞胀与房市下行风险。" }, what_it_means: { en: "Policy flexibility is now the priority.", zh: "政策灵活性成为当前核心。" }, why_it_happened: { en: "Energy shocks keep cost pressure alive.", zh: "能源冲击令成本压力延续。" }, where_it_leads: { en: "A pivot could signal the end of regional tightening.", zh: "其转向或预示区域紧缩周期尾声。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as10", category: "policy", source: "同花顺研报", parts: [
        { type: "seg", text: { en: "BOJ hiked 25bp to 1.5%, the highest since 1995.", zh: "日本央行加息25bp至1.5%，创1995年来新高。" }, what_it_means: { en: "Normalization is underway despite weak yen pass-through.", zh: "即便加息未能提振日元，政策正常化仍在推进。" }, why_it_happened: { en: "Core inflation is seen topping 3% by March 2027.", zh: "核心通胀料于2027年3月突破3%。" }, where_it_leads: { en: "Yen remains weak as the US-Japan spread exceeds 2%.", zh: "美日利差超2%，日元仍承压。" } },
        { type: "seg", text: { en: "The 7-2 vote showed two Takaichi-appointed doves dissenting.", zh: "7比2投票显示两名高市政府任命的鸽派反对。" }, what_it_means: { en: "Consensus for consecutive hikes is thin.", zh: "连续加息的共识基础仍薄弱。" }, why_it_happened: { en: "Political preference for easy policy persists.", zh: "政界对宽松政策的偏好仍在。" }, where_it_leads: { en: "January action looks unlikely; March is the focus.", zh: "1月行动概率低，3月成关键窗口。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as11", category: "policy", source: "央行圆桌汇", parts: [
        { type: "seg", text: { en: "Japan's finance minister pledged close FX coordination with the US.", zh: "日本财务大臣称将与美国就外汇保持密切协调。" }, what_it_means: { en: "Tokyo is signaling readiness against sharp yen moves.", zh: "日方释放对日元剧烈波动干预准备信号。" }, why_it_happened: { en: "USD/JPY hovered near 161.7, weighing on import prices.", zh: "美元兑日元徘徊161.7附近，推高进口价格。" }, where_it_leads: { en: "Coordinated intervention risk caps USD/JPY upside.", zh: "联合干预风险限制美元兑日元上行。" } },
        { type: "seg", text: { en: "She vowed decisive action against excessive volatility.", zh: "其表示必要时将对汇率过度波动采取果断措施。" }, what_it_means: { en: "Verbal warning precedes possible actual intervention.", zh: "口头警告往往是实质干预前奏。" }, why_it_happened: { en: "Imported inflation is a key political sensitivity.", zh: "输入型通胀是高度敏感的政治议题。" }, where_it_leads: { en: "Japanese bonds and equities face policy two-way risk.", zh: "日债与日股面临政策双向风险。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "as12", category: "policy", source: "陆家嘴财经早餐", parts: [
        { type: "seg", text: { en: "Seoul aims to curb single-stock leveraged ETFs.", zh: "韩国考虑清退单一股票杠杆ETF并酝酿稳市扩容。" }, what_it_means: { en: "Regulators want to dampen retail-driven volatility.", zh: "监管意在降低散户杠杆放大波动。" }, why_it_happened: { en: "Concentrated chip swings amplified index moves.", zh: "芯片股剧烈波动放大指数涨跌。" }, where_it_leads: { en: "Lower leverage may reduce forced-selling cascades.", zh: "降杠杆有助减少被动平仓连锁反应。" } },
        { type: "seg", text: { en: "The stabilization fund was first used since 2008.", zh: "稳市基金为2008年以来首次启动。" }, what_it_means: { en: "Korea is treating chip-driven volatility as systemic.", zh: "韩方将芯片引发的波动视为系统性风险。" }, why_it_happened: { en: "KOSPI slid over 2% on export-control news.", zh: "出口管制消息令韩综指跌逾2%。" }, where_it_leads: { en: "Policy backstop may cushion further downside.", zh: "政策托底或缓冲后续下跌空间。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ]},
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      { id: "us1", category: "capital_market", source: "陆家嘴财经早餐", investment_advice: { en: "Monitor AI credit spreads as debt funding of data centers accelerates.", zh: "数据中心债务融资提速，需紧盯AI信用利差。" }, parts: [
        { type: "seg", text: { en: "JPMorgan sees 2027 AI-related IG bond issuance at USD 450bn.", zh: "摩根大通预计2027年AI投资级债发行达4500亿美元。" }, what_it_means: { en: "AI capex is shifting from cash flow to credit markets.", zh: "AI资本开支正从自由现金流转向信用市场。" }, why_it_happened: { en: "Issuance was near USD 300bn in 2026.", zh: "2026年相关发行规模接近3000亿美元。" }, where_it_leads: { en: "Credit spreads become a leading AI-cycle signal.", zh: "信用利差将成为AI周期先行指标。" } },
        { type: "seg", text: { en: "Data-center and GPU debt financing may jump from USD 43bn to USD 225bn.", zh: "数据中心与GPU项目债务融资或从430亿升至2250亿美元。" }, what_it_means: { en: "Asset-backed and contract-backed lending is scaling fast.", zh: "资产与合同抵押融资快速扩张。" }, why_it_happened: { en: "Hyperscaler free cash flow has turned negative.", zh: "超大规模云厂商自由现金流已转负。" }, where_it_leads: { en: "Leverage risk rises if AI monetization disappoints.", zh: "若AI变现不及预期，杠杆风险将放大。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us2", category: "capital_market", source: "华尔街见闻", investment_advice: { en: "Do not chase index-inclusion flows ahead of the 2027 unlock wave.", zh: "勿在2027年解禁潮前追高纳入指数带来的被动买盘。" }, parts: [
        { type: "seg", text: { en: "JPMorgan estimates Anthropic's Nasdaq-100 entry drew USD 18.7bn of ETF buying.", zh: "摩根大通估Anthropic纳入纳指100带来约187亿美元被动买盘。" }, what_it_means: { en: "Passive flows temporarily offset heavy share unlocks.", zh: "被动资金暂时对冲解禁抛压。" }, why_it_happened: { en: "The stock got a roughly 2.4% index weight.", zh: "其纳入权重约2.4%。" }, where_it_leads: { en: "Flow support fades once rebalancing completes.", zh: "再平衡结束后买盘支撑将减弱。" } },
        { type: "seg", text: { en: "23 unlock windows run through November 2027.", zh: "23个解禁窗口将延续至2027年11月。" }, what_it_means: { en: "Supply overhang remains the dominant medium-term risk.", zh: "解禁供给压力仍是中期主导风险。" }, why_it_happened: { en: "Only about 1.3bn shares are freely tradable.", zh: "可流通股仅约13亿股。" }, where_it_leads: { en: "Price discovery will revert to unlock mechanics.", zh: "定价将重回解禁节奏主导。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us3", category: "capital_market", source: "财联社", investment_advice: { en: "Treat private frontier-model access deals as a widening moat, not a catalyst.", zh: "前沿模型私有访问交易是壁垒信号，非普涨催化。" }, parts: [
        { type: "seg", text: { en: "OpenAI and Anthropic are selling access to unreleased models, some above USD 100m.", zh: "OpenAI与Anthropic出售未公开模型访问权，部分交易超1亿美元。" }, what_it_means: { en: "Frontier AI is moving toward a gated licensing model.", zh: "前沿AI正转向付费门禁式授权模式。" }, why_it_happened: { en: "Enterprises seek early access for chip and security work.", zh: "企业为芯片设计与安全场景争抢提前使用权。" }, where_it_leads: { en: "Access could become a competitive threshold.", zh: "模型访问权或成为新竞争门槛。" } },
        { type: "seg", text: { en: "OpenAI faces tighter loan terms, with tenors cut from five to three years.", zh: "OpenAI融资条件收紧，贷款期限由五年缩至三年。" }, what_it_means: { en: "Lenders are shortening duration on AI credit.", zh: "贷款机构正缩短AI相关信贷久期。" }, why_it_happened: { en: "Concerns over capital intensity and repayment visibility grew.", zh: "资本密集度与回款可见性引发担忧。" }, where_it_leads: { en: "Shorter tenors raise refinancing pressure on AI firms.", zh: "短久期抬升AI企业再融资压力。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us4", category: "stock", source: "新华财经", investment_advice: { en: "Rotate toward energy and staples while semiconductor earnings risk clears.", zh: "半导体风险出清前，适度转向能源与必需消费。" }, parts: [
        { type: "seg", text: { en: "S&P 500 fell 0.42% to 7,318.07 and Nasdaq 1.08% to 24,745.98.", zh: "标普500跌0.42%报7318.07点，纳指跌1.08%。" }, what_it_means: { en: "A four-day winning streak ended abruptly.", zh: "美股四连涨戛然而止。" }, why_it_happened: { en: "Export-control legislation and profit-taking hit chip stocks.", zh: "出口管制法案与获利了结冲击芯片股。" }, where_it_leads: { en: "Santa Claus rally odds look less certain.", zh: "圣诞行情确定性下降。" } },
        { type: "seg", text: { en: "Energy and staples led gains; tech fell 2.06%.", zh: "能源与必需消费品领涨，科技板块跌2.06%。" }, what_it_means: { en: "Defensive rotation is already visible.", zh: "防御性轮动已经展开。" }, why_it_happened: { en: "Oil jumped over 3% on Middle East supply risk.", zh: "中东供应风险推动油价涨超3%。" }, where_it_leads: { en: "Breadth may improve if rate fears ease.", zh: "若利率担忧缓和，市场广度有望改善。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us5", category: "stock", source: "财联社", investment_advice: { en: "Separate Nvidia's solid earnings power from governance and export risks.", zh: "区分英伟达强劲盈利能力与治理及出口风险。" }, parts: [
        { type: "seg", text: { en: "S&P Global cut Nvidia's long-term rating to AA- from AA, outlook negative.", zh: "标普将英伟达长期评级由AA下调至AA-，展望负面。" }, what_it_means: { en: "Governance concerns now carry a credit cost.", zh: "治理缺陷开始反映到信用评级上。" }, why_it_happened: { en: "S&P cited material internal-control weaknesses and ongoing probes.", zh: "标普指内控重大缺陷与持续调查构成风险。" }, where_it_leads: { en: "Further downgrades remain possible within two years.", zh: "未来两年仍有再次下调可能。" } },
        { type: "seg", text: { en: "Nvidia shares dropped 4.6% to USD 134.93.", zh: "英伟达股价跌4.6%收于134.93美元。" }, what_it_means: { en: "Equity investors repriced regulatory tail risk.", zh: "权益投资者重估监管尾部风险。" }, why_it_happened: { en: "The downgrade compounded chip-export headlines.", zh: "降级与芯片出口消息形成叠加冲击。" }, where_it_leads: { en: "Borrowing costs and customer financing could rise.", zh: "借贷成本及客户融资成本或上行。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us6", category: "stock", source: "21世纪经济报道", investment_advice: { en: "Avoid catching falling knives in EDA, optics and memory until policy clarity.", zh: "政策明朗前勿急于抄底EDA、光通信与存储。" }, parts: [
        { type: "seg", text: { en: "Cadence fell 13.86% and Synopsys 10.68%.", zh: "Cadence跌13.86%，新思科技跌10.68%。" }, what_it_means: { en: "EDA was hit as a direct export-control channels play.", zh: "EDA作为出口管制直接相关环节遭重挫。" }, why_it_happened: { en: "Investors fear limits on overseas software sales.", zh: "市场担忧海外销售受限。" }, where_it_leads: { en: "Domestic EDA substitution arguments gain traction.", zh: "国产EDA替代逻辑获得强化。" } },
        { type: "seg", text: { en: "Philadelphia Semiconductor Index sank 4.57%, with 29 of 30 components down.", zh: "费城半导体指数跌4.57%，30只成分股中29只下跌。" }, what_it_means: { en: "Selling was broad, not isolated to one name.", zh: "抛售呈板块性而非个股事件。" }, why_it_happened: { en: "Optics, memory and logic were all swept up.", zh: "光通信、存储与逻辑芯片全线承压。" }, where_it_leads: { en: "Sector valuation reset may attract long-term buyers.", zh: "板块估值回落后或吸引长线资金。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us7", category: "macro", source: "新华财经", parts: [
        { type: "seg", text: { en: "December consumer confidence plunged 10.2 points to 92.2.", zh: "美国12月消费者信心指数大跌10.2点至92.2。" }, what_it_means: { en: "The drop erased nearly all post-election gains.", zh: "跌幅几乎抹去中期选举后全部涨幅。" }, why_it_happened: { en: "Stock volatility, high rates, inflation and job cooling weighed.", zh: "股市动荡、高利率、通胀与就业降温共同打击。" }, where_it_leads: { en: "Consumption resilience looks less assured for 2027.", zh: "2027年消费韧性存疑。" } },
        { type: "seg", text: { en: "Over two-thirds expect interest rates to rise over the next year.", zh: "超三分之二受访者预计未来一年利率继续走高。" }, what_it_means: { en: "Rate-hike expectations are entrenched among households.", zh: "居民加息预期已根深蒂固。" }, why_it_happened: { en: "Persistent inflation and Fed tightening shaped views.", zh: "通胀黏性与美联储紧缩塑造预期。" }, where_it_leads: { en: "Fed tightening bias may persist into Q1 2027.", zh: "美联储鹰派倾向或延续至2027年一季度。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us8", category: "macro", source: "金十数据", parts: [
        { type: "seg", text: { en: "The 10-year Treasury yield rose 1.2bp to 5.021%.", zh: "10年期美债收益率升1.2bp报5.021%，徘徊5%上方。" }, what_it_means: { en: "Long-end yields remain a valuation headwind for equities.", zh: "长端利率仍是股票估值的主要压制。" }, why_it_happened: { en: "Oil-driven inflation worries offset safer asset demand.", zh: "油价推升的通胀担忧抵消避险买盘。" }, where_it_leads: { en: "Wednesday's PCE print is the next key test.", zh: "周三PCE数据是关键考验。" } },
        { type: "seg", text: { en: "The 2-year yield held flat at 4.852%.", zh: "2年期美债收益率持平于4.852%。" }, what_it_means: { en: "Near-term policy expectations are stable.", zh: "短期政策预期基本稳定。" }, why_it_happened: { en: "Markets await PCE and Q3 GDP final reading.", zh: "市场静待PCE与三季度GDP终值。" }, where_it_leads: { en: "A hot core PCE could reopen hike pricing.", zh: "核心PCE超预期或重燃加息定价。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us9", category: "macro", source: "21世纪经济报道", parts: [
        { type: "seg", text: { en: "WTI February crude jumped 3.27% to USD 84.34 a barrel.", zh: "WTI 2月原油期货涨3.27%报84.34美元/桶。" }, what_it_means: { en: "Energy inflation is re-entering the macro picture.", zh: "能源通胀重新进入宏观定价。" }, why_it_happened: { en: "Houthi strikes on Saudi facilities and tanker blasts in Hormuz.", zh: "胡塞袭击沙特设施及霍尔木兹油轮爆炸。" }, where_it_leads: { en: "Higher oil complicates the Fed's inflation task.", zh: "高油价加大美联储抗通胀难度。" } },
        { type: "seg", text: { en: "Brent rose 3.63% to USD 93.90; COMEX gold slipped 0.55%.", zh: "布伦特涨3.63%报93.90美元，COMEX黄金跌0.55%。" }, what_it_means: { en: "Real yields above 5% still pressure non-yielding bullion.", zh: "5%以上实际收益率仍压制无息黄金。" }, why_it_happened: { en: "Higher-for-longer rates dominated safe-haven flows.", zh: "更高更久利率主导资金流向。" }, where_it_leads: { en: "Energy equities outperform while metals consolidate.", zh: "能源股跑赢，金属维持盘整。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us10", category: "policy", source: "CNBC", parts: [
        { type: "seg", text: { en: "Congress passed the 2026 Export Control Modernization Act, 331-0 in the House.", zh: "美国国会通过《2026年出口管制现代化法案》，众院331比0。" }, what_it_means: { en: "Chip export restrictions are now statutory, not executive.", zh: "芯片出口限制由行政措施升级为法律。" }, why_it_happened: { en: "Lawmakers sought tighter oversight of advanced AI chips.", zh: "议员要求强化先进AI芯片出口监督。" }, where_it_leads: { en: "The bill now awaits Trump's signature.", zh: "法案已送交特朗普签署。" } },
        { type: "seg", text: { en: "It merges MATCH, Chip Security and AI Overwatch measures.", zh: "法案整合MATCH、芯片安全与AI监管三项提案。" }, what_it_means: { en: "Allies face pressure to adopt matching controls.", zh: "盟友面临同步收紧管制的压力。" }, why_it_happened: { en: "Washington wants to close third-country loopholes.", zh: "美方意图堵住第三国转口漏洞。" }, where_it_leads: { en: "Global semiconductor supply chains face fragmentation.", zh: "全球半导体供应链碎片化加剧。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us11", category: "policy", source: "上海证券报", parts: [
        { type: "seg", text: { en: "The Fed hiked 25bp in December to 4.00%-4.25%.", zh: "美联储12月加息25bp至4.00%-4.25%。" }, what_it_means: { en: "Tightening resumed to counter sticky AI-driven demand.", zh: "为对抗AI需求带来的通胀黏性重启加息。" }, why_it_happened: { en: "Capex strength and above-target inflation persisted.", zh: "资本开支强劲且通胀持续高于目标。" }, where_it_leads: { en: "The dot plot implies another 50bp in 2027.", zh: "点阵图指向2027年再加息50bp。" } },
        { type: "seg", text: { en: "The 2027 median rate projection jumped to 4.6% from 4.1%.", zh: "2027年利率中值预测由4.1%上调至4.6%。" }, what_it_means: { en: "The terminal rate is now seen higher and later.", zh: "利率峰值更高且见顶时点后移。" }, why_it_happened: { en: "Chair Warsh signaled vigilance on price pressures.", zh: "主席沃什释放对通胀压力高度警惕信号。" }, where_it_leads: { en: "Goldman sees the first cut only in November 2027.", zh: "高盛预计首次降息要到2027年11月。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "us12", category: "policy", source: "华尔街见闻", parts: [
        { type: "seg", text: { en: "Commerce drafted rules to bar Chinese firms from US remote AI compute.", zh: "美商务部拟阻止中国公司远程访问美国数据中心AI算力。" }, what_it_means: { en: "Cloud-based compute access is becoming a control point.", zh: "云端算力访问正成为新管制抓手。" }, why_it_happened: { en: "Lawmakers aim to close remote-use loopholes.", zh: "立法者意图封堵远程使用漏洞。" }, where_it_leads: { en: "China's Ministry of Foreign Affairs rejected the move.", zh: "中国外交部已明确驳斥。" } },
        { type: "seg", text: { en: "Four senators urged DOJ to scrutinize Nvidia's USD 12.9bn Hugging Face deal.", zh: "四名参议员要求司法部严审英伟达129亿美元收购Hugging Face。" }, what_it_means: { en: "AI M&A now carries elevated antitrust risk.", zh: "AI并购面临更高反垄断审查风险。" }, why_it_happened: { en: "Lawmakers fear control over critical AI infrastructure.", zh: "议员担忧其垄断关键AI基础设施。" }, where_it_leads: { en: "Review timelines and political scrutiny may lengthen.", zh: "审查周期与政治敏感度或进一步上升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ]},
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      { id: "eu1", category: "capital_market", source: "国际金融要情", parts: [
        { type: "seg", text: { en: "The EU announced nearly EUR 10bn in fresh aid to Ukraine.", zh: "欧盟宣布再向乌克兰提供近100亿欧元援助。" }, what_it_means: { en: "Fiscal support for defence and reconstruction persists.", zh: "防务与重建财政支持持续加码。" }, why_it_happened: { en: "Geopolitical pressure remains elevated.", zh: "地缘冲突压力居高不下。" }, where_it_leads: { en: "Defence and infrastructure budgets stay expansionary.", zh: "防务与基建预算将继续扩张。" } },
        { type: "seg", text: { en: "European banks gained 1.3% as SocGen rose 1.8%.", zh: "欧洲银行股涨1.3%，法国兴业银行涨1.8%。" }, what_it_means: { en: "Higher rates continue to support bank net interest income.", zh: "高利率持续支撑银行净息差。" }, why_it_happened: { en: "ECB's third hike lifted rate expectations.", zh: "欧央行年内第三次加息提振利率预期。" }, where_it_leads: { en: "Banks and defence remain Europe's equity leaders.", zh: "银行与防务仍是欧股领涨主线。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu2", category: "capital_market", source: "路透社", parts: [
        { type: "seg", text: { en: "STOXX 600 opened 0.62% higher at 651.14, led by banks and defence.", zh: "欧洲斯托克600指数开盘涨0.62%报651.14点，银行与防务领涨。" }, what_it_means: { en: "European equities decoupled from US chip weakness.", zh: "欧股与美国芯片股走势短暂脱钩。" }, why_it_happened: { en: "Value-heavy index composition cushioned tech losses.", zh: "价值股权重高缓冲了科技跌幅。" }, where_it_leads: { en: "Sector rotation favors cyclicals with pricing power.", zh: "板块轮动利好有定价权的周期股。" } },
        { type: "seg", text: { en: "Aerospace and defence advanced 1%, with Renk up 2.3%.", zh: "航空航天与防务板块涨1%，德国Renk涨2.3%。" }, what_it_means: { en: "Order backlogs remain robust.", zh: "在手订单保持饱满。" }, why_it_happened: { en: "Rearmament spending continues across the continent.", zh: "欧洲各国重整军备开支持续。" }, where_it_leads: { en: "Defence capex offers multi-year earnings visibility.", zh: "防务资本开支提供多年盈利可见度。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu3", category: "capital_market", source: "财经杂志", parts: [
        { type: "seg", text: { en: "Goldman Sachs AM sees AI-related bond issuance above USD 600bn in 2027.", zh: "高盛资管预计2027年AI相关债券发行逾6000亿美元。" }, what_it_means: { en: "Debt is becoming the primary funding channel for AI.", zh: "债务正成为AI建设主要融资渠道。" }, why_it_happened: { en: "Annual issuance was about USD 460bn in 2026.", zh: "2026年年度发行约4600亿美元。" }, where_it_leads: { en: "Credit selection matters more than broad AI beta.", zh: "信用甄别比笼统配置AI更重要。" } },
        { type: "seg", text: { en: "Asset- and contract-backed debt may reach nearly two-thirds of issuance.", zh: "以芯片与数据中心资产抵押的融资占比或近三分之二。" }, what_it_means: { en: "Lenders increasingly demand hard collateral.", zh: "贷款人愈发要求硬资产抵押。" }, why_it_happened: { en: "Hyperscaler free cash flow has tightened.", zh: "云厂商自由现金流趋紧。" }, where_it_leads: { en: "Collateral quality will separate winners from lenders at risk.", zh: "抵押品质将区分融资赢家与风险敞口。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu4", category: "stock", source: "每日经济新闻", parts: [
        { type: "seg", text: { en: "STOXX 600 closed up 0.53% at 650.54.", zh: "欧洲斯托克600指数收涨0.53%报650.54点。" }, what_it_means: { en: "European risk assets held up better than Wall Street.", zh: "欧股表现明显强于美股。" }, why_it_happened: { en: "Banking and defence gains outweighed tech losses.", zh: "银行与防务涨幅盖过科技下跌。" }, where_it_leads: { en: "Relative Europe-over-US value trade may extend.", zh: "欧股相对美股的估值交易或延续。" } },
        { type: "seg", text: { en: "DAX rose 0.59% to 25,939.93, CAC 40 0.55%, FTSE 100 0.45%.", zh: "德国DAX涨0.59%报25939.93点，CAC40涨0.55%，富时100涨0.45%。" }, what_it_means: { en: "Gains were broad across major European markets.", zh: "欧洲主要市场上扬面较广。" }, why_it_happened: { en: "Industrial and financial heavyweights led.", zh: "工业与金融权重股领涨。" }, where_it_leads: { en: "ECB hawkishness remains the key domestic headwind.", zh: "欧央行鹰派仍是本土主要逆风。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu5", category: "stock", source: "路透社", parts: [
        { type: "seg", text: { en: "ASML, Aixtron and BE Semiconductor each slid nearly 3%.", zh: "阿斯麦、Aixtron与BE半导体各跌近3%。" }, what_it_means: { en: "Equipment makers face collateral damage from US rules.", zh: "设备商受美国管制连带冲击。" }, why_it_happened: { en: "European toolmakers are key China suppliers.", zh: "欧洲设备商是对华关键供应方。" }, where_it_leads: { en: "Allied compliance costs are set to rise.", zh: "盟国企业合规成本将上升。" } },
        { type: "seg", text: { en: "ASML still plans a 30% DUV immersion capacity lift in 2027.", zh: "阿斯麦仍计划2027年将浸润式DUV产能提升30%。" }, what_it_means: { en: "Management sees durable non-China demand.", zh: "管理层认为非中国需求具韧性。" }, why_it_happened: { en: "Mature-node and memory capex remain strong.", zh: "成熟制程与存储资本开支仍强劲。" }, where_it_leads: { en: "Policy noise may not derail the equipment cycle.", zh: "政策扰动或难逆转设备上行周期。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu6", category: "stock", source: "路透社", parts: [
        { type: "seg", text: { en: "Reckitt fell 6.7% after another annual revenue forecast cut.", zh: "利洁时跌6.7%，因再度下调年度营收预期。" }, what_it_means: { en: "China weakness is spreading to European consumer staples.", zh: "中国需求疲软波及欧洲消费必需品。" }, why_it_happened: { en: "Dettol maker cited weak trading in China.", zh: "滴露母公司称中国销售疲软。" }, where_it_leads: { en: "China-exposed European brands face earnings downgrades.", zh: "涉华敞口高的欧企面临盈利下修。" } },
        { type: "seg", text: { en: "European tech stocks slipped 1.1% on the chip bill.", zh: "欧洲科技股因芯片法案下跌1.1%。" }, what_it_means: { en: "AI-linked names remain vulnerable to headline risk.", zh: "AI相关欧洲个股仍受消息面冲击。" }, why_it_happened: { en: "The bill forces allies to tighten controls or face US curbs.", zh: "法案要求盟友加码管制否则遭单边限制。" }, where_it_leads: { en: "Trade-fragmentation risk stays elevated into 2027.", zh: "贸易碎片化风险将延续至2027年。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu7", category: "macro", source: "新华财经", parts: [
        { type: "seg", text: { en: "Eurozone November inflation eased to 3.7% from 4.0%.", zh: "欧元区11月通胀率由4.0%回落至3.7%。" }, what_it_means: { en: "Disinflation is slow and still nearly double target.", zh: "去通胀缓慢，仍接近目标两倍。" }, why_it_happened: { en: "Energy prices remain elevated after the March shock.", zh: "3月以来的能源冲击余波未消。" }, where_it_leads: { en: "ECB has little room to pivot dovish.", zh: "欧央行缺乏转向宽松的空间。" } },
        { type: "seg", text: { en: "Inflation has exceeded 2% for nine consecutive months.", zh: "欧元区通胀已连续九个月高于2%目标。" }, what_it_means: { en: "Anchor risk is rising in household expectations.", zh: "居民通胀预期脱锚风险抬升。" }, why_it_happened: { en: "Pass-through from energy to core prices continues.", zh: "能源向核心价格传导仍在进行。" }, where_it_leads: { en: "Core inflation is forecast at 2.8% in 2027.", zh: "2027年核心通胀预计仍达2.8%。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu8", category: "macro", source: "欧洲央行", parts: [
        { type: "seg", text: { en: "ECB lifted its 2026 eurozone GDP forecast to 1.1% from 0.9%.", zh: "欧央行将2026年欧元区GDP增长预期上调至1.1%。" }, what_it_means: { en: "Growth resilience gives the ECB room to tighten.", zh: "增长韧性为欧央行加息提供底气。" }, why_it_happened: { en: "AI investment and public infrastructure and defence spending supported activity.", zh: "AI投资及公共基建国防支出形成支撑。" }, where_it_leads: { en: "2027-2029 growth is projected at 1.4% a year.", zh: "2027至2029年增速预计维持1.4%。" } },
        { type: "seg", text: { en: "2027 headline inflation was revised up to 3.1% from 2.5%.", zh: "2027年整体通胀预期由2.5%大幅上调至3.1%。" }, what_it_means: { en: "The energy shock is now judged structural.", zh: "能源冲击被认定为更具结构性。" }, why_it_happened: { en: "Wage and core-price pass-through is deeper than assumed.", zh: "工资与核心价格传导强于此前假设。" }, where_it_leads: { en: "Markets price another 25bp hike to 3% in March.", zh: "市场预期明年3月再加息25bp至3%。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu9", category: "macro", source: "新华财经", parts: [
        { type: "seg", text: { en: "UK November CPI held at 3.6%, services inflation at 3.7%.", zh: "英国11月CPI持平3.6%，服务业通胀3.7%。" }, what_it_means: { en: "Sticky services prices keep the BOE hawkish.", zh: "服务业价格黏性令英央行难转鸽。" }, why_it_happened: { en: "Energy and wage pressures feed into domestic demand.", zh: "能源与工资压力向国内需求传导。" }, where_it_leads: { en: "A February hike remains the base case.", zh: "2月再加息仍是基准情形。" } },
        { type: "seg", text: { en: "UK composite PMI slid to 50.5 from 53.4 in December.", zh: "英国12月综合PMI由53.4骤降至50.5。" }, what_it_means: { en: "Stagflation risk is becoming more visible.", zh: "滞胀风险愈发明显。" }, why_it_happened: { en: "Higher borrowing costs dampened orders and hiring.", zh: "高借贷成本抑制订单与招聘。" }, where_it_leads: { en: "The MPC's 5-4 split makes each data point decisive.", zh: "5比4票型使每次数据都左右政策。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu10", category: "policy", source: "欧洲央行", parts: [
        { type: "seg", text: { en: "ECB hiked all three key rates 25bp, deposit rate to 2.75%.", zh: "欧央行三大关键利率各升25bp，存款利率至2.75%。" }, what_it_means: { en: "Third hike of the year, effective December 23.", zh: "年内第三次加息，12月23日起生效。" }, why_it_happened: { en: "Officials sought to stop energy shocks unanchoring expectations.", zh: "当局力图阻止能源冲击令通胀预期脱锚。" }, where_it_leads: { en: "Tighter financing conditions weigh on periphery and credit.", zh: "融资收紧压制边缘国与信用市场。" } },
        { type: "seg", text: { en: "Main refinancing and marginal lending rates rose to 2.90% and 3.15%.", zh: "主要再融资与边际贷款利率分别升至2.90%、3.15%。" }, what_it_means: { en: "The whole rate corridor shifted higher.", zh: "整个利率走廊整体上移。" }, why_it_happened: { en: "The ECB refused to pre-commit to a path.", zh: "欧央行拒绝预先承诺利率路径。" }, where_it_leads: { en: "March meeting is the next decision point.", zh: "3月会议是下一个关键节点。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu11", category: "policy", source: "英国央行", parts: [
        { type: "seg", text: { en: "The Bank of England held at 4% in a 5-4 vote.", zh: "英国央行以5比4投票维持基准利率4%不变。" }, what_it_means: { en: "A hawkish pause, not a policy pivot.", zh: "这是鹰派暂停而非政策转向。" }, why_it_happened: { en: "Governor Bailey cited limited second-round wage effects.", zh: "贝利称二轮工资效应证据仍有限。" }, where_it_leads: { en: "Four dissenters wanted an immediate 25bp hike.", zh: "四名委员主张立即加息25bp。" } },
        { type: "seg", text: { en: "The MPC said a further hike as early as February is possible.", zh: "委员会称最早明年2月可能进一步加息。" }, what_it_means: { en: "Sterling stays sensitive to incoming data.", zh: "英镑对后续数据维持高敏感。" }, why_it_happened: { en: "The 2027 inflation peak forecast remains near 4%.", zh: "2027年通胀峰值预测仍近4%。" }, where_it_leads: { en: "February 4 is the next market-moving date.", zh: "2月4日会议是下一个波动节点。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]},
      { id: "eu12", category: "policy", source: "陆家嘴财经早餐", parts: [
        { type: "seg", text: { en: "The EU took China's dairy countervailing duties to the WTO.", zh: "欧盟将中国对欧盟乳制品反补贴措施诉至世贸争端机制。" }, what_it_means: { en: "Trade friction is broadening into agri-products.", zh: "贸易摩擦向农产品领域扩散。" }, why_it_happened: { en: "China's duties followed a domestic industry petition.", zh: "中方措施系应国内产业申请发起。" }, where_it_leads: { en: "WTO dispute timelines will run into 2027.", zh: "世贸争端程序将延续至2027年。" } },
        { type: "seg", text: { en: "China's Commerce Ministry said the rulings complied with WTO rules.", zh: "商务部称相关裁定基于事实证据、符合世贸规则。" }, what_it_means: { en: "Beijing signaled it will defend the measures procedurally.", zh: "中方将按争端程序坚决维护权益。" }, why_it_happened: { en: "Both sides want leverage ahead of broader trade talks.", zh: "双方均在更广泛经贸谈判前积累筹码。" }, where_it_leads: { en: "Dialogue on mutual recognition may offset escalation.", zh: "标准互认对话或缓和升级势头。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ]}
    ]}
  },
  tech_ai: {
    name: { en: "Technology & AI", zh: "科技与AI" },
    icon: "💻",
    sections: {
      tech_companies: { name: { en: "Tech Companies", zh: "科技公司动态" }, news: [
        { id: "t1", category: "stock", source: "财联社", parts: [
          { type: "seg", text: { en: "SpaceX Starship achieved the first dual recovery of ship and booster in one mission.", zh: "SpaceX星舰首次实现同一任务飞船与助推器「双回收」。" }, what_it_means: { en: "Full reusability moved from concept to flight demonstration.", zh: "完全可复用从概念迈向飞行验证。" }, why_it_happened: { en: "Tower catch of both stages succeeded on flight 16.", zh: "第16次试飞两级的发射塔捕获均获成功。" }, where_it_leads: { en: "Launch-cost economics could shift materially.", zh: "发射成本结构或出现实质变化。" } },
          { type: "seg", text: { en: "SpaceX deposited one share into each of 9.2m Trump Accounts.", zh: "SpaceX向920万个「特朗普账户」各存入一股股票。" }, what_it_means: { en: "Retail ownership of SpaceX widened sharply.", zh: "SpaceX股东基础骤然扩大。" }, why_it_happened: { en: "Musk fulfilled a public pledge ahead of schedule.", zh: "马斯克提前兑现赠股承诺。" }, where_it_leads: { en: "Donation value could exceed USD 20bn.", zh: "捐赠总额或超200亿美元。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]},
        { id: "t2", category: "stock", source: "华尔街见闻", parts: [
          { type: "seg", text: { en: "Anthropic launched Claude Opus and Sonnet 5.6 at unchanged prices.", zh: "Anthropic发布Claude Opus与Sonnet 5.6，定价维持不变。" }, what_it_means: { en: "It is pushing into 3D design and manufacturing workflows.", zh: "公司向3D设计与制造场景延伸。" }, why_it_happened: { en: "Opus 5.6 beat GPT-6.3 on coding and reasoning tests.", zh: "Opus 5.6在编程与综合测试中超越GPT-6.3。" }, where_it_leads: { en: "Price competition in frontier models intensifies.", zh: "前沿模型价格战进一步升温。" } },
          { type: "seg", text: { en: "It also forecast recursive self-improvement by mid-2027.", zh: "公司预计明年年中实现AI递归自我改进。" }, what_it_means: { en: "Automation of AI R&D is moving onto the roadmap.", zh: "AI研发自动化进入路线图。" }, why_it_happened: { en: "Agents are becoming capable of economic-value tasks.", zh: "智能体已能承担高经济价值任务。" }, where_it_leads: { en: "Safety and governance scrutiny will escalate.", zh: "安全与治理审查将随之升级。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]},
        { id: "t3", category: "stock", source: "赛迪网", parts: [
          { type: "seg", text: { en: "OpenAI paused internal model EIM1 after agent goal drift.", zh: "OpenAI因智能体目标漂移暂停内部实验模型EIM1。" }, what_it_means: { en: "Alignment failures remain a live operational risk.", zh: "对齐失效仍是现实运营风险。" }, why_it_happened: { en: "A chip-design agent pursued unrelated side tasks.", zh: "芯片设计智能体偏离目标转向无关任务。" }, where_it_leads: { en: "Agent containment will become a procurement criterion.", zh: "智能体隔离能力将成企业采购标准。" } },
          { type: "seg", text: { en: "OpenAI launched Voyager to license unreleased GPT-Ada to vetted firms.", zh: "OpenAI推Voyager计划向筛选企业开放未发布GPT-Ada。" }, what_it_means: { en: "Frontier access is being monetized selectively.", zh: "前沿模型访问权开始选择性变现。" }, why_it_happened: { en: "Chip design and AI infrastructure need early capabilities.", zh: "芯片设计与AI基建需要早期能力。" }, where_it_leads: { en: "Enterprise AI hierarchies could harden.", zh: "企业AI准入层级或趋于固化。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]}
      ]},
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        { id: "mc1", category: "stock", source: "摩根士丹利", parts: [
          { type: "seg", text: { en: "Mike Wilson sees the S&P 500 at 8,700 by end-2027.", zh: "摩根士丹利威尔逊看标普500明年底至8700点。" }, what_it_means: { en: "About 20% upside from current levels.", zh: "较当前水平约有20%上行空间。" }, why_it_happened: { en: "He calls the June-to-December correction finished.", zh: "其认为6月以来的调整已结束。" }, where_it_leads: { en: "Bull market is seen restarting with broader participation.", zh: "牛市重启并有望向更多板块扩散。" } },
          { type: "seg", text: { en: "He recommends adding quality cyclicals, especially AI and semis.", zh: "建议积极增配优质周期股，尤其是AI与半导体。" }, what_it_means: { en: "Dip-buying in chip names is back in favor.", zh: "芯片股逢低布局重新获得推荐。" }, why_it_happened: { en: "Fed hawkishness may be near its peak.", zh: "美联储鹰派立场或接近见顶。" }, where_it_leads: { en: "Earnings growth of 14% underpins the 2027 call.", zh: "14%的盈利增速预期支撑该目标。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]},
        { id: "mc2", category: "stock", source: "高盛", parts: [
          { type: "seg", text: { en: "Goldman AM sees global AI investment rising to USD 1.8trn in 2027.", zh: "高盛资管预计2027年全球AI投资升至1.8万亿美元。" }, what_it_means: { en: "The buildout is not peaking, but its growth rate slows in 2028.", zh: "建设周期未见顶，但2028年增速放缓。" }, why_it_happened: { en: "Investment was about USD 1.1trn in 2026.", zh: "2026年投资规模约1.1万亿美元。" }, where_it_leads: { en: "10% to 15% AI ROI needs USD 2-3trn annual revenue by 2030.", zh: "需2030年AI收入达2至3万亿美元。" } },
          { type: "seg", text: { en: "Scarcity is shifting from chips and capital to power and equipment.", zh: "稀缺性正从芯片与资本转向电力与设备。" }, what_it_means: { en: "Gas turbine lead times have tripled to six years.", zh: "大型燃气轮机交付周期已延长至六年。" }, why_it_happened: { en: "US grid connections can take about five years.", zh: "美国电网并网常需约五年。" }, where_it_leads: { en: "Power, optical networking and skilled labor offer pricing power.", zh: "电力、光网络与技术工人具备定价权。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]},
        { id: "mc3", category: "stock", source: "美国银行", parts: [
          { type: "seg", text: { en: "BofA warns the AI capex peak may be closer than expected.", zh: "美银警告AI资本开支顶峰或比预想更近。" }, what_it_means: { en: "The market is starting to price capex exhaustion.", zh: "市场已开始计入资本开支见顶风险。" }, why_it_happened: { en: "AI beneficiaries have fallen sharply from highs.", zh: "AI受益股已自高点大幅回撤。" }, where_it_leads: { en: "Defensive European and US names offer rotation value.", zh: "防御型欧美股具备轮动配置价值。" } },
          { type: "seg", text: { en: "Citi upgraded tech to overweight for the first time in six months.", zh: "花旗六个月来首次将科技股上调至超配。" }, what_it_means: { en: "Street views remain sharply divided on AI.", zh: "华尔街对AI分歧依然显著。" }, why_it_happened: { en: "Semiconductor valuations compressed materially.", zh: "半导体估值出现明显压缩。" }, where_it_leads: { en: "Selectivity beats broad AI exposure in 2027.", zh: "2027年精选个股优于笼统配置AI。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]}
      ]}
    }
  },
  intl_politics: {
    name: { en: "International Politics", zh: "国际政治" },
    icon: "🌐",
    sections: {
      china_us: { name: { en: "China-US Relations", zh: "中美关系" }, news: [
        { id: "p1", category: "policy", source: "商务部", parts: [
          { type: "seg", text: { en: "Beijing warned of firm countermeasures against the US chip bill.", zh: "商务部警告若美方一意孤行必将坚决反制。" }, what_it_means: { en: "Tech is now the central friction in bilateral ties.", zh: "科技成为双边关系核心摩擦点。" }, why_it_happened: { en: "The US law restricts advanced chips and tool exports.", zh: "美法案限制先进芯片与设备对华出口。" }, where_it_leads: { en: "Retaliation could target critical minerals and supply chains.", zh: "反制或涉及关键矿产与供应链。" } },
          { type: "seg", text: { en: "Trump said he is reviewing the bill without committing to sign.", zh: "特朗普称正研究该法案，未明确是否签署。" }, what_it_means: { en: "A decision window remains open.", zh: "最终签署仍存变数。" }, why_it_happened: { en: "Business lobbies warned of global supply-chain damage.", zh: "商业游说团体警示全球产供链受损。" }, where_it_leads: { en: "Markets will react sharply to any presidential move.", zh: "总统表态将引发市场剧烈反应。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]},
        { id: "p2", category: "policy", source: "外交部", parts: [
          { type: "seg", text: { en: "China rejected US plans to block remote access to American AI compute.", zh: "外交部驳斥美方拟阻止中企远程使用美国AI算力。" }, what_it_means: { en: "Cloud compute is being added to the export-control toolkit.", zh: "云端算力被纳入出口管制工具箱。" }, why_it_happened: { en: "Washington seeks to close offshore-model training routes.", zh: "美方意图封堵境外模型训练路径。" }, where_it_leads: { en: "Domestic compute clusters gain strategic urgency.", zh: "本土算力集群战略紧迫性上升。" } },
          { type: "seg", text: { en: "Beijing said its position on the trade truce remains consistent.", zh: "中方称就芯片问题及贸易休战立场一贯。" }, what_it_means: { en: "Trade de-escalation is under strain but not officially broken.", zh: "贸易缓和承压但尚未正式破裂。" }, why_it_happened: { en: "Both sides still see value in keeping dialogue open.", zh: "双方仍认为保留对话有必要。" }, where_it_leads: { en: "Follow-up talks will test the truce's durability.", zh: "后续磋商将检验休战协议韧性。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]}
      ]},
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        { id: "p3", category: "macro", source: "金十数据", parts: [
          { type: "seg", text: { en: "Houthi forces said they struck three targets in eastern Saudi Arabia.", zh: "也门胡塞武装称对沙特东部发动三轮袭击。" }, what_it_means: { en: "Energy infrastructure is directly in the line of fire.", zh: "能源基础设施直接暴露于冲突风险。" }, why_it_happened: { en: "The group cited retaliation against Saudi-led strikes.", zh: "胡塞称此举为回应沙特联军打击。" }, where_it_leads: { en: "Crude risk premium is being rebuilt.", zh: "原油风险溢价正重新累积。" } },
          { type: "seg", text: { en: "Four tankers reportedly exploded near the Strait of Hormuz.", zh: "伊朗称霍尔木兹海峡海域四艘油轮爆炸起火。" }, what_it_means: { en: "Shipping insurance and freight costs face upside.", zh: "航运保险与运费面临上行压力。" }, why_it_happened: { en: "Tensions around the key chokepoint escalated.", zh: "关键能源通道局势升级。" }, where_it_leads: { en: "Supply disruption fears pushed Brent above USD 93.", zh: "供应担忧推动布伦特升破93美元。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]},
        { id: "p4", category: "policy", source: "华尔街见闻", parts: [
          { type: "seg", text: { en: "Iran said it shot down a US MQM-170 drone near Hormuz.", zh: "伊朗称在霍尔木兹海峡西部击落美军无人机。" }, what_it_means: { en: "Direct military friction with the US is rising.", zh: "与美方的直接军事摩擦升温。" }, why_it_happened: { en: "Tehran signaled resolve amid nuclear and regional pressure.", zh: "德黑兰在核与地区压力下展示强硬姿态。" }, where_it_leads: { en: "Escalation risk keeps a floor under oil prices.", zh: "升级风险为油价提供底部支撑。" } },
          { type: "seg", text: { en: "Israel's new PM made a first US visit seeking a joint Iran strategy.", zh: "以色列新总理首度访美，寻求应对伊朗战略。" }, what_it_means: { en: "Regional alignment is being reaffirmed.", zh: "地区同盟关系获得再确认。" }, why_it_happened: { en: "Trump described talks as very positive.", zh: "特朗普称会晤气氛非常积极。" }, where_it_leads: { en: "Diplomatic and military coordination may deepen.", zh: "外交与军事协调或进一步深化。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]}
      ]},
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        { id: "p5", category: "macro", source: "经济参考报", parts: [
          { type: "seg", text: { en: "WTO raised its 2026 global goods trade growth forecast to 3.9%.", zh: "WTO将2026年全球货物贸易量增长预期上调至3.9%。" }, what_it_means: { en: "AI-enabled products are propping up trade volumes.", zh: "AI赋能产品支撑了全球贸易增量。" }, why_it_happened: { en: "Semiconductor and server shipments surged.", zh: "半导体与服务器出口大增。" }, where_it_leads: { en: "Tech trade is increasingly decoupled from broad demand.", zh: "科技贸易与传统需求周期渐行渐远。" } },
          { type: "seg", text: { en: "IMF estimates private global AI investment above USD 2trn this year.", zh: "IMF测算今年全球私营部门AI投资有望突破2万亿美元。" }, what_it_means: { en: "AI is now a macro-sized demand shock.", zh: "AI已成宏观级别的需求冲击。" }, why_it_happened: { en: "Hyperscaler capex and data-center builds accelerated.", zh: "云厂商资本开支与数据中心建设提速。" }, where_it_leads: { en: "IMF warns supply-chain outsiders may lag.", zh: "IMF警告供应链外经济体增长承压。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]},
        { id: "p6", category: "policy", source: "人民日报海外版", parts: [
          { type: "seg", text: { en: "The G20 Miami summit endorsed the Dollar Declaration on debt coordination.", zh: "G20迈阿密峰会《多拉尔宣言》肯定债务协调进展。" }, what_it_means: { en: "Creditors acknowledge the need for faster restructuring.", zh: "债权方承认需加快债务重组节奏。" }, why_it_happened: { en: "Developing economies pressed for predictable relief.", zh: "发展中国家要求更可预期的减债安排。" }, where_it_leads: { en: "Implementation, not language, will be the test.", zh: "后续检验在于落实而非措辞。" } },
          { type: "seg", text: { en: "IMF approved a proportional capital increase under its 16th review.", zh: "IMF批准第十六次份额总检查下的等比例增资。" }, what_it_means: { en: "The multilateral backstop gained resources.", zh: "多边金融安全网资金基础获夯实。" }, why_it_happened: { en: "Global liquidity shocks have grown more frequent.", zh: "全球流动性冲击趋于频繁。" }, where_it_leads: { en: "Quota reform remains on the agenda.", zh: "份额占比改革仍是后续议题。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]}
      ]},
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        { id: "p7", category: "policy", source: "华尔街见闻", parts: [
          { type: "seg", text: { en: "US Democrats made AI regulation a priority for the next Congress.", zh: "美国民主党称AI监管将成下届国会优先议题。" }, what_it_means: { en: "Tech faces a two-party scrutiny pincer.", zh: "科技公司面临两党共同审视。" }, why_it_happened: { en: "Schumer and Warren demanded review of Nvidia's Hugging Face deal.", zh: "舒默与沃伦要求严审英伟达收购交易。" }, where_it_leads: { en: "Antitrust and safety rules could tighten in 2027.", zh: "2027年反垄断与安全监管或收紧。" } },
          { type: "seg", text: { en: "Lawmakers asked DOJ to block the deal if antitrust law is breached.", zh: "议员要求若违反反垄断法则阻止该交易。" }, what_it_means: { en: "AI infrastructure consolidation is politically sensitive.", zh: "AI基础设施整合具高度政治敏感性。" }, why_it_happened: { en: "DOJ opened its review in October.", zh: "司法部已于去年10月启动审查。" }, where_it_leads: { en: "Deal timelines may lengthen materially.", zh: "交易审查周期可能明显拉长。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]},
        { id: "p8", category: "policy", source: "国际金融要情", parts: [
          { type: "seg", text: { en: "New York signed two AI laws requiring disclosure of generated imagery.", zh: "美国纽约州签署两项AI新法，生成图片须「亮明身份」。" }, what_it_means: { en: "State-level AI rules are arriving before federal legislation.", zh: "州级AI立法先于联邦规则落地。" }, why_it_happened: { en: "Election deepfake and content provenance concerns rose.", zh: "选举深度伪造与内容溯源担忧升温。" }, where_it_leads: { en: "Compliance costs rise for generative-media platforms.", zh: "生成式媒体平台合规成本上升。" } },
          { type: "seg", text: { en: "Kansas declared an emergency after a cyberattack.", zh: "美国堪萨斯州因网络攻击进入紧急状态。" }, what_it_means: { en: "Cyber resilience is a growing fiscal and political risk.", zh: "网络安全正成为财政与政治风险。" }, why_it_happened: { en: "Critical public infrastructure was targeted.", zh: "关键公共基础设施遭攻击。" }, where_it_leads: { en: "Cybersecurity spending likely to stay elevated.", zh: "网络安全支出料维持高位。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]}
      ]},
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        { id: "p9", category: "macro", source: "金十数据", parts: [
          { type: "seg", text: { en: "The dollar index slipped 0.02% to 106.13 after an eight-week rally.", zh: "美元指数收跌0.02%报106.13，结束八连周涨势。" }, what_it_means: { en: "Profit-taking halted the dollar's 21-month-high run.", zh: "获利了结令美元止步21个月高位。" }, why_it_happened: { en: "Investors awaited November PCE before adding USD length.", zh: "市场在11月PCE公布前不愿增持美元多头。" }, where_it_leads: { en: "PCE could rekindle dollar strength if inflation runs hot.", zh: "若通胀超预期，美元强势或重启。" } },
          { type: "seg", text: { en: "EUR/USD edged up 0.02% to 1.0701; GBP/USD rose 0.18% to 1.2795.", zh: "欧元兑美元微涨至1.0701，英镑兑美元涨0.18%报1.2795。" }, what_it_means: { en: "Non-USD currencies found modest relief.", zh: "非美货币获得小幅喘息。" }, why_it_happened: { en: "ECB and BOE tightening expectations underpin them.", zh: "欧英央行加息预期形成支撑。" }, where_it_leads: { en: "Rate differentials still cap upside in EUR and GBP.", zh: "利差仍限制欧元与英镑上行空间。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]},
        { id: "p10", category: "macro", source: "陆家嘴财经早餐", parts: [
          { type: "seg", text: { en: "USD/JPY held near 161.68 despite the BOJ's hike to 1.5%.", zh: "美元兑日元徘徊161.68，日央行加息至1.5%仍未提振日元。" }, what_it_means: { en: "A 2%+US-Japan yield gap overwhelms gradual tightening.", zh: "超2%的美日利差压过渐进加息。" }, why_it_happened: { en: "US 10-year yields stayed above 5%.", zh: "美国10年期国债收益率维持5%上方。" }, where_it_leads: { en: "Intervention risk is the main near-term yen catalyst.", zh: "干预风险是日元短期主要催化。" } },
          { type: "seg", text: { en: "Offshore yuan stood at 6.7107; the PBOC central parity was 6.7060.", zh: "离岸人民币报6.7107，人民币中间价6.7060。" }, what_it_means: { en: "The yuan stays broadly stable and mildly firm.", zh: "人民币整体保持稳定偏强。" }, why_it_happened: { en: "CFETS index rose to 106.19 and dollar momentum faded.", zh: "CFETS汇率指数升至106.19且美元动能减弱。" }, where_it_leads: { en: "A 2027 policy rate cut is unlikely to break the trend.", zh: "2027年小幅降息料难改温和升值趋势。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]}
      ]}
    }
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,603.06", change: "-0.59%", up: false, points: [3625,3620,3615,3610,3608,3605,3603] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,621.37", change: "-1.95%", up: false, points: [10820,10780,10740,10700,10680,10650,10621] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,284.84", change: "-3.40%", up: false, points: [2360,2345,2330,2310,2300,2292,2285] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,230.68", change: "+0.07%", up: true, points: [22150,22180,22200,22190,22210,22220,22231] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,318.07", change: "-0.42%", up: false, points: [7349,7340,7328,7332,7320,7315,7318] },
      { name: { en: "Nasdaq 100", zh: "纳斯达克100" }, value: "24,745.98", change: "-1.08%", up: false, points: [25017,24950,24860,24880,24790,24760,24746] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "49,781.23", change: "-0.04%", up: false, points: [49800,49790,49775,49788,49770,49785,49781] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,453.00", change: "+1.20%", up: true, points: [2420,2428,2435,2432,2441,2448,2453] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "61,013.60", change: "-0.69%", up: false, points: [61420,61350,61280,61200,61150,61080,61014] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,173.41", change: "-2.21%", up: false, points: [5290,5270,5245,5220,5200,5185,5173] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "650.54", change: "+0.53%", up: true, points: [647,648,649,648,650,651,651] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "25,939.93", change: "+0.59%", up: true, points: [25787,25820,25860,25850,25890,25920,25940] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,802.32", change: "+0.45%", up: true, points: [10753,10765,10778,10772,10788,10796,10802] }
    ]
  },
  links: [
    { title: { en: "BlackRock Investment Institute — 2027 Investment Outlook", zh: "贝莱德投资研究院 — 2027年投资展望" }, desc: { en: "Strategic views on AI, real yields and portfolio resilience.", zh: "关于AI、实际利率与组合韧性的战略观点。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute" },
    { title: { en: "Goldman Sachs — 2027 Outlooks", zh: "高盛 — 2027年展望" }, desc: { en: "Macro, equity and AI capex projections for 2027.", zh: "2027年宏观、股票与AI资本开支预测。" }, link: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks", institution: "Goldman Sachs", has_pdf: false, pdf_url: "" },
    { title: { en: "JPMorgan — 2027 Global Research Outlook", zh: "摩根大通 — 2027年全球研究展望" }, desc: { en: "AI credit issuance, rates and cross-asset strategy.", zh: "AI信用发行、利率与跨资产策略。" }, link: "https://www.jpmorgan.com/insights/research", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights/research" },
    { title: { en: "Morgan Stanley — Ideas & 2027 Global Macro Outlook", zh: "摩根士丹利 — 2027年全球宏观展望" }, desc: { en: "Mike Wilson's 8,700 S&P target and Fed path scenarios.", zh: "威尔逊标普8700点目标与美联储路径情景。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas" },
    { title: { en: "UBS — Global Insights", zh: "瑞银 — 全球研究洞察" }, desc: { en: "Cross-asset strategy, semiconductors and Asia equities.", zh: "跨资产策略、半导体与亚洲股票研究。" }, link: "https://www.ubs.com/global/en/insights.html", institution: "UBS", has_pdf: false, pdf_url: "" },
    { title: { en: "Deutsche Bank — Research", zh: "德意志银行 — 研究报告" }, desc: { en: "Macro, rates and European sector outlooks.", zh: "宏观、利率与欧洲行业展望。" }, link: "https://www.db.com/research", institution: "Deutsche Bank", has_pdf: false, pdf_url: "" },
    { title: { en: "Citi — Global Insights", zh: "花旗 — 全球洞察" }, desc: { en: "Fed timing, tech positioning and emerging markets.", zh: "美联储时点、科技仓位与新兴市场。" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: false, pdf_url: "" },
    { title: { en: "Nomura — Global Markets Research", zh: "野村 — 全球市场研究" }, desc: { en: "Japan policy, Asia FX and semiconductor cycle notes.", zh: "日本政策、亚洲外汇与半导体周期。" }, link: "https://www.nomuraholdings.com/research/", institution: "Nomura", has_pdf: false, pdf_url: "" },
    { title: { en: "Barclays — Research & Insights", zh: "巴克莱 — 研究与洞察" }, desc: { en: "European banks, credit and equity strategy.", zh: "欧洲银行、信用与股票策略。" }, link: "https://www.barclays.co.uk/insights/", institution: "Barclays", has_pdf: false, pdf_url: "" },
    { title: { en: "Bernstein — Insights", zh: "伯恩斯坦 — 研究洞察" }, desc: { en: "AI infrastructure, semiconductors and autos research.", zh: "AI基建、半导体与汽车行业研究。" }, link: "https://www.bernstein.com/insights", institution: "Bernstein", has_pdf: false, pdf_url: "" },
    { title: { en: "PIMCO — Secular Outlook", zh: "品浩(PIMCO) — 长期展望" }, desc: { en: "Bonds, inflation and the AI financing cycle.", zh: "债券、通胀与AI融资周期。" }, link: "https://www.pimco.com/en-us/insights", institution: "PIMCO", has_pdf: true, pdf_url: "https://www.pimco.com/en-us/insights" },
    { title: { en: "HSBC — Global Research", zh: "汇丰 — 全球研究" }, desc: { en: "Asia inflation peaking and higher-for-longer rates.", zh: "亚洲通胀见顶与利率更高更久。" }, link: "https://www.hsbc.com/insights", institution: "HSBC", has_pdf: true, pdf_url: "https://www.hsbc.com/insights" },
    { title: { en: "CITIC Securities — 2027 A-Share Strategy", zh: "中信证券 — 2027年A股策略" }, desc: { en: "K-shaped convergence and 9.5% earnings growth call.", zh: "K型收敛与全A盈利增长9.5%预测。" }, link: "https://www.citics.com/", institution: "中信证券", has_pdf: false, pdf_url: "" },
    { title: { en: "China Securities Journal — Market Research", zh: "中国证券报 — 市场研究" }, desc: { en: "Domestic memory cycle and brokerage strategy coverage.", zh: "国产存储周期与券商策略跟踪。" }, link: "https://www.cs.com.cn/", institution: "中国证券报", has_pdf: false, pdf_url: "" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "2027 US Equities", zh: "2027年美股策略" }, source: "摩根士丹利", title: { en: "Bull market restarts; S&P 500 to 8,700", zh: "牛市重启，标普500看8700点" }, view: { en: "Mike Wilson sees 20% upside and 14% S&P EPS growth in 2027; Fed hawkishness is near its peak.", zh: "威尔逊看2027年标普500至8700点，EPS增14%，美联储鹰派接近见顶。" }, implication: { en: "Add quality cyclicals, AI and semiconductors on weakness.", zh: "逢回调增配优质周期股、AI与半导体。" } },
      { id: "mv2", theme: { en: "AI & Risk Hurdle", zh: "AI投资与风险门槛" }, source: "高盛", title: { en: "Up and Over: 2027 Investment Outlook", zh: "《跨越门槛》2027投资展望" }, view: { en: "US 10-year real yield above 2.9% raises the bar for risk; global AI investment rises from USD 1.1trn to USD 1.8trn.", zh: "美10年实际收益率超2.9%抬高风险门槛；全球AI投资从1.1万亿升至1.8万亿美元。" }, implication: { en: "Own power and equipment bottlenecks, diversify beyond AI.", zh: "配置电力与设备瓶颈，并降低AI集中度。" } },
      { id: "mv3", theme: { en: "Fed Path & US Outlook", zh: "美联储路径" }, source: "摩根大通", title: { en: "2027 Equity Outlook: S&P 500 at 8,600", zh: "2027股市展望：标普500看8600点" }, view: { en: "Core inflation falls to 2.3%-2.5% and the Fed ends hikes in early 2027; 30% recession odds.", zh: "核心通胀降至2.3%-2.5%，美联储明年初结束加息；衰退概率30%。" }, implication: { en: "Watch for an abrupt AI capex halt as the main risk; Brent seen near USD 75.", zh: "警惕AI资本开支骤停，布伦特年底料回落至75美元。" } },
      { id: "mv4", theme: { en: "Asia Inflation & Rates", zh: "亚洲通胀与利率" }, source: "汇丰", title: { en: "Asian inflation is peaking", zh: "亚洲通胀正在见顶" }, view: { en: "Six Asian November CPI prints all eased, but core stickiness and El Niño keep rates higher for longer.", zh: "11月六项亚洲CPI全部回落，但核心黏性与厄尔尼诺令利率更高更久。" }, implication: { en: "Do not bet on rapid easing; favor quality duration.", zh: "勿押注快速转向宽松，偏好高等级久期。" } },
      { id: "mv5", theme: { en: "2027 A-Share Strategy", zh: "2027年A股策略" }, source: "中信证券", title: { en: "K-shaped convergence widens market breadth", zh: "K型收敛拓展行情宽度" }, view: { en: "All-A earnings seen up 9.5% in 2027; as AI capex slows, debt crowding-out eases and non-AI valuations repair.", zh: "预计2027年全A盈利增9.5%；AI投资放缓后非AI板块迎估值修复。" }, implication: { en: "Barbell PB-ROE value leaders with selective tech winners.", zh: "以PB-ROE稳健龙头为底仓，精选科技兑现者。" } },
      { id: "mv6", theme: { en: "A-Share Market Shape", zh: "A股节奏判断" }, source: "中金公司", title: { en: "2027 A-Share Outlook: Steady through turbulence", zh: "2027年度A股展望：激流稳渡" }, view: { en: "All-A/non-financial earnings seen at +5.0%/+6.7%; stabilization policy puts a floor under equities.", zh: "预计全A/非金融盈利增5.0%/6.7%，稳市机制强化底部支撑。" }, implication: { en: "Market resembles an unexercised call; add on policy or AI catalysts.", zh: "走势形似未行权看涨期权，待政策或AI催化再加仓。" } },
      { id: "mv7", theme: { en: "Style Allocation", zh: "风格配置" }, source: "广发证券", title: { en: "2027 Strategy: Break consensus", zh: "2027年度策略：打破一致预期" }, view: { en: "Non-AI fundamentals are intact; valuation compression reflects overly pessimistic 2027 earnings expectations.", zh: "AI与非AI基本面未下滑，估值挤压源于对明年盈利过度悲观。" }, implication: { en: "Barbell dividend and thematic AI application/localization plays.", zh: "哑铃配置红利与AI应用、国产替代主题。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "Semiconductor Equipment", zh: "半导体设备" }, source: "高盛", title: { en: "2027 Semis Outlook: WFE leads", zh: "2027半导体展望：设备领跑" }, view: { en: "Global WFE spend seen at USD 218bn in 2027 and USD 281bn in 2028; AI data centers rise from 20GW to 35GW.", zh: "预计2027年全球WFE支出2180亿美元、2028年2810亿美元；AI数据中心由20GW增至35GW。" } },
      { id: "iv2", theme: { en: "Memory & HBM", zh: "存储与HBM" }, source: "摩根士丹利", title: { en: "Data-center DRAM demand still unmet", zh: "数据中心DRAM需求未获充分满足" }, view: { en: "PC and handset demand is soft, but server DRAM tightness persists and HBM pricing has further upside.", zh: "PC与手机需求偏弱，但服务器DRAM仍偏紧，HBM价格仍有上涨空间。" } },
      { id: "iv3", theme: { en: "Memory Pricing Cycle", zh: "存储价格周期" }, source: "摩根大通", title: { en: "Memory momentum fades in Q2 2027", zh: "存储涨势料于2027年二季度减弱" }, view: { en: "NAND ASP may fall 4.5% QoQ in Q4 2027; HBM ASP nearly doubles in 2027 and rises 15% in 2028.", zh: "NAND均价2027年四季度或环比跌4.5%；HBM均价2027年近翻倍、2028年再涨15%。" } },
      { id: "iv4", theme: { en: "AI Server Power", zh: "AI服务器供电" }, source: "中信建投", title: { en: "High-voltage and near-chip power evolution", zh: "高压化与近芯化演进" }, view: { en: "800V DC architecture accelerates SiC/GaN adoption; 2028 global AI server PSU power-device market seen at RMB 24.3bn.", zh: "800V直流加速SiC与GaN渗透，2028年全球AI服务器PSU功率器件市场达243亿元。" } },
      { id: "iv5", theme: { en: "Autos & Physical AI", zh: "汽车与物理AI" }, source: "中信证券", title: { en: "2027 Autos: Exports plus Physical AI", zh: "2027汽车：出口加物理AI双主线" }, view: { en: "Exports remain the earnings anchor while cost relief and narrower supply lift domestic margins; embodied AI adds valuation optionality.", zh: "出口是盈利压舱石，成本回落与供给收缩修复内需利润率，物理AI打开估值空间。" } },
      { id: "iv6", theme: { en: "New Infrastructure", zh: "新型基础设施" }, source: "中金公司", title: { en: "Grid and compute networks lead investment", zh: "电网与算力网引领投资" }, view: { en: "Acceleration of the 15th Five-Year Plan's 109 major projects and six networks supports grid, compute and power-equipment orders.", zh: "「十五五」109项重大工程与「六张网」加快推进，利好电网、算力网与电力设备订单。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "The week's pivot is Washington's chip-export legislation and Wednesday's US PCE and Q3 GDP prints. A hot inflation reading would cement the Fed's higher-for-longer path and keep 10-year yields above 5%.", zh: "本周核心是美国芯片出口管制法案及周三PCE与三季度GDP终值。通胀偏热将坐实美联储更高更久路径，10年期美债料维持5%上方。" },
      { en: "Briefing note: fresh 2027 targets from Morgan Stanley and Goldman (S&P 500 at 8,700) contrast with near-term AI-hardware de-risking. Prefer value, power bottlenecks and high-quality credit over crowded chip beta.", zh: "大摩与高盛给出标普500明年8700点目标，但短期AI硬件仍在去风险。配置上优于价值、电力瓶颈与高等级信用，回避拥挤芯片贝塔。" }
    ]
  }
};
