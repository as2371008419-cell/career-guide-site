import { ROLES, type RoleData } from './roles';

export type MbtiAxis = 'EI' | 'SN' | 'TF' | 'JP' | 'PRACTICAL';
export type MbtiPole = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface MbtiOption {
  id: string;
  label: string;
  sublabel?: string;
  pole?: MbtiPole;
  /** 极性分值（1 或 2） */
  poleScore?: number;
  /** 对 18 个岗位的实战权重加成 */
  roleWeights?: Partial<Record<string, number>>;
  tag?: string;
}

export interface MbtiQuestion {
  id: string;
  num: number;
  axis: MbtiAxis;
  axisLabel: string;
  title: string;
  options: MbtiOption[];
}

export interface MbtiProfile {
  code: string;
  archetype: string;
  superpower: string;
  blindspot: string;
  bestRoleSlugs: string[];
}

export const MBTI_PROFILES: Record<string, MbtiProfile> = {
  ENTJ: {
    code: 'ENTJ',
    archetype: '商业增长指挥官',
    superpower: '目标感极强、擅长用数据和策略带队拿大结果，天然具备商业操盘手基因。',
    blindspot: '容易因追求效率显得强势，注意在跨部门协作中给队友留出表达空间。',
    bestRoleSlugs: ['overseas-media-buying', 'business-sales', 'product-manager', 'key-account-manager'],
  },
  ENTP: {
    code: 'ENTP',
    archetype: '增长破局鬼才',
    superpower: '脑洞大、反套路、嗅觉灵敏，最擅长在蓝海出海或新媒体流量里玩出爆款打法。',
    blindspot: '容易三分钟热度或忽略琐碎执行细节，选岗优先看强反馈、快迭代业务。',
    bestRoleSlugs: ['overseas-media-buying', 'overseas-influencer-ops', 'content-brand-marketing', 'product-manager'],
  },
  ENFJ: {
    code: 'ENFJ',
    archetype: '人脉整合与共情领袖',
    superpower: '极强的说服力与共情沟通力，天然擅长建联海外红人、搞定大客户与激活高粘性社群。',
    blindspot: '容易过度替别人兜底消耗情绪，谈判时要守住底线与商业 KPI。',
    bestRoleSlugs: ['overseas-influencer-ops', 'key-account-manager', 'customer-success-manager', 'user-community-ops'],
  },
  ENFP: {
    code: 'ENFP',
    archetype: '爆款创意与内容捕手',
    superpower: '网感在线、表达生动、跨文化亲和力极强，能把枯燥产品讲成让人想下单的故事。',
    blindspot: '容易排斥纯机械填表与长期重复工作，适合高创意与高频互动业务。',
    bestRoleSlugs: ['overseas-influencer-ops', 'content-brand-marketing', 'live-commerce-ops', 'campaign-ops'],
  },
  ESTJ: {
    code: 'ESTJ',
    archetype: '硬核执行与利润操盘手',
    superpower: '讲规则、重交付、算账极稳，能把复杂项目排期或电商店铺利润盯得滴水不漏。',
    blindspot: '面对毫无章法的小作坊会极度崩溃，优先选择流程清晰、拿结果说话的团队。',
    bestRoleSlugs: ['ecommerce-ops', 'project-manager', 'business-sales', 'live-commerce-ops'],
  },
  ESTP: {
    code: 'ESTP',
    archetype: '临场应变成交王者',
    superpower: '抗压皮实、临场反应极快、对赚钱和提成有天然兴奋感，越是高压谈单或直播现场越发光。',
    blindspot: '容易轻视前期书面复盘，把临场直觉沉淀成可复制 SOP 后收入会再翻倍。',
    bestRoleSlugs: ['business-sales', 'live-commerce-ops', 'domestic-media-buying', 'overseas-media-buying'],
  },
  ESFJ: {
    code: 'ESFJ',
    archetype: '精细化客情与运营管家',
    superpower: '细心周到、极度靠谱、擅长维护长期信任关系，客户与团队同事都愿意把事交给你。',
    blindspot: '面对恶意挑刺或拒绝时容易内耗，建立清晰边界后会非常稳健。',
    bestRoleSlugs: ['customer-success-manager', 'user-community-ops', 'campaign-ops', 'overseas-influencer-ops'],
  },
  ESFP: {
    code: 'ESFP',
    archetype: '高能量现场与流量引擎',
    superpower: '极具感染力与审美直觉，能迅速拉热直播间、线下活动或达人合作氛围。',
    blindspot: '需要刻意训练数据复盘意识，学会用 ROI 和 GPM 证明自己的商业不可替代性。',
    bestRoleSlugs: ['live-commerce-ops', 'campaign-ops', 'overseas-influencer-ops', 'content-brand-marketing'],
  },
  INTJ: {
    code: 'INTJ',
    archetype: '数据策略与系统架构师',
    superpower: '极致理性、洞察底层规律，擅长搭建高杠杆投放模型、数据分析框架或核心技术架构。',
    blindspot: '不爱无效寒暄社交，靠硬核专业产出与量化数据说话最容易赢得高薪。',
    bestRoleSlugs: ['overseas-media-buying', 'data-analyst', 'software-engineer', 'product-manager'],
  },
  INTP: {
    code: 'INTP',
    archetype: '深度逻辑与技术解构者',
    superpower: '钻研力强、善于拆解复杂系统与数据异常，写代码、做策略分析或搞自动化测开极具天赋。',
    blindspot: '容易沉迷研究而拖延交付，配合明确里程碑和 MVP 思维能释放巨大能量。',
    bestRoleSlugs: ['software-engineer', 'data-analyst', 'qa-engineer', 'overseas-media-buying'],
  },
  INFJ: {
    code: 'INFJ',
    archetype: '用户洞察与体验规划师',
    superpower: '兼具深度同理心与长远战略眼光，极擅长挖透用户隐性痛点、做体验设计与品牌内容。',
    blindspot: '不适合暴力电销或高压吵架环境，适合重深度思考与专业品质的团队。',
    bestRoleSlugs: ['product-manager', 'ui-ux-designer', 'content-brand-marketing', 'customer-success-manager'],
  },
  INFP: {
    code: 'INFP',
    archetype: '审美叙事与灵感创作者',
    superpower: '审美敏锐、文字与画面极具情绪张力，能做出真正打动人心的品牌视觉与种草内容。',
    blindspot: '对冷冰冰的纯压榨 KPI 抵触，建议把审美天赋与 AI 视觉工具/商业转化结合拿高薪。',
    bestRoleSlugs: ['visual-brand-designer', 'ui-ux-designer', 'content-brand-marketing', 'user-community-ops'],
  },
  ISTJ: {
    code: 'ISTJ',
    archetype: '零失误质量与数据守门人',
    superpower: '极其严谨靠谱、耐得住细节核查，在 QA 测试、数据分析、电商利润盘点与排期管控上无人能敌。',
    blindspot: '面对突然推翻方案的变化容易不适，提前建立风险清单与 Plan B 会游刃有余。',
    bestRoleSlugs: ['qa-engineer', 'data-analyst', 'ecommerce-ops', 'project-manager'],
  },
  ISTP: {
    code: 'ISTP',
    archetype: '冷静排错与实战工具专家',
    superpower: '动手能力极强、遇突发故障极度冷静，擅长抓包排错、全栈开发与数据实操调优。',
    blindspot: '话少容易吃“干了 10 分只说了 3 分”的亏，面试时务必用 STAR 把量化成果讲透。',
    bestRoleSlugs: ['software-engineer', 'qa-engineer', 'overseas-media-buying', 'ecommerce-ops'],
  },
  ISFJ: {
    code: 'ISFJ',
    archetype: '高信赖度交付与留存专家',
    superpower: '耐心细致、责任心拉满，能把客户成功续费、测试验收或店铺精细化日常做到极致稳健。',
    blindspot: '容易默默揽下所有杂活，要学会拒绝低价值打杂并主动展示核心指标贡献。',
    bestRoleSlugs: ['customer-success-manager', 'qa-engineer', 'ecommerce-ops', 'user-community-ops'],
  },
  ISFP: {
    code: 'ISFP',
    archetype: '质感美学与场景体验家',
    superpower: '对色彩、排版、画面节奏和生活细节有天然好品味，适合视觉品牌、UI 体验与高质感 DTC 电商。',
    blindspot: '不太喜欢高调自我推销，用一份惊艳的作品集 Demo 替你说话就是最强武器。',
    bestRoleSlugs: ['visual-brand-designer', 'ui-ux-designer', 'content-brand-marketing', 'ecommerce-ops'],
  },
};

// 30 道融合 MBTI 4 维度（24 题）+ 互联网实战定位（6 题）的深度测评题库
export const MBTI_30_QUESTIONS: MbtiQuestion[] = [
  // ================ 维度 1：E / I 能量来源与社交协同（1–6） ================
  {
    id: 'm1',
    num: 1,
    axis: 'EI',
    axisLabel: '维度 1/5 · 社交与能量来源',
    title: '刚加入一个新实习团队或项目群，你通常会怎么快速破冰？',
    options: [
      { id: 'm1-a', label: '主动发消息自我介绍，顺手约同事吃饭或拉小会对齐', pole: 'E', poleScore: 2, roleWeights: { 'business-sales': 2, 'overseas-influencer-ops': 2, 'project-manager': 1 } },
      { id: 'm1-b', label: '先安静看历史文档和群聊记录，摸清业务后再精准沟通', pole: 'I', poleScore: 2, roleWeights: { 'software-engineer': 2, 'data-analyst': 2, 'qa-engineer': 1 } },
    ],
  },
  {
    id: 'm2',
    num: 2,
    axis: 'EI',
    axisLabel: '维度 1/5 · 社交与能量来源',
    title: '连续工作一整天，哪一种方式会让你觉得更“充电”而不是“耗电”？',
    options: [
      { id: 'm2-a', label: '和外部达人、客户或不同部门的人高密度聊方案、谈合作', pole: 'E', poleScore: 2, roleWeights: { 'business-sales': 2, 'key-account-manager': 2, 'overseas-influencer-ops': 2, 'live-commerce-ops': 1 } },
      { id: 'm2-b', label: '戴上耳机专注盯数据看板、打磨代码/设计稿或做深度复盘', pole: 'I', poleScore: 2, roleWeights: { 'overseas-media-buying': 2, 'software-engineer': 2, 'ui-ux-designer': 2, 'data-analyst': 2 } },
    ],
  },
  {
    id: 'm3',
    num: 3,
    axis: 'EI',
    axisLabel: '维度 1/5 · 社交与能量来源',
    title: '如果工作需要你每天主动给 30 位陌生人（如海外红人或企业老板）发私信/打电话：',
    options: [
      { id: 'm3-a', label: '完全不怵，甚至很享受陌生破冰后对方回复的爽感', pole: 'E', poleScore: 2, roleWeights: { 'business-sales': 3, 'overseas-influencer-ops': 3, 'key-account-manager': 1 } },
      { id: 'm3-b', label: '会觉得心理消耗偏大，我更擅长把后台策略或产品做好', pole: 'I', poleScore: 2, roleWeights: { 'overseas-media-buying': 2, 'ecommerce-ops': 1, 'software-engineer': 2, 'qa-engineer': 2 } },
    ],
  },
  {
    id: 'm4',
    num: 4,
    axis: 'EI',
    axisLabel: '维度 1/5 · 社交与能量来源',
    title: '小组讨论方案陷入僵局时，你通常扮演什么角色？',
    options: [
      { id: 'm4-a', label: '第一个开口控场，把大家拉回目标并推动拍板分工', pole: 'E', poleScore: 1, roleWeights: { 'project-manager': 2, 'product-manager': 2, 'campaign-ops': 2 } },
      { id: 'm4-b', label: '先听清各方漏洞，在关键时刻抛出一条深思熟虑的核心建议', pole: 'I', poleScore: 1, roleWeights: { 'data-analyst': 2, 'product-manager': 1, 'ui-ux-designer': 1 } },
    ],
  },
  {
    id: 'm5',
    num: 5,
    axis: 'EI',
    axisLabel: '维度 1/5 · 社交与能量来源',
    title: '如果要把一款新产品推给 1,000 个陌生大学生，你更倾向哪种打法？',
    options: [
      { id: 'm5-a', label: '搞线下快闪、拉群互动、找校园 KOL 和直播现场带动气氛', pole: 'E', poleScore: 2, roleWeights: { 'live-commerce-ops': 2, 'campaign-ops': 2, 'user-community-ops': 2, 'overseas-influencer-ops': 1 } },
      { id: 'm5-b', label: '在后台精细投信息流广告、做 SEO 爆文测试转化漏斗', pole: 'I', poleScore: 2, roleWeights: { 'overseas-media-buying': 2, 'domestic-media-buying': 2, 'ecommerce-ops': 2 } },
    ],
  },
  {
    id: 'm6',
    num: 6,
    axis: 'EI',
    axisLabel: '维度 1/5 · 社交与能量来源',
    title: '面对需要上台做 10 分钟项目提案或客户演示（Demo）：',
    options: [
      { id: 'm6-a', label: '人越多我越兴奋，擅长临场互动把听众情绪带起来', pole: 'E', poleScore: 1, roleWeights: { 'key-account-manager': 2, 'customer-success-manager': 2, 'business-sales': 2 } },
      { id: 'm6-b', label: '提前写好严密逻辑稿也能讲好，但更喜欢一对一深入交流', pole: 'I', poleScore: 1, roleWeights: { 'data-analyst': 1, 'qa-engineer': 1, 'visual-brand-designer': 1 } },
    ],
  },

  // ================ 维度 2：S / N 信息处理：实操细节 vs 趋势洞察（7–12） ================
  {
    id: 'm7',
    num: 7,
    axis: 'SN',
    axisLabel: '维度 2/5 · 信息与思维习惯',
    title: '拿到一份全新的业务任务，你最先想搞清楚的是什么？',
    options: [
      { id: 'm7-a', label: '具体怎么落地执行、有哪些明确数据指标和标准 SOP 步骤', pole: 'S', poleScore: 2, roleWeights: { 'ecommerce-ops': 2, 'qa-engineer': 2, 'project-manager': 2, 'domestic-media-buying': 1 } },
      { id: 'm7-b', label: '这件事背后的行业大趋势、用户心理和有没有颠覆性新玩法', pole: 'N', poleScore: 2, roleWeights: { 'product-manager': 2, 'content-brand-marketing': 2, 'overseas-media-buying': 2 } },
    ],
  },
  {
    id: 'm8',
    num: 8,
    axis: 'SN',
    axisLabel: '维度 2/5 · 信息与思维习惯',
    title: '平时刷抖音 / 小红书 / TikTok 时，你的大脑更容易自动关注什么？',
    options: [
      { id: 'm8-a', label: '它卖多少钱、转化路径顺不顺、评论区吐槽了什么具体质量细节', pole: 'S', poleScore: 2, roleWeights: { 'ecommerce-ops': 2, 'qa-engineer': 2, 'live-commerce-ops': 2 } },
      { id: 'm8-b', label: '为什么这个选题戳中了情绪、这套模式能不能复制到海外或新赛道', pole: 'N', poleScore: 2, roleWeights: { 'overseas-influencer-ops': 2, 'overseas-media-buying': 2, 'content-brand-marketing': 2 } },
    ],
  },
  {
    id: 'm9',
    num: 9,
    axis: 'SN',
    axisLabel: '维度 2/5 · 信息与思维习惯',
    title: '你更欣赏哪一种工作方式带来的安全感？',
    options: [
      { id: 'm9-a', label: '手头有清晰数据、真实案例和验证过的成熟打法，步步为营', pole: 'S', poleScore: 2, roleWeights: { 'ecommerce-ops': 2, 'customer-success-manager': 2, 'qa-engineer': 2, 'data-analyst': 1 } },
      { id: 'm9-b', label: '不断试新工具、新创意、新市场，享受从 0 到 1 探索未知的快感', pole: 'N', poleScore: 2, roleWeights: { 'product-manager': 2, 'overseas-media-buying': 1, 'ui-ux-designer': 2, 'visual-brand-designer': 2 } },
    ],
  },
  {
    id: 'm10',
    num: 10,
    axis: 'SN',
    axisLabel: '维度 2/5 · 信息与思维习惯',
    title: '检查一份 10 页的简历或方案文档时，你通常会怎么做？',
    options: [
      { id: 'm10-a', label: '一眼就能抓出标点错别字、对齐偏差、数字加总不对等细节瑕疵', pole: 'S', poleScore: 2, roleWeights: { 'qa-engineer': 3, 'data-analyst': 2, 'project-manager': 2 } },
      { id: 'm10-b', label: '更关注整体故事线有没有打动人、核心亮点够不够突出', pole: 'N', poleScore: 2, roleWeights: { 'content-brand-marketing': 2, 'product-manager': 2, 'visual-brand-designer': 1 } },
    ],
  },
  {
    id: 'm11',
    num: 11,
    axis: 'SN',
    axisLabel: '维度 2/5 · 信息与思维习惯',
    title: '如果让你负责提升一家网店的月销售额，你第一反应先动哪里？',
    options: [
      { id: 'm11-a', label: '立刻拉后台报表：查主图点击率、详情页跳失、库存与推广保本 ROI', pole: 'S', poleScore: 1, roleWeights: { 'ecommerce-ops': 3, 'data-analyst': 2, 'domestic-media-buying': 1 } },
      { id: 'm11-b', label: '重新定位品牌故事与视觉质感，策划跨界联名或海外红人种草出圈', pole: 'N', poleScore: 1, roleWeights: { 'content-brand-marketing': 2, 'overseas-influencer-ops': 2, 'visual-brand-designer': 2 } },
    ],
  },
  {
    id: 'm12',
    num: 12,
    axis: 'SN',
    axisLabel: '维度 2/5 · 信息与思维习惯',
    title: '学习一项新技能（如剪辑、广告后台或编程语言）时，你更偏爱：',
    options: [
      { id: 'm12-a', label: '跟着实战教程一步步照做跑通一个真实成品，在干中学', pole: 'S', poleScore: 1, roleWeights: { 'ecommerce-ops': 1, 'live-commerce-ops': 1, 'business-sales': 1 } },
      { id: 'm12-b', label: '先彻底搞懂底层原理和全局框架，再自己举一反三改造玩法', pole: 'N', poleScore: 1, roleWeights: { 'software-engineer': 2, 'product-manager': 2, 'overseas-media-buying': 1 } },
    ],
  },

  // ================ 维度 3：T / F 决策偏好：理性数据 vs 共情内容（13–18） ================
  {
    id: 'm13',
    num: 13,
    axis: 'TF',
    axisLabel: '维度 3/5 · 决策与判断风格',
    title: '团队里设计师做了一张很有情怀的海报，但线上测试点击率比“直白痛点图”低一半：',
    options: [
      { id: 'm13-a', label: '果断听数据的！商业投放/卖货看 ROI，马上切高点击版本', pole: 'T', poleScore: 2, roleWeights: { 'overseas-media-buying': 3, 'domestic-media-buying': 2, 'ecommerce-ops': 2, 'data-analyst': 2 } },
      { id: 'm13-b', label: '先顾及品牌长期调性与用户好感，帮设计师把痛点自然融入高质感画面里', pole: 'F', poleScore: 2, roleWeights: { 'visual-brand-designer': 2, 'ui-ux-designer': 2, 'content-brand-marketing': 2 } },
    ],
  },
  {
    id: 'm14',
    num: 14,
    axis: 'TF',
    axisLabel: '维度 3/5 · 决策与判断风格',
    title: '当合作方或同事明显拖延影响了整体进度，你的处理风格更偏向？',
    options: [
      { id: 'm14-a', label: '对事不对人，直接列清截止节点与延期后果，必要时升级主管拍板', pole: 'T', poleScore: 2, roleWeights: { 'project-manager': 2, 'qa-engineer': 2, 'product-manager': 1 } },
      { id: 'm14-b', label: '先私聊关心对方是不是遇到难处，用共情和换位思考软化抵触再推进', pole: 'F', poleScore: 2, roleWeights: { 'overseas-influencer-ops': 2, 'customer-success-manager': 2, 'user-community-ops': 2 } },
    ],
  },
  {
    id: 'm15',
    num: 15,
    axis: 'TF',
    axisLabel: '维度 3/5 · 决策与判断风格',
    title: '如果给你一份满是数字的 Excel 经营报表和一篇用户深度访谈故事，你更有兴趣先看哪份？',
    options: [
      { id: 'm15-a', label: '经营报表：我喜欢从转化漏斗、留存和 ROI 数字里挖真相', pole: 'T', poleScore: 2, roleWeights: { 'data-analyst': 3, 'overseas-media-buying': 3, 'ecommerce-ops': 2 } },
      { id: 'm15-b', label: '用户访谈：我更擅长从人的情绪、语言和痛点故事里找爆款灵感', pole: 'F', poleScore: 2, roleWeights: { 'content-brand-marketing': 3, 'user-community-ops': 2, 'overseas-influencer-ops': 2, 'ui-ux-designer': 2 } },
    ],
  },
  {
    id: 'm16',
    num: 16,
    axis: 'TF',
    axisLabel: '维度 3/5 · 决策与判断风格',
    title: '在商务砍价或谈判桌上，对方打感情牌说“预算真的紧张，帮帮忙吧”，你会：',
    options: [
      { id: 'm16-a', label: '保持冷静算清底价红线，要么坚持价值报价，要么用权益置换绝不白让利', pole: 'T', poleScore: 2, roleWeights: { 'business-sales': 3, 'key-account-manager': 2, 'overseas-influencer-ops': 1 } },
      { id: 'm16-b', label: '容易心软体谅对方，更愿意通过长期真诚服务换取后续合作', pole: 'F', poleScore: 2, roleWeights: { 'customer-success-manager': 2, 'user-community-ops': 2 } },
    ],
  },
  {
    id: 'm17',
    num: 17,
    axis: 'TF',
    axisLabel: '维度 3/5 · 决策与判断风格',
    title: '挑选第一份工作时，下面哪句话更戳中你的内心？',
    options: [
      { id: 'm17-a', label: '“一切用业绩、代码或 ROI 说话，公平透明、多劳多得”', pole: 'T', poleScore: 1, roleWeights: { 'overseas-media-buying': 2, 'business-sales': 2, 'software-engineer': 2 } },
      { id: 'm17-b', label: '“团队氛围融洽，做的产品或内容能真正温暖、帮助到很多人”', pole: 'F', poleScore: 1, roleWeights: { 'customer-success-manager': 2, 'user-community-ops': 2, 'ui-ux-designer': 2, 'content-brand-marketing': 2 } },
    ],
  },
  {
    id: 'm18',
    num: 18,
    axis: 'TF',
    axisLabel: '维度 3/5 · 决策与判断风格',
    title: '看一个产品差评区时，你最容易产生哪种直觉？',
    options: [
      { id: 'm18-a', label: '迅速归类差评占比、算清楚修复成本和挽回转化率值不值得改', pole: 'T', poleScore: 1, roleWeights: { 'product-manager': 2, 'data-analyst': 2, 'ecommerce-ops': 2 } },
      { id: 'm18-b', label: '立刻共情买家当时的委屈体验，想着怎么用暖心话术和细节挽回好感', pole: 'F', poleScore: 1, roleWeights: { 'customer-success-manager': 2, 'user-community-ops': 2, 'overseas-influencer-ops': 1 } },
    ],
  },

  // ================ 维度 4：J / P 节奏与结构偏好（19–24） ================
  {
    id: 'm19',
    num: 19,
    axis: 'JP',
    axisLabel: '维度 4/5 · 工作节奏与掌控感',
    title: '面对一个为期 3 周的重要项目或大促活动，你的推进节奏通常是？',
    options: [
      { id: 'm19-a', label: '第一天就拉好甘特图和 Checklist，每天按节点打勾，最怕临时抱佛脚', pole: 'J', poleScore: 2, roleWeights: { 'project-manager': 3, 'qa-engineer': 2, 'ecommerce-ops': 2, 'campaign-ops': 2 } },
      { id: 'm19-b', label: '定个大方向就开始敏捷试错，根据实时反馈灵活调整方案', pole: 'P', poleScore: 2, roleWeights: { 'overseas-media-buying': 2, 'live-commerce-ops': 2, 'content-brand-marketing': 2, 'business-sales': 1 } },
    ],
  },
  {
    id: 'm20',
    num: 20,
    axis: 'JP',
    axisLabel: '维度 4/5 · 工作节奏与掌控感',
    title: '如果下午原定计划突然被一个突发热点或客户紧急变动打乱：',
    options: [
      { id: 'm20-a', label: '有点烦躁，会尽快评估优先级并把计划重新框回可控秩序里', pole: 'J', poleScore: 2, roleWeights: { 'project-manager': 2, 'software-engineer': 2, 'data-analyst': 2, 'qa-engineer': 2 } },
      { id: 'm20-b', label: '无缝切换状态，甚至觉得随机应变、临时救场挺刺激的', pole: 'P', poleScore: 2, roleWeights: { 'live-commerce-ops': 3, 'business-sales': 2, 'campaign-ops': 2, 'overseas-influencer-ops': 2 } },
    ],
  },
  {
    id: 'm21',
    num: 21,
    axis: 'JP',
    axisLabel: '维度 4/5 · 工作节奏与掌控感',
    title: '你的电脑桌面、笔记文档或手机文件夹通常长什么样？',
    options: [
      { id: 'm21-a', label: '按项目/日期分好文件夹，命名规范、表格字段整整齐齐', pole: 'J', poleScore: 1, roleWeights: { 'project-manager': 2, 'qa-engineer': 2, 'customer-success-manager': 1 } },
      { id: 'm21-b', label: '表面看似随性，但靠搜索和直觉总能瞬间找到想要的灵感碎片', pole: 'P', poleScore: 1, roleWeights: { 'content-brand-marketing': 2, 'visual-brand-designer': 2, 'overseas-influencer-ops': 1 } },
    ],
  },
  {
    id: 'm22',
    num: 22,
    axis: 'JP',
    axisLabel: '维度 4/5 · 工作节奏与掌控感',
    title: '在工作中你更看重哪种状态？',
    options: [
      { id: 'm22-a', label: '规则明确、流程闭环、每件事都有确切的结果与验收标准', pole: 'J', poleScore: 2, roleWeights: { 'qa-engineer': 2, 'project-manager': 2, 'ecommerce-ops': 2, 'key-account-manager': 1 } },
      { id: 'm22-b', label: '自由度高、玩法不设限，能随时根据市场变化尝试新花样', pole: 'P', poleScore: 2, roleWeights: { 'overseas-media-buying': 2, 'content-brand-marketing': 2, 'overseas-influencer-ops': 2 } },
    ],
  },
  {
    id: 'm23',
    num: 23,
    axis: 'JP',
    axisLabel: '维度 4/5 · 决策与收尾习惯',
    title: '快到项目截止时间（DDL）时，你对方案的纠结程度是？',
    options: [
      { id: 'm23-a', label: '早就定稿提前 1 天交完，绝不拖到最后一小时改方案', pole: 'J', poleScore: 1, roleWeights: { 'project-manager': 2, 'customer-success-manager': 2 } },
      { id: 'm23-b', label: '总觉得还能冒出更妙的点子，常常在最后关头灵感爆发改出惊艳版', pole: 'P', poleScore: 1, roleWeights: { 'visual-brand-designer': 2, 'content-brand-marketing': 2, 'live-commerce-ops': 1 } },
    ],
  },
  {
    id: 'm24',
    num: 24,
    axis: 'JP',
    axisLabel: '维度 4/5 · 工作节奏偏好',
    title: '你更偏爱下面哪种日常工作节奏？',
    options: [
      { id: 'm24-a', label: '按周/按版本稳步迭代交付，节奏清晰可预测', pole: 'J', poleScore: 2, roleWeights: { 'software-engineer': 2, 'ui-ux-designer': 2, 'qa-engineer': 2, 'product-manager': 1 } },
      { id: 'm24-b', label: '每天盯着实时流量、红人回复或签单动态，随时博弈拿即时反馈', pole: 'P', poleScore: 2, roleWeights: { 'overseas-media-buying': 2, 'live-commerce-ops': 2, 'business-sales': 2, 'domestic-media-buying': 2 } },
    ],
  },

  // ================ 维度 5：互联网商业与实战背景校准（25–30） ================
  {
    id: 'm25',
    num: 25,
    axis: 'PRACTICAL',
    axisLabel: '维度 5/5 · 互联网赛道与技能校准',
    title: '你的英语读写 / 沟通水平，以及对“出海业务”的意愿如何？',
    options: [
      { id: 'm25-a', label: '英语不错（四六级/能写英文邮件），很想吃 2026 出海高薪红利', roleWeights: { 'overseas-media-buying': 6, 'overseas-influencer-ops': 6, 'ecommerce-ops': 2, 'key-account-manager': 2 }, tag: '出海红利优势' },
      { id: 'm25-b', label: '基础英语够看英文后台/用 AI 翻译，只要薪资高愿意学出海', roleWeights: { 'overseas-media-buying': 4, 'ecommerce-ops': 3, 'business-sales': 2 }, tag: '可切出海赛道' },
      { id: 'm25-c', label: '不太想碰英语，更熟悉国内抖音、小红书、淘宝或本土企业生态', roleWeights: { 'domestic-media-buying': 4, 'live-commerce-ops': 4, 'ecommerce-ops': 3, 'content-brand-marketing': 3, 'user-community-ops': 3, 'business-sales': 3 } },
    ],
  },
  {
    id: 'm26',
    num: 26,
    axis: 'PRACTICAL',
    axisLabel: '维度 5/5 · 互联网赛道与技能校准',
    title: '你目前拥有的专业基础或硬技能更接近哪一类？',
    options: [
      { id: 'm26-a', label: '商科 / 外语 / 新传 / 文科，不写代码，想凭商业和执行力拿高薪', roleWeights: { 'overseas-media-buying': 4, 'overseas-influencer-ops': 4, 'ecommerce-ops': 4, 'business-sales': 4, 'content-brand-marketing': 3, 'live-commerce-ops': 3, 'user-community-ops': 3, 'campaign-ops': 3 } },
      { id: 'm26-b', label: '计算机 / 软件 / 理工科，会写代码、SQL 或愿意学自动化测试', roleWeights: { 'software-engineer': 6, 'qa-engineer': 5, 'data-analyst': 5, 'product-manager': 3 } },
      { id: 'm26-c', label: '设计 / 艺术 / 传媒视觉，会 Figma / PS / 剪辑或 AI 出图', roleWeights: { 'ui-ux-designer': 6, 'visual-brand-designer': 6, 'content-brand-marketing': 3 } },
      { id: 'm26-d', label: '经管 / 统计 / 数学，擅长 Excel 建模、财务算账或数据分析', roleWeights: { 'data-analyst': 6, 'overseas-media-buying': 5, 'ecommerce-ops': 4, 'product-manager': 3 } },
    ],
  },
  {
    id: 'm27',
    num: 27,
    axis: 'PRACTICAL',
    axisLabel: '维度 5/5 · 互联网赛道与技能校准',
    title: '你对“底薪 + 业绩提成”和高强度业绩目标的态度是？',
    options: [
      { id: 'm27-a', label: '越有高提成和清晰 KPI 越兴奋！我想 1–2 年内冲刺月入 2W+', roleWeights: { 'business-sales': 6, 'overseas-media-buying': 5, 'live-commerce-ops': 4, 'ecommerce-ops': 4, 'key-account-manager': 4 }, tag: '强结果高薪驱动' },
      { id: 'm27-b', label: '能接受合理业务 KPI，希望底薪稳健 + 有绩效奖金和成长空间', roleWeights: { 'overseas-influencer-ops': 4, 'ecommerce-ops': 3, 'customer-success-manager': 4, 'product-manager': 4, 'campaign-ops': 3, 'project-manager': 3 } },
      { id: 'm27-c', label: '不喜欢纯销售逼单压力，更想靠专业技术、设计或质量能力拿固定高薪', roleWeights: { 'software-engineer': 5, 'ui-ux-designer': 5, 'qa-engineer': 5, 'visual-brand-designer': 4, 'data-analyst': 4 } },
    ],
  },
  {
    id: 'm28',
    num: 28,
    axis: 'PRACTICAL',
    axisLabel: '维度 5/5 · 互联网赛道与技能校准',
    title: '如果把互联网工作简化成 4 种日常核心动作，你最愿意每天花 6 小时做哪一种？',
    options: [
      { id: 'm28-a', label: '盯投放 ROI / 店铺转化漏斗 / 拆爆款素材，把钱变成更多钱', roleWeights: { 'overseas-media-buying': 5, 'ecommerce-ops': 5, 'domestic-media-buying': 4, 'data-analyst': 2 } },
      { id: 'm28-b', label: '发英文开发信建联红人、做内容种草、控直播间或管社群留存', roleWeights: { 'overseas-influencer-ops': 5, 'content-brand-marketing': 4, 'live-commerce-ops': 4, 'user-community-ops': 4, 'campaign-ops': 3 } },
      { id: 'm28-c', label: '拜访企业老板谈合作、做定制方案报价或服务头部大客户续费', roleWeights: { 'business-sales': 5, 'key-account-manager': 5, 'customer-success-manager': 5 } },
      { id: 'm28-d', label: '画原型、做视觉界面、写代码、查 Bug 或拉跨部门排期甘特图', roleWeights: { 'product-manager': 5, 'software-engineer': 5, 'ui-ux-designer': 5, 'visual-brand-designer': 4, 'qa-engineer': 5, 'project-manager': 5 } },
    ],
  },
  {
    id: 'm29',
    num: 29,
    axis: 'PRACTICAL',
    axisLabel: '维度 5/5 · 求职阶段校准',
    title: '你目前所处的年级 / 求职阶段是？',
    options: [
      { id: 'm29-intern', label: '大二 / 大三 / 研一在读，急需拿下第一段高含金量垂直实习', roleWeights: {}, tag: 'INTERN_STAGE' },
      { id: 'm29-grad', label: '应届毕业生（春招 / 秋招），目标是直接拿下高薪全职 Offer', roleWeights: {}, tag: 'FULLTIME_STAGE' },
      { id: 'm29-switch', label: '毕业 1–2 年职场新人，想转行切入更有前景的高薪赛道', roleWeights: { 'business-sales': 2, 'overseas-media-buying': 2, 'ecommerce-ops': 2, 'overseas-influencer-ops': 2 }, tag: 'FULLTIME_STAGE' },
      { id: 'm29-early', label: '大一或提前探索，想先看清方向和技能树提前布局', roleWeights: {}, tag: 'INTERN_STAGE' },
    ],
  },
  {
    id: 'm30',
    num: 30,
    axis: 'PRACTICAL',
    axisLabel: '维度 5/5 · 当前核心卡点',
    title: '最后一步：目前最困扰你的求职卡点是什么？',
    options: [
      { id: 'm30-a', label: '简历投出去经常已读不回，零实习 / 经历平淡不知道怎么写', roleWeights: {}, tag: 'RESUME_PAIN' },
      { id: 'm30-b', label: '对岗位具体干什么、面试会问什么心里没底，缺系统资料', roleWeights: {}, tag: 'KNOWLEDGE_PAIN' },
      { id: 'm30-c', label: '能拿到一些面试但老是挂在业务追问或谈薪，缺人带练复盘', roleWeights: {}, tag: 'COACHING_PAIN' },
    ],
  },
];

export interface MbtiAxisStat {
  leftCode: MbtiPole;
  leftName: string;
  rightCode: MbtiPole;
  rightName: string;
  leftPct: number;
  rightPct: number;
  winner: MbtiPole;
}

export interface MbtiResult {
  mbtiCode: string;
  profile: MbtiProfile;
  axisStats: MbtiAxisStat[];
  top1: RoleData;
  top2: RoleData;
  top3: RoleData;
  reasons: string[];
  isInternshipSeeker: boolean;
  painTag: string;
  shareText: string;
}

export function calculateMbtiResult(answers: Record<string, string>): MbtiResult {
  const poleScores: Record<MbtiPole, number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  const roleScores: Record<string, number> = {};
  for (const r of ROLES) roleScores[r.slug] = 0;

  let isInternshipSeeker = false;
  let painTag = 'KNOWLEDGE_PAIN';
  const collectedTags: string[] = [];

  for (const q of MBTI_30_QUESTIONS) {
    const optId = answers[q.id];
    const opt = q.options.find((o) => o.id === optId);
    if (!opt) continue;

    if (opt.pole) {
      poleScores[opt.pole] += opt.poleScore ?? 1;
    }
    if (opt.roleWeights) {
      for (const [slug, w] of Object.entries(opt.roleWeights)) {
        if (typeof w === 'number' && slug in roleScores) {
          roleScores[slug] += w;
        }
      }
    }
    if (opt.tag === 'INTERN_STAGE') isInternshipSeeker = true;
    if (opt.tag === 'RESUME_PAIN' || opt.tag === 'KNOWLEDGE_PAIN' || opt.tag === 'COACHING_PAIN') {
      painTag = opt.tag;
    } else if (opt.tag && !opt.tag.endsWith('_STAGE')) {
      collectedTags.push(opt.tag);
    }
  }

  const calcAxis = (
    leftCode: MbtiPole,
    leftName: string,
    rightCode: MbtiPole,
    rightName: string
  ): MbtiAxisStat => {
    const l = poleScores[leftCode];
    const r = poleScores[rightCode];
    const total = l + r || 1;
    const leftPct = Math.round((l / total) * 100);
    const rightPct = 100 - leftPct;
    const winner = l >= r ? leftCode : rightCode;
    return { leftCode, leftName, rightCode, rightName, leftPct, rightPct, winner };
  };

  const axisStats: MbtiAxisStat[] = [
    calcAxis('E', '外向破冰', 'I', '内向深潜'),
    calcAxis('S', '实操落地', 'N', '趋势洞察'),
    calcAxis('T', '理性数据', 'F', '共情内容'),
    calcAxis('J', '排期掌控', 'P', '敏捷应变'),
  ];

  const mbtiCode = axisStats.map((a) => a.winner).join('');
  const profile = MBTI_PROFILES[mbtiCode] || MBTI_PROFILES.ENTJ;

  // 将 MBTI 天赋倾向融合进 18 岗总分（保证既符合 MBTI 又严格尊重英语/硬技能现实条件）
  profile.bestRoleSlugs.forEach((slug, idx) => {
    if (slug in roleScores) {
      roleScores[slug] += idx === 0 ? 5 : idx === 1 ? 4 : 3;
    }
  });

  const sorted = [...ROLES].sort((a, b) => {
    const diff = (roleScores[b.slug] || 0) - (roleScores[a.slug] || 0);
    if (diff !== 0) return diff;
    return Number(b.isFeaturedCoaching) - Number(a.isFeaturedCoaching);
  });

  const top1 = sorted[0];
  const top2 = sorted[1];
  const top3 = sorted[2];

  const reasons: string[] = [
    `你的 ${mbtiCode}（${profile.archetype}）特质：${profile.superpower}`,
    collectedTags.length > 0
      ? `结合你的实战画像（${collectedTags.join(' + ')}），「${top1.name}」的日常工作与考核机制和你高度同频。`
      : `「${top1.name}」目前在 2026 年市场需求旺盛，应届起薪区间 ${top1.entrySalaryBadge}，成长轨迹清晰。`,
    isInternshipSeeker
      ? `你当前处于寻找垂直实习的关键期，建议围绕「${top1.shortName}」先做 1 份专属实操 Demo 破除零实习门槛。`
      : `对照「${top1.name}」详情页的沉浸式一天、学习路线与高频面试题准备，能快速拉开与普通海投者的差距。`,
  ];

  const shareText = `刚测完 30 题互联网职业 MBTI：我是【${mbtiCode} · ${profile.archetype}】！最匹配岗位 Top1：${top1.name}（${top1.entrySalaryBadge}），备选：${top2.name} / ${top3.name}。`;

  return {
    mbtiCode,
    profile,
    axisStats,
    top1,
    top2,
    top3,
    reasons,
    isInternshipSeeker,
    painTag,
    shareText,
  };
}
