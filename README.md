# 🐱 dsh-catppuccin-x

> DeepSeek Harness WebUI 个性化插件 —— Catppuccin 全 flavor 主题、强调色与品牌化首屏加载页。

基于 [Catppuccin](https://catppuccin.com/) 官方调色板，为 DeepSeek Harness Web 界面提供完整的个性化能力：五套 flavor 主题（官方四套 + 自造浅色 Coldbrew）一键切换、六种强调色叠加，以及跟随所选 flavor 变色的启动加载页。设置通过 Host 设置文档持久化，重启后自动恢复，全程无需修改官方源码。字体不在此插件范围（DSH 原生设置「通用 → 更多字体设置」已支持正文 / 代码 / 终端字体）。

## ✨ 功能特性

- **五套 Catppuccin flavor 主题**：Latte（浅色）/ Coldbrew（浅色，本项目自造）/ Frappé / Macchiato / Mocha（深色），完整映射 DSW 主题 token（`--dsw-*` alias 全量覆盖）
- **Coldbrew（冷萃）**：基于 Latte 重做的浅色 flavor —— 底色从中性灰换成近白冷调（base `#fbfcfe`、侧栏 `#f1f6fc`），浅色模式的边框 / chip / 代码底改用冷蓝灰 veil（`#5b76a8`）而不是灰字混色，整屏去灰提亮；正文对比度 8.68:1（Latte 为 7.45:1），观感清爽、干净
- **六种强调色**：淡紫 / 蓝 / 绿 / 蜜桃 / 红 / 粉，基于 `theme.overrideTokens` 叠加层实现，可叠加在任意活动主题之上
- **接管内置主题没覆盖的 UI 面**：tooltip / 菜单 / toast / 状态文字 / diff / 文档预览 / onboarding 渐变 / Shiki 代码高亮 / 文本选择 / hovercard 等 token 一并映射到 Catppuccin，避免主题里露出中性灰或 GitHub 色系
- **对齐 DSH 0.2.2 新增语义面**：计划 / 日程 / 交付物卡片（`card-fill` / `card-fill-hover` / `card-tile-fill`）、空状态插图四层、JSON 树语法、上下文占用图表三类、悬停卡官方 alias（`hovercard-*`）、选中卡片边框、轨迹高亮、已完成状态、macOS 侧栏玻璃 / 洗色等，全部按 Catppuccin 语义映射；0.2.2 起组件不再写死 `--dsw-hovercard-bg`，旧的哈希类名 CSS 兜底随之删除，改由官方 token 生效。
- **跟随 DSH 版本刷新 token 基准**：`docs/reference` 由 `app.asar` 重新抽取，已对齐 0.2.2-rc.5 的 573 个 token（0.2.1 时代为 507）。
- **品牌字标跟随强调色**：顶部 "harness" 品牌徽章自动采用当前强调色；徽章字色按 WCAG 对比度阈值（`onColor()`）在浅色字 / 深色字之间二选一 —— 深字须明显更清楚才启用，所以橙底蜜桃拿到浅色字、浅粉底粉红仍拿深色字，深浅 flavor 都不再出现「深字压深底」
- **执行中文字流光**：步骤标题 / 运行状态 / 工具行等 `TextShimmer` 文字染成「蓝 ↔ 强调色 ↔ 紫」三色主色渐变，4s 循环流动；强调色切换时中间色同步替换，重绘只动 `background-position`，不打扰宿主动画
- **桌面端干净底色**：dsh-workbench 会给侧栏与 Windows 标题条刷一层胶片颗粒（`--wb-grain`），浅色 flavor 上整片发灰发脏；主题里将其置空，侧栏 / 标题条恢复纯色
- **标题栏与会话同色**：Windows 标题条内置刷侧栏色，会在窗口顶部压一条灰带；标题条与 frame 底色一并改为跟随 `--dsw-alias-bg-base`，与会话面板连成一整片。交界处的 16px 圆角改由侧栏自己画（`border-radius: 0 16px 0 0`），白色标题栏顺着圆弧抱住侧栏 —— 圆角缺口是会话底色而不是侧栏色，既保留圆角又不会在白底上露出侧栏色的楔形块
- **品牌化首屏加载页**：内联 Catppuccin logo + 四个呼吸点，随已保存的 flavor 自动变色，logo 缺失时安全降级为默认加载页
- **设置面板「Catppuccin」**：在 Web 设置页注册专属分区，设置经 Typert RPC 持久化到 Host 设置文档，刷新 / 重启自动恢复
- **兼容内置同名主题**：与 DSH 内置 Catppuccin 主题共存时自动跳过重复注册，不冲突

## 📸 截图

**启动加载页（Boot Splash）**

| Latte（浅色） | Mocha（深色） |
| --- | --- |
| ![catppuccin-latte-landing](assests/catppuccin-latte-landing.png) | ![catppuccin-mocha-landing](assests/catppuccin-mocha-landing.png) |

**主界面（Main Workspace）**

| Latte（浅色） | Mocha（深色） |
| --- | --- |
| ![catppuccin-latte-preview](assests/catppuccin-latte-preview.png) | ![catppuccin-mocha-preview](assests/catppuccin-mocha-preview.png) |

**设置面板（Settings → Catppuccin）**

![catppuccin-setting](assests/catppuccin-setting.png)

## 📦 安装

> 需要 DeepSeek Harness 环境，且插件通过 profile（默认 `web`）的 pnpm 依赖树加载。

**方式一：通过 `dsh plugin` 命令**

```bash
# 从 npm 安装（发布后）
dsh plugin --profile web add dsh-catppuccin-x

# 或直接从 GitHub 安装（未发布时）
dsh plugin --profile web add github:shineK9/dsh-catppuccin-x
```

**方式二：手动 pnpm**

```bash
cd ~/.dsh/profiles/web
pnpm add dsh-catppuccin-x
```

安装完成后重启 DSH（或刷新 Web 页面），在 **设置 → Catppuccin** 中进行个性化配置。

## 🎨 使用

打开 Web 设置页，左侧选择 **Catppuccin** 分区：

1. **主题**：点击 Latte / Coldbrew / Frappé / Macchiato / Mocha 卡片切换 flavor（同步改变启动页配色）
2. **强调色**：点击色点选择强调色，品牌主色、按钮、选中态、品牌徽章同步变化

所有设置自动保存，刷新页面或重启 Web 后仍然保留。

> 字体（正文 / 代码 / 终端）请使用 DSH 原生设置 **设置 → 通用 → 更多字体设置**；插件不再覆盖 `:root` 字体变量，旧版本保存在插件设置里的字体字段会被忽略。
>
> 终端（xterm）配色由 DSH 以 JS 配置注入，CSS token 覆盖不到，不在本插件范围内。

## 🛠 开发

```
├── lib/
│   ├── index.js          # 宿主半：设置命名空间注册 + catppuccinTheme 服务 + splash 注入
│   ├── client.js         # 浏览器端：flavor 注册 / 强调色叠加 / 内置 UI 面补齐 / 徽章前景阈值 / 文字流光 / 设置面板
│   ├── splash.js         # 首屏加载页纯函数模块（可独立测试）
│   └── typert.host.js    # Typert RPC 清单（与客户端 remote 调用一一对应）
├── test/
│   ├── splash.test.js    # splash 模块回归测试
│   ├── client.test.js    # 样式归属契约回归
│   └── theme.test.js     # 字体下线 / 徽章前景阈值 / 文字流光 / 内置 UI 面回归
├── scripts/
│   └── extract-theme-tokens.mjs  # 从 app.asar 重新抽取 token 参考表
├── docs/reference/
│   ├── dsh-theme-tokens.md       # 573 个可覆盖 token 总表（含浅/深色值与插件覆盖标记）
│   ├── dsh-theme-tokens.html     # 同一份数据的可搜索查看器
│   └── README.md                 # 文档说明与刷新方式
├── cordis.patch.yml      # profile 层插入声明（bundle patch）
├── logo.svg              # 启动页 Catppuccin logo
└── assests/              # 截图素材
```

运行测试：

```bash
node --test
```

主题 token 参考表（DSH 升级后刷新）：

```bash
node scripts/extract-theme-tokens.mjs "<path-to-app.asar>"
```

## 📄 许可

[MIT](LICENSE)



