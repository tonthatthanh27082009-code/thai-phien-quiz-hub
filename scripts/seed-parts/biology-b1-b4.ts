import type {
  DifficultyLevel,
  McqOptionKey,
  McqOptions,
  QuestionMediaItem,
  ReviewStatus,
  ShortAnswerConfig,
  TfAnswer,
  TfStatements,
} from '../../shared/types.js';

export interface BiologySeedQuestionInput {
  id: string;
  lesson: `sinh-bai-${number}`;
  questionType: 'mcq' | 'true_false' | 'short_answer';
  questionText: string;
  passage?: string | null;
  options?: McqOptions | null;
  statements?: TfStatements | null;
  shortAnswerConfig?: ShortAnswerConfig | null;
  media?: QuestionMediaItem[] | null;
  correctAnswer: McqOptionKey | TfAnswer | string | string[];
  explanation: string;
  difficulty: DifficultyLevel;
  sourceRef: string;
  reviewStatus?: ReviewStatus;
  reviewNote?: string | null;
}

const SYS_NOTE =
  ' *(Đáp án và lời giải do hệ thống tự giải và kiểm tra chéo, chưa phải đáp án chính thức của nhà trường.)*';

export const BIOLOGY_B1_B4_QUESTIONS: BiologySeedQuestionInput[] = [
  // ==================== BÀI 1. DNA VÀ CƠ CHẾ TÁI BẢN DNA ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (10 câu)
  {
    id: 'SH12-B01-P1-01',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Liên kết hóa học nào sau đây nối giữa các nucleotide trên cùng một mạch polynucleotide của phân tử DNA?',
    options: {
      A: 'Liên kết hydrogen.',
      B: 'Liên kết phosphodiester.',
      C: 'Liên kết peptide.',
      D: 'Liên kết glycoside.',
    },
    correctAnswer: 'B',
    explanation:
      'Trên cùng một mạch polynucleotide của DNA, đường deoxyribose của nucleotide này liên kết với gốc phosphate của nucleotide kế tiếp bằng liên kết cộng hóa trị **phosphodiester** (tạo khung đường – phosphate bền vững). Liên kết hydrogen nối các base giữa hai mạch đơn đối diện; liên kết peptide có ở protein.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 1 (tr. 1)',
  },
  {
    id: 'SH12-B01-P1-02',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Thành phần hóa học nào sau đây KHÔNG có trong cấu tạo của một nucleotide trong phân tử DNA?',
    options: {
      A: 'Đường deoxyribose ($\\text{C}_5\\text{H}_{10}\\text{O}_4$).',
      B: 'Gốc phosphate.',
      C: 'Nitrogenous base Uracil (U).',
      D: 'Nitrogenous base Adenine (A).',
    },
    correctAnswer: 'C',
    explanation:
      'Mỗi đơn phân nucleotide của DNA gồm 3 thành phần: 1 gốc phosphate ($\\text{H}_3\\text{PO}_4$), 1 phân tử đường deoxyribose ($\\text{C}_5\\text{H}_{10}\\text{O}_4$) và 1 trong 4 loại nitrogenous base là A, T, G hoặc C. **Uracil (U)** chỉ có trong RNA, không có trong DNA.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 2 (tr. 1)',
  },
  {
    id: 'SH12-B01-P1-03',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Trong quá trình tái bản DNA ở vi khuẩn E. coli, enzyme nào sau đây có vai trò lắp ráp các nucleotide tự do theo nguyên tắc bổ sung để tổng hợp mạch DNA mới?',
    options: {
      A: 'Enzyme DNA polymerase.',
      B: 'Enzyme DNA ligase.',
      C: 'Enzyme Helicase.',
      D: 'Enzyme RNA polymerase.',
    },
    correctAnswer: 'A',
    explanation:
      '**Enzyme DNA polymerase** trượt trên mạch khuôn (chiều $3\' \\to 5\'$) và lắp ráp các nucleotide tự do theo nguyên tắc bổ sung ($A-T, G-C$) để kéo dài mạch polynucleotide mới theo chiều $5\' \\to 3\'$. Helicase tháo xoắn, RNA polymerase (primase) tổng hợp đoạn mồi RNA, DNA ligase nối các đoạn Okazaki.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 3 (tr. 1)',
  },
  {
    id: 'SH12-B01-P1-04',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Đặc điểm cấu trúc nào của phân tử DNA giúp phân tử này thực hiện chức năng lưu trữ thông tin di truyền?',
    options: {
      A: 'Trình tự sắp xếp các nucleotide trên mạch DNA có khả năng mã hóa thông tin di truyền.',
      B: 'Các nucleotide trên DNA luôn được sắp xếp theo một trình tự cố định ở mọi loài sinh vật.',
      C: 'Phân tử DNA chỉ có một loại nucleotide nên có cấu trúc đơn giản và ổn định.',
      D: 'Các liên kết giữa hai mạch DNA dễ dàng bị phá vỡ tự phát, giúp thông tin di truyền thay đổi liên tục.',
    },
    correctAnswer: 'A',
    explanation:
      'DNA cấu tạo theo nguyên tắc đa phân từ 4 loại đơn phân A, T, G, C. Chính số lượng, thành phần và **trình tự sắp xếp đặc thù của các nucleotide trên mạch DNA** mã hóa cho thông tin di truyền đặc trưng của từng gene và từng loài.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 4 (tr. 1)',
  },
  {
    id: 'SH12-B01-P1-05',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Trong quá trình tái bản DNA, nguyên tắc bổ sung có vai trò nào sau đây?',
    options: {
      A: 'Đảm bảo hai phân tử DNA con được tạo ra có trình tự nucleotide hoàn toàn khác nhau.',
      B: 'Đảm bảo các nucleotide tự do liên kết ngẫu nhiên với các nucleotide trên mạch khuôn.',
      C: 'Đảm bảo trình tự nucleotide trên mạch mới được tổng hợp bổ sung với trình tự nucleotide trên mạch khuôn.',
      D: 'Đảm bảo phân tử DNA mẹ được giữ nguyên cả hai mạch trong mỗi phân tử DNA con.',
    },
    correctAnswer: 'C',
    explanation:
      'Theo **nguyên tắc bổ sung** ($A$ liên kết với $T$ bằng 2 liên kết hydrogen; $G$ liên kết với $C$ bằng 3 liên kết hydrogen), các nucleotide tự do của môi trường luôn lắp ráp đúng vị trí bổ sung với mạch khuôn, đảm bảo trình tự nucleotide của hai DNA con giống hệt nhau và giống DNA mẹ.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 5 (tr. 1)',
  },
  {
    id: 'SH12-B01-P1-06',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Sự tổng hợp mạch mới diễn ra gián đoạn tạo ra các đoạn Okazaki trên một mạch khuôn trong quá trình tái bản DNA là do nguyên nhân nào sau đây?',
    options: {
      A: 'Enzyme tháo xoắn chỉ tháo xoắn theo một chiều duy nhất.',
      B: "Enzyme DNA polymerase chỉ có khả năng tổng hợp mạch mới theo chiều 5' → 3'.",
      C: 'Hai mạch của phân tử DNA mẹ song song và cùng chiều.',
      D: "Đoạn mồi RNA chỉ gắn vào đầu 5' của mạch khuôn.",
    },
    correctAnswer: 'B',
    explanation:
      "Hai mạch DNA mẹ song song và **ngược chiều** nhau, trong khi **enzyme DNA polymerase chỉ tổng hợp mạch mới theo chiều $5' \\to 3'$** (đọc mạch khuôn theo chiều $3' \\to 5'$). Do đó trên mạch khuôn $3' \\to 5'$ (cùng chiều mở chạc) mạch mới tổng hợp liên tục, còn trên mạch khuôn $5' \\to 3'$ (ngược chiều mở chạc) mạch mới tổng hợp gián đoạn từng đoạn Okazaki." +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 6 (tr. 1)',
  },
  {
    id: 'SH12-B01-P1-07',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Ý nghĩa của nguyên tắc bán bảo toàn trong quá trình tái bản DNA đối với sự truyền đạt thông tin di truyền là',
    options: {
      A: 'đảm bảo mỗi tế bào con nhận được một phân tử DNA hoàn toàn mới từ nguyên liệu môi trường.',
      B: 'đảm bảo thông tin di truyền được truyền đạt chính xác và nguyên vẹn từ tế bào mẹ sang các tế bào con.',
      C: 'làm tăng tính đa dạng di truyền giữa tế bào mẹ và tế bào con.',
      D: 'giúp phân tử DNA có khả năng tự sửa sai tuyệt đối khi bị tác động bởi đột biến.',
    },
    correctAnswer: 'B',
    explanation:
      'Theo nguyên tắc bán bảo toàn, mỗi phân tử DNA con gồm 1 mạch cũ của DNA mẹ và 1 mạch mới tổng hợp bổ sung. Nhờ kết hợp nguyên tắc bổ sung và bán bảo toàn, thông tin di truyền được truyền đạt **chính xác và nguyên vẹn** qua các thế hệ tế bào.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 7 (tr. 1–2)',
  },
  {
    id: 'SH12-B01-P1-08',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Sơ đồ nào sau đây mô tả đúng về giai đoạn kéo dài mạch polynucleotide mới trên một chạc chữ Y trong quá trình tái bản DNA ở sinh vật nhân sơ?',
    media: [
      {
        url: '/images/biology/bio-b1-p1-c8.png',
        alt: 'Bốn sơ đồ chạc chữ Y tái bản DNA (Sơ đồ I, II, III, IV)',
        caption: 'Bốn sơ đồ chạc chữ Y tái bản DNA trích từ Đề cương Bài 1 – Câu 8 (tr. 2).',
      },
    ],
    options: {
      A: 'Sơ đồ IV.',
      B: 'Sơ đồ I.',
      C: 'Sơ đồ III.',
      D: 'Sơ đồ II.',
    },
    correctAnswer: 'D',
    explanation:
      "Phân tích chạc chữ Y trên hình (phần mạch kép chưa tháo xoắn nằm bên trái, chạc mở dần từ **phải sang trái**):\n" +
      "- Mạch khuôn phía trên có chiều từ phải sang trái là $5' \\to 3'$ → mạch mới bổ sung phải tổng hợp theo chiều $5' \\to 3'$ hướng từ **trái sang phải** (ngược chiều tháo xoắn) nên tổng hợp **gián đoạn** thành các đoạn Okazaki có mũi tên hướng sang phải.\n" +
      "- Mạch khuôn phía dưới có chiều từ phải sang trái là $3' \\to 5'$ → mạch mới bổ sung tổng hợp theo chiều $5' \\to 3'$ hướng từ **phải sang trái** (cùng chiều tháo xoắn) nên tổng hợp **liên tục** với mũi tên hướng vào chạc (sang trái).\n" +
      "→ Chỉ có **Sơ đồ II** (phương án **D**) thỏa mãn đồng thời cả hai mạch." +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 8 (tr. 2)',
  },
  {
    id: 'SH12-B01-P1-09',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Một đoạn phân tử DNA mạch kép có 3000 nucleotide, trong đó nucleotide loại Adenine (A) chiếm 20% tổng số nucleotide. Số liên kết hydrogen của đoạn DNA này là bao nhiêu?',
    options: {
      A: '3600.',
      B: '3900.',
      C: '3000.',
      D: '3300.',
    },
    correctAnswer: 'B',
    explanation:
      'Áp dụng nguyên tắc bổ sung trong phân tử DNA mạch kép ($A = T, G = C$ và $\\%A + \\%G = 50\\%$):\n' +
      '- Bước 1: Tính số lượng từng loại nucleotide:\n' +
      '  $$A = T = 20\\% \\times 3000 = 600\\text{ (nu)}$$\n' +
      '  $$\\%G = 50\\% - 20\\% = 30\\% \\Rightarrow G = C = 30\\% \\times 3000 = 900\\text{ (nu)}$$\n' +
      '- Bước 2: Tính tổng số liên kết hydrogen:\n' +
      '  $$H = 2A + 3G = 2 \\times 600 + 3 \\times 900 = 1200 + 2700 = 3900$$ (liên kết).\n' +
      '→ Chọn đáp án **B (3900)**.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 9 (tr. 2)',
  },
  {
    id: 'SH12-B01-P1-10',
    lesson: 'sinh-bai-1',
    questionType: 'mcq',
    questionText:
      'Cho sơ đồ khuyết thể hiện mối liên hệ logic giữa cấu trúc DNA, nguyên tắc bổ sung (NTBS) và cơ chế tái bản DNA ở sinh vật nhân sơ như sau:\nBộ thuật ngữ chính xác cần điền vào các vị trí [X], [Y], [Z] để hoàn thiện sơ đồ thể hiện mối liên hệ di truyền trên là:',
    passage:
      'Phân tử DNA mẹ (mạch kép) → [Tháo xoắn] → Tách 2 mạch đơn tạo các [X] → [Gắn đoạn mồi và lắp nucleotide bổ sung] → Tổng hợp mạch mới chiều [Y] → [Kết thúc tái bản] → Tạo 2 DNA con theo nguyên tắc [Z]',
    options: {
      A: "[X]: mạch mã hóa; [Y]: 3' → 5'; [Z]: bảo toàn hoàn toàn.",
      B: "[X]: mạch khuôn; [Y]: 5' → 3'; [Z]: bán bảo toàn.",
      C: "[X]: mạch khuôn; [Y]: 3' → 5'; [Z]: bổ sung tuyệt đối.",
      D: "[X]: đoạn mồi RNA; [Y]: 5' → 3'; [Z]: bán bảo toàn.",
    },
    correctAnswer: 'B',
    explanation:
      "- Khi 2 mạch đơn DNA mẹ tách nhau ra, cả hai mạch đều làm **[X]: mạch khuôn**.\n" +
      "- Enzyme DNA polymerase luôn tổng hợp mạch polynucleotide mới theo chiều **[Y]: $5' \\to 3'$**.\n" +
      "- Kết quả tạo ra 2 phân tử DNA con giống nhau và giống DNA mẹ theo nguyên tắc **[Z]: bán bảo toàn** (mỗi DNA con giữ lại 1 mạch cũ của mẹ).\n" +
      '→ Chọn **B**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần I, Câu 10 (tr. 2)',
  },

  // Phần II: Trắc nghiệm đúng sai (4 câu)
  {
    id: 'SH12-B01-P2-01',
    lesson: 'sinh-bai-1',
    questionType: 'true_false',
    questionText:
      'Khi nói về cấu trúc hóa học và cấu trúc không gian của phân tử DNA, các phát biểu sau đây Đúng hay Sai?',
    statements: {
      a: 'Đơn phân cấu tạo nên phân tử DNA là các nucleotide thuộc 4 loại A, T, G, C.',
      b: 'Trong cấu trúc xoắn kép DNA, liên kết hydrogen hình thành giữa các base trên cùng một mạch đơn.',
      c: 'Tỷ lệ (A + T) / (G + C) là một giá trị đặc trưng cho từng loài sinh vật.',
      d: 'Một phân tử DNA mạch kép có 1500 cặp nucleotide và có A = 30% thì số nucleotide loại Guanine (G) là 900.',
    },
    correctAnswer: { a: true, b: false, c: true, d: false },
    explanation:
      '- **a) Đúng:** DNA được cấu tạo từ 4 loại đơn phân nucleotide là A, T, G, C.\n' +
      '- **b) Sai:** Liên kết hydrogen hình thành giữa các nitrogenous base bổ sung của **hai mạch đơn đối diện** ($A=T, G\\equiv C$), còn trên cùng một mạch đơn các nucleotide nối nhau bằng liên kết phosphodiester.\n' +
      '- **c) Đúng:** Tỉ số $\\dfrac{A+T}{G+C}$ khác nhau giữa các loài và là đặc trưng cho từng loài sinh vật.\n' +
      '- **d) Sai:** 1500 cặp nucleotide $\\Rightarrow N = 3000\\text{ nu}$. Với $\\%A = 30\\% \\Rightarrow \\%G = 50\\% - 30\\% = 20\\% \\Rightarrow G = 20\\% \\times 3000 = 600\\text{ nu}$ (900 là số nucleotide loại A, không phải G).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần II, Câu 1 (tr. 2)',
  },
  {
    id: 'SH12-B01-P2-02',
    lesson: 'sinh-bai-1',
    questionType: 'true_false',
    questionText:
      'Xét diễn biến và các nguyên tắc trong quá trình tái bản DNA ở tế bào nhân sơ, các nhận định sau đây Đúng hay Sai?',
    statements: {
      a: 'Quá trình tái bản DNA diễn ra theo nguyên tắc bổ sung và nguyên tắc bán bảo toàn.',
      b: 'Enzyme DNA polymerase có khả năng tự tháo xoắn phân tử DNA và bắt đầu tổng hợp mạch mới mà không cần đoạn mồi.',
      c: "Mạch khuôn có chiều 3' → 5' được tổng hợp mạch mới liên tục theo chiều phát triển của chạc sao chép.",
      d: 'Một tế bào vi khuẩn có 1 phân tử DNA vùng nhân nhân đôi 4 lần liên tiếp trong môi trường nguyên liệu bình thường sẽ tạo ra 16 phân tử DNA con, trong đó có 14 phân tử DNA cấu tạo hoàn toàn từ nguyên liệu mới.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      '- **a) Đúng:** Tái bản DNA tuân theo 2 nguyên tắc cơ bản là nguyên tắc bổ sung và nguyên tắc bán bảo toàn.\n' +
      "- **b) Sai:** Enzyme tháo xoắn là helicase/enzyme tháo xoắn; DNA polymerase **không** tự tháo xoắn và **bắt buộc phải có đoạn mồi RNA** cung cấp đầu $3'-\\text{OH}$ tự do mới bắt đầu kéo dài mạch được.\n" +
      "- **c) Đúng:** Mạch khuôn có chiều $3' \\to 5'$ (tính theo chiều tháo xoắn) cho phép DNA polymerase tổng hợp mạch mới theo chiều $5' \\to 3'$ **liên tục** theo chiều mở chạc.\n" +
      '- **d) Đúng:** Sau $k = 4$ lần nhân đôi từ 1 DNA ban đầu, tổng số DNA con $= 2^4 = 16$; trong đó luôn có 2 DNA mang 1 mạch cũ + 1 mạch mới, còn số DNA cấu tạo hoàn toàn từ nguyên liệu mới $= 2^4 - 2 = 14$.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần II, Câu 2 (tr. 2–3)',
  },
  {
    id: 'SH12-B01-P2-03',
    lesson: 'sinh-bai-1',
    questionType: 'true_false',
    questionText:
      'Khi phân tích vai trò của các enzyme và thành phần tham gia vào chạc sao chép DNA, các nhận định sau đây Đúng hay Sai?',
    statements: {
      a: 'Enzyme DNA ligase có chức năng nối các đoạn Okazaki lại với nhau bằng liên kết phosphodiester.',
      b: "Đoạn mồi RNA được tổng hợp nhờ enzyme RNA polymerase (primase) để cung cấp nhóm 3'-OH tự do.",
      c: 'Cả hai mạch đơn mới đều được tổng hợp ngắt quãng thành các đoạn Okazaki sau đó mới nối lại.',
      d: 'Nếu một chạc sao chép (1 nửa đơn vị tái bản) có 8 đoạn Okazaki thì chạc sao chép đó cần đúng 8 đoạn mồi RNA.',
    },
    correctAnswer: { a: true, b: true, c: false, d: false },
    explanation:
      '- **a) Đúng:** Sau khi đoạn mồi RNA bị loại bỏ và thay bằng DNA, enzyme DNA ligase hình thành liên kết phosphodiester nối liền các đoạn Okazaki.\n' +
      "- **b) Đúng:** Primase (một loại RNA polymerase) tổng hợp đoạn mồi RNA ngắn cung cấp nhóm $3'-\\text{OH}$ tự do cho DNA polymerase gắn nucleotide đầu tiên.\n" +
      '- **c) Sai:** Trên mỗi chạc chữ Y, chỉ có **1 mạch** (mạch khuôn $5\' \\to 3\'$) tổng hợp gián đoạn thành các đoạn Okazaki; mạch còn lại (khuôn $3\' \\to 5\'$) tổng hợp **liên tục**.\n' +
      '- **d) Sai:** Trên 1 chạc chữ Y, mỗi đoạn Okazaki cần 1 đoạn mồi (8 đoạn mồi) VÀ mạch tổng hợp liên tục cũng cần thêm **1 đoạn mồi** khởi đầu → tổng số đoạn mồi cần là $8 + 1 = 9$ (không phải 8).' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần II, Câu 3 (tr. 3)',
  },
  {
    id: 'SH12-B01-P2-04',
    lesson: 'sinh-bai-1',
    questionType: 'true_false',
    questionText:
      'Hình ảnh sau đây miêu tả quá trình nhân đôi DNA của sinh vật nhân thực và sinh vật nhân sơ. Hãy quan sát hình ảnh và cho biết những nhận xét dưới đây là đúng hay sai ?',
    media: [
      {
        url: '/images/biology/bio-b1-p2-c4.png',
        alt: 'Quá trình nhân đôi DNA ở sinh vật nhân sơ (Hình 1) và sinh vật nhân thực (Hình 2)',
        caption: 'So sánh tái bản DNA ở sinh vật nhân sơ (mạch vòng) và sinh vật nhân thực (mạch thẳng).',
      },
    ],
    statements: {
      a: 'Quá trình tái bản của 2 sinh vật trên đều có sự tham gia của enzyme DNA polymerase, RNA polymerase và lygase.',
      b: 'DNA của sinh vật nhân sơ có cấu tạo mạch vòng, DNA của sinh vật nhân thực có cấu tạo mạch thẳng.',
      c: 'Quá trình tái bản của 2 sinh vật trên đều xảy ra ở nhiều điểm trong mỗi phân tử DNA tạo ra nhiều đơn vị nhân đôi và do nhiều loại enzyme tham gia.',
      d: 'Quá trình nhân đôi DNA của sinh vật nhân sơ theo nguyên tắc bổ sung và của sinh vật nhân thực theo nguyên tắc bán bảo toàn',
    },
    correctAnswer: { a: true, b: true, c: false, d: false },
    explanation:
      '- **a) Đúng:** Quá trình tái bản DNA ở cả sinh vật nhân sơ và nhân thực đều cần DNA polymerase, RNA polymerase (primase tổng hợp mồi) và DNA ligase *(đề gốc gõ "lygase")*.\n' +
      '- **b) Đúng:** Quan sát hình và kiến thức SGK: Hình 1 (nhân sơ) là DNA kép mạch vòng; Hình 2 (nhân thực) là DNA kép mạch thẳng.\n' +
      '- **c) Sai:** Ở sinh vật nhân sơ (Hình 1), mỗi phân tử DNA vòng chỉ có **1 điểm khởi đầu tái bản** (1 đơn vị tái bản); chỉ sinh vật nhân thực (Hình 2) mới có nhiều đơn vị tái bản cùng lúc.\n' +
      '- **d) Sai:** Quá trình nhân đôi DNA ở **cả hai** nhóm sinh vật đều đồng thời tuân theo cả nguyên tắc bổ sung và nguyên tắc bán bảo toàn.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần II, Câu 4 (tr. 3)',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (5 câu)
  {
    id: 'SH12-B01-P3-01',
    lesson: 'sinh-bai-1',
    questionType: 'short_answer',
    questionText:
      'Giữa hai base Guanine (G) và Cytosine (C) trong cấu trúc xoắn kép phân tử DNA liên kết với nhau bằng bao nhiêu liên kết hydrogen?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'liên kết hydrogen',
      tolerance: 0,
      expectedNumber: 3,
      displayAnswer: '3',
    },
    correctAnswer: '3',
    explanation:
      'Theo nguyên tắc bổ sung trong cấu trúc xoắn kép DNA: A liên kết với T bằng 2 liên kết hydrogen ($A=T$), còn **G liên kết với C bằng 3 liên kết hydrogen** ($G\\equiv C$).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần III, Câu 1 (tr. 3)',
  },
  {
    id: 'SH12-B01-P3-02',
    lesson: 'sinh-bai-1',
    questionType: 'short_answer',
    questionText:
      'Cho các enzyme sau: (1) DNA polymerase, (2) Amylase, (3) DNA ligase, (4) RNA polymerase. Có bao nhiêu enzyme không tham gia trực tiếp vào quá trình tái bản cảu phân tử DNA?',
    shortAnswerConfig: {
      mode: 'select_count',
      promptLabel: 'Chọn các enzyme KHÔNG tham gia trực tiếp vào quá trình tái bản DNA:',
      resultFormat: 'count',
      items: [
        {
          id: '1',
          label: '(1) DNA polymerase',
          isCorrect: false,
          explanation: 'Tham gia trực tiếp: lắp ráp nucleotide tự do kéo dài mạch DNA mới theo chiều 5\' → 3\'.',
        },
        {
          id: '2',
          label: '(2) Amylase',
          isCorrect: true,
          explanation: 'KHÔNG tham gia tái bản DNA: Amylase là enzyme tiêu hóa thủy phân tinh bột.',
        },
        {
          id: '3',
          label: '(3) DNA ligase',
          isCorrect: false,
          explanation: 'Tham gia trực tiếp: nối các đoạn Okazaki bằng liên kết phosphodiester.',
        },
        {
          id: '4',
          label: '(4) RNA polymerase',
          isCorrect: false,
          explanation: 'Tham gia trực tiếp (primase): tổng hợp đoạn mồi RNA cung cấp nhóm 3\'-OH tự do.',
        },
      ],
    },
    correctAnswer: ['2'],
    explanation:
      'Chỉ có **1** enzyme không tham gia trực tiếp vào tái bản DNA là **(2) Amylase** (enzyme thủy phân tinh bột). Ba enzyme còn lại gồm DNA polymerase, DNA ligase và RNA polymerase (primase) đều tham gia trực tiếp.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần III, Câu 2 (tr. 3)',
  },
  {
    id: 'SH12-B01-P3-03',
    lesson: 'sinh-bai-1',
    questionType: 'short_answer',
    questionText:
      'Một phân tử DNA mạch kép ở vi khuẩn có tổng số 2400 nucleotide, trong đó loại Adenine A = 400. Số liên kết hydrogen của phân tử DNA này là bao nhiêu?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'liên kết hydrogen',
      tolerance: 0,
      expectedNumber: 3200,
      displayAnswer: '3200',
    },
    correctAnswer: '3200',
    explanation:
      '- Bước 1: Tính số lượng nucleotide từng loại:\n' +
      '  $$A = T = 400\\text{ (nu)}$$\n' +
      '  $$G = C = \\dfrac{N}{2} - A = \\dfrac{2400}{2} - 400 = 1200 - 400 = 800\\text{ (nu)}$$\n' +
      '- Bước 2: Tính số liên kết hydrogen:\n' +
      '  $$H = 2A + 3G = 2 \\times 400 + 3 \\times 800 = 800 + 2400 = 3200$$' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần III, Câu 3 (tr. 3)',
  },
  {
    id: 'SH12-B01-P3-04',
    lesson: 'sinh-bai-1',
    questionType: 'short_answer',
    questionText:
      'Một phân tử DNA vi khuẩn chứa N15 ở cả 2 mạch. Cho vi khuẩn này thực hiện tái bản 5 lần. Số phân tử DNA con thu được được tao ra là bao nhiêu?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'phân tử DNA',
      tolerance: 0,
      expectedNumber: 32,
      displayAnswer: '32',
    },
    correctAnswer: '32',
    explanation:
      'Một phân tử DNA ban đầu sau $k$ lần tái bản sẽ tạo ra $2^k$ phân tử DNA con.\n' +
      'Với $k = 5$: $$2^5 = 32\\text{ phân tử DNA con.}$$' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần III, Câu 4 (tr. 3)',
  },
  {
    id: 'SH12-B01-P3-05',
    lesson: 'sinh-bai-1',
    questionType: 'short_answer',
    questionText:
      "Cho các sự kiện chính trong quá trình tái bản DNA ở sinh vật nhân sơ như sau:\n(1) Enzyme DNA polymerase tổng hợp mạch mới theo chiều 5' → 3' dựa trên mạch khuôn và nguyên tắc bổ sung.\n(2) Enzyme tách mạch bám vào điểm khởi đầu tái bản, tháo xoắn và tách hai mạch đơn của phân tử DNA mẹ.\n(3) Enzyme RNA polymerase (primase) tổng hợp đoạn mồi RNA để cung cấp nhóm 3'-OH tự do.\n(4) Enzyme DNA ligase nối các đoạn Okazaki lại với nhau bằng liên kết phosphodiester.\nHãy phân tích cơ sở lý thuyết tái bản DNA và sắp xếp các sự kiện trên theo đúng trình tự thời gian diễn ra quy trình (viết đáp án dưới dạng một dãy gồm 4 chữ số).",
    shortAnswerConfig: {
      mode: 'text',
      placeholder: 'Nhập dãy 4 chữ số (VD: 2314)',
      acceptableAnswers: [
        '2314',
        '2-3-1-4',
        '2, 3, 1, 4',
        '2 3 1 4',
        '2 -> 3 -> 1 -> 4',
        '(2)-(3)-(1)-(4)',
        '(2), (3), (1), (4)',
        '(2) -> (3) -> (1) -> (4)',
      ],
      displayAnswer: '2314',
    },
    correctAnswer: '2314',
    explanation:
      'Trình tự thời gian chính xác của quá trình tái bản DNA:\n' +
      '1. **(2)** Khởi đầu: Enzyme tháo xoắn bám vào điểm khởi đầu tái bản, cắt liên kết hydrogen tách 2 mạch đơn.\n' +
      "2. **(3)** Tạo mồi: RNA polymerase (primase) tổng hợp đoạn mồi RNA cung cấp nhóm $3'-\\text{OH}$ tự do.\n" +
      "3. **(1)** Kéo dài: DNA polymerase tổng hợp mạch mới theo chiều $5' \\to 3'$ theo nguyên tắc bổ sung.\n" +
      '4. **(4)** Hoàn thiện: Sau khi thay mồi RNA bằng DNA, enzyme DNA ligase nối các đoạn Okazaki bằng liên kết phosphodiester.\n' +
      '→ Dãy số đúng: **2314**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 1, Phần III, Câu 5 (tr. 3–4)',
  },

  // ==================== BÀI 2. GENE, HỆ GENE VÀ QUÁ TRÌNH TRUYỀN THÔNG TIN DI TRUYỀN ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (15 câu)
  {
    id: 'SH12-B02-P1-01',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText: 'Khái niệm nào sau đây phản ánh đúng bản chất của gene cấu trúc?',
    options: {
      A: 'Một đoạn của phân tử DNA mang thông tin mã hóa cho một sản phẩm xác định (chuỗi polypeptide hay RNA).',
      B: 'Một tập hợp gồm tất cả các phân tử DNA có trong nhân tế bào của một sinh vật.',
      C: 'Một bộ ba nucleotide nằm trên phân tử mRNA quy định một loại amino acid.',
      D: 'Một cấu trúc chứa protein histone và chuỗi DNA cuộn xoắn trong nhân tế bào.',
    },
    correctAnswer: 'A',
    explanation:
      'Theo SGK Sinh học 12 (KNTT), **gene** là một đoạn của phân tử DNA mang thông tin di truyền mã hóa cho một loại sản phẩm là chuỗi polypeptide hoặc phân tử RNA. (B là hệ gene; C là codon; D là nhiễm sắc thể/nucleosome).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 1 (tr. 4)',
  },
  {
    id: 'SH12-B02-P1-02',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText: "Vùng điều hòa nằm ở đầu 3' của mạch khuôn trên gene cấu trúc có vai trò nào sau đây?",
    options: {
      A: 'Mang tín hiệu kết thúc quá trình phiên mã.',
      B: 'Mang tín hiệu khởi động và điều hòa quá trình phiên mã.',
      C: 'Mã hóa trực tiếp cho các amino acid trong chuỗi polypeptide.',
      D: 'Gắn trực tiếp với ribosome để bắt đầu dịch mã.',
    },
    correctAnswer: 'B',
    explanation:
      "Cấu trúc gene gồm 3 vùng theo chiều $3' \\to 5'$ của mạch khuôn: **vùng điều hòa** (nằm ở đầu $3'$ mạch khuôn, chứa trình tự promoter giúp RNA polymerase nhận biết, khởi động và điều hòa phiên mã), vùng mã hóa (ở giữa) và vùng kết thúc (ở đầu $5'$ mạch khuôn)." +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 2 (tr. 4)',
  },
  {
    id: 'SH12-B02-P1-03',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      'Mã di truyền có tính chất nào sau đây phản ánh việc nhiều bộ ba khác nhau cùng mã hóa cho một loại amino acid (trừ AUG và UGG)?',
    options: {
      A: 'Tính phổ biến.',
      B: 'Tính đặc hiệu.',
      C: 'Tính thoái hóa.',
      D: 'Tính liên tục.',
    },
    correctAnswer: 'C',
    explanation:
      '**Tính thoái hóa** của mã di truyền thể hiện ở việc nhiều bộ ba khác nhau có thể cùng mã hóa cho một loại amino acid (trừ AUG mã hóa Met và UGG mã hóa Trp).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 3 (tr. 4)',
  },
  {
    id: 'SH12-B02-P1-04',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      'Bộ ba trên phân tử mRNA mang tín hiệu khởi đầu quá trình dịch mã đồng thời mã hóa cho amino acid Methionine ở sinh vật nhân thực là',
    options: {
      A: "5'-UAA-3'.",
      B: "5'-AUG-3'.",
      C: "5'-UAG-3'.",
      D: "5'-UGA-3'.",
    },
    correctAnswer: 'B',
    explanation:
      "Bộ ba mở đầu dịch mã trên mRNA là **$5'\\text{-AUG-}3'$** (mã hóa Methionine ở sinh vật nhân thực và formylmethionine ở sinh vật nhân sơ). Ba bộ ba $5'\\text{-UAA-}3'$, $5'\\text{-UAG-}3'$, $5'\\text{-UGA-}3'$ là các bộ ba kết thúc." +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 4 (tr. 4)',
  },
  {
    id: 'SH12-B02-P1-05',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      'Loại RNA có chức năng vận chuyển amino acid tới ribosome trong quá trình dịch mã là',
    options: {
      A: 'mRNA (RNA thông tin).',
      B: 'tRNA (RNA vận chuyển).',
      C: 'rRNA (RNA ribosome).',
      D: 'snRNA (RNA nhân nhỏ).',
    },
    correctAnswer: 'B',
    explanation:
      '**tRNA (RNA vận chuyển)** mang bộ ba đối mã (anticodon) và đầu gắn amino acid đặc hiệu, làm nhiệm vụ vận chuyển amino acid tới ribosome để dịch mã. mRNA làm khuôn; rRNA cấu tạo nên ribosome.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 5 (tr. 4)',
  },
  {
    id: 'SH12-B02-P1-06',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      'Tập hợp tất cả vật chất di truyền (DNA) có trong tế bào của một sinh vật được gọi là',
    options: {
      A: 'Operon.',
      B: 'hệ gene (Genome).',
      C: 'mã di truyền.',
      D: 'cụm gene cấu trúc.',
    },
    correctAnswer: 'B',
    explanation:
      '**Hệ gene (Genome)** là tập hợp toàn bộ trình tự các nucleotide trên DNA có trong tế bào của cơ thể sinh vật.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 6 (tr. 4)',
  },
  {
    id: 'SH12-B02-P1-07',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      'Enzyme chính xúc tác cho quá trình phiên mã tổng hợp RNA từ khuôn mẫu DNA là',
    options: {
      A: 'enzyme DNA polymerase.',
      B: 'enzyme RNA polymerase.',
      C: 'enzyme Ligase.',
      D: 'enzyme Reverse transcriptase.',
    },
    correctAnswer: 'B',
    explanation:
      '**Enzyme RNA polymerase** vừa tháo xoắn cục bộ phân tử DNA vừa trượt dọc mạch khuôn ($3\' \\to 5\'$) để lắp ráp các ribonucleotide tự do tổng hợp phân tử RNA theo chiều $5\' \\to 3\'$.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 7 (tr. 4)',
  },
  {
    id: 'SH12-B02-P1-08',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      'Điểm khác biệt cơ bản giữa gene phân mảnh ở sinh vật nhân thực và gene không phân mảnh ở sinh vật nhân sơ là gì?',
    options: {
      A: 'Gene phân mảnh có vùng mã hóa chứa xen kẽ các đoạn exon (mã hóa) và intron (không mã hóa).',
      B: "Gene phân mảnh có vùng điều hòa nằm ở đầu 5' của mạch mã gốc.",
      C: 'Gene không phân mảnh không chứa bộ ba mở đầu AUG.',
      D: 'Gene không phân mảnh được cấu tạo từ các đơn phân ribonucleotide.',
    },
    correctAnswer: 'A',
    explanation:
      'Gene phân mảnh (đặc trưng của sinh vật nhân thực và một số cổ khuẩn) có vùng mã hóa không liên tục, gồm các đoạn **exon** (mã hóa amino acid) xen kẽ các đoạn **intron** (không mã hóa). Gene không phân mảnh ở vi khuẩn có vùng mã hóa liên tục.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 8 (tr. 4–5)',
  },
  {
    id: 'SH12-B02-P1-09',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      'Quá trình phiên mã ngược (sự tổng hợp DNA dựa trên khuôn mẫu RNA) có ý nghĩa ứng dụng quan trọng nào sau đây trong công nghệ sinh học?',
    options: {
      A: 'Tạo ra phân tử mRNA trưởng thành từ DNA.',
      B: 'Tổng hợp DNA dòng (cDNA) từ mARN để nhân dòng gene nhân thực không chứa intron.',
      C: 'Cắt bỏ trực tiếp các đoạn intron trong nhân tế bào.',
      D: 'Biến đổi trực tiếp chuỗi polypeptide thành chuỗi polynucleotide.',
    },
    correctAnswer: 'B',
    explanation:
      'Phiên mã ngược (nhờ enzyme reverse transcriptase) được ứng dụng rộng rãi để tổng hợp **cDNA (complementary DNA)** từ mRNA trưởng thành của sinh vật nhân thực. Phân tử cDNA này **không chứa intron**, nhờ đó có thể chuyển vào vi khuẩn để biểu hiện tổng hợp protein người (ví dụ insulin).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 9 (tr. 5)',
  },
  {
    id: 'SH12-B02-P1-10',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      'Thành tựu giải mã hệ gene người đem lại ứng dụng trực tiếp và to lớn nhất trong lĩnh vực nào dưới đây?',
    options: {
      A: 'Y học dự phòng, chẩn đoán sớm và phát triển các phương pháp chữa trị bệnh di truyền cá thể hóa.',
      B: 'Tạo ra các loài động vật đa bào có khả năng tự quang hợp.',
      C: 'Thay thế hoàn toàn quá trình sinh sản hữu tính bằng nhân bản vô tính.',
      D: 'Loại bỏ hoàn toàn tất cả các dạng đột biến gene trong tự nhiên.',
    },
    correctAnswer: 'A',
    explanation:
      'Giải mã hệ gene người giúp xác định vị trí và chức năng các gene liên quan bệnh tật, mở ra ứng dụng to lớn trong **y học dự phòng, chẩn đoán sớm, điều trị đích và y học cá thể hóa** (cũng như nghiên cứu tiến hóa và pháp y).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 10 (tr. 5)',
  },
  {
    id: 'SH12-B02-P1-11',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText: 'Dựa vào chức năng sản phẩm, gene được chia thành hai loại chính là:',
    options: {
      A: 'Gene đơn bản và gene đa bản.',
      B: 'Gene cấu trúc và gene điều hòa.',
      C: 'Gene phân mảnh và gene không phân mảnh.',
      D: 'Gene trong nhân và gene ngoài nhân.',
    },
    correctAnswer: 'B',
    explanation:
      'Theo SGK Sinh học 12 (KNTT): dựa vào **chức năng**, gene được chia thành **gene cấu trúc** và **gene điều hòa**; còn dựa vào cấu trúc vùng mã hóa thì chia thành gene phân mảnh và gene không phân mảnh.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 11 (tr. 5)',
  },
  {
    id: 'SH12-B02-P1-12',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText: 'Đặc điểm quá trình phiên mã ở sinh vật nhân thực so với sinh vật nhân sơ là',
    options: {
      A: 'diễn ra đồng thời với quá trình dịch mã ngay trong tế bào chất.',
      B: 'sản phẩm phiên mã ban đầu là mARN sơ khai chứa cả exon và intron, phải trải qua quá trình biến đổi cắt intron nối exon mới thành mARN trưởng thành.',
      C: 'không sử dụng enzyme RNA polymerase.',
      D: 'sử dụng cả hai mạch của DNA làm khuôn mẫu cùng lúc.',
    },
    correctAnswer: 'B',
    explanation:
      'Ở sinh vật nhân thực, gene phân mảnh nên phiên mã diễn ra trong nhân tạo ra **mRNA sơ khai (tiền mRNA)** chứa cả exon và intron; sau đó mRNA sơ khai phải được gắn mũ $5\'$, gắn đuôi poly-A ở đầu $3\'$ và **cắt bỏ intron, nối các exon** thành mRNA trưởng thành rồi mới ra tế bào chất để dịch mã.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 12 (tr. 5)',
  },
  {
    id: 'SH12-B02-P1-13',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      "Cho các sự kiện diễn ra trong quá trình dịch mã ở tế bào nhân thực như sau:\nThứ tự đúng các sự kiện diễn ra trong giai đoạn mở đầu và giai đoạn kéo dài chuỗi polypeptide là:",
    passage:
      "(1) Bộ ba đối mã phức hợp Met – tRNA (UAC) gắn bổ sung với codon mở đầu (AUG) trên mRNA.\n(2) Tiểu đơn vị lớn của ribosome kết hợp với tiểu đơn vị bé tạo thành ribosome hoàn chỉnh\n(3) Tiểu đơn vị bé của ribosome gắn với mRNA ở vị trí nhận biết đặc hiệu.\n(4) Codon thứ hai trên mRNA gắn bổ sung với anticodon với phức hệ aa1 - tRNA.\n(5) Ribosome dịch đi một codon trên mRNA theo chiều 5' → 3'.\n(6) Hình thành liên kết peptide giữa amino acid mở đầu và aa1.",
    options: {
      A: '(3) → (1) → (2) → (4) → (6) → (5).',
      B: '(1) → (3) → (2) → (4) → (6) → (5).',
      C: '(5) → (2) → (1) → (4) → (6) → (3).',
      D: '(2) → (1) → (3) → (4) → (6) → (5).',
    },
    correctAnswer: 'A',
    explanation:
      'Trình tự chuẩn của dịch mã:\n' +
      '- **Mở đầu:** (3) Tiểu đơn vị bé gắn vào mRNA → (1) phức hệ $\\text{Met-tRNA}$ gắn vào codon mở đầu AUG → (2) tiểu đơn vị lớn liên kết tạo ribosome hoàn chỉnh.\n' +
      "- **Kéo dài:** (4) phức hệ $\\text{aa}_1\\text{-tRNA}$ tiến vào codon thứ hai → (6) hình thành liên kết peptide giữa Met và $\\text{aa}_1$ → (5) ribosome dịch chuyển đi 1 codon theo chiều $5' \\to 3'$.\n" +
      '→ Thứ tự đúng: **(3) → (1) → (2) → (4) → (6) → (5)** (chọn **A**).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 13 (tr. 5)',
  },
  {
    id: 'SH12-B02-P1-14',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText: 'So sánh nguyên tắc bổ sung giữa quá trình phiên mã và quá trình dịch mã?',
    options: {
      A: 'Phiên mã: A-T, G-C; Dịch mã: A-U, G-C.',
      B: 'Phiên mã: A-U, T-A, G-C, C-G (giữa DNA mạch khuôn và mARN); Dịch mã: A-U, U-A, G-C, C-G (giữa codon mARN và anticodon tARN).',
      C: 'Cả hai quá trình đều sử dụng cặp kết cặp A-T.',
      D: 'Dịch mã không tuân theo nguyên tắc bổ sung.',
    },
    correctAnswer: 'B',
    explanation:
      '- Trong **phiên mã** (DNA khuôn $\\to$ RNA): $A_{\\text{gốc}} - U_{\\text{RNA}}$, $T_{\\text{gốc}} - A_{\\text{RNA}}$, $G_{\\text{gốc}} - C_{\\text{RNA}}$, $C_{\\text{gốc}} - G_{\\text{RNA}}$.\n' +
      '- Trong **dịch mã** (codon trên mRNA $\\leftrightarrow$ anticodon trên tRNA): $A - U$, $U - A$, $G - C$, $C - G$.\n' +
      '→ Chọn **B**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 14 (tr. 5)',
  },
  {
    id: 'SH12-B02-P1-15',
    lesson: 'sinh-bai-2',
    questionType: 'mcq',
    questionText:
      "Một đoạn mạch mã gốc của gene có trình tự nucleotide: 3'-TAC GGG CTT CGA ACT-5'. Trình tự nucleotide tương ứng trên phân tử mRNA do gene này phiên mã là",
    options: {
      A: "5'-AUG CCC GAA GCU UGA-3'.",
      B: "5'-UTG CCC GAA GCU UCU-3'.",
      C: "3'-AUG CCC GAA GCU UGA-5'.",
      D: "5'-ATC GGG CTT CGA TGA-3'.",
    },
    correctAnswer: 'A',
    explanation:
      "Áp dụng nguyên tắc bổ sung phiên mã ($A\\to U, T\\to A, G\\to C, C\\to G$) và ngược chiều với mạch khuôn:\n" +
      "- Mạch mã gốc: $3'\\text{-TAC GGG CTT CGA ACT-}5'$\n" +
      "- Mạch mRNA: $5'\\text{-AUG CCC GAA GCU UGA-}3'$\n" +
      '→ Chọn **A** (lưu ý C sai chiều $3\' \\to 5\'$, B & D sai base T).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần I, Câu 15 (tr. 6)',
  },

  // Phần II: Trắc nghiệm đúng sai (5 câu)
  {
    id: 'SH12-B02-P2-01',
    lesson: 'sinh-bai-2',
    questionType: 'true_false',
    questionText:
      'Hình ảnh sau đây mô tả về một cơ chế di truyền ở cấp độ phân tử, mỗi nhận định sau đây Đúng hay Sai?',
    media: [
      {
        url: '/images/biology/bio-b2-p2-c1.png',
        alt: 'Sơ đồ cơ chế phiên mã và cắt bỏ intron ở sinh vật nhân thực',
        caption: 'Sơ đồ phiên mã và biến đổi mRNA sơ khai thành mRNA trưởng thành (tr. 6).',
      },
    ],
    statements: {
      a: 'Hình ảnh trên mô tả cơ chế phiên mã.',
      b: 'Quá trình này xảy ra ở tế bào nhân thực.',
      c: 'Cơ chế này có sự tham gia của enzyme helicase.',
      d: "Phân tử đang được tổng hợp có chiều từ E (5') → F (3').",
    },
    correctAnswer: { a: true, b: true, c: false, d: false },
    explanation:
      '- **a) Đúng:** Hình cho thấy enzyme RNA polymerase tổng hợp phân tử mRNA từ một mạch khuôn của DNA → đây là cơ chế **phiên mã**.\n' +
      '- **b) Đúng:** Sản phẩm mRNA sơ khai có cả exon và intron, sau đó cắt bỏ intron để tạo mRNA trưởng thành → đặc trưng của **tế bào nhân thực**.\n' +
      '- **c) Sai:** Phiên mã do **RNA polymerase** tự tháo xoắn cục bộ DNA, không sử dụng enzyme helicase (helicase tham gia tái bản DNA).\n' +
      "- **d) Sai:** Mũi tên trên vòng tròn RNA polymerase chỉ chiều di chuyển từ **phải sang trái** ($\\leftarrow$). Do đó đầu F (đã tổng hợp trước và tách ra ngoài) là đầu **$5'$**, còn đầu E (đang kéo dài bên trong phức hệ RNA polymerase) là đầu **$3'$** → mRNA được tổng hợp theo chiều **$F(5') \\to E(3')$**, không phải $E(5') \\to F(3')$." +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần II, Câu 1 (tr. 6)',
  },
  {
    id: 'SH12-B02-P2-02',
    lesson: 'sinh-bai-2',
    questionType: 'true_false',
    questionText:
      'Khi phân tích sơ đồ dòng truyền thông tin di truyền ở cấp độ phân tử (DNA → RNA → Protein), các nhận định sau Đúng hay Sai?',
    statements: {
      a: 'Thông tin di truyền lưu trữ trên DNA được truyền đạt qua các thế hệ tế bào nhờ cơ chế tái bản DNA.',
      b: 'Phiên mã ngược là cơ chế tổng hợp DNA dựa trên khuôn mẫu RNA nhờ enzyme telomerase.',
      c: 'Tất cả các loài virus đều thực hiện quá trình phiên mã ngược trong tế bào chủ.',
      d: 'Một gene ở sinh vật nhân sơ dài 0,408 micrometer phiên mã 3 lần. Số ribonucleotide tự do môi trường cần cung cấp cho quá trình phiên mã này là 3600.',
    },
    correctAnswer: { a: true, b: false, c: false, d: true },
    explanation:
      '- **a) Đúng:** Cơ chế tái bản DNA truyền đạt chính xác thông tin di truyền qua các thế hệ tế bào.\n' +
      "- **b) Sai:** Phiên mã ngược tổng hợp DNA (cDNA) từ khuôn RNA nói chung được xúc tác bởi **enzyme phiên mã ngược (reverse transcriptase)** (còn telomerase chỉ là một enzyme chuyên biệt kéo dài đoạn lặp ở đầu mút telomere NST sinh vật nhân thực, không phải định nghĩa của cơ chế phiên mã ngược nói chung).\n" +
      '- **c) Sai:** Chỉ nhóm **retrovirus** (virus mang hệ gene RNA có cơ chế phiên mã ngược như HIV) mới thực hiện phiên mã ngược; nhiều virus DNA hoặc RNA khác không phiên mã ngược.\n' +
      '- **d) Đúng:** Đổi $L = 0{,}408\\,\\mu\\text{m} = 4080\\,\\text{\\AA}$. Số nucleotide của 1 mạch khuôn $= \\dfrac{L}{3{,}4} = \\dfrac{4080}{3{,}4} = 1200\\text{ nu}$. Phiên mã 3 lần cần số ribonucleotide tự do $= 3 \\times 1200 = 3600$.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần II, Câu 2 (tr. 6)',
  },
  {
    id: 'SH12-B02-P2-03',
    lesson: 'sinh-bai-2',
    questionType: 'true_false',
    questionText:
      'Khi nhận xét và phân tích mối quan hệ giữa DNA, RNA và protein trong cơ chế biểu hiện di truyền của gene mã hóa protein ở tế bào:',
    statements: {
      a: 'Thông tin di truyền trên DNA được mã hóa dưới dạng trình tự các nucleotide, được truyền sang mRNA dưới dạng các bộ ba mã sao (codon) và được dịch mã thành trình tự các amino acid trong chuỗi polypeptide.',
      b: 'Quá trình dịch mã tổng hợp chuỗi polypeptide diễn ra hoàn toàn trong nhân tế bào, nơi các ribosome bám trực tiếp vào phân tử DNA để giải mã thông tin di truyền.',
      c: 'Nguyên tắc bổ sung thể hiện xuyên suốt cơ chế truyền đạt thông tin di truyền: trong tái bản DNA (A-T, G-C), phiên mã (A-U, T-A, G-C, C-G) và dịch mã (anticodon trên tRNA liên kết bổ sung với codon trên mRNA theo A-U, G-C).',
      d: 'Cho phát biểu: "Tất cả các phân tử RNA được tạo ra từ quá trình phiên mã đều trực tiếp đóng vai trò làm khuôn mẫu để dịch mã tạo ra chuỗi polypeptide." Điểm chưa chính xác trong phát biểu trên là chỉ có phân tử mRNA mới đóng vai trò làm khuôn trực tiếp cho quá trình dịch mã, còn tRNA và rRNA sau khi phiên mã thực hiện các chức năng sinh học khác (vận chuyển amino acid và cấu tạo ribosome) mà không được dịch mã.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      '- **a) Đúng:** Phản ánh chính xác dòng truyền thông tin di truyền $\\text{DNA} \\to \\text{mRNA} \\to \\text{polypeptide}$.\n' +
      '- **b) Sai:** Dịch mã diễn ra ở **tế bào chất** (tại các ribosome), và ribosome bám vào **mRNA** chứ không bám trực tiếp vào DNA.\n' +
      '- **c) Đúng:** Nguyên tắc bổ sung chi phối cả tái bản DNA, phiên mã và dịch mã.\n' +
      '- **d) Đúng:** Giải thích đúng điểm sai của phát biểu trích dẫn: chỉ mRNA làm khuôn dịch mã, còn tRNA và rRNA thực hiện chức năng vận chuyển amino acid và cấu tạo ribosome.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần II, Câu 3 (tr. 6–7)',
  },
  {
    id: 'SH12-B02-P2-04',
    lesson: 'sinh-bai-2',
    questionType: 'true_false',
    questionText:
      'Khi xây dựng và phân tích sơ đồ liên kết ba quá trình tái bản DNA, phiên mã và dịch mã thể hiện cơ chế truyền đạt thông tin di truyền ở cấp độ phân tử:',
    statements: {
      a: 'Tái bản DNA giúp nhân đôi và duy trì thông tin di truyền qua các thế hệ tế bào, phiên mã chuyển thông tin di truyền từ DNA sang RNA, và dịch mã chuyển thông tin từ RNA sang chuỗi polypeptide (protein).',
      b: "Trong sơ đồ thể hiện cơ chế truyền đạt thông tin di truyền, chiều của mạch khuôn DNA được dùng để phiên mã mRNA là chiều 5' -> 3', và phân tử mRNA được tổng hợp theo chiều 3' -> 5'.",
      c: 'Sự phù hợp giữa trình tự các nucleotide trên mRNA và trình tự các amino acid trong protein được quyết định bởi mã di truyền (các bộ ba codon) và nguyên tắc bổ sung giữa anticodon của tRNA với codon của mRNA.',
      d: "Nếu một đoạn gene có trình tự mạch mã gốc là 3'-TAC GGC CTT ACT-5' thì đoạn mRNA tương ứng được phiên mã ra là 5'-AUG CCG GAA UGA-3' và khi dịch mã sẽ tạo ra chuỗi polypeptide hoàn chỉnh (không tính amino acid mở đầu) gồm đúng 2 amino acid.",
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      '- **a) Đúng:** Nêu chính xác vai trò của 3 cơ chế truyền đạt thông tin di truyền.\n' +
      "- **b) Sai:** Bị đảo ngược chiều! Mạch khuôn DNA dùng cho phiên mã có chiều **$3' \\to 5'$**, còn phân tử mRNA luôn được tổng hợp theo chiều **$5' \\to 3'$**.\n" +
      '- **c) Đúng:** Codon trên mRNA khớp bổ sung với anticodon trên tRNA quyết định thứ tự gắn amino acid.\n' +
      "- **d) Đúng:** Mạch gốc $3'\\text{-TAC GGC CTT ACT-}5' \\to$ mRNA $5'\\text{-AUG CCG GAA UGA-}3'$. Có 4 bộ ba: `AUG` (mở đầu), `CCG` (aa 1), `GAA` (aa 2), `UGA` (kết thúc). Chuỗi polypeptide hoàn chỉnh (đã cắt amino acid mở đầu) gồm đúng **2 amino acid**." +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần II, Câu 4 (tr. 7)',
  },
  {
    id: 'SH12-B02-P2-05',
    lesson: 'sinh-bai-2',
    questionType: 'true_false',
    questionText: 'Nói về mã di truyền, các nhận định dưới đây Đúng hay Sai?',
    statements: {
      a: 'Các loài đều dùng chung một mã di truyền, trừ một vài ngoại lệ.',
      b: 'Bộ ba AUG là bộ ba mã hoá cho amino acid mở đầu.',
      c: 'Nhiều bộ ba khác nhau có thể cùng mã hoá cho một amino acid trừ UAG và UGA.',
      d: 'Một bộ ba chỉ mã hoá cho một amino acid, trừ một vài ngoại lệ.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      '- **a) Đúng:** Phản ánh tính phổ biến của mã di truyền.\n' +
      '- **b) Đúng:** $5\'\\text{-AUG-}3\'$ là bộ ba mở đầu (mã hóa Methionine ở sinh vật nhân thực, formylmethionine ở sinh vật nhân sơ).\n' +
      '- **c) Sai:** Phải trừ **AUG** và **UGG** (hai bộ ba duy nhất chỉ có 1 codon mã hóa cho Met và Trp); còn UAG, UGA, UAA là các bộ ba kết thúc không mã hóa amino acid.\n' +
      '- **d) Đúng:** Phản ánh tính đặc hiệu của mã di truyền theo SGK KNTT Sinh học 12.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần II, Câu 5 (tr. 7)',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (5 câu)
  {
    id: 'SH12-B02-P3-01',
    lesson: 'sinh-bai-2',
    questionType: 'short_answer',
    questionText:
      'Cho các thành phần dưới đây. Có bao nhiêu thành phần tham gia vào quá trình tái bản (nhân đôi) DNA?',
    shortAnswerConfig: {
      mode: 'select_count',
      promptLabel: 'Chọn các thành phần tham gia vào quá trình tái bản (nhân đôi) DNA:',
      resultFormat: 'count',
      items: [
        { id: '1', label: '1) DNA polymerase', isCorrect: true, explanation: 'Tham gia lắp ráp nucleotide tổng hợp mạch DNA mới.' },
        { id: '2', label: '2) Adenine', isCorrect: true, explanation: 'Loại base có trong nucleotide tham gia tổng hợp DNA mới và đoạn mồi.' },
        { id: '3', label: '3) Uracil', isCorrect: true, explanation: 'Có trong ribonucleotide tham gia tổng hợp đoạn mồi RNA (một số đáp án phổ thông không tính Uracil — cần giáo viên duyệt lại quy ước).' },
        { id: '4', label: '4) Guanine', isCorrect: true, explanation: 'Loại base có trong nucleotide tham gia tổng hợp DNA mới.' },
        { id: '5', label: '5) Cytosine', isCorrect: true, explanation: 'Loại base có trong nucleotide tham gia tổng hợp DNA mới.' },
        { id: '6', label: '6) RNA polymerase', isCorrect: true, explanation: 'Enzyme primase (RNA polymerase) tổng hợp đoạn mồi RNA trong tái bản DNA.' },
        { id: '7', label: '7) Ribosome', isCorrect: false, explanation: 'Tham gia quá trình dịch mã, không tham gia tái bản DNA.' },
        { id: '8', label: '8) mRNA', isCorrect: false, explanation: 'Sản phẩm của phiên mã, khuôn của dịch mã; không tham gia tái bản DNA.' },
        { id: '9', label: '9) tRNA', isCorrect: false, explanation: 'Vận chuyển amino acid trong dịch mã, không tham gia tái bản DNA.' },
        { id: '10', label: '10) DNA ligase', isCorrect: true, explanation: 'Nối các đoạn Okazaki trong quá trình tái bản DNA.' },
      ],
    },
    correctAnswer: ['1', '2', '3', '4', '5', '6', '10'],
    explanation:
      'Các thành phần tham gia tái bản DNA gồm: DNA polymerase (1), các base A, G, C (2, 4, 5), RNA polymerase/primase (6), DNA ligase (10), và **Uracil (3)** nếu tính nguyên liệu tổng hợp đoạn mồi RNA (tổng **7** thành phần; nếu không tính Uracil trong đoạn mồi thì là **6** thành phần). Câu hỏi đang để `needs_review` để giáo viên chốt quy ước tính/không tính Uracil.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần III, Câu 1 (tr. 7)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Có 2 cách tính phổ biến ở THPT: 7 thành phần (tính cả Uracil cho đoạn mồi RNA) hoặc 6 thành phần (chỉ tính các base của mạch DNA mới A, G, C + 3 enzyme). Đề nghị giáo viên xác nhận đáp án 6 hay 7 trước khi duyệt.',
  },
  {
    id: 'SH12-B02-P3-02',
    lesson: 'sinh-bai-2',
    questionType: 'short_answer',
    questionText:
      'Khi phân biệt về cấu trúc các loại RNA, một nhóm học sinh có những nhận định sau đây. Có bao nhiêu nhận định đúng?',
    shortAnswerConfig: {
      mode: 'select_count',
      promptLabel: 'Chọn tất cả các nhận định ĐÚNG về cấu trúc các loại RNA:',
      resultFormat: 'count',
      items: [
        {
          id: '1',
          label: '(1) Trong số 3 loại RNA, chỉ có mRNA không có liên kết hydrogen.',
          isCorrect: true,
          explanation: 'Đúng theo chương trình Sinh học 12 phổ thông: mRNA mạch thẳng không có liên kết hydrogen bổ sung cục bộ; tRNA và rRNA có các vùng bắt cặp tạo liên kết hydrogen.',
        },
        {
          id: '2',
          label: '(2) tRNA là một chuỗi polynucleotide với số lượng đơn phân ít hơn mRNA và rRNA.',
          isCorrect: true,
          explanation: 'Đúng: tRNA có kích thước nhỏ (~75–90 nucleotide), ít đơn phân hơn mRNA và rRNA.',
        },
        {
          id: '3',
          label: '(3) rRNA có nhiều vùng xoắn cục bộ do các nucleotide liên kết nhau bằng liên kết hydrogen.',
          isCorrect: true,
          explanation: 'Đúng: mạch đơn rRNA gập xoắn tạo nhiều vùng bắt cặp bổ sung bằng liên kết hydrogen (chiếm khoảng 70% số nucleotide).',
        },
        {
          id: '4',
          label: '(4) tRNA chứa anticodon, còn mRNA mang codon.',
          isCorrect: true,
          explanation: 'Đúng: mRNA mang các bộ ba mã sao (codon), còn tRNA mang bộ ba đối mã (anticodon).',
        },
      ],
    },
    correctAnswer: ['1', '2', '3', '4'],
    explanation:
      'Cả **4** nhận định (1), (2), (3), (4) đều đúng về cấu trúc và chức năng 3 loại RNA (mRNA, tRNA, rRNA) trong chương trình Sinh học 12.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần III, Câu 2 (tr. 7)',
  },
  {
    id: 'SH12-B02-P3-03',
    lesson: 'sinh-bai-2',
    questionType: 'short_answer',
    questionText:
      'Khi nghiên cứu gene của 3 chủng vi khuẩn thu được bảng số liệu sau. Dựa vào bảng trên hãy sắp xếp khả năng chịu nhiệt của các chủng vi khuẩn trên từ thấp đến cao? (Thể hiện kết quả bằng cách viết liền các chữ số)',
    passage:
      '| Chủng vi khuẩn | Số lượng A = T (nu) | Số lượng G = C (nu) |\n|---|---:|---:|\n| Chủng 1 | 600 | 700 |\n| Chủng 2 | 500 | 800 |\n| Chủng 3 | 700 | 600 |',
    shortAnswerConfig: {
      mode: 'text',
      placeholder: 'Viết liền 3 chữ số từ thấp đến cao (VD: 312)',
      acceptableAnswers: [
        '312',
        '3-1-2',
        '3, 1, 2',
        '3 1 2',
        '3 -> 1 -> 2',
        'Chủng 3 -> Chủng 1 -> Chủng 2',
        'Chủng 3, Chủng 1, Chủng 2',
      ],
      displayAnswer: '312',
    },
    correctAnswer: '312',
    explanation:
      'Cả 3 gene đều có tổng số nucleotide bằng nhau ($N = 2(A+G) = 2600\\text{ nu}$). Khả năng chịu nhiệt (nhiệt độ nóng chảy DNA) tỉ lệ thuận với số liên kết hydrogen $H = 2A + 3G$:\n' +
      '- Chủng 1: $H_1 = 2(600) + 3(700) = 3300$.\n' +
      '- Chủng 2: $H_2 = 2(500) + 3(800) = 3400$.\n' +
      '- Chủng 3: $H_3 = 2(700) + 3(600) = 3200$.\n' +
      'Ta có $H_3 < H_1 < H_2 \\Rightarrow$ khả năng chịu nhiệt từ thấp đến cao là **Chủng 3 → Chủng 1 → Chủng 2** → đáp án: **312**.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần III, Câu 3 (tr. 7)',
  },
  {
    id: 'SH12-B02-P3-04',
    lesson: 'sinh-bai-2',
    questionType: 'short_answer',
    questionText:
      "Một đoạn mạch mã gốc của gene có trình tự: 3'-TAC CCG GTT ACT-5'. Khi dịch mã, chuỗi polypeptide hoàn chỉnh thu được gồm bao nhiêu amino acid (không tính amino acid mở đầu)?",
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'amino acid',
      tolerance: 0,
      expectedNumber: 2,
      displayAnswer: '2',
    },
    correctAnswer: '2',
    explanation:
      "- Mạch mã gốc: $3'\\text{-TAC CCG GTT ACT-}5'$\n" +
      "- Phiên mã tạo mRNA: $5'\\text{-AUG GGC CAA UGA-}3'$\n" +
      '- Phân tích 4 codon: `AUG` (mở đầu), `GGC` (aa 1), `CAA` (aa 2), `UGA` (kết thúc – không mã hóa aa).\n' +
      '- Số amino acid trong chuỗi polypeptide hoàn chỉnh (không tính aa mở đầu) $= 4 - 2 = \\mathbf{2}$ amino acid.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần III, Câu 4 (tr. 7)',
  },
  {
    id: 'SH12-B02-P3-05',
    lesson: 'sinh-bai-2',
    questionType: 'short_answer',
    questionText:
      'Khi phân biệt về cấu trúc các loại RNA, một nhóm học sinh có những nhận định sau đây. Có bao nhiêu nhận định đúng?',
    shortAnswerConfig: {
      mode: 'select_count',
      promptLabel: 'Chọn tất cả các nhận định ĐÚNG về cấu trúc các loại RNA:',
      resultFormat: 'count',
      items: [
        { id: '1', label: '(1) Trong số 3 loại RNA, chỉ có mRNA không có liên kết hydrogen.', isCorrect: true, explanation: 'Đúng theo chương trình Sinh học 12 phổ thông.' },
        { id: '2', label: '(2) tRNA là một chuỗi polynucleotide với số lượng đơn phân ít hơn mRNA và rRNA.', isCorrect: true, explanation: 'Đúng: tRNA có kích thước nhỏ nhất trong 3 loại RNA.' },
        { id: '3', label: '(3) rRNA có nhiều vùng xoắn cục bộ do các nucleotide liên kết nhau bằng liên kết hydrogen.', isCorrect: true, explanation: 'Đúng: rRNA có nhiều đoạn bắt cặp bổ sung tạo cấu trúc không gian đặc thù.' },
        { id: '4', label: '(4) tRNA chứa anticodon, còn mRNA mang codon.', isCorrect: true, explanation: 'Đúng.' },
      ],
    },
    correctAnswer: ['1', '2', '3', '4'],
    explanation:
      'Cả **4** nhận định đều đúng. Lưu ý: Câu 5 này trong đề cương gốc (tr. 8) bị in trùng nguyên văn với Câu 2 Phần III Bài 2 (tr. 7).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 2, Phần III, Câu 5 (tr. 8)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Trùng nguyên văn với Câu 2 Phần III Bài 2 (SH12-B02-P3-02, trang 7 và trang 8 của đề cương gốc). Giữ nguyên để đủ số lượng câu trong đề cương nhưng để needs_review để tránh xuất hiện lặp cho học sinh.',
  },

  // ==================== BÀI 3. ĐIỀU HÒA BIỂU HIỆN GENE ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (10 câu)
  {
    id: 'SH12-B03-P1-01',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText:
      'Monod và Jacob đã nghiên cứu và phát hiện ra cơ chế điều hòa biểu hiện của operon lac ở sinh vật nào sau đây?',
    options: {
      A: 'Vi khuẩn Escherichia coli.',
      B: 'Vi khuẩn Helicobacter pylori.',
      C: 'Nấm men Saccharomyces cerevisiae.',
      D: 'Vi khuẩn Lactobacillus casei.',
    },
    correctAnswer: 'A',
    explanation:
      'Năm 1961, F. Jacob và J. Monod đã phát hiện cơ chế điều hòa biểu hiện gene ở **operon lac của vi khuẩn đường ruột *Escherichia coli* (*E. coli*)**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 1 (tr. 8)',
  },
  {
    id: 'SH12-B03-P1-02',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText: 'Cấu trúc operon lac bao gồm',
    options: {
      A: 'vùng điều hòa gồm trình tự P (promoter), O (operator) và ba gene cấu trúc lacZ, lacY, lacA.',
      B: 'vùng điều hòa gồm trình tự P (promoter), O (operator) và ba gene cấu trúc lacI, lacY, lacA.',
      C: 'vùng điều hòa gồm trình tự P (promoter), O (operator) và ba gene cấu trúc lacZ, lacI, lacA.',
      D: 'vùng điều hòa gồm trình tự P (promoter), O (operator) và ba gene cấu trúc lacZ, lacY, lacI.',
    },
    correctAnswer: 'A',
    explanation:
      '**Operon lac** gồm vùng điều hòa (trình tự khởi động **P – promoter** và trình tự vận hành **O – operator**) cùng cụm 3 gene cấu trúc **lacZ, lacY, lacA**. Gene điều hòa *lacI* nằm ngoài operon.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 2 (tr. 8)',
  },
  {
    id: 'SH12-B03-P1-03',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText: 'Gene lacZ quy định tổng hợp sản phẩm nào sau đây?',
    options: {
      A: 'Enzyme β-galactosidase.',
      B: 'Enzyme permease.',
      C: 'Enzyme transacetylase.',
      D: 'Enzyme RNA polymerase.',
    },
    correctAnswer: 'A',
    explanation:
      'Ba gene cấu trúc trong operon lac mã hóa: **lacZ → $\\beta$-galactosidase** (phân giải lactose), *lacY* → permease (vận chuyển lactose vào tế bào), *lacA* → transacetylase (khử độc tế bào).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 3 (tr. 8)',
  },
  {
    id: 'SH12-B03-P1-04',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText:
      'Trong cơ chế điều hòa hoạt động của operon Lac ở vi khuẩn E.coli, vai trò của vùng P là',
    options: {
      A: 'nơi RNA polymerase gắn vào và khởi động quá trình phiên mã.',
      B: 'nơi gắn vào của protein ức chế để cản trở hoạt động của enzyme RNA polymerase.',
      C: 'mang thông tin di truyền quy định cấu trúc protein ức chế kiểm soát hoạt động của operon.',
      D: 'mang thông tin di truyền quy định cấu trúc của các enzyme phân giải lactose.',
    },
    correctAnswer: 'A',
    explanation:
      '**Vùng P (Promoter – vùng khởi động)** là trình tự nucleotide đặc thù nơi enzyme **RNA polymerase nhận biết, bám vào và khởi động phiên mã** các gene cấu trúc. (B là vùng O; C là gene điều hòa *lacI*; D là cụm gene *lacZ, lacY, lacA*).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 4 (tr. 8)',
  },
  {
    id: 'SH12-B03-P1-05',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText:
      'Khẳng định nào dưới đây chính xác về hoạt động của operon lac ở vi khuẩn E.coli?',
    options: {
      A: 'Khi môi trường có lactose thì phân tử đường này sẽ liên kết với RNA polymerase làm cho nó bị biến đổi cấu hình nên có thể liên kết được với vùng vận hành.',
      B: 'Khi môi trường không có lactose thì phân tử RNA polymerase không thể liên kết được với vùng điều hoà.',
      C: 'Khi môi trường có lactose thì phân tử đường này sẽ liên kết với phân tử protein điều hoà làm cho nó bị biến đổi cấu hình nên không thể liên kết được với vùng vận hành.',
      D: 'Khi môi trường không có lactose thì phân tử protein điều hoà sẽ liên kết với RNA polymerase làm cho nó bị biến đổi cấu hình nên có thể liên kết được với vùng điều hoà.',
    },
    correctAnswer: 'C',
    explanation:
      'Khi môi trường có lactose, đồng phân allolactose liên kết với **protein ức chế (protein điều hòa)** làm biến đổi cấu hình không gian của nó khiến nó **không gắn được vào vùng vận hành (O)**, nhờ đó RNA polymerase trượt qua và phiên mã *lacZ, lacY, lacA*.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 5 (tr. 8)',
  },
  {
    id: 'SH12-B03-P1-06',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText: 'Vì sao khi có lactose, vi khuẩn E. coli mới tổng hợp enzyme phân giải lactose?',
    options: {
      A: 'Vì lactose làm mất hoạt tính của protein ức chế, cho phép gene cấu trúc thực hiện phiên mã.',
      B: 'Vì lactose kích hoạt trực tiếp ARN polymerase, cho phép gene thực hiện phiên mã.',
      C: 'Vì lactose là cơ chất cần cho phiên mã.',
      D: 'Vì lactose làm đột biến vùng vận hành.',
    },
    correctAnswer: 'A',
    explanation:
      'Lactose (qua đồng phân allolactose) đóng vai trò chất cảm ứng bám vào protein ức chế làm bất hoạt nó → vùng O được giải phóng → RNA polymerase trượt qua phiên mã cụm gene cấu trúc tổng hợp enzyme phân giải lactose.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 6 (tr. 8–9)',
  },
  {
    id: 'SH12-B03-P1-07',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText:
      'Giả sử có một chủng vi khuẩn E. coli đột biến khiến chúng không có khả năng phân giải lactose cho quá trình trao đổi chất. Theo sơ đồ hoạt động của các gene trong operon lac thì đột biến nào sau đây không phải là nguyên nhân làm xuất hiện chủng vi khuẩn này?',
    options: {
      A: 'Đột biến ở gene điều hòa lacI làm cho gene này mất khả năng phiên mã, không tổng hợp được protein ức chế lacI.',
      B: 'Đột biến ở gene cấu trúc lacZ làm cho phân tử protein do gene này quy định tổng hợp bị mất chức năng.',
      C: 'Đột biến ở gene cấu trúc lacA làm cho phân tử protein do gene này quy định tổng hợp bị mất chức năng.',
      D: 'Đột biến ở gene cấu trúc lacY làm cho phân tử protein do gene này quy định tổng hợp bị mất chức năng.',
    },
    correctAnswer: 'A',
    explanation:
      'Nếu gene điều hòa *lacI* mất khả năng phiên mã → **không có protein ức chế** bám vào vùng O → operon lac luôn ở trạng thái **mở liên tục** và vẫn tổng hợp đầy đủ các enzyme phân giải lactose bình thường. Do đó **A không phải nguyên nhân** làm vi khuẩn mất khả năng phân giải lactose.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 7 (tr. 9)',
  },
  {
    id: 'SH12-B03-P1-08',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText: 'Khi môi trường không có lactose, tại sao các gene cấu trúc Z,Y,A không phiên mã được?',
    options: {
      A: 'Do protein ức chế gắn vào vùng vận hành (O) ngăn cản RNA polymerase trượt qua.',
      B: 'Do enzyme RNA polymerase bị biến tính không thể gắn vào vùng khởi động (P).',
      C: 'Do gene điều hoà (lacI) ngừng hoạt động.',
      D: 'Do các nucleotide tự do trong tế bào cạn kiệt.',
    },
    correctAnswer: 'A',
    explanation:
      'Khi không có lactose, gene điều hòa *lacI* vẫn tổng hợp protein ức chế có hoạt tính; protein này gắn vào **vùng vận hành (O)** chặn đường di chuyển của RNA polymerase nên cụm gene *lacZ, lacY, lacA* không được phiên mã.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 8 (tr. 9)',
  },
  {
    id: 'SH12-B03-P1-09',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText: 'Ý nghĩa sinh học cốt lõi của điều hòa biểu hiện gene ở sinh vật là gì?',
    options: {
      A: 'Đảm bảo cơ thể thích nghi linh hoạt với môi trường và tiết kiệm năng lượng vật chất.',
      B: 'Giúp tăng tốc độ sinh sản vô tính của vi khuẩn lên mức tối đa.',
      C: 'Làm tăng số lượng phân tử DNA trong nhân tế bào.',
      D: 'Ngăn cản hoàn toàn các tác nhân đột biến xâm nhập vào tế bào.',
    },
    correctAnswer: 'A',
    explanation:
      'Điều hòa biểu hiện gene giúp tế bào chỉ tổng hợp sản phẩm (RNA, protein) đúng lúc, đúng nơi và với lượng phù hợp → **tiết kiệm năng lượng, vật chất**, giúp sinh vật **thích nghi linh hoạt với sự thay đổi của môi trường** và điều khiển biệt hóa tế bào ở sinh vật đa bào.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 9 (tr. 9)',
  },
  {
    id: 'SH12-B03-P1-10',
    lesson: 'sinh-bai-3',
    questionType: 'mcq',
    questionText:
      'Khi môi trường có đường lactose, lactose sẽ liên kết với chất nào sau đây làm nó thay đổi cấu hình không gian?',
    options: {
      A: 'Protein ức chế.',
      B: 'Enzyme RNA polymerase.',
      C: 'Vùng khởi động (P).',
      D: 'Vùng vận hành (O).',
    },
    correctAnswer: 'A',
    explanation:
      'Lactose (dạng đồng phân allolactose) liên kết trực tiếp với **protein ức chế**, làm biến đổi cấu hình không gian khiến protein ức chế không còn gắn được vào vùng O.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần I, Câu 10 (tr. 9)',
  },

  // Phần II: Trắc nghiệm đúng sai (2 câu)
  {
    id: 'SH12-B03-P2-01',
    lesson: 'sinh-bai-3',
    questionType: 'true_false',
    questionText: 'Khi nói về operon lac ở vi khuẩn E. coli, các phát biểu sau đây là đúng hay sai?',
    statements: {
      a: 'Gene điều hòa lacI không nằm trong thành phần của operon Lac.',
      b: 'Khi môi trường không có đường lactose, protein ức chế lacI liên kết với promoter (P) khiến enzyme RNA polymerase không trượt qua được nên các gene cấu trúc không hoạt động.',
      c: 'Lactose là chất cảm ứng, đồng phân của nó là allolactose liên kết với protein ức chế lacI làm thay đổi cấu hình không gian dẫn đến không liên kết được với operator.',
      d: 'Ba gene cấu trúc lacZ, lacY và lacA là các gene cấu trúc tương ứng mã hóa cho các enzyme beta – galactosidase, permease, transacetylase.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      '- **a) Đúng:** Gene điều hòa *lacI* nằm phía trước và không thuộc thành phần cấu tạo của operon lac.\n' +
      '- **b) Sai:** Khi không có lactose, protein ức chế gắn vào **vùng vận hành O (operator)**, không phải vùng khởi động P (promoter).\n' +
      '- **c) Đúng:** Allolactose là đồng phân của lactose gắn làm biến đổi cấu hình protein ức chế khiến nó tách khỏi operator.\n' +
      '- **d) Đúng:** Đúng thứ tự sản phẩm tương ứng của *lacZ* ($\\beta$-galactosidase), *lacY* (permease), *lacA* (transacetylase).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần II, Câu 1 (tr. 9)',
  },
  {
    id: 'SH12-B03-P2-02',
    lesson: 'sinh-bai-3',
    questionType: 'true_false',
    questionText:
      'Phát biểu nào sau đây đúng hoặc sai khi nói về ứng dụng thực tiễn điều hòa hoạt động gene?',
    statements: {
      a: 'Thuốc tamoxifen là một loại chất ức chế đặc hiệu thụ thể progesterone (PR) để chữa trị cho những bệnh nhân ung thư vú do gene PR hoạt động quá mức.',
      b: 'Nuôi cấy tế bào thực vật trong môi trường có chứa các chất hoạt hóa gene để tế bào phân chia và tái sinh thành cây con hoàn chỉnh.',
      c: 'Các nhà khoa học có thể chủ động đóng, mở một số gene nhất định ở cây trồng phù hợp với nhu cầu sản xuất.',
      d: 'Sự rối loạn điều hòa gen có thể thúc đẩy sự phát triển của ung thư bằng cách kích hoạt các gen gây ung thư hoặc ức chế các gen ức chế khối u.',
    },
    correctAnswer: { a: false, b: true, c: true, d: true },
    explanation:
      '- **a) Sai:** Theo SGK KNTT Sinh học 12 Bài 3, thuốc **tamoxifen** là chất ức chế đặc hiệu **thụ thể estrogen (ER)** dùng điều trị bệnh nhân ung thư vú do gene mã hóa thụ thể estrogen hoạt động quá mức (không phải thụ thể progesterone PR).\n' +
      '- **b) Đúng:** Trong nuôi cấy mô tế bào thực vật, các hormone thực vật (auxin, cytokinin) đóng vai trò điều hòa bật/tắt các gene để kích thích phân chia và tái sinh cây hoàn chỉnh.\n' +
      '- **c) Đúng:** Ứng dụng điều hòa biểu hiện gene giúp điều khiển đóng/mở gene mục tiêu trong nông nghiệp.\n' +
      '- **d) Đúng:** Rối loạn điều hòa hoạt động gene (hoạt hóa quá mức gene tiền ung thư hoặc bất hoạt gene ức chế khối u) là nguyên nhân quan trọng thúc đẩy ung thư.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần II, Câu 2 (tr. 9–10)',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (2 câu)
  {
    id: 'SH12-B03-P3-01',
    lesson: 'sinh-bai-3',
    questionType: 'short_answer',
    questionText:
      'Theo cấu trúc của operon lac, các gene cấu trúc quy định tổng hợp bao nhiêu loại enzyme để phân giải lactose?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'loại enzyme',
      tolerance: 0,
      expectedNumber: 3,
      displayAnswer: '3',
    },
    correctAnswer: '3',
    explanation:
      'Operon lac gồm 3 gene cấu trúc (*lacZ, lacY, lacA*) quy định tổng hợp **3** loại enzyme tham gia vận chuyển và chuyển hóa lactose ($\\beta$-galactosidase, permease, transacetylase).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần III, Câu 1 (tr. 10)',
  },
  {
    id: 'SH12-B03-P3-02',
    lesson: 'sinh-bai-3',
    questionType: 'short_answer',
    questionText:
      'Ở tế bào beta của tuyến tụy, sự điều hòa biểu hiện gene mã hóa insulin ảnh hưởng đến sức khỏe con người. Hãy sắp xếp các bước sau theo đúng trình tự cơ chế từ sự giảm phiên mã gene mã hóa insulin đến ảnh hưởng đối với sức khỏe con người:\n(1) Khả năng kiểm soát nồng độ glucose trong máu giảm.\n(2) Lượng insulin được tổng hợp giảm.\n(3) Quá trình phiên mã gene mã hóa insulin giảm.\n(4) Lượng mRNA mã hóa insulin được tạo ra giảm.',
    shortAnswerConfig: {
      mode: 'text',
      placeholder: 'Nhập dãy 4 chữ số (VD: 3421)',
      acceptableAnswers: [
        '3421',
        '3-4-2-1',
        '3, 4, 2, 1',
        '3 4 2 1',
        '3 -> 4 -> 2 -> 1',
        '(3)-(4)-(2)-(1)',
        '(3), (4), (2), (1)',
        '(3) -> (4) -> (2) -> (1)',
      ],
      displayAnswer: '3421',
    },
    correctAnswer: '3421',
    explanation:
      'Chuỗi nhân quả theo dòng truyền thông tin di truyền $\\text{DNA} \\to \\text{mRNA} \\to \\text{Protein (Insulin)} \\to \\text{Sinh lí}$:\n' +
      '**(3)** Giảm phiên mã gene insulin $\\to$ **(4)** Lượng mRNA insulin giảm $\\to$ **(2)** Lượng hormone insulin tổng hợp giảm $\\to$ **(1)** Khả năng kiểm soát đường huyết giảm.\n' +
      '→ Trình tự đúng: **3421**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 3, Phần III, Câu 2 (tr. 10)',
  },

  // ==================== BÀI 4. ĐỘT BIẾN GENE ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (10 câu)
  {
    id: 'SH12-B04-P1-01',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText: 'Đột biến gene là:',
    options: {
      A: 'những biến đổi trong cấu trúc của gene, liên quan đến một hoặc một số cặp nucleotide.',
      B: 'những biến đổi về số lượng hoặc cấu trúc của nhiễm sắc thể trong nhân.',
      C: 'sự tái tổ hợp lại các gene sẵn có của bố và mẹ trong giảm phân và thụ tinh.',
      D: 'những biến đổi kiểu hình do ảnh hưởng trực tiếp của môi trường sống.',
    },
    correctAnswer: 'A',
    explanation:
      '**Đột biến gene** là những biến đổi trong cấu trúc của gene, liên quan đến một hoặc một số cặp nucleotide tại một điểm nào đó trên phân tử DNA. (B là đột biến NST; C là biến dị tổ hợp; D là thường biến).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 1 (tr. 10)',
  },
  {
    id: 'SH12-B04-P1-02',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText: 'Dựa vào cơ chế phát sinh, đột biến điểm được chia thành mấy loại?',
    options: {
      A: '1.',
      B: '2.',
      C: '3.',
      D: '4.',
    },
    correctAnswer: 'C',
    explanation:
      'Đột biến điểm (liên quan đến 1 cặp nucleotide) gồm **3** dạng cơ bản: **mất 1 cặp nucleotide**, **thêm 1 cặp nucleotide**, và **thay thế 1 cặp nucleotide**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 2 (tr. 10)',
  },
  {
    id: 'SH12-B04-P1-03',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText:
      'Khi nói về đột biến gene, hóa chất gây đột biến 5 – bromouracil (5-BU) thường gây đột biến dạng',
    options: {
      A: 'thay thế cặp G – C bằng A – T.',
      B: 'thay thế cặp A – T bằng T – A.',
      C: 'thay thế cặp C – G bằng G – C.',
      D: 'thay thế cặp A – T bằng G – C.',
    },
    correctAnswer: 'D',
    explanation:
      '5-BU là chất đồng đẳng của thymine nên bắt cặp bổ sung với A rồi bắt cặp nhầm với G qua các lần nhân đôi: $A-T \\to A-\\text{5BU} \\to G-\\text{5BU} \\to G-C$, gây đột biến **thay thế cặp A – T bằng cặp G – C**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 3 (tr. 10)',
  },
  {
    id: 'SH12-B04-P1-04',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText:
      'Khi nói về vai trò đột biến gene trong tiến hóa. Theo lý thuyết, phát biểu nào sau đây đúng?',
    options: {
      A: 'Giúp đào thải các cá thể có hại.',
      B: 'Tạo nguyên liệu cho quá trình tiến hóa.',
      C: 'Tạo các biến dị tổ hợp.',
      D: 'Giảm nguyên liệu của quá trình tiến hóa.',
    },
    correctAnswer: 'B',
    explanation:
      'Đột biến gene tạo ra các allele mới, cung cấp **nguồn nguyên liệu sơ cấp** cho quá trình tiến hóa và chọn giống.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 4 (tr. 10)',
  },
  {
    id: 'SH12-B04-P1-05',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText: 'Hình sau đây thể hiện một dạng đột biến gene. Cơ chế phát sinh đột biến này là gì?',
    media: [
      {
        url: '/images/biology/bio-b4-p1-c5.png',
        alt: 'Sơ đồ 5-BU gây đột biến thay thế cặp A-T bằng G-C qua các lần tái bản DNA',
        caption: 'Sơ đồ cơ chế phát sinh đột biến do 5-BU (tr. 11).',
      },
    ],
    options: {
      A: 'Tác nhân virus gây nên.',
      B: 'Tác nhân hóa học gây nên.',
      C: 'Tác nhân sinh học gây nên.',
      D: 'Tác nhân lí học gây nên.',
    },
    correctAnswer: 'B',
    explanation:
      'Hình mô tả hóa chất **5-BU (5-bromouracil)** xen vào mạch DNA trong quá trình tái bản biến đổi cặp $A-T$ thành $G-C$ → đây là **tác nhân hóa học** gây nên.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 5 (tr. 10–11)',
  },
  {
    id: 'SH12-B04-P1-06',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText: 'Điểm giống nhau giữa đột biến mất và đột biến thêm 1 cặp nucleotide là gì?',
    options: {
      A: 'Đều không ảnh hưởng đến trình tự amino acid.',
      B: 'Đều có thể làm thay đổi khung đọc mã di truyền.',
      C: 'Đều chỉ ảnh hưởng một bộ ba mã hóa.',
      D: 'Đều làm tăng số lượng liên kết hydrogen trong gene.',
    },
    correctAnswer: 'B',
    explanation:
      'Cả mất 1 cặp và thêm 1 cặp nucleotide trong vùng mã hóa đều làm **dịch khung đọc mã di truyền** kể từ vị trí xảy ra đột biến trở về sau (trừ trường hợp nằm ngoài vùng mã hóa), dẫn đến thay đổi hàng loạt bộ ba và amino acid.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 6 (tr. 11)',
  },
  {
    id: 'SH12-B04-P1-07',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText:
      'So sánh đột biến thay thế 1 cặp nucleotide và đột biến mất 1 cặp nucleotide trong vùng mã hóa của gene cấu trúc?',
    options: {
      A: 'Đột biến mất 1 cặp nucleotide thường gây hậu quả nghiêm trọng hơn do làm dịch khung đọc mã từ vị trí đột biến.',
      B: 'Đột biến thay thế luôn làm chuỗi polypeptide ngắn lại.',
      C: 'Cả hai dạng đều không làm thay đổi trình tự amino acid.',
      D: 'Đột biến mất 1 cặp không làm thay đổi chiều dài của gene.',
    },
    correctAnswer: 'A',
    explanation:
      'Đột biến thay thế 1 cặp nucleotide chỉ ảnh hưởng tối đa 1 bộ ba (thậm chí không đổi aa nhờ tính thoái hóa), trong khi **đột biến mất 1 cặp nucleotide làm dịch khung đọc mã** từ vị trí đột biến trở đi, làm sai lệch toàn bộ các bộ ba phía sau nên thường gây hậu quả nghiêm trọng hơn.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 7 (tr. 11)',
  },
  {
    id: 'SH12-B04-P1-08',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText:
      'Bệnh thiếu máu hồng cầu hình liềm ở người là hậu quả của dạng đột biến nào ở gene quy định chuỗi β-hemoglobin?',
    options: {
      A: 'Đột biến thay thế một cặp nucleotide làm glutamic acid thành valine.',
      B: 'Mất một cặp nucleotide làm chuỗi polypeptide ngắn lại.',
      C: 'Thêm một cặp nucleotide gây đột biến dịch khung đọc.',
      D: 'Đột biến vô nghĩa làm xuất hiện sớm bộ ba kết thúc.',
    },
    correctAnswer: 'A',
    explanation:
      'Bệnh thiếu máu hồng cầu hình liềm do đột biến **thay thế 1 cặp $A-T$ thành $T-A$** ở bộ ba mã hóa thứ 6 của gene chuỗi $\\beta$-hemoglobin ($\\text{GAG} \\to \\text{GUG}$ trên mRNA), làm thay thế **glutamic acid thành valine**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 8 (tr. 11)',
  },
  {
    id: 'SH12-B04-P1-09',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText:
      'Để giảm thiểu nguy cơ phát sinh đột biến gene có hại ở con người do ô nhiễm môi trường, đồng thời ứng dụng thành tựu đột biến gene vào sản xuất nông nghiệp bền vững và y học tư vấn, nhóm học sinh đã đề xuất các giải pháp sau:\nSố giải pháp đề xuất đúng, có tính thực tiễn và bền vững là:',
    passage:
      '(1) Xây dựng quy trình xử lý chất thải công nghiệp chứa hóa chất độc hại và kim loại nặng trước khi xả ra môi trường sống.\n(2) Tăng cường sử dụng các loại thuốc trừ sâu hóa học có nồng độ cao để tiêu diệt tuyệt đối sâu bệnh hại cây trồng.\n(3) Sử dụng tác nhân đột biến nhân tạo để xử lý hạt giống, chọn lọc các dòng cây trồng có khả năng kháng bệnh, chịu mặn, chịu hạn tốt giúp giảm sử dụng phân bón hóa học.\n(4) Ứng dụng kĩ thuật giải trình tự gene trong y học tư vấn di truyền để sàng lọc sớm các gene đột biến gây bệnh di truyền ở thai nhi và tư vấn hôn nhân.',
    options: {
      A: '1.',
      B: '2.',
      C: '3.',
      D: '4.',
    },
    correctAnswer: 'C',
    explanation:
      '- **(1) Đúng:** Xử lý hóa chất độc hại và kim loại nặng làm giảm tác nhân đột biến trong môi trường.\n' +
      '- **(2) Sai:** Lạm dụng thuốc trừ sâu hóa học nồng độ cao gây ô nhiễm, tích tụ tác nhân đột biến và mất cân bằng sinh thái.\n' +
      '- **(3) Đúng:** Gây đột biến nhân tạo để chọn lọc giống cây trồng kháng bệnh, chịu mặn/hạn là ứng dụng thực tiễn, bền vững.\n' +
      '- **(4) Đúng:** Giải trình tự gene sàng lọc trước sinh và tư vấn hôn nhân là ứng dụng thực tiễn của di truyền y học.\n' +
      '→ Có **3** giải pháp đúng: (1), (3), (4) → chọn **C**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 9 (tr. 11)',
  },
  {
    id: 'SH12-B04-P1-10',
    lesson: 'sinh-bai-4',
    questionType: 'mcq',
    questionText:
      'Để giảm thiểu tác động của tác nhân gây đột biến gene, biện pháp nào sau đây là hợp lý nhất?',
    options: {
      A: 'Tăng cường tiếp xúc ánh sáng mặt trời.',
      B: 'Giảm ô nhiễm môi trường, hạn chế tia phóng xạ và hóa chất độc hại.',
      C: 'Sử dụng các thuốc hóa học kích thích sinh trưởng.',
      D: 'Làm việc lâu dài với bức xạ ion hóa để tăng khả năng thích nghi.',
    },
    correctAnswer: 'B',
    explanation:
      'Hạn chế tiếp xúc các tác nhân vật lí (tia phóng xạ, tia UV cường độ cao) và hóa học độc hại thông qua **giảm ô nhiễm môi trường, sử dụng bảo hộ an toàn** là biện pháp hợp lý nhất.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần I, Câu 10 (tr. 11–12)',
  },

  // Phần II: Trắc nghiệm đúng sai (2 câu)
  {
    id: 'SH12-B04-P2-01',
    lesson: 'sinh-bai-4',
    questionType: 'true_false',
    questionText:
      'Đột biến gene là những biến đổi liên quan đến cấu trúc của gene. Mỗi nhận định dưới đây về đột biến gene là đúng hay sai?',
    statements: {
      a: 'Đột biến điểm là dạng đột biến gene liên quan đến một số cặp nucleotide.',
      b: 'Đột biến thay thế một cặp nucleotide luôn dẫn đến kết thúc sớm quá trình dịch mã.',
      c: 'Vì nhiều bộ ba có thể mã hóa cho 1 loại amino acid nên đột biến thay thế 1 cặp nucleotide có thể không làm thay đổi trình tự amino acid của phân tử protein.',
      d: 'Tư vấn di truyền và sàng lọc trước sinh là một trong các biện pháp giảm thiểu tác động của các tác nhân gây đột biến gene.',
    },
    correctAnswer: { a: false, b: false, c: true, d: false },
    explanation:
      '- **a) Sai:** Đột biến điểm chỉ liên quan đến **1 cặp** nucleotide (không phải "một số cặp").\n' +
      '- **b) Sai:** Đột biến thay thế 1 cặp nucleotide có thể là đột biến đồng nghĩa (không đổi aa), sai nghĩa (đổi 1 aa) hoặc vô nghĩa (tạo mã kết thúc sớm) — không phải luôn kết thúc sớm.\n' +
      '- **c) Đúng:** Nhờ tính thoái hóa của mã di truyền, đột biến thay thế 1 cặp nu có thể tạo bộ ba mới vẫn mã hóa đúng amino acid cũ (đột biến im lặng/đồng nghĩa).\n' +
      '- **d) Sai (cần GV rà soát):** Tư vấn di truyền và sàng lọc trước sinh giúp **hạn chế hậu quả/phòng ngừa sinh con mắc bệnh di truyền**, không trực tiếp làm giảm tác nhân gây đột biến từ môi trường (một số nguồn trắc nghiệm có thể coi ý d là Đúng theo nghĩa rộng là giảm tác hại).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần II, Câu 1 (tr. 12)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Ý d) có thể gây tranh luận giữa nghĩa chặt (tư vấn di truyền/sàng lọc trước sinh không làm giảm tác nhân gây đột biến -> Sai) và nghĩa rộng (giảm tác hại của đột biến -> Đúng). Đề nghị giáo viên chốt đáp án ý d).',
  },
  {
    id: 'SH12-B04-P2-02',
    lesson: 'sinh-bai-4',
    questionType: 'true_false',
    questionText:
      'Khi nói về nguyên nhân và cơ chế phát sinh đột biến gene, các kết luận dưới đây là đúng hay sai?',
    statements: {
      a: 'Đột biến gene xảy ra có thể do tác động lí, hóa, sinh hoặc do sự rối loạn trao đổi chất xảy ra trong tế bào.',
      b: 'Base hiếm có vị trí liên kết hydrogen bị thay đổi làm phát sinh đột biến mất cặp nucleotide trong quá trình nhân đôi DNA.',
      c: 'Tia UV có thể gây nên đột biến thêm hoặc mất 1 cặp nucleotide còn chất độc màu da cam và dioxin gây đột biến thay thế cặp nucleotide.',
      d: '5-BU có thể bắt cặp với adenine trong quá trình tái bản DNA, dẫn đến đột biến thay thế cặp A-T bằng G-C',
    },
    correctAnswer: { a: true, b: false, c: false, d: true },
    explanation:
      '- **a) Đúng:** Đột biến gene phát sinh do các tác nhân bên ngoài (vật lí, hóa học, sinh học) hoặc rối loạn sinh lí, hóa sinh nội bào.\n' +
      '- **b) Sai:** Base dạng hiếm bắt cặp nhầm trong tái bản DNA gây đột biến **thay thế** cặp nucleotide (ví dụ $G^*\\text{-}C \\to A\\text{-}T$), không phải mất cặp. *(Ghi chú biên tập: Đề cương gốc trang 12 in sót ký tự "S" ở cuối ý b, đã được gỡ bỏ khi hiển thị cho học sinh.)*\n' +
      '- **c) Sai:** Tia UV làm hai base thymine trên cùng một mạch liên kết nhau (dimer thymine) có thể gây thay thế/mất/thêm cặp nu; chất độc da cam/dioxin gây đột biến gene và đột biến NST phức tạp, không phân tách cứng như phát biểu c.\n' +
      '- **d) Đúng:** 5-BU bắt cặp với A rồi bắt cặp với G dẫn đến thay thế cặp $A-T$ thành $G-C$.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần II, Câu 2 (tr. 12)',
    reviewStatus: 'approved',
    reviewNote:
      'Đã xử lý lỗi trình bày an toàn: gỡ ký tự "S" (lộ đáp án Sai) in sót ở cuối ý b trên PDF gốc tr. 12; nội dung sinh học và đáp án (Đ-S-S-Đ) đã kiểm định đầy đủ.',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (3 câu)
  {
    id: 'SH12-B04-P3-01',
    lesson: 'sinh-bai-4',
    questionType: 'short_answer',
    questionText:
      'Hóa chất 5-BU thường gây đột biến gene dạng thay thế cặp A-T bằng cặp G-C. Đột biến gene được phát sinh qua cơ chế tái bản DNA. Để xuất hiện dạng đột biến trên, gene phải trải qua mấy lần nhân đôi?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'lần nhân đôi',
      tolerance: 0,
      expectedNumber: 3,
      displayAnswer: '3',
    },
    correctAnswer: '3',
    explanation:
      'Sơ đồ cơ chế gây đột biến của 5-BU qua các lần nhân đôi DNA:\n' +
      '- Lần 1: $A-T \\longrightarrow A-\\text{5BU}$ (tiền đột biến).\n' +
      '- Lần 2: $A-\\text{5BU} \\longrightarrow G-\\text{5BU}$ (tiền đột biến).\n' +
      '- Lần 3: $G-\\text{5BU} \\longrightarrow G-C$ (**gene đột biến** xuất hiện).\n' +
      '→ Cần tối thiểu **3** lần nhân đôi.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần III, Câu 1 (tr. 12)',
  },
  {
    id: 'SH12-B04-P3-02',
    lesson: 'sinh-bai-4',
    questionType: 'short_answer',
    questionText:
      'Cho các dạng biến đổi cặp nucleotide: (1) G-C → A-T, (2) A-T → G-C, (3) A-T → T-A, (4) G-C → C-G. Tác nhân hóa học 5-Bromouracil (5-BU) thường gây ra dạng biến đổi có số thứ tự là bao nhiêu?',
    shortAnswerConfig: {
      mode: 'calculation',
      tolerance: 0,
      expectedNumber: 2,
      displayAnswer: '2',
    },
    correctAnswer: '2',
    explanation:
      'Hóa chất 5-BU thường gây đột biến thay thế cặp **A–T bằng cặp G–C**, tương ứng với số thứ tự **(2)**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần III, Câu 2 (tr. 12)',
  },
  {
    id: 'SH12-B04-P3-03',
    lesson: 'sinh-bai-4',
    questionType: 'short_answer',
    questionText:
      'Cho 1 đoạn gene cấu trúc như dưới đây. Nếu đột biến mất 3 cặp nucleotide ở vị trí 11, 14, 16 thì chuỗi polypeptide tạo thành từ gene này có bao nhiêu số amino acid?',
    passage:
      "Mạch mã gốc:   3' TAC TTT CCG ACC TGC TCG TAT.... 5'\nMạch bổ sung:  5' ATG AAA GGC TGG ACG AGC ATA... 3'\n(Đánh số từ đầu 3' của mạch mã gốc: vị trí 11 là C, vị trí 14 là G, vị trí 16 là T)",
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'amino acid',
      tolerance: 0,
      expectedNumber: 2,
      displayAnswer: '2 (hoàn chỉnh) / 3 (tính cả aa mở đầu)',
    },
    correctAnswer: '2',
    explanation:
      "- Đánh số mạch mã gốc: `1:T 2:A 3:C | 4:T 5:T 6:T | 7:C 8:C 9:G | 10:A 11:C 12:C | 13:T 14:G 15:C | 16:T 17:C 18:G | 19:T 20:A 21:T...`\n" +
      "- Xóa các vị trí **11 (C)**, **14 (G)**, **16 (T)** → mạch mã gốc còn lại:\n" +
      "  $$3'\\text{-TAC TTT CCG ACT CCG TAT...-}5'$$\n" +
      "- Phiên mã tạo mRNA:\n" +
      "  $$5'\\text{-AUG AAA GGC UGA GGC AUA...-}3'$$\n" +
      '- Bộ ba thứ 4 (`UGA`) là **bộ ba kết thúc** → dịch mã dừng lại ngay sau bộ ba thứ 3 (`GGC`).\n' +
      '- Do đó: chuỗi polypeptide **hoàn chỉnh** (không tính aa mở đầu Met) có **2 amino acid** (`Lys – Gly`); nếu tính cả aa mở đầu thì chuỗi mới tổng hợp có **3 amino acid** (`Met – Lys – Gly`). Vì đề không nêu rõ "hoàn chỉnh" hay "tính cả mở đầu", câu hỏi được đánh dấu `needs_review` để giáo viên xác nhận đáp án 2 hay 3.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 4, Phần III, Câu 3 (tr. 12)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Đề hỏi "chuỗi polypeptide tạo thành ... có bao nhiêu số amino acid" nhưng không ghi rõ có tính amino acid mở đầu (Met) hay không. Xuất hiện mã kết thúc UGA ở bộ ba thứ 4 → 2 aa (hoàn chỉnh) hoặc 3 aa (tính cả mở đầu). Đề nghị giáo viên xác nhận chốt 2 hay 3.',
  },
];
