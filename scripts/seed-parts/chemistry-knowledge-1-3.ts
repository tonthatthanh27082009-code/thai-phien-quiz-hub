export interface SeedKnowledgeChapter {
  id: string;
  subject: 'hoa-hoc-12';
  title: string;
  description: string;
  sortOrder: number;
}

export interface SeedKnowledgeLesson {
  id: string;
  subject: 'hoa-hoc-12';
  chapterId: string;
  lessonKey: string;
  title: string;
  summary: string;
  importance: 'trong_tam' | 'kien_thuc_nen' | 'mo_rong';
  sourceNote: string;
  sortOrder: number;
  status: 'published';
  changeNote: string;
  contentMd: string;
}

export const CHEMISTRY_CHAPTERS: SeedKnowledgeChapter[] = [
  {
    id: 'ch-hoa-1',
    subject: 'hoa-hoc-12',
    title: 'Chương 1: Ester – Lipid',
    description:
      'Cấu tạo, danh pháp, tính chất hóa học của ester – chất béo; phản ứng xà phòng hóa, hydrogen hóa chất béo; phân biệt xà phòng và chất giặt rửa tổng hợp.',
    sortOrder: 10,
  },
  {
    id: 'ch-hoa-2',
    subject: 'hoa-hoc-12',
    title: 'Chương 2: Carbohydrate',
    description:
      'Monosaccharide (glucose, fructose), disaccharide (saccharose, maltose) và polysaccharide (tinh bột, cellulose): công thức vòng, tính chất đặc trưng và bài toán thủy phân/ester hóa.',
    sortOrder: 20,
  },
  {
    id: 'ch-hoa-3',
    subject: 'hoa-hoc-12',
    title: 'Chương 3: Hợp chất chứa nitrogen',
    description:
      'Amine (bậc amine, tính base, phản ứng HNO2/diazo hóa), Amino acid – Peptide (lưỡng tính, điện di, phản ứng biuret) và Protein – Enzyme (đông tụ, thủy phân, xúc tác sinh học).',
    sortOrder: 30,
  },
  {
    id: 'ch-hoa-4',
    subject: 'hoa-hoc-12',
    title: 'Chương 4: Polymer',
    description:
      'Phân loại polymer, phản ứng trùng hợp – trùng ngưng, bài toán hệ số polymer hóa; vật liệu chất dẻo (kí hiệu nhựa tái chế 1–6), tơ, cao su lưu hóa và vật liệu composite.',
    sortOrder: 40,
  },
  {
    id: 'ch-hoa-5',
    subject: 'hoa-hoc-12',
    title: 'Chương 5: Pin điện và điện phân',
    description:
      'Thế điện cực chuẩn, quy tắc alpha, pin Galvani và sức điện động chuẩn; nguyên tắc điện phân nóng chảy, điện phân dung dịch, mạ điện, tinh luyện đồng và định luật Faraday.',
    sortOrder: 50,
  },
];

export const CHEMISTRY_LESSONS_1_3: SeedKnowledgeLesson[] = [
  {
    id: 'hoa12-bai-1',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-1',
    lessonKey: 'hoa-bai-1',
    title: 'Bài 1: Ester – Lipid',
    summary:
      'Khái niệm, danh pháp, tính chất vật lí – hóa học của ester và chất béo (triglyceride); phản ứng thủy phân trong acid/kiềm, hydrogen hóa và bài toán tính khối lượng ester/muối.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 10,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm & Khái niệm

### 1. Ester
- **Khái niệm:** Khi thay thế nhóm $-\\text{OH}$ ở nhóm carboxyl của carboxylic acid bằng nhóm $-\\text{OR}'$ thì được **ester**.
- **Công thức chung:**
  - Ester đơn chức: $\\text{RCOOR}'$ ($\\text{R}$ là gốc hydrocarbon hoặc $\\text{H}$; $\\text{R}'$ là gốc hydrocarbon).
  - Ester no, đơn chức, mạch hở: $\\text{C}_n\\text{H}_{2n}\\text{O}_2$ ($n \\ge 2$).
- **Danh pháp:** **Tên gốc hydrocarbon ($\\text{R}'$) + tên gốc carboxylic acid (đổi đuôi *-ic* thành *-ate*)**.
  - Ví dụ: $\\text{CH}_3\\text{COOC}_2\\text{H}_5$ (*ethyl acetate*), $\\text{HCOOCH}_3$ (*methyl formate*), $\\text{CH}_3\\text{COOCH}_2\\text{C}_6\\text{H}_5$ (*benzyl acetate*), $\\text{CH}_3\\text{COOC}_6\\text{H}_5$ (*phenyl acetate*).
- **Tính chất vật lí:** Không tạo được liên kết hydrogen giữa các phân tử ester nên có **nhiệt độ sôi thấp hơn** nhiều so với acid và alcohol có cùng phân tử khối; ít tan trong nước, nhẹ hơn nước và nhiều ester có mùi thơm đặc trưng (isoamyl acetate có mùi chuối chín).

### 2. Lipid và Chất béo (Triglyceride)
- **Lipid** là các hợp chất hữu cơ có trong tế bào sống, không tan trong nước nhưng tan trong dung môi hữu cơ không phân cực.
- **Chất béo** là triester của glycerol với các **acid béo** (acid đơn chức, mạch dài không phân nhánh, thường có số nguyên tử C chẵn từ $12$ đến $24$).

| Tên acid béo | Công thức acid béo | Tên triglyceride tương ứng | Công thức chất béo ($M$) | Trạng thái |
|---|---|---|---|---|
| Palmitic acid (no) | $\\text{C}_{15}\\text{H}_{31}\\text{COOH}$ | Tripalmitin | $(\\text{C}_{15}\\text{H}_{31}\\text{COO})_3\\text{C}_3\\text{H}_5$ ($806$) | Rắn (mỡ) |
| Stearic acid (no) | $\\text{C}_{17}\\text{H}_{35}\\text{COOH}$ | Tristearin | $(\\text{C}_{17}\\text{H}_{35}\\text{COO})_3\\text{C}_3\\text{H}_5$ ($890$) | Rắn (mỡ) |
| Oleic acid ($1$ nối đôi C=C) | $\\text{C}_{17}\\text{H}_{33}\\text{COOH}$ | Triolein | $(\\text{C}_{17}\\text{H}_{33}\\text{COO})_3\\text{C}_3\\text{H}_5$ ($884$) | Lỏng (dầu) |
| Linoleic acid ($2$ nối đôi C=C) | $\\text{C}_{17}\\text{H}_{31}\\text{COOH}$ | Trilinolein | $(\\text{C}_{17}\\text{H}_{31}\\text{COO})_3\\text{C}_3\\text{H}_5$ ($878$) | Lỏng (dầu) |

---

## B. Tính chất hóa học & Phương trình quan trọng

1. **Phản ứng thủy phân trong môi trường acid (thuận nghịch):**
$$\\text{RCOOR}' + \\text{H}_2\\text{O} \\overset{\\text{H}^+,\\ t^\\circ}{\\rightleftharpoons} \\text{RCOOH} + \\text{R}'\\text{OH}$$

2. **Phản ứng thủy phân trong môi trường kiềm (xà phòng hóa – một chiều):**
$$\\text{RCOOR}' + \\text{NaOH} \\xrightarrow{t^\\circ} \\text{RCOONa} + \\text{R}'\\text{OH}$$
$$(\\text{RCOO})_3\\text{C}_3\\text{H}_5 + 3\\text{NaOH} \\xrightarrow{t^\\circ} 3\\text{RCOONa} + \\text{C}_3\\text{H}_5(\\text{OH})_3$$

3. **Phản ứng điều chế ester (phản ứng ester hóa – thuận nghịch):**
$$\\text{RCOOH} + \\text{R}'\\text{OH} \\overset{\\text{H}_2\\text{SO}_4\\text{ đặc},\\ t^\\circ}{\\rightleftharpoons} \\text{RCOOR}' + \\text{H}_2\\text{O}$$

4. **Phản ứng ở gốc hydrocarbon không no của chất béo (hydrogen hóa):**
$$(\\text{C}_{17}\\text{H}_{33}\\text{COO})_3\\text{C}_3\\text{H}_5 + 3\\text{H}_2 \\xrightarrow{\\text{Ni},\\ t^\\circ,\\ p} (\\text{C}_{17}\\text{H}_{35}\\text{COO})_3\\text{C}_3\\text{H}_5$$
*(Ứng dụng chuyển dầu thực vật lỏng thành bơ nhân tạo – margarine dạng rắn.)*

---

## C. Công thức cần nhớ & Các dạng bài tập

- **Bảo toàn khối lượng khi xà phòng hóa chất béo:**
  $$m_{\\text{chất béo}} + m_{\\text{NaOH}} = m_{\\text{muối}} + m_{\\text{glycerol}}$$
  với $n_{\\text{NaOH}} = 3n_{\\text{chất béo}}$ và $n_{\\text{glycerol}} = n_{\\text{chất béo}}$ ($M_{\\text{C}_3\\text{H}_5(\\text{OH})_3} = 92$).
- **Nhận diện ester thủy phân tạo alcohol vs tạo phenol / aldehyde:**
  - Ester dạng $\\text{RCOO}-\\text{CH}_2-\\text{C}_6\\text{H}_5$ (như benzyl acetate) có nhóm $-\\text{CH}_2-$ ngăn cách vòng benzene $\\Rightarrow$ thủy phân tạo **benzyl alcohol** ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$), tác dụng với $\\text{NaOH}$ tỉ lệ $1:1$.
  - Ester của phenol $\\text{RCOO}-\\text{C}_6\\text{H}_5$ (nhóm $-\\text{O}-$ gắn trực tiếp vòng benzene) $\\Rightarrow$ tác dụng với $\\text{NaOH}$ theo tỉ lệ **$1:2$**, tạo **2 muối + $\\text{H}_2\\text{O}$** (không tạo alcohol).
  - Ester có gốc vinyl $\\text{RCOO}-\\text{CH=CH}_2$ $\\Rightarrow$ thủy phân tạo **aldehyde** ($\\text{CH}_3\\text{CHO}$), không tạo alcohol.

---

## D. Những lỗi dễ nhầm & Ví dụ minh họa

> **Lỗi dễ nhầm 1:** Nhầm giữa **phenyl ester** ($\\text{RCOOC}_6\\text{H}_5$, tạo muối phenol + nước) với **benzyl ester** ($\\text{RCOOCH}_2\\text{C}_6\\text{H}_5$, tạo benzyl alcohol).

> **Lỗi dễ nhầm 2:** Quên rằng chất béo lỏng (dầu thực vật) chứa gốc acid béo **không no** (oleic, linoleic), còn chất béo rắn (mỡ động vật) chứa nhiều gốc acid béo **no** (palmitic, stearic).

**Ví dụ minh họa ngắn:** Xà phòng hóa hoàn toàn $8{,}8\\text{ g}$ ethyl acetate ($M = 88$) bằng $\\text{NaOH}$ dư:
- $n_{\\text{CH}_3\\text{COOC}_2\\text{H}_5} = 0{,}1\\text{ mol} \\Rightarrow n_{\\text{CH}_3\\text{COONa}} = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{muối}} = 0{,}1 \\times 82 = 8{,}2\\text{ g}$.`,
  },

  {
    id: 'hoa12-bai-2',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-1',
    lessonKey: 'hoa-bai-2',
    title: 'Bài 2: Xà phòng và chất giặt rửa',
    summary:
      'Cấu tạo hai phần ưa nước – kị nước, cơ chế giặt rửa, sản xuất xà phòng, ưu – nhược điểm của xà phòng và chất giặt rửa tổng hợp khi dùng với nước cứng.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 20,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm & Khái niệm

### 1. Xà phòng và Chất giặt rửa tổng hợp
- **Xà phòng** là hỗn hợp muối **sodium** hoặc **potassium** của các **acid béo** (như $\\text{C}_{15}\\text{H}_{31}\\text{COONa}$, $\\text{C}_{17}\\text{H}_{35}\\text{COONa}$, $\\text{C}_{17}\\text{H}_{33}\\text{COOK}$) và một số chất phụ gia.
- **Chất giặt rửa tổng hợp** là các chất được tổng hợp từ dầu mỏ có tác dụng giặt rửa tương tự xà phòng nhưng **không phải muối của acid béo** (thường là muối sodium alkylsulfate $\\text{R}-\\text{OSO}_3\\text{Na}$ hoặc sodium alkylbenzenesulfonate $\\text{R}-\\text{C}_6\\text{H}_4-\\text{SO}_3\\text{Na}$).
- **Chất giặt rửa tự nhiên:** Có trong quả bồ kết, quả bồ hòn (chứa hợp chất saponin có khả năng tạo bọt và tẩy rửa nhẹ).

### 2. Cấu tạo và Cơ chế giặt rửa
Phân tử xà phòng và chất giặt rửa đều gồm **2 phần đối lập**:
- **Đuôi kị nước (ưa dầu mỡ):** Gốc hydrocarbon mạch dài (không phân cực), có khả năng thâm nhập và hòa tan vào vết dầu mỡ bám trên vải.
- **Đầu ưa nước (phân cực):** Nhóm carboxylate ($-\\text{COO}^-$) ở xà phòng hoặc nhóm sulfate ($-\\text{OSO}_3^-$) / sulfonate ($-\\text{SO}_3^-$) ở chất giặt rửa tổng hợp, có xu hướng quay ra phía nước.
- **Cơ chế:** Khi giặt, đuôi kị nước bám chặt vào vết dầu mỡ còn đầu ưa nước kéo vết dầu mỡ tách khỏi bề mặt vải, phân tán vào nước thành các hạt **mixen (nhũ tương)** nhỏ rồi bị nước cuốn trôi.

---

## B. So sánh Xà phòng và Chất giặt rửa tổng hợp

| Tiêu chí | Xà phòng | Chất giặt rửa tổng hợp |
|---|---|---|
| **Thành phần chính** | Muối $\\text{Na}^+/\\text{K}^+$ của acid béo ($\\text{RCOONa}$) | Muối $\\text{Na}^+$ của alkylsulfate / alkylbenzenesulfonate |
| **Nguyên liệu sản xuất** | Dầu thực vật, mỡ động vật (hoặc oxi hóa alkane) | Dầu mỏ (nguồn hóa dầu) |
| **Trong nước cứng** (chứa $\\text{Ca}^{2+}, \\text{Mg}^{2+}$) | **Mất tác dụng giặt rửa** do tạo kết tủa muối $(\\text{RCOO})_2\\text{Ca}$, $(\\text{RCOO})_2\\text{Mg}$ bám lên vải | **Vẫn giặt rửa tốt** vì muối $\\text{Ca}^{2+}/\\text{Mg}^{2+}$ của chúng **tan trong nước** |
| **Thân thiện môi trường** | **Dễ bị phân hủy sinh học** hơn | Khó phân hủy sinh học hơn (gây ô nhiễm nếu có mạch nhánh) |

---

## C. Phương trình hóa học & Dạng bài tập thường gặp

1. **Phản ứng điều chế xà phòng (xà phòng hóa chất béo):**
$$(\\text{C}_{15}\\text{H}_{31}\\text{COO})_3\\text{C}_3\\text{H}_5 + 3\\text{NaOH} \\xrightarrow{t^\\circ} 3\\text{C}_{15}\\text{H}_{31}\\text{COONa} + \\text{C}_3\\text{H}_5(\\text{OH})_3$$

2. **Phản ứng làm mất tác dụng của xà phòng trong nước cứng:**
$$2\\text{C}_{17}\\text{H}_{35}\\text{COONa} + \\text{Ca}^{2+} \\to (\\text{C}_{17}\\text{H}_{35}\\text{COO})_2\\text{Ca}\\downarrow + 2\\text{Na}^+$$

3. **Dạng toán tính khối lượng xà phòng thành phẩm:**
- Bước 1: Tính $n_{\\text{chất béo}} \\Rightarrow n_{\\text{muối}} = 3n_{\\text{chất béo}} \\cdot H$.
- Bước 2: Tính $m_{\\text{muối nguyên chất}} = n_{\\text{muối}} \\cdot M_{\\text{muối}}$.
- Bước 3: Nếu xà phòng thương phẩm chỉ chứa $a\\%$ muối của acid béo (phần còn lại là phụ gia, hương liệu) thì:
$$m_{\\text{xà phòng thành phẩm}} = \\dfrac{m_{\\text{muối nguyên chất}}}{a\\%}$$

---

## D. Những lỗi dễ nhầm & Ví dụ minh họa

> **Lỗi dễ nhầm:** Nhầm giữa **phần ưa nước** (đầu ion $-\\text{COO}^-$) và **phần kị nước** (đuôi hydrocarbon mạch dài). Mẹo nhớ: *"Đầu ion thích nước – Đuôi C thích dầu"*.

> **Lỗi thí nghiệm:** Trong thí nghiệm điều chế xà phòng, thêm dung dịch **$\\text{NaCl}$ bão hòa** vào hỗn hợp sau phản ứng để **tách xà phòng nổi lên trên** (vì xà phòng ít tan trong nước muối bão hòa và nhẹ hơn).

**Ví dụ minh họa ngắn:** Để sản xuất $100\\text{ kg}$ bánh xà phòng chứa $72\\%$ sodium stearate ($M = 306$) từ tristearin ($M = 890$, $H = 100\\%$):
- $m_{\\text{C}_{17}\\text{H}_{35}\\text{COONa}} = 72\\text{ kg} \\Rightarrow n_{\\text{muối}} = \\dfrac{72}{306}\\text{ kmol} \\Rightarrow n_{\\text{tristearin}} = \\dfrac{24}{306}\\text{ kmol} \\Rightarrow m_{\\text{tristearin}} = \\dfrac{24}{306} \\times 890 \\approx 69{,}8\\text{ kg}$.`,
  },

  {
    id: 'hoa12-bai-4',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-2',
    lessonKey: 'hoa-bai-4',
    title: 'Bài 4: Giới thiệu về carbohydrate. Glucose và fructose',
    summary:
      'Phân loại carbohydrate; cấu tạo mạch hở – mạch vòng Haworth của glucose và fructose; phản ứng với Cu(OH)2, thuốc thử Tollens, nước bromine và phản ứng lên men.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 10,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm & Phân loại Carbohydrate

- **Carbohydrate** là hợp chất hữu cơ tạp chức thường có công thức chung $\\text{C}_n(\\text{H}_2\\text{O})_m$, chia làm **3 nhóm**:
  1. **Monosaccharide** (không bị thủy phân): **Glucose**, **Fructose** ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, $M = 180$).
  2. **Disaccharide** (thủy phân tạo 2 phân tử monosaccharide): **Saccharose**, **Maltose** ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$, $M = 342$).
  3. **Polysaccharide** (thủy phân tạo nhiều monosaccharide): **Tinh bột**, **Cellulose** ($(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n$, mắt xích $M = 162$).

### Cấu tạo của Glucose và Fructose
- **Glucose** ($\\text{CH}_2\\text{OH}[\\text{CHOH}]_4\\text{CHO}$): Là polyhydroxy aldehyde (1 nhóm $-\\text{CHO}$ và 5 nhóm $-\\text{OH}$). Trong dung dịch tồn tại chủ yếu ở dạng **vòng 6 cạnh** ($\\alpha$-glucose và $\\beta$-glucose, có nhóm **$-\\text{OH}$ hemiacetal** ở $\\text{C}_1$).
- **Fructose** ($\\text{CH}_2\\text{OH}[\\text{CHOH}]_3\\text{COCH}_2\\text{OH}$): Là polyhydroxy ketone (1 nhóm $>\\text{C=O}$ ở $\\text{C}_2$ và 5 nhóm $-\\text{OH}$). Trong dung dịch tồn tại chủ yếu ở dạng **vòng 5 cạnh** ($\\alpha$-fructose và $\\beta$-fructose, có nhóm **$-\\text{OH}$ hemiketal** ở $\\text{C}_2$).
- **Quy tắc nhìn nhanh công thức vòng Haworth:**
  - Vòng **6 cạnh** (pyranose): $\\alpha$-glucose có $-\\text{OH}$ ở $\\text{C}_1$ quay **xuống** (*trans* với $-\\text{CH}_2\\text{OH}$ ở $\\text{C}_5$); $\\beta$-glucose có $-\\text{OH}$ ở $\\text{C}_1$ quay **lên** (*cis* với $-\\text{CH}_2\\text{OH}$).
  - Vòng **5 cạnh** (furanose): $\\alpha$-fructose và $\\beta$-fructose có 2 nhánh $-\\text{CH}_2\\text{OH}$ ở $\\text{C}_2$ và $\\text{C}_5$.

---

## B. Tính chất hóa học & Phương trình quan trọng

| Phản ứng / Thuốc thử | Glucose | Fructose | Ghi chú quan trọng |
|---|---|---|---|
| **$\\text{Cu(OH)}_2$ ở nhiệt độ thường** | Dung dịch **xanh lam** | Dung dịch **xanh lam** | Tính chất polyalcohol (nhiều nhóm $-\\text{OH}$ kề nhau) |
| **$\\text{Cu(OH)}_2 / \\text{OH}^-$, đun nóng** | Kết tủa **đỏ gạch** $\\text{Cu}_2\\text{O}$ | Kết tủa **đỏ gạch** $\\text{Cu}_2\\text{O}$ | Trong môi trường kiềm, fructose chuyển hóa thuận nghịch thành glucose |
| **Thuốc thử Tollens** ($[\\text{Ag(NH}_3)_2]\\text{OH}$, $t^\\circ$) | Tạo **gương bạc** ($2\\text{ Ag}$) | Tạo **gương bạc** ($2\\text{ Ag}$) | $n_{\\text{Ag}} = 2n_{\\text{glucose/fructose}}$ |
| **Nước bromine ($\\text{Br}_2$)** | **Làm mất màu** nước $\\text{Br}_2$ | **KHÔNG làm mất màu** | **Thuốc thử nhận biết phân biệt glucose và fructose!** |
| **$\\text{CH}_3\\text{OH}$ / $\\text{HCl}$ khan** | Tạo methyl glucoside | — | Chứng minh nhóm $-\\text{OH}$ hemiacetal ở $\\text{C}_1$ |

**Các phương trình tiêu biểu:**
- Oxi hóa glucose bằng thuốc thử Tollens:
$$\\text{CH}_2\\text{OH}[\\text{CHOH}]_4\\text{CHO} + 2[\\text{Ag(NH}_3)_2]\\text{OH} \\xrightarrow{t^\\circ} \\text{CH}_2\\text{OH}[\\text{CHOH}]_4\\text{COONH}_4 + 2\\text{Ag}\\downarrow + 3\\text{NH}_3 + \\text{H}_2\\text{O}$$
- Oxi hóa glucose bằng nước bromine (tạo gluconic acid):
$$\\text{CH}_2\\text{OH}[\\text{CHOH}]_4\\text{CHO} + \\text{Br}_2 + \\text{H}_2\\text{O} \\to \\text{CH}_2\\text{OH}[\\text{CHOH}]_4\\text{COOH} + 2\\text{HBr}$$
- Lên men rượu glucose:
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2$$
- Lên men lactic glucose:
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{CH}_3\\text{CH(OH)COOH}$$

---

## C. Công thức bài toán & Những lỗi dễ nhầm

- **Bài toán tráng bạc:** $1\\text{ mol glucose (hoặc fructose)} \\to 2\\text{ mol Ag}$ ($M_{\\text{Ag}} = 108$).
- **Bài toán lên men rượu:** $1\\text{ mol glucose} \\to 2\\text{ mol C}_2\\text{H}_5\\text{OH} + 2\\text{ mol CO}_2$; nếu dẫn $\\text{CO}_2$ vào $\\text{Ca(OH)}_2$ dư thì $n_{\\text{CaCO}_3} = n_{\\text{CO}_2}$.

> **Lỗi dễ nhầm 1:** Nghĩ rằng fructose có nhóm $-\\text{CHO}$ nên mới tráng bạc — **SAI**! Fructose là ketone, chỉ vì trong môi trường **kiềm** ($\\text{OH}^-$) nó chuyển hóa thuận nghịch thành glucose nên mới phản ứng với Tollens và $\\text{Cu(OH)}_2 / \\text{OH}^-$ đun nóng. Trong môi trường trung tính/acid yếu của **nước bromine**, fructose **không** chuyển hóa nên **không làm mất màu nước $\\text{Br}_2$**.

> **Lỗi dễ nhầm 2:** Trong phản ứng tráng bạc, glucose đóng vai trò **chất khử** (bị oxi hóa thành ammonium gluconate), không phải chất oxi hóa.

**Ví dụ minh họa ngắn:** Tráng bạc hoàn toàn $9\\text{ g}$ glucose ($0{,}05\\text{ mol}$) với hiệu suất $80\\%$:
- $n_{\\text{Ag}} = 2 \\times 0{,}05 \\times 0{,}8 = 0{,}08\\text{ mol} \\Rightarrow m_{\\text{Ag}} = 0{,}08 \\times 108 = 8{,}64\\text{ g}$.`,
  },

  {
    id: 'hoa12-bai-5',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-2',
    lessonKey: 'hoa-bai-5',
    title: 'Bài 5: Saccharose và maltose',
    summary:
      'Cấu tạo liên kết glycoside của saccharose và maltose; lí do saccharose không có phản ứng tráng bạc còn maltose thì có; phản ứng thủy phân và nhận biết.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 20,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm & Cấu tạo phân tử

Cả **saccharose** (đường mía) và **maltose** (đường mạch nha) đều là **disaccharide** có cùng công thức phân tử **$\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$** ($M = 342$), là đồng phân của nhau nhưng khác cấu tạo liên kết glycoside:

| Đặc điểm | Saccharose | Maltose |
|---|---|---|
| **Đơn vị cấu tạo** | $1$ gốc $\\alpha$-glucose + $1$ gốc $\\beta$-fructose | $2$ gốc $\\alpha$-glucose |
| **Liên kết glycoside** | Liên kết $\\alpha\\text{-1,2-glycoside}$ (giữa $\\text{C}_1$ của glucose và $\\text{C}_2$ của fructose) | Liên kết $\\alpha\\text{-1,4-glycoside}$ (giữa $\\text{C}_1$ của gốc 1 và $\\text{C}_4$ của gốc 2) |
| **Nhóm $-\\text{OH}$ hemiacetal tự do** | **KHÔNG còn** $\\Rightarrow$ **KHÔNG mở vòng** thành dạng aldehyde | **VẪN CÒN** 1 nhóm $-\\text{OH}$ hemiacetal ở $\\text{C}_1$ $\\Rightarrow$ **MỞ VÒNG được** |
| **$\\text{Cu(OH)}_2$ ở nhiệt độ thường** | Tạo dung dịch **xanh lam** | Tạo dung dịch **xanh lam** |
| **Thuốc thử Tollens / nước $\\text{Br}_2$** | **KHÔNG phản ứng** | **CÓ phản ứng** (tạo kết tủa Ag / làm mất màu nước $\\text{Br}_2$) |
| **Sản phẩm thủy phân** | $1\\text{ glucose} + 1\\text{ fructose}$ | $2\\text{ glucose}$ |

---

## B. Phương trình hóa học quan trọng

1. **Phản ứng hòa tan $\\text{Cu(OH)}_2$ ở nhiệt độ thường (tính chất polyalcohol):**
$$2\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{Cu(OH)}_2 \\to (\\text{C}_{12}\\text{H}_{21}\\text{O}_{11})_2\\text{Cu} + 2\\text{H}_2\\text{O}$$
*(Dung dịch có màu xanh lam đặc trưng.)*

2. **Phản ứng thủy phân (xúc tác acid $\\text{H}^+$ đun nóng hoặc enzyme):**
- Thủy phân saccharose:
$$\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+,\\ t^\\circ\\text{ hoặc enzyme}} \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (glucose)} + \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (fructose)}$$
- Thủy phân maltose:
$$\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+,\\ t^\\circ\\text{ hoặc enzyme}} 2\\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (glucose)}$$

---

## C. Dạng bài tập & Những lỗi dễ nhầm

- **Bài toán thủy phân saccharose rồi tráng bạc:**
  - Bản thân saccharose **không** tráng bạc, nhưng sau khi thủy phân hoàn toàn $1\\text{ mol}$ saccharose tạo ra $1\\text{ mol glucose} + 1\\text{ mol fructose}$ $\\Rightarrow$ cả hai sản phẩm đều tráng bạc $\\Rightarrow$ tổng thu được **$4\\text{ mol Ag}$**!
  - Nếu thủy phân đạt hiệu suất $H$: $n_{\\text{Ag}} = 4 \\cdot n_{\\text{saccharose}} \\cdot H$.

> **Lỗi dễ nhầm 1:** Cho rằng cả saccharose và maltose đều không tráng bạc — **SAI**! **Maltose có tráng bạc** và làm mất màu nước $\\text{Br}_2$ vì còn nhóm $-\\text{OH}$ hemiacetal có thể mở vòng tạo nhóm $-\\text{CHO}$.

> **Lỗi dễ nhầm 2:** Trong công nghiệp sản xuất gương soi và ruột phích, người ta thường dùng **glucose** (hoặc thủy phân saccharose), **không** dùng trực tiếp saccharose chưa thủy phân.

**Ví dụ minh họa ngắn:** Thủy phân hoàn toàn $34{,}2\\text{ g}$ saccharose ($0{,}1\\text{ mol}$) trong môi trường acid, trung hòa acid dư rồi cho toàn bộ sản phẩm phản ứng với lượng dư thuốc thử Tollens:
- Thu được $0{,}1\\text{ mol glucose} + 0{,}1\\text{ mol fructose} \\Rightarrow n_{\\text{Ag}} = 2 \\times (0{,}1 + 0{,}1) = 0{,}4\\text{ mol} \\Rightarrow m_{\\text{Ag}} = 43{,}2\\text{ g}$.`,
  },

  {
    id: 'hoa12-bai-6',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-2',
    lessonKey: 'hoa-bai-6',
    title: 'Bài 6: Tinh bột và cellulose',
    summary:
      'Cấu trúc amylose – amylopectin của tinh bột và mạch thẳng của cellulose; phản ứng màu với iodine, thủy phân, điều chế cellulose trinitrate / triacetate và bài toán khối lượng.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 30,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm & So sánh Tinh bột – Cellulose

Cả tinh bột và cellulose đều là **polysaccharide** có công thức chung **$(\text{C}_6\text{H}_{10}\text{O}_5)_n$** (1 mắt xích $M = 162$), nhưng **KHÔNG phải là đồng phân của nhau** vì hệ số polymer hóa $n$ khác nhau (ở cellulose $n$ lớn hơn rất nhiều).

| Tiêu chí | Tinh bột | Cellulose |
|---|---|---|
| **Đơn vị cấu tạo** | Các mắt xích **$\\alpha$-glucose** | Các mắt xích **$\\beta$-glucose** |
| **Cấu trúc mạch** | Gồm **amylose** (không phân nhánh, xoắn lò xo, liên kết $\\alpha\\text{-1,4}$) và **amylopectin** (phân nhánh, liên kết $\\alpha\\text{-1,4}$ và $\\alpha\\text{-1,6}$) | Mạch **không phân nhánh**, duỗi dài (liên kết $\\beta\\text{-1,4-glycoside}$), xếp song song thành sợi bền |
| **Tính tan** | Không tan trong nước lạnh; trong nước nóng trương phồng tạo **hồ tinh bột** | Không tan trong nước và dung môi hữu cơ; **tan trong nước Schweizer** ($[\\text{Cu(NH}_3)_4](\\text{OH})_2$) |
| **Với dung dịch $\\text{I}_2$** | Hồ tinh bột + $\\text{I}_2$ $\\to$ màu **xanh tím** (đun nóng mất màu, để nguội hiện lại) | Không có phản ứng màu xanh tím |
| **Số nhóm $-\\text{OH}$ tự do / mắt xích** | $3$ nhóm $-\\text{OH}$ | $3$ nhóm $-\\text{OH}$: $[\\text{C}_6\\text{H}_7\\text{O}_2(\\text{OH})_3]_n$ |

---

## B. Tính chất hóa học & Phương trình quan trọng

1. **Phản ứng thủy phân hoàn toàn (tạo glucose):**
$$(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n + n\\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+,\\ t^\\circ\\text{ hoặc enzyme}} n\\text{C}_6\\text{H}_{12}\\text{O}_6$$
*(Chú ý: Thủy phân tinh bột nhờ enzyme amylase trong nước bọt trước hết tạo dextrin và maltose, sau đó tạo glucose.)*

2. **Phản ứng của cellulose với $\\text{HNO}_3$ đặc (xúc tác $\\text{H}_2\\text{SO}_4$ đặc, $t^\\circ$):**
$$[\\text{C}_6\\text{H}_7\\text{O}_2(\\text{OH})_3]_n + 3n\\text{HNO}_3 \\xrightarrow{\\text{H}_2\\text{SO}_4\\text{ đặc},\\ t^\\circ} [\\text{C}_6\\text{H}_7\\text{O}_2(\\text{ONO}_2)_3]_n + 3n\\text{H}_2\\text{O}$$
- Sản phẩm là **cellulose trinitrate** ($M_{\\text{mắt xích}} = 297$), dễ cháy nổ mạnh, dùng làm **thuốc súng không khói**.

3. **Phản ứng tạo cellulose triacetate (với acetic anhydride $(\\text{CH}_3\\text{CO})_2\\text{O}$):**
- Công thức mắt xích: $\\text{C}_6\\text{H}_7\\text{O}_2(\\text{OCOCH}_3)_3$ ($M_{\\text{mắt xích}} = 288$).

---

## C. Công thức bài toán thường gặp

- **Tính hệ số polymer hóa $n$ của cellulose / dẫn xuất:**
  - Cellulose: $n = \\dfrac{M_{\\text{đoạn mạch}}}{162}$.
  - Cellulose triacetate: $n = \\dfrac{M_{\\text{đoạn mạch}}}{288}$.
  - Cellulose trinitrate: $n = \\dfrac{M_{\\text{đoạn mạch}}}{297}$.
- **Sơ đồ sản xuất ethanol từ tinh bột (hoặc cellulose):**
$$(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n \\xrightarrow{+\\text{H}_2\\text{O}} n\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2n\\text{C}_2\\text{H}_5\\text{OH} + 2n\\text{CO}_2$$
  Theo 1 mắt xích: $162\\text{ g tinh bột} \\to 2 \\times 46 = 92\\text{ g C}_2\\text{H}_5\\text{OH}$.

---

## D. Những lỗi dễ nhầm & Ví dụ minh họa

> **Lỗi dễ nhầm 1:** Nhầm tinh bột và cellulose là đồng phân của nhau — **SAI**, chúng không có cùng giá trị $n$ nên không phải đồng phân.

> **Lỗi dễ nhầm 2:** Trong cơ thể người **không có enzyme cellulase** để thủy phân cellulose thành glucose (nhưng chất xơ từ cellulose vẫn rất cần để hỗ trợ tiêu hóa).

**Ví dụ minh họa ngắn:** Một đoạn mạch cellulose triacetate có phân tử khối $34\\,560\\text{ amu}$:
- $M_{\\text{mắt xích}} = 288 \\Rightarrow n = \\dfrac{34\\,560}{288} = 120$ mắt xích.`,
  },

  {
    id: 'hoa12-bai-8',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-3',
    lessonKey: 'hoa-bai-8',
    title: 'Bài 8: Amine',
    summary:
      'Khái niệm, bậc amine, danh pháp; tính chất vật lí; tính base (so sánh lực base), phản ứng với acid, muối kim loại, HNO2 (tạo muối diazonium), nước bromine và bài toán amine + HCl.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 10,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm & Phân loại

- **Khái niệm:** Khi thay thế $1$, $2$ hoặc $3$ nguyên tử $\\text{H}$ trong phân tử $\\text{NH}_3$ bằng gốc hydrocarbon ta được **amine**.
- **Bậc của amine** = **số nguyên tử $\\text{H}$ trong $\\text{NH}_3$ đã bị thay thế** (hay số gốc hydrocarbon gắn trực tiếp vào nguyên tử $\\text{N}$):
  - Bậc 1: $\\text{R}-\\text{NH}_2$ (ví dụ: $\\text{CH}_3\\text{NH}_2$, $\\text{C}_6\\text{H}_5\\text{NH}_2$).
  - Bậc 2: $\\text{R}-\\text{NH}-\\text{R}'$ (ví dụ: $\\text{CH}_3\\text{NHCH}_3$, $\\text{C}_6\\text{H}_5\\text{NHCH}_3$).
  - Bậc 3: $\\text{R}-\\text{N}(\\text{R}')\\text{R}''$ (ví dụ: $(\\text{CH}_3)_3\\text{N}$).
- **Công thức amine no, đơn chức, mạch hở:** $\\text{C}_n\\text{H}_{2n+3}\\text{N}$ ($n \\ge 1$, $M = 14n + 17$).
- **Phân loại theo gốc:** **Alkylamine** (nhóm $-\\text{NH}_2$ gắn vào C no) và **Arylamine** (nguyên tử $\\text{N}$ gắn trực tiếp vào vòng benzene, như aniline $\\text{C}_6\\text{H}_5\\text{NH}_2$, $p$-toluidine $p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{NH}_2$).
- **Tính chất vật lí:**
  - Bốn amine nhỏ nhất ($\\text{CH}_3\\text{NH}_2$, $\\text{C}_2\\text{H}_5\\text{NH}_2$, $(\\text{CH}_3)_2\\text{NH}$, $(\\text{CH}_3)_3\\text{N}$) là **chất khí** ở điều kiện thường, mùi khai khó chịu, tan rất tốt trong nước.
  - **Aniline** ($\\text{C}_6\\text{H}_5\\text{NH}_2$) là chất lỏng không màu (để lâu hóa nâu do bị oxi hóa), rất ít tan trong nước, độc.

---

## B. Tính chất hóa học & Phương trình quan trọng

### 1. Tính base của amine
- Do cặp electron chưa liên kết trên nguyên tử $\\text{N}$, amine có tính base (nhận proton $\\text{H}^+$):
  - **Alkylamine** (như methylamine, ethylamine, dimethylamine): có tính base mạnh hơn $\\text{NH}_3$, làm **quỳ tím chuyển xanh**, phenolphthalein chuyển hồng.
  - **Aniline** ($\\text{C}_6\\text{H}_5\\text{NH}_2$): tính base **rất yếu** (yếu hơn $\\text{NH}_3$), **KHÔNG làm đổi màu quỳ tím** hay phenolphthalein.
- **Tác dụng với acid ($\\text{HCl}$, $\\text{H}_2\\text{SO}_4$):**
$$\\text{RNH}_2 + \\text{HCl} \\to \\text{RNH}_3\\text{Cl}$$
$$\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{HCl} \\to \\text{C}_6\\text{H}_5\\text{NH}_3\\text{Cl}\\text{ (tan tốt trong nước)}$$
  *(Ứng dụng: Dùng dung dịch $\\text{HCl}$ để rửa ống nghiệm dính aniline, khử mùi tanh của cá do trimethylamine bằng giấm ăn hoặc chanh.)*
- **Tác dụng với dung dịch muối của kim loại:** Alkylamine tạo kết tủa hydroxide ($\\text{Fe(OH)}_3$ nâu đỏ, $\\text{Cu(OH)}_2$ xanh lam; với $\\text{CH}_3\\text{NH}_2$ dư thì $\\text{Cu(OH)}_2$ tan tạo phức xanh lam thẫm $[\\text{Cu(CH}_3\\text{NH}_2)_4](\\text{OH})_2$).

### 2. Phản ứng với nitrous acid ($\\text{HNO}_2$ hay $\\text{NaNO}_2 + \\text{HCl}$)
- **Alkylamine bậc 1:** Tạo alcohol và giải phóng khí $\\text{N}_2$:
$$\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{HONO} \\to \\text{C}_2\\text{H}_5\\text{OH} + \\text{N}_2\\uparrow + \\text{H}_2\\text{O}$$
- **Arylamine bậc 1 ở $0 - 5^\\circ\\text{C}$:** Tạo **muối diazonium** (rất quan trọng trong tổng hợp phẩm nhuộm azo):
$$\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{0 - 5^\\circ\\text{C}} [\\text{C}_6\\text{H}_5\\text{N}_2]^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}$$

### 3. Phản ứng thế ở vòng thơm của aniline (với nước bromine)
- Do nhóm $-\\text{NH}_2$ đẩy electron mạnh vào vòng benzene, aniline phản ứng ngay với nước $\\text{Br}_2$ ở nhiệt độ thường tạo **kết tủa trắng 2,4,6-tribromoaniline**:
$$\\text{C}_6\\text{H}_5\\text{NH}_2 + 3\\text{Br}_2 \\to \\text{C}_6\\text{H}_2\\text{Br}_3\\text{NH}_2\\downarrow\\text{ (trắng)} + 3\\text{HBr}$$

### 4. Điều chế aniline từ benzene
$$\\text{C}_6\\text{H}_6 \\xrightarrow{\\text{HNO}_3/\\text{H}_2\\text{SO}_4\\text{ đặc}} \\text{C}_6\\text{H}_5\\text{NO}_2 \\xrightarrow{\\text{Fe}+\\text{HCl},\\ t^\\circ} \\text{C}_6\\text{H}_5\\text{NH}_2$$

---

## C. Công thức bài toán & Những lỗi dễ nhầm

- **Bảo toàn khối lượng cho phản ứng Amine đơn chức + $\\text{HCl}$:**
  $$m_{\\text{HCl}} = m_{\\text{muối}} - m_{\\text{amine}} \\Rightarrow n_{\\text{amine}} = n_{\\text{HCl}} = \\dfrac{m_{\\text{HCl}}}{36{,}5}$$
- **Tìm CTPT 2 amine no, đơn chức, mạch hở đồng đẳng kế tiếp:**
  $$\\overline{M} = \\dfrac{m_{\\text{amine}}}{n_{\\text{amine}}} = 14\\bar{n} + 17$$

> **Lỗi dễ nhầm 1:** Nhầm bậc amine với bậc alcohol! Ví dụ $(\\text{CH}_3)_3\\text{C}-\\text{NH}_2$ là **amine bậc 1** (vì nguyên tử $\\text{N}$ chỉ nối với 1 gốc hydrocarbon), KHÔNG phải bậc 3!

> **Lỗi dễ nhầm 2:** Nghĩ rằng aniline làm quỳ tím hóa xanh — **SAI**, aniline có tính base quá yếu nên **không làm đổi màu quỳ tím**.

**Ví dụ minh họa ngắn:** Cho $9{,}3\\text{ g}$ một amine đơn chức tác dụng vừa đủ với $100\\text{ mL}$ $\\text{HCl } 1\\text{ M}$:
- $n_{\\text{amine}} = n_{\\text{HCl}} = 0{,}1\\text{ mol} \\Rightarrow M = 93\\text{ g/mol} \\Rightarrow \\text{C}_6\\text{H}_5\\text{NH}_2$ (aniline).`,
  },

  {
    id: 'hoa12-bai-9',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-3',
    lessonKey: 'hoa-bai-9',
    title: 'Bài 9: Amino acid và peptide',
    summary:
      'Cấu tạo ion lưỡng cực, tên gọi 5 amino acid quen thuộc (Gly, Ala, Val, Lys, Glu), tính lưỡng tính, tính chất điện di theo pH; cấu tạo peptide, thủy phân và phản ứng màu biuret.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 20,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm: Amino acid

- **Khái niệm:** Hợp chất hữu cơ tạp chức chứa đồng thời nhóm **amino** ($-\\text{NH}_2$) và nhóm **carboxyl** ($-\\text{COOH}$).
- **Trạng thái & Cấu tạo ion lưỡng cực:** Ở điều kiện thường là **chất rắn kết tinh**, không màu, nhiệt độ nóng chảy cao, dễ tan trong nước vì tồn tại chủ yếu ở dạng **ion lưỡng cực** ($\\text{H}_3\\text{N}^+-\\text{R}-\\text{COO}^-$).

### Bảng 5 $\\alpha$-amino acid bắt buộc phải thuộc
| Kí hiệu | Tên thường | Công thức cấu tạo thu gọn | $M$ | Đổi màu quỳ tím |
|---|---|---|---|---|
| **Gly** | Glycine | $\\text{H}_2\\text{N}-\\text{CH}_2-\\text{COOH}$ | $75$ | Không đổi màu |
| **Ala** | Alanine | $\\text{CH}_3-\\text{CH}(\\text{NH}_2)-\\text{COOH}$ | $89$ | Không đổi màu |
| **Val** | Valine | $(\\text{CH}_3)_2\\text{CH}-\\text{CH}(\\text{NH}_2)-\\text{COOH}$ | $117$ | Không đổi màu |
| **Lys** | Lysine | $\\text{H}_2\\text{N}-[\\text{CH}_2]_4-\\text{CH}(\\text{NH}_2)-\\text{COOH}$ | $146$ | Hóa **xanh** ($2\\text{ NH}_2 > 1\\text{ COOH}$) |
| **Glu** | Glutamic acid | $\\text{HOOC}-[\\text{CH}_2]_2-\\text{CH}(\\text{NH}_2)-\\text{COOH}$ | $147$ | Hóa **đỏ** ($2\\text{ COOH} > 1\\text{ NH}_2$) |

### Tính chất hóa học và Tính chất điện di của Amino acid
1. **Tính lưỡng tính:** Tác dụng được với cả acid mạnh ($\\text{HCl}$) lẫn base mạnh ($\\text{NaOH}$):
$$\\text{H}_2\\text{N}-\\text{CH}_2-\\text{COOH} + \\text{HCl} \\to \\text{ClH}_3\\text{N}-\\text{CH}_2-\\text{COOH}$$
$$\\text{H}_2\\text{N}-\\text{CH}_2-\\text{COOH} + \\text{NaOH} \\to \\text{H}_2\\text{N}-\\text{CH}_2-\\text{COONa} + \\text{H}_2\\text{O}$$
2. **Phản ứng ester hóa** với alcohol (xúc tác khí $\\text{HCl}$ khan) và **phản ứng trùng ngưng** (như $\\varepsilon$-aminocaproic acid tạo tơ capron).
3. **Tính chất điện di trong điện trường theo $\\text{pH}$ (rất hay thi Đúng/Sai!):**
   - Trong môi trường **acid mạnh** ($\\text{pH} \\ll \\text{pI}$, ví dụ $\\text{pH} = 1$): amino acid tồn tại ở dạng **cation** ($+$) $\\Rightarrow$ di chuyển về **cực âm (cathode)**.
   - Trong môi trường **kiềm mạnh** ($\\text{pH} \\gg \\text{pI}$, ví dụ $\\text{pH} = 12$): amino acid tồn tại ở dạng **anion** ($-$) $\\Rightarrow$ di chuyển về **cực dương (anode)**.
   - Tại $\\text{pH} \\approx \\text{pI}$ (điểm đẳng điện, ví dụ $\\text{pH} = 6$ với Gly/Ala/Val): tồn tại dạng ion lưỡng cực trung hòa điện $\\Rightarrow$ hầu như **không di chuyển**; còn tại $\\text{pH} = 6$, **Glu** ($\\text{pI} \\approx 3{,}2$) mang điện **âm** (về cực dương) và **Lys** ($\\text{pI} \\approx 9{,}7$) mang điện **dương** (về cực âm)!

---

## B. Kiến thức trọng tâm: Peptide

- **Khái niệm:** Peptide là hợp chất hữu cơ được cấu tạo từ các đơn vị **$\\alpha$-amino acid** liên kết với nhau qua **liên kết peptide** ($-\\text{CO}-\\text{NH}-$).
  - Trong một $k$-peptide mạch hở có **$k$ gốc $\\alpha$-amino acid** và **$(k - 1)$ liên kết peptide**.
  - Đầu N (còn nhóm $-\\text{NH}_2$) viết bên trái; đầu C (còn nhóm $-\\text{COOH}$) viết bên phải. Ví dụ: $\\text{Gly-Ala} \\ne \\text{Ala-Gly}$.
- **Phản ứng thủy phân:**
  - Thủy phân hoàn toàn tạo hỗn hợp các $\\alpha$-amino acid tương ứng (trong môi trường acid/kiềm tạo muối tương ứng).
  - Thủy phân không hoàn toàn tạo các đoạn peptide ngắn hơn giữ nguyên thứ tự gốc.
- **Phản ứng màu biuret (với $\\text{Cu(OH)}_2$ trong môi trường kiềm):**
  - Các peptide có **từ 2 liên kết peptide trở lên** (tức là **tripeptide trở lên**, như $\\text{Gly-Ala-Val}$) phản ứng với $\\text{Cu(OH)}_2 / \\text{OH}^-$ tạo phức màu **tím đặc trưng**.
  - **Dipeptide** (chỉ có $1$ liên kết peptide, như $\\text{Gly-Ala}$) **KHÔNG** có phản ứng màu biuret!

---

## C. Công thức bài toán & Những lỗi dễ nhầm

- **Phân tử khối của $k$-peptide mạch hở:**
  $$M_{\\text{peptide}} = \\sum M_{\\text{amino acid}} - 18(k - 1)$$
- **Số mol $\\text{NaOH}$ (hoặc $\\text{HCl}$) phản ứng với $k$-peptide tạo từ các amino acid có $1\\text{ NH}_2,\\ 1\\text{ COOH}$:**
  $$n_{\\text{NaOH}} = k \\cdot n_{\\text{peptide}}$$

> **Lỗi dễ nhầm 1:** Nhầm số liên kết peptide trong tripeptide là $3$ — **SAI**, tripeptide có $3$ gốc amino acid nên chỉ có **$2$ liên kết peptide**.

> **Lỗi dễ nhầm 2:** Trong bài toán điện di ở $\\text{pH} = 6$, nhớ bảng quy chiếu nhanh: **Glu về cực dương ($+$)**, **Lys về cực âm ($-$)**, **Gly/Ala đứng yên**.

**Ví dụ minh họa ngắn:** Tính phân tử khối của tripeptide $\\text{Gly-Ala-Val}$:
- $M = 75 + 89 + 117 - 18 \\times 2 = 245\\text{ amu}$.`,
  },

  {
    id: 'hoa12-bai-10',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-3',
    lessonKey: 'hoa-bai-10',
    title: 'Bài 10: Protein và enzyme',
    summary:
      'Phân loại protein hình cầu – hình sợi; tính chất đông tụ (nhiệt, acid, base, muối kim loại nặng), thủy phân, màu biuret và phản ứng với HNO3 đặc; vai trò và tính đặc hiệu của enzyme.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 30,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm: Protein

- **Khái niệm:** Protein là hợp chất cao phân tử cấu tạo từ một hay nhiều chuỗi polypeptide (mỗi chuỗi gồm nhiều đơn vị $\\alpha$-amino acid nối với nhau bằng liên kết peptide).
- **Phân loại theo cấu trúc & độ tan:**
  - **Protein hình sợi** (keratin trong tóc/móng, collagen trong da/sụn, fibroin trong tơ tằm): **không tan** trong nước và các dung môi thông thường.
  - **Protein hình cầu** (albumin trong lòng trắng trứng, hemoglobin trong máu, insulin): **tan được trong nước** tạo dung dịch keo.

---

## B. Tính chất hóa học đặc trưng của Protein

| Tính chất | Tác nhân / Thuốc thử | Hiện tượng / Kết quả | Ứng dụng & Ví dụ thực tế |
|---|---|---|---|
| **Sự đông tụ protein** | Đun nóng (nhiệt độ), thêm acid, base hoặc muối kim loại nặng | Protein biến tính, kết tủa vón cục | Luộc trứng, **nấu canh riêu cua** (nhiệt); **vắt chanh vào sữa**, làm đậu phụ, sữa chua (acid) |
| **Phản ứng thủy phân** | Acid ($\\text{H}^+$, $t^\\circ$), kiềm ($\\text{OH}^-$, $t^\\circ$) hoặc **enzyme protease** | Cắt đứt liên kết peptide ($-\\text{CO}-\\text{NH}-$) tạo chuỗi peptide ngắn và **$\\alpha$-amino acid** | **Ướp thịt với nước ép dứa (bromelain) / đu đủ (papain)** giúp thịt nhanh mềm; làm nước mắm |
| **Phản ứng màu biuret** | $\\text{Cu(OH)}_2$ trong môi trường kiềm | Tạo phức chất **màu tím** đặc trưng | Nhận biết lòng trắng trứng (protein) với tinh bột, đường |
| **Phản ứng với $\\text{HNO}_3$ đặc** | Dung dịch $\\text{HNO}_3$ đặc | Tạo chất rắn **màu vàng** | Do phản ứng nitro hóa gốc amino acid chứa vòng thơm (như tyrosine, phenylalanine) |

---

## C. Enzyme – Chất xúc tác sinh học

- **Bản chất:** Phần lớn enzyme là những **protein** đóng vai trò chất xúc tác sinh học cho các phản ứng hóa học trong cơ thể sống.
- **Hai đặc điểm nổi bật của enzyme:**
  1. **Tính chọn lọc (đặc hiệu) rất cao:** Mỗi enzyme thường chỉ xúc tác cho một hoặc một vài phản ứng xác định (ví dụ: amylase thủy phân tinh bột, bromelain và papain thủy phân protein).
  2. **Tốc độ phản ứng rất lớn** ngay trong điều kiện sinh lí ôn hòa (nhiệt độ khoảng $30 - 40^\\circ\\text{C}$, pH thích hợp).
- **Ví dụ phương trình có xúc tác enzyme (hay thi Tự luận):**
  - Lên men rượu glucose: $\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2$
  - Thủy phân tinh bột: $(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n + n\\text{H}_2\\text{O} \\xrightarrow{\\text{enzyme}} n\\text{C}_6\\text{H}_{12}\\text{O}_6$
  - Thủy phân protein: $\\text{Protein} + \\text{H}_2\\text{O} \\xrightarrow{\\text{bromelain / papain}} \\text{Polypeptide ngắn} + \\alpha\\text{-amino acid}$

---

## D. Những lỗi dễ nhầm & Ghi nhớ nhanh

> **Lỗi dễ nhầm 1:** Nhầm màu của hai phản ứng nhận biết lòng trắng trứng (albumin):
> - Với **$\\text{Cu(OH)}_2 / \\text{OH}^-$** (biuret) $\\to$ màu **TÍM**.
> - Với **$\\text{HNO}_3$ đặc** $\\to$ kết tủa màu **VÀNG**.

> **Lỗi dễ nhầm 2:** Không phân biệt được **đông tụ** (chỉ phá vỡ cấu trúc không gian làm vón cục, **không** cắt liên kết peptide) với **thủy phân** (cắt đứt liên kết peptide tạo chuỗi ngắn/amino acid).
> - *Nấu riêu cua / vắt chanh vào sữa* = **Đông tụ**.
> - *Ướp thịt với nước dứa / đu đủ* = **Thủy phân nhờ enzyme**.`,
  },
];
