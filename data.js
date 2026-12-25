const BRIEF_DATA = {
  date: { en: "December 25, 2026", zh: "2026年12月25日" },
  headline: { en: "Holiday-thin rallies meet a hawkish rate path; AI capex and chip curbs set the 2027 tone", zh: "假期缩量反弹遭遇鹰派利率路径，AI资本开支与芯片管制定调2027" },
  sources: {
    international: [
      { name: "Financial Times", zh: "金融时报", highlight: true },
      { name: "Bloomberg", zh: "彭博社", highlight: false },
      { name: "Reuters", zh: "路透社", highlight: false },
      { name: "New York Times", zh: "纽约时报", highlight: false },
      { name: "New Yorker", zh: "纽约客", highlight: false },
      { name: "Wall Street Journal", zh: "华尔街日报", highlight: true },
      { name: "Morgan Stanley", zh: "摩根士丹利", highlight: true, tag: "2027 Outlook" },
      { name: "Goldman Sachs", zh: "高盛", highlight: true, tag: "Semiconductor Outlook" },
      { name: "JPMorgan", zh: "摩根大通", highlight: true, tag: "2027 Equity Outlook" },
      { name: "BlackRock", zh: "贝莱德", highlight: false, tag: "2027 Global Outlook" }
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
        id: "cn1", category: "capital_market", source: "每日经济新闻",
        investment_advice: { en: "Bank capital replenishment supports credit growth; watch dilution versus dividend stability.", zh: "银行补资本支撑信贷扩张，留意摊薄与分红稳定性的平衡。" },
        parts: [
          { type: "seg", text: { en: "ICBC completed a 100 billion yuan private placement at 9.48 yuan per share.", zh: "工商银行完成1000亿元定增，发行价9.48元、共105.49亿股。" }, what_it_means: { en: "Tier-1 capital is bolstered for lending and loss absorption.", zh: "核心一级资本得到补充，为信贷投放与风险抵御留出空间。" }, why_it_happened: { en: "The Ministry of Finance and tobacco groups subscribed fully in cash.", zh: "财政部及多家烟草企业以现金全额认购，国有资本强化压舱石角色。" }, where_it_leads: { en: "Other big banks may follow with state-backed capital raises.", zh: "其他大行或跟进国有资本主导的股权融资。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Net proceeds were 99.969 billion yuan, with no public-market placement.", zh: "募集资金净额999.69亿元，未向二级市场公众发行。" }, what_it_means: { en: "Existing shareholders face limited free-float supply pressure.", zh: "对二级市场流通盘冲击有限，供给压力可控。" }, why_it_happened: { en: "Allocations went to six state-linked strategic investors.", zh: "发行对象为财政部及中烟系六家战略投资者。" }, where_it_leads: { en: "Focus turns to how quickly the capital lifts loan growth.", zh: "后续关注资本到位后信贷投放的兑现速度。" } }
        ]
      },
      {
        id: "cn2", category: "capital_market", source: "证券时报",
        investment_advice: { en: "Favor REITs with durable cash flows and disciplined pricing as supply quality improves.", zh: "供给定价趋严下，优选现金流稳健、定价克制的REITs。" },
        parts: [
          { type: "seg", text: { en: "Both exchanges unveiled tighter REITs issuance and trading rules.", zh: "沪深交易所同步优化REITs发行交易机制，覆盖定价与配售。" }, what_it_means: { en: "Long-term investors gain a larger role in bookbuilding.", zh: "长期资金在网下询价中的话语权提升。" }, why_it_happened: { en: "Regulators want to curb aggressive pricing and short-term flipping.", zh: "监管意在规范管理人定价行为、抑制短期套利。" }, where_it_leads: { en: "Differentiated lock-ups and high-low bid exclusion may be piloted.", zh: "差异化锁定与高低价剔除机制有望落地。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Shenzhen currently lists 32 REITs raising nearly 77 billion yuan.", zh: "深市现有32只REITs上市，累计募集近770亿元。" }, what_it_means: { en: "Commercial property REITs have broadened the asset base.", zh: "商业不动产REITs落地，资产类型持续丰富。" }, why_it_happened: { en: "Authorities are using REITs to help clear property inventory.", zh: "政策借REITs盘活存量资产、支持去库存。" }, where_it_leads: { en: "More private infrastructure and commercial assets may list.", zh: "更多民营基建与商业物业有望入场。" } }
        ]
      },
      {
        id: "cn3", category: "capital_market", source: "东方财富",
        investment_advice: { en: "Selective IPO demand persists in silicon photonics; avoid chasing first-day premiums.", zh: "硅光等硬科技IPO仍有结构性需求，忌追高首日溢价。" },
        parts: [
          { type: "seg", text: { en: "Xihe Technology debuts on the STAR Market on December 25.", zh: "羲禾科技12月25日登陆科创板，为独立第三方硅光芯片设计商。" }, what_it_means: { en: "Domestic optical-chip design gains a pure-play listing.", zh: "国产硅光集成芯片迎来纯正上市标的。" }, why_it_happened: { en: "AI data-center interconnect demand is lifting optical components.", zh: "AI数据中心互连需求带动光器件景气。" }, where_it_leads: { en: "Peers may accelerate IPO filings on the STAR Market.", zh: "同类企业或加快科创板申报节奏。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Yilian convertible bond opens for subscription, sized at 1.18 billion yuan.", zh: "壹连转债同日申购，发行规模约11.8亿元。" }, what_it_means: { en: "Convertible supply stays active despite thin equity turnover.", zh: "权益缩量下转债供给仍保持活跃。" }, why_it_happened: { en: "Listed firms use convertibles to fund capacity at lower coupons.", zh: "上市公司借低票息转债融资扩产。" }, where_it_leads: { en: "Credit selection matters more as equity volatility persists.", zh: "股市波动延续，转债信用甄别重要性上升。" } }
        ]
      },
      {
        id: "cn4", category: "stock", source: "中国证券报",
        investment_advice: { en: "Thin volume argues for quality large caps and high-dividend buffers over crowded themes.", zh: "缩量格局下宜以质量蓝筹与高股息为底仓，慎追拥挤主题。" },
        parts: [
          { type: "seg", text: { en: "The Shanghai Composite rose 0.14% to 3,583.72 on December 24.", zh: "12月24日沪指涨0.14%报3583.72点，深成指涨0.39%。" }, what_it_means: { en: "Gains were narrow with tech-leading ChiNext up 0.48%.", zh: "涨幅温和，创业板指涨0.48%领跑宽基。" }, why_it_happened: { en: "Turnover shrank 112.7 billion yuan to 1.2 trillion, a yearly low.", zh: "两市成交缩量1127亿元至1.2万亿元，创年内新低。" }, where_it_leads: { en: "Range-bound trading likely until fresh macro catalysts arrive.", zh: "缺乏新催化前，指数大概率维持震荡。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "STAR 50 climbed over 1% late in the session on chip strength.", zh: "科创50尾盘拉升涨超1%，科技板块修复领先。" }, what_it_means: { en: "Capital is rotating within the market rather than entering.", zh: "资金以存量调仓为主，增量入场意愿偏弱。" }, why_it_happened: { en: "Holiday caution kept positions light ahead of year-end.", zh: "年末假期前观望情绪浓厚，仓位维持低位。" }, where_it_leads: { en: "January earnings previews could break the stalemate.", zh: "1月业绩预告或成为打破僵局的触发点。" } }
        ]
      },
      {
        id: "cn5", category: "stock", source: "财联社",
        investment_advice: { en: "Insider buying signals management confidence but does not reverse sector pricing pressure.", zh: "实控人增持释放信心信号，但难逆转板块估值压力。" },
        parts: [
          { type: "seg", text: { en: "GigaDevice controller Zhu Yiming bought 4.56 million shares.", zh: "兆易创新实控人朱一明12月14至24日增持456.48万股。" }, what_it_means: { en: "About 1.01 billion yuan was deployed in ten days.", zh: "累计增持金额约10.11亿元，力度较大。" }, why_it_happened: { en: "Memory prices are firm and the stock had pulled back.", zh: "存储价格坚挺而股价回调，管理层借机护盘。" }, where_it_leads: { en: "Other semiconductor founders may follow with buybacks.", zh: "其他半导体公司实控人或跟进增持回购。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The purchase was funded personally without leverage disclosure.", zh: "本次增持以自有资金实施，未披露杠杆安排。" }, what_it_means: { en: "It reduces concerns over short-term forced selling.", zh: "降低短期被动平仓风险，信号相对干净。" }, why_it_happened: { en: "Regulators encourage controlling holders to stabilize valuations.", zh: "监管鼓励大股东与实控人维护市值稳定。" }, where_it_leads: { en: "Watch memory contract pricing in the first quarter.", zh: "后续跟踪一季度存储合约价走势。" } }
        ]
      },
      {
        id: "cn6", category: "stock", source: "新浪财经",
        investment_advice: { en: "Watch integration risk in quartz components; acquisition expands platform breadth.", zh: "关注石英零部件整合风险，并购有助拓展平台化布局。" },
        parts: [
          { type: "seg", text: { en: "Kema Technology plans to buy 66.69% of Shenyang Jingrun.", zh: "珂玛科技拟以发股、可转债及现金收购沈阳晶润66.69%股权。" }, what_it_means: { en: "It adds high-purity quartz parts for semiconductor tools.", zh: "标的从事半导体设备高纯石英零部件研发生产。" }, why_it_happened: { en: "Localization of tool components is accelerating.", zh: "半导体设备零部件国产替代提速。" }, where_it_leads: { en: "Shares and convertibles resume trading on December 25.", zh: "公司股票及可转债12月25日复牌。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The deal is not expected to count as a major restructuring.", zh: "交易预计不构成重大资产重组，审计评估仍在进行。" }, what_it_means: { en: "Approval friction is lower than for a full restructuring.", zh: "审批流程相对简化，落地不确定性较低。" }, why_it_happened: { en: "Target valuation and consideration are not yet finalized.", zh: "标的估值与交易作价尚未最终确定。" }, where_it_leads: { en: "Further semiconductor components M&A may follow.", zh: "行业平台化整合案例有望继续增加。" } }
        ]
      },
      {
        id: "cn7", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "The PBOC will inject 200 billion yuan via 1-year MLF on December 25.", zh: "央行12月25日开展2000亿元1年期MLF操作。" }, what_it_means: { en: "Medium-term liquidity remains ample into year-end.", zh: "跨年中长期流动性保持合理充裕。" }, why_it_happened: { en: "400 billion yuan of MLF matures this month.", zh: "12月有4000亿元MLF到期，属缩量续作。" }, where_it_leads: { en: "Money-market rates should stay near current easy levels.", zh: "资金利率料维持低位平稳。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "DR007 has eased to around 1.26%, below policy guidance.", zh: "DR007回落至1.26%附近，隔夜DR001跌破1.25%。" }, what_it_means: { en: "Bank funding conditions are comfortably loose.", zh: "银行间资金面宽松平稳，短端利率下行。" }, why_it_happened: { en: "The central bank is smoothing calendar-year-end demand.", zh: "央行前瞻性管理跨年资金波动。" }, where_it_leads: { en: "Bond yields may stay supported near term.", zh: "债市短端仍有支撑，长端看政策预期。" } }
        ]
      },
      {
        id: "cn8", category: "macro", source: "国家发改委",
        parts: [
          { type: "seg", text: { en: "China cut gasoline and diesel prices by 275 and 270 yuan per tonne.", zh: "12月24日24时起汽、柴油每吨分别下调275元和270元。" }, what_it_means: { en: "92-octane gasoline falls 0.22 yuan per litre.", zh: "92号汽油每升下调0.22元，加满50升少花11元。" }, why_it_happened: { en: "Refined-product pricing tracks crude, with WTI near 81 dollars.", zh: "成品油随国际油价调整，WTI原油报约81美元。" }, where_it_leads: { en: "Lower fuel costs marginally ease transport and CPI pressure.", zh: "物流成本小幅回落，缓和交通项通胀压力。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The adjustment takes effect at midnight on December 24.", zh: "调价自12月24日24时起执行，为年末再度下调。" }, what_it_means: { en: "Household and industrial energy bills edge lower.", zh: "居民与工业用能成本小幅减轻。" }, why_it_happened: { en: "Global oil trade remains volatile amid Middle East tension.", zh: "中东局势扰动下国际油价区间震荡。" }, where_it_leads: { en: "Energy inputs should stay a disinflationary drag in Q1.", zh: "一季度能源项对CPI仍偏拖累。" } }
        ]
      },
      {
        id: "cn9", category: "macro", source: "商务部",
        parts: [
          { type: "seg", text: { en: "Trade-in subsidies drove over 2.4 trillion yuan of sales this year.", zh: "商务部称以旧换新带动相关商品销售超2.4万亿元。" }, what_it_means: { en: "About 300 million people benefited from the programme.", zh: "政策惠及3亿人次，有效推动消费提质升级。" }, why_it_happened: { en: "Appliances, autos and electronics received direct support.", zh: "家电、汽车与消费电子获得财政直补。" }, where_it_leads: { en: "Implementation will be refined in 2027 for better efficiency.", zh: "2027年将优化实施机制，提升政策效能。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Commerce Ministry pledges to expand services and inbound consumption.", zh: "商务部将扩大服务消费、入境消费并推动零售业创新。" }, what_it_means: { en: "Policy is broadening from durables to services.", zh: "扩内需从耐用品向服务消费延伸。" }, why_it_happened: { en: "Central economic work conference put demand and jobs first.", zh: "中央经济工作会议将扩内需与就业优先置于突出位置。" }, where_it_leads: { en: "Watch targeted support for elderly care and tourism.", zh: "关注养老、文旅康养等定向支持措施。" } }
        ]
      },
      {
        id: "cn10", category: "policy", source: "财联社",
        parts: [
          { type: "seg", text: { en: "PBOC Governor Pan Gongsheng met CSRC Chairman Wu Qing.", zh: "央行行长潘功胜与证监会主席吴清举行会谈。" }, what_it_means: { en: "Policy coordination on market stabilization is deepening.", zh: "两部门深化稳市协同，释放稳预期信号。" }, why_it_happened: { en: "Equity turnover hit a yearly low amid year-end caution.", zh: "年末成交萎缩至年内新低，需强化流动性保障。" }, where_it_leads: { en: "Central Huijin's quasi-stabilization role may be upgraded.", zh: "中央汇金类平准基金功能有望进一步优化。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "They also discussed bond-market connectivity and joint regulation.", zh: "双方还讨论债券市场互联互通与协同监管。" }, what_it_means: { en: "Cross-market liquidity tools could expand in 2027.", zh: "跨市场流动性支持工具或进一步扩容。" }, why_it_happened: { en: "Both regulators aim to build a durable stabilization framework.", zh: "监管层着力完善资本市场稳市长效机制。" }, where_it_leads: { en: "Expect clearer rules on the two support facilities.", zh: "支持资本市场两项工具的使用细则值得期待。" } }
        ]
      },
      {
        id: "cn11", category: "policy", source: "证券时报",
        parts: [
          { type: "seg", text: { en: "Seven agencies issued measures to protect private enterprise rights.", zh: "发改委等七部门印发法治护航民营经济重点举措。" }, what_it_means: { en: "Fair-competition review and market-access rules get tighter.", zh: "严格落实公平竞争审查，动态清理隐性准入壁垒。" }, why_it_happened: { en: "Authorities are implementing the private economy promotion law.", zh: "全面贯彻民营经济促进法，激发民间投资活力。" }, where_it_leads: { en: "Private investment in infrastructure may pick up.", zh: "民企参与重大基建与新兴产业的门槛或下降。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The notice calls for long-term mechanisms against hidden barriers.", zh: "通知提出健全清理和遏制隐性壁垒的长效机制。" }, what_it_means: { en: "State and private firms get more equal treatment.", zh: "各类经营主体公平竞争环境有望改善。" }, why_it_happened: { en: "Weak private capex has weighed on domestic demand.", zh: "民间投资偏弱拖累内需修复。" }, where_it_leads: { en: "Execution at the provincial level is the key test.", zh: "地方落地执行力度将是成效关键。" } }
        ]
      },
      {
        id: "cn12", category: "policy", source: "新华社",
        parts: [
          { type: "seg", text: { en: "Housing ministry pledges to stabilize property in 2027.", zh: "全国住房城乡建设工作会议提出2027年努力稳住房地产市场。" }, what_it_means: { en: "New-model basic institutions will land smoothly.", zh: "项目公司制、主办银行制、现房销售制平稳落地。" }, why_it_happened: { en: "The sector remains a drag on investment and confidence.", zh: "地产仍是投资与居民信心的关键拖累项。" }, where_it_leads: { en: "Inventory reduction and urban renewal stay policy priorities.", zh: "控增量、去库存、优供给仍是主线。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The draft Financial Law enters its third legislative reading.", zh: "金融法草案三次审议稿将审议，强化投资者保护。" }, what_it_means: { en: "Consumer protection and regulatory coordination are tightened.", zh: "金融消费者与投资者保护力度进一步加大。" }, why_it_happened: { en: "Regulators seek a firmer legal base for systemic risk control.", zh: "为防风险与协同监管夯实法律基础。" }, where_it_leads: { en: "Compliance costs rise for weaker financial institutions.", zh: "中小金融机构合规与治理要求将提高。" } }
        ]
      }
    ] },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      {
        id: "as1", category: "capital_market", source: "科创板日报",
        parts: [
          { type: "seg", text: { en: "SK Hynix will commit 10 billion dollars to an AI chip fund.", zh: "SK海力士将向新设AI及半导体投资基金出资100亿美元。" }, what_it_means: { en: "13.4 trillion won will be paid in quarterly instalments in 2027.", zh: "13.4万亿韩元将于2027年按季现金缴付。" }, why_it_happened: { en: "The memory maker seeks exposure beyond its own cycle.", zh: "存储大厂希望分享AI长期增长并提升投资回报。" }, where_it_leads: { en: "More Asian chipmakers may deploy cash into AI ecosystems.", zh: "亚洲芯片厂或加大产业链股权投资。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The fund is structured as an external vehicle.", zh: "投资将通过设立外部基金间接进行。" }, what_it_means: { en: "It limits direct balance-sheet consolidation risk.", zh: "以间接出资方式降低并表与直接经营风险。" }, why_it_happened: { en: "Memory profits are at cyclical highs.", zh: "存储景气高位带来充裕现金流。" }, where_it_leads: { en: "Capital recycling could support AI infrastructure supply.", zh: "产业资本循环有望支撑AI基建供给。" } }
        ]
      },
      {
        id: "as2", category: "capital_market", source: "中新经纬",
        parts: [
          { type: "seg", text: { en: "Samsung plans a 20 trillion won DRAM line, its largest ever.", zh: "三星拟投20万亿韩元新建DRAM产线，为史上最大单笔投资。" }, what_it_means: { en: "Capacity of 160,000 wafers a month will be added.", zh: "新线月产能16万片晶圆，瞄准高端DRAM。" }, why_it_happened: { en: "AI servers are tightening memory supply through 2027.", zh: "AI服务器需求令存储供应持续偏紧。" }, where_it_leads: { en: "Equipment orders for etch and deposition should benefit.", zh: "半导体设备订单有望继续受益。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Samsung's internal 2027 operating profit target is 580 trillion won.", zh: "三星内部将2027年营业利润目标定为约580万亿韩元。" }, what_it_means: { en: "That is roughly 53% above 2026 market estimates.", zh: "较机构对今年约380万亿韩元的预期高逾五成。" }, why_it_happened: { en: "HBM pricing and long-term contracts lift visibility.", zh: "HBM涨价与长约锁定提升盈利能见度。" }, where_it_leads: { en: "Consensus earnings estimates may face upward revisions.", zh: "市场盈利预测或面临上修。" } }
        ]
      },
      {
        id: "as3", category: "capital_market", source: "华尔街见闻",
        parts: [
          { type: "seg", text: { en: "Samsung and SK Hynix extended memory LTAs to seven years.", zh: "三星、SK海力士将存储长协由五年延长至七年。" }, what_it_means: { en: "Contracts now lock in supply through 2033.", zh: "订单锁定至2033年，产能能见度显著提升。" }, why_it_happened: { en: "Big tech is scrambling to secure AI memory capacity.", zh: "科技巨头提前锁定产能，担忧中长期短缺。" }, where_it_leads: { en: "Micron's remaining performance obligations rose to 172 billion dollars.", zh: "美光剩余履约义务环比增约28%至1720亿美元。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Samsung and Broadcom are co-developing panel-level packaging.", zh: "三星联手博通研发面板级封装，瞄准12组HBM的XPU。" }, what_it_means: { en: "Advanced packaging is becoming the next AI bottleneck.", zh: "大尺寸封装成为AI芯片竞争新焦点。" }, why_it_happened: { en: "Custom XPU orders from Google and Meta are expanding.", zh: "谷歌、Meta等定制芯片需求扩张。" }, where_it_leads: { en: "TSMC, Intel and ASE are accelerating similar capacity.", zh: "台积电、英特尔与日月光同步加码。" } }
        ]
      },
      {
        id: "as4", category: "stock", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "Nikkei 225 rose 0.70% to 60,615.39 on December 24.", zh: "日经225指数12月24日涨0.70%报60615.39点。" }, what_it_means: { en: "The index is up about 20% year to date.", zh: "年内累计涨幅约20.4%，表现居发达市场前列。" }, why_it_happened: { en: "A rebound in AI names offset chip-equipment weakness.", zh: "AI概念回暖抵消半导体设备股回调。" }, where_it_leads: { en: "Rate-hike expectations remain the main valuation headwind.", zh: "加息预期仍是估值端主要压制。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Chip tools had led earlier declines on export-control fears.", zh: "此前芯片管制担忧令东京电子、爱德万等领跌。" }, what_it_means: { en: "Sector dispersion inside the index is unusually wide.", zh: "指数内部板块分化明显，单一读数易失真。" }, why_it_happened: { en: "Washington's chip bill targets advanced equipment exports.", zh: "美国国会芯片法案瞄准先进设备出口。" }, where_it_leads: { en: "Watch the bill's final signing and retaliatory measures.", zh: "关注法案最终签署及潜在反制。" } }
        ]
      },
      {
        id: "as5", category: "stock", source: "陆家嘴财经早餐",
        parts: [
          { type: "seg", text: { en: "KOSPI gained 0.44% to 5,246.43, up 24.5% this year.", zh: "韩国KOSPI 12月24日涨0.44%报5246.43点，年内涨24.5%。" }, what_it_means: { en: "Memory leaders continue to anchor index gains.", zh: "存储双雄仍是指数上行的核心驱动。" }, why_it_happened: { en: "Long-term supply deals and HBM pricing lifted the sector.", zh: "长协延期与HBM涨价提振板块情绪。" }, where_it_leads: { en: "Foreign net selling remains a persistent risk.", zh: "外资连续净卖出仍是隐忧。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Korea Zinc jumped 9.18% and Doosan Enerbility rose 7.71%.", zh: "12月23日韩国锌业涨9.18%，斗山能源涨7.71%。" }, what_it_means: { en: "Gains are broadening beyond semiconductors.", zh: "涨势由半导体向材料与电力设备扩散。" }, why_it_happened: { en: "Commodity and power-infrastructure themes attracted bids.", zh: "资源与电力基建题材获资金追捧。" }, where_it_leads: { en: "Index breadth may improve if inflows stabilize.", zh: "若资金面企稳，行情宽度有望改善。" } }
        ]
      },
      {
        id: "as6", category: "stock", source: "恒生指数公司",
        parts: [
          { type: "seg", text: { en: "Hang Seng rose 0.46% to 22,697.41 on December 24.", zh: "恒生指数12月24日涨0.46%报22697.41点。" }, what_it_means: { en: "Hang Seng TECH added 0.81% to 3,621.78.", zh: "恒生科技指数涨0.81%报3621.78点，弹性更强。" }, why_it_happened: { en: "Mainland tech reopening and southbound flows offered support.", zh: "科技情绪修复与南向资金提供支撑。" }, where_it_leads: { en: "Hong Kong markets are closed for Christmas on December 25.", zh: "12月25日港股休市，港股通同步暂停。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The index is still down about 11.4% year to date.", zh: "恒指年内仍累跌约11.4%，显著落后亚太同业。" }, what_it_means: { en: "Offshore liquidity remains the key constraint.", zh: "离岸流动性偏紧持续压制估值。" }, why_it_happened: { en: "Fed tightening has raised Hong Kong funding costs.", zh: "美联储加息推高港元融资成本。" }, where_it_leads: { en: "A 2027 liquidity turn could unlock a valuation catch-up.", zh: "2027年流动性转松或带来补涨窗口。" } }
        ]
      },
      {
        id: "as7", category: "macro", source: "日本总务省",
        parts: [
          { type: "seg", text: { en: "Tokyo core CPI accelerated to 3.1% year on year in December.", zh: "12月东京核心CPI同比涨3.1%，前值2.9%。" }, what_it_means: { en: "Inflation exceeded the BOJ's 2% goal for a fourth month.", zh: "连续第四个月高于日本央行2%目标，为2025年6月来最快。" }, why_it_happened: { en: "Energy and food costs stayed firm despite a softer headline.", zh: "能源与食品价格坚挺，略低于预期中值3.2%。" }, where_it_leads: { en: "Markets are pricing another near-term BOJ hike.", zh: "市场对央行近期再加息的预期升温。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Core-core inflation, excluding fuel, rose 2.6%.", zh: "剔除生鲜与燃料的核心核心CPI同比涨2.6%。" }, what_it_means: { en: "Underlying price pressure is broadening.", zh: "基础通胀压力扩散，不只是能源扰动。" }, why_it_happened: { en: "A weak yen continues to pass through to import prices.", zh: "日元疲软推高进口价格传导。" }, where_it_leads: { en: "Wage negotiations in spring will guide the next move.", zh: "春季劳资谈判结果将左右后续加息节奏。" } }
        ]
      },
      {
        id: "as8", category: "macro", source: "新华财经",
        parts: [
          { type: "seg", text: { en: "Japan's November unemployment rate came in at 2.5%.", zh: "日本11月失业率2.5%，高于预期与前值的2.4%。" }, what_it_means: { en: "The labour market remains tight but is loosening marginally.", zh: "就业仍偏紧，但边际略有松动。" }, why_it_happened: { en: "Services hiring cooled after the holiday boost.", zh: "假期用工高峰过后服务业招聘放缓。" }, where_it_leads: { en: "It gives the BOJ room to prioritize inflation control.", zh: "为央行优先应对通胀提供空间。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "India's Sensex fell 0.95% while Australia's ASX 200 gained 0.65%.", zh: "印度SENSEX跌0.95%，澳大利亚ASX200涨0.65%报9026.90点。" }, what_it_means: { en: "Regional dispersion reflects local rates and sector mix.", zh: "亚太内部走势分化，取决于本地利率与行业权重。" }, why_it_happened: { en: "Banks and miners supported Australia; IT dragged India.", zh: "澳洲银行与矿业护盘，印度IT股承压。" }, where_it_leads: { en: "Select country exposure beats a broad regional bet.", zh: "国别精选优于区域整体配置。" } }
        ]
      },
      {
        id: "as9", category: "macro", source: "印度经济时报",
        parts: [
          { type: "seg", text: { en: "India's benchmark Sensex slipped 0.99% in the latest session.", zh: "印度SENSEX最新一日跌0.99%，为亚太表现最弱市场之一。" }, what_it_means: { en: "IT services names lagged on global tech caution.", zh: "全球科技谨慎情绪拖累印度IT服务股。" }, why_it_happened: { en: "Holiday-shortened trading amplified sector rotation.", zh: "假期缩短的交易周放大板块轮动。" }, where_it_leads: { en: "Domestic consumption remains the structural support.", zh: "内需消费仍是中期核心支撑。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Taiwan's TAIEX led regional gains with a 2.06% jump.", zh: "中国台湾加权指数涨2.06%，领涨亚太。" }, what_it_means: { en: "Chipweights rebounded after export-control jitters.", zh: "芯片权重股在管制担忧后反弹。" }, why_it_happened: { en: "TSMC and memory names recovered part of earlier losses.", zh: "台积电与存储链收复部分失地。" }, where_it_leads: { en: "Policy headlines will keep volatility elevated.", zh: "政策消息面仍将维持高波动。" } }
        ]
      },
      {
        id: "as10", category: "policy", source: "日本央行",
        parts: [
          { type: "seg", text: { en: "The BOJ raised its policy rate to 1.5% on December 18.", zh: "日本央行12月18日以7比2加息25个基点至1.5%。" }, what_it_means: { en: "It is the highest policy rate in 31 years.", zh: "利率创31年来最高，为1989年来首次一年内三加。" }, why_it_happened: { en: "Persistent inflation and yen weakness forced normalization.", zh: "通胀黏性与日元贬值推动货币政策正常化。" }, where_it_leads: { en: "Morgan Stanley sees 1.75% by March 2027.", zh: "摩根士丹利预计2027年3月升至1.75%后暂停。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Yen nevertheless weakened toward 158 per dollar after the move.", zh: "加息后日元不升反跌，一度逼近1美元兑158日元。" }, what_it_means: { en: "Fiscal-expansion worries offset monetary tightening.", zh: "政府扩张性财政担忧抵消加息利好。" }, why_it_happened: { en: "Markets had priced in the hike and sold the fact.", zh: "加息已被充分预期，落地后触发获利了结。" }, where_it_leads: { en: "Fiscal sustainability will remain the yen's swing factor.", zh: "财政可持续性是日元后续关键变量。" } }
        ]
      },
      {
        id: "as11", category: "policy", source: "商务部",
        parts: [
          { type: "seg", text: { en: "China fined two Japanese firms over illicit gallium exports.", zh: "商务部处罚两家在华日企违规出口管制物项金属镓。" }, what_it_means: { en: "Illegal gains were confiscated with fines above 500 million yuan.", zh: "没收违法所得并处罚款合计超5亿元。" }, why_it_happened: { en: "The firms bypassed Chinese dual-use export controls.", zh: "两家企业规避中国出口管制，未经许可大量出口。" }, where_it_leads: { en: "Compliance enforcement on critical minerals is tightening.", zh: "关键矿产出口合规监管趋严。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Beijing also protested a Japanese court ruling on an embassy incident.", zh: "中国驻日使馆就自卫队官员侵闯使馆案判决提出强烈抗议。" }, what_it_means: { en: "Diplomatic friction with Tokyo is adding to trade tension.", zh: "外交摩擦与贸易管制叠加，双边风险上升。" }, why_it_happened: { en: "The ruling was seen as unduly lenient.", zh: "日方法院轻判引发中方强烈不满。" }, where_it_leads: { en: "Watch spillover to Japanese corporate activity in China.", zh: "关注对在华日企经营环境的外溢影响。" } }
        ]
      },
      {
        id: "as12", category: "policy", source: "上海证券报",
        parts: [
          { type: "seg", text: { en: "Shanghai is studying an annual individual housing property tax.", zh: "上海拟开启征收年度个人住房房产税。" }, what_it_means: { en: "Holding costs for multiple-home owners could rise.", zh: "多套房持有成本或上升，影响改善型需求节奏。" }, why_it_happened: { en: "Local governments seek stable fiscal revenue and housing balance.", zh: "地方寻求稳定税源并推动房地产市场平稳。" }, where_it_leads: { en: "Other tier-one cities may watch the pilot's design.", zh: "一线城市或观察试点细则与影响。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Bangladesh signed a deal to buy Chinese J-10CE fighters.", zh: "孟加拉国正式签署从中国采购歼-10CE战机协议。" }, what_it_means: { en: "Chinese defence exports gain a new South Asian customer.", zh: "中国军贸在南亚再获突破。" }, why_it_happened: { en: "Regional air-force modernization needs are rising.", zh: "地区空军装备升级需求上升。" }, where_it_leads: { en: "Defence supply-chain names may see order visibility improve.", zh: "军工产业链订单能见度有望改善。" } }
        ]
      }
    ] },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      {
        id: "us1", category: "capital_market", source: "CNBC",
        investment_advice: { en: "Treat Nvidia's venture stakes as an AI-demand signal, not a free cash-flow cushion.", zh: "英伟达对外投资是需求信号，不宜视作自由现金流缓冲。" },
        parts: [
          { type: "seg", text: { en: "Nvidia invested at least 70 billion dollars across 148 rounds in 2026.", zh: "英伟达2026年参与148轮融资，投入至少700亿美元。" }, what_it_means: { en: "It has become the de facto central banker of AI financing.", zh: "被市场称为「AI央行」，资金多以芯片订单回流。" }, why_it_happened: { en: "Strategic stakes lock in customers and secure GPU demand.", zh: "战略入股绑定客户并锁定芯片订单。" }, where_it_leads: { en: "Analysts expect a more selective stance in 2027.", zh: "评级下调与监管审查或令2027年投资转审慎。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Equity purchases reached 58.1 billion dollars in the first nine months.", zh: "前九个月购股权规模581亿美元，同比大增。" }, what_it_means: { en: "Vendor financing is blurring the line between demand and capital.", zh: "卖方融资模糊了真实需求与资本推动的边界。" }, why_it_happened: { en: "Hyperscalers face soaring infrastructure funding needs.", zh: "超大云厂商基建融资需求激增。" }, where_it_leads: { en: "Private credit and asset managers may share the load.", zh: "私募信贷与资管机构或分担融资压力。" } }
        ]
      },
      {
        id: "us2", category: "capital_market", source: "路透社",
        investment_advice: { en: "Regulatory review adds headline risk to Nvidia's distribution moat.", zh: "反垄断审查为英伟达分发渠道护城河增添消息面风险。" },
        parts: [
          { type: "seg", text: { en: "Nvidia's 12.93 billion dollar Hugging Face deal faces scrutiny.", zh: "英伟达129.3亿美元收购Hugging Face遭沃伦质疑。" }, what_it_means: { en: "Lawmakers warn it would cement AI chip dominance.", zh: "参议员呼吁司法部严审，担忧巩固芯片支配地位。" }, why_it_happened: { en: "Control of a key AI distribution platform raises competition issues.", zh: "收购涉及关键AI分发平台控制权。" }, where_it_leads: { en: "Justice Department review is expected to finish in H1 2027.", zh: "司法部评估预计2027年上半年完成。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Hugging Face says Nvidia pledged platform neutrality in SEC filings.", zh: "Hugging Face称英伟达已在SEC文件承诺保持平台中立开放。" }, what_it_means: { en: "The company argues the deal passed a four-month review.", zh: "公司强调交易已历经近四个月严格审查。" }, why_it_happened: { en: "It seeks to defuse antitrust concerns before a decision.", zh: "意在裁决前化解反垄断质疑。" }, where_it_leads: { en: "Remedies or divestitures remain possible.", zh: "不排除附加限制性条件或资产剥离。" } }
        ]
      },
      {
        id: "us3", category: "capital_market", source: "摩根士丹利",
        investment_advice: { en: "Favor short-duration, secured AI credit over unsecured hyperscaler paper.", zh: "AI融资优选短久期、有担保品种，慎追无担保长债。" },
        parts: [
          { type: "seg", text: { en: "SpaceX's recent secured bonds paid over 8% despite investment grade.", zh: "投资级SpaceX近期担保债票息超过8%，远高于IPO时不足6%。" }, what_it_means: { en: "AI infrastructure borrowing costs are climbing fast.", zh: "AI基建融资成本显著抬升，信用分层加剧。" }, why_it_happened: { en: "Capex is outrunning operating cash flow at hyperscalers.", zh: "资本开支增速远超经营现金流。" }, where_it_leads: { en: "Morgan Stanley sees roughly 900 billion dollars of 2027 issuance.", zh: "大摩预计2027年相关发行规模近9000亿美元。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Downstream AI credits spreads have breached 200 basis points.", zh: "AI产业链下游CDS利差已突破200个基点。" }, what_it_means: { en: "Private credit maturities in 2028 pose a refinancing test.", zh: "2028年私募信贷集中到期构成再融资考验。" }, why_it_happened: { en: "Investors are pricing higher default risk in levered AI names.", zh: "市场为高杠杆AI企业计入更高违约风险。" }, where_it_leads: { en: "Asset-backed chip and data-centre debt may grow fastest.", zh: "芯片与数据中心资产担保融资占比或快速上升。" } }
        ]
      },
      {
        id: "us4", category: "stock", source: "新华财经",
        investment_advice: { en: "Momentum is fragile in holiday liquidity; prefer quality earnings over beta.", zh: "假期流动性下动能脆弱，宜重盈利质量而非追指数。" },
        parts: [
          { type: "seg", text: { en: "US stocks rose broadly on a shortened Christmas Eve session.", zh: "12月24日美股提前收盘，三大股指全线上涨。" }, what_it_means: { en: "S&P 500 gained 0.71% to 7,430.93; Dow added 0.86%.", zh: "标普500涨0.71%报7430.93点，道指涨0.86%报50539.15点。" }, why_it_happened: { en: "Risk appetite and thin holiday volumes lifted all 11 sectors.", zh: "风险偏好回升，标普11大板块全线上扬。" }, where_it_leads: { en: "The index reclaimed its 40-week moving average.", zh: "指数站上40周均线，技术面有所修复。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Nasdaq Composite climbed 0.63% to 25,187.15.", zh: "纳斯达克综合指数涨0.63%报25187.15点。" }, what_it_means: { en: "Real estate and communication services led at 1.19% and 1.15%.", zh: "房地产与通信服务领涨，分别升1.19%与1.15%。" }, why_it_happened: { en: "Investors looked past hot inflation to a possible January pause.", zh: "市场越过1月加息，提前交易后续暂停。" }, where_it_leads: { en: "Markets are closed December 25; thin trading persists.", zh: "12月25日休市，节前低流动性或放大波动。" } }
        ]
      },
      {
        id: "us5", category: "stock", source: "财联社",
        investment_advice: { en: "Anthropic's rerating hinges on enterprise monetization outpacing its compute commitments.", zh: "Anthropic估值重估取决于企业变现能否跑赢算力承诺。" },
        parts: [
          { type: "seg", text: { en: "Anthropic jumped 10.92% on December 23 and 2.71% on December 24.", zh: "Anthropic 12月23日涨10.92%，24日再涨2.71%创上市新高。" }, what_it_means: { en: "It recovered most of the prior two-day 11% slide.", zh: "收复前两日约11%跌幅的大部分。" }, why_it_happened: { en: "Jefferies reiterated Buy and praised its new model's coding gains.", zh: "杰富瑞重申买入，肯定新模型在软件与芯片设计能力。" }, where_it_leads: { en: "UBS recently added the stock to its AI preferred list.", zh: "瑞银亦将其纳入AI精选股，称溢价合理。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The company has about 900 billion dollars of long-term spend commitments.", zh: "公司已承诺约9000亿美元长期算力与基建支出。" }, what_it_means: { en: "Free cash flow may stay negative until 2030, UBS estimates.", zh: "瑞银预计自由现金流2027年约负616亿美元、2030年转正。" }, why_it_happened: { en: "Take-or-pay compute contracts precede revenue ramp.", zh: "照付不议算力协议早于收入放量。" }, where_it_leads: { en: "Enterprise adoption speed is the decisive variable.", zh: "企业大规模部署速度是决定性变量。" } }
        ]
      },
      {
        id: "us6", category: "stock", source: "每日经济新闻",
        investment_advice: { en: "Rotate within AI from crowded memory names toward cash-generative platforms.", zh: "AI内部宜从拥挤存储股转向现金流稳健的平台。" },
        parts: [
          { type: "seg", text: { en: "Chip names diverged sharply in the final holiday sessions.", zh: "节前最后两日芯片股明显分化，涨跌互现。" }, what_it_means: { en: "Nvidia rose 0.72% while SK Hynix fell over 2%.", zh: "英伟达涨0.72%，SK海力士跌超2%。" }, why_it_happened: { en: "Profit-taking hit memory and semicap after a strong run.", zh: "存储与半导体设备强势后遭遇获利了结。" }, where_it_leads: { en: "Semiconductor volatility is likely to stay high into Q1.", zh: "一季度半导体波动率料维持高位。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Micron, AMD, ARM, Intel and ASML each fell more than 1%.", zh: "美光、AMD、ARM、英特尔与阿斯麦均跌超1%。" }, what_it_means: { en: "Big tech held up better, with Google and Microsoft up over 1%.", zh: "微软、谷歌涨超1%，大型平台相对抗跌。" }, why_it_happened: { en: "Rotation favours software and cloud cash flows over hardware.", zh: "资金由硬件转向软件与云现金流。" }, where_it_leads: { en: "Earnings quality will separate winners from capex bets.", zh: "财报质量将区分赢家与纯资本开支押注。" } }
        ]
      },
      {
        id: "us7", category: "macro", source: "财联社",
        parts: [
          { type: "seg", text: { en: "November PCE inflation rose 3.8%, above the 3.7% consensus.", zh: "美国11月PCE同比涨3.8%，高于预期的3.7%。" }, what_it_means: { en: "Core PCE hit 3.4%, the highest since November 2023.", zh: "核心PCE同比3.4%，创2023年11月以来新高。" }, why_it_happened: { en: "Services and energy costs kept price pressure sticky.", zh: "服务与能源成本令通胀黏性超预期。" }, where_it_leads: { en: "Two-year Treasury yields accelerated to a two-week high.", zh: "两年期美债收益率上行至逾两周高位。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Q3 GDP grew at a 4.3% annualized pace, matching forecasts.", zh: "第三季度GDP年化增长4.3%，符合市场预期。" }, what_it_means: { en: "Resilient growth complicates the Fed's inflation fight.", zh: "经济韧性叠加高通胀，令美联储两难。" }, why_it_happened: { en: "AI capex and consumer spending powered demand.", zh: "AI资本开支与居民消费支撑内需。" }, where_it_leads: { en: "Traders nudged up bets on further tightening.", zh: "交易员小幅加大继续加息押注。" } }
        ]
      },
      {
        id: "us8", category: "macro", source: "房地美",
        parts: [
          { type: "seg", text: { en: "The 30-year fixed mortgage rate rose to 7.21%.", zh: "截至12月24日当周，30年期固定房贷利率升至7.21%。" }, what_it_means: { en: "Housing affordability tightened again from 7.15% a week earlier.", zh: "较前一周7.15%回升，住房可负担性再度承压。" }, why_it_happened: { en: "Long-dated Treasury yields climbed on sticky inflation.", zh: "通胀黏性推升长端美债收益率。" }, where_it_leads: { en: "Rate-sensitive sectors face renewed margin pressure.", zh: "利率敏感板块利润率再受挤压。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "NYSE short interest rose 2.2% to 23.79 billion shares.", zh: "12月中旬纽交所空头持仓上升2.2%至237.9亿股。" }, what_it_means: { en: "Bearish positioning is rebuilding into year-end.", zh: "年末看空仓位回补建立，市场分歧加大。" }, why_it_happened: { en: "AI valuation compression prompted hedging demand.", zh: "AI估值压缩催生对冲需求。" }, where_it_leads: { en: "Short squeezes could amplify holiday rallies.", zh: "假期缩量下逼空行情可能放大涨幅。" } }
        ]
      },
      {
        id: "us9", category: "macro", source: "新华社",
        parts: [
          { type: "seg", text: { en: "WTI settled at 80.93 dollars, down 0.44%; Brent held near 90.8.", zh: "WTI原油收80.93美元跌0.44%，布伦特报90.8美元。" }, what_it_means: { en: "Energy remains elevated relative to pre-conflict levels.", zh: "油价仍明显高于冲突前水平，制约通胀回落。" }, why_it_happened: { en: "Middle East blockade risks offset softer demand.", zh: "中东封锁风险与需求担忧相互抵消。" }, where_it_leads: { en: "IEA calls the energy shock a structural market shift.", zh: "IEA称美伊冲突引发全球能源市场根本转变。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "COMEX gold gained 0.91% to 3,651.5 dollars an ounce.", zh: "COMEX黄金涨0.91%报3651.5美元/盎司，白银涨2.4%。" }, what_it_means: { en: "Gold is still down roughly 16% for the year.", zh: "金价年内仍跌约16%，或创2013年来最大年跌幅。" }, why_it_happened: { en: "Real yields above 2.9% and a firm dollar capped the rebound.", zh: "实际收益率逼近2.9%与强美元限制反弹力度。" }, where_it_leads: { en: "UBS retains a 5,000-dollar end-2027 gold target.", zh: "瑞银维持2027年底5000美元金价目标。" } }
        ]
      },
      {
        id: "us10", category: "policy", source: "CME FedWatch",
        parts: [
          { type: "seg", text: { en: "Futures price an 85% chance of a 25bp Fed hike in January.", zh: "CME数据显示美联储明年1月加息25个基点概率达85%。" }, what_it_means: { en: "Only a 15% chance is assigned to holding steady.", zh: "维持利率不变概率仅15%，紧缩几成定局。" }, why_it_happened: { en: "Core PCE at 3.4% keeps pressure on policymakers.", zh: "核心PCE创三年新高迫使政策维持鹰派。" }, where_it_leads: { en: "A cumulative 50bp by March is priced at 62.4%.", zh: "到明年3月累计加息50个基点概率为62.4%。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Morgan Stanley expects a terminal range of 4.25%-4.50%.", zh: "摩根士丹利预计本轮终点利率4.25%-4.50%。" }, what_it_means: { en: "JPMorgan is more hawkish at 4.50%-4.75%.", zh: "摩根大通更鹰，料升至4.50%-4.75%。" }, why_it_happened: { en: "AI capex and fiscal deficits are sustaining demand.", zh: "AI资本开支与财政赤字持续支撑需求。" }, where_it_leads: { en: "Easing is unlikely before the second quarter of 2028.", zh: "降息窗口大概率推迟至2028年二季度。" } }
        ]
      },
      {
        id: "us11", category: "policy", source: "新浪财经",
        parts: [
          { type: "seg", text: { en: "Trump says he will sign the chip export-control bill.", zh: "特朗普表示将签署国会通过的芯片出口管制法案。" }, what_it_means: { en: "He added that many details remain up to the president.", zh: "但补充称许多细节「取决于总统」，签署时点未定。" }, why_it_happened: { en: "He earlier warned the bill could trigger a large trade war.", zh: "此前担忧法案引发大规模贸易战、冲击芯片业。" }, where_it_leads: { en: "Chip stocks fell after the remark reversed softer expectations.", zh: "表态令此前缓和预期逆转，芯片股承压。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The EU and Netherlands have publicly opposed the measure.", zh: "欧盟与荷兰公开反对，阿斯麦警告供应链风险。" }, what_it_means: { en: "Allied friction could dilute extraterritorial enforcement.", zh: "盟友抵制或削弱长臂管辖的实际执行力。" }, why_it_happened: { en: "The bill demands location verification and allied alignment.", zh: "法案要求位置核验并施压盟友对齐设备管制。" }, where_it_leads: { en: "China's Foreign Ministry urged Washington not to enact it.", zh: "中方敦促美方不得推动法案落地实施。" } }
        ]
      },
      {
        id: "us12", category: "policy", source: "格隆汇",
        parts: [
          { type: "seg", text: { en: "The Energy Department proposes curbs on imported grid transformers.", zh: "美国能源部拟禁止进口部分外国制造变压器及关键电网设备。" }, what_it_means: { en: "A national-security review mechanism would cover sanctioned origins.", zh: "将建立审查机制，覆盖与受制裁国家关联的设备。" }, why_it_happened: { en: "It implements a Trump emergency executive order.", zh: "落实特朗普此前发布的紧急行政命令。" }, where_it_leads: { en: "Domestic electrical-equipment makers may gain pricing power.", zh: "本土电力设备商或获溢价与订单转移。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Trump also signed legislation allowing year-round E15 gasoline sales.", zh: "特朗普签署农业法案，允许全年销售E15高比例乙醇汽油。" }, what_it_means: { en: "Ethanol blenders and corn producers secure a larger market.", zh: "乙醇燃料与玉米产业获政策利好。" }, why_it_happened: { en: "A bipartisan compromise passed before the new Congress.", zh: "民主党接管国会前达成两党妥协。" }, where_it_leads: { en: "Farm-state support reinforces the administration's base.", zh: "农业州利好巩固执政基本盘。" } }
        ]
      }
    ] },
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      {
        id: "eu1", category: "capital_market", source: "STOXX",
        parts: [
          { type: "seg", text: { en: "STOXX Europe 600's quarterly review took effect December 21.", zh: "STOXX欧洲600季度成分调整12月21日生效。" }, what_it_means: { en: "PGE, Camurus, Optima Bank and Helios Towers joined the index.", zh: "纳入PGE、Camurus、Optima Bank与Helios Towers等。" }, why_it_happened: { en: "Regular review reshuffles benchmark weights across sectors.", zh: "例行季度调整更新基准指数行业与权重。" }, where_it_leads: { en: "Passive funds rebalanced into new constituents.", zh: "被动资金跟随调仓，相关个股获配置流入。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Delivery Hero, Zealand Pharma and Hochschild Mining were removed.", zh: "Delivery Hero、Zealand Pharma与Hochschild Mining被剔除。" }, what_it_means: { en: "Index composition shifts toward utilities and telecom towers.", zh: "指数结构向公用事业与通信铁塔倾斜。" }, why_it_happened: { en: "Market-cap and liquidity screens drive the changes.", zh: "市值与流动性筛选决定进出。" }, where_it_leads: { en: "Active managers may reassess benchmark-relative exposure.", zh: "主动基金或重估相对基准的行业敞口。" } }
        ]
      },
      {
        id: "eu2", category: "capital_market", source: "新华社",
        parts: [
          { type: "seg", text: { en: "The EU released about 10 billion euros in frozen funds to Hungary.", zh: "欧盟向匈牙利拨付约100亿欧元解冻资金。" }, what_it_means: { en: "Budapest gains fiscal room ahead of a tight 2027 budget.", zh: "匈牙利在2027年预算压力前获得财政空间。" }, why_it_happened: { en: "Brussels eased conditionality after rule-of-law talks.", zh: "双方就法治与预算条件达成阶段性妥协。" }, where_it_leads: { en: "Forint and Hungarian bank equities may stabilize.", zh: "福林与匈牙利银行股或趋稳。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The payment reduces an EU internal fiscal flashpoint.", zh: "此举缓和欧盟内部一项财政摩擦点。" }, what_it_means: { en: "Unanimity requirements for wider EU financing look less strained.", zh: "欧盟共同融资所需的成员国一致性压力下降。" }, why_it_happened: { en: "Defence and Ukraine funding require cohesion.", zh: "国防与援乌开支需要内部团结。" }, where_it_leads: { en: "Watch next year's budget negotiations for renewed friction.", zh: "关注明年预算审议是否再起争执。" } }
        ]
      },
      {
        id: "eu3", category: "capital_market", source: "德意志银行",
        parts: [
          { type: "seg", text: { en: "ECB's third hike pushed borrowing costs above the neutral band.", zh: "欧央行年内第三次加息，借贷成本首次突破中性利率上限。" }, what_it_means: { en: "Euro-area issuers are shifting toward shorter maturities.", zh: "欧元区发债主体转向短期限，控融资成本。" }, why_it_happened: { en: "The deposit rate reached 2.75% and remains restrictive.", zh: "存款利率升至2.75%，进入轻度限制性区间。" }, where_it_leads: { en: "Bank net-interest margins improve as loan repricing lags.", zh: "银行净息差受益于贷款重定价滞后。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Deutsche Bank calls December's move the cycle's last hike.", zh: "德银认为12月加息已是本轮最后一次。" }, what_it_means: { en: "It expects 2027 to bring quarterly cuts from June 2028.", zh: "预计2028年6月起按季降息至2.25%。" }, why_it_happened: { en: "Energy pass-through to core prices remains incomplete.", zh: "能源成本尚未大规模传导至整体物价。" }, where_it_leads: { en: "Rate-sensitive eurozone equities could re-rate in 2027.", zh: "2027年利率敏感型欧股或迎估值修复。" } }
        ]
      },
      {
        id: "eu4", category: "stock", source: "央广财经",
        parts: [
          { type: "seg", text: { en: "European markets closed early on Christmas Eve with modest gains.", zh: "12月24日欧洲股市提前收盘，主要指数小幅收涨。" }, what_it_means: { en: "FTSE 100 rose 0.36% and CAC 40 added 0.32%.", zh: "富时100涨0.36%，法国CAC40涨0.32%。" }, why_it_happened: { en: "German and Italian exchanges were closed for the holiday.", zh: "德国与意大利股市休市，交投清淡。" }, where_it_leads: { en: "Year-end positioning will dominate the final sessions.", zh: "年末调仓将主导节前最后交易。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "DAX had climbed 1.41% to 26,305.62 a day earlier.", zh: "前一日德国DAX涨1.41%报26305.62点，年内涨7.4%。" }, what_it_means: { en: "FTSE 100 stands at 10,938, up 10.1% this year.", zh: "富时100报10938点，年内涨10.14%。" }, why_it_happened: { en: "Banks, defence and industrials led the post-ECB rebound.", zh: "银行、军工与工业股领衔欧央行决议后反弹。" }, where_it_leads: { en: "Valuation support remains intact but growth is modest.", zh: "估值支撑仍在，但增长动能偏温和。" } }
        ]
      },
      {
        id: "eu5", category: "stock", source: "Investing.com",
        parts: [
          { type: "seg", text: { en: "STOXX 600 jumped 1.2% after the ECB decision on December 17.", zh: "12月17日欧央行决议后STOXX 600收涨1.2%。" }, what_it_means: { en: "It ended a five-day losing streak of over 4%.", zh: "终结连续五日下跌，此前累计回撤逾4%。" }, why_it_happened: { en: "Lagarde signalled balanced inflation risks, easing hike fears.", zh: "拉加德称通胀风险趋于平衡，缓解进一步紧缩担忧。" }, where_it_leads: { en: "Technology and bank shares led the broad rebound.", zh: "科技与银行股领涨，推动主要股指走强。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Spain's IBEX 35 gained 1% on bank exposure.", zh: "银行股权重较高的西班牙IBEX 35上涨1%。" }, what_it_means: { en: "Higher euro-area yields improved net-interest-margin outlook.", zh: "借贷成本上升改善银行净息差前景。" }, why_it_happened: { en: "The ECB raised all three key rates by 25 basis points.", zh: "欧央行三大关键利率同步上调25个基点。" }, where_it_leads: { en: "Banks may remain a core 2027 European allocation.", zh: "银行股或继续是2027年欧股核心配置。" } }
        ]
      },
      {
        id: "eu6", category: "stock", source: "MoneyDJ",
        parts: [
          { type: "seg", text: { en: "Barclays upgraded European autos to Neutral, its least bearish in five years.", zh: "巴克莱上调欧洲汽车股至中立，为近五年最不悲观。" }, what_it_means: { en: "The sector had fallen 20.2% this year, the worst performer.", zh: "该板块年内重挫20.2%，表现居各行业之末。" }, why_it_happened: { en: "Chinese competition, EV spending and US tariffs have battered margins.", zh: "中国车企竞争、电动化投入与美国关税压制盈利。" }, where_it_leads: { en: "Structural pressures remain despite the rating upgrade.", zh: "评级改善不等于结构性压力解除。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Puma slid 14.5% after cutting its operating outlook.", zh: "彪马因北美授权伙伴违约、下修财测而暴跌14.5%。" }, what_it_means: { en: "Consumer discretionary names remain vulnerable to earnings shocks.", zh: "可选消费个股对盈利意外仍高度敏感。" }, why_it_happened: { en: "A licensing partner failed to meet payment obligations.", zh: "授权合作方未履行付款义务，扩大营业亏损。" }, where_it_leads: { en: "Selective credit and earnings quality matter more than beta.", zh: "选股应重盈利质量与资产负债表。" } }
        ]
      },
      {
        id: "eu7", category: "macro", source: "欧盟统计局",
        parts: [
          { type: "seg", text: { en: "Eurozone inflation eased to 3.7% in November from 4.0%.", zh: "欧元区11月通胀率从10月4.0%回落至3.7%。" }, what_it_means: { en: "It is still nearly double the ECB's 2% target.", zh: "仍接近欧央行2%目标的两倍。" }, why_it_happened: { en: "Energy prices retreated from earlier highs.", zh: "能源价格自高位回落带来小幅缓和。" }, where_it_leads: { en: "Core inflation will decide whether 2027 brings more hikes.", zh: "核心通胀将决定2027年是否继续加息。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "ECB staff forecast 3.1% inflation in both 2026 and 2027.", zh: "欧央行预计2026与2027年通胀均值均为3.1%。" }, what_it_means: { en: "Inflation returns to 2.3% in 2028 and 2% in 2029.", zh: "2028年回落至2.3%，2029年才回归目标。" }, why_it_happened: { en: "Energy costs are gradually feeding into core prices.", zh: "能源成本正逐步向核心通胀传导。" }, where_it_leads: { en: "A prolonged restrictive stance is the base case.", zh: "限制性政策立场将维持较久。" } }
        ]
      },
      {
        id: "eu8", category: "macro", source: "标普全球",
        parts: [
          { type: "seg", text: { en: "The eurozone composite PMI slowed to 51.3 in December.", zh: "欧元区12月综合PMI初值降至51.3，为六个月最慢。" }, what_it_means: { en: "Expansion continues but momentum is fading.", zh: "仍在扩张区间，但增长动能明显减弱。" }, why_it_happened: { en: "France contracted further while Germany lost steam.", zh: "法国经济活动萎缩加剧，德国动能减弱。" }, where_it_leads: { en: "Higher borrowing costs are weighing on domestic demand.", zh: "高利率正拖累内需与投资。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "ECB projects 1.1% growth in 2026 and 1.4% in 2027.", zh: "欧央行预计欧元区2026年增长1.1%、2027年1.4%。" }, what_it_means: { en: "AI investment and public infrastructure provide support.", zh: "AI建设与政府基建国防开支形成托底。" }, why_it_happened: { en: "Fiscal spending offsets weaker private consumption.", zh: "财政支出部分抵消私人消费走软。" }, where_it_leads: { en: "Stagflation risk limits equity upside in 2027.", zh: "类滞胀风险制约欧股2027年上行空间。" } }
        ]
      },
      {
        id: "eu9", category: "macro", source: "新华网",
        parts: [
          { type: "seg", text: { en: "European bond yields have reached multi-decade highs.", zh: "发达市场长期国债收益率升至数十年高位。" }, what_it_means: { en: "Capital competition from AI and defence keeps term premia wide.", zh: "AI与国防资本争夺令期限溢价维持高位。" }, why_it_happened: { en: "Persistent supply shocks have reset the rate regime.", zh: "持续性供给冲击重塑利率中枢。" }, where_it_leads: { en: "BlackRock favours short-duration sovereigns over long bonds.", zh: "贝莱德偏好短端主权债，长端保持中性。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The ECB lifted rates for the third time this year on December 17.", zh: "欧央行12月17日完成年内第三次加息。" }, what_it_means: { en: "Policy has moved into mildly restrictive territory.", zh: "政策首次进入轻度限制性区间。" }, why_it_happened: { en: "The March energy shock proved more persistent than expected.", zh: "3月启动的能源冲击比预期更持久。" }, where_it_leads: { en: "Fiscal risks in France and Italy remain a bond-spread watchpoint.", zh: "法意财政风险仍是国债利差关注点。" } }
        ]
      },
      {
        id: "eu10", category: "policy", source: "新华社",
        parts: [
          { type: "seg", text: { en: "The ECB raised all three key rates by 25 basis points.", zh: "欧洲央行12月17日将三大关键利率各上调25个基点。" }, what_it_means: { en: "Deposit, main refi and marginal lending now stand at 2.75%, 2.90%, 3.15%.", zh: "存款、主要再融资与边际借贷利率分别为2.75%、2.90%、3.15%。" }, why_it_happened: { en: "Energy-driven inflation proved persistent into year-end.", zh: "能源驱动型通胀年末仍具黏性。" }, where_it_leads: { en: "Markets expect one more hike by March 2027 to 3%.", zh: "市场预计2027年3月再加息一码至3%。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "German Bundesbank hawks have pushed for further tightening.", zh: "德国央行鹰派强调通胀预期风险，主张继续收紧。" }, what_it_means: { en: "Policy will stay data-dependent through early 2027.", zh: "2027年上半年政策路径仍取决于数据。" }, why_it_happened: { en: "Wage growth and services inflation remain firm.", zh: "薪资增速与服务通胀仍偏强。" }, where_it_leads: { en: "Any dovish pivot would likely wait until mid-2028.", zh: "转鸽时点大概率要等到2028年年中。" } }
        ]
      },
      {
        id: "eu11", category: "policy", source: "央视财经",
        parts: [
          { type: "seg", text: { en: "The Bank of England held rates at 4.00% in a 5-4 vote.", zh: "英国央行12月17日以5比4意外维持基准利率4.00%不变。" }, what_it_means: { en: "Four members still voted for an immediate 25bp hike.", zh: "四名委员主张加息25个基点，内部分歧明显。" }, why_it_happened: { en: "Growth softness tempered persistent services inflation.", zh: "增长放缓与服务业通胀黏性令委员会僵持。" }, where_it_leads: { en: "It signalled a possible hike as early as February 2027.", zh: "暗示最早2027年2月可能再度加息。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "The BoE had restarted tightening in November.", zh: "英央行11月5日刚重启加息至4.00%。" }, what_it_means: { en: "Sterling policy is now more gradual than the ECB's.", zh: "英国紧缩节奏较欧央行更渐进。" }, why_it_happened: { en: "Policy turned hawkish earlier this year as inflation risks rose.", zh: "通胀风险上升令英央行年内转向紧缩。" }, where_it_leads: { en: "Gilt yields and UK banks will track the February decision.", zh: "英债收益率与英国银行股紧盯2月决议。" } }
        ]
      },
      {
        id: "eu12", category: "policy", source: "央视新闻",
        parts: [
          { type: "seg", text: { en: "Russia banned 146 European nationals in response to EU sanctions.", zh: "俄罗斯为回应欧盟第22轮制裁，禁止146名欧洲人员入境。" }, what_it_means: { en: "EU institutions and member-state representatives are targeted.", zh: "涉及欧盟机构与成员国代表，对抗升级。" }, why_it_happened: { en: "Moscow is retaliating for repeated sanctions packages.", zh: "俄方对等反制欧盟持续加码的制裁。" }, where_it_leads: { en: "Diplomatic channels remain open but strained.", zh: "外交接触维持但摩擦加深。" } },
          { type: "text", text: { en: " ", zh: " " } },
          { type: "seg", text: { en: "Russia also indefinitely barred 16 Japanese and British executives.", zh: "俄方另无限期禁止15名日企高管及1名英籍高管入境。" }, what_it_means: { en: "Sanctions are spilling into corporate leadership mobility.", zh: "制裁外溢至企业高管跨境流动。" }, why_it_happened: { en: "It answered Tokyo's own sanctions on Russian entities.", zh: "回应日本对俄制裁措施。" }, where_it_leads: { en: "Energy and trade counterparties face higher political risk.", zh: "能源与贸易对手方政治风险上升。" } }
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
          id: "tc1", category: "tech_companies", source: "纽约时报",
          parts: [
            { type: "seg", text: { en: "SpaceX plans roughly 250 billion dollars of Nvidia chip buys in 2027.", zh: "SpaceX计划2027年采购约2500亿美元英伟达芯片。" }, what_it_means: { en: "That is about one-third of Nvidia's projected 700 billion dollars in sales.", zh: "约占英伟达预期7000亿美元销售额的三分之一。" }, why_it_happened: { en: "Its AI data centres already run about two million Nvidia chips.", zh: "其AI数据中心已部署约200万颗英伟达先进芯片。" }, where_it_leads: { en: "Concentration risk rises even as order visibility improves.", zh: "订单能见度提升，但大客户集中度风险同步上升。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Nvidia granted discounts and priority allocation to SpaceX.", zh: "英伟达给予SpaceX折扣及部分零部件优先采购权。" }, what_it_means: { en: "Musk is still building Terafab to reduce dependence.", zh: "马斯克推进自建Terafab晶圆厂以降低依赖。" }, why_it_happened: { en: "Bargaining over chip prices has recurred over the past year.", zh: "双方过去一年多次因芯片价格争执。" }, where_it_leads: { en: "AMD adoption has stalled on software porting hurdles.", zh: "xAI尝试采购AMD芯片因软件适配难而受阻。" } }
          ]
        },
        {
          id: "tc2", category: "tech_companies", source: "财联社",
          parts: [
            { type: "seg", text: { en: "OpenAI previewed GPT-Ada's editable 3D animation capabilities.", zh: "OpenAI展示Voyager项目GPT-Ada的动画创作能力。" }, what_it_means: { en: "The model writes code to drive 3D tools for characters and cameras.", zh: "模型以代码操作专业3D工具，逐元素可独立编辑。" }, why_it_happened: { en: "Voyager gives select enterprises early access to frontier models.", zh: "Voyager向精选企业与研究机构开放前沿能力。" }, where_it_leads: { en: "Production workflows may shift toward code-generated 3D scenes.", zh: "影视与游戏制作流程或转向代码化3D生成。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Sam Altman proposed five principles for frontier AI regulation.", zh: "奥尔特曼提出五项AI监管原则，主张统一能力上限。" }, what_it_means: { en: "He wants a single US federal framework and international standards.", zh: "呼吁联邦统一监管并牵头制定国际AI安全标准。" }, why_it_happened: { en: "OpenAI says it has slowed model capability gains for safety.", zh: "公司称已主动放缓模型能力提升速度。" }, where_it_leads: { en: "AI giants are now competing to write the rulebook.", zh: "AI巨头竞争正延伸至规则与标准制定。" } }
          ]
        },
        {
          id: "tc3", category: "tech_companies", source: "每日经济新闻",
          parts: [
            { type: "seg", text: { en: "Tesla delivered its first Cybercab to an external private customer.", zh: "特斯拉首次向私人客户交付Cybercab，售价29990美元。" }, what_it_means: { en: "Buyers must pay 299 dollars monthly for autonomous operation.", zh: "每月需另付299美元订阅费，且车主须在场。" }, why_it_happened: { en: "Service is limited to parts of Austin, Dallas and Miami.", zh: "运营范围仅限奥斯汀、达拉斯与迈阿密部分地区。" }, where_it_leads: { en: "US safety probes remain open with no conclusion yet.", zh: "美国监管调查尚未结束，商业化仍存不确定性。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Starship achieved its first full two-stage recovery on flight 16.", zh: "星舰第16次试飞首次实现两级完整回收。" }, what_it_means: { en: "Both booster and ship were caught by tower arms.", zh: "助推器与飞船分别被发射塔机械臂捕获。" }, why_it_happened: { en: "The ship carried fewer satellites to reserve booster fuel.", zh: "减少2颗星链载荷以预留助推器返航燃料。" }, where_it_leads: { en: "Morgan Stanley rates SpaceX Overweight with a 300-dollar target.", zh: "大摩予超配、目标价300美元，看好2027年42次发射。" } }
          ]
        }
      ] },
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        {
          id: "mc1", category: "market_commentary", source: "摩根大通",
          parts: [
            { type: "seg", text: { en: "JPMorgan sets a 8,200 S&P 500 target for end-2027.", zh: "摩根大通给出2027年底标普500目标8200点。" }, what_it_means: { en: "It forecasts 17% EPS growth to 430 dollars and a 19x multiple.", zh: "预计EPS增17%至430美元，估值由约17倍扩至19倍。" }, why_it_happened: { en: "The bank argues the market underestimates real AI demand.", zh: "认为市场严重低估AI实际需求，去杠杆反而延长周期。" }, where_it_leads: { en: "Three conditions must all hold for the target.", zh: "目标实现需同时满足三个苛刻条件。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Hyperscaler free cash flow collapsed from 264 billion to 77 billion dollars.", zh: "超大云厂自由现金流从2640亿美元骤降至770亿美元。" }, what_it_means: { en: "Semiconductors alone may supply 60% of 2027 index earnings growth.", zh: "半导体或贡献2027年指数约60%盈利增长。" }, why_it_happened: { en: "JPMorgan projects 1.7 trillion dollars of 2027 AI capex.", zh: "该行预测2027年AI资本开支达1.7万亿美元。" }, where_it_leads: { en: "Hike limits, credit access and chip delivery are the tests.", zh: "加息止于三次、信贷持续与芯片兑现是关键检验。" } }
          ]
        },
        {
          id: "mc2", category: "market_commentary", source: "高盛资管",
          parts: [
            { type: "seg", text: { en: "Goldman Sachs AM titles its 2027 outlook Up and Over.", zh: "高盛资管2027展望题为「Up and Over」，抬高冒险门槛。" }, what_it_means: { en: "US 10-year real yields above 2.9% raise the bar for risk assets.", zh: "10年期美债实际收益率超2.9%，风险补偿要求提高。" }, why_it_happened: { en: "AI is increasingly debt-financed, separating strong from weak borrowers.", zh: "AI建设转向债务融资，资金成本分化借款方。" }, where_it_leads: { en: "Selectivity beats broad exposure in 2027.", zh: "2027年为选股付费，而非为敞口付费。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Global AI investment is forecast to rise from 1.1 to 1.8 trillion dollars.", zh: "全球AI投资预计从2026年1.1万亿升至2027年1.8万亿美元。" }, what_it_means: { en: "AI-related bond and syndicated-loan issuance tops 600 billion dollars.", zh: "AI相关债券与银团贷款发行将超6000亿美元。" }, why_it_happened: { en: "Big hyperscalers may spend 115% of operating cash flow.", zh: "大型云厂资本开支或达经营现金流115%。" }, where_it_leads: { en: "Favour short Treasuries, quality credit and non-AI return drivers.", zh: "偏好短端美债、优质信用与非AI收益来源。" } }
          ]
        },
        {
          id: "mc3", category: "market_commentary", source: "贝莱德投资研究院",
          parts: [
            { type: "seg", text: { en: "BlackRock's 2027 outlook is titled Bouncing between scarcity and abundance.", zh: "贝莱德2027展望题为「在稀缺与丰裕间摆动」。" }, what_it_means: { en: "It shifts focus from AI builders to companies adopting AI.", zh: "投资焦点由AI基建转向将AI转化为盈利的应用方。" }, why_it_happened: { en: "Hyperscaler 2030 spending plans tripled to nearly 6 trillion dollars.", zh: "云厂2030资本开支计划一年增至近6万亿美元，需求存疑。" }, where_it_leads: { en: "The institute is overweight US equities again.", zh: "贝莱德重新超配美股，关注医疗、金融与工业应用。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "It expects US growth near 2% and inflation below 3% but above 2%.", zh: "预计美国增长放缓至约2%，通胀低于3%仍高于目标。" }, what_it_means: { en: "Fed tightening scope is smaller than markets price in.", zh: "美联储进一步紧缩空间小于市场定价。" }, why_it_happened: { en: "Higher capital costs weigh on consumers and housing.", zh: "高融资成本压制居民消费与地产。" }, where_it_leads: { en: "Prefer short-term Treasuries and EM local-currency debt.", zh: "偏好短端美债与新兴市场本币债获取票息。" } }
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
          id: "cu1", category: "china_us", source: "财联社",
          parts: [
            { type: "seg", text: { en: "China and the US agreed to extend the Kuala Lumpur trade arrangement.", zh: "中美就吉隆坡经贸磋商联合安排延期达成共识。" }, what_it_means: { en: "The extension runs from January 10 to July 10, 2027.", zh: "安排自2027年1月10日延长至7月10日。" }, why_it_happened: { en: "Both sides sought to avoid an immediate tariff escalation.", zh: "双方意在避免年初关税骤然升级。" }, where_it_leads: { en: "It buys time for further talks but leaves core disputes open.", zh: "为后续磋商争取时间，核心分歧仍未解决。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Beijing also signalled willingness to expand agricultural purchases.", zh: "中方表示明年将优化以旧换新与扩大内需机制。" }, what_it_means: { en: "Trade Deals remain a stabiliser alongside tech friction.", zh: "经贸合作仍是科技摩擦下的稳定器。" }, why_it_happened: { en: "Domestic demand policy needs a predictable external backdrop.", zh: "扩内需需要相对可预期的外部环境。" }, where_it_leads: { en: "Watch implementation of the extended arrangement in Q1.", zh: "关注一季度延期安排的具体执行。" } }
          ]
        },
        {
          id: "cu2", category: "china_us", source: "外交部",
          parts: [
            { type: "seg", text: { en: "China urged Washington not to enact the chip export-control bill.", zh: "外交部敦促美方不得推动芯片出口管制法案落地实施。" }, what_it_means: { en: "Beijing warned of damage to global semiconductor supply chains.", zh: "中方称法案一旦实施将严重冲击全球半导体产供链。" }, why_it_happened: { en: "The bill expands location checks and pressures allies to align.", zh: "法案要求位置核验并施压盟友对齐设备管制。" }, where_it_leads: { en: " CCPIT called for an end to unilateral long-arm jurisdiction.", zh: "中国贸促会呼吁停止长臂管辖、加强工商界沟通。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Trump said he would sign but key details remain presidential.", zh: "特朗普称将签署法案，但许多细节取决于总统。" }, what_it_means: { en: "The final scope is still unsettled despite passage.", zh: "尽管国会通过，最终执行口径仍未确定。" }, why_it_happened: { en: "He fears a broad curbs package could spark a trade war.", zh: "他担忧过宽管制引发贸易战并损伤美国芯片业。" }, where_it_leads: { en: "Sector volatility will track the signing decision.", zh: "半导体板块波动将跟随签署决定。" } }
          ]
        }
      ] },
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        {
          id: "gp1", category: "geopolitics", source: "新华社",
          parts: [
            { type: "seg", text: { en: "Russia and Ukraine observed a 48-hour Christmas ceasefire.", zh: "俄乌12月24日至26日实施48小时节日停火。" }, what_it_means: { en: "Both sides reported minor violations; the truce largely held.", zh: "双方互指轻微违规，但停火总体得以维持。" }, why_it_happened: { en: "Three 48-hour truces were brokered by Washington.", zh: "美方斡旋达成岁末三次、每次48小时的停火安排。" }, where_it_leads: { en: "Putin says he received no proposal for an uninterrupted truce.", zh: "普京称未收到不间断停火提议，和谈仍陷停滞。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "The US launched a monitoring mechanism in Germany, Kyiv says.", zh: "乌方称美国在德国美欧司令部启动停火监督机制。" }, what_it_means: { en: "The Kremlin says it knows nothing of the mechanism.", zh: "克里姆林宫表示对该机制不知情。" }, why_it_happened: { en: "Verification remains a core disagreement between the sides.", zh: "监督与核查安排本身成为新的分歧点。" }, where_it_leads: { en: "Two further truces are scheduled before January 8.", zh: "1月8日前还有两次停火窗口。" } }
          ]
        },
        {
          id: "gp2", category: "geopolitics", source: "央视新闻",
          parts: [
            { type: "seg", text: { en: "Israel is reportedly planning military action against Iran.", zh: "以色列据称正筹划配合美国封锁对伊军事行动。" }, what_it_means: { en: "The move would escalate pressure alongside the US blockade.", zh: "配合美国海上封锁，中东紧张度进一步抬升。" }, why_it_happened: { en: "Israel's security cabinet met after Netanyahu's US visit.", zh: "以总理埃森科特访美后召开安全内阁会议。" }, where_it_leads: { en: "Oil above 90 dollars reflects the persistent risk premium.", zh: "布伦特原油站上90美元，风险溢价持续。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Iran says it destroyed a US drone boat in the Strait of Hormuz.", zh: "伊朗称在霍尔木兹海峡摧毁一艘美军无人艇。" }, what_it_means: { en: "It also reported downing its 61st US MQ-9 drone.", zh: "并称击落第61架美军MQ-9无人机，两艘油轮触雷。" }, why_it_happened: { en: "Tehran is asserting control over the key shipping chokepoint.", zh: "伊朗展示对关键海运咽喉的威慑能力。" }, where_it_leads: { en: "Shipping insurance and energy flows stay exposed.", zh: "航运保险与能源运输风险敞口居高不下。" } }
          ]
        }
      ] },
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        {
          id: "io1", category: "intl_orgs", source: "中国青年网",
          parts: [
            { type: "seg", text: { en: "The UN General Assembly appointed a acting secretary-general.", zh: "联合国大会通过决议，任命波拉德为代理秘书长。" }, what_it_means: { en: "Leadership continuity is secured pending a permanent appointment.", zh: "在正式人选确定前，联合国领导层保持连续性。" }, why_it_happened: { en: "Member states sought to avoid a vacancy during crisis talks.", zh: "成员国希望在多重危机磋商期间避免权力空档。" }, where_it_leads: { en: "Attention shifts to the selection of a permanent successor.", zh: "焦点转向正式秘书长的遴选博弈。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "China welcomed South Africa's return to G20 cooperation.", zh: "中方欢迎南非重返G20合作并发挥建设性作用。" }, what_it_means: { en: "Multilateral engagement with emerging economies is warming.", zh: "与新兴经济体的多边协作有所回暖。" }, why_it_happened: { en: "Both sides emphasised development and reform of global governance.", zh: "双方强调发展议题与全球治理改革。" }, where_it_leads: { en: "G20 coordination on debt and energy may regain traction.", zh: "G20在债务与能源议题上的协调或升温。" } }
          ]
        },
        {
          id: "io2", category: "intl_orgs", source: "外交部",
          parts: [
            { type: "seg", text: { en: "Moscow floated trilateral nuclear non-proliferation talks with China and the US.", zh: "俄方称中俄美可能就核不扩散问题展开三方对话。" }, what_it_means: { en: "Beijing responded cautiously without endorsing the format.", zh: "中方回应审慎，未明确认可该对话机制。" }, why_it_happened: { en: "Arms-control frameworks have eroded in recent years.", zh: "近年来军控框架持续弱化，各方寻求新渠道。" }, where_it_leads: { en: "Any trilateral process faces high diplomatic hurdles.", zh: "三方机制落地仍面临较高外交门槛。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Turkey also began phasing out its Russian S-400 system.", zh: "土耳其宣布启动放弃俄制S-400防空系统进程。" }, what_it_means: { en: "NATO alignment is tightening at Russia's expense.", zh: "土耳其向北约体系回摆，俄土军事合作降温。" }, why_it_happened: { en: "Sanctions and air-defence compatibility issues persist.", zh: "制裁压力与防空系统兼容问题长期存在。" }, where_it_leads: { en: "Watch replacement orders for Western air-defence kits.", zh: "关注西方防空装备替代订单。" } }
          ]
        }
      ] },
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        {
          id: "pr1", category: "political_risk", source: "新华社",
          parts: [
            { type: "seg", text: { en: "Trump will decide within weeks on possible military action against Cuba.", zh: "特朗普称将在几周内决定是否对古巴采取军事行动。" }, what_it_means: { en: "He said the issue is early on the agenda, not imminent.", zh: "称古巴问题在日程上「还有点早」，暗示非迫在眉睫。" }, why_it_happened: { en: "Washington is reviewing options after tightening pressure.", zh: "美方在持续施压后评估军事与外交选项。" }, where_it_leads: { en: "Havana condemned media campaigns inflating attack fears.", zh: "古巴外长谴责美媒渲染即将遭袭气氛。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "S&P downgraded Nvidia's credit rating this week.", zh: "标普本周下调英伟达评级，引发AI信用担忧。" }, what_it_means: { en: "Rating pressure adds to financing costs for the AI chain.", zh: "评级压力抬升AI产业链的融资与再定价风险。" }, why_it_happened: { en: "Heavy vendor financing and customer concentration weigh on quality.", zh: "大额对外投融资与客户集中度拖累信用评估。" }, where_it_leads: { en: "Regulatory scrutiny is intensifying in parallel.", zh: "监管审查同步升级，2027年投资或更克制。" } }
          ]
        },
        {
          id: "pr2", category: "political_risk", source: "央视新闻",
          parts: [
            { type: "seg", text: { en: "Russian bans on European and Japanese nationals widened.", zh: "俄罗斯扩大禁止入境名单，回应欧盟与日方制裁。" }, what_it_means: { en: "Personnel restrictions are now a routine retaliation tool.", zh: "人员入境限制成为常态化对等反制工具。" }, why_it_happened: { en: "The EU adopted its 22nd sanctions package against Moscow.", zh: "欧盟通过第22轮对俄制裁，俄方随即反制。" }, where_it_leads: { en: "European corporate operations in Russia face more friction.", zh: "在俄欧企人员往来与运营摩擦上升。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Japanese protesters rallied against constitutional revision and rearmament.", zh: "日本民众在首相官邸前集会，反对修宪扩军。" }, what_it_means: { en: "Domestic politics constrain rapid defence-spending increases.", zh: "国内舆论对防卫扩张形成一定掣肘。" }, why_it_happened: { en: "Higher defence outlays and tax burdens stir public concern.", zh: "防卫费上升与财政负担引发民众担忧。" }, where_it_leads: { en: "Yen and JGB yields will track fiscal-policy headlines.", zh: "日元与日债收益率将跟随财政政策消息。" } }
          ]
        }
      ] },
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        {
          id: "fx1", category: "forex", source: "上海证券报",
          parts: [
            { type: "seg", text: { en: "The yuan midpoint strengthened 41 pips to 6.7040 on December 24.", zh: "12月24日人民币兑美元中间价上调41点报6.7040。" }, what_it_means: { en: "The yuan has held firm near a four-year high.", zh: "人民币维持在逾四年高位附近，双向波动为主。" }, why_it_happened: { en: "A softer dollar index, down 0.26% to 106.091, lent support.", zh: "美元指数当天下跌0.26%收于106.091。" }, where_it_leads: { en: "Morgan Stanley sees 6.60 by end-2027.", zh: "大摩预计2027年底美元兑人民币升至6.60。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "CFETS RMB index stood at 106.19, up 0.27%.", zh: "CFETS人民币汇率指数报106.19，按周涨0.27%。" }, what_it_means: { en: "The basket shows broad strength beyond the dollar pair.", zh: "一篮子货币口径下人民币同样偏强。" }, why_it_happened: { en: "Export resilience and capital inflows support the currency.", zh: "出口韧性与资金流入支撑汇率。" }, where_it_leads: { en: "CITIC expects mild appreciation to 6.4-6.5 in 2027.", zh: "中信证券预计2027年底温和升至6.4-6.5。" } }
          ]
        },
        {
          id: "fx2", category: "forex", source: "上海证券报",
          parts: [
            { type: "seg", text: { en: "The yen stayed weak near 158 per dollar after the BOJ hike.", zh: "日本央行加息后日元仍承压，一度逼近158。" }, what_it_means: { en: "Policy normalization failed to deliver a sustained rally.", zh: "加息未带来持续升值，日内一度跌超1%。" }, why_it_happened: { en: "Expansionary fiscal policy raised sovereign-risk concerns.", zh: "政府扩张性财政加剧财政可持续性担忧。" }, where_it_leads: { en: "Morgan Stanley targets a 1.75% BOJ rate by March 2027.", zh: "大摩预计2027年3月日央行利率升至1.75%。" } },
            { type: "text", text: { en: " ", zh: " " } },
            { type: "seg", text: { en: "Dollar weakness against the yuan contrasted with yen pressure.", zh: "人民币走强与日元疲软形成鲜明对照。" }, what_it_means: { en: "Asian FX dispersion is driven by domestic policy credibility.", zh: "亚洲汇率分化主要取决于本国政策可信度。" }, why_it_happened: { en: "Fed hikes kept broad dollar support even as DXY dipped.", zh: "美联储加息预期支撑美元，压制非美货币。" }, where_it_leads: { en: "Carry trades and hedging costs remain key for regional flows.", zh: "套息交易与对冲成本仍主导区域资金流向。" } }
          ]
        }
      ] }
    }
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,583.72", change: "+0.14%", up: true, points: [3550, 3562, 3570, 3565, 3576, 3580, 3583.72] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,478.06", change: "+0.39%", up: true, points: [10380, 10410, 10435, 10420, 10450, 10465, 10478] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,238.04", change: "+0.48%", up: true, points: [2205, 2215, 2222, 2218, 2228, 2234, 2238] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,697.41", change: "+0.46%", up: true, points: [22530, 22570, 22610, 22590, 22640, 22670, 22697] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,430.93", change: "+0.71%", up: true, points: [7360, 7378, 7395, 7388, 7410, 7422, 7431] },
      { name: { en: "Nasdaq Composite", zh: "纳斯达克综合指数" }, value: "25,187.15", change: "+0.63%", up: true, points: [24950, 25029, 25100, 25080, 25140, 25165, 25187] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "50,539.15", change: "+0.86%", up: true, points: [50000, 50106, 50180, 50150, 50240, 50300, 50539] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,720.00", change: "+0.60%", up: true, points: [2680, 2690, 2698, 2695, 2705, 2712, 2720] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "60,615.39", change: "+0.70%", up: true, points: [59800, 60197, 60400, 60250, 60500, 60550, 60615] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,246.43", change: "+0.44%", up: true, points: [5190, 5223, 5238, 5225, 5240, 5245, 5246] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "634.00", change: "+0.60%", up: true, points: [624, 629, 631, 630, 632, 633, 634] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "26,305.62", change: "+1.41%", up: true, points: [25900, 26020, 26100, 26050, 26180, 26240, 26306] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,938.00", change: "+0.28%", up: true, points: [10850, 10907, 10920, 10910, 10925, 10930, 10938] }
    ]
  },
  links: [
    { title: { en: "BlackRock 2027 Global Investment Outlook", zh: "贝莱德2027年全球投资展望" }, desc: { en: "Bouncing between scarcity and abundance: AI adopters, bonds and breadth.", zh: "在稀缺与丰裕间摆动：AI应用方、债券票息与组合广度。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/us/individual/literature/whitepaper/bii-global-outlook-2027.pdf" },
    { title: { en: "Goldman Sachs Asset Management 2027 Outlook", zh: "高盛资管2027年投资展望" }, desc: { en: "Up and Over: a higher risk hurdle, AI debt financing and selectivity.", zh: "抬高冒险门槛：AI债务融资、实际收益率与精选配置。" }, link: "https://am.gs.com/en-us/advisors/news/press-release/2026/goldman-sachs-asset-management-releases-2027-investment-outlook", institution: "Goldman Sachs", has_pdf: true, pdf_url: "https://am.gs.com/en-us/advisors/news/press-release/2026/goldman-sachs-asset-management-releases-2027-investment-outlook" },
    { title: { en: "Goldman Sachs Insights", zh: "高盛研究洞察" }, desc: { en: "2027 semiconductor outlook, Fed path and AI infrastructure research.", zh: "半导体展望、美联储路径与AI基建研究。" }, link: "https://www.goldmansachs.com/insights", institution: "Goldman Sachs", has_pdf: false, pdf_url: "" },
    { title: { en: "JPMorgan Research & Insights", zh: "摩根大通研究与展望" }, desc: { en: "2027 Global Equity Outlook: S&P 500 target 8,200 and AI capex analysis.", zh: "2027全球股市展望：标普8200点目标与AI资本开支拆解。" }, link: "https://www.jpmorgan.com/insights", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights" },
    { title: { en: "Morgan Stanley 2027 Outlook: On the Markets", zh: "摩根士丹利2027展望：拥抱风险" }, desc: { en: "The AI cycle enters adolescence; maximum overweight global equities.", zh: "AI周期进入青春期，全球股票顶格超配。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/content/dam/mscampaign/wealth-management/wmir-assets/On-The-Markets.pdf?cid=smfa-0814af6b-ef4e-4684-866f-e7eb5e4a6671-20260624" },
    { title: { en: "Morgan Stanley Ideas", zh: "摩根士丹利观点" }, desc: { en: "2027 China equity strategy, memory pricing and AI demand surveys.", zh: "2027中国股市策略、存储定价与AI需求调查。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: false, pdf_url: "" },
    { title: { en: "UBS Asset Management Insights", zh: "瑞银资管研究洞察" }, desc: { en: "2027 infrastructure outlook: AI power bottlenecks and data-centre value.", zh: "2027基建展望：AI电力瓶颈与现有数据中心价值。" }, link: "https://www.ubs.com/global/en/assetmanagement/insights.html", institution: "UBS", has_pdf: false, pdf_url: "" },
    { title: { en: "Deutsche Bank Research", zh: "德意志银行研究" }, desc: { en: "ECB path, AI governance challenges and equity target 9,000.", zh: "欧央行路径、AI治理挑战与9000点标普目标。" }, link: "https://www.dbresearch.com", institution: "Deutsche Bank", has_pdf: false, pdf_url: "" },
    { title: { en: "Citi Insights", zh: "花旗研究洞察" }, desc: { en: "Global strategy, S&P 500 8,300 target and semiconductor recovery.", zh: "全球策略、标普8300点目标与半导体估值修复。" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: false, pdf_url: "" },
    { title: { en: "Nomura Research", zh: "野村研究" }, desc: { en: "Asia rates, Japan monetary normalization and cross-asset strategy.", zh: "亚洲利率、日本货币正常化与跨资产策略。" }, link: "https://www.nomuraholdings.com/report/", institution: "Nomura", has_pdf: false, pdf_url: "" },
    { title: { en: "Barclays Research", zh: "巴克莱研究" }, desc: { en: "2027 S&P 500 8,700 target, European autos and AI labour impact.", zh: "标普8700点目标、欧洲汽车与AI就业影响。" }, link: "https://www.barclays.co.uk/investment-bank/research/", institution: "Barclays", has_pdf: true, pdf_url: "https://www.barclays.co.uk/investment-bank/research/" },
    { title: { en: "Bernstein Research", zh: "伯恩斯坦研究" }, desc: { en: "Memory cycle peak timing and relative value across storage names.", zh: "存储周期见顶时点与存储股相对价值。" }, link: "https://www.bernstein.com/", institution: "Bernstein", has_pdf: false, pdf_url: "" },
    { title: { en: "PIMCO Insights", zh: "品浩（PIMCO）洞察" }, desc: { en: "Bonds in a higher-rate regime, credit selection and private markets.", zh: "高利率环境下的债券、信用精选与私募市场。" }, link: "https://www.pimco.com/en/us/insights", institution: "PIMCO", has_pdf: true, pdf_url: "https://www.pimco.com/en/us/insights" },
    { title: { en: "CITIC Securities Research", zh: "中信证券研究" }, desc: { en: "2027 A-share strategy: adjustment front-loaded, breadth set to expand.", zh: "2027年A股策略：调整前置、行情宽度拓展。" }, link: "https://research.citicsinfo.com/", institution: "中信证券", has_pdf: false, pdf_url: "" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "2027 A-share Strategy", zh: "2027年A股策略" }, source: "中信证券", title: { en: "Adjustment front-loaded, turning point ahead", zh: "调整前置，转机将现" }, view: { en: "Sees 2027 GDP growth near 4.5% and All-A earnings up 9.5%; expects K-shaped convergence and broader market breadth as non-AI valuations have already reset.", zh: "预计2027年GDP增长约4.5%、全A盈利增9.5%；估值收缩已前置，K型收敛、行情宽度拓展。" }, implication: { en: "Favour diversified leaders across stable returns, export manufacturers, domestic demand and new AI applications.", zh: "行业分散、聚焦龙头，沿稳健回报、出海制造、内需修复与AI新技术布局。" } },
      { id: "mv2", theme: { en: "Global Cross-Asset", zh: "全球跨资产" }, source: "摩根士丹利", title: { en: "Embracing Risk", zh: "拥抱风险" }, view: { en: "Raises global equities to maximum +15% overweight, targets S&P 500 at 8,700 on 420 dollars EPS, and sees the Fed peaking at 4.25%-4.50% with 3.4% global growth.", zh: "全球股票顶格超配+15%，标普目标8700点、EPS 420美元；美联储终点4.25%-4.50%。" }, implication: { en: "Buy quality cyclicals and industrials; hold neutral Treasuries as a portfolio hedge.", zh: "质量优先、工业首选，保留中性久期对冲高股票敞口。" } },
      { id: "mv3", theme: { en: "US Equities & AI Capex", zh: "美股与AI资本开支" }, source: "摩根大通", title: { en: "2027 Global Equity Outlook", zh: "2027全球股市展望" }, view: { en: "Targets S&P 500 at 8,200 with 430 dollars EPS; forecasts 1.7 trillion dollars of 2027 hyperscaler capex, up 87%, while free cash flow has fallen from 264 billion to 77 billion.", zh: "标普目标8200点、EPS 430美元；2027云厂资本开支料增87%至1.7万亿美元，自由现金流骤降。" }, implication: { en: "Requires three conditions: max three Fed hikes, open credit and semiconductor earnings delivery.", zh: "需加息止于三次、信贷持续融资与半导体兑现六成盈利增长。" } },
      { id: "mv4", theme: { en: "Rates & Credit", zh: "利率与信用" }, source: "高盛资管", title: { en: "Up and Over: Raising the risk hurdle", zh: "抬高冒险门槛" }, view: { en: "US 10-year real yields above 2.9% lift the bar for risk; global AI investment rises from 1.1 to 1.8 trillion dollars, with AI issuance exceeding 600 billion in 2027.", zh: "10年美债实际收益率超2.9%抬高门槛；AI投资将升至1.8万亿美元，相关发债超6000亿美元。" }, implication: { en: "Favour short-dated Treasuries, high-quality credit and return streams not tied to AI capex.", zh: "优选短端美债、高质量信用与独立于AI资本开支的收益来源。" } },
      { id: "mv5", theme: { en: "Scarcity vs Abundance", zh: "稀缺与丰裕" }, source: "贝莱德", title: { en: "2027 Global Outlook", zh: "2027年全球投资展望" }, view: { en: "Expects US growth to cool to around 2% and inflation below 3% but above target; argues Fed tightening scope is smaller than priced and AI returns should broaden to adopters.", zh: "预计美国增长放缓至约2%、通胀低于3%仍高于目标；AI回报将由基建转向应用方。" }, implication: { en: "Overweight US equities selectively, favour short Treasuries and EM local-currency debt.", zh: "超配美股但控制集中度，偏好短端美债与新兴市场本币债。" } },
      { id: "mv6", theme: { en: "China Demand & Dollar", zh: "中国内需与美元" }, source: "国金证券", title: { en: "Waiting for all things to grow", zh: "静待万物生" }, view: { en: "Argues the DXY has moved beyond rate-differential pricing and AI infrastructure shows stagflationary traits, raising the odds of a slowdown and a repricing of strong-dollar trades.", zh: "美元指数已超越利差隐含定价，AI基建类滞胀特征明显，强美元交易逻辑面临重估。" }, implication: { en: "Reduce crowded dollar-long positions and prepare for a rotational 2027.", zh: "降低拥挤的强美元头寸，为2027年风格轮动预作准备。" } },
      { id: "mv7", theme: { en: "Energy & AI Infrastructure", zh: "能源与AI基建" }, source: "瑞银资管", title: { en: "2027 Infrastructure Outlook", zh: "2027年基础设施投资展望" }, view: { en: "Forecasts AI inference to rise from 9% of data-centre workloads in 2025 to 37% by 2030, with US data-centre power demand reaching 649 TWh, or 11.8% of total.", zh: "2030年AI推理占数据中心负载升至37%，美国数据中心耗电达649太瓦时、占比11.8%。" }, implication: { en: "Power scarcity raises existing data-centre value; favour North American utilities and gas generation.", zh: "电力瓶颈提升存量数据中心稀缺价值，看好北美公用事业与灵活气电。" } },
      { id: "mv8", theme: { en: "Tariffs & Labour", zh: "关税与就业" }, source: "高盛", title: { en: "US Macro: Tariffs and AI employment effects", zh: "关税传导与AI就业影响" }, view: { en: "Estimates new tariffs add only 0.1 percentage point to 2027 core PCE, while AI currently drags non-farm payrolls by about 5,000 jobs a month via slower hiring.", zh: "新关税仅推高2027核心PCE约0.1个百分点；AI通过招聘放缓每月净拖累非农约5000人。" }, implication: { en: "Disinflation can surprise to the downside; watch white-collar hiring before positioning for a labour shock.", zh: "通胀回落或超预期，关注白领招聘以判断劳动力市场转弱节奏。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "Semiconductors", zh: "半导体" }, source: "高盛", title: { en: "2027 Semiconductor Outlook", zh: "2027年半导体展望" }, view: { en: "Sees 2028 global AI infrastructure capex near 2 trillion dollars and 35GW of 2027 data-centre builds; memory tightness lasts through 2027, upgrading Micron to Buy at 1,100 dollars.", zh: "2028年AI基建资本开支或达2万亿美元，2027新增35GW；存储紧张延续至2027，上调美光至买入。" } },
      { id: "iv2", theme: { en: "Memory & HBM", zh: "存储与HBM" }, source: "摩根士丹利", title: { en: "Micron: HBM repricing ahead", zh: "美光：HBM重新定价在即" }, view: { en: "Expects Micron HBM prices to roughly double in early 2027 as long-term contracts reset, with DRAM ASP up 8% from February; keeps Overweight, target 1,000 dollars.", zh: "美光HBM价格2027年初或翻倍，2月起DRAM均价环比涨8%；维持增持、目标1000美元。" } },
      { id: "iv3", theme: { en: "Memory Cycle", zh: "存储周期" }, source: "摩根大通", title: { en: "Memory pricing to peak in H1 2027", zh: "存储涨价周期或于2027上半年见顶" }, view: { en: "NAND faces price pressure first, yet seven-year LTAs, HBM capacity crowding and high cross-cycle margins support the top five makers returning 923 billion dollars to shareholders.", zh: "NAND率先承压，但七年长协与HBM挤占支撑高盈利，五大厂两年或返还9230亿美元。" } },
      { id: "iv4", theme: { en: "Memory Valuation", zh: "存储估值" }, source: "伯恩斯坦", title: { en: "Downgrade Micron on cycle top", zh: "存储见顶，下调美光评级" }, view: { en: "Forecasts NAND and DRAM prices peaking in mid- and late-2027; cut Micron target by over 40% and prefers Samsung and SK Hynix on 35% two-year total returns.", zh: "NAND与DRAM价格分别于2027中、年底见顶，下调美光目标价逾四成，偏好三星与SK海力士。" } },
      { id: "iv5", theme: { en: "AI Networking & Custom Chips", zh: "AI网络与定制芯片" }, source: "高盛", title: { en: "Broadcom: AI growth intact", zh: "博通：AI增长确定性强" }, view: { en: "Maintains Buy and 460-dollar target despite cutting FY2029 EPS 12%; lifts FY2027 AI revenue guidance above 125 billion dollars with at least 10GW of data-centre deployment secured.", zh: "维持买入、目标460美元；2027财年AI收入指引上调至超1250亿美元，10GW数据中心供应明确。" } },
      { id: "iv6", theme: { en: "Energy Storage", zh: "储能" }, source: "中信证券", title: { en: "2027 Energy Storage Strategy", zh: "储能行业2027年投资策略" }, view: { en: "Expects demand to stay high with barriers reshaping profitability; overseas AIDC storage opportunities are accelerating as Chinese suppliers expand global positioning.", zh: "景气向上需求高增、壁垒重塑盈利格局；海外AIDC储能机遇迸发，国内企业加速全球卡位。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Holiday-thin trading closes out 2026 with US markets shut on December 25. Attention turns to January's Fed meeting, where futures already price an 85% chance of a 25bp hike.", zh: "12月25日美股休市，假期缩量行情收官2026。焦点转向1月美联储会议，期货已计入85%的加息25基点概率。" },
      { en: "In China, the 200 billion yuan MLF operation and stronger PBOC-CSRC coordination set a supportive liquidity tone. Position for 2027 around earnings quality, AI adopters and duration discipline.", zh: "国内2000亿元MLF与央行证监会稳市协同呵护流动性。2027年布局围绕盈利质量、AI应用方与久期纪律。" }
    ]
  }
};
