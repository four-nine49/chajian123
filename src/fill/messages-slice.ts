// fill/messages-slice.ts — 取最近 N 层正文 + 标签过滤 + 拼成文本
//
// 依赖（ambient）：getChatMessages / SillyTavern（取用户名）
//   getChatMessages 返回 ChatMessage[]：{message_id, name, role, is_hidden, message}
import { getChatMessages } from '../bridge/tavern';

import { applyContextTagFilters } from './context-filter';
import { GlobalDefaults } from '../store/types';

export interface MessagesTextOpts {
  contextDepth: number;        // 取最近 N 层
  skipFloors: number;          // 跳过最近 N 层
  extractTags?: string;
  extractRules?: { start: string; end: string }[];
  excludeTags?: string;
  excludeRules?: { start: string; end: string }[];
}

/** 取最近 contextDepth 层（跳过 skipFloors 层），过滤标签后拼成 "名字: 内容" 文本 */
export function buildMessagesText(opts: MessagesTextOpts): string {
  const { contextDepth, skipFloors, extractTags, extractRules, excludeTags, excludeRules } = opts;
  if (contextDepth <= 0) return '(无最新对话内容)';

  // 用负数深度取末尾 (contextDepth + skipFloors) 层
  const take = contextDepth + skipFloors;
  const msgs = getChatMessages(`-${take}-{{lastMessageId}}`);
  if (!msgs || msgs.length === 0) return '(无最新对话内容)';

  // 丢掉最近 skipFloors 层，取前 contextDepth 层
  const sliced = skipFloors > 0 ? msgs.slice(0, -skipFloors) : msgs;
  const final = sliced.slice(-contextDepth);
  if (final.length === 0) return '(无最新对话内容)';

  const userName = getUserNameSafe();
  const lines = final.map(m => {
    const prefix = m.is_user ? userName : (m.name || '角色');
    let content = m.message || '';
    // 标签过滤只对 AI 楼（和 ACU 一致），用户楼不过滤
    if (!m.is_user && (extractTags || (extractRules && extractRules.length) || excludeTags || (excludeRules && excludeRules.length))) {
      content = applyContextTagFilters(content, { extractTags, extractRules, excludeTags, excludeRules });
    }
    return `${prefix}: ${content}`;
  });
  return lines.join('\n');
}

/** 兼容：从 settings.globalDefaults 生成 MessagesTextOpts（单表可覆盖） */
export function optsFromGlobalDefaults(g: GlobalDefaults, overrides: Partial<MessagesTextOpts> = {}): MessagesTextOpts {
  return {
    contextDepth: g.contextDepth,
    skipFloors: g.skipFloors,
    extractTags: g.extractTags,
    excludeTags: g.excludeTags,
    ...overrides,
  };
}

function getUserNameSafe(): string {
  try {
    const name = (SillyTavern as any)?.getContext?.()?.name1 || (window as any).name1 || '用户';
    return String(name || '用户');
  } catch {
    return '用户';
  }
}
