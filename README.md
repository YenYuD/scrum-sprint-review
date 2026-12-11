# Scrum Sprint Review

**量化一個工程師每個 sprint 的實際產出**。

一個靜態 dashboard，把 **Jira 的 issue changelog** 和 **GitHub 的 PR** 合在一起，
它回答原始 Jira 看板看不出來的問題：
*我這個 sprint 到底完成幾張票、幾點、重工多少、還有幾張在進行中？*

> **線上 demo 的資料是捏造的。** 詳見下方 [去識別化說明](#去識別化說明)。

_想加截圖：跑_ `npm run demo`_、開_ `index.html`_，把畫面截圖放到_ `docs/screenshot.png`_。_

## 去識別化說明

這個 repo 是**我原本為自己工作做的一個內部工具，去識別化後的公開版**。原始版本由排程 agent
從公司的 Jira 和 GitHub 組織拉即時資料，追蹤我真實的 sprint 產出。為了能安全公開，所有機密的
東西都抽掉了：

| 原始版（私有） | 這個 repo（公開） |
| --- | --- |
| 真實的公司 Jira site、cloud ID、專案代號 | `config.json` 裡改成佔位值 |
| 真實的票、點數、PR、人名 | 由 `scripts/gen-fake-data.js` 產生的假資料 |
| 真實的 sprint 目標與摘要 | 虛構的 GreenCart 目標／摘要 |
| 完整 git 歷史（含票號、同事信箱） | 全新歷史，這個 repo 從乾淨狀態開始 |
| 彙整程式裡硬編的公司專案代號 | 改為從 `config.json` 的 `jira.project` 讀取 |
| `memory/` 裡的領域知識、協作者、寫作偏好 | 換成通用的 demo 範例 |

原始專案的真實人名、票號、數據、網址、憑證，在這個 repo 裡**完全不存在**。
**演算法和 UI 是真的，只有資料是捏造的。**

## 資料流

```mermaid
flowchart TD
  J["Jira changelog"] --> A1
  G["GitHub PRs"] --> A1
  subgraph AGENT["排程 LLM agent（每雙週）"]
    A1["抓資料寫進 raw/"]
    A2["跑 build-data.js 算指標"]
    A3["用 LLM 寫 summaries/ 摘要<br/>與 bullets/ 履歷素材"]
  end
  A1 --> R["raw/ 原始資料"]
  R --> A2
  MEM["memory/<br/>寫作風格・know-how"] --> A3
  R --> A3
  A2 --> D["data/data.js"]
  A3 --> D
  D --> H["index.html dashboard"]
```

這條 pipeline 有兩種輸出，合進同一份 `data/data.js`：

- **量化（確定性程式）**：`build-data.js` 從 changelog 和 PR 算出完成票數、點數、重工等指標。
- **質性（LLM）**：排程 agent 讀 `raw/` 和 `memory/` 的寫作風格，用 LLM 寫每個 sprint 的摘要和
  履歷 bullet，並守一條資安界線——只寫功能層級，不碰程式碼、檔名、金鑰、內部數字。

> demo 版的 `summaries/` 和 `bullets/` 是手寫的假範例；真實版由排程 agent 產生。

## 資料怎麼抓

兩個來源用不同管道，都由每雙週執行一次的排程 agent 觸發：

- **Jira**：透過 **Atlassian MCP**。用 JQL 查「assignee 曾是我」的票，再對每張票用
  `getJiraIssue`（`expand=changelog`）取狀態與 assignee 的變更事件，寫成 `raw/events-<KEY>.json`。
- **GitHub**：透過 **`gh` CLI** 的 `gh search prs`，抓我開的 PR 存成 `raw/prs.json`。

有一個實務上的坑：雲端 agent 沒有公司 GitHub organization 的存取權（搜尋會回 403），所以 PR 這段
改在本機筆電跑 `scripts/refresh-prs.sh`，並處理 `gh` 的雙帳號——用有 org 權限的帳號 token 做搜尋、
用個人帳號 push。少了 PR 這個訊號時，完成判定仍有 Jira 的 handoff 與 self-close 兩個訊號可用。

## 它不只是數票

真正有意思的是 `scripts/build-data.js`，它負責判斷一張票「真正完成」的時間點。很多團隊的
Jira 狀態是不可靠的訊號（票做完直接把 assignee 轉給 QA、狀態不變；或被 PM 批次調整）。所以
完成與否是靠**三個訊號推斷，取最早的那個**：

1. **handoff** — 我把票的 assignee 從自己轉給別人（只算*我自己*轉的；別人把我轉掉不算）。
2. **self-close** — 票還掛在我名下時，我親手把狀態推進 `Testing` / `DONE` / `Wait For Release`。
3. **pr-merge** — 標題含票號、由我開的 PR 被 merge。

另外：

- **重工**只在票「完成後」又退回 `In Progress` / `To Do`，之後再次出現完成訊號時才計算一次。
- **sprint 歸屬**用「完成時間點」落在哪個 sprint 窗口來算，不用票上的 sprint 欄位（票常跨
sprint，或事後被補掛）。

完成判定的流程：

```mermaid
flowchart TD
  T["一張票的 changelog + 我的 PR"] --> C{"出現完成訊號?"}
  C -->|"我把 assignee 轉給別人"| H["handoff"]
  C -->|"我自己推到 Testing/DONE"| S["self-close"]
  C -->|"我的 PR 被 merge"| P["pr-merge"]
  C -->|"都沒有"| W["進行中 / 經手"]
  H --> E["完成時間 = 三者取最早"]
  S --> E
  P --> E
  E --> RW{"完成後退回<br/>又再完成?"}
  RW -->|"是"| RWY["計一次重工"]
  RW -->|"否"| DONE["完成"]
```

dashboard 提供三個視圖 —— **趨勢**（跨 sprint 的圖表）、**Sprint 詳情**（逐票表格）、
**履歷素材庫**（每個 sprint 的成果條列）—— 全部用 inline SVG + 原生 JS，無框架、無伺服器。

## 跑 demo

```bash
npm run demo        # 產生假資料 + build
open index.html     # 或把整個資料夾部署到 GitHub Pages
```

`npm run demo` 做兩件事：

- `npm run gen` — `scripts/gen-fake-data.js` 產生捏造的 `raw/` 資料（虛構的「GreenCart」電商團隊）。
- `npm run build` — `scripts/build-data.js` 把 `raw/` 彙整成 `data/data.js`，由 `index.html` 讀取。

## 接自己的資料

1. 把 `config.example.json` 複製成 `config.json`，填入你的 Jira site／專案代號和 GitHub 帳號。
2. 把真實資料放進 `raw/`，格式跟產生器輸出的一樣：
   - `sprints.json`、`tickets.json`、`prs.json`，以及每張票一個 `events-<KEY>.json`
    （Jira changelog：`{ at, by, field, from, to }`）。
   - `scripts/refresh-prs.sh` 示範了一種用 `gh` CLI 抓 PR 的方式（repo、author、認證自己改）。
3. 跑 `npm run build`，再開 `index.html` 或部署到 GitHub Pages。

## 檔案結構

```
scripts/build-data.js     # 彙整程式（完成判定邏輯在這）
scripts/gen-fake-data.js  # 捏造的 demo 資料產生器
scripts/refresh-prs.sh    # 範例：用 gh CLI 抓 PR
config.json               # 佔位設定（demo 用）
index.html                # dashboard（inline SVG + 原生 JS）
raw/                       # 輸入資料（demo 為產生的假資料）
data/data.js              # build 的輸出，由 index.html 讀取
summaries/、bullets/        # 每個 sprint 的 markdown（LLM 產生），顯示在 dashboard 上
memory/                    # 給 agent 的寫作風格與領域知識（demo 為通用範例）
```

## License

MIT
