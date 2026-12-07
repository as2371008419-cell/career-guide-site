import type { RoleData } from './roles';

export interface DayTimelineItem {
  time: string;
  title: string;
  detail: string;
}

export interface LearningPhase {
  week: string;
  title: string;
  deliverable: string;
}

export interface PackTeaserItem {
  question: string;
  visibleSnippet: string;
  lockedHint: string;
}

export interface RoleImmersiveExtra {
  typicalDay: DayTimelineItem[];
  careerPath: string[];
  learningRoadmap: LearningPhase[];
  packTitle: string;
  packContents: string[];
  packTeasers: PackTeaserItem[];
}

// 为核心高光岗及代表岗位定制精细沉浸式日程与资料剧透，其余岗位自动基于其真实数据生成高质量专属沉浸内容
const CUSTOM_IMMERSIVE: Partial<Record<string, RoleImmersiveExtra>> = {
  'overseas-media-buying': {
    typicalDay: [
      { time: '09:30', title: '看盘止损与预算微调', detail: '打开 Meta Ads / Google Ads（UAC）核对昨夜欧美高峰消耗、CPI 与 D0 ROAS，第一时间关停跑偏计划，给达标计划加 20% 预算。' },
      { time: '11:00', title: '刷爆款竞品 + 写脚本 Brief', detail: '在 Meta Ad Library / 广大大扒 10 条出海工具或短剧常青素材，拆解前 3 秒钩子并给设计师/剪辑师下发新测试脚本。' },
      { time: '14:30', title: '批量上新测试与国家拓量', detail: '搭建新素材测试组，按 T1（欧美日）与 T3（拉美东南亚）分层测出价，检查 AppsFlyer 归因事件回传无异常。' },
      { time: '17:00', title: '跨部门数据复盘与变现对齐', detail: '用 Excel 透视表输出分渠道周报，和产品/商业化同事对齐：近期回收波动是因为素材衰退还是产品内 eCPM 掉了。' },
      { time: '18:30', title: '设好夜间自动止损规则下班', detail: '配置防超花自动规则（如消耗超 $50 且无转化自动暂停），安心收工，晚上睡前顺手看一眼大盘即可。' },
    ],
    careerPath: ['助理优化师（9k–14k）', '中级海外 UA（15k–25k）', '资深优化师 / UA 组长（25k–45k）', '增长负责人 / 独立出海操盘手（50W+）'],
    learningRoadmap: [
      { week: '第 1 周 · 底层认知', title: '吃透投放公式与平台机制', deliverable: '手推 CPI/ROAS 公式 + 拿下免费 Google Ads 官方认证' },
      { week: '第 2 周 · 作品集破局', title: '竞品素材拆解与报表实操', deliverable: '输出 1 份《目标公司竞品 10 条爆款素材拆解 Demo》' },
      { week: '第 3 周 · 面试冲刺', title: '高频异常排查与模拟演练', deliverable: '吃透本岗位 30 道真实追问逐字稿 + 反问清单' },
    ],
    packTitle: '《海外投放（UA）校招/转行实战资料包》',
    packContents: [
      '海外投放高频 30 题逐字高分答案（含 UAC/Meta 扩量、低 CPI 低回收排查完整话术）',
      '1 份可直接套用的《出海 App 竞品素材拆解 Demo》PPT/文档模板（零实习拿面邀神器）',
      '海外投放专用 Excel 分日 ROI / 留存复盘看板公式表',
      '海外投放定制 Word（.docx）简历范本 + 2026 深圳/广州/北京优质出海公司白名单',
    ],
    packTeasers: [
      {
        question: '【真题剧透 01】如果老板给你 1 万美元冷启动一款新出海工具 App，前 14 天预算怎么切分？',
        visibleSnippet: '高分切入框架：切忌第一周就把预算全砸进美国 T1 市场！标准打法按“基建校验（5%）→ 3 组差异化素材测 CTR/CPI 基线（25%）→ 筛选胜出素材切换 tCPA/tROAS 事件优化（40%）...',
        lockedHint: '含完整 14 天分日预算分配表、止损红线设定数值与面试官追问“学习期怎么过”逐字回答',
      },
      {
        question: '【真题剧透 02】Google UAC 加预算 50% 后成本暴涨 2 倍，你怎么向老板汇报并止损？',
        visibleSnippet: '高分切入框架：先承认单次调幅超过 20%–30% 触发算法重新学习，不要立刻把预算砍回原点导致二次震荡；应先排查分版位（Search/Display/YouTube）及分素材消耗占比...',
        lockedHint: '含完整向上汇报 3 句话模板 + 4 步账户止血实操清单（完整版资料包内解锁）',
      },
    ],
  },
  'overseas-influencer-ops': {
    typicalDay: [
      { time: '09:30', title: '收割昨夜欧美红人邮件回复', detail: '因为时差，早上邮箱里往往躺着 10–20 封欧美达人回复。第一时间给意向达人砍价、确认合作模式并推进签约。' },
      { time: '11:00', title: '批量挖掘精准红人 & 发开发信', detail: '用 Kalodata / FastMoss / TikTok 相似推荐筛选 40 位美区高互动 KOC，剔除刷粉账号后发送个性化英文开发信。' },
      { time: '14:30', title: '寄样履约跟进与审核视频脚本', detail: '核对海外仓物流签收状态，温和催促已签收达人交初稿，审核视频里产品核心卖点与挂车动作是否到位。' },
      { time: '16:30', title: '复盘爆款视频 & 申请投流授权码', detail: '追踪已发布视频的播放量与小黄车 GMV，找跑出高转化的达人拿 Spark Ads 授权码交给投放团队二次放大。' },
      { time: '18:00', title: '沉淀达人 CRM 看板与次日排期', detail: '在飞书多维表格更新每位达人的谈判进度与报价底价，整理明天重点跟进名单。' },
    ],
    careerPath: ['初级海外媒介（8k–13k）', '大区 KOL 经理（13k–22k）', '海外 PR / 红人负责人（22k–38k）', '跨境品牌营销总监 / 红人代理创业（40W+）'],
    learningRoadmap: [
      { week: '第 1 周 · 生态认知', title: '吃透 TikTok / IG / YouTube 鉴真法', deliverable: '掌握 3 招识破刷粉达人 + 4 种红人结算谈价模式' },
      { week: '第 2 周 · 作品集破局', title: '亲手搭建 20 位红人评估表', deliverable: '输出《美区 20 位高互动 KOC 建联表 + 3 套英文开发信》' },
      { week: '第 3 周 · 面试冲刺', title: '高频谈价与催稿压力模拟', deliverable: '吃透红人砍价、白嫖样品防坑与低回复排查 30 题逐字稿' },
    ],
    packTitle: '《海外达人媒介（KOL）校招/转行实战资料包》',
    packContents: [
      '海外达人媒介高频 30 题逐字高分答案（含砍价、催稿、纯佣金建联实战话术）',
      '可直接发给欧美红人的 12 套高回复率英文开发信 / Follow-up / 砍价邮件模板',
      '《20 位海外垂类达人筛选与数据鉴真评估表》面试作品集 Excel 模板',
      '海外媒介定制 Word（.docx）简历范本 + 2026 深圳/广州/杭州头部跨境 DTC 品牌名单',
    ],
    packTeasers: [
      {
        question: '【真题剧透 01】达人 10 万粉张口报价 $1,200，远超你的 $400 预算，英文邮件怎么砍价又不把天聊死？',
        visibleSnippet: '高分切入框架：用“赞美内容 + 首单测试锚定 + 阶梯佣金置换”三段式：先夸对方最近一条视频的评论互动质感，说明首单测试预算有限，提议 $350 固定费 + 15% 高比例带货佣金...',
        lockedHint: '含完整地道英文砍价邮件逐字模板 + 3 套权益置换（Spark Ads / Story 打包）谈判话术',
      },
      {
        question: '【真题剧透 02】寄出去 30 份样品只有 6 个人发了视频，怎么从源头把寄样履约率拉到 60%+？',
        visibleSnippet: '高分切入框架：不要只靠事后狂催！必须前置筛查 3 个信号（近期商单密度、回复响应速度、历史带货履约分），并在寄样前明确确认发稿 DDL 与参考脚本...',
        lockedHint: '含完整防白嫖 5 步筛查 SOP + 3 封高情商英文催稿话术（资料包内解锁）',
      },
    ],
  },
  'ecommerce-ops': {
    typicalDay: [
      { time: '09:30', title: '生意参谋 / 亚马逊后台巡店盯盘', detail: '看昨日全店 GMV、访客数、转化率与差评预警，第一时间定位流量下跌或退款异常的主力链接。' },
      { time: '11:00', title: '调优站内推广（万相台 / 千川 / PPC）', detail: '关停高消耗不出单的废词与低点击主图，给高投产核心关键词加预算拉升自然搜索权重。' },
      { time: '14:00', title: '对接美工改主图与详情页卖点', detail: '结合竞品热销款与自家中差评高频痛点，输出清晰视觉 Brief 推动主力 SKU 转化率提升。' },
      { time: '16:30', title: '核对库存周转与大促活动报名', detail: '协同供应链确认爆款备货周期防断货，报名平台满减/秒杀活动并核算券后真实净利润。' },
      { time: '18:00', title: '更新单品盈亏模型与明日待办', detail: '记录当日推广费、退货预估与毛利结余，沉淀可复用的爆款测款记录。' },
    ],
    careerPath: ['运营助理（7k–11k）', '独立店铺运营（12k–20k）', '高级运营 / 运营主管（20k–38k）', '电商总监 / 独立跨境品牌创业（50W+）'],
    learningRoadmap: [
      { week: '第 1 周 · 商业算账', title: '吃透 GMV 漏斗与保本 ROI 公式', deliverable: '亲手用 Excel 搭出《单品盈亏与退货测算模型》' },
      { week: '第 2 周 · 店铺诊断', title: '拆解目标公司旗舰店体验报告', deliverable: '输出 1 份含 5 条可落地优化建议的《店铺诊断 Demo》' },
      { week: '第 3 周 · 面试冲刺', title: '新品破零、价格战与大促复盘', deliverable: '吃透电商运营 30 题逐字稿 + 高薪谈薪口径' },
    ],
    packTitle: '《电商运营（国内/跨境）校招实战资料包》',
    packContents: [
      '电商运营高频 30 题逐字高分答案（销量暴跌排查、新品破零 SOP、价格战应对全解析）',
      '可直接套用的《目标公司旗舰店诊断与优化报告》面试作品集模板',
      '电商运营必会《单品盈亏 & 保本 ROI 动态测算表》Excel 公式版',
      '电商运营定制 Word（.docx）简历范本 + 避开纯打杂小作坊的面试反问清单',
    ],
    packTeasers: [
      {
        question: '【真题剧透 01】主力爆款销售额本月突然掉 30%，面试官追问“你先看哪个数据”怎么答最专业？',
        visibleSnippet: '高分切入框架：先拆公式 GMV = 访客 × 转化率 × 客单价；第一时间先对比“行业大盘流量趋势”（排除季节/大促回落），再拆分自然搜索流量与付费流量占比...',
        lockedHint: '含完整 6 层下钻排查树状图 + 现场白板画图拿满分逐字示范',
      },
      {
        question: '【真题剧透 02】竞争对手同款恶意降价 20% 抢流量，除了跟着亏本降价还有什么高明打法？',
        visibleSnippet: '高分切入框架：建立“防御款引流 + 差异化组合装锁利润”双轨机制：用低毛利基础 SKU 截住比价流量，同时在主推款叠加低成本高感知赠品与极速售后背书...',
        lockedHint: '含完整 4 步价格战反击策略与真实跨境/天猫案例拆解（资料包内解锁）',
      },
    ],
  },
  'business-sales': {
    typicalDay: [
      { time: '09:30', title: '梳理商机漏斗（Pipeline）排优先级', detail: '打开 CRM 查看本周最接近签单的 A 类意向客户、待跟进的 B 类客户和今日需破冰的新增线索。' },
      { time: '10:30', title: '精准找 KP 破冰与邀约拜访', detail: '用企查查/领英/行业社群筛选出海或品牌老板，发高价值行业干货切入点约首次 15 分钟诊断通话。' },
      { time: '14:00', title: '客户需求诊断与方案提案谈判', detail: '用 SPIN 提问挖出客户真实增长/降本痛点，联合售前运营呈现定制化方案，化解价格异议推进签单。' },
      { time: '16:30', title: '推进合同回款与老客转介绍', detail: '跟进审批中的合同账期，顺手回访已合作满月且效果满意的老客，礼貌撬动同行转介绍。' },
      { time: '18:00', title: '复盘今日丢单/拒接录音', detail: '复盘 2 通没聊成的沟通，打磨开场白与异议应对脚本，确保明天转化率再涨一点。' },
    ],
    careerPath: ['初级 BD / 销售管培（8k–15k+提成）', 'KA 客户经理（15k–30k）', '高级 BD 经理 / 主管（25k–50k）', '商业化总监 / 合伙人（60W+）'],
    learningRoadmap: [
      { week: '第 1 周 · 防坑选赛道', title: '辨别优质 B2B 商务 vs 纯电销坑', deliverable: '锁定出海服务/SaaS/互联网商业化高薪赛道白名单' },
      { week: '第 2 周 · 话术武器库', title: '吃透 BANT 筛选与 SPIN 顾问提问', deliverable: '练熟 3 大经典异议处理 + “把笔卖给我”满分框架' },
      { week: '第 3 周 · 实战拿单面', title: '强目标感故事包装与压力模拟', deliverable: '用 STAR 重构说服/拉赞助经历 + 搞清无责底薪提成口径' },
    ],
    packTitle: '《B2B 商务销售（BD）高薪入行实战资料包》',
    packContents: [
      '商务销售高频 30 题逐字高分答案（卖笔测试、砍价反击、连拒 50 次心态调整全收录）',
      'B2B 高回复率冷启动破冰话术 + 6 大客户异议（太贵/已有供应商/再考虑）拆解宝典',
      '识别血汗电销坑 & 核对无责底薪/提成口径的《谈薪避坑核查表》',
      '商务销售定制 Word（.docx）简历范本（零经验/跨行转岗专用）',
    ],
    packTeasers: [
      {
        question: '【真题剧透 01】客户说“方案不错，但我们已经有稳定合作的供应商了”，怎么回应能成功破冰？',
        visibleSnippet: '高分切入框架：切忌贬低同行！用“备胎切入法”先夸对方眼光稳，提议“不替代您主供应商，只做您旺季或新业务的 B 计划试点”，顺势送一份对方忽略的行业诊断资料加微...',
        lockedHint: '含完整 3 轮微信/电话递进跟进话术逐字稿（资料包内解锁）',
      },
      {
        question: '【真题剧透 02】面试现场压力测试“把你手里这支笔卖给我”，怎么答能直接让销售总监拍板要你？',
        visibleSnippet: '高分切入框架：不要一上来背这支笔有多顺滑！先连续问 3 个场景与痛点问题（您签合同多还是做笔记多？之前最烦漏墨还是没质感？），锁死 1 个痛点精准报价促单...',
        lockedHint: '含完整对话逐字脚本 + 面试官故意刁难“我不需要笔”的绝杀反击话术',
      },
    ],
  },
};

export function getRoleImmersiveExtra(role: RoleData): RoleImmersiveExtra {
  const custom = CUSTOM_IMMERSIVE[role.slug];
  if (custom) return custom;

  // 为其余 14 个岗位基于其真实业务数据动态构建高质量沉浸式时间轴、成长路径与资料剧透
  const q1 = role.interviewQuestions[0];
  const q2 = role.interviewQuestions[3] || role.interviewQuestions[1];

  return {
    typicalDay: [
      {
        time: '09:45',
        title: '晨会对齐与核心指标巡检',
        detail: `快速查看团队昨日核心指标（${role.kpis[0]?.name}、${role.kpis[1]?.name}），明确今天最优先的 1–2 件高价值动作。`,
      },
      {
        time: '10:30',
        title: role.dailyTasks[0]?.title || '核心业务推进',
        detail: role.dailyTasks[0]?.description || '',
      },
      {
        time: '14:00',
        title: role.dailyTasks[1]?.title || '跨部门协同与方案落地',
        detail: role.dailyTasks[1]?.description || '',
      },
      {
        time: '16:30',
        title: role.dailyTasks[2]?.title || '复盘优化与沉淀',
        detail: role.dailyTasks[2]?.description || '',
      },
      {
        time: '18:15',
        title: '当日复盘与明日排期',
        detail: `将今日产出的数据、问题和改进点沉淀进飞书文档/看板，确保每一周都有可量化的成果写进个人履历。`,
      },
    ],
    careerPath: [
      `${role.expSalaries[0]?.subLabel}（${role.expSalaries[0]?.minK}k–${role.expSalaries[0]?.maxK}k）`,
      `${role.expSalaries[1]?.subLabel}（${role.expSalaries[1]?.minK}k–${role.expSalaries[1]?.maxK}k）`,
      `${role.expSalaries[2]?.subLabel}（${role.expSalaries[2]?.minK}k–${role.expSalaries[2]?.maxK}k）`,
      `业务专家 / 团队负责人（年包 45W+）`,
    ],
    learningRoadmap: [
      {
        week: '第 1 周 · 快速扫盲',
        title: `掌握 ${role.shortName} 核心指标与必备工具`,
        deliverable: `吃透 ${role.hardSkills.slice(0, 3).join('、')} 与核心考核 KPI`,
      },
      {
        week: '第 2 周 · 作品集破局',
        title: '打造 1 份面试官眼前一亮的实操 Demo',
        deliverable: role.prepChecklist[0]?.title || '完成 1 份针对目标公司的业务拆解报告',
      },
      {
        week: '第 3 周 · 简历与面试冲刺',
        title: 'STAR 量化简历重构 + 刷透高频追问',
        deliverable: `掌握本岗位高频面试逐字框架与高质量面试反问清单`,
      },
    ],
    packTitle: `《${role.name}求职实战资料包》（含于全岗位知识包）`,
    packContents: [
      `${role.name}高频面试 30 题逐字高分解析（含压轴追问与反问清单）`,
      `${role.shortName}专属面试作品集 / 实操 Demo 制作范例（零实习破局必备）`,
      `可直接修改的 ${role.shortName} 定制 Word（.docx）一页纸简历模板`,
      `完整 100 道通用校招面试逐字稿 + 2026 优质公司投递与面经复盘表`,
    ],
    packTeasers: [
      {
        question: `【真题剧透 01】${q1.question}`,
        visibleSnippet: `高分切入框架：${q1.framework.slice(0, 58)}...`,
        lockedHint: `完整版含逐字口播示范、常见踩坑避雷点与面试官连环追问应对（全岗位知识包解锁）`,
      },
      {
        question: `【真题剧透 02】${q2.question}`,
        visibleSnippet: `高分切入框架：${q2.framework.slice(0, 58)}...`,
        lockedHint: `完整版含真实业务案例数据演示 + 面试反问加分话术（全岗位知识包解锁）`,
      },
    ],
  };
}
