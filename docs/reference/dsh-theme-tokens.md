# DSH 可覆盖 Token 总表

> 来源：DeepSeek Harness 内置主题样式（`body` / `body[data-ds-dark-theme]` / `:root`）+ 组件 CSS 实际消费的变量 + 插件 `dsh-catppuccin-x` 的 `lib/client.js`。
> 共 **574** 个 token；✓ 表示当前 catppuccin-x 插件已经在覆盖它。
> 生成方式：`node scripts/extract-theme-tokens.mjs "<path-to-app.asar>"`（DSH 升级后重跑即可刷新）。

说明：CSS 自定义属性理论上都能覆盖，但只有被内置样式实际消费的才会生效；本表只收内置样式**实际定义/使用**的 token。覆盖方式：主题 `theme.register({ tokens })`、强调色层 `theme.overrideTokens()`，或插件 CSS 里按作用域写 `--token: value`。

## 分组概览

| 分组 | 数量 | token 前缀 | 用途 |
| --- | ---: | --- | --- |
| 语义别名 alias | 136 | `--dsw-alias-*` | 组件读取的语义 token：文字/背景/边框/品牌/状态/滚动条/markdown 等 |
| 组件专用 specific | 21 | `--dsw-specific-*` | 特定组件专用：气泡、输入框、侧栏、菜单、选择器等 |
| 布局 & 组件变量 | 51 | `--dsh-*` | 组件自己定义、可在作用域内覆盖的变量：会话宽度、字号、流间距、滚动条、composer 等 |
| 仅在组件中消费 | 59 | `var(--dsw-*) / var(--dsh-*)` | 没有全局定义、只作为 var() 回退值或运行时由组件写入的变量，覆盖后同样生效 |
| 圆角 / 阴影 / 过渡 | 15 | `--dsw-radius-* / --dsw-shadow-* / --ds-transition-*` | 圆角、阴影层级、focus ring、遮罩、缓动与时长 |
| 渐变 / 滚动条 / 其他 | 16 | `其余 --dsw-*` | 渐变、菜单表面、滚动条初始化值、shiki 代码高亮配色等 |
| 字体排印 font | 184 | `--dsw-font-*` | markdown 标题/正文、代码、brand 字体等字体 shorthand 与分项 token |
| 静态色板 static | 81 | `--dsw-static-*` | 原始色阶（neutral / neutral-bluish / blue / deepseek / red / green / amber），alias 的取值来源 |
| 插件私有 | 11 | `--cppc-*` | dsh-catppuccin-x 自己的变量（流光三色、hovercard 等） |

## 语义别名 alias（136）

| Token | 浅色 | 深色 | 插件 |
| --- | --- | --- | :---: |
| `--dsw-alias-bg-base` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-950) | ✓ |
| `--dsw-alias-bg-document-preview` | var(--dsw-static-neutral-bluish-100) | var(--dsw-static-neutral-bluish-950) | ✓ |
| `--dsw-alias-bg-document-selection` | color-mix(in srgb, var(--dsw-static-blue-500) 40%, transparent) | color-mix(in srgb, var(--dsw-static-blue-500) 40%, transparent) | ✓ |
| `--dsw-alias-bg-layer-1` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-875) | ✓ |
| `--dsw-alias-bg-layer-2` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-850) | ✓ |
| `--dsw-alias-bg-layer-3` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-800) | ✓ |
| `--dsw-alias-bg-mask-1` | #0000003d | #00000080 |  |
| `--dsw-alias-bg-mask-2` | #0000001f | #0003 |  |
| `--dsw-alias-bg-mask-3` | #0000007a | #0000007a |  |
| `--dsw-alias-bg-mask-drop` | #ffffffb3 | #272730b3 |  |
| `--dsw-alias-bg-mask-photo` | #000000e0 | #000000e0 |  |
| `--dsw-alias-bg-module-platform` | var(--dsw-static-neutral-bluish-60) | var(--dsw-static-neutral-bluish-800) | ✓ |
| `--dsw-alias-bg-multi-select` | var(--dsw-static-neutral-bluish-60) | var(--dsw-static-neutral-850) | ✓ |
| `--dsw-alias-bg-overlay` | var(--dsw-static-neutral-bluish-150) | var(--dsw-static-neutral-bluish-700) | ✓ |
| `--dsw-alias-bg-skeleton` | #0000000a | #ffffff14 | ✓ |
| `--dsw-alias-border-inverted` | #0000 | #ffffff0f | ✓ |
| `--dsw-alias-border-inverted2` | #0000 | #ffffff14 | ✓ |
| `--dsw-alias-border-l1` | #0000000a | #ffffff0f | ✓ |
| `--dsw-alias-border-l2` | #0000001a | #ffffff1f | ✓ |
| `--dsw-alias-border-l2-darkmode-thin` | #0000001a | #ffffff0f | ✓ |
| `--dsw-alias-border-l3` | #0000001f | #ffffff29 | ✓ |
| `--dsw-alias-border-l4` | #00000029 | #fff3 | ✓ |
| `--dsw-alias-border-selected` | var(--dsw-static-neutral-bluish-400) | var(--dsw-static-neutral-bluish-400) | ✓ |
| `--dsw-alias-brand-primary` | var(--dsw-static-neutral-bluish-1000) | var(--dsw-static-neutral-bluish-50) | ✓ |
| `--dsw-alias-brand-primary-invert` | var(--dsw-static-neutral-bluish-1000) | var(--dsw-static-neutral-bluish-50) | ✓ |
| `--dsw-alias-brand-primary-new-colorprimary-new-color` | #4176e6 | var(--dsw-static-deepseek-450) | ✓ |
| `--dsw-alias-brand-text` | var(--dsw-static-neutral-bluish-1000) | var(--dsw-static-neutral-bluish-50) | ✓ |
| `--dsw-alias-button-contrast-fill` | var(--dsw-static-neutral-bluish-700) | var(--dsw-static-neutral-bluish-50) | ✓ |
| `--dsw-alias-button-elevated-fill` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-750) | ✓ |
| `--dsw-alias-button-floating-fill` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-850) | ✓ |
| `--dsw-alias-button-floating-hover` | var(--dsw-static-neutral-bluish-75) | var(--dsw-static-neutral-bluish-800) | ✓ |
| `--dsw-alias-button-ghost-active-border` | var(--dsw-static-neutral-bluish-500) | var(--dsw-static-neutral-bluish-600) | ✓ |
| `--dsw-alias-button-ghost-active-fill` | var(--dsw-static-neutral-bluish-100) | var(--dsw-static-neutral-bluish-750) | ✓ |
| `--dsw-alias-button-ghost-active-hover` | var(--dsw-static-neutral-bluish-150) | var(--dsw-static-neutral-bluish-700) | ✓ |
| `--dsw-alias-button-info-fill` | var(--dsw-static-deepseek-500) | var(--dsw-static-deepseek-400) | ✓ |
| `--dsw-alias-button-info-hover` | var(--dsw-static-deepseek-400) | var(--dsw-static-deepseek-500) | ✓ |
| `--dsw-alias-button-primary-dimmed` | var(--dsw-static-neutral-bluish-100) | var(--dsw-static-neutral-bluish-750) | ✓ |
| `--dsw-alias-button-primary-fill` | var(--dsw-alias-brand-primary) | var(--dsw-alias-brand-primary) | ✓ |
| `--dsw-alias-button-primary-hover` | var(--dsw-static-neutral-bluish-750) | var(--dsw-static-neutral-bluish-100) | ✓ |
| `--dsw-alias-button-tool-bar-fill` | #54555780 | #54555780 | ✓ |
| `--dsw-alias-button-tool-bar-fill-invisible` | #1f1f1f5c | #1f1f1f5c | ✓ |
| `--dsw-alias-button-tool-bar-hover` | #54555799 | #54555799 | ✓ |
| `--dsw-alias-card-fill` | var(--dsw-static-neutral-50) | var(--dsw-static-neutral-850) | ✓ |
| `--dsw-alias-card-fill-hover` | var(--dsw-static-neutral-100) | var(--dsw-static-neutral-800) | ✓ |
| `--dsw-alias-card-tile-fill` | color-mix(in srgb, var(--dsw-static-neutral-00) 50%, transparent) | color-mix(in srgb, var(--dsw-static-neutral-00) 5%, transparent) | ✓ |
| `--dsw-alias-chart-messages` | var(--dsw-static-blue-450) | var(--dsw-static-blue-450) | ✓ |
| `--dsw-alias-chart-system` | var(--dsw-static-neutral-bluish-400) | var(--dsw-static-neutral-bluish-400) | ✓ |
| `--dsw-alias-chart-tools` | var(--dsw-static-violet-400) | var(--dsw-static-violet-400) | ✓ |
| `--dsw-alias-code-diff-added` | var(--dsw-static-green-500-a08) | var(--dsw-static-green-500-a12) | ✓ |
| `--dsw-alias-code-diff-deleted` | var(--dsw-static-red-600-a08) | var(--dsw-static-red-400-a12) | ✓ |
| `--dsw-alias-file-diff-added-bg` | #e6f4e7 | #1f3124 | ✓ |
| `--dsw-alias-file-diff-added-gutter` | #edf7ed | #132016 | ✓ |
| `--dsw-alias-file-diff-added-marker` | #01a241 | #41c977 | ✓ |
| `--dsw-alias-file-diff-deleted-bg` | #fce6e2 | #3c1f1b | ✓ |
| `--dsw-alias-file-diff-deleted-gutter` | #fdece9 | #28130e | ✓ |
| `--dsw-alias-file-diff-deleted-marker` | #ba2723 | #fa423e | ✓ |
| `--dsw-alias-hovercard-bg` | var(--dsw-static-neutral-bluish-850) | var(--dsw-static-neutral-bluish-850) | ✓ |
| `--dsw-alias-hovercard-label-primary` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-00) | ✓ |
| `--dsw-alias-hovercard-label-secondary` | var(--dsw-static-neutral-bluish-300) | var(--dsw-static-neutral-bluish-300) | ✓ |
| `--dsw-alias-hovercard-label-tertiary` | var(--dsw-static-neutral-bluish-400) | var(--dsw-static-neutral-bluish-400) | ✓ |
| `--dsw-alias-hovercard-state-done` | var(--dsw-static-violet-400) | var(--dsw-static-violet-400) | ✓ |
| `--dsw-alias-hovercard-state-error` | var(--dsw-static-red-400) | var(--dsw-static-red-400) | ✓ |
| `--dsw-alias-illustration-background` | var(--dsw-static-neutral-bluish-55) | var(--dsw-static-neutral-bluish-850) | ✓ |
| `--dsw-alias-illustration-backing` | var(--dsw-static-neutral-bluish-310) | var(--dsw-static-neutral-bluish-750) | ✓ |
| `--dsw-alias-illustration-detail` | var(--dsw-static-neutral-bluish-310) | var(--dsw-static-neutral-bluish-600) | ✓ |
| `--dsw-alias-illustration-inset` | var(--dsw-alias-illustration-surface) | var(--dsw-alias-illustration-backing) | ✓ |
| `--dsw-alias-illustration-shadow` | var(--dsw-alias-illustration-surface) | var(--dsw-alias-illustration-backing) | ✓ |
| `--dsw-alias-illustration-surface` | var(--dsw-static-neutral-bluish-90) | var(--dsw-static-neutral-bluish-700) | ✓ |
| `--dsw-alias-interactive-bg-active` | #2631481a | #ffffff24 | ✓ |
| `--dsw-alias-interactive-bg-hover` | #2631480f | #ffffff14 | ✓ |
| `--dsw-alias-interactive-bg-hover-accent` | #26314824 | #ffffff3d | ✓ |
| `--dsw-alias-interactive-bg-hover-danger` | #ec13130d | #f25a5a26 | ✓ |
| `--dsw-alias-interactive-bg-hover-solid` | var(--dsw-static-neutral-bluish-75) | var(--dsw-static-neutral-bluish-800) | ✓ |
| `--dsw-alias-json-tree-hover` | #3c40430a | #e8eaed0d | ✓ |
| `--dsw-alias-json-tree-icon` | #5f6368 | #9aa0a6 | ✓ |
| `--dsw-alias-json-tree-keyword` | #1c00cf | #99c8ff | ✓ |
| `--dsw-alias-json-tree-number` | #1c00cf | #99c8ff | ✓ |
| `--dsw-alias-json-tree-property` | #881391 | #5db0d7 | ✓ |
| `--dsw-alias-json-tree-punctuation` | #202124 | #e8eaed | ✓ |
| `--dsw-alias-json-tree-string` | #c41a16 | #f28b82 | ✓ |
| `--dsw-alias-label-caption` | var(--dsw-static-neutral-bluish-400) | var(--dsw-static-neutral-bluish-600) | ✓ |
| `--dsw-alias-label-deep-diving` | color-mix(in srgb, var(--dsw-static-deepseek-500) 70%, var(--dsw-static-blue-950)) | color-mix(in srgb, var(--dsw-static-deepseek-450) 55%, var(--dsw-static-neutral-bluish-400)) | ✓ |
| `--dsw-alias-label-deep-diving-shimmer` | color-mix(in srgb, var(--dsw-static-deepseek-500) 30%, var(--dsw-static-blue-950)) | color-mix(in srgb, var(--dsw-static-blue-300) 65%, var(--dsw-static-deepseek-400)) | ✓ |
| `--dsw-alias-label-dimmed` | var(--dsw-static-neutral-bluish-200) | var(--dsw-static-neutral-bluish-750) | ✓ |
| `--dsw-alias-label-document-preview` | var(--dsw-static-neutral-bluish-700) | var(--dsw-static-neutral-bluish-300) | ✓ |
| `--dsw-alias-label-on-color` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-00) | ✓ |
| `--dsw-alias-label-primary` | var(--dsw-static-neutral-bluish-1000) | var(--dsw-static-neutral-bluish-50) | ✓ |
| `--dsw-alias-label-primary-bluish` | var(--dsw-static-blue-900) | var(--dsw-static-neutral-bluish-50) | ✓ |
| `--dsw-alias-label-primary-dimmed` | var(--dsw-static-neutral-bluish-950) | var(--dsw-static-neutral-bluish-100) | ✓ |
| `--dsw-alias-label-primary-foreground` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-1000) | ✓ |
| `--dsw-alias-label-primary-inverted` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-800) | ✓ |
| `--dsw-alias-label-secondary` | var(--dsw-static-neutral-bluish-700) | var(--dsw-static-neutral-bluish-300) | ✓ |
| `--dsw-alias-label-shimmer` | color-mix(in srgb, var(--dsw-static-neutral-1000) 30%, transparent) | color-mix(in srgb, var(--dsw-static-neutral-00) 45%, transparent) | ✓ |
| `--dsw-alias-label-tertiary` | var(--dsw-static-neutral-bluish-600) | var(--dsw-static-neutral-bluish-400) | ✓ |
| `--dsw-alias-link` | var(--dsw-static-deepseek-500) | var(--dsw-static-deepseek-400) | ✓ |
| `--dsw-alias-markdown-citation` | var(--dsw-static-neutral-bluish-100) | var(--dsw-static-neutral-bluish-800) | ✓ |
| `--dsw-alias-markdown-code-block` | var(--dsw-static-neutral-bluish-50) | var(--dsw-static-neutral-bluish-900) | ✓ |
| `--dsw-alias-markdown-code-block-banner` | var(--dsw-static-neutral-bluish-50) | var(--dsw-static-neutral-bluish-850) | ✓ |
| `--dsw-alias-markdown-code-segment-selected` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-800) | ✓ |
| `--dsw-alias-markdown-code-segment-unselected` | var(--dsw-static-neutral-bluish-75) | var(--dsw-static-neutral-bluish-900) | ✓ |
| `--dsw-alias-markdown-inline-code` | var(--dsw-static-neutral-50) | var(--dsw-static-neutral-800) | ✓ |
| `--dsw-alias-markdown-placeholder` | var(--dsw-static-neutral-bluish-60) | var(--dsw-static-neutral-bluish-850) | ✓ |
| `--dsw-alias-markdown-tag` | var(--dsw-static-neutral-bluish-75) | var(--dsw-static-neutral-bluish-850) | ✓ |
| `--dsw-alias-menu-group-header-fill` | #f8f9faf0 | #303136f0 | ✓ |
| `--dsw-alias-menu-icon` | var(--dsw-static-neutral-bluish-800) | var(--dsw-alias-label-primary-dimmed) | ✓ |
| `--dsw-alias-onboarding-accent` | #3964fe |  | ✓ |
| `--dsw-alias-onboarding-card-fill` | color-mix(in srgb, var(--dsw-static-neutral-bluish-00) 80%, transparent) | color-mix(in srgb, var(--dsw-static-neutral-bluish-850) 80%, transparent) | ✓ |
| `--dsw-alias-onboarding-secondary-fill` | var(--dsw-static-neutral-bluish-00) | #48494c | ✓ |
| `--dsw-alias-scrollbar-bg-l1` | var(--dsw-static-neutral-200) | var(--dsw-static-neutral-700) | ✓ |
| `--dsw-alias-scrollbar-bg-l2` | var(--dsw-static-neutral-200) | var(--dsw-static-neutral-600) | ✓ |
| `--dsw-alias-scrollbar-hover-l1` | var(--dsw-static-neutral-300) | var(--dsw-static-neutral-600) | ✓ |
| `--dsw-alias-scrollbar-hover-l2` | var(--dsw-static-neutral-300) | var(--dsw-static-neutral-550) | ✓ |
| `--dsw-alias-settings-card-fill` | var(--dsw-alias-bg-layer-2) |  | ✓ |
| `--dsw-alias-state-business-primary` | var(--dsw-static-deepseek-500) | var(--dsw-static-deepseek-400) | ✓ |
| `--dsw-alias-state-business-tertiary` | var(--dsw-static-deepseek-100) | var(--dsw-static-deepseek-800) | ✓ |
| `--dsw-alias-state-done-primary` | var(--dsw-static-violet-600) | var(--dsw-static-violet-400) | ✓ |
| `--dsw-alias-state-error-primary` | var(--dsw-static-red-600) | var(--dsw-static-red-400) | ✓ |
| `--dsw-alias-state-error-secondary` | var(--dsw-static-red-400) | var(--dsw-static-red-400) | ✓ |
| `--dsw-alias-state-idle-primary` | var(--dsw-static-neutral-300) | var(--dsw-static-neutral-600) | ✓ |
| `--dsw-alias-state-success-primary` | var(--dsw-static-green-500) | var(--dsw-static-green-500) | ✓ |
| `--dsw-alias-state-success-secondary` | var(--dsw-static-green-400) | var(--dsw-static-green-400) | ✓ |
| `--dsw-alias-state-success-tertiary` | var(--dsw-static-green-100) | var(--dsw-static-green-900) | ✓ |
| `--dsw-alias-state-warn-label` | var(--dsw-static-amber-600) | var(--dsw-static-amber-600) | ✓ |
| `--dsw-alias-state-warn-primary` | var(--dsw-static-amber-500) | var(--dsw-static-amber-500) | ✓ |
| `--dsw-alias-state-warn-secondary` | var(--dsw-static-amber-400) | var(--dsw-static-amber-400) | ✓ |
| `--dsw-alias-state-warn-tertiary` | var(--dsw-static-amber-100) | var(--dsw-static-amber-900) | ✓ |
| `--dsw-alias-switch-thumb` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-400) | ✓ |
| `--dsw-alias-toast-action` | var(--dsw-static-deepseek-400) | var(--dsw-static-deepseek-400) | ✓ |
| `--dsw-alias-toast-bg` | var(--dsw-static-neutral-bluish-800) | var(--dsw-static-neutral-bluish-750) | ✓ |
| `--dsw-alias-toast-label` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-00) | ✓ |
| `--dsw-alias-tooltip-bg` | var(--dsw-static-neutral-bluish-850) | var(--dsw-static-neutral-bluish-750) | ✓ |
| `--dsw-alias-tooltip-key-bg` | color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%) | color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%) | ✓ |
| `--dsw-alias-tooltip-label` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-00) | ✓ |
| `--dsw-alias-trajectory-accent` | var(--dsw-static-blue-500) | var(--dsw-static-blue-500) | ✓ |
| `--dsw-alias-turn-trigger-bg` | var(--dsw-alias-markdown-code-block) | var(--dsw-alias-interactive-bg-hover) | ✓ |
| `--dsw-alias-turn-trigger-bg-hover` | var(--dsw-alias-interactive-bg-hover) | var(--dsw-alias-interactive-bg-active) | ✓ |

## 组件专用 specific（21）

| Token | 浅色 | 深色 | 插件 |
| --- | --- | --- | :---: |
| `--dsw-specific-bubble` | var(--dsw-static-deepseek-50) | var(--dsw-static-neutral-bluish-850) | ✓ |
| `--dsw-specific-bubble-highlight` | var(--dsw-static-deepseek-200) | var(--dsw-static-neutral-bluish-750) | ✓ |
| `--dsw-specific-file-upload-track` | #00000014 | #00000014 | ✓ |
| `--dsw-specific-guide-hero` | var(--dsw-static-neutral-200) | var(--dsw-static-neutral-700) | ✓ |
| `--dsw-specific-input-major` | var(--dsw-static-neutral-bluish-00) | var(--dsw-static-neutral-bluish-850) | ✓ |
| `--dsw-specific-login-input` | var(--dsw-static-neutral-bluish-50) | var(--dsw-static-neutral-bluish-900) | ✓ |
| `--dsw-specific-menu` | var(--dsw-menu-surface-fill) | var(--dsw-menu-surface-fill) | ✓ |
| `--dsw-specific-selector` | var(--dsw-static-neutral-bluish-60) | var(--dsw-static-neutral-bluish-800) | ✓ |
| `--dsw-specific-sidebar-fill` | var(--dsw-static-neutral-bluish-50) | var(--dsw-static-neutral-bluish-900) | ✓ |
| `--dsw-specific-sidebar-glass-collapsed-fill` | transparent | var(--dsw-specific-sidebar-glass-fill) | ✓ |
| `--dsw-specific-sidebar-glass-collapsed-hover` | var(--dsw-alias-interactive-bg-hover) | var(--dsw-specific-sidebar-glass-hover) | ✓ |
| `--dsw-specific-sidebar-glass-fill` | #ffffff8c | #ffffff26 | ✓ |
| `--dsw-specific-sidebar-glass-hover` | #ffffff4d | #fff3 | ✓ |
| `--dsw-specific-sidebar-nav-item-active` | var(--dsw-static-neutral-bluish-100) | var(--dsw-static-neutral-bluish-750) | ✓ |
| `--dsw-specific-sidebar-nav-item-active-accent` | var(--dsw-static-deepseek-100) | var(--dsw-static-neutral-bluish-800) | ✓ |
| `--dsw-specific-sidebar-right-flash` | var(--dsw-alias-brand-primary-new-colorprimary-new-color) | var(--dsw-static-neutral-00) | ✓ |
| `--dsw-specific-sidebar-tint` | color-mix(in srgb, color-mix(in srgb, var(--dsw-specific-sidebar-fill) 97%, #7a9bf0) 40%, transparent) | color-mix(in srgb, var(--dsw-specific-sidebar-fill) 50%, transparent) | ✓ |
| `--dsw-specific-sidebar-wash-bottom` | #8f89b817 | #8f89b812 | ✓ |
| `--dsw-specific-sidebar-wash-bottom-clear` | #8f89b800 |  | ✓ |
| `--dsw-specific-sidebar-wash-top` | #7a9bf01a |  | ✓ |
| `--dsw-specific-tip` | var(--dsw-static-neutral-bluish-60) |  | ✓ |

## 布局 & 组件变量（51）

| Token | 浅色 | 深色 | 插件 |
| --- | --- | --- | :---: |
| `--dsh-answer-field-padding` | 0 |  |  |
| `--dsh-assistant-block-gap` | 16px |  |  |
| `--dsh-boot-border` | rgb(0 0 0 / 10%) |  |  |
| `--dsh-boot-brand` | #0f1115 |  |  |
| `--dsh-boot-label-primary` | #0f1115 |  |  |
| `--dsh-boot-label-secondary` | #61666b |  |  |
| `--dsh-boot-label-tertiary` | #81858c |  |  |
| `--dsh-button-outline-color` | transparent |  |  |
| `--dsh-chat-content-width` | var(--dsh-chat-user-width,clamp(680px, calc(var(--dsh-conversation-column-width,0px) * .64), 920px)) |  |  |
| `--dsh-chat-flow-gap` | 12px |  |  |
| `--dsh-code-font-delta` | calc(var(--dsh-code-font-size,11px) - 11px) |  |  |
| `--dsh-compaction-header-height` | calc(24px + var(--dsh-content-font-delta,0px)) |  |  |
| `--dsh-composer-card-max-width` | calc(var(--dsh-chat-content-width) + 32px) |  |  |
| `--dsh-composer-dock-inset` | 8px |  |  |
| `--dsh-composer-model-icon-display` | block |  |  |
| `--dsh-composer-side-clearance` | 16px |  |  |
| `--dsh-composer-stack-gap` | 6px |  |  |
| `--dsh-composer-text-max-height` | 336px |  |  |
| `--dsh-content-font-delta` | calc(var(--dsh-content-font-size,14px) - 14px) |  |  |
| `--dsh-content-font-delta-secondary` | calc(var(--dsh-content-font-size-secondary) - 13px) |  |  |
| `--dsh-content-font-size-secondary` | min(calc(var(--dsh-content-font-size,14px) - 1px), max(13px, calc(var(--dsh-content-font-size,14px) - 2px))) |  |  |
| `--dsh-dockkit-dock-layer` | 10 |  |  |
| `--dsh-dockkit-float-layer` | 60 |  |  |
| `--dsh-dockkit-float-top` | calc(var(--dsh-windows-titlebar-height) + 20px) |  |  |
| `--dsh-dockkit-strip-inline-start` | 88px |  |  |
| `--dsh-file-type-default-color` | var(--dsw-static-deepseek-500) |  |  |
| `--dsh-file-type-violet` | rgb(139, 118, 246) |  |  |
| `--dsh-frame-chrome-top` | var(--dsh-windows-titlebar-height) |  |  |
| `--dsh-frame-leading-clearance` | 160px |  |  |
| `--dsh-frame-overlay-top` | calc(var(--dsh-frame-top-clearance) + 20px) |  |  |
| `--dsh-frame-top-clearance` | 48px |  |  |
| `--dsh-menu-wide-align` | start |  |  |
| `--dsh-menu-window-top` | max(12px, var(--dsh-frame-overlay-top, 12px)) |  |  |
| `--dsh-onboarding-border-angle` | 90deg |  |  |
| `--dsh-scrollbar-thumb` | var(--dsw-alias-scrollbar-bg-l1) |  |  |
| `--dsh-scrollbar-thumb-border` | 0px |  |  |
| `--dsh-scrollbar-thumb-hover` | var(--dsw-alias-scrollbar-hover-l1) |  |  |
| `--dsh-scrollbar-track-margin` | 0px |  |  |
| `--dsh-scrollbar-width` | 6px |  |  |
| `--dsh-sidebar-label-gap` | 6px |  |  |
| `--dsh-sidebar-paint-inset` | 3px |  |  |
| `--dsh-sidebar-row-padding` | 12px |  |  |
| `--dsh-subagent-menu-width` | min(360px, calc(100vw - 32px)) |  |  |
| `--dsh-tab-hit-inline` | 10px |  |  |
| `--dsh-table-lead` | calc(var(--dsh-table-spare) + min(var(--dsh-chat-content-width), 100cqw) - 100%) |  |  |
| `--dsh-table-spare` | max(0px, calc((100cqw - var(--dsh-chat-content-width)) / 2)) |  |  |
| `--dsh-trajectory-bottom-clearance` | calc(var(--dsh-composer-height,152px) + 16px) |  |  |
| `--dsh-trajectory-toolbar-height` | 32px |  |  |
| `--dsh-warning-window-top` | max(12px, var(--dsh-frame-overlay-top,12px)) |  |  |
| `--dsh-windows-content-radius` | 16px |  |  |
| `--dsh-windows-menu-start` | 84px |  |  |

## 仅在组件中消费（59）

| Token | 浅色 | 深色 | 插件 |
| --- | --- | --- | :---: |
| `--dsh-boot-arc` | 72deg |  |  |
| `--dsh-code-font-size` | 11px |  |  |
| `--dsh-composer-height` | 152px |  |  |
| `--dsh-composer-hint` | （var 回退值） |  |  |
| `--dsh-content-font-size` | 14px |  |  |
| `--dsh-conversation-column-width` | 0px |  |  |
| `--dsh-conversation-viewport-height` | 100dvh |  |  |
| `--dsh-dockkit-float-height` | （var 回退值） |  |  |
| `--dsh-dockkit-float-width` | （var 回退值） |  |  |
| `--dsh-dockkit-float-x` | （var 回退值） |  |  |
| `--dsh-dockkit-float-y` | （var 回退值） |  |  |
| `--dsh-file-type-icon-color` | var(--dsh-file-type-default-color) |  |  |
| `--dsh-font-family-code` | var(--dsh-font-family-code-default) |  |  |
| `--dsh-font-family-text` | var(--dsh-font-family-text-default) |  |  |
| `--dsh-font-mono` | monospace |  |  |
| `--dsh-hairline-width` | .5px |  |  |
| `--dsh-hover-preview-fade` | （var 回退值） |  |  |
| `--dsh-menu-anchor` | （var 回退值） |  |  |
| `--dsh-menu-dismiss` | （var 回退值） |  |  |
| `--dsh-menu-enter` | （var 回退值） |  |  |
| `--dsh-menu-replace` | （var 回退值） |  |  |
| `--dsh-model-anchor` | （var 回退值） |  |  |
| `--dsh-segment-count` | （var 回退值） |  |  |
| `--dsh-segment-index` | （var 回退值） |  |  |
| `--dsh-sidebar-width` | （var 回退值） |  |  |
| `--dsh-submenu-height` | 0px |  |  |
| `--dsh-submenu-parent` | （var 回退值） |  |  |
| `--dsh-submenu-row-offset` | 0px |  |  |
| `--dsh-toast-hold` | 3s |  |  |
| `--dsh-width-handle-pointer-y` | 50% |  |  |
| `--dsh-windows-sidebar-width` | （var 回退值） |  |  |
| `--dsh-windows-titlebar-height` | （var 回退值） |  |  |
| `--dsh-workspace-indent` | 0px |  |  |
| `--dsw-alias-bg-elevated` | #fff |  | ✓ |
| `--dsw-alias-bg-l1` | （var 回退值） |  |  |
| `--dsw-alias-bg-l2` | （var 回退值） |  |  |
| `--dsw-alias-bg-layer-4` | （var 回退值） |  |  |
| `--dsw-alias-fill-l1` | （var 回退值） |  |  |
| `--dsw-alias-fill-l2` | （var 回退值） |  |  |
| `--dsw-alias-fill-tsp-secondary` | （var 回退值） |  |  |
| `--dsw-alias-label-error` | （var 回退值） |  | ✓ |
| `--dsw-alias-label-quaternary` | （var 回退值） |  |  |
| `--dsw-alias-onboarding-checkbox-border` | （var 回退值） |  | ✓ |
| `--dsw-alias-separator-primary` | （var 回退值） |  |  |
| `--dsw-alias-settings-card-stroke` | （var 回退值） |  | ✓ |
| `--dsw-corner-shape` | （var 回退值） |  |  |
| `--dsw-desktop-window-tint` | （var 回退值） |  |  |
| `--dsw-elevation-panel` | （var 回退值） |  |  |
| `--dsw-elevation-prominent` | （var 回退值） |  |  |
| `--dsw-elevation-soft` | （var 回退值） |  |  |
| `--dsw-elevation-stroke` | （var 回退值） |  |  |
| `--dsw-focus-ring-color` | var(--dsw-alias-state-business-primary) |  | ✓ |
| `--dsw-focus-ring-width` | （var 回退值） |  |  |
| `--dsw-font` | sans-serif |  |  |
| `--dsw-font-mono` | ui-monospace, SFMono-Regular, Menlo, monospace |  |  |
| `--dsw-menu-backdrop-filter` | （var 回退值） |  |  |
| `--dsw-radius-panel` | （var 回退值） |  |  |
| `--dsw-specific-sidebar-wash-top-clear` | （var 回退值） |  | ✓ |
| `--dsw-static-violet-600` | （var 回退值） |  | ✓ |

## 圆角 / 阴影 / 过渡（15）

| Token | 浅色 | 深色 | 插件 |
| --- | --- | --- | :---: |
| `--ds-ease-in-out` | cubic-bezier(.4, 0, .2, 1) |  |  |
| `--ds-transition-duration` | .2s |  |  |
| `--ds-transition-duration-fast` | .1s |  |  |
| `--ds-transition-duration-slow` | .3s |  |  |
| `--dsw-elevation-stroke-color` | var(--dsw-alias-border-l4) |  |  |
| `--dsw-mask-blur` | none |  |  |
| `--dsw-radius-lg` | 16px |  |  |
| `--dsw-radius-md` | 12px |  |  |
| `--dsw-radius-sm` | 8px |  |  |
| `--dsw-radius-xl` | 20px |  |  |
| `--dsw-radius-xs` | 4px |  |  |
| `--dsw-shadow-lv1` | 0 2px 4px 0 #0000000d |  |  |
| `--dsw-shadow-lv1-blur` | 0 4px 12px 0 #00000005 |  |  |
| `--dsw-shadow-lv2` | 0 4px 12px 0 #00000005, 0 2px 8px 0 #0000000a |  |  |
| `--dsw-shadow-lv3` | 0 0 1px 0 #0003, 0 0 4px 0 #00000005, 0 12px 32px 0 #00000014 |  |  |

## 渐变 / 滚动条 / 其他（16）

| Token | 浅色 | 深色 | 插件 |
| --- | --- | --- | :---: |
| `--dsw-gradient-onboarding-blue-stops` | #3964fe 18.75%, #398efe 51.78%, #6dccff 86.252%, #3964fe |  | ✓ |
| `--dsw-gradient-onboarding-cyan-stops` | #0293b4 21.154%, #2dc8eb 50.954%, #aff0ff 85.326%, #0293b4 |  | ✓ |
| `--dsw-gradient-onboarding-violet-stops` | #2a2fb6 33.102%, #8b76f6 50.954%, #c5c0ff 85.326%, #2a2fb6 |  | ✓ |
| `--dsw-linear-gradient-think` | linear-gradient(180deg, #fff 20.19%, #fff0 100%) | linear-gradient(180deg, #151517 20.19%, #15151700 100%) | ✓ |
| `--dsw-linear-think-select` | linear-gradient(180deg, #f5f6f7 20.19%, #f5f6f700 100%) |  | ✓ |
| `--dsw-menu-surface-fill` | #fcfdfeb3 | #303136a3 | ✓ |
| `--shiki-background` | var(--dsw-alias-markdown-code-block) |  |  |
| `--shiki-foreground` | var(--dsw-alias-label-primary) |  |  |
| `--shiki-token-comment` | #868e96 | #adb5bd | ✓ |
| `--shiki-token-constant` | #1c7ed6 | #4dabf7 | ✓ |
| `--shiki-token-function` | #6741d9 | #b197fc | ✓ |
| `--shiki-token-keyword` | #d6336c | #faa2c1 | ✓ |
| `--shiki-token-parameter` | #e8590c | #ffa94d | ✓ |
| `--shiki-token-punctuation` | #495057 | #ced4da | ✓ |
| `--shiki-token-string` | #2f9e44 | #69db7c | ✓ |
| `--shiki-token-string-expression` | #2b8a3e | #8ce99a | ✓ |

## 字体排印 font（184）

| Token | 浅色 | 深色 | 插件 |
| --- | --- | --- | :---: |
| `--ds-font-family-code` | var(--dsh-font-family-code-default) |  |  |
| `--dsh-font-family-code-default` | "SF Mono", "JetBrains Mono", "Fira Code", Consolas, "Liberation Mono", Menlo, Courier, "PingFang SC", "Microsoft YaHei" |  |  |
| `--dsh-font-family-text-default` | -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif |  |  |
| `--dsw-font-base-16` | 16px/24px var(--dsw-font-family) |  |  |
| `--dsw-font-base-16-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-base-16-font-size` | 16px |  |  |
| `--dsw-font-base-16-font-style` | normal |  |  |
| `--dsw-font-base-16-font-weight` | 400 |  |  |
| `--dsw-font-base-16-line-height` | 24px |  |  |
| `--dsw-font-base-strong-16` | 500 16px/24px var(--dsw-font-family) |  |  |
| `--dsw-font-base-strong-16-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-base-strong-16-font-size` | 16px |  |  |
| `--dsw-font-base-strong-16-font-style` | normal |  |  |
| `--dsw-font-base-strong-16-font-weight` | 500 |  |  |
| `--dsw-font-base-strong-16-line-height` | 24px |  |  |
| `--dsw-font-family` | var(--dsh-font-family-text-default) |  |  |
| `--dsw-font-family-brand` | "Montserrat", var(--dsh-font-family-text-default) |  |  |
| `--dsw-font-l-20` | 500 20px/28px var(--dsw-font-family) |  |  |
| `--dsw-font-l-20-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-l-20-font-size` | 20px |  |  |
| `--dsw-font-l-20-font-style` | normal |  |  |
| `--dsw-font-l-20-font-weight` | 500 |  |  |
| `--dsw-font-l-20-line-height` | 28px |  |  |
| `--dsw-font-m-18` | 500 16px/28px var(--dsw-font-family) |  |  |
| `--dsw-font-m-18-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-m-18-font-size` | 16px |  |  |
| `--dsw-font-m-18-font-style` | normal |  |  |
| `--dsw-font-m-18-font-weight` | 500 |  |  |
| `--dsw-font-m-18-line-height` | 28px |  |  |
| `--dsw-font-markdown-base` | var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-base-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-base-font-size` | var(--dsh-content-font-size,14px) |  |  |
| `--dsw-font-markdown-base-font-style` | normal |  |  |
| `--dsw-font-markdown-base-font-weight` | 400 |  |  |
| `--dsw-font-markdown-base-italic` | italic var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-base-italic-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-base-italic-font-size` | var(--dsh-content-font-size,14px) |  |  |
| `--dsw-font-markdown-base-italic-font-style` | italic |  |  |
| `--dsw-font-markdown-base-italic-font-weight` | 400 |  |  |
| `--dsw-font-markdown-base-italic-line-height` | calc(24px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-base-line-height` | calc(24px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-base-strong` | 600 var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-base-strong-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-base-strong-font-size` | var(--dsh-content-font-size,14px) |  |  |
| `--dsw-font-markdown-base-strong-font-style` | normal |  |  |
| `--dsw-font-markdown-base-strong-font-weight` | 600 |  |  |
| `--dsw-font-markdown-base-strong-italic` | italic 600 var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-base-strong-italic-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-base-strong-italic-font-size` | var(--dsh-content-font-size,14px) |  |  |
| `--dsw-font-markdown-base-strong-italic-font-style` | italic |  |  |
| `--dsw-font-markdown-base-strong-italic-font-weight` | 600 |  |  |
| `--dsw-font-markdown-base-strong-italic-line-height` | calc(24px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-base-strong-line-height` | calc(24px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-code` | calc(12px + var(--dsh-code-font-delta)) / calc(19px + var(--dsh-code-font-delta)) var(--ds-font-family-code) |  |  |
| `--dsw-font-markdown-code-block` | var(--dsh-code-font-size,11px) / calc(19px + var(--dsh-code-font-delta)) var(--ds-font-family-code) |  |  |
| `--dsw-font-markdown-code-block-font-family` | var(--ds-font-family-code) |  |  |
| `--dsw-font-markdown-code-block-font-size` | var(--dsh-code-font-size,11px) |  |  |
| `--dsw-font-markdown-code-block-font-style` | normal |  |  |
| `--dsw-font-markdown-code-block-font-weight` | 400 |  |  |
| `--dsw-font-markdown-code-block-line-height` | calc(19px + var(--dsh-code-font-delta)) |  |  |
| `--dsw-font-markdown-code-block-small` | var(--dsh-code-font-size,11px) / calc(16px + var(--dsh-code-font-delta)) var(--ds-font-family-code) |  |  |
| `--dsw-font-markdown-code-block-small-font-family` | var(--ds-font-family-code) |  |  |
| `--dsw-font-markdown-code-block-small-font-size` | var(--dsh-code-font-size,11px) |  |  |
| `--dsw-font-markdown-code-block-small-font-style` | normal |  |  |
| `--dsw-font-markdown-code-block-small-font-weight` | 400 |  |  |
| `--dsw-font-markdown-code-block-small-line-height` | calc(16px + var(--dsh-code-font-delta)) |  |  |
| `--dsw-font-markdown-code-font-family` | var(--ds-font-family-code) |  |  |
| `--dsw-font-markdown-code-font-size` | calc(12px + var(--dsh-code-font-delta)) |  |  |
| `--dsw-font-markdown-code-font-style` | normal |  |  |
| `--dsw-font-markdown-code-font-weight` | 400 |  |  |
| `--dsw-font-markdown-code-line-height` | calc(19px + var(--dsh-code-font-delta)) |  |  |
| `--dsw-font-markdown-h1` | 700 calc(21px + var(--dsh-content-font-delta)) / calc(30px + var(--dsh-content-font-delta)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-h1-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-h1-font-size` | calc(21px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-h1-font-style` | normal |  |  |
| `--dsw-font-markdown-h1-font-weight` | 700 |  |  |
| `--dsw-font-markdown-h1-line-height` | calc(30px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-h2` | 700 calc(19px + var(--dsh-content-font-delta)) / calc(28px + var(--dsh-content-font-delta)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-h2-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-h2-font-size` | calc(19px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-h2-font-style` | normal |  |  |
| `--dsw-font-markdown-h2-font-weight` | 700 |  |  |
| `--dsw-font-markdown-h2-line-height` | calc(28px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-h3` | 700 calc(18px + var(--dsh-content-font-delta)) / calc(26px + var(--dsh-content-font-delta)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-h3-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-h3-font-size` | calc(18px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-h3-font-style` | normal |  |  |
| `--dsw-font-markdown-h3-font-weight` | 700 |  |  |
| `--dsw-font-markdown-h3-line-height` | calc(26px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-h4` | 600 var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-h4-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-h4-font-size` | var(--dsh-content-font-size,14px) |  |  |
| `--dsw-font-markdown-h4-font-style` | normal |  |  |
| `--dsw-font-markdown-h4-font-weight` | 600 |  |  |
| `--dsw-font-markdown-h4-line-height` | calc(24px + var(--dsh-content-font-delta)) |  |  |
| `--dsw-font-markdown-small` | 12px/20px var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-small-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-small-font-size` | 12px |  |  |
| `--dsw-font-markdown-small-font-style` | normal |  |  |
| `--dsw-font-markdown-small-font-weight` | 400 |  |  |
| `--dsw-font-markdown-small-italic` | italic 12px/20px var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-small-italic-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-small-italic-font-size` | 12px |  |  |
| `--dsw-font-markdown-small-italic-font-style` | italic |  |  |
| `--dsw-font-markdown-small-italic-font-weight` | 400 |  |  |
| `--dsw-font-markdown-small-italic-line-height` | 20px |  |  |
| `--dsw-font-markdown-small-line-height` | 20px |  |  |
| `--dsw-font-markdown-small-strong` | 600 12px/20px var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-small-strong-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-small-strong-font-size` | 12px |  |  |
| `--dsw-font-markdown-small-strong-font-style` | normal |  |  |
| `--dsw-font-markdown-small-strong-font-weight` | 600 |  |  |
| `--dsw-font-markdown-small-strong-italic` | italic 600 12px/20px var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-small-strong-italic-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-small-strong-italic-font-size` | 12px |  |  |
| `--dsw-font-markdown-small-strong-italic-font-style` | italic |  |  |
| `--dsw-font-markdown-small-strong-italic-font-weight` | 600 |  |  |
| `--dsw-font-markdown-small-strong-italic-line-height` | 20px |  |  |
| `--dsw-font-markdown-small-strong-line-height` | 20px |  |  |
| `--dsw-font-markdown-table` | var(--dsh-content-font-size-secondary,13px)/calc(22px + var(--dsh-content-font-delta-secondary,0px)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-table-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-table-font-size` | var(--dsh-content-font-size-secondary,13px) |  |  |
| `--dsw-font-markdown-table-font-style` | normal |  |  |
| `--dsw-font-markdown-table-font-weight` | 400 |  |  |
| `--dsw-font-markdown-table-head` | 500 var(--dsh-content-font-size-secondary,13px)/calc(22px + var(--dsh-content-font-delta-secondary,0px)) var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-table-head-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-markdown-table-head-font-size` | var(--dsh-content-font-size-secondary,13px) |  |  |
| `--dsw-font-markdown-table-head-font-style` | normal |  |  |
| `--dsw-font-markdown-table-head-font-weight` | 500 |  |  |
| `--dsw-font-markdown-table-head-line-height` | calc(22px + var(--dsh-content-font-delta-secondary,0px)) |  |  |
| `--dsw-font-markdown-table-line-height` | calc(22px + var(--dsh-content-font-delta-secondary,0px)) |  |  |
| `--dsw-font-s-14` | 14px/22px var(--dsw-font-family) |  |  |
| `--dsw-font-s-14-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-s-14-font-size` | 14px |  |  |
| `--dsw-font-s-14-font-style` | normal |  |  |
| `--dsw-font-s-14-font-weight` | 400 |  |  |
| `--dsw-font-s-14-line-height` | 22px |  |  |
| `--dsw-font-s-strong-14` | 500 14px/22px var(--dsw-font-family) |  |  |
| `--dsw-font-s-strong-14-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-s-strong-14-font-size` | 14px |  |  |
| `--dsw-font-s-strong-14-font-style` | normal |  |  |
| `--dsw-font-s-strong-14-font-weight` | 500 |  |  |
| `--dsw-font-s-strong-14-line-height` | 22px |  |  |
| `--dsw-font-xl-24` | 600 24px/32px var(--dsw-font-family) |  |  |
| `--dsw-font-xl-24-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-xl-24-font-size` | 24px |  |  |
| `--dsw-font-xl-24-font-style` | normal |  |  |
| `--dsw-font-xl-24-font-weight` | 600 |  |  |
| `--dsw-font-xl-24-line-height` | 32px |  |  |
| `--dsw-font-xs-13` | 13px/20px var(--dsw-font-family) |  |  |
| `--dsw-font-xs-13-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-xs-13-font-size` | 13px |  |  |
| `--dsw-font-xs-13-font-style` | normal |  |  |
| `--dsw-font-xs-13-font-weight` | 400 |  |  |
| `--dsw-font-xs-13-line-height` | 20px |  |  |
| `--dsw-font-xs-strong-13` | 500 13px/20px var(--dsw-font-family) |  |  |
| `--dsw-font-xs-strong-13-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-xs-strong-13-font-size` | 13px |  |  |
| `--dsw-font-xs-strong-13-font-style` | normal |  |  |
| `--dsw-font-xs-strong-13-font-weight` | 500 |  |  |
| `--dsw-font-xs-strong-13-line-height` | 20px |  |  |
| `--dsw-font-xxs-12` | 12px/18px var(--dsw-font-family) |  |  |
| `--dsw-font-xxs-12-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-xxs-12-font-size` | 12px |  |  |
| `--dsw-font-xxs-12-font-style` | normal |  |  |
| `--dsw-font-xxs-12-font-weight` | 400 |  |  |
| `--dsw-font-xxs-12-line-height` | 18px |  |  |
| `--dsw-font-xxs-strong-12` | 500 12px/18px var(--dsw-font-family) |  |  |
| `--dsw-font-xxs-strong-12-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-xxs-strong-12-font-size` | 12px |  |  |
| `--dsw-font-xxs-strong-12-font-style` | normal |  |  |
| `--dsw-font-xxs-strong-12-font-weight` | 500 |  |  |
| `--dsw-font-xxs-strong-12-line-height` | 18px |  |  |
| `--dsw-font-xxxs-11` | 11px/14px var(--dsw-font-family) |  |  |
| `--dsw-font-xxxs-11-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-xxxs-11-font-size` | 11px |  |  |
| `--dsw-font-xxxs-11-font-style` | normal |  |  |
| `--dsw-font-xxxs-11-font-weight` | 400 |  |  |
| `--dsw-font-xxxs-11-line-height` | 14px |  |  |
| `--dsw-font-xxxs-strong-11` | 500 11px/14px var(--dsw-font-family) |  |  |
| `--dsw-font-xxxs-strong-11-font-family` | var(--dsw-font-family) |  |  |
| `--dsw-font-xxxs-strong-11-font-size` | 11px |  |  |
| `--dsw-font-xxxs-strong-11-font-weight` | 500 |  |  |
| `--dsw-font-xxxs-strong-11-line-height` | 14px |  |  |

## 静态色板 static（81）

| Token | 浅色 | 深色 | 插件 |
| --- | --- | --- | :---: |
| `--dsw-static-amber-100` | #fef5e7 | #fef5e7 | ✓ |
| `--dsw-static-amber-400` | #f7ad31 | #f7ad31 | ✓ |
| `--dsw-static-amber-500` | #f59e0b | #f59e0b | ✓ |
| `--dsw-static-amber-600` | #dd8629 | #dd8629 | ✓ |
| `--dsw-static-amber-900` | #27241f | #27241f | ✓ |
| `--dsw-static-blue-100` | #dbeafe | #dbeafe |  |
| `--dsw-static-blue-300` | #93c5fd | #93c5fd |  |
| `--dsw-static-blue-400` | #60a5fa | #60a5fa |  |
| `--dsw-static-blue-450` | #4d93f8 | #4d93f8 |  |
| `--dsw-static-blue-50` | #eff6ff | #eff6ff |  |
| `--dsw-static-blue-500` | #3b82f6 | #3b82f6 |  |
| `--dsw-static-blue-50p` | #eaf3ff | #eaf3ff |  |
| `--dsw-static-blue-600` | #2563eb | #2563eb |  |
| `--dsw-static-blue-75` | #e5f0ff | #e5f0ff |  |
| `--dsw-static-blue-800` | #1e40af | #1e40af |  |
| `--dsw-static-blue-900` | #0e3074 | #0e3074 |  |
| `--dsw-static-blue-950` | #172554 | #172554 |  |
| `--dsw-static-deepseek-100` | #e4edfd | #e4edfd | ✓ |
| `--dsw-static-deepseek-200` | #d3e2ff | #d3e2ff | ✓ |
| `--dsw-static-deepseek-300` | #b7c8fe | #b7c8fe |  |
| `--dsw-static-deepseek-400` | #7aaaff | #7aaaff | ✓ |
| `--dsw-static-deepseek-450` | #5686fe | #5686fe | ✓ |
| `--dsw-static-deepseek-50` | #edf3fe | #edf3fe | ✓ |
| `--dsw-static-deepseek-500` | #4176e6 | #4176e6 | ✓ |
| `--dsw-static-deepseek-600` | #4868b2 | #4868b2 |  |
| `--dsw-static-deepseek-700-delete` | #2f4c8f | #2f4c8f |  |
| `--dsw-static-deepseek-800` | #34415b | #34415b | ✓ |
| `--dsw-static-deepseek-900` | #283142 | #283142 |  |
| `--dsw-static-green-100` | #e6faed | #e6faed | ✓ |
| `--dsw-static-green-400` | #4ed17e | #4ed17e | ✓ |
| `--dsw-static-green-500` | #22c55e | #22c55e | ✓ |
| `--dsw-static-green-500-a08` | #22c55e14 | #22c55e14 | ✓ |
| `--dsw-static-green-500-a12` | #22c55e1f | #22c55e1f | ✓ |
| `--dsw-static-green-900` | #233c2c | #233c2c | ✓ |
| `--dsw-static-neutral-00` | #fff | #fff |  |
| `--dsw-static-neutral-100` | #f5f5f5 | #f5f5f5 |  |
| `--dsw-static-neutral-1000` | #000 | #000 |  |
| `--dsw-static-neutral-150` | #ededed | #ededed |  |
| `--dsw-static-neutral-200` | #e5e5e5 | #e5e5e5 |  |
| `--dsw-static-neutral-250` | #dcdcdc | #dcdcdc |  |
| `--dsw-static-neutral-300` | #d4d4d4 | #d4d4d4 |  |
| `--dsw-static-neutral-400` | #a2a4a6 | #a2a4a6 |  |
| `--dsw-static-neutral-50` | #fafafa | #fafafa |  |
| `--dsw-static-neutral-500` | #7f8287 | #7f8287 |  |
| `--dsw-static-neutral-550` | #65676b | #65676b |  |
| `--dsw-static-neutral-600` | #545557 | #545557 |  |
| `--dsw-static-neutral-700` | #3c3c3d | #3c3c3d |  |
| `--dsw-static-neutral-800` | #292929 | #292929 |  |
| `--dsw-static-neutral-850` | #212123 | #212123 |  |
| `--dsw-static-neutral-900` | #0f0f0f | #0f0f0f |  |
| `--dsw-static-neutral-bluish-00` | #fff | #fff |  |
| `--dsw-static-neutral-bluish-100` | #ebeef2 | #ebeef2 |  |
| `--dsw-static-neutral-bluish-1000` | #0f1115 | #0f1115 |  |
| `--dsw-static-neutral-bluish-150` | #e9ecf2 | #e9ecf2 |  |
| `--dsw-static-neutral-bluish-200` | #e1e5ee | #e1e5ee |  |
| `--dsw-static-neutral-bluish-300` | #cfd3d6 | #cfd3d6 |  |
| `--dsw-static-neutral-bluish-310` | #cad2db | #cad2db |  |
| `--dsw-static-neutral-bluish-400` | #adb2b8 | #adb2b8 |  |
| `--dsw-static-neutral-bluish-50` | #f9fafb | #f9fafb |  |
| `--dsw-static-neutral-bluish-500` | #979da6 | #979da6 |  |
| `--dsw-static-neutral-bluish-55` | #f5f7fa | #f5f7fa |  |
| `--dsw-static-neutral-bluish-60` | #f5f6f7 | #f9fafb |  |
| `--dsw-static-neutral-bluish-600` | #81858c | #81858c |  |
| `--dsw-static-neutral-bluish-700` | #61666b | #61666b |  |
| `--dsw-static-neutral-bluish-75` | #f1f3f5 | #f1f3f5 |  |
| `--dsw-static-neutral-bluish-750` | #43454a | #43454a |  |
| `--dsw-static-neutral-bluish-800` | #353638 | #353638 |  |
| `--dsw-static-neutral-bluish-850` | #2c2c2e | #2c2c2e |  |
| `--dsw-static-neutral-bluish-875` | #232324 | #232324 |  |
| `--dsw-static-neutral-bluish-90` | #edf0f4 | #edf0f4 |  |
| `--dsw-static-neutral-bluish-900` | #1b1b1c | #1b1b1c |  |
| `--dsw-static-neutral-bluish-950` | #151517 | #151517 |  |
| `--dsw-static-red-100` | #fee2e2 | #fee2e2 | ✓ |
| `--dsw-static-red-400` | #f25a5a | #f25a5a | ✓ |
| `--dsw-static-red-400-a12` | #f25a5a1f | #f25a5a1f | ✓ |
| `--dsw-static-red-50` | #fef2f2 | #fef2f2 |  |
| `--dsw-static-red-500` | #ef4444 | #ef4444 | ✓ |
| `--dsw-static-red-600` | #ec1313 | #ec1313 | ✓ |
| `--dsw-static-red-600-a08` | #ec131314 | #ec131314 | ✓ |
| `--dsw-static-red-900` | #570c0c | #570c0c | ✓ |
| `--dsw-static-violet-400` | #a78bfa | #a78bfa | ✓ |

## 插件私有（11）

| Token | 浅色 | 深色 | 插件 |
| --- | --- | --- | :---: |
| `--cppc-hovercard-bg` | （插件注入） |  | ✓ |
| `--cppc-on-color-ink` | （插件注入） |  | ✓ |
| `--cppc-shimmer-1` | （插件注入） |  | ✓ |
| `--cppc-shimmer-2` | （插件注入） |  | ✓ |
| `--cppc-shimmer-3` | （插件注入） |  | ✓ |
| `--dsw-specific-sidebar-nav-item-hover` | （插件注入） |  | ✓ |
| `--dsw-static-deepseek-750` | （插件注入） |  | ✓ |
| `--dsw-static-violet-900` | （插件注入） |  | ✓ |
| `--primary` | （插件注入） |  | ✓ |
| `--primary-color` | （插件注入） |  | ✓ |
| `--shiki-token-link` | （插件注入） |  | ✓ |

## 会话 / 气泡相关速查

改聊天气泡时最先会用到的一批（完整值见上表）：

| Token | 作用 | 内置默认值（浅色） |
| --- | --- | --- |
| `--dsw-specific-bubble` | 用户消息气泡底色 | var(--dsw-static-deepseek-50) |
| `--dsw-specific-bubble-highlight` | 气泡高亮 / 选中态 | var(--dsw-static-deepseek-200) |
| `--dsw-radius-xl` | 气泡圆角（在 `[data-chat-flow-kind=user]` 上局部覆盖即可只影响气泡） | 20px |
| `--dsw-alias-label-primary` | 气泡文字色 | var(--dsw-static-neutral-bluish-1000) |
| `--dsw-alias-label-primary-foreground` | 品牌底上的字色（按钮/徽章） | var(--dsw-static-neutral-bluish-00) |
| `--dsw-alias-bg-layer-1` | 卡片 / 输入框底 | var(--dsw-static-neutral-bluish-00) |
| `--dsw-alias-border-l1` | 细分隔线 | #0000000a |
| `--dsw-alias-border-l2` | 常规边框 | #0000001a |
| `--dsw-alias-markdown-code-block` | 代码块底 | var(--dsw-static-neutral-bluish-50) |
| `--dsw-alias-markdown-inline-code` | 行内代码底 | var(--dsw-static-neutral-50) |
| `--dsh-chat-content-width` | 会话内容列宽（用户气泡叠了 .702 系数） | var(--dsh-chat-user-width,clamp(680px, calc(var(--dsh-conversation-column-width,0px) * .64), 920px)) |
| `--dsh-content-font-size` | 正文字号（气泡与消息共用） | 14px |
| `--dsh-chat-flow-gap` | 消息行间距 | 12px |
| `--dsh-scrollbar-thumb` | 滚动条滑块颜色 | var(--dsw-alias-scrollbar-bg-l1) |

> 气泡本体没有 data 属性、类名是构建哈希（如 `LOmM4q_bubble`），样式覆盖建议用 `[data-chat-flow-kind="user"]` 作用域 + `[class*="_bubble"]` 兜底。
