import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { AdminHistoryEssay } from '../shared/types.js';

const SOURCE_DOC_URL =
  'https://docs.google.com/document/d/1xATdlQnPjFKVY3IoZuNdMKjoh3VCMHjXzavXW4ZLxoo/edit?usp=sharing';
const SOURCE_SECTION = 'PHẦN NỘI DUNG TỪ CÔ';
const TS = '2026-12-26T00:00:00.000Z';

/**
 * Strictly extracted ONLY from Câu 3 and Câu 4 under "PHẦN NỘI DUNG TỪ CÔ"
 * of the teacher's Google Doc. Zero content from Câu 1, Câu 2, "PHẦN SOẠN THÊM",
 * or external sources replacing original points.
 *
 * IMPORTANT: Seeded with `status: 'draft'` so Admin MUST review and explicitly
 * publish before students can view/practice ("Không tự động xuất bản nội dung chưa được kiểm duyệt").
 */
export const HISTORY_RECALL_SEED: AdminHistoryEssay[] = [
  {
    id: 'LS12-TL-C3',
    subject: 'lich-su-12',
    lesson: 'bai-8',
    questionNumber: 3,
    examRef: 'Tài liệu cô giáo – Câu 3 (Phần nội dung từ cô)',
    title: 'Câu 3: Nêu nguyên nhân thắng lợi, ý nghĩa lịch sử của kháng chiến chống Mỹ, cứu nước?',
    sourceUrl: SOURCE_DOC_URL,
    sourceSection: SOURCE_SECTION,
    recallEnabled: true,
    reviewedAt: null,
    sortOrder: 1,
    status: 'draft',
    createdAt: TS,
    updatedAt: TS,
    detailedMd: `> **Phân biệt rõ trong bản chi tiết:** Mỗi mục **in đậm** dưới đây giữ nguyên 100% luận điểm nguyên bản trong *PHẦN NỘI DUNG TỪ CÔ* (kiến thức bắt buộc cần nhớ và dùng làm căn cứ duy nhất cho phần Luyện nhớ). Dòng *Diễn giải mở rộng* chỉ hỗ trợ học sinh hiểu rõ mạch ý, **không** tạo thêm luận điểm bắt buộc hay đáp án đúng mới.

## 1. Nguyên nhân thắng lợi

1. **Sự lãnh đạo sáng suốt của Đảng (đứng đầu là Chủ tịch Hồ Chí Minh) với đường lối đúng đắn, sáng tạo.**
   - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Nhấn mạnh vai trò định hướng chính trị – quân sự đúng đắn, linh hoạt của Đảng và Chủ tịch Hồ Chí Minh trong suốt cuộc kháng chiến chống Mỹ, cứu nước.
2. **Nhân dân ta giàu lòng yêu nước, chiến đấu dũng cảm. Hậu phương vững mạnh.**
   - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Gồm hai yếu tố gắn liền: tinh thần yêu nước, chiến đấu kiên cường của nhân dân và vai trò bảo đảm sức mạnh bền bỉ của hậu phương.
3. **Sự phối hợp chiến đấu của nhân dân 3 nước Đông Dương.**
   - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Chỉ sự đoàn kết, sát cánh chiến đấu giữa nhân dân Việt Nam, Lào và Cam-pu-chia chống kẻ thù chung trên bán đảo Đông Dương.
4. **Sự đồng tình ủng hộ, giúp đỡ của các nước xã hội chủ nghĩa, lực lượng yêu chuộng hoà bình trên thế giới.**
   - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Thể hiện nguồn hậu thuẫn quốc tế từ các nước xã hội chủ nghĩa cùng phong trào, lực lượng yêu chuộng hoà bình trên toàn thế giới.

## 2. Ý nghĩa lịch sử

### a) Việt Nam

- **Kết thúc 21 năm chống Mỹ, 30 năm chiến tranh giải phóng dân tộc.**
  - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Khép lại trọn vẹn chặng đường 21 năm kháng chiến chống Mỹ và 30 năm chiến tranh giải phóng dân tộc của nhân dân ta.
- **Chấm dứt sự thống trị của chủ nghĩa đế quốc.**
  - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Xóa bỏ hoàn toàn ách thống trị của chủ nghĩa đế quốc trên đất nước Việt Nam.
- **Hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân trong cả nước.**
  - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Hoàn tất mục tiêu cách mạng dân tộc dân chủ nhân dân trên phạm vi toàn quốc.
- **Mở ra kỷ nguyên hoà bình, thống nhất, đi lên chủ nghĩa xã hội.**
  - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Chuyển đất nước sang giai đoạn phát triển mới với ba dấu mốc lớn: hoà bình, thống nhất Tổ quốc và đi lên chủ nghĩa xã hội.

### b) Quốc tế

- **Góp phần làm sụp đổ chủ nghĩa thực dân mới.**
  - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Tạo đòn đánh trực diện góp phần làm sụp đổ chủ nghĩa thực dân mới (chú ý phân biệt với chủ nghĩa thực dân cũ).
- **Cổ vũ phong trào giải phóng dân tộc và cuộc đấu tranh vì hoà bình, dân chủ và chủ nghĩa xã hội trên thế giới.**
  - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Tiếp thêm động lực tinh thần cho phong trào giải phóng dân tộc và cuộc đấu tranh vì hoà bình, dân chủ, chủ nghĩa xã hội trên phạm vi quốc tế.
- **Nhận định nguyên bản về tầm vóc lịch sử:**

> “Thắng lợi đó mãi mãi ghi vào lịch sử dân tộc ta một trong những trang chói lọi nhất, đi vào lịch sử thế giới như một chiến công vĩ đại của thế kỉ XX, một sự kiện có tầm quan trọng to lớn và có tính thời đại sâu sắc”.`,

    conciseMd: `## 1. Nguyên nhân thắng lợi (4 luận điểm gốc)
- **Lãnh đạo của Đảng (đứng đầu là Chủ tịch Hồ Chí Minh):** sáng suốt, đường lối đúng đắn, sáng tạo.
- **Nhân dân & hậu phương:** nhân dân ta giàu lòng yêu nước, chiến đấu dũng cảm; hậu phương vững mạnh.
- **Đoàn kết Đông Dương:** sự phối hợp chiến đấu của nhân dân **3 nước Đông Dương**.
- **Ủng hộ quốc tế:** sự đồng tình ủng hộ, giúp đỡ của **các nước xã hội chủ nghĩa**, **lực lượng yêu chuộng hoà bình** trên thế giới.

## 2. Ý nghĩa lịch sử (7 luận điểm gốc)
### Việt Nam
- Kết thúc **21 năm** chống Mỹ, **30 năm** chiến tranh giải phóng dân tộc.
- Chấm dứt sự thống trị của **chủ nghĩa đế quốc**.
- Hoàn thành **cuộc cách mạng dân tộc dân chủ nhân dân** trong cả nước.
- Mở ra kỷ nguyên **hoà bình, thống nhất, đi lên chủ nghĩa xã hội**.

### Quốc tế
- Góp phần làm sụp đổ **chủ nghĩa thực dân mới**.
- Cổ vũ **phong trào giải phóng dân tộc** và cuộc đấu tranh vì **hoà bình, dân chủ và chủ nghĩa xã hội** trên thế giới.
- **Trích dẫn nguyên văn:** *“Thắng lợi đó mãi mãi ghi vào lịch sử dân tộc ta một trong những trang chói lọi nhất, đi vào lịch sử thế giới như một chiến công vĩ đại của thế kỉ XX, một sự kiện có tầm quan trọng to lớn và có tính thời đại sâu sắc”.*`,

    comparisonRows: [
      {
        code: 'C3-NN1',
        section: 'Nguyên nhân thắng lợi',
        sourcePoint:
          'Sự lãnh đạo sáng suốt của Đảng (đứng đầu là chủ tịch Hồ Chí Minh) với đường lối đúng đắn, sáng tạo.',
        detailedSummary:
          'Mục 1 – Ý 1: Nêu đầy đủ sự lãnh đạo sáng suốt của Đảng (đứng đầu là Chủ tịch Hồ Chí Minh) với đường lối đúng đắn, sáng tạo.',
        conciseSummary:
          'Mục 1 – Gạch đầu dòng 1: Lãnh đạo sáng suốt của Đảng (Chủ tịch Hồ Chí Minh), đường lối đúng đắn, sáng tạo.',
      },
      {
        code: 'C3-NN2',
        section: 'Nguyên nhân thắng lợi',
        sourcePoint: 'Nhân dân ta giàu lòng yêu nước, chiến đấu dũng cảm. Hậu phương vững mạnh.',
        detailedSummary:
          'Mục 1 – Ý 2: Giữ trọn tinh thần yêu nước, chiến đấu dũng cảm của nhân dân và vai trò hậu phương vững mạnh.',
        conciseSummary:
          'Mục 1 – Gạch đầu dòng 2: Nhân dân giàu lòng yêu nước, chiến đấu dũng cảm; hậu phương vững mạnh.',
      },
      {
        code: 'C3-NN3',
        section: 'Nguyên nhân thắng lợi',
        sourcePoint: 'Sự phối hợp chiến đấu của nhân dân 3 nước Đông Dương.',
        detailedSummary:
          'Mục 1 – Ý 3: Nêu rõ sự phối hợp chiến đấu của nhân dân 3 nước Đông Dương.',
        conciseSummary: 'Mục 1 – Gạch đầu dòng 3: Phối hợp chiến đấu của nhân dân 3 nước Đông Dương.',
      },
      {
        code: 'C3-NN4',
        section: 'Nguyên nhân thắng lợi',
        sourcePoint:
          'Sự đồng tình ủng hộ, giúp đỡ của các nước xã hội chủ nghĩa, lực lượng yêu chuộng hoà bình trên thế giới.',
        detailedSummary:
          'Mục 1 – Ý 4: Đầy đủ sự đồng tình ủng hộ, giúp đỡ của các nước XHCN và lực lượng yêu chuộng hoà bình trên thế giới.',
        conciseSummary:
          'Mục 1 – Gạch đầu dòng 4: Đồng tình, ủng hộ, giúp đỡ của các nước XHCN và lực lượng yêu chuộng hoà bình thế giới.',
      },
      {
        code: 'C3-VN1',
        section: 'Ý nghĩa – Việt Nam',
        sourcePoint: 'Kết thúc 21 năm chống Mỹ, 30 năm chiến tranh giải phóng dân tộc.',
        detailedSummary:
          'Mục 2a – Ý 1: Giữ nguyên mốc 21 năm chống Mỹ và 30 năm chiến tranh giải phóng dân tộc.',
        conciseSummary:
          'Mục 2 (Việt Nam) – Gạch đầu dòng 1: Kết thúc 21 năm chống Mỹ, 30 năm chiến tranh giải phóng dân tộc.',
      },
      {
        code: 'C3-VN2',
        section: 'Ý nghĩa – Việt Nam',
        sourcePoint: 'Chấm dứt sự thống trị của chủ nghĩa đế quốc.',
        detailedSummary:
          'Mục 2a – Ý 2: Khẳng định chấm dứt sự thống trị của chủ nghĩa đế quốc trên đất nước ta.',
        conciseSummary:
          'Mục 2 (Việt Nam) – Gạch đầu dòng 2: Chấm dứt sự thống trị của chủ nghĩa đế quốc.',
      },
      {
        code: 'C3-VN3',
        section: 'Ý nghĩa – Việt Nam',
        sourcePoint: 'Hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân trong cả nước.',
        detailedSummary:
          'Mục 2a – Ý 3: Nêu rõ hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân trong cả nước.',
        conciseSummary:
          'Mục 2 (Việt Nam) – Gạch đầu dòng 3: Hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân trong cả nước.',
      },
      {
        code: 'C3-VN4',
        section: 'Ý nghĩa – Việt Nam',
        sourcePoint: 'Mở ra kỷ nguyên hoà bình, thống nhất, đi lên chủ nghĩa xã hội.',
        detailedSummary:
          'Mục 2a – Ý 4: Mở ra kỷ nguyên hoà bình, thống nhất, đi lên chủ nghĩa xã hội.',
        conciseSummary:
          'Mục 2 (Việt Nam) – Gạch đầu dòng 4: Mở ra kỷ nguyên hoà bình, thống nhất, đi lên chủ nghĩa xã hội.',
      },
      {
        code: 'C3-QT1',
        section: 'Ý nghĩa – Quốc tế',
        sourcePoint: 'Góp phần làm sụp đổ chủ nghĩa thực dân mới.',
        detailedSummary: 'Mục 2b – Ý 1: Góp phần làm sụp đổ chủ nghĩa thực dân mới.',
        conciseSummary:
          'Mục 2 (Quốc tế) – Gạch đầu dòng 1: Góp phần làm sụp đổ chủ nghĩa thực dân mới.',
      },
      {
        code: 'C3-QT2',
        section: 'Ý nghĩa – Quốc tế',
        sourcePoint:
          'Cổ vũ phong trào giải phóng dân tộc và cuộc đấu tranh vì hoà bình, dân chủ và chủ nghĩa xã hội trên thế giới.',
        detailedSummary:
          'Mục 2b – Ý 2: Cổ vũ phong trào giải phóng dân tộc và cuộc đấu tranh vì hoà bình, dân chủ và chủ nghĩa xã hội trên thế giới.',
        conciseSummary:
          'Mục 2 (Quốc tế) – Gạch đầu dòng 2: Cổ vũ phong trào giải phóng dân tộc và cuộc đấu tranh vì hoà bình, dân chủ và chủ nghĩa xã hội.',
      },
      {
        code: 'C3-QT3',
        section: 'Ý nghĩa – Quốc tế (Nhận định)',
        sourcePoint:
          '“Thắng lợi đó mãi mãi ghi vào lịch sử dân tộc ta một trong những trang chói lọi nhất, đi vào lịch sử thế giới như một chiến công vĩ đại của thế kỉ XX, một sự kiện có tầm quan trọng to lớn và có tính thời đại sâu sắc”.',
        detailedSummary:
          'Mục 2b – Ý 3: Trích dẫn nguyên văn toàn bộ nhận định đánh giá lịch sử của tài liệu gốc.',
        conciseSummary:
          'Mục 2 (Quốc tế) – Gạch đầu dòng 3: Giữ nguyên văn câu trích dẫn đánh giá tầm vóc lịch sử thế kỉ XX.',
      },
    ],

    recallGroups: [
      {
        id: 'C3-G1',
        title: 'Nhóm 1: Nguyên nhân thắng lợi của kháng chiến chống Mỹ, cứu nước',
        sectionLabel: 'Câu 3 · Phần 1 (Nguyên nhân thắng lợi)',
        prompt:
          'Chọn TẤT CẢ các luận điểm đúng thuộc nguyên nhân thắng lợi của cuộc kháng chiến chống Mỹ, cứu nước theo tài liệu của cô:',
        rephrasedPrompt:
          'Những nhân tố nào sau đây đã trực tiếp tạo nên thắng lợi của cuộc kháng chiến chống Mỹ, cứu nước? (Chọn tất cả ý đúng)',
        referenceAnswerMd: `**Đáp án hoàn chỉnh – Nguyên nhân thắng lợi (4 luận điểm gốc):**
1. Sự lãnh đạo sáng suốt của Đảng (đứng đầu là Chủ tịch Hồ Chí Minh) với đường lối đúng đắn, sáng tạo.
2. Nhân dân ta giàu lòng yêu nước, chiến đấu dũng cảm; hậu phương vững mạnh.
3. Sự phối hợp chiến đấu của nhân dân 3 nước Đông Dương.
4. Sự đồng tình ủng hộ, giúp đỡ của các nước xã hội chủ nghĩa, lực lượng yêu chuộng hoà bình trên thế giới.`,
        options: [
          {
            id: 'C3-G1-O1',
            text: 'Sự lãnh đạo sáng suốt của Đảng (đứng đầu là Chủ tịch Hồ Chí Minh) với đường lối đúng đắn, sáng tạo.',
            rephrasedText:
              'Đường lối đúng đắn, sáng tạo dưới sự lãnh đạo sáng suốt của Đảng, đứng đầu là Chủ tịch Hồ Chí Minh.',
            isCorrect: true,
            sourcePointCode: 'C3-NN1',
            distractorType: null,
            explanation:
              'Đúng (C3-NN1): Đây là luận điểm đầu tiên về nguyên nhân thắng lợi trong tài liệu gốc của cô.',
          },
          {
            id: 'C3-G1-O2',
            text: 'Nhân dân ta giàu lòng yêu nước, chiến đấu dũng cảm; hậu phương vững mạnh.',
            rephrasedText:
              'Lòng yêu nước sâu sắc, tinh thần chiến đấu quả cảm của nhân dân cùng hậu phương vững chắc.',
            isCorrect: true,
            sourcePointCode: 'C3-NN2',
            distractorType: null,
            explanation:
              'Đúng (C3-NN2): Tài liệu gốc nêu rõ tinh thần yêu nước, chiến đấu dũng cảm của nhân dân và hậu phương vững mạnh.',
          },
          {
            id: 'C3-G1-O3',
            text: 'Sự phối hợp chiến đấu của nhân dân 3 nước Đông Dương.',
            rephrasedText:
              'Nhân dân ba nước trên bán đảo Đông Dương sát cánh phối hợp chiến đấu chống kẻ thù chung.',
            isCorrect: true,
            sourcePointCode: 'C3-NN3',
            distractorType: null,
            explanation:
              'Đúng (C3-NN3): Sự phối hợp chiến đấu của nhân dân 3 nước Đông Dương là một nguyên nhân quan trọng tạo nên thắng lợi.',
          },
          {
            id: 'C3-G1-O4',
            text: 'Sự đồng tình ủng hộ, giúp đỡ của các nước xã hội chủ nghĩa, lực lượng yêu chuộng hoà bình trên thế giới.',
            rephrasedText:
              'Nguồn ủng hộ, đồng tình và giúp đỡ quốc tế từ hệ thống các nước xã hội chủ nghĩa cùng các lực lượng yêu chuộng hoà bình thế giới.',
            isCorrect: true,
            sourcePointCode: 'C3-NN4',
            distractorType: null,
            explanation:
              'Đúng (C3-NN4): Sự đồng tình ủng hộ, giúp đỡ của các nước XHCN và lực lượng yêu chuộng hoà bình thế giới là luận điểm gốc thứ tư.',
          },
          {
            id: 'C3-G1-D1',
            text: 'Chiến thắng của Liên Xô và phe Đồng minh trong chiến tranh chống phát xít đã tạo thời cơ trực tiếp cho thắng lợi chống Mỹ.',
            rephrasedText:
              'Thắng lợi của Liên Xô và quân Đồng minh trước chủ nghĩa phát xít trực tiếp mở ra thời cơ kết thúc cuộc kháng chiến chống Mỹ.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'wrong_event',
            explanation:
              'Sai (Nhầm sự kiện lịch sử): Chiến thắng của Liên Xô và Đồng minh chống phát xít năm 1945 là nguyên nhân khách quan của Cách mạng tháng Tám năm 1945, không phải của kháng chiến chống Mỹ (1954–1975).',
          },
          {
            id: 'C3-G1-D2',
            text: 'Góp phần làm sụp đổ chủ nghĩa thực dân mới và mở ra kỷ nguyên hoà bình, thống nhất, đi lên chủ nghĩa xã hội.',
            rephrasedText:
              'Làm sụp đổ chủ nghĩa thực dân mới và đưa đất nước bước vào kỷ nguyên hoà bình, thống nhất, tiến lên chủ nghĩa xã hội.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'cause_effect_swap',
            explanation:
              'Sai (Đảo ngược nguyên nhân – kết quả): Đây là Ý NGHĨA LỊCH SỬ (kết quả) của cuộc kháng chiến chống Mỹ, không phải nguyên nhân dẫn tới thắng lợi.',
          },
          {
            id: 'C3-G1-D3',
            text: 'Sự phối hợp chiến đấu trực tiếp của liên minh quân sự các nước Đông Nam Á (ASEAN) cùng nhân dân Việt Nam.',
            rephrasedText:
              'Tổ chức ASEAN thành lập liên minh quân sự trực tiếp chiến đấu sát cánh với nhân dân Việt Nam trong kháng chiến chống Mỹ.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'wrong_actor',
            explanation:
              'Sai (Sai chủ thể): Chủ thể phối hợp chiến đấu là nhân dân 3 nước Đông Dương (Việt Nam – Lào – Cam-pu-chia), hoàn toàn không phải khối ASEAN.',
          },
          {
            id: 'C3-G1-D4',
            text: 'Bài học phát triển nền quốc phòng toàn dân và kết hợp hai nhiệm vụ chiến lược xây dựng, bảo vệ Tổ quốc trong giai đoạn sau năm 1975 đến nay.',
            rephrasedText:
              'Vận dụng bài học xây dựng nền quốc phòng toàn dân cùng hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc từ sau năm 1975 đến nay.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'cross_question',
            explanation:
              'Sai (Nhầm Câu 3 ↔ Câu 4 & sai mốc thời gian): Đây là nội dung bài học lịch sử ở Câu 4 và gắn với giai đoạn sau năm 1975 đến nay, không thể là nguyên nhân dẫn tới thắng lợi của cuộc kháng chiến chống Mỹ (1954–1975) ở Câu 3.',
          },
        ],
      },
      {
        id: 'C3-G2',
        title: 'Nhóm 2: Ý nghĩa lịch sử đối với Việt Nam',
        sectionLabel: 'Câu 3 · Phần 2a (Ý nghĩa – Việt Nam)',
        prompt:
          'Chọn TẤT CẢ các luận điểm đúng thuộc ý nghĩa lịch sử ĐỐI VỚI VIỆT NAM của cuộc kháng chiến chống Mỹ, cứu nước:',
        rephrasedPrompt:
          'Đối với dân tộc Việt Nam, thắng lợi của cuộc kháng chiến chống Mỹ, cứu nước mang lại những ý nghĩa lịch sử nào dưới đây? (Chọn tất cả ý đúng)',
        referenceAnswerMd: `**Đáp án hoàn chỉnh – Ý nghĩa lịch sử đối với Việt Nam (4 luận điểm gốc):**
1. Kết thúc 21 năm chống Mỹ, 30 năm chiến tranh giải phóng dân tộc.
2. Chấm dứt sự thống trị của chủ nghĩa đế quốc.
3. Hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân trong cả nước.
4. Mở ra kỷ nguyên hoà bình, thống nhất, đi lên chủ nghĩa xã hội.`,
        options: [
          {
            id: 'C3-G2-O1',
            text: 'Kết thúc 21 năm chống Mỹ, 30 năm chiến tranh giải phóng dân tộc.',
            rephrasedText:
              'Khép lại 21 năm kháng chiến chống Mỹ và tròn 30 năm tiến hành chiến tranh giải phóng dân tộc.',
            isCorrect: true,
            sourcePointCode: 'C3-VN1',
            distractorType: null,
            explanation:
              'Đúng (C3-VN1): Mốc số năm chính xác trong tài liệu gốc là 21 năm chống Mỹ (1954–1975) và 30 năm chiến tranh giải phóng dân tộc (1945–1975).',
          },
          {
            id: 'C3-G2-O2',
            text: 'Chấm dứt sự thống trị của chủ nghĩa đế quốc.',
            rephrasedText: 'Xóa bỏ hoàn toàn ách thống trị của chủ nghĩa đế quốc trên đất nước ta.',
            isCorrect: true,
            sourcePointCode: 'C3-VN2',
            distractorType: null,
            explanation:
              'Đúng (C3-VN2): Luận điểm gốc khẳng định thắng lợi đã chấm dứt sự thống trị của chủ nghĩa đế quốc.',
          },
          {
            id: 'C3-G2-O3',
            text: 'Hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân trong cả nước.',
            rephrasedText:
              'Thực hiện trọn vẹn nhiệm vụ của cuộc cách mạng dân tộc dân chủ nhân dân trên phạm vi toàn quốc.',
            isCorrect: true,
            sourcePointCode: 'C3-VN3',
            distractorType: null,
            explanation:
              'Đúng (C3-VN3): Hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân trong cả nước là ý nghĩa trực tiếp đối với Việt Nam.',
          },
          {
            id: 'C3-G2-O4',
            text: 'Mở ra kỷ nguyên hoà bình, thống nhất, đi lên chủ nghĩa xã hội.',
            rephrasedText:
              'Đưa nước ta bước vào kỷ nguyên mới: hoà bình, thống nhất đất nước và đi lên chủ nghĩa xã hội.',
            isCorrect: true,
            sourcePointCode: 'C3-VN4',
            distractorType: null,
            explanation:
              'Đúng (C3-VN4): Đây là luận điểm thứ tư trong phần ý nghĩa đối với Việt Nam.',
          },
          {
            id: 'C3-G2-D1',
            text: 'Kết thúc 9 năm chống Mỹ và 21 năm chiến tranh giải phóng dân tộc.',
            rephrasedText:
              'Chấm dứt chặng đường 9 năm kháng chiến chống Mỹ cùng 21 năm chiến tranh giải phóng dân tộc.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'wrong_time',
            explanation:
              'Sai (Sai số năm): Chống Mỹ kéo dài 21 năm và chiến tranh giải phóng dân tộc kéo dài 30 năm; 9 năm là thời gian của kháng chiến chống Pháp (1945–1954).',
          },
          {
            id: 'C3-G2-D2',
            text: 'Chấm dứt thời kỳ quân chủ hơn 1000 năm, lập nên nước Việt Nam Dân chủ Cộng hoà.',
            rephrasedText:
              'Xóa bỏ chế độ quân chủ tồn tại hơn một thiên niên kỷ và khai sinh nước Việt Nam Dân chủ Cộng hoà.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'wrong_event',
            explanation:
              'Sai (Nhầm sự kiện lịch sử): Đây là ý nghĩa trong nước của Cách mạng tháng Tám năm 1945, không phải của cuộc kháng chiến chống Mỹ.',
          },
          {
            id: 'C3-G2-D3',
            text: 'Góp phần làm sụp đổ chủ nghĩa thực dân mới và cổ vũ phong trào giải phóng dân tộc trên thế giới.',
            rephrasedText:
              'Thúc đẩy sự sụp đổ của chủ nghĩa thực dân mới, đồng thời cổ vũ mạnh mẽ phong trào giải phóng dân tộc toàn cầu.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'off_focus',
            explanation:
              'Sai trọng tâm câu hỏi: Nội dung này đúng với Câu 3 nhưng thuộc mục Ý NGHĨA QUỐC TẾ, không thuộc nhóm ý nghĩa đối với Việt Nam.',
          },
        ],
      },
      {
        id: 'C3-G3',
        title: 'Nhóm 3: Ý nghĩa lịch sử đối với quốc tế & nhận định tầm vóc',
        sectionLabel: 'Câu 3 · Phần 2b (Ý nghĩa – Quốc tế)',
        prompt:
          'Chọn TẤT CẢ các luận điểm đúng thuộc ý nghĩa lịch sử ĐỐI VỚI QUỐC TẾ (gồm nhận định tầm vóc) của kháng chiến chống Mỹ, cứu nước:',
        rephrasedPrompt:
          'Xét trên bình diện quốc tế và tầm vóc thời đại, thắng lợi của cuộc kháng chiến chống Mỹ, cứu nước có những ý nghĩa nào? (Chọn tất cả ý đúng)',
        referenceAnswerMd: `**Đáp án hoàn chỉnh – Ý nghĩa lịch sử đối với quốc tế (3 luận điểm gốc):**
1. Góp phần làm sụp đổ chủ nghĩa thực dân mới.
2. Cổ vũ phong trào giải phóng dân tộc và cuộc đấu tranh vì hoà bình, dân chủ và chủ nghĩa xã hội trên thế giới.
3. “Thắng lợi đó mãi mãi ghi vào lịch sử dân tộc ta một trong những trang chói lọi nhất, đi vào lịch sử thế giới như một chiến công vĩ đại của thế kỉ XX, một sự kiện có tầm quan trọng to lớn và có tính thời đại sâu sắc”.`,
        options: [
          {
            id: 'C3-G3-O1',
            text: 'Góp phần làm sụp đổ chủ nghĩa thực dân mới.',
            rephrasedText: 'Tạo tác động quan trọng góp phần làm sụp đổ chủ nghĩa thực dân mới.',
            isCorrect: true,
            sourcePointCode: 'C3-QT1',
            distractorType: null,
            explanation:
              'Đúng (C3-QT1): Tài liệu gốc nêu rõ kháng chiến chống Mỹ góp phần làm sụp đổ chủ nghĩa thực dân mới.',
          },
          {
            id: 'C3-G3-O2',
            text: 'Cổ vũ phong trào giải phóng dân tộc và cuộc đấu tranh vì hoà bình, dân chủ và chủ nghĩa xã hội trên thế giới.',
            rephrasedText:
              'Tiếp thêm động lực cổ vũ phong trào giải phóng dân tộc cùng cuộc đấu tranh vì mục tiêu hoà bình, dân chủ và chủ nghĩa xã hội toàn cầu.',
            isCorrect: true,
            sourcePointCode: 'C3-QT2',
            distractorType: null,
            explanation:
              'Đúng (C3-QT2): Đúng chính xác cụm mục tiêu gốc "vì hoà bình, dân chủ và chủ nghĩa xã hội trên thế giới".',
          },
          {
            id: 'C3-G3-O3',
            text: '“Thắng lợi đó mãi mãi ghi vào lịch sử dân tộc ta một trong những trang chói lọi nhất, đi vào lịch sử thế giới như một chiến công vĩ đại của thế kỉ XX, một sự kiện có tầm quan trọng to lớn và có tính thời đại sâu sắc”.',
            rephrasedText:
              'Được khẳng định là một trong những trang chói lọi nhất của lịch sử dân tộc và đi vào lịch sử thế giới như chiến công vĩ đại của thế kỉ XX có tầm quan trọng to lớn, tính thời đại sâu sắc.',
            isCorrect: true,
            sourcePointCode: 'C3-QT3',
            distractorType: null,
            explanation:
              'Đúng (C3-QT3): Nhận định nguyên văn khẳng định chiến công vĩ đại của thế kỉ XX, tầm quan trọng to lớn và tính thời đại sâu sắc.',
          },
          {
            id: 'C3-G3-D1',
            text: 'Góp phần làm sụp đổ hoàn toàn hệ thống thuộc địa của chủ nghĩa thực dân cũ trên thế giới.',
            rephrasedText:
              'Đánh dấu sự sụp đổ hoàn toàn của hệ thống thuộc địa kiểu cũ do chủ nghĩa thực dân cũ thiết lập.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'detail_altered',
            explanation:
              'Sai (Thay đổi chi tiết cốt lõi): Tài liệu gốc Câu 3 ghi rõ ý nghĩa quốc tế là "Góp phần làm sụp đổ chủ nghĩa thực dân mới", không phải làm sụp đổ hoàn toàn chủ nghĩa thực dân cũ.',
          },
          {
            id: 'C3-G3-D2',
            text: 'Góp phần vào thắng lợi của các lực lượng hoà bình, dân chủ, tiến bộ trong cuộc đấu tranh chống chủ nghĩa phát xít.',
            rephrasedText:
              'Đóng góp vào thắng lợi chung của lực lượng dân chủ, tiến bộ thế giới trong cuộc chiến chống phát xít.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'wrong_event',
            explanation:
              'Sai (Nhầm sự kiện lịch sử): Chống chủ nghĩa phát xít là ý nghĩa quốc tế của Cách mạng tháng Tám năm 1945, không phải của kháng chiến chống Mỹ.',
          },
          {
            id: 'C3-G3-D3',
            text: 'Hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân trong cả nước và mở ra kỷ nguyên hoà bình, thống nhất, đi lên chủ nghĩa xã hội.',
            rephrasedText:
              'Kết thúc thắng lợi cuộc cách mạng dân tộc dân chủ nhân dân trên toàn quốc, mở đầu kỷ nguyên hoà bình, thống nhất và đi lên chủ nghĩa xã hội.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'off_focus',
            explanation:
              'Sai trọng tâm câu hỏi: Đây là ý nghĩa ĐỐI VỚI VIỆT NAM, không thuộc phần ý nghĩa đối với quốc tế.',
          },
          {
            id: 'C3-G3-D4',
            text: 'Đi vào lịch sử thế giới như một chiến công vĩ đại mở đầu thế kỉ XXI, trực tiếp chấm dứt Chiến tranh lạnh.',
            rephrasedText:
              'Được lịch sử thế giới ghi nhận là chiến công mở đầu thế kỉ XXI và chấm dứt cục diện Chiến tranh lạnh.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'wrong_time',
            explanation:
              'Sai (Sai mốc thời gian): Thắng lợi năm 1975 là chiến công vĩ đại của THẾ KỈ XX, không phải thế kỉ XXI hay sự kiện kết thúc Chiến tranh lạnh.',
          },
        ],
      },
    ],
  },

  {
    id: 'LS12-TL-C4',
    subject: 'lich-su-12',
    lesson: 'bai-9',
    questionNumber: 4,
    examRef: 'Tài liệu cô giáo – Câu 4 (Phần nội dung từ cô)',
    title: 'Câu 4: Nêu một số bài học lịch sử của các cuộc kháng chiến bảo vệ Tổ quốc từ năm 1945 đến nay?',
    sourceUrl: SOURCE_DOC_URL,
    sourceSection: SOURCE_SECTION,
    recallEnabled: true,
    reviewedAt: null,
    sortOrder: 2,
    status: 'draft',
    createdAt: TS,
    updatedAt: TS,
    detailedMd: `> **Phân biệt rõ trong bản chi tiết:** Phần **in đậm** là 100% nguyên bản 4 bài học lịch sử trong *PHẦN NỘI DUNG TỪ CÔ* (kiến thức bắt buộc cần học và là căn cứ duy nhất cho phần Luyện nhớ). Dòng *Diễn giải mở rộng* chỉ hỗ trợ hiểu ý, **không** phải luận điểm bắt buộc riêng và **không** được dùng làm đáp án đúng mới.

## 4 bài học lịch sử nguyên bản (từ năm 1945 đến nay)

1. **Không ngừng phát huy tinh thần yêu nước của các tầng lớp nhân dân.**
   - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Nhấn mạnh việc thường xuyên khơi dậy và phát huy rộng khắp lòng yêu nước trong mọi tầng lớp nhân dân như nguồn sức mạnh tinh thần bền vững.
2. **Củng cố, tăng cường khối đại đoàn kết toàn dân.**
   - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Nhấn mạnh yêu cầu giữ vững, mở rộng và tăng cường khối đại đoàn kết toàn dân để tạo sức mạnh tổng hợp bảo vệ Tổ quốc.
3. **Kết hợp sức mạnh dân tộc và sức mạnh thời đại, kết hợp chặt chẽ hai nhiệm vụ chiến lược: xây dựng và bảo vệ Tổ quốc.**
   - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Gồm hai vế song hành cần ghi nhớ đủ: (i) gắn kết sức mạnh dân tộc với sức mạnh thời đại; (ii) thực hiện chặt chẽ đồng thời hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc.
4. **Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân.**
   - *Diễn giải mở rộng (hỗ trợ hiểu bài):* Gồm hai vế gắn liền: tiếp tục phát triển sáng tạo nghệ thuật chiến tranh nhân dân và xây dựng nền quốc phòng toàn dân vững mạnh.`,

    conciseMd: `## 4 bài học lịch sử gốc (từ năm 1945 đến nay)
- **Tinh thần yêu nước:** không ngừng phát huy **tinh thần yêu nước** của **các tầng lớp nhân dân**.
- **Đại đoàn kết:** củng cố, tăng cường **khối đại đoàn kết toàn dân**.
- **Kết hợp sức mạnh & nhiệm vụ chiến lược:** kết hợp **sức mạnh dân tộc** và **sức mạnh thời đại**; kết hợp chặt chẽ **hai nhiệm vụ chiến lược: xây dựng và bảo vệ Tổ quốc**.
- **Nghệ thuật quân sự & quốc phòng:** phát triển sáng tạo **nghệ thuật chiến tranh nhân dân**, xây dựng **nền quốc phòng toàn dân**.`,

    comparisonRows: [
      {
        code: 'C4-BH1',
        section: 'Bài học 1',
        sourcePoint: 'Không ngừng phát huy tinh thần yêu nước của các tầng lớp nhân dân.',
        detailedSummary:
          'Ý 1: Khẳng định yêu cầu không ngừng phát huy tinh thần yêu nước của mọi tầng lớp nhân dân.',
        conciseSummary:
          'Gạch đầu dòng 1: Không ngừng phát huy tinh thần yêu nước của các tầng lớp nhân dân.',
      },
      {
        code: 'C4-BH2',
        section: 'Bài học 2',
        sourcePoint: 'Củng cố, tăng cường khối đại đoàn kết toàn dân.',
        detailedSummary:
          'Ý 2: Nhấn mạnh việc thường xuyên củng cố, tăng cường khối đại đoàn kết toàn dân.',
        conciseSummary: 'Gạch đầu dòng 2: Củng cố, tăng cường khối đại đoàn kết toàn dân.',
      },
      {
        code: 'C4-BH3',
        section: 'Bài học 3',
        sourcePoint:
          'Kết hợp sức mạnh dân tộc và sức mạnh thời đại, kết hợp chặt chẽ hai nhiệm vụ chiến lược: xây dựng và bảo vệ Tổ quốc.',
        detailedSummary:
          'Ý 3: Giữ trọn cả hai vế: kết hợp sức mạnh dân tộc với sức mạnh thời đại, và kết hợp chặt chẽ hai nhiệm vụ chiến lược xây dựng – bảo vệ Tổ quốc.',
        conciseSummary:
          'Gạch đầu dòng 3: Kết hợp sức mạnh dân tộc + sức mạnh thời đại; kết hợp chặt chẽ 2 nhiệm vụ chiến lược: xây dựng và bảo vệ Tổ quốc.',
      },
      {
        code: 'C4-BH4',
        section: 'Bài học 4',
        sourcePoint:
          'Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân.',
        detailedSummary:
          'Ý 4: Giữ trọn cả hai vế: phát triển sáng tạo nghệ thuật chiến tranh nhân dân và xây dựng nền quốc phòng toàn dân.',
        conciseSummary:
          'Gạch đầu dòng 4: Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân.',
      },
    ],

    recallGroups: [
      {
        id: 'C4-G1',
        title: 'Nhóm 1: Nhận diện đủ 4 bài học lịch sử cốt lõi (từ năm 1945 đến nay)',
        sectionLabel: 'Câu 4 · 4 bài học lịch sử gốc',
        prompt:
          'Chọn TẤT CẢ các bài học lịch sử đúng của các cuộc kháng chiến bảo vệ Tổ quốc từ năm 1945 đến nay theo tài liệu của cô:',
        rephrasedPrompt:
          'Những bài học kinh nghiệm nào sau đây được đúc kết từ các cuộc kháng chiến bảo vệ Tổ quốc từ năm 1945 đến nay? (Chọn tất cả ý đúng)',
        referenceAnswerMd: `**Đáp án hoàn chỉnh – 4 bài học lịch sử gốc (Câu 4):**
1. Không ngừng phát huy tinh thần yêu nước của các tầng lớp nhân dân.
2. Củng cố, tăng cường khối đại đoàn kết toàn dân.
3. Kết hợp sức mạnh dân tộc và sức mạnh thời đại, kết hợp chặt chẽ hai nhiệm vụ chiến lược: xây dựng và bảo vệ Tổ quốc.
4. Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân.`,
        options: [
          {
            id: 'C4-G1-O1',
            text: 'Không ngừng phát huy tinh thần yêu nước của các tầng lớp nhân dân.',
            rephrasedText:
              'Liên tục khơi dậy và phát huy lòng yêu nước sâu rộng trong mọi tầng lớp nhân dân.',
            isCorrect: true,
            sourcePointCode: 'C4-BH1',
            distractorType: null,
            explanation:
              'Đúng (C4-BH1): Đây là bài học lịch sử thứ nhất trong tài liệu gốc của cô.',
          },
          {
            id: 'C4-G1-O2',
            text: 'Củng cố, tăng cường khối đại đoàn kết toàn dân.',
            rephrasedText: 'Thường xuyên giữ vững, củng cố và mở rộng khối đại đoàn kết toàn dân tộc.',
            isCorrect: true,
            sourcePointCode: 'C4-BH2',
            distractorType: null,
            explanation:
              'Đúng (C4-BH2): Củng cố, tăng cường khối đại đoàn kết toàn dân là bài học gốc thứ hai.',
          },
          {
            id: 'C4-G1-O3',
            text: 'Kết hợp sức mạnh dân tộc và sức mạnh thời đại, kết hợp chặt chẽ hai nhiệm vụ chiến lược: xây dựng và bảo vệ Tổ quốc.',
            rephrasedText:
              'Gắn kết sức mạnh nội lực dân tộc với sức mạnh thời đại, đồng thời kết hợp chặt chẽ hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc.',
            isCorrect: true,
            sourcePointCode: 'C4-BH3',
            distractorType: null,
            explanation:
              'Đúng (C4-BH3): Bài học gốc thứ ba gồm đầy đủ cả hai vế kết hợp sức mạnh dân tộc – thời đại và xây dựng – bảo vệ Tổ quốc.',
          },
          {
            id: 'C4-G1-O4',
            text: 'Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân.',
            rephrasedText:
              'Vận dụng sáng tạo nghệ thuật chiến tranh nhân dân gắn với xây dựng nền quốc phòng toàn dân vững chắc.',
            isCorrect: true,
            sourcePointCode: 'C4-BH4',
            distractorType: null,
            explanation:
              'Đúng (C4-BH4): Đây là bài học gốc thứ tư trong phần nội dung từ cô.',
          },
          {
            id: 'C4-G1-D1',
            text: 'Kết thúc 21 năm chống Mỹ, 30 năm chiến tranh giải phóng dân tộc và làm sụp đổ chủ nghĩa thực dân mới.',
            rephrasedText:
              'Khép lại 21 năm kháng chiến chống Mỹ, 30 năm chiến tranh giải phóng dân tộc, làm sụp đổ chủ nghĩa thực dân mới.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'cross_question',
            explanation:
              'Sai (Nhầm Câu 3 ↔ Câu 4): Nội dung này là Ý NGHĨA LỊCH SỬ của cuộc kháng chiến chống Mỹ ở Câu 3, không phải bài học lịch sử ở Câu 4.',
          },
          {
            id: 'C4-G1-D2',
            text: 'Tách biệt hai nhiệm vụ chiến lược: chỉ tập trung phát triển kinh tế trong thời bình và chỉ xây dựng quốc phòng khi xảy ra chiến tranh.',
            rephrasedText:
              'Thực hiện riêng rẽ hai nhiệm vụ: thời bình chỉ chuyên tâm xây dựng kinh tế, khi có chiến tranh mới bắt đầu xây dựng quốc phòng.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'detail_altered',
            explanation:
              'Sai (Thay đổi chi tiết quan trọng): Trái với bài học gốc yêu cầu KẾT HỢP CHẶT CHẼ hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc.',
          },
          {
            id: 'C4-G1-D3',
            text: 'Chỉ dựa vào quân đội chính quy hiện đại, không cần phát triển nghệ thuật chiến tranh nhân dân và nền quốc phòng toàn dân.',
            rephrasedText:
              'Đặt toàn bộ nhiệm vụ bảo vệ Tổ quốc vào lực lượng chính quy, lược bỏ nghệ thuật chiến tranh nhân dân và quốc phòng toàn dân.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'detail_altered',
            explanation:
              'Sai (Thay đổi chi tiết quan trọng): Bài học gốc khẳng định phải phát triển sáng tạo nghệ thuật chiến tranh nhân dân và xây dựng nền quốc phòng toàn dân.',
          },
          {
            id: 'C4-G1-D4',
            text: 'Đặt nguồn lực bên ngoài lên trên nội lực dân tộc, lấy sức mạnh thời đại thay thế khối đại đoàn kết toàn dân.',
            rephrasedText:
              'Coi trọng sức mạnh từ bên ngoài hơn nội lực trong nước, dùng yếu tố thời đại thay cho sức mạnh đại đoàn kết toàn dân.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'cause_effect_swap',
            explanation:
              'Sai (Đảo lệch quan hệ): Bài học yêu cầu củng cố khối đại đoàn kết toàn dân và KẾT HỢP sức mạnh dân tộc với sức mạnh thời đại, không thay thế nội lực dân tộc.',
          },
        ],
      },
      {
        id: 'C4-G2',
        title: 'Nhóm 2: Kiểm tra sâu từng vế thành tố trong 4 bài học lịch sử',
        sectionLabel: 'Câu 4 · Kiểm tra chi tiết từng vế',
        prompt:
          'Chọn TẤT CẢ các thành tố chính xác cấu thành 4 bài học lịch sử bảo vệ Tổ quốc từ năm 1945 đến nay (chú ý các bài học có 2 vế song hành):',
        rephrasedPrompt:
          'Khi triển khai đầy đủ các bài học lịch sử bảo vệ Tổ quốc từ 1945 đến nay, những vế nội dung nào bắt buộc phải có? (Chọn tất cả ý đúng)',
        referenceAnswerMd: `**Đáp án hoàn chỉnh – Đủ cả 5 vế thành tố của 4 bài học gốc:**
1. Phát huy tinh thần yêu nước của các tầng lớp nhân dân *(Bài học 1)*.
2. Củng cố, tăng cường khối đại đoàn kết toàn dân *(Bài học 2)*.
3. Kết hợp sức mạnh dân tộc và sức mạnh thời đại *(Bài học 3 – vế 1)*.
4. Kết hợp chặt chẽ hai nhiệm vụ chiến lược: xây dựng và bảo vệ Tổ quốc *(Bài học 3 – vế 2)*.
5. Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân *(Bài học 4)*.`,
        options: [
          {
            id: 'C4-G2-O1',
            text: 'Không ngừng phát huy tinh thần yêu nước của các tầng lớp nhân dân.',
            rephrasedText:
              'Phát huy liên tục lòng yêu nước trong đông đảo các tầng lớp nhân dân.',
            isCorrect: true,
            sourcePointCode: 'C4-BH1',
            distractorType: null,
            explanation: 'Đúng (C4-BH1): Thành tố cốt lõi của bài học thứ nhất.',
          },
          {
            id: 'C4-G2-O2',
            text: 'Củng cố, tăng cường khối đại đoàn kết toàn dân.',
            rephrasedText: 'Xây dựng, củng cố và tăng cường bền vững khối đại đoàn kết toàn dân.',
            isCorrect: true,
            sourcePointCode: 'C4-BH2',
            distractorType: null,
            explanation: 'Đúng (C4-BH2): Thành tố cốt lõi của bài học thứ hai.',
          },
          {
            id: 'C4-G2-O3',
            text: 'Kết hợp sức mạnh dân tộc và sức mạnh thời đại.',
            rephrasedText:
              'Kết hợp hài hòa giữa sức mạnh của dân tộc với sức mạnh của thời đại.',
            isCorrect: true,
            sourcePointCode: 'C4-BH3',
            distractorType: null,
            explanation: 'Đúng (C4-BH3 – vế 1): Nửa đầu của bài học thứ ba.',
          },
          {
            id: 'C4-G2-O4',
            text: 'Kết hợp chặt chẽ hai nhiệm vụ chiến lược: xây dựng và bảo vệ Tổ quốc.',
            rephrasedText:
              'Thực hiện song hành, gắn chặt hai nhiệm vụ chiến lược là xây dựng đất nước và bảo vệ Tổ quốc.',
            isCorrect: true,
            sourcePointCode: 'C4-BH3',
            distractorType: null,
            explanation: 'Đúng (C4-BH3 – vế 2): Nửa sau của bài học thứ ba.',
          },
          {
            id: 'C4-G2-O5',
            text: 'Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân.',
            rephrasedText:
              'Sáng tạo trong nghệ thuật chiến tranh nhân dân kết hợp xây dựng nền quốc phòng toàn dân.',
            isCorrect: true,
            sourcePointCode: 'C4-BH4',
            distractorType: null,
            explanation: 'Đúng (C4-BH4): Đầy đủ cả hai vế của bài học thứ tư.',
          },
          {
            id: 'C4-G2-D1',
            text: 'Chấm dứt sự thống trị của chủ nghĩa đế quốc và hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân trong cả nước.',
            rephrasedText:
              'Xóa bỏ hoàn toàn ách thống trị của chủ nghĩa đế quốc, hoàn thành cách mạng dân tộc dân chủ nhân dân trên toàn quốc.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'cross_question',
            explanation:
              'Sai (Nhầm Câu 3 ↔ Câu 4): Đây là kết quả và ý nghĩa lịch sử đối với Việt Nam của cuộc kháng chiến chống Mỹ, cứu nước (Câu 3), không phải thành tố của 4 bài học lịch sử bảo vệ Tổ quốc từ năm 1945 đến nay (Câu 4).',
          },
          {
            id: 'C4-G2-D2',
            text: 'Chỉ áp dụng trong phạm vi các cuộc kháng chiến chống ngoại xâm giai đoạn 1945–1975, không còn giá trị vận dụng từ sau năm 1975 đến nay.',
            rephrasedText:
              'Chỉ mang ý nghĩa tổng kết cho hai cuộc kháng chiến 1945–1975, không còn phù hợp với nhiệm vụ bảo vệ Tổ quốc giai đoạn sau 1975 đến nay.',
            isCorrect: false,
            sourcePointCode: null,
            distractorType: 'wrong_time',
            explanation:
              'Sai (Phương án nhiễu dựa trên phạm vi câu hỏi – không phải trích dẫn nguyên văn): Đề bài Câu 4 trong tài liệu giáo viên xác định rõ phạm vi là các cuộc kháng chiến bảo vệ Tổ quốc TỪ NĂM 1945 ĐẾN NAY, không giới hạn chỉ trong giai đoạn 1945–1975 hay dừng vận dụng sau năm 1975.',
          },
        ],
      },
    ],
  },
];

function validateAndWrite() {
  assert.equal(HISTORY_RECALL_SEED.length, 2, 'Must contain ONLY Câu 3 and Câu 4');
  assert.deepEqual(
    HISTORY_RECALL_SEED.map((e) => e.questionNumber),
    [3, 4],
    'Question numbers must be strictly [3, 4]',
  );

  const seenGroupIds = new Set<string>();
  const seenOptionIds = new Set<string>();
  const correctCounts: number[] = [];
  const distractorCounts: number[] = [];

  for (const essay of HISTORY_RECALL_SEED) {
    assert.equal(essay.subject, 'lich-su-12');
    assert.equal(essay.status, 'draft', 'Seed must default to draft until Admin approves');
    assert.ok(essay.detailedMd.length > 200, `${essay.id}: detailedMd too short`);
    assert.ok(essay.conciseMd.length > 150, `${essay.id}: conciseMd too short`);
    assert.ok(essay.comparisonRows.length > 0, `${essay.id}: missing comparisonRows`);

    const sourceCodes = new Set(essay.comparisonRows.map((r) => r.code));
    const coveredCodes = new Set<string>();

    for (const group of essay.recallGroups) {
      assert.ok(!seenGroupIds.has(group.id), `Duplicate group ID ${group.id}`);
      seenGroupIds.add(group.id);
      assert.notEqual(
        group.prompt.trim().toLowerCase(),
        group.rephrasedPrompt.trim().toLowerCase(),
        `Group ${group.id} rephrasedPrompt must differ from prompt`,
      );

      let cCount = 0;
      let dCount = 0;

      for (const opt of group.options) {
        assert.ok(!seenOptionIds.has(opt.id), `Duplicate option ID ${opt.id}`);
        seenOptionIds.add(opt.id);
        assert.ok(opt.explanation.trim().length >= 20, `Option ${opt.id} needs clear explanation`);
        assert.notEqual(
          opt.text.trim().toLowerCase(),
          opt.rephrasedText.trim().toLowerCase(),
          `Option ${opt.id} rephrasedText must differ from text`,
        );
        if (opt.isCorrect) {
          cCount += 1;
          assert.ok(
            opt.sourcePointCode && sourceCodes.has(opt.sourcePointCode),
            `Correct option ${opt.id} must map to valid comparisonRow code`,
          );
          coveredCodes.add(opt.sourcePointCode);
        } else {
          dCount += 1;
          assert.ok(opt.distractorType, `Distractor ${opt.id} must specify distractorType`);
        }
      }

      assert.ok(cCount >= 3, `Group ${group.id} needs >= 3 correct points`);
      assert.ok(dCount >= 2, `Group ${group.id} needs >= 2 distractors`);
      correctCounts.push(cCount);
      distractorCounts.push(dCount);
    }

    for (const code of sourceCodes) {
      assert.ok(
        coveredCodes.has(code),
        `Essay ${essay.id}: source point ${code} is NOT covered in recall bank!`,
      );
    }
  }

  // Verify non-fixed counts (Section III.1)
  assert.ok(
    new Set(correctCounts).size >= 3,
    `Correct counts must vary across groups, got ${JSON.stringify(correctCounts)}`,
  );
  assert.ok(
    new Set(distractorCounts).size >= 3,
    `Distractor counts must vary across groups, got ${JSON.stringify(distractorCounts)}`,
  );

  const outPath = path.resolve(process.cwd(), 'data', 'seed-history-recall.json');
  fs.writeFileSync(outPath, `${JSON.stringify(HISTORY_RECALL_SEED, null, 2)}\n`, 'utf8');
  console.log('HISTORY RECALL SEED VERIFIED & WRITTEN:', {
    essays: HISTORY_RECALL_SEED.length,
    comparisonRows: HISTORY_RECALL_SEED.map((e) => ({ id: e.id, rows: e.comparisonRows.length })),
    recallGroups: seenGroupIds.size,
    totalOptions: seenOptionIds.size,
    correctCountsByGroup: correctCounts,
    distractorCountsByGroup: distractorCounts,
    defaultStatus: HISTORY_RECALL_SEED.map((e) => e.status),
    outPath,
  });
}

validateAndWrite();
