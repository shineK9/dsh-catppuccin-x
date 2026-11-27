import { readFileSync, writeFileSync } from "node:fs"
const file = "lib/client.js"
const raw = readFileSync(file, "utf8")
const crlf = raw.includes("\r\n")
let src = raw.replace(/\r\n/g, "\n")

const oldRule = `      // Windows 标题栏（frame 的 ::before 灰条）内置刷的是侧栏色，会在窗口顶部压出
      // 一条灰带；改成会话底色，与 centerCol 连成一整片。frame 自身仍是侧栏色，
      // 于是 centerCol 左上角那圈 16px 圆角外侧的楔形缺口正好是侧栏色 —— 侧栏顶边
      // 顺着圆角收进标题栏，不会露出白色直角。
      'html[data-windows-titlebar] div:has(> [data-shell-overlay])::before{background:var(--dsw-alias-bg-base)}',`
if (!src.includes(oldRule)) throw new Error("old rule missing")

const newRules = `      // Windows 标题栏（frame 的 ::before 灰条）内置刷的是侧栏色，会在窗口顶部压出
      // 一条灰带；改成会话底色，与 centerCol 连成一整片。
      'html[data-windows-titlebar] div:has(> [data-shell-overlay])::before{background:var(--dsw-alias-bg-base)}',
      // frame 自身也换成会话底色：centerCol 左上角那圈 16px 圆角外侧原本是 frame 的
      // 侧栏色，会在白底上留下一块侧栏色的楔形缺口（标题栏与会话之间的那个"角"）。
      // 改白之后缺口与会话同色。
      'html[data-windows-titlebar] div:has(> [data-shell-overlay]){background:var(--dsw-alias-bg-base)}',
      // 圆角改由侧栏自己去画：侧栏顶边右端 16px 收圆，白色标题栏顺着圆弧抱住它，
      // 交界处仍是一个干净的圆角，而不是直角切边。侧栏类名是 CSS Module 的
      // "*_sidebarCol"（局部名稳定，哈希前缀可变），故用后缀匹配。
      'html[data-windows-titlebar] div:has(> [data-shell-overlay]) > [class*="_sidebarCol"]{border-radius:0 var(--dsh-windows-content-radius,16px) 0 0;corner-shape:round}',`

src = src.replace(oldRule, newRules)
writeFileSync(file, crlf ? src.replace(/\n/g, "\r\n") : src)
console.log("rules updated")
