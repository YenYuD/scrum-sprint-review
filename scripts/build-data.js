#!/usr/bin/env node
/**
 * build-data.js — 把 raw/ 的 Jira 票、changelog 事件、GitHub PR 彙整成 data/data.js
 *
 * 完成定義（配合團隊「做完票把 assignee 轉給 QA、狀態不一定變」的流程），三重訊號取最早：
 *   1. handoff    — 我「自己」把 assignee 轉給別人（別人代轉不算：QA/PM 批次調整票常造成誤判）
 *   2. self-close — 我在 assignee 位置上，親手把狀態推進 Testing / DONE / Wait For Release
 *   3. pr-merge   — 標題含票號、由我發的 PR 被 merge
 * 重工判定：完成後狀態曾退回 In Progress / To Do，之後又再次出現完成訊號，
 * 才算一次重工（單純把票拿回來關掉不算）。
 * sprint 歸屬：以完成時點落在哪個 sprint 窗口（[start_i, start_{i+1})）為準，
 * 不用票上的 sprint 欄位（票常跨 sprint 或事後被補掛）。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'config.json'), 'utf8'));
const sprints = JSON.parse(fs.readFileSync(path.join(ROOT, 'raw', 'sprints.json'), 'utf8'))
  .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
const tickets = JSON.parse(fs.readFileSync(path.join(ROOT, 'raw', 'tickets.json'), 'utf8'));
const prs = JSON.parse(fs.readFileSync(path.join(ROOT, 'raw', 'prs.json'), 'utf8'));

const ME = config.me;
// 從 config 的專案代號組出票號比對用的 regex（例如 SHOP → /SHOP-(\d+)/i），
// 用來把 PR 標題（含票號）對回票。
const KEY_RE = new RegExp(`${config.jira.project}-(\\d+)`, 'i');
const DONE_STATUSES = new Set(['Testing', 'DONE', 'Wait For Release']);
const REGRESS_STATUSES = new Set(['In Progress', 'To Do', 'Planning']);

// 事件時間 → sprint。窗口 = [start_i, start_{i+1})；早於第一個 sprint 的事件歸入第一個
// sprint（到職初期、sprint 尚未指派的工作一律往前收斂，避免掉出追蹤範圍）。
function sprintOf(dateStr) {
  const t = new Date(dateStr);
  for (let i = sprints.length - 1; i >= 0; i--) {
    if (t >= new Date(sprints[i].startDate)) return sprints[i];
  }
  return sprints[0];
}

function loadEvents(key) {
  const p = path.join(ROOT, 'raw', `events-${key}.json`);
  if (!fs.existsSync(p)) return [];
  return JSON.parse(fs.readFileSync(p, 'utf8')).events
    .sort((a, b) => new Date(a.at) - new Date(b.at));
}

function analyzeTicket(t) {
  const events = loadEvents(t.key);
  const myPrs = prs.filter(p => (p.title.match(KEY_RE) || [])[1] === t.key.split('-')[1]);
  let assignee = null;
  let completedAt = null;
  let completionSource = null;
  let handedTo = null;
  let rework = 0;
  let regressedSinceDone = false;
  let started = false;

  const markCompletion = (at, source, to) => {
    if (!completedAt) { completedAt = at; completionSource = source; handedTo = to || null; }
    else if (regressedSinceDone) { rework++; regressedSinceDone = false; }
  };

  for (const e of events) {
    if (e.field === 'assignee') {
      assignee = e.to;
      if (e.from === ME && e.to !== ME && e.by === ME) markCompletion(e.at, 'handoff', e.to);
    } else if (e.field === 'status') {
      if (e.to === 'In Progress' && (assignee === ME || e.by === ME)) started = true;
      if (completedAt && REGRESS_STATUSES.has(e.to)) regressedSinceDone = true;
      if (e.by === ME && assignee === ME && DONE_STATUSES.has(e.to)) markCompletion(e.at, 'self-close', null);
    }
  }

  const firstMerge = myPrs.filter(p => p.state === 'merged')
    .map(p => p.closedAt).sort()[0];
  if (firstMerge && (!completedAt || new Date(firstMerge) < new Date(completedAt))) {
    completedAt = firstMerge;
    completionSource = 'pr-merge';
    handedTo = null;
  }

  const sprint = sprintOf(completedAt
    || (events.length ? events[events.length - 1].at : new Date().toISOString()));

  return {
    key: t.key, summary: t.summary, type: t.type, subtask: t.subtask,
    points: t.points, status: t.status, currentAssignee: t.assignee, url: t.url,
    completedAt, completionSource, handedTo, rework,
    inProgress: !completedAt && started,
    sprint: sprint.slug,
    prs: myPrs.map(p => ({ number: p.number, title: p.title, state: p.state, url: p.url })),
  };
}

const analyzed = tickets.map(analyzeTicket);

function loadMd(dir, slug) {
  const p = path.join(ROOT, dir, `${slug}.md`);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
}

const out = {
  generatedAt: new Date().toISOString(),
  me: ME,
  jiraSite: config.jira.site,
  sprints: sprints.map(s => {
    const inSprint = analyzed.filter(t => t.sprint === s.slug);
    const completed = inSprint.filter(t => t.completedAt);
    const sprintPrs = prs
      .filter(p => sprintOf(p.closedAt || p.createdAt).slug === s.slug)
      .map(p => ({ number: p.number, title: p.title, state: p.state, url: p.url,
                   createdAt: p.createdAt, ticket: (p.title.match(KEY_RE) || [])[0] || null }));
    return {
      ...s,
      metrics: {
        completedTickets: completed.length,
        storyPoints: completed.reduce((sum, t) => sum + (t.points || 0), 0),
        byType: completed.reduce((m, t) => (m[t.type] = (m[t.type] || 0) + 1, m), {}),
        prTotal: sprintPrs.length,
        prMerged: sprintPrs.filter(p => p.state === 'merged').length,
        rework: inSprint.reduce((sum, t) => sum + t.rework, 0),
        carryOver: inSprint.filter(t => t.inProgress).length,
      },
      tickets: inSprint,
      prs: sprintPrs,
      summary: loadMd('summaries', s.slug),
      bullets: loadMd('bullets', s.slug),
    };
  }),
};

fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'data', 'data.js'),
  'window.SPRINT_DATA = ' + JSON.stringify(out, null, 2) + ';\n');

for (const s of out.sprints) {
  console.log(`${s.slug} ${s.state}: 完成 ${s.metrics.completedTickets} 票 / ${s.metrics.storyPoints} pt / PR ${s.metrics.prMerged}merged+${s.metrics.prTotal - s.metrics.prMerged} / 重工 ${s.metrics.rework} / 進行中 ${s.metrics.carryOver}`);
  for (const t of s.tickets) {
    console.log(`  ${t.completedAt ? '✓' : t.inProgress ? '…' : '·'} ${t.key} [${t.type}${t.points ? ` ${t.points}pt` : ''}] ${t.summary.slice(0, 40)}${t.handedTo ? ` → ${t.handedTo}` : ''}`);
  }
}
