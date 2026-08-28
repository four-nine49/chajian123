// ui/pages/blank.ts — 空页面预留
export function renderBlankPage(el: HTMLElement): void {
  el.innerHTML = `<div style="padding:24px;color:#6c7086;font-size:13px">
    <div class="of-h2">空页面</div>
    <p>这是一个预留插槽。要在此处加功能：</p>
    <ol style="margin-left:20px;margin-top:8px">
      <li>在 <code>ui/pages/</code> 下新增一个 <code>.ts</code>，导出 <code>renderXxxPage(el)</code></li>
      <li>在 <code>ui/app.ts</code> 的 <code>PAGES</code> 数组里加一条</li>
    </ol>
  </div>`;
}
