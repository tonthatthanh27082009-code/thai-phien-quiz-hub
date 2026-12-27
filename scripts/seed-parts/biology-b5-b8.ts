import type { BiologySeedQuestionInput } from './biology-b1-b4.js';

const SYS_NOTE =
  ' *(Đáp án và lời giải do hệ thống tự giải và kiểm tra chéo, chưa phải đáp án chính thức của nhà trường.)*';

export const BIOLOGY_B5_B8_QUESTIONS: BiologySeedQuestionInput[] = [
  // ==================== BÀI 5. CÔNG NGHỆ GENE ====================
  // Phần I: Trắc nghiệm nhiều lựa chọn (10 câu)
  {
    id: 'SH12-B05-P1-01',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText: 'Công nghệ DNA tái tổ hợp là',
    options: {
      A: 'gồm công nghệ DNA tái tổ hợp và công nghệ tạo sinh vật biến đổi gene.',
      B: 'quy trình kĩ thuật sử dụng công nghệ DNA tái tổ hợp để thay đổi kiểu gene và kiểu hình của sinh vật.',
      C: 'quy trình kĩ thuật tạo ra phân tử DNA từ hai nguồn khác nhau (thường từ 2 loài) rồi chuyển vào tế bào nhận.',
      D: 'tạo ra đoạn DNA có khả năng làm vector có khả năng tái bản cũng như đảm bảo cho gene biểu hiện.',
    },
    correctAnswer: 'C',
    explanation:
      'Theo SGK Sinh học 12 (KNTT), **công nghệ DNA tái tổ hợp** là quy trình kĩ thuật dựa trên nguyên lí tái tổ hợp DNA và biểu hiện gene, tạo ra phân tử DNA từ hai nguồn khác nhau (thường từ 2 loài) rồi chuyển vào tế bào nhận để biểu hiện sản phẩm mong muốn.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 1 (tr. 13)',
  },
  {
    id: 'SH12-B05-P1-02',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText:
      'Trong kĩ thuật tạo DNA tái tổ hợp, enzyme được sử dụng để gắn gene cần chuyển với thể truyền là',
    options: {
      A: 'restrictase.',
      B: 'DNA polymerase.',
      C: 'RNA polymerase.',
      D: 'ligase.',
    },
    correctAnswer: 'D',
    explanation:
      'Enzyme **DNA ligase** hình thành liên kết phosphodiester nối đoạn gene cần chuyển với thể truyền (vector) đã mở vòng để tạo DNA tái tổ hợp.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 2 (tr. 13)',
  },
  {
    id: 'SH12-B05-P1-03',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText:
      'Trong kĩ thuật tạo DNA tái tổ hợp, enzyme được sử dụng để cắt gene cần chuyển là',
    options: {
      A: 'restrictase.',
      B: 'DNA polymerase.',
      C: 'RNA polymerase.',
      D: 'ligase.',
    },
    correctAnswer: 'A',
    explanation:
      'Enzyme cắt giới hạn (**restrictase**) nhận biết các trình tự nucleotide đặc hiệu và cắt DNA ở cả thể truyền và tế bào cho để tạo ra các đầu dính bổ sung.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 3 (tr. 13)',
  },
  {
    id: 'SH12-B05-P1-04',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText: 'Sinh vật biến đổi gene (GMO) là sinh vật',
    options: {
      A: 'có hệ gene đã được làm biến đổi theo ý muốn của con người nhờ công nghệ gene.',
      B: 'chỉ gồm những sinh vật được tiếp nhận gene từ loài khác chuyển sang.',
      C: 'sinh ra do quá trình đột biến tự nhiên trong quần thể hoang dại.',
      D: 'được lai giữa hai dòng thuần chủng khác xa nhau về mặt phân loại.',
    },
    correctAnswer: 'A',
    explanation:
      '**Sinh vật biến đổi gene (GMO)** là sinh vật có hệ gene đã được làm biến đổi (thêm gene mới, làm biến đổi một gene có sẵn hoặc loại bỏ/làm bất hoạt một gene nào đó) theo ý muốn của con người bằng công nghệ gene.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 4 (tr. 13–14)',
  },
  {
    id: 'SH12-B05-P1-05',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText:
      'Trong kĩ thuật tạo DNA tái tổ hợp, thể truyền (vector) thường được sử dụng phổ biến là',
    options: {
      A: 'plasmid hoặc bacteriophage.',
      B: 'ribosome hoặc lục lạp',
      C: 'màng sinh chất của vi khuẩn',
      D: 'ti thể của tế bào nấm men.',
    },
    correctAnswer: 'A',
    explanation:
      'Hai loại thể truyền (vector) phổ biến nhất trong kĩ thuật tạo DNA tái tổ hợp là **plasmid** (DNA vòng nhỏ ở vi khuẩn) và **bacteriophage** (virus kí sinh vi khuẩn) hoặc NST nhân tạo.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 5 (tr. 14)',
  },
  {
    id: 'SH12-B05-P1-06',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText:
      'Sơ đồ dưới đây mô tả nguyên lí tạo thực vật mang gene kháng vi khuẩn gây bệnh. Chú thích số 3 của sơ đồ là gì?',
    media: [
      {
        url: '/images/biology/bio-b5-p1-c6.png',
        alt: 'Sơ đồ nguyên lí tạo thực vật biến đổi gene mang gene kháng vi khuẩn gây bệnh',
        caption: 'Các bước tạo thực vật chuyển gene (chú thích 1–5, tr. 14).',
      },
    ],
    options: {
      A: 'DNA tái tổ hợp.',
      B: 'DNA dùng làm vector.',
      C: 'Tế bào nhận.',
      D: 'Tế bào có gene cần chuyển.',
    },
    correctAnswer: 'A',
    explanation:
      'Đọc chú thích trên sơ đồ: (1) Plasmid dùng làm vector tách từ vi khuẩn; (2) Đoạn gene cần chuyển (màu đỏ); **(3) DNA tái tổ hợp** (plasmid đã gắn đoạn gene cần chuyển); (4) Tế bào thực vật nhận DNA tái tổ hợp; (5) Nuôi cấy mô tái sinh thành cây chuyển gene.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 6 (tr. 14)',
  },
  {
    id: 'SH12-B05-P1-07',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText:
      'Trong công nghệ gene, ứng dụng nào sau đây được cho là vi phạm vấn đề đạo đức sinh học?',
    options: {
      A: 'Cừu chuyển gene có gene quy định protein antithrombin của người.',
      B: 'Sử dụng công nghệ DNA tái tổ hợp để chỉnh sửa hệ gene của người.',
      C: 'Cây trồng có gene kháng thuốc diệt cỏ, kháng côn trùng có thể lai với cây hoang dại, tạo nên các cây “siêu cỏ dại”.',
      D: 'Các loài vi khuẩn biến đổi gene giúp cây trồng tăng cường hấp thụ nitrogen, ức chế các vi khuẩn và nấm gây bệnh cho cây.',
    },
    correctAnswer: 'B',
    explanation:
      'Theo SGK KNTT Sinh học 12 Bài 5, việc **sử dụng công nghệ DNA tái tổ hợp để chỉnh sửa hệ gene (đặc biệt dòng mầm/phôi) của người** bị cấm ở nhiều quốc gia vì vi phạm nghiêm trọng vấn đề đạo đức sinh học. (C là rủi ro sinh thái, không phải câu hỏi về vi phạm đạo đức trực tiếp lên người).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 7 (tr. 14)',
  },
  {
    id: 'SH12-B05-P1-08',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText:
      'Trong plasmid dùng làm vector chuyển gene, gene đánh dấu (marker gene) có vai trò',
    options: {
      A: 'giúp nhận biết và phân lập các tế bào đã nhận được DNA tái tổ hợp.',
      B: 'tăng tốc độ phiên mã của gene cần chuyển lên nhiều lần.',
      C: 'bảo vệ phân tử DNA tái tổ hợp không bị phân huỷ bởi enzyme của tế bào nhận.',
      D: 'kích thích tế bào nhận phân chia nhanh hơn.',
    },
    correctAnswer: 'A',
    explanation:
      '**Gene đánh dấu (marker gene)** – thường là gene kháng kháng sinh hoặc phát huỳnh quang – giúp các nhà khoa học dễ dàng **nhận biết và phân lập (sàng lọc)** những tế bào chủ đã tiếp nhận thành công DNA tái tổ hợp.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 8 (tr. 14)',
  },
  {
    id: 'SH12-B05-P1-09',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText: 'Một trong những thành tựu nổi bật của công nghệ gene trong y dược là',
    options: {
      A: 'sản xuất insulin trị bệnh tiểu đường nhờ vi khuẩn E. coli mang gene người.',
      B: 'tạo giống cừu Dolly bằng kĩ thuật nhân bản vô tính.',
      C: 'tạo ra chủng nấm men chuyển hoá tinh bột thành cồn với năng suất cao.',
      D: 'chữa khỏi hoàn toàn hội chứng Down bằng thuốc kháng sinh.',
    },
    correctAnswer: 'A',
    explanation:
      'Chuyển gene mã hóa insulin người vào vi khuẩn *E. coli* để sản xuất **insulin tái tổ hợp** điều trị tiểu đường là thành tựu điển hình của công nghệ DNA tái tổ hợp trong y dược. (B thuộc công nghệ tế bào động vật; D sai vì Down là đột biến NST).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 9 (tr. 15)',
  },
  {
    id: 'SH12-B05-P1-10',
    lesson: 'sinh-bai-5',
    questionType: 'mcq',
    questionText:
      'Có bao nhiêu nhận định đúng về việc cần phải kiểm tra an toàn sinh học đối với thực phẩm biến đổi gene?',
    passage:
      '1. Để đảm bảo sức khỏe con người.\n2. Để bảo vệ môi trường.\n3. Để đảm bảo tính đa dạng sinh học.\n4. Để tạo ra các giống cây trồng mới.',
    options: {
      A: '1',
      B: '2',
      C: '3',
      D: '4',
    },
    correctAnswer: 'C',
    explanation:
      'Việc kiểm định an toàn sinh học đối với thực phẩm biến đổi gene nhằm: **(1) đảm bảo sức khỏe con người** (tránh dị ứng, độc tính), **(2) bảo vệ môi trường** và **(3) bảo vệ đa dạng sinh học**. Ý (4) là mục tiêu của chọn tạo giống, không phải mục đích của kiểm tra an toàn sinh học → có **3** nhận định đúng (chọn **C**).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần I, Câu 10 (tr. 15)',
  },

  // Phần II: Trắc nghiệm đúng sai (2 câu)
  {
    id: 'SH12-B05-P2-01',
    lesson: 'sinh-bai-5',
    questionType: 'true_false',
    questionText:
      'Mỗi nhận định sau là đúng hay sai khi nói về thành tựu của công nghệ DNA tái tổ hợp?',
    statements: {
      a: 'Sử dụng công nghệ DNA tái tổ hợp để chỉnh sửa hệ gene người không vi phạm đạo đức sinh học.',
      b: 'Tạo giống cà chua kháng virus.',
      c: 'Tạo giống cừu tổng hợp được huyết thanh người là vi phạm đạo đức đức sinh học.',
      d: 'Sản xuất vaccine phòng bệnh viêm gan B nhờ chuyển gen HbsAg (mã hóa protein vỏ virus) vào nấm men.',
    },
    correctAnswer: { a: false, b: true, c: false, d: true },
    explanation:
      '- **a) Sai:** Chỉnh sửa hệ gene người vi phạm quy chuẩn đạo đức sinh học và bị cấm ở nhiều quốc gia.\n' +
      '- **b) Đúng:** Tạo giống cà chua kháng virus là thành tựu thực tiễn của công nghệ DNA tái tổ hợp ở thực vật.\n' +
      '- **c) Sai:** Tạo cừu chuyển gene tổng hợp protein/huyết thanh người (như antithrombin) dùng trong y học là thành tựu hợp pháp phục vụ chữa bệnh, không bị xếp vào vi phạm đạo đức sinh học như chỉnh sửa hệ gene người.\n' +
      '- **d) Đúng:** Vaccine viêm gan B tái tổ hợp được sản xuất bằng cách chuyển gene mã hóa kháng nguyên bề mặt HBsAg vào tế bào nấm men.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần II, Câu 1 (tr. 15)',
  },
  {
    id: 'SH12-B05-P2-02',
    lesson: 'sinh-bai-5',
    questionType: 'true_false',
    questionText:
      'Mỗi nhận định sau đúng hay sai về lợi ích và nguy cơ/rủi ro của sinh vật biến đổi gene và sản phẩm biến đổi gene?',
    statements: {
      a: 'Cung cấp các hoạt chất, vaccine dùng trong y học, dược học.',
      b: 'Sinh vật biến đổi gene có nguy cơ phát tán gene không mong muốn.',
      c: 'Tăng khả năng làm sạch môi trường của sinh vật.',
      d: 'Sử dụng công nghệ DNA tái tổ hợp để chỉnh sửa hệ gene của người không vi phạm đạo đức và được phát triển ở nhiều quốc gia.',
    },
    correctAnswer: { a: true, b: true, c: true, d: false },
    explanation:
      '- **a) Đúng:** Ví dụ sản xuất insulin, hormone sinh trưởng, vaccine viêm gan B.\n' +
      '- **b) Đúng:** Cây trồng GMO có thể lai với loài hoang dại phát tán gene kháng thuốc diệt cỏ/kháng sâu bệnh ngoài kiểm soát.\n' +
      '- **c) Đúng:** Vi khuẩn biến đổi gene được dùng xử lý dầu tràn, kim loại nặng và chất thải hữu cơ.\n' +
      '- **d) Sai:** Chỉnh sửa hệ gene người vi phạm đạo đức sinh học và bị cấm/kiểm soát nghiêm ngặt trên toàn thế giới.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần II, Câu 2 (tr. 15)',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (3 câu)
  {
    id: 'SH12-B05-P3-01',
    lesson: 'sinh-bai-5',
    questionType: 'short_answer',
    questionText:
      'Cho các loại enzyme sau: (1) Rectrictase; (2) Ligase; (3) Amylase; (4) Permase. Trong các loại enzyme trên, có bao nhiêu loại enzyme được sử dụng trong công nghệ DNA tái tổ hợp?',
    shortAnswerConfig: {
      mode: 'select_count',
      promptLabel: 'Chọn các enzyme ĐƯỢC sử dụng trong công nghệ DNA tái tổ hợp:',
      resultFormat: 'count',
      items: [
        { id: '1', label: '(1) Rectrictase (Restrictase)', isCorrect: true, explanation: 'Đúng: dùng để cắt DNA thể truyền và cắt tách gene cần chuyển.' },
        { id: '2', label: '(2) Ligase', isCorrect: true, explanation: 'Đúng: dùng để nối gene cần chuyển vào thể truyền tạo DNA tái tổ hợp.' },
        { id: '3', label: '(3) Amylase', isCorrect: false, explanation: 'Sai: là enzyme tiêu hóa tinh bột.' },
        { id: '4', label: '(4) Permase (Permease)', isCorrect: false, explanation: 'Sai: là enzyme vận chuyển lactose qua màng tế bào vi khuẩn.' },
      ],
    },
    correctAnswer: ['1', '2'],
    explanation:
      'Có **2** loại enzyme được sử dụng trong công nghệ DNA tái tổ hợp là **(1) Restrictase** *(đề gốc viết "Rectrictase")* và **(2) Ligase**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần III, Câu 1 (tr. 15)',
  },
  {
    id: 'SH12-B05-P3-02',
    lesson: 'sinh-bai-5',
    questionType: 'short_answer',
    questionText:
      'Hình bên mô tả một số giai đoạn trong công nghệ DNA tái tổ hợp. Trong các giai đoạn trên, có bao nhiêu giai đoạn cần sử dụng enzyme restrictase?',
    media: [
      {
        url: '/images/biology/bio-b5-p3-c2.png',
        alt: 'Sơ đồ 4 giai đoạn tạo DNA tái tổ hợp và chuyển vào tế bào chủ',
        caption: 'Bốn giai đoạn (1), (2), (3), (4) trong quy trình công nghệ DNA tái tổ hợp (tr. 15).',
      },
    ],
    shortAnswerConfig: {
      mode: 'select_count',
      promptLabel: 'Chọn các giai đoạn CẦN sử dụng enzyme restrictase trên hình:',
      resultFormat: 'count',
      items: [
        { id: '1', label: 'Giai đoạn (1): Tách và cắt mở vòng plasmid từ tế bào vi khuẩn', isCorrect: true, explanation: 'Cần enzyme restrictase để cắt mở vòng plasmid tạo đầu dính.' },
        { id: '2', label: 'Giai đoạn (2): Tách và cắt lấy gen cần chuyển từ tế bào người', isCorrect: true, explanation: 'Cần cùng loại enzyme restrictase để cắt tách gen cần chuyển có đầu dính tương khớp.' },
        { id: '3', label: 'Giai đoạn (3): Gắn gen cần chuyển vào plasmid tạo plasmid tái tổ hợp', isCorrect: false, explanation: 'Sử dụng enzyme DNA ligase để nối, không dùng restrictase.' },
        { id: '4', label: 'Giai đoạn (4): Chuyển plasmid tái tổ hợp vào tế bào chủ', isCorrect: false, explanation: 'Dùng phương pháp biến nạp (CaCl2, xung điện...), không dùng restrictase.' },
      ],
    },
    correctAnswer: ['1', '2'],
    explanation:
      'Có **2** giai đoạn cần sử dụng cùng một loại enzyme cắt giới hạn restrictase là **giai đoạn (1)** (cắt mở vòng plasmid) và **giai đoạn (2)** (cắt tách gene cần chuyển).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần III, Câu 2 (tr. 15)',
  },
  {
    id: 'SH12-B05-P3-03',
    lesson: 'sinh-bai-5',
    questionType: 'short_answer',
    questionText:
      'Khi phân tích và đánh giá các luận điểm về sản xuất và sử dụng sản phẩm biến đổi gene, có bao nhiêu nhận định đúng trong số các nhận định sau?',
    shortAnswerConfig: {
      mode: 'select_count',
      promptLabel: 'Chọn tất cả các nhận định ĐÚNG về sản phẩm biến đổi gene:',
      resultFormat: 'count',
      items: [
        {
          id: '1',
          label: '(1) Công nghệ biến đổi gene giúp tạo ra các giống cây trồng kháng sâu bệnh mạnh mẽ, từ đó làm giảm đáng kể lượng thuốc bảo vệ thực vật phun ra môi trường.',
          isCorrect: true,
          explanation: 'Đúng: ví dụ ngô/bông Bt kháng sâu giúp giảm phun thuốc trừ sâu hóa học.',
        },
        {
          id: '2',
          label: '(2) Việc sử dụng thực phẩm biến đổi gene luôn được chứng minh là hoàn toàn vô hại đối với sức khỏe con người trong mọi trường hợp và không cần phải kiểm định dài hạn.',
          isCorrect: false,
          explanation: 'Sai: thực phẩm GMO luôn cần kiểm định an toàn sinh học nghiêm ngặt và theo dõi tác động lâu dài.',
        },
        {
          id: '3',
          label: '(3) Một trong những rủi ro sinh thái lớn của cây trồng biến đổi gene là khả năng phát tán phấn hoa mang gene lạ sang các loài cây họ hàng gần ngoài tự nhiên, làm mất đa dạng sinh học.',
          isCorrect: true,
          explanation: 'Đúng: đây là rủi ro phát tán gene ngoài ý muốn ở cây trồng biến đổi gene.',
        },
        {
          id: '4',
          label: '(4) Các sản phẩm biến đổi gene chỉ mang lại lợi ích kinh tế cho các nước phát triển mà không có bất kỳ đóng góp nào trong việc giải quyết vấn đề an ninh lương thực ở các quốc gia đang phát triển.',
          isCorrect: false,
          explanation: 'Sai: nhiều giống cây trồng GMO (như lúa gạo vàng giàu tiền vitamin A, giống chịu hạn/mặn) góp phần giải quyết an ninh lương thực và dinh dưỡng ở các nước đang phát triển.',
        },
      ],
    },
    correctAnswer: ['1', '3'],
    explanation:
      'Có **2** nhận định đúng là **(1)** và **(3)**. *(Lưu ý: Đề cương gốc trang 16 in sót dòng "A. 2" ngay bên dưới câu hỏi.)*' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 5, Phần III, Câu 3 (tr. 16)',
    reviewStatus: 'approved',
    reviewNote:
      'Đã xử lý lỗi trình bày an toàn: loại bỏ dòng "A. 2" in sót ở trang 16 PDF gốc khỏi đề hiển thị; nội dung và đáp án (2 nhận định đúng: 1 và 3) đã xác minh độc lập.',
  },

  // ==================== BÀI 6. THỰC HÀNH: TÁCH CHIẾT DNA ====================
  {
    id: 'SH12-B06-P1-01',
    lesson: 'sinh-bai-6',
    questionType: 'mcq',
    questionText:
      'Trong quy trình tách chiết DNA, sau khi cho ethanol vào, phần nổi phía trên được hút ra chứa',
    options: {
      A: 'Màng tế bào.',
      B: 'Nhân trế bào.',
      C: 'Protein.',
      D: 'DNA.',
    },
    correctAnswer: 'D',
    explanation:
      'DNA không tan trong ethanol lạnh nên kết tủa thành các sợi trắng đục nổi lên ở lớp ranh giới/phần cồn phía trên và được dùng que/ống hút lấy ra. *(Giữ nguyên chữ "Nhân trế bào" ở phương án B theo đề cương gốc.)*' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 6, Phần I, Câu 1 (tr. 16)',
  },
  {
    id: 'SH12-B06-P1-02',
    lesson: 'sinh-bai-6',
    questionType: 'mcq',
    questionText: 'Trong thí nghiệm tách chiết DNA, nước ép dứa tươi có vai trò:',
    options: {
      A: 'Tách DNA ra khỏi dung dịch chiết, làm kết tủa DNA.',
      B: 'Loại bỏ các phân tử protein ra khỏi DNA.',
      C: 'Phân hủy RNA.',
      D: 'Phá vỡ màng tế bào, màng nhân.',
    },
    correctAnswer: 'B',
    explanation:
      'Nước ép dứa tươi chứa **enzyme protease (bromelain)** giúp phân giải các phân tử protein (như histone) bám quanh DNA, làm sạch DNA.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 6, Phần I, Câu 2 (tr. 16)',
  },
  {
    id: 'SH12-B06-P1-03',
    lesson: 'sinh-bai-6',
    questionType: 'mcq',
    questionText:
      'Trong bài thực hành tách chiết DNA từ mô động vật (gan gà) hoặc thực vật, chất rửa bát pha loãng có vai trò chính là',
    options: {
      A: 'kết tủa phân tử DNA thành dạng sợi màu trắng.',
      B: 'hòa tan lớp lipid của màng tế bào và màng nhân để giải phóng DNA.',
      C: 'phân hủy các phân tử protein histone liên kết với DNA.',
      D: 'ức chế hoạt tính của enzyme DNA polymerase.',
    },
    correctAnswer: 'B',
    explanation:
      'Chất tẩy rửa (nước rửa bát pha loãng) có tác dụng **hòa tan lớp phospholipid kép của màng sinh chất và màng nhân**, giải phóng DNA ra dịch chiết.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 6, Phần I, Câu 3 (tr. 16)',
  },
  {
    id: 'SH12-B06-P1-04',
    lesson: 'sinh-bai-6',
    questionType: 'mcq',
    questionText:
      'Hóa chất nào sau đây được sử dụng ở bước cuối cùng để làm kết tủa DNA ra khỏi dịch chiết tế bào dưới dạng khối sợi màu trắng đục?',
    options: {
      A: 'Dung dịch NaCl đậm đặc.',
      B: 'Cồn ethanol lạnh (-20°C).',
      C: 'Dung dịch nước rửa bát pha loãng.',
      D: 'Nước ép dứa tươi chứa protease.',
    },
    correctAnswer: 'B',
    explanation:
      '**Cồn ethanol lạnh ($-20^\\circ\\text{C}$)** được rót nhẹ vào dịch chiết ở bước cuối để làm **kết tủa DNA** thành đám sợi màu trắng đục dễ quan sát và thu nhận.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 6, Phần I, Câu 4 (tr. 16)',
  },
  {
    id: 'SH12-B06-P1-05',
    lesson: 'sinh-bai-6',
    questionType: 'mcq',
    questionText:
      'Trong quy trình tách chiết DNA, bổ sung nước ép dứa tươi vào dịch chiết nhằm mục đích chính là',
    options: {
      A: 'cung cấp enzyme protease để phân hủy protein histone giúp làm sạch DNA.',
      B: 'tăng độ pH của môi trường giúp DNA co xoắn cực đại.',
      C: 'hòa tan cồn ethanol nhanh hơn.',
      D: 'nhận biết sự có mặt của mRNA trưởng thành.',
    },
    correctAnswer: 'A',
    explanation:
      'Nước ép dứa tươi giàu enzyme phân giải protein (**protease/bromelain**), giúp cắt bỏ protein histone và các protein tạp khác liên kết với DNA.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 6, Phần I, Câu 5 (tr. 16)',
  },

  // ==================== BÀI 7. CẤU TRÚC VÀ CHỨC NĂNG NHIỄM SẮC THỂ ====================
  // Phần I: Trắc nghiệm nhiều lựa chọn (9 câu)
  {
    id: 'SH12-B07-P1-01',
    lesson: 'sinh-bai-7',
    questionType: 'mcq',
    questionText: 'Cho các phát biểu sau, phát biểu nào không đúng về nhiễm sắc thể?',
    options: {
      A: 'NST là một cấu trúc trong nhân tế bào, dễ bị nhuộm màu bởi một số loại thuốc nhuộm đặc hiệu với DNA.',
      B: 'NST là cấu trúc nằm trong nhân tế bào sinh vật nhân thực, bắt màu với thuốc nhuộm kiềm tính.',
      C: 'NST là cấu trúc mang gene nằm trong chất tế bào, dễ bắt màu bởi một số thuốc nhuộm kiềm tính nên có thể quan sát khi tế bào đang phân chia.',
      D: 'NST là cấu trúc mang gene nằm trong nhân tế bào, dễ bắt màu bởi một số thuốc nhuộm kiềm tính nên có thể quan sát khi tế bào đang phân chia.',
    },
    correctAnswer: 'C',
    explanation:
      'Ở sinh vật nhân thực, nhiễm sắc thể là cấu trúc mang gene nằm **trong nhân tế bào**, không phải "trong chất tế bào" → **C không đúng**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần I, Câu 1 (tr. 17)',
  },
  {
    id: 'SH12-B07-P1-02',
    lesson: 'sinh-bai-7',
    questionType: 'mcq',
    questionText:
      'Dưới kính hiển vi quang học, có thể quan sát hình thái và kích thước của NST rõ nhất vào quá trình phân bào ở:',
    options: {
      A: 'kì trung gian.',
      B: 'kì đầu',
      C: 'kì giữa',
      D: 'kì sau',
    },
    correctAnswer: 'C',
    explanation:
      'Vào **kì giữa** của quá trình phân bào, các NST kép co xoắn cực đại và xếp thành hàng trên mặt phẳng xích đạo nên có hình thái và kích thước đặc trưng rõ nhất dưới kính hiển vi quang học.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần I, Câu 2 (tr. 17)',
  },
  {
    id: 'SH12-B07-P1-03',
    lesson: 'sinh-bai-7',
    questionType: 'mcq',
    questionText: 'Ở sinh vật nhân thực, mỗi NST được cấu tạo gồm',
    options: {
      A: 'một phân tử DNA mạch kép liên kết với nhiều loại protein khác nhau.',
      B: 'một phân tử DNA mạch kép liên kết với protein histone.',
      C: 'một phân tử DNA mạch đơn liên kết với nhiều loại protein khác nhau.',
      D: 'một phân tử DNA mạch đơn liên kết với protein histone.',
    },
    correctAnswer: 'B',
    explanation:
      'Theo SGK KNTT Sinh học 12 Bài 7, mỗi nhiễm sắc thể ở sinh vật nhân thực được cấu tạo từ **một phân tử DNA mạch kép liên kết với protein histone** (cùng một lượng nhỏ protein phi histone tham gia đóng xoắn/điều hòa; đáp án chuẩn theo câu chữ SGK là **B**).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần I, Câu 3 (tr. 17)',
  },
  {
    id: 'SH12-B07-P1-04',
    lesson: 'sinh-bai-7',
    questionType: 'mcq',
    questionText: 'Đơn vị cấu trúc của NST là',
    options: {
      A: 'nucleotide.',
      B: 'amino acid.',
      C: 'protein histone.',
      D: 'nucleosome.',
    },
    correctAnswer: 'D',
    explanation:
      'Đơn vị cấu trúc cơ bản của nhiễm sắc thể ở sinh vật nhân thực là **nucleosome** (gồm lõi 8 phân tử histone được quấn quanh bởi một đoạn DNA dài khoảng 146–147 cặp nucleotide).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần I, Câu 4 (tr. 17)',
  },
  {
    id: 'SH12-B07-P1-05',
    lesson: 'sinh-bai-7',
    questionType: 'mcq',
    questionText: 'Các gene nằm kế tiếp nhau dọc theo chiều dài NST và vị trí của gene trên NST được gọi là:',
    options: {
      A: 'allele.',
      B: 'tâm động.',
      C: 'locus.',
      D: 'chromatide.',
    },
    correctAnswer: 'C',
    explanation:
      'Vị trí xác định của mỗi gene trên nhiễm sắc thể được gọi là **locus**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần I, Câu 5 (tr. 17)',
  },
  {
    id: 'SH12-B07-P1-06',
    lesson: 'sinh-bai-7',
    questionType: 'mcq',
    questionText: 'Sự vận động của NST trong nguyên phân, giảm phân và thụ tinh có vai trò:',
    options: {
      A: 'là cơ sở của sự vận động của mRNA được biểu hiện trong các quy luật di truyền, biến dị tổ hợp và biến dị số lượng NST.',
      B: 'là cơ sở của sự vận động của gene được biểu hiện trong các quy luật di truyền, biến dị tổ hợp và biến dị số lượng NST.',
      C: 'là cơ sở của sự vận động của gene được biểu hiện trong các quy luật di truyền, đột biến gene và số lượng NST.',
      D: 'là cơ sở của sự vận động của allele được biểu hiện trong các quy luật di truyền, biến dị tổ hợp và biến dị số lượng NST.',
    },
    correctAnswer: 'B',
    explanation:
      'Vì các gene nằm trên nhiễm sắc thể, sự vận động của NST trong nguyên phân, giảm phân và thụ tinh chính **là cơ sở của sự vận động của gene**, chi phối các quy luật di truyền, biến dị tổ hợp và biến dị số lượng NST (theo đúng nội dung SGK KNTT Bài 7).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần I, Câu 6 (tr. 17)',
  },
  {
    id: 'SH12-B07-P1-07',
    lesson: 'sinh-bai-7',
    questionType: 'mcq',
    questionText: 'Nguyên phân, giảm phân và thụ tinh có vai trò quyết định:',
    options: {
      A: 'trong việc biểu hiện của gene di truyền qua các thể hệ.',
      B: 'phát sinh các đột biến gene và đột biến NST.',
      C: 'sự sắp xếp các gene trên NST và sự biểu hiện thông tin của gene qua các thế hệ tế bào và cơ thể.',
      D: 'quy luật vận động và truyền thông tin di truyền của gene qua các thế hệ tế bào và cá thể.',
    },
    correctAnswer: 'D',
    explanation:
      'Ba cơ chế nguyên phân, giảm phân và thụ tinh quyết định **quy luật vận động và truyền đạt thông tin di truyền của gene qua các thế hệ tế bào và cá thể**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần I, Câu 7 (tr. 17)',
  },
  {
    id: 'SH12-B07-P1-08',
    lesson: 'sinh-bai-7',
    questionType: 'mcq',
    questionText: 'Sự co xoắn tối đa của NST ở kì giữa nguyên phân và giảm phân có ý nghĩa:',
    options: {
      A: 'điều hòa hoạt động gene',
      B: 'tạo thuận lợi cho phân li và tổ hợp NST',
      C: 'giúp tái bản DNA diễn ra bình thường',
      D: 'giúp NST liên kết với thoi phân bào',
    },
    correctAnswer: 'B',
    explanation:
      'NST co xoắn tối đa (ngắn và dày nhất) ở kì giữa giúp chúng xếp gọn, không bị rối đứt, từ đó **tạo thuận lợi cho sự phân li đồng đều và tổ hợp NST** trong phân bào.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần I, Câu 8 (tr. 17)',
  },
  {
    id: 'SH12-B07-P1-09',
    lesson: 'sinh-bai-7',
    questionType: 'mcq',
    questionText: 'Cấu trúc của một nucleosome gồm',
    options: {
      A: 'một đoạn phân tử DNA mạch đơn quấn quanh khối cầu gồm 8 phân tử histone.',
      B: '146 phân tử DNA quấn quanh khối cầu gồm 8 phân tử histone.',
      C: '6 phân tử histone được quấn quanh bởi 1 đoạn DNA dài 146 nucleotide, đường kính 10nm.',
      D: '8 phân tử histone được quấn quanh 1 đoạn DNA dài 146 cặp nucleotide, đường kính 10nm.',
    },
    correctAnswer: 'D',
    explanation:
      'Mỗi **nucleosome** gồm lõi là **8 phân tử protein histone** được quấn quanh khoảng $1\\frac{3}{4}$ vòng bởi một đoạn DNA mạch kép dài khoảng **146 cặp nucleotide** (146–147 bp), tạo đường kính **10 nm**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần I, Câu 9 (tr. 17–18)',
  },

  // Phần II: Trắc nghiệm đúng sai (2 câu)
  {
    id: 'SH12-B07-P2-01',
    lesson: 'sinh-bai-7',
    questionType: 'true_false',
    questionText: 'Khi nói về nhiễm sắc thể, các nhận định sau là Đúng hay Sai?',
    statements: {
      a: 'Chuỗi nucleosome có đường kính 10 nm.',
      b: 'Thông tin di truyền được truyền đạt nguyên vẹn qua các thế hệ tế bào là do sự nhân đôi và phân li đồng đều của các nhiễm sắc thể trong nguyên phân.',
      c: 'Mỗi nhiễm sắc thể gồm đoạn DNA dài 146 cặp nucleotide và 8 phân tử protein histon.',
      d: 'Sự xuất hiện các biến dị tổ hợp ở loài sinh sản hữu tính là nhờ vào sự phân li và tổ hợp tự do của nhiễm sắc thể trong giảm phân và thụ tinh.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      '- **a) Đúng:** Sợi cơ bản (chuỗi nucleosome) có đường kính khoảng **10 nm** (SGK KNTT Bài 7).\n' +
      '- **b) Đúng:** Nhân đôi và phân li đồng đều NST trong nguyên phân giúp duy trì ổn định bộ NST và thông tin di truyền qua các thế hệ tế bào.\n' +
      '- **c) Sai:** Đoạn DNA 146 cặp nucleotide + 8 phân tử histone là cấu tạo của **1 nucleosome**, không phải cả nhiễm sắc thể.\n' +
      '- **d) Đúng:** Sự phân li độc lập, trao đổi chéo của NST trong giảm phân kết hợp thụ tinh ngẫu nhiên tạo ra biến dị tổ hợp.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần II, Câu 1 (tr. 18)',
  },
  {
    id: 'SH12-B07-P2-02',
    lesson: 'sinh-bai-7',
    questionType: 'true_false',
    questionText: 'Quan sát hình bên, cho biết mỗi nhận định sau là đúng hay sai?',
    media: [
      {
        url: '/images/biology/bio-b7-p2-c2.png',
        alt: 'Các mức cấu trúc xoắn của nhiễm sắc thể từ DNA (a) đến NST kì giữa (e)',
        caption: 'Các bậc cấu trúc siêu hiển vi của nhiễm sắc thể (a–e, tr. 18).',
      },
    ],
    statements: {
      a: 'Cấu trúc b là phân tử protein histon.',
      b: 'Cấu trúc b có đường kính là 10 nm.',
      c: 'Cấu trúc e là chromatid, có đường kính 700 nm.',
      d: 'Cấu trúc e được quan sát rõ nhất nhờ co xoắn cực đại ở kì đầu của nguyên phân.',
    },
    correctAnswer: { a: false, b: true, c: false, d: false },
    explanation:
      'Phân tích hình (a–e):\n' +
      '- **a) Sai:** Cấu trúc `b` là **nucleosome** (gồm lõi 8 phân tử histone + đoạn DNA quấn quanh), không chỉ là phân tử protein histone.\n' +
      '- **b) Đúng:** Đường kính của nucleosome `b` là **10 nm**.\n' +
      '- **c) Sai (cần GV xác nhận):** Hình `e` vẽ toàn bộ **NST kép kì giữa** gồm 2 chromatid chị em (tổng đường kính 1400 nm; chỉ riêng 1 chromatid mới có đường kính 700 nm; một số đáp án trường có thể hiểu hộp phóng đại chỉ vào 1 chromatid nên coi c) là Đúng).\n' +
      '- **d) Sai:** NST co xoắn cực đại và quan sát rõ nhất ở **kì giữa**, không phải kì đầu.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần II, Câu 2 (tr. 18)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Ý c) ("Cấu trúc e là chromatid, có đường kính 700 nm"): hình e vẽ cả NST kép (2 chromatid = 1400 nm) nhưng khung phóng đại chỉ vào 1 nhánh chromatid (700 nm). Đề nghị giáo viên xác nhận đáp án ý c) là Sai hay Đúng.',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (2 câu)
  {
    id: 'SH12-B07-P3-01',
    lesson: 'sinh-bai-7',
    questionType: 'short_answer',
    questionText: 'Số phát biểu đúng nói về sự sắp xếp gene trên nhiễm sắc thể là bao nhiêu?',
    shortAnswerConfig: {
      mode: 'select_count',
      promptLabel: 'Chọn các phát biểu ĐÚNG về sự sắp xếp gene trên nhiễm sắc thể:',
      resultFormat: 'count',
      items: [
        {
          id: '1',
          label: '(1) Trên mỗi nhiễm sắc thể, mỗi gene định vị tại một vị trí xác định gọi là locus.',
          isCorrect: true,
          explanation: 'Đúng theo SGK Sinh học 12 Bài 7.',
        },
        {
          id: '2',
          label: '(2) Trên mỗi locus có thể chứa nhiều allele khác nhau của cùng một gene.',
          isCorrect: false,
          explanation: 'Cần lưu ý: trên 1 NST đơn tại 1 locus chỉ chứa 1 allele; trên 1 cặp NST tương đồng chứa tối đa 2 allele; chỉ xét trong cả quần thể thì 1 locus mới có nhiều allele khác nhau.',
        },
        {
          id: '3',
          label: '(3) Các gene phân bố kế tiếp nhau dọc theo chiều dài của nhiễm sắc thể.',
          isCorrect: true,
          explanation: 'Đúng: các gene xếp nối tiếp nhau dọc theo chiều dài phân tử DNA của NST.',
        },
        {
          id: '4',
          label: '(4) Sự phân bố các gene trên NST của cùng bộ NST là giống nhau.',
          isCorrect: false,
          explanation: 'Sai: các NST không tương đồng trong cùng bộ NST mang các nhóm gene khác nhau và mật độ phân bố khác nhau.',
        },
      ],
    },
    correctAnswer: ['1', '3'],
    explanation:
      'Phát biểu **(1)** và **(3)** chắc chắn đúng; **(4)** sai. Riêng phát biểu **(2)** có 2 cách hiểu (xét trên 1 NST thì Sai, nhưng xét ở mức quần thể theo câu chữ một số sách thì Đúng → tổng 2 hoặc 3). Đánh dấu `needs_review` để giáo viên xác nhận.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần III, Câu 1 (tr. 18)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Ý (2) ("Trên mỗi locus có thể chứa nhiều allele khác nhau của cùng một gene") không nêu rõ xét trên một NST (Sai → 2 ý đúng) hay trong quần thể (Đúng → 3 ý đúng). Đề nghị giáo viên xác nhận đáp án 2 hay 3.',
  },
  {
    id: 'SH12-B07-P3-02',
    lesson: 'sinh-bai-7',
    questionType: 'short_answer',
    questionText:
      'Hình ảnh sau đây mô tả cấu trúc siêu hiển vi của NST. Cấu trúc số (1) trên hình có đường kính bao nhiêu nanomet?',
    media: [
      {
        url: '/images/biology/bio-b7-p3-c2.png',
        alt: 'Sơ đồ cấu trúc siêu hiển vi của NST với các chú thích (1), (2), (3), (4) và DNA',
        caption: 'Cấu trúc siêu hiển vi của NST — chú thích (1) khoanh 1 chromatid (tr. 18).',
      },
    ],
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'nm',
      tolerance: 0,
      expectedNumber: 700,
      displayAnswer: '700 nm',
    },
    correctAnswer: '700',
    explanation:
      'Quan sát dấu ngoặc chú thích **(1)** trên hình: vùng bôi xám chỉ bao quanh **1 chromatid** của NST kép kì giữa.\n' +
      '- Đường kính 1 chromatid = **700 nm**.\n' +
      '- (Tham khảo các mức còn lại: DNA = 2 nm; (2) chuỗi nucleosome = 10 nm; (3) sợi nhiễm sắc = 30 nm; (4) vùng xếp cuộn/siêu xoắn = 300 nm).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 7, Phần III, Câu 2 (tr. 18)',
  },

  // ==================== BÀI 8. HỌC THUYẾT DI TRUYỀN MENDEL ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (10 câu)
  {
    id: 'SH12-B08-P1-01',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText:
      'Menđen phát hiện ra các quy luật di truyền khi nghiên cứu đối tượng nào sau đây?',
    options: {
      A: 'Ruồi giấm.',
      B: 'Vi khuẩn E. coli.',
      C: 'Đậu Hà Lan.',
      D: 'Khoai tây.',
    },
    correctAnswer: 'C',
    explanation:
      'Gregor Mendel tiến hành các thí nghiệm lai trên đối tượng **đậu Hà Lan (*Pisum sativum*)** vì loài này tự thụ phấn nghiêm ngặt, thời gian thế hệ ngắn và có nhiều cặp tính trạng tương phản rõ rệt.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 1 (tr. 19)',
  },
  {
    id: 'SH12-B08-P1-02',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText:
      'Các bước trong phương pháp lai và phân tích cơ thể lai của MenDel gồm:\nTrình tự các bước Mendel đã tiến hành nghiên cứu để rút ra được quy luật di truyền là:',
    passage:
      '1. Đưa giả thuyết giải thích kết quả và chứng minh giả thuyết.\n2. Lai các dòng thuần khác nhau về 1 hoặc vài tính trạng rồi phân tích kết quả ở F1, F2, F3.\n3. Tạo các dòng thuần chủng.\n4. Sử dụng toán xác suất để phân tích kết quả lai.',
    options: {
      A: '1, 2, 3, 4',
      B: '2, 3, 4, 1',
      C: '3, 2, 4, 1',
      D: '2, 1, 3, 4',
    },
    correctAnswer: 'C',
    explanation:
      'Trình tự 4 bước trong phương pháp nghiên cứu di truyền của Mendel:\n' +
      '**(3)** Tạo các dòng thuần chủng → **(2)** Lai các dòng thuần và phân tích kết quả $F_1, F_2, F_3$ → **(4)** Dùng toán xác suất phân tích số liệu → **(1)** Đề xuất giả thuyết và làm thí nghiệm (lai phân tích) chứng minh giả thuyết.\n' +
      '→ Chọn **C (3, 2, 4, 1)**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 2 (tr. 19)',
  },
  {
    id: 'SH12-B08-P1-03',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText:
      'Trong các nội dung sau, nội dung nào không thuộc các bước trong phương pháp nghiên cứu của Menđen?',
    options: {
      A: 'Cho các cây đậu Hà Lan giao phấn để tạo dòng thuần chủng về từng tính trạng.',
      B: 'Lai các dòng thuần chủng khác biệt nhau bởi một hoặc nhiều tính trạng rồi phân tích kết quả lai ở đời $F_1, F_2, F_3$.',
      C: 'Sử dụng toán xác suất để phân tích kết quả lai, sau đó đưa ra giả thuyết giải thích kết quả.',
      D: 'Tiến hành thí nghiệm chứng minh cho giả thuyết của mình.',
    },
    correctAnswer: 'A',
    explanation:
      'Để tạo dòng thuần chủng, Mendel cho các cây đậu Hà Lan **tự thụ phấn** qua nhiều thế hệ, KHÔNG phải cho giao phấn → **A không thuộc phương pháp nghiên cứu của Mendel**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 3 (tr. 19)',
  },
  {
    id: 'SH12-B08-P1-04',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText: 'Theo lí thuyết, phép lai nào sau đây tạo ra đời con có tỉ lệ kiểu gene là 1:2:1?',
    options: {
      A: 'Aa × Aa.',
      B: 'AA × aa.',
      C: 'AA × Aa.',
      D: 'Aa × aa.',
    },
    correctAnswer: 'A',
    explanation:
      'Phép lai $Aa \\times Aa \\to 1\\,AA : 2\\,Aa : 1\\,aa$ (tỉ lệ kiểu gene $1:2:1$). Còn $AA \\times aa \\to 100\\%\\,Aa$; $AA \\times Aa \\to 1:1$; $Aa \\times aa \\to 1:1$.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 4 (tr. 19)',
  },
  {
    id: 'SH12-B08-P1-05',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText: 'Có bao nhiêu nhận định không đúng theo quan điểm di truyền của Mendel?',
    passage:
      '(1) Mỗi tính trạng đều do một cặp nhân tố di truyền quy định.\n(2) Trong tế bào, các nhân tố di truyền hòa trộn vào nhau.\n(3) Bố (mẹ) chỉ truyền cho con (qua giao tử) 1 trong 2 thành viên của cặp nhân tố di truyền.\n(4) Trong thụ tinh, các giao tử kết hợp với nhau một cách ngẫu nhiên tạo nên các hợp tử.',
    options: {
      A: '2.',
      B: '4.',
      C: '3.',
      D: '1.',
    },
    correctAnswer: 'D',
    explanation:
      'Theo Mendel, các nhân tố di truyền (allele) tồn tại độc lập và **không hòa trộn vào nhau** trong tế bào. Do đó chỉ có **1** nhận định không đúng là **(2)** → chọn **D (1)**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 5 (tr. 19)',
  },
  {
    id: 'SH12-B08-P1-06',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText:
      'Trong trường hợp mỗi gene quy định một tính trạng và tính trội hoàn toàn so với tính lặn, nếu P thuần chủng khác nhau bởi n cặp tính trạng tương phản. Tỉ lệ phân li kiểu gene của $F_2$ là:',
    options: {
      A: '$(3:1)^n$.',
      B: '$9:3:3:1$.',
      C: '$(1:2:1)^n$.',
      D: '$(1:1)^n$.',
    },
    correctAnswer: 'C',
    explanation:
      'Với 1 cặp gene dị hợp tự thụ phấn ($Aa \\times Aa$), tỉ lệ kiểu gene ở $F_2$ là $1:2:1$. Khi $n$ cặp gene phân li độc lập, tỉ lệ phân li **kiểu gene** ở $F_2$ là **$(1:2:1)^n$** (còn $(3:1)^n$ là tỉ lệ kiểu hình).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 6 (tr. 20)',
  },
  {
    id: 'SH12-B08-P1-07',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText:
      'Ở một loài hoa, tính trạng màu sắc hoa do một cặp gene quy định, allele quy định hoa đỏ trội hoàn toàn so với allele quy định hoa trắng. Cho cây hoa đỏ lai với cây hoa trắng thu được $F_1$ phân ly theo tỷ lệ 1 hoa đỏ : 1 hoa trắng. Cho những cây $F_1$ hoa đỏ giao phấn với nhau, theo lí thuyết $F_2$ có tỉ lệ phân li kiểu hình nào sau đây?',
    options: {
      A: '3 đỏ : 1 trắng.',
      B: '1 đỏ : 1 trắng.',
      C: '100% đỏ.',
      D: '3 trắng : 1 đỏ.',
    },
    correctAnswer: 'A',
    explanation:
      '- Quy ước: $A$ – hoa đỏ, $a$ – hoa trắng.\n' +
      '- $P$: Đỏ ($A\\_$) $\\times$ Trắng ($aa$) $\\to F_1$: 1 đỏ : 1 trắng $\\Rightarrow P: Aa \\times aa$, nên toàn bộ cây $F_1$ hoa đỏ có kiểu gene **$Aa$**.\n' +
      '- Cho các cây $F_1$ hoa đỏ giao phấn: $Aa \\times Aa \\to F_2: 1\\,AA : 2\\,Aa : 1\\,aa$ → tỉ lệ kiểu hình **3 đỏ : 1 trắng** (chọn **A**).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 7 (tr. 20)',
  },
  {
    id: 'SH12-B08-P1-08',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText:
      'Trong trường hợp một gene quy định một tính trạng gene trội là trội hoàn toàn, các gene phân li độc lập, tổ hợp tự do. Phép lai AaBb x aabb cho đời con có sự phân li kiểu hình theo tỉ lệ:',
    options: {
      A: '1:1:1:1',
      B: '3:1',
      C: '9:3:3:1.',
      D: '1:1.',
    },
    correctAnswer: 'A',
    explanation:
      'Tách từng cặp phân li độc lập:\n' +
      '- $Aa \\times aa \\to 1\\,Aa : 1\\,aa$ (kiểu hình $1:1$).\n' +
      '- $Bb \\times bb \\to 1\\,Bb : 1\\,bb$ (kiểu hình $1:1$).\n' +
      '→ Tổ hợp chung: $(1:1) \\times (1:1) = \\mathbf{1:1:1:1}$ (chọn **A**).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 8 (tr. 20)',
  },
  {
    id: 'SH12-B08-P1-09',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText:
      'Phép lai giữa 2 cá thể khác nhau về 3 tính trạng trội, lặn hoàn toàn AaBbDd × AaBbDd sẽ có:',
    options: {
      A: '4 kiểu hình : 9 kiểu gene',
      B: '8 kiểu hình: 12 kiểu gene',
      C: '8 kiểu hình: 27 kiểu gene',
      D: '4 kiểu hình: 12 kiểu gene',
    },
    correctAnswer: 'C',
    explanation:
      'Với mỗi cặp dị hợp ($Aa \\times Aa$) tạo 2 kiểu hình và 3 kiểu gene. Xét 3 cặp phân li độc lập ($AaBbDd \\times AaBbDd$):\n' +
      '- Số loại kiểu hình $= 2^3 = \\mathbf{8}$.\n' +
      '- Số loại kiểu gene $= 3^3 = \\mathbf{27}$.\n' +
      '→ Chọn **C**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 9 (tr. 20)',
  },
  {
    id: 'SH12-B08-P1-10',
    lesson: 'sinh-bai-8',
    questionType: 'mcq',
    questionText:
      'Trong các thí nghiệm của Mendel, khi lai bố mẹ thuần chủng khác nhau về một cặp tính trạng tương phản, ông nhận thấy ở thế hệ $F_2$',
    options: {
      A: 'Có sự phân li theo tỉ lệ 3 trội: 1 lặn.',
      B: 'Có sự phân li theo tỉ lệ 1 trội: 1 lặn.',
      C: 'Đều có kiểu hình khác bố mẹ.',
      D: 'Đều có kiểu hình giống bố mẹ.',
    },
    correctAnswer: 'A',
    explanation:
      'Trong thí nghiệm lai một tính trạng ($P_{tc}: AA \\times aa \\to F_1: 100\\%\\,Aa \\to F_2$), thế hệ $F_2$ phân li kiểu hình xấp xỉ **3 trội : 1 lặn**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần I, Câu 10 (tr. 20)',
  },

  // Phần II: Trắc nghiệm đúng sai (3 câu)
  {
    id: 'SH12-B08-P2-01',
    lesson: 'sinh-bai-8',
    questionType: 'true_false',
    questionText:
      'Hình dưới đây là cơ sở tế bào học của quy luật phân li. Dựa vào thông tin của hình (bên dưới) hãy cho biết các nhận định dưới đây là đúng hay sai?',
    media: [
      {
        url: '/images/biology/bio-b8-p2-c1.png',
        alt: 'Sơ đồ cơ sở tế bào học của quy luật phân li Mendel ở đậu Hà Lan',
        caption: 'Cơ sở tế bào học của quy luật phân li (P_tc → F1 → F2, tr. 20).',
      },
    ],
    statements: {
      a: 'Nhân tố di truyền là gene, với các allele tồn tại trên cặp nhiễm sắc thể tương đồng.',
      b: 'Sự vận động của gene gắn với sự vận động của nhiễm sắc thể trong cơ chế nguyên phân, giảm phân và thụ tinh.',
      c: 'Sự phân li của các nhiễm sắc thể trong giảm phân dẫn tới mỗi giao tử chỉ mang một allele của cặp.',
      d: 'Sự kết hợp ngẫu nhiên hai giao tử trong thụ tinh dẫn tới hình thành tổ hợp cặp allele ở thế hệ con',
    },
    correctAnswer: { a: true, b: true, c: true, d: true },
    explanation:
      'Cả 4 nhận định a), b), c), d) đều mô tả chính xác **cơ sở tế bào học của quy luật phân li** theo hình minh họa và SGK KNTT Sinh học 12 Bài 8.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần II, Câu 1 (tr. 20)',
  },
  {
    id: 'SH12-B08-P2-02',
    lesson: 'sinh-bai-8',
    questionType: 'true_false',
    questionText:
      'Ở đậu Hà Lan, allele quy định hoa đỏ trội hoàn toàn so với allele quy định hoa trắng. Trong thí nghiệm thực hành lai giống, một nhóm học sinh đã lấy tất cả các hạt phấn của 1 cây đậu hoa đỏ thụ phấn cho 1 cây đậu hoa đỏ khác. Theo lí thuyết, mỗi dự đoán sau đây là Đúng hay Sai?',
    statements: {
      a: 'Đời con có thể có 1 loại kiểu gene và 1 loại kiểu hình.',
      b: 'Đời con có thể có 2 loại kiểu gene và 1 loại kiểu hình.',
      c: 'Đời con có thể có 3 loại kiểu gene và 2 loại kiểu hình.',
      d: 'Đời con có thể có 2 loại kiểu gene và 2 loại kiểu hình.',
    },
    correctAnswer: { a: true, b: true, c: true, d: false },
    explanation:
      'Hai cây đậu hoa đỏ ($A\\_ \\times A\\_$ ) có 3 trường hợp phép lai:\n' +
      '- **a) Đúng:** Nếu $AA \\times AA \\to 100\\%\\,AA$ (1 loại KG, 1 loại KH hoa đỏ).\n' +
      '- **b) Đúng:** Nếu $AA \\times Aa \\to 1\\,AA : 1\\,Aa$ (2 loại KG, 1 loại KH hoa đỏ).\n' +
      '- **c) Đúng:** Nếu $Aa \\times Aa \\to 1\\,AA : 2\\,Aa : 1\\,aa$ (3 loại KG, 2 loại KH đỏ & trắng).\n' +
      '- **d) Sai:** Không có phép lai nào giữa hai cây hoa đỏ ($A\\_ \\times A\\_$) tạo ra đúng 2 loại kiểu gene và 2 loại kiểu hình (để có 2 kiểu hình phải có $aa$, buộc cả bố và mẹ đều là $Aa \\Rightarrow$ phải tạo 3 loại KG).' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần II, Câu 2 (tr. 20)',
  },
  {
    id: 'SH12-B08-P2-03',
    lesson: 'sinh-bai-8',
    questionType: 'true_false',
    questionText: 'Khi nói về di truyền học Mendel, các nhận định dưới đây là đúng hay sai?',
    statements: {
      a: 'Để xác định chính xác kiểu gene của cá thể có kiểu hình trội, ta sử dụng phép lai phân tích.',
      b: 'Trong phép lai một tính trạng, để đời sau có kiểu hình xấp xỉ 3 trội: 1 lặn thì điều kiện cần sự phân li và tổ hợp của các cặp allele trong quá trình phát sinh giao tử.',
      c: 'Nguyên nhân Mendel phát hiện ra quy luật phân li độc lập là do trong các phép lai, ông sử dụng dòng thuần chủng khác nhau về nhiều tính trạng.',
      d: 'Nếu cơ thể có kiểu n kiểu gene đồng hợp, m kiểu gene dị hợp thì số kiểu hình tối đa ở đời con là $2^n$.',
    },
    correctAnswer: { a: true, b: false, c: false, d: false },
    explanation:
      '- **a) Đúng:** Lai phân tích (lai với cá thể đồng hợp lặn) giúp kiểm tra cá thể trội là thuần chủng ($AA$) hay dị hợp ($Aa$) trong di truyền Mendel trội hoàn toàn.\n' +
      '- **b) Sai:** Trong phép lai **một tính trạng** ($Aa \\times Aa$), ở quá trình **phát sinh giao tử (giảm phân)** chỉ xảy ra sự **phân li** của cặp allele; sự **tổ hợp** các allele xảy ra trong quá trình **thụ tinh** (không phải trong quá trình phát sinh giao tử). Ngoài ra, để đạt xấp xỉ $3:1$ còn cần trội hoàn toàn, số lượng cá thể lớn và sức sống tương đương.\n' +
      '- **c) Sai:** Sử dụng dòng thuần khác nhau về nhiều tính trạng chỉ là cách bố trí thí nghiệm, **không phải nguyên nhân cốt lõi** (Morgan cũng lai dòng thuần khác nhau 2 cặp tính trạng nhưng thu được liên kết gene). Nguyên nhân cốt lõi giúp Mendel phát hiện quy luật phân li độc lập là các cặp gene quy định các tính trạng ông chọn **nằm trên các cặp NST tương đồng khác nhau**.\n' +
      '- **d) Sai:** Số kiểu hình tối đa ở đời con phụ thuộc vào số cặp gene **dị hợp ($m$)** (tối đa $2^m$ nếu tự thụ phấn với trội hoàn toàn), không phải $2^n$ theo số cặp đồng hợp. *(Lưu ý: Đề gốc diễn đạt thiếu chặt ở ý b, c, d và bị lặp nguyên văn sang Bài 9 Phần III Câu 3 tr. 23; đã thống nhất đáp án Đ–S–S–S và gắn needs_review để giáo viên chốt.)*' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần II, Câu 3 (tr. 20–21)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Kiểm định học thuật sửa đáp án từ Đ-Đ-Đ-S sang Đ-S-S-S (thống nhất với SH12-B09-P3-03 bị copy nguyên văn sang tr. 23): ý b) nhầm "tổ hợp... trong quá trình phát sinh giao tử", ý c) nhầm phương pháp thí nghiệm với nguyên nhân cốt lõi (các gene nằm trên các cặp NST tương đồng khác nhau). Chuyển needs_review để GV xác nhận mức độ chặt khi chấm ý b, c.',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (2 câu)
  {
    id: 'SH12-B08-P3-01',
    lesson: 'sinh-bai-8',
    questionType: 'short_answer',
    questionText:
      'Trong thí nghiệm lai một cặp tính trạng của Mendel, nếu cho tất cả các cây hoa đỏ $F_2$ giao phấn ngẫu nhiên với nhau thì tỉ lệ kiểu hình ở $F_3$ được dự đoán là bao nhiêu? Hãy thể hiện kết quả bằng số thập phân và làm tròn đến 2 chữ số sau dấu phẩy.',
    shortAnswerConfig: {
      mode: 'calculation',
      roundingNote: 'Làm tròn đến 2 chữ số sau dấu phẩy (cần GV bổ sung rõ là tỉ lệ hoa đỏ 0,89 hay hoa trắng 0,11)',
      tolerance: 0.01,
      expectedNumber: 0.89,
      displayAnswer: '0,89 (hoa đỏ) hoặc 0,11 (hoa trắng)',
    },
    correctAnswer: '0,89',
    explanation:
      '- Ở $F_2$, các cây hoa đỏ gồm: $\\dfrac{1}{3}AA : \\dfrac{2}{3}Aa$.\n' +
      '- Tần số giao tử tạo ra: $A = \\dfrac{1}{3} + \\dfrac{1}{3} = \\dfrac{2}{3}$; $a = \\dfrac{1}{3}$.\n' +
      '- Khi giao phấn ngẫu nhiên, tỉ lệ kiểu hình ở $F_3$:\n' +
      '  + Cây hoa trắng ($aa$) $= \\left(\\dfrac{1}{3}\\right)^2 = \\dfrac{1}{9} \\approx \\mathbf{0{,}11}$ (11,11%).\n' +
      '  + Cây hoa đỏ ($A\\_$ ) $= 1 - \\dfrac{1}{9} = \\dfrac{8}{9} \\approx \\mathbf{0{,}89}$ (88,89%).\n' +
      '- *Lưu ý:* Đề gốc chỉ hỏi "tỉ lệ kiểu hình ở $F_3$" mà thiếu chỉ rõ hỏi tỉ lệ **hoa đỏ (0,89)** hay **hoa trắng (0,11)** nên đánh dấu `needs_review`.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần III, Câu 1 (tr. 21)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Đề gốc thiếu nêu rõ cần tính tỉ lệ kiểu hình hoa đỏ (8/9 ≈ 0,89) hay hoa trắng (1/9 ≈ 0,11) ở F3 (chỉ ghi "tỉ lệ kiểu hình ở F3 ... số thập phân làm tròn 2 chữ số"). Đề nghị giáo viên bổ sung rõ loại kiểu hình cần hỏi trước khi duyệt.',
  },
  {
    id: 'SH12-B08-P3-02',
    lesson: 'sinh-bai-8',
    questionType: 'short_answer',
    questionText:
      'Theo lí thuyết, quá trình giảm phân bình thường ở cơ thể có kiểu gene AaBBDd tạo ra tối đa bao nhiêu loại giao tử?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'loại giao tử',
      tolerance: 0,
      expectedNumber: 4,
      displayAnswer: '4',
    },
    correctAnswer: '4',
    explanation:
      'Cơ thể $AaBBDd$ có **2** cặp gene dị hợp ($Aa$ và $Dd$) và 1 cặp đồng hợp ($BB$).\n' +
      'Số loại giao tử tối đa $= 2^2 = \\mathbf{4}$ loại ($ABD, ABd, aBD, aBd$).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 8, Phần III, Câu 2 (tr. 21)',
  },
];
