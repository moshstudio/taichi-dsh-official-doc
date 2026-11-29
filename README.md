# taichi-dsh-official-doc

DSH Desktop 的公文插件。它从插件市场手动安装，不随桌面内置。

安装并激活后，活动栏出现「公文」。页面内包含工作台、文档处理、Markdown 优化、校审中心、模板中心（查看所有模板 / 导入模板 / 规则管理）和关于。

## 当前重构进度

商业化重构的阶段状态、最近测试结果、已知风险和新会话续作顺序记录在 [HANDOFF.md](HANDOFF.md)。续作前先阅读该文件；当前工作区含未提交改动，不要清理。

## 能力概览

| 模块 | 能力 |
|------|------|
| 工作台 | 文档/校审/问题/优化统计、快捷入口、最近文档跳转校审 |
| 文档处理 | 上传 `.docx`、选择文种、格式检查、A4 预览 |
| 校审中心 | 顶栏汇总与筛选计数、按规则分组、勾选修复后单独下载、暗标扫描与脱敏、打印/导出 PDF、实时排版、AI 结构化建议可勾选应用 |
| Markdown 优化 | 左右分栏 A4 预览、表格、下载 docx、润色/去 AI 味（页内回填） |
| 模板中心 | 查看所有模板 / 导入模板 / 规则管理；卡片预览与下载示例 .docx、从 docx 提取预览后保存、规则导入导出、AI 起草 |

格式检查、docx 修复、暗标、Markdown 转换与模板生成由插件完成。文字润色、去 AI 味、精简、公文化、深度分析与模板起草使用**已登录太极账号**的对话能力，按模型与用量经太极网关计费；积分与余额在桌面太极账号面板查看。结果直接回填页面，不依赖会话草稿。

## 与官方桌面版的对齐

已对齐：校审中心双栏（问题分组 + AI 面板）、GB/T 9704 公共检查规则（`CHK-C*`）与对应修复、可执行文种规则（结语、函的称谓、请示单一主送、决定/通告/命令/公告标题加粗、桌签字号、技术方案正文字号）、全文清洗（空格、空行、标点、标题序号、残留 Markdown）、语义校验、AI 分析结果可写回正文并刷新校审状态、校审页进入实时排版。已有 docx 在勾选页码后会写入页脚页码域；缺少页码会报出。规则 ID 差集见 [docs/rule-id-diff.md](docs/rule-id-diff.md)。

仍不对齐（平台边界）：`.doc` / `.wps` 转换、LibreOffice PDF、多厂商 AI 设置页、Office 插件、`.dotx`、企业标准包。缩进、行距和加粗在字段没读到时仍跳过，避免把「没读到」当成违规。官方内容项（一文一事、依据是否充分等）不做正则。证据矩阵生成器未移植，用规则 ID 对账代替。

## 边界说明（相对原桌面版）

- 仅接收 `.docx`；`.doc` / `.wps` 请先另存为 docx（不内嵌转换器）。
- PDF 通过浏览器「打印 → 另存为 PDF」，不依赖 LibreOffice。
- 不提供 Office/WPS 插件桥、局域网网页访问、多厂商 AI 设置页。
- 模板以规则 YAML + 示例 docx 为主，不打包重型 `.dotx`。
- 包体目标 ≤ 8 MiB。

## 开发

```bash
npm install
npm test
npm run build:client
```

发布前用 `npm pack --dry-run` 确认包内包含 `cordis.patch.yml`、`dsh/`、`lib/`、`rules/` 和 `templates/`，且不超过 8 MiB。

## 太极-dsh 市场上架

本插件是太极-dsh 私有插件，**不要**向 `awesome-dsh-plugin` 提 PR。

1. `npm publish` 发布包（当前最新 `0.2.1`）
2. 在 `taichi-gateway` 的 `dsh-plugins.json` 登记条目（`npm` / `install` 指向包名）
3. 网关用 `DSH_PLUGIN_CATALOG_PRIVATE_KEY` 签发 `GET /dsh/plugins.json`
4. 太极-dsh 构建注入 `TAICHI_PRIVATE_CATALOG_URL=https://taichi-gateway.moshangwangluo.com/dsh/plugins.json`（`taichi-dshmarket` 已默认该地址）
