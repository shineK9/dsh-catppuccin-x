import { readFileSync, writeFileSync } from "node:fs"
const edit = (f, fn) => {
  const raw = readFileSync(f, "utf8")
  const crlf = raw.includes("\r\n")
  const n = fn(raw.replace(/\r\n/g, "\n"))
  writeFileSync(f, crlf ? n.replace(/\n/g, "\r\n") : n)
}
edit("package.json", (s) => s.replace('"version": "0.7.2"', '"version": "0.7.3"'))
edit("package-lock.json", (s) => s.replace(/"version": "0\.7\.2"/g, '"version": "0.7.3"'))
edit("README.md", (s) => {
  const old = "交界处的 16px 圆角改由侧栏自己画（`border-radius: 0 16px 0 0`），白色标题栏顺着圆弧抱住侧栏 —— 圆角缺口是会话底色而不是侧栏色，既保留圆角又不会在白底上露出侧栏色的楔形块"
  if (!s.includes(old)) throw new Error("readme missing")
  return s.replace(old, "侧栏顶边右端直接切成直角（`border-radius: 0`）：标题栏底边、侧栏右边、会话左边三线相交，既没有侧栏色的楔形缺口，也没有多余的圆角")
})
console.log("ok")
