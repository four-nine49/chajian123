// ui/state.ts — 面板状态（纯模块级对象，替代 pinia store）+ 对话适配器会话管理
import { getChatMessages } from '../bridge/tavern';
import type { ChatMessage } from '../bridge/tavern';
import type { ChatAdapter } from '../chat/chat-adapter';
import { nativeChatAdapter } from '../chat/chat-adapter';
import { guidedChatAdapter } from '../chat/guided-chat-adapter';
import { rulesText } from '../dialogue/rules-content';

export interface UiState {
  messages: ChatMessage[];
  isGenerating: boolean;
  activeSheetKey: string;
  chatAdapter: ChatAdapter;
}

export const uiState: UiState = {
  messages: [],
  isGenerating: false,
  activeSheetKey: '',
  chatAdapter: nativeChatAdapter,
};

export function setChatAdapter(a: ChatAdapter): void {
  uiState.chatAdapter = a;
}

export function refreshMessages(): void {
  try {
    uiState.messages = getChatMessages('0-{{lastMessageId}}');
  } catch (e) {
    console.warn('[开局框架面板] 读取消息失败', e);
    uiState.messages = [];
  }
}

// ──────────────────────────────────────────────
// AI 引导对话会话（懒创建，规则表随 bundle 打包）
// ──────────────────────────────────────────────

let guidedEngine: ChatAdapter | null = null;

/** 切到 AI 引导对话引擎（generateRaw 驱动，规则表 100% 注入） */
export function startGuidedDialogue(): void {
  if (!guidedEngine) {
    guidedEngine = guidedChatAdapter({
      rulesText,
      onSettled: (r) => { console.info('[开局对话] 已落地', r); },
      onSettleError: (e) => { console.warn('[开局对话] 结算失败', e); },
    });
  }
  setChatAdapter(guidedEngine);
  toastr?.info?.('已切换到 AI 引导对话');
}

/** 恢复酒馆原生对话 */
export function stopGuidedDialogue(): void {
  setChatAdapter(nativeChatAdapter);
  toastr?.info?.('已恢复酒馆原生对话');
}
