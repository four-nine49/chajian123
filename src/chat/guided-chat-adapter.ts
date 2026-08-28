// chat/guided-chat-adapter.ts — 对话引擎版 ChatAdapter（开局引导）
//
// 用 generateRaw + ordered_prompts 完全自控对话上下文（保证规则表 100% 注入）。
// 这是"AI 对话引导"路径的引擎；不强制使用——用户走"选模板/手动建表"也能开局。
//
// 引擎行为：
//   - sendMessage：玩家输入落楼层 → 组上下文（规则 + 进度 + 历史 + 输入）→ generateRaw 生成 → 落 AI 楼层
//   - 生成后分析：从回复提 [台账] 行、识别"下一步：第 N 步"推进状态机、记录已选项
//   - 检测结算块：有【结算开始】→ 解析校验 → 自动落地（选表+写初始行）→ 状态置 settled
//
// 接入：setChatAdapter(guidedChatAdapter({ rulesText }))
//   rulesText = 规则包 rules.md 内容（开局框架对话引擎接入时传入）
import { getChatMessages, createChatMessages, deleteChatMessages, generateRaw, eventOn, tavern_events } from '../bridge/tavern';
import type { ChatMessage } from '../bridge/tavern';

import type { ChatAdapter } from './chat-adapter';
import {
  loadDialogueState, buildProgressHint, advanceTo, recordLedger, markSettled,
  STEP_NAMES,
} from '../dialogue/state-machine';
import { extractSettlementBlock, parseAndValidate, parseSettlementBlock } from '../dialogue/settlement-parser';
import { applySettlement } from '../dialogue/apply-settlement';

export interface GuidedAdapterOptions {
  rulesText: string;
  /** 生成用 custom_api（独立 API；不传用当前酒馆源） */
  customApi?: Record<string, any>;
  maxChatHistory?: number;
  /** 结算落地成功后的回调（面板可显示结果） */
  onSettled?: (result: { template: string; rows: number }) => void;
  /** 结算失败回调 */
  onSettleError?: (error: string) => void;
}

// [台账] 正则：规则表第 6 节固定格式
const LEDGER_RE = /\[台账\][\s\S]*?(?=$|\n|【)/;
// 步骤推进正则：`下一步：第 N 步·步骤名`
const NEXT_STEP_RE = /下一步\s*[:：]\s*第\s*(\d+)\s*步/i;

export function guidedChatAdapter(opts: GuidedAdapterOptions): ChatAdapter {
  const maxHistory = opts.maxChatHistory ?? 20;

  function analyzeReply(text: string): void {
    let state = loadDialogueState();
    if (state.status === 'settled') return;

    // 1. 台账行
    const ledgerMatch = text.match(LEDGER_RE);
    if (ledgerMatch) state = recordLedger(ledgerMatch[0].trim(), state);

    // 2. 步骤推进
    const stepMatch = text.match(NEXT_STEP_RE);
    if (stepMatch) {
      const n = parseInt(stepMatch[1], 10);
      if (n >= 0 && n <= 7) {
        const current = state.currentStep;
        // 只前进不后退（后退由玩家说"回到第 X 步"，下面单独处理）
        if (n > current) state = advanceTo(n as typeof current, state);
      }
    }

    // 3. 结算检测（优先级最高）
    if (hasSettlementBlock(text)) {
      const result = parseAndValidate(text);
      if (result.ok && result.settlement) {
        const applied = applySettlement(result.settlement);
        if (applied.ok) {
          markSettled(result.settlement.raw);
          opts.onSettled?.({
            template: applied.templateName,
            rows: applied.rowsSeeded + pendingLedgerRows(state),
          });
          toastr?.success?.(`开局结算已落地：${applied.templateName}（${applied.rowsSeeded} 行数据）`);
        } else {
          opts.onSettleError?.(applied.error || '落地失败');
          toastr?.error?.('结算解析成功但落地失败：' + (applied.error || '未知错误'));
        }
      } else {
        opts.onSettleError?.(result.error || '结算校验失败');
        toastr?.error?.('结算块校验失败：' + (result.error || '未知错误'));
      }
    }

    // 4. 玩家回到某步（在玩家消息里检测，这里在回复后统一检查进度文本无变化则不处理）
  }

  // 玩家消息里的"回到第 X 步 / 改模式"处理
  function handleUserIntent(text: string): void {
    const state = loadDialogueState();
    if (state.status === 'settled') return;
    // 回到第 X 步
    const back = text.match(/回到第\s*(\d+)\s*步/);
    if (back) {
      const n = parseInt(back[1], 10);
      if (n >= 0 && n <= 7 && n < state.currentStep) {
        advanceTo(n as typeof state.currentStep);
        toastr?.info?.(`已回到第 ${n} 步（${STEP_NAMES[n]}）`);
        return;
      }
    }
    // 改模式 → 重开（规则表第 9 节：拒绝，建议重开）
    if (/改模式|换模式/.test(text)) {
      toastr?.warning?.('模式选定后不可更改，建议重新开局');
      return;
    }
  }

  return {
    read(): ChatMessage[] {
      return getChatMessages('0-{{lastMessageId}}');
    },

    async sendMessage(text: string): Promise<void> {
      if (!text.trim()) return;
      // 玩家意图处理（回到第 X 步 / 改模式）
      handleUserIntent(text);

      // 玩家输入落成楼层
      await createChatMessages([{ role: 'user', message: text }]);

      // 组 ordered_prompts
      const history = getChatMessages(`-${maxHistory}-{{lastMessageId}}`)
        .map(m => ({ role: m.role, content: m.message || '' })) as Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
      const progressHint = buildProgressHint();

      const orderedPrompts: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
        { role: 'system', content: opts.rulesText },
        ...(progressHint ? [{ role: 'system' as const, content: progressHint }] : []),
        ...history,
        { role: 'user', content: text },
      ];

      try {
        const result = await generateRaw({
          ordered_prompts: orderedPrompts,
          should_stream: true,
          should_silence: false,
          ...(opts.customApi ? { custom_api: opts.customApi } : {}),
        });
        const finalText = typeof result === 'string' ? result : (result as any)?.content || '';
        if (finalText) {
          await createChatMessages([{ role: 'assistant', message: finalText }]);
          analyzeReply(finalText);
        }
      } catch (e) {
        console.error('[开局框架对话引擎] 生成失败', e);
        toastr?.error?.('对话生成失败：' + (e as Error).message);
      }
    },

    async reroll(messageId: number): Promise<void> {
      const msgs = getChatMessages('0-{{lastMessageId}}');
      const target = msgs.find(m => m.message_id === messageId);
      if (!target || target.role !== 'assistant') { toastr?.warning?.('只能重 roll AI 消息'); return; }
      const lastAi = [...msgs].reverse().find(m => m.role === 'assistant');
      if (!lastAi || lastAi.message_id !== messageId) { toastr?.warning?.('当前仅支持重 roll 最后一条 AI 消息'); return; }
      const prevUser = msgs.slice(0, messageId).reverse().find(m => m.role === 'user');
      if (!prevUser) { toastr?.warning?.('找不到对应的玩家输入'); return; }
      await deleteChatMessages([messageId]);
      await this.sendMessage(prevUser.message || '');
    },

    async delete(messageId: number): Promise<void> {
      await deleteChatMessages([messageId]);
    },

    onMessagesChanged(cb: () => void): () => void {
      const a = eventOn(tavern_events.MESSAGE_RECEIVED, () => cb());
      const b = eventOn(tavern_events.MESSAGE_DELETED, () => cb());
      const c = eventOn(tavern_events.MESSAGE_SWIPED, () => cb());
      const d = eventOn(tavern_events.MESSAGE_UPDATED, () => cb());
      return () => { a.stop(); b.stop(); c.stop(); d.stop(); };
    },
  };
}

function hasSettlementBlock(text: string): boolean {
  return !!extractSettlementBlock(text);
}

function pendingLedgerRows(_state: unknown): number {
  return 0; // 预留：台账行数计数（v2）
}

// 兼容旧调用（未升级 API 时也可以原样工作）
export { guidedChatAdapter as createGuidedAdapter };