// chat/chat-adapter.ts — 对话消息操作封装（留接口给对话引擎）
//
// 现在用酒馆原生接口实现：读楼层 / 删楼层 / 重 roll（regenerate）/ 发送。
// 将来对话引擎接入时，只需替换这里的实现（sendMessage 改成 generateRaw 驱动），
//   面板 UI 不用改——这就是"留接口"。
//
// 依赖：bridge/tavern（getChatMessages / deleteChatMessages / triggerSlash / eventOn / tavern_events / ChatMessage）
import { getChatMessages, deleteChatMessages, triggerSlash, eventOn, tavern_events } from '../bridge/tavern';
import type { ChatMessage } from '../bridge/tavern';

export interface ChatAdapter {
  read(): ChatMessage[];
  delete(messageId: number): Promise<void>;
  reroll(messageId: number): Promise<void>;     // 重 roll 某条 AI 消息
  sendMessage(text: string): Promise<void>;      // 玩家发送（v1 走酒馆原生；v2 接 generateRaw 对话引擎）
  onMessagesChanged(cb: () => void): () => void; // 监听消息变化
}

// ── 当前实现（酒馆原生）──

export const nativeChatAdapter: ChatAdapter = {
  read(): ChatMessage[] {
    return getChatMessages('0-{{lastMessageId}}');
  },

  async delete(messageId: number): Promise<void> {
    await deleteChatMessages([messageId]);
  },

  async reroll(messageId: number): Promise<void> {
    // v1：重 roll 最后一条 AI 消息（酒馆 regenerate 对末条 AI 生效）
    // 若要重 roll 中间某条，需先删除其后楼层再 regenerate——v1 简化：仅支持末条
    const msgs = getChatMessages('0-{{lastMessageId}}');
    const lastAi = [...msgs].reverse().find(m => m.role === 'assistant');
    if (!lastAi) { toastr?.warning?.('没有可重 roll 的 AI 消息'); return; }
    if (lastAi.message_id !== messageId) {
      toastr?.warning?.('当前仅支持重 roll 最后一条 AI 消息');
      return;
    }
    // 触发酒馆原生重新生成（会创建新 swipe）
    triggerSlash('/regenerate');
  },

  async sendMessage(text: string): Promise<void> {
    if (!text.trim()) return;
    // v1：走酒馆原生发送。v2 对话引擎接入后，这里改调 generateRaw 驱动引导对话。
    triggerSlash(`/send ${text}`);
  },

  onMessagesChanged(cb: () => void): () => void {
    const a = eventOn(tavern_events.MESSAGE_RECEIVED, () => cb());
    const b = eventOn(tavern_events.MESSAGE_DELETED, () => cb());
    const c = eventOn(tavern_events.MESSAGE_SWIPED, () => cb());
    const d = eventOn(tavern_events.MESSAGE_UPDATED, () => cb());
    return () => { a.stop(); b.stop(); c.stop(); d.stop(); };
  },
};

// 当前使用的 adapter（对话引擎接入时替换此变量）
export let currentChatAdapter: ChatAdapter = nativeChatAdapter;

export function setChatAdapter(a: ChatAdapter): void {
  currentChatAdapter = a;
}
