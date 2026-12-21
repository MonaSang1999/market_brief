const BRIEF_DATA = {
  date: { en: "December 21, 2026", zh: "2026年12月21日" },
  headline: { en: "Global central banks tighten in unison as AI shares rebound; Beijing pledges to stabilize equities", zh: "全球央行同步收紧，AI股强劲反弹；北京誓言稳市" },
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
        investment_advice: { en: "Overweight quality dividend and state-linked names as the policy put caps downside.", zh: "稳市政策托底，逢低配置优质红利与国央企标的。" },
        parts: [
          { type: "seg", text: { en: "Central financial and regulatory authorities pledged to deploy the national team and Central Huijin as a quasi-stabilization fund.", zh: "中央财办与证监会表态发挥国家队及中央汇金类平准基金作用，关键时刻果断出手。" }, what_it_means: { en: "An explicit policy put now backs the index around 3,600.", zh: "3600点上方形成明确政策底，指数下行空间受限。" }, why_it_happened: { en: "External AI-chain volatility and a year-end unlock peak raised pressure.", zh: "海外AI融资链波动叠加年末解禁高峰，监管层主动稳定预期。" }, where_it_leads: { en: "ETF inflows should keep a floor under large caps into 2027.", zh: "稳市ETF资金料持续托底大盘蓝筹至跨年。" } },
          { type: "seg", text: { en: "Social Security Fund said it will act as long-term patient capital and optimize asset allocation.", zh: "社保基金会称将发挥长期资本、耐心资本功能，统筹优化资产布局。" }, what_it_means: { en: "Long-horizon money is being positioned to absorb short-term selling.", zh: "长线资金入场有助于对冲短期抛压。" }, why_it_happened: { en: "Authorities want to shift the investor base toward stable holdings.", zh: "管理层推动中长期资金长周期考核，改善投资者结构。" }, where_it_leads: { en: "Dividend and quality names stand to benefit first.", zh: "红利与优质资产有望率先受益。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn2", category: "capital_market", source: "证券时报",
        investment_advice: { en: "Bank and insurer capital raises are dilutive near term but strengthen balance sheets; accumulate on weakness.", zh: "银行保险定增短期摊薄但夯实资本，回调可介入。" },
        parts: [
          { type: "seg", text: { en: "China approved a 300 billion yuan special treasury injection to recapitalize major state banks and insurers.", zh: "3000亿元特别国债获批注资国有大行及保险巨头，补充核心一级资本。" }, what_it_means: { en: "Stronger capital buffers raise lending capacity and risk resilience.", zh: "资本实力增强提升信贷投放与风险抵御能力。" }, why_it_happened: { en: "Regulators are using multiple channels to shore up financial institutions.", zh: "监管层多渠道补充金融机构资本，增强服务实体能力。" }, where_it_leads: { en: "Bank stocks may see a re-rating on improved confidence.", zh: "银行板块信心改善，估值有望修复。" } },
          { type: "seg", text: { en: "Major state lenders and insurers won approval for private placements on the same day.", zh: "国有大行与保险巨头同日获批定增，引发市场对金融板块关注。" }, what_it_means: { en: "Coordinated recapitalization signals policy intent, not isolated action.", zh: "同步注资体现政策意图而非孤立事件。" }, why_it_happened: { en: "Banks face margin pressure and need capital amid slower growth.", zh: "息差承压与增长放缓下银行资本需求上升。" }, where_it_leads: { en: "Watch for further capital tools targeting smaller lenders.", zh: "后续或出台针对中小银行的补充资本工具。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn3", category: "capital_market", source: "华尔街见闻",
        investment_advice: { en: "Favor ETF-heavy large caps; avoid chasing small-cap momentum into the unlock window.", zh: "偏向ETF权重蓝筹，解禁窗口勿追高小盘题材。" },
        parts: [
          { type: "seg", text: { en: "CSI 300 and STAR 50 ETFs saw heavy late-session volume as stabilization funds kept buying.", zh: "沪深300与科创50ETF尾盘显著放量，稳市资金持续入场托底。" }, what_it_means: { en: "Passive flows are the marginal buyer in a weak tape.", zh: "被动资金成为弱势市场中的边际买盘。" }, why_it_happened: { en: "Authorities leaned on ETFs to counter index-level selling.", zh: "监管层借助ETF工具对冲指数级抛压。" }, where_it_leads: { en: "ETF-driven support may persist into the new year.", zh: "ETF托底格局或延续至新年。" } },
          { type: "seg", text: { en: "Margin balance slipped to about 2.23 trillion yuan while turnover stayed near 1.35 trillion.", zh: "两融余额回落至约2.23万亿元，成交额维持1.35万亿元附近。" }, what_it_means: { en: "Leveraged appetite is cooling even as state money steps in.", zh: "杠杆资金退潮，与国家队买入形成对冲。" }, why_it_happened: { en: "Investors turned cautious after a 13-session rebound.", zh: "连续13日反弹后投资者趋于谨慎。" }, where_it_leads: { en: "Range-bound trade with fast rotation is the base case.", zh: "震荡与快速轮动仍是基准情形。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn4", category: "stock", source: "财联社",
        investment_advice: { en: "Telecom and AI application names lead; prefer those with verified earnings over pure themes.", zh: "通信与AI应用领涨，优选业绩兑现标的，回避纯题材。" },
        parts: [
          { type: "seg", text: { en: "Telecom stocks topped Shenwan sectors, gaining 2.69 percent on December 16.", zh: "12月16日通信板块涨2.69%，居申万一级行业首位。" }, what_it_means: { en: "Capital is rotating back into AI-linked infrastructure.", zh: "资金重新流向AI相关基础设施主线。" }, why_it_happened: { en: "Renewed AI optimism on global chips lifted domestic optical and network names.", zh: "全球芯片AI情绪回暖带动国内光通信与网络股。" }, where_it_leads: { en: "AI applications and domestic substitution remain the December theme.", zh: "AI应用与国产替代仍是12月主线。" } },
          { type: "seg", text: { en: "Power equipment and utility stocks rallied, with several thermal power names hitting daily limits.", zh: "电力设备与公用事业走强，多只热电股涨停。" }, what_it_means: { en: "Defensive, cash-generative sectors are attracting cross-year flows.", zh: "防御型现金流板块吸引跨年配置资金。" }, why_it_happened: { en: "Stable dividends and policy support for the grid lifted the group.", zh: "稳定分红与电网政策支撑板块表现。" }, where_it_leads: { en: "Dividend-plus-theme barbell is gaining traction.", zh: "红利加主题的哑铃配置获认同。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn5", category: "stock", source: "界面新闻",
        investment_advice: { en: "Fintech ETFs are momentum trades; size positions tightly given policy-driven spikes.", zh: "金融科技ETF为动量交易，政策驱动波动大，控制仓位。" },
        parts: [
          { type: "seg", text: { en: "Fintech-themed ETFs rallied broadly as November A-share new accounts rebounded to 2.01 million.", zh: "11月A股新开户回升至201万户，金融科技主题ETF集体走强。" }, what_it_means: { en: "Retail participation is recovering at the margin.", zh: "散户参与度边际回升。" }, why_it_happened: { en: "PBOC pledged better financing support for AI firms and their financial use.", zh: "央行提出完善AI企业融资支持及金融领域有序应用。" }, where_it_leads: { en: "Broker and financial IT names may see incremental flows.", zh: "券商与金融IT或迎增量资金。" } },
          { type: "seg", text: { en: "Robot concept stocks were active, with several names hitting upper price limits.", zh: "机器人概念活跃，多只个股涨停。" }, what_it_means: { en: "Thematic risk appetite survives despite weak index action.", zh: "指数疲弱下题材风险偏好仍在。" }, why_it_happened: { en: "Policy backing for advanced manufacturing and AI hardware kept themes alive.", zh: "智能制造与AI硬件政策支撑题材热度。" }, where_it_leads: { en: "Expect high volatility and short holding cycles.", zh: "题材股波动高，持股周期料缩短。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn6", category: "stock", source: "证券时报",
        investment_advice: { en: "Select quality exporters and state champions; avoid heavily indebted cyclical laggards.", zh: "优选优质出口龙头与国央企，回避高负债落后周期股。" },
        parts: [
          { type: "seg", text: { en: "Auto and construction machinery names rose as the market sought policy beneficiaries.", zh: "汽车与工程机械板块走强，资金寻找政策受益方向。" }, what_it_means: { en: "Cyclical leaders are being priced for a policy-assisted recovery.", zh: "周期龙头计入政策助力复苏预期。" }, why_it_happened: { en: "A more proactive 2027 fiscal stance lifted infrastructure and equipment demand hopes.", zh: "2027年积极财政定调提振基建与设备需求预期。" }, where_it_leads: { en: "Earnings verification will decide whether the rally holds.", zh: "业绩验证将决定涨势持续性。" } },
          { type: "seg", text: { en: "Consumer and retail sectors lagged, with beauty care down nearly 3 percent.", zh: "消费零售板块落后，美容护理跌近3%。" }, what_it_means: { en: "Weak domestic demand keeps a lid on consumer multiples.", zh: "内需疲弱压制消费板块估值。" }, why_it_happened: { en: "Soft confidence and a rotation toward policy themes drained consumer flows.", zh: "信心偏弱与资金转向政策题材令消费承压。" }, where_it_leads: { en: "Consumers need a clear stimulus catalyst to re-rate.", zh: "消费股需明确刺激催化方能重估。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn7", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "The PBOC injected 900 billion yuan via reverse repos on December 15, a net withdrawal of 100 billion.", zh: "央行12月15日开展9000亿元逆回购，因到期实现净回笼1000亿元。" }, what_it_means: { en: "Liquidity management is precise, not indiscriminately loose.", zh: "流动性调控精准，并非大水漫灌。" }, why_it_happened: { en: "The central bank covered year-end cash needs while preventing idle capital.", zh: "央行既覆盖跨年备付又避免资金空转。" }, where_it_leads: { en: "Policy stays on a total-prudent, structurally targeted path.", zh: "政策延续总量审慎、结构发力路径。" } },
          { type: "seg", text: { en: "The economy grew in a resilient but uneven way, with production stronger than domestic demand.", zh: "经济运行韧性与分化并存，生产强于内需。" }, what_it_means: { en: "Supply-side strength is not yet matched by consumption.", zh: "供给端强劲尚未传导至消费端。" }, why_it_happened: { en: "Property weakness and cautious households continue to weigh.", zh: "地产疲弱与居民谨慎仍形成拖累。" }, where_it_leads: { en: "More demand-side support is likely in 2027.", zh: "2027年料加码需求端支持。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn8", category: "macro", source: "财新网",
        parts: [
          { type: "seg", text: { en: "The Shanghai Composite held near 3,620 points, ending a choppy week roughly flat.", zh: "上证指数坚守3620点附近，震荡一周基本收平。" }, what_it_means: { en: "Index stability masks sharp sector rotation underneath.", zh: "指数平稳掩盖板块剧烈轮动。" }, why_it_happened: { en: "Stabilization buying offset profit-taking and weak turnover.", zh: "稳市买入抵消获利了结与成交低迷。" }, where_it_leads: { en: "A directional break still looks more likely to the upside.", zh: "方向性突破更可能向上。" } },
          { type: "seg", text: { en: "Turnover contracted to about 1.35 trillion yuan as year-end caution deepened.", zh: "成交额缩量至约1.35万亿元，年末谨慎情绪升温。" }, what_it_means: { en: "Risk appetite is capped without a fresh catalyst.", zh: "缺乏新催化下风险偏好受限。" }, why_it_happened: { en: "Institutions are locking in gains ahead of the annual close.", zh: "机构年末锁定收益。" }, where_it_leads: { en: "Volume is the key signal to watch in early January.", zh: "成交量是1月初关键观察信号。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn9", category: "macro", source: "新华社",
        parts: [
          { type: "seg", text: { en: "Beijing signaled a more proactive and effective fiscal policy for 2027 after its annual economic meeting.", zh: "中央经济工作会议后，财政部明确2027年实施更加积极有效的财政政策。" }, what_it_means: { en: "Fiscal expansion will lead the 2027 policy mix.", zh: "财政扩张将主导2027年政策组合。" }, why_it_happened: { en: "Weak demand and deflationary pressure call for stronger support.", zh: "需求疲弱与通缩压力需要更强支持。" }, where_it_leads: { en: "Infrastructure and consumption are likely focus areas.", zh: "基建与消费或成发力重点。" } },
          { type: "seg", text: { en: "The central government pledged to improve the market stabilization mechanism for the first time.", zh: "中央首次提出完善资本市场稳市机制。" }, what_it_means: { en: "Market stability is now an explicit policy objective.", zh: "稳市上升为明确政策目标。" }, why_it_happened: { en: "Officials want to shield the economy from external shocks.", zh: "管理层希望隔离外部冲击。" }, where_it_leads: { en: "Expect more structural market tools in 2027.", zh: "2027年料出台更多结构性稳市工具。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn10", category: "policy", source: "新华社",
        parts: [
          { type: "seg", text: { en: "Top financial and securities regulators mentioned the capital market three times in one week.", zh: "中央财办及证监会一周内三次点名资本市场。" }, what_it_means: { en: "Policy attention on equities is unusually high.", zh: "政策层对股市关注度罕见集中。" }, why_it_happened: { en: "The State Council held a dedicated session on capital markets.", zh: "国务院常务会议专题研究资本市场工作。" }, where_it_leads: { en: "Follow-through measures should arrive in coming weeks.", zh: "后续配套措施料陆续落地。" } },
          { type: "seg", text: { en: "Regulators promised stronger counter-cyclical control over IPOs, refinancing and margin trading.", zh: "监管承诺加强IPO、再融资与两融的逆周期调节。" }, what_it_means: { en: "Supply-side tightening can support market prices.", zh: "供给端调控有助于支撑市场。" }, why_it_happened: { en: "Officials aim to balance financing with investor returns.", zh: "管理层平衡融资功能与投资者回报。" }, where_it_leads: { en: "A slower IPO pipeline is the likely first step.", zh: "IPO节奏放缓可能是第一步。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn11", category: "policy", source: "证券时报",
        parts: [
          { type: "seg", text: { en: "CSRC chair Wu Qing held a symposium with listed firms and brokers to gather policy input.", zh: "证监会主席吴清召开座谈会，听取上市公司与机构意见。" }, what_it_means: { en: "Regulators are signaling a consultative, stabilizing stance.", zh: "监管释放温和稳市姿态。" }, why_it_happened: { en: "Authorities want credible input before drafting 2027 market reforms.", zh: "管理层在制定明年改革前广泛听取意见。" }, where_it_leads: { en: "Reforms may target long-term capital and M&A rules.", zh: "改革或聚焦长期资金与并购重组。" } },
          { type: "seg", text: { en: "The CSRC pledged to punish market rumors and improve disclosure and dividend rules.", zh: "证监会表态治理市场小作文，强化分红回购与信息披露。" }, what_it_means: { en: "Cleaner information should reduce sentiment-driven swings.", zh: "信息环境改善有助降低情绪波动。" }, why_it_happened: { en: "Rumors have repeatedly destabilized thin markets.", zh: "谣言多次扰动脆弱市场。" }, where_it_leads: { en: "Compliance and governance standards will tighten.", zh: "合规与治理标准将趋严。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn12", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "China proposed curbs on exports of 40 AI, biotech and solar technologies.", zh: "商务部就修订技术出口目录征求意见，涉AI、生物医药、光伏40项技术。" }, what_it_means: { en: "Strategic technologies are being protected more tightly.", zh: "战略技术保护力度加大。" }, why_it_happened: { en: "National security concerns rose amid tech rivalry with the US.", zh: "中美科技竞争加剧推升国家安全考量。" }, where_it_leads: { en: "Domestic leaders may gain a longer competitive moat.", zh: "国内龙头技术壁垒有望加固。" } },
          { type: "seg", text: { en: "Open-sourced and published technologies would be excluded from the proposed controls.", zh: "已开源及论文发表的技术不纳入拟议管理范围。" }, what_it_means: { en: "The rule targets sensitive know-how, not open research.", zh: "规则针对敏感技术，非开放研究。" }, why_it_happened: { en: "Officials balanced security with innovation incentives.", zh: "管理层权衡安全与创新激励。" }, where_it_leads: { en: "Firms may speed patenting of core processes.", zh: "企业或加快核心技术专利化。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      {
        id: "as1", category: "capital_market", source: "彭博社",
        parts: [
          { type: "seg", text: { en: "Foreign investors dumped 5.7 trillion won of KOSPI shares in one week, pushing year-to-date net sales to a record 261.6 trillion.", zh: "外资一周净卖出5.7万亿韩元韩股，年内净卖出达创纪录的261.6万亿韩元。" }, what_it_means: { en: "Local equities remain structurally unwanted despite a rebound.", zh: "韩股反弹难改外资结构性减配。" }, why_it_happened: { en: "AI-chip jitters and a strengthening dollar drove de-risking.", zh: "AI芯片担忧与美元走强推动去风险。" }, where_it_leads: { en: "Won weakness and foreign outflows may persist.", zh: "韩元贬值与外资流出或延续。" } },
          { type: "seg", text: { en: "Korean bonds told a different story, with foreigners net buying about 750 billion won of listed debt.", zh: "韩债表现分化，外资一周净买入约7500亿韩元上市债券。" }, what_it_means: { en: "Investors prefer fixed income over equities in Korea.", zh: "资金在韩国偏好固收而非股票。" }, why_it_happened: { en: "A three-year yield near an eight-month low offered carry appeal.", zh: "三年期收益率近八个月低位提供吸引力。" }, where_it_leads: { en: "Bond demand may outlast equity inflows.", zh: "债市需求或比股市更持久。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as2", category: "capital_market", source: "路透社",
        parts: [
          { type: "seg", text: { en: "Hong Kong's Hang Seng rose 0.6 percent to around 22,000, escaping the week's regional selling.", zh: "恒生指数涨0.6%至约22000点，躲过区域抛售。" }, what_it_means: { en: "Hong Kong is stabilizing after a volatile stretch.", zh: "港股在剧烈波动后企稳。" }, why_it_happened: { en: "Mainland policy support and cheap valuations drew dip buyers.", zh: "内地政策支撑与低估值吸引抄底资金。" }, where_it_leads: { en: "A sustained recovery needs earnings and flow confirmation.", zh: "持续反弹需业绩与资金面确认。" } },
          { type: "seg", text: { en: "Taiwan's TAIEX climbed 4.4 percent over the week, tracking the global AI rebound.", zh: "台湾加权指数周涨4.4%，跟随全球AI反弹。" }, what_it_means: { en: "Tech-heavy markets remain the highest-beta AI play.", zh: "科技权重市场仍是AI高贝塔标的。" }, why_it_happened: { en: "A strong US chip session lifted semiconductor supply chains.", zh: "美股芯片强势带动半导体供应链。" }, where_it_leads: { en: "Expect outsized swings in both directions.", zh: "料出现双向大幅波动。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as3", category: "capital_market", source: "朝日新闻",
        parts: [
          { type: "seg", text: { en: "Japan's Nikkei gained 5.1 percent over the week, recapturing the 60,000 level on AI buying.", zh: "日经225周涨5.1%，在AI买盘下重返60000点。" }, what_it_means: { en: "Japanese equities shrugged off a historic rate hike.", zh: "日股消化了历史性加息影响。" }, why_it_happened: { en: "A robust tankan survey and cheap yen supported exporters.", zh: "短观调查稳健与日元偏低支撑出口股。" }, where_it_leads: { en: "Further BOJ moves are the main near-term risk.", zh: "日本央行进一步加息是主要短期风险。" } },
          { type: "seg", text: { en: "Australia's S&P/ASX 200 added 0.7 percent to about 8,788, in step with global risk appetite.", zh: "澳洲ASX200涨0.7%至约8788点，跟随全球风险偏好。" }, what_it_means: { en: "Commodity-linked markets held up as oil and metals firmed.", zh: "油价与金属走强支撑资源相关市场。" }, why_it_happened: { en: "Higher commodity prices offset local rate worries.", zh: "商品价格上涨抵消本地利率担忧。" }, where_it_leads: { en: "Resource names stay the key driver.", zh: "资源股仍是核心驱动。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as4", category: "stock", source: "MoneyDJ",
        parts: [
          { type: "seg", text: { en: "Nikkei heavyweights Advantest and SoftBank Group led the index back above 60,000.", zh: "权重股爱德万测试与软银领涨，带动日经重返60000点。" }, what_it_means: { en: "AI and semiconductor demand still drives Japan's index.", zh: "AI与半导体需求仍主导日股。" }, why_it_happened: { en: "A US chip rally and pre-positioning ahead of BOJ lifted the group.", zh: "美股芯片上涨与央行会前布局提振相关个股。" }, where_it_leads: { en: "Concentration risk remains high in the Nikkei.", zh: "日经指数集中度风险仍高。" } },
          { type: "seg", text: { en: "Fast Retailing, Nintendo and Fanuc also advanced as buying broadened beyond chips.", zh: "迅销、任天堂与发那科同步上涨，买盘扩散至芯片之外。" }, what_it_means: { en: "The rally has begun to broaden across sectors.", zh: "涨势开始向更多板块扩散。" }, why_it_happened: { en: "A weaker yen boosted exporters and corporate reform stories.", zh: "日元走弱利好出口商与公司治理改革题材。" }, where_it_leads: { en: "Breadth improvement would make the move more durable.", zh: "市场宽度改善将提升涨势持续性。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as5", category: "stock", source: "MoneyDJ",
        parts: [
          { type: "seg", text: { en: "Korean autos and shipbuilders rallied as semiconductor momentum faded, with HD Hyundai Heavy up over 6 percent.", zh: "半导体动能减弱，韩国汽车造船股走强，HD现代重工涨逾6%。" }, what_it_means: { en: "Capital rotated from chips into cyclical industrials.", zh: "资金从芯片转向周期性工业股。" }, why_it_happened: { en: "Micron's guidance disappointed, cooling memory-chip enthusiasm.", zh: "美光财测不及预期，存储芯片热情降温。" }, where_it_leads: { en: "Sector leadership looks more balanced for now.", zh: "板块 leadership 短期更趋均衡。" } },
          { type: "seg", text: { en: "Samsung Electronics slipped 0.5 percent and SK Hynix was roughly flat after the memory guidance miss.", zh: "三星电子跌0.5%，SK海力士在存储指引不及预期后基本持平。" }, what_it_means: { en: "Memory names are pricing in a slower earnings ramp.", zh: "存储股计入盈利增速放缓预期。" }, why_it_happened: { en: "Investors questioned the pace of AI memory demand.", zh: "投资者质疑AI存储需求节奏。" }, where_it_leads: { en: "HBM4 order wins are the next catalyst.", zh: "HBM4订单是下一催化剂。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as6", category: "stock", source: "界面新闻",
        parts: [
          { type: "seg", text: { en: "SK Hynix unveiled a next-generation HBM design optimized for different AI services at IEDM.", zh: "SK海力士在IEDM发布面向不同AI服务优化的下一代HBM设计。" }, what_it_means: { en: "Memory makers are tailoring products to AI workloads.", zh: "存储厂商正为AI负载定制产品。" }, why_it_happened: { en: "Response-time and energy-efficiency demands are rising.", zh: "响应速度与能效要求上升。" }, where_it_leads: { en: "AOS-based 3D DRAM could lift energy efficiency up to 22 percent.", zh: "氧化物半导体3D DRAM能效最高提升22%。" } },
          { type: "seg", text: { en: "NAVER and Nvidia announced an initial 55-megawatt sovereign AI build in Korea.", zh: "NAVER与英伟达宣布在韩国部署首期55兆瓦主权AI基础设施。" }, what_it_means: { en: "Sovereign AI is becoming a real capex driver in Asia.", zh: "主权AI成为亚洲真实资本开支驱动力。" }, why_it_happened: { en: "Governments want domestic compute capacity and data control.", zh: "各国政府追求本土算力与数据主权。" }, where_it_leads: { en: "More Asian sovereign AI deals are likely.", zh: "亚洲主权AI项目料增多。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as7", category: "macro", source: "路透社",
        parts: [
          { type: "seg", text: { en: "Japan's quarterly tankan survey showed business sentiment improving, underpinning the Nikkei.", zh: "日本季度短观调查显示商业情绪改善，支撑日股。" }, what_it_means: { en: "Corporate Japan remains confident despite tightening.", zh: "尽管政策收紧，日本企业信心仍强。" }, why_it_happened: { en: "A weak yen and solid external demand boosted manufacturers.", zh: "弱日元与稳健外需提振制造业。" }, where_it_leads: { en: "Confidence supports further BOJ normalization.", zh: "企业信心支持央行继续政策正常化。" } },
          { type: "seg", text: { en: "The yen weakened past 160 per dollar and briefly to 161 even after the BOJ raised rates.", zh: "日元跌破160并一度触及161，即便央行已加息。" }, what_it_means: { en: "Rate hikes alone are not reversing yen weakness.", zh: "单靠加息难以扭转日元弱势。" }, why_it_happened: { en: "A wide US-Japan yield gap keeps carry trades attractive.", zh: "美日利差高企维持套息交易吸引力。" }, where_it_leads: { en: "Intervention risk is rising around 160.", zh: "160关口附近干预风险上升。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as8", category: "macro", source: "Aju Press",
        parts: [
          { type: "seg", text: { en: "The Korean won weakened 10.4 won to 1,338 per dollar as the dollar index climbed to 106.", zh: "韩元贬值10.4韩元至1338兑1美元，美元指数升至106。" }, what_it_means: { en: "Asian currencies are under broad dollar pressure.", zh: "亚洲货币普遍承压于强美元。" }, why_it_happened: { en: "Fed hikes and higher US yields widened rate differentials.", zh: "美联储加息与美债收益率上行扩大利差。" }, where_it_leads: { en: "Import inflation is a growing policy concern.", zh: "输入型通胀成为政策隐忧。" } },
          { type: "seg", text: { en: "Korean three-year bond yields touched an eight-month low before the week's close.", zh: "韩国三年期国债收益率本周触及八个月低位。" }, what_it_means: { en: "Growth worries are offsetting external rate pressure.", zh: "增长担忧抵消外部利率压力。" }, why_it_happened: { en: "A slowing economy and weak exports pulled yields lower.", zh: "经济放缓与出口疲弱压低收益率。" }, where_it_leads: { en: "Policy easing expectations may build in 2027.", zh: "2027年宽松预期或升温。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as9", category: "macro", source: "货币与银行杂志",
        parts: [
          { type: "seg", text: { en: "Most Asian markets rose, with Japan leading, but China and Hong Kong lagged on growth worries.", zh: "亚洲多数市场上涨，日本领涨，中港市场受增长担忧拖累。" }, what_it_means: { en: "The region is split between AI optimism and China caution.", zh: "区域分化于AI乐观与中国谨慎之间。" }, why_it_happened: { en: "WeakChinese consumption and chip demand concerns weighed.", zh: "中国消费疲弱与芯片需求担忧形成拖累。" }, where_it_leads: { en: "Divergence is likely to persist into year-end.", zh: "分化料延续至年末。" } },
          { type: "seg", text: { en: "India's Sensex gained 0.3 percent and Singapore's Strait Times added 0.4 percent.", zh: "印度Sensex涨0.3%，新加坡海峡时报涨0.4%。" }, what_it_means: { en: "ASEAN and Indian markets offered steady, if modest, returns.", zh: "东盟与印度市场提供温和稳健回报。" }, why_it_happened: { en: "Domestic demand stories insulated them from global tech swings.", zh: "内需题材使其免受全球科技波动冲击。" }, where_it_leads: { en: "They remain relative safe havens in the region.", zh: "仍是区域内相对避风港。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as10", category: "policy", source: "共同社",
        parts: [
          { type: "seg", text: { en: "The Bank of Japan raised its policy rate to 1.5 percent, a 31-year high and its third hike this year.", zh: "日本央行加息至1.5%，创31年高位，为年内第三次加息。" }, what_it_means: { en: "Japan is firmly exiting its ultra-loose era.", zh: "日本坚定退出超宽松时代。" }, why_it_happened: { en: "Persistent yen weakness and imported inflation forced the BOJ's hand.", zh: "日元持续贬值与输入型通胀迫使央行行动。" }, where_it_leads: { en: "Markets expect further hikes in 2027.", zh: "市场预期2027年继续加息。" } },
          { type: "seg", text: { en: "The BOJ signaled it is prepared to keep raising rates to contain yen-driven price pressure.", zh: "央行释放准备继续加息以遏制日元推动的价格压力信号。" }, what_it_means: { en: "Policy normalization is now a multi-year process.", zh: "政策正常化成为多年进程。" }, why_it_happened: { en: "Core inflation stayed above the 2 percent target.", zh: "核心通胀持续高于2%目标。" }, where_it_leads: { en: "Banks and insurers may benefit from steeper yields.", zh: "银行与保险或受益于收益率上行。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as11", category: "policy", source: "路透社",
        parts: [
          { type: "seg", text: { en: "Japan's government and central bank diverged, with fiscal stimulus clashing with monetary tightening.", zh: "日本政府与央行立场分化，财政刺激与货币收紧相抵。" }, what_it_means: { en: "Policy mix is mixed, blunting the impact of rate hikes.", zh: "政策组合相互抵消，削弱加息效果。" }, why_it_happened: { en: "Political pressure to support growth persists before elections.", zh: "选举前支持增长的政治压力持续。" }, where_it_leads: { en: "JGB yields may stay volatile.", zh: "日本国债收益率或持续波动。" } },
          { type: "seg", text: { en: "Finance Ministry intervention risk rose as the yen failed to rally on the BOJ decision.", zh: "日元未因央行决议走强，财务省干预风险上升。" }, what_it_means: { en: "Authorities may step in if the yen breaks higher levels.", zh: "若日元进一步贬值，当局或入市干预。" }, why_it_happened: { en: "Rapid depreciation raises social and political costs.", zh: "快速贬值推高社会与政治成本。" }, where_it_leads: { en: "160-162 is the key intervention zone.", zh: "160至162是关键干预区间。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as12", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Korea pledged supply-chain support as foreign selling and a weak won rattled markets.", zh: "韩国承诺供应链支持，应对外资抛售与韩元疲弱。" }, what_it_means: { en: "Authorities are trying to steady semiconductor leadership.", zh: "管理层试图稳定半导体产业地位。" }, why_it_happened: { en: "Memory-chip competition and China demand risks intensified.", zh: "存储芯片竞争与中国需求风险加剧。" }, where_it_leads: { en: "Policy support may cushion but not reverse outflows.", zh: "政策支持或缓冲但难逆转资金外流。" } },
          { type: "seg", text: { en: "Australia held a steady policy stance as commodity gains offset domestic slowing.", zh: "澳洲维持稳健政策立场，商品收益抵消内需放缓。" }, what_it_means: { en: "The RBA is in a wait-and-see mode.", zh: "澳洲联储处于观望状态。" }, why_it_happened: { en: "Strong resources demand balanced weak consumer data.", zh: "资源需求强劲平衡疲弱消费数据。" }, where_it_leads: { en: "Rate decisions will stay data-dependent.", zh: "利率决策继续依赖数据。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      {
        id: "us1", category: "capital_market", source: "金融时报",
        investment_advice: { en: "Extend duration selectively; intermediate Treasuries now offer better risk reward than equities.", zh: "择机拉长久期，中期美债风险收益优于股票。" },
        parts: [
          { type: "seg", text: { en: "The Fed raised rates 25 basis points to 4.00-4.25 percent, a unanimous 12-0 vote and its second hike of 2026.", zh: "美联储以12比0全票加息25个基点至4.00%-4.25%，为年内第二次加息。" }, what_it_means: { en: "The tightening cycle is far from over despite a hawkish surprise.", zh: "加息周期远未结束，鹰派程度超预期。" }, why_it_happened: { en: "Core PCE hit 3.3 percent in October, the highest since late 2023.", zh: "10月核心PCE达3.3%，创2023年末以来最高。" }, where_it_leads: { en: "The dot plot implies two more hikes in 2027.", zh: "点阵图暗示2027年还将加息两次。" } },
          { type: "seg", text: { en: "Ten-year Treasury yields fell to about 4.94 percent even as the Fed hiked, as markets priced in future cuts.", zh: "尽管加息，10年期美债收益率仍降至约4.94%，市场计入未来降息。" }, what_it_means: { en: "The bond market is betting the hikes will slow growth.", zh: "债市押注加息将拖累增长。" }, why_it_happened: { en: "Long-end yields dropped on expectations that tightening would cool inflation.", zh: "长端收益率因预期加息抑制通胀而下行。" }, where_it_leads: { en: "A flattening curve signals rising recession risk.", zh: "收益率曲线趋平暗示衰退风险上升。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us2", category: "capital_market", source: "高盛",
        investment_advice: { en: "Hedge equity exposure with bonds; favor low-AI-dependency sectors such as utilities and telecom.", zh: "用债券对冲股票风险，偏好公用事业与电信等低AI依赖板块。" },
        parts: [
          { type: "seg", text: { en: "Goldman cut its 2027 fourth-quarter US growth forecast to 2.0 percent and raised recession odds from 15 to 20 percent.", zh: "高盛将2027年四季度美国增速预期下调至2.0%，衰退概率从15%上调至20%。" }, what_it_means: { en: "The AI boom is no longer seen as a growth panacea.", zh: "AI繁荣不再被视为增长万能药。" }, why_it_happened: { en: "Financial conditions have tightened over 100 basis points since September.", zh: "9月以来金融条件累计收紧逾100个基点。" }, where_it_leads: { en: "Market-chain reactions could hit GDP harder than AI capex itself.", zh: "市场连锁反应对GDP冲击或大于AI资本开支本身。" } },
          { type: "seg", text: { en: "Goldman argued that merely pricing AI risk both ways can trigger large asset-price swings.", zh: "高盛认为仅是对AI风险双向定价就足以引发大幅资产波动。" }, what_it_means: { en: "Valuation sensitivity is now the dominant driver.", zh: "估值敏感度成为主导因素。" }, why_it_happened: { en: "S&P 500 earnings relative to GDP sit at record highs.", zh: "标普500盈利占GDP比重处于历史高位。" }, where_it_leads: { en: "Diversify into non-AI sectors and bonds.", zh: "分散配置至非AI板块与债券。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us3", category: "capital_market", source: "摩根士丹利",
        investment_advice: { en: "Use index dips as staged entry points; earnings remain supportive despite the hawkish Fed.", zh: "利用指数回调分批建仓，盈利仍具支撑。" },
        parts: [
          { type: "seg", text: { en: "Morgan Stanley's Michael Wilson said the Fed's hawkish stance has peaked and fresh lows offer buying chances.", zh: "摩根士丹利威尔逊称美联储鹰派立场已见顶，探底提供买入机会。" }, what_it_means: { en: "The strategist sees a tactical bottom forming.", zh: "策略师认为战术性底部正在形成。" }, why_it_happened: { en: "Two-year yields fell after the meeting despite a hawkish dot plot.", zh: "尽管点阵图鹰派，两年期收益率会后不升反降。" }, where_it_leads: { en: "A decisive break lower would require an earnings shock.", zh: "显著下跌需盈利冲击触发。" } },
          { type: "seg", text: { en: "Fed Chair Kevin Warsh said inflation is too high but not deteriorating, striking a balanced tone.", zh: "美联储主席沃什称通胀过高但未恶化，基调相对平衡。" }, what_it_means: { en: "The door to a pause remains slightly ajar.", zh: "暂停加息之门仍留一线。" }, why_it_happened: { en: "Six-month PCE measures showed modest improvement.", zh: "六个月PCE指标略有改善。" }, where_it_leads: { en: "January data will decide the next move.", zh: "1月数据将决定下一步行动。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us4", category: "stock", source: "路透社",
        investment_advice: { en: "Chip names are high-beta; trim into strength and keep stops tight.", zh: "芯片股高贝塔，逢强减仓并设置止损。" },
        parts: [
          { type: "seg", text: { en: "Nvidia surged 11.9 percent on Thursday, the single biggest driver of the S&P 500's 3.2 percent jump.", zh: "英伟达周四大涨11.9%，成为标普500上涨3.2%的最大推手。" }, what_it_means: { en: "AI leaders still dictate index direction.", zh: "AI龙头仍主导指数方向。" }, why_it_happened: { en: "Investors bought the dip after rate fears hammered data-center stocks.", zh: "利率担忧打压数据中心股后投资者逢低买入。" }, where_it_leads: { en: "Index concentration will keep amplifying swings.", zh: "指数集中度将继续放大波动。" } },
          { type: "seg", text: { en: "Micron jumped 11.11 percent after CHIPS Act buyback restrictions expired, clearing a 35 billion dollar repurchase.", zh: "美光涨11.11%，芯片法案回购限制到期，350亿美元回购扫清障碍。" }, what_it_means: { en: "Shareholder returns are back in focus for memory makers.", zh: "存储厂商重新聚焦股东回报。" }, why_it_happened: { en: "The expiry of federal funding conditions freed up capital.", zh: "联邦资金条件到期释放资本。" }, where_it_leads: { en: "Peer buybacks may follow.", zh: "同业或跟进回购。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us5", category: "stock", source: "华尔街日报",
        investment_advice: { en: "Broadcom's AI backlog is strong, but price in slower growth; buy on pullbacks.", zh: "博通AI订单强劲，但计入增速放缓，回调买入。" },
        parts: [
          { type: "seg", text: { en: "Broadcom lifted its 2027 AI revenue guidance to 125 billion dollars from 115 billion.", zh: "博通将2027财年AI营收指引从1150亿上调至1250亿美元。" }, what_it_means: { en: "Custom AI accelerators are taking share.", zh: "定制AI芯片正在抢占份额。" }, why_it_happened: { en: "AI semiconductor revenue rose 245 percent year on year to 22.3 billion dollars.", zh: "AI半导体营收同比增245%至223亿美元。" }, where_it_leads: { en: "Inference demand keeps outpacing supply.", zh: "推理需求持续超过供给。" } },
          { type: "seg", text: { en: "Oracle's cloud revenue grew 80 percent and remaining performance obligations reached 638 billion dollars.", zh: "甲骨文云收入增长80%，剩余履约义务达6380亿美元。" }, what_it_means: { en: "Backlog visibility for AI cloud is unusually high.", zh: "AI云订单能见度异常高。" }, why_it_happened: { en: "Enterprises are locking in long-term AI infrastructure contracts.", zh: "企业锁定长期AI基础设施合同。" }, where_it_leads: { en: "Execution and financing of that backlog is the key risk.", zh: "订单执行与融资是主要风险。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us6", category: "stock", source: "彭博社",
        investment_advice: { en: "Anthropic exposure is a high-risk growth bet; wait for lockup expiry to clear.", zh: "Anthropic属高风险成长押注，等待解禁消化后再介入。" },
        parts: [
          { type: "seg", text: { en: "Anthropic jumped nearly 13 percent, lifting its market value above 2 trillion dollars for the first time.", zh: "Anthropic大涨近13%，市值首破2万亿美元。" }, what_it_means: { en: "Investors are favoring listed AI pure-plays with clearer models.", zh: "投资者偏好商业模式清晰的上市AI纯标的。" }, why_it_happened: { en: "Wall Street initiated coverage with bullish long-term forecasts.", zh: "华尔街发布首次覆盖报告并给出乐观长期预测。" }, where_it_leads: { en: "An impending lockup expiry could pressure the stock.", zh: "解禁潮可能对股价形成压力。" } },
          { type: "seg", text: { en: "By contrast, OpenAI's 200-billion-dollar funding round at a 1.25 trillion valuation stalled.", zh: "相比之下，OpenAI按1.25万亿美元估值融资200亿美元遇阻。" }, what_it_means: { en: "Investor patience with cash burn is thinning.", zh: "投资者对现金消耗的耐心下降。" }, why_it_happened: { en: "Revenue missed targets and a new model drew a cool reception.", zh: "营收不及目标且新模型反响冷淡。" }, where_it_leads: { en: "Funding stress may force tighter spending discipline.", zh: "融资压力或迫使收紧支出。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us7", category: "macro", source: "新华社",
        parts: [
          { type: "seg", text: { en: "November CPI fell 0.1 percent month on month, the first decline since June, as energy prices dropped.", zh: "11月CPI环比下降0.1%，为6月以来首次，能源价格下跌是主因。" }, what_it_means: { en: "Headline inflation is easing at the margin.", zh: "整体通胀边际缓和。" }, why_it_happened: { en: "Energy prices fell 4.6 percent during the month.", zh: "能源价格当月下跌4.6%。" }, where_it_leads: { en: "Core inflation, still at 2.9 percent, matters more to the Fed.", zh: "仍达2.9%的核心通胀对美联储更关键。" } },
          { type: "seg", text: { en: "Nonfarm payrolls fell by 6,000 in November while the unemployment rate edged down to 4.0 percent.", zh: "11月非农就业减少6000人，失业率小幅降至4.0%。" }, what_it_means: { en: "The labor market is cooling but not breaking.", zh: "劳动力市场降温但未恶化。" }, why_it_happened: { en: "Prior months were revised down by 78,000 combined.", zh: "前两个月合计下修7.8万人。" }, where_it_leads: { en: "Weak jobs data complicates the Fed's hawkish stance.", zh: "疲弱就业数据令鹰派立场复杂化。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us8", category: "macro", source: "21世纪经济报道",
        parts: [
          { type: "seg", text: { en: "The Fed upgraded its 2026 GDP forecast to 2.9 percent from 2.3 percent and 2027 to 2.5 percent.", zh: "美联储将2026年GDP增速预测从2.3%上调至2.9%，2027年上调至2.5%。" }, what_it_means: { en: "Officials see no imminent recession despite higher rates.", zh: "官员认为加息下短期无衰退风险。" }, why_it_happened: { en: "Consumer spending and business investment stayed resilient.", zh: "消费支出与企业投资保持韧性。" }, where_it_leads: { en: "Strong growth gives the Fed room to keep tightening.", zh: "强劲增长为继续加息提供空间。" } },
          { type: "seg", text: { en: "Core PCE is projected to fall to 2.7 percent in 2027, still above the 2 percent target.", zh: "核心PCE预计2027年降至2.7%，仍高于2%目标。" }, what_it_means: { en: "Disinflation is slow and incomplete.", zh: "去通胀进程缓慢且未完成。" }, why_it_happened: { en: "Service and energy prices remain sticky.", zh: "服务与能源价格仍具黏性。" }, where_it_leads: { en: "The target may not be reached until 2029.", zh: "2%目标或到2029年方能实现。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us9", category: "macro", source: "金融时报",
        parts: [
          { type: "seg", text: { en: "Gold climbed to about 3,835 dollars an ounce and silver surged over 4 percent after the Fed decision.", zh: "美联储决议后黄金升至约3835美元/盎司，白银涨逾4%。" }, what_it_means: { en: "Precious metals are hedging policy and geopolitical risk.", zh: "贵金属对冲政策与地缘风险。" }, why_it_happened: { en: "Real yields fell and the dollar wobbled despite the hike.", zh: "加息后实际收益率下行、美元震荡。" }, where_it_leads: { en: "Gold stays supported while risks persist.", zh: "风险持续下黄金料维持强势。" } },
          { type: "seg", text: { en: "Brent crude hovered near 89 dollars as Gulf tanker attacks revived supply concerns.", zh: "海湾油轮遇袭重燃供应担忧，布伦特原油徘徊于89美元附近。" }, what_it_means: { en: "Energy remains an inflation wildcard.", zh: "能源仍是通胀变数。" }, why_it_happened: { en: "Attacks on tankers offset earlier demand-driven price drops.", zh: "油轮袭击抵消早前需求驱动的价格下跌。" }, where_it_leads: { en: "Higher oil complicates the Fed's inflation fight.", zh: "油价走高令美联储抗通胀更复杂。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us10", category: "policy", source: "华尔街日报",
        parts: [
          { type: "seg", text: { en: "Cleveland Fed's Hammack said several more hikes may be needed to contain inflation.", zh: "克利夫兰联储主席哈马克称可能还需加息数次以遏制通胀。" }, what_it_means: { en: "The hawkish camp remains influential.", zh: "鹰派阵营仍具影响力。" }, why_it_happened: { en: "Officials fear an entrenched inflation mindset.", zh: "官员担忧通胀心态固化。" }, where_it_leads: { en: "A January hike is broadly priced in.", zh: "市场普遍计入1月加息。" } },
          { type: "seg", text: { en: "President Trump again criticized the Fed, urging the lowest possible rates.", zh: "特朗普再度批评美联储，呼吁尽可能低的利率。" }, what_it_means: { en: "Political pressure on central-bank independence is rising.", zh: "央行独立性面临政治压力。" }, why_it_happened: { en: "The White House wants easier policy to support growth.", zh: "白宫希望宽松政策支持增长。" }, where_it_leads: { en: "Institutional credibility is at stake.", zh: "制度信誉面临考验。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us11", category: "policy", source: "彭博社",
        parts: [
          { type: "seg", text: { en: "FedWatch data put the odds of a January hike near 87 percent and two hikes by March above 60 percent.", zh: "FedWatch数据显示1月加息概率约87%，3月前累计两次加息概率超60%。" }, what_it_means: { en: "Markets have fully embraced a higher-for-longer path.", zh: "市场充分接受更高更久的利率路径。" }, why_it_happened: { en: "The dot plot and hawkish officials reset expectations.", zh: "点阵图与鹰派表态重设预期。" }, where_it_leads: { en: "Any dovish surprise would be strongly felt.", zh: "任何鸽派意外都将引发剧烈反应。" } },
          { type: "seg", text: { en: "The Fed said it would keep publishing the dot plot for now, with a new framework expected in 2027.", zh: "美联储表示暂时继续公布点阵图，2027年料出台新框架。" }, what_it_means: { en: "Forward guidance mechanics may change.", zh: "前瞻指引机制或生变。" }, why_it_happened: { en: "Policymakers are reviewing communication tools.", zh: "决策者正检讨沟通工具。" }, where_it_leads: { en: "Watch for changes after Warsh's tenure evolves.", zh: "关注沃什任期内框架变化。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us12", category: "policy", source: "金融时报",
        parts: [
          { type: "seg", text: { en: "The White House backed a lenient stance on chip exports, with Trump saying the US should sell to China.", zh: "白宫支持对华芯片出口放宽，特朗普称美国应向中国出售芯片。" }, what_it_means: { en: "The executive branch is clashing with Congress on tech policy.", zh: "行政部门与国会在科技政策上分歧。" }, why_it_happened: { en: "Officials argue restrictions accelerate Chinese self-sufficiency.", zh: "官员认为限制反而加速中国自给自足。" }, where_it_leads: { en: "The final policy will depend on a legislative showdown.", zh: "最终政策取决于立法博弈。" } },
          { type: "seg", text: { en: "Congressional panels scrutinized Nvidia over chips allegedly diverted to China.", zh: "国会委员会就英伟达芯片疑似流向中国展开审查。" }, what_it_means: { en: "Compliance costs for chipmakers are rising.", zh: "芯片企业合规成本上升。" }, why_it_happened: { en: "Export-control loopholes drew political attention.", zh: "出口管制漏洞引发政治关注。" }, where_it_leads: { en: "Stricter end-use checks are likely.", zh: "终端用途审查料趋严。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      {
        id: "eu1", category: "capital_market", source: "路透社",
        parts: [
          { type: "seg", text: { en: "The STOXX 600 rose over 1 percent on Friday, extending a rally after the ECB decision and ending the week higher.", zh: "欧洲斯托克600周五涨逾1%，延续央行决议后的反弹，全周收高。" }, what_it_means: { en: "European equities have proven resilient to the AI-led selloff.", zh: "欧股对AI引发的抛售表现出韧性。" }, why_it_happened: { en: "Banks and telecoms led as investors digested a widely expected ECB hike.", zh: "银行与电信领涨，投资者消化符合预期的央行加息。" }, where_it_leads: { en: "Cyclical earnings improvement supports further upside.", zh: "周期性盈利改善支撑进一步上行。" } },
          { type: "seg", text: { en: "UBS said it remains positive on eurozone equities, citing improving earnings and reasonable valuations.", zh: "瑞银维持对欧元区股票的看多观点，理由为盈利改善与估值合理。" }, what_it_means: { en: "Strategists see room to rotate into Europe.", zh: "策略师认为有向欧洲轮动的空间。" }, why_it_happened: { en: "Europe's earnings cycle is improving while valuations lag the US.", zh: "欧洲盈利周期改善而估值低于美国。" }, where_it_leads: { en: "Banks and industrials remain preferred.", zh: "银行与工业股仍是首选。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu2", category: "capital_market", source: "彭博社",
        parts: [
          { type: "seg", text: { en: "CVC Capital Partners neared a takeover bid for home-security firm Verisure, sending its shares up 4.8 percent.", zh: "CVC接近收购家居安防公司Verisure，股价涨4.8%。" }, what_it_means: { en: "Private equity is finding value in European listed assets.", zh: "私募股权在欧洲上市资产中发现价值。" }, why_it_happened: { en: "Reasonable valuations and steady cash flows attract sponsors.", zh: "合理估值与稳定现金流吸引收购方。" }, where_it_leads: { en: "More take-private deals may follow in 2027.", zh: "2027年或有更多私有化交易。" } },
          { type: "seg", text: { en: "European bank stocks rebounded for a second session, with Societe Generale and Banco BPM up 2.3 percent.", zh: "欧洲银行股连续第二日反弹，法国兴业与Banco BPM涨2.3%。" }, what_it_means: { en: "Higher rates are restoring lender margins.", zh: "加息正在修复银行息差。" }, why_it_happened: { en: "The ECB's hike lifted net interest margin expectations.", zh: "央行加息提升净息差预期。" }, where_it_leads: { en: "Banks remain a structural beneficiary of tight policy.", zh: "银行仍是紧缩政策的结构性受益者。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu3", category: "capital_market", source: "金融时报",
        parts: [
          { type: "seg", text: { en: "The ECB raised all three key rates by 25 basis points, lifting the deposit rate to 2.75 percent.", zh: "欧洲央行三大关键利率均上调25个基点，存款利率升至2.75%。" }, what_it_means: { en: "Eurozone borrowing costs entered mildly restrictive territory.", zh: "欧元区借贷成本进入轻度限制性区间。" }, why_it_happened: { en: "Energy-driven inflation proved more persistent than expected.", zh: "能源驱动的通胀比预期更持久。" }, where_it_leads: { en: "The bank raised its 2027 inflation forecast to 3.1 percent.", zh: "央行将2027年通胀预期上调至3.1%。" } },
          { type: "seg", text: { en: "German two-year yields rose 7.7 basis points to 3.0 percent, while the euro briefly topped 1.0710.", zh: "德国两年期收益率升7.7个基点至3.0%，欧元一度触及1.0710。" }, what_it_means: { en: "Markets repriced the near-term rate path higher.", zh: "市场上调短期利率路径定价。" }, why_it_happened: { en: "The hike was priced in, but inflation forecasts surprised.", zh: "加息已在预期内，但通胀预测超预期。" }, where_it_leads: { en: "Rate-sensitive sectors face fresh pressure.", zh: "利率敏感板块面临新压力。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu4", category: "stock", source: "路透社",
        parts: [
          { type: "seg", text: { en: "Chipmakers powered Europe's rally, with STMicroelectronics up 8 percent and Infineon and ASML about 6 percent.", zh: "芯片股引领欧洲反弹，意法半导体涨8%，英飞凌与ASML涨约6%。" }, what_it_means: { en: "Europe's index swings are increasingly set by a few tech names.", zh: "欧指波动越来越由少数科技股决定。" }, why_it_happened: { en: "A US AI deal wave and Nasdaq gains lifted global chip sentiment.", zh: "美国AI交易潮与纳指上涨提振全球芯片情绪。" }, where_it_leads: { en: "Broad funds are taking on more tech beta than before.", zh: "宽基基金承担的科技贝塔高于以往。" } },
          { type: "seg", text: { en: "The technology sector jumped 1.9 percent, one of the day's strongest performers.", zh: "科技板块上涨1.9%，为当日表现最强板块之一。" }, what_it_means: { en: "Tech is reclaiming leadership after a five-day slide.", zh: "科技股在连跌五日后重拾领导地位。" }, why_it_happened: { en: "Oversold conditions and AI optimism drove bargain hunting.", zh: "超卖与AI乐观情绪推动抄底。" }, where_it_leads: { en: "Follow-through depends on US AI capex signals.", zh: "持续性取决于美国AI资本开支信号。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu5", category: "stock", source: "金融时报",
        parts: [
          { type: "seg", text: { en: "Luxury stocks slumped earlier in the week, with Kering down 6.2 percent and Brunello Cucinelli off 8.9 percent.", zh: "奢侈品股本周早些时候大跌，开云跌6.2%，Brunello Cucinelli跌8.9%。" }, what_it_means: { en: "Luxury is a high-beta proxy for global consumer slowing.", zh: "奢侈品是全球消费放缓的高贝塔代理。" }, why_it_happened: { en: "Weak eurozone PMI and analyst downgrades hit valuations.", zh: "欧元区PMI疲弱与分析师下调打压估值。" }, where_it_leads: { en: "Earnings visibility stays poor into 2027.", zh: "2027年盈利能见度仍差。" } },
          { type: "seg", text: { en: "Stellantis plunged over 9 percent after reports it delayed payments to several suppliers until 2027.", zh: "Stellantis暴跌逾9%，此前报道称其将部分供应商付款推迟至2027年。" }, what_it_means: { en: "Working-capital stress is raising cash-flow fears.", zh: "营运资金紧张引发现金流担忧。" }, why_it_happened: { en: "High financing costs and soft demand squeezed the automaker.", zh: "高融资成本与疲弱需求挤压车企。" }, where_it_leads: { en: "European cyclicals remain vulnerable.", zh: "欧洲周期性股票仍脆弱。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu6", category: "stock", source: "华尔街日报",
        parts: [
          { type: "seg", text: { en: "Energy stocks gained 1.7 percent as Brent crude headed for a 5 percent weekly rise.", zh: "能源股上涨1.7%，布伦特原油全周涨约5%。" }, what_it_means: { en: "Higher oil is cushioning energy earnings.", zh: "油价上涨支撑能源板块盈利。" }, why_it_happened: { en: "Fresh tanker attacks revived supply concerns.", zh: "油轮遇袭重燃供应担忧。" }, where_it_leads: { en: "Energy offers a hedge against geopolitical escalation.", zh: "能源股对冲地缘升级风险。" } },
          { type: "seg", text: { en: "Telecom stocks led sector gains, rising over 1 percent on defensive demand.", zh: "电信股涨逾1%，领涨板块，受防御性需求支撑。" }, what_it_means: { en: "Investors favor stable cash flows amid uncertainty.", zh: "不确定下投资者偏好稳定现金流。" }, why_it_happened: { en: "Goldman recommended telecom and utilities as low-AI-dependency hedges.", zh: "高盛推荐电信与公用事业作为低AI依赖对冲。" }, where_it_leads: { en: "Defensive rotation may broaden.", zh: "防御性轮动或扩大。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu7", category: "macro", source: "路透社",
        parts: [
          { type: "seg", text: { en: "Eurozone inflation eased to 3.7 percent in November from 4 percent, while core inflation fell to 2.4 percent.", zh: "欧元区11月通胀从4%降至3.7%，核心通胀回落至2.4%。" }, what_it_means: { en: "Underlying price pressure is moderating, but slowly.", zh: "基础价格压力缓和但缓慢。" }, why_it_happened: { en: "Energy costs began to stabilize after a sharp earlier surge.", zh: "能源成本在此前急涨后企稳。" }, where_it_leads: { en: "The ECB still sees inflation above target through 2028.", zh: "央行认为通胀到2028年仍高于目标。" } },
          { type: "seg", text: { en: "The eurozone composite PMI slipped to 51.3 in December, a six-month low, with France contracting at 47.1.", zh: "欧元区12月综合PMI降至51.3，创六个月低位，法国47.1陷入收缩。" }, what_it_means: { en: "Growth momentum is fading at year-end.", zh: "年末增长动能减弱。" }, why_it_happened: { en: "Higher borrowing costs and political uncertainty weighed on activity.", zh: "借贷成本上升与政治不确定性拖累活动。" }, where_it_leads: { en: "France remains the region's weakest link.", zh: "法国仍是区域最薄弱环节。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu8", category: "macro", source: "第一财经",
        parts: [
          { type: "seg", text: { en: "The Bank of France cut its growth forecast, citing higher borrowing costs, energy prices and political uncertainty.", zh: "法国央行下调增长预期，理由是借贷成本、能源价格与政治不确定性上升。" }, what_it_means: { en: "France's recovery is being pushed out.", zh: "法国经济复苏被推迟。" }, why_it_happened: { en: "Fiscal and political risks are weighing on investment.", zh: "财政与政治风险拖累投资。" }, where_it_leads: { en: "French assets may keep a risk premium.", zh: "法国资产或维持风险溢价。" } },
          { type: "seg", text: { en: "German consumer sentiment is expected to weaken in January as energy and food prices stay high.", zh: "德国消费者信心预计1月走弱，能源与食品价格高企。" }, what_it_means: { en: "Europe's largest economy faces a weak start to 2027.", zh: "欧洲最大经济体2027年开局疲弱。" }, why_it_happened: { en: "Household purchasing power remains squeezed.", zh: "家庭购买力持续受压。" }, where_it_leads: { en: "Consumption-led growth is unlikely near term.", zh: "短期难见消费驱动增长。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu9", category: "macro", source: "德意志银行",
        parts: [
          { type: "seg", text: { en: "Deutsche Bank argued the December hike is likely the last of the current ECB cycle.", zh: "德意志银行认为12月加息可能是本轮欧洲央行周期的最后一次。" }, what_it_means: { en: "A policy pause could be near.", zh: "政策暂停可能临近。" }, why_it_happened: { en: "There is no clear evidence of broad energy pass-through to prices.", zh: "没有明确证据显示能源成本广泛传导至物价。" }, where_it_leads: { en: "Markets focus on 2027 inflation projections.", zh: "市场聚焦2027年通胀预测。" } },
          { type: "seg", text: { en: "ECB policymakers privately disputed staff inflation projections, with some calling them too high.", zh: "欧洲央行决策者私下对通胀预测存分歧，部分人认为预测过高。" }, what_it_means: { en: "The rate path is less settled than the statement implies.", zh: "利率路径不如声明所示确定。" }, why_it_happened: { en: "Energy and wage assumptions differ among members.", zh: "成员对能源与工资假设存在分歧。" }, where_it_leads: { en: "Data dependence will dominate 2027 decisions.", zh: "数据依赖将主导2027年决策。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu10", category: "policy", source: "路透社",
        parts: [
          { type: "seg", text: { en: "The ECB raised its three key rates for the third time in 2026, effective December 23.", zh: "欧洲央行年内第三次上调三大关键利率，12月23日生效。" }, what_it_means: { en: "Policy is now mildly restrictive for the first time since early 2025.", zh: "政策自2025年初以来首次进入轻度限制性区间。" }, why_it_happened: { en: "The bank sought to contain energy-driven inflation.", zh: "央行意在遏制能源驱动的通胀。" }, where_it_leads: { en: "Another hike early in 2027 remains possible.", zh: "2027年初仍有加息可能。" } },
          { type: "seg", text: { en: "Lagarde signaled a data-dependent, meeting-by-meeting approach without pre-committing to a path.", zh: "拉加德释放依赖数据、逐次会议决策的信号，不预先承诺路径。" }, what_it_means: { en: "Forward guidance is deliberately vague.", zh: "前瞻指引刻意模糊。" }, why_it_happened: { en: "Inflation risks are viewed as more balanced than before.", zh: "通胀风险被认为更趋平衡。" }, where_it_leads: { en: "January wage data will be pivotal.", zh: "1月工资数据至关重要。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu11", category: "policy", source: "金融时报",
        parts: [
          { type: "seg", text: { en: "The Bank of England held its rate at 4 percent in a surprise 5-4 vote.", zh: "英国央行以5比4意外维持利率在4%不变。" }, what_it_means: { en: "The MPC is splitting as growth and inflation pull in opposite directions.", zh: "增长与通胀背离令委员会分裂。" }, why_it_happened: { en: "Softer UK inflation and slowing activity won over hawks.", zh: "英国通胀回落与活动放缓压过鹰派。" }, where_it_leads: { en: "A hike as early as February is still on the table.", zh: "最早2月加息仍在选项内。" } },
          { type: "seg", text: { en: "The surprise hold helped the FTSE 100 rise almost 1 percent.", zh: "意外按兵不动推动富时100上涨近1%。" }, what_it_means: { en: "Rate-sensitive UK equities caught a bid.", zh: "英国利率敏感股获买盘。" }, why_it_happened: { en: "Markets had priced in a back-to-back hike.", zh: "市场此前计入连续加息。" }, where_it_leads: { en: "Sterling stays vulnerable to policy divergence.", zh: "英镑易受政策分化冲击。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu12", category: "policy", source: "彭博社",
        parts: [
          { type: "seg", text: { en: "The EU imposed sanctions on Iran following a large-scale cyberattack, adding to transatlantic pressure.", zh: "欧盟因大规模网络攻击对伊朗实施制裁，加大跨大西洋压力。" }, what_it_means: { en: "Sanctions are widening beyond the Middle East conflict.", zh: "制裁范围超出中东冲突本身。" }, why_it_happened: { en: "Cyberattacks on European infrastructure prompted retaliation.", zh: "针对欧洲基础设施的网络攻击引发报复。" }, where_it_leads: { en: "Energy and shipping risk premiums may rise.", zh: "能源与航运风险溢价或上升。" } },
          { type: "seg", text: { en: "European governments debated defense spending as geopolitical tensions mounted.", zh: "地缘紧张升级下欧洲各国讨论增加国防开支。" }, what_it_means: { en: "Fiscal support for defense remains a growth niche.", zh: "国防财政支持仍是增长亮点。" }, why_it_happened: { en: "The Iran conflict and US pressure raised security concerns.", zh: "伊朗冲突与美国施压提升安全担忧。" }, where_it_leads: { en: "Defense stocks retain structural support despite recent downgrades.", zh: "国防股仍有结构性支撑。" } },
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
          id: "tc1", category: "tech_companies", source: "路透社",
          parts: [
            { type: "seg", text: { en: "Nvidia halted shipments of compliant AI chips to China as end-use verification costs and political scrutiny rose.", zh: "英伟达暂停向中国发运合规AI芯片，终端用途核查成本与政治审查上升。" }, what_it_means: { en: "Even legal sales are becoming impractical.", zh: "即便合法销售也变得难以执行。" }, why_it_happened: { en: "Congressional probes into chip diversion intensified.", zh: "国会对芯片流向的调查升级。" }, where_it_leads: { en: "Revenue from China will shrink further.", zh: "中国区收入将进一步萎缩。" } },
            { type: "seg", text: { en: "The company reported fiscal Q3 revenue of 115.8 billion dollars, up 103 percent, with a 74.8 percent gross margin.", zh: "公司第三财季营收1158亿美元，同比增103%，毛利率74.8%。" }, what_it_means: { en: "Fundamentals remain exceptional despite political noise.", zh: "基本面依然强劲，政治噪音未改增长。" }, why_it_happened: { en: "Global AI infrastructure demand stayed insatiable.", zh: "全球AI基础设施需求持续旺盛。" }, where_it_leads: { en: "The stock's fate hinges on capex durability.", zh: "股价取决于资本开支持续性。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "tc2", category: "tech_companies", source: "界面新闻",
          parts: [
            { type: "seg", text: { en: "Nvidia-backed Nscale paused work on a 69-billion-dollar West Virginia data center pending financing.", zh: "英伟达支持的Nscale因融资未到位暂停690亿美元西弗吉尼亚数据中心施工。" }, what_it_means: { en: "Demand contracts do not equal available capital.", zh: "算力需求合同不等于到位资金。" }, why_it_happened: { en: "Lenders hesitate amid high rates and uncertain AI returns.", zh: "高利率与AI回报不确定令贷款方犹豫。" }, where_it_leads: { en: "Financing, not chips, is the new bottleneck.", zh: "融资而非芯片成为新瓶颈。" } },
            { type: "seg", text: { en: "The campus underpins a roughly 45-billion-dollar compute deal with Anthropic.", zh: "该园区支撑与Anthropic约450亿美元的算力协议。" }, what_it_means: { en: "AI buildout risks are now systemic.", zh: "AI建设风险已具系统性。" }, why_it_happened: { en: "Land, power and capital constraints collide.", zh: "土地、电力与资本约束叠加。" }, where_it_leads: { en: "Expect more delays and restructurings.", zh: "更多延期与重组可期。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "tc3", category: "tech_companies", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "Meta moved toward multibillion-dollar compute leases with Crux AI and Google Cloud for TPU capacity.", zh: "Meta接近与Crux AI及谷歌云达成数百亿美元TPU算力租赁协议。" }, what_it_means: { en: "Renting compute is replacing buying it.", zh: "租赁算力正在取代购买。" }, why_it_happened: { en: "Wall Street is impatient with Meta's AI returns and capex.", zh: "华尔街对Meta的AI回报与资本开支失去耐心。" }, where_it_leads: { en: "Off-balance-sheet financing will grow.", zh: "表外融资将增多。" } },
            { type: "seg", text: { en: "Google agreed to pay 1 billion dollars to settle a children's privacy case over Gemini defaults.", zh: "谷歌同意支付10亿美元和解Gemini默认设置涉及的儿童隐私案。" }, what_it_means: { en: "Regulatory costs of AI are rising.", zh: "AI监管成本上升。" }, why_it_happened: { en: "The FTC said parental consent rules were breached.", zh: "FTC指控违反家长同意规则。" }, where_it_leads: { en: "More AI product scrutiny is likely.", zh: "更多AI产品审查可期。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        {
          id: "mc1", category: "market_commentary", source: "高盛",
          parts: [
            { type: "seg", text: { en: "Goldman forecasts global AI investment rising from 1.1 trillion dollars in 2026 to 1.8 trillion in 2027.", zh: "高盛预计全球AI投资从2026年约1.1万亿美元升至2027年1.8万亿美元。" }, what_it_means: { en: "The buildout is not peaking yet, but growth is slowing.", zh: "建设尚未见顶，但增速在放缓。" }, why_it_happened: { en: "Hyperscaler capex will reach 115 percent of operating cash flow.", zh: "超大规模厂商资本开支将达经营现金流的115%。" }, where_it_leads: { en: "Financing shifts toward credit markets.", zh: "融资转向信贷市场。" } },
            { type: "seg", text: { en: "Goldman estimates AI end-user revenue must reach 2-3 trillion annually by 2030 for a 10-15 percent return.", zh: "高盛估算到2030年AI终端收入须达每年2万亿至3万亿美元才有10%-15%回报。" }, what_it_means: { en: "Monetization, not capex, is the key test.", zh: "变现能力而非资本开支才是关键考验。" }, why_it_happened: { en: "Enterprise adoption remains early and concentrated in coding.", zh: "企业采用仍处早期且集中于编程。" }, where_it_leads: { en: "Watch software and enterprise AI revenue.", zh: "关注软件与企业AI收入。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "mc2", category: "market_commentary", source: "摩根士丹利",
          parts: [
            { type: "seg", text: { en: "Morgan Stanley projects global AI infrastructure capex of 1.7 trillion dollars in 2027 and 1.8 trillion in 2028.", zh: "摩根士丹利预计2027年全球AI基础设施资本开支1.7万亿美元，2028年1.8万亿美元。" }, what_it_means: { en: "Investment keeps growing but the rate decelerates.", zh: "投资继续增长但增速下降。" }, why_it_happened: { en: "Six hyperscalers are lifting spending plans above consensus.", zh: "六大超大规模厂商上调支出计划至高于市场预期。" }, where_it_leads: { en: "The debate shifts from scale to returns.", zh: "争论从规模转向回报。" } },
            { type: "seg", text: { en: "The bank warned that the capex-versus-monetization gap is widening.", zh: "该行警告资本开支与变现之间的差距正在扩大。" }, what_it_means: { en: "Higher spending raises the earnings bar.", zh: "更高支出抬高了盈利门槛。" }, why_it_happened: { en: "Revenue growth has not kept pace with infrastructure outlays.", zh: "收入增长未跟上基础设施支出。" }, where_it_leads: { en: "Selectivity among AI names is essential.", zh: "AI标的选择性至关重要。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "mc3", category: "market_commentary", source: "贝莱德",
          parts: [
            { type: "seg", text: { en: "BlackRock's investment institute favors quality factors and duration as AI volatility persists.", zh: "贝莱德投资研究所偏好在AI波动持续下配置质量因子与久期。" }, what_it_means: { en: "Diversification matters more than chasing growth.", zh: "分散配置比追逐成长更重要。" }, why_it_happened: { en: "Concentrated AI leadership raises portfolio risk.", zh: "AI龙头集中推高组合风险。" }, where_it_leads: { en: "Barbell strategies are gaining favor.", zh: "哑铃策略愈发受青睐。" } },
            { type: "seg", text: { en: "Bank of America warned the AI capex cycle could peak early and flagged defensive stocks.", zh: "美银警告AI资本开支周期或提前见顶，看好防御股。" }, what_it_means: { en: "Some strategists see a rotation coming.", zh: "部分策略师预计轮动将至。" }, why_it_happened: { en: "Hyper-scaler capex approaches 1.3 trillion dollars in 2027.", zh: "超大规模厂商2027年资本开支逼近1.3万亿美元。" }, where_it_leads: { en: "Utilities and staples may catch bids.", zh: "公用事业与必需消费或获资金。" } },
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
          id: "cu1", category: "china_us", source: "路透社",
          parts: [
            { type: "seg", text: { en: "US congressional draft legislation would tighten chip and compute export controls and pressure third parties to comply.", zh: "美国会法案文本拟加严芯片与算力对华出口管制，并胁迫第三方配合。" }, what_it_means: { en: "Tech restrictions risk becoming permanent law.", zh: "科技限制或上升为法律固化。" }, why_it_happened: { en: "Lawmakers cited model-distillation and chip-security concerns.", zh: "议员以模型蒸馏与芯片安全为由。" }, where_it_leads: { en: "China pledged firm countermeasures if enacted.", zh: "中方誓言若成法将坚决反制。" } },
            { type: "seg", text: { en: "Trump said he supports easing chip exports, arguing China would build its own chips anyway.", zh: "特朗普表示支持放松芯片出口，称中国无论如何都会自研芯片。" }, what_it_means: { en: "The executive and Congress are pulling in opposite directions.", zh: "行政部门与国会方向相左。" }, why_it_happened: { en: "He framed himself as a free-market advocate.", zh: "他以自由市场主义者自居。" }, where_it_leads: { en: "Policy uncertainty will persist into 2027.", zh: "政策不确定性将延续至2027年。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "cu2", category: "china_us", source: "澎湃新闻",
          parts: [
            { type: "seg", text: { en: "The US Commerce Department added four categories of quantum and semiconductor items to export controls.", zh: "美国商务部对量子与半导体四类物项新增出口管制。" }, what_it_means: { en: "The tech war is broadening into new frontiers.", zh: "科技战扩展至新领域。" }, why_it_happened: { en: "Officials invoked national security, drawing Chinese protests.", zh: "美方以国家安全为由，引发中方抗议。" }, where_it_leads: { en: "Beijing said it will take necessary measures.", zh: "中方表示将采取必要措施。" } },
            { type: "seg", text: { en: "The two sides are discussing an extension of the trade truce, with a new round of talks expected before January 10.", zh: "双方就贸易休战延期磋商，新一轮经贸会谈料在1月10日前举行。" }, what_it_means: { en: "A stable trading relationship remains the base case.", zh: "稳定贸易关系仍是基准情形。" }, why_it_happened: { en: "Analysts say a return to 2025-style conflict is unlikely.", zh: "分析人士认为重演2025年剧烈冲突可能性低。" }, where_it_leads: { en: "Rare earths and chip cooperation are the key bargaining chips.", zh: "稀土与芯片合作是关键筹码。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        {
          id: "gp1", category: "geopolitics", source: "新华社",
          parts: [
            { type: "seg", text: { en: "Iran said ships that dock in Israeli ports will be barred from the Strait of Hormuz for two years from January 1.", zh: "伊朗称2027年1月1日起，停靠以色列港口的船只两年内禁止通行霍尔木兹海峡。" }, what_it_means: { en: "A key energy chokehold is being weaponized.", zh: "关键能源咽喉要道被武器化。" }, why_it_happened: { en: "The US-Israel-Iran conflict continues to escalate.", zh: "美以伊冲突持续升级。" }, where_it_leads: { en: "Shipping insurance and oil prices face upward pressure.", zh: "航运保险与油价面临上行压力。" } },
            { type: "seg", text: { en: "Multiple tankers struck mines and caught fire in the strait, with six in a single day.", zh: "多艘油轮在海峡触雷起火，一天内多达六艘。" }, what_it_means: { en: "Energy supply risk is material, not theoretical.", zh: "能源供应风险真实存在。" }, why_it_happened: { en: "Iran stepped up maritime control of the waterway.", zh: "伊朗加强对该水道海上管控。" }, where_it_leads: { en: "Brent above 89 dollars reflects the premium.", zh: "布伦特原油站上89美元反映风险溢价。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "gp2", category: "geopolitics", source: "澎湃新闻",
          parts: [
            { type: "seg", text: { en: "Iran's Revolutionary Guards said they destroyed a US drone communications center in Kuwait in retaliation.", zh: "伊朗革命卫队称摧毁科威特一处美军无人机通信中心以报复。" }, what_it_means: { en: "The conflict is spreading beyond Iran's borders.", zh: "冲突外溢至伊朗境外。" }, why_it_happened: { en: "US and Israeli strikes targeted an Iranian island.", zh: "美以空袭伊朗岛屿引发反击。" }, where_it_leads: { en: "Gulf states face growing collateral risk.", zh: "海湾国家面临更大波及风险。" } },
            { type: "seg", text: { en: "Israeli artillery accidentally hit a UN position in Syria, killing peacekeepers.", zh: "以军炮火误击叙利亚境内联合国阵地，造成维和人员死亡。" }, what_it_means: { en: "Diplomatic fallout is widening.", zh: "外交后果扩大。" }, why_it_happened: { en: "A mis-aimed shell landed in a UN buffer zone.", zh: "一枚炮弹误落联合国缓冲区。" }, where_it_leads: { en: "International pressure on Israel may intensify.", zh: "国际社会对以压力或加大。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        {
          id: "io1", category: "intl_orgs", source: "联合国",
          parts: [
            { type: "seg", text: { en: "The International Maritime Organization reported over 150 attacks in the Gulf since February, killing 26 seafarers.", zh: "国际海事组织称2月以来海湾发生逾150起袭击，26名海员死亡。" }, what_it_means: { en: "Maritime security is deteriorating sharply.", zh: "海上安全急剧恶化。" }, why_it_happened: { en: "The Iran conflict has targeted commercial shipping.", zh: "伊朗冲突瞄准商业航运。" }, where_it_leads: { en: "Freight and insurance costs will stay elevated.", zh: "运费与保险成本将维持高位。" } },
            { type: "seg", text: { en: "Iran said it would reopen the strait if the US honors a prior memorandum.", zh: "伊朗表示若美方履行此前谅解备忘录，将重新开放海峡。" }, what_it_means: { en: "A diplomatic off-ramp exists but is fragile.", zh: "外交出路存在但脆弱。" }, why_it_happened: { en: "Both sides are testing negotiating positions.", zh: "双方都在试探谈判立场。" }, where_it_leads: { en: "Any reopening would relieve oil risk premiums.", zh: "重开缓解油价风险溢价。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        {
          id: "pr1", category: "political_risk", source: "金融时报",
          parts: [
            { type: "seg", text: { en: "Democratic midterm gains raised the prospect of tougher AI and tech regulation in the US.", zh: "民主党中期选举胜选提升美国收紧AI与科技监管的可能。" }, what_it_means: { en: "Regulatory risk is back on tech valuations.", zh: "监管风险重回科技股估值。" }, why_it_happened: { en: "Lawmakers are scrutinizing Nvidia and chip export lapses.", zh: "议员审查英伟达与芯片出口疏漏。" }, where_it_leads: { en: "Compliance costs for tech firms will rise.", zh: "科技企业合规成本上升。" } },
            { type: "seg", text: { en: "Trump publicly pressured the Fed to cut rates, criticizing its independence.", zh: "特朗普公开施压美联储降息，批评其独立性。" }, what_it_means: { en: "Central-bank credibility faces political headwinds.", zh: "央行信誉面临政治逆风。" }, why_it_happened: { en: "The White House wants easier policy to boost growth.", zh: "白宫希望宽松政策支持增长。" }, where_it_leads: { en: "Markets may demand a risk premium on US assets.", zh: "市场或要求美国资产风险溢价。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "pr2", category: "political_risk", source: "新华社",
          parts: [
            { type: "seg", text: { en: "Trump reaffirmed the one-China principle, saying chips are made in Taiwan, China.", zh: "特朗普重申一个中国原则，称芯片是在中国台湾生产。" }, what_it_means: { en: "The remark supports cross-strait stability.", zh: "该表态有利于台海稳定。" }, why_it_happened: { en: "It followed a fourth leaders' meeting this year.", zh: "此表态源于年内第四次元首会晤。" }, where_it_leads: { en: "Reduced tensions benefit regional equities.", zh: "紧张缓和利好区域股市。" } },
            { type: "seg", text: { en: "France's political uncertainty was cited as delaying its economic recovery.", zh: "法国政治不确定性被认为 delaying 其经济复苏。" }, what_it_means: { en: "Domestic politics is a growing European risk.", zh: "国内政治成为欧洲日益上升的风险。" }, why_it_happened: { en: "Fiscal disputes and weak growth undermine confidence.", zh: "财政争议与疲弱增长打击信心。" }, where_it_leads: { en: "French assets may lag peers.", zh: "法国资产或落后于同业。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        {
          id: "fx1", category: "forex", source: "新华财经",
          parts: [
            { type: "seg", text: { en: "The dollar index topped 105 after the Fed's hawkish turn, and USD/JPY broke 160 to reach 161.", zh: "美联储转鹰后美元指数突破105，美元兑日元破160触及161。" }, what_it_means: { en: "A higher-for-longer Fed is lifting the greenback.", zh: "更高更久的利率推动美元走强。" }, why_it_happened: { en: "Rate-differential expectations widened in the dollar's favor.", zh: "利差预期向美元倾斜。" }, where_it_leads: { en: "Asian currencies face continued depreciation pressure.", zh: "亚洲货币面临持续贬值压力。" } },
            { type: "seg", text: { en: "The yuan held near 6.68 against the dollar, with the CFETS index at a 2022 high.", zh: "人民币兑美元维持在6.68附近，CFETS指数创2022年以来新高。" }, what_it_means: { en: "The yuan is remarkably resilient despite a strong dollar.", zh: "强美元下人民币韧性凸显。" }, why_it_happened: { en: "Year-end settlement demand and supply-demand support helped.", zh: "年末结汇需求与供求支撑。" }, where_it_leads: { en: "Dollar strength may test the currency in early 2027.", zh: "美元强势或在2027年初考验人民币。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "fx2", category: "forex", source: "汇通网",
          parts: [
            { type: "seg", text: { en: "The PBOC set the yuan midpoint at 6.7061, while the euro traded near 1.079 and sterling near 1.29.", zh: "人民币中间价报6.7061，欧元兑美元约1.079，英镑约1.29。" }, what_it_means: { en: "Major non-dollar currencies remain on the back foot.", zh: "主要非美货币仍承压。" }, why_it_happened: { en: "Divergent central-bank paths favor the dollar.", zh: "央行政策路径分化利好美元。" }, where_it_leads: { en: "FX volatility will stay elevated into 2027.", zh: "外汇波动将延续至2027年。" } },
            { type: "seg", text: { en: "Japan's finance ministry warned it may intervene if yen weakness accelerates.", zh: "日本财务省警告若日元贬值加速可能干预。" }, what_it_means: { en: "160-162 is a key policy zone for the yen.", zh: "160至162是日元关键政策区间。" }, why_it_happened: { en: "The BOJ hike failed to lift the yen meaningfully.", zh: "央行加息未能显著提振日元。" }, where_it_leads: { en: "Intervention risk is rising.", zh: "干预风险上升。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] }
    }
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,619.74", change: "+0.10%", up: true, points: [3600,3610,3618,3615,3622,3616,3620] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,722.55", change: "-0.84%", up: false, points: [10820,10800,10780,10790,10760,10740,10723] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,338.39", change: "-1.19%", up: false, points: [2370,2365,2360,2352,2348,2342,2338] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,006.64", change: "+0.61%", up: true, points: [21870,21900,21880,21920,21960,21980,22007] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,258.07", change: "+0.01%", up: true, points: [7230,7240,7250,7245,7255,7252,7258] },
      { name: { en: "Nasdaq 100", zh: "纳斯达克100" }, value: "24,063.38", change: "+0.16%", up: true, points: [23950,23980,24000,23990,24020,24040,24063] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "50,735.17", change: "-0.01%", up: false, points: [50720,50740,50750,50730,50745,50738,50735] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,453.00", change: "+1.20%", up: true, points: [2420,2428,2435,2432,2442,2448,2453] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "60,482.35", change: "+1.20%", up: true, points: [59700,59850,59900,60100,60200,60350,60482] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,150.48", change: "-0.06%", up: false, points: [5160,5155,5148,5152,5145,5153,5150] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "643.73", change: "+1.10%", up: true, points: [635,637,636,639,641,642,644] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "25,169.00", change: "+1.40%", up: true, points: [24800,24880,24950,24920,25050,25100,25169] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,604.86", change: "+0.90%", up: true, points: [10500,10520,10540,10530,10560,10580,10605] }
    ]
  },
  links: [
    { title: { en: "2027 Outlook", zh: "2027年展望" }, desc: { en: "BlackRock Investment Institute's annual global market outlook", zh: "贝莱德投资研究所年度全球市场展望" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute/publications/global-outlook" },
    { title: { en: "2027 Investment Outlooks", zh: "2027投资展望" }, desc: { en: "Goldman Sachs insights and long-term investment themes", zh: "高盛洞察与长期投资主题" }, link: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks", institution: "Goldman Sachs", has_pdf: true, pdf_url: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks" },
    { title: { en: "Global Research", zh: "全球研究" }, desc: { en: "JPMorgan's global research and market intelligence", zh: "摩根大通全球研究与市场情报" }, link: "https://www.jpmorgan.com/insights/global-research", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights/global-research" },
    { title: { en: "Ideas", zh: "观点" }, desc: { en: "Morgan Stanley's latest strategy and market ideas", zh: "摩根士丹利最新策略与市场观点" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas" },
    { title: { en: "Market Insights", zh: "市场洞察" }, desc: { en: "UBS global research and investment insights", zh: "瑞银全球研究与投资洞察" }, link: "https://www.ubs.com/global/en/insights.html", institution: "UBS", has_pdf: true, pdf_url: "https://www.ubs.com/global/en/insights.html" },
    { title: { en: "Investment Institute", zh: "投资研究所" }, desc: { en: "Deutsche Bank's research and investment views", zh: "德意志银行研究与投资观点" }, link: "https://www.db.com/insights/", institution: "Deutsche Bank", has_pdf: false, pdf_url: "" },
    { title: { en: "Citi GPS", zh: "花旗全球视角" }, desc: { en: "Citi's global perspectives and thematic research", zh: "花旗全球视角与主题研究" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: false, pdf_url: "" },
    { title: { en: "Nomura Research", zh: "野村研究" }, desc: { en: "Nomura's global market research and outlook", zh: "野村全球市场研究与展望" }, link: "https://www.nomuraholdings.com/research/", institution: "Nomura", has_pdf: false, pdf_url: "" },
    { title: { en: "Barclays Insights", zh: "巴克莱洞察" }, desc: { en: "Barclays' economic and market research", zh: "巴克莱经济与市场研究" }, link: "https://www.barclays.com/insights/", institution: "Barclays", has_pdf: false, pdf_url: "" },
    { title: { en: "Bernstein Research", zh: "伯恩斯坦研究" }, desc: { en: "Bernstein's sector and strategy research", zh: "伯恩斯坦行业与策略研究" }, link: "https://www.bernstein.com/insights", institution: "Bernstein", has_pdf: false, pdf_url: "" },
    { title: { en: "PIMCO Outlook", zh: "PIMCO展望" }, desc: { en: "PIMCO's cyclical and secular bond outlook", zh: "PIMCO周期性与长期债券展望" }, link: "https://www.pimco.com/insights/", institution: "PIMCO", has_pdf: true, pdf_url: "https://www.pimco.com/insights/" },
    { title: { en: "HSBC Global Research", zh: "汇丰全球研究" }, desc: { en: "HSBC's global economics and market research", zh: "汇丰全球经济与市场研究" }, link: "https://www.hsbc.com/insights", institution: "HSBC", has_pdf: false, pdf_url: "" },
    { title: { en: "中信证券研究", zh: "中信证券研究" }, desc: { en: "CITIC Securities strategy and macro research", zh: "中信证券策略与宏观研究" }, link: "https://www.citics.com/", institution: "中信证券", has_pdf: false, pdf_url: "" },
    { title: { en: "世界黄金协会", zh: "世界黄金协会" }, desc: { en: "World Gold Council gold demand trends and outlook", zh: "世界黄金协会黄金需求趋势与展望" }, link: "https://www.gold.org/goldhub/research", institution: "World Gold Council", has_pdf: true, pdf_url: "https://www.gold.org/goldhub/research/gold-demand-trends" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "AI & US Growth", zh: "AI与美国经济" }, source: "高盛", title: { en: "AI Cooling Hits Markets Harder Than GDP", zh: "AI降温对市场冲击大于对GDP" }, view: { en: "Goldman cut 2027 Q4 US growth to 2.0% and raised recession odds to 20%. AI adds only 0.2pp directly to GDP, but a stock selloff could subtract up to 1.25pp via wealth effects.", zh: "高盛将2027年四季度美国增速下调至2.0%，衰退概率升至20%。AI对GDP直接拉动仅0.2个百分点，但股市抛售通过财富效应或拖累1.25个百分点。" }, implication: { en: "Hedge equity risk with duration; favor low-AI-dependency sectors.", zh: "用久期对冲股票风险，偏好低AI依赖板块。" } },
      { id: "mv2", theme: { en: "Fed Path", zh: "美联储路径" }, source: "摩根士丹利", title: { en: "Hawkish Peak Is In; Buy the Dip", zh: "鹰派已见顶，逢低买入" }, view: { en: "Wilson argues the Fed's hawkish stance has peaked. Two-year yields fell post-meeting despite a hawkish dot plot, showing investors focus on Warsh's financial-conditions comments.", zh: "威尔逊认为美联储鹰派立场已见顶。会后两年期收益率不升反降，显示投资者更关注沃什对金融条件的表态。" }, implication: { en: "Use index dips as staged entry points; earnings remain solid.", zh: "利用回调分批建仓，盈利基础仍稳固。" } },
      { id: "mv3", theme: { en: "2027 US Outlook", zh: "2027美国展望" }, source: "摩根大通", title: { en: "Benign Slowdown, Not Recession", zh: "温和减速而非衰退" }, view: { en: "JPMorgan, BofA and Morgan Stanley see 2027 US growth at 1.9%-2.5%, below 2026's 2.6%. AI spending slows benignly; unemployment holds near 4.1%.", zh: "摩根大通、美银与摩根士丹利预计2027年美国增速1.9%-2.5%，低于2026年的2.6%。AI支出良性放缓，失业率维持4.1%附近。" }, implication: { en: "Position for trend growth with disinflation, not a hard landing.", zh: "按趋势增长加温和去通胀布局，而非硬着陆。" } },
      { id: "mv4", theme: { en: "A-Share Strategy", zh: "A股策略" }, source: "中信证券", title: { en: "Wait for Risk to Clear; Quality Dividend as Base", zh: "等待风险落地，红利为底仓" }, view: { en: "Institutions are underweight but not capitulating. Stabilization ETFs provide a floor while margin buying weakens; a short-term squeeze is unlikely. Year-end unlocks cap upside.", zh: "机构仓位低但非主动大幅减仓。稳市ETF托底而两融走弱，短期难现逼空，年末解禁压制上行。" }, implication: { en: "Use quality and quasi-dividend names as a cross-year base.", zh: "以质量与类红利资产作为跨年底仓。" } },
      { id: "mv5", theme: { en: "China Policy", zh: "中国政策" }, source: "广发证券", title: { en: "Policy Signal Lifts Odds of a Rebound", zh: "政策信号提升反弹概率" }, view: { en: "Recent central meetings signaled market support, improving fund-flow expectations and raising the chance of an oversold rebound over the next quarter.", zh: "中央重要会议释放稳市信号，改善资金面预期，未来一季度超跌反弹概率提升。" }, implication: { en: "Deploy into AI applications and domestic substitution in December.", zh: "12月布局AI应用与国产替代。" } },
      { id: "mv6", theme: { en: "Eurozone Equities", zh: "欧元区股票" }, source: "瑞银", title: { en: "Stay Positive on Europe", zh: "继续看多欧洲" }, view: { en: "UBS remains positive on eurozone equities, citing resilient earnings, an ongoing cyclical improvement and reasonable valuations despite the AI-led selloff.", zh: "瑞银维持看多欧元区股票，理由为盈利韧性、周期性改善与合理估值。" }, implication: { en: "Favor banks and industrials on relative valuation.", zh: "相对估值下偏好银行与工业股。" } },
      { id: "mv7", theme: { en: "Rates & Bonds", zh: "利率与债券" }, source: "高盛", title: { en: "Duration's Hedging Value Is Rising", zh: "久期对冲价值上升" }, view: { en: "Goldman says medium- and long-term Treasury yields are more likely to fall. TIPS real yields above 2.5% offer attractive hedging as inflation or growth shocks hit.", zh: "高盛认为中长期美债收益率下行概率更大。TIPS实际收益率超2.5%，提供有吸引力的对冲。" }, implication: { en: "Raise bond allocations as an effective equity hedge.", zh: "提高债券配置作为有效的股票对冲。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "AI Semiconductors", zh: "AI半导体" }, source: "高盛", title: { en: "Capex Peak in 2028, Mix Shifts", zh: "资本开支2028见顶，结构转变" }, view: { en: "Goldman sees hyperscaler capex at 800B/1.2T/1.4T USD in 2026/27/28 (+100%/+54%/+12%). AI revenue must reach 350B USD a year to break even on depreciation.", zh: "高盛预计超大规模厂商2026/27/28年资本开支8000亿/1.2万亿/1.4万亿美元（增100%/54%/12%）。AI年收入需达3500亿美元方能覆盖折旧。" }, },
      { id: "iv2", theme: { en: "AI Infrastructure", zh: "AI基础设施" }, source: "摩根士丹利", title: { en: "Capex Still Climbing Into 2028", zh: "资本开支升至2028年" }, view: { en: "Morgan Stanley forecasts global AI infrastructure capex at 1.703T USD in 2027 and 1.815T in 2028, above consensus, but flags a widening gap to monetization.", zh: "摩根士丹利预计2027年全球AI基础设施资本开支1.703万亿美元、2028年1.815万亿美元，高于预期，但警示变现差距扩大。" }, },
      { id: "iv3", theme: { en: "Memory / HBM", zh: "存储/HBM" }, source: "摩根大通", title: { en: "Benign Slowdown in AI Spending", zh: "AI支出良性放缓" }, view: { en: "JPMorgan expects 2027 AI spending to slow benignly. SK Hynix, Samsung and Micron are competing for Nvidia's 16-layer HBM4 orders, giving the buyer pricing power.", zh: "摩根大通预计2027年AI支出良性放缓。SK海力士、三星与美光竞逐英伟达16层HBM4订单，买方具议价权。" }, },
      { id: "iv4", theme: { en: "Custom Silicon", zh: "定制芯片" }, source: "伯恩斯坦", title: { en: "Inference Demand Outstrips Supply", zh: "推理需求超过供给" }, view: { en: "Broadcom's AI semiconductor revenue rose 245% to 22.3B USD and it lifted 2027 AI guidance to 125B, showing custom XPUs are taking share from merchant GPUs.", zh: "博通AI半导体营收增245%至223亿美元，并将2027年AI指引上调至1250亿美元，显示定制XPU正抢占份额。" }, },
      { id: "iv5", theme: { en: "Semiconductor Equipment", zh: "半导体设备" }, source: "中信建投", title: { en: "Domestic Substitution Accelerates", zh: "国产替代加速" }, view: { en: "Tightened US export controls are pushing Chinese chipmakers toward domestic equipment and materials, creating orders for local suppliers across the value chain.", zh: "美国出口管制收紧推动中国芯片厂转向国产设备材料，为本土供应链创造订单。" }, },
      { id: "iv6", theme: { en: "Power & Grid", zh: "电力与电网" }, source: "中银证券", title: { en: "AI Data Centers Strain Power Supply", zh: "AI数据中心考验电力供应" }, view: { en: "AI data-center buildout is constrained by land, power and capital, not just chips. Grid and power-equipment demand has structural support through 2027.", zh: "AI数据中心建设受土地、电力与资本而非仅芯片制约。电网与电力设备需求到2027年具结构性支撑。" }, }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Global central banks moved in unison this month: the Fed, ECB and BOJ all hiked, while the Bank of England surprised with a hold. The common driver is sticky, energy-influenced inflation that has proved more persistent than expected.", zh: "本月全球央行同步行动：美联储、欧洲央行与日本央行均加息，英国央行意外按兵不动。共同驱动是受能源影响、比预期更持久的通胀。" },
      { en: "Equities have taken the hawkish turn in stride, with AI leaders rebounding sharply after a five-day slide. But the rally is narrow, and strategists from Goldman to Morgan Stanley warn that the real test is whether AI capex converts into revenue.", zh: "股市消化鹰派转向，AI龙头在连跌五日后强劲反弹。但涨势集中，高盛到摩根士丹利均警示真正考验在于AI资本开支能否转化为收入。" },
      { en: "China is leaning on policy to stabilize equities, with the national team, Huijin and a more proactive 2027 fiscal stance providing a floor. A-share strategy favors quality dividends as a base, with AI applications and domestic substitution as the growth tilt.", zh: "中国以政策稳市，国家队、汇金与更积极的2027年财政提供支撑。A股策略以优质红利为底仓，AI应用与国产替代为进攻方向。" },
      { en: "Geopolitical risk is rising as the Iran conflict threatens the Strait of Hormuz, keeping oil risk premiums elevated. Gold, the dollar and duration remain the principal hedges into year-end.", zh: "伊朗冲突威胁霍尔木兹海峡，地缘风险上升，油价风险溢价维持高位。黄金、美元与久期是年末主要对冲工具。" }
    ]
  }
};
