# 商用化重构续作记录

更新时间：2026-11-28

本文用于在新会话中恢复工作上下文。当前分支的未提交改动属于进行中的重构，不要清理或覆盖。

## 当前状态

- [x] 工程底座（阶段 1）：配置 `tsdown` / TypeScript，客户端构建仍走 DSH `window.__ModuleLoader__` 包装，服务端产物为 `dsh/index.mjs`；peer 依赖已移除未使用的 renderer。
- [x] OOXML 补丁层核心（阶段 2）：`dsh/zip.js` 从 ZIP 中央目录读取，处理 data descriptor、store/deflate 与 CRC；`dsh/docx.js` 读取段落、表格和页面尺寸，并可只替换 `word/document.xml`，其他条目内容保留；原始 docx 单独存为 job `.docx` 文件，JSON job 不承载大块 base64。
- [x] 规则与角色识别（阶段 3）：`dsh/roles.js` 同时服务 docx 读取和 Markdown 解析。四级标题、发文字号、签发人、附件、抄送、版记可识别。`_common.yaml` 按级配置标题字体，`applyFixes` 只改已勾选项。`yaml` 正式解析。22 文种规则回归已覆盖。
- [x] 作业保留与上传校验（阶段 4）：`saveJobBundle` 先写临时文件再一起改名；改名失败会清掉已提交文件和临时文件。上传超过 8 MiB 在读 docx 前拒绝。路由表未改。
- [x] 客户端拆分（阶段 5）：入口仍是 `src/client/index.tsx`。壳层、文案样式、请求、提示词、预览、页面各自成模块。活动栏按钮和 `getSnapshot` 缓存引用未改。旧 `lib/client-logic.js` 与字符串拼接构建脚本已删除。
- [x] AI 页内直出（阶段 6，已改）：润色、去 AI 味、深度分析、模板起草经 `POST /api/plugin/taichi_official_doc/ai`，用 `TAICHI_GATEWAY_*` 调对话补全，结果回填 Markdown / 分析卡 / Markdown 页。不再写会话草稿。
- [x] 账号积分（阶段 7，已改）：插件不维护本地积分。AI 经 `TAICHI_GATEWAY_*` 调网关，由太极账号按模型与用量计费；格式检查不扣分。关于页不展示余额，积分与余额在桌面太极账号面板查看。
- [x] 发布前结构验证：页码、红头、版记已写入 docx，并可再次读取正文。包体目标仍 ≤ 8 MiB。
- [x] 保真补齐（2026-11-28）：文种可执行规则 ID 对齐并保留旧 ID 别名；接入 FIX-C004/C005/C019/C020/C030；已有 docx 可读页脚页码，缺页码会报 CHK-C023 一组，勾选后写回页脚；AI 建议应用后刷新校审结果；Markdown 增加精简与公文化。规则差集在 `docs/rule-id-diff.md`。
- [ ] 真实 Word/WPS 样本仍未覆盖。仓库内没有公文样本；相邻仓库的 example.docx 是研报和会议稿，且有一份超过 8 MiB 上传限制。复杂 run、超链接、合并单元格、ZIP64 不能据此放行。

## 当前验证

最后一次运行：

- `npm test`：61/61 通过。
- `npm run typecheck` 与 `npm run build`：随本次保真改动重新执行；服务端产物 `dsh/index.mjs`，客户端产物 `lib/client.js`。

## 规则未覆盖清单（相对 document-ai-assistant）

- 页码 `CHK-C023/C024/C029`：能读到 `word/footer*.xml` 的 `PAGE` 域时按字体、字号、对齐检查；没有页码域时报缺页码。
- 缩进、行距、加粗：字段缺失时仍跳过，不把「没读到」当成违规。
- 全文清洗已接入：多余空格、空行、标点、标题序号、段落内残留 Markdown。须勾选对应 FIX ID；未勾选不改原文。
- 未移植 `gbt9704-audit-matrix` 生成器。ID 差集用 `node scripts/diff-rule-ids.mjs` 写入 `docs/rule-id-diff.md`。
- 文种层只落地能确定判断的规则（结语、称谓、单一主送、标题加粗、桌签字号、技术方案正文字号）。一文一事、法规依据是否充分等不做正则。企业标准包默认不启用。

## 首要续作步骤

1. 拿到真实公文 `.docx` 后再测复杂 run、超链接、图片、多个 section、编号和合并单元格。当前合成样例不能代替。
2. 企业标准包会覆盖 GB/T 9704 的标题字体和正文字号，需要单独开关后再做。

## OOXML 实现边界与待验证风险

- OOXML/XML 解析仍是轻量正则实现，不是通用 XML AST；当前保真测试是合成样例，不含真实 Word/WPS 样本。商业发布前应补真实 `.docx` 样本（包含复杂 run、超链接、图片、页眉页脚、多个 section、编号、合并单元格）。
- ZIP 写回会保留未修改条目的**解压内容**，但当前会重新压缩整个 ZIP；没有逐条复制原始压缩字节，也未验证 ZIP64、加密条目或超大条目。不能宣称压缩包字节级不变。
- 表格模型目前只区分首行 `headers` 与后续 `rows`，嵌套表格、合并单元格和复杂单元格结构尚不支持。
- 段落补丁覆盖文字、字体、字号、对齐、缩进。勾选页码、页眉或版记时，会向已有 docx 写入对应部件并补内容类型与关系；ZIP 仍整包重压，不是字节级保留。
- `readDocx` 的内部映射元数据需由服务端保留用于 patch，不应泄漏到 API preview DTO。
- 原件以 `data/jobs/<id>.docx` 保存，JSON 位于相邻 job 文件；原子写和源文件/模型的跨文件一致性还需补事务式 staging/rename 测试。

## 重要文件

- `dsh/docx.js`：文档读取、解析、局部 XML patch 和新文档生成。
- `dsh/zip.js`：ZIP 中央目录读取、CRC 校验与 ZIP 重建。
- `dsh/rules.js`：规则解析、检查、修复、Markdown 模型生成。
- `dsh/store.js`：规则/模板/历史/job JSON 和原始 docx 文件存储。
- `dsh/index.js`：Cordis 服务端路由与 check/fix/redact 流程。
- `src/server/rules/engine.ts`：规则 patch DSL 原型，当前未成为正式服务端入口。
- `src/client/plugin.js`：活动栏、页面壳和 `getSnapshot`。
- `src/client/views.js`、`src/client/pages.js`：工作台、文档处理、校审、Markdown、模板、关于。
- `tsdown.config.ts`、`tsconfig.json`：双产物构建与客户端类型检查配置。
- `test/docx-patch.test.mjs`：OOXML/ZIP 合成夹具。
- `test/build.test.mjs`：ModuleLoader 和 package manifest 契约测试。

## 新会话提示

先读取本文。阶段 1 到 7 已完成。不要重置或覆盖现有工作区改动。继续前先跑全量测试和构建。