/**
 * Build `data/seed-biology-knowledge.json` with 4 chapters and 16 Knowledge Hub lessons
 * aligned with `Đề cương HKI Sinh học 12 (2627) HS.pdf` & SGK Sinh học 12 (Kết nối tri thức).
 */
import fs from 'node:fs';
import path from 'node:path';

interface KnowledgeChapterSeed {
  id: string;
  subject: 'sinh-hoc-12';
  title: string;
  description: string;
  sortOrder: number;
}

interface KnowledgeLessonSeed {
  id: string;
  subject: 'sinh-hoc-12';
  chapterId: string;
  lessonKey: `sinh-bai-${number}`;
  title: string;
  summary: string;
  importance: 'trong_tam' | 'kien_thuc_nen';
  sourceNote: string;
  sortOrder: number;
  status: 'published';
  changeNote: string;
  contentMd: string;
}

const SOURCE_NOTE =
  'Bám sát phạm vi Đề cương HKI Sinh học 12 (2026–2027) – THPT Thái Phiên; bổ sung hệ thống công thức và bảng đối chiếu từ SGK Sinh học 12 – Kết nối tri thức (phần mở rộng được tách rõ).';

const CHAPTERS: KnowledgeChapterSeed[] = [
  {
    id: 'ch-sinh-1',
    subject: 'sinh-hoc-12',
    title: 'Chương 1: Di truyền phân tử (Bài 1 – Bài 6)',
    description:
      'Cấu trúc và tái bản DNA; gene, hệ gene, phiên mã – dịch mã; điều hòa biểu hiện gene (operon lac); đột biến gene; công nghệ DNA tái tổ hợp và thực hành tách chiết DNA.',
    sortOrder: 10,
  },
  {
    id: 'ch-sinh-2',
    subject: 'sinh-hoc-12',
    title: 'Chương 2: Nhiễm sắc thể và các quy luật di truyền (Bài 7 – Bài 11)',
    description:
      'Cấu trúc siêu hiển vi và chức năng NST; quy luật Mendel và mở rộng học thuyết Mendel (tương tác gene); di truyền giới tính – liên kết giới tính; liên kết gene và hoán vị gene.',
    sortOrder: 20,
  },
  {
    id: 'ch-sinh-3',
    subject: 'sinh-hoc-12',
    title: 'Chương 3: Đột biến NST và Di truyền học người (Bài 12 – Bài 14)',
    description:
      'Đột biến cấu trúc và số lượng NST (lệch bội, đa bội); phương pháp nghiên cứu phả hệ – NST người, di truyền y học tư vấn, liệu pháp gene và thực hành quan sát tiêu bản NST.',
    sortOrder: 30,
  },
  {
    id: 'ch-sinh-4',
    subject: 'sinh-hoc-12',
    title: 'Chương 4: Di truyền ngoài nhân và Tương tác kiểu gene – môi trường (Bài 15 – Bài 16)',
    description:
      'Đặc điểm di truyền theo dòng mẹ của DNA ti thể và lục lạp; thường biến, mức phản ứng và thành tựu chọn, tạo giống bằng lai hữu tính.',
    sortOrder: 40,
  },
];

const LESSONS: KnowledgeLessonSeed[] = [
  {
    id: 'sh12-bai-1',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-1',
    lessonKey: 'sinh-bai-1',
    title: 'Bài 1: DNA và cơ chế tái bản DNA',
    summary:
      'Cấu trúc xoắn kép đối song song của DNA, liên kết phosphodiester – hydrogen, cơ chế tái bản bán bảo toàn cùng các enzyme chính và hệ công thức tính toán DNA.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 10,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết, công thức và lỗi thường gặp Bài 1 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Cấu trúc phân tử DNA\n' +
      '- **Đơn phân:** Nucleotide gồm 3 thành phần: nhóm phosphate ($\\text{PO}_4^{3-}$), đường deoxyribose ($\\text{C}_5\\text{H}_{10}\\text{O}_4$) và 1 trong 4 base nitrogen ($A, T, G, C$).\n' +
      '- **Liên kết hóa học:**\n' +
      '  - Trên **cùng một mạch**: các nucleotide nối nhau bằng liên kết cộng hóa trị **phosphodiester** (giữa đường $3\'$-OH của nu trước và gốc phosphate $5\'$ của nu sau).\n' +
      '  - Giữa **hai mạch đối song song** ($3\'\\to 5\'$ và $5\'\\to 3\'$): các base liên kết theo **nguyên tắc bổ sung** ($A=T$ bằng $2$ liên kết hydrogen; $G\\equiv C$ bằng $3$ liên kết hydrogen).\n\n' +
      '### 2. Cơ chế tái bản DNA\n' +
      '- **Nguyên tắc:** Nguyên tắc bổ sung ($A-T, G-C$) và nguyên tắc **bán bảo toàn** (mỗi DNA con giữ lại 1 mạch cũ + tổng hợp 1 mạch mới).\n' +
      '- **4 enzyme chính:**\n' +
      '  1. **Helicase:** Tháo xoắn, cắt đứt liên kết hydrogen tách 2 mạch tạo chạc chữ Y.\n' +
      '  2. **Primase (RNA polymerase):** Tổng hợp đoạn mồi RNA cung cấp đầu $3\'$-OH tự do.\n' +
      '  3. **DNA polymerase:** Kéo dài mạch mới theo chiều **$5\' \\to 3\'$** (chỉ gắn nu vào đầu $3\'$-OH tự do).\n' +
      '  4. **DNA ligase:** Nối các đoạn Okazaki trên mạch tổng hợp gián đoạn bằng liên kết phosphodiester.\n\n' +
      '---\n\n' +
      '## B. Công thức tính toán cần nhớ\n\n' +
      '- Tổng số nucleotide: $N = 2A + 2G = 2T + 2C$, với $A = T,\\ G = C$ và $\\%A + \\%G = 50\\%$.\n' +
      '- Chiều dài DNA (Å): $L = \\dfrac{N}{2} \\times 3{,}4\\text{ \\AA}$ (với $1\\text{ nm} = 10\\text{ \\AA}$, $1\\ \\mu\\text{m} = 10^4\\text{ \\AA}$).\n' +
      '- Số chu kì xoắn: $C = \\dfrac{N}{20} = \\dfrac{L}{34}$.\n' +
      '- Số liên kết hydrogen: $H = 2A + 3G = N + G$.\n' +
      '- Sau **$k$ lần tái bản** liên tiếp từ $1$ phân tử DNA mẹ:\n' +
      '  - Tổng số phân tử DNA con tạo thành: $2^k$.\n' +
      '  - Số phân tử DNA con hoàn toàn mới (không mang mạch mẹ): $2^k - 2$.\n' +
      '  - Số nucleotide môi trường cần cung cấp: $N_{\\text{mt}} = N \\cdot (2^k - 1)$; $A_{\\text{mt}} = A \\cdot (2^k - 1)$; $G_{\\text{mt}} = G \\cdot (2^k - 1)$.\n\n' +
      '---\n\n' +
      '## C. Các lỗi dễ nhầm\n\n' +
      '> **Lỗi 1:** Nhầm chiều tổng hợp mạch mới của DNA polymerase. Luôn nhớ: đọc khuôn theo chiều **$3\' \\to 5\'$**, tổng hợp mạch mới theo chiều **$5\' \\to 3\'$**.\n\n' +
      '> **Lỗi 2:** Quên rằng ở sinh vật nhân thực có **nhiều đơn vị tái bản** (nhiều điểm khởi đầu *ori*), còn sinh vật nhân sơ có DNA mạch vòng chỉ có **1 đơn vị tái bản**.',
  },
  {
    id: 'sh12-bai-2',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-1',
    lessonKey: 'sinh-bai-2',
    title: 'Bài 2: Gene, hệ gene và quá trình truyền đạt thông tin di truyền',
    summary:
      'Cấu trúc gene phân mảnh – không phân mảnh, mã di truyền (64 bộ ba), cấu trúc mRNA/tRNA/rRNA, phiên mã – phiên mã ngược, dịch mã và công thức tính chuỗi polypeptide.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 20,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết, bảng so sánh và công thức Bài 2 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Gene và Hệ gene\n' +
      '- **Gene** là một đoạn của phân tử DNA mang thông tin quy định một sản phẩm xác định (chuỗi polypeptide hoặc phân tử RNA).\n' +
      '- **Cấu trúc vùng của gene cấu trúc:** Vùng điều hòa (đầu $3\'$ mạch khuôn, có promoter) → Vùng mã hóa → Vùng kết thúc (đầu $5\'$ mạch khuôn).\n' +
      '  - **Sinh vật nhân sơ:** Gene **không phân mảnh** (vùng mã hóa liên tục).\n' +
      '  - **Sinh vật nhân thực:** Gene **phân mảnh** (xen kẽ các đoạn mã hóa **exon** và không mã hóa **intron**).\n' +
      '- **Mã di truyền:** Mã bộ ba ($4^3 = 64$ codon trên mRNA đọc theo chiều $5\'\\to 3\'$), gồm $1$ bộ ba mở đầu ($5\'\\text{AUG}3\'$ – Met ở nhân thực, fMet ở nhân sơ), $3$ bộ ba kết thúc ($5\'\\text{UAA}3\', 5\'\\text{UAG}3\', 5\'\\text{UGA}3\'$) không mã hóa amino acid, và $61$ bộ ba mã hóa amino acid. Có tính đặc hiệu, thoái hóa, phổ biến và đọc liên tục không gối lên nhau.\n\n' +
      '### 2. So sánh 3 loại RNA & Phiên mã – Dịch mã\n\n' +
      '| Loại RNA | Cấu trúc đặc trưng | Chức năng chính |\n' +
      '|---|---|---|\n' +
      '| **mRNA** | Mạch đơn thẳng, không có liên kết hydrogen bổ sung | Làm khuôn trực tiếp cho quá trình dịch mã (mang codon) |\n' +
      '| **tRNA** | Mạch đơn cuộn xoắn tạo 3 thùy (có liên kết H cục bộ), có bộ ba đối mã (**anticodon**) và đầu $3\'$ gắn amino acid | Vận chuyển amino acid đặc hiệu tới ribosome |\n' +
      '| **rRNA** | Mạch đơn có nhiều vùng xoắn kép cục bộ (tỉ lệ liên kết H lớn nhất trong 3 loại) | Kết hợp với protein tạo nên **ribosome** |\n\n' +
      '- **Phiên mã:** RNA polymerase trượt trên mạch khuôn **$3\' \\to 5\'$** tổng hợp mRNA theo chiều **$5\' \\to 3\'$** ($A_{\\text{gốc}}-U, T_{\\text{gốc}}-A, G-C, C-G$). Ở sinh vật nhân thực, tiền mRNA cắt intron – nối exon (có thể cắt nối thay thế tạo nhiều protein khác nhau từ 1 gene).\n' +
      '- **Phiên mã ngược:** Tổng hợp cDNA từ khuôn RNA nhờ *reverse transcriptase* (ở retrovirus như HIV, hoặc enzyme telomerase kéo dài đầu mút NST).\n' +
      '- **Dịch mã:** Ribosome trượt trên mRNA theo chiều **$5\' \\to 3\'$**; nhiều ribosome cùng trượt tạo **polyribosome (polysome)** giúp tăng hiệu suất tổng hợp protein.\n\n' +
      '---\n\n' +
      '## B. Công thức tính toán cần nhớ\n\n' +
      '- Số ribonucleotide trên 1 phân tử mRNA (gene không phân mảnh): $rN = \\dfrac{N}{2}$.\n' +
      '- Tổng số codon trên mRNA: $\\dfrac{rN}{3} = \\dfrac{N}{6}$.\n' +
      '- Số amino acid môi trường cung cấp cho 1 chuỗi polypeptide (gồm cả Met mở đầu): $\\text{aa}_{\\text{mt}} = \\dfrac{rN}{3} - 1 = \\dfrac{N}{6} - 1$.\n' +
      '- Số amino acid trong chuỗi polypeptide **hoàn chỉnh** (đã cắt bỏ Met mở đầu): $\\text{aa}_{\\text{hoàn chỉnh}} = \\dfrac{rN}{3} - 2 = \\dfrac{N}{6} - 2$.\n\n' +
      '---\n\n' +
      '## C. Các lỗi dễ nhầm\n\n' +
      '> **Lỗi 1:** Khi đọc chiều anticodon trên tRNA đối mã với codon $5\'\\text{AUG}3\'$, anticodon phải đọc ngược chiều đối song song là **$3\'\\text{UAC}5\'$** (viết theo chiều $5\'\\to 3\'$ là $5\'\\text{CAU}3\'$).\n\n' +
      '> **Lỗi 2:** Luôn phân biệt câu hỏi yêu cầu "số amino acid môi trường cung cấp" ($\\frac{N}{6}-1$) với "số amino acid của phân tử protein hoàn chỉnh" ($\\frac{N}{6}-2$).',
  },
  {
    id: 'sh12-bai-3',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-1',
    lessonKey: 'sinh-bai-3',
    title: 'Bài 3: Điều hòa biểu hiện gene',
    summary:
      'Thí nghiệm Monod – Jacob trên E. coli, cấu trúc operon lac, cơ chế đóng/mở khi có và không có lactose, các dạng đột biến operon lac và ứng dụng điều hòa biểu hiện gene.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 30,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm Bài 3 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Cấu trúc Operon *lac* ở vi khuẩn *E. coli*\n' +
      '- **Operon *lac*** gồm đúng **3 thành phần** nằm liền kề trên DNA: **Vùng khởi động (P)** – **Vùng vận hành (O)** – **Nhóm 3 gene cấu trúc (*lacZ, lacY, lacA*)**.\n' +
      '- **Gene điều hòa (*lacI*):** Nằm **ngoài** operon *lac*, có vùng P riêng, thường xuyên tổng hợp **protein ức chế** (dù môi trường có hay không có lactose).\n\n' +
      '### 2. Cơ chế hoạt động của Operon *lac*\n\n' +
      '| Trạng thái môi trường | Protein ức chế | Vùng vận hành (O) | Phiên mã *lacZ, Y, A* |\n' +
      '|---|---|---|---|\n' +
      '| **Không có lactose** | Hoạt động bình thường | Protein ức chế **bám vào O**, chặn RNA polymerase | **TẮT** (không phiên mã) |\n' +
      '| **Có lactose** | **Allolactose** (chất cảm ứng) liên kết làm biến đổi cấu hình → **bất hoạt** protein ức chế | Vùng O **tự do**, RNA polymerase trượt qua | **BẬT** (phiên mã tạo 1 mRNA đa cistron dịch mã ra 3 enzyme phân giải lactose) |\n\n' +
      '### 3. Phân tích các dạng đột biến ở Operon *lac* (dạng bài rất hay thi)\n' +
      '- Đột biến mất chức năng **vùng O** (protein ức chế không bám được) hoặc hỏng **gene *lacI*** (không tạo protein ức chế hoạt động) $\\Rightarrow$ Operon *lac* phiên mã **liên tục ngay cả khi không có lactose**.\n' +
      '- Đột biến hỏng **vùng P của operon** $\\Rightarrow$ RNA polymerase không bám được $\\Rightarrow$ Operon **không bao giờ phiên mã** dù có lactose.\n' +
      '- Đột biến làm protein ức chế **không gắn được với lactose** (nhưng vẫn bám được vào O) $\\Rightarrow$ Operon luôn bị ức chế (**tắt vĩnh viễn**).\n\n' +
      '---\n\n' +
      '## B. Ý nghĩa và Ứng dụng\n' +
      '- Giúp tế bào tiết kiệm năng lượng, biệt hóa mô – cơ quan (ở sinh vật đa bào) và thích nghi với môi trường.\n' +
      '- Ứng dụng: sản xuất dược phẩm (điều hòa biểu hiện gene tái tổ hợp), chọn giống, y học (điều trị ung thư, tiểu đường liên quan điều hòa biểu hiện gene insulin).\n\n' +
      '> **Lỗi dễ nhầm:** Nhầm lẫn gene điều hòa *lacI* là một phần của operon *lac* — **SAI!** *lacI* nằm bên ngoài và chỉ phiên mã độc lập để cung cấp protein ức chế.',
  },
  {
    id: 'sh12-bai-4',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-1',
    lessonKey: 'sinh-bai-4',
    title: 'Bài 4: Đột biến gene',
    summary:
      'Khái niệm đột biến điểm, thể đột biến; nguyên nhân và cơ chế phát sinh (base dạng hiếm, 5-BU, tia UV); hậu quả đột biến đồng nghĩa – sai nghĩa – vô nghĩa – dịch khung và vai trò tiến hóa.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 40,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm và công thức Bài 4 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Khái niệm và Phân loại\n' +
      '- **Đột biến gene:** Những biến đổi trong cấu trúc của gene liên quan đến 1 hoặc một số cặp nucleotide.\n' +
      '- **Đột biến điểm:** Chỉ liên quan đến **1 cặp nucleotide** (gồm: thay thế 1 cặp, mất 1 cặp, thêm 1 cặp).\n' +
      '- **Thể đột biến:** Cá thể mang gene đột biến **đã biểu hiện ra kiểu hình** (lưu ý: thể dị hợp $Aa$ mang allele đột biến lặn $a$ chưa biểu hiện kiểu hình thì **không** gọi là thể đột biến).\n\n' +
      '### 2. Cơ chế phát sinh thường gặp trong đề cương\n' +
      '- **Base dạng hiếm ($G^*$):** $G^* - C \\xrightarrow{\\text{lần 1}} G^* - T \\xrightarrow{\\text{lần 2}} A - T$ (thay $G-C$ thành $A-T$ sau 2 lần tái bản).\n' +
      '- **Hóa chất 5-bromouracil (5-BU):** Đồng đẳng của T, gây thay thế **$A - T \\to G - C$** sau **3 lần tái bản**: $A-T \\to A-\\text{5BU} \\to G-\\text{5BU} \\to G-C$.\n' +
      '- **Tia tử ngoại (UV):** Làm 2 base **Thymine (T)** kề nhau trên cùng 1 mạch liên kết tạo dimer T–T, gây mất hoặc thêm cặp nucleotide.\n\n' +
      '### 3. Bảng so sánh hậu quả các dạng đột biến điểm\n\n' +
      '| Dạng đột biến | $\\Delta L$ (chiều dài) | $\\Delta H$ (liên kết hydrogen) | Ảnh hưởng chuỗi polypeptide |\n' +
      '|---|---|---|---|\n' +
      '| **Thay 1 cặp $A-T \\leftrightarrow G-C$** | $0$ | $+1$ (nếu $A-T\\to G-C$) hoặc $-1$ ($G-C\\to A-T$) | Đột biến đồng nghĩa (không đổi aa), sai nghĩa (đổi 1 aa) hoặc vô nghĩa (tạo mã kết thúc sớm) |\n' +
      '| **Mất 1 cặp nucleotide** | $-3{,}4\\text{ \\AA}$ | $-2$ (mất $A-T$) hoặc $-3$ (mất $G-C$) | **Dịch khung đọc** từ điểm đột biến đến cuối gene → thường nghiêm trọng nhất |\n' +
      '| **Thêm 1 cặp nucleotide** | $+3{,}4\\text{ \\AA}$ | $+2$ (thêm $A-T$) hoặc $+3$ (thêm $G-C$) | **Dịch khung đọc** từ điểm đột biến đến cuối gene |\n\n' +
      '---\n\n' +
      '## B. Lưu ý & Lỗi dễ nhầm\n\n' +
      '> **Lỗi 1:** Mất hoặc thêm **3 cặp nucleotide** liên tiếp (hoặc rải rác cùng làm mất 3 nu) không làm dịch khung phần sau vị trí đột biến cuối cùng, nhưng cần kiểm tra kĩ trình tự codon mới xem có xuất hiện **bộ ba kết thúc sớm (UAA, UAG, UGA)** không!\n\n' +
      '> **Lỗi 2:** Phần lớn đột biến điểm là trung tính hoặc có hại, nhưng giá trị thích nghi (có lợi/có hại/trung tính) **phụ thuộc vào tổ hợp gene và môi trường sống**.',
  },
  {
    id: 'sh12-bai-5',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-1',
    lessonKey: 'sinh-bai-5',
    title: 'Bài 5: Công nghệ gene',
    summary:
      'Quy trình công nghệ DNA tái tổ hợp (3 bước, vector, restrictase, ligase), công nghệ tạo sinh vật biến đổi gene (GMO), các thành tựu nổi bật và vấn đề an toàn sinh học.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 50,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm Bài 5 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Công nghệ DNA tái tổ hợp\n' +
      '- **Khái niệm:** Quy trình kĩ thuật tạo phân tử DNA tái tổ hợp từ 2 nguồn khác nhau (thường từ 2 loài) rồi chuyển vào tế bào nhận để biểu hiện gene.\n' +
      '- **3 bước cơ bản:**\n' +
      '  1. **Tách chiết** DNA chứa gene cần chuyển và tách thể truyền (**vector** như plasmid vi khuẩn hoặc thực khuẩn thể bacteriophage).\n' +
      '  2. **Tạo DNA tái tổ hợp:** Dùng **cùng một loại enzyme cắt giới hạn (restrictase)** cắt gene cần chuyển và mở vòng vector tạo đầu dính bổ sung → dùng **enzyme DNA ligase** nối lại thành DNA tái tổ hợp.\n' +
      '  3. **Đưa DNA tái tổ hợp vào tế bào nhận** (biến nạp bằng $\\text{CaCl}_2$/xung điện hoặc tải nạp) và **phân lập, chọn lọc dòng tế bào** chứa DNA tái tổ hợp (dựa vào gene đánh dấu như gene kháng kháng sinh hoặc huỳnh quang).\n\n' +
      '### 2. Công nghệ tạo sinh vật biến đổi gene (GMO)\n' +
      '- **Khái niệm GMO:** Sinh vật có hệ gene đã được biến đổi theo ý muốn con người (thêm gene mới, sửa đổi hoặc làm bất hoạt gene sẵn có).\n' +
      '- **Thành tựu tiêu biểu:**\n' +
      '  - *Vi sinh vật:* Vi khuẩn *E. coli* mang gene tổng hợp **insulin người**, hormone sinh trưởng, vaccine.\n' +
      '  - *Thực vật:* **Lúa gạo vàng (Golden Rice)** tổng hợp $\\beta$-carotene; bông/ngô **Bt** kháng sâu hại; đậu tương kháng thuốc diệt cỏ.\n' +
      '  - *Động vật:* Cừu/dê/bò biến đổi gene sản xuất protein dược phẩm người trong sữa; cá hồi chuyển gene hormone sinh trưởng lớn nhanh.\n' +
      '- **Lợi ích và Rủi ro:** Cân bằng giữa tăng năng suất/dinh dưỡng/giảm thuốc trừ sâu với nguy cơ dị ứng, phát tán phấn hoa mang gene lạ sang loài hoang dại, sâu bệnh kháng thuốc và đạo đức sinh học.\n\n' +
      '> **Lỗi dễ nhầm:** Cừu Dolly là thành tựu **nhân bản vô tính** (công nghệ tế bào), **không phải** động vật biến đổi gene.',
  },
  {
    id: 'sh12-bai-6',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-1',
    lessonKey: 'sinh-bai-6',
    title: 'Bài 6: Thực hành – Tách chiết DNA',
    summary:
      'Quy trình tách chiết DNA từ tế bào thực vật/động vật và vai trò của từng hóa chất (nước rửa chén, nước ép dứa/enzyme protease, ethanol lạnh 70–90°).',
    importance: 'kien_thuc_nen',
    sourceNote: SOURCE_NOTE,
    sortOrder: 60,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết thực hành Bài 6 Sinh học 12',
    contentMd:
      '## A. Quy trình 4 bước tách chiết DNA (SGK KNTT)\n\n' +
      '1. **Chuẩn bị và nghiền mẫu vật** (gan gà hoặc rau cải/chuối/dâu tây) để phá vỡ cơ học thành tế bào (ở thực vật) và giải phóng tế bào.\n' +
      '2. **Phá vỡ màng tế bào và màng nhân:** Thêm dung dịch chất tẩy rửa (**nước rửa chén**) hòa tan lớp kép phospholipid của màng sinh chất và màng nhân, giải phóng dịch nhân chứa DNA.\n' +
      '3. **Loại bỏ protein liên kết với DNA:** Thêm **nước ép dứa tươi** (chứa enzyme **bromelain** – một protease) để phân giải protein (histone và các protein tạp) khỏi DNA.\n' +
      '4. **Kết tủa DNA:** Rót nhẹ **ethanol lạnh ($70^\\circ - 90^\\circ$)** dọc theo thành ống nghiệm; vì DNA **không tan trong ethanol lạnh**, các sợi DNA trắng đục sẽ kết tủa nổi lên ở lớp ranh giới giữa cồn và dịch chiết.\n\n' +
      '## B. Bảng ghi nhớ vai trò hóa chất\n\n' +
      '| Hóa chất / thao tác | Vai trò chính |\n' +
      '|---|---|\n' +
      '| **Nghiền mẫu vật** | Phá vỡ thành tế bào thực vật và tách rời tế bào |\n' +
      '| **Nước rửa chén (chất tẩy rửa)** | Hòa tan lớp lipid kép, phá vỡ màng tế bào và màng nhân |\n' +
      '| **Nước ép dứa (enzyme protease)** | Thủy phân protein (histone), giúp tách sạch DNA khỏi protein |\n' +
      '| **Ethanol lạnh $70^\\circ - 90^\\circ$** | Kết tủa DNA (DNA không tan trong cồn lạnh), tránh làm đứt gãy DNA |\n\n' +
      '> **Lỗi dễ nhầm:** Dùng nước ép dứa **đun sôi** sẽ làm enzyme bromelain bị biến tính, mất tác dụng phân giải protein!',
  },
  {
    id: 'sh12-bai-7',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-2',
    lessonKey: 'sinh-bai-7',
    title: 'Bài 7: Cấu trúc và chức năng của nhiễm sắc thể',
    summary:
      'Cấu trúc siêu hiển vi các mức độ cuộn xoắn NST (2 nm → 10 nm → 30 nm → 300 nm → 700 nm → 1400 nm), cấu tạo nucleosome, tâm động – telomere, sắp xếp gene trên NST và cơ chế vận động NST.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 70,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm Bài 7 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Các mức độ cấu trúc siêu hiển vi của NST (sinh vật nhân thực)\n\n' +
      '| Mức cấu trúc | Đường kính | Đặc điểm cấu tạo |\n' +
      '|---|---|---|\n' +
      '| **Phân tử DNA mạch kép** | **$2\\text{ nm}$** | Xoắn kép Watson–Crick |\n' +
      '| **Sợi cơ bản (chuỗi nucleosome)** | **$10\\text{ nm}$** *(hoặc $11\\text{ nm}$)* | 1 nucleosome gồm **8 phân tử protein histone** được đoạn DNA ($\\approx 147$ cặp nu) quấn quanh $1{,}75$ vòng |\n' +
      '| **Sợi nhiễm sắc** | **$30\\text{ nm}$** | Chuỗi nucleosome cuộn xoắn chặt hơn |\n' +
      '| **Vùng xếp cuộn (sợi siêu xoắn)** | **$300\\text{ nm}$** | Sợi $30\\text{ nm}$ cuộn thành các vòng (*loop*) bám khung protein |\n' +
      '| **Chromatid** | **$700\\text{ nm}$** | Mỗi chromatid chị em trong NST kép ở kì giữa |\n' +
      '| **NST kép ở kì giữa nguyên phân** | **$1400\\text{ nm}$** | Gồm 2 chromatid gắn nhau ở tâm động (đóng xoắn cực đại, quan sát rõ nhất) |\n\n' +
      '### 2. Chức năng và sự sắp xếp gene trên NST\n' +
      '- **3 trình tự thiết yếu:** Trình tự khởi đầu tái bản (*ori*), **tâm động** (nơi gắn thoi phân bào giúp NST phân li đồng đều) và **đầu mút telomere** (bảo vệ NST khỏi dính nhau và suy giảm chiều dài).\n' +
      '- **Sắp xếp gene:** Mỗi gene chiếm 1 vị trí xác định (**locus**) phân bố thành hàng dọc trên NST; trên cặp NST tương đồng, hai chiếc mang cặp allele tại cùng locus.\n' +
      '- **Cơ chế tạo biến dị tổ hợp:** Trao đổi chéo ở kì đầu GP I + phân li độc lập ở kì sau GP I + tổ hợp ngẫu nhiên giao tử trong thụ tinh → tạo vô số tổ hợp NST và kiểu gene mới ở đời con; nguyên phân duy trì ổn định bộ NST $2n$ cho tế bào cơ thể.\n\n' +
      '> **Lỗi dễ nhầm:** Phân biệt rõ đường kính **1 chromatid ($700\\text{ nm}$)** với **NST kép kì giữa ($1400\\text{ nm}$)** khi đọc hình vẽ trong đề!',
  },
  {
    id: 'sh12-bai-8',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-2',
    lessonKey: 'sinh-bai-8',
    title: 'Bài 8: Học thuyết di truyền Mendel',
    summary:
      'Phương pháp lai phân tích và lai thuận nghịch của Mendel trên đậu Hà Lan; quy luật phân li, quy luật phân li độc lập; công thức số loại giao tử, kiểu gene, kiểu hình và bài toán tự thụ phấn.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 80,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm và công thức Bài 8 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Thí nghiệm và Quy luật của Mendel\n' +
      '- **Đối tượng:** Đậu Hà Lan (*Pisum sativum*) — tự thụ phấn nghiêm ngặt, dễ tạo dòng thuần, nhiều tính trạng tương phản, thời gian thế hệ ngắn.\n' +
      '- **Quy luật phân li:** Mỗi tính trạng do một cặp nhân tố di truyền (allele) quy định; khi giảm phân tạo giao tử, các allele trong cặp phân li đồng đều về các giao tử ($50\\%$ mang allele này, $50\\%$ mang allele kia).\n' +
      '  - Cơ sở tế bào học: sự phân li của **cặp NST tương đồng** trong giảm phân và tổ hợp trong thụ tinh.\n' +
      '- **Quy luật phân li độc lập:** Các cặp allele quy định các tính trạng khác nhau nằm trên **các cặp NST tương đồng khác nhau** thì phân li độc lập với nhau trong quá trình hình thành giao tử.\n' +
      '- **Phép lai phân tích:** Lai cá thể mang kiểu hình trội chưa biết kiểu gene với cá thể đồng hợp lặn ($aa$) để kiểm tra xem cá thể trội là thuần chủng ($AA$) hay dị hợp ($Aa$).\n\n' +
      '---\n\n' +
      '## B. Công thức giải nhanh bài tập phân li độc lập\n\n' +
      'Với cơ thể có **$n$ cặp gene dị hợp** phân li độc lập (trội hoàn toàn):\n' +
      '- Số loại giao tử tối đa: $2^n$.\n' +
      '- Khi tự thụ phấn ($F_1 \\times F_1$):\n' +
      '  - Số kiểu gene ở $F_2$: $3^n$; số kiểu gene đồng hợp: $2^n$; số kiểu gene dị hợp: $3^n - 2^n$.\n' +
      '  - Số kiểu hình ở $F_2$: $2^n$; tỉ lệ kiểu hình chung: $(3:1)^n$.\n' +
      '- **Tự thụ phấn qua $n$ thế hệ** từ $100\\%$ dị hợp $Aa$:\n' +
      '  - Tỉ lệ dị hợp $Aa = \\left(\\dfrac{1}{2}\\right)^n$.\n' +
      '  - Tỉ lệ đồng hợp trội $AA = \\text{đồng hợp lặn } aa = \\dfrac{1 - (1/2)^n}{2}$.\n' +
      '- **Nguyên tắc tách cặp:** Tỉ lệ kiểu gene (hoặc kiểu hình) chung bằng **tích** tỉ lệ của từng cặp gene riêng rẽ.\n\n' +
      '> **Lỗi dễ nhầm:** Cơ thể $AaBBDd$ chỉ có **2 cặp dị hợp** ($Aa$ và $Dd$, còn $BB$ đồng hợp) $\\Rightarrow$ số loại giao tử tối đa là $2^2 = 4$ (không phải $2^3 = 8$)!',
  },
  {
    id: 'sh12-bai-9',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-2',
    lessonKey: 'sinh-bai-9',
    title: 'Bài 9: Mở rộng học thuyết Mendel',
    summary:
      'Tương tác giữa sản phẩm của các allele cùng 1 gene (trội hoàn toàn, trội không hoàn toàn, đồng trội) và các gene không allele (tương tác bổ sung, cộng gộp, át chế); công thức nhận diện tỉ lệ F2.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 90,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm và công thức Bài 9 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Tương tác giữa các allele của CÙNG MỘT GENE\n' +
      '- **Trội hoàn toàn:** Dị hợp $Aa$ có kiểu hình giống $AA$ → $F_2$ phân li $3:1$.\n' +
      '- **Trội không hoàn toàn:** Dị hợp $Aa$ có kiểu hình trung gian (hoa mõm chó đỏ × trắng → hồng) → $F_2$ phân li **$1 : 2 : 1$**.\n' +
      '- **Đồng trội:** Hai allele cùng biểu hiện độc lập trên kiểu hình (hệ nhóm máu ABO: $I^A I^B$ tạo đồng thời kháng nguyên A và B → nhóm máu AB).\n\n' +
      '### 2. Tương tác giữa sản phẩm của các GENE KHÔNG ALLELE\n' +
      '- **Thực chất:** Là sự tác động qua lại giữa **các sản phẩm (enzyme/protein)** của các gene không allele (trực tiếp hoặc gián tiếp) để hình thành một tính trạng.\n\n' +
      '| Kiểu tương tác | Tỉ lệ $F_2$ (từ $AaBb \\times AaBb$) | Đặc trưng nhận biết & Ví dụ |\n' +
      '|---|---|---|\n' +
      '| **Tương tác bổ sung (9 : 7)** | $9\\ A\\text{-}B\\text{-} : 7\\ (A\\text{-}bb + aaB\\text{-} + aabb)$ | Cần có cả enzyme A và B mới tạo sắc tố đỏ (hoa đậu thơm) |\n' +
      '| **Tương tác bổ sung (9 : 6 : 1)** | $9\\ A\\text{-}B\\text{-} : 6\\ (A\\text{-}bb + aaB\\text{-}) : 1\\ aabb$ | Có 1 trong 2 allele trội cho kiểu hình trung gian (màu hạt/hình dạng quả bí) |\n' +
      '| **Tương tác bổ sung (9 : 3 : 3 : 1)** | $9 : 3 : 3 : 1$ | Bốn tổ hợp cho 4 kiểu hình khác nhau (hình dạng mào gà) |\n' +
      '| **Tương tác cộng gộp** | $15 : 1$ (hoặc $1:4:6:4:1$ với 2 cặp; $7$ nhóm KH với 3 cặp) | Mỗi allele trội đóng góp 1 phần ngang nhau (màu da người, chiều cao, năng suất) |\n\n' +
      '---\n\n' +
      '## B. Công thức giải nhanh tương tác cộng gộp\n\n' +
      '- Nếu $n$ cặp gene dị hợp tương tác cộng gộp lai với nhau ($AaBbDd \\times AaBbDd$, $n = 3$):\n' +
      '  - Số nhóm kiểu hình tối đa $= 2n + 1$ (với $n = 3 \\Rightarrow 7$ nhóm kiểu hình ứng với $0, 1, 2, 3, 4, 5, 6$ allele trội).\n' +
      '  - Chiều cao (hoặc khối lượng) của cây mang $x$ allele trội: $H = H_{\\text{min}} + x \\cdot \\Delta h$ (hoặc $H_{\\text{max}} - x \\cdot \\Delta h$ nếu allele trội làm **giảm** chiều cao!).\n\n' +
      '> **Lỗi dễ nhầm:** Đọc kĩ xem mỗi allele trội làm **tăng** hay làm **giảm** giá trị tính trạng (ví dụ Bài 9 Phần III Câu 1: mỗi allele trội làm cây lúa **thấp đi** $5\\text{ cm}$!).',
  },
  {
    id: 'sh12-bai-10',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-2',
    lessonKey: 'sinh-bai-10',
    title: 'Bài 10: Di truyền giới tính và di truyền liên kết với giới tính',
    summary:
      'Cơ chế NST xác định giới tính (XX–XY, ZZ–ZW, XX–XO, đơn–lưỡng bội), gene SRY, thí nghiệm Morgan 1910 trên ruồi giấm, đặc điểm di truyền gene trên X và Y và ứng dụng thực tiễn.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 100,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm Bài 10 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. NST giới tính và Cơ chế xác định giới tính\n' +
      '- NST giới tính có ở **cả tế bào sinh dưỡng và tế bào sinh dục**, mang cả gene quy định giới tính (như gene **$SRY$** trên Y quy định giới tính nam ở người) và gene quy định tính trạng thường.\n' +
      '- Các hệ thống NST giới tính chính:\n' +
      '  - **$XX$ (cái) – $XY$ (đực):** Người, thú, ruồi giấm.\n' +
      '  - **$ZZ$ (đực) – $ZW$ (cái):** Chim, bướm, tằm, một số loài cá – bò sát.\n' +
      '  - **$XX$ (cái) – $XO$ (đực):** Châu chấu, dế, gián.\n' +
      '  - **Mức bội thể:** Ong, kiến ($2n$ cái, $n$ đực).\n\n' +
      '### 2. So sánh di truyền gene trên NST giới tính X và Y (vùng không tương đồng)\n\n' +
      '| Đặc điểm | Gene trên X (không có trên Y) | Gene trên Y (không có trên X) |\n' +
      '|---|---|---|\n' +
      '| **Kiểu di truyền** | **Di truyền chéo** (bố → con gái → cháu trai) | **Di truyền thẳng** ($100\\%$ bố → con trai) |\n' +
      '| **Lai thuận – nghịch** | Cho kết quả khác nhau ở hai giới | Chỉ biểu hiện ở giới $XY$ |\n' +
      '| **Tỉ lệ biểu hiện ở 2 giới** | Bệnh do **allele lặn** biểu hiện ở **nam nhiều hơn nữ** ($X^aY$ vs $X^aX^a$) | $100\\%$ ở nam giới |\n' +
      '| **Ví dụ kinh điển** | Mù màu đỏ – lục, máu khó đông ở người; màu mắt ruồi giấm (Morgan, 1910) | Túm lông trên vành tai, gene $SRY$ |\n\n' +
      '---\n\n' +
      '## B. Công thức & Lỗi dễ nhầm\n\n' +
      '- Phép lai điển hình hay thi: Bố bị bệnh ($X^aY$) $\\times$ Mẹ bình thường mang gene lặn ($X^AX^a$):\n' +
      '  $$F_1: \\dfrac{1}{4}X^AX^a : \\dfrac{1}{4}X^aX^a : \\dfrac{1}{4}X^AY : \\dfrac{1}{4}X^aY$$\n' +
      '  → Xác suất sinh con gái bị bệnh ($X^aX^a$) $= 25\\%$; xác suất sinh con trai bị bệnh ($X^aY$) $= 25\\%$.\n\n' +
      '> **Lỗi dễ nhầm:** Khi đề hỏi "xác suất sinh đứa con thứ 2 là **con gái bị bệnh**", lấy trực tiếp tỉ lệ $X^aX^a$ trong tổng $4$ tổ hợp ($1/4 = 25\\%$), **không** chia lại cho $1/2$ trừ khi đề nói "biết chắc chắn thai nhi là con gái".',
  },
  {
    id: 'sh12-bai-11',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-2',
    lessonKey: 'sinh-bai-11',
    title: 'Bài 11: Liên kết gene và hoán vị gene',
    summary:
      'Thí nghiệm Morgan trên ruồi giấm (đực F1 liên kết hoàn toàn, cái F1 hoán vị f=17%), cơ sở tế bào học (trao đổi chéo chromatid không chị em ở kì đầu GP I), công thức tính giao tử & tần số hoán vị gene.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 110,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm và công thức Bài 11 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. So sánh Liên kết gene hoàn toàn và Hoán vị gene\n\n' +
      '| Tiêu chí | Liên kết gene hoàn toàn | Hoán vị gene |\n' +
      '|---|---|---|\n' +
      '| **Cơ sở tế bào học** | Các gene trên cùng 1 NST phân li cùng nhau trong giảm phân | Trao đổi chéo giữa **2 chromatid khác nguồn (không chị em)** ở **kì đầu giảm phân I** |\n' +
      '| **Thí nghiệm Morgan** | Lai phân tích **ruồi đực $F_1$** ($\\frac{BV}{bv} \\times \\frac{bv}{bv}$) → $1 : 1$ | Lai phân tích **ruồi cái $F_1$** → $41{,}5\\% : 41{,}5\\% : 8{,}5\\% : 8{,}5\\%$ ($f = 17\\%$) |\n' +
      '| **Ảnh hưởng biến dị tổ hợp** | **Hạn chế** biến dị tổ hợp; duy trì ổn định nhóm tính trạng quý | **Làm tăng** biến dị tổ hợp; làm cơ sở **lập bản đồ di truyền** ($1\\% = 1\\text{ cM}$) |\n\n' +
      '---\n\n' +
      '## B. Công thức giải nhanh bài tập hoán vị gene\n\n' +
      '- **Tần số hoán vị gene ($f$):** Tổng tỉ lệ phần trăm các giao tử tái tổ hợp, luôn thỏa mãn **$0 < f \\le 50\\%$**.\n' +
      '- **Tỉ lệ giao tử của cơ thể dị hợp 2 cặp gene có tần số hoán vị $f$:**\n' +
      '  - Mỗi loại **giao tử liên kết** $= \\dfrac{1 - f}{2}$ (lớn hơn hoặc bằng $25\\%$).\n' +
      '  - Mỗi loại **giao tử hoán vị** $= \\dfrac{f}{2}$ (nhỏ hơn hoặc bằng $25\\%$).\n' +
      '  - Ví dụ: Cơ thể $\\dfrac{AB}{ab}$ với $f = 20\\%$ tạo: $\\underline{AB} = \\underline{ab} = 40\\%$; $\\underline{Ab} = \\underline{aB} = 10\\%$.\n' +
      '- **Công thức suy ngược từ đồng hợp lặn $\\dfrac{ab}{ab}$ ở đời con:**\n' +
      '  $$\\dfrac{ab}{ab} = P(\\underline{ab}_{\\text{bố}}) \\times P(\\underline{ab}_{\\text{mẹ}})$$\n' +
      '  *(Chú ý xét đủ cả 3 trường hợp kiểu gene bố mẹ: đồng hợp đều $\\frac{AB}{ab}\\times\\frac{AB}{ab}$, đều $\\times$ đối $\\frac{AB}{ab}\\times\\frac{Ab}{aB}$, hoặc đối $\\times$ đối $\\frac{Ab}{aB}\\times\\frac{Ab}{aB}$, và xét cả trường hợp hoán vị 1 bên hay 2 bên!)*\n\n' +
      '> **Lỗi dễ nhầm:** Trao đổi chéo tạo hoán vị gene xảy ra giữa hai **chromatid khác nguồn (không chị em)**, **không phải** chromatid chị em (cùng nguồn)!',
  },
  {
    id: 'sh12-bai-12',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-3',
    lessonKey: 'sinh-bai-12',
    title: 'Bài 12: Đột biến nhiễm sắc thể',
    summary:
      '4 dạng đột biến cấu trúc NST (mất, lặp, đảo, chuyển đoạn) và đột biến số lượng NST (lệch bội 2n±1, tự đa bội chẵn/lẻ, dị đa bội); nhận diện karyotype các hội chứng Down, Turner, Klinefelter, 3X, Patau.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 120,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm và bảng nhận diện Bài 12 Sinh học 12',
    contentMd:
      '## A. Đột biến cấu trúc NST (4 dạng)\n\n' +
      '| Dạng đột biến | Thay đổi chiều dài / lượng DNA | Thay đổi số lượng gene trên 1 NST | Hậu quả & Ví dụ tiêu biểu |\n' +
      '|---|---|---|---|\n' +
      '| **Mất đoạn** | Giảm | Giảm | Nghiêm trọng nhất (gây chết/giảm sức sống): hội chứng tiếng mèo kêu (mất vai ngắn NST 5), ung thư máu (mất đoạn NST 21/22) |\n' +
      '| **Lặp đoạn** | Tăng | Tăng | Tăng/giảm cường độ tính trạng (tăng hoạt tính amylase ở đại mạch; mắt dẹt ở ruồi giấm), tạo nguồn nguyên liệu tiến hóa gene mới |\n' +
      '| **Đảo đoạn** | **Không đổi** | **Không đổi** | Đổi vị trí gene, có thể đổi mức độ biểu hiện hoặc giảm khả năng sinh sản |\n' +
      '| **Chuyển đoạn** | Thường thay đổi (nếu không tương hỗ / khác kích thước) | Thay đổi thành phần & số lượng gene trong nhóm gene liên kết | Chuyển đoạn lớn gây giảm sinh sản; chuyển đoạn NST 9–22 gây ung thư bạch cầu tủy mạn |\n\n' +
      '---\n\n' +
      '## B. Đột biến số lượng NST\n\n' +
      '### 1. Đột biến lệch bội (thay đổi số lượng ở 1 hoặc một số cặp NST tương đồng)\n' +
      '- Cơ chế: Một hoặc một số cặp NST tương đồng **không phân li** trong phân bào (giảm phân hoặc nguyên phân).\n' +
      '- Các dạng phổ biến: Thể một nhiễm ($2n - 1$), Thể khuyết nhiễm ($2n - 2$), Thể ba nhiễm ($2n + 1$), Thể bốn nhiễm ($2n + 2$).\n\n' +
      '| Hội chứng ở người | Bộ NST ($2n = 46$) | Dạng lệch bội | Đặc điểm nhận biết nhanh |\n' +
      '|---|---|---|---|\n' +
      '| **Down** | **$47, +21$** | Thể ba nhiễm ($2n+1$) | $3$ NST số $21$ (cả nam và nữ), nguy cơ tăng theo tuổi mẹ $>35$ |\n' +
      '| **Patau** | **$47, +13$** | Thể ba nhiễm ($2n+1$) | $3$ NST số $13$ |\n' +
      '| **Turner** | **$45, XO$** | Thể một nhiễm ($2n-1$) | **Nữ giới** thiếu $1$ NST X ở cặp $23$ |\n' +
      '| **Klinefelter** | **$47, XXY$** | Thể ba nhiễm ($2n+1$) | **Nam giới** thừa $1$ NST X ở cặp $23$ |\n' +
      '| **Siêu nữ (3X)** | **$47, XXX$** | Thể ba nhiễm ($2n+1$) | **Nữ giới** thừa $1$ NST X ở cặp $23$ |\n\n' +
      '### 2. Đột biến đa bội (tăng số nguyên lần bộ đơn bội $n$, lớn hơn $2n$)\n' +
      '- **Tự đa bội:** Chẵn ($4n, 6n...$, hữu thụ) và lẻ ($3n, 5n...$, thường bất thụ → tạo quả không hạt như dưa hấu, nho $3n$). Hóa chất **colchicine** ức chế thoi phân bào thường dùng gây đa bội.\n' +
      '- **Dị đa bội (song nhị bội $2n_A + 2n_B$):** Lai xa kết hợp đa bội hóa.\n' +
      '- Mẹo giải bảng: Nếu loài có $k$ nhóm gene liên kết $\\Rightarrow n = k$; lấy số NST tế bào chia cho $n$ để phân biệt đa bội chẵn, đa bội lẻ và lệch bội!',
  },
  {
    id: 'sh12-bai-13',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-3',
    lessonKey: 'sinh-bai-13',
    title: 'Bài 13: Di truyền học người và di truyền y học',
    summary:
      'Phân biệt di truyền học người và di truyền y học; phương pháp nghiên cứu phả hệ và NST người; di truyền y học tư vấn, chẩn đoán trước sinh, liệu pháp gene và kĩ năng giải bài toán phả hệ.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 130,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm và mẹo giải phả hệ Bài 13 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Di truyền học người vs Di truyền y học\n' +
      '- **Di truyền học người:** Lĩnh vực nghiên cứu **cơ bản**, cung cấp thông tin về cơ chế di truyền và biến dị ở người.\n' +
      '- **Di truyền y học:** Lĩnh vực nghiên cứu **ứng dụng**, vận dụng hiểu biết di truyền học người vào giải thích nguyên nhân, chẩn đoán, phòng ngừa và điều trị bệnh di truyền.\n' +
      '- **Hai phương pháp nghiên cứu kinh điển:**\n' +
      '  - **Nghiên cứu phả hệ:** Dùng biểu tượng hình học ghi lại sự di truyền của tính trạng qua nhiều thế hệ trong một dòng họ → xác định quy luật di truyền (trội/lặn, NST thường/giới tính/ti thể).\n' +
      '  - **Nghiên cứu NST người (tế bào học):** Phân tích số lượng, hình dạng, kích thước NST (lập karyotype) phát hiện bệnh đột biến NST.\n\n' +
      '### 2. Di truyền y học tư vấn, chẩn đoán trước sinh và Liệu pháp gene\n' +
      '- **Nhiệm vụ di truyền y học tư vấn:** Chẩn đoán, tính xác suất mắc bệnh ở đời con, cho lời khuyên về kết hôn – sinh đẻ và biện pháp dự phòng (lưu ý: **không** làm nhiệm vụ sản xuất thuốc).\n' +
      '- **Chẩn đoán trước sinh:**\n' +
      '  - **Chọc dò dịch ối:** Lấy **tế bào phôi bong ra trong nước ối** để xét nghiệm NST, DNA, sinh hóa.\n' +
      '  - **Sinh thiết tua nhau thai (tuần 11–13):** Phân tích bộ NST phát hiện sớm Down và dị tật bẩm sinh.\n' +
      '- **Liệu pháp gene:** Kĩ thuật chữa trị bệnh di truyền bằng cách đưa gene lành thay thế/bổ sung chức năng cho gene đột biến gây bệnh.\n\n' +
      '---\n\n' +
      '## B. Quy trình 3 bước giải nhanh bài toán phả hệ\n\n' +
      '1. **Tìm cặp bố mẹ cùng kiểu hình sinh con khác kiểu hình:**\n' +
      '   - Bố mẹ **bình thường** sinh con **bị bệnh** $\\Rightarrow$ bệnh do **allele lặn**.\n' +
      '   - Nếu con bị bệnh là **con gái** (bố bình thường) $\\Rightarrow$ chắc chắn nằm trên **NST thường** (không thể nằm trên X vì bố bình thường luôn truyền $X^A$ cho con gái).\n' +
      '   - Bố mẹ **bị bệnh** sinh con **bình thường** $\\Rightarrow$ bệnh do **allele trội**.\n' +
      '2. **Điền kiểu gene chắc chắn trước:** Mọi người đồng hợp lặn ($aa$), bố mẹ dị hợp sinh con lặn ($Aa$), con của người $aa$ không bệnh ($Aa$).\n' +
      '3. **Tính xác suất có điều kiện:** Với cặp $Aa \\times Aa$, một người con **bình thường** có tỉ lệ kiểu gene là $\\dfrac{1}{3}AA : \\dfrac{2}{3}Aa$ (xác suất mang gene bệnh là **$\\dfrac{2}{3}$**, KHÔNG phải $\\dfrac{1}{2}$!).',
  },
  {
    id: 'sh12-bai-14',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-3',
    lessonKey: 'sinh-bai-14',
    title: 'Bài 14: Thực hành – Quan sát một số dạng đột biến NST',
    summary:
      'Thứ tự 5 bước thao tác kính hiển vi quang học (vật kính 10× → 40× → nhỏ dầu soi kính → 100× → đếm và so sánh) và nhận diện tiêu bản đột biến số lượng NST.',
    importance: 'kien_thuc_nen',
    sourceNote: SOURCE_NOTE,
    sortOrder: 140,
    status: 'published',
    changeNote: 'Biên soạn quy trình thực hành Bài 14 Sinh học 12',
    contentMd:
      '## A. Quy trình 5 bước quan sát tiêu bản NST dưới kính hiển vi quang học\n\n' +
      '1. **Đặt tiêu bản** lên bàn kính hiển vi, điều chỉnh vùng có mẫu vật vào chính giữa hiển vi trường.\n' +
      '2. Dùng **vật kính $10\\times$** tìm vùng có bộ NST phân tán đều, rõ, dễ quan sát nhất rồi đưa vào trung tâm.\n' +
      '3. Chuyển sang **vật kính $40\\times$** để quan sát rõ hơn; sau đó **nhỏ 1 giọt dầu soi kính** lên vị trí mẫu vật giữa hiển vi trường.\n' +
      '4. Chuyển sang **vật kính dầu $100\\times$** và điều chỉnh ốc vi cấp để quan sát từng NST sắc nét nhất.\n' +
      '5. **Quan sát, đếm số lượng và nhận xét hình dạng/cấu trúc các NST**, đối chiếu với bộ NST bình thường cùng loài để kết luận dạng đột biến và ghi lại kết quả.\n\n' +
      '## B. Lưu ý nhận diện nhanh tiêu bản NST người\n' +
      '- Đếm số chiếc ở cặp **21** ($3$ chiếc → thể ba nhiễm Down) và cặp **giới tính số 23** (chỉ $1$ chiếc X → thể một nhiễm Turner $45, XO$; có $XXY$ → Klinefelter $47, XXY$; có $XXX$ → Siêu nữ $47, XXX$).',
  },
  {
    id: 'sh12-bai-15',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-4',
    lessonKey: 'sinh-bai-15',
    title: 'Bài 15: Di truyền ngoài nhân',
    summary:
      'Thí nghiệm lai thuận nghịch của Correns trên cây hoa phấn (1909), cấu trúc và đặc điểm di truyền theo dòng mẹ của DNA ti thể và lục lạp, hiện tượng lá khảm, bất dục đực tế bào chất và ứng dụng.',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 150,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm Bài 15 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Thí nghiệm Correns (1909) trên cây hoa phấn (*Mirabilis jalapa*)\n' +
      '- Phép lai thuận – nghịch cho kết quả **khác nhau** và đời con luôn mang kiểu hình **giống mẹ** (cây cho noãn/nhận hạt phấn): ♀ lá xanh $\\to 100\\%$ lá xanh; ♀ lá trắng $\\to 100\\%$ lá trắng; ♀ lá khảm $\\to$ sinh ra đủ 3 loại cây (lá xanh, lá trắng, lá khảm).\n\n' +
      '### 2. Đặc điểm của DNA và di truyền ngoài nhân\n' +
      '- Vị trí: Trong **ti thể** và **lục lạp**.\n' +
      '- Cấu trúc: **Mạch kép, dạng vòng, trần** (không liên kết với protein histone như NST trong nhân), số lượng gene ít, có khả năng tự nhân đôi độc lập với phân bào.\n' +
      '- **Quy luật di truyền:**\n' +
      '  - **Di truyền theo dòng mẹ:** Giao tử cái (trứng/noãn) truyền gần như toàn bộ tế bào chất cho hợp tử.\n' +
      '  - **Phân chia không đồng đều** cho các tế bào con trong phân bào → tạo hiện tượng khảm (lá có đốm xanh, đốm trắng ở thực vật) và sự biểu hiện mức độ khác nhau giữa các mô/cá thể.\n' +
      '  - Không tuân theo các tỉ lệ phân li trội – lặn của Mendel.\n\n' +
      '### 3. Ứng dụng thực tiễn\n' +
      '- **Nông nghiệp:** Sử dụng dòng **bất dục đực tế bào chất (CMS)** (đột biến gene ti thể làm cây không tạo hạt phấn hữu thụ) làm cây mẹ tạo hạt lai $F_1$ không cần khử đực thủ công.\n' +
      '- **Y học:** Chẩn đoán, tư vấn bệnh do đột biến DNA ti thể (động kinh, mù Leber) và kĩ thuật chuyển nhân trứng (thay thế ti thể) giúp mẹ bệnh sinh con khỏe mạnh.\n' +
      '- **Tiến hóa & Pháp y:** Dùng **mtDNA** truy tìm nguồn gốc tiến hóa dòng mẹ và xác định huyết thống.\n\n' +
      '> **Lỗi dễ nhầm:** Nếu đề cho biết "lai thuận và lai nghịch cho kết quả khác nhau" (chưa nói đời con giống mẹ), có tới **2 khả năng**: gene nằm trên **NST giới tính** HOẶC gene nằm **ngoài nhân (ti thể/lục lạp)**!',
  },
  {
    id: 'sh12-bai-16',
    subject: 'sinh-hoc-12',
    chapterId: 'ch-sinh-4',
    lessonKey: 'sinh-bai-16',
    title: 'Bài 16: Tương tác giữa kiểu gene với môi trường và thành tựu chọn giống',
    summary:
      'Mối quan hệ kiểu gene – môi trường – kiểu hình, phân biệt thường biến (mềm dẻo kiểu hình) với đột biến, khái niệm mức phản ứng, kiểm soát bệnh chuyển hóa (PKU, galactosemia) và thành tựu lai hữu tính (ST25, Đài thơm 8...).',
    importance: 'trong_tam',
    sourceNote: SOURCE_NOTE,
    sortOrder: 160,
    status: 'published',
    changeNote: 'Biên soạn lý thuyết trọng tâm Bài 16 Sinh học 12',
    contentMd:
      '## A. Kiến thức trọng tâm (trong phạm vi Đề cương HKI)\n\n' +
      '### 1. Tương tác kiểu gene – môi trường, Thường biến và Mức phản ứng\n' +
      '- **Kiểu hình** là kết quả của sự tương tác giữa **kiểu gene** và **môi trường**: bố mẹ **không truyền trực tiếp kiểu hình** có sẵn cho con mà truyền **kiểu gene** (quy định khả năng phản ứng trước môi trường).\n' +
      '- **Thường biến (sự mềm dẻo kiểu hình):** Biến đổi đồng loạt, theo hướng xác định tương ứng điều kiện môi trường, giúp sinh vật thích nghi, **không làm biến đổi kiểu gene nên KHÔNG di truyền** (VD: hoa phù dung đổi màu trong ngày, hoa cẩm tú cầu đổi màu theo pH đất, cáo tuyết đổi màu lông theo mùa).\n' +
      '- **Mức phản ứng:** Tập hợp các kiểu hình của **cùng một kiểu gene** tương ứng với các điều kiện môi trường khác nhau.\n' +
      '  - Mức phản ứng do **kiểu gene quy định nên DI TRUYỀN ĐƯỢC**.\n' +
      '  - **Tính trạng số lượng** (năng suất, sản lượng sữa, khối lượng...) có **mức phản ứng rộng**; **tính trạng chất lượng** (nhóm máu, tỉ lệ bơ trong sữa...) có **mức phản ứng hẹp**.\n\n' +
      '### 2. Ứng dụng trong Y học (Kiểm soát môi trường hạn chế bệnh di truyền)\n' +
      '- **Bệnh Phenylketonuria (PKU):** Đột biến gene lặn trên NST thường gây thiếu enzyme chuyển hóa phenylalanine thành tyrosine → cần **chế độ ăn kiêng phenylalanine suốt đời** từ sơ sinh để tránh tổn thương não.\n' +
      '- **Bệnh Galactosemia:** Đột biến gene lặn gây thiếu enzyme chuyển hóa galactose thành glucose → cần **loại bỏ sữa và thực phẩm chứa galactose** khỏi khẩu phần ăn suốt đời (bệnh tồn tại suốt đời, không chữa dứt điểm bằng bổ sung enzyme trong thức ăn).\n\n' +
      '### 3. Thành tựu chọn, tạo giống bằng lai hữu tính (SGK KNTT)\n' +
      '- **Cây trồng:** Tạo giống lúa thơm **ST25** (từ cây đột biến thân tím, hạt dài trong giống **CD20**, đạt gạo ngon nhất thế giới năm 2019), giống **Đài thơm 8** (SSC lai tạo, trồng phổ biến ở ĐBSCL & Đông Nam Bộ), giống lúa chịu hạn/chịu mặn, giống ngô/cà phê/cây ăn quả năng suất cao, kháng sâu bệnh giúp giảm thuốc trừ sâu.\n' +
      '- **Vật nuôi:** Lợn lai, bò lai hướng sữa/thịt, gà lai có năng suất, chất lượng cao và an toàn.\n\n' +
      '> **Lưu ý về Đề cương gốc (tr. 40):** Phần III (3 câu trả lời ngắn) và Phần IV (2 câu tự luận) ở cuối Bài 16 trong đề cương PDF của trường thực chất kiểm tra lại kiến thức **Bài 15 – Di truyền ngoài nhân**; hệ thống vẫn giữ đúng vị trí theo đề cương và chú thích rõ trong từng câu.',
  },
];

function main() {
  const outputPath = path.join(process.cwd(), 'data', 'seed-biology-knowledge.json');
  if (CHAPTERS.length !== 4) throw new Error('Expected 4 chapters');
  if (LESSONS.length !== 16) throw new Error('Expected 16 lessons');

  const payload = { chapters: CHAPTERS, lessons: LESSONS };
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2) + '\n', 'utf-8');
  console.log(`Built ${CHAPTERS.length} chapters and ${LESSONS.length} Biology 12 Knowledge Hub lessons -> ${outputPath}`);
}

main();
