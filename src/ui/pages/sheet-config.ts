// ui/pages/sheet-config.ts — 表结构/配置（元信息/源数据/填表参数 三 tab）
import { refreshCurrent } from '../app';
import { loadStore, getAllSheets, updateSheetMeta, updateSheetSourceData, updateSheetConfig, removeSheet, importTemplate } from '../../store/table-store';
import standardTemplateRaw from '../../tables/standard.json?raw';

export function renderSheetConfigPage(el: HTMLElement): void {
  const store = loadStore();
  const sheets = getAllSheets(store);
  let activeKey = sheets.length > 0 ? `sheet_${sheets[0].uid}` : '';
  let tab: 'meta' | 'source' | 'config' = 'meta';

  el.innerHTML = `<div class="of-split"><div class="of-sidelist" id="of-cfg-list"></div><div style="flex:1;overflow:auto;padding:12px" id="of-cfg-edit"></div></div>`;
  const listEl = el.querySelector('#of-cfg-list') as HTMLElement;
  const editEl = el.querySelector('#of-cfg-edit') as HTMLElement;

  function renderList() {
    let html = sheets.map(s =>
      `<button class="of-sidelist-btn${`sheet_${s.uid}` === activeKey ? ' active' : ''}" data-key="sheet_${s.uid}">${s.name}</button>`
    ).join('');
    html += '<div style="border-top:1px solid #313244;margin-top:8px;padding-top:8px"><div class="of-sidelist-add" id="of-cfg-import">导入样例模板</div></div>';
    listEl.innerHTML = html;
  }

  function renderEdit() {
    const s = store.sheets[activeKey];
    if (!s) {
      editEl.innerHTML = '<p class="of-muted">选择左侧一张表，或导入样例模板。</p>';
      return;
    }
    const tabs = ['meta', 'source', 'config'].map(t =>
      `<button class="of-tab${tab === t ? ' active' : ''}" data-tab="${t}">${t === 'meta' ? '元信息' : t === 'source' ? '源数据' : '填表参数'}</button>`
    ).join('');
    editEl.innerHTML = `<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px"><div class="of-h2">${s.name}</div><div class="of-tabs">${tabs}</div><button class="of-btn of-btn-danger of-btn-sm" id="of-cfg-del" style="margin-left:auto">删除此表</button></div><div id="of-cfg-body"></div>`;
    renderBody(s);
  }

  function renderBody(s: any) {
    const body = editEl.querySelector('#of-cfg-body') as HTMLElement;
    if (tab === 'meta') {
      body.innerHTML = `<div style="max-width:520px">
        <label class="of-label">表名</label><input class="of-input" id="of-m-name" value="${s.name}">
        <label class="of-label" style="margin-top:8px">列名（逗号分隔）</label><input class="of-input" id="of-m-headers" value="${s.headers.join(', ')}">
        <button class="of-btn" id="of-m-save" style="margin-top:12px">保存</button>
      </div>`;
      body.querySelector('#of-m-save')!.addEventListener('click', () => {
        const name = (body.querySelector('#of-m-name') as HTMLInputElement).value;
        const headers = (body.querySelector('#of-m-headers') as HTMLInputElement).value.split(',').map(x => x.trim()).filter(Boolean);
        updateSheetMeta(activeKey, { name, headers });
        toastr?.success?.('已保存'); refreshCurrent();
      });
    } else if (tab === 'source') {
      const sd = s.sourceData;
      body.innerHTML = `<div style="max-width:640px">
        <label class="of-label">Note（列定义+维护规则）</label><textarea class="of-textarea" id="of-s-note" rows="5">${sd.note || ''}</textarea>
        <label class="of-label" style="margin-top:8px">Insert 触发</label><textarea class="of-textarea" id="of-s-insert" rows="3">${sd.insertRule || ''}</textarea>
        <label class="of-label" style="margin-top:8px">Update 触发</label><textarea class="of-textarea" id="of-s-update" rows="3">${sd.updateRule || ''}</textarea>
        <label class="of-label" style="margin-top:8px">Delete 触发</label><textarea class="of-textarea" id="of-s-delete" rows="3">${sd.deleteRule || ''}</textarea>
        <button class="of-btn" id="of-s-save" style="margin-top:12px">保存</button>
      </div>`;
      body.querySelector('#of-s-save')!.addEventListener('click', () => {
        updateSheetSourceData(activeKey, {
          note: (body.querySelector('#of-s-note') as HTMLTextAreaElement).value,
          insertRule: (body.querySelector('#of-s-insert') as HTMLTextAreaElement).value,
          updateRule: (body.querySelector('#of-s-update') as HTMLTextAreaElement).value,
          deleteRule: (body.querySelector('#of-s-delete') as HTMLTextAreaElement).value,
        });
        toastr?.success?.('已保存');
      });
    } else {
      const c = s.updateConfig;
      body.innerHTML = `<div style="max-width:520px;font-size:13px">
        <label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="of-c-enabled" ${c.enabled ? 'checked' : ''}> 参与自动填表</label>
        <div class="of-grid2" style="margin-top:8px">
          <div><label class="of-label">上下文层数 contextDepth</label><input class="of-input" type="number" id="of-c-depth" value="${c.contextDepth}"></div>
          <div><label class="of-label">触发频率 updateFrequency</label><input class="of-input" type="number" id="of-c-freq" value="${c.updateFrequency}"></div>
          <div><label class="of-label">跳过最近 skipFloors</label><input class="of-input" type="number" id="of-c-skip" value="${c.skipFloors}"></div>
          <div><label class="of-label">只发最近 sendLatestRows（-1=全发）</label><input class="of-input" type="number" id="of-c-latest" value="${c.sendLatestRows}"></div>
        </div>
        <label class="of-label" style="margin-top:8px">自定义行渲染模板 sendRowsTemplate</label><textarea class="of-textarea" id="of-c-tpl" rows="2">${c.sendRowsTemplate || ''}</textarea>
        <div class="of-muted" style="font-size:11px">支持 {{row_id}} {{col_0}} {{cells}} {{列名}}</div>
        <label class="of-label" style="margin-top:8px">正文提取标签 extractTags（开始|结束，多对换行）</label><textarea class="of-textarea" id="of-c-ex" rows="2">${c.extractTags || ''}</textarea>
        <label class="of-label" style="margin-top:8px">正文排除标签 excludeTags</label><textarea class="of-textarea" id="of-c-exc" rows="2">${c.excludeTags || ''}</textarea>
        <button class="of-btn" id="of-c-save" style="margin-top:12px">保存</button>
      </div>`;
      body.querySelector('#of-c-save')!.addEventListener('click', () => {
        updateSheetConfig(activeKey, {
          enabled: (body.querySelector('#of-c-enabled') as HTMLInputElement).checked,
          contextDepth: parseInt((body.querySelector('#of-c-depth') as HTMLInputElement).value, 10),
          updateFrequency: parseInt((body.querySelector('#of-c-freq') as HTMLInputElement).value, 10),
          skipFloors: parseInt((body.querySelector('#of-c-skip') as HTMLInputElement).value, 10),
          sendLatestRows: parseInt((body.querySelector('#of-c-latest') as HTMLInputElement).value, 10),
          sendRowsTemplate: (body.querySelector('#of-c-tpl') as HTMLTextAreaElement).value,
          extractTags: (body.querySelector('#of-c-ex') as HTMLTextAreaElement).value,
          excludeTags: (body.querySelector('#of-c-exc') as HTMLTextAreaElement).value,
        });
        toastr?.success?.('已保存');
      });
    }
  }

  listEl.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('[data-key]');
    if (btn) { activeKey = btn.getAttribute('data-key')!; tab = 'meta'; renderList(); renderEdit(); return; }
    if ((e.target as HTMLElement).id === 'of-cfg-import') {
      if (!confirm('导入样例模板会清空当前所有表数据，继续？')) return;
      importTemplate(JSON.parse(standardTemplateRaw)); refreshCurrent();
      toastr?.success?.('已导入样例模板');
    }
  });
  editEl.addEventListener('click', (e) => {
    const tabBtn = (e.target as HTMLElement).closest('[data-tab]');
    if (tabBtn) { tab = tabBtn.getAttribute('data-tab')! as any; renderEdit(); return; }
    if ((e.target as HTMLElement).id === 'of-cfg-del') {
      if (!confirm('删除整张表？数据一并清除。')) return;
      removeSheet(activeKey); refreshCurrent();
    }
  });

  renderList(); renderEdit();
}
