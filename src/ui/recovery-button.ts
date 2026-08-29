// ui/recovery-button.ts — 「开局面板」按钮（面板外常驻入口）
//
// 主路径（酒馆助手脚本版）：按钮由脚本 JSON 静态声明（button.buttons），
//   bundle 里 getButtonEvent('开局面板') 拿事件名，用酒馆助手自己的 eventOn 绑定点击。
//   注意：appendInexistentScriptButtons 只在脚本 iframe 里调用才有效，主页面调用无法
//   归属到任何脚本（会静默失败）——所以动态注册只作为扩展版的兜底尝试。
// 兜底（扩展版且动态注册无效）：输入栏发送键旁的小图标。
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

/** 用酒馆助手自己的 eventOn 绑定（js_/script_button 事件都在它的事件系统里，不走酒馆原生 eventSource） */
function bindViaHelper(evt: string): boolean {
  if (clickUnsub) return true;
  const handler = () => openPanel();
  const reg = tavernHelperCall('eventOn', evt, handler);
  if (reg === null) return false; // TavernHelper 不可用
  reg.catch?.((e: unknown) => console.warn('[开局框架] eventOn 异常：', e));
  clickUnsub = {
    stop: () => {
      try { tavernHelperCallSync('eventRemoveListener', evt, handler); } catch { /* 忽略 */ }
      try { void tavernHelperCall('eventRemoveListener', evt, handler); } catch { /* 忽略 */ }
    },
  };
  console.info(`[开局框架] 「${BTN_NAME}」按钮点击已绑定（事件：${evt}）`);
  return true;
}

/** 主路径：脚本按钮（脚本 JSON 静态声明 或 appendInexistentScriptButtons 动态注册） */
function mountScriptButton(): boolean {
  let evt = tavernHelperCallSync<string>('getButtonEvent', BTN_NAME);
  if (typeof evt !== 'string' || !evt) {
    // 静态未声明（如扩展版场景）：尝试动态注册（脚本 iframe 外调用可能无效，尽力而为）
    void tavernHelperCall('appendInexistentScriptButtons', [{ name: BTN_NAME, visible: true }]);
    evt = tavernHelperCallSync<string>('getButtonEvent', BTN_NAME);
  }
  if (typeof evt !== 'string' || !evt) return false;
  return bindViaHelper(evt);
}

// ── 兜底：输入栏发送键旁的小图标（脚本按钮不可用时才用）──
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
  // TavernHelper 未就绪或静态按钮尚未生效：等一拍再试，最终退化为小图标
  const retry = (retries: number) => {
    if (clickUnsub) return;
    if (mountScriptButton()) return;
    if (retries > 0) { retryTimer = setTimeout(() => retry(retries - 1), RETRY_MS); return; }
    console.warn('[开局框架] 脚本按钮不可用，退化为输入栏小图标');
    mountFallbackWithRetry(3);
  };
  retry(8);
}

export function destroyRecoveryButton(): void {
  clickUnsub?.stop();
  clickUnsub = null;
  if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
  document.getElementById(FALLBACK_ID)?.remove();
}
