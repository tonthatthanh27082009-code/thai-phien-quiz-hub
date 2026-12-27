/**
 * Build `data/seed-biology-essays.json` containing all 27 Biology 12 essays
 * extracted from `Đề cương HKI Sinh học 12 (2627) HS.pdf`.
 *
 * Uses the `self_check` step type so students write their own essay answer
 * and self-evaluate against the model solution & marking rubric (NEVER graded
 * wrong by rigid string equality).
 */
import fs from 'node:fs';
import path from 'node:path';

interface RubricCriterion {
  id: string;
  label: string;
  points: number;
}

interface BiologyEssayInput {
  id: string;
  lesson: `sinh-bai-${number}`;
  examRef: string;
  title: string;
  difficulty: 'nhan_biet' | 'thong_hieu' | 'van_dung';
  status?: 'draft' | 'published';
  media?: Array<{ url: string; alt: string; caption?: string }>;
  problemMd: string;
  hintMd: string;
  rubric: RubricCriterion[];
  displayAnswer: string;
  explanationMd: string;
  fullSolutionMd: string;
}

const SYS_FOOTER =
  '\n\n> *Lưu ý: Đáp án tham khảo và thang điểm tự chấm do hệ thống biên soạn và kiểm tra chéo theo SGK Sinh học 12 (Kết nối tri thức), chưa phải đáp án chính thức của nhà trường.*';

const ESSAYS: BiologyEssayInput[] = [
  // ==================== BÀI 1 (2 câu) ====================
  {
    id: 'SH12-TL-B01-01',
    lesson: 'sinh-bai-1',
    examRef: 'Bài 1 – Phần IV – Câu 1 (tr. 4)',
    title: 'Nguyên tắc bổ sung, nguyên tắc bán bảo toàn trong tái bản DNA và ý nghĩa',
    difficulty: 'thong_hieu',
    problemMd:
      'Hãy phát biểu nội dung nguyên tắc bổ sung và nguyên tắc bán bảo toàn trong quá trình tái bản DNA. Trình bày ý nghĩa của hai nguyên tắc này đối với sự ổn định thông tin di truyền.',
    hintMd:
      'Trình bày đủ 3 phần: (1) Nguyên tắc bổ sung (A–T, G–C), (2) Nguyên tắc bán bảo toàn (giữ lại 1 mạch cũ + tổng hợp 1 mạch mới), (3) Ý nghĩa đối với sự ổn định thông tin di truyền qua các thế hệ tế bào và cơ thể.',
    rubric: [
      { id: 'r1', label: 'Phát biểu đúng nguyên tắc bổ sung: mạch mới tổng hợp dựa trên mạch khuôn theo cặp A – T, G – C (và ngược lại)', points: 0.75 },
      { id: 'r2', label: 'Phát biểu đúng nguyên tắc bán bảo toàn: mỗi phân tử DNA con gồm 1 mạch cũ (từ DNA mẹ) và 1 mạch mới tổng hợp', points: 0.75 },
      { id: 'r3', label: 'Nêu đúng ý nghĩa: tạo 2 phân tử DNA con giống hệt nhau và giống DNA mẹ', points: 0.5 },
      { id: 'r4', label: 'Liên hệ vai trò: đảm bảo thông tin di truyền được sao chép chính xác và truyền đạt ổn định qua các thế hệ tế bào và cơ thể', points: 0.5 },
    ],
    displayAnswer: 'Nguyên tắc bổ sung (A–T, G–C), nguyên tắc bán bảo toàn (1 mạch cũ + 1 mạch mới) và ý nghĩa truyền đạt ổn định thông tin di truyền.',
    explanationMd:
      'Hai nguyên tắc nền tảng này phối hợp giúp quá trình nhân đôi tạo ra hai bản sao DNA hoàn toàn giống nhau và giống phân tử mẹ, giảm thiểu sai sót di truyền.',
    fullSolutionMd:
      '### 1. Nội dung hai nguyên tắc trong tái bản DNA\n' +
      '- **Nguyên tắc bổ sung:** Khi tổng hợp mạch polynucleotide mới dựa trên mạch khuôn của DNA mẹ, các nucleotide tự do từ môi trường nội bào liên kết với các nucleotide trên mạch khuôn theo nguyên tắc bắt cặp đặc hiệu: **A liên kết với T** (bằng 2 liên kết hydrogen), **G liên kết với C** (bằng 3 liên kết hydrogen) và ngược lại.\n' +
      '- **Nguyên tắc bán bảo toàn (giữ lại một nửa):** Trong mỗi phân tử DNA con được tạo thành có **một mạch là mạch cũ** của phân tử DNA mẹ ban đầu và **một mạch là mạch mới** được tổng hợp từ các nucleotide tự do của môi trường.\n\n' +
      '### 2. Ý nghĩa đối với sự ổn định thông tin di truyền\n' +
      '- Nhờ nguyên tắc bổ sung và bán bảo toàn, từ một phân tử DNA mẹ tạo ra **hai phân tử DNA con giống hệt nhau và giống hệt DNA mẹ** về trình tự nucleotide.\n' +
      '- Đảm bảo thông tin di truyền được nhân đôi chính xác và truyền đạt ổn định qua các thế hệ tế bào (nguyên phân) và các thế hệ cơ thể (giảm phân – thụ tinh), duy trì đặc trưng di truyền của loài.' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B01-02',
    lesson: 'sinh-bai-1',
    examRef: 'Bài 1 – Phần IV – Câu 2 (tr. 4)',
    title: 'Tên và vai trò của 4 loại thành phần/enzyme chính trong tái bản DNA ở sinh vật nhân sơ',
    difficulty: 'nhan_biet',
    problemMd:
      'Nêu tên và trình bày ngắn gọn vai trò của 4 loại thành phần/enzyme chính tham gia vào quá trình tái bản DNA ở sinh vật nhân sơ.',
    hintMd:
      'Liệt kê đủ 4 enzyme chủ chốt theo diễn biến: Helicase (tháo xoắn, cắt liên kết H) → RNA polymerase / Primase (tạo đoạn mồi 3\'-OH) → DNA polymerase (tổng hợp mạch mới theo chiều 5\' → 3\') → DNA ligase (nối các đoạn Okazaki).',
    rubric: [
      { id: 'r1', label: 'Enzyme tháo xoắn (Helicase): tháo xoắn và cắt đứt các liên kết hydrogen tách 2 mạch DNA tạo chạc chữ Y', points: 0.5 },
      { id: 'r2', label: 'Enzyme tạo đoạn mồi (Primase / RNA polymerase): tổng hợp đoạn mồi RNA có đầu 3\'-OH tự do', points: 0.5 },
      { id: 'r3', label: 'Enzyme DNA polymerase: kéo dài mạch polynucleotide mới theo chiều 5\' → 3\' theo nguyên tắc bổ sung (và có hoạt tính sửa sai)', points: 0.75 },
      { id: 'r4', label: 'Enzyme nối DNA ligase: xúc tác hình thành liên kết phosphodiester nối các đoạn Okazaki thành mạch hoàn chỉnh', points: 0.75 },
    ],
    displayAnswer: 'Helicase, Primase (RNA polymerase), DNA polymerase và DNA ligase cùng vai trò cụ thể của từng enzyme.',
    explanationMd:
      'Mỗi enzyme phụ trách một khâu chuyên biệt trong chạc chữ Y tái bản, phối hợp nhịp nhàng ở cả mạch dẫn đầu và mạch ra chậm.',
    fullSolutionMd:
      '### 4 loại enzyme/thành phần chính tham gia tái bản DNA ở sinh vật nhân sơ\n\n' +
      '1. **Enzyme tháo xoắn (Helicase):** Tháo xoắn phân tử DNA mạch kép, cắt đứt các liên kết hydrogen giữa hai mạch đơn để tách dần hai mạch làm khuôn, tạo chạc chữ Y.\n' +
      '2. **Enzyme tổng hợp đoạn mồi (Primase / RNA polymerase):** Tổng hợp một đoạn mồi RNA ngắn bổ sung với mạch khuôn nhằm cung cấp đầu **$3\'-\\text{OH}$ tự do** cho DNA polymerase bám vào khởi đầu tổng hợp.\n' +
      '3. **Enzyme DNA polymerase:** Xúc tác gắn các deoxyribonucleotide tự do vào đầu $3\'-\\text{OH}$ theo nguyên tắc bổ sung ($A-T, G-C$), kéo dài mạch polynucleotide mới theo chiều **$5\' \\to 3\'$** (đồng thời có chức năng loại bỏ đoạn mồi và kiểm tra, sửa sai).\n' +
      '4. **Enzyme nối (DNA ligase):** Hình thành liên kết cộng hóa trị phosphodiester nối các đoạn Okazaki trên mạch tổng hợp gián đoạn lại với nhau thành một mạch DNA hoàn chỉnh.' +
      SYS_FOOTER,
  },

  // ==================== BÀI 2 (2 câu) ====================
  {
    id: 'SH12-TL-B02-01',
    lesson: 'sinh-bai-2',
    examRef: 'Bài 2 – Phần IV – Câu 1 (tr. 8)',
    title: 'Sơ đồ dòng truyền thông tin di truyền ở cấp độ phân tử và vai trò phiên mã ngược',
    difficulty: 'thong_hieu',
    problemMd:
      'Vẽ sơ đồ và giải thích sơ đồ dòng truyền thông tin di truyền ở cấp độ phân tử (DNA → RNA → Protein → Tính trạng). Nêu vai trò của quá trình phiên mã ngược.',
    hintMd:
      'Gồm sơ đồ có mũi tên tự tái bản của DNA, mũi tên phiên mã (DNA → RNA), phiên mã ngược (RNA → DNA), dịch mã (RNA → Protein) → Tính trạng; giải thích từng mũi tên; và nêu rõ vai trò phiên mã ngược ở retrovirus (HIV), vi khuẩn/nhân thực (telomerase) và công nghệ gene (tạo cDNA).',
    rubric: [
      { id: 'r1', label: 'Trình bày đúng sơ đồ dòng truyền thông tin di truyền (tái bản DNA, phiên mã, phiên mã ngược, dịch mã, biểu hiện tính trạng)', points: 0.75 },
      { id: 'r2', label: 'Giải thích đúng các quá trình: tái bản truyền TT qua các thế hệ; phiên mã truyền TT sang mRNA; dịch mã tổng hợp chuỗi polypeptide/protein quy định tính trạng', points: 1.0 },
      { id: 'r3', label: 'Nêu đúng bản chất phiên mã ngược: tổng hợp cDNA từ khuôn RNA nhờ enzyme reverse transcriptase', points: 0.5 },
      { id: 'r4', label: 'Nêu được vai trò thực tiễn/sinh học của phiên mã ngược (nhân lên của retrovirus như HIV, kéo dài đầu mút telomere, ứng dụng tạo cDNA/RT-PCR)', points: 0.75 },
    ],
    displayAnswer: 'Sơ đồ DNA ⇄ RNA → Protein → Tính trạng, giải thích các cơ chế và vai trò của phiên mã ngược.',
    explanationMd:
      'Học thuyết trung tâm mở rộng gồm cả dòng truyền thuận (DNA → RNA → Protein) lẫn dòng phiên mã ngược (RNA → DNA).',
    fullSolutionMd:
      '### 1. Sơ đồ dòng truyền thông tin di truyền ở cấp độ phân tử\n\n' +
      '$$\\text{DNA} \\underset{\\text{Phiên mã ngược}}{\\overset{\\text{Phiên mã}}{\\rightleftharpoons}} \\text{mRNA} \\xrightarrow{\\text{Dịch mã}} \\text{Chuỗi polypeptide (Protein)} \\longrightarrow \\text{Tính trạng}$$\n' +
      '*(Kèm vòng lặp tự tái bản tại DNA: $\\text{DNA} \\xrightarrow{\\text{Tái bản}} \\text{DNA}$.)*\n\n' +
      '### 2. Giải thích sơ đồ\n' +
      '- **Tái bản DNA:** Truyền đạt nguyên vẹn thông tin di truyền từ thế hệ tế bào mẹ sang tế bào con.\n' +
      '- **Phiên mã ($\\text{DNA} \\to \\text{mRNA}$):** Thông tin mã hóa trên mạch khuôn của gene (DNA) được sao chép sang phân tử mRNA theo nguyên tắc bổ sung.\n' +
      '- **Dịch mã ($\\text{mRNA} \\to \\text{Protein}$):** Trình tự các codon trên mRNA được ribosome và tRNA dịch thành trình tự các amino acid trong chuỗi polypeptide.\n' +
      '- **Protein $\\to$ Tính trạng:** Protein sau khi hoàn thiện cấu trúc bậc cao thực hiện chức năng cấu trúc, xúc tác (enzyme), vận chuyển, bảo vệ... biểu hiện thành các tính trạng cụ thể của cơ thể.\n\n' +
      '### 3. Vai trò của quá trình phiên mã ngược\n' +
      '- **Trong tự nhiên:**\n' +
      '  - Giúp các **retrovirus** (có vật chất di truyền là RNA như HIV) tổng hợp mạch DNA bổ sung (cDNA) từ khuôn RNA nhờ enzyme *reverse transcriptase* để cài xen vào hệ gene tế bào chủ và nhân lên.\n' +
      '  - Ở sinh vật nhân thực, enzyme **telomerase** sử dụng khuôn RNA để tổng hợp bổ sung đoạn lặp DNA ở đầu mút NST (telomere), chống ngắn dần NST sau các lần phân bào; tham gia hoạt động của các yếu tố di truyền vận động (retrotransposon).\n' +
      '- **Trong y học và công nghệ sinh học:** Ứng dụng tổng hợp **cDNA** không chứa intron từ mRNA của sinh vật nhân thực để chuyển vào vi khuẩn sản xuất protein tái tổ hợp, và ứng dụng trong kĩ thuật **RT-PCR** chẩn đoán virus RNA.' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B02-02',
    lesson: 'sinh-bai-2',
    examRef: 'Bài 2 – Phần IV – Câu 2 (tr. 8)',
    title: 'So sánh quá trình phiên mã ở sinh vật nhân sơ và sinh vật nhân thực',
    difficulty: 'thong_hieu',
    problemMd:
      'Phân tích những điểm khác biệt căn bản giữa quá trình phiên mã ở sinh vật nhân sơ và sinh vật nhân thực về: vị trí xảy ra, cơ chế biến đổi mRNA sau phiên mã và mối quan hệ không - thời gian giữa phiên mã với dịch mã.',
    hintMd:
      'Kẻ bảng hoặc phân tích rõ 3 tiêu chí đề bài yêu cầu: (1) Vị trí xảy ra, (2) Chế biến mRNA sau phiên mã (có cắt intron – nối exon, gắn mũ 5\' và đuôi poly-A hay không), (3) Phiên mã và dịch mã xảy ra đồng thời hay tách biệt không gian – thời gian.',
    rubric: [
      { id: 'r1', label: 'Vị trí xảy ra: nhân sơ ở vùng nhân/tế bào chất; nhân thực chủ yếu trong nhân tế bào (và trong ti thể, lục lạp)', points: 0.75 },
      { id: 'r2', label: 'Biến đổi mRNA sau phiên mã: nhân sơ dùng trực tiếp làm khuôn dịch mã (gene không phân mảnh); nhân thực tạo tiền mRNA rồi cắt intron, nối exon, gắn mũ 5\' và đuôi poly-A tạo mRNA trưởng thành', points: 1.0 },
      { id: 'r3', label: 'Mối quan hệ không – thời gian với dịch mã: nhân sơ diễn ra đồng thời (chưa phiên mã xong đã dịch mã); nhân thực tách biệt không gian (nhân vs TBC) và thời gian (phiên mã và chế biến xong mới ra TBC dịch mã)', points: 1.0 },
    ],
    displayAnswer: 'Khác biệt về vị trí (TBC vs nhân), xử lí mRNA (không cắt intron vs cắt intron nối exon), và quan hệ với dịch mã (đồng thời vs tách biệt).',
    explanationMd:
      'Sự xuất hiện màng nhân và cấu trúc gene phân mảnh (exon – intron) ở sinh vật nhân thực là nguyên nhân cốt lõi tạo nên cả 3 điểm khác biệt này.',
    fullSolutionMd:
      '### So sánh quá trình phiên mã ở sinh vật nhân sơ và sinh vật nhân thực\n\n' +
      '| Tiêu chí | Sinh vật nhân sơ | Sinh vật nhân thực |\n' +
      '|---|---|---|\n' +
      '| **1. Vị trí xảy ra** | Diễn ra tại **vùng nhân / tế bào chất** (do chưa có màng nhân ngăn cách). | Diễn ra chủ yếu **trong nhân tế bào** (ngoài ra còn có ở ti thể và lục lạp). |\n' +
      '| **2. Biến đổi mRNA sau phiên mã** | **Không cần chế biến cắt nối:** Gene không phân mảnh nên mRNA sau phiên mã được dùng trực tiếp làm khuôn cho dịch mã. | **Có chế biến phức tạp:** Gene phân mảnh nên tạo tiền mRNA (pre-mRNA), sau đó **cắt bỏ các đoạn intron, nối các đoạn exon** (có thể nối theo nhiều cách tạo nhiều mRNA trưởng thành), đồng thời gắn mũ $5\'$ và đuôi poly-A ở đầu $3\'$. |\n' +
      '| **3. Mối quan hệ không – thời gian với dịch mã** | **Diễn ra đồng thời:** Không có màng nhân nên khi mRNA đang được phiên mã dở dang, ribosome đã có thể bám vào đầu $5\'$ để tiến hành dịch mã ngay lập tức. | **Tách biệt về không gian và thời gian:** Phiên mã và hoàn thiện mRNA diễn ra trong nhân; sau khi trưởng thành, mRNA mới đi qua lỗ màng nhân ra tế bào chất để thực hiện dịch mã. |' +
      SYS_FOOTER,
  },

  // ==================== BÀI 3 (2 câu) ====================
  {
    id: 'SH12-TL-B03-01',
    lesson: 'sinh-bai-3',
    examRef: 'Bài 3 – Phần IV – Câu 1 (tr. 10)',
    title: 'Cấu trúc operon lac và gene điều hòa ở E. coli; chức năng từng thành phần',
    difficulty: 'nhan_biet',
    problemMd:
      'Vẽ sơ đồ cấu trúc của operon lac và gene điều hoà ở vi khuẩn E. coli. Nêu chức năng của mỗi thành phần cấu tạo nên operon lac?',
    hintMd:
      'Nhớ rõ: gene điều hòa lacI nằm NGOÀI operon lac! Bên trong operon lac gồm đúng 3 thành phần: vùng khởi động P, vùng vận hành O và cụm 3 gene cấu trúc lacZ, lacY, lacA.',
    rubric: [
      { id: 'r1', label: 'Vẽ đúng thứ tự sơ đồ: [Gene điều hòa lacI] --- [Operon lac: P – O – lacZ – lacY – lacA] và chỉ rõ lacI không thuộc operon lac', points: 0.75 },
      { id: 'r2', label: 'Nêu đúng chức năng vùng khởi động P (Promoter): nơi RNA polymerase bám vào và khởi đầu phiên mã', points: 0.5 },
      { id: 'r3', label: 'Nêu đúng chức năng vùng vận hành O (Operator): trình tự nucleotide đặc biệt nơi protein ức chế bám vào ngăn cản phiên mã', points: 0.5 },
      { id: 'r4', label: 'Nêu đúng chức năng nhóm gene cấu trúc (lacZ, lacY, lacA): mã hóa các enzyme tham gia vận chuyển và phân giải đường lactose', points: 0.75 },
    ],
    displayAnswer: 'Sơ đồ lacI | [P - O - lacZ - lacY - lacA] và chức năng của P, O, nhóm gene lacZ, lacY, lacA (kèm lưu ý lacI nằm ngoài operon).',
    explanationMd:
      'Lỗi phổ biến nhất của học sinh là gộp nhầm gene điều hòa lacI vào trong thành phần của operon lac — hãy phân tách thật rõ trên sơ đồ.',
    fullSolutionMd:
      '### 1. Sơ đồ cấu trúc gene điều hòa và operon *lac* ở *E. coli*\n\n' +
      '```text\n' +
      '┌──────────────────┐        ┌───────────────────────────────────────────────────┐\n' +
      '│  Gene điều hòa   │  ───►  │                    OPERON LAC                     │\n' +
      '│      (lacI)      │        │  [ P ] ── [ O ] ── [ lacZ ] ── [ lacY ] ── [ lacA ]│\n' +
      '└──────────────────┘        └───────────────────────────────────────────────────┘\n' +
      '(Nằm ngoài operon lac)\n' +
      '```\n\n' +
      '### 2. Chức năng các thành phần cấu tạo nên operon *lac*\n' +
      '1. **Vùng khởi động P (Promoter):** Là trình tự nucleotide đặc biệt nơi **RNA polymerase nhận biết, bám vào và khởi đầu phiên mã** các gene cấu trúc.\n' +
      '2. **Vùng vận hành O (Operator):** Là trình tự nucleotide nằm giữa P và nhóm gene cấu trúc, nơi **protein ức chế** (do *lacI* mã hóa) bám vào để ngăn cản RNA polymerase trượt qua, làm tắt phiên mã khi môi trường không có lactose.\n' +
      '3. **Nhóm gene cấu trúc (*lacZ, lacY, lacA*):** Cùng nằm dưới sự điều khiển của một vùng P và O chung, mã hóa các enzyme tham gia vận chuyển và chuyển hóa đường lactose (*lacZ*: $\\beta$-galactosidase phân giải lactose; *lacY*: permease vận chuyển lactose qua màng; *lacA*: transacetylase khử độc/chuyển nhóm acetyl).\n\n' +
      '*(Lưu ý bổ sung: **Gene điều hòa lacI** không thuộc operon lac, có vùng khởi động riêng và tổng hợp protein ức chế điều hòa hoạt động của operon lac.)*' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B03-02',
    lesson: 'sinh-bai-3',
    examRef: 'Bài 3 – Phần IV – Câu 2 (tr. 10)',
    title: 'Cơ chế tế bào đóng/mở các gene đúng thời điểm và tạo đúng lượng sản phẩm cần thiết',
    difficulty: 'thong_hieu',
    problemMd:
      'Trong mỗi tế bào có hàng chục nghìn gene nhưng tại mỗi thời điểm chỉ một số gene hoạt động. Làm thế nào tế bào có thể đóng/mở các gene nhất định đúng thời điểm, tạo ra đúng lượng sản phẩm tế bào cần?',
    hintMd:
      'Giải thích qua khái niệm điều hòa biểu hiện gene, các nhân tố tín hiệu bên trong/bên ngoài tế bào, các protein điều hòa (ức chế / hoạt hóa) tương tác với vùng điều hòa của gene, và các mức độ điều hòa (trước phiên mã, phiên mã, sau phiên mã, dịch mã, sau dịch mã).',
    rubric: [
      { id: 'r1', label: 'Nêu được cơ chế cốt lõi là điều hòa biểu hiện gene (kiểm soát thời điểm, vị trí và lượng sản phẩm mRNA/protein của từng gene)', points: 0.75 },
      { id: 'r2', label: 'Giải thích cơ chế đóng/mở: các tín hiệu nội bào/ngoại bào (hormone, chất cảm ứng như lactose, nhân tố phiên mã) tương tác với protein điều hòa gắn vào vùng điều hòa (P, O, enhancer...) để bật hoặc tắt phiên mã', points: 1.0 },
      { id: 'r3', label: 'Nêu được sự điều hòa có thể xảy ra ở nhiều mức độ khác nhau (đóng/tháo xoắn chromatin, phiên mã, xử lí mRNA, dịch mã và sau dịch mã)', points: 0.75 },
      { id: 'r4', label: 'Nêu ý nghĩa: giúp tế bào tiết kiệm năng lượng, biệt hóa chuyên hóa chức năng và thích nghi linh hoạt với môi trường', points: 0.5 },
    ],
    displayAnswer: 'Nhờ cơ chế điều hòa biểu hiện gene thông qua tín hiệu và protein điều hòa ở nhiều mức độ (chủ yếu mức phiên mã).',
    explanationMd:
      'Mọi tế bào sinh dưỡng đều có hệ gene giống nhau nhưng chỉ "bật" tập hợp gene phù hợp chức năng và nhu cầu từng thời điểm nhờ hệ thống điều hòa biểu hiện gene.',
    fullSolutionMd:
      '### Cơ chế đóng/mở gene đúng thời điểm và đúng lượng sản phẩm\n\n' +
      'Tế bào thực hiện được điều này nhờ **cơ chế điều hòa biểu hiện gene**:\n\n' +
      '1. **Tiếp nhận tín hiệu điều hòa:** Các tín hiệu từ môi trường ngoài (như sự có mặt của đường lactose ở *E. coli*, ánh sáng, nhiệt độ) hoặc từ bên trong cơ thể (hormone, nhân tố tăng trưởng, giai đoạn phát triển) truyền thông tin vào tế bào.\n' +
      '2. **Đóng/mở gene nhờ tương tác giữa protein điều hòa và vùng điều hòa DNA:**\n' +
      '   - Khi cần **tắt gene (đóng):** Protein ức chế liên kết vào vùng vận hành (ở nhân sơ) hoặc chromatin đóng xoắn chặt, thiếu yếu tố phiên mã hoạt hóa (ở nhân thực) làm RNA polymerase không phiên mã được.\n' +
      '   - Khi cần **bật gene (mở):** Chất cảm ứng làm bất hoạt protein ức chế (như allolactose ở operon *lac*) hoặc các yếu tố phiên mã hoạt hóa gắn vào vùng khởi động/vùng tăng cường giúp RNA polymerase khởi đầu phiên mã.\n' +
      '3. **Điều chỉnh chính xác lượng sản phẩm ở nhiều mức độ:** Đặc biệt ở sinh vật nhân thực, tế bào kiểm soát ở nhiều khâu: mức độ đóng/tháo xoắn nhiễm sắc thể (trước phiên mã), tốc độ phiên mã, xử lí và tuổi thọ của mRNA (sau phiên mã), tốc độ dịch mã và biến đổi/phân giải protein (sau dịch mã).\n' +
      '4. **Ý nghĩa:** Giúp tế bào tiết kiệm vật chất và năng lượng, thực hiện biệt hóa tạo các mô/cơ quan chuyên hóa (tế bào thần kinh, tế bào cơ, tế bào tuyến tụy...) và thích nghi nhanh với biến đổi môi trường.' +
      SYS_FOOTER,
  },

  // ==================== BÀI 4 (2 câu — Câu 2 draft do thiếu bảng trong PDF) ====================
  {
    id: 'SH12-TL-B04-01',
    lesson: 'sinh-bai-4',
    examRef: 'Bài 4 – Phần IV – Câu 1 (tr. 12)',
    title: 'Phân tích sơ đồ và cơ chế phát sinh đột biến thay thế G–C thành A–T do Guanine dạng hiếm (G*)',
    difficulty: 'thong_hieu',
    problemMd:
      'Phân tích sơ đồ và cơ chế phát sinh đột biến thay thế cặp G-C thành cặp A-T do sự kết cặp nhầm của base nitrogen dạng hiếm Guanine (G*).',
    hintMd:
      'Viết đúng sơ đồ qua 2 lần tái bản DNA: G–C (chuyển dạng hiếm G*–C) → Lần tái bản 1: tạo G*–T (tiền đột biến) và G–C → Lần tái bản 2: từ G*–T tạo ra cặp đột biến A–T!',
    rubric: [
      { id: 'r1', label: 'Nêu nguyên nhân: base Guanine dạng hiếm (G*) có vị trí liên kết hydrogen bị thay đổi nên bắt cặp bổ sung sai với Thymine (T) thay vì Cytosine (C)', points: 0.75 },
      { id: 'r2', label: 'Vẽ đúng sơ đồ 2 lần tái bản: G*–C → (lần 1) G*–T → (lần 2) A–T', points: 1.0 },
      { id: 'r3', label: 'Phân tích đúng vai trò từng lần tái bản: lần 1 tạo cặp tiền đột biến G*–T; lần 2 mạch chứa T làm khuôn gắn với A tạo cặp đột biến bền vững A–T', points: 0.75 },
    ],
    displayAnswer: 'Sơ đồ: G–C (G*–C) → Lần tái bản 1: G*–T (tiền đột biến) → Lần tái bản 2: A–T (đột biến thay thế G–C thành A–T).',
    explanationMd:
      'Cần tối thiểu 2 lần tái bản DNA liên tiếp để một sai sót bắt cặp của base hiếm chuyển thành một cặp nucleotide đột biến cố định trên cả 2 mạch.',
    fullSolutionMd:
      '### 1. Nguyên nhân phân tử\n' +
      'Trong quá trình tái bản DNA, các base nitrogen đôi khi tồn tại ở **dạng hiếm (hỗ biến)** có vị trí liên kết hydrogen bị thay đổi. Guanine dạng hiếm (**$G^*$**) không bắt cặp với C mà kết cặp nhầm với **Thymine (T)**.\n\n' +
      '### 2. Sơ đồ cơ chế phát sinh qua 2 lần tái bản DNA\n\n' +
      '$$\\text{G}^* - \\text{C} \\xrightarrow{\\text{Tái bản lần 1}} \\text{G}^* - \\text{T}\\ \\text{(tiền đột biến)} \\xrightarrow{\\text{Tái bản lần 2}} \\text{A} - \\text{T}\\ \\text{(đột biến)}$$\n\n' +
      '### 3. Phân tích diễn biến từng lần tái bản\n' +
      '- **Trước tái bản:** Cặp $G - C$ bình thường có Guanine chuyển thành dạng hiếm $G^*$.\n' +
      '- **Lần tái bản thứ nhất:** Hai mạch DNA tách nhau. Mạch mang $C$ bắt cặp bình thường với $G$ tạo lại $G - C$. Mạch mang **$G^*$** bắt cặp nhầm với **$T$** tạo ra phân tử DNA mang cặp **$G^* - T$** (dạng **tiền đột biến**).\n' +
      '- **Lần tái bản thứ hai:** Ở phân tử mang $G^* - T$, mạch mang **$T$** làm khuôn bắt cặp đúng nguyên tắc bổ sung với **$A$**, tạo ra cặp **$A - T$** hoàn chỉnh trên cả hai mạch → phát sinh đột biến thay thế cặp **$G - C$ thành cặp $A - T$**.' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B04-02',
    lesson: 'sinh-bai-4',
    examRef: 'Bài 4 – Phần IV – Câu 2 (tr. 12) [Thiếu bảng tiêu chí trong PDF]',
    title: 'Phân biệt đột biến thay thế 1 cặp nucleotide và đột biến mất 1 cặp nucleotide',
    difficulty: 'thong_hieu',
    status: 'draft',
    problemMd:
      '(NT5) Phân biệt đột biến thay thế 1 cặp nucleotide và đột biến mất 1 cặp nucleotide trong vùng mã hóa của gene cấu trúc theo các tiêu chí trong bảng sau. Dạng nào thường gây hậu quả nghiêm trọng hơn? Vì sao?\n\n> *Lưu ý biên tập: Bản PDF đề cương gốc (tr. 12) nhắc "theo các tiêu chí trong bảng sau" nhưng bị thiếu bảng tiêu chí. Bài đang để ở trạng thái Bản nháp (Draft) để Admin bổ sung bảng tiêu chí chính thức của tổ Sinh học trước khi xuất bản cho học sinh.*',
    hintMd:
      'So sánh trên các tiêu chí kinh điển: chiều dài/số lượng nucleotide, số bộ ba (codon) bị ảnh hưởng, mức độ biến đổi chuỗi polypeptide và giải thích vì sao mất 1 cặp nucleotide gây dịch khung đọc nên thường nghiêm trọng hơn.',
    rubric: [
      { id: 'r1', label: 'So sánh đúng biến đổi cấu trúc DNA: thay thế giữ nguyên số nu và chiều dài; mất 1 cặp giảm 2 nu và ngắn đi 3,4 Å', points: 0.75 },
      { id: 'r2', label: 'So sánh ảnh hưởng lên bộ ba mRNA: thay thế chỉ ảnh hưởng tối đa 1 bộ ba tại điểm đột biến; mất 1 cặp làm dịch khung đọc từ vị trí đột biến đến cuối gene', points: 0.75 },
      { id: 'r3', label: 'So sánh ảnh hưởng lên chuỗi polypeptide: thay thế có thể không đổi (đồng nghĩa), đổi 1 amino acid hoặc cắt ngắn (vô nghĩa); mất 1 cặp làm thay đổi hàng loạt amino acid hoặc xuất hiện mã kết thúc sớm', points: 0.75 },
      { id: 'r4', label: 'Kết luận đúng: mất 1 cặp nucleotide thường gây hậu quả nghiêm trọng hơn vì gây đột biến dịch khung đọc', points: 0.75 },
    ],
    displayAnswer: 'Bảng so sánh thay thế vs mất 1 cặp nu và giải thích mất 1 cặp gây dịch khung đọc nên thường nghiêm trọng hơn.',
    explanationMd:
      'Trạng thái hiện tại là Draft vì PDF gốc thiếu bảng tiêu chí; lời giải dưới đây sử dụng bộ tiêu chí tiêu chuẩn của SGK Sinh học 12.',
    fullSolutionMd:
      '### 1. Bảng so sánh tham khảo (theo tiêu chí chuẩn SGK Sinh học 12)\n\n' +
      '| Tiêu chí so sánh | Đột biến thay thế 1 cặp nucleotide | Đột biến mất 1 cặp nucleotide |\n' +
      '|---|---|---|\n' +
      '| **Số lượng nucleotide & chiều dài gene** | Không thay đổi ($\\Delta N = 0, \\Delta L = 0$). | Giảm $2$ nucleotide, chiều dài giảm $3{,}4\\text{ \\AA}$. |\n' +
      '| **Số liên kết hydrogen** | Không đổi (nếu A–T $\\leftrightarrow$ T–A hoặc G–C $\\leftrightarrow$ C–G) hoặc tăng/giảm $1$ liên kết H (nếu A–T $\\leftrightarrow$ G–C). | Giảm $2$ (mất A–T) hoặc giảm $3$ liên kết hydrogen (mất G–C). |\n' +
      '| **Ảnh hưởng lên bộ ba trên mRNA** | Chỉ làm thay đổi **tối đa 1 bộ ba** tại vị trí xảy ra đột biến. | Làm **dịch khung đọc mã di truyền** từ vị trí đột biến cho đến cuối gene, làm thay đổi toàn bộ các bộ ba phía sau. |\n' +
      '| **Ảnh hưởng lên chuỗi polypeptide** | Có thể không đổi (do tính thoái hóa), đổi tối đa $1$ amino acid, hoặc xuất hiện bộ ba kết thúc sớm. | Làm thay đổi hàng loạt amino acid từ vị trí đột biến trở về sau hoặc xuất hiện mã kết thúc sớm làm mất chức năng protein. |\n\n' +
      '### 2. Dạng nào thường gây hậu quả nghiêm trọng hơn? Vì sao?\n' +
      '- **Đột biến mất 1 cặp nucleotide** thường gây hậu quả nghiêm trọng hơn.\n' +
      '- **Giải thích:** Mất 1 cặp nucleotide làm **dịch khung đọc (frameshift)** kể từ điểm đột biến trở về cuối gene, làm sai lệch gần như toàn bộ trình tự amino acid của chuỗi polypeptide (hoặc tạo mã kết thúc sớm), dẫn tới protein mất hoàn toàn cấu trúc và chức năng sinh học. Trong khi đó, thay thế 1 cặp nucleotide chỉ ảnh hưởng tối đa 1 bộ ba (thậm chí không đổi amino acid nhờ tính thoái hóa của mã di truyền).' +
      SYS_FOOTER,
  },

  // ==================== BÀI 5 (2 câu) ====================
  {
    id: 'SH12-TL-B05-01',
    lesson: 'sinh-bai-5',
    examRef: 'Bài 5 – Phần IV – Câu 1 (tr. 16)',
    title: 'Một số thành tựu của công nghệ tạo động vật biến đổi gene',
    difficulty: 'nhan_biet',
    problemMd: 'Nêu một số thành tựu của công nghệ tạo động vật biến đổi gene.',
    hintMd:
      'Kể ít nhất 3–4 ví dụ tiêu biểu theo SGK Sinh học 12 (KNTT): cừu biến đổi gene sản xuất protein người trong sữa, bò/dê chuyển gene tạo dược phẩm/tơ nhện, cá hồi chuyển gene hormone sinh trưởng lớn nhanh, chuột chuyển gene phục vụ nghiên cứu y học...',
    rubric: [
      { id: 'r1', label: 'Nêu thành tựu trong y dược: cừu/dê/bò biến đổi gene tiết protein dược phẩm người trong sữa (antithrombin, yếu tố đông máu, alpha-1-antitrypsin...)', points: 0.75 },
      { id: 'r2', label: 'Nêu thành tựu trong chăn nuôi – thủy sản: cá hồi chuyển gene hormone sinh trưởng có tốc độ lớn nhanh hơn nhiều lần', points: 0.75 },
      { id: 'r3', label: 'Nêu thành tựu tạo vật liệu/nghiên cứu: dê biến đổi gene tổng hợp protein tơ nhện trong sữa, chuột chuyển gene mô hình nghiên cứu bệnh người, lợn biến đổi gene phục vụ ghép tạng', points: 0.75 },
      { id: 'r4', label: 'Trình bày mạch lạc, đúng khái niệm động vật biến đổi gene (khác với nhân bản vô tính cừu Dolly)', points: 0.25 },
    ],
    displayAnswer: 'Các thành tựu động vật biến đổi gene trong y dược (cừu/dê tạo dược phẩm trong sữa), nông nghiệp – thủy sản (cá hồi lớn nhanh) và nghiên cứu y sinh.',
    explanationMd:
      'Tránh nhầm lẫn cừu Dolly (thành tựu nhân bản vô tính bằng công nghệ tế bào) với cừu chuyển gene (thành tựu công nghệ gene).',
    fullSolutionMd:
      '### Một số thành tựu tiêu biểu của công nghệ tạo động vật biến đổi gene\n\n' +
      '1. **Trong y học và dược phẩm:**\n' +
      '   - Tạo **cừu, dê, bò biến đổi gene** mang gene mã hóa protein người (như yếu tố đông máu, *antithrombin*, *alpha-1-antitrypsin*, *lactoferrin*...) được biểu hiện và thu tách dễ dàng từ sữa để làm thuốc chữa bệnh.\n' +
      '   - Tạo **chuột biến đổi gene** (chuyển gene bệnh người hoặc bất hoạt gene) làm mô hình nghiên cứu cơ chế bệnh ung thư, Alzheimer, đái tháo đường và thử nghiệm thuốc mới.\n' +
      '   - Nghiên cứu tạo **lợn biến đổi gene** giảm phản ứng thải ghép để hướng tới cấy ghép nội tạng cho người.\n' +
      '2. **Trong chăn nuôi và nuôi trồng thủy sản:**\n' +
      '   - Tạo **cá hồi biến đổi gene** (AquAdvantage) được chuyển gene quy định hormone sinh trưởng từ cá hồi Chinook giúp cá phát triển nhanh gấp nhiều lần, rút ngắn thời gian nuôi.\n' +
      '   - Tạo giống vật nuôi có năng suất thịt/sữa cao, tăng hàm lượng dinh dưỡng hoặc kháng bệnh tốt hơn.\n' +
      '3. **Trong công nghiệp vật liệu sinh học:**\n' +
      '   - Tạo **dê biến đổi gene** mang gene tơ nhện sản xuất protein tơ nhện siêu bền trong sữa ứng dụng trong y tế và công nghiệp.' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B05-02',
    lesson: 'sinh-bai-5',
    examRef: 'Bài 5 – Phần IV – Câu 2 (tr. 16)',
    title: 'Lợi ích và nguy cơ, rủi ro chủ yếu của sinh vật và sản phẩm biến đổi gene',
    difficulty: 'thong_hieu',
    problemMd:
      'Việc sản xuất, sử dụng sinh vật biến đổi gene và sản phẩm biến đổi gene đã đem lại lợi ích và nguy cơ, rủi ro chủ yếu nào?',
    hintMd:
      'Chia rõ 2 mục cân bằng: (1) Lợi ích (năng suất, dinh dưỡng, giảm thuốc trừ sâu, dược phẩm giá rẻ) và (2) Nguy cơ, rủi ro tiềm ẩn (sức khỏe/dị ứng, phát tán gene lạ/mất đa dạng sinh học, xuất hiện sâu bệnh kháng thuốc, đạo đức sinh học).',
    rubric: [
      { id: 'r1', label: 'Nêu lợi ích nông nghiệp – lương thực: tăng năng suất, chất lượng dinh dưỡng (lúa gạo vàng giàu tiền vitamin A), chống chịu sâu bệnh/hạn/mặn, giảm thuốc bảo vệ thực vật', points: 0.75 },
      { id: 'r2', label: 'Nêu lợi ích y học – công nghiệp: sản xuất dược phẩm (insulin, vaccine, hormone) quy mô lớn, chi phí thấp', points: 0.5 },
      { id: 'r3', label: 'Nêu nguy cơ sinh thái – môi trường: phát tán phấn hoa/gene lạ sang loài hoang dại, tạo "siêu cỏ dại"/sâu bệnh kháng độc tố, ảnh hưởng loài không mục tiêu và giảm đa dạng sinh học', points: 0.75 },
      { id: 'r4', label: 'Nêu nguy cơ sức khỏe & kinh tế – xã hội: nguy cơ dị ứng từ protein lạ, vấn đề kháng kháng sinh (gene đánh dấu), phụ thuộc nguồn giống bản quyền và tranh luận đạo đức sinh học', points: 0.5 },
    ],
    displayAnswer: 'Trình bày song song lợi ích (an ninh lương thực, giảm thuốc hóa học, y dược) và rủi ro (sinh thái, sức khỏe, đa dạng sinh học, đạo đức).',
    explanationMd:
      'Cần đánh giá khách quan hai mặt và nhấn mạnh vai trò kiểm định an toàn sinh học nghiêm ngặt trước khi thương mại hóa.',
    fullSolutionMd:
      '### 1. Lợi ích chủ yếu\n' +
      '- **Nông nghiệp và an ninh lương thực:** Tạo giống cây trồng, vật nuôi năng suất cao, rút ngắn thời gian sinh trưởng, chống chịu điều kiện bất lợi (hạn, mặn, thuốc diệt cỏ) và kháng sâu bệnh (như bông/ngô Bt), giúp **giảm lượng thuốc bảo vệ thực vật hóa học**.\n' +
      '- **Cải thiện dinh dưỡng:** Tăng giá trị dinh dưỡng của nông sản (ví dụ *gạo vàng – Golden Rice* giàu $\\beta$-carotene tiền chất vitamin A).\n' +
      '- **Y học và công nghiệp:** Sản xuất lượng lớn thuốc và sinh phẩm y tế với giá thành hợp lí (insulin người, hormone sinh trưởng, kháng thể đơn dòng, vaccine tái tổ hợp...).\n\n' +
      '### 2. Nguy cơ và rủi ro chủ yếu\n' +
      '- **Đối với môi trường và đa dạng sinh học:**\n' +
      '  - Nguy cơ phát tán gene lạ qua hạt phấn sang loài hoang dại họ hàng gần, tạo ra cỏ dại kháng thuốc diệt cỏ.\n' +
      '  - Gây áp lực chọn lọc làm phát sinh sâu hại kháng độc tố, có thể ảnh hưởng tới sinh vật không mục tiêu (côn trùng thụ phấn) và làm suy giảm đa dạng sinh học khi trồng độc canh quy mô lớn.\n' +
      '- **Đối với sức khỏe con người:** Lo ngại nguy cơ gây phản ứng dị ứng ở một số người nhạy cảm đối với protein mới được tổng hợp, hoặc rủi ro tiềm ẩn từ gene đánh dấu kháng kháng sinh nếu không được kiểm soát chặt.\n' +
      '- **Kinh tế – xã hội và đạo đức sinh học:** Nguy cơ nông dân phụ thuộc vào hạt giống độc quyền của tập đoàn lớn; tranh luận đạo đức khi can thiệp hệ gene động vật và con người.' +
      SYS_FOOTER,
  },

  // ==================== BÀI 7 (2 câu — Câu 2 có hình bio-b7-p4-c2.png) ====================
  {
    id: 'SH12-TL-B07-01',
    lesson: 'sinh-bai-7',
    examRef: 'Bài 7 – Phần IV – Câu 1 (tr. 18)',
    title: 'Cách sắp xếp các gene trên nhiễm sắc thể',
    difficulty: 'nhan_biet',
    problemMd: 'Hãy mô tả cách sắp xếp các gene trên nhiễm sắc thể.',
    hintMd:
      'Trình bày đủ các ý trọng tâm SGK KNTT Bài 7: vị trí xác định (locus), phân bố thành hàng dọc theo chiều dài NST, hai NST tương đồng mang các cặp allele ở locus tương ứng, số lượng và mật độ phân bố gene khác nhau giữa các NST và vùng dị nhiễm sắc / nguyên nhiễm sắc.',
    rubric: [
      { id: 'r1', label: 'Mỗi gene chiếm một vị trí xác định trên nhiễm sắc thể gọi là locus', points: 0.75 },
      { id: 'r2', label: 'Các gene phân bố theo chiều dọc của nhiễm sắc thể, giữa các gene có thể có các trình tự điều hòa và vùng không mã hóa', points: 0.5 },
      { id: 'r3', label: 'Trên cặp NST tương đồng, hai gene tương ứng nằm ở cùng một locus tạo thành cặp allele (đồng hợp hoặc dị hợp)', points: 0.75 },
      { id: 'r4', label: 'Số lượng và mật độ phân bố gene không đồng đều: khác nhau giữa các NST khác nhau; tập trung nhiều ở vùng nguyên nhiễm sắc và rất ít/không hoạt động ở vùng dị nhiễm sắc (tâm động, đầu mút)', points: 0.5 },
    ],
    displayAnswer: 'Các gene nằm tại các locus xác định dọc theo chiều dài NST; cặp NST tương đồng mang cặp allele tại cùng locus; mật độ gene phân bố không đều.',
    explanationMd:
      'Cách sắp xếp theo locus cố định dọc chiều dài NST là cơ sở vật chất của hiện tượng liên kết gene và lập bản đồ di truyền.',
    fullSolutionMd:
      '### Cách sắp xếp các gene trên nhiễm sắc thể\n\n' +
      '1. **Mỗi gene nằm tại một vị trí xác định (locus):** Mỗi gene chiếm một vị trí cố định trên NST gọi là **locus**, và các gene được phân bố thành hàng **dọc theo chiều dài của nhiễm sắc thể**.\n' +
      '2. **Sự phân bố allele trên cặp NST tương đồng:** Trong tế bào lưỡng bội ($2n$), tại cùng một locus trên cặp NST tương đồng chứa **hai allele** (giống nhau tạo cặp đồng hợp $AA, aa$ hoặc khác nhau tạo cặp dị hợp $Aa$).\n' +
      '3. **Sự khác biệt về số lượng và mật độ gene:**\n' +
      '   - Mỗi NST chứa từ hàng trăm đến hàng nghìn gene (tập hợp các gene trên cùng một NST tạo thành một **nhóm gene liên kết**); số lượng gene khác nhau giữa các NST (thường phụ thuộc kích thước và cấu trúc từng NST).\n' +
      '   - Mật độ gene phân bố không đồng đều dọc NST: tập trung nhiều ở **vùng nguyên nhiễm sắc** (ít đóng xoắn, giàu gene hoạt động), ít hoặc hầu như không có gene mã hóa ở **vùng dị nhiễm sắc** (quanh tâm động và hai đầu mút telomere).' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B07-02',
    lesson: 'sinh-bai-7',
    examRef: 'Bài 7 – Phần IV – Câu 2 (tr. 19)',
    title: 'Phân tích sự hình thành biến dị tổ hợp qua sự vận động của NST (theo hình vẽ)',
    difficulty: 'van_dung',
    media: [
      {
        url: '/images/biology/bio-b7-p4-c2.png',
        alt: 'Sơ đồ nhân đôi NST, giảm phân có trao đổi chéo ở tế bào sinh trứng Bb, giảm phân ở tế bào sinh tinh Bb, thụ tinh tạo hợp tử BB và nguyên phân tạo phôi',
        caption: 'Sơ đồ sự vận động của NST trong giảm phân, thụ tinh và nguyên phân hình thành biến dị tổ hợp',
      },
    ],
    problemMd:
      'Dựa vào hình dưới đây, hãy phân tích sự hình thành các biến dị tổ hợp ở đời con thông qua sự vận động của nhiễm sắc thể.',
    hintMd:
      'Bám sát đúng 4 chặng trên hình: (1) Nhân đôi NST từ tế bào sinh trứng & sinh tinh đều dị hợp Bb → (2) Giảm phân I có trao đổi chéo ở tế bào sinh trứng và phân li độc lập các cặp NST tương đồng → (3) Giảm phân II tạo giao tử đơn bội (trứng mang B, tinh trùng mang B hoặc b) → (4) Thụ tinh kết hợp ngẫu nhiên tạo hợp tử BB (khác kiểu gene Bb ban đầu của bố mẹ) và nguyên phân truyền sang toàn bộ tế bào phôi.',
    rubric: [
      { id: 'r1', label: 'Mô tả giai đoạn chuẩn bị & giảm phân I: tế bào sinh trứng và sinh tinh (Bb) nhân đôi NST thành kép; ở kì đầu giảm phân I có trao đổi chéo giữa hai chromatid khác nguồn tạo tổ hợp gene mới trên NST', points: 0.75 },
      { id: 'r2', label: 'Mô tả sự phân li trong giảm phân I và II: cặp NST tương đồng phân li độc lập ở GP I và chromatid tách nhau ở GP II, tạo các loại giao tử đơn bội khác nhau (trứng mang B, tinh trùng mang B hoặc b)', points: 0.75 },
      { id: 'r3', label: 'Mô tả thụ tinh: sự tổ hợp ngẫu nhiên giữa trứng mang allele B với tinh trùng mang allele B tạo hợp tử có kiểu gene BB (khác với kiểu gene Bb ban đầu của bố mẹ → biến dị tổ hợp)', points: 0.75 },
      { id: 'r4', label: 'Nêu vai trò nguyên phân: hợp tử BB nguyên phân nhiều lần tạo thành phôi có các tế bào đều mang tổ hợp NST/kiểu gene mới (BB)', points: 0.5 },
    ],
    displayAnswer: 'Trao đổi chéo & phân li trong giảm phân tạo giao tử đa dạng + tổ hợp ngẫu nhiên trong thụ tinh tạo hợp tử BB (biến dị tổ hợp) + nguyên phân tạo phôi.',
    explanationMd:
      'Sự kết hợp nhịp nhàng của giảm phân (trao đổi chéo + phân li độc lập), thụ tinh ngẫu nhiên và nguyên phân là cơ sở tế bào học tạo ra và duy trì biến dị tổ hợp ở sinh vật sinh sản hữu tính.',
    fullSolutionMd:
      '### Phân tích sự hình thành biến dị tổ hợp dựa trên sơ đồ\n\n' +
      '1. **Nhân đôi NST (Kì trung gian):** Cả tế bào sinh trứng và tế bào sinh tinh ban đầu đều có kiểu gene dị hợp **$Bb$** nhân đôi DNA và NST, mỗi NST đơn trở thành NST kép gồm 2 chromatid chị em giống nhau.\n' +
      '2. **Giảm phân I (Trao đổi chéo và phân li cặp NST tương đồng):**\n' +
      '   - Ở tế bào sinh trứng, tại kì đầu giảm phân I xảy ra **trao đổi chéo** giữa hai chromatid khác nguồn trong cặp NST kép tương đồng mang $B$ và $b$, tạo ra các NST tái tổ hợp mang sự kết hợp mới giữa các đoạn NST có nguồn gốc từ bố và mẹ.\n' +
      '   - Sau đó các NST kép tương đồng phân li độc lập về hai cực tế bào.\n' +
      '3. **Giảm phân II (Tạo giao tử đơn bội):** Các chromatid chị em tách nhau ở tâm động và phân li về các tế bào con đơn bội ($n$): tế bào sinh trứng tạo **1 trứng** mang NST tái tổ hợp có allele **$B$** (và các thể cực bị tiêu biến); tế bào sinh tinh tạo các **tinh trùng** mang allele **$B$** hoặc **$b$**.\n' +
      '4. **Thụ tinh (Tổ hợp ngẫu nhiên tạo biến dị tổ hợp):** Sự kết hợp ngẫu nhiên giữa **trứng mang $B$** và **tinh trùng mang $B$** tạo ra **hợp tử lưỡng bội mang kiểu gene đồng hợp $BB$** (cùng tổ hợp đoạn NST tái tổ hợp mới) — khác với kiểu gene $Bb$ ban đầu của bố mẹ. Đây chính là **biến dị tổ hợp**.\n' +
      '5. **Nguyên phân (Phát triển phôi):** Hợp tử $BB$ nguyên phân liên tiếp tạo thành phôi đa bào, truyền đạt nguyên vẹn tổ hợp NST và kiểu gene mới ($BB$) tới tất cả các tế bào phôi.' +
      SYS_FOOTER,
  },

  // ==================== BÀI 8 (2 câu) ====================
  {
    id: 'SH12-TL-B08-01',
    lesson: 'sinh-bai-8',
    examRef: 'Bài 8 – Phần IV – Câu 1 (tr. 21)',
    title: 'Xác định tỉ lệ kiểu gene đời con của phép lai AaBb × Aabb',
    difficulty: 'thong_hieu',
    problemMd:
      '(TH 2) Biết rằng các cặp gene phân li độc lập, mỗi gene quy định một tính trạng và tính trạng trội là trội hoàn toàn. Cho phép lai giữa hai cá thể có kiểu gene AaBb x Aabb. Hãy xác định tỉ lệ kiểu gene thu được ở thế hệ đời con.',
    hintMd:
      'Tách riêng từng cặp gene phân li độc lập ($Aa \\times Aa$ và $Bb \\times bb$), viết tỉ lệ kiểu gene mỗi cặp rồi nhân phân phối theo quy tắc nhân xác suất.',
    rubric: [
      { id: 'r1', label: 'Tách riêng phép lai cặp 1: Aa × Aa → 1/4 AA : 2/4 Aa : 1/4 aa (tỉ lệ 1 : 2 : 1)', points: 0.75 },
      { id: 'r2', label: 'Tách riêng phép lai cặp 2: Bb × bb → 1/2 Bb : 1/2 bb (tỉ lệ 1 : 1)', points: 0.75 },
      { id: 'r3', label: 'Nhân tổ hợp đúng cả 6 kiểu gene và tỉ lệ: 1 AABb : 1 AAbb : 2 AaBb : 2 Aabb : 1 aaBb : 1 aabb', points: 1.0 },
    ],
    displayAnswer: '1 AABb : 1 AAbb : 2 AaBb : 2 Aabb : 1 aaBb : 1 aabb (hay 1 : 1 : 2 : 2 : 1 : 1)',
    explanationMd:
      'Khi các cặp gene phân li độc lập, tỉ lệ kiểu gene chung bằng tích tỉ lệ kiểu gene của từng cặp riêng rẽ.',
    fullSolutionMd:
      '### Lời giải chi tiết\n\n' +
      'Vì hai cặp gene $A, a$ và $B, b$ **phân li độc lập**, ta tách phép lai $P: AaBb \\times Aabb$ thành hai phép lai đơn:\n\n' +
      '- **Cặp 1:** $Aa \\times Aa \\to \\dfrac{1}{4}AA : \\dfrac{2}{4}Aa : \\dfrac{1}{4}aa$ (tỉ lệ $1 : 2 : 1$).\n' +
      '- **Cặp 2:** $Bb \\times bb \\to \\dfrac{1}{2}Bb : \\dfrac{1}{2}bb$ (tỉ lệ $1 : 1$).\n\n' +
      'Nhân phân phối hai tỉ lệ trên thu được tỉ lệ kiểu gene ở đời con $F_1$:\n' +
      '$$\\left(\\dfrac{1}{4}AA : \\dfrac{2}{4}Aa : \\dfrac{1}{4}aa\\right) \\times \\left(\\dfrac{1}{2}Bb : \\dfrac{1}{2}bb\\right)$$\n' +
      '$$= \\dfrac{1}{8}AABb : \\dfrac{1}{8}AAbb : \\dfrac{2}{8}AaBb : \\dfrac{2}{8}Aabb : \\dfrac{1}{8}aaBb : \\dfrac{1}{8}aabb$$\n\n' +
      '**Kết luận:** Tỉ lệ kiểu gene ở đời con là **$1\\ AABb : 1\\ AAbb : 2\\ AaBb : 2\\ Aabb : 1\\ aaBb : 1\\ aabb$** (tỉ lệ rút gọn $2 : 2 : 1 : 1 : 1 : 1$).' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B08-02',
    lesson: 'sinh-bai-8',
    examRef: 'Bài 8 – Phần IV – Câu 2 (tr. 21)',
    title: 'Tính tỉ lệ kiểu hình đời con phép lai phân tích AaBb × aabb ở chuột',
    difficulty: 'thong_hieu',
    problemMd:
      '(TH2) Ở chuột, alen A quy định lông đen trội hoàn toàn so với alen a quy định lông nâu; alen B quy định lông ngắn trội hoàn toàn so với alen b quy định lông dài. Hai cặp gene này phân li độc lập. Cho chuột dị hợp về cả hai cặp gene lai với chuột lông nâu, dài. Hãy tính tỉ lệ kiểu hình ở đời con.',
    hintMd:
      'Xác định kiểu gene bố mẹ ($AaBb \\times aabb$), viết giao tử và sơ đồ lai → thu được 4 kiểu hình bằng nhau tỉ lệ $1 : 1 : 1 : 1$.',
    rubric: [
      { id: 'r1', label: 'Xác định đúng kiểu gene P: chuột dị hợp 2 cặp gene là AaBb (lông đen, ngắn); chuột lông nâu, dài là aabb', points: 0.5 },
      { id: 'r2', label: 'Viết đúng giao tử: AaBb cho 4 loại giao tử tỉ lệ bằng nhau (1/4 AB : 1/4 Ab : 1/4 aB : 1/4 ab); aabb cho 1 loại giao tử (100% ab)', points: 0.75 },
      { id: 'r3', label: 'Viết đúng đời con F1: 1/4 AaBb : 1/4 Aabb : 1/4 aaBb : 1/4 aabb', points: 0.5 },
      { id: 'r4', label: 'Kết luận đúng tỉ lệ kiểu hình: 1 lông đen, ngắn : 1 lông đen, dài : 1 lông nâu, ngắn : 1 lông nâu, dài (25% mỗi loại)', points: 0.75 },
    ],
    displayAnswer: '1 lông đen, ngắn : 1 lông đen, dài : 1 lông nâu, ngắn : 1 lông nâu, dài (mỗi loại 25%)',
    explanationMd:
      'Đây là phép lai phân tích cơ thể dị hợp 2 cặp gene phân li độc lập, luôn cho tỉ lệ kiểu hình đặc trưng 1 : 1 : 1 : 1.',
    fullSolutionMd:
      '### Lời giải chi tiết\n\n' +
      '- **Quy ước gene:** $A$: lông đen $\\gg$ $a$: lông nâu; $B$: lông ngắn $\\gg$ $b$: lông dài.\n' +
      '- **Xác định kiểu gene P:**\n' +
      '  - Chuột dị hợp về cả hai cặp gene: **$AaBb$** (lông đen, ngắn).\n' +
      '  - Chuột lông nâu, dài: **$aabb$**.\n' +
      '- **Sơ đồ lai:**\n' +
      '  - $P$: $AaBb$ (đen, ngắn) $\\times$ $aabb$ (nâu, dài)\n' +
      '  - $G_P$: $\\left(\\dfrac{1}{4}AB : \\dfrac{1}{4}Ab : \\dfrac{1}{4}aB : \\dfrac{1}{4}ab\\right)$ và $1\\ ab$\n' +
      '  - $F_1$ (kiểu gene): $\\dfrac{1}{4}AaBb : \\dfrac{1}{4}Aabb : \\dfrac{1}{4}aaBb : \\dfrac{1}{4}aabb$\n' +
      '- **Tỉ lệ kiểu hình ở đời con $F_1$:**\n' +
      '  - **$1$ lông đen, ngắn ($25\\%$)**\n' +
      '  - **$1$ lông đen, dài ($25\\%$)**\n' +
      '  - **$1$ lông nâu, ngắn ($25\\%$)**\n' +
      '  - **$1$ lông nâu, dài ($25\\%$)**' +
      SYS_FOOTER,
  },

  // ==================== BÀI 9 (2 câu) ====================
  {
    id: 'SH12-TL-B09-01',
    lesson: 'sinh-bai-9',
    examRef: 'Bài 9 – Phần IV – Câu 1 (tr. 23)',
    title: 'Các cách sản phẩm của các allele cùng một gene quy định kiểu hình',
    difficulty: 'thong_hieu',
    problemMd:
      'Sản phẩm của các allele thuộc cùng một gene có thể quy định kiểu hình theo những cách nào? Giải thích.',
    hintMd:
      'Trình bày đủ 3 kiểu tương tác giữa các allele của cùng một gene: (1) Trội hoàn toàn, (2) Trội không hoàn toàn, (3) Đồng trội — kèm cơ chế phân tử (sản phẩm protein/enzyme) và ví dụ cụ thể.',
    rubric: [
      { id: 'r1', label: 'Trội – lặn hoàn toàn: sản phẩm của 1 allele trội đủ lấn át/bù đắp hoàn toàn cho allele lặn mất chức năng nên dị hợp Aa có kiểu hình giống AA (VD: đậu Hà Lan)', points: 0.75 },
      { id: 'r2', label: 'Trội không hoàn toàn: lượng sản phẩm của 1 allele trội ở thể dị hợp chỉ bằng một nửa so với đồng hợp trội → kiểu hình trung gian (VD: hoa mõm chó đỏ × trắng → hồng)', points: 0.75 },
      { id: 'r3', label: 'Đồng trội: hai allele khác nhau đều tổng hợp được sản phẩm có chức năng và cùng biểu hiện độc lập trên kiểu hình thể dị hợp (VD: nhóm máu AB có kiểu gene I^A I^B)', points: 0.75 },
      { id: 'r4', label: 'Giải thích rõ bản chất là sự tương tác thông qua sản phẩm (protein/enzyme) của các allele', points: 0.25 },
    ],
    displayAnswer: '3 cách: Trội hoàn toàn, Trội không hoàn toàn và Đồng trội (kèm giải thích sản phẩm protein và ví dụ).',
    explanationMd:
      'Quan hệ trội – lặn không phải do các đoạn DNA tương tác trực tiếp mà phụ thuộc vào lượng và hoạt tính sản phẩm protein mà mỗi allele mã hóa.',
    fullSolutionMd:
      '### Ba cách sản phẩm của các allele thuộc cùng một gene quy định kiểu hình\n\n' +
      '1. **Trội hoàn toàn:**\n' +
      '   - *Giải thích:* Trong kiểu gene dị hợp ($Aa$), allele trội $A$ tổng hợp đủ lượng sản phẩm protein/enzyme có chức năng để tạo ra kiểu hình hoàn chỉnh giống như đồng hợp trội ($AA$), che lấp hoàn toàn biểu hiện của allele lặn $a$ (thường không tạo hoặc tạo sản phẩm mất chức năng).\n' +
      '   - *Ví dụ:* Màu hoa tím trội hoàn toàn so với hoa trắng ở đậu Hà Lan.\n' +
      '2. **Trội không hoàn toàn:**\n' +
      '   - *Giải thích:* Ở thể dị hợp ($Aa$), lượng sản phẩm protein/sắc tố do 1 bản sao allele trội $A$ tạo ra không đủ để đạt mức kiểu hình như đồng hợp $AA$, dẫn tới **kiểu hình trung gian** giữa hai thể đồng hợp.\n' +
      '   - *Ví dụ:* Hoa mõm chó (*Antirrhinum majus*): $AA$ hoa đỏ, $aa$ hoa trắng, $Aa$ hoa hồng.\n' +
      '3. **Đồng trội:**\n' +
      '   - *Giải thích:* Cả hai allele khác nhau trong kiểu gene dị hợp đều tổng hợp được các sản phẩm protein có chức năng riêng biệt và **cùng biểu hiện độc lập** trên kiểu hình của cơ thể.\n' +
      '   - *Ví dụ:* Nhóm máu hệ ABO ở người: kiểu gene $I^A I^B$ tạo đồng thời kháng nguyên A và kháng nguyên B trên bề mặt hồng cầu (nhóm máu AB).' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B09-02',
    lesson: 'sinh-bai-9',
    examRef: 'Bài 9 – Phần IV – Câu 2 (tr. 23)',
    title: 'Sơ đồ khái quát cơ chế đồng trội giữa các allele cùng một gene',
    difficulty: 'thong_hieu',
    problemMd:
      'Vẽ sơ đồ khái quát thể hiện sản phẩm của các allele thuộc cùng một gene tạo ra một sản phẩm hình thành nên tính trạng trường hợp đồng trội?',
    hintMd:
      'Mô tả/vẽ sơ đồ theo mẫu SGK Sinh học 12 (KNTT) Bài 9: Hai allele A₁ (ví dụ Iᴬ) và A₂ (ví dụ Iᴮ) trên cặp NST tương đồng → phiên mã, dịch mã độc lập → Sản phẩm 1 (kháng nguyên A / enzyme A) + Sản phẩm 2 (kháng nguyên B / enzyme B) → cùng biểu hiện đồng thời tạo kiểu hình đồng trội (nhóm máu AB).',
    rubric: [
      { id: 'r1', label: 'Thể hiện 2 allele khác nhau cùng locus (A1 và A2, hoặc I^A và I^B) trên cặp NST tương đồng', points: 0.75 },
      { id: 'r2', label: 'Thể hiện mỗi allele phiên mã – dịch mã độc lập tạo ra sản phẩm riêng biệt (Protein/Enzyme 1 và Protein/Enzyme 2 đều có chức năng)', points: 0.75 },
      { id: 'r3', label: 'Thể hiện cả hai sản phẩm cùng đồng thời biểu hiện thành kiểu hình chung (VD: hồng cầu mang cả kháng nguyên A và B → nhóm máu AB)', points: 0.75 },
    ],
    displayAnswer: 'Sơ đồ: Allele I^A → Enzyme A → Kháng nguyên A và Allele I^B → Enzyme B → Kháng nguyên B → cùng biểu hiện tạo nhóm máu AB (đồng trội).',
    explanationMd:
      'Điểm mấu chốt của sơ đồ đồng trội là hai nhánh biểu hiện song song từ hai allele cùng locus, không nhánh nào lấn át nhánh nào.',
    fullSolutionMd:
      '### Sơ đồ khái quát cơ chế đồng trội (minh họa bằng hệ nhóm máu ABO ở người)\n\n' +
      '```text\n' +
      'Cặp allele dị hợp (I^A I^B) tại cùng một locus trên cặp NST tương đồng:\n' +
      '\n' +
      '  Allele I^A ──► Enzyme glycosyltransferase A ──► Kháng nguyên A trên màng hồng cầu ──┐\n' +
      '                                                                                       ├──► Kiểu hình đồng trội:\n' +
      '  Allele I^B ──► Enzyme glycosyltransferase B ──► Kháng nguyên B trên màng hồng cầu ──┘      Nhóm máu AB\n' +
      '```\n\n' +
      '### Giải thích ngắn gọn\n' +
      '- Cả hai allele $I^A$ và $I^B$ đều hoạt động độc lập, tổng hợp hai loại enzyme khác nhau gắn hai loại đường khác nhau lên tiền chất bề mặt hồng cầu.\n' +
      '- Kết quả trên bề mặt hồng cầu của người có kiểu gene $I^A I^B$ xuất hiện **đồng thời cả kháng nguyên A và kháng nguyên B**, quy định kiểu hình **nhóm máu AB** (đồng trội).' +
      SYS_FOOTER,
  },

  // ==================== BÀI 10 (2 câu) ====================
  {
    id: 'SH12-TL-B10-01',
    lesson: 'sinh-bai-10',
    examRef: 'Bài 10 – Phần IV – Câu 1 (tr. 26)',
    title: 'Ý nghĩa thực tiễn của nghiên cứu di truyền liên kết với giới tính và ví dụ',
    difficulty: 'thong_hieu',
    problemMd:
      'Nghiên cứu di truyền liên kết với giới tính có ý nghĩa gì trong thực tiễn? Cho ví dụ?',
    hintMd:
      'Nêu 3 ứng dụng thực tiễn lớn: (1) Trong chăn nuôi – chọn giống (nhận biết sớm đực/cái dựa vào tính trạng liên kết giới tính để phân loại tăng hiệu quả kinh tế), (2) Điều khiển tỉ lệ giới tính theo mục tiêu sản xuất, (3) Trong y học (chẩn đoán, tư vấn di truyền bệnh liên kết X như máu khó đông, mù màu). Nhớ kèm ví dụ cụ thể!',
    rubric: [
      { id: 'r1', label: 'Trong chăn nuôi – nông nghiệp: dựa vào tính trạng liên kết giới tính để phân biệt đực/cái sớm ngay từ giai đoạn trứng hoặc con non giúp tiết kiệm chi phí và tăng hiệu quả kinh tế', points: 0.75 },
      { id: 'r2', label: 'Ví dụ cụ thể trong chăn nuôi: phân biệt giới tính tằm từ màu sắc trứng (chọn tằm đực cho nhiều tơ hơn); hoặc ở gà nhận biết gà trống/mái sớm qua màu lông vằn ở đầu (chọn gà mái đẻ trứng)', points: 0.75 },
      { id: 'r3', label: 'Trong y học: giải thích cơ chế, tính xác suất và tư vấn di truyền các bệnh liên kết NST giới tính (mù màu, máu khó đông, loạn dưỡng cơ Duchenne)', points: 0.75 },
    ],
    displayAnswer: 'Phân biệt sớm đực/cái trong chăn nuôi (VD: trứng tằm, gà lông vằn) tăng hiệu quả kinh tế và tư vấn di truyền bệnh liên kết giới tính trong y học.',
    explanationMd:
      'Ví dụ tằm dâu và gà lông vằn là hai dẫn chứng kinh điển luôn được chấm điểm cao trong đề thi Sinh học 12.',
    fullSolutionMd:
      '### 1. Ý nghĩa thực tiễn\n' +
      '- **Trong chăn nuôi và sản xuất nông nghiệp:**\n' +
      '  - Dựa vào các tính trạng dễ nhận biết (màu sắc trứng, màu lông...) do gene nằm trên NST giới tính quy định, người chăn nuôi có thể **phân biệt giới tính đực – cái ngay từ giai đoạn trứng hoặc con non**.\n' +
      '  - Giúp chủ động chọn lọc giới tính có năng suất cao theo mục đích kinh tế (lấy trứng, lấy sữa, lấy tơ hay lấy thịt), giảm chi phí thức ăn và chăm sóc.\n' +
      '- **Trong y học và di truyền học người:**\n' +
      '  - Giải thích quy luật di truyền chéo (gene trên X) và di truyền thẳng (gene trên Y) của các bệnh, tật di truyền (như mù màu đỏ – lục, máu khó đông, loạn dưỡng cơ Duchenne).\n' +
      '  - Làm cơ sở cho **chẩn đoán và tư vấn di truyền**, giúp các gia đình có tiền sử bệnh dự đoán nguy cơ ở đời con và phòng ngừa hiệu quả.\n\n' +
      '### 2. Ví dụ minh họa\n' +
      '- **Ở tằm dâu (*Bombyx mori*, đực ZZ – cái ZW):** Lai phân tích gắn dấu hiệu màu sắc vỏ trứng trên NST Z/W giúp tách riêng **trứng nở ra tằm đực** (tiêu thụ ít lá dâu nhưng cho nhiều kén tơ chất lượng cao hơn tằm cái).\n' +
      '- **Ở gà (trống ZZ – mái ZW):** Khi lai gà trống lông đen ($Z^bZ^b$) với gà mái lông vằn ($Z^BW$), đời con $F_1$ có $100\\%$ gà trống lông vằn (có đốm trắng trên đầu) và $100\\%$ gà mái lông đen → phân biệt trống/mái ngay khi mới nở để nuôi chuyên lấy trứng hoặc thịt.' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B10-02',
    lesson: 'sinh-bai-10',
    examRef: 'Bài 10 – Phần IV – Câu 2 (tr. 26)',
    title: 'Giải thích vì sao bệnh do allele lặn trên NST X ở người chủ yếu biểu hiện ở nam giới',
    difficulty: 'thong_hieu',
    problemMd:
      'Tại sao bệnh do allele lặn nằm trên NST X ở người thường biểu hiện chủ yếu ở nam giới?',
    hintMd:
      'So sánh cặp NST giới tính nam ($XY$) với nữ ($XX$), chỉ rõ trên vùng không tương đồng của Y không có allele tương ứng nên nam chỉ cần 1 allele lặn ($X^aY$) đã mắc bệnh, còn nữ phải mang đồng thời 2 allele lặn ($X^aX^a$) mới mắc bệnh (xác suất $q^2 \\ll q$).',
    rubric: [
      { id: 'r1', label: 'Nêu cấu trúc cặp NST giới tính ở người: nữ có 2 NST X (XX), nam chỉ có 1 NST X và 1 NST Y (XY)', points: 0.5 },
      { id: 'r2', label: 'Ở nam giới (XY): vùng không tương đồng trên Y không có allele tương ứng nên chỉ cần nhận 1 allele lặn (X^aY) từ mẹ là biểu hiện ngay thành bệnh', points: 0.75 },
      { id: 'r3', label: 'Ở nữ giới (XX): nếu dị hợp (X^AX^a) thì allele trội X^A che lấp allele lặn X^a (chỉ là người mang gene bệnh); nữ chỉ mắc bệnh khi nhận đồng thời 2 allele lặn từ cả bố và mẹ (X^aX^a)', points: 0.75 },
      { id: 'r4', label: 'So sánh xác suất: nếu tần số allele lặn là q (rất nhỏ), tỉ lệ mắc ở nam là q còn ở nữ là q² << q → bệnh biểu hiện chủ yếu ở nam', points: 0.5 },
    ],
    displayAnswer: 'Nam (XY) chỉ cần 1 allele lặn (X^aY) đã mắc bệnh do Y không có allele tương ứng; nữ (XX) phải có 2 allele lặn (X^aX^a) với xác suất q² << q.',
    explanationMd:
      'Vì tần số allele bệnh $q$ trong quần thể thường rất nhỏ (ví dụ $q = 0{,}01$), nên xác suất mắc ở nam ($1\\%$) lớn gấp $100$ lần so với ở nữ ($q^2 = 0{,}01\\%$).',
    fullSolutionMd:
      '### Giải thích\n\n' +
      '1. **Khác biệt về bộ NST giới tính giữa hai giới:** Ở người, nữ giới có cặp NST giới tính **$XX$**, còn nam giới có cặp NST giới tính **$XY$** (trong đó vùng không tương đồng của NST X chứa nhiều gene mà NST Y không có allele tương ứng).\n' +
      '2. **Ở nam giới ($XY$):** Chỉ cần mang **một allele lặn duy nhất** trên NST X (kiểu gene **$X^aY$**, nhận từ mẹ) là đã biểu hiện ngay thành kiểu hình bệnh vì không có allele trội tương ứng trên Y để át chế.\n' +
      '3. **Ở nữ giới ($XX$):** Nếu chỉ mang một allele lặn ($X^AX^a$), allele trội $X^A$ sẽ át chế hoàn toàn nên người nữ vẫn bình thường (chỉ là người mang gene bệnh). Nữ giới chỉ biểu hiện bệnh khi có kiểu gene đồng hợp lặn **$X^aX^a$** (phải nhận đồng thời $X^a$ từ bố bị bệnh và $X^a$ từ mẹ mang gene bệnh).\n' +
      '4. **So sánh xác suất xuất hiện:** Gọi tần số allele lặn $X^a$ trong quần thể là $q$ (thường rất nhỏ, $q \\ll 1$). Khi đó tần số mắc bệnh ở nam là $q$, còn ở nữ chỉ là $q^2 \\ll q$. Do đó bệnh do allele lặn trên NST X (như mù màu, máu khó đông) biểu hiện chủ yếu ở nam giới.' +
      SYS_FOOTER,
  },

  // ==================== BÀI 11 (2 câu) ====================
  {
    id: 'SH12-TL-B11-01',
    lesson: 'sinh-bai-11',
    examRef: 'Bài 11 – Phần IV – Câu 1 (tr. 28)',
    title: 'Cách bố trí tiến hành thí nghiệm của Morgan về liên kết gene',
    difficulty: 'thong_hieu',
    problemMd:
      'Trình bày cách bố trí tiến hành thí nghiệm của Morgan về liên kết gene.',
    hintMd:
      'Trình bày đủ 3 bước thí nghiệm kinh điển trên ruồi giấm (màu thân xám/đen & kích thước cánh dài/cụt): (1) Lai P thuần chủng xám, dài × đen, cụt → F1 100% xám, dài; (2) Lai phân tích RUỒI ĐỰC F1 (xám, dài) × ruồi cái đen, cụt; (3) Kết quả Fa thu được tỉ lệ 1 xám, dài : 1 đen, cụt (khác với 1:1:1:1 của PLĐL).',
    rubric: [
      { id: 'r1', label: 'Nêu đối tượng và cặp tính trạng: ruồi giấm thuần chủng thân xám, cánh dài (BV/BV) và thân đen, cánh cụt (bv/bv)', points: 0.5 },
      { id: 'r2', label: 'Bước 1 (Ptc → F1): Lai ruồi thuần chủng thân xám, cánh dài với ruồi thân đen, cánh cụt → thu được F1 100% thân xám, cánh dài (BV/bv)', points: 0.75 },
      { id: 'r3', label: 'Bước 2 (Lai phân tích): Cho RUỒI ĐỰC F1 thân xám, cánh dài lai phân tích với ruồi cái thân đen, cánh cụt (bv/bv)', points: 0.75 },
      { id: 'r4', label: 'Nêu đúng kết quả Fa: chỉ thu được 2 kiểu hình với tỉ lệ 1 thân xám, cánh dài : 1 thân đen, cánh cụt (giống P, không xuất hiện biến dị tổ hợp)', points: 0.5 },
    ],
    displayAnswer: 'Ptc: Xám, dài × Đen, cụt → F1 100% Xám, dài; Lai phân tích ĐỰC F1 × cái đen, cụt → Fa: 1 xám, dài : 1 đen, cụt.',
    explanationMd:
      'Điểm then chốt phân biệt thí nghiệm liên kết gene với hoán vị gene ở ruồi giấm là ở thí nghiệm liên kết gene, Morgan mang RUỒI ĐỰC F1 đi lai phân tích (ở ruồi giấm đực không có trao đổi chéo).',
    fullSolutionMd:
      '### Cách bố trí thí nghiệm của Morgan về liên kết gene (trên ruồi giấm)\n\n' +
      '- **Đối tượng và tính trạng nghiên cứu:** Ruồi giấm (*Drosophila melanogaster*) với 2 cặp tính trạng tương phản: màu sắc thân (thân xám $B$ trội hoàn toàn so với thân đen $b$) và kích thước cánh (cánh dài $V$ trội hoàn toàn so với cánh cụt $v$).\n' +
      '- **Bước 1 – Tạo thế hệ $F_1$:** Cho lai ruồi giấm thuần chủng thân xám, cánh dài ($\\dfrac{BV}{BV}$) với ruồi giấm thuần chủng thân đen, cánh cụt ($\\dfrac{bv}{bv}$) thu được thế hệ $F_1$ đồng loạt **$100\\%$ thân xám, cánh dài** ($\\dfrac{BV}{bv}$).\n' +
      '- **Bước 2 – Lai phân tích ruồi đực $F_1$:** Cho **ruồi đực $F_1$** thân xám, cánh dài ($\\dfrac{BV}{bv}$) lai phân tích với **ruồi cái** thân đen, cánh cụt ($\\dfrac{bv}{bv}$).\n' +
      '- **Kết quả $F_a$:** Đời con chỉ xuất hiện **2 loại kiểu hình** theo tỉ lệ **$1\\text{ thân xám, cánh dài} : 1\\text{ thân đen, cánh cụt}$** (khác hẳn tỉ lệ $1:1:1:1$ của phân li độc lập), chứng tỏ ruồi đực $F_1$ chỉ tạo 2 loại giao tử $\\underline{BV}$ và $\\underline{bv}$ — hai gene $B$ và $V$ cùng nằm trên một NST và **liên kết hoàn toàn**.' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B11-02',
    lesson: 'sinh-bai-11',
    examRef: 'Bài 11 – Phần IV – Câu 2 (tr. 28)',
    title: 'Cách bố trí tiến hành thí nghiệm của Morgan về hoán vị gene',
    difficulty: 'thong_hieu',
    problemMd:
      'Trình bày cách bố trí tiến hành thí nghiệm của Morgan về hoán vị gene',
    hintMd:
      'Khác với thí nghiệm liên kết gene ở Bước 2: Morgan lấy RUỒI CÁI F1 (thân xám, cánh dài) lai phân tích với ruồi đực thân đen, cánh cụt → Fa thu được 4 kiểu hình không bằng nhau: 41,5% xám, dài : 41,5% đen, cụt : 8,5% xám, cụt : 8,5% đen, dài (f = 17%).',
    rubric: [
      { id: 'r1', label: 'Bước 1 (Ptc → F1): Lai ruồi giấm thuần chủng thân xám, cánh dài với thân đen, cánh cụt → thu được F1 100% thân xám, cánh dài (BV/bv)', points: 0.5 },
      { id: 'r2', label: 'Bước 2 (Lai phân tích): Cho RUỒI CÁI F1 thân xám, cánh dài (BV/bv) lai phân tích với ruồi đực thân đen, cánh cụt (bv/bv)', points: 0.75 },
      { id: 'r3', label: 'Nêu đúng kết quả Fa: xuất hiện 4 kiểu hình với tỉ lệ không bằng nhau (41,5% xám, dài : 41,5% đen, cụt : 8,5% xám, cụt : 8,5% đen, dài)', points: 0.75 },
      { id: 'r4', label: 'Nhận xét ý nghĩa: ngoài 2 kiểu hình giống P (83%) còn xuất hiện 2 kiểu hình tái tổ hợp (17%), chứng tỏ ở ruồi cái F1 đã xảy ra hoán vị gene với tần số f = 17%', points: 0.5 },
    ],
    displayAnswer: 'Ptc: Xám, dài × Đen, cụt → F1; Lai phân tích CÁI F1 × đực đen, cụt → Fa: 41,5% xám, dài : 41,5% đen, cụt : 8,5% xám, cụt : 8,5% đen, dài (f = 17%).',
    explanationMd:
      'Chú ý tỉ lệ $41{,}5\\% : 41{,}5\\% : 8{,}5\\% : 8{,}5\\%$ (tổng tái tổ hợp $8{,}5\\% + 8{,}5\\% = 17\\%$) và đối tượng đem lai phân tích là **ruồi cái $F_1$**.',
    fullSolutionMd:
      '### Cách bố trí thí nghiệm của Morgan về hoán vị gene (trên ruồi giấm)\n\n' +
      '- **Bước 1 – Tạo thế hệ $F_1$:** Cho lai ruồi giấm thuần chủng thân xám, cánh dài ($\\dfrac{BV}{BV}$) với ruồi giấm thuần chủng thân đen, cánh cụt ($\\dfrac{bv}{bv}$) thu được $F_1$ đồng loạt $100\\%$ thân xám, cánh dài ($\\dfrac{BV}{bv}$).\n' +
      '- **Bước 2 – Lai phân tích ruồi cái $F_1$:** Cho **ruồi cái $F_1$** thân xám, cánh dài ($\\dfrac{BV}{bv}$) lai phân tích với **ruồi đực** thân đen, cánh cụt ($\\dfrac{bv}{bv}$).\n' +
      '- **Kết quả $F_a$:** Đời con thu được **4 loại kiểu hình** với tỉ lệ không ngang nhau:\n' +
      '  - **$41{,}5\\%$** thân xám, cánh dài (giống P)\n' +
      '  - **$41{,}5\\%$** thân đen, cánh cụt (giống P)\n' +
      '  - **$8{,}5\\%$** thân xám, cánh cụt (tái tổ hợp)\n' +
      '  - **$8{,}5\\%$** thân đen, cánh dài (tái tổ hợp)\n' +
      '- **Kết luận:** Trong quá trình giảm phân ở **ruồi cái $F_1$**, bên cạnh liên kết gene (tạo $41{,}5\\%\\ \\underline{BV}$ và $41{,}5\\%\\ \\underline{bv}$) đã xảy ra trao đổi chéo giữa 2 chromatid khác nguồn tạo ra 2 loại giao tử hoán vị ($8{,}5\\%\\ \\underline{Bv}$ và $8{,}5\\%\\ \\underline{bV}$) với tần số hoán vị gene $f = 8{,}5\\% + 8{,}5\\% = \\mathbf{17\\%}$.' +
      SYS_FOOTER,
  },

  // ==================== BÀI 12 (2 câu) ====================
  {
    id: 'SH12-TL-B12-01',
    lesson: 'sinh-bai-12',
    examRef: 'Bài 12 – Phần IV – Câu 1 (tr. 32)',
    title: 'Các nguyên nhân gây đột biến cấu trúc và đột biến số lượng nhiễm sắc thể',
    difficulty: 'nhan_biet',
    problemMd:
      'Trình bày các nguyên nhân gây đột biến cấu trúc và đột biến số lượng nhiễm sắc thể.',
    hintMd:
      'Phân nhóm rõ 2 nguồn nguyên nhân chính: (1) Nguyên nhân bên ngoài (tác nhân vật lí, hóa học, sinh học) và (2) Nguyên nhân bên trong (rối loạn sinh lí, hóa sinh nội bào trong tế bào), kèm tác động trực tiếp lên đứt gãy/trao đổi chéo NST (cấu trúc) và thoi phân bào/sự phân li NST (số lượng).',
    rubric: [
      { id: 'r1', label: 'Tác nhân bên ngoài – Vật lí: tia phóng xạ (X, gamma), tia cực tím (UV), sốc nhiệt gây đứt gãy NST hoặc rối loạn phân li NST', points: 0.75 },
      { id: 'r2', label: 'Tác nhân bên ngoài – Hóa học: hóa chất độc hại, thuốc bảo vệ thực vật, chất độc da cam/dioxin, colchicine (ức chế hình thành thoi phân bào gây đa bội/lệch bội)', points: 0.75 },
      { id: 'r3', label: 'Tác nhân bên ngoài – Sinh học: một số loại virus gây đứt gãy hoặc rối loạn phân bào', points: 0.5 },
      { id: 'r4', label: 'Nguyên nhân bên trong: rối loạn quá trình sinh lí, hóa sinh nội bào (rối loạn tiếp hợp/trao đổi chéo không cân gây đột biến cấu trúc; rối loạn phân li cặp NST trong phân bào, yếu tố tuổi mẹ cao gây đột biến số lượng)', points: 0.75 },
    ],
    displayAnswer: 'Gồm tác nhân bên ngoài (vật lí, hóa học như colchicine, sinh học) và nguyên nhân bên trong (rối loạn sinh lí – hóa sinh nội bào trong phân bào).',
    explanationMd:
      'Cần nêu đầy đủ cả hai nhóm nguyên nhân (ngoại sinh và nội sinh) và gắn với cơ chế phát sinh đột biến cấu trúc (đứt gãy, trao đổi chéo không cân) lẫn số lượng (rối loạn thoi phân bào, NST không phân li).',
    fullSolutionMd:
      '### Nguyên nhân gây đột biến cấu trúc và đột biến số lượng NST\n\n' +
      '#### 1. Nguyên nhân bên ngoài (tác nhân ngoại sinh)\n' +
      '- **Tác nhân vật lí:** Các tia bức xạ ion hóa (tia phóng xạ, tia X, tia $\\gamma$), tia tử ngoại (UV), sự thay đổi nhiệt độ đột ngột (sốc nhiệt) làm đứt gãy NST hoặc phá vỡ sự hình thành thoi phân bào.\n' +
      '- **Tác nhân hóa học:** Các hóa chất độc hại trong môi trường, thuốc trừ sâu, thuốc diệt cỏ (như chất độc da cam/dioxin), kim loại nặng; đặc biệt hóa chất **colchicine** cản trở hình thành thoi phân bào gây đột biến đa bội và lệch bội.\n' +
      '- **Tác nhân sinh học:** Một số loại virus khi xâm nhập tế bào có thể gây đứt gãy DNA/NST hoặc làm rối loạn quá trình phân bào.\n\n' +
      '#### 2. Nguyên nhân bên trong (nội sinh)\n' +
      '- Do những **rối loạn trong quá trình sinh lí, hóa sinh nội bào** xảy ra tự phát trong tế bào:\n' +
      '  - Với **đột biến cấu trúc NST:** Sai sót trong quá trình nhân đôi DNA, đứt gãy và nối lại bất thường, hoặc **trao đổi chéo không cân** giữa các chromatid trong giảm phân.\n' +
      '  - Với **đột biến số lượng NST:** Sự rối loạn hình thành thoi phân bào hoặc rối loạn cơ chế phân li khiến một số cặp hoặc toàn bộ các cặp NST **không phân li** trong nguyên phân/giảm phân (tỉ lệ tăng theo tuổi sinh lí, như tuổi mẹ trên 35 dễ sinh con hội chứng Down).' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B12-02',
    lesson: 'sinh-bai-12',
    examRef: 'Bài 12 – Phần IV – Câu 2 (tr. 32)',
    title: 'Đề xuất các biện pháp phòng bệnh liên quan đến đột biến NST ở người',
    difficulty: 'van_dung',
    problemMd:
      'Hãy đề xuất một số biện pháp phòng bệnh liên quan đến đột biến nhiễm sắc thể ở người.',
    hintMd:
      'Đề xuất đầy đủ theo 3 nhóm biện pháp thiết thực: (1) Bảo vệ môi trường & hạn chế tiếp xúc tác nhân gây đột biến, (2) Kế hoạch hóa sinh sản hợp lí (không sinh con quá muộn, lối sống lành mạnh), (3) Y học dự phòng (tư vấn di truyền tiền hôn nhân, sàng lọc & chẩn đoán trước sinh như NIPT, chọc ối, sinh thiết nhau thai).',
    rubric: [
      { id: 'r1', label: 'Hạn chế tác nhân gây đột biến & bảo vệ môi trường: tránh tiếp xúc tia phóng xạ, hóa chất độc hại, thuốc bảo vệ thực vật, bảo hộ lao động tốt', points: 0.75 },
      { id: 'r2', label: 'Lối sống và kế hoạch sinh con khoa học: không sinh con quá muộn (đặc biệt phụ nữ trên 35 tuổi), không hút thuốc/rượu bia/chất kích thích, tiêm phòng virus (Rubella...) trước mang thai', points: 0.75 },
      { id: 'r3', label: 'Tư vấn di truyền và sàng lọc trước sinh: khám sức khỏe tiền hôn nhân, tư vấn di truyền (khi gia đình có tiền sử), khám thai định kì và sàng lọc trước sinh (siêu âm độ mờ da gáy, NIPT, chọc dò dịch ối, sinh thiết nhau thai)', points: 1.0 },
    ],
    displayAnswer: 'Phòng tránh tác nhân đột biến + sinh con ở độ tuổi phù hợp & lối sống lành mạnh + tư vấn di truyền & sàng lọc trước sinh.',
    explanationMd:
      'Vì các hội chứng đột biến NST hiện chưa có cách chữa khỏi hoàn toàn, phòng ngừa chủ động và sàng lọc trước sinh là giải pháp hiệu quả nhất.',
    fullSolutionMd:
      '### Các biện pháp phòng bệnh liên quan đến đột biến NST ở người\n\n' +
      '1. **Hạn chế tiếp xúc với các tác nhân gây đột biến và bảo vệ môi trường:**\n' +
      '   - Quản lí và sử dụng an toàn hóa chất, thuốc bảo vệ thực vật, chất thải công nghiệp và nguồn phóng xạ; sử dụng đầy đủ đồ bảo hộ khi làm việc trong môi trường độc hại.\n' +
      '   - Giữ gìn vệ sinh môi trường đất, nước, không khí; không lạm dụng thuốc hoặc chụp X-quang không cần thiết khi đang mang thai.\n' +
      '2. **Thực hiện lối sống lành mạnh và kế hoạch hóa sinh sản khoa học:**\n' +
      '   - Phụ nữ nên tránh sinh con quá muộn (đặc biệt sau 35 tuổi vì nguy cơ sinh con mắc hội chứng Down và các lệch bội khác tăng rõ rệt).\n' +
      '   - Không sử dụng rượu bia, thuốc lá, chất kích thích; bổ sung dinh dưỡng đầy đủ (như acid folic) và tiêm phòng các bệnh virus nguy hiểm trước khi mang thai.\n' +
      '3. **Tư vấn di truyền và chẩn đoán, sàng lọc trước sinh:**\n' +
      '   - Khám sức khỏe tiền hôn nhân và **tư vấn di truyền** đối với các cặp vợ chồng có tiền sử gia đình mắc bệnh/chuyển đoạn NST.\n' +
      '   - Khám thai định kì, thực hiện các xét nghiệm sàng lọc và chẩn đoán trước sinh (siêu âm đo độ mờ da gáy, xét nghiệm NIPT, sinh thiết tua nhau thai ở tuần 11–13, chọc dò dịch ối lập karyotype) để phát hiện sớm bất thường NST và có hướng xử trí y khoa kịp thời.' +
      SYS_FOOTER,
  },

  // ==================== BÀI 13 (3 câu — Câu 3 có hình bio-b13-p4-c3.png) ====================
  {
    id: 'SH12-TL-B13-01',
    lesson: 'sinh-bai-13',
    examRef: 'Bài 13 – Phần IV – Câu 1 (tr. 35)',
    title: 'Tính xác suất sinh con gái đầu lòng không bị bạch tạng của cặp vợ chồng dị hợp',
    difficulty: 'thong_hieu',
    problemMd:
      'Ở người, bệnh bạch tạng do gene lặn nằm trên nhiễm sắc thể thường quy định. Một cặp vợ chồng đều bình thường nhưng mang gene gây bệnh thì xác suất để sinh đứa con đầu lòng là con gái không bị bệnh bạch tạng là bao nhiêu?',
    hintMd:
      'Bố mẹ đều $Aa \\times Aa \\to$ xác suất con không bị bạch tạng ($A-$) là $3/4$; xác suất sinh con gái là $1/2$. Hai sự kiện độc lập → nhân hai xác suất lại!',
    rubric: [
      { id: 'r1', label: 'Quy ước gene (A: bình thường, a: bạch tạng) và xác định đúng kiểu gene cặp vợ chồng đều là Aa × Aa', points: 0.5 },
      { id: 'r2', label: 'Tính xác suất sinh con không bị bệnh bạch tạng (AA hoặc Aa) = 3/4', points: 0.75 },
      { id: 'r3', label: 'Tính xác suất sinh con gái = 1/2', points: 0.5 },
      { id: 'r4', label: 'Kết luận đúng xác suất cần tìm = (3/4) × (1/2) = 3/8 (37,5%)', points: 0.75 },
    ],
    displayAnswer: '3/8 (hay 37,5%)',
    explanationMd:
      'Gene nằm trên NST thường nên sự di truyền bệnh bạch tạng độc lập với giới tính sinh con trai/con gái.',
    fullSolutionMd:
      '### Lời giải chi tiết\n\n' +
      '- **Quy ước gene:** $A$: bình thường (trội hoàn toàn) $\\gg$ $a$: bị bệnh bạch tạng (nằm trên NST thường).\n' +
      '- **Kiểu gene cặp vợ chồng:** Đều bình thường nhưng mang gene gây bệnh $\\Rightarrow$ cả hai đều có kiểu gene dị hợp **$Aa$**.\n' +
      '- **Sơ đồ lai:** $P: Aa \\times Aa \\to F_1: \\dfrac{1}{4}AA : \\dfrac{2}{4}Aa : \\dfrac{1}{4}aa$.\n' +
      '- Xác suất sinh con **không bị bệnh bạch tạng** ($A\\text{-}$) là $\\dfrac{3}{4}$.\n' +
      '- Xác suất sinh **con gái** là $\\dfrac{1}{2}$.\n' +
      '- Vì hai sự kiện độc lập nhau, xác suất để đứa con đầu lòng là **con gái không bị bạch tạng** bằng:\n' +
      '$$P = \\dfrac{3}{4} \\times \\dfrac{1}{2} = \\dfrac{3}{8} = \\mathbf{37{,}5\\%}$$' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B13-02',
    lesson: 'sinh-bai-13',
    examRef: 'Bài 13 – Phần IV – Câu 2 (tr. 35)',
    title: 'Bài tập di truyền nhóm máu ABO: kiểu gene dị hợp, sơ đồ lai AB × AB và xác suất nhóm máu O',
    difficulty: 'van_dung',
    problemMd:
      'Ở người, tính trạng nhóm máu ABO được quy định bởi một locus 3 allele với mối quan hệ trội lặn là $I^A$ trội hoàn toàn so với $I^O$, $I^B$ trội hoàn toàn so với $I^O$; $I^A$ là đồng trội so với $I^B$. Một cặp vợ chồng đều có nhóm máu AB kết hôn với nhau. Hãy:\n' +
      'a) Cho biết có bao nhiêu kiểu gene không đồng hợp qui định về nhóm máu ở người?\n' +
      'b) Viết sơ đồ lai để xác định khả năng về nhóm máu của các con của cặp vợ chồng trên?\n' +
      'c) Cho biết người con gái của cặp vợ chồng trên có nhóm máu B lấy chồng có nhóm máu O. Tính xác suất con của họ mang nhóm máu O bằng bao nhiêu %?',
    hintMd:
      'Kiểm tra kĩ từng ý: a) Tổng 6 kiểu gene nhóm máu ABO gồm 3 đồng hợp và 3 dị hợp; b) $I^AI^B \\times I^AI^B$; c) Chú ý con gái nhóm máu B sinh ra từ cặp $I^AI^B \\times I^AI^B$ CHẮC CHẮN có kiểu gene đồng hợp $I^BI^B$ → lấy chồng $I^OI^O$ thì 100% con là $I^BI^O$ (nhóm máu B)!',
    rubric: [
      { id: 'r1', label: 'Ý a) Xác định đúng có 3 kiểu gene không đồng hợp (dị hợp): I^A I^O (nhóm A), I^B I^O (nhóm B) và I^A I^B (nhóm AB)', points: 0.75 },
      { id: 'r2', label: 'Ý b) Viết đúng sơ đồ lai I^A I^B × I^A I^B → F1: 1/4 I^A I^A (nhóm A) : 2/4 I^A I^B (nhóm AB) : 1/4 I^B I^B (nhóm B)', points: 0.75 },
      { id: 'r3', label: 'Ý c) Xác định đúng kiểu gene người con gái nhóm máu B là I^B I^B và người chồng nhóm máu O là I^O I^O', points: 0.5 },
      { id: 'r4', label: 'Ý c) Viết phép lai I^B I^B × I^O I^O → 100% I^B I^O (nhóm máu B) → xác suất sinh con nhóm máu O là 0%', points: 0.75 },
    ],
    displayAnswer: 'a) 3 kiểu gene dị hợp (I^AI^O, I^BI^O, I^AI^B); b) 25% A : 50% AB : 25% B; c) 0%.',
    explanationMd:
      'Cạm bẫy ở ý c) là học sinh dễ quên nguồn gốc bố mẹ (đều AB không mang allele $I^O$) nên người con gái nhóm máu B không thể mang $I^O$!',
    fullSolutionMd:
      '### Lời giải chi tiết\n\n' +
      '#### a) Số kiểu gene không đồng hợp (dị hợp) quy định nhóm máu ở người\n' +
      '- Với 3 allele ($I^A, I^B, I^O$), tổng số kiểu gene ở người là $6$, trong đó có $3$ kiểu gene đồng hợp ($I^A I^A, I^B I^B, I^O I^O$) và **$3$ kiểu gene không đồng hợp (dị hợp)**:\n' +
      '  1. $I^A I^O$ (nhóm máu A)\n' +
      '  2. $I^B I^O$ (nhóm máu B)\n' +
      '  3. $I^A I^B$ (nhóm máu AB)\n\n' +
      '#### b) Sơ đồ lai của cặp vợ chồng đều có nhóm máu AB\n' +
      '- $P$: $I^A I^B$ (nhóm AB) $\\times$ $I^A I^B$ (nhóm AB)\n' +
      '- $G_P$: $\\left(\\dfrac{1}{2}I^A : \\dfrac{1}{2}I^B\\right)$ và $\\left(\\dfrac{1}{2}I^A : \\dfrac{1}{2}I^B\\right)$\n' +
      '- $F_1$:\n' +
      '  - Tỉ lệ kiểu gene: $\\dfrac{1}{4}I^A I^A : \\dfrac{2}{4}I^A I^B : \\dfrac{1}{4}I^B I^B$\n' +
      '  - Khả năng nhóm máu của các con: **$25\\%$ nhóm máu A : $50\\%$ nhóm máu AB : $25\\%$ nhóm máu B** (không thể có nhóm máu O).\n\n' +
      '#### c) Xác suất sinh con nhóm máu O của người con gái nhóm máu B và chồng nhóm máu O\n' +
      '- Vì người con gái nhóm máu B là con của cặp vợ chồng ở câu b ($I^A I^B \\times I^A I^B$) nên kiểu gene của cô chắc chắn là **$I^B I^B$**.\n' +
      '- Người chồng nhóm máu O có kiểu gene **$I^O I^O$**.\n' +
      '- Phép lai: $I^B I^B \\times I^O I^O \\to 100\\%\\ I^B I^O$ ($100\\%$ nhóm máu B).\n' +
      '- **Kết luận:** Xác suất con của họ mang nhóm máu O là **$0\\%$**.' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B13-03',
    lesson: 'sinh-bai-13',
    examRef: 'Bài 13 – Phần IV – Câu 3 (tr. 35)',
    title: 'Tính xác suất mang gene bệnh phenylketonuria (PKU) từ sơ đồ phả hệ',
    difficulty: 'van_dung',
    media: [
      {
        url: '/images/biology/bio-b13-p4-c3.png',
        alt: 'Sơ đồ phả hệ 3 thế hệ theo dõi bệnh PKU: thế hệ I có bố (1) và mẹ (2) bình thường; thế hệ II có con trai bình thường, con gái (3) bình thường và con trai bị bệnh PKU (ô vuông tô đen); thế hệ III có cháu gái (4) và cháu trai (5) bình thường',
        caption: 'Sơ đồ phả hệ chứng phenylketonuria (PKU) gồm 3 thế hệ (tr. 35)',
      },
    ],
    problemMd:
      'Gene b gây chứng phenylceton niệu về phương diện di truyền đây là bệnh gây ra do rối loạn sự chuyển hóa phenylalanine. Allele B quy định sự chuyển hóa bình thường, sơ đồ dưới đây, vòng tròn biểu thị giới nữ, hình vuông biểu thị giới nam, còn tô đen biểu thị người mắc chứng phenylceton niệu. Xác suất mang gene bệnh của người con gái (3) là bao nhiêu?',
    hintMd:
      'Quan sát sơ đồ phả hệ: bố (1) và mẹ (2) đều bình thường nhưng sinh ra người con trai (ô vuông tô đen ở thế hệ II, anh/em trai của người (3)) bị bệnh PKU ($bb$) → cả (1) và (2) đều dị hợp $Bb$ (vì bệnh PKU do gene lặn trên NST thường). Xét phép lai $Bb \\times Bb$, người con gái (3) có kiểu hình bình thường nên chỉ nằm trong nhóm $1 BB : 2 Bb$ → xác suất mang gene bệnh ($Bb$) là $2/3$!',
    rubric: [
      { id: 'r1', label: 'Xác định quy luật: bệnh PKU do allele lặn b nằm trên NST thường quy định (B: bình thường >> b: bị bệnh)', points: 0.5 },
      { id: 'r2', label: 'Suy luận kiểu gene bố (1) và mẹ (2): đều bình thường nhưng sinh người con trai (ô vuông tô đen ở thế hệ II) bị bệnh bb → cả (1) và (2) đều có kiểu gene Bb', points: 0.75 },
      { id: 'r3', label: 'Viết phép lai Bb × Bb → 1/4 BB : 2/4 Bb : 1/4 bb; do người con gái (3) bình thường nên tỉ lệ kiểu gene có thể của (3) là 1/3 BB : 2/3 Bb', points: 0.75 },
      { id: 'r4', label: 'Kết luận đúng xác suất mang gene bệnh (Bb) của người con gái (3) là 2/3 (≈ 66,67%)', points: 0.5 },
    ],
    displayAnswer: '2/3 (hay xấp xỉ 66,67%)',
    explanationMd:
      'Sai lầm hay gặp nhất là lấy $2/4 = 1/2$ thay vì chia có điều kiện cho nhóm bình thường ($3/4$), đúng phải là $\\dfrac{2/4}{3/4} = \\dfrac{2}{3}$.',
    fullSolutionMd:
      '### Lời giải chi tiết\n\n' +
      '1. **Xác định kiểu gene của bố (1) và mẹ (2):**\n' +
      '   - Bệnh phenylketonuria (PKU) do allele lặn $b$ nằm trên NST thường quy định ($B$: bình thường $\\gg b$: bị bệnh).\n' +
      '   - Quan sát sơ đồ phả hệ: bố **(1)** và mẹ **(2)** (thế hệ I) đều có kiểu hình bình thường nhưng sinh ra **người con trai bị bệnh PKU** (ô vuông tô đen ở thế hệ II, cùng thế hệ với người con gái **(3)**) có kiểu gene **$bb$** $\\Rightarrow$ cả (1) và (2) đều phải mang allele lặn $b$, tức kiểu gene của cả hai là **$Bb$** *(lưu ý: (4) và (5) là các cháu bình thường ở thế hệ III)*.\n' +
      '2. **Tính xác suất mang gene bệnh của người con gái (3):**\n' +
      '   - Phép lai: $P: (1)\\ Bb \\times (2)\\ Bb \\to F_1: \\dfrac{1}{4}BB : \\dfrac{2}{4}Bb : \\dfrac{1}{4}bb$.\n' +
      '   - Vì người con gái **(3)** có kiểu hình **bình thường** (không phải $bb$), tỉ lệ kiểu gene có thể của (3) là $\\dfrac{1}{3}BB : \\dfrac{2}{3}Bb$.\n' +
      '   - **Kết luận:** Xác suất mang gene bệnh ($Bb$) của người con gái (3) là **$\\dfrac{2}{3} \\approx 66{,}67\\%$**.' +
      SYS_FOOTER,
  },

  // ==================== BÀI 16 (2 câu — lưu ý PDF tr. 40 đặt ở cuối Bài 16 nhưng thuộc kiến thức Bài 15 Di truyền ngoài nhân) ====================
  {
    id: 'SH12-TL-B16-01',
    lesson: 'sinh-bai-16',
    examRef: 'Bài 16 (kiến thức Bài 15) – Phần IV – Câu 1 (tr. 40)',
    title: 'Viết phép lai và tính tỉ lệ kiểu hình F2 ở cây hoa phấn (di truyền ngoài nhân)',
    difficulty: 'thong_hieu',
    problemMd:
      'Ở cây hoa phấn (Mirabilis jalapa), gene quy định màu lá nằm trong tế bào chất. Ở phép lai thuận lấy hạt phấn của cây lá trắng thụ phấn cho cây lá xanh. Ở phép lai nghịch lấy hạt phấn của cây lá xanh thụ phấn cho cây lá trắng. Lấy hạt phấn cây F1 ở phép lai thuận thụ phấn cho cây F1 ở phép lai nghịch. Viết phép lai và tính tỉ lệ kiểu hình của F2.',
    hintMd:
      'Gene ngoài nhân di truyền theo dòng mẹ (cây nhận phấn / làm mẹ quyết định màu lá đời con): F1 thuận (mẹ lá xanh) → 100% lá xanh; F1 nghịch (mẹ lá trắng) → 100% lá trắng; lai ♂ F1 thuận × ♀ F1 nghịch (mẹ lá trắng) → F2 100% lá trắng!',
    rubric: [
      { id: 'r1', label: 'Xác định nguyên tắc di truyền: gene quy định màu lá nằm trong tế bào chất (lục lạp) nên đời con mang 100% kiểu hình của cây mẹ (cây cho noãn/nhận phấn)', points: 0.5 },
      { id: 'r2', label: 'Viết đúng phép lai thuận: P (♂ lá trắng × ♀ lá xanh) → F1 thuận: 100% cây lá xanh', points: 0.5 },
      { id: 'r3', label: 'Viết đúng phép lai nghịch: P (♂ lá xanh × ♀ lá trắng) → F1 nghịch: 100% cây lá trắng', points: 0.5 },
      { id: 'r4', label: 'Viết đúng phép lai tạo F2: ♂ F1 thuận (lá xanh) × ♀ F1 nghịch (lá trắng) → F2: 100% cây lá trắng', points: 1.0 },
    ],
    displayAnswer: 'F1 thuận: 100% lá xanh; F1 nghịch: 100% lá trắng; F2 (♂ F1 thuận × ♀ F1 nghịch): 100% cây lá trắng.',
    explanationMd:
      'Chỉ cần xác định chính xác cây nào là cây cho noãn (cây được thụ phấn = cây mẹ) ở mỗi bước lai.',
    fullSolutionMd:
      '### Lời giải chi tiết\n\n' +
      'Vì gene quy định màu lá ở cây hoa phấn (*Mirabilis jalapa*) nằm trong **tế bào chất (DNA lục lạp)** nên tính trạng di truyền theo **dòng mẹ** (đời con có kiểu hình giống cây làm mẹ — cây nhận hạt phấn).\n\n' +
      '1. **Phép lai thuận:**\n' +
      '   - $P_{\\text{thuận}}$: ♂ cây lá trắng (cho hạt phấn) $\\times$ ♀ cây lá xanh (nhận hạt phấn)\n' +
      '   - $F_{1\\text{ (thuận)}}$: **$100\\%$ cây lá xanh**.\n' +
      '2. **Phép lai nghịch:**\n' +
      '   - $P_{\\text{nghịch}}$: ♂ cây lá xanh (cho hạt phấn) $\\times$ ♀ cây lá trắng (nhận hạt phấn)\n' +
      '   - $F_{1\\text{ (nghịch)}}$: **$100\\%$ cây lá trắng**.\n' +
      '3. **Phép lai tạo $F_2$:** Lấy hạt phấn của $F_{1\\text{ (thuận)}}$ thụ phấn cho $F_{1\\text{ (nghịch)}}$ (tức $F_{1\\text{ (nghịch)}}$ làm mẹ):\n' +
      '   - $F_1 \\times F_1$: ♂ $F_{1\\text{ (thuận)}}$ (lá xanh) $\\times$ ♀ $F_{1\\text{ (nghịch)}}$ (lá trắng)\n' +
      '   - **$F_2$:** **$100\\%$ cây lá trắng**.\n\n' +
      '*(Ghi chú: Câu hỏi này nằm ở tr. 40 dưới mục Bài 16 trong đề cương PDF gốc nhưng kiểm tra kiến thức Bài 15 – Di truyền ngoài nhân.)*' +
      SYS_FOOTER,
  },
  {
    id: 'SH12-TL-B16-02',
    lesson: 'sinh-bai-16',
    examRef: 'Bài 16 (kiến thức Bài 15) – Phần IV – Câu 2 (tr. 40)',
    title: 'Ứng dụng thực tiễn của nghiên cứu hiện tượng di truyền gene ngoài nhân',
    difficulty: 'thong_hieu',
    problemMd:
      'Những nghiên cứu về hiện tượng di truyền gene ngoài nhân được ứng dụng như thế nào trong thực tiễn?',
    hintMd:
      'Trình bày đủ 3 lĩnh vực ứng dụng theo SGK Sinh học 12 (KNTT) Bài 15: (1) Nông nghiệp – chọn giống (sử dụng dòng bất dục đực tế bào chất để lai tạo hạt lai F1 không cần khử đực thủ công), (2) Y học (chẩn đoán/tư vấn bệnh di truyền ti thể và kĩ thuật chuyển nhân/thay thế ti thể sinh con khỏe mạnh), (3) Tiến hóa – pháp y (dùng DNA ti thể mtDNA truy tìm nguồn gốc dòng mẹ, xác định danh tính).',
    rubric: [
      { id: 'r1', label: 'Trong nông nghiệp – chọn giống: ứng dụng hiện tượng bất dục đực tế bào chất (CMS) ở lúa, ngô... để sản xuất hạt lai F1 quy mô lớn mà không cần khử đực thủ công, tiết kiệm công sức và tránh tự thụ phấn', points: 1.0 },
      { id: 'r2', label: 'Trong y học: chẩn đoán, tư vấn di truyền các bệnh do đột biến gene ti thể (động kinh, mù Leber...) và ứng dụng kĩ thuật loại bỏ/thay thế ti thể bệnh bằng ti thể lành (chuyển nhân trứng) giúp mẹ bệnh sinh con khỏe mạnh', points: 1.0 },
      { id: 'r3', label: 'Trong nghiên cứu tiến hóa và pháp y: sử dụng DNA ti thể (mtDNA) di truyền theo dòng mẹ và ít tái tổ hợp để nghiên cứu nguồn gốc tiến hóa loài người, quan hệ huyết thống dòng mẹ và nhận dạng hài cốt', points: 0.5 },
    ],
    displayAnswer: 'Ứng dụng trong nông nghiệp (bất dục đực tế bào chất tạo hạt lai), y học (tư vấn bệnh ti thể & kĩ thuật thay thế ti thể) và tiến hóa – pháp y (mtDNA).',
    explanationMd:
      'Cả 3 lĩnh vực (nông nghiệp, y học, nghiên cứu tiến hóa/nhân chủng học) đều được trình bày rõ trong mục Ứng dụng của Bài 15 SGK Sinh học 12 (KNTT).',
    fullSolutionMd:
      '### Ứng dụng thực tiễn của nghiên cứu di truyền gene ngoài nhân\n\n' +
      '1. **Trong nông nghiệp và chọn giống cây trồng:**\n' +
      '   - Ứng dụng hiện tượng **bất dục đực tế bào chất (CMS)** (do đột biến gene ti thể làm cây không tạo hạt phấn hữu thụ nhưng vẫn tạo noãn bình thường) làm dòng mẹ trong sản xuất hạt lai $F_1$ ưu thế lai (như lúa lai, ngô lai...).\n' +
      '   - Giúp **không phải khử đực (cắt nhị) thủ công**, tiết kiệm chi phí nhân công và ngăn cây tự thụ phấn, đảm bảo độ thuần hạt lai cao.\n' +
      '2. **Trong y học:**\n' +
      '   - Giải thích cơ chế, chẩn đoán và **tư vấn di truyền** các bệnh do đột biến DNA ti thể (như động kinh do đột biến ti thể, bệnh mù bẩm sinh Leber, bệnh cơ ti thể).\n' +
      '   - Ứng dụng kĩ thuật **chuyển nhân tế bào trứng (thay thế ti thể)**: chuyển nhân từ trứng người mẹ mang ti thể đột biến sang trứng đã loại nhân của người phụ nữ hiến tặng có ti thể bình thường, rồi thụ tinh với tinh trùng người bố → sinh ra em bé khỏe mạnh không mắc bệnh ti thể của mẹ.\n' +
      '3. **Trong nghiên cứu tiến hóa, nhân chủng học và pháp y:**\n' +
      '   - Vì DNA ti thể (**mtDNA**) di truyền theo dòng mẹ, không trao đổi chéo và có nhiều bản sao trong tế bào, người ta dùng mtDNA để truy tìm nguồn gốc tiến hóa của loài người, xác định mối quan hệ huyết thống theo dòng mẹ và giám định danh tính hài cốt.' +
      SYS_FOOTER,
  },
];

function main() {
  const repoRoot = process.cwd();
  const publicDir = path.join(repoRoot, 'public');
  const outputPath = path.join(repoRoot, 'data', 'seed-biology-essays.json');
  const now = '2026-12-27T00:00:00.000Z';

  if (ESSAYS.length !== 27) {
    console.error(`Expected 27 Biology essays, got ${ESSAYS.length}`);
    process.exit(1);
  }

  const seen = new Set<string>();
  const serialized = ESSAYS.map((e, index) => {
    if (seen.has(e.id)) throw new Error(`Duplicate essay id ${e.id}`);
    seen.add(e.id);
    if (e.media) {
      for (const m of e.media) {
        const diskPath = path.join(publicDir, m.url.replace(/^\//, ''));
        if (!fs.existsSync(diskPath)) {
          throw new Error(`${e.id}: missing media file ${diskPath}`);
        }
      }
    }

    return {
      id: e.id,
      subject: 'sinh-hoc-12',
      lesson: e.lesson,
      examRef: e.examRef,
      title: e.title,
      difficulty: e.difficulty,
      sortOrder: index + 1,
      status: e.status ?? 'published',
      media: e.media ?? [],
      problemMd: e.problemMd,
      steps: [
        {
          id: 'step-1',
          title: 'Trình bày bài làm tự luận và tự đối chiếu thang điểm',
          promptMd:
            'Nhập câu trả lời tự luận của bạn vào khung bên dưới, sau đó nhấn **Đối chiếu đáp án & thang điểm** để tự chấm từng tiêu chí (không bắt buộc khớp nguyên văn từng chữ).',
          type: 'self_check',
          placeholder: 'Trình bày các luận điểm, công thức hoặc sơ đồ giải của bạn tại đây...',
          formulaHint: e.hintMd,
          rubric: e.rubric,
          displayAnswer: e.displayAnswer,
          explanationMd: e.explanationMd,
        },
      ],
      fullSolutionMd: e.fullSolutionMd,
      createdAt: now,
      updatedAt: now,
    };
  });

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(serialized, null, 2) + '\n', 'utf-8');

  const publishedCount = serialized.filter((x) => x.status === 'published').length;
  const draftCount = serialized.filter((x) => x.status === 'draft').length;
  console.log(`Built ${serialized.length} Biology 12 essays (${publishedCount} published, ${draftCount} draft) -> ${outputPath}`);
}

main();
