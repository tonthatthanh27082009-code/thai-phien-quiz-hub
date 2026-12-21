import type { AdminChemistryEssay } from '../../shared/types.js';

type SeedEssayInput = Omit<AdminChemistryEssay, 'createdAt' | 'updatedAt'>;

export const CHEMISTRY_ESSAYS_1_2: SeedEssayInput[] = [
  {
    id: 'HH12-TL-D1-1A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-10',
    examRef: 'Đề 1 – Phần IV – Câu 1a',
    title: 'Giải thích vì sao ướp thịt với nước ép dứa hoặc đu đủ giúp thịt nhanh mềm',
    difficulty: 'thong_hieu',
    sortOrder: 1,
    status: 'published',
    media: [],
    problemMd:
      'Bromelain và papain là những enzyme có tác dụng thủy phân protein. Bromelain có nhiều trong quả dứa (thơm) còn papain có nhiều trong quả đu đủ. Giải thích vì sao thịt được ướp với nước ép dứa hoặc đu đủ khi nấu sẽ nhanh mềm hơn.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định thành phần hóa học chính của thịt và vai trò của enzyme',
        promptMd:
          'Chọn **các nhận định đúng** về bản chất hóa học của thịt và tác dụng của bromelain / papain:',
        type: 'multi_select',
        formulaHint:
          'Thịt có thành phần chính là các protein dạng sợi dai (collagen, sợi cơ). Bromelain và papain là các enzyme thuộc nhóm protease xúc tác phản ứng thủy phân.',
        options: [
          {
            id: 'opt1',
            label: 'Thịt chứa hàm lượng lớn protein cấu trúc dạng sợi dai (như collagen, sợi cơ).',
            isCorrect: true,
            explanation:
              'Đúng — độ dai của thịt chủ yếu do các mạch polypeptide dài trong protein mô cơ và mô liên kết.',
          },
          {
            id: 'opt2',
            label: 'Bromelain (trong dứa) và papain (trong đu đủ) là các enzyme xúc tác phản ứng thủy phân protein.',
            isCorrect: true,
            explanation:
              'Đúng — hai enzyme này thuộc nhóm protease có khả năng cắt đứt mạch protein ngay ở nhiệt độ thường hoặc ấm.',
          },
          {
            id: 'opt3',
            label: 'Bromelain và papain xúc tác phản ứng trùng ngưng tạo thêm mạch protein dài hơn.',
            isCorrect: false,
            explanation:
              'Sai — chúng xúc tác phản ứng thủy phân (phân cắt mạch), ngược lại với trùng ngưng.',
          },
          {
            id: 'opt4',
            label: 'Thịt mềm hơn chỉ nhờ lượng đường glucose trong dứa làm tan hoàn toàn chất béo.',
            isCorrect: false,
            explanation:
              'Sai — nguyên nhân hóa học cốt lõi là tác dụng thủy phân protein của enzyme bromelain/papain, không phải do đường hòa tan chất béo.',
          },
        ],
        displayAnswer: 'Nhận định 1 và 2',
        explanationMd:
          'Thịt giàu **protein** có mạch dài, dai; **bromelain** và **papain** là các enzyme xúc tác phản ứng thủy phân protein.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Xác định liên kết hóa học bị phân cắt',
        promptMd:
          'Trong quá trình thủy phân protein nhờ xúc tác bromelain hoặc papain, **liên kết hóa học nào** giữa các đơn vị amino acid bị cắt đứt?',
        type: 'text',
        placeholder: 'Ví dụ: liên kết peptide hoặc -CO-NH-',
        formulaHint:
          'Các gốc $\\alpha$-amino acid trong phân tử protein nối với nhau bằng nhóm $-\\text{CO}-\\text{NH}-$ (liên kết giữa nhóm carboxyl và nhóm amino).',
        acceptableAnswers: [
          'liên kết peptide',
          'peptide',
          'liên kết peptit',
          'peptit',
          '-CO-NH-',
          'CO-NH',
          'nhóm -CO-NH-',
          'liên kết -CO-NH-',
        ],
        displayAnswer: 'Liên kết peptide ($-\\text{CO}-\\text{NH}-$)',
        explanationMd:
          'Enzyme bromelain và papain cắt đứt **liên kết peptide** ($-\\text{CO}-\\text{NH}-$) trong chuỗi polypeptide của protein.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Kết luận sản phẩm tạo thành và nguyên nhân thịt nhanh mềm',
        promptMd: 'Chọn **các ý đúng** hoàn thiện lời giải thích:',
        type: 'multi_select',
        formulaHint:
          'Khi chuỗi polypeptide dài bị cắt thành các đoạn ngắn hơn, cấu trúc sợi dai của mô thịt bị phá vỡ nên dễ nhừ hơn khi nấu.',
        options: [
          {
            id: 'res1',
            label: 'Các phân tử protein mạch dài bị phân cắt thành các chuỗi polypeptide ngắn hơn và amino acid.',
            isCorrect: true,
            explanation:
              'Đúng — quá trình thủy phân không hoàn toàn và một phần hoàn toàn tạo ra các đoạn peptide ngắn cùng amino acid tự do.',
          },
          {
            id: 'res2',
            label: 'Cấu trúc sợi cơ thịt trở nên lỏng lẻo, bớt dai nên khi nấu thịt nhanh mềm hơn.',
            isCorrect: true,
            explanation:
              'Đúng — việc phá vỡ mạng lưới sợi protein dai giúp thịt mềm nhanh và dễ thấm gia vị hơn.',
          },
          {
            id: 'res3',
            label: 'Nên đun sôi nước ép dứa thật lâu trước khi ướp để enzyme hoạt động mạnh hơn.',
            isCorrect: false,
            explanation:
              'Sai — enzyme có bản chất là protein, nếu đun sôi trước sẽ bị biến tính (đông tụ) và mất hoạt tính xúc tác.',
          },
        ],
        displayAnswer: 'Ý 1 và 2',
        explanationMd:
          'Protein bị cắt thành các đoạn peptide ngắn hơn và amino acid làm cấu trúc sợi thịt bớt dai, giúp thịt nhanh mềm khi nấu.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

1. **Bản chất của thịt:** Thành phần chính tạo nên cấu trúc sợi dai của thịt là các phân tử **protein** có khối lượng phân tử lớn (chuỗi polypeptide dài như collagen, myosin...).
2. **Tác dụng của nước ép dứa hoặc đu đủ:** Nước ép dứa chứa enzyme **bromelain**, còn nước ép đu đủ chứa enzyme **papain**. Đây đều là những enzyme xúc tác cho phản ứng **thủy phân protein** bằng cách phân cắt các **liên kết peptide** ($-\\text{CO}-\\text{NH}-$):
$$\\text{Protein} + \\text{H}_2\\text{O} \\xrightarrow{\\text{bromelain / papain}} \\text{Các chuỗi polypeptide ngắn hơn} + \\text{Amino acid}$$
3. **Kết luận:** Nhờ phản ứng thủy phân xảy ra ngay trong quá trình ướp, các sợi protein dai trong thịt bị cắt ngắn, làm cấu trúc thịt mềm ra trước nên khi nấu sẽ nhanh mềm hơn.

### Lỗi thường gặp cần tránh
- Nhầm lẫn rằng vị chua (acid) của dứa là yếu tố duy nhất — thực tế yếu tố chính theo đề bài là **xúc tác sinh học của enzyme bromelain và papain**.
- Quên nêu rõ tên liên kết bị cắt là **liên kết peptide** ($-\\text{CO}-\\text{NH}-$).`,
  },

  {
    id: 'HH12-TL-D1-1B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-8',
    examRef: 'Đề 1 – Phần IV – Câu 1b',
    title: 'Tính khối lượng benzene cần dùng để điều chế aniline qua 2 giai đoạn có hiệu suất',
    difficulty: 'van_dung',
    sortOrder: 2,
    status: 'published',
    media: [],
    problemMd:
      'Người ta điều chế aniline theo sơ đồ sau:\n\n$$\\text{Benzene} \\xrightarrow{+\\text{HNO}_3,\\ \\text{H}_2\\text{SO}_4} \\text{Nitrobenzene} \\xrightarrow{\\text{Fe}+\\text{HCl},\\ t^\\circ} \\text{Aniline}$$\n\nBiết hiệu suất giai đoạn tạo thành nitrobenzene đạt $65\\%$ và hiệu suất giai đoạn tạo thành aniline đạt $50\\%$. Tính khối lượng benzene (kg) cần dùng để điều chế $3{,}1\\text{ kg}$ aniline.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Tính hiệu suất chung của cả quá trình',
        promptMd:
          'Từ hiệu suất hai giai đoạn liên tiếp $H_1 = 65\\%$ và $H_2 = 50\\%$, tính **hiệu suất chung $H$** của cả quá trình (tính theo %):',
        type: 'number',
        unit: '%',
        roundingNote: 'Nhập kết quả theo đơn vị % (ví dụ: 32,5)',
        formulaHint:
          'Hiệu suất chung của chuỗi phản ứng nối tiếp: $H = H_1 \\times H_2 = \\dfrac{65 \\times 50}{100}\\%$.',
        expectedNumber: 32.5,
        tolerance: 0.1,
        displayAnswer: '32,5%',
        explanationMd:
          'Hiệu suất chung của cả hai giai đoạn là $H = 65\\% \\times 50\\% = 32{,}5\\%$ (tương đương $0{,}325$).',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Tính khối lượng benzene cần dùng theo lí thuyết ($H = 100\\%$)',
        promptMd:
          'Theo sơ đồ $\\text{C}_6\\text{H}_6\\ (M = 78) \\to \\text{C}_6\\text{H}_5\\text{NO}_2 \\to \\text{C}_6\\text{H}_5\\text{NH}_2\\ (M = 93)$ với tỉ lệ mol $1:1$, tính khối lượng **benzene theo lí thuyết** để tạo $3{,}1\\text{ kg}$ aniline:',
        type: 'number',
        unit: 'kg',
        roundingNote: 'Nhập số thập phân chính xác (dấu phẩy hoặc dấu chấm)',
        formulaHint:
          '$n_{\\text{C}_6\\text{H}_6\\text{ (LT)}} = n_{\\text{C}_6\\text{H}_5\\text{NH}_2} = \\dfrac{3{,}1}{93}\\text{ kmol} \\Rightarrow m_{\\text{C}_6\\text{H}_6\\text{ (LT)}} = \\dfrac{3{,}1}{93} \\times 78\\text{ (kg)}$.',
        expectedNumber: 2.6,
        tolerance: 0.02,
        displayAnswer: '2,6 kg',
        explanationMd:
          'Ta có $n_{\\text{aniline}} = \\dfrac{3{,}1}{93} = \\dfrac{1}{30}\\text{ kmol}$. Do tỉ lệ mol $1:1$, $m_{\\text{benzene (LT)}} = \\dfrac{1}{30} \\times 78 = 2{,}6\\text{ kg}$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Tính khối lượng benzene thực tế cần dùng',
        promptMd:
          'Vì tính lượng **chất tham gia** cần lấy khi hiệu suất $H = 32{,}5\\%$, hãy tính khối lượng benzene thực tế cần dùng (kg):',
        type: 'number',
        unit: 'kg',
        roundingNote: 'Kết quả là một số nguyên',
        formulaHint:
          'Khi tìm lượng chất đầu (chất tham gia), phải **chia cho hiệu suất**: $m_{\\text{thực tế}} = \\dfrac{m_{\\text{lí thuyết}}}{H} = \\dfrac{2{,}6}{0{,}325}$.',
        expectedNumber: 8,
        tolerance: 0.05,
        displayAnswer: '8 kg',
        explanationMd:
          'Khối lượng benzene thực tế cần dùng là $m_{\\text{C}_6\\text{H}_6} = \\dfrac{2{,}6}{0{,}325} = 8\\text{ kg}$.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Sơ đồ chuyển hóa và phân tử khối:**
$$\\text{C}_6\\text{H}_6 \\xrightarrow{H_1 = 65\\%} \\text{C}_6\\text{H}_5\\text{NO}_2 \\xrightarrow{H_2 = 50\\%} \\text{C}_6\\text{H}_5\\text{NH}_2$$
- $M_{\\text{C}_6\\text{H}_6} = 6 \\times 12 + 6 = 78\\text{ g/mol}$
- $M_{\\text{C}_6\\text{H}_5\\text{NH}_2} = 6 \\times 12 + 7 + 14 = 93\\text{ g/mol}$

**2. Hiệu suất chung của quá trình:**
$$H = H_1 \\times H_2 = 0{,}65 \\times 0{,}50 = 0{,}325\\ (32{,}5\\%)$$

**3. Tính số mol (kmol) và khối lượng benzene cần dùng:**
- Số kmol aniline thu được: $n_{\\text{C}_6\\text{H}_5\\text{NH}_2} = \\dfrac{3{,}1}{93} = \\dfrac{1}{30}\\text{ kmol}$.
- Theo sơ đồ tỉ lệ $1:1$, lượng benzene lí thuyết cần dùng:
$$m_{\\text{benzene (LT)}} = \\dfrac{1}{30} \\times 78 = 2{,}6\\text{ kg}$$
- Do hiệu suất chung chỉ đạt $32{,}5\\%$, khối lượng benzene thực tế cần lấy:
$$m_{\\text{benzene (TT)}} = \\dfrac{2{,}6}{0{,}325} = 8\\text{ kg}$$

### Lỗi thường gặp cần tránh
- **Nhân thay vì chia cho hiệu suất:** Tính chất tham gia phải **chia cho $H$** (lấy nhiều hơn lí thuyết); chỉ khi tính sản phẩm mới nhân với $H$.
- **Cộng hai hiệu suất** ($65\\% + 50\\%$) thay vì nhân hai hiệu suất ($65\\% \\times 50\\%$).`,
  },

  {
    id: 'HH12-TL-D1-2A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-13',
    examRef: 'Đề 1 – Phần IV – Câu 2a',
    title: 'Viết phương trình hóa học điều chế PE và PS từ các monomer',
    difficulty: 'nhan_biet',
    sortOrder: 3,
    status: 'published',
    media: [],
    problemMd: 'Viết phương trình hóa học của phản ứng điều chế PE, PS từ các monomer.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định monomer điều chế polyethylene (PE)',
        promptMd: 'Nhập công thức cấu tạo thu gọn (hoặc tên gọi) của monomer điều chế **PE**:',
        type: 'text',
        placeholder: 'Ví dụ: CH2=CH2',
        formulaHint: 'PE là viết tắt của poly**ethylene**, được trùng hợp từ alkene đơn giản nhất có 2 nguyên tử C.',
        acceptableAnswers: ['CH2=CH2', 'H2C=CH2', 'C2H4', 'ethylene', 'etilen', 'ethene'],
        displayAnswer: '$\\text{CH}_2\\text{=CH}_2$ (ethylene)',
        explanationMd: 'Monomer điều chế PE là **ethylene** ($\\text{CH}_2\\text{=CH}_2$).',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Xác định monomer điều chế polystyrene (PS)',
        promptMd: 'Nhập công thức cấu tạo thu gọn (hoặc tên gọi) của monomer điều chế **PS**:',
        type: 'text',
        placeholder: 'Ví dụ: CH2=CH-C6H5 hoặc C6H5-CH=CH2',
        formulaHint:
          'PS là viết tắt của poly**styrene**, monomer là vòng benzene gắn nhóm vinyl ($-\\text{CH=CH}_2$).',
        acceptableAnswers: [
          'CH2=CH-C6H5',
          'C6H5-CH=CH2',
          'C6H5CH=CH2',
          'CH2=CHC6H5',
          'CH2=CH(C6H5)',
          'styrene',
          'stiren',
          'vinylbenzene',
          'phenylethene',
        ],
        displayAnswer: '$\\text{C}_6\\text{H}_5\\text{-CH=CH}_2$ (styrene)',
        explanationMd: 'Monomer điều chế PS là **styrene** ($\\text{C}_6\\text{H}_5\\text{-CH=CH}_2$).',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Nhận diện đúng phương trình và mắt xích polymer',
        promptMd: 'Chọn **các phương trình hóa học viết đúng** điều chế PE và PS:',
        type: 'multi_select',
        formulaHint:
          'Cả PE và PS đều điều chế bằng phản ứng **trùng hợp** (phá vỡ liên kết $\\pi$ của nối đôi $\\text{C=C}$), không tách nước. Nhóm $-\\text{C}_6\\text{H}_5$ của PS là nhánh gắn ngoài mạch chính.',
        options: [
          {
            id: 'pe_ok',
            label: '$n\\text{CH}_2\\text{=CH}_2 \\xrightarrow{t^\\circ, p, \\text{xt}} (-\\text{CH}_2-\\text{CH}_2-)_n$',
            isCorrect: true,
            explanation: 'Đúng — phản ứng trùng hợp ethylene tạo polyethylene (PE).',
          },
          {
            id: 'ps_ok',
            label:
              '$n\\text{CH}_2\\text{=CH}(\\text{C}_6\\text{H}_5) \\xrightarrow{t^\\circ, p, \\text{xt}} (-\\text{CH}_2-\\text{CH}(\\text{C}_6\\text{H}_5)-)_n$',
            isCorrect: true,
            explanation: 'Đúng — vòng $-\\text{C}_6\\text{H}_5$ nằm ở nhánh của nguyên tử C số 2, mạch chính chỉ gồm các nguyên tử C từ nhóm vinyl.',
          },
          {
            id: 'ps_wrong1',
            label:
              '$n\\text{C}_6\\text{H}_5\\text{CH=CH}_2 \\xrightarrow{t^\\circ, p, \\text{xt}} (-\\text{C}_6\\text{H}_4-\\text{CH}_2-\\text{CH}_2-)_n$',
            isCorrect: false,
            explanation: 'Sai — vòng benzene bền không bị mở nối đôi tham gia vào mạch chính.',
          },
          {
            id: 'pe_wrong2',
            label:
              '$n\\text{CH}_2\\text{=CH}_2 \\xrightarrow{t^\\circ, p, \\text{xt}} (-\\text{CH}_2-\\text{CH}_2-)_n + n\\text{H}_2\\text{O}$',
            isCorrect: false,
            explanation: 'Sai — đây là phản ứng trùng hợp, không có phân tử nước tách ra.',
          },
        ],
        displayAnswer: 'Phương trình 1 và 2',
        explanationMd:
          'Cả hai phản ứng đều là **phản ứng trùng hợp** (điều kiện $t^\\circ, p, \\text{xt}$), không giải phóng phân tử nhỏ.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Điều chế polyethylene (PE) bằng phản ứng trùng hợp ethylene:**
$$n\\text{CH}_2\\text{=CH}_2 \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} (-\\text{CH}_2-\\text{CH}_2-)_n$$

**2. Điều chế polystyrene (PS) bằng phản ứng trùng hợp styrene:**
$$n\\text{CH}_2\\text{=CH}(\\text{C}_6\\text{H}_5) \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} (-\\text{CH}_2-\\text{CH}(\\text{C}_6\\text{H}_5)-)_n$$

### Lỗi thường gặp cần tránh
- Quên ghi hệ số $n$ ở trước monomer và chỉ số $n$ ở ngoài dấu ngoặc mắt xích polymer.
- Quên gạch nối ở hai đầu mắt xích $(-\\text{CH}_2-\\text{CH}_2-)_n$ hoặc quên điều kiện $t^\\circ, p, \\text{xt}$.`,
  },

  {
    id: 'HH12-TL-D1-2B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-13',
    examRef: 'Đề 1 – Phần IV – Câu 2b',
    title: 'Tính số mắt xích isoprene ứng với một cầu disulfide trong cao su lưu hóa',
    difficulty: 'van_dung',
    sortOrder: 4,
    status: 'published',
    media: [],
    problemMd:
      'Cao su lưu hóa có chứa $3{,}14\\%$ lưu huỳnh. Giả thiết rằng $\\text{S}$ đã thay thế cho $\\text{H}$ ở cầu methylene trong mạch cao su. Tính số mắt xích isoprene có một cầu disulfide $-\\text{S}-\\text{S}-$?',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Tính phân tử khối của một mắt xích isoprene',
        promptMd:
          'Cao su tự nhiên là polyisoprene có mắt xích $-\\text{CH}_2-\\text{C}(\\text{CH}_3)\\text{=CH}-\\text{CH}_2-$ ($\\text{C}_5\\text{H}_8$). Tính phân tử khối của $1$ mắt xích isoprene:',
        type: 'number',
        unit: 'amu',
        formulaHint: '$M_{\\text{C}_5\\text{H}_8} = 5 \\times 12 + 8 \\times 1$.',
        expectedNumber: 68,
        tolerance: 0,
        displayAnswer: '68 amu',
        explanationMd: 'Mỗi mắt xích isoprene ($\\text{C}_5\\text{H}_8$) có phân tử khối $M = 5 \\times 12 + 8 = 68\\text{ amu}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Thiết lập công thức phân tử khối đoạn mạch có 1 cầu disulfide',
        promptMd:
          'Gọi $k$ là số mắt xích isoprene chứa $1$ cầu disulfide ($-\\text{S}-\\text{S}-$). Khi gắn $1$ cầu $-\\text{S}-\\text{S}-$ nối giữa hai mạch cao su, $2$ nguyên tử H bị thay thế. Chọn **biểu thức đúng**:',
        type: 'multi_select',
        formulaHint:
          'Cầu $-\\text{S}-\\text{S}-$ có hai đầu tự do nên phải thay thế đúng **2 nguyên tử H** ở hai nhóm $-\\text{CH}_2-$ (giảm $2\\text{ amu}$, tăng $2 \\times 32 = 64\\text{ amu}$).',
        options: [
          {
            id: 'f1',
            label: 'Công thức đoạn mạch: $\\text{C}_{5k}\\text{H}_{8k-2}\\text{S}_2$, có $M = 68k - 2 + 64 = 68k + 62$.',
            isCorrect: true,
            explanation: 'Đúng — mất 2 nguyên tử H ($-2$) và thêm 2 nguyên tử S ($+64$) nên $M = 68k + 62$.',
          },
          {
            id: 'f2',
            label: 'Phương trình tính $k$: $\\dfrac{64}{68k + 62} = \\dfrac{3{,}14}{100}$.',
            isCorrect: true,
            explanation: 'Đúng — phần trăm khối lượng lưu huỳnh bằng khối lượng 2 nguyên tử S ($64$) chia cho tổng phân tử khối đoạn mạch ($68k + 62$).',
          },
          {
            id: 'f3',
            label: 'Công thức đoạn mạch là $\\text{C}_{5k}\\text{H}_{8k}\\text{S}_2$ với $M = 68k + 64$ (không trừ 2 H).',
            isCorrect: false,
            explanation: 'Sai — đề bài nêu rõ S thay thế cho H ở cầu methylene, nên phải trừ đi 2 nguyên tử H.',
          },
        ],
        displayAnswer: 'Biểu thức 1 và 2',
        explanationMd:
          'Đoạn mạch gồm $k$ mắt xích isoprene và $1$ cầu $-\\text{S}-\\text{S}-$ có $M = 68k - 2 + 64 = 68k + 62$, suy ra $\\dfrac{64}{68k + 62} = 0{,}0314$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Giải tìm số mắt xích $k$',
        promptMd:
          'Giải phương trình $\\dfrac{64}{68k + 62} = 0{,}0314$ để tìm số mắt xích isoprene $k$ (làm tròn đến hàng đơn vị):',
        type: 'number',
        unit: 'mắt xích',
        roundingNote: 'Làm tròn đến số nguyên gần nhất',
        formulaHint:
          '$68k + 62 = \\dfrac{64}{0{,}0314} \\approx 2038{,}22 \\Rightarrow k = \\dfrac{2038{,}22 - 62}{68}$.',
        expectedNumber: 29,
        tolerance: 0.1,
        displayAnswer: '29 mắt xích',
        explanationMd:
          'Ta có $68k + 62 = \\dfrac{64}{0{,}0314} \\approx 2038{,}22 \\Rightarrow 68k \\approx 1976{,}22 \\Rightarrow k \\approx 29{,}06 \\approx 29$.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Thiết lập công thức đoạn mạch cao su lưu hóa:**
- Mỗi mắt xích isoprene là $\\text{C}_5\\text{H}_8$ ($M = 68\\text{ amu}$).
- Gọi $k$ là số mắt xích isoprene ứng với $1$ cầu nối disulfide ($-\\text{S}-\\text{S}-$).
- Vì cầu $-\\text{S}-\\text{S}-$ thay thế $2$ nguyên tử $\\text{H}$ ở các nhóm methylene ($-\\text{CH}_2-$), đoạn mạch gồm $k$ mắt xích có công thức $\\text{C}_{5k}\\text{H}_{8k-2}\\text{S}_2$:
$$M_{\\text{đoạn mạch}} = 68k - 2 + 2 \\times 32 = 68k + 62$$

**2. Lập phương trình theo hàm lượng lưu huỳnh ($3{,}14\\%$):**
$$\\%m_{\\text{S}} = \\dfrac{64}{68k + 62} \\times 100\\% = 3{,}14\\%$$
$$\\Rightarrow 68k + 62 = \\dfrac{64}{0{,}0314} \\approx 2038{,}22$$
$$\\Rightarrow 68k \\approx 1976{,}22 \\Rightarrow k \\approx 29{,}06 \\approx 29$$

**3. Kết luận:** Cứ trung bình **29 mắt xích isoprene** thì có một cầu nối disulfide $-\\text{S}-\\text{S}-$.

### Lỗi thường gặp cần tránh
- Quên trừ $2$ nguyên tử $\\text{H}$ bị thay thế (dùng $68k + 64$ thay vì $68k + 62$).
- Nhầm cầu disulfide ($-\\text{S}-\\text{S}-$, $2$ nguyên tử S, $M = 64$) thành $1$ nguyên tử S ($M = 32$).`,
  },

  {
    id: 'HH12-TL-D1-3A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-15',
    examRef: 'Đề 1 – Phần IV – Câu 3a',
    title: 'Trình bày các quá trình xảy ra trong pin Galvani Zn – Cu',
    difficulty: 'thong_hieu',
    sortOrder: 5,
    status: 'published',
    media: [
      {
        url: '/images/chemistry/galvani-zn-cu.svg',
        alt: 'Sơ đồ pin Galvani Zn – Cu',
        caption: 'Hình mô phỏng pin Galvani Zn – Cu với cầu muối KCl bão hòa',
      },
    ],
    problemMd:
      'Pin Galvani $\\text{Zn} - \\text{Cu}$ được mô phỏng qua hình trên, hãy cho biết các quá trình xảy ra trong pin.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định điện cực anode (cực âm) của pin',
        promptMd:
          'Biết $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0{,}763\\text{ V} < E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}340\\text{ V}$. Kim loại nào đóng vai trò **anode (cực âm)**?',
        type: 'text',
        placeholder: 'Ví dụ: Zn',
        formulaHint:
          'Kim loại có thế điện cực chuẩn **nhỏ hơn** (tính khử mạnh hơn) đóng vai trò **anode (cực âm)**.',
        acceptableAnswers: ['Zn', 'kẽm', 'thanh Zn', 'điện cực Zn', 'zinc'],
        displayAnswer: 'Thanh $\\text{Zn}$ (cực âm / anode)',
        explanationMd:
          'Vì $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} < E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}}$, **Zn** là kim loại có tính khử mạnh hơn nên đóng vai trò **anode (cực âm)**, còn **Cu** là **cathode (cực dương)**.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Xác định các bán phản ứng tại hai điện cực và chiều dòng electron',
        promptMd: 'Chọn **tất cả các quá trình xảy ra đúng** khi pin Galvani $\\text{Zn} - \\text{Cu}$ hoạt động:',
        type: 'multi_select',
        formulaHint:
          'Ghi nhớ quy tắc **An-Ox / Cat-Red**: Tại **Anode** xảy ra quá trình **oxi hóa** (nhường $e$); tại **Cathode** xảy ra quá trình **khử** (nhận $e$). Electron đi từ cực âm sang cực dương ở mạch ngoài.',
        options: [
          {
            id: 'p1',
            label: 'Tại anode ($-$): xảy ra quá trình oxi hóa $\\text{Zn} \\to \\text{Zn}^{2+} + 2e$ (thanh Zn bị ăn mòn dần).',
            isCorrect: true,
            explanation: 'Đúng — nguyên tử Zn nhường $2e$ tan vào dung dịch dưới dạng ion $\\text{Zn}^{2+}$.',
          },
          {
            id: 'p2',
            label: 'Tại cathode ($+$): xảy ra quá trình khử $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$ (kim loại Cu bám thêm vào thanh Cu).',
            isCorrect: true,
            explanation: 'Đúng — ion $\\text{Cu}^{2+}$ trong dung dịch nhận $2e$ tạo thành Cu kim loại bám lên cực đồng.',
          },
          {
            id: 'p3',
            label: 'Ở mạch ngoài, electron di chuyển từ điện cực $\\text{Zn}$ (anode) sang điện cực $\\text{Cu}$ (cathode).',
            isCorrect: true,
            explanation: 'Đúng — electron luôn chạy từ cực âm (nơi sinh ra $e$) qua dây dẫn sang cực dương (nơi tiêu thụ $e$).',
          },
          {
            id: 'p4',
            label: 'Cầu muối cho phép các ion di chuyển giữa hai dung dịch để khép kín mạch và đảm bảo trung hòa điện tích.',
            isCorrect: true,
            explanation: 'Đúng — anion (như $\\text{Cl}^-$) chuyển sang cốc anode để trung hòa $\\text{Zn}^{2+}$ dư; cation (như $\\text{K}^+$) chuyển sang cốc cathode.',
          },
          {
            id: 'p5',
            label: 'Electron đi xuyên qua dung dịch cầu muối từ cực Cu sang cực Zn.',
            isCorrect: false,
            explanation: 'Sai — trong dung dịch và cầu muối chỉ có **ion** di chuyển, electron chỉ chạy trong dây dẫn kim loại ở mạch ngoài.',
          },
        ],
        displayAnswer: 'Các quá trình 1, 2, 3 và 4',
        explanationMd:
          'Tại anode (Zn) xảy ra oxi hóa Zn; tại cathode (Cu) xảy ra khử $\\text{Cu}^{2+}$; electron đi từ Zn sang Cu ở mạch ngoài và cầu muối cân bằng điện tích bằng sự di chuyển ion.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Viết phương trình hóa học tổng xảy ra trong pin',
        promptMd:
          'Cộng hai bán phản ứng tại hai điện cực, viết phương trình ion thu gọn của phản ứng tổng xảy ra trong pin:',
        type: 'text',
        placeholder: 'Ví dụ: Zn + Cu2+ -> Zn2+ + Cu',
        formulaHint: 'Cộng $\\text{Zn} \\to \\text{Zn}^{2+} + 2e$ với $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$ và triệt tiêu $2e$.',
        acceptableAnswers: [
          'Zn + Cu2+ -> Zn2+ + Cu',
          'Zn + Cu^2+ -> Zn^2+ + Cu',
          'Cu2+ + Zn -> Cu + Zn2+',
          'Cu2+ + Zn -> Zn2+ + Cu',
          'Zn + Cu2+ -> Cu + Zn2+',
          'Zn + CuSO4 -> ZnSO4 + Cu',
        ],
        displayAnswer: '$\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$',
        explanationMd:
          'Phản ứng tổng trong pin là $\\text{Zn} + \\text{Cu}^{2+} \\to \\text{Zn}^{2+} + \\text{Cu}$ (hóa năng chuyển hóa thành điện năng).',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

Trong pin Galvani $\\text{Zn} - \\text{Cu}$ (vì $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0{,}763\\text{ V} < E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}340\\text{ V}$):

1. **Tại anode (cực âm, thanh Zn):** Xảy ra **quá trình oxi hóa**:
$$\\text{Zn}(s) \\to \\text{Zn}^{2+}(aq) + 2e$$
Thanh kẽm tan dần vào dung dịch, khối lượng giảm dần.

2. **Tại cathode (cực dương, thanh Cu):** Xảy ra **quá trình khử**:
$$\\text{Cu}^{2+}(aq) + 2e \\to \\text{Cu}(s)$$
Kim loại đồng sinh ra bám vào thanh đồng, khối lượng thanh đồng tăng dần.

3. **Sự di chuyển của electron và ion:**
- Electron theo dây dẫn mạch ngoài di chuyển từ **anode ($\\text{Zn}$)** sang **cathode ($\\text{Cu}$)** tạo dòng điện.
- Trong **cầu muối**, các ion di chuyển giữa hai dung dịch (anion về phía anode, cation về phía cathode) để khép kín mạch điện và duy trì sự trung hòa điện tích của hai dung dịch.

4. **Phản ứng hóa học xảy ra trong pin:**
$$\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$$

### Lỗi thường gặp cần tránh
- Nhầm dấu cực của **pin điện hóa** với **bình điện phân**: trong pin điện hóa, **anode là cực âm ($-$)** và **cathode là cực dương ($+$)**.
- Nhầm lẫn chiều dòng electron (từ âm sang dương) với chiều quy ước dòng điện (từ dương sang âm).`,
  },

  {
    id: 'HH12-TL-D1-3B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-16',
    examRef: 'Đề 1 – Phần IV – Câu 3b',
    title: 'Tính khối lượng kim loại bám trên cathode khi điện phân dung dịch AgNO3 và Cu(NO3)2',
    difficulty: 'van_dung',
    sortOrder: 6,
    status: 'published',
    media: [],
    problemMd:
      'Điện phân $200\\text{ mL}$ dung dịch hỗn hợp $\\text{AgNO}_3\\ 0{,}1\\text{ M}$ và $\\text{Cu(NO}_3)_2\\ 0{,}2\\text{ M}$ với điện cực trơ và cường độ dòng điện bằng $5\\text{ A}$. Sau $19\\text{ phút } 18\\text{ giây}$ dừng điện phân, lấy cathode sấy khô thấy tăng $m\\text{ g}$. Tìm $m$.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Đổi thời gian và tính tổng số mol electron trao đổi ($n_e$)',
        promptMd:
          'Đổi $t = 19\\text{ phút } 18\\text{ giây}$ sang giây rồi áp dụng định luật Faraday tính tổng số mol electron trao đổi $n_e$:',
        type: 'number',
        unit: 'mol',
        formulaHint:
          '$t = 19 \\times 60 + 18 = 1158\\text{ s}$. Công thức Faraday: $n_e = \\dfrac{I \\cdot t}{F}$ với $F = 96\\,500\\text{ C/mol}$.',
        expectedNumber: 0.06,
        tolerance: 0.001,
        displayAnswer: '0,06 mol',
        explanationMd:
          'Ta có $t = 19 \\times 60 + 18 = 1158\\text{ s} \\Rightarrow n_e = \\dfrac{5 \\times 1158}{96\\,500} = 0{,}06\\text{ mol}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Xác định số mol ion ban đầu và thứ tự khử tại cathode',
        promptMd: 'Chọn **các nhận định đúng** về số mol ion và thứ tự điện phân ở cathode:',
        type: 'multi_select',
        formulaHint:
          'Tính $n = C_M \\cdot V$ ($V = 0{,}2\\text{ L}$). Tại cathode, ion kim loại có **tính oxi hóa mạnh hơn** ($E^\\circ$ lớn hơn) bị khử trước.',
        options: [
          {
            id: 'c1',
            label: '$n_{\\text{Ag}^+} = 0{,}2 \\times 0{,}1 = 0{,}02\\text{ mol}$ và $n_{\\text{Cu}^{2+}} = 0{,}2 \\times 0{,}2 = 0{,}04\\text{ mol}$.',
            isCorrect: true,
            explanation: 'Đúng — tính trực tiếp từ thể tích $0{,}2\\text{ L}$ và nồng độ mol đề cho.',
          },
          {
            id: 'c2',
            label: 'Ion $\\text{Ag}^+$ bị khử trước ($\\text{Ag}^+ + 1e \\to \\text{Ag}$), tiêu thụ hết $0{,}02\\text{ mol } e$.',
            isCorrect: true,
            explanation:
              'Đúng — vì $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0{,}799\\text{ V} > E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}340\\text{ V}$ nên $\\text{Ag}^+$ bị khử hết trước, dùng $0{,}02\\text{ mol } e$ và tạo $0{,}02\\text{ mol Ag}$.',
          },
          {
            id: 'c3',
            label: 'Ion $\\text{Cu}^{2+}$ bị khử trước vì nồng độ lớn hơn nồng độ $\\text{Ag}^+$.',
            isCorrect: false,
            explanation: 'Sai — thứ tự khử tại cathode phụ thuộc vào thế điện cực chuẩn (tính oxi hóa), không phụ thuộc nồng độ lớn hơn.',
          },
          {
            id: 'c4',
            label: 'Sau khi $\\text{Ag}^+$ hết, còn dư $0{,}04\\text{ mol } e$ dùng để khử một phần ion $\\text{Cu}^{2+}$.',
            isCorrect: true,
            explanation:
              'Đúng — lượng electron cần để khử hết $0{,}04\\text{ mol Cu}^{2+}$ là $0{,}08\\text{ mol } e > 0{,}04\\text{ mol } e$, nên $\\text{Cu}^{2+}$ chỉ bị khử một phần (chưa điện phân đến nước).',
          },
        ],
        displayAnswer: 'Nhận định 1, 2 và 4',
        explanationMd:
          '$\\text{Ag}^+$ ($0{,}02\\text{ mol}$) bị khử hết trước tốn $0{,}02\\text{ mol } e$; lượng $0{,}04\\text{ mol } e$ còn lại khử một phần $\\text{Cu}^{2+}$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Tính số mol $\\text{Cu}$ bám trên cathode',
        promptMd:
          'Từ lượng electron còn lại $n_{e\\text{ còn}} = 0{,}04\\text{ mol}$ và bán phản ứng $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$, tính số mol $\\text{Cu}$ tạo thành:',
        type: 'number',
        unit: 'mol',
        formulaHint: 'Mỗi nguyên tử Cu nhận $2e$: $n_{\\text{Cu}} = \\dfrac{n_{e\\text{ còn}}}{2}$.',
        expectedNumber: 0.02,
        tolerance: 0.001,
        displayAnswer: '0,02 mol',
        explanationMd: '$n_{\\text{Cu}} = \\dfrac{0{,}04}{2} = 0{,}02\\text{ mol}$ (nhỏ hơn $0{,}04\\text{ mol Cu}^{2+}$ ban đầu).',
      },
      {
        id: 'step-4',
        title: 'Bước 4: Tính khối lượng cathode tăng $m$',
        promptMd:
          'Tính tổng khối lượng kim loại ($\\text{Ag}$ và $\\text{Cu}$) bám trên cathode (cho $M_{\\text{Ag}} = 108$, $M_{\\text{Cu}} = 64$):',
        type: 'number',
        unit: 'g',
        roundingNote: 'Nhập kết quả chính xác đến 2 chữ số thập phân',
        formulaHint: '$m = m_{\\text{Ag}} + m_{\\text{Cu}} = n_{\\text{Ag}} \\cdot 108 + n_{\\text{Cu}} \\cdot 64$.',
        expectedNumber: 3.44,
        tolerance: 0.01,
        displayAnswer: '3,44 g',
        explanationMd:
          '$m = 0{,}02 \\times 108 + 0{,}02 \\times 64 = 2{,}16 + 1{,}28 = 3{,}44\\text{ g}$.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Tính số mol các ion ban đầu và tổng số mol electron trao đổi:**
- $n_{\\text{Ag}^+} = 0{,}2 \\times 0{,}1 = 0{,}02\\text{ mol}$
- $n_{\\text{Cu}^{2+}} = 0{,}2 \\times 0{,}2 = 0{,}04\\text{ mol}$
- Thời gian điện phân: $t = 19 \\times 60 + 18 = 1158\\text{ giây}$.
- Tổng số mol electron trao đổi ở mỗi điện cực:
$$n_e = \\dfrac{I \\cdot t}{F} = \\dfrac{5 \\times 1158}{96\\,500} = 0{,}06\\text{ mol}$$

**2. Thứ tự các bán phản ứng tại cathode ($-$):**
Vì $E^\\circ_{\\text{Ag}^+/\\text{Ag}} > E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}}$, $\\text{Ag}^+$ bị khử trước:
- Giai đoạn 1: $\\text{Ag}^+ + 1e \\to \\text{Ag}$
  Số mol $\\text{Ag}^+$ bị khử hết là $0{,}02\\text{ mol}$ $\\Rightarrow n_{e(1)} = 0{,}02\\text{ mol}$, thu được $0{,}02\\text{ mol Ag}$.
- Giai đoạn 2: Số mol electron còn lại là $n_{e(2)} = 0{,}06 - 0{,}02 = 0{,}04\\text{ mol}$.
  Bán phản ứng: $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$.
  Số mol $\\text{Cu}$ sinh ra: $n_{\\text{Cu}} = \\dfrac{0{,}04}{2} = 0{,}02\\text{ mol} < 0{,}04\\text{ mol}$ ($\\text{Cu}^{2+}$ còn dư, nước chưa bị điện phân).

**3. Khối lượng cathode tăng:**
$$m = m_{\\text{Ag}} + m_{\\text{Cu}} = 0{,}02 \\times 108 + 0{,}02 \\times 64 = 2{,}16 + 1{,}28 = 3{,}44\\text{ g}$$

### Lỗi thường gặp cần tránh
- Quên chia $2$ khi tính số mol $\\text{Cu}$ từ số mol electron ($\\text{Cu}^{2+}$ nhận $2e$, khác $\\text{Ag}^+$ nhận $1e$).
- Giả sử cả hai muối đều bị điện phân hết mà không so sánh với tổng $n_e$.`,
  },

  {
    id: 'HH12-TL-D2-1A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-8',
    examRef: 'Đề 2 – Phần IV – Câu 1a',
    title: 'Xác định công thức phân tử của amine đơn chức từ phản ứng trung hòa với HCl',
    difficulty: 'thong_hieu',
    sortOrder: 7,
    status: 'published',
    media: [],
    problemMd:
      'Để trung hòa $25\\text{ gam}$ dung dịch của một amine đơn chức X nồng độ $12{,}4\\%$ cần dùng $100\\text{ mL}$ dung dịch $\\text{HCl } 1\\text{ M}$. Xác định công thức phân tử của X.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Tính khối lượng chất tan amine X',
        promptMd: 'Tính khối lượng chất tan amine X có trong $25\\text{ gam}$ dung dịch nồng độ $12{,}4\\%$:',
        type: 'number',
        unit: 'g',
        formulaHint: '$m_{\\text{ct}} = \\dfrac{m_{\\text{dd}} \\cdot C\\%}{100\\%}$.',
        expectedNumber: 3.1,
        tolerance: 0.01,
        displayAnswer: '3,1 g',
        explanationMd: '$m_X = \\dfrac{25 \\times 12{,}4}{100} = 3{,}1\\text{ g}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Tính số mol HCl và suy ra số mol amine X',
        promptMd:
          'Tính số mol $\\text{HCl}$ trong $100\\text{ mL}$ dung dịch $1\\text{ M}$. Vì X là amine **đơn chức**, hãy suy ra số mol của X:',
        type: 'number',
        unit: 'mol',
        formulaHint:
          '$n_{\\text{HCl}} = C_M \\cdot V = 1 \\times 0{,}1$. Amine đơn chức phản ứng với $\\text{HCl}$ theo tỉ lệ mol $1:1$.',
        expectedNumber: 0.1,
        tolerance: 0.001,
        displayAnswer: '0,1 mol',
        explanationMd: '$n_X = n_{\\text{HCl}} = 0{,}1 \\times 1 = 0{,}1\\text{ mol}$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Tính phân tử khối của X',
        promptMd: 'Tính phân tử khối $M_X$ của amine X:',
        type: 'number',
        unit: 'g/mol',
        formulaHint: '$M_X = \\dfrac{m_X}{n_X}$.',
        expectedNumber: 31,
        tolerance: 0.1,
        displayAnswer: '31 g/mol',
        explanationMd: '$M_X = \\dfrac{3{,}1}{0{,}1} = 31\\text{ g/mol}$.',
      },
      {
        id: 'step-4',
        title: 'Bước 4: Suy ra công thức phân tử của X',
        promptMd:
          'Từ $M_X = 31\\text{ g/mol}$ (chứa $1$ nguyên tử $\\text{N}$ có $M = 14$), nhập **công thức phân tử** của amine X:',
        type: 'text',
        placeholder: 'Ví dụ: CH5N',
        formulaHint:
          'Phần hydrocarbon còn lại có khối lượng $31 - 14 = 17\\text{ amu} \\Rightarrow 1\\text{ C } (12) + 5\\text{ H } (5) = 17$.',
        acceptableAnswers: ['CH5N', 'CH3NH2', 'CH3-NH2', 'methylamine', 'metylamin'],
        displayAnswer: '$\\text{CH}_5\\text{N}$ ($\\text{CH}_3\\text{NH}_2$)',
        explanationMd:
          'Phần gốc + H còn lại là $31 - 14 = 17$ ứng với $\\text{CH}_5$, vậy công thức phân tử của X là **$\\text{CH}_5\\text{N}$** (methylamine, $\\text{CH}_3\\text{NH}_2$).',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Tính khối lượng amine X:**
$$m_X = \\dfrac{25 \\times 12{,}4}{100} = 3{,}1\\text{ g}$$

**2. Tính số mol $\\text{HCl}$ và số mol amine X:**
- $n_{\\text{HCl}} = 0{,}1 \\times 1 = 0{,}1\\text{ mol}$.
- Vì X là amine đơn chức nên phản ứng với $\\text{HCl}$ theo tỉ lệ mol $1:1$:
$$\\text{RNH}_2 + \\text{HCl} \\to \\text{RNH}_3\\text{Cl}$$
$$\\Rightarrow n_X = n_{\\text{HCl}} = 0{,}1\\text{ mol}$$

**3. Xác định phân tử khối và công thức phân tử của X:**
$$M_X = \\dfrac{m_X}{n_X} = \\dfrac{3{,}1}{0{,}1} = 31\\text{ g/mol}$$
- Gọi công thức phân tử X là $\\text{C}_x\\text{H}_y\\text{N}$: $12x + y + 14 = 31 \\Rightarrow 12x + y = 17 \\Rightarrow x = 1,\\ y = 5$.
- Vậy **công thức phân tử của X là $\\text{CH}_5\\text{N}$** (methylamine, $\\text{CH}_3\\text{NH}_2$).

### Lỗi thường gặp cần tránh
- Quên đổi $100\\text{ mL} = 0{,}1\\text{ L}$ khi tính số mol $\\text{HCl}$.
- Lấy khối lượng dung dịch ($25\\text{ g}$) chia trực tiếp cho số mol mà quên nhân với $C\\% = 12{,}4\\%$.`,
  },

  {
    id: 'HH12-TL-D2-1B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-10',
    examRef: 'Đề 2 – Phần IV – Câu 1b',
    title: 'Viết 2 phương trình hóa học minh họa phản ứng có enzyme làm xúc tác',
    difficulty: 'nhan_biet',
    sortOrder: 8,
    status: 'published',
    media: [],
    problemMd:
      'Viết $2$ phương trình hóa học minh họa cho phản ứng có **enzyme** làm xúc tác mà em đã học.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Cân bằng phương trình lên men rượu glucose nhờ xúc tác enzyme',
        promptMd: 'Điền hệ số cân bằng thích hợp cho phương trình lên men glucose thành ethanol:',
        type: 'coefficients',
        equationSegments: [
          '',
          '$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}}$',
          '$\\text{C}_2\\text{H}_5\\text{OH} +$',
          '$\\text{CO}_2$',
        ],
        conditionLabel: 'Xúc tác: enzyme',
        formulaHint:
          'Mỗi phân tử glucose ($6\\text{ C}$) phân cắt tạo $2$ phân tử ethanol ($2 \\times 2 = 4\\text{ C}$) và $2$ phân tử $\\text{CO}_2$ ($2\\text{ C}$).',
        expectedCoefficients: [1, 2, 2],
        displayAnswer: '$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2$',
        explanationMd:
          'Phương trình cân bằng là $\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Chọn thêm các phương trình ĐÚNG có xúc tác enzyme',
        promptMd:
          'Chọn **tất cả các phương trình hóa học đúng** có enzyme làm xúc tác trong chương trình Hóa học 12:',
        type: 'multi_select',
        formulaHint:
          'Các phản ứng thủy phân tinh bột, cellulose, saccharose, lipid, protein và phản ứng lên men sinh học đều có thể dùng enzyme làm xúc tác.',
        options: [
          {
            id: 'e1',
            label: '$(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n + n\\text{H}_2\\text{O} \\xrightarrow{\\text{enzyme}} n\\text{C}_6\\text{H}_{12}\\text{O}_6$ (thủy phân tinh bột)',
            isCorrect: true,
            explanation: 'Đúng — tinh bột bị thủy phân từng nấc nhờ enzyme amylase/maltase tạo glucose.',
          },
          {
            id: 'e2',
            label: '$\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{enzyme}} \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (glucose)} + \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (fructose)}$',
            isCorrect: true,
            explanation: 'Đúng — phản ứng thủy phân saccharose có thể dùng xúc tác acid hoặc enzyme invertase.',
          },
          {
            id: 'e3',
            label: '$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{CH}_3\\text{CH(OH)COOH}$ (lên men lactic)',
            isCorrect: true,
            explanation: 'Đúng — đây là phản ứng lên men lactic glucose tạo lactic acid nhờ enzyme vi khuẩn lactic.',
          },
          {
            id: 'e4',
            label: '$n\\text{CH}_2\\text{=CH}_2 \\xrightarrow{\\text{enzyme}} (-\\text{CH}_2-\\text{CH}_2-)_n$',
            isCorrect: false,
            explanation: 'Sai — trùng hợp ethylene sản xuất nhựa PE dùng nhiệt độ, áp suất và xúc tác hóa học, không dùng enzyme.',
          },
        ],
        displayAnswer: 'Các phương trình 1, 2 và 3',
        explanationMd:
          'Các phản ứng sinh hóa như thủy phân tinh bột, thủy phân saccharose, lên men rượu và lên men lactic đều sử dụng xúc tác enzyme.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

Học sinh có thể chọn viết **2 trong các phương trình tiêu biểu** sau (ghi rõ điều kiện **enzyme** trên mũi tên):

1. **Phản ứng lên men rượu glucose:**
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2$$

2. **Phản ứng thủy phân tinh bột (hoặc cellulose):**
$$(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n + n\\text{H}_2\\text{O} \\xrightarrow{\\text{enzyme}} n\\text{C}_6\\text{H}_{12}\\text{O}_6$$

3. *(Lựa chọn thay thế hợp lệ)* **Phản ứng lên men lactic glucose:**
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{CH}_3\\text{CH(OH)COOH}$$

4. *(Lựa chọn thay thế hợp lệ)* **Phản ứng thủy phân saccharose:**
$$\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{enzyme}} \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (glucose)} + \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (fructose)}$$

### Lỗi thường gặp cần tránh
- Quên ghi chữ **enzyme** trên mũi tên phản ứng.
- Cân bằng thiếu hệ số $2$ ở phản ứng lên men hoặc hệ số $n$ ở phản ứng thủy phân tinh bột.`,
  },

  {
    id: 'HH12-TL-D2-2A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-12',
    examRef: 'Đề 2 – Phần IV – Câu 2a',
    title: 'Viết phương trình polymer hóa propene và chloroprene',
    difficulty: 'thong_hieu',
    sortOrder: 9,
    status: 'published',
    media: [],
    problemMd:
      'Viết các phương trình hóa học của phản ứng polymer hóa các monomer sau:\n\n(1) $\\text{CH}_3\\text{CH=CH}_2$\n\n(2) $\\text{CH}_2\\text{=CClCH=CH}_2$',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định tên monomer và loại phản ứng polymer hóa',
        promptMd: 'Chọn **các nhận định đúng** về hai monomer (1) và (2):',
        type: 'multi_select',
        formulaHint:
          'Cả hai monomer đều chứa liên kết đôi $\\text{C=C}$ kém bền nên tham gia phản ứng **trùng hợp** (không tách nước).',
        options: [
          {
            id: 'm1',
            label: 'Monomer (1) là propene ($\\text{CH}_3\\text{CH=CH}_2$), tham gia phản ứng trùng hợp tạo polypropylene (PP).',
            isCorrect: true,
            explanation: 'Đúng — trùng hợp propene tạo nhựa PP thông dụng.',
          },
          {
            id: 'm2',
            label: 'Monomer (2) là chloroprene ($\\text{CH}_2\\text{=CCl}-\\text{CH=CH}_2$), trùng hợp kiểu 1,4 tạo cao su chloroprene.',
            isCorrect: true,
            explanation: 'Đúng — diene liên hợp trùng hợp 1,4 mở hai nối đôi ở hai đầu và dịch chuyển nối đôi mới vào giữa C2–C3.',
          },
          {
            id: 'm3',
            label: 'Cả hai phản ứng đều là phản ứng trùng ngưng có giải phóng $\\text{HCl}$ hoặc $\\text{H}_2\\text{O}$.',
            isCorrect: false,
            explanation: 'Sai — đây đều là phản ứng trùng hợp cộng liên tiếp, không tách phân tử nhỏ.',
          },
        ],
        displayAnswer: 'Nhận định 1 và 2',
        explanationMd:
          'Cả hai monomer đều tham gia **phản ứng trùng hợp**: (1) tạo PP, (2) tạo cao su chloroprene.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Viết công thức mắt xích polymer từ monomer (1) propene',
        promptMd:
          'Khi mở liên kết đôi $\\text{C=C}$ của $\\text{CH}_3\\text{CH=CH}_2$, nhóm $-\\text{CH}_3$ nằm ở nhánh. Nhập công thức $1$ mắt xích của PP:',
        type: 'text',
        placeholder: 'Ví dụ: -CH(CH3)-CH2- hoặc -CH2-CH(CH3)-',
        formulaHint: 'Chỉ 2 nguyên tử C của nối đôi $\\text{C=C}$ nằm trong mạch chính; nhóm $-\\text{CH}_3$ gắn nhánh vào nguyên tử $\\text{CH}$.',
        acceptableAnswers: [
          '-CH(CH3)-CH2-',
          '-CH2-CH(CH3)-',
          '(-CH(CH3)-CH2-)n',
          '(-CH2-CH(CH3)-)n',
          'CH(CH3)-CH2',
          'CH2-CH(CH3)',
        ],
        displayAnswer: '$-\\text{CH}(\\text{CH}_3)-\\text{CH}_2-$',
        explanationMd:
          'Mắt xích của PP là $-\\text{CH}(\\text{CH}_3)-\\text{CH}_2-$ (hoặc viết ngược $-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-$).',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Viết công thức mắt xích polymer từ monomer (2) chloroprene',
        promptMd:
          'Khi trùng hợp 1,4 monomer $\\text{CH}_2\\text{=CCl}-\\text{CH=CH}_2$, liên kết đôi mới dịch vào giữa mạch. Nhập công thức $1$ mắt xích của cao su chloroprene:',
        type: 'text',
        placeholder: 'Ví dụ: -CH2-CCl=CH-CH2-',
        formulaHint:
          'Mở hai nối đôi ở hai đầu ($\\text{C}_1$ và $\\text{C}_4$) để tạo liên kết kéo dài mạch, hình thành nối đôi mới giữa $\\text{C}_2$ và $\\text{C}_3$.',
        acceptableAnswers: [
          '-CH2-CCl=CH-CH2-',
          '-CH2-CH=CCl-CH2-',
          '(-CH2-CCl=CH-CH2-)n',
          '(-CH2-CH=CCl-CH2-)n',
          'CH2-CCl=CH-CH2',
          'CH2-CH=CCl-CH2',
        ],
        displayAnswer: '$-\\text{CH}_2-\\text{CCl=CH}-\\text{CH}_2-$',
        explanationMd:
          'Mắt xích cao su chloroprene là $-\\text{CH}_2-\\text{CCl=CH}-\\text{CH}_2-$, vẫn còn $1$ liên kết đôi $\\text{C=C}$ trong mỗi mắt xích.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**(1) Phản ứng trùng hợp propene tạo polypropylene (PP):**
$$n\\text{CH}_2\\text{=CH}(\\text{CH}_3) \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} (-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-)_n$$

**(2) Phản ứng trùng hợp 1,4 chloroprene tạo cao su chloroprene:**
$$n\\text{CH}_2\\text{=CCl}-\\text{CH=CH}_2 \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} (-\\text{CH}_2-\\text{CCl=CH}-\\text{CH}_2-)_n$$

### Lỗi thường gặp cần tránh
- Viết nhầm mạch PP thành $(-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-)_n$ (đưa nhóm $-\\text{CH}_3$ vào mạch chính là sai).
- Quên nối đôi ở giữa mạch trong mắt xích cao su chloroprene.`,
  },

  {
    id: 'HH12-TL-D2-2B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-12',
    examRef: 'Đề 2 – Phần IV – Câu 2b',
    title: 'Tính số lượng mắt xích trong đoạn mạch nylon-6,6 và capron (nylon-6)',
    difficulty: 'thong_hieu',
    sortOrder: 10,
    status: 'published',
    media: [],
    problemMd:
      'Khối lượng của một đoạn mạch nylon-6,6 là $27\\,346\\text{ amu}$ và của một đoạn mạch capron (nylon-6) là $17\\,176\\text{ amu}$. Tính số lượng mắt xích trong đoạn mạch nylon-6,6 và capron nêu trên.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Tính phân tử khối 1 mắt xích nylon-6,6',
        promptMd:
          'Mắt xích nylon-6,6 có công thức $-\\text{NH}(\\text{CH}_2)_6\\text{NHCO}(\\text{CH}_2)_4\\text{CO}-$. Tính phân tử khối của $1$ mắt xích nylon-6,6:',
        type: 'number',
        unit: 'amu',
        formulaHint:
          'Đếm nguyên tử: $\\text{C}_{12}\\text{H}_{22}\\text{N}_2\\text{O}_2 \\Rightarrow M = 12 \\times 12 + 22 \\times 1 + 2 \\times 14 + 2 \\times 16$.',
        expectedNumber: 226,
        tolerance: 0,
        displayAnswer: '226 amu',
        explanationMd:
          '$M_{\\text{mắt xích nylon-6,6}} = 12 \\times 12 + 22 + 28 + 32 = 226\\text{ amu}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Tính số lượng mắt xích của đoạn mạch nylon-6,6',
        promptMd:
          'Từ khối lượng đoạn mạch $27\\,346\\text{ amu}$, tính số mắt xích $n_1$ của đoạn mạch nylon-6,6:',
        type: 'number',
        unit: 'mắt xích',
        formulaHint: '$n_1 = \\dfrac{M_{\\text{đoạn mạch}}}{M_{\\text{mắt xích}}} = \\dfrac{27\\,346}{226}$.',
        expectedNumber: 121,
        tolerance: 0,
        displayAnswer: '121 mắt xích',
        explanationMd: '$n_{\\text{nylon-6,6}} = \\dfrac{27\\,346}{226} = 121$ mắt xích.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Tính phân tử khối 1 mắt xích capron (nylon-6)',
        promptMd:
          'Mắt xích tơ capron (nylon-6) có công thức $-\\text{NH}(\\text{CH}_2)_5\\text{CO}-$. Tính phân tử khối của $1$ mắt xích capron:',
        type: 'number',
        unit: 'amu',
        formulaHint:
          'Đếm nguyên tử: $\\text{C}_6\\text{H}_{11}\\text{NO} \\Rightarrow M = 6 \\times 12 + 11 \\times 1 + 14 + 16$ (đúng bằng một nửa nylon-6,6).',
        expectedNumber: 113,
        tolerance: 0,
        displayAnswer: '113 amu',
        explanationMd:
          '$M_{\\text{mắt xích capron}} = 6 \\times 12 + 11 + 14 + 16 = 113\\text{ amu}$.',
      },
      {
        id: 'step-4',
        title: 'Bước 4: Tính số lượng mắt xích của đoạn mạch capron',
        promptMd:
          'Từ khối lượng đoạn mạch $17\\,176\\text{ amu}$, tính số mắt xích $n_2$ của đoạn mạch capron:',
        type: 'number',
        unit: 'mắt xích',
        formulaHint: '$n_2 = \\dfrac{17\\,176}{113}$.',
        expectedNumber: 152,
        tolerance: 0,
        displayAnswer: '152 mắt xích',
        explanationMd: '$n_{\\text{capron}} = \\dfrac{17\\,176}{113} = 152$ mắt xích.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Đoạn mạch nylon-6,6:**
- Công thức 1 mắt xích: $-\\text{NH}-(\\text{CH}_2)_6-\\text{NH}-\\text{CO}-(\\text{CH}_2)_4-\\text{CO}-$ ($\\text{C}_{12}\\text{H}_{22}\\text{N}_2\\text{O}_2$).
- Phân tử khối 1 mắt xích: $M_1 = 12 \\times 12 + 22 + 2 \\times 14 + 2 \\times 16 = 226\\text{ amu}$.
- Số lượng mắt xích:
$$n_1 = \\dfrac{27\\,346}{226} = 121\\text{ (mắt xích)}$$

**2. Đoạn mạch capron (nylon-6):**
- Công thức 1 mắt xích: $-\\text{NH}-(\\text{CH}_2)_5-\\text{CO}-$ ($\\text{C}_6\\text{H}_{11}\\text{NO}$).
- Phân tử khối 1 mắt xích: $M_2 = 6 \\times 12 + 11 + 14 + 16 = 113\\text{ amu}$.
- Số lượng mắt xích:
$$n_2 = \\dfrac{17\\,176}{113} = 152\\text{ (mắt xích)}$$

### Lỗi thường gặp cần tránh
- Quên trừ nước khi viết mắt xích trùng ngưng (lấy $M$ của monomer tự do cộng lại sẽ ra kết quả không chia hết).
- Ghi nhớ nhanh: **nylon-6 ($M = 113$)** và **nylon-6,6 ($M = 226 = 2 \\times 113$)**.`,
  },

  {
    id: 'HH12-TL-D2-3A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-15',
    examRef: 'Đề 2 – Phần IV – Câu 3a',
    title: 'Đánh giá độ bền của thiết bị mạ Cr trong dung dịch Fe(NO3)2 dựa vào thế điện cực chuẩn',
    difficulty: 'thong_hieu',
    sortOrder: 11,
    status: 'published',
    media: [],
    problemMd:
      'Chromium ($\\text{Cr}$) thường được sử dụng để mạ lên kim loại do $\\text{Cr}$ tạo được lớp phủ sáng bóng. Hãy cho biết thiết bị kim loại được mạ $\\text{Cr}$ có bền trong môi trường là dung dịch $\\text{Fe(NO}_3)_2$ không. Giải thích. Cho biết thế điện cực chuẩn của cặp $\\text{Cr}^{2+}/\\text{Cr}$ là $-0{,}910\\text{ V}$; cặp $\\text{Fe}^{2+}/\\text{Fe}$ là $-0{,}440\\text{ V}$.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: So sánh thế điện cực chuẩn và tính khử – tính oxi hóa',
        promptMd:
          'Dựa vào $E^\\circ_{\\text{Cr}^{2+}/\\text{Cr}} = -0{,}910\\text{ V}$ và $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0{,}440\\text{ V}$, chọn **các nhận định đúng**:',
        type: 'multi_select',
        formulaHint:
          'Cặp có $E^\\circ$ **nhỏ hơn** thì dạng khử có **tính khử mạnh hơn**; cặp có $E^\\circ$ **lớn hơn** thì dạng oxi hóa có **tính oxi hóa mạnh hơn**. Áp dụng quy tắc $\\alpha$.',
        options: [
          {
            id: 'r1',
            label: '$E^\\circ_{\\text{Cr}^{2+}/\\text{Cr}} (-0{,}910\\text{ V}) < E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} (-0{,}440\\text{ V})$.',
            isCorrect: true,
            explanation: 'Đúng — với số âm, $-0{,}910$ nhỏ hơn $-0{,}440$.',
          },
          {
            id: 'r2',
            label: 'Kim loại $\\text{Cr}$ có tính khử mạnh hơn $\\text{Fe}$, và ion $\\text{Fe}^{2+}$ có tính oxi hóa mạnh hơn $\\text{Cr}^{2+}$.',
            isCorrect: true,
            explanation: 'Đúng — theo quy tắc $\\alpha$, $\\text{Cr}$ khử được ion $\\text{Fe}^{2+}$ trong dung dịch.',
          },
          {
            id: 'r3',
            label: 'Vì $|-0{,}910| > |-0{,}440|$ nên $\\text{Cr}^{2+}/\\text{Cr}$ có thế điện cực lớn hơn $\\text{Fe}^{2+}/\\text{Fe}$.',
            isCorrect: false,
            explanation: 'Sai — không được so sánh giá trị tuyệt đối; phải so sánh đúng số đại số có dấu.',
          },
        ],
        displayAnswer: 'Nhận định 1 và 2',
        explanationMd:
          'Vì $E^\\circ_{\\text{Cr}^{2+}/\\text{Cr}} < E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}}$ nên $\\text{Cr}$ có tính khử mạnh hơn $\\text{Fe}$ và phản ứng được với $\\text{Fe}^{2+}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Viết phương trình hóa học của phản ứng tự xảy ra',
        promptMd: 'Viết phương trình ion thu gọn (hoặc dạng phân tử) xảy ra giữa lớp mạ $\\text{Cr}$ và dung dịch $\\text{Fe(NO}_3)_2$:',
        type: 'text',
        placeholder: 'Ví dụ: Cr + Fe2+ -> Cr2+ + Fe',
        formulaHint: 'Chất khử mạnh ($\\text{Cr}$) + chất oxi hóa mạnh ($\\text{Fe}^{2+}$) $\\to$ chất oxi hóa yếu ($\\text{Cr}^{2+}$) + chất khử yếu ($\\text{Fe}$).',
        acceptableAnswers: [
          'Cr + Fe2+ -> Cr2+ + Fe',
          'Cr + Fe^2+ -> Cr^2+ + Fe',
          'Fe2+ + Cr -> Fe + Cr2+',
          'Cr + Fe(NO3)2 -> Cr(NO3)2 + Fe',
        ],
        displayAnswer: '$\\text{Cr}(s) + \\text{Fe}^{2+}(aq) \\to \\text{Cr}^{2+}(aq) + \\text{Fe}(s)$',
        explanationMd:
          'Phản ứng tự xảy ra theo quy tắc $\\alpha$: $\\text{Cr} + \\text{Fe}^{2+} \\to \\text{Cr}^{2+} + \\text{Fe}$ (có $\\Delta E^\\circ = -0{,}440 - (-0{,}910) = +0{,}470\\text{ V} > 0$).',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Kết luận độ bền của thiết bị mạ Cr',
        promptMd:
          'Vậy thiết bị kim loại mạ $\\text{Cr}$ **có bền** hay **không bền** trong dung dịch $\\text{Fe(NO}_3)_2$?',
        type: 'text',
        placeholder: 'Ví dụ: Không bền',
        formulaHint: 'Khi lớp mạ $\\text{Cr}$ phản ứng hòa tan vào dung dịch muối sắt(II), lớp bảo vệ sẽ bị ăn mòn.',
        acceptableAnswers: ['không bền', 'không', 'thiết bị không bền', 'lớp mạ cr không bền'],
        displayAnswer: 'Không bền',
        explanationMd:
          'Thiết bị **không bền** vì lớp mạ $\\text{Cr}$ sẽ phản ứng với ion $\\text{Fe}^{2+}$ trong dung dịch và bị ăn mòn dần.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

- **Kết luận:** Thiết bị kim loại được mạ $\\text{Cr}$ **không bền** trong môi trường dung dịch $\\text{Fe(NO}_3)_2$.
- **Giải thích:**
  Ta có $E^\\circ_{\\text{Cr}^{2+}/\\text{Cr}} = -0{,}910\\text{ V} < E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0{,}440\\text{ V}$.
  Do đó kim loại $\\text{Cr}$ có tính khử mạnh hơn $\\text{Fe}$ và ion $\\text{Fe}^{2+}$ có tính oxi hóa mạnh hơn $\\text{Cr}^{2+}$.
  Theo quy tắc $\\alpha$, lớp mạ $\\text{Cr}$ sẽ tự phản ứng với dung dịch $\\text{Fe(NO}_3)_2$:
  $$\\text{Cr}(s) + \\text{Fe}^{2+}(aq) \\to \\text{Cr}^{2+}(aq) + \\text{Fe}(s)$$
  (hay dạng phân tử: $\\text{Cr} + \\text{Fe(NO}_3)_2 \\to \\text{Cr(NO}_3)_2 + \\text{Fe}$).
  Quá trình này làm lớp phủ $\\text{Cr}$ bị hòa tan/ăn mòn, khiến thiết bị không bền.

### Lỗi thường gặp cần tránh
- So sánh nhầm hai số âm ($-0{,}910$ nhỏ hơn $-0{,}440$, không phải lớn hơn).
- Quên viết phương trình hóa học minh họa cho sự ăn mòn lớp mạ $\\text{Cr}$.`,
  },

  {
    id: 'HH12-TL-D2-3B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-16',
    examRef: 'Đề 2 – Phần IV – Câu 3b',
    title: 'Tính khối lượng dung dịch giảm khi điện phân dung dịch NaCl có màng ngăn',
    difficulty: 'van_dung',
    sortOrder: 12,
    status: 'published',
    media: [],
    problemMd:
      'Điện phân dung dịch $\\text{NaCl}$ có màng ngăn với cường độ dòng điện $10\\text{ A}$ trong $2\\text{ giờ}$. Tính khối lượng dung dịch giảm sau khi điện phân, giả thiết chỉ có phản ứng điện phân dung dịch $\\text{NaCl}$, bỏ qua lượng nước bay hơi. Cho biết các công thức: $Q = n\\cdot F = I\\cdot t$, $F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Cân bằng phương trình điện phân dung dịch NaCl có màng ngăn',
        promptMd: 'Điền hệ số cân bằng tối giản cho phương trình điện phân dung dịch $\\text{NaCl}$ có màng ngăn:',
        type: 'coefficients',
        equationSegments: [
          '',
          '$\\text{NaCl} +$',
          '$\\text{H}_2\\text{O} \\xrightarrow{\\text{đpdd, cmn}}$',
          '$\\text{NaOH} +$',
          '$\\text{H}_2\\uparrow +$',
          '$\\text{Cl}_2\\uparrow$',
        ],
        conditionLabel: 'đpdd, có màng ngăn',
        formulaHint:
          'Cathode ($-$): $2\\text{H}_2\\text{O} + 2e \\to \\text{H}_2\\uparrow + 2\\text{OH}^-$. Anode ($+$): $2\\text{Cl}^- \\to \\text{Cl}_2\\uparrow + 2e$.',
        expectedCoefficients: [2, 2, 2, 1, 1],
        displayAnswer: '$2\\text{NaCl} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{đpdd, cmn}} 2\\text{NaOH} + \\text{H}_2\\uparrow + \\text{Cl}_2\\uparrow$',
        explanationMd:
          'Phương trình cân bằng là $2\\text{NaCl} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{đpdd, cmn}} 2\\text{NaOH} + \\text{H}_2\\uparrow + \\text{Cl}_2\\uparrow$ (cứ $2\\text{ mol } e$ trao đổi sinh ra $1\\text{ mol H}_2$ và $1\\text{ mol Cl}_2$).',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Tính số mol electron trao đổi $n_e$',
        promptMd:
          'Đổi $t = 2\\text{ giờ}$ sang giây rồi tính số mol electron $n_e = \\dfrac{I\\cdot t}{F}$ (làm tròn 3 chữ số thập phân):',
        type: 'number',
        unit: 'mol',
        roundingNote: 'Làm tròn đến hàng phần nghìn (3 chữ số thập phân)',
        formulaHint: '$t = 2 \\times 3600 = 7200\\text{ s} \\Rightarrow n_e = \\dfrac{10 \\times 7200}{96\\,500}$.',
        expectedNumber: 0.746,
        tolerance: 0.005,
        displayAnswer: '0,746 mol',
        explanationMd:
          '$n_e = \\dfrac{10 \\times 7200}{96\\,500} = \\dfrac{72\\,000}{96\\,500} \\approx 0{,}7461\\text{ mol}$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Tính số mol mỗi khí $\\text{H}_2$ và $\\text{Cl}_2$ thoát ra',
        promptMd:
          'Từ hai bán phản ứng tạo $\\text{H}_2$ và $\\text{Cl}_2$, tính số mol $\\text{H}_2$ (cũng bằng số mol $\\text{Cl}_2$, làm tròn 3 chữ số thập phân):',
        type: 'number',
        unit: 'mol',
        roundingNote: 'Làm tròn đến 3 chữ số thập phân',
        formulaHint: '$n_{\\text{H}_2} = n_{\\text{Cl}_2} = \\dfrac{n_e}{2}$.',
        expectedNumber: 0.373,
        tolerance: 0.003,
        displayAnswer: '0,373 mol',
        explanationMd:
          '$n_{\\text{H}_2} = n_{\\text{Cl}_2} = \\dfrac{0{,}7461}{2} \\approx 0{,}3731\\text{ mol}$.',
      },
      {
        id: 'step-4',
        title: 'Bước 4: Tính khối lượng dung dịch giảm $\\Delta m$',
        promptMd:
          'Khối lượng dung dịch giảm chính là tổng khối lượng các khí thoát ra khỏi dung dịch ($m_{\\text{H}_2} + m_{\\text{Cl}_2}$). Tính $\\Delta m$ (làm tròn 2 chữ số thập phân):',
        type: 'number',
        unit: 'g',
        roundingNote: 'Làm tròn đến hàng phần trăm (2 chữ số thập phân)',
        formulaHint:
          '$\\Delta m_{\\text{dd giảm}} = m_{\\text{H}_2} + m_{\\text{Cl}_2} = n_{\\text{H}_2} \\times 2 + n_{\\text{Cl}_2} \\times 71 = n_{\\text{H}_2} \\times 73$.',
        expectedNumber: 27.23,
        tolerance: 0.08,
        displayAnswer: '27,23 g',
        explanationMd:
          '$\\Delta m = 0{,}37306 \\times (2 + 71) = 0{,}37306 \\times 73 \\approx 27{,}23\\text{ g}$.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Phương trình điện phân dung dịch $\\text{NaCl}$ có màng ngăn:**
$$2\\text{NaCl} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{đpdd, cmn}} 2\\text{NaOH} + \\text{H}_2\\uparrow + \\text{Cl}_2\\uparrow$$
- Tại cathode ($-$): $2\\text{H}_2\\text{O} + 2e \\to \\text{H}_2\\uparrow + 2\\text{OH}^-$
- Tại anode ($+$): $2\\text{Cl}^- \\to \\text{Cl}_2\\uparrow + 2e$

**2. Tính số mol electron và số mol khí thoát ra:**
- $t = 2 \\times 3600 = 7200\\text{ s}$.
- $n_e = \\dfrac{I \\cdot t}{F} = \\dfrac{10 \\times 7200}{96\\,500} = \\dfrac{144}{193} \\approx 0{,}74611\\text{ mol}$.
- $n_{\\text{H}_2} = n_{\\text{Cl}_2} = \\dfrac{n_e}{2} = \\dfrac{72}{193} \\approx 0{,}37306\\text{ mol}$.

**3. Tính khối lượng dung dịch giảm:**
Vì $\\text{NaOH}$ vẫn tan trong dung dịch, độ giảm khối lượng dung dịch đúng bằng tổng khối lượng hai khí thoát ra:
$$\\Delta m_{\\text{giảm}} = m_{\\text{H}_2} + m_{\\text{Cl}_2} = \\dfrac{72}{193} \\times 2 + \\dfrac{72}{193} \\times 71 = \\dfrac{72 \\times 73}{193} \\approx 27{,}23\\text{ g}$$

### Lỗi thường gặp cần tránh
- Tính sai $M_{\\text{Cl}_2}$ (lấy $35{,}5$ thay vì $71$) hoặc bỏ sót khối lượng khí $\\text{H}_2$.
- Làm tròn quá sớm ở bước trung gian gây sai số lớn ở đáp số cuối cùng (nên giữ phân số $\\frac{72}{193}$ khi bấm máy tính).`,
  },
];
