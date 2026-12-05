window.__ModuleLoader__.load({
	id: "taichi-dsh-official-doc",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		// \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __exportAll = (all, flags) => {
			let target = Object.setPrototypeOf({}, null);
			for (var name in all) __defProp(target, name, {
				get: all[name],
				enumerable: true
			});
			if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
			return flags & 2 ? target : Object.preventExtensions(target);
		};
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		var __toCommonJS = (mod) => __hasOwnProp.call(mod, "module.exports") ? mod["module.exports"] : __copyProps(__defProp({}, "__esModule", { value: true }), mod);
		let react = require("react");
		let react_dom = require("react-dom");
		react = __toESM(react);
		// src/client/copy.js
		const NS = "taichi-dsh-official-doc";
		const STYLE_ID = "taichi-dsh-official-doc";
		const navGroups = [
			{
				label: "navCore",
				items: [
					"workspace",
					"process",
					"markdown"
				]
			},
			{
				label: "navAssist",
				items: ["review", {
					id: "templates",
					children: [
						"templates",
						"templates-import",
						"rules"
					]
				}]
			},
			{
				label: "navSystem",
				items: ["about"]
			}
		];
		const entries = [
			[
				"name",
				"公文",
				"Official document"
			],
			[
				"workspace",
				"工作台",
				"Workspace"
			],
			[
				"process",
				"文档处理",
				"Documents"
			],
			[
				"markdown",
				"Markdown优化",
				"Markdown"
			],
			[
				"review",
				"校审中心",
				"Review"
			],
			[
				"templates",
				"模板中心",
				"Templates"
			],
			[
				"templatesBrowse",
				"查看所有模板",
				"All templates"
			],
			[
				"templates-import",
				"导入模板",
				"Import template"
			],
			[
				"rules",
				"规则管理",
				"Rules"
			],
			[
				"templates-rules",
				"编辑规则",
				"Edit rules"
			],
			[
				"arrange",
				"A4编排精修",
				"A4 layout"
			],
			[
				"about",
				"关于",
				"About"
			],
			[
				"navCore",
				"核心",
				"Core"
			],
			[
				"navAssist",
				"辅助",
				"Assist"
			],
			[
				"navSystem",
				"系统",
				"System"
			],
			[
				"navCollapse",
				"折叠",
				"Collapse"
			],
			[
				"navExpand",
				"展开",
				"Expand"
			],
			[
				"statusUploaded",
				"已上传",
				"Uploaded"
			],
			[
				"statusChecked",
				"已校审",
				"Checked"
			],
			[
				"statusOptimized",
				"已优化",
				"Optimized"
			],
			[
				"statusFailed",
				"处理失败",
				"Failed"
			],
			[
				"loadingReview",
				"正在加载校审结果",
				"Loading review"
			],
			[
				"processing",
				"正在处理",
				"Working"
			],
			[
				"requestFailed",
				"请求失败",
				"Request failed"
			],
			[
				"savedOk",
				"已保存",
				"Saved"
			],
			[
				"downloadedOk",
				"已开始下载",
				"Download started"
			],
			[
				"createdOk",
				"模板已创建",
				"Template created"
			],
			[
				"deletedOk",
				"已删除",
				"Deleted"
			],
			[
				"importedOk",
				"规则已导入",
				"Rules imported"
			],
			[
				"extractedOk",
				"格式已提取",
				"Format extracted"
			],
			[
				"fixedOk",
				"已应用修复",
				"Fixes applied"
			],
			[
				"previewReady",
				"预览已生成",
				"Preview ready"
			],
			[
				"analyzedOk",
				"分析完成",
				"Analysis complete"
			],
			[
				"polishedOk",
				"文案已更新",
				"Text updated"
			],
			[
				"darkScanOk",
				"暗标扫描完成",
				"Dark-bid scan complete"
			],
			[
				"darkRedactOk",
				"已脱敏并开始下载",
				"Redacted download started"
			],
			[
				"unnamed",
				"未命名",
				"Untitled"
			],
			[
				"issueMeta",
				"{type} · {n} 个问题",
				"{type} · {n} issues"
			],
			[
				"issueMetaBare",
				"{n} 个问题",
				"{n} issues"
			],
			[
				"workspaceTitle",
				"公文智能校审工作台",
				"Official document workspace"
			],
			[
				"overview",
				"数据概览",
				"Overview"
			],
			[
				"statDocs",
				"文档总数",
				"Documents"
			],
			[
				"statChecks",
				"校审次数",
				"Checks"
			],
			[
				"statIssues",
				"发现问题",
				"Issues found"
			],
			[
				"statOptimized",
				"优化完成",
				"Optimized"
			],
			[
				"quickActions",
				"快速操作",
				"Quick actions"
			],
			[
				"actionUpload",
				"上传公文",
				"Upload a document"
			],
			[
				"actionUploadHint",
				"支持 .docx（.doc / .wps 请先另存）",
				"DOCX only (.doc / .wps must be resaved)"
			],
			[
				"actionTemplates",
				"选择模板",
				"Choose a template"
			],
			[
				"actionTemplatesHint",
				"浏览模板，一键套用版式",
				"Browse templates and apply a layout"
			],
			[
				"actionReview",
				"校审中心",
				"Review center"
			],
			[
				"actionReviewHint",
				"查看问题与修复结果",
				"See issues and fixes"
			],
			[
				"recentDocs",
				"最近文档",
				"Recent documents"
			],
			[
				"viewAll",
				"查看全部",
				"View all"
			],
			[
				"emptyDocs",
				"还没有处理过的文档",
				"No documents yet"
			],
			[
				"goUpload",
				"去上传",
				"Upload"
			],
			[
				"processTitle",
				"文档处理",
				"Documents"
			],
			[
				"uploadDoc",
				"上传文档",
				"Upload"
			],
			[
				"dropTitle",
				"拖拽文件到此处",
				"Drop a file here"
			],
			[
				"dropHint",
				"或点击选择 Word 文档",
				"or click to choose a Word file"
			],
			[
				"dropMeta",
				"支持 .docx（.doc / .wps 请先另存）；不超过 8 MiB",
				"DOCX only (.doc / .wps must be resaved). Keep files under 8 MiB."
			],
			[
				"chooseFile",
				"选择文档",
				"Choose a document"
			],
			[
				"dropAria",
				"拖拽或选择 Word 文档",
				"Drop or choose a Word document"
			],
			[
				"reselect",
				"重新选择",
				"Choose again"
			],
			[
				"startCheck",
				"开始检查",
				"Start check"
			],
			[
				"uploading",
				"上传中…",
				"Uploading…"
			],
			[
				"checking",
				"检查中…",
				"Checking…"
			],
			[
				"checkDone",
				"格式检查完成",
				"Format check complete"
			],
			[
				"viewResult",
				"查看检查结果",
				"View results"
			],
			[
				"saveAsDocx",
				"请先另存为 .docx 后再上传",
				"Save as .docx before uploading"
			],
			[
				"checkFailed",
				"检查失败，请重试或更换文档。",
				"Check failed. Retry or choose another file."
			],
			[
				"docType",
				"文档类型",
				"Document type"
			],
			[
				"typeSearch",
				"输入搜索或点击选择文档类型",
				"Search or choose a document type"
			],
			[
				"typeEmpty",
				"无匹配文档类型",
				"No matching type"
			],
			[
				"chooseType",
				"选择文种",
				"Document type"
			],
			[
				"reviewTitle",
				"校审中心",
				"Review"
			],
			[
				"reviewEmpty",
				"请先在「文档处理」上传并检查，或从工作台打开最近文档。",
				"Upload and check a document first, or open a recent file from the workspace."
			],
			[
				"filterAll",
				"全部 ({n})",
				"All ({n})"
			],
			[
				"filterP0",
				"P0 严重 ({n})",
				"P0 Critical ({n})"
			],
			[
				"filterP1",
				"P1 瑕疵 ({n})",
				"P1 Minor ({n})"
			],
			[
				"filterP2",
				"P2 建议 ({n})",
				"P2 Suggestion ({n})"
			],
			[
				"filterLabel",
				"问题筛选",
				"Filter issues"
			],
			[
				"applySelected",
				"应用选中",
				"Apply selected"
			],
			[
				"applySelectedCount",
				"应用选中 ({n})",
				"Apply selected ({n})"
			],
			[
				"fixAll",
				"一键修复",
				"Fix all"
			],
			[
				"fixResult",
				"已消除 {cleared} 类，仍剩 {remaining} 个问题",
				"Cleared {cleared} groups, {remaining} issues left"
			],
			[
				"fixResultUnfixed",
				"已消除 {cleared} 类，仍剩 {remaining} 个问题；{unfixed} 类无法自动修复",
				"Cleared {cleared} groups, {remaining} issues left; {unfixed} cannot be auto-fixed"
			],
			[
				"hintOnly",
				"仅提示",
				"Hint only"
			],
			[
				"downloadFixed",
				"下载优化文档",
				"Download fixed file"
			],
			[
				"printPdf",
				"打印/导出 PDF",
				"Print / PDF"
			],
			[
				"previewA4",
				"A4 预览",
				"A4 preview"
			],
			[
				"liveLayout",
				"实时排版",
				"Live layout"
			],
			[
				"darkScan",
				"暗标扫描",
				"Dark-bid scan"
			],
			[
				"more",
				"更多",
				"More"
			],
			[
				"selectAll",
				"全选",
				"Select all"
			],
			[
				"clearSelection",
				"取消全选",
				"Clear selection"
			],
			[
				"darkTitle",
				"暗标合规扫描：{n} 项",
				"Dark-bid scan: {n}"
			],
			[
				"darkClose",
				"关闭",
				"Close"
			],
			[
				"darkClean",
				"未发现身份信息泄露",
				"No identity leaks found"
			],
			[
				"darkHit",
				"{type}：{excerpt} → {mask}",
				"{type}: {excerpt} → {mask}"
			],
			[
				"darkRedact",
				"脱敏并下载",
				"Redact and download"
			],
			[
				"noMatch",
				"无匹配问题",
				"No matching issues"
			],
			[
				"clause",
				"条款 {ref}",
				"Clause {ref}"
			],
			[
				"places",
				"{n} 处",
				"{n} places"
			],
			[
				"expandDetails",
				"展开 {n} 处详情",
				"Show {n} details"
			],
			[
				"collapseDetails",
				"收起详情",
				"Hide details"
			],
			[
				"originalQuote",
				"“{text}”",
				"“{text}”"
			],
			[
				"aiStatus",
				"AI 配置状态",
				"AI status"
			],
			[
				"aiModel",
				"对话模型",
				"Chat model"
			],
			[
				"aiSelectModel",
				"请选择模型",
				"Select a model"
			],
			[
				"aiModelsLoading",
				"加载模型…",
				"Loading models…"
			],
			[
				"aiModelsUnavailable",
				"暂无可用模型",
				"No models available"
			],
			[
				"aiEffortDefault",
				"默认推理强度",
				"Default effort"
			],
			[
				"aiEffort_off",
				"关闭",
				"Off"
			],
			[
				"aiEffort_low",
				"低",
				"Low"
			],
			[
				"aiEffort_medium",
				"中",
				"Medium"
			],
			[
				"aiEffort_high",
				"高",
				"High"
			],
			[
				"aiTitle",
				"AI 智能分析",
				"AI analysis"
			],
			[
				"startAnalyze",
				"开始分析",
				"Analyze"
			],
			[
				"analyzing",
				"分析中…",
				"Analyzing…"
			],
			[
				"analyzingHint",
				"正在通读正文，通常需要数十秒",
				"Reading the document; this may take a while."
			],
			[
				"aiFailedTitle",
				"分析失败",
				"Analysis failed"
			],
			[
				"aiFailed",
				"分析失败",
				"Analysis failed"
			],
			[
				"aiEmptyResult",
				"模型没有返回可用内容",
				"The model returned nothing usable"
			],
			[
				"aiFound",
				"AI 发现 {n} 个问题",
				"AI found {n} issues"
			],
			[
				"aiClean",
				"未发现可应用的语义问题",
				"No actionable semantic issues"
			],
			[
				"aiSummary",
				"总体评价",
				"Summary"
			],
			[
				"aiReport",
				"AI 分析报告",
				"AI report"
			],
			[
				"aiEmpty",
				"点击「开始分析」通读正文，发现规则引擎无法识别的问题",
				"Run analysis to read the body and find issues the rules miss."
			],
			[
				"aiItem",
				"#{n} {type} {severity}",
				"#{n} {type} {severity}"
			],
			[
				"aiRetry",
				"重新分析",
				"Analyze again"
			],
			[
				"markdownTitle",
				"Markdown 公文优化",
				"Markdown drafting"
			],
			[
				"zoomGroup",
				"预览缩放",
				"Preview zoom"
			],
			[
				"zoomOut",
				"缩小",
				"Zoom out"
			],
			[
				"zoomIn",
				"放大",
				"Zoom in"
			],
			[
				"fitWidth",
				"适应宽度",
				"Fit width"
			],
			[
				"fit",
				"适应",
				"Fit"
			],
			[
				"downloadDocx",
				"下载.docx",
				"Download .docx"
			],
			[
				"sendArrange",
				"发送到A4编排精修",
				"Send to A4 layout"
			],
			[
				"pasteMarkdown",
				"粘贴 Markdown 内容",
				"Markdown"
			],
			[
				"markdownPlaceholder",
				"在此粘贴或编写 Markdown 公文…",
				"Paste or write Markdown here…"
			],
			[
				"polish",
				"AI 润色",
				"Polish"
			],
			[
				"deai",
				"去 AI 味",
				"De-AI"
			],
			[
				"concise",
				"精简",
				"Concise"
			],
			[
				"formal",
				"公文化",
				"Formal"
			],
			[
				"previewing",
				"预览中…",
				"Previewing…"
			],
			[
				"generatePreview",
				"生成预览",
				"Generate preview"
			],
			[
				"syntaxTitle",
				"语法说明",
				"Syntax"
			],
			[
				"syntaxHelp",
				"支持 # 标题、## 层次、**加粗**、列表、- 项、以及 | 表格 |。",
				"Supports # headings, ## levels, **bold**, lists, and | tables |."
			],
			[
				"previewGenerating",
				"正在生成预览…",
				"Generating preview…"
			],
			[
				"previewEmpty",
				"尚未生成预览",
				"No preview yet"
			],
			[
				"previewEmptyHint",
				"输入 Markdown 后将自动同步 A4 预览",
				"A4 preview updates as you type."
			],
			[
				"previewBlank",
				"暂无预览，请先生成或检查文档。",
				"Nothing to preview yet."
			],
			[
				"previewTitle",
				"A4 预览",
				"A4 preview"
			],
			[
				"close",
				"关闭",
				"Close"
			],
			[
				"signerLabel",
				"签发人",
				"Signer"
			],
			[
				"stampAlt",
				"印章",
				"Seal"
			],
			[
				"stampSlot",
				"印章位置",
				"Seal position"
			],
			[
				"arrangeTitle",
				"A4 编排精修",
				"A4 layout"
			],
			[
				"arrangeEmpty",
				"暂无编排内容",
				"Nothing to arrange yet"
			],
			[
				"arrangeEmptyHint",
				"请从模板中心点「实时排版」，或先在 Markdown 优化编辑预览后再进入。",
				"Open Live layout from Templates, or edit a Markdown draft first."
			],
			[
				"goTemplates",
				"去模板中心",
				"Templates"
			],
			[
				"backMarkdown",
				"返回 Markdown",
				"Back to Markdown"
			],
			[
				"formatTab",
				"格式设置",
				"Format"
			],
			[
				"contentTab",
				"内容段落",
				"Paragraphs"
			],
			[
				"paneTabs",
				"编排面板",
				"Layout panels"
			],
			[
				"addBody",
				"添加正文",
				"Add body"
			],
			[
				"addHeading",
				"添加一级标题",
				"Add heading"
			],
			[
				"undo",
				"撤销",
				"Undo"
			],
			[
				"redo",
				"重做",
				"Redo"
			],
			[
				"bold",
				"加粗",
				"Bold"
			],
			[
				"unbold",
				"取消加粗",
				"Remove bold"
			],
			[
				"delete",
				"删除",
				"Delete"
			],
			[
				"tableLabel",
				"表格 {n}",
				"Table {n}"
			],
			[
				"roleAria",
				"{label}角色",
				"{label} role"
			],
			[
				"redLineHint",
				"红色反线（版头分隔）",
				"Red rule (header divider)"
			],
			[
				"footerLineHint",
				"版记分隔线",
				"Footer rule"
			],
			[
				"tableHint",
				"（表格）",
				"(Table)"
			],
			[
				"newParagraph",
				"新建段落。",
				"New paragraph."
			],
			[
				"paraIndex",
				"#{n}",
				"#{n}"
			],
			[
				"dragReorder",
				"拖动调整顺序",
				"Drag to reorder"
			],
			[
				"formatTitle",
				"格式设置",
				"Format"
			],
			[
				"margins",
				"页边距 (cm)",
				"Margins (cm)"
			],
			[
				"marginTop",
				"上",
				"Top"
			],
			[
				"marginBottom",
				"下",
				"Bottom"
			],
			[
				"marginLeft",
				"左",
				"Left"
			],
			[
				"marginRight",
				"右",
				"Right"
			],
			[
				"docTitle",
				"公文标题",
				"Title"
			],
			[
				"font",
				"字体",
				"Font"
			],
			[
				"fontSize",
				"字号",
				"Size"
			],
			[
				"body",
				"正文",
				"Body"
			],
			[
				"lineSpacing",
				"行距",
				"Leading"
			],
			[
				"indent",
				"缩进",
				"Indent"
			],
			[
				"pageNumber",
				"页码",
				"Page numbers"
			],
			[
				"showPageNumber",
				"显示页码",
				"Show page numbers"
			],
			[
				"style",
				"样式",
				"Style"
			],
			[
				"pageCenter",
				"居中（单面）",
				"Centered (single side)"
			],
			[
				"pageGb",
				"单右双左（国标）",
				"Right/left (GB)"
			],
			[
				"advancedHide",
				"收起高级设置",
				"Hide advanced"
			],
			[
				"advancedShow",
				"展开高级设置",
				"Show advanced"
			],
			[
				"headerBlock",
				"版头",
				"Header"
			],
			[
				"headerOn",
				"启用版头",
				"Enable header"
			],
			[
				"orgName",
				"发文机关",
				"Issuing office"
			],
			[
				"orgPh",
				"××××××文件",
				"Document of …"
			],
			[
				"docNumber",
				"发文字号",
				"Document number"
			],
			[
				"numberPh",
				"×××发〔2026〕×号",
				"No. …"
			],
			[
				"signer",
				"签发人",
				"Signer"
			],
			[
				"signerPh",
				"仅上行文",
				"Upward documents only"
			],
			[
				"footerBlock",
				"版记",
				"Footer"
			],
			[
				"footerOn",
				"启用版记",
				"Enable footer"
			],
			[
				"cc",
				"抄送",
				"Copy to"
			],
			[
				"ccPh",
				"XX局，XX办",
				"Offices"
			],
			[
				"printer",
				"印发机关",
				"Printing office"
			],
			[
				"printDate",
				"印发日期",
				"Print date"
			],
			[
				"printDatePh",
				"2026年1月1日",
				"1 Jan 2026"
			],
			[
				"special",
				"特殊选项",
				"Special"
			],
			[
				"firstBold",
				"正文首句加粗",
				"Bold first sentence"
			],
			[
				"h3Bold",
				"三级标题加粗",
				"Bold level-3 headings"
			],
			[
				"stamp",
				"加盖印章",
				"Apply seal"
			],
			[
				"stampPng",
				"印章 PNG",
				"Seal PNG"
			],
			[
				"remove",
				"移除",
				"Remove"
			],
			[
				"stampPage",
				"盖章页",
				"Seal page"
			],
			[
				"stampPageSuffix",
				"0=末页",
				"0 = last"
			],
			[
				"resetDefault",
				"恢复默认（GB/T 9704）",
				"Reset (GB/T 9704)"
			],
			[
				"role_title",
				"标题",
				"Title"
			],
			[
				"role_recipient",
				"主送",
				"Recipient"
			],
			[
				"role_body",
				"正文",
				"Body"
			],
			[
				"role_heading1",
				"一级标题",
				"Heading 1"
			],
			[
				"role_heading2",
				"二级标题",
				"Heading 2"
			],
			[
				"role_heading3",
				"三级标题",
				"Heading 3"
			],
			[
				"role_heading4",
				"四级标题",
				"Heading 4"
			],
			[
				"role_signature",
				"署名",
				"Signature"
			],
			[
				"role_date",
				"成文日期",
				"Date"
			],
			[
				"role_header_org",
				"发文机关",
				"Issuing office"
			],
			[
				"role_header_number",
				"发文字号",
				"Document number"
			],
			[
				"role_red_line",
				"红色分隔线",
				"Red rule"
			],
			[
				"role_footer_line",
				"版记线",
				"Footer rule"
			],
			[
				"role_footer_info",
				"印发信息",
				"Print info"
			],
			[
				"role_cc",
				"抄送",
				"Copy to"
			],
			[
				"role_attachment",
				"附件",
				"Attachment"
			],
			[
				"role_documentNumber",
				"发文字号",
				"Document number"
			],
			[
				"role_issuer",
				"签发人",
				"Signer"
			],
			[
				"role_colophon",
				"版记",
				"Colophon"
			],
			[
				"role_paragraph",
				"段落",
				"Paragraph"
			],
			[
				"templatesTitle",
				"模板中心",
				"Templates"
			],
			[
				"importTemplate",
				"导入模板",
				"Import"
			],
			[
				"createTemplate",
				"新增模板",
				"New template"
			],
			[
				"catLabel",
				"模板分类",
				"Categories"
			],
			[
				"catAll",
				"全部",
				"All"
			],
			[
				"catGov",
				"政府机关",
				"Government"
			],
			[
				"catCommon",
				"其他常用",
				"Common"
			],
			[
				"catCustom",
				"自定义",
				"Custom"
			],
			[
				"catCount",
				"{label} ({n})",
				"{label} ({n})"
			],
			[
				"configured",
				"已配置",
				"Ready"
			],
			[
				"incomplete",
				"待完善",
				"Incomplete"
			],
			[
				"viewDetail",
				"查看详情",
				"Details"
			],
			[
				"downloadTemplate",
				"下载模板",
				"Download"
			],
			[
				"editRules",
				"编辑规则",
				"Edit rules"
			],
			[
				"aiDraft",
				"AI 起草",
				"AI draft"
			],
			[
				"drafting",
				"正在起草…",
				"Drafting…"
			],
			[
				"draftingHint",
				"正在按模板生成完整公文，通常需要数十秒",
				"Generating a full draft from the template; this may take a while."
			],
			[
				"delete",
				"删除",
				"Delete"
			],
			[
				"emptyCategory",
				"暂无该分类的模板",
				"No templates in this category"
			],
			[
				"createStep1",
				"新增模板",
				"New template"
			],
			[
				"createStep1Hint",
				"填写模板基本信息",
				"Basic information"
			],
			[
				"createStep2",
				"配置检查规则",
				"Check rules"
			],
			[
				"createStep2Hint",
				"为模板「{name}」添加检查规则",
				"Rules for “{name}”"
			],
			[
				"fieldName",
				"模板名称",
				"Template name"
			],
			[
				"fieldNamePh",
				"例如：工作方案",
				"e.g. Work plan"
			],
			[
				"fieldTypeId",
				"文档类型（英文标识）",
				"Type id"
			],
			[
				"fieldTypePh",
				"例如：work_plan",
				"e.g. work_plan"
			],
			[
				"fieldDesc",
				"描述",
				"Description"
			],
			[
				"fieldDescPh",
				"简要描述模板用途",
				"What this template is for"
			],
			[
				"fieldIcon",
				"图标",
				"Icon"
			],
			[
				"customRules",
				"自定义检查规则（推荐）",
				"Custom check rules (recommended)"
			],
			[
				"cancel",
				"取消",
				"Cancel"
			],
			[
				"nextRules",
				"下一步：配置规则",
				"Next: rules"
			],
			[
				"creating",
				"创建中...",
				"Creating..."
			],
			[
				"createDone",
				"完成创建",
				"Create"
			],
			[
				"required",
				"必填",
				"Required"
			],
			[
				"ruleN",
				"规则 {n}",
				"Rule {n}"
			],
			[
				"ruleName",
				"规则名称",
				"Rule name"
			],
			[
				"severity",
				"严重程度",
				"Severity"
			],
			[
				"field",
				"检查字段",
				"Field"
			],
			[
				"expected",
				"期望值",
				"Expected"
			],
			[
				"message",
				"提示信息",
				"Message"
			],
			[
				"sevP0",
				"P0 - 必须修复",
				"P0 — must fix"
			],
			[
				"sevP1",
				"P1 - 建议修复",
				"P1 — should fix"
			],
			[
				"sevP2",
				"P2 - 可选修复",
				"P2 — optional"
			],
			[
				"newRule",
				"新规则",
				"New rule"
			],
			[
				"addRule",
				"添加规则",
				"Add rule"
			],
			[
				"prevStep",
				"上一步",
				"Back"
			],
			[
				"field_title_font",
				"标题字体",
				"Title font"
			],
			[
				"field_title_size",
				"标题字号",
				"Title size"
			],
			[
				"field_title_align",
				"标题对齐",
				"Title alignment"
			],
			[
				"field_body_font",
				"正文字体",
				"Body font"
			],
			[
				"field_body_size",
				"正文字号",
				"Body size"
			],
			[
				"field_body_indent",
				"正文首行缩进",
				"First-line indent"
			],
			[
				"field_body_line",
				"正文行距",
				"Body leading"
			],
			[
				"field_signature_font",
				"落款字体",
				"Signature font"
			],
			[
				"field_margin_top",
				"上边距",
				"Top margin"
			],
			[
				"field_margin_bottom",
				"下边距",
				"Bottom margin"
			],
			[
				"field_margin_left",
				"左边距",
				"Left margin"
			],
			[
				"field_margin_right",
				"右边距",
				"Right margin"
			],
			[
				"importTitle",
				"导入模板",
				"Import template"
			],
			[
				"extractDrop",
				"点击或拖拽上传已排版文档",
				"Click or drop a laid-out document"
			],
			[
				"extractDropHint",
				"仅支持 .docx",
				".docx only"
			],
			[
				"extractAria",
				"提取格式的文档",
				"Document to extract"
			],
			[
				"extractAction",
				"提取格式信息",
				"Extract format"
			],
			[
				"extracted",
				"提取到的格式信息",
				"Extracted format"
			],
			[
				"rulesCount",
				"{check} 条检查 / {fix} 条修复",
				"{check} checks / {fix} fixes"
			],
			[
				"segmentCount",
				"{n} 段",
				"{n} paragraphs"
			],
			[
				"yamlDetails",
				"查看生成的 YAML 规则",
				"Generated YAML"
			],
			[
				"saveCustom",
				"保存为自定义规则",
				"Save as a custom rule"
			],
			[
				"saveRules",
				"保存规则",
				"Save rules"
			],
			[
				"templateName",
				"模板名称",
				"Template name"
			],
			[
				"typeId",
				"文档类型标识",
				"Type id"
			],
			[
				"typePlaceholder",
				"如 notice",
				"e.g. notice"
			],
			[
				"extractDesc",
				"从文档提取的{name}格式",
				"Format extracted for {name}"
			],
			[
				"rulesEditTitle",
				"编辑规则：{name}",
				"Edit rules: {name}"
			],
			[
				"back",
				"返回",
				"Back"
			],
			[
				"save",
				"保存",
				"Save"
			],
			[
				"noTemplate",
				"未选择模板",
				"No template selected"
			],
			[
				"loadingRules",
				"加载规则中…",
				"Loading rules…"
			],
			[
				"loadFailed",
				"加载失败",
				"Could not load"
			],
			[
				"templateNameLabel",
				"模板名称",
				"Template name"
			],
			[
				"docTypeLabel",
				"文档类型",
				"Document type"
			],
			[
				"yamlAria",
				"规则 YAML",
				"Rules YAML"
			],
			[
				"rulesTitle",
				"规则管理",
				"Rules"
			],
			[
				"importRules",
				"导入规则",
				"Import rules"
			],
			[
				"sourceLabel",
				"规则来源",
				"Source"
			],
			[
				"sourceAll",
				"全部",
				"All"
			],
			[
				"sourceOfficial",
				"官方",
				"Official"
			],
			[
				"sourceUser",
				"用户",
				"User"
			],
			[
				"loading",
				"加载中…",
				"Loading…"
			],
			[
				"emptyRules",
				"暂无规则文件",
				"No rule files"
			],
			[
				"emptyRulesHint",
				"点击「导入规则」添加 YAML 规则",
				"Import a YAML rule to add one."
			],
			[
				"enabled",
				"启用",
				"Enabled"
			],
			[
				"disabled",
				"禁用",
				"Disabled"
			],
			[
				"keyLabel",
				"KEY: {key}",
				"KEY: {key}"
			],
			[
				"sizeLabel",
				"大小: {size} KB",
				"Size: {size} KB"
			],
			[
				"view",
				"查看",
				"View"
			],
			[
				"export",
				"导出",
				"Export"
			],
			[
				"ruleDetail",
				"规则详情",
				"Rule details"
			],
			[
				"ruleType",
				"类型: {type}",
				"Type: {type}"
			],
			[
				"ruleNameLine",
				"名称: {name}",
				"Name: {name}"
			],
			[
				"checkRules",
				"检查规则 ({n})",
				"Check rules ({n})"
			],
			[
				"fixRules",
				"修复规则 {n} 条",
				"{n} fix rules"
			],
			[
				"importKey",
				"规则 KEY",
				"Rule key"
			],
			[
				"importKeyPh",
				"my_custom_rule",
				"my_custom_rule"
			],
			[
				"yamlContent",
				"YAML 内容",
				"YAML"
			],
			[
				"yamlPlaceholder",
				"name: 自定义\ncheck_rules: []",
				"name: custom\ncheck_rules: []"
			],
			[
				"importAction",
				"导入",
				"Import"
			],
			[
				"aboutTitle",
				"关于",
				"About"
			],
			[
				"aboutDesc",
				"taichi-dsh-official-doc {version}",
				"taichi-dsh-official-doc {version}"
			],
			[
				"aboutBody1",
				"格式检查、修复、暗标、Markdown 与模板在插件内完成。",
				"Format checks, fixes, dark-bid scans, Markdown, and templates stay in this plugin."
			],
			[
				"aboutBody2",
				"文字润色、去 AI 味、深度分析与模板起草使用与主聊天 / Agent 相同的模型目录与默认选择，经宿主对话路由计费；可在校审或 Markdown 页切换模型。积分与余额请在太极账号面板查看。结果直接回填页面，不依赖会话草稿。",
				"Polish, de-AI, analysis, and drafting use the same model catalog and default as main chat / Agent, routed through the host. Switch models on Review or Markdown. Credits live in the Taichi account panel. Results fill this page directly."
			],
			[
				"aboutBody3",
				"PDF 通过浏览器打印另存；不支持 Office 插件桥与 .doc / .wps 内嵌转换（请先另存为 .docx）。",
				"Save PDF via the browser print dialog. Office bridges and .doc / .wps conversion are not supported — resave as .docx."
			],
			[
				"aboutRules",
				"内置规则文种 {n} 个。",
				"{n} built-in rule types."
			],
			[
				"aboutTemplates",
				"模板中心含查看所有模板、导入模板与规则管理；模板下载为示例 .docx，不打包 .dotx。",
				"Templates include browsing, import, and rules. Downloads are sample .docx files, not .dotx."
			]
		];
		const copy = {
			zh: Object.fromEntries(entries.map(([key, zh]) => [key, zh])),
			en: Object.fromEntries(entries.map(([key, , en]) => [key, en]))
		};
		// src/client/styles.js
		const CSS$1 = `
[data-taichi-official-doc]{
  --tod-pad-x:clamp(24px,3vw,32px);
  --tod-pad-y:20px;
  --tod-pad-bottom:40px;
  --tod-section-gap:20px;
  --tod-card-gap:12px;
  --tod-field-gap:6px;
  --tod-action-gap:8px;
  box-sizing:border-box;display:flex;flex-direction:column;gap:0;width:100%;height:100%;min-height:0;padding:0;overflow:hidden;
  color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);font-size:13px;line-height:20px
}
[data-taichi-official-doc] *,[data-taichi-official-doc] *::before,[data-taichi-official-doc] *::after{box-sizing:border-box}
[data-taichi-official-doc] .tod-page{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;gap:0}
[data-taichi-official-doc] .tod-page-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;flex:none;padding:var(--tod-pad-y) var(--tod-pad-x) 0}
[data-taichi-official-doc] .tod-page-titles{display:flex;flex-direction:column;gap:8px;min-width:0;flex:1}
[data-taichi-official-doc] .tod-page-actions,[data-taichi-official-doc] .tod-actions{display:flex;flex-wrap:nowrap;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-page-actions>*{display:inline-flex;align-items:center;flex:none;height:32px}
[data-taichi-official-doc] .tod-icon-btn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px}
[data-taichi-official-doc] .tod-icon-btn>button,[data-taichi-official-doc] .tod-icon-btn button{box-sizing:border-box;width:32px;height:32px;min-width:32px;min-height:32px;padding:0!important;justify-content:center}
[data-taichi-official-doc] .tod-zoom-group,[data-tod-a4-zoom-wrap] .tod-zoom-group,.tod-zoom-group{display:inline-flex;align-items:center;gap:4px;flex:none;height:32px}
[data-taichi-official-doc] .tod-zoom-fit,[data-tod-a4-zoom],.tod-zoom-fit{display:inline-flex;align-items:center;justify-content:center;min-width:3.5em;height:32px;padding:0 8px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:20px}
.tod-icon-btn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px}
.tod-icon-btn>button,.tod-icon-btn button{box-sizing:border-box;width:32px;height:32px;min-width:32px;min-height:32px;padding:0!important;justify-content:center}
[data-taichi-official-doc] .tod-page-head h1,[data-taichi-official-doc] h1{margin:0;font-size:16px;line-height:24px;font-weight:500}
[data-taichi-official-doc] p{margin:0;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:var(--tod-action-gap);flex:none;padding:16px var(--tod-pad-x) 0}
[data-taichi-official-doc] .tod-filters{display:flex;flex-wrap:wrap;align-items:center;gap:var(--tod-action-gap);min-width:0}
[data-taichi-official-doc] .tod-page-body{display:flex;flex-direction:column;gap:var(--tod-section-gap);flex:1;min-height:0;overflow:auto;padding:16px var(--tod-pad-x) var(--tod-pad-bottom)}
[data-taichi-official-doc] .tod-page-fill .tod-page-body{overflow:hidden}
[data-taichi-official-doc] .tod-section{display:flex;flex-direction:column;gap:var(--tod-card-gap);min-width:0}
[data-taichi-official-doc] .tod-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
[data-taichi-official-doc] h2{margin:0;font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:var(--tod-card-gap);align-items:stretch}
[data-taichi-official-doc] .tod-stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--tod-card-gap);align-items:stretch}
[data-taichi-official-doc] .tod-card{border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);padding:14px 16px;background:var(--dsw-alias-bg-layer-1)}
[data-taichi-official-doc] .tod-stat{display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:0;min-height:84px;padding:14px 16px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1)}
[data-taichi-official-doc] .tod-stat span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-taichi-official-doc] .tod-stat strong,[data-taichi-official-doc] .tod-card strong{display:block;font-size:22px;line-height:28px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-actions-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:var(--tod-card-gap)}
[data-taichi-official-doc] button.tod-action-card{appearance:none;display:flex;align-items:flex-start;gap:12px;width:100%;height:auto;min-height:96px;padding:16px 18px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;line-height:20px;text-align:start;white-space:normal;cursor:pointer}
[data-taichi-official-doc] button.tod-action-card:hover{background:var(--dsw-alias-interactive-bg-hover)}
[data-taichi-official-doc] button.tod-action-card:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-taichi-official-doc] button.tod-action-card[data-primary=true]{border-color:var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-action-card svg{flex:none;width:16px;height:16px;margin-top:3px}
[data-taichi-official-doc] .tod-action-copy{display:flex;flex-direction:column;gap:4px;min-width:0}
[data-taichi-official-doc] .tod-action-copy strong{font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-action-copy span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-doc-list{display:flex;flex-direction:column;min-width:0;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1);overflow:hidden}
[data-taichi-official-doc] .tod-doc-row{appearance:none;display:flex;flex-wrap:wrap;align-items:center;gap:12px;width:100%;padding:12px 16px;border:0;border-bottom:1px solid var(--dsw-alias-border-l2);background:transparent;color:inherit;font:inherit;text-align:start;cursor:pointer}
[data-taichi-official-doc] .tod-doc-row:last-child{border-bottom:0}
[data-taichi-official-doc] .tod-doc-row:hover{background:var(--dsw-alias-interactive-bg-hover)}
[data-taichi-official-doc] .tod-doc-row:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
[data-taichi-official-doc] .tod-doc-name{min-width:0;flex:1 1 8em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-doc-meta{flex:none;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;white-space:nowrap}
[data-taichi-official-doc] .tod-badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:var(--dsw-radius-md,10px);border:1px solid var(--dsw-alias-border-l2);font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-source-official{background:color-mix(in srgb,var(--dsw-alias-state-info-primary) 14%,transparent);color:var(--dsw-alias-state-info-primary);border-color:transparent}
[data-taichi-official-doc] .tod-source-user{background:color-mix(in srgb,var(--dsw-alias-state-warning-primary) 14%,transparent);color:var(--dsw-alias-state-warning-primary);border-color:transparent}
[data-taichi-official-doc] .tod-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;max-width:520px;margin:0 auto;padding:48px 24px;text-align:center;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-empty strong{color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-empty-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:8px}
[data-taichi-official-doc] .tod-loading{display:flex;align-items:center;justify-content:center;min-height:160px;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-field{display:flex;flex-direction:column;gap:var(--tod-field-gap);min-width:0;width:100%}
[data-taichi-official-doc] .tod-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500}
[data-taichi-official-doc] .tod-drop{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:168px;padding:32px 24px;border:1px dashed var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);text-align:center;background:var(--dsw-alias-bg-layer-1);cursor:pointer}
[data-taichi-official-doc] .tod-drop:hover,[data-taichi-official-doc] .tod-drop[data-active=true]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-interactive-bg-hover)}
[data-taichi-official-doc] .tod-drop:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-taichi-official-doc] .tod-drop svg{width:28px;height:28px;color:var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-drop-title{margin:0;color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-drop-hint{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
[data-taichi-official-doc] .tod-drop-meta{margin:4px 0 0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-file-input{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
[data-taichi-official-doc] .tod-file-row{display:flex;align-items:center;gap:12px;min-width:0}
[data-taichi-official-doc] .tod-file-row svg{flex:none;width:20px;height:20px;color:var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-file-copy{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
[data-taichi-official-doc] .tod-file-copy strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-file-copy span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-combobox,[data-taichi-official-doc] .tod-combobox-menu{display:block;width:100%;min-width:0}
[data-taichi-official-doc] button.tod-type-trigger{width:100%;justify-content:space-between;min-width:0}
[data-taichi-official-doc] .tod-type-value{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}
[data-taichi-official-doc] .tod-type-empty{display:block;padding:8px 10px;color:var(--dsw-alias-label-tertiary);font-size:12px;text-align:center}
[data-taichi-official-doc] .tod-hint-error{color:var(--dsw-alias-state-error-primary)}
[data-taichi-official-doc] .tod-done-card{display:flex;flex-direction:column;gap:16px;max-width:560px}
[data-taichi-official-doc] .tod-done-head{display:flex;align-items:flex-start;gap:12px;min-width:0}
[data-taichi-official-doc] .tod-done-mark{flex:none;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-label-on-color)}
[data-taichi-official-doc] .tod-done-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
[data-taichi-official-doc] .tod-done-copy strong{font-size:15px;line-height:22px;font-weight:600;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-done-copy span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
[data-taichi-official-doc] .tod-done-actions{display:flex;flex-wrap:wrap;gap:8px}
[data-taichi-official-doc] .tod-tpl-card{display:flex;flex-direction:column;gap:12px;min-height:100%}
[data-taichi-official-doc] .tod-tpl-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
[data-taichi-official-doc] .tod-tpl-mark{flex:none;display:inline-flex;align-items:center;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-tpl-card h2{font-size:15px;line-height:22px}
[data-taichi-official-doc] .tod-tpl-card p{flex:1;font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-tpl-actions{display:flex;flex-wrap:nowrap;align-items:center;gap:8px;margin-top:auto;min-height:32px}
[data-taichi-official-doc] .tod-tpl-primary,[data-taichi-official-doc] .tod-tpl-primary>button,[data-taichi-official-doc] button.tod-tpl-primary{flex:1 1 auto;min-width:0;height:32px;min-height:32px;max-height:32px;padding-top:0;padding-bottom:0}
[data-taichi-official-doc] .tod-tpl-icon-group{display:inline-flex;align-items:center;gap:4px;flex:none;height:32px;margin-left:0}
[data-taichi-official-doc] .tod-rule-meta{display:flex;flex-wrap:wrap;gap:16px 24px}
[data-taichi-official-doc] .tod-rule-meta span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-rule-meta strong{font-size:13px;line-height:20px;font-weight:600}
[data-taichi-official-doc] .tod-format-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:var(--tod-card-gap)}
[data-taichi-official-doc] .tod-format-chip{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base)}
[data-taichi-official-doc] .tod-format-chip strong{font-size:13px;line-height:20px;font-weight:600}
[data-taichi-official-doc] .tod-yaml,.tod-analysis{margin:0;padding:12px 14px;max-height:320px;overflow:auto;border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px;white-space:pre-wrap;word-break:break-word}
[data-taichi-official-doc] .tod-rule-row{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1)}
[data-taichi-official-doc] .tod-cfg-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
[data-taichi-official-doc] .tod-check{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
[data-taichi-official-doc] textarea{width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);padding:8px 10px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;resize:vertical}
[data-taichi-official-doc] textarea:focus-visible,[data-taichi-official-doc] select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-taichi-official-doc] .tod-yaml-edit{width:100%;min-height:360px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:18px}
[data-taichi-official-doc] select{min-height:32px;padding:4px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit}
[data-taichi-official-doc] .tod-about{display:flex;flex-direction:column;gap:12px;max-width:640px}
[data-taichi-official-doc] .tod-about p{line-height:22px}
[data-taichi-official-doc] .tod-split{display:grid;grid-template-columns:minmax(0,0.92fr) minmax(0,1.08fr);gap:20px;min-height:0;flex:1;align-items:stretch}
[data-taichi-official-doc] .tod-md,.tod-arrange{flex:1;min-height:0}
[data-taichi-official-doc] .tod-page-fill .tod-split{grid-template-rows:minmax(0,1fr);min-height:0}
[data-taichi-official-doc] .tod-md-pane,[data-taichi-official-doc] .tod-md-preview{display:flex;flex-direction:column;gap:12px;min-width:0;min-height:0;height:100%;overflow:hidden;align-self:stretch}
[data-taichi-official-doc] .tod-md-editor>.tod-field{display:flex;min-height:0;overflow:hidden}
[data-taichi-official-doc] .tod-md-editor .tod-md-editor-body{flex:1;min-height:0}
[data-taichi-official-doc] .tod-md-editor{display:grid;grid-template-rows:auto minmax(160px,1fr) auto;gap:12px;flex:1;min-height:0;height:100%;overflow:hidden}
[data-taichi-official-doc] .tod-md-editor-body{display:flex;flex-direction:column;gap:8px;min-height:0;overflow:hidden}
[data-taichi-official-doc] .tod-md-toolbar{display:flex;flex-direction:column;gap:10px;flex:none;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l2)}
[data-taichi-official-doc] .tod-md-actions-primary,[data-taichi-official-doc] .tod-md-actions-preview{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-width:0}
[data-taichi-official-doc] .tod-md-help{margin:0;padding:0 2px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-md-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;flex:1 1 auto;min-height:100%;height:100%;padding:48px 24px;text-align:center}
[data-taichi-official-doc] .tod-md-empty strong{color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-md-empty span{max-width:18em;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
[data-taichi-official-doc] .tod-md-pane textarea{display:block;width:100%;min-height:0;height:100%;padding:12px 14px;resize:none;overflow:auto;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;line-height:22px}
[data-taichi-official-doc] .tod-md-pane textarea:focus-visible{outline:none;border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-arrange-list{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;padding-right:2px}
[data-taichi-official-doc] .tod-arrange-segment{display:flex;flex-direction:column;gap:12px;min-width:0}
[data-taichi-official-doc] .tod-arrange-item{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base)}
[data-taichi-official-doc] .tod-arrange-item[data-locked]{background:var(--dsw-alias-bg-layer-1)}
[data-taichi-official-doc] .tod-arrange-item-head{display:flex;align-items:center;justify-content:flex-start;gap:8px}
[data-taichi-official-doc] .tod-arrange-item-index,[data-taichi-official-doc] .tod-arrange-item-label{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-arrange-item-index{margin-left:auto;flex:none}
[data-taichi-official-doc] .tod-arrange-item-label{min-width:0}
[data-taichi-official-doc] .tod-arrange-move{display:flex;align-items:center;gap:2px;flex:none}
[data-taichi-official-doc] .tod-arrange-grip{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:grab}
[data-taichi-official-doc] .tod-arrange-grip:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-arrange-grip:active,[data-taichi-official-doc] .tod-arrange-item[data-dragging] .tod-arrange-grip{cursor:grabbing}
[data-taichi-official-doc] .tod-arrange-grip:focus-visible{outline:none;box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-arrange-item[data-dragging]{opacity:.6}
[data-taichi-official-doc] .tod-arrange-item[data-drop]{border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-arrange-item-tools{display:flex;flex-wrap:wrap;align-items:center;gap:4px;min-width:0}
[data-taichi-official-doc] .tod-dropdown{display:inline-flex;min-width:0;max-width:100%}
[data-taichi-official-doc] button.tod-dropdown-trigger{width:100%;min-width:0;height:28px;justify-content:space-between;gap:6px}
[data-taichi-official-doc] .tod-dropdown-value{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}
[data-taichi-official-doc] .tod-dropdown-role{flex:1 1 7.5em;min-width:7.5em;max-width:12em}
[data-taichi-official-doc] .tod-ai-model{flex:0 1 12em;min-width:10em;max-width:14em}
[data-taichi-official-doc] .tod-ai-model-full,[data-taichi-official-doc] .tod-ai-model.tod-ai-model-full{flex:1;min-width:0;max-width:none;width:100%}
[data-taichi-official-doc] .tod-ai-status-card,[data-taichi-official-doc] .tod-ai-panel-card{display:flex;flex-direction:column;gap:10px}
[data-taichi-official-doc] .tod-review-ai .tod-card>strong,[data-taichi-official-doc] .tod-ai-item strong{display:block;font-size:13px;line-height:20px;font-weight:600;font-variant-numeric:normal}
[data-taichi-official-doc] .tod-ai-model-field{display:flex;flex-direction:column;gap:6px;min-width:0}
[data-taichi-official-doc] .tod-ai-model-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500}
[data-taichi-official-doc] .tod-ai-loading{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:28px 16px;text-align:center;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-ai-loading strong{font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-md-drafting{flex:1;min-height:160px}
[data-taichi-official-doc] .tod-ai-summary{margin:0;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
[data-taichi-official-doc] .tod-ai-analyze-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-arrange-item-tools .tod-icon-btn button[aria-pressed=true]{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-icon-btn-danger button:hover{color:var(--dsw-alias-state-error-primary)}
[data-taichi-official-doc] .tod-arrange-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;flex:none}
[data-taichi-official-doc] .tod-arrange-history{display:inline-flex;align-items:center;gap:4px;margin-left:auto}
[data-taichi-official-doc] .tod-arrange-item textarea{display:block;width:100%;min-height:72px;padding:8px 10px;line-height:20px}
[data-taichi-official-doc] .tod-arrange-item[data-role="title"] textarea,[data-taichi-official-doc] .tod-arrange-item[data-role="header_org"] textarea{min-height:44px;text-align:center}
[data-taichi-official-doc] .tod-cfg{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;padding-right:2px}
[data-taichi-official-doc] .tod-cfg-reset,[data-taichi-official-doc] .tod-cfg-reset button{flex:none;align-self:stretch;box-sizing:border-box;min-height:36px;height:auto;padding:8px 14px;line-height:20px}
[data-taichi-official-doc] .tod-cfg-section{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base)}
[data-taichi-official-doc] .tod-cfg-section h3{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);font-weight:600}
[data-taichi-official-doc] .tod-cfg-field{display:flex;align-items:center;gap:8px;min-width:0}
[data-taichi-official-doc] .tod-cfg-field>span{flex:none;width:4.5em;color:var(--dsw-alias-label-secondary);font-size:12px}
[data-taichi-official-doc] .tod-cfg-field>.tod-dropdown{flex:1;min-width:0;max-width:none}
[data-taichi-official-doc] .tod-cfg-field input,[data-taichi-official-doc] .tod-cfg-field select{flex:1;min-width:0;height:28px;padding:0 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px}
[data-taichi-official-doc] .tod-cfg-field em{flex:none;color:var(--dsw-alias-label-tertiary);font-style:normal;font-size:11px}
[data-taichi-official-doc] .tod-cfg-field-wide{align-items:flex-start}
[data-taichi-official-doc] .tod-cfg-field-wide>span{padding-top:6px}
[data-taichi-official-doc] .tod-cfg-check{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-cfg-stamp{display:flex;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-cfg-stamp img{width:48px;height:48px;object-fit:contain;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-base)}
[data-taichi-official-doc] .tod-review{display:flex;flex-direction:column;gap:16px;min-height:0;flex:1}
[data-taichi-official-doc] .tod-review-split{display:grid;grid-template-columns:minmax(260px,360px) minmax(0,1fr);gap:20px;min-height:0;flex:1}
[data-taichi-official-doc] .tod-review-list,[data-taichi-official-doc] .tod-review-ai{min-height:0;overflow:auto;display:flex;flex-direction:column;gap:12px}
[data-taichi-official-doc] .tod-review-list{border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base);padding:4px 16px}
[data-taichi-official-doc] .tod-issue-group{padding:12px 0;border-bottom:1px solid var(--dsw-alias-border-l2)}
[data-taichi-official-doc] .tod-issue-group:last-child{border-bottom:0}
[data-taichi-official-doc] .tod-issue-main{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-sev{font-size:11px;line-height:16px;padding:0 6px;border-radius:var(--dsw-radius-md,10px);border:1px solid var(--dsw-alias-border-l2)}
[data-taichi-official-doc] .tod-sev-p0{color:var(--dsw-alias-state-error-primary)}
[data-taichi-official-doc] .tod-sev-p1{color:var(--dsw-alias-state-warning-primary)}
[data-taichi-official-doc] .tod-sev-p2{color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-ref,[data-taichi-official-doc] .tod-rule,[data-taichi-official-doc] .tod-count{font-size:11px;color:var(--dsw-alias-label-tertiary)}
[data-taichi-official-doc] .tod-fix{margin:4px 0 0;color:var(--dsw-alias-state-success-primary)}
[data-taichi-official-doc] .tod-reason,[data-taichi-official-doc] .tod-original{margin:4px 0 0;color:var(--dsw-alias-label-secondary);font-size:12px}
[data-taichi-official-doc] .tod-review-row{display:flex;justify-content:space-between;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-ai-actions{display:flex;align-items:center;gap:8px;flex:none}
[data-taichi-official-doc] .tod-issue-hint{opacity:.72}
[data-taichi-official-doc] .tod-ai-item{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--dsw-alias-border-l2)}
[data-taichi-official-doc] .tod-linkish{appearance:none;border:0;padding:0;background:transparent;color:var(--dsw-alias-brand-primary);font:inherit;line-height:22px;cursor:pointer}
[data-taichi-official-doc] .tod-linkish:hover{text-decoration:underline}
[data-taichi-official-doc] .tod-linkish:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-taichi-official-doc] .tod-md-preview>[data-tod-a4-wrap]{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;height:100%;overflow:hidden}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-stage]{position:relative;container-type:inline-size;flex:1 1 auto;min-height:0;height:100%;max-height:none;overflow:auto;scrollbar-gutter:stable;border:0;border-radius:var(--dsw-radius-md,10px);padding:24px 20px;background:var(--dsw-alias-bg-layer-2)}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-scaler][data-fit]{width:100%;height:auto;overflow:visible}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-stack]{width:210mm}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-stack][data-fit]{width:100%;align-items:center}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-page]{box-shadow:0 1px 3px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent),0 4px 16px color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent)}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-page][data-fit]{zoom:max(0.25, min(2, tan(atan2(100cqi, 793.7007874px))));transform:none}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-toolbar]{display:flex;flex:none;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin:0 0 8px;padding:0}
@media (max-width:1100px){
  [data-taichi-official-doc] .tod-split,[data-taichi-official-doc] .tod-review-split{grid-template-columns:1fr}
  [data-taichi-official-doc] .tod-cfg-grid{grid-template-columns:1fr}
  [data-taichi-official-doc] .tod-stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:560px){
  [data-taichi-official-doc] .tod-stats-grid{grid-template-columns:1fr}
  [data-taichi-official-doc] .tod-stat{min-height:72px;padding:12px 14px}
}
[data-tod-sidebar-host]{display:none;box-sizing:border-box;width:100%;min-width:0;min-height:0;padding:8px 6px;overflow:hidden;background:var(--dsw-specific-sidebar-fill,var(--dsw-alias-bg-base))}
[data-tod-nav]{display:flex;flex-direction:column;gap:2px;box-sizing:border-box;width:100%;min-width:0;height:100%;padding:8px 0;overflow:auto;color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px}
html[data-tod-active] [data-slot="sidebar.quickSwitcher"],
html[data-tod-active] [data-slot="sidebar.primaryNavigation"],
html[data-tod-active] [data-dsh-sidebar-new-session],
html[data-tod-active] [data-tod-sidebar-hide]{display:none!important}
html[data-tod-active] [data-tod-sidebar-root] [data-sidebar-scrollport]{grid-template-rows:8px max-content 2px minmax(0,1fr)}
[data-tod-sidebar-region]{position:relative;min-width:0;min-height:0}
[data-tod-sidebar-host]{position:absolute;z-index:20;inset:0;display:none;min-width:0;min-height:0;padding:8px 6px;overflow:hidden;background:var(--dsw-specific-sidebar-fill,var(--dsw-alias-bg-base))}
html[data-tod-active] [data-tod-sidebar-host]{display:flex}
[data-sidebar-collapsed] [data-tod-sidebar-host]{display:none!important}
[data-tod-nav] button{appearance:none;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:7px 10px;border:0;border-radius:var(--dsw-radius-md,10px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;line-height:22px;text-align:start;white-space:nowrap;cursor:pointer;user-select:none}
[data-tod-nav] button:hover,[data-tod-nav] button[aria-current=page]{background:var(--dsw-alias-interactive-bg-hover)}
[data-tod-nav] button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-tod-nav] svg{flex:none;width:16px;height:16px}
[data-tod-nav] span{min-width:0;overflow:hidden;text-overflow:ellipsis}
[data-tod-nav][data-wide=false] button{justify-content:center;width:36px;padding:7px 0}
[data-tod-nav][data-wide=false] span{display:none}
[data-tod-nav] .tod-nav-group{display:flex;flex-direction:column;gap:2px}
[data-tod-nav] .tod-nav-parent{display:flex;align-items:center;gap:2px;width:100%}
[data-tod-nav] .tod-nav-parent>button[data-tod-nav-main]{flex:1;min-width:0}
[data-tod-nav] .tod-nav-toggle{appearance:none;flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;min-height:36px;padding:0;border:0;border-radius:var(--dsw-radius-md,10px);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
[data-tod-nav] .tod-nav-toggle:hover{background:var(--dsw-alias-interactive-bg-hover)}
[data-tod-nav] .tod-nav-children{display:flex;flex-direction:column;gap:2px;margin:2px 0 4px 24px}
[data-tod-nav] .tod-nav-children button{min-height:32px;padding:5px 8px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
[data-tod-nav] .tod-nav-children button[aria-current=page]{color:var(--dsw-alias-label-primary);font-weight:600}
[data-tod-nav] .tod-nav-label{margin:14px 10px 4px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
[data-tod-a4-wrap]{display:flex;flex-direction:column;gap:8px;min-width:0}
[data-tod-a4-toolbar]{display:flex;flex:none;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end;margin:0 0 8px;padding:0}
[data-tod-a4-stage]{overflow:auto;scrollbar-gutter:stable;padding:16px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);max-height:70vh}
[data-tod-a4-scaler]{position:relative;margin:0 auto;overflow:hidden}
[data-tod-a4-measure]{position:absolute;left:-10000px;top:0;width:210mm;padding:37mm 26mm 35mm 28mm;visibility:hidden;pointer-events:none;box-sizing:border-box;font-family:仿宋,FangSong,STFangsong,serif;font-size:16pt;line-height:28pt}
[data-tod-a4-stack]{display:flex;flex-direction:column;gap:24px;align-items:center;width:210mm}
[data-tod-a4-stack][data-fit]{width:100%}
[data-tod-a4-page]{width:210mm;height:297mm;min-height:297mm;max-height:297mm;margin:0;overflow:hidden;box-sizing:border-box;background:#fff;color:#111;box-shadow:0 1px 4px rgba(0,0,0,.12);padding:37mm 26mm 35mm 28mm;transform-origin:top left;font-family:仿宋,FangSong,STFangsong,serif;font-size:16pt;line-height:28pt}
[data-tod-a4-page] .tod-title,[data-tod-a4-measure] .tod-title{font-family:方正小标宋简体,宋体,SimSun,serif;font-size:22pt;text-align:center;line-height:33pt;margin:0 0 18pt}
[data-tod-a4-page] .tod-recipient,[data-tod-a4-measure] .tod-recipient{text-align:left;margin:0 0 12pt}
[data-tod-a4-page] .tod-body,[data-tod-a4-measure] .tod-body{text-align:justify;text-indent:2em;margin:0}
[data-tod-a4-page] .tod-heading,[data-tod-a4-measure] .tod-heading{font-family:黑体,SimHei,sans-serif;text-indent:2em;margin:12pt 0 0}
[data-tod-a4-page] .tod-heading-2,[data-tod-a4-measure] .tod-heading-2{font-family:楷体,KaiTi,STKaiti,serif;text-indent:2em;margin:12pt 0 0}
[data-tod-a4-page] .tod-heading-3,[data-tod-a4-measure] .tod-heading-3{font-family:仿宋,FangSong,STFangsong,serif;font-weight:400;text-indent:2em;margin:12pt 0 0}
[data-tod-a4-page] .tod-heading-4,[data-tod-a4-measure] .tod-heading-4{font-family:仿宋,FangSong,STFangsong,serif;text-indent:2em;margin:12pt 0 0}
[data-tod-a4-page] .tod-signature,[data-tod-a4-page] .tod-date,[data-tod-a4-measure] .tod-signature,[data-tod-a4-measure] .tod-date{text-align:right;margin:18pt 4em 0 0}
[data-tod-a4-page] .tod-header-org,[data-tod-a4-measure] .tod-header-org{margin:0 0 8pt;color:#e00000;font-family:方正小标宋简体,宋体,SimSun,serif;font-size:30pt;line-height:42pt;text-align:center;text-indent:0}
[data-tod-a4-page] .tod-header-number,[data-tod-a4-measure] .tod-header-number{margin:0 0 8pt;text-align:center;text-indent:0}
[data-tod-a4-page] .tod-header-meta,[data-tod-a4-measure] .tod-header-meta{display:flex;justify-content:space-between;align-items:baseline;gap:12pt;margin:0 0 8pt;font-size:16pt;text-indent:0}
[data-tod-a4-page] .tod-header-signer,[data-tod-a4-measure] .tod-header-signer{display:inline-flex;gap:0.5em;white-space:nowrap}
[data-tod-a4-page] .tod-header-signer-name,[data-tod-a4-measure] .tod-header-signer-name{min-width:4em}
[data-tod-a4-page]{position:relative}
[data-tod-a4-page] .tod-page-number{position:absolute;bottom:12mm;font-size:14pt;line-height:1;color:#111}
[data-tod-a4-page] .tod-stamp{position:absolute;right:36mm;bottom:48mm;width:42mm;height:42mm;object-fit:contain;pointer-events:none}
[data-tod-a4-page] .tod-stamp-placeholder{position:absolute;right:36mm;bottom:48mm;width:42mm;height:42mm;border:1px dashed #c00;color:#c00;display:flex;align-items:center;justify-content:center;font-size:12pt;pointer-events:none}
[data-tod-a4-page] .tod-red-line,[data-tod-a4-measure] .tod-red-line{height:0;margin:8pt 0 18pt;border:0;border-bottom:2.25pt solid #c00000;text-indent:0}
[data-tod-a4-page] .tod-footer-line,[data-tod-a4-measure] .tod-footer-line{height:0;margin:18pt 0 8pt;border:0;border-top:1.5pt solid #111;text-indent:0}
[data-tod-a4-page] .tod-footer-info,[data-tod-a4-measure] .tod-footer-info{margin:0;font-size:14pt;text-align:right;text-indent:0}
[data-tod-a4-page] .tod-cc,[data-tod-a4-measure] .tod-cc{margin:0 0 4pt;font-size:14pt;text-align:left;text-indent:0}
[data-tod-a4-page] .tod-bold,[data-tod-a4-measure] .tod-bold{font-weight:700}
[data-tod-a4-page] table,[data-tod-a4-measure] table{width:100%;border-collapse:collapse;margin:12pt 0;font-size:14pt}
[data-tod-a4-page] td,[data-tod-a4-page] th,[data-tod-a4-measure] td,[data-tod-a4-measure] th{border:1px solid #333;padding:4pt 6pt;text-align:left}
.tod-modal-body{display:flex;flex-direction:column;gap:12px;min-width:0}
.tod-modal-body .tod-field{display:flex;flex-direction:column;gap:6px;min-width:0}
.tod-modal-body .tod-field>span{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.tod-modal-body textarea,.tod-modal-body select{width:100%;min-height:32px;padding:6px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit}
.tod-modal-body textarea{min-height:88px;resize:vertical}
.tod-modal-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px}
.tod-modal-actions .tod-zoom-group{margin-right:auto}
.tod-modal-wide{width:min(720px,calc(100vw - 32px))}
.tod-modal-preview-shell{width:min(960px,calc(100vw - 32px))}
.tod-modal-preview{display:flex;flex-direction:column;min-width:0;min-height:min(70vh,720px);height:min(70vh,720px);overflow:hidden}
.tod-modal-preview>[data-tod-a4-wrap]{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;height:100%;overflow:hidden}
.tod-modal-preview [data-tod-a4-stage]{position:relative;container-type:inline-size;flex:1 1 auto;min-height:0;height:100%;max-height:none;overflow:auto;scrollbar-gutter:stable;border:0;border-radius:var(--dsw-radius-md,10px);padding:24px 20px;background:var(--dsw-alias-bg-layer-2)}
.tod-modal-preview [data-tod-a4-scaler][data-fit]{width:100%;height:auto;overflow:visible}
.tod-modal-preview [data-tod-a4-stack]{width:210mm}
.tod-modal-preview [data-tod-a4-stack][data-fit]{width:100%;align-items:center}
.tod-modal-preview [data-tod-a4-page]{box-shadow:0 1px 3px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent),0 4px 16px color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent)}
.tod-modal-preview [data-tod-a4-page][data-fit]{zoom:max(0.25, min(2, tan(atan2(100cqi, 793.7007874px))));transform:none}
.tod-modal-body .tod-check{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-primary)}
.tod-modal-body .tod-rule-row{display:flex;flex-direction:column;gap:8px}
.tod-modal-body .tod-cfg-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (prefers-reduced-motion:reduce){
  [data-taichi-official-doc] *,.tod-modal-body *{transition:none!important;animation:none!important}
}
#tod-print-root{display:none}
@page{size:A4;margin:0}
@media print{
  body *{visibility:hidden!important}
  [data-tod-a4-print],[data-tod-a4-print] *{visibility:visible!important}
  html.tod-printing,html.tod-printing body{margin:0!important;padding:0!important;height:auto!important;overflow:visible!important;background:#fff!important}
  html.tod-printing body>*:not(#tod-print-root){display:none!important}
  #tod-print-root{display:block!important;position:static!important;width:210mm!important;margin:0!important;padding:0!important;background:#fff!important}
  [data-tod-a4-toolbar],[data-tod-a4-measure]{display:none!important}
  [data-tod-a4-stage]{padding:0!important;margin:0!important;overflow:visible!important;background:transparent!important;border:0!important;box-shadow:none!important;max-height:none!important}
  [data-tod-a4-scaler],[data-tod-a4-stack]{transform:none!important;zoom:1!important;width:210mm!important;height:auto!important;margin:0!important;gap:0!important;overflow:visible!important}
  [data-tod-a4-page]{box-shadow:none!important;margin:0!important;transform:none!important;zoom:1!important;width:210mm!important;height:297mm!important;min-height:297mm!important;max-height:297mm!important;overflow:hidden!important;page-break-after:always;break-after:page;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  [data-tod-a4-page]:last-child{page-break-after:auto;break-after:auto}
}
`;
		// src/client/api.js
		async function request(method, path, body) {
			const response = await fetch(path, {
				method,
				credentials: "same-origin",
				cache: "no-store",
				headers: body === void 0 ? void 0 : { "content-type": "application/json" },
				body: body === void 0 ? void 0 : JSON.stringify(body)
			});
			const payload = await response.json();
			if (!response.ok) throw new Error(payload?.error || "request_failed");
			return payload;
		}
		function download(file) {
			const bytes = normalizeBytes(file.bytes);
			const blob = new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
			const link = document.createElement("a");
			link.href = URL.createObjectURL(blob);
			link.download = file.filename || "document.docx";
			link.click();
			URL.revokeObjectURL(link.href);
			return file;
		}
		const GENERIC_ERRORS = /* @__PURE__ */ new Set([
			"request_failed",
			"process_failed",
			"请求失败",
			"处理失败"
		]);
		function failed(error, fallback) {
			const text = error instanceof Error ? error.message : "";
			if (!text || GENERIC_ERRORS.has(text)) return {
				kind: "error",
				text: fallback || text || "request_failed"
			};
			return {
				kind: "error",
				text
			};
		}
		function normalizeBytes(value) {
			if (value instanceof Uint8Array) return value;
			if (Array.isArray(value)) return new Uint8Array(value);
			if (value?.type === "Buffer" && Array.isArray(value.data)) return new Uint8Array(value.data);
			if (value && typeof value === "object") return new Uint8Array(Object.values(value));
			return /* @__PURE__ */ new Uint8Array();
		}
		// src/client/ai-model.js
		function normalizeSelection(value) {
			if (!value || typeof value !== "object") return null;
			const provider = String(value.provider ?? "").trim();
			const model = String(value.model ?? "").trim();
			if (!provider || !model) return null;
			const reasoningEffort = String(value.reasoningEffort ?? "").trim();
			return reasoningEffort ? {
				provider,
				model,
				reasoningEffort
			} : {
				provider,
				model
			};
		}
		function selectionKey(selection) {
			const next = normalizeSelection(selection);
			return next ? `${next.provider}::${next.model}` : "";
		}
		function findModelEntry(groups, selection) {
			const next = normalizeSelection(selection);
			if (!next) return null;
			for (const group of groups ?? []) {
				if (group.id !== next.provider) continue;
				const model = (group.models ?? []).find((item) => item.id === next.model);
				if (model) return {
					group,
					model
				};
			}
			return null;
		}
		function resolveSelection(preferred, catalog) {
			const groups = catalog?.groups ?? [];
			const requested = normalizeSelection(preferred);
			if (requested && findModelEntry(groups, requested)) return requested;
			const current = normalizeSelection(catalog?.selection ?? catalog?.default);
			if (current && findModelEntry(groups, current)) return current;
			const first = groups[0]?.models?.[0];
			return first ? {
				provider: groups[0].id,
				model: first.id
			} : null;
		}
		async function fetchAiCatalog() {
			const payload = await request("GET", "/api/plugin/taichi_official_doc/ai/models");
			return {
				groups: Array.isArray(payload?.groups) ? payload.groups : [],
				failures: Array.isArray(payload?.failures) ? payload.failures : [],
				selection: normalizeSelection(payload?.selection),
				default: normalizeSelection(payload?.default),
				source: payload?.source || "host"
			};
		}
		async function selectAiCatalogModel(selection) {
			const payload = await request("POST", "/api/plugin/taichi_official_doc/ai/models/select", { selection: normalizeSelection(selection) });
			return {
				selection: normalizeSelection(payload?.selection),
				catalog: payload?.catalog,
				synced: payload?.synced !== false
			};
		}
		function selectionWithDefaultEffort(group, model, effort) {
			const base = {
				provider: group.id,
				model: model.id
			};
			const chosen = effort === void 0 ? model?.reasoning?.defaultEffort : effort;
			return chosen === void 0 || chosen === "" ? base : {
				...base,
				reasoningEffort: chosen
			};
		}
		function effortLabel(t, effort) {
			if (effort === void 0 || effort === "") return t("aiEffortDefault");
			const key = `aiEffort_${effort}`;
			const text = t(key);
			return text && text !== key ? text : String(effort);
		}
		/** 与主聊天类似：按提供方分组，可选推理强度。 */
		function AiModelSelect({ groups = [], value, onChange, t, loading = false, className = "tod-ai-model", fullWidth = false }) {
			const React = require("react");
			const { Button, Menu, IconChevronDownOutlineRegular } = require("@deepseek-ai/dsh-client-ui-primitives");
			const [open, setOpen] = React.useState(false);
			const entry = findModelEntry(groups, value);
			const unavailable = !loading && groups.every((group) => !(group.models ?? []).length);
			const disabled = loading || unavailable;
			const label = t("aiModel");
			const modelName = entry?.model?.name || value?.model || "";
			const providerName = entry?.group?.name || value?.provider || "";
			const effort = value?.reasoningEffort;
			const display = loading ? t("aiModelsLoading") : unavailable ? t("aiModelsUnavailable") : modelName ? effort ? `${modelName} · ${effortLabel(t, effort)}` : providerName ? `${providerName} · ${modelName}` : modelName : t("aiSelectModel");
			const wrapClass = fullWidth ? className ? `${className} tod-ai-model-full` : "tod-ai-model-full" : className;
			const items = [];
			for (const group of groups) {
				const models = group.models ?? [];
				if (!models.length) continue;
				items.push({
					type: "label",
					id: `provider:${group.id}`,
					text: group.name || group.id
				});
				for (const model of models) {
					const efforts = model?.reasoning?.efforts ?? [];
					const id = selectionKey({
						provider: group.id,
						model: model.id
					});
					if (efforts.length) items.push({
						id,
						label: model.name || model.id,
						submenu: [{
							id: `${id}::default`,
							label: effortLabel(t, model.reasoning?.defaultEffort)
						}, ...efforts.map((item) => ({
							id: `${id}::${item.id}`,
							label: item.name || item.id
						}))]
					});
					else items.push({
						id,
						label: model.name || model.id
					});
				}
			}
			if (disabled) return React.createElement("span", { className: wrapClass ? `tod-dropdown ${wrapClass}` : "tod-dropdown" }, React.createElement(Button, {
				type: "button",
				variant: "outline",
				size: "sm",
				className: "tod-dropdown-trigger",
				"aria-label": label,
				disabled: true
			}, React.createElement("span", { className: "tod-dropdown-value" }, display)));
			const close = () => setOpen(false);
			const pick = (group, model, effortId) => {
				const next = selectionWithDefaultEffort(group, model, effortId === void 0 || effortId === "default" ? model?.reasoning?.defaultEffort : effortId);
				if (selectionKey(next) !== selectionKey(value) || String(next.reasoningEffort || "") !== String(value?.reasoningEffort || "")) onChange?.(next);
			};
			return React.createElement(Menu, {
				open,
				onClose: close,
				selectedId: selectionKey(value),
				items,
				autoFocus: true,
				align: "start",
				side: "bottom",
				portal: true,
				minWidthFromAnchor: true,
				dense: true,
				compact: true,
				className: wrapClass ? `tod-dropdown ${wrapClass}` : "tod-dropdown",
				onSelect: (nextId) => {
					close();
					const text = String(nextId ?? "");
					for (const group of groups) for (const model of group.models ?? []) {
						const base = selectionKey({
							provider: group.id,
							model: model.id
						});
						if (text === base) {
							pick(group, model);
							return;
						}
						if (text.startsWith(`${base}::`)) {
							pick(group, model, text.slice(base.length + 2));
							return;
						}
					}
				},
				anchor: React.createElement(Button, {
					type: "button",
					variant: "outline",
					size: "sm",
					className: "tod-dropdown-trigger",
					"aria-label": label,
					"aria-expanded": open ? "true" : "false",
					"aria-haspopup": "menu",
					onClick: () => setOpen((prev) => !prev),
					onKeyDown: (event) => {
						if (event.key === "ArrowDown" || event.key === "ArrowUp") {
							event.preventDefault();
							setOpen(true);
						}
					}
				}, React.createElement("span", { className: "tod-dropdown-value" }, display), React.createElement(IconChevronDownOutlineRegular, { size: 12 }))
			});
		}
		// src/client/paginate.js
		/**
		* 由各块 offsetTop 与末块高度还原占位高度（含块间 margin）。
		* offsets[i] / sizes[i] 对应第 i 块；末块用自身高度。
		*/
		function blockHeightsFromOffsets(offsets, sizes) {
			const tops = offsets || [];
			const heights = sizes || [];
			return tops.map((top, index) => {
				const next = tops[index + 1];
				if (next != null) return Math.max(0, next - top);
				return Math.max(0, Number(heights[index]) || 0);
			});
		}
		/** 按块高度贪心装入多页；单块超高时独占一页。 */
		function packPages(heights, maxHeight) {
			const limit = Math.max(1, Number(maxHeight) || 1);
			const pages = [];
			let current = [];
			let used = 0;
			for (let index = 0; index < heights.length; index++) {
				const height = Math.max(0, Number(heights[index]) || 0);
				if (current.length && used + height > limit) {
					pages.push(current);
					current = [];
					used = 0;
				}
				current.push(index);
				used += height;
			}
			if (current.length) pages.push(current);
			return pages.length ? pages : [[]];
		}
		/** 段落数变化时裁掉越界下标，避免渲染读到 undefined。 */
		function clampPageIndices(pages, count) {
			const total = Math.max(0, Number(count) || 0);
			if (!total) return [[]];
			const next = (pages || []).map((indices) => (indices || []).filter((index) => Number.isInteger(index) && index >= 0 && index < total)).filter((indices) => indices.length > 0);
			return next.length ? next : [Array.from({ length: total }, (_, index) => index)];
		}
		const MM_TO_PX = 96 / 25.4;
		const A4_WIDTH_PX = 210 * MM_TO_PX;
		const A4_HEIGHT_PX = 297 * MM_TO_PX;
		// dsh/layout-config.js
		/** 编排配置 → 预览/导出模型（浏览器与 Node 共用，无 Node 专有依赖）。 */
		const CHROME_ROLES$1 = [
			"header_org",
			"header_number",
			"header_signer",
			"red_line",
			"footer_line",
			"cc",
			"footer_info"
		];
		function chineseToday() {
			const now = /* @__PURE__ */ new Date();
			return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
		}
		function standardPage$1() {
			return {
				widthMm: 210,
				heightMm: 297,
				top: 37,
				bottom: 35,
				left: 28,
				right: 26
			};
		}
		function textNonEmpty$1(paragraph) {
			return !!(paragraph?.text && String(paragraph.text).trim());
		}
		function applyFirstSentenceBold(paragraph) {
			const text = String(paragraph.text || "");
			const cut = text.search(/[。！？；]/);
			if (cut < 0) return {
				...paragraph,
				bold: true,
				runs: void 0
			};
			return {
				...paragraph,
				bold: false,
				runs: [{
					text: text.slice(0, cut + 1),
					bold: true
				}, {
					text: text.slice(cut + 1),
					bold: false
				}]
			};
		}
		/** 把标题/正文/层级与特殊项写回段落字段，供预览与 docx 共用。 */
		function applyTypography(paragraphs, layout = {}) {
			const special = layout.special || {};
			let firstBodySeen = false;
			return (paragraphs || []).map((item) => {
				if (item?.tableIndex != null) return item;
				let next = { ...item };
				if (item.role === "title" && layout.title) {
					if (layout.title.fontFamily) next.font = layout.title.fontFamily;
					if (layout.title.fontSize != null) next.size = layout.title.fontSize;
					if (layout.title.align) next.align = layout.title.align;
					if (layout.title.bold) next.bold = true;
				} else if (item.role === "body" && layout.body) {
					if (layout.body.fontFamily) next.font = layout.body.fontFamily;
					if (layout.body.fontSize != null) next.size = layout.body.fontSize;
					if (layout.body.lineSpacing != null) {
						next.line = layout.body.lineSpacing;
						next.lineSpacing = layout.body.lineSpacing;
					}
					if (layout.body.firstLineIndent != null) next.firstLineIndent = layout.body.firstLineIndent;
					if (layout.body.align) next.align = layout.body.align;
					if (!firstBodySeen && textNonEmpty$1(item)) {
						firstBodySeen = true;
						if (special.firstParaBold) next = applyFirstSentenceBold(next);
					}
				} else if (item.role === "heading1" && layout.heading1) {
					if (layout.heading1.fontFamily) next.font = layout.heading1.fontFamily;
					if (layout.heading1.fontSize != null) next.size = layout.heading1.fontSize;
					if (layout.heading1.bold) next.bold = true;
					next.firstLineIndent = layout.heading1.indent != null ? layout.heading1.indent : 2;
				} else if (item.role === "heading2" && layout.heading2) {
					if (layout.heading2.fontFamily) next.font = layout.heading2.fontFamily;
					if (layout.heading2.fontSize != null) next.size = layout.heading2.fontSize;
					if (layout.heading2.bold) next.bold = true;
					next.firstLineIndent = layout.heading2.indent != null ? layout.heading2.indent : 2;
				} else if (item.role === "heading3") {
					if (layout.heading3?.fontFamily) next.font = layout.heading3.fontFamily;
					if (layout.heading3?.fontSize != null) next.size = layout.heading3.fontSize;
					if (special.heading3Bold != null) next.bold = !!special.heading3Bold;
					else if (layout.heading3?.bold != null) next.bold = !!layout.heading3.bold;
					next.firstLineIndent = layout.heading3?.indent != null ? layout.heading3.indent : 2;
				} else if (item.role === "heading4") next.firstLineIndent = 2;
				return next;
			});
		}
		/** 用编排配置同步/开关版头版记，并写回页边距与段落样式。 */
		function applyLayoutConfig(model, layout = {}) {
			const next = structuredClone(model || {
				paragraphs: [],
				tables: [],
				page: standardPage$1()
			});
			let paragraphs = [...next.paragraphs ?? []];
			const header = layout.header || {};
			const footer = layout.footerNote || {};
			const margins = layout.margins || {};
			paragraphs = paragraphs.filter((item) => !CHROME_ROLES$1.includes(item.role));
			if (header.enabled !== false) {
				const head = [];
				const org = String(header.orgName ?? "").trim();
				if (org) head.push({
					role: "header_org",
					text: org,
					font: "方正小标宋简体",
					size: 30,
					align: "center",
					color: "#E00000"
				});
				const number = String(header.docNumber ?? "").trim();
				const signer = String(header.signer ?? "").trim();
				if (number || signer) head.push({
					role: "header_number",
					text: number,
					font: "仿宋_GB2312",
					size: 16,
					align: signer ? "both" : "center",
					signer
				});
				if (head.length) head.push({
					role: "red_line",
					text: "",
					font: "仿宋_GB2312",
					size: 16,
					align: "center"
				});
				paragraphs = [...head, ...paragraphs];
			}
			if (footer.enabled !== false) {
				const tail = [{
					role: "footer_line",
					text: "",
					font: "仿宋_GB2312",
					size: 14,
					align: "center"
				}];
				const cc = String(footer.cc ?? "").trim();
				if (cc) tail.push({
					role: "cc",
					text: cc.startsWith("抄送") ? cc : `抄送：${cc}`,
					font: "仿宋_GB2312",
					size: 14,
					align: "left"
				});
				const printer = String(footer.printer ?? "").trim();
				const printDate = String(footer.printDate || chineseToday()).trim();
				if (printer || printDate) tail.push({
					role: "footer_info",
					text: `${printer}${printer && printDate ? "　" : ""}${printDate}印发`,
					font: "仿宋_GB2312",
					size: 14,
					align: "right"
				});
				paragraphs = [...paragraphs, ...tail];
			}
			paragraphs = applyTypography(paragraphs, layout);
			next.paragraphs = paragraphs;
			next.page = {
				...next.page || standardPage$1(),
				top: margins.top != null ? Math.round(Number(margins.top) * 10) : next.page?.top ?? 37,
				bottom: margins.bottom != null ? Math.round(Number(margins.bottom) * 10) : next.page?.bottom ?? 35,
				left: margins.left != null ? Math.round(Number(margins.left) * 10) : next.page?.left ?? 28,
				right: margins.right != null ? Math.round(Number(margins.right) * 10) : next.page?.right ?? 26,
				pageNumber: layout.pageNumber?.show === false ? void 0 : {
					start: 1,
					position: layout.pageNumber?.position || "center",
					font: layout.pageNumber?.font || "宋体"
				}
			};
			next.meta = {
				...next.meta ?? {},
				chrome: true,
				layout: {
					pageNumber: layout.pageNumber,
					special: layout.special,
					stamp: layout.special?.stamp ? {
						image: layout.special.stampImage || "",
						page: layout.special.stampPage || 0
					} : void 0
				}
			};
			return next;
		}
		// src/client/document-config.js
		const STORAGE_KEY = "taichi-official-doc:document-config";
		const CN_FONT_OPTIONS = [
			"方正小标宋简体",
			"黑体",
			"楷体_GB2312",
			"仿宋_GB2312",
			"仿宋",
			"宋体",
			"华文中宋"
		];
		const FONT_SIZE_OPTIONS = [
			{
				value: 22,
				label: "二号 22pt"
			},
			{
				value: 16,
				label: "三号 16pt"
			},
			{
				value: 14,
				label: "四号 14pt"
			},
			{
				value: 12,
				label: "小四 12pt"
			}
		];
		const DEFAULT_CONFIG = {
			margins: {
				top: 3.7,
				bottom: 3.5,
				left: 2.8,
				right: 2.6
			},
			title: {
				fontFamily: "方正小标宋简体",
				fontSize: 22,
				bold: false,
				align: "center"
			},
			heading1: {
				fontFamily: "黑体",
				fontSize: 16,
				bold: false,
				indent: 2
			},
			heading2: {
				fontFamily: "楷体_GB2312",
				fontSize: 16,
				bold: false,
				indent: 0
			},
			heading3: {
				fontFamily: "仿宋_GB2312",
				fontSize: 16,
				bold: true,
				indent: 0
			},
			body: {
				fontFamily: "仿宋_GB2312",
				fontSize: 16,
				lineSpacing: 28.95,
				firstLineIndent: 2,
				align: "justify"
			},
			header: {
				enabled: true,
				orgName: "××××××文件",
				docNumber: "×××发〔2026〕×号",
				signer: ""
			},
			footerNote: {
				enabled: true,
				cc: "",
				printer: "办公室",
				printDate: ""
			},
			pageNumber: {
				show: true,
				format: "dash",
				position: "center",
				font: "宋体"
			},
			special: {
				firstParaBold: false,
				heading3Bold: true,
				stamp: false,
				stampImage: "",
				stampPage: 0
			}
		};
		function deepMerge(base, overlay) {
			const result = { ...base };
			for (const [key, value] of Object.entries(overlay || {})) if (value && typeof value === "object" && !Array.isArray(value) && base[key] && typeof base[key] === "object") result[key] = deepMerge(base[key], value);
			else if (value !== void 0) result[key] = value;
			return result;
		}
		function loadConfig() {
			try {
				const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
				if (raw) return deepMerge(DEFAULT_CONFIG, JSON.parse(raw));
			} catch {}
			return structuredClone(DEFAULT_CONFIG);
		}
		function saveConfig(config) {
			try {
				globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(config));
			} catch {}
		}
		/** 从预览模型段落回填版头/版记文案（不覆盖用户已改的其它偏好时可只同步文案）。 */
		function syncChromeFields(config, model) {
			const paragraphs = model?.paragraphs ?? [];
			const find = (role) => paragraphs.find((item) => item.role === role)?.text || "";
			const org = find("header_org");
			const number = find("header_number");
			const signer = paragraphs.find((item) => item.role === "header_number")?.signer || find("header_signer") || find("issuer");
			const cc = find("cc").replace(/^抄送[：:]/, "");
			const footer = find("footer_info");
			let printer = config.footerNote.printer;
			let printDate = config.footerNote.printDate;
			const printed = footer.match(/^(.*?)(\d{4}年\d{1,2}月\d{1,2}日)印发$/);
			if (printed) {
				printer = printed[1].replace(/　+$/, "") || printer;
				printDate = printed[2] || printDate;
			}
			return deepMerge(config, {
				header: {
					enabled: !!(org || number || paragraphs.some((item) => item.role === "red_line")),
					orgName: org || config.header.orgName,
					docNumber: number || config.header.docNumber,
					signer: signer || config.header.signer
				},
				footerNote: {
					enabled: !!(cc || footer || paragraphs.some((item) => item.role === "footer_line")),
					cc: cc || config.footerNote.cc,
					printer,
					printDate
				},
				margins: model?.page ? {
					top: (model.page.top || 37) / 10,
					bottom: (model.page.bottom || 35) / 10,
					left: (model.page.left || 28) / 10,
					right: (model.page.right || 26) / 10
				} : config.margins
			});
		}
		function useDocumentConfig() {
			const React = require("react");
			const [config, setConfig] = React.useState(() => loadConfig());
			React.useEffect(() => {
				saveConfig(config);
			}, [config]);
			return {
				config,
				patch: React.useCallback((partial) => {
					setConfig((prev) => deepMerge(prev, partial));
				}, []),
				reset: React.useCallback(() => {
					setConfig(structuredClone(DEFAULT_CONFIG));
				}, []),
				replace: React.useCallback((next) => {
					setConfig(deepMerge(DEFAULT_CONFIG, next || {}));
				}, [])
			};
		}
		// src/client/print.js
		const PRINT_HOST_ID = "tod-print-root";
		/** 打印时优先用当前预览，否则用已打开的 A4 预览。 */
		function findPrintStack(source, doc = globalThis.document) {
			const scoped = source?.querySelector?.("[data-tod-a4-stack]");
			if (scoped) return scoped;
			if (!doc?.querySelector) return null;
			return doc.querySelector("[data-taichi-official-doc] [data-tod-a4-stack]") || doc.querySelector("[data-tod-a4-stack]");
		}
		/**
		* 去掉适应宽度的 zoom / transform。保留页面 padding（公文版心边距）。
		* Chromium 会把带缩放的节点栅格化成图片，未缩放的文字才能进 PDF 文本层。
		*/
		function preparePrintPage(page) {
			page.removeAttribute?.("data-fit");
			const style = page.style;
			style.transform = "none";
			style.zoom = "1";
			style.width = "210mm";
			style.height = "297mm";
			style.minHeight = "297mm";
			style.maxHeight = "297mm";
			style.margin = "0";
			style.boxShadow = "none";
			return page;
		}
		function ensureHost(doc) {
			doc.getElementById(PRINT_HOST_ID)?.remove();
			const host = doc.createElement("div");
			host.id = PRINT_HOST_ID;
			host.setAttribute("data-tod-a4-print", "");
			doc.body.appendChild(host);
			return host;
		}
		/** 把未缩放的 A4 页挂到 body 上，然后直接打开系统打印窗口。 */
		function printA4(source) {
			const doc = globalThis.document;
			const win = globalThis.window;
			if (!doc?.body || !win?.print) return;
			const stack = findPrintStack(source, doc);
			const pages = stack ? [...stack.querySelectorAll("[data-tod-a4-page]")] : [];
			const host = pages.length ? ensureHost(doc) : null;
			pages.forEach((page) => host.appendChild(preparePrintPage(page.cloneNode(true))));
			if (host) doc.documentElement.classList.add("tod-printing");
			const media = win.matchMedia?.("print");
			let closed = false;
			const cleanup = () => {
				if (closed) return;
				closed = true;
				host?.remove();
				doc.documentElement.classList.remove("tod-printing");
				win.removeEventListener("afterprint", cleanup);
				media?.removeEventListener?.("change", onMedia);
			};
			const onMedia = (event) => {
				if (!event.matches) cleanup();
			};
			win.addEventListener("afterprint", cleanup);
			media?.addEventListener?.("change", onMedia);
			win.print();
		}
		// src/client/ui.js
		var ui_exports = /* @__PURE__ */ __exportAll({
			AppModal: () => AppModal,
			BoldGlyph: () => BoldGlyph,
			DropdownSelect: () => DropdownSelect,
			EmptyState: () => EmptyState,
			Field: () => Field,
			Filters: () => Filters,
			HistoryGlyph: () => HistoryGlyph,
			IconToolButton: () => IconToolButton,
			LoadingState: () => LoadingState,
			OverflowMenu: () => OverflowMenu,
			PageShell: () => PageShell,
			PrintGlyph: () => PrintGlyph,
			UnboldGlyph: () => UnboldGlyph,
			ZoomGlyph: () => ZoomGlyph,
			ZoomToolbar: () => ZoomToolbar,
			fill: () => fill,
			modalActions: () => modalActions,
			primitives: () => primitives,
			readPreviewZoom: () => readPreviewZoom
		});
		function fill(text, values) {
			return String(text ?? "").replace(/\{(\w+)\}/g, (_, key) => String(values?.[key] ?? ""));
		}
		function primitives() {
			return require("@deepseek-ai/dsh-client-ui-primitives");
		}
		function boldMark(React, struck) {
			return [
				React.createElement("path", {
					key: "top",
					d: "M4.25 3.25h4.1a2.35 2.35 0 0 1 0 4.7H4.25z"
				}),
				React.createElement("path", {
					key: "bottom",
					d: "M4.25 7.95h4.7a2.45 2.45 0 0 1 0 4.9h-4.7z"
				}),
				struck ? React.createElement("path", {
					key: "strike",
					d: "M3 13L13 3"
				}) : null
			];
		}
		function boldSvg(React, size, struck) {
			return React.createElement("svg", {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.6,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true
			}, boldMark(React, struck));
		}
		/** 加粗：线框 “B”。 */
		function BoldGlyph({ size = 16 }) {
			return boldSvg(require("react"), size, false);
		}
		/** 取消加粗：线框 “B” 加斜线。 */
		function UnboldGlyph({ size = 16 }) {
			return boldSvg(require("react"), size, true);
		}
		/** 撤销 / 重做：左向或右向回转箭头。 */
		function HistoryGlyph({ kind = "undo", size = 16 }) {
			const React = require("react");
			const redo = kind === "redo";
			const arrow = redo ? "M10.4 3.4L13.1 6.1L10.4 8.8" : "M5.6 3.4L2.9 6.1L5.6 8.8";
			const arc = redo ? "M12.7 6.1H7.6A3.2 3.2 0 0 0 7.6 12.5H9.8" : "M3.3 6.1H8.4A3.2 3.2 0 0 1 8.4 12.5H6.2";
			return React.createElement("svg", {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.6,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true
			}, React.createElement("path", { d: arrow }), React.createElement("path", { d: arc }));
		}
		/** 缩放用 +/- 线框图标（与设计系统描边风格一致）。 */
		function ZoomGlyph({ kind = "plus", size = 16 }) {
			const React = require("react");
			const path = kind === "minus" ? "M3.5 8h9" : "M3.5 8h9M8 3.5v9";
			return React.createElement("svg", {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.6,
				strokeLinecap: "round",
				"aria-hidden": true
			}, React.createElement("path", { d: path }));
		}
		/** 打印：线框打印机图标。 */
		function PrintGlyph({ size = 16 }) {
			const React = require("react");
			return React.createElement("svg", {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.6,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true
			}, React.createElement("path", { d: "M4.5 5.5V2.75h7V5.5" }), React.createElement("path", { d: "M4.5 11.5H3.25A1.25 1.25 0 0 1 2 10.25V7.25A1.25 1.25 0 0 1 3.25 6h9.5A1.25 1.25 0 0 1 14 7.25v3A1.25 1.25 0 0 1 12.75 11.5H11.5" }), React.createElement("path", { d: "M4.5 9.5h7v3.75h-7z" }));
		}
		/** 带 Tooltip 的方形图标按钮，供缩放等工具条复用。 */
		function IconToolButton({ Button, label, icon, onClick, variant = "ghost", disabled, pressed, className }) {
			const React = require("react");
			const { Tooltip } = primitives();
			return React.createElement("span", { className: className ? `tod-icon-btn ${className}` : "tod-icon-btn" }, React.createElement(Tooltip, {
				label,
				side: "bottom"
			}, React.createElement(Button, {
				type: "button",
				variant,
				size: "sm",
				"aria-label": label,
				"aria-pressed": pressed == null ? void 0 : pressed ? "true" : "false",
				icon,
				disabled,
				onClick
			})));
		}
		function dropdownChoices(options) {
			return (options || []).map((item) => {
				if (item && typeof item === "object") return {
					id: String(item.value),
					value: item.value,
					label: String(item.label)
				};
				return {
					id: String(item),
					value: item,
					label: String(item)
				};
			});
		}
		/** 用设计系统 Menu 实现的下拉选择，替代原生 select。 */
		function DropdownSelect({ id, label, value, options, onChange, className, disabled = false }) {
			const React = require("react");
			const { Button, Menu, IconChevronDownOutlineRegular } = primitives();
			const [open, setOpen] = React.useState(false);
			const choices = dropdownChoices(options);
			const current = choices.find((item) => item.id === String(value));
			const close = () => setOpen(false);
			return React.createElement(Menu, {
				open: disabled ? false : open,
				onClose: close,
				selectedId: current?.id,
				items: choices.map((item) => ({
					id: item.id,
					label: item.label
				})),
				autoFocus: true,
				align: "start",
				side: "bottom",
				portal: true,
				minWidthFromAnchor: true,
				dense: true,
				compact: true,
				className: className ? `tod-dropdown ${className}` : "tod-dropdown",
				onSelect: (nextId) => {
					const picked = choices.find((item) => item.id === nextId);
					close();
					if (picked && picked.id !== String(value)) onChange(picked.value);
				},
				anchor: React.createElement(Button, {
					id,
					type: "button",
					variant: "outline",
					size: "sm",
					className: "tod-dropdown-trigger",
					"aria-label": label,
					"aria-expanded": open ? "true" : "false",
					"aria-haspopup": "menu",
					disabled,
					onClick: () => {
						if (!disabled) setOpen((prev) => !prev);
					},
					onKeyDown: (event) => {
						if (disabled) return;
						if (event.key === "ArrowDown" || event.key === "ArrowUp") {
							event.preventDefault();
							setOpen(true);
						}
					}
				}, React.createElement("span", { className: "tod-dropdown-value" }, current?.label ?? String(value ?? "")), React.createElement(IconChevronDownOutlineRegular, { size: 12 }))
			});
		}
		/** 读取当前预览页缩放（适应宽度时用 CSS zoom，否则用状态值）。 */
		function readPreviewZoom(host, fit, zoom) {
			if (!fit) return zoom || 1;
			const page = host?.querySelector?.("[data-tod-a4-page]");
			const value = page ? parseFloat(getComputedStyle(page).zoom) : NaN;
			return Number.isFinite(value) && value > 0 ? value : 1;
		}
		/** 与 Markdown 优化页一致的放大 / 缩小 / 适应宽度工具条。 */
		function ZoomToolbar({ Button, t, fit, zoom, onFit, onNudge }) {
			const React = require("react");
			return React.createElement("div", {
				className: "tod-page-actions tod-zoom-group",
				role: "group",
				"aria-label": t("zoomGroup")
			}, React.createElement(IconToolButton, {
				Button,
				label: t("zoomOut"),
				icon: React.createElement(ZoomGlyph, {
					kind: "minus",
					size: 16
				}),
				onClick: () => onNudge(-.1)
			}), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				className: "tod-zoom-fit",
				"aria-label": t("fitWidth"),
				onClick: onFit
			}, fit ? t("fit") : `${Math.round((zoom || 1) * 100)}%`), React.createElement(IconToolButton, {
				Button,
				label: t("zoomIn"),
				icon: React.createElement(ZoomGlyph, {
					kind: "plus",
					size: 16
				}),
				onClick: () => onNudge(.1)
			}));
		}
		function PageShell({ title, actions, toolbar, children, fill: fillPage }) {
			const React = require("react");
			return React.createElement("article", { className: fillPage ? "tod-page tod-page-fill" : "tod-page" }, React.createElement("header", { className: "tod-page-head" }, React.createElement("div", { className: "tod-page-titles" }, React.createElement("h1", null, title)), actions ? React.createElement("div", { className: "tod-page-actions" }, actions) : null), toolbar ? React.createElement("div", { className: "tod-toolbar" }, toolbar) : null, React.createElement("div", { className: "tod-page-body" }, children));
		}
		function EmptyState({ title, hint, action }) {
			const React = require("react");
			return React.createElement("div", {
				className: "tod-empty",
				role: "status"
			}, title ? React.createElement("strong", null, title) : null, hint ? React.createElement("span", null, hint) : null, action || null);
		}
		function LoadingState({ text }) {
			return require("react").createElement("div", {
				className: "tod-loading",
				role: "status",
				"aria-live": "polite"
			}, text);
		}
		function Field({ label, children }) {
			const React = require("react");
			return React.createElement("div", { className: "tod-field" }, label ? React.createElement("span", null, label) : null, children);
		}
		function OverflowMenu({ label, items, icon, variant = "outline" }) {
			const React = require("react");
			const { Button, Menu } = primitives();
			const [open, setOpen] = React.useState(false);
			const enabled = items.filter((item) => item && !item.hidden);
			if (enabled.length === 0) return null;
			return React.createElement(Menu, {
				open,
				align: "end",
				side: "bottom",
				portal: true,
				items: enabled.map((item) => ({
					id: item.id,
					label: item.label,
					danger: item.danger,
					disabled: item.disabled
				})),
				onSelect: (id) => {
					setOpen(false);
					enabled.find((item) => item.id === id)?.onSelect?.();
				},
				onClose: () => setOpen(false),
				anchor: React.createElement(Button, {
					type: "button",
					variant,
					size: "sm",
					icon: icon || void 0,
					"aria-label": label,
					"aria-haspopup": "menu",
					"aria-expanded": open ? "true" : "false",
					onClick: () => setOpen((value) => !value)
				}, icon ? null : label)
			});
		}
		function Filters({ id, label, value, options, onChange }) {
			const React = require("react");
			const ui = primitives();
			if (typeof ui.SegmentedControl === "function") return React.createElement("div", { className: "tod-filters" }, React.createElement(ui.SegmentedControl, {
				id,
				label,
				value,
				options,
				onChange
			}));
			return React.createElement("div", {
				className: "tod-filters",
				role: "group",
				"aria-label": label
			}, options.map((option) => React.createElement(ui.Button, {
				key: option.value,
				type: "button",
				size: "sm",
				variant: value === option.value ? "primary" : "outline",
				onClick: () => onChange(option.value)
			}, option.label)));
		}
		function AppModal({ open, onClose, title, description, closeLabel, footer, wide, children }) {
			const React = require("react");
			if (!open) return null;
			const { Modal } = primitives();
			return React.createElement(Modal, {
				open: true,
				onClose,
				title,
				description,
				closeLabel,
				footer,
				className: wide ? "tod-modal-wide" : "tod-modal"
			}, React.createElement("div", { className: "tod-modal-body" }, children));
		}
		function modalActions(children) {
			return require("react").createElement("div", { className: "tod-modal-actions" }, children);
		}
		function roleClass(role) {
			if (role === "title") return "tod-title";
			if (role === "recipient") return "tod-recipient";
			if (role === "heading" || role === "heading1") return "tod-heading";
			if (role === "heading2") return "tod-heading-2";
			if (role === "heading3") return "tod-heading-3";
			if (role === "heading4") return "tod-heading-4";
			if (role === "signature") return "tod-signature";
			if (role === "date") return "tod-date";
			if (role === "header_org") return "tod-header-org";
			if (role === "header_number") return "tod-header-number";
			if (role === "red_line") return "tod-red-line";
			if (role === "footer_line") return "tod-footer-line";
			if (role === "footer_info") return "tod-footer-info";
			if (role === "cc") return "tod-cc";
			return "tod-body";
		}
		const FALLBACK_ZOOM_LABELS = {
			controls: "预览缩放",
			menu: "缩放比例",
			out: "缩小",
			into: "放大",
			value: (percent) => `${percent}%`
		};
		const CHROME_ROLES = /* @__PURE__ */ new Set([
			"header_org",
			"header_number",
			"header_signer",
			"red_line",
			"footer_line",
			"cc",
			"footer_info"
		]);
		function contentHeightPx(config) {
			const top = (config?.margins?.top ?? 3.7) * 10;
			const bottom = (config?.margins?.bottom ?? 3.5) * 10;
			return (297 - top - bottom) * MM_TO_PX;
		}
		function pagePadding(config) {
			const m = config?.margins || DEFAULT_CONFIG.margins;
			return `${m.top}cm ${m.right}cm ${m.bottom}cm ${m.left}cm`;
		}
		function roleStyle(role, config, paragraph) {
			const style = {};
			if (role === "title" && config?.title) {
				style.fontFamily = `"${config.title.fontFamily}", serif`;
				style.fontSize = `${config.title.fontSize}pt`;
				if (config.title.bold) style.fontWeight = 700;
			} else if (role === "body" && config?.body) {
				style.fontFamily = `"${config.body.fontFamily}", serif`;
				style.fontSize = `${config.body.fontSize}pt`;
				style.lineHeight = `${config.body.lineSpacing}pt`;
				style.textIndent = `${config.body.firstLineIndent}em`;
			} else if (role === "heading1" && config?.heading1) {
				style.fontFamily = `"${config.heading1.fontFamily}", sans-serif`;
				style.fontSize = `${config.heading1.fontSize}pt`;
			} else if (role === "heading2" && config?.heading2) {
				style.fontFamily = `"${config.heading2.fontFamily}", serif`;
				style.fontSize = `${config.heading2.fontSize}pt`;
			} else if (role === "heading3" && config?.heading3) {
				style.fontFamily = `"${config.heading3.fontFamily}", serif`;
				style.fontSize = `${config.heading3.fontSize}pt`;
				style.fontWeight = config.special?.heading3Bold ?? config.heading3.bold ? 700 : 400;
			}
			if (paragraph?.color) style.color = paragraph.color;
			return style;
		}
		function renderRuns(React, paragraph, firstParaBold) {
			if (Array.isArray(paragraph.runs) && paragraph.runs.length) return paragraph.runs.map((run, index) => React.createElement(run.bold ? "strong" : "span", { key: index }, run.text));
			const text = paragraph.text || "";
			if (firstParaBold && paragraph.role === "body" && text.trim()) {
				const cut = text.search(/[。！？；]/);
				if (cut >= 0) return [React.createElement("strong", { key: "b" }, text.slice(0, cut + 1)), text.slice(cut + 1)];
			}
			return text;
		}
		function labels(t) {
			const read = (key) => typeof t === "function" ? t(key) : FALLBACK_TEXT[key];
			return {
				signer: read("signerLabel"),
				blank: read("previewBlank"),
				stamp: read("stampAlt"),
				slot: read("stampSlot"),
				out: read("zoomOut"),
				into: read("zoomIn"),
				fit: read("fitWidth")
			};
		}
		const FALLBACK_TEXT = {
			signerLabel: "签发人",
			previewBlank: "暂无预览，请先生成或检查文档。",
			stampAlt: "印章",
			stampSlot: "印章位置",
			zoomGroup: "预览缩放",
			zoomOut: "缩小",
			zoomIn: "放大",
			fitWidth: "适应宽度",
			fit: "适应",
			previewTitle: "A4 预览",
			printPdf: "打印/导出 PDF",
			close: "关闭"
		};
		function readLabel(t, key) {
			if (typeof t === "function") {
				const value = t(key);
				if (value && value !== key) return value;
			}
			return FALLBACK_TEXT[key] || key;
		}
		function blockNode(React, paragraph, tables, index, config, bodySeen, t) {
			if (!paragraph) return null;
			if (paragraph.tableIndex != null && tables[paragraph.tableIndex]) {
				const table = tables[paragraph.tableIndex];
				return React.createElement("table", {
					key: `t-${index}`,
					"data-tod-block": String(index)
				}, React.createElement("thead", null, React.createElement("tr", null, (table.headers || []).map((cell, cellIndex) => React.createElement("th", { key: cellIndex }, cell)))), React.createElement("tbody", null, (table.rows || []).map((row, rowIndex) => React.createElement("tr", { key: rowIndex }, row.map((cell, cellIndex) => React.createElement("td", { key: cellIndex }, cell))))));
			}
			if (paragraph.role === "header_number" && paragraph.signer) return React.createElement("div", {
				key: index,
				className: "tod-header-meta",
				"data-tod-block": String(index)
			}, React.createElement("span", null, paragraph.text || ""), React.createElement("span", { className: "tod-header-signer" }, React.createElement("span", null, labels(t).signer), React.createElement("span", { className: "tod-header-signer-name" }, paragraph.signer)));
			const isFirstBody = paragraph.role === "body" && textNonEmpty(paragraph) && !bodySeen.has("body");
			if (isFirstBody) bodySeen.add("body");
			const className = [roleClass(paragraph.role), paragraph.bold || paragraph.role === "heading3" && config?.special?.heading3Bold ? "tod-bold" : ""].filter(Boolean).join(" ");
			return React.createElement("p", {
				key: index,
				className,
				"data-tod-block": String(index),
				style: roleStyle(paragraph.role, config, paragraph)
			}, renderRuns(React, paragraph, isFirstBody && config?.special?.firstParaBold));
		}
		function textNonEmpty(paragraph) {
			return !!(paragraph.text && String(paragraph.text).trim());
		}
		function pageNodes(React, paragraphs, tables, blank, indices, config, t) {
			if (blank) return [React.createElement("p", {
				key: "blank",
				className: "tod-body"
			}, labels(t).blank)];
			const list = indices == null ? paragraphs.map((_, index) => index) : indices.filter((index) => index >= 0 && index < paragraphs.length);
			const firstBodyIndex = paragraphs.findIndex((item) => item && item.role === "body" && textNonEmpty(item) && item.tableIndex == null);
			return list.map((index) => {
				const seen = /* @__PURE__ */ new Set();
				if (firstBodyIndex >= 0 && index !== firstBodyIndex) seen.add("body");
				return blockNode(React, paragraphs[index], tables, index, config, seen, t);
			}).filter(Boolean);
		}
		function samePages(left, right) {
			if (left === right) return true;
			if (!left || !right || left.length !== right.length) return false;
			for (let i = 0; i < left.length; i++) {
				if (left[i].length !== right[i].length) return false;
				for (let j = 0; j < left[i].length; j++) if (left[i][j] !== right[i][j]) return false;
			}
			return true;
		}
		function visibleParagraphs(paragraphs, config) {
			if (!config) return paragraphs;
			return paragraphs.filter((item) => {
				if (!CHROME_ROLES.has(item.role)) return true;
				if ([
					"header_org",
					"header_number",
					"header_signer",
					"red_line"
				].includes(item.role)) return config.header?.enabled !== false;
				if ([
					"footer_line",
					"cc",
					"footer_info"
				].includes(item.role)) return config.footerNote?.enabled !== false;
				return true;
			});
		}
		function pageNumberNode(React, pageIndex, total, config, t) {
			if (!config?.pageNumber?.show) return null;
			const number = pageIndex + 1;
			const odd = number % 2 === 1;
			const align = config.pageNumber.position === "right-left" ? odd ? "right" : "left" : "center";
			const m = config.margins || DEFAULT_CONFIG.margins;
			return React.createElement("div", {
				className: "tod-page-number",
				style: {
					textAlign: align,
					fontFamily: `"${config.pageNumber.font || "宋体"}", serif`,
					left: `${m.left}cm`,
					right: `${m.right}cm`
				}
			}, `— ${number} —`);
		}
		function stampNode(React, pageIndex, total, config, t) {
			if (!config?.special?.stamp) return null;
			if (pageIndex !== (config.special.stampPage > 0 ? config.special.stampPage - 1 : total - 1)) return null;
			if (config.special.stampImage) return React.createElement("img", {
				className: "tod-stamp",
				src: config.special.stampImage,
				alt: labels(t).stamp
			});
			return React.createElement("div", { className: "tod-stamp-placeholder" }, labels(t).slot);
		}
		function A4Preview({ model, zoom, setZoom, Button, print, empty, ZoomControls, zoomLabels, fit = false, onFit, actions, showZoom = true, cssFit = false, config = null, t }) {
			const React = require("react");
			const stageRef = React.useRef(null);
			const measureRef = React.useRef(null);
			const stackRef = React.useRef(null);
			const [pages, setPages] = React.useState([[]]);
			const [stackHeight, setStackHeight] = React.useState(A4_HEIGHT_PX);
			const text = labels(t);
			const cfg = config || DEFAULT_CONFIG;
			const paragraphs = visibleParagraphs(model?.paragraphs ?? [], cfg);
			const tables = model?.tables ?? [];
			const blank = paragraphs.length === 0;
			const effectiveZoom = zoom || 1;
			const padding = pagePadding(cfg);
			const nudgeZoom = (delta) => {
				const next = Math.max(.25, Math.min(2, Number((readPreviewZoom(stageRef.current, cssFit, effectiveZoom) + delta).toFixed(2))));
				if (onFit) onFit(false);
				setZoom(next);
			};
			React.useLayoutEffect(() => {
				if (blank) {
					setPages((prev) => prev.length === 1 && prev[0].length === 0 ? prev : [[]]);
					return;
				}
				const root = measureRef.current;
				if (!root) return;
				const kids = Array.from(root.querySelectorAll("[data-tod-block]"));
				const next = packPages(blockHeightsFromOffsets(kids.map((node) => node.offsetTop), kids.map((node) => node.getBoundingClientRect().height)), contentHeightPx(cfg));
				setPages((prev) => samePages(prev, next) ? prev : next);
			}, [
				model,
				blank,
				paragraphs,
				tables,
				cfg
			]);
			React.useLayoutEffect(() => {
				if (cssFit) return;
				const stack = stackRef.current;
				if (!stack) return;
				const next = stack.offsetHeight || pages.length * 1146.5196850393702;
				setStackHeight((prev) => prev === next ? prev : next);
			}, [
				pages,
				model,
				blank,
				cssFit,
				cfg
			]);
			const scaledWidth = A4_WIDTH_PX * effectiveZoom;
			const scaledHeight = stackHeight * effectiveZoom;
			const zoomControls = !showZoom || blank && empty ? null : ZoomControls ? React.createElement(ZoomControls, {
				zoom: effectiveZoom,
				visible: true,
				labels: zoomLabels || FALLBACK_ZOOM_LABELS,
				fit: {
					label: text.fit,
					selected: !!cssFit || !!fit,
					onSelect: () => {
						if (onFit) onFit(true);
					}
				},
				onZoom: (value) => {
					if (onFit) onFit(false);
					setZoom(value);
				},
				onActiveChange: () => {}
			}) : React.createElement(ZoomToolbar, {
				Button,
				t: (key) => readLabel(t, key),
				fit: !!cssFit,
				zoom: effectiveZoom,
				onFit: () => {
					if (onFit) onFit(true);
				},
				onNudge: nudgeZoom
			});
			const chrome = actions || zoomControls ? React.createElement("div", { "data-tod-a4-toolbar": "" }, actions ? React.createElement("div", { "data-tod-a4-actions": "" }, actions) : null, zoomControls ? React.createElement("div", { "data-tod-a4-zoom-wrap": "" }, zoomControls) : null) : null;
			const visiblePages = blank ? [[]] : clampPageIndices(pages.length ? pages : [[...paragraphs.keys()]], paragraphs.length);
			const pageStyle = { padding };
			const stage = React.createElement("div", {
				ref: stageRef,
				"data-tod-a4-stage": ""
			}, React.createElement("div", {
				ref: measureRef,
				"data-tod-a4-measure": "",
				"aria-hidden": "true",
				style: pageStyle
			}, pageNodes(React, paragraphs, tables, blank, null, cfg, t)), React.createElement("div", {
				"data-tod-a4-scaler": "",
				...cssFit ? { "data-fit": "" } : {},
				style: cssFit ? void 0 : {
					width: `${scaledWidth}px`,
					height: `${scaledHeight}px`
				}
			}, React.createElement("div", {
				ref: stackRef,
				"data-tod-a4-stack": "",
				...cssFit ? { "data-fit": "" } : {},
				style: cssFit ? void 0 : {
					transform: `scale(${effectiveZoom})`,
					transformOrigin: "top left"
				}
			}, visiblePages.map((indices, pageIndex) => React.createElement("div", {
				key: pageIndex,
				"data-tod-a4-page": "",
				...cssFit ? { "data-fit": "" } : {},
				style: pageStyle
			}, pageNodes(React, paragraphs, tables, blank, blank ? null : indices, cfg, t), pageNumberNode(React, pageIndex, visiblePages.length, cfg, t), stampNode(React, pageIndex, visiblePages.length, cfg, t))))));
			return React.createElement("div", {
				"data-tod-a4-wrap": "",
				...print ? { "data-tod-a4-print": "" } : {}
			}, blank && empty ? empty : React.createElement(React.Fragment, null, chrome, stage));
		}
		function PreviewModal({ model, onClose, Button, config, t }) {
			const React = require("react");
			const { Modal } = require("@deepseek-ai/dsh-client-ui-primitives");
			const [zoom, setZoom] = React.useState(.75);
			const [fit, setFit] = React.useState(true);
			const previewRef = React.useRef(null);
			const read = (key) => readLabel(t, key);
			const nudgeZoom = (delta) => {
				const next = Math.max(.25, Math.min(2, Number((readPreviewZoom(previewRef.current, fit, zoom) + delta).toFixed(2))));
				setFit(false);
				setZoom(next);
			};
			return React.createElement(Modal, {
				open: true,
				title: read("previewTitle"),
				closeLabel: read("close"),
				className: "tod-modal-wide tod-modal-preview-shell",
				onClose,
				footer: React.createElement("div", { className: "tod-modal-actions" }, React.createElement(ZoomToolbar, {
					Button,
					t: read,
					fit,
					zoom,
					onFit: () => setFit(true),
					onNudge: nudgeZoom
				}), React.createElement(Button, {
					type: "button",
					variant: "outline",
					onClick: () => printA4(previewRef.current)
				}, read("printPdf")), React.createElement(Button, {
					type: "button",
					variant: "primary",
					onClick: onClose
				}, read("close")))
			}, React.createElement("div", {
				ref: previewRef,
				className: "tod-md-preview tod-modal-preview"
			}, React.createElement(A4Preview, {
				model,
				zoom,
				setZoom,
				Button,
				print: true,
				showZoom: false,
				cssFit: fit,
				config,
				t
			})));
		}
		// src/client/prompts.js
		const TYPE_NAMES = {
			notice: "通知",
			announcement: "公告",
			report: "报告",
			request: "请示",
			reply: "批复",
			opinion: "意见",
			decision: "决定",
			resolution: "决议",
			command: "命令",
			bill: "议案",
			minutes: "会议纪要",
			letter: "函",
			bulletin: "通报",
			notice_public: "公示",
			regulation: "条例",
			work_plan: "工作方案",
			summary: "总结",
			table_sign: "签发单",
			technical: "技术方案"
		};
		const TYPE_FOCUS = {
			minutes: "会议纪要：编号条目多为议题而非标题；日期可用阿拉伯数字；发言人标记按标题处理。",
			report: "报告：标题宜为「关于…的报告」；结语用「特此报告」等，勿用请示用语。",
			request: "请示：一文一事；结语用「妥否，请批示」等请示用语。",
			notice: "通知：标题宜为「关于…的通知」；结语可用「特此通知」。",
			letter: "函：称谓与结语应符合函的往来习惯。"
		};
		function polishPrompt(markdown) {
			return `请将以下 Markdown 润色为规范公文语体，保留 Markdown 结构（标题、列表、表格），不要改写成纯叙述：\n\n${markdown || "（请粘贴待润色文稿）"}`;
		}
		function deaiPrompt(markdown) {
			return `请按公文写作习惯去除 AI 痕迹：少用排比与空泛套话、避免“首先其次最后”机械结构、删掉无信息量形容词、保持短句与具体事项。只输出改写后的 Markdown：\n\n${markdown || "（请粘贴文稿）"}`;
		}
		function concisePrompt(markdown) {
			return `请把以下 Markdown 精简为更短的公文表述：删除重复和空话，保留事项、对象、时限和结论，不要新增事实。只输出改写后的 Markdown：\n\n${markdown || "（请粘贴文稿）"}`;
		}
		function formalPrompt(markdown) {
			return `请把以下 Markdown 改写为正式公文语体：使用机关常用表述，语气郑重、句子完整，保留 Markdown 结构。只输出改写后的 Markdown：\n\n${markdown || "（请粘贴文稿）"}`;
		}
		/** 从校审结果抽出可供 AI 阅读的正文（跳过空白）。 */
		function documentTextFromResult(result, limit = 3500) {
			const text = (result?.model?.paragraphs ?? []).map((item) => String(item?.text ?? "").trim()).filter(Boolean).join("\n");
			if (text.length <= limit) return text;
			return `${text.slice(0, limit)}\n…（正文已截断）`;
		}
		function aiAnalyzePrompt(result) {
			const type = String(result?.type || "notice");
			const typeName = TYPE_NAMES[type] || type;
			const focus = TYPE_FOCUS[type] || "";
			const body = documentTextFromResult(result);
			const known = (result?.issues ?? []).slice(0, 20).map((item, index) => `${index + 1}. [${item.severity || ""}] ${item.name || item.rule_id || ""}：${item.original || ""} → ${item.fix || item.suggestion || ""}`);
			return `你是公文审核助手。请对下列【${typeName}】做语义与写作层面的深度分析，找出规则引擎难以覆盖的问题（用语空泛、逻辑不清、一文多事、错用文种结语、事实含糊等）。不要重复已知规则问题里已经指出的格式项。

${focus ? `文种提示：${focus}\n` : ""}
【已知规则问题】（供参考，勿原样复述）
${known.join("\n") || "（暂无）"}

【文档正文】
${body || "（正文为空）"}

【返回格式】只输出 JSON 对象，不要 Markdown 围栏以外的说明：
{"summary":"一句话总体评价","issues":[{"severity":"high|medium|low","type":"用语|结构|文种|逻辑|其他","location":"位置","original":"原文片段","suggestion":"修改建议","reason":"理由"}]}

要求：
1. 每条问题单独一项；没有问题则 issues 为空数组
2. original 必须摘自正文中的原句或短语，便于回写
3. 只报告真正的问题`;
		}
		function draftPrompt(name) {
			return `请按「${name}」文种起草一份完整公文 Markdown，包含标题、主送、正文、署名与成文日期。`;
		}
		// src/client/session.js
		/** 调用插件 AI 接口；结果由页面自行回填，不再写入太极会话草稿。 */
		async function runAi(action, prompt, selection) {
			const body = {
				action,
				prompt
			};
			const chosen = normalizeSelection(selection);
			if (chosen) {
				body.selection = chosen;
				body.provider = chosen.provider;
				body.model = chosen.model;
				if (chosen.reasoningEffort) body.reasoningEffort = chosen.reasoningEffort;
			}
			const payload = await request("POST", "/api/plugin/taichi_official_doc/ai", body);
			const text = String(payload?.text ?? "").trim();
			if (!text && !Array.isArray(payload?.issues) && payload?.applied == null) throw new Error("模型没有返回可用内容");
			const result = { text };
			if (Array.isArray(payload?.issues)) result.issues = payload.issues;
			if (payload?.summary) result.summary = String(payload.summary);
			if (payload?.model) result.model = payload.model;
			if (payload?.provider) result.provider = payload.provider;
			if (payload?.selection) result.selection = normalizeSelection(payload.selection);
			if (payload?.applied != null) result.applied = payload.applied;
			if (payload?.skipped != null) result.skipped = payload.skipped;
			if (payload?.id) result.id = payload.id;
			if (payload?.type) result.type = payload.type;
			return result;
		}
		const FIELD_OPTIONS = [
			["title.font", "field_title_font"],
			["title.size", "field_title_size"],
			["title.align", "field_title_align"],
			["body.font", "field_body_font"],
			["body.size", "field_body_size"],
			["body.first_line_indent", "field_body_indent"],
			["body.line_spacing", "field_body_line"],
			["signature.font", "field_signature_font"],
			["page.margin_top", "field_margin_top"],
			["page.margin_bottom", "field_margin_bottom"],
			["page.margin_left", "field_margin_left"],
			["page.margin_right", "field_margin_right"]
		];
		const CAT_GOV = "政府机关";
		const CAT_COMMON = "其他常用";
		const CAT_CUSTOM = "自定义";
		const emptyCheckRule = (index = 0, name = "新规则") => ({
			id: `CHK-${String(index + 1).padStart(3, "0")}`,
			name,
			severity: "P1",
			field: "title.font",
			expected: "",
			message: ""
		});
		function categoryOf(item) {
			return item.category || (item.builtin || item.source === "official" ? CAT_GOV : CAT_CUSTOM);
		}
		function buildRulesYaml(name, documentType, checkRules) {
			const lines = [
				`name: ${name}`,
				`document_type: ${documentType}`,
				"structure:",
				"  - title",
				"  - body",
				"  - signature",
				"  - date",
				"check_rules:"
			];
			for (const rule of checkRules) {
				lines.push(`  - id: ${rule.id || "CHK-001"}`);
				lines.push(`    name: ${JSON.stringify(rule.name || "")}`);
				lines.push(`    severity: ${rule.severity || "P1"}`);
				lines.push(`    field: ${rule.field || ""}`);
				lines.push(`    expected: ${JSON.stringify(rule.expected || "")}`);
				lines.push(`    message: ${JSON.stringify(rule.message || "")}`);
			}
			lines.push("fix_rules: []");
			return `${lines.join("\n")}\n`;
		}
		function docMark(React) {
			return React.createElement("span", {
				className: "tod-tpl-mark",
				"aria-hidden": true
			}, React.createElement("svg", {
				viewBox: "0 0 24 24",
				width: 22,
				height: 22,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.6,
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}, React.createElement("path", { d: "M7 3h7l5 5v13H7zM14 3v5h5M9 13h6M9 17h6" })));
		}
		function TemplatesBrowse({ templates, run, busy, notify, Button, setPreviewModel, setShowPreview, setMarkdown, setAiDrafting, controller, refresh, t, aiSelection = null }) {
			const React = require("react");
			const { flushSync } = require("react-dom");
			const { Tooltip, IconUploadOutlineRegular, IconPlusOutlineRegular, IconDeliverDocRegular, IconDownloadOutlineRegular, IconEyeOutlineRegular, IconEllipsisOutlineRegular } = primitives();
			const [category, setCategory] = React.useState("all");
			const [creating, setCreating] = React.useState(false);
			const [busyId, setBusyId] = React.useState(null);
			const government = templates.filter((item) => categoryOf(item) === CAT_GOV);
			const common = templates.filter((item) => categoryOf(item) === CAT_COMMON);
			const custom = templates.filter((item) => categoryOf(item) === CAT_CUSTOM || item.source === "user" || item.builtin === false);
			const chips = [
				{
					value: "all",
					label: fill(t("catCount"), {
						label: t("catAll"),
						n: templates.length
					})
				},
				{
					value: CAT_GOV,
					label: fill(t("catCount"), {
						label: t("catGov"),
						n: government.length
					})
				},
				{
					value: CAT_COMMON,
					label: fill(t("catCount"), {
						label: t("catCommon"),
						n: common.length
					})
				}
			];
			if (custom.length) chips.push({
				value: CAT_CUSTOM,
				label: fill(t("catCount"), {
					label: t("catCustom"),
					n: custom.length
				})
			});
			const list = category === "all" ? templates : category === CAT_CUSTOM ? custom : templates.filter((item) => categoryOf(item) === category);
			const iconBtn = (label, icon, onClick, extra = {}) => React.createElement("span", { className: "tod-icon-btn" }, React.createElement(Tooltip, {
				label,
				side: "bottom"
			}, React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				"aria-label": label,
				icon,
				onClick,
				...extra
			})));
			return React.createElement(PageShell, {
				title: t("templatesTitle"),
				actions: React.createElement("div", {
					className: "tod-page-actions",
					role: "group",
					"aria-label": t("templatesTitle")
				}, iconBtn(t("importTemplate"), React.createElement(IconUploadOutlineRegular, { size: 16 }), () => controller.choose("templates-import"), { variant: "outline" }), React.createElement("span", { className: "tod-icon-btn" }, React.createElement(Tooltip, {
					label: t("createTemplate"),
					side: "bottom"
				}, React.createElement(Button, {
					type: "button",
					variant: "primary",
					size: "sm",
					"aria-label": t("createTemplate"),
					icon: React.createElement(IconPlusOutlineRegular, { size: 16 }),
					onClick: () => setCreating(true)
				})))),
				toolbar: React.createElement(Filters, {
					id: "tod-template-cats",
					label: t("catLabel"),
					value: category,
					options: chips,
					onChange: setCategory
				})
			}, list.length === 0 ? React.createElement(EmptyState, { title: t("emptyCategory") }) : React.createElement("div", { className: "tod-grid" }, list.map((item) => React.createElement("div", {
				key: item.id,
				className: "tod-card tod-tpl-card"
			}, React.createElement("div", { className: "tod-tpl-card-head" }, docMark(React), React.createElement("span", { className: "tod-badge" }, item.has_rules ? t("configured") : t("incomplete"))), React.createElement("h2", null, item.name), item.description ? React.createElement("p", null, item.description) : null, React.createElement("div", { className: "tod-tpl-actions" }, React.createElement(Button, {
				type: "button",
				variant: "primary",
				size: "sm",
				className: "tod-tpl-primary",
				disabled: !!busyId || busy,
				icon: React.createElement(IconDeliverDocRegular, { size: 14 }),
				onClick: () => {
					if (busyId || busy) return;
					setBusyId(item.id);
					run(() => request("POST", "/api/plugin/taichi_official_doc/templates/apply", { id: item.id }).then((file) => {
						flushSync(() => setPreviewModel(file.model));
						controller.choose("arrange");
						return file;
					})).finally(() => setBusyId(null));
				}
			}, busyId === item.id ? t("processing") : t("liveLayout")), React.createElement("div", {
				className: "tod-tpl-icon-group",
				role: "group"
			}, iconBtn(t("downloadTemplate"), React.createElement(IconDownloadOutlineRegular, { size: 16 }), () => run(() => request("POST", "/api/plugin/taichi_official_doc/templates/apply", { id: item.id }).then((file) => {
				download(file);
				return file;
			}), { success: t("downloadedOk") }), { disabled: !!busyId || busy }), iconBtn(t("viewDetail"), React.createElement(IconEyeOutlineRegular, { size: 16 }), () => run(() => request("POST", "/api/plugin/taichi_official_doc/templates/apply", { id: item.id }).then((file) => {
				setPreviewModel(file.model);
				setShowPreview(true);
				return file;
			})), { disabled: !!busyId || busy }), React.createElement("span", { className: "tod-icon-btn" }, React.createElement(OverflowMenu, {
				label: t("more"),
				variant: "ghost",
				icon: React.createElement(IconEllipsisOutlineRegular, { size: 16 }),
				items: [
					{
						id: "rules",
						label: t("editRules"),
						onSelect: () => controller.choose("templates-rules", item.id)
					},
					{
						id: "draft",
						label: t("aiDraft"),
						disabled: busy,
						onSelect: () => {
							if (busy) return;
							setMarkdown?.("");
							setPreviewModel?.(null);
							setAiDrafting?.(true);
							controller?.choose?.("markdown");
							run(() => runAi("draft", draftPrompt(item.name), aiSelection).then((payload) => {
								setMarkdown?.(payload.text);
								return payload;
							}).finally(() => setAiDrafting?.(false)));
						}
					},
					!item.builtin && item.source !== "official" ? {
						id: "delete",
						label: t("delete"),
						danger: true,
						onSelect: () => run(() => request("POST", "/api/plugin/taichi_official_doc/templates/delete", { id: item.id }).then((value) => {
							refresh?.();
							return value;
						}), { success: t("deletedOk") })
					} : null
				]
			}))))))), React.createElement(CreateTemplateDialog, {
				open: creating,
				Button,
				run,
				refresh,
				t,
				onClose: () => setCreating(false)
			}));
		}
		function CreateTemplateDialog({ open, Button, run, refresh, onClose, t }) {
			const React = require("react");
			const { Input } = primitives();
			const [step, setStep] = React.useState(1);
			const [name, setName] = React.useState("");
			const [documentType, setDocumentType] = React.useState("");
			const [description, setDescription] = React.useState("");
			const [icon, setIcon] = React.useState("");
			const [customRules, setCustomRules] = React.useState(false);
			const [rules, setRules] = React.useState(() => [emptyCheckRule(0)]);
			const [busy, setBusy] = React.useState(false);
			React.useEffect(() => {
				if (!open) return;
				setStep(1);
				setBusy(false);
				setRules([emptyCheckRule(0, t("newRule"))]);
			}, [open, t]);
			const ready = name.trim() && documentType.trim() && description.trim();
			const rulesReady = !customRules || rules.every((rule) => rule.field && rule.expected && rule.message);
			const submit = () => {
				if (!ready || !rulesReady || busy) return;
				setBusy(true);
				const payload = {
					name: name.trim(),
					id: documentType.trim(),
					description: description.trim(),
					icon: icon || "📄",
					category: CAT_CUSTOM,
					rules: customRules ? buildRulesYaml(name.trim(), documentType.trim(), rules) : void 0,
					check_rules: customRules ? rules : void 0
				};
				run(() => request("POST", "/api/plugin/taichi_official_doc/templates/create", payload).then((value) => {
					refresh?.();
					onClose();
					return value;
				}).finally(() => setBusy(false)), { success: t("createdOk") });
			};
			const footer = step === 1 ? modalActions([React.createElement(Button, {
				key: "cancel",
				type: "button",
				variant: "outline",
				disabled: busy,
				onClick: onClose
			}, t("cancel")), customRules ? React.createElement(Button, {
				key: "next",
				type: "button",
				variant: "primary",
				disabled: !ready,
				onClick: () => setStep(2)
			}, t("nextRules")) : React.createElement(Button, {
				key: "done",
				type: "button",
				variant: "primary",
				disabled: busy || !ready,
				onClick: submit
			}, busy ? t("creating") : t("createDone"))]) : modalActions([React.createElement(Button, {
				key: "back",
				type: "button",
				variant: "outline",
				disabled: busy,
				onClick: () => setStep(1)
			}, t("prevStep")), React.createElement(Button, {
				key: "done",
				type: "button",
				variant: "primary",
				disabled: busy || !rulesReady,
				onClick: submit
			}, busy ? t("creating") : t("createDone"))]);
			return React.createElement(AppModal, {
				open,
				title: step === 1 ? t("createStep1") : t("createStep2"),
				description: step === 1 ? t("createStep1Hint") : fill(t("createStep2Hint"), { name }),
				closeLabel: t("close"),
				wide: step === 2,
				footer,
				onClose: () => {
					if (!busy) onClose();
				}
			}, step === 1 ? React.createElement(React.Fragment, null, React.createElement(Field, { label: t("fieldName") }, React.createElement(Input, {
				value: name,
				required: true,
				placeholder: t("fieldNamePh"),
				onChange: (event) => setName(event.target.value)
			})), React.createElement(Field, { label: t("fieldTypeId") }, React.createElement(Input, {
				value: documentType,
				required: true,
				placeholder: t("fieldTypePh"),
				onChange: (event) => setDocumentType(event.target.value)
			})), React.createElement(Field, { label: t("fieldDesc") }, React.createElement("textarea", {
				value: description,
				required: true,
				placeholder: t("fieldDescPh"),
				onChange: (event) => setDescription(event.target.value)
			})), React.createElement(Field, { label: t("fieldIcon") }, React.createElement(Input, {
				value: icon,
				maxLength: 2,
				onChange: (event) => setIcon(event.target.value)
			})), React.createElement("label", { className: "tod-check" }, React.createElement("input", {
				type: "checkbox",
				checked: customRules,
				onChange: (event) => setCustomRules(event.target.checked)
			}), t("customRules"))) : React.createElement(React.Fragment, null, rules.map((rule, index) => React.createElement("div", {
				key: rule.id || index,
				className: "tod-rule-row"
			}, React.createElement("div", { className: "tod-review-row" }, React.createElement("strong", null, fill(t("ruleN"), { n: index + 1 })), rules.length > 1 ? React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				onClick: () => setRules(rules.filter((_, i) => i !== index))
			}, t("delete")) : null), React.createElement("div", { className: "tod-cfg-grid" }, React.createElement(Field, { label: t("ruleName") }, React.createElement(Input, {
				value: rule.name,
				onChange: (event) => setRules(patchRule(rules, index, "name", event.target.value))
			})), React.createElement(Field, { label: t("severity") }, React.createElement("select", {
				value: rule.severity,
				"aria-label": t("severity"),
				onChange: (event) => setRules(patchRule(rules, index, "severity", event.target.value))
			}, React.createElement("option", { value: "P0" }, t("sevP0")), React.createElement("option", { value: "P1" }, t("sevP1")), React.createElement("option", { value: "P2" }, t("sevP2")))), React.createElement(Field, { label: t("field") }, React.createElement("select", {
				value: rule.field,
				"aria-label": t("field"),
				onChange: (event) => setRules(patchRule(rules, index, "field", event.target.value))
			}, FIELD_OPTIONS.map(([value, key]) => React.createElement("option", {
				key: value,
				value
			}, t(key))))), React.createElement(Field, { label: t("expected") }, React.createElement(Input, {
				value: rule.expected,
				onChange: (event) => setRules(patchRule(rules, index, "expected", event.target.value))
			}))), React.createElement(Field, { label: t("message") }, React.createElement(Input, {
				value: rule.message,
				onChange: (event) => setRules(patchRule(rules, index, "message", event.target.value))
			})))), React.createElement(Button, {
				type: "button",
				variant: "outline",
				size: "sm",
				onClick: () => setRules([...rules, emptyCheckRule(rules.length, t("newRule"))])
			}, t("addRule"))));
		}
		function patchRule(rules, index, key, value) {
			return rules.map((rule, i) => i === index ? {
				...rule,
				[key]: value
			} : rule);
		}
		function ImportTemplate({ types, run, busy, notify, Button, controller, refresh, t }) {
			const React = require("react");
			const { Input } = primitives();
			const inputRef = React.useRef(null);
			const [file, setFile] = React.useState(null);
			const [result, setResult] = React.useState(null);
			const [templateName, setTemplateName] = React.useState("");
			const [documentType, setDocumentType] = React.useState("");
			const [drag, setDrag] = React.useState(false);
			const pickFile = (chosen) => {
				if (!chosen) return;
				if (!/\.docx$/i.test(chosen.name)) {
					notify?.error?.(t("extractDropHint"));
					return;
				}
				setFile(chosen);
				setResult(null);
			};
			const extract = () => {
				if (!file || busy) return;
				file.arrayBuffer().then((buffer) => run(() => request("POST", "/api/plugin/taichi_official_doc/templates/extract", {
					filename: file.name,
					name: file.name.replace(/\.docx$/i, ""),
					bytes: Array.from(new Uint8Array(buffer))
				}).then((payload) => {
					setResult(payload);
					setTemplateName(payload.template_name || payload.name || "");
					setDocumentType(payload.document_type || payload.id || "");
					return payload;
				}), { success: t("extractedOk") }));
			};
			const save = () => {
				if (!result || !templateName.trim() || !documentType.trim()) return;
				run(() => request("POST", "/api/plugin/taichi_official_doc/templates/create", {
					name: templateName.trim(),
					id: documentType.trim(),
					description: result.description || fill(t("extractDesc"), { name: templateName.trim() }),
					category: CAT_CUSTOM,
					icon: "📋",
					rules: result.rules || result.yaml_preview,
					yaml_content: result.yaml_content
				}).then((value) => {
					refresh?.();
					controller.choose("templates");
					return value;
				}), { success: t("createdOk") });
			};
			return React.createElement(PageShell, { title: t("importTitle") }, React.createElement("div", { className: "tod-card" }, React.createElement("div", {
				className: "tod-drop",
				role: "button",
				tabIndex: 0,
				"data-active": drag ? "true" : "false",
				onClick: () => inputRef.current?.click(),
				onKeyDown: (event) => {
					if (event.key === "Enter" || event.key === " ") {
						event.preventDefault();
						inputRef.current?.click();
					}
				},
				onDragOver: (event) => {
					event.preventDefault();
					setDrag(true);
				},
				onDragLeave: () => setDrag(false),
				onDrop: (event) => {
					event.preventDefault();
					setDrag(false);
					pickFile(event.dataTransfer.files?.[0]);
				}
			}, React.createElement("input", {
				ref: inputRef,
				className: "tod-file-input",
				type: "file",
				accept: ".docx",
				"aria-label": t("extractAria"),
				onChange: (event) => pickFile(event.target.files?.[0])
			}), file ? React.createElement(React.Fragment, null, React.createElement("strong", { className: "tod-drop-title" }, file.name), React.createElement("span", { className: "tod-drop-hint" }, `${(file.size / 1024).toFixed(1)} KB`)) : React.createElement(React.Fragment, null, React.createElement("strong", { className: "tod-drop-title" }, t("extractDrop")), React.createElement("span", { className: "tod-drop-hint" }, t("extractDropHint")))), React.createElement("div", { className: "tod-actions" }, React.createElement(Button, {
				type: "button",
				variant: "primary",
				disabled: !file || busy,
				onClick: extract
			}, busy ? t("processing") : t("extractAction")))), result ? React.createElement(React.Fragment, null, React.createElement("div", { className: "tod-card tod-section" }, React.createElement("div", { className: "tod-section-head" }, React.createElement("h2", null, t("extracted")), React.createElement("span", { className: "tod-badge" }, fill(t("rulesCount"), {
				check: result.check_rules_count || 0,
				fix: result.fix_rules_count || 0
			}))), React.createElement("div", { className: "tod-format-grid" }, Object.entries(result.format_info || {}).map(([key, info]) => React.createElement("div", {
				key,
				className: "tod-format-chip"
			}, React.createElement("strong", null, info.label || key), React.createElement("span", null, info.format || ""), info.count ? React.createElement("span", null, fill(t("segmentCount"), { n: info.count })) : null))), React.createElement("details", null, React.createElement("summary", null, t("yamlDetails")), React.createElement("pre", { className: "tod-yaml" }, result.yaml_preview || result.rules || ""))), React.createElement("div", { className: "tod-card tod-section" }, React.createElement("h2", null, t("saveCustom")), React.createElement("div", { className: "tod-cfg-grid" }, React.createElement(Field, { label: t("templateName") }, React.createElement(Input, {
				value: templateName,
				onChange: (event) => setTemplateName(event.target.value)
			})), React.createElement(Field, { label: t("typeId") }, React.createElement(Input, {
				value: documentType,
				list: "tod-doc-types",
				placeholder: t("typePlaceholder"),
				onChange: (event) => setDocumentType(event.target.value)
			}))), React.createElement("datalist", { id: "tod-doc-types" }, (types || []).map((item) => React.createElement("option", {
				key: item.id,
				value: item.id
			}, item.name || item.id))), React.createElement("div", { className: "tod-actions" }, React.createElement(Button, {
				type: "button",
				variant: "primary",
				disabled: busy || !templateName.trim() || !documentType.trim(),
				onClick: save
			}, busy ? t("processing") : t("saveRules"))))) : null);
		}
		function TemplateRulesEdit({ templateId, templates, run, busy, notify, Button, controller, refresh, t }) {
			const React = require("react");
			const meta = (templates || []).find((item) => item.id === templateId);
			const [yamlText, setYamlText] = React.useState("");
			const [loading, setLoading] = React.useState(true);
			const [loadFailed, setLoadFailed] = React.useState(false);
			React.useEffect(() => {
				if (!templateId) return;
				let cancelled = false;
				setLoading(true);
				setLoadFailed(false);
				request("GET", `/api/plugin/taichi_official_doc/templates/rule?id=${encodeURIComponent(templateId)}`).then((payload) => {
					if (cancelled) return;
					setYamlText(payload.yaml_text || "");
					setLoading(false);
				}).catch((err) => {
					if (cancelled) return;
					setLoadFailed(true);
					setLoading(false);
					notify?.error?.(err instanceof Error ? err.message : t("loadFailed"));
				});
				return () => {
					cancelled = true;
				};
			}, [
				templateId,
				t,
				notify
			]);
			if (!templateId) return React.createElement(PageShell, {
				title: t("templates-rules"),
				actions: React.createElement(Button, {
					type: "button",
					variant: "outline",
					onClick: () => controller.choose("templates")
				}, t("back"))
			}, React.createElement(EmptyState, { title: t("noTemplate") }));
			return React.createElement(PageShell, {
				title: fill(t("rulesEditTitle"), { name: meta?.name || templateId }),
				actions: React.createElement(React.Fragment, null, React.createElement(Button, {
					type: "button",
					variant: "ghost",
					onClick: () => controller.choose("templates")
				}, t("back")), React.createElement(Button, {
					type: "button",
					variant: "primary",
					disabled: loading || loadFailed || busy,
					onClick: () => run(() => request("POST", "/api/plugin/taichi_official_doc/templates/rules", {
						id: templateId,
						rules: yamlText
					}).then((value) => {
						refresh?.();
						return value;
					}), { success: t("savedOk") })
				}, busy ? t("processing") : t("save")))
			}, React.createElement("div", { className: "tod-card tod-rule-meta" }, React.createElement("div", null, React.createElement("span", null, t("templateNameLabel")), React.createElement("strong", null, meta?.name || templateId)), React.createElement("div", null, React.createElement("span", null, t("docTypeLabel")), React.createElement("strong", null, templateId))), loading ? React.createElement(LoadingState, { text: t("loadingRules") }) : loadFailed ? React.createElement(EmptyState, { title: t("loadFailed") }) : React.createElement("textarea", {
				className: "tod-yaml-edit",
				"aria-label": t("yamlAria"),
				value: yamlText,
				onChange: (event) => setYamlText(event.target.value)
			}));
		}
		function RulesManage({ Button, run, busy, notify, refresh, t }) {
			const React = require("react");
			const { Input } = primitives();
			const [source, setSource] = React.useState("all");
			const [rules, setRules] = React.useState([]);
			const [loading, setLoading] = React.useState(true);
			const [detail, setDetail] = React.useState(null);
			const [importOpen, setImportOpen] = React.useState(false);
			const [importKey, setImportKey] = React.useState("");
			const [importYaml, setImportYaml] = React.useState("");
			const load = React.useCallback(() => {
				setLoading(true);
				request("GET", `/api/plugin/taichi_official_doc/rules?source=${encodeURIComponent(source)}`).then((payload) => {
					setRules(payload.rules || []);
					setLoading(false);
				}).catch((error) => {
					setRules([]);
					setLoading(false);
					notify?.error?.(error instanceof Error ? error.message : t("loadFailed"));
				});
			}, [
				source,
				notify,
				t
			]);
			React.useEffect(() => {
				load();
			}, [load]);
			const exportRuleFile = (rule) => run(() => request("POST", "/api/plugin/taichi_official_doc/rules/export", {
				key: rule.key,
				source_type: rule.source_type
			}).then((payload) => {
				const blob = new Blob([payload.yaml_text || ""], { type: "text/yaml" });
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = `${rule.key}.yaml`;
				a.click();
				URL.revokeObjectURL(url);
				return payload;
			}), { success: t("downloadedOk") });
			const sourceName = (value) => value === "official" ? t("sourceOfficial") : t("sourceUser");
			return React.createElement(PageShell, {
				title: t("rulesTitle"),
				actions: React.createElement(Button, {
					type: "button",
					variant: "outline",
					onClick: () => setImportOpen(true)
				}, t("importRules")),
				toolbar: React.createElement(Filters, {
					id: "tod-rule-source",
					label: t("sourceLabel"),
					value: source,
					options: [
						{
							value: "all",
							label: t("sourceAll")
						},
						{
							value: "official",
							label: t("sourceOfficial")
						},
						{
							value: "user",
							label: t("sourceUser")
						}
					],
					onChange: setSource
				})
			}, loading ? React.createElement(LoadingState, { text: t("loading") }) : rules.length === 0 ? React.createElement(EmptyState, {
				title: t("emptyRules"),
				hint: t("emptyRulesHint")
			}) : React.createElement("div", { className: "tod-grid" }, rules.map((rule) => React.createElement("div", {
				key: `${rule.source_type}-${rule.key}`,
				className: "tod-card tod-tpl-card"
			}, React.createElement("div", { className: "tod-tpl-card-head" }, React.createElement("span", { className: `tod-badge tod-source-${rule.source_type}` }, sourceName(rule.source_type)), React.createElement("span", { className: "tod-badge" }, rule.enabled ? t("enabled") : t("disabled"))), React.createElement("h2", null, rule.name), React.createElement("p", null, fill(t("keyLabel"), { key: rule.key })), React.createElement("p", null, fill(t("sizeLabel"), { size: (rule.size / 1024).toFixed(2) })), React.createElement("div", { className: "tod-tpl-actions" }, React.createElement(Button, {
				type: "button",
				variant: "outline",
				size: "sm",
				disabled: busy,
				onClick: () => request("GET", `/api/plugin/taichi_official_doc/rules/item?key=${encodeURIComponent(rule.key)}&source_type=${encodeURIComponent(rule.source_type)}`).then(setDetail).catch((error) => {
					setDetail(null);
					notify?.error?.(error instanceof Error ? error.message : t("loadFailed"));
				})
			}, t("view")), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				disabled: busy,
				onClick: () => exportRuleFile(rule)
			}, t("export")), rule.source_type === "user" ? React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				disabled: busy,
				onClick: () => run(() => request("POST", "/api/plugin/taichi_official_doc/rules/delete", { key: rule.key }).then((value) => {
					load();
					refresh?.();
					return value;
				}), { success: t("deletedOk") })
			}, t("delete")) : null)))), React.createElement(AppModal, {
				open: !!detail,
				title: t("ruleDetail"),
				closeLabel: t("close"),
				wide: true,
				onClose: () => setDetail(null),
				footer: modalActions(React.createElement(Button, {
					type: "button",
					variant: "outline",
					onClick: () => setDetail(null)
				}, t("close")))
			}, detail ? React.createElement(React.Fragment, null, React.createElement("p", null, fill(t("keyLabel"), { key: detail.key })), React.createElement("p", null, fill(t("ruleType"), { type: sourceName(detail.source_type) })), detail.content?.name ? React.createElement("p", null, fill(t("ruleNameLine"), { name: detail.content.name })) : null, detail.content?.check_rules ? React.createElement(React.Fragment, null, React.createElement("h2", null, fill(t("checkRules"), { n: detail.content.check_rules.length })), detail.content.check_rules.slice(0, 12).map((rule, index) => React.createElement("div", {
				key: index,
				className: "tod-rule-row"
			}, React.createElement("strong", null, rule.name || rule.id), React.createElement("span", null, rule.message || "")))) : null, detail.content?.fix_rules ? React.createElement("p", null, fill(t("fixRules"), { n: detail.content.fix_rules.length })) : null) : null), React.createElement(AppModal, {
				open: importOpen,
				title: t("importRules"),
				closeLabel: t("close"),
				onClose: () => setImportOpen(false),
				footer: modalActions([React.createElement(Button, {
					key: "cancel",
					type: "button",
					variant: "outline",
					onClick: () => setImportOpen(false)
				}, t("cancel")), React.createElement(Button, {
					key: "import",
					type: "button",
					variant: "primary",
					disabled: busy,
					onClick: () => run(() => request("POST", "/api/plugin/taichi_official_doc/rules/import", {
						key: importKey.trim(),
						yaml_text: importYaml
					}).then((value) => {
						setImportOpen(false);
						setImportKey("");
						setImportYaml("");
						load();
						refresh?.();
						return value;
					}), { success: t("importedOk") })
				}, busy ? t("processing") : t("importAction"))])
			}, React.createElement(Field, { label: t("importKey") }, React.createElement(Input, {
				value: importKey,
				placeholder: t("importKeyPh"),
				onChange: (event) => setImportKey(event.target.value)
			})), React.createElement(Field, { label: t("yamlContent") }, React.createElement("textarea", {
				value: importYaml,
				placeholder: t("yamlPlaceholder"),
				onChange: (event) => setImportYaml(event.target.value)
			}))));
		}
		function About({ meta, t }) {
			const React = require("react");
			return React.createElement(PageShell, { title: t("aboutTitle") }, React.createElement("div", { className: "tod-about" }, React.createElement("p", null, fill(t("aboutDesc"), { version: meta?.version || "" })), React.createElement("p", null, t("aboutBody1")), React.createElement("p", null, t("aboutBody2")), React.createElement("p", null, t("aboutBody3")), React.createElement("p", null, fill(t("aboutRules"), { n: meta?.rules ?? "-" })), React.createElement("p", null, t("aboutTemplates"))));
		}
		// dsh/markdown-serialize.js
		const MD_CHROME_ROLES = /* @__PURE__ */ new Set([
			"header_org",
			"header_number",
			"header_signer",
			"red_line",
			"footer_line",
			"footer_info",
			"cc",
			"colophon"
		]);
		/** 将预览 model 反序列化为 Markdown，供编排页回 Markdown 编辑区。跳过版头/版记等 chrome。 */
		function modelToMarkdown(model) {
			const paragraphs = model?.paragraphs ?? [];
			const tables = model?.tables ?? [];
			const lines = [];
			let skipBlankAfterTitle = false;
			for (const paragraph of paragraphs) {
				if (MD_CHROME_ROLES.has(paragraph.role)) continue;
				if (paragraph.tableIndex != null) {
					const table = tables[paragraph.tableIndex];
					if (table) {
						if (lines.length && lines[lines.length - 1] !== "") lines.push("");
						lines.push(...tableToMarkdown(table), "");
					}
					skipBlankAfterTitle = false;
					continue;
				}
				if (!String(paragraph.text ?? "").trim()) {
					if (skipBlankAfterTitle && paragraph.role === "body") {
						skipBlankAfterTitle = false;
						continue;
					}
					continue;
				}
				skipBlankAfterTitle = false;
				const inline = inlineToMarkdown(paragraph);
				if (paragraph.role === "title") {
					lines.push(`# ${inline}`);
					skipBlankAfterTitle = true;
					continue;
				}
				const heading = /^heading([1-4])$/.exec(paragraph.role || "");
				if (heading) {
					lines.push(`${"#".repeat(Number(heading[1]) + 1)} ${inline}`);
					continue;
				}
				lines.push(inline);
			}
			while (lines.length && lines[lines.length - 1] === "") lines.pop();
			return lines.join("\n");
		}
		function inlineToMarkdown(paragraph) {
			if (Array.isArray(paragraph.runs) && paragraph.runs.length) return paragraph.runs.map((run) => {
				const chunk = String(run.text ?? "");
				return run.bold ? `**${chunk}**` : chunk;
			}).join("");
			const text = String(paragraph.text ?? "");
			return paragraph.bold ? `**${text}**` : text;
		}
		function tableToMarkdown(table) {
			const headers = (table.headers || []).map((cell) => String(cell ?? "").replace(/\|/g, "\\|"));
			const rows = table.rows || [];
			if (!headers.length) return [];
			const escape = (cell) => String(cell ?? "").replace(/\|/g, "\\|");
			return [
				`| ${headers.join(" | ")} |`,
				`| ${headers.map(() => "---").join(" | ")} |`,
				...rows.map((row) => `| ${(row || []).map(escape).join(" | ")} |`)
			];
		}
		// dsh/roles.js
		/** 段落角色识别。docx 读取与 Markdown 解析共用，避免两套规则分叉。 */
		const HEADINGS = [
			[/^(?:一|二|三|四|五|六|七|八|九|十)、/, "heading1"],
			[/^（[一二三四五六七八九十]+）/, "heading2"],
			[/^[0-9]+[.、]/, "heading3"],
			[/^（[0-9]+）/, "heading4"]
		];
		function inferRole(text, align = "left", size = 0) {
			const value = String(text ?? "").trim();
			if (!value) return { role: "empty" };
			if (align === "center" && size >= 20 || /^(关于|关于.*的).{1,40}(通知|报告|请示|意见|方案|办法)$/.test(value)) return { role: "title" };
			for (const [pattern, role] of HEADINGS) if (pattern.test(value)) return {
				role,
				level: Number(role.slice(-1))
			};
			if (/^(?:附件(?:[：:]|\d)|（此件公开发布）)/.test(value)) return { role: "attachment" };
			if (/^抄送[:：]/.test(value)) return { role: "cc" };
			if (/^(?:印发机关|印发日期|印发份数)[:：]/.test(value) || /^印发/.test(value)) return { role: "colophon" };
			if (/(?:发|字|办|函|厅)[〔\[【]\d{4}[〕\]】]\d+号/.test(value)) return { role: "documentNumber" };
			if (/^签发人[:：]/.test(value)) return { role: "issuer" };
			if (/^(?:[\u4e00-\u9fff、]{1,12}[:：]|各有关单位[:：])$/.test(value)) return { role: "recipient" };
			if (/\d{4}年\d{1,2}月\d{1,2}日$/.test(value)) return { role: "date" };
			if (align === "right" && value.length <= 40) return { role: "signature" };
			if (align == null && value.length <= 30 && !/[。！？]$/.test(value)) return { role: "signature" };
			return { role: "body" };
		}
		// dsh/markdown-parse.js
		/** Markdown → 预览模型（浏览器与 Node 共用，无 Node / yaml 依赖）。 */
		const MD_HR_RE = /^[-*_]{3,}$/;
		const MD_CODE_FENCE_RE = /^`{3,}/;
		const MD_LINK_RE = /\[([^\]]+)\]\([^)]+\)/g;
		const MD_HTML_BR_RE = /<br\s*\/?>/gi;
		function parseMarkdown(markdown, type = "notice") {
			const lines = String(markdown ?? "").replace(/\r\n/g, "\n").split("\n");
			const paragraphs = [];
			const tables = [];
			let index = 0;
			let inCode = false;
			while (index < lines.length) {
				const text = lines[index].trim();
				if (MD_CODE_FENCE_RE.test(text)) {
					inCode = !inCode;
					index += 1;
					continue;
				}
				if (inCode) {
					index += 1;
					continue;
				}
				if (!text || MD_HR_RE.test(text)) {
					index += 1;
					continue;
				}
				if (text.includes("|") && index + 1 < lines.length && /^\|?\s*:?-{3,}/.test(lines[index + 1].trim())) {
					const headers = splitRow(text);
					index += 2;
					const rows = [];
					while (index < lines.length && lines[index].includes("|")) rows.push(splitRow(lines[index++].trim()).map((cell) => stripMd(cell)));
					tables.push({
						headers: headers.map((cell) => stripMd(cell)),
						rows
					});
					paragraphs.push({
						role: "body",
						text: `[表格 ${headers.map((cell) => stripMd(cell)).join(" / ")}]`,
						font: "仿宋_GB2312",
						size: 16,
						align: "left",
						tableIndex: tables.length - 1
					});
					continue;
				}
				const heading = text.match(/^(#{1,6})\s+(.*)$/);
				if (heading) {
					const level = heading[1].length;
					const inline = takeInline(heading[2]);
					if (level === 1) {
						paragraphs.push({
							role: "title",
							text: inline.text,
							font: "方正小标宋简体",
							size: 22,
							align: "center",
							runs: inline.runs
						});
						paragraphs.push({
							role: "body",
							text: "",
							font: "仿宋_GB2312",
							size: 16,
							align: "justify",
							line: 28.95
						});
					} else {
						const headingLevel = Math.min(level - 1, 4);
						const font = headingLevel === 1 ? "黑体" : headingLevel === 2 ? "楷体_GB2312" : "仿宋_GB2312";
						paragraphs.push({
							role: `heading${headingLevel}`,
							headingLevel,
							text: inline.text,
							font,
							size: 16,
							align: "left",
							runs: inline.runs,
							...headingLevel === 3 ? { bold: true } : {}
						});
					}
					index += 1;
					continue;
				}
				const list = text.match(/^[-*+]\s+(.*)$/);
				if (list) {
					const inline = takeInline(list[1]);
					paragraphs.push({
						role: "body",
						text: inline.text,
						font: "仿宋_GB2312",
						size: 16,
						align: "justify",
						line: 28.95,
						firstLineIndent: 2,
						leftIndent: 2,
						runs: inline.runs,
						...inline.bold ? { bold: true } : {}
					});
					index += 1;
					continue;
				}
				const inline = takeInline(text);
				const para = roleFromText(inline.text, "left", inline.bold);
				para.runs = inline.runs;
				paragraphs.push(para);
				index += 1;
			}
			splitInlineTitles(paragraphs);
			promoteTrailingSignatures(paragraphs);
			return {
				type,
				page: standardPage(),
				paragraphs,
				tables,
				meta: {
					type,
					layoutProfile: "formal"
				}
			};
		}
		/** 日期前的短行提升为署名，避免全文 align=null 误伤短正文。 */
		function promoteTrailingSignatures(paragraphs) {
			for (let i = 0; i < paragraphs.length; i++) {
				if (paragraphs[i].role !== "date") continue;
				const prev = paragraphs[i - 1];
				if (!prev || prev.role !== "body" || prev.tableIndex != null) continue;
				const text = String(prev.text ?? "").trim();
				if (!text || text.length > 40 || /[。！？]$/.test(text)) continue;
				paragraphs[i - 1] = {
					role: "signature",
					text,
					font: "仿宋_GB2312",
					size: 16,
					align: "right"
				};
			}
		}
		function splitInlineTitles(paragraphs) {
			for (let i = 0; i < paragraphs.length; i++) {
				const para = paragraphs[i];
				if (para.role !== "title") continue;
				const match = String(para.text || "").match(/^(.{2,60}[。；])\s*(.{4,})$/);
				if (!match) continue;
				para.text = match[1].replace(/[。；]$/, "");
				para.runs = [{
					text: para.text,
					bold: false
				}];
				paragraphs.splice(i + 1, 0, {
					role: "body",
					text: match[2],
					font: "仿宋_GB2312",
					size: 16,
					align: "justify",
					line: 28.95,
					firstLineIndent: 2,
					runs: [{
						text: match[2],
						bold: false
					}]
				});
				break;
			}
		}
		function takeInline(text) {
			let raw = String(text ?? "").replace(MD_HTML_BR_RE, "").replace(MD_LINK_RE, "$1");
			const runs = [];
			const pattern = /(\*\*[^*]+\*\*|__[^_]+__)/g;
			let last = 0;
			let match;
			let anyBold = false;
			while (match = pattern.exec(raw)) {
				if (match.index > last) {
					const chunk = stripMd(raw.slice(last, match.index));
					if (chunk) runs.push({
						text: chunk,
						bold: false
					});
				}
				const inner = stripMd(match[0].replace(/^\*\*|\*\*$/g, "").replace(/^__|__$/g, ""));
				if (inner) {
					runs.push({
						text: inner,
						bold: true
					});
					anyBold = true;
				}
				last = match.index + match[0].length;
			}
			if (last < raw.length) {
				const chunk = stripMd(raw.slice(last));
				if (chunk) runs.push({
					text: chunk,
					bold: false
				});
			}
			const plain = stripMd(raw);
			if (!runs.length && plain) runs.push({
				text: plain,
				bold: false
			});
			return {
				text: plain,
				bold: anyBold && runs.length === 1,
				runs
			};
		}
		function splitRow(line) {
			return line.replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => stripMd(cell.trim()));
		}
		function stripMd(text) {
			return String(text).replace(/\*\*(.*?)\*\*/g, "$1").replace(/\*(.*?)\*/g, "$1").replace(/`([^`]+)`/g, "$1");
		}
		function roleFromText(text, align = "left", bold = false) {
			const value = String(text ?? "").trim();
			const role = inferRole(value, align).role;
			const heading = /^heading([1-4])$/.exec(role);
			if (heading) {
				const level = Number(heading[1]);
				return {
					role,
					headingLevel: level,
					text: value,
					font: level === 1 ? "黑体" : level === 2 ? "楷体_GB2312" : "仿宋_GB2312",
					size: 16,
					align: "left",
					...level === 3 || bold ? { bold: true } : {}
				};
			}
			const styled = {
				title: {
					font: "方正小标宋简体",
					size: 22,
					align: "center"
				},
				issuer: {
					font: "楷体_GB2312",
					size: 16,
					align: "right"
				},
				date: {
					font: "仿宋_GB2312",
					size: 16,
					align: "right"
				},
				signature: {
					font: "仿宋_GB2312",
					size: 16,
					align: "right"
				}
			}[role];
			if (styled) return {
				role,
				text: value,
				...styled,
				...bold ? { bold: true } : {}
			};
			if (role === "body") return {
				role,
				text: value,
				font: "仿宋_GB2312",
				size: 16,
				align: "justify",
				line: 28,
				firstLineIndent: 2,
				...bold ? { bold: true } : {}
			};
			return {
				role,
				text: value,
				font: "仿宋_GB2312",
				size: 16,
				align: "left",
				...bold ? { bold: true } : {}
			};
		}
		function standardPage() {
			return {
				widthMm: 210,
				heightMm: 297,
				top: 37,
				bottom: 35,
				left: 28,
				right: 26
			};
		}
		// src/client/arrange-order.js
		/** 红线、版记线是固定分隔，段落只能在相邻分隔之间调整顺序。 */
		const ORDER_ANCHOR_ROLES = /* @__PURE__ */ new Set(["red_line", "footer_line"]);
		function isOrderAnchor(paragraph) {
			return ORDER_ANCHOR_ROLES.has(paragraph?.role);
		}
		function segmentBounds(paragraphs, index) {
			let start = 0;
			let end = paragraphs.length - 1;
			for (let i = index - 1; i >= 0; i--) if (isOrderAnchor(paragraphs[i])) {
				start = i + 1;
				break;
			}
			for (let i = index + 1; i < paragraphs.length; i++) if (isOrderAnchor(paragraphs[i])) {
				end = i - 1;
				break;
			}
			return [start, end];
		}
		/** `to` 是移动后该段应占据的下标。越过分隔线或移动分隔线本身时原样返回。 */
		function canMoveParagraph(paragraphs, from, to) {
			if (!Array.isArray(paragraphs) || from === to) return false;
			if (!Number.isInteger(from) || !Number.isInteger(to)) return false;
			if (from < 0 || to < 0 || from >= paragraphs.length || to >= paragraphs.length) return false;
			if (isOrderAnchor(paragraphs[from]) || isOrderAnchor(paragraphs[to])) return false;
			const [start, end] = segmentBounds(paragraphs, from);
			return to >= start && to <= end;
		}
		function moveParagraph(paragraphs, from, to) {
			if (!canMoveParagraph(paragraphs, from, to)) return paragraphs;
			const next = paragraphs.slice();
			const [item] = next.splice(from, 1);
			next.splice(to, 0, item);
			return next;
		}
		// node_modules/@dnd-kit/utilities/dist/utilities.esm.js
		function useCombinedRefs() {
			for (var _len = arguments.length, refs = new Array(_len), _key = 0; _key < _len; _key++) refs[_key] = arguments[_key];
			return (0, react.useMemo)(() => (node) => {
				refs.forEach((ref) => ref(node));
			}, refs);
		}
		const canUseDOM = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
		function isWindow(element) {
			const elementString = Object.prototype.toString.call(element);
			return elementString === "[object Window]" || elementString === "[object global]";
		}
		function isNode(node) {
			return "nodeType" in node;
		}
		function getWindow(target) {
			var _target$ownerDocument, _target$ownerDocument2;
			if (!target) return window;
			if (isWindow(target)) return target;
			if (!isNode(target)) return window;
			return (_target$ownerDocument = (_target$ownerDocument2 = target.ownerDocument) == null ? void 0 : _target$ownerDocument2.defaultView) != null ? _target$ownerDocument : window;
		}
		function isDocument(node) {
			const { Document } = getWindow(node);
			return node instanceof Document;
		}
		function isHTMLElement(node) {
			if (isWindow(node)) return false;
			return node instanceof getWindow(node).HTMLElement;
		}
		function isSVGElement(node) {
			return node instanceof getWindow(node).SVGElement;
		}
		function getOwnerDocument(target) {
			if (!target) return document;
			if (isWindow(target)) return target.document;
			if (!isNode(target)) return document;
			if (isDocument(target)) return target;
			if (isHTMLElement(target) || isSVGElement(target)) return target.ownerDocument;
			return document;
		}
		/**
		* A hook that resolves to useEffect on the server and useLayoutEffect on the client
		* @param callback {function} Callback function that is invoked when the dependencies of the hook change
		*/
		const useIsomorphicLayoutEffect = canUseDOM ? react.useLayoutEffect : react.useEffect;
		function useEvent(handler) {
			const handlerRef = (0, react.useRef)(handler);
			useIsomorphicLayoutEffect(() => {
				handlerRef.current = handler;
			});
			return (0, react.useCallback)(function() {
				for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
				return handlerRef.current == null ? void 0 : handlerRef.current(...args);
			}, []);
		}
		function useInterval() {
			const intervalRef = (0, react.useRef)(null);
			return [(0, react.useCallback)((listener, duration) => {
				intervalRef.current = setInterval(listener, duration);
			}, []), (0, react.useCallback)(() => {
				if (intervalRef.current !== null) {
					clearInterval(intervalRef.current);
					intervalRef.current = null;
				}
			}, [])];
		}
		function useLatestValue(value, dependencies) {
			if (dependencies === void 0) dependencies = [value];
			const valueRef = (0, react.useRef)(value);
			useIsomorphicLayoutEffect(() => {
				if (valueRef.current !== value) valueRef.current = value;
			}, dependencies);
			return valueRef;
		}
		function useLazyMemo(callback, dependencies) {
			const valueRef = (0, react.useRef)();
			return (0, react.useMemo)(() => {
				const newValue = callback(valueRef.current);
				valueRef.current = newValue;
				return newValue;
			}, [...dependencies]);
		}
		function useNodeRef(onChange) {
			const onChangeHandler = useEvent(onChange);
			const node = (0, react.useRef)(null);
			return [node, (0, react.useCallback)((element) => {
				if (element !== node.current) onChangeHandler?.(element, node.current);
				node.current = element;
			}, [])];
		}
		function usePrevious(value) {
			const ref = (0, react.useRef)();
			(0, react.useEffect)(() => {
				ref.current = value;
			}, [value]);
			return ref.current;
		}
		let ids = {};
		function useUniqueId(prefix, value) {
			return (0, react.useMemo)(() => {
				if (value) return value;
				const id = ids[prefix] == null ? 0 : ids[prefix] + 1;
				ids[prefix] = id;
				return prefix + "-" + id;
			}, [prefix, value]);
		}
		function createAdjustmentFn(modifier) {
			return function(object) {
				for (var _len = arguments.length, adjustments = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) adjustments[_key - 1] = arguments[_key];
				return adjustments.reduce((accumulator, adjustment) => {
					const entries = Object.entries(adjustment);
					for (const [key, valueAdjustment] of entries) {
						const value = accumulator[key];
						if (value != null) accumulator[key] = value + modifier * valueAdjustment;
					}
					return accumulator;
				}, { ...object });
			};
		}
		const add = /*#__PURE__*/ createAdjustmentFn(1);
		const subtract = /*#__PURE__*/ createAdjustmentFn(-1);
		function hasViewportRelativeCoordinates(event) {
			return "clientX" in event && "clientY" in event;
		}
		function isKeyboardEvent(event) {
			if (!event) return false;
			const { KeyboardEvent } = getWindow(event.target);
			return KeyboardEvent && event instanceof KeyboardEvent;
		}
		function isTouchEvent(event) {
			if (!event) return false;
			const { TouchEvent } = getWindow(event.target);
			return TouchEvent && event instanceof TouchEvent;
		}
		/**
		* Returns the normalized x and y coordinates for mouse and touch events.
		*/
		function getEventCoordinates(event) {
			if (isTouchEvent(event)) {
				if (event.touches && event.touches.length) {
					const { clientX: x, clientY: y } = event.touches[0];
					return {
						x,
						y
					};
				} else if (event.changedTouches && event.changedTouches.length) {
					const { clientX: x, clientY: y } = event.changedTouches[0];
					return {
						x,
						y
					};
				}
			}
			if (hasViewportRelativeCoordinates(event)) return {
				x: event.clientX,
				y: event.clientY
			};
			return null;
		}
		const CSS = /*#__PURE__*/ Object.freeze({
			Translate: { toString(transform) {
				if (!transform) return;
				const { x, y } = transform;
				return "translate3d(" + (x ? Math.round(x) : 0) + "px, " + (y ? Math.round(y) : 0) + "px, 0)";
			} },
			Scale: { toString(transform) {
				if (!transform) return;
				const { scaleX, scaleY } = transform;
				return "scaleX(" + scaleX + ") scaleY(" + scaleY + ")";
			} },
			Transform: { toString(transform) {
				if (!transform) return;
				return [CSS.Translate.toString(transform), CSS.Scale.toString(transform)].join(" ");
			} },
			Transition: { toString(_ref) {
				let { property, duration, easing } = _ref;
				return property + " " + duration + "ms " + easing;
			} }
		});
		const SELECTOR = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
		function findFirstFocusableNode(element) {
			if (element.matches(SELECTOR)) return element;
			return element.querySelector(SELECTOR);
		}
		// node_modules/@dnd-kit/accessibility/dist/accessibility.esm.js
		const hiddenStyles = { display: "none" };
		function HiddenText(_ref) {
			let { id, value } = _ref;
			return react.default.createElement("div", {
				id,
				style: hiddenStyles
			}, value);
		}
		function LiveRegion(_ref) {
			let { id, announcement, ariaLiveType = "assertive" } = _ref;
			return react.default.createElement("div", {
				id,
				style: {
					position: "fixed",
					top: 0,
					left: 0,
					width: 1,
					height: 1,
					margin: -1,
					border: 0,
					padding: 0,
					overflow: "hidden",
					clip: "rect(0 0 0 0)",
					clipPath: "inset(100%)",
					whiteSpace: "nowrap"
				},
				role: "status",
				"aria-live": ariaLiveType,
				"aria-atomic": true
			}, announcement);
		}
		function useAnnouncement() {
			const [announcement, setAnnouncement] = (0, react.useState)("");
			return {
				announce: (0, react.useCallback)((value) => {
					if (value != null) setAnnouncement(value);
				}, []),
				announcement
			};
		}
		// node_modules/@dnd-kit/core/dist/core.esm.js
		const DndMonitorContext = /*#__PURE__*/ (0, react.createContext)(null);
		function useDndMonitor(listener) {
			const registerListener = (0, react.useContext)(DndMonitorContext);
			(0, react.useEffect)(() => {
				if (!registerListener) throw new Error("useDndMonitor must be used within a children of <DndContext>");
				return registerListener(listener);
			}, [listener, registerListener]);
		}
		function useDndMonitorProvider() {
			const [listeners] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const registerListener = (0, react.useCallback)((listener) => {
				listeners.add(listener);
				return () => listeners.delete(listener);
			}, [listeners]);
			return [(0, react.useCallback)((_ref) => {
				let { type, event } = _ref;
				listeners.forEach((listener) => {
					var _listener$type;
					return (_listener$type = listener[type]) == null ? void 0 : _listener$type.call(listener, event);
				});
			}, [listeners]), registerListener];
		}
		const defaultScreenReaderInstructions = { draggable: "\n    To pick up a draggable item, press the space bar.\n    While dragging, use the arrow keys to move the item.\n    Press space again to drop the item in its new position, or press escape to cancel.\n  " };
		const defaultAnnouncements = {
			onDragStart(_ref) {
				let { active } = _ref;
				return "Picked up draggable item " + active.id + ".";
			},
			onDragOver(_ref2) {
				let { active, over } = _ref2;
				if (over) return "Draggable item " + active.id + " was moved over droppable area " + over.id + ".";
				return "Draggable item " + active.id + " is no longer over a droppable area.";
			},
			onDragEnd(_ref3) {
				let { active, over } = _ref3;
				if (over) return "Draggable item " + active.id + " was dropped over droppable area " + over.id;
				return "Draggable item " + active.id + " was dropped.";
			},
			onDragCancel(_ref4) {
				let { active } = _ref4;
				return "Dragging was cancelled. Draggable item " + active.id + " was dropped.";
			}
		};
		function Accessibility(_ref) {
			let { announcements = defaultAnnouncements, container, hiddenTextDescribedById, screenReaderInstructions = defaultScreenReaderInstructions } = _ref;
			const { announce, announcement } = useAnnouncement();
			const liveRegionId = useUniqueId("DndLiveRegion");
			const [mounted, setMounted] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				setMounted(true);
			}, []);
			useDndMonitor((0, react.useMemo)(() => ({
				onDragStart(_ref2) {
					let { active } = _ref2;
					announce(announcements.onDragStart({ active }));
				},
				onDragMove(_ref3) {
					let { active, over } = _ref3;
					if (announcements.onDragMove) announce(announcements.onDragMove({
						active,
						over
					}));
				},
				onDragOver(_ref4) {
					let { active, over } = _ref4;
					announce(announcements.onDragOver({
						active,
						over
					}));
				},
				onDragEnd(_ref5) {
					let { active, over } = _ref5;
					announce(announcements.onDragEnd({
						active,
						over
					}));
				},
				onDragCancel(_ref6) {
					let { active, over } = _ref6;
					announce(announcements.onDragCancel({
						active,
						over
					}));
				}
			}), [announce, announcements]));
			if (!mounted) return null;
			const markup = react.default.createElement(react.default.Fragment, null, react.default.createElement(HiddenText, {
				id: hiddenTextDescribedById,
				value: screenReaderInstructions.draggable
			}), react.default.createElement(LiveRegion, {
				id: liveRegionId,
				announcement
			}));
			return container ? (0, react_dom.createPortal)(markup, container) : markup;
		}
		var Action;
		(function(Action) {
			Action["DragStart"] = "dragStart";
			Action["DragMove"] = "dragMove";
			Action["DragEnd"] = "dragEnd";
			Action["DragCancel"] = "dragCancel";
			Action["DragOver"] = "dragOver";
			Action["RegisterDroppable"] = "registerDroppable";
			Action["SetDroppableDisabled"] = "setDroppableDisabled";
			Action["UnregisterDroppable"] = "unregisterDroppable";
		})(Action || (Action = {}));
		function noop() {}
		function useSensor(sensor, options) {
			return (0, react.useMemo)(() => ({
				sensor,
				options: options != null ? options : {}
			}), [sensor, options]);
		}
		function useSensors() {
			for (var _len = arguments.length, sensors = new Array(_len), _key = 0; _key < _len; _key++) sensors[_key] = arguments[_key];
			return (0, react.useMemo)(() => [...sensors].filter((sensor) => sensor != null), [...sensors]);
		}
		const defaultCoordinates = /*#__PURE__*/ Object.freeze({
			x: 0,
			y: 0
		});
		/**
		* Returns the distance between two points
		*/
		function distanceBetween(p1, p2) {
			return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
		}
		/**
		* Sort collisions from smallest to greatest value
		*/
		function sortCollisionsAsc(_ref, _ref2) {
			let { data: { value: a } } = _ref;
			let { data: { value: b } } = _ref2;
			return a - b;
		}
		/**
		* Sort collisions from greatest to smallest value
		*/
		function sortCollisionsDesc(_ref3, _ref4) {
			let { data: { value: a } } = _ref3;
			let { data: { value: b } } = _ref4;
			return b - a;
		}
		/**
		* Returns the coordinates of the corners of a given rectangle:
		* [TopLeft {x, y}, TopRight {x, y}, BottomLeft {x, y}, BottomRight {x, y}]
		*/
		function cornersOfRectangle(_ref5) {
			let { left, top, height, width } = _ref5;
			return [
				{
					x: left,
					y: top
				},
				{
					x: left + width,
					y: top
				},
				{
					x: left,
					y: top + height
				},
				{
					x: left + width,
					y: top + height
				}
			];
		}
		function getFirstCollision(collisions, property) {
			if (!collisions || collisions.length === 0) return null;
			const [firstCollision] = collisions;
			return property ? firstCollision[property] : firstCollision;
		}
		/**
		* Returns the coordinates of the center of a given ClientRect
		*/
		function centerOfRectangle(rect, left, top) {
			if (left === void 0) left = rect.left;
			if (top === void 0) top = rect.top;
			return {
				x: left + rect.width * .5,
				y: top + rect.height * .5
			};
		}
		/**
		* Returns the closest rectangles from an array of rectangles to the center of a given
		* rectangle.
		*/
		const closestCenter = (_ref) => {
			let { collisionRect, droppableRects, droppableContainers } = _ref;
			const centerRect = centerOfRectangle(collisionRect, collisionRect.left, collisionRect.top);
			const collisions = [];
			for (const droppableContainer of droppableContainers) {
				const { id } = droppableContainer;
				const rect = droppableRects.get(id);
				if (rect) {
					const distBetween = distanceBetween(centerOfRectangle(rect), centerRect);
					collisions.push({
						id,
						data: {
							droppableContainer,
							value: distBetween
						}
					});
				}
			}
			return collisions.sort(sortCollisionsAsc);
		};
		/**
		* Returns the closest rectangles from an array of rectangles to the corners of
		* another rectangle.
		*/
		const closestCorners = (_ref) => {
			let { collisionRect, droppableRects, droppableContainers } = _ref;
			const corners = cornersOfRectangle(collisionRect);
			const collisions = [];
			for (const droppableContainer of droppableContainers) {
				const { id } = droppableContainer;
				const rect = droppableRects.get(id);
				if (rect) {
					const rectCorners = cornersOfRectangle(rect);
					const distances = corners.reduce((accumulator, corner, index) => {
						return accumulator + distanceBetween(rectCorners[index], corner);
					}, 0);
					const effectiveDistance = Number((distances / 4).toFixed(4));
					collisions.push({
						id,
						data: {
							droppableContainer,
							value: effectiveDistance
						}
					});
				}
			}
			return collisions.sort(sortCollisionsAsc);
		};
		/**
		* Returns the intersecting rectangle area between two rectangles
		*/
		function getIntersectionRatio(entry, target) {
			const top = Math.max(target.top, entry.top);
			const left = Math.max(target.left, entry.left);
			const right = Math.min(target.left + target.width, entry.left + entry.width);
			const bottom = Math.min(target.top + target.height, entry.top + entry.height);
			const width = right - left;
			const height = bottom - top;
			if (left < right && top < bottom) {
				const targetArea = target.width * target.height;
				const entryArea = entry.width * entry.height;
				const intersectionArea = width * height;
				const intersectionRatio = intersectionArea / (targetArea + entryArea - intersectionArea);
				return Number(intersectionRatio.toFixed(4));
			}
			return 0;
		}
		/**
		* Returns the rectangles that has the greatest intersection area with a given
		* rectangle in an array of rectangles.
		*/
		const rectIntersection = (_ref) => {
			let { collisionRect, droppableRects, droppableContainers } = _ref;
			const collisions = [];
			for (const droppableContainer of droppableContainers) {
				const { id } = droppableContainer;
				const rect = droppableRects.get(id);
				if (rect) {
					const intersectionRatio = getIntersectionRatio(rect, collisionRect);
					if (intersectionRatio > 0) collisions.push({
						id,
						data: {
							droppableContainer,
							value: intersectionRatio
						}
					});
				}
			}
			return collisions.sort(sortCollisionsDesc);
		};
		function adjustScale(transform, rect1, rect2) {
			return {
				...transform,
				scaleX: rect1 && rect2 ? rect1.width / rect2.width : 1,
				scaleY: rect1 && rect2 ? rect1.height / rect2.height : 1
			};
		}
		function getRectDelta(rect1, rect2) {
			return rect1 && rect2 ? {
				x: rect1.left - rect2.left,
				y: rect1.top - rect2.top
			} : defaultCoordinates;
		}
		function createRectAdjustmentFn(modifier) {
			return function adjustClientRect(rect) {
				for (var _len = arguments.length, adjustments = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) adjustments[_key - 1] = arguments[_key];
				return adjustments.reduce((acc, adjustment) => ({
					...acc,
					top: acc.top + modifier * adjustment.y,
					bottom: acc.bottom + modifier * adjustment.y,
					left: acc.left + modifier * adjustment.x,
					right: acc.right + modifier * adjustment.x
				}), { ...rect });
			};
		}
		const getAdjustedRect = /*#__PURE__*/ createRectAdjustmentFn(1);
		function parseTransform(transform) {
			if (transform.startsWith("matrix3d(")) {
				const transformArray = transform.slice(9, -1).split(/, /);
				return {
					x: +transformArray[12],
					y: +transformArray[13],
					scaleX: +transformArray[0],
					scaleY: +transformArray[5]
				};
			} else if (transform.startsWith("matrix(")) {
				const transformArray = transform.slice(7, -1).split(/, /);
				return {
					x: +transformArray[4],
					y: +transformArray[5],
					scaleX: +transformArray[0],
					scaleY: +transformArray[3]
				};
			}
			return null;
		}
		function inverseTransform(rect, transform, transformOrigin) {
			const parsedTransform = parseTransform(transform);
			if (!parsedTransform) return rect;
			const { scaleX, scaleY, x: translateX, y: translateY } = parsedTransform;
			const x = rect.left - translateX - (1 - scaleX) * parseFloat(transformOrigin);
			const y = rect.top - translateY - (1 - scaleY) * parseFloat(transformOrigin.slice(transformOrigin.indexOf(" ") + 1));
			const w = scaleX ? rect.width / scaleX : rect.width;
			const h = scaleY ? rect.height / scaleY : rect.height;
			return {
				width: w,
				height: h,
				top: y,
				right: x + w,
				bottom: y + h,
				left: x
			};
		}
		const defaultOptions = { ignoreTransform: false };
		/**
		* Returns the bounding client rect of an element relative to the viewport.
		*/
		function getClientRect(element, options) {
			if (options === void 0) options = defaultOptions;
			let rect = element.getBoundingClientRect();
			if (options.ignoreTransform) {
				const { transform, transformOrigin } = getWindow(element).getComputedStyle(element);
				if (transform) rect = inverseTransform(rect, transform, transformOrigin);
			}
			const { top, left, width, height, bottom, right } = rect;
			return {
				top,
				left,
				width,
				height,
				bottom,
				right
			};
		}
		/**
		* Returns the bounding client rect of an element relative to the viewport.
		*
		* @remarks
		* The ClientRect returned by this method does not take into account transforms
		* applied to the element it measures.
		*
		*/
		function getTransformAgnosticClientRect(element) {
			return getClientRect(element, { ignoreTransform: true });
		}
		function getWindowClientRect(element) {
			const width = element.innerWidth;
			const height = element.innerHeight;
			return {
				top: 0,
				left: 0,
				right: width,
				bottom: height,
				width,
				height
			};
		}
		function isFixed(node, computedStyle) {
			if (computedStyle === void 0) computedStyle = getWindow(node).getComputedStyle(node);
			return computedStyle.position === "fixed";
		}
		function isScrollable(element, computedStyle) {
			if (computedStyle === void 0) computedStyle = getWindow(element).getComputedStyle(element);
			const overflowRegex = /(auto|scroll|overlay)/;
			return [
				"overflow",
				"overflowX",
				"overflowY"
			].some((property) => {
				const value = computedStyle[property];
				return typeof value === "string" ? overflowRegex.test(value) : false;
			});
		}
		function getScrollableAncestors(element, limit) {
			const scrollParents = [];
			function findScrollableAncestors(node) {
				if (limit != null && scrollParents.length >= limit) return scrollParents;
				if (!node) return scrollParents;
				if (isDocument(node) && node.scrollingElement != null && !scrollParents.includes(node.scrollingElement)) {
					scrollParents.push(node.scrollingElement);
					return scrollParents;
				}
				if (!isHTMLElement(node) || isSVGElement(node)) return scrollParents;
				if (scrollParents.includes(node)) return scrollParents;
				const computedStyle = getWindow(element).getComputedStyle(node);
				if (node !== element) {
					if (isScrollable(node, computedStyle)) scrollParents.push(node);
				}
				if (isFixed(node, computedStyle)) return scrollParents;
				return findScrollableAncestors(node.parentNode);
			}
			if (!element) return scrollParents;
			return findScrollableAncestors(element);
		}
		function getFirstScrollableAncestor(node) {
			const [firstScrollableAncestor] = getScrollableAncestors(node, 1);
			return firstScrollableAncestor != null ? firstScrollableAncestor : null;
		}
		function getScrollableElement(element) {
			if (!canUseDOM || !element) return null;
			if (isWindow(element)) return element;
			if (!isNode(element)) return null;
			if (isDocument(element) || element === getOwnerDocument(element).scrollingElement) return window;
			if (isHTMLElement(element)) return element;
			return null;
		}
		function getScrollXCoordinate(element) {
			if (isWindow(element)) return element.scrollX;
			return element.scrollLeft;
		}
		function getScrollYCoordinate(element) {
			if (isWindow(element)) return element.scrollY;
			return element.scrollTop;
		}
		function getScrollCoordinates(element) {
			return {
				x: getScrollXCoordinate(element),
				y: getScrollYCoordinate(element)
			};
		}
		var Direction;
		(function(Direction) {
			Direction[Direction["Forward"] = 1] = "Forward";
			Direction[Direction["Backward"] = -1] = "Backward";
		})(Direction || (Direction = {}));
		function isDocumentScrollingElement(element) {
			if (!canUseDOM || !element) return false;
			return element === document.scrollingElement;
		}
		function getScrollPosition(scrollingContainer) {
			const minScroll = {
				x: 0,
				y: 0
			};
			const dimensions = isDocumentScrollingElement(scrollingContainer) ? {
				height: window.innerHeight,
				width: window.innerWidth
			} : {
				height: scrollingContainer.clientHeight,
				width: scrollingContainer.clientWidth
			};
			const maxScroll = {
				x: scrollingContainer.scrollWidth - dimensions.width,
				y: scrollingContainer.scrollHeight - dimensions.height
			};
			return {
				isTop: scrollingContainer.scrollTop <= minScroll.y,
				isLeft: scrollingContainer.scrollLeft <= minScroll.x,
				isBottom: scrollingContainer.scrollTop >= maxScroll.y,
				isRight: scrollingContainer.scrollLeft >= maxScroll.x,
				maxScroll,
				minScroll
			};
		}
		const defaultThreshold = {
			x: .2,
			y: .2
		};
		function getScrollDirectionAndSpeed(scrollContainer, scrollContainerRect, _ref, acceleration, thresholdPercentage) {
			let { top, left, right, bottom } = _ref;
			if (acceleration === void 0) acceleration = 10;
			if (thresholdPercentage === void 0) thresholdPercentage = defaultThreshold;
			const { isTop, isBottom, isLeft, isRight } = getScrollPosition(scrollContainer);
			const direction = {
				x: 0,
				y: 0
			};
			const speed = {
				x: 0,
				y: 0
			};
			const threshold = {
				height: scrollContainerRect.height * thresholdPercentage.y,
				width: scrollContainerRect.width * thresholdPercentage.x
			};
			if (!isTop && top <= scrollContainerRect.top + threshold.height) {
				direction.y = Direction.Backward;
				speed.y = acceleration * Math.abs((scrollContainerRect.top + threshold.height - top) / threshold.height);
			} else if (!isBottom && bottom >= scrollContainerRect.bottom - threshold.height) {
				direction.y = Direction.Forward;
				speed.y = acceleration * Math.abs((scrollContainerRect.bottom - threshold.height - bottom) / threshold.height);
			}
			if (!isRight && right >= scrollContainerRect.right - threshold.width) {
				direction.x = Direction.Forward;
				speed.x = acceleration * Math.abs((scrollContainerRect.right - threshold.width - right) / threshold.width);
			} else if (!isLeft && left <= scrollContainerRect.left + threshold.width) {
				direction.x = Direction.Backward;
				speed.x = acceleration * Math.abs((scrollContainerRect.left + threshold.width - left) / threshold.width);
			}
			return {
				direction,
				speed
			};
		}
		function getScrollElementRect(element) {
			if (element === document.scrollingElement) {
				const { innerWidth, innerHeight } = window;
				return {
					top: 0,
					left: 0,
					right: innerWidth,
					bottom: innerHeight,
					width: innerWidth,
					height: innerHeight
				};
			}
			const { top, left, right, bottom } = element.getBoundingClientRect();
			return {
				top,
				left,
				right,
				bottom,
				width: element.clientWidth,
				height: element.clientHeight
			};
		}
		function getScrollOffsets(scrollableAncestors) {
			return scrollableAncestors.reduce((acc, node) => {
				return add(acc, getScrollCoordinates(node));
			}, defaultCoordinates);
		}
		function getScrollXOffset(scrollableAncestors) {
			return scrollableAncestors.reduce((acc, node) => {
				return acc + getScrollXCoordinate(node);
			}, 0);
		}
		function getScrollYOffset(scrollableAncestors) {
			return scrollableAncestors.reduce((acc, node) => {
				return acc + getScrollYCoordinate(node);
			}, 0);
		}
		function scrollIntoViewIfNeeded(element, measure) {
			if (measure === void 0) measure = getClientRect;
			if (!element) return;
			const { top, left, bottom, right } = measure(element);
			if (!getFirstScrollableAncestor(element)) return;
			if (bottom <= 0 || right <= 0 || top >= window.innerHeight || left >= window.innerWidth) element.scrollIntoView({
				block: "center",
				inline: "center"
			});
		}
		const properties = [[
			"x",
			["left", "right"],
			getScrollXOffset
		], [
			"y",
			["top", "bottom"],
			getScrollYOffset
		]];
		var Rect = class {
			constructor(rect, element) {
				this.rect = void 0;
				this.width = void 0;
				this.height = void 0;
				this.top = void 0;
				this.bottom = void 0;
				this.right = void 0;
				this.left = void 0;
				const scrollableAncestors = getScrollableAncestors(element);
				const scrollOffsets = getScrollOffsets(scrollableAncestors);
				this.rect = { ...rect };
				this.width = rect.width;
				this.height = rect.height;
				for (const [axis, keys, getScrollOffset] of properties) for (const key of keys) Object.defineProperty(this, key, {
					get: () => {
						const currentOffsets = getScrollOffset(scrollableAncestors);
						const scrollOffsetsDeltla = scrollOffsets[axis] - currentOffsets;
						return this.rect[key] + scrollOffsetsDeltla;
					},
					enumerable: true
				});
				Object.defineProperty(this, "rect", { enumerable: false });
			}
		};
		var Listeners = class {
			constructor(target) {
				this.target = void 0;
				this.listeners = [];
				this.removeAll = () => {
					this.listeners.forEach((listener) => {
						var _this$target;
						return (_this$target = this.target) == null ? void 0 : _this$target.removeEventListener(...listener);
					});
				};
				this.target = target;
			}
			add(eventName, handler, options) {
				var _this$target2;
				(_this$target2 = this.target) == null || _this$target2.addEventListener(eventName, handler, options);
				this.listeners.push([
					eventName,
					handler,
					options
				]);
			}
		};
		function getEventListenerTarget(target) {
			const { EventTarget } = getWindow(target);
			return target instanceof EventTarget ? target : getOwnerDocument(target);
		}
		function hasExceededDistance(delta, measurement) {
			const dx = Math.abs(delta.x);
			const dy = Math.abs(delta.y);
			if (typeof measurement === "number") return Math.sqrt(dx ** 2 + dy ** 2) > measurement;
			if ("x" in measurement && "y" in measurement) return dx > measurement.x && dy > measurement.y;
			if ("x" in measurement) return dx > measurement.x;
			if ("y" in measurement) return dy > measurement.y;
			return false;
		}
		var EventName;
		(function(EventName) {
			EventName["Click"] = "click";
			EventName["DragStart"] = "dragstart";
			EventName["Keydown"] = "keydown";
			EventName["ContextMenu"] = "contextmenu";
			EventName["Resize"] = "resize";
			EventName["SelectionChange"] = "selectionchange";
			EventName["VisibilityChange"] = "visibilitychange";
		})(EventName || (EventName = {}));
		function preventDefault(event) {
			event.preventDefault();
		}
		function stopPropagation(event) {
			event.stopPropagation();
		}
		var KeyboardCode;
		(function(KeyboardCode) {
			KeyboardCode["Space"] = "Space";
			KeyboardCode["Down"] = "ArrowDown";
			KeyboardCode["Right"] = "ArrowRight";
			KeyboardCode["Left"] = "ArrowLeft";
			KeyboardCode["Up"] = "ArrowUp";
			KeyboardCode["Esc"] = "Escape";
			KeyboardCode["Enter"] = "Enter";
			KeyboardCode["Tab"] = "Tab";
		})(KeyboardCode || (KeyboardCode = {}));
		const defaultKeyboardCodes = {
			start: [KeyboardCode.Space, KeyboardCode.Enter],
			cancel: [KeyboardCode.Esc],
			end: [
				KeyboardCode.Space,
				KeyboardCode.Enter,
				KeyboardCode.Tab
			]
		};
		const defaultKeyboardCoordinateGetter = (event, _ref) => {
			let { currentCoordinates } = _ref;
			switch (event.code) {
				case KeyboardCode.Right: return {
					...currentCoordinates,
					x: currentCoordinates.x + 25
				};
				case KeyboardCode.Left: return {
					...currentCoordinates,
					x: currentCoordinates.x - 25
				};
				case KeyboardCode.Down: return {
					...currentCoordinates,
					y: currentCoordinates.y + 25
				};
				case KeyboardCode.Up: return {
					...currentCoordinates,
					y: currentCoordinates.y - 25
				};
			}
		};
		var KeyboardSensor = class {
			constructor(props) {
				this.props = void 0;
				this.autoScrollEnabled = false;
				this.referenceCoordinates = void 0;
				this.listeners = void 0;
				this.windowListeners = void 0;
				this.props = props;
				const { event: { target } } = props;
				this.props = props;
				this.listeners = new Listeners(getOwnerDocument(target));
				this.windowListeners = new Listeners(getWindow(target));
				this.handleKeyDown = this.handleKeyDown.bind(this);
				this.handleCancel = this.handleCancel.bind(this);
				this.attach();
			}
			attach() {
				this.handleStart();
				this.windowListeners.add(EventName.Resize, this.handleCancel);
				this.windowListeners.add(EventName.VisibilityChange, this.handleCancel);
				setTimeout(() => this.listeners.add(EventName.Keydown, this.handleKeyDown));
			}
			handleStart() {
				const { activeNode, onStart } = this.props;
				const node = activeNode.node.current;
				if (node) scrollIntoViewIfNeeded(node);
				onStart(defaultCoordinates);
			}
			handleKeyDown(event) {
				if (isKeyboardEvent(event)) {
					const { active, context, options } = this.props;
					const { keyboardCodes = defaultKeyboardCodes, coordinateGetter = defaultKeyboardCoordinateGetter, scrollBehavior = "smooth" } = options;
					const { code } = event;
					if (keyboardCodes.end.includes(code)) {
						this.handleEnd(event);
						return;
					}
					if (keyboardCodes.cancel.includes(code)) {
						this.handleCancel(event);
						return;
					}
					const { collisionRect } = context.current;
					const currentCoordinates = collisionRect ? {
						x: collisionRect.left,
						y: collisionRect.top
					} : defaultCoordinates;
					if (!this.referenceCoordinates) this.referenceCoordinates = currentCoordinates;
					const newCoordinates = coordinateGetter(event, {
						active,
						context: context.current,
						currentCoordinates
					});
					if (newCoordinates) {
						const coordinatesDelta = subtract(newCoordinates, currentCoordinates);
						const scrollDelta = {
							x: 0,
							y: 0
						};
						const { scrollableAncestors } = context.current;
						for (const scrollContainer of scrollableAncestors) {
							const direction = event.code;
							const { isTop, isRight, isLeft, isBottom, maxScroll, minScroll } = getScrollPosition(scrollContainer);
							const scrollElementRect = getScrollElementRect(scrollContainer);
							const clampedCoordinates = {
								x: Math.min(direction === KeyboardCode.Right ? scrollElementRect.right - scrollElementRect.width / 2 : scrollElementRect.right, Math.max(direction === KeyboardCode.Right ? scrollElementRect.left : scrollElementRect.left + scrollElementRect.width / 2, newCoordinates.x)),
								y: Math.min(direction === KeyboardCode.Down ? scrollElementRect.bottom - scrollElementRect.height / 2 : scrollElementRect.bottom, Math.max(direction === KeyboardCode.Down ? scrollElementRect.top : scrollElementRect.top + scrollElementRect.height / 2, newCoordinates.y))
							};
							const canScrollX = direction === KeyboardCode.Right && !isRight || direction === KeyboardCode.Left && !isLeft;
							const canScrollY = direction === KeyboardCode.Down && !isBottom || direction === KeyboardCode.Up && !isTop;
							if (canScrollX && clampedCoordinates.x !== newCoordinates.x) {
								const newScrollCoordinates = scrollContainer.scrollLeft + coordinatesDelta.x;
								const canScrollToNewCoordinates = direction === KeyboardCode.Right && newScrollCoordinates <= maxScroll.x || direction === KeyboardCode.Left && newScrollCoordinates >= minScroll.x;
								if (canScrollToNewCoordinates && !coordinatesDelta.y) {
									scrollContainer.scrollTo({
										left: newScrollCoordinates,
										behavior: scrollBehavior
									});
									return;
								}
								if (canScrollToNewCoordinates) scrollDelta.x = scrollContainer.scrollLeft - newScrollCoordinates;
								else scrollDelta.x = direction === KeyboardCode.Right ? scrollContainer.scrollLeft - maxScroll.x : scrollContainer.scrollLeft - minScroll.x;
								if (scrollDelta.x) scrollContainer.scrollBy({
									left: -scrollDelta.x,
									behavior: scrollBehavior
								});
								break;
							} else if (canScrollY && clampedCoordinates.y !== newCoordinates.y) {
								const newScrollCoordinates = scrollContainer.scrollTop + coordinatesDelta.y;
								const canScrollToNewCoordinates = direction === KeyboardCode.Down && newScrollCoordinates <= maxScroll.y || direction === KeyboardCode.Up && newScrollCoordinates >= minScroll.y;
								if (canScrollToNewCoordinates && !coordinatesDelta.x) {
									scrollContainer.scrollTo({
										top: newScrollCoordinates,
										behavior: scrollBehavior
									});
									return;
								}
								if (canScrollToNewCoordinates) scrollDelta.y = scrollContainer.scrollTop - newScrollCoordinates;
								else scrollDelta.y = direction === KeyboardCode.Down ? scrollContainer.scrollTop - maxScroll.y : scrollContainer.scrollTop - minScroll.y;
								if (scrollDelta.y) scrollContainer.scrollBy({
									top: -scrollDelta.y,
									behavior: scrollBehavior
								});
								break;
							}
						}
						this.handleMove(event, add(subtract(newCoordinates, this.referenceCoordinates), scrollDelta));
					}
				}
			}
			handleMove(event, coordinates) {
				const { onMove } = this.props;
				event.preventDefault();
				onMove(coordinates);
			}
			handleEnd(event) {
				const { onEnd } = this.props;
				event.preventDefault();
				this.detach();
				onEnd();
			}
			handleCancel(event) {
				const { onCancel } = this.props;
				event.preventDefault();
				this.detach();
				onCancel();
			}
			detach() {
				this.listeners.removeAll();
				this.windowListeners.removeAll();
			}
		};
		KeyboardSensor.activators = [{
			eventName: "onKeyDown",
			handler: (event, _ref, _ref2) => {
				let { keyboardCodes = defaultKeyboardCodes, onActivation } = _ref;
				let { active } = _ref2;
				const { code } = event.nativeEvent;
				if (keyboardCodes.start.includes(code)) {
					const activator = active.activatorNode.current;
					if (activator && event.target !== activator) return false;
					event.preventDefault();
					onActivation?.({ event: event.nativeEvent });
					return true;
				}
				return false;
			}
		}];
		function isDistanceConstraint(constraint) {
			return Boolean(constraint && "distance" in constraint);
		}
		function isDelayConstraint(constraint) {
			return Boolean(constraint && "delay" in constraint);
		}
		var AbstractPointerSensor = class {
			constructor(props, events, listenerTarget) {
				var _getEventCoordinates;
				if (listenerTarget === void 0) listenerTarget = getEventListenerTarget(props.event.target);
				this.props = void 0;
				this.events = void 0;
				this.autoScrollEnabled = true;
				this.document = void 0;
				this.activated = false;
				this.initialCoordinates = void 0;
				this.timeoutId = null;
				this.listeners = void 0;
				this.documentListeners = void 0;
				this.windowListeners = void 0;
				this.props = props;
				this.events = events;
				const { event } = props;
				const { target } = event;
				this.props = props;
				this.events = events;
				this.document = getOwnerDocument(target);
				this.documentListeners = new Listeners(this.document);
				this.listeners = new Listeners(listenerTarget);
				this.windowListeners = new Listeners(getWindow(target));
				this.initialCoordinates = (_getEventCoordinates = getEventCoordinates(event)) != null ? _getEventCoordinates : defaultCoordinates;
				this.handleStart = this.handleStart.bind(this);
				this.handleMove = this.handleMove.bind(this);
				this.handleEnd = this.handleEnd.bind(this);
				this.handleCancel = this.handleCancel.bind(this);
				this.handleKeydown = this.handleKeydown.bind(this);
				this.removeTextSelection = this.removeTextSelection.bind(this);
				this.attach();
			}
			attach() {
				const { events, props: { options: { activationConstraint, bypassActivationConstraint } } } = this;
				this.listeners.add(events.move.name, this.handleMove, { passive: false });
				this.listeners.add(events.end.name, this.handleEnd);
				if (events.cancel) this.listeners.add(events.cancel.name, this.handleCancel);
				this.windowListeners.add(EventName.Resize, this.handleCancel);
				this.windowListeners.add(EventName.DragStart, preventDefault);
				this.windowListeners.add(EventName.VisibilityChange, this.handleCancel);
				this.windowListeners.add(EventName.ContextMenu, preventDefault);
				this.documentListeners.add(EventName.Keydown, this.handleKeydown);
				if (activationConstraint) {
					if (bypassActivationConstraint != null && bypassActivationConstraint({
						event: this.props.event,
						activeNode: this.props.activeNode,
						options: this.props.options
					})) return this.handleStart();
					if (isDelayConstraint(activationConstraint)) {
						this.timeoutId = setTimeout(this.handleStart, activationConstraint.delay);
						this.handlePending(activationConstraint);
						return;
					}
					if (isDistanceConstraint(activationConstraint)) {
						this.handlePending(activationConstraint);
						return;
					}
				}
				this.handleStart();
			}
			detach() {
				this.listeners.removeAll();
				this.windowListeners.removeAll();
				setTimeout(this.documentListeners.removeAll, 50);
				if (this.timeoutId !== null) {
					clearTimeout(this.timeoutId);
					this.timeoutId = null;
				}
			}
			handlePending(constraint, offset) {
				const { active, onPending } = this.props;
				onPending(active, constraint, this.initialCoordinates, offset);
			}
			handleStart() {
				const { initialCoordinates } = this;
				const { onStart } = this.props;
				if (initialCoordinates) {
					this.activated = true;
					this.documentListeners.add(EventName.Click, stopPropagation, { capture: true });
					this.removeTextSelection();
					this.documentListeners.add(EventName.SelectionChange, this.removeTextSelection);
					onStart(initialCoordinates);
				}
			}
			handleMove(event) {
				var _getEventCoordinates2;
				const { activated, initialCoordinates, props } = this;
				const { onMove, options: { activationConstraint } } = props;
				if (!initialCoordinates) return;
				const coordinates = (_getEventCoordinates2 = getEventCoordinates(event)) != null ? _getEventCoordinates2 : defaultCoordinates;
				const delta = subtract(initialCoordinates, coordinates);
				if (!activated && activationConstraint) {
					if (isDistanceConstraint(activationConstraint)) {
						if (activationConstraint.tolerance != null && hasExceededDistance(delta, activationConstraint.tolerance)) return this.handleCancel();
						if (hasExceededDistance(delta, activationConstraint.distance)) return this.handleStart();
					}
					if (isDelayConstraint(activationConstraint)) {
						if (hasExceededDistance(delta, activationConstraint.tolerance)) return this.handleCancel();
					}
					this.handlePending(activationConstraint, delta);
					return;
				}
				if (event.cancelable) event.preventDefault();
				onMove(coordinates);
			}
			handleEnd() {
				const { onAbort, onEnd } = this.props;
				this.detach();
				if (!this.activated) onAbort(this.props.active);
				onEnd();
			}
			handleCancel() {
				const { onAbort, onCancel } = this.props;
				this.detach();
				if (!this.activated) onAbort(this.props.active);
				onCancel();
			}
			handleKeydown(event) {
				if (event.code === KeyboardCode.Esc) this.handleCancel();
			}
			removeTextSelection() {
				var _this$document$getSel;
				(_this$document$getSel = this.document.getSelection()) == null || _this$document$getSel.removeAllRanges();
			}
		};
		const events = {
			cancel: { name: "pointercancel" },
			move: { name: "pointermove" },
			end: { name: "pointerup" }
		};
		var PointerSensor = class extends AbstractPointerSensor {
			constructor(props) {
				const { event } = props;
				const listenerTarget = getOwnerDocument(event.target);
				super(props, events, listenerTarget);
			}
		};
		PointerSensor.activators = [{
			eventName: "onPointerDown",
			handler: (_ref, _ref2) => {
				let { nativeEvent: event } = _ref;
				let { onActivation } = _ref2;
				if (!event.isPrimary || event.button !== 0) return false;
				onActivation?.({ event });
				return true;
			}
		}];
		const events$1 = {
			move: { name: "mousemove" },
			end: { name: "mouseup" }
		};
		var MouseButton;
		(function(MouseButton) {
			MouseButton[MouseButton["RightClick"] = 2] = "RightClick";
		})(MouseButton || (MouseButton = {}));
		var MouseSensor = class extends AbstractPointerSensor {
			constructor(props) {
				super(props, events$1, getOwnerDocument(props.event.target));
			}
		};
		MouseSensor.activators = [{
			eventName: "onMouseDown",
			handler: (_ref, _ref2) => {
				let { nativeEvent: event } = _ref;
				let { onActivation } = _ref2;
				if (event.button === MouseButton.RightClick) return false;
				onActivation?.({ event });
				return true;
			}
		}];
		const events$2 = {
			cancel: { name: "touchcancel" },
			move: { name: "touchmove" },
			end: { name: "touchend" }
		};
		var TouchSensor = class extends AbstractPointerSensor {
			constructor(props) {
				super(props, events$2);
			}
			static setup() {
				window.addEventListener(events$2.move.name, noop, {
					capture: false,
					passive: false
				});
				return function teardown() {
					window.removeEventListener(events$2.move.name, noop);
				};
				function noop() {}
			}
		};
		TouchSensor.activators = [{
			eventName: "onTouchStart",
			handler: (_ref, _ref2) => {
				let { nativeEvent: event } = _ref;
				let { onActivation } = _ref2;
				const { touches } = event;
				if (touches.length > 1) return false;
				onActivation?.({ event });
				return true;
			}
		}];
		var AutoScrollActivator;
		(function(AutoScrollActivator) {
			AutoScrollActivator[AutoScrollActivator["Pointer"] = 0] = "Pointer";
			AutoScrollActivator[AutoScrollActivator["DraggableRect"] = 1] = "DraggableRect";
		})(AutoScrollActivator || (AutoScrollActivator = {}));
		var TraversalOrder;
		(function(TraversalOrder) {
			TraversalOrder[TraversalOrder["TreeOrder"] = 0] = "TreeOrder";
			TraversalOrder[TraversalOrder["ReversedTreeOrder"] = 1] = "ReversedTreeOrder";
		})(TraversalOrder || (TraversalOrder = {}));
		function useAutoScroller(_ref) {
			let { acceleration, activator = AutoScrollActivator.Pointer, canScroll, draggingRect, enabled, interval = 5, order = TraversalOrder.TreeOrder, pointerCoordinates, scrollableAncestors, scrollableAncestorRects, delta, threshold } = _ref;
			const scrollIntent = useScrollIntent({
				delta,
				disabled: !enabled
			});
			const [setAutoScrollInterval, clearAutoScrollInterval] = useInterval();
			const scrollSpeed = (0, react.useRef)({
				x: 0,
				y: 0
			});
			const scrollDirection = (0, react.useRef)({
				x: 0,
				y: 0
			});
			const rect = (0, react.useMemo)(() => {
				switch (activator) {
					case AutoScrollActivator.Pointer: return pointerCoordinates ? {
						top: pointerCoordinates.y,
						bottom: pointerCoordinates.y,
						left: pointerCoordinates.x,
						right: pointerCoordinates.x
					} : null;
					case AutoScrollActivator.DraggableRect: return draggingRect;
				}
			}, [
				activator,
				draggingRect,
				pointerCoordinates
			]);
			const scrollContainerRef = (0, react.useRef)(null);
			const autoScroll = (0, react.useCallback)(() => {
				const scrollContainer = scrollContainerRef.current;
				if (!scrollContainer) return;
				const scrollLeft = scrollSpeed.current.x * scrollDirection.current.x;
				const scrollTop = scrollSpeed.current.y * scrollDirection.current.y;
				scrollContainer.scrollBy(scrollLeft, scrollTop);
			}, []);
			const sortedScrollableAncestors = (0, react.useMemo)(() => order === TraversalOrder.TreeOrder ? [...scrollableAncestors].reverse() : scrollableAncestors, [order, scrollableAncestors]);
			(0, react.useEffect)(() => {
				if (!enabled || !scrollableAncestors.length || !rect) {
					clearAutoScrollInterval();
					return;
				}
				for (const scrollContainer of sortedScrollableAncestors) {
					if ((canScroll == null ? void 0 : canScroll(scrollContainer)) === false) continue;
					const index = scrollableAncestors.indexOf(scrollContainer);
					const scrollContainerRect = scrollableAncestorRects[index];
					if (!scrollContainerRect) continue;
					const { direction, speed } = getScrollDirectionAndSpeed(scrollContainer, scrollContainerRect, rect, acceleration, threshold);
					for (const axis of ["x", "y"]) if (!scrollIntent[axis][direction[axis]]) {
						speed[axis] = 0;
						direction[axis] = 0;
					}
					if (speed.x > 0 || speed.y > 0) {
						clearAutoScrollInterval();
						scrollContainerRef.current = scrollContainer;
						setAutoScrollInterval(autoScroll, interval);
						scrollSpeed.current = speed;
						scrollDirection.current = direction;
						return;
					}
				}
				scrollSpeed.current = {
					x: 0,
					y: 0
				};
				scrollDirection.current = {
					x: 0,
					y: 0
				};
				clearAutoScrollInterval();
			}, [
				acceleration,
				autoScroll,
				canScroll,
				clearAutoScrollInterval,
				enabled,
				interval,
				JSON.stringify(rect),
				JSON.stringify(scrollIntent),
				setAutoScrollInterval,
				scrollableAncestors,
				sortedScrollableAncestors,
				scrollableAncestorRects,
				JSON.stringify(threshold)
			]);
		}
		const defaultScrollIntent = {
			x: {
				[Direction.Backward]: false,
				[Direction.Forward]: false
			},
			y: {
				[Direction.Backward]: false,
				[Direction.Forward]: false
			}
		};
		function useScrollIntent(_ref2) {
			let { delta, disabled } = _ref2;
			const previousDelta = usePrevious(delta);
			return useLazyMemo((previousIntent) => {
				if (disabled || !previousDelta || !previousIntent) return defaultScrollIntent;
				const direction = {
					x: Math.sign(delta.x - previousDelta.x),
					y: Math.sign(delta.y - previousDelta.y)
				};
				return {
					x: {
						[Direction.Backward]: previousIntent.x[Direction.Backward] || direction.x === -1,
						[Direction.Forward]: previousIntent.x[Direction.Forward] || direction.x === 1
					},
					y: {
						[Direction.Backward]: previousIntent.y[Direction.Backward] || direction.y === -1,
						[Direction.Forward]: previousIntent.y[Direction.Forward] || direction.y === 1
					}
				};
			}, [
				disabled,
				delta,
				previousDelta
			]);
		}
		function useCachedNode(draggableNodes, id) {
			const draggableNode = id != null ? draggableNodes.get(id) : void 0;
			const node = draggableNode ? draggableNode.node.current : null;
			return useLazyMemo((cachedNode) => {
				var _ref;
				if (id == null) return null;
				return (_ref = node != null ? node : cachedNode) != null ? _ref : null;
			}, [node, id]);
		}
		function useCombineActivators(sensors, getSyntheticHandler) {
			return (0, react.useMemo)(() => sensors.reduce((accumulator, sensor) => {
				const { sensor: Sensor } = sensor;
				const sensorActivators = Sensor.activators.map((activator) => ({
					eventName: activator.eventName,
					handler: getSyntheticHandler(activator.handler, sensor)
				}));
				return [...accumulator, ...sensorActivators];
			}, []), [sensors, getSyntheticHandler]);
		}
		var MeasuringStrategy;
		(function(MeasuringStrategy) {
			MeasuringStrategy[MeasuringStrategy["Always"] = 0] = "Always";
			MeasuringStrategy[MeasuringStrategy["BeforeDragging"] = 1] = "BeforeDragging";
			MeasuringStrategy[MeasuringStrategy["WhileDragging"] = 2] = "WhileDragging";
		})(MeasuringStrategy || (MeasuringStrategy = {}));
		var MeasuringFrequency;
		(function(MeasuringFrequency) {
			MeasuringFrequency["Optimized"] = "optimized";
		})(MeasuringFrequency || (MeasuringFrequency = {}));
		const defaultValue = /*#__PURE__*/ new Map();
		function useDroppableMeasuring(containers, _ref) {
			let { dragging, dependencies, config } = _ref;
			const [queue, setQueue] = (0, react.useState)(null);
			const { frequency, measure, strategy } = config;
			const containersRef = (0, react.useRef)(containers);
			const disabled = isDisabled();
			const disabledRef = useLatestValue(disabled);
			const measureDroppableContainers = (0, react.useCallback)(function(ids) {
				if (ids === void 0) ids = [];
				if (disabledRef.current) return;
				setQueue((value) => {
					if (value === null) return ids;
					return value.concat(ids.filter((id) => !value.includes(id)));
				});
			}, [disabledRef]);
			const timeoutId = (0, react.useRef)(null);
			const droppableRects = useLazyMemo((previousValue) => {
				if (disabled && !dragging) return defaultValue;
				if (!previousValue || previousValue === defaultValue || containersRef.current !== containers || queue != null) {
					const map = /* @__PURE__ */ new Map();
					for (let container of containers) {
						if (!container) continue;
						if (queue && queue.length > 0 && !queue.includes(container.id) && container.rect.current) {
							map.set(container.id, container.rect.current);
							continue;
						}
						const node = container.node.current;
						const rect = node ? new Rect(measure(node), node) : null;
						container.rect.current = rect;
						if (rect) map.set(container.id, rect);
					}
					return map;
				}
				return previousValue;
			}, [
				containers,
				queue,
				dragging,
				disabled,
				measure
			]);
			(0, react.useEffect)(() => {
				containersRef.current = containers;
			}, [containers]);
			(0, react.useEffect)(() => {
				if (disabled) return;
				measureDroppableContainers();
			}, [dragging, disabled]);
			(0, react.useEffect)(() => {
				if (queue && queue.length > 0) setQueue(null);
			}, [JSON.stringify(queue)]);
			(0, react.useEffect)(() => {
				if (disabled || typeof frequency !== "number" || timeoutId.current !== null) return;
				timeoutId.current = setTimeout(() => {
					measureDroppableContainers();
					timeoutId.current = null;
				}, frequency);
			}, [
				frequency,
				disabled,
				measureDroppableContainers,
				...dependencies
			]);
			return {
				droppableRects,
				measureDroppableContainers,
				measuringScheduled: queue != null
			};
			function isDisabled() {
				switch (strategy) {
					case MeasuringStrategy.Always: return false;
					case MeasuringStrategy.BeforeDragging: return dragging;
					default: return !dragging;
				}
			}
		}
		function useInitialValue(value, computeFn) {
			return useLazyMemo((previousValue) => {
				if (!value) return null;
				if (previousValue) return previousValue;
				return typeof computeFn === "function" ? computeFn(value) : value;
			}, [computeFn, value]);
		}
		function useInitialRect(node, measure) {
			return useInitialValue(node, measure);
		}
		/**
		* Returns a new MutationObserver instance.
		* If `MutationObserver` is undefined in the execution environment, returns `undefined`.
		*/
		function useMutationObserver(_ref) {
			let { callback, disabled } = _ref;
			const handleMutations = useEvent(callback);
			const mutationObserver = (0, react.useMemo)(() => {
				if (disabled || typeof window === "undefined" || typeof window.MutationObserver === "undefined") return;
				const { MutationObserver } = window;
				return new MutationObserver(handleMutations);
			}, [handleMutations, disabled]);
			(0, react.useEffect)(() => {
				return () => mutationObserver == null ? void 0 : mutationObserver.disconnect();
			}, [mutationObserver]);
			return mutationObserver;
		}
		/**
		* Returns a new ResizeObserver instance bound to the `onResize` callback.
		* If `ResizeObserver` is undefined in the execution environment, returns `undefined`.
		*/
		function useResizeObserver(_ref) {
			let { callback, disabled } = _ref;
			const handleResize = useEvent(callback);
			const resizeObserver = (0, react.useMemo)(() => {
				if (disabled || typeof window === "undefined" || typeof window.ResizeObserver === "undefined") return;
				const { ResizeObserver } = window;
				return new ResizeObserver(handleResize);
			}, [disabled]);
			(0, react.useEffect)(() => {
				return () => resizeObserver == null ? void 0 : resizeObserver.disconnect();
			}, [resizeObserver]);
			return resizeObserver;
		}
		function defaultMeasure(element) {
			return new Rect(getClientRect(element), element);
		}
		function useRect(element, measure, fallbackRect) {
			if (measure === void 0) measure = defaultMeasure;
			const [rect, setRect] = (0, react.useState)(null);
			function measureRect() {
				setRect((currentRect) => {
					if (!element) return null;
					if (element.isConnected === false) {
						var _ref;
						return (_ref = currentRect != null ? currentRect : fallbackRect) != null ? _ref : null;
					}
					const newRect = measure(element);
					if (JSON.stringify(currentRect) === JSON.stringify(newRect)) return currentRect;
					return newRect;
				});
			}
			const mutationObserver = useMutationObserver({ callback(records) {
				if (!element) return;
				for (const record of records) {
					const { type, target } = record;
					if (type === "childList" && target instanceof HTMLElement && target.contains(element)) {
						measureRect();
						break;
					}
				}
			} });
			const resizeObserver = useResizeObserver({ callback: measureRect });
			useIsomorphicLayoutEffect(() => {
				measureRect();
				if (element) {
					resizeObserver?.observe(element);
					mutationObserver?.observe(document.body, {
						childList: true,
						subtree: true
					});
				} else {
					resizeObserver?.disconnect();
					mutationObserver?.disconnect();
				}
			}, [element]);
			return rect;
		}
		function useRectDelta(rect) {
			return getRectDelta(rect, useInitialValue(rect));
		}
		const defaultValue$1 = [];
		function useScrollableAncestors(node) {
			const previousNode = (0, react.useRef)(node);
			const ancestors = useLazyMemo((previousValue) => {
				if (!node) return defaultValue$1;
				if (previousValue && previousValue !== defaultValue$1 && node && previousNode.current && node.parentNode === previousNode.current.parentNode) return previousValue;
				return getScrollableAncestors(node);
			}, [node]);
			(0, react.useEffect)(() => {
				previousNode.current = node;
			}, [node]);
			return ancestors;
		}
		function useScrollOffsets(elements) {
			const [scrollCoordinates, setScrollCoordinates] = (0, react.useState)(null);
			const prevElements = (0, react.useRef)(elements);
			const handleScroll = (0, react.useCallback)((event) => {
				const scrollingElement = getScrollableElement(event.target);
				if (!scrollingElement) return;
				setScrollCoordinates((scrollCoordinates) => {
					if (!scrollCoordinates) return null;
					scrollCoordinates.set(scrollingElement, getScrollCoordinates(scrollingElement));
					return new Map(scrollCoordinates);
				});
			}, []);
			(0, react.useEffect)(() => {
				const previousElements = prevElements.current;
				if (elements !== previousElements) {
					cleanup(previousElements);
					const entries = elements.map((element) => {
						const scrollableElement = getScrollableElement(element);
						if (scrollableElement) {
							scrollableElement.addEventListener("scroll", handleScroll, { passive: true });
							return [scrollableElement, getScrollCoordinates(scrollableElement)];
						}
						return null;
					}).filter((entry) => entry != null);
					setScrollCoordinates(entries.length ? new Map(entries) : null);
					prevElements.current = elements;
				}
				return () => {
					cleanup(elements);
					cleanup(previousElements);
				};
				function cleanup(elements) {
					elements.forEach((element) => {
						getScrollableElement(element)?.removeEventListener("scroll", handleScroll);
					});
				}
			}, [handleScroll, elements]);
			return (0, react.useMemo)(() => {
				if (elements.length) return scrollCoordinates ? Array.from(scrollCoordinates.values()).reduce((acc, coordinates) => add(acc, coordinates), defaultCoordinates) : getScrollOffsets(elements);
				return defaultCoordinates;
			}, [elements, scrollCoordinates]);
		}
		function useScrollOffsetsDelta(scrollOffsets, dependencies) {
			if (dependencies === void 0) dependencies = [];
			const initialScrollOffsets = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				initialScrollOffsets.current = null;
			}, dependencies);
			(0, react.useEffect)(() => {
				const hasScrollOffsets = scrollOffsets !== defaultCoordinates;
				if (hasScrollOffsets && !initialScrollOffsets.current) initialScrollOffsets.current = scrollOffsets;
				if (!hasScrollOffsets && initialScrollOffsets.current) initialScrollOffsets.current = null;
			}, [scrollOffsets]);
			return initialScrollOffsets.current ? subtract(scrollOffsets, initialScrollOffsets.current) : defaultCoordinates;
		}
		function useSensorSetup(sensors) {
			(0, react.useEffect)(() => {
				if (!canUseDOM) return;
				const teardownFns = sensors.map((_ref) => {
					let { sensor } = _ref;
					return sensor.setup == null ? void 0 : sensor.setup();
				});
				return () => {
					for (const teardown of teardownFns) teardown?.();
				};
			}, sensors.map((_ref2) => {
				let { sensor } = _ref2;
				return sensor;
			}));
		}
		function useSyntheticListeners(listeners, id) {
			return (0, react.useMemo)(() => {
				return listeners.reduce((acc, _ref) => {
					let { eventName, handler } = _ref;
					acc[eventName] = (event) => {
						handler(event, id);
					};
					return acc;
				}, {});
			}, [listeners, id]);
		}
		function useWindowRect(element) {
			return (0, react.useMemo)(() => element ? getWindowClientRect(element) : null, [element]);
		}
		const defaultValue$2 = [];
		function useRects(elements, measure) {
			if (measure === void 0) measure = getClientRect;
			const [firstElement] = elements;
			const windowRect = useWindowRect(firstElement ? getWindow(firstElement) : null);
			const [rects, setRects] = (0, react.useState)(defaultValue$2);
			function measureRects() {
				setRects(() => {
					if (!elements.length) return defaultValue$2;
					return elements.map((element) => isDocumentScrollingElement(element) ? windowRect : new Rect(measure(element), element));
				});
			}
			const resizeObserver = useResizeObserver({ callback: measureRects });
			useIsomorphicLayoutEffect(() => {
				resizeObserver?.disconnect();
				measureRects();
				elements.forEach((element) => resizeObserver == null ? void 0 : resizeObserver.observe(element));
			}, [elements]);
			return rects;
		}
		function getMeasurableNode(node) {
			if (!node) return null;
			if (node.children.length > 1) return node;
			const firstChild = node.children[0];
			return isHTMLElement(firstChild) ? firstChild : node;
		}
		function useDragOverlayMeasuring(_ref) {
			let { measure } = _ref;
			const [rect, setRect] = (0, react.useState)(null);
			const resizeObserver = useResizeObserver({ callback: (0, react.useCallback)((entries) => {
				for (const { target } of entries) if (isHTMLElement(target)) {
					setRect((rect) => {
						const newRect = measure(target);
						return rect ? {
							...rect,
							width: newRect.width,
							height: newRect.height
						} : newRect;
					});
					break;
				}
			}, [measure]) });
			const [nodeRef, setRef] = useNodeRef((0, react.useCallback)((element) => {
				const node = getMeasurableNode(element);
				resizeObserver?.disconnect();
				if (node) resizeObserver?.observe(node);
				setRect(node ? measure(node) : null);
			}, [measure, resizeObserver]));
			return (0, react.useMemo)(() => ({
				nodeRef,
				rect,
				setRef
			}), [
				rect,
				nodeRef,
				setRef
			]);
		}
		const defaultSensors = [{
			sensor: PointerSensor,
			options: {}
		}, {
			sensor: KeyboardSensor,
			options: {}
		}];
		const defaultData = { current: {} };
		const defaultMeasuringConfiguration = {
			draggable: { measure: getTransformAgnosticClientRect },
			droppable: {
				measure: getTransformAgnosticClientRect,
				strategy: MeasuringStrategy.WhileDragging,
				frequency: MeasuringFrequency.Optimized
			},
			dragOverlay: { measure: getClientRect }
		};
		var DroppableContainersMap = class extends Map {
			get(id) {
				var _super$get;
				return id != null ? (_super$get = super.get(id)) != null ? _super$get : void 0 : void 0;
			}
			toArray() {
				return Array.from(this.values());
			}
			getEnabled() {
				return this.toArray().filter((_ref) => {
					let { disabled } = _ref;
					return !disabled;
				});
			}
			getNodeFor(id) {
				var _this$get$node$curren, _this$get;
				return (_this$get$node$curren = (_this$get = this.get(id)) == null ? void 0 : _this$get.node.current) != null ? _this$get$node$curren : void 0;
			}
		};
		const defaultPublicContext = {
			activatorEvent: null,
			active: null,
			activeNode: null,
			activeNodeRect: null,
			collisions: null,
			containerNodeRect: null,
			draggableNodes: /*#__PURE__*/ new Map(),
			droppableRects: /*#__PURE__*/ new Map(),
			droppableContainers: /*#__PURE__*/ new DroppableContainersMap(),
			over: null,
			dragOverlay: {
				nodeRef: { current: null },
				rect: null,
				setRef: noop
			},
			scrollableAncestors: [],
			scrollableAncestorRects: [],
			measuringConfiguration: defaultMeasuringConfiguration,
			measureDroppableContainers: noop,
			windowRect: null,
			measuringScheduled: false
		};
		const defaultInternalContext = {
			activatorEvent: null,
			activators: [],
			active: null,
			activeNodeRect: null,
			ariaDescribedById: { draggable: "" },
			dispatch: noop,
			draggableNodes: /*#__PURE__*/ new Map(),
			over: null,
			measureDroppableContainers: noop
		};
		const InternalContext = /*#__PURE__*/ (0, react.createContext)(defaultInternalContext);
		const PublicContext = /*#__PURE__*/ (0, react.createContext)(defaultPublicContext);
		function getInitialState() {
			return {
				draggable: {
					active: null,
					initialCoordinates: {
						x: 0,
						y: 0
					},
					nodes: /* @__PURE__ */ new Map(),
					translate: {
						x: 0,
						y: 0
					}
				},
				droppable: { containers: new DroppableContainersMap() }
			};
		}
		function reducer(state, action) {
			switch (action.type) {
				case Action.DragStart: return {
					...state,
					draggable: {
						...state.draggable,
						initialCoordinates: action.initialCoordinates,
						active: action.active
					}
				};
				case Action.DragMove:
					if (state.draggable.active == null) return state;
					return {
						...state,
						draggable: {
							...state.draggable,
							translate: {
								x: action.coordinates.x - state.draggable.initialCoordinates.x,
								y: action.coordinates.y - state.draggable.initialCoordinates.y
							}
						}
					};
				case Action.DragEnd:
				case Action.DragCancel: return {
					...state,
					draggable: {
						...state.draggable,
						active: null,
						initialCoordinates: {
							x: 0,
							y: 0
						},
						translate: {
							x: 0,
							y: 0
						}
					}
				};
				case Action.RegisterDroppable: {
					const { element } = action;
					const { id } = element;
					const containers = new DroppableContainersMap(state.droppable.containers);
					containers.set(id, element);
					return {
						...state,
						droppable: {
							...state.droppable,
							containers
						}
					};
				}
				case Action.SetDroppableDisabled: {
					const { id, key, disabled } = action;
					const element = state.droppable.containers.get(id);
					if (!element || key !== element.key) return state;
					const containers = new DroppableContainersMap(state.droppable.containers);
					containers.set(id, {
						...element,
						disabled
					});
					return {
						...state,
						droppable: {
							...state.droppable,
							containers
						}
					};
				}
				case Action.UnregisterDroppable: {
					const { id, key } = action;
					const element = state.droppable.containers.get(id);
					if (!element || key !== element.key) return state;
					const containers = new DroppableContainersMap(state.droppable.containers);
					containers.delete(id);
					return {
						...state,
						droppable: {
							...state.droppable,
							containers
						}
					};
				}
				default: return state;
			}
		}
		function RestoreFocus(_ref) {
			let { disabled } = _ref;
			const { active, activatorEvent, draggableNodes } = (0, react.useContext)(InternalContext);
			const previousActivatorEvent = usePrevious(activatorEvent);
			const previousActiveId = usePrevious(active == null ? void 0 : active.id);
			(0, react.useEffect)(() => {
				if (disabled) return;
				if (!activatorEvent && previousActivatorEvent && previousActiveId != null) {
					if (!isKeyboardEvent(previousActivatorEvent)) return;
					if (document.activeElement === previousActivatorEvent.target) return;
					const draggableNode = draggableNodes.get(previousActiveId);
					if (!draggableNode) return;
					const { activatorNode, node } = draggableNode;
					if (!activatorNode.current && !node.current) return;
					requestAnimationFrame(() => {
						for (const element of [activatorNode.current, node.current]) {
							if (!element) continue;
							const focusableNode = findFirstFocusableNode(element);
							if (focusableNode) {
								focusableNode.focus();
								break;
							}
						}
					});
				}
			}, [
				activatorEvent,
				disabled,
				draggableNodes,
				previousActiveId,
				previousActivatorEvent
			]);
			return null;
		}
		function applyModifiers(modifiers, _ref) {
			let { transform, ...args } = _ref;
			return modifiers != null && modifiers.length ? modifiers.reduce((accumulator, modifier) => {
				return modifier({
					transform: accumulator,
					...args
				});
			}, transform) : transform;
		}
		function useMeasuringConfiguration(config) {
			return (0, react.useMemo)(() => ({
				draggable: {
					...defaultMeasuringConfiguration.draggable,
					...config == null ? void 0 : config.draggable
				},
				droppable: {
					...defaultMeasuringConfiguration.droppable,
					...config == null ? void 0 : config.droppable
				},
				dragOverlay: {
					...defaultMeasuringConfiguration.dragOverlay,
					...config == null ? void 0 : config.dragOverlay
				}
			}), [
				config == null ? void 0 : config.draggable,
				config == null ? void 0 : config.droppable,
				config == null ? void 0 : config.dragOverlay
			]);
		}
		function useLayoutShiftScrollCompensation(_ref) {
			let { activeNode, measure, initialRect, config = true } = _ref;
			const initialized = (0, react.useRef)(false);
			const { x, y } = typeof config === "boolean" ? {
				x: config,
				y: config
			} : config;
			useIsomorphicLayoutEffect(() => {
				if (!x && !y || !activeNode) {
					initialized.current = false;
					return;
				}
				if (initialized.current || !initialRect) return;
				const node = activeNode == null ? void 0 : activeNode.node.current;
				if (!node || node.isConnected === false) return;
				const rectDelta = getRectDelta(measure(node), initialRect);
				if (!x) rectDelta.x = 0;
				if (!y) rectDelta.y = 0;
				initialized.current = true;
				if (Math.abs(rectDelta.x) > 0 || Math.abs(rectDelta.y) > 0) {
					const firstScrollableAncestor = getFirstScrollableAncestor(node);
					if (firstScrollableAncestor) firstScrollableAncestor.scrollBy({
						top: rectDelta.y,
						left: rectDelta.x
					});
				}
			}, [
				activeNode,
				x,
				y,
				initialRect,
				measure
			]);
		}
		const ActiveDraggableContext = /*#__PURE__*/ (0, react.createContext)({
			...defaultCoordinates,
			scaleX: 1,
			scaleY: 1
		});
		var Status;
		(function(Status) {
			Status[Status["Uninitialized"] = 0] = "Uninitialized";
			Status[Status["Initializing"] = 1] = "Initializing";
			Status[Status["Initialized"] = 2] = "Initialized";
		})(Status || (Status = {}));
		const DndContext = /*#__PURE__*/ (0, react.memo)(function DndContext(_ref) {
			var _sensorContext$curren, _dragOverlay$nodeRef$, _dragOverlay$rect, _over$rect;
			let { id, accessibility, autoScroll = true, children, sensors = defaultSensors, collisionDetection = rectIntersection, measuring, modifiers, ...props } = _ref;
			const [state, dispatch] = (0, react.useReducer)(reducer, void 0, getInitialState);
			const [dispatchMonitorEvent, registerMonitorListener] = useDndMonitorProvider();
			const [status, setStatus] = (0, react.useState)(Status.Uninitialized);
			const isInitialized = status === Status.Initialized;
			const { draggable: { active: activeId, nodes: draggableNodes, translate }, droppable: { containers: droppableContainers } } = state;
			const node = activeId != null ? draggableNodes.get(activeId) : null;
			const activeRects = (0, react.useRef)({
				initial: null,
				translated: null
			});
			const active = (0, react.useMemo)(() => {
				var _node$data;
				return activeId != null ? {
					id: activeId,
					data: (_node$data = node == null ? void 0 : node.data) != null ? _node$data : defaultData,
					rect: activeRects
				} : null;
			}, [activeId, node]);
			const activeRef = (0, react.useRef)(null);
			const [activeSensor, setActiveSensor] = (0, react.useState)(null);
			const [activatorEvent, setActivatorEvent] = (0, react.useState)(null);
			const latestProps = useLatestValue(props, Object.values(props));
			const draggableDescribedById = useUniqueId("DndDescribedBy", id);
			const enabledDroppableContainers = (0, react.useMemo)(() => droppableContainers.getEnabled(), [droppableContainers]);
			const measuringConfiguration = useMeasuringConfiguration(measuring);
			const { droppableRects, measureDroppableContainers, measuringScheduled } = useDroppableMeasuring(enabledDroppableContainers, {
				dragging: isInitialized,
				dependencies: [translate.x, translate.y],
				config: measuringConfiguration.droppable
			});
			const activeNode = useCachedNode(draggableNodes, activeId);
			const activationCoordinates = (0, react.useMemo)(() => activatorEvent ? getEventCoordinates(activatorEvent) : null, [activatorEvent]);
			const autoScrollOptions = getAutoScrollerOptions();
			const initialActiveNodeRect = useInitialRect(activeNode, measuringConfiguration.draggable.measure);
			useLayoutShiftScrollCompensation({
				activeNode: activeId != null ? draggableNodes.get(activeId) : null,
				config: autoScrollOptions.layoutShiftCompensation,
				initialRect: initialActiveNodeRect,
				measure: measuringConfiguration.draggable.measure
			});
			const activeNodeRect = useRect(activeNode, measuringConfiguration.draggable.measure, initialActiveNodeRect);
			const containerNodeRect = useRect(activeNode ? activeNode.parentElement : null);
			const sensorContext = (0, react.useRef)({
				activatorEvent: null,
				active: null,
				activeNode,
				collisionRect: null,
				collisions: null,
				droppableRects,
				draggableNodes,
				draggingNode: null,
				draggingNodeRect: null,
				droppableContainers,
				over: null,
				scrollableAncestors: [],
				scrollAdjustedTranslate: null
			});
			const overNode = droppableContainers.getNodeFor((_sensorContext$curren = sensorContext.current.over) == null ? void 0 : _sensorContext$curren.id);
			const dragOverlay = useDragOverlayMeasuring({ measure: measuringConfiguration.dragOverlay.measure });
			const draggingNode = (_dragOverlay$nodeRef$ = dragOverlay.nodeRef.current) != null ? _dragOverlay$nodeRef$ : activeNode;
			const draggingNodeRect = isInitialized ? (_dragOverlay$rect = dragOverlay.rect) != null ? _dragOverlay$rect : activeNodeRect : null;
			const usesDragOverlay = Boolean(dragOverlay.nodeRef.current && dragOverlay.rect);
			const nodeRectDelta = useRectDelta(usesDragOverlay ? null : activeNodeRect);
			const windowRect = useWindowRect(draggingNode ? getWindow(draggingNode) : null);
			const scrollableAncestors = useScrollableAncestors(isInitialized ? overNode != null ? overNode : activeNode : null);
			const scrollableAncestorRects = useRects(scrollableAncestors);
			const modifiedTranslate = applyModifiers(modifiers, {
				transform: {
					x: translate.x - nodeRectDelta.x,
					y: translate.y - nodeRectDelta.y,
					scaleX: 1,
					scaleY: 1
				},
				activatorEvent,
				active,
				activeNodeRect,
				containerNodeRect,
				draggingNodeRect,
				over: sensorContext.current.over,
				overlayNodeRect: dragOverlay.rect,
				scrollableAncestors,
				scrollableAncestorRects,
				windowRect
			});
			const pointerCoordinates = activationCoordinates ? add(activationCoordinates, translate) : null;
			const scrollOffsets = useScrollOffsets(scrollableAncestors);
			const scrollAdjustment = useScrollOffsetsDelta(scrollOffsets);
			const activeNodeScrollDelta = useScrollOffsetsDelta(scrollOffsets, [activeNodeRect]);
			const scrollAdjustedTranslate = add(modifiedTranslate, scrollAdjustment);
			const collisionRect = draggingNodeRect ? getAdjustedRect(draggingNodeRect, modifiedTranslate) : null;
			const collisions = active && collisionRect ? collisionDetection({
				active,
				collisionRect,
				droppableRects,
				droppableContainers: enabledDroppableContainers,
				pointerCoordinates
			}) : null;
			const overId = getFirstCollision(collisions, "id");
			const [over, setOver] = (0, react.useState)(null);
			const transform = adjustScale(usesDragOverlay ? modifiedTranslate : add(modifiedTranslate, activeNodeScrollDelta), (_over$rect = over == null ? void 0 : over.rect) != null ? _over$rect : null, activeNodeRect);
			const activeSensorRef = (0, react.useRef)(null);
			const instantiateSensor = (0, react.useCallback)((event, _ref2) => {
				let { sensor: Sensor, options } = _ref2;
				if (activeRef.current == null) return;
				const activeNode = draggableNodes.get(activeRef.current);
				if (!activeNode) return;
				const activatorEvent = event.nativeEvent;
				const sensorInstance = new Sensor({
					active: activeRef.current,
					activeNode,
					event: activatorEvent,
					options,
					context: sensorContext,
					onAbort(id) {
						if (!draggableNodes.get(id)) return;
						const { onDragAbort } = latestProps.current;
						const event = { id };
						onDragAbort?.(event);
						dispatchMonitorEvent({
							type: "onDragAbort",
							event
						});
					},
					onPending(id, constraint, initialCoordinates, offset) {
						if (!draggableNodes.get(id)) return;
						const { onDragPending } = latestProps.current;
						const event = {
							id,
							constraint,
							initialCoordinates,
							offset
						};
						onDragPending?.(event);
						dispatchMonitorEvent({
							type: "onDragPending",
							event
						});
					},
					onStart(initialCoordinates) {
						const id = activeRef.current;
						if (id == null) return;
						const draggableNode = draggableNodes.get(id);
						if (!draggableNode) return;
						const { onDragStart } = latestProps.current;
						const event = {
							activatorEvent,
							active: {
								id,
								data: draggableNode.data,
								rect: activeRects
							}
						};
						(0, react_dom.unstable_batchedUpdates)(() => {
							onDragStart?.(event);
							setStatus(Status.Initializing);
							dispatch({
								type: Action.DragStart,
								initialCoordinates,
								active: id
							});
							dispatchMonitorEvent({
								type: "onDragStart",
								event
							});
							setActiveSensor(activeSensorRef.current);
							setActivatorEvent(activatorEvent);
						});
					},
					onMove(coordinates) {
						dispatch({
							type: Action.DragMove,
							coordinates
						});
					},
					onEnd: createHandler(Action.DragEnd),
					onCancel: createHandler(Action.DragCancel)
				});
				activeSensorRef.current = sensorInstance;
				function createHandler(type) {
					return async function handler() {
						const { active, collisions, over, scrollAdjustedTranslate } = sensorContext.current;
						let event = null;
						if (active && scrollAdjustedTranslate) {
							const { cancelDrop } = latestProps.current;
							event = {
								activatorEvent,
								active,
								collisions,
								delta: scrollAdjustedTranslate,
								over
							};
							if (type === Action.DragEnd && typeof cancelDrop === "function") {
								if (await Promise.resolve(cancelDrop(event))) type = Action.DragCancel;
							}
						}
						activeRef.current = null;
						(0, react_dom.unstable_batchedUpdates)(() => {
							dispatch({ type });
							setStatus(Status.Uninitialized);
							setOver(null);
							setActiveSensor(null);
							setActivatorEvent(null);
							activeSensorRef.current = null;
							const eventName = type === Action.DragEnd ? "onDragEnd" : "onDragCancel";
							if (event) {
								(0, latestProps.current[eventName])?.(event);
								dispatchMonitorEvent({
									type: eventName,
									event
								});
							}
						});
					};
				}
			}, [draggableNodes]);
			const activators = useCombineActivators(sensors, (0, react.useCallback)((handler, sensor) => {
				return (event, active) => {
					const nativeEvent = event.nativeEvent;
					const activeDraggableNode = draggableNodes.get(active);
					if (activeRef.current !== null || !activeDraggableNode || nativeEvent.dndKit || nativeEvent.defaultPrevented) return;
					const activationContext = { active: activeDraggableNode };
					if (handler(event, sensor.options, activationContext) === true) {
						nativeEvent.dndKit = { capturedBy: sensor.sensor };
						activeRef.current = active;
						instantiateSensor(event, sensor);
					}
				};
			}, [draggableNodes, instantiateSensor]));
			useSensorSetup(sensors);
			useIsomorphicLayoutEffect(() => {
				if (activeNodeRect && status === Status.Initializing) setStatus(Status.Initialized);
			}, [activeNodeRect, status]);
			(0, react.useEffect)(() => {
				const { onDragMove } = latestProps.current;
				const { active, activatorEvent, collisions, over } = sensorContext.current;
				if (!active || !activatorEvent) return;
				const event = {
					active,
					activatorEvent,
					collisions,
					delta: {
						x: scrollAdjustedTranslate.x,
						y: scrollAdjustedTranslate.y
					},
					over
				};
				(0, react_dom.unstable_batchedUpdates)(() => {
					onDragMove?.(event);
					dispatchMonitorEvent({
						type: "onDragMove",
						event
					});
				});
			}, [scrollAdjustedTranslate.x, scrollAdjustedTranslate.y]);
			(0, react.useEffect)(() => {
				const { active, activatorEvent, collisions, droppableContainers, scrollAdjustedTranslate } = sensorContext.current;
				if (!active || activeRef.current == null || !activatorEvent || !scrollAdjustedTranslate) return;
				const { onDragOver } = latestProps.current;
				const overContainer = droppableContainers.get(overId);
				const over = overContainer && overContainer.rect.current ? {
					id: overContainer.id,
					rect: overContainer.rect.current,
					data: overContainer.data,
					disabled: overContainer.disabled
				} : null;
				const event = {
					active,
					activatorEvent,
					collisions,
					delta: {
						x: scrollAdjustedTranslate.x,
						y: scrollAdjustedTranslate.y
					},
					over
				};
				(0, react_dom.unstable_batchedUpdates)(() => {
					setOver(over);
					onDragOver?.(event);
					dispatchMonitorEvent({
						type: "onDragOver",
						event
					});
				});
			}, [overId]);
			useIsomorphicLayoutEffect(() => {
				sensorContext.current = {
					activatorEvent,
					active,
					activeNode,
					collisionRect,
					collisions,
					droppableRects,
					draggableNodes,
					draggingNode,
					draggingNodeRect,
					droppableContainers,
					over,
					scrollableAncestors,
					scrollAdjustedTranslate
				};
				activeRects.current = {
					initial: draggingNodeRect,
					translated: collisionRect
				};
			}, [
				active,
				activeNode,
				collisions,
				collisionRect,
				draggableNodes,
				draggingNode,
				draggingNodeRect,
				droppableRects,
				droppableContainers,
				over,
				scrollableAncestors,
				scrollAdjustedTranslate
			]);
			useAutoScroller({
				...autoScrollOptions,
				delta: translate,
				draggingRect: collisionRect,
				pointerCoordinates,
				scrollableAncestors,
				scrollableAncestorRects
			});
			const publicContext = (0, react.useMemo)(() => {
				return {
					active,
					activeNode,
					activeNodeRect,
					activatorEvent,
					collisions,
					containerNodeRect,
					dragOverlay,
					draggableNodes,
					droppableContainers,
					droppableRects,
					over,
					measureDroppableContainers,
					scrollableAncestors,
					scrollableAncestorRects,
					measuringConfiguration,
					measuringScheduled,
					windowRect
				};
			}, [
				active,
				activeNode,
				activeNodeRect,
				activatorEvent,
				collisions,
				containerNodeRect,
				dragOverlay,
				draggableNodes,
				droppableContainers,
				droppableRects,
				over,
				measureDroppableContainers,
				scrollableAncestors,
				scrollableAncestorRects,
				measuringConfiguration,
				measuringScheduled,
				windowRect
			]);
			const internalContext = (0, react.useMemo)(() => {
				return {
					activatorEvent,
					activators,
					active,
					activeNodeRect,
					ariaDescribedById: { draggable: draggableDescribedById },
					dispatch,
					draggableNodes,
					over,
					measureDroppableContainers
				};
			}, [
				activatorEvent,
				activators,
				active,
				activeNodeRect,
				dispatch,
				draggableDescribedById,
				draggableNodes,
				over,
				measureDroppableContainers
			]);
			return react.default.createElement(DndMonitorContext.Provider, { value: registerMonitorListener }, react.default.createElement(InternalContext.Provider, { value: internalContext }, react.default.createElement(PublicContext.Provider, { value: publicContext }, react.default.createElement(ActiveDraggableContext.Provider, { value: transform }, children)), react.default.createElement(RestoreFocus, { disabled: (accessibility == null ? void 0 : accessibility.restoreFocus) === false })), react.default.createElement(Accessibility, {
				...accessibility,
				hiddenTextDescribedById: draggableDescribedById
			}));
			function getAutoScrollerOptions() {
				const activeSensorDisablesAutoscroll = (activeSensor == null ? void 0 : activeSensor.autoScrollEnabled) === false;
				const autoScrollGloballyDisabled = typeof autoScroll === "object" ? autoScroll.enabled === false : autoScroll === false;
				const enabled = isInitialized && !activeSensorDisablesAutoscroll && !autoScrollGloballyDisabled;
				if (typeof autoScroll === "object") return {
					...autoScroll,
					enabled
				};
				return { enabled };
			}
		});
		const NullContext = /*#__PURE__*/ (0, react.createContext)(null);
		const defaultRole = "button";
		const ID_PREFIX$2 = "Draggable";
		function useDraggable(_ref) {
			let { id, data, disabled = false, attributes } = _ref;
			const key = useUniqueId(ID_PREFIX$2);
			const { activators, activatorEvent, active, activeNodeRect, ariaDescribedById, draggableNodes, over } = (0, react.useContext)(InternalContext);
			const { role = defaultRole, roleDescription = "draggable", tabIndex = 0 } = attributes != null ? attributes : {};
			const isDragging = (active == null ? void 0 : active.id) === id;
			const transform = (0, react.useContext)(isDragging ? ActiveDraggableContext : NullContext);
			const [node, setNodeRef] = useNodeRef();
			const [activatorNode, setActivatorNodeRef] = useNodeRef();
			const listeners = useSyntheticListeners(activators, id);
			const dataRef = useLatestValue(data);
			useIsomorphicLayoutEffect(() => {
				draggableNodes.set(id, {
					id,
					key,
					node,
					activatorNode,
					data: dataRef
				});
				return () => {
					const node = draggableNodes.get(id);
					if (node && node.key === key) draggableNodes.delete(id);
				};
			}, [draggableNodes, id]);
			return {
				active,
				activatorEvent,
				activeNodeRect,
				attributes: (0, react.useMemo)(() => ({
					role,
					tabIndex,
					"aria-disabled": disabled,
					"aria-pressed": isDragging && role === defaultRole ? true : void 0,
					"aria-roledescription": roleDescription,
					"aria-describedby": ariaDescribedById.draggable
				}), [
					disabled,
					role,
					tabIndex,
					isDragging,
					roleDescription,
					ariaDescribedById.draggable
				]),
				isDragging,
				listeners: disabled ? void 0 : listeners,
				node,
				over,
				setNodeRef,
				setActivatorNodeRef,
				transform
			};
		}
		function useDndContext() {
			return (0, react.useContext)(PublicContext);
		}
		const ID_PREFIX$1 = "Droppable";
		const defaultResizeObserverConfig = { timeout: 25 };
		function useDroppable(_ref) {
			let { data, disabled = false, id, resizeObserverConfig } = _ref;
			const key = useUniqueId(ID_PREFIX$1);
			const { active, dispatch, over, measureDroppableContainers } = (0, react.useContext)(InternalContext);
			const previous = (0, react.useRef)({ disabled });
			const resizeObserverConnected = (0, react.useRef)(false);
			const rect = (0, react.useRef)(null);
			const callbackId = (0, react.useRef)(null);
			const { disabled: resizeObserverDisabled, updateMeasurementsFor, timeout: resizeObserverTimeout } = {
				...defaultResizeObserverConfig,
				...resizeObserverConfig
			};
			const ids = useLatestValue(updateMeasurementsFor != null ? updateMeasurementsFor : id);
			const resizeObserver = useResizeObserver({
				callback: (0, react.useCallback)(() => {
					if (!resizeObserverConnected.current) {
						resizeObserverConnected.current = true;
						return;
					}
					if (callbackId.current != null) clearTimeout(callbackId.current);
					callbackId.current = setTimeout(() => {
						measureDroppableContainers(Array.isArray(ids.current) ? ids.current : [ids.current]);
						callbackId.current = null;
					}, resizeObserverTimeout);
				}, [resizeObserverTimeout]),
				disabled: resizeObserverDisabled || !active
			});
			const [nodeRef, setNodeRef] = useNodeRef((0, react.useCallback)((newElement, previousElement) => {
				if (!resizeObserver) return;
				if (previousElement) {
					resizeObserver.unobserve(previousElement);
					resizeObserverConnected.current = false;
				}
				if (newElement) resizeObserver.observe(newElement);
			}, [resizeObserver]));
			const dataRef = useLatestValue(data);
			(0, react.useEffect)(() => {
				if (!resizeObserver || !nodeRef.current) return;
				resizeObserver.disconnect();
				resizeObserverConnected.current = false;
				resizeObserver.observe(nodeRef.current);
			}, [nodeRef, resizeObserver]);
			(0, react.useEffect)(() => {
				dispatch({
					type: Action.RegisterDroppable,
					element: {
						id,
						key,
						disabled,
						node: nodeRef,
						rect,
						data: dataRef
					}
				});
				return () => dispatch({
					type: Action.UnregisterDroppable,
					key,
					id
				});
			}, [id]);
			(0, react.useEffect)(() => {
				if (disabled !== previous.current.disabled) {
					dispatch({
						type: Action.SetDroppableDisabled,
						id,
						key,
						disabled
					});
					previous.current.disabled = disabled;
				}
			}, [
				id,
				key,
				disabled,
				dispatch
			]);
			return {
				active,
				rect,
				isOver: (over == null ? void 0 : over.id) === id,
				node: nodeRef,
				over,
				setNodeRef
			};
		}
		// node_modules/@dnd-kit/modifiers/dist/modifiers.esm.js
		function restrictToBoundingRect(transform, rect, boundingRect) {
			const value = { ...transform };
			if (rect.top + transform.y <= boundingRect.top) value.y = boundingRect.top - rect.top;
			else if (rect.bottom + transform.y >= boundingRect.top + boundingRect.height) value.y = boundingRect.top + boundingRect.height - rect.bottom;
			if (rect.left + transform.x <= boundingRect.left) value.x = boundingRect.left - rect.left;
			else if (rect.right + transform.x >= boundingRect.left + boundingRect.width) value.x = boundingRect.left + boundingRect.width - rect.right;
			return value;
		}
		const restrictToParentElement = (_ref) => {
			let { containerNodeRect, draggingNodeRect, transform } = _ref;
			if (!draggingNodeRect || !containerNodeRect) return transform;
			return restrictToBoundingRect(transform, draggingNodeRect, containerNodeRect);
		};
		const restrictToVerticalAxis = (_ref) => {
			let { transform } = _ref;
			return {
				...transform,
				x: 0
			};
		};
		// node_modules/@dnd-kit/sortable/dist/sortable.esm.js
		/**
		* Move an array item to a different position. Returns a new array with the item moved to the new position.
		*/
		function arrayMove(array, from, to) {
			const newArray = array.slice();
			newArray.splice(to < 0 ? newArray.length + to : to, 0, newArray.splice(from, 1)[0]);
			return newArray;
		}
		function getSortedRects(items, rects) {
			return items.reduce((accumulator, id, index) => {
				const rect = rects.get(id);
				if (rect) accumulator[index] = rect;
				return accumulator;
			}, Array(items.length));
		}
		function isValidIndex(index) {
			return index !== null && index >= 0;
		}
		function itemsEqual(a, b) {
			if (a === b) return true;
			if (a.length !== b.length) return false;
			for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
			return true;
		}
		function normalizeDisabled(disabled) {
			if (typeof disabled === "boolean") return {
				draggable: disabled,
				droppable: disabled
			};
			return disabled;
		}
		const rectSortingStrategy = (_ref) => {
			let { rects, activeIndex, overIndex, index } = _ref;
			const newRects = arrayMove(rects, overIndex, activeIndex);
			const oldRect = rects[index];
			const newRect = newRects[index];
			if (!newRect || !oldRect) return null;
			return {
				x: newRect.left - oldRect.left,
				y: newRect.top - oldRect.top,
				scaleX: newRect.width / oldRect.width,
				scaleY: newRect.height / oldRect.height
			};
		};
		const defaultScale$1 = {
			scaleX: 1,
			scaleY: 1
		};
		const verticalListSortingStrategy = (_ref) => {
			var _rects$activeIndex;
			let { activeIndex, activeNodeRect: fallbackActiveRect, index, rects, overIndex } = _ref;
			const activeNodeRect = (_rects$activeIndex = rects[activeIndex]) != null ? _rects$activeIndex : fallbackActiveRect;
			if (!activeNodeRect) return null;
			if (index === activeIndex) {
				const overIndexRect = rects[overIndex];
				if (!overIndexRect) return null;
				return {
					x: 0,
					y: activeIndex < overIndex ? overIndexRect.top + overIndexRect.height - (activeNodeRect.top + activeNodeRect.height) : overIndexRect.top - activeNodeRect.top,
					...defaultScale$1
				};
			}
			const itemGap = getItemGap$1(rects, index, activeIndex);
			if (index > activeIndex && index <= overIndex) return {
				x: 0,
				y: -activeNodeRect.height - itemGap,
				...defaultScale$1
			};
			if (index < activeIndex && index >= overIndex) return {
				x: 0,
				y: activeNodeRect.height + itemGap,
				...defaultScale$1
			};
			return {
				x: 0,
				y: 0,
				...defaultScale$1
			};
		};
		function getItemGap$1(clientRects, index, activeIndex) {
			const currentRect = clientRects[index];
			const previousRect = clientRects[index - 1];
			const nextRect = clientRects[index + 1];
			if (!currentRect) return 0;
			if (activeIndex < index) return previousRect ? currentRect.top - (previousRect.top + previousRect.height) : nextRect ? nextRect.top - (currentRect.top + currentRect.height) : 0;
			return nextRect ? nextRect.top - (currentRect.top + currentRect.height) : previousRect ? currentRect.top - (previousRect.top + previousRect.height) : 0;
		}
		const ID_PREFIX = "Sortable";
		const Context = /*#__PURE__*/ react.default.createContext({
			activeIndex: -1,
			containerId: ID_PREFIX,
			disableTransforms: false,
			items: [],
			overIndex: -1,
			useDragOverlay: false,
			sortedRects: [],
			strategy: rectSortingStrategy,
			disabled: {
				draggable: false,
				droppable: false
			}
		});
		function SortableContext(_ref) {
			let { children, id, items: userDefinedItems, strategy = rectSortingStrategy, disabled: disabledProp = false } = _ref;
			const { active, dragOverlay, droppableRects, over, measureDroppableContainers } = useDndContext();
			const containerId = useUniqueId(ID_PREFIX, id);
			const useDragOverlay = Boolean(dragOverlay.rect !== null);
			const items = (0, react.useMemo)(() => userDefinedItems.map((item) => typeof item === "object" && "id" in item ? item.id : item), [userDefinedItems]);
			const isDragging = active != null;
			const activeIndex = active ? items.indexOf(active.id) : -1;
			const overIndex = over ? items.indexOf(over.id) : -1;
			const previousItemsRef = (0, react.useRef)(items);
			const itemsHaveChanged = !itemsEqual(items, previousItemsRef.current);
			const disableTransforms = overIndex !== -1 && activeIndex === -1 || itemsHaveChanged;
			const disabled = normalizeDisabled(disabledProp);
			useIsomorphicLayoutEffect(() => {
				if (itemsHaveChanged && isDragging) measureDroppableContainers(items);
			}, [
				itemsHaveChanged,
				items,
				isDragging,
				measureDroppableContainers
			]);
			(0, react.useEffect)(() => {
				previousItemsRef.current = items;
			}, [items]);
			const contextValue = (0, react.useMemo)(() => ({
				activeIndex,
				containerId,
				disabled,
				disableTransforms,
				items,
				overIndex,
				useDragOverlay,
				sortedRects: getSortedRects(items, droppableRects),
				strategy
			}), [
				activeIndex,
				containerId,
				disabled.draggable,
				disabled.droppable,
				disableTransforms,
				items,
				overIndex,
				droppableRects,
				useDragOverlay,
				strategy
			]);
			return react.default.createElement(Context.Provider, { value: contextValue }, children);
		}
		const defaultNewIndexGetter = (_ref) => {
			let { id, items, activeIndex, overIndex } = _ref;
			return arrayMove(items, activeIndex, overIndex).indexOf(id);
		};
		const defaultAnimateLayoutChanges = (_ref2) => {
			let { containerId, isSorting, wasDragging, index, items, newIndex, previousItems, previousContainerId, transition } = _ref2;
			if (!transition || !wasDragging) return false;
			if (previousItems !== items && index === newIndex) return false;
			if (isSorting) return true;
			return newIndex !== index && containerId === previousContainerId;
		};
		const defaultTransition = {
			duration: 200,
			easing: "ease"
		};
		const transitionProperty = "transform";
		const disabledTransition = /*#__PURE__*/ CSS.Transition.toString({
			property: transitionProperty,
			duration: 0,
			easing: "linear"
		});
		const defaultAttributes = { roleDescription: "sortable" };
		function useDerivedTransform(_ref) {
			let { disabled, index, node, rect } = _ref;
			const [derivedTransform, setDerivedtransform] = (0, react.useState)(null);
			const previousIndex = (0, react.useRef)(index);
			useIsomorphicLayoutEffect(() => {
				if (!disabled && index !== previousIndex.current && node.current) {
					const initial = rect.current;
					if (initial) {
						const current = getClientRect(node.current, { ignoreTransform: true });
						const delta = {
							x: initial.left - current.left,
							y: initial.top - current.top,
							scaleX: initial.width / current.width,
							scaleY: initial.height / current.height
						};
						if (delta.x || delta.y) setDerivedtransform(delta);
					}
				}
				if (index !== previousIndex.current) previousIndex.current = index;
			}, [
				disabled,
				index,
				node,
				rect
			]);
			(0, react.useEffect)(() => {
				if (derivedTransform) setDerivedtransform(null);
			}, [derivedTransform]);
			return derivedTransform;
		}
		function useSortable(_ref) {
			let { animateLayoutChanges = defaultAnimateLayoutChanges, attributes: userDefinedAttributes, disabled: localDisabled, data: customData, getNewIndex = defaultNewIndexGetter, id, strategy: localStrategy, resizeObserverConfig, transition = defaultTransition } = _ref;
			const { items, containerId, activeIndex, disabled: globalDisabled, disableTransforms, sortedRects, overIndex, useDragOverlay, strategy: globalStrategy } = (0, react.useContext)(Context);
			const disabled = normalizeLocalDisabled(localDisabled, globalDisabled);
			const index = items.indexOf(id);
			const data = (0, react.useMemo)(() => ({
				sortable: {
					containerId,
					index,
					items
				},
				...customData
			}), [
				containerId,
				customData,
				index,
				items
			]);
			const itemsAfterCurrentSortable = (0, react.useMemo)(() => items.slice(items.indexOf(id)), [items, id]);
			const { rect, node, isOver, setNodeRef: setDroppableNodeRef } = useDroppable({
				id,
				data,
				disabled: disabled.droppable,
				resizeObserverConfig: {
					updateMeasurementsFor: itemsAfterCurrentSortable,
					...resizeObserverConfig
				}
			});
			const { active, activatorEvent, activeNodeRect, attributes, setNodeRef: setDraggableNodeRef, listeners, isDragging, over, setActivatorNodeRef, transform } = useDraggable({
				id,
				data,
				attributes: {
					...defaultAttributes,
					...userDefinedAttributes
				},
				disabled: disabled.draggable
			});
			const setNodeRef = useCombinedRefs(setDroppableNodeRef, setDraggableNodeRef);
			const isSorting = Boolean(active);
			const displaceItem = isSorting && !disableTransforms && isValidIndex(activeIndex) && isValidIndex(overIndex);
			const shouldDisplaceDragSource = !useDragOverlay && isDragging;
			const dragSourceDisplacement = shouldDisplaceDragSource && displaceItem ? transform : null;
			const finalTransform = displaceItem ? dragSourceDisplacement != null ? dragSourceDisplacement : (localStrategy != null ? localStrategy : globalStrategy)({
				rects: sortedRects,
				activeNodeRect,
				activeIndex,
				overIndex,
				index
			}) : null;
			const newIndex = isValidIndex(activeIndex) && isValidIndex(overIndex) ? getNewIndex({
				id,
				items,
				activeIndex,
				overIndex
			}) : index;
			const activeId = active == null ? void 0 : active.id;
			const previous = (0, react.useRef)({
				activeId,
				items,
				newIndex,
				containerId
			});
			const itemsHaveChanged = items !== previous.current.items;
			const shouldAnimateLayoutChanges = animateLayoutChanges({
				active,
				containerId,
				isDragging,
				isSorting,
				id,
				index,
				items,
				newIndex: previous.current.newIndex,
				previousItems: previous.current.items,
				previousContainerId: previous.current.containerId,
				transition,
				wasDragging: previous.current.activeId != null
			});
			const derivedTransform = useDerivedTransform({
				disabled: !shouldAnimateLayoutChanges,
				index,
				node,
				rect
			});
			(0, react.useEffect)(() => {
				if (isSorting && previous.current.newIndex !== newIndex) previous.current.newIndex = newIndex;
				if (containerId !== previous.current.containerId) previous.current.containerId = containerId;
				if (items !== previous.current.items) previous.current.items = items;
			}, [
				isSorting,
				newIndex,
				containerId,
				items
			]);
			(0, react.useEffect)(() => {
				if (activeId === previous.current.activeId) return;
				if (activeId != null && previous.current.activeId == null) {
					previous.current.activeId = activeId;
					return;
				}
				const timeoutId = setTimeout(() => {
					previous.current.activeId = activeId;
				}, 50);
				return () => clearTimeout(timeoutId);
			}, [activeId]);
			return {
				active,
				activeIndex,
				attributes,
				data,
				rect,
				index,
				newIndex,
				items,
				isOver,
				isSorting,
				isDragging,
				listeners,
				node,
				overIndex,
				over,
				setNodeRef,
				setActivatorNodeRef,
				setDroppableNodeRef,
				setDraggableNodeRef,
				transform: derivedTransform != null ? derivedTransform : finalTransform,
				transition: getTransition()
			};
			function getTransition() {
				if (derivedTransform || itemsHaveChanged && previous.current.newIndex === index) return disabledTransition;
				if (shouldDisplaceDragSource && !isKeyboardEvent(activatorEvent) || !transition) return;
				if (isSorting || shouldAnimateLayoutChanges) return CSS.Transition.toString({
					...transition,
					property: transitionProperty
				});
			}
		}
		function normalizeLocalDisabled(localDisabled, globalDisabled) {
			var _localDisabled$dragga, _localDisabled$droppa;
			if (typeof localDisabled === "boolean") return {
				draggable: localDisabled,
				droppable: false
			};
			return {
				draggable: (_localDisabled$dragga = localDisabled == null ? void 0 : localDisabled.draggable) != null ? _localDisabled$dragga : globalDisabled.draggable,
				droppable: (_localDisabled$droppa = localDisabled == null ? void 0 : localDisabled.droppable) != null ? _localDisabled$droppa : globalDisabled.droppable
			};
		}
		function hasSortableData(entry) {
			if (!entry) return false;
			const data = entry.data.current;
			if (data && "sortable" in data && typeof data.sortable === "object" && "containerId" in data.sortable && "items" in data.sortable && "index" in data.sortable) return true;
			return false;
		}
		const directions = [
			KeyboardCode.Down,
			KeyboardCode.Right,
			KeyboardCode.Up,
			KeyboardCode.Left
		];
		const sortableKeyboardCoordinates = (event, _ref) => {
			let { context: { active, collisionRect, droppableRects, droppableContainers, over, scrollableAncestors } } = _ref;
			if (directions.includes(event.code)) {
				event.preventDefault();
				if (!active || !collisionRect) return;
				const filteredContainers = [];
				droppableContainers.getEnabled().forEach((entry) => {
					if (!entry || entry != null && entry.disabled) return;
					const rect = droppableRects.get(entry.id);
					if (!rect) return;
					switch (event.code) {
						case KeyboardCode.Down:
							if (collisionRect.top < rect.top) filteredContainers.push(entry);
							break;
						case KeyboardCode.Up:
							if (collisionRect.top > rect.top) filteredContainers.push(entry);
							break;
						case KeyboardCode.Left:
							if (collisionRect.left > rect.left) filteredContainers.push(entry);
							break;
						case KeyboardCode.Right: if (collisionRect.left < rect.left) filteredContainers.push(entry);
					}
				});
				const collisions = closestCorners({
					active,
					collisionRect,
					droppableRects,
					droppableContainers: filteredContainers,
					pointerCoordinates: null
				});
				let closestId = getFirstCollision(collisions, "id");
				if (closestId === (over == null ? void 0 : over.id) && collisions.length > 1) closestId = collisions[1].id;
				if (closestId != null) {
					const activeDroppable = droppableContainers.get(active.id);
					const newDroppable = droppableContainers.get(closestId);
					const newRect = newDroppable ? droppableRects.get(newDroppable.id) : null;
					const newNode = newDroppable == null ? void 0 : newDroppable.node.current;
					if (newNode && newRect && activeDroppable && newDroppable) {
						const hasDifferentScrollAncestors = getScrollableAncestors(newNode).some((element, index) => scrollableAncestors[index] !== element);
						const hasSameContainer = isSameContainer(activeDroppable, newDroppable);
						const isAfterActive = isAfter(activeDroppable, newDroppable);
						const offset = hasDifferentScrollAncestors || !hasSameContainer ? {
							x: 0,
							y: 0
						} : {
							x: isAfterActive ? collisionRect.width - newRect.width : 0,
							y: isAfterActive ? collisionRect.height - newRect.height : 0
						};
						const rectCoordinates = {
							x: newRect.left,
							y: newRect.top
						};
						return offset.x && offset.y ? rectCoordinates : subtract(rectCoordinates, offset);
					}
				}
			}
		};
		function isSameContainer(a, b) {
			if (!hasSortableData(a) || !hasSortableData(b)) return false;
			return a.data.current.sortable.containerId === b.data.current.sortable.containerId;
		}
		function isAfter(a, b) {
			if (!hasSortableData(a) || !hasSortableData(b)) return false;
			if (!isSameContainer(a, b)) return false;
			return a.data.current.sortable.index < b.data.current.sortable.index;
		}
		const ACTION_ICON = {
			process: "M7 3h7l5 5v13H7zM14 3v5h5M9 13h6M9 17h6",
			templates: "M7 4h8l4 4v12H7zM15 4v4h4M9 12h6M9 16h4",
			review: "M8 4h8v3a4 4 0 0 1-8 0zM6 20l2.2-6h7.6L18 20M9 20h6"
		};
		const STATUS_KEY = {
			uploaded: "statusUploaded",
			checked: "statusChecked",
			optimized: "statusOptimized",
			failed: "statusFailed"
		};
		const AI_EMPTY = "模型没有返回可用内容";
		function lineIcon(React, d) {
			return React.createElement("svg", {
				viewBox: "0 0 24 24",
				width: 16,
				height: 16,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.7,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true
			}, React.createElement("path", { d }));
		}
		function statusText(t, status) {
			return t(STATUS_KEY[status] || "statusChecked");
		}
		function roleLabel(t, role) {
			const key = `role_${role || "paragraph"}`;
			const text = t(key);
			return text && text !== key ? text : t("role_paragraph");
		}
		function aiErrorText(t, error) {
			const message = error?.message || "";
			if (message === AI_EMPTY) return t("aiEmptyResult");
			return message || t("aiFailed");
		}
		function Workspace({ history, stats, controller, t, Button }) {
			const React = require("react");
			const cards = [
				["statDocs", stats?.documents ?? 0],
				["statChecks", stats?.checks ?? 0],
				["statIssues", stats?.issues ?? 0],
				["statOptimized", stats?.optimized ?? 0]
			];
			return React.createElement(PageShell, { title: t("workspaceTitle") }, React.createElement("section", { className: "tod-section" }, React.createElement("h2", null, t("overview")), React.createElement("div", { className: "tod-stats-grid" }, cards.map(([key, value]) => React.createElement("div", {
				key,
				className: "tod-stat"
			}, React.createElement("span", null, t(key)), React.createElement("strong", null, value))))), React.createElement("section", { className: "tod-section" }, React.createElement("h2", null, t("quickActions")), React.createElement("div", { className: "tod-actions-grid" }, [
				[
					"process",
					true,
					"actionUpload",
					"actionUploadHint"
				],
				[
					"templates",
					false,
					"actionTemplates",
					"actionTemplatesHint"
				],
				[
					"review",
					false,
					"actionReview",
					"actionReviewHint"
				]
			].map(([id, primary, title, hint]) => React.createElement(Button, {
				key: id,
				type: "button",
				variant: "ghost",
				className: "tod-action-card",
				"data-primary": primary ? "true" : "false",
				onClick: () => controller.choose(id)
			}, lineIcon(React, ACTION_ICON[id]), React.createElement("span", { className: "tod-action-copy" }, React.createElement("strong", null, t(title)), React.createElement("span", null, t(hint))))))), React.createElement("section", { className: "tod-section" }, React.createElement("div", { className: "tod-section-head" }, React.createElement("h2", null, t("recentDocs")), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				onClick: () => controller.choose("review")
			}, t("viewAll"))), history.length === 0 ? React.createElement(EmptyState, {
				title: t("emptyDocs"),
				action: React.createElement(Button, {
					type: "button",
					variant: "primary",
					size: "sm",
					onClick: () => controller.choose("process")
				}, t("goUpload"))
			}) : React.createElement("div", { className: "tod-doc-list" }, history.slice(0, 6).map((item) => {
				const count = item.issueCount ?? item.issues ?? 0;
				const meta = item.type ? fill(t("issueMeta"), {
					type: item.type,
					n: count
				}) : fill(t("issueMetaBare"), { n: count });
				return React.createElement("button", {
					key: item.id,
					type: "button",
					className: "tod-doc-row",
					onClick: () => controller.choose("review", item.id)
				}, React.createElement("span", { className: "tod-doc-name" }, item.name || t("unnamed")), React.createElement("span", { className: "tod-badge" }, statusText(t, item.status)), React.createElement("span", { className: "tod-doc-meta" }, meta));
			}))));
		}
		const UPLOAD_ICON = "M12 16V4M12 4l-4 4M12 4l4 4M4 20h16";
		const FILE_ICON = "M7 3h7l5 5v13H7zM14 3v5h5";
		const ARROW_ICON = "M5 12h12M13 6l6 6-6 6";
		const EYE_ICON = "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6";
		const FALLBACK_TYPES = [{
			id: "notice",
			name: "通知"
		}];
		function successMark(React) {
			return React.createElement("span", {
				className: "tod-done-mark",
				"aria-hidden": true
			}, React.createElement("svg", {
				viewBox: "0 0 24 24",
				width: 22,
				height: 22,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 2.2,
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}, React.createElement("path", { d: "M5.5 12.5l4 4 9-9" })));
		}
		function formatFileSize(size) {
			if (size < 1024) return `${size} B`;
			return `${(size / 1024).toFixed(size < 10240 ? 2 : 0)} KB`;
		}
		function TypeCombobox({ types = [], value, onChange, disabled = false, t, label, placeholder }) {
			const React = require("react");
			const { Button, Menu, MenuItemButton, Input, IconChevronDownOutlineRegular } = primitives();
			const [open, setOpen] = React.useState(false);
			const [query, setQuery] = React.useState("");
			const typeLabel = label || t("docType");
			const typePlaceholder = placeholder || t("typeSearch");
			const options = types.length ? types : FALLBACK_TYPES;
			const current = options.find((item) => item.id === value) || options[0];
			const needle = query.trim().toLowerCase();
			const filtered = needle ? options.filter((item) => item.name.toLowerCase().includes(needle) || String(item.id).toLowerCase().includes(needle)) : options;
			const close = () => {
				setOpen(false);
				setQuery("");
			};
			return React.createElement(Field, { label: typeLabel }, React.createElement("div", { className: "tod-combobox" }, React.createElement(Menu, {
				open: open && !disabled,
				onClose: close,
				selectedId: current?.id,
				items: [],
				autoFocus: false,
				align: "start",
				side: "bottom",
				portal: true,
				minWidthFromAnchor: true,
				dense: true,
				className: "tod-combobox-menu",
				anchor: React.createElement(Button, {
					type: "button",
					variant: "outline",
					className: "tod-type-trigger",
					disabled,
					"aria-label": typeLabel,
					"aria-expanded": open ? "true" : "false",
					"aria-haspopup": "menu",
					"data-open": open ? "" : void 0,
					onClick: () => {
						if (!disabled) setOpen((prev) => !prev);
					},
					onKeyDown: (event) => {
						if (event.key === "ArrowDown" || event.key === "ArrowUp") {
							event.preventDefault();
							if (!disabled) setOpen(true);
						}
					}
				}, React.createElement("span", { className: "tod-type-value" }, current?.name || typePlaceholder), React.createElement(IconChevronDownOutlineRegular, { size: 12 })),
				children: React.createElement(React.Fragment, null, React.createElement(Input, {
					value: query,
					placeholder: typePlaceholder,
					"aria-label": typePlaceholder,
					spellCheck: false,
					autoComplete: "off",
					onChange: (event) => setQuery(event.target.value),
					onMouseDown: (event) => event.stopPropagation()
				}), filtered.length === 0 ? React.createElement("span", {
					className: "tod-type-empty",
					role: "status"
				}, t("typeEmpty")) : filtered.map((item) => React.createElement(MenuItemButton, {
					key: item.id,
					current: item.id === current?.id,
					onSelect: () => {
						onChange(item.id);
						close();
					}
				}, item.name)))
			})));
		}
		function ProcessView({ types = [], run, notify, setResult, setPreviewModel, setShowPreview, controller, Button, t }) {
			const React = require("react");
			const [file, setFile] = React.useState(null);
			const [type, setType] = React.useState("notice");
			const [phase, setPhase] = React.useState("");
			const [jobId, setJobId] = React.useState(null);
			const [dragging, setDragging] = React.useState(false);
			const inputRef = React.useRef(null);
			const pickingRef = React.useRef(false);
			const busy = phase === "upload" || phase === "check";
			const done = phase === "done";
			const openPicker = () => {
				if (pickingRef.current || !inputRef.current) return;
				pickingRef.current = true;
				try {
					inputRef.current.click();
				} finally {
					pickingRef.current = false;
				}
			};
			const onFile = (next) => {
				if (!next) return;
				if (/\.(doc|wps)$/i.test(next.name)) {
					setFile(null);
					setJobId(null);
					setPhase("");
					notify?.error?.(t("saveAsDocx"));
					return;
				}
				setFile(next);
				setJobId(null);
				setPhase("");
			};
			const resetFile = () => {
				setFile(null);
				setJobId(null);
				setPhase("");
				if (inputRef.current) inputRef.current.value = "";
				openPicker();
			};
			const startCheck = () => {
				if (!file || busy) return;
				setPhase("upload");
				file.arrayBuffer().then((buffer) => {
					setPhase("check");
					return run(() => request("POST", "/api/plugin/taichi_official_doc/check", {
						filename: file.name,
						type,
						bytes: Array.from(new Uint8Array(buffer))
					}));
				}).then((payload) => {
					setResult(payload);
					setPreviewModel(payload.model);
					setJobId(payload?.id || null);
					setPhase("done");
					notify?.success?.(t("checkDone"));
				}).catch(() => setPhase(""));
			};
			const fileInput = React.createElement("input", {
				ref: inputRef,
				className: "tod-file-input",
				type: "file",
				accept: ".docx,.doc,.wps",
				"aria-label": t("chooseFile"),
				onClick: (event) => event.stopPropagation(),
				onChange: (event) => onFile(event.target.files?.[0])
			});
			const uploadSection = file ? React.createElement("div", { className: "tod-card tod-file-row" }, lineIcon(React, FILE_ICON), React.createElement("div", { className: "tod-file-copy" }, React.createElement("strong", null, file.name), React.createElement("span", null, formatFileSize(file.size))), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				disabled: busy,
				onClick: resetFile
			}, t("reselect")), fileInput) : React.createElement("div", {
				className: "tod-drop",
				role: "button",
				tabIndex: 0,
				"data-active": dragging ? "true" : "false",
				"aria-label": t("dropAria"),
				onClick: (event) => {
					if (event.target === inputRef.current || pickingRef.current) return;
					openPicker();
				},
				onKeyDown: (event) => {
					if (event.key === "Enter" || event.key === " ") {
						event.preventDefault();
						openPicker();
					}
				},
				onDragOver: (event) => {
					event.preventDefault();
					setDragging(true);
				},
				onDragLeave: () => setDragging(false),
				onDrop: (event) => {
					event.preventDefault();
					setDragging(false);
					onFile(event.dataTransfer.files?.[0]);
				}
			}, lineIcon(React, UPLOAD_ICON), React.createElement("p", { className: "tod-drop-title" }, t("dropTitle")), React.createElement("p", { className: "tod-drop-hint" }, t("dropHint")), React.createElement("p", { className: "tod-drop-meta" }, t("dropMeta")), fileInput);
			const checkLabel = phase === "upload" ? t("uploading") : phase === "check" ? t("checking") : t("startCheck");
			return React.createElement(PageShell, { title: t("processTitle") }, React.createElement("section", { className: "tod-section" }, React.createElement("h2", null, t("uploadDoc")), uploadSection), React.createElement("section", { className: "tod-section" }, React.createElement("div", { className: "tod-card" }, React.createElement(TypeCombobox, {
				types,
				value: type,
				onChange: setType,
				disabled: busy || done,
				t
			}))), done ? React.createElement("section", {
				className: "tod-card tod-done-card",
				role: "status",
				"aria-live": "polite"
			}, React.createElement("div", { className: "tod-done-head" }, successMark(React), React.createElement("div", { className: "tod-done-copy" }, React.createElement("strong", null, t("checkDone")), React.createElement("span", null, file?.name || t("unnamed")))), React.createElement("div", { className: "tod-done-actions" }, React.createElement(Button, {
				type: "button",
				variant: "primary",
				onClick: () => controller.choose("review", jobId || void 0)
			}, lineIcon(React, ARROW_ICON), t("viewResult")), React.createElement(Button, {
				type: "button",
				variant: "outline",
				onClick: () => setShowPreview(true)
			}, lineIcon(React, EYE_ICON), t("previewA4")))) : React.createElement("div", { className: "tod-actions" }, React.createElement(Button, {
				type: "button",
				variant: "primary",
				disabled: !file || busy,
				onClick: startCheck
			}, checkLabel)));
		}
		function groupIssues(issues) {
			const map = /* @__PURE__ */ new Map();
			for (const issue of issues) {
				const key = issue.rule_id || issue.id || issue.name;
				if (!map.has(key)) map.set(key, {
					key,
					severity: issue.severity,
					name: issue.name,
					check_type: issue.check_type || "format",
					rule_id: issue.rule_id || issue.id,
					fix: issue.fix || issue.suggestion || "",
					reason: issue.reason || issue.message || "",
					standard_ref: issue.standard_ref || "",
					fixable: issue.fixable !== false,
					items: []
				});
				map.get(key).items.push(issue);
			}
			return [...map.values()];
		}
		function applicableAiIndexes(issues) {
			const indexes = [];
			(issues ?? []).forEach((item, index) => {
				if (item?.original && item?.suggestion) indexes.push(index);
			});
			return indexes;
		}
		function applyAiSelection(result, payload, aiIssues, selected) {
			const chosen = new Set(selected);
			return {
				result: payload && (payload.issues || payload.model) ? {
					...result,
					id: payload.id || result?.id,
					issues: payload.issues ?? result?.issues,
					model: payload.model ?? result?.model
				} : result,
				aiIssues: aiIssues.filter((_, index) => !chosen.has(index)),
				aiSelected: []
			};
		}
		function Review({ result, setResult, setPreviewModel, setShowPreview, run, busy, notify, Button, controller, t, aiGroups = [], aiSelection = null, setAiSelection, aiModelsLoading = false }) {
			const React = require("react");
			const [filter, setFilter] = React.useState("all");
			const [selected, setSelected] = React.useState(() => /* @__PURE__ */ new Set());
			const [expanded, setExpanded] = React.useState(() => /* @__PURE__ */ new Set());
			const [darkHits, setDarkHits] = React.useState(null);
			const [analysis, setAnalysis] = React.useState("");
			const [aiSummary, setAiSummary] = React.useState("");
			const [aiIssues, setAiIssues] = React.useState([]);
			const [aiSelected, setAiSelected] = React.useState(() => /* @__PURE__ */ new Set());
			const [aiBusy, setAiBusy] = React.useState(false);
			const [aiError, setAiError] = React.useState("");
			const [fixedFile, setFixedFile] = React.useState(null);
			React.useEffect(() => {
				setSelected(/* @__PURE__ */ new Set());
				setExpanded(/* @__PURE__ */ new Set());
				setAnalysis("");
				setAiSummary("");
				setAiIssues([]);
				setAiSelected(/* @__PURE__ */ new Set());
				setAiBusy(false);
				setAiError("");
				setFixedFile(null);
				setDarkHits(null);
			}, [result?.id]);
			if (!result?.id) return React.createElement(PageShell, { title: t("reviewTitle") }, React.createElement(EmptyState, { title: t("reviewEmpty") }));
			const all = result?.issues ?? [];
			const counts = {
				all: all.length,
				P0: all.filter((item) => item.severity === "P0").length,
				P1: all.filter((item) => item.severity === "P1").length,
				P2: all.filter((item) => item.severity === "P2").length
			};
			const groups = groupIssues(all.filter((item) => filter === "all" || item.severity === filter));
			const fixableIds = groups.filter((group) => group.fixable !== false).map((group) => group.key);
			const fixableRuleIds = [...new Set(all.filter((item) => item.fixable !== false).map((item) => item.rule_id || item.id))];
			const allVisibleSelected = fixableIds.length > 0 && fixableIds.every((id) => selected.has(id));
			const applicableAi = applicableAiIndexes(aiIssues);
			const allAiSelected = applicableAi.length > 0 && applicableAi.every((index) => aiSelected.has(index));
			const toggle = (id) => {
				setSelected((prev) => {
					const next = new Set(prev);
					if (next.has(id)) next.delete(id);
					else next.add(id);
					return next;
				});
			};
			const applyIds = (ids) => run(() => request("POST", "/api/plugin/taichi_official_doc/fix", {
				id: result.id,
				issues: ids
			}).then((file) => {
				setFixedFile(file);
				setPreviewModel(file.model);
				setSelected(/* @__PURE__ */ new Set());
				const report = file.report || {};
				const unfixed = report.unfixed?.length ?? 0;
				notify?.success?.(fill(t(unfixed ? "fixResultUnfixed" : "fixResult"), {
					cleared: report.cleared?.length ?? 0,
					remaining: report.remaining ?? file.issues?.length ?? 0,
					unfixed
				}));
				return file;
			}));
			const filters = [
				{
					value: "all",
					label: fill(t("filterAll"), { n: counts.all })
				},
				{
					value: "P0",
					label: fill(t("filterP0"), { n: counts.P0 })
				},
				{
					value: "P1",
					label: fill(t("filterP1"), { n: counts.P1 })
				},
				{
					value: "P2",
					label: fill(t("filterP2"), { n: counts.P2 })
				}
			];
			return React.createElement(PageShell, {
				title: t("reviewTitle"),
				fill: true,
				actions: React.createElement(React.Fragment, null, React.createElement(Button, {
					type: "button",
					variant: "primary",
					disabled: selected.size === 0 || busy,
					onClick: () => applyIds([...selected])
				}, busy ? t("processing") : selected.size ? fill(t("applySelectedCount"), { n: selected.size }) : t("applySelected")), React.createElement(Button, {
					type: "button",
					variant: "outline",
					disabled: fixableRuleIds.length === 0 || busy,
					onClick: () => applyIds(fixableRuleIds)
				}, busy ? t("processing") : t("fixAll")), React.createElement(Button, {
					type: "button",
					variant: "outline",
					disabled: !fixedFile,
					onClick: () => {
						if (!fixedFile) return;
						download(fixedFile);
						notify?.success?.(t("downloadedOk"));
					}
				}, t("downloadFixed")), React.createElement(OverflowMenu, {
					label: t("more"),
					items: [
						{
							id: "print",
							label: t("printPdf"),
							onSelect: () => printA4()
						},
						{
							id: "preview",
							label: t("previewA4"),
							onSelect: () => setShowPreview(true)
						},
						{
							id: "layout",
							label: t("liveLayout"),
							onSelect: () => controller?.choose?.("arrange")
						},
						{
							id: "dark",
							label: t("darkScan"),
							disabled: busy,
							onSelect: () => run(() => request("POST", "/api/plugin/taichi_official_doc/dark-bid", { id: result.id }).then((payload) => {
								setDarkHits(payload.hits || []);
								return payload;
							}), { success: t("darkScanOk") })
						}
					]
				})),
				toolbar: React.createElement(React.Fragment, null, React.createElement(Filters, {
					id: "tod-review-filter",
					label: t("filterLabel"),
					value: filter,
					options: filters,
					onChange: setFilter
				}), React.createElement(Button, {
					type: "button",
					variant: "ghost",
					size: "sm",
					disabled: fixableIds.length === 0,
					onClick: () => setSelected((prev) => {
						const next = new Set(prev);
						if (allVisibleSelected) fixableIds.forEach((id) => next.delete(id));
						else fixableIds.forEach((id) => next.add(id));
						return next;
					})
				}, allVisibleSelected ? t("clearSelection") : t("selectAll")))
			}, React.createElement("div", { className: "tod-review" }, darkHits ? React.createElement("div", { className: "tod-card" }, React.createElement("div", { className: "tod-review-row" }, React.createElement("h2", null, fill(t("darkTitle"), { n: darkHits.length })), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				onClick: () => setDarkHits(null)
			}, t("darkClose"))), darkHits.length === 0 ? React.createElement("p", null, t("darkClean")) : darkHits.map((hit, index) => React.createElement("p", { key: index }, fill(t("darkHit"), hit))), React.createElement(Button, {
				type: "button",
				variant: "primary",
				size: "sm",
				disabled: busy,
				onClick: () => run(() => request("POST", "/api/plugin/taichi_official_doc/dark-bid/redact", { id: result.id }).then((file) => {
					download(file);
					setPreviewModel(file.model);
					return file;
				}), { success: t("darkRedactOk") })
			}, busy ? t("processing") : t("darkRedact"))) : null, React.createElement("div", { className: "tod-review-split" }, React.createElement("div", { className: "tod-review-list" }, groups.length === 0 ? React.createElement(EmptyState, { title: t("noMatch") }) : groups.map((group) => React.createElement("div", {
				key: group.key,
				className: group.fixable === false ? "tod-issue-group tod-issue-hint" : "tod-issue-group"
			}, React.createElement("label", { className: "tod-issue-main" }, React.createElement("input", {
				type: "checkbox",
				checked: group.fixable !== false && selected.has(group.key),
				disabled: group.fixable === false,
				onChange: () => {
					if (group.fixable !== false) toggle(group.key);
				}
			}), React.createElement("span", { className: `tod-sev tod-sev-${String(group.severity || "P2").toLowerCase()}` }, group.severity || "P2"), React.createElement("strong", null, group.name || group.check_type), group.items.length > 1 ? React.createElement("span", { className: "tod-count" }, fill(t("places"), { n: group.items.length })) : null, group.standard_ref ? React.createElement("span", { className: "tod-ref" }, fill(t("clause"), { ref: group.standard_ref })) : null, React.createElement("span", { className: "tod-rule" }, group.rule_id || ""), group.fixable === false ? React.createElement("span", { className: "tod-ref" }, t("hintOnly")) : null), group.fix ? React.createElement("p", { className: "tod-fix" }, `→ ${group.fix}`) : null, group.reason ? React.createElement("p", { className: "tod-reason" }, group.reason) : null, group.items.length > 1 ? React.createElement("button", {
				type: "button",
				className: "tod-linkish",
				onClick: () => setExpanded((prev) => {
					const next = new Set(prev);
					if (next.has(group.key)) next.delete(group.key);
					else next.add(group.key);
					return next;
				})
			}, expanded.has(group.key) ? t("collapseDetails") : fill(t("expandDetails"), { n: group.items.length })) : null, group.items.length === 1 && group.items[0].original ? React.createElement("p", { className: "tod-original" }, fill(t("originalQuote"), { text: group.items[0].original })) : null, expanded.has(group.key) ? group.items.map((item, index) => React.createElement("p", {
				key: `${group.key}-${index}`,
				className: "tod-original"
			}, `${item.location || ""} ${item.original || ""}`)) : null))), React.createElement("div", { className: "tod-review-ai" }, React.createElement("div", { className: "tod-card tod-ai-panel-card" }, React.createElement("strong", null, t("aiTitle")), React.createElement("div", { className: "tod-ai-model-field" }, React.createElement("span", null, t("aiModel")), React.createElement(AiModelSelect, {
				groups: aiGroups,
				value: aiSelection,
				onChange: setAiSelection,
				t,
				loading: aiModelsLoading,
				fullWidth: true
			})), React.createElement("div", { className: "tod-ai-analyze-row" }, React.createElement(Button, {
				type: "button",
				variant: "primary",
				size: "sm",
				disabled: aiBusy || busy || !aiSelection,
				onClick: () => {
					setAiBusy(true);
					setAiError("");
					run(() => runAi("analyze", aiAnalyzePrompt(result), aiSelection).catch((error) => {
						const text = aiErrorText(t, error);
						setAiError(text);
						setAnalysis("");
						setAiSummary("");
						setAiIssues([]);
						throw new Error(text);
					}).then((payload) => {
						setAnalysis(payload.text || "");
						setAiSummary(payload.summary || "");
						setAiIssues(payload.issues || []);
						setAiSelected(/* @__PURE__ */ new Set());
						return payload;
					}), { success: t("analyzedOk") }).finally(() => setAiBusy(false));
				}
			}, aiBusy ? t("analyzing") : aiIssues.length || aiSummary ? t("aiRetry") : t("startAnalyze")))), aiBusy ? React.createElement("div", { className: "tod-card tod-ai-panel-card" }, React.createElement("div", { className: "tod-ai-loading" }, React.createElement("strong", null, t("analyzing")), React.createElement("p", null, t("analyzingHint")))) : null, aiError && !aiBusy ? React.createElement("div", { className: "tod-card tod-ai-panel-card" }, React.createElement("strong", null, t("aiFailedTitle")), React.createElement("p", { className: "tod-reason" }, aiError)) : null, !aiBusy && aiSummary ? React.createElement("div", { className: "tod-card tod-ai-panel-card" }, React.createElement("strong", null, t("aiSummary")), React.createElement("p", { className: "tod-ai-summary" }, aiSummary)) : null, !aiBusy && aiIssues.length ? React.createElement("div", { className: "tod-card tod-ai-panel-card" }, React.createElement("div", { className: "tod-review-row" }, React.createElement("h2", null, fill(t("aiFound"), { n: aiIssues.length })), React.createElement("div", { className: "tod-ai-actions" }, React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				disabled: applicableAi.length === 0 || busy,
				onClick: () => setAiSelected(allAiSelected ? /* @__PURE__ */ new Set() : new Set(applicableAi))
			}, allAiSelected ? t("clearSelection") : t("selectAll")), React.createElement(Button, {
				type: "button",
				variant: "primary",
				size: "sm",
				disabled: aiSelected.size === 0 || busy,
				onClick: () => {
					const selected = [...aiSelected];
					const suggestions = selected.map((index) => aiIssues[index]).filter((item) => item.original && item.suggestion);
					run(() => request("POST", "/api/plugin/taichi_official_doc/ai", {
						action: "apply",
						id: result.id,
						suggestions
					}).then((payload) => {
						const next = applyAiSelection(result, payload, aiIssues, selected);
						setResult?.(next.result);
						if (next.result?.model) setPreviewModel(next.result.model);
						setAiIssues(next.aiIssues);
						setAiSelected(new Set(next.aiSelected));
						return payload;
					}), { success: t("fixedOk") });
				}
			}, aiSelected.size ? fill(t("applySelectedCount"), { n: aiSelected.size }) : t("applySelected")))), aiIssues.map((item, index) => {
				const applicable = Boolean(item.original && item.suggestion);
				return React.createElement("label", {
					key: index,
					className: "tod-ai-item"
				}, React.createElement("input", {
					type: "checkbox",
					checked: applicable && aiSelected.has(index),
					disabled: !applicable,
					onChange: () => {
						if (!applicable) return;
						setAiSelected((prev) => {
							const next = new Set(prev);
							if (next.has(index)) next.delete(index);
							else next.add(index);
							return next;
						});
					}
				}), React.createElement("span", null, React.createElement("strong", null, fill(t("aiItem"), {
					n: index + 1,
					type: item.type || "",
					severity: item.severity || ""
				})), item.location ? React.createElement("p", { className: "tod-reason" }, item.location) : null, item.original ? React.createElement("p", null, item.original) : null, item.suggestion ? React.createElement("p", { className: "tod-fix" }, `→ ${item.suggestion}`) : null, item.reason ? React.createElement("p", { className: "tod-reason" }, item.reason) : null));
			})) : null, !aiBusy && !aiError && (aiSummary || analysis) && !aiIssues.length ? React.createElement("div", { className: "tod-card tod-ai-panel-card" }, React.createElement("p", null, t("aiClean"))) : null, !aiBusy && !aiError && !aiSummary && !aiIssues.length && analysis ? React.createElement("div", {
				className: "tod-card tod-ai-panel-card",
				"data-tod-analysis": ""
			}, React.createElement("h2", null, t("aiReport")), React.createElement("pre", { className: "tod-analysis" }, analysis)) : null, !aiBusy && !aiError && !analysis && !aiIssues.length && !aiSummary ? React.createElement(EmptyState, { title: t("aiEmpty") }) : null))));
		}
		const EDITABLE_ROLES = [
			"title",
			"recipient",
			"body",
			"heading1",
			"heading2",
			"heading3",
			"heading4",
			"signature",
			"date",
			"header_org",
			"header_number",
			"footer_info",
			"cc",
			"attachment",
			"issuer",
			"documentNumber"
		];
		const ROLE_STYLE = {
			title: {
				font: "方正小标宋简体",
				size: 22,
				align: "center"
			},
			recipient: {
				font: "仿宋_GB2312",
				size: 16,
				align: "left"
			},
			body: {
				font: "仿宋_GB2312",
				size: 16,
				align: "justify",
				line: 28,
				firstLineIndent: 2
			},
			heading1: {
				font: "黑体",
				size: 16,
				align: "left",
				headingLevel: 1
			},
			heading2: {
				font: "楷体_GB2312",
				size: 16,
				align: "left",
				headingLevel: 2
			},
			heading3: {
				font: "仿宋_GB2312",
				size: 16,
				align: "left",
				headingLevel: 3,
				bold: true
			},
			heading4: {
				font: "仿宋_GB2312",
				size: 16,
				align: "left",
				headingLevel: 4
			},
			signature: {
				font: "仿宋_GB2312",
				size: 16,
				align: "right"
			},
			date: {
				font: "仿宋_GB2312",
				size: 16,
				align: "right"
			},
			header_org: {
				font: "方正小标宋简体",
				size: 30,
				align: "center",
				color: "#E00000"
			},
			header_number: {
				font: "仿宋_GB2312",
				size: 16,
				align: "center"
			},
			footer_info: {
				font: "仿宋_GB2312",
				size: 14,
				align: "right"
			},
			cc: {
				font: "仿宋_GB2312",
				size: 14,
				align: "left"
			},
			attachment: {
				font: "仿宋_GB2312",
				size: 16,
				align: "left"
			},
			issuer: {
				font: "楷体_GB2312",
				size: 16,
				align: "right"
			},
			documentNumber: {
				font: "仿宋_GB2312",
				size: 16,
				align: "center"
			}
		};
		function styledRole(role, text = "") {
			return {
				role,
				text,
				...ROLE_STYLE[role] || ROLE_STYLE.body
			};
		}
		function insertBeforeFooter(paragraphs, item) {
			const index = paragraphs.findIndex((paragraph) => paragraph.role === "footer_line" || paragraph.role === "footer_info" || paragraph.role === "cc");
			if (index < 0) return [...paragraphs, item];
			return [
				...paragraphs.slice(0, index),
				item,
				...paragraphs.slice(index)
			];
		}
		let arrangeRowSeq = 0;
		function nextArrangeKey() {
			arrangeRowSeq += 1;
			return `arrange-${arrangeRowSeq}`;
		}
		const ARRANGE_TYPE_WINDOW = 800;
		function cloneArrangeModel(model) {
			if (typeof structuredClone === "function") return structuredClone(model);
			return JSON.parse(JSON.stringify(model));
		}
		function arrangeGrip(React) {
			return React.createElement("svg", {
				width: 14,
				height: 14,
				viewBox: "0 0 16 16",
				"aria-hidden": true
			}, [
				[5, 4],
				[11, 4],
				[5, 8],
				[11, 8],
				[5, 12],
				[11, 12]
			].map(([cx, cy], i) => React.createElement("circle", {
				key: i,
				cx,
				cy,
				r: 1.15,
				fill: "currentColor"
			})));
		}
		function arrangeBlocks(paragraphs, keys) {
			const blocks = [];
			paragraphs.forEach((paragraph, index) => {
				const item = {
					paragraph,
					index,
					rowKey: keys[index]
				};
				if (isOrderAnchor(paragraph)) {
					blocks.push({
						kind: "anchor",
						item
					});
					return;
				}
				const last = blocks[blocks.length - 1];
				if (last?.kind === "items") last.items.push(item);
				else blocks.push({
					kind: "items",
					items: [item]
				});
			});
			return blocks;
		}
		function arrangeItemBody(React, { paragraph, index, rowKey, tables, t, Button, onRole, onBold, onDelete, onText, itemRef, handleRef, handleProps, style, isDragging, isOver }) {
			const { IconTrashOutlineRegular } = primitives();
			const anchor = isOrderAnchor(paragraph);
			const textLocked = anchor || paragraph.tableIndex != null;
			const label = paragraph.tableIndex != null ? fill(t("tableLabel"), { n: paragraph.tableIndex + 1 }) : roleLabel(t, paragraph.role);
			const roleOptions = EDITABLE_ROLES.includes(paragraph.role) ? EDITABLE_ROLES : [paragraph.role, ...EDITABLE_ROLES];
			const moveControls = anchor ? null : React.createElement("div", { className: "tod-arrange-move" }, React.createElement("button", {
				type: "button",
				className: "tod-arrange-grip",
				ref: handleRef,
				...handleProps,
				"aria-label": t("dragReorder")
			}, arrangeGrip(React)));
			return React.createElement("div", {
				key: rowKey,
				ref: itemRef,
				className: "tod-arrange-item",
				"data-role": paragraph.role || "body",
				"data-arrange-index": index,
				...style ? { style } : {},
				...textLocked ? { "data-locked": "" } : {},
				...isDragging ? { "data-dragging": "" } : {},
				...isOver && !isDragging ? { "data-drop": "" } : {}
			}, React.createElement("div", { className: "tod-arrange-item-head" }, moveControls, textLocked ? React.createElement("span", { className: "tod-arrange-item-label" }, label) : React.createElement("div", { className: "tod-arrange-item-tools" }, React.createElement(DropdownSelect, {
				label: fill(t("roleAria"), { label }),
				value: paragraph.role || "body",
				options: roleOptions.map((role) => ({
					value: role,
					label: roleLabel(t, role)
				})),
				onChange: (role) => onRole(index, role),
				className: "tod-dropdown-role"
			}), React.createElement(IconToolButton, {
				Button,
				label: paragraph.bold ? t("unbold") : t("bold"),
				icon: React.createElement(paragraph.bold ? UnboldGlyph : BoldGlyph, { size: 16 }),
				pressed: !!paragraph.bold,
				onClick: () => onBold(index)
			}), React.createElement(IconToolButton, {
				Button,
				label: t("delete"),
				icon: React.createElement(IconTrashOutlineRegular, { size: 16 }),
				className: "tod-icon-btn-danger",
				onClick: () => onDelete(index)
			})), React.createElement("span", { className: "tod-arrange-item-index" }, fill(t("paraIndex"), { n: index + 1 }))), textLocked ? React.createElement("p", { className: "tod-md-help" }, paragraph.tableIndex != null ? (tables[paragraph.tableIndex]?.headers || []).join(" / ") || t("tableHint") : paragraph.role === "red_line" ? t("redLineHint") : t("footerLineHint")) : React.createElement("textarea", {
				"aria-label": label,
				value: paragraph.text || "",
				onChange: (event) => onText(index, event.target.value)
			}));
		}
		function ArrangeSortableItem(props) {
			const React = require("react");
			const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging, isOver } = useSortable({ id: props.rowKey });
			return arrangeItemBody(React, {
				...props,
				itemRef: setNodeRef,
				handleRef: setActivatorNodeRef,
				handleProps: {
					...attributes,
					...listeners
				},
				style: {
					transform: CSS.Transform.toString(transform),
					transition
				},
				isDragging,
				isOver
			});
		}
		function MarkdownView({ markdown, setMarkdown, markdownType, setMarkdownType, types, previewModel, setPreviewModel, run, busy, Button, controller, t, aiDrafting = false, aiGroups = [], aiSelection = null, setAiSelection, aiModelsLoading = false }) {
			const React = require("react");
			const { DisclosureRow, Tooltip, IconListPenOutlineRegular, IconRefreshOutlineRegular, IconDownloadOutlineRegular, IconInfoOutlineRegular } = primitives();
			const { config } = useDocumentConfig();
			const [zoom, setZoom] = React.useState(.75);
			const [fit, setFit] = React.useState(true);
			const [help, setHelp] = React.useState(false);
			const previewRef = React.useRef(null);
			const hydratedRef = React.useRef(false);
			const allowClearRef = React.useRef(false);
			const hasContent = !!String(markdown || "").trim();
			const liveModel = React.useMemo(() => {
				if (!hasContent) return null;
				return applyLayoutConfig(parseMarkdown(markdown, markdownType || "notice"), config);
			}, [
				markdown,
				markdownType,
				config,
				hasContent
			]);
			const displayModel = liveModel || (!hasContent ? previewModel : null);
			const hasPreview = !!displayModel?.paragraphs?.length;
			React.useEffect(() => {
				if (aiDrafting) return;
				if (hydratedRef.current) return;
				if (String(markdown || "").trim()) {
					hydratedRef.current = true;
					return;
				}
				if (!previewModel?.paragraphs?.length) return;
				hydratedRef.current = true;
				setMarkdown(modelToMarkdown(previewModel));
				if (previewModel.type) setMarkdownType(previewModel.type);
			}, [
				aiDrafting,
				markdown,
				previewModel,
				setMarkdown,
				setMarkdownType
			]);
			React.useEffect(() => {
				if (liveModel) {
					setPreviewModel(liveModel);
					return;
				}
				if (allowClearRef.current) setPreviewModel(null);
			}, [liveModel, setPreviewModel]);
			const nudgeZoom = (delta) => {
				const next = Math.max(.25, Math.min(2, Number((readPreviewZoom(previewRef.current, fit, zoom) + delta).toFixed(2))));
				setFit(false);
				setZoom(next);
			};
			const markEdited = (next) => {
				allowClearRef.current = true;
				setMarkdown(next);
			};
			const empty = aiDrafting ? React.createElement("div", {
				className: "tod-md-empty",
				role: "status"
			}, React.createElement("strong", null, t("drafting")), React.createElement("span", null, t("draftingHint"))) : React.createElement("div", {
				className: "tod-md-empty",
				role: "status"
			}, React.createElement("strong", null, t("previewEmpty")), React.createElement("span", null, t("previewEmptyHint")));
			const locked = busy || aiDrafting;
			const iconButton = (label, icon, onClick) => React.createElement(Tooltip, {
				label,
				side: "bottom"
			}, React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				"aria-label": label,
				icon,
				onClick
			}));
			return React.createElement(PageShell, {
				title: t("markdownTitle"),
				fill: true,
				actions: hasPreview ? React.createElement("div", { className: "tod-page-actions" }, React.createElement(ZoomToolbar, {
					Button,
					t,
					fit,
					zoom,
					onFit: () => setFit(true),
					onNudge: nudgeZoom
				}), iconButton(t("downloadDocx"), React.createElement(IconDownloadOutlineRegular, { size: 16 }), () => run(() => request("POST", "/api/plugin/taichi_official_doc/markdown/download", {
					model: displayModel,
					type: markdownType || displayModel?.type,
					layout: config
				}).then(download), { success: t("downloadedOk") }))) : null
			}, React.createElement("div", {
				className: "tod-split",
				"aria-busy": aiDrafting ? "true" : void 0
			}, React.createElement("div", { className: "tod-md-pane" }, React.createElement("div", { className: "tod-md-editor" }, React.createElement(TypeCombobox, {
				types,
				value: markdownType,
				onChange: setMarkdownType,
				t,
				label: t("chooseType")
			}), React.createElement(Field, {
				label: t("pasteMarkdown"),
				children: React.createElement("div", { className: "tod-md-editor-body" }, aiDrafting ? React.createElement("div", {
					className: "tod-ai-loading tod-md-drafting",
					role: "status"
				}, React.createElement("strong", null, t("drafting")), React.createElement("p", null, t("draftingHint"))) : React.createElement("textarea", {
					"aria-label": t("pasteMarkdown"),
					placeholder: t("markdownPlaceholder"),
					value: markdown,
					spellCheck: false,
					onChange: (event) => markEdited(event.target.value)
				}))
			}), React.createElement("div", { className: "tod-md-toolbar" }, React.createElement("div", { className: "tod-md-actions-primary" }, React.createElement(AiModelSelect, {
				groups: aiGroups,
				value: aiSelection,
				onChange: setAiSelection,
				t,
				loading: aiModelsLoading
			}), React.createElement(Button, {
				type: "button",
				variant: "outline",
				size: "sm",
				icon: React.createElement(IconListPenOutlineRegular, { size: 14 }),
				disabled: locked || !hasContent,
				onClick: () => run(() => runAi("polish", polishPrompt(markdown), aiSelection).catch((error) => {
					throw new Error(aiErrorText(t, error));
				}).then((payload) => {
					markEdited(payload.text);
					return payload;
				}), { success: t("polishedOk") })
			}, locked ? t("processing") : t("polish")), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				icon: React.createElement(IconRefreshOutlineRegular, { size: 14 }),
				disabled: locked || !hasContent,
				onClick: () => run(() => runAi("deai", deaiPrompt(markdown), aiSelection).catch((error) => {
					throw new Error(aiErrorText(t, error));
				}).then((payload) => {
					markEdited(payload.text);
					return payload;
				}), { success: t("polishedOk") })
			}, locked ? t("processing") : t("deai")), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				disabled: locked || !hasContent,
				onClick: () => run(() => runAi("concise", concisePrompt(markdown), aiSelection).catch((error) => {
					throw new Error(aiErrorText(t, error));
				}).then((payload) => {
					markEdited(payload.text);
					return payload;
				}), { success: t("polishedOk") })
			}, locked ? t("processing") : t("concise")), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				disabled: locked || !hasContent,
				onClick: () => run(() => runAi("formal", formalPrompt(markdown), aiSelection).catch((error) => {
					throw new Error(aiErrorText(t, error));
				}).then((payload) => {
					markEdited(payload.text);
					return payload;
				}), { success: t("polishedOk") })
			}, locked ? t("processing") : t("formal"))), React.createElement("div", { className: "tod-md-actions-preview" }, React.createElement(Button, {
				type: "button",
				variant: "primary",
				size: "sm",
				disabled: locked || !hasPreview,
				onClick: () => controller?.choose?.("arrange")
			}, t("sendArrange"))), React.createElement(DisclosureRow, {
				icon: React.createElement(IconInfoOutlineRegular, { size: 16 }),
				title: t("syntaxTitle"),
				open: help,
				expandable: true,
				expandOnRowClick: true,
				onToggle: () => setHelp((value) => !value)
			}, React.createElement("p", { className: "tod-md-help" }, t("syntaxHelp")))))), React.createElement("div", {
				ref: previewRef,
				className: "tod-md-preview"
			}, React.createElement(A4Preview, {
				model: displayModel,
				zoom,
				setZoom,
				Button,
				empty,
				showZoom: false,
				cssFit: fit,
				config,
				t
			}))));
		}
		function NumberField({ label, value, onChange, min, max, step = .1, suffix }) {
			const React = require("react");
			return React.createElement("label", { className: "tod-cfg-field" }, React.createElement("span", null, label), React.createElement("input", {
				type: "number",
				value,
				min,
				max,
				step,
				onChange: (event) => onChange(parseFloat(event.target.value) || 0)
			}), suffix ? React.createElement("em", null, suffix) : null);
		}
		function SelectField({ label, value, options, onChange }) {
			const React = require("react");
			return React.createElement("label", { className: "tod-cfg-field" }, React.createElement("span", null, label), React.createElement(DropdownSelect, {
				label,
				value,
				options,
				onChange
			}));
		}
		function TextField({ label, value, onChange, placeholder }) {
			const React = require("react");
			return React.createElement("label", { className: "tod-cfg-field tod-cfg-field-wide" }, React.createElement("span", null, label), React.createElement("input", {
				type: "text",
				value: value || "",
				placeholder,
				onChange: (event) => onChange(event.target.value)
			}));
		}
		function CheckField({ label, checked, onChange }) {
			const React = require("react");
			const Checkbox = primitives().Checkbox;
			if (typeof Checkbox === "function") return React.createElement("label", { className: "tod-cfg-check" }, React.createElement(Checkbox, {
				checked: !!checked,
				onChange: (event) => onChange(typeof event === "boolean" ? event : !!event?.target?.checked)
			}), React.createElement("span", null, label));
			return React.createElement("label", { className: "tod-cfg-check" }, React.createElement("input", {
				type: "checkbox",
				checked: !!checked,
				onChange: (event) => onChange(event.target.checked)
			}), React.createElement("span", null, label));
		}
		function FormatSettings({ config, patch, reset, Button, t }) {
			const React = require("react");
			const [advanced, setAdvanced] = React.useState(false);
			const cfg = config;
			return React.createElement("div", { className: "tod-cfg" }, React.createElement("h2", null, t("formatTitle")), React.createElement("section", { className: "tod-cfg-section" }, React.createElement("h3", null, t("margins")), React.createElement("div", { className: "tod-cfg-grid" }, React.createElement(NumberField, {
				label: t("marginTop"),
				value: cfg.margins.top,
				min: 1,
				max: 5,
				onChange: (v) => patch({ margins: {
					...cfg.margins,
					top: v
				} })
			}), React.createElement(NumberField, {
				label: t("marginBottom"),
				value: cfg.margins.bottom,
				min: 1,
				max: 5,
				onChange: (v) => patch({ margins: {
					...cfg.margins,
					bottom: v
				} })
			}), React.createElement(NumberField, {
				label: t("marginLeft"),
				value: cfg.margins.left,
				min: 1,
				max: 5,
				onChange: (v) => patch({ margins: {
					...cfg.margins,
					left: v
				} })
			}), React.createElement(NumberField, {
				label: t("marginRight"),
				value: cfg.margins.right,
				min: 1,
				max: 5,
				onChange: (v) => patch({ margins: {
					...cfg.margins,
					right: v
				} })
			}))), React.createElement("section", { className: "tod-cfg-section" }, React.createElement("h3", null, t("docTitle")), React.createElement(SelectField, {
				label: t("font"),
				value: cfg.title.fontFamily,
				options: CN_FONT_OPTIONS,
				onChange: (v) => patch({ title: {
					...cfg.title,
					fontFamily: v
				} })
			}), React.createElement(SelectField, {
				label: t("fontSize"),
				value: cfg.title.fontSize,
				options: FONT_SIZE_OPTIONS,
				onChange: (v) => patch({ title: {
					...cfg.title,
					fontSize: Number(v)
				} })
			})), React.createElement("section", { className: "tod-cfg-section" }, React.createElement("h3", null, t("body")), React.createElement(SelectField, {
				label: t("font"),
				value: cfg.body.fontFamily,
				options: CN_FONT_OPTIONS.slice(2),
				onChange: (v) => patch({ body: {
					...cfg.body,
					fontFamily: v
				} })
			}), React.createElement(SelectField, {
				label: t("fontSize"),
				value: cfg.body.fontSize,
				options: FONT_SIZE_OPTIONS,
				onChange: (v) => patch({ body: {
					...cfg.body,
					fontSize: Number(v)
				} })
			}), React.createElement(NumberField, {
				label: t("lineSpacing"),
				value: cfg.body.lineSpacing,
				min: 20,
				max: 40,
				step: .5,
				suffix: "pt",
				onChange: (v) => patch({ body: {
					...cfg.body,
					lineSpacing: v
				} })
			}), React.createElement(NumberField, {
				label: t("indent"),
				value: cfg.body.firstLineIndent,
				min: 0,
				max: 4,
				step: .5,
				suffix: "em",
				onChange: (v) => patch({ body: {
					...cfg.body,
					firstLineIndent: v
				} })
			})), React.createElement("section", { className: "tod-cfg-section" }, React.createElement("h3", null, t("pageNumber")), React.createElement(CheckField, {
				label: t("showPageNumber"),
				checked: cfg.pageNumber.show,
				onChange: (v) => patch({ pageNumber: {
					...cfg.pageNumber,
					show: v
				} })
			}), cfg.pageNumber.show ? React.createElement(React.Fragment, null, React.createElement(SelectField, {
				label: t("font"),
				value: cfg.pageNumber.font,
				options: ["宋体", "Times New Roman"],
				onChange: (v) => patch({ pageNumber: {
					...cfg.pageNumber,
					font: v
				} })
			}), React.createElement(SelectField, {
				label: t("style"),
				value: cfg.pageNumber.position,
				options: [{
					value: "center",
					label: t("pageCenter")
				}, {
					value: "right-left",
					label: t("pageGb")
				}],
				onChange: (v) => patch({ pageNumber: {
					...cfg.pageNumber,
					position: v
				} })
			})) : null), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				onClick: () => setAdvanced((value) => !value)
			}, advanced ? t("advancedHide") : t("advancedShow")), advanced ? React.createElement(React.Fragment, null, React.createElement("section", { className: "tod-cfg-section" }, React.createElement("h3", null, t("headerBlock")), React.createElement(CheckField, {
				label: t("headerOn"),
				checked: cfg.header.enabled,
				onChange: (v) => patch({ header: {
					...cfg.header,
					enabled: v
				} })
			}), cfg.header.enabled ? React.createElement(React.Fragment, null, React.createElement(TextField, {
				label: t("orgName"),
				value: cfg.header.orgName,
				placeholder: t("orgPh"),
				onChange: (v) => patch({ header: {
					...cfg.header,
					orgName: v
				} })
			}), React.createElement(TextField, {
				label: t("docNumber"),
				value: cfg.header.docNumber,
				placeholder: t("numberPh"),
				onChange: (v) => patch({ header: {
					...cfg.header,
					docNumber: v
				} })
			}), React.createElement(TextField, {
				label: t("signer"),
				value: cfg.header.signer,
				placeholder: t("signerPh"),
				onChange: (v) => patch({ header: {
					...cfg.header,
					signer: v
				} })
			})) : null), React.createElement("section", { className: "tod-cfg-section" }, React.createElement("h3", null, t("footerBlock")), React.createElement(CheckField, {
				label: t("footerOn"),
				checked: cfg.footerNote.enabled,
				onChange: (v) => patch({ footerNote: {
					...cfg.footerNote,
					enabled: v
				} })
			}), cfg.footerNote.enabled ? React.createElement(React.Fragment, null, React.createElement(TextField, {
				label: t("cc"),
				value: cfg.footerNote.cc,
				placeholder: t("ccPh"),
				onChange: (v) => patch({ footerNote: {
					...cfg.footerNote,
					cc: v
				} })
			}), React.createElement(TextField, {
				label: t("printer"),
				value: cfg.footerNote.printer,
				onChange: (v) => patch({ footerNote: {
					...cfg.footerNote,
					printer: v
				} })
			}), React.createElement(TextField, {
				label: t("printDate"),
				value: cfg.footerNote.printDate,
				placeholder: t("printDatePh"),
				onChange: (v) => patch({ footerNote: {
					...cfg.footerNote,
					printDate: v
				} })
			})) : null), React.createElement("section", { className: "tod-cfg-section" }, React.createElement("h3", null, t("special")), React.createElement(CheckField, {
				label: t("firstBold"),
				checked: cfg.special.firstParaBold,
				onChange: (v) => patch({ special: {
					...cfg.special,
					firstParaBold: v
				} })
			}), React.createElement(CheckField, {
				label: t("h3Bold"),
				checked: cfg.special.heading3Bold,
				onChange: (v) => patch({ special: {
					...cfg.special,
					heading3Bold: v
				} })
			}), React.createElement(CheckField, {
				label: t("stamp"),
				checked: cfg.special.stamp,
				onChange: (v) => patch({ special: {
					...cfg.special,
					stamp: v
				} })
			}), cfg.special.stamp ? React.createElement(React.Fragment, null, React.createElement("label", { className: "tod-cfg-field tod-cfg-field-wide" }, React.createElement("span", null, t("stampPng")), React.createElement("input", {
				type: "file",
				accept: "image/png",
				"aria-label": t("stampPng"),
				onChange: (event) => {
					const file = event.target.files?.[0];
					if (!file) return;
					const reader = new FileReader();
					reader.onload = () => patch({ special: {
						...cfg.special,
						stampImage: reader.result
					} });
					reader.readAsDataURL(file);
				}
			})), cfg.special.stampImage ? React.createElement("div", { className: "tod-cfg-stamp" }, React.createElement("img", {
				src: cfg.special.stampImage,
				alt: t("stampAlt")
			}), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				onClick: () => patch({ special: {
					...cfg.special,
					stampImage: ""
				} })
			}, t("remove"))) : null, React.createElement(NumberField, {
				label: t("stampPage"),
				value: cfg.special.stampPage,
				min: 0,
				max: 99,
				step: 1,
				suffix: t("stampPageSuffix"),
				onChange: (v) => patch({ special: {
					...cfg.special,
					stampPage: Math.round(v)
				} })
			})) : null)) : null, React.createElement(Button, {
				type: "button",
				variant: "outline",
				className: "tod-cfg-reset",
				onClick: reset
			}, t("resetDefault")));
		}
		function ArrangeView({ previewModel, setPreviewModel, setMarkdown, setMarkdownType, run, busy, Button, controller, t }) {
			const React = require("react");
			const { Tooltip, IconDownloadOutlineRegular } = primitives();
			const { config, patch, reset, replace } = useDocumentConfig();
			const [zoom, setZoom] = React.useState(.75);
			const [fit, setFit] = React.useState(true);
			const [tab, setTab] = React.useState("format");
			const syncedRef = React.useRef(null);
			const previewRef = React.useRef(null);
			const orderKeys = React.useRef([]);
			const pastRef = React.useRef([]);
			const futureRef = React.useRef([]);
			const modelRef = React.useRef(previewModel);
			const writtenRef = React.useRef(null);
			const coalesceRef = React.useRef(null);
			const undoRef = React.useRef(() => {});
			const redoRef = React.useRef(() => {});
			const [historyRev, setHistoryRev] = React.useState(0);
			modelRef.current = previewModel;
			const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
			const nudgeZoom = (delta) => {
				const next = Math.max(.25, Math.min(2, Number((readPreviewZoom(previewRef.current, fit, zoom) + delta).toFixed(2))));
				setFit(false);
				setZoom(next);
			};
			const goMarkdown = () => {
				if (previewModel?.paragraphs?.length && setMarkdown) {
					setMarkdown(modelToMarkdown(previewModel));
					if (previewModel.type && setMarkdownType) setMarkdownType(previewModel.type);
				}
				controller?.choose?.("markdown");
			};
			const layoutModel = React.useMemo(() => previewModel ? applyLayoutConfig(previewModel, config) : null, [previewModel, config]);
			const paragraphs = previewModel?.paragraphs ?? [];
			const tables = previewModel?.tables ?? [];
			const hasContent = paragraphs.length > 0;
			if (orderKeys.current.length !== paragraphs.length) orderKeys.current = paragraphs.map(() => nextArrangeKey());
			React.useEffect(() => {
				if (!previewModel || syncedRef.current === previewModel) return;
				syncedRef.current = previewModel;
				replace(syncChromeFields(config, previewModel));
			}, [previewModel]);
			React.useEffect(() => {
				if (previewModel === writtenRef.current) return;
				pastRef.current = [];
				futureRef.current = [];
				coalesceRef.current = null;
				setHistoryRev((value) => value + 1);
			}, [previewModel]);
			React.useEffect(() => {
				const onKey = (event) => {
					if (!(event.metaKey || event.ctrlKey) || event.altKey) return;
					const key = event.key.toLowerCase();
					const undoKey = key === "z" && !event.shiftKey;
					const redoKey = key === "y" || key === "z" && event.shiftKey;
					if (!undoKey && !redoKey) return;
					if (!event.target?.closest?.("[data-taichi-official-doc]")) return;
					const field = event.target?.closest?.("input, textarea, [contenteditable=\"true\"]");
					if (field && !field.closest(".tod-arrange-list")) return;
					event.preventDefault();
					if (undoKey) undoRef.current();
					else redoRef.current();
				};
				window.addEventListener("keydown", onKey);
				return () => window.removeEventListener("keydown", onKey);
			}, []);
			const publish = (next) => {
				writtenRef.current = next;
				modelRef.current = next;
				setPreviewModel(next);
			};
			const commit = (produce, historyKey) => {
				const model = modelRef.current;
				if (!model?.paragraphs) return;
				const keysBefore = orderKeys.current.slice();
				const next = produce(model);
				if (!next || next === model) return;
				const now = Date.now();
				const burst = coalesceRef.current;
				if (!(historyKey && burst?.key === historyKey && now < burst.until)) {
					pastRef.current = [...pastRef.current, {
						model: cloneArrangeModel(model),
						keys: keysBefore
					}].slice(-50);
					futureRef.current = [];
					setHistoryRev((value) => value + 1);
				}
				coalesceRef.current = historyKey ? {
					key: historyKey,
					until: now + ARRANGE_TYPE_WINDOW
				} : null;
				publish(next);
			};
			const restore = (entry) => {
				orderKeys.current = entry.keys.slice();
				coalesceRef.current = null;
				publish(entry.model);
				setHistoryRev((value) => value + 1);
			};
			const undo = () => {
				const current = modelRef.current;
				const past = pastRef.current;
				if (!past.length || !current) return;
				const previous = past[past.length - 1];
				pastRef.current = past.slice(0, -1);
				futureRef.current = [...futureRef.current, {
					model: cloneArrangeModel(current),
					keys: orderKeys.current.slice()
				}].slice(-50);
				restore(previous);
			};
			const redo = () => {
				const current = modelRef.current;
				const future = futureRef.current;
				if (!future.length || !current) return;
				const next = future[future.length - 1];
				futureRef.current = future.slice(0, -1);
				pastRef.current = [...pastRef.current, {
					model: cloneArrangeModel(current),
					keys: orderKeys.current.slice()
				}].slice(-50);
				restore(next);
			};
			undoRef.current = undo;
			redoRef.current = redo;
			const canUndo = pastRef.current.length > 0;
			const canRedo = futureRef.current.length > 0;
			const patchParagraph = (index, nextPatch, historyKey) => {
				commit((model) => ({
					...model,
					paragraphs: model.paragraphs.map((item, i) => i === index ? {
						...item,
						...nextPatch
					} : item)
				}), historyKey);
			};
			const changeRole = (index, role) => {
				commit((model) => ({
					...model,
					paragraphs: model.paragraphs.map((item, i) => {
						if (i !== index) return item;
						const next = styledRole(role, item.text || "");
						if (item.tableIndex != null) next.tableIndex = item.tableIndex;
						return next;
					})
				}));
			};
			const removeParagraph = (index) => {
				commit((model) => ({
					...model,
					paragraphs: model.paragraphs.filter((_, i) => i !== index)
				}));
			};
			const moveTo = (from, to) => {
				commit((model) => {
					if (!canMoveParagraph(model.paragraphs, from, to)) return model;
					const next = moveParagraph(model.paragraphs, from, to);
					if (next === model.paragraphs) return model;
					const keys = orderKeys.current.map((key, i) => key || nextArrangeKey());
					const [moved] = keys.splice(from, 1);
					keys.splice(to, 0, moved);
					orderKeys.current = keys;
					return {
						...model,
						paragraphs: next
					};
				});
			};
			const addParagraph = (role = "body") => {
				commit((model) => ({
					...model,
					paragraphs: insertBeforeFooter(model.paragraphs, styledRole(role, role === "body" ? t("newParagraph") : ""))
				}));
			};
			if (!previewModel || !hasContent && !canUndo) return React.createElement(PageShell, {
				title: t("arrangeTitle"),
				actions: React.createElement(React.Fragment, null, React.createElement(Button, {
					type: "button",
					variant: "outline",
					size: "sm",
					onClick: () => controller?.choose?.("templates")
				}, t("goTemplates")), React.createElement(Button, {
					type: "button",
					variant: "ghost",
					size: "sm",
					onClick: goMarkdown
				}, t("backMarkdown")))
			}, React.createElement(EmptyState, {
				title: t("arrangeEmpty"),
				hint: t("arrangeEmptyHint"),
				action: React.createElement("div", { className: "tod-empty-actions" }, React.createElement(Button, {
					type: "button",
					variant: "primary",
					size: "sm",
					onClick: () => controller?.choose?.("templates")
				}, t("goTemplates")), React.createElement(Button, {
					type: "button",
					variant: "outline",
					size: "sm",
					onClick: goMarkdown
				}, t("backMarkdown")))
			}));
			return React.createElement(PageShell, {
				title: t("arrangeTitle"),
				fill: true,
				actions: React.createElement("div", { className: "tod-page-actions" }, React.createElement(ZoomToolbar, {
					Button,
					t,
					fit,
					zoom,
					onFit: () => setFit(true),
					onNudge: nudgeZoom
				}), React.createElement(Button, {
					type: "button",
					variant: "ghost",
					size: "sm",
					onClick: () => controller?.choose?.("templates")
				}, t("goTemplates")), React.createElement(Button, {
					type: "button",
					variant: "ghost",
					size: "sm",
					onClick: goMarkdown
				}, t("backMarkdown")), React.createElement(Tooltip, {
					label: t("downloadDocx"),
					side: "bottom"
				}, React.createElement(Button, {
					type: "button",
					variant: "outline",
					size: "sm",
					"aria-label": t("downloadDocx"),
					icon: React.createElement(IconDownloadOutlineRegular, { size: 16 }),
					disabled: busy,
					onClick: () => run(() => request("POST", "/api/plugin/taichi_official_doc/markdown/download", {
						model: layoutModel || previewModel,
						type: previewModel?.type,
						layout: config
					}).then(download), { success: t("downloadedOk") })
				})), React.createElement(Tooltip, {
					label: t("printPdf"),
					side: "bottom"
				}, React.createElement(Button, {
					type: "button",
					variant: "outline",
					size: "sm",
					"aria-label": t("printPdf"),
					icon: React.createElement(PrintGlyph, { size: 16 }),
					onClick: () => printA4(previewRef.current)
				})))
			}, React.createElement("div", { className: "tod-split" }, React.createElement("div", { className: "tod-md-pane" }, React.createElement(Filters, {
				id: "tod-arrange-tabs",
				label: t("paneTabs"),
				value: tab,
				options: [{
					value: "format",
					label: t("formatTab")
				}, {
					value: "content",
					label: t("contentTab")
				}],
				onChange: setTab
			}), tab === "format" ? React.createElement(FormatSettings, {
				config,
				patch,
				reset,
				Button,
				t
			}) : React.createElement(React.Fragment, null, React.createElement("div", { className: "tod-arrange-toolbar" }, React.createElement(Button, {
				type: "button",
				variant: "outline",
				size: "sm",
				onClick: () => addParagraph("body")
			}, t("addBody")), React.createElement(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				onClick: () => addParagraph("heading1")
			}, t("addHeading")), React.createElement("div", {
				className: "tod-arrange-history",
				role: "group",
				"aria-label": `${t("undo")}/${t("redo")}`
			}, React.createElement(IconToolButton, {
				Button,
				label: t("undo"),
				icon: React.createElement(HistoryGlyph, {
					kind: "undo",
					size: 16
				}),
				disabled: !canUndo,
				onClick: undo
			}), React.createElement(IconToolButton, {
				Button,
				label: t("redo"),
				icon: React.createElement(HistoryGlyph, {
					kind: "redo",
					size: 16
				}),
				disabled: !canRedo,
				onClick: redo
			}))), React.createElement("div", { className: "tod-arrange-list" }, arrangeBlocks(paragraphs, orderKeys.current).map((block) => {
				const shared = {
					tables,
					t,
					Button,
					onRole: changeRole,
					onBold: (index) => patchParagraph(index, { bold: !paragraphs[index]?.bold }),
					onDelete: removeParagraph,
					onText: (index, text) => patchParagraph(index, { text }, `text:${index}`)
				};
				if (block.kind === "anchor") return arrangeItemBody(React, {
					...shared,
					...block.item
				});
				const ids = block.items.map((item) => item.rowKey);
				return React.createElement("div", {
					key: ids.slice().sort().join("|"),
					className: "tod-arrange-segment"
				}, React.createElement(DndContext, {
					sensors,
					collisionDetection: closestCenter,
					modifiers: [restrictToVerticalAxis, restrictToParentElement],
					onDragEnd: (event) => {
						const { active, over } = event;
						if (!over || active.id === over.id) return;
						moveTo(orderKeys.current.indexOf(active.id), orderKeys.current.indexOf(over.id));
					}
				}, React.createElement(SortableContext, {
					items: ids,
					strategy: verticalListSortingStrategy
				}, block.items.map((item) => React.createElement(ArrangeSortableItem, {
					key: item.rowKey,
					...shared,
					...item
				})))));
			})))), React.createElement("div", {
				ref: previewRef,
				className: "tod-md-preview"
			}, React.createElement(A4Preview, {
				model: layoutModel || previewModel,
				zoom,
				setZoom,
				Button,
				showZoom: false,
				cssFit: fit,
				config,
				t
			}))));
		}
		// src/client/plugin.js
		const inject = ["slots", "locale"];
		/** 仅把带作业 id 的检查结果写回校审；AI 分析的 issues / 模型名不能覆盖当前文档。 */
		function documentUpdateFrom(value) {
			const model = value?.model && typeof value.model === "object" && Array.isArray(value.model.paragraphs) ? value.model : null;
			if (!(value?.id && Array.isArray(value.issues))) return {
				job: null,
				model
			};
			return {
				job: value.bytes ? {
					id: value.id,
					type: value.type,
					filename: value.documentFilename || value.filename,
					issues: value.issues,
					model
				} : value,
				model
			};
		}
		function apply(ctx) {
			const state = {
				open: false,
				section: "workspace",
				docId: null,
				listeners: /* @__PURE__ */ new Set()
			};
			let cached = {
				open: state.open,
				section: state.section,
				docId: state.docId
			};
			const publish = () => {
				cached = {
					open: state.open,
					section: state.section,
					docId: state.docId
				};
				for (const listener of state.listeners) listener();
			};
			const controller = {
				open: () => {
					state.open = true;
					publish();
				},
				close: () => {
					state.open = false;
					publish();
				},
				toggle: () => {
					state.open = !state.open;
					publish();
				},
				choose: (section, docId = null) => {
					state.section = section;
					state.docId = docId;
					state.open = true;
					publish();
				},
				layout: () => ctx.get("layout"),
				subscribe: (listener) => {
					state.listeners.add(listener);
					return () => state.listeners.delete(listener);
				},
				getSnapshot: () => cached
			};
			const t = ctx.locale.bind(NS);
			ctx.effect(() => ctx.locale.register(NS, copy), "taichi-official-doc: locale");
			ctx.effect(() => ensureStyles(), "taichi-official-doc: styles");
			ctx.effect(() => {
				const home = () => {
					controller.close();
					ctx.get("layout")?.selectPanel?.(null);
				};
				document.addEventListener("dsh-activity-home", home);
				return () => document.removeEventListener("dsh-activity-home", home);
			}, "taichi-official-doc: home");
			ctx.slots.inject("shell.activity.main", () => ctx.slots.register({
				name: "shell.activity.main",
				id: "taichi-official-doc",
				order: 30,
				locale: NS,
				inject: () => ({
					controller,
					t
				})
			}, ActivityButton));
			ctx.effect(() => seatSidebar(controller), "taichi-official-doc: sidebar");
			ctx.slots.inject("main", () => ctx.slots.register({
				name: "main",
				key: "taichi-official-doc",
				locale: NS,
				inject: () => ({
					controller,
					t
				})
			}, Page));
		}
		function ensureStyles() {
			if (typeof document === "undefined" || !document.head?.appendChild) return () => {};
			const existing = document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`);
			if (existing) {
				if (existing.textContent !== "\n[data-taichi-official-doc]{\n  --tod-pad-x:clamp(24px,3vw,32px);\n  --tod-pad-y:20px;\n  --tod-pad-bottom:40px;\n  --tod-section-gap:20px;\n  --tod-card-gap:12px;\n  --tod-field-gap:6px;\n  --tod-action-gap:8px;\n  box-sizing:border-box;display:flex;flex-direction:column;gap:0;width:100%;height:100%;min-height:0;padding:0;overflow:hidden;\n  color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);font-size:13px;line-height:20px\n}\n[data-taichi-official-doc] *,[data-taichi-official-doc] *::before,[data-taichi-official-doc] *::after{box-sizing:border-box}\n[data-taichi-official-doc] .tod-page{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;gap:0}\n[data-taichi-official-doc] .tod-page-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;flex:none;padding:var(--tod-pad-y) var(--tod-pad-x) 0}\n[data-taichi-official-doc] .tod-page-titles{display:flex;flex-direction:column;gap:8px;min-width:0;flex:1}\n[data-taichi-official-doc] .tod-page-actions,[data-taichi-official-doc] .tod-actions{display:flex;flex-wrap:nowrap;align-items:center;gap:8px}\n[data-taichi-official-doc] .tod-page-actions>*{display:inline-flex;align-items:center;flex:none;height:32px}\n[data-taichi-official-doc] .tod-icon-btn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px}\n[data-taichi-official-doc] .tod-icon-btn>button,[data-taichi-official-doc] .tod-icon-btn button{box-sizing:border-box;width:32px;height:32px;min-width:32px;min-height:32px;padding:0!important;justify-content:center}\n[data-taichi-official-doc] .tod-zoom-group,[data-tod-a4-zoom-wrap] .tod-zoom-group,.tod-zoom-group{display:inline-flex;align-items:center;gap:4px;flex:none;height:32px}\n[data-taichi-official-doc] .tod-zoom-fit,[data-tod-a4-zoom],.tod-zoom-fit{display:inline-flex;align-items:center;justify-content:center;min-width:3.5em;height:32px;padding:0 8px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:20px}\n.tod-icon-btn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px}\n.tod-icon-btn>button,.tod-icon-btn button{box-sizing:border-box;width:32px;height:32px;min-width:32px;min-height:32px;padding:0!important;justify-content:center}\n[data-taichi-official-doc] .tod-page-head h1,[data-taichi-official-doc] h1{margin:0;font-size:16px;line-height:24px;font-weight:500}\n[data-taichi-official-doc] p{margin:0;color:var(--dsw-alias-label-secondary)}\n[data-taichi-official-doc] .tod-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:var(--tod-action-gap);flex:none;padding:16px var(--tod-pad-x) 0}\n[data-taichi-official-doc] .tod-filters{display:flex;flex-wrap:wrap;align-items:center;gap:var(--tod-action-gap);min-width:0}\n[data-taichi-official-doc] .tod-page-body{display:flex;flex-direction:column;gap:var(--tod-section-gap);flex:1;min-height:0;overflow:auto;padding:16px var(--tod-pad-x) var(--tod-pad-bottom)}\n[data-taichi-official-doc] .tod-page-fill .tod-page-body{overflow:hidden}\n[data-taichi-official-doc] .tod-section{display:flex;flex-direction:column;gap:var(--tod-card-gap);min-width:0}\n[data-taichi-official-doc] .tod-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px}\n[data-taichi-official-doc] h2{margin:0;font-size:14px;line-height:22px;font-weight:600}\n[data-taichi-official-doc] .tod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:var(--tod-card-gap);align-items:stretch}\n[data-taichi-official-doc] .tod-stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--tod-card-gap);align-items:stretch}\n[data-taichi-official-doc] .tod-card{border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);padding:14px 16px;background:var(--dsw-alias-bg-layer-1)}\n[data-taichi-official-doc] .tod-stat{display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:0;min-height:84px;padding:14px 16px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1)}\n[data-taichi-official-doc] .tod-stat span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n[data-taichi-official-doc] .tod-stat strong,[data-taichi-official-doc] .tod-card strong{display:block;font-size:22px;line-height:28px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary)}\n[data-taichi-official-doc] .tod-actions-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:var(--tod-card-gap)}\n[data-taichi-official-doc] button.tod-action-card{appearance:none;display:flex;align-items:flex-start;gap:12px;width:100%;height:auto;min-height:96px;padding:16px 18px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;line-height:20px;text-align:start;white-space:normal;cursor:pointer}\n[data-taichi-official-doc] button.tod-action-card:hover{background:var(--dsw-alias-interactive-bg-hover)}\n[data-taichi-official-doc] button.tod-action-card:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}\n[data-taichi-official-doc] button.tod-action-card[data-primary=true]{border-color:var(--dsw-alias-brand-primary)}\n[data-taichi-official-doc] .tod-action-card svg{flex:none;width:16px;height:16px;margin-top:3px}\n[data-taichi-official-doc] .tod-action-copy{display:flex;flex-direction:column;gap:4px;min-width:0}\n[data-taichi-official-doc] .tod-action-copy strong{font-size:14px;line-height:22px;font-weight:600}\n[data-taichi-official-doc] .tod-action-copy span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}\n[data-taichi-official-doc] .tod-doc-list{display:flex;flex-direction:column;min-width:0;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1);overflow:hidden}\n[data-taichi-official-doc] .tod-doc-row{appearance:none;display:flex;flex-wrap:wrap;align-items:center;gap:12px;width:100%;padding:12px 16px;border:0;border-bottom:1px solid var(--dsw-alias-border-l2);background:transparent;color:inherit;font:inherit;text-align:start;cursor:pointer}\n[data-taichi-official-doc] .tod-doc-row:last-child{border-bottom:0}\n[data-taichi-official-doc] .tod-doc-row:hover{background:var(--dsw-alias-interactive-bg-hover)}\n[data-taichi-official-doc] .tod-doc-row:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}\n[data-taichi-official-doc] .tod-doc-name{min-width:0;flex:1 1 8em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary)}\n[data-taichi-official-doc] .tod-doc-meta{flex:none;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;white-space:nowrap}\n[data-taichi-official-doc] .tod-badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:var(--dsw-radius-md,10px);border:1px solid var(--dsw-alias-border-l2);font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}\n[data-taichi-official-doc] .tod-source-official{background:color-mix(in srgb,var(--dsw-alias-state-info-primary) 14%,transparent);color:var(--dsw-alias-state-info-primary);border-color:transparent}\n[data-taichi-official-doc] .tod-source-user{background:color-mix(in srgb,var(--dsw-alias-state-warning-primary) 14%,transparent);color:var(--dsw-alias-state-warning-primary);border-color:transparent}\n[data-taichi-official-doc] .tod-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;max-width:520px;margin:0 auto;padding:48px 24px;text-align:center;color:var(--dsw-alias-label-secondary)}\n[data-taichi-official-doc] .tod-empty strong{color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;font-weight:600}\n[data-taichi-official-doc] .tod-empty-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:8px}\n[data-taichi-official-doc] .tod-loading{display:flex;align-items:center;justify-content:center;min-height:160px;color:var(--dsw-alias-label-secondary)}\n[data-taichi-official-doc] .tod-field{display:flex;flex-direction:column;gap:var(--tod-field-gap);min-width:0;width:100%}\n[data-taichi-official-doc] .tod-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500}\n[data-taichi-official-doc] .tod-drop{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:168px;padding:32px 24px;border:1px dashed var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);text-align:center;background:var(--dsw-alias-bg-layer-1);cursor:pointer}\n[data-taichi-official-doc] .tod-drop:hover,[data-taichi-official-doc] .tod-drop[data-active=true]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-interactive-bg-hover)}\n[data-taichi-official-doc] .tod-drop:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}\n[data-taichi-official-doc] .tod-drop svg{width:28px;height:28px;color:var(--dsw-alias-brand-primary)}\n[data-taichi-official-doc] .tod-drop-title{margin:0;color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;font-weight:600}\n[data-taichi-official-doc] .tod-drop-hint{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}\n[data-taichi-official-doc] .tod-drop-meta{margin:4px 0 0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}\n[data-taichi-official-doc] .tod-file-input{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n[data-taichi-official-doc] .tod-file-row{display:flex;align-items:center;gap:12px;min-width:0}\n[data-taichi-official-doc] .tod-file-row svg{flex:none;width:20px;height:20px;color:var(--dsw-alias-brand-primary)}\n[data-taichi-official-doc] .tod-file-copy{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}\n[data-taichi-official-doc] .tod-file-copy strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:22px;font-weight:600}\n[data-taichi-official-doc] .tod-file-copy span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}\n[data-taichi-official-doc] .tod-combobox,[data-taichi-official-doc] .tod-combobox-menu{display:block;width:100%;min-width:0}\n[data-taichi-official-doc] button.tod-type-trigger{width:100%;justify-content:space-between;min-width:0}\n[data-taichi-official-doc] .tod-type-value{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}\n[data-taichi-official-doc] .tod-type-empty{display:block;padding:8px 10px;color:var(--dsw-alias-label-tertiary);font-size:12px;text-align:center}\n[data-taichi-official-doc] .tod-hint-error{color:var(--dsw-alias-state-error-primary)}\n[data-taichi-official-doc] .tod-done-card{display:flex;flex-direction:column;gap:16px;max-width:560px}\n[data-taichi-official-doc] .tod-done-head{display:flex;align-items:flex-start;gap:12px;min-width:0}\n[data-taichi-official-doc] .tod-done-mark{flex:none;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-label-on-color)}\n[data-taichi-official-doc] .tod-done-copy{display:flex;flex-direction:column;gap:2px;min-width:0}\n[data-taichi-official-doc] .tod-done-copy strong{font-size:15px;line-height:22px;font-weight:600;color:var(--dsw-alias-label-primary)}\n[data-taichi-official-doc] .tod-done-copy span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}\n[data-taichi-official-doc] .tod-done-actions{display:flex;flex-wrap:wrap;gap:8px}\n[data-taichi-official-doc] .tod-tpl-card{display:flex;flex-direction:column;gap:12px;min-height:100%}\n[data-taichi-official-doc] .tod-tpl-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px}\n[data-taichi-official-doc] .tod-tpl-mark{flex:none;display:inline-flex;align-items:center;color:var(--dsw-alias-label-secondary)}\n[data-taichi-official-doc] .tod-tpl-card h2{font-size:15px;line-height:22px}\n[data-taichi-official-doc] .tod-tpl-card p{flex:1;font-size:12px;line-height:18px}\n[data-taichi-official-doc] .tod-tpl-actions{display:flex;flex-wrap:nowrap;align-items:center;gap:8px;margin-top:auto;min-height:32px}\n[data-taichi-official-doc] .tod-tpl-primary,[data-taichi-official-doc] .tod-tpl-primary>button,[data-taichi-official-doc] button.tod-tpl-primary{flex:1 1 auto;min-width:0;height:32px;min-height:32px;max-height:32px;padding-top:0;padding-bottom:0}\n[data-taichi-official-doc] .tod-tpl-icon-group{display:inline-flex;align-items:center;gap:4px;flex:none;height:32px;margin-left:0}\n[data-taichi-official-doc] .tod-rule-meta{display:flex;flex-wrap:wrap;gap:16px 24px}\n[data-taichi-official-doc] .tod-rule-meta span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}\n[data-taichi-official-doc] .tod-rule-meta strong{font-size:13px;line-height:20px;font-weight:600}\n[data-taichi-official-doc] .tod-format-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:var(--tod-card-gap)}\n[data-taichi-official-doc] .tod-format-chip{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base)}\n[data-taichi-official-doc] .tod-format-chip strong{font-size:13px;line-height:20px;font-weight:600}\n[data-taichi-official-doc] .tod-yaml,.tod-analysis{margin:0;padding:12px 14px;max-height:320px;overflow:auto;border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px;white-space:pre-wrap;word-break:break-word}\n[data-taichi-official-doc] .tod-rule-row{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1)}\n[data-taichi-official-doc] .tod-cfg-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n[data-taichi-official-doc] .tod-check{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}\n[data-taichi-official-doc] textarea{width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);padding:8px 10px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;resize:vertical}\n[data-taichi-official-doc] textarea:focus-visible,[data-taichi-official-doc] select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}\n[data-taichi-official-doc] .tod-yaml-edit{width:100%;min-height:360px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:18px}\n[data-taichi-official-doc] select{min-height:32px;padding:4px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit}\n[data-taichi-official-doc] .tod-about{display:flex;flex-direction:column;gap:12px;max-width:640px}\n[data-taichi-official-doc] .tod-about p{line-height:22px}\n[data-taichi-official-doc] .tod-split{display:grid;grid-template-columns:minmax(0,0.92fr) minmax(0,1.08fr);gap:20px;min-height:0;flex:1;align-items:stretch}\n[data-taichi-official-doc] .tod-md,.tod-arrange{flex:1;min-height:0}\n[data-taichi-official-doc] .tod-page-fill .tod-split{grid-template-rows:minmax(0,1fr);min-height:0}\n[data-taichi-official-doc] .tod-md-pane,[data-taichi-official-doc] .tod-md-preview{display:flex;flex-direction:column;gap:12px;min-width:0;min-height:0;height:100%;overflow:hidden;align-self:stretch}\n[data-taichi-official-doc] .tod-md-editor>.tod-field{display:flex;min-height:0;overflow:hidden}\n[data-taichi-official-doc] .tod-md-editor .tod-md-editor-body{flex:1;min-height:0}\n[data-taichi-official-doc] .tod-md-editor{display:grid;grid-template-rows:auto minmax(160px,1fr) auto;gap:12px;flex:1;min-height:0;height:100%;overflow:hidden}\n[data-taichi-official-doc] .tod-md-editor-body{display:flex;flex-direction:column;gap:8px;min-height:0;overflow:hidden}\n[data-taichi-official-doc] .tod-md-toolbar{display:flex;flex-direction:column;gap:10px;flex:none;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l2)}\n[data-taichi-official-doc] .tod-md-actions-primary,[data-taichi-official-doc] .tod-md-actions-preview{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-width:0}\n[data-taichi-official-doc] .tod-md-help{margin:0;padding:0 2px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}\n[data-taichi-official-doc] .tod-md-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;flex:1 1 auto;min-height:100%;height:100%;padding:48px 24px;text-align:center}\n[data-taichi-official-doc] .tod-md-empty strong{color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;font-weight:600}\n[data-taichi-official-doc] .tod-md-empty span{max-width:18em;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}\n[data-taichi-official-doc] .tod-md-pane textarea{display:block;width:100%;min-height:0;height:100%;padding:12px 14px;resize:none;overflow:auto;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;line-height:22px}\n[data-taichi-official-doc] .tod-md-pane textarea:focus-visible{outline:none;border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}\n[data-taichi-official-doc] .tod-arrange-list{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;padding-right:2px}\n[data-taichi-official-doc] .tod-arrange-segment{display:flex;flex-direction:column;gap:12px;min-width:0}\n[data-taichi-official-doc] .tod-arrange-item{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base)}\n[data-taichi-official-doc] .tod-arrange-item[data-locked]{background:var(--dsw-alias-bg-layer-1)}\n[data-taichi-official-doc] .tod-arrange-item-head{display:flex;align-items:center;justify-content:flex-start;gap:8px}\n[data-taichi-official-doc] .tod-arrange-item-index,[data-taichi-official-doc] .tod-arrange-item-label{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}\n[data-taichi-official-doc] .tod-arrange-item-index{margin-left:auto;flex:none}\n[data-taichi-official-doc] .tod-arrange-item-label{min-width:0}\n[data-taichi-official-doc] .tod-arrange-move{display:flex;align-items:center;gap:2px;flex:none}\n[data-taichi-official-doc] .tod-arrange-grip{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:grab}\n[data-taichi-official-doc] .tod-arrange-grip:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}\n[data-taichi-official-doc] .tod-arrange-grip:active,[data-taichi-official-doc] .tod-arrange-item[data-dragging] .tod-arrange-grip{cursor:grabbing}\n[data-taichi-official-doc] .tod-arrange-grip:focus-visible{outline:none;box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}\n[data-taichi-official-doc] .tod-arrange-item[data-dragging]{opacity:.6}\n[data-taichi-official-doc] .tod-arrange-item[data-drop]{border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}\n[data-taichi-official-doc] .tod-arrange-item-tools{display:flex;flex-wrap:wrap;align-items:center;gap:4px;min-width:0}\n[data-taichi-official-doc] .tod-dropdown{display:inline-flex;min-width:0;max-width:100%}\n[data-taichi-official-doc] button.tod-dropdown-trigger{width:100%;min-width:0;height:28px;justify-content:space-between;gap:6px}\n[data-taichi-official-doc] .tod-dropdown-value{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}\n[data-taichi-official-doc] .tod-dropdown-role{flex:1 1 7.5em;min-width:7.5em;max-width:12em}\n[data-taichi-official-doc] .tod-ai-model{flex:0 1 12em;min-width:10em;max-width:14em}\n[data-taichi-official-doc] .tod-ai-model-full,[data-taichi-official-doc] .tod-ai-model.tod-ai-model-full{flex:1;min-width:0;max-width:none;width:100%}\n[data-taichi-official-doc] .tod-ai-status-card,[data-taichi-official-doc] .tod-ai-panel-card{display:flex;flex-direction:column;gap:10px}\n[data-taichi-official-doc] .tod-review-ai .tod-card>strong,[data-taichi-official-doc] .tod-ai-item strong{display:block;font-size:13px;line-height:20px;font-weight:600;font-variant-numeric:normal}\n[data-taichi-official-doc] .tod-ai-model-field{display:flex;flex-direction:column;gap:6px;min-width:0}\n[data-taichi-official-doc] .tod-ai-model-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500}\n[data-taichi-official-doc] .tod-ai-loading{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:28px 16px;text-align:center;color:var(--dsw-alias-label-secondary)}\n[data-taichi-official-doc] .tod-ai-loading strong{font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary)}\n[data-taichi-official-doc] .tod-md-drafting{flex:1;min-height:160px}\n[data-taichi-official-doc] .tod-ai-summary{margin:0;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}\n[data-taichi-official-doc] .tod-ai-analyze-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}\n[data-taichi-official-doc] .tod-arrange-item-tools .tod-icon-btn button[aria-pressed=true]{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}\n[data-taichi-official-doc] .tod-icon-btn-danger button:hover{color:var(--dsw-alias-state-error-primary)}\n[data-taichi-official-doc] .tod-arrange-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;flex:none}\n[data-taichi-official-doc] .tod-arrange-history{display:inline-flex;align-items:center;gap:4px;margin-left:auto}\n[data-taichi-official-doc] .tod-arrange-item textarea{display:block;width:100%;min-height:72px;padding:8px 10px;line-height:20px}\n[data-taichi-official-doc] .tod-arrange-item[data-role=\"title\"] textarea,[data-taichi-official-doc] .tod-arrange-item[data-role=\"header_org\"] textarea{min-height:44px;text-align:center}\n[data-taichi-official-doc] .tod-cfg{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;padding-right:2px}\n[data-taichi-official-doc] .tod-cfg-reset,[data-taichi-official-doc] .tod-cfg-reset button{flex:none;align-self:stretch;box-sizing:border-box;min-height:36px;height:auto;padding:8px 14px;line-height:20px}\n[data-taichi-official-doc] .tod-cfg-section{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base)}\n[data-taichi-official-doc] .tod-cfg-section h3{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);font-weight:600}\n[data-taichi-official-doc] .tod-cfg-field{display:flex;align-items:center;gap:8px;min-width:0}\n[data-taichi-official-doc] .tod-cfg-field>span{flex:none;width:4.5em;color:var(--dsw-alias-label-secondary);font-size:12px}\n[data-taichi-official-doc] .tod-cfg-field>.tod-dropdown{flex:1;min-width:0;max-width:none}\n[data-taichi-official-doc] .tod-cfg-field input,[data-taichi-official-doc] .tod-cfg-field select{flex:1;min-width:0;height:28px;padding:0 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px}\n[data-taichi-official-doc] .tod-cfg-field em{flex:none;color:var(--dsw-alias-label-tertiary);font-style:normal;font-size:11px}\n[data-taichi-official-doc] .tod-cfg-field-wide{align-items:flex-start}\n[data-taichi-official-doc] .tod-cfg-field-wide>span{padding-top:6px}\n[data-taichi-official-doc] .tod-cfg-check{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--dsw-alias-label-primary)}\n[data-taichi-official-doc] .tod-cfg-stamp{display:flex;align-items:center;gap:8px}\n[data-taichi-official-doc] .tod-cfg-stamp img{width:48px;height:48px;object-fit:contain;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-base)}\n[data-taichi-official-doc] .tod-review{display:flex;flex-direction:column;gap:16px;min-height:0;flex:1}\n[data-taichi-official-doc] .tod-review-split{display:grid;grid-template-columns:minmax(260px,360px) minmax(0,1fr);gap:20px;min-height:0;flex:1}\n[data-taichi-official-doc] .tod-review-list,[data-taichi-official-doc] .tod-review-ai{min-height:0;overflow:auto;display:flex;flex-direction:column;gap:12px}\n[data-taichi-official-doc] .tod-review-list{border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base);padding:4px 16px}\n[data-taichi-official-doc] .tod-issue-group{padding:12px 0;border-bottom:1px solid var(--dsw-alias-border-l2)}\n[data-taichi-official-doc] .tod-issue-group:last-child{border-bottom:0}\n[data-taichi-official-doc] .tod-issue-main{display:flex;flex-wrap:wrap;align-items:center;gap:8px}\n[data-taichi-official-doc] .tod-sev{font-size:11px;line-height:16px;padding:0 6px;border-radius:var(--dsw-radius-md,10px);border:1px solid var(--dsw-alias-border-l2)}\n[data-taichi-official-doc] .tod-sev-p0{color:var(--dsw-alias-state-error-primary)}\n[data-taichi-official-doc] .tod-sev-p1{color:var(--dsw-alias-state-warning-primary)}\n[data-taichi-official-doc] .tod-sev-p2{color:var(--dsw-alias-label-secondary)}\n[data-taichi-official-doc] .tod-ref,[data-taichi-official-doc] .tod-rule,[data-taichi-official-doc] .tod-count{font-size:11px;color:var(--dsw-alias-label-tertiary)}\n[data-taichi-official-doc] .tod-fix{margin:4px 0 0;color:var(--dsw-alias-state-success-primary)}\n[data-taichi-official-doc] .tod-reason,[data-taichi-official-doc] .tod-original{margin:4px 0 0;color:var(--dsw-alias-label-secondary);font-size:12px}\n[data-taichi-official-doc] .tod-review-row{display:flex;justify-content:space-between;align-items:center;gap:8px}\n[data-taichi-official-doc] .tod-ai-actions{display:flex;align-items:center;gap:8px;flex:none}\n[data-taichi-official-doc] .tod-issue-hint{opacity:.72}\n[data-taichi-official-doc] .tod-ai-item{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--dsw-alias-border-l2)}\n[data-taichi-official-doc] .tod-linkish{appearance:none;border:0;padding:0;background:transparent;color:var(--dsw-alias-brand-primary);font:inherit;line-height:22px;cursor:pointer}\n[data-taichi-official-doc] .tod-linkish:hover{text-decoration:underline}\n[data-taichi-official-doc] .tod-linkish:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}\n[data-taichi-official-doc] .tod-md-preview>[data-tod-a4-wrap]{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;height:100%;overflow:hidden}\n[data-taichi-official-doc] .tod-md-preview [data-tod-a4-stage]{position:relative;container-type:inline-size;flex:1 1 auto;min-height:0;height:100%;max-height:none;overflow:auto;scrollbar-gutter:stable;border:0;border-radius:var(--dsw-radius-md,10px);padding:24px 20px;background:var(--dsw-alias-bg-layer-2)}\n[data-taichi-official-doc] .tod-md-preview [data-tod-a4-scaler][data-fit]{width:100%;height:auto;overflow:visible}\n[data-taichi-official-doc] .tod-md-preview [data-tod-a4-stack]{width:210mm}\n[data-taichi-official-doc] .tod-md-preview [data-tod-a4-stack][data-fit]{width:100%;align-items:center}\n[data-taichi-official-doc] .tod-md-preview [data-tod-a4-page]{box-shadow:0 1px 3px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent),0 4px 16px color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent)}\n[data-taichi-official-doc] .tod-md-preview [data-tod-a4-page][data-fit]{zoom:max(0.25, min(2, tan(atan2(100cqi, 793.7007874px))));transform:none}\n[data-taichi-official-doc] .tod-md-preview [data-tod-a4-toolbar]{display:flex;flex:none;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin:0 0 8px;padding:0}\n@media (max-width:1100px){\n  [data-taichi-official-doc] .tod-split,[data-taichi-official-doc] .tod-review-split{grid-template-columns:1fr}\n  [data-taichi-official-doc] .tod-cfg-grid{grid-template-columns:1fr}\n  [data-taichi-official-doc] .tod-stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n}\n@media (max-width:560px){\n  [data-taichi-official-doc] .tod-stats-grid{grid-template-columns:1fr}\n  [data-taichi-official-doc] .tod-stat{min-height:72px;padding:12px 14px}\n}\n[data-tod-sidebar-host]{display:none;box-sizing:border-box;width:100%;min-width:0;min-height:0;padding:8px 6px;overflow:hidden;background:var(--dsw-specific-sidebar-fill,var(--dsw-alias-bg-base))}\n[data-tod-nav]{display:flex;flex-direction:column;gap:2px;box-sizing:border-box;width:100%;min-width:0;height:100%;padding:8px 0;overflow:auto;color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px}\nhtml[data-tod-active] [data-slot=\"sidebar.quickSwitcher\"],\nhtml[data-tod-active] [data-slot=\"sidebar.primaryNavigation\"],\nhtml[data-tod-active] [data-dsh-sidebar-new-session],\nhtml[data-tod-active] [data-tod-sidebar-hide]{display:none!important}\nhtml[data-tod-active] [data-tod-sidebar-root] [data-sidebar-scrollport]{grid-template-rows:8px max-content 2px minmax(0,1fr)}\n[data-tod-sidebar-region]{position:relative;min-width:0;min-height:0}\n[data-tod-sidebar-host]{position:absolute;z-index:20;inset:0;display:none;min-width:0;min-height:0;padding:8px 6px;overflow:hidden;background:var(--dsw-specific-sidebar-fill,var(--dsw-alias-bg-base))}\nhtml[data-tod-active] [data-tod-sidebar-host]{display:flex}\n[data-sidebar-collapsed] [data-tod-sidebar-host]{display:none!important}\n[data-tod-nav] button{appearance:none;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:7px 10px;border:0;border-radius:var(--dsw-radius-md,10px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;line-height:22px;text-align:start;white-space:nowrap;cursor:pointer;user-select:none}\n[data-tod-nav] button:hover,[data-tod-nav] button[aria-current=page]{background:var(--dsw-alias-interactive-bg-hover)}\n[data-tod-nav] button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}\n[data-tod-nav] svg{flex:none;width:16px;height:16px}\n[data-tod-nav] span{min-width:0;overflow:hidden;text-overflow:ellipsis}\n[data-tod-nav][data-wide=false] button{justify-content:center;width:36px;padding:7px 0}\n[data-tod-nav][data-wide=false] span{display:none}\n[data-tod-nav] .tod-nav-group{display:flex;flex-direction:column;gap:2px}\n[data-tod-nav] .tod-nav-parent{display:flex;align-items:center;gap:2px;width:100%}\n[data-tod-nav] .tod-nav-parent>button[data-tod-nav-main]{flex:1;min-width:0}\n[data-tod-nav] .tod-nav-toggle{appearance:none;flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;min-height:36px;padding:0;border:0;border-radius:var(--dsw-radius-md,10px);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}\n[data-tod-nav] .tod-nav-toggle:hover{background:var(--dsw-alias-interactive-bg-hover)}\n[data-tod-nav] .tod-nav-children{display:flex;flex-direction:column;gap:2px;margin:2px 0 4px 24px}\n[data-tod-nav] .tod-nav-children button{min-height:32px;padding:5px 8px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}\n[data-tod-nav] .tod-nav-children button[aria-current=page]{color:var(--dsw-alias-label-primary);font-weight:600}\n[data-tod-nav] .tod-nav-label{margin:14px 10px 4px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}\n[data-tod-a4-wrap]{display:flex;flex-direction:column;gap:8px;min-width:0}\n[data-tod-a4-toolbar]{display:flex;flex:none;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end;margin:0 0 8px;padding:0}\n[data-tod-a4-stage]{overflow:auto;scrollbar-gutter:stable;padding:16px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);max-height:70vh}\n[data-tod-a4-scaler]{position:relative;margin:0 auto;overflow:hidden}\n[data-tod-a4-measure]{position:absolute;left:-10000px;top:0;width:210mm;padding:37mm 26mm 35mm 28mm;visibility:hidden;pointer-events:none;box-sizing:border-box;font-family:仿宋,FangSong,STFangsong,serif;font-size:16pt;line-height:28pt}\n[data-tod-a4-stack]{display:flex;flex-direction:column;gap:24px;align-items:center;width:210mm}\n[data-tod-a4-stack][data-fit]{width:100%}\n[data-tod-a4-page]{width:210mm;height:297mm;min-height:297mm;max-height:297mm;margin:0;overflow:hidden;box-sizing:border-box;background:#fff;color:#111;box-shadow:0 1px 4px rgba(0,0,0,.12);padding:37mm 26mm 35mm 28mm;transform-origin:top left;font-family:仿宋,FangSong,STFangsong,serif;font-size:16pt;line-height:28pt}\n[data-tod-a4-page] .tod-title,[data-tod-a4-measure] .tod-title{font-family:方正小标宋简体,宋体,SimSun,serif;font-size:22pt;text-align:center;line-height:33pt;margin:0 0 18pt}\n[data-tod-a4-page] .tod-recipient,[data-tod-a4-measure] .tod-recipient{text-align:left;margin:0 0 12pt}\n[data-tod-a4-page] .tod-body,[data-tod-a4-measure] .tod-body{text-align:justify;text-indent:2em;margin:0}\n[data-tod-a4-page] .tod-heading,[data-tod-a4-measure] .tod-heading{font-family:黑体,SimHei,sans-serif;text-indent:2em;margin:12pt 0 0}\n[data-tod-a4-page] .tod-heading-2,[data-tod-a4-measure] .tod-heading-2{font-family:楷体,KaiTi,STKaiti,serif;text-indent:2em;margin:12pt 0 0}\n[data-tod-a4-page] .tod-heading-3,[data-tod-a4-measure] .tod-heading-3{font-family:仿宋,FangSong,STFangsong,serif;font-weight:400;text-indent:2em;margin:12pt 0 0}\n[data-tod-a4-page] .tod-heading-4,[data-tod-a4-measure] .tod-heading-4{font-family:仿宋,FangSong,STFangsong,serif;text-indent:2em;margin:12pt 0 0}\n[data-tod-a4-page] .tod-signature,[data-tod-a4-page] .tod-date,[data-tod-a4-measure] .tod-signature,[data-tod-a4-measure] .tod-date{text-align:right;margin:18pt 4em 0 0}\n[data-tod-a4-page] .tod-header-org,[data-tod-a4-measure] .tod-header-org{margin:0 0 8pt;color:#e00000;font-family:方正小标宋简体,宋体,SimSun,serif;font-size:30pt;line-height:42pt;text-align:center;text-indent:0}\n[data-tod-a4-page] .tod-header-number,[data-tod-a4-measure] .tod-header-number{margin:0 0 8pt;text-align:center;text-indent:0}\n[data-tod-a4-page] .tod-header-meta,[data-tod-a4-measure] .tod-header-meta{display:flex;justify-content:space-between;align-items:baseline;gap:12pt;margin:0 0 8pt;font-size:16pt;text-indent:0}\n[data-tod-a4-page] .tod-header-signer,[data-tod-a4-measure] .tod-header-signer{display:inline-flex;gap:0.5em;white-space:nowrap}\n[data-tod-a4-page] .tod-header-signer-name,[data-tod-a4-measure] .tod-header-signer-name{min-width:4em}\n[data-tod-a4-page]{position:relative}\n[data-tod-a4-page] .tod-page-number{position:absolute;bottom:12mm;font-size:14pt;line-height:1;color:#111}\n[data-tod-a4-page] .tod-stamp{position:absolute;right:36mm;bottom:48mm;width:42mm;height:42mm;object-fit:contain;pointer-events:none}\n[data-tod-a4-page] .tod-stamp-placeholder{position:absolute;right:36mm;bottom:48mm;width:42mm;height:42mm;border:1px dashed #c00;color:#c00;display:flex;align-items:center;justify-content:center;font-size:12pt;pointer-events:none}\n[data-tod-a4-page] .tod-red-line,[data-tod-a4-measure] .tod-red-line{height:0;margin:8pt 0 18pt;border:0;border-bottom:2.25pt solid #c00000;text-indent:0}\n[data-tod-a4-page] .tod-footer-line,[data-tod-a4-measure] .tod-footer-line{height:0;margin:18pt 0 8pt;border:0;border-top:1.5pt solid #111;text-indent:0}\n[data-tod-a4-page] .tod-footer-info,[data-tod-a4-measure] .tod-footer-info{margin:0;font-size:14pt;text-align:right;text-indent:0}\n[data-tod-a4-page] .tod-cc,[data-tod-a4-measure] .tod-cc{margin:0 0 4pt;font-size:14pt;text-align:left;text-indent:0}\n[data-tod-a4-page] .tod-bold,[data-tod-a4-measure] .tod-bold{font-weight:700}\n[data-tod-a4-page] table,[data-tod-a4-measure] table{width:100%;border-collapse:collapse;margin:12pt 0;font-size:14pt}\n[data-tod-a4-page] td,[data-tod-a4-page] th,[data-tod-a4-measure] td,[data-tod-a4-measure] th{border:1px solid #333;padding:4pt 6pt;text-align:left}\n.tod-modal-body{display:flex;flex-direction:column;gap:12px;min-width:0}\n.tod-modal-body .tod-field{display:flex;flex-direction:column;gap:6px;min-width:0}\n.tod-modal-body .tod-field>span{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}\n.tod-modal-body textarea,.tod-modal-body select{width:100%;min-height:32px;padding:6px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit}\n.tod-modal-body textarea{min-height:88px;resize:vertical}\n.tod-modal-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px}\n.tod-modal-actions .tod-zoom-group{margin-right:auto}\n.tod-modal-wide{width:min(720px,calc(100vw - 32px))}\n.tod-modal-preview-shell{width:min(960px,calc(100vw - 32px))}\n.tod-modal-preview{display:flex;flex-direction:column;min-width:0;min-height:min(70vh,720px);height:min(70vh,720px);overflow:hidden}\n.tod-modal-preview>[data-tod-a4-wrap]{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;height:100%;overflow:hidden}\n.tod-modal-preview [data-tod-a4-stage]{position:relative;container-type:inline-size;flex:1 1 auto;min-height:0;height:100%;max-height:none;overflow:auto;scrollbar-gutter:stable;border:0;border-radius:var(--dsw-radius-md,10px);padding:24px 20px;background:var(--dsw-alias-bg-layer-2)}\n.tod-modal-preview [data-tod-a4-scaler][data-fit]{width:100%;height:auto;overflow:visible}\n.tod-modal-preview [data-tod-a4-stack]{width:210mm}\n.tod-modal-preview [data-tod-a4-stack][data-fit]{width:100%;align-items:center}\n.tod-modal-preview [data-tod-a4-page]{box-shadow:0 1px 3px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent),0 4px 16px color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent)}\n.tod-modal-preview [data-tod-a4-page][data-fit]{zoom:max(0.25, min(2, tan(atan2(100cqi, 793.7007874px))));transform:none}\n.tod-modal-body .tod-check{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-primary)}\n.tod-modal-body .tod-rule-row{display:flex;flex-direction:column;gap:8px}\n.tod-modal-body .tod-cfg-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n@media (prefers-reduced-motion:reduce){\n  [data-taichi-official-doc] *,.tod-modal-body *{transition:none!important;animation:none!important}\n}\n#tod-print-root{display:none}\n@page{size:A4;margin:0}\n@media print{\n  body *{visibility:hidden!important}\n  [data-tod-a4-print],[data-tod-a4-print] *{visibility:visible!important}\n  html.tod-printing,html.tod-printing body{margin:0!important;padding:0!important;height:auto!important;overflow:visible!important;background:#fff!important}\n  html.tod-printing body>*:not(#tod-print-root){display:none!important}\n  #tod-print-root{display:block!important;position:static!important;width:210mm!important;margin:0!important;padding:0!important;background:#fff!important}\n  [data-tod-a4-toolbar],[data-tod-a4-measure]{display:none!important}\n  [data-tod-a4-stage]{padding:0!important;margin:0!important;overflow:visible!important;background:transparent!important;border:0!important;box-shadow:none!important;max-height:none!important}\n  [data-tod-a4-scaler],[data-tod-a4-stack]{transform:none!important;zoom:1!important;width:210mm!important;height:auto!important;margin:0!important;gap:0!important;overflow:visible!important}\n  [data-tod-a4-page]{box-shadow:none!important;margin:0!important;transform:none!important;zoom:1!important;width:210mm!important;height:297mm!important;min-height:297mm!important;max-height:297mm!important;overflow:hidden!important;page-break-after:always;break-after:page;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n  [data-tod-a4-page]:last-child{page-break-after:auto;break-after:auto}\n}\n") existing.textContent = CSS$1;
				return () => existing.remove();
			}
			const style = document.createElement("style");
			style.dataset.plugin = STYLE_ID;
			style.dataset.pluginCss = STYLE_ID;
			style.textContent = CSS$1;
			document.head.appendChild(style);
			return () => style.remove();
		}
		function ActivityButton({ controller, t, bindTip }) {
			const React = require("react");
			const selected = React.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().open);
			const openPage = () => {
				document.dispatchEvent(new Event("dsh-activity-home"));
				document.dispatchEvent(new CustomEvent("dsh-activity-sidebar", { detail: { mode: "expanded" } }));
				(controller.layout?.())?.selectPanel?.("taichi-official-doc");
				controller.open();
			};
			const props = {
				type: "button",
				"data-dsh-activity": "",
				"aria-label": t("name"),
				"aria-current": selected ? "page" : void 0,
				"data-selected": selected ? "true" : "false",
				onClick: openPage
			};
			return React.createElement("button", typeof bindTip === "function" ? bindTip(props) : props, React.createElement("span", {
				"data-dsh-activity-glyph": "",
				key: selected ? "on" : "off"
			}, activityGlyph(React, selected)));
		}
		function Page({ controller, t }) {
			const React = require("react");
			const { createPortal } = require("react-dom");
			const { Button, Toast } = require("@deepseek-ai/dsh-client-ui-primitives");
			const openLocal = React.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().open);
			const section = React.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().section);
			const docId = React.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().docId);
			const panel = React.useSyncExternalStore(subscribePanel(controller), panelSnapshot(controller));
			const open = openLocal || panel === "taichi-official-doc";
			const [toast, setToast] = React.useState(null);
			const [pending, setPending] = React.useState(0);
			const [loadingDoc, setLoadingDoc] = React.useState(false);
			const [result, setResult] = React.useState(null);
			const [previewModel, setPreviewModel] = React.useState(null);
			const [history, setHistory] = React.useState([]);
			const [templates, setTemplates] = React.useState([]);
			const [types, setTypes] = React.useState([]);
			const [stats, setStats] = React.useState(null);
			const [meta, setMeta] = React.useState(null);
			const [markdown, setMarkdown] = React.useState("");
			const [markdownType, setMarkdownType] = React.useState("notice");
			const [aiDrafting, setAiDrafting] = React.useState(false);
			const [showPreview, setShowPreview] = React.useState(false);
			const [sidebarHost, setSidebarHost] = React.useState(null);
			const [aiGroups, setAiGroups] = React.useState([]);
			const [aiSelection, setAiSelectionState] = React.useState(null);
			const [aiModelsLoading, setAiModelsLoading] = React.useState(false);
			const toastSeq = React.useRef(0);
			const notify = React.useMemo(() => {
				const show = (text, tone) => {
					if (!text) return;
					toastSeq.current += 1;
					setToast({
						key: toastSeq.current,
						text: String(text),
						tone
					});
				};
				return {
					info: (text) => show(text),
					error: (text) => show(text),
					success: (text) => show(text, "success")
				};
			}, []);
			const setAiSelection = React.useCallback((next) => {
				const selection = normalizeSelection(next);
				setAiSelectionState(selection);
				if (!selection) return Promise.resolve(selection);
				return selectAiCatalogModel(selection).then((payload) => {
					const saved = normalizeSelection(payload?.selection) ?? selection;
					setAiSelectionState(saved);
					if (payload?.catalog?.groups) setAiGroups(payload.catalog.groups);
					return saved;
				}).catch(() => selection);
			}, []);
			React.useLayoutEffect(ensureStyles, []);
			React.useEffect(() => {
				const syncHost = () => setSidebarHost(document.querySelector(HOST_SELECTOR));
				syncHost();
				const observer = new MutationObserver(syncHost);
				observer.observe(document.body, {
					childList: true,
					subtree: true
				});
				return () => observer.disconnect();
			}, []);
			React.useEffect(() => {
				if (!open) return;
				refreshLists(setHistory, setTemplates, setTypes, setStats, setMeta, notify, t);
			}, [
				open,
				t,
				notify
			]);
			React.useEffect(() => {
				if (!open) return;
				let cancelled = false;
				setAiModelsLoading(true);
				fetchAiCatalog().then((catalog) => {
					if (cancelled) return;
					setAiGroups(catalog.groups);
					setAiSelectionState(resolveSelection(catalog.selection, catalog));
				}).catch(() => {
					if (cancelled) return;
					setAiGroups([]);
					setAiSelectionState(null);
				}).finally(() => {
					if (!cancelled) setAiModelsLoading(false);
				});
				return () => {
					cancelled = true;
				};
			}, [open]);
			React.useEffect(() => {
				if (!open || !docId) return;
				if (section === "templates-rules" || section === "templates" || section === "templates-import" || section === "rules") return;
				let cancelled = false;
				setLoadingDoc(true);
				request("GET", `/api/plugin/taichi_official_doc/job?id=${encodeURIComponent(docId)}`).then((payload) => {
					if (cancelled) return;
					setResult(payload);
					setPreviewModel(payload.model);
				}).catch((error) => {
					if (cancelled) return;
					notify.error(failed(error, t("requestFailed")).text);
				}).finally(() => {
					if (!cancelled) setLoadingDoc(false);
				});
				return () => {
					cancelled = true;
				};
			}, [
				open,
				docId,
				section,
				t,
				notify
			]);
			if (!open) return null;
			const busy = pending > 0 || loadingDoc;
			const run = (action, options = {}) => {
				setPending((count) => count + 1);
				return Promise.resolve().then(() => action()).then((value) => {
					const update = documentUpdateFrom(value);
					if (update.job) setResult(update.job);
					if (update.model) setPreviewModel(update.model);
					refreshLists(setHistory, setTemplates, setTypes, setStats, setMeta, notify, t);
					if (options.success) notify.success(options.success);
					else if (options.info) notify.info(options.info);
					return value;
				}).catch((error) => {
					notify.error(failed(error, t("requestFailed")).text);
					throw error;
				}).finally(() => setPending((count) => Math.max(0, count - 1)));
			};
			const props = {
				result,
				setResult,
				previewModel,
				setPreviewModel,
				history,
				templates,
				types,
				stats,
				meta,
				markdown,
				setMarkdown,
				markdownType,
				setMarkdownType,
				showPreview,
				setShowPreview,
				aiDrafting,
				setAiDrafting,
				aiGroups,
				aiSelection,
				setAiSelection,
				aiModelsLoading,
				run,
				busy,
				loadingDoc,
				notify,
				Button,
				controller,
				t,
				templateId: section === "templates-rules" ? docId : null,
				refresh: () => refreshLists(setHistory, setTemplates, setTypes, setStats, setMeta, notify, t)
			};
			return React.createElement(React.Fragment, null, sidebarHost ? createPortal(React.createElement(SectionNav, {
				section,
				t,
				controller,
				wide: true
			}), sidebarHost) : null, React.createElement("section", {
				"data-taichi-official-doc": "",
				role: "region",
				"aria-label": t("name")
			}, view(section, props), showPreview ? React.createElement(PreviewModal, {
				model: previewModel,
				onClose: () => setShowPreview(false),
				Button,
				t
			}) : null), toast ? React.createElement(Toast, {
				key: toast.key,
				text: toast.text,
				tone: toast.tone,
				holdMs: toast.tone === "success" ? 2400 : 4200,
				onDone: () => setToast((current) => current?.key === toast.key ? null : current)
			}) : null);
		}
		function refreshLists(setHistory, setTemplates, setTypes, setStats, setMeta, notify, t) {
			Promise.all([
				request("GET", "/api/plugin/taichi_official_doc/history"),
				request("GET", "/api/plugin/taichi_official_doc/templates"),
				request("GET", "/api/plugin/taichi_official_doc/types"),
				request("GET", "/api/plugin/taichi_official_doc/stats"),
				request("GET", "/api/plugin/taichi_official_doc/meta")
			]).then(([history, templates, types, stats, meta]) => {
				setHistory(history);
				setTemplates(templates);
				setTypes(types);
				setStats(stats);
				setMeta(meta);
			}).catch((error) => notify?.error?.(failed(error, t?.("requestFailed")).text));
		}
		function subscribePanel(controller) {
			return (listener) => controller.layout?.()?.panelInfo?.subscribe?.(listener) ?? (() => {});
		}
		function panelSnapshot(controller) {
			return () => controller.layout?.()?.panelInfo?.getSnapshot?.().activePanelId ?? null;
		}
		function view(section, props) {
			const React = require("react");
			const { LoadingState } = __toCommonJS(ui_exports);
			if (props.loadingDoc && (section === "review" || section === "process")) return React.createElement(LoadingState, { text: props.t("loadingReview") });
			if (section === "workspace") return React.createElement(Workspace, props);
			if (section === "process") return React.createElement(ProcessView, props);
			if (section === "review") return React.createElement(Review, props);
			if (section === "markdown") return React.createElement(MarkdownView, props);
			if (section === "arrange") return React.createElement(ArrangeView, props);
			if (section === "templates") return React.createElement(TemplatesBrowse, props);
			if (section === "templates-import") return React.createElement(ImportTemplate, props);
			if (section === "rules") return React.createElement(RulesManage, props);
			if (section === "templates-rules") return React.createElement(TemplateRulesEdit, props);
			if (section === "about") return React.createElement(About, props);
			return React.createElement(Workspace, props);
		}
		const WORKSPACES_ANCHOR = "[data-slot=\"sidebar.workspaces\"]";
		const ROOT_ATTR = "data-tod-sidebar-root";
		const REGION_ATTR = "data-tod-sidebar-region";
		const HIDE_ATTR = "data-tod-sidebar-hide";
		const HOST_SELECTOR = "[data-tod-sidebar-host]";
		function seatSidebar(controller) {
			let root;
			let host;
			let region;
			let hidden = [];
			let scheduled = 0;
			const paint = () => {
				const open = controller.getSnapshot().open;
				document.documentElement.toggleAttribute("data-tod-active", open);
				const nextRoot = sidebarRoot();
				const nextRegion = nextRoot ? regionSeat(nextRoot) : void 0;
				if (!nextRoot || !nextRegion) return;
				if (root !== nextRoot) {
					clearOverlay();
					root = nextRoot;
					root.setAttribute(ROOT_ATTR, "");
				}
				if (region !== nextRegion) {
					region?.removeAttribute(REGION_ATTR);
					region = nextRegion;
					region.setAttribute(REGION_ATTR, "");
				}
				host = placeHost(region, host);
				hidden = open ? hideSessionSurface(root, hidden) : releaseHidden(hidden);
			};
			const schedule = () => {
				if (scheduled !== 0) return;
				scheduled = window.setTimeout(() => {
					scheduled = 0;
					paint();
				}, 0);
			};
			const observer = new MutationObserver(schedule);
			observer.observe(document.body, {
				childList: true,
				subtree: true
			});
			const stop = controller.subscribe(paint);
			paint();
			return () => {
				stop();
				observer.disconnect();
				if (scheduled !== 0) window.clearTimeout(scheduled);
				clearOverlay();
				document.documentElement.removeAttribute("data-tod-active");
			};
			function clearOverlay() {
				host?.remove();
				host = void 0;
				region?.removeAttribute(REGION_ATTR);
				region = void 0;
				root?.removeAttribute(ROOT_ATTR);
				root = void 0;
				for (const block of hidden) block.removeAttribute(HIDE_ATTR);
				hidden = [];
			}
			function releaseHidden(previous) {
				for (const block of previous) block.removeAttribute(HIDE_ATTR);
				return [];
			}
		}
		function placeHost(region, current) {
			if (current?.isConnected && current.parentElement === region) return current;
			current?.remove();
			const host = document.createElement("div");
			host.setAttribute("data-tod-sidebar-host", "");
			region.append(host);
			return host;
		}
		function sidebarRoot() {
			const region = seatOf(WORKSPACES_ANCHOR);
			if (!region) return void 0;
			const action = newSessionButton();
			for (let candidate = region.parentElement; candidate && candidate !== document.body; candidate = candidate.parentElement) {
				if (candidate.hasAttribute("data-sidebar-scrollport")) continue;
				const chrome = candidate.querySelector("[data-slot=\"sidebar.brand.mark\"], [data-slot=\"sidebar.brand.name\"], [data-slot=\"sidebar.footer.action\"], [data-slot=\"sidebar.settings\"]");
				const ownsChrome = chrome && blockHolding(candidate, chrome) !== candidate;
				if (action && candidate.contains(action) || ownsChrome) return candidate;
			}
			return region.parentElement ?? void 0;
		}
		function regionSeat(root) {
			const anchored = seatOf(WORKSPACES_ANCHOR);
			return anchored && root.contains(anchored) && anchored !== root ? anchored : void 0;
		}
		function seatOf(selector) {
			for (const anchor of document.querySelectorAll(selector)) {
				if (!anchor || anchor.nodeType !== 1 || !isVisible(anchor)) continue;
				const seat = boxAncestor(anchor);
				if (seat && isVisible(seat)) return seat;
			}
		}
		function boxAncestor(anchor) {
			let node = anchor.parentElement;
			while (node) {
				if (!isContents(node)) return node;
				node = node.parentElement;
			}
		}
		function isContents(node) {
			const inline = node.getAttribute?.("style") ?? "";
			if (/display:\s*contents/.test(inline)) return true;
			return typeof getComputedStyle === "function" && getComputedStyle(node).display === "contents";
		}
		function isVisible(node) {
			if (!node.isConnected) return false;
			if (typeof getComputedStyle !== "function") return true;
			for (let cursor = node; cursor && cursor !== document.body; cursor = cursor.parentElement) {
				let display = "";
				try {
					display = getComputedStyle(cursor).display;
				} catch {
					display = "";
				}
				if (display === "none") return false;
			}
			return true;
		}
		function newSessionButton(root = document) {
			return Array.from(root.querySelectorAll("button")).find((button) => /new session|new chat|新建会话|新会话/.test(`${button.getAttribute("aria-label") ?? ""} ${button.textContent ?? ""}`.toLowerCase()) && button.closest(WORKSPACES_ANCHOR) === null && isVisible(button));
		}
		function hideSessionSurface(root, previous) {
			const next = [
				"[data-slot=\"sidebar.panellist\"]",
				"[data-slot=\"sidebar.quickSwitcher\"]",
				"[data-slot=\"sidebar.primaryNavigation\"]"
			].flatMap((selector) => Array.from(root.querySelectorAll(selector))).map((node) => blockHolding(root, node)).filter((node, index, nodes) => node && nodes.indexOf(node) === index && !node.querySelector("[data-slot=\"sidebar.brand.mark\"], [data-slot=\"sidebar.footer.action\"], [data-slot=\"sidebar.settings\"], [data-tod-sidebar-host]"));
			for (const block of previous) if (!next.includes(block)) block.removeAttribute(HIDE_ATTR);
			for (const block of next) block.setAttribute(HIDE_ATTR, "");
			return next;
		}
		function blockHolding(root, node) {
			return Array.from(root.children).find((child) => child.nodeType === 1 && child.contains(node));
		}
		function SectionNav({ section, t, controller, wide }) {
			const React = require("react");
			const [templatesOpen, setTemplatesOpen] = React.useState(true);
			const templateActive = [
				"templates",
				"templates-import",
				"rules",
				"templates-rules"
			].includes(section);
			React.useEffect(() => {
				if (templateActive) setTemplatesOpen(true);
			}, [templateActive]);
			const renderSimple = (id) => React.createElement("button", {
				key: id,
				type: "button",
				"aria-current": section === id || section === "arrange" && id === "markdown" ? "page" : void 0,
				onClick: () => controller.choose(id)
			}, navIcon(React, id), React.createElement("span", { hidden: wide === false }, t(id)));
			const childLabel = (id) => id === "templates" ? t("templatesBrowse") : t(id);
			return React.createElement("nav", {
				"data-tod-nav": "",
				"data-wide": wide === false ? "false" : "true",
				"aria-label": t("name")
			}, navGroups.map((group, groupIndex) => React.createElement(React.Fragment, { key: groupIndex }, wide === false || !group.label ? null : React.createElement("div", { className: "tod-nav-label" }, t(group.label)), group.items.map((item) => {
				if (typeof item === "string") return renderSimple(item);
				const expanded = wide !== false && templatesOpen;
				if (wide === false) return React.createElement("button", {
					key: item.id,
					type: "button",
					"aria-current": templateActive ? "page" : void 0,
					title: t(item.id),
					onClick: () => controller.choose(item.children?.[0] || item.id)
				}, navIcon(React, item.id));
				return React.createElement("div", {
					key: item.id,
					className: "tod-nav-group"
				}, React.createElement("div", { className: "tod-nav-parent" }, React.createElement("button", {
					type: "button",
					"data-tod-nav-main": "",
					"aria-current": templateActive ? "page" : void 0,
					onClick: () => controller.choose(item.children?.[0] || item.id)
				}, navIcon(React, item.id), React.createElement("span", null, t(item.id))), React.createElement("button", {
					type: "button",
					className: "tod-nav-toggle",
					"aria-label": templatesOpen ? t("navCollapse") : t("navExpand"),
					"aria-expanded": templatesOpen ? "true" : "false",
					onClick: () => setTemplatesOpen((open) => !open)
				}, React.createElement("svg", {
					viewBox: "0 0 24 24",
					width: 14,
					height: 14,
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 1.7,
					strokeLinecap: "round",
					strokeLinejoin: "round",
					"aria-hidden": true
				}, React.createElement("path", { d: templatesOpen ? "M6 9l6 6 6-6" : "M9 6l6 6-6 6" })))), expanded ? React.createElement("div", { className: "tod-nav-children" }, item.children.map((child) => React.createElement("button", {
					key: child,
					type: "button",
					"aria-current": section === child || section === "templates-rules" && child === "templates" ? "page" : void 0,
					onClick: () => controller.choose(child)
				}, React.createElement("span", null, childLabel(child))))) : null);
			}))));
		}
		function navIcon(React, id) {
			return React.createElement("svg", {
				viewBox: "0 0 24 24",
				width: 16,
				height: 16,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.7,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true
			}, React.createElement("path", { d: sectionIcon(id) }));
		}
		function activityGlyph(React, selected) {
			const page = "M5 2h14v20H5z";
			return React.createElement("svg", {
				viewBox: "0 0 24 24",
				width: 18,
				height: 18,
				fill: "none",
				"aria-hidden": true
			}, selected ? React.createElement("path", {
				fill: "currentColor",
				fillRule: "evenodd",
				d: `${page}M8 6.2h8v1.7H8zM8 11h8v1.3H8zM8 14.2h8v1.3H8zM8 17.4h5v1.3H8z`
			}) : [
				React.createElement("path", {
					key: "page",
					d: page,
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 1.6
				}),
				React.createElement("path", {
					key: "head",
					d: "M8 7h8",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 1.8
				}),
				React.createElement("path", {
					key: "lines",
					d: "M8 11.6h8M8 14.8h8M8 18h5",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 1.4
				})
			]);
		}
		function sectionIcon(id) {
			return {
				workspace: "M4 10.5 12 4l8 6.5V20H4zM9 20v-6h6v6",
				process: "M7 3h7l5 5v13H7zM14 3v5h5M9 13h6M9 17h6",
				markdown: "M4 6h16M4 12h10M4 18h16",
				review: "M8 4h8v3a4 4 0 0 1-8 0zM6 20l2.2-6h7.6L18 20M9 20h6",
				templates: "M7 4h8l4 4v12H7zM15 4v4h4M9 12h6M9 16h4",
				"templates-import": "M12 3v12M8 11l4 4 4-4M5 19h14",
				rules: "M8 4h8v4H8zM6 10h12v10H6zM9 14h6M9 17h4",
				"templates-rules": "M8 4h8v4H8zM6 10h12v10H6zM9 14h6M9 17h4",
				about: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01"
			}[id] || "M7 4h8l4 4v12H7zM15 4v4h4";
		}
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
