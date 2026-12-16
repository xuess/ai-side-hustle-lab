# AI 副业实验室 · AI SIDE HUSTLE LAB

用 AI 做副业，别从学工具开始。

这是一个可以用的 AI 副业决策工具：**16 个 AI 副业方向、6 个赛道、实现路径、定价、工具栈、首单脚本、90 天计划和预算计算器**。

核心判断：

> AI 把生产成本打到了地板价，但把信任和分发变得更贵。
>
> 卖结果，不卖工具；先服务，再产品；AI 做 70%，人做 30%。

## 网站里有什么

- **16 个 AI 副业方向**：AI 视频、AI 图像、AI 服务、AI 指导、AI 投研、AI 产品。
  - 视频：数字人/口播代运营、AI 广告片、无脸频道
  - 图像：电商视觉、宠物/家庭肖像、老照片修复 + 家族故事
  - 服务：AI 客服/线索自动化、本地商家内容代运营、AI 工作流/Agent
  - 指导：AI 陪跑营、企业 AI 内训、1v1 AI 教练
  - 投研：AI 投研 Newsletter、AI 财报/行业研究助手
  - 产品：AI 模板/数字产品、跨境 listing/本地化
- **3 分钟方向选择器**：根据时间、工作偏好、目标、AI 水平、是否露脸、回报周期，给出前 3 个匹配方向。
- **每个方向的完整作战卡**：
  - 启动成本拆解、收费模型、首单周期、月收入潜力
  - AI 做什么 / 人做什么
  - 4 阶段实现路径（验证 → 首单 → 案例 → 放大）
  - 5 个首单动作、获客渠道、交付物、工具栈
  - 风险、合规提醒、止损线
- **90 天作战室**：选一个方向，自动生成四阶段任务清单；勾选进度保存在本机，可下载 Markdown。
- **10 个 AI 首单脚本**：本地商家、电商视觉、AI 客服、企业内训、陪跑营、投研 Newsletter、B2B 研究、模板、跨境 listing、报价确认。
- **12 个 AI 脑洞**：播客切片、婚礼 AI、数字人直播、课程助教、简历盲盒、客服质检、声音明信片、旧物改造、一人公司财务、小红书矩阵、海外短剧本地化、投资复盘工具。
- **预算分配器 + 现实时薪计算器**：AI 工具/API、样品、获客测试、现金缓冲；算清目标月收入需要多高的有效时薪。

## 个人作战室（新增）

- 页面：`/dashboard.html`（`http://127.0.0.1:5173/dashboard.html`）
- 作用：把主站选择的方向、90 天任务、预算、资产配置和实验记录合成一个“每周看一次”的执行台
- 读取/写入本机 localStorage：
  - `ai-lab.planDirection.v1`：当前方向
  - `ai-lab.plan.v1`：90 天任务勾选
  - `ai-lab.planMeta.v1`：90 天周期开始时间
  - `ai-lab.quizResults.v1`：方向测评 Top 3
  - `ai-lab.budget.v1`：试错预算、目标收入、AI 成本
  - `asset-lab.state.v1`：资产配置专题保存的档位/金额/假设/费率口径
  - `ai-lab.hqLogs.v1`：实验记录台账（触达/报价/成交/交付/复盘/支出）
- 功能：本周三件事、决策闸门、唯一方向卡、净时薪、资产快照、估值快照、实验台账、导出 Markdown、复制/导入状态 JSON 备份
- 数据：`npm run data:hq` 生成 `public/data/hq-data.js`（源自 `src/data/directions.ts` 与 `src/data/plan.ts`）；`npm run data` 会刷新资产快照、HQ 数据、组合尽调数据并生成数据清单

## 顾问实验室（新增）

- 页面：`/advisor-lab.html`（`http://127.0.0.1:5173/advisor-lab.html`）
- 定位：把顶尖顾问/机构投研会默认检查的 7 件事做成一个工作台
- 模块：
  1. **资产负债与现金流**：净资产、应急月数、储蓄率、高息债成本、月度结余、优先级警示
  2. **决策日志**：投委会备忘录模板，记录依据、备选、反对意见、最大风险、退出条件、复盘日期
  3. **账户位置与税务初筛**：普通/税优/免税账户分层，债券、高换手资产、现金、黄金位置检查，个人养老金额度提示
  4. **基金重叠与跟踪误差**：8 只代表基金的披露持仓、基准暴露、同指数重复、3 年跟踪误差/偏离/R²
  5. **获客漏斗**：触达→回复→通话→意向→成交，净时薪、获客成本、周历史
  6. **提取期规划**：净支出、初始提取率、3 年安全垫、压力下跌、动态降支出护栏
  7. **可复现数据管道**：生成命令、文件 hash/大小/时间、数据质量检查
  8. **专家检查面板**：10 条底线检查自动 PASS/WARN
- 数据：
  - `npm run data:portfolio` → `public/data/portfolio-lab-data.js`
  - `npm run data:manifest` → `public/data/data-manifest.js`
  - `npm run data` → 刷新全部数据并生成清单
- 专家验证：`expert-validation-2026-12.md`；自动验证命令：`npm run validate`（当前 30/30 通过）

## 文档地图（策略 → 选择 → 执行 → 复盘 → 资产）

1. **基线**：`00-personal-baseline.md` — 时间、资金、风险、硬约束，每季更新
2. **方向**：`direction-choice.md` — 一个主方向 + 一个备选 + 放弃理由
3. **执行**：`personal-operating-system.md` — 每周节拍、月度决策、获客实验卡
4. **资金**：`capital-ladder.md` — 10k/100k/2M 三档用途与副业收入路由
5. **AI 方向**：`ai-leverage-directions.md`、`100k-ai-playbook.md`、`ai-video-plan.md`、`mini-game-plan.md`
6. **资产**：`2m-wealth-plan.md`、`wealth-strategy.md`、`/asset-allocation.html`
7. **原型**：`mini-game-prototype.md`、`wechat-mini-game/README.md`、`/game.html`
8. **复盘**：`project-review-2026-12.md` — 本次产品/内容审计、已改项与有意不做的边界
9. **专家验证**：`expert-validation-2026-12.md` — 顾问实验室 7 个模块的落地与验证结果
10. **归档**：`archive/`（历史方案，不再作为当前计划）

> 阅读顺序建议：`00-personal-baseline.md` → `direction-choice.md` → 主站选择器/90 天计划 → `personal-operating-system.md` → 每周打开 `/dashboard.html`。

## 摸鱼小院 Demo

站内还做了一个可玩的 AI 小游戏原型：**摸鱼小院 · 工位盆栽**。

- Web 原型：`/game.html`（`http://127.0.0.1:5173/game.html`）
- 代码：`public/game.html`、`public/game.css`、`public/game.js`
- 玩法：6 种植物、3 种花盆、离线生长、欢迎回来、每日任务、图鉴、商店升级、分享卡片、模拟激励视频 x2、本地存档
- 完整计划：`mini-game-plan.md`
- 微信移植清单：`wechat-mini-game/README.md`
- 原型说明：`mini-game-prototype.md`

> 这是 DOM/CSS 玩法验证原型，不是最终微信小游戏包；正式版需要用 Cocos/Canvas 重写渲染层，状态与数值逻辑可复用。

## AI 视频服务

- 完整计划：`ai-video-plan.md`
- 一页服务模板：`/video-service.html`（`http://127.0.0.1:5173/video-service.html`）
- 方向：长内容切片（一鱼十吃）+ 电商 UGC/AI 广告素材包
- 定价参考：长内容切片首期 ¥599-999、标准 ¥1,499/期；UGC 素材试单 ¥1,999-2,999、月包 ¥6,000+
- 模板里的 `[微信]`、`[邮箱]`、`[作品链接]` 和案例位需要替换成你的信息

## 资产配置专题

- 页面：`/asset-allocation.html`（`http://127.0.0.1:5173/asset-allocation.html`）
- 内容：3%-10% 六档目标配置、风险测评、配置模拟器（含收益假设/费后实际收益/压力测试/目标可行性）、如何买、**候选场外基金池**、**免费估值面板 + 中美利率**、何时买、**构建与调仓细则（含提取期与账户/汇率）**、胜率、一页纸 IPS
- 交互：
  - 风险测评：6 道题同时评估风险意愿与能力（期限、回撤承受、应急金、经验），给出建议档位并可一键应用到模拟器
  - 模拟器：点击表格行/目标按钮切换配置；金额拆分；可选「先分桶」模式（流动性桶 + 卫星桶从总资金中单列，目标配置只作用于核心资金），修正原先口径混用
  - 收益假设面板：可编辑权益/债券/黄金/现金/通胀假设，自动计算组合费前区间、示例基金加权运作费、费后/实际收益、目标缺口与回撤金额
  - 压力测试：2008 式全球衰退、2015 式 A 股急跌、2022 式股债双杀、利率快速上行四个情景
  - 目标可行性：输入月投/年限/目标金额，输出悲观/基准/乐观终值、实际购买力、所需年化、所需月投、前 2 年跌 25% 的路径风险
  - 基金池（36 个场外份额）：按类别筛选、仅看开放申购；展示成立年份、单一份额规模 + A/C 合并规模、运作费、申购/赎回费、状态与单日限额、起购与定投、数据快照年龄
  - 费率与限购测算：A/C 份额成本对比（支持页面折后价 / 原价两种申购费口径）、持有期赎回费、运作费、限购所需交易日、A/C 更省的持有年限
  - 估值面板：8 个指数 PE/PB/股息率/风险溢价及 10 年分位，三票制红绿灯与定投倍数；中美 10Y/2Y 国债收益率与期限利差
  - 场外落地清单：按模拟器当前核心金额拆到示例基金，自动标出暂停/限购项，并给出地区/海外权益穿透
  - 再平衡检查器：输入当前市值与本次新增资金，检查是否触发阈值带并给出“新钱优先、卖出在后”的分配/买卖动作
  - 用钱阶段、账户/税、汇率与大跌应对剧本；IPS 模板补充收益假设、费用、账户/税、提取规则
- 状态保存：档位、金额、资金分层、收益假设、基金筛选、A/C 测算金额/年限、申购费口径写入本机 `asset-lab.state.v1`；个人作战室会读取并展示资产快照
- 数据刷新：`npm run data:refresh`（`scripts/fetch-asset-data.mjs`）
  - 生成 `public/data/asset-data.json` 与 `public/data/asset-data.js`
  - 估值：韭圈儿指数估值公开接口（免费、无需 key）
  - 基金：天天基金基金档案页面（费率、状态、限购、起购、规模、成立日期）
  - 利率：东方财富中美国债收益率公开接口
- 相关文档：`2m-wealth-plan.md`、`wealth-strategy.md`
- 说明：教育性内容，不构成投资建议；收益/回撤/压力测试/胜率均为参考或情景假设，不是承诺。基金池/估值/费率/限购/利率是抓取快照，可能延迟或变动，下单前以基金公司公告和销售平台为准。

## 本地运行

```bash
npm install
npm run dev
```

打开终端里显示的地址（默认 `http://localhost:5173`）。

## 构建与部署

```bash
npm run build
npm run preview
```

`npm run build` 会先跑 TypeScript 类型检查，再输出静态文件到 `dist/`。

### GitHub Pages

本仓库已配置 GitHub Actions 自动部署到 GitHub Pages。

- 线上地址：**https://xuess.github.io/ai-side-hustle-lab/**
- Workflow：`.github/workflows/deploy.yml`
- 触发：push 到 `main`，或在 GitHub **Actions → Deploy to GitHub Pages → Run workflow**
- 构建流程：
  - `npm ci`
  - `npm run validate`
  - `npm run build`
  - 上传 `dist/` 并部署到 GitHub Pages
- 首次使用需在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
- Vite 使用相对 `base: './'`，因此项目子路径 `/ai-side-hustle-lab/`、本地预览和自定义域名都可以正常加载静态页与数据文件。
- 所有站内静态链接已改为相对路径（`./dashboard.html`、`./advisor-lab.html`、`./asset-allocation.html` 等），避免部署在项目子路径时出现 404。

手动本地模拟生产构建：

```bash
npm ci
npm run validate
npm run build
npm run preview
```

> 注意：`public/data/*.js|json` 是生成好的数据快照，已随仓库提交；GitHub Actions 部署时不依赖外部行情接口，避免线上构建因第三方接口波动失败。需要更新数据时本地运行 `npm run data` 后提交即可。

## 技术栈

- Vite + React 18 + TypeScript
- 纯 CSS（无 UI 框架），自定义编辑风格
- 数据驱动：方向、脚本、脑洞、选择器题目都在 `src/data/`
- 本地存储：选择器答案与 Top 3、已选方向、90 天进度与周期、预算与净时薪、资产配置状态、实验记录、决策日志、账户位置、获客漏斗、提取期参数
- 响应式，支持键盘操作与 `prefers-reduced-motion`

## 目录

```text
src/
  data/
    directions.ts   16 个 AI 方向的完整数据
    quiz.ts         6 道题 + 匹配算法
    plan.ts         90 天计划生成器
    scripts.ts      10 个 AI 首单脚本
    brainstorms.ts  12 个 AI 脑洞
  components/
    Top.tsx         Nav / Hero / AI 星图 / 论点 / 现实检查
    DirectionMap.tsx 方向地图 + 对比
    DirectionDrawer.tsx 作战卡抽屉 + 雷达图 + 实现路径
    Quiz.tsx        方向选择器
    Plan.tsx        90 天计划
    Scripts.tsx     脚本库
    Brainstorms.tsx 脑洞池
    Budget.tsx      预算 + 时薪计算器
    Outro.tsx       避坑清单 + Footer
  App.tsx
  styles.css
scripts/
  fetch-asset-data.mjs        资产配置快照（估值、基金、利率）
  build-hq-data.mjs           个人作战室方向/任务数据
  fetch-portfolio-lab-data.mjs 基金持仓、跟踪误差、指数暴露
  build-data-manifest.mjs     数据清单与 hash
public/data/
  asset-data.js               资产配置专题数据
  hq-data.js                  个人作战室数据
  portfolio-lab-data.js       顾问实验室组合尽调数据
  data-manifest.js            数据管道清单
```

## 改内容

- 改方向：编辑 `src/data/directions.ts` 里的数组。每个方向包含 `cost`、`pricing`、`firstSale`、`monthly`、`aiLeverage`、`humanEdge`、`toolStack`、`path`、`firstSteps`、`risks`、`compliance`、`kill` 等字段。改完运行 `npm run data:hq`，让个人作战室同步最新方向与 90 天任务。
- 改选择器：编辑 `src/data/quiz.ts` 的 `quizQuestions`，以及 `scoreDirections()` 里的权重。
- 改脚本：编辑 `src/data/scripts.ts`。
- 改脑洞：编辑 `src/data/brainstorms.ts`。
- 改配色/排版：编辑 `src/styles.css` 顶部的 CSS 变量。

## 数据与合规

站内收入区间来自 2026 年公开报道、平台报价和从业者访谈的交叉参考，**不是收入承诺**，也不构成投资、法律、税务或证券建议。不同城市、行业、个人能力差异很大。

- AI 生成内容请按平台要求标识。
- 使用肖像、声音、品牌、音乐、数据前，确认授权。
- 投资方向只做研究支持/内容/工具，**不荐股、不承诺收益、不代客理财**。
- 涉及证券、医疗、法律、广告、版权等服务，请先核对当地法规与平台资质。
- 副业收入请依法申报。

## 旧版

通用版（16 个非 AI 特定方向 + 杭州前端专属计划）已归档在 `archive/`，不影响当前构建。

## 一句话

> 先卖 10 次服务，再考虑做产品。AI 让你做得更快，但不会替你找到第一个客户。
