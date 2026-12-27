import ExcelJS from 'exceljs';
import type {
  ImportPreviewRow,
  LessonId,
  Question,
  SubjectId,
  TfAnswer,
} from '../shared/types.js';
import {
  BIOLOGY_STATIC_LESSON_IDS,
  buildNormalizedQuestion,
  CHEMISTRY_STATIC_LESSON_IDS,
  GEOGRAPHY_STATIC_LESSON_IDS,
  HISTORY_LESSON_IDS,
  parseTfAnswerFlexible,
  questionPayloadSchema,
} from './validation.js';

export const FLAT_COLUMNS = [
  'id',
  'subject',
  'lesson',
  'questionType',
  'questionText',
  'passage',
  'optionA',
  'optionB',
  'optionC',
  'optionD',
  'statementA',
  'statementB',
  'statementC',
  'statementD',
  'correctAnswer',
  'explanation',
  'difficulty',
  'source',
  'sourceRef',
  'reviewStatus',
  'reviewNote',
] as const;

type FlatRow = Record<(typeof FLAT_COLUMNS)[number], string>;

function questionToFlatRow(q: Question): FlatRow {
  let correctStr = '';
  if (q.questionType === 'mcq') {
    correctStr = String(q.correctAnswer);
  } else if (q.questionType === 'true_false') {
    const ans = q.correctAnswer as TfAnswer;
    correctStr = [ans.a, ans.b, ans.c, ans.d].map((v) => (v ? 'D' : 'S')).join(',');
  } else if (q.shortAnswerConfig) {
    if (q.shortAnswerConfig.mode === 'select_count') {
      correctStr = q.shortAnswerConfig.items
        .filter((it) => it.isCorrect)
        .map((it) => it.id)
        .join(',');
    } else {
      correctStr = q.shortAnswerConfig.displayAnswer;
    }
  } else {
    correctStr = Array.isArray(q.correctAnswer)
      ? q.correctAnswer.join(',')
      : String(q.correctAnswer ?? '');
  }
  return {
    id: q.id,
    subject: q.subject,
    lesson: q.lesson,
    questionType: q.questionType,
    questionText: q.questionText,
    passage: q.passage ?? '',
    optionA: q.options?.A ?? '',
    optionB: q.options?.B ?? '',
    optionC: q.options?.C ?? '',
    optionD: q.options?.D ?? '',
    statementA: q.statements?.a ?? '',
    statementB: q.statements?.b ?? '',
    statementC: q.statements?.c ?? '',
    statementD: q.statements?.d ?? '',
    correctAnswer: correctStr,
    explanation: q.explanation,
    difficulty: q.difficulty,
    source: q.source,
    sourceRef: q.sourceRef,
    reviewStatus: q.reviewStatus,
    reviewNote: q.reviewNote ?? '',
  };
}

function escapeCsvCell(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportQuestionsToCsv(questions: Question[]): string {
  const header = FLAT_COLUMNS.join(',');
  const lines = questions.map((q) => {
    const flat = questionToFlatRow(q);
    return FLAT_COLUMNS.map((col) => escapeCsvCell(flat[col])).join(',');
  });
  return `\uFEFF${[header, ...lines].join('\r\n')}\r\n`;
}

export async function exportQuestionsToXlsx(questions: Question[]): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'THAI PHIEN QUIZ HUB - THPT Thai Phien';
  workbook.created = new Date();
  const sheet = workbook.addWorksheet('NganHangCauHoi');

  sheet.columns = FLAT_COLUMNS.map((key) => ({
    header: key,
    key,
    width:
      key === 'questionText' || key === 'passage' || key === 'explanation'
        ? 42
        : key.startsWith('option') || key.startsWith('statement') || key === 'reviewNote'
          ? 28
          : 16,
  }));

  sheet.getRow(1).font = { bold: true };
  for (const q of questions) {
    sheet.addRow(questionToFlatRow(q));
  }

  const out = await workbook.xlsx.writeBuffer();
  return Buffer.from(out);
}

export function parseCsvRecords(content: string): Record<string, string>[] {
  const text = content.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          currentField += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        currentField += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentField);
      currentField = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i += 1;
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else if (ch === '\n') {
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else {
      currentField += ch;
    }
  }
  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  const nonEmpty = rows.filter((r) => r.some((cell) => cell.trim().length > 0));
  if (nonEmpty.length < 2) return [];
  const headers = nonEmpty[0].map((h) => h.trim());

  return nonEmpty.slice(1).map((cells) => {
    const obj: Record<string, string> = {};
    for (let i = 0; i < headers.length; i += 1) {
      if (headers[i]) {
        obj[headers[i]] = (cells[i] ?? '').trim();
      }
    }
    return obj;
  });
}

function cellValueToString(val: ExcelJS.CellValue): string {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') return val.trim();
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (val instanceof Date) return val.toISOString();
  if (typeof val === 'object') {
    if ('richText' in val && Array.isArray(val.richText)) {
      return val.richText.map((r) => r.text).join('').trim();
    }
    if ('text' in val && typeof val.text === 'string') {
      return val.text.trim();
    }
    if ('result' in val && val.result !== undefined) {
      return cellValueToString(val.result as ExcelJS.CellValue);
    }
  }
  return String(val).trim();
}

export async function parseXlsxRecords(buffer: Buffer): Promise<Record<string, string>[]> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer as unknown as Parameters<ExcelJS.Xlsx['load']>[0]);
  const sheet = workbook.worksheets[0];
  if (!sheet || sheet.rowCount < 2) return [];

  const headerRow = sheet.getRow(1);
  const headers: string[] = [];
  headerRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
    headers[colNumber - 1] = cellValueToString(cell.value);
  });

  const records: Record<string, string>[] = [];
  for (let r = 2; r <= sheet.rowCount; r += 1) {
    const row = sheet.getRow(r);
    const obj: Record<string, string> = {};
    let hasValue = false;
    for (let c = 0; c < headers.length; c += 1) {
      const key = headers[c];
      if (!key) continue;
      const str = cellValueToString(row.getCell(c + 1).value);
      obj[key] = str;
      if (str.length > 0) hasValue = true;
    }
    if (hasValue) records.push(obj);
  }
  return records;
}

function normalizeSubject(raw: unknown, fallback: SubjectId): SubjectId {
  const val = String(raw ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFC');
  if (!val) return fallback;
  if (
    [
      'dia-ly-12',
      'dia-li-12',
      'dia_ly',
      'dia_li',
      'địa lý',
      'địa lí',
      'địa lý 12',
      'địa lí 12',
      'dia ly',
      'dia li',
    ].includes(val)
  ) {
    return 'dia-ly-12';
  }
  if (
    [
      'hoa-hoc-12',
      'hoa_hoc',
      'hóa học',
      'hoá học',
      'hóa học 12',
      'hoá học 12',
      'hoa hoc',
      'hoa hoc 12',
      'hóa 12',
      'hoá 12',
    ].includes(val)
  ) {
    return 'hoa-hoc-12';
  }
  if (
    [
      'sinh-hoc-12',
      'sinh_hoc',
      'sinh học',
      'sinh học 12',
      'sinh hoc',
      'sinh hoc 12',
      'sinh 12',
    ].includes(val)
  ) {
    return 'sinh-hoc-12';
  }
  if (
    ['lich-su-12', 'lich_su', 'lịch sử', 'lịch sử 12', 'lich su', 'lich su 12'].includes(val)
  ) {
    return 'lich-su-12';
  }
  return fallback;
}

function normalizeLesson(raw: unknown, subject: SubjectId): string {
  const val = String(raw ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFC');
  if (subject === 'lich-su-12') {
    if ((HISTORY_LESSON_IDS as string[]).includes(val)) return val;
    const digit = val.match(/^b(?:ài|ai)?\s*(\d+)$/);
    if (digit) {
      const mapped = `bai-${digit[1]}`;
      if ((HISTORY_LESSON_IDS as string[]).includes(mapped)) return mapped;
    }
    return val;
  }
  if (subject === 'hoa-hoc-12') {
    if ((CHEMISTRY_STATIC_LESSON_IDS as readonly string[]).includes(val)) return val;
    if (/^hoa-bai-\d{1,2}$/.test(val)) return val;
    const digit = val.match(/^(?:hoa[-\s]*)?b(?:ài|ai)?\s*(\d{1,2})$/);
    if (digit) return `hoa-bai-${digit[1]}`;
    return val || 'hoa-bai-1';
  }
  if (subject === 'sinh-hoc-12') {
    if ((BIOLOGY_STATIC_LESSON_IDS as readonly string[]).includes(val)) return val;
    if (/^sinh-bai-\d{1,2}$/.test(val)) return val;
    const digit = val.match(/^(?:sinh[-\s]*)?b(?:ài|ai)?\s*(\d{1,2})$/);
    if (digit) return `sinh-bai-${digit[1]}`;
    return val || 'sinh-bai-1';
  }

  if ((GEOGRAPHY_STATIC_LESSON_IDS as readonly string[]).includes(val)) return val;
  if (/^dia-bai-\d{1,2}$/.test(val)) return val;
  const digit = val.match(/^(?:dia[-\s]*)?b(?:ài|ai)?\s*(\d{1,2})$/);
  if (digit) return `dia-bai-${digit[1]}`;
  if (val.includes('lao động') || val.includes('lao dong') || val.includes('việc làm')) return 'dia-lao-dong';
  if (val.includes('đô thị') || val.includes('do thi')) return 'dia-do-thi-hoa';
  if (val.includes('chuyển dịch') || val.includes('cơ cấu kinh tế') || val.includes('co cau kinh te'))
    return 'dia-co-cau-kinh-te';
  if (val.includes('nông nghiệp') || val.includes('nong nghiep') || val.includes('trang trại'))
    return 'dia-nong-nghiep';
  if (val.includes('lâm') || val.includes('thủy sản') || val.includes('thuy san'))
    return 'dia-lam-thuy-san';
  if (val.includes('công nghiệp') || val.includes('cong nghiep')) return 'dia-cong-nghiep';
  if (val.includes('tự nhiên') || val.includes('tu nhien')) return 'dia-tu-nhien';
  if (val.includes('dân cư') || val.includes('dan cu')) return 'dia-dan-cu';
  if (val.includes('vùng') || val.includes('vung')) return 'dia-vung-kinh-te';
  if (val.includes('kinh tế') || val.includes('kinh te') || val.includes('ngành')) return 'dia-kinh-te';
  return val || 'dia-khac';
}

function normalizeQuestionType(raw: unknown): string {
  const val = String(raw ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFC');
  if (['mcq', 'trac_nghiem', 'trắc nghiệm', '4_lua_chon'].includes(val)) return 'mcq';
  if (['true_false', 'tf', 'dung_sai', 'đúng/sai', 'đúng sai'].includes(val)) return 'true_false';
  if (['short_answer', 'tra_loi_ngan', 'trả lời ngắn', 'tln'].includes(val)) return 'short_answer';
  return val;
}

function normalizeDifficulty(raw: unknown): string {
  const val = String(raw ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFC');
  if (['nhan_biet', 'nhận biết', 'nb'].includes(val)) return 'nhan_biet';
  if (['thong_hieu', 'thông hiểu', 'th'].includes(val)) return 'thong_hieu';
  if (['van_dung', 'vận dụng', 'vận dụng cao', 'vd'].includes(val)) return 'van_dung';
  return val;
}

function normalizeSource(raw: unknown): string {
  const val = String(raw ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFC');
  if (['de_cuong', 'đề cương', 'dc'].includes(val)) return 'de_cuong';
  if (['bo_sung', 'bổ sung', 'bổ sung (sgk kntt)', 'sgk', 'bs'].includes(val)) return 'bo_sung';
  return val;
}

function normalizeRawRecord(
  raw: Record<string, unknown>,
  defaultSubject: SubjectId,
): Record<string, unknown> {
  const subject = normalizeSubject(raw.subject, defaultSubject);
  const qType = normalizeQuestionType(raw.questionType);
  const hasFlatOptions = 'optionA' in raw || 'optionB' in raw || 'optionC' in raw || 'optionD' in raw;
  const hasFlatStatements =
    'statementA' in raw || 'statementB' in raw || 'statementC' in raw || 'statementD' in raw;

  const options =
    raw.options && typeof raw.options === 'object'
      ? raw.options
      : qType === 'mcq' && hasFlatOptions
        ? {
            A: String(raw.optionA ?? '').trim(),
            B: String(raw.optionB ?? '').trim(),
            C: String(raw.optionC ?? '').trim(),
            D: String(raw.optionD ?? '').trim(),
          }
        : null;

  const statements =
    raw.statements && typeof raw.statements === 'object'
      ? raw.statements
      : qType === 'true_false' && hasFlatStatements
        ? {
            a: String(raw.statementA ?? '').trim(),
            b: String(raw.statementB ?? '').trim(),
            c: String(raw.statementC ?? '').trim(),
            d: String(raw.statementD ?? '').trim(),
          }
        : null;

  const correctAnswer =
    qType === 'true_false'
      ? parseTfAnswerFlexible(raw.correctAnswer)
      : qType === 'short_answer'
        ? raw.correctAnswer
        : String(raw.correctAnswer ?? '')
            .trim()
            .toUpperCase();

  return {
    id: raw.id ? String(raw.id).trim() : undefined,
    subject,
    lesson: normalizeLesson(raw.lesson, subject),
    questionType: qType,
    questionText: String(raw.questionText ?? '').trim(),
    passage: raw.passage !== undefined && raw.passage !== null ? String(raw.passage) : null,
    options,
    statements,
    shortAnswerConfig:
      qType === 'short_answer' && raw.shortAnswerConfig && typeof raw.shortAnswerConfig === 'object'
        ? raw.shortAnswerConfig
        : null,
    media: Array.isArray(raw.media) ? raw.media : null,
    correctAnswer,
    explanation: String(raw.explanation ?? '').trim(),
    difficulty: normalizeDifficulty(raw.difficulty),
    source: normalizeSource(raw.source),
    sourceRef: raw.sourceRef ? String(raw.sourceRef).trim() : undefined,
    reviewStatus: raw.reviewStatus
      ? String(raw.reviewStatus).trim().toLowerCase()
      : 'approved',
    reviewNote: raw.reviewNote !== undefined && raw.reviewNote !== null ? String(raw.reviewNote) : null,
  };
}

export async function parseImportFile(
  filename: string,
  buffer: Buffer,
  existingIds: Set<string>,
  generateId: (subject: SubjectId, lesson: LessonId) => string | Promise<string>,
  defaultSubject: SubjectId = 'lich-su-12',
): Promise<ImportPreviewRow[]> {
  const ext = filename.toLowerCase().split('.').pop() ?? '';
  let rawRows: Record<string, unknown>[];

  if (ext === 'json') {
    const parsed = JSON.parse(buffer.toString('utf8'));
    if (Array.isArray(parsed)) {
      rawRows = parsed;
    } else if (parsed && Array.isArray(parsed.questions)) {
      rawRows = parsed.questions;
    } else {
      throw new Error('File JSON phải là một mảng câu hỏi (hoặc object chứa trường "questions").');
    }
  } else if (ext === 'csv') {
    rawRows = parseCsvRecords(buffer.toString('utf8'));
  } else if (ext === 'xlsx') {
    rawRows = await parseXlsxRecords(buffer);
  } else {
    throw new Error('Chỉ hỗ trợ định dạng file .json, .csv hoặc .xlsx.');
  }

  if (rawRows.length === 0) {
    throw new Error('File nhập không có dòng dữ liệu câu hỏi nào.');
  }

  const now = new Date().toISOString();
  const seenInFile = new Set<string>();
  const generatedCounters = new Map<string, number>();
  const generatedBases = new Map<string, string>();

  const out: ImportPreviewRow[] = [];
  for (let idx = 0; idx < rawRows.length; idx += 1) {
    const raw = rawRows[idx];
    const rowNumber = ext === 'json' ? idx + 1 : idx + 2;
    const normalized = normalizeRawRecord(raw, defaultSubject);
    const result = questionPayloadSchema.safeParse(normalized);
    const rawId = typeof normalized.id === 'string' ? normalized.id : '';

    if (!result.success) {
      out.push({
        rowNumber,
        id: rawId || `(Dòng ${rowNumber})`,
        action: 'error',
        errors: result.error.issues.map((issue) => issue.message),
      });
      continue;
    }

    let id = result.data.id;
    if (!id) {
      const counterKey = `${result.data.subject}:${result.data.lesson}`;
      let base = generatedBases.get(counterKey);
      if (!base) {
        base = await generateId(result.data.subject, result.data.lesson as LessonId);
        generatedBases.set(counterKey, base);
      }
      const count = generatedCounters.get(counterKey) ?? 0;
      const match = base.match(/^(.*)-(\d+)$/);
      id = match
        ? `${match[1]}-${String(Number.parseInt(match[2], 10) + count).padStart(3, '0')}`
        : `${base}-${count + 1}`;
      generatedCounters.set(counterKey, count + 1);
    }

    if (seenInFile.has(id)) {
      out.push({
        rowNumber,
        id,
        action: 'error',
        errors: [`Trùng ID "${id}" ngay trong file nhập.`],
      });
      continue;
    }
    seenInFile.add(id);

    const question = buildNormalizedQuestion(result.data, id, {
      createdAt: now,
      updatedAt: now,
    });
    out.push({
      rowNumber,
      id,
      action: existingIds.has(id) ? 'update' : 'create',
      errors: [],
      question,
    });
  }
  return out;
}
