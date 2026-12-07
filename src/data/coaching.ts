export interface ResumeCase {
  id: string;
  tabLabel: string;
  studentBg: string;
  targetRole: string;
  resultBadge: string;
  summary: string;
  beforeBullets: { text: string; issue: string }[];
  afterBullets: { tag: string; text: string; highlight: string }[];
  mentorTakeaway: string;
}

export interface CoachingStep {
  step: string;
  title: string;
  desc: string;
}

export interface OfferCard {
  id: string;
  eduTag: string;
  bgNote: string;
  role: string;
  city: string;
  salaryRange: string;
  quote: string;
  screenshotUrl?: string;
}

export interface ResumeHealthItem {
  id: string;
  title: string;
  deduct: number;
  fixTip: string;
}

export interface CoachingServicePillar {
  num: string;
  title: string;
  subtitle: string;
  deliverable: string;
  detail: string;
}

export interface PlanComparisonRow {
  feature: string;
  internPlan: string;
  fulltimePlan: string;
}

// 10 项 HR 简历初筛红线自检表（简历优化实验室互动打分器）
export const RESUME_HEALTH_CHECKS: ResumeHealthItem[] = [
  { id: 'rh-1', title: '简历超过 1 页纸，或用了花哨多栏彩色表格模板', deduct: 12, fixTip: '立刻改成单栏 1 页纸极简排版，防止大厂 ATS 招聘系统解析乱码。' },
  { id: 'rh-2', title: '用同一份“万金油简历”同时投递多个完全不同的岗位', deduct: 15, fixTip: '按目标岗位拆出专属版本，把与该岗 JD 最匹配的 5 个关键词放进首屏。' },
  { id: 'rh-3', title: '经历描述全是“负责/参与/协助日常工作”，几乎没有具体数字', deduct: 15, fixTip: '必须用 STAR 法则量化：写清基数、动作、转化提升比例或节省时间。' },
  { id: 'rh-4', title: '大段堆砌“吃苦耐劳、抗压能力强、学习能力好”等空泛自我评价', deduct: 8, fixTip: '直接删掉空话，把黄金版面留给能证明能力的项目和工具栈。' },
  { id: 'rh-5', title: '零实习或跨专业，但简历上没有任何自建作品集 / 行业拆解 Demo', deduct: 15, fixTip: '花 2 天做 1 份针对目标公司的竞品/店铺/素材拆解 Demo，回复率直接翻倍。' },
  { id: 'rh-6', title: '把发传单、餐饮兼职、无关社团杂活写满半页纸', deduct: 10, fixTip: '大幅压缩无关经历，只保留能体现拉新、转化、沟通或数据分析的片段。' },
  { id: 'rh-7', title: '直接投递 .docx Word 文档，没有导出标准 PDF 或文件名为“新建简历”', deduct: 7, fixTip: '务必导出 PDF，并规范命名为“姓名-应聘岗位-学校-可到岗时间.pdf”。' },
  { id: 'rh-8', title: '技能栏只写了“熟悉 Office”，没写目标岗核心工具（如透视表/Figma/SQL/Ad Library）', deduct: 8, fixTip: '按目标岗位 JD 精准罗列真实会用的业务工具，拉高 HR 搜索命中率。' },
  { id: 'rh-9', title: '在 Boss 直聘投递时直接发系统默认打招呼，没有任何定制开场白', deduct: 5, fixTip: '配 3 句话定制开场白（学历/可实习时长 + 1 条量化亮点 + 附作品集）。' },
  { id: 'rh-10', title: '未做时间倒序排列，或存在轻微排版错行、中英文标点混用', deduct: 5, fixTip: '细节决定专业度，投递前务必在手机端打开 PDF 检查一遍可读性。' },
];

export const RESUME_OPTIMIZATION_SOP = [
  {
    step: '01',
    title: '深度语音/文字挖经历',
    desc: '不套空洞模板！先 1v1 盘点你大学 4 年所有课程作业、社团、兼职、副业与零散实习，把被你忽略的商业闪光点全部挖出来。',
  },
  {
    step: '02',
    title: '精准对齐目标 JD 关键词',
    desc: '拆解 10 份目标岗位高薪 JD，把 HR 筛简历时眼睛最先扫到的行业术语（如 CTR/ROAS/GMV/建联率/SPIN/SQL）自然植入经历。',
  },
  {
    step: '03',
    title: 'STAR 法则逐字量化重构',
    desc: '彻底干掉“负责/协助”等打杂动词，改成“痛点动作 + 工具方法 + 可量化结果”，让业务负责人一看就觉得你像干过半年的熟手。',
  },
  {
    step: '04',
    title: '零实习补齐 1 页实操 Demo',
    desc: '针对无垂直实习的同学，指导补充 1 份目标岗位的实战拆解 Demo（如素材拆解表、红人评估表或店铺诊断），直接引爆约面率。',
  },
];

// 5 组多岗位真实感 Before / After 简历改造案例
export const RESUME_CASES: ResumeCase[] = [
  {
    id: 'case-ua',
    tabLabel: '双非零实习 → 海外投放',
    studentBg: '双非二本 · 英语专业 · 0 商业实习',
    targetRole: '海外投放专员（出海工具 App）',
    resultBadge: '2 周拿 4 场面试 · 入职深圳 11.5k',
    summary:
      '原简历全是学生会打杂与家教经历，投 40 份零回复；通过深挖自媒体运营与自建竞品拆解 Demo，重构成准投放视角简历。',
    beforeBullets: [
      {
        text: '担任学院宣传部干事，负责公众号推文排版和活动拍照，工作认真负责，获得老师好评。',
        issue: '纯流水账 + 零数据，与广告投放毫无业务关联，HR 扫一眼直接跳过。',
      },
      {
        text: '平时喜欢刷 TikTok 和 YouTube，英语过了六级，学习能力强，抗压能力好。',
        issue: '空泛自我评价，没有证据支撑“网感”和“数据分析能力”。',
      },
    ],
    afterBullets: [
      {
        tag: '【素材拆解与脚本实战】',
        text: '独立使用 Meta Ad Library 与 TikTok Creative Center 拆解 25+ 款出海工具 App（清理/AI 修图类）跑量超 30 天的爆款视频，',
        highlight: '提炼 4 套高点击率前 3 秒钩子模板，并输出《出海工具素材拆解 Demo》作为面试作品集。',
      },
      {
        tag: '【流量增长与数据复盘】',
        text: '校园期间独立运营垂类短视频/图文账号，围绕受众痛点做封面与标题 A/B 测试，',
        highlight: '将平均点击率由 3.2% 提升至 6.8%，用 Excel 透视表周度复盘互动漏斗，3 个月自然涨粉 2,800+。',
      },
    ],
    mentorTakeaway:
      '零实习投海外投放，切忌堆砌无关校园杂活！核心是把你已有的内容/数据动作翻译成“测试、点击率、漏斗、复盘”语言，再补一份 1 页纸竞品素材拆解作品集，回复率能翻 3 倍。',
  },
  {
    id: 'case-kol',
    tabLabel: '跨专业应届 → 海外达人媒介',
    studentBg: '普通一本 · 汉语言文学 · 跨专业求职',
    targetRole: '海外达人媒介运营（TikTok Shop 品牌）',
    resultBadge: '斩获杭州跨境 DTC Offer · 10k+提成',
    summary:
      '原简历只写了“帮表姐网店做过客服、英语六级 530”，完全没体现建联和谈判能力；重构后突出外语沟通与批量资源拓展潜力。',
    beforeBullets: [
      {
        text: '暑假在亲戚的跨境小店帮忙回复海外买家邮件，处理退换货和差评问题，积累了一定工作经验。',
        issue: '把自己写成了廉价售后客服，完全掩盖了英文沟通与说服他人的高价值能力。',
      },
      {
        text: '性格开朗外向，擅长与人沟通，希望能从事海外运营相关工作。',
        issue: '没有展示对 TikTok / IG 红人生态的理解，看起来像海投小白。',
      },
    ],
    afterBullets: [
      {
        tag: '【跨文化沟通与转化促成】',
        text: '独立处理 150+ 封欧美客户英文邮件与站内信，针对高客诉场景重构 3 套共情安抚与补偿话术模板，',
        highlight: '将差评挽回率提升至 38%，并引导 22 位满意买家主动发布带图好评（具备强英文沟通与谈判底子）。',
      },
      {
        tag: '【海外红人库自主搭建】',
        text: '模拟跨境消费品建联流程，使用 Kalodata / TikTok 标签法筛选美区 20 位高互动 KOC（排除刷粉账号），',
        highlight: '独立撰写英文破冰开发信与 1 页 Creative Brief，完整沉淀《美区达人评估与建联表》。',
      },
    ],
    mentorTakeaway:
      '跨专业申海外达人媒介，面试官最怕你“只懂背单词不懂商业沟通”。把旧经历里的英文邮件谈判量化，再提前按真实工作流筛出 20 位红人带去面试，直接秒杀同批应届生。',
  },
  {
    id: 'case-bd',
    tabLabel: '毕业 1 年转岗 → 商务销售',
    studentBg: '毕业 1 年 · 原传统行政/教培转行',
    targetRole: '出海广告/企服商务拓展（BD）',
    resultBadge: '底薪涨 40% · 入职上海出海服务商',
    summary:
      '原简历全是“安排会议、整理档案”的被动执行描述，转商务岗屡屡被拒；深挖其过去拉家长续费与外部供应商砍价经历，重塑结果导向人设。',
    beforeBullets: [
      {
        text: '负责校区日常行政事务、前台接待、家长通知及办公用品采购，保证校区正常运转。',
        issue: '典型“后勤工具人”画像，看不出任何拿结果、抗压和商务谈判的基因。',
      },
      {
        text: '离职原因：觉得原岗位发展空间有限，想挑战高薪销售岗位。',
        issue: '没说清可迁移能力，容易让面试官怀疑只是三分钟热度。',
      },
    ],
    afterBullets: [
      {
        tag: '【高客单沟通与续费转化】',
        text: '在校区人手紧张期主动承接 60+ 组存量客户回访与需求挖掘，通过定制化痛点沟通与限时权益锚定，',
        highlight: '单季度协助促成老客续费与转介绍 19 单（转化率 31%，位列团队前 2），累计回款 18 万+。',
      },
      {
        tag: '【外部资源拓展与商务砍价】',
        text: '主导对接 12 家外部印刷与活动合作供应商，通过三方比价与季度框架协议谈判，',
        highlight: '将单季采购成本压降 17%，建立标准化供应商评估表并保障 100% 按期交付。',
      },
    ],
    mentorTakeaway:
      '毕业 1–2 年转行商务销售，绝不是从零开始！只要你过去做过促单、续费、招新、采购谈判或跨部门推进，把“被动协助”改成“主动推进+回款/降本结果”，立刻就能拿到 B2B 商务面邀。',
  },
  {
    id: 'case-ecom',
    tabLabel: '大三零实习 → 电商/直播运营',
    studentBg: '大三在读 · 市场营销 · 仅做过校园闲鱼',
    targetRole: '跨境电商 / 直播运营实习生',
    resultBadge: '10 天拿 3 个实习 Offer · 杭州头部品牌',
    summary:
      '大三找第一段暑期实习投了 50 家全石沉大海；深挖其大学闲鱼卖二手教材与帮同学团购的真实卖货经历，重塑成完整 GMV 漏斗模型。',
    beforeBullets: [
      {
        text: '课余时间在闲鱼卖二手书和日用品，赚了点生活费；在宿舍组织过几次拼单团购。',
        issue: '口语化太随意，没有体现选品、定价、点击转化和复购意识，HR 完全不当回事。',
      },
    ],
    afterBullets: [
      {
        tag: '【0–1 选品测款与转化优化】',
        text: '围绕高校开学季刚需独立操盘校园闲鱼与微信团购小店，通过对比 30+ 竞品价格带优化主图卖点与关键词标题，',
        highlight: '单学期累计成交 210+ 单、GMV 1.6 万+，商品曝光点击率提升至 11.4%，老客复购占比达 28%。',
      },
      {
        tag: '【目标店铺体验诊断 Demo】',
        text: '使用 Excel 搭建《单品毛利与退货保本 ROI 测算表》，并针对目标品牌旗舰店输出 5 条详情页与差评优化建议，',
        highlight: '面试现场直接赢得运营主管高度认可，当场发暑期实习转正 Offer。',
      },
    ],
    mentorTakeaway:
      '大二大三找第一段运营实习，你以为“上不了台面”的闲鱼卖货、校园团购或小红书带货，只要翻译成“选品、点击率、GMV、复购、毛利算账”，就是面试官最爱看的实战证据！',
  },
  {
    id: 'case-pm-qa',
    tabLabel: '普通理工 → 产品 / 测开实习',
    studentBg: '双非一本 · 信息管理 · 仅课程大作业',
    targetRole: '产品助理 / 测试开发实习生',
    resultBadge: '成功斩获深圳出海工具厂实习',
    summary:
      '原简历只把课程设计写成“用 Python 和 MySQL 写了图书馆系统”，毫无亮点；改写为真实产品迭代与质量保障工程视角，一举突围。',
    beforeBullets: [
      {
        text: '大三课程设计负责开发校园二手交易小程序，实现了登录、发布和搜索功能，获得良好成绩。',
        issue: '全班 60 个人都写一模一样的话，看不到任何用户调研、异常处理或质量测试思考。',
      },
    ],
    afterBullets: [
      {
        tag: '【需求拆解与原型迭代】',
        text: '针对校内 120 位同学调研二手交易痛点，使用 Figma 输出 18 页核心交互原型与异常态流转 PRD，',
        highlight: '新增“宿舍楼栋精准筛选与担保验货流程”，内测 2 周促成真实发布 85 条、次周留存达 46%。',
      },
      {
        tag: '【接口测试与质量保障】',
        text: '使用 Postman / Pytest 编写 28 条核心接口自动化回归用例，覆盖弱网重试、越权访问与并发防重复下单边界，',
        highlight: '上线前提前拦截 9 个高危逻辑 Bug，将核心接口平均响应耗时由 680ms 压降至 190ms。',
      },
    ],
    mentorTakeaway:
      '产研/测开同学没有大厂实习时，千万别用一句话敷衍课程大作业！补齐“用户调研数据 + 异常边界处理 + 性能/Bug 拦截量化结果”，立刻从作业感升级成准工程实战。',
  },
];

export const COACHING_STEPS: CoachingStep[] = [
  {
    step: '01',
    title: '精准选岗与信息差扫盲',
    desc: '结合你的 MBTI、学历、外语与性格，避开血汗外包和夕阳岗，锁定最匹配的高潜方向与目标城市公司白名单。',
  },
  {
    step: '02',
    title: '简历深度重构 + 实操 Demo',
    desc: '1v1 深挖过往经历，用 STAR 法则量化成果；零实习同学手把手带你做 1 份行业拆解 Demo，拉高简历初筛通过率。',
  },
  {
    step: '03',
    title: '定制面经 + 1v1 模拟与复盘',
    desc: '按目标公司真题做压力追问模拟，每次真实面试后逐题复盘失分点并立刻迭代下一场话术。',
  },
  {
    step: '04',
    title: '谈薪博弈 + 优质内推机会',
    desc: '核对底薪/绩效/提成口径，制定多 Offer 谈薪策略，并同步精选出海/互联网公司直推与内推机会。',
  },
];

// 陪跑 7 大核心交付服务详解（严格覆盖用户指定的 7 项交付内容）
export const COACHING_7_SERVICES: CoachingServicePillar[] = [
  {
    num: '01',
    title: '1v1 简历深度优化（不限次微调）',
    subtitle: '告别已读不回，让简历在 8 秒内留住业务主管',
    deliverable: '交付：多岗位定制 Word + PDF 简历 + 1 份专属实操 Demo',
    detail: '1v1 语音/文字深挖校园、兼职与过往工作细节，用 STAR 法则逐字量化重构；零实习同学全程指导完成 1 份竞品素材拆解/红人评估/店铺诊断 Demo，彻底打破零经验僵局。',
  },
  {
    num: '02',
    title: '定制目标岗位与公司面经',
    subtitle: '拒绝网盘泛泛旧题，直击 2026 一线真实追问',
    deliverable: '交付：目标岗位高频 30 题逐字框架 + 针对目标公司的专属押题',
    detail: '根据你投递的具体公司类型（出海工具独角兽 / 跨境 DTC 品牌 / 头部电商 / SaaS 企服），提前定制业务官最爱问的实战场景题、数据排查题与反问面试官加分清单。',
  },
  {
    num: '03',
    title: '全套专属职业资料库免费解锁',
    subtitle: '陪跑学员直接获赠全站所有付费资料，无需额外购买',
    deliverable: '交付：18 岗知识包 + 100 道通用面试逐字稿 + 实操 Excel/英文模板',
    detail: '包含海外投放 ROI 复盘表、欧美达人 12 套英文开发信与砍价模板、电商单品盈亏测算模型、B2B 异议处理话术库及各岗位 Word 简历模板合集。',
  },
  {
    num: '04',
    title: '高频 1v1 实战模拟面试',
    subtitle: '把翻车和紧张全部留在模拟里，真实考场降维打击',
    deliverable: '交付：全真业务面 / HR 面语音压力测试（每场 45–60 分钟）',
    detail: '严格还原一线业务主管的连环追问节奏（包括简历数字质疑、业务异常排查与现场情景推销），帮你提前适应高压对话、磨掉学生气和背书感。',
  },
  {
    num: '05',
    title: '每场真实面试后逐题复盘总结',
    subtitle: '把每一场面试变成下一场拿 Offer 的跳板',
    deliverable: '交付：书面《单场面试失分诊断与话术重构清单》',
    detail: '真实面试结束后 24 小时内一对一复盘：精准定位卡壳原因、为什么 HR 没下文、哪道题暴露了外行视角，立刻修正答题口径，确保 3 场内拿结果。',
  },
  {
    num: '06',
    title: 'Offer 对比评估与谈薪沟通指导',
    subtitle: '识破虚高薪资陷阱，帮你稳稳多谈 1k–3k/月',
    deliverable: '交付：Offer 综合性价比评分 + 谈薪博弈逐字话术',
    detail: '帮你核查公司真实业务盘子、区分“无责底薪 vs 有责绩效”、算清提成与年终口径，避开血汗纯电销与皮包代理，并在拿到口头 Offer 后手把手教你安全谈薪。',
  },
  {
    num: '07',
    title: '后续优质内推机会与渠道推荐',
    subtitle: '打破信息差，直通高潜出海与互联网业务团队',
    deliverable: '交付：精选城市公司白名单 + 不定期内推 / 直推岗位同步',
    detail: '依托主理人在海外投放、跨境品牌与互联网商业化圈子的一线人脉，定期向陪跑学员同步靠谱的日常实习、校招及社招内推直推机会，并指导精准直投话术。',
  },
];

// 实习陪跑（¥699） vs 全职垂类陪跑（定金 ¥699 + 首月 30%）交付对比表
export const COACHING_COMPARISON_ROWS: PlanComparisonRow[] = [
  { feature: '适用人群与目标', internPlan: '大二/大三/研一/零实习 · 拿下高含金量垂直实习', fulltimePlan: '应届生 / 毕业 2 年内转行 · 拿下高薪正式全职 Offer' },
  { feature: '开放岗位范围', internPlan: '优先 4 大深耕岗，支持拓展电商/内容/产品/测试实习', fulltimePlan: '仅限 4 大深耕岗（海外投放/海外达人媒介/电商/商务）' },
  { feature: '收费模式', internPlan: '一口价 ¥699（0 尾款，秋招升级全职陪跑可全额抵扣定金）', fulltimePlan: '定金 ¥699 + 入职发首月工资后结清首月税后月薪 30%' },
  { feature: '简历优化 + 实操 Demo', internPlan: '包含（不限次微调 + 1 份专属作品集 Demo 指导）', fulltimePlan: '包含（不限次多岗定制 + 深度行业 Demo 打造）' },
  { feature: '职业资料 + 定制面经', internPlan: '全套免费解锁 + 目标实习岗位定制面经', fulltimePlan: '全套免费解锁 + 按每家目标公司定制深度押题' },
  { feature: '1v1 模拟面试与复盘', internPlan: '含 3 次全真 1v1 模拟面试 + 面试后逐题复盘', fulltimePlan: '不限次直至拿 Offer（每场重点面试前模拟 + 考后复盘）' },
  { feature: '谈薪沟通 + 内推推荐', internPlan: '实习薪资/转正评估 + 精选实习内推机会同步', fulltimePlan: '多 Offer 对比、谈薪博弈指导 + 持续全职内推机会' },
];

export const OFFER_WALL: OfferCard[] = [
  {
    id: 'offer-1',
    eduTag: '双非本科 · 25 届应届',
    bgNote: '零实习转行 · 全职陪跑 28 天上岸',
    role: '海外投放专员（工具 App）',
    city: '深圳',
    salaryRange: '11.5k × 14 薪',
    quote: '之前海投一个月全沉底，跟着做了竞品素材拆解和简历重构，两周拿到 4 场面试，终面直接按模拟题原话答出来！',
  },
  {
    id: 'offer-2',
    eduTag: '普通一本 · 英语专业',
    bgNote: '简历精修 + 1 次模拟面试',
    role: '海外达人媒介运营（TikTok）',
    city: '广州',
    salaryRange: '10k + 达人出单提成',
    quote: '老师帮我把大三做过的 20 个红人整理成了评估表，面试官看到直接问我什么时候能到岗，太省弯路了。',
  },
  {
    id: 'offer-3',
    eduTag: '双非经管 · 毕业 1 年转岗',
    bgNote: '全职 1v1 垂类陪跑上岸',
    role: '出海广告商务拓展（BD）',
    city: '上海',
    salaryRange: '12k 无责底薪 + 阶梯提成',
    quote: '原本差点签了一家纯电销坑公司，老师帮我把关筛掉了，重新准备后进了头部出海代理，谈薪还多要了 1.5k。',
  },
  {
    id: 'offer-4',
    eduTag: '大三在读 · 零实习突破',
    bgNote: '¥699 实习陪跑 18 天拿暑期转正实习',
    role: '跨境电商运营实习生（Amazon）',
    city: '杭州',
    salaryRange: '200/天 + 转正保底 10k',
    quote: '¥699 真的值哭，以前根本不知道把闲鱼和团购经历写成漏斗和 ROI，改完 Boss 回复率暴涨，还省了后续秋招定金！',
  },
];
