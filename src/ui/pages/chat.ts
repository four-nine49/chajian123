// ui/pages/chat.ts — AI 对话页：消息列表 + 重roll + 删除 + 输入
import { uiState, refreshMessages } from '../state';

export function renderChatPage(el: HTMLElement): void {
  refreshMessages();
  el.innerHTML = `
    <div style="display:flex;flex-direction:column;height:100%">
      <div id="of-chat-list" style="flex:1;overflow-y:auto;padding:12px"></div>
      <div style="border-top:1px solid #313244;padding:8px;display:flex;gap:8px">
        <textarea id="of-chat-input" class="of-textarea" rows="2" placeholder="输入玩家发言，回车发送…" style="flex:1;resize:none"></textarea>
        <button class="of-btn" id="of-chat-send">发送</button>
      </div>
    </div>
  `;
  const listEl = el.querySelector('#of-chat-list') as HTMLElement;
  const inputEl = el.querySelector('#of-chat-input') as HTMLTextAreaElement;
  const sendBtn = el.querySelector('#of-chat-send') as HTMLButtonElement;

  function renderList() {
    const msgs = uiState.messages;
    if (msgs.length === 0) {
      listEl.innerHTML = `<div style="text-align:center;color:#6c7086;margin-top:32px;font-size:13px">（暂无消息。这里是 AI 对话引导区，消息可重 roll / 删除。）</div>`;
      return;
    }
    listEl.innerHTML = msgs.map(m => {
      const esc = (m.message || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const isUser = m.is_user;
      const cls = isUser ? 'of-msg-user' : 'of-msg-ai';
      const name = isUser ? '玩家' : (m.name || 'AI');
      const actions = isUser
        ? `<button class="of-btn of-btn-ghost of-btn-sm" data-del="${m.message_id}">删</button>`
        : `<button class="of-btn of-btn-ghost of-btn-sm" data-reroll="${m.message_id}" ${uiState.isGenerating ? 'disabled' : ''}>重roll</button> <button class="of-btn of-btn-ghost of-btn-sm" data-del="${m.message_id}">删</button>`;
      return `<div class="of-msg ${cls}"><div class="of-msg-head"><span class="of-msg-name">${name} · #${m.message_id}</span><span class="of-msg-actions">${actions}</span></div><div style="font-family:ui-monospace,monospace">${esc}</div></div>`;
    }).join('');
    listEl.scrollTop = listEl.scrollHeight;
  }
  renderList();

  // 事件委托
  listEl.addEventListener('click', async (e) => {
    const t = e.target as HTMLElement;
    const rerollBtn = t.closest('[data-reroll]');
    const delBtn = t.closest('[data-del]');
    if (rerollBtn) {
      uiState.isGenerating = true; renderList();
      try { await uiState.chatAdapter.reroll(parseInt(rerollBtn.getAttribute('data-reroll')!, 10)); }
      finally { uiState.isGenerating = false; refreshMessages(); renderList(); }
    } else if (delBtn) {
      const id = parseInt(delBtn.getAttribute('data-del')!, 10);
      if (!confirm('删除这条消息？')) return;
      await uiState.chatAdapter.delete(id);
      refreshMessages(); renderList();
    }
  });

  async function send() {
    const text = inputEl.value.trim();
    if (!text) return;
    inputEl.value = '';
    uiState.isGenerating = true; renderList();
    try { await uiState.chatAdapter.sendMessage(text); }
    finally { uiState.isGenerating = false; refreshMessages(); renderList(); }
  }
  sendBtn.addEventListener('click', () => { void send(); });
  inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send(); } });

  // 监听消息变化自动刷新；页面切换时由 app.ts 调 _ofDispose 清理
  const unsub = uiState.chatAdapter.onMessagesChanged(() => { refreshMessages(); renderList(); });
  (el as any)._ofDispose = unsub;
}
