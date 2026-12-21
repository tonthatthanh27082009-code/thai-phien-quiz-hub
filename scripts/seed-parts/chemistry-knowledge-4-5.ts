import type { SeedKnowledgeLesson } from './chemistry-knowledge-1-3.js';

export const CHEMISTRY_LESSONS_4_5: SeedKnowledgeLesson[] = [
  {
    id: 'hoa12-bai-12',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-4',
    lessonKey: 'hoa-bai-12',
    title: 'Bài 12: Đại cương về polymer',
    summary:
      'Khái niệm monomer – mắt xích – hệ số polymer hóa; phân loại theo cấu trúc mạch và nguồn gốc; phản ứng trùng hợp, trùng ngưng, phản ứng giữ nguyên – cắt – tăng mạch polymer.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 10,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm & Khái niệm

- **Polymer** là hợp chất có phân tử khối lớn, do nhiều đơn vị nhỏ gọi là **mắt xích** liên kết với nhau tạo nên. Các phân tử nhỏ ban đầu tham gia phản ứng tạo polymer gọi là **monomer**.
- **Hệ số polymer hóa ($n$):** Là số mắt xích trong một phân tử (đoạn mạch) polymer:
  $$n = \\dfrac{M_{\\text{polymer}}}{M_{\\text{1 mắt xích}}}$$

### Phân loại theo cấu trúc mạch polymer
| Dạng cấu trúc mạch | Ví dụ tiêu biểu bắt buộc phải nhớ |
|---|---|
| **Mạch không phân nhánh** | PE, PP, PVC, PS, PMMA, cellulose, amylose, nylon-6, nylon-6,6 |
| **Mạch phân nhánh** | **Amylopectin**, **glycogen** |
| **Mạch mạng không gian** | **Cao su lưu hóa**, **nhựa bakelite** (phenol-formaldehyde đóng rắn) |

---

## B. Tính chất hóa học & Hai phương pháp tổng hợp Polymer

### 1. Phản ứng của mạch polymer
- **Phản ứng giữ nguyên mạch:** Thủy phân nhóm ester ở poly(vinyl acetate) thành poly(vinyl alcohol), cộng $\\text{HCl}$/điều chế cellulose trinitrate.
- **Phản ứng cắt mạch (giảm mạch):** Thủy phân tinh bột, cellulose, protein, tơ nylon-6 / nylon-6,6 (trong môi trường acid/kiềm mạnh); nhiệt phân (depolymer hóa) PS thành styrene.
- **Phản ứng tăng mạch (khâu mạch):** Lưu hóa cao su (tạo cầu nối disulfide $-\\text{S}-\\text{S}-$ nối các mạch cao su thành mạng không gian).

### 2. So sánh Trùng hợp và Trùng ngưng
| Tiêu chí | Phản ứng trùng hợp | Phản ứng trùng ngưng |
|---|---|---|
| **Điều kiện monomer** | Có liên kết bội ($\\text{C=C}$) hoặc vòng kém bền (caprolactam) | Có ít nhất **2 nhóm chức** có khả năng phản ứng ($-\\text{OH}$, $-\\text{COOH}$, $-\\text{NH}_2$) |
| **Sản phẩm phụ** | **KHÔNG** tạo phân tử nhỏ | **CÓ** giải phóng phân tử nhỏ (thường là $\\text{H}_2\\text{O}$) |
| **Ví dụ điển hình** | PE, PP, PVC, PS, PMMA, tơ nitron (olon), cao su buna, cao su isoprene, cao su chloroprene | **Nylon-6,6**, **tơ PET (lavsan)**, **nhựa phenol-formaldehyde (PPF)**, **nylon-6** (từ $\\varepsilon$-aminocaproic acid) |

**Phương trình tiêu biểu:**
- Trùng hợp propene tạo PP:
$$n\\text{CH}_2\\text{=CH}(\\text{CH}_3) \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} (-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-)_n$$
- Trùng hợp 1,4 chloroprene tạo cao su chloroprene:
$$n\\text{CH}_2\\text{=CCl}-\\text{CH=CH}_2 \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} (-\\text{CH}_2-\\text{CCl=CH}-\\text{CH}_2-)_n$$

---

## C. Bảng phân tử khối 1 mắt xích hay dùng trong bài tính

| Polymer | Công thức 1 mắt xích | $M_{\\text{1 mắt xích}}$ |
|---|---|---|
| PE | $-\\text{CH}_2-\\text{CH}_2-$ | $28$ |
| PP | $-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-$ | $42$ |
| PVC | $-\\text{CH}_2-\\text{CHCl}-$ | $62{,}5$ |
| PS | $-\\text{CH}_2-\\text{CH}(\\text{C}_6\\text{H}_5)-$ | $104$ |
| Cao su isoprene | $-\\text{CH}_2-\\text{C}(\\text{CH}_3)\\text{=CH}-\\text{CH}_2-$ | $68$ |
| Capron (nylon-6) | $-\\text{NH}(\\text{CH}_2)_5\\text{CO}-$ | $113$ |
| Nylon-6,6 | $-\\text{NH}(\\text{CH}_2)_6\\text{NHCO}(\\text{CH}_2)_4\\text{CO}-$ | $226$ |
| PET | $-\\text{OC}-\\text{C}_6\\text{H}_4-\\text{COOCH}_2\\text{CH}_2\\text{O}-$ | $192$ |

---

## D. Những lỗi dễ nhầm & Ví dụ minh họa

> **Lỗi dễ nhầm 1:** **Tơ capron (nylon-6)** có thể điều chế bằng **cả trùng ngưng** ($\\varepsilon$-aminocaproic acid) **lẫn trùng hợp** (mở vòng caprolactam).

> **Lỗi dễ nhầm 2:** Trong câu hỏi "monomer nào trùng ngưng tạo polymer?", nhớ kiểm tra monomer có đủ **2 nhóm chức** hay không — ví dụ $\\text{CH}_2\\text{=CHCl}$ chỉ trùng hợp, không trùng ngưng.

**Ví dụ minh họa ngắn:** Đoạn mạch nylon-6,6 có $M = 27\\,346\\text{ amu} \\Rightarrow n = \\dfrac{27\\,346}{226} = 121$ mắt xích.`,
  },

  {
    id: 'hoa12-bai-13',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-4',
    lessonKey: 'hoa-bai-13',
    title: 'Bài 13: Vật liệu polymer',
    summary:
      'Chất dẻo và kí hiệu tái chế nhựa 1–6; phân loại tơ (tự nhiên, bán tổng hợp, tổng hợp); cao su tự nhiên – tổng hợp – lưu hóa; keo dán và vật liệu composite; bài toán lưu hóa và PET.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 20,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm: 4 nhóm Vật liệu Polymer

### 1. Chất dẻo & Kí hiệu nhựa tái chế (1 – 6)
- **Chất dẻo** là vật liệu polymer có tính dẻo. Các loại tiêu biểu: **PE**, **PP**, **PVC**, **PS**, **PMMA** (thủy tinh hữu cơ, truyền sáng $> 90\\%$), **PET** (chai nước), **PPF** (nhựa phenol-formaldehyde).
- **6 kí hiệu nhựa tái chế thường gặp (hay hỏi trắc nghiệm hình ảnh!):**
  - **Số 1 (PET / PETE):** Chai nước uống — **khuyến cáo chỉ dùng 1 lần**, không đựng nước nóng.
  - **Số 2 (HDPE)** & **Số 4 (LDPE):** Polyethylene — **an toàn** đựng thực phẩm, bình sữa, túi.
  - **Số 3 (PVC):** Ống nước, vỏ dây điện — chứa chlorine, **không dùng** đựng thực phẩm nóng.
  - **Số 5 (PP):** Hộp đựng thực phẩm chịu nhiệt (dùng được trong lò vi sóng) — **an toàn nhất**.
  - **Số 6 (PS):** Hộp xốp, ly dùng 1 lần — tránh đựng thức ăn nóng/nhiều dầu mỡ.

### 2. Vật liệu Composite
- Gồm **2 thành phần chính**: **vật liệu nền** (polymer nhiệt dẻo hoặc nhiệt rắn) và **vật liệu cốt** (sợi thủy tinh, sợi carbon, bột gỗ, bột đá) — giúp tăng độ bền cơ học, nhẹ, chống ăn mòn.

### 3. Tơ (Phân loại theo nguồn gốc – rất hay thi!)
| Nhóm tơ | Nguồn gốc | Ví dụ tiêu biểu |
|---|---|---|
| **Tơ tự nhiên** | Có sẵn trong thiên nhiên | Bông (cellulose), len (lông cừu), **tơ tằm** (protein) |
| **Tơ bán tổng hợp (nhân tạo)** | Chế hóa hóa học từ polymer thiên nhiên (cellulose) | **Tơ visco**, **tơ cellulose acetate** |
| **Tơ tổng hợp** | Tổng hợp hoàn toàn từ monomer hóa dầu | **Nylon-6 (capron)**, **nylon-6,6**, **tơ nitron (olon)**, **tơ polyester (PET / lapsan)** |

*Lưu ý độ bền:* Tơ polyamide (**nylon-6, nylon-6,6**) và tơ tằm có nhóm $-\\text{CO}-\\text{NH}-$ nên **kém bền trong môi trường acid mạnh và kiềm mạnh** (bị thủy phân cắt mạch).

### 4. Cao su & Quá trình lưu hóa
- **Cao su tự nhiên** là **cis-1,4-polyisoprene** $(-\\text{CH}_2-\\text{C}(\\text{CH}_3)\\text{=CH}-\\text{CH}_2-)_n$.
- **Cao su tổng hợp:** Cao su buna (từ buta-1,3-diene), cao su **buna-S** (đồng trùng hợp buta-1,3-diene + styrene), cao su **buna-N** (buta-1,3-diene + acrylonitrile), cao su chloroprene, cao su isoprene.
- **Lưu hóa cao su:** Đun nóng cao su thô với lưu huỳnh tạo các cầu nối disulfide ($-\\text{S}-\\text{S}-$) biến mạch không nhánh thành **mạng không gian**, giúp tăng độ đàn hồi, chịu nhiệt và chống mài mòn.

---

## B. Phương trình hóa học trọng tâm (hay thi Tự luận)

1. **Điều chế PE, PS, PMMA (trùng hợp):**
$$n\\text{CH}_2\\text{=CH}_2 \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} (-\\text{CH}_2-\\text{CH}_2-)_n$$
$$n\\text{CH}_2\\text{=CH}(\\text{C}_6\\text{H}_5) \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} (-\\text{CH}_2-\\text{CH}(\\text{C}_6\\text{H}_5)-)_n$$
$$n\\text{CH}_2\\text{=C}(\\text{CH}_3)\\text{COOCH}_3 \\xrightarrow{t^\\circ,\\ p,\\ \\text{xt}} (-\\text{CH}_2-\\text{C}(\\text{CH}_3)(\\text{COOCH}_3)-)_n$$

2. **Tổng hợp nhựa PET (trùng ngưng):**
$$n\\text{HOOC}-\\text{C}_6\\text{H}_4-\\text{COOH} + n\\text{HO}-\\text{CH}_2\\text{CH}_2-\\text{OH} \\xrightarrow{t^\\circ,\\ \\text{xt}} (-\\text{OC}-\\text{C}_6\\text{H}_4-\\text{COOCH}_2\\text{CH}_2\\text{O}-)_n + 2n\\text{H}_2\\text{O}$$

---

## C. Công thức bài toán & Những lỗi dễ nhầm

- **Bài toán cao su lưu hóa có $a\\%$ lưu huỳnh (1 cầu $-\\text{S}-\\text{S}-$ thay thế $2\\text{ H}$ trong $k$ mắt xích isoprene):**
  $$\\%m_{\\text{S}} = \\dfrac{64}{68k - 2 + 64} \\times 100\\% = \\dfrac{64}{68k + 62} \\times 100\\%$$
- **Bài toán điều chế polymer từ monomer có hiệu suất $H$:**
  - Tìm khối lượng monomer cần dùng: $m_{\\text{monomer}} = \\dfrac{m_{\\text{polymer}}}{M_{\\text{mắt xích}}} \\cdot M_{\\text{monomer}} \\cdot \\dfrac{100}{H}$.

> **Lỗi dễ nhầm 1:** Cho rằng **tơ visco** và **tơ cellulose acetate** là tơ tổng hợp — **SAI**, chúng là **tơ bán tổng hợp** (xuất phát từ cellulose tự nhiên).

> **Lỗi dễ nhầm 2:** Trong cao su buna-S, chữ **S** là viết tắt của **Styrene** (KHÔNG phải Sulfur/lưu huỳnh!). Tương tự, **N** trong buna-N là acrylo**N**itrile.

**Ví dụ minh họa ngắn:** Cao su lưu hóa chứa $3{,}14\\%$ S: $\\dfrac{64}{68k + 62} = 0{,}0314 \\Rightarrow k \\approx 29$ mắt xích isoprene cho $1$ cầu $-\\text{S}-\\text{S}-$.`,
  },

  {
    id: 'hoa12-bai-15',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-5',
    lessonKey: 'hoa-bai-15',
    title: 'Bài 15: Thế điện cực và nguồn điện hoá học',
    summary:
      'Cặp oxi hóa – khử, thế điện cực chuẩn E°, dãy điện hóa và quy tắc alpha; cấu tạo – cơ chế hoạt động của pin Galvani, công thức tính sức điện động chuẩn và các loại pin phổ biến.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 10,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm: Thế điện cực chuẩn ($E^\\circ$)

- **Cặp oxi hóa – khử:** Dạng oxi hóa và dạng khử của cùng một nguyên tố hóa học (kí hiệu $\\text{M}^{n+}/\\text{M}$, ví dụ $\\text{Zn}^{2+}/\\text{Zn}$, $\\text{Cu}^{2+}/\\text{Cu}$, $\\text{Fe}^{3+}/\\text{Fe}^{2+}$).
- **Quy ước chuẩn:** Thế điện cực chuẩn của điện cực hydrogen chuẩn ($2\\text{H}^+/\\text{H}_2$) bằng **$0{,}000\\text{ V}$** (đo ở $25^\\circ\\text{C}$, áp suất khí $1\\text{ bar}$, nồng độ ion $1\\text{ M}$).
- **Ý nghĩa của giá trị $E^\\circ_{\\text{M}^{n+}/\\text{M}}$:**
  - $E^\\circ$ **càng nhỏ (càng âm)** $\\Rightarrow$ dạng khử ($\\text{M}$) có **tính khử càng mạnh**; dạng oxi hóa ($\\text{M}^{n+}$) có tính oxi hóa càng yếu.
  - $E^\\circ$ **càng lớn (càng dương)** $\\Rightarrow$ dạng oxi hóa ($\\text{M}^{n+}$) có **tính oxi hóa càng mạnh**; dạng khử ($\\text{M}$) có tính khử càng yếu.
- **Quy tắc $\\alpha$ dự đoán chiều phản ứng oxi hóa – khử:**
  Nếu $E^\\circ_{\\text{X}^{a+}/\\text{X}} < E^\\circ_{\\text{Y}^{b+}/\\text{Y}}$ thì phản ứng **tự xảy ra** theo chiều:
  $$\\text{Chất khử mạnh } (\\text{X}) + \\text{Chất oxi hóa mạnh } (\\text{Y}^{b+}) \\to \\text{Chất oxi hóa yếu } (\\text{X}^{a+}) + \\text{Chất khử yếu } (\\text{Y})$$

### Một số giá trị thế điện cực chuẩn quen thuộc (V)
| Cặp | $\\text{Mg}^{2+}/\\text{Mg}$ | $\\text{Al}^{3+}/\\text{Al}$ | $\\text{Cr}^{2+}/\\text{Cr}$ | $\\text{Zn}^{2+}/\\text{Zn}$ | $\\text{Fe}^{2+}/\\text{Fe}$ | $2\\text{H}^+/\\text{H}_2$ | $\\text{Cu}^{2+}/\\text{Cu}$ | $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ | $\\text{Ag}^+/\\text{Ag}$ | $\\text{Hg}^{2+}/\\text{Hg}$ |
|---|---|---|---|---|---|---|---|---|---|---|
| **$E^\\circ$ (V)** | $-2{,}356$ | $-1{,}676$ | $-0{,}910$ | $-0{,}763$ | $-0{,}440$ | $0{,}000$ | $+0{,}340$ | $+0{,}771$ | $+0{,}799$ | $+0{,}854$ |

---

## B. Pin điện hóa (Pin Galvani) & Nguồn điện hóa học

### 1. Nguyên tắc hoạt động của pin Galvani (ví dụ: Pin $\\text{Zn} - \\text{Cu}$)
Pin điện hóa biến đổi **hóa năng** của phản ứng oxi hóa – khử tự diễn biến thành **điện năng**.

| Bộ phận | Trong Pin Galvani $\\text{Zn} - \\text{Cu}$ | Quy tắc chung cho mọi Pin Galvani |
|---|---|---|
| **Anode (cực âm, $-$)** | Thanh $\\text{Zn}$ ($E^\\circ = -0{,}763\\text{ V}$ nhỏ hơn) | Xảy ra **quá trình oxi hóa** ($\\text{M} \\to \\text{M}^{n+} + ne$); điện cực bị ăn mòn (giảm khối lượng) |
| **Cathode (cực dương, $+$)** | Thanh $\\text{Cu}$ ($E^\\circ = +0{,}340\\text{ V}$ lớn hơn) | Xảy ra **quá trình khử** ($\\text{Y}^{m+} + me \\to \\text{Y}$); kim loại bám thêm (tăng khối lượng) |
| **Dây dẫn mạch ngoài** | Electron di chuyển từ $\\text{Zn} \\to \\text{Cu}$ | Electron luôn đi từ **anode ($-$) sang cathode ($+$)** |
| **Cầu muối** (KCl / $\\text{KNO}_3$ bão hòa) | $\\text{Cl}^-$ sang cốc $\\text{ZnSO}_4$; $\\text{K}^+$ sang cốc $\\text{CuSO}_4$ | Khép kín mạch và trung hòa điện tích hai dung dịch bằng sự di chuyển **ion** |

### 2. Công thức tính Sức điện động chuẩn của pin ($E^\\circ_{\\text{pin}}$)
$$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} \\quad \\left(\\text{luôn dương: } E^\\circ_{\\text{cathode}} > E^\\circ_{\\text{anode}}\\right)$$
- **Kí hiệu sơ đồ pin:** $(-)$ Anode $|$ Ion anode $||$ Ion cathode $|$ Cathode $(+)$.
  Ví dụ: $\\text{Zn}(s)\\ |\\ \\text{Zn}^{2+}(aq)\\ ||\\ \\text{Cu}^{2+}(aq)\\ |\\ \\text{Cu}(s)$.
- **Các nguồn điện phổ biến:** Acquy chì (có thể sạc lại, dùng trong xe máy/ô tô), pin nhiên liệu (sạch, hiệu suất cao, tạo nước), pin Mặt Trời (quang năng $\\to$ điện năng), pin Lithium-ion (điện thoại, laptop, xe điện — nhẹ, mật độ năng lượng cao).

---

## C. Những lỗi dễ nhầm & Ví dụ minh họa

> **Lỗi dễ nhầm 1 – Nhầm dấu cực Anode/Cathode giữa Pin và Điện phân:**
> - **Luôn đúng cho cả hai:** **An-Ox** (Anode xảy ra Oxi hóa), **Cat-Red** (Cathode xảy ra Khử).
> - **Khác nhau ở dấu cực:** Trong **Pin điện hóa**, Anode là **cực âm ($-$)**; còn trong **Bình điện phân**, Anode là **cực dương ($+$)**!

> **Lỗi dễ nhầm 2:** Khi tính $E^\\circ_{\\text{pin}}$ **KHÔNG nhân hệ số cân bằng** vào giá trị $E^\\circ$ (ví dụ pin $\\text{Zn} - \\text{Ag}$ có $2\\text{Ag}^+ + \\text{Zn} \\to 2\\text{Ag} + \\text{Zn}^{2+}$ nhưng $E^\\circ_{\\text{pin}} = 0{,}799 - (-0{,}763) = 1{,}562\\text{ V}$, không nhân $2$ cho $0{,}799$).

**Ví dụ minh họa ngắn:** Tính sức điện động chuẩn của pin $\\text{Zn} - \\text{Cu}$:
- $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} - E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = 0{,}340 - (-0{,}763) = 1{,}103\\text{ V}$.`,
  },

  {
    id: 'hoa12-bai-16',
    subject: 'hoa-hoc-12',
    chapterId: 'ch-hoa-5',
    lessonKey: 'hoa-bai-16',
    title: 'Bài 16: Điện phân',
    summary:
      'Nguyên tắc điện phân nóng chảy và điện phân dung dịch; thứ tự điện phân ở cathode và anode; ứng dụng sản xuất Al, tinh luyện Cu, mạ điện; công thức Faraday và các dạng bài tập.',
    importance: 'trong_tam',
    sourceNote:
      'Bám sát 4 đề minh họa cuối kì I Hóa học 12 – THPT Thái Phiên & SGK Hóa học 12 – Kết nối tri thức.',
    sortOrder: 20,
    status: 'published',
    changeNote: 'Biên soạn đầy đủ lý thuyết Hóa học 12 HK I theo đề minh họa',
    contentMd: `## A. Kiến thức trọng tâm: Nguyên tắc Điện phân

- **Điện phân** là quá trình oxi hóa – khử xảy ra trên bề mặt các điện cực khi có **dòng điện một chiều** đi qua chất điện li nóng chảy hoặc dung dịch chất điện li (chuyển **điện năng** thành **hóa năng**).
- **Quy tắc dấu cực & quá trình trong bình điện phân:**
  - **Cathode (cực âm, $-$):** Hút cation ($+$), xảy ra **quá trình khử** (nhận $e$).
  - **Anode (cực dương, $+$):** Hút anion ($-$), xảy ra **quá trình oxi hóa** (nhường $e$).

### Thứ tự điện phân trong dung dịch (điện cực trơ: graphite / Pt)
1. **Tại Cathode ($-$) — Chất có tính oxi hóa mạnh hơn ($E^\\circ$ lớn hơn) bị khử trước:**
   $$\\text{Ag}^+ > \\text{Fe}^{3+} > \\text{Cu}^{2+} > \\text{H}^+\\text{ (acid)} > \\text{Fe}^{2+} > \\text{Zn}^{2+} > \\text{H}_2\\text{O}$$
   - Các cation kim loại mạnh ($\\text{K}^+, \\text{Na}^+, \\text{Ca}^{2+}, \\text{Mg}^{2+}, \\text{Al}^{3+}$) **không** bị khử trong dung dịch; thay vào đó **nước bị khử**:
     $$2\\text{H}_2\\text{O} + 2e \\to \\text{H}_2\\uparrow + 2\\text{OH}^-$$
2. **Tại Anode ($+$) — Chất có tính khử mạnh hơn bị oxi hóa trước:**
   - **Nếu dùng điện cực trơ:** $\\text{S}^{2-} > \\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{OH}^- > \\text{H}_2\\text{O}$.
     - Các anion gốc acid có oxygen ($\\text{NO}_3^-, \\text{SO}_4^{2-}, \\text{PO}_4^{3-}$) và $\\text{F}^-$ **không** bị oxi hóa; thay vào đó **nước bị oxi hóa**:
       $$2\\text{H}_2\\text{O} \\to \\text{O}_2\\uparrow + 4\\text{H}^+ + 4e$$
   - **Nếu dùng anode tan** (như mạ vàng, mạ đồng, tinh luyện đồng): chính **kim loại làm anode** bị oxi hóa tan vào dung dịch ($\\text{M} \\to \\text{M}^{n+} + ne$).

---

## B. Các phương trình Điện phân & Ứng dụng Công nghiệp quan trọng

1. **Điện phân nóng chảy $\\text{Al}_2\\text{O}_3$ sản xuất nhôm (có thêm cryolite $\\text{Na}_3\\text{AlF}_6$ để hạ nhiệt độ nóng chảy và tăng độ dẫn điện):**
$$2\\text{Al}_2\\text{O}_3 \\xrightarrow{\\text{đpnc, cryolite}} 4\\text{Al} + 3\\text{O}_2\\uparrow$$

2. **Điện phân dung dịch $\\text{NaCl}$ có màng ngăn xốp (sản xuất $\\text{NaOH}$, $\\text{Cl}_2$, $\\text{H}_2$):**
$$2\\text{NaCl} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{đpdd, cmn}} 2\\text{NaOH} + \\text{H}_2\\uparrow + \\text{Cl}_2\\uparrow$$
*(Nếu **không** có màng ngăn, $\\text{Cl}_2$ phản ứng với $\\text{NaOH}$ tạo **nước Javel**: $\\text{NaCl} + \\text{NaClO}$.)*

3. **Điện phân dung dịch $\\text{CuSO}_4$ (điện cực trơ):**
$$2\\text{CuSO}_4 + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{đpdd}} 2\\text{Cu}\\downarrow + 2\\text{H}_2\\text{SO}_4 + \\text{O}_2\\uparrow$$

4. **Mạ điện (ví dụ mạ vàng lên vỏ đồng hồ) và Tinh luyện đồng:**
   - **Vật cần mạ** (hoặc tấm đồng tinh khiết) nối với **cathode (cực âm, $-$)**.
   - **Kim loại dùng để mạ** (hoặc tấm đồng thô) nối với **anode (cực dương, $+$)** (anode tan).
   - Dung dịch điện phân chứa muối của kim loại mạ (nồng độ ion kim loại gần như không đổi trong suốt quá trình).

---

## C. Công thức Faraday & Phương pháp giải bài toán Điện phân

- **Công thức điện lượng & số mol electron trao đổi:**
  $$Q = I \\cdot t = n_e \\cdot F \\Rightarrow n_e = \\dfrac{I \\cdot t}{F} \\quad (F = 96\\,500\\text{ C/mol};\\ t\\text{ tính bằng giây})$$
- **Nếu có hiệu suất dòng điện $H$:** $n_{e\\text{ có ích}} = \\dfrac{I \\cdot t \\cdot H}{F}$.
- **Khối lượng chất sinh ra (hoặc tan ra) ở một điện cực:**
  $$m = \\dfrac{A \\cdot I \\cdot t}{n \\cdot F} = \\dfrac{n_e}{n} \\cdot A$$
- **Độ giảm khối lượng dung dịch:** $\\Delta m_{\\text{dd giảm}} = m_{\\text{kim loại bám cathode}} + m_{\\text{khí thoát ra}}$.

---

## D. Những lỗi dễ nhầm & Ví dụ minh họa

> **Lỗi dễ nhầm 1 – Mạ điện nối nhầm cực:** Phải luôn nhớ **Vật cần mạ = Cathode ($-$)** (vì cation kim loại $\\text{M}^{n+}$ đi về cực âm để nhận electron và bám phủ lên bề mặt vật).

> **Lỗi dễ nhầm 2 – Quên đổi thời gian sang giây:** $1\\text{ giờ} = 3600\\text{ s}$, $1\\text{ phút} = 60\\text{ s}$.

> **Lỗi dễ nhầm 3 – Điện phân hỗn hợp $\\text{Ag}^+$ và $\\text{Cu}^{2+}$:** Phải khử hết $\\text{Ag}^+$ ($1e$) rồi mới lấy phần $n_e$ **còn dư** chia $2$ để tính số mol $\\text{Cu}$!

**Ví dụ minh họa ngắn:** Điện phân dd $\\text{CuSO}_4$ với $I = 2\\text{ A}$ trong $965\\text{ giây}$:
- $n_e = \\dfrac{2 \\times 965}{96\\,500} = 0{,}02\\text{ mol} \\Rightarrow n_{\\text{Cu}} = 0{,}01\\text{ mol} \\Rightarrow m_{\\text{Cu}} = 0{,}64\\text{ g}$.`,
  },
];
