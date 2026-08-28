// ui/pages/prompt-template.ts — 提示词模板编辑（占位符、段顺序、开关）
import { loadSettings, updatePromptTemplate, resetPromptTemplate } from '../../store/settings';
import { PROMPT_PLACEHOLDERS } from '../../store/types';

export function renderPromptTemplatePage(el: HTMLElement): void {
  const s = loadSettings();
  const segs = s.promptTemplate.segments.map((x) => ({ ...x }));
  let instr = s.promptTemplate.instructions;

  el.innerHTML = `<div style="padding:16px">
    <div style="display:flex;align-items:center;margin-bottom:12px"><div class="of-h2">提示词模板</div><button class="of-btn of-btn-ghost of-btn-sm" id="of-pt-reset" style="margin-left:auto">恢复默认</button></div>
    <div class="of-card" style="font-size:12px;margin-bottom:12px"><span class="of-muted">可用占位符：</span> ${PROMPT_PLACEHOLDERS.map(p => `<code style="color:#a6e3a1">${p}</code>`).join(' ')}</div>
    <label class="of-label">填表指令 instructions（{{instructions}} 的内容）</label>
    <textarea class="of-textarea" id="of-pt-instr" rows="4">${instr || ''}</textarea>
    <div id="of-pt-segs" style="margin-top:12px"></div>
  </div>`;

  const segsEl = el.querySelector('#of-pt-segs') as HTMLElement;

  function renderSegs() {
    segsEl.innerHTML = segs.map((seg, i) => `
      <div class="of-card">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
          <select class="of-select" data-role="${i}" style="width:90px">
            <option value="system" ${seg.role === 'system' ? 'selected' : ''}>system</option>
            <option value="user" ${seg.role === 'user' ? 'selected' : ''}>user</option>
            <option value="assistant" ${seg.role === 'assistant' ? 'selected' : ''}>assistant</option>
          </select>
          <input class="of-input" data-note="${i}" value="${(seg.note || '').replace(/"/g, '&quot;')}" placeholder="备注" style="flex:1">
          <button class="of-btn of-btn-ghost of-btn-sm" data-up="${i}">↑</button>
          <button class="of-btn of-btn-ghost of-btn-sm" data-down="${i}">↓</button>
          <button class="of-btn of-btn-sm ${seg.enabled ? 'of-btn-ok' : 'of-btn-ghost'}" data-toggle="${i}">${seg.enabled ? 'ON' : 'OFF'}</button>
        </div>
        <textarea class="of-textarea" data-content="${i}" rows="3">${(seg.content || '').replace(/</g, '&lt;')}</textarea>
      </div>
    `).join('');
  }
  renderSegs();

  function save() {
    instr = (el.querySelector('#of-pt-instr') as HTMLTextAreaElement).value;
    updatePromptTemplate({ segments: segs.map((x) => ({ ...x })), instructions: instr });
    toastr?.success?.('已保存');
  }

  segsEl.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const up = t.closest('[data-up]'); const down = t.closest('[data-down]'); const tog = t.closest('[data-toggle]');
    if (up) { const i = parseInt(up.getAttribute('data-up')!, 10); if (i > 0) { [segs[i - 1], segs[i]] = [segs[i], segs[i - 1]]; save(); renderSegs(); } }
    if (down) { const i = parseInt(down.getAttribute('data-down')!, 10); if (i < segs.length - 1) { [segs[i + 1], segs[i]] = [segs[i], segs[i + 1]]; save(); renderSegs(); } }
    if (tog) { const i = parseInt(tog.getAttribute('data-toggle')!, 10); segs[i].enabled = !segs[i].enabled; save(); renderSegs(); }
  });
  segsEl.addEventListener('change', (e) => {
    const t = e.target as HTMLElement;
    const roleSel = t.closest('[data-role]'); const noteInp = t.closest('[data-note]');
    if (roleSel) { segs[parseInt(roleSel.getAttribute('data-role')!, 10)].role = (roleSel as HTMLSelectElement).value as any; save(); }
    if (noteInp) { segs[parseInt(noteInp.getAttribute('data-note')!, 10)].note = (noteInp as HTMLInputElement).value; save(); }
  });
  segsEl.querySelectorAll('[data-content]').forEach(ta => {
    ta.addEventListener('blur', () => {
      const i = parseInt(ta.getAttribute('data-content')!, 10);
      segs[i].content = (ta as HTMLTextAreaElement).value;
      save();
    });
  });
  (el.querySelector('#of-pt-instr') as HTMLTextAreaElement).addEventListener('blur', save);
  el.querySelector('#of-pt-reset')!.addEventListener('click', () => {
    if (!confirm('恢复默认提示词模板？当前自定义将丢失。')) return;
    resetPromptTemplate();
    toastr?.info?.('已恢复默认');
    const cur = loadSettings();
    segs.splice(0, segs.length, ...cur.promptTemplate.segments.map((x) => ({ ...x })));
    instr = cur.promptTemplate.instructions;
    (el.querySelector('#of-pt-instr') as HTMLTextAreaElement).value = instr;
    renderSegs();
  });
}
