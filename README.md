# 开局框架 · SillyTavern 扩展（窗口 + 悬浮窗版）

> 按《酒馆扩展窗口悬浮窗编写指南》整体重写的原生 SillyTavern 扩展。
> 旧版（`开局框架-归档`）以"酒馆助手引导加载器注入主页面"方式运行，卡在 bundle 顶层崩溃；
> 本版改为 **manifest.json 声明的标准扩展**，由酒馆直接把 `dist/index.js` / `dist/index.css`
> 注入主页面，从结构上消除了那类问题。

## 功能

- **数据表格**：聊天级表格存储（chat 变量，随聊天文件持久化），zod 校验，可视化 CRUD
- **AI 填表**：`generateRaw` + `custom_api`（独立模型/温度）+ `json_schema` 强制 strict JSON；
  单表粒度：读取对话轮数 / 填表频率 / 标签过滤 / **填表分组**，自动 + 手动调度
- **AI 对话引导**：七步开局引导（规则表随 bundle 打包），generateRaw 完全自控上下文，
  结算块解析 → 校验 → 自动落地为表格初始数据
- **窗口**：可拖拽（标题栏）、可缩放（右/下/斜角手柄）、可开关，位置尺寸持久化
- **悬浮按钮**：🎬 圆钮，拖拽移动 / 点击开关窗口（5px + 300ms 阈值区分），位置持久化、可隐藏
- **Slash 命令**：`/opening`（别名 `/开局`）开关窗口

## v1.7 更新

- **新面板「原预设开局」📜（剑与汽水5.0 四条线）**：star.txt 开局初始化 HTML 的扩展化移植。
  - **四步向导**：选角色（爱丽丝/沧月汐/似久/墨白）→ 选性别并写入数据 → 确认开场白（可编辑、可恢复默认）→ 注入第 0 楼开始游戏；进度存聊天变量，随聊天隔离、可随时清除重来。
  - **表格模板 + 初始数据**：4 条线各自的表结构（爱丽丝/沧月汐/似久 10 张、墨白 11 张，含规则文本）与按角色×性别的初始行，**全部存在本扩展的表格存储里**（`__of_tables__`，不写外部数据库脚本），「表格数据」页可直接查看/修改，自动填表按表上的分组/轮数配置继续维护。
  - **世界书切换**：确认角色时按线切换（移植原 UID 分组逻辑）——本线性格/动态/世界观/地区等蓝灯开启，系统相关（非墨白线）或精炼/种养相关（墨白线）绿灯开启，其它线的条目蓝灯关闭；可重复执行不累积错误状态。
  - **开场白注入**：预设开场白（角色×性别 8 种，含 `{{user}}` 宏）确认后直接覆盖写入第 0 楼。
  - 数据来自 `star.txt` 程序化提取（`scripts/gen-preset-data.mjs` → `preset-data.json`），star.txt 更新后重跑生成器即可同步。
- **AI 对话页底部新增「开场白注入」按钮**：把「原预设开局」生成的开场白一键写入第 0 楼（覆盖确认）。

## v1.6.3 更新

- **状态栏标记开关**：工具页「数据同步」区块新增「对话末尾加 `<StatusPlaceHolderImpl/>`」，
  行为对齐「状态栏数据同步」脚本——收到 AI 回复后，若该楼消息末尾没有标记就追加一个
  （`setChatMessages` + `refresh: 'affected'`；用户楼不处理、已有标记不重复追加）。
  开启瞬间会顺手给最新 AI 楼补一次。默认关（会修改消息内容）。引导对话是独立会话、
  不产生酒馆楼层，因此不受此开关影响。

## v1.6.2 更新

- **世界书不再截断**：全量发送（去掉 2 万字符上限）。
- **EJS / 宏条目的编译行为**（此前发的是未编译原始代码）：
  - 世界书条目里的 **EJS**（`<% %>`）：安装了「提示词模板语法插件」（ST-Prompt-Template）时，
    用插件的 `EjsTemplate.evaltemplate` + `prepareContext`（与酒馆注入**同一套执行环境**，
    含全局/聊天/楼层变量合并）**编译后发送**；插件未安装则 EJS 原样发送；
  - **`{{user}}` / `{{char}}` 等 ST 宏**：经酒馆 `substituteParams` 替换后发送；
  - 渲染失败保留原文，不阻断填表（控制台有告警）。
  编译时机在读取侧：`getWorldbook` 返回的是存储原文，酒馆的编译只发生在它自己的注入管线里。

## v1.6.1 更新

- **世界书接入（修 `{{worldbook}}` 恒为空的问题）**：填表提示词模板里启用
  `{{worldbook}}` 段后，会自动读取**全局开启 + 当前角色卡绑定 + 当前聊天绑定**的世界书，
  激活规则对齐酒馆：蓝灯（constant）条目全发；绿灯（selective）条目的关键词在最近对话
  （默认轮数）中命中才发；禁用/向量化条目不发；激活概率% 低于 100 的按概率跳过；
  内容超过 2 万字符自动截断。读取失败只告警，不阻断填表。
- 引导对话仍**刻意不含**世界书（规则包设计：引导 AI 只看规则表 + 进度 + 会话历史）。

## v1.6 更新

- **「工具」页（原预留页）**：顶部显示扩展版本号；内含手动填表、数据同步、清除三块。
- **手动填表按钮**：对所有参与自动填表的表立即跑一轮（按各自分组分别请求），自动填表关闭时也能用。
- **数据同步（楼层变量）**：把**所有表**的快照写入最新楼的变量 `stat_data.开局框架`，
  形状 `{ 表名: [{列名: 值}…] }`（与「状态栏数据同步」脚本同款挂载路径和形状，状态栏/前端界面可直接读）。
  - **开关**：自动同步（收到 AI 回复、以及每次填表完成后自动写入对应楼层；带 1.5s 节流）
  - **手动同步**：按钮一键同步到最新楼；手动改过表格数据后点一下即可刷新
- **清除楼层同步数据**：自定义「从第 X 楼到第 Y 楼」，只删 `stat_data.开局框架`
  （不动消息内容和其它变量；`stat_data` 空了会整个移除），防止聊天文件被楼层变量撑大。

## v1.5 更新

- **引导对话流式输出**：AI 回复边生成边显示（实时气泡 + 闪烁光标），不用干等整段出来。
  实现：`generateRaw({ should_stream: true, generation_id })` + 订阅
  `js_stream_token_received_fully`（按 generation_id 过滤，多请求互不串扰）。
- **生成可中断**：生成中出现「停止」按钮（调用 `stopGenerationById`）。停止后已发送的
  玩家消息保留，可继续补充追问；重新生成时停止则旧回复保持已移除状态，可再次生成。
- **（v1.5.1）填表请求也走流式（带开关）**：`generateRaw` 的 `should_stream` 参数控制。
  设置页「填表 API」区块有「填表请求使用流式传输」开关，**默认开**——走反代建议开，
  非流式请求更容易被反代识别；关闭则一次性等完整结果。填表的流式内容不会显示在对话页，
  解析仍用完整返回。

## v1.4 更新

- **结算落地改为按需建表（行为 B）**：规则包里每张表多一个 `scope` 声明——
  `always`（开局必建，包括常驻空表，如纪要表靠自动填表逐轮插行）/ `onSeed`（**结算真的
  产生了初始行才建**，这局用不上的表根本不创建）。落地日志会列出被跳过的表。
- **每张表新增 `purpose` 作用注释**：这张表是干嘛的、什么时候需要——给作者和用户看的说明
  （表配置页可编辑，表格数据页头部显示），规则包 JSON 里也可声明。
- 内置开局包的 scope 划分：角色档案/技能/纪要/资产/系统网络 = always；
  地区/系统总览 = onSeed（结算没产出相关字段就不建）。
- ⚠️ 注意：`onSeed` 的表如果开局没建，之后填表 AI 再对它产生操作会导致**该次填表整体失败**
  （操作引用不存在的表）。包作者请只为"这局大概率用不上"的表用 onSeed。

## v1.3 更新

- **规则包机制（核心）**：对话规则不再写死。规则 + 表格 + 结算契约打包成「规则包」，
  内置两个：`自定义开局（内置）`（完整可用）和 `角色卡B（占位）`（空包，占位演示切换）。
  开局页可**点击切换**、**导入 JSON 包**（文件或粘贴）、删除导入包；未配置的包无法开始引导。
- **修复结算落地 bug**：旧版结算块里的 `模板` 字段只是记了个名字，实际永远导入写死的一套表——
  多套表格时全错。现在结算落地**使用当前规则包自己的表格**和种子行，
  落地结果会提示「包名 / 几张表 / 几行数据」。
- 引导对话按当前包运行：规则文本、结算块标记、必填键、落地表格全部随包。

### 规则包格式（导入用 JSON）

```json
{
  "id": "my-card",                       // 必填，唯一标识；同 id 再次导入 = 覆盖
  "name": "我的卡片",                     // 必填，显示名
  "description": "一句话说明",
  "rulesText": "给 AI 的规则全文……",       // 引导对话的 system 注入；留空则无法开始引导
  "settlementStartMark": "【自定义开局结算开始】",   // 结算块开始标记（可省，用默认）
  "settlementEndMark": "【自定义开局结算结束】",     // 结算块结束标记（可省）
  "requiredKeys": ["模式", "点数"],        // 结算块必填键（可省 = 不校验）
  "tables": [                             // 结算落地用哪些表
    { "uid": "t1", "name": "物品栏",
      "purpose": "这张表是干嘛的（给人看的注释）",
      "scope": "always",                  // always=开局必建；onSeed=结算有初始行才建
      "headers": ["名称", "数量"],
      "sourceData": { "note": "列定义（发给 AI）", "insertRule": "…", "updateRule": "…", "deleteRule": "…" },
      "updateConfig": { "enabled": true, "contextRounds": 3, "updateFrequency": 1, "group": "" } }
  ],
  "seedRows": {                           // 静态初始行：表 uid -> 行数组（可省）
    "t1": [["初始物品", "1"]]
  }
}
```

说明：`seedRows` 是"开局就写死"的行；内置开局包额外带**动态种子**（从结算块字段算出
主角/技能/资产等行），这一能力目前仅代码内置包可用——导入包想完全复刻请把映射逻辑
写进 `builtin-packages.ts`（照抄 `CUSTOM_OPENING_PACKAGE` 的 `seedDynamic` 写法）。

## v1.2 更新

- **引导对话完全独立**：对话历史存在聊天变量里（随当前聊天持久化），不再读写酒馆楼层、
  不掺酒馆本身的聊天记录——发什么、AI 看到什么，只有规则表 + 进度 + 这段会话本身。
  发送失败会自动回滚玩家消息，不会留下半截对话。
- **引导对话 API 可选**：设置页新增「引导对话 API」——默认跟随酒馆当前 API，
  也可切「自定义」填独立的代理预设/URL/Key/模型/温度（与填表 API 相互独立），保存即生效。
- **提取标签给具体示例**：正文被 `<content>…</content>` 这类标签包着时，
  提取标签填 `<content>|</content>` 即可（自动取文中最后一对，多对规则每行一条）。
- **（v1.2.1）填表 API 也可选模式**：和引导对话一样，可选「跟随酒馆当前 API」或「自定义」；
  切走时已填的自定义配置保留，切回来还在。填表默认仍为自定义（老配置不受影响），
  引导对话默认跟随酒馆。

## v1.1 更新

- **对话按「轮」读取**：`读取对话轮数` 取代原楼层数。1 轮 = 用户发送 + AI 回复，
  末尾还没接上用户回复的连续 AI 回复也算进最新一轮。全局默认 + 单表可各自设置。
- **填表分组**：每张表可设 `填表分组`（组名）。同组名的表合并成**一次** API 请求由同一个 AI 一起填；
  不同组名（含默认组）各自单独发一次请求——重要/复杂的表单独起组名即可隔离。
  组内读取轮数/跳楼数取成员最大值。
- **提示词模板段可增删**：段支持添加、删除、上下移动、ON/OFF，不再固定 8 段。
- **占位符全部带中文说明**：提示词模板页内置占位符表格，说明每个 `{{xxx}}` 替换成什么。
- **界面全面中文化**：设置页 / 表配置页每个字段都有中文标签 + 下方灰色小字解释；
  去掉了从未启用的 `batchSize` 参数。

> 从 v1.0 升级：旧聊天里已存的表配置会自动迁移到默认值（读取 3 轮、默认组），
> 在「表结构/配置」页按需重新设置即可。

## 目录结构

```
开局框架-扩展/
├── manifest.json            # 扩展声明（js/css 指向 dist 产物）
├── build.mjs                # esbuild 打包 → dist/index.js (ESM) + dist/index.css
├── package.json             # 依赖仅 zod（打进 bundle）+ esbuild + typescript
├── tsconfig.json            # pnpm run check = tsc --noEmit
├── smoke.mjs                # Node 冒烟测试（最小 DOM shim 跑通 init/destroy）
├── dist/                    # 构建产物（酒馆实际加载的文件）
└── src/
    ├── index.ts             # 入口：singleton guard → DOM 就绪 → 窗口/悬浮窗/命令/事件
    ├── core/                # 按《编写指南》实现的基础设施
    │   ├── context.ts       # getContext()（指南 6.1）
    │   ├── settings.ts      # extensionSettings 持久化 + zod 校验（指南 五）
    │   ├── event-manager.ts # 统一监听器管理（指南 7.1）
    │   ├── geometry.ts      # clamp / constrainPosition（指南 3.4）
    │   └── slash.ts         # Slash 命令注册（指南 6.3，动态 import，失败可降级）
    ├── window/
    │   ├── window.ts        # 窗口容器 + 拖拽 + 缩放 + 开关（指南 三）
    │   └── toggle.ts        # 悬浮按钮：拖拽/点击区分（指南 四）
    ├── bridge/tavern.ts     # TavernHelper / SillyTavern API 桥（变量/楼层/生成/事件）
    ├── store/               # 数据存储层（chat 变量 __of_tables__，zod）
    ├── fill/                # 填表层（prompt 组装 / 表渲染 / 标签过滤 / API 调用 / 解析）
    ├── schedule/trigger.ts  # 自动/手动填表调度
    ├── chat/                # 对话适配器（native + guided 引擎）
    ├── dialogue/            # 规则文本 / 七步状态机 / 结算块解析 / 落地
    ├── tables/standard.json # 标准表模板（7 张，随 bundle 打包）
    └── ui/                  # 面板壳 + 7 个页面（原生 DOM，styles 提取为 dist/index.css）
```

## 构建与安装

```bash
# 构建（在本目录）
pnpm install --ignore-workspace   # 仓库根有 workspace，这里需独立安装
node build.mjs                    # 或 pnpm run build；--dev / --watch 可选
pnpm run check                    # tsc --noEmit 类型检查
node smoke.mjs                    # Node 冒烟测试（无酒馆环境跑通生命周期）
pnpm run loader                   # 生成酒馆助手脚本版 json（见下节）
```

## 两种发行形态（照抄玉子手机）

一套源码、一份 `dist/` 产物，两种加载通道：

| 形态 | 加载方式 | 更新 |
|---|---|---|
| **扩展版** | 把整个目录放进 `SillyTavern/public/scripts/extensions/third-party/`，扩展管理器经 `manifest.json` 加载 dist | 手动（或仓库开 auto_update） |
| **酒馆助手版** | 把 `酒馆助手脚本-开局.json` 导入酒馆助手并启用，加载器每次从 jsdelivr CDN 拉取**同一份 dist 产物**注入主页面 | **自动**（GitHub API 查最新 tag） |

两版**运行时互斥**：bundle 会在主页面 window 上设 `__OPENING_FRAMEWORK_INSTANCE__`，
脚本版加载器检测到它就弹窗阻止——和玉子一样，**请勿同时启用扩展版和脚本版**。

### 发布脚本版（一次性）

脚本版加载器从 CDN 拉代码，所以需要先把项目发布到 GitHub：

1. 把 `开局框架-扩展/` 推到 GitHub 仓库（**dist/ 一起提交**，CDN 靠它）
2. 打版本 tag：`git tag v1.0.0 && git push --tags`（tag 必须是 `v<manifest.version>` 格式）
3. 改 `package-loader.mjs` 顶部的 `REPO_OWNER` / `REPO_NAME` 为实际仓库
4. 运行 `node package-loader.mjs` 重新生成 `酒馆助手脚本-开局.json`（自带 23 项契约自检，
   对照玉子 `check-script-loader-contract.cjs`：实例 key 与 bundle 一致、tags API 回退、
   注入 id 稳定、查重顺序、不顶层 return、不自动 destroy 等）
5. 把 json 导入酒馆助手，启用即可

以后更新：改代码 → `node build.mjs` → 提交并打新 tag → 两个版都自动/手动更新，加载器无需重新生成（除非换仓库）。

### 安装扩展版

把整个 `开局框架-扩展/` 目录复制到
`SillyTavern/public/scripts/extensions/third-party/` 下（或通过扩展管理器从 git URL 安装），
在扩展面板启用即可。**依赖酒馆助手（TavernHelper）扩展**（manifest `requires` 已声明）——
未启用时窗口/面板仍可打开，但变量与生成功能不可用。

## 设置持久化（指南 五）

全部设置存 `getContext().extensionSettings['opening-framework']`，经 `saveSettingsDebounced()`
防抖落盘，zod 校验兜底：

| 键 | 说明 |
|---|---|
| `windowX/Y/Width/Height` | 窗口位置与尺寸（拖拽/缩放结束持久化） |
| `toggleX/Y/Size` | 悬浮按钮位置与尺寸 |
| `floatingToggleEnabled` | 是否显示悬浮按钮（设置页可切） |
| `autoFillEnabled` / `maxRetries` | 自动填表开关 / 失败重试次数 |
| `fillApi` | 填表独立 API（proxyPreset/apiUrl/key/model/temperature/…） |
| `globalDefaults` | 单表未配置时的填表默认值 |
| `promptTemplate` | 填表提示词模板（占位符段，设置页可编辑） |

聊天级数据（表格 `__of_tables__`、引导对话状态 `__of_dialogue__`）仍走 TavernHelper 的
**chat 变量**，随聊天文件持久化、按聊天天然隔离。

## 与归档版的关键差异

| 项 | 归档版 | 本版 |
|---|---|---|
| 运行形态 | 酒馆助手引导加载器注入 IIFE（卡顶层崩溃） | manifest 标准扩展，酒馆 import() 加载 ESM |
| 窗口 | 固定 right/bottom 面板，不可拖拽缩放 | 可拖拽/可缩放/可开关，位置持久化（指南 三） |
| 悬浮按钮 | 单纯 click，不可移动 | 拖拽/点击区分（5px+300ms），位置持久化（指南 四） |
| 业务设置 | TavernHelper script 变量（扩展环境无 script_id，不可靠） | extensionSettings + saveSettingsDebounced |
| zod | 依赖全局 `z` | 显式 import，打进 bundle |
| 模块顶层读全局 API | 有（崩溃根源） | 无——页面直接 import 模块函数 |
| 样式 | 运行时注入 `<style>` | dist/index.css 由 manifest 注入 |
| 生命周期 | destroy 残缺、监听器分散 | EventManager 统一登记，destroy 全量清理 |
| 切聊天时 | `resetDialogue()` 会清掉新聊天的引导进度（隐患） | 只重置内存楼层计数；对话状态按聊天隔离保留 |
| Slash 命令 | 无 | `/opening` / `/开局`，动态 import 失败仅降级 |
| z-index | 99999/99998（盖过酒馆全屏 UI） | 窗口 9999、悬浮窗 10000（指南 八分层） |
| 表模板导入 | `import('?raw')` 动态 + 无校验 | 静态 raw 打包 + `TableDef` zod 校验（坏模板跳过并告警） |

## 已知限制 / 后续

- 结算契约、settlement→表行映射仍内置（针对自定义开局规则包）；换规则包时外置进包
- 填表的世界书 / 角色描述段默认关闭，尚未接 `getWorldbook` 预取
- 对话页仅支持重 roll 最后一条 AI 消息（酒馆 regenerate 语义）
- `smoke.mjs` 是无酒馆环境的最小生命周期验证，完整功能仍需在酒馆里人工验收
