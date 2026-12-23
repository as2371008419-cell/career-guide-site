import { LifecycleStage, RoleData, ROLES } from './roles';

export type DemandTrendLevel = '高增长' | '稳健刚需' | 'AI重塑' | '高门槛竞争';

export interface RoleTrendMeta {
  slug: string;
  demandTrend: DemandTrendLevel;
  demandScore: number; // 1-100 行业景气度评分（仅作趋势参考）
  outlookSummary: string;
  aiImpact: string;
  freshGradAdvice: string;
  coreIndustryTag: string;
}

export interface IndustrySectorMeta {
  id: LifecycleStage;
  no: string;
  enTitle: string;
  title: string;
  subtitle: string;
  overview: string;
  futureDirection: string;
  keyMetrics: string;
  entryThreshold: string;
}

/** 四大互联网业务环节全景说明 */
export const INDUSTRY_SECTORS: IndustrySectorMeta[] = [
  {
    id: 'product-tech',
    no: '01',
    enTitle: 'PRODUCT & ENGINEERING',
    title: '产研设计与数据技术',
    subtitle: '把需求变成稳定、可用、可度量的产品与系统',
    overview:
      '涵盖产品、研发、测试、设计与数据分析，是互联网公司的技术与产品底座。校招更看重工程落地能力、结构化抽象与业务问题拆解，而不仅是单一工具熟练度。',
    futureDirection:
      '2026–2030 年纯手工编码、纯切图与纯取数需求持续收缩；懂 AI Coding 工作流、具备全栈视野或能做业务归因的复合型新人需求显著上升。',
    keyMetrics: '需求交付周期 / 线上故障率 / 核心功能渗透率 / 实验置信度',
    entryThreshold: '重视项目作品集、GitHub 实操、算法基础或完整产品文档（PRD）',
  },
  {
    id: 'growth',
    no: '02',
    enTitle: 'GROWTH & ACQUISITION',
    title: '流量增长与内容营销',
    subtitle: '在预算与算法规则下拿到可持续的高性价比新客',
    overview:
      '负责冷启动获客、内容种草、海外达人建联与国内信息流买量。岗位距离公司营收极近，反馈周期短，非常适合表达欲强或对数据敏感的同学。',
    futureDirection:
      '单一发帖或机械盯盘正在被自动化工具替代，真正稀缺的是“审美创意策划 + 数据复盘归因 + 跨文化沟通”的复合增长人才。',
    keyMetrics: 'CPA 获客成本 / ROI 回报率 / 互动转化率 / 达人履约单价',
    entryThreshold: '零基础可通过拆解竞品账号、独立运营小红书/TikTok 账号搭建作品集',
  },
  {
    id: 'operations',
    no: '03',
    enTitle: 'OPERATIONS & RETENTION',
    title: '平台运营与电商直播',
    subtitle: '把流量变成留存、复购与可复制的 GMV 流水',
    overview:
      '包括电商运营、直播运营、活动运营与用户社群运营。日常围绕货盘、机制、流量承接与用户生命周期展开，重执行更重复盘纪律。',
    futureDirection:
      '国内存量竞争加剧，运营岗位高度分化：单纯打杂执行容易内卷，能独立算清单品利润账、会跑通私域复购漏斗或跨境全托管逻辑的人才能稳定溢价。',
    keyMetrics: 'GMV 成交额 / 客单价 / 30 日留存率 / 活动 ROI / 退款率',
    entryThreshold: '校内社团活动策划、校园团购或个人电商店铺实操是最直接的加分项',
  },
  {
    id: 'monetization',
    no: '04',
    enTitle: 'COMMERCIAL & CLIENT SUCCESS',
    title: '商业变现与客户成功',
    subtitle: '围绕 B 端预算、续费与大客户长期价值拿结果',
    overview:
      '覆盖商务销售（BD）、大客户经理（KA）与客户成功（CSM）。在降本增效周期里，直接为公司带来现金流与 NRR 净留存的岗位始终保持刚需招聘。',
    futureDirection:
      '传统扫街式“话术销售”快速出局，企业更青睐懂产品架构、能帮客户算清 ROI 的“顾问型销售与客户成功”。',
    keyMetrics: '签单回款额 / 商机转化率 / NRR 净金额留存率 / 增购续费率',
    entryThreshold: '看重抗压韧性、逻辑推进能力、外呼与校园拉赞助或兼职成交记录',
  },
];

/** 被独立拆分至专题站的岗位标识 */
export const STANDALONE_ROLE_SLUGS = new Set(['overseas-media-buying']);

export function isStandaloneRole(slug: string): boolean {
  return STANDALONE_ROLE_SLUGS.has(slug);
}

/** 面向本站公益百科展示的 17 个核心岗位（海外投放已独立为专题站并单列引导） */
export const PUBLIC_ROLES: RoleData[] = ROLES.filter(
  (role) => !STANDALONE_ROLE_SLUGS.has(role.slug)
);

/** 各岗位 2026–2030 年行业需求、AI 影响与新人切入建议 */
export const ROLE_TRENDS: Record<string, RoleTrendMeta> = {
  'overseas-media-buying': {
    slug: 'overseas-media-buying',
    demandTrend: '高增长',
    demandScore: 90,
    coreIndustryTag: '工具 App / 跨境电商出海',
    outlookSummary: '出海业务核心现金流岗位，目前已独立拆分为专项站点提供深入指南。',
    aiImpact: 'AI 接管自动出价与基础排版，但预算策略与本地化素材洞察仍强依赖人。',
    freshGradAdvice: '可点击站内独立站外链查看完整海外投放专项知识库。',
  },
  'overseas-influencer-ops': {
    slug: 'overseas-influencer-ops',
    demandTrend: '高增长',
    demandScore: 88,
    coreIndustryTag: 'TikTok Shop / 出海品牌营销',
    outlookSummary: '跨境卖家与出海软件越来越依赖本土 KOL/KOC 建立信任背书，懂英文沟通与履约管理的新人长期紧缺。',
    aiImpact: 'AI 可辅助写初版英文开发信与翻译脚本，但红人谈判砍价、文化禁忌把控无法被自动化替代。',
    freshGradAdvice: '英语六级以上即可先用真实邮箱模拟建联 20 位海外博主并整理议价话术作为作品集。',
  },
  'ecommerce-ops': {
    slug: 'ecommerce-ops',
    demandTrend: '稳健刚需',
    demandScore: 80,
    coreIndustryTag: '国内货架电商 / 跨境平台',
    outlookSummary: '国内趋于存量精细化，跨境电商（Amazon/TikTok/Temu）仍具明显增量空间，是商科最稳健的入行通道之一。',
    aiImpact: 'AI 批量生成主图、多语言详情页和基础客服，运营核心竞争力转向“选品利润测算与站内外流量配比”。',
    freshGradAdvice: '不要只写“上架产品”，重点学会用 Excel 算清净利率、退货损耗与盈亏平衡点。',
  },
  'business-sales': {
    slug: 'business-sales',
    demandTrend: '稳健刚需',
    demandScore: 82,
    coreIndustryTag: 'SaaS / 出海服务 / 平台招商',
    outlookSummary: '直接决定公司现金流的岗位，任何行业周期都不缺招人，且不卡死专业背景，晋升只看签约战绩。',
    aiImpact: 'AI 帮助快速背调目标企业财报与生成拜访纪要，但关键决策人博弈与信任建立永远需要人与人沟通。',
    freshGradAdvice: '重点梳理“如何从 0 找到线索 → 挖掘对方痛点 → 推进成交”的完整闭环案例。',
  },
  'product-manager': {
    slug: 'product-manager',
    demandTrend: '高门槛竞争',
    demandScore: 76,
    coreIndustryTag: 'AI 应用 / 平台产品 / B端SaaS',
    outlookSummary: '纯功能堆砌型“画图 PM”HC 明显收紧，但具备 AI Workflow 理解或深入垂直行业的业务型产品经理需求旺盛。',
    aiImpact: 'Prompt 原型工具极大压缩画线框图时间，PM 核心价值转向“定义真问题、权衡投入产出比与推进跨部门上线”。',
    freshGradAdvice: '别交一份空洞的体验报告，试着针对某个痛点功能写出完整的异常流程、埋点指标与上线验证计划。',
  },
  'ui-ux-designer': {
    slug: 'ui-ux-designer',
    demandTrend: 'AI重塑',
    demandScore: 71,
    coreIndustryTag: '设计系统 / 跨端体验 / AI交互',
    outlookSummary: '单一美化图标与营销页的设计岗被压缩，理解前端组件规范（Figma Variables / Design Token）与 AI 交互范式更受青睐。',
    aiImpact: 'Midjourney 等工具替代初稿探索，设计师正转型为体验架构师与视觉风格把关人。',
    freshGradAdvice: '作品集只保留 3 个真正体现“发现体验问题 → 方案取舍 → 指标提升”的完整项目。',
  },
  'software-engineer': {
    slug: 'software-engineer',
    demandTrend: '高门槛竞争',
    demandScore: 84,
    coreIndustryTag: '基础架构 / 全栈工程 / AI工程化',
    outlookSummary: '大厂依然高薪争抢工程素养扎实的人才，但单纯 CRUD 岗位缩水；懂高并发、云原生及大模型应用工程化更具优势。',
    aiImpact: 'Copilot / Agent 显著提升单兵开发效率，面试更加注重底层原理、系统排障与代码架构判断力。',
    freshGradAdvice: '与其刷完 500 道偏题，不如做 1 个有真实并发压测或线上部署记录的工程项目。',
  },
  'data-analyst': {
    slug: 'data-analyst',
    demandTrend: 'AI重塑',
    demandScore: 75,
    coreIndustryTag: '商业分析 / 增长策略 / 风控分析',
    outlookSummary: '只会写 SQL 取数做日报的“表哥表姐”正在被 BI 与大模型替代，真正值钱的是从波动中提出可执行业务策略的人。',
    aiImpact: '自然语言转 SQL 已普及，分析师需向懂 AB 实验因果推断、业务模型搭建的策略伙伴升级。',
    freshGradAdvice: '写任何分析报告都要回答两件事：“指标为什么涨跌”以及“业务方明天具体改什么”。',
  },
  'content-brand-marketing': {
    slug: 'content-brand-marketing',
    demandTrend: 'AI重塑',
    demandScore: 72,
    coreIndustryTag: '新媒体矩阵 / 品牌公关 / 种草转化',
    outlookSummary: '预算越来越向能直接带货或带来自然搜索流量的实效内容倾斜，纯“自嗨文案”很难通过校招。',
    aiImpact: 'AI 可以量产平庸文案，唯独无法复制真实洞察、情绪共鸣与品牌独有调性。',
    freshGradAdvice: '亲自把一个垂类账号做到 3 条以上高赞笔记，比口头背诵一万字营销理论更有说服力。',
  },
  'user-community-ops': {
    slug: 'user-community-ops',
    demandTrend: '稳健刚需',
    demandScore: 70,
    coreIndustryTag: '私域留存 / 会员体系 / 工具社区',
    outlookSummary: '流量越贵，已有老用户的复购和口碑裂变越关键。中厂、消费品和知识付费团队对细腻的社群运营仍有稳定需求。',
    aiImpact: 'SOP 自动群发与标签系统已高度工具化，核心壁垒在于激活核心 KOC 与建立高粘性互动机制。',
    freshGradAdvice: '整理一段提升社群活跃或解决棘手客诉并促成复购的量化数据记录。',
  },
  'campaign-ops': {
    slug: 'campaign-ops',
    demandTrend: '高门槛竞争',
    demandScore: 68,
    coreIndustryTag: '节点大促 / 裂变玩法 / 跨端拉新',
    outlookSummary: '对资源整合、成本兜底和风险预案要求高，适合心思缜密且抗压强、享受项目落地成就感的同学。',
    aiImpact: 'AI 可生成创意活动方案，但跨研发/设计/财务排期协调与线上羊毛党风控仍须人工把舵。',
    freshGradAdvice: '哪怕只办过百人校内活动，也要用复盘视角算清触达人数、核心转化漏斗与突发应急方案。',
  },
  'key-account-manager': {
    slug: 'key-account-manager',
    demandTrend: '稳健刚需',
    demandScore: 78,
    coreIndustryTag: '企业级 SaaS / 品牌广告代理 / 云服务',
    outlookSummary: '客单价越大、交付链条越长，客户越需要专属顾问长期维护关系与深挖年度预算。',
    aiImpact: '几乎不受 AI 替代威胁，核心资产是行业人脉理解、高层同频沟通力与复杂方案交付协调。',
    freshGradAdvice: '应届生通常从 KA 助理/销售管培生切入，提前训练商业PPT撰写与结构化汇报能力。',
  },
  'qa-engineer': {
    slug: 'qa-engineer',
    demandTrend: '稳健刚需',
    demandScore: 77,
    coreIndustryTag: '自动化测试 / 质量效能 / AI评测',
    outlookSummary: '功能点测边缘化，但懂接口自动化、性能压测与大模型输出质量评测（LLM Eval）的测开岗位需求正在走高。',
    aiImpact: 'AI 辅助生成单测脚本，测试工程师更关注全链路稳定性保障与 CI/CD 质量门禁。',
    freshGradAdvice: '学好一门脚本语言（Python/JS）+ 接口抓包 + 自动化脚本 Demo，竞争优势远超纯手工测试简历。',
  },
  'visual-brand-designer': {
    slug: 'visual-brand-designer',
    demandTrend: 'AI重塑',
    demandScore: 69,
    coreIndustryTag: '视觉系统 / AIGC工作流 / 动态包装',
    outlookSummary: '传统平面海报产能过剩，熟悉 ComfyUI / Stable Diffusion 商业控图且保留强审美判断的视觉人才更稀缺。',
    aiImpact: '高度被 AIGC 工具重塑的岗位，不会用 AI 工作流会倍感吃力，会用则是十倍杠杆。',
    freshGradAdvice: '在作品集中展示“AI 生图探索 + 精细人工修图排版 + 商业落地效果”的完整能力链。',
  },
  'project-manager': {
    slug: 'project-manager',
    demandTrend: '高门槛竞争',
    demandScore: 74,
    coreIndustryTag: '产研交付 / 敏捷管理 / 软硬件协同',
    outlookSummary: '随着研发团队跨部门协同复杂度提高，具备技术理解力与风险前置意识的 TPM 仍是中大厂标配。',
    aiImpact: '会议纪要与排期跟踪已自动化，真实价值在于化解冲突、对齐关键路径与守住上线死线。',
    freshGradAdvice: '重点强调你如何把一个多人拖延项目拆分里程碑、暴露卡点并如期交付。',
  },
  'domestic-media-buying': {
    slug: 'domestic-media-buying',
    demandTrend: 'AI重塑',
    demandScore: 73,
    coreIndustryTag: '巨量千川 / 腾讯广点通 / 快手磁力',
    outlookSummary: '国内平台全站推、系统托管比例越来越高，单纯建计划调价空间变小，预算与内容（短视频脚本）深度融合。',
    aiImpact: '算法接管流量竞价，优化师必须懂“前 3 秒吸睛钩子 + 拍摄编导思维 + 商品毛利核算”。',
    freshGradAdvice: '多拆解 50 条爆款带货短视频的前 3 秒结构、痛点脚本与评论区转化话术。',
  },
  'live-commerce-ops': {
    slug: 'live-commerce-ops',
    demandTrend: '高增长',
    demandScore: 81,
    coreIndustryTag: '品牌自播间 / 跨境 TikTok Live',
    outlookSummary: '品牌自播与跨境直播仍处刚需扩容期，实战型场控中控向全盘直播统筹成长速度极快，薪资弹性大。',
    aiImpact: '数字人主要承接夜间闲时兜底，黄金时段高客单价成交与强互动节奏仍须真人与运营团队配合。',
    freshGradAdvice: '进实习前就准备好 3 份头部直播间的排品表拆解（引流款、利润款、憋单话术时机）。',
  },
  'customer-success-manager': {
    slug: 'customer-success-manager',
    demandTrend: '高增长',
    demandScore: 83,
    coreIndustryTag: 'B2B SaaS / 企业软件 / 云平台',
    outlookSummary: '行业从“疯狂拉新”转向“拼续费与增购”，客户成功（CSM）地位大幅提升，尤其适合有耐心、逻辑佳的沟通型人才。',
    aiImpact: 'AI 分流常见问题工单，CSM 将精力聚焦于上线陪跑落地、年度业务复盘（QBR）及增购商机挖掘。',
    freshGradAdvice: '突出你的同理心沟通、复杂步骤说明书编写能力，以及帮助别人真正用好工具的案例。',
  },
};

export function getRoleTrend(slug: string): RoleTrendMeta {
  return (
    ROLE_TRENDS[slug] ?? {
      slug,
      demandTrend: '稳健刚需',
      demandScore: 75,
      coreIndustryTag: '互联网通用业务',
      outlookSummary: '持续保持招聘需求，注重实战数据思维与 AI 工具结合能力。',
      aiImpact: '工具提效基础流程，核心竞争力在于业务判断与跨角色协同。',
      freshGradAdvice: '用一份量化后的实习/校园项目作品集证明你的解决实际问题能力。',
    }
  );
}

/** 面试后 30 分钟科学复盘 SOP（公益通用技能核心模块） */
export interface ReviewSopStep {
  step: string;
  timing: string;
  title: string;
  checklist: string[];
  outputTip: string;
}

export const POST_INTERVIEW_REVIEW_SOP: ReviewSopStep[] = [
  {
    step: '01',
    timing: '面完 10 分钟内',
    title: '趁热打铁：原文记录 5 类关键问题',
    checklist: [
      '不要依赖模糊记忆，立刻把面试官追问最久、皱眉停顿或反复确认细节的原话写下来。',
      '标记哪些问题是“常规破冰”，哪些是“核心能力硬拷问”。',
      '顺手记录面试官随口提到的团队当前痛点与业务现状（极佳的二面切入点）。',
    ],
    outputTip: '记录标准：能还原面试官 80% 原话提问即可，避免美化自己的当时反应。',
  },
  {
    step: '02',
    timing: '面完当天晚上',
    title: '卡壳诊断：区分真缺口与表达失误',
    checklist: [
      '类型 A（表达乱）：经历明明做过，但因为没有提前准备“结论前置 + 量化结果”导致听起来很水。',
      '类型 B（认知浅）：对岗位真实 KPI、行业常见商业模式、工具链了解停留在表面。',
      '类型 C（硬缺口）：明确缺乏某项核心技能（如不会用 SQL 建表或没做过真实 AB 实验）。',
    ],
    outputTip: '诊断目的：同一类卡壳绝不在下周的下一场面试里犯第二次。',
  },
  {
    step: '03',
    timing: '48 小时内',
    title: '题库重写：把卡壳题改成逐字稿',
    checklist: [
      '针对卡壳的问题，重新按 STAR 法则或 PREP（结论-理由-案例-总结）重写一版 90 秒逐字答案。',
      '对着手机录音读一遍，听听有没有口癖、啰嗦铺垫或没数字的空泛形容词。',
      '把新改好的答案并入个人《面试题库》，作为下次面试前 15 分钟必过清单。',
    ],
    outputTip: '实战验证：用这个复盘法坚持完 5 场面试，通过率通常会出现断层式上升。',
  },
  {
    step: '04',
    timing: '收到结果后',
    title: '建立漏斗档案：反推简历与选岗问题',
    checklist: [
      '投递多却无约面（转化率 <10%）→ 优先改简历关键词与前 3 行黄金摘要。',
      '一面常挂（转化率低）→ 优先优化 2 分钟自我介绍与核心项目深挖细节。',
      '二面/HR 面挂 → 重点补齐岗位长期规划、动机稳定性与薪资预期对齐。',
    ],
    outputTip: '可直接使用本站免费的《求职投递与面经复盘记录表（PDF/CSV）》做追踪。',
  },
];
