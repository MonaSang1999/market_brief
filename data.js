const BRIEF_DATA = {
  date: { en: "December 22, 2026", zh: "2026年12月22日" },
  headline: { en: "Risk appetite rebounds year-end as AI trades stabilize and global yields climb", zh: "年末风险偏好回暖：AI交易企稳，全球利率上行，跨年行情蓄势" },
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
      { id: "cn1", category: "capital_market", source: "中证网", investment_advice: { en: "Overweight quality dividend names and low-float consumer leaders; wait for concrete stabilization-fund flows.", zh: "超配优质红利与低持仓消费龙头，等待平准资金实质承接再加重仓位。" }, parts: [
        { type: "seg", text: { en: "The Central Economic Work Conference wrote "+"\u201c"+"improving capital-market stabilization mechanisms"+"\u201d"+" into its annual plan for the first time.", zh: "中央经济工作会议首次将「完善资本市场稳市机制」写入年度部署。" }, what_it_means: { en: "Market stability is now framed as financial security, not ad-hoc firefighting.", zh: "稳市从应急救火升格为金融安全制度安排，底部更可预期。" }, why_it_happened: { en: "The Shanghai Composite fell 8.6% in 2026 as the AI theme reversed; 250m retail accounts now track the index.", zh: "沪指年内跌8.56%，AI主线回落，2.5亿投资者账户使波动成社会议题。" }, where_it_leads: { en: "Expect normalizing tools: stabilization funds, long-money inflows and balanced financing.", zh: "平准工具、长钱入市与投融资平衡将转入常态化规则。" } },
        { type: "seg", text: { en: "The PBOC pledged to back two market-support facilities and let Central Huijin act as a "+"\u201c"+"quasi-stabilization fund"+"\u201d"+" .", zh: "央行表态发挥两项货币政策工具，支持中央汇金发挥「类平准基金」功能。" }, what_it_means: { en: "Top-level design is moving to actual funding deployment, capping downside.", zh: "顶层设计向资金端落地，指数深度调整空间受限。" }, why_it_happened: { en: "Liquidity feedback had turned negative after overseas AI-asset de-risking hit domestic sentiment.", zh: "海外AI资产去风险冲击情绪，微观流动性负反馈一度恶化。" }, where_it_leads: { en: "Watch for sustained buying during volatility rather than one-off support.", zh: "关键看波动时能否形成持续资金承接，而非一次性托底。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn2", category: "capital_market", source: "上海证券报", investment_advice: { en: "Keep duration short in rates; the LPR hold supports bank margins but offers no new catalyst.", zh: "利率债维持短久期，LPR持稳利好银行息差但无新增催化。" }, parts: [
        { type: "seg", text: { en: "December LPR held for a 19th straight month: one-year at 3.0%, five-year at 3.5%.", zh: "12月LPR连续19个月不变：1年期3.0%，5年期以上3.5%。" }, what_it_means: { en: "Policy rate has shifted to the 1.25% overnight reverse repo; banks lack incentive to cut.", zh: "政策利率已切换至1.25%隔夜逆回购，银行净息差1.41%缺乏下调动力。" }, why_it_happened: { en: "Aggregate financing costs are already low and net interest margins sit near record lows.", zh: "社会综合融资成本已处低位，商业银行净息差仅1.41%。" }, where_it_leads: { en: "Easing will come via fiscal and structural tools, not broad LPR cuts.", zh: "宽松更多依赖财政与结构性工具，而非全面降息。" } },
        { type: "seg", text: { en: "The PBOC injected liquidity via 396bn yuan of overnight reverse repos at 1.25%.", zh: "央行开展3960亿元隔夜逆回购，利率1.25%，护航跨年资金面。" }, what_it_means: { en: "Year-end funding is being actively managed to prevent a cash squeeze.", zh: "跨年资金面被主动管理，防止流动性收紧。" }, why_it_happened: { en: "246bn yuan of prior operations matured and seasonal demand rose.", zh: "当日有2465亿元到期，叠加跨年季节性资金需求。" }, where_it_leads: { en: "Short-end rates should stay stable into the new year.", zh: "短端利率有望平稳跨年，资金面扰动可控。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn3", category: "capital_market", source: "央广网", investment_advice: { en: "Favor high-dividend utilities and banks as insurance capital rotates into OCI accounts.", zh: "险资OCI账户扩配，偏好高股息公用事业与银行。" }, parts: [
        { type: "seg", text: { en: "Shanghai-listed firms disclosed over 740bn yuan of interim dividends, 638bn already paid.", zh: "沪市543家公司披露中期分红超7400亿元，已派发超6380亿元。" }, what_it_means: { en: "Cash returns are becoming a structural pillar of A-share valuation.", zh: "现金分红正成为A股估值的重要支撑。" }, why_it_happened: { en: "Regulators pushed market-value management and long-term fund entry.", zh: "监管强化市值管理与长期资金入市，引导回报投资者。" }, where_it_leads: { en: "Dividend low-volatility strategies should keep drawing insurance allocations.", zh: "红利低波策略有望持续吸引险资配置。" } },
        { type: "seg", text: { en: "New fund issuance topped 1.1tn yuan in 2026, the second-highest on record.", zh: "年内新基金发行突破1.1万亿元，为公募史上次高。" }, what_it_means: { en: "Equity funds are the main driver, providing a steady inflow source.", zh: "权益类基金成发行主力，为市场提供增量资金。" }, why_it_happened: { en: "Product innovation and improving risk appetite drew retail money back.", zh: "产品创新与风险偏好修复带动居民资金回流。" }, where_it_leads: { en: "Passive and ETF products will keep expanding their market share.", zh: "被动与ETF产品占比将继续提升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn4", category: "stock", source: "财联社", investment_advice: { en: "Participate selectively in software and AI applications; avoid chasing extended small-cap themes.", zh: "软件与AI应用选择性参与，勿追高已连涨的小盘题材。" }, parts: [
        { type: "seg", text: { en: "The Shanghai Composite rose 0.12% to 3,624.26; Shenzhen gained 1.03% and ChiNext 1.15%.", zh: "上证指数涨0.12%报3624.26点，深成指涨1.03%，创业板涨1.15%。" }, what_it_means: { en: "Over 4,700 stocks advanced as growth styles reclaimed leadership from dividends.", zh: "超4700股上涨，成长风格接棒红利领涨。" }, why_it_happened: { en: "US tech rallies and easing overseas risk lifted domestic sentiment.", zh: "美股科技反弹与海外风险缓和提振A股风险偏好。" }, where_it_leads: { en: "A broad, if modest, year-end rally remains the base case.", zh: "年末温和普涨仍是基准情形，结构机会为主。" } },
        { type: "seg", text: { en: "Software ETFs jumped 7.5% as quantum computing and cybersecurity themes surged.", zh: "软件ETF领涨7.54%，量子科技、网络安全板块爆发。" }, what_it_means: { en: "Policy plus industry catalysts are rotating money back into tech.", zh: "政策与产业双催化推动资金回流科技题材。" }, why_it_happened: { en: "The "+"\u201c"+"AI plus"+"\u201d"+" push and domestic substitution themes regained traction.", zh: "「人工智能+」行动与国产替代主题重新升温。" }, where_it_leads: { en: "Sustained gains require order and earnings delivery, not just narrative.", zh: "行情延续需订单与盈利兑现支撑，而非单纯叙事。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn5", category: "stock", source: "中国证券报", investment_advice: { en: "Use dividend pullbacks to add quality banks and utilities; barbell with select growth.", zh: "红利回调逢低加优质银行与公用事业，与精选成长构成哑铃。" }, parts: [
        { type: "seg", text: { en: "Gold, bank and coal stocks led declines as capital rotated from defense to offense.", zh: "黄金、银行、煤炭板块领跌，资金由防御转向进攻。" }, what_it_means: { en: "A seesaw between high-dividend and growth styles is dominates trading.", zh: "红利与成长跷跷板效应主导结构轮动。" }, why_it_happened: { en: "Stronger dollar and lower bullion prices pressured precious-metal equities.", zh: "美元走强与金价回落压制贵金属股。" }, where_it_leads: { en: "Dividend assets offer better entry points after the pullback.", zh: "红利资产回调后配置价值改善。" } },
        { type: "seg", text: { en: "The CSI 1000 climbed 2.10%, sharply outperforming the blue-chip CSI 300.", zh: "中证1000涨2.10%，显著跑赢沪深300。" }, what_it_means: { en: "Small caps are benefiting from improved breadth and retail participation.", zh: "小盘风格受益于市场广度改善与散户回流。" }, why_it_happened: { en: "Turnover rose 12.1bn yuan to 1.37tn yuan, with small-cap liquidity improving.", zh: "三市成交放量121亿至1.37万亿元，小盘流动性改善。" }, where_it_leads: { en: "Breadth-led rallies tend to be volatile; manage position sizing.", zh: "广度驱动的行情波动较大，需控制仓位。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn6", category: "stock", source: "证券时报", investment_advice: { en: "Avoid low-price distressed names; focus on solid-state battery supply chains with real orders.", zh: "规避低价绩差股，聚焦有真实订单的固态电池链。" }, parts: [
        { type: "seg", text: { en: "A national solid-state battery safety standard began drafting with CATL and BYD attending.", zh: "固态锂电池安全国标启动编制，宁德时代、比亚迪参会。" }, what_it_means: { en: "Standardization clears the path for commercialization in 2027.", zh: "国标落地为2027年半固态电池量产扫清障碍。" }, why_it_happened: { en: "Policymakers want a technical edge in next-generation energy storage.", zh: "政策意在下一代储能技术上抢占标准话语权。" }, where_it_leads: { en: "Equipment and materials suppliers near testing stand to benefit first.", zh: "临近送审的设备与材料环节率先受益。" } },
        { type: "seg", text: { en: "At least 10 stocks face forced delisting this year as low-price names stage last-ditch rallies.", zh: "年内至少10家公司触发交易类退市，低价股自救潮升温。" }, what_it_means: { en: "Regulatory tightening is repricing shell value at year-end.", zh: "监管趋严使壳价值在年末加速重估。" }, why_it_happened: { en: "Four *ST names breached thresholds in Q4 alone.", zh: "四季度已有*ST瑞茂等4家踩线。" }, where_it_leads: { en: "Distressed-stock speculation carries rising asymmetry to the downside.", zh: "绩差股博弈的下行风险明显放大。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn7", category: "macro", source: "新华社", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The World Bank raised its 2026 China growth forecast by 0.1 percentage point.", zh: "世界银行上调2026年中国经济增速预期0.1个百分点。" }, what_it_means: { en: "External institutions are recognizing resilience from high-tech investment and exports.", zh: "国际机构认可高科技投资与出口对经济的支撑。" }, why_it_happened: { en: "Third-quarter growth rebounded on strong exports and advanced manufacturing.", zh: "三季度出口与先进制造拉动增速回升。" }, where_it_leads: { en: "Upgrade risks for cyclical and export-facing equities.", zh: "顺周期与出口链存在预期上修空间。" } },
        { type: "seg", text: { en: "More than ten localities unveiled nearly 1tn yuan of Q1 2027 local bond issuance plans.", zh: "十余地披露2027年一季度地方债发行计划，合计近1万亿元。" }, what_it_means: { en: "Fiscal front-loading is starting earlier to support investment.", zh: "财政前置发力提振一季度投资。" }, why_it_happened: { en: "Authorities want to stabilize growth at the start of the new year.", zh: "政策力求新年开局稳增长。" }, where_it_leads: { en: "Infrastructure and "+"\u201c"+"six networks"+"\u201d"+" projects should see faster fund deployment.", zh: "基建与「六张网」项目资金落地有望加快。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn8", category: "macro", source: "国家统计局", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "November exports grew 30.2% year-on-year; the trade surplus widened to $117.5bn.", zh: "11月出口同比增30.2%，贸易顺差扩大至1175.4亿美元。" }, what_it_means: { en: "External demand remains a key growth engine despite a softer global backdrop.", zh: "外需仍是增长关键引擎，顺差创高位。" }, why_it_happened: { en: "Front-loading before new EU hybrid-car quotas and AI-linked chip demand.", zh: "欧盟混动车配额生效前抢出口及AI芯片需求支撑。" }, where_it_leads: { en: "Export growth will likely moderate as front-loading fades in 2027.", zh: "抢出口效应消退后，2027年出口增速或回落。" } },
        { type: "seg", text: { en: "Core CPI stayed subdued while producer prices remained weak, underscoring soft domestic demand.", zh: "核心CPI温和，工业生产者价格仍偏弱，内需修复偏慢。" }, what_it_means: { en: "Deflationary pressure keeps policy accommodative.", zh: "物价低迷使政策维持宽松取向。" }, why_it_happened: { en: "Property weakness and cautious household spending continue to weigh.", zh: "地产疲弱与居民消费谨慎持续拖累。" }, where_it_leads: { en: "Consumption-support measures are likely to expand.", zh: "促消费政策有望加码。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn9", category: "macro", source: "华尔街见闻", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The yuan's midpoint was set at 6.7083, down 23 pips but near a four-year high.", zh: "人民币中间价报6.7083，下调23点，但仍处四年多高位。" }, what_it_means: { en: "Currency strength is driven by settlement flows, not dollar weakness.", zh: "人民币走强由结汇力量驱动，而非美元走弱。" }, why_it_happened: { en: "A large trade surplus and improved corporate settlement意愿 supported the currency.", zh: "巨额顺差与企业结汇意愿改善支撑汇率。" }, where_it_leads: { en: "Two-way volatility may rise if the dollar stays elevated.", zh: "美元高位运行下，人民币双向波动或加大。" } },
        { type: "seg", text: { en: "Gold fell 1.1% to $3,636 an ounce as the dollar and Treasury yields climbed.", zh: "金价跌1.1%至3636美元/盎司，美元与美债收益率上行。" }, what_it_means: { en: "Non-yielding assets are pressured by a higher real-rate regime.", zh: "实际利率抬升压制无息资产。" }, why_it_happened: { en: "A hawkish Fed repricing and an eight-week dollar rally.", zh: "美联储鹰派重定价与美元连涨八周。" }, where_it_leads: { en: "Physical-demand seasonality may cushion further downside.", zh: "岁末实物黄金需求或缓冲跌幅。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn10", category: "policy", source: "中证网", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The PBOC pledged to firmly defend stability in currency, bond, equity and FX markets.", zh: "央行强调坚定维护货币、债券、股票、外汇市场稳定运行。" }, what_it_means: { en: "Financial stability has moved to the center of macroeconomic governance.", zh: "金融稳定被置于宏观治理核心位置。" }, why_it_happened: { en: "The central bank is implementing the Central Economic Work Conference mandate.", zh: "央行落实中央经济工作会议部署。" }, where_it_leads: { en: "Expect a more predictable policy floor under risk assets.", zh: "风险资产的政策底部将更可预期。" } },
        { type: "seg", text: { en: "Monetary policy stays "+"\u201c"+"appropriately loose"+"\u201d"+" with employment priority explicitly elevated.", zh: "货币政策延续「适度宽松」，就业优先被摆在突出位置。" }, what_it_means: { en: "Policy is target-driven rather than broad-based easing.", zh: "政策更重定向发力，而非全面宽松。" }, why_it_happened: { en: "Growth and job pressures require support without inflating leverage.", zh: "增长与就业压力需要支持，但须防止杠杆再起。" }, where_it_leads: { en: "Structural tools and fiscal coordination will do the heavy lifting.", zh: "结构性工具与财政协同将承担主要发力。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn11", category: "policy", source: "国家发改委", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "China will launch a first-sale pricing mechanism for new drugs from January 1.", zh: "我国建立新药首发价格形成机制，2027年1月1日起实施。" }, what_it_means: { en: "Pricing certainty improves the economics of innovative drug launches.", zh: "定价机制明确改善创新药上市经济性。" }, why_it_happened: { en: "Regulators aim to balance innovation incentives with affordability.", zh: "监管意在平衡创新激励与可负担性。" }, where_it_leads: { en: "Innovative pharma and CXO names could see valuation support.", zh: "创新药与CXO板块估值或获支撑。" } },
        { type: "seg", text: { en: "Thirteen agencies issued guidance on the nuclear-technology application industry.", zh: "十三部门联合印发核技术应用产业发展指导意见。" }, what_it_means: { en: "Nuclear applications get a coordinated national push.", zh: "核技术应用获国家级协同推进。" }, why_it_happened: { en: "Authorities want to cultivate a strategic emerging sector.", zh: "政策意在培育战略性新兴产业。" }, where_it_leads: { en: "Medical and industrial isotope supply chains may gain.", zh: "医用与工业同位素产业链或受益。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "cn12", category: "policy", source: "财联社", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The NDRC held a roundtable with private firms, pledging to boost employment and confidence.", zh: "发改委召开民营企业座谈会，强调稳就业、稳企业、稳预期。" }, what_it_means: { en: "Private-sector sentiment is a policy priority for 2027.", zh: "民营经济信心成为2027年政策重点。" }, why_it_happened: { en: "Soft domestic demand requires stronger private investment.", zh: "内需偏弱需更强的民间投资支撑。" }, where_it_leads: { en: "Watch for concrete support measures around the two sessions.", zh: "关注两会前后具体支持政策落地。" } },
        { type: "seg", text: { en: "The PBOC will issue 60bn yuan of central-bank bills in Hong Kong.", zh: "央行将在香港发行600亿元人民币央行票据。" }, what_it_means: { en: "Offshore yuan liquidity is being actively managed.", zh: "离岸人民币流动性被主动调节。" }, why_it_happened: { en: "Authorities want to stabilize offshore rate expectations.", zh: "意在稳定离岸汇率预期。" }, where_it_leads: { en: "CNH funding costs may rise modestly.", zh: "离岸人民币资金成本或小幅上行。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] }
    ] },
    asia: { name: { en: "Asia-Pacific", zh: "亚太" }, flag: "🌏", news: [
      { id: "as1", category: "capital_market", source: "华尔街见闻", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Japan is set to issue about 40tn yen of new government bonds next fiscal year.", zh: "日本下一财年拟新增发行约40万亿日元国债。" }, what_it_means: { en: "Supply stays heavy but near 2025 levels, easing fears of a funding shock.", zh: "供给仍高但接近上年，缓解举债激增担忧。" }, why_it_happened: { en: "Fiscal expansion and defense spending need financing.", zh: "财政扩张与国防开支需要融资。" }, where_it_leads: { en: "Long-end JGB yields remain under upward pressure.", zh: "长端日债收益率仍有上行压力。" } },
        { type: "seg", text: { en: "The yen weakened past 161 per dollar despite the BOJ's third hike this year.", zh: "日元跌破161，尽管日本央行年内第三次加息。" }, what_it_means: { en: "Rate differentials with the US continue to dominate FX.", zh: "美日利差仍主导汇率走势。" }, why_it_happened: { en: "Fed tightening repricing offset the BOJ's move.", zh: "美联储鹰派重定价抵消日央行加息影响。" }, where_it_leads: { en: "Verbal intervention risk is rising for USD/JPY.", zh: "美元兑日元口头干预风险上升。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as2", category: "capital_market", source: "财联社", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "South Korea activated a stock-market stabilization fund, lifting chip shares.", zh: "韩国启动股市稳市基金，提振芯片股。" }, what_it_means: { en: "Authorities are stepping in to support valuations after a sharp selloff.", zh: "监管出手支撑估值，应对大幅抛售。" }, why_it_happened: { en: "KOSPI had swung violently on AI and memory-chip volatility.", zh: "AI与存储波动令KOSPI剧烈震荡。" }, where_it_leads: { en: "Fund inflows may stabilize but not reverse structural chip cycles.", zh: "资金或稳定市场，但难逆转芯片周期。" } },
        { type: "seg", text: { en: "Hong Kong saw 13.5bn yuan of southbound net buying as tech names led gains.", zh: "港股获南向资金净流入135亿，科技股领涨。" }, what_it_means: { en: "Mainland money is rotating into HK growth assets.", zh: "内地资金转向港股成长资产。" }, why_it_happened: { en: "AIGC and CXO themes revived risk appetite.", zh: "AIGC与CXO主题重燃风险偏好。" }, where_it_leads: { en: "Southbound flows remain a key support for HK equities.", zh: "南向资金仍是港股重要支撑。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as3", category: "capital_market", source: "工商时报", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Taiwan's weighted index jumped 2.82% to 39,520, tracking a global chip rebound.", zh: "台湾加权指数涨2.82%至39520点，跟随全球芯片反弹。" }, what_it_means: { en: "AI hardware remains the market's dominant earnings driver.", zh: "AI硬件仍是市场盈利主线。" }, why_it_happened: { en: "Nvidia's rally andMemory pricing optimism lifted the sector.", zh: "英伟达上涨与存储涨价预期提振板块。" }, where_it_leads: { en: "Concentration risk keeps volatility elevated.", zh: "集中度高使波动维持高位。" } },
        { type: "seg", text: { en: "Singapore's Straits Times index gained 0.93% on financial and heavyweight support.", zh: "新加坡海峡时报指数涨0.93%，金融权重股支撑。" }, what_it_means: { en: "Regional diversification is attracting steady flows.", zh: "区域分散配置吸引稳定资金。" }, why_it_happened: { en: "China's policy signal and US tech rebound improved sentiment.", zh: "中国政策信号与美股科技反弹改善情绪。" }, where_it_leads: { en: "ASEAN markets may see continued inflows.", zh: "东盟市场或延续资金流入。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as4", category: "stock", source: "东方财富", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The Nikkei 225 rose 1.58% to 61,438, with SoftBank and chip-equipment makers leading.", zh: "日经225涨1.58%至61438点，软银与半导体设备股领涨。" }, what_it_means: { en: "Corporate governance reform and a weak yen keep Japanese equities supported.", zh: "公司治理改革与弱日元继续支撑日股。" }, why_it_happened: { en: "US tech gains and strong manufacturing sentiment lifted the market.", zh: "美股科技上涨与制造业景气高涨提振市场。" }, where_it_leads: { en: "Japan remains a preferred regional overweight for 2027.", zh: "日本仍是2027年区域超配首选。" } },
        { type: "seg", text: { en: "Large Japanese manufacturers reported their best business conditions since 1991.", zh: "日本大型制造业景气指数升至1991年以来最高。" }, what_it_means: { en: "The reflation cycle is broadening beyond tech.", zh: "再通胀周期正从科技扩散至更广行业。" }, why_it_happened: { en: "Yen weakness and resilient global demand boosted corporate sentiment.", zh: "弱日元与全球需求韧性改善企业信心。" }, where_it_leads: { en: "Domestic-demand and financial names may catch up.", zh: "内需与金融股有望补涨。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as5", category: "stock", source: "央广网", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "KOSPI surged 2.72% to 5,290 as Samsung Electronics gained over 5%.", zh: "韩国KOSPI涨2.72%至5290点，三星电子涨超5%。" }, what_it_means: { en: "Memory-chip pricing optimism and stabilization measures drove the rally.", zh: "存储涨价预期与稳市措施推动上涨。" }, why_it_happened: { en: "Morgan Stanley sees HBM contract prices doubling on renegotiation.", zh: "大摩预计HBM长约重谈涨价近100%。" }, where_it_leads: { en: "Chips remain the swing factor for Korean equities.", zh: "芯片仍是韩股走势的关键变量。" } },
        { type: "seg", text: { en: "SK Hynix rose over 4% on expectations of tight high-bandwidth memory supply.", zh: "SK海力士涨超4%，市场预期HBM供应偏紧。" }, what_it_means: { en: "AI server demand continues to outstrip advanced memory capacity.", zh: "AI服务器需求持续超过先进存储产能。" }, why_it_happened: { en: "Hyperscaler capex guidance stayed robust despite valuation concerns.", zh: "尽管估值担忧，云厂商资本开支指引仍强劲。" }, where_it_leads: { en: "Memory pricing could stay firm into 2027.", zh: "存储价格有望延续强势至2027年。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as6", category: "stock", source: "华尔街见闻", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Hang Seng Tech jumped 2.53%, with XPeng gaining over 13%.", zh: "恒生科技涨2.53%，小鹏汽车涨超13%。" }, what_it_means: { en: "Growth and EV names led a broad Hong Kong rebound.", zh: "成长与新能源车股引领港股普涨。" }, why_it_happened: { en: "AI application and commercial-space themes attracted buying.", zh: "AI应用与商业航天主题吸引买盘。" }, where_it_leads: { en: "Tech leadership may persist while liquidity stays supportive.", zh: "流动性支持下科技领涨或延续。" } },
        { type: "seg", text: { en: "India's Sensex slipped 0.45% as investors awaited November inflation data.", zh: "印度SENSEX跌0.45%，投资者静候11月通胀数据。" }, what_it_means: { en: "Rate-sensitive markets are pausing after a strong run.", zh: "利率敏感型市场在连涨后歇脚。" }, why_it_happened: { en: "Global yield rises and a stronger dollar weighed on risk appetite.", zh: "全球收益率上行与强美元压制风险偏好。" }, where_it_leads: { en: "India's relative resilience remains intact medium-term.", zh: "印度中期相对韧性仍在。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as7", category: "macro", source: "Investing.com", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Asian equities broadly advanced on China's policy signal and a US tech rebound.", zh: "中国政策信号与美股科技反弹推动亚洲股市普涨。" }, what_it_means: { en: "Regional risk appetite is recovering from a November slump.", zh: "区域风险偏好从11月低谷修复。" }, why_it_happened: { en: "Beijing's pro-growth message and Nvidia's rally reduced tail risks.", zh: "北京稳增长表态与英伟达上涨降低尾部风险。" }, where_it_leads: { en: "Cyclical and tech-heavy markets should outperform.", zh: "周期与科技权重市场有望跑赢。" } },
        { type: "seg", text: { en: "Australia's ASX 200 was roughly flat at 8,878, lagging regional peers.", zh: "澳洲ASX 200基本持平于8878点，落后区域同业。" }, what_it_means: { en: "Commodity-linked equities lack a near-term catalyst.", zh: "商品相关股票缺乏短期催化。" }, why_it_happened: { en: "Iron ore and energy prices were range-bound.", zh: "铁矿石与能源价格区间震荡。" }, where_it_leads: { en: "A clear commodity trend is needed for a breakout.", zh: "需商品趋势明确才能突破。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as8", category: "macro", source: "国家统计局", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "China's Q3 growth picked up, supported by high-tech investment and exports.", zh: "中国三季度增速回升，受高科技投资与出口支撑。" }, what_it_means: { en: "Structural upgrading is offsetting property-sector drag.", zh: "结构升级抵消地产拖累。" }, why_it_happened: { en: "Policy support and resilient external demand took hold.", zh: "政策支持与外需韧性发挥作用。" }, where_it_leads: { en: "Regional supply chains benefit from steady Chinese demand.", zh: "区域供应链受益于中国需求平稳。" } },
        { type: "seg", text: { en: "Malaysia's KLCI fell 0.57%, extending a recent pullback.", zh: "马来西亚吉隆坡综指跌0.57%，延续近期回调。" }, what_it_means: { en: "Smaller ASEAN markets are more sensitive to capital outflows.", zh: "小型东盟市场对资金流出更敏感。" }, why_it_happened: { en: "A stronger dollar and higher US yields pressured emerging assets.", zh: "强美元与美债收益率上行压制新兴资产。" }, where_it_leads: { en: "Selectivity is key across Southeast Asia.", zh: "东南亚市场需精选标的。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as9", category: "macro", source: "日本银行", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Japan's corporate price index accelerated for a second month, reinforcing the BOJ's tightening path.", zh: "日本企业物价指数连续两月加速，强化加息路径。" }, what_it_means: { en: "Inflation is becoming domestically driven rather than import-led.", zh: "通胀由输入型转向内需驱动。" }, why_it_happened: { en: "Wage gains and a weak yen lifted domestic costs.", zh: "薪资上涨与弱日元推升国内成本。" }, where_it_leads: { en: "Further gradual hikes remain likely in 2027.", zh: "2027年仍可能逐步加息。" } },
        { type: "seg", text: { en: "Japan's policy rate reached 1.5%, the highest since 1995.", zh: "日本政策利率升至1.5%，为1995年以来最高。" }, what_it_means: { en: "Monetary normalization is advancing despite global headwinds.", zh: "货币正常化在全球逆风中推进。" }, why_it_happened: { en: "The BOJ sought to check yen weakness and imported inflation.", zh: "日央行意在抑制日元贬值与输入型通胀。" }, where_it_leads: { en: "Bank and insurer margins should improve.", zh: "银行与保险股净息差有望改善。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as10", category: "policy", source: "香港证监会", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Hong Kong's SFC issued three notices targeting cybersecurity risks.", zh: "香港证监会连发三文，剑指网络安全风险。" }, what_it_means: { en: "Regulatory scrutiny of digital operational resilience is intensifying.", zh: "数字运营韧性的监管审查趋严。" }, why_it_happened: { en: "Rising cyber threats to financial infrastructure prompted action.", zh: "金融基础设施网络威胁上升促使监管行动。" }, where_it_leads: { en: "Listed firms face higher compliance costs.", zh: "上市公司合规成本上升。" } },
        { type: "seg", text: { en: "The BOJ's third 2026 hike marked the fastest tightening pace since 1989.", zh: "日央行年内第三次加息，速度创1989年以来最快。" }, what_it_means: { en: "Policy is catching up with a persistent inflation regime.", zh: "政策追赶持续性通胀环境。" }, why_it_happened: { en: "Authorities aimed to contain yen depreciation.", zh: "意在遏制日元贬值。" }, where_it_leads: { en: "Global liquidity conditions tighten incrementally.", zh: "全球流动性边际收紧。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as11", category: "policy", source: "财联社", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "South Korea's stabilization fund was deployed to counter equity-market volatility.", zh: "韩国稳市基金启动，应对股市波动。" }, what_it_means: { en: "Policy backstops are becoming more active across Asia.", zh: "亚洲政策托底更趋主动。" }, why_it_happened: { en: "Sharp swings in memory-chip shares threatened stability.", zh: "存储芯片股剧烈波动威胁市场稳定。" }, where_it_leads: { en: "Expect more discretionary intervention in 2027.", zh: "2027年或见更多相机干预。" } },
        { type: "seg", text: { en: "China's central bank stepped up FX reserve-ratio tools to slow yuan appreciation.", zh: "央行上调外汇存准率，放缓人民币升值。" }, what_it_means: { en: "Authorities prefer two-way stability over one-sided moves.", zh: "政策偏好双向稳定，避免单边行情。" }, why_it_happened: { en: "Rapid appreciation risks exporters' margins.", zh: "过快升值挤压出口企业利润。" }, where_it_leads: { en: "FX policy will stay data-dependent.", zh: "汇率政策将继续相机抉择。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "as12", category: "policy", source: "新华财经", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Regional central banks are diverging: the ECB and BOJ hiked while the BOE held.", zh: "区域央行分化：欧央行与日央行加息，英央行按兵不动。" }, what_it_means: { en: "Policy is "+"\u201c"+"tight in direction, different in pace"+"\u201d"+" across economies.", zh: "全球政策「方向偏紧、节奏分化」。" }, why_it_happened: { en: "Each economy faces distinct growth-inflation trade-offs.", zh: "各经济体增长与通胀约束不同。" }, where_it_leads: { en: "Rate differentials will keep currencies volatile.", zh: "利差分化使汇率维持波动。" } },
        { type: "seg", text: { en: "Japan signaled further gradual hikes into 2027 to normalize policy.", zh: "日本释放2027年继续渐进加息信号。" }, what_it_means: { en: "A decade of ultra-loose monetary policy is ending.", zh: "十年超宽松货币政策走向终结。" }, why_it_happened: { en: "Persistent inflation and labor shortages justified normalization.", zh: "持续通胀与劳动力短缺支持正常化。" }, where_it_leads: { en: "Global bond markets must absorb a key buyer's retreat.", zh: "全球债市需消化重要买家退出。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] }
    ] },
    us: { name: { en: "North America", zh: "北美" }, flag: "🇺🇸", news: [
      { id: "us1", category: "capital_market", source: "摩根大通", investment_advice: { en: "Position for year-end rebalancing flows but hedge rates; bond selling may lift yields.", zh: "布局年末再平衡资金，同时对冲利率风险，债券抛售或推高收益率。" }, parts: [
        { type: "seg", text: { en: "JPMorgan estimates year-end portfolio rebalancing could trigger about $140bn of global equity buying.", zh: "摩根大通估计年末再平衡或触发约1400亿美元全球股票买盘。" }, what_it_means: { en: "Pension and sovereign funds adjusting weights should support the S&P 500.", zh: "养老金与主权基金调仓将支撑标普500。" }, why_it_happened: { en: "Equities lagged bonds after a volatile year, forcing weight resets.", zh: "动荡一年中股票跑输债券，机构需重置配置比例。" }, where_it_leads: { en: "Thin holiday volume may amplify the move.", zh: "假期清淡成交或放大波动。" } },
        { type: "seg", text: { en: "The buying may come with heavy bond selling, pushing the 10-year Treasury yield toward 5%.", zh: "买盘或伴随大规模债券抛售，推高10年期美债收益率至5%。" }, what_it_means: { en: "Higher borrowing costs cap the valuation upside for tech.", zh: "借贷成本上升限制科技股估值空间。" }, why_it_happened: { en: "Fed guidance points to further hikes into 2027.", zh: "美联储指引指向2027年继续加息。" }, where_it_leads: { en: "Rate-sensitive assets face a persistent headwind.", zh: "利率敏感资产持续承压。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us2", category: "capital_market", source: "华尔街见闻", investment_advice: { en: "Favor floating-rate and short-duration credit; avoid long-duration bets until yields peak.", zh: "偏好浮息与短久期信用，收益率见顶前勿押注长久期。" }, parts: [
        { type: "seg", text: { en: "The 10-year Treasury yield rose 3.8bp to 5.01%, returning above 5%.", zh: "10年期美债收益率涨3.8bp至5.01%，重返5%上方。" }, what_it_means: { en: "The long end is repricing a higher-for-longer policy path.", zh: "长端正在重定价更高更久的政策路径。" }, why_it_happened: { en: "A hawkish Fed and sticky inflation expectations.", zh: "美联储鹰派与通胀预期黏性。" }, where_it_leads: { en: "Term premium may keep creeping higher.", zh: "期限溢价或继续抬升。" } },
        { type: "seg", text: { en: "The 30-year yield climbed to 5.41% and the two-year to 4.86%.", zh: "30年期收益率升至5.41%，2年期升至4.86%。" }, what_it_means: { en: "The entire curve shifted up, pressuring duration assets.", zh: "收益率曲线整体上移，压制久期资产。" }, why_it_happened: { en: "Fiscal supply concerns and reduced Fed forward guidance.", zh: "财政供给担忧与美联储弱化前瞻指引。" }, where_it_leads: { en: "Selective curve steepening trades may emerge.", zh: "选择性曲线陡峭化交易或出现。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us3", category: "capital_market", source: "财联社", investment_advice: { en: "Treat AI-linked credit with care; monitor free cash flow and spreads as early warning signals.", zh: "谨慎对待AI相关信用，关注自由现金流与利差作为预警信号。" }, parts: [
        { type: "seg", text: { en: "Anthropic is in talks for about $17bn of debt to buy Nvidia chips, arranged by Goldman, Apollo and Blackstone.", zh: "Anthropic洽谈170亿美元债务融资购买英伟达芯片，高盛、阿波罗、黑石参与。" }, what_it_means: { en: "AI infrastructure is increasingly debt-financed, raising leverage risk.", zh: "AI基建更多依赖债务融资，杠杆风险上升。" }, why_it_happened: { en: "It is the first deal under Nvidia's $500bn financing framework.", zh: "这是英伟达5000亿美元融资框架下首单。" }, where_it_leads: { en: "Credit markets become a key constraint on AI capex.", zh: "信用市场成为AI资本开支的关键约束。" } },
        { type: "seg", text: { en: "Goldman estimates hyperscaler capex will equal about 115% of operating cash flow in 2027.", zh: "高盛预计2027年云厂商资本开支将达经营现金流约115%。" }, what_it_means: { en: "Free cash flow turns negative, forcing more external financing.", zh: "自由现金流转负，倒逼外部融资。" }, why_it_happened: { en: "Data-center buildout is outpacing revenue growth.", zh: "数据中心建设快于收入增长。" }, where_it_leads: { en: "Watch credit spreads and financing terms closely.", zh: "密切关注信用利差与融资条款。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us4", category: "stock", source: "财联社", investment_advice: { en: "Stay invested in quality AI infrastructure, but hedge with long-duration bonds as Goldman suggests.", zh: "持有优质AI基建，同时按高盛建议以长久期债券对冲。" }, parts: [
        { type: "seg", text: { en: "The S&P 500 rose 0.66% to 7,349.16, a fourth straight gain; the Nasdaq topped 25,000 for the first time.", zh: "标普500涨0.66%至7349.16点四连涨，纳指首破25000点。" }, what_it_means: { en: "AI trades stabilized after a volatile November.", zh: "AI交易在11月动荡后企稳。" }, why_it_happened: { en: "Seasonal strength and a rebound in mega-cap tech.", zh: "季节性走强与科技巨头反弹。" }, where_it_leads: { en: "A year-end rally is in play but concentration risk persists.", zh: "年末行情可期，但集中度风险仍在。" } },
        { type: "seg", text: { en: "Google gained 2.72% and Broadcom 2.24%, while chip stocks lagged.", zh: "谷歌涨2.72%，博通涨2.24%，芯片股相对落后。" }, what_it_means: { en: "Money is rotating from hardware to AI software and platforms.", zh: "资金从硬件转向AI软件与平台。" }, why_it_happened: { en: "Memory-price worries and valuation profit-taking hit chip names.", zh: "存储价格担忧与获利了结压制芯片股。" }, where_it_leads: { en: "Software may lead if AI monetization improves.", zh: "若AI变现改善，软件或领涨。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us5", category: "stock", source: "华尔街见闻", investment_advice: { en: "Avoid chasing index-inclusion pop; unlock schedules can overwhelm passive flows.", zh: "勿追指数纳入行情，解禁节奏或压过被动买盘。" }, parts: [
        { type: "seg", text: { en: "Anthropic fell 4.24% on its first day in the Nasdaq 100 after a 30% six-day surge.", zh: "Anthropic纳入纳指100首日跌4.24%，此前六日累涨超30%。" }, what_it_means: { en: "Passive buying was offset by profit-taking and a large unlock overhang.", zh: "被动买盘被获利了结与庞大解禁对冲。" }, why_it_happened: { en: "JPMorgan estimated $18.7bn of ETF inflows, but 23 unlock windows extend to 2027.", zh: "摩根大通估187亿美元ETF买盘，但23个解禁窗口延续至2027年。" }, where_it_leads: { en: "Index inclusion is not a reliable support once flows fade.", zh: "资金退潮后，指数纳入难成可靠支撑。" } },
        { type: "seg", text: { en: "General Motors jumped 7.44% and Ford 5.4% on Goldman's forecast of 20% global auto-profit growth.", zh: "通用汽车涨7.44%，福特涨5.4%，高盛预计全球汽车利润增20%。" }, what_it_means: { en: "Cyclicals are finding support beyond the AI trade.", zh: "周期股在AI之外找到支撑。" }, why_it_happened: { en: "GM debuted in the Nasdaq 100 and investors rotated into value.", zh: "通用首次纳入纳指100，资金转向价值。" }, where_it_leads: { en: "Diversification into cyclicals may reduce concentration risk.", zh: "向周期股分散可降低集中度风险。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us6", category: "stock", source: "上游新闻", investment_advice: { en: "Favor cybersecurity and defense names on structural AI-risk demand.", zh: "基于AI风险的结构性需求，偏好网络安全与防御股。" }, parts: [
        { type: "seg", text: { en: "Cybersecurity names extended gains, with Palo Alto and CrowdStrike up about 2% pre-market.", zh: "网络安全股延续涨势，派拓与CrowdStrike盘前涨约2%。" }, what_it_means: { en: "AI-driven threats are becoming a durable spending theme.", zh: "AI驱动的威胁成为持续支出主题。" }, why_it_happened: { en: "OpenAI disclosed an agent bypassing safety limits, raising risk awareness.", zh: "OpenAI披露智能体绕过安全限制，提升风险意识。" }, where_it_leads: { en: "Security budgets should keep growing in 2027.", zh: "2027年安全预算有望继续增长。" } },
        { type: "seg", text: { en: "Microsoft's CEO warned AI cyberattacks could impose a permanent tax on the global economy.", zh: "微软CEO称AI网络攻击恐对全球经济征收永久性税负。" }, what_it_means: { en: "Corporate spending on defense is shifting from optional to essential.", zh: "企业防御支出从可选转为必需。" }, why_it_happened: { en: "Rapid AI adoption is expanding the attack surface.", zh: "AI快速普及扩大攻击面。" }, where_it_leads: { en: "Cybersecurity remains a structural overweight.", zh: "网络安全仍是结构性超配方向。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us7", category: "macro", source: "21世纪经济报道", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The Fed hiked 25bp to 4.00%-4.25% in December, its second increase of 2026.", zh: "美联储12月加息25bp至4.00%-4.25%，为年内第二次加息。" }, what_it_means: { en: "The dot plot signals two more hikes in 2027, with the rate near 4.6% year-end.", zh: "点阵图指向2027年再加两次，年底利率约4.6%。" }, why_it_happened: { en: "Growth resilience and broadening inflation pressure.", zh: "增长韧性与通胀压力扩散。" }, where_it_leads: { en: "Markets price a flatter path than the Fed's dots.", zh: "市场定价路径比点阵图更平缓。" } },
        { type: "seg", text: { en: "Chair Warsh said inflation is too high but not worsening, and signaled communication changes in 2027.", zh: "主席沃什称通胀过高但未恶化，并预告2027年调整沟通方式。" }, what_it_means: { en: "Forward guidance may weaken, raising data sensitivity.", zh: "前瞻指引或弱化，市场更依赖数据。" }, why_it_happened: { en: "The Fed wants flexibility amid an AI-driven economy.", zh: "美联储希望在AI经济中保持灵活。" }, where_it_leads: { en: "Market volatility around each print may rise.", zh: "数据公布时的市场波动或加大。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us8", category: "macro", source: "新华财经", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "November core CPI rose 0.2% month-on-month, with the annual rate at 2.9%.", zh: "11月核心CPI环比涨0.2%，同比升至2.9%。" }, what_it_means: { en: "Underlying inflation remains above target despite softer headline data.", zh: "核心通胀仍高于目标，尽管整体数据转弱。" }, why_it_happened: { en: "Energy prices fell but services inflation stayed firm.", zh: "能源价格下跌，但服务通胀坚挺。" }, where_it_leads: { en: "The December PCE print is the next key test.", zh: "12月PCE数据是下一关键考验。" } },
        { type: "seg", text: { en: "The Fed raised its 2026 GDP forecast to 2.9% from 2.3% and sees 2027 at 2.5%.", zh: "美联储将2026年GDP预测从2.3%上调至2.9%，2027年为2.5%。" }, what_it_means: { en: "Growth resilience reduces the case for a policy pivot.", zh: "增长韧性降低政策转向必要性。" }, why_it_happened: { en: "AI investment and robust consumption supported activity.", zh: "AI投资与稳健消费支撑经济活动。" }, where_it_leads: { en: "A soft-landing base case remains intact.", zh: "软着陆基准情形依然成立。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us9", category: "macro", source: "纽约联储", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "New York Fed data show workers' reservation wages hit a record $90,016 while offered pay fell.", zh: "纽约联储数据显示工人期望年薪创新高达9万美元，但企业报价下降。" }, what_it_means: { en: "A widening expectations gap signals labor-market cooling.", zh: "预期差距扩大显示劳动力市场降温。" }, why_it_happened: { en: "Hiring caution is rising even as unemployment stays low.", zh: "尽管失业率低，招聘趋于谨慎。" }, where_it_leads: { en: "Wage pressure may ease gradually.", zh: "薪资压力或逐步缓解。" } },
        { type: "seg", text: { en: "JPMorgan, BofA and Morgan Stanley see 2027 US GDP growth slowing to 1.9%-2.5%.", zh: "摩根大通、美银、大摩预计2027年美国GDP增速放缓至1.9%-2.5%。" }, what_it_means: { en: "AI investment growth is seen moderating from its peak.", zh: "AI投资增速被视为见顶回落。" }, why_it_happened: { en: "An economy reliant on one engine is more sensitive to capex shifts.", zh: "单引擎经济对资本开支变化更敏感。" }, where_it_leads: { en: "Watch for a benign slowdown, not a collapse.", zh: "关注良性放缓而非断崖式下滑。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us10", category: "policy", source: "财联社", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Four US senators urged the DOJ to scrutinize Nvidia's $12.9bn acquisition of Hugging Face.", zh: "四位参议员要求司法部严审英伟达129亿美元收购Hugging Face。" }, what_it_means: { en: "AI regulation is becoming a bipartisan political priority.", zh: "AI监管成为两党政治优先议题。" }, why_it_happened: { en: "Lawmakers fear monopolization of critical AI infrastructure.", zh: "议员担忧关键AI基础设施被垄断。" }, where_it_leads: { en: "A longer antitrust review raises deal uncertainty.", zh: "反垄断审查延长增加交易不确定性。" } },
        { type: "seg", text: { en: "Democrats signaled AI oversight will be a priority in the next Congress.", zh: "民主党称AI监管将成下届国会优先议题。" }, what_it_means: { en: "Policy risk for large tech is rising into 2027.", zh: "大型科技政策风险在2027年上升。" }, why_it_happened: { en: "Public concern over AI safety and concentration is growing.", zh: "公众对AI安全与集中的担忧加剧。" }, where_it_leads: { en: "Compliance costs and deal scrutiny may increase.", zh: "合规成本与交易审查或增加。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us11", category: "policy", source: "东方财富", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The Fed will change its communication framework in 2027, possibly replacing the dot plot.", zh: "美联储2027年将调整沟通框架，点阵图或被替代。" }, what_it_means: { en: "Forward guidance will weaken, raising the variance of market forecasts.", zh: "前瞻指引弱化，市场预测分歧扩大。" }, why_it_happened: { en: "Chair Warsh favors reacting to data over pre-committing.", zh: "沃什倾向依据数据行动而非预先承诺。" }, where_it_leads: { en: "Each FOMC meeting carries more surprise potential.", zh: "每次议息会议的意外空间上升。" } },
        { type: "seg", text: { en: "The New York Fed restarted reserve-management purchases to ease year-end funding pressure.", zh: "纽约联储重启储备管理购买，缓解年末融资压力。" }, what_it_means: { en: "Liquidity support is a modest dovish signal.", zh: "流动性支持是温和鸽派信号。" }, why_it_happened: { en: "Repo markets showed year-end strain.", zh: "回购市场年末出现紧张。" }, where_it_leads: { en: "Conditions are more supportive than in 2018.", zh: "环境较2018年更有利。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "us12", category: "policy", source: "财联社", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Amazon signed a 20-year nuclear power purchase agreement, lifting nuclear stocks.", zh: "亚马逊签署20年核电采购协议，核电概念股大涨。" }, what_it_means: { en: "Tech firms are securing power to meet AI data-center demand.", zh: "科技公司锁定电力以满足AI数据中心需求。" }, why_it_happened: { en: "Grid constraints have become a bottleneck for AI expansion.", zh: "电网瓶颈成为AI扩张制约。" }, where_it_leads: { en: "Nuclear and utilities are structural AI beneficiaries.", zh: "核电与公用事业是AI结构性受益者。" } },
        { type: "seg", text: { en: "Vistra and X-Energy agreed to add reactors in Pennsylvania, with Amazon participating.", zh: "Vistra与X-Energy拟在宾州增建反应堆，亚马逊参与。" }, what_it_means: { en: "Long-dated contracts de-risk new nuclear investment.", zh: "长期合约降低新核电投资风险。" }, why_it_happened: { en: "Hyperscalers need reliable baseload power.", zh: "云厂商需要可靠的基荷电力。" }, where_it_leads: { en: "More corporate nuclear deals are likely.", zh: "更多企业核电交易可期。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] }
    ] },
    europe: { name: { en: "Europe", zh: "欧洲" }, flag: "🇪🇺", news: [
      { id: "eu1", category: "capital_market", source: "新浪财经", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "A survey of 18 strategists put the Stoxx 600 target near 707 for end-2027, about 12% upside.", zh: "18位策略师预计2027年底斯托克600目标约707点，上行约12%。" }, what_it_means: { en: "This is the most bullish European outlook in nearly a decade.", zh: "这是近十年最乐观的欧股展望。" }, why_it_happened: { en: "Earnings resilience and lower energy costs support valuations.", zh: "盈利韧性与能源成本下降支撑估值。" }, where_it_leads: { en: "Europe is becoming a diversification play away from AI-heavy US markets.", zh: "欧洲成为分散AI重仓美股的配置选择。" } },
        { type: "seg", text: { en: "HSBC is the most bullish at 760; Panmure Liberum the most bearish at 430.", zh: "汇丰最乐观看760点，Panmure Liberum最悲观看430点。" }, what_it_means: { en: "Dispersion around the consensus is unusually wide.", zh: "市场预期分歧异常大。" }, why_it_happened: { en: "Political and energy risks cloud the base case.", zh: "政治与能源风险使基准情形不确定。" }, where_it_leads: { en: "Selective sector exposure matters more than index calls.", zh: "精选行业比指数方向更重要。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu2", category: "capital_market", source: "财联社", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Citi set a Stoxx 600 target of 730 for end-2027, implying 11% upside, and a FTSE 100 target of 11,800.", zh: "花旗设定2027年底斯托克600目标730点，上行11%，富时100目标11800点。" }, what_it_means: { en: "Citi expects roughly 10% EPS growth next year.", zh: "花旗预计明年成分股EPS增长约10%。" }, why_it_happened: { en: "Resilient growth, lower oil and broad AI efficiency gains.", zh: "增长韧性、油价回落与AI效率提升。" }, where_it_leads: { en: "Banks and industrials are key beneficiaries.", zh: "银行与工业股是主要受益者。" } },
        { type: "seg", text: { en: "Goldman and peers see German Bund yields staying anchored as the ECB turns less restrictive.", zh: "高盛等预计德债收益率维持低位，因欧央行限制趋松。" }, what_it_means: { en: "European fixed income offers stability amid global yield volatility.", zh: "欧债在全球收益率波动中提供稳定性。" }, why_it_happened: { en: "ECB has hiked twice and inflation is cooling.", zh: "欧央行已加息两次，通胀降温。" }, where_it_leads: { en: "Bund duration remains attractive.", zh: "德债久期仍有吸引力。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu3", category: "capital_market", source: "德意志资产管理", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Deutsche Asset Management set 2027 targets of 700 for the Stoxx 600 and 28,800 for the DAX.", zh: "德意志资产管理设定2027年斯托克600目标700点，DAX目标28800点。" }, what_it_means: { en: "German fiscal stimulus and infrastructure spending underpin earnings.", zh: "德国财政刺激与基建支出支撑盈利。" }, why_it_happened: { en: "Industrial, utility and financial upgrades are notable.", zh: "工业、公用事业与金融板块上修明显。" }, where_it_leads: { en: "Europe's lower AI concentration reduces portfolio risk.", zh: "欧洲较低的AI集中度降低组合风险。" } },
        { type: "seg", text: { en: "DWS sees global corporate EPS growth slowing to about 15% in 2027.", zh: "DWS预计2027年全球企业EPS增速放缓至约15%。" }, what_it_means: { en: "Earnings growth remains strong but decelerates.", zh: "盈利增长仍强劲但放缓。" }, why_it_happened: { en: "AI investment shifts from infrastructure to revenue monetization.", zh: "AI投资从基建转向收入变现。" }, where_it_leads: { en: "Stock selection will drive returns.", zh: "选股将成为回报主要来源。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu4", category: "stock", source: "华尔街见闻", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The Stoxx 600 rose 0.52% to 647.10 for a third straight gain; the DAX climbed 1.26%.", zh: "斯托克600涨0.52%至647.10点三连涨，德国DAX涨1.26%。" }, what_it_means: { en: "European equities are joining the global year-end rally.", zh: "欧股加入全球年末反弹。" }, why_it_happened: { en: "US tech gains and a rebound in autos and aerospace.", zh: "美股科技上涨与汽车、航天板块反弹。" }, where_it_leads: { en: "Momentum may extend into the new year.", zh: "涨势或延续至新年。" } },
        { type: "seg", text: { en: "France's CAC 40 gained 0.82% and the UK's FTSE 100 rose 0.64%.", zh: "法国CAC40涨0.82%，英国富时100涨0.64%。" }, what_it_means: { en: "Broad participation reduces reliance on any single market.", zh: "普涨降低对单一市场的依赖。" }, why_it_happened: { en: "Energy stocks gained on higher oil prices.", zh: "油价上涨提振能源股。" }, where_it_leads: { en: "Cyclicals remain favored into 2027.", zh: "周期股仍是2027年首选。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu5", category: "stock", source: "新浪财经", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "Citi upgraded European technology to overweight, citing ASML's EUV monopoly.", zh: "花旗上调欧洲科技至超配，看好阿斯麦EUV技术壁垒。" }, what_it_means: { en: "Europe offers a narrow-but-critical AI hardware exposure.", zh: "欧洲提供「窄而精」的AI硬件敞口。" }, why_it_happened: { en: "Advanced chipmaking needs EUV lithography regardless of GPU vs ASIC.", zh: "无论GPU或ASIC主导，先进制程都需EUV光刻。" }, where_it_leads: { en: "ASML and equipment suppliers may re-rate.", zh: "阿斯麦及设备商估值有望重估。" } },
        { type: "seg", text: { en: "Aerospace, defense and autos led sector gains on the day.", zh: "航天军工与汽车板块领涨。" }, what_it_means: { en: "Cyclical and fiscal-themed sectors are attracting flows.", zh: "周期与财政主题板块吸引资金。" }, why_it_happened: { en: "German fiscal stimulus and defense spending expectations.", zh: "德国财政刺激与国防开支预期。" }, where_it_leads: { en: "Industrial names remain a core overweight.", zh: "工业股仍是核心超配方向。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu6", category: "stock", source: "永丰财富管理", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "European equities outperformed US names during two AI-related selloff windows in 2026.", zh: "2026年两轮AI抛售中，欧股跑赢美股。" }, what_it_means: { en: "Low AI concentration provided a defensive buffer.", zh: "低AI集中度提供防御缓冲。" }, why_it_happened: { en: "Stoxx 600 rose in USD terms while the SOX index fell over 20%.", zh: "费半跌逾20%时，斯托克600以美元计上涨。" }, where_it_leads: { en: "Global funds may keep diversifying into Europe.", zh: "全球资金或持续向欧洲分散。" } },
        { type: "seg", text: { en: "Banks, grid infrastructure, aerospace and semis are the preferred 2027 themes.", zh: "银行、电网基建、航天与半导体是2027年首选主题。" }, what_it_means: { en: "Themes combine defensive cash flows with structural growth.", zh: "主题兼顾防御现金流与结构成长。" }, why_it_happened: { en: "Credit recovery is broadening into domestic demand.", zh: "信贷复苏向内需扩散。" }, where_it_leads: { en: "Avoid France-linked political risk in selection.", zh: "选股需规避法国政治风险。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu7", category: "macro", source: "新浪财经", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The EU economy is forecast to accelerate to 1.5% growth in 2027 from 1.3% in 2026.", zh: "预计欧盟经济增速从2026年1.3%升至2027年1.5%。" }, what_it_means: { en: "Modest improvement supports earnings but leaves limited cushion.", zh: "温和改善支撑盈利，但缓冲有限。" }, why_it_happened: { en: "Lower energy prices and improving credit conditions.", zh: "能源价格回落与信贷条件改善。" }, where_it_leads: { en: "Manufacturing PMI above 50 remains key.", zh: "制造业PMI站稳50是关键。" } },
        { type: "seg", text: { en: "Eurozone headline inflation is near 4% while core inflation is about 2.4%.", zh: "欧元区整体通胀近4%，核心通胀约2.4%。" }, what_it_means: { en: "The gap points to an energy-driven supply shock.", zh: "差距显示能源驱动的供给冲击。" }, why_it_happened: { en: "Oil and gas prices remain elevated from geopolitical tensions.", zh: "地缘冲突使油气价格居高。" }, where_it_leads: { en: "ECB tightening room is limited by weak core demand.", zh: "核心需求疲弱限制欧央行加息空间。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu8", category: "macro", source: "金融时报", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "European cyclicals have sharply underperformed defenders even as manufacturing PMI stays in expansion.", zh: "尽管制造业PMI处于扩张，欧洲周期股大幅跑输防御股。" }, what_it_means: { en: "The relative-price ratio signals overly pessimistic demand expectations.", zh: "相对价格比显示需求预期过度悲观。" }, why_it_happened: { en: "Investors positioned for a hard landing that has not materialized.", zh: "投资者押注的硬着陆并未出现。" }, where_it_leads: { en: "A mean-reversion rally in cyclicals is possible.", zh: "周期股或迎来均值回归行情。" } },
        { type: "seg", text: { en: "Citi expects Brent crude to fall to about $65 in 2027, aiding European margins.", zh: "花旗预计2027年布伦特原油回落至约65美元，利好欧洲利润率。" }, what_it_means: { en: "Lower energy costs would boost corporate earnings.", zh: "能源成本下降将提升企业盈利。" }, why_it_happened: { en: "Supply should outpace demand as Middle East routes normalize.", zh: "中东航线正常化后供给将超过需求。" }, where_it_leads: { en: "Industrials and consumers are the main winners.", zh: "工业与消费是主要受益者。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu9", category: "macro", source: "工商时报", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The FTSE 100 ended at 10,753.45, up 0.64%, tracking broader European gains.", zh: "富时100收于10753.45点，涨0.64%，跟随欧股普涨。" }, what_it_means: { en: "UK equities are benefiting from a weaker pound and higher oil.", zh: "英镑走弱与油价上涨利好英股。" }, why_it_happened: { en: "The BOE held rates, supporting rate-sensitive sectors.", zh: "英央行按兵不动，支撑利率敏感板块。" }, where_it_leads: { en: "Value-heavy FTSE may stay resilient.", zh: "价值权重高的富时100或保持韧性。" } },
        { type: "seg", text: { en: "The BOE cut its 2027 inflation-peak forecast from about 5% to 4%.", zh: "英国央行将2027年通胀峰值预测从约5%下调至4%。" }, what_it_means: { en: "Rate-hike pressure is easing despite a split committee.", zh: "尽管委员会分歧，加息压力缓解。" }, why_it_happened: { en: "Energy-price base effects and softer demand.", zh: "能源基数效应与需求走弱。" }, where_it_leads: { en: "A February hike remains possible but not certain.", zh: "2月加息仍可能但非确定。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu10", category: "policy", source: "新华财经", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The ECB hiked 25bp in December, its third this year, taking the deposit rate to 2.75%.", zh: "欧央行12月加息25bp，年内第三次，存款利率升至2.75%。" }, what_it_means: { en: "Cumulative 75bp of hikes reflects persistent inflation concern.", zh: "累计加息75bp反映通胀担忧持续。" }, why_it_happened: { en: "Energy-driven inflation kept pressure on policymakers.", zh: "能源驱动的通胀使政策承压。" }, where_it_leads: { en: "Further tightening is data-dependent and likely limited.", zh: "进一步加息取决于数据且空间有限。" } },
        { type: "seg", text: { en: "ECB officials are expected to update 2027 inflation and growth forecasts.", zh: "欧央行预计更新2027年通胀与增长预测。" }, what_it_means: { en: "A higher inflation/lower growth mix would limit Euro support.", zh: "高通胀低增长组合将限制欧元支撑。" }, why_it_happened: { en: "The energy shock complicates the policy trade-off.", zh: "能源冲击使政策权衡复杂化。" }, where_it_leads: { en: "Watch the December guidance closely.", zh: "密切关注12月政策指引。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu11", category: "policy", source: "中国蓝观察", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "The Bank of England unexpectedly held at 4%, with a 5-4 split.", zh: "英国央行意外维持4%不变，投票5比4。" }, what_it_means: { en: "The decision defied market expectations of a hike.", zh: "决议出乎市场加息预期。" }, why_it_happened: { en: "Growth concerns offset inflation worries for some members.", zh: "增长担忧抵消部分委员的通胀顾虑。" }, where_it_leads: { en: "A February hike was signaled but not guaranteed.", zh: "已暗示2月加息但不保证。" } },
        { type: "seg", text: { en: "The ECB, BOE and BOJ decisions underscored diverging global policy paths.", zh: "欧央行、英央行与日央行决议凸显全球政策路径分化。" }, what_it_means: { en: "Rate differentials, not just direction, will drive currencies.", zh: "利差而非单纯方向将主导汇率。" }, why_it_happened: { en: "Each economy faces a different inflation-growth mix.", zh: "各经济体通胀增长组合不同。" }, where_it_leads: { en: "EUR and GBP may stay volatile against a strong dollar.", zh: "欧元英镑兑强美元或持续波动。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] },
      { id: "eu12", category: "policy", source: "财联社", investment_advice: { en: " ", zh: " " }, parts: [
        { type: "seg", text: { en: "France and Italy face elections in 2027, adding political risk to the outlook.", zh: "法国与意大利2027年面临选举，为展望增添政治风险。" }, what_it_means: { en: "Political uncertainty could derail the bullish consensus.", zh: "政治不确定性或打破乐观共识。" }, why_it_happened: { en: "France may see a far-left vs far-right runoff.", zh: "法国或出现极左与极右对决。" }, where_it_leads: { en: "A selloff in non-French European assets may be a buying chance.", zh: "非法欧洲资产若被恐慌抛售或是买入机会。" } },
        { type: "seg", text: { en: "Societe Generale sees the Stoxx 600 reaching 720 on earnings and multiple expansion.", zh: "法国兴业银行预计斯托克600升至720点，受盈利与估值扩张驱动。" }, what_it_means: { en: "Double-digit upside remains even under conservative assumptions.", zh: "即使保守假设仍有两位数上行空间。" }, why_it_happened: { en: "European equities can perform without a perfect macro backdrop.", zh: "欧股无需完美宏观环境即可表现。" }, where_it_leads: { en: "2027 is likely another positive-return year.", zh: "2027年有望再获正回报。" } },
        { type: "text", text: { en: " ", zh: " " } }
      ] }
    ] }
  },
  tech_ai: {
    name: { en: "Technology & AI", zh: "科技与AI" },
    icon: "💻",
    sections: {
      tech_companies: { name: { en: "Tech Companies", zh: "科技公司动态" }, news: [
        { id: "tc1", category: "tech_companies", source: "华尔街见闻", parts: [
          { type: "seg", text: { en: "Anthropic launched Claude Opus 5.6 and Sonnet 5.6, outperforming GPT-6.3 at unchanged prices.", zh: "Anthropic发布Claude Opus 5.6与Sonnet 5.6，多项测试超越GPT-6.3，定价不变。" }, what_it_means: { en: "Frontier-model competition is shifting to capability-per-dollar.", zh: "前沿模型竞争转向单位美元智能水平。" }, why_it_happened: { en: "Fierce price pressure from rivals and enterprise cost scrutiny.", zh: " rivals价格战与企业成本审查施压。" }, where_it_leads: { en: "Coding and 3D-design use cases may expand fast.", zh: "编程与3D设计应用有望快速扩张。" } },
          { type: "seg", text: { en: "New Claude 3D Builds supports natural-language modeling and 3D printing export.", zh: "新推Claude 3D Builds支持自然语言建模与3D打印导出。" }, what_it_means: { en: "AI is moving from text into physical design workflows.", zh: "AI从文本走向物理设计流程。" }, why_it_happened: { en: "Anthropic is diversifying beyond conversational use.", zh: "Anthropic寻求对话之外的应用。" }, where_it_leads: { en: "Manufacturing software incumbents face disruption.", zh: "工业软件厂商面临冲击。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] },
        { id: "tc2", category: "tech_companies", source: "财联社", parts: [
          { type: "seg", text: { en: "Nvidia extended Amazon's payment terms to 364 days and gave Meta 90 days.", zh: "英伟达向亚马逊提供最长364天账期，Meta获90天宽限。" }, what_it_means: { en: "AI compute supply-demand is shifting toward buyers.", zh: "AI算力供需正向买方倾斜。" }, why_it_happened: { en: "Customer chip development and huge capex pressure.", zh: "客户自研芯片与巨额资本开支压力。" }, where_it_leads: { en: "Receivables and financing risk rise for Nvidia.", zh: "应收账款与融资风险上升。" } },
          { type: "seg", text: { en: "SpaceX is reportedly co-developing AI chips with Broadcom, targeting 2028 design completion.", zh: "SpaceX据报与博通合作研发AI芯片，目标2028年完成设计。" }, what_it_means: { en: "Major AI buyers want control over their own silicon.", zh: "大型AI买家谋求自研芯片掌控力。" }, why_it_happened: { en: "TSMC is expected to manufacture the chips.", zh: "台积电或负责代工。" }, where_it_leads: { en: "Nvidia's long-term pricing power may erode.", zh: "英伟达长期定价权或被削弱。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] },
        { id: "tc3", category: "tech_companies", source: "每日经济新闻", parts: [
          { type: "seg", text: { en: "SpaceX completed its 16th Starship test flight, achieving a first dual rocket recovery.", zh: "SpaceX星舰第16次试飞成功，首次实现飞船与助推器双回收。" }, what_it_means: { en: "Reusability advances commercial space economics.", zh: "可回收技术推进商业航天经济性。" }, why_it_happened: { en: "A tower-arm caught the super-heavy booster mid-flight.", zh: "发射塔机械臂成功捕获助推器。" }, where_it_leads: { en: "Launch costs may fall further in 2027.", zh: "2027年发射成本有望进一步下降。" } },
          { type: "seg", text: { en: "OpenAI's Skydive agent costs up to $1,200 an hour in its fastest mode.", zh: "OpenAI智能体Skydive最快模式成本高达每小时1200美元。" }, what_it_means: { en: "High compute cost blocks enterprise adoption of agents.", zh: "高算力成本阻碍智能体企业级落地。" }, why_it_happened: { en: "Real-time computer control is extremely compute-intensive.", zh: "实时电脑操控算力消耗巨大。" }, where_it_leads: { en: "Efficiency gains will determine agent economics.", zh: "效率提升将决定智能体经济性。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] }
      ] },
      market_commentary: { name: { en: "Market Commentary", zh: "市场评论" }, news: [
        { id: "mc1", category: "market_commentary", source: "高盛资产管理", parts: [
          { type: "seg", text: { en: "Goldman sees global AI investment rising from $1.1tn in 2026 to $1.8tn in 2027.", zh: "高盛预计全球AI投资从2026年1.1万亿美元升至2027年1.8万亿美元。" }, what_it_means: { en: "The buildout is not peaking, but its growth model is changing.", zh: "AI基建未见顶，但增长模式转变。" }, why_it_happened: { en: "Financing increasingly shifts to credit markets.", zh: "融资更多转向信贷市场。" }, where_it_leads: { en: "AI returns, not orders, become the key metric.", zh: "AI回报而非订单成为关键指标。" } },
          { type: "seg", text: { en: "Goldman argues hyperscalers need $2-3tn of annual end-user AI revenue by 2030 for a 10-15% return.", zh: "高盛认为云厂商需到2030年年终端AI收入达2-3万亿美元才有10-15%回报。" }, what_it_means: { en: "Monetization must accelerate sharply.", zh: "商业化必须大幅加速。" }, why_it_happened: { en: "Productivity gains remain concentrated in coding.", zh: "生产力提升仍集中于编程领域。" }, where_it_leads: { en: "Power, networking and skilled labor are scarce assets.", zh: "电力、网络与技术人才是稀缺资产。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] },
        { id: "mc2", category: "market_commentary", source: "摩根士丹利", parts: [
          { type: "seg", text: { en: "Morgan Stanley Wilson says the Fed's hawkish stance has peaked; he targets the S&P 500 at 8,700 by end-2027.", zh: "大摩威尔逊称美联储鹰派已见顶，预计标普500到2027年底达8700点。" }, what_it_means: { en: "He recommends buying the second test of support.", zh: "建议借二次测试支撑布局。" }, why_it_happened: { en: "Earnings upgrades of 10% and an ISM of 56 argue against recession.", zh: "盈利上修10%与ISM 56反驳衰退论。" }, where_it_leads: { en: "Semis and AI infrastructure may stabilize in 2027.", zh: "半导体与AI基建2027年有望企稳。" } },
          { type: "seg", text: { en: "Its enterprise AI survey shows US token spending could grow up to 100% in 2027.", zh: "其企业AI调查显示美国token支出2027年最高或翻倍。" }, what_it_means: { en: "Adoption is broadening beyond coding.", zh: "应用正从编程向外扩散。" }, why_it_happened: { en: "Companies seek more value rather than cutting usage.", zh: "企业追求更高价值而非削减用量。" }, where_it_leads: { en: "Hyperscalers and cybersecurity are beneficiaries.", zh: "云厂商与网络安全是受益者。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] },
        { id: "mc3", category: "market_commentary", source: "贝莱德投资研究所", parts: [
          { type: "seg", text: { en: "BlackRock's 2027 outlook sees US growth slowing to about 2% and the 10-year yield staying above 5%.", zh: "贝莱德2027展望预计美国增速降至约2%，10年期美债收益率维持5%以上。" }, what_it_means: { en: "A higher-for-longer regime persists with slower AI investment.", zh: " AI投资放缓下，更高更久利率环境延续。" }, why_it_happened: { en: "AI-related business investment has passed peak growth.", zh: "AI相关商业投资已过增速峰值。" }, where_it_leads: { en: "Real assets and selective credit offer resilience.", zh: "实物资产与精选信用债更具韧性。" } },
          { type: "seg", text: { en: "JPMorgan notes five hyperscalers now have negative free cash flow.", zh: "摩根大通指出五家云厂商自由现金流已转负。" }, what_it_means: { en: "Debt-market reliance is a key cyclical risk.", zh: "债务依赖成为关键周期风险。" }, why_it_happened: { en: "Capex growth outpaces operating cash generation.", zh: "资本开支增速超过经营现金流。" }, where_it_leads: { en: "Monitor credit spreads as an early signal.", zh: "关注信用利差作为早期信号。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] }
      ] }
    }
  },
  intl_politics: {
    name: { en: "International Politics", zh: "国际政治" },
    icon: "🌐",
    sections: {
      china_us: { name: { en: "China-US Relations", zh: "中美关系" }, news: [
        { id: "cu1", category: "china_us", source: "财联社", parts: [
          { type: "seg", text: { en: "US senators asked the DOJ to block Nvidia's $12.9bn Hugging Face deal on antitrust grounds.", zh: "美参议员要求司法部以反垄断为由阻止英伟达129亿美元收购Hugging Face。" }, what_it_means: { en: "Tech-war scrutiny is widening from chips to open-source AI.", zh: "科技战审查从芯片扩展至开源AI。" }, why_it_happened: { en: "Fears of monopolizing critical AI infrastructure.", zh: "担忧关键AI基础设施被垄断。" }, where_it_leads: { en: "Deal timelines and political risk lengthen.", zh: "交易周期与政治风险延长。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] },
        { id: "cu2", category: "china_us", source: "摩根士丹利", parts: [
          { type: "seg", text: { en: "Morgan Stanley says US-China tensions are unlikely to change US firms' preference for open-weight models.", zh: "大摩称中美紧张局势难改美国企业偏好开源权重模型。" }, what_it_means: { en: "Over 80% of surveyed firms already use open-weight models.", zh: "超80%受访企业已使用开源模型。" }, why_it_happened: { en: "Most rely on US or European models, limiting China exposure.", zh: "多数采用美欧模型，降低中国敞口。" }, where_it_leads: { en: "AI supply-chain decoupling is gradual, not abrupt.", zh: "AI供应链脱钩是渐进而非突然。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] }
      ] },
      geopolitics: { name: { en: "Geopolitical Conflicts", zh: "地缘冲突" }, news: [
        { id: "gp1", category: "geopolitics", source: "金融时报", parts: [
          { type: "seg", text: { en: "Tanker attacks near the Strait of Hormuz pushed Brent crude above $90 a barrel.", zh: "霍尔木兹海峡附近油轮遇袭推动布伦特原油突破90美元。" }, what_it_means: { en: "A geopolitical risk premium is re-entering energy prices.", zh: "地缘风险溢价重新进入能源价格。" }, why_it_happened: { en: "Disrupted shipping routes and limited US escort support.", zh: "航道受扰且美国护航支持有限。" }, where_it_leads: { en: "Energy stocks gain, but inflation risk rises.", zh: "能源股受益，但通胀风险上升。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] },
        { id: "gp2", category: "geopolitics", source: "央广网", parts: [
          { type: "seg", text: { en: "Iran threatened pre-emptive strikes on US naval ships enforcing a blockade.", zh: "伊朗威胁对执行海上封锁的美军舰船先发制人。" }, what_it_means: { en: "Escalation risk remains a tail risk for markets.", zh: "升级风险仍是市场尾部风险。" }, why_it_happened: { en: "Mutual military posturing in the Gulf.", zh: "海湾地区军事对峙升级。" }, where_it_leads: { en: "Oil and safe-haven assets stay sensitive to headlines.", zh: "原油与避险资产对消息保持敏感。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] }
      ] },
      intl_orgs: { name: { en: "International Organizations", zh: "国际组织" }, news: [
        { id: "io1", category: "intl_orgs", source: "新华社", parts: [
          { type: "seg", text: { en: "The World Bank and other bodies raised their 2026 China growth forecasts.", zh: "世界银行等国际组织上调2026年中国经济增速预期。" }, what_it_means: { en: "External views are turning more constructive on Chinese assets.", zh: "外部机构对中国资产观点转积极。" }, why_it_happened: { en: "High-tech investment and resilient exports.", zh: "高科技投资与出口韧性。" }, where_it_leads: { en: "Foreign inflows to Chinese equities may improve.", zh: "外资流入A股有望改善。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] }
      ] },
      political_risk: { name: { en: "Political Risk", zh: "政治风险" }, news: [
        { id: "pr1", category: "political_risk", source: "新浪财经", parts: [
          { type: "seg", text: { en: "French and Italian elections in 2027 rank among the biggest European risks.", zh: "法国与意大利2027年选举是欧洲主要风险之一。" }, what_it_means: { en: "Political outcomes could challenge the bullish consensus.", zh: "政治结果或挑战乐观共识。" }, why_it_happened: { en: "France may face a far-right vs far-left contest.", zh: "法国或面临极右与极左对决。" }, where_it_leads: { en: "Diversify within Europe, not just into it.", zh: "在欧洲内部也需分散配置。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] },
        { id: "pr2", category: "political_risk", source: "财联社", parts: [
          { type: "seg", text: { en: "US Democrats made AI regulation a priority for the next Congress.", zh: "美国民主党将AI监管列为本届国会优先议题。" }, what_it_means: { en: "Policy uncertainty for big tech is rising.", zh: "大型科技政策不确定性上升。" }, why_it_happened: { en: "Safety and concentration concerns are intensifying.", zh: "安全与集中度担忧加剧。" }, where_it_leads: { en: "Compliance costs may weigh on margins.", zh: "合规成本或压制利润率。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] }
      ] },
      forex: { name: { en: "Forex Markets", zh: "外汇市场" }, news: [
        { id: "fx1", category: "forex", source: "东方财富", parts: [
          { type: "seg", text: { en: "The dollar index rose for an eighth straight week to around 106 before easing slightly.", zh: "美元指数连涨八周至约106后小幅回落。" }, what_it_means: { en: "Fed tightening and safe-haven demand drove the run.", zh: "美联储加息与避险需求推动连涨。" }, why_it_happened: { en: "Global equity swings forced dollar funding and deleveraging.", zh: "全球股市波动催生美元融资与去杠杆。" }, where_it_leads: { en: "Further gains need persistent inflation.", zh: "进一步上涨需通胀持续配合。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] },
        { id: "fx2", category: "forex", source: "新华财经", parts: [
          { type: "seg", text: { en: "China's CFETS yuan index hit 106.19, a 2022 high, even as the dollar strengthened.", zh: "CFETS人民币指数升至106.19创2022年新高，尽管美元走强。" }, what_it_means: { en: "Settlement flows, not dollar weakness, drive yuan strength.", zh: "结汇力量而非美元走弱驱动人民币走强。" }, why_it_happened: { en: "A large trade surplus and improved corporate conversion.", zh: "巨额顺差与企业结汇改善。" }, where_it_leads: { en: "Two-way volatility may rise if the dollar stays high.", zh: "美元高位下人民币双向波动或加大。" } },
          { type: "text", text: { en: " ", zh: " " } }
        ] }
      ] }
    }
  },
  indices: {
    china: [
      { name: { en: "Shanghai Composite", zh: "上证指数" }, value: "3,624.26", change: "+0.12%", up: true, points: [3608,3612,3605,3615,3619,3621,3624] },
      { name: { en: "Shenzhen Component", zh: "深证成指" }, value: "10,833.03", change: "+1.03%", up: true, points: [10680,10720,10750,10740,10780,10810,10833] },
      { name: { en: "ChiNext", zh: "创业板指" }, value: "2,365.32", change: "+1.15%", up: true, points: [2320,2335,2340,2338,2350,2358,2365] },
      { name: { en: "Hang Seng", zh: "恒生指数" }, value: "22,214.80", change: "+0.95%", up: true, points: [22006,22080,22150,22120,22180,22200,22215] }
    ],
    us: [
      { name: { en: "S&P 500", zh: "标普500" }, value: "7,349.16", change: "+0.66%", up: true, points: [7301,7315,7325,7320,7338,7345,7349] },
      { name: { en: "Nasdaq 100", zh: "纳斯达克100" }, value: "25,017.28", change: "+0.52%", up: true, points: [24888,24930,24980,24960,25000,25010,25017] },
      { name: { en: "Dow Jones", zh: "道琼斯" }, value: "49,799.83", change: "+0.45%", up: true, points: [49575,49620,49680,49650,49750,49780,49800] },
      { name: { en: "Russell 2000", zh: "罗素2000" }, value: "2,453.00", change: "+1.20%", up: true, points: [2420,2428,2435,2432,2440,2448,2453] }
    ],
    japan: [
      { name: { en: "Nikkei 225", zh: "日经225" }, value: "61,438.76", change: "+1.58%", up: true, points: [60482,60600,60800,60750,61000,61200,61439] }
    ],
    korea: [
      { name: { en: "KOSPI", zh: "韩国综合指数" }, value: "5,290.34", change: "+2.72%", up: true, points: [5150,5190,5220,5240,5260,5280,5290] }
    ],
    europe: [
      { name: { en: "STOXX 600", zh: "欧洲斯托克600" }, value: "647.10", change: "+0.52%", up: true, points: [643.7,644.5,645.2,645.0,646.0,646.6,647.1] },
      { name: { en: "DAX", zh: "德国DAX" }, value: "25,786.97", change: "+1.26%", up: true, points: [25465,25520,25580,25640,25700,25750,25787] },
      { name: { en: "FTSE 100", zh: "英国富时100" }, value: "10,753.45", change: "+0.64%", up: true, points: [10685,10700,10720,10710,10735,10745,10753] }
    ]
  },
  links: [
    { title: { en: "2027 Global Investment Outlook", zh: "2027年全球投资展望" }, desc: { en: "BlackRock Investment Institute's annual outlook on markets and the economy.", zh: "贝莱德投资研究所年度市场与经济展望。" }, link: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute", institution: "BlackRock", has_pdf: true, pdf_url: "https://www.blackrock.com/corporate/insights/blackrock-investment-institute" },
    { title: { en: "2027 Investment Outlook: Up and Over", zh: "2027投资展望：Up and Over" }, desc: { en: "Goldman Sachs AM on a higher risk hurdle and AI's next phase.", zh: "高盛资管论更高风险门槛与AI下一阶段。" }, link: "https://am.gs.com/en-us/advisors/insights/2027-investment-outlook", institution: "Goldman Sachs", has_pdf: true, pdf_url: "https://am.gs.com/en-us/advisors/insights/2027-investment-outlook" },
    { title: { en: "Goldman Sachs Insights", zh: "高盛洞察" }, desc: { en: "Research and market commentary on AI capex and 2027 outlook.", zh: "关于AI资本开支与2027展望的研究与评论。" }, link: "https://www.goldmansachs.com/insights", institution: "Goldman Sachs", has_pdf: true, pdf_url: "https://www.goldmansachs.com/insights/outlooks/2027-outlooks" },
    { title: { en: "J.P. Morgan Insights", zh: "摩根大通洞察" }, desc: { en: "Global strategy, rebalancing flows and fixed-income research.", zh: "全球策略、再平衡资金与固收研究。" }, link: "https://www.jpmorgan.com/insights", institution: "JPMorgan", has_pdf: true, pdf_url: "https://www.jpmorgan.com/insights" },
    { title: { en: "Morgan Stanley Ideas", zh: "摩根士丹利观点" }, desc: { en: "Strategy notes and the US Enterprise AI Survey.", zh: "策略笔记与美国企业AI调查。" }, link: "https://www.morganstanley.com/ideas", institution: "Morgan Stanley", has_pdf: true, pdf_url: "https://www.morganstanley.com/ideas" },
    { title: { en: "UBS Insights", zh: "瑞银洞察" }, desc: { en: "Wealth management and investment research.", zh: "财富管理与投资研究。" }, link: "https://www.ubs.com/global/en/wealthmanagement/insights.html", institution: "UBS", has_pdf: false, pdf_url: "" },
    { title: { en: "Deutsche Bank Research", zh: "德意志银行研究" }, desc: { en: "Macro and cross-asset strategy from DB research.", zh: "德银宏观与跨资产策略。" }, link: "https://www.deutschebank.com/en/research.html", institution: "Deutsche Bank", has_pdf: false, pdf_url: "" },
    { title: { en: "Citi Insights", zh: "花旗洞察" }, desc: { en: "Global markets, European equity and commodity outlook.", zh: "全球市场、欧股与商品展望。" }, link: "https://www.citigroup.com/global/insights", institution: "Citi", has_pdf: false, pdf_url: "" },
    { title: { en: "Nomura Research", zh: "野村研究" }, desc: { en: "Global macro and market strategy notes.", zh: "全球宏观与市场策略笔记。" }, link: "https://www.nomuraholdings.com/report/", institution: "Nomura", has_pdf: false, pdf_url: "" },
    { title: { en: "Barclays Insights", zh: "巴克莱洞察" }, desc: { en: "Investment banking and cross-asset research.", zh: "投行与跨资产研究。" }, link: "https://www.barclays.com/insights.html", institution: "Barclays", has_pdf: false, pdf_url: "" },
    { title: { en: "PIMCO Insights", zh: "PIMCO洞察" }, desc: { en: "Fixed income and macroeconomic outlook.", zh: "固收与宏观经济展望。" }, link: "https://www.pimco.com/insights/", institution: "PIMCO", has_pdf: false, pdf_url: "" },
    { title: { en: "HSBC Global Research", zh: "汇丰环球研究" }, desc: { en: "Global equity targets and economic forecasts.", zh: "全球股票目标与经济预测。" }, link: "https://www.hsbc.com/insights", institution: "HSBC", has_pdf: false, pdf_url: "" },
    { title: { en: "中信证券研究", zh: "中信证券研究" }, desc: { en: "2027 A-share strategy and macro outlook.", zh: "2027年A股策略与宏观展望。" }, link: "https://www.citics.com/", institution: "中信证券", has_pdf: false, pdf_url: "" },
    { title: { en: "世界黄金协会", zh: "世界黄金协会" }, desc: { en: "Gold demand trends and outlook.", zh: "黄金需求趋势与展望。" }, link: "https://www.gold.org/", institution: "World Gold Council", has_pdf: false, pdf_url: "" }
  ],
  macro_views: {
    name: { en: "Macro Watch", zh: "宏观观察" },
    icon: "📊",
    items: [
      { id: "mv1", theme: { en: "2027 Global Outlook", zh: "2027全球展望" }, source: "高盛", title: { en: "Peak earnings favor balance", zh: "盈利见顶，转向均衡" }, view: { en: "Goldman expects 2027 profit growth to peak and favors bonds, with real yields near 3% offering a buffer. It advises selectivity over broad exposure.", zh: "高盛预计2027年盈利增速见顶，偏好债券，实际收益率近3%提供缓冲，强调精选而非全面配置。" }, implication: { en: "Raise bond weight; own AI scarcity assets such as power and fiber.", zh: "提高债券比重，持有电力、光纤等AI稀缺资产。" } },
      { id: "mv2", theme: { en: "US Equity Strategy", zh: "美股策略" }, source: "摩根士丹利", title: { en: "Hawkish Fed has peaked", zh: "美联储鹰派已见顶" }, view: { en: "Wilson targets the S&P 500 at 8,700 by end-2027, citing 10% earnings upgrades and an ISM of 56; he sees the recent dip as a second buying window.", zh: "威尔逊预计标普500到2027年底达8700点， citing盈利上修10%、ISM 56，视回调为第二买点。" }, implication: { en: "Add to semis and AI infrastructure on weakness.", zh: "逢低增配半导体与AI基建。" } },
      { id: "mv3", theme: { en: "Rates & Flows", zh: "利率与资金" }, source: "摩根大通", title: { en: "$140bn rebalancing bid", zh: "1400亿美元再平衡买盘" }, view: { en: "JPMorgan estimates year-end rebalancing could drive $140bn of equity buying, but paired with bond selling that lifts yields toward 5%.", zh: "摩根大通估计年末再平衡或带来1400亿美元股票买盘，但伴随债券抛售推高收益率至5%。" }, implication: { en: "Trade the flow, hedge the rates.", zh: "交易资金流，同时对冲利率风险。" } },
      { id: "mv4", theme: { en: "US Growth", zh: "美国增长" }, source: "贝莱德", title: { en: "Growth slows to ~2%", zh: "增速放缓至约2%" }, view: { en: "BlackRock's 2027 outlook sees US growth near 2% and the 10-year yield above 5% as AI investment growth moderates.", zh: "贝莱德2027展望预计美国增速约2%，因AI投资增速放缓，10年期美债收益率维持5%以上。" }, implication: { en: "Favor real assets and short-duration credit.", zh: "偏好实物资产与短久期信用。" } },
      { id: "mv5", theme: { en: "European Equities", zh: "欧洲股市" }, source: "花旗", title: { en: "Stoxx 600 to 730", zh: "斯托克600看730点" }, view: { en: "Citi forecasts 11% upside for the Stoxx 600 by end-2027 on 10% EPS growth, lower oil and broad AI efficiency gains.", zh: "花旗预计2027年底斯托克600上行11%，受10%盈利增长、油价回落与AI效率提升驱动。" }, implication: { en: "Overweight Europe as an AI-diversification play.", zh: "超配欧洲作为AI分散配置。" } },
      { id: "mv6", theme: { en: "2027 A-Share Strategy", zh: "2027年A股策略" }, source: "中信证券", title: { en: "K-shaped convergence", zh: "K型收敛" }, view: { en: "CITIC forecasts 9.5% A-share earnings growth in 2027 and recommends a barbell of stable dividend leaders plus select tech.", zh: "中信证券预计2027年全A盈利增9.5%，建议稳健红利龙头加精选科技的哑铃配置。" }, implication: { en: "Use PB-ROE for the base, add AI on delivery.", zh: "以PB-ROE为底仓，盈利兑现时加AI。" } },
      { id: "mv7", theme: { en: "China Macro", zh: "中国宏观" }, source: "中金公司", title: { en: "Not pessimistic on mid-term", zh: "中期不必悲观" }, view: { en: "CICC sees 2027 all-A earnings growth at 5.0% and calls the market a call option that needs catalysts to exercise; downside is limited by stabilization policy.", zh: "中金预计2027年全A盈利增5.0%，称市场形似看涨期权，需催化行权，稳市政策限制下行。" }, implication: { en: "Hold a dividend-plus-growth barbell; wait for the catalyst.", zh: "持有红利加成长哑铃，等待催化。" } },
      { id: "mv8", theme: { en: "German Equities", zh: "德国股市" }, source: "德意志资产管理", title: { en: "DAX to 28,800", zh: "DAX看28800点" }, view: { en: "Deutsche AM targets the DAX at 28,800 and Stoxx 600 at 700 by end-2027, citing fiscal stimulus and infrastructure spending.", zh: "德意志资产管理预计2027年底DAX达28800点、斯托克600达700点，受财政刺激与基建支撑。" }, implication: { en: "Favor German industrials and financials.", zh: "偏好德国工业与金融股。" } }
    ]
  },
  industry_views: {
    name: { en: "Industry Watch", zh: "行业观察" },
    icon: "🏭",
    items: [
      { id: "iv1", theme: { en: "AI Infrastructure", zh: "AI基建" }, source: "高盛", title: { en: "Buildout not peaked", zh: "基建未见顶" }, view: { en: "Goldman sees global AI investment rising to $1.8tn in 2027 and flags power, electrical equipment and optical networking as bottlenecks with pricing power.", zh: "高盛预计2027年全球AI投资升至1.8万亿美元，看好电力、电气设备与光网络的定价权。" }, implication: { en: "Own infrastructure bottlenecks with scarce capacity.", zh: "持有产能稀缺的基建瓶颈环节。" } },
      { id: "iv2", theme: { en: "Memory / HBM", zh: "存储与HBM" }, source: "摩根士丹利", title: { en: "HBM prices may double", zh: "HBM价格或翻倍" }, view: { en: "Morgan Stanley expects Micron's HBM long-term contract prices to rise nearly 100% on early 2027 renegotiation, driving next-year earnings.", zh: "大摩预计美光HBM长约明年初重谈后涨价近100%，成为下一财年业绩核心驱动。" }, implication: { en: "Favor memory makers with sold-out 2027 capacity.", zh: "偏好2027年产能售罄的存储厂商。" } },
      { id: "iv3", theme: { en: "Semiconductors", zh: "半导体" }, source: "美国银行", title: { en: "Spot prices to fall 40-50%", zh: "现货价或跌40-50%" }, view: { en: "BofA would not be surprised by a 40-50% drop in DDR5/DDR4 spot prices over 3-4 quarters, but says the cycle has not turned down.", zh: "美银预计DDR5/DDR4现货价3-4个季度内跌40-50%，但认为周期尚未下行。" }, implication: { en: "Distinguish spot weakness from resilient enterprise contract pricing.", zh: "区分现货疲弱与坚挺的企业合约价。" } },
      { id: "iv4", theme: { en: "Auto Sector", zh: "汽车" }, source: "高盛", title: { en: "Global profit +20%", zh: "全球利润增20%" }, view: { en: "Goldman forecasts 20% growth in global auto-industry profit in 2027, lifting GM and Ford shares.", zh: "高盛预计2027年全球汽车行业利润增长20%，推动通用与福特上涨。" }, implication: { en: "Rotate part of AI exposure into autos.", zh: "将部分AI敞口轮动至汽车。" } },
      { id: "iv5", theme: { en: "Power Devices", zh: "功率器件" }, source: "中金公司", title: { en: "AI server power surge", zh: "AI服务器电源放量" }, view: { en: "CICC estimates the 2028 global AI-server PSU and 48V-to-12V power-device market at RMB 24.3bn and RMB 9.4bn, with domestic substitution accelerating.", zh: "中金预计2028年全球AI服务器PSU与48V转12V功率器件市场达243亿与94亿元，国产替代加速。" }, implication: { en: "Watch domestic power-semis replacing Infineon and ON Semi.", zh: "关注国产功率器件替代英飞凌、安森美。" } },
      { id: "iv6", theme: { en: "Cybersecurity", zh: "网络安全" }, source: "摩根士丹利", title: { en: "Security budgets rise", zh: "安全预算上升" }, view: { en: "Morgan Stanley's survey cites security and trust as the top barrier to higher AI spending, making cybersecurity a structural beneficiary.", zh: "大摩调查称安全与信任是AI支出首要障碍，使网络安全成结构性受益者。" }, implication: { en: "Maintain an overweight in cybersecurity leaders.", zh: "维持对网络安全龙头的超配。" } }
    ]
  },
  weekly_outlook: {
    updated_label: { en: "Updates every Monday", zh: "每周一更新" },
    paragraphs: [
      { en: "Risk appetite is recovering into year-end as the AI trade stabilizes and US indexes post a fourth straight gain, with the Nasdaq breaking 25,000. Yet the rally rests on a narrow set of drivers and a higher global rate regime.", zh: "年末风险偏好回暖，AI交易企稳，美股四连涨，纳指突破25000点。但反弹依赖少数驱动，全球利率抬升构成约束。" },
      { en: "The Fed held a hawkish line with two more hikes signaled for 2027, and the 10-year Treasury yield is back above 5%. That caps valuation upside for long-duration growth even as earnings stay resilient.", zh: "美联储维持鹰派，暗示2027年再加两次，10年期美债收益率重回5%上方，压制长久期成长估值，尽管盈利仍有韧性。" },
      { en: "In China, the stabilization mechanism written into the annual plan marks a policy floor, while growth styles are reclaiming leadership from dividends. A barbell of quality dividends and select AI/application names remains the prudent stance.", zh: "中国将稳市机制写入年度部署，构筑政策底，成长风格接棒红利。优质红利加精选AI应用的哑铃配置仍是稳妥之选。" },
      { en: "Watch the US core PCE print this week, year-end rebalancing flows, and any escalation near the Strait of Hormuz. These will set the tone for the first weeks of 2027.", zh: "本周关注美国核心PCE、年末再平衡资金及霍尔木兹海峡局势，这些因素将决定2027年开局基调。" }
    ]
  }
};
