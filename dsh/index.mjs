import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdir, readFile, readdir, rename, stat, unlink, writeFile } from "node:fs/promises";
import Schema from "@deepseek-ai/schemastery";
import { deflateRawSync, inflateRawSync } from "node:zlib";
import { parse } from "yaml";
// dsh/zip.js
const TABLE = /* @__PURE__ */ new Uint32Array(256);
for (let index = 0; index < TABLE.length; index += 1) {
	let value = index;
	for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ value >>> 1 : value >>> 1;
	TABLE[index] = value >>> 0;
}
const EOCD = 0x6054b50;
const CENTRAL = 33639248;
const LOCAL = 67324752;
function createZip(entries, { dataDescriptor = false } = {}) {
	const locals = [];
	const centrals = [];
	let offset = 0;
	for (const [name, content] of entries) {
		const nameBytes = Buffer.from(name);
		const data = Buffer.from(content);
		const packed = deflateRawSync(data);
		const crc = crc32(data);
		const flags = 2048 | (dataDescriptor ? 8 : 0);
		const local = Buffer.alloc(30);
		local.writeUInt32LE(LOCAL, 0);
		local.writeUInt16LE(20, 4);
		local.writeUInt16LE(flags, 6);
		local.writeUInt16LE(8, 8);
		if (!dataDescriptor) {
			local.writeUInt32LE(crc, 14);
			local.writeUInt32LE(packed.length, 18);
			local.writeUInt32LE(data.length, 22);
		}
		local.writeUInt16LE(nameBytes.length, 26);
		locals.push(local, nameBytes, packed);
		if (dataDescriptor) {
			const descriptor = Buffer.alloc(16);
			descriptor.writeUInt32LE(0x8074b50, 0);
			descriptor.writeUInt32LE(crc, 4);
			descriptor.writeUInt32LE(packed.length, 8);
			descriptor.writeUInt32LE(data.length, 12);
			locals.push(descriptor);
		}
		const central = Buffer.alloc(46);
		central.writeUInt32LE(CENTRAL, 0);
		central.writeUInt16LE(20, 4);
		central.writeUInt16LE(20, 6);
		central.writeUInt16LE(flags, 8);
		central.writeUInt16LE(8, 10);
		central.writeUInt32LE(crc, 16);
		central.writeUInt32LE(packed.length, 20);
		central.writeUInt32LE(data.length, 24);
		central.writeUInt16LE(nameBytes.length, 28);
		central.writeUInt32LE(offset, 42);
		centrals.push(central, nameBytes);
		offset += local.length + nameBytes.length + packed.length + (dataDescriptor ? 16 : 0);
	}
	return finishZip(locals, centrals, offset, entries.length);
}
function readZipEntries(bytes) {
	const archive = parseZip(bytes);
	return new Map([...archive.entries].map(([name, entry]) => [name, readEntry(archive, entry)]));
}
function replaceZipEntries(bytes, replacements) {
	const archive = parseZip(bytes);
	const locals = [];
	const centrals = [];
	let outputOffset = 0;
	for (const entry of archive.entries.values()) {
		const replacement = replacements.get(entry.name);
		const localOffset = entry.localOffset;
		const localNameLength = archive.input.readUInt16LE(localOffset + 26);
		const localExtraLength = archive.input.readUInt16LE(localOffset + 28);
		const localStart = localOffset + 30;
		const dataStart = localStart + localNameLength + localExtraLength;
		const originalLocalEnd = dataStart + entry.compressedSize;
		const name = archive.input.subarray(localStart, localStart + localNameLength);
		let descriptorLength = entry.flags & 8 ? descriptorSize(archive.input, originalLocalEnd) : 0;
		if (entry.flags & 8 && replacement) descriptorLength = 0;
		const localExtra = archive.input.subarray(localStart + localNameLength, dataStart);
		const centralExtraStart = entry.centralOffset + 46 + entry.nameLength;
		const centralExtra = archive.input.subarray(centralExtraStart, centralExtraStart + entry.extraLength);
		const commentStart = centralExtraStart + entry.extraLength;
		const comment = archive.input.subarray(commentStart, commentStart + entry.commentLength);
		let localHeader;
		let centralHeader;
		let payload;
		if (replacement) {
			const data = Buffer.from(replacement);
			const method = entry.method === 0 ? 0 : 8;
			payload = method === 0 ? data : deflateRawSync(data);
			const crc = crc32(data);
			localHeader = Buffer.from(archive.input.subarray(localOffset, localStart));
			localHeader.writeUInt16LE((entry.flags | 2048) & -9, 6);
			localHeader.writeUInt16LE(method, 8);
			localHeader.writeUInt32LE(crc, 14);
			localHeader.writeUInt32LE(payload.length, 18);
			localHeader.writeUInt32LE(data.length, 22);
			centralHeader = Buffer.from(archive.input.subarray(entry.centralOffset, entry.centralOffset + 46));
			centralHeader.writeUInt16LE((entry.flags | 2048) & -9, 8);
			centralHeader.writeUInt16LE(method, 10);
			centralHeader.writeUInt32LE(crc, 16);
			centralHeader.writeUInt32LE(payload.length, 20);
			centralHeader.writeUInt32LE(data.length, 24);
		} else {
			localHeader = archive.input.subarray(localOffset, localStart);
			payload = archive.input.subarray(dataStart, originalLocalEnd + descriptorLength);
			centralHeader = Buffer.from(archive.input.subarray(entry.centralOffset, entry.centralOffset + 46));
		}
		const localOffsetOut = outputOffset;
		locals.push(localHeader, name, localExtra, payload);
		outputOffset += localHeader.length + name.length + localExtra.length + payload.length;
		centralHeader.writeUInt32LE(localOffsetOut, 42);
		centrals.push(centralHeader, name, centralExtra, comment);
	}
	let added = 0;
	for (const [name, content] of replacements) {
		if (archive.entries.has(name)) continue;
		outputOffset = appendZipEntry(name, content, locals, centrals, outputOffset);
		added += 1;
	}
	const centralSize = centrals.reduce((sum, chunk) => sum + chunk.length, 0);
	return finishZip(locals, centrals, outputOffset, archive.entries.size + added, centralSize);
}
function appendZipEntry(name, content, locals, centrals, outputOffset) {
	const nameBytes = Buffer.from(name);
	const data = Buffer.from(content);
	const packed = deflateRawSync(data);
	const crc = crc32(data);
	const flags = 2048;
	const local = Buffer.alloc(30);
	local.writeUInt32LE(LOCAL, 0);
	local.writeUInt16LE(20, 4);
	local.writeUInt16LE(flags, 6);
	local.writeUInt16LE(8, 8);
	local.writeUInt32LE(crc, 14);
	local.writeUInt32LE(packed.length, 18);
	local.writeUInt32LE(data.length, 22);
	local.writeUInt16LE(nameBytes.length, 26);
	const central = Buffer.alloc(46);
	central.writeUInt32LE(CENTRAL, 0);
	central.writeUInt16LE(20, 4);
	central.writeUInt16LE(20, 6);
	central.writeUInt16LE(flags, 8);
	central.writeUInt16LE(8, 10);
	central.writeUInt32LE(crc, 16);
	central.writeUInt32LE(packed.length, 20);
	central.writeUInt32LE(data.length, 24);
	central.writeUInt16LE(nameBytes.length, 28);
	central.writeUInt32LE(outputOffset, 42);
	locals.push(local, nameBytes, packed);
	centrals.push(central, nameBytes);
	return outputOffset + local.length + nameBytes.length + packed.length;
}
function finishZip(locals, centrals, offset, entryCount, knownCentralSize) {
	const centralSize = knownCentralSize ?? centrals.reduce((sum, chunk) => sum + chunk.length, 0);
	const end = Buffer.alloc(22);
	end.writeUInt32LE(EOCD, 0);
	end.writeUInt16LE(entryCount, 8);
	end.writeUInt16LE(entryCount, 10);
	end.writeUInt32LE(centralSize, 12);
	end.writeUInt32LE(offset, 16);
	return Buffer.concat([
		...locals,
		...centrals,
		end
	]);
}
function parseZip(bytes) {
	const input = Buffer.from(bytes);
	if (input.length < 22) throw new Error("不是有效的 docx/ZIP 文件");
	let end = -1;
	for (let offset = input.length - 22; offset >= Math.max(0, input.length - 22 - 65535); offset -= 1) if (input.readUInt32LE(offset) === EOCD) {
		end = offset;
		break;
	}
	if (end < 0) throw new Error("不是有效的 docx/ZIP 文件");
	const count = input.readUInt16LE(end + 10);
	const centralSize = input.readUInt32LE(end + 12);
	const centralEnd = input.readUInt32LE(end + 16) + centralSize;
	let centralOffset = input.readUInt32LE(end + 16);
	const entries = /* @__PURE__ */ new Map();
	for (let index = 0; index < count; index += 1) {
		if (centralOffset + 46 > input.length || input.readUInt32LE(centralOffset) !== CENTRAL) throw new Error("ZIP 中央目录损坏");
		const flags = input.readUInt16LE(centralOffset + 8);
		const method = input.readUInt16LE(centralOffset + 10);
		const crc = input.readUInt32LE(centralOffset + 16);
		const compressedSize = input.readUInt32LE(centralOffset + 20);
		const size = input.readUInt32LE(centralOffset + 24);
		const nameLength = input.readUInt16LE(centralOffset + 28);
		const extraLength = input.readUInt16LE(centralOffset + 30);
		const commentLength = input.readUInt16LE(centralOffset + 32);
		const localOffset = input.readUInt32LE(centralOffset + 42);
		const nameStart = centralOffset + 46;
		const name = input.subarray(nameStart, nameStart + nameLength).toString(flags & 2048 ? "utf8" : "latin1");
		if (localOffset + 30 > input.length || input.readUInt32LE(localOffset) !== LOCAL) throw new Error(`ZIP 本地条目损坏：${name}`);
		entries.set(name, {
			name,
			flags,
			method,
			crc,
			compressedSize,
			size,
			localOffset,
			centralOffset,
			nameLength,
			extraLength,
			commentLength
		});
		centralOffset += 46 + nameLength + extraLength + commentLength;
	}
	if (centralOffset > centralEnd) throw new Error("ZIP 中央目录越界");
	return {
		input,
		entries
	};
}
function descriptorSize(input, offset) {
	return input.readUInt32LE(offset) === 0x8074b50 ? 16 : 12;
}
function readEntry(archive, entry) {
	const input = archive.input;
	const nameLength = input.readUInt16LE(entry.localOffset + 26);
	const extraLength = input.readUInt16LE(entry.localOffset + 28);
	const start = entry.localOffset + 30 + nameLength + extraLength;
	const packed = input.subarray(start, start + entry.compressedSize);
	let data;
	if (entry.method === 0) data = Buffer.from(packed);
	else if (entry.method === 8) data = inflateRawSync(packed);
	else throw new Error(`不支持的 ZIP 压缩方式：${entry.method}`);
	if (data.length !== entry.size || crc32(data) !== entry.crc) throw new Error(`ZIP 条目校验失败：${entry.name}`);
	return data;
}
function crc32(bytes) {
	let crc = 0xffffffff;
	for (const byte of bytes) crc = TABLE[(crc ^ byte) & 255] ^ crc >>> 8;
	return (crc ^ 0xffffffff) >>> 0;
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
// dsh/docx.js
async function readDocx(bytes) {
	const entries = readZipEntries(bytes);
	const xmlBytes = entries.get("word/document.xml");
	if (!xmlBytes) throw new Error("docx 文件没有正文 XML");
	const xml = decoder().decode(xmlBytes);
	const section = xml.match(/<w:sectPr\b[\s\S]*?<\/w:sectPr>/)?.[0] ?? "";
	const paragraphs = blocksOutsideTables(xml, /<w:p\b[\s\S]*?<\/w:p>/g).map((paragraphXml, index) => ({
		...readParagraph(paragraphXml),
		id: `p${index}`
	}));
	const page = {
		widthMm: twipToMm(attr(section, "w:pgSz", "w:w")),
		heightMm: twipToMm(attr(section, "w:pgSz", "w:h")),
		top: twipToMm(attr(section, "w:pgMar", "w:top")),
		bottom: twipToMm(attr(section, "w:pgMar", "w:bottom")),
		left: twipToMm(attr(section, "w:pgMar", "w:left")),
		right: twipToMm(attr(section, "w:pgMar", "w:right"))
	};
	const pageNumber = readPageNumber(entries, section);
	if (pageNumber) page.pageNumber = pageNumber;
	paragraphs.map(({ xmlOriginal, original, id }) => ({
		id,
		xml: xmlOriginal,
		original
	}));
	return {
		page,
		paragraphs: paragraphs.map(({ xmlOriginal, original, ...paragraph }) => paragraph),
		tables: readTables(xml),
		meta: {
			source: "docx",
			originalPage: page,
			originalParagraphs: paragraphs.map(({ xmlOriginal, original, id }) => ({
				id,
				xml: xmlOriginal,
				original
			}))
		}
	};
}
async function writeDocx(model) {
	const prepared = applyDocumentParts(model);
	const sourceBytes = prepared?.meta?.sourceBytes;
	if (sourceBytes) return patchDocx(Buffer.from(sourceBytes, "base64"), prepared);
	const parts = prepared.meta?.parts ?? [];
	const settingsXml = prepared.meta?.settingsXml;
	const body = [writeBody(prepared), writeSection(prepared.page ?? {}, parts)].join("");
	return createZip([
		["[Content_Types].xml", contentTypes(parts, { settings: !!settingsXml })],
		["_rels/.rels", rootRels()],
		["word/document.xml", documentXml(body)],
		["word/_rels/document.xml.rels", documentRels(parts, { settings: !!settingsXml })],
		...parts,
		...settingsXml ? [["word/settings.xml", settingsXml]] : []
	]);
}
async function patchDocx(bytes, model) {
	const entries = readZipEntries(bytes);
	const source = entries.get("word/document.xml");
	if (!source) throw new Error("docx 中没有正文");
	const prepared = applyDocumentParts(model);
	const parts = prepared.meta?.parts ?? [];
	let xml = patchDocumentXml(decoder().decode(source), prepared);
	const rels = mergeDocumentRels(entries.get("word/_rels/document.xml.rels")?.toString() ?? "", parts);
	if (parts.length) xml = ensureSectionChrome(xml, rels.refs, prepared.page?.pageNumber);
	const replacements = /* @__PURE__ */ new Map([["word/document.xml", Buffer.from(xml)]]);
	if (parts.length) {
		for (const [name, content] of parts) replacements.set(name, Buffer.from(content));
		replacements.set("[Content_Types].xml", Buffer.from(mergeContentTypes(entries.get("[Content_Types].xml")?.toString() ?? "", parts)));
		replacements.set("word/_rels/document.xml.rels", Buffer.from(rels.xml));
	}
	return replaceZipEntries(bytes, replacements);
}
function blocksOutsideTables(xml, expression) {
	return [...xml.replace(/<w:tbl\b[\s\S]*?<\/w:tbl>/g, (table) => " ".repeat(table.length)).matchAll(expression)].map((match) => match[0]);
}
function readParagraph(xml) {
	const text = [...xml.matchAll(/<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g)].map((match) => decodeXml(match[1])).join("");
	const font = attr(xml, "w:rFonts", "w:eastAsia") || attr(xml, "w:rFonts", "w:ascii") || "";
	const size = Number(attr(xml, "w:sz", "w:val") || 0) / 2;
	const align = attr(xml, "w:jc", "w:val") || "left";
	const indent = Number(attr(xml, "w:ind", "w:firstLine") || 0);
	const roleInfo = inferRole(text, align, size);
	return {
		role: roleInfo.role,
		level: roleInfo.level,
		text,
		font,
		size,
		align,
		firstLineIndent: indent ? Math.round(indent / 480) : 0,
		lineSpacing: Number(attr(xml, "w:spacing", "w:line") || 0) / 20 || void 0,
		xmlOriginal: xml,
		original: {
			text,
			font,
			size,
			align,
			firstLineIndent: indent ? Math.round(indent / 480) : 0
		}
	};
}
function readTables(xml) {
	return [...xml.matchAll(/<w:tbl\b[\s\S]*?<\/w:tbl>/g)].map((match) => readTable(match[0]));
}
function readTable(xml) {
	const rows = [...xml.matchAll(/<w:tr\b[\s\S]*?<\/w:tr>/g)].map((row) => [...row[0].matchAll(/<w:tc\b[\s\S]*?<\/w:tc>/g)].map((cell) => [...cell[0].matchAll(/<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g)].map((text) => decodeXml(text[1])).join("")));
	return {
		headers: rows[0] ?? [],
		rows: rows.slice(1)
	};
}
function patchDocumentXml(xml, model) {
	const paragraphById = new Map((model.paragraphs ?? []).map((item) => [item.id, item]));
	const originalById = new Map((model.meta?.originalParagraphs ?? []).map((item) => [item.id, item]));
	const tables = model.tables ?? [];
	let paragraphIndex = 0;
	let tableIndex = 0;
	let output = "";
	let offset = 0;
	for (const table of xml.matchAll(/<w:tbl\b[\s\S]*?<\/w:tbl>/g)) {
		output += patchParagraphs(xml.slice(offset, table.index), paragraphById, originalById, () => paragraphIndex++);
		output += patchTable(table[0], tables[tableIndex] ?? readTable(table[0]));
		tableIndex += 1;
		offset = table.index + table[0].length;
	}
	output += patchParagraphs(xml.slice(offset), paragraphById, originalById, () => paragraphIndex++);
	return output;
}
function patchParagraphs(xml, paragraphs, originals, nextIndex) {
	return xml.replace(/<w:p\b[\s\S]*?<\/w:p>/g, (paragraphXml) => {
		const id = `p${nextIndex()}`;
		const paragraph = paragraphs.get(id);
		const original = originals.get(id)?.original;
		return paragraph && original ? patchParagraph(paragraphXml, paragraph, original) : paragraphXml;
	});
}
function patchParagraph(xml, paragraph, original) {
	let next = xml;
	if (paragraph.text !== original.text && /<w:t\b/.test(next)) {
		let first = true;
		next = next.replace(/(<w:t\b[^>]*>)[\s\S]*?(<\/w:t>)/g, (_match, open, close) => {
			if (!first) return `${open}${close}`;
			first = false;
			return `${open}${escapeXml(paragraph.text)}${close}`;
		});
	}
	if (paragraph.font !== original.font || paragraph.size !== original.size) next = next.replace(/<w:rPr\b[^>]*>[\s\S]*?<\/w:rPr>/g, (run) => patchRunProperties(run, paragraph));
	if (paragraph.align !== original.align && /<w:jc\b[^>]*\/>/.test(next)) next = next.replace(/<w:jc\b[^>]*\/>/, `<w:jc w:val="${escapeXml(docxAlign(paragraph.align))}"/>`);
	if (paragraph.firstLineIndent !== original.firstLineIndent && /<w:ind\b[^>]*\/>/.test(next)) next = next.replace(/<w:ind\b[^>]*\/>/, `<w:ind w:firstLine="${Math.round(Number(paragraph.firstLineIndent) * 480)}"/>`);
	return next;
}
function patchRunProperties(xml, paragraph) {
	let next = xml;
	if (paragraph.font !== void 0 && /<w:rFonts\b[^>]*\/>/.test(next)) {
		const value = escapeXml(paragraph.font);
		next = next.replace(/<w:rFonts\b[^>]*\/>/, `<w:rFonts w:eastAsia="${value}" w:ascii="${value}" w:hAnsi="${value}"/>`);
	}
	if (paragraph.size !== void 0) {
		const value = Math.round(Number(paragraph.size) * 2);
		next = next.replace(/<w:sz\b[^>]*\/>/, `<w:sz w:val="${value}"/>`).replace(/<w:szCs\b[^>]*\/>/, `<w:szCs w:val="${value}"/>`);
	}
	return next;
}
function patchTable(xml, table) {
	const values = [table.headers ?? [], ...table.rows ?? []].flat();
	let index = 0;
	return xml.replace(/<w:t\b([^>]*)>[\s\S]*?<\/w:t>/g, (_match, attributes) => {
		const value = values[index++];
		return value == null ? `<w:t${attributes}></w:t>` : `<w:t${attributes}>${escapeXml(value)}</w:t>`;
	});
}
function writeBody(model) {
	const paragraphs = model.paragraphs ?? [];
	const tables = model.tables ?? [];
	const used = /* @__PURE__ */ new Set();
	const stampXml = model.meta?.stampRel?.id ? writeStampParagraph(model.meta.stampRel.id) : "";
	const stampPage = Number(model.meta?.layout?.stamp?.page || 0);
	let stampPlaced = false;
	let output = "";
	for (const item of paragraphs) {
		if (item.tableIndex != null && tables[item.tableIndex]) {
			output += writeTable(tables[item.tableIndex]);
			used.add(item.tableIndex);
			continue;
		}
		output += writeParagraph(item);
		if (stampXml && stampPage === 1 && item.role === "red_line") {
			output += stampXml;
			stampPlaced = true;
		}
	}
	for (let index = 0; index < tables.length; index++) if (!used.has(index)) output += writeTable(tables[index]);
	if (stampXml && !stampPlaced) output += stampXml;
	return output;
}
function writeRun(text, { font, size, bold, color } = {}) {
	const east = escapeXml(font ?? "");
	const sz = Math.round(Number(size ?? 16) * 2);
	return `<w:r><w:rPr><w:rFonts w:eastAsia="${east}" w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>${bold ? "<w:b/><w:bCs/>" : ""}${color ? `<w:color w:val="${escapeXml(String(color).replace(/^#/, "").toUpperCase())}"/>` : ""}<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${escapeXml(text ?? "")}</w:t></w:r>`;
}
function paragraphBorder(item) {
	if (item.role === "red_line") return "<w:pBdr><w:bottom w:val=\"single\" w:sz=\"18\" w:space=\"1\" w:color=\"C00000\"/></w:pBdr>";
	if (item.role === "footer_line") return "<w:pBdr><w:top w:val=\"single\" w:sz=\"12\" w:space=\"1\" w:color=\"000000\"/></w:pBdr>";
	return "";
}
/** 默认版心宽（210-28-26mm）twips，签发人右对齐制表位。 */
const SIGNER_RIGHT_TAB_TWIPS = 8845;
function writeParagraph(item) {
	const font = item.font ?? "";
	const size = item.size ?? 16;
	const first = item.firstLineIndent != null && Number(item.firstLineIndent) > 0 ? ` w:firstLine="${Math.round(Number(item.firstLineIndent) * 480)}"` : "";
	const left = item.leftIndent != null && Number(item.leftIndent) > 0 ? ` w:left="${Math.round(Number(item.leftIndent) * 480)}"` : "";
	const indent = first || left ? `<w:ind${left}${first}/>` : "";
	const line = item.lineSpacing ?? item.line;
	const spacing = line != null && Number(line) > 0 ? `<w:spacing w:line="${Math.round(Number(line) * 20)}" w:lineRule="exact"/>` : item.role === "red_line" ? "<w:spacing w:before=\"160\" w:after=\"360\"/>" : item.role === "footer_line" ? "<w:spacing w:before=\"360\" w:after=\"160\"/>" : "";
	const border = paragraphBorder(item);
	const align = docxAlign(item.align, { signer: item.signer });
	const tabs = item.signer ? `<w:tabs><w:tab w:val="right" w:pos="${SIGNER_RIGHT_TAB_TWIPS}"/></w:tabs>` : "";
	let runsXml = "";
	if (item.signer) runsXml = writeRun(item.text || "", {
		font,
		size,
		bold: item.bold,
		color: item.color
	}) + "<w:r><w:tab/></w:r>" + writeRun(`签发人：${item.signer}`, {
		font,
		size
	});
	else if (Array.isArray(item.runs) && item.runs.length) runsXml = item.runs.map((run) => writeRun(run.text, {
		font,
		size,
		bold: run.bold || item.bold,
		color: item.color
	})).join("");
	else runsXml = writeRun(item.text ?? "", {
		font,
		size,
		bold: item.bold,
		color: item.color
	});
	return `<w:p><w:pPr>${tabs}<w:jc w:val="${escapeXml(align)}"/>${indent}${spacing}${border}</w:pPr>${runsXml}</w:p>`;
}
/** 模型侧常用 CSS justify；OOXML 两端对齐必须是 both，否则 Word 打不开。 */
function docxAlign(value, { signer } = {}) {
	if (signer) return "both";
	const align = value || "left";
	return align === "justify" || align === "both" ? "both" : align;
}
function writeTable(table) {
	return `<w:tbl>${[table.headers ?? [], ...table.rows ?? []].map((row) => `<w:tr>${row.map((cell) => `<w:tc><w:p><w:r><w:t>${escapeXml(cell)}</w:t></w:r></w:p></w:tc>`).join("")}</w:tr>`).join("")}</w:tbl>`;
}
function partReference(name, index) {
	if (name.startsWith("word/media/")) return "";
	const id = `rId${index + 2}`;
	if (name.includes("header")) return `<w:headerReference w:type="default" r:id="${id}"/>`;
	if (/footer2|even/i.test(name)) return `<w:footerReference w:type="even" r:id="${id}"/>`;
	if (name.includes("footer")) return `<w:footerReference w:type="default" r:id="${id}"/>`;
	return "";
}
function writeSection(page, parts = []) {
	const twips = (value) => Math.round(Number(value || 0) * 56.7);
	const pageNumber = page.pageNumber ? `<w:pgNumType w:start="${Number(page.pageNumber.start || 1)}"/>` : "";
	return `<w:sectPr>${parts.map(([name], index) => partReference(name, index)).join("")}${pageNumber}<w:pgSz w:w="${twips(page.widthMm ?? 210)}" w:h="${twips(page.heightMm ?? 297)}"/><w:pgMar w:top="${twips(page.top)}" w:bottom="${twips(page.bottom)}" w:left="${twips(page.left)}" w:right="${twips(page.right)}" w:header="${twips(15)}" w:footer="${twips(25)}"/></w:sectPr>`;
}
function readPageNumber(entries, section) {
	for (const name of footerNames(entries)) {
		const xml = decoder().decode(entries.get(name));
		if (!/PAGE/.test(xml)) continue;
		const paragraph = xml.match(/<w:p\b[\s\S]*?PAGE[\s\S]*?<\/w:p>/)?.[0] ?? xml;
		const align = attr(paragraph, "w:jc", "w:val") || "center";
		return {
			font: attr(paragraph, "w:rFonts", "w:eastAsia") || attr(paragraph, "w:rFonts", "w:ascii") || "宋体",
			size: Number(attr(paragraph, "w:sz", "w:val") || 28) / 2,
			align: align === "both" ? "justify" : align,
			show: true,
			start: Number(attr(section, "w:pgNumType", "w:start") || 1)
		};
	}
	return null;
}
function footerNames(entries) {
	const rels = entries.get("word/_rels/document.xml.rels");
	const linked = [...(rels ? decoder().decode(rels) : "").matchAll(/Target="([^"]*footer[^"]*)"/g)].map((match) => {
		const target = match[1].replace(/^\//, "").replace(/^\.\//, "");
		return target.startsWith("word/") ? target : `word/${target}`;
	}).filter((name) => entries.has(name));
	if (linked.length) return linked;
	return [...entries.keys()].filter((name) => /^word\/footer\d+\.xml$/.test(name));
}
function mergeContentTypes(xml, parts) {
	let next = xml || "<?xml version=\"1.0\" encoding=\"UTF-8\"?><Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\"></Types>";
	for (const [name] of parts) {
		if (next.includes(`/${name}`)) continue;
		const override = `<Override PartName="/${name}" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.${name.includes("header") ? "header" : "footer"}+xml"/>`;
		if (next.includes("</Types>")) next = next.replace("</Types>", `${override}</Types>`);
		else next = next.replace(/<Types\b([^>]*)\/>/, `<Types$1>${override}</Types>`);
	}
	return next;
}
function mergeDocumentRels(xml, parts) {
	let next = xml || "<?xml version=\"1.0\" encoding=\"UTF-8\"?><Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"></Relationships>";
	const ids = new Set([...next.matchAll(/Id="([^"]+)"/g)].map((match) => match[1]));
	let serial = 1;
	const nextId = () => {
		while (ids.has(`rId${serial}`)) serial += 1;
		const id = `rId${serial}`;
		ids.add(id);
		serial += 1;
		return id;
	};
	const refs = [];
	const additions = [];
	for (const [name] of parts) {
		const target = name.replace(/^word\//, "");
		const refType = name.includes("header") ? "header" : /footer2|even/i.test(name) ? "footerEven" : "footer";
		const existing = next.match(new RegExp(`Id="([^"]+)"[^>]*Target="${target}"`))?.[1] || next.match(new RegExp(`Target="${target}"[^>]*Id="([^"]+)"`))?.[1];
		if (existing) {
			refs.push({
				type: refType,
				id: existing
			});
			continue;
		}
		const id = nextId();
		const relationship = name.includes("header") ? "header" : "footer";
		additions.push(`<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${relationship}" Target="${target}"/>`);
		refs.push({
			type: refType,
			id
		});
	}
	if (additions.length) {
		if (next.includes("</Relationships>")) next = next.replace("</Relationships>", `${additions.join("")}</Relationships>`);
		else next = next.replace(/<Relationships\b([^>]*)\/>/, `<Relationships$1>${additions.join("")}</Relationships>`);
	}
	return {
		xml: next,
		refs
	};
}
function ensureSectionChrome(xml, refs, pageNumber) {
	const extra = [...refs.filter((ref) => {
		if (ref.type === "footerEven") return !/w:footerReference[^>]*w:type="even"/.test(xml);
		if (ref.type === "footer") return !/w:footerReference[^>]*w:type="default"/.test(xml) && !xml.includes("w:ftrReference");
		if (ref.type === "header") return !xml.includes("w:headerReference") && !xml.includes("w:hdrReference");
		return !xml.includes(`${ref.type}Reference`);
	}).map((ref) => {
		if (ref.type === "footerEven") return `<w:footerReference w:type="even" r:id="${ref.id}"/>`;
		if (ref.type === "footer") return `<w:footerReference w:type="default" r:id="${ref.id}"/>`;
		if (ref.type === "header") return `<w:headerReference w:type="default" r:id="${ref.id}"/>`;
		return `<w:${ref.type}Reference w:type="default" r:id="${ref.id}"/>`;
	}), pageNumber && !xml.includes("w:pgNumType") ? `<w:pgNumType w:start="${Number(pageNumber.start || 1)}"/>` : ""].join("");
	if (!extra) return xml;
	if (/<w:sectPr\b[^>]*\/>/.test(xml)) return xml.replace(/<w:sectPr\b([^>]*)\/>/, `<w:sectPr$1>${extra}</w:sectPr>`);
	if (/<w:sectPr\b/.test(xml)) return xml.replace(/<w:sectPr\b([^>]*)>/, `<w:sectPr$1>${extra}`);
	return xml.replace("</w:body>", `<w:sectPr>${extra}</w:sectPr></w:body>`);
}
function headerFooter(kind, text, color) {
	return `<?xml version="1.0" encoding="UTF-8"?><w:${kind} xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:p><w:r><w:rPr>${color ? `<w:color w:val="${escapeXml(color)}"/>` : ""}</w:rPr><w:t>${escapeXml(text)}</w:t></w:r></w:p></w:${kind}>`;
}
function pageNumberParagraph(config = {}) {
	const font = escapeXml(config.font || "宋体");
	const align = config.align || (config.position === "right-left" ? "right" : "center");
	const runPr = `<w:rPr><w:rFonts w:eastAsia="${font}" w:ascii="${font}"/><w:sz w:val="28"/></w:rPr>`;
	return `<w:p><w:pPr><w:jc w:val="${align}"/></w:pPr><w:r>${runPr}<w:t>— </w:t></w:r><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r>${runPr}<w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r><w:r>${runPr}<w:t> —</w:t></w:r></w:p>`;
}
function buildFooterXml({ text, color, pageNumber }) {
	const colorXml = color ? `<w:color w:val="${escapeXml(color)}"/>` : "";
	return `<?xml version="1.0" encoding="UTF-8"?><w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${text ? `<w:p><w:r><w:rPr>${colorXml}</w:rPr><w:t>${escapeXml(text)}</w:t></w:r></w:p>` : ""}${pageNumber ? pageNumberParagraph(pageNumber) : ""}</w:ftr>`;
}
function settingsXmlEvenOdd() {
	return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?><w:settings xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\"><w:evenAndOddHeaders/></w:settings>";
}
function applyDocumentParts(model) {
	const next = structuredClone(model);
	const parts = [];
	const pageNumber = next.page?.pageNumber;
	const oddEven = pageNumber?.position === "right-left";
	if (next.header?.text) parts.push(["word/header1.xml", headerFooter("hdr", next.header.text, next.header.color)]);
	if (pageNumber || next.footer?.text) {
		parts.push(["word/footer1.xml", buildFooterXml({
			text: next.footer?.text,
			color: next.footer?.color,
			pageNumber: pageNumber ? {
				...pageNumber,
				align: oddEven ? "right" : "center"
			} : null
		})]);
		if (oddEven && pageNumber) parts.push(["word/footer2.xml", buildFooterXml({ pageNumber: {
			...pageNumber,
			align: "left"
		} })]);
	}
	const stamp = next.meta?.layout?.stamp;
	let stampRel = null;
	if (stamp?.image) {
		const media = decodeDataUrlImage(stamp.image);
		if (media) {
			const path = `word/media/stamp.${media.ext}`;
			parts.push([path, media.bytes]);
			stampRel = {
				id: `rId${parts.length + 1}`,
				target: path.replace(/^word\//, ""),
				ext: media.ext
			};
		}
	}
	next.meta = {
		...next.meta ?? {},
		parts,
		stampRel,
		settingsXml: oddEven ? settingsXmlEvenOdd() : null
	};
	return next;
}
function decodeDataUrlImage(value) {
	const match = String(value || "").match(/^data:image\/(png|jpeg|jpg);base64,(.+)$/i);
	if (!match) return null;
	const ext = match[1].toLowerCase() === "jpg" ? "jpeg" : match[1].toLowerCase();
	try {
		return {
			ext: ext === "jpeg" ? "jpeg" : "png",
			bytes: Buffer.from(match[2], "base64")
		};
	} catch {
		return null;
	}
}
/** 页内右下角浮动印章（约 42mm），挂在正文末尾。 */
function writeStampParagraph(relId) {
	const cx = 1333500;
	const cy = 1333500;
	return `<w:p><w:r><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="251658240" behindDoc="0" locked="0" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>4500000</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>7000000</wp:posOffset></wp:positionV><wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/><wp:docPr id="1" name="印章"/><wp:cNvGraphicFramePr/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="0" name="stamp"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${escapeXml(relId)}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:anchor></w:drawing></w:r></w:p>`;
}
function documentXml(body) {
	return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>${body}</w:body></w:document>`;
}
function contentTypes(parts = [], { settings } = {}) {
	const defaults = /* @__PURE__ */ new Set();
	const overrides = [];
	for (const [name] of parts) {
		if (name.startsWith("word/media/")) {
			const ext = name.split(".").pop()?.toLowerCase();
			if (ext === "png") defaults.add("<Default Extension=\"png\" ContentType=\"image/png\"/>");
			if (ext === "jpeg" || ext === "jpg") defaults.add("<Default Extension=\"jpeg\" ContentType=\"image/jpeg\"/>");
			continue;
		}
		const type = name.includes("header") ? "header" : "footer";
		overrides.push(`<Override PartName="/${name}" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.${type}+xml"/>`);
	}
	if (settings) overrides.push("<Override PartName=\"/word/settings.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml\"/>");
	return `<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${[...defaults].join("")}<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>${overrides.join("")}</Types>`;
}
function documentRels(parts = [], { settings } = {}) {
	return `<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${settings ? "<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings\" Target=\"settings.xml\"/>" : ""}${parts.map(([name], index) => {
		const id = `rId${index + 2}`;
		if (name.startsWith("word/media/")) return `<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${name.replace("word/", "")}"/>`;
		return `<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${name.includes("header") ? "header" : "footer"}" Target="${name.replace("word/", "")}"/>`;
	}).join("")}</Relationships>`;
}
function rootRels() {
	return "<?xml version=\"1.0\" encoding=\"UTF-8\"?><Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"word/document.xml\"/></Relationships>";
}
function attr(xml, tag, name) {
	return (xml.match(new RegExp(`<${tag}\\b[^>]*>`))?.[0] ?? "").match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";
}
function twipToMm(value) {
	return value ? Math.round(Number(value) / 56.7) : 0;
}
function escapeXml(value) {
	return String(value).replace(/[&<>"']/g, (char) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&apos;"
	})[char]);
}
function decodeXml(value) {
	return value.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}
function decoder() {
	return new TextDecoder("utf-8");
}
// dsh/taichi-chat.js
/** 太极账号网关对话补全。凭据来自宿主注入的 TAICHI_GATEWAY_*。 */
const CHAT_MODELS_PATH = "/v1/models";
const CHAT_COMPLETIONS_PATH = "/v1/chat/completions";
const CHAT_TIMEOUT_MS$1 = 12e4;
function gatewayConfig(env = process.env) {
	const base = typeof env.TAICHI_GATEWAY_URL === "string" ? env.TAICHI_GATEWAY_URL.trim().replace(/\/$/u, "") : "";
	const token = typeof env.TAICHI_GATEWAY_ACCESS_TOKEN === "string" ? env.TAICHI_GATEWAY_ACCESS_TOKEN.trim() : "";
	return {
		base,
		token,
		signedIn: base !== "" && token !== ""
	};
}
function extractMarkdown(text) {
	const raw = String(text ?? "").trim();
	return (raw.match(/```(?:markdown|md)?\s*([\s\S]*?)```/i)?.[1] ?? raw).trim();
}
async function listChatModels(env = process.env, fetchImpl = fetch) {
	const { base, token, signedIn } = gatewayConfig(env);
	if (!signedIn) throw new Error("请先登录太极账号后再使用 AI 功能");
	const response = await fetchImpl(`${base}${CHAT_MODELS_PATH}`, { headers: {
		accept: "application/json",
		authorization: `Bearer ${token}`
	} });
	const body = await readJson$1(response);
	if (response.status === 401) throw new Error("请先登录太极账号后再使用 AI 功能");
	if (!response.ok) throw new Error(errorMessage(body) || "无法获取可用对话模型");
	return (Array.isArray(body?.data) ? body.data : []).map((item) => typeof item?.id === "string" ? item.id.trim() : "").filter((id) => id && !/image|vision|dall|flux|video/i.test(id));
}
async function chatComplete({ env = process.env, model, prompt, system = "你是公文写作助手。按用户要求改写或分析，只输出结果本身。", fetchImpl = fetch, signal } = {}) {
	const { base, token, signedIn } = gatewayConfig(env);
	if (!signedIn) throw new Error("请先登录太极账号后再使用 AI 功能");
	const chosen = String(model ?? "").trim();
	if (!chosen) throw new Error("没有可用的对话模型");
	const text = String(prompt ?? "").trim();
	if (!text) throw new Error("没有可发送的内容");
	const timeout = AbortSignal.timeout(CHAT_TIMEOUT_MS$1);
	const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
	let response;
	try {
		response = await fetchImpl(`${base}${CHAT_COMPLETIONS_PATH}`, {
			method: "POST",
			headers: {
				accept: "application/json",
				authorization: `Bearer ${token}`,
				"content-type": "application/json"
			},
			body: JSON.stringify({
				model: chosen,
				temperature: .4,
				messages: [{
					role: "system",
					content: system
				}, {
					role: "user",
					content: text
				}]
			}),
			signal: combined
		});
	} catch (error) {
		if (error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError")) throw error;
		throw new Error("太极对话服务暂时不可用");
	}
	const body = await readJson$1(response);
	if (response.status === 401) throw new Error("请先登录太极账号后再使用 AI 功能");
	if (response.status === 402) throw new Error(errorMessage(body) || "太极账号额度不足");
	if (!response.ok) throw new Error(errorMessage(body) || "太极对话服务拒绝了这次请求");
	const content = body?.choices?.[0]?.message?.content;
	if (typeof content !== "string" || !content.trim()) throw new Error("模型没有返回可用内容");
	return content.trim();
}
async function readJson$1(response) {
	try {
		if (typeof response.json === "function") return await response.json();
	} catch {
		return {};
	}
	return {};
}
function errorMessage(body) {
	const error = body?.error;
	if (typeof error === "string" && error.trim()) return error.trim();
	if (error && typeof error === "object" && typeof error.message === "string" && error.message.trim()) return error.message.trim();
	if (typeof body?.message === "string" && body.message.trim()) return body.message.trim();
}
// dsh/host-llm.js
/** 与主聊天 / Agent 共用的宿主模型目录与补全。 */
const SYSTEM = "你是公文写作助手。按用户要求改写或分析，只输出结果本身。";
const CHAT_TIMEOUT_MS = 12e4;
/** 与桌面端 ModelSelect 一致：taichi → 账号 → 官方 → 其它。 */
function orderModelProviders(groups) {
	const rank = (id) => id === "taichi" ? 0 : id === "deepseek-account" ? 1 : id === "deepseek-official" ? 2 : 3;
	return [...groups ?? []].sort((left, right) => rank(left.id) - rank(right.id));
}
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
function readDefaultSelection(agentDefaultModel) {
	try {
		return normalizeSelection(agentDefaultModel?.currentSelection?.());
	} catch {
		return null;
	}
}
async function saveDefaultSelection(agentDefaultModel, selection) {
	const next = normalizeSelection(selection);
	if (!next) throw new Error("请先选择对话模型");
	if (typeof agentDefaultModel?.saveSelection !== "function") return {
		selection: next,
		synced: false
	};
	await agentDefaultModel.saveSelection(next);
	return {
		selection: next,
		synced: true
	};
}
/**
* 从宿主 LLM 注册表构建与 session/modelCatalog 同形的目录。
* 无 llm 时返回 null，由调用方回退网关列表。
*/
async function buildHostModelCatalog(llm, agentDefaultModel) {
	if (!llm?.listProviders) return null;
	const providers = llm.listProviders() ?? [];
	const catalog = await Promise.all(providers.map(async (provider) => {
		const id = String(provider?.id ?? "").trim();
		const name = String(provider?.name ?? id).trim() || id;
		if (!id) return {
			kind: "failure",
			failure: {
				id: "unknown",
				name: "unknown",
				message: "empty provider"
			}
		};
		try {
			const models = await llm.listModels(id);
			const entries = [];
			for (const model of models ?? []) {
				const modelId = String(model?.id ?? "").trim();
				if (!modelId) continue;
				let resolved = model;
				try {
					if (typeof llm.resolveModelInfo === "function") resolved = await llm.resolveModelInfo(id, modelId) ?? model;
				} catch {}
				const reasoning = resolved?.reasoning;
				entries.push({
					id: modelId,
					name: String(resolved?.name ?? model?.name ?? modelId),
					...resolved?.description ? { description: String(resolved.description) } : {},
					...resolved?.badge ? { badge: resolved.badge } : {},
					...reasoning ? { reasoning: {
						efforts: (reasoning.efforts ?? []).map((effort) => ({
							id: String(effort.id),
							name: String(effort.name ?? effort.id),
							...effort.description ? { description: String(effort.description) } : {}
						})),
						...reasoning.defaultEffort === void 0 ? {} : { defaultEffort: reasoning.defaultEffort }
					} } : {}
				});
			}
			return entries.length ? {
				kind: "group",
				group: {
					id,
					name,
					models: entries
				}
			} : {
				kind: "failure",
				failure: {
					id,
					name,
					message: "no models"
				}
			};
		} catch (error) {
			return {
				kind: "failure",
				failure: {
					id,
					name,
					message: error instanceof Error ? error.message : String(error)
				}
			};
		}
	}));
	const groups = orderModelProviders(catalog.flatMap((item) => item.kind === "group" ? [item.group] : []));
	const failures = catalog.flatMap((item) => item.kind === "failure" ? [item.failure] : []);
	const selection = readDefaultSelection(agentDefaultModel);
	const fallback = groups[0]?.models?.[0] ? {
		provider: groups[0].id,
		model: groups[0].models[0].id
	} : null;
	const chosen = selectionInCatalog(selection, groups) ? selection : fallback;
	return {
		groups,
		failures,
		selection: chosen,
		default: chosen,
		source: "host"
	};
}
function selectionInCatalog(selection, groups) {
	const next = normalizeSelection(selection);
	if (!next) return false;
	return (groups ?? []).some((group) => group.id === next.provider && (group.models ?? []).some((model) => model.id === next.model));
}
function resolveSelection({ provider, model, reasoningEffort, selection, catalog, agentDefaultModel } = {}) {
	const requested = normalizeSelection(selection) ?? normalizeSelection({
		provider,
		model,
		reasoningEffort
	});
	const groups = catalog?.groups ?? [];
	if (requested && (groups.length === 0 || selectionInCatalog(requested, groups))) return requested;
	const current = readDefaultSelection(agentDefaultModel);
	if (current && (groups.length === 0 || selectionInCatalog(current, groups))) return current;
	return normalizeSelection(catalog?.selection ?? catalog?.default);
}
/** 通过宿主 llm.stream 补全，路由与主聊天相同。 */
async function completeWithHostLlm({ llm, selection, prompt, system = SYSTEM, signal } = {}) {
	const chosen = normalizeSelection(selection);
	if (!llm?.stream) throw new Error("当前环境没有可用的对话模型");
	if (!chosen) throw new Error("请先在对话面板里选择一个模型");
	const timeout = AbortSignal.timeout(CHAT_TIMEOUT_MS);
	const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
	let text = "";
	let reasoning = "";
	try {
		const stream = llm.stream({
			provider: chosen.provider,
			model: chosen.model,
			...chosen.reasoningEffort === void 0 ? {} : { reasoningEffort: chosen.reasoningEffort },
			system,
			messages: [Object.freeze({
				id: `tod-${Date.now().toString(36)}`,
				role: "user",
				content: [{
					type: "text",
					text: String(prompt ?? "")
				}],
				source: { kind: "plugin:taichi-dsh-official-doc" }
			})],
			temperature: .4,
			signal: combined
		});
		for await (const chunk of stream) if (chunk?.type === "text-delta" && typeof chunk.text === "string") text += chunk.text;
		else if (chunk?.type === "reasoning-delta" && typeof chunk.text === "string") reasoning += chunk.text;
		else if (chunk?.type === "finish") {
			const reason = chunk.reason;
			if (reason?.kind === "error") {
				const failure = reason.failure ?? {};
				throw new Error(typeof failure.message === "string" ? failure.message : "模型调用失败");
			}
		} else if (chunk?.type === "error") {
			const failure = chunk.error ?? chunk.message;
			throw failure instanceof Error ? failure : new Error(typeof failure === "string" ? failure : "模型调用失败");
		}
	} catch (error) {
		if (error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError")) throw error;
		if (error instanceof Error) throw error;
		throw new Error("对话模型暂时不可用");
	}
	const content = text.trim() || reasoning.trim();
	if (!content) throw new Error("模型没有返回可用内容");
	return content;
}
function tryGetService(ctx, name) {
	try {
		return ctx?.get?.(name);
	} catch {
		return;
	}
}
// dsh/ai.js
const ACTIONS = /* @__PURE__ */ new Set([
	"polish",
	"deai",
	"concise",
	"formal",
	"analyze",
	"draft"
]);
const MARKDOWN_ACTIONS = /* @__PURE__ */ new Set([
	"polish",
	"deai",
	"concise",
	"formal",
	"draft"
]);
function normalizeIssue(item) {
	if (!item || typeof item !== "object") return null;
	return {
		severity: String(item.severity || "low"),
		type: String(item.type || ""),
		location: String(item.location || ""),
		original: String(item.original || ""),
		suggestion: String(item.suggestion || ""),
		reason: String(item.reason || "")
	};
}
function mapIssues(list) {
	if (!Array.isArray(list)) return [];
	return list.map(normalizeIssue).filter(Boolean);
}
/** 解析模型返回：支持 JSON 数组，或 { issues, summary } 对象。 */
function parseAiAnalysis(text) {
	const source = String(text ?? "").trim();
	if (!source) return {
		issues: [],
		summary: ""
	};
	const fenced = source.match(/```(?:json)?\s*([\s\S]*?)```/i);
	const raw = (fenced ? fenced[1] : source).trim();
	const tryParse = (candidate) => {
		try {
			return JSON.parse(candidate);
		} catch {
			return;
		}
	};
	let data = tryParse(raw);
	if (data === void 0) {
		const objectStart = raw.indexOf("{");
		const objectEnd = raw.lastIndexOf("}");
		if (objectStart >= 0 && objectEnd > objectStart) data = tryParse(raw.slice(objectStart, objectEnd + 1));
	}
	if (data === void 0) {
		const arrayStart = raw.indexOf("[");
		const arrayEnd = raw.lastIndexOf("]");
		if (arrayStart >= 0 && arrayEnd > arrayStart) data = tryParse(raw.slice(arrayStart, arrayEnd + 1));
	}
	if (Array.isArray(data)) return {
		issues: mapIssues(data),
		summary: ""
	};
	if (data && typeof data === "object") return {
		issues: mapIssues(data.issues),
		summary: String(data.summary || data.overview || "").trim()
	};
	return {
		issues: [],
		summary: ""
	};
}
/** 模型目录：优先宿主 LLM（与主聊天相同），否则回退太极网关 /v1/models。 */
async function listAiCatalog({ llm, agentDefaultModel, env = process.env, fetchImpl = fetch, listModels = listChatModels } = {}) {
	const host = await buildHostModelCatalog(llm, agentDefaultModel);
	if (host?.groups?.length) return host;
	const models = await listModels(env, fetchImpl);
	const group = {
		id: "taichi",
		name: "TaiChi",
		models: models.map((id) => ({
			id,
			name: id
		}))
	};
	const current = readDefaultSelection(agentDefaultModel);
	const fallback = models[0] ? {
		provider: "taichi",
		model: models[0]
	} : null;
	const selection = current && models.includes(current.model) ? {
		provider: current.provider || "taichi",
		model: current.model,
		...current.reasoningEffort ? { reasoningEffort: current.reasoningEffort } : {}
	} : fallback;
	return {
		groups: orderModelProviders(group.models.length ? [group] : []),
		failures: [],
		selection,
		default: selection,
		source: "gateway"
	};
}
async function selectAiModel({ agentDefaultModel, selection, catalog } = {}) {
	const next = normalizeSelection(selection);
	if (!next) throw new Error("请先选择对话模型");
	if (catalog?.groups?.length && !selectionInCatalog(next, catalog.groups)) throw new Error("所选模型当前不可用");
	return (await saveDefaultSelection(agentDefaultModel, next)).selection;
}
async function runAiAction(_dataRoot, { action, prompt, provider, model: requestedModel, reasoningEffort, selection, llm, agentDefaultModel, catalog, env = process.env, fetchImpl = fetch, listModels = listChatModels, signal } = {}) {
	if (!ACTIONS.has(action)) throw new Error("未知的 AI 操作");
	const textPrompt = String(prompt ?? "").trim();
	if (!textPrompt) throw new Error("没有可发送的内容");
	const resolvedCatalog = catalog ?? await listAiCatalog({
		llm,
		agentDefaultModel,
		env,
		fetchImpl,
		listModels
	});
	const chosen = resolveSelection({
		provider,
		model: requestedModel,
		reasoningEffort,
		selection,
		catalog: resolvedCatalog,
		agentDefaultModel
	});
	if (!chosen) throw new Error("请先在对话面板里选择一个模型");
	const system = action === "analyze" ? "你是公文审核专家。只输出要求的 JSON，不要解释文字。" : void 0;
	let raw;
	if (llm?.stream) raw = await completeWithHostLlm({
		llm,
		selection: chosen,
		prompt: textPrompt,
		...system ? { system } : {},
		signal
	});
	else {
		const models = (resolvedCatalog.groups ?? []).flatMap((group) => (group.models ?? []).map((item) => item.id));
		raw = await chatComplete({
			env,
			model: models.includes(chosen.model) ? chosen.model : models[0] ?? "",
			prompt: textPrompt,
			...system ? { system } : {},
			fetchImpl,
			signal
		});
	}
	const text = MARKDOWN_ACTIONS.has(action) ? extractMarkdown(raw) : raw.trim();
	if (!text) throw new Error("模型没有返回可用内容");
	const result = {
		text,
		model: chosen.model,
		provider: chosen.provider,
		selection: chosen
	};
	if (action === "analyze") {
		const parsed = parseAiAnalysis(text);
		result.issues = parsed.issues;
		if (parsed.summary) result.summary = parsed.summary;
	}
	return result;
}
// dsh/semantic.js
/** 要素语义校验（GB/T 9704-2012）：文号、成文日期、发文机关署名 */
const DOC_NO_RE = /〔([^〕]{1,20})〕(\d{1,4})号/g;
const BAD_BRACKET_RE = /[\(\[【]\s*(\d{1,4})\s*[\)\]】]\s*(\d{1,4})\s*号/g;
const DATE_FULL_RE = /(\d{4})年(\d{1,2})月(\d{1,2})日/g;
const DATE_NO_DAY_RE = /(\d{4})年(\d{1,2})月(?!\d)/g;
const DATE_DASH_RE = /\d{4}[-/.]\d{1,2}[-/.]\d{1,2}/g;
const DATE_CN_DIGIT_RE = /[〇零一二三四五六七八九十]{2,4}年[一二三四五六七八九十]{1,3}月/;
function checkSemantic(model) {
	const issues = [];
	const paragraphs = model?.paragraphs ?? [];
	for (let index = 0; index < paragraphs.length; index++) {
		const paragraph = paragraphs[index];
		const text = String(paragraph?.text ?? "").trim();
		if (!text || paragraph.role === "title") continue;
		issues.push(...checkDocNumber(text, index));
		issues.push(...checkDate(text, index, paragraph.role));
		if (paragraph.role === "signature") issues.push(...checkSignature(text, index));
	}
	return issues;
}
function checkDocNumber(text, index) {
	const issues = [];
	for (const match of text.matchAll(DOC_NO_RE)) {
		const yearPart = match[1];
		if (!/^\d{4}$/.test(yearPart)) issues.push(semanticIssue("CHK-S001", "文号格式校验", "P1", "7.2.2", index, match[0], "例：××发〔2026〕1号", `文号年份应为 4 位阿拉伯数字，当前为「${yearPart}」`));
		else if (match[2].startsWith("0")) issues.push(semanticIssue("CHK-S001", "文号格式校验", "P1", "7.2.2", index, match[0], `例：……〔2026〕${Number(match[2])}号`, "发文顺序号前不应补零"));
	}
	for (const match of text.matchAll(BAD_BRACKET_RE)) issues.push(semanticIssue("CHK-S001", "文号格式校验", "P1", "7.2.2", index, match[0], "改为六角括号：××发〔2026〕1号", "发文字号年份应使用六角括号〔〕"));
	return issues;
}
function checkDate(text, index, role) {
	const issues = [];
	for (const match of text.matchAll(DATE_DASH_RE)) issues.push(semanticIssue("CHK-S002", "成文日期格式校验", "P1", "7.3.6", index, match[0], "改为 YYYY年M月D日", "成文日期应用汉字“年月日”，不宜用短横线或点号"));
	for (const match of text.matchAll(DATE_NO_DAY_RE)) issues.push(semanticIssue("CHK-S002", "成文日期格式校验", "P1", "7.3.6", index, match[0], "补全日，如 2026年11月25日", "成文日期应标全年、月、日"));
	if (DATE_CN_DIGIT_RE.test(text)) issues.push(semanticIssue("CHK-S002", "成文日期格式校验", "P1", "7.3.6", index, text.slice(0, 24), "改为阿拉伯数字年月日", "成文日期应使用阿拉伯数字"));
	for (const match of text.matchAll(DATE_FULL_RE)) {
		const year = Number(match[1]);
		const month = Number(match[2]);
		const day = Number(match[3]);
		const now = (/* @__PURE__ */ new Date()).getFullYear();
		if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1970 || year > now + 1) issues.push(semanticIssue("CHK-S003", "成文日期合理性校验", "P2", "7.3.6", index, match[0], "核对成文日期", "成文日期年月日不合理"));
	}
	if (role === "date" && !DATE_FULL_RE.test(text) && !DATE_DASH_RE.test(text)) {
		DATE_FULL_RE.lastIndex = 0;
		if (!/(\d{4})年(\d{1,2})月(\d{1,2})日/.test(text)) issues.push(semanticIssue("CHK-S002", "成文日期格式校验", "P1", "7.3.6", index, text, "例：2026年11月25日", "成文日期段落格式不完整"));
	}
	return issues;
}
function checkSignature(text, index) {
	if (text.length < 2) return [semanticIssue("CHK-S004", "发文机关署名完整性校验", "P2", "7.3.5", index, text, "补充完整发文机关名称", "发文机关署名过短或不完整")];
	return [];
}
function semanticIssue(ruleId, name, severity, standardRef, paragraphIndex, original, fix, message) {
	return {
		id: ruleId,
		rule_id: ruleId,
		severity,
		name,
		field: "semantic",
		original,
		fix,
		suggestion: fix,
		message,
		standard_ref: standardRef,
		paragraphIndex,
		selected: true
	};
}
// dsh/standard-refs.js
/** GB/T 9704-2012 条款映射。规则显式 standard_ref 优先。 */
const REFS = {
	"CHK-C001": "7.1",
	"CHK-C002": "7.1",
	"CHK-C003": "7.1",
	"CHK-C004": "7.3.3",
	"CHK-C005": "7.3.3",
	"CHK-C006": "7.3.3",
	"CHK-C007": "7.3.2",
	"CHK-C008": "7.3.2",
	"CHK-C009": "7.3.3",
	"CHK-C010": "7.3.3",
	"CHK-C011": "7.1",
	"CHK-C012": "7.3.3",
	"CHK-C013": "7.3.3",
	"CHK-C014": "7.3.3",
	"CHK-C015": "7.3.3",
	"CHK-C016": "7.3.5",
	"CHK-C017": "7.3.6",
	"CHK-C018": "7.1",
	"CHK-C019": "7.3.3",
	"CHK-C020": "7.3.3",
	"CHK-C021": "7.3.2",
	"CHK-C022": "7.3.3",
	"CHK-C023": "7.4",
	"CHK-C024": "7.4",
	"CHK-C025": "7.3.2",
	"CHK-C026": "7.3.3",
	"CHK-C027": "7.3.4",
	"CHK-C028": "7.4.2",
	"CHK-C029": "7.4",
	"CHK-C030": "7.3.3",
	"CHK-C032": "7.3.3",
	"CHK-C033": "7.3.2",
	"CHK-C035": "7.3.3",
	"CHK-C036": "7.3.3",
	"CHK-C037": "7.3.3",
	"CHK-C038": "7.3.3",
	"CHK-C039": "7.3.5",
	"CHK-C040": "7.3.6",
	"CHK-C041": "7.3.3",
	"CHK-C042": "7.1",
	"CHK-S001": "7.2.2",
	"CHK-S002": "7.3.6",
	"CHK-S003": "7.3.6",
	"CHK-S004": "7.3.5",
	"CHK-N001": "7.3.3",
	"CHK-R001": "7.3.3",
	"CHK-R003": "7.3.3",
	"CHK-RPT001": "7.3.3",
	"CHK-RP002": "7.3.3",
	"CHK-L001": "7.3.3",
	"CHK-L002": "7.3.3",
	"CHK-A001": "7.3.2",
	"CHK-CM001": "7.3.2",
	"CHK-D001": "7.3.2",
	"CHK-NP001": "7.3.2",
	"CHK-TS001": "文种格式",
	"CHK-TS002": "文种格式",
	"CHK-TP001": "文种格式"
};
function resolveStandardRef(ruleId, explicit = "") {
	const given = String(explicit ?? "").trim();
	if (given) return given;
	return REFS[String(ruleId ?? "")] || "";
}
// dsh/types.js
/** 22 种公文文种元数据 */
const DOCUMENT_TYPES = [
	{
		id: "notice",
		name: "通知",
		category: "政府机关",
		description: "发布、传达要求下级机关执行和有关单位周知或执行的事项。"
	},
	{
		id: "report",
		name: "报告",
		category: "政府机关",
		description: "向上级机关汇报工作、反映情况、回复上级询问。"
	},
	{
		id: "request",
		name: "请示",
		category: "政府机关",
		description: "向上级机关请求指示、批准。"
	},
	{
		id: "letter",
		name: "函",
		category: "政府机关",
		description: "不相隶属机关之间商洽工作、询问和答复问题。"
	},
	{
		id: "minutes",
		name: "纪要",
		category: "政府机关",
		description: "记载会议主要情况和议定事项。"
	},
	{
		id: "meeting",
		name: "会议纪要",
		category: "政府机关",
		description: "会议情况与议定事项的纪要写法。"
	},
	{
		id: "decision",
		name: "决定",
		category: "政府机关",
		description: "对重要事项作出决策和部署。"
	},
	{
		id: "resolution",
		name: "决议",
		category: "政府机关",
		description: "会议讨论通过的重大决策事项。"
	},
	{
		id: "opinion",
		name: "意见",
		category: "政府机关",
		description: "对重要问题提出见解和处理办法。"
	},
	{
		id: "bulletin",
		name: "通报",
		category: "政府机关",
		description: "表彰先进、批评错误、传达重要精神或情况。"
	},
	{
		id: "announcement",
		name: "通告",
		category: "政府机关",
		description: "在一定范围内公布应当遵守或周知的事项。"
	},
	{
		id: "notice_public",
		name: "公告",
		category: "政府机关",
		description: "向国内外宣布重要事项或法定事项。"
	},
	{
		id: "communique",
		name: "公报",
		category: "政府机关",
		description: "公布重要决定或重大事项。"
	},
	{
		id: "command",
		name: "命令",
		category: "政府机关",
		description: "公布行政法规和规章、宣布施行重大强制性措施。"
	},
	{
		id: "reply",
		name: "批复",
		category: "政府机关",
		description: "答复下级机关请示事项。"
	},
	{
		id: "instruction",
		name: "指示",
		category: "其他常用",
		description: "对下级机关布置工作、阐明工作活动指导原则。"
	},
	{
		id: "bill",
		name: "议案",
		category: "其他常用",
		description: "各级人民政府按法律程序向同级人大提请审议事项。"
	},
	{
		id: "regulation",
		name: "制度",
		category: "其他常用",
		description: "规范性管理制度类文稿。"
	},
	{
		id: "summary",
		name: "总结",
		category: "其他常用",
		description: "对一定时期工作进行回顾和分析。"
	},
	{
		id: "work_plan",
		name: "工作方案",
		category: "其他常用",
		description: "对专项工作作出安排部署。"
	},
	{
		id: "technical_proposal",
		name: "技术方案",
		category: "其他常用",
		description: "技术路线与实施方案说明。"
	},
	{
		id: "table_sign",
		name: "桌签",
		category: "其他常用",
		description: "会议桌签样式文稿。"
	}
];
const TYPE_ALIASES = [
	["会议纪要", "meeting"],
	["技术方案", "technical_proposal"],
	["工作方案", "work_plan"],
	["通知", "notice"],
	["报告", "report"],
	["请示", "request"],
	["批复", "reply"],
	["函", "letter"],
	["纪要", "minutes"],
	["决定", "decision"],
	["决议", "resolution"],
	["意见", "opinion"],
	["通报", "bulletin"],
	["通告", "announcement"],
	["公告", "notice_public"],
	["公报", "communique"],
	["命令", "command"],
	["指示", "instruction"],
	["议案", "bill"],
	["制度", "regulation"],
	["总结", "summary"],
	["桌签", "table_sign"]
];
function listTypes() {
	return DOCUMENT_TYPES.map((item) => ({
		...item,
		enabled: true
	}));
}
// dsh/layout-config.js
/** 编排配置 → 预览/导出模型（浏览器与 Node 共用，无 Node 专有依赖）。 */
const CHROME_ROLES = [
	"header_org",
	"header_number",
	"header_signer",
	"red_line",
	"footer_line",
	"cc",
	"footer_info"
];
function chineseToday$1() {
	const now = /* @__PURE__ */ new Date();
	return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
}
function standardPage$2() {
	return {
		widthMm: 210,
		heightMm: 297,
		top: 37,
		bottom: 35,
		left: 28,
		right: 26
	};
}
function textNonEmpty(paragraph) {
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
			if (!firstBodySeen && textNonEmpty(item)) {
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
		page: standardPage$2()
	});
	let paragraphs = [...next.paragraphs ?? []];
	const header = layout.header || {};
	const footer = layout.footerNote || {};
	const margins = layout.margins || {};
	paragraphs = paragraphs.filter((item) => !CHROME_ROLES.includes(item.role));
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
		const printDate = String(footer.printDate || chineseToday$1()).trim();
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
		...next.page || standardPage$2(),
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
		page: standardPage$1(),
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
// dsh/rules.js
const CHECK_ALIAS = {
	"page-size": [
		"CHK-C018",
		"CHK-C042",
		"CHK-C001",
		"CHK-C011",
		"CHK-C002",
		"CHK-C003"
	],
	"page-margin": [
		"CHK-C001",
		"CHK-C011",
		"CHK-C002",
		"CHK-C003"
	],
	"body-font": ["CHK-C004"],
	"body-size": ["CHK-C005"],
	"title-font": ["CHK-C007"],
	"title-align": ["CHK-C021"],
	"title-size": ["CHK-C008"],
	"heading1-font": ["CHK-C009"],
	"heading2-font": ["CHK-C010"],
	"heading1-size": ["CHK-C014"],
	"heading2-size": ["CHK-C015"],
	"heading3-font": ["CHK-C019"],
	"heading4-font": ["CHK-C041"],
	"heading4": ["CHK-C041"],
	"CHK-Q001": ["CHK-R001"],
	"CHK-R001": ["CHK-RPT001"],
	"CHK-Y001": ["CHK-RP002"],
	"CHK-L001": ["CHK-L002"]
};
const MARGIN_IDS = /* @__PURE__ */ new Set([
	"CHK-C001",
	"CHK-C002",
	"CHK-C003",
	"CHK-C011"
]);
const PAGE_SIZE_IDS = /* @__PURE__ */ new Set(["CHK-C018", "CHK-C042"]);
function detectType(filename) {
	const name = String(filename ?? "");
	return TYPE_ALIASES.find(([word]) => name.includes(word))?.[1] ?? "notice";
}
function parseRules(text) {
	const rules = parse(String(text ?? ""), { uniqueKeys: true });
	if (rules == null) return {};
	if (typeof rules !== "object" || Array.isArray(rules)) throw new Error("规则文件根节点必须为对象");
	return rules;
}
function mergeRules(common, specific) {
	return {
		...common,
		...specific,
		common: deepMerge(common.common ?? {}, specific.common ?? {}),
		layout: deepMerge(common.layout ?? {}, specific.layout ?? {}),
		structure: specific.structure?.length ? specific.structure : common.structure ?? [],
		check_rules: dedupeByField([...common.check_rules ?? [], ...specific.check_rules ?? []]),
		fix_rules: [...common.fix_rules ?? [], ...specific.fix_rules ?? []]
	};
}
function dedupeByField(rules) {
	const byField = /* @__PURE__ */ new Map();
	const rest = [];
	for (const rule of rules) {
		const field = rule?.field;
		if (!field) {
			rest.push(rule);
			continue;
		}
		byField.set(field, rule);
	}
	return [...byField.values(), ...rest];
}
function collapseBlankParagraphs(paragraphs) {
	const next = [];
	let index = 0;
	while (index < paragraphs.length) {
		if (String(paragraphs[index].text ?? "").trim()) {
			next.push(paragraphs[index]);
			index += 1;
			continue;
		}
		let end = index;
		while (end < paragraphs.length && !String(paragraphs[end].text ?? "").trim()) end += 1;
		if (end - index > 1) next.push(paragraphs[index]);
		index = end;
	}
	return next;
}
const PUNCT_MAP = {
	",": "，",
	":": "：",
	";": "；",
	"?": "？",
	"!": "！",
	"(": "（",
	")": "）",
	"[": "【",
	"]": "】"
};
function normalizePunctuation(text) {
	let result = "";
	for (let index = 0; index < text.length; index += 1) {
		const char = text[index];
		const mapped = PUNCT_MAP[char];
		if (!mapped) {
			result += char;
			continue;
		}
		if ("()[]".includes(char)) {
			result += mapped;
			continue;
		}
		const prev = text[index - 1] ?? "";
		const next = text[index + 1] ?? "";
		const ascii = (value) => value !== "" && value.charCodeAt(0) < 128 && value.trim() !== "";
		result += ascii(prev) && ascii(next) ? char : mapped;
	}
	return result.replace(/([\u4e00-\u9fff])\.(?=[^\d]|$)/g, "$1。").replace(/([，。；：！？）】])\s{2,}/g, "$1").replace(/\s+([，。；：！？])/g, "$1");
}
function normalizeHeadings(model) {
	for (const paragraph of model.paragraphs ?? []) {
		const text = String(paragraph.text ?? "").trim();
		if (!text) continue;
		let next = text;
		if (paragraph.role === "heading1") {
			const match = text.match(/^(\d+)[、，](.+)/);
			const cn = match ? arabicToChinese(Number(match[1])) : "";
			if (cn) next = `${cn}、${match[2]}`;
		} else if (paragraph.role === "heading2") {
			const match = text.match(/^\(([一二三四五六七八九十]+)\)(.*)/);
			if (match) next = `（${match[1]}）${match[2]}`;
		} else if (paragraph.role === "heading3") {
			const match = text.match(/^(\d+)[．。](.+)/);
			if (match) next = `${match[1]}.${match[2]}`;
		} else if (paragraph.role === "heading4") {
			const match = text.match(/^\((\d+)\)(.*)/);
			if (match) next = `（${match[1]}）${match[2]}`;
		}
		if (next !== text) paragraph.text = next;
	}
}
function arabicToChinese(number) {
	if (number < 1 || number > 99) return "";
	const digits = "零一二三四五六七八九十";
	if (number <= 10) return digits[number];
	if (number < 20) return number % 10 ? `十${digits[number % 10]}` : "十";
	const tens = Math.floor(number / 10);
	const ones = number % 10;
	return `${digits[tens]}十${ones ? digits[ones] : ""}`;
}
function stripMarkdownMarks(text) {
	return text.replace(/^#{1,6}\s+/, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/__([^_]+)__/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/<br\s*\/?>/gi, "");
}
function roleNameOf(target) {
	return {
		doc_title: "title",
		heading_1: "heading1",
		heading_2: "heading2",
		heading_3: "heading3",
		heading_4: "heading4"
	}[target] || target;
}
function deepMerge(base, extra) {
	const out = { ...base };
	for (const [key, value] of Object.entries(extra)) if (value && typeof value === "object" && !Array.isArray(value) && base[key] && typeof base[key] === "object") out[key] = {
		...base[key],
		...value
	};
	else out[key] = value;
	return out;
}
function checkModel(model, rules) {
	const issues = [];
	for (const rule of rules.check_rules ?? []) if (rule?.id) checkRule(model, rule, issues);
	const roles = new Set((model.paragraphs ?? []).map((item) => item.role));
	for (const role of rules.structure ?? []) if (!roles.has(role)) issues.push(issue(`missing-${role}`, "P1", "结构", `structure.${role}`, `缺少${roleName(role)}`, `补充${roleName(role)}`, `文种应包含${roleName(role)}`, "7.3"));
	issues.push(...checkSemantic(model));
	markFixable(issues, rules);
	return issues;
}
function checkRule(model, rule, issues) {
	const field = String(rule.field || "");
	if (field === "ending.check") {
		const text = endingParagraph(model.paragraphs)?.text ?? "";
		const pattern = rule.pattern ? new RegExp(rule.pattern) : /特此通知|特此报告|请批复|此复|为荷|特此通报|特此通告|特此公告/;
		if (text && !pattern.test(text)) issues.push(issue(rule.id, rule.severity || "P2", rule.name || rule.id, field, text.slice(0, 40), rule.expected || "补充规范结语", rule.message || "结语不规范", rule.standard_ref || ""));
		return;
	}
	if (field === "salutation.check") {
		const recipient = (model.paragraphs ?? []).find((item) => item.role === "recipient" && String(item.text || "").trim());
		const text = String(recipient?.text ?? "").replace(/[：:]\s*$/, "").trim();
		if (!text) return;
		if (text.length < 3 || !ORG_SUFFIX_RE.test(text)) issues.push(issue(rule.id, rule.severity || "P1", rule.name || rule.id, field, text.slice(0, 40), rule.expected || "使用机关全称或规范化简称", rule.message || "称谓不规范", rule.standard_ref || ""));
		return;
	}
	if (field === "header.recipient") {
		const text = (model.paragraphs ?? []).filter((item) => item.role === "recipient").map((item) => item.text).join("、");
		if (text.split(/[、，,；;]/).map((item) => item.replace(/[：:]\s*$/, "").trim()).filter(Boolean).length > 1) issues.push(issue(rule.id, rule.severity || "P1", rule.name || rule.id, field, text.slice(0, 40), rule.expected || "主送一个上级机关", rule.message || "请示一般只写一个主送机关", rule.standard_ref || ""));
		return;
	}
	const [scope, prop] = field.split(".");
	if (!scope || !prop) return;
	if (scope === "page") {
		const page = model.page ?? {};
		const actual = page[prop === "width" ? "widthMm" : prop === "height" ? "heightMm" : prop];
		if (actual == null) return;
		if (!sameValue(actual, rule.expected, prop)) issues.push(issue(rule.id, rule.severity || "P1", rule.name || rule.id, field, pageLabel(page), String(rule.expected), rule.message || "", rule.standard_ref || "", null, "document"));
		return;
	}
	if (scope === "pageNumber") {
		const pageNumber = model.page?.pageNumber;
		if (!pageNumber) {
			issues.push(issue(rule.id, rule.severity || "P1", rule.name || rule.id, field, "缺少页码", rule.expected || "补充页码", rule.message || "文档缺少页码", rule.standard_ref || "", null, "page-number"));
			return;
		}
		const actual = pageNumber[prop];
		if (actual == null) return;
		if (!sameValue(actual, rule.expected, prop)) issues.push(issue(rule.id, rule.severity || "P1", rule.name || rule.id, field, String(actual), String(rule.expected), rule.message || "", rule.standard_ref || "", null, "page-number"));
		return;
	}
	(model.paragraphs ?? []).forEach((paragraph, index) => {
		if (paragraph.role !== scope) return;
		if (prop === "bold") {
			const actual = paragraph.bold === true;
			const expected = rule.expected === true || rule.expected === "true";
			if (actual !== expected) issues.push(issue(rule.id, rule.severity || "P1", rule.name || rule.id, field, paragraph.text, expected ? "标题加粗" : "取消加粗", rule.message || "", rule.standard_ref || "", paragraph, `paragraph:${index}`));
			return;
		}
		const actual = readProp(paragraph, prop);
		if (actual == null || actual === "") return;
		if (!sameValue(actual, rule.expected, prop)) issues.push(issue(rule.id, rule.severity || "P1", rule.name || rule.id, field, paragraph.text, `改为 ${describeExpected(prop, rule.expected)}`, rule.message || "", rule.standard_ref || "", paragraph, `paragraph:${index}`));
	});
}
function readProp(paragraph, prop) {
	if (prop === "font") return paragraph.font;
	if (prop === "size") return paragraph.size;
	if (prop === "align") return paragraph.align;
	if (prop === "line") return paragraph.line;
	if (prop === "indent") return paragraph.firstLineIndent;
	if (prop === "bold") return paragraph.bold;
}
const ORG_SUFFIX_RE = /(委员会|人民政府|办公室|中心|集团|公司|局|厅|部|委|办|院|会|署|府|司|处|科)$/;
function measure(value) {
	const number = Number(String(value ?? "").replace(/pt|mm|em/gi, "").trim());
	return Number.isFinite(number) ? number : NaN;
}
function sameValue(actual, expected, prop) {
	if (prop === "font") return sameFont(actual, expected);
	if (prop === "line") return Math.abs(measure(actual) - measure(expected)) <= 1;
	if (prop === "bold") return Boolean(actual) === (expected === true || expected === "true");
	if (prop === "size" || prop === "indent" || prop === "top" || prop === "bottom" || prop === "left" || prop === "right" || prop === "width" || prop === "height") return Math.abs(measure(actual) - measure(expected)) <= (prop === "size" ? .1 : .6);
	return String(actual) === String(expected);
}
function sameFont(actual, expected) {
	const norm = (value) => String(value ?? "").replace(/_GB2312/g, "").replace(/\s/g, "").toLowerCase();
	return norm(actual) === norm(expected);
}
const SIZE_NAMES = [
	[42, "初号"],
	[36, "小初"],
	[26, "一号"],
	[24, "小一"],
	[22, "二号"],
	[18, "小二"],
	[16, "三号"],
	[15, "小三"],
	[14, "四号"],
	[12, "小四"],
	[10.5, "五号"],
	[9, "小五"]
];
const ALIGN_NAMES = {
	justify: "两端对齐",
	both: "两端对齐",
	left: "左对齐",
	center: "居中",
	right: "右对齐"
};
function describeExpected(prop, expected) {
	if (prop === "align") return ALIGN_NAMES[String(expected)] || String(expected);
	if (prop === "font") return String(expected);
	if (prop === "indent") {
		const text = formatMeasure(expected);
		return text == null ? String(expected) : `${text} 字符`;
	}
	if (prop === "size") {
		const n = measure(expected);
		const text = formatMeasure(expected);
		if (text == null) return String(expected);
		const named = SIZE_NAMES.find(([size]) => Math.abs(size - n) <= .1);
		return named ? `${text} 磅（${named[1]}）` : `${text} 磅`;
	}
	return String(expected);
}
function formatMeasure(value) {
	const n = measure(value);
	if (!Number.isFinite(n)) return null;
	return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));
}
function endingParagraph(paragraphs) {
	return [...paragraphs ?? []].reverse().find((item) => {
		if (item.role !== "body") return false;
		const text = String(item.text || "").trim();
		return text && !isTableCaption(text);
	});
}
function isTableCaption(text) {
	const value = String(text).trim().replace(/[。．.]$/, "");
	return /统计表/.test(value) || /(?:表|名单)$/.test(value);
}
function markFixable(issues, rules) {
	const cache = /* @__PURE__ */ new Map();
	for (const item of issues) {
		const id = item.rule_id || item.id;
		if (!cache.has(id)) cache.set(id, ruleIsFixable(id, rules));
		item.fixable = cache.get(id);
	}
}
function ruleIsFixable(id, rules) {
	if (!id) return false;
	const allow = expandSelection([id]);
	return (rules?.fix_rules ?? []).some((fix) => shouldApply(fix, allow));
}
function summarizeFix(beforeIssues, afterIssues, requestedIds) {
	const before = new Set((beforeIssues ?? []).map(issueKey));
	const after = new Set((afterIssues ?? []).map(issueKey));
	const asked = requestedIds == null ? [...before] : [...new Set(requestedIds.map((id) => String(id ?? "")).filter(Boolean))];
	return {
		cleared: asked.filter((id) => before.has(id) && !after.has(id)),
		unfixed: asked.filter((id) => after.has(id)),
		remaining: (afterIssues ?? []).length
	};
}
function issueKey(item) {
	return String(item?.rule_id || item?.id || "");
}
function applyFixes(model, rules, selected = null) {
	const allow = expandSelection(selected);
	const next = structuredClone(model);
	next.meta = {
		...next.meta ?? {},
		type: next.type || next.meta?.type
	};
	const common = rules.common ?? {};
	for (const fix of rules.fix_rules ?? []) {
		if (!shouldApply(fix, allow)) continue;
		applyOne(next, fix, common);
	}
	return next;
}
function expandSelection(selected) {
	if (!selected) return null;
	const allow = /* @__PURE__ */ new Set();
	for (const id of selected) {
		allow.add(id);
		for (const mapped of CHECK_ALIAS[id] ?? []) allow.add(mapped);
	}
	return allow;
}
function shouldApply(fix, allow) {
	if (!allow) return fix.action !== "heading4";
	if (allow.has(fix.id)) return true;
	if (fix.action === "set_page_margins") return [...MARGIN_IDS].some((id) => allow.has(id));
	if (fix.action === "set_page_size") return [...PAGE_SIZE_IDS].some((id) => allow.has(id));
	if (fix.action === "heading4") return allow.has("CHK-C041") || allow.has("heading4");
	if (fix.action === "page") return allow.has("page-size") || allow.has("page-margin") || [...MARGIN_IDS, ...PAGE_SIZE_IDS].some((id) => allow.has(id));
	if (fix.action === "body") return allow.has("body-font") || allow.has("body-size") || allow.has("CHK-C004") || allow.has("CHK-C005");
	if (fix.action === "title") return allow.has("title-font") || allow.has("title-align") || allow.has("title-size");
	if (String(fix.action || "").startsWith("heading") && !fix.ref_check) return allow.has(`${fix.action}-font`) || allow.has(`${fix.action}-size`) || allow.has(fix.action);
	return Boolean(fix.ref_check) && allow.has(fix.ref_check);
}
function applyOne(model, fix, common) {
	const page = common.page ?? {};
	if (fix.action === "set_page_size" || fix.action === "page") {
		model.page = {
			...model.page ?? {},
			widthMm: page.width_mm ?? 210,
			heightMm: page.height_mm ?? 297,
			...fix.action === "page" ? {
				top: page.margin_top_mm,
				bottom: page.margin_bottom_mm,
				left: page.margin_left_mm,
				right: page.margin_right_mm
			} : {}
		};
		if (fix.action === "page") return;
	}
	if (fix.action === "set_page_margins") {
		model.page = {
			...model.page ?? {},
			top: page.margin_top_mm,
			bottom: page.margin_bottom_mm,
			left: page.margin_left_mm,
			right: page.margin_right_mm
		};
		return;
	}
	if (fix.action === "set_page_number") {
		model.page = {
			...model.page ?? {},
			pageNumber: {
				...model.page?.pageNumber ?? {},
				font: "宋体",
				size: 14,
				align: "center",
				show: true
			}
		};
		return;
	}
	if (fix.action === "remove_extra_spaces") {
		for (const paragraph of model.paragraphs ?? []) paragraph.text = String(paragraph.text ?? "").replace(/ {2,}/g, " ");
		return;
	}
	if (fix.action === "remove_extra_blank_lines") {
		model.paragraphs = collapseBlankParagraphs(model.paragraphs ?? []);
		return;
	}
	if (fix.action === "normalize_punctuation") {
		for (const paragraph of model.paragraphs ?? []) paragraph.text = normalizePunctuation(String(paragraph.text ?? ""));
		return;
	}
	if (fix.action === "normalize_headings") {
		normalizeHeadings(model);
		return;
	}
	if (fix.action === "convert_markdown" || fix.action === "strip_markdown") {
		model.paragraphs = (model.paragraphs ?? []).flatMap((paragraph) => {
			const text = stripMarkdownMarks(String(paragraph.text ?? ""));
			if (/^[-*_]{3,}$/.test(text.trim())) return [];
			return [{
				...paragraph,
				text
			}];
		});
		return;
	}
	const legacy = fix.action === "title" || fix.action === "body" || /^heading[1-4]$/.test(fix.action || "");
	const role = fix.action === "heading4" ? "heading4" : legacy ? fix.action : roleNameOf(fix.target);
	const spec = common[role] ?? common.heading ?? {};
	for (const paragraph of model.paragraphs ?? []) {
		if (paragraph.role !== role) continue;
		if (fix.action === "set_font" || fix.action === "heading4") paragraph.font = fix.value || spec.font || "仿宋_GB2312";
		if (fix.action === "set_size") paragraph.size = Number(String(fix.value).replace(/pt$/, ""));
		if (fix.action === "set_alignment") paragraph.align = fix.value;
		if (fix.action === "set_line_spacing") paragraph.line = Number(String(fix.value).replace(/pt$/, ""));
		if (fix.action === "set_indent") paragraph.firstLineIndent = Number(String(fix.value).replace(/em$/, ""));
		if (fix.action === "set_bold") paragraph.bold = fix.value === true || fix.value === "true";
		if (legacy && fix.action !== "heading4") {
			if (spec.font) paragraph.font = spec.font;
			if (spec.size_pt) paragraph.size = spec.size_pt;
			if (spec.align) paragraph.align = spec.align;
			if (spec.line_pt) paragraph.line = spec.line_pt;
			if (spec.first_indent_chars != null) paragraph.firstLineIndent = spec.first_indent_chars;
		}
	}
}
/** 按规则注入版头/红线/版记；已有版头或版记时不重复注入。 */
function applyFormalChrome(model, rules = {}) {
	const layout = rules.layout?.formal ?? {};
	if (layout.enabled === false) return model;
	const paragraphs = [...model.paragraphs ?? []];
	const roles = new Set(paragraphs.map((item) => item.role));
	if (!roles.has("header_org") && !roles.has("red_line")) {
		const header = [];
		const org = String(layout.issuing_org ?? "××××××文件").trim();
		if (org) header.push({
			role: "header_org",
			text: org,
			font: "方正小标宋简体",
			size: 30,
			align: "center",
			color: "#E00000"
		});
		const number = String(layout.document_number ?? "").trim();
		if (number) header.push({
			role: "header_number",
			text: number,
			font: "仿宋_GB2312",
			size: 16,
			align: "center"
		});
		header.push({
			role: "red_line",
			text: "",
			font: "仿宋_GB2312",
			size: 16,
			align: "center"
		});
		paragraphs.unshift(...header);
	}
	if (!roles.has("footer_line") && !roles.has("footer_info")) {
		const footer = [{
			role: "footer_line",
			text: "",
			font: "仿宋_GB2312",
			size: 14,
			align: "center"
		}];
		const cc = String(layout.cc ?? "").trim();
		if (cc) footer.push({
			role: "cc",
			text: cc.startsWith("抄送") ? cc : `抄送：${cc}`,
			font: "仿宋_GB2312",
			size: 14,
			align: "left"
		});
		const printer = String(layout.printer ?? "").trim();
		const printDate = String(layout.print_date ?? chineseToday()).trim();
		if (printer || printDate) footer.push({
			role: "footer_info",
			text: `${printer}${printer && printDate ? "　" : ""}${printDate}印发`,
			font: "仿宋_GB2312",
			size: 14,
			align: "right"
		});
		paragraphs.push(...footer);
	}
	return {
		...model,
		paragraphs,
		meta: {
			...model.meta ?? {},
			layoutProfile: model.meta?.layoutProfile || "formal",
			chrome: true
		}
	};
}
function chineseToday() {
	const now = /* @__PURE__ */ new Date();
	return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
}
/** 按官方样式模板 sample 生成预览模型；无 sample 时回退到通用示例。 */
function sampleModel(type, name, styleTemplate = null) {
	const sample = styleTemplate?.sample;
	if (sample && (sample.title || sample.paragraphs && sample.paragraphs.length)) return {
		type,
		page: pageFromStyle(styleTemplate),
		paragraphs: paragraphsFromSample(sample, styleTemplate.styles || {}, type),
		tables: [],
		meta: {
			type,
			layoutProfile: type === "table_sign" ? "table_sign" : "formal",
			templateName: styleTemplate.name || name
		}
	};
	const title = name || "示例公文";
	return {
		type,
		page: standardPage(),
		paragraphs: [
			{
				role: "title",
				text: title,
				font: "方正小标宋简体",
				size: 22,
				align: "center"
			},
			{
				role: "recipient",
				text: "各有关单位：",
				font: "仿宋_GB2312",
				size: 16,
				align: "left"
			},
			{
				role: "body",
				text: "现将有关事项通知如下。",
				font: "仿宋_GB2312",
				size: 16,
				align: "justify",
				line: 28,
				firstLineIndent: 2
			},
			{
				role: "body",
				text: "特此通知。",
				font: "仿宋_GB2312",
				size: 16,
				align: "justify",
				line: 28,
				firstLineIndent: 2
			},
			{
				role: "signature",
				text: "发文机关名称",
				font: "仿宋_GB2312",
				size: 16,
				align: "right"
			},
			{
				role: "date",
				text: "2026年11月25日",
				font: "仿宋_GB2312",
				size: 16,
				align: "right"
			}
		],
		tables: [],
		meta: {
			type,
			layoutProfile: "formal"
		}
	};
}
function isSampleRecipient(text) {
	if (!/[:：]$/.test(text)) return false;
	if (/[，,；;。！？]/.test(text)) return false;
	if (text.length > 36) return false;
	if (/^(时间|地点|主持人|出席|缺席|记录)/.test(text)) return false;
	if (/^[一二三四五六七八九十\d]/.test(text)) return false;
	return true;
}
function pageFromStyle(styleTemplate) {
	const margins = styleTemplate?.page?.margins || {};
	return {
		widthMm: 210,
		heightMm: 297,
		top: parseMarginMm(margins.top, 37),
		bottom: parseMarginMm(margins.bottom, 35),
		left: parseMarginMm(margins.left, 28),
		right: parseMarginMm(margins.right, 26)
	};
}
function parsePt(value, fallback = 16) {
	if (value == null || value === "") return fallback;
	const n = Number(String(value).replace(/pt/i, "").trim());
	return Number.isFinite(n) ? n : fallback;
}
function parseMarginMm(value, fallback) {
	if (value == null || value === "") return fallback;
	const text = String(value).trim();
	const n = Number(text.replace(/cm|mm/i, "").trim());
	if (!Number.isFinite(n)) return fallback;
	return /cm/i.test(text) ? n * 10 : n;
}
function styleFields(def = {}, defaults = {}) {
	const fields = {
		font: def.font_east_asia || defaults.font || "仿宋_GB2312",
		size: parsePt(def.size, defaults.size ?? 16),
		align: def.alignment || defaults.align || "left"
	};
	if (def.bold ?? defaults.bold) fields.bold = true;
	const line = def.line_spacing != null ? parsePt(def.line_spacing, defaults.line ?? 28) : defaults.line;
	if (line != null) fields.line = line;
	if (def.first_line_indent != null) {
		const raw = String(def.first_line_indent);
		fields.firstLineIndent = /em/i.test(raw) ? Number(raw.replace(/em/i, "").trim()) || defaults.firstLineIndent || 2 : defaults.firstLineIndent;
	} else if (defaults.firstLineIndent != null) fields.firstLineIndent = defaults.firstLineIndent;
	return fields;
}
function paragraphsFromSample(sample, styles, type) {
	const titleStyle = styleFields(styles.title, {
		font: "方正小标宋简体",
		size: 22,
		align: "center"
	});
	const bodyStyle = styleFields(styles.body, {
		font: type === "table_sign" ? "方正小标宋简体" : "仿宋_GB2312",
		size: type === "table_sign" ? 50 : 16,
		align: type === "table_sign" ? "center" : "justify",
		line: type === "table_sign" ? void 0 : 28,
		firstLineIndent: type === "table_sign" ? void 0 : 2,
		bold: type === "table_sign"
	});
	const subtitleStyle = styleFields(styles.subtitle, {
		font: "黑体",
		size: 16,
		align: "left",
		bold: true,
		line: 28
	});
	const sigStyle = styleFields(styles.signature, {
		font: "仿宋_GB2312",
		size: 16,
		align: "right"
	});
	const trimmed = (sample.paragraphs || []).map((item) => String(item ?? "")).map((item) => item.trim());
	const paragraphs = [];
	if (sample.title) paragraphs.push({
		role: "title",
		text: String(sample.title),
		font: titleStyle.font,
		size: titleStyle.size,
		align: titleStyle.align || "center",
		...titleStyle.bold ? { bold: true } : {}
	});
	if (type === "table_sign") {
		for (const text of trimmed) {
			if (!text) continue;
			paragraphs.push({
				role: "body",
				text,
				font: bodyStyle.font,
				size: bodyStyle.size,
				align: "center",
				bold: true
			});
		}
		return paragraphs;
	}
	let dateIdx = -1;
	let sigIdx = -1;
	for (let i = trimmed.length - 1; i >= 0; i -= 1) {
		if (!trimmed[i]) continue;
		if (dateIdx < 0 && /年.+月.+日/.test(trimmed[i])) {
			dateIdx = i;
			continue;
		}
		if (dateIdx >= 0 && sigIdx < 0) {
			sigIdx = i;
			break;
		}
		if (sigIdx < 0 && /^（单位名称）$/.test(trimmed[i])) {
			sigIdx = i;
			break;
		}
	}
	for (let i = 0; i < trimmed.length; i += 1) {
		const text = trimmed[i];
		if (!text) continue;
		if (i === dateIdx) {
			paragraphs.push({
				role: "date",
				text,
				font: sigStyle.font,
				size: sigStyle.size,
				align: "right"
			});
			continue;
		}
		if (i === sigIdx) {
			paragraphs.push({
				role: "signature",
				text,
				font: sigStyle.font,
				size: sigStyle.size,
				align: "right"
			});
			continue;
		}
		const inferred = inferRole(text);
		if (String(inferred.role || "").startsWith("heading")) {
			const level = inferred.level || Number(String(inferred.role).slice(-1)) || 1;
			const font = level === 1 ? subtitleStyle.font || "黑体" : level === 2 ? "楷体_GB2312" : "仿宋_GB2312";
			paragraphs.push({
				role: `heading${level}`,
				headingLevel: level,
				text,
				font,
				size: 16,
				align: "left",
				...level === 1 || level === 3 ? { bold: true } : {},
				...subtitleStyle.line != null ? { line: subtitleStyle.line } : {}
			});
			continue;
		}
		if (isSampleRecipient(text)) {
			paragraphs.push({
				role: "recipient",
				text,
				font: bodyStyle.font,
				size: bodyStyle.size,
				align: "left"
			});
			continue;
		}
		const isMeta = /^(时间|地点|主持人|出席人员|缺席人员|记录人)[:：]/.test(text);
		paragraphs.push({
			role: "body",
			text,
			font: bodyStyle.font,
			size: bodyStyle.size,
			align: isMeta ? "left" : bodyStyle.align || "justify",
			...bodyStyle.line != null ? { line: bodyStyle.line } : {},
			...!isMeta && bodyStyle.firstLineIndent != null ? { firstLineIndent: bodyStyle.firstLineIndent } : {}
		});
	}
	return paragraphs;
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
function issue(id, severity, name, field, original, fix, message, standardRef = "", paragraph = null, location = "") {
	return {
		id,
		rule_id: id,
		severity,
		check_type: "format",
		name,
		field,
		location: location || "document",
		original: String(original ?? "").slice(0, 120),
		fix,
		suggestion: fix,
		reason: message || fix,
		message: message || fix,
		standard_ref: resolveStandardRef(id, standardRef),
		selected: true
	};
}
function pageLabel(page) {
	return `${page.widthMm || "?"}×${page.heightMm || "?"}mm`;
}
function roleName(role) {
	return {
		title: "标题",
		recipient: "主送机关",
		body: "正文",
		signature: "署名",
		date: "成文日期",
		heading: "层次标题",
		heading1: "一级标题",
		heading2: "二级标题",
		heading3: "三级标题",
		heading4: "四级标题",
		documentNumber: "发文字号",
		attachment: "附件说明",
		issuer: "签发人",
		colophon: "版记",
		cc: "抄送",
		header_org: "发文机关标志",
		header_number: "发文字号",
		header_signer: "签发人",
		red_line: "红色分隔线",
		footer_line: "版记分隔线",
		footer_info: "印发信息"
	}[role] ?? role;
}
// dsh/dark-bid.js
/** 暗标/敏感信息扫描：身份证、手机、邮箱、银行卡 */
const MOBILE_RE = /(?<!\d)1[3-9]\d{9}(?!\d)/g;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const BANK_RE = /(?<!\d)(?:\d[ -]*?){16,19}(?!\d)/g;
const ID_RE = /(?<!\d)[1-9]\d{5}(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}[\dXx](?!\d)/g;
function scanDarkBid(model) {
	const hits = [];
	const paragraphs = model?.paragraphs ?? [];
	for (let paragraphIndex = 0; paragraphIndex < paragraphs.length; paragraphIndex++) {
		const text = String(paragraphs[paragraphIndex]?.text ?? "");
		if (!text) continue;
		for (const match of text.matchAll(ID_RE)) {
			if (!validId18(match[0])) continue;
			hits.push(hit("id", match[0], maskKeepEnds(match[0], 4, 4), paragraphIndex, text));
		}
		for (const match of text.matchAll(MOBILE_RE)) hits.push(hit("mobile", match[0], maskKeepEnds(match[0], 3, 4), paragraphIndex, text));
		for (const match of text.matchAll(EMAIL_RE)) hits.push(hit("email", match[0], maskEmail(match[0]), paragraphIndex, text));
		for (const match of text.matchAll(BANK_RE)) {
			const digits = match[0].replace(/\D/g, "");
			if (digits.length < 16 || digits.length > 19) continue;
			if (/^1[3-9]\d{9}$/.test(digits)) continue;
			hits.push(hit("bank", match[0], maskKeepEnds(digits, 4, 4), paragraphIndex, text));
		}
	}
	return hits;
}
function redactDarkBid(model, selected = null) {
	const allow = selected ? new Set(selected.map(String)) : null;
	const next = structuredClone(model);
	const hits = scanDarkBid(next);
	for (const item of hits) {
		const key = `${item.type}:${item.excerpt}:${item.paragraphIndex}`;
		if (allow && !allow.has(key) && !allow.has(item.excerpt)) continue;
		const paragraph = next.paragraphs[item.paragraphIndex];
		if (!paragraph) continue;
		paragraph.text = paragraph.text.split(item.excerpt).join(item.mask);
	}
	return {
		model: next,
		hits
	};
}
function hit(type, excerpt, mask, paragraphIndex, text) {
	const start = Math.max(0, text.indexOf(excerpt) - 8);
	return {
		type,
		excerpt,
		mask,
		paragraphIndex,
		context: text.slice(start, start + excerpt.length + 16)
	};
}
function maskKeepEnds(value, head, tail) {
	const text = String(value).replace(/\s/g, "");
	if (text.length <= head + tail) return "*".repeat(text.length);
	return text.slice(0, head) + "*".repeat(text.length - head - tail) + text.slice(-tail);
}
function maskEmail(value) {
	const [user, domain] = String(value).split("@");
	if (!domain) return "***";
	return `${user.length <= 2 ? "*".repeat(user.length) : `${user[0]}***${user.slice(-1)}`}@${domain}`;
}
/** GB 11643 校验位 */
function validId18(value) {
	const id = String(value).toUpperCase();
	if (!/^\d{17}[\dX]$/.test(id)) return false;
	const weights = [
		7,
		9,
		10,
		5,
		8,
		4,
		2,
		1,
		6,
		3,
		7,
		9,
		10,
		5,
		8,
		4,
		2
	];
	const codes = "10X98765432";
	let sum = 0;
	for (let i = 0; i < 17; i++) sum += Number(id[i]) * weights[i];
	return codes[sum % 11] === id[17];
}
// dsh/format-extract.js
/** 从 DocumentModel 提取版式，生成可保存的规则 YAML 草稿 */
function extractFormat(model, options = {}) {
	const paragraphs = model?.paragraphs ?? [];
	const title = paragraphs.find((item) => item.role === "title") ?? paragraphs[0];
	const body = paragraphs.find((item) => item.role === "body") ?? paragraphs.find((item) => item.role !== "title");
	const signature = paragraphs.find((item) => item.role === "signature");
	const date = paragraphs.find((item) => item.role === "date");
	const page = model?.page ?? {};
	const name = String(options.name ?? "导入模板").trim() || "导入模板";
	const id = safeId$1(options.id || name);
	const common = {
		page: {
			width_mm: page.widthMm || 210,
			height_mm: page.heightMm || 297,
			margin_top_mm: page.top || 37,
			margin_bottom_mm: page.bottom || 35,
			margin_left_mm: page.left || 28,
			margin_right_mm: page.right || 26
		},
		title: {
			font: title?.font || "方正小标宋简体",
			size_pt: title?.size || 22,
			align: title?.align || "center"
		},
		body: {
			font: body?.font || "仿宋",
			size_pt: body?.size || 16,
			line_pt: body?.line || 28,
			first_indent_chars: 2
		}
	};
	const structure = uniqueRoles(paragraphs);
	const check_rules = [{
		id: "title-font",
		name: "标题字体",
		severity: "P0",
		field: "title.font",
		expected: common.title.font,
		message: `标题使用${common.title.font}`
	}, {
		id: "body-font",
		name: "正文字体",
		severity: "P0",
		field: "body.font",
		expected: common.body.font,
		message: `正文使用${common.body.font}`
	}];
	const fix_rules = [
		{
			id: "fix-page",
			action: "page"
		},
		{
			id: "fix-title",
			action: "title"
		},
		{
			id: "fix-body",
			action: "body"
		}
	];
	const yamlObject = {
		name,
		title_prefix: name,
		document_type: id,
		structure,
		common,
		check_rules,
		fix_rules
	};
	const yaml = toYaml(yamlObject);
	const sections = {
		title: title ? sectionDetail(title) : null,
		body: body ? sectionDetail(body) : null,
		signature: signature ? sectionDetail(signature) : null,
		date: date ? sectionDetail(date) : null,
		page_setup: {
			font: "-",
			size: "-",
			align: "-",
			first_line_indent: "-",
			line_spacing: "-",
			bold: false,
			width_mm: common.page.width_mm,
			height_mm: common.page.height_mm,
			margin_top_mm: common.page.margin_top_mm,
			margin_bottom_mm: common.page.margin_bottom_mm,
			margin_left_mm: common.page.margin_left_mm,
			margin_right_mm: common.page.margin_right_mm
		}
	};
	const format_info = {
		title: {
			label: "公文标题",
			count: paragraphs.filter((item) => item.role === "title").length,
			format: `${common.title.font} / ${common.title.size_pt}pt / ${common.title.align}`
		},
		body: {
			label: "正文",
			count: paragraphs.filter((item) => item.role === "body").length,
			format: `${common.body.font} / ${common.body.size_pt}pt / 行距 ${common.body.line_pt}pt`
		},
		page_setup: {
			label: "页面设置",
			count: 0,
			format: `上下 ${common.page.margin_top_mm}/${common.page.margin_bottom_mm}mm · 左右 ${common.page.margin_left_mm}/${common.page.margin_right_mm}mm`
		}
	};
	if (signature) format_info.signature = {
		label: "落款",
		count: 1,
		format: `${signature.font || "-"} / ${signature.size || "-"}pt`
	};
	return {
		success: true,
		id,
		name,
		template_name: name,
		document_type: id,
		description: String(options.description ?? `从文档提取的${name}格式`),
		category: "自定义",
		structure,
		common,
		format_info,
		sections,
		page_setup: common.page,
		check_rules_count: check_rules.length,
		fix_rules_count: fix_rules.length,
		yaml_preview: yaml,
		yaml_content: yamlObject,
		rules: yaml
	};
}
function sectionDetail(para) {
	return {
		font: para.font || "-",
		size: para.size || "-",
		align: para.align || "-",
		first_line_indent: para.firstIndent ?? para.first_line_indent ?? "-",
		line_spacing: para.line || "-",
		bold: Boolean(para.bold)
	};
}
function uniqueRoles(paragraphs) {
	const roles = [];
	for (const item of paragraphs) if (item?.role && !roles.includes(item.role)) roles.push(item.role);
	return roles.length ? roles : [
		"title",
		"body",
		"signature",
		"date"
	];
}
function toYaml(value, indent = 0) {
	const pad = "  ".repeat(indent);
	if (Array.isArray(value)) {
		if (!value.length) return `${pad}[]\n`;
		return value.map((item) => {
			if (item && typeof item === "object" && !Array.isArray(item)) {
				const entries = Object.entries(item);
				if (!entries.length) return `${pad}- {}\n`;
				const [firstKey, firstVal] = entries[0];
				return `${pad}- ${firstKey}: ${formatScalar$1(firstVal)}\n` + entries.slice(1).map(([key, val]) => {
					if (val && typeof val === "object") return `${pad}  ${key}:\n${toYaml(val, indent + 2)}`;
					return `${pad}  ${key}: ${formatScalar$1(val)}\n`;
				}).join("");
			}
			return `${pad}- ${formatScalar$1(item)}\n`;
		}).join("");
	}
	if (value && typeof value === "object") return Object.entries(value).map(([key, val]) => {
		if (val && typeof val === "object") return `${pad}${key}:\n${toYaml(val, indent + 1)}`;
		return `${pad}${key}: ${formatScalar$1(val)}\n`;
	}).join("");
	return `${pad}${formatScalar$1(value)}\n`;
}
function formatScalar$1(value) {
	if (typeof value === "number" || typeof value === "boolean") return String(value);
	const text = String(value ?? "");
	if (/[:#\n]|^\s|\s$/.test(text)) return JSON.stringify(text);
	return text;
}
function safeId$1(value) {
	const raw = String(value ?? "").trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
	if (!raw || !/^[a-z0-9_-]+$/.test(raw)) throw new Error("模板标识不正确");
	return raw.slice(0, 48);
}
// dsh/store.js
const DEFAULT_ICONS = {
	notice: "📄",
	request: "📝",
	report: "📊",
	letter: "✉️",
	meeting: "🗓️",
	decision: "⚖️",
	announcement: "📢",
	notice_public: "📣",
	opinion: "💡",
	reply: "✅",
	minutes: "📋",
	instruction: "👉",
	work_plan: "📋",
	summary: "📝",
	regulation: "📜",
	communique: "📰",
	resolution: "🗳️",
	command: "⚔️",
	bill: "📑",
	bulletin: "🔔",
	table_sign: "🏷️",
	technical_proposal: "🔧"
};
async function loadRules(packageRoot, dataRoot, type) {
	const common = parseRules(await readFile(join(packageRoot, "rules", "_common.yaml"), "utf8"));
	let id = "notice";
	try {
		id = safeId(type || "notice");
	} catch {
		id = "notice";
	}
	const fallback = await readOptional(join(packageRoot, "rules", `${id}.yaml`)) ?? await readOptional(join(packageRoot, "rules", "notice.yaml"));
	const override = await readOptional(join(dataRoot, "rules", `${id}.yaml`));
	if (!fallback) throw new Error(`没有${type}的规则`);
	return mergeRules(common, parseRules(override ?? fallback));
}
/** 读取官方/用户样式模板（含 sample 示例正文），供模板中心实时排版预览。 */
async function loadStyleTemplate(packageRoot, dataRoot, id) {
	let templateId;
	try {
		templateId = safeId(id || "notice");
	} catch {
		templateId = "notice";
	}
	const candidates = [join(dataRoot, "templates", `${templateId}.yaml`), join(packageRoot, "templates", "official", `${templateId}.yaml`)];
	for (const file of candidates) {
		const text = await readOptional(file);
		if (text) return parseRules(text);
	}
	return null;
}
async function listTemplates(packageRoot, dataRoot) {
	const builtin = JSON.parse(await readFile(join(packageRoot, "templates", "catalog.json"), "utf8"));
	const users = await readJson(join(dataRoot, "templates.json"), []);
	const enriched = [];
	for (const item of builtin) {
		const hasOfficial = await fileExists(join(packageRoot, "rules", `${item.id}.yaml`));
		const hasUser = await fileExists(join(dataRoot, "rules", `${item.id}.yaml`));
		enriched.push({
			...item,
			icon: item.icon || DEFAULT_ICONS[item.id] || "📄",
			has_rules: hasOfficial || hasUser,
			source: "official",
			builtin: true
		});
	}
	for (const item of users) {
		const hasUser = await fileExists(join(dataRoot, "rules", `${item.id}.yaml`));
		enriched.push({
			...item,
			icon: item.icon || "📋",
			category: item.category || "自定义",
			has_rules: hasUser || Boolean(item.rules),
			source: "user",
			builtin: false
		});
	}
	return enriched;
}
async function saveTemplate(dataRoot, input) {
	const name = String(input?.name ?? "").trim();
	const id = normalizeId(input?.id ?? input?.document_type, name);
	if (!name) throw new Error("模板需要名称");
	const file = join(dataRoot, "templates.json");
	const templates = await readJson(file, []);
	if (templates.some((item) => item.id === id)) throw new Error("模板已存在");
	const description = String(input.description ?? "");
	const icon = String(input.icon ?? "📋");
	const template = {
		id,
		name,
		description,
		category: String(input.category ?? "自定义"),
		icon,
		builtin: false
	};
	await mkdir(dataRoot, { recursive: true });
	await writeFile(file, JSON.stringify([...templates, template], null, 2));
	const yamlText = resolveRulesYaml(input, name, id);
	if (yamlText) {
		await mkdir(join(dataRoot, "rules"), { recursive: true });
		await writeFile(join(dataRoot, "rules", `${id}.yaml`), yamlText);
	}
	return {
		...template,
		has_rules: Boolean(yamlText),
		source: "user"
	};
}
function resolveRulesYaml(input, name, id) {
	if (input?.rules) return String(input.rules);
	if (input?.yaml_content && typeof input.yaml_content === "object") return objectToYaml({
		...input.yaml_content,
		name: input.yaml_content.name || name,
		document_type: id
	});
	if (Array.isArray(input?.check_rules) && input.check_rules.length) return objectToYaml({
		name,
		document_type: id,
		structure: [
			"title",
			"body",
			"signature",
			"date"
		],
		check_rules: input.check_rules,
		fix_rules: input.fix_rules || []
	});
	return null;
}
async function updateTemplateRules(packageRoot, dataRoot, id, rulesText) {
	const templateId = safeId(id);
	if (!(await listTemplates(packageRoot, dataRoot)).some((item) => item.id === templateId)) throw new Error("模板不存在");
	await mkdir(join(dataRoot, "rules"), { recursive: true });
	await writeFile(join(dataRoot, "rules", `${templateId}.yaml`), String(rulesText ?? ""));
	return {
		id: templateId,
		saved: true
	};
}
async function getTemplateRulesText(packageRoot, dataRoot, id) {
	const templateId = safeId(id);
	const meta = (await listTemplates(packageRoot, dataRoot)).find((item) => item.id === templateId);
	if (!meta) throw new Error("模板不存在");
	const userText = await readOptional(join(dataRoot, "rules", `${templateId}.yaml`));
	const officialText = await readOptional(join(packageRoot, "rules", `${templateId}.yaml`));
	const yaml_text = userText ?? officialText ?? "";
	return {
		id: templateId,
		name: meta.name,
		source: userText ? "user" : "official",
		yaml_text,
		content: yaml_text ? parseRules(yaml_text) : {}
	};
}
async function deleteUserTemplate(dataRoot, id) {
	const templateId = safeId(id);
	const file = join(dataRoot, "templates.json");
	const templates = await readJson(file, []);
	const next = templates.filter((item) => item.id !== templateId);
	if (next.length === templates.length) throw new Error("只能删除自定义模板");
	await writeFile(file, JSON.stringify(next, null, 2));
	try {
		await unlink(join(dataRoot, "rules", `${templateId}.yaml`));
	} catch {}
	return {
		id: templateId,
		deleted: true
	};
}
async function listRuleFiles(packageRoot, dataRoot, source = "all") {
	const result = [];
	if (source === "all" || source === "official") result.push(...await collectRules(join(packageRoot, "rules"), "official"));
	if (source === "all" || source === "user") result.push(...await collectRules(join(dataRoot, "rules"), "user"));
	return result;
}
async function collectRules(dir, source_type) {
	let names = [];
	try {
		names = await readdir(dir);
	} catch {
		return [];
	}
	const items = [];
	for (const name of names.sort()) {
		if (!name.endsWith(".yaml") || name.startsWith("_")) continue;
		const key = name.replace(/\.yaml$/i, "");
		const path = join(dir, name);
		const info = await stat(path);
		let display = key;
		try {
			const parsed = parseRules(await readFile(path, "utf8"));
			display = parsed.name || parsed.template_name || key;
		} catch {}
		items.push({
			key,
			name: display,
			source_type,
			path,
			size: info.size,
			enabled: true
		});
	}
	return items;
}
async function getRuleContent(packageRoot, dataRoot, key, sourceType = "all") {
	const id = safeId(key);
	const candidates = [];
	if (sourceType === "all" || sourceType === "user") candidates.push(["user", join(dataRoot, "rules", `${id}.yaml`)]);
	if (sourceType === "all" || sourceType === "official") candidates.push(["official", join(packageRoot, "rules", `${id}.yaml`)]);
	for (const [source_type, path] of candidates) {
		const text = await readOptional(path);
		if (text == null) continue;
		return {
			key: id,
			source_type,
			yaml_text: text,
			content: parseRules(text)
		};
	}
	return null;
}
async function importRule(dataRoot, key, yamlText) {
	const id = safeId(key);
	const text = String(yamlText ?? "").trim();
	if (!text) throw new Error("YAML 内容不能为空");
	let parsed;
	try {
		parsed = parseRules(text);
	} catch (error) {
		throw new Error(error instanceof Error ? error.message : "YAML 无效");
	}
	await mkdir(join(dataRoot, "rules"), { recursive: true });
	await writeFile(join(dataRoot, "rules", `${id}.yaml`), text.endsWith("\n") ? text : `${text}\n`);
	const file = join(dataRoot, "templates.json");
	const templates = await readJson(file, []);
	if (!templates.some((item) => item.id === id)) {
		const name = parsed.name || parsed.template_name || id;
		templates.push({
			id,
			name,
			description: String(parsed.description || "导入的自定义规则"),
			category: "自定义",
			icon: "📋",
			builtin: false
		});
		await mkdir(dataRoot, { recursive: true });
		await writeFile(file, JSON.stringify(templates, null, 2));
	}
	return {
		success: true,
		key: id
	};
}
async function exportRule(packageRoot, dataRoot, key, sourceType = "all") {
	const rule = await getRuleContent(packageRoot, dataRoot, key, sourceType);
	if (!rule) throw new Error("规则不存在");
	return {
		key: rule.key,
		source_type: rule.source_type,
		yaml_text: rule.yaml_text
	};
}
async function deleteUserRule(dataRoot, key) {
	const id = safeId(key);
	const path = join(dataRoot, "rules", `${id}.yaml`);
	if (!await fileExists(path)) throw new Error("只能删除用户规则");
	await unlink(path);
	const file = join(dataRoot, "templates.json");
	const templates = await readJson(file, []);
	const next = templates.filter((item) => item.id !== id);
	if (next.length !== templates.length) await writeFile(file, JSON.stringify(next, null, 2));
	return {
		success: true,
		key: id
	};
}
async function listHistory(dataRoot) {
	return readJson(join(dataRoot, "history.json"), []);
}
async function rememberDocument(dataRoot, entry) {
	const file = join(dataRoot, "history.json");
	const history = await readJson(file, []);
	const item = {
		id: entry.id,
		name: entry.name,
		type: entry.type,
		status: entry.status || "checked",
		issues: entry.issues ?? entry.issueCount ?? 0,
		issueCount: entry.issues ?? entry.issueCount ?? 0,
		at: (/* @__PURE__ */ new Date()).toISOString()
	};
	const next = [item, ...history.filter((row) => row.id !== item.id)].slice(0, 50);
	await mkdir(dataRoot, { recursive: true });
	await writeFile(file, JSON.stringify(next, null, 2));
	return next;
}
async function updateHistoryStatus(dataRoot, id, status, extras = {}) {
	const file = join(dataRoot, "history.json");
	const next = (await readJson(file, [])).map((item) => item.id === id ? {
		...item,
		status,
		...extras,
		at: (/* @__PURE__ */ new Date()).toISOString()
	} : item);
	await writeFile(file, JSON.stringify(next, null, 2));
	return next;
}
async function getStats(dataRoot) {
	const history = await listHistory(dataRoot);
	return {
		documents: history.length,
		checks: history.filter((item) => ["checked", "optimized"].includes(item.status) || item.issues != null).length,
		issues: history.reduce((sum, item) => sum + Number(item.issueCount ?? item.issues ?? 0), 0),
		optimized: history.filter((item) => item.status === "optimized").length
	};
}
async function availableRuleCount(packageRoot) {
	return (await readdir(join(packageRoot, "rules"))).filter((name) => name.endsWith(".yaml") && !name.startsWith("_")).length;
}
async function saveJobBundle(dataRoot, job, source = null) {
	const id = safeJobId(job.id);
	const dir = join(dataRoot, "jobs");
	await mkdir(dir, { recursive: true });
	const staged = [];
	const commit = async (name, bytes) => {
		const temporary = join(dir, `${name}.${process.pid}.tmp`);
		await writeFile(temporary, bytes);
		staged.push([temporary, join(dir, name)]);
	};
	await commit(`${id}.json`, JSON.stringify(job));
	if (source) await commit(`${id}.docx`, source);
	const committed = [];
	try {
		for (const [temporary, target] of staged) {
			await rename(temporary, target);
			committed.push(target);
		}
	} catch (error) {
		await Promise.all(committed.map((target) => unlink(target).catch(() => {})));
		await Promise.all(staged.map(([temporary]) => unlink(temporary).catch(() => {})));
		throw error;
	}
	return job;
}
async function saveJob(dataRoot, job) {
	return saveJobBundle(dataRoot, job);
}
async function loadJob(dataRoot, id) {
	const job = await readJson(join(dataRoot, "jobs", `${safeJobId(id)}.json`), null);
	if (!job) throw new Error("请先完成校审");
	return job;
}
async function loadJobSource(dataRoot, id) {
	try {
		return await readFile(join(dataRoot, "jobs", `${safeJobId(id)}.docx`));
	} catch {
		return null;
	}
}
function documentTypeList() {
	return listTypes();
}
async function readOptional(file) {
	try {
		return await readFile(file, "utf8");
	} catch {
		return null;
	}
}
async function readJson(file, fallback) {
	try {
		return JSON.parse(await readFile(file, "utf8"));
	} catch {
		return fallback;
	}
}
async function fileExists(path) {
	try {
		await stat(path);
		return true;
	} catch {
		return false;
	}
}
function objectToYaml(value, indent = 0) {
	const pad = "  ".repeat(indent);
	if (Array.isArray(value)) {
		if (!value.length) return `${pad}[]\n`;
		return value.map((item) => {
			if (item && typeof item === "object" && !Array.isArray(item)) {
				const entries = Object.entries(item);
				if (!entries.length) return `${pad}- {}\n`;
				const [firstKey, firstVal] = entries[0];
				return `${pad}- ${firstKey}: ${formatScalar(firstVal)}\n` + entries.slice(1).map(([key, val]) => {
					if (val && typeof val === "object") return `${pad}  ${key}:\n${objectToYaml(val, indent + 2)}`;
					return `${pad}  ${key}: ${formatScalar(val)}\n`;
				}).join("");
			}
			return `${pad}- ${formatScalar(item)}\n`;
		}).join("");
	}
	if (value && typeof value === "object") return Object.entries(value).map(([key, val]) => {
		if (val && typeof val === "object") return `${pad}${key}:\n${objectToYaml(val, indent + 1)}`;
		return `${pad}${key}: ${formatScalar(val)}\n`;
	}).join("");
	return `${pad}${formatScalar(value)}\n`;
}
function formatScalar(value) {
	if (typeof value === "number" || typeof value === "boolean") return String(value);
	const text = String(value ?? "");
	if (/[:#\n]|^\s|\s$/.test(text)) return JSON.stringify(text);
	return text;
}
function normalizeId(id, name) {
	const raw = String(id ?? "").trim().toLowerCase();
	if (raw) return safeId(raw);
	const fromName = String(name ?? "").trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
	return fromName && /^[a-z0-9_-]+$/.test(fromName) ? fromName : `tpl-${Date.now().toString(36)}`;
}
function safeId(value) {
	const raw = String(value ?? "").trim().toLowerCase();
	if (!/^[a-z0-9_-]+$/.test(raw)) throw new Error("模板标识不正确");
	return raw;
}
function safeJobId(value) {
	const raw = String(value ?? "").trim();
	if (!/^[a-zA-Z0-9._-]+$/.test(raw)) throw new Error("作业标识不正确");
	return raw;
}
// dsh/index.js
const name = "taichi-dsh-official-doc";
const Config = Schema.object({ root: Schema.string() });
const PACKAGE_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PLUGIN_DATA_DIR = "taichi-dsh-official-doc";
function resolvePluginRoot(config) {
	if (typeof config?.root === "string" && config.root !== "") return config.root;
	const home = process.env.DSH_HOME;
	if (typeof home === "string" && home !== "") return join(home, PLUGIN_DATA_DIR);
	throw new TypeError("taichi-dsh-official-doc: config.root or DSH_HOME is required");
}
function routeDisposer(ctx, dispose, path) {
	if (typeof dispose === "function") return dispose;
	ctx.logger?.warn?.("taichi-dsh-official-doc: webServer.register for %s did not return a disposer", path);
	return () => {
		ctx.logger?.warn?.("taichi-dsh-official-doc: route %s stayed registered after disable", path);
	};
}
function writeJson(res, status, payload) {
	const body = JSON.stringify(payload);
	res.writeHead(status, {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-store"
	});
	res.end(body);
}
function apply(ctx, config) {
	const root = resolvePluginRoot(config);
	ctx.inject(["webServer"], (webCtx) => {
		let disposed = false;
		const routes = [
			[
				"POST",
				"/api/plugin/taichi_official_doc/check",
				(body) => check(root, body)
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/job",
				(_body, request) => getJob(root, request)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/fix",
				(body) => fix(root, body)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/dark-bid",
				(body) => darkBid(root, body)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/dark-bid/redact",
				(body) => darkBidRedact(root, body)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/markdown",
				(body) => markdownDownload(root, body)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/markdown/preview",
				(body) => markdownPreview(root, body)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/markdown/download",
				(body) => markdownDownload(root, body)
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/templates",
				() => listTemplates(PACKAGE_ROOT, root)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/templates/save",
				(body) => saveTemplate(root, body)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/templates/create",
				(body) => saveTemplate(root, body)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/templates/extract",
				(body) => extractTemplate(body)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/templates/apply",
				(body) => applyTemplate(PACKAGE_ROOT, root, body)
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/templates/rule",
				(_body, request) => getTemplateRules(PACKAGE_ROOT, root, request)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/templates/rules",
				(body) => updateTemplateRules(PACKAGE_ROOT, root, body?.id, body?.rules)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/templates/delete",
				(body) => deleteUserTemplate(root, body?.id)
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/rules",
				(_body, request) => listRules(PACKAGE_ROOT, root, request)
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/rules/item",
				(_body, request) => ruleItem(PACKAGE_ROOT, root, request)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/rules/import",
				(body) => importRule(root, body?.key, body?.yaml_text)
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/rules/export",
				(body) => exportRule(PACKAGE_ROOT, root, body?.key, body?.source_type || "all")
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/rules/delete",
				(body) => deleteUserRule(root, body?.key)
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/history",
				() => listHistory(root)
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/stats",
				() => getStats(root)
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/types",
				() => documentTypeList()
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/meta",
				async () => ({
					version: JSON.parse(await readFile(join(PACKAGE_ROOT, "package.json"), "utf8")).version,
					rules: await availableRuleCount(PACKAGE_ROOT)
				})
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/ai",
				(body) => {
					if (body?.action === "apply") return applyAiSuggestions(root, body);
					const llm = tryGetService(ctx, "llm");
					const agentDefaultModel = tryGetService(ctx, "agentDefaultModel");
					return runAiAction(root, {
						action: body?.action,
						prompt: body?.prompt,
						provider: body?.provider,
						model: body?.model,
						reasoningEffort: body?.reasoningEffort,
						selection: body?.selection,
						llm,
						agentDefaultModel
					});
				}
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/ai/models",
				async () => listAiCatalog({
					llm: tryGetService(ctx, "llm"),
					agentDefaultModel: tryGetService(ctx, "agentDefaultModel")
				})
			],
			[
				"POST",
				"/api/plugin/taichi_official_doc/ai/models/select",
				async (body) => {
					const agentDefaultModel = tryGetService(ctx, "agentDefaultModel");
					const catalog = await listAiCatalog({
						llm: tryGetService(ctx, "llm"),
						agentDefaultModel
					});
					const selection = await selectAiModel({
						agentDefaultModel,
						selection: body?.selection ?? body,
						catalog
					});
					return {
						selection,
						synced: Boolean(agentDefaultModel?.saveSelection),
						catalog: {
							...catalog,
							selection,
							default: selection
						}
					};
				}
			],
			[
				"GET",
				"/api/plugin/taichi_official_doc/preview",
				(_body, request) => previewJob(root, request)
			]
		];
		for (const [method, path, handle] of routes) webCtx.effect(() => {
			return routeDisposer(ctx, webCtx.webServer.register({
				kind: "exact",
				path,
				async handler(req, res) {
					if (disposed) return;
					if (req.method !== method) {
						if (disposed || res.headersSent) return;
						writeJson(res, 405, { error: "方法不被允许" });
						return;
					}
					try {
						const body = method === "GET" ? void 0 : await readJsonBody(req);
						if (disposed) return;
						const payload = await handle(body, req);
						if (disposed || res.headersSent) return;
						writeJson(res, 200, payload);
					} catch (error) {
						if (disposed || res.headersSent) return;
						writeJson(res, 400, { error: error instanceof Error ? error.message : "处理失败" });
					}
				}
			}), path);
		}, `taichi-dsh-official-doc: ${path}`);
		webCtx.effect(() => () => {
			disposed = true;
		}, "taichi-dsh-official-doc: requests");
	});
}
async function readJsonBody(req) {
	const chunks = [];
	for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
	if (chunks.length === 0) return void 0;
	try {
		return JSON.parse(Buffer.concat(chunks).toString("utf8"));
	} catch {
		return;
	}
}
function queryId(request) {
	return queryParam(request, "id");
}
function queryParam(request, name) {
	try {
		return new URL(request.url, "http://local").searchParams.get(name);
	} catch {
		return null;
	}
}
async function getTemplateRules(packageRoot, dataRoot, request) {
	const id = queryParam(request, "id");
	if (!id) throw new Error("缺少模板 id");
	return getTemplateRulesText(packageRoot, dataRoot, id);
}
async function listRules(packageRoot, dataRoot, request) {
	const source = queryParam(request, "source") || "all";
	if (![
		"all",
		"official",
		"user"
	].includes(source)) throw new Error("source 无效");
	const rules = await listRuleFiles(packageRoot, dataRoot, source);
	return {
		rules,
		total: rules.length
	};
}
async function ruleItem(packageRoot, dataRoot, request) {
	const key = queryParam(request, "key");
	const sourceType = queryParam(request, "source_type") || "all";
	if (!key) throw new Error("缺少规则 key");
	const rule = await getRuleContent(packageRoot, dataRoot, key, sourceType);
	if (!rule) throw new Error("规则不存在");
	return rule;
}
const MAX_UPLOAD_BYTES = 8388608;
async function applyAiSuggestions(root, body) {
	const job = await loadJob(root, body?.id);
	const suggestions = Array.isArray(body?.suggestions) ? body.suggestions : [];
	const model = structuredClone(job.model);
	let applied = 0;
	let skipped = 0;
	for (const item of suggestions) {
		const original = String(item?.original ?? "").trim();
		const suggestion = String(item?.suggestion ?? "");
		if (!original || suggestion === "") {
			skipped += 1;
			continue;
		}
		const paragraph = (model.paragraphs ?? []).find((entry) => String(entry.text ?? "").includes(original));
		if (!paragraph) {
			skipped += 1;
			continue;
		}
		paragraph.text = String(paragraph.text).replace(original, suggestion);
		applied += 1;
	}
	const issues = checkModel(model, await loadRules(PACKAGE_ROOT, root, job.type));
	await saveJob(root, {
		...job,
		model,
		issues
	});
	await updateHistoryStatus(root, job.id, "optimized");
	return {
		id: job.id,
		type: job.type,
		text: `已应用 ${applied} 项建议`,
		applied,
		skipped,
		issues,
		model: previewDto(model)
	};
}
async function check(root, body) {
	const type = body?.type || detectType(body?.filename);
	const model = await modelFrom(body);
	model.type = type;
	model.meta = {
		...model.meta ?? {},
		type,
		layoutProfile: model.meta?.layoutProfile || "formal"
	};
	const issues = checkModel(model, await loadRules(PACKAGE_ROOT, root, type));
	const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
	const source = body?.bytes ? uploadBytes(body.bytes) : null;
	await saveJobBundle(root, {
		id,
		model,
		type,
		filename: body?.filename || "公文.docx",
		issues
	}, source);
	await rememberDocument(root, {
		id,
		name: body?.filename || "未命名",
		type,
		issues: issues.length,
		status: "checked"
	});
	return {
		id,
		type,
		issues,
		model: previewDto(model)
	};
}
async function getJob(root, request) {
	const id = queryId(request);
	if (!id) throw new Error("缺少作业 id");
	const job = await loadJob(root, id);
	return {
		id: job.id,
		type: job.type,
		filename: job.filename,
		issues: job.issues ?? checkModel(job.model, await loadRules(PACKAGE_ROOT, root, job.type)),
		model: previewDto(job.model)
	};
}
async function previewJob(root, request) {
	const id = queryId(request);
	if (!id) throw new Error("缺少作业 id");
	return previewDto((await loadJob(root, id)).model);
}
async function fix(root, body) {
	const job = await loadJob(root, body?.id);
	const source = await loadJobSource(root, job.id);
	const rules = await loadRules(PACKAGE_ROOT, root, job.type);
	const requested = Array.isArray(body?.issues) ? body.issues : null;
	const fixed = applyFixes(job.model, rules, requested);
	const issues = checkModel(fixed, rules);
	await saveJob(root, {
		...job,
		model: fixed,
		issues
	});
	await updateHistoryStatus(root, job.id, "optimized");
	return {
		id: job.id,
		type: job.type,
		filename: String(job.filename || "公文.docx").replace(/\.docx$/i, "") + "-已修复.docx",
		documentFilename: job.filename,
		bytes: source ? await patchDocx(source, fixed) : await writeDocx(fixed),
		model: previewDto(fixed),
		issues,
		report: summarizeFix(job.issues, issues, requested)
	};
}
async function darkBid(root, body) {
	return { hits: scanDarkBid(body?.id ? (await loadJob(root, body.id)).model : await modelFrom(body)) };
}
async function darkBidRedact(root, body) {
	const job = body?.id ? await loadJob(root, body.id) : null;
	const source = job ? await loadJobSource(root, job.id) : null;
	const { model: next, hits } = redactDarkBid(job?.model ?? await modelFrom(body), body?.selected);
	if (job) await saveJob(root, {
		...job,
		model: next
	});
	return {
		hits,
		filename: String(job?.filename || body?.filename || "公文.docx").replace(/\.docx$/i, "") + "-已脱敏.docx",
		bytes: source ? await patchDocx(source, next) : await writeDocx(next),
		model: previewDto(next)
	};
}
async function markdownPreview(root, body) {
	const text = String(body?.markdown ?? "");
	if (!text.trim()) throw new Error("Markdown 不能为空");
	const type = body?.type || "notice";
	const rules = await loadRules(PACKAGE_ROOT, root, type);
	return { model: previewDto(applyFormalChrome(parseMarkdown(text, type), rules)) };
}
async function markdownDownload(root, body) {
	const text = String(body?.markdown ?? "");
	if (!text.trim() && !body?.model) throw new Error("Markdown 不能为空");
	const type = body?.type || body?.model?.type || "notice";
	let model = body?.model ? hydrateModel(body.model) : parseMarkdown(text, type);
	if (body?.layout) model = applyLayoutConfig(model, body.layout);
	else if (!model.meta?.chrome) {
		const rules = await loadRules(PACKAGE_ROOT, root, type);
		model = applyFormalChrome(model, rules);
	}
	const arranged = !!body?.layout;
	return {
		model: previewDto(model),
		filename: `${typeLabel(type || model.type)}${arranged ? "（编排）" : "-草稿"}.docx`,
		bytes: await writeDocx(model)
	};
}
async function extractTemplate(body) {
	return extractFormat(await modelFrom(body), {
		name: body?.name,
		id: body?.id,
		description: body?.description
	});
}
async function applyTemplate(packageRoot, dataRoot, body) {
	const id = body?.id || "notice";
	const meta = (await listTemplates(packageRoot, dataRoot)).find((item) => item.id === id) || {
		id,
		name: id
	};
	const style = await loadStyleTemplate(packageRoot, dataRoot, id);
	let model;
	try {
		const rules = await loadRules(packageRoot, dataRoot, id);
		model = sampleModel(id, `${meta.name}（示例）`, style);
		model = applyFixes(model, rules);
	} catch {
		model = sampleModel(id, `${meta.name}（示例）`, style);
	}
	return {
		filename: `${meta.name || id}-模板.docx`,
		bytes: await writeDocx(model),
		model: previewDto(model)
	};
}
async function modelFrom(body) {
	if (body?.model) return hydrateModel(body.model);
	if (body?.markdown) return parseMarkdown(body.markdown, body.type);
	if (!body?.bytes) throw new Error("请上传 docx");
	const name = String(body.filename ?? "");
	if (/\.(doc|wps)$/i.test(name)) throw new Error("请先另存为 .docx 后再上传（本插件不内嵌 doc/wps 转换）");
	return readDocx(uploadBytes(body.bytes));
}
function uploadBytes(value) {
	const bytes = Buffer.isBuffer(value) ? value : Buffer.from(value);
	if (bytes.length > 8388608) throw new Error("文件超过 8 MiB");
	return bytes;
}
function hydrateModel(model) {
	return {
		type: model.type,
		page: model.page,
		paragraphs: model.paragraphs ?? [],
		tables: model.tables ?? [],
		meta: model.meta ?? { type: model.type }
	};
}
function previewDto(model) {
	const { originalParagraphs: _originalParagraphs, originalPage: _originalPage, ...meta } = model.meta ?? {};
	return {
		type: model.type,
		page: model.page,
		paragraphs: model.paragraphs ?? [],
		tables: model.tables ?? [],
		meta
	};
}
function typeLabel(type) {
	return documentTypeList().find((item) => item.id === type)?.name || "公文";
}
export { Config, MAX_UPLOAD_BYTES, apply, name };
