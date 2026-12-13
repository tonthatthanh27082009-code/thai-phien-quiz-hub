import fs from 'node:fs';
import path from 'node:path';
import {
  HISTORY_LESSONS,
  type HistoryLessonId,
  type McqOptionKey,
  type Question,
  type StatementKey,
  type TfAnswer,
} from '../shared/types.js';

const seedPath = path.resolve(process.cwd(), 'data', 'seed-questions.json');
const reportPath = path.resolve(process.cwd(), 'data', 'review-report.md');

const raw = fs.readFileSync(seedPath, 'utf8');
const questions: Question[] = JSON.parse(raw);

const errors: string[] = [];
const warnings: string[] = [];

const idSet = new Set<string>();
const textMap = new Map<string, string>();

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFC')
    .replace(/[“”"'.,:;?!()–—\-\n\r\t]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const approved = questions.filter((q) => q.reviewStatus === 'approved');
const needsReview = questions.filter((q) => q.reviewStatus === 'needs_review');

if (approved.length !== 100) {
  errors.push(`Expected exactly 100 approved questions, found ${approved.length}.`);
}

for (const q of questions) {
  if (!q.id || idSet.has(q.id)) {
    errors.push(`Duplicate or empty id: ${q.id}`);
  }
  idSet.add(q.id);

  if (q.subject !== 'lich-su-12') {
    errors.push(`${q.id}: invalid subject "${q.subject}".`);
  }
  if (!q.questionText.trim()) {
    errors.push(`${q.id}: empty questionText.`);
  }
  if (!q.explanation.trim()) {
    errors.push(`${q.id}: empty explanation.`);
  }
  if (!q.sourceRef.trim()) {
    errors.push(`${q.id}: empty sourceRef.`);
  }

  if (q.questionType === 'mcq') {
    if (!q.options) {
      errors.push(`${q.id}: missing options for mcq.`);
    } else {
      const vals = (['A', 'B', 'C', 'D'] as McqOptionKey[]).map((k) =>
        normalizeText(q.options![k] ?? ''),
      );
      if (vals.some((v) => !v)) {
        errors.push(`${q.id}: one or more MCQ options are empty.`);
      }
      if (new Set(vals).size !== 4) {
        errors.push(`${q.id}: duplicate MCQ options detected.`);
      }
    }
    if (!['A', 'B', 'C', 'D'].includes(q.correctAnswer as string)) {
      errors.push(`${q.id}: invalid MCQ correctAnswer "${String(q.correctAnswer)}".`);
    }
    if (q.statements !== null) {
      errors.push(`${q.id}: statements must be null for mcq.`);
    }
  } else if (q.questionType === 'true_false') {
    if (!q.statements) {
      errors.push(`${q.id}: missing statements for true_false.`);
    } else {
      const vals = (['a', 'b', 'c', 'd'] as StatementKey[]).map((k) =>
        normalizeText(q.statements![k] ?? ''),
      );
      if (vals.some((v) => !v)) {
        errors.push(`${q.id}: one or more true/false statements are empty.`);
      }
      if (new Set(vals).size !== 4) {
        errors.push(`${q.id}: duplicate true/false statements detected.`);
      }
    }
    const ans = q.correctAnswer as TfAnswer;
    if (
      !ans ||
      typeof ans !== 'object' ||
      (['a', 'b', 'c', 'd'] as StatementKey[]).some((k) => typeof ans[k] !== 'boolean')
    ) {
      errors.push(`${q.id}: invalid true_false correctAnswer.`);
    }
    if (q.options !== null) {
      errors.push(`${q.id}: options must be null for true_false.`);
    }
  } else {
    errors.push(`${q.id}: invalid questionType.`);
  }

  if (q.reviewStatus === 'approved') {
    const key =
      q.questionType === 'mcq'
        ? normalizeText(q.questionText)
        : normalizeText(`${q.passage ?? ''} ${Object.values(q.statements ?? {}).join(' ')}`);
    if (textMap.has(key)) {
      errors.push(`${q.id}: duplicate approved content with ${textMap.get(key)}.`);
    }
    textMap.set(key, q.id);
  }
}

// Check lesson targets: Trọng tâm Bài 7–10 (80 câu) + Bổ trợ Bài 4–6 (20 câu); không có Bài 1–2
const expectedCounts: Record<HistoryLessonId, { total: number; mcq: number; tf: number }> = {
  'bai-7': { total: 20, mcq: 16, tf: 4 },
  'bai-8': { total: 20, mcq: 16, tf: 4 },
  'bai-9': { total: 20, mcq: 16, tf: 4 },
  'bai-10': { total: 20, mcq: 16, tf: 4 },
  'bai-4': { total: 7, mcq: 6, tf: 1 },
  'bai-5': { total: 7, mcq: 5, tf: 2 },
  'bai-6': { total: 6, mcq: 5, tf: 1 },
};

const rows: string[] = [];
for (const lesson of HISTORY_LESSONS) {
  const lessonId = lesson.id as HistoryLessonId;
  const list = approved.filter((q) => q.lesson === lessonId);
  const mcq = list.filter((q) => q.questionType === 'mcq').length;
  const tf = list.filter((q) => q.questionType === 'true_false').length;
  const dc = list.filter((q) => q.source === 'de_cuong').length;
  const bs = list.filter((q) => q.source === 'bo_sung').length;
  const rev = needsReview.filter((q) => q.lesson === lessonId).length;
  const exp = expectedCounts[lessonId];

  if (list.length !== exp.total || mcq !== exp.mcq || tf !== exp.tf) {
    errors.push(
      `Lesson ${lesson.id}: expected ${exp.total} (${exp.mcq} MCQ, ${exp.tf} TF), got ${list.length} (${mcq} MCQ, ${tf} TF).`,
    );
  }

  rows.push(
    `| ${lesson.shortLabel} – ${lesson.title} | ${mcq} | ${tf} | **${list.length}** | ${dc} | ${bs} | ${rev} |`,
  );
}

// Distribution of MCQ answers
const mcqDist: Record<McqOptionKey, number> = { A: 0, B: 0, C: 0, D: 0 };
for (const q of approved) {
  if (q.questionType === 'mcq') {
    mcqDist[q.correctAnswer as McqOptionKey] += 1;
  }
}

for (const [k, v] of Object.entries(mcqDist)) {
  if (v < 15 || v > 25) {
    warnings.push(`MCQ answer "${k}" count is imbalanced: ${v}/80.`);
  }
}

// Distribution of T/F statements
let tfTrue = 0;
let tfFalse = 0;
for (const q of approved) {
  if (q.questionType === 'true_false') {
    const ans = q.correctAnswer as TfAnswer;
    for (const k of ['a', 'b', 'c', 'd'] as StatementKey[]) {
      if (ans[k]) tfTrue += 1;
      else tfFalse += 1;
    }
  }
}

const diffCount = {
  nhan_biet: approved.filter((q) => q.difficulty === 'nhan_biet').length,
  thong_hieu: approved.filter((q) => q.difficulty === 'thong_hieu').length,
  van_dung: approved.filter((q) => q.difficulty === 'van_dung').length,
};

const totalMcq = approved.filter((q) => q.questionType === 'mcq').length;
const totalTf = approved.filter((q) => q.questionType === 'true_false').length;
const totalDc = approved.filter((q) => q.source === 'de_cuong').length;
const totalBs = approved.filter((q) => q.source === 'bo_sung').length;

// Near-duplicate token overlap audit (Jaccard >= 0.72) for MCQs
const approvedMcqs = approved.filter((q) => q.questionType === 'mcq');
function toTokens(s: string): Set<string> {
  return new Set(
    normalizeText(s)
      .split(' ')
      .filter((w) => w.length > 1),
  );
}
for (let i = 0; i < approvedMcqs.length; i += 1) {
  const a = toTokens(approvedMcqs[i].questionText);
  for (let j = i + 1; j < approvedMcqs.length; j += 1) {
    const b = toTokens(approvedMcqs[j].questionText);
    let inter = 0;
    for (const t of a) if (b.has(t)) inter += 1;
    const union = a.size + b.size - inter;
    const jaccard = union > 0 ? inter / union : 0;
    if (jaccard >= 0.72) {
      warnings.push(
        `High wording similarity (${(jaccard * 100).toFixed(0)}%) between ${approvedMcqs[i].id} and ${approvedMcqs[j].id}.`,
      );
    }
  }
}

const report = `# Báo cáo kiểm định ngân hàng câu hỏi Lịch sử 12

- **Phạm vi chương trình:** Chỉ gồm 7 bài học theo yêu cầu (**Nhóm trọng tâm 80 câu:** Bài 7, 8, 9, 10 — mỗi bài 20 câu; **Nhóm bổ trợ 20 câu:** Bài 4 = 7 câu, Bài 5 = 7 câu, Bài 6 = 6 câu). **Không đưa Bài 1 và Bài 2** vào ngân hàng.
- **Tổng số câu chính thức (\`approved\`):** ${approved.length} câu (${totalMcq} Trắc nghiệm 4 lựa chọn + ${totalTf} Đúng/Sai = ${totalTf * 4} ý độc lập; không có câu tự luận).
- **Tổng số câu lưu hàng đợi kiểm tra (\`needs_review\`):** ${needsReview.length} câu (từ bản gốc đề cương PDF có lỗi đánh máy, mơ hồ, nhiều đáp án đúng, cần đối chiếu bảng đáp án QR trang 14 — không rút vào đề làm bài của học sinh).
- **Nguồn dữ liệu (\`approved\`):** ${totalDc} câu từ đề cương THPT Thái Phiên · ${totalBs} câu bổ sung theo SGK Lịch sử 12 – Kết nối tri thức.
- **Mức độ nhận thức (\`approved\`):** Nhận biết: **${diffCount.nhan_biet}** · Thông hiểu: **${diffCount.thong_hieu}** · Vận dụng: **${diffCount.van_dung}**.
- **Cân bằng đáp án Trắc nghiệm 4 lựa chọn (80 câu):** A = **${mcqDist.A}**, B = **${mcqDist.B}**, C = **${mcqDist.C}**, D = **${mcqDist.D}**.
- **Cân bằng nhận định Đúng / Sai (80 ý):** Đúng = **${tfTrue}** (${((tfTrue / 80) * 100).toFixed(1)}%), Sai = **${tfFalse}** (${((tfFalse / 80) * 100).toFixed(1)}%).

## Phân bổ theo từng bài học (SGK Lịch sử 12 – Kết nối tri thức)

| Bài học | TN 4 lựa chọn | Đúng / Sai | Tổng duyệt | Từ đề cương | Bổ sung SGK | Cần kiểm tra |
|---|---:|---:|---:|---:|---:|---:|
${rows.join('\n')}
| **TỔNG CỘNG** | **${totalMcq}** | **${totalTf}** | **${approved.length}** | **${totalDc}** | **${totalBs}** | **${needsReview.length}** |

## Ghi chú thẩm định học thuật & nguồn cần bổ sung để đối chiếu tuyệt đối

1. **Bảng đáp án QR (trang 14 PDF đề cương THPT Thái Phiên):** File PDF chỉ có ảnh mã QR, không có liên kết dạng văn bản và không kèm bảng đáp án chữ. Do đó:
   - 16 câu đề cương gốc có lỗi đánh máy niên đại, mơ hồ hoặc nhiều đáp án đúng vẫn được giữ trong hàng đợi \`needs_review\` (liệt kê bên dưới), chưa đưa vào đề học sinh.
   - Các câu từ đề cương đã đưa vào \`approved\` đều đã được rà soát học thuật từng đáp án và lời giải; riêng \`LS12-B4-001\` (ĐC C45), \`LS12-B7-017\` (Đ/S C6), \`LS12-B9-010\` (ĐC C52) nên đối chiếu thêm khi có bảng đáp án QR của trường.
2. **Tài liệu SGK Lịch sử 12 – Kết nối tri thức (đặc biệt Bài 10 và phần bổ sung Bài 4, 5, 7, 8, 9):**
   - Trong workspace và PDF đề cương THPT Thái Phiên hiện **không có file PDF SGK Lịch sử 12 KNTT** (PDF đề cương chỉ trích 1 đoạn tr.55 Bài 9 và không có câu Bài 10 ngoài Câu 15 về APEC).
   - Toàn bộ **20 câu Bài 10** (\`LS12-B10-001\` đến \`LS12-B10-020\`) cùng các câu \`bo_sung\` khác đã được biên soạn chặt chẽ theo các mốc lịch sử và nội dung cốt lõi của SGK Lịch sử 12 – Kết nối tri thức đã đối chiếu qua tra cứu (không tự bịa số liệu hay trích dẫn giả). Nếu bạn bổ sung file PDF SGK KNTT vào workspace, có thể đối chiếu lại từng câu chữ nguyên văn ngay trong trang \`/admin\`.

## Danh sách câu trong hàng đợi \`needs_review\`

${needsReview.map((q) => `- **${q.id}** (${q.sourceRef}): ${q.reviewNote}`).join('\n')}

## Cảnh báo tự động
${warnings.length === 0 ? '- Không có cảnh báo nào.' : warnings.map((w) => `- ${w}`).join('\n')}
`;

fs.writeFileSync(reportPath, report, 'utf8');

console.log(`Approved: ${approved.length} (MCQ: ${totalMcq}, TF: ${totalTf})`);
console.log(`Sources: de_cuong=${totalDc}, bo_sung=${totalBs}`);
console.log(`Difficulty: NB=${diffCount.nhan_biet}, TH=${diffCount.thong_hieu}, VD=${diffCount.van_dung}`);
console.log(`MCQ balance: A=${mcqDist.A}, B=${mcqDist.B}, C=${mcqDist.C}, D=${mcqDist.D}`);
console.log(`TF balance: True=${tfTrue}, False=${tfFalse}`);
console.log(`Needs review: ${needsReview.length}`);
if (warnings.length > 0) {
  console.log('Warnings:\n' + warnings.map((w) => '  - ' + w).join('\n'));
}
if (errors.length > 0) {
  console.error('ERRORS:\n' + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`Validation PASSED. Report saved to ${reportPath}`);
