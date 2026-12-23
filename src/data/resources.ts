import downloadSizes from './downloadSizes.json';

export interface PreviewQuestionGroup {
  groupTitle: string;
  rangeLabel: string;
  questions: { num: number; text: string }[];
}

export const INTERVIEW_PREVIEW_30: PreviewQuestionGroup[] = [
  {
    groupTitle: '模块一：破冰与自我介绍',
    rangeLabel: '第 1–10 题',
    questions: [
      { num: 1, text: '请用 1–2 分钟做一个简洁且贴合本岗位的自我介绍。' },
      { num: 2, text: '请用 3 个关键词形容你自己，并分别给出 1 个具体事例支撑。' },
      { num: 3, text: '你觉得自己身上最被低估的一个核心优势是什么？' },
      { num: 4, text: '简历上哪一段经历是你最有成就感的？具体拿到了什么结果？' },
      { num: 5, text: '如果让你重新过一遍大学生活，你最想补齐哪方面的能力？' },
      { num: 6, text: '你的同学、老师或前同事通常会怎么评价你的做事风格？' },
      { num: 7, text: '你平时获取行业资讯、拆解优秀案例和学习新工具的渠道有哪些？' },
      { num: 8, text: '最近半年你主动自学并落地使用的一项新技能或工具是什么？' },
      { num: 9, text: '除了专业课，你在课余时间投入精力最多、坚持最久的一件事是什么？' },
      { num: 10, text: '用一句话说服我：为什么我们应该优先录用你而不是其他候选人？' },
    ],
  },
  {
    groupTitle: '模块二：简历经历与 STAR 深挖',
    rangeLabel: '第 11–25 题',
    questions: [
      { num: 11, text: '这段项目/实习最初的业务背景和核心目标（KPI）是什么？' },
      { num: 12, text: '在多人协作的项目里，哪一块是你独立负责并拿到结果的？' },
      { num: 13, text: '你简历上写的“转化率/播放量提升了 XX%”，这个数据是怎么统计的？基数是多少？' },
      { num: 14, text: '推进过程中遇到最大的卡点是什么？你当时对比了哪几种解法？' },
      { num: 15, text: '如果现在让你重做这个项目，你会重点优化哪三个环节？' },
      { num: 16, text: '有没有哪次你提出的方案被否定？你当时怎么沟通与调整的？' },
      { num: 17, text: '在没预算、没人手、时间极紧的情况下，你是怎么完成目标的？' },
      { num: 18, text: '你如何判断一件事真正做“成功”了？你的复盘习惯是什么？' },
      { num: 19, text: '请分享一次你主动发现问题并推动解决的经历（而不是等别人安排）。' },
      { num: 20, text: '这段经历里你犯过最大的错误是什么？后续如何避免再犯？' },
      { num: 21, text: '如果让你用 30 秒把这段经历的核心价值讲给完全不懂行的人听，你怎么讲？' },
      { num: 22, text: '你在校园/社团/兼职经历中，有哪些能力可以直接迁移到本岗位？' },
      { num: 23, text: '这段经历里最枯燥重复的工作是什么？你是如何提效处理的？' },
      { num: 24, text: '你做过最有说服力的一次“用数据辅助决策”的例子是什么？' },
      { num: 25, text: '如果我联系你当时的项目负责人/带教导师，他会怎么评价你的表现？' },
    ],
  },
  {
    groupTitle: '模块三：求职动机与岗位认知',
    rangeLabel: '第 26–30 题',
    questions: [
      { num: 26, text: '你为什么想应聘这个岗位？你认为这个岗位日常核心在做哪 3 件事？' },
      { num: 27, text: '你对我们公司和业务模式了解多少？看过我们的产品/店铺/海外账号吗？' },
      { num: 28, text: '你是跨专业/零实习，为什么觉得自己能快速胜任这个岗位？' },
      { num: 29, text: '你同时还在看哪些行业或岗位？你挑选第一份工作的核心标准是什么？' },
      { num: 30, text: '你觉得这个岗位最有成就感的地方和最容易劝退人的地方分别是什么？' },
    ],
  },
];

export interface ResourceDownloadLink {
  label: string;
  url: string;
  fileName: string;
  size: string;
  variant: 'primary' | 'secondary';
}

export interface ResourceItem {
  id: string;
  title: string;
  subtitle: string;
  formatBadge: string;
  fileSizeTip: string;
  highlights: string[];
  downloads: ResourceDownloadLink[];
  /** 是否支持前端在线试读前 30 题 */
  hasOnlinePreview30?: boolean;
  /** 分层钩子：加微信解锁完整/可编辑版 */
  unlockPrompt?: string;
  unlockButtonText?: string;
  unlockKeyword?: string;
}

const BASE = import.meta.env.BASE_URL;

export const FREE_RESOURCES: ResourceItem[] = [
  {
    id: 'res-30-questions',
    title: '《互联网求职通用面试高频问题（前 30 道精选试读版）》',
    subtitle:
      '收录自我介绍（1–10）、简历深挖（11–25）、岗位认知（26–30）共 30 道校招必考题，支持本页在线展开试读与高清 A4 PDF 免费直下。',
    formatBadge: '高清 A4 PDF · 试读版',
    fileSizeTip: `PDF 体积 ${downloadSizes.interview30Pdf}`,
    highlights: [
      '带打印复选框 ☐ 与 STAR 答题口诀卡，适合考前逐题演练',
      '支持在下方直接展开在线试读第 1–30 题',
      '第 31–100 题（数据实操、抗压冲突、情景压力、谈薪反问）加微免费解锁',
    ],
    downloads: [
      {
        label: `免费下载前 30 题 PDF（${downloadSizes.interview30Pdf}）`,
        url: `${BASE}downloads/互联网求职通用面试高频问题-前30道精选版.pdf`,
        fileName: '互联网求职通用面试高频问题-前30道精选版.pdf',
        size: downloadSizes.interview30Pdf,
        variant: 'primary',
      },
    ],
    hasOnlinePreview30: true,
    unlockPrompt: '第 31–100 题（数据实操、抗压冲突、情景压力、谈薪反问）与逐字参考回答，已收录于 ¥199 求职实战资料包',
    unlockButtonText: '了解 ¥199 全套资料包（回复【199资料包】）',
    unlockKeyword: '【199资料包】',
  },
  {
    id: 'res-resume-template',
    title: '《互联网求职简洁高效简历模板（PDF 预览参考版）》',
    subtitle:
      '3 页高清 A4 完整参考：标准单栏 1 页简历成品样板 + Word 排版 6 条黄金参数避坑表 + 3 大核心岗位 Before / After 高分写法对比。',
    formatBadge: '高清 A4 PDF · 3 页版式参考',
    fileSizeTip: `PDF 体积 ${downloadSizes.resumeTemplatePdf}`,
    highlights: [
      '第 1 页：大厂 ATS 友好的单栏 1 页纸校招/转行成品样板',
      '第 2 页：Word 页边距、字号、行距、命名 6 条避坑参数表',
      '第 3 页：海外投放 / 海外达人媒介 / 电商运营 3 大岗位前后改写对比',
    ],
    downloads: [
      {
        label: `下载 PDF 预览参考版（${downloadSizes.resumeTemplatePdf}）`,
        url: `${BASE}downloads/互联网求职简洁高效简历模板-PDF参考版.pdf`,
        fileName: '互联网求职简洁高效简历模板-PDF参考版.pdf',
        size: downloadSizes.resumeTemplatePdf,
        variant: 'primary',
      },
    ],
    unlockPrompt: '可直接编辑的 Word（.docx）多行业标准模板 + 各岗位自查清单，已收录于 ¥199 求职实战资料包',
    unlockButtonText: '了解 ¥199 全套资料包（回复【199资料包】）',
    unlockKeyword: '【199资料包】',
  },
  {
    id: 'res-job-tracker',
    title: '《个人求职投递与面经复盘记录表》',
    subtitle:
      '零套路全量直下！含 12 列核心复盘字段 + 海外投放（深圳）与海外达人媒介（广州）2 条示范行，同时提供 A4 横向 PDF 打印版与 Excel/CSV 编辑版。',
    formatBadge: 'A4 横向 PDF + Excel CSV 双版本',
    fileSizeTip: `PDF ${downloadSizes.trackerPdf} ｜ CSV ${downloadSizes.trackerCsv}`,
    highlights: [
      '完整覆盖投递日期、薪资福利、面试官风格、核心/卡壳问题、优化思路与下一步待办 12 列',
      'PDF 打印版预留 12 行手写复盘格，面试完 30 分钟内快速复盘',
      'CSV 编辑版内置 UTF-8 BOM 编码，Windows / Mac Excel 双击打开绝不乱码',
    ],
    downloads: [
      {
        label: `下载 PDF 打印版（${downloadSizes.trackerPdf}）`,
        url: `${BASE}downloads/个人求职投递与面经复盘记录表.pdf`,
        fileName: '个人求职投递与面经复盘记录表.pdf',
        size: downloadSizes.trackerPdf,
        variant: 'primary',
      },
      {
        label: `下载 Excel / CSV 编辑版（${downloadSizes.trackerCsv}）`,
        url: `${BASE}downloads/个人求职投递与面经复盘记录表.csv`,
        fileName: '个人求职投递与面经复盘记录表.csv',
        size: downloadSizes.trackerCsv,
        variant: 'secondary',
      },
    ],
  },
];
