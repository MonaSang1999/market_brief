const BRIEF_DATA = {
  date: { en: "December 20, 2026", zh: "2026年12月20日" },
  headline: {
    en: "Global central banks tighten in unison as an AI-financing reckoning tests risk appetite; China writes market stabilization into its policy playbook.",
    zh: "全球央行同步收紧，AI融资可持续性拷问风险偏好；中国将稳市机制首次写入年度政策部署。"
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
        id: "cn1", category: "capital_market", source: "新华社",
        investment_advice: { en: "Treat stabilization as a floor, not a floor-price guarantee; favor quality over index beta.", zh: "把稳市当底部而非指数担保，配置重质轻量。" },
        parts: [
          { type: "seg", text: { en: "The Central Economic Work Conference writes market stabilization into its annual plan for the first time, folding it under 'balancing development and security.'", zh: "中央经济工作会议首次将完善资本市场稳市机制写入年度部署，纳入统筹发展和安全框架。" }, what_it_means: { en: "Stability shifts from ad-hoc rescue to standing, rule-based architecture.", zh: "维稳从临时救火转为常态化制度安排。" }, why_it_happened: { en: "A-shares fell ~8.6% in 2026 as the AI-led rally reversed, with 250m retail accounts now tied to index moves.", zh: "A股年内跌约8.6%，AI行情回落，2.5亿账户与指数直接挂钩。" }, where_it_leads: { en: "Expect a scenario-toolkit—trading, IPO pacing, long-money incentives—rather than a single price target.", zh: "后续或落地交易、发行、长钱入市等一揽子工具。" } },
          { type: "seg", text: { en: "The PBOC pledges to support Central Huijin's 'quasi-stabilization fund' role and both capital-market lending facilities.", zh: "央行表态支持中央汇金发挥类平准基金功能，用好两项资本市场货币政策工具。" }, what_it_means: { en: "Policy bottom is backed by an explicit liquidity channel, not just rhetoric.", zh: "政策底有了明确资金通道支撑。" }, why_it_happened: { en: "Funds became permanent in November with the relending rate cut to 1%; swap facilities reached 105bn yuan.", zh: "11月再贷款转为长期安排、利率降至1%，互换便利已投放1050亿元。" }, where_it_leads: { en: "Watch ETF net subscriptions and buyback volume as the real-time gauge of deployment.", zh: "以ETF净申购和回购增持额跟踪资金落地节奏。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn2", category: "capital_market", source: "中国证券报",
        investment_advice: { en: "Barbell: high-dividend utilities/banks on one end, domestic compute and semis on the other.", zh: "杠铃配置：一端红利公用与银行，一端国产算力与半导体。" },
        parts: [
          { type: "seg", text: { en: "The CSRC says it will further '健全用好稳市机制' and deepen investment-financing reform, including IPO and margin counter-cyclical controls.", zh: "证监会提出进一步健全用好稳市机制，深化投融资综合改革，加强IPO与两融逆周期调节。" }, what_it_means: { en: "Issuance pace will flex with market capacity rather than run on autopilot.", zh: "发行节奏将随市场承受力动态调节。" }, why_it_happened: { en: "Regulators want to break the 'fall–margin call–further fall' loop after volatile second-half trading.", zh: "监管意在切断下跌—平仓—再下跌的负反馈。" }, where_it_leads: { en: "Lower margin floor (80%) and 1% relending lower the cost of leveraged, long-horizon capital.", zh: "保证金降至80%、再贷款降至1%，降低长钱杠杆成本。" } },
          { type: "seg", text: { en: "Sci-tech board hits 619 listings with >13tn yuan market cap; sci-tech bonds reach ~4.42tn yuan.", zh: "科创板上市公司达619家、总市值超13万亿元；科创债规模约4.42万亿元。" }, what_it_means: { en: "Direct financing is rotating toward hard tech via both equity and debt rails.", zh: "股权与债券双轨并行，直接融资向硬科技倾斜。" }, why_it_happened: { en: "The 'Sci-Tech Board 8' and bond 'tech board' opening widened channels for unprofitable and R&D-heavy firms.", zh: "科创板八条与债市科技板拓宽了未盈利及重研发企业通道。" }, where_it_leads: { en: "M&A exits and data-centre REITs are the next frontier for recycling tech capital.", zh: "并购退出与数据中心REITs是科技资本循环下一站。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn3", category: "capital_market", source: "财联社",
        investment_advice: { en: "Favor ETF beneficiaries and brokers with strong buyback pipelines; avoid thinly traded small caps.", zh: "利好ETF与回购链条券商，回避流动性差的小盘。" },
        parts: [
          { type: "seg", text: { en: "Q4 stock-ETF net inflows top 788.7bn yuan, lifting total AUM to 3.1tn yuan; buybacks since October exceed 60bn.", zh: "四季度股票型ETF净流入约7887亿元，规模增至3.1万亿元；10月以来回购增持超600亿元。" }, what_it_means: { en: "Passive and stabilization money is now the marginal price-setter.", zh: "被动与稳市资金成为边际定价力量。" }, why_it_happened: { en: "National-team buying and the relending tool channel cheap, patient capital into broad indices.", zh: "国家队与再贷款工具将低成本长期资金导入宽基。" }, where_it_leads: { en: "New money tilts from CSI 300 toward ChiNext and STAR 50, lifting growth beta.", zh: "增量从沪深300转向创业板与科创50，成长弹性提升。" } },
          { type: "seg", text: { en: "Star-market IPO Xihe Technology prices at 89.31 yuan; Deco Lead plans a 1.2bn-yuan convertible for AI optical links.", zh: "羲禾科技科创板IPO定价89.31元；德科立拟发12亿元可转债投向AI光连接。" }, what_it_means: { en: "Primary markets stay open despite secondary weakness, channeling savings into capex.", zh: "二级虽弱，一级融资通道仍畅通，储蓄转向资本开支。" }, why_it_happened: { en: "Policy explicitly steers financing toward self-reliance in compute, optics and semiconductors.", zh: "政策明确引导融资投向算力、光通信与半导体自主可控。" }, where_it_leads: { en: "Watch M&A deals like Galaxy Micro's 97m-yuan IGBT acquisition as consolidation accelerates.", zh: "关注银河微电9713万元收购陆芯等整合案例。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn4", category: "stock", source: "证券时报",
        investment_advice: { en: "Stay selectively long communication and dividend plays; avoid chasing crowded themes into year-end.", zh: "逢低布局通信与红利，年末勿追高拥挤题材。" },
        parts: [
          { type: "seg", text: { en: "The Shanghai Composite closed the week near 3,620, down ~1.5% in December; on Dec 16 communications led at +2.69% while beauty care fell 2.94%.", zh: "沪指周收于3620点附近、12月累跌约1.5%；16日通信涨2.69%领涨，美容护理跌2.94%。" }, what_it_means: { en: "Index stability masks violent sector rotation under low volume.", zh: "指数平稳掩盖缩量下的剧烈板块轮动。" }, why_it_happened: { en: "Overseas AI de-rating and year-end position squaring dominate a market awaiting policy follow-through.", zh: "海外AI杀估值与年末调仓主导，市场等待政策落地。" }, where_it_leads: { en: "Structural, not index, returns remain the playbook into the spring.", zh: "春季行情仍以结构而非指数机会为主。" } },
          { type: "seg", text: { en: "Hainan free-trade-zone names and power stocks surged on holiday and cold-wave demand, while property names hit limit-down.", zh: "海南自贸区与电力股受假期及寒潮需求涨停，地产股跌停。" }, what_it_means: { en: "Money chases policy and weather catalysts, not broad earnings upgrades.", zh: "资金追逐政策与天气催化，而非盈利普遍上修。" }, why_it_happened: { en: "Turnover shrank ~60bn yuan to 833.8bn at midday, signaling stock-picking over risk-on.", zh: "半日成交缩量约600亿元至8338亿元，资金精选个股。" }, where_it_leads: { en: "Expect high-low switching to persist until earnings visibility improves in Q1.", zh: "一季度盈利明朗前高低切换延续。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn5", category: "stock", source: "财联社",
        investment_advice: { en: "Use bank and state-owned dividend strength as ballast; treat tech hardware rebounds as tactical.", zh: "以银行与央企红利压舱，科技硬件反弹视为战术性。" },
        parts: [
          { type: "seg", text: { en: "Hong Kong's five big state banks rose over 2% and HSBC gained 1.7%, even as large-cap tech lagged.", zh: "港股中农工建交五大行涨超2%、汇控涨1.7%，大型科网相对滞后。" }, what_it_means: { en: "Southbound money is rotating from growth platforms into yield and value.", zh: "南向资金从成长平台转向红利价值。" }, why_it_happened: { en: "Southbound flows bought a fifth straight session, ~33bn港元 over five days, buying the dip.", zh: "南向连续五日净买入近330亿港元，逢跌布局。" }, where_it_leads: { en: "Dividend and buyback narratives gain traction as rate paths stay elevated globally.", zh: "全球利率偏高使红利与回购叙事更受青睐。" } },
          { type: "seg", text: { en: "The Hang Seng snapped a three-day slide to close around 22,000, recovering to roughly April-2025 levels.", zh: "恒指三连跌后微涨收于2.2万点附近，回到2025年4月水平。" }, what_it_means: { en: "Valuation support is real but upside needs an earnings catalyst.", zh: "估值支撑确实，但上行需盈利催化。" }, why_it_happened: { en: "US AI euphoria failed to transmit, leaving HK tech flat and banks to carry the index.", zh: "美股AI行情未能传导，港股科技平淡、银行扛指数。" }, where_it_leads: { en: "Watch for policy-driven re-rating of platform names into 2027.", zh: "关注平台股在2027年的政策驱动重估。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn6", category: "stock", source: "上海证券报",
        investment_advice: { en: "Position for equipment and materials self-reliance rather than pure AI hardware beta.", zh: "布局设备材料国产替代，而非单纯AI硬件贝塔。" },
        parts: [
          { type: "seg", text: { en: "Domestic AI accelerator chips lifted share to nearly 64% in H1 from ~40% a year earlier, brokerages note.", zh: "券商指国产AI加速芯片上半年份额由约四成升至近64%。" }, what_it_means: { en: "Substitution is now an earnings story, not just a theme.", zh: "国产替代已从题材走向业绩兑现。" }, why_it_happened: { en: "Tighter US export controls on chips and compute raised the urgency of domestic supply.", zh: "美方收紧芯片与算力出口管制，凸显自主供给紧迫。" }, where_it_leads: { en: "Equipment, materials and wafer-fab names are the preferred 2027 picks.", zh: "设备、材料与晶圆代工是2027年首选方向。" } },
          { type: "seg", text: { en: "Brokerages converge on 'barbell' and 'return to value' as non-AI sectors find a turn.", zh: "券商共识为杠铃与回归价值，非AI板块迎来转机。" }, what_it_means: { en: "Breadth widens beyond the crowded compute trade.", zh: "行情宽度从拥挤算力链扩散。" }, why_it_happened: { en: "AI investment growth is decelerating, pushing capital toward laggards and dividends.", zh: "AI投资增速放缓，资金转向滞涨与红利。" }, where_it_leads: { en: "Look to domestic compute gaps, physical AI and high-yield laggards.", zh: "关注国产算力缺口、物理AI与高股息滞涨股。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn7", category: "macro", source: "国家统计局",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "China released November activity data on Dec 15, with policymakers signaling 'moderately loose' money and more proactive, effective fiscal policy.", zh: "15日公布11月经济数据，政策延续适度宽松货币与更加积极有效财政。" }, what_it_means: { en: "Growth support is tilted to quality of spending over raw stimulus size.", zh: "稳增长更重支出效率而非刺激规模。" }, why_it_happened: { en: "The Politburo put expanding domestic demand and employment priority front and centre for 2027.", zh: "政治局将扩内需与就业优先置于2027年突出位置。" }, where_it_leads: { en: "Watch 'six networks' infrastructure, smart terminals and service consumption.", zh: "关注六张网基建、智能终端与服务消费。" } },
          { type: "seg", text: { en: "The CFETS renminbi index hit 105.92, a March-2022 high, with BIS and SDR baskets also at records.", zh: "CFETS人民币指数报105.92创2022年3月新高，BIS与SDR篮子齐创新高。" }, what_it_means: { en: "The yuan is firm on a trade-weighted basis despite a strong dollar.", zh: "美元走强下人民币一篮子仍走强。" }, why_it_happened: { en: "Year-end settlement demand and resilient supply surplus underpin the currency.", zh: "年末结汇需求与供应链韧性支撑汇率。" }, where_it_leads: { en: "A stable, firm yuan gives the PBOC room to ease without triggering outflows.", zh: "汇率稳中偏强为央行宽松腾出空间。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn8", category: "macro", source: "证券时报",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "The PBOC injected 900bn yuan on Dec 15 via 500bn six-month reverse repos and 400bn 14-day operations, a net drain of 100bn.", zh: "央行15日开展9000亿元逆回购，含5000亿六个月买断式与4000亿14天，净回笼1000亿元。" }, what_it_means: { en: "Year-end liquidity is being smoothed, not flooded.", zh: "跨年资金面以平滑为主，非大水漫灌。" }, why_it_happened: { en: "The central bank is covering tax-period and year-end funding needs while avoiding idle leverage.", zh: "兼顾税期与跨年备付，同时避免资金空转杠杆。" }, where_it_leads: { en: "Expect continued short-plus-medium tenor mix into the new year.", zh: "跨年后或延续短中期限组合投放。" } },
          { type: "seg", text: { en: "A-share new accounts reached 28.6m in the first ten months, 104% of all of 2025, taking the investor base to ~250m.", zh: "前10月A股新开户2862.65万户，为去年全年104%，投资者达约2.5亿。" }, what_it_means: { en: "A wider household stake raises the policy cost of sharp index swings.", zh: "居民广泛入市抬升剧烈波动的政策成本。" }, why_it_happened: { en: "Low deposit rates and a property downturn redirect savings into equities.", zh: "低存款利率与地产下行推动储蓄转向权益。" }, where_it_leads: { en: "Policy put options around the market are likely to be a durable feature.", zh: "市场政策底或成长期特征。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn9", category: "macro", source: "财新网",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "Goldman sets a 4,500 target for the CSI 300 by end-2027 and lifts H-shares to regional overweight; JPMorgan's base case is 4,800.", zh: "高盛给沪深300年底4500点目标并上调H股至超配；摩根大通基准4800点。" }, what_it_means: { en: "Foreign banks see valuation, not growth, as the main upside source.", zh: "外资认为上行主要来自估值修复而非增长。" }, why_it_happened: { en: "The CSI 300 trades near 9.8x forward earnings, about one standard deviation below its 10-year mean.", zh: "沪深300远期市盈率约9.8倍，低于十年均值一个标准差。" }, where_it_leads: { en: "Earnings delivery, not multiple expansion, is the consensus 2027 swing factor.", zh: "盈利兑现而非估值扩张是2027年共识变量。" } },
          { type: "seg", text: { en: "Morgan Stanley says the A-share bottom is largely in, forecasting 10% CSI 300 earnings growth and yuan at 6.6; UBS targets MSCI China at 76.", zh: "大摩称A股筑底基本完成，预计沪深300盈利增10%、人民币6.6；瑞银MSCI中国目标76。" }, what_it_means: { en: "The debate has moved from 'whether' to 'how' to allocate Chinese assets.", zh: "分歧从是否看多转向如何配置。" }, why_it_happened: { en: "Policy put, cheap valuations and export resilience have improved the risk-reward.", zh: "政策底、低估值与出口韧性改善风险收益比。" }, where_it_leads: { en: "Barbell allocations and stock-picking dominate institutional guidance.", zh: "杠铃配置与选股成为机构主线建议。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn10", category: "policy", source: "中国人民银行",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "At an IMF-hosted conference, Governor Pan said AI may lift productivity long-term but short-term can stoke investment and inflation.", zh: "潘功胜在IMF会议表示AI长期或提生产率，短期可能拉动投资、推升通胀。" }, what_it_means: { en: "The PBOC is formally putting AI into its monetary-policy framework.", zh: "央行首次在多边场合将AI纳入货币政策框架讨论。" }, why_it_happened: { en: "Some countries fund AI build-out with risky debt and shadow banking, creating cross-border spillovers.", zh: "部分国家以高风险借贷与影子银行支撑AI投资，风险可跨境外溢。" }, where_it_leads: { en: "Expect rules supporting equity and bond financing for AI firms.", zh: "后续或出台AI企业股权与债券融资支持细则。" } },
          { type: "seg", text: { en: "Pan reiterated 'moderately loose' policy and pledged to keep the yuan stable at equilibrium, guarding against short-term overshoot.", zh: "潘功胜重申适度宽松，保持人民币在合理均衡水平稳定、防范短期超调。" }, what_it_means: { en: "Easing is on, but FX discipline sets the pace.", zh: "宽松方向确定，但汇率约束决定节奏。" }, why_it_happened: { en: "A hawkish Fed and elevated dollar widen the external pressure on the yuan.", zh: "美联储偏鹰与强美元加大人民币外部压力。" }, where_it_leads: { en: "Rate cuts and RRR moves will be calibrated to FX and bank margins.", zh: "降息降准将兼顾汇率与银行息差。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn11", category: "policy", source: "证监会",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "CSRC chair Wu Qing pledged a 'combination punch': national-team support, fuller use of the two facilities, and stronger counter-cyclical IPO and margin tools.", zh: "吴清称将打好组合拳：发挥国家队作用、用足两项工具、加强IPO与两融逆周期调节。" }, what_it_means: { en: "Stabilization now means active liquidity supply, not only passive buying.", zh: "稳市从被动护盘转向主动供给流动性。" }, why_it_happened: { en: "The State Council and Politburo elevated market stability to a financial-security priority.", zh: "国常会与政治局将市场稳定升至金融安全议题。" }, where_it_leads: { en: "Watch for a rule-based, transparent stabilization framework with exit clauses.", zh: "关注规则化、透明化并含退出安排的稳市框架。" } },
          { type: "seg", text: { en: "China Huicheng and China Reform each added 100bn yuan of buyback-relending quota; relending rate cut to 1%.", zh: "中国国新、中国诚通各新增1000亿元增持回购再贷款额度，再利率降至1%。" }, what_it_means: { en: "State capital is being positioned as a shock absorber for concentrated selling.", zh: "国有资本被定位为集中抛压的缓冲器。" }, why_it_happened: { en: "Regulators want a predictable buffer against irrational panic and external shocks.", zh: "监管欲建立可预期的缓冲以应对非理性恐慌与外部冲击。" }, where_it_leads: { en: "Further long-money incentives and long-cycle performance metrics are likely.", zh: "后续或推长钱入市激励与长周期考核。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "cn12", category: "policy", source: "央视新闻",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "Thirteen agencies issued guidance to accelerate the nuclear-technology application industry, and corrugated-paper futures listed on Dec 18.", zh: "十三部门印发核技术应用产业指导意见；瓦楞原纸期货18日上市。" }, what_it_means: { en: "Policy is broadening the toolkit for strategic industries and risk management.", zh: "政策为战略产业与风险管理扩容工具。" }, why_it_happened: { en: "Authorities are cultivating new growth engines and hedging instruments amid a slow property cycle.", zh: "在地产慢周期中培育新增长点与套保工具。" }, where_it_leads: { en: "Expect more strategic futures and industry-specific support into 2027.", zh: "2027年或推更多战略期货与行业支持政策。" } },
          { type: "seg", text: { en: "The State Council launched a '15th Five-Year' upgrade of central-enterprise innovation consortia, adding nine groups in robotics, low-altitude and quantum.", zh: "国资委启动央企创新联合体升级，新建机器人、低空、量子等9个联合体。" }, what_it_means: { en: "State capital is being steered into frontier hard tech.", zh: "国有资本加速投向前沿硬科技。" }, why_it_happened: { en: "Self-reliance becomes central as external tech restrictions tighten.", zh: "外部技术限制收紧使自主可控上升为核心。" }, where_it_leads: { en: "Anchored procurement and R&D funding should de-risk these supply chains.", zh: "定向采购与研发资金将降低产业链风险。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      {
        id: "as1", category: "policy", source: "日本央行",
        parts: [
          { type: "seg", text: { en: "The BOJ raised its policy rate 25bp to 1.5% on a 7-2 vote—a third hike in 2026 and the highest since 1995.", zh: "日本央行7比2投票加息25基点至1.5%，为年内第三次、1995年以来最高。" }, what_it_means: { en: "Normalization is back on, with the bank signalling further gradual increases.", zh: "政策正常化重启，央行暗示将继续渐进加息。" }, why_it_happened: { en: "November core CPI hit 2.6% for a third month above target, with energy up 7.7%.", zh: "11月核心CPI达2.6%，连续三月超目标，能源涨7.7%。" }, where_it_leads: { en: "Markets price the next 25bp as early as March 2027, with real rates still low.", zh: "市场预计最快2027年3月再加息，实际利率仍低。" } },
          { type: "seg", text: { en: "Two dissenters argued for waiting to assess the lagged effect of prior hikes; the bank flagged Middle East, AI and FX as key risks.", zh: "两名委员主张观察此前加息滞后影响；央行列中东、AI与汇率为三大风险。" }, what_it_means: { en: "The hiking bias is clear but the pace is data-dependent.", zh: "加息方向明确但节奏取决于数据。" }, why_it_happened: { en: "A weak yen and high crude are feeding import prices into consumer inflation.", zh: "弱日元与高油价推动进口价格向消费端传导。" }, where_it_leads: { en: "A 10-year JGB yield near 2.7% and potential 3% test raise domestic financial-stability risk.", zh: "10年期日债收益率近2.7%、或测3%，抬升金融稳定风险。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as2", category: "macro", source: "TradingView",
        parts: [
          { type: "seg", text: { en: "Asian markets were mixed: Nikkei +1.12% to 60,436, KOSPI -0.19% to 5,144, Hang Seng +0.35% to 21,952, ASX 200 +0.73%.", zh: "亚太分化：日经涨1.12%至60436，韩综指跌0.19%至5144，恒指涨0.35%，澳指涨0.73%。" }, what_it_means: { en: "Rate decisions and position-squaring, not a unified macro signal, drive the tape.", zh: "行情由利率决议与调仓主导，而非统一宏观信号。" }, why_it_happened: { en: "Investors trimmed directional bets into the weekend after a central-bank-heavy week.", zh: "超级央行周后投资者周末前削减方向性押注。" }, where_it_leads: { en: "Thin year-end liquidity may amplify moves beyond the underlying news.", zh: "年末流动性清淡或放大波动。" } },
          { type: "seg", text: { en: "Japan's November core CPI accelerated to 2.6% from 2.2%, the fastest since November 2025 and a third straight month above 2%.", zh: "日本11月核心CPI由2.2%升至2.6%，为2025年11月来最快，连续三月超2%。" }, what_it_means: { en: "Wage-price pass-through is taking hold, validating the BOJ's tightening path.", zh: "工资—物价传导稳固，印证央行加息路径。" }, why_it_happened: { en: "Rising import prices, AI-related demand and a weak yen broadened pressures.", zh: "进口价、AI需求与弱日元推升物价。" }, where_it_leads: { en: "Spring wage negotiations and PPI will set the next policy inflection.", zh: "春斗薪资与PPI将决定下一政策拐点。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as3", category: "macro", source: "国际金融报",
        parts: [
          { type: "seg", text: { en: "The yen barely strengthened after the hike, with USD/JPY lingering near 161 as the move was fully priced.", zh: "加息后日元几未走强，美元兑日元仍在161附近，涨幅已充分定价。" }, what_it_means: { en: "Rate differentials, not the BOJ alone, will determine the yen's path.", zh: "汇率路径取决于利差而非央行单方行动。" }, why_it_happened: { en: "A hawkish Fed and a ~260bp US-Japan spread keep the dollar bid.", zh: "美联储偏鹰与约260基点美日利差支撑美元。" }, where_it_leads: { en: "Analysts see 154-163 for H1 2027, with intervention risk near 162.", zh: "机构看2027上半年154-163，162附近有干预风险。" } },
          { type: "seg", text: { en: "Thirteen major Japanese life insurers hold ~30.9tn yen of domestic bond unrealized losses, eroding equity-gains buffers.", zh: "13家日本寿险国内债券浮亏约30.9万亿日元，吞噬股票浮盈缓冲。" }, what_it_means: { en: "Rising yields create a structural mismatch on insurers' balance sheets.", zh: "收益率上行令寿险资产负债错配加剧。" }, why_it_happened: { en: "Years of ultra-low rates left long-duration bond holdings exposed to normalization.", zh: "长期超低利率使长久期债券在normalization中承压。" }, where_it_leads: { en: "A break above 3% yields could trigger Japanese selling of foreign long bonds.", zh: "收益率破3%或触发日资抛售海外长债。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as4", category: "stock", source: "腾讯新闻",
        parts: [
          { type: "seg", text: { en: "Hong Kong banks rallied—the big five state lenders +2%, HSBC +1.7%—while mega-cap tech such as Meituan and Tencent slipped.", zh: "港股内银股走强，五大行涨超2%、汇控涨1.7%，美团腾讯等科网走弱。" }, what_it_means: { en: "Rate-sensitive financials are finding favour as growth platforms stall.", zh: "利率敏感金融股受青睐，成长平台停滞。" }, why_it_happened: { en: "Higher-for-longer global rates support net interest margins and dividend appeal.", zh: "利率高位更久支撑净息差与红利吸引力。" }, where_it_leads: { en: "A rotation from growth to value may persist if the Fed stays hawkish.", zh: "美联储偏鹰则成长向价值轮动或延续。" } },
          { type: "seg", text: { en: "Southbound capital bought Hong Kong equities for a fifth straight session, ~33bn港元 over five days.", zh: "南向资金连续五日净买入港股，累计近330亿港元。" }, what_it_means: { en: "Mainland money is treating the selloff as an accumulation window.", zh: "内地资金把回调视作加仓窗口。" }, why_it_happened: { en: "Cheap valuations and a policy put at home push capital to listed HK proxies.", zh: "低估值与国内政策底推动资金配置港股。" }, where_it_leads: { en: "Sustained southbound flows could put a floor under the Hang Seng.", zh: "持续南向流入或为恒指提供支撑。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as5", category: "stock", source: "中时新闻网",
        parts: [
          { type: "seg", text: { en: "India's Sensex rose 0.06% to ~83,587 and has gained 4.29% over a month—the best among major global markets.", zh: "印度Sensex微涨0.06%至约83587，近一月涨4.29%，居全球主要股市之首。" }, what_it_means: { en: "India is emerging as a diversification outlet from crowded AI trades.", zh: "印度正成为分散AI集中风险的配置出口。" }, why_it_happened: { en: "The RBI lifted growth forecasts to 7.5%, Q3 earnings grew >20%, and foreign flows turned positive.", zh: "央行上调增速至7.5%、三季盈利增超20%、外资转为净流入。" }, where_it_leads: { en: "A domestic-demand economy makes India less exposed to the global semi cycle.", zh: "内需型经济使印度较少受全球半导体周期冲击。" } },
          { type: "seg", text: { en: "The RBI hiked the repo rate 50bp to 6%, sending the Sensex up 782 points as markets read a growth-confident signal.", zh: "印度央行加息50基点至6%，Sensex涨782点，市场解读为增长信心信号。" }, what_it_means: { en: "Rate hikes are being priced as a growth verdict, not a risk-off shock.", zh: "加息被当作增长背书而非利空。" }, why_it_happened: { en: "Strong domestic demand and improving foreign flows outweighed tightening concerns.", zh: "强劲内需与外资回流盖过紧缩担忧。" }, where_it_leads: { en: "Any move to scrap long-term capital-gains tax could add further upside.", zh: "若取消长期资本利得税，或进一步提振。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as6", category: "stock", source: "财联社",
        parts: [
          { type: "seg", text: { en: "Korean memory names, led by Samsung and SK Hynix, steadied after early December weakness as HBM demand was reaffirmed.", zh: "三星与SK海力士领衔的韩国存储股企稳，HBM需求获再确认。" }, what_it_means: { en: "The market doubts the pace of AI capex, not the structural HBM case.", zh: "市场质疑的是AI资本开支节奏，而非HBM结构性逻辑。" }, why_it_happened: { en: "Brokerages lifted HBM targets, with JPMorgan forecasting a near-doubling of 2027 HBM ASP.", zh: "券商上调HBM目标，摩根大通预计2027年均价近翻倍。" }, where_it_leads: { en: "Watch hyperscaler capex guidance and CoWoS orders for the next signal.", zh: "关注云厂商资本开支指引与CoWoS订单。" } },
          { type: "seg", text: { en: "UBS keeps DRAM tightness through Q2 2028 and sees HBM wafer share rising to 690k/month by end-2027.", zh: "瑞银预计DRAM紧张延续至2028二季度，2027年底HBM晶圆占比升至69万片/月。" }, what_it_means: { en: "Supply discipline should support pricing despite a broadening AI slowdown.", zh: "供给纪律将在AI降温中支撑价格。" }, why_it_happened: { en: "HBM's superior margins absorb wafer capacity, limiting conventional DRAM supply.", zh: "HBM高毛利占用晶圆产能，限制传统DRAM供给。" }, where_it_leads: { en: "ASIC-driven HBM demand is set to overtake Nvidia's share by 2027.", zh: "2027年ASIC的HBM需求占比或超英伟达。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as7", category: "capital_market", source: "富途牛牛",
        parts: [
          { type: "seg", text: { en: "Morgan Stanley keeps a 'attractive' view on Greater China semis, seeing a ~$1.5tn global market by 2030 with AI half of it.", zh: "大摩维持大中华半导体吸引评级，看2030年全球市场约1.5万亿美元、AI占一半。" }, what_it_means: { en: "Secular capex keeps the sector's structural case intact despite volatility.", zh: "长期资本开支支撑板块结构性逻辑。" }, why_it_happened: { en: "Four cloud majors lifted capex 87% YoY in Q2, with capex/EBITDA above 70%.", zh: "四大云厂商二季度资本开支同比增87%，占EBITDA超70%。" }, where_it_leads: { en: "Memory innovation and CoWoS expansion are the key investable themes.", zh: "内存创新与CoWoS扩产是核心投资主题。" } },
          { type: "seg", text: { en: "JPMorgan projects global memory capex rising from $133.3bn in 2026 to $199.8bn in 2027 and $221.9bn in 2028.", zh: "摩根大通预计全球存储资本开支由2026年1333亿美元升至2027年1998亿美元。" }, what_it_means: { en: "The supply response is real; pricing power eventually faces a test.", zh: "供给扩张真实存在，定价权终将受考验。" }, why_it_happened: { en: "EBITDA margins above 75% give makers little incentive to cut output.", zh: "EBITDA率超75%，厂商缺乏减产动力。" }, where_it_leads: { en: "An AI capex peak could push ~70k wafers/month from HBM back to DRAM.", zh: "AI资本开支见顶或使约7万片/月HBM产能转回DRAM。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as8", category: "capital_market", source: "香港交易所",
        parts: [
          { type: "seg", text: { en: "Hang Seng is around 21,952 after a three-day slide; FTSE Russell index changes take effect Dec 21.", zh: "恒指三连跌后报约21952；富时罗素指数调整12月21日生效。" }, what_it_means: { en: "Passive flows around rebalancing can distort near-term pricing.", zh: "调仓被动资金会扰动短期定价。" }, why_it_happened: { en: "Index providers periodically reshuffle constituents to reflect market changes.", zh: "指数编制方定期调整成分以反映市场变化。" }, where_it_leads: { en: "Watch for concentrated end-of-day flows in affected names.", zh: "关注相关个股尾盘集中成交。" } },
          { type: "seg", text: { en: "Morgan Stanley recommends maximum overweight to global equities in 2027, upgrading Japan and Europe to overweight.", zh: "大摩建议2027年最高超配全球股票，并将日本与欧洲上调至超配。" }, what_it_means: { en: "Cheaper valuations and healthy earnings favour risk-taking into the new year.", zh: "低估值与稳健盈利支持新年承担风险。" }, why_it_happened: { en: "Global forward P/E has fallen to ~15x, the lowest since 2023.", zh: "全球远期市盈率降至约15倍，为2023年来最低。" }, where_it_leads: { en: "Quality balance sheets are favoured as borrowing costs stay elevated.", zh: "高借款成本下优质资产负债表更受青睐。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as9", category: "capital_market", source: "中国证券报",
        parts: [
          { type: "seg", text: { en: "Goldman raised H-shares to regional overweight and set MSCI China at 85 and CSI 300 at 4,500 for end-2027.", zh: "高盛上调H股至区域超配，给MSCI中国85、沪深300年底4500点目标。" }, what_it_means: { en: "Offshore China is seen offering better risk-reward than onshore for 2027.", zh: "2027年离岸中国资产风险收益优于在岸。" }, why_it_happened: { en: "Valuations are depressed and policy support has become more credible.", zh: "估值受压且政策支持更可信。" }, where_it_leads: { en: "Healthcare, semis and consumer services were upgraded to overweight.", zh: "医疗、半导体与消费者服务获上调至超配。" } },
          { type: "seg", text: { en: "JPMorgan recommends overweighting China and Korea for 2027, citing improved short-term risk-reward after the pullback.", zh: "摩根大通建议2027年超配中国与韩国，认为回调改善短期风险收益比。" }, what_it_means: { en: "Positioning resets are being read as opportunity, not damage.", zh: "仓位重置被视作机会而非破坏。" }, why_it_happened: { en: "Momentum unwinding and de-risking have left valuations more attractive.", zh: "动量平仓与降险使估值更具吸引力。" }, where_it_leads: { en: "Korea's memory cycle and China's policy put are the twin pillars.", zh: "韩国存储周期与中国政策底是两大支柱。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as10", category: "macro", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "Australia's S&P/ASX 200 rose 0.73% to 8,788, with the Aussie dollar around $0.64.", zh: "澳洲标普200涨0.73%至8788，澳元约0.64美元。" }, what_it_means: { en: "Commodity-linked equities are stabilizing as oil and metals find a floor.", zh: "油价与金属企稳，商品相关股回稳。" }, why_it_happened: { en: "A resource-heavy index benefits from firm energy prices despite global risk-off.", zh: "资源权重指数受益于能源坚挺。" }, where_it_leads: { en: "RBA policy and China demand remain the key domestic drivers.", zh: "澳洲联储政策与中国需求仍是主导。" } },
          { type: "seg", text: { en: "WTI crude held near $81 a barrel after volatility around the Strait of Hormuz, supporting energy-producing regions.", zh: "WTI原油在霍尔木兹波动后守在81美元附近，利好能源产区。" }, what_it_means: { en: "Geopolitical risk premia remain embedded in regional commodity demand.", zh: "地缘风险溢价仍嵌入区域商品需求。" }, why_it_happened: { en: "Supply-route concerns outweighed demand weakness from higher global rates.", zh: "供给通道担忧盖过加息带来的需求疲软。" }, where_it_leads: { en: "Energy importers such as India and Japan stay exposed to price spikes.", zh: "印度日本等能源进口国仍易受价格冲击。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as11", category: "policy", source: "彭博",
        parts: [
          { type: "seg", text: { en: "A Bloomberg survey found nearly all economists expected December's BOJ hike; about three-quarters see the next move in March 2027.", zh: "彭博调查显示几乎所有经济学家预期12月加息，约四分之三预计下次在2027年3月。" }, what_it_means: { en: "The policy path is well-telegraphed, limiting surprise from the hike itself.", zh: "路径已被充分预期，加息本身惊喜有限。" }, why_it_happened: { en: "Clear forward guidance has anchored market expectations around a gradual cycle.", zh: "清晰前瞻指引将预期锚定在渐进周期。" }, where_it_leads: { en: "Focus shifts to the terminal rate and the pace toward neutrality.", zh: "焦点转向终端利率与向中性靠拢的速度。" } },
          { type: "seg", text: { en: "Overnight index swaps fully price another 25bp by June 2027 at the latest, with some participants expecting March.", zh: "隔夜指数掉期完全计入最迟2027年6月再加25基点，部分预计3月。" }, what_it_means: { en: "Further tightening is a base case, not a tail scenario.", zh: "进一步加息是基准情形而非尾部风险。" }, why_it_happened: { en: "Persistent inflation and a weak yen leave the BOJ little room to pause.", zh: "通胀顽固与弱日元令央行难以暂停。" }, where_it_leads: { en: "JGB yields and bank stocks are the clearest beneficiaries.", zh: "日债收益率与银行股是主要受益者。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "as12", category: "policy", source: "中国日报",
        parts: [
          { type: "seg", text: { en: "The G20 summit in Miami called for free and predictable navigation through Hormuz, Bab el-Mandeb and the Black Sea.", zh: "迈阿密G20呼吁霍尔木兹、曼德与黑海自由可预期通航。" }, what_it_means: { en: "Leaders prioritized keeping trade routes open over assigning conflict blame.", zh: "各国优先保障航道开放而非追责冲突。" }, why_it_happened: { en: "Ten months of Middle East conflict have disrupted energy, food and fertilizer flows.", zh: "中东冲突十个月扰乱能源粮食与化肥流动。" }, where_it_leads: { en: "The declaration's narrow language also reveals the limits of consensus.", zh: "措辞谨慎也暴露共识局限。" } },
          { type: "seg", text: { en: "Saudi Arabia will assume the G20 presidency in 2030, while Gulf states deepen their own collective defence arrangements.", zh: "沙特将于2030年接任G20主席国，海湾国家深化集体防务安排。" }, what_it_means: { en: "Regional powers are hedging against reliance on external security guarantees.", zh: "地区国家正对冲对外部安全担保的依赖。" }, why_it_happened: { en: "Attacks on Gulf infrastructure exposed the limits of US protection.", zh: "海湾设施遇袭暴露美国保护的局限。" }, where_it_leads: { en: "Energy-security architecture is being rewritten around local alliances.", zh: "能源安全格局正围绕地区联盟重构。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      {
        id: "us1", category: "policy", source: "新华社",
        investment_advice: { en: "Keep duration short; the Fed's hiking bias caps long-bond upside.", zh: "久期宜短，加息倾向压制长债上行。" },
        parts: [
          { type: "seg", text: { en: "The Fed hiked 25bp to 4.00%-4.25% on a 12-0 vote, its second increase of 2026 and fully in line with expectations.", zh: "美联储12比0加息25基点至4.00%-4.25%，为年内第二次，符合预期。" }, what_it_means: { en: "The tightening cycle is back, with inflation the clear priority.", zh: "紧缩周期重启，抗通胀为首要目标。" }, why_it_happened: { en: "Core PCE hit 3.3% in October, its highest since late 2023, with prices broadening.", zh: "10月核心PCE达3.3%，为2023年末来最高，涨价面扩散。" }, where_it_leads: { en: "The dot plot signals two to three more hikes in 2027, with cuts likely not until 2028.", zh: "点阵图暗示2027年再加两至三次，降息或延至2028年。" } },
          { type: "seg", text: { en: "Chair Warsh called inflation 'too high' but said it is not worsening, and upgraded 2026 GDP growth to 2.9% from 2.3%.", zh: "沃什称通胀过高但未恶化，并将2026年GDP增速由2.3%上调至2.9%。" }, what_it_means: { en: "A resilient economy gives the Fed cover to stay hawkish.", zh: "经济韧性为央行偏鹰提供空间。" }, why_it_happened: { en: "Strong productivity, capital investment and consumption offset labor-market cooling.", zh: "生产率、资本投资与消费强劲抵消就业降温。" }, where_it_leads: { en: "Watch core PCE and the January-Meeting path, with a January hike odds near 70%.", zh: "关注核心PCE与1月加息路径，1月加息概率近70%。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us2", category: "policy", source: "21世纪经济报道",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "The dot plot's 2027 median rose to 4.6% from 4.1%; nine officials see two hikes, eight see three.", zh: "点阵图2027年中值由4.1%升至4.6%，9人看两次、8人看三次加息。" }, what_it_means: { en: "Markets must reprice a higher-for-longer path well into next year.", zh: "市场需重定价延续至明年的更高利率路径。" }, why_it_happened: { en: "Broadening inflation and resilient demand pushed officials to上调 the rate track.", zh: "通胀扩散与需求坚韧促使官员上调利率路径。" }, where_it_leads: { en: "The long-run neutral rate was lifted to 3.4% from 3.2%.", zh: "长期中性利率由3.2%上调至3.4%。" } },
          { type: "seg", text: { en: "November CPI fell 0.1% month-on-month, the first drop since June, but core CPI rose 2.9% year-on-year.", zh: "11月CPI环比降0.1%，为6月来首降，但核心CPI同比涨2.9%。" }, what_it_means: { en: "Headline relief is energy-driven; underlying inflation remains sticky.", zh: "整体回落由能源驱动，核心通胀仍黏。" }, why_it_happened: { en: "Energy prices fell 4.6% while services inflation proved persistent.", zh: "能源价格跌4.6%，服务通胀顽固。" }, where_it_leads: { en: "Rate futures price about two additional hikes by November 2027.", zh: "利率期货计入2027年11月前再加两次。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us3", category: "macro", source: "每日经济新闻",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "November nonfarm payrolls fell 6,000 versus expectations of +90,000, with prior months revised down 78,000; unemployment fell to 4.0%.", zh: "11月非农减6000人，远低预期增9万，前两月下修7.8万；失业率降至4.0%。" }, what_it_means: { en: "A softening labor market complicates the Fed's hawkish stance.", zh: "就业走软让美联储偏鹰立场更复杂。" }, why_it_happened: { en: "Hiring slowed while labor supply tightened, keeping the unemployment rate low.", zh: "招聘放缓而劳动力供给收紧，失业率仍低。" }, where_it_leads: { en: "Weak payrolls briefly trimmed bets on further hikes before inflation data reasserted them.", zh: "疲弱非农一度削减加息押注，后由通胀数据反转。" } },
          { type: "seg", text: { en: "Ten-year Treasury yields fell about 7bp to ~4.94% after the decision, even as the Fed raised rates.", zh: "决议后10年期美债收益率跌约7基点至4.94%，尽管加息落地。" }, what_it_means: { en: "Bond investors bet the hiking cycle will be short and eventually reverse.", zh: "债市押注加息周期短暂并最终反转。" }, why_it_happened: { en: "Long yields fell as markets looked past near-term hikes to eventual easing.", zh: "市场越过近期加息、看向最终宽松。" }, where_it_leads: { en: "A steepening curve may reward being paid to wait in front-end bills.", zh: "曲线陡峭化或利好前端票息等待。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us4", category: "stock", source: "第一财经",
        investment_advice: { en: "Favor semiconductor and memory exposure; large-cap software faces refinancing and AI-disruption risk.", zh: "偏好半导体与存储，大型软件面临再融资与AI冲击。" },
        parts: [
          { type: "seg", text: { en: "The Philadelphia semiconductor index jumped over 3% on Fed day, with Micron +11.11% after CHIPS Act buyback restrictions expired.", zh: "美联储日费城半导体指数涨超3%，美光因回购限制到期涨11.11%。" }, what_it_means: { en: "Chips are the market's preferred AI expression even as mega-cap tech lags.", zh: "芯片是资金偏好的AI表达，即便大科技落后。" }, why_it_happened: { en: "Micron cleared the way for a buyback of over $35bn, fueling a memory rally.", zh: "美光获准启动逾350亿美元回购，点燃存储行情。" }, where_it_leads: { en: "Memory strength may persist into 2027 on tight DRAM and HBM supply.", zh: "DRAM与HBM供给偏紧，存储强势或延续至2027。" } },
          { type: "seg", text: { en: "Microsoft and Tesla fell over 3%, while Chewy surged 28% on results and Petco dropped 24% after cutting guidance.", zh: "微软特斯拉跌超3%，Chewy涨28%，Petco因下调指引跌24%。" }, what_it_means: { en: "Earnings dispersion is extreme; index-level calm hides single-name violence.", zh: "个股分化极端，指数平静掩盖个股剧震。" }, why_it_happened: { en: "Investors punished weak guidance and rewarded execution amid high rates.", zh: "高利率下市场惩罚弱指引、奖励执行兑现。" }, where_it_leads: { en: "Stock selection matters more than sector beta in this tape.", zh: "当前行情选股重于行业贝塔。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us5", category: "stock", source: "华尔街见闻",
        investment_advice: { en: "Treat mega-cap AI names as high-beta; hedge against financing stress and stretched capex.", zh: "大型AI股视为高贝塔，对冲融资压力与资本开支过热。" },
        parts: [
          { type: "seg", text: { en: "Nvidia fell 3.56% to $119.22 on Dec 15, roughly half its early-October peak, as founder Jensen Huang faced closed-door questioning.", zh: "英伟达15日跌3.56%至119.22美元，较10月高点近腰斩，黄仁勋接受闭门质询。" }, what_it_means: { en: "The AI trade's leadership is fracturing under financing and governance concerns.", zh: "融资与治理担忧令AI领涨股裂痕显现。" }, why_it_happened: { en: "Nvidia extended payment terms to 364 days for Amazon and 90 days for Meta, doubling receivables.", zh: "英伟达给亚马逊364天、Meta 90天账期，应收账款翻倍。" }, where_it_leads: { en: "Vendor financing blurs demand signals and raises credit risk across the AI chain.", zh: "供应商融资模糊需求信号，抬升AI链信用风险。" } },
          { type: "seg", text: { en: "Oracle rose ~9.9% on a $15.7bn, five-year equipment-financing facility for AI build-out.", zh: "甲骨文因157亿美元五年期设备融资额度涨约9.9%。" }, what_it_means: { en: "Capital is rotating from chip suppliers to AI infrastructure borrowers.", zh: "资金从芯片供应商转向AI基建借款方。" }, why_it_happened: { en: "Cloud capex is outrunning operating cash flow; a $194bn five-year funding gap looms.", zh: "云资本开支超经营现金流，五年资金缺口达1940亿美元。" }, where_it_leads: { en: "Watch credit spreads and software debt refinancing as a stress barometer.", zh: "关注信用利差与软件债再融资作为压力指标。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us6", category: "stock", source: "腾讯新闻",
        investment_advice: { en: "Trade the AI-capex news flow tactically; avoid chasing single-day semiconductor spikes.", zh: "AI资本开支消息宜战术操作，勿追单日芯片脉冲。" },
        parts: [
          { type: "seg", text: { en: "US indices surged on Dec 17—Nasdaq +4.14%, S&P 500 +3.19%, Dow +2.21%—with Nvidia up ~12%.", zh: "17日美股大涨，纳指涨4.14%、标普涨3.19%、道指涨2.21%，英伟达涨近12%。" }, what_it_means: { en: "Sentiment swings violently as AI financing headlines flip-flop.", zh: "AI融资消息反复令情绪剧烈摆动。" }, why_it_happened: { en: "AI-linked deals and tech partnerships reignited risk appetite after a rough week.", zh: "AI相关交易与科技合作重燃风险偏好。" }, where_it_leads: { en: "Micron's soft outlook later cooled futures, underscoring the two-way volatility.", zh: "美光疲弱指引随后压低期指，凸显双向波动。" } },
          { type: "seg", text: { en: "The S&P 500 closed 2026's final Fed week near 7,258, having slid over 10% from its October peak.", zh: "标普500在2026最后央行周收于7258附近，较10月高点回落逾10%。" }, what_it_means: { en: "Elevated valuations leave the index sensitive to rate and AI narratives.", zh: "高估值令指数易受利率与AI叙事冲击。" }, why_it_happened: { en: "Fed tightening and questions over AI ROI drove the autumn correction.", zh: "加息与AI回报质疑驱动秋季回调。" }, where_it_leads: { en: "Earnings delivery is the key test for sustaining any rally into 2027.", zh: "盈利兑现是行情延续至2027的关键检验。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us7", category: "capital_market", source: "SEC",
        investment_advice: { en: "Investment-grade new issues look fairly priced; prefer issuers with clear funding use and strong covenants.", zh: "投资级新债定价合理，优选用途清晰、契约强的发行人。" },
        parts: [
          { type: "seg", text: { en: "C.H. Robinson raised $3bn across four investment-grade tranches (5.85%-6.45%) to fund its RXO acquisition.", zh: "C.H. Robinson发行四批投资级票据共30亿美元，票息5.85%-6.45%，用于收购RXO。" }, what_it_means: { en: "IG issuance remains open despite elevated rates, with M&A the dominant use.", zh: "高利率下投资级发行仍畅通，并购为主要用途。" }, why_it_happened: { en: "Strong demand lets borrowers lock in funding ahead of deal close.", zh: "强劲需求使借款方在交割前锁定资金。" }, where_it_leads: { en: "Special mandatory redemption clauses protect lenders if deals collapse.", zh: "特殊强制赎回条款保护交易失败时的债权人。" } },
          { type: "seg", text: { en: "Boston Scientific completed $3bn USD and €4.25bn euro note offerings to finance its Penumbra acquisition.", zh: "波士顿科学完成30亿美元与42.5亿欧元票据发行，为收购Penumbra融资。" }, what_it_means: { en: "Healthcare M&A is being funded in both currencies amid active dealmaking.", zh: "医疗并购在活跃交易中以双币种融资。" }, why_it_happened: { en: "Acquirers are exploiting open bond windows before year-end.", zh: "收购方趁年末前的开放债券窗口融资。" }, where_it_leads: { en: "Expect a steady pipeline of acquisition-linked supply into early 2027.", zh: "2027年初并购相关供给料持续。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us8", category: "capital_market", source: "PR Newswire",
        investment_advice: { en: "High-yield/private-credit deals offer carry but demand careful covenant analysis as rates stay high.", zh: "高收益与私募信贷有票息，但高利率下需细审契约。" },
        parts: [
          { type: "seg", text: { en: "Thrive Holdings' Abode Parent priced $3.45bn of notes—8.25% secured and 10.25% unsecured—to fund the ADT acquisition.", zh: "Thrive旗下Abode Parent定价34.5亿美元票据，票息8.25%与10.25%，用于收购ADT。" }, what_it_means: { en: "Private-equity LBO financing is back, at a steep price.", zh: "私募杠杆收购融资回归，但成本高企。" }, why_it_happened: { en: "Escrow structures and single-digit-to-double-digit coupons reflect the higher-rate regime.", zh: "托管结构与高双位数票息反映高利率环境。" }, where_it_leads: { en: "Watch for stress in highly leveraged deals if earnings disappoint.", zh: "若盈利不及预期，高杠杆交易压力值得警惕。" } },
          { type: "seg", text: { en: "AI-collateralized financing has surged to $232bn, with Goldman and Morgan Stanley forecasting $320-350bn in 2027.", zh: "AI抵押融资飙升至2320亿美元，高盛大摩预计2027年达3200-3500亿美元。" }, what_it_means: { en: "Credit is increasingly the marginal funding source for AI infrastructure.", zh: "信贷正成为AI基建的边际资金来源。" }, why_it_happened: { en: "Hyperscaler cash flow cannot keep pace with record data-center capex.", zh: "云厂商现金流跟不上创纪录的数据中心资本开支。" }, where_it_leads: { en: "Rapid chip depreciation and thin secondary markets could amplify losses in a downturn.", zh: "芯片快速折旧与二手市场薄弱或放大下行损失。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us9", category: "capital_market", source: "财联社",
        investment_advice: { en: "Selective in AI-linked credit; require visibility on cash flow and collateral quality.", zh: "AI相关信贷需精选，要求现金流与抵押质量可见。" },
        parts: [
          { type: "seg", text: { en: "Anthropic is in talks for ~$17bn of debt, arranged by Apollo, BlackRock and Goldman, to buy Nvidia chips.", zh: "Anthropic洽谈约170亿美元债务，由阿波罗、贝莱德与高盛安排，用于购买英伟达芯片。" }, what_it_means: { en: "AI model makers are levering up to secure scarce compute.", zh: "AI模型公司加杠杆锁定稀缺算力。" }, why_it_happened: { en: "Compute is the binding constraint and equity alone cannot fund the scale required.", zh: "算力是核心瓶颈，仅靠股权无法支撑所需规模。" }, where_it_leads: { en: "If it closes, it would be the first of a six-bank compute-financing playbook.", zh: "若成交，将是六家银行算力融资模式首单。" } },
          { type: "seg", text: { en: "Software and services face ~$270bn of debt maturities before 2030, over $100bn by end-2028.", zh: "软件服务行业2030年前约2700亿美元债务到期，2028年底前超1000亿美元。" }, what_it_means: { en: "A refinancing wall meets slowing growth and AI disruption—a 'SaaS apocalypse' risk.", zh: "再融资墙叠加增速放缓与AI冲击，构成SaaS风险。" }, why_it_happened: { en: "High rates raise refinancing costs while lenders trim sector exposure.", zh: "高利率抬升再融资成本，贷款人缩减敞口。" }, where_it_leads: { en: "Expect dispersion between cash-generative software and levered laggards.", zh: "现金充裕与高杠杆落后者将分化。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us10", category: "macro", source: "华尔街见闻",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "Gold climbed above $3,835/oz and silver to ~$47 as the Fed decision and geopolitical risk stoked demand.", zh: "美联储决议与地缘风险推动黄金升破3835美元、白银至约47美元。" }, what_it_means: { en: "Precious metals are reasserting their hedge role amid policy and political uncertainty.", zh: "政策与政治不确定下贵金属重拾对冲角色。" }, why_it_happened: { en: "Bank of America named gold its top 2027 asset with a $5,000 target.", zh: "美银将黄金列为2027年首选资产，目标5000美元。" }, where_it_leads: { en: "ETF and central-bank buying should keep the structural bid intact.", zh: "ETF与央行购金料维持结构性买盘。" } },
          { type: "seg", text: { en: "WTI crude swung between $77 and $81 amid tanker attacks near Hormuz and shifting war-risk premia.", zh: "霍尔木兹油轮遇袭与战争风险溢价变化令WTI在77-81美元间波动。" }, what_it_means: { en: "Oil is a geopolitical barometer more than a demand story right now.", zh: "当前原油更多是地缘晴雨表而非需求故事。" }, why_it_happened: { en: "At least eight tankers were attacked in 24 hours, pushing Brent toward $90.", zh: "24小时内至少8艘油轮遇袭，布伦特逼近90美元。" }, where_it_leads: { en: "Higher oil complicates the Fed's inflation fight and pressures consumers.", zh: "高油价复杂化美联储抗通胀并压制消费。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us11", category: "macro", source: "新华社",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "The Fed raised 2027 core PCE inflation to 2.7% from 2.5%, saying inflation will not return to 2% until 2029.", zh: "美联储将2027年核心PCE由2.5%上调至2.7%，称通胀2029年才回2%。" }, what_it_means: { en: "The inflation problem is structural, not transitory, in officials' view.", zh: "官员视通胀为结构性问题而非暂时。" }, why_it_happened: { en: "Price increases have spread to 52% of PCE categories, with a negative supply shock.", zh: "涨价已扩散至52%的PCE分项，并受供给冲击推动。" }, where_it_leads: { en: "Higher nominal rates and a 4.2% 2027 unemployment forecast define the outlook.", zh: "更高名义利率与4.2%的2027失业率构成展望基准。" } },
          { type: "seg", text: { en: "Morgan Stanley forecasts US GDP growth of 2.5% in 2027, aided by >1pp from AI capex and productivity.", zh: "大摩预计2027年美国GDP增2.5%，AI资本开支与生产率贡献超1个百分点。" }, what_it_means: { en: "AI is propping up growth even as it complicates monetary policy.", zh: "AI在支撑增长的同时复杂化货币政策。" }, why_it_happened: { en: "Hyperscaler capex is expected to reach ~$1.6-1.7tn in 2027.", zh: "2027年云厂商资本开支料达1.6-1.7万亿美元。" }, where_it_leads: { en: "If AI spending disappoints, both growth and asset prices would suffer.", zh: "若AI支出不及预期，增长与资产价格将双承压。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "us12", category: "policy", source: "央视财经",
        investment_advice: { en: "Not applicable.", zh: "不适用。" },
        parts: [
          { type: "seg", text: { en: "President Trump renewed calls for lower rates, saying the Fed is 'killing the economy' and urging the lowest rates globally.", zh: "特朗普再度呼吁降息，称美联储扼杀经济，敦促实施全球最低利率。" }, what_it_means: { en: "Political pressure on monetary policy is intensifying.", zh: "政治对货币政策的施压加剧。" }, why_it_happened: { en: "The administration wants cheaper debt financing and a softer dollar.", zh: "政府希望更低成本的债务融资与更弱美元。" }, where_it_leads: { en: "Fed independence remains a key institutional risk to watch.", zh: "央行独立性仍是关键制度风险。" } },
          { type: "seg", text: { en: "The USTR proposed tariffs of up to 20% on many Chinese goods, with a 40% contingency, in a Section 301 'overcapacity' case.", zh: "USTR依301产能过剩调查拟对多数中国商品加征最高20%关税，备选40%。" }, what_it_means: { en: "Trade policy remains a live inflation and supply-chain risk.", zh: "贸易政策仍是通胀与供应链风险源。" }, why_it_happened: { en: "The US targets 22 sectors including electronics, semiconductors, robotics and batteries.", zh: "美方针对电子、半导体、机器人与电池等22个行业。" }, where_it_leads: { en: "Comments close January 5, with hearings January 25; implementation is not yet final.", zh: "意见1月5日截止、1月25日听证，措施尚未生效。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      }
    ] },
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      {
        id: "eu1", category: "policy", source: "证券时报",
        parts: [
          { type: "seg", text: { en: "The ECB hiked 25bp on Dec 17, lifting the deposit rate to 2.75%—a January-2025 high—with refinancing at 2.90% and marginal lending at 3.15%.", zh: "欧洲央行17日加息25基点，存款利率升至2.75%创2025年1月来新高，再融资2.90%、边际贷款3.15%。" }, what_it_means: { en: "Eurozone borrowing costs move into mildly restrictive territory for the first time since 2025.", zh: "欧元区借贷成本首次自2025年进入轻度限制性区间。" }, why_it_happened: { en: "An energy shock proved more persistent than expected, pushing 2026 CPI forecast to 3.1%.", zh: "能源冲击比预期持久，2026年CPI预测升至3.1%。" }, where_it_leads: { en: "Inflation risks are now described as 'more balanced', hinting the hike cycle may pause.", zh: "通胀风险被称更趋平衡，暗示加息周期或暂停。" } },
          { type: "seg", text: { en: "Deutsche Bank called this the last hike of the cycle, while markets fully priced one more 25bp move.", zh: "德意志银行称这是本轮最后一次加息，市场则完全计入再加25基点。" }, what_it_means: { en: "The path beyond December is genuinely two-sided.", zh: "12月之后路径双向不确定。" }, why_it_happened: { en: "Growth is weak and policy transmission differs across member states.", zh: "增长疲弱且各国政策传导差异大。" }, where_it_leads: { en: "Watch wage growth and second-round energy effects for the next decision.", zh: "关注薪资与能源二轮效应以判断下次决议。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu2", category: "policy", source: "Investing.com",
        parts: [
          { type: "seg", text: { en: "The Bank of England held rates at 4% in a surprise 5-4 vote, after having raised in November.", zh: "英国央行以5比4意外维持利率4%，此前11月刚加息。" }, what_it_means: { en: "The MPC is signals patience, breaking with the global tightening chorus.", zh: "央行释放耐心信号，与全球加息合唱背离。" }, why_it_happened: { en: "Inflation forecast for next year was cut sharply to 4% from 5%, as the energy shock showed limited spillover.", zh: "明年通胀预期由5%大幅下调至4%，能源冲击外溢有限。" }, where_it_leads: { en: "Gilt yields and sterling may find relief if the hold persists.", zh: "若维持利率，英债与英镑或获喘息。" } },
          { type: "seg", text: { en: "Eurozone November inflation was confirmed at 3.7%, down from 4% in October but still well above the 2% target.", zh: "欧元区11月通胀确认3.7%，低于10月4%但仍远高于2%目标。" }, what_it_means: { en: "Disinflation is underway but too slow for comfort.", zh: "通胀回落进行中但速度仍不理想。" }, why_it_happened: { en: "Energy prices remain elevated and are feeding gradually into core measures.", zh: "能源价格高企并逐步向核心通胀传导。" }, where_it_leads: { en: "Lagarde's guidance and 2027 projections will anchor the next market repricing.", zh: "拉加德指引与2027预测将锚定下次重定价。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu3", category: "stock", source: "WiseWallet",
        parts: [
          { type: "seg", text: { en: "The STOXX 600 rose 1.2% to 644.3 on Dec 18, ending a five-day slide roughly flat on the week; DAX +1.2%, CAC 40 +1.1%, FTSE 100 +1.05%.", zh: "18日欧洲斯托克600涨1.2%至644.3，五连跌后周线基本持平；DAX涨1.2%、CAC40涨1.1%、富时100涨1.05%。" }, what_it_means: { en: "A Wall Street rally repaired almost all of the week's European losses in two sessions.", zh: "华尔街反弹两日修复了本周欧洲几乎全部跌幅。" }, why_it_happened: { en: "The ECB hike was well telegraphed, and relief at no forward commitment lifted banks and tech.", zh: "加息已被充分预期，未承诺后续路径令银行与科技股走高。" }, where_it_leads: { en: "Thin year-end volumes can exaggerate moves in either direction.", zh: "年末清淡成交或放大双向波动。" } },
          { type: "seg", text: { en: "MTU Aero Engines fell 9.5% on reports it weighed a rival bid for Melrose, owner of GKN Aerospace; Melrose rose ~2%.", zh: "MTU航空发动机跌9.5%，因考虑竞购GKN母公司Melrose；Melrose涨约2%。" }, what_it_means: { en: "Consolidation speculation is active even in a weak tape.", zh: "即便行情疲弱，整合传闻仍活跃。" }, why_it_happened: { en: "Aerospace supply chains are being reshaped by defense demand and scale economics.", zh: "国防需求与规模经济正重塑航空供应链。" }, where_it_leads: { en: "Further M&A in European Industrials is likely into 2027.", zh: "欧洲工业板块2027年或现更多并购。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu4", category: "stock", source: "MoneyDJ",
        parts: [
          { type: "seg", text: { en: "Puma plunged 14.5% after a North American licensing partner failed to meet payment obligations, widening its operating-loss outlook.", zh: "彪马跌14.5%，北美授权伙伴未履约付款，营业亏损预期扩大。" }, what_it_means: { en: "Single-stock idiosyncrasies are severe beneath the index surface.", zh: "指数平静下个股特质风险剧烈。" }, why_it_happened: { en: "A partner default exposed weak consumer demand and brand-distribution issues.", zh: "伙伴违约暴露消费需求疲弱与品牌分销问题。" }, where_it_leads: { en: "Consumer discretionary names need careful balance-sheet screening.", zh: "可选消费股需仔细筛查资产负债表。" } },
          { type: "seg", text: { en: "Stellantis fell 6% after announcing production cuts at nine plants in Q1 2027 to manage demand and inventory.", zh: "Stellantis跌6%，宣布2027年一季度削减九座工厂产量。" }, what_it_means: { en: "European autos are structurally challenged despite a broker rating upgrade to neutral.", zh: "尽管券商上调至中性，欧洲汽车结构性承压。" }, why_it_happened: { en: "Chinese competition, EV investment costs and US tariffs have hit the sector, down 20.2% this year.", zh: "中国竞争、电动车投资与美国关税使板块年内跌20.2%。" }, where_it_leads: { en: "Barclays' neutral call is the least bearish in five years but structural issues remain.", zh: "巴克莱中性评级为五年最不悲观，但结构问题仍在。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu5", category: "stock", source: "中国证券网",
        parts: [
          { type: "seg", text: { en: "London's FTSE 100 closed at 10,596.25 on Dec 17, up 0.95%, with Barclays among the top gainers at +3.71%.", zh: "17日伦敦富时100收于10596.25点、涨0.95%，巴克莱涨3.71%领涨。" }, what_it_means: { en: "Banks are benefiting from a steeper rate backdrop and the ECB hike.", zh: "银行受更陡利率环境与加息支撑。" }, why_it_happened: { en: "Higher rates improve net interest margins, especially in rate-heavy indices.", zh: "高利率改善净息差，利率权重指数尤为受益。" }, where_it_leads: { en: "Financials remain a core European allocation while rates stay elevated.", zh: "高利率下金融仍是欧洲核心配置。" } },
          { type: "seg", text: { en: "Chipmakers recovered early dips—Infineon +3.6%, ASML +1.2%—and SAP rose 1.9% as banks extended gains.", zh: "芯片股收复早盘跌幅，英飞凌涨3.6%、ASML涨1.2%，SAP涨1.9%。" }, what_it_means: { en: "AI-hardware jitters are being bought rather than sold in Europe.", zh: "欧洲资金逢跌买入AI硬件而非抛售。" }, why_it_happened: { en: "Valuations look reasonable and earnings growth is increasingly diversified, says UBS.", zh: "瑞银认为估值合理且盈利增长日趋多元。" }, where_it_leads: { en: "Deep-value cyclicals and quality tech are the preferred European exposures.", zh: "低估值周期股与优质科技是欧洲首选敞口。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu6", category: "macro", source: "UNUM",
        parts: [
          { type: "seg", text: { en: "European stocks fell sharply on Dec 11, with DAX down over 2% below 25,000 and STOXX 600 off 1.6%, on AI and rate concerns.", zh: "11日欧股重挫，DAX跌逾2%失守25000点，斯托克600跌1.6%，受AI与利率担忧。" }, what_it_means: { en: "Global risk-off impulses transmit quickly into Europe's open, trade-heavy markets.", zh: "全球避险情绪迅速传导至欧洲开放市场。" }, why_it_happened: { en: "Questions over AI-project financing and high borrowing costs drove de-risking.", zh: "AI项目融资质疑与高借贷成本推动降险。" }, where_it_leads: { en: "The subsequent rebound shows how fast sentiment can reverse.", zh: "随后反弹显示情绪反转之快。" } },
          { type: "seg", text: { en: "German Ifo business climate came in near 90.7 in December, pointing to subdued momentum in Europe's largest economy.", zh: "12月德国Ifo商业景气指数约90.7，显示欧洲最大经济体动能疲弱。" }, what_it_means: { en: "Weak growth constrains how far the ECB can tighten.", zh: "增长疲弱限制欧洲央行加息空间。" }, why_it_happened: { en: "Energy costs and global uncertainty weigh on business sentiment.", zh: "能源成本与全球不确定拖累企业信心。" }, where_it_leads: { en: "Fiscal support in Germany is a key offset into 2027.", zh: "德国财政支持是2027年关键对冲。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu7", category: "macro", source: "Morgan Stanley",
        parts: [
          { type: "seg", text: { en: "Morgan Stanley expects euro-area inflation to ease gradually, with core falling from 2.5% in 2026 to 2.4% in 2027 and 2.2% in 2028.", zh: "大摩预计欧元区核心通胀由2026年2.5%降至2027年2.4%、2028年2.2%。" }, what_it_means: { en: "Disinflation is directional but slow, keeping policy restrictive for longer.", zh: "通胀回落方向确定但缓慢，政策维持限制更久。" }, why_it_happened: { en: "Diesel and second-round effects keep pressure on supply chains, especially in Europe.", zh: "柴油与二轮效应持续施压供应链，欧洲尤甚。" }, where_it_leads: { en: "Rate cuts are more likely a 2028 story than 2027.", zh: "降息更可能在2028年而非2027年。" } },
          { type: "seg", text: { en: "The ECB lifted its 2026 and 2027 headline inflation forecasts to ~3.1%, with 2% only reached in 2029.", zh: "欧洲央行将2026与2027年整体通胀预测升至约3.1%，2029年才回2%。" }, what_it_means: { en: "The inflation target is a distant horizon, not a near-term guide.", zh: "2%目标是远期而非近期指引。" }, why_it_happened: { en: "Persistent energy prices and wage pass-through dominate the projection.", zh: "能源价格与工资传导主导预测。" }, where_it_leads: { en: "Data-dependent, meeting-by-meeting policy is here to stay.", zh: "依赖数据、逐次会议决策将延续。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu8", category: "capital_market", source: "路透社",
        parts: [
          { type: "seg", text: { en: "European banks extended gains after the ECB hike, with rate-sensitive indices and IBEX 35 up ~1.1% on improved margin prospects.", zh: "加息后欧洲银行股延续涨势，利率敏感指数与西班牙IBEX涨约1.1%。" }, what_it_means: { en: "Higher policy rates are a direct earnings tailwind for lenders.", zh: "高政策利率直接利好银行盈利。" }, why_it_happened: { en: "Borrowing costs rose above the ECB's estimated neutral band of 1.75%-2.5%.", zh: "借贷成本升破央行1.75%-2.5%中性区间。" }, where_it_leads: { en: "Bank earnings visibility is better than most European sectors.", zh: "银行盈利可见度优于多数欧洲行业。" } },
          { type: "seg", text: { en: "Euro strengthened ~0.43% to $1.07 after the decision, reversing recent dollar strength.", zh: "决议后欧元涨约0.43%至1.07美元，逆转近期强势美元。" }, what_it_means: { en: "Rate convergence expectations are starting to support the single currency.", zh: "利率趋同预期开始支撑欧元。" }, why_it_happened: { en: "The ECB hike narrowed the perceived policy gap with the Fed.", zh: "加息缩小了与美联储的政策差。" }, where_it_leads: { en: "Political risk in France remains the key euro headwind for 2027.", zh: "法国政治风险仍是2027年欧元主要逆风。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu9", category: "capital_market", source: "Bloomberg",
        parts: [
          { type: "seg", text: { en: "MTU's potential rival bid for Melrose highlights a pick-up in European industrial M&A and cross-border deal activity.", zh: "MTU竞购Melrose反映欧洲工业并购与跨境交易升温。" }, what_it_means: { en: "Consolidation is a key channel for European companies to gain global scale.", zh: "整合是欧洲企业获取全球规模的关键路径。" }, why_it_happened: { en: "Fragmented industries and valuation gaps are prompting strategic buyers to act.", zh: "行业分散与估值差促使战略买家出手。" }, where_it_leads: { en: "Aerospace and defense are likely M&A hotspots.", zh: "航空航天与国防或是并购热点。" } },
          { type: "seg", text: { en: "Morgan Stanley upgraded European equities to overweight in its 2027 outlook, citing cheaper valuations.", zh: "大摩在2027展望中将欧洲股票上调至超配，理由为估值更低。" }, what_it_means: { en: "Global allocators see Europe as a relative-value opportunity.", zh: "全球配置者视欧洲为相对价值机会。" }, why_it_happened: { en: "European forward multiples compressed after months of underperformance.", zh: "数月落后表现后欧洲远期估值受压。" }, where_it_leads: { en: "Sustained inflows depend on earnings delivery and political stability.", zh: "持续流入取决于盈利兑现与政治稳定。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu10", category: "capital_market", source: "金融时报",
        parts: [
          { type: "seg", text: { en: "European auto stocks fell 20.2% this year, the worst-performing sector, as Chinese competition and tariffs bite.", zh: "欧洲汽车股年内跌20.2%，为表现最差板块，受中国竞争与关税冲击。" }, what_it_means: { en: "Structural decline is repricing the sector's cost of capital.", zh: "结构性衰退正重定价板块资本成本。" }, why_it_happened: { en: "EV transition costs and weak demand compress margins faster than cuts can help.", zh: "电动化成本与需求疲弱压缩利润率。" }, where_it_leads: { en: "Barclays' upgrade to neutral is a valuation call, not a fundamental turn.", zh: "巴克莱上调至中性是估值判断而非基本面反转。" } },
          { type: "seg", text: { en: "Defense and mining stocks were among the week's decliners, with mining down 2.7% and defense 1.2% on one session.", zh: "国防与矿业股本周领跌，矿业单日跌2.7%、国防跌1.2%。" }, what_it_means: { en: "Even thematic favourites are not immune to positioning unwinding.", zh: "即便热门主题也难逃调仓冲击。" }, why_it_happened: { en: "Commodity prices and geopolitical de-escalation reduced the risk premium.", zh: "商品价格与地缘缓和降低风险溢价。" }, where_it_leads: { en: "Defense spending commitments still support the medium-term case.", zh: "国防开支承诺仍支撑中期逻辑。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu11", category: "macro", source: "中国日报",
        parts: [
          { type: "seg", text: { en: "The G20's Doral Declaration stressed resilient energy, food and mineral value chains and free navigation through key straits.", zh: "G20多拉尔宣言强调能源、粮食与矿产价值链韧性及关键海峡自由通航。" }, what_it_means: { en: "Supply-chain resilience is now a formal global policy priority.", zh: "供应链韧性成为正式全球政策优先项。" }, why_it_happened: { en: "Middle East conflicts disrupted energy and logistics flows for months.", zh: "中东冲突数月扰乱能源与物流流动。" }, where_it_leads: { en: "Firms will continue diversifying suppliers and building strategic reserves.", zh: "企业将继续多元化供应商并建战略储备。" } },
          { type: "seg", text: { en: "Goldman warned of renewed oil right-tail risk after tanker attacks, with Brent jumping 3.6% toward $90.", zh: "油轮遇袭后高盛警告油价右尾风险，布伦特跳涨3.6%逼近90美元。" }, what_it_means: { en: "Energy remains the primary macro tail risk for Europe.", zh: "能源仍是欧洲首要宏观尾部风险。" }, why_it_happened: { en: "A key transshipment hub came under precise attack, shaking export infrastructure.", zh: "关键转运枢纽遭精确打击，动摇出口根基。" }, where_it_leads: { en: "A sustained spike would force the ECB to reconsider pausing.", zh: "持续飙升将迫使欧洲央行重新考虑暂停。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ]
      },
      {
        id: "eu12", category: "policy", source: "世界报",
        parts: [
          { type: "seg", text: { en: "France's 2027 budget is set to pass using Article 49.3 with tacit far-right support, raising the tax burden to a 2022 high.", zh: "法国2027预算拟借49.3条款在极右默许下通过，税负升至2022年来最高。" }, what_it_means: { en: "Fiscal consolidation is being secured politically, if not popularly.", zh: "财政整顿在政治上而非民意上得以推进。" }, why_it_happened: { en: "Public debt reached 119% of GDP and the deficit target is 5% for 2027.", zh: "公共债务达GDP的119%，2027年赤字目标5%。" }, where_it_leads: { en: "April-May 2027 presidential elections keep political risk elevated.", zh: "2027年4-5月大选使政治风险高企。" } },
          { type: "seg", text: { en: "The EU pushed for a transparent UN secretary-general selection process as the race deadlocked ahead of Guterres' Dec 31 exit.", zh: "古特雷斯12月31日卸任前遴选僵持，欧盟推动透明的联合国秘书长遴选。" }, what_it_means: { en: "Diplomatic gridlock reflects broader great-power fragmentation.", zh: "外交僵局反映大国分裂。" }, why_it_happened: { en: "Permanent members hold vetoes and no candidate has avoided opposition.", zh: "常任理事国拥有否决权，无候选人避开通反对。" }, where_it_leads: { en: "A caretaker or delayed decision is possible under the UN Charter.", zh: "宪章下或出现看守或延迟决定。" } },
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
          id: "tc1", category: "stock", source: "英伟达投资者关系",
          parts: [
            { type: "seg", text: { en: "Nvidia and partners including TSMC, Micron, TI and Foxconn pledged up to $500bn of US computing infrastructure, supporting 300,000 manufacturing jobs.", zh: "英伟达携台积电、美光、德州仪器与富士康计划在美国建最高5000亿美元算力基建，支撑30万制造岗位。" }, what_it_means: { en: "The AI build-out is becoming an industrial policy anchor.", zh: "AI基建正成为产业政策锚点。" }, why_it_happened: { en: "Domestic capacity and supply-chain security are being prioritized amid export controls.", zh: "出口管制下本土产能与供应链安全优先。" }, where_it_leads: { en: "Expect Foxconn's DSX POD modular AI factories to ship from early 2027.", zh: "富士康DSX POD模块化AI工厂2027年初起交付。" } },
            { type: "seg", text: { en: "Nvidia is also designing a space-based compute platform with SpaceX and struck a multi-year deal with Cerebras.", zh: "英伟达还与SpaceX设计太空算力平台，并与Cerebras达成多年合作。" }, what_it_means: { en: "Compute is expanding into new physical frontiers.", zh: "算力正向新物理边界扩张。" }, why_it_happened: { en: "Power and cooling constraints on Earth are pushing exploration of orbital data centers.", zh: "地面电力与散热约束催生轨道数据中心探索。" }, where_it_leads: { en: "Watch for commercialization timelines and capital intensity.", zh: "关注商业化时间表与资本强度。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "tc2", category: "stock", source: "腾讯新闻",
          parts: [
            { type: "seg", text: { en: "OpenAI's self-designed Jalapeño inference chip, co-developed with Broadcom, delivered ~17x the per-watt throughput of Nvidia's Rubin in one benchmark.", zh: "OpenAI自研Jalapeño推理芯片由博通参与开发，某项测试中每瓦吞吐约为英伟达Rubin的17倍。" }, what_it_means: { en: "Custom silicon is emerging as a credible alternative to merchant GPUs.", zh: "定制芯片正成为商用GPU的可信替代。" }, why_it_happened: { en: "Inference economics and power efficiency dominate as AI workloads scale.", zh: "推理经济性与能效随AI负载扩张而凸显。" }, where_it_leads: { en: "ASIC share of HBM demand is forecast to rise from 35% to 49% in 2027.", zh: "2027年ASIC占HBM需求比重料由35%升至49%。" } },
            { type: "seg", text: { en: "SpaceX is co-developing its own AI chip with Broadcom, while its Colossus 3 cluster in Arizona won approval for a 6GW build-out.", zh: "SpaceX与博通联合研发AI芯片，其亚利桑那Colossus 3集群获批6吉瓦建设。" }, what_it_means: { en: "Vertical integration is accelerating across the AI stack.", zh: "AI全栈垂直整合加速。" }, why_it_happened: { en: "Compute demand is outpacing supply and power availability.", zh: "算力需求超供给与电力承载力。" }, where_it_leads: { en: "Data-center capacity, not chips, may be the binding constraint by 2029.", zh: "到2029年瓶颈或是数据中心容量而非芯片。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "tc3", category: "stock", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "OpenAI launched GPT-Live-1.2 with real-time video conversation and Mandarin support, opening full-duplex video via its API.", zh: "OpenAI推出GPT-Live-1.2，支持实时视频对话与普通话，并开放全双工视频API。" }, what_it_means: { en: "The frontier is shifting from text to always-on multimodal interaction.", zh: "前沿从文本转向常开多模态交互。" }, why_it_happened: { en: "Competition intensifies as model capabilities converge on real-time agents.", zh: "模型能力趋同于实时智能体，竞争加剧。" }, where_it_leads: { en: "Developers can build live audio-video agents, widening application surfaces.", zh: "开发者可构建实时音视频智能体，拓展应用面。" } },
            { type: "seg", text: { en: "OpenAI proposed a US federal AI regulator and an international body, while its 2026 cash burn is estimated at $45bn.", zh: "OpenAI提议设立美国联邦AI监管机构与国际组织，其2026年现金消耗预计450亿美元。" }, what_it_means: { en: "Regulatory capture and capital intensity rise together.", zh: "监管主导权与资本强度同步上升。" }, why_it_happened: { en: "Rapid capability gains are outpacing existing governance frameworks.", zh: "能力快速提升超越现有治理框架。" }, where_it_leads: { en: "Expect tighter rules and continued dependence on external financing.", zh: "更严监管与持续外部融资依赖可期。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        {
          id: "mc1", category: "macro", source: "高盛",
          parts: [
            { type: "seg", text: { en: "Goldman's 2027 outlook, 'Growing Pains', sees a friendly macro baseline but downside risks as the market cycle ages.", zh: "高盛2027展望称宏观基线友好，但市场周期老化令风险偏下行。" }, what_it_means: { en: "Diversification and hedges matter more than chasing beta.", zh: "分散与对冲重于追逐贝塔。" }, why_it_happened: { en: "The AI investment impulse is peaking and has supported markets more than the economy.", zh: "AI投资脉冲见顶，对市场支撑大于对经济。" }, where_it_leads: { en: "Goldman favors bonds, EM fixed income and a softer dollar versus Asian currencies.", zh: "高盛看好债券、新兴市场债与美元兑亚洲货币走弱。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "mc2", category: "macro", source: "摩根士丹利",
          parts: [
            { type: "seg", text: { en: "Morgan Stanley's 2027 'Year to Embrace Risk' outlook targets the S&P 500 at 8,700 and recommends maximum overweight equities.", zh: "大摩2027拥抱风险展望给标普500目标8700点，建议最高超配股票。" }, what_it_means: { en: "Cheaper valuations and healthy earnings offset policy uncertainty.", zh: "低估值与稳健盈利抵消政策不确定。" }, why_it_happened: { en: "Global forward P/E has fallen to ~15x, the lowest since 2023, with AI capex intact.", zh: "全球远期市盈率降至约15倍为2023年来最低，AI资本开支延续。" }, where_it_leads: { en: "Gold is the top commodity pick; oil may ease toward $75 by late 2027.", zh: "黄金为首选商品，油价2027年底或回落至75美元。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "mc3", category: "macro", source: "贝莱德",
          parts: [
            { type: "seg", text: { en: "BlackRock moved US equities to neutral and upgraded Treasuries, saying AI is shifting from 'must-build' certainty to a question of scale and adoption speed.", zh: "贝莱德将美股调至中性并上调美债，称AI从必建确定性转向规模与落地速度之问。" }, what_it_means: { en: "The market is repricing AI from capex certainty to return on investment.", zh: "市场将AI从资本开支确定性重定价为投资回报。" }, why_it_happened: { en: "A sharp AI spend slowdown could hit stocks but also cool yields and capital competition.", zh: "AI支出骤降或冲击股市，但也可能压低收益率与资本竞争。" }, where_it_leads: { en: "Balanced portfolios with duration are back in favour.", zh: "含久期的均衡组合重获青睐。" } },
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
            { type: "seg", text: { en: "The US added four categories of quantum and semiconductor items to export controls on Dec 11; China vowed to assess impact and take necessary measures.", zh: "美方11日对量子与半导体4类物项新增出口管制，中方称将评估影响并采取必要措施。" }, what_it_means: { en: "Technology decoupling continues to deepen despite periodic trade truces.", zh: "尽管贸易阶段性休战，科技脱钩持续加深。" }, why_it_happened: { en: "National-security framing is being applied more broadly to advanced technology.", zh: "国家安全概念被广泛套用于先进技术。" }, where_it_leads: { en: "Expect further Chinese countermeasures and accelerated domestic substitution.", zh: "中方或进一步反制并加速国产替代。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "cu2", category: "policy", source: "央视新闻",
          parts: [
            { type: "seg", text: { en: "China protested US bills folded into the FY2027 defense authorization act that would tighten chip and compute export controls and force third parties to comply.", zh: "中方反对美国会纳入国防授权法案的法案，其将收紧芯片算力管制并胁迫第三方配合。" }, what_it_means: { en: "The tech war is being codified into law, raising long-term certainty of restrictions.", zh: "科技战正被立法固化，限制长期化。" }, why_it_happened: { en: "Lawmakers seek to multilateralize controls and close model-distillation loopholes.", zh: "议员欲多边化管制并堵住模型蒸馏漏洞。" }, where_it_leads: { en: "Trump's comment that he supports easing chip sales signals internal policy tension.", zh: "特朗普称支持放松芯片销售，显示内部政策分歧。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        {
          id: "gp1", category: "policy", source: "路透社",
          parts: [
            { type: "seg", text: { en: "Iran said four tankers exploded near Hormuz on Dec 16 and claimed attacks on a US airbase in Kuwait; the US denied mines hit shipping lanes.", zh: "伊朗称16日4艘油轮在霍尔木兹爆炸并袭击科威特美军基地，美方否认航道有水雷。" }, what_it_means: { en: "Energy routes remain a live geopolitical fault line with unverified claims.", zh: "能源航道仍是活跃地缘断层，信息难核实。" }, why_it_happened: { en: "The nine-month conflict has no peace treaty, leaving a persistent stalemate.", zh: "九个月冲突无和平条约，僵局持续。" }, where_it_leads: { en: "Shipping insurance and oil risk premia stay elevated.", zh: "航运保险与油价风险溢价维持高位。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "gp2", category: "policy", source: "Geopolitical Monitor",
          parts: [
            { type: "seg", text: { en: "The US confirmed China tested a space-based anti-missile weapon, calling it a first, while Israel swore in a new prime minister after Netanyahu.", zh: "美国确认中国试验天基反导武器，称属首次；以色列在内塔尼亚胡后迎新总理。" }, what_it_means: { en: "New strategic domains and leadership shifts add to global uncertainty.", zh: "新战略领域与领导层更替增加全球不确定。" }, why_it_happened: { en: "Great-power competition is extending into orbit and the Middle East is reorganizing.", zh: "大国竞争延伸至轨道，中东格局重组。" }, where_it_leads: { en: "Arms-control norms and regional alliances will be tested.", zh: "军控规范与地区联盟将受考验。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        {
          id: "io1", category: "policy", source: "世界报",
          parts: [
            { type: "seg", text: { en: "The UN secretary-general race remained deadlocked before Guterres' Dec 31 exit, with no candidate clearing a permanent-member veto.", zh: "古特雷斯12月31日卸任前联合国秘书长遴选仍僵持，无候选人绕过常任理事国否决。" }, what_it_means: { en: "Institutional leadership vacuums are becoming more common.", zh: "机构领导真空愈发常见。" }, why_it_happened: { en: "Great-power rivalry and funding arrears—the US owes ~$4bn—paralyze the process.", zh: "大国角力与欠费（美国欠约40亿美元）令进程瘫痪。" }, where_it_leads: { en: "A caretaker or delayed appointment is a live possibility.", zh: "看守或延迟任命是现实可能。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "io2", category: "policy", source: "中国日报",
          parts: [
            { type: "seg", text: { en: "The G20 Doral Declaration called for free, safe and predictable navigation but omitted direct mention of the wars in Iran and Ukraine.", zh: "G20多拉尔宣言呼吁自由安全通航，但未直接提及伊朗与乌克兰战争。" }, what_it_means: { en: "Consensus was possible on logistics, not on assigning responsibility.", zh: "共识限于物流而非追责。" }, why_it_happened: { en: "Divergent positions made naming conflicts politically unworkable.", zh: "立场分歧使点名冲突在政治上不可行。" }, where_it_leads: { en: "Energy and food security remain the practical focus of global coordination.", zh: "能源与粮食安全仍是全球协调实务重点。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        {
          id: "pr1", category: "policy", source: "金融时报",
          parts: [
            { type: "seg", text: { en: "France pushed its 2027 budget through with repeated 49.3 decrees and far-right tolerance, with debt near 119% of GDP.", zh: "法国以多次49.3及极右容忍通过2027预算，债务近GDP的119%。" }, what_it_means: { en: "Fiscal fragility and political polarization remain high ahead of the April election.", zh: "大选前财政脆弱与政治两极仍高。" }, why_it_happened: { en: "A fragmented parliament cannot pass budgets by ordinary vote.", zh: "议会碎片化使预算难以正常表决。" }, where_it_leads: { en: "Bond markets will keep pricing a premium into the 2027 election cycle.", zh: "债市将在大选周期持续计入风险溢价。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "pr2", category: "policy", source: "华尔街见闻",
          parts: [
            { type: "seg", text: { en: "SoftBank's massive OpenAI bet has pushed its default-insurance costs to the highest since 2009, with shares down over 60% from peak.", zh: "软银重仓OpenAI令违约保险成本创2009年最高，股价较峰值跌超60%。" }, what_it_means: { en: "Concentrated AI bets are creating balance-sheet stress at financiers.", zh: "集中AI押注正制造出资方资产负债表压力。" }, why_it_happened: { en: "It has invested $64.6bn while OpenAI revenue misses targets and lenders tighten terms.", zh: "已投646亿美元而OpenAI收入未达标，贷款人收紧条款。" }, where_it_leads: { en: "Contagion risk to credit markets is a growing tail concern.", zh: "对信贷市场的传染风险成尾部担忧。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] },
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        {
          id: "fx1", category: "macro", source: "新华财经",
          parts: [
            { type: "seg", text: { en: "The dollar index jumped 0.85% to 106.617 on Dec 16 after the hawkish Fed, pushing EUR/USD to 1.0665 and USD/JPY to 162.24.", zh: "鹰派美联储后美元指数16日涨0.85%至106.617，欧元跌至1.0665、美元兑日元至162.24。" }, what_it_means: { en: "Rate differentials are reasserting dollar dominance.", zh: "利差重新支撑美元主导。" }, why_it_happened: { en: "The Fed's dot plot and rising Treasury yields attracted capital inflows.", zh: "点阵图与美债收益率上行吸引资金流入。" }, where_it_leads: { en: "A strong dollar keeps pressure on EM currencies and commodity prices.", zh: "强美元持续施压新兴市场货币与商品价格。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        },
        {
          id: "fx2", category: "macro", source: "上海证券报",
          parts: [
            { type: "seg", text: { en: "The yuan's midpoint firmed to 6.7060 on Dec 18, with CFETS and other baskets at multi-year highs despite broad dollar strength.", zh: "18日人民币中间价升至6.7060，CFETS等篮子多年高位，尽管美元普涨。" }, what_it_means: { en: "The yuan is unusually resilient given a wide US-China rate gap.", zh: "在中美利差倒挂下人民币韧性异常。" }, why_it_happened: { en: "Year-end settlement demand and strong exports support supply-demand balance.", zh: "年末结汇与强劲出口支撑供求平衡。" }, where_it_leads: { en: "Stability gives the PBOC more room to ease without fueling outflows.", zh: "稳定为央行宽松提供空间而不致资金外流。" } },
            { type: "text", text: { en: " ", zh: " " } }
          ]
        }
      ] }
    }
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,619.74", change: "-0.17%", up: false, points: [3650,3645,3635,3630,3625,3618,3619] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,806.19", change: "+0.32%", up: true, points: [10720,10740,10760,10750,10780,10790,10806] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,359.21", change: "+1.29%", up: true, points: [2320,2330,2340,2335,2348,2352,2359] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "21,951.50", change: "+0.35%", up: true, points: [21800,21850,21900,21880,21920,21940,21951] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,258.07", change: "+0.01%", up: true, points: [7100,7150,7200,7250,7260,7255,7258] },
      { name: { en: "Nasdaq 100", zh: "纳斯达克100" }, value: "24,063.38", change: "+0.16%", up: true, points: [23600,23800,24000,23900,24050,24030,24063] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "50,735.17", change: "-0.01%", up: false, points: [50800,50750,50700,50760,50740,50720,50735] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,453.00", change: "+0.80%", up: true, points: [2400,2410,2420,2415,2435,2445,2453] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "60,436.00", change: "+1.12%", up: true, points: [59000,59500,60000,59800,60200,60350,60436] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,143.65", change: "-0.19%", up: false, points: [5180,5160,5150,5145,5155,5148,5143] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "644.30", change: "+1.20%", up: true, points: [630,632,634,633,638,642,644] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "25,479.00", change: "+1.20%", up: true, points: [25100,25180,25260,25200,25350,25420,25479] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,707.00", change: "+1.05%", up: true, points: [10550,10580,10600,10590,10640,10680,10707] }
    ]
  },
  links: [
    { title: { en: "BlackRock Investment Institute — 2027 Investment Outlook", zh: "贝莱德智库 — 2027投资展望" }, desc: { en: "AI shifts from must-build certainty to a question of scale and adoption; neutral US equities, upgraded Treasuries.", zh: "AI从必建确定性转向规模与落地之问；美股中性、上调美债。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute" },
    { title: { en: "Goldman Sachs — 2027 Markets Outlook: Growing Pains", zh: "高盛 — 2027市场展望：成长的烦恼" }, desc: { en: "Friendly macro baseline, downside risks as the cycle ages; AI impulse peaks, bonds regain hedging value.", zh: "宏观基线友好、周期老化风险偏下行；AI脉冲见顶，债券重获对冲价值。" }, link: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks", institution: "Goldman Sachs", has_pdf: true, pdf_url: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks" },
    { title: { en: "JPMorgan — 2027 Long-Term Capital Market Assumptions", zh: "摩根大通 — 2027长期资本市场假设" }, desc: { en: "AI supercycle mid-cycle correction, not its end; S&P 500 target 8,000, with three hikes through Q1 2027.", zh: "AI超级周期属中期调整而非终结；标普目标8000点，2027一季度前加息三次。" }, link: "https://www.jpmorgan.com/insights/global-research/capital-markets/long-term-capital-market-assumptions", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights/global-research/capital-markets/long-term-capital-market-assumptions" },
    { title: { en: "Morgan Stanley — 2027 Global Investment Outlook", zh: "摩根士丹利 — 2027全球投资展望" }, desc: { en: "Year to Embrace Risk: S&P 500 at 8,700, maximum overweight equities, gold top commodity pick.", zh: "拥抱风险之年：标普8700点，最高超配股票，黄金为首选商品。" }, link: "https://www.morganstanley.com/insights/articles/stock-market-investment-outlook-2027", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/insights/articles/stock-market-investment-outlook-2027" },
    { title: { en: "Morgan Stanley — 2027 Global Economic Outlook", zh: "摩根士丹利 — 2027全球经济展望" }, desc: { en: "Powered by AI, tested by oil: US growth 2.5%, brief hiking cycle, cuts in 2028.", zh: "AI驱动、油价考验：美国增长2.5%，加息周期短暂，2028年降息。" }, link: "https://www.morganstanley.com/insights/articles/global-economic-outlook-2027", institution: "Morgan Stanley", has_pdf: false, pdf_url: "" },
    { title: { en: "UBS — 2027 Annual Outlook", zh: "瑞银 — 2027年度展望" }, desc: { en: "Global equities neutral, S&P base 8,200 with a 9,500 bull and 5,500 bear case; gold target $5,000.", zh: "全球股票中性，标普基准8200、乐观9500、悲观5500；黄金目标5000美元。" }, link: "https://www.ubs.com/global/en/wealthmanagement/insights.html", institution: "UBS", has_pdf: false, pdf_url: "" },
    { title: { en: "Deutsche Bank — 2027 Market Outlook", zh: "德意志银行 — 2027市场展望" }, desc: { en: "December ECB hike likely the last of the cycle as energy pass-through stays limited.", zh: "12月加息或为本轮最后一次，能源传导有限。" }, link: "https://www.db.com/insights/en/investment-outlook", institution: "Deutsche Bank", has_pdf: false, pdf_url: "" },
    { title: { en: "Citi — Global Perspectives & 2027 Outlook", zh: "花旗 — 全球视角与2027展望" }, desc: { en: "Cross-asset views on rates, AI capex and regional equity allocation into the new year.", zh: "跨资产视角涵盖利率、AI资本开支与区域股票配置。" }, link: "https://www.citivelocity.com/citigps/", institution: "Citi", has_pdf: false, pdf_url: "" },
    { title: { en: "Nomura — Global Macro Research", zh: "野村 — 全球宏观研究" }, desc: { en: "Research on BOJ normalization, JGB yields and Asian currency dynamics.", zh: "聚焦日本央行正常化、日债收益率与亚洲汇率动态。" }, link: "https://www.nomura.com/insights/", institution: "Nomura", has_pdf: false, pdf_url: "" },
    { title: { en: "Barclays — European Equity Strategy", zh: "巴克莱 — 欧洲股票策略" }, desc: { en: "Raised European autos to neutral, least bearish in five years; structural issues persist.", zh: "上调欧洲汽车至中性，五年最不悲观，但结构问题仍在。" }, link: "https://www.barclays.com/insights.html", institution: "Barclays", has_pdf: false, pdf_url: "" },
    { title: { en: "PIMCO — 2027 Secular Outlook", zh: "PIMCO — 2027长期展望" }, desc: { en: "Views on the new neutral rate, term premia and fixed-income opportunities in a higher-rate regime.", zh: "探讨新中性利率、期限溢价与高利率下的固收机会。" }, link: "https://www.pimco.com/en-us/insights/", institution: "PIMCO", has_pdf: true, pdf_url: "https://www.pimco.com/en-us/insights/" },
    { title: { en: "HSBC — 2027 Investment Outlook", zh: "汇丰 — 2027投资展望" }, desc: { en: "Forecasts Shanghai Composite 4,000, CSI 300 4,600 and Shenzhen Component 12,500 by end-2027.", zh: "预计2027年底上证4000、沪深300 4600、深证成指12500点。" }, link: "https://www.hsbc.com/insights/", institution: "HSBC", has_pdf: false, pdf_url: "" },
    { title: { en: "中信证券 — 2027年投资策略", zh: "中信证券 — 2027年投资策略" }, desc: { en: "Non-AI sectors find a turn as AI investment slows; barbell of dividends and growth, return to value.", zh: "AI放缓下非AI板块迎转机；红利与成长杠铃，回归价值。" }, link: "https://www.citics.com/", institution: "中信证券", has_pdf: false, pdf_url: "" },
    { title: { en: "中国证券报 — 稳市机制专题", zh: "中国证券报 — 稳市机制专题" }, desc: { en: "Coverage of the CSRC's stabilization toolkit, national-team role and counter-cyclical IPO controls.", zh: "报道证监会稳市工具、国家队作用与IPO逆周期调节。" }, link: "https://www.cs.com.cn/", institution: "中国证券报", has_pdf: false, pdf_url: "" }
  ],
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "A global tightening week is done: the Fed, ECB and BOJ all raised rates, while the Bank of England held. The common driver is inflation persistence, but the sources differ—energy in Europe, broad demand in the US, a weak yen in Japan.", zh: "全球收紧周落幕：美联储、欧央行与日央行均加息，英央行按兵。共因是通胀顽固，但成因各异——欧洲能源、美国需求、日本弱日元。" },
      { en: "The near-term test is whether higher yields break the AI-capex narrative. Vendor financing, extended payment terms and a $232bn collateralized-credit boom mean the AI trade now carries credit risk as well as equity risk.", zh: "短期考验是高收益率是否击穿AI资本开支叙事。供应商融资、延长账期与2320亿美元抵押信贷意味着AI交易兼具信用与股票风险。" },
      { en: "China remains the policy outlier in a good way: stabilization is being institutionalized, valuations are cheap and foreign targets point to 4,500-4,800 on the CSI 300. The barbell—dividends plus domestic technology—remains the consensus structure into 2027.", zh: "中国是难得的政策异类：稳市制度化、估值便宜，外资给沪深300目标4500-4800点。红利加国产科技的杠铃仍是2027年共识结构。" }
    ]
  },
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "AI & Markets", zh: "AI与市场周期" }, source: "高盛", title: { en: "Markets Outlook 2027: Growing Pains", zh: "2027市场展望：成长的烦恼" }, view: { en: "Goldman sees stable growth and declining inflation, but a maturing market cycle with downside risk. The AI impulse—a bigger driver of equity gains than GDP—is peaking; bonds regain macro and hedging value.", zh: "高盛看增长稳、通胀降，但周期老化风险偏下行。AI脉冲对股市贡献大于GDP，正见顶；债券重获宏观与对冲价值。" }, implication: { en: "Diversify into bonds and hedges; expect higher base volatility and a rotation from AI infrastructure to users of AI.", zh: "分散至债券与对冲；波动中枢抬升，资金从AI基建转向AI应用方。" } },
      { id: "mv2", theme: { en: "Global Equities", zh: "全球股票策略" }, source: "摩根士丹利", title: { en: "2027: The Year to Embrace Risk", zh: "2027：拥抱风险之年" }, view: { en: "Morgan Stanley recommends maximum overweight equities, targeting the S&P 500 at 8,700 (about +15%). Global forward P/E near 15x is the cheapest since 2023; hyperscaler capex of $1.7tn underpins earnings.", zh: "大摩建议最高超配股票，标普目标8700点（约涨15%）。全球远期市盈率约15倍为2023年来最低；1.7万亿美元云资本开支支撑盈利。" }, implication: { en: "Lean into quality balance sheets and cash generators; gold is the top commodity, oil eases toward $75.", zh: "偏好优质资产负债表与现金生成者；黄金首选商品，油价回落至75美元。" } },
      { id: "mv3", theme: { en: "Rates & Inflation", zh: "利率与通胀" }, source: "摩根大通", title: { en: "AI Cycle Mid-Course, Not the End", zh: "AI周期属中途而非终结" }, view: { en: "JPMorgan Asset Management keeps a S&P 500 target of 8,000 and calls the selloff a mid-cycle correction within the AI supercycle. Private bank expects three hikes (Dec, Jan, Mar) before a 2028 pivot.", zh: "摩根大通资管维持标普8000点目标，称回调是AI超级周期中期调整；私行预计12月、1月、3月加息三次后2028转向。" }, implication: { en: "Stay invested but hedge rate risk; treat dips as accumulation while earnings hold.", zh: "保持仓位但对冲利率风险；盈利稳健时逢跌加仓。" } },
      { id: "mv4", theme: { en: "Allocation", zh: "资产配置" }, source: "贝莱德", title: { en: "2027 Investment Priorities", zh: "2027投资焦点" }, view: { en: "BlackRock moved US equities to neutral and upgraded Treasuries. AI is moving from a 'must-build' certainty to whether build scale matches adoption; a sharp spend slowdown could hit stocks but cool yields.", zh: "贝莱德将美股调中性、上调美债。AI从必建确定性转向建设规模与落地匹配；支出骤降冲击股市但压低收益率。" }, implication: { en: "Add duration and rebalance toward bonds; reduce concentration in AI infrastructure winners.", zh: "增加久期并向债券再平衡，降低AI基建赢家集中度。" } },
      { id: "mv5", theme: { en: "China A-Shares", zh: "中国A股策略" }, source: "中信证券", title: { en: "Cross-Year Positioning", zh: "跨年布局策略" }, view: { en: "CITIC says most valuation compression is done; 2027 brings more structural turns, with non-AI sectors recovering as AI investment slows. Absolute-return funds are underweight and face a fear of missing out.", zh: "中信称估值收缩多已完成，2027结构性转机增多，AI放缓下非AI板块修复；绝对收益仓位低、存踏空担忧。" }, implication: { en: "Barbell high-dividend with technology; focus on earnings delivery over multiple expansion.", zh: "红利与科技杠铃配置，重盈利兑现而非估值扩张。" } },
      { id: "mv6", theme: { en: "China Equities", zh: "中国市场展望" }, source: "高盛", title: { en: "2027 China Strategy", zh: "2027中国市场策略" }, view: { en: "Goldman upgraded H-shares to regional overweight, kept MSCI China at 85 and CSI 300 at 4,500 (about +10% in 2027), citing forward P/E near 9.8x—one standard deviation below the 10-year mean.", zh: "高盛上调H股至区域超配，维持MSCI中国85、沪深300 4500点，因远期市盈率约9.8倍低于十年均值一个标准差。" }, implication: { en: "Overweight healthcare, semis and consumer services; expect a volatile start to 2027.", zh: "超配医疗、半导体与消费者服务；2027年初或震荡。" } },
      { id: "mv7", theme: { en: "Global Macro", zh: "全球宏观" }, source: "摩根士丹利", title: { en: "2027 Economic Outlook: Powered by AI, Tested by Oil", zh: "2027经济展望：AI驱动、油价考验" }, view: { en: "Morgan Stanley forecasts 2.5% US growth in 2027 with AI adding over 1pp; a short hiking cycle peaks at 4.25%-4.50%, with cuts in 2028. Global core inflation eases from 2.5% to 2.4%.", zh: "大摩预计2027美国增长2.5%、AI贡献超1个百分点；加息短暂、峰值4.25%-4.50%，2028降息；全球核心通胀2.5%降至2.4%。" }, implication: { en: "Position for a short cycle; energy spikes are the main risk to the disinflation call.", zh: "按短周期布局；能源飙升是通胀回落判断主风险。" } },
      { id: "mv8", theme: { en: "Commodities", zh: "黄金与商品" }, source: "美银", title: { en: "Gold Top Pick for 2027", zh: "黄金为2027首选资产" }, view: { en: "Bank of America named gold its top 2027 asset with a $5,000 target, as persistent real-rate stress, central-bank buying and geopolitical risk sustain demand.", zh: "美银将黄金列为2027首选资产、目标5000美元，实际利率压力、央行购金与地缘风险支撑需求。" }, implication: { en: "Maintain strategic gold exposure as a hedge to fiscal and FX risk.", zh: "维持黄金战略敞口，对冲财政与汇率风险。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "Memory / HBM", zh: "存储与HBM" }, source: "摩根大通", title: { en: "Memory Cycle: Peak Pricing, Not Peak Demand", zh: "存储周期：价格见顶而非需求见顶" }, view: { en: "JPMorgan forecasts HBM ASP nearly doubling in 2027 to $3.8/Gb and the HBM market reaching $203.7bn from $65.1bn in 2026, with a 17% supply gap in 2027.", zh: "摩根大通预计2027年HBM均价近翻倍至3.8美元/Gb，市场规模由651亿升至2037亿美元，2027供给缺口17%。" } },
      { id: "iv2", theme: { en: "Semiconductors", zh: "半导体" }, source: "瑞银", title: { en: "Nvidia On Course for 2027 Ramp", zh: "英伟达2027爬坡按计划推进" }, view: { en: "UBS keeps Nvidia on course, raising 2027 rack forecasts to 97k and seeing CoWoS capacity at 270k wafers/month in 2027; DRAM tightness lasts to Q2 2028.", zh: "瑞银称英伟达路线不变，2027机架预测上调至9.7万，CoWoS产能达27万片/月，DRAM紧张至2028二季度。" } },
      { id: "iv3", theme: { en: "Greater China Semis", zh: "大中华半导体" }, source: "摩根士丹利", title: { en: "Attractive; Memory Innovation Key", zh: "评级吸引，内存创新为关键" }, view: { en: "Morgan Stanley sees a $1.5tn global semi market by 2030, AI about half. TSMC may expand CoWoS to 260k wafers/month by 2028; memory innovation TAM ex-HBM ~$25bn.", zh: "大摩看2030年全球半导体市场1.5万亿美元、AI占半；台积电2028年CoWoS或扩至26万片/月，非HBM内存创新TAM约250亿美元。" } },
      { id: "iv4", theme: { en: "Solid-State Batteries", zh: "固态电池与储能" }, source: "中信证券", title: { en: "Battery & Energy Management 2027", zh: "电池与能源管理2027策略" }, view: { en: "CITIC expects global lithium battery demand of 3,960GWh in 2027 (+25%) and solid-state breakthroughs; China's energy-storage installs seen up 30-40% domestically.", zh: "中信预计2027全球锂电需求3960GWh（增25%），固态电池突破；国内储能装机增30%-40%。" } },
      { id: "iv5", theme: { en: "Brokerages", zh: "非银金融" }, source: "中信证券", title: { en: "From Financing Market to Investment Market", zh: "从融资市到投资市" }, view: { en: "CITIC says securities firms gain a dividend-investment attribute for the first time, with 2026 ROE at 8.38% and top-broker A/H dividend yields of 4.4%/7.0%.", zh: "中信称券商首次具红利投资属性，2026年ROE达8.38%，头部A/H股息率4.4%/7.0%。" } },
      { id: "iv6", theme: { en: "AI Infrastructure", zh: "AI基建与电力" }, source: "Bernstein", title: { en: "Power Is the New Bottleneck", zh: "电力成为新瓶颈" }, view: { en: "Bernstein and peers argue that from 2029 US data-center build-out may lag AI chip supply, with a ~20GW capacity gap by 2030—making power and cooling the scarce inputs.", zh: "伯恩斯坦等认为2029年起美国数据中心建设或落后芯片供给，2030容量缺口近20GW，电力与散热成稀缺要素。" } }
    ]
  }
};
