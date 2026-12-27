import type { BiologySeedQuestionInput } from './biology-b1-b4.js';

const SYS_NOTE =
  ' *(Đáp án và lời giải do hệ thống tự giải và kiểm tra chéo, chưa phải đáp án chính thức của nhà trường.)*';

export const BIOLOGY_B9_B12_QUESTIONS: BiologySeedQuestionInput[] = [
  // ==================== BÀI 9. MỞ RỘNG HỌC THUYẾT MENDEL ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (10 câu)
  {
    id: 'SH12-B09-P1-01',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText: 'Thực chất của tương tác gene không allele là',
    options: {
      A: 'tác động qua lại giữa các sản phẩm của gene.',
      B: 'các gene tác động trực tiếp với nhau trong quá trình hình thành tính trạng.',
      C: 'các gene phân li độc lập, tác động riêng rẽ trong quá trình hình thành tính trạng.',
      D: 'các gene di truyền liên kết, tác động riêng rẽ trong quá trình hình thành tính trạng.',
    },
    correctAnswer: 'A',
    explanation:
      'Các gene không trực tiếp tác động vật lí lên nhau mà thực chất **tương tác gene không allele** là sự tác động qua lại giữa **các sản phẩm (polypeptide/protein/enzyme)** do các gene thuộc các locus khác nhau mã hóa để cùng hình thành một tính trạng.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 1 (tr. 21)',
  },
  {
    id: 'SH12-B09-P1-02',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText:
      'Cho các kiểu tương tác giữa các allele:\nI. Trội lặn hoàn toàn.\nII. Trội lặn không hoàn toàn.\nIII. Đồng trội.\nIV. Tương tác bổ sung.\nV. Tương tác cộng gộp.\nTương tác giữa các allele của cùng một gene gồm:',
    options: {
      A: 'I, II, III.',
      B: 'II, III, IV.',
      C: 'II, IV, V.',
      D: 'I, III, V.',
    },
    correctAnswer: 'A',
    explanation:
      'Tương tác giữa các allele của **cùng một gene** gồm: **trội lặn hoàn toàn (I)**, **trội lặn không hoàn toàn (II)** và **đồng trội (III)**. Tương tác bổ sung (IV) và cộng gộp (V) là tương tác giữa các gene không allele.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 2 (tr. 21)',
  },
  {
    id: 'SH12-B09-P1-03',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText:
      'Cho các kiểu tương tác giữa các allele:\nI. Trội lặn hoàn toàn.\nII. Trội lặn không hoàn toàn.\nIII. Đồng trội.\nIV. Tương tác bổ sung.\nV. Tương tác cộng gộp.\nTương tác giữa các allele thuộc các gene khác nhau gồm:',
    options: {
      A: 'I, II.',
      B: 'II, III.',
      C: 'III, IV.',
      D: 'IV, V.',
    },
    correctAnswer: 'D',
    explanation:
      'Tương tác giữa sản phẩm của các allele thuộc **các gene khác nhau (gene không allele)** gồm **tương tác bổ sung (IV)** và **tương tác cộng gộp (V)** (cùng các kiểu át chế).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 3 (tr. 21)',
  },
  {
    id: 'SH12-B09-P1-04',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText:
      'Ở người, nhóm máu ABO được quy định bởi một gen có 3 alen là Iᴬ, Iᴮ và I⁰. Sự xuất hiện của cả alen Iᴬ và Iᴮ trong kiểu gen quy định nhóm máu AB là kiểu tương tác nào?',
    options: {
      A: 'Trội không hoàn toàn',
      B: 'Tương tác át chế',
      C: 'Đồng trội',
      D: 'Phân li độc lập',
    },
    correctAnswer: 'C',
    explanation:
      'Ở người có kiểu gene $I^A I^B$, cả hai allele $I^A$ và $I^B$ đều biểu hiện độc lập tạo đồng thời kháng nguyên A và kháng nguyên B trên màng hồng cầu (nhóm máu AB) — đây là hiện tượng **đồng trội**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 4 (tr. 21–22)',
  },
  {
    id: 'SH12-B09-P1-05',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText:
      'Trường hợp hai hay nhiều cặp gene cùng tác động đến sự hình thành một tính trạng được gọi là hiện tượng',
    options: {
      A: 'gene đa hiệu.',
      B: 'trội không hoàn toàn.',
      C: 'tương tác gene không allele.',
      D: 'tương tác gene allele.',
    },
    correctAnswer: 'C',
    explanation:
      'Hai hay nhiều cặp gene thuộc các locus khác nhau cùng tác động (thông qua sản phẩm của chúng) đến sự hình thành một tính trạng là **tương tác gene không allele**. *(Lưu ý: Trong bản PDF gốc tr. 22, phương án thứ ba bị in nhầm nhãn "B." thay vì "C.")*' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 5 (tr. 22)',
    reviewStatus: 'approved',
    reviewNote:
      'Đã xử lý lỗi trình bày an toàn: bản PDF gốc tr. 22 in trùng nhãn "B." cho phương án thứ 3 (A, B, B, D); giữ nguyên nguyên văn nội dung 4 phương án, gán nhãn chuẩn A–D; đáp án C đã xác minh rõ ràng.',
  },
  {
    id: 'SH12-B09-P1-06',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText:
      'Ở vật nuôi và cây trồng, hầu hết các tính trạng quy định tốc độ sinh trưởng, năng suất, cân nặng,… đều thuộc loại tính trạng số lượng. Các tính trạng này thường là',
    options: {
      A: 'tính trạng đa gene, tương tác cộng gộp.',
      B: 'tính trạng đa gene, tương tác bổ sung.',
      C: 'tính trạng đơn gene, trội lặn hoàn toàn.',
      D: 'tính trạng đơn gene, đồng trội.',
    },
    correctAnswer: 'A',
    explanation:
      'Các **tính trạng số lượng** (năng suất, khối lượng, tốc độ sinh trưởng, chiều cao...) thường do nhiều cặp gene cùng quy định và mỗi allele trội đóng góp một phần nhỏ vào mức độ biểu hiện → **tính trạng đa gene, tương tác cộng gộp**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 6 (tr. 22)',
  },
  {
    id: 'SH12-B09-P1-07',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText:
      'Ở một loài thực vật, tính trạng màu hoa do hai cặp gene A, a và B, b phân li độc lập cùng qui định. Kiểu gene có cả allele A và allele B thì hoa có màu đỏ, kiểu gene chỉ có allele A hoặc chỉ có allele B thì hoa có màu vàng, kiểu gene không có 2 loại allele trên thì hoa có màu trắng. Kiểu gene nào sau đây quy định kiểu hình hoa đỏ?',
    options: {
      A: 'AaBb.',
      B: 'AAbb.',
      C: 'aaBB.',
      D: 'Aabb.',
    },
    correctAnswer: 'A',
    explanation:
      'Hoa đỏ đòi hỏi trong kiểu gene có mặt **đồng thời cả allele $A$ và allele $B$** ($A\text{-}B\text{-}$). Trong 4 phương án, chỉ có **$AaBb$** thỏa mãn; $AAbb$, $aaBB$, $Aabb$ đều cho hoa màu vàng.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 7 (tr. 22)',
  },
  {
    id: 'SH12-B09-P1-08',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText:
      'Khi thực hiện phép lai giữa hai cây hoa mõm chó thuần chủng có hoa màu đỏ và màu trắng với nhau thu được F1 toàn cây có hoa màu hồng. Cho F1 tự thụ phấn, thu được F2 có kiểu hình phân li theo tỉ lệ 1 đỏ : 2 hồng : 1 trắng. Có thể kết luận tính trạng màu hoa do',
    options: {
      A: 'một gene có 2 allele trội, lặn hoàn toàn quy định.',
      B: 'một gene có 2 allele trội, lặn không hoàn toàn quy định.',
      C: 'một gene có 2 allele đồng trội quy định.',
      D: 'hai gene, mỗi gene có 2 allele cùng quy định.',
    },
    correctAnswer: 'B',
    explanation:
      'Ở $F_2$ có $1 + 2 + 1 = 4$ tổ hợp giao tử $\\Rightarrow$ tính trạng do **1 gene có 2 allele** quy định. Thể dị hợp ($Aa$) có kiểu hình trung gian (hoa hồng) nên đây là **trội, lặn không hoàn toàn**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 8 (tr. 22)',
  },
  {
    id: 'SH12-B09-P1-09',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText:
      'Ở người, tính trạng màu da do ít nhất 3 cặp gene quy định. Màu da đậm dần theo sự tăng số lượng allele trội có trong kiểu gene. Hiện tượng này là kết quả của sự',
    options: {
      A: 'tương tác trực tiếp giữa các sản phẩm của gene theo kiểu cộng gộp.',
      B: 'tương tác gián tiếp giữa các sản phẩm của gene theo kiểu cộng gộp.',
      C: 'tác động đa hiệu của gene.',
      D: 'tương tác giữa các allele của cùng một gene.',
    },
    correctAnswer: 'B',
    explanation:
      'Theo SGK Sinh học 12 (KNTT), màu da người do nhiều cặp gene không allele mã hóa các enzyme/sản phẩm tổng hợp sắc tố melanin tích lũy độc lập, đóng góp cộng dồn vào độ đậm màu da — đây là **tương tác gián tiếp giữa các sản phẩm của gene theo kiểu cộng gộp**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 9 (tr. 22)',
  },
  {
    id: 'SH12-B09-P1-10',
    lesson: 'sinh-bai-9',
    questionType: 'mcq',
    questionText:
      'Ở một loài thực vật, cho lai các cây thuộc 2 dòng thuần chủng khác nhau thu được F1 100% cây hạt đỏ. Cho F1 tự tụ phấn, thu được F2 có tỉ lệ kiểu hình 9 cây hạt đỏ : 6 cây hạt nâu : 1 cây hạt trắng. Tính trạng trên di truyền theo quy luật di truyền nào?',
    options: {
      A: 'Phân li độc lập, sản phẩm của các gene tương tác trực tiếp kiểu cộng gộp.',
      B: 'Phân li độc lập, sản phẩm của các gene tương tác gián tiếp kiểu bổ sung.',
      C: 'Liên kết hoàn toàn, sản phẩm của các gene tương tác trực tiếp kiểu cộng gộp.',
      D: 'Liên kết hoàn toàn, sản phẩm của các gene tương tác trực tiếp kiểu bổ sung.',
    },
    correctAnswer: 'B',
    explanation:
      'Ở $F_2$ có $9 + 6 + 1 = 16$ tổ hợp giao tử ($= 4 \\times 4$), chứng tỏ $F_1$ dị hợp 2 cặp gene ($AaBb$) **phân li độc lập**. Tỉ lệ biến dạng $9\\ (A\\text{-}B\\text{-}) : 6\\ (A\\text{-}bb + aaB\\text{-}) : 1\\ (aabb)$ là tỉ lệ điển hình của **tương tác gián tiếp kiểu bổ sung** giữa sản phẩm hai gene không allele.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần I, Câu 10 (tr. 22)',
  },

  // Phần II: Trắc nghiệm đúng sai (2 câu)
  {
    id: 'SH12-B09-P2-01',
    lesson: 'sinh-bai-9',
    questionType: 'true_false',
    questionText:
      'Khi nói về sự tương tác giữa sản phẩm của các gene, các phát biểu dưới đây là đúng hay sai?',
    statements: {
      a: 'Chỉ có sự tương tác giữa các gene không alen còn các gene không alen không có sự tương tác với nhau.',
      b: 'Tương tác bổ sung chỉ xảy ra giữa hai gene không alen còn từ 3 gene trở lên không có tương tác này.',
      c: 'Màu da của con người do ít nhất 3 gene tương tác cộng gộp, càng có nhiều gene trội da càng đen.',
      d: 'Trong tương tác cộng gộp, các gene có vai trò như nhau trong việc hình thành tính trạng.',
    },
    correctAnswer: { a: false, b: false, c: true, d: true },
    explanation:
      '- **a) Sai:** Trong tế bào tồn tại cả tương tác giữa sản phẩm của các allele cùng một gene (trội hoàn toàn, trội không hoàn toàn, đồng trội) và giữa các gene không allele. *(Lưu ý: Đề gốc PDF tr. 22 in nhầm cụm "còn các gene không alen" thay vì "còn các gene alen", nhưng dù đọc theo nghĩa nào nhận định vẫn sai.)*\n' +
      '- **b) Sai:** Tương tác bổ sung có thể xảy ra giữa 2 hoặc nhiều hơn 2 gene không allele cùng tham gia chuỗi phản ứng chuyển hóa.\n' +
      '- **c) Đúng:** Màu da người là ví dụ kinh điển của tương tác cộng gộp do ít nhất 3 cặp gene quy định; càng nhiều allele trội thì lượng melanin tổng hợp càng lớn, da càng đậm màu.\n' +
      '- **d) Đúng:** Trong tương tác cộng gộp, mỗi allele trội thuộc các gene khác nhau đều đóng góp một lượng tương đương nhau vào sự biểu hiện của tính trạng.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần II, Câu 1 (tr. 22–23)',
    reviewStatus: 'approved',
    reviewNote:
      'Đã xác minh an toàn: ý a) giữ nguyên nguyên văn PDF tr. 22 (có lỗi gõ lặp cụm "còn các gene không alen"), tuy nhiên dù đọc nguyên văn hay theo ý định gốc ("còn các gene alen") thì ý a) vẫn chắc chắn Sai → đáp án S-S-Đ-Đ không thay đổi.',
  },
  {
    id: 'SH12-B09-P2-02',
    lesson: 'sinh-bai-9',
    questionType: 'true_false',
    questionText:
      'Ở một loài thực vật, màu sắc hoa là do sự tác động của hai cặp gene (A,a và B,b) phân li độc lập. Gene A và gene B tác động đến sự hình thành màu sắc hoa theo sơ đồ dưới đây. Các allele a và b không có chức năng trên. Cho các cây dị hợp về 2 cặp gene tự thụ phấn thu được F1. Theo lí thuyết, mỗi nhận định dưới đây là đúng hay sai?',
    media: [
      {
        url: '/images/biology/bio-b9-p2-c2.png',
        alt: 'Sơ đồ tương tác bổ sung giữa gen A và gen B tổng hợp sắc tố đỏ',
        caption: 'Sơ đồ chuyển hóa: Chất 1 (không màu) → Chất 2 (không màu) → Sắc tố đỏ nhờ enzyme A và enzyme B',
      },
    ],
    statements: {
      a: 'Trong số các cây hoa đỏ ở F1 thì cây thuần chủng chiếm tỉ lệ 1/9.',
      b: 'Các cây hoa trắng ở F1 chiếm tỉ lệ 7/9.',
      c: 'Tỉ lệ số cây hoa đỏ thuần chủng luôn lớn hơn số cây hoa trắng thuần chủng.',
      d: 'Chọn ngẫu nhiên một cây hoa trắng ở F1; xác suất lấy được cây thuần chủng là ¼',
    },
    correctAnswer: { a: true, b: false, c: false, d: false },
    explanation:
      'Từ sơ đồ: cần có cả enzyme A (allele $A$) và enzyme B (allele $B$) mới tạo sắc tố đỏ $\\Rightarrow A\\text{-}B\\text{-}$: hoa đỏ; các kiểu gene còn lại ($A\\text{-}bb, aaB\\text{-}, aabb$): hoa trắng.\n' +
      'Phép lai $AaBb \\times AaBb \\to F_1$: $9/16\\ A\\text{-}B\\text{-}$ (đỏ) : $7/16$ trắng ($3\\ A\\text{-}bb : 3\\ aaB\\text{-} : 1\\ aabb$).\n' +
      '- **a) Đúng:** Hoa đỏ thuần chủng là $AABB$ chiếm $1/16$; trong số các cây hoa đỏ ($9/16$) thì tỉ lệ thuần chủng là $\\dfrac{1/16}{9/16} = \\dfrac{1}{9}$.\n' +
      '- **b) Sai:** Cây hoa trắng ở $F_1$ chiếm tỉ lệ $\\dfrac{7}{16}$ (không phải $7/9$).\n' +
      '- **c) Sai:** Hoa đỏ thuần chủng chỉ có $AABB = \\dfrac{1}{16}$, trong khi hoa trắng thuần chủng gồm $AAbb + aaBB + aabb = \\dfrac{3}{16} > \\dfrac{1}{16}$.\n' +
      '- **d) Sai:** Trong số $7/16$ cây hoa trắng có $3/16$ cây thuần chủng ($AAbb, aaBB, aabb$), nên xác suất lấy được cây trắng thuần chủng là $\\dfrac{3}{7}$ (không phải $1/4$).' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần II, Câu 2 (tr. 23)',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (3 câu)
  {
    id: 'SH12-B09-P3-01',
    lesson: 'sinh-bai-9',
    questionType: 'short_answer',
    questionText:
      'Ở một giống lúa, chiều cao cây do 3 cặp gene (A,a; B,b; D,d) cùng quy định, các gene phân li độc lập. Cứ mỗi allele trội làm cho cây thấp đi 5 cm. Cây cao nhất có chiều cao 100 cm. Cây lai được tạo ra từ phép lai giữa cây thấp nhất với cây cao nhất có chiều cao ……. cm.',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'cm',
      tolerance: 0,
      expectedNumber: 85,
      displayAnswer: '85',
    },
    correctAnswer: '85',
    explanation:
      '- Do mỗi allele trội làm cây **thấp đi** $5\\text{ cm}$:\n' +
      '  - Cây cao nhất mang $0$ allele trội ($aabbdd$): cao $100\\text{ cm}$.\n' +
      '  - Cây thấp nhất mang $6$ allele trội ($AABBDD$): cao $100 - 6 \\times 5 = 70\\text{ cm}$.\n' +
      '- Phép lai: $AABBDD \\times aabbdd \\to F_1: AaBbDd$ (mang **$3$ allele trội**).\n' +
      '- Chiều cao cây lai $F_1$: $100 - 3 \\times 5 = \\mathbf{85\\text{ cm}}$.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần III, Câu 1 (tr. 23)',
  },
  {
    id: 'SH12-B09-P3-02',
    lesson: 'sinh-bai-9',
    questionType: 'short_answer',
    questionText:
      'Ở người, màu da di truyền theo kiểu tương tác cộng gộp giữa 3 cặp gene không allele (Aa, Bb, Dd) phân li độc lập, trong đó mỗi allele trội chỉ tạo ra một lượng nhỏ sắc tố làm da có màu, càng nhiều allele trội thì màu da càng đen. Khi hai người có kiểu gene dị hợp về 3 cặp gene nói trên lấy nhau thì có thể tạo ra đời con có bao nhiêu nhóm kiểu hình?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'nhóm kiểu hình',
      tolerance: 0,
      expectedNumber: 7,
      displayAnswer: '7',
    },
    correctAnswer: '7',
    explanation:
      '- Phép lai: $AaBbDd \\times AaBbDd$.\n' +
      '- Trong tương tác cộng gộp của $n = 3$ cặp gene dị hợp, số allele trội ở đời con có thể nhận các giá trị: $0, 1, 2, 3, 4, 5, 6$.\n' +
      '- Số nhóm kiểu hình tối đa ở đời con là $2n + 1 = 2 \\times 3 + 1 = \\mathbf{7}$ nhóm kiểu hình.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần III, Câu 2 (tr. 23)',
  },
  {
    id: 'SH12-B09-P3-03',
    lesson: 'sinh-bai-9',
    questionType: 'short_answer',
    questionText:
      'Khi nói về di truyền học Mendel, các nhận định dưới đây có bao nhiêu nhận định đúng?\na) Để xác định chính xác kiểu gene của cá thể có kiểu hình trội, ta sử dụng phép lai phân tích.\nb) Trong phép lai một tính trạng, để đời sau có kiểu hình xấp xỉ 3 trội: 1 lặn thì điều kiện cần sự phân li và tổ hợp của các cặp allele trong quá trình phát sinh giao tử.\nc) Nguyên nhân Mendel phát hiện ra quy luật phân li độc lập là do trong các phép lai, ông sử dụng dòng thuần chủng khác nhau về nhiều tính trạng.\nd) Nếu cơ thể có kiểu n kiểu gene đồng hợp, m kiểu gene dị hợp thì số kiểu hình tối đa ở đời con là $2^n$.',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'nhận định đúng',
      tolerance: 0,
      expectedNumber: 1,
      displayAnswer: '1',
    },
    correctAnswer: '1',
    explanation:
      '- **a) Đúng:** Phép lai phân tích (lai với cá thể mang kiểu hình lặn) giúp xác định kiểu gene đồng hợp trội hay dị hợp của cá thể mang kiểu hình trội (khi trội hoàn toàn).\n' +
      '- **b) Chưa chính xác về thuật ngữ:** Trong giảm phân tạo giao tử xảy ra sự **phân li** các allele (còn sự **tổ hợp** các allele xảy ra trong thụ tinh); ngoài ra tỉ lệ $3:1$ còn đòi hỏi tính trội hoàn toàn, P dị hợp, số lượng cá thể lớn và sức sống tương đương.\n' +
      '- **c) Sai:** Nguyên nhân cốt lõi giúp Mendel phát hiện quy luật phân li độc lập là các cặp gene quy định các tính trạng ông chọn tình cờ nằm trên **các cặp NST tương đồng khác nhau**.\n' +
      '- **d) Sai:** Với $m$ cặp gene dị hợp phân li độc lập (trội hoàn toàn), số kiểu hình tối đa khi tự thụ phấn là $2^m$ (không phải $2n$).\n' +
      '→ Kết luận: Có **1** nhận định đúng chặt chẽ là **a)** *(Lưu ý: Câu này thuộc kiến thức Bài 8 Mendel nhưng bị đặt nhầm vào Bài 9 trong đề cương PDF tr. 23; ý b có thể gây tranh luận nếu hiểu thoáng, đã gắn needs_review để Admin duyệt).* ' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 9, Phần III, Câu 3 (tr. 23)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Trong PDF tr. 23, câu hỏi này thực chất là câu hỏi về di truyền Mendel (Bài 8) bị đặt nhầm vào Bài 9 Phần III, đồng thời ý d) bị tô chữ đỏ trong bản gốc và ý b) diễn đạt chưa chặt ("sự phân li và tổ hợp... trong quá trình phát sinh giao tử"), khiến đáp án có thể dao động giữa 1 và 2. Cần Admin rà soát lại.',
  },

  // ==================== BÀI 10. DI TRUYỀN GIỚI TINH VÀ LIÊN KẾT VỚI GIỚI TÍNH ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (10 câu)
  {
    id: 'SH12-B10-P1-01',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText: 'Nhiễm sắc thể giới tính có đặc điểm nào sau đây?',
    options: {
      A: 'Có ở tế bào sinh dục, không có ở tế bào sinh dưỡng.',
      B: 'Mang gene quy định giới tính và gene quy định tính trạng thường.',
      C: 'Mang gene quy định giới tính, không mang gene quy định tính trạng thường.',
      D: 'Luôn tồn tại thành cặp tương đồng trong tế bào lưỡng bội.',
    },
    correctAnswer: 'B',
    explanation:
      'NST giới tính có mặt ở **cả tế bào sinh dưỡng và tế bào sinh dục**, có thể tồn tại thành cặp tương đồng ($XX$) hoặc không tương đồng ($XY, XO$), mang **cả gene quy định giới tính lẫn gene quy định các tính trạng thường** (như mù màu, máu khó đông trên X).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 1 (tr. 23–24)',
  },
  {
    id: 'SH12-B10-P1-02',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText: 'Ở người, gene SRY có vai trò nào sau đây?',
    options: {
      A: 'Quy định giới tính nữ.',
      B: 'Quy định giới tính nam.',
      C: 'Quy định giới tính đồng tính nữ.',
      D: 'Quy định giới tính đồng tính nam.',
    },
    correctAnswer: 'B',
    explanation:
      'Gene **SRY** (*Sex-determining Region Y*) nằm trên vùng không tương đồng của NST giới tính Y mã hóa nhân tố xác định tinh hoàn, giữ vai trò **quy định giới tính nam** ở người và nhiều loài thú.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 2 (tr. 24)',
  },
  {
    id: 'SH12-B10-P1-03',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText: 'Loài động vật nào sau đây có cặp nhiễm sắc thể giới tính XX – XY?',
    options: {
      A: 'Ong, kiến.',
      B: 'Chim, một số loài cá.',
      C: 'Người, ruồi giấm.',
      D: 'Châu chấu, dế.',
    },
    correctAnswer: 'C',
    explanation:
      '- **Người, thú, ruồi giấm:** hệ thống NST giới tính **$XX$ (cái) – $XY$ (đực)**.\n' +
      '- Ong, kiến: xác định giới tính theo mức bội thể ($2n$ cái, $n$ đực); Chim, bướm, một số cá: $ZZ$ (đực) – $ZW$ (cái); Châu chấu, dế: $XX$ (cái) – $XO$ (đực).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 3 (tr. 24)',
  },
  {
    id: 'SH12-B10-P1-04',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText:
      'Morgan phát hiện ra quy luật di truyền giới tính và quy luật di truyền liên kết với giới tính khi nghiên cứu ở đối tượng nào sau đây?',
    options: {
      A: 'đậu Hà Lan.',
      B: 'ruồi giấm.',
      C: 'Thỏ.',
      D: 'cây hoa phấn.',
    },
    correctAnswer: 'B',
    explanation:
      'Thomas Hunt Morgan đã chọn **ruồi giấm (*Drosophila melanogaster*)** làm đối tượng nghiên cứu và phát hiện ra di truyền liên kết với giới tính (tính trạng màu mắt đỏ/trắng trên NST X).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 4 (tr. 24)',
  },
  {
    id: 'SH12-B10-P1-05',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText:
      'Phát biểu nào sau đây đúng về bối cảnh ra đời thí nghiệm của Thomas Hunt Morgan phát hiện hiện tượng di truyền liên kết với giới tính?',
    options: {
      A: 'Năm 1910, ông tình cờ phát hiện thấy một con ruồi giấm cái duy nhất có mắt màu trắng, trong khi tất cả các con ruồi khác đều mắt đỏ.',
      B: 'Năm 1910, ông tình cờ phát hiện thấy một con ruồi giấm đực duy nhất có mắt màu trắng, trong khi tất cả các con ruồi khác đều mắt đỏ.',
      C: 'Năm 1905, ông tình cờ phát hiện thấy một con ruồi giấm cái duy nhất có mắt màu trắng, trong khi tất cả các con ruồi khác đều mắt đỏ.',
      D: 'Năm 1905, ông tình cờ phát hiện thấy một con ruồi giấm đực duy nhất có mắt màu trắng, trong khi tất cả các con ruồi khác đều mắt đỏ.',
    },
    correctAnswer: 'B',
    explanation:
      'Năm **1910**, trong phòng thí nghiệm nuôi ruồi giấm mắt đỏ, Morgan tình cờ phát hiện **một con ruồi giấm đực duy nhất có mắt màu trắng** ($X^wY$), từ đó tiến hành các phép lai dẫn tới phát hiện di truyền liên kết với giới tính.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 5 (tr. 24)',
  },
  {
    id: 'SH12-B10-P1-06',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText:
      'Morgan đã phát hiện ra quy luật di truyền liên kết với giới tính nhờ vào phép lai nào?',
    options: {
      A: 'Lai phân tích.',
      B: 'Lai kinh tế.',
      C: 'Lai thuận nghịch.',
      D: 'Lai nhiều cặp tính trạng.',
    },
    correctAnswer: 'C',
    explanation:
      'Morgan thực hiện phép **lai thuận nghịch** giữa ruồi giấm mắt đỏ và mắt trắng, thấy kết quả ở đời con khác nhau giữa hai phép lai và phân bố kiểu hình không đều ở hai giới → phát hiện gene quy định màu mắt nằm trên NST X.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 6 (tr. 24)',
  },
  {
    id: 'SH12-B10-P1-07',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText: 'Nhận định nào sau đây là sai về NST giới tính ở người?',
    options: {
      A: 'Các gene nằm trên nhiễm sắc thể giới tính X chỉ truyền cho giới XX.',
      B: 'Trên vùng tương đồng của NST giới tính X và Y, gene tồn tại thành từng cặp allele.',
      C: 'Các gene nằm trên nhiễm sắc thể giới tính Y chỉ truyền cho giới dị giao tử.',
      D: 'Gene lặn trên vùng không tương đồng của NST giới tính X di truyền chéo.',
    },
    correctAnswer: 'A',
    explanation:
      '**A sai:** NST giới tính X của người mẹ ($XX$) được truyền cho **cả con gái ($XX$) lẫn con trai ($XY$)**; chỉ có NST X của người bố ($XY$) mới chỉ truyền cho con gái ($XX$). Các nhận định B, C, D đều đúng.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 7 (tr. 24)',
  },
  {
    id: 'SH12-B10-P1-08',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText: 'Nhận định nào sau đây là sai về tỉ lệ giới tính theo lí thuyết?',
    options: {
      A: 'Tỉ lệ giới tính trong tự nhiên thường là 1 : 1.',
      B: 'Xác suất sinh con gái hoặc sinh con trai của mỗi cặp vợ chồng là khác nhau tùy vào trường hợp.',
      C: 'Người nam tạo ra hai loại tinh trùng X và Y với số lượng bằng nhau, người nữ chỉ tạo ra một loại trứng X.',
      D: 'Số lượng tinh trùng X bằng Y, xác suất thụ tinh của tinh trùng X bằng với tinh trùng Y dẫn đến tỉ lệ hợp tử XX bằng hợp tử XY.',
    },
    correctAnswer: 'B',
    explanation:
      '**B sai:** Theo lí thuyết, ở mỗi lần sinh của mỗi cặp vợ chồng, người bố tạo tinh trùng $X : Y = 1 : 1$, mẹ tạo $100\\%$ trứng $X$, nên xác suất sinh con trai ($XY$) hay con gái ($XX$) luôn là **$50\\%$** như nhau.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 8 (tr. 24)',
  },
  {
    id: 'SH12-B10-P1-09',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText: 'Tính trạng nào sau đây luôn di truyền từ bố cho con trai?',
    options: {
      A: 'Bệnh máu khó đông.',
      B: 'Bệnh mù màu.',
      C: 'Bệnh còi xương.',
      D: 'Tính trạng có túm lông trên vành tai',
    },
    correctAnswer: 'D',
    explanation:
      'Tính trạng **có túm lông trên vành tai** (hoặc dính ngón tay 2–3) thường được nêu trong SGK phổ thông là ví dụ của gene nằm trên **vùng không tương đồng của NST Y**, di truyền thẳng $100\\%$ từ bố cho con trai. Máu khó đông và mù màu nằm trên NST X.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 9 (tr. 24)',
  },
  {
    id: 'SH12-B10-P1-10',
    lesson: 'sinh-bai-10',
    questionType: 'mcq',
    questionText:
      'Người mù màu thực sự không nhìn thấy cả màu đỏ và màu xanh lá cây. Mù màu là một đặc điểm lặn liên kết với X. Điều nào sau đây là đúng về mô hình di truyền của bệnh mù màu?',
    options: {
      A: 'Nó theo một quá trình di truyền thẳng từ ông nội sang con trai rồi đến cháu trai.',
      B: 'Nó tuân theo sự di truyền trực tiếp từ mẹ sang con gái.',
      C: 'Gene bệnh từ ông ngoại sang cháu trai thông qua con gái mang gene bệnh.',
      D: 'Nó tuân theo quy luật di truyền của Mendel.',
    },
    correctAnswer: 'C',
    explanation:
      'Gene lặn trên vùng không tương đồng của NST X di truyền theo kiểu **di truyền chéo**: ông ngoại bị bệnh ($X^aY$) truyền $X^a$ cho con gái ($X^AX^a$, mang gene bệnh), sau đó người con gái này truyền $X^a$ cho con trai (cháu trai $X^aY$) gây biểu hiện bệnh.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần I, Câu 10 (tr. 24–25)',
  },

  // Phần II: Trắc nghiệm đúng sai (3 câu)
  {
    id: 'SH12-B10-P2-01',
    lesson: 'sinh-bai-10',
    questionType: 'true_false',
    questionText:
      'Ở người, khi nói về sự di truyền của allele lặn ở vùng không tương đồng trên nhiễm sắc thể giới tính X, trường hợp không xảy ra đột biến và mỗi gene quy định một tính trạng. Mỗi nhận định sau đây là ĐÚNG hay SAI khi xét về sự di truyền của allele này?',
    statements: {
      a: 'Con trai chỉ mang một allele lặn đã biểu hiện thành kiểu hình.',
      b: 'Allele của bố được truyền cho tất cả các con gái.',
      c: 'Con trai chỉ nhận gene từ mẹ, con gái chỉ nhận gene từ bố.',
      d: 'Đời con có thể có sự phân li kiểu hình khác nhau ở hai giới.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      '- **a) Đúng:** Nam giới có cặp $XY$, trên Y không có allele tương ứng nên chỉ cần $1$ allele lặn ($X^aY$) đã biểu hiện thành kiểu hình.\n' +
      '- **b) Đúng:** Bố ($XY$) luôn truyền NST X cho $100\\%$ con gái ($XX$).\n' +
      '- **c) Sai:** Con trai ($XY$) chỉ nhận NST X từ mẹ, nhưng con gái ($XX$) nhận **1 NST X từ bố và 1 NST X từ mẹ**.\n' +
      '- **d) Đúng:** Ví dụ $X^AY \\times X^AX^a$ sinh $100\\%$ con gái bình thường ($X^AX^A, X^AX^a$) nhưng $50\\%$ con trai bị bệnh ($X^aY$).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần II, Câu 1 (tr. 25)',
  },
  {
    id: 'SH12-B10-P2-02',
    lesson: 'sinh-bai-10',
    questionType: 'true_false',
    questionText:
      'Bệnh máu khó đông là một căn bệnh do gene lặn liên kết với nhiễm sắc thể X gây ra các vấn đề về đông máu. Một cặp vợ chồng có một con trai và một con gái, nhưng con trai là người duy nhất trong cả gia đình mắc bệnh máu khó đông. Mỗi nhận định sau đây là ĐÚNG hay SAI về sự biểu hiện bệnh máu khó đông nói trên?',
    statements: {
      a: 'Kiểu gene của bố mẹ là XaY × XAXa.',
      b: 'Con trai có thể có kiểu gene XAY hoặc XaY.',
      c: 'Xác suất sinh ra một đứa trẻ mắc bệnh máu khó đông nữa là 50%.',
      d: 'Bệnh này thường biểu hiện ở con gái nhiều hơn con trai.',
    },
    correctAnswer: { a: false, b: true, c: false, d: false },
    explanation:
      'Vì con trai là **người duy nhất** trong gia đình mắc bệnh ($X^aY$) nên bố bình thường ($X^AY$) và mẹ bình thường mang gene lặn ($X^AX^a$).\n' +
      'Phép lai $P: X^AY \\times X^AX^a \\to F_1: \\dfrac{1}{4}X^AX^A : \\dfrac{1}{4}X^AX^a : \\dfrac{1}{4}X^AY : \\dfrac{1}{4}X^aY$.\n' +
      '- **a) Sai:** Bố không bị bệnh nên kiểu gene của bố phải là $X^AY$ (không phải $X^aY$).\n' +
      '- **b) Đúng theo nghĩa rộng / Sai theo nghĩa chặt (cần GV chốt):** Nếu xét khả năng sinh con trai nói chung của cặp vợ chồng $X^AY \\times X^AX^a$ thì con trai có thể mang $X^AY$ hoặc $X^aY$ (**Đúng**). Tuy nhiên nếu xét chặt **người con trai hiện tại** trong gia đình (đề đã nêu rõ *"con trai là người duy nhất trong cả gia đình mắc bệnh"*) thì người con trai này chắc chắn là $X^aY$, không thể là $X^AY$ (**Sai**).\n' +
      '- **c) Sai:** Xác suất sinh thêm một đứa trẻ mắc bệnh ($X^aY$) là $\\dfrac{1}{4} = 25\\%$ (không phải $50\\%$).\n' +
      '- **d) Sai:** Bệnh do allele lặn trên X biểu hiện ở **nam nhiều hơn nữ** vì nam chỉ cần $1$ allele lặn ($X^aY$) còn nữ cần $2$ allele lặn ($X^aX^a$).' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần II, Câu 2 (tr. 25)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Ý b) ("Con trai có thể có kiểu gene XAY hoặc XaY") có 2 cách hiểu hợp lý: hiểu là người con trai hiện tại đang bị bệnh trong gia đình → chắc chắn XaY (Sai, đáp án S-S-S-S); hiểu là con trai nói chung sinh ra từ cặp vợ chồng XAY × XAXa → Đúng (S-Đ-S-S). Đề nghị giáo viên xác nhận ý b) trước khi duyệt.',
  },
  {
    id: 'SH12-B10-P2-03',
    lesson: 'sinh-bai-10',
    questionType: 'true_false',
    questionText:
      'Trong trường hợp một gene quy định một tính trạng, nếu kết quả lai thuận và lai nghịch khác nhau ở hai giới, tính trạng lặn xuất hiện ở giới dị giao tử (XY) nhiều hơn ở giới đồng giao tử (XX). Trong các nhận định sau đây về gene quy định tính trạng này, nhận định nào Đúng, nhận định nào Sai?',
    statements: {
      a: 'Gene nằm ngoài nhiễm sắc thể (ngoài nhân).',
      b: 'Gene trên nhiễm sắc thể giới tính X, không có alen tương ứng trên Y.',
      c: 'Gene trên nhiễm sắc thể giới tính Y, không có alen tương ứng trên X.',
      d: 'Gene trên nhiễm sắc thể thường.',
    },
    correctAnswer: { a: false, b: true, c: false, d: false },
    explanation:
      '- **a) Sai:** Gene ngoài nhân di truyền theo dòng mẹ, đời con giống mẹ và không phân biệt tỉ lệ giữa hai giới đực/cái.\n' +
      '- **b) Đúng:** Gene trên vùng không tương đồng của NST X cho kết quả lai thuận nghịch khác nhau ở hai giới và tính trạng lặn biểu hiện nhiều hơn ở giới dị giao tử $XY$ (chỉ cần $1$ allele lặn).\n' +
      '- **c) Sai:** Gene trên Y chỉ biểu hiện $100\\%$ ở giới $XY$, không bao giờ biểu hiện ở giới $XX$.\n' +
      '- **d) Sai:** Gene trên NST thường cho kết quả lai thuận nghịch giống nhau và phân bố đồng đều ở hai giới.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần II, Câu 3 (tr. 25)',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (3 câu)
  {
    id: 'SH12-B10-P3-01',
    lesson: 'sinh-bai-10',
    questionType: 'short_answer',
    questionText:
      'Ở người, bệnh mù màu đỏ và lục được quy định bởi một gene lặn nằm trên nhiễm sắc thể giới tính X, không có allele tương ứng trên nhiễm sắc thể Y. Người bị bệnh này không phân biệt được một số màu sắc như màu đỏ, xanh dương, xanh lục hoặc pha trộn giữa các màu này. Bố bị bệnh mù màu đỏ và lục; mẹ không biểu hiện bệnh. Họ có con trai đầu lòng bị bệnh mù màu đỏ và lục. Xác suất để họ sinh ra đứa con thứ hai là con gái bị bệnh mù màu đỏ và lục là bao nhiêu %?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: '%',
      tolerance: 0,
      expectedNumber: 25,
      displayAnswer: '25',
    },
    correctAnswer: '25',
    explanation:
      '- Quy ước: $X^A$ bình thường, $X^a$ bị bệnh mù màu.\n' +
      '- Bố bị bệnh: $X^aY$.\n' +
      '- Mẹ không bệnh nhưng sinh con trai đầu lòng bị bệnh ($X^aY$, nhận $X^a$ từ mẹ) $\\Rightarrow$ Mẹ có kiểu gene $X^AX^a$.\n' +
      '- Phép lai: $X^aY \\times X^AX^a \\to \\dfrac{1}{4}X^AX^a : \\dfrac{1}{4}X^aX^a : \\dfrac{1}{4}X^AY : \\dfrac{1}{4}X^aY$.\n' +
      '- Xác suất sinh đứa con thứ hai là **con gái bị bệnh** ($X^aX^a$) $= \\dfrac{1}{4} = \\mathbf{25\\%}$.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần III, Câu 1 (tr. 25)',
  },
  {
    id: 'SH12-B10-P3-02',
    lesson: 'sinh-bai-10',
    questionType: 'short_answer',
    questionText:
      'Có bao nhiêu nhận định sau đây là đúng?\na. NST giới tính mang gene quy định giới tính.\nb. Gene trên X được biểu hiện ở cả giới đực và giới cái.\nc. Tất cả các cặp NST giới tính đều tồn tại thành cặp tương đồng.\nd. Gene SRY có vai trò quyết định giới tính nam và nằm trên Y.',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'nhận định đúng',
      tolerance: 0,
      expectedNumber: 3,
      displayAnswer: '3',
    },
    correctAnswer: '3',
    explanation:
      '- **a) Đúng:** NST giới tính mang các gene quy định giới tính (và nhiều gene quy định tính trạng thường).\n' +
      '- **b) Đúng:** Cả giới cái ($XX$) và giới đực ($XY$) đều có NST X nên gene trên X biểu hiện ở cả hai giới.\n' +
      '- **c) Sai:** Cặp NST giới tính có thể không tương đồng (như $XY$, $ZW$) hoặc chỉ có $1$ chiếc ($XO$).\n' +
      '- **d) Đúng:** Gene $SRY$ nằm trên vùng không tương đồng của NST Y quyết định giới tính nam ở người.\n' +
      '→ Có **3** nhận định đúng (**a, b, d**).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần III, Câu 2 (tr. 25)',
  },
  {
    id: 'SH12-B10-P3-03',
    lesson: 'sinh-bai-10',
    questionType: 'short_answer',
    questionText:
      'Có bao nhiêu nhận định sau đây đúng?\na. Cặp XX là cặp NST tương đồng.\nb. Vùng không tương đồng của NST X và Y chứa gene có ở cả X và Y.\nc. NST thường luôn tồn tại thành từng cặp tương đồng.\nd. NST giới tính ở tất cả các loài đều giống nhau.',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'nhận định đúng',
      tolerance: 0,
      expectedNumber: 2,
      displayAnswer: '2',
    },
    correctAnswer: '2',
    explanation:
      '- **a) Đúng:** Hai chiếc NST X trong cặp $XX$ giống nhau về hình dạng, kích thước và trình tự locus → cặp tương đồng.\n' +
      '- **b) Sai:** Vùng **không tương đồng** chứa các gene đặc trưng **chỉ có trên X hoặc chỉ có trên Y** (vùng tương đồng mới có gene tồn tại ở cả X và Y).\n' +
      '- **c) Đúng:** Trong tế bào lưỡng bội bình thường ($2n$), các NST thường luôn tồn tại thành từng cặp tương đồng.\n' +
      '- **d) Sai:** Cơ chế NST giới tính đa dạng giữa các loài ($XX-XY$, $ZZ-ZW$, $XX-XO$...).\n' +
      '→ Có **2** nhận định đúng (**a, c**).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 10, Phần III, Câu 3 (tr. 25–26)',
  },

  // ==================== BÀI 11. LIÊN KẾT GENE VÀ HOÁN VỊ GENE ====================
  // Phần I: Trắc nghiệm nhiều lựa chọn (10 câu)
  {
    id: 'SH12-B11-P1-01',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText:
      'Đối tượng chủ yếu được Morgan sử dụng trong nghiên cứu di truyền để phát hiện ra quy luật di truyền liên kết gene và hoán vị gene là',
    options: {
      A: 'bí ngô',
      B: 'cà chua',
      C: 'đậu Hà Lan',
      D: 'ruồi giấm',
    },
    correctAnswer: 'D',
    explanation:
      'Morgan nghiên cứu trên **ruồi giấm (*Drosophila melanogaster*)** — loài có vòng đời ngắn, đẻ nhiều, dễ nuôi, số lượng NST ít ($2n = 8$) và có nhiều tính trạng tương phản rõ rệt.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 1 (tr. 26)',
  },
  {
    id: 'SH12-B11-P1-02',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText: 'Khi nói về liên kết gene, phát biểu nào sau đây đúng?',
    options: {
      A: 'Trong tế bào, các gene luôn di truyền cùng nhau thành một nhóm gene liên kết.',
      B: 'Liên kết gene đảm bảo sự di truyền bền vững của từng nhóm tính trạng.',
      C: 'Liên kết gene làm tăng sự xuất hiện biến dị tổ hợp.',
      D: 'Ở tất cả các loài động vật, liên kết gene chỉ có ở giới đực mà không có ở giới cái.',
    },
    correctAnswer: 'B',
    explanation:
      '**B đúng:** Liên kết gene (các gene cùng nằm trên một NST phân li cùng nhau) đảm bảo sự di truyền bền vững của từng nhóm tính trạng.\n' +
      '- A sai: mỗi NST lập thành 1 nhóm gene liên kết riêng, số nhóm gene liên kết bằng $n$.\n' +
      '- C sai: liên kết gene **hạn chế** biến dị tổ hợp.\n' +
      '- D sai: liên kết gene xảy ra ở cả hai giới (ở ruồi giấm, chỉ có hoán vị gene là chỉ xảy ra ở giới cái, còn liên kết hoàn toàn xảy ra ở giới đực).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 2 (tr. 26)',
  },
  {
    id: 'SH12-B11-P1-03',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText: 'Hiện tượng liên kết gene có ý nghĩa:',
    options: {
      A: 'làm tăng khả năng xuất hiện biến dị tổ hợp, làm tăng tính đa dạng của sinh giới.',
      B: 'hạn chế sự xuất hiện biến dị tổ hợp, tạo điều kiện cho các gene quý trên 2 NST tương đồng có điều kiện tái tổ hợp và di truyền cùng nhau.',
      C: 'đảm bảo sự di truyền bền vững của từng nhóm gene và hạn chế sự xuất hiện biến dị tổ hợp.',
      D: 'cho phép lập bản đồ gene, giúp rút ngắn thời gian chọn giống.',
    },
    correctAnswer: 'C',
    explanation:
      'Liên kết gene hoàn toàn **hạn chế sự xuất hiện biến dị tổ hợp** và **đảm bảo sự di truyền bền vững của từng nhóm gene/tính trạng**. (Lập bản đồ gene và tái tổ hợp các gene quý từ 2 NST tương đồng là ý nghĩa của **hoán vị gene**).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 3 (tr. 26)',
  },
  {
    id: 'SH12-B11-P1-04',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText: 'Liên kết gene là',
    options: {
      A: 'hiện tượng các gene trên cùng một NST luôn di truyền cùng nhau.',
      B: 'hiện tượng các gene trên các NST luôn di truyền cùng nhau.',
      C: 'hiện tượng các tính trạng trên cùng một NST luôn di truyền cùng nhau.',
      D: 'hiện tượng các tính trạng trên các NST luôn di truyền cùng nhau.',
    },
    correctAnswer: 'A',
    explanation:
      '**Liên kết gene** là hiện tượng **các gene** (không phải "các tính trạng") nằm **trên cùng một NST** phân li cùng nhau trong giảm phân và di truyền cùng nhau.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 4 (tr. 26)',
  },
  {
    id: 'SH12-B11-P1-05',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText: 'Cơ sở tế bào học giải thích cho hiện tượng liên kết gene là:',
    options: {
      A: 'mỗi gene nằm trên các NST tại các vị trí tương ứng gọi là locus, các gene phân bố dọc theo chiều dài của NST, các NST phân li trong giảm phân dẫn tới các gene trên cùng một NST phân li cùng nhau.',
      B: 'mỗi gene nằm trên NST tại một vị trí xác định gọi là locus, các gene phân bố dọc theo chiều dài của NST, các NST phân li trong giảm phân dẫn tới các gene trên cùng một NST phân li cùng nhau.',
      C: 'mỗi gene nằm trên NST tại một vị trí xác định gọi là locus, các gene phân bố dọc theo chiều dài của NST, các NST phân li trong giảm phân dẫn tới các gene ở các NST khác nhau phân li cùng nhau.',
      D: 'mỗi gene nằm trên NST tại một vị trác xác định gọi là locus, các gene phân bố dọc theo chiều dài của NST, các NST không phân li trong giảm phân dẫn tới các gene trên cùng một NST phân li cùng nhau.',
    },
    correctAnswer: 'B',
    explanation:
      'Mỗi gene nằm trên NST tại **một vị trí xác định gọi là locus**, các gene xếp dọc theo chiều dài NST; khi các NST phân li trong giảm phân thì các gene cùng nằm trên một NST sẽ **phân li cùng nhau**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 5 (tr. 26)',
  },
  {
    id: 'SH12-B11-P1-06',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText: 'Đâu không phải là vai trò của liên kết gene (liên kết hoàn toàn)?',
    options: {
      A: 'Liên kết gene làm tăng sự xuất hiện biến dị tổ hợp.',
      B: 'Trong tự nhiên, các gene có lợi đảm bảo cho sinh vật thích nghi với môi trường được tập hợp trên cùng một NST.',
      C: 'Đảm bảo sự di truyền ổn định của từng nhóm tính trạng.',
      D: 'Giải thích được sự di truyền cùng nhau của nhiều tính trạng ở các cá thể.',
    },
    correctAnswer: 'A',
    explanation:
      'Liên kết gene hoàn toàn **hạn chế** sự xuất hiện biến dị tổ hợp (làm tăng biến dị tổ hợp là vai trò của phân li độc lập và hoán vị gene) → **A không phải** vai trò của liên kết gene.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 6 (tr. 26)',
  },
  {
    id: 'SH12-B11-P1-07',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText:
      'Nếu các gene liên kết hoàn toàn, một gene qui định 1 tính trạng, gene trội là trội hoàn toàn thì phép lai cho tỉ lệ kiểu hình 3 : 1 là',
    options: {
      A: '$\\dfrac{AB}{ab} \\times \\dfrac{ab}{ab}$.',
      B: '$\\dfrac{AB}{ab} \\times \\dfrac{AB}{ab}$.',
      C: '$\\dfrac{Ab}{Ab} \\times \\dfrac{aB}{Ab}$.',
      D: '$\\dfrac{Ab}{aB} \\times \\dfrac{AB}{ab}$.',
    },
    correctAnswer: 'B',
    explanation:
      'Khi liên kết hoàn toàn:\n' +
      '- **B:** $\\dfrac{AB}{ab} \\times \\dfrac{AB}{ab} \\to 1\\dfrac{AB}{AB} : 2\\dfrac{AB}{ab} : 1\\dfrac{ab}{ab} \\Rightarrow$ tỉ lệ kiểu hình **$3\\ A\\text{-}B\\text{-} : 1\\ aabb$ ($3:1$)**.\n' +
      '- A cho tỉ lệ $1 : 1$; C cho tỉ lệ $1 : 1$; D cho tỉ lệ $2 : 1 : 1$.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 7 (tr. 27)',
  },
  {
    id: 'SH12-B11-P1-08',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText:
      'Biết rằng mỗi gene quy định một tính trạng, allele trội là trội hoàn toàn. Phép lai nào sau đây cho đời con có kiểu hình phân li theo tỉ lệ 1 : 1 : 1 : 1?',
    options: {
      A: '$\\dfrac{Ab}{ab} \\times \\dfrac{aB}{ab}$',
      B: '$\\dfrac{Ab}{ab} \\times \\dfrac{aB}{aB}$',
      C: '$\\dfrac{AB}{aB} \\times \\dfrac{Ab}{ab}$',
      D: '$\\dfrac{ab}{aB} \\times \\dfrac{ab}{ab}$',
    },
    correctAnswer: 'A',
    explanation:
      '- **A:** $\\dfrac{Ab}{ab} \\times \\dfrac{aB}{ab}$ (cho giao tử $1\\underline{Ab}:1\\underline{ab}$ và $1\\underline{aB}:1\\underline{ab}$) $\\to 1\\dfrac{Ab}{aB}\\ (A\\text{-}B\\text{-}) : 1\\dfrac{Ab}{ab}\\ (A\\text{-}bb) : 1\\dfrac{aB}{ab}\\ (aaB\\text{-}) : 1\\dfrac{ab}{ab}\\ (aabb) \\Rightarrow$ tỉ lệ kiểu hình **$1 : 1 : 1 : 1$**.\n' +
      '- B cho $1:1$; C cho $1:1$; D cho $1:1$.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 8 (tr. 27)',
  },
  {
    id: 'SH12-B11-P1-09',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText: 'Tần số hoán vị gene được tính bằng:',
    options: {
      A: 'tỉ lệ phần trăm các cá thể trong quần thể có kiểu gene đồng hợp về alen đó tại một thời điểm xác định.',
      B: 'tỉ lệ phần trăm các cá thể trong quần thể có kiểu hình do allele đó qui định tại một thời điểm xác định.',
      C: 'tỉ lệ phần trăm các cá thể mang allele đó trong quần thể tại một thời điểm xác định.',
      D: 'tỉ lệ phần trăm các giao tử tái tổ hợp và không vượt quá 50%.',
    },
    correctAnswer: 'D',
    explanation:
      '**Tần số hoán vị gene ($f$)** được tính bằng tổng tỉ lệ phần trăm các loại **giao tử tái tổ hợp** (hoán vị) sinh ra từ quá trình giảm phân và luôn thỏa mãn **$f \\le 50\\%$** (vì mỗi lần trao đổi chéo chỉ xảy ra giữa 2 trong 4 chromatid của cặp NST kép tương đồng).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 9 (tr. 27)',
  },
  {
    id: 'SH12-B11-P1-10',
    lesson: 'sinh-bai-11',
    questionType: 'mcq',
    questionText: 'Khi nói về hoán vị gene, phát biểu nào sau đây không đúng?',
    options: {
      A: 'Hoán vị gene là hiện tượng các allele tương ứng của một gene trao đổi vị trí cho nhau trên cặp NST kép tương đồng,',
      B: 'Hoán vị gene xảy ra ở kì đầu của giảm phân I và làm xuất hiện các giao tử mang tổ hợp allele mới.',
      C: 'Hoán vị gene là hiện tượng các allele tương ứng trên hai chromatid cùng nguồn gốc trao đổi vị trí cho nhau trên cặp NST tương đồng.',
      D: 'Sự trao đổi chéo giữa hai chromatid khác nguồn trong cặp NST kép tương đồng dẫn đến đổi chỗ các allele tương ứng của cùng một gene gọi là hoán vị gene.',
    },
    correctAnswer: 'C',
    explanation:
      '**C không đúng:** Hoán vị gene chỉ phát sinh do sự trao đổi chéo giữa **hai chromatid khác nguồn gốc (không chị em)** trong cặp NST kép tương đồng ở kì đầu giảm phân I. Hai chromatid **cùng nguồn gốc (chị em)** giống hệt nhau nên nếu đổi chỗ cũng không tạo ra tổ hợp allele mới.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần I, Câu 10 (tr. 27)',
  },

  // Phần II: Trắc nghiệm đúng sai (3 câu)
  {
    id: 'SH12-B11-P2-01',
    lesson: 'sinh-bai-11',
    questionType: 'true_false',
    questionText: 'Khi nói về ý nghĩa của hoán vị gene, mỗi nhận định sau Đúng hay Sai?',
    statements: {
      a: 'Làm tăng số loại giao tử mang tổ hợp gene mới trong giảm phân.',
      b: 'Làm cho các gene có lợi luôn di truyền cùng nhau, đảm bảo duy trì sự ổn định của loài.',
      c: 'Làm tăng nguồn biến dị di truyền cho tiến hóa và chọn giống.',
      d: 'Làm cơ sở để xây dựng bản đồ di truyền.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      '- **a) Đúng:** Hoán vị gene tạo ra các giao tử tái tổ hợp mang tổ hợp allele mới.\n' +
      '- **b) Sai:** Đảm bảo các gene cùng NST luôn di truyền cùng nhau duy trì sự ổn định là ý nghĩa của **liên kết gene hoàn toàn** (còn hoán vị gene phá vỡ nhóm liên kết cũ để tạo tổ hợp gene mới).\n' +
      '- **c) Đúng:** Tăng biến dị tổ hợp, cung cấp nguyên liệu cho tiến hóa và chọn giống.\n' +
      '- **d) Đúng:** Tần số hoán vị gene tỉ lệ thuận với khoảng cách giữa các gene trên NST ($1\\%\\text{ HVG} = 1\\text{ cM}$), là cơ sở lập bản đồ di truyền.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần II, Câu 1 (tr. 27)',
  },
  {
    id: 'SH12-B11-P2-02',
    lesson: 'sinh-bai-11',
    questionType: 'true_false',
    questionText:
      'Trong các thí nghiệm của Morgan, nhận định tính đúng – sai qua các phát biểu sau:',
    statements: {
      a: 'Morgan sử dụng ruồi giấm trong các thí nghiệm của mình.',
      b: 'Liên kết gene làm tăng sự xuất hiện các biến dị tổ hợp.',
      c: 'Các gene trên cùng một nhiễm sắc thể di truyền cùng nhau tạo nên nhóm gene liên kết.',
      d: 'Sự trao đổi chéo các chromatid chị em trong cặp nhiễm sắc thể kép tương đồng tạo nên hoán vị gene.',
    },
    correctAnswer: { a: true, b: false, c: true, d: false },
    explanation:
      '- **a) Đúng:** Morgan thực hiện các thí nghiệm kinh điển trên ruồi giấm.\n' +
      '- **b) Sai:** Liên kết gene **hạn chế** sự xuất hiện biến dị tổ hợp.\n' +
      '- **c) Đúng:** Tập hợp các gene cùng nằm trên một NST tạo thành một nhóm gene liên kết.\n' +
      '- **d) Sai:** Hoán vị gene do trao đổi chéo giữa hai **chromatid khác nguồn (không chị em)**, không phải chromatid chị em.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần II, Câu 2 (tr. 27)',
  },
  {
    id: 'SH12-B11-P2-03',
    lesson: 'sinh-bai-11',
    questionType: 'true_false',
    questionText:
      'Lai 2 cá thể đều dị hợp về 2 cặp gene (Aa và Bb). Trong tổng số các cá thể thu được ở đời con, số cá thể có kiểu gene đồng hợp lặn về cả 2 cặp gene trên chiếm tỉ lệ 4%. Biết 2 cặp gene này cùng nằm trên một cặp NST thường và không có đột biến xảy ra. Mỗi kết luận nào sau đây về kết quả của phép lai trên là đúng hay sai?',
    statements: {
      a: 'Hoán vị đã xảy ra ở cả bố và mẹ với tần số 20%.',
      b: 'Hoán vị đã xảy ra ở cả bố và mẹ với tần số 16%.',
      c: 'Hoán vị đã xảy ra ở bố hoặc mẹ với tần số 16%.',
      d: 'Hoán vị đã xảy ra ở cả bố và mẹ với tần số 40%.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'Đời con có $\\dfrac{ab}{ab} = 4\\% = 0{,}04 = P(\\underline{ab}_{\\text{bố}}) \\times P(\\underline{ab}_{\\text{mẹ}})$. Xét các khả năng kiểu gene bố mẹ đều dị hợp 2 cặp gene:\n' +
      '- **a) Đúng:** Nếu $P: \\dfrac{AB}{ab} \\times \\dfrac{Ab}{aB}$ và hoán vị ở cả hai bên với $f = 20\\%$: bên $\\dfrac{AB}{ab}$ cho $\\underline{ab} = \\dfrac{1-0{,}2}{2} = 0{,}4$; bên $\\dfrac{Ab}{aB}$ cho $\\underline{ab} = \\dfrac{0{,}2}{2} = 0{,}1 \\Rightarrow \\dfrac{ab}{ab} = 0{,}4 \\times 0{,}1 = 0{,}04 = 4\\%$.\n' +
      '- **b) Sai:** Nếu $f = 16\\%$ ở cả hai bên thì giao tử nhận giá trị $0{,}42$ hoặc $0{,}08$; các tích có thể là $0{,}42^2 = 17{,}64\\%$, $0{,}08^2 = 0{,}64\\%$ hoặc $0{,}42 \\times 0{,}08 = 3{,}36\\% \\neq 4\\%$.\n' +
      '- **c) Đúng:** Nếu $P: \\dfrac{AB}{ab}$ (liên kết hoàn toàn, cho $\\underline{ab} = 0{,}5$) $\\times \\dfrac{Ab}{aB}$ (hoán vị $f = 16\\%$, cho $\\underline{ab} = \\dfrac{0{,}16}{2} = 0{,}08$) $\\Rightarrow \\dfrac{ab}{ab} = 0{,}5 \\times 0{,}08 = 0{,}04 = 4\\%$.\n' +
      '- **d) Đúng:** Nếu $P: \\dfrac{Ab}{aB} \\times \\dfrac{Ab}{aB}$ và hoán vị ở cả hai bên với $f = 40\\%$, mỗi bên cho $\\underline{ab} = \\dfrac{0{,}4}{2} = 0{,}2 \\Rightarrow \\dfrac{ab}{ab} = 0{,}2 \\times 0{,}2 = 0{,}04 = 4\\%$.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần II, Câu 3 (tr. 27)',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (3 câu)
  {
    id: 'SH12-B11-P3-01',
    lesson: 'sinh-bai-11',
    questionType: 'short_answer',
    questionText:
      'Cho phép lai P: $\\dfrac{AB}{ab} \\times \\dfrac{Ab}{aB}$. Biết các gene liên kết hoàn toàn. Tính theo lí thuyết, tỉ lệ kiểu gene $\\dfrac{AB}{aB}$ ở F1 sẽ là bao nhiêu %?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: '%',
      tolerance: 0,
      expectedNumber: 25,
      displayAnswer: '25',
    },
    correctAnswer: '25',
    explanation:
      '- Vì các gene **liên kết hoàn toàn**:\n' +
      '  - $\\dfrac{AB}{ab}$ tạo giao tử: $0{,}5\\ \\underline{AB} : 0{,}5\\ \\underline{ab}$.\n' +
      '  - $\\dfrac{Ab}{aB}$ tạo giao tử: $0{,}5\\ \\underline{Ab} : 0{,}5\\ \\underline{aB}$.\n' +
      '- Tỉ lệ kiểu gene $\\dfrac{AB}{aB}$ ở $F_1 = 0{,}5 \\times 0{,}5 = 0{,}25 = \\mathbf{25\\%}$.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần III, Câu 1 (tr. 28)',
  },
  {
    id: 'SH12-B11-P3-02',
    lesson: 'sinh-bai-11',
    questionType: 'short_answer',
    questionText:
      'Cho biết không có đột biến, hoán vị gene giữa allele B và b ở cả bố và mẹ đều có tần số 20%. Tính theo lí thuyết, phép lai $\\dfrac{AB}{ab} \\times \\dfrac{Ab}{aB}$ cho đời con có kiểu gene $\\dfrac{Ab}{Ab}$ chiếm tỉ lệ bao nhiêu %?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: '%',
      tolerance: 0,
      expectedNumber: 4,
      displayAnswer: '4',
    },
    correctAnswer: '4',
    explanation:
      '- Với tần số hoán vị gene $f = 20\\%$ ở cả hai giới:\n' +
      '  - Cơ thể $\\dfrac{AB}{ab}$ tạo giao tử hoán vị $\\underline{Ab} = \\dfrac{f}{2} = \\dfrac{20\\%}{2} = 10\\% = 0{,}1$.\n' +
      '  - Cơ thể $\\dfrac{Ab}{aB}$ tạo giao tử liên kết $\\underline{Ab} = \\dfrac{100\\% - f}{2} = \\dfrac{80\\%}{2} = 40\\% = 0{,}4$.\n' +
      '- Tỉ lệ kiểu gene $\\dfrac{Ab}{Ab} = 0{,}1 \\times 0{,}4 = 0{,}04 = \\mathbf{4\\%}$.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần III, Câu 2 (tr. 28)',
  },
  {
    id: 'SH12-B11-P3-03',
    lesson: 'sinh-bai-11',
    questionType: 'short_answer',
    questionText:
      'Cho biết quá trình giảm phân không xảy ra đột biến nhưng xảy ra hoán vị gene với tần số 20%. Theo lí thuyết, tỉ lệ các loại giao tử AB được tạo ra từ quá trình giảm phân của cơ thể có kiểu gene $\\dfrac{AB}{ab}$ là bao nhiêu %?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: '%',
      tolerance: 0,
      expectedNumber: 40,
      displayAnswer: '40',
    },
    correctAnswer: '40',
    explanation:
      '- Ở cơ thể có kiểu gene $\\dfrac{AB}{ab}$, giao tử $\\underline{AB}$ là **giao tử liên kết**.\n' +
      '- Công thức: $\\underline{AB} = \\underline{ab} = \\dfrac{100\\% - f}{2} = \\dfrac{100\\% - 20\\%}{2} = \\mathbf{40\\%}$.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 11, Phần III, Câu 3 (tr. 28)',
  },

  // ==================== BÀI 12. ĐỘT BIẾN NHIỄM SẮC THỂ ====================
  // Phần I: Trắc nghiệm nhiều lựa chọn (15 câu)
  {
    id: 'SH12-B12-P1-01',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText:
      'Một đoạn NST được lặp lại một hoặc vài lần dẫn đến gia tăng số lượng bản sao của gene trên NST. Đây là dạng đột biến cấu trúc NST dạng:',
    options: {
      A: 'lặp đoạn.',
      B: 'đảo đoạn.',
      C: 'chuyển đoạn.',
      D: 'mất đoạn.',
    },
    correctAnswer: 'A',
    explanation:
      '**Đột biến lặp đoạn NST** làm một đoạn NST được lặp lại một hay nhiều lần, dẫn tới tăng số lượng bản sao của gene trên NST đó.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 1 (tr. 28)',
  },
  {
    id: 'SH12-B12-P1-02',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText: 'Phát biểu nào sau đây là không đúng về đột biến đảo đoạn NST?',
    options: {
      A: 'Có thể tạo ra gene mới.',
      B: 'Làm thay đổi vị trí gene trên NST.',
      C: 'Hầu hết đều làm tăng chiều dài của NST.',
      D: 'Có thể làm thay đổi mức độ biểu hiện của gene.',
    },
    correctAnswer: 'C',
    explanation:
      '**C không đúng:** Đảo đoạn chỉ xoay $180^\\circ$ một đoạn NST rồi gắn lại tại chỗ nên **không làm thay đổi chiều dài NST và số lượng gene trên NST** (nhưng làm đổi vị trí gene, có thể thay đổi mức độ biểu hiện gene hoặc đứt giữa gene tạo tổ hợp/gene mới).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 2 (tr. 28)',
  },
  {
    id: 'SH12-B12-P1-03',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText: 'Hậu quả của đột biến mất đoạn NST là:',
    options: {
      A: 'dẫn đến sự tăng cường hoặc giảm bớt sự biểu hiện tính trạng.',
      B: 'làm cho trình tự của gene trên NST bị thay đổi dẫn đến mức độ hoạt động của gene có thể tăng hoặc giảm, thậm chí không hoạt động.',
      C: 'có thể gây chết, giảm sức sống hoặc giảm khả năng sinh sản.',
      D: 'có thể ít ảnh hưởng tới sức sống hoặc gây chết hoặc mất khả năng sinh sản tùy theo mức độ đột biến.',
    },
    correctAnswer: 'C',
    explanation:
      'Đột biến **mất đoạn NST** làm mất nhiều gene nên thường gây hậu quả nghiêm trọng: **có thể gây chết, giảm sức sống hoặc giảm khả năng sinh sản** (ví dụ mất đoạn vai ngắn NST số 5 gây hội chứng tiếng mèo kêu; mất đoạn NST 21/22 gây ung thư máu ác tính).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 3 (tr. 28)',
  },
  {
    id: 'SH12-B12-P1-04',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText: 'Biểu đồ nhân ở người theo hình bên là loại đột biến nào?',
    media: [
      {
        url: '/images/biology/bio-b12-down-karyotype.png',
        alt: 'Bộ nhiễm sắc thể người có 3 NST số 21 và cặp giới tính XY',
        caption: 'Biểu đồ nhiễm sắc thể (karyotype) của bệnh nhân',
      },
    ],
    options: {
      A: 'thể ba nhiễm',
      B: 'thể không nhiễm',
      C: 'Thể một nhiễm',
      D: 'Thể bốn nhiễm',
    },
    correctAnswer: 'A',
    explanation:
      'Quan sát biểu đồ NST thấy cặp **NST số 21 có 3 chiếc** (còn các cặp khác đều có 2 chiếc, cặp giới tính XY) $\\Rightarrow$ công thức $2n + 1 = 47$ (**thể ba nhiễm** — hội chứng Down).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 4 (tr. 29)',
  },
  {
    id: 'SH12-B12-P1-05',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText: 'Phát biểu nào sau đây đúng về đột biến lệch bội?',
    options: {
      A: 'Phát sinh do sự tác động của các tác nhân gây đột biến hoặc rối loạn sinh lí nội bào làm cho một hoặc một số cặp NST không tương đồng không phân li trong phân bào.',
      B: 'Làm thay đổi trình tự gene trên nhiễm sắc thể',
      C: 'Làm thay đổi số lượng NST ở một hoặc toàn bộ cặp NST tương đồng.',
      D: 'Là loại đột biến làm tăng số lượng bộ NST của tế bào bằng cách kết hợp bộ NST của 2 hay nhiều loài.',
    },
    correctAnswer: 'C',
    explanation:
      'Theo định nghĩa chuẩn, **đột biến lệch bội** là đột biến làm **thay đổi số lượng NST ở một hay một số cặp NST tương đồng** (phát sinh do một hoặc một số cặp NST **tương đồng** không phân li trong phân bào).\n' +
      '*(Lưu ý: Trong bản PDF gốc tr. 29, cả phương án A lẫn C đều có lỗi diễn đạt — A ghi nhầm "không tương đồng" thay vì "tương đồng", còn C ghi nhầm "hoặc toàn bộ" thay vì "hoặc một số"; tạm chọn C gần nhất và gắn needs_review để Admin xem xét chỉnh sửa đề gốc.)*' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 5 (tr. 29)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Cả 4 phương án trong bản PDF gốc (tr. 29) đều có lỗi kỹ thuật: A viết sai "cặp NST không tương đồng" (phải là tương đồng), C viết sai "một hoặc toàn bộ cặp NST tương đồng" (nếu toàn bộ cặp thì là đa bội, phải là "một số"), B là đảo đoạn, D là dị đa bội. Cần Admin rà soát lại đáp án dự kiến của tổ Sinh học.',
  },
  {
    id: 'SH12-B12-P1-06',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText: 'Cơ chế phát sinh đột biến thể lệch bội là do tác nhân gây đột biến',
    options: {
      A: 'làm rối loạn sự phân li của 1 cặp NST ở kì sau của giảm phân',
      B: 'làm cho NST bị đứt gãy rồi tái kết hợp bất bình thường',
      C: 'làm cho một hoặc một số cặp NST không phân li trong phân bào',
      D: 'làm rối loạn quá trình nhân đôi hoặc trao đổi chéo của NST trong phân bào',
    },
    correctAnswer: 'C',
    explanation:
      'Cơ chế chung và đầy đủ nhất phát sinh đột biến **lệch bội** là tác nhân gây đột biến (hoặc rối loạn sinh lí nội bào) làm cho **một hoặc một số cặp NST không phân li trong phân bào** (nguyên phân hoặc giảm phân). Phương án A chưa đủ vì lệch bội có thể xảy ra ở nhiều hơn 1 cặp và cả trong nguyên phân.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 6 (tr. 29)',
  },
  {
    id: 'SH12-B12-P1-07',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText: 'Đột biến số lượng NST thường xảy ra do:',
    options: {
      A: 'Sự phân li không bình thường của NST trong giảm phân.',
      B: 'Sự thay đổi cấu trúc của NST.',
      C: 'Tác động của hóa chất.',
      D: 'Các yếu tố di truyền.',
    },
    correctAnswer: 'A',
    explanation:
      'Cơ chế trực tiếp thường gặp nhất gây ra đột biến số lượng NST (lệch bội và đa bội) là **sự phân li không bình thường của NST trong giảm phân** (tạo giao tử thừa hoặc thiếu NST, hoặc giao tử $2n$).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 7 (tr. 29)',
  },
  {
    id: 'SH12-B12-P1-08',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText: 'Tác hại của đột biến số lượng NST có thể gây ra:',
    options: {
      A: 'Tăng cường sức khỏe cho sinh vật.',
      B: 'Gây ra các rối loạn di truyền như hội chứng Turner.',
      C: 'Không ảnh hưởng đến di truyền.',
      D: 'Chỉ xảy ra ở thực vật.',
    },
    correctAnswer: 'B',
    explanation:
      'Đột biến số lượng NST (đặc biệt là lệch bội) làm mất cân bằng hệ gene, ở người gây ra các rối loạn/hội chứng di truyền nghiêm trọng như **hội chứng Turner ($45, XO$)**, Down ($47, +21$), Klinefelter ($47, XXY$)...' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 8 (tr. 29)',
  },
  {
    id: 'SH12-B12-P1-09',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText:
      'Một NST có trình tự các gene là ABCDEFG●HI bị đột biến thành NST có trình tự các gene là ADCBEFG●HI (● là tâm động NST). Đây là dạng đột biến nào?',
    options: {
      A: 'Mất đoạn.',
      B: 'Lặp đoạn.',
      C: 'Chuyển đoạn.',
      D: 'Đảo đoạn.',
    },
    correctAnswer: 'D',
    explanation:
      'So sánh trình tự gene trước và sau đột biến: `A [BCD] EFG●HI` $\\to$ `A [DCB] EFG●HI`. Đoạn `BCD` đã bị đứt ra, quay ngược $180^\\circ$ thành `DCB` rồi nối lại → **Đảo đoạn** (ngoài tâm động).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 9 (tr. 29)',
  },
  {
    id: 'SH12-B12-P1-10',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText:
      'Cho các thông tin:\n(I). Làm thay đổi hàm lượng DNA ở trong nhân tế bào.\n(II). Làm thay đổi chiều dài của phân tử DNA.\n(III). Xảy ra ở thực vật mà ít gặp ở động vật.\n(IV). Làm xuất hiện các allele mới trong quần thể.\nĐột biến mất đoạn NST có các đặc điểm là',
    options: {
      A: 'I và II.',
      B: 'III và IV.',
      C: 'I và III.',
      D: 'II và IV.',
    },
    correctAnswer: 'A',
    explanation:
      'Đột biến **mất đoạn NST** làm mất đi một đoạn DNA nên:\n' +
      '- **(I) Đúng:** Làm giảm (thay đổi) hàm lượng DNA trong nhân tế bào.\n' +
      '- **(II) Đúng:** Làm ngắn lại (thay đổi) chiều dài phân tử DNA cấu trúc nên NST.\n' +
      '- (III) Sai: đặc điểm "thường gặp ở thực vật, ít gặp ở động vật" là của đột biến **đa bội**.\n' +
      '- (IV) Sai: làm xuất hiện allele mới là vai trò của **đột biến gene**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 10 (tr. 29)',
  },
  {
    id: 'SH12-B12-P1-11',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText: 'Dạng đột biến nào không làm thay đổi số lượng gene trên nhiễm sắc thể?',
    options: {
      A: 'Mất đoạn.',
      B: 'Lặp đoạn.',
      C: 'Chuyển đoạn.',
      D: 'Đảo đoạn.',
    },
    correctAnswer: 'D',
    explanation:
      '**Đảo đoạn NST** chỉ làm thay đổi trật tự sắp xếp các gene trong đoạn bị đảo, **không làm thêm bớt** nên không làm thay đổi số lượng gene trên NST (mất đoạn làm giảm, lặp đoạn làm tăng, chuyển đoạn giữa 2 NST thường làm thay đổi số lượng gene trên mỗi NST).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 11 (tr. 29)',
  },
  {
    id: 'SH12-B12-P1-12',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText:
      'Hình vẽ dưới đây mô tả bộ NST của thể bình thường và thể đột biến ở một loài sinh vật. Hãy cho biết dạng đột biến số lượng nhiễm sắc thể đã xảy ra?',
    media: [
      {
        url: '/images/biology/bio-b12-p1-c12.png',
        alt: 'So sánh bộ NST bình thường 2n=6 với bộ NST đột biến có 3 chiếc ở cặp giữa',
        caption: 'Bộ NST bình thường (trái) và bộ NST của thể đột biến (phải)',
      },
    ],
    options: {
      A: 'Thể một nhiễm',
      B: 'Thể bốn nhiễm',
      C: 'Thể khuyết nhiễm',
      D: 'Thể ba nhiễm',
    },
    correctAnswer: 'D',
    explanation:
      'Bộ NST bình thường có $2n = 6$ ($3$ cặp tương đồng: cặp lớn, cặp trung bình, cặp nhỏ). Ở thể đột biến, cặp NST kích thước trung bình có **$3$ chiếc** ($2n + 1 = 7$) → **Thể ba nhiễm**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 12 (tr. 30)',
  },
  {
    id: 'SH12-B12-P1-13',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText:
      'Một loài thực vật lưỡng bội có 12 nhóm gene liên kết. Giả sử có 6 thể đột biến của loài này được kí hiệu từ I đến VI có số lượng NST ở kì giữa trong mỗi tế bào sinh dưỡng như bảng trong hình. Cho biết số lượng NST trong tất cả các cặp ở mỗi tế bào của mỗi thể đột biến là bằng nhau. Trong các thể đột biến trên, các thể đột biến đa bội chẵn là',
    media: [
      {
        url: '/images/biology/bio-b12-p1-c13-table.png',
        alt: 'Bảng số lượng NST của 6 thể đột biến I=48, II=84, III=72, IV=36, V=60, VI=108',
        caption: 'Số lượng NST trong một tế bào sinh dưỡng của các thể đột biến I – VI',
      },
    ],
    options: {
      A: 'I, III, IV, V.',
      B: 'II, VI.',
      C: 'I, III.',
      D: 'I, II, III, V.',
    },
    correctAnswer: 'C',
    explanation:
      '- Loài có $12$ nhóm gene liên kết $\\Rightarrow n = 12$ ($2n = 24$).\n' +
      '- Đối chiếu bảng số liệu:\n' +
      '  - **I:** $48 = 4n$ (**đa bội chẵn**)\n' +
      '  - II: $84 = 7n$ (đa bội lẻ)\n' +
      '  - **III:** $72 = 6n$ (**đa bội chẵn**)\n' +
      '  - IV: $36 = 3n$ (đa bội lẻ)\n' +
      '  - V: $60 = 5n$ (đa bội lẻ)\n' +
      '  - VI: $108 = 9n$ (đa bội lẻ)\n' +
      '→ Các thể đa bội chẵn là **I, III** (phương án **C**).' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 13 (tr. 30)',
  },
  {
    id: 'SH12-B12-P1-14',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText:
      'Có một bệnh nhân bị đột biến số lượng NST. Khi sử dụng phương pháp tế bào học để xác định số lượng NST có trong mỗi tế bào sinh dưỡng thì thấy rằng khi tế bào đang ở kì giữa thì trong mỗi tế bào có 47 NST đang ở dạng kép. Khả năng bệnh nhân này thuộc loại thể đột biến nào sau đây?',
    options: {
      A: 'hội chứng Klinefelter, Turner, Siêu nữ.',
      B: 'Hội chứng Down, Turner, Klinefelter.',
      C: 'Ung thư máu, hội chứng Down.',
      D: 'Hội chứng Down, Klinefelter, Siêu nữ.',
    },
    correctAnswer: 'D',
    explanation:
      'Người bình thường có $2n = 46$ NST. Tế bào sinh dưỡng có **$47$ NST** ($2n + 1$, thể ba nhiễm) tương ứng với các hội chứng:\n' +
      '- **Down:** $47, +21$\n' +
      '- **Klinefelter:** $47, XXY$\n' +
      '- **Siêu nữ (3X):** $47, XXX$\n' +
      '*(Loại A, B vì Turner có $45$ NST; loại C vì ung thư máu là đột biến cấu trúc NST.)*' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 14 (tr. 30)',
  },
  {
    id: 'SH12-B12-P1-15',
    lesson: 'sinh-bai-12',
    questionType: 'mcq',
    questionText: 'Hình sau mô tả cơ chế phát sinh dạng đột biến cấu trúc NST nào?',
    media: [
      {
        url: '/images/biology/bio-b12-p1-c15.png',
        alt: 'Sơ đồ NST uốn vòng làm đứt rời đoạn f-e-d tạo NST ngắn hơn chỉ còn a b • c g',
        caption: 'Cơ chế phát sinh dạng đột biến cấu trúc NST',
      },
    ],
    options: {
      A: 'Đảo đoạn.',
      B: 'Chuyển đoạn.',
      C: 'Mất đoạn.',
      D: 'Lặp đoạn.',
    },
    correctAnswer: 'C',
    explanation:
      'Trên hình, NST ban đầu mang trình tự `a b • c d e f g` uốn vòng ở đoạn `d-e-f`, sau đó vòng tròn mang đoạn `d-e-f` bị **đứt tách rời khỏi NST**, để lại NST đột biến ngắn hơn chỉ còn `a b • c g` → **Mất đoạn** (mất đoạn giữa).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần I, Câu 15 (tr. 30)',
  },

  // Phần II: Trắc nghiệm đúng sai (4 câu — gồm 2 câu đánh số "Câu 3" trong PDF)
  {
    id: 'SH12-B12-P2-01',
    lesson: 'sinh-bai-12',
    questionType: 'true_false',
    questionText:
      'Trisomy 21 còn được gọi là Hội chứng Down, là một rối loạn di truyền do lỗi di truyền trên nhiễm sắc thể. Hội chứng Down xảy ra ở khoảng 1 trên 700 trẻ sinh ra sống, hoặc khoảng 6.000 trẻ sơ sinh mỗi năm. Hội chứng Down là Trisomy phổ biến nhất. Mặc dù hầu hết các ca Trisomy là do lỗi di truyền ngẫu nhiên, nhưng những người mẹ trên 35 tuổi có nguy cơ sinh con mắc hội chứng Down cao hơn. Hội chứng Down gây ra một loạt các suy giảm trí tuệ và chậm phát triển cũng như các tình trạng sức khỏe. Dưới đây là biểu đồ NST của Hội chứng Down. Mỗi nhận định sau đây là Đúng hay Sai về Hội chứng Down?',
    media: [
      {
        url: '/images/biology/bio-b12-down-karyotype.png',
        alt: 'Biểu đồ NST của Hội chứng Down có 3 chiếc ở cặp số 21',
        caption: 'Biểu đồ NST của người mắc hội chứng Down (Trisomy 21)',
      },
    ],
    statements: {
      a: 'Là dạng đột biến lệch bội dạng thể một nhiễm.',
      b: 'Người mắc hội chứng Down có 47 NST trong tế bào đột biến.',
      c: 'Do một cặp NST của bố hoặc mẹ không phân li trong giảm phân.',
      d: 'Tỉ lệ trẻ em mắc Hội chứng Down gia tăng cùng với tuổi của người mẹ.',
    },
    correctAnswer: { a: false, b: true, c: true, d: true },
    explanation:
      '- **a) Sai:** Hội chứng Down (Trisomy 21) là dạng **thể ba nhiễm** ($2n + 1$), không phải thể một nhiễm ($2n - 1$).\n' +
      '- **b) Đúng:** Có $3$ chiếc ở cặp NST số $21$ nên tổng số NST trong tế bào sinh dưỡng là $47$.\n' +
      '- **c) Đúng:** Phát sinh chủ yếu do cặp NST số $21$ ở bố hoặc mẹ (thường là ở trứng của mẹ) không phân li trong giảm phân tạo giao tử $n + 1 = 24$, kết hợp với giao tử bình thường $n = 23$ tạo hợp tử $47$.\n' +
      '- **d) Đúng:** Theo thống kê y học và dữ kiện đoạn văn, tuổi mẹ càng cao (đặc biệt trên 35 tuổi) thì nguy cơ không phân li cặp NST 21 càng tăng.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần II, Câu 1 (tr. 30–31)',
  },
  {
    id: 'SH12-B12-P2-02',
    lesson: 'sinh-bai-12',
    questionType: 'true_false',
    questionText:
      'Khi nói về hậu quả của đột biến chuyển đoạn NST, những phát biểu sau đây đúng hay sai?',
    statements: {
      a: 'Không làm thay đổi thành phần và số lượng gene trong nhóm gen liên kết.',
      b: 'Làm cho một gene nào đó đang hoạt động có thể ngừng hoạt động.',
      c: 'Có thể làm giảm khả năng sinh sản của thể đột biến.',
      d: 'Có thể làm thay đổi chiều dài của phân tử DNA cấu trúc nên NST đó.',
    },
    correctAnswer: { a: false, b: true, c: true, d: true },
    explanation:
      '- **a) Sai:** Chuyển đoạn giữa hai NST không tương đồng đưa gene từ NST này sang NST khác nên **làm thay đổi thành phần và số lượng gene trong nhóm gene liên kết**.\n' +
      '- **b) Đúng:** Thay đổi vị trí gene (hiệu ứng vị trí) hoặc điểm đứt gãy rơi vào vùng điều hòa/mã hóa có thể khiến gene đang hoạt động ngừng hoạt động.\n' +
      '- **c) Đúng:** Chuyển đoạn lớn gây khó khăn khi tiếp hợp NST trong giảm phân, thường gây chết hoặc giảm khả năng sinh sản.\n' +
      '- **d) Đúng:** Chuyển đoạn không tương hỗ hoặc trao đổi hai đoạn có kích thước khác nhau làm thay đổi chiều dài NST và phân tử DNA.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần II, Câu 2 (tr. 31)',
  },
  {
    id: 'SH12-B12-P2-03',
    lesson: 'sinh-bai-12',
    questionType: 'true_false',
    questionText:
      'Hình ảnh sau chụp bộ nhiễm sắc thể bất thường của một người. Mỗi nhận định sau là Đúng hay Sai khi nói tình trạng của người này?',
    media: [
      {
        url: '/images/biology/bio-b12-p2-c3a.png',
        alt: 'Bộ NST người bất thường chỉ có 1 chiếc X ở cặp giới tính (45, XO)',
        caption: 'Bộ nhiễm sắc thể bất thường (khoanh tròn đỏ ở cặp NST giới tính)',
      },
    ],
    statements: {
      a: 'Người này trong tế bào có 46 nhiễm sắc thể.',
      b: 'Đột biến này làm giảm số lượng nhiễm sắc thể của cặp nhiễm sắc thể giới tính ở người.',
      c: 'Sử dụng phương pháp phả hệ có thể phát hiện sớm bệnh này.',
      d: 'Hội chứng này gọi là Turner. Điều này xảy ra do tinh trùng của bố và trứng của mẹ kết hợp một cách ngẫu nhiên mà hợp tử có bộ nhiễm sắc thể kí hiệu (45, X) hoặc (45, XO).',
    },
    correctAnswer: { a: false, b: true, c: false, d: true },
    explanation:
      'Hình vẽ khoanh tròn đỏ cặp NST giới tính chỉ có $1$ chiếc X ($XO$) $\\Rightarrow$ bộ NST có $45$ chiếc ($45, XO$ — hội chứng Turner).\n' +
      '- **a) Sai:** Người này chỉ có **$45$ NST** ($2n - 1$), không phải $46$.\n' +
      '- **b) Đúng:** Mất $1$ NST giới tính ở cặp số $23$.\n' +
      '- **c) Sai:** Hội chứng Turner do đột biến lệch bội phát sinh ngẫu nhiên trong giảm phân và người bệnh thường vô sinh nên không truyền qua nhiều thế hệ; để phát hiện sớm trước sinh phải dùng **phương pháp tế bào học (lập karyotype)** từ tế bào dịch ối hoặc nhau thai, không dùng phương pháp phả hệ.\n' +
      '- **d) Đúng:** Đây là hội chứng **Turner**, hợp tử mang bộ NST $(45, X)$ hoặc $(45, XO)$ do giao tử $22 + 0$ kết hợp với giao tử $22 + X$.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần II, Câu 3 (thứ nhất, tr. 31)',
  },
  {
    id: 'SH12-B12-P2-04',
    lesson: 'sinh-bai-12',
    questionType: 'true_false',
    questionText:
      'Quan sát hình ảnh sau đây và cho biết các phát biểu sau đây là Đúng (Đ) hay Sai (S)?',
    media: [
      {
        url: '/images/biology/bio-b12-p2-c3b.png',
        alt: 'Bộ NST người khoanh tròn cặp 21 có 3 chiếc, cặp giới tính XY',
        caption: 'Bộ nhiễm sắc thể bất thường ở cặp số 21 (khoanh tròn đỏ)',
      },
    ],
    statements: {
      a: 'Bệnh nhân có khả năng mắc hội chứng Down.',
      b: 'Phương pháp được áp dụng để xác định chính xác sự hiện diện của NST thừa là xét nghiệm di truyền phân tử.',
      c: 'Bệnh nhân có thể học nhanh hơn trẻ em bình thường.',
      d: 'Nếu một gia đình có tiền sử mắc hội chứng này, họ cần tìm kiếm tư vấn di truyền trong việc lập kế hoạch sinh con.',
    },
    correctAnswer: { a: true, b: false, c: false, d: true },
    explanation:
      'Hình vẽ khoanh tròn đỏ cặp NST số $21$ có **$3$ chiếc** ($47, XY, +21$ — hội chứng Down).\n' +
      '- **a) Đúng:** Có $3$ NST số $21$ là đặc trưng của hội chứng Down.\n' +
      '- **b) Sai:** Phương pháp chẩn đoán chuẩn để quan sát và xác định trực tiếp NST thừa như hình vẽ là **phương pháp tế bào học (lập nhiễm sắc thể đồ / karyotype)**, không phải xét nghiệm di truyền phân tử thuần túy. *(Lưu ý: Trong y học hiện đại, NIPT/QF-PCR cũng hỗ trợ sàng lọc/phát hiện nhanh trisomy 21 nên ý b có thể gây tranh luận, đã gắn needs_review.)*\n' +
      '- **c) Sai:** Trẻ mắc hội chứng Down bị chậm phát triển trí tuệ, không thể học nhanh hơn trẻ bình thường.\n' +
      '- **d) Đúng:** Gia đình có tiền sử (đặc biệt trường hợp Down do chuyển đoạn cân bằng ở bố/mẹ) cần được tư vấn di truyền và sàng lọc trước sinh.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần II, Câu 3 (thứ hai, tr. 31–32)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Đề cương PDF tr. 31–32 đánh trùng số thứ tự "Câu 3" cho hai câu Đúng/Sai liên tiếp; đồng thời ý b) phân biệt xét nghiệm tế bào học (karyotype) với di truyền phân tử (NIPT/PCR) có thể cần tổ Sinh học thống nhất đáp án.',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (4 câu)
  {
    id: 'SH12-B12-P3-01',
    lesson: 'sinh-bai-12',
    questionType: 'short_answer',
    questionText:
      'Ở một loài thực vật có bộ NST 2n = 14. Tế bào lá của loài thực vật này thuộc thể ba nhiễm sẽ có số NST là bao nhiêu?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'NST',
      tolerance: 0,
      expectedNumber: 15,
      displayAnswer: '15',
    },
    correctAnswer: '15',
    explanation:
      'Tế bào lá là tế bào sinh dưỡng ($2n$). Thể ba nhiễm có công thức bộ NST là **$2n + 1 = 14 + 1 = 15$ NST**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần III, Câu 1 (tr. 32)',
  },
  {
    id: 'SH12-B12-P3-02',
    lesson: 'sinh-bai-12',
    questionType: 'short_answer',
    questionText:
      'Một loài thực vật lưỡng bội có 12 nhóm gen liên kết. Giả sử có 6 thể đột biến của loài này được kí hiệu từ I đến VI với số lượng nhiễm sắc thể (NST) ở kì giữa trong mỗi tế bào sinh dưỡng như bảng sau. Trong các thể đột biến trên có bao nhiêu thể đa bội lẻ?',
    passage:
      '| Thể đột biến | I | II | III | IV | V | VI |\n|---|---|---|---|---|---|---|\n| **Số lượng NST trong một tế bào sinh dưỡng** | 48 | 84 | 72 | 36 | 60 | 25 |',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'thể đa bội lẻ',
      tolerance: 0,
      expectedNumber: 3,
      displayAnswer: '3',
    },
    correctAnswer: '3',
    explanation:
      '- Loài lưỡng bội có $12$ nhóm gene liên kết $\\Rightarrow n = 12$ ($2n = 24$).\n' +
      '- Phân loại từng thể đột biến:\n' +
      '  - I: $48 = 4n$ (đa bội chẵn)\n' +
      '  - **II:** $84 = 7n$ (**đa bội lẻ**)\n' +
      '  - III: $72 = 6n$ (đa bội chẵn)\n' +
      '  - **IV:** $36 = 3n$ (**đa bội lẻ**)\n' +
      '  - **V:** $60 = 5n$ (**đa bội lẻ**)\n' +
      '  - VI: $25 = 2n + 1$ (thể lệch bội – thể ba nhiễm)\n' +
      '→ Có **$3$** thể đa bội lẻ (**II, IV, V**).' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần III, Câu 2 (tr. 32)',
  },
  {
    id: 'SH12-B12-P3-03',
    lesson: 'sinh-bai-12',
    questionType: 'short_answer',
    questionText:
      'Hội chứng Turner cho biết bộ NST của người bệnh có tất cả bao nhiêu chiếc?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'chiếc NST',
      tolerance: 0,
      expectedNumber: 45,
      displayAnswer: '45',
    },
    correctAnswer: '45',
    explanation:
      'Hội chứng Turner là thể một nhiễm ở cặp NST giới tính ($2n - 1 = 44 + XO$), tổng số NST trong mỗi tế bào sinh dưỡng là **$45$ chiếc**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần III, Câu 3 (tr. 32)',
  },
  {
    id: 'SH12-B12-P3-04',
    lesson: 'sinh-bai-12',
    questionType: 'short_answer',
    questionText:
      'Hãy quan sát số liệu trong bảng mô tả đặc điểm bộ nhiễm sắc thể các dạng đột biến ở người. Có bao nhiêu trường hợp mô tả không đúng về dạng đột biến số lượng nhiễm sắc thể có tên dưới đây?',
    passage:
      '| STT | Hội chứng | Bất thường nhiễm sắc thể |\n|---|---|---|\n| 1 | Down | Ba nhiễm sắc thể số 21 |\n| 2 | Turner | Thiếu một nhiễm sắc thể số 23 ở nam giới |\n| 3 | Klinefelter | Thiếu một nhiễm sắc thể X ở cặp số 23 ở nam giới |\n| 4 | Patau | Ba nhiễm sắc thể số 13 |\n| 5 | Siêu nữ | Thừa một nhiễm sắc thể số 22 |',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'trường hợp không đúng',
      tolerance: 0,
      expectedNumber: 3,
      displayAnswer: '3',
    },
    correctAnswer: '3',
    explanation:
      'Kiểm tra từng trường hợp trong bảng:\n' +
      '- **1 (Down – Ba NST số 21):** Đúng ($47, +21$).\n' +
      '- **2 (Turner – Thiếu 1 NST số 23 ở nam giới):** **KHÔNG ĐÚNG** — Hội chứng Turner ($45, XO$) là **nữ giới** (thiếu 1 NST giới tính X, không có Y).\n' +
      '- **3 (Klinefelter – Thiếu 1 NST X ở cặp 23 ở nam giới):** **KHÔNG ĐÚNG** — Hội chứng Klinefelter ($47, XXY$) là **thừa** 1 NST X ở nam giới.\n' +
      '- **4 (Patau – Ba NST số 13):** Đúng ($47, +13$).\n' +
      '- **5 (Siêu nữ – Thừa 1 NST số 22):** **KHÔNG ĐÚNG** — Hội chứng Siêu nữ ($47, XXX$) là thừa 1 NST giới tính X ở cặp số 23 (không phải NST số 22).\n' +
      '→ Có **$3$** trường hợp mô tả **không đúng** (STT **2, 3, 5**).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 12, Phần III, Câu 4 (tr. 32)',
  },
];
