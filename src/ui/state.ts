// ui/state.ts — 面板状态（纯模块级对象）+ 引导对话引擎管理
//
// 引导对话是独立会话（历史存聊天变量，不读写酒馆楼层）：
// 对话页只显示这个会话的内容，与酒馆聊天记录互不相干。
import type { ChatMessage } from '../bridge/tavern';
import type { ChatAdapter } from '../chat/chat-adapter';
import { guidedChatAdapter } from '../chat/guided-chat-adapter';
import { rulesText } from '../dialogue/rules-content';
import { loadSettings } from '../store/settings';
import { buildCustomApi } from '../fill/api-call';

export interface UiState {
  messages: ChatMessage[];
  isGenerating: boolean;
  activeSheetKey: string;
}

export const uiState: UiState = {
  messages: [],
  isGenerating: false,
  activeSheetKey: '',
};

/** 从适配器读会话历史到面板状态 */
export function refreshMessages(adapter: ChatAdapter): void {
  try {
    uiState.messages = adapter.read();
  } catch (e) {
    console.warn('[开局框架面板] 读取消息失败', e);
    uiState.messages = [];
  }
}

// ──────────────────────────────────────────────
// 引导对话引擎（懒创建；对话 API 设置改动后 reset 重建）
// ──────────────────────────────────────────────

let guidedEngine: ChatAdapter | null = null;

export function getGuidedEngine(): ChatAdapter {
  if (!guidedEngine) guidedEngine = createEngine();
  return guidedEngine;
}

export function resetGuidedEngine(): void {
  guidedEngine = null;
}

function createEngine(): ChatAdapter {
  const da = loadSettings().dialogueApi;
  return guidedChatAdapter({
    rulesText,
    // 跟随酒馆当前 API（mode=tavern）→ 不传 custom_api；自定义 → 传独立配置
    customApi: da.mode === 'custom' ? buildCustomApi(da) : undefined,
    onSettled: (r) => { console.info('[开局对话] 已落地', r); },
    onSettleError: (e) => { console.warn('[开局对话] 结算失败', e); },
  });
}

export function startGuidedDialogue(): void {
  getGuidedEngine();
  toastr?.info?.('已进入 AI 引导对话（独立会话，不含酒馆聊天记录）');
}
