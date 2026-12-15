const MAX_WORKBOOK = 2 * 1024 * 1024;
const MAX_XML = 1024 * 1024;
const utf8 = new TextDecoder();

function invalidWorkbook() {
  return new Error('Could not read this .xlsx file. Open the starter in Excel and save it as an Excel Workbook (.xlsx).');
}

async function inflate(bytes) {
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
  const pieces = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_XML) throw invalidWorkbook();
      pieces.push(value);
    }
  } finally {
    await reader.cancel();
  }
  return new Blob(pieces).text();
}

function zipParts(buffer) {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  const u16 = offset => view.getUint16(offset, true);
  const u32 = offset => view.getUint32(offset, true);
  let end = buffer.byteLength - 22;
  const min = Math.max(0, end - 65535);
  while (end >= min && (u32(end) !== 0x06054b50 || end + 22 + u16(end + 20) !== bytes.length)) end--;
  if (end < min || u16(end + 4) || u16(end + 6)) throw invalidWorkbook();

  const files = new Map();
  let cursor = u32(end + 16);
  for (let index = 0; index < u16(end + 10); index++) {
    if (cursor + 46 > end || u32(cursor) !== 0x02014b50) throw invalidWorkbook();
    const length = u16(cursor + 28);
    const next = cursor + 46 + length + u16(cursor + 30) + u16(cursor + 32);
    if (next > end) throw invalidWorkbook();
    const name = utf8.decode(bytes.subarray(cursor + 46, cursor + 46 + length));
    if (files.has(name)) throw invalidWorkbook();
    files.set(name, {
      flags: u16(cursor + 8), method: u16(cursor + 10), compressed: u32(cursor + 20),
      size: u32(cursor + 24), offset: u32(cursor + 42)
    });
    cursor = next;
  }

  return async (name, optional = false) => {
    const part = files.get(name);
    if (!part && optional) return null;
    if (!part || part.size > MAX_XML || part.flags & 1 || part.offset + 30 > bytes.length
      || u32(part.offset) !== 0x04034b50) throw invalidWorkbook();
    const start = part.offset + 30 + u16(part.offset + 26) + u16(part.offset + 28);
    if (start + part.compressed > bytes.length) throw invalidWorkbook();
    const compressed = bytes.subarray(start, start + part.compressed);
    if (part.method === 0 && part.compressed === part.size) return utf8.decode(compressed);
    if (part.method === 8) return inflate(compressed);
    throw invalidWorkbook();
  };
}

function xml(text) {
  if (/<!DOCTYPE|<!ENTITY/i.test(text)) throw invalidWorkbook();
  const parsed = new DOMParser().parseFromString(text, 'application/xml');
  if (parsed.getElementsByTagName('parsererror').length) throw invalidWorkbook();
  return parsed;
}

const elements = (parent, tag) => [...parent.getElementsByTagNameNS('*', tag)];
const richText = parent => elements(parent, 't').map(node => node.textContent).join('');

function cellValue(cell, strings) {
  const type = cell.getAttribute('t');
  if (type === 'inlineStr') return richText(cell);
  const raw = elements(cell, 'v')[0]?.textContent;
  if (raw == null || raw.trim() === '') return null;
  if (type === 's') return strings[Number(raw)] ?? null;
  if (type === 'str') return raw;
  if (type && type !== 'n') return null;
  const numeric = Number(raw);
  return Number.isFinite(numeric) ? numeric : null;
}

export async function readInvoiceWorkbook(file) {
  if (!file || !/\.xlsx$/i.test(file.name) || file.size > MAX_WORKBOOK) {
    throw new Error('Choose an .xlsx workbook under 2 MB.');
  }
  const parts = zipParts(await file.arrayBuffer());
  const workbook = xml(await parts('xl/workbook.xml'));
  const sheet = elements(workbook, 'sheet').find(item => item.getAttribute('name') === 'Invoices');
  if (!sheet) throw new Error('Keep the worksheet named Invoices so Keystep can locate the answers.');
  const relationId = [...sheet.attributes].find(attribute => attribute.localName === 'id')?.value;
  const relations = xml(await parts('xl/_rels/workbook.xml.rels'));
  const relationship = elements(relations, 'Relationship').find(item => item.getAttribute('Id') === relationId);
  const target = relationship?.getAttribute('Target')?.replace(/^\/xl\//, '');
  if (!target || !/^worksheets\/[a-z0-9_.-]+\.xml$/i.test(target)) throw invalidWorkbook();
  const stringPart = await parts('xl/sharedStrings.xml', true);
  const strings = stringPart ? elements(xml(stringPart), 'si').map(richText) : [];
  const cells = new Map();
  const worksheet = xml(await parts('xl/' + target));
  for (const cell of elements(worksheet, 'c')) {
    const address = cell.getAttribute('r');
    if (/^[A-E](?:[4-9]|1[0-6])$/.test(address)) cells.set(address, cellValue(cell, strings));
  }
  return cells;
}
