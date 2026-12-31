# 泳道时钟 · Pool Set Clock

A self-contained, offline pool interval timer with a Simplified Chinese interface. No build, analytics or network requests.

下载 `index.html`，用浏览器打开。设置组数、每组距离、每组泳时和休息秒数。点击「开始」后会自动切换游泳与休息。可暂停、跳段或复位。点击「导出 CSV」保存计划表。

## 核对示例

10 × 100 米，每组 2 分 20 秒，组间休息 40 秒。净泳时为 23 分 20 秒，9 次休息合计 6 分钟，总计 29 分 20 秒。配速只使用净泳时。

计时基于浏览器的单调时钟。请保持屏幕常亮，后台或休眠可能影响显示。刷新会清空计划和进度。CSV 记录计划时间，不记录实际成绩。

## Development

Run `node test.cjs` with Node.js 18 or newer. The tests exercise the calculations and timer state with a simulated clock. To report a bug, include the four input values, browser, expected and observed times.

MIT licensed. Developed with OpenAI Codex.
