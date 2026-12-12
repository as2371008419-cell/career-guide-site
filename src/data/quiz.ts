import { ROLES, type RoleData } from './roles';

export interface QuizOption {
  id: string;
  label: string;
  sublabel: string;
  /** 各岗位 slug 权重分 */
  weights: Partial<Record<string, number>>;
  /** 命中时可用于生成个性化匹配理由 */
  reasonSnippet?: string;
}

export interface QuizQuestion {
  id: string;
  step: number;
  title: string;
  subtitle: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1-motivation',
    step: 1,
    title: '哪一种工作成果最能让你有成就感？',
    subtitle: '选最贴近你直觉的一项，没有标准答案',
    options: [
      {
        id: 'q1-a',
        label: '做出好用的产品功能',
        sublabel: '看到自己设计或写出来的功能被成千上万人使用',
        weights: {
          'product-manager': 5,
          'software-engineer': 5,
          'ui-ux-designer': 4,
          'data-analyst': 2,
        },
        reasonSnippet: '你享受从 0 到 1 打磨产品体验与解决复杂问题的深层成就感',
      },
      {
        id: 'q1-b',
        label: '通过投放或达人把流量爆起来',
        sublabel: '盯着爆款素材或网红视频跑出百万曝光与正 ROI',
        weights: {
          'overseas-media-buying': 5,
          'overseas-influencer-ops': 5,
          'content-brand-marketing': 4,
        },
        reasonSnippet: '你对流量杠杆与增长爆量有天然敏感度，非常适合前端获客赛道',
      },
      {
        id: 'q1-c',
        label: '盯着转化把货卖爆',
        sublabel: '优化商品详情页、活动与社群复购，看着 GMV 一路飙升',
        weights: {
          'ecommerce-ops': 5,
          'user-community-ops': 4,
          'campaign-ops': 4,
          'overseas-media-buying': 2,
        },
        reasonSnippet: '你注重精细化转化闭环，擅长把每一波流量变成真实成交与复购',
      },
      {
        id: 'q1-d',
        label: '和人谈判拿下大单',
        sublabel: '搞定关键决策人、签下高客单合同并拿到丰厚提成',
        weights: {
          'business-sales': 5,
          'key-account-manager': 5,
          'overseas-influencer-ops': 2,
        },
        reasonSnippet: '你喜欢直接和人博弈拿大结果，具备商业变现岗最稀缺的进攻性',
      },
    ],
  },
  {
    id: 'q2-skills',
    step: 2,
    title: '你平时更享受使用哪一类能力与工具？',
    subtitle: '顺着天赋选岗，成长速度往往快 3 倍',
    options: [
      {
        id: 'q2-a',
        label: '喜欢看数据报表与 ROI',
        sublabel: '擅长用 Excel / SQL 发现数字背后的增长规律与异常',
        weights: {
          'overseas-media-buying': 5,
          'data-analyst': 5,
          'ecommerce-ops': 4,
        },
        reasonSnippet: '你的数据敏感度与算账思维，是高薪增长与商业化岗的核心护城河',
      },
      {
        id: 'q2-b',
        label: '喜欢跨文化英语沟通与社交',
        sublabel: '乐于和不同背景的人打交道、发英文邮件或商务谈判',
        weights: {
          'overseas-influencer-ops': 5,
          'business-sales': 4,
          'key-account-manager': 4,
          'user-community-ops': 2,
        },
        reasonSnippet: '你的跨文化沟通与人际破冰优势，能直接放大出海与商务岗的成交效率',
      },
      {
        id: 'q2-c',
        label: '喜欢拆解爆款内容与审美',
        sublabel: '爱刷小红书 / TikTok，对视觉质感、标题钩子和情绪共鸣敏感',
        weights: {
          'content-brand-marketing': 5,
          'ui-ux-designer': 4,
          'overseas-influencer-ops': 3,
          'campaign-ops': 3,
          'ecommerce-ops': 2,
        },
        reasonSnippet: '你的网感与视觉/内容审美，能帮你迅速产出高点击、高转化的作品',
      },
      {
        id: 'q2-d',
        label: '喜欢逻辑梳理与写代码 / 画原型',
        sublabel: '享受把复杂需求抽象成清晰结构、代码或交互流程图',
        weights: {
          'software-engineer': 5,
          'product-manager': 5,
          'data-analyst': 3,
          'ui-ux-designer': 3,
        },
        reasonSnippet: '你具备扎实的结构化逻辑抽象能力，非常适合产研核心链路',
      },
    ],
  },
  {
    id: 'q3-kpi',
    step: 3,
    title: '你对业绩指标（KPI）和工作节奏的态度是？',
    subtitle: '提前匹配压力偏好，避免入职三个月就想跑路',
    options: [
      {
        id: 'q3-a',
        label: '越有提成和明确 KPI 越兴奋',
        sublabel: '希望收入和个人业绩强挂钩，凭真本事快速拿高薪',
        weights: {
          'business-sales': 5,
          'overseas-media-buying': 4,
          'ecommerce-ops': 4,
          'key-account-manager': 3,
        },
        reasonSnippet: '你拥抱强结果导向与高提成机制，能在离钱最近的业务岗快速突围',
      },
      {
        id: 'q3-b',
        label: '接受一定数据指标，但更看重成长',
        sublabel: '愿意扛业务目标，同时希望积累可复用的行业方法论',
        weights: {
          'overseas-influencer-ops': 4,
          'product-manager': 4,
          'campaign-ops': 4,
          'user-community-ops': 4,
          'content-brand-marketing': 3,
          'data-analyst': 3,
        },
        reasonSnippet: '你兼顾结果意识与长期能力沉淀，适合兼顾业务实战与体系成长的方向',
      },
      {
        id: 'q3-c',
        label: '偏爱稳定迭代，不喜欢纯销售压力',
        sublabel: '更喜欢专注专业深度，按版本节奏稳步交付高质量成果',
        weights: {
          'software-engineer': 5,
          'ui-ux-designer': 5,
          'data-analyst': 4,
          'product-manager': 3,
          'user-community-ops': 2,
        },
        reasonSnippet: '你更适合以专业技能壁垒立身、节奏可控的产研与体验类岗位',
      },
    ],
  },
  {
    id: 'q4-background',
    step: 4,
    title: '你目前的专业背景与英语水平更接近？',
    subtitle: '结合当下起跑线，帮你选出胜率最高的切入口',
    options: [
      {
        id: 'q4-a',
        label: '英语较好（六级 / 口语不错）想吃出海红利',
        sublabel: '希望用外语优势切入竞争更小、薪资更高的全球化赛道',
        weights: {
          'overseas-influencer-ops': 5,
          'overseas-media-buying': 5,
          'key-account-manager': 2,
        },
        reasonSnippet: '你的英语能力叠加 2026 出海红利，能避开国内纯内卷赛道实现弯道超车',
      },
      {
        id: 'q4-b',
        label: '商科 / 文科无技术背景，想快速入行',
        sublabel: '不写代码，希望凭商业敏感度、执行力和沟通力拿到不错起薪',
        weights: {
          'ecommerce-ops': 4,
          'business-sales': 4,
          'content-brand-marketing': 4,
          'user-community-ops': 4,
          'campaign-ops': 4,
          'overseas-influencer-ops': 3,
          'overseas-media-buying': 3,
        },
        reasonSnippet: '该岗位对非技术与普通本科背景极度友好，重实战结果而不死卡出身',
      },
      {
        id: 'q4-c',
        label: '理工科或设计专业，有对应硬技能',
        sublabel: '具备编程、统计分析、SQL 或设计软件基础，想发挥专业壁垒',
        weights: {
          'software-engineer': 5,
          'ui-ux-designer': 5,
          'data-analyst': 5,
          'product-manager': 4,
        },
        reasonSnippet: '你能充分放大自身理工 / 设计硬技能壁垒，拿到更高的起点薪资',
      },
      {
        id: 'q4-d',
        label: '毕业 1–2 年，想转行涨薪',
        sublabel: '不想再耗在低薪传统岗，想借可迁移能力切入高薪互联网业务线',
        weights: {
          'business-sales': 4,
          'overseas-media-buying': 4,
          'ecommerce-ops': 4,
          'key-account-manager': 3,
          'overseas-influencer-ops': 3,
        },
        reasonSnippet: '该岗位极适合职场新人转行切入，通过简历重构与实操 Demo 可快速拿面邀',
      },
    ],
  },
  {
    id: 'q5-urgency',
    step: 5,
    title: '你目前的求职紧迫度是？',
    subtitle: '最后一步，马上生成你的专属匹配报告',
    options: [
      {
        id: 'q5-a',
        label: '正在投简历，但经常已读不回',
        sublabel: '急需排查简历痛点、补齐岗位作品集并快速约到面试',
        weights: {},
      },
      {
        id: 'q5-b',
        label: '准备 1–3 个月内拿下高薪 Offer',
        sublabel: '有明确时间表，希望系统备考、刷透高频面试题并冲刺谈薪',
        weights: {},
      },
      {
        id: 'q5-c',
        label: '还在大一大二，提前了解规划',
        sublabel: '想先看清行业薪资与技能树，利用寒暑假积累高含金量实习',
        weights: {},
      },
    ],
  },
];

export interface QuizResult {
  top1: RoleData;
  top2: RoleData;
  matchPercent: number;
  reasons: string[];
  urgencyAdvice: string;
}

export function calculateQuizResult(selectedOptionIds: Record<string, string>): QuizResult {
  const scores: Record<string, number> = {};
  for (const role of ROLES) {
    scores[role.slug] = 0;
  }

  const pickedOptions: QuizOption[] = [];

  for (const q of QUIZ_QUESTIONS) {
    const optId = selectedOptionIds[q.id];
    const opt = q.options.find((o) => o.id === optId);
    if (!opt) continue;
    pickedOptions.push(opt);
    for (const [slug, weight] of Object.entries(opt.weights)) {
      if (typeof weight === 'number' && slug in scores) {
        scores[slug] += weight;
      }
    }
  }

  // 排序：分数高优先；同分时优先推荐主理人深耕的 4 大高光岗位
  const sorted = [...ROLES].sort((a, b) => {
    const diff = (scores[b.slug] || 0) - (scores[a.slug] || 0);
    if (diff !== 0) return diff;
    return Number(b.isFeaturedCoaching) - Number(a.isFeaturedCoaching);
  });

  const top1 = sorted[0];
  const top2 = sorted[1];

  // 提取最多 3 条个性化匹配理由
  const reasons: string[] = [];
  for (const opt of pickedOptions) {
    if (opt.reasonSnippet && (opt.weights[top1.slug] || 0) >= 3) {
      reasons.push(opt.reasonSnippet);
    }
  }
  while (reasons.length < 3) {
    const fallback = [
      `「${top1.name}」在 2026 年市场需求稳定，应届起薪区间约 ${top1.entrySalaryBadge}`,
      top1.pros[0],
      `对照岗位详情页的 0–1 备考清单与 10 道高频面试题准备，能快速拉开与同龄人差距`,
    ];
    const nextReason = fallback[reasons.length];
    if (nextReason && !reasons.includes(nextReason)) {
      reasons.push(nextReason);
    } else {
      break;
    }
  }

  const urgencyId = selectedOptionIds['q5-urgency'];
  let urgencyAdvice =
    '建议立刻对照该岗位的 0–1 备考清单梳理经历，先把简历按 STAR 法则量化重构，再结合高频 10 题模拟演练。';
  if (urgencyId === 'q5-a') {
    urgencyAdvice =
      '投递已读不回 80% 卡在“简历没对齐岗位关键词 + 缺少量化亮点”。建议先立刻重构简历，并附 1 页岗位拆解 Demo 破局。';
  } else if (urgencyId === 'q5-b') {
    urgencyAdvice =
      '1–3 个月是冲刺 Offer 的黄金窗口：前 2 周搞定简历与 Demo，第 3–6 周密集投递并复盘每一场面试，谈薪阶段稳稳拿结果。';
  } else if (urgencyId === 'q5-c') {
    urgencyAdvice =
      '大一大二提前看清赛道已经领先 90% 同龄人！建议先按该岗位技能树补齐核心工具，寒暑假争取 1 段垂直实习或自建项目。';
  }

  const topScore = scores[top1.slug] || 8;
  const matchPercent = Math.min(97, Math.max(88, 84 + Math.round(topScore * 0.7)));

  return {
    top1,
    top2,
    matchPercent,
    reasons: reasons.slice(0, 3),
    urgencyAdvice,
  };
}
