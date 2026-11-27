import { readFileSync, writeFileSync } from "node:fs"
const edit = (f, fn) => {
  const raw = readFileSync(f, "utf8")
  const crlf = raw.includes("\r\n")
  writeFileSync(f, (() => { const n = fn(raw.replace(/\r\n/g, "\n")); return crlf ? n.replace(/\n/g, "\r\n") : n })())
}
edit("package.json", (s) => s.replace('"version": "0.7.1"', '"version": "0.7.2"'))
edit("package-lock.json", (s) => s.replace(/"version": "0\.7\.1"/g, '"version": "0.7.2"'))
edit("README.md", (s) => {
  const old = "- **标题栏与会话同色**：Windows 标题条内置刷侧栏色，会在窗口顶部压一条灰带；改为跟随 `--dsw-alias-bg-base`，与会话面板连成一整片。会话面板左上角那圈 16px 圆角保持 DSH 自绘，圆角外侧的楔形缺口继续取侧栏色，侧栏顶边顺着圆弧收进标题栏"
  if (!s.includes(old)) throw new Error("readme bullet missing")
  return s.replace(old, "- **标题栏与会话同色**：Windows 标题条内置刷侧栏色，会在窗口顶部压一条灰带；标题条与 frame 底色一并改为跟随 `--dsw-alias-bg-base`，与会话面板连成一整片。交界处的 16px 圆角改由侧栏自己画（`border-radius: 0 16px 0 0`），白色标题栏顺着圆弧抱住侧栏 —— 圆角缺口是会话底色而不是侧栏色，既保留圆角又不会在白底上露出侧栏色的楔形块")
})
console.log("ok")
