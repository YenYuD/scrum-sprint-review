#!/usr/bin/env node
/**
 * gen-fake-data.js — 產生完全虛構的示範資料，寫進 raw/。
 *
 * 這支程式只為了讓公開 demo 有東西可看：資料全是捏造的（虛構團隊 GreenCart、
 * 虛構成員、虛構票），schema 與真實版一致，好讓 build-data.js 的演算法照常運作。
 * 真正使用時請改接自己的 Jira / GitHub 資料（見 README）。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PROJECT = 'SHOP';
const ME = 'Jordan Lee';
const PM = 'Mia Wong';       // 幫忙指派票的人
const QA = 'Sam Chen';       // handoff 的對象

// 六個雙週 sprint，讓最後一個剛好在「現在」附近，demo 看起來是最新的
const DAY = 86400000;
const now = Date.now();
const SPRINTS = Array.from({ length: 6 }, (_, i) => {
  const start = now - (6 - i) * 14 * DAY;
  const end = start + 14 * DAY;
  const active = i === 5;
  return {
    id: 100 + i,
    slug: `S${i + 1}`,
    name: `GreenCart Sprint ${i + 1}`,
    state: active ? 'active' : 'closed',
    startDate: new Date(start).toISOString(),
    endDate: new Date(end).toISOString(),
    completeDate: active ? null : new Date(end - DAY).toISOString(),
    goal: [
      '結帳流程改版 > 購物車優化 > 搜尋相關性',
      '會員中心重構 > 優惠券系統 > 效能',
      '行動版結帳 > 金流串接 > 客訴熱點修正',
      '搜尋自動完成 > 商品比較 > A/B 測試框架',
      '推薦系統 v2 > 庫存即時同步 > 無障礙',
      '訂單追蹤 > 退貨流程 > 年度大促備戰',
    ][i],
  };
});
const inSprint = i => SPRINTS[i].startDate.slice(0, 10) + 'T03:00:00.000Z';
// 回傳某 sprint 窗口內第 n 天的時間點
const at = (i, day, hour = 10) =>
  new Date(Date.parse(SPRINTS[i].startDate) + day * DAY + hour * 3600000).toISOString();

// 每張票一個「劇本」，產生器據此生 changelog 事件
// scenario: handoff | self-close | pr-merge | rework | wip | touched
const TICKETS = [
  ['結帳頁重構為單頁流程', 'Feature', 8, 'handoff', 0],
  ['購物車金額計算在優惠疊加時出錯', 'Bug', 3, 'self-close', 0],
  ['商品列表圖片改用延遲載入', 'Optimization', 2, 'pr-merge', 0],
  ['新增「稍後再買」清單', 'Feature', 5, 'handoff', 1],
  ['搜尋結果排序依相關性加權', 'Feature', 5, 'rework', 1],
  ['修正 iOS 鍵盤遮住結帳按鈕', 'Bug', 2, 'self-close', 1],
  ['優惠券輸入框支援貼上自動去空白', 'Task', 1, 'pr-merge', 2],
  ['會員中心改用新的卡片元件', 'Feature', 8, 'handoff', 2],
  ['商品比較頁 RWD 在平板破版', 'Bug', 3, 'self-close', 2],
  ['結帳金流串接第三方支付', 'Feature', 13, 'rework', 3],
  ['下單後導向訂單詳情而非首頁', 'Task', 2, 'handoff', 3],
  ['搜尋自動完成的 API 節流', 'Optimization', 3, 'pr-merge', 3],
  ['訂單追蹤頁顯示物流狀態時間軸', 'Feature', 8, 'handoff', 4],
  ['退貨申請表單欄位驗證', 'Feature', 5, 'self-close', 4],
  ['商品卡片在列表與推薦區樣式不一致', 'Bug', 2, 'touched', 4],
  ['大促倒數計時元件', 'Feature', 5, 'wip', 5],
  ['庫存即時同步的 WebSocket 重連', 'Optimization', 5, 'self-close', 5],
  ['退貨流程串接客服工單', 'Feature', 8, 'wip', 5],
].map((t, i) => ({
  key: `${PROJECT}-${101 + i}`,
  summary: t[0], type: t[1], points: t[2], scenario: t[3], sprintIdx: t[4],
}));

const prs = [];
let prNum = 40;

function buildEvents(t) {
  const i = t.sprintIdx;
  const ev = [];
  // 指派給我、我開工
  ev.push({ at: at(i, 1, 9), by: PM, field: 'assignee', from: null, to: ME });
  ev.push({ at: at(i, 1, 10), by: ME, field: 'status', from: 'Planning', to: 'To Do' });
  const scenariosWithStart = ['handoff', 'self-close', 'pr-merge', 'rework'];
  if (scenariosWithStart.includes(t.scenario) || t.scenario === 'wip') {
    ev.push({ at: at(i, 2, 11), by: ME, field: 'status', from: 'To Do', to: 'In Progress' });
  }

  const addPr = (createDay, mergeDay) => {
    const number = ++prNum;
    const created = at(i, createDay, 14);
    const merged = mergeDay != null;
    prs.push({
      number,
      title: `feat(${t.key}): ${t.summary}`,
      state: merged ? 'merged' : 'open',
      createdAt: created,
      closedAt: merged ? at(i, mergeDay, 16) : null,
      url: `https://github.com/your-org/greencart-app/pull/${number}`,
      repository: { name: 'greencart-app', nameWithOwner: 'your-org/greencart-app' },
    });
  };

  switch (t.scenario) {
    case 'handoff':
      // 我做完把票轉交給 QA（狀態不一定變）
      addPr(3, 6);
      ev.push({ at: at(i, 7, 15), by: ME, field: 'assignee', from: ME, to: QA });
      break;
    case 'self-close':
      // 我自己把狀態推到 Testing
      ev.push({ at: at(i, 6, 14), by: ME, field: 'status', from: 'In Progress', to: 'Testing' });
      break;
    case 'pr-merge':
      // 沒有手動改狀態，完成訊號來自 PR merged
      addPr(2, 5);
      break;
    case 'rework': {
      // 完成 → 退回 → 再完成，算一次重工
      addPr(3, 6);
      ev.push({ at: at(i, 7, 15), by: ME, field: 'assignee', from: ME, to: QA });
      ev.push({ at: at(i, 9, 10), by: QA, field: 'assignee', from: QA, to: ME });
      ev.push({ at: at(i, 9, 11), by: ME, field: 'status', from: 'Testing', to: 'In Progress' });
      ev.push({ at: at(i, 11, 14), by: ME, field: 'status', from: 'In Progress', to: 'Testing' });
      ev.push({ at: at(i, 11, 15), by: ME, field: 'assignee', from: ME, to: QA });
      break;
    }
    case 'touched':
      // 經手但沒真正開工：票一度掛在我名下，但由 PM 轉走（by 不是我），不算完成
      ev.push({ at: at(i, 3, 10), by: PM, field: 'assignee', from: ME, to: PM });
      break;
    case 'wip':
      // 仍在進行中，沒有完成訊號
      break;
  }
  return ev;
}

// 票的目前狀態（給表格顯示用），粗略依劇本給
const STATUS_BY_SCENARIO = {
  handoff: 'Testing', 'self-close': 'Testing', 'pr-merge': 'Wait For Release',
  rework: 'Testing', touched: 'In Progress', wip: 'In Progress',
};
const ASSIGNEE_BY_SCENARIO = {
  handoff: 'Sam Chen', 'self-close': 'Jordan Lee', 'pr-merge': 'Jordan Lee',
  rework: 'Sam Chen', touched: 'Mia Wong', wip: 'Jordan Lee',
};

const ticketsOut = TICKETS.map(t => ({
  key: t.key,
  summary: t.summary,
  type: t.type,
  subtask: false,
  status: STATUS_BY_SCENARIO[t.scenario],
  assignee: ASSIGNEE_BY_SCENARIO[t.scenario],
  points: t.points,
  parent: null,
  url: `https://example.atlassian.net/browse/${t.key}`,
  sprints: [{ id: SPRINTS[t.sprintIdx].id, name: SPRINTS[t.sprintIdx].name,
             state: SPRINTS[t.sprintIdx].state, startDate: SPRINTS[t.sprintIdx].startDate,
             endDate: SPRINTS[t.sprintIdx].endDate, completeDate: SPRINTS[t.sprintIdx].completeDate }],
}));

// 寫檔
fs.mkdirSync(path.join(ROOT, 'raw'), { recursive: true });
const w = (name, obj) => fs.writeFileSync(path.join(ROOT, 'raw', name), JSON.stringify(obj, null, 2));
w('sprints.json', SPRINTS);
w('tickets.json', ticketsOut);
for (const t of TICKETS) w(`events-${t.key}.json`, { key: t.key, events: buildEvents(t) });
w('prs.json', prs);

console.log(`產生 ${TICKETS.length} 張票、${prs.length} 個 PR、${SPRINTS.length} 個 sprint 的假資料到 raw/`);
console.log('接著跑 `node scripts/build-data.js` 產生 dashboard 資料。');
