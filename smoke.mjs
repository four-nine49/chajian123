// smoke.mjs — Node 冒烟测试：最小 DOM shim 下跑通 bundle 初始化 + 销毁全链路
// （环境无 SillyTavern；目标是验证模块接线、初始化流程与 destroy 无崩溃）

const byId = new Map();

function makeEl(id) {
  const el = {
    id,
    style: {},
    hidden: false,
    className: '',
    innerHTML: '',
    textContent: '',
    childElementCount: 0,
    offsetWidth: 420,
    offsetHeight: 660,
    classList: {
      _set: new Set(),
      add(c) { this._set.add(c); },
      remove(c) { this._set.delete(c); },
      toggle(c, force) { if (force === undefined) { this._set.has(c) ? this._set.delete(c) : this._set.add(c); } else if (force) this._set.add(c); else this._set.delete(c); },
      contains(c) { return this._set.has(c); },
    },
    addEventListener() {},
    removeEventListener() {},
    setPointerCapture() {},
    releasePointerCapture() {},
    appendChild(child) { if (child && child.id) byId.set(child.id, child); el.childElementCount++; return child; },
    remove() { byId.delete(el.id); },
    querySelector() { return makeEl(); },
    querySelectorAll() { return []; },
    getBoundingClientRect() { return { left: 10, top: 10, width: 420, height: 660 }; },
    scrollTop: 0, scrollHeight: 0,
  };
  return el;
}

globalThis.window = {
  innerWidth: 1920,
  innerHeight: 1080,
  addEventListener() {},
  removeEventListener() {},
};
globalThis.document = {
  readyState: 'complete',
  body: makeEl('body'),
  head: makeEl('head'),
  createElement: () => makeEl(),
  getElementById: (id) => byId.get(id) ?? null,
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener() {},
};
globalThis.toastr = { error() {}, info() {}, success() {}, warning() {} };

const log = (...a) => console.log('[smoke]', ...a);

try {
  await import('./dist/index.js');
} catch (e) {
  console.error('[smoke] bundle 顶层执行崩溃：', e);
  process.exit(1);
}

// readyState=complete → setTimeout(onReady, 100) 兜底；给足异步时间（含 slash 动态 import 失败路径）
setTimeout(() => {
  const inst = globalThis.window.__OPENING_FRAMEWORK_INSTANCE__;
  if (!inst) { console.error('[smoke] FAIL: singleton 未注册'); process.exit(1); }
  log('singleton:', { version: inst.version, status: inst.status });
  if (inst.status !== 'ready') { console.error('[smoke] FAIL: 状态未到 ready'); process.exit(1); }
  for (const id of ['of-root', 'of-window', 'of-toggle']) {
    if (!byId.has(id)) { console.error('[smoke] FAIL: DOM 缺失', id); process.exit(1); }
  }
  log('DOM 挂载齐全: of-root / of-window / of-toggle');

  // 完整销毁
  try {
    inst.destroy();
  } catch (e) {
    console.error('[smoke] FAIL: destroy 崩溃', e);
    process.exit(1);
  }
  if (globalThis.window.__OPENING_FRAMEWORK_INSTANCE__) { console.error('[smoke] FAIL: singleton 未释放'); process.exit(1); }
  if (byId.has('of-window') || byId.has('of-toggle')) { console.error('[smoke] FAIL: DOM 未清理'); process.exit(1); }
  log('destroy 完整：singleton 已释放、DOM 已清理');
  console.log('SMOKE OK');
  process.exit(0);
}, 1500);
