export interface ResourceItem {
  id: string;
  title: string;
  subtitle: string;
  formatBadge: string;
  fileSizeTip: string;
  highlights: string[];
  downloadUrl: string;
  downloadFileName: string;
  advancedTip: string;
}

export const FREE_RESOURCES: ResourceItem[] = [
  {
    id: 'res-100-questions',
    title: '《通用面试高频问题 100 道（精简自用版）》',
    subtitle: '涵盖自我介绍、STAR 深挖、抗压缺点、商业敏感度到反问环节 10 大模块，支持一键打印/转 PDF 考前速刷。',
    formatBadge: 'HTML 可打印版',
    fileSizeTip: '含完整 100 道题分类清单',
    highlights: [
      '按真实校招/社招高频顺序分 10 大模块整理',
      '特别包含“毕业 1–2 年转行/离职原因”专项题库',
      '附 10 条高情商反问面试官清单，直接照着问',
    ],
    downloadUrl: `${import.meta.env.BASE_URL}downloads/通用面试高频问题100道-精简自用版.html`,
    downloadFileName: '通用面试高频问题100道-精简自用版.html',
    advancedTip: '领完整进阶版（含逐字高分答案解析 + 岗位定制追问题库）',
  },
  {
    id: 'res-resume-template',
    title: '《互联网校招简洁高效简历模板（通用版）》',
    subtitle: '拒绝花哨多栏扣分模板！一页纸 ATS 友好排版，浏览器打开即可点击直接编辑并一键另存为高清 PDF。',
    formatBadge: '在线可编辑 HTML / PDF',
    fileSizeTip: '内置 STAR 量化撰写示范',
    highlights: [
      '专为互联网/出海运营、投放、商务岗优化的板块顺序',
      '内置“零实习校园/自媒体经历”替代模块写法示范',
      '浏览器打开即可直接改字并一键导出 A4 标准 PDF',
    ],
    downloadUrl: `${import.meta.env.BASE_URL}downloads/互联网校招简洁高效简历模板-通用版.html`,
    downloadFileName: '互联网校招简洁高效简历模板-通用版.html',
    advancedTip: '领岗位定制版 Word 模板（海外投放 / 达人媒介 / 电商 / 商务 4 套）',
  },
  {
    id: 'res-job-tracker',
    title: '《个人求职投递与面经复盘记录表》',
    subtitle: '海投不复盘等于白投！带 UTF-8 BOM 编码的 Excel 表格，双击打开不乱码，帮你把每次面试变成下一次拿 Offer 的跳板。',
    formatBadge: 'CSV / Excel 表格',
    fileSizeTip: 'UTF-8 BOM 防乱码 · 含 4 条填表示例',
    highlights: [
      '覆盖投递渠道、公司类型、薪资口径、面试轮次全字段',
      '专设“高频被问问题摘要”与“失分点复盘改进”列',
      '已预填 4 大核心岗位真实投递示例，上手即用',
    ],
    downloadUrl: `${import.meta.env.BASE_URL}downloads/个人求职投递与面经复盘记录表.csv`,
    downloadFileName: '个人求职投递与面经复盘记录表.csv',
    advancedTip: '领飞书多维表格自动化复盘看板模板 + 投递话术合集',
  },
];
