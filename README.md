# Icon 產生器

用 AI 生成或自己設計 App 圖示，存成 iPhone 與 PWA 用的 PNG、SVG。
合併自 `icon`（手動設計）與 `icon-ai`（AI 生成）。

網址：https://kftseng2oo1.github.io/icon/

- `index.html`：整個 App（單檔，無外部套件）
- `sw.js`：網路優先、離線用快取。改版時把 `CACHE` 的 `v3` 往上加，`index.html` 與 `manifest.json` 裡的 `?v=3` 也一起加，手機才會抓新圖示
- AI 生成走 `arcar.kftseng2oo1.workers.dev`
