# 职路指南 · 互联网求职百科

面向 **在读大学生及毕业 2 年内职场新人** 的手机端优先（Mobile-First）互联网求职知识与个人辅导转化网站。

## 核心功能模块
1. **4 大垂类岗位全景百科**（`/role/:slug`）：覆盖海外投放、海外达人媒介运营、电商运营、商务销售，内置日常 3 件事、KPI、行业红利 vs 劝退点、可视化城市/年限薪资区间条、交互式 `localStorage` 备考清单及 40 道高频面试题拆解。
2. **免费求职资源包下载区**（`/resources`）：3 份真实可下载的静态文件（面试 100 题可打印版、在线可编辑简历模板、UTF-8 BOM Excel 投递复盘表）。
3. **辅导案例与方法论区**（`/coaching`）：3 组简历 Before/After 一键对比、4 步辅导法、学员 Offer 墙与透明定价 FAQ。
4. **微信私域转化体系**：底部常驻悬浮转化栏 + 全局微信弹窗（二维码 + 一键复制微信号 + 绿色 Toast 提示，解决抖音/小红书内置浏览器无法扫码的痛点）。

## 本地运行
```bash
npm install
npm run dev
```

## 上线前快速替换清单
1. **替换微信号与价格文案**：编辑 `src/config/siteConfig.ts`，修改 `wechatId`（将 `"YOUR_WECHAT_ID"` 改为你的真实微信号），并将 `showQrPlaceholderTip` 改为 `false`。
2. **替换微信二维码图片**：将你的真实微信二维码图片覆盖保存为 `public/wechat-qr.png`。
3. **打包部署**：
   ```bash
   npm run build
   ```
   将项目推送至 GitHub 后，直接在 **Vercel** 或 **Cloudflare Pages** 导入仓库（构建命令 `npm run build`，输出目录 `dist`，已内置 `vercel.json` 和 `public/_redirects` 支持 SPA 路由刷新）。
