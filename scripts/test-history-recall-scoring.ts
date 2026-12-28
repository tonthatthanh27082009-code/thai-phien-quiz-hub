import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { AdminHistoryEssay } from '../shared/types.js';
import { gradeHistoryRecallGroup } from '../server/historyRecallScoring.js';
import { historyRecallGradeBodySchema } from '../server/validation.js';

function main() {
  const seedPath = path.resolve(process.cwd(), 'data', 'seed-history-recall.json');
  const essays = JSON.parse(fs.readFileSync(seedPath, 'utf8')) as AdminHistoryEssay[];
  assert.equal(essays.length, 3, 'Expected Câu 2, Câu 3, and Câu 4 in seed');
  assert.deepEqual(
    essays.map((e) => e.questionNumber),
    [2, 3, 4],
    'Expected essays ordered [2, 3, 4]',
  );

  const allGroups = essays.flatMap((essay) =>
    essay.recallGroups.map((group) => ({ essay, group })),
  );
  assert.equal(allGroups.length, 8, 'Expected 8 recall groups across Câu 2, Câu 3 & Câu 4');

  const summaryRows: Array<{
    groupId: string;
    cCount: number;
    dCount: number;
    allCorrect: number;
    missOne: number;
    partialPlusOneWrong: number;
    allWrong: number;
    empty: number;
    selectAll: number;
    dupSingleCorrect: number;
  }> = [];

  let totalSubsetsChecked = 0;

  for (const { essay, group } of allGroups) {
    const correctIds = group.options.filter((o) => o.isCorrect).map((o) => o.id);
    const distractorIds = group.options.filter((o) => !o.isCorrect).map((o) => o.id);
    const allIds = group.options.map((o) => o.id);
    const C = correctIds.length;
    const D = distractorIds.length;

    // 1. Chọn đủ đáp án đúng, không chọn nhiễu => 10/10
    const rAllCorrect = gradeHistoryRecallGroup(essay, group, correctIds, false);
    assert.equal(rAllCorrect.score, 10, `${group.id}: all correct must score 10/10`);
    assert.equal(rAllCorrect.isPerfect, true);
    assert.equal(rAllCorrect.correctPicked, C);
    assert.equal(rAllCorrect.missedCount, 0);
    assert.equal(rAllCorrect.wrongPicked, 0);

    // 2. Chọn thiếu 1 đáp án đúng (0 nhiễu) => < 10 và > 0
    const rMissOne = gradeHistoryRecallGroup(essay, group, correctIds.slice(0, C - 1), false);
    const expectedMissOne = Math.round(((10 * (C - 1)) / C) * 100) / 100;
    assert.equal(rMissOne.score, expectedMissOne, `${group.id}: miss-one score mismatch`);
    assert.ok(rMissOne.score > 0 && rMissOne.score < 10);
    assert.equal(rMissOne.isPerfect, false);
    assert.equal(rMissOne.missedCount, 1);
    assert.equal(rMissOne.wrongPicked, 0);

    // 3. Chọn đúng một phần nhưng có chọn nhiễu => trừ điểm, không đạt 10, không âm
    const rPartialWrong = gradeHistoryRecallGroup(
      essay,
      group,
      [...correctIds.slice(0, C - 1), distractorIds[0]],
      false,
    );
    const expectedPartialWrong = Math.max(
      0,
      Math.round(10 * ((C - 1) / C - 1 / Math.min(C, D)) * 100) / 100,
    );
    assert.equal(rPartialWrong.score, expectedPartialWrong);
    assert.ok(rPartialWrong.score >= 0 && rPartialWrong.score < rMissOne.score);
    assert.equal(rPartialWrong.isPerfect, false);

    // 3b. Chọn đủ ý đúng NHƯNG dính 1 ý nhiễu => tuyệt đối KHÔNG đạt 10/10
    const rFullPlusOneWrong = gradeHistoryRecallGroup(
      essay,
      group,
      [...correctIds, distractorIds[0]],
      false,
    );
    assert.ok(rFullPlusOneWrong.score >= 0 && rFullPlusOneWrong.score < 10);
    assert.equal(rFullPlusOneWrong.isPerfect, false);

    // 3c. Chọn 1 ý đúng + 2 ý nhiễu => luôn >= 0 (không bao giờ âm)
    const rOneCorrectTwoWrong = gradeHistoryRecallGroup(
      essay,
      group,
      [correctIds[0], ...distractorIds.slice(0, 2)],
      false,
    );
    assert.equal(rOneCorrectTwoWrong.score, 0, `${group.id}: 1 correct + 2 wrong must clamp to 0`);
    assert.equal(rOneCorrectTwoWrong.isPerfect, false);

    // 4. Chọn toàn bộ đáp án nhiễu (0 đúng + D nhiễu) => 0/10
    const rAllWrong = gradeHistoryRecallGroup(essay, group, distractorIds, false);
    assert.equal(rAllWrong.score, 0, `${group.id}: all distractors must score 0`);
    assert.equal(rAllWrong.isPerfect, false);
    assert.equal(rAllWrong.correctPicked, 0);
    assert.equal(rAllWrong.missedCount, C);
    assert.equal(rAllWrong.wrongPicked, D);

    // 5. Không chọn đáp án nào => 0/10
    const rEmpty = gradeHistoryRecallGroup(essay, group, [], false);
    assert.equal(rEmpty.score, 0, `${group.id}: empty selection must score 0`);
    assert.equal(rEmpty.isPerfect, false);
    assert.equal(rEmpty.correctPicked, 0);
    assert.equal(rEmpty.missedCount, C);
    assert.equal(rEmpty.wrongPicked, 0);

    // 6. Chọn tất cả đáp án (C đúng + D nhiễu) => 0/10 (chống chọn bừa tất cả)
    const rSelectAll = gradeHistoryRecallGroup(essay, group, allIds, false);
    assert.equal(rSelectAll.score, 0, `${group.id}: selecting ALL options must score 0`);
    assert.equal(rSelectAll.isPerfect, false);
    assert.equal(rSelectAll.correctPicked, C);
    assert.equal(rSelectAll.wrongPicked, D);

    // 7a. Dữ liệu trùng lặp: gửi lặp lại 1 ý đúng C lần KHÔNG thể cộng dồn thành 10/10
    const dupArray = Array.from({ length: C + 3 }, () => correctIds[0]);
    const rDupCorrect = gradeHistoryRecallGroup(essay, group, dupArray, false);
    const expectedSingle = Math.round((10 / C) * 100) / 100;
    assert.equal(rDupCorrect.correctPicked, 1, `${group.id}: duplicates must deduplicate to 1`);
    assert.equal(rDupCorrect.score, expectedSingle);
    assert.equal(rDupCorrect.isPerfect, false);

    // 7b. Dữ liệu không hợp lệ ở hàm thuần: ID lạ / null / số / khoảng trắng => bị loại bỏ an toàn, không lỗi, không cộng điểm
    const rInvalidPure = gradeHistoryRecallGroup(
      essay,
      group,
      ['NON_EXISTENT_ID', '', '   ', null as unknown as string, 123 as unknown as string],
      false,
    );
    assert.equal(rInvalidPure.score, 0);
    assert.equal(rInvalidPure.correctPicked, 0);
    assert.equal(rInvalidPure.wrongPicked, 0);
    assert.equal(rInvalidPure.isPerfect, false);

    // 7c. Mảng không hợp lệ (non-array cast) => an toàn 0 điểm
    const rNotArray = gradeHistoryRecallGroup(
      essay,
      group,
      null as unknown as string[],
      false,
    );
    assert.equal(rNotArray.score, 0);
    assert.equal(rNotArray.isPerfect, false);

    // 8. CHỨNG MINH VÉT CẠN TOÀN BỘ 2^N TẬP CON LỰA CHỌN
    const n = allIds.length;
    const totalMasks = 1 << n;
    for (let mask = 0; mask < totalMasks; mask += 1) {
      const subset: string[] = [];
      for (let bit = 0; bit < n; bit += 1) {
        if ((mask & (1 << bit)) !== 0) subset.push(allIds[bit]);
      }
      const res = gradeHistoryRecallGroup(essay, group, subset, false);
      assert.ok(Number.isFinite(res.score), 'Score must be finite');
      assert.ok(res.score >= 0, `Score must NEVER be negative, got ${res.score}`);
      assert.ok(res.score <= 10, `Score must NEVER exceed 10, got ${res.score}`);

      const isExactCorrectSet = res.correctPicked === C && res.wrongPicked === 0;
      if (isExactCorrectSet) {
        assert.equal(res.score, 10, 'Exact correct set must score 10');
        assert.equal(res.isPerfect, true);
      } else {
        assert.ok(
          res.score < 10,
          `${group.id}: non-perfect subset (${subset.join(',')}) must NEVER reach 10, got ${res.score}`,
        );
        assert.equal(res.isPerfect, false);
      }
      totalSubsetsChecked += 1;
    }

    summaryRows.push({
      groupId: group.id,
      cCount: C,
      dCount: D,
      allCorrect: rAllCorrect.score,
      missOne: rMissOne.score,
      partialPlusOneWrong: rPartialWrong.score,
      allWrong: rAllWrong.score,
      empty: rEmpty.score,
      selectAll: rSelectAll.score,
      dupSingleCorrect: rDupCorrect.score,
    });
  }

  // 9. Kiểm tra Zod schema từ chối payload trùng nhóm hoặc sai cấu trúc
  assert.equal(
    historyRecallGradeBodySchema.safeParse({
      mode: 'single_question',
      submissions: [
        { essayId: 'LS12-TL-C3', groupId: 'C3-G1', selectedIds: ['C3-G1-O1'] },
        { essayId: 'LS12-TL-C3', groupId: 'C3-G1', selectedIds: ['C3-G1-O2'] },
      ],
    }).success,
    false,
    'Duplicate (essayId, groupId) submissions must be rejected',
  );

  assert.equal(
    historyRecallGradeBodySchema.safeParse({
      mode: 'invalid_mode',
      submissions: [{ essayId: 'LS12-TL-C3', groupId: 'C3-G1', selectedIds: [] }],
    }).success,
    false,
    'Invalid mode must be rejected',
  );

  assert.equal(
    historyRecallGradeBodySchema.safeParse({
      mode: 'single_question',
      submissions: [],
    }).success,
    false,
    'Empty submissions array must be rejected',
  );

  assert.equal(
    historyRecallGradeBodySchema.safeParse({
      mode: 'single_question',
      submissions: [{ essayId: 'LS12-TL-C3', groupId: 'C3-G1', selectedIds: 'not-an-array' }],
    }).success,
    false,
    'Non-array selectedIds must be rejected',
  );

  assert.equal(
    historyRecallGradeBodySchema.safeParse({
      mode: 'single_question',
      submissions: [{ essayId: 'LS12-TL-C3', groupId: 'C3-G1', selectedIds: [''] }],
    }).success,
    false,
    'Blank option ID must be rejected',
  );

  assert.equal(
    historyRecallGradeBodySchema.safeParse({
      mode: 'single_question',
      useRephrased: true,
      submissions: [{ essayId: 'LS12-TL-C2', groupId: 'C2-G1', selectedIds: ['C2-G1-O1'] }],
    }).success,
    true,
    'Valid Câu 2 submission with useRephrased=true must be accepted',
  );

  console.log('HISTORY RECALL SCORING UNIT TESTS PASSED!');
  console.log(
    `Exhaustive subset proof verified: ${totalSubsetsChecked}/${totalSubsetsChecked} combinations across ${allGroups.length} groups`,
  );
  console.table(summaryRows);
}

main();
