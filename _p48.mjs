import { readFileSync } from "node:fs"
const asar = readFileSync("D:/Tools/Deepseek Harness Desktop/resources/app.asar", "utf8")
let i = asar.indexOf("AppFrame_module_css_default.sidebarCol")
let n = 0
while (i !== -1 && n < 3) {
  console.log("---\n" + asar.slice(Math.max(0, i - 500), i + 400).replace(/\s+/g, " "))
  i = asar.indexOf("AppFrame_module_css_default.sidebarCol", i + 1); n++
}
