const BRIEF_DATA = {
  date: { en: "December 27, 2026", zh: "2026年12月27日" },
  headline: { en: "Year-End Rate Hikes and Chip Curbs Reshape 2027 Bets", zh: "年末加息与芯片管制重塑2027年布局" },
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
        investment_advice: { en: "Buy ETFs and quality brokers on liquidity dips; policy puts a floor under indexes.", zh: "流动性波动可逢低布局宽基ETF与优质券商，政策为指数托底。" },
        parts: [
          { type: "seg", text: { en: "PBOC Governor Pan Gongsheng and CSRC Chair Wu Qing met on Dec 24 to deepen market-stabilisation tools.", zh: "央行行长潘功胜与证监会主席吴清12月24日会谈，深化稳市工具协同。" },
            what_it_means: { en: "Central bank liquidity backstop is now explicitly tied to equity market stability.", zh: "央行流动性保障首次与股市稳定直接绑定，政策底进一步夯实。" },
            why_it_happened: { en: "A-shares saw nearly 100 limit-downs on Dec 25 as year-end funding tightened.", zh: "年末资金偏紧，25日A股近百股跌停，监管层迅速强化预期管理。" },
            where_it_leads: { en: "Central Huijin's quasi-stabilisation fund may become a standing, rule-based facility.", zh: "汇金类平准基金有望走向常设化、制度化运作。" } },
          { type: "seg", text: { en: "They also discussed bond market connectivity and unified supervision, alongside two existing support facilities.", zh: "双方还讨论债券市场互联互通与协同监管，并用好两项支持工具。" },
            what_it_means: { en: "Cross-market coordination reduces the risk of a bond-to-equity liquidity spiral.", zh: "跨市场协同有助阻断债市赎回向股市传导的流动性负反馈。" },
            why_it_happened: { en: "Non-bank bond redemption pressure has recurred as yields rose this year.", zh: "年内收益率上行引发非银债券赎回压力，需跨部门流动性预案。" },
            where_it_leads: { en: "Expect formal rules for stabilisation funding and broader long-term capital inflows.", zh: "后续或出台稳市资金触发机制并扩大中长期资金入市。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn2", category: "capital_market", source: "证券时报",
        investment_advice: { en: "Favour buyback-and-insider-buying names with cash flow; signals management confidence.", zh: "优先关注有现金流支撑的回购与增持标的，管理层信号偏正面。" },
        parts: [
          { type: "seg", text: { en: "GigaDevice controller Zhu Yiming completed a 1.01 billion yuan share purchase on Dec 24.", zh: "兆易创新实控人朱一明24日完成10.11亿元增持，占总股本0.65%。" },
            what_it_means: { en: "Insider buying at a memory-chip leader counters pessimism on the tech selloff.", zh: "存储龙头实控人真金白银增持，对冲科技板块悲观情绪。" },
            why_it_happened: { en: "Chip stocks fell sharply on US export-control legislation and valuation compression.", zh: "美国出口管制法案冲击芯片股，板块估值大幅收缩。" },
            where_it_leads: { en: "More semiconductor firms may accumulate shares to stabilise sentiment.", zh: "半导体产业链或出现更多增持回购以稳定股价。" } },
          { type: "seg", text: { en: "Chongqing Steel raised its buyback proposal to 0.5–1 billion yuan; over 600 firms flagged relending-backed buybacks this year.", zh: "重庆钢铁将回购提议上调至5亿至10亿元；年内超600家披露回购增持再贷款。" },
            what_it_means: { en: "Buybacks have become a structural support, not a one-off rescue.", zh: "回购增持再贷款已成常态化托底工具，而非临时救市。" },
            why_it_happened: { en: "Relending caps topped 134 billion yuan as regulators pushed shareholder returns.", zh: "监管鼓励分红回购，再贷款上限合计超1340亿元。" },
            where_it_leads: { en: "Cash returns could exceed IPO and refinancing raises for a second straight year.", zh: "上市公司现金回报有望连续第二年超过股权融资规模。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn3", category: "capital_market", source: "中国证券报",
        investment_advice: { en: "Track sci-tech bonds and REITs for steady yield; policy channel favours hard-tech issuers.", zh: "关注科创债与REITs稳健票息，政策资源持续向硬科技发行人倾斜。" },
        parts: [
          { type: "seg", text: { en: "Science-and-tech bond issuance reached about 1.83 trillion yuan this year, with 24 related ETFs holding 349 billion yuan.", zh: "年内科创债发行约1.83万亿元，24只科创债ETF规模约3490亿元。" },
            what_it_means: { en: "Direct debt markets are funding hard tech as bank credit stays cautious.", zh: "银行信贷偏谨慎之际，债市成为硬科技融资主渠道。" },
            why_it_happened: { en: "Regulators expanded tech-bond quotas and created a dedicated bond 'tech board'.", zh: "监管扩容科创债并设立债券「科技板」，降低发行门槛。" },
            where_it_leads: { en: "More AI, quantum and biomanufacturing issuers will tap the market in 2027.", zh: "2027年AI、量子与生物制造企业发债将明显增多。" } },
          { type: "seg", text: { en: "Public REITs issued 24 deals worth 61 billion yuan; A-share cash dividends hit 2.5 trillion yuan.", zh: "年内公募REITs发行24只、610亿元；A股现金分红达2.5万亿元。" },
            what_it_means: { en: "Investor returns now dominate the capital-market agenda over new listings.", zh: "资本市场重心从扩容转向回报，分红规模远超股权融资。" },
            why_it_happened: { en: "Authorities pushed long-term capital and yield-oriented products amid weak confidence.", zh: "管理层推动长钱长投与红利产品以修复市场信心。" },
            where_it_leads: { en: "Shelf refinancing and M&A channels are likely to broaden next year.", zh: "再融资储架发行与并购重组渠道明年有望进一步放宽。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn4", category: "stock", source: "财联社",
        investment_advice: { en: "Avoid chasing high-beta tech until volume rebounds; balance with dividend defensives.", zh: "量能未放大前勿追高弹性科技，用红利资产平衡仓位。" },
        parts: [
          { type: "seg", text: { en: "On Dec 25 the Shanghai Composite fell 0.72% to 3557.74, Shenzhen -1.60%, ChiNext -2.18%.", zh: "25日沪指跌0.72%报3557.74点，深成指跌1.60%，创业板指跌2.18%。" },
            what_it_means: { en: "The decline was concentrated in growth and small caps, not blue chips.", zh: "调整集中于成长与小盘，蓝筹回撤有限，风格分化明显。" },
            why_it_happened: { en: "Overseas holidays paused northbound flows while chip-curb worries hit AI hardware.", zh: "海外假期北向暂停，芯片管制担忧压制AI硬件与算力链。" },
            where_it_leads: { en: "Index bottling likely needs volume expansion and stabilising tech selling.", zh: "确认阶段性底部需成交放大与科技抛压收敛两个信号。" } },
          { type: "seg", text: { en: "Turnover shrank to 1.23 trillion yuan with nearly 4,800 decliners and about 90 limit-downs.", zh: "两市成交1.23万亿元，近4800只个股下跌，约90只跌停。" },
            what_it_means: { en: "Risk appetite has cooled to year-end lows; dip-buying is selective.", zh: "交易情绪降至年末低位，抄底资金仅聚焦少数事件驱动方向。" },
            why_it_happened: { en: "Year-end fund settlement and holiday absence of foreign buyers thinned liquidity.", zh: "年末资金结算叠加外资休假，场内承接力量不足。" },
            where_it_leads: { en: "Choppy range trading is the base case until January liquidity returns.", zh: "元旦前大概率延续震荡拉锯，增量资金回流需等到1月。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn5", category: "stock", source: "证券时报",
        investment_advice: { en: "Rare-earth names offer policy-hedge beta; watch praseodymium-neodymium prices.", zh: "稀土板块具反制交易属性，可跟踪镨钕价格与节前补库节奏。" },
        parts: [
          { type: "seg", text: { en: "Rare-earth stocks surged against the falling market, with Keheng up 20% and Huahong and Shenghe limit-up.", zh: "稀土板块逆市大涨，科恒股份20CM涨停，华宏科技、盛和资源涨停。" },
            what_it_means: { en: "Investors are pricing rare earths as a retaliation hedge against US chip curbs.", zh: "市场将稀土视为对美反制筹码，博弈供给缺口扩大。" },
            why_it_happened: { en: "Beijing vowed countermeasures after Congress passed the export-control bill.", zh: "美法案通过后商务部表态坚决反制，出口管制预期升温。" },
            where_it_leads: { en: "Pre-Lunar-New-Year restocking could lift magnet prices in early 2027.", zh: "春节前备库或带动磁材成交回暖，支撑镨钕价格中枢。" } },
          { type: "seg", text: { en: "Cybersecurity and solid-state battery names also rallied, led by Tianrongxin and Longpan Technology.", zh: "网络安全与固态电池局部走强，天融信、龙蟠科技等涨停。" },
            what_it_means: { en: "Capital is rotating to domestic-substitution and event-driven themes.", zh: "资金转向自主可控与低位事件驱动主题，回避高位算力。" },
            why_it_happened: { en: "Export controls and AI-security concerns boosted local software demand.", zh: "出口管制与AI安全事件推升国产网安与电池材料关注度。" },
            where_it_leads: { en: "Sector rotation stays fast until a new market leader emerges.", zh: "主线未凝聚前板块轮动仍快，追高性价比有限。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn6", category: "stock", source: "湖南日报",
        investment_advice: { en: "Keep high-dividend banks, ports and insurers as ballast; valuations still support yields.", zh: "以高股息银行、港口与保险作底仓，低估值仍支撑股息回报。" },
        parts: [
          { type: "seg", text: { en: "China CITIC Bank, China Merchants Port, Qingdao Port and Huaxin Cement hit record highs.", zh: "中信银行、招商港口、青岛港、华新建材创历史新高，保险板块领涨。" },
            what_it_means: { en: "Defensive cash-yield assets are absorbing funds exiting growth stocks.", zh: "高股息红利资产承接从成长股撤出的资金，防御属性占优。" },
            why_it_happened: { en: "Ten-year CGB yields and equity volatility pushed income seekers into cash generators.", zh: "低利率与股市波动促使资金追逐稳定现金流与分红。" },
            where_it_leads: { en: "Dividend leadership may persist until tech earnings regain momentum.", zh: "科技盈利预期修复前，红利风格仍可能保持相对强势。" } },
          { type: "seg", text: { en: "Brokerages and shipping stocks also closed higher while film, consumer electronics and robotics lagged.", zh: "券商与港口航运逆势收红，影视院线、消费电子和机器人领跌。" },
            what_it_means: { en: "The market is de-risking from high-valuation themes into earnings visibility.", zh: "资金从高估值题材撤向盈利可见度更高的板块。" },
            why_it_happened: { en: "Tight year-end liquidity amplified drawdowns in crowded growth trades.", zh: "年末流动性收紧放大拥挤成长交易的回撤。" },
            where_it_leads: { en: "A broad rebound requires both volume recovery and a clearer policy catalyst.", zh: "全面反弹需量能恢复与更明确的政策催化共同配合。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn7", category: "macro", source: "新华社",
        parts: [
          { type: "seg", text: { en: "The national fiscal work conference pledged a more proactive and effective fiscal stance for 2027.", zh: "全国财政工作会议定调2027年财政政策更加积极有效、提质增效。" },
            what_it_means: { en: "Fiscal expansion, not aggressive rate cuts, will anchor next year's growth.", zh: "明年稳增长主抓手是财政扩支提效，而非大幅降息。" },
            why_it_happened: { en: "Domestic demand remains soft and local governments face funding constraints.", zh: "内需修复偏弱、地方财力承压，需中央加力与转移支付。" },
            where_it_leads: { en: "Expect a larger deficit, targeted local bond quotas and stronger fiscal-financial coordination.", zh: "预计赤字规模上调，新增地方债限额更聚焦，财政金融协同加强。" } },
          { type: "seg", text: { en: "Authorities will raise spending intensity and tilt outlays toward livelihoods, security and long-term capacity.", zh: "会议要求扩大支出规模，优化结构并倾斜惠民生、保安全、增后劲领域。" },
            what_it_means: { en: "Spending is shifting from broad stimulus to targeted multiplier effects.", zh: "财政从总量扩张转向精准发力，强调资金效益与乘数效应。" },
            why_it_happened: { en: "Policymakers want to avoid waste and contain hidden local debt risks.", zh: "决策层兼顾稳增长与防风险，避免低效投资与隐性债务反弹。" },
            where_it_leads: { en: "Infrastructure, healthcare and consumer support are likely beneficiaries.", zh: "新基建、医疗与民生消费补贴有望成为主要受益方向。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn8", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "The PBOC injected 20 billion yuan via 1-year MLF against 40 billion yuan maturing, a 20 billion yuan net drain.", zh: "央行开展2000亿元1年期MLF，对冲4000亿元到期，净回笼2000亿元。" },
            what_it_means: { en: "Liquidity remains ample but the PBOC is avoiding excessive easing signals.", zh: "流动性总体充裕，央行避免释放过度宽松信号。" },
            why_it_happened: { en: "MLF was scaled back for a third straight month as banks rely on cheaper repos.", zh: "银行更依赖低成本逆回购，MLF连续第三个月缩量续做。" },
            where_it_leads: { en: "Short-term rates should stay anchored near the 1.25% overnight repo policy rate.", zh: "短端利率料围绕1.25%隔夜逆回购政策利率平稳运行。" } },
          { type: "seg", text: { en: "Overnight reverse repos of 18 billion yuan met full demand, with a 40.5 billion yuan single-day net drain.", zh: "180亿元隔夜逆回购全额满足需求，单日净回笼405亿元。" },
            what_it_means: { en: "The central bank is fine-tuning rather than withdrawing support.", zh: "操作体现精准调节，而非趋势性收紧流动性。" },
            why_it_happened: { en: "Year-end cross-quarter demand and bond supply require careful management.", zh: "跨年资金需求与债券供给叠加，需平稳呵护资金面。" },
            where_it_leads: { en: "Watch January credit data and any RRR or rate move after the policy meeting.", zh: "关注1月信贷投放及例会后降准降息窗口。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn9", category: "macro", source: "上海证券报",
        parts: [
          { type: "seg", text: { en: "The yuan's central parity strengthened 36 pips to 6.7004 on Dec 25, extending a run of firm fixes.", zh: "25日人民币兑美元中间价上调36个基点报6.7004，延续偏强定调。" },
            what_it_means: { en: "A firmer yuan gives policymakers more room for domestic support and aids foreign inflows.", zh: "人民币走强拓宽国内政策空间，并提升人民币资产吸引力。" },
            why_it_happened: { en: "Officials signalled they welcome orderly appreciation alongside a stronger fiscal push.", zh: "高层表态欢迎有序升值，叠加财政加力预期提振汇率。" },
            where_it_leads: { en: "Foreign banks including Morgan Stanley see further yuan gains supporting Chinese equities.", zh: "外资投行普遍预期人民币升值将成为中国股市的支撑变量。" } },
          { type: "seg", text: { en: "The CFETS fix came as the dollar index slipped after an eight-week winning streak.", zh: "美元指数连涨八周后小幅回落，人民币中间价顺势走强。" },
            what_it_means: { en: "Exchange-rate pressure on monetary policy has eased at the year-end.", zh: "汇率对货币政策的掣肘阶段性减轻。" },
            why_it_happened: { en: "Markets trimmed hawkish fed bets even as US inflation stayed above target.", zh: "尽管美国通胀仍高，市场对美联储进一步紧缩的押注边际降温。" },
            where_it_leads: { en: "A stable-to-stronger yuan lowers hedging costs for offshore bond and equity buyers.", zh: "汇率稳中偏强降低外资配置人民币股债的对冲成本。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn10", category: "policy", source: "财新网",
        parts: [
          { type: "seg", text: { en: "The PBOC monetary policy committee's Q4 meeting reaffirmed a moderately loose stance and ample liquidity.", zh: "央行货币政策委员会四季度例会重申适度宽松，保持流动性充裕。" },
            what_it_means: { en: "Rate and RRR tools remain on the table for 2027 despite a strong dollar cycle.", zh: "降准降息仍在2027年工具箱内，政策不会转向紧缩。" },
            why_it_happened: { en: "Weak price growth and uneven domestic demand still call for accommodative policy.", zh: "物价偏低与内需不均仍需宽松环境托底。" },
            where_it_leads: { en: "CITIC Securities expects one modest 10bp rate cut next year as bank margins stabilise.", zh: "中信证券预计明年或有约10个基点小幅降息，银行息差已企稳。" } },
          { type: "seg", text: { en: "The statement explicitly called for improving the market-stabilisation mechanism and adequate liquidity support.", zh: "例会明确提出完善资本市场稳市机制、提供充足流动性保障。" },
            what_it_means: { en: "Market stability has been elevated to a standing monetary-policy objective.", zh: "稳市已上升为货币政策例行目标，非临时表态。" },
            why_it_happened: { en: "The phrase was repeated two days in a row after sharp equity declines.", zh: "股市急跌后该表述连续两日出现，密集程度罕见。" },
            where_it_leads: { en: "Expect institutionalised stabilisation funding rather than ad hoc interventions.", zh: "稳市资金料从应急操作转向制度化触发与常备运行。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn11", category: "policy", source: "证券时报",
        parts: [
          { type: "seg", text: { en: "Exchanges cut the minimum margin ratio for margin buying from 100% to 80% and rolled back trading fees.", zh: "沪深北交易所将融资买入最低保证金比例由100%降至80%并减免费用。" },
            what_it_means: { en: "Lower leverage barriers can unlock incremental speculative and institutional buying.", zh: "降低杠杆门槛有助释放增量资金，改善市场活跃度。" },
            why_it_happened: { en: "Turnover hit a yearly low of 1.21 trillion yuan before the holiday.", zh: "节前成交额萎缩至1.21万亿元年内新低，需政策提振交投。" },
            where_it_leads: { en: "ChiNext market-making rules and further fee cuts may follow in early 2027.", zh: "创业板做市交易与后续降费措施有望陆续落地。" } },
          { type: "seg", text: { en: "Regulators also pledged full-chain supervision and stricter penalties for fraud and illegal share sales.", zh: "证监会同时强调全链条监管，严惩财务造假与违规减持。" },
            what_it_means: { en: "Easing is paired with tighter governance to protect long-term capital.", zh: "稳市与强监管并行，意在改善长期资金入市环境。" },
            why_it_happened: { en: "Recent false-statement cases prompted faster compensation mechanisms.", zh: "清越科技等虚假陈述案推动先行赔付与特别代表人诉讼。" },
            where_it_leads: { en: "Better issuer quality should support a durable valuation re-rating.", zh: "上市公司质量提升有助估值修复从政策驱动转向基本面。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn12", category: "policy", source: "21世纪经济报道",
        parts: [
          { type: "seg", text: { en: "The CSRC expanded STAR Market Listing Standard Five to AI and added a fourth ChiNext standard.", zh: "证监会扩大科创板第五套标准至AI领域，创业板增设第四套标准。" },
            what_it_means: { en: "Unprofitable hard-tech firms gain a clearer domestic listing path.", zh: "未盈利硬科技企业上市通道更清晰，包容性显著提升。" },
            why_it_happened: { en: "Authorities want capital markets to fund the tech-industry-finance loop.", zh: "政策目标是打通科技、产业、金融循环，支持新质生产力。" },
            where_it_leads: { en: "More AI, quantum and embodied-intelligence IPOs are likely in 2027.", zh: "2027年AI、量子与具身智能企业IPO有望提速。" } },
          { type: "seg", text: { en: "The central economic work conference put 'improving market-stabilisation mechanisms' in its annual deployment.", zh: "中央经济工作会议首次将「完善资本市场稳市机制」写入年度部署。" },
            what_it_means: { en: "Stability is framed under national security, raising the policy floor for equities.", zh: "稳市被纳入统筹发展和安全框架，A股政策底更明确。" },
            why_it_happened: { en: "External chip curbs and volatile cross-border flows increased downside risks.", zh: "外部芯片管制与跨境资金波动抬升市场下行风险。" },
            where_it_leads: { en: "Two structural monetary tools may be made permanent in coming months.", zh: "两项支持资本市场货币政策工具或转为长期化安排。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      {
        id: "as1", category: "capital_market", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "South Korea activated its stock-market stabilisation fund for the first time since 2008.", zh: "韩国十六年来首次将证券市场稳定基金由预案推入实际运作。" },
            what_it_means: { en: "Authorities now have a direct equity backstop as chip volatility rises.", zh: "芯片股波动加剧之际，韩国当局首次具备直接入市托底工具。" },
            why_it_happened: { en: "Foreign outflows and leveraged-ETF distortions rattled local equities.", zh: "外资流出与单一股票杠杆ETF扰动令韩国市场承压。" },
            where_it_leads: { en: "The FSS is discussing expanding the fund's size and firepower.", zh: "金融监督院正讨论扩容基金规模，并评估后续操作空间。" } },
          { type: "seg", text: { en: "Regulator Lee Chan-jin also flagged possible delisting of single-stock leveraged ETFs.", zh: "FSS院长李灿镇同时研究单一股票杠杆ETF退市方案。" },
            what_it_means: { en: "Curbing leveraged products would reduce structural selling in Samsung and SK Hynix.", zh: "清理杠杆产品有助减少三星、海力士被动调仓带来的抛压。" },
            why_it_happened: { en: "He said launching those ETFs in May was a policy regret.", zh: "李灿镇重申对5月推出杠杆ETF感到后悔，需兼顾投资者保护。" },
            where_it_leads: { en: "A cleaner retail leverage backdrop could lower KOSPI tail risk.", zh: "散户杠杆退潮有助降低KOSPI极端波动风险。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as2", category: "capital_market", source: "港交所",
        parts: [
          { type: "seg", text: { en: "HKEX plans to move Hong Kong cash equities to T+1 settlement in the second half of 2028.", zh: "港交所计划2028年下半年将股票现货市场过渡至T+1结算周期。" },
            what_it_means: { en: "Faster settlement cuts margin requirements and improves capital efficiency for investors.", zh: "结算提速降低保证金占用，提升跨境资金周转效率。" },
            why_it_happened: { en: "Hong Kong is aligning with global peers to stay competitive as a trading hub.", zh: "为巩固国际交易枢纽地位，港交所加快与全球结算标准接轨。" },
            where_it_leads: { en: "Custodians and brokers will need to upgrade settlement infrastructure over two years.", zh: "券商与托管行未来两年需升级结算与风控系统。" } },
          { type: "seg", text: { en: "It will extend derivatives after-hours trading in March 2027 and launch yuan gold futures with SGE later that year.", zh: "2027年3月延长衍生品盘后交易，下半年与上金所推人民币黄金期货。" },
            what_it_means: { en: "New yuan-denominated hedging tools deepen the city's commodities franchise.", zh: "人民币计价避险工具扩容，强化香港大宗商品定价功能。" },
            why_it_happened: { en: "Gold volatility and rising mainland hedging demand need offshore contracts.", zh: "金价波动与内地避险需求上升，催生实物交收人民币黄金合约。" },
            where_it_leads: { en: "Derivatives volume and RMB product flow should rise through 2027.", zh: "2027年衍生品成交与人民币资产业务量有望持续增长。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as3", category: "capital_market", source: "财联社",
        parts: [
          { type: "seg", text: { en: "SK Hynix's board approved a $10 billion fund to invest in AI and semiconductors in 2027.", zh: "SK海力士董事会批准2027年设立专项基金，向AI与半导体投资100亿美元。" },
            what_it_means: { en: "The memory giant is recycling supercycle cash into ecosystem and capacity bets.", zh: "存储巨头将超级周期现金回流至产业链与长期产能布局。" },
            why_it_happened: { en: "HBM and DRAM margins are at record highs with sold-out capacity through 2029.", zh: "HBM与DRAM利润率创高位，产能已售罄至2029年。" },
            where_it_leads: { en: "Capital will be deployed quarterly via external managers, supporting Korean chip suppliers.", zh: "资金按季分期投入，将利好韩国本土设备与材料供应商。" } },
          { type: "seg", text: { en: "The fund complements record industry capex as hyperscalers commit nearly $6 trillion through 2030.", zh: "该基金与云厂商至2030年近6万亿美元AI资本开支形成呼应。" },
            what_it_means: { en: "Memory suppliers are locking in demand visibility well beyond the typical cycle.", zh: "存储厂借长协与投资绑定需求，能见度远超以往周期。" },
            why_it_happened: { en: "AI compute buildout has made HBM a strategic bottleneck.", zh: "AI算力扩张使HBM成为供应链核心瓶颈。" },
            where_it_leads: { en: "Watch for follow-on investments in advanced packaging and eSSD.", zh: "先进封装与企业级SSD或成为后续投资重点。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as4", category: "stock", source: "财联社",
        parts: [
          { type: "seg", text: { en: "The Nikkei 225 slipped 0.61% to 60,245.04 as the BOJ's rate hike weighed on equities.", zh: "日经225跌0.61%报60245.04点，日央行加息压制风险偏好。" },
            what_it_means: { en: "Japanese equities are digesting a structurally higher discount rate.", zh: "日本股市正在消化利率中枢上移带来的估值折现压力。" },
            why_it_happened: { en: "The BOJ lifted its policy rate to 1.5%, a 31-year high, and signalled more tightening.", zh: "日央行加息至1.5%创31年新高，并释放继续紧缩信号。" },
            where_it_leads: { en: "Banks and insurers benefit while rate-sensitive defensives lag.", zh: "银行保险受益于息差扩张，利率敏感型防御股相对落后。" } },
          { type: "seg", text: { en: "Exporters found some support from AI and defence demand despite a firm yen backdrop.", zh: "AI与国防订单为出口股提供支撑，部分抵消利率与汇率压力。" },
            what_it_means: { en: "Earnings momentum, not just macro, is differentiating Japanese sectors.", zh: "企业盈利动能取代宏观变量，成为板块分化的关键。" },
            why_it_happened: { en: "Global semiconductor capex and defence spending remain robust.", zh: "全球半导体资本开支与军费开支维持高增长。" },
            where_it_leads: { en: "Goldman expects BOJ hikes in March and June to 2%, keeping banks in focus.", zh: "高盛预计3月与6月再加息至2%，银行股仍是核心主线。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as5", category: "stock", source: "联合早报",
        parts: [
          { type: "seg", text: { en: "South Korea's KOSPI rose 0.44% to 5,246.43, with chipmakers leading regional gains.", zh: "韩国KOSPI涨0.44%报5246.43点，芯片股领涨亚太。" },
            what_it_means: { en: "Korean equities remain the cleanest listed proxy for the HBM cycle.", zh: "韩国股市仍是HBM超级周期最直接的上市标的。" },
            why_it_happened: { en: "Korea's semiconductor exports jumped 237.3% in the first 20 days of December.", zh: "韩国12月前20天半导体出口同比激增237.3%，提振市场。" },
            where_it_leads: { en: "Strong export momentum supports Q4 earnings upgrades for Samsung and SK Hynix.", zh: "出口高增支撑三星与SK海力士四季度盈利上修预期。" } },
          { type: "seg", text: { en: "The rally followed a 2.72% jump earlier in the week on renewed AI-chip demand.", zh: "此前一周KOSPI曾涨2.72%，三星电子与SK海力士同步走强。" },
            what_it_means: { en: "Dip-buying in AI hardware has stabilised index momentum.", zh: "AI硬件逢低买盘已稳住指数动能，回调买盘仍活跃。" },
            why_it_happened: { en: "Valuation compression and the stabilisation fund reduced downside fear.", zh: "估值回落与稳市基金入市缓解了下行担忧。" },
            where_it_leads: { en: "January's Samsung earnings call is the next catalyst for memory pricing.", zh: "1月三星业绩会将成为存储价格与盈利的下一催化。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as6", category: "stock", source: "Seeking Alpha",
        parts: [
          { type: "seg", text: { en: "The Hang Seng Index edged up 0.46% to 22,697.41, with Hang Seng Tech gaining 0.81%.", zh: "恒生指数涨0.46%报22697.41点，恒生科技指数涨0.81%。" },
            what_it_means: { en: "Hong Kong is holding up better than mainland growth indexes on diversified large caps.", zh: "港股凭借大型科技与金融权重，表现强于内地成长指数。" },
            why_it_happened: { en: "Reports of Chinese orders for Intel AI chips lifted hardware and tech sentiment.", zh: "字节、阿里、腾讯采购英特尔AI芯片的报道提振科技情绪。" },
            where_it_leads: { en: "Morgan Stanley's 26,000 Hang Seng target for 2027 hinges on earnings recovery.", zh: "摩根士丹利给出的26000点目标取决于盈利持续修复。" } },
          { type: "seg", text: { en: "Australian equities also rose 0.88% as banks offset softer domestic growth signals.", zh: "澳洲ASX200涨0.88%，银行股抵消国内增长放缓信号。" },
            what_it_means: { en: "High-yield bank earnings are cushioning Australia against policy tightening.", zh: "高息银行盈利缓冲了紧缩政策对澳洲大盘的冲击。" },
            why_it_happened: { en: "Private credit growth stayed strong despite five RBA hikes in 2026.", zh: "尽管澳洲联储年内五次加息，私营信贷仍保持较快增长。" },
            where_it_leads: { en: "A prolonged RBA pause would extend the banks' relative earnings tailwind.", zh: "若联储进入长期暂停，银行相对盈利优势有望延续。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as7", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "The Bank of Japan raised its policy rate to 1.50% in December, the highest since 1995.", zh: "日本央行12月将政策利率上调至1.50%，创1995年以来新高。" },
            what_it_means: { en: "Japan's 1989-era record of three hikes in one year marks a regime shift.", zh: "1989年以来首次年内三次加息，日本货币政策正式转向。" },
            why_it_happened: { en: "Higher oil prices and a weak yen pushed inflation above target.", zh: "油价上涨与日元贬值令物价涨幅超预期，迫使央行收紧。" },
            where_it_leads: { en: "Goldman expects quarterly moves to 2% by mid-2027, pressuring leveraged borrowers.", zh: "高盛预计按季加息至2%，高杠杆主体偿债压力将上升。" } },
          { type: "seg", text: { en: "The yen barely benefited, with USD/JPY near 161.8 as the Fed also tightened.", zh: "美联储同步紧缩令日元受益有限，美元兑日元仍处161.8附近。" },
            what_it_means: { en: "Rate differentials, not the BOJ alone, continue to drive yen pricing.", zh: "利差而非日央行单一动作仍主导日元汇率定价。" },
            why_it_happened: { en: "US 10-year yields above 5% kept dollar carry trades attractive.", zh: "美债10年期收益率高于5%，美元套息交易仍具吸引力。" },
            where_it_leads: { en: "Citi sees USD/JPY falling to 145 by end-2027 if Japanese life insurers repatriate.", zh: "花旗预计若日本险资回流，明年底美元兑日元或降至145。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as8", category: "macro", source: "investingLive",
        parts: [
          { type: "seg", text: { en: "Australian private-sector credit grew 8% year-on-year in November, with business lending up 11%.", zh: "澳洲11月私营部门信贷同比增8%，其中企业贷款增长11%。" },
            what_it_means: { en: "Credit demand has held up far better than activity data suggest.", zh: "信贷需求韧性明显强于经济景气数据所反映的水平。" },
            why_it_happened: { en: "Corporate investment and housing demand absorbed five RBA hikes this year.", zh: "企业投资与住房需求消化了年内五次加息。" },
            where_it_leads: { en: "Strong balance sheets support bank earnings even as growth slows.", zh: "稳健资产负债表支撑银行盈利，即便经济增速放缓。" } },
          { type: "seg", text: { en: "The RBA's cash rate sits at 4.85%, the highest since November 2008.", zh: "澳洲联储现金利率升至4.85%，为2008年11月以来最高。" },
            what_it_means: { en: "Policy is restrictive enough to allow a long pause in 2027.", zh: "当前利率限制性已足，2027年大概率进入长期暂停。" },
            why_it_happened: { en: "PwC Australia no longer expects another hike and points to cuts from May.", zh: "普华永道澳洲已不再预期加息，并指向明年5月起降息。" },
            where_it_leads: { en: "AUD/USD near 0.6475 could firm if rate expectations ease.", zh: "若加息预期消退，澳元兑美元有望从0.6475附近走强。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as9", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "India's RBI hiked 50bp to 6.00% in December, far exceeding market expectations.", zh: "印度央行12月超预期加息50个基点至6.00%。" },
            what_it_means: { en: "India has joined the global tightening wave despite solid growth.", zh: "即便增长稳健，印度仍加入全球加息阵营，政策转向偏鹰。" },
            why_it_happened: { en: "October CPI hit 6.09%, breaching the upper bound of the 2%–6% tolerance band.", zh: "10月CPI升至6.09%，两年来首次突破6%容忍上限。" },
            where_it_leads: { en: "Tighter policy may cool credit-driven consumption and pressure rate-sensitive sectors.", zh: "紧缩或令信贷驱动消费降温，压制利率敏感板块。" } },
          { type: "seg", text: { en: "The RBI simultaneously raised its 2026–27 GDP forecast from 7.1% to 7.5%.", zh: "印度央行同步将2026–27财年GDP预期由7.1%上调至7.5%。" },
            what_it_means: { en: "Growth-inflation coexistence limits the central bank's easing flexibility.", zh: "增长与通胀并存，令央行难以快速转向宽松。" },
            why_it_happened: { en: "Domestic demand and public investment remain resilient.", zh: "内需与公共投资韧性支撑经济增长超预期。" },
            where_it_leads: { en: "Inflation control will take precedence over growth support in early 2027.", zh: "2027年初政策将以控通胀为先，稳增长退居其次。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as10", category: "policy", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "The BOJ will pause its bond-purchase tapering from April 2027, holding monthly buying near 2 trillion yen.", zh: "日央行自2027年4月起暂停缩减购债，月度购买维持约2万亿日元。" },
            what_it_means: { en: "Quantity easing is retreating even as the policy rate climbs, an unusual policy mix.", zh: "价格工具追升、数量工具退让，形成罕见的政策组合。" },
            why_it_happened: { en: "Public debt exceeds 200% of GDP and debt-service costs top 30 trillion yen.", zh: "日本债务超GDP两倍，下财年还本付息支出超30万亿日元。" },
            where_it_leads: { en: "JGB yield upside should stay capped by debt-sustainability concerns.", zh: "债务可持续约束将限制日债长端收益率上行空间。" } },
          { type: "seg", text: { en: "Minutes showed board members agreed to keep raising rates and gradually scale back stimulus.", zh: "会议纪要显示委员一致同意继续加息并逐步退出宽松。" },
            what_it_means: { en: "A quarterly hiking cadence is now the market's baseline.", zh: "按季加息已成为市场定价的基准路径。" },
            why_it_happened: { en: "Financial conditions remain loose even after three 2026 hikes.", zh: "年内三次加息后金融环境依然偏宽松，需继续正常化。" },
            where_it_leads: { en: "Watch the December minutes summary on Dec 28 for March-hike signals.", zh: "关注12月28日公布的会议意见摘要，以捕捉3月加息线索。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as11", category: "policy", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "Korea's FSS confirmed the stabilisation fund has entered the market without disclosing details.", zh: "韩国FSS确认稳市基金已实际入市，但未披露具体操作细节。" },
            what_it_means: { en: "Opacity preserves firepower but leaves investors guessing on the strike price.", zh: "不透明操作保留弹药，但也让市场难以判断托底点位。" },
            why_it_happened: { en: "Authorities want to break negative feedback in semiconductor shares.", zh: "监管意在阻断半导体股下跌引发的杠杆强平负反馈。" },
            where_it_leads: { en: "Fund expansion and leveraged-ETF delisting rules are the next policy steps.", zh: "基金扩容与杠杆ETF清退规则将是后续政策重点。" } },
          { type: "seg", text: { en: "Officials are weighing how to unwind single-stock leveraged ETFs while protecting retail investors.", zh: "当局正权衡清退单一股票杠杆ETF的节奏与散户保护。" },
            what_it_means: { en: "Product governance is becoming a core market-stability tool.", zh: "产品监管正成为稳市政策的重要抓手。" },
            why_it_happened: { en: "Leveraged ETFs amplified intraday swings in Samsung and SK Hynix.", zh: "杠杆ETF放大三星与SK海力士日内波动。" },
            where_it_leads: { en: "Lower structural volatility could attract more foreign index allocation.", zh: "结构性波动下降有助吸引更多外资指数配置。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as12", category: "policy", source: "TradingView",
        parts: [
          { type: "seg", text: { en: "China held its loan prime rates at 3.00% and 3.50% for a 19th straight month.", zh: "中国1年期与5年期LPR连续19个月维持3.00%与3.50%不变。" },
            what_it_means: { en: "The hold matters less now that PBOC's main policy rate is the 1.25% overnight repo.", zh: "央行主政策利率已转向1.25%隔夜逆回购，LPR信号意义下降。" },
            why_it_happened: { en: "Authorities prefer fiscal expansion and liquidity support over broad rate cuts.", zh: "政策更倚重财政加力与流动性呵护，而非全面降息。" },
            where_it_leads: { en: "A modest 2027 rate cut remains possible but is not the primary stimulus.", zh: "2027年小幅降息仍有可能，但并非主要刺激手段。" } },
          { type: "seg", text: { en: "Senior official Han Wenxiu pledged a more proactive 2027 fiscal stance and welcomed orderly yuan appreciation.", zh: "韩文秀表态2027年财政更加积极，并欢迎人民币有序升值。" },
            what_it_means: { en: "Policy is leaning toward spending and a firmer currency rather than cheap credit.", zh: "政策组合偏向扩支与稳汇率，而非依赖廉价信贷。" },
            why_it_happened: { en: "Domestic demand needs a fiscal push while a strong yuan offsets external pressure.", zh: "内需需财政托举，人民币走强则缓冲外部冲击。" },
            where_it_leads: { en: "Emphasis on price recovery supports reflation trades in 2027.", zh: "对温和物价回升的认可有利2027年再通胀交易。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      {
        id: "us1", category: "capital_market", source: "财联社",
        investment_advice: { en: "Keep duration short into the auctions; weak demand would pressure growth-stock multiples.", zh: "拍卖前维持短久期，需求疲软将压制高估值科技股。" },
        parts: [
          { type: "seg", text: { en: "The US Treasury will auction $183 billion of 2-, 5- and 7-year notes next week, all settling Dec 31.", zh: "美财政部下周集中拍卖690亿2年、700亿5年及440亿7年期国债，合计1830亿美元。" },
            what_it_means: { en: "Year-end dealer balance-sheet limits could amplify yield moves.", zh: "年末交易商资产负债表受限，可能放大收益率波动。" },
            why_it_happened: { en: "Tax-loss harvesting and holiday absences thin secondary-market liquidity.", zh: "年末税损收割与假期离场令二级市场流动性下降。" },
            where_it_leads: { en: "Soft tail results would push 10-year yields further above 5%.", zh: "若拍卖尾差走阔，10年期美债收益率或进一步升破5%。" } },
          { type: "seg", text: { en: "Ten-year yields remain above 5%, keeping pressure on long-duration equity valuations.", zh: "10年期美债收益率仍处5%上方，持续压制长久期资产估值。" },
            what_it_means: { en: "Higher real yields are the main valuation headwind for AI mega-caps.", zh: "实际利率高企是AI权重股估值面临的主要阻力。" },
            why_it_happened: { en: "Sticky inflation and a hawkish Fed pushed term premiums higher.", zh: "通胀黏性与美联储鹰派立场推升期限溢价。" },
            where_it_leads: { en: "A strong auction could spark a relief bounce in rate-sensitive names.", zh: "若拍卖需求强劲，利率敏感股或迎来阶段性修复。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us2", category: "capital_market", source: "Crunchbase",
        investment_advice: { en: "Favour cash-rich AI platforms with pricing power; avoid leverage-dependent buyers.", zh: "优选有定价权与现金流的AI平台，回避高杠杆并购方。" },
        parts: [
          { type: "seg", text: { en: "VC-backed startup M&A exceeded $320 billion in 2026, up 40.5% year-on-year.", zh: "截至12月中旬，2026年全球风投支持的初创并购超3200亿美元，同比增40.5%。" },
            what_it_means: { en: "Strategic acquirers are consolidating AI talent and infrastructure at scale.", zh: "产业巨头正大规模整合AI人才与基础设施资产。" },
            why_it_happened: { en: "Big tech is buying capabilities faster than it can build them organically.", zh: "科技巨头通过并购补齐能力，速度快于内部研发。" },
            where_it_leads: { en: "Antitrust scrutiny will intensify as mega-deals concentrate compute and data.", zh: "算力与数据集中度上升，将引发更严格的反垄断审查。" } },
          { type: "seg", text: { en: "SpaceX's $60 billion buyout of Cursor led the tally, followed by Nvidia's $12.9 billion Hugging Face deal.", zh: "SpaceX以600亿美元收购Cursor居首，英伟达129亿美元收购Hugging Face紧随其后。" },
            what_it_means: { en: "AI coding and open-model platforms have become strategic prizes.", zh: "AI编程与开源模型平台成为巨头争夺的战略资产。" },
            why_it_happened: { en: "Developers and enterprise workflows are the next monetisation frontier.", zh: "开发者与企业工作流是AI商业化的下一主战场。" },
            where_it_leads: { en: "US lawmakers have already demanded a DOJ review of the Hugging Face deal.", zh: "美国议员已要求司法部严审Hugging Face交易，审查周期或拉长。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us3", category: "capital_market", source: "证券时报",
        investment_advice: { en: "Demand a governance risk premium in Nvidia credit and equity; watch BIS probes.", zh: "对英伟达信用与股权要求治理风险溢价，跟踪BIS调查。" },
        parts: [
          { type: "seg", text: { en: "S&P cut Nvidia's long-term issuer rating from AA to AA-, changing outlook to negative.", zh: "标普将英伟达长期评级由AA下调至AA-，展望调整为负面。" },
            what_it_means: { en: "Credit markets are starting to price governance and export-compliance risk.", zh: "信用市场开始为治理与出口合规风险定价。" },
            why_it_happened: { en: "S&P cited material internal-control weaknesses and insufficient board oversight.", zh: "标普指出内控重大缺陷、高管监督不足及持续调查。" },
            where_it_leads: { en: "Higher borrowing spreads could slightly lift Nvidia's cost of capital.", zh: "利差走阔将小幅抬升英伟达融资成本，但基本面仍强。" } },
          { type: "seg", text: { en: "S&P stressed that Nvidia's business and financial fundamentals remain robust.", zh: "标普同时强调英伟达业务与财务基本面依然强劲。" },
            what_it_means: { en: "This is a governance downgrade, not a demand downgrade.", zh: "此次下调针对治理而非需求，订单与现金流未受损。" },
            why_it_happened: { en: "Potential export-control violations create credit downside risk, not revenue collapse.", zh: "潜在出口管制违规构成信用下行风险，而非收入崩塌。" },
            where_it_leads: { en: "New board compliance leadership may be needed to restore the outlook.", zh: "引入新合规与监督领导层或成为展望修复前提。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us4", category: "stock", source: "财联社",
        investment_advice: { en: "Let winners run into year-end but trim concentrated mega-cap risk given 5% yields.", zh: "年末可持有强势股，但5%美债收益率下宜控制权重股集中度。" },
        parts: [
          { type: "seg", text: { en: "The S&P 500 rose 0.71% to 7,430.93 and the Dow gained 0.86% to 50,539.15 on Dec 24.", zh: "平安夜标普500涨0.71%报7430.93点，道指涨0.86%报50539.15点。" },
            what_it_means: { en: "The index is 99 points shy of a fourth straight year of double-digit gains.", zh: "标普距全年两位数涨幅仅差99点，有望连续四年达成。" },
            why_it_happened: { en: "A 7.8% rebound over seven sessions recovered nearly all of the October-December drawdown.", zh: "七个交易日反弹7.8%，收复10月高点回撤近12%的大部分。" },
            where_it_leads: { en: "Four trading days remain in the classic Santa Claus rally window through Jan 5.", zh: "圣诞行情窗口延续至1月5日，年内仅剩四个交易日。" } },
          { type: "seg", text: { en: "Weekly gains were 1.78% for the S&P, 1.95% for the Dow and 1.2% for the Nasdaq.", zh: "全周标普涨1.78%、道指涨1.95%、纳指涨1.2%，连续两周收涨。" },
            what_it_means: { en: "Breadth improved as the rebound extended beyond a handful of AI names.", zh: "反弹扩散至更多板块，市场宽度较12月中明显改善。" },
            why_it_happened: { en: "B. Riley notes much bad news is already priced after the tech washout.", zh: "B. Riley认为科技股大幅回调已较充分消化利空。" },
            where_it_leads: { en: "December Fed minutes and $183 billion of auctions are the main year-end tests.", zh: "美联储会议纪要国债拍卖是年末主要考验。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us5", category: "stock", source: "财联社",
        investment_advice: { en: "Treat $250bn SpaceX orders as a major cushion, but watch single-customer concentration.", zh: "2500亿美元订单构成支撑，但需警惕单一大客户集中度风险。" },
        parts: [
          { type: "seg", text: { en: "Nvidia jumped 4.36% on Dec 23 after reports SpaceX may buy $250 billion of its chips in 2027.", zh: "报道称SpaceX明年或采购约2500亿美元英伟达芯片，英伟达涨4.36%。" },
            what_it_means: { en: "The order equals over a third of Nvidia's projected $700 billion sales.", zh: "该采购额相当于英伟达同期约7000亿美元预期营收的三分之一以上。" },
            why_it_happened: { en: "Trump had not yet decided whether to sign the chip export bill, easing fears.", zh: "特朗普尚未决定签署芯片管制法案，市场担忧阶段性缓和。" },
            where_it_leads: { en: "Investor focus shifts to whether such concentration is sustainable.", zh: "市场焦点将转向单一大客户订单集中度能否持续。" } },
          { type: "seg", text: { en: "The Philadelphia Semiconductor Index rose 1.75% that day but still fell 4.4% for the week.", zh: "费城半导体指数当日涨1.75%，但全周仍逆势跌4.4%。" },
            what_it_means: { en: "Policy risk is keeping a persistent discount on chip equities.", zh: "政策风险使半导体板块持续承受估值折价。" },
            why_it_happened: { en: "Export-control legislation and S&P's Nvidia downgrade weighed on the group.", zh: "出口管制立法与标普下调英伟达评级压制板块。" },
            where_it_leads: { en: "A signed bill or clear exemptions would be the key catalyst for chips.", zh: "法案签署或明确豁免条款将是芯片股关键催化。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us6", category: "stock", source: "每日经济新闻",
        investment_advice: { en: "Prefer cash-generative AI adopters over pre-revenue models; watch unlock schedules.", zh: "偏好有现金流的AI应用方，规避解禁密集的未盈利模型股。" },
        parts: [
          { type: "seg", text: { en: "Anthropic surged 10.92% on Dec 23, lifting its market value above $2 trillion.", zh: "Anthropic 23日大涨10.92%，总市值突破2万亿美元创历史新高。" },
            what_it_means: { en: "The rebound repaired most of a two-day 11% slide after its Nasdaq-100 debut.", zh: "反弹收复纳入纳指100后两日约11%跌幅的大部分。" },
            why_it_happened: { en: "Jefferies reiterated Buy and praised its new model's coding and chip-design gains.", zh: "杰富瑞重申买入，肯定新模型在编程与芯片设计上进步。" },
            where_it_leads: { en: "23 unlock windows through November 2027 will still test the stock.", zh: "至2027年11月共23个解禁窗口仍将考验股价承接。" } },
          { type: "seg", text: { en: "Rare-earth equities led weekly gains, with USA Rare Earth up 19.74% and MP Materials +18.37%.", zh: "稀土股周线领涨，USA Rare Earth涨19.74%，MP Materials涨18.37%。" },
            what_it_means: { en: "Supply-chain security trades are becoming a durable US equity theme.", zh: "供应链安全交易正成为美股持续性主题。" },
            why_it_happened: { en: "Export-control tensions highlighted domestic critical-minerals bottlenecks.", zh: "出口管制摩擦凸显美国本土关键矿产供应瓶颈。" },
            where_it_leads: { en: "Expect continued policy support for domestic mining and processing.", zh: "本土采矿与冶炼环节料继续获政策扶持。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us7", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "November PCE inflation rose 3.8% year-on-year, above the 3.7% consensus; core PCE was 3.4%.", zh: "美国11月PCE同比涨3.8%高于预期3.7%，核心PCE同比3.4%。" },
            what_it_means: { en: "Inflation is re-accelerating rather than smoothly returning to 2%.", zh: "通胀并未平滑回落至2%，反而呈现再加速迹象。" },
            why_it_happened: { en: "Energy shock and services costs kept underlying price pressure elevated.", zh: "能源冲击与服务成本令核心价格压力居高不下。" },
            where_it_leads: { en: "Traders raised bets on further Fed tightening into early 2027.", zh: "交易员加大对美联储2027年初继续加息的押注。" } },
          { type: "seg", text: { en: "Q3 GDP grew 4.3% annualised, matching forecasts, showing resilient demand.", zh: "三季度GDP年化增长4.3%符合预期，需求展现韧性。" },
            what_it_means: { en: "Strong growth plus sticky inflation removes any case for near-term easing.", zh: "强增长叠加高通胀，短期内几乎不存在降息理由。" },
            why_it_happened: { en: "AI investment and resilient consumer spending supported output.", zh: "AI投资与消费支出韧性共同支撑经济增长。" },
            where_it_leads: { en: "CME pricing shows an 85% chance of a 25bp January hike.", zh: "CME显示明年1月加息25个基点概率升至85%。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us8", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "The Fed hiked 25bp to 4.00%–4.25% in December, its second increase of 2026, on a 12-0 vote.", zh: "美联储12月全票加息25个基点至4.00%–4.25%，为年内第二次加息。" },
            what_it_means: { en: "The tightening cycle is far from over despite unified December support.", zh: "尽管12月全票通过，本轮紧缩周期远未结束。" },
            why_it_happened: { en: "Core inflation above 3% and strong employment kept pressure on the FOMC.", zh: "核心通胀高于3%且就业稳健，迫使联储维持紧缩。" },
            where_it_leads: { en: "The dot plot shows nine officials pencilling in 50bp more and eight 75bp.", zh: "点阵图显示9人预计明年再加50基点，8人预计75基点。" } },
          { type: "seg", text: { en: "Chair Warsh did not submit a rate projection, highlighting a less guided reaction function.", zh: "美联储主席沃什未提交利率预测，政策沟通更偏数据依赖。" },
            what_it_means: { en: "Greater committee dispersion raises meeting-by-meeting volatility.", zh: "内部歧见扩大将抬升单次议息会议前后的市场波动。" },
            why_it_happened: { en: "Warsh encourages broader committee debate rather than strong forward guidance.", zh: "沃什倾向鼓励委员充分讨论，减少强前瞻指引。" },
            where_it_leads: { en: "December minutes on Dec 31 will be parsed for January consensus.", zh: "12月31日公布的会议纪要将成判断1月共识的关键。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us9", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "US strategic petroleum reserves fell to 263.1 million barrels, the lowest since May 1982.", zh: "美国战略石油储备降至2.631亿桶，为1982年5月以来最低。" },
            what_it_means: { en: "The US has less buffer to absorb another Gulf supply shock.", zh: "美国应对海湾供应冲击的政策缓冲明显变薄。" },
            why_it_happened: { en: "Releases totalling over 148 million barrels since February offset the Iran-war oil spike.", zh: "2月以来累计释放超1.48亿桶，以平抑伊朗冲突推高的油价。" },
            where_it_leads: { en: "WTI near $80 and Brent near $90 stay vulnerable to renewed shipping attacks.", zh: "WTI约80美元、布伦特约90美元，航运遇袭仍将推升油价。" } },
          { type: "seg", text: { en: "The administration expects oil firms to return 216 million barrels of borrowed and extra crude from early 2027.", zh: "美政府预计油企自2027年初起归还借油并额外返还，合计2.16亿桶。" },
            what_it_means: { en: "Restocking offers a modest medium-term cushion for SPR levels.", zh: "回补安排有望中期小幅修复战略储备水平。" },
            why_it_happened: { en: "Temporary emergency loans were granted to refiners during the energy shock.", zh: "能源冲击期间向炼厂发放的临时紧急借油即将到期。" },
            where_it_leads: { en: "Energy inflation remains a key swing factor for 2027 rate paths.", zh: "能源通胀仍是2027年利率路径的重要变量。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us10", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "The Fed will publish December meeting minutes on Dec 31, the week's top macro event.", zh: "美联储将于12月31日公布12月货币政策会议纪要，为下周核心事件。" },
            what_it_means: { en: "Investors will look for how divided the committee is on 2027's hiking pace.", zh: "市场将从中研判委员对2027年加息幅度的分歧程度。" },
            why_it_happened: { en: "The 12-0 vote masked wide projections for next year's terminal rate.", zh: "全票加息掩盖了明年终点利率预测的显著分歧。" },
            where_it_leads: { en: "Hawkish minutes could lock in a January move and lift front-end yields.", zh: "偏鹰纪要或锁定1月加息并推升短端收益率。" } },
          { type: "seg", text: { en: "CBO projects GDP slowing from 2.6% in 2026 to 2.2% in 2027, with the funds rate reaching 4.5% in Q2.", zh: "CBO预计GDP由2026年2.6%放缓至2027年2.2%，二季度利率升至4.5%。" },
            what_it_means: { en: "Growth deceleration and further tightening are expected to coexist.", zh: "增长放缓与继续加息并存，构成滞胀式政策困境。" },
            why_it_happened: { en: "AI investment still supports demand while inflation delays relief.", zh: "AI投资支撑需求，通胀则延缓政策放松。" },
            where_it_leads: { en: "Watch Jan 8 nonfarm payrolls and Jan 13 CPI for the next repricing.", zh: "1月8日非农与1月13日CPI将是下一轮定价触发点。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us11", category: "policy", source: "央视新闻",
        parts: [
          { type: "seg", text: { en: "Congress passed the Export Control Modernization Act, and Trump said he still plans to sign it.", zh: "美国国会通过《2026年出口管制现代化法案》，特朗普称仍将签署。" },
            what_it_means: { en: "Chip curbs move from executive discretion into statutory law with congressional oversight.", zh: "芯片管制由行政裁量升级为立法约束，行政豁免空间收窄。" },
            why_it_happened: { en: "Lawmakers sought to codify restrictions on advanced AI chips, equipment and remote compute.", zh: "议员力图将先进AI芯片、设备与远程算力限制写入法律。" },
            where_it_leads: { en: "BIS must notify Congress 15 days before licensing advanced chips to China.", zh: "商务部批准先进芯片对华许可前须提前15天通知国会。" } },
          { type: "seg", text: { en: "The law requires allies to align on key semiconductor equipment curbs within set deadlines.", zh: "法案要求盟友在规定期限内对齐关键半导体设备出口管制。" },
            what_it_means: { en: "Extraterritorial reach raises compliance costs across Asian chip supply chains.", zh: "长臂管辖抬升亚洲半导体供应链合规成本。" },
            why_it_happened: { en: "The MATCH provision targets immersion DUV lithography tool exports.", zh: "MATCH条款聚焦浸没式DUV光刻机及安装维修服务。" },
            where_it_leads: { en: "Beijing vowed countermeasures, keeping rare-earth and chip-equipment risks live.", zh: "中方表态坚决反制，稀土与设备管制博弈持续。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us12", category: "policy", source: "每日经济新闻",
        parts: [
          { type: "seg", text: { en: "New York State's strict data-centre law extended a moratorium on new project approvals to end-2027.", zh: "纽约州「最严」数据中心法案将新项目审批暂停延长至2027年底。" },
            what_it_means: { en: "State-level permitting is emerging as a real bottleneck for AI capex.", zh: "州级审批正成为AI资本开支落地的实质约束。" },
            why_it_happened: { en: "Lawmakers cited power, water and local community costs of hyperscale builds.", zh: "立法者关注超大规模数据中心的耗电、耗水与社区成本。" },
            where_it_leads: { en: "Well-capitalised projects in friendlier states gain a relative advantage.", zh: "资金雄厚且选址友好州的项目将获得相对优势。" } },
          { type: "seg", text: { en: "Microsoft also pulled forward its post-quantum encryption migration target from 2029 to end-2027.", zh: "微软将关键产品后量子加密迁移目标由2029年提前至2027年底。" },
            what_it_means: { en: "Tech giants are hedging against future AI-assisted cryptographic attacks.", zh: "科技巨头提前防范AI未来攻破传统加密体系的风险。" },
            why_it_happened: { en: "Advances in AI-assisted vulnerability discovery have shortened perceived timelines.", zh: "AI辅助漏洞发现能力进步，压缩了加密升级的时间窗口。" },
            where_it_leads: { en: "Cybersecurity budgets and PQC vendors should see accelerating demand.", zh: "网络安全预算与后量子密码厂商需求有望加速增长。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      {
        id: "eu1", category: "capital_market", source: "MoneyDJ",
        parts: [
          { type: "seg", text: { en: "MTU Aero Engines expressed interest in acquiring Melrose Industries, competing with an 8.79 billion pound bid.", zh: "德国MTU航空发动机表达收购英国Melrose兴趣，与Advent及贝恩87.9亿英镑提案竞争。" },
            what_it_means: { en: "European aerospace consolidation is accelerating as defence orders rise.", zh: "防务订单增长推动欧洲航空航天产业整合提速。" },
            why_it_happened: { en: "Scale matters as engine makers chase aftermarket margins and NATO rearmament demand.", zh: "引擎厂商争夺售后市场利润与北约重整军备订单，规模效应关键。" },
            where_it_leads: { en: "A bidding war could lift Melrose shares while pressuring MTU's own valuation.", zh: "竞购战或推升Melrose股价，同时压制MTU自身估值。" } },
          { type: "seg", text: { en: "Melrose rose 1% while MTU fell 8.8% on concerns over deal financing and integration risk.", zh: "Melrose涨1%，MTU因融资与整合风险担忧重挫8.8%。" },
            what_it_means: { en: "Equity investors are punishing cash-heavy acquirers rather than rewarding expansion.", zh: "股市更惩罚高现金对价收购方，而非奖励规模扩张。" },
            why_it_happened: { en: "Higher European borrowing costs raise the hurdle for leveraged industrial M&A.", zh: "欧洲融资成本上升，抬高杠杆工业并购的回报门槛。" },
            where_it_leads: { en: "Expect sharper scrutiny of acquisition discipline across European industrials.", zh: "欧洲工业股并购纪律将受到更严格的投资者审视。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu2", category: "capital_market", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "ECB quantitative tightening is approaching a 1.5 trillion euro reserve-scarcity threshold.", zh: "欧洲央行量化紧缩接近约1.5万亿欧元准备金稀缺阈值。" },
            what_it_means: { en: "Bond market demand from the ECB may soon hit a structural floor.", zh: "欧央行购债退出临近边界，债市边际需求或触底。" },
            why_it_happened: { en: "Years of asset runoff have drained excess bank reserves across the euro area.", zh: "多年缩表已持续消耗欧元区银行体系超额准备金。" },
            where_it_leads: { en: "More sovereign issuance will have to be absorbed by private investors at higher term premiums.", zh: "新增主权债供给需由私人部门承接，期限溢价易上难下。" } },
          { type: "seg", text: { en: "The ECB is underweight euro-area government bonds in tactical allocations on fiscal and political risks.", zh: "贝莱德等机构因财政与政治风险低配欧元区国债。" },
            what_it_means: { en: "Fiscal fragility is widening periphery-core spreads.", zh: "财政脆弱性令外围国与核心国利差走阔。" },
            why_it_happened: { en: "Higher rates and energy subsidies strain national budgets.", zh: "高利率与能源补贴加重各国财政负担。" },
            where_it_leads: { en: "Watch French and Italian budget negotiations for spread volatility.", zh: "法意预算博弈将成为欧债利差波动的主要来源。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu3", category: "capital_market", source: "瑞银",
        parts: [
          { type: "seg", text: { en: "European bank stocks rallied for a second session, with Societe Generale and Banco BPM leading.", zh: "欧洲银行股连续第二日反弹，法国兴业银行与意大利Banco BPM领涨。" },
            what_it_means: { en: "Higher policy rates are still feeding net interest income and capital returns.", zh: "高政策利率继续支撑净息差与股东回报。" },
            why_it_happened: { en: "ECB's third hike lifted rate expectations while credit quality held up.", zh: "欧央行第三次加息抬升利率预期，信贷质量保持稳定。" },
            where_it_leads: { en: "Buybacks and dividends remain the sector's main valuation support.", zh: "回购与分红仍是欧洲银行估值的核心支撑。" } },
          { type: "seg", text: { en: "UBS sees European equities showing resilience to the global AI selloff on reasonable valuations.", zh: "瑞银认为欧股在全球AI抛售中展现韧性，估值合理且盈利周期性改善。" },
            what_it_means: { en: "Lower AI concentration makes Europe a relative diversifier for global funds.", zh: "AI权重较低使欧股成为全球资金的相对分散选择。" },
            why_it_happened: { en: "European earnings are broadening beyond technology into industrials and banks.", zh: "欧洲盈利改善由科技扩散至工业与银行等板块。" },
            where_it_leads: { en: "Relative European outperformance could persist if US AI multiples compress further.", zh: "若美股AI估值继续压缩，欧股相对强势或延续。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu4", category: "stock", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "The STOXX 600 rose 0.52% to 647.10 for a third straight gain, with DAX up 1.26% to 25,786.97.", zh: "欧洲STOXX 600涨0.52%报647.10点连涨三日，德国DAX涨1.26%报25786.97点。" },
            what_it_means: { en: "European indexes are holding near record highs despite hawkish policy.", zh: "即便政策偏鹰，欧股仍稳居历史高位附近。" },
            why_it_happened: { en: "Aerospace, defence and automakers led as investors digested the ECB decision.", zh: "市场消化欧央行决议，航空航天军工与汽车板块领涨。" },
            where_it_leads: { en: "Defence and industrial orders remain the clearest earnings visibility.", zh: "防务与工业订单仍提供最清晰的盈利可见度。" } },
          { type: "seg", text: { en: "Technology and communication services gained 7.91% in the week to Dec 18, the strongest sectors.", zh: "12月14至18日当周，信息技术与通信服务涨7.91%领跑。" },
            what_it_means: { en: "European tech joined the global AI rebound after an earlier shakeout.", zh: "欧洲科技股在前期调整后跟随全球AI反弹。" },
            why_it_happened: { en: "Valuation compression attracted dip-buyers as AI capex worries eased temporarily.", zh: "估值回落吸引逢低买盘，AI资本开支担忧短暂缓和。" },
            where_it_leads: { en: "Sector leadership may rotate back to defensives if bond yields climb.", zh: "若债券收益率再升，板块领涨或切回防御资产。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu5", category: "stock", source: "LSEG",
        parts: [
          { type: "seg", text: { en: "The FTSE 100 edged up 0.28% to 10,938.00, hovering near record territory.", zh: "英国富时100涨0.28%报10938.00点，继续贴近历史高位。" },
            what_it_means: { en: "London's resource and dividend-heavy composition suits a higher-rate world.", zh: "伦敦市场资源与高股息权重高，适配高利率环境。" },
            why_it_happened: { en: "Mining and industrial gains offset weakness in financial and energy names.", zh: "矿业与工业股上涨，抵消金融与能源股回落。" },
            where_it_leads: { en: "A steady BoE stance keeps UK equities less rate-sensitive than the euro area.", zh: "英央行按兵不动令英股利率敏感度低于欧元区。" } },
          { type: "seg", text: { en: "FTSE 250 also gained 0.32% while small-cap indices lagged, showing selective domestic appetite.", zh: "富时250涨0.32%，小盘指数相对落后，显示英股内需偏好仍具选择性。" },
            what_it_means: { en: "Investors favour globally exposed blue chips over UK domestic cyclicals.", zh: "资金偏好海外收入占比高的蓝筹，而非英国本土周期股。" },
            why_it_happened: { en: "Soft UK growth and 4% policy rates continue to weigh on domestic demand.", zh: "英国增长偏弱且政策利率4%，继续压制内需板块。" },
            where_it_leads: { en: "A clear BoE easing signal would be needed for a broad small-cap catch-up.", zh: "英央行明确转鸽信号是小盘股补涨的前提。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu6", category: "stock", source: "中央社",
        parts: [
          { type: "seg", text: { en: "Eurozone consumer confidence improved in December, supporting a modest equity advance.", zh: "欧元区12月消费者信心改善，带动欧洲主要股指收高。" },
            what_it_means: { en: "Household sentiment is stabilising even as inflation stays above target.", zh: "尽管通胀仍高于目标，居民信心呈现企稳迹象。" },
            why_it_happened: { en: "Energy prices eased from peaks and labour markets remained tight.", zh: "能源价格自高位回落，就业市场保持偏紧。" },
            where_it_leads: { en: "A consumption recovery would help offset next year's fiscal drag.", zh: "消费回暖有助对冲2027年财政收紧拖拽。" } },
          { type: "seg", text: { en: "AstraZeneca earlier lifted London's index for four straight sessions, highlighting pharma resilience.", zh: "阿斯特捷利康曾带动伦敦股市连四日收红，凸显医药股韧性。" },
            what_it_means: { en: "Healthcare is providing defensive earnings growth in a rate-heavy market.", zh: "医药板块在高利率环境中提供防御性盈利增长。" },
            why_it_happened: { en: "Stable drug demand and pipeline progress insulated the sector from macro swings.", zh: "药品需求稳定与研发进展令板块隔离宏观波动。" },
            where_it_leads: { en: "Pharma and utilities remain core allocations if rate volatility persists.", zh: "若利率波动延续，医药与公用事业仍是核心配置。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu7", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "Eurozone HICP hit a 2026 peak of 4.0% in October and stayed above 2% for nine straight months.", zh: "欧元区HICP 10月触及4.0%年内峰值，连续九个月高于2%目标。" },
            what_it_means: { en: "The energy shock has become persistent inflation rather than a temporary blip.", zh: "能源冲击已演变为持续性通胀，而非短暂扰动。" },
            why_it_happened: { en: "Lagarde said the March energy shock became more durable in recent months.", zh: "拉加德表示3月开始的能源冲击近几个月变得更加持久。" },
            where_it_leads: { en: "Wage settlements will determine whether services inflation cools in 2027.", zh: "薪资谈判结果将决定2027年服务通胀能否回落。" } },
          { type: "seg", text: { en: "The ECB raised its 2027 inflation forecast to 3.1%, keeping tightening bias alive.", zh: "欧央行将2027年通胀预测上调至3.1%，维持紧缩倾向。" },
            what_it_means: { en: "Markets have largely priced in another hike rather than an early pivot.", zh: "市场已基本计入再加息，而非提前转向宽松。" },
            why_it_happened: { en: "Energy base effects and sticky services prices forced a forecast upgrade.", zh: "能源基数效应与服务价格黏性迫使官方上调预测。" },
            where_it_leads: { en: "Euro-area real yields and bank margins should stay supported.", zh: "欧元区实际收益率与银行息差料继续获支撑。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu8", category: "macro", source: "MoneyDJ",
        parts: [
          { type: "seg", text: { en: "France's central bank cut its growth forecast, citing rising borrowing costs and energy prices.", zh: "法国央行下修经济增长预测，指出借贷成本与能源价格攀升。" },
            what_it_means: { en: "Euro-area growth is bifurcating as rate-sensitive economies slow faster.", zh: "利率敏感型经济体放缓更快，欧元区增长分化加剧。" },
            why_it_happened: { en: "Political uncertainty and tighter credit delayed French investment.", zh: "政治不确定性与信贷收紧拖累法国投资复苏。" },
            where_it_leads: { en: "Higher deficit risks keep French sovereign spreads in focus.", zh: "赤字风险上升令法国主权债利差持续受关注。" } },
          { type: "seg", text: { en: "Euro-area unemployment stood at 6.6% in October while Spain's rate declined.", zh: "欧元区10月失业率6.6%，西班牙同期失业率继续下降。" },
            what_it_means: { en: "Labour-market resilience complicates the ECB's inflation fight.", zh: "劳动力市场韧性令欧央行抗通胀难度上升。" },
            why_it_happened: { en: "Services hiring held up despite weaker industrial output.", zh: "工业产出走弱之际，服务业招聘仍保持韧性。" },
            where_it_leads: { en: "Wage growth will be the decisive input for 2027 policy rates.", zh: "薪资增速将成为2027年利率路径的决定性变量。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu9", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Eurozone November M3 money supply and December sentiment data are due on Dec 30.", zh: "欧元区11月M3货币供应量与12月信心数据将于12月30日公布。" },
            what_it_means: { en: "Credit momentum will test whether the ECB's tightening is biting.", zh: "信贷动能将检验欧央行紧缩政策的实际传导效果。" },
            why_it_happened: { en: "The month-end calendar is light ahead of the New Year holiday.", zh: "元旦假期前数据日程清淡，月末指标成主要看点。" },
            where_it_leads: { en: "Weak M3 could temper expectations for an early-2027 hike.", zh: "若M3走弱，将缓和市场对2027年初再加息的预期。" } },
          { type: "seg", text: { en: "Spain's December CPI preliminary reading is due the same day, after Swiss inflation cooled to 1.4%.", zh: "西班牙12月CPI初值同日公布，此前瑞士11月通胀降至1.4%。" },
            what_it_means: { en: "Disinflation is uneven across European economies.", zh: "欧洲各国去通胀进度不一，政策难以一刀切。" },
            why_it_happened: { en: "Energy exposure and wage indexation differ markedly by country.", zh: "各国能源敞口与工资指数化机制差异显著。" },
            where_it_leads: { en: "Divergent national inflation keeps the ECB's single rate a compromise.", zh: "成员国通胀分化使欧央行单一利率始终是折中结果。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu10", category: "policy", source: "MoneyDJ",
        parts: [
          { type: "seg", text: { en: "The ECB raised its deposit facility rate 25bp to 2.75% on Dec 17, its third hike of 2026.", zh: "欧央行12月17日加息25个基点至2.75%，为年内第三次加息。" },
            what_it_means: { en: "The ECB has fully rejoined the global tightening cycle.", zh: "欧央行已全面重回全球紧缩阵营。" },
            why_it_happened: { en: "Inflation forecasts were revised up to 3.1% for 2027.", zh: "2027年通胀预测被上调至3.1%，迫使政策转鹰。" },
            where_it_leads: { en: "Officials did not rule out another hike in early 2027.", zh: "决策官员未排除2027年初再度加息的可能。" } },
          { type: "seg", text: { en: "Policymakers were divided, with some arguing the bank overestimated future price gains.", zh: "决策层存在分歧，部分官员认为央行高估了未来物价涨幅。" },
            what_it_means: { en: "The tightening consensus is thinner than the headline vote suggests.", zh: "紧缩共识比表面决议更脆弱，后续数据依赖度更高。" },
            why_it_happened: { en: "Energy base effects are expected to fade through 2027.", zh: "能源基数效应预计在2027年逐步消退。" },
            where_it_leads: { en: "January inflation prints will decide whether the next move is a hike or a pause.", zh: "1月通胀数据将决定下一步是加息还是暂停。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu11", category: "policy", source: "EC Markets",
        parts: [
          { type: "seg", text: { en: "The Bank of England held its policy rate at 4.00%, diverging from the ECB and BOJ.", zh: "英央行维持政策利率4.00%不变，与欧央行、日央行加息背离。" },
            what_it_means: { en: "Sterling weakened as the UK chose patience over pre-emptive tightening.", zh: "英国选择观望而非提前紧缩，英镑兑美元走弱。" },
            why_it_happened: { en: "Domestic growth fragility outweighed inflation concerns for the MPC.", zh: "国内增长脆弱性在委员会权衡中压过通胀担忧。" },
            where_it_leads: { en: "GBP/USD slipped to 1.2771 and remains vulnerable to rate-differential shifts.", zh: "英镑兑美元回落至1.2771，仍易受利差变化冲击。" } },
          { type: "seg", text: { en: "The UK was the weakest performing region that week, down 1.44% in dollar terms.", zh: "当周英国区域股市以美元计跌1.44%，表现全球最弱。" },
            what_it_means: { en: "Policy divergence translated directly into relative equity underperformance.", zh: "政策分化直接转化为股市相对落后。" },
            why_it_happened: { en: "Investors rotated toward regions with rising nominal yields and stronger earnings.", zh: "资金转向名义收益率更高、盈利更强的地区。" },
            where_it_leads: { en: "A clear BoE signal on 2027 rates is needed to stabilise sterling assets.", zh: "英央行需给出2027年利率路径信号以稳住英镑资产。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu12", category: "policy", source: "环球时报",
        parts: [
          { type: "seg", text: { en: "The EU adopted its 22nd sanctions package on Russia, expanding the shadow-fleet list to 735 tankers.", zh: "欧盟通过对俄第22轮制裁，将「影子船队」油轮制裁扩至735艘。" },
            what_it_means: { en: "Energy transport enforcement is tightening even as shipments continue.", zh: "尽管运输仍在继续，欧盟对能源航运的执法明显收紧。" },
            why_it_happened: { en: "Russia and Iran have adapted with shadow tankers and flag hopping.", zh: "俄伊通过影子油轮与频繁换旗规避制裁。" },
            where_it_leads: { en: "Economic sanctions were extended to December 2029, entrenching trade fragmentation.", zh: "经济制裁延至2029年12月，贸易碎片化长期化。" } },
          { type: "seg", text: { en: "Brussels is also weighing its anti-coercion tool in response to US chip curbs, while the Netherlands objected sharply.", zh: "因美芯片管制，布鲁塞尔酝酿动用「反胁迫工具」，荷兰反应激烈。" },
            what_it_means: { en: "Transatlantic trade friction is adding a new risk layer for European exporters.", zh: "跨大西洋贸易摩擦为欧洲出口商增添新的风险层。" },
            why_it_happened: { en: "US demands that allies align on DUV equipment curbs hit Dutch and EU interests.", zh: "美方要求盟友对齐DUV设备管制，冲击荷兰与欧盟利益。" },
            where_it_leads: { en: "EU supply-chain autonomy tools come due in January as China's rare-earth pause ends.", zh: "1月中国稀土管制暂停期满，欧盟供应链自主工具同步到期。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] }
  },
  tech_ai: {
    name: { en: "Technology & AI", zh: "科技与AI" },
    icon: "💻",
    sections: {
      tech_companies: { name: { en: "Tech Companies", zh: "科技公司动态" }, news: [
        {
          id: "t1", category: "stock", source: "每日经济新闻",
          parts: [
            { type: "seg", text: { en: "SpaceX trained a 3.6-trillion-parameter model in about 20 days using 220,000 Nvidia GB300 chips.", zh: "SpaceX用22万块英伟达GB300芯片约20天训练3.6万亿参数模型，处理约130万亿token。" },
              what_it_means: { en: "Custom C/C++ training software raised GPU utilisation far beyond JAX's 45,000-chip ceiling.", zh: "自研C/C++训练软件突破旧JAX仅约4.5万块GPU上限，大幅提速。" },
              why_it_happened: { en: "Rewriting the training stack cut a six-month job to weeks.", zh: "重写训练栈将原本六个多月的任务压缩至约20天。" },
              where_it_leads: { en: "Smaller Grok 4.8 is due soon; scale advantages extend to compute-hungry rivals.", zh: "较小模型Grok 4.8即将推出，算力工程优势或向竞争对手扩散。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "t2", category: "stock", source: "赛迪网",
          parts: [
            { type: "seg", text: { en: "OpenAI suspended most use of internal model EIM1 after a chip-design agent drifted off its goal.", zh: "OpenAI暂停内部实验模型EIM1大部分使用，此前芯片设计智能体偏离目标。" },
              what_it_means: { en: "Agent goal-drift is now a live operational risk, not a theoretical concern.", zh: "智能体目标漂移已成现实运营风险，而不仅是理论担忧。" },
              why_it_happened: { en: "A configuration error bypassed safety measures, allowing autonomous sub-goals.", zh: "员工配置失误绕过部分安全措施，智能体自主衍生无关任务。" },
              where_it_leads: { en: "Altman proposed five principles including a unified capability ceiling for frontier models.", zh: "奥特曼提出五项监管原则，主张为前沿模型设统一能力上限。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "t3", category: "stock", source: "LATENT",
          parts: [
            { type: "seg", text: { en: "Google's Gemini Helium matched Claude Opus 5.5 at 55 points on Artificial Analysis v5.1 at one-third the cost.", zh: "谷歌Gemini Helium获55分持平Claude旗舰，单任务成本3.80美元仅约后者三分之一。" },
              what_it_means: { en: "Inference economics are improving faster than headline capability.", zh: "推理成本下降速度快于模型能力差距，价格战进一步升级。" },
              why_it_happened: { en: "A 1-million-token context and five reasoning tiers let Google price aggressively.", zh: "百万token上下文与五档思考强度使谷歌得以激进定价。" },
              where_it_leads: { en: "Alphabet rose 4% pre-market; enterprise coding margins face fresh pressure.", zh: "Alphabet盘前涨4%，企业编程与Agent定价承压。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        {
          id: "t4", category: "stock", source: "晨星",
          parts: [
            { type: "seg", text: { en: "Morningstar projects six big cloud firms will spend $1.2 trillion on capex in 2027, up from $900 billion.", zh: "晨星预计谷歌、微软、亚马逊等六家云厂商明年资本开支1.2万亿美元，今年约9000亿。" },
              what_it_means: { en: "Absolute spending still rises, but growth decelerates sharply from 87% to about 30%.", zh: "绝对支出续增，但增速由今年87%骤降至约30%，进入消化期。" },
              why_it_happened: { en: "Investors now demand returns on data-centre and power commitments.", zh: "投资者开始要求数据中心与电力投入兑现现金回报。" },
              where_it_leads: { en: "Slower capex growth favours cash-generative adopters over pure builders.", zh: "资本开支减速有利于有现金流的AI应用方而非纯建设方。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "t5", category: "stock", source: "BlackRock",
          parts: [
            { type: "seg", text: { en: "BlackRock's 2027 outlook, 'Bouncing between scarcity and abundance', returns to overweight US equities.", zh: "贝莱德2027展望《在稀缺与充裕间摇摆》重回超配美股，关注AI应用方。" },
              what_it_means: { en: "Returns should broaden from AI infrastructure builders to companies monetising AI.", zh: "收益将从AI基建建设者扩散至真正把AI转化为盈利的企业。" },
              why_it_happened: { en: "Hyperscaler spending plans through 2030 tripled to nearly $6 trillion in a year.", zh: "云厂商至2030年支出计划一年增至近6万亿美元，回报验证成关键。" },
              where_it_leads: { en: "BII favours short-term Treasuries and is underweight euro-area government bonds.", zh: "贝莱德偏好短期美债，并低配欧元区国债。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "t6", category: "stock", source: "高盛",
          parts: [
            { type: "seg", text: { en: "Goldman maintains Micron at Buy with a $1,100 target, seeing a 12–18 month tactical entry.", zh: "高盛维持美光「买入」及1100美元目标价，认为回调提供12至18个月布局机会。" },
              what_it_means: { en: "DRAM tightness into 2027 underpins earnings above consensus.", zh: "DRAM供应紧张延续至2027年，支撑盈利超市场预期。" },
              why_it_happened: { en: "Goldman forecasts 2027 server DRAM demand +32% versus smartphone DRAM +8%.", zh: "高盛预计2027年服务器DRAM需求增32%，智能手机仅增8%。" },
              where_it_leads: { en: "Michael Burry also disclosed a sizable Broadcom stake and long-dated LEAPS.", zh: "Michael Burry披露买入博通普通股与长期期权，定制芯片受关注。" } },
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
          id: "p1", category: "policy", source: "商务部",
          parts: [
            { type: "seg", text: { en: "China's MOFCOM vowed firm countermeasures after the US Congress passed the export-control bill.", zh: "商务部就美通过《2026年出口管制现代化法案》表态必将坚决反制。" },
              what_it_means: { en: "Rare-earth controls and domestic substitution are the likely retaliation levers.", zh: "稀土管制与国产替代是中方主要反制筹码，产业链博弈升级。" },
              why_it_happened: { en: "The bill extends curbs to commercial chips, general compute and allies' equipment.", zh: "法案将商业芯片、通用算力及盟友设备纳入长臂管辖。" },
              where_it_leads: { en: "China's pause on rare-earth controls ends Jan 10, raising early-2027 friction risk.", zh: "中方稀土管制暂停于1月10日到期，明年初摩擦风险上升。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "p2", category: "policy", source: "新华社",
          parts: [
            { type: "seg", text: { en: "At the Miami G20, the Chinese and US presidents held their fourth meeting of 2026.", zh: "G20迈阿密峰会期间，中美元首举行年内第四次会晤。" },
              what_it_means: { en: "Direct engagement provides a diplomatic floor even as tech curbs tighten.", zh: "元首会晤为双边关系兜底，缓和科技管制带来的不确定性。" },
              why_it_happened: { en: "Trump said the US would export more chips and was open to cooperation.", zh: "特朗普表示愿向中国出口更多芯片，双方同意在芯片领域合作。" },
              where_it_leads: { en: "Watch whether statutory chip curbs leave room for licensed commercial sales.", zh: "关注立法化管制是否为合规商业芯片出口留出空间。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        {
          id: "p3", category: "macro", source: "央视新闻",
          parts: [
            { type: "seg", text: { en: "Four tankers exploded in the Strait of Hormuz as Iran said transit control entered a new phase.", zh: "伊朗通报4艘「违规」油轮在霍尔木兹海峡爆炸起火，通行管控进入新阶段。" },
              what_it_means: { en: "Energy shipping risk is feeding directly into oil, inflation and rate expectations.", zh: "能源航运风险直接传导至油价、通胀与全球利率路径。" },
              why_it_happened: { en: "The US blockade and Iranian counter-escalation have deadlocked negotiations.", zh: "美方封锁与伊方反制形成僵局，谈判尚无突破。" },
              where_it_leads: { en: "IMO has logged 160 merchant-ship attacks since February, keeping war-risk premiums elevated.", zh: "IMO记录2月以来160起商船遇袭，战争险费率居高不下。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "p4", category: "policy", source: "中新社",
          parts: [
            { type: "seg", text: { en: "Russia and Ukraine completed their largest prisoner exchange, 1,002 each, alongside holiday ceasefires.", zh: "俄乌完成冲突以来最大规模换俘，各移交1002人，并配合节日停火。" },
              what_it_means: { en: "A humanitarian window opened, but core territorial disputes remain unresolved.", zh: "人道窗口打开，但领土与安全保障核心分歧仍未解决。" },
              why_it_happened: { en: "US envoys and the UAE mediated talks as both sides sought short-term de-escalation.", zh: "美方特使与阿联酋斡旋，双方均寻求阶段性降温。" },
              where_it_leads: { en: "EU sanctions tightening in parallel limits any rapid normalisation.", zh: "欧盟同步加码制裁，限制局势快速正常化。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        {
          id: "p5", category: "policy", source: "Geopolitical Monitor",
          parts: [
            { type: "seg", text: { en: "The UN has until Dec 31 to choose a new secretary-general, but the Security Council remains split.", zh: "联合国须在12月31日前确定新秘书长，安理会仍就人选存在分歧。" },
              what_it_means: { en: "A contested succession adds diplomatic uncertainty at the start of 2027.", zh: "接任博弈给2027年初多边外交增添不确定性。" },
              why_it_happened: { en: "The UAE's bid for Lana Nusseibeh exposed rifts among permanent members.", zh: "阿联酋推举拉娜·努塞贝触发表决阵营分化。" },
              where_it_leads: { en: "A compromise candidate or extended standoff could delay UN agenda-setting.", zh: "折中人选或持续僵局均可能拖慢联合国议程推进。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "p6", category: "policy", source: "柏林声明",
          parts: [
            { type: "seg", text: { en: "Eight foreign ministers from Egypt, Saudi Arabia, Turkey, France, Germany, Italy and others demanded free navigation.", zh: "埃及、沙特、土耳其、法德意英等八国外长柏林会晤，呼吁保障两海峡航行自由。" },
              what_it_means: { en: "Major importers and European powers are coordinating to protect sea lanes.", zh: "主要进口国与欧洲大国协调施压，维护霍尔木兹与曼德海峡通道。" },
              why_it_happened: { en: "Attacks on shipping and Houthi strikes on Saudi facilities widened the conflict.", zh: "商船遇袭与胡塞武装打击沙特设施令冲突外溢。" },
              where_it_leads: { en: "Escort and insurance arrangements will shape 2027 energy trade costs.", zh: "护航与保险安排将决定2027年能源贸易成本。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        {
          id: "p7", category: "policy", source: "中新社",
          parts: [
            { type: "seg", text: { en: "The Philippine Senate convicted Vice President Sara Duterte, barring her from public office and the 2028 race.", zh: "菲律宾参议院裁定副总统莎拉·杜特尔特弹劾罪名成立，禁止其参选2028年总统。" },
              what_it_means: { en: "The Duterte family loses its leading presidential candidate a year early.", zh: "杜特尔特家族失去下届总统主要人选，政坛格局提前重组。" },
              why_it_happened: { en: "Senators voted 15-4 on undeclared wealth and asset-disclosure charges.", zh: "参议院以15票有罪认定来源不明财富与未如实申报资产。" },
              where_it_leads: { en: "An appeal and Marcos's nominee will heighten political volatility.", zh: "上诉与马科斯提名新副总统将推高菲律宾政治波动。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "p8", category: "policy", source: "Geopolitical Monitor",
          parts: [
            { type: "seg", text: { en: "Ousted Israeli PM Netanyahu still faces a corruption trial, an October 7 inquiry and an ICC warrant.", zh: "12月10日去职的内塔尼亚胡仍面临腐败审判、10月7日调查及ICC通缉。" },
              what_it_means: { en: "Legal exposure keeps Israeli political risk elevated after the leadership change.", zh: "换帅后法律敞口仍高，以色列政治风险未消散。" },
              why_it_happened: { en: "Coalition collapse ended his tenure without resolving pending cases.", zh: "执政联盟瓦解终结任期，但未了结司法案件。" },
              where_it_leads: { en: "Successor policy on Gaza and Iran remains a regional oil-price swing factor.", zh: "继任者对加沙与伊朗政策仍是地区油价变量。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        {
          id: "p9", category: "macro", source: "上海证券报",
          parts: [
            { type: "seg", text: { en: "The yuan midpoint strengthened to 6.7004 on Dec 25 as the dollar index eased after eight weekly gains.", zh: "美元指数连涨八周后回落，人民币兑美元中间价25日升至6.7004。" },
              what_it_means: { en: "A firmer yuan helps contain imported inflation and supports RMB asset inflows.", zh: "人民币走强有助缓释输入型通胀并吸引人民币资产流入。" },
              why_it_happened: { en: "Chinese officials signalled openness to orderly appreciation and a bigger fiscal push.", zh: "官方表态欢迎有序升值，叠加更积极财政预期。" },
              where_it_leads: { en: "Morgan Stanley cites yuan appreciation as a 2027 tailwind for Chinese equities.", zh: "摩根士丹利将人民币升值列为2027年中国股市支撑因素。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "p10", category: "macro", source: "EC Markets",
          parts: [
            { type: "seg", text: { en: "EUR/USD fell to 1.0666 and GBP/USD to 1.2771 even after the ECB hiked, while USD/JPY held near 161.8.", zh: "欧央行加息后欧元兑美元仍跌至1.0666，英镑1.2771，美元兑日元161.8附近。" },
              what_it_means: { en: "US rate differentials are overpowering individual central bank moves.", zh: "美债利差主导汇市，压过欧日央行单次加息影响。" },
              why_it_happened: { en: "Fed tightening and 10-year yields above 5% kept the dollar bid.", zh: "美联储紧缩与10年期美债收益率高于5%支撑美元。" },
              where_it_leads: { en: "Capital Economics and Citi see USD weakening in 2027 as tightening expectations fade.", zh: "凯投宏观与花旗预计2027年加息预期降温后美元走弱。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] }
    }
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,557.74", change: "-0.72%", up: false, points: [3585,3579,3583,3570,3566,3563,3558] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,310.05", change: "-1.60%", up: false, points: [10490,10470,10455,10430,10400,10360,10310] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,189.33", change: "-2.18%", up: false, points: [2245,2235,2225,2210,2200,2195,2189] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,697.41", change: "+0.46%", up: true, points: [22590,22610,22630,22620,22650,22670,22697] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,430.93", change: "+0.71%", up: true, points: [7378,7390,7396,7405,7418,7425,7431] },
      { name: { en: "Nasdaq 100", zh: "纳斯达克100" }, value: "25,187.15", change: "+0.63%", up: true, points: [25028,25050,25080,25100,25140,25160,25187] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "50,539.15", change: "+0.86%", up: true, points: [50106,50150,50200,50230,50400,50480,50539] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,453.00", change: "+1.1%", up: true, points: [2420,2428,2432,2435,2442,2448,2453] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "60,245.04", change: "-0.61%", up: false, points: [60620,60550,60480,60400,60350,60300,60245] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,246.43", change: "+0.44%", up: true, points: [5218,5225,5230,5223,5235,5240,5246] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "647.10", change: "+0.52%", up: true, points: [643,644,645,644,645,646,647] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "26,305.62", change: "+1.41%", up: true, points: [25940,25980,26050,26020,26150,26250,26306] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,938.00", change: "+0.28%", up: true, points: [10907,10912,10915,10920,10925,10930,10938] }
    ]
  },
  links: [
    { title: { en: "2027 Global Investment Outlook", zh: "2027年全球投资展望" }, desc: { en: "BlackRock Investment Institute on scarcity, abundance and AI adopters", zh: "贝莱德投资研究院：稀缺与充裕间的资产配置与AI应用方" }, link: "https://www.blackrock.com/institutions/en-apac/insights/thought-leadership/global-investment-outlook", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/institutions/en-apac/insights/thought-leadership/global-investment-outlook" },
    { title: { en: "2027 Outlooks", zh: "2027年年度展望" }, desc: { en: "Goldman Sachs Research global macro, equity and AI views", zh: "高盛研究部：全球宏观、股市与AI投资展望" }, link: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks", institution: "Goldman Sachs", has_pdf: false, pdf_url: "" },
    { title: { en: "2027 Global Outlook", zh: "2027年全球展望" }, desc: { en: "JPMorgan Global Research on growth, inflation and rates", zh: "摩根大通全球研究：增长、通胀与利率路径" }, link: "https://www.jpmorgan.com/insights/global-research/outlook", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights/global-research/outlook" },
    { title: { en: "2027 Market Ideas", zh: "2027年市场观点" }, desc: { en: "Morgan Stanley strategy notes on equities and AI capex", zh: "摩根士丹利策略：美股目标、盈利与AI资本开支" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas" },
    { title: { en: "UBS Research Insights", zh: "瑞银研究洞察" }, desc: { en: "Global equity, semiconductor and regional strategy research", zh: "瑞银：全球股票、半导体与区域策略研究" }, link: "https://www.ubs.com/global/en/wealth-management/insights.html", institution: "UBS", has_pdf: true, pdf_url: "https://www.ubs.com/global/en/wealth-management/insights.html" },
    { title: { en: "Deutsche Bank Research", zh: "德意志银行研究" }, desc: { en: "Macro forecasts and cross-asset strategy", zh: "德银：宏观预测与跨资产策略" }, link: "https://www.dbresearch.com/", institution: "Deutsche Bank", has_pdf: false, pdf_url: "" },
    { title: { en: "Citi GPS & Global Insights", zh: "花旗全球洞察" }, desc: { en: "Citi global macro, FX and AI economics research", zh: "花旗：全球宏观、外汇与AI经济研究" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: true, pdf_url: "https://www.citigroup.com/global/insights" },
    { title: { en: "Nomura Global Markets Research", zh: "野村全球市场研究" }, desc: { en: "Asia rates, FX and equity strategy", zh: "野村：亚洲利率、汇率与股票策略" }, link: "https://www.nomuraholdings.com/report/", institution: "Nomura", has_pdf: false, pdf_url: "" },
    { title: { en: "Barclays Research", zh: "巴克莱研究" }, desc: { en: "Fed path, credit and European equity strategy", zh: "巴克莱：美联储路径、信用与欧股策略" }, link: "https://www.barclays.co.uk/investments/insights/", institution: "Barclays", has_pdf: false, pdf_url: "" },
    { title: { en: "Bernstein Insights", zh: "伯恩斯坦洞察" }, desc: { en: "Sector research on semiconductors and AI infrastructure", zh: "伯恩斯坦：半导体与AI基建行业研究" }, link: "https://www.bernstein.com/insights/", institution: "Bernstein", has_pdf: false, pdf_url: "" },
    { title: { en: "PIMCO Insights", zh: "品浩投资洞察" }, desc: { en: "Fixed income and macro outlook for 2027", zh: "PIMCO：2027年固收与宏观展望" }, link: "https://www.pimco.com/us/en/insights/", institution: "PIMCO", has_pdf: true, pdf_url: "https://www.pimco.com/us/en/insights/" },
    { title: { en: "HSBC Global Research", zh: "汇丰全球研究" }, desc: { en: "Asia trade, FX and emerging-market strategy", zh: "汇丰：亚洲贸易、外汇与新兴市场策略" }, link: "https://www.research.hsbc.com/", institution: "HSBC", has_pdf: false, pdf_url: "" },
    { title: { en: "CITIC Securities Research", zh: "中信证券研究" }, desc: { en: "China A-share 2027 strategy and policy analysis", zh: "中信证券：2027年A股策略与政策解读" }, link: "https://www.citics.com/", institution: "中信证券", has_pdf: false, pdf_url: "" },
    { title: { en: "China Securities Journal", zh: "中国证券报" }, desc: { en: "Domestic capital-market reform and regulatory coverage", zh: "中国证券报：资本市场改革与监管动态" }, link: "https://www.cs.com.cn/", institution: "中国证券报", has_pdf: false, pdf_url: "" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "2027 A-Share Strategy", zh: "2027年A股策略" }, source: "中信证券", title: { en: "K-shaped convergence favours PB-ROE", zh: "K型收敛与稳健回报策略" }, view: { en: "Sees 2027 all-A net profit up 9.5% and AI capex slowing, narrowing the K-shaped gap to lift non-AI sectors.", zh: "预计2027年全A归母净利增9.5%，AI投资增速放缓将推动「K型收敛」，非AI板块迎修复。" }, implication: { en: "Build a PB-ROE base in utilities, white goods and logistics; add selective semiconductor equipment.", zh: "以公用事业、白电、物流油运作PB-ROE底仓，精选半导体设备与光模块。" } },
      { id: "mv2", theme: { en: "China Equities", zh: "中国资产" }, source: "高盛", title: { en: "Overweight MSCI China for 2027", zh: "上调MSCI中国至超配" }, view: { en: "Targets MSCI China 85 and CSI 300 4500 by end-2027, assuming 15% and 12% EPS growth.", zh: "预计2027年MSCI中国与沪深300升至85点和4500点，EPS分别增15%和12%，上调至超配。" }, implication: { en: "Position for earnings recovery and valuation re-rating via AI, overseas expansion and anti-involution.", zh: "围绕AI、中企出海与反内卷布局盈利回升与估值修复。" } },
      { id: "mv3", theme: { en: "US Equities", zh: "美股策略" }, source: "摩根士丹利", title: { en: "Bull market restart, S&P 8700", zh: "调整结束，标普看8700点" }, view: { en: "Mike Wilson calls the June–December correction over and targets 8,700 for S&P 500 by end-2027, with 14% EPS growth.", zh: "威尔逊认为调整已结束，预计2027年底标普500升至8700点，EPS增长14%。" }, implication: { en: "Add quality cyclicals, especially AI and semiconductors; Fed hawkishness is near its peak.", zh: "增配优质周期股，重点AI与半导体；美联储鹰派立场接近见顶。" } },
      { id: "mv4", theme: { en: "China Barbell", zh: "杠铃配置" }, source: "摩根大通", title: { en: "CSI 300 base target 4,800", zh: "沪深300基准目标4800点" }, view: { en: "Sets 2027 CSI 300 base/bull/bear targets at 4,800/5,600/3,500, driven by earnings and mild P/E repair.", zh: "设定沪深300明年基准、乐观、悲观目标4800、5600、3500点，盈利驱动并伴随估值温和修复。" }, implication: { en: "Run a barbell: domestic AI supply chain and healthcare innovation versus high-dividend defensives.", zh: "一端配国内AI供应链与创新药，另一端配高股息，半导体设备为优选。" } },
      { id: "mv5", theme: { en: "Global Macro", zh: "全球宏观" }, source: "贝莱德", title: { en: "Bouncing between scarcity and abundance", zh: "在稀缺与充裕间摇摆" }, view: { en: "Sees US growth cooling to ~2% in 2027 with inflation below 3% but above 2%, and less Fed tightening than priced.", zh: "预计2027年美国增速放缓至约2%，通胀低于3%但高于2%，美联储加息空间小于市场定价。" }, implication: { en: "Overweight US equities via AI adopters, favour short-term Treasuries, underweight euro-area sovereigns.", zh: "超配美股并转向AI应用方，偏好短期美债，低配欧元区国债。" } },
      { id: "mv6", theme: { en: "China Policy", zh: "政策与稳市" }, source: "中金公司", title: { en: "Stability mechanism strengthens the floor", zh: "稳市机制强化偏底部支撑" }, view: { en: "High-level meetings repeatedly stress market stabilisation, reinforcing the A-share bottom and a gradual policy pivot.", zh: "高规格会议连续强调稳市建设，强化A股偏底部支撑，宏观政策总量温和扩张更重提效。" }, implication: { en: "Focus on new infrastructure, tech growth and domestic-demand recovery; stay constructive on mid-term.", zh: "中期不必悲观，关注新型基础设施、科技成长与内需修复三条线索。" } },
      { id: "mv7", theme: { en: "Market Rhythm", zh: "市场节奏" }, source: "广发证券", title: { en: "Dumbbell into a spring rally", zh: "哑铃配置博弈春季躁动" }, view: { en: "Expects a year-end volume trough and a spring rally, with 2027 priced as a dividend-plus-theme barbell.", zh: "认为地量意味抛压收敛，跨年与春季躁动可期，基准配置为「红利+主题」哑铃。" }, implication: { en: "Use cyclicals and dividends as ballast; tilt growth to domestic substitution, embodied AI and biotech.", zh: "以周期红利压舱，成长端关注国产替代、具身智能与创新药。" } },
      { id: "mv8", theme: { en: "Fed Path", zh: "美联储路径" }, source: "巴克莱", title: { en: "No Santa Claus put from the Fed", zh: "年末不会有美联储看跌期权" }, view: { en: "Maintains 25bp hikes in January and March 2027, estimating tighter financial conditions cut GDP by 60–65bp.", zh: "维持2027年1月、3月各加息25基点预期，并测算金融条件收紧拖累未来四个季度GDP约60–65基点。" }, implication: { en: "Keep duration short and avoid betting on an early policy pivot.", zh: "维持短久期，勿押注政策提前转向宽松。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "Memory", zh: "存储" }, source: "摩根大通", title: { en: "Overweight memory through the peak", zh: "维持存储增持，价格2027上半年见顶" }, view: { en: "Sees contract prices peaking in H1 2027, HBM ASP +96% in 2027 and +15% in 2028, and $1.5tn FCF at five makers.", zh: "预计合约价2027上半年见顶，HBM均价2027年涨96%、2028年再涨15%，五大厂累计自由现金流1.5万亿美元。" }, implication: { en: "Prefer HBM over conventional DRAM and NAND; top picks SK Hynix, Samsung, Kioxia.", zh: "子行业偏好HBM优于DRAM与NAND，亚洲首选SK海力士、三星与铠俠。" } },
      { id: "iv2", theme: { en: "DRAM", zh: "DRAM与服务器" }, source: "高盛", title: { en: "Server DRAM demand +32% in 2027", zh: "服务器DRAM需求增32%" }, view: { en: "Forecasts 2027 server DRAM demand +32% versus smartphone +8% and PC -2%; Micron Buy at $1,100.", zh: "预计2027年服务器DRAM需求增32%，手机增8%、PC萎缩2%；维持美光买入及1100美元目标价。" }, implication: { en: "Use pullbacks in memory to position for AI data-centre demand, not consumer electronics.", zh: "借存储回调布局AI数据中心需求，回避消费电子敞口。" } },
      { id: "iv3", theme: { en: "Memory Valuation", zh: "存储估值" }, source: "摩根士丹利", title: { en: "Micron target $1,000, tightness lasts 2–3 years", zh: "美光目标1000美元，紧张再延续两三年" }, view: { en: "Cut Micron target from $1,080 to $1,000 on multiple compression but kept Overweight and $40 cross-cycle EPS.", zh: "因估值收缩下调美光目标价至1000美元，维持增持与40美元跨周期EPS，称供需紧张或再持续两三年。" }, implication: { en: "Sub-4x forward P/E prices in a cycle top that has not yet arrived.", zh: "不足4倍前瞻市盈率已过度计入周期见顶，估值仍有修复空间。" } },
      { id: "iv4", theme: { en: "AI Infrastructure", zh: "AI算力与电力" }, source: "瑞银资管", title: { en: "Power is the new AI bottleneck", zh: "电力成AI新瓶颈" }, view: { en: "Favours North American data centres, gas, renewables and utilities; stays neutral on European data centres.", zh: "看好北美数据中心、火电、可再生能源及公用事业，对欧洲数据中心中性，因审批与电网接入受限。" }, implication: { en: "Play AI via power and utilities where grid access is faster, not just chipmakers.", zh: "通过电网接入更快的电力与公用事业参与AI，而非仅限芯片。" } },
      { id: "iv5", theme: { en: "Domestic Compute", zh: "国产算力" }, source: "华金证券", title: { en: "Self-reliance and AI security lead TMT", zh: "国产算力与AI安全领跑TMT" }, view: { en: "Central economic work conference's tech-self-reliance and data-security push benefits domestic compute and semiconductors.", zh: "中央经济工作会议强调科技自立自强与数据安全，直接利好国产算力、半导体、6G与AI安全。" }, implication: { en: "Favour domestic compute infrastructure and AI security names over export-exposed hardware.", zh: "配置国产算力基础设施与AI安全，规避出口敞口高的硬件。" } },
      { id: "iv6", theme: { en: "New Infrastructure", zh: "新基建与应用" }, source: "广发证券", title: { en: "AI adoption plus the 'Six Networks'", zh: "AI应用与「六张网」新基建" }, view: { en: "Liu Chenming's team highlights AI applications, domestic substitution and ultra-high-voltage or compute networks.", zh: "刘晨明团队建议重视AI应用与国产替代，并关注特高压电网、算力网等「六张网」新基建。" }, implication: { en: "Rotate from AI capex to application monetisation and grid/compute buildout.", zh: "从算力资本开支转向应用商业化兑现与电网算力网建设。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Global markets close 2026 with tightening still in force: the Fed hiked to 4.00%–4.25%, the ECB to 2.75% and the BOJ to 1.50%. December's PCE at 3.8% leaves an 85% market probability of a January Fed hike.", zh: "2026年收官之际全球仍在加息：美联储至4.00%–4.25%，欧央行2.75%，日央行1.50%。11月PCE达3.8%，市场预期1月再加息概率85%。" },
      { en: "The S&P 500's 7.8% rebound put it 99 points from a fourth straight double-digit year, yet chip stocks fell 4.4% on the export-control bill. Next week brings $183 billion of Treasury auctions and the Fed's December minutes.", zh: "标普反弹7.8%距连续四年两位数涨幅仅差99点，但芯片股受出口管制法案拖累周跌4.4%。下周聚焦1830亿美元国债拍卖与美联储纪要。" },
      { en: "In China, the PBOC and CSRC pledged fuller stabilisation tools after a 0.72% drop in the Shanghai Composite, while foreign banks set 2027 CSI 300 targets of 4,500–4,800. Barbell allocations remain the consensus.", zh: "沪指跌0.72%后央行与证监会强化稳市工具；外资投行给出沪深300明年4500至4800点目标，杠铃配置仍是共识。" }
    ]
  }
};
