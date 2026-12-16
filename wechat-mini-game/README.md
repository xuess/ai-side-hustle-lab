# 微信小游戏移植清单 · 摸鱼小院

> 当前可玩的是 Web 原型：`public/game.html`（`http://127.0.0.1:5173/game.html`）。
>
> 这份清单是把原型变成 **微信小游戏 IAA 版** 的步骤。不要直接把 DOM/CSS 原型上传微信。

---

## 0. 先定三件事

1. **变现**：第一款走 **IAA 广告**，不做内购。
   - 个人主体可做 IAA；IAP 需要个体工商户/企业 + 软著 + 版号。
   - IAA 一般不需要版号；仍需小程序备案、微信认证、适龄提示/健康忠告。
2. **主体**：个人主体即可起步；以后要做 IAP 再升级个体户/企业。
3. **类目**：休闲益智/轻经营/收集；个人主体不能选文化互动、角色类、牌类。

> 审核/备案是长线：IAA 官方参考 13-37 个工作日；有案例备案 27 天。**第 1 周就启动，不要等游戏做完。**

---

## 1. 账号与资质

- [ ] 微信公众平台注册“小游戏”（不是普通小程序），拿到 AppID。
- [ ] 完成微信认证（个人约 30 元/年，以后台为准）。
- [ ] 设置名称/简称/头像；先在微信搜重名。
- [ ] 设置游戏类目：休闲益智/轻经营。
- [ ] 设置适龄提示。
- [ ] 提交小程序备案（与开发并行）。
- [ ] 准备隐私协议、用户协议、健康游戏忠告。
- [ ] IAA 资质审核：选择“当前及未来均不需要开通虚拟支付”。

---

## 2. 引擎与工程

- [ ] 安装 Cocos Creator **3.8.x** + 微信开发者工具。
- [ ] 新建 2D 项目，竖屏 750×1334（或 720×1280）设计分辨率。
- [ ] 建 Git 仓库，每天提交；改崩可回滚。
- [ ] 构建目标选“微信小游戏”，确认主包 <4MB、总包 <20MB。
- [ ] 图片压缩（WebP/PNG）、音频 mp3；必要时分包/远程资源。
- [ ] **不要**使用 DOM、`window`、`document`、`eval`、`new Function`。
- [ ] 用 `wx.*` API 替代浏览器 API（见第 4 节）。
- [ ] 在中低端安卓真机上测试首屏、内存、点击、存档。

---

## 3. 逻辑移植（可复用原型）

原型 `public/game.js` 里的这些部分可以直接翻译成 TypeScript：

- `PLANTS` / `POTS` / `QUESTS` 数据表。
- `createState` / `normalizeState` / `loadState` / `save`。
- `growthMs` / `progress` / `isMature` / `remainingMs` / `harvestYield`。
- `plant` / `harvest` / `collectMature` / `upgradePot` / `claimQuest`。
- `checkDay` / `checkUnlocks` / `checkWelcomeBack`。
- 分享文案、任务进度、离线收益计算。

需要重写的是 **渲染层**：

- 用 Cocos 的 Sprite/Label/Button/Layout 或 Canvas 2D 绘制。
- 花盆、植物、进度条、弹窗、底部导航都改成 Cocos 节点。
- 植物动画用 Cocos Animation/Tween；粒子用 ParticleSystem2D。
- 场景自适应用 `view.setDesignResolutionSize` + Widget。

---

## 4. 微信 API 映射

| 原型 | 微信小游戏 |
|---|---|
| `localStorage` | `wx.setStorageSync` / `wx.getStorageSync` |
| 模拟激励视频 | `wx.createRewardedVideoAd({ adUnitId })` |
| 插屏 | `wx.createInterstitialAd({ adUnitId })` |
| Banner | `wx.createBannerAd({ adUnitId, style })` |
| 分享 | `wx.shareAppMessage({ title, imageUrl, query })` |
| 震动 | `wx.vibrateShort({ type: 'light' })` |
| 系统信息 | `wx.getSystemInfoSync()` |
| 生命周期 | `wx.onShow` / `wx.onHide` |
| 分享图片 | Canvas `toTempFilePathSync` 后作为 `imageUrl` |
| 数据 | 微信小游戏数据助手 + 自建事件上报 |

### 广告位建议

- 离线收益 x2：激励视频（每日 3-5 次）。
- 加速生长：激励视频（每日 2-3 次）。
- 免费稀有种子：激励视频（每日 1-2 次）。
- 退出/结算：插屏（每局 ≤1 次，避免刚进就弹）。
- 菜单页：Banner（不挡主操作）。

### 广告红线

- 不强制看广告才能进游戏/过关。
- 不诱导点击，广告按钮不和操作按钮重叠。
- 插屏一局不超过 1-2 次；激励视频每天 5-8 次以内。
- 广告改动同时看留存和 ARPU，留存掉就回滚。

---

## 5. 数据与埋点

至少上报：

- `app_open` / `session_start` / `session_end`
- `offline_claim`（离线时长、收益、是否 x2）
- `plant_seed` / `harvest` / `upgrade_pot` / `unlock_plant`
- `daily_task_complete` / `daily_task_claim`
- `ad_rewarded_show` / `ad_rewarded_complete` / `ad_interstitial_show`
- `share_click` / `share_success`
- `error`（广告失败、存档失败、资源加载失败）

核心看板：

- D1 / D3 / D7 / D30 留存。
- 单次时长、每日访问、人均激励视频次数。
- eCPM、ARPU、LTV、CPI。
- 每关/每阶段的流失点。

---

## 6. 提审前自检

- [ ] 名称/图标/截图/简介与内容一致。
- [ ] 适龄提示、健康游戏忠告展示。
- [ ] 隐私协议、用户协议可访问。
- [ ] 无 UGC/聊天/昵称（第一版）。
- [ ] 无强制广告、诱导点击、广告遮挡操作。
- [ ] 无侵权素材/品牌/明星/IP。
- [ ] AI 生成素材有授权/生成记录。
- [ ] 真机冷启动 <3 秒；低端安卓不闪退。
- [ ] 存档/恢复、离线收益、广告回调都测过。
- [ ] 版本号、更新说明、客服渠道准备好。

---

## 7. 上线后 30 天

1. 先拿 100-500 个种子用户（社群/朋友圈/短视频），不买量。
2. 看 D1/D7、单次时长、广告渗透；D1 <20% 先改 onboarding。
3. D1 ≥25%、D7 ≥8%、ARPU ≥0.15，再用 ≤2,000 元测试买量。
4. LTV > CPI 才放量；否则停。
5. 90 天不达标：把游戏当案例，转“AI 小游戏代做/美术/买量素材”服务。

---

## 8. 一句话

> 原型负责验证“好不好玩”，微信版负责验证“能不能活”。先把 D1/D7 跑出来，再谈上架和买量。
