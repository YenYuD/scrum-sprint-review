window.SPRINT_DATA = {
  "generatedAt": "2026-12-11T06:01:19.343Z",
  "me": "Jordan Lee",
  "jiraSite": "example.atlassian.net",
  "sprints": [
    {
      "id": 100,
      "slug": "S1",
      "name": "GreenCart Sprint 1",
      "state": "closed",
      "startDate": "2026-09-18T06:01:19.290Z",
      "endDate": "2026-10-02T06:01:19.290Z",
      "completeDate": "2026-10-01T06:01:19.290Z",
      "goal": "結帳流程改版 > 購物車優化 > 搜尋相關性",
      "metrics": {
        "completedTickets": 3,
        "storyPoints": 13,
        "byType": {
          "Feature": 1,
          "Bug": 1,
          "Optimization": 1
        },
        "prTotal": 2,
        "prMerged": 2,
        "rework": 0,
        "carryOver": 0
      },
      "tickets": [
        {
          "key": "SHOP-101",
          "summary": "結帳頁重構為單頁流程",
          "type": "Feature",
          "subtask": false,
          "points": 8,
          "status": "Testing",
          "currentAssignee": "Sam Chen",
          "url": "https://example.atlassian.net/browse/SHOP-101",
          "completedAt": "2026-09-24T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S1",
          "prs": [
            {
              "number": 41,
              "title": "feat(SHOP-101): 結帳頁重構為單頁流程",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/41"
            }
          ]
        },
        {
          "key": "SHOP-102",
          "summary": "購物車金額計算在優惠疊加時出錯",
          "type": "Bug",
          "subtask": false,
          "points": 3,
          "status": "Testing",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-102",
          "completedAt": "2026-09-24T20:01:19.290Z",
          "completionSource": "self-close",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S1",
          "prs": []
        },
        {
          "key": "SHOP-103",
          "summary": "商品列表圖片改用延遲載入",
          "type": "Optimization",
          "subtask": false,
          "points": 2,
          "status": "Wait For Release",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-103",
          "completedAt": "2026-09-23T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S1",
          "prs": [
            {
              "number": 42,
              "title": "feat(SHOP-103): 商品列表圖片改用延遲載入",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/42"
            }
          ]
        }
      ],
      "prs": [
        {
          "number": 41,
          "title": "feat(SHOP-101): 結帳頁重構為單頁流程",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/41",
          "createdAt": "2026-09-21T20:01:19.290Z",
          "ticket": "SHOP-101"
        },
        {
          "number": 42,
          "title": "feat(SHOP-103): 商品列表圖片改用延遲載入",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/42",
          "createdAt": "2026-09-20T20:01:19.290Z",
          "ticket": "SHOP-103"
        }
      ],
      "summary": null,
      "bullets": null
    },
    {
      "id": 101,
      "slug": "S2",
      "name": "GreenCart Sprint 2",
      "state": "closed",
      "startDate": "2026-10-02T06:01:19.290Z",
      "endDate": "2026-10-16T06:01:19.290Z",
      "completeDate": "2026-10-15T06:01:19.290Z",
      "goal": "會員中心重構 > 優惠券系統 > 效能",
      "metrics": {
        "completedTickets": 3,
        "storyPoints": 12,
        "byType": {
          "Feature": 2,
          "Bug": 1
        },
        "prTotal": 2,
        "prMerged": 2,
        "rework": 1,
        "carryOver": 0
      },
      "tickets": [
        {
          "key": "SHOP-104",
          "summary": "新增「稍後再買」清單",
          "type": "Feature",
          "subtask": false,
          "points": 5,
          "status": "Testing",
          "currentAssignee": "Sam Chen",
          "url": "https://example.atlassian.net/browse/SHOP-104",
          "completedAt": "2026-10-08T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S2",
          "prs": [
            {
              "number": 43,
              "title": "feat(SHOP-104): 新增「稍後再買」清單",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/43"
            }
          ]
        },
        {
          "key": "SHOP-105",
          "summary": "搜尋結果排序依相關性加權",
          "type": "Feature",
          "subtask": false,
          "points": 5,
          "status": "Testing",
          "currentAssignee": "Sam Chen",
          "url": "https://example.atlassian.net/browse/SHOP-105",
          "completedAt": "2026-10-08T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 1,
          "inProgress": false,
          "sprint": "S2",
          "prs": [
            {
              "number": 44,
              "title": "feat(SHOP-105): 搜尋結果排序依相關性加權",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/44"
            }
          ]
        },
        {
          "key": "SHOP-106",
          "summary": "修正 iOS 鍵盤遮住結帳按鈕",
          "type": "Bug",
          "subtask": false,
          "points": 2,
          "status": "Testing",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-106",
          "completedAt": "2026-10-08T20:01:19.290Z",
          "completionSource": "self-close",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S2",
          "prs": []
        }
      ],
      "prs": [
        {
          "number": 43,
          "title": "feat(SHOP-104): 新增「稍後再買」清單",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/43",
          "createdAt": "2026-10-05T20:01:19.290Z",
          "ticket": "SHOP-104"
        },
        {
          "number": 44,
          "title": "feat(SHOP-105): 搜尋結果排序依相關性加權",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/44",
          "createdAt": "2026-10-05T20:01:19.290Z",
          "ticket": "SHOP-105"
        }
      ],
      "summary": null,
      "bullets": null
    },
    {
      "id": 102,
      "slug": "S3",
      "name": "GreenCart Sprint 3",
      "state": "closed",
      "startDate": "2026-10-16T06:01:19.290Z",
      "endDate": "2026-10-30T06:01:19.290Z",
      "completeDate": "2026-10-29T06:01:19.290Z",
      "goal": "行動版結帳 > 金流串接 > 客訴熱點修正",
      "metrics": {
        "completedTickets": 3,
        "storyPoints": 12,
        "byType": {
          "Task": 1,
          "Feature": 1,
          "Bug": 1
        },
        "prTotal": 2,
        "prMerged": 2,
        "rework": 0,
        "carryOver": 0
      },
      "tickets": [
        {
          "key": "SHOP-107",
          "summary": "優惠券輸入框支援貼上自動去空白",
          "type": "Task",
          "subtask": false,
          "points": 1,
          "status": "Wait For Release",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-107",
          "completedAt": "2026-10-21T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S3",
          "prs": [
            {
              "number": 45,
              "title": "feat(SHOP-107): 優惠券輸入框支援貼上自動去空白",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/45"
            }
          ]
        },
        {
          "key": "SHOP-108",
          "summary": "會員中心改用新的卡片元件",
          "type": "Feature",
          "subtask": false,
          "points": 8,
          "status": "Testing",
          "currentAssignee": "Sam Chen",
          "url": "https://example.atlassian.net/browse/SHOP-108",
          "completedAt": "2026-10-22T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S3",
          "prs": [
            {
              "number": 46,
              "title": "feat(SHOP-108): 會員中心改用新的卡片元件",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/46"
            }
          ]
        },
        {
          "key": "SHOP-109",
          "summary": "商品比較頁 RWD 在平板破版",
          "type": "Bug",
          "subtask": false,
          "points": 3,
          "status": "Testing",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-109",
          "completedAt": "2026-10-22T20:01:19.290Z",
          "completionSource": "self-close",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S3",
          "prs": []
        }
      ],
      "prs": [
        {
          "number": 45,
          "title": "feat(SHOP-107): 優惠券輸入框支援貼上自動去空白",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/45",
          "createdAt": "2026-10-18T20:01:19.290Z",
          "ticket": "SHOP-107"
        },
        {
          "number": 46,
          "title": "feat(SHOP-108): 會員中心改用新的卡片元件",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/46",
          "createdAt": "2026-10-19T20:01:19.290Z",
          "ticket": "SHOP-108"
        }
      ],
      "summary": null,
      "bullets": null
    },
    {
      "id": 103,
      "slug": "S4",
      "name": "GreenCart Sprint 4",
      "state": "closed",
      "startDate": "2026-10-30T06:01:19.290Z",
      "endDate": "2026-11-13T06:01:19.290Z",
      "completeDate": "2026-11-12T06:01:19.290Z",
      "goal": "搜尋自動完成 > 商品比較 > A/B 測試框架",
      "metrics": {
        "completedTickets": 3,
        "storyPoints": 18,
        "byType": {
          "Feature": 1,
          "Task": 1,
          "Optimization": 1
        },
        "prTotal": 3,
        "prMerged": 3,
        "rework": 1,
        "carryOver": 0
      },
      "tickets": [
        {
          "key": "SHOP-110",
          "summary": "結帳金流串接第三方支付",
          "type": "Feature",
          "subtask": false,
          "points": 13,
          "status": "Testing",
          "currentAssignee": "Sam Chen",
          "url": "https://example.atlassian.net/browse/SHOP-110",
          "completedAt": "2026-11-05T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 1,
          "inProgress": false,
          "sprint": "S4",
          "prs": [
            {
              "number": 47,
              "title": "feat(SHOP-110): 結帳金流串接第三方支付",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/47"
            }
          ]
        },
        {
          "key": "SHOP-111",
          "summary": "下單後導向訂單詳情而非首頁",
          "type": "Task",
          "subtask": false,
          "points": 2,
          "status": "Testing",
          "currentAssignee": "Sam Chen",
          "url": "https://example.atlassian.net/browse/SHOP-111",
          "completedAt": "2026-11-05T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S4",
          "prs": [
            {
              "number": 48,
              "title": "feat(SHOP-111): 下單後導向訂單詳情而非首頁",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/48"
            }
          ]
        },
        {
          "key": "SHOP-112",
          "summary": "搜尋自動完成的 API 節流",
          "type": "Optimization",
          "subtask": false,
          "points": 3,
          "status": "Wait For Release",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-112",
          "completedAt": "2026-11-04T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S4",
          "prs": [
            {
              "number": 49,
              "title": "feat(SHOP-112): 搜尋自動完成的 API 節流",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/49"
            }
          ]
        }
      ],
      "prs": [
        {
          "number": 47,
          "title": "feat(SHOP-110): 結帳金流串接第三方支付",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/47",
          "createdAt": "2026-11-02T20:01:19.290Z",
          "ticket": "SHOP-110"
        },
        {
          "number": 48,
          "title": "feat(SHOP-111): 下單後導向訂單詳情而非首頁",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/48",
          "createdAt": "2026-11-02T20:01:19.290Z",
          "ticket": "SHOP-111"
        },
        {
          "number": 49,
          "title": "feat(SHOP-112): 搜尋自動完成的 API 節流",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/49",
          "createdAt": "2026-11-01T20:01:19.290Z",
          "ticket": "SHOP-112"
        }
      ],
      "summary": null,
      "bullets": null
    },
    {
      "id": 104,
      "slug": "S5",
      "name": "GreenCart Sprint 5",
      "state": "closed",
      "startDate": "2026-11-13T06:01:19.290Z",
      "endDate": "2026-11-27T06:01:19.290Z",
      "completeDate": "2026-11-26T06:01:19.290Z",
      "goal": "推薦系統 v2 > 庫存即時同步 > 無障礙",
      "metrics": {
        "completedTickets": 2,
        "storyPoints": 13,
        "byType": {
          "Feature": 2
        },
        "prTotal": 1,
        "prMerged": 1,
        "rework": 0,
        "carryOver": 0
      },
      "tickets": [
        {
          "key": "SHOP-113",
          "summary": "訂單追蹤頁顯示物流狀態時間軸",
          "type": "Feature",
          "subtask": false,
          "points": 8,
          "status": "Testing",
          "currentAssignee": "Sam Chen",
          "url": "https://example.atlassian.net/browse/SHOP-113",
          "completedAt": "2026-11-19T22:01:19.290Z",
          "completionSource": "pr-merge",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S5",
          "prs": [
            {
              "number": 50,
              "title": "feat(SHOP-113): 訂單追蹤頁顯示物流狀態時間軸",
              "state": "merged",
              "url": "https://github.com/your-org/greencart-app/pull/50"
            }
          ]
        },
        {
          "key": "SHOP-114",
          "summary": "退貨申請表單欄位驗證",
          "type": "Feature",
          "subtask": false,
          "points": 5,
          "status": "Testing",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-114",
          "completedAt": "2026-11-19T20:01:19.290Z",
          "completionSource": "self-close",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S5",
          "prs": []
        },
        {
          "key": "SHOP-115",
          "summary": "商品卡片在列表與推薦區樣式不一致",
          "type": "Bug",
          "subtask": false,
          "points": 2,
          "status": "In Progress",
          "currentAssignee": "Mia Wong",
          "url": "https://example.atlassian.net/browse/SHOP-115",
          "completedAt": null,
          "completionSource": null,
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S5",
          "prs": []
        }
      ],
      "prs": [
        {
          "number": 50,
          "title": "feat(SHOP-113): 訂單追蹤頁顯示物流狀態時間軸",
          "state": "merged",
          "url": "https://github.com/your-org/greencart-app/pull/50",
          "createdAt": "2026-11-16T20:01:19.290Z",
          "ticket": "SHOP-113"
        }
      ],
      "summary": "## 本 sprint 重點\n- 完成推薦系統 v2 的前端串接，點擊率在內部灰度提升。\n- 修掉商品卡片在列表與推薦區樣式不一致的老問題。\n\n## 卡住 / 風險\n- 庫存即時同步的 WebSocket 在弱網下會重複連線，已排進下個 sprint。\n",
      "bullets": "- 主導推薦系統 v2 的前端實作，從 API 串接到 A/B 埋點，點擊率提升。\n- 統一商品卡片元件，消除列表與推薦區的樣式分歧，降低後續維護成本。\n- 設計庫存即時同步的 WebSocket 重連策略，處理弱網下的重複連線。\n"
    },
    {
      "id": 105,
      "slug": "S6",
      "name": "GreenCart Sprint 6",
      "state": "active",
      "startDate": "2026-11-27T06:01:19.290Z",
      "endDate": "2026-12-11T06:01:19.290Z",
      "completeDate": null,
      "goal": "訂單追蹤 > 退貨流程 > 年度大促備戰",
      "metrics": {
        "completedTickets": 1,
        "storyPoints": 5,
        "byType": {
          "Optimization": 1
        },
        "prTotal": 0,
        "prMerged": 0,
        "rework": 0,
        "carryOver": 2
      },
      "tickets": [
        {
          "key": "SHOP-116",
          "summary": "大促倒數計時元件",
          "type": "Feature",
          "subtask": false,
          "points": 5,
          "status": "In Progress",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-116",
          "completedAt": null,
          "completionSource": null,
          "handedTo": null,
          "rework": 0,
          "inProgress": true,
          "sprint": "S6",
          "prs": []
        },
        {
          "key": "SHOP-117",
          "summary": "庫存即時同步的 WebSocket 重連",
          "type": "Optimization",
          "subtask": false,
          "points": 5,
          "status": "Testing",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-117",
          "completedAt": "2026-12-03T20:01:19.290Z",
          "completionSource": "self-close",
          "handedTo": null,
          "rework": 0,
          "inProgress": false,
          "sprint": "S6",
          "prs": []
        },
        {
          "key": "SHOP-118",
          "summary": "退貨流程串接客服工單",
          "type": "Feature",
          "subtask": false,
          "points": 8,
          "status": "In Progress",
          "currentAssignee": "Jordan Lee",
          "url": "https://example.atlassian.net/browse/SHOP-118",
          "completedAt": null,
          "completionSource": null,
          "handedTo": null,
          "rework": 0,
          "inProgress": true,
          "sprint": "S6",
          "prs": []
        }
      ],
      "prs": [],
      "summary": null,
      "bullets": null
    }
  ]
};
