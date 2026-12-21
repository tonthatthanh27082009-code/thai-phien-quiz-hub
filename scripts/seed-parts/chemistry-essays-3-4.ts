import type { AdminChemistryEssay } from '../../shared/types.js';

type SeedEssayInput = Omit<AdminChemistryEssay, 'createdAt' | 'updatedAt'>;

export const CHEMISTRY_ESSAYS_3_4: SeedEssayInput[] = [
  {
    id: 'HH12-TL-D3-1A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-10',
    examRef: 'Đề 3 – Phần IV – Câu 1a',
    title: 'Giải thích hiện tượng kết tủa vón cục khi vắt chanh vào sữa và nêu ứng dụng thực tiễn',
    difficulty: 'thong_hieu',
    sortOrder: 13,
    status: 'published',
    media: [],
    problemMd:
      'Giải thích vì sao khi vắt nước cốt chanh tươi vào sữa đậu nành (hoặc sữa bò tươi) thì xuất hiện hiện tượng kết tủa vón cục? Nêu một ứng dụng thực tiễn của hiện tượng đông tụ protein trong đời sống hoặc chế biến thực phẩm.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Gọi tên hiện tượng xảy ra với protein trong sữa',
        promptMd:
          'Khi nhỏ nước cốt chanh (môi trường acid) vào sữa, hiện tượng kết tủa vón cục của protein được gọi là gì?',
        type: 'text',
        placeholder: 'Ví dụ: sự đông tụ protein',
        formulaHint: 'Protein bị phá vỡ cấu trúc tự nhiên và kết tủa thành khối khi thay đổi nhiệt độ hoặc thêm acid/base/muối kim loại nặng.',
        acceptableAnswers: [
          'đông tụ protein',
          'sự đông tụ protein',
          'đông tụ',
          'hiện tượng đông tụ protein',
          'biến tính và đông tụ protein',
          'đông tụ protein do acid',
          'đông tụ bởi acid',
        ],
        displayAnswer: 'Sự đông tụ protein',
        explanationMd:
          'Đây là hiện tượng **đông tụ protein** (do tác động của môi trường acid).',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Chọn đúng cơ chế giải thích và ứng dụng thực tiễn',
        promptMd: 'Chọn **tất cả các ý đúng** để hoàn chỉnh câu trả lời:',
        type: 'multi_select',
        formulaHint:
          'Nước cốt chanh chứa citric acid làm giảm $\\text{pH}$ của sữa, làm biến tính protein (casein trong sữa bò, protein đậu nành) và gây đông tụ.',
        options: [
          {
            id: 'a1',
            label: 'Nước cốt chanh chứa citric acid làm giảm pH của sữa, khiến protein bị biến tính và đông tụ tạo kết tủa vón cục.',
            isCorrect: true,
            explanation: 'Đúng — thay đổi pH bởi acid phá vỡ cấu trúc không gian bậc cao của phân tử protein, làm chúng mất độ tan và kết tụ.',
          },
          {
            id: 'a2',
            label: 'Ứng dụng thực tiễn: làm đậu phụ (đậu hũ) từ sữa đậu nành bằng nước chua/giấm hoặc muối thạch cao.',
            isCorrect: true,
            explanation: 'Đúng — làm đậu phụ là ứng dụng điển hình của sự đông tụ protein trong chế biến thực phẩm.',
          },
          {
            id: 'a3',
            label: 'Ứng dụng thực tiễn khác: sản xuất phô mai, làm sữa chua, nấu riêu cua hoặc luộc trứng.',
            isCorrect: true,
            explanation: 'Đúng — đều dựa trên nguyên lí đông tụ protein bởi acid (lactic acid trong sữa chua/phô mai) hoặc nhiệt độ (riêu cua, luộc trứng).',
          },
          {
            id: 'a4',
            label: 'Nước cốt chanh thủy phân hoàn toàn protein thành các amino acid không tan nên tạo vón cục.',
            isCorrect: false,
            explanation:
              'Sai — các amino acid tan rất tốt trong nước, và ở nhiệt độ thường citric acid chỉ gây biến tính/đông tụ chứ không thủy phân hoàn toàn protein.',
          },
        ],
        displayAnswer: 'Các ý 1, 2 và 3',
        explanationMd:
          'Citric acid trong chanh làm giảm pH gây đông tụ protein; ứng dụng thực tiễn gồm làm đậu phụ, làm phô mai/sữa chua, nấu riêu cua...',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

1. **Giải thích hiện tượng:**
   - Trong sữa đậu nành và sữa bò tươi có chứa hàm lượng lớn **protein** (dạng phân tán keo ổn định trong nước).
   - Nước cốt chanh tươi có chứa **citric acid** (môi trường acid, pH thấp). Khi vắt chanh vào sữa, môi trường acid làm thay đổi pH, phá vỡ cấu trúc không gian của phân tử protein khiến protein bị **biến tính và đông tụ**, tách khỏi dung dịch tạo thành kết tủa vón cục.

2. **Ứng dụng thực tiễn của sự đông tụ protein** *(chỉ cần nêu ít nhất 1 ứng dụng đúng)*:
   - Làm **đậu phụ (đậu hũ)** từ sữa đậu nành (dùng nước chua, giấm ăn hoặc muối $\\text{CaSO}_4$).
   - Làm **phô mai**, **sữa chua** (nhờ lactic acid làm đông tụ protein sữa).
   - Chế biến món ăn bằng nhiệt độ: **nấu canh riêu cua**, **luộc trứng**, làm **giò chả**.

### Lỗi thường gặp cần tránh
- Nhầm lẫn giữa **đông tụ protein** (vón cục do nhiệt/acid/base/muối) với **thủy phân protein** (cắt liên kết peptide tạo amino acid tan trong nước).`,
  },

  {
    id: 'HH12-TL-D3-1B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-8',
    examRef: 'Đề 3 – Phần IV – Câu 1b',
    title: 'Xác định CTCT và viết PTHH của arylamine bậc một C7H9N (vị trí para)',
    difficulty: 'van_dung',
    sortOrder: 14,
    status: 'published',
    media: [],
    problemMd:
      'Hợp chất hữu cơ X có công thức phân tử $\\text{C}_7\\text{H}_9\\text{N}$. Biết X là một arylamine bậc một, trong phân tử có vòng benzene mang hai nhóm thế ở vị trí *para* (1,4). Viết công thức cấu tạo thu gọn của X và viết phương trình hóa học của phản ứng giữa X với dung dịch $\\text{HCl}$ dư; phản ứng giữa X với hỗn hợp dd $\\text{NaNO}_2$ và $\\text{HCl}$ ở nhiệt độ $0 - 5^\\circ\\text{C}$.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định công thức cấu tạo thu gọn của X',
        promptMd:
          'X là arylamine bậc một ($-\\text{NH}_2$ gắn trực tiếp vào vòng benzene), công thức $\\text{C}_7\\text{H}_9\\text{N}$, hai nhóm thế ở vị trí *para* (1,4). Nhập công thức cấu tạo thu gọn của X:',
        type: 'text',
        placeholder: 'Ví dụ: p-CH3-C6H4-NH2',
        formulaHint:
          'Vòng benzene 2 nhóm thế là $-\\text{C}_6\\text{H}_4-$; 1 nhóm là $-\\text{NH}_2$ (arylamine bậc một), nhóm còn lại là $-\\text{CH}_3$ ở vị trí số 4 (*para*).',
        acceptableAnswers: [
          'p-CH3-C6H4-NH2',
          'p-CH3C6H4NH2',
          '4-CH3-C6H4-NH2',
          'p-H2N-C6H4-CH3',
          'p-NH2-C6H4-CH3',
          'CH3-C6H4-NH2',
          'CH3C6H4NH2',
          '4-methylaniline',
          'p-toluidine',
        ],
        displayAnswer: '$p\\text{-CH}_3-\\text{C}_6\\text{H}_4-\\text{NH}_2$ (*p*-toluidine / 4-methylaniline)',
        explanationMd:
          'X có công thức cấu tạo thu gọn là **$p\\text{-CH}_3-\\text{C}_6\\text{H}_4-\\text{NH}_2$** (tên gọi: 4-methylaniline hoặc *p*-toluidine).',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Cân bằng phản ứng tạo muối diazonium ở $0 - 5^\\circ\\text{C}$',
        promptMd:
          'Điền hệ số cân bằng cho phản ứng của X với hỗn hợp $\\text{NaNO}_2$ và $\\text{HCl}$ ở $0 - 5^\\circ\\text{C}$ (phản ứng diazo hóa):',
        type: 'coefficients',
        equationSegments: [
          '',
          '$p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{NH}_2 +$',
          '$\\text{NaNO}_2 +$',
          '$\\text{HCl} \\xrightarrow{0 - 5^\\circ\\text{C}}$',
          '$[p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{N}_2]^+\\text{Cl}^- +$',
          '$\\text{NaCl} +$',
          '$\\text{H}_2\\text{O}$',
        ],
        conditionLabel: '0 – 5 °C',
        formulaHint:
          'Cần $1\\text{ HCl}$ phản ứng với $\\text{NaNO}_2$ tạo $\\text{HONO}$ và $1\\text{ HCl}$ cung cấp ion $\\text{Cl}^-$ cho muối diazonium $\\Rightarrow$ tổng $2\\text{ HCl}$ và sinh ra $2\\text{ H}_2\\text{O}$.',
        expectedCoefficients: [1, 1, 2, 1, 1, 2],
        displayAnswer:
          '$p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{0-5^\\circ\\text{C}} [p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{N}_2]^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}$',
        explanationMd:
          'Tỉ lệ phản ứng diazo hóa là $1:1:2 \\to 1:1:2$ (dùng $2\\text{ HCl}$ và tạo $2\\text{ H}_2\\text{O}$).',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Kiểm tra phương trình với HCl dư và bản chất phản ứng',
        promptMd: 'Chọn **các nhận định đúng** về hai phản ứng hóa học của X:',
        type: 'multi_select',
        formulaHint:
          'Nhóm $-\\text{NH}_2$ có tính base nên tác dụng với $\\text{HCl}$ tạo muối ammonium $-\\text{NH}_3\\text{Cl}$.',
        options: [
          {
            id: 'q1',
            label: 'Với $\\text{HCl}$ dư: $p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{NH}_2 + \\text{HCl} \\to p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{NH}_3\\text{Cl}$.',
            isCorrect: true,
            explanation: 'Đúng — phản ứng acid-base tạo muối 4-methylanilinium chloride.',
          },
          {
            id: 'q2',
            label: 'Ở $0 - 5^\\circ\\text{C}$, arylamine bậc một phản ứng với $\\text{HONO}$ ($\\text{NaNO}_2 + \\text{HCl}$) tạo muối diazonium (khác alkylamine tạo alcohol và $\\text{N}_2$).',
            isCorrect: true,
            explanation: 'Đúng — đây là phản ứng đặc trưng phân biệt arylamine bậc một với alkylamine bậc một ở nhiệt độ thấp.',
          },
          {
            id: 'q3',
            label: 'X phản ứng với $\\text{NaNO}_2 + \\text{HCl}$ ở $0 - 5^\\circ\\text{C}$ giải phóng ngay khí $\\text{N}_2$ và tạo $p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{OH}$.',
            isCorrect: false,
            explanation: 'Sai — ở $0 - 5^\\circ\\text{C}$ muối diazonium bền và chưa bị thủy phân giải phóng $\\text{N}_2$ (chỉ phân hủy khi đun nóng).',
          },
        ],
        displayAnswer: 'Nhận định 1 và 2',
        explanationMd:
          'Với $\\text{HCl}$ dư tạo muối ammonium $p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{NH}_3\\text{Cl}$; với $\\text{NaNO}_2 + \\text{HCl}$ ở $0 - 5^\\circ\\text{C}$ tạo muối diazonium.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Công thức cấu tạo thu gọn của X:**
- X có CTPT $\\text{C}_7\\text{H}_9\\text{N}$, là arylamine bậc một có hai nhóm thế ở vị trí *para* (1,4) trên vòng benzene nên hai nhóm thế là $-\\text{CH}_3$ và $-\\text{NH}_2$:
$$p\\text{-CH}_3-\\text{C}_6\\text{H}_4-\\text{NH}_2 \\quad (\\text{4-methylaniline / } p\\text{-toluidine})$$

**2. Phương trình phản ứng với dung dịch $\\text{HCl}$ dư:**
$$p\\text{-CH}_3-\\text{C}_6\\text{H}_4-\\text{NH}_2 + \\text{HCl} \\to p\\text{-CH}_3-\\text{C}_6\\text{H}_4-\\text{NH}_3\\text{Cl}$$

**3. Phương trình phản ứng với hỗn hợp $\\text{NaNO}_2$ và $\\text{HCl}$ ở $0 - 5^\\circ\\text{C}$:**
$$p\\text{-CH}_3-\\text{C}_6\\text{H}_4-\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{0 - 5^\\circ\\text{C}} [p\\text{-CH}_3-\\text{C}_6\\text{H}_4-\\text{N}_2]^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}$$

### Lỗi thường gặp cần tránh
- Nhầm lẫn sang $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$ (benzylamine) — chất này chỉ có 1 nhóm thế trên vòng và không phải arylamine.
- Cân bằng thiếu hệ số $2$ trước $\\text{HCl}$ và $\\text{H}_2\\text{O}$ trong phương trình diazo hóa.`,
  },

  {
    id: 'HH12-TL-D3-2AB',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-13',
    examRef: 'Đề 3 – Phần IV – Câu 2a & 2b (liên hoàn)',
    title: 'Tổng hợp nhựa PET và tính khối lượng terephthalic acid cần sản xuất 960 kg PET',
    difficulty: 'van_dung',
    sortOrder: 15,
    status: 'published',
    media: [],
    problemMd:
      'Poly(ethylene terephthalate) (viết tắt là PET) là một polymer nhiệt dẻo phổ biến dùng để sản xuất chai đựng nước uống và sợi dệt may (tơ polyester). PET được điều chế bằng phản ứng trùng ngưng giữa terephthalic acid ($\\text{HOOC}-\\text{C}_6\\text{H}_4-\\text{COOH}$) và ethylene glycol ($\\text{HO}-\\text{CH}_2-\\text{CH}_2-\\text{OH}$).\n\n**a)** Viết phương trình hóa học tổng hợp PET.\n\n**b)** Tính khối lượng (kg) terephthalic acid cần dùng để sản xuất $960\\text{ kg}$ nhựa PET, biết hiệu suất toàn bộ quá trình đạt $80\\%$.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1 (Ý a): Kiểm tra phương trình hóa học tổng hợp PET',
        promptMd:
          'Chọn **các nhận định đúng** về phương trình trùng ngưng điều chế PET từ terephthalic acid và ethylene glycol:',
        type: 'multi_select',
        formulaHint:
          'Mỗi mắt xích PET hình thành từ $1$ phân tử diacid và $1$ phân tử diol, tạo $2$ nhóm ester nên tách ra đúng **$2n$ phân tử $\\text{H}_2\\text{O}$**.',
        options: [
          {
            id: 'pet1',
            label: 'Công thức 1 mắt xích PET là $-\\text{OC}-\\text{C}_6\\text{H}_4-\\text{COOCH}_2\\text{CH}_2\\text{O}-$ ($\\text{C}_{10}\\text{H}_8\\text{O}_4$).',
            isCorrect: true,
            explanation: 'Đúng — nhóm $-\\text{COOH}$ mất $-\\text{OH}$ và nhóm $-\\text{OH}$ mất $-\\text{H}$ để nối thành liên kết ester.',
          },
          {
            id: 'pet2',
            label: 'Phương trình tổng quát: $n\\text{HOOC}-\\text{C}_6\\text{H}_4-\\text{COOH} + n\\text{HO}-\\text{CH}_2\\text{CH}_2-\\text{OH} \\xrightarrow{t^\\circ, \\text{xt}} (-\\text{OC}-\\text{C}_6\\text{H}_4-\\text{COOCH}_2\\text{CH}_2\\text{O}-)_n + 2n\\text{H}_2\\text{O}$.',
            isCorrect: true,
            explanation: 'Đúng — tỉ lệ mol terephthalic acid : mắt xích PET = $1:1$, sản phẩm phụ là $2n\\text{H}_2\\text{O}$.',
          },
          {
            id: 'pet3',
            label: 'Phản ứng chỉ tách ra $n\\text{H}_2\\text{O}$ vì chỉ tạo một liên kết ester trong mỗi mắt xích.',
            isCorrect: false,
            explanation: 'Sai — mỗi mắt xích có 2 đầu phản ứng ester hóa nên tách ra $2n\\text{H}_2\\text{O}$.',
          },
        ],
        displayAnswer: 'Nhận định 1 và 2',
        explanationMd:
          'Trùng ngưng $n$ mol terephthalic acid với $n$ mol ethylene glycol tạo $n$ mắt xích PET ($\\text{C}_{10}\\text{H}_8\\text{O}_4$) và tách $2n$ mol $\\text{H}_2\\text{O}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2 (Ý b): Tính phân tử khối của 1 mắt xích PET',
        promptMd:
          'Tính phân tử khối của $1$ mắt xích PET ($\\text{C}_{10}\\text{H}_8\\text{O}_4$):',
        type: 'number',
        unit: 'amu',
        formulaHint:
          '$M_{\\text{PET}} = M_{\\text{acid}} + M_{\\text{glycol}} - 2 M_{\\text{H}_2\\text{O}} = 166 + 62 - 36$ (hoặc $10 \\times 12 + 8 + 4 \\times 16$).',
        expectedNumber: 192,
        tolerance: 0,
        displayAnswer: '192 amu',
        explanationMd: '$M_{\\text{mắt xích PET}} = 10 \\times 12 + 8 + 4 \\times 16 = 192\\text{ amu}$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3 (Ý b): Tính số kmol mắt xích PET trong $960\\text{ kg}$ nhựa',
        promptMd: 'Tính số kmol mắt xích PET tương ứng với $960\\text{ kg}$ nhựa PET:',
        type: 'number',
        unit: 'kmol',
        formulaHint: '$n_{\\text{PET}} = \\dfrac{m_{\\text{PET}}}{M_{\\text{PET}}} = \\dfrac{960}{192}$.',
        expectedNumber: 5,
        tolerance: 0.01,
        displayAnswer: '5 kmol',
        explanationMd: '$n_{\\text{PET}} = \\dfrac{960}{192} = 5\\text{ kmol}$.',
      },
      {
        id: 'step-4',
        title: 'Bước 4 (Ý b): Tính số kmol terephthalic acid thực tế cần dùng ($H = 80\\%$)',
        promptMd:
          'Vì tỉ lệ mol giữa terephthalic acid và mắt xích PET là $1:1$ và hiệu suất quá trình đạt $80\\%$, tính số kmol terephthalic acid thực tế cần dùng:',
        type: 'number',
        unit: 'kmol',
        formulaHint:
          'Tính chất tham gia phải **chia cho hiệu suất**: $n_{\\text{acid thực tế}} = \\dfrac{n_{\\text{PET}}}{H} = \\dfrac{5}{0{,}8}$.',
        expectedNumber: 6.25,
        tolerance: 0.01,
        displayAnswer: '6,25 kmol',
        explanationMd: '$n_{\\text{acid}} = \\dfrac{5}{0{,}8} = 6{,}25\\text{ kmol}$.',
      },
      {
        id: 'step-5',
        title: 'Bước 5 (Ý b): Tính khối lượng terephthalic acid cần dùng (kg)',
        promptMd:
          'Biết terephthalic acid ($\\text{C}_8\\text{H}_6\\text{O}_4$) có $M = 166\\text{ g/mol}$, tính khối lượng acid cần dùng (kg):',
        type: 'number',
        unit: 'kg',
        formulaHint: '$m_{\\text{acid}} = n_{\\text{acid}} \\times 166 = 6{,}25 \\times 166$.',
        expectedNumber: 1037.5,
        tolerance: 0.5,
        displayAnswer: '1037,5 kg',
        explanationMd: '$m_{\\text{acid}} = 6{,}25 \\times 166 = 1037{,}5\\text{ kg}$.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**a) Phương trình hóa học tổng hợp PET (phản ứng trùng ngưng):**
$$n\\text{HOOC}-\\text{C}_6\\text{H}_4-\\text{COOH} + n\\text{HO}-\\text{CH}_2-\\text{CH}_2-\\text{OH} \\xrightarrow{t^\\circ,\\ \\text{xt}} (-\\text{OC}-\\text{C}_6\\text{H}_4-\\text{COOCH}_2\\text{CH}_2\\text{O}-)_n + 2n\\text{H}_2\\text{O}$$

**b) Tính khối lượng terephthalic acid cần dùng:**
- Phân tử khối terephthalic acid ($\\text{C}_8\\text{H}_6\\text{O}_4$): $M_{\\text{acid}} = 8 \\times 12 + 6 + 4 \\times 16 = 166\\text{ amu}$.
- Phân tử khối 1 mắt xích PET ($\\text{C}_{10}\\text{H}_8\\text{O}_4$): $M_{\\text{PET}} = 10 \\times 12 + 8 + 4 \\times 16 = 192\\text{ amu}$.
- Số kmol mắt xích PET trong $960\\text{ kg}$ nhựa:
$$n_{\\text{PET}} = \\dfrac{960}{192} = 5\\text{ kmol}$$
- Theo phương trình ở ý (a), tỉ lệ mol giữa terephthalic acid và mắt xích PET là $1:1$. Với hiệu suất $H = 80\\%$:
$$n_{\\text{acid cần dùng}} = \\dfrac{5}{0{,}80} = 6{,}25\\text{ kmol}$$
- Khối lượng terephthalic acid cần dùng:
$$m_{\\text{acid}} = 6{,}25 \\times 166 = 1037{,}5\\text{ kg}$$

### Lỗi thường gặp cần tránh
- Tính sai $M_{\\text{PET}}$ do quên trừ đi $2\\text{ H}_2\\text{O}$ ($36\\text{ amu}$).
- Nhân $0{,}8$ thay vì chia $0{,}8$ khi tính khối lượng chất đầu.`,
  },

  {
    id: 'HH12-TL-D3-3A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-15',
    examRef: 'Đề 3 – Phần IV – Câu 3a',
    title: 'Xác định anode, cathode và bán phản ứng trong pin điện hóa Mg – Cu',
    difficulty: 'thong_hieu',
    sortOrder: 16,
    status: 'published',
    media: [],
    problemMd:
      'Xét pin điện hóa $\\text{Mg}-\\text{Cu}$ hoạt động ở điều kiện chuẩn, biết $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2{,}356\\text{ V}$; $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}340\\text{ V}$. Xác định điện cực anode, điện cực cathode và viết các bán phản ứng xảy ra tại mỗi điện cực khi pin hoạt động.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định điện cực anode (cực âm)',
        promptMd: 'Trong pin điện hóa $\\text{Mg}-\\text{Cu}$, điện cực nào là **anode (cực âm)**?',
        type: 'text',
        placeholder: 'Ví dụ: Mg',
        formulaHint: 'Anode là điện cực có thế điện cực chuẩn $E^\\circ$ **nhỏ hơn**.',
        acceptableAnswers: ['Mg', 'magnesium', 'magie', 'thanh Mg', 'điện cực Mg'],
        displayAnswer: 'Điện cực $\\text{Mg}$ (cực âm / anode)',
        explanationMd:
          'Vì $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} (-2{,}356\\text{ V}) < E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} (+0{,}340\\text{ V})$, **$\\text{Mg}$** là anode (cực âm).',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Xác định điện cực cathode (cực dương)',
        promptMd: 'Điện cực nào đóng vai trò **cathode (cực dương)**?',
        type: 'text',
        placeholder: 'Ví dụ: Cu',
        formulaHint: 'Cathode là điện cực có thế điện cực chuẩn $E^\\circ$ **lớn hơn**.',
        acceptableAnswers: ['Cu', 'đồng', 'copper', 'thanh Cu', 'điện cực Cu'],
        displayAnswer: 'Điện cực $\\text{Cu}$ (cực dương / cathode)',
        explanationMd:
          'Điện cực **$\\text{Cu}$** có $E^\\circ = +0{,}340\\text{ V}$ lớn hơn nên là cathode (cực dương).',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Chọn các bán phản ứng đúng tại mỗi điện cực',
        promptMd: 'Chọn **các bán phản ứng xảy ra đúng** tại anode và cathode:',
        type: 'multi_select',
        formulaHint: 'Anode xảy ra quá trình **oxi hóa** (nhường electron); cathode xảy ra quá trình **khử** (nhận electron).',
        options: [
          {
            id: 'mg1',
            label: 'Tại anode ($\\text{Mg}$): $\\text{Mg} \\to \\text{Mg}^{2+} + 2e$ (quá trình oxi hóa).',
            isCorrect: true,
            explanation: 'Đúng — kim loại Mg bị oxi hóa nhường $2e$ thành $\\text{Mg}^{2+}$.',
          },
          {
            id: 'mg2',
            label: 'Tại cathode ($\\text{Cu}$): $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$ (quá trình khử).',
            isCorrect: true,
            explanation: 'Đúng — ion $\\text{Cu}^{2+}$ bị khử nhận $2e$ thành kim loại Cu bám lên cathode.',
          },
          {
            id: 'mg3',
            label: 'Tại anode ($\\text{Mg}$): $\\text{Mg}^{2+} + 2e \\to \\text{Mg}$.',
            isCorrect: false,
            explanation: 'Sai — ở anode phải xảy ra quá trình oxi hóa (nhường $e$), không phải quá trình khử.',
          },
          {
            id: 'mg4',
            label: 'Tại cathode ($\\text{Cu}$): $\\text{Cu} \\to \\text{Cu}^{2+} + 2e$.',
            isCorrect: false,
            explanation: 'Sai — thanh đồng không bị hòa tan mà còn tăng khối lượng do Cu sinh ra bám vào.',
          },
        ],
        displayAnswer: 'Bán phản ứng 1 và 2',
        explanationMd:
          'Tại anode: $\\text{Mg} \\to \\text{Mg}^{2+} + 2e$; tại cathode: $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$.',
      },
      {
        id: 'step-4',
        title: 'Bước 4 (Kiểm tra mở rộng): Tính sức điện động chuẩn của pin',
        promptMd: 'Tính sức điện động chuẩn $E^\\circ_{\\text{pin}}$ của pin $\\text{Mg}-\\text{Cu}$ (đơn vị V):',
        type: 'number',
        unit: 'V',
        formulaHint: '$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0{,}340 - (-2{,}356)$.',
        expectedNumber: 2.696,
        tolerance: 0.005,
        displayAnswer: '2,696 V',
        explanationMd: '$E^\\circ_{\\text{pin}} = 0{,}340 - (-2{,}356) = 2{,}696\\text{ V}$.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

Vì $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2{,}356\\text{ V} < E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}340\\text{ V}$:

- **Điện cực anode (cực âm):** Thanh kim loại **$\\text{Mg}$**.
  - Bán phản ứng oxi hóa xảy ra tại anode:
  $$\\text{Mg}(s) \\to \\text{Mg}^{2+}(aq) + 2e$$

- **Điện cực cathode (cực dương):** Thanh kim loại **$\\text{Cu}$**.
  - Bán phản ứng khử xảy ra tại cathode:
  $$\\text{Cu}^{2+}(aq) + 2e \\to \\text{Cu}(s)$$

- *(Bổ sung kiểm chứng)* Phản ứng tổng trong pin: $\\text{Mg}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Mg}^{2+}(aq) + \\text{Cu}(s)$, sức điện động chuẩn $E^\\circ_{\\text{pin}} = 0{,}340 - (-2{,}356) = 2{,}696\\text{ V}$.

### Lỗi thường gặp cần tránh
- Đảo ngược anode và cathode hoặc viết nhầm quá trình khử vào anode.`,
  },

  {
    id: 'HH12-TL-D3-3B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-16',
    examRef: 'Đề 3 – Phần IV – Câu 3b',
    title: 'Tính khối lượng đồng tinh khiết thu được khi tinh luyện đồng bằng điện phân',
    difficulty: 'van_dung',
    sortOrder: 17,
    status: 'published',
    media: [],
    problemMd:
      'Trong công nghiệp luyện kim, đồng thô (chứa $98\\%$ $\\text{Cu}$ và $2\\%$ tạp chất trơ không tan và không tham gia điện phân) được tinh luyện bằng phương pháp điện phân dung dịch $\\text{CuSO}_4$ trong môi trường $\\text{H}_2\\text{SO}_4$ loãng. Trong quá trình này, tấm đồng thô được nối với cực dương (anode) và tấm đồng tinh khiết được nối với cực âm (cathode). Tính khối lượng (kg) đồng tinh khiết thu được ở cathode nếu dòng điện một chiều có cường độ $I = 500\\text{ A}$ chạy qua bể điện phân liên tục trong $48\\text{ giờ}$ (hiệu suất dòng điện đạt $95\\%$, hằng số Faraday $F = 96\\,500\\text{ C/mol}$).',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định quá trình tại cathode và ý nghĩa các dữ kiện',
        promptMd: 'Chọn **các nhận định đúng** trước khi bấm máy tính:',
        type: 'multi_select',
        formulaHint:
          'Tại cathode chỉ có ion $\\text{Cu}^{2+}$ bị khử thành đồng tinh khiết ($100\\%$ Cu). Tạp chất trơ $2\\%$ lắng xuống đáy bể ở anode (bùn anode), không đi sang cathode.',
        options: [
          {
            id: 'cu1',
            label: 'Tại cathode xảy ra quá trình khử: $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$ (mỗi mol Cu ứng với $2\\text{ mol } e$).',
            isCorrect: true,
            explanation: 'Đúng — đồng tinh khiết bám lên cathode theo đúng định luật Faraday.',
          },
          {
            id: 'cu2',
            label: 'Hiệu suất dòng điện $95\\%$ nghĩa là chỉ $95\\%$ điện lượng thực sự tạo đồng ở cathode: $n_{e\\text{ thực tế}} = \\dfrac{I \\cdot t \\cdot 0{,}95}{F}$.',
            isCorrect: true,
            explanation: 'Đúng — cần nhân thêm $H = 0{,}95$ khi tính lượng sản phẩm thu được.',
          },
          {
            id: 'cu3',
            label: 'Phải nhân thêm $98\\%$ vào kết quả khối lượng ở cathode vì đồng thô ở anode chứa $98\\%$ Cu.',
            isCorrect: false,
            explanation:
              'Sai — dữ kiện $98\\%$ Cu chỉ cho biết thành phần tấm đồng thô (tạp chất trơ không tham gia điện phân), còn đồng bám lên cathode phụ thuộc trực tiếp vào điện lượng hiệu dụng chạy qua bể.',
          },
        ],
        displayAnswer: 'Nhận định 1 và 2',
        explanationMd:
          'Lượng đồng tinh khiết ở cathode tính trực tiếp từ điện lượng có ích ($H = 95\\%$) theo bán phản ứng $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Tính số mol electron có ích tạo đồng ở cathode',
        promptMd:
          'Đổi $t = 48\\text{ giờ}$ sang giây và tính $n_e = \\dfrac{I\\cdot t\\cdot H}{F}$ (làm tròn 2 chữ số thập phân):',
        type: 'number',
        unit: 'mol',
        roundingNote: 'Làm tròn đến 2 chữ số thập phân',
        formulaHint:
          '$t = 48 \\times 3600 = 172\\,800\\text{ s}$; $n_e = \\dfrac{500 \\times 172\\,800 \\times 0{,}95}{96\\,500}$.',
        expectedNumber: 850.57,
        tolerance: 0.5,
        displayAnswer: '850,57 mol',
        explanationMd:
          '$n_e = \\dfrac{500 \\times 172\\,800 \\times 0{,}95}{96\\,500} \\approx 850{,}57\\text{ mol}$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Tính số mol đồng tinh khiết bám trên cathode',
        promptMd: 'Tính số mol $\\text{Cu}$ thu được (làm tròn 2 chữ số thập phân):',
        type: 'number',
        unit: 'mol',
        roundingNote: 'Làm tròn đến 2 chữ số thập phân',
        formulaHint: '$n_{\\text{Cu}} = \\dfrac{n_e}{2}$.',
        expectedNumber: 425.28,
        tolerance: 0.3,
        displayAnswer: '425,28 mol',
        explanationMd: '$n_{\\text{Cu}} = \\dfrac{850{,}57}{2} \\approx 425{,}285\\text{ mol}$.',
      },
      {
        id: 'step-4',
        title: 'Bước 4: Tính khối lượng đồng tinh khiết thu được theo đơn vị kg',
        promptMd:
          'Tính khối lượng đồng tinh khiết ($M_{\\text{Cu}} = 64$) và đổi từ gam sang **kg** (làm tròn 2 chữ số thập phân):',
        type: 'number',
        unit: 'kg',
        roundingNote: 'Đổi sang đơn vị kg, làm tròn 2 chữ số thập phân',
        formulaHint: '$m_{\\text{Cu}}\\text{ (g)} = n_{\\text{Cu}} \\times 64$; sau đó chia cho $1000$ để đổi sang kg.',
        expectedNumber: 27.22,
        tolerance: 0.05,
        displayAnswer: '27,22 kg',
        explanationMd:
          '$m_{\\text{Cu}} = 425{,}285 \\times 64 \\approx 27\\,218{,}24\\text{ g} \\approx 27{,}22\\text{ kg}$.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Quá trình xảy ra tại hai điện cực:**
- Tại anode ($+$): $\\text{Cu (thô)} \\to \\text{Cu}^{2+} + 2e$ (tạp chất trơ $2\\%$ không tan, lắng xuống đáy bể tạo bùn anode).
- Tại cathode ($-$): $\\text{Cu}^{2+} + 2e \\to \\text{Cu (tinh khiết)}$.

**2. Áp dụng công thức Faraday (có xét hiệu suất dòng điện $H = 95\\%$):**
- Đổi thời gian: $t = 48 \\times 3600 = 172\\,800\\text{ s}$.
- Tổng số mol electron có ích tạo đồng tại cathode:
$$n_e = \\dfrac{I \\cdot t \\cdot H}{F} = \\dfrac{500 \\times 172\\,800 \\times 0{,}95}{96\\,500} \\approx 850{,}57\\text{ mol}$$
- Số mol đồng tinh khiết bám trên cathode:
$$n_{\\text{Cu}} = \\dfrac{n_e}{2} \\approx 425{,}285\\text{ mol}$$
- Khối lượng đồng tinh khiết thu được:
$$m_{\\text{Cu}} = 425{,}285 \\times 64 \\approx 27\\,218{,}24\\text{ g} \\approx 27{,}22\\text{ kg}$$

*(Hoặc tính gộp: $m = \\dfrac{A \\cdot I \\cdot t \\cdot H}{n \\cdot F} = \\dfrac{64 \\times 500 \\times 172\\,800 \\times 0{,}95}{2 \\times 96\\,500} \\approx 27\\,218{,}2\\text{ g} \\approx 27{,}22\\text{ kg}$.)*

### Lỗi thường gặp cần tránh
- **Bẫy dữ kiện nhiễu $98\\%$:** Nhân thêm $0{,}98$ vào khối lượng đồng ở cathode là sai bản chất điện phân (cường độ dòng điện $I = 500\\text{ A}$ trực tiếp quyết định lượng $\\text{Cu}^{2+}$ bị khử ở cathode).
- Quên đổi đơn vị từ **gam** sang **kg** theo yêu cầu đề bài.`,
  },

  {
    id: 'HH12-TL-D4-1A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-10',
    examRef: 'Đề 4 – Phần IV – Câu 1a',
    title: 'Giải thích vì sao khi nấu canh cua, riêu thường xuất hiện mảng nổi lên',
    difficulty: 'nhan_biet',
    sortOrder: 18,
    status: 'published',
    media: [],
    problemMd: 'Vì sao khi nấu canh cua, riêu thường xuất hiện mảng nổi lên?',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định tác nhân gây đông tụ protein khi nấu canh cua',
        promptMd:
          'Khi nấu canh cua, **tác nhân vật lí nào** làm protein hòa tan trong nước lọc cua bị đông tụ?',
        type: 'text',
        placeholder: 'Ví dụ: nhiệt độ (hoặc đun nóng)',
        formulaHint: 'Protein hình cầu hòa tan trong nước cua rất nhạy cảm khi tăng nhiệt độ.',
        acceptableAnswers: ['nhiệt độ', 'đun nóng', 'nhiệt', 'tăng nhiệt độ', 'đun sôi', 'tác dụng của nhiệt độ'],
        displayAnswer: 'Nhiệt độ (khi đun nóng)',
        explanationMd:
          'Khi đun nóng, **nhiệt độ cao** làm biến tính và đông tụ các phân tử protein hòa tan trong nước cua.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Chọn các ý giải thích hoàn chỉnh hiện tượng nổi mảng riêu cua',
        promptMd: 'Chọn **tất cả các ý đúng** giải thích đầy đủ hiện tượng:',
        type: 'multi_select',
        formulaHint:
          'Cần giải thích đủ 2 phần: (1) vì sao tạo thành mảng rắn (đông tụ protein), (2) vì sao nổi lên trên mặt nước (kết tụ xốp, giữ bọt khí/khối lượng riêng nhỏ hơn nước).',
        options: [
          {
            id: 'rc1',
            label: 'Trong thịt cua giã lọc có nhiều protein hòa tan trong nước ở trạng thái keo lỏng.',
            isCorrect: true,
            explanation: 'Đúng — khi lọc cua lấy nước, phần protein tan đi qua rây vào nồi nước canh.',
          },
          {
            id: 'rc2',
            label: 'Khi đun nóng, protein bị đông tụ do nhiệt độ, liên kết lại thành từng mảng kết tụ (riêu cua).',
            isCorrect: true,
            explanation: 'Đúng — đây là hiện tượng đông tụ protein bởi nhiệt độ tương tự khi luộc trứng.',
          },
          {
            id: 'rc3',
            label: 'Các mảng protein đông tụ có cấu trúc xốp, giữ các bọt khí/chất béo và có khối lượng riêng nhỏ hơn nước nên nổi lên trên mặt nồi.',
            isCorrect: true,
            explanation: 'Đúng — giải thích rõ vì sao mảng riêu cua nổi lên trên thay vì chìm xuống đáy.',
          },
          {
            id: 'rc4',
            label: 'Khi đun nóng, protein bị thủy phân hoàn toàn thành khí $\\text{NH}_3$ đẩy thịt cua nổi lên.',
            isCorrect: false,
            explanation: 'Sai — đun sôi canh cua gây đông tụ protein chứ không thủy phân sinh khí $\\text{NH}_3$.',
          },
        ],
        displayAnswer: 'Các ý 1, 2 và 3',
        explanationMd:
          'Protein hòa tan trong nước lọc cua bị đông tụ bởi nhiệt độ tạo mảng kết tụ nhẹ, chứa bọt khí nên nổi lên trên mặt nước thành riêu cua.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

1. Trong nước lọc từ thịt cua giã có chứa nhiều **protein hòa tan** (dạng dung dịch keo).
2. Khi đun nóng nồi canh cua, dưới tác dụng của **nhiệt độ**, các phân tử protein bị biến tính và **đông tụ** lại thành các khối rắn kết dính nhau (tạo thành từng mảng gọi là riêu cua).
3. Các mảng protein đông tụ có cấu trúc xốp, kéo theo bọt khí (và một phần lipid) nên có khối lượng riêng nhỏ hơn nước canh, từ đó **nổi lên trên bề mặt** thành từng mảng riêu cua.

### Lỗi thường gặp cần tránh
- Chỉ ghi ngắn gọn "do protein đông tụ" mà chưa nêu rõ **tác nhân là nhiệt độ** và lí do **mảng riêu nổi lên trên**.`,
  },

  {
    id: 'HH12-TL-D4-1B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-8',
    examRef: 'Đề 4 – Phần IV – Câu 1b',
    title: 'Xác định công thức phân tử hai amine no, đơn chức, mạch hở đồng đẳng kế tiếp',
    difficulty: 'van_dung',
    sortOrder: 19,
    status: 'published',
    media: [],
    problemMd:
      'Cho $19{,}4\\text{ gam}$ hỗn hợp hai amine (no, đơn chức, mạch hở, kế tiếp nhau trong dãy đồng đẳng) tác dụng hết với dung dịch $\\text{HCl}$, thu được $34\\text{ gam}$ muối. Xác định công thức phân tử của hai amine.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Bảo toàn khối lượng tìm khối lượng HCl đã phản ứng',
        promptMd:
          'Phản ứng cộng $\\text{Amine} + \\text{HCl} \\to \\text{Muối}$ không tạo thêm nước hay khí. Tính khối lượng $\\text{HCl}$ đã phản ứng:',
        type: 'number',
        unit: 'g',
        formulaHint: 'Định luật bảo toàn khối lượng: $m_{\\text{HCl}} = m_{\\text{muối}} - m_{\\text{amine}}$.',
        expectedNumber: 14.6,
        tolerance: 0.05,
        displayAnswer: '14,6 g',
        explanationMd: '$m_{\\text{HCl}} = 34 - 19{,}4 = 14{,}6\\text{ g}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Tính số mol HCl và tổng số mol hai amine',
        promptMd:
          'Tính số mol $\\text{HCl}$ ($M = 36{,}5$), từ đó suy ra tổng số mol hai amine đơn chức:',
        type: 'number',
        unit: 'mol',
        formulaHint: '$n_{\\text{amine}} = n_{\\text{HCl}} = \\dfrac{m_{\\text{HCl}}}{36{,}5}$.',
        expectedNumber: 0.4,
        tolerance: 0.002,
        displayAnswer: '0,4 mol',
        explanationMd: '$n_{\\text{amine}} = n_{\\text{HCl}} = \\dfrac{14{,}6}{36{,}5} = 0{,}4\\text{ mol}$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Tính phân tử khối trung bình của hỗn hợp amine',
        promptMd: 'Tính phân tử khối trung bình $\\overline{M}$ của hỗn hợp hai amine:',
        type: 'number',
        unit: 'g/mol',
        formulaHint: '$\\overline{M} = \\dfrac{m_{\\text{amine}}}{n_{\\text{amine}}} = \\dfrac{19{,}4}{0{,}4}$.',
        expectedNumber: 48.5,
        tolerance: 0.1,
        displayAnswer: '48,5 g/mol',
        explanationMd: '$\\overline{M} = \\dfrac{19{,}4}{0{,}4} = 48{,}5\\text{ g/mol}$.',
      },
      {
        id: 'step-4',
        title: 'Bước 4: Suy ra công thức phân tử của hai amine kế tiếp',
        promptMd:
          'Amine no, đơn chức, mạch hở có công thức chung $\\text{C}_{\\bar{n}}\\text{H}_{2\\bar{n}+3}\\text{N}$ ($14\\bar{n} + 17 = 48{,}5$). Nhập công thức phân tử của hai amine kế tiếp:',
        type: 'text',
        placeholder: 'Ví dụ: C2H7N và C3H9N',
        formulaHint: '$14\\bar{n} + 17 = 48{,}5 \\Rightarrow \\bar{n} = 2{,}25 \\Rightarrow n_1 = 2$ và $n_2 = 3$.',
        acceptableAnswers: [
          'C2H7N và C3H9N',
          'C2H7N, C3H9N',
          'C2H7N; C3H9N',
          'C3H9N và C2H7N',
          'C3H9N, C2H7N',
          'C2H5NH2 và C3H7NH2',
          'C2H5NH2, C3H7NH2',
        ],
        displayAnswer: '$\\text{C}_2\\text{H}_7\\text{N}$ và $\\text{C}_3\\text{H}_9\\text{N}$',
        explanationMd:
          'Vì $\\bar{n} = 2{,}25$ và hai amine kế tiếp nhau trong dãy đồng đẳng nên $n_1 = 2$ ($\\text{C}_2\\text{H}_7\\text{N}$, $M = 45$) và $n_2 = 3$ ($\\text{C}_3\\text{H}_9\\text{N}$, $M = 59$).',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Gọi công thức chung của hai amine no, đơn chức, mạch hở:**
$\\text{C}_{\\bar{n}}\\text{H}_{2\\bar{n}+3}\\text{N}$ (hay $\\overline{\\text{R}}\\text{NH}_2$, phản ứng với $\\text{HCl}$ theo tỉ lệ $1:1$):
$$\\text{C}_{\\bar{n}}\\text{H}_{2\\bar{n}+3}\\text{N} + \\text{HCl} \\to \\text{C}_{\\bar{n}}\\text{H}_{2\\bar{n}+4}\\text{NCl}$$

**2. Áp dụng định luật bảo toàn khối lượng:**
$$m_{\\text{HCl}} = m_{\\text{muối}} - m_{\\text{amine}} = 34 - 19{,}4 = 14{,}6\\text{ g}$$
$$\\Rightarrow n_{\\text{amine}} = n_{\\text{HCl}} = \\dfrac{14{,}6}{36{,}5} = 0{,}4\\text{ mol}$$

**3. Tính phân tử khối trung bình và tìm $\\bar{n}$:**
$$\\overline{M} = \\dfrac{19{,}4}{0{,}4} = 48{,}5\\text{ g/mol}$$
$$\\Rightarrow 14\\bar{n} + 17 = 48{,}5 \\Rightarrow 14\\bar{n} = 31{,}5 \\Rightarrow \\bar{n} = 2{,}25$$

**4. Kết luận:**
Vì hai amine kế tiếp nhau trong dãy đồng đẳng nên $n_1 = 2$ và $n_2 = 3$.
Công thức phân tử của hai amine là **$\\text{C}_2\\text{H}_7\\text{N}$** và **$\\text{C}_3\\text{H}_9\\text{N}$**.

### Lỗi thường gặp cần tránh
- Viết nhầm công thức amine no, đơn chức, mạch hở thành $\\text{C}_n\\text{H}_{2n+1}\\text{N}$ (thiếu $2\\text{ H}$, đúng phải là $\\text{C}_n\\text{H}_{2n+3}\\text{N}$, $M = 14n + 17$).`,
  },

  {
    id: 'HH12-TL-D4-2A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-13',
    examRef: 'Đề 4 – Phần IV – Câu 2a',
    title: 'Xác định công thức cấu tạo 1 mắt xích của tơ polyamide X',
    difficulty: 'thong_hieu',
    sortOrder: 20,
    status: 'published',
    media: [],
    problemMd:
      'Polymer X được dùng làm vật liệu tơ polyamide có hệ số polymer hóa là $500$ và có phân tử khối là $56\\,500$. Biết mỗi mắt xích của X chỉ có $1$ nguyên tử $\\text{N}$. Hãy xác định công thức cấu tạo $1$ mắt xích của polymer X?',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Tính phân tử khối của 1 mắt xích polymer X',
        promptMd: 'Từ phân tử khối $56\\,500$ và hệ số polymer hóa $n = 500$, tính $M_{\\text{mắt xích}}$:',
        type: 'number',
        unit: 'amu',
        formulaHint: '$M_{\\text{mắt xích}} = \\dfrac{M_{\\text{polymer}}}{n}$.',
        expectedNumber: 113,
        tolerance: 0,
        displayAnswer: '113 amu',
        explanationMd: '$M_{\\text{mắt xích}} = \\dfrac{56\\,500}{500} = 113\\text{ amu}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Tìm số nhóm $-\\text{CH}_2-$ trong mỗi mắt xích',
        promptMd:
          'Vì X là tơ polyamide và mỗi mắt xích chỉ có $1$ nguyên tử $\\text{N}$, mắt xích có dạng $-\\text{NH}-(\\text{CH}_2)_x-\\text{CO}-$. Tính giá trị $x$:',
        type: 'number',
        formulaHint:
          'Nhóm amide $-\\text{NH}-\\text{CO}-$ có khối lượng $15 + 28 = 43$. Ta có $43 + 14x = 113$.',
        expectedNumber: 5,
        tolerance: 0,
        displayAnswer: 'x = 5',
        explanationMd: '$14x = 113 - 43 = 70 \\Rightarrow x = 5$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Viết công thức cấu tạo 1 mắt xích của polymer X',
        promptMd: 'Thay $x = 5$ để viết công thức cấu tạo của $1$ mắt xích polymer X:',
        type: 'text',
        placeholder: 'Ví dụ: -NH-(CH2)5-CO-',
        formulaHint: 'Thay $x = 5$ vào công thức $-\\text{NH}-(\\text{CH}_2)_x-\\text{CO}-$ (đây là mắt xích của tơ capron / nylon-6).',
        acceptableAnswers: [
          '-NH-(CH2)5-CO-',
          '-NH(CH2)5CO-',
          '-HN-(CH2)5-CO-',
          '-CO-(CH2)5-NH-',
          '-CO(CH2)5NH-',
          '-NH-[CH2]5-CO-',
          '(-NH-(CH2)5-CO-)',
        ],
        displayAnswer: '$-\\text{NH}-(\\text{CH}_2)_5-\\text{CO}-$',
        explanationMd:
          'Công thức cấu tạo $1$ mắt xích của polymer X là **$-\\text{NH}-(\\text{CH}_2)_5-\\text{CO}-$** (tơ capron / nylon-6).',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Tính phân tử khối của 1 mắt xích polymer X:**
$$M_{\\text{mắt xích}} = \\dfrac{56\\,500}{500} = 113\\text{ amu}$$

**2. Xác định công thức cấu tạo mắt xích:**
- Vì X thuộc loại tơ **polyamide** và mỗi mắt xích chỉ có **$1$ nguyên tử N**, công thức tổng quát của một mắt xích là:
$$-\\text{NH}-(\\text{CH}_2)_x-\\text{CO}-$$
- Ta có phương trình:
$$(14 + 1) + 14x + (12 + 16) = 113 \\Leftrightarrow 14x + 43 = 113 \\Leftrightarrow 14x = 70 \\Rightarrow x = 5$$

**3. Kết luận:**
Công thức cấu tạo $1$ mắt xích của polymer X là **$-\\text{NH}-(\\text{CH}_2)_5-\\text{CO}-$** (polymer X là tơ capron / nylon-6).

### Lỗi thường gặp cần tránh
- Quên dấu gạch hóa trị ở hai đầu mắt xích hoặc nhầm $x = 6$ (nylon-6 có tổng $6$ nguyên tử C gồm $5$ nhóm $-\\text{CH}_2-$ và $1$ nhóm $-\\text{CO}-$).`,
  },

  {
    id: 'HH12-TL-D4-2B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-13',
    examRef: 'Đề 4 – Phần IV – Câu 2b',
    title: 'Viết phương trình hóa học điều chế thủy tinh hữu cơ PMMA từ monomer',
    difficulty: 'nhan_biet',
    sortOrder: 21,
    status: 'published',
    media: [],
    problemMd:
      'Poly(methyl methacrylate) (PMMA) cho ánh sáng truyền qua trên $90\\%$ nên được dùng làm thủy tinh hữu cơ. Hãy viết phương trình hóa học của phản ứng điều chế PMMA từ monomer tương ứng.',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định tên monomer điều chế PMMA',
        promptMd: 'Từ tên polymer poly(methyl methacrylate), nhập **tên gọi của monomer** tương ứng:',
        type: 'text',
        placeholder: 'Ví dụ: methyl methacrylate',
        formulaHint: 'Bỏ tiền tố "poly(...)" khỏi tên của polymer.',
        acceptableAnswers: [
          'methyl methacrylate',
          'metyl metacrylat',
          'methyl 2-methylpropenoate',
        ],
        displayAnswer: 'Methyl methacrylate',
        explanationMd: 'Monomer điều chế PMMA là **methyl methacrylate**.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Viết công thức cấu tạo thu gọn của monomer',
        promptMd:
          'Nhập công thức cấu tạo thu gọn của **methyl methacrylate** (ester của methacrylic acid và methanol):',
        type: 'text',
        placeholder: 'Ví dụ: CH2=C(CH3)COOCH3',
        formulaHint:
          'Methacrylic acid là $\\text{CH}_2\\text{=C}(\\text{CH}_3)-\\text{COOH}$; thay $-\\text{H}$ của nhóm carboxyl bằng gốc methyl ($-\\text{CH}_3$).',
        acceptableAnswers: [
          'CH2=C(CH3)COOCH3',
          'CH2=C(CH3)-COOCH3',
          'CH2=C(CH3)-COO-CH3',
          'H2C=C(CH3)COOCH3',
          'CH2=C(CH3)CO2CH3',
        ],
        displayAnswer: '$\\text{CH}_2\\text{=C}(\\text{CH}_3)\\text{COOCH}_3$',
        explanationMd:
          'Công thức cấu tạo thu gọn của methyl methacrylate là **$\\text{CH}_2\\text{=C}(\\text{CH}_3)\\text{COOCH}_3$**.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Chọn đúng phương trình phản ứng điều chế PMMA',
        promptMd: 'Chọn **các nhận định và phương trình đúng** khi điều chế PMMA:',
        type: 'multi_select',
        formulaHint:
          'Đây là phản ứng **trùng hợp** mở nối đôi $\\text{C=C}$: cả hai nhóm $-\\text{CH}_3$ và $-\\text{COOCH}_3$ đều gắn làm nhánh ở nguyên tử carbon bậc 4 trong mạch chính.',
        options: [
          {
            id: 'pmma1',
            label:
              '$n\\text{CH}_2\\text{=C}(\\text{CH}_3)\\text{COOCH}_3 \\xrightarrow{t^\\circ, p, \\text{xt}} (-\\text{CH}_2-\\text{C}(\\text{CH}_3)(\\text{COOCH}_3)-)_n$',
            isCorrect: true,
            explanation: 'Đúng — phản ứng trùng hợp methyl methacrylate tạo poly(methyl methacrylate) (PMMA).',
          },
          {
            id: 'pmma2',
            label: 'Phản ứng thuộc loại phản ứng trùng hợp, không giải phóng phân tử nhỏ.',
            isCorrect: true,
            explanation: 'Đúng — các phân tử monomer cộng nối tiếp nhau qua liên kết đôi $\\text{C=C}$.',
          },
          {
            id: 'pmma3',
            label:
              '$n\\text{CH}_2\\text{=CHCOOCH}_3 \\xrightarrow{t^\\circ, p, \\text{xt}} (-\\text{CH}_2-\\text{CH}(\\text{COOCH}_3)-)_n$ là phương trình điều chế PMMA.',
            isCorrect: false,
            explanation: 'Sai — $\\text{CH}_2\\text{=CHCOOCH}_3$ là methyl acrylate (thiếu nhánh $-\\text{CH}_3$ của *meth*acrylate).',
          },
        ],
        displayAnswer: 'Ý 1 và 2',
        explanationMd:
          'Điều chế PMMA bằng phản ứng trùng hợp $\\text{CH}_2\\text{=C}(\\text{CH}_3)\\text{COOCH}_3$ ở $t^\\circ, p, \\text{xt}$.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**Phương trình hóa học điều chế PMMA (phản ứng trùng hợp methyl methacrylate):**
$$n\\text{CH}_2\\text{=C}(\\text{CH}_3)\\text{COOCH}_3 \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} \\left(-\\text{CH}_2-\\underset{\\textstyle \\text{COOCH}_3}{\\overset{\\textstyle \\text{CH}_3}{\\text{C}}}-\\right)_n$$

### Lỗi thường gặp cần tránh
- Quên nhánh $-\\text{CH}_3$ ở nguyên tử carbon số 2 (nhầm *methyl methacrylate* thành *methyl acrylate*).
- Đặt nhóm $-\\text{COOCH}_3$ vào mạch chính polymer thay vì để làm nhánh.`,
  },

  {
    id: 'HH12-TL-D4-3A',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-16',
    examRef: 'Đề 4 – Phần IV – Câu 3a',
    title: 'Tính pH dung dịch sau khi điện phân dung dịch NaCl có màng ngăn',
    difficulty: 'van_dung',
    sortOrder: 22,
    status: 'published',
    media: [],
    problemMd:
      'Điện phân $2\\text{ lít}$ dung dịch $\\text{NaCl } 0{,}5\\text{ M}$ với điện cực trơ, màng ngăn xốp bằng dòng điện có cường độ không đổi $0{,}2\\text{ A}$. Sau $1930\\text{ giây}$ thì dừng điện phân, thu được dung dịch X (giả thiết thể tích dung dịch không đổi). Dung dịch X có $\\text{pH}$ bằng bao nhiêu?',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Tính số mol electron trao đổi $n_e$',
        promptMd:
          'Áp dụng công thức Faraday tính số mol electron trao đổi trong $1930\\text{ giây}$ với $I = 0{,}2\\text{ A}$:',
        type: 'number',
        unit: 'mol',
        formulaHint: '$n_e = \\dfrac{I \\cdot t}{F} = \\dfrac{0{,}2 \\times 1930}{96\\,500}$.',
        expectedNumber: 0.004,
        tolerance: 0.0001,
        displayAnswer: '0,004 mol',
        explanationMd: '$n_e = \\dfrac{0{,}2 \\times 1930}{96\\,500} = 0{,}004\\text{ mol}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Tính nồng độ mol ion $\\text{OH}^-$ trong dung dịch X',
        promptMd:
          'Vì $n_{\\text{NaCl}} = 2 \\times 0{,}5 = 1\\text{ mol} \\gg 0{,}004\\text{ mol}$ nên chỉ điện phân $\\text{NaCl}$ ($2\\text{H}_2\\text{O} + 2e \\to \\text{H}_2 + 2\\text{OH}^-$). Tính nồng độ $[\\text{OH}^-]$ trong $2\\text{ lít}$ dung dịch X:',
        type: 'number',
        unit: 'M',
        formulaHint:
          'Từ bán phản ứng cathode: $n_{\\text{OH}^-} = n_e = 0{,}004\\text{ mol}$. Nồng độ $[\\text{OH}^-] = \\dfrac{n_{\\text{OH}^-}}{V}$ ($V = 2\\text{ L}$).',
        expectedNumber: 0.002,
        tolerance: 0.0001,
        displayAnswer: '0,002 M',
        explanationMd:
          '$n_{\\text{OH}^-} = n_e = 0{,}004\\text{ mol} \\Rightarrow [\\text{OH}^-] = \\dfrac{0{,}004}{2} = 0{,}002\\text{ M} = 2 \\times 10^{-3}\\text{ M}$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Tính giá trị pH của dung dịch X',
        promptMd:
          'Từ $[\\text{OH}^-] = 2 \\times 10^{-3}\\text{ M}$, tính $\\text{pH}$ của dung dịch X (làm tròn 2 chữ số thập phân):',
        type: 'number',
        roundingNote: 'Làm tròn đến 1 hoặc 2 chữ số thập phân (ví dụ: 11,3 hoặc 11,30)',
        formulaHint: '$\\text{pOH} = -\\log[\\text{OH}^-] = -\\log(2 \\times 10^{-3}) \\approx 2{,}70$; $\\text{pH} = 14 - \\text{pOH}$.',
        expectedNumber: 11.3,
        tolerance: 0.03,
        displayAnswer: '11,30',
        explanationMd:
          '$\\text{pOH} = -\\log(2 \\times 10^{-3}) \\approx 2{,}70 \\Rightarrow \\text{pH} = 14 - 2{,}70 = 11{,}30$.',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Tính số mol $\\text{NaCl}$ ban đầu và số mol electron trao đổi:**
- $n_{\\text{NaCl}} = 2 \\times 0{,}5 = 1\\text{ mol}$.
- $n_e = \\dfrac{I \\cdot t}{F} = \\dfrac{0{,}2 \\times 1930}{96\\,500} = 0{,}004\\text{ mol} < n_{\\text{NaCl}}$ ($\\text{NaCl}$ còn rất dư).

**2. Phương trình điện phân (có màng ngăn xốp):**
$$2\\text{NaCl} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{đpdd, cmn}} 2\\text{NaOH} + \\text{H}_2\\uparrow + \\text{Cl}_2\\uparrow$$
Tại cathode: $2\\text{H}_2\\text{O} + 2e \\to \\text{H}_2\\uparrow + 2\\text{OH}^-$.
$$\\Rightarrow n_{\\text{OH}^-} = n_e = 0{,}004\\text{ mol}$$

**3. Tính nồng độ $[\\text{OH}^-]$ và $\\text{pH}$:**
$$[\\text{OH}^-] = \\dfrac{0{,}004}{2} = 0{,}002\\text{ M} = 2 \\times 10^{-3}\\text{ M}$$
$$\\text{pOH} = -\\log(2 \\times 10^{-3}) \\approx 2{,}70$$
$$\\text{pH} = 14 - \\text{pOH} = 14 - 2{,}70 = 11{,}30$$

### Lỗi thường gặp cần tránh
- Quên chia cho thể tích $V = 2\\text{ L}$ (nếu lấy $[\\text{OH}^-] = 0{,}004\\text{ M}$ sẽ ra sai $\\text{pH} = 11{,}60$).
- Nhầm $\\text{pOH} = 2{,}70$ là $\\text{pH}$ (dung dịch chứa $\\text{NaOH}$ phải có môi trường kiềm $\\text{pH} > 7$).`,
  },

  {
    id: 'HH12-TL-D4-3B',
    subject: 'hoa-hoc-12',
    lesson: 'hoa-bai-15',
    examRef: 'Đề 4 – Phần IV – Câu 3b',
    title: 'Xác định cặp pin điện hóa có sức điện động chuẩn bằng 3,21 V từ bảng thế điện cực',
    difficulty: 'thong_hieu',
    sortOrder: 23,
    status: 'published',
    media: [],
    problemMd:
      'Cho bảng giá trị thế điện cực chuẩn của các cặp oxi hóa – khử sau:\n\n| Cặp oxi hóa – khử | $\\text{Mg}^{2+}/\\text{Mg}$ | $\\text{Zn}^{2+}/\\text{Zn}$ | $\\text{Cu}^{2+}/\\text{Cu}$ | $\\text{Ag}^+/\\text{Ag}$ | $\\text{Hg}^{2+}/\\text{Hg}$ |\n| :--- | :---: | :---: | :---: | :---: | :---: |\n| **$E^\\circ$ (V)** | $-2{,}356$ | $-0{,}763$ | $0{,}340$ | $0{,}799$ | $0{,}854$ |\n\nMột trong số các pin tạo từ các cặp trên có sức điện động chuẩn là $3{,}21\\text{ V}$. Cặp pin nào ứng với giá trị đó? Giải thích?',
    steps: [
      {
        id: 'step-1',
        title: 'Bước 1: Xác định công thức và chiến lược chọn cặp điện cực',
        promptMd: 'Chọn **các nhận định đúng** về cách tìm cặp pin có $E^\\circ_{\\text{pin}} = 3{,}21\\text{ V}$:',
        type: 'multi_select',
        formulaHint:
          'Sức điện động chuẩn của pin bằng hiệu thế điện cực chuẩn giữa cực dương (lớn hơn) và cực âm (nhỏ hơn).',
        options: [
          {
            id: 's1',
            label: 'Công thức tính sức điện động chuẩn: $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ (với $E^\\circ_{\\text{cathode}} > E^\\circ_{\\text{anode}}$).',
            isCorrect: true,
            explanation: 'Đúng — sức điện động của pin điện hóa luôn dương.',
          },
          {
            id: 's2',
            label: 'Vì $3{,}21\\text{ V}$ rất lớn, cần kiểm tra cặp có $E^\\circ$ âm nhất ($\\text{Mg}^{2+}/\\text{Mg} = -2{,}356\\text{ V}$) ghép với cặp có $E^\\circ$ dương nhất ($\\text{Hg}^{2+}/\\text{Hg} = +0{,}854\\text{ V}$).',
            isCorrect: true,
            explanation: 'Đúng — ngay cả cặp $\\text{Mg}-\\text{Ag}$ cũng chỉ đạt $0{,}799 - (-2{,}356) = 3{,}155\\text{ V} < 3{,}21\\text{ V}$.',
          },
          {
            id: 's3',
            label: 'Công thức đúng là $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} + E^\\circ_{\\text{anode}}$.',
            isCorrect: false,
            explanation: 'Sai — phải lấy hiệu (trừ), không phải tổng.',
          },
        ],
        displayAnswer: 'Nhận định 1 và 2',
        explanationMd:
          'Sử dụng $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ và thử với cặp chênh lệch lớn nhất $\\text{Mg}-\\text{Hg}$.',
      },
      {
        id: 'step-2',
        title: 'Bước 2: Kiểm chứng giá trị $E^\\circ_{\\text{pin}}$ của cặp Mg – Hg',
        promptMd: 'Tính $E^\\circ_{\\text{pin}}(\\text{Mg}-\\text{Hg}) = 0{,}854 - (-2{,}356)$:',
        type: 'number',
        unit: 'V',
        formulaHint: 'Trừ một số âm là cộng số dương: $0{,}854 + 2{,}356$.',
        expectedNumber: 3.21,
        tolerance: 0.005,
        displayAnswer: '3,21 V',
        explanationMd: '$E^\\circ_{\\text{pin}}(\\text{Mg}-\\text{Hg}) = 0{,}854 - (-2{,}356) = 3{,}210\\text{ V} = 3{,}21\\text{ V}$.',
      },
      {
        id: 'step-3',
        title: 'Bước 3: Kết luận tên cặp pin',
        promptMd: 'Nhập tên cặp pin ứng với sức điện động chuẩn $3{,}21\\text{ V}$:',
        type: 'text',
        placeholder: 'Ví dụ: Mg-Hg',
        formulaHint: 'Ghi tên hai kim loại của hai cặp oxi hóa – khử (Anode trước, Cathode sau).',
        acceptableAnswers: [
          'Mg-Hg',
          'Mg - Hg',
          'pin Mg-Hg',
          'pin Mg - Hg',
          'Hg-Mg',
          'Mg và Hg',
          'Mg, Hg',
          'Mg2+/Mg và Hg2+/Hg',
        ],
        displayAnswer: 'Pin $\\text{Mg}-\\text{Hg}$',
        explanationMd:
          'Cặp pin ứng với $E^\\circ_{\\text{pin}} = 3{,}21\\text{ V}$ là **pin $\\text{Mg}-\\text{Hg}$** (Anode: $\\text{Mg}$, Cathode: $\\text{Hg}$).',
      },
    ],
    fullSolutionMd: `### Lời giải hoàn chỉnh

**1. Công thức tính sức điện động chuẩn của pin điện hóa:**
$$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} \\quad \\left(E^\\circ_{\\text{cathode}} > E^\\circ_{\\text{anode}}\\right)$$

**2. Kiểm tra từ bảng thế điện cực chuẩn:**
Thấy cặp $\\text{Mg}^{2+}/\\text{Mg}$ có $E^\\circ = -2{,}356\\text{ V}$ và cặp $\\text{Hg}^{2+}/\\text{Hg}$ có $E^\\circ = +0{,}854\\text{ V}$:
$$E^\\circ_{\\text{pin}}(\\text{Mg}-\\text{Hg}) = E^\\circ_{\\text{Hg}^{2+}/\\text{Hg}} - E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = 0{,}854 - (-2{,}356) = 3{,}210\\text{ V} = 3{,}21\\text{ V}$$

**3. Kết luận:**
Cặp pin ứng với giá trị $3{,}21\\text{ V}$ là **pin điện hóa $\\text{Mg}-\\text{Hg}$**, trong đó:
- **Anode (cực âm):** $\\text{Mg}^{2+}/\\text{Mg}$ ($\\text{Mg} \\to \\text{Mg}^{2+} + 2e$).
- **Cathode (cực dương):** $\\text{Hg}^{2+}/\\text{Hg}$ ($\\text{Hg}^{2+} + 2e \\to \\text{Hg}$).

### Lỗi thường gặp cần tránh
- Quên đổi dấu khi trừ số âm: $0{,}854 - (-2{,}356) = 0{,}854 + 2{,}356 = 3{,}21\\text{ V}$.`,
  },
];
