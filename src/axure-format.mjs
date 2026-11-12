import { Inflate, gzip } from "pako";
import { unzipSync } from "fflate";

export const MAX_RP_BYTES = 64 * 1024 * 1024;
const MAX_INDEX = 8 * 1024 * 1024, MAX_EXPANDED = 192 * 1024 * 1024, MAX_ITEMS = 300000;
const utf8 = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
const text = new TextEncoder();
const requireFormat = (valid, message = "Axure 文件结构损坏或尚未适配。") => { if (!valid) throw new Error(message); };
const plain = (x) => x !== null && typeof x === "object" && !Array.isArray(x);

function join(chunks) {
  const output = new Uint8Array(chunks.reduce((sum, bytes) => sum + bytes.length, 0));
  let position = 0;
  for (const chunk of chunks) { output.set(chunk, position); position += chunk.length; }
  return output;
}
function words(...values) {
  const bytes = new Uint8Array(values.length * 4), view = new DataView(bytes.buffer);
  values.forEach((value, index) => view.setUint32(index * 4, value, true));
  return bytes;
}
function same(a, b) { return a.length === b.length && a.every((value, index) => value === b[index]); }

function indexBytes(bytes) {
  let position = 0, expanded = 0;
  const chunks = [];
  function integer() {
    let value = 0;
    for (let shift = 0; shift <= 28 && position < bytes.length; shift += 7) {
      const byte = bytes[position++]; value += (byte & 127) * 2 ** shift;
      if (byte < 128) return value;
    }
    throw new Error("Axure 目录块长度无效。");
  }
  // K4os legacy framing: flags, expanded size, optional compressed size, then a raw LZ4 block.
  while (position < bytes.length) {
    const flags = integer(), size = integer(), packed = flags & 1 ? integer() : size, end = position + packed;
    expanded += size;
    requireFormat(flags <= 3 && packed <= size && end <= bytes.length && expanded <= MAX_INDEX && chunks.length < 2048, "Axure 目录块无效或过大。");
    if (!(flags & 1)) { chunks.push(bytes.subarray(position, end)); position = end; continue; }
    const output = new Uint8Array(size);
    let cursor = 0;
    const length = (start) => {
      if (start < 15) return start;
      let byte;
      do { requireFormat(position < end); byte = bytes[position++]; start += byte; } while (byte === 255);
      return start;
    };
    while (position < end) {
      const token = bytes[position++], literals = length(token >>> 4);
      requireFormat(position + literals <= end && cursor + literals <= size);
      output.set(bytes.subarray(position, position + literals), cursor); position += literals; cursor += literals;
      if (position === end) break;
      requireFormat(position + 2 <= end);
      const offset = bytes[position] | bytes[position + 1] << 8; position += 2;
      const match = length(token & 15) + 4;
      requireFormat(offset > 0 && offset <= cursor && cursor + match <= size);
      for (let i = 0; i < match; i++, cursor++) output[cursor] = output[cursor - offset];
    }
    requireFormat(cursor === size);
    chunks.push(output);
  }
  return join(chunks);
}

function directoryParts(index) {
  requireFormat(plain(index) && plain(index.root));
  const references = new Map();
  let count = 0;
  function walk(node, depth) {
    requireFormat(plain(node) && depth <= 64 && ++count <= 20000);
    if (node.parts !== undefined) {
      requireFormat(plain(node.parts));
      for (const [name, offset] of Object.entries(node.parts)) {
        requireFormat(Number.isSafeInteger(offset) && offset >= 0);
        const names = references.get(offset) || [];
        names.push(name); references.set(offset, names);
      }
    }
    if (node.children !== undefined) {
      requireFormat(plain(node.children));
      for (const child of Object.values(node.children)) walk(child, depth + 1);
    }
  }
  walk(index.root, 0);
  return references;
}

export function readRpContainer(bytes) {
  requireFormat(bytes instanceof Uint8Array && bytes.length >= 8 && bytes.length <= MAX_RP_BYTES, "文件为空或超过 64 MB，无法读取。");
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(0, true) === 0x04034b50) {
    const versions = [];
    unzipSync(bytes, { filter(entry) { if (/^\d+\.\d+\.\d+\.\d+\.version$/.test(entry.name)) versions.push(entry.name.slice(0, -8)); return false; } });
    requireFormat(versions.length === 1, "这个 ZIP 文件不是可识别的 Axure RP 文件。");
    return { major: Number(versions[0].split(".")[0]), version: versions[0], format: "zip", parts: [] };
  }
  requireFormat(view.getUint16(0, true) === 0xefac, "不是可识别的 Axure .rp 文件。");
  const major = view.getUint16(2, true), base = 8 + view.getUint32(4, true);
  requireFormat(major >= 7 && major <= 99 && base > 8 && base < bytes.length && base <= MAX_INDEX + 8);
  let index;
  try { index = JSON.parse(utf8.decode(indexBytes(bytes.subarray(8, base)))); }
  catch { throw new Error("无法读取 Axure 文件目录，原文件未改动。"); }
  const references = directoryParts(index), parts = [];
  requireFormat(plain(index.root.parts));
  const versionKeys = Object.keys(index.root.parts).filter((name) => /^\d+\.\d+\.\d+\.\d+\.version$/.test(name));
  requireFormat(versionKeys.length === 1 && Number(versionKeys[0].split(".")[0]) === major, "Axure 文件头和项目版本记录不一致。");
  let expanded = 0;
  for (let position = base; position < bytes.length;) {
    const offset = position - base, names = references.get(offset);
    requireFormat(position + 8 <= bytes.length && view.getUint32(position, true) === 0 && names && parts.length < 20000);
    const size = view.getUint32(position + 4, true), end = position + 8 + size;
    requireFormat(size > 0 && end <= bytes.length);
    const packed = bytes.subarray(position + 8, end);
    let data;
    if (packed[0] === 31 && packed[1] === 139) {
      const inflater = new Inflate({ chunkSize: 65536 }), chunks = [];
      inflater.onData = (chunk) => {
        expanded += chunk.length;
        requireFormat(expanded <= MAX_EXPANDED, "解压后超过 192 MB，请拆分工程后重试。");
        chunks.push(chunk);
      };
      requireFormat(inflater.push(packed, true) && !inflater.err && inflater.ended, "Axure 对象包已损坏。");
      data = join(chunks);
    } else requireFormat(names.every((name) => name === "thumbnail"), "存在未识别的 Axure 数据包。");
    parts.push({ offset, names, packed, data });
    position = end;
  }
  requireFormat(parts.length === references.size, "Axure 目录与对象包数量不一致。");
  return { major, version: versionKeys[0].slice(0, -8), format: "binary", index, parts };
}

export function readRpObjects(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let position = 0, values = 0;
  const take = (length) => { const start = position; position += length; requireFormat(position <= bytes.length); return start; };
  const word = () => view.getUint32(take(4), true);
  const exact = (value) => requireFormat(word() === value, "Axure 对象包结构尚未适配。");
  const count = () => { const n = word(); requireFormat(n <= MAX_ITEMS); return n; };
  exact(27);
  const version = word(); take(12); exact(50001); exact(31);
  const strings = [];
  for (let i = 0, n = count(); i < n; i++) { const length = word(), start = take(length); strings.push(utf8.decode(bytes.subarray(start, position))); }
  const tableEnd = position;
  const string = () => { const index = word(); requireFormat(index <= strings.length || index === 0xffffffff); return strings[index - 1]; };
  exact(30); const guids = count(); take(guids * 16);
  exact(26); exact(15); take(4); exact(18); take(4);
  let textRuns = 0;
  const compatibility = new Set(), embedded = new Set(), records = [], ids = new Set();
  const newerDefaults = new Map([["Radius", 4], ["Duration", 0], ["Easing", 0], ["ScaleX", 1], ["ScaleY", 1], ["TranslateX", 0], ["TranslateY", 0], ["Rotate", 0], ["Error", 0]]);
  function value(depth = 0, capture = false) {
    requireFormat(depth <= 96 && ++values <= 2500000, "Axure 对象嵌套过深或数据量过大。");
    const start = position, kind = word() & 31;
    let scalar, entries, length;
    if (kind === 1) {
      length = count(); if (capture) entries = new Map();
      for (let i = 0; i < length; i++) {
        const key = value(depth + 1).scalar, child = value(depth + 1);
        if (entries && typeof key === "string") { requireFormat(!entries.has(key)); entries.set(key, child); }
        if (key === "Text" && typeof child.scalar === "string" && child.scalar.length) textRuns++;
        if (newerDefaults.has(key) && child.scalar !== newerDefaults.get(key)) compatibility.add(key);
      }
    } else if (kind === 2) { length = count(); for (let i = 0; i < length; i++) value(depth + 1); }
    else if (kind === 4) { length = word(); take(length); }
    else if ([3, 17, 20, 21, 22].includes(kind)) take(4);
    else if (kind === 5) scalar = view.getInt32(take(4), true);
    else if (kind === 6) scalar = view.getFloat64(take(8), true);
    else if (kind === 7) scalar = view.getFloat32(take(4), true);
    else if (kind === 8) scalar = string();
    else if (kind === 16 || kind === 19) { string(); take(4); }
    else if (kind === 29) take(8);
    else if (kind === 25) scalar = bytes[take(1)];
    else if (kind === 23 || kind === 24) {
      const type = string();
      if (kind === 23 && type) embedded.add(type);
      if (kind === 24) string();
      value(depth + 1);
    } else throw new Error(`Axure 对象字段类型 ${kind} 尚未适配。`);
    return { kind, start, end: position, scalar, entries, length };
  }
  while (position < bytes.length) {
    const tag = word();
    if (tag === 28 || tag === 14) {
      requireFormat(position === bytes.length && records.length > 0);
      return { version, strings, tableEnd, records, textRuns, compatibility, embedded };
    }
    requireFormat(tag === 9 && records.length < MAX_ITEMS);
    const id = word(), type = string(), body = value(0, true);
    requireFormat(!ids.has(id) && id <= guids && typeof type === "string" && body.kind === 1);
    ids.add(id); records.push({ id, type, body });
  }
  throw new Error("Axure 对象包没有完整结束标记。");
}

export function addRp9Fields(bytes, parsed) {
  const key = "root-panel-infos", old = parsed.strings.indexOf(key), newIndex = old < 0 ? parsed.strings.length + 1 : old + 1;
  const patches = [];
  for (const record of parsed.records) if (record.type === "Axure:PackageInfo" && !record.body.entries.has(key)) {
    patches.push({ at: record.body.start + 4, end: record.body.start + 8, bytes: words(record.body.length + 1) });
    patches.push({ at: record.body.end, end: record.body.end, bytes: words(8, newIndex, 2, 0) });
  }
  if (patches.length && old < 0) {
    const encoded = text.encode(key);
    patches.push({ at: 28, end: 32, bytes: words(newIndex) }, { at: parsed.tableEnd, end: parsed.tableEnd, bytes: join([words(encoded.length), encoded]) });
  }
  const output = [bytes.subarray(0, 4), words(9, 0, 0, 0)];
  let cursor = 20;
  for (const patch of patches.sort((a, b) => a.at - b.at)) {
    output.push(bytes.subarray(cursor, patch.at), patch.bytes); cursor = patch.end;
  }
  output.push(bytes.subarray(cursor));
  const data = join(output), check = readRpObjects(data);
  requireFormat(check.version === 9 && check.textRuns === parsed.textRuns && check.records.length === parsed.records.length, "对象或文字核对失败，未导出文件。");
  requireFormat(parsed.records.every((record, i) => {
    const next = check.records[i];
    if (record.id !== next.id || record.type !== next.type) return false;
    for (const [name, v] of record.body.entries) {
      const copy = next.body.entries.get(name);
      if (!copy || !same(bytes.subarray(v.start, v.end), data.subarray(copy.start, copy.end))) return false;
    }
    return true;
  }), "对象字段核对失败，未导出文件。");
  return data;
}

export function writeRp9Container(project, outputs) {
  const index = structuredClone(project.index), offsets = new Map(), blocks = [];
  let offset = 0;
  for (const part of project.parts) {
    const changed = outputs.get(part.offset), packed = changed ? gzip(changed) : part.packed;
    offsets.set(part.offset, offset); blocks.push(words(0, packed.length), packed); offset += 8 + packed.length;
  }
  function rewrite(node) {
    if (node.parts) node.parts = Object.fromEntries(Object.entries(node.parts).map(([name, value]) => [name.endsWith(".version") ? "9.0.0.3673.version" : name, offsets.get(value)]));
    for (const child of Object.values(node.children || {})) rewrite(child);
  }
  rewrite(index.root);
  const encoded = text.encode(JSON.stringify(index)), varint = [0];
  let size = encoded.length;
  do { varint.push((size & 127) | (size >= 128 ? 128 : 0)); size = Math.floor(size / 128); } while (size);
  const directory = join([Uint8Array.from(varint), encoded]);
  const bytes = join([Uint8Array.of(0xac, 0xef, 9, 0), words(directory.length), directory, ...blocks]);
  const check = readRpContainer(bytes);
  requireFormat(check.major === 9 && check.parts.length === project.parts.length && check.parts.every((part, i) => {
    const original = project.parts[i], data = outputs.get(original.offset);
    return data ? same(part.data, data) : same(part.packed, original.packed);
  }), "写入后的对象包或图片资源核对失败。");
  return bytes;
}
