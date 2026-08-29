// dialogue/apply-settlement.ts — 结算结果 → 表模板 + 初始数据行 → 落地
//
// 流程：
//   1. 选表：优先结算块里的 `模板` 字段（AI 声明式）；缺失/未知 → 按 `模式` 走内置映射兜底。
//   2. importTemplate(表定义)   —— 清空并初始化表结构
//   3. seedInitialRows(...)     —— 写入结算解析出的初始行（主角/女主/技能/资产/地区/网络/总览）
//
// 第一版内置"结算字段 → 表/行"映射（针对自定义开局规则表）；
//   将来换规则包时把这张映射外置进包（settlement→table map）。
import type { TableDef } from '../store/types';
import { importTemplate, seedInitialRows } from '../store/table-store';
import type { ParsedSettlement, SettlementValue } from './settlement-parser';

// ──────────────────────────────────────────────
// 表定义（结算落地需要的最小表集合）
// ──────────────────────────────────────────────

export const SETTLEMENT_TABLE_DEFS: TableDef[] = [
  {
    uid: 'profile', name: '角色档案',
    headers: ['角色', '名字', '身份', '种族', '性别', '外貌', '整体状态', '综合属性', '流动资金'],
    sourceData: {
      note: '记录主角和主要角色的档案。固定几行：主角一行、各主要角色一行。综合属性格式"力量X 敏捷X 体质X 智力X"，0-25 整数。属性不轻易变化。',
      insertRule: '新角色登场插入一行。',
      updateRule: '按 角色 定位更新状态/属性/资金。',
      deleteRule: '禁止。角色离场仅更新状态。',
    },
    updateConfig: { enabled: true, contextRounds: 3, updateFrequency: 1 },
  },
  {
    uid: 'skills', name: '技能',
    headers: ['所属', '技能名', '技能类型', '阶段', '效果描述'],
    sourceData: {
      note: '记录各角色的技能。每行一个技能。阶段：入门/初学/熟练/精通/大师。',
      insertRule: '学会新技能时插入，初始"初学"。',
      updateRule: '技能提升时更新阶段与效果，每次一阶。',
      deleteRule: '遗忘/废弃时删除。',
    },
    updateConfig: { enabled: true, contextRounds: 3, updateFrequency: 1 },
  },
  {
    uid: 'chronicle', name: '纪要表',
    headers: ['编码索引', '时间跨度', '概览', '纪要', '重要对话'],
    sourceData: {
      note: '轮次日志。每轮交互结束后插入一条。编码索引 AMXXXX 递增不跳号。概览≤50字，纪要300-500字。',
      insertRule: '每轮交互结束后插入一条。',
      updateRule: '禁止。',
      deleteRule: '禁止。',
    },
    updateConfig: { enabled: true, contextRounds: 3, updateFrequency: 1, sendLatestRows: 10 },
  },
  {
    uid: 'assets', name: '资产',
    headers: ['名称', '简介', '类型', '所属', '实际掌控者', '所属地区'],
    sourceData: {
      note: '记录的房产/商铺/组织/物品等资产。名称|简介|类型|地区 的列表。',
      insertRule: '获得新资产时插入一行。',
      updateRule: '资产状态变化时更新。',
      deleteRule: '失去资产时删除。',
    },
    updateConfig: { enabled: true, contextRounds: 2, updateFrequency: 2 },
  },
  {
    uid: 'region', name: '地区',
    headers: ['名称', '规模', '简述', '所属', '主导产业', '经济状态', '政治状态', '与主角关系', '关键势力', '当前事件'],
    sourceData: {
      note: '开局所在地区设定。填满十列，无关键势力写"无"。',
      insertRule: '开局时一行，一般不改。',
      updateRule: '地区状态重大变化时更新。',
      deleteRule: '禁止。',
    },
    updateConfig: { enabled: false, contextRounds: 0, updateFrequency: 999 },
  },
  {
    uid: 'network', name: '系统网络',
    headers: ['已连接对象', '智力', '状态', '态度'],
    sourceData: {
      note: '金手指=推演系统时的已连接对象。首行固定"玩家"。',
      insertRule: '新增连接时插入。',
      updateRule: '状态下变化时更新。',
      deleteRule: '断开连接时删除。',
    },
    updateConfig: { enabled: true, contextRounds: 2, updateFrequency: 2 },
  },
  {
    uid: 'overview', name: '系统总览',
    headers: ['当前时间', '系统状态', '当前推演解锁', '已解锁知识库'],
    sourceData: {
      note: '推演系统的总览状态。单行表。',
      insertRule: '禁止。',
      updateRule: '总览变化时更新。',
      deleteRule: '禁止。',
    },
    updateConfig: { enabled: true, contextRounds: 2, updateFrequency: 1 },
  },
];

// 按模式兜底映射：缺 `模板` 字段时按模式选表（第一版都用同一套；将来区分模式表组）
const MODE_DEFAULT = 'standard';

export interface ApplySettlementResult {
  ok: boolean;
  templateName: string;
  sheetsImported: number;
  rowsSeeded: number;
  error?: string;
}

/** 从结算块选模板名：`模板` 字段优先；缺失/未知走按模式兜底 */
export function pickTemplateName(settlement: ParsedSettlement): string {
  const tpl = settlement.fields['模板']?.trim();
  if (tpl && tpl !== '无' && !tpl.includes('未知')) return tpl;
  return MODE_DEFAULT;
}

// ──────────────────────────────────────────────
// 字段 → 行构建
// ──────────────────────────────────────────────

function pair(v: SettlementValue | undefined, key: string): string {
  if (!v || v.kind !== 'pairs') return '';
  return v.pairs[key] ?? '';
}

function listItems(v: SettlementValue | undefined): { cols: string[] }[] {
  if (!v || v.kind !== 'list') return [];
  return v.items;
}

/** 主角行（角色档案第 1 行） */
function buildProfileRows(settlement: ParsedSettlement): (string | null)[][] {
  const rows: (string | null)[][] = [];
  const zhu = settlement.parsed['主角'];
  if (zhu) {
    const p = (zhu.kind === 'pairs') ? zhu.pairs : {};
    rows.push([
      '主角', p['名字'] ?? '{{user}}', p['身份'] ?? '', p['种族'] ?? '', p['性别'] ?? '',
      p['外貌'] ?? '', p['状态'] ?? '健康', p['属性'] ?? '', p['资金'] ?? '',
    ]);
  }
  const nv = settlement.parsed['女主'];
  if (nv && nv.kind === 'pairs' && Object.keys(nv.pairs).length > 0) {
    const p = nv.pairs;
    rows.push([
      '女主', p['名字'] ?? '', p['身份'] ?? '', p['种族'] ?? '', p['性别'] ?? '',
      p['外貌'] ?? '', p['状态'] ?? '健康', p['属性'] ?? '', p['资金'] ?? '',
    ]);
  }
  return rows;
}

/** 技能行（主角/女主技能，所属：主角/女主，五列） */
function buildSkillRows(settlement: ParsedSettlement): (string | null)[][] {
  const rows: (string | null)[][] = [];
  const owners: [string, string][] = [
    ['主角', '主角技能'],
    ['女主', '女主技能'],
  ];
  for (const [owner, field] of owners) {
    const items = listItems(settlement.parsed[field]);
    for (const item of items) {
      // 格式：技能名|类型|阶段|效果描述（可能 4 或 5 列）
      const [name, type, stage, effect, ...rest] = item.cols;
      if (!name) continue;
      rows.push([owner, name, type ?? '', stage ?? '', effect ?? rest.join('|')]);
    }
  }
  return rows;
}

/** 资产行 */
function buildAssetRows(settlement: ParsedSettlement): (string | null)[][] {
  const rows: (string | null)[][] = [];
  const items = listItems(settlement.parsed['资产']);
  for (const item of items) {
    const [name, desc, type, region] = item.cols;
    if (!name) continue;
    rows.push([name, desc ?? '', type ?? '', '{{user}}', '{{user}}', region ?? '']);
  }
  return rows;
}

/** 地区行（十列） */
function buildRegionRows(settlement: ParsedSettlement): (string | null)[][] {
  const items = listItems(settlement.parsed['地区']);
  if (items.length === 0) return [];
  const c = items[0].cols;
  return [[c[0] ?? '', c[1] ?? '', c[2] ?? '', c[3] ?? '', c[4] ?? '', c[5] ?? '', c[6] ?? '', c[7] ?? '', c[8] ?? '无', c[9] ?? '']];
}

/** 网络行 */
function buildNetworkRows(settlement: ParsedSettlement): (string | null)[][] {
  const rows: (string | null)[][] = [];
  // 首行固定玩家（规则表第 8 节：首行固定 {{user}}|玩家智力|聊天使用中|乐意分享）
  rows.push(['{{user}}', pair(settlement.parsed['网络'], '智力') || '玩家智力', '聊天使用中', '乐意分享']);
  const items = listItems(settlement.parsed['网络']);
  for (const item of items) {
    // 若含额外连接对象（如女主），追加（格式：对象|智力|状态|态度）
    const [obj, iq, st, at] = item.cols;
    if (obj && obj !== '{{user}}') rows.push([obj, iq ?? '', st ?? '', at ?? '']);
  }
  return rows;
}

/** 总览行 */
function buildOverviewRows(settlement: ParsedSettlement): (string | null)[][] {
  const ov = settlement.parsed['总览'];
  if (!ov || ov.kind !== 'pairs') return [];
  const time = ov.pairs['当前时间'] ?? '';
  const sys = ov.pairs['系统状态'] ?? '闲置';
  const unlock = ov.pairs['当前推演解锁'] ?? '无';
  const kb = ov.pairs['已解锁知识库'] ?? '地球';
  return [[time, sys, unlock, kb]];
}

// ──────────────────────────────────────────────
// 落地主流程
// ──────────────────────────────────────────────

export function applySettlement(settlement: ParsedSettlement): ApplySettlementResult {
  const templateName = pickTemplateName(settlement);

  try {
    // 1. 导入模板（清空重建表结构）
    importTemplate(SETTLEMENT_TABLE_DEFS);

    // 2. 逐表写入初始行
    let seeded = 0;
    const define = (duid: string): string => `sheet_${duid}`;

    const profile = buildProfileRows(settlement);
    if (profile.length > 0) { seedInitialRows(define('profile'), profile); seeded += profile.length; }

    const skills = buildSkillRows(settlement);
    if (skills.length > 0) { seedInitialRows(define('skills'), skills); seeded += skills.length; }

    const assets = buildAssetRows(settlement);
    if (assets.length > 0) { seedInitialRows(define('assets'), assets); seeded += assets.length; }

    const region = buildRegionRows(settlement);
    if (region.length > 0) { seedInitialRows(define('region'), region); seeded += region.length; }

    const network = buildNetworkRows(settlement);
    if (network.length > 0) { seedInitialRows(define('network'), network); seeded += network.length; }

    const overview = buildOverviewRows(settlement);
    if (overview.length > 0) { seedInitialRows(define('overview'), overview); seeded += overview.length; }

    return {
      ok: true,
      templateName,
      sheetsImported: SETTLEMENT_TABLE_DEFS.length,
      rowsSeeded: seeded,
    };
  } catch (e) {
    console.error('[开局对话] 结算落地失败', e);
    return { ok: false, templateName, sheetsImported: 0, rowsSeeded: 0, error: (e as Error).message };
  }
}

// 面板调试用：预览将写入的行（不落盘）
export function previewRows(settlement: ParsedSettlement) {
  return {
    template: pickTemplateName(settlement),
    profile: buildProfileRows(settlement),
    skills: buildSkillRows(settlement),
    assets: buildAssetRows(settlement),
    region: buildRegionRows(settlement),
    network: buildNetworkRows(settlement),
    overview: buildOverviewRows(settlement),
  };
}
