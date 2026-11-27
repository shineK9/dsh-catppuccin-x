import { readFileSync, writeFileSync } from "node:fs"
const file = "lib/client.js"
const raw = readFileSync(file, "utf8")
const crlf = raw.includes("\r\n")
let src = raw.replace(/\r\n/g, "\n")

const oldBlock = `      // 圆角改由侧栏自己去画：侧栏顶边右端 16px 收圆，白色标题栏顺着圆弧抱住它，
      // 交界处仍是一个干净的圆角，而不是直角切边。侧栏类名是 CSS Module 的
      // "*_sidebarCol"（局部名稳定，哈希前缀可变），故用后缀匹配。
      'html[data-windows-titlebar] div:has(> [data-shell-overlay]) > [class*="_sidebarCol"]{border-radius:0 var(--dsh-windows-content-radius,16px) 0 0;corner-shape:round}',`
if (!src.includes(oldBlock)) throw new Error("rule block missing")

const newBlock = `      // 交界处直接切成直角：侧栏顶边与标题栏底边、侧栏右边与会话左边相接，
      // 不再留圆角。centerCol 自带的左上圆角在白色 frame 上不可见（白压白），
      // 所以这里不用去动 DSH 的 centerCol 规则。
      'html[data-windows-titlebar] div:has(> [data-shell-overlay]) > [class*="_sidebarCol"]{border-radius:0}',`

src = src.replace(oldBlock, newBlock)
writeFileSync(file, crlf ? src.replace(/\n/g, "\r\n") : src)
console.log("radius removed")

const t = "test/theme.test.js"
const traw = readFileSync(t, "utf8")
const tcrlf = traw.includes("\r\n")
let ts = traw.replace(/\r\n/g, "\n")
const oldAssert = `  assert.ok(
    bundle.includes('[class*="_sidebarCol"]{border-radius:0 var(--dsh-windows-content-radius,16px) 0 0;corner-shape:round}'),
    'the sidebar must own the rounding at the junction'
  )`
if (!ts.includes(oldAssert)) throw new Error("assert block missing")
ts = ts.replace(oldAssert, `  assert.ok(
    bundle.includes('[class*="_sidebarCol"]{border-radius:0}'),
    'the junction must be a square corner (no radius on the sidebar)'
  )`)
writeFileSync(t, tcrlf ? ts.replace(/\n/g, "\r\n") : ts)
console.log("test updated")
