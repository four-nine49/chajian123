// ui/recovery-button.ts — 酒馆输入栏上的恢复按钮（面板外常驻入口）
//
// 场景：用户不小心把悬浮窗关了 / 面板点了 ✕，找不到主界面。
// 这个按钮挂在酒馆输入栏区域（面板外），点一下弹出主界面窗口。
// 挂载锚点按优先级兜底：#send_but（发送键）→ #mes_continue → #mes_stop → #send_form → 固定悬浮。
import { toggleWindowVisibility } from '../window/window';
import { refreshCurrent } from './app';

const BTN_ID = 'of-recovery-btn';
const MAX_RETRY = 10;
const RETRY_MS = 1000;

function mount(anchor: Element): void {
  const btn = document.createElement('div');
  btn.id = BTN_ID;
  btn.title = '开局框架（点此打开主界面）';
  btn.textContent = '🎬';
  // 用酒馆自带 menu_button 样式；再补少量内联样式保证可见与布局
  btn.className = 'menu_button';
  Object.assign(btn.style, {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '28px',
    height: '28px',
    minWidth: '28px',
    padding: '0',
    margin: '0 2px',
    fontSize: '15px',
    lineHeight: '1',
    cursor: 'pointer',
    borderRadius: '8px',
    opacity: '0.85',
  } as CSSStyleDeclaration);
  btn.addEventListener('click', () => {
    const shown = toggleWindowVisibility(true);
    if (shown) refreshCurrent(); // 打开时刷新当前页数据
  });
  if (anchor.parentElement) anchor.parentElement.insertBefore(btn, anchor);
  else anchor.appendChild(btn);
}

/** 在酒馆输入栏创建恢复按钮；锚点暂未出现时自动重试（酒馆界面晚于扩展就绪的场景） */
export function createRecoveryButton(retries = MAX_RETRY): void {
  if (document.getElementById(BTN_ID)) return;

  const anchor =
    document.querySelector('#send_but') ??
    document.querySelector('#mes_continue') ??
    document.querySelector('#mes_stop') ??
    document.querySelector('#send_form');

  if (anchor) {
    mount(anchor);
    console.info('[开局框架] 恢复按钮已挂载到酒馆输入栏');
    return;
  }
  if (retries > 0) {
    setTimeout(() => createRecoveryButton(retries - 1), RETRY_MS);
    return;
  }
  // 全部锚点都没找到：退化为固定悬浮按钮（右下角，避开悬浮窗默认位置）
  const btn = document.createElement('div');
  btn.id = BTN_ID;
  btn.title = '开局框架（点此打开主界面）';
  btn.textContent = '🎬';
  Object.assign(btn.style, {
    position: 'fixed', left: '12px', bottom: '12px', zIndex: '9998',
    width: '36px', height: '36px', borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#1e1e2e', color: '#89b4fa', fontSize: '17px',
    cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,.4)',
    userSelect: 'none',
  } as CSSStyleDeclaration);
  btn.addEventListener('click', () => {
    toggleWindowVisibility(true);
    refreshCurrent();
  });
  document.body.appendChild(btn);
  console.warn('[开局框架] 未找到酒馆输入栏锚点，恢复按钮已退化为左下角悬浮按钮');
}

export function destroyRecoveryButton(): void {
  document.getElementById(BTN_ID)?.remove();
}
