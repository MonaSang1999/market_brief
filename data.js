const BRIEF_DATA = {
  date: { en: "December 24, 2026", zh: "2026年12月24日" },
  headline: { en: "Fed's hawkish hold-in-waiting meets a global holiday rally; AI capex and chip-export politics set 2027's tone", zh: "加息预期压顶下的圣诞反弹：AI资本开支与芯片出口博弈定调2027" },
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
        investment_advice: { en: "Pick top-rated short-duration ABS; record supply compresses spreads but keeps credit selection key.", zh: "优选高等级短久期不良ABS，供给放量压利差但信用甄别不可放松。" },
        parts: [
          { type: "seg", text: { en: "Non-performing ABS issuance topped RMB176bn this year, a record, with six deals priced in one day.", zh: "不良ABS年内发行突破1760亿元创历史新高，单日六单齐发。" }, what_it_means: { en: "Banks are accelerating bad-loan disposal via securitization ahead of year-end.", zh: "银行年末加快通过证券化出表处置不良资产。" }, why_it_happened: { en: "Credit pressure and capital-adequacy needs push lenders to free balance-sheet room.", zh: "信用压力与资本充足约束倒逼银行腾挪资产负债表。" }, where_it_leads: { en: "More distressed-debt supply and wider pricing dispersion in 2027.", zh: "明年不良资产供给继续放量，定价分化扩大。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn2", category: "capital_market", source: "财联社",
        investment_advice: { en: "Watch the panda-bond window as onshore yields stay low; hedge FX before adding duration.", zh: "低利率下熊猫债窗口打开，久期配置需先对冲汇率风险。" },
        parts: [
          { type: "seg", text: { en: "Abu Dhabi First Bank issued a RMB3bn three-year panda bond at 1.73%, the first by a Middle East commercial bank.", zh: "阿布扎比第一银行发行30亿元三年期熊猫债，票息1.73%，为首家中东商业银行。" }, what_it_means: { en: "Onshore RMB funding costs remain highly competitive for global issuers.", zh: "在岸人民币融资成本对全球发行人仍具明显吸引力。" }, why_it_happened: { en: "Ten-year CGB yields below 1.50% and a stable yuan lower issuance costs.", zh: "十年期国债收益率回到1.50%下方且人民币平稳，压低发行成本。" }, where_it_leads: { en: "Broader sovereign and Gulf issuer participation in panda bonds.", zh: "海湾与主权发行人有望陆续跟进熊猫债。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn3", category: "capital_market", source: "证券时报",
        investment_advice: { en: "Track memory-test equipment consolidation; cash deals with earnings skew offer clearer catalysts.", zh: "关注存储测试设备并购整合，现金收购且带业绩承诺的标的催化更清晰。" },
        parts: [
          { type: "seg", text: { en: "Aili Home agreed to pay RMB599.7mn cash for 92.27% of Oukangnuo, a memory-test equipment maker.", zh: "爱丽家居拟5.997亿元现金收购存储测试设备商欧康诺92.27%股权。" }, what_it_means: { en: "A traditional manufacturer is buying into AI-driven memory testing demand.", zh: "传统制造企业借并购切入AI带动的存储测试需求。" }, why_it_happened: { en: "Tight DRAM and NAND supply is lifting capex across test and packaging.", zh: "DRAM与NAND供应趋紧推升测试及封测环节资本开支。" }, where_it_leads: { en: "More A-share OFDI into semiconductor test and optical-chip assets.", zh: "A股公司向半导体测试与光芯片资产的并购将增多。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn4", category: "stock", source: "财联社",
        investment_advice: { en: "Pair bank defensives with high-fidelity semiconductor equipment; avoid crowded high-beta ChiNext names.", zh: "银行红利与半导体设备哑铃配置，规避拥挤的高波动创业板题材。" },
        parts: [
          { type: "seg", text: { en: "The Shanghai Composite fell 0.68% to 3,578.63 on Dec 23; ChiNext dropped 2.52% on RMB1.31tn turnover.", zh: "23日沪指跌0.68%报3578.63点，创业板指跌2.52%，两市成交1.31万亿元。" }, what_it_means: { en: "Risk appetite weakened broadly, with over 4,800 stocks declining.", zh: "市场风险偏好全面走弱，超4800只个股下跌。" }, why_it_happened: { en: "Global chip-export headlines and US rate jitters hit growth valuations.", zh: "海外芯片管制消息与美债利率扰动压制成长估值。" }, where_it_leads: { en: "Banks and dividend names likely to keep cushioning the index.", zh: "银行与红利股料继续为指数提供缓冲。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn5", category: "stock", source: "财联社",
        investment_advice: { en: "Favor domestic wafer-fab equipment with verified utilization; treat photoresist themes as trading only.", zh: "偏好有稼动率支撑的国产晶圆设备，光刻胶题材仅作交易性参与。" },
        parts: [
          { type: "seg", text: { en: "Wafer-fab and photoresist names rallied against the tape as SMIC ran at 97.3% utilization and Hua Hong at 102.9%.", zh: "中芯产能利用率97.3%、华虹102.9%，光刻机与光刻胶概念逆势活跃。" }, what_it_means: { en: "Full fab utilization is translating into equipment and materials orders.", zh: "晶圆厂高稼动率正转化为设备与材料订单。" }, why_it_happened: { en: "Domestic substitution accelerates as export controls tighten.", zh: "出口管制收紧加快国产替代节奏。" }, where_it_leads: { en: "Sustained order visibility for etch, deposition and materials suppliers.", zh: "刻蚀、薄膜沉积及材料厂商订单能见度提升。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn6", category: "stock", source: "财联社",
        investment_advice: { en: "Monitor optical-chip M&A premiums; only deals with confirmed customer orders merit following.", zh: "光通信芯片并购溢价抬升，仅具确定客户订单的交易值得跟踪。" },
        parts: [
          { type: "seg", text: { en: "Ingenic Semiconductor plans RMB648mn to take control of Yixinyuan, expanding into high-speed optical-communication chips.", zh: "英集芯拟斥资6.48亿元控股亿芯源，横向切入高速光通信芯片。" }, what_it_means: { en: "Chip firms are broadening from consumer into AI datacenter silicon.", zh: "芯片公司正从消费端向AI数据中心芯片延伸。" }, why_it_happened: { en: "AI cluster buildout is boosting demand for high-speed interconnect.", zh: "AI算力集群扩容拉动高速互连芯片需求。" }, where_it_leads: { en: "More horizontal consolidation across China's optical-chip chain.", zh: "国内光芯片产业链横向整合将增多。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn7", category: "macro", source: "国家统计局",
        parts: [
          { type: "seg", text: { en: "November industrial output rose 4.6% year on year, led by high-tech manufacturing at 18.3% and exports at 23.4%.", zh: "11月规上工业增加值同比增4.6%，高技术制造增18.3%，出口增23.4%。" }, what_it_means: { en: "Supply-side strength remains the economy's main engine.", zh: "供给端仍是经济增长的主要引擎。" }, why_it_happened: { en: "Equipment, robotics and 3D-printing output surged on tech investment.", zh: "装备、机器人与3D打印产量受科技投资拉动大增。" }, where_it_leads: { en: "Policy focus shifting from output to lifting domestic demand.", zh: "政策重心料从稳生产转向扩内需。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn8", category: "macro", source: "国家统计局",
        parts: [
          { type: "seg", text: { en: "November retail sales grew just 0.5%, while fixed-asset investment fell 8.9% and property investment dropped 22.1%.", zh: "11月社零同比仅增0.5%，固投降8.9%，房地产开发投资降22.1%。" }, what_it_means: { en: "Domestic demand remains the clear drag on growth.", zh: "内需仍是经济最明显的拖累项。" }, why_it_happened: { en: "Property adjustment and soft household confidence curb spending.", zh: "地产调整与居民信心偏弱抑制消费与投资。" }, where_it_leads: { en: "Stronger 2027 fiscal support for consumption and infrastructure.", zh: "明年财政对消费与基建的支持力度有望加大。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn9", category: "macro", source: "中国人民银行",
        parts: [
          { type: "seg", text: { en: "November social-financing stock reached RMB470.67tn, up 7%, with M2 at 7.1%, CPI at 0.6% and PPI at 5.3%.", zh: "11月末社融存量470.67万亿元增7%，M2增7.1%，CPI涨0.6%，PPI涨5.3%。" }, what_it_means: { en: "Credit expansion is steady while upstream price gains stay contained.", zh: "信用扩张平稳，上游涨价尚未传导至消费端。" }, why_it_happened: { en: "Ample liquidity and muted food prices keep inflation benign.", zh: "流动性充裕叠加食品价格回落使通胀温和。" }, where_it_leads: { en: "Room for gradual monetary easing without inflation constraints.", zh: "通胀无掣肘，货币政策仍有渐进宽松空间。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn10", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "China held its one-year LPR at 3.0% and five-year at 3.5% for a 19th straight month; PBOC's 7-day repo stays at 1.4%.", zh: "一年期LPR 3.0%、五年期3.5%连续19个月不变，央行7天逆回购利率维持1.4%。" }, what_it_means: { en: "The PBOC is prioritizing stability over immediate rate cuts.", zh: "央行短期以稳为主，未急于降息。" }, why_it_happened: { en: "Bank net-interest margins and yuan stability limit prompt easing.", zh: "银行净息差与人民币汇率约束即时降息。" }, where_it_leads: { en: "Targeted liquidity tools and a possible cut once Fed pressure eases.", zh: "更可能先用结构性工具，待美联储压力缓和再降息。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn11", category: "policy", source: "新华社",
        parts: [
          { type: "seg", text: { en: "The PBOC reiterated support for Central Huijin's 「quasi-stabilization fund」 role and pledged to use RRR and rate cuts.", zh: "央行再提支持中央汇金发挥「类平准基金」功能，并称综合运用降准降息。" }, what_it_means: { en: "Market stabilization is now an explicit annual policy mandate.", zh: "稳市机制已纳入年度经济工作部署。" }, why_it_happened: { en: "Authorities want to contain tail risk amid external rate shocks.", zh: "外部利率冲击下管理层需防范市场尾部风险。" }, where_it_leads: { en: "A firmer valuation floor for A-shares into 2027.", zh: "A股估值底部支撑在2027年更趋明确。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn12", category: "policy", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "Eight ministries said private firms may lead national major projects in AI, integrated circuits and embodied intelligence.", zh: "发改委等八部门明确民企可牵头AI、集成电路与具身智能国家重大项目。" }, what_it_means: { en: "Private capital gains formal access to strategic tech programs.", zh: "民营资本获准正式参与国家重大科技项目。" }, why_it_happened: { en: "Beijing wants faster commercialization of frontier technologies.", zh: "政策意在加快前沿技术产业化落地。" }, where_it_leads: { en: "More private-sector wins in compute and robotics procurement.", zh: "算力与机器人领域民企订单有望增加。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      {
        id: "ap1", category: "capital_market", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Samsung and SK Hynix extended long-term memory supply contracts to as long as seven years.", zh: "三星与SK海力士将存储芯片长期供应合同最长期限延长至7年。" }, what_it_means: { en: "Customers are locking in supply through the AI capex cycle.", zh: "客户正锁定AI资本开支周期内的存储供应。" }, why_it_happened: { en: "HBM and DRAM tightness gives suppliers pricing and duration power.", zh: "HBM与DRAM紧缺赋予供应商定价与长约话语权。" }, where_it_leads: { en: "Less spot-market volatility but higher contract-price floors.", zh: "现货波动下降，长协价格底抬高。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap2", category: "capital_market", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Southbound funds net-sold HK$1.9bn of Hong Kong equities, trimming SMIC and CNOOC while adding MinMax.", zh: "南向资金净卖出超19亿港元，减持中芯国际与中海油，继续流入MiniMax。" }, what_it_means: { en: "Mainland money is rotating within Hong Kong rather than exiting.", zh: "内地资金在港股内部调仓而非整体撤离。" }, why_it_happened: { en: "Chip-export risk and oil-price swings prompted profit-taking.", zh: "芯片管制风险与油价波动引发获利了结。" }, where_it_leads: { en: "Selective inflows into AI software and newly listed tech names.", zh: "资金将选择性流入AI软件与新上市科技股。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap3", category: "capital_market", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Morgan Stanley estimates SpaceX's AI business at over 60% of its valuation, with rockets under 3%.", zh: "摩根士丹利拆解SpaceX估值：AI业务占比超六成，航天不足3%。" }, what_it_means: { en: "The private space giant is now priced primarily as an AI infrastructure play.", zh: "这家私营航天巨头估值已主要锚定AI基础设施。" }, why_it_happened: { en: "Its $250bn Nvidia chip order reframed the growth story.", zh: "2500亿美元英伟达采购重塑了增长叙事。" }, where_it_leads: { en: "Higher scrutiny of AI funding loops in private markets.", zh: "一级市场对AI融资闭环的审视将更严格。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap4", category: "stock", source: "Wind万得",
        parts: [
          { type: "seg", text: { en: "The Nikkei 225 fell 1.34% to 60,196.63 as Advantest slid 5.99% and Tokyo Electron dropped 2.53%.", zh: "日经225跌1.34%报60196.63点，爱德万测试跌5.99%，东京电子跌2.53%。" }, what_it_means: { en: "Japanese chip-equipment stocks tracked Wall Street's AI selloff.", zh: "日本半导体设备股跟随美股AI回调。" }, why_it_happened: { en: "US export-control legislation and rate fears hit high-multiple tech.", zh: "美国出口管制法案与利率担忧冲击高估值科技股。" }, where_it_leads: { en: "A rebound on Dec 24 open, but volatility stays elevated.", zh: "24日开盘反弹，但波动率仍处高位。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap5", category: "stock", source: "Wind万得",
        parts: [
          { type: "seg", text: { en: "KOSPI gained 0.97% to 5,223.44, led by Korea Zinc up 9.18% and Doosan Enerbility up 7.71%.", zh: "韩国综合指数涨0.97%报5223.44点，韩国锌业涨9.18%，斗山能源涨7.71%。" }, what_it_means: { en: "Resources and power equipment outperformed memory chips.", zh: "资源与电力设备板块跑赢存储芯片。" }, why_it_happened: { en: "Energy-transition orders and commodity strength lifted industrials.", zh: "能源转型订单与商品走强提振工业股。" }, where_it_leads: { en: "KOSPI extending gains on Dec 24 after a 1.34% open.", zh: "24日高开1.34%后韩股有望延续升势。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap6", category: "stock", source: "国际金融报",
        parts: [
          { type: "seg", text: { en: "Hang Seng rose 1.63% to 22,593.49 and Hang Seng Tech climbed 1.32% to 3,592.58.", zh: "恒生指数涨1.63%报22593.49点，恒生科技指数涨1.32%报3592.58点。" }, what_it_means: { en: "Hong Kong outperformed mainland equities on the session.", zh: "港股当日明显跑赢内地股市。" }, why_it_happened: { en: "Weak US inflation data eased global risk aversion ahead of holidays.", zh: "技术性反弹与低估值吸引资金回流。" }, where_it_leads: { en: "Range-bound trading in holiday-thinned sessions.", zh: "假期交投清淡下料维持区间震荡。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap7", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "South Korea's potential growth is now seen at 2.4% for 2026-2028, up from about 2% in the prior estimate.", zh: "韩国央行将2026至2028年潜在增速预期由约2%上调至2.4%。" }, what_it_means: { en: "The AI memory supercycle is lifting Korea's structural growth.", zh: "AI存储超级周期正抬高韩国结构性增速。" }, why_it_happened: { en: "Korea's central role in the global AI supply chain boosts investment.", zh: "韩国在全球AI供应链中的关键地位带动投资。" }, where_it_leads: { en: "Higher neutral-rate assumptions and more BOK tightening.", zh: "中性利率假设上移，韩国央行加息路径更长久。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap8", category: "macro", source: "陆家嘴财经早餐",
        parts: [
          { type: "seg", text: { en: "South Korea's births rose 13.9% in the first ten months to 243,000, the strongest since 2019.", zh: "韩国前10个月出生人口24.3万人，同比增13.9%，创2019年以来同期最高。" }, what_it_means: { en: "Demographic decline is showing early signs of stabilization.", zh: "人口下滑出现初步企稳迹象。" }, why_it_happened: { en: "Cash incentives and housing support are nudging up fertility.", zh: "现金补贴与住房支持温和提振生育意愿。" }, where_it_leads: { en: "Longer-term relief to pension and labour-supply pressures.", zh: "长期缓解养老金与劳动力供给压力。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap9", category: "macro", source: "阿思达克财经",
        parts: [
          { type: "seg", text: { en: "Australia's ASX 200 slipped 0.4% to 8,762 while India's Sensex edged up 0.16% to 82,965.33.", zh: "澳洲200指数跌0.4%报8762点，印度SENSEX30涨0.16%报82965.33点。" }, what_it_means: { en: "Regional equity performance diverged on local policy outlooks.", zh: "区域股市因各自政策预期而分化。" }, why_it_happened: { en: "RBA's inflation warning and RBI's 50bp hike weighed differently.", zh: "澳洲联储通胀警告与印度央行加息50基点影响各异。" }, where_it_leads: { en: "Rate-sensitive Australian banks lagging Indian cyclicals.", zh: "利率敏感的澳洲银行股料落后印度周期股。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap10", category: "policy", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "The Bank of Japan signalled a hike to 1.5% at its Dec 17-18 meeting, with core inflation potentially topping 3% by March.", zh: "日本央行拟在12月17至18日会议加息至1.5%，明年3月前核心通胀或破3%。" }, what_it_means: { en: "Japan is normalizing policy faster than its bond market has priced.", zh: "日本政策正常化快于债市定价。" }, why_it_happened: { en: "Oil-driven inflation and a weak yen are forcing tighter policy.", zh: "油价推动的通胀与疲弱日元迫使政策收紧。" }, where_it_leads: { en: "Upward pressure on JGB yields and further yen volatility.", zh: "日债收益率承压上行，日元波动加剧。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap11", category: "policy", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "India's RBI raised its repo rate 50bp to 6%, doubling the expected move and flagging possible further tightening.", zh: "印度央行意外加息50个基点至6%，幅度超预期并暗示或继续加息。" }, what_it_means: { en: "Asia's inflation fight is far from over.", zh: "亚洲抗通胀进程远未结束。" }, why_it_happened: { en: "High energy prices are feeding into food and core inflation.", zh: "高油价向食品与核心通胀传导。" }, where_it_leads: { en: "Slower Indian credit growth and pressure on rate-sensitive sectors.", zh: "印度信贷增速放缓，利率敏感行业承压。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "ap12", category: "policy", source: "陆家嘴财经早餐",
        parts: [
          { type: "seg", text: { en: "China's SAFE rolled out nationwide cross-border trade FX settlement facilitation and eased reporting for A-class exporters.", zh: "外汇局全国推广跨境贸易外汇收支便利化，A类企业可免报贸易信贷。" }, what_it_means: { en: "Compliance costs fall for exporters with clean records.", zh: "合规记录良好的外贸企业成本下降。" }, why_it_happened: { en: "Authorities want to support trade amid rising global barriers.", zh: "贸易壁垒抬升之际需为外贸企业减负。" }, where_it_leads: { en: "Faster yuan settlement growth in cross-border commerce.", zh: "跨境贸易人民币结算有望提速。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      {
        id: "us1", category: "capital_market", source: "财联社",
        investment_advice: { en: "Treat AI-bond supply as a credit-spread indicator; prefer secured data-center debt over unsecured hyperscaler paper.", zh: "以AI债供给作信用利差风向标，优先有担保数据中心债而非无担保云厂商债。" },
        parts: [
          { type: "seg", text: { en: "JPMorgan forecasts 2027 AI-related investment-grade debt issuance at $450bn, making absorption capacity the top credit challenge.", zh: "摩根大通预计2027年AI相关投资级债发行升至4500亿美元，消化能力成首要挑战。" }, what_it_means: { en: "AI infrastructure is now a main driver of IG bond supply.", zh: "AI基建已成为投资级债供给的核心来源。" }, why_it_happened: { en: "Hyperscalers are funding datacenters with debt as cash flow lags capex.", zh: "资本开支超出现金流，云厂商转向债务融资。" }, where_it_leads: { en: "Wider credit spreads if AI revenue disappoints in 2027.", zh: "若2027年AI收入不及预期，信用利差将走阔。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us2", category: "capital_market", source: "新华财经",
        investment_advice: { en: "Hold short-dated Treasuries for carry; long duration needs a clearer inflation top.", zh: "短端美债提供票息安全垫，长久期需等待通胀见顶信号。" },
        parts: [
          { type: "seg", text: { en: "The 10-year Treasury yield closed at 5.015% and the 2-year at 4.861% after the November PCE release.", zh: "11月PCE公布后，10年期美债收益率报5.015%，2年期报4.861%。" }, what_it_means: { en: "The curve is pricing a prolonged restrictive policy path.", zh: "收益率曲线定价偏紧政策将维持更久。" }, why_it_happened: { en: "Core PCE hit 3.4%, lifting January hike odds to 85%.", zh: "核心PCE升至3.4%，1月加息概率升至85%。" }, where_it_leads: { en: "Yields staying elevated into the first quarter.", zh: "美债收益率料高位运行至一季度。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us3", category: "capital_market", source: "环球网",
        investment_advice: { en: "Use T-bill supply and reserve-management ops to gauge year-end funding stress, not policy direction.", zh: "以短债供给与储备管理操作观察年末资金压力，勿误读为政策转向。" },
        parts: [
          { type: "seg", text: { en: "The New York Fed restarted reserve-management purchases of about $10bn in T-bills, with $12.4bn of reinvestments.", zh: "纽约联储重启约100亿美元国库券储备管理购债，并同步再投资124亿美元。" }, what_it_means: { en: "Technical liquidity support ahead of year-end funding strain.", zh: "年末资金面紧张前的流动性预防性安排。" }, why_it_happened: { en: "Seasonal repo pressure and a rising Treasury General Account.", zh: "季节性回购压力与财政部一般账户余额上升。" }, where_it_leads: { en: "Slightly easier bill yields, without any shift in Fed stance.", zh: "短债收益率略缓和，但美联储政策立场不变。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us4", category: "stock", source: "新华财经",
        investment_advice: { en: "Favor mega-cap cloud names converting AI spend into earnings over purely valuation-driven hardware names.", zh: "优选AI投入开始兑现盈利的大型云厂商，回避纯估值驱动的硬件股。" },
        parts: [
          { type: "seg", text: { en: "The Dow rose 0.65% to 50,106.46, the S&P 500 gained 0.82% to 7,378.44 and Nasdaq added 1.14% to 25,028.96.", zh: "道指涨0.65%报50106.46点，标普500涨0.82%报7378.44点，纳指涨1.14%。" }, what_it_means: { en: "All eleven S&P sectors advanced, led by tech and industrials.", zh: "标普11大板块全线上涨，科技与工业领涨。" }, why_it_happened: { en: "Holiday optimism outweighed a hot inflation print.", zh: "假日乐观情绪盖过偏热的通胀数据。" }, where_it_leads: { en: "A tentative Santa Claus rally, though thin volumes limit signal.", zh: "圣诞行情初现，但清淡成交削弱信号意义。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us5", category: "stock", source: "中国证券报",
        investment_advice: { en: "Keep NVDA exposure sized for regulatory headlines; prefer memory and networking with firmer contract pricing.", zh: "英伟达仓位需防监管消息冲击，合约定价更实的存储与网络更具韧性。" },
        parts: [
          { type: "seg", text: { en: "The Philadelphia Semiconductor Index rebounded 1.75% to 9,831.26 with Nvidia up 4.36% and Coherent up 5.27%.", zh: "费城半导体指数反弹1.75%报9831.26点，英伟达涨4.36%，Coherent涨5.27%。" }, what_it_means: { en: "Chip buyers stepped in after a 4% export-bill driven drop.", zh: "芯片股在出口法案引发4%大跌后迎来抄底。" }, why_it_happened: { en: "SpaceX's reported $250bn Nvidia order rekindled demand optimism.", zh: "SpaceX拟采购2500亿美元英伟达芯片重燃需求预期。" }, where_it_leads: { en: "Policy headlines remaining the dominant near-term swing factor.", zh: "政策消息仍是短期主导波动的核心变量。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us6", category: "stock", source: "陆家嘴财经早餐",
        investment_advice: { en: "Watch Anthropic's debt-financing terms as a barometer of private AI credit appetite.", zh: "以Anthropic债务融资条款观察一级市场AI信贷风险偏好。" },
        parts: [
          { type: "seg", text: { en: "Anthropic jumped 10.92% and CoreWeave gained 6.6% as AI financing deals drew fresh buyers.", zh: "Anthropic大涨10.92%，CoreWeave涨6.6%，AI融资交易吸引新买盘。" }, what_it_means: { en: "Investors are still chasing private and semi-private AI exposure.", zh: "资金仍在追逐一级及准上市AI标的。" }, why_it_happened: { en: "Nvidia's $500bn financing framework is unlocking vendor-backed debt.", zh: "英伟达5000亿美元融资框架带动供应商支持型债务。" }, where_it_leads: { en: "More circular vendor-financing scrutiny from regulators.", zh: "循环融资结构将招致更多监管审视。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us7", category: "macro", source: "金十数据",
        parts: [
          { type: "seg", text: { en: "November core PCE rose 3.4% year on year, a three-year high, while headline PCE reached 3.8% and Q3 GDP growth was 4.3%.", zh: "11月核心PCE同比3.4%创三年新高，整体PCE达3.8%，三季度GDP终值增4.3%。" }, what_it_means: { en: "Growth resilience plus sticky inflation rule out a Fed pivot.", zh: "增长韧性与通胀黏性排除美联储转向可能。" }, why_it_happened: { en: "Energy shock passthrough and firm demand keep prices elevated.", zh: "能源冲击传导与需求稳健使物价居高不下。" }, where_it_leads: { en: "Another 25bp hike in January is now the base case.", zh: "1月再加息25个基点成为基准情形。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us8", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "November new-home sales fell to a 562,000 annualized pace versus 650,000 expected, and December consumer confidence dropped 10.2 points to 92.2.", zh: "11月新房销售年化56.2万套低于预期65万套，12月消费者信心跌10.2点至92.2。" }, what_it_means: { en: "High mortgage rates are finally biting household demand.", zh: "高房贷利率开始明显压制居民需求。" }, why_it_happened: { en: "10-year yields above 5% and rate-hike expectations hit sentiment.", zh: "10年期美债破5%与加息预期打击信心。" }, where_it_leads: { en: "A softer housing and消费 backdrop entering 2027.", zh: "2027年住房与消费动能料进一步转弱。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us9", category: "macro", source: "中国证券报",
        parts: [
          { type: "seg", text: { en: "Amazon disclosed over $276bn of US data-center investment since 2011, contributing more than $102bn to US GDP.", zh: "亚马逊披露2011年以来美国数据中心累计投资超2760亿美元，拉动GDP逾1020亿美元。" }, what_it_means: { en: "AI capex has become a measurable macro growth pillar.", zh: "AI资本开支已成为可量化的宏观增长支柱。" }, why_it_happened: { en: "Cloud and AI workloads require massive domestic compute buildout.", zh: "云与AI负载需要大规模本土算力建设。" }, where_it_leads: { en: "Power and electrical-equipment bottlenecks staying tight.", zh: "电力与电气设备瓶颈持续偏紧。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us10", category: "policy", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "The Fed hiked 25bp to 4.00%-4.25% in December in a 12-0 vote, with the dot plot pointing to two more hikes in 2027.", zh: "美联储12月全票加息25个基点至4.00%-4.25%，点阵图指向2027年再加两次。" }, what_it_means: { en: "The terminal rate is higher and further away than markets hoped.", zh: "利率终点更高且更远，与市场此前预期相悖。" }, why_it_happened: { en: "Inflation remains well above target while labour markets stay resilient.", zh: "通胀远高于目标且就业市场仍有韧性。" }, where_it_leads: { en: "A higher-for-longer dollar and continued pressure on equities.", zh: "美元维持强势，估值持续承压。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us11", category: "policy", source: "澎湃新闻",
        parts: [
          { type: "seg", text: { en: "Congress passed the Export Control Modernization Act, but Trump said he is still weighing a veto over chip-stock fallout.", zh: "国会通过《2026年出口管制现代化法案》，特朗普称因芯片股承压仍在考虑否决。" }, what_it_means: { en: "The tightest chip curbs yet are not yet law.", zh: "史上最严芯片管制法案尚未正式生效。" }, why_it_happened: { en: "Allies including the EU and ASML joined industry in opposing extraterritorial rules.", zh: "欧盟与阿斯麦等盟友及业界反对域外管辖条款。" }, where_it_leads: { en: "A veto showdown or narrowed rules in early 2027.", zh: "明年初或现否决博弈或条款收窄。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us12", category: "policy", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "US two-party state attorneys general sued AI firms to halt new model training, while Washington plans a review of foreign grid equipment.", zh: "美国两党四州检察长起诉AI企业要求暂停新模型训练，并拟审查外国电网设备。" }, what_it_means: { en: "AI regulation is spreading from export controls to safety and supply chains.", zh: "AI监管从出口管制扩散至安全与供应链审查。" }, why_it_happened: { en: "Cyber incidents and grid-security concerns are galvanizing lawmakers.", zh: "网络攻击与电网安全担忧推动立法动作。" }, where_it_leads: { en: "Higher compliance costs for hyperscalers and grid suppliers.", zh: "云厂商与电网设备商合规成本上升。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      {
        id: "eu1", category: "capital_market", source: "澎湃新闻",
        parts: [
          { type: "seg", text: { en: "AstraZeneca agreed to acquire Rhythm Pharmaceuticals for about $10.1bn cash plus up to $1.1bn in contingent rights.", zh: "阿斯利康拟以约101亿美元现金加最高11亿美元里程碑权利收购Rhythm制药。" }, what_it_means: { en: "Big pharma is paying up for rare-disease obesity assets.", zh: "跨国药企为罕见病肥胖症资产支付高溢价。" }, why_it_happened: { en: "Obesity treatment is shifting toward targeted mechanisms beyond GLP-1.", zh: "肥胖症治疗正从GLP-1转向精准机制。" }, where_it_leads: { en: "More M&A in niche metabolic and rare-disease biotech.", zh: "代谢与罕见病生物科技并购将增多。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu2", category: "capital_market", source: "环球市场播报",
        parts: [
          { type: "seg", text: { en: "MTU Aero Engines said it is considering buying Melrose Industries, parent of GKN Aerospace, lifting defence stocks.", zh: "MTU航空发动机考虑收购GKN Aerospace母公司梅尔罗斯工业，提振防务板块。" }, what_it_means: { en: "European aerospace consolidation is accelerating on rearmament demand.", zh: "重整军备需求推动欧洲航空航天整合。" }, why_it_happened: { en: "Defence order backlogs are at multi-year highs.", zh: "防务订单储备处于多年高位。" }, where_it_leads: { en: "Further cross-border deals in engines and defence systems.", zh: "发动机与防务系统跨境并购料延续。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu3", category: "capital_market", source: "市场资讯",
        parts: [
          { type: "seg", text: { en: "Siemens set April 30, 2027 to spin off 34.1% of Siemens Healthineers via a 2:1 share distribution.", zh: "西门子敲定2027年4月30日按2比1分拆西门子医疗34.1%股权。" }, what_it_means: { en: "A €120bn-debt reduction and a sharper industrial-AI focus.", zh: "助力偿还约120亿欧元债务并聚焦工业AI。" }, why_it_happened: { en: "Investors want pure-play tech exposure rather than a conglomerate discount.", zh: "投资者偏好纯科技标的，回避集团折价。" }, where_it_leads: { en: "Shareholder votes in February as the key execution test.", zh: "明年2月股东大会表决是执行关键。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu4", category: "stock", source: "国际金融报",
        parts: [
          { type: "seg", text: { en: "Germany's DAX climbed 1.44% to 26,314.62, France's CAC 40 rose 1.07% and the UK's FTSE 100 gained 0.97% to 10,907.42.", zh: "德国DAX涨1.44%报26314.62点，法国CAC40涨1.07%，英国富时100涨0.97%。" }, what_it_means: { en: "European equities outperformed on lower AI concentration.", zh: "AI敞口较低令欧股表现相对抗跌。" }, why_it_happened: { en: "Tech and defence led a broad holiday-week rebound.", zh: "科技与防务板块引领圣诞周反弹。" }, where_it_leads: { en: "STOXX 600 staying ahead of US and Asian benchmarks into year-end.", zh: "斯托克600年末有望继续领先美亚股指。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu5", category: "stock", source: "环球市场播报",
        parts: [
          { type: "seg", text: { en: "Europe's ten largest luxury stocks hit a four-year low, shedding about €350bn in value; Kering booked a €1.2bn Valentino impairment.", zh: "欧洲十大奢侈品股跌至四年低位，市值缩水约3500亿欧元；开云计提12亿欧元减值。" }, what_it_means: { en: "China's weak luxury demand is resetting sector earnings.", zh: "中国需求疲弱正重估奢侈品板块盈利。" }, why_it_happened: { en: "Slower Chinese consumption and brand fatigue hit pricing power.", zh: "中国消费放缓与品牌疲劳削弱提价能力。" }, where_it_leads: { en: "Kering down nearly 50% in 2026, its worst year in two decades.", zh: "开云年内跌近50%，或创二十年最差表现。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu6", category: "stock", source: "澎湃新闻",
        parts: [
          { type: "seg", text: { en: "Novo Nordisk won FDA approval for CagriSema and an oral Ozempic 25mg dose, both slated for a January US launch.", zh: "诺和诺德CagriSema与口服Ozempic 25mg获FDA批准，均拟明年1月美国上市。" }, what_it_means: { en: "Combination and oral obesity therapies extend the product cycle.", zh: "复方与口服减肥药延长产品生命周期。" }, why_it_happened: { en: "Demand is shifting from single-agent GLP-1 to multi-mechanism regimens.", zh: "需求从单靶点GLP-1转向多机制方案。" }, where_it_leads: { en: "Fiercer competition in peptide manufacturing and pricing.", zh: "多肽产能与定价竞争将加剧。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu7", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Eurozone November inflation was confirmed at 3.7%, with energy prices up 17.9% and services at 3.1%, still near double the ECB target.", zh: "欧元区11月通胀终值3.7%，能源涨17.9%，服务涨3.1%，仍近目标两倍。" }, what_it_means: { en: "The energy shock has broadened into services inflation.", zh: "能源冲击已扩散至服务业通胀。" }, why_it_happened: { en: "The Iran conflict kept European gas and oil costs elevated.", zh: "伊朗冲突推升欧洲油气成本。" }, where_it_leads: { en: "Core inflation staying above 2.8% through 2027.", zh: "2027年核心通胀料维持在2.8%上方。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu8", category: "macro", source: "MoneyDJ",
        parts: [
          { type: "seg", text: { en: "The eurozone December composite PMI slowed to 51.3, a six-month low, as French activity contracted and German momentum faded.", zh: "欧元区12月综合PMI初值降至51.3的六个月低点，法国萎缩、德国动能减弱。" }, what_it_means: { en: "Stagflation risk is rising across the bloc.", zh: "欧元区滞胀风险上升。" }, why_it_happened: { en: "Rate hikes and high energy costs are squeezing demand.", zh: "加息与高能源成本挤压需求。" }, where_it_leads: { en: "A difficult policy trade-off for the ECB in 2027.", zh: "欧洲央行明年政策两难加剧。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu9", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "UK unemployment rose to 4.7% and December composite PMI fell from 53.4 to 50.5, nearing stagnation.", zh: "英国失业率升至4.7%，12月综合PMI由53.4降至50.5，逼近停滞。" }, what_it_means: { en: "The UK labour market is cooling faster than inflation.", zh: "英国就业市场降温快于通胀回落。" }, why_it_happened: { en: "Tighter monetary policy and weak business confidence weigh on hiring.", zh: "紧缩政策与企业信心偏弱抑制招聘。" }, where_it_leads: { en: "A weaker sterling and pressure on rate-sensitive UK equities.", zh: "英镑承压，利率敏感型英国股票承压。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu10", category: "policy", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "The ECB raised all three key rates by 25bp, taking the deposit rate to 2.75%, its third hike of 2026.", zh: "欧洲央行加息25个基点，存款机制利率升至2.75%，为年内第三次加息。" }, what_it_means: { en: "Inflation expectations management now overrides growth worries.", zh: "通胀预期管理优先于增长担忧。" }, why_it_happened: { en: "The ECB lifted 2027 inflation forecasts from 2.5% to 3.1%.", zh: "欧央行将2027年通胀预期由2.5%上调至3.1%。" }, where_it_leads: { en: "Two-year German yields higher and the 2% target deferred to 2029.", zh: "德国短端收益率上行，2%目标推迟至2029年。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu11", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "The Bank of England held at 4% in a 5-4 vote, against market pricing of roughly 80% odds for a hike.", zh: "英国央行以5比4意外维持利率4%不变，会前市场定价加息概率约80%。" }, what_it_means: { en: "A pause, not a pivot, with a February hike still on the table.", zh: "这是观望式暂停而非转向，2月仍可能加息。" }, why_it_happened: { en: "Falling energy prices cut the 2027 inflation peak forecast from 5% to 4%.", zh: "能源回落使明年通胀峰值预期由5%降至4%。" }, where_it_leads: { en: "A data-dependent February meeting with fresh forecasts.", zh: "2月会议将伴随新预测，继续逐次决策。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu12", category: "policy", source: "商务部",
        parts: [
          { type: "seg", text: { en: "The EU postponed mutual EV tariffs with the UK and finalised 28.8%-70.5% countervailing duties on Chinese lightweight thermal paper.", zh: "欧盟与英国再度推迟互征电动车关税，并对中国低克重热敏纸终裁征收28.8%至70.5%反补贴税。" }, what_it_means: { en: "Trade policy is being selective rather than uniformly protectionist.", zh: "欧盟贸易政策呈选择性而非全面保护主义。" }, why_it_happened: { en: "Brussels is shielding niche industries while avoiding a UK escalation.", zh: "布鲁塞尔保护细分产业，同时避免与英国升级摩擦。" }, where_it_leads: { en: "More targeted duties under the proposed DiversifyEU framework.", zh: "DiversifyEU框架下针对性关税料增多。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
  },
  tech_ai: {
    name: { en: "Technology & AI", zh: "科技与AI" },
    icon: "💻",
    sections: {
      tech_companies: { name: { en: "Tech Companies", zh: "科技公司动态" }, news: [
        {
          id: "tc1", category: "stock", source: "陆家嘴财经早餐",
          parts: [
            { type: "seg", text: { en: "SpaceX is reportedly set to buy about $250bn of Nvidia chips in 2027, over a third of Nvidia's $700bn expected sales.", zh: "SpaceX据悉2027年将采购约2500亿美元英伟达芯片，占后者预期销售额三分之一以上。" }, what_it_means: { en: "A single private buyer is becoming a systemic demand pillar.", zh: "单一私营客户正成为系统性需求支柱。" }, why_it_happened: { en: "Nvidia is offering discounts and priority supply to secure the order.", zh: "英伟达以折扣与优先供货锁定大单。" }, where_it_leads: { en: "Greater concentration risk in Nvidia's revenue forecast.", zh: "英伟达营收预测的集中度风险上升。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "tc2", category: "stock", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "OpenAI's Jalapeño inference chip delivered 22.1mn tokens/s per MW in tests, 17.1x Nvidia's Vera Rubin NVL72 at low latency.", zh: "OpenAI自研推理芯片Jalapeño低延迟下每兆瓦吞吐2210万Token/秒，达英伟达NVL72的17.1倍。" }, what_it_means: { en: "Custom silicon is narrowing Nvidia's efficiency moat.", zh: "自研芯片正削弱英伟达的能效护城河。" }, why_it_happened: { en: "GPT models helped design the chip alongside Broadcom.", zh: "GPT模型联合博通参与芯片设计。" }, where_it_leads: { en: "Small-scale deployment by end-2026 and broader ASIC adoption.", zh: "年底小规模部署，定制ASIC渗透加速。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "tc3", category: "stock", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "Google's Gemini Titanium found over 100 zero-day vulnerabilities in 48 hours and will be commercialised via the $32bn Wiz acquisition.", zh: "谷歌Gemini Titanium 48小时发现逾百个零日漏洞，将借320亿美元收购的Wiz商业化。" }, what_it_means: { en: "AI cybersecurity is moving from research to enterprise revenue.", zh: "AI网络安全正从研究走向企业收入。" }, why_it_happened: { en: "AI-driven attacks are forcing defenders to automate discovery.", zh: "AI攻击迫使防守方自动化漏洞发现。" }, where_it_leads: { en: "Wells Fargo sees AI security spend rising sixfold by 2031.", zh: "富国银行预计2031年AI安全支出增至六倍。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        {
          id: "mc1", category: "stock", source: "财联社",
          parts: [
            { type: "seg", text: { en: "Goldman Sachs says AI capex has become a standalone macro factor, driving about 60% of equity earnings growth this year.", zh: "高盛称AI资本开支已成独立宏观因子，贡献年内约60%的股市盈利增长。" }, what_it_means: { en: "An AI pullback now spills into bonds, credit, FX and copper.", zh: "AI回调将传导至债市、信用、外汇与铜价。" }, why_it_happened: { en: "AI-linked firms make up roughly 20% of global equity market cap.", zh: "AI相关板块约占全球股市市值20%。" }, where_it_leads: { en: "AI cooling plus hawkish central banks is the main 2027 tail risk.", zh: "AI降温叠加央行偏鹰是2027年主要尾部风险。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "mc2", category: "stock", source: "证券时报",
          parts: [
            { type: "seg", text: { en: "Morgan Stanley, Goldman Sachs and JPMorgan all see the S&P 500 at 8,600-8,700 by end-2027 on an intact AI investment cycle.", zh: "大摩、高盛与摩根大通均看标普500明年底至8600至8700点，认为AI投资周期未破。" }, what_it_means: { en: "Wall Street's consensus has turned firmly constructive again.", zh: "华尔街共识重新转向明确看多。" }, why_it_happened: { en: "Earnings growth and AI productivity gains are expected to offset slower capex.", zh: "盈利增长与AI生产率提升料抵消资本开支放缓。" }, where_it_leads: { en: "A sharp AI capex stop remains the key bear-case trigger.", zh: "AI资本开支骤停仍是核心下行触发点。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "mc3", category: "stock", source: "财联社",
          parts: [
            { type: "seg", text: { en: "BlackRock's 2027 outlook shifts focus from AI builders to AI adopters, with US growth slowing to about 2%.", zh: "贝莱德2027展望将焦点从AI基建转向AI应用，预计美国增速放缓至约2%。" }, what_it_means: { en: "Returns should come from firms monetising AI, not just selling hardware.", zh: "收益来源将转向真正变现AI的企业而非硬件卖家。" }, why_it_happened: { en: "10-year yields above 5% raise the hurdle for unfunded capex.", zh: "10年期美债破5%抬高未融资资本开支门槛。" }, where_it_leads: { en: "Short-dated Treasuries and selective credit regaining appeal.", zh: "短端美债与精选信用债吸引力回升。" } },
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
          id: "cu1", category: "policy", source: "澎湃新闻",
          parts: [
            { type: "seg", text: { en: "China's Commerce Ministry vowed firm countermeasures if the US chip-export bill becomes law, calling it a misuse of national security.", zh: "商务部称美芯片法案泛化国家安全，若成法必将坚决反制。" }, what_it_means: { en: "The trade truce faces a fresh technology-front stress test.", zh: "贸易休战协议面临新的科技议题压力测试。" }, why_it_happened: { en: "The bill extends controls to advanced AI chips and allied toolmakers.", zh: "法案将管制延伸至先进AI芯片及盟友设备商。" }, where_it_leads: { en: "Tit-for-tat export curbs on critical minerals and components.", zh: "关键矿产与零部件或出现对等反制。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "cu2", category: "policy", source: "澎湃新闻",
          parts: [
            { type: "seg", text: { en: "Trump said he is 「weighing every word」 of the chip bill because it could depress US chip stocks, keeping a veto option open.", zh: "特朗普称正逐字研究芯片法案，因或压低美国芯片股，保留否决选项。" }, what_it_means: { en: "Commercial interests are tempering the hardline legislative push.", zh: "商业利益正在制约强硬立法推进。" }, why_it_happened: { en: "Nvidia, ASML and EU allies all warned of supply-chain fallout.", zh: "英伟达、阿斯麦及欧盟盟友警告供应链反噬。" }, where_it_leads: { en: "A possible pocket veto or negotiated narrowing in January.", zh: "1月或出现口袋否决或条款妥协。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        {
          id: "gp1", category: "policy", source: "央视新闻",
          parts: [
            { type: "seg", text: { en: "Russia and Ukraine began the first 48-hour Christmas ceasefire on Dec 24, with two more pauses scheduled through Jan 8.", zh: "俄乌24日起实施首轮48小时圣诞停火，岁末年初共三轮、合计144小时。" }, what_it_means: { en: "A humanitarian pause brokered by Washington, not a peace deal.", zh: "这是美方斡旋的人道停火，并非和平协议。" }, why_it_happened: { en: "Trump said a call with Putin helped secure the holiday pauses.", zh: "特朗普称与普京通话促成节日停火。" }, where_it_leads: { en: "Fragile compliance, with both sides threatening reciprocal response.", zh: "停火执行脆弱，双方均威胁对等回应。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "gp2", category: "policy", source: "金十数据",
          parts: [
            { type: "seg", text: { en: "Iran's army reported three more tankers ablaze in the Strait of Hormuz, while Iraq said two tankers were attacked near Basra.", zh: "伊朗称霍尔木兹海峡再有3艘油轮起火，伊拉克称巴士拉港附近两艘油轮遇袭。" }, what_it_means: { en: "Energy shipping risk remains the dominant oil-price premium.", zh: "能源航运风险仍是油价风险溢价主因。" }, why_it_happened: { en: "The Iran conflict continues to spill into Gulf shipping lanes.", zh: "伊朗冲突持续外溢至海湾航道。" }, where_it_leads: { en: "Elevated freight insurance and European inflation pressure.", zh: "运价保险走高并加剧欧洲通胀压力。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        {
          id: "io1", category: "policy", source: "联合国贸发会议",
          parts: [
            { type: "seg", text: { en: "UNCTAD projects 2026 global trade at a record $41tn, up over $5tn, driven by prices and AI-related goods.", zh: "联合国贸发会议预计2026年全球贸易额约41万亿美元创纪录，AI商品与涨价主导。" }, what_it_means: { en: "Trade is growing, but gains are increasingly concentrated.", zh: "贸易扩张但收益分布更趋集中。" }, why_it_happened: { en: "AI hardware demand and higher commodity prices lifted nominal flows.", zh: "AI硬件需求与商品价格上行推高名义贸易额。" }, where_it_leads: { en: "Record US deficits and China surpluses inviting more tariffs.", zh: "美逆差与中顺差创新高，或招致更多关税。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "io2", category: "policy", source: "商务部",
          parts: [
            { type: "seg", text: { en: "The EU and European Parliament reached a provisional deal to expand CBAM to 417 downstream steel and aluminium products from 2028.", zh: "欧盟就CBAM扩围达成临时协议，拟自2028年覆盖417项钢铝下游产品。" }, what_it_means: { en: "Carbon border rules are widening into manufactured exports.", zh: "碳边境机制正延伸制成出口领域。" }, why_it_happened: { en: "Brussels aims to close carbon-leakage loopholes in downstream goods.", zh: "欧盟意在堵住下游产品碳泄漏缺口。" }, where_it_leads: { en: "Higher compliance costs for Chinese metal and equipment exporters.", zh: "中国金属与设备出口商合规成本上升。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        {
          id: "pr1", category: "policy", source: "商务部",
          parts: [
            { type: "seg", text: { en: "The EU Commission's draft DiversifyEU plan identifies 835 strategic products, nearly half imported from China.", zh: "欧盟委员会DiversifyEU草案识别835项战略产品，近半来自中国。" }, what_it_means: { en: "De-risking is turning into a quantified import-substitution agenda.", zh: "去风险正转为量化的进口替代清单。" }, why_it_happened: { en: "Heavy reliance on Chinese magnets, inverters and batteries.", zh: "欧盟高度依赖中国磁材、逆变器与电池。" }, where_it_leads: { en: "Quotas, minimum import prices and public-procurement exclusions.", zh: "配额、最低进口价与政府采购排除料落地。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "pr2", category: "policy", source: "澎湃新闻",
          parts: [
            { type: "seg", text: { en: "The European Parliament's trade committee said US extraterritorial chip rules 「cross a red line」, echoing Dutch and EC criticism.", zh: "欧洲议会国际贸易委员会称美域外芯片管制「跨越红线」，与荷兰及欧盟委员会立场一致。" }, what_it_means: { en: "Transatlantic friction over technology sovereignty is deepening.", zh: "跨大西洋技术主权摩擦加深。" }, why_it_happened: { en: "MATCH Act provisions would restrict allies' equipment sales to China.", zh: "MATCH法案将限制盟友对华设备出口。" }, where_it_leads: { en: "EU retaliatory leverage if American penalties hit European firms.", zh: "若美方处罚欧企，欧盟或动用反制工具。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        {
          id: "fx1", category: "policy", source: "金十数据",
          parts: [
            { type: "seg", text: { en: "The dollar index climbed to 106.33 near a 21-month high as 10-year Treasury yields held above 5%.", zh: "美元指数涨至106.33逼近21个月高位，10年期美债收益率站稳5%上方。" }, what_it_means: { en: "Rate differentials continue to favour the greenback.", zh: "利差优势继续支撑美元。" }, why_it_happened: { en: "Core PCE at 3.4% pushed January Fed hike odds to 85%.", zh: "核心PCE达3.4%令1月加息概率升至85%。" }, where_it_leads: { en: "Continued pressure on EM currencies and gold in the near term.", zh: "新兴市场货币与黄金短期承压。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "fx2", category: "policy", source: "陆家嘴财经早餐",
          parts: [
            { type: "seg", text: { en: "The euro is down nearly 9% this year, heading for its steepest annual drop since 2015, as the ECB and Fed diverge.", zh: "欧元兑美元年内累跌近9%，剑指2015年以来最大年度跌幅，欧美政策分化。" }, what_it_means: { en: "Energy-driven inflation is hitting Europe's terms of trade hardest.", zh: "能源型通胀对欧洲贸易条件冲击最重。" }, why_it_happened: { en: "The ECB hiked to 2.75% while the Fed sits at 4.00%-4.25%.", zh: "欧央行升至2.75%，而美联储已在4.00%至4.25%。" }, where_it_leads: { en: "Forecasts split on a post-holiday euro rebound.", zh: "机构对节后欧元反弹与否分歧明显。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "fx3", category: "policy", source: "中国建设银行",
          parts: [
            { type: "seg", text: { en: "USD/CNY quotes hovered near 6.70 on Dec 24, with USD/JPY around 162 as the yen stayed weak.", zh: "24日美元兑人民币报价在6.70附近，美元兑日元约162，日元维持弱势。" }, what_it_means: { en: "The yuan has held remarkably steady despite a surging dollar.", zh: "美元大涨下人民币表现异常稳健。" }, why_it_happened: { en: "Strong export inflows and PBOC midpoint guidance cushioned CNY.", zh: "出口顺差结汇与中间价引导缓冲贬值压力。" }, where_it_leads: { en: "More room for Chinese policy easing if the Fed pauses in spring.", zh: "若美联储春季暂停加息，国内宽松空间打开。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] }
    }
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,578.63", change: "-0.68%", up: false, points: [3610,3605,3598,3602,3590,3584,3578] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,437.29", change: "-1.73%", up: false, points: [10620,10600,10570,10590,10520,10480,10437] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,227.32", change: "-2.52%", up: false, points: [2290,2284,2272,2278,2250,2235,2227] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,593.49", change: "+1.63%", up: true, points: [22210,22250,22280,22240,22350,22460,22593] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,378.44", change: "+0.82%", up: true, points: [7310,7320,7335,7325,7350,7362,7378] },
      { name: { en: "Nasdaq 100", zh: "纳斯达克100" }, value: "25,028.96", change: "+1.14%", up: true, points: [24750,24790,24840,24810,24920,24970,25028] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "50,106.46", change: "+0.65%", up: true, points: [49840,49880,49920,49900,49970,50030,50106] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,453.00", change: "+1.20%", up: true, points: [2415,2422,2428,2424,2436,2444,2453] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "60,196.63", change: "-1.34%", up: false, points: [61050,60900,60780,60840,60550,60350,60196] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,223.44", change: "+0.97%", up: true, points: [5170,5180,5195,5188,5205,5214,5223] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "636.50", change: "+0.90%", up: true, points: [628,630,631,629,633,635,636] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "26,314.62", change: "+1.44%", up: true, points: [25940,25990,26050,26020,26140,26230,26314] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,907.42", change: "+0.97%", up: true, points: [10780,10800,10830,10810,10860,10885,10907] }
    ]
  },
  links: [
    { title: { en: "BlackRock Investment Institute — 2027 Global Investment Outlook", zh: "贝莱德智库 — 2027年全球投资展望" }, desc: { en: "Scarcity versus abundance: shifting from AI builders to AI adopters, with US growth near 2%.", zh: "稀缺与丰饶之间：焦点从AI基建转向AI应用，美国增速料放缓至约2%。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/publications/global-investment-outlook", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/publications/global-investment-outlook" },
    { title: { en: "Goldman Sachs Insights — Outlooks & Research", zh: "高盛洞察 — 展望与研究" }, desc: { en: "2027 semiconductor outlook, AI capex to $1.8tn and US equity strategy.", zh: "2027半导体展望、AI资本开支1.8万亿美元与美股策略。" }, link: "https://www.goldmansachs.com/insights", institution: "Goldman Sachs", has_pdf: true, pdf_url: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks" },
    { title: { en: "J.P. Morgan Insights — Market Outlook", zh: "摩根大通洞察 — 市场展望" }, desc: { en: "2027 S&P 500 target 8,600, China CSI 300 4,800 and AI credit supply.", zh: "2027年标普500目标8600点、沪深300目标4800点及AI信用供给。" }, link: "https://www.jpmorgan.com/insights", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights" },
    { title: { en: "Morgan Stanley Ideas — 2027 Strategy", zh: "摩根士丹利观点 — 2027策略" }, desc: { en: "Mike Wilson's S&P 500 8,700 call, China A-share and robotics research.", zh: "威尔逊看标普500至8700点，以及A股与机器人产业研究。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas" },
    { title: { en: "UBS Insights — Global & China Strategy", zh: "瑞银洞察 — 全球与中国策略" }, desc: { en: "MSCI China 76 target, barbell allocation and 2027 earnings outlook.", zh: "MSCI中国目标76点、杠铃配置与2027盈利展望。" }, link: "https://www.ubs.com/global/en/wealth-management/insights.html", institution: "UBS", has_pdf: true, pdf_url: "https://www.ubs.com/global/en/wealth-management/insights.html" },
    { title: { en: "PIMCO Insights — Secular Outlook", zh: "品浩洞察 — 长期展望" }, desc: { en: "Bond income, inflation persistence and private-credit allocation.", zh: "债券收益、通胀黏性与私募信贷配置。" }, link: "https://www.pimco.com/en-us/insights", institution: "PIMCO", has_pdf: true, pdf_url: "https://www.pimco.com/en-us/insights" },
    { title: { en: "Deutsche Bank Research", zh: "德意志银行研究" }, desc: { en: "European macro, rates and the quantum-computing geopolitical risk note.", zh: "欧洲宏观、利率及量子计算地缘风险专题。" }, link: "https://www.dbresearch.com", institution: "Deutsche Bank", has_pdf: false, pdf_url: "" },
    { title: { en: "Citi GPS — Global Perspectives & Solutions", zh: "花旗GPS — 全球视角" }, desc: { en: "Long-horizon research on AI economics, energy and trade realignment.", zh: "AI经济、能源与贸易重构的长期研究。" }, link: "https://www.citigroup.com/global/ideas/citi-gps", institution: "Citi", has_pdf: false, pdf_url: "" },
    { title: { en: "Nomura Research — Global Markets", zh: "野村研究 — 全球市场" }, desc: { en: "Asia rate strategy, Japan normalization and semiconductor cycles.", zh: "亚洲利率策略、日本政策正常化与半导体周期。" }, link: "https://www.nomuraholdings.com/research/", institution: "Nomura", has_pdf: false, pdf_url: "" },
    { title: { en: "Barclays Insights — European & US Research", zh: "巴克莱洞察 — 欧美研究" }, desc: { en: "Credit, FX and European equity sector views into 2027.", zh: "2027年信用、外汇与欧洲行业观点。" }, link: "https://www.barclays.co.uk/insights/", institution: "Barclays", has_pdf: false, pdf_url: "" },
    { title: { en: "Bernstein Research — Sector Notes", zh: "伯恩斯坦研究 — 行业笔记" }, desc: { en: "AI infrastructure, semiconductor and luxury goods thesis.", zh: "AI基建、半导体与奢侈品板块研究。" }, link: "https://www.bernstein.com/", institution: "Bernstein", has_pdf: false, pdf_url: "" },
    { title: { en: "HSBC Global Research — Insights", zh: "汇丰环球研究 — 洞察" }, desc: { en: "Asia trade flows, China policy and global rates commentary.", zh: "亚洲贸易流向、中国政策与全球利率评论。" }, link: "https://www.gbm.hsbc.com/en-gb/insights", institution: "HSBC", has_pdf: false, pdf_url: "" },
    { title: { en: "CITIC Securities Research", zh: "中信证券研究" }, desc: { en: "A-share four allocation clues and the gold-sector bottom call.", zh: "A股四条配置线索与黄金板块底部判断。" }, link: "https://research.citics.com", institution: "中信证券", has_pdf: false, pdf_url: "" },
    { title: { en: "China Securities Journal", zh: "中国证券报" }, desc: { en: "Domestic capital-market, bond and listed-company coverage.", zh: "国内资本市场、债券与上市公司权威报道。" }, link: "https://www.cs.com.cn", institution: "中国证券报", has_pdf: false, pdf_url: "" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "2027 US Equities", zh: "2027年美股策略" }, source: "高盛 / Goldman Sachs", title: { en: "Bull market extends, but AI growth slows", zh: "牛市延续，AI增速见顶回落" }, view: { en: "Goldman sets S&P 500 at 8,700 for end-2027, sees global AI capex at $1.8tn and upgrades semis, healthcare and consumer services to overweight.", zh: "高盛看标普500明年底8700点，预计2027年全球AI资本开支1.8万亿美元，上调半导体、医疗与消费者服务至超配。" }, implication: { en: "Own cloud firms turning AI spend into profit; add steady shareholder-return names.", zh: "持有AI投入开始变现的云厂商，并增配稳定股东回报标的。" } },
      { id: "mv2", theme: { en: "Fed Path & Risk", zh: "美联储路径" }, source: "摩根士丹利 / Morgan Stanley", title: { en: "Correction over, bull restarted", zh: "调整结束，牛市重启" }, view: { en: "Mike Wilson sees 20% upside to 8,700, core inflation falling to 2.3%-2.5% and an end to hikes in early 2027; assigns 30% US recession odds.", zh: "威尔逊看标普500有约20%上行空间，核心通胀回落至2.3%至2.5%，明年初结束加息；美国衰退概率30%。" }, implication: { en: "Overweight quality cyclicals and semis; hedge against an abrupt AI capex stop.", zh: "超配优质周期股与半导体，同时对冲AI资本开支骤停风险。" } },
      { id: "mv3", theme: { en: "China Equities", zh: "2027年中国股市" }, source: "摩根大通 / JPMorgan", title: { en: "Earnings take over from valuation", zh: "盈利接棒估值修复" }, view: { en: "JPMorgan targets CSI 300 at 4,800 by end-2027 (23% upside) with 2027 EPS of RMB310, up 13%, and recommends a barbell of AI supply chain plus high dividends.", zh: "摩根大通看沪深300明年底4800点，隐含23%空间，2027年每股盈利310元增13%，建议AI供应链加高股息杠铃。" }, implication: { en: "Pair domestic AI and healthcare innovation with dividend payers.", zh: "以国产AI与医疗创新搭配高股息资产构建杠铃组合。" } },
      { id: "mv4", theme: { en: "Rates & Bonds", zh: "利率与债券" }, source: "贝莱德 / BlackRock", title: { en: "Bonds regain their income role", zh: "债券重现收益价值" }, view: { en: "BlackRock projects US growth slowing to about 2% with 10-year yields above 5% and mortgages above 7%, and favours short Treasuries plus selective private credit.", zh: "贝莱德预计美国增速放缓至约2%，10年期美债高于5%、房贷高于7%，偏好短端美债与精选私募信贷。" }, implication: { en: "Rebuild bond allocation as an income source and equity hedge.", zh: "重建债券仓位，兼顾票息收入与股票对冲。" } },
      { id: "mv5", theme: { en: "A/H Allocation", zh: "A股与港股配置" }, source: "瑞银 / UBS", title: { en: "A-shares attractive, earnings lead", zh: "A股具吸引力，盈利主导" }, view: { en: "UBS targets MSCI China at 76 for end-2027, with about 10% EPS growth and 3% valuation upside, rating A-shares attractive and H-shares neutral.", zh: "瑞银看MSCI中国明年底76点，每股盈利增约10%、估值提升约3%，A股「具有吸引力」、H股中性。" }, implication: { en: "Barbell AI hardware and banks with selected oversold exporters.", zh: "以AI硬件、银行和精选超跌出海股构建杠铃组合。" } },
      { id: "mv6", theme: { en: "A-Share Strategy", zh: "A股配置线索" }, source: "中信证券", title: { en: "Four clues for a policy floor", zh: "政策托底下的四条线索" }, view: { en: "CITIC recommends PB-ROE core holdings, domestic-demand recovery, manufacturing exports and tech names with delivered earnings such as semi equipment and optical modules.", zh: "中信证券建议围绕PB-ROE底仓、内需修复、制造出海与业绩兑现科技四条线索布局。" }, implication: { en: "Tilt toward cash-generative defensives and verified tech deliveries.", zh: "向现金流稳健的防御资产与业绩已兑现的科技股倾斜。" } },
      { id: "mv7", theme: { en: "Market Stabilization", zh: "稳市机制" }, source: "中金公司", title: { en: "Quasi-stabilization fund strengthens the floor", zh: "类平准基金强化底部支撑" }, view: { en: "CICC says the stabilization mechanism written into annual economic work reinforces A-shares' bottom support and favours a barbell structure.", zh: "中金认为稳市机制纳入年度部署强化A股偏底部支撑，配置上建议哑铃型结构。" }, implication: { en: "Use policy-backed downside protection to add high-dividend and tech leaders.", zh: "借助政策托底增配高股息与科技龙头，控制尾部风险。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "Semiconductor Equipment", zh: "半导体设备" }, source: "高盛 / Goldman Sachs", view: { en: "2027 WFE spending forecast at $218bn (+40%) and 2028 at $281bn; AI datacenter builds rise from 20GW to 35GW to 57GW, with etch and deposition leading.", zh: "预计2027年全球晶圆设备支出2180亿美元增40%，2028年2810亿美元；AI数据中心部署由20GW升至35GW、57GW，刻蚀与沉积领跑。" } },
      { id: "iv2", theme: { en: "Memory & HBM", zh: "存储与HBM" }, source: "摩根士丹利 / Morgan Stanley", view: { en: "Micron's HBM contract prices could nearly double at early-2027 renegotiation; next fiscal year's growth will be driven by price rather than volume.", zh: "大摩预计美光HBM长协明年初重谈涨幅或近100%，下一财年增长靠涨价而非放量。" } },
      { id: "iv3", theme: { en: "Robotics", zh: "机器人" }, source: "摩根士丹利 / Morgan Stanley", view: { en: "2027 is 「AI gets a body」: global robotics hardware could reach $25tn by 2050, with reducer demand up 323x and rare-earth magnets up 502x, though adoption may lag hype.", zh: "大摩称2027年「AI获得身体」，2050年全球硬件市场达25万亿美元，减速器需求增323倍、稀土磁材增502倍，但普及或慢于预期。" } },
      { id: "iv4", theme: { en: "AI Infrastructure Credit", zh: "AI基建信用" }, source: "摩根大通 / JPMorgan", view: { en: "2027 AI-related investment-grade debt issuance seen at $450bn, making market absorption capacity the top challenge for credit investors.", zh: "摩根大通预计2027年AI相关投资级债发行升至4500亿美元，信用市场消化能力成首要挑战。" } },
      { id: "iv5", theme: { en: "Gold", zh: "黄金" }, source: "中信证券", view: { en: "Gold's price bottom is becoming clearer, supporting a strategic allocation to gold miners as real-rate and geopolitical risks persist.", zh: "中信证券称金价底部渐明，在实际利率与地缘风险支撑下重视黄金板块配置。" } },
      { id: "iv6", theme: { en: "Compute & Optical", zh: "算力与光通信" }, source: "摩根资产管理 / JPMAM", view: { en: "Three legs for 2027: overseas compute chains at historically low valuations, domestic compute entering order validation, and a broad 2027 edge-AI product cycle.", zh: "摩根资产管理概括「一个都不能少」：海外算力链估值极低、国产算力进入订单验证、2027年端侧新品密集。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Holiday-thinned trading masks a sharp macro divide: US core PCE at 3.4% keeps a January Fed hike on the table, while China's LPR stays unchanged and its PBOC leans on stabilization tools.", zh: "假期清淡交投掩盖宏观分化：美国核心PCE达3.4%令1月加息成基准，中国LPR按兵不动、央行倚重稳市工具。" },
      { en: "AI remains the single cross-asset driver. Nvidia's $250bn SpaceX order and Goldman's $1.8tn capex forecast support the cycle, but chip-export legislation and $450bn of AI bond supply make 2027 a test of financing and returns.", zh: "AI仍是跨资产主线。SpaceX的2500亿美元订单与高盛1.8万亿美元资本开支预测支撑周期，但芯片法案与4500亿美元AI债供给将检验融资与回报。" },
      { en: "Positioning: barbell quality AI beneficiaries and cash-generative dividend payers, hold short-dated Treasuries and selective gold, and watch the January chip-bill decision and Fed meeting for direction.", zh: "配置上以优质AI受益股与现金分红资产做杠铃，持有短端美债与精选黄金，紧盯1月芯片法案与美联储会议定方向。" }
    ]
  }
};
