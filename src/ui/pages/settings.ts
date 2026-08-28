// ui/pages/settings.ts — 设置页：界面（悬浮按钮）+ 填表API + 全局默认 + 调度
import { loadSettings, saveSetting, saveSettingsPatch } from '../../core/settings';
import { setToggleVisible } from '../../window/toggle';
import { startAutoFill, stopAutoFill } from '../../schedule/trigger';

export function renderSettingsPage(el: HTMLElement): void {
  const s = loadSettings();
  const api_ = s.fillApi;
  const g = s.globalDefaults;
  el.innerHTML = `<div style="padding:16px;max-width:640px">
    <div class="of-h2" style="color:#89b4fa">界面</div>
    <label style="display:flex;align-items:center;gap:8px;margin-top:8px">
      <input type="checkbox" id="of-u-toggle"> 显示悬浮按钮（🎬，可拖拽移动）
    </label>

    <div class="of-h2" style="color:#89b4fa;margin-top:20px">填表 API（独立于正文模型）</div>
    <div style="margin-top:8px">
      <label class="of-label">代理预设 proxyPreset（优先用）</label><input class="of-input" id="of-a-proxy" value="${api_.proxyPreset || ''}" placeholder="酒馆代理预设名">
      <label class="of-label" style="margin-top:8px">API URL（proxyPreset 为空时用）</label><input class="of-input" id="of-a-url" value="${api_.apiUrl || ''}">
      <label class="of-label" style="margin-top:8px">API Key</label><input class="of-input" type="password" id="of-a-key" value="${api_.apiKey || ''}">
      <label class="of-label" style="margin-top:8px">模型 model</label><input class="of-input" id="of-a-model" value="${api_.model || ''}">
      <div class="of-grid3" style="margin-top:8px">
        <div><label class="of-label">温度</label><input class="of-input" type="number" step="0.1" id="of-a-temp" value="${api_.temperature}"></div>
        <div><label class="of-label">max_tokens</label><input class="of-input" type="number" id="of-a-max" value="${api_.maxTokens}"></div>
        <div><label class="of-label">source</label><input class="of-input" id="of-a-src" value="${api_.source || ''}"></div>
      </div>
      <button class="of-btn" id="of-a-save" style="margin-top:12px">保存</button>
    </div>

    <div class="of-h2" style="color:#89b4fa;margin-top:20px">全局默认（单表未设置时兜底）</div>
    <div class="of-grid2" style="margin-top:8px">
      <div><label class="of-label">默认 contextDepth</label><input class="of-input" type="number" id="of-g-depth" value="${g.contextDepth}"></div>
      <div><label class="of-label">默认 updateFrequency</label><input class="of-input" type="number" id="of-g-freq" value="${g.updateFrequency}"></div>
      <div><label class="of-label">默认 batchSize</label><input class="of-input" type="number" id="of-g-batch" value="${g.batchSize}"></div>
      <div><label class="of-label">默认 skipFloors</label><input class="of-input" type="number" id="of-g-skip" value="${g.skipFloors}"></div>
    </div>
    <label class="of-label" style="margin-top:8px">默认 extractTags</label><textarea class="of-textarea" id="of-g-ex" rows="2">${g.extractTags || ''}</textarea>
    <label class="of-label" style="margin-top:8px">默认 excludeTags</label><textarea class="of-textarea" id="of-g-exc" rows="2">${g.excludeTags || ''}</textarea>
    <button class="of-btn" id="of-g-save" style="margin-top:12px">保存</button>

    <div class="of-h2" style="color:#89b4fa;margin-top:20px">调度</div>
    <label style="display:flex;align-items:center;gap:8px;margin-top:8px"><input type="checkbox" id="of-s-auto" ${s.autoFillEnabled ? 'checked' : ''}> 启用自动填表</label>
    <label class="of-label" style="margin-top:8px">失败重试次数 maxRetries</label><input class="of-input" type="number" id="of-s-retry" value="${s.maxRetries}" style="width:120px">
  </div>`;

  // ── 界面：悬浮按钮 ──
  const toggleCb = el.querySelector('#of-u-toggle') as HTMLInputElement;
  toggleCb.checked = s.floatingToggleEnabled;
  toggleCb.addEventListener('change', () => {
    setToggleVisible(toggleCb.checked);
    toastr?.info?.(toggleCb.checked ? '已显示悬浮按钮' : '已隐藏悬浮按钮（可在酒馆扩展设置里恢复）');
  });

  // ── 填表 API ──
  el.querySelector('#of-a-save')!.addEventListener('click', () => {
    saveSettingsPatch({
      fillApi: {
        ...api_,
        proxyPreset: (el.querySelector('#of-a-proxy') as HTMLInputElement).value,
        apiUrl: (el.querySelector('#of-a-url') as HTMLInputElement).value,
        apiKey: (el.querySelector('#of-a-key') as HTMLInputElement).value,
        model: (el.querySelector('#of-a-model') as HTMLInputElement).value,
        temperature: parseFloat((el.querySelector('#of-a-temp') as HTMLInputElement).value) || 0.6,
        maxTokens: parseInt((el.querySelector('#of-a-max') as HTMLInputElement).value, 10) || 2048,
        source: (el.querySelector('#of-a-src') as HTMLInputElement).value || 'openai',
      },
    });
    toastr?.success?.('已保存发送 API 配置');
  });

  // ── 全局默认 ──
  el.querySelector('#of-g-save')!.addEventListener('click', () => {
    saveSettingsPatch({
      globalDefaults: {
        ...g,
        contextDepth: parseInt((el.querySelector('#of-g-depth') as HTMLInputElement).value, 10) || 6,
        updateFrequency: parseInt((el.querySelector('#of-g-freq') as HTMLInputElement).value, 10) || 1,
        batchSize: parseInt((el.querySelector('#of-g-batch') as HTMLInputElement).value, 10) || 2,
        skipFloors: parseInt((el.querySelector('#of-g-skip') as HTMLInputElement).value, 10) || 0,
        extractTags: (el.querySelector('#of-g-ex') as HTMLTextAreaElement).value,
        excludeTags: (el.querySelector('#of-g-exc') as HTMLTextAreaElement).value,
      },
    });
    toastr?.success?.('已保存全局默认');
  });

  // ── 调度（改动即时生效：启动/停止自动填表监听）──
  const autoCb = el.querySelector('#of-s-auto') as HTMLInputElement;
  const retryInp = el.querySelector('#of-s-retry') as HTMLInputElement;
  const saveAuto = () => {
    saveSetting('autoFillEnabled', autoCb.checked);
    saveSetting('maxRetries', parseInt(retryInp.value, 10) || 0);
    if (autoCb.checked) startAutoFill(); else stopAutoFill();
    toastr?.success?.('已保存（自动填表' + (autoCb.checked ? '已开启' : '已关闭') + '）');
  };
  autoCb.addEventListener('change', saveAuto);
  retryInp.addEventListener('change', saveAuto);
}
