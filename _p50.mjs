import { readFileSync, writeFileSync } from "node:fs"
const file = "test/theme.test.js"
const raw = readFileSync(file, "utf8")
const crlf = raw.includes("\r\n")
let src = raw.replace(/\r\n/g, "\n")

const oldBlock = `  // 交界处的 16px 圆角由 centerCol 自己画，frame 仍是侧栏色 —— 圆角外侧的楔形缺口
  // 因此保持侧栏色，侧栏顶边顺着圆弧收进标题栏。
  assert.equal(bundle.includes('_centerCol{border-radius'), false, 'the corner must stay owned by DSH, not re-drawn')`
if (!src.includes(oldBlock)) throw new Error("test block missing")

const newBlock = `  // 交界处那个"角"不能是侧栏色：frame 底色换成会话底色，圆角改由侧栏自己画
  // （侧栏顶边右端收圆），白色标题栏顺着圆弧抱住侧栏。
  assert.ok(
    bundle.includes('html[data-windows-titlebar] div:has(> [data-shell-overlay]){background:var(--dsw-alias-bg-base)}'),
    'the frame must not show the sidebar colour in the corner gap'
  )
  assert.ok(
    bundle.includes('[class*="_sidebarCol"]{border-radius:0 var(--dsh-windows-content-radius,16px) 0 0;corner-shape:round}'),
    'the sidebar must own the rounding at the junction'
  )
  assert.equal(bundle.includes('_centerCol{border-radius'), false, 'the centre column keeps its own radius from DSH')`

src = src.replace(oldBlock, newBlock)
writeFileSync(file, crlf ? src.replace(/\n/g, "\r\n") : src)
console.log("test updated")
