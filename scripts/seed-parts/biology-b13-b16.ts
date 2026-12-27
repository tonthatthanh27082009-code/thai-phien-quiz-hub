import type { BiologySeedQuestionInput } from './biology-b1-b4.js';

const SYS_NOTE =
  ' *(Đáp án và lời giải do hệ thống tự giải và kiểm tra chéo, chưa phải đáp án chính thức của nhà trường.)*';

export const BIOLOGY_B13_B16_QUESTIONS: BiologySeedQuestionInput[] = [
  // ==================== BÀI 13. DI TRUYỀN HỌC NGƯỜI VÀ DI TRUYỀN Y HỌC ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (10 câu)
  {
    id: 'SH12-B13-P1-01',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText:
      'Ngành khoa học vận dụng những hiểu biết về di truyền học người vào y học, giúp giải thích, chẩn đoán, phòng ngừa, hạn chế các bệnh, tật di truyền và điều trị trong một số trường hợp bệnh lí gọi là',
    options: {
      A: 'Di truyền học.',
      B: 'Di truyền học Người.',
      C: 'Di truyền Y học.',
      D: 'Di truyền Y học tư vấn.',
    },
    correctAnswer: 'C',
    explanation:
      '**Di truyền Y học** là ngành khoa học vận dụng những hiểu biết về di truyền học người vào y học để giải thích nguyên nhân, cơ chế, chẩn đoán, phòng ngừa, hạn chế và điều trị một số bệnh, tật di truyền.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 1 (tr. 32)',
  },
  {
    id: 'SH12-B13-P1-02',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText: 'Vai trò của di truyền học người là',
    options: {
      A: 'cung cấp cho chúng ta thông tin về cơ chế di truyền và biến dị ở người.',
      B: 'cung cấp cho bệnh nhân thông tin về nguyên nhân và triệu chứng của các bệnh di truyền.',
      C: 'cung cấp cho bệnh nhân thông tin về triệu chứng, biện pháp phòng ngừa, điều trị của các bệnh di truyền.',
      D: 'cung cấp cho bệnh nhân thông tin về biện pháp phòng ngừa, điều trị của các bệnh di truyền.',
    },
    correctAnswer: 'A',
    explanation:
      'Theo SGK Sinh học 12 (KNTT), **di truyền học người** thuộc lĩnh vực nghiên cứu cơ bản, có vai trò **cung cấp cho chúng ta thông tin về cơ chế di truyền và biến dị ở người** (còn nguyên nhân bệnh lí, phòng ngừa và điều trị cho bệnh nhân là vai trò của di truyền y học).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 2 (tr. 33)',
  },
  {
    id: 'SH12-B13-P1-03',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText:
      'Phương pháp giúp xác định quy luật di truyền của một số tính trạng ở người là phương pháp',
    options: {
      A: 'nghiên cứu tế bào học.',
      B: 'nghiên cứu di truyền phân tử.',
      C: 'nghiên cứu phả hệ.',
      D: 'nghiên cứu di truyền quần thể.',
    },
    correctAnswer: 'C',
    explanation:
      '**Phương pháp nghiên cứu phả hệ** theo dõi sự di truyền của một tính trạng xác định qua nhiều thế hệ trong một dòng họ, giúp xác định tính trạng là trội hay lặn, do gene nằm trên NST thường, NST giới tính hay ngoài nhân quy định.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 3 (tr. 33)',
  },
  {
    id: 'SH12-B13-P1-04',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText: 'Phương pháp nghiên cứu NST người là',
    options: {
      A: 'phương pháp nghiên cứu các đặc điểm về số lượng, hình dạng, kích thước NST của bộ NST bình thường cũng như của bộ NST bất thường.',
      B: 'phương pháp nghiên cứu các đặc điểm về số lượng, kích thước NST của bộ NST bình thường cũng như của bộ NST bất thường.',
      C: 'phương pháp nghiên cứu các đặc điểm về hình dạng, kích thước NST của bộ NST bình thường cũng như của bộ NST bất thường.',
      D: 'phương pháp nghiên cứu các đặc điểm về số lượng, hình dạng NST của bộ NST bình thường cũng như của bộ NST bất thường.',
    },
    correctAnswer: 'A',
    explanation:
      'Phương pháp nghiên cứu NST người (phương pháp tế bào học / lập karyotype) nghiên cứu đầy đủ cả 3 đặc điểm: **số lượng, hình dạng và kích thước NST** của bộ NST bình thường và bất thường.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 4 (tr. 33)',
  },
  {
    id: 'SH12-B13-P1-05',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText: 'Phương pháp nghiên cứu phả hệ là',
    options: {
      A: 'một sơ đồ dùng các biểu tượng hình học ghi lại sự di truyền của một (hoặc một vài) tính trạng từ thế hệ này sang thế hệ khác trong một dòng họ.',
      B: 'một sơ đồ dùng toán hình học ghi lại sự di truyền của một (hoặc một vài) tính trạng từ thế hệ này sang thế hệ khác trong một dòng họ.',
      C: 'một sơ đồ dùng các biểu tượng hình học ghi lại sự di truyền và biến dị của một tính trạng từ thế hệ này sang thế hệ khác trong một dòng họ.',
      D: 'một sơ đồ dùng các biểu tượng hình học ghi lại sự di truyền của một (hoặc một vài) tính trạng từ thế hệ này sang thế hệ khác giữa các dòng họ.',
    },
    correctAnswer: 'A',
    explanation:
      'Phả hệ là **sơ đồ dùng các biểu tượng hình học** (hình vuông cho nam, hình tròn cho nữ, tô màu cho người mang tính trạng...) ghi lại sự di truyền của một hoặc một vài tính trạng qua các thế hệ **trong một dòng họ**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 5 (tr. 33)',
  },
  {
    id: 'SH12-B13-P1-06',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText:
      'Khi nói về nhiệm vụ của di truyền y học tư vấn, phát biểu nào sau đây không đúng?',
    options: {
      A: 'Góp phần chế tạo ra một số loại thuốc chữa bệnh di truyền.',
      B: 'Định hướng sinh đẻ để dự phòng và hạn chế hậu quả xấu của các bệnh di truyền.',
      C: 'Cho lời khuyên về việc kết hôn giữa những người có nguy cơ mang gene gây bệnh ở trạng thái dị hợp.',
      D: 'Chẩn đoán, cung cấp thông tin và cho lời khuyên về khả năng mắc một loại bệnh di truyền nào đó ở thế hệ sau.',
    },
    correctAnswer: 'A',
    explanation:
      '**A không đúng:** Chế tạo thuốc là nhiệm vụ của công nghệ dược phẩm/công nghệ sinh học, không phải nhiệm vụ của **di truyền y học tư vấn**. B, C, D đều là các nhiệm vụ cốt lõi của di truyền y học tư vấn.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 6 (tr. 33)',
  },
  {
    id: 'SH12-B13-P1-07',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText:
      'Ở người, bệnh, tật hoặc hội chứng di truyền nào sau đây là do đột biến NST?',
    options: {
      A: 'Bệnh ung thư máu và hội chứng Down.',
      B: 'Bệnh mù màu và hội chứng Down.',
      C: 'Bệnh phenylketonuria và hội chứng Klinefelter.',
      D: 'Dị tật ống thần kinh và mù bẩm sinh Leber’s.',
    },
    correctAnswer: 'A',
    explanation:
      '- **A đúng:** Bệnh **ung thư máu ác tính** (đột biến cấu trúc NST: mất đoạn NST 21/22 hoặc chuyển đoạn NST 9–22) và **hội chứng Down** (đột biến số lượng NST: $47, +21$) đều do **đột biến NST**.\n' +
      '- Loại B (mù màu là đột biến gene trên X), C (phenylketonuria là đột biến gene trên NST thường), D (Leber là đột biến gene ti thể).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 7 (tr. 33)',
  },
  {
    id: 'SH12-B13-P1-08',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText:
      'Trong chẩn đoán trước sinh, kỷ thuật chọc dò dịch nước ối nhằm kiểm tra',
    options: {
      A: 'tính chất của nước ối.',
      B: 'tế bào tử cung của ngưới mẹ.',
      C: 'tế bào phôi bong ra trong nước ối.',
      D: 'nhóm máu của thai nhi.',
    },
    correctAnswer: 'C',
    explanation:
      'Kĩ thuật chọc dò dịch ối lấy mẫu nước ối để thu nhận **các tế bào phôi bong ra trong nước ối**, sau đó nuôi cấy để phân tích bộ NST (karyotype), phân tích DNA hoặc chỉ tiêu sinh hóa nhằm phát hiện sớm dị tật di truyền.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 8 (tr. 33)',
  },
  {
    id: 'SH12-B13-P1-09',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText:
      'Ở người, bệnh động kinh do đột biến điểm ở một gen nằm trong ti thể gây ra. Phát biểu nào sau đây là sai khi nói về đặc điểm di truyền của bệnh này?',
    options: {
      A: 'Bệnh này gặp ở cả nữ giới và nam giới',
      B: 'Nếu bố mẹ bình thường, thì tất cả các con của họ đều không bị bệnh.',
      C: 'Nếu mẹ bình thường, bố bị bệnh thì tất cả con gái của họ đều bị bệnh, con trai không bị bệnh',
      D: 'Nếu mẹ bị bệnh, bố không bị bệnh thì tất cả các con của họ đều bị bệnh',
    },
    correctAnswer: 'C',
    explanation:
      'Gene ti thể nằm ngoài nhân nên **di truyền theo dòng mẹ** (hợp tử nhận tế bào chất và ti thể chủ yếu từ trứng của mẹ).\n' +
      '→ **C sai:** Nếu **mẹ bình thường**, bố bị bệnh thì **tất cả các con (cả trai và gái) đều bình thường**, không có chuyện tất cả con gái bị bệnh (đó là đặc điểm của gene trội trên X).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 9 (tr. 34)',
  },
  {
    id: 'SH12-B13-P1-10',
    lesson: 'sinh-bai-13',
    questionType: 'mcq',
    questionText: 'Liệu pháp gene là',
    options: {
      A: 'kĩ thuật chữa trị bệnh bằng cách thay thế các gene đột biến gây bệnh trong cơ thể người bằng các gene lành.',
      B: 'việc chữa trị các bệnh di truyền bằng cách phục hồi các chức năng của các gene bị đột biến.',
      C: 'việc chữa trị các bệnh di truyền bằng cách loại bỏ các gene bị đột biến gây bệnh ra khỏi tế bào.',
      D: 'việc chữa trị các bệnh di truyền bằng cách đưa vào cơ thể người bệnh loại thuốc đặc biệt nhằm làm bất hoạt các gene gây bệnh.',
    },
    correctAnswer: 'A',
    explanation:
      '**Liệu pháp gene** là kĩ thuật chữa trị bệnh di truyền bằng cách **đưa gene lành vào cơ thể người bệnh để thay thế (hoặc bổ sung chức năng cho) gene đột biến gây bệnh** (hoặc chỉnh sửa/bất hoạt gene gây bệnh bằng công nghệ gene).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần I, Câu 10 (tr. 34)',
  },

  // Phần II: Trắc nghiệm đúng sai (2 câu)
  {
    id: 'SH12-B13-P2-01',
    lesson: 'sinh-bai-13',
    questionType: 'true_false',
    questionText: 'Khi nói về di truyền học người và di truyền y học',
    statements: {
      a: 'Di truyền học người cung cấp cho chúng ta thông tin về cơ chế di truyền và biến dị ở người. Di truyền học người thuộc lĩnh vực nghiên cứu cơ bản nhưng đem lại nhiều ứng dụng thực tiễn.',
      b: 'Di truyền y học thuộc lĩnh vực nghiên cứu lí thuyết, không ứng dụng được ngoài thực tế, cho chúng ta biết nguyên nhân phát sinh các bệnh di truyền hay triệu chứng bệnh lí, từ đó có thể đưa ra các biện pháp tư vấn phòng ngừa, chẩn đoán và chữa trị một số bệnh di truyền.',
      c: 'Di truyền y học thuộc lĩnh vực nghiên cứu ứng dụng, cho chúng ta biết nguyên nhân phát sinh các bệnh di truyền hay triệu chứng bệnh lí, từ đó có thể đưa ra các biện pháp tư vấn phòng ngừa, chẩn đoán và chữa trị một số bệnh di truyền.',
      d: 'Hiểu biết về mối quan hệ giữa kiểu gene và môi trường trong việc hình thành tính trạng giúp chúng ta có biện pháp phát triển tối đa về thể chất, năng lực, tố chất bẩm sinh của mình.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      '- **a) Đúng:** Di truyền học người nghiên cứu cơ bản về cơ chế di truyền và biến dị ở người nhưng làm nền tảng cho nhiều ứng dụng thực tiễn trong y học và đời sống.\n' +
      '- **b) Sai:** Di truyền y học là lĩnh vực **nghiên cứu ứng dụng** gắn liền với thực tiễn khám chữa bệnh, không phải lí thuyết suông.\n' +
      '- **c) Đúng:** Phản ánh chính xác định nghĩa và vai trò của di truyền y học theo SGK Sinh học 12 (KNTT).\n' +
      '- **d) Đúng:** Hiểu vai trò tương tác kiểu gene – môi trường giúp tạo điều kiện sống, dinh dưỡng, giáo dục tối ưu để phát huy tối đa tiềm năng di truyền của mỗi cá nhân.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần II, Câu 1 (tr. 34)',
  },
  {
    id: 'SH12-B13-P2-02',
    lesson: 'sinh-bai-13',
    questionType: 'true_false',
    questionText:
      'Phát biểu nào sau đây đúng (Đ) hoặc sai (S) khi nói về cơ sở khoa học của di truyền học tư vấn?',
    statements: {
      a: 'Dựa trên các xét nghiệm về NST và các chỉ tiêu sinh hoá lấy từ dịch ối hoặc từ nhau thai, các bác sĩ có thể biết được thai nhi có mang đột biến NST hoặc mắc các bệnh di truyền hay không để tư vấn cho các cặp vợ chồng đưa ra quyết định phù hợp, tránh sinh con mắc bệnh di truyền.',
      b: 'Những người bị bệnh ung thư phổi có thể làm xét nghiệm để biết NST nào bị đột biến, qua đó đưa ra được phác đồ điều trị với loại thuốc đặc hiệu (thuốc đích).',
      c: 'Kĩ thuật sinh thiết lấy tế bào nhau thai khi thai nhi ở 11 – 13 tuần tuổi đem phân tích bộ NST cũng có thể phát hiện được các hội chứng Down và một số dị tật bẩm sinh.',
      d: 'Dựa trên quy luật di truyền có thể xác định được xác suất sinh con mắc bệnh di truyền của cặp vợ chồng được tư vấn là bao nhiêu để họ cân nhắc đưa ra các quyết định sử dụng các biện pháp giảm thiểu rủi ro.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      '- **a) Đúng:** Chọc dò dịch ối và sinh thiết nhau thai để phân tích NST, DNA và sinh hóa là cơ sở quan trọng của chẩn đoán trước sinh và di truyền y học tư vấn.\n' +
      '- **b) Sai:** Theo SGK Sinh học 12 (KNTT), bệnh nhân ung thư phổi làm xét nghiệm di truyền phân tử để biết **gene nào bị đột biến** (ví dụ gene *EGFR*, *KRAS*...) nhằm lựa chọn thuốc điều trị đích đặc hiệu, **không phải** chỉ xác định "NST nào bị đột biến".\n' +
      '- **c) Đúng:** Sinh thiết tua nhau thai (CVS) thực hiện ở tuần $11 - 13$ của thai kì cho phép phân tích bộ NST sớm để phát hiện hội chứng Down và nhiều bất thường NST khác.\n' +
      '- **d) Đúng:** Dựa trên phả hệ và các quy luật di truyền giúp tính toán xác suất sinh con mắc bệnh ở thế hệ sau để tư vấn các biện pháp dự phòng.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần II, Câu 2 (tr. 34)',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (1 câu)
  {
    id: 'SH12-B13-P3-01',
    lesson: 'sinh-bai-13',
    questionType: 'short_answer',
    questionText:
      'Cho sơ đồ phả hệ sau. Biết rằng hai cặp gene qui định hai tính trạng nói trên không cùng nằm trong một nhóm gene liên kết; bệnh hói đầu do allele trội H nằm trên NST thường qui định, kiểu gene dị hợp Hh biểu hiện hói đầu ở người nam và không hói đầu ở người nữ. Có bao nhiêu cá thể trong phả hệ trên có thể biết chắc chắn kiểu gen?',
    media: [
      {
        url: '/images/biology/bio-b13-p3-c1.png',
        alt: 'Sơ đồ phả hệ 3 thế hệ (12 cá thể) theo dõi bệnh P và tính trạng hói đầu',
        caption: 'Sơ đồ phả hệ theo dõi bệnh P và tính trạng hói đầu (12 cá thể)',
      },
    ],
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'cá thể',
      tolerance: 0,
      expectedNumber: 7,
      displayAnswer: '7',
    },
    correctAnswer: '7',
    explanation:
      '**Bước 1 – Xác định quy luật di truyền của từng tính trạng:**\n' +
      '- **Bệnh P:** Cặp vợ chồng (1) và (2) đều không bị bệnh P nhưng sinh con gái (5) bị bệnh P $\\Rightarrow$ bệnh P do **allele lặn ($a$) nằm trên NST thường** quy định ($A$: bình thường, $a$: bị bệnh P).\n' +
      '- **Bệnh hói đầu:** Do gene trên NST thường chi phối theo giới tính: $HH$ (hói ở cả 2 giới), $Hh$ (nam hói, nữ không hói), $hh$ (không hói ở cả 2 giới).\n\n' +
      '**Bước 2 – Xác định kiểu gene của từng cá thể trong phả hệ (1 → 12):**\n' +
      '1. **Người (1) – Nam bình thường:** sinh con gái (5) bị P ($aa$) $\\Rightarrow Aa$; nam không hói $\\Rightarrow hh$ $\\Rightarrow$ **$Aa\\ hh$** *(biết chắc – 1)*.\n' +
      '2. **Người (2) – Nữ hói đầu:** sinh con gái (5) bị P ($aa$) $\\Rightarrow Aa$; nữ hói đầu chỉ có thể là $HH$ $\\Rightarrow$ **$Aa\\ HH$** *(biết chắc – 2)*.\n' +
      '3. **Người (3) – Nữ hói đầu và bị bệnh P:** bị P ($aa$) và nữ hói ($HH$) $\\Rightarrow$ **$aa\\ HH$** *(biết chắc – 3)*.\n' +
      '4. **Người (4) – Nam bình thường:** $A\\text{-}\\ hh$ *(chưa biết chắc $AA$ hay $Aa$)*.\n' +
      '5. **Người (5) – Nữ bị bệnh P, không hói:** bị P ($aa$); nhận $h$ từ bố (1: $hh$) và $H$ từ mẹ (2: $HH$) $\\Rightarrow$ **$aa\\ Hh$** *(biết chắc – 4)*.\n' +
      '6. **Người (6) – Nam hói đầu:** con của (1)×(2) $\\Rightarrow A\\text{-}\\ Hh$ *(chưa biết chắc $AA$ hay $Aa$)*.\n' +
      '7. **Người (7) – Nữ bình thường:** con của (3: $aa\\ HH$) × (4: $A\\text{-}\\ hh$) $\\Rightarrow$ nhận $a, H$ từ mẹ (3) và $A, h$ từ bố (4) $\\Rightarrow$ **$Aa\\ Hh$** *(biết chắc – 5)*.\n' +
      '8. **Người (8) – Nữ bình thường:** sinh con trai (12: $aa\\ hh$) nên chắc chắn mang $a$ và $h$ $\\Rightarrow Aa\\ Hh$ hoặc $Aa\\ hh$ *(chưa biết chắc cặp $H/h$)*.\n' +
      '9. **Người (9) – Nam hói đầu:** sinh con trai (12: $aa\\ hh$) nên mang $a$ và $h$, mà nam hói đầu phải có $H$ $\\Rightarrow$ **$Aa\\ Hh$** *(biết chắc – 6)*.\n' +
      '10. **Người (10) – Nam hói đầu:** con của (6: $A\\text{-}\\ Hh$) × (7: $Aa\\ Hh$) $\\Rightarrow A\\text{-}\\ H\\text{-}$ *(chưa biết chắc)*.\n' +
      '11. **Người (11) – Nữ bình thường:** con của (8) × (9) $\\Rightarrow A\\text{-}\\ Hh$ hoặc $A\\text{-}\\ hh$ *(chưa biết chắc)*.\n' +
      '12. **Người (12) – Nam bị bệnh P, không hói:** bị P ($aa$) và nam không hói ($hh$) $\\Rightarrow$ **$aa\\ hh$** *(biết chắc – 7)*.\n\n' +
      '→ Có tổng cộng **$7$** cá thể biết chắc chắn kiểu gene: **(1), (2), (3), (5), (7), (9), (12)**.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 13, Phần III, Câu 1 (tr. 34–35)',
  },

  // ==================== BÀI 14. THỰC HÀNH: QUAN SÁT MỘT SỐ DẠNG ĐỘT BIẾN NST ====================
  // Phần I: Trắc nghiệm nhiều lựa chọn (2 câu)
  {
    id: 'SH12-B14-P1-01',
    lesson: 'sinh-bai-14',
    questionType: 'mcq',
    questionText: 'Hình ảnh sau đây là',
    media: [
      {
        url: '/images/biology/bio-b14-p1-c1.png',
        alt: 'Tiêu bản nhiễm sắc thể đồ người thiếu 1 NST giới tính (45, XO)',
        caption: 'Bộ nhiễm sắc thể người quan sát qua tiêu bản',
      },
    ],
    options: {
      A: 'Thể một nhiễm',
      B: 'Thể khuyết nhiễm',
      C: 'Thể ba nhiễm',
      D: 'Thể bốn nhiễm',
    },
    correctAnswer: 'A',
    explanation:
      'Quan sát nhiễm sắc thể đồ thấy $22$ cặp NST thường bình thường nhưng cặp NST giới tính chỉ có **$1$ chiếc X** ($45, XO$, hội chứng Turner) $\\Rightarrow$ thiếu $1$ NST ở một cặp tương đồng ($2n - 1$) là **thể một nhiễm**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 14, Phần I, Câu 1 (tr. 35–36)',
  },
  {
    id: 'SH12-B14-P1-02',
    lesson: 'sinh-bai-14',
    questionType: 'mcq',
    questionText:
      'Cho các nhận định sau:\nI. Đặt tiêu bản lên kính hiển vi, điều chỉnh vùng có mẫu vật trên tiêu bản vào giữa hiển vi trường.\nII. Sử dụng vật kính 10x để tìm kiếm bộ NST phân tán đều, dễ quan sát nhất và đưa vào chính giữa hiển vi trường.\nIII. Chuyển sang vật kính 40× để quan sát rõ hơn. Sau đó, nhỏ một giọt dầu soi kính lên vùng tiêu bản nằm ở giữa hiển vi trường.\nIV. Quan sát và đếm số lượng cũng như cấu trúc các NST trong tiêu bản, so sánh với số lượng, cấu trúc NST trong bộ NST bình thường cùng loài và ghi lại kết quả.\nV. Chuyển sang vật kính 100× và điều chỉnh kính hiển vi để quan sát NST rõ nhất có thể.\nHãy sắp xếp các nhận định sau theo thứ tự đúng.',
    options: {
      A: 'I →II→III→IV→V',
      B: 'I →II→III→V→IV',
      C: 'II →I→III→V→IV',
      D: 'I →III→II→IV→V',
    },
    correctAnswer: 'B',
    explanation:
      'Quy trình chuẩn quan sát tiêu bản NST dưới kính hiển vi quang học (SGK Sinh học 12 – KNTT, Bài 14): đặt tiêu bản **(I)** → tìm bộ NST ở vật kính $10\\times$ **(II)** → chuyển sang $40\\times$ và nhỏ dầu soi kính **(III)** → chuyển sang vật kính dầu $100\\times$ điều chỉnh rõ nét **(V)** → đếm, so sánh với bộ NST bình thường và ghi kết quả **(IV)** → **I → II → III → V → IV**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 14, Phần I, Câu 2 (tr. 36)',
  },

  // ==================== BÀI 15. DI TRUYỀN NGOÀI NHÂN ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (8 câu)
  {
    id: 'SH12-B15-P1-01',
    lesson: 'sinh-bai-15',
    questionType: 'mcq',
    questionText:
      'Phép lai giúp Correns phát hiện ra sự di truyền của gene trong tế bào chất là',
    options: {
      A: 'lai phân tích.',
      B: 'lai thuận nghịch.',
      C: 'lai tế bào.',
      D: 'lai cận huyết.',
    },
    correctAnswer: 'B',
    explanation:
      'Năm 1909, Carl Correns thực hiện phép **lai thuận nghịch** trên cây hoa phấn (*Mirabilis jalapa*), thấy màu lá đời con hoàn toàn giống nhánh làm mẹ → phát hiện sự di truyền của gene ngoài nhân (trong lục lạp).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần I, Câu 1 (tr. 36)',
  },
  {
    id: 'SH12-B15-P1-02',
    lesson: 'sinh-bai-15',
    questionType: 'mcq',
    questionText:
      'Người ta thường sử dụng phép lai nào để xác định một tính trạng do gene trong nhân hay gene trong tế bào chất quy định?',
    options: {
      A: 'Lai phân tích.',
      B: 'Lai khác dòng.',
      C: 'Lai thuận nghịch.',
      D: 'Lai xa.',
    },
    correctAnswer: 'C',
    explanation:
      'Phép **lai thuận nghịch** giúp phân biệt vị trí gene: nếu lai thuận và lai nghịch cho kết quả khác nhau và đời con luôn mang kiểu hình giống mẹ (ở cả 2 giới) thì gene nằm trong tế bào chất (ngoài nhân).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần I, Câu 2 (tr. 36)',
  },
  {
    id: 'SH12-B15-P1-03',
    lesson: 'sinh-bai-15',
    questionType: 'mcq',
    questionText:
      'Phép lai thuận nghịch cho kết quả khác nhau và con lai có kiểu hình giống mẹ thì gene quy định tính trạng đó',
    options: {
      A: 'nằm trên NST giới tính Y.',
      B: 'nằm trên NST giới tính X.',
      C: 'nằm trên NST thường.',
      D: 'nằm ở ngoài nhân.',
    },
    correctAnswer: 'D',
    explanation:
      'Khi lai thuận và lai nghịch cho kết quả khác nhau và đời con luôn có kiểu hình **giống mẹ** (di truyền theo dòng mẹ), gene quy định tính trạng **nằm ở ngoài nhân** (trong ti thể hoặc lục lạp).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần I, Câu 3 (tr. 36)',
  },
  {
    id: 'SH12-B15-P1-04',
    lesson: 'sinh-bai-15',
    questionType: 'mcq',
    questionText:
      'Đặc điểm có ở DNA ngoài nhân mà không có ở DNA trong nhân là',
    options: {
      A: 'được chứa trong NST.',
      B: 'có số lượng lớn trong tế bào.',
      C: 'có cấu trúc dạng vòng.',
      D: 'không bị đột biến.',
    },
    correctAnswer: 'C',
    explanation:
      'Ở sinh vật nhân thực, DNA trong nhân có cấu trúc **mạch thẳng** liên kết với protein histone tạo NST, còn DNA ngoài nhân (trong ti thể và lục lạp) có **cấu trúc dạng vòng, trần** (không liên kết với histone).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần I, Câu 4 (tr. 36)',
  },
  {
    id: 'SH12-B15-P1-05',
    lesson: 'sinh-bai-15',
    questionType: 'mcq',
    questionText:
      'Khi nói về đặc điểm của DNA ngoài nhân. Theo lý thuyết, phát biểu nào sau đây sai?',
    options: {
      A: 'Có khả năng tự nhân đôi độc lập với sự phân bào.',
      B: 'Có cấu trúc xoắn kép, mạch vòng, số lượng gene ít.',
      C: 'Lai thuận nghịch cho kết quả khác nhau.',
      D: 'Gene đột biến di truyền đồng đều cho các tế bào con.',
    },
    correctAnswer: 'D',
    explanation:
      '**D sai:** Các bào quan (ti thể, lục lạp) và DNA ngoài nhân phân chia **ngẫu nhiên, không đồng đều** cho các tế bào con trong quá trình phân chia tế bào chất (khác với NST trong nhân phân li đồng đều nhờ thoi phân bào).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần I, Câu 5 (tr. 36)',
  },
  {
    id: 'SH12-B15-P1-06',
    lesson: 'sinh-bai-15',
    questionType: 'mcq',
    questionText:
      'Khi nói về di truyền qua tế bào chất. Theo lý thuyết, phát biểu nào sau đây đúng?',
    options: {
      A: 'vai trò của bố mẹ là như nhau.',
      B: 'vai trò của cơ thể mang NST giới tính XX đóng vai trò quyết định.',
      C: 'vai trò chủ yếu thuộc về cơ thể cái.',
      D: 'sự di truyền qua các tính trạng chịu sự chi phối của quy định Mendel.',
    },
    correctAnswer: 'C',
    explanation:
      'Trong thụ tinh, giao tử cái (trứng) có kích thước lớn chứa phần lớn tế bào chất và bào quan (ti thể, lục lạp), còn giao tử đực (tinh trùng/tinh tử) hầu như chỉ truyền nhân → **vai trò chủ yếu thuộc về cơ thể cái** (không phụ thuộc loài đó có giới cái là $XX$ hay $ZW$ nên B chưa chính xác bằng C).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần I, Câu 6 (tr. 36–37)',
  },
  {
    id: 'SH12-B15-P1-07',
    lesson: 'sinh-bai-15',
    questionType: 'mcq',
    questionText:
      'Phép lai thuận và lai nghịch có kết quả khác nhau. Theo lý thuyết, phát biểu nào sau đây đúng?',
    options: {
      A: 'Gene quy định tình trạng nằm trên NST giới tính Y.',
      B: 'Gene quy định tình trạng nằm trên NST giới tính X.',
      C: 'Gene quy định tính trạng nằm trong ti thể.',
      D: 'Gene quy định tính trạng nằm trên NST giới tính hoặc trong ti thể.',
    },
    correctAnswer: 'D',
    explanation:
      'Cả **di truyền liên kết với giới tính** (gene nằm trên NST giới tính X hoặc Y) lẫn **di truyền ngoài nhân** (gene nằm trong ti thể hoặc lục lạp) đều cho **kết quả lai thuận và lai nghịch khác nhau**. Do đó D là kết luận bao quát và chính xác nhất.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần I, Câu 7 (tr. 37)',
  },
  {
    id: 'SH12-B15-P1-08',
    lesson: 'sinh-bai-15',
    questionType: 'mcq',
    questionText:
      'Ở hoa loa kèn, thực hiện các phép lai như sau:\nPhép lai 1: Cây ♂ loa kèn xanh x cây ♀ loa kén vàng → toàn loa kèn vàng.\nPhép lai 2: Cây ♀ loa kèn xanh x cây ♂ loa kén vàng → toàn loa kèn xanh.\nKết quả khác nhau ở hai phép trên là do',
    options: {
      A: 'chọn cây bố mẹ khác nhau.',
      B: 'tính trạng loa kèn vàng là trội không hoàn toàn.',
      C: 'hợp tử phát triển từ noãn cây nào thì mang đặc điểm của cây đó.',
      D: 'tính trạng của bố là tính trạng lặn.',
    },
    correctAnswer: 'C',
    explanation:
      'Ở cả hai phép lai thuận – nghịch, đời con $F_1$ đều mang $100\\%$ kiểu hình giống cây mẹ (cây cho noãn/trứng) vì gene quy định màu sắc nằm trong tế bào chất (lục lạp) của tế bào trứng → **hợp tử phát triển từ noãn của cây nào thì mang đặc điểm của cây đó**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần I, Câu 8 (tr. 37)',
  },

  // Phần II: Trắc nghiệm đúng sai (3 câu)
  {
    id: 'SH12-B15-P2-01',
    lesson: 'sinh-bai-15',
    questionType: 'true_false',
    questionText:
      'Ở loài hoa loa kèn thực hiện một số phép lai như sau:\nPhép lai 1: Cây ♀ loa kèn xanh × cây ♂ loa kèn vàng → F1 100% loa kèn xanh;\nPhép lai 2: Cây ♂ loa kèn xanh × cây ♀ loa kèn vàng → F1 100% loa kèn vàng.\nMỗi phát biểu sau đây đúng hay sai?',
    statements: {
      a: 'Khi thay đổi vai trò của bố mẹ thì kết quả của phép lai vẫn luôn đồng loạt 1 tính trạng.',
      b: 'Bố mẹ có vai trò ngang nhau trong việc di truyền gene qui định tính trạng cho đời con.',
      c: 'Sự biểu hiện tính trạng ở đời con hoàn toàn phụ thuộc vào gene chứa trong giao tử cái.',
      d: 'Khi thay đổi vai trò của bố mẹ thì kết quả của phép lai cũng thay đổi theo.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      '- **a) Đúng:** Ở cả phép lai 1 ($100\\%$ xanh) và phép lai 2 ($100\\%$ vàng), đời con $F_1$ đều đồng loạt biểu hiện $1$ kiểu hình duy nhất.\n' +
      '- **b) Sai:** Vai trò chủ yếu thuộc về cơ thể mẹ (di truyền theo dòng mẹ), không ngang nhau.\n' +
      '- **c) Đúng:** Hợp tử nhận tế bào chất chứa gene ngoài nhân từ giao tử cái (noãn/trứng).\n' +
      '- **d) Đúng:** Đổi vai trò bố mẹ thì kiểu hình $F_1$ đổi từ $100\\%$ xanh sang $100\\%$ vàng.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần II, Câu 1 (tr. 37)',
  },
  {
    id: 'SH12-B15-P2-02',
    lesson: 'sinh-bai-15',
    questionType: 'true_false',
    questionText:
      'Hiện nay, các nhà khoa học đã tìm thấy hiện tượng bất dục đực tế bào chất là tính trạng do nhiều đột biến gene nằm trong ti thể gây ra, làm cho cây không tạo ra được hạt phấn hữu thụ nhưng không ảnh hưởng đến việc hình thành trứng trên 140 loài khác nhau. Phát hiện này được ứng dụng và đem lại bước tiến lớn trong công tác lai tạo giống cây trồng, đặc biệt là đối với các giống cây trồng có hoa lưỡng tính tự thụ phấn. Mỗi phát biểu sau đây đúng hay sai?',
    statements: {
      a: 'Khi cây bất dục đực làm cây bố được thụ tinh cho cây hữu thụ bình thường thì thế hệ con 100% đều bất thụ đực.',
      b: 'Khi cây bất dục đực làm cây cái được thụ phấn bởi phấn hoa cây hữu thụ bình thường thì thế hệ con 100% đều bất dục đực.',
      c: 'Khi cây bất dục đực làm cây bố được thụ tinh cho cây hữu thụ bình thường thì thế hệ con 100% hữu thụ.',
      d: 'Khi cây bất dục đực làm cây cái được thụ tinh bởi phấn hoa cây hữu thụ bình thường thì thế hệ con 100% đều hữu thụ.',
    },
    correctAnswer: { a: false, b: true, c: false, d: false },
    explanation:
      'Bất dục đực tế bào chất (CMS) do đột biến gene trong ti thể gây ra nên di truyền theo dòng mẹ và khiến cây **không tạo được hạt phấn hữu thụ**:\n' +
      '- **a) Sai:** Cây bất dục đực không tạo hạt phấn hữu thụ để thụ tinh; và ngay cả xét về di truyền dòng mẹ, cây mẹ hữu thụ cũng không sinh con bất dục đực.\n' +
      '- **b) Đúng:** Cây mẹ bất dục đực tạo trứng mang ti thể đột biến, khi thụ phấn bằng phấn cây bình thường sẽ cho đời con $100\\%$ bất dục đực.\n' +
      '- **c) Sai (cần lưu ý):** Về mặt sinh học, đề bài đã nêu rõ cây bất dục đực **không tạo ra được hạt phấn hữu thụ** nên thực tế không thể làm cây bố thụ tinh cho cây khác để tạo đời con $100\\%$ hữu thụ. *(Tuy nhiên một số bộ câu hỏi phổ thông áp dụng máy móc quy tắc "con giống mẹ → 100% hữu thụ" lại chấm c Đúng; đã gắn needs_review để Admin thống nhất.)*\n' +
      '- **d) Sai:** Cây mẹ bất dục đực luôn truyền tính trạng bất dục đực cho $100\\%$ đời con.' +
      SYS_NOTE,
    difficulty: 'van_dung',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần II, Câu 2 (tr. 37)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Ý c) có độ mơ hồ sinh học: cây bất dục đực không tạo được hạt phấn hữu thụ nên thực tế không thể làm cây bố thụ tinh (nên Sai về sinh học), nhưng một số nguồn trắc nghiệm suy theo quy luật dòng mẹ ("mẹ hữu thụ → con hữu thụ") lại chọn Đúng. Cần Admin xác nhận đáp án.',
  },
  {
    id: 'SH12-B15-P2-03',
    lesson: 'sinh-bai-15',
    questionType: 'true_false',
    questionText:
      'Để phân biệt đột biến của gene trên DNA ở trong nhân gây bệnh bạch tạng của cây với đột biến gene ngoài nhân trên DNA của lục lạp ở thực vật làm lục lạp mất khả năng tổng hợp diệp lục. Mỗi phát biểu sau đây đúng hay sai?',
    statements: {
      a: 'Đột biến trong nhân sẽ sinh ra hiện tượng lá có đốm xanh, đốm trắng; Đột biến gene ngoài nhân sẽ sinh ra hiện tượng có cây lá xanh, có cây lá trắng.',
      b: 'Đột biến gene ngoài nhân sẽ sinh ra hiện tượng lá có đốm trong nhân sẽ làm toàn bộ lá có màu trắng.',
      c: 'Đột biến gene trong nhân sẽ làm toàn thân có màu trắng; đột biến gene ngoài nhân sẽ sinh ra hiện tượng lá có đốm xanh, đốm trắng.',
      d: 'Đột biến gene trong nhân sẽ sinh ra hiện tượng có cây lá xanh, có cây lá màu trắng; đột biến gene ngoài nhân sẽ sinh ra hiện tượng lá có đốm xanh, đốm trắng.',
    },
    correctAnswer: { a: false, b: false, c: true, d: true },
    explanation:
      'Trong tế bào sinh dưỡng thực vật:\n' +
      '- Đột biến lặn đồng hợp trên **DNA trong nhân** (ví dụ $aa$) biểu hiện đồng nhất ở mọi tế bào nên làm **toàn cây có màu trắng** (và trong thế hệ con phân li từ cây dị hợp sẽ xuất hiện **cây hoàn toàn xanh và cây hoàn toàn trắng**).\n' +
      '- Đột biến trên **DNA lục lạp (ngoài nhân)** phân chia ngẫu nhiên các lục lạp bình thường và lục lạp đột biến cho các tế bào con nên tạo **lá có đốm xanh, đốm trắng (lá khảm)**.\n' +
      '- **a) Sai:** Đảo ngược đặc điểm của hai loại đột biến.\n' +
      '- **b) Sai / lỗi chính tả trong PDF:** Bản PDF gốc tr. 38 bị mất chữ giữa câu (*"lá có đốm [xanh, đốm trắng; đột biến gene] trong nhân sẽ làm toàn bộ lá có màu trắng"*), câu tối nghĩa.\n' +
      '- **c) Đúng:** Xét trên một cá thể biểu hiện đột biến.\n' +
      '- **d) Đúng (cần lưu ý):** Xét ở đời con phân li từ phép lai đột biến trong nhân; tuy nhiên câu gốc có thể xuất phát từ câu MCQ 4 lựa chọn chuyển sang Đúng/Sai nên cần Admin rà soát thêm giữa c và d.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần II, Câu 3 (tr. 37–38)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Ý b) trong bản PDF gốc (tr. 38) bị mất chữ giữa câu ("hiện tượng lá có đốm trong nhân sẽ làm toàn bộ lá có màu trắng"), đồng thời 4 ý a–d có dấu hiệu chuyển từ câu MCQ 4 lựa chọn sang dạng Đúng/Sai nên hai ý c và d cùng có cơ sở đúng ở cấp độ cá thể/đời con. Cần Admin kiểm duyệt.',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (1 câu)
  {
    id: 'SH12-B15-P3-01',
    lesson: 'sinh-bai-15',
    questionType: 'short_answer',
    questionText:
      'Sơ đồ sau mô tả một gene nằm trong ti thể gây ra chứng động kinh do một đột biến điểm. Biết rằng người màu trắng là bình thường, còn người tô đen mắc chứng động kinh. Theo lý thuyết, hình số mấy mô tả đúng sự di truyền về tính trạng bệnh này?',
    media: [
      {
        url: '/images/biology/bio-b15-p3-c1.png',
        alt: '4 sơ đồ phả hệ đánh số 1, 2, 3, 4 về sự di truyền bệnh động kinh do gene ti thể',
        caption: 'Bốn sơ đồ phả hệ mô phỏng sự di truyền của bệnh động kinh do gene ti thể',
      },
    ],
    shortAnswerConfig: {
      mode: 'calculation',
      unit: '',
      tolerance: 0,
      expectedNumber: 2,
      displayAnswer: '2',
    },
    correctAnswer: '2',
    explanation:
      'Bệnh do đột biến gene trong **ti thể** di truyền theo **dòng mẹ**: mẹ bị bệnh → $100\\%$ con (cả trai và gái) bị bệnh; mẹ bình thường → $100\\%$ con bình thường (dù bố có bị bệnh hay không).\n' +
      '- **Hình 1:** Bố bị bệnh, mẹ bình thường nhưng sinh **cả con gái và con trai ($100\\%$ con) đều bị bệnh** → sai (trái quy luật di truyền theo dòng mẹ: khi mẹ bình thường thì $100\\%$ con phải bình thường).\n' +
      '- **Hình 2:** Mẹ bị bệnh, bố bình thường → **$100\\%$ con (cả trai và gái) đều bị bệnh** → **Đúng**.\n' +
      '- **Hình 3:** Mẹ bệnh nhưng sinh có con bình thường → sai.\n' +
      '- **Hình 4:** Bố bệnh truyền thẳng cho con trai, con gái bình thường → sai (đây là gene trên Y).\n' +
      '→ Đáp án đúng là hình số **2**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 15, Phần III, Câu 1 (tr. 38)',
  },

  // ==================== BÀI 16. TƯƠNG TÁC KG–MT VÀ THÀNH TỰU CHỌN GIỐNG ====================
  // Phần I: Trắc nghiệm nhiều phương án lựa chọn (8 câu)
  {
    id: 'SH12-B16-P1-01',
    lesson: 'sinh-bai-16',
    questionType: 'mcq',
    questionText: 'Kiểu hình của cơ thể là kết quả của yếu tố nào sau đây?',
    options: {
      A: 'Quá trình phát sinh đột biến.',
      B: 'Sự truyền đạt những tính trạng của bố mẹ cho con cái.',
      C: 'Sự tương tác giữa kiểu gene với môi trường.',
      D: 'Sự phát sinh các biến dị tổ hợp.',
    },
    correctAnswer: 'C',
    explanation:
      'Kiểu hình của một cơ thể là kết quả của **sự tương tác giữa kiểu gene với các yếu tố của môi trường** (trong đó kiểu gene quy định giới hạn mức phản ứng, còn môi trường xác định kiểu hình cụ thể trong giới hạn đó).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần I, Câu 1 (tr. 38)',
  },
  {
    id: 'SH12-B16-P1-02',
    lesson: 'sinh-bai-16',
    questionType: 'mcq',
    questionText:
      'Giống lúa ST25 được nhân giống từ cây lúa đột biến có thân màu tím, hạt dài trong giống lúa nào?',
    options: {
      A: 'CD20.',
      B: 'KC06-1.',
      C: 'OM18.',
      D: 'IR50404.',
    },
    correctAnswer: 'A',
    explanation:
      'Nhóm tác giả kỹ sư Hồ Quang Cua đã phát hiện một cây lúa đột biến tự nhiên có thân màu tím, hạt dài trong giống lúa **CD20** (và tiến hành chọn lọc, lai tạo nhiều thế hệ dòng ST) tạo nên dòng lúa thơm nổi tiếng **ST25**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần I, Câu 2 (tr. 38)',
  },
  {
    id: 'SH12-B16-P1-03',
    lesson: 'sinh-bai-16',
    questionType: 'mcq',
    questionText:
      'Tập hợp các kiểu hình của một kiểu gene tương ứng với các môi trường khác nhau được gọi là gì?',
    options: {
      A: 'Mức dao động.',
      B: 'Thường biến.',
      C: 'Mức giới hạn.',
      D: 'Mức phản ứng.',
    },
    correctAnswer: 'D',
    explanation:
      '**Mức phản ứng** của một kiểu gene là tập hợp các kiểu hình của cùng một kiểu gene tương ứng với các điều kiện môi trường khác nhau. Mức phản ứng do kiểu gene quy định nên **di truyền được**.' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần I, Câu 3 (tr. 38)',
  },
  {
    id: 'SH12-B16-P1-04',
    lesson: 'sinh-bai-16',
    questionType: 'mcq',
    questionText:
      'Điều nào sau đây Sai về điểm khác biệt giữa thường biến và đột biến?',
    options: {
      A: 'Thường biến phát sinh do ảnh hưởng của môi trường như khí hậu, thức ăn... thông qua trao đổi chất.',
      B: 'Thường biến di truyền được và là nguồn nguyên liệu của chọn giống cũng như tiến hóa.',
      C: 'Thường biến là biến đổi liên tục, đồng loạt, theo hướng xác định, tương ứng với đều kiện môi trường.',
      D: 'Thường biến giúp cơ thể sinh vật thích nghi trước sự biến đổi của môi trường.',
    },
    correctAnswer: 'B',
    explanation:
      '**B sai:** **Thường biến** chỉ là sự biến đổi kiểu hình không làm biến đổi kiểu gene nên **KHÔNG di truyền được** và không phải là nguồn nguyên liệu trực tiếp của chọn giống hay tiến hóa (đột biến mới là biến dị di truyền và là nguồn nguyên liệu sơ cấp của tiến hóa).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần I, Câu 4 (tr. 38)',
  },
  {
    id: 'SH12-B16-P1-05',
    lesson: 'sinh-bai-16',
    questionType: 'mcq',
    questionText:
      'Cho các phát biểu sau đây về mức phản ứng:\n(1) Mức phản ứng là tập hợp các kiểu hình của cùng một kiểu gen tương ứng với điều kiện môi trường.\n(2) Mức phản ứng là kết quả của sự tự điều chỉnh của kiểu hình trong giới hạn tương ứng với môi trường.\n(3) Tính trạng số lượng có mức phản ứng rộng, tính trạng chất lượng có mức phản ứng hẹp.\n(4) Mức phản ứng do môi trường quy định, không di truyền.',
    options: {
      A: '(1) sai, (2) đúng, (3) sai, (4) đúng',
      B: '(1) sai, (2) đúng, (3) sai, (4) sai',
      C: '(1) đúng, (2) sai, (3) đúng, (4) sai',
      D: '(1) đúng, (2) sai, (3) sai, (4) đúng',
    },
    correctAnswer: 'C',
    explanation:
      '- **(1) Đúng:** Đúng định nghĩa mức phản ứng.\n' +
      '- **(2) Sai:** Sự tự điều chỉnh kiểu hình tương ứng với sự thay đổi môi trường trong giới hạn mức phản ứng là **thường biến (sự mềm dẻo kiểu hình)**.\n' +
      '- **(3) Đúng:** Tính trạng số lượng (năng suất, cân nặng...) chịu ảnh hưởng mạnh của môi trường nên có mức phản ứng rộng; tính trạng chất lượng (tỉ lệ bơ trong sữa, nhóm máu...) ít chịu ảnh hưởng của môi trường nên có mức phản ứng hẹp.\n' +
      '- **(4) Sai:** Mức phản ứng do **kiểu gene** quy định và **di truyền được**.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần I, Câu 5 (tr. 38–39)',
  },
  {
    id: 'SH12-B16-P1-06',
    lesson: 'sinh-bai-16',
    questionType: 'mcq',
    questionText:
      'Thành tựu nào sau đây là kết quả của phương pháp lai hữu tính?',
    options: {
      A: 'Tạo ra giống lúa chịu hạn.',
      B: 'Tạo ra cây trồng biến đổi gen.',
      C: 'Tạo ra giống cừu Dolly.',
      D: 'Tạo ra cây trồng từ mô nuôi cấy.',
    },
    correctAnswer: 'A',
    explanation:
      '- **A đúng:** Lai hữu tính (lai giữa các giống mang đặc tính quý rồi chọn lọc) tạo ra nhiều giống lúa chịu hạn, chịu mặn, năng suất cao.\n' +
      '- B thuộc công nghệ gene; C là nhân bản vô tính động vật; D là nuôi cấy mô tế bào thực vật (công nghệ tế bào).' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần I, Câu 6 (tr. 39)',
  },
  {
    id: 'SH12-B16-P1-07',
    lesson: 'sinh-bai-16',
    questionType: 'mcq',
    questionText:
      'Xét các kết luận sau:\n1) Các giống vật nuôi và cây trồng có thể được chọn và tạo ra bằng nhiều phương pháp khác nhau\n2) Trong y học nghiên cứu về mức phản ứng có thể giảm đi triệu chứng của các gene gây bệnh.\n3) Khi lai tạo thì khả năng mang gene lặn là 0%\n4) Tính chất thèm ăn có được do gene không phải môi trường.\n5) Hiện tượng Hoa phù dung đổi màu là do NST.\nCó bao nhiêu kết luận là đúng ?',
    options: {
      A: '2',
      B: '3',
      C: '4',
      D: '5',
    },
    correctAnswer: 'A',
    explanation:
      '- **1) Đúng:** Có thể chọn tạo giống bằng lai hữu tính, gây đột biến, công nghệ tế bào, công nghệ gene...\n' +
      '- **2) Đúng:** Hiểu mức phản ứng giúp điều chỉnh môi trường/chế độ dinh dưỡng để hạn chế biểu hiện triệu chứng bệnh di truyền (ví dụ ăn kiêng phenylalanine ở bệnh nhân PKU).\n' +
      '- **3) Sai:** Lai tạo vẫn có thể tổ hợp tạo cá thể mang gene lặn (dị hợp hoặc đồng hợp lặn).\n' +
      '- **4) Sai:** Cảm giác thèm ăn chịu ảnh hưởng của cả yếu tố di truyền (gene/hormone) lẫn môi trường (thói quen, tâm lí, thức ăn).\n' +
      '- **5) Sai:** Hoa phù dung đổi màu từ trắng → hồng → đỏ trong ngày là **thường biến** do ảnh hưởng của nhiệt độ, ánh sáng và pH tế bào lên sắc tố anthocyanin, không phải do biến đổi NST.\n' +
      '→ Có **2** kết luận đúng (**1 và 2**).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần I, Câu 7 (tr. 39)',
  },
  {
    id: 'SH12-B16-P1-08',
    lesson: 'sinh-bai-16',
    questionType: 'mcq',
    questionText:
      'Xét các ví dụ sau sau:\nA. Giống lúa ST25 cho ra loại hạt gạo dài, thơm được công nhận là gạo ngon nhất thế giới vào năm 2018.\nB. Giống Đài thơm 8 trồng nhiều ở khu vực Đồng bằng sông Cửu Long, Đông Nam Bô được Công ti Cổ phần giống cây trồng Miền Nam (SSC) lai tạo.\nC. Giống Đài thơm 8 cho ra bông lúa to, không bị đổ, nếu chăm sóc tốt có thể đạt mức 20 tấn/ha và cho hạt gạo ngon\nD. Giống lúa lai KC06-1 được trồng chủ yếu ở khu vực Đồng bằng sông Cửu Long và Đông Nam Bộ cho năng suất 8,5-10 tấn/ha, thuộc nhóm có năng suất cao nhất trong các giống lúa chủ yếu ở Châu Á.\nCó bao nhiêu ví dụ là sai ?',
    options: {
      A: '2',
      B: '3',
      C: '4',
      D: '5',
    },
    correctAnswer: 'A',
    explanation:
      'Đối chiếu các số liệu về giống lúa Việt Nam (SGK Sinh học 12 – KNTT, Bài 16):\n' +
      '- **A. Sai:** Giống lúa **ST25** được công nhận là gạo ngon nhất thế giới lần đầu vào năm **2019** (không phải năm 2018).\n' +
      '- **B. Đúng:** Giống **Đài thơm 8** do Công ty CP Giống cây trồng Miền Nam (SSC) lai tạo, trồng phổ biến ở ĐBSCL và Đông Nam Bộ.\n' +
      '- **C. Sai:** Năng suất giống Đài thơm 8 khi chăm sóc tốt đạt khoảng $7 - 9\\text{ tấn/ha}$ (không thể đạt tới $20\\text{ tấn/ha}$).\n' +
      '- **D. Đúng:** Theo SGK Sinh học 12 (KNTT, Bài 16), giống lúa lai 3 dòng **KC06-1** (do SSC chọn tạo) được trồng chủ yếu ở khu vực **Đồng bằng sông Cửu Long và Đông Nam Bộ**, cho năng suất cao **$8{,}5 - 10\\text{ tấn/ha}$**.\n' +
      '→ Có **$2$** ví dụ sai (**A và C**) → chọn **A (`2`)**. *(Lưu ý: Bản PDF gốc tr. 39 in lỗi nhãn phương án đầu tiên là "E. 2" thay vì "A. 2", đồng thời chỉ có 4 ví dụ nhưng phương án D lại là "5"; đã sửa đáp án về A và giữ needs_review để giáo viên đối chiếu trực tiếp SGK bản in của trường trước khi duyệt.)*' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần I, Câu 8 (tr. 39)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Đã kiểm định và sửa đáp án từ B (3) sang A (2) vì theo SGK Sinh học 12 KNTT Bài 16, giống lúa lai KC06-1 đúng là trồng chủ yếu ở ĐBSCL & Đông Nam Bộ với năng suất 8,5–10 tấn/ha (chỉ có ví dụ A và C sai). Giữ needs_review vì PDF gốc tr. 39 in lỗi nhãn "E. 2" thay cho "A. 2" và phương án D = "5" dù chỉ có 4 ví dụ.',
  },

  // Phần II: Trắc nghiệm đúng sai (3 câu)
  {
    id: 'SH12-B16-P2-01',
    lesson: 'sinh-bai-16',
    questionType: 'true_false',
    questionText:
      'Bệnh phenylketonuria (PKU) là một bệnh di truyền do thiếu enzyme cần thiết để chuyển hóa phenylalanine thành tyrosine. Đây là một bệnh hiếm gặp nhưng có thể gây ra những tác động nghiêm trọng nếu không được chẩn đoán và điều trị kịp thời. Các nhận định dưới đây là ĐÚNG hay SAI?',
    statements: {
      a: 'PKU là một bệnh di truyền do đột biến gene lặn gây ra.',
      b: 'Người bị PKU cần tuân thủ một chế độ ăn uống đặc biệt, giới hạn lượng phenylalanine trong khẩu phần để ngăn ngừa sự tích tụ phenylalanine.',
      c: 'PKU có thể được điều trị khỏi bằng thuốc một cách hiệu quả.',
      d: 'PKU có thể dẫn đến các vấn đề sức khỏe nghiêm trọng như thiệt hại não, khuyết tật và các vấn đề khác.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      '- **a) Đúng:** PKU do đột biến **gene lặn trên NST thường** làm thiếu hụt enzyme phenylalanine hydroxylase.\n' +
      '- **b) Đúng:** Phát hiện sớm ở trẻ sơ sinh và áp dụng chế độ ăn hạn chế tối đa phenylalanine giúp ngăn tích tụ chất độc trong máu và não.\n' +
      '- **c) Sai:** PKU là bệnh di truyền, hiện **không thể chữa khỏi hoàn toàn bằng thuốc** mà chủ yếu kiểm soát suốt đời thông qua chế độ dinh dưỡng.\n' +
      '- **d) Đúng:** Nếu không kiểm soát sớm, phenylalanine tích tụ gây tổn thương hệ thần kinh trung ương, thiểu năng trí tuệ nặng.' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần II, Câu 1 (tr. 39)',
  },
  {
    id: 'SH12-B16-P2-02',
    lesson: 'sinh-bai-16',
    questionType: 'true_false',
    questionText:
      'Bệnh galactosemia là một bệnh di truyền do thiếu hụt hoặc khó tiêu hóa galactose, một loại đường trong sữa và nhiều loại thực phẩm khác. Các nhận định dưới đây là ĐÚNG hay SAI?',
    statements: {
      a: 'Galactosemia là một bệnh di truyền do đột biến gene, thường là do thiếu enzyme cần thiết để phân huỷ galactose thành glucose.',
      b: 'Người mắc bệnh galactosemia cần tuân thủ chế độ ăn uống đặc biệt, loại bỏ các thực phẩm có chứa galactose để ngăn ngừa các biến chứng.',
      c: 'Bệnh galactosemia có thể được điều trị dứt điểm bằng cách thường xuyên bổ sung enzyme phân huỷ galactose trong thức ăn.',
      d: 'Galactosemia là một bệnh di truyền chỉ gặp ở trẻ em.',
    },
    correctAnswer: { a: true, b: true, c: false, d: false },
    explanation:
      '- **a) Đúng:** Galactosemia do đột biến gene lặn trên NST thường gây thiếu hụt enzyme chuyển hóa galactose (chủ yếu là GALT) thành glucose.\n' +
      '- **b) Đúng:** Biện pháp kiểm soát cốt lõi là loại bỏ sữa và các thực phẩm chứa lactose/galactose khỏi khẩu phần ăn.\n' +
      '- **c) Sai:** Enzyme chuyển hóa galactose hoạt động ở **bên trong tế bào** nên không thể điều trị dứt điểm chỉ bằng cách bổ sung enzyme qua đường ăn uống (bị tiêu hóa ở dạ dày – ruột).\n' +
      '- **d) Sai:** Đây là bệnh di truyền **tồn tại suốt đời** (được phát hiện từ sơ sinh nhưng bệnh nhân trưởng thành vẫn mang bệnh và phải kiêng ăn suốt đời).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần II, Câu 2 (tr. 39–40)',
  },
  {
    id: 'SH12-B16-P2-03',
    lesson: 'sinh-bai-16',
    questionType: 'true_false',
    questionText:
      'Dựa vào những thành tựu về chọn, tạo giống bằng các phương pháp lai hữu tính. Các nhận định dưới đây là ĐÚNG hay SAI?',
    statements: {
      a: 'Trong nông nghiệp, lai tạo giống cây trồng có thể tạo ra các giống mới chống chịu kém hơn đối với điều kiện khí hậu khắc nghiệt.',
      b: 'Công nghệ lai tạo giống đã thành công trong việc cải thiện năng suất và chất lượng giống cây trồng.',
      c: 'Thành tựu trong tạo giống cây trồng đã giúp cải thiện dinh dưỡng và giảm thiểu sử dụng thuốc trừ sâu hóa học.',
      d: 'Trong chọn giống vật nuôi, người ta có thể tạo ra những giống mới lượng cao và an toàn cho con người.',
    },
    correctAnswer: { a: false, b: true, c: true, d: true },
    explanation:
      '- **a) Sai:** Mục tiêu và thành tựu của lai tạo giống là tạo ra các giống mới **chống chịu tốt hơn** (chịu hạn, chịu mặn, kháng sâu bệnh...) trước điều kiện khí hậu khắc nghiệt.\n' +
      '- **b) Đúng:** Lai hữu tính tạo nhiều tổ hợp gene quý và ưu thế lai, giúp nâng cao rõ rệt năng suất và chất lượng nông sản.\n' +
      '- **c) Đúng:** Nhiều giống cây trồng mới giàu dinh dưỡng hơn và có khả năng kháng sâu bệnh tốt giúp giảm lượng thuốc trừ sâu hóa học.\n' +
      '- **d) Đúng:** Chọn tạo giống vật nuôi cho nhiều giống có năng suất, chất lượng cao (nhiều thịt, sữa, trứng) và an toàn cho người tiêu dùng. *(Giữ nguyên cụm "lượng cao" theo bản PDF gốc tr. 40.)*' +
      SYS_NOTE,
    difficulty: 'nhan_biet',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16, Phần II, Câu 3 (tr. 40)',
  },

  // Phần III: Trắc nghiệm trả lời ngắn (3 câu — lưu ý PDF tr. 40 xếp dưới Bài 16 nhưng nội dung thuộc Di truyền ngoài nhân Bài 15)
  {
    id: 'SH12-B16-P3-01',
    lesson: 'sinh-bai-16',
    questionType: 'short_answer',
    questionText:
      'Ở một loài thực vật, tính trạng màu sắc hoa do gene nằm trong tế bào chất quy định. Lấy hạt phấn của cây hoa đỏ thụ phấn cho cây hoa vàng (P), thu được F1. Cho F1 tự thụ phấn thu được F2. Theo lí thuyết, kiểu hình ở F2 thu được bao nhiêu phần trăm cây hoa vàng?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: '%',
      tolerance: 0,
      expectedNumber: 100,
      displayAnswer: '100',
    },
    correctAnswer: '100',
    explanation:
      '- Gene nằm trong **tế bào chất** nên di truyền hoàn toàn theo **dòng mẹ**.\n' +
      '- $P$: ♂ hoa đỏ $\\times$ ♀ hoa vàng $\\to F_1$: $100\\%$ cây **hoa vàng** (mang tế bào chất từ mẹ hoa vàng).\n' +
      '- Cho $F_1$ tự thụ phấn: ♂ hoa vàng $\\times$ ♀ hoa vàng $\\to F_2$: **$100\\%$ cây hoa vàng**.\n' +
      '*(Ghi chú: Câu hỏi này nằm ở phần Bài 16 tr. 40 trong đề cương PDF gốc nhưng kiểm tra kiến thức Di truyền ngoài nhân của Bài 15.)*' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16 (kiến thức Bài 15), Phần III, Câu 1 (tr. 40)',
  },
  {
    id: 'SH12-B16-P3-02',
    lesson: 'sinh-bai-16',
    questionType: 'short_answer',
    questionText:
      'Màu sắc hoa loa kèn (Lilium) do gene nằm trong tế bào chất qui định, trong đó hoa vàng trội so với hoa xanh. Lấy hạt phấn của cây hoa vàng thụ phấn cho cây hoa xanh được F1. Cho F1 tự thụ phấn tỉ lệ kiểu hình ở đời F2 là bao nhiêu phần trăm?',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: '%',
      tolerance: 0,
      expectedNumber: 100,
      displayAnswer: '100',
    },
    correctAnswer: '100',
    explanation:
      '- Vì tính trạng do **gene nằm trong tế bào chất** quy định nên di truyền theo dòng mẹ (không tuân theo quan hệ trội – lặn Mendel; dữ kiện "hoa vàng trội so với hoa xanh" là bẫy gây nhiễu).\n' +
      '- $P$: ♂ hoa vàng $\\times$ ♀ hoa xanh $\\to F_1$: $100\\%$ hoa xanh $\\xrightarrow{\\text{tự thụ phấn}} F_2$: **$100\\%$ hoa xanh** ($0\\%$ hoa vàng).\n' +
      '*(Lưu ý: Câu hỏi gốc trong PDF tr. 40 hỏi chung "tỉ lệ kiểu hình ở đời F2 là bao nhiêu phần trăm?" mà không nêu rõ hỏi tỉ lệ hoa xanh ($100\\%$) hay hoa vàng ($0\\%$), đồng thời nội dung thuộc Bài 15 nhưng đặt ở Bài 16; đã gắn needs_review để Admin duyệt.)*' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16 (kiến thức Bài 15), Phần III, Câu 2 (tr. 40)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Đề gốc PDF (tr. 40) hỏi "tỉ lệ kiểu hình ở đời F2 là bao nhiêu phần trăm?" nhưng thiếu tên kiểu hình cụ thể (hoa xanh = 100% hay hoa vàng = 0%), và câu hỏi có nội dung Di truyền ngoài nhân (Bài 15) nhưng xếp trong Bài 16. Cần Admin bổ sung rõ tên kiểu hình hoặc xác nhận đáp án.',
  },
  {
    id: 'SH12-B16-P3-03',
    lesson: 'sinh-bai-16',
    questionType: 'short_answer',
    questionText:
      'Có bao nhiêu phát biểu sau đây đúng với kết luận mà Correns đã rút ra từ kết quả thí nghiệm chứng minh gene ngoài nhân trên cây hoa phấn (Mirabilis jalapa)?\n(1) Gene tổng hợp diệp lục ở cây lá xanh là gene bình thường.\n(2) Cây lá trắng có gene bình thường quy định tổng hợp diệp lục.\n(3) Cây lá khảm có thể sinh ra cây con lá trắng.\n(4) Giao tử đực truyền gene cho cây con.\n(5) Cây con luôn nhận được tế bào chất từ cây bố.',
    shortAnswerConfig: {
      mode: 'calculation',
      unit: 'phát biểu đúng',
      tolerance: 0,
      expectedNumber: 2,
      displayAnswer: '2',
    },
    correctAnswer: '2',
    explanation:
      '- **(1) Đúng:** Cây lá xanh mang gene bình thường trên DNA lục lạp giúp tổng hợp diệp lục.\n' +
      '- **(2) Sai:** Cây lá trắng mang gene **đột biến** làm lục lạp mất khả năng tổng hợp diệp lục.\n' +
      '- **(3) Đúng:** Nhánh lá khảm có cả lục lạp xanh và lục lạp trắng phân chia ngẫu nhiên khi tạo noãn, tạo 3 loại noãn (xanh, trắng, khảm) nên có thể sinh cây con lá trắng.\n' +
      '- **(4) Sai:** Trong di truyền ngoài nhân ở cây hoa phấn, giao tử đực (hạt phấn) **không truyền** lục lạp/gene ngoài nhân cho đời con.\n' +
      '- **(5) Sai:** Cây con nhận tế bào chất từ **cây mẹ** (noãn).\n' +
      '→ Có **$2$** phát biểu đúng (**1 và 3**).' +
      SYS_NOTE,
    difficulty: 'thong_hieu',
    sourceRef: 'Đề cương HKI Sinh 12 (2026–2027) – Bài 16 (kiến thức Bài 15), Phần III, Câu 3 (tr. 40)',
  },
];
