import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DOWNLOADS_DIR = path.join(ROOT, 'public', 'downloads');
const CONFIG_PATH = path.join(ROOT, 'src', 'config', 'siteConfig.ts');
const QR_PATH = path.join(ROOT, 'public', 'wechat-qr.png');
const SIZES_OUT_PATH = path.join(ROOT, 'src', 'data', 'downloadSizes.json');

// 从 src/config/siteConfig.ts 自动读取 brandName 与 wechatId
function readSiteConfig() {
  const src = fs.readFileSync(CONFIG_PATH, 'utf8');
  const brandMatch = src.match(/brandName:\s*['"]([^'"]+)['"]/);
  const wechatMatch = src.match(/wechatId:\s*['"]([^'"]+)['"]/);
  return {
    brandName: brandMatch ? brandMatch[1] : '职路指南 · 互联网求职百科',
    wechatId: wechatMatch ? wechatMatch[1] : 'YOUR_WECHAT_ID',
  };
}

function getQrDataUri() {
  if (!fs.existsSync(QR_PATH)) return '';
  const buf = fs.readFileSync(QR_PATH);
  return `data:image/png;base64,${buf.toString('base64')}`;
}

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

const COMMON_CSS = `
  * { box-sizing: border-box; }
  body {
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif;
    color: #0F172A;
    margin: 0;
    padding: 0;
    line-height: 1.55;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .avoid-break { break-inside: avoid; page-break-inside: avoid; }
  .page-break { break-before: page; page-break-before: always; }
`;

function makeFooterTemplate(brandName) {
  return `
    <div style="width:100%;font-size:9px;color:#64748B;font-family:'PingFang SC','Microsoft YaHei',sans-serif;padding:0 14mm;display:flex;justify-content:space-between;align-items:center;border-top:0.5px solid #E2E8F0;padding-top:4px;">
      <span>${brandName}</span>
      <span>第 <span class="pageNumber"></span> / <span class="totalPages"></span> 页</span>
    </div>
  `;
}

// ============================================================================
// PDF 1：互联网求职通用面试高频问题（前 30 道精选版）
// ============================================================================
function buildInterview30Html({ brandName, wechatId, qrDataUri }) {
  const sections = [
    {
      title: '模块一：破冰与自我介绍（第 1–10 题）',
      questions: [
        '请用 1–2 分钟做一个简洁且贴合本岗位的自我介绍。',
        '请用 3 个关键词形容你自己，并分别给出 1 个具体事例支撑。',
        '你觉得自己身上最被低估的一个核心优势是什么？',
        '简历上哪一段经历是你最有成就感的？具体拿到了什么结果？',
        '如果让你重新过一遍大学生活，你最想补齐哪方面的能力？',
        '你的同学、老师或前同事通常会怎么评价你的做事风格？',
        '你平时获取行业资讯、拆解优秀案例和学习新工具的渠道有哪些？',
        '最近半年你主动自学并落地使用的一项新技能或工具是什么？',
        '除了专业课，你在课余时间投入精力最多、坚持最久的一件事是什么？',
        '用一句话说服我：为什么我们应该优先录用你而不是其他候选人？',
      ],
    },
    {
      title: '模块二：简历经历与 STAR 深挖（第 11–25 题）',
      questions: [
        '这段项目/实习最初的业务背景和核心目标（KPI）是什么？',
        '在多人协作的项目里，哪一块是你独立负责并拿到结果的？',
        '你简历上写的“转化率/播放量提升了 XX%”，这个数据是怎么统计的？基数是多少？',
        '推进过程中遇到最大的卡点是什么？你当时对比了哪几种解法？',
        '如果现在让你重做这个项目，你会重点优化哪三个环节？',
        '有没有哪次你提出的方案被否定？你当时怎么沟通与调整的？',
        '在没预算、没人手、时间极紧的情况下，你是怎么完成目标的？',
        '你如何判断一件事真正做“成功”了？你的复盘习惯是什么？',
        '请分享一次你主动发现问题并推动解决的经历（而不是等别人安排）。',
        '这段经历里你犯过最大的错误是什么？后续如何避免再犯？',
        '如果让你用 30 秒把这段经历的核心价值讲给完全不懂行的人听，你怎么讲？',
        '你在校园/社团/兼职经历中，有哪些能力可以直接迁移到本岗位？',
        '这段经历里最枯燥重复的工作是什么？你是如何提效处理的？',
        '你做过最有说服力的一次“用数据辅助决策”的例子是什么？',
        '如果我联系你当时的项目负责人/带教导师，他会怎么评价你的表现？',
      ],
    },
    {
      title: '模块三：求职动机与岗位认知（第 26–30 题）',
      questions: [
        '你为什么想应聘这个岗位？你认为这个岗位日常核心在做哪 3 件事？',
        '你对我们公司和业务模式了解多少？看过我们的产品/店铺/海外账号吗？',
        '你是跨专业/零实习，为什么觉得自己能快速胜任这个岗位？',
        '你同时还在看哪些行业或岗位？你挑选第一份工作的核心标准是什么？',
        '你觉得这个岗位最有成就感的地方和最容易劝退人的地方分别是什么？',
      ],
    },
  ];

  let qIndex = 1;
  const sectionsHtml = sections
    .map(
      (sec) => `
      <div class="section">
        <div class="section-title">${sec.title}</div>
        <div class="q-list">
          ${sec.questions
            .map(
              (q) => `
            <div class="q-item avoid-break">
              <span class="checkbox">☐</span>
              <span class="q-num">${String(qIndex++).padStart(2, '0')}.</span>
              <span class="q-text">${q}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `
    )
    .join('');

  return `<!DOCTYPE html>
  <html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <style>
      ${COMMON_CSS}
      @page { size: A4 portrait; margin: 14mm 14mm 16mm 14mm; }
      .banner {
        background: linear-gradient(135deg, #1E40AF 0%, #2563EB 100%);
        color: #FFFFFF;
        border-radius: 12px;
        padding: 18px 22px;
        margin-bottom: 14px;
      }
      .banner-tag {
        display: inline-block;
        background: rgba(255,255,255,0.18);
        border: 1px solid rgba(255,255,255,0.3);
        font-size: 10px;
        font-weight: 600;
        padding: 3px 10px;
        border-radius: 999px;
        margin-bottom: 8px;
      }
      .banner h1 { margin: 0 0 6px; font-size: 20px; letter-spacing: 0.5px; }
      .banner p { margin: 0; font-size: 11.5px; color: #DBEAFE; }
      .star-card {
        background: #EFF6FF;
        border: 1px solid #BFDBFE;
        border-left: 4px solid #2563EB;
        border-radius: 8px;
        padding: 10px 14px;
        margin-bottom: 14px;
        font-size: 11px;
        color: #1E3A8A;
      }
      .star-card strong { color: #1E40AF; }
      .section { margin-bottom: 14px; }
      .section-title {
        background: #F1F5F9;
        color: #1E40AF;
        font-size: 13px;
        font-weight: 700;
        padding: 6px 12px;
        border-radius: 6px;
        border-left: 4px solid #F97316;
        margin-bottom: 8px;
      }
      .q-list { display: flex; flex-direction: column; gap: 5px; }
      .q-item {
        display: flex;
        align-items: flex-start;
        gap: 6px;
        font-size: 11.5px;
        padding: 5px 8px;
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 6px;
      }
      .checkbox { color: #2563EB; font-size: 13px; line-height: 1.3; }
      .q-num { font-weight: 700; color: #1E40AF; min-width: 22px; }
      .q-text { color: #1E293B; flex: 1; }
      .unlock-card {
        margin-top: 12px;
        border: 2px solid #2563EB;
        border-radius: 14px;
        overflow: hidden;
        background: #FFFFFF;
      }
      .unlock-head {
        background: linear-gradient(135deg, #1E40AF 0%, #2563EB 100%);
        color: #FFFFFF;
        padding: 14px 18px;
      }
      .unlock-head h2 { margin: 0 0 4px; font-size: 16px; }
      .unlock-head p { margin: 0; font-size: 11.5px; color: #DBEAFE; }
      .unlock-body { padding: 16px 18px; }
      .mod-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin-bottom: 14px;
      }
      .mod-item {
        background: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 8px;
        padding: 8px 10px;
        font-size: 11px;
      }
      .mod-item b { color: #1E40AF; display: block; margin-bottom: 2px; }
      .cta-box {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        background: #FFF7ED;
        border: 1.5px solid #FDBA74;
        border-radius: 10px;
        padding: 12px 16px;
      }
      .cta-left h3 { margin: 0 0 6px; font-size: 14px; color: #C2410C; }
      .cta-left p { margin: 0 0 4px; font-size: 11.5px; color: #334155; }
      .code-pill {
        display: inline-block;
        background: #F97316;
        color: #FFFFFF;
        font-weight: 700;
        font-size: 12px;
        padding: 3px 10px;
        border-radius: 6px;
        margin-top: 4px;
      }
      .qr-img {
        width: 96px;
        height: 114px;
        object-fit: contain;
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 8px;
        padding: 4px;
      }
    </style>
  </head>
  <body>
    <div class="banner">
      <div class="banner-tag">${brandName} · 免费自用试读版</div>
      <h1>互联网求职通用面试高频问题（前 30 道精选版）</h1>
      <p>适用人群：在读大学生（实习/校招）及毕业 2 年内职场新人 ｜ 建议打印勾画，每题用 3 个关键词演练</p>
    </div>

    <div class="star-card avoid-break">
      <strong>STAR 高分答题口诀：</strong>回答任何经历类问题时，请严格按 <strong>S（业务情境）→ T（核心目标）→ A（你的具体动作与方法）→ R（可量化结果 + 复盘沉淀）</strong> 组织语言，控制在 90 秒内，绝不背流水账。
    </div>

    ${sectionsHtml}

    <div class="unlock-card page-break avoid-break">
      <div class="unlock-head">
        <h2>🔓 解锁第 31–100 题完整版 + 逐字高分思路</h2>
        <p>完整版共收录 100 道真实校招/社招高频追问，覆盖业务实操、压力测试与谈薪反问全流程</p>
      </div>
      <div class="unlock-body">
        <div class="mod-grid">
          <div class="mod-item"><b>模块四：数据实操与商业分析（31–45）</b>ROI/LTV/漏斗排查、费米估算、爆款内容拆解</div>
          <div class="mod-item"><b>模块五：抗压复盘与失败经历（46–60）</b>最大缺点怎么答、KPI 未达成复盘、多任务优先级</div>
          <div class="mod-item"><b>模块六：团队协作与冲突化解（61–75）</b>跨部门催进度、意见分歧处理、向上汇报话术</div>
          <div class="mod-item"><b>模块七：情景压力与突发应对（76–88）</b>预算突发异常、达人/客户放鸽子、紧急纠错方案</div>
          <div class="mod-item" style="grid-column: span 2;"><b>模块八：职业规划、谈薪与高情商反问（89–100）</b>期望薪资博弈、转行/空窗期解释 + 10 句直接加分的面试反问清单</div>
        </div>

        <div class="cta-box">
          <div class="cta-left">
            <h3>免费领取第 31–100 题完整版 PDF</h3>
            <p>添加微信号：<strong>${wechatId}</strong>（或微信扫描右侧二维码）</p>
            <p>通过后发送暗号，人工免费发送完整 100 题资料包：</p>
            <span class="code-pill">加微信回复【面试100题】免费领</span>
          </div>
          ${qrDataUri ? `<img class="qr-img" src="${qrDataUri}" alt="微信二维码" />` : ''}
        </div>
      </div>
    </div>
  </body>
  </html>`;
}

// ============================================================================
// PDF 2：互联网求职简洁高效简历模板（PDF 参考版，严格 3 页）
// ============================================================================
function buildResumeTemplateHtml({ brandName, wechatId, qrDataUri }) {
  return `<!DOCTYPE html>
  <html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <style>
      ${COMMON_CSS}
      @page { size: A4 portrait; margin: 12mm 14mm 15mm 14mm; }
      .notice-bar {
        background: #FFF7ED;
        border: 1px solid #FDBA74;
        color: #9A3412;
        font-size: 10.5px;
        font-weight: 600;
        padding: 6px 12px;
        border-radius: 6px;
        margin-bottom: 10px;
        text-align: center;
      }
      .resume-sheet {
        border: 1px solid #CBD5E1;
        border-radius: 8px;
        padding: 16px 20px;
        background: #FFFFFF;
      }
      .r-header {
        text-align: center;
        border-bottom: 2px solid #1E40AF;
        padding-bottom: 8px;
        margin-bottom: 10px;
      }
      .r-header h1 { margin: 0 0 4px; font-size: 19px; letter-spacing: 2px; color: #0F172A; }
      .r-header .sub { font-size: 10.5px; color: #475569; }
      .r-sec { margin-bottom: 10px; }
      .r-sec-title {
        font-size: 12.5px;
        font-weight: 700;
        color: #1E40AF;
        border-bottom: 1px solid #CBD5E1;
        padding-bottom: 3px;
        margin-bottom: 6px;
      }
      .r-row {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 700;
        color: #0F172A;
        margin-bottom: 3px;
      }
      .r-sub { font-size: 10.5px; color: #475569; margin-bottom: 4px; }
      .r-ul { margin: 0 0 6px; padding-left: 16px; }
      .r-ul li { font-size: 10.5px; margin-bottom: 3px; color: #1E293B; }
      .hl { color: #1E40AF; font-weight: 700; }

      .page-h {
        background: linear-gradient(135deg, #1E40AF 0%, #2563EB 100%);
        color: #FFFFFF;
        padding: 12px 16px;
        border-radius: 10px;
        margin-bottom: 12px;
      }
      .page-h h2 { margin: 0 0 3px; font-size: 16px; }
      .page-h p { margin: 0; font-size: 11px; color: #DBEAFE; }

      table.guide-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 11px;
        margin-bottom: 14px;
      }
      table.guide-table th {
        background: #EFF6FF;
        color: #1E40AF;
        text-align: left;
        padding: 8px 10px;
        border: 1px solid #CBD5E1;
      }
      table.guide-table td {
        padding: 8px 10px;
        border: 1px solid #E2E8F0;
        vertical-align: top;
      }
      .pitfall-box {
        background: #FEF2F2;
        border: 1px solid #FECACA;
        border-radius: 10px;
        padding: 12px 14px;
        font-size: 11px;
      }
      .pitfall-box h3 { margin: 0 0 6px; font-size: 12.5px; color: #B91C1C; }
      .pitfall-box ul { margin: 0; padding-left: 16px; }
      .pitfall-box li { margin-bottom: 4px; color: #7F1D1D; }

      .case-card {
        border: 1px solid #E2E8F0;
        border-radius: 10px;
        padding: 10px 12px;
        margin-bottom: 10px;
        background: #FFFFFF;
      }
      .case-title {
        font-size: 12px;
        font-weight: 700;
        color: #1E40AF;
        margin-bottom: 6px;
      }
      .ba-grid { display: grid; grid-template-columns: 1fr 1.35fr; gap: 8px; }
      .ba-before {
        background: #FFF1F2;
        border: 1px solid #FECDD3;
        border-radius: 6px;
        padding: 7px 9px;
        font-size: 10.5px;
        color: #881337;
      }
      .ba-after {
        background: #ECFDF5;
        border: 1px solid #A7F3D0;
        border-radius: 6px;
        padding: 7px 9px;
        font-size: 10.5px;
        color: #064E3B;
      }
      .ba-label { font-weight: 700; display: block; margin-bottom: 3px; }
      .cta-footer {
        margin-top: 10px;
        background: #FFF7ED;
        border: 1.5px solid #FDBA74;
        border-radius: 10px;
        padding: 10px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .cta-footer h3 { margin: 0 0 4px; font-size: 13px; color: #C2410C; }
      .cta-footer p { margin: 0; font-size: 11px; color: #334155; }
      .qr-sm {
        width: 78px;
        height: 92px;
        object-fit: contain;
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 6px;
        padding: 3px;
      }
    </style>
  </head>
  <body>
    <!-- 第 1 页：标准单栏 1 页简历成品样板 -->
    <div class="notice-bar">
      本文件为 PDF 版式参考版（不可直接修改）｜加微信 ${wechatId} 回复【简历模板】免费领可编辑 Word（.docx）源文件
    </div>

    <div class="resume-sheet">
      <div class="r-header">
        <h1>林思远（成品参考样板）</h1>
        <div class="sub">求职意向：海外投放 / 海外达人媒介运营 / 电商运营 ｜ 手机：138-0000-0000 ｜ 邮箱：example@email.com ｜ 意向城市：深圳 / 广州 / 杭州</div>
      </div>

      <div class="r-sec">
        <div class="r-sec-title">教育背景</div>
        <div class="r-row"><span>XX 大学（本科）｜ 市场营销 / 英语 / 电子商务</span><span>2022.09 – 2026.06</span></div>
        <div class="r-sub">英语水平：CET-6（548 分），具备流畅英文邮件沟通与海外社媒阅读能力 ｜ 主修：消费者行为学、数据分析基础、新媒体营销</div>
      </div>

      <div class="r-sec">
        <div class="r-sec-title">实习 / 业务实战经历</div>
        <div class="r-row"><span>XX 科技有限公司（出海工具 / 跨境电商）｜ 增长与运营实习生</span><span>2025.07 – 2025.10</span></div>
        <ul class="r-ul">
          <li><span class="hl">【竞品素材拆解与提效】</span>每周使用 Meta Ad Library / TikTok Creative Center 拆解 30+ 条高消耗海外广告，沉淀 4 套前 3 秒钩子脚本模板，推动测试组首日点击率（CTR）由 1.1% 提升至 1.8%。</li>
          <li><span class="hl">【投放数据复盘看板】</span>运用 Excel（VLOOKUP、数据透视表）日度核算分国家消耗、CPI 与 D0/D7 ROAS，及时关停 25% 低效消耗单元，助力账户整体回收率提升约 14%。</li>
          <li><span class="hl">【海外红人建联落地】</span>独立筛选建联美区垂类 KOC 180+ 位，优化英文破冰邮件与分层报价话术，将有效回复率从 8% 提至 19%，成功落地 12 条带货视频，单条最高播放 12 万+。</li>
        </ul>

        <div class="r-row"><span>校园垂直自媒体 / 商业项目（零实习替代模块示范）｜ 项目负责人</span><span>2024.10 – 2025.05</span></div>
        <ul class="r-ul">
          <li><span class="hl">【0–1 账号冷启动】</span>围绕效率工具/求职赛道独立运营小红书与抖音账号，3 个月发布 42 篇图文短视频，自然涨粉 3,200+，单篇最高互动 1,800+。</li>
          <li><span class="hl">【转化漏斗优化】</span>通过封面与标题 A/B 测试将平均点击率由 3.4% 提至 6.9%，单月精准引流 260+ 用户至私域社群，沉淀可复用《选题与转化 SOP》。</li>
        </ul>
      </div>

      <div class="r-sec">
        <div class="r-sec-title">自建岗位作品集 Demo（零实习/跨专业强加分区）</div>
        <ul class="r-ul">
          <li><span class="hl">《出海工具 App 素材拆解报告》：</span>针对目标公司及 3 款头部竞品整理 15 条常青素材钩子、落地页痛点及优化建议（面试可现场展示）。</li>
          <li><span class="hl">《美区 TikTok 20 位高互动达人评估表》：</span>剔除刷粉账号，涵盖均播中位数、互动率、联系方式及定制英文开发信模板。</li>
        </ul>
      </div>

      <div class="r-sec" style="margin-bottom:0;">
        <div class="r-sec-title">技能工具与个人特质</div>
        <ul class="r-ul" style="margin-bottom:0;">
          <li><strong>数据分析：</strong>熟练使用 Excel（VLOOKUP/XLOOKUP、数据透视表、条件格式）处理日常报表，熟悉飞书多维表格搭建跟进看板。</li>
          <li><strong>增长与内容工具：</strong>熟悉 Meta Ad Library、TikTok Creative Center、Kalodata、剪映/CapCut、Canva，善用 AI 工具辅助英文开发信与脚本提效。</li>
          <li><strong>个人优势：</strong>强结果导向、对数据波动与商业变现敏感，具备快速上手新业务和跨部门推进落地的执行力。</li>
        </ul>
      </div>
    </div>

    <!-- 第 2 页：Word 排版 6 条参数避坑表 -->
    <div class="page-break">
      <div class="page-h">
        <h2>Word 简历排版 6 条黄金参数与避坑表</h2>
        <p>HR 筛选一份校招简历平均只花 8–12 秒，干净克制的单栏排版就是最硬的加分项</p>
      </div>

      <table class="guide-table">
        <thead>
          <tr>
            <th style="width:18%;">排版项</th>
            <th style="width:36%;">推荐标准参数</th>
            <th style="width:46%;">为什么这样设（避坑说明）</th>
          </tr>
        </thead>
        <tbody>
          <tr class="avoid-break">
            <td><strong>1. 页面与页边距</strong></td>
            <td>A4 纵向，严格控制 <strong>1 页纸</strong>；页边距上下 1.2–1.5cm，左右 1.4–1.6cm</td>
            <td>应届生/2 年内新人切忌写成 2 页！留白过窄显得压抑，留白过宽显得经历单薄。</td>
          </tr>
          <tr class="avoid-break">
            <td><strong>2. 字体与字号</strong></td>
            <td>微软雅黑 / 苹方 / 思源黑体；正文 <strong>9.5–10.5pt</strong>，模块标题 12pt 加粗，姓名 18–20pt</td>
            <td>不要用宋体以外的艺术字或花体字，也不要全文超过 2 种颜色（主色深海蓝+正文深灰最佳）。</td>
          </tr>
          <tr class="avoid-break">
            <td><strong>3. 行距与段距</strong></td>
            <td>正文行距 <strong>1.2–1.35 倍</strong>，段落间距 3–5pt，模块间距 8–10pt</td>
            <td>行距太密手机端 Boss 直聘打开会糊成一团；清晰留白能引导 HR 视线聚焦量化数字。</td>
          </tr>
          <tr class="avoid-break">
            <td><strong>4. 单栏 vs 多栏</strong></td>
            <td>强烈推荐 <strong>极简单栏</strong>，禁用左右分栏、进度条技能图标</td>
            <td>大厂招聘系统（ATS）解析多栏表格经常错位乱码，且“精通 Excel 80% 进度条”显得不专业。</td>
          </tr>
          <tr class="avoid-break">
            <td><strong>5. 模块先后顺序</strong></td>
            <td>个人信息 → 教育背景 → 实习/实战经历 → 项目/作品集 → 技能证书</td>
            <td>把与目标岗位最相关的经历放最前；GPA 不高、获奖无关直接删掉，不占黄金版面。</td>
          </tr>
          <tr class="avoid-break">
            <td><strong>6. 导出与命名</strong></td>
            <td>务必导出 <strong>PDF</strong> 投递；命名：<code>姓名-应聘岗位-学校-可到岗时间.pdf</code></td>
            <td>Word 在不同电脑/手机上极易串行变 2 页；规范命名能让 HR 在下载文件夹一眼搜到你。</td>
          </tr>
        </tbody>
      </table>

      <div class="pitfall-box avoid-break">
        <h3>⚠️ 投递前必查 5 大秒拒雷区</h3>
        <ul>
          <li><strong>雷区 1：</strong>一份通投简历投 4 个完全不同的岗位（海外投放、电商、行政全写在同一份简历里）。</li>
          <li><strong>雷区 2：</strong>大段“自我评价”堆满“吃苦耐劳、抗压能力强、学习能力好”，没有任何数据与事实支撑。</li>
          <li><strong>雷区 3：</strong>经历全写“协助/参与/负责日常工作”，看不出你具体做了什么动作、带来多少增长。</li>
          <li><strong>雷区 4：</strong>证件照用生活自拍、美颜过度或风景照（运营/投放/商务岗可不放照片，放则务必用干净职业照）。</li>
          <li><strong>雷区 5：</strong>出现错别字、时间倒序混乱、或联系电话/邮箱写错。</li>
        </ul>
      </div>
    </div>

    <!-- 第 3 页：3 大岗位 Before / After 高分写法对比 -->
    <div class="page-break">
      <div class="page-h">
        <h2>3 大热门岗位：简历 Before / After 高分写法对比</h2>
        <p>学会把“校园杂活/零散兼职”翻译成企业业务负责人一眼看懂的商业量化语言</p>
      </div>

      <div class="case-card avoid-break">
        <div class="case-title">岗位一：海外投放（User Acquisition / Media Buyer）</div>
        <div class="ba-grid">
          <div class="ba-before">
            <span class="ba-label">❌ 修改前（流水账痛点）</span>
            负责学院公众号排版和视频剪辑，平时爱刷 TikTok，英语六级，对海外广告投放很感兴趣，学习能力强。
          </div>
          <div class="ba-after">
            <span class="ba-label">✅ 修改后（STAR 量化版）</span>
            <strong>【素材拆解与测试】</strong>使用 Meta Ad Library 拆解 25+ 款出海工具 App 爆款素材，提炼 4 套前 3 秒痛点钩子模板；同步在个人短视频号做封面 A/B 测试，将点击率从 3.2% 提升至 6.8%，用 Excel 透视表周度复盘流量漏斗。
          </div>
        </div>
      </div>

      <div class="case-card avoid-break">
        <div class="case-title">岗位二：海外达人媒介运营（Overseas KOL / Influencer Ops）</div>
        <div class="ba-grid">
          <div class="ba-before">
            <span class="ba-label">❌ 修改前（流水账痛点）</span>
            暑假在亲戚跨境网店帮忙回英文邮件和处理售后问题，性格开朗，擅长与外国人沟通。
          </div>
          <div class="ba-after">
            <span class="ba-label">✅ 修改后（STAR 量化版）</span>
            <strong>【英文商务沟通与建联】</strong>独立处理 150+ 封欧美买家英文邮件，重构 3 套共情与补偿话术将差评挽回率提至 38%；并模拟跨境品牌工作流筛选 20 位美区高互动 KOC，沉淀完整《达人数据鉴真与英文开发信表》。
          </div>
        </div>
      </div>

      <div class="case-card avoid-break">
        <div class="case-title">岗位三：电商运营（国内天猫/抖音 & 跨境 Amazon/TikTok Shop）</div>
        <div class="ba-grid">
          <div class="ba-before">
            <span class="ba-label">❌ 修改前（流水账痛点）</span>
            在电商公司实习 2 个月，负责商品上架、核对表格、回复客服消息和配合老板做活动。
          </div>
          <div class="ba-after">
            <span class="ba-label">✅ 修改后（STAR 量化版）</span>
            <strong>【转化漏斗与大促协同】</strong>梳理主力店铺 12 个核心 SKU 差评痛点并协同美工重构详情页前 3 屏，推动主力单品转化率由 4.1% 提升至 5.6%；用 Excel 搭建单品盈亏测算表，大促期协助盯盘将付费投产比稳定在 3.2 以上。
          </div>
        </div>
      </div>

      <div class="cta-footer avoid-break">
        <div>
          <h3>🎁 免费领取可编辑 Word（.docx）源文件 + 岗位定制版</h3>
          <p>本 PDF 仅供版式与写法参考。添加微信号 <strong>${wechatId}</strong>（或扫码），发送暗号 <strong>【简历模板】</strong> 免费获取 100% 可直接修改的 Word 源文件；如需 1v1 简历深度精修（¥99.9）也可直接备注咨询。</p>
        </div>
        ${qrDataUri ? `<img class="qr-sm" src="${qrDataUri}" alt="微信二维码" />` : ''}
      </div>
    </div>
  </body>
  </html>`;
}

// ============================================================================
// PDF 3 & CSV：个人求职投递与面经复盘记录表（A4 横向 Landscape，12 列）
// ============================================================================
const TRACKER_HEADERS = [
  '投递日期',
  '公司与行业',
  '岗位与城市',
  '投递渠道',
  '当前进度',
  '薪资福利',
  '面试官风格',
  '核心问题',
  '卡壳问题',
  '优化思路',
  '自我评分',
  '下一步待办',
];

const TRACKER_DEMO_ROWS = [
  [
    '2026-03-08',
    'XX出海科技（工具App独角兽）',
    '海外投放-深圳',
    'Boss直聘',
    '一面通过待二面',
    '11k-14k×14薪',
    '重数据逻辑、追问细',
    '1.CPI公式拆解 2.素材起量判断 3.IAA变现理解',
    '加预算后成本暴涨的算法学习期解释偏笼统',
    '补齐Meta/Google扩量节奏与分国家ROAS复盘案例',
    '8.0/10',
    '03-11前准备1页竞品素材拆解Demo带去二面',
  ],
  [
    '2026-03-10',
    'XX跨境品牌（TikTok DTC）',
    '海外达人媒介-广州',
    '官网校招',
    '待终面',
    '9.5k-12k+提成',
    '务实随和、重沟通感',
    '1.如何识破刷粉达人 2.开发信低回复排查 3.达人砍价',
    '被问纯佣金模式下如何提高美区KOC寄样履约率',
    '补充分层筛选+寄样前明确发稿DDL与催稿话术',
    '8.5/10',
    '03-13终面前演练英文自我介绍与谈薪底线',
  ],
];

function buildTrackerPdfHtml({ brandName, wechatId }) {
  const blankRows = Array.from({ length: 12 }, () => Array(12).fill(''));
  const allRows = [...TRACKER_DEMO_ROWS, ...blankRows];

  const rowsHtml = allRows
    .map((row, rIdx) => {
      const isDemo = rIdx < 2;
      return `
        <tr class="${isDemo ? 'demo-row' : 'blank-row'} avoid-break">
          ${row.map((cell) => `<td>${cell}</td>`).join('')}
        </tr>
      `;
    })
    .join('');

  return `<!DOCTYPE html>
  <html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <style>
      ${COMMON_CSS}
      @page { size: A4 landscape; margin: 10mm 10mm 13mm 10mm; }
      .top-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: linear-gradient(135deg, #1E40AF 0%, #2563EB 100%);
        color: #FFFFFF;
        padding: 10px 16px;
        border-radius: 10px;
        margin-bottom: 10px;
      }
      .top-bar h1 { margin: 0 0 2px; font-size: 16px; }
      .top-bar p { margin: 0; font-size: 10px; color: #DBEAFE; }
      .top-right {
        font-size: 10px;
        background: rgba(255,255,255,0.16);
        border: 1px solid rgba(255,255,255,0.3);
        padding: 5px 10px;
        border-radius: 8px;
        text-align: right;
      }
      table.tracker {
        width: 100%;
        border-collapse: collapse;
        table-layout: fixed;
        font-size: 8.5px;
      }
      table.tracker th {
        background: #EFF6FF;
        color: #1E40AF;
        border: 1px solid #94A3B8;
        padding: 6px 4px;
        text-align: center;
        font-weight: 700;
        word-break: break-word;
      }
      table.tracker td {
        border: 1px solid #CBD5E1;
        padding: 5px 4px;
        vertical-align: top;
        word-break: break-word;
        line-height: 1.4;
      }
      tr.demo-row td {
        background: #F8FAFC;
        color: #1E293B;
      }
      tr.blank-row td {
        height: 26px;
        background: #FFFFFF;
      }
      .tip-footer {
        margin-top: 8px;
        font-size: 9.5px;
        color: #475569;
        display: flex;
        justify-content: space-between;
      }
    </style>
  </head>
  <body>
    <div class="top-bar">
      <div>
        <h1>个人求职投递与面经复盘记录表（A4 横向打印版）</h1>
        <p>海投不复盘等于白投！每次面试完 30 分钟内记下“核心问题 + 卡壳问题 + 优化思路”，3 场面试后通过率翻倍</p>
      </div>
      <div class="top-right">
        <div>${brandName}</div>
        <div>1v1 简历精修/陪跑微信：<strong>${wechatId}</strong></div>
      </div>
    </div>

    <table class="tracker">
      <colgroup>
        <col style="width:6.5%" />
        <col style="width:9.5%" />
        <col style="width:8%" />
        <col style="width:6%" />
        <col style="width:6.5%" />
        <col style="width:7.5%" />
        <col style="width:7.5%" />
        <col style="width:12%" />
        <col style="width:11%" />
        <col style="width:11%" />
        <col style="width:5%" />
        <col style="width:9.5%" />
      </colgroup>
      <thead>
        <tr>
          ${TRACKER_HEADERS.map((h) => `<th>${h}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="tip-footer">
      <span>说明：前 2 行为「海外投放-深圳」与「海外达人媒介-广州」填写示范，下方预留 12 行空白供打印手写复盘。</span>
      <span>同款电子可编辑版（CSV/Excel）可在网站 /resources 页面免费直下。</span>
    </div>
  </body>
  </html>`;
}

function generateCsv() {
  const BOM = '\uFEFF';
  const blankRows = Array.from({ length: 12 }, () => Array(12).fill(''));
  const rows = [TRACKER_HEADERS, ...TRACKER_DEMO_ROWS, ...blankRows];
  const csv =
    BOM +
    rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\r\n') +
    '\r\n';
  const csvPath = path.join(DOWNLOADS_DIR, '个人求职投递与面经复盘记录表.csv');
  fs.writeFileSync(csvPath, csv, 'utf8');
  return csvPath;
}

async function main() {
  fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
  const { brandName, wechatId } = readSiteConfig();
  const qrDataUri = getQrDataUri();
  const executablePath = findChromeExecutable();

  console.log(`正在生成 PDF 资源包... 品牌：${brandName} ｜ 微信号：${wechatId}`);
  if (executablePath) {
    console.log(`使用本地浏览器引擎：${executablePath}`);
  }

  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });

  const sizes = {};

  try {
    const context = await browser.newContext();
    const page = await context.newPage();

    const tasks = [
      {
        key: 'interview30Pdf',
        fileName: '互联网求职通用面试高频问题-前30道精选版.pdf',
        html: buildInterview30Html({ brandName, wechatId, qrDataUri }),
        landscape: false,
      },
      {
        key: 'resumeTemplatePdf',
        fileName: '互联网求职简洁高效简历模板-PDF参考版.pdf',
        html: buildResumeTemplateHtml({ brandName, wechatId, qrDataUri }),
        landscape: false,
      },
      {
        key: 'trackerPdf',
        fileName: '个人求职投递与面经复盘记录表.pdf',
        html: buildTrackerPdfHtml({ brandName, wechatId }),
        landscape: true,
      },
    ];

    for (const task of tasks) {
      await page.setContent(task.html, { waitUntil: 'networkidle' });
      const outPath = path.join(DOWNLOADS_DIR, task.fileName);
      await page.pdf({
        path: outPath,
        format: 'A4',
        landscape: task.landscape,
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<div></div>',
        footerTemplate: makeFooterTemplate(brandName),
        margin: task.landscape
          ? { top: '10mm', right: '10mm', bottom: '13mm', left: '10mm' }
          : { top: '12mm', right: '14mm', bottom: '15mm', left: '14mm' },
      });
      const stat = fs.statSync(outPath);
      sizes[task.key] = formatSize(stat.size);
      console.log(`✅ 生成成功：${task.fileName} (${formatSize(stat.size)})`);
    }
  } finally {
    await browser.close();
  }

  const csvPath = generateCsv();
  const csvStat = fs.statSync(csvPath);
  sizes.trackerCsv = formatSize(csvStat.size);
  console.log(`✅ 生成成功：个人求职投递与面经复盘记录表.csv (${formatSize(csvStat.size)})`);

  fs.writeFileSync(SIZES_OUT_PATH, JSON.stringify(sizes, null, 2) + '\n', 'utf8');
  console.log(`✅ 已同步写入真实文件体积至：src/data/downloadSizes.json`);
}

main().catch((err) => {
  console.error('❌ PDF 生成失败：', err);
  process.exit(1);
});
