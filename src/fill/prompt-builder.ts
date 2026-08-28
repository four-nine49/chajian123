// fill/prompt-builder.ts — 用占位符模板组装 ordered_prompts
//
// 核心：设置里的 promptTemplate.segments 是用户可自定义的提示词模板，
//   每段含占位符（{{table_data}} {{messages}} ...），这里替换为实际内容后输出 ordered_prompts。
//   段顺序即发送顺序；enabled=false 的段跳过。
//
// 单表 contextDepth 分组调度：调用方传入"本次要填的表"，本模块按 contextDepth 分组，
//   每组生成一次请求的 ordered_prompts（同 depth 的表一起填，正文取该 depth）。

import { Sheet, FrameworkSettings, GlobalDefaults } from '../store/types';
import { renderSheets } from './table-renderer';
import { buildMessagesText, optsFromGlobalDefaults, MessagesTextOpts } from './messages-slice';
import { normalizeRules } from './context-filter';

export interface BuildContext {
  sheets: Sheet[];                 // 本次目标表
  settings: FrameworkSettings;
  floorInfo?: string;              // 元信息文本（层数等）
  worldbookText?: string;          // 预取的世界书内容（为空则该占位符渲染为空）
  charDescription?: string;
  personaDescription?: string;
}

export interface BuiltRequest {
  depth: number;
  sheets: Sheet[];
  orderedPrompts: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
}

/** 按 contextDepth 分组，每组生成一个请求 */
export function buildRequests(ctx: BuildContext): BuiltRequest[] {
  // 单表 contextDepth：优先表自身，兜底 globalDefaults
  const groups = new Map<number, Sheet[]>();
  for (const s of ctx.sheets) {
    if (!s.updateConfig.enabled) continue;
    const depth = s.updateConfig.contextDepth ?? ctx.settings.globalDefaults.contextDepth;
    if (!groups.has(depth)) groups.set(depth, []);
    groups.get(depth)!.push(s);
  }

  const out: BuiltRequest[] = [];
  for (const [depth, sheets] of groups) {
    out.push(buildOneRequest(depth, sheets, ctx));
  }
  return out;
}

function buildOneRequest(depth: number, sheets: Sheet[], ctx: BuildContext): BuiltRequest {
  const { settings, floorInfo } = ctx;

  // 表数据：逐表渲染（每表各自 sendLatestRows/sendRowsTemplate）
  const tableDataText = renderSheets(sheets);
  const targetTablesText = sheets.map(s => `- ${s.name}（uid:${s.uid}，${s.rows.length} 行）`).join('\n');

  // 正文：取该 depth，标签过滤用各表规则的并集（保守：任一表要 extract 的都 extract）
  const msgOpts = mergeFilterRules(sheets, settings.globalDefaults, depth);
  const messagesText = buildMessagesText(msgOpts);

  // 占位符字典
  const vars: Record<string, string> = {
    '{{instructions}}': settings.promptTemplate.instructions || '',
    '{{table_data}}': tableDataText,
    '{{messages}}': messagesText,
    '{{worldbook}}': ctx.worldbookText || '',
    '{{char_description}}': ctx.charDescription || '',
    '{{persona_description}}': ctx.personaDescription || '',
    '{{target_tables}}': targetTablesText,
    '{{floor_info}}': floorInfo || '',
  };

  const orderedPrompts = settings.promptTemplate.segments
    .filter(seg => seg.enabled)
    .map(seg => ({ role: seg.role, content: replacePlaceholders(seg.content, vars) }));

  return { depth, sheets, orderedPrompts };
}

/** 各表 extract/exclude 规则并集（保守策略：任一表要摘的都摘） */
function mergeFilterRules(sheets: Sheet[], defaults: GlobalDefaults, depth: number): MessagesTextOpts {
  const extractRules = sheets.flatMap(s => normalizeRules(s.updateConfig.extractRules, s.updateConfig.extractTags));
  const excludeRules = sheets.flatMap(s => normalizeRules(s.updateConfig.excludeRules, s.updateConfig.excludeTags));
  // skipFloors 取各表最大（避免漏看）
  const skipFloors = Math.max(0, ...sheets.map(s => s.updateConfig.skipFloors ?? 0), defaults.skipFloors);
  return {
    contextDepth: depth,
    skipFloors,
    extractRules,
    excludeRules,
  };
}

/** 替换占位符（已带 {{}} 包裹）；未匹配的保留原样，便于面板调试发现拼错 */
function replacePlaceholders(content: string, vars: Record<string, string>): string {
  return content.replace(/\{\{[^}]+\}\}/g, m => (Object.prototype.hasOwnProperty.call(vars, m) ? vars[m] : m));
}
