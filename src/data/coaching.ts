export interface ResumeAnnotation {
  original: string;
  problem: string;
  improved: string;
  mentorNote: string;
}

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
  /** 预留真实微信报喜截图路径（例如 "/offers/offer-1.png"），不填则显示脱敏卡片 */
  screenshotUrl?: string;
}

export const RESUME_CASES: ResumeCase[] = [
  {
    id: 'case-ua',
    tabLabel: '双非零实习 → 海外投放',
    studentBg: '双非二本 · 英语专业 · 0 商业实习',
    targetRole: '海外投放专员（出海工具 App）',
    resultBadge: '2 周拿 4 场面试 · 入职深圳 11.5k',
    summary: '原简历全是学生会打杂与家教经历，投 40 份零回复；通过深挖自媒体运营与自建竞品拆解 Demo，重构成准投放视角简历。',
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
    summary: '原简历只写了“帮表姐网店做过客服、英语六级 530”，完全没体现建联和谈判能力；重构后突出外语沟通与批量资源拓展潜力。',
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
    summary: '原简历全是“安排会议、整理档案”的被动执行描述，转商务岗屡屡被拒；深挖其过去拉家长续费与外部供应商砍价经历，重塑结果导向人设。',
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
];

export const COACHING_STEPS: CoachingStep[] = [
  {
    step: '01',
    title: '精准选岗与信息差扫盲',
    desc: '结合你的学历、外语与性格，避开血汗外包和夕阳岗，锁定最匹配的高潜垂类方向与目标城市公司白名单。',
  },
  {
    step: '02',
    title: '简历深度重构 + 实操 Demo',
    desc: '1v1 深挖过往经历，用 STAR 法则量化成果；零实习同学手把手带你做 1 份行业拆解 Demo，拉高简历初筛通过率。',
  },
  {
    step: '03',
    title: '面试拆解与 1v1 实战模拟',
    desc: '按真实业务面标准做压力追问模拟，逐题重构答题框架与反问清单，每次真实面试后立刻复盘迭代。',
  },
  {
    step: '04',
    title: 'Offer 对比、谈薪与入职避坑',
    desc: '帮你核对底薪/绩效/提成口径，制定多 Offer 谈薪博弈话术，并指导入职前 30 天快速站稳脚跟。',
  },
];

export const OFFER_WALL: OfferCard[] = [
  {
    id: 'offer-1',
    eduTag: '双非本科 · 25 届应届',
    bgNote: '零实习转行 · 陪跑 28 天上岸',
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
    bgNote: '1v1 垂类陪跑上岸',
    role: '出海广告商务拓展（BD）',
    city: '上海',
    salaryRange: '12k 无责底薪 + 阶梯提成',
    quote: '原本差点签了一家纯电销坑公司，老师帮我把关筛掉了，重新准备后进了头部出海代理，谈薪还多要了 1.5k。',
  },
  {
    id: 'offer-4',
    eduTag: '民办二本 · 26 届大四',
    bgNote: '简历精修上岸暑期转正',
    role: '跨境电商运营（Amazon）',
    city: '杭州',
    salaryRange: '9.5k + 绩效奖金',
    quote: '99.9 元改完简历真的值哭，以前根本不知道要把闲鱼和社团经历写成漏斗和 ROI，改完 Boss 回复率肉眼可见暴涨。',
  },
];
