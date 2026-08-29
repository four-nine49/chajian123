// ui/recovery-button.ts — 输入栏上方的「开局面板」按钮（面板外常驻入口）
//
// 用 TavernHelper 的脚本按钮实现（appendInexistentScriptButtons + getButtonEvent），
// 和「同步变量」按钮同款：显示在消息区底部、输入栏上方居中。
// 脚本按钮 API 不可用时（TavernHelper 未注入），退化为输入栏发送键旁的小图标。
import { eventOn, tavernHelperCall, tavernHelperCallSync } from '../bridge/tavern';
import type { EventUnsub } from '../bridge/tavern';
import { toggleWindowVisibility } from '../window/window';
import { refreshCurrent } from './app';

const BTN_NAME = '开局面板';
const FALLBACK_ID = 'of-recovery-btn';
const MAX_RETRY = 10;
const RETRY_MS = 1000;

let clickUnsub: EventUnsub | null = null;
let retryTimer: ReturnType<typeof setTimeout> | null = null;

function openPanel(): void {
  const shown = toggleWindowVisibility(true);
  if (shown) refreshCurrent(); // 打开时刷新当前页数据
}

/** 主方案：TavernHelper 脚本按钮（输入栏上方，与「同步变量」同款） */
function mountScriptButton(): boolean {
  const evt = tavernHelperCallSync<string>('getButtonEvent', BTN_NAME);
  if (typeof evt !== 'string' || !evt) {
    // 还没注册按钮：先注册再取事件名
    void tavernHelperCall('appendInexistentScriptButtons', [{ name: BTN_NAME, visible: true }]);
  }
  const evt2 = evt ?? tavernHelperCallSync<string>('getButtonEvent', BTN_NAME);
  if (typeof evt2 !== 'string' || !evt2) return false;

  clickUnsub = eventOn(evt2, openPanel);
  console.info('[开局框架] 「开局面板」按钮已挂载（输入栏上方，脚本按钮）');
  return true;
}

// ── 兜底：输入栏发送键旁的小图标（脚本按钮 API 不可用时才用）──
function mountFallbackIcon(anchor: Element): void {
  const btn = document.createElement('div');
  btn.id = FALLBACK_ID;
  btn.title = '开局框架（点此打开主界面）';
  btn.textContent = '🎬';
  btn.className = 'menu_button';
  Object.assign(btn.style, {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: '28px', height: '28px', minWidth: '28px', padding: '0', margin: '0 2px',
    fontSize: '15px', lineHeight: '1', cursor: 'pointer', borderRadius: '8px', opacity: '0.85',
  } as CSSStyleDeclaration);
  btn.addEventListener('click', openPanel);
  if (anchor.parentElement) anchor.parentElement.insertBefore(btn, anchor);
  else anchor.appendChild(btn);
}

function mountFallbackWithRetry(retries: number): void {
  if (document.getElementById(FALLBACK_ID) || clickUnsub) return;
  const anchor =
    document.querySelector('#send_but') ??
    document.querySelector('#mes_continue') ??
    document.querySelector('#mes_stop') ??
    document.querySelector('#send_form');
  if (anchor) { mountFallbackIcon(anchor); return; }
  if (retries > 0) retryTimer = setTimeout(() => mountFallbackWithRetry(retries - 1), RETRY_MS);
}

export function createRecoveryButton(): void {
  if (clickUnsub) return;
  if (mountScriptButton()) return;
  // TavernHelper 未就绪：等一拍再试脚本按钮，最终退化为小图标
  const retryScript = (retries: number) => {
    if (clickUnsub) return;
    if (mountScriptButton()) return;
    if (retries > 0) { retryTimer = setTimeout(() => retryScript(retries - 1), RETRY_MS); return; }
    console.warn('[开局框架] 脚本按钮不可用（TavernHelper 未注入？），退化为输入栏小图标');
    mountFallbackWithRetry(3);
  };
  retryScript(5);
}

export function destroyRecoveryButton(): void {
  clickUnsub?.stop();
  clickUnsub = null;
  if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
  document.getElementById(FALLBACK_ID)?.remove();
}
