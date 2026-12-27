import { Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  DIFFICULTY_LABELS,
  getLessonsBySubject,
  SOURCE_LABELS,
  SUBJECTS,
  type DifficultyLevel,
  type LessonId,
  type McqOptionKey,
  type Question,
  type QuestionSource,
  type QuestionType,
  type ReviewStatus,
  type ShortAnswerConfig,
  type ShortAnswerMode,
  type ShortAnswerSelectItemDetail,
  type StatementKey,
  type SubjectId,
  type TfAnswer,
} from '@shared/types';
import { ApiError } from '../lib/api';

interface QuestionFormModalProps {
  open: boolean;
  defaultSubject: SubjectId;
  editingQuestion: Question | null;
  onClose: () => void;
  onSave: (payload: Record<string, unknown>, existingId: string | null) => Promise<void>;
}

const MCQ_KEYS: McqOptionKey[] = ['A', 'B', 'C', 'D'];
const STMT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

function getDefaultLessonForSubject(subj: SubjectId): LessonId {
  const list = getLessonsBySubject(subj);
  if (list[0]) return list[0].id;
  if (subj === 'dia-ly-12') return 'dia-lao-dong';
  if (subj === 'hoa-hoc-12') return 'hoa-bai-1';
  if (subj === 'sinh-hoc-12') return 'sinh-bai-1';
  return 'bai-7';
}

export function QuestionFormModal({
  open,
  defaultSubject,
  editingQuestion,
  onClose,
  onSave,
}: QuestionFormModalProps) {
  const [id, setId] = useState('');
  const [subject, setSubject] = useState<SubjectId>(defaultSubject);
  const [lesson, setLesson] = useState<LessonId>(getDefaultLessonForSubject(defaultSubject));
  const [questionType, setQuestionType] = useState<QuestionType>('mcq');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('nhan_biet');
  const [source, setSource] = useState<QuestionSource>('de_cuong');
  const [sourceRef, setSourceRef] = useState('');
  const [reviewStatus, setReviewStatus] = useState<ReviewStatus>('approved');
  const [reviewNote, setReviewNote] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [passage, setPassage] = useState('');
  const [options, setOptions] = useState({ A: '', B: '', C: '', D: '' });
  const [mcqCorrect, setMcqCorrect] = useState<McqOptionKey>('A');
  const [statements, setStatements] = useState({ a: '', b: '', c: '', d: '' });
  const [tfCorrect, setTfCorrect] = useState<TfAnswer>({
    a: true,
    b: false,
    c: true,
    d: false,
  });

  // Short Answer states
  const [shortMode, setShortMode] = useState<ShortAnswerMode>('calculation');
  const [calcExpected, setCalcExpected] = useState('');
  const [calcTolerance, setCalcTolerance] = useState('0.01');
  const [calcUnit, setCalcUnit] = useState('');
  const [calcRounding, setCalcRounding] = useState('');
  const [calcDisplay, setCalcDisplay] = useState('');
  const [selectPromptLabel, setSelectPromptLabel] = useState('');
  const [selectFormat, setSelectFormat] = useState<'count' | 'sequence'>('count');
  const [selectItems, setSelectItems] = useState<ShortAnswerSelectItemDetail[]>([
    { id: '1', label: '', isCorrect: true, explanation: '' },
    { id: '2', label: '', isCorrect: false, explanation: '' },
  ]);
  const [textAcceptable, setTextAcceptable] = useState('');
  const [textDisplay, setTextDisplay] = useState('');
  const [textPlaceholder, setTextPlaceholder] = useState('');

  const [explanation, setExplanation] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (editingQuestion) {
      setId(editingQuestion.id);
      setSubject(editingQuestion.subject);
      setLesson(editingQuestion.lesson);
      setQuestionType(editingQuestion.questionType);
      setDifficulty(editingQuestion.difficulty);
      setSource(editingQuestion.source);
      setSourceRef(editingQuestion.sourceRef);
      setReviewStatus(editingQuestion.reviewStatus);
      setReviewNote(editingQuestion.reviewNote ?? '');
      setQuestionText(editingQuestion.questionText);
      setPassage(editingQuestion.passage ?? '');
      setOptions(editingQuestion.options ?? { A: '', B: '', C: '', D: '' });
      setMcqCorrect(
        editingQuestion.questionType === 'mcq'
          ? (editingQuestion.correctAnswer as McqOptionKey)
          : 'A',
      );
      setStatements(editingQuestion.statements ?? { a: '', b: '', c: '', d: '' });
      setTfCorrect(
        editingQuestion.questionType === 'true_false'
          ? (editingQuestion.correctAnswer as TfAnswer)
          : { a: true, b: false, c: true, d: false },
      );

      const cfg = editingQuestion.shortAnswerConfig;
      if (cfg) {
        setShortMode(cfg.mode);
        if (cfg.mode === 'calculation') {
          setCalcExpected(String(cfg.expectedNumber));
          setCalcTolerance(String(cfg.tolerance));
          setCalcUnit(cfg.unit ?? '');
          setCalcRounding(cfg.roundingNote ?? '');
          setCalcDisplay(cfg.displayAnswer);
        } else if (cfg.mode === 'select_count') {
          setSelectPromptLabel(cfg.promptLabel ?? '');
          setSelectFormat(cfg.resultFormat ?? 'count');
          setSelectItems(cfg.items.map((it) => ({ ...it })));
        } else {
          setTextAcceptable(cfg.acceptableAnswers.join('\n'));
          setTextDisplay(cfg.displayAnswer);
          setTextPlaceholder(cfg.placeholder ?? '');
        }
      } else {
        setShortMode('calculation');
        setCalcExpected('');
        setCalcTolerance('0.01');
        setCalcUnit('');
        setCalcRounding('');
        setCalcDisplay('');
        setSelectPromptLabel('');
        setSelectFormat('count');
        setSelectItems([
          { id: '1', label: '', isCorrect: true, explanation: '' },
          { id: '2', label: '', isCorrect: false, explanation: '' },
        ]);
        setTextAcceptable('');
        setTextDisplay('');
        setTextPlaceholder('');
      }
      setExplanation(editingQuestion.explanation);
    } else {
      setId('');
      setSubject(defaultSubject);
      setLesson(getDefaultLessonForSubject(defaultSubject));
      setQuestionType('mcq');
      setDifficulty('nhan_biet');
      setSource('bo_sung');
      setSourceRef('');
      setReviewStatus('approved');
      setReviewNote('');
      setQuestionText('');
      setPassage('');
      setOptions({ A: '', B: '', C: '', D: '' });
      setMcqCorrect('A');
      setStatements({ a: '', b: '', c: '', d: '' });
      setTfCorrect({ a: true, b: false, c: true, d: false });
      setShortMode('calculation');
      setCalcExpected('');
      setCalcTolerance('0.01');
      setCalcUnit('');
      setCalcRounding('');
      setCalcDisplay('');
      setSelectPromptLabel('');
      setSelectFormat('count');
      setSelectItems([
        { id: '1', label: '', isCorrect: true, explanation: '' },
        { id: '2', label: '', isCorrect: false, explanation: '' },
      ]);
      setTextAcceptable('');
      setTextDisplay('');
      setTextPlaceholder('');
      setExplanation('');
    }
  }, [defaultSubject, editingQuestion, open]);

  if (!open) return null;

  const subjectLessons = getLessonsBySubject(subject);
  const hasCurrentLessonInList = subjectLessons.some((l) => l.id === lesson);

  function handleSubjectChange(nextSubject: SubjectId) {
    setSubject(nextSubject);
    const nextList = getLessonsBySubject(nextSubject);
    if (!nextList.some((l) => l.id === lesson)) {
      setLesson(getDefaultLessonForSubject(nextSubject));
    }
  }

  function buildShortAnswerConfigPayload(): ShortAnswerConfig | null {
    if (questionType !== 'short_answer') return null;
    if (shortMode === 'calculation') {
      const expectedNumber = Number.parseFloat(calcExpected.replace(',', '.'));
      const tolerance = Number.parseFloat(calcTolerance.replace(',', '.'));
      if (!Number.isFinite(expectedNumber)) {
        throw new Error('Giá trị đáp án số không hợp lệ.');
      }
      return {
        mode: 'calculation',
        expectedNumber,
        tolerance: Number.isFinite(tolerance) && tolerance >= 0 ? tolerance : 0.01,
        ...(calcUnit.trim() ? { unit: calcUnit.trim() } : {}),
        ...(calcRounding.trim() ? { roundingNote: calcRounding.trim() } : {}),
        displayAnswer: calcDisplay.trim() || calcExpected.trim(),
      };
    }
    if (shortMode === 'select_count') {
      const cleanItems = selectItems
        .map((it, idx) => ({
          id: it.id.trim() || String(idx + 1),
          label: it.label.trim(),
          isCorrect: Boolean(it.isCorrect),
          explanation: it.explanation.trim(),
        }))
        .filter((it) => it.label.length > 0);
      if (cleanItems.length < 2) {
        throw new Error('Câu đếm & nhận diện cần ít nhất 2 mục có nội dung.');
      }
      if (cleanItems.some((it) => it.explanation.length < 2)) {
        throw new Error('Mỗi mục lựa chọn cần có giải thích riêng (ít nhất 2 kí tự).');
      }
      return {
        mode: 'select_count',
        ...(selectPromptLabel.trim() ? { promptLabel: selectPromptLabel.trim() } : {}),
        resultFormat: selectFormat,
        items: cleanItems,
      };
    }
    const acceptable = textAcceptable
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (acceptable.length === 0) {
      throw new Error('Cần ít nhất 1 đáp án chấp nhận (mỗi dòng 1 cách viết).');
    }
    return {
      mode: 'text',
      acceptableAnswers: acceptable,
      displayAnswer: textDisplay.trim() || acceptable[0],
      ...(textPlaceholder.trim() ? { placeholder: textPlaceholder.trim() } : {}),
      caseSensitive: false,
    };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const shortAnswerConfig = buildShortAnswerConfigPayload();
      const derivedCorrect =
        questionType === 'mcq'
          ? mcqCorrect
          : questionType === 'true_false'
            ? tfCorrect
            : shortAnswerConfig?.mode === 'select_count'
              ? shortAnswerConfig.items.filter((i) => i.isCorrect).map((i) => i.id)
              : (shortAnswerConfig?.displayAnswer ?? '');

      const payload: Record<string, unknown> = {
        ...(id.trim() ? { id: id.trim() } : {}),
        subject,
        lesson,
        questionType,
        questionText: questionText.trim(),
        passage: passage.trim() || null,
        options: questionType === 'mcq' ? options : null,
        statements: questionType === 'true_false' ? statements : null,
        shortAnswerConfig,
        media: editingQuestion?.media ?? null,
        correctAnswer: derivedCorrect,
        explanation: explanation.trim(),
        difficulty,
        source,
        sourceRef: sourceRef.trim() || undefined,
        reviewStatus,
        reviewNote: reviewNote.trim() || null,
      };
      await onSave(payload, editingQuestion ? editingQuestion.id : null);
      onClose();
    } catch (err) {
      setError(
        err instanceof ApiError || err instanceof Error
          ? err.message
          : 'Không thể lưu câu hỏi. Vui lòng kiểm tra.',
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="question-form-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 id="question-form-title" className="text-base font-bold text-slate-900 sm:text-lg">
            {editingQuestion ? `Chỉnh sửa câu hỏi (${editingQuestion.id})` : 'Thêm câu hỏi mới'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Đóng"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Môn học</label>
              <select
                value={subject}
                onChange={(e) => handleSubjectChange(e.target.value as SubjectId)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Mã câu hỏi (để trống để tự sinh)
              </label>
              <input
                type="text"
                value={id}
                disabled={Boolean(editingQuestion)}
                onChange={(e) => setId(e.target.value)}
                placeholder={
                  subject === 'dia-ly-12'
                    ? 'VD: DL12-TN-001'
                    : subject === 'hoa-hoc-12'
                      ? 'VD: HH12-B1-001'
                      : subject === 'sinh-hoc-12'
                        ? 'VD: SH12-B01-001'
                        : 'VD: LS12-B10-021'
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700">
                Bài học / Chủ đề
              </label>
              <select
                value={lesson}
                onChange={(e) => setLesson(e.target.value as LessonId)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {!hasCurrentLessonInList && <option value={lesson}>{lesson}</option>}
                {subjectLessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.shortLabel} – {l.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Loại câu hỏi</label>
              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value as QuestionType)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="mcq">Trắc nghiệm 4 lựa chọn</option>
                <option value="true_false">Đúng / Sai (4 ý a, b, c, d)</option>
                <option value="short_answer">Trả lời ngắn</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Mức độ</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {(Object.keys(DIFFICULTY_LABELS) as DifficultyLevel[]).map((k) => (
                  <option key={k} value={k}>
                    {DIFFICULTY_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Nguồn</label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as QuestionSource)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {(Object.keys(SOURCE_LABELS) as QuestionSource[]).map((k) => (
                  <option key={k} value={k}>
                    {SOURCE_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Trạng thái duyệt</label>
              <select
                value={reviewStatus}
                onChange={(e) => setReviewStatus(e.target.value as ReviewStatus)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="approved">Đã duyệt (đưa vào ngân hàng)</option>
                <option value="needs_review">Cần kiểm tra (tạm ẩn khỏi luyện tập)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Tham chiếu nguồn</label>
            <input
              type="text"
              value={sourceRef}
              onChange={(e) => setSourceRef(e.target.value)}
              placeholder={
                subject === 'dia-ly-12'
                  ? 'VD: Đề cương Địa lý 12 THPT Thái Phiên hoặc SGK Địa lí 12'
                  : subject === 'hoa-hoc-12'
                    ? 'VD: Đề MH CK1 Hóa 12 – Đề 1 – Phần I – Câu 1'
                    : subject === 'sinh-hoc-12'
                      ? 'VD: Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 1'
                      : 'VD: Đề cương Lịch sử 12 THPT Thái Phiên hoặc SGK KNTT Bài 10'
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Nội dung câu hỏi * (hỗ trợ KaTeX $...$)
            </label>
            <textarea
              rows={3}
              required
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Đoạn tư liệu / bảng số liệu (tùy chọn)
            </label>
            <textarea
              rows={2}
              value={passage}
              onChange={(e) => setPassage(e.target.value)}
              placeholder="Dán đoạn tư liệu ngắn nếu có..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          {editingQuestion?.media && editingQuestion.media.length > 0 && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-700">
                Hình ảnh / sơ đồ đính kèm ({editingQuestion.media.length})
              </p>
              <div className="mt-2 flex flex-wrap gap-3">
                {editingQuestion.media.map((m, idx) => (
                  <figure key={idx} className="max-w-xs space-y-1">
                    <img
                      src={m.url}
                      alt={m.alt}
                      className="max-h-40 rounded-lg border border-slate-200 bg-white p-1"
                    />
                    {m.caption && (
                      <figcaption className="text-[11px] text-slate-500">{m.caption}</figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}

          {questionType === 'mcq' && (
            <div className="space-y-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Các phương án A, B, C, D & đáp án đúng
                </span>
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-slate-600">Đáp án đúng:</span>
                  {MCQ_KEYS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setMcqCorrect(k)}
                      className={`h-7 w-7 rounded-md border text-xs font-bold ${
                        mcqCorrect === k
                          ? 'border-accent bg-accent text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>
              {MCQ_KEYS.map((k) => (
                <div key={k} className="flex items-center gap-2">
                  <span className="w-6 text-center text-xs font-bold text-slate-700">{k}.</span>
                  <input
                    type="text"
                    required
                    value={options[k]}
                    onChange={(e) => setOptions((prev) => ({ ...prev, [k]: e.target.value }))}
                    placeholder={`Nội dung phương án ${k}`}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                  />
                </div>
              ))}
            </div>
          )}

          {questionType === 'true_false' && (
            <div className="space-y-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="block text-xs font-semibold text-slate-800">
                Bốn nhận định a, b, c, d & đáp án Đúng/Sai từng ý
              </span>
              {STMT_KEYS.map((k) => (
                <div key={k} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <span className="w-6 shrink-0 text-xs font-bold text-slate-700">{k})</span>
                  <input
                    type="text"
                    required
                    value={statements[k]}
                    onChange={(e) => setStatements((prev) => ({ ...prev, [k]: e.target.value }))}
                    placeholder={`Nội dung ý ${k})`}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                  />
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => setTfCorrect((prev) => ({ ...prev, [k]: true }))}
                      className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
                        tfCorrect[k]
                          ? 'border-accent bg-accent text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      Đúng
                    </button>
                    <button
                      type="button"
                      onClick={() => setTfCorrect((prev) => ({ ...prev, [k]: false }))}
                      className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
                        !tfCorrect[k]
                          ? 'border-accent bg-accent text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      Sai
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {questionType === 'short_answer' && (
            <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800">Cấu hình Trả lời ngắn</span>
                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold">
                  {(
                    [
                      { id: 'calculation', label: 'A. Tính toán' },
                      { id: 'select_count', label: 'B. Đếm & nhận diện' },
                      { id: 'text', label: 'C. Kiến thức ngắn' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setShortMode(m.id)}
                      className={`rounded-md px-2.5 py-1 ${
                        shortMode === m.id ? 'bg-accent text-white' : 'text-slate-600'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {shortMode === 'calculation' && (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Giá trị số đúng *
                    </label>
                    <input
                      type="text"
                      required
                      value={calcExpected}
                      onChange={(e) => setCalcExpected(e.target.value)}
                      placeholder="VD: 1.56"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Sai số cho phép (tolerance)
                    </label>
                    <input
                      type="text"
                      value={calcTolerance}
                      onChange={(e) => setCalcTolerance(e.target.value)}
                      placeholder="VD: 0.01"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">Đơn vị</label>
                    <input
                      type="text"
                      value={calcUnit}
                      onChange={(e) => setCalcUnit(e.target.value)}
                      placeholder="VD: g, kg, V, %"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Đáp án hiển thị
                    </label>
                    <input
                      type="text"
                      value={calcDisplay}
                      onChange={(e) => setCalcDisplay(e.target.value)}
                      placeholder="VD: 1,56"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700">
                      Ghi chú làm tròn
                    </label>
                    <input
                      type="text"
                      value={calcRounding}
                      onChange={(e) => setCalcRounding(e.target.value)}
                      placeholder="VD: Làm tròn kết quả đến hàng phần trăm"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                  </div>
                </div>
              )}

              {shortMode === 'select_count' && (
                <div className="space-y-2.5">
                  <div className="grid gap-2 sm:grid-cols-3">
                    <input
                      type="text"
                      value={selectPromptLabel}
                      onChange={(e) => setSelectPromptLabel(e.target.value)}
                      placeholder="Hướng dẫn chọn (VD: Chọn tất cả chất phản ứng với NaOH)"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:col-span-2"
                    />
                    <select
                      value={selectFormat}
                      onChange={(e) => setSelectFormat(e.target.value as 'count' | 'sequence')}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    >
                      <option value="count">Đếm số lượng</option>
                      <option value="sequence">Dãy mã số (123...)</option>
                    </select>
                  </div>

                  {selectItems.map((it, idx) => (
                    <div
                      key={idx}
                      className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={it.id}
                          onChange={(e) =>
                            setSelectItems((prev) =>
                              prev.map((row, i) => (i === idx ? { ...row, id: e.target.value } : row)),
                            )
                          }
                          placeholder="Mã"
                          className="w-14 rounded border border-slate-300 px-2 py-1 text-xs"
                        />
                        <input
                          type="text"
                          required
                          value={it.label}
                          onChange={(e) =>
                            setSelectItems((prev) =>
                              prev.map((row, i) =>
                                i === idx ? { ...row, label: e.target.value } : row,
                              ),
                            )
                          }
                          placeholder="Tên chất / nhận định..."
                          className="min-w-0 flex-1 rounded border border-slate-300 px-2.5 py-1 text-xs"
                        />
                        <label className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                          <input
                            type="checkbox"
                            checked={it.isCorrect}
                            onChange={(e) =>
                              setSelectItems((prev) =>
                                prev.map((row, i) =>
                                  i === idx ? { ...row, isCorrect: e.target.checked } : row,
                                ),
                              )
                            }
                          />
                          Đúng
                        </label>
                        {selectItems.length > 2 && (
                          <button
                            type="button"
                            onClick={() =>
                              setSelectItems((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="rounded p-1 text-red-600 hover:bg-red-50"
                            aria-label="Xóa mục"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        required
                        value={it.explanation}
                        onChange={(e) =>
                          setSelectItems((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, explanation: e.target.value } : row,
                            ),
                          )
                        }
                        placeholder="Giải thích riêng cho mục này (vì sao thỏa mãn / không thỏa mãn)..."
                        className="w-full rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs"
                      />
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      setSelectItems((prev) => [
                        ...prev,
                        { id: String(prev.length + 1), label: '', isCorrect: false, explanation: '' },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Thêm mục lựa chọn
                  </button>
                </div>
              )}

              {shortMode === 'text' && (
                <div className="space-y-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Các đáp án chấp nhận (mỗi dòng 1 cách viết tương đương) *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={textAcceptable}
                      onChange={(e) => setTextAcceptable(e.target.value)}
                      placeholder={'CH5N\nCH3NH2\nmethylamine'}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={textDisplay}
                      onChange={(e) => setTextDisplay(e.target.value)}
                      placeholder="Đáp án hiển thị (VD: $\text{CH}_3\text{NH}_2$)"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={textPlaceholder}
                      onChange={(e) => setTextPlaceholder(e.target.value)}
                      placeholder="Gợi ý ô nhập (placeholder)"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Giải thích đáp án * (hỗ trợ KaTeX $...$)
            </label>
            <textarea
              rows={3}
              required
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Giải thích ngắn gọn vì sao đáp án đúng..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          {reviewStatus === 'needs_review' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Ghi chú cần kiểm tra
              </label>
              <input
                type="text"
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                placeholder="Ghi rõ điểm cần xác minh thêm..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-2.5 border-t border-slate-200 pt-4">
            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-10 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
            >
              {saving ? 'Đang lưu...' : editingQuestion ? 'Lưu thay đổi' : 'Thêm câu hỏi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
