import fs from 'node:fs';
import path from 'node:path';
import type { KnowledgeSeedPayload } from '../server/db.js';
import type { Question } from '../shared/types.js';

const knowledgeSeed: KnowledgeSeedPayload = {
  chapters: [
    // ==================== LỊCH SỬ 12 CHAPTERS ====================
    {
      id: 'ch-ls-khang-chien',
      subject: 'lich-su-12',
      title: 'Chủ đề trọng tâm HK I: Cách mạng tháng Tám & Các cuộc kháng chiến bảo vệ Tổ quốc (1945 – nay)',
      description:
        'Bốn bài trọng tâm chiếm tỉ trọng lớn nhất trong Đề cương cuối kì I Lịch sử 12 THPT Thái Phiên (gồm cả Trắc nghiệm, Đúng/Sai và Tự luận): Bài 6, Bài 7, Bài 8 và Bài 9.',
      sortOrder: 10,
    },
    {
      id: 'ch-ls-asean',
      subject: 'lich-su-12',
      title: 'Chủ đề kiến thức nền HK I: ASEAN – Những chặng đường lịch sử & Cộng đồng ASEAN',
      description:
        'Kiến thức nền tảng về sự ra đời, phát triển của ASEAN và 3 trụ cột Cộng đồng ASEAN (Bài 4, Bài 5 – xuất hiện trong Trắc nghiệm & Đề minh họa HK I).',
      sortOrder: 20,
    },
    {
      id: 'ch-ls-doi-moi',
      subject: 'lich-su-12',
      title: 'Chủ đề mở rộng / Chuẩn bị HK II: Công cuộc Đổi mới ở Việt Nam (1986 – nay)',
      description:
        'Nội dung Bài 10 SGK Lịch sử 12 – KNTT (trong đề cương HK I chỉ liên hệ câu về APEC; biên soạn đầy đủ để đồng bộ với 20 câu Bài 10 trong ngân hàng ôn tập).',
      sortOrder: 30,
    },
    {
      id: 'ch-ls-the-gioi-nen',
      subject: 'lich-su-12',
      title: 'Bổ trợ nền tảng (chờ duyệt công khai): Thế giới trong và sau Chiến tranh lạnh',
      description:
        'Tóm tắt ngắn Bài 1–2 (Liên hợp quốc & Trật tự hai cực I-an-ta) xuất hiện rải rác ở mức nhận biết trong đề cương PDF; đang ở trạng thái Reviewed chờ quản trị viên duyệt.',
      sortOrder: 40,
    },

    // ==================== ĐỊA LÍ 12 CHAPTERS ====================
    {
      id: 'ch-dl-dan-cu',
      subject: 'dia-ly-12',
      title: 'Chuyên đề 1 (Trọng tâm HK I): Địa lí dân cư Việt Nam',
      description:
        'Lao động – việc làm và Đô thị hóa ở nước ta (theo Đề cương ôn tập HK I Địa lí 12 – THPT Thái Phiên).',
      sortOrder: 10,
    },
    {
      id: 'ch-dl-nong-lam-thuy',
      subject: 'dia-ly-12',
      title: 'Chuyên đề 2 (Trọng tâm HK I): Chuyển dịch cơ cấu kinh tế & Nông – Lâm – Thủy sản',
      description:
        'Chuyển dịch cơ cấu kinh tế theo hướng CNH–HĐH, sản xuất nông nghiệp & kinh tế trang trại, ngành lâm nghiệp và thủy sản.',
      sortOrder: 20,
    },
    {
      id: 'ch-dl-cong-nghiep',
      subject: 'dia-ly-12',
      title: 'Chuyên đề 3 (Trọng tâm HK I): Địa lí công nghiệp Việt Nam',
      description:
        'Chuyển dịch cơ cấu công nghiệp theo ngành, thành phần kinh tế, lãnh thổ và hai ngành trọng điểm trong đề cương: Năng lượng tái tạo & Điện tử – máy vi tính.',
      sortOrder: 30,
    },
    {
      id: 'ch-dl-nen',
      subject: 'dia-ly-12',
      title: 'Bổ trợ kiến thức nền (Bản nháp): Địa lí tự nhiên Việt Nam',
      description:
        'Kiến thức nền về điều kiện tự nhiên liên kết với nông – lâm – thủy sản và năng lượng (ngoài phạm vi kiểm tra trực tiếp của đề cương cuối kì I; đang ở trạng thái Draft).',
      sortOrder: 40,
    },
  ],

  lessons: [
    // ==================== LỊCH SỬ 12 LESSONS ====================
    {
      id: 'ls12-bai-6',
      subject: 'lich-su-12',
      chapterId: 'ch-ls-khang-chien',
      lessonKey: 'bai-6',
      title: 'Bài 6: Cách mạng tháng Tám năm 1945',
      summary:
        'Bối cảnh "thời cơ có một không hai", diễn biến Tổng khởi nghĩa tháng 8/1945 theo trình tự ngày, nguyên nhân thắng lợi và ý nghĩa lịch sử.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Lịch sử 12 – THPT Thái Phiên (TN C9, 16, 25, 26, 30, 38, 44; Đ/S C2, C13; Tự luận C1) & SGK Lịch sử 12 – Kết nối tri thức.',
      sortOrder: 10,
      status: 'published',
      changeNote: 'Biên soạn đầy đủ theo Đề cương HK I THPT Thái Phiên & SGK KNTT',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Bối cảnh lịch sử và "thời cơ có một không hai"
- **Khách quan:** Tháng 8/1945, Chiến tranh thế giới thứ hai bước vào giai đoạn kết thúc. Liên Xô đánh tan đạo quân Quan Đông của phát xít Nhật ở Đông Bắc Trung Quốc; Mỹ ném 2 quả bom nguyên tử xuống Hi-rô-si-ma và Na-ga-sa-ki. Ngày **15/8/1945**, Nhật Bản tuyên bố đầu hàng Đồng minh không điều kiện → quân Nhật ở Đông Dương rệu rã, chính phủ thân Nhật Trần Trọng Kim hoang mang cực độ.
- **Chủ quan:** Đảng Cộng sản Đông Dương và Mặt trận Việt Minh đã có **15 năm chuẩn bị chu đáo** về đường lối, lực lượng chính trị, lực lượng vũ trang và căn cứ địa; quần chúng nhân dân đã sẵn sàng vùng dậy.
- **Thời cơ lịch sử:** Xuất hiện từ khi **Nhật đầu hàng Đồng minh (15/8/1945)** đến **trước khi quân Đồng minh vào Đông Dương giải giáp quân Nhật** (đầu tháng 9/1945).

### 2. Diễn biến chính của Tổng khởi nghĩa tháng Tám 1945
- **13/8/1945:** Khi nhận được thông tin Nhật sắp đầu hàng, Trung ương Đảng và Tổng bộ Việt Minh thành lập **Ủy ban Khởi nghĩa toàn quốc**, ban bố **Quân lệnh số 1**, chính thức phát lệnh Tổng khởi nghĩa trong cả nước.
- **14 – 15/8/1945:** **Hội nghị toàn quốc của Đảng** họp tại Tân Trào (Tuyên Quang), thông qua kế hoạch lãnh đạo toàn dân Tổng khởi nghĩa và quyết định các vấn đề quan trọng về chính sách đối nội, đối ngoại sau khi giành chính quyền.
- **16 – 17/8/1945:** **Đại hội Quốc dân** họp tại Tân Trào (Sơn Dương, Tuyên Quang):
  - Tán thành chủ trương Tổng khởi nghĩa của Đảng.
  - Thông qua **10 chính sách của Việt Minh**.
  - Cử **Ủy ban Dân tộc giải phóng Việt Nam** do **Hồ Chí Minh** làm Chủ tịch; quy định quốc kì (cờ đỏ sao vàng) và quốc ca (*Tiến quân ca*).
- **18/8/1945:** 4 tỉnh giành chính quyền sớm nhất cả nước: **Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam**.
- **19/8 (Hà Nội) → 23/8 (Huế) → 25/8 (Sài Gòn):** Thắng lợi tại 3 trung tâm chính trị – kinh tế lớn nhất tạo tác dụng quyết định, cổ vũ và tạo điều kiện thuận lợi để các địa phương còn lại nhanh chóng giành chính quyền.
- **28/8/1945:** Hai tỉnh cuối cùng giành chính quyền là **Đồng Nai Thượng và Hà Tiên**.
- **2/9/1945:** Chủ tịch Hồ Chí Minh đọc **Tuyên ngôn Độc lập** tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa.

### 3. Phương thức giành chính quyền, Nguyên nhân thắng lợi & Ý nghĩa lịch sử
- **Phương thức:** Cách mạng bạo lực, kết hợp **đấu tranh chính trị và đấu tranh vũ trang**, trong đó **lực lượng chính trị của đông đảo quần chúng giữ vai trò quyết định**, lực lượng vũ trang giữ vai trò quan trọng/nòng cốt; diễn ra nhanh gọn, ít đổ máu.
- **Nguyên nhân chủ quan (quyết định):**
  1. Truyền thống yêu nước nồng nàn, tinh thần đoàn kết đấu tranh bất khuất của dân tộc.
  2. Sự lãnh đạo đúng đắn, sáng tạo của Đảng đứng đầu là Chủ tịch Hồ Chí Minh; nghệ thuật chớp đúng thời cơ.
  3. Quá trình chuẩn bị lâu dài, chu đáo suốt 15 năm (1930–1945).
- **Nguyên nhân khách quan:** Thắng lợi của lực lượng Đồng minh và Hồng quân Liên Xô trong cuộc chiến chống chủ nghĩa phát xít, trực tiếp đánh bại phát xít Nhật.
- **Ý nghĩa lịch sử:** Mở ra bước ngoặt lớn của lịch sử dân tộc — phá tan xiềng xích thực dân – phát xít, lật đổ chế độ phong kiến hàng nghìn năm, lập nên Nhà nước Việt Nam Dân chủ Cộng hòa; mở ra kỉ nguyên độc lập, tự do; góp phần cổ vũ phong trào giải phóng dân tộc trên thế giới.

---

## B. Bảng hệ thống hóa trình tự sự kiện tháng 8/1945

| Mốc thời gian | Sự kiện lịch sử | Nội dung / Ý nghĩa cốt lõi |
|---|---|---|
| **13/8/1945** | Thành lập Ủy ban Khởi nghĩa toàn quốc | Ban bố **Quân lệnh số 1**, chính thức phát lệnh Tổng khởi nghĩa |
| **14–15/8/1945** | Hội nghị toàn quốc của Đảng (Tân Trào) | Thông qua kế hoạch Tổng khởi nghĩa, chính sách đối nội – đối ngoại |
| **15/8/1945** | Nhật Bản tuyên bố đầu hàng Đồng minh | Tạo "thời cơ có một không hai" cho Tổng khởi nghĩa |
| **16–17/8/1945** | Đại hội Quốc dân tại Tân Trào | Tán thành Tổng khởi nghĩa, thông qua 10 chính sách Việt Minh, cử UBDTGP |
| **18/8/1945** | 4 tỉnh giành chính quyền sớm nhất | Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam |
| **19–23–25/8/1945** | Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8) | Thắng lợi ở các trung tâm lớn, thúc đẩy cả nước giành chính quyền |
| **28/8/1945** | Địa phương cuối cùng giành chính quyền | Đồng Nai Thượng, Hà Tiên → Tổng khởi nghĩa thành công trong cả nước |
| **2/9/1945** | Lễ Độc lập tại Quảng trường Ba Đình | Khai sinh nước **Việt Nam Dân chủ Cộng hòa** |

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Kẻ thù chính trong Cách mạng tháng Tám:** Nhiều học sinh chọn "thực dân Pháp và phát xít Nhật" là **SAI**. Từ sau đêm 9/3/1945 Nhật đảo chính lật đổ Pháp, kẻ thù trực tiếp duy nhất của nhân dân ta trong Tổng khởi nghĩa tháng Tám là **phát xít Nhật và tay sai thân Nhật**.

> **Dễ nhầm 2 – Phân biệt Hội nghị toàn quốc (14–15/8) với Đại hội Quốc dân (16–17/8):** Cả hai đều họp tại Tân Trào nhưng **Hội nghị toàn quốc là của Đảng** (thông qua kế hoạch Tổng khởi nghĩa và chính sách đối nội, đối ngoại), còn **Đại hội Quốc dân là của mặt trận toàn dân** (tán thành chủ trương của Đảng, thông qua 10 chính sách Việt Minh, chọn quốc kì – quốc ca).

> **Dễ nhầm 3 – Thứ tự thời gian khi Đảng phát lệnh:** Đảng thành lập Ủy ban Khởi nghĩa toàn quốc và ra Quân lệnh số 1 từ **đêm 13/8** ngay khi *nhận được thông tin Nhật sắp đầu hàng*, trước cả thời điểm Nhật hoàng tuyên bố chính thức ngày 15/8!

---

## D. Ghi nhớ nhanh

- **Trình tự 4 mốc Tân Trào – Nhật đầu hàng:** **13/8** (Ủy ban Khởi nghĩa) → **14–15/8** (Hội nghị toàn quốc Đảng) → **15/8** (Nhật đầu hàng) → **16–17/8** (Đại hội Quốc dân).
- **Trình tự giành chính quyền:** **18/8** (4 tỉnh sớm nhất) → **19/8** (Hà Nội) → **23/8** (Huế) → **25/8** (Sài Gòn) → **28/8** (cuối cùng) → **2/9** (Độc lập).
- **Vai trò lực lượng:** **Chính trị** = *quyết định*; **Vũ trang** = *quan trọng/nòng cốt*.`,
    },
    {
      id: 'ls12-bai-7',
      subject: 'lich-su-12',
      chapterId: 'ch-ls-khang-chien',
      lessonKey: 'bai-7',
      title: 'Bài 7: Cuộc kháng chiến chống thực dân Pháp (1945 – 1954)',
      summary:
        'Bối cảnh 1945–1946, đường lối kháng chiến toàn quốc 19/12/1946, các chiến dịch lớn (Việt Bắc 1947, Biên giới 1950, Đông – Xuân 1953–1954, Điện Biên Phủ 1954), Hiệp định Giơ-ne-vơ, nguyên nhân & ý nghĩa.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Lịch sử 12 – THPT Thái Phiên (14 câu TN; Đ/S C3, C4, C6, C14; Tự luận C2 & ĐMH Tự luận C1) & SGK Lịch sử 12 – Kết nối tri thức.',
      sortOrder: 20,
      status: 'published',
      changeNote: 'Biên soạn đầy đủ theo Đề cương HK I THPT Thái Phiên & SGK KNTT',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Bối cảnh ngay sau Cách mạng tháng Tám & Kháng chiến ở Nam Bộ (1945 – 1946)
- **Thuận lợi chủ quan cơ bản:** Nhân dân ta đã giành quyền làm chủ đất nước, phấn khởi ủng hộ cách mạng và chế độ mới dưới sự lãnh đạo của Đảng và Chủ tịch Hồ Chí Minh.
- **Khó khăn nghiêm trọng:**
  - Theo thỏa thuận **Hội nghị Pôt-xđam (7/1945)**: quân **Trung Hoa Dân Quốc** vào phía **Bắc vĩ tuyến 16**, quân **Anh** (quốc gia châu Âu) vào phía **Nam vĩ tuyến 16** làm nhiệm vụ giải giáp quân đội Nhật → quân Anh mở đường cho Pháp quay trở lại xâm lược.
  - **Đêm 22 rạng sáng 23/9/1945:** Thực dân Pháp đánh úp trụ sở Ủy ban hành chính Nam Bộ và cơ quan tự vệ thành phố Sài Gòn → **mở đầu cuộc chiến tranh xâm lược nước ta lần thứ hai**.
  - **28/2/1946:** Pháp và Trung Hoa Dân Quốc kí **Hiệp ước Hoa – Pháp** để quân Pháp ra miền Bắc thay quân Trung Hoa Dân Quốc. Để tránh cùng lúc đối phó nhiều kẻ thù, ta chủ động kí **Hiệp định Sơ bộ (6/3/1946)** và **Tạm ước (14/9/1946)** nhằm tranh thủ thời gian chuẩn bị lực lượng.
- **Đặc điểm xuyên suốt 1945 – 1954:** Thực hiện đồng thời hai nhiệm vụ **vừa kháng chiến, vừa kiến quốc** (xây dựng chế độ dân chủ mới).

### 2. Toàn quốc kháng chiến & Đường lối kháng chiến (19/12/1946)
- Trước hành động gửi tối hậu thư lấn tới của Pháp, **ngày 19/12/1946**, Chủ tịch Hồ Chí Minh ra *Lời kêu gọi toàn quốc kháng chiến*.
- **Đường lối kháng chiến chống Pháp:** **Toàn dân, toàn diện, trường kì, tự lực cánh sinh và tranh thủ sự ủng hộ của quốc tế.**

### 3. Những thắng lợi tiêu biểu trên các mặt trận (1947 – 1954)
- **Chiến dịch Việt Bắc thu – đông (1947):**
  - Chiến dịch **phản công** lớn đầu tiên → bảo vệ an toàn cơ quan đầu não kháng chiến; **kết quả lớn nhất: làm phá sản hoàn toàn kế hoạch "đánh nhanh, thắng nhanh" của thực dân Pháp**, buộc Pháp phải chuyển sang đánh lâu dài.
- **Chiến dịch Biên giới thu – đông (1950):**
  - **Chiến dịch tiến công chủ động lớn đầu tiên** của bộ đội chủ lực Việt Nam.
  - Kết quả: Khai thông biên giới Việt – Trung, phá vỡ thế bao vây, **làm phá sản kế hoạch Rơ-ve**, **giành thế chủ động trên chiến trường chính Bắc Bộ**, mở ra bước phát triển mới của cuộc kháng chiến.
- **Bước phát triển về chính trị – hậu phương (1951 – 1953):**
  - **Đại hội đại biểu toàn quốc lần thứ II của Đảng (2/1951)** tại Chiêm Hóa (Tuyên Quang): xác định nhiệm vụ cơ bản và nhiệm vụ chính trước mắt là **hoàn thành giải phóng dân tộc**; Đảng ra hoạt động công khai với tên **Đảng Lao động Việt Nam**.
  - **Ngày 3/3/1951:** Hợp nhất **Mặt trận Việt Minh** và **Hội Liên Việt** thành **Mặt trận Liên hiệp quốc dân Việt Nam (Mặt trận Liên Việt)**.
- **Kế hoạch Na-va (7/1953) & Đông – Xuân 1953 – 1954:**
  - Pháp đề ra **Kế hoạch Na-va** với sự thỏa thuận và **hậu thuẫn tài chính – quân sự của Mỹ** nhằm tập trung binh lực giành thắng lợi quyết định trong 18 tháng.
  - Bộ Chính trị chủ trương tiến công vào những hướng quan trọng về chiến lược mà địch tương đối yếu → **buộc quân Pháp phải phân tán lực lượng ra nhiều địa bàn**, làm phá sản bước đầu Kế hoạch Na-va.
- **Chiến dịch Điện Biên Phủ (13/3 – 7/5/1954) & Hiệp định Giơ-ne-vơ (21/7/1954):**
  - Quân ta tập trung cao độ sức mạnh hiệp đồng binh chủng, thực hiện bao vây, đánh lấn, bóp nghẹt tập đoàn cứ điểm mạnh nhất Đông Dương.
  - Được ghi vào lịch sử dân tộc như **"một Bạch Đằng, một Chi Lăng hay một Đống Đa của thế kỉ XX"**.
  - **Tác dụng trực tiếp về ngoại giao:** Đập tan hoàn toàn Kế hoạch Na-va, **tạo cơ sở quyết định cho việc đàm phán và kí kết Hiệp định Giơ-ne-vơ về Đông Dương (21/7/1954)**, buộc Pháp chấm dứt chiến tranh, rút quân về nước; Mỹ thất bại trong âm mưu kéo dài, mở rộng chiến tranh.

### 4. Nguyên nhân thắng lợi & Ý nghĩa lịch sử (Trọng tâm Tự luận)
- **Nguyên nhân chủ quan:** Sự lãnh đạo sáng suốt của Đảng, đứng đầu là Chủ tịch Hồ Chí Minh với đường lối kháng chiến đúng đắn, sáng tạo; truyền thống yêu nước, khối đại đoàn kết toàn dân; hệ thống chính quyền dân chủ nhân dân, hậu phương vững chắc và lực lượng vũ trang ba thứ quân trưởng thành.
- **Nguyên nhân khách quan:** Tình đoàn kết chiến đấu của ba nước Đông Dương (Việt Nam – Lào – Cam-pu-chia); sự ủng hộ, giúp đỡ của Liên Xô, Trung Quốc, các nước XHCN và nhân dân yêu chuộng hòa bình thế giới (kể cả nhân dân tiến bộ Pháp). *(Lưu ý: KHÔNG phải nhờ "vũ khí, phương tiện chiến tranh hiện đại"!)*
- **Ý nghĩa:** Chấm dứt ách xâm lược của thực dân Pháp gần một thế kỉ; giải phóng hoàn toàn miền Bắc tiến lên xây dựng CNXH; giáng đòn mạnh vào chủ nghĩa thực dân cũ, cổ vũ mạnh mẽ phong trào giải phóng dân tộc thế giới.

---

## B. Bảng so sánh 3 chiến dịch quân sự lớn (1947 – 1954)

| Tiêu chí | Việt Bắc thu – đông 1947 | Biên giới thu – đông 1950 | Điện Biên Phủ 1954 |
|---|---|---|---|
| **Tính chất** | Chiến dịch **phản công** lớn đầu tiên | Chiến dịch **tiến công chủ động** lớn đầu tiên | Trận **quyết chiến chiến lược** (hiệp đồng binh chủng) |
| **Kế hoạch địch bị phá sản** | Kế hoạch **"đánh nhanh, thắng nhanh"** | Kế hoạch **Rơ-ve** | Hoàn toàn phá sản **Kế hoạch Na-va** |
| **Ý nghĩa chiến lược** | Bảo vệ đầu não, buộc Pháp đánh lâu dài | Khai thông biên giới, **giành thế chủ động** ở Bắc Bộ | **Tạo cơ sở quyết định kí Hiệp định Giơ-ne-vơ (1954)** |

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Hiệp ước Hoa – Pháp (28/2/1946) vs Hiệp định Sơ bộ (6/3/1946):** Thỏa thuận giữa **Pháp và Trung Hoa Dân Quốc** là *Hiệp ước Hoa – Pháp (28/2/1946)*; còn thỏa thuận giữa **Việt Nam và Pháp** là *Hiệp định Sơ bộ (6/3/1946)*.

> **Dễ nhầm 2 – Vai trò của Mỹ năm 1951:** Mỹ tăng cường viện trợ tài chính, vũ khí và can thiệp sâu vào Đông Dương để giúp Pháp, nhưng **KHÔNG đưa quân viễn chinh Mỹ** trực tiếp sang chiến đấu giúp Pháp (đến 1965 trong Chiến tranh cục bộ Mỹ mới ồ ạt đưa quân viễn chinh vào miền Nam).

> **Dễ nhầm 3 – Cách đánh Điện Biên Phủ:** Chiến dịch Điện Biên Phủ là tiến công quân sự hiệp đồng binh chủng kết hợp bao vây, đánh lấn — **KHÔNG** kết hợp nổi dậy của quần chúng trong cứ điểm địch (câu Đ/S bẫy phổ biến ở ĐC Phần II Câu 6!).

---

## D. Ghi nhớ nhanh

- **22–23/9/1945:** Pháp đánh Sài Gòn → **28/2/1946:** Hoa–Pháp → **6/3/1946:** Sơ bộ → **19/12/1946:** Toàn quốc kháng chiến.
- **Đường lối 5 vế:** *Toàn dân – Toàn diện – Trường kì – Tự lực cánh sinh – Tranh thủ quốc tế*.
- **Tam giác chiến dịch:** **1947** (Phản công – phá đánh nhanh thắng nhanh) → **1950** (Tiến công đầu tiên – phá Rơ-ve – giành chủ động) → **1954** (Điện Biên Phủ – phá Na-va – kí Giơ-ne-vơ).`,
    },
    {
      id: 'ls12-bai-8',
      subject: 'lich-su-12',
      chapterId: 'ch-ls-khang-chien',
      lessonKey: 'bai-8',
      title: 'Bài 8: Cuộc kháng chiến chống Mỹ, cứu nước (1954 – 1975)',
      summary:
        'Nhiệm vụ chiến lược hai miền (Đại hội III 9/1960), Đồng khởi 1959–1960, đánh bại 3 chiến lược chiến tranh của Mỹ, Hiệp định Pa-ri 1973 và Đại thắng mùa Xuân 1975.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Lịch sử 12 – THPT Thái Phiên (20 câu TN; Đ/S C1, C5, C15; Tự luận C3 & ĐMH Tự luận C2) & SGK Lịch sử 12 – Kết nối tri thức.',
      sortOrder: 30,
      status: 'published',
      changeNote: 'Biên soạn đầy đủ theo Đề cương HK I THPT Thái Phiên & SGK KNTT',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Giai đoạn 1954 – 1960: Xây dựng miền Bắc & Phong trào Đồng khởi
- **Tình hình sau Hiệp định Giơ-ne-vơ (1954):** Đất nước tạm thời chia cắt làm hai miền:
  - **Miền Bắc** hoàn toàn giải phóng, tiến lên **xây dựng chủ nghĩa xã hội**: hoàn thành **cải cách ruộng đất (1954 – 1957)** hiện thực hóa khẩu hiệu **"người cày có ruộng"**; cải tạo quan hệ sản xuất (1958 – 1960) trên nông nghiệp, thủ công nghiệp, thương nghiệp nhỏ và công thương nghiệp tư bản tư doanh.
  - **Miền Nam** tiếp tục **cách mạng dân tộc dân chủ nhân dân**, đấu tranh chống chế độ Mỹ – Ngô Đình Diệm.
- **Phong trào Đồng khởi (1959 – 1960):**
  - Thực hiện Nghị quyết Hội nghị Trung ương 15 (1/1959), nổ ra lẻ tẻ rồi bùng lên thành cao trào tiêu biểu ở **Bến Tre (17/1/1960)**.
  - **Ý nghĩa bước ngoặt:** Chuyển cách mạng miền Nam từ **thế giữ gìn lực lượng sang thế tiến công**; dẫn tới sự ra đời của **Mặt trận Dân tộc giải phóng miền Nam Việt Nam (20/12/1960)**.
- **Đại hội đại biểu toàn quốc lần thứ III của Đảng (9/1960) tại Thủ đô Hà Nội:**
  - Cách mạng XHCN ở **miền Bắc** giữ vai trò **quyết định nhất** đối với sự phát triển của toàn bộ cách mạng cả nước (hậu phương lớn).
  - Cách mạng DTDCND ở **miền Nam** giữ vai trò **quyết định trực tiếp** đối với sự nghiệp giải phóng miền Nam (tiền tuyến lớn).

### 2. Giai đoạn 1961 – 1965: Chống "Chiến tranh đặc biệt"
- **Âm mưu Mỹ:** Dùng "người Việt đánh người Việt", quân đội Sài Gòn làm chủ lực kết hợp cố vấn, vũ khí Mỹ, lập "ấp chiến lược" và chiến thuật **"trực thăng vận", "thiết xa vận"**.
- **Thắng lợi tiêu biểu:**
  - **Chiến thắng Ấp Bắc (Mỹ Tho, 1/1963):** Mở ra khả năng đánh bại chiến thuật "trực thăng vận", "thiết xa vận", dấy lên phong trào "Thi đua Ấp Bắc, giết giặc lập công".
  - **Chính trị đô thị:** Sôi nổi các cuộc đấu tranh của **tín đồ Phật giáo**, học sinh – sinh viên, "đội quân tóc dài", góp phần làm sụp đổ chính quyền Ngô Đình Diệm (11/1963).
  - Các chiến thắng **Bình Giã (1964), An Lão, Ba Gia, Đồng Xoài (1965)** làm phá sản hoàn toàn "Chiến tranh đặc biệt".

### 3. Giai đoạn 1965 – 1968: Chống "Chiến tranh cục bộ" & Chiến tranh phá hoại lần 1
- **Tháng 8/1964 (Sự kiện "Vịnh Bắc Bộ"):** Đánh dấu Mỹ chính thức mở rộng chiến tranh phá hoại bằng không quân và hải quân ra miền Bắc.
- **Chiến tranh cục bộ (1965 – 1968):** Mỹ đưa quân viễn chinh Mỹ và quân đồng minh trực tiếp vào miền Nam.
- **Chiến thắng Vạn Tường (Quảng Ngãi, 8/1965):** Trận mở màn khẳng định tinh thần *"quyết chiến quyết thắng giặc Mỹ xâm lược"*, mở ra cao trào *"Tìm Mỹ mà đánh, lùng ngụy mà diệt"*.
- **Tổng tiến công và nổi dậy Xuân Mậu Thân (1968):**
  - Trọng tâm tiến công vào **các đô thị** trên toàn miền Nam (Sài Gòn, Huế...).
  - **Ý nghĩa bước ngoặt:** Làm lung lay ý chí xâm lược của Mỹ, buộc Mỹ phải tuyên bố "phi Mỹ hóa" chiến tranh, chấm dứt không điều kiện ném bom miền Bắc và **chấp nhận ngồi vào bàn đàm phán tại Pa-ri**.

### 4. Giai đoạn 1969 – 1973: Chống "Việt Nam hóa chiến tranh" & Hiệp định Pa-ri
- **Phạm vi:** Mỹ mở rộng chiến tranh ra **toàn Đông Dương** ("Đông Dương hóa chiến tranh").
- **Miền Bắc (1969 – 1973):** Thực hiện 3 nhiệm vụ: khôi phục và phát triển KT-XH; tiếp tục làm nghĩa vụ hậu phương lớn; đánh bại cuộc **chiến tranh phá hoại lần thứ hai** của Mỹ. *(KHÔNG còn làm cải cách ruộng đất!)*
- **Thắng lợi quyết định:**
  - Phối hợp quân dân Lào giành thắng lợi lớn trong **Chiến dịch Đường 9 – Nam Lào (1971)**.
  - **Cuộc Tiến công chiến lược năm 1972** giáng đòn mạnh vào quân đội Sài Gòn, buộc Mỹ phải "Mỹ hóa" trở lại và đàm phán thực chất hơn.
  - **Chiến thắng "Điện Biên Phủ trên không" (12 ngày đêm cuối 12/1972):** Bắn rơi nhiều pháo đài bay B-52 trên bầu trời Hà Nội – Hải Phòng, **buộc Mỹ phải quay lại bàn đàm phán và kí Hiệp định Pa-ri (27/1/1973)**.
- **Hiệp định Pa-ri (27/1/1973):** Buộc **quân Mỹ và quân đồng minh rút hết về nước** → thực hiện được mục tiêu *"đánh cho Mỹ cút"*, tạo so sánh lực lượng có lợi hẳn cho ta. Tuy nhiên chính quyền Sài Gòn (Nguyễn Văn Thiệu) tiếp tục ngang nhiên phá hoại Hiệp định, lấn chiếm vùng giải phóng.

### 5. Giai đoạn 1973 – 1975: Giải phóng hoàn toàn miền Nam
- **Chiến dịch Đường 14 – Phước Long (cuối 1974 – đầu 1975):** Thắng lợi mang tính bước ngoặt, được coi là trận **"trinh sát chiến lược"** khẳng định quân đội Sài Gòn suy yếu và Mỹ không có khả năng quay lại can thiệp bằng quân sự.
- **Tổng tiến công và nổi dậy Xuân 1975** (phương châm *"thần tốc, táo bạo, bất ngờ, chắc thắng"*), nối tiếp qua **3 chiến dịch lớn**:
  1. **Chiến dịch Tây Nguyên** (4/3 – 24/3/1975) — chuyển từ tiến công chiến lược sang tổng tiến công chiến lược.
  2. **Chiến dịch Huế – Đà Nẵng** (21/3 – 29/3/1975) — giải phóng hoàn toàn miền Trung.
  3. **Chiến dịch Hồ Chí Minh** (26/4 – 30/4/1975) — trận quyết chiến chiến lược cuối cùng giải phóng Sài Gòn – Gia Định, kết thúc toàn thắng cuộc kháng chiến chống Mỹ, cứu nước.

### 6. Nguyên nhân thắng lợi & Ý nghĩa lịch sử (Trọng tâm Tự luận)
- **Nguyên nhân:** Sự lãnh đạo sáng suốt của Đảng và Chủ tịch Hồ Chí Minh với đường lối giương cao hai ngọn cờ độc lập dân tộc và CNXH; tinh thần chiến đấu dũng cảm của nhân dân hai miền; hậu phương miền Bắc vững mạnh; tình đoàn kết ba nước Đông Dương và sự ủng hộ của Liên Xô, Trung Quốc, các nước XHCN và nhân dân tiến bộ thế giới.
- **Ý nghĩa:** Kết thúc 21 năm chống Mỹ và 30 năm chiến tranh giải phóng dân tộc (1945–1975), hoàn thành cách mạng DTDCND trong cả nước, mở ra kỉ nguyên đất nước độc lập, thống nhất đi lên CNXH; cổ vũ mạnh mẽ phong trào giải phóng dân tộc và hòa bình thế giới.

---

## B. Bảng so sánh 3 chiến lược chiến tranh của Mỹ (1961 – 1973)

| Chiến lược | Thời gian | Lực lượng chủ lực | Chiến thắng mở màn / Bước ngoặt tiêu biểu |
|---|---|---|---|
| **Chiến tranh đặc biệt** | 1961 – 1965 | Quân đội Sài Gòn + cố vấn, vũ khí Mỹ | **Ấp Bắc (1963)**; Bình Giã, An Lão, Ba Gia, Đồng Xoài |
| **Chiến tranh cục bộ** | 1965 – 1968 | Quân viễn chinh Mỹ + đồng minh + quân Sài Gòn | **Vạn Tường (8/1965)**; **Xuân Mậu Thân (1968)** → đàm phán Pa-ri |
| **Việt Nam hóa chiến tranh** | 1969 – 1973 | Quân Sài Gòn (mở rộng ra **toàn Đông Dương**) | **Đường 9 – Nam Lào (1971)**; Tiến công 1972; **ĐBP trên không (12/1972)** → kí **Hiệp định Pa-ri (1973)** |

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Vai trò 2 miền tại Đại hội III (1960):** Miền Bắc giữ vai trò **quyết định nhất** (hậu phương); miền Nam giữ vai trò **quyết định trực tiếp** (tiền tuyến). Rất nhiều câu hỏi đảo ngược hai cụm từ này!

> **Dễ nhầm 2 – Tổng thống Mỹ & chiến lược toàn cầu (1961–1968):** Chiến lược *"Phản ứng linh hoạt"* gắn với Tổng thống **Ken-nơ-đi** (tiếp nối Giôn-xơn), **KHÔNG phải Tru-man**! (Bẫy trực tiếp trong Đ/S Câu 1 Đề cương THPT Thái Phiên.)

> **Dễ nhầm 3 – Bối cảnh tháng 4/1975:** Chính quyền Sài Gòn năm 1975 do **Nguyễn Văn Thiệu** cầm đầu (Ngô Đình Diệm đã bị lật đổ từ 11/1963!). Ngoài ra, quyết tâm giải phóng Sài Gòn trong tháng 4/1975 là để **kết thúc thắng lợi hoàn toàn cuộc chiến tranh**, KHÔNG phải để "xoay chuyển bàn đàm phán".

---

## D. Ghi nhớ nhanh

- **Bắc (quyết định nhất) – Nam (quyết định trực tiếp)** tại Đại hội III (Hà Nội, 9/1960).
- **4 trận bước ngoặt quân sự – ngoại giao:** **Ấp Bắc (1963)** → **Vạn Tường (1965)** → **Mậu Thân (1968 – mở đàm phán Pa-ri)** → **ĐBP trên không (12/1972 – kí Pa-ri)** → **Phước Long (trinh sát chiến lược)**.
- **3 chiến dịch Xuân 1975:** **Tây Nguyên** → **Huế – Đà Nẵng** → **Hồ Chí Minh (30/4/1975)**.`,
    },
    {
      id: 'ls12-bai-9',
      subject: 'lich-su-12',
      chapterId: 'ch-ls-khang-chien',
      lessonKey: 'bai-9',
      title: 'Bài 9: Cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4/1975 đến nay. Một số bài học lịch sử',
      summary:
        'Bối cảnh sau 1975, bảo vệ biên giới Tây Nam (1975–1979), biên giới phía Bắc (1979–1989), chủ quyền biển đảo Hoàng Sa – Trường Sa và các bài học lịch sử từ 1945 đến nay.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Lịch sử 12 – THPT Thái Phiên (13 câu TN; Đ/S C7 trích SGK KNTT tr.55 & C16; Tự luận C4) & SGK Lịch sử 12 – Kết nối tri thức.',
      sortOrder: 40,
      status: 'published',
      changeNote: 'Biên soạn đầy đủ theo Đề cương HK I THPT Thái Phiên & SGK KNTT',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Bối cảnh đất nước ngay sau tháng 4/1975
- **Thuận lợi:** Đất nước hòa bình, độc lập, thống nhất, bước vào thời kì cả nước đi lên chủ nghĩa xã hội.
- **Khó khăn nghiêm trọng:**
  - Hậu quả chiến tranh để lại hết sức nặng nề về người, cơ sở vật chất và kinh tế.
  - Bị **Mỹ bao vây, cấm vận** kéo dài.
  - **Quan hệ Việt Nam – Trung Quốc – Cam-pu-chia** xuất hiện nhiều vấn đề phức tạp, dẫn đến trạng thái căng thẳng.

### 2. Cuộc chiến đấu bảo vệ biên giới Tây Nam (1975 – 1979)
- **Nguyên nhân:** Tập đoàn **Pôn Pốt** (Khơ-me Đỏ) ở Cam-pu-chia tiến hành xâm phạm lãnh thổ, tàn sát dã man thường dân Việt Nam dọc biên giới Tây Nam.
- **Hai giai đoạn chính (theo SGK KNTT Lịch sử 12, tr.55):**
  - *Giai đoạn 1 (30/4/1977 – 5/1/1978):* Quân Pôn Pốt tấn công nhiều tuyến biên giới; Việt Nam vừa đánh lui địch vừa nỗ lực ngoại giao tìm giải pháp hòa bình.
  - *Giai đoạn 2 (6/1/1978 – 7/1/1979):* Quân Pôn Pốt xâm lược toàn tuyến. Ngày **22/12/1978**, Pôn Pốt huy động **19 sư đoàn** tấn công quy mô lớn vào **Tây Ninh**. Thực hiện quyền tự vệ chính đáng, quân dân Việt Nam tổng phản công làm tan rã đại bộ phận quân địch.
- **Nghĩa vụ quốc tế cao cả:** **Theo yêu cầu của Mặt trận Đoàn kết dân tộc cứu nước Cam-pu-chia**, quân tình nguyện Việt Nam cùng quân dân Cam-pu-chia tiến công đánh đổ chế độ diệt chủng Pôn Pốt, giải phóng thủ đô **Phnôm Pênh ngày 7/1/1979** → bảo vệ vững chắc biên giới Tây Nam và cứu nhân dân Cam-pu-chia thoát khỏi họa diệt chủng.

### 3. Cuộc chiến đấu bảo vệ biên giới phía Bắc (1979 – 1989)
- **Bối cảnh căng thẳng Việt – Trung sau 1975:** Trung Quốc đơn phương chấm dứt viện trợ kinh tế – kĩ thuật, khiêu khích dọc biên giới phía Bắc.
- **Diễn biến:**
  - Ngày **17/2/1979:** Trung Quốc huy động lực lượng lớn tấn công dọc 6 tỉnh biên giới phía Bắc Việt Nam. Quân dân ta kiên cường chiến đấu bảo vệ lãnh thổ, buộc đối phương tuyên bố rút quân (5/3/1979).
  - Giai đoạn **1984 – 1989:** Tình hình biên giới tiếp tục căng thẳng, diễn ra các trận chiến đấu ác liệt và kéo dài nhất tại mặt trận **Vị Xuyên (Hà Giang)**.

### 4. Đấu tranh bảo vệ chủ quyền biển, đảo (Hoàng Sa, Trường Sa & thềm lục địa)
- **Hoạt động thực thi chủ quyền trên quần đảo Hoàng Sa và Trường Sa:** Đưa dân ra sinh sống trên các đảo, xây bia chủ quyền, thiết lập các ngọn đèn biển, khảo sát điều kiện tự nhiên – thổ nhưỡng, thành lập đơn vị hành chính huyện đảo, xây dựng lực lượng bảo vệ biển đảo.
- **Tháng 3/1988:** Quân đội Trung Quốc tấn công lực lượng Hải quân Việt Nam tại khu vực ba bãi đá thuộc quần đảo Trường Sa: **Gạc Ma, Cô Lin, Len Đao** (64 chiến sĩ Hải quân Việt Nam anh dũng hi sinh bảo vệ đảo Gạc Ma).
- **Từ năm 1989:** Việt Nam xây dựng hệ thống **Nhà giàn DK1** trên thềm lục địa phía Nam nhằm khẳng định, kiểm soát và bảo vệ chủ quyền vùng biển, thềm lục địa.
- **Chủ trương hiện nay:** Kiên quyết, kiên trì bảo vệ độc lập, chủ quyền bằng biện pháp **hòa bình trên cơ sở luật pháp quốc tế** (đặc biệt là Công ước LHQ về Luật Biển **UNCLOS 1982**).

### 5. Hai nhiệm vụ chiến lược hiện nay & Bài học lịch sử từ 1945 đến nay
- **Hai nhiệm vụ chiến lược:** **Xây dựng** và **bảo vệ Tổ quốc** xã hội chủ nghĩa (gắn bó mật thiết, không tách rời).
- **Các bài học lịch sử lớn (Trọng tâm Tự luận Câu 4):**
  1. Không ngừng phát huy tinh thần yêu nước của các tầng lớp nhân dân.
  2. Củng cố, tăng cường **khối đại đoàn kết toàn dân tộc**.
  3. Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân và an ninh nhân dân vững mạnh.
  4. **Kết hợp sức mạnh dân tộc với sức mạnh thời đại** (vẫn giữ nguyên giá trị sâu sắc trong thời đại hiện nay).

---

## B. Bảng hệ thống hóa 3 mặt trận bảo vệ Tổ quốc sau 1975

| Mặt trận | Thời gian | Đối tượng / Địa bàn trọng điểm | Mốc sự kiện bắt buộc nhớ |
|---|---|---|---|
| **Biên giới Tây Nam** | 1975 – 1979 | Tập đoàn Pôn Pốt; trọng điểm **Tây Ninh** & nghĩa vụ quốc tế | **22/12/1978** (19 sư đoàn đánh Tây Ninh); **7/1/1979** (giải phóng Phnôm Pênh) |
| **Biên giới phía Bắc** | 1979 – 1989 | 6 tỉnh biên giới phía Bắc; ác liệt nhất **Vị Xuyên (Hà Giang)** | **17/2/1979** (bùng nổ toàn tuyến); **1984 – 1989** (mặt trận Vị Xuyên) |
| **Biển, đảo Tổ quốc** | Sau 1975 – nay | Hoàng Sa, Trường Sa, thềm lục địa phía Nam | **3/1988** (**Gạc Ma, Cô Lin, Len Đao**); **1989** (**Nhà giàn DK1**) |

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Mặt trận Vị Xuyên (Hà Giang):** Rất nhiều câu Đúng/Sai gài bẫy ghép trận Vị Xuyên vào biên giới Tây Nam (chống Pôn Pốt) → **SAI**. **Vị Xuyên (Hà Giang)** là mặt trận ác liệt nhất ở **biên giới phía Bắc (1984–1989)**!

> **Dễ nhầm 2 – Phản ứng quốc tế năm 1979:** Cuộc chiến đấu chính nghĩa giúp nhân dân Cam-pu-chia lật đổ Pôn Pốt ban đầu bị một số thế lực bên ngoài hiểu sai, bao vây cấm vận — **KHÔNG phải** *"được toàn thể thế giới hết sức ủng hộ"* (bẫy Đ/S Câu 7b đề cương!).

> **Dễ nhầm 3 – Ba bãi đá tháng 3/1988:** Chỉ nhớ đúng bộ ba **Gạc Ma – Cô Lin – Len Đao** (KHÔNG gồm Song Tử Tây, Sinh Tồn hay Phú Quý).

> **Dễ nhầm 4 – Phân biệt Ý nghĩa với Bài học kinh nghiệm:** *"Bảo vệ vững chắc Tổ quốc XHCN, bảo vệ cuộc sống của nhân dân"* là **Ý NGHĨA** lịch sử, còn *"phát huy tinh thần yêu nước, củng cố đại đoàn kết, kết hợp sức mạnh dân tộc với thời đại"* là **BÀI HỌC KINH NGHIỆM**.

---

## D. Ghi nhớ nhanh

- **Tây Nam:** Pôn Pốt → **22/12/1978** (19 sư đoàn, Tây Ninh) → **7/1/1979** (Phnôm Pênh, theo yêu cầu Mặt trận ĐKDT cứu nước Cam-pu-chia).
- **Phía Bắc:** **17/2/1979** → **Hà Giang (Vị Xuyên 1984–1989)**.
- **Biển đảo:** **3/1988** (**Gạc Ma – Cô Lin – Len Đao**) → **1989** (**Nhà giàn DK1**).
- **2 nhiệm vụ chiến lược:** **Xây dựng** & **Bảo vệ Tổ quốc**.`,
    },
    {
      id: 'ls12-bai-4',
      subject: 'lich-su-12',
      chapterId: 'ch-ls-asean',
      lessonKey: 'bai-4',
      title: 'Bài 4: Sự ra đời và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)',
      summary:
        'Bối cảnh thành lập ASEAN (8/8/1967), Tuyên bố Băng Cốc, Hiệp ước Ba-li (1976), quá trình mở rộng từ ASEAN 5 lên ASEAN 10 và đóng góp lớn nhất của ASEAN.',
      importance: 'kien_thuc_nen',
      sourceNote:
        'Đối chiếu Đề cương HK I Lịch sử 12 – THPT Thái Phiên (TN Câu 45) & SGK Lịch sử 12 – Kết nối tri thức.',
      sortOrder: 10,
      status: 'published',
      changeNote: 'Biên soạn kiến thức nền theo SGK KNTT & 7 câu hỏi Bài 4 trong ngân hàng',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Quá trình thành lập ASEAN
- **Thời gian & địa điểm:** Ngày **8/8/1967**, tại **Băng Cốc (Thái Lan)**.
- **Văn kiện thành lập:** **Tuyên bố ASEAN (Tuyên bố Băng Cốc)**.
- **5 quốc gia sáng lập (ASEAN 5):** **In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan**.
- **Mục tiêu ban đầu:** Thúc đẩy tăng trưởng kinh tế, tiến bộ xã hội và phát triển văn hóa trong khu vực; xây dựng Đông Nam Á hòa bình, ổn định trên cơ sở tôn trọng công lí và luật pháp quốc tế.

### 2. Quá trình phát triển từ ASEAN 5 thành ASEAN 10 & Đóng góp nổi bật
- **Bước ngoặt năm 1976:** Kí **Hiệp ước Thân thiện và Hợp tác ở Đông Nam Á (Hiệp ước Ba-li, 2/1976)** xác lập các nguyên tắc cơ bản trong quan hệ giữa các nước (tôn trọng chủ quyền, không can thiệp công việc nội bộ, giải quyết tranh chấp bằng biện pháp hòa bình...).
- **Mở rộng thành viên:**
  - **1984:** Bru-nây (thành viên thứ 6).
  - **28/7/1995:** **Việt Nam** chính thức trở thành thành viên thứ **7** của ASEAN.
  - **1997:** Lào và Mi-an-ma (thành viên thứ 8, 9).
  - **4/1999:** **Cam-pu-chia** (thành viên thứ 10) → hoàn tất ý tưởng xây dựng ASEAN bao gồm toàn bộ 10 nước Đông Nam Á (**ASEAN 10**), biến Đông Nam Á từ khu vực đối đầu thành khu vực đối thoại, hợp tác.
- **Đóng góp quan trọng nhất hơn 50 năm qua:** **Xây dựng môi trường hòa bình, ổn định ở khu vực Đông Nam Á**, tạo điều kiện thuận lợi để các quốc gia thành viên hợp tác phát triển kinh tế – xã hội.

---

## B. Bảng hệ thống hóa 4 giai đoạn phát triển của ASEAN

| Giai đoạn | Đặc điểm nổi bật | Văn kiện / Mốc tiêu biểu |
|---|---|---|
| **1967 – 1976** | Khởi đầu thành lập, tổ chức còn non trẻ, hợp tác lỏng lẻo | **8/8/1967:** Tuyên bố Băng Cốc (5 nước sáng lập) |
| **1976 – 1999** | Củng cố tổ chức, mở rộng từ ASEAN 5 lên **ASEAN 10** | **2/1976:** Hiệp ước Ba-li; **28/7/1995:** Việt Nam gia nhập; **4/1999:** Cam-pu-chia |
| **1999 – 2015** | Hoàn thiện cơ cấu tổ chức, chuẩn bị thành lập Cộng đồng | **2007:** Thông qua **Hiến chương ASEAN**; Lộ trình 2009–2015 |
| **2015 – nay** | Thành lập và phát triển **Cộng đồng ASEAN** gắn kết trên 3 trụ cột | **31/12/2015:** Cộng đồng ASEAN chính thức có hiệu lực |

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Tuyên bố Băng Cốc (1967) vs Hiệp ước Ba-li (1976):** *Tuyên bố Băng Cốc* tuyên bố **thành lập** ASEAN; *Hiệp ước Ba-li (1976)* tạo **bước ngoặt phát triển** bằng việc xác lập các nguyên tắc ứng xử cơ bản giữa các nước.

> **Dễ nhầm 2 – 5 nước sáng lập:** Việt Nam, Lào, Cam-pu-chia, Mi-an-ma, Bru-nây **KHÔNG** thuộc nhóm 5 nước sáng lập năm 1967.

---

## D. Ghi nhớ nhanh

- **8/8/1967 (Băng Cốc):** 5 nước sáng lập (In-đô, Ma-lai, Phi, Xin, Thái).
- **1976 (Hiệp ước Ba-li):** Bước ngoặt nguyên tắc ứng xử.
- **28/7/1995:** Việt Nam là thành viên thứ **7** → **4/1999:** Cam-pu-chia hoàn tất **ASEAN 10**.
- **Đóng góp lớn nhất:** Xây dựng **môi trường hòa bình, ổn định** ở Đông Nam Á.`,
    },
    {
      id: 'ls12-bai-5',
      subject: 'lich-su-12',
      chapterId: 'ch-ls-asean',
      lessonKey: 'bai-5',
      title: 'Bài 5: Cộng đồng ASEAN: Từ ý tưởng đến hiện thực',
      summary:
        'Lộ trình hình thành Cộng đồng ASEAN (1997–2015), 3 trụ cột (APSC, AEC, ASCC), Tầm nhìn sau năm 2025, thách thức nội khối – bên ngoài và triển vọng.',
      importance: 'kien_thuc_nen',
      sourceNote:
        'Đối chiếu Đề cương HK I THPT Thái Phiên (TN C29; ĐMH C1, C4), tài liệu Sử 12 ASEAN.docx & SGK Lịch sử 12 – Kết nối tri thức.',
      sortOrder: 20,
      status: 'published',
      changeNote: 'Biên soạn kiến thức nền tích hợp tài liệu Sử 12 ASEAN & Đề cương THPT Thái Phiên',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Từ ý tưởng đến thành lập Cộng đồng ASEAN
- **Ý tưởng đầu tiên (1997):** Lần đầu tiên được chính thức đề xuất trong văn kiện **Tầm nhìn ASEAN 2020** (tháng 12/1997 tại Ma-lai-xi-a).
- **Cơ sở định hình (2003):** **Tuyên bố Hòa hợp ASEAN II (Tuyên bố Ba-li II)** xác định xây dựng Cộng đồng ASEAN dựa trên **3 trụ cột**.
- **Cơ sở pháp lí (2007):** Thông qua **Hiến chương ASEAN**; triển khai *Lộ trình xây dựng Cộng đồng ASEAN (2009 – 2015)*.
- **Chính thức thành lập:** Ngày **31/12/2015**, **Cộng đồng ASEAN** chính thức có hiệu lực.
- **Mục tiêu tổng quát:** Xây dựng một cộng đồng gắn kết, tự cường, hợp tác sâu rộng trên **ba trụ cột** vì hòa bình, ổn định và thịnh vượng chung *(KHÔNG xóa bỏ chủ quyền quốc gia, KHÔNG phải liên minh quân sự)*.

### 2. Ba trụ cột của Cộng đồng ASEAN
1. **Cộng đồng Chính trị – An ninh ASEAN (APSC):** Tạo dựng môi trường hòa bình, an ninh và ổn định ở khu vực; tôn trọng chủ quyền, giải quyết tranh chấp bằng biện pháp hòa bình.
2. **Cộng đồng Kinh tế ASEAN (AEC):** Hướng tới xây dựng một **thị trường đơn nhất và cơ sở sản xuất chung**, thúc đẩy lưu chuyển tự do hàng hóa, dịch vụ, đầu tư, vốn và lao động có tay nghề.
3. **Cộng đồng Văn hóa – Xã hội ASEAN (ASCC):** Lấy con người làm trung tâm, phát triển bền vững, phúc lợi xã hội và bản sắc chung; **là trụ cột gắn kết, tạo nền tảng thuận lợi cho việc xây dựng hai trụ cột còn lại**.

### 3. Cộng đồng ASEAN sau năm 2015: Thách thức & Triển vọng
- **Tầm nhìn mới:** Tại **Hội nghị Cấp cao ASEAN lần thứ 37 tại Hà Nội (2020)**, các nước thống nhất xây dựng **Tầm nhìn Cộng đồng ASEAN sau năm 2025**, mở rộng hợp tác sang **chuyển đổi số, kinh tế số, kinh tế xanh**.
- **Thách thức trong nội khối:**
  - *Chính trị:* Đa dạng về chế độ chính trị, tình hình nội bộ một số nước còn phức tạp, còn tồn tại mâu thuẫn song phương.
  - *Kinh tế:* Chênh lệch về thu nhập và trình độ phát triển giữa các nước; cơ cấu sản xuất có nhiều điểm tương đồng dẫn đến cạnh tranh xuất khẩu.
- **Thách thức từ bên ngoài:** Cạnh tranh ảnh hưởng giữa các nước lớn; diễn biến phức tạp ở **Biển Đông**; các thách thức phi truyền thống (biến đổi khí hậu, ô nhiễm môi trường, dịch bệnh).
- **Triển vọng:** Tăng cường liên kết, hợp tác sâu rộng trên cả 3 trụ cột; giữ vai trò trung tâm ở khu vực, mở rộng quan hệ đối ngoại với nhiều đối tác lớn, vị thế quốc tế ngày càng cao.

---

## B. Bảng hệ thống hóa 3 trụ cột & Phân biệt thách thức

| Trụ cột | Viết tắt | Trọng tâm hợp tác |
|---|---|---|
| **Chính trị – An ninh** | APSC | Hòa bình, an ninh, ổn định, không can thiệp, giải quyết tranh chấp hòa bình |
| **Kinh tế** | AEC | Thị trường đơn nhất & cơ sở sản xuất chung; tự do hóa hàng hóa – dịch vụ – đầu tư |
| **Văn hóa – Xã hội** | ASCC | Hướng về con người, an sinh xã hội, bản sắc khu vực; **gắn kết 2 trụ cột còn lại** |

| Nhóm thách thức | Biểu hiện cụ thể |
|---|---|
| **Nội khối** | Chênh lệch trình độ phát triển & thu nhập; đa dạng chế độ chính trị; cạnh tranh xuất khẩu do tương đồng sản xuất |
| **Bên ngoài** | Cạnh tranh chiến lược của các nước lớn; vấn đề Biển Đông; biến đổi khí hậu, dịch bệnh, ô nhiễm môi trường |

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Bản chất Cộng đồng ASEAN:** ASEAN **KHÔNG** thành lập liên minh quân sự thống nhất, **KHÔNG** có đồng tiền chung (khác EU) và **KHÔNG** xóa bỏ chủ quyền hay biên giới quốc gia thành viên.

> **Dễ nhầm 2 – Nội khối vs Bên ngoài:** "Chênh lệch trình độ phát triển" và "đa dạng chế độ chính trị" là thách thức **NỘI KHỐI**; "cạnh tranh các nước lớn", "biến đổi khí hậu", "dịch bệnh toàn cầu" là thách thức **BÊN NGOÀI**.

---

## D. Ghi nhớ nhanh

- **1997 (Tầm nhìn ASEAN 2020):** Đề xuất ý tưởng → **2015 (31/12/2015):** Chính thức thành lập → **2020 (HN 37 Hà Nội):** Tầm nhìn sau 2025.
- **3 trụ cột:** **Chính trị – An ninh (APSC)** · **Kinh tế (AEC)** · **Văn hóa – Xã hội (ASCC)**.`,
    },
    {
      id: 'ls12-bai-10',
      subject: 'lich-su-12',
      chapterId: 'ch-ls-doi-moi',
      lessonKey: 'bai-10',
      title: 'Bài 10: Khái quát về công cuộc Đổi mới từ năm 1986 đến nay',
      summary:
        'Bối cảnh Đại hội VI (12/1986), đường lối đổi mới lấy kinh tế làm trọng tâm và 3 giai đoạn phát triển (1986–1995, 1996–2006, 2006–nay).',
      importance: 'mo_rong',
      sourceNote:
        'Lưu ý phạm vi: Đề cương HK I THPT Thái Phiên chỉ liên hệ Câu 15 (APEC); bài biên soạn chuẩn theo SGK Lịch sử 12 – KNTT để khớp 20 câu Bài 10 trong ngân hàng và chuẩn bị HK II.',
      sortOrder: 10,
      status: 'published',
      changeNote: 'Biên soạn đầy đủ theo SGK KNTT, ghi rõ nhãn mở rộng so với Đề cương HK I',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Bối cảnh và khởi đầu Đổi mới tại Đại hội VI (12/1986)
- **Bối cảnh trong nước:** Sau 10 năm xây dựng đất nước (1975–1986), Việt Nam lâm vào **khủng hoảng kinh tế – xã hội trầm trọng**, lạm phát phi mã, đời sống nhân dân hết sức khó khăn → đòi hỏi cấp bách phải đổi mới.
- **Bối cảnh thế giới:** Cách mạng khoa học – kĩ thuật phát triển mạnh, xu thế toàn cầu hóa; Liên Xô và các nước XHCN Đông Âu bước vào khủng hoảng.
- **Nguyên tắc xuyên suốt của đường lối Đổi mới:**
  - Đổi mới **toàn diện, đồng bộ** nhưng lấy **đổi mới kinh tế làm trọng tâm**, từng bước đổi mới chính trị.
  - Đổi mới **KHÔNG phải thay đổi mục tiêu chủ nghĩa xã hội**, mà làm cho mục tiêu đó thực hiện có hiệu quả hơn; kiên định độc lập dân tộc gắn liền với CNXH.

### 2. Ba giai đoạn của công cuộc Đổi mới (theo SGK Lịch sử 12 – KNTT)
1. **Giai đoạn khởi đầu Đổi mới (1986 – 1995) — mở đầu từ Đại hội VI (12/1986):**
   - **Cơ chế quản lí kinh tế:** Xóa bỏ cơ chế tập trung quan liêu, bao cấp → chuyển sang **kinh tế hàng hóa nhiều thành phần** vận hành theo cơ chế thị trường có sự quản lí của Nhà nước.
   - **Ba chương trình kinh tế lớn:** *Lương thực – thực phẩm, Hàng tiêu dùng, Hàng xuất khẩu*.
   - **Đối ngoại:** Thực hiện phương châm đa phương hóa, đa dạng hóa, *"Việt Nam muốn là bạn với tất cả các nước trong cộng đồng thế giới"*; phá thế bao vây cấm vận (bình thường hóa quan hệ với Trung Quốc 1991, Mỹ 1995; gia nhập ASEAN 1995).
2. **Giai đoạn đẩy mạnh CNH, HĐH và hội nhập kinh tế quốc tế (1996 – 2006) — mở đầu từ Đại hội VIII (6/1996):**
   - **Tiền đề quan trọng nhất:** Đất nước đã **ra khỏi cuộc khủng hoảng kinh tế – xã hội** kéo dài.
   - Xác định **giáo dục – đào tạo cùng khoa học – công nghệ là quốc sách hàng đầu**.
   - **Hội nhập kinh tế khu vực và quốc tế:** Chính thức gia nhập **Diễn đàn Hợp tác kinh tế châu Á – Thái Bình Dương (APEC, 1998)**, kí Hiệp định Thương mại song phương Việt Nam – Hoa Kỳ (2000).
3. **Giai đoạn tiếp tục đẩy mạnh CNH, HĐH và hội nhập quốc tế sâu rộng (2006 – nay) — mở đầu từ Đại hội X (4/2006):**
   - Gia nhập **Tổ chức Thương mại Thế giới (WTO, 2007)**, tham gia nhiều hiệp định thương mại tự do thế hệ mới.
   - **Bước phát triển mới về tư duy đối ngoại:** Chuyển từ *"hội nhập kinh tế quốc tế"* sang **"hội nhập quốc tế toàn diện, sâu rộng"** trên nhiều lĩnh vực (kinh tế, chính trị, quốc phòng, văn hóa, xã hội...).
   - **Đổi mới chính trị:** Xây dựng và hoàn thiện **Nhà nước pháp quyền XHCN** của nhân dân, do nhân dân, vì nhân dân; phát huy dân chủ và sức mạnh đại đoàn kết toàn dân.

---

## B. Bảng so sánh 3 giai đoạn của công cuộc Đổi mới

| Giai đoạn | Đại hội mở đầu | Nội dung trọng tâm | Mốc đối ngoại / Hội nhập nổi bật |
|---|---|---|---|
| **1986 – 1995** | **Đại hội VI** (12/1986) | Khởi đầu Đổi mới; xóa bao cấp; **3 chương trình KT lớn** | Phá bao vây cấm vận; gia nhập **ASEAN (1995)**; bình thường hóa với Mỹ (1995) |
| **1996 – 2006** | **Đại hội VIII** (6/1996) | Đẩy mạnh **CNH, HĐH**; GD–ĐT & KH–CN là quốc sách hàng đầu | Gia nhập **APEC (1998)**; Hiệp định Thương mại Việt – Mỹ (2000) |
| **2006 – nay** | **Đại hội X** (4/2006) | Tiếp tục CNH, HĐH; **hội nhập quốc tế toàn diện, sâu rộng** | Gia nhập **WTO (2007)**; các FTA thế hệ mới |

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Tổ chức liên kết kinh tế châu Á – Thái Bình Dương (Câu 15 Đề cương):** Đó là **APEC** (không phải AFTA — khu vực mậu dịch tự do ASEAN, cũng không phải ASEM — diễn đàn Á – Âu hay WTO — toàn cầu).

> **Dễ nhầm 2 – Trọng tâm đổi mới:** Trọng tâm là **đổi mới kinh tế**, KHÔNG phải ưu tiên đổi mới chính trị trước rồi mới làm kinh tế, cũng KHÔNG đổi mới kinh tế tách rời chính trị.

---

## D. Ghi nhớ nhanh

- **3 cột mốc Đại hội:** **ĐH VI (1986)** Khởi đầu → **ĐH VIII (1996)** Đẩy mạnh CNH–HĐH → **ĐH X (2006)** Hội nhập toàn diện, sâu rộng.
- **3 chương trình KT lớn (ĐH VI):** *Lương thực – thực phẩm · Hàng tiêu dùng · Hàng xuất khẩu*.
- **Chuỗi hội nhập:** **ASEAN (1995)** → **APEC (1998)** → **WTO (2007)**.`,
    },
    {
      id: 'ls12-bai-1-2-nen',
      subject: 'lich-su-12',
      chapterId: 'ch-ls-the-gioi-nen',
      lessonKey: null,
      title: 'Bổ trợ nền tảng: Liên hợp quốc & Trật tự hai cực I-an-ta (Bài 1 – Bài 2)',
      summary:
        'Tóm tắt nhanh các mốc Liên hợp quốc và Trật tự hai cực I-an-ta xuất hiện ở 5 câu nhận biết trong Đề cương PDF HK I (đang ở trạng thái Reviewed chờ Admin quyết định công khai).',
      importance: 'kien_thuc_nen',
      sourceNote:
        'Tổng hợp đối chiếu 5 câu nhận biết rải rác trong Đề cương PDF HK I THPT Thái Phiên (C6, C8, C18, C31, C48; ĐMH C2, C3). Hiện để trạng thái Reviewed vì ngân hàng 100 câu chỉ tập trung Bài 4–10.',
      sortOrder: 10,
      status: 'reviewed',
      changeNote: 'Đã rà soát nội dung nền Bài 1–2; chờ Admin duyệt nếu muốn công khai cho học sinh',
      contentMd: `## A. Kiến thức nền cần biết (từ các câu nhận biết trong Đề cương PDF)

- **Ngày 24/10/1945:** Tổ chức **Liên hợp quốc (LHQ)** chính thức được thành lập khi Hiến chương LHQ có hiệu lực.
- **Thành viên LHQ hiện nay:** **193 quốc gia thành viên** (Việt Nam gia nhập năm 1977).
- **Hội đồng Bảo an LHQ:** Cơ quan chịu trách nhiệm chính trong việc duy trì **hòa bình và an ninh quốc tế**.
- **Trật tự hai cực I-an-ta:** Được hình thành chủ yếu trên cơ sở các quyết định của **Hội nghị I-an-ta (2/1945)** và những thỏa thuận sau đó (trong đó có Hội nghị Pôt-xđam 7/1945).
- **Xu hướng hòa hoãn Đông – Tây:** Năm **1972**, Liên Xô và Mỹ đạt thỏa thuận bước đầu về hạn chế vũ khí chiến lược (SALT I) và tiến hành cuộc gặp gỡ cấp cao đầu tiên.`,
    },

    // ==================== ĐỊA LÍ 12 LESSONS ====================
    {
      id: 'dl12-lao-dong',
      subject: 'dia-ly-12',
      chapterId: 'ch-dl-dan-cu',
      lessonKey: 'dia-lao-dong',
      title: 'Chủ đề 1: Lao động và việc làm ở nước ta',
      summary:
        'Đặc điểm nguồn lao động, chuyển dịch cơ cấu sử dụng lao động theo ngành – thành phần kinh tế – lãnh thổ, vấn đề việc làm và công thức tính tỉ lệ lao động.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Địa lí 12 – THPT Thái Phiên (Phần I C1–C3; Phần III C1 — số liệu năm 2023) & Chương trình GDPT 2018 Địa lí 12. (Lưu ý: đề cương không in tên bộ SGK.)',
      sortOrder: 10,
      status: 'published',
      changeNote: 'Biên soạn theo Đề cương HK I Địa lí 12 THPT Thái Phiên',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Đặc điểm nguồn lao động Việt Nam
- **Quy mô dồi dào, số lượng ngày càng tăng:** Theo số liệu đề cương THPT Thái Phiên, năm **2023** dân số nước ta là **100,3 triệu người**, lực lượng lao động đạt **51,3 triệu người** (chiếm **51,1%** tổng dân số).
- **Chất lượng ngày càng tăng lên:** Người lao động cần cù, sáng tạo, có kinh nghiệm sản xuất nông – lâm – ngư nghiệp và khả năng tiếp thu nhanh khoa học kĩ thuật; trình độ học vấn và chuyên môn kĩ thuật không ngừng cải thiện.
- **Hạn chế cần khắc phục:**
  - Tỉ lệ lao động đã qua đào tạo có bằng cấp, chứng chỉ còn thấp (**chưa chiếm phần lớn**).
  - Thể lực, tác phong công nghiệp và kỉ luật lao động còn hạn chế.
  - **Phân bố không đều** giữa các vùng; **phần lớn lao động vẫn tập trung ở khu vực nông thôn** (không phải thành thị).

### 2. Chuyển dịch cơ cấu sử dụng lao động
- **Theo ngành kinh tế:** Giảm tỉ trọng lao động nông – lâm – thủy sản; tăng tỉ trọng lao động trong **công nghiệp – xây dựng** và **dịch vụ** (phù hợp quá trình CNH–HĐH).
- **Theo thành phần kinh tế:** Khu vực **ngoài Nhà nước** thu hút tỉ trọng lao động lớn nhất; khu vực **có vốn đầu tư nước ngoài (FDI)** tăng nhanh tỉ trọng; khu vực Nhà nước giảm tỉ trọng.
- **Theo thành thị và nông thôn:** Tỉ trọng lao động thành thị tăng dần nhưng lao động nông thôn vẫn chiếm tỉ trọng cao hơn.

### 3. Vấn đề việc làm và giải pháp
- **Thực trạng:** Do lao động đông, cơ cấu kinh tế chuyển dịch chưa theo kịp tốc độ tăng lao động nên ở **nông thôn** phổ biến tình trạng **thiếu việc làm** (do tính mùa vụ), còn ở **thành thị** tỉ lệ **thất nghiệp** thường cao hơn.
- **Giải pháp căn bản:** Phát triển kinh tế, đa dạng hóa các ngành nghề sản xuất – dịch vụ; đẩy mạnh **đào tạo nghề** gắn với nhu cầu thị trường; hoàn thiện hệ thống dịch vụ việc làm và mở rộng xuất khẩu lao động.

---

## B. Bảng hệ thống hóa & Công thức tính toán

| Khía cạnh | Đặc điểm ĐÚNG cần nhớ | Nhận định SAI thường gặp trong trắc nghiệm |
|---|---|---|
| **Quy mô & tăng trưởng** | Dồi dào, số lượng ngày càng tăng (51,3 triệu năm 2023) | Quy mô nhỏ / đang giảm nhanh |
| **Chất lượng** | Ngày càng tăng lên; tiếp thu nhanh KHKT | Phần lớn đã qua đào tạo; tác phong công nghiệp rất cao |
| **Phân bố** | Không đều giữa các vùng; **phần lớn ở nông thôn** | Phân bố đều; phần lớn tập trung ở thành thị |
| **Thành phần kinh tế** | **Ngoài Nhà nước** chiếm tỉ trọng lao động lớn nhất | Kinh tế Nhà nước / FDI thu hút nhiều lao động nhất |

> **Công thức tính (Phần III Câu 1 Đề cương):**
> \`Tỉ lệ lao động (%) = (Lực lượng lao động / Tổng dân số) × 100\`
> *Ví dụ năm 2023:* \`(51,3 / 100,3) × 100 = 51,1%\` (làm tròn 1 chữ số thập phân).

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – "Chất lượng tăng" vs "Phần lớn đã qua đào tạo":** Lao động nước ta có **chất lượng ngày càng tăng** là **ĐÚNG**, nhưng nói *"phần lớn đã qua đào tạo"* là **SAI** vì tỉ lệ có bằng cấp, chứng chỉ hiện mới dưới 30%.

> **Dễ nhầm 2 – Phân bố nông thôn vs thành thị:** Dù đô thị hóa tăng nhanh, **phần lớn** nguồn lao động nước ta vẫn đang ở **nông thôn**.

---

## D. Ghi nhớ nhanh

- **3 từ khóa ưu thế:** *Dồi dào – Tăng nhanh – Chất lượng tăng lên*.
- **3 từ khóa hạn chế:** *Qua đào tạo còn thấp – Phân bố không đều – Tác phong CN hạn chế*.
- **Mốc 2023 (Đề cương):** Dân số **100,3 triệu** · Lao động **51,3 triệu** (**51,1%**).`,
    },
    {
      id: 'dl12-do-thi-hoa',
      subject: 'dia-ly-12',
      chapterId: 'ch-dl-dan-cu',
      lessonKey: 'dia-do-thi-hoa',
      title: 'Chủ đề 2: Đô thị hóa ở nước ta',
      summary:
        'Đặc điểm quá trình đô thị hóa, tỉ lệ dân thành thị (số liệu 2024), phân bố mạng lưới đô thị, ảnh hưởng tích cực – tiêu cực và công thức tính.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Địa lí 12 – THPT Thái Phiên (Phần I C4–C6; Phần III C6 — số liệu năm 2024) & Chương trình GDPT 2018 Địa lí 12.',
      sortOrder: 20,
      status: 'published',
      changeNote: 'Biên soạn theo Đề cương HK I Địa lí 12 THPT Thái Phiên',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Đặc điểm đô thị hóa ở nước ta
- **Số dân thành thị và tỉ lệ dân thành thị tăng liên tục:** Theo số liệu đề cương THPT Thái Phiên năm **2024**, số dân thành thị đạt **39,0 triệu người**, chiếm **38,5%** tổng dân số (tổng dân số ≈ **101 triệu người**).
- **Tỉ lệ dân thành thị vẫn còn thấp** so với mức trung bình của thế giới và nhiều nước trong khu vực (dân nông thôn vẫn chiếm trên 61%).
- **Trình độ đô thị hóa còn thấp** so với yêu cầu phát triển; hạ tầng ở nhiều đô thị chưa theo kịp tốc độ tăng dân số.
- **Số lượng đô thị tăng và chức năng đô thị thay đổi:** Từ đô thị hành chính – thương mại đơn thuần sang **đô thị đa chức năng** (công nghiệp, dịch vụ, tài chính, khoa học – công nghệ, du lịch...).
- **Phân bố đô thị không đều:** Tập trung nhiều ở các đồng bằng lớn, vùng ven biển và **Đông Nam Bộ** (vùng có tỉ lệ dân thành thị cao nhất cả nước); thưa hơn ở vùng núi cao.
- **Phân loại đô thị:** Chia thành 6 loại (loại đặc biệt và loại I đến loại V), trong đó chỉ có **2 đô thị loại đặc biệt** là **Hà Nội** và **Thành phố Hồ Chí Minh**.

### 2. Ảnh hưởng của đô thị hóa đến phát triển kinh tế – xã hội
- **Tích cực:**
  - **Tạo ra động lực tăng trưởng kinh tế mạnh mẽ**, đóng góp lớn vào GDP và ngân sách Nhà nước.
  - Thúc đẩy chuyển dịch cơ cấu kinh tế và cơ cấu lao động theo hướng công nghiệp, dịch vụ.
  - Hình thành thị trường tiêu thụ rộng lớn, thu hút mạnh vốn đầu tư (FDI) và lan tỏa lối sống văn minh, hiện đại.
- **Tiêu cực / Thách thức:** Nếu phát triển thiếu đồng bộ với hạ tầng sẽ gây sức ép lớn về **ùn tắc giao thông, ngập úng, ô nhiễm môi trường, quá tải nhà ở, y tế, giáo dục** và giải quyết việc làm.

---

## B. Bảng hệ thống hóa & Công thức tính toán

| Tiêu chí | Thực trạng ở Việt Nam hiện nay | Bẫy trắc nghiệm cần tránh |
|---|---|---|
| **Tỉ lệ dân thành thị** | Tăng liên tục (**38,5%** năm 2024), nhưng **còn thấp** so với thế giới | "Lớn hơn rất nhiều so với nông thôn" / "không đổi" |
| **Số lượng & chức năng** | Số lượng tăng; **chức năng đô thị thay đổi** theo hướng đa dạng | "Số lượng cố định" / "đều chỉ là trung tâm du lịch" |
| **Đô thị loại đặc biệt** | Chỉ có **2 đô thị**: Hà Nội và TP. Hồ Chí Minh | "Chủ yếu là đô thị loại đặc biệt" |
| **Vai trò kinh tế** | **Tạo động lực tăng trưởng kinh tế**, thu hút đầu tư | "Làm chậm chuyển dịch cơ cấu kinh tế" |

> **Công thức tính (Phần III Câu 6 Đề cương):**
> \`Tổng số dân = Số dân thành thị / Tỉ lệ dân thành thị\`
> *Ví dụ năm 2024:* \`39,0 / 38,5% = 39,0 / 0,385 ≈ 101,3 → 101 triệu người\`.

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Tỉ lệ tăng nhanh vs Mức hiện tại còn thấp:** Tỉ lệ dân thành thị nước ta **tăng liên tục**, nhưng xét mặt bằng chung vẫn **còn thấp** so với thế giới và vẫn nhỏ hơn tỉ lệ dân nông thôn (38,5% < 61,5%).

> **Dễ nhầm 2 – Phân bố đô thị:** Vùng có **tỉ lệ dân thành thị cao nhất** là **Đông Nam Bộ** (hạt nhân TP.HCM), không phải Đồng bằng sông Hồng hay Trung du và miền núi phía Bắc.

---

## D. Ghi nhớ nhanh

- **3 đặc trưng cốt lõi:** *Tỉ lệ tăng nhưng còn thấp · Chức năng thay đổi đa dạng · Động lực tăng trưởng kinh tế*.
- **2 đô thị đặc biệt:** **Hà Nội** & **TP. Hồ Chí Minh**.
- **Mốc 2024 (Đề cương):** Dân thành thị **39,0 triệu** · Tỉ lệ **38,5%** · Tổng dân số **~101 triệu**.`,
    },
    {
      id: 'dl12-co-cau-kinh-te',
      subject: 'dia-ly-12',
      chapterId: 'ch-dl-nong-lam-thuy',
      lessonKey: 'dia-co-cau-kinh-te',
      title: 'Chủ đề 3: Chuyển dịch cơ cấu kinh tế',
      summary:
        'Ý nghĩa chuyển dịch theo hướng CNH–HĐH (4 trục: Kinh tế – Xã hội – Môi trường – Hội nhập), chuyển dịch theo ngành – thành phần kinh tế – lãnh thổ và số liệu GDP 2022–2024.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Địa lí 12 – THPT Thái Phiên (Phần I C7–C9; Phần II C6 [TCTK 2023]; Phần III C5 [2024]; Đáp án Tự luận C3).',
      sortOrder: 10,
      status: 'published',
      changeNote: 'Biên soạn bám sát Đề cương & Đáp án Tự luận Câu 3 THPT Thái Phiên',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Ý nghĩa của chuyển dịch cơ cấu kinh tế theo hướng CNH – HĐH (Trọng tâm Tự luận Câu 3)
1. **Về kinh tế:** Khai thác và sử dụng hiệu quả các nguồn lực (tài nguyên, lao động, vốn), đẩy mạnh ứng dụng khoa học – công nghệ, thúc đẩy tăng trưởng kinh tế bền vững.
2. **Về xã hội:** Nâng cao trình độ người lao động, tạo nhiều việc làm, tăng thu nhập và nâng cao chất lượng cuộc sống dân cư.
3. **Về môi trường:** Góp phần sử dụng tiết kiệm tài nguyên, giảm ô nhiễm, bảo vệ môi trường hướng tới phát triển bền vững.
4. **Về hội nhập:** Nâng cao năng lực cạnh tranh quốc gia, tham gia sâu hơn vào chuỗi giá trị toàn cầu và đẩy mạnh hội nhập kinh tế quốc tế.

### 2. Chuyển dịch theo 3 hướng cơ bản
- **Chuyển dịch cơ cấu NGÀNH kinh tế:**
  - *Xu hướng chung:* Giảm tỉ trọng khu vực **nông – lâm – thủy sản** (năm 2024 chiếm **11,9%** trong tổng GDP **11 512 nghìn tỉ đồng** [Đề cương]); **tăng tỉ trọng công nghiệp – xây dựng** và **dịch vụ**.
  - *Trong nội bộ từng khu vực:* Nông – lâm – thủy sản giảm tỉ trọng nông nghiệp, **tăng tỉ trọng thủy sản**; Công nghiệp tăng **chế biến, chế tạo**, giảm khai khoáng; Dịch vụ phát triển mạnh các ngành tri thức, tài chính, logistics, viễn thông, du lịch.
  - *Động lực từ tốc độ tăng trưởng (Số liệu TCTK 2023 trong Đề cương):* Năm **2022**, GDP tăng **8,02%**, trong đó Dịch vụ (**9,99%**) và Công nghiệp – xây dựng (**8,10%**) tăng nhanh vượt trội so với Nông – lâm – ngư nghiệp (**3,36%**).
- **Chuyển dịch cơ cấu THÀNH PHẦN KINH TẾ:**
  - **Kinh tế Nhà nước:** Tỉ trọng giảm nhưng luôn giữ **vai trò chủ đạo, định hướng** phát triển, nắm giữ các ngành then chốt.
  - **Kinh tế ngoài Nhà nước:** Chiếm **tỉ trọng lớn nhất trong GDP**, năng động và thu hút nhiều lao động nhất.
  - **Kinh tế có vốn đầu tư nước ngoài (FDI):** Tăng nhanh tỉ trọng, có vai trò đặc biệt quan trọng trong **thu hút vốn nước ngoài, chuyển giao công nghệ và thúc đẩy xuất khẩu**.
- **Chuyển dịch cơ cấu LÃNH THỔ:**
  - Hình thành các **vùng kinh tế – xã hội**, **vùng động lực / vùng kinh tế trọng điểm**, **vùng chuyên canh nông nghiệp**, **khu công nghiệp tập trung** và **khu kinh tế ven biển**.

---

## B. Bảng phân biệt 3 loại chuyển dịch & Số liệu đề cương

| Loại chuyển dịch | Từ khóa nhận diện nhanh trong câu hỏi trắc nghiệm |
|---|---|
| **Theo NGÀNH** | Giảm tỉ trọng NLTS; **tăng tỉ trọng CN–XD và Dịch vụ**; tăng chế biến, chế tạo; tăng thủy sản |
| **Theo THÀNH PHẦN** | **Kinh tế Nhà nước** (chủ đạo, định hướng); **Ngoài Nhà nước** (tỉ trọng GDP lớn nhất); **FDI** (vốn, công nghệ, xuất khẩu) |
| **Theo LÃNH THỔ** | **Vùng chuyên canh**, **khu công nghiệp tập trung**, **vùng kinh tế trọng điểm**, vùng động lực |

**Bảng tốc độ tăng trưởng GDP năm 2022** *(Nguồn: Tổng cục Thống kê Việt Nam, NXB Thống kê, 2023 — Đề cương Phần II Câu 6)*:

| Chỉ tiêu | Tổng GDP | Nông, lâm, ngư nghiệp | Công nghiệp – xây dựng | Dịch vụ |
|---|---:|---:|---:|---:|
| **Tốc độ tăng trưởng (%)** | **8,02** | 3,36 | 8,10 | **9,99** |

> **Công thức tính (Phần III Câu 5 Đề cương):**
> \`Giá trị GDP ngành = Tổng GDP × Tỉ trọng ngành (%)\`
> *Ví dụ năm 2024:* \`11 512 × 11,9% = 1 369,928 ≈ 1 370 nghìn tỉ đồng\`.

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Biểu hiện chuyển dịch NGÀNH vs LÃNH THỔ (Phần I Câu 8):** "Mở rộng vùng chuyên canh", "hình thành khu công nghiệp tập trung", "vùng kinh tế trọng điểm" đều thuộc **chuyển dịch LÃNH THỔ** — chỉ *"tăng tỉ trọng công nghiệp và xây dựng"* mới thuộc **chuyển dịch NGÀNH**!

> **Dễ nhầm 2 – "Vai trò chủ đạo" vs "Tỉ trọng lớn nhất":** Trong GDP, **Kinh tế Nhà nước** giữ **vai trò chủ đạo, định hướng**, nhưng **Kinh tế ngoài Nhà nước** mới chiếm **tỉ trọng lớn nhất**!

> **Dễ nhầm 3 – Giảm tỉ trọng ≠ Mất vai trò:** Nông – lâm – thủy sản giảm tỉ trọng (và tăng trưởng 3,36% năm 2022 thấp hơn CN–XD, Dịch vụ) nhưng giá trị tuyệt đối vẫn tăng và vẫn là trụ đỡ bảo đảm an ninh lương thực, xuất khẩu.

---

## D. Ghi nhớ nhanh

- **4 trụ ý nghĩa CNH–HĐH:** *Kinh tế · Xã hội · Môi trường · Hội nhập*.
- **3 thành phần KT:** *Nhà nước = Chủ đạo* · *Ngoài Nhà nước = Tỉ trọng lớn nhất* · *FDI = Vốn + Công nghệ + Xuất khẩu*.`,
    },
    {
      id: 'dl12-nong-nghiep',
      subject: 'dia-ly-12',
      chapterId: 'ch-dl-nong-lam-thuy',
      lessonKey: 'dia-nong-nghiep',
      title: 'Chủ đề 4: Phát triển nông nghiệp & Tổ chức lãnh thổ nông nghiệp (Trang trại)',
      summary:
        'Ngành trồng trọt (lúa 2017–2024, cây CN hằng năm vs lâu năm), ngành chăn nuôi, kinh tế trang trại và bộ công thức tính năng suất – bình quân lúa.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Địa lí 12 – THPT Thái Phiên (Phần I C10–C15, C22–C23; Phần II C3; Phần III C3, C7, C8 [TCTK 2011, 2025]; Tự luận C5 [Cục Thống kê 2025]).',
      sortOrder: 20,
      status: 'published',
      changeNote: 'Biên soạn bám sát Đề cương & Đáp án Tự luận Câu 5 THPT Thái Phiên',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Ngành trồng trọt
- **Vị trí & xu hướng:** Là ngành sản xuất chính trong nông nghiệp nhưng tỉ trọng trong giá trị sản xuất nông nghiệp đang **giảm dần** (tỉ trọng chăn nuôi tăng lên); tiến mạnh lên **sản xuất hàng hóa tập trung**, ứng dụng KH–CN, tham gia chuỗi giá trị toàn cầu.
- **Cơ cấu cây trồng:**
  - **Cây lương thực** (chủ yếu là **lúa**) chiếm **tỉ trọng lớn nhất trong cơ cấu diện tích trồng trọt**, dù tỉ trọng diện tích đang giảm dần để nhường chỗ cho cây ăn quả và cây công nghiệp giá trị cao.
  - **Cây công nghiệp hằng năm:** **Mía, lạc, đậu tương, thuốc lá, bông, đay, cói...**
  - **Cây công nghiệp lâu năm:** **Cà phê, cao su, hồ tiêu, điều, chè, dừa...**
- **Tình hình sản xuất lúa giai đoạn 2017 – 2024 (Trọng tâm Tự luận Câu 5):**
  - *Nhận xét:* **Diện tích giảm liên tục** (7,7 → 7,1 triệu ha), nhưng **sản lượng nhìn chung tăng** (42,7 → 43,5 triệu tấn) và **năng suất lúa tăng mạnh** (năm 2024 đạt **~61 tạ/ha**, trong đó vụ Đông Xuân ~68,8 tạ/ha cao hơn vụ Hè Thu ~58,4 tạ/ha tới **10,4 tạ/ha**).
  - *Giải thích:* Diện tích giảm do **chuyển đổi mục đích sử dụng đất** và **chuyển đổi cơ cấu cây trồng**; năng suất và sản lượng tăng nhờ **đẩy mạnh thâm canh, ứng dụng KHKT và sử dụng giống lúa mới**.

### 2. Ngành chăn nuôi
- **Xu hướng phát triển chung:** **Tiến mạnh lên sản xuất hàng hóa**, tỉ trọng ngày càng tăng trong giá trị nông nghiệp.
- **Chăn nuôi gia súc** (lợn, bò thịt, bò sữa...): **Phát triển mạnh hình thức trang trại**, ứng dụng công nghệ, gắn với chế biến và kiểm soát dịch bệnh.
- **Chăn nuôi gia cầm:** Phát triển rộng ở cả quy mô trang trại và hộ gia đình, **chịu sự tác động rõ rệt của nhân tố thị trường**.

### 3. Tổ chức lãnh thổ nông nghiệp – Kinh tế trang trại
- **Vai trò:** Góp phần tạo khối lượng nông sản hàng hóa tập trung quy mô lớn, thuận lợi áp dụng KHKT.
- **Cơ cấu loại hình trang trại cả nước:** **Trang trại chăn nuôi** chiếm **tỉ trọng lớn nhất** trong tổng số trang trại nông nghiệp của nước ta.
- **Phân bố theo vùng:** **Đồng bằng sông Hồng** là vùng có **số lượng trang trại chăn nuôi nhiều nhất** cả nước *(trong khi Đồng bằng sông Cửu Long nổi bật về trang trại nuôi trồng thủy sản)*.

---

## B. Bảng hệ thống hóa, Số liệu & Công thức tính toán

**1. Phân biệt cây công nghiệp hằng năm & lâu năm:**

| Nhóm cây | Cây tiêu biểu (thường ra thi) |
|---|---|
| **Cây công nghiệp hằng năm** | **Mía**, **lạc**, đậu tương, **thuốc lá**, bông |
| **Cây công nghiệp lâu năm** | **Cà phê**, **cao su**, **hồ tiêu**, **dừa**, điều, chè |

**2. Diện tích và sản lượng lúa 2017 – 2024** *(Nguồn: Cục Thống kê Việt Nam, 2025 — Tự luận Câu 5)*:

| Chỉ tiêu | 2017 | 2019 | 2020 | 2024 |
|---|---:|---:|---:|---:|
| Diện tích lúa (triệu ha) | 7,7 | 7,5 | 7,3 | **7,1** |
| Sản lượng lúa (triệu tấn) | 42,7 | 43,5 | 42,8 | **43,5** |

**3. Công thức tính nhanh (Phần III Câu 3, 7, 8 Đề cương):**
- \`Năng suất (tạ/ha) = (Sản lượng [nghìn tấn] × 10) / Diện tích [nghìn ha]\` *(1 tấn = 10 tạ)*.
  - *Năm 2024:* \`(43 497,7 × 10) / 7 119,3 ≈ 61 tạ/ha\`.
  - *Đông Xuân vs Hè Thu 2024:* \`68,83 - 58,44 = 10,4 tạ/ha\`.
- \`Bình quân lúa/người (kg/người) = (Sản lượng [nghìn tấn] × 1 000) / Dân số [nghìn người]\` *(1 tấn = 1 000 kg)*.
  - *2010 → 2024:* \`459,48 - 429,00 = giảm 30,5 kg/người\`.

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Cây DỪA và HỒ TIÊU:** Rất hay bị nhầm sang cây ăn quả hoặc cây hằng năm → trong Địa lí 12, **dừa, hồ tiêu, cà phê, cao su** đều thuộc nhóm **cây công nghiệp lâu năm**, còn **mía, lạc, thuốc lá** là **cây công nghiệp hằng năm**.

> **Dễ nhầm 2 – Trồng trọt chiếm tỉ trọng lớn nhất nhưng xu hướng GIẢM:** Trong nông nghiệp, trồng trọt vẫn có tỉ trọng lớn nhất nhưng xu hướng là **giảm tỉ trọng** (chăn nuôi tăng tỉ trọng).

> **Dễ nhầm 3 – Vùng nhiều trang trại chăn nuôi nhất:** Là **Đồng bằng sông Hồng** (không phải Đông Nam Bộ hay Trung du và miền núi phía Bắc!).

---

## D. Ghi nhớ nhanh

- **Hằng năm:** *Mía – Lạc – Thuốc lá* | **Lâu năm:** *Cà phê – Cao su – Hồ tiêu – Dừa*.
- **Trang trại:** Loại lớn nhất = **Trang trại chăn nuôi** · Vùng nhiều nhất = **Đồng bằng sông Hồng**.
- **Đổi đơn vị:** \`1 tấn = 10 tạ = 1 000 kg\`.`,
    },
    {
      id: 'dl12-lam-thuy-san',
      subject: 'dia-ly-12',
      chapterId: 'ch-dl-nong-lam-thuy',
      lessonKey: 'dia-lam-thuy-san',
      title: 'Chủ đề 5: Phát triển ngành lâm nghiệp và ngành thủy sản',
      summary:
        'Đặc điểm lâm sinh – khai thác gỗ (2010–2024), phân biệt điều kiện tự nhiên khai thác vs nuôi trồng thủy sản (mặn/lợ/ngọt) và phân tích sản lượng thủy sản 2010–2024.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Địa lí 12 – THPT Thái Phiên (Phần I C16–C21; Phần II C1, C2, C5; Phần III C2; Tự luận C4 — Cục/Tổng cục Thống kê 2011, 2016, 2025).',
      sortOrder: 30,
      status: 'published',
      changeNote: 'Biên soạn bám sát Đề cương & Đáp án Tự luận Câu 4 THPT Thái Phiên',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Ngành lâm nghiệp
- **Cơ cấu ngành:** Bao gồm **các hoạt động sản xuất khác nhau**, chia làm 2 nhóm chính:
  1. **Lâm sinh:** Trồng rừng, khoanh nuôi, chăm sóc và bảo vệ rừng → **có mặt ở tất cả các vùng** trên cả nước.
  2. **Khai thác, chế biến gỗ và lâm sản.**
- **Diễn biến rừng & gỗ khai thác (2010 – 2024):**
  - Tổng diện tích rừng tăng từ **13,4** lên **14,9 triệu ha** (năm 2024: rừng tự nhiên **10,1 triệu ha** chiếm **67,8%**, rừng trồng **4,8 triệu ha** chiếm **32,2%**).
  - **Rừng tự nhiên giảm nhẹ** (10,3 → 10,1 triệu ha), còn **rừng trồng tăng nhanh** (3,1 → 4,8 triệu ha) chứng tỏ **hoạt động lâm sinh được chú trọng phát triển**.
  - Tuy độ che phủ rừng tăng nhưng **chất lượng rừng chưa phục hồi hoàn toàn**.
  - **Sản lượng gỗ khai thác** tăng mạnh (**4,0 → 18,4 triệu m³**), chủ yếu khai thác từ **rừng trồng** (do chính sách đóng cửa rừng tự nhiên); hạn chế xuất khẩu gỗ tròn, gỗ xẻ thô, đẩy mạnh chế biến sâu đồ gỗ xuất khẩu.

### 2. Ngành thủy sản
- **Điều kiện tự nhiên phân biệt rõ theo 3 hoạt động:**
  - **Khai thác hải sản:** Đường bờ biển dài >3 260 km, vùng biển rộng, >2 000 loài cá, 100 loài tôm, nhiều loài mực và **các ngư trường trọng điểm lớn, giàu sinh vật**.
  - **Nuôi trồng thủy sản NƯỚC MẶN, NƯỚC LỢ:** Ven biển có nhiều **vũng, vịnh, đầm phá, bãi triều rộng, rừng ngập mặn**.
  - **Nuôi trồng thủy sản NƯỚC NGỌT:** **Mạng lưới sông ngòi dày đặc, nhiều kênh rạch, ao hồ, ô trũng ở đồng bằng**.
- **Tình hình phát triển giai đoạn 2010 – 2024 (Trọng tâm Tự luận Câu 4):**
  - *Nhận xét:* Tổng sản lượng thủy sản tăng mạnh (**5,20 → 9,65 triệu tấn**); cả khai thác và nuôi trồng đều tăng, trong đó **nuôi trồng luôn lớn hơn và tăng nhanh hơn khai thác** (năm 2024 nuôi trồng chiếm **~60,3%** tổng sản lượng).
  - *Giải thích nuôi trồng phát triển mạnh:* Điều kiện tự nhiên thuận lợi, diện tích mặt nước lớn; **ứng dụng khoa học – công nghệ, đa dạng đối tượng nuôi**; **thị trường tiêu thụ mở rộng, công nghiệp chế biến phát triển**; chính sách khuyến khích và hiệu quả kinh tế cao.
  - *Về khai thác:* Nguồn lợi **ven bờ đang bị cạn kiệt** chủ yếu do **khai thác quá mức, ô nhiễm môi trường, biến đổi khí hậu** → Nhà nước **khuyến khích, đầu tư đẩy mạnh đánh bắt xa bờ** (tàu công suất lớn, vừa nâng hiệu quả vừa bảo vệ chủ quyền biển đảo).

---

## B. Bảng hệ thống hóa điều kiện tự nhiên & Số liệu đề cương

**1. Phân biệt nhanh điều kiện tự nhiên ngành thủy sản:**

| Hoạt động thủy sản | Điều kiện tự nhiên CHỦ YẾU (khóa trắc nghiệm) |
|---|---|
| **Khai thác hải sản** | **Các ngư trường lớn, vùng biển rộng, giàu sinh vật** |
| **Nuôi trồng nước mặn / lợ** | **Rừng ngập mặn, bãi triều rộng, đầm phá, vũng vịnh ven biển** |
| **Nuôi trồng nước ngọt** | **Mạng lưới sông ngòi dày đặc, nhiều ao hồ, kênh rạch** |

**2. Sản lượng thủy sản 2010 – 2024** *(Nguồn: Cục Thống kê Việt Nam, 2011, 2016, 2025 — Phần II C1 & Tự luận C4)*:

| Năm | Khai thác (triệu tấn) | Nuôi trồng (triệu tấn) | Tổng số (triệu tấn) |
|---|---:|---:|---:|
| **2010** | 2,47 *(làm tròn 2,5)* | 2,73 *(làm tròn 2,7)* | **5,20** |
| **2015** | 3,2 | 3,5 | **6,7** |
| **2024** | 3,83 *(làm tròn 3,9)* | **5,82** *(làm tròn 5,8)* | **9,65** |

**3. Diện tích rừng & sản lượng gỗ 2010 – 2024** *(Nguồn: Niên giám thống kê Việt Nam 2011, 2025 — Phần II C2)*:

| Chỉ tiêu | 2010 | 2015 | 2024 | Xu hướng |
|---|---:|---:|---:|---|
| Tổng diện tích rừng (triệu ha) | 13,4 | 14,1 | **14,9** | Tăng |
| — Rừng tự nhiên (triệu ha) | 10,3 | 10,2 | **10,1** *(67,8%)* | **Giảm nhẹ** |
| — Rừng trồng (triệu ha) | 3,1 | 3,9 | **4,8** *(32,2%)* | **Tăng nhanh** |
| Sản lượng gỗ khai thác (triệu m³) | 4,0 | 11,4 | **18,4** | **Tăng rất nhanh (từ rừng trồng)** |

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Rừng ngập mặn/đầm phá dùng nuôi nước LỢ & MẶN, KHÔNG phải nước ngọt!** (Bẫy trực tiếp ở Đ/S Câu 5b đề cương THPT Thái Phiên.)

> **Dễ nhầm 2 – Trong bảng rừng 2010–2024, RỪNG TỰ NHIÊN GIẢM!** Nhiều bạn thấy tổng diện tích tăng nên chọn "cả tổng, rừng tự nhiên và rừng trồng đều tăng" là **SAI** (\`10,3 → 10,2 → 10,1\`).

> **Dễ nhầm 3 – Gỗ khai thác tăng chủ yếu từ RỪNG TRỒNG**, và **sản lượng khai thác hải sản tăng chủ yếu do ĐÁNH BẮT XA BỜ** (không phải ven bờ!).

---

## D. Ghi nhớ nhanh

- **Lâm nghiệp:** 2 mảng (*lâm sinh* ở mọi vùng + *khai thác, chế biến*); gỗ lấy từ **rừng trồng**; rừng tự nhiên **67,8%** (2024).
- **Thủy sản:** **Nuôi trồng > Khai thác** (5,82 vs 3,83 triệu tấn năm 2024) và tăng nhanh hơn; **đánh bắt xa bờ** được khuyến khích.`,
    },
    {
      id: 'dl12-cong-nghiep',
      subject: 'dia-ly-12',
      chapterId: 'ch-dl-cong-nghiep',
      lessonKey: 'dia-cong-nghiep',
      title: 'Chủ đề 6: Cơ cấu và một số ngành công nghiệp trọng điểm',
      summary:
        'Chuyển dịch cơ cấu công nghiệp theo ngành – thành phần kinh tế – lãnh thổ; giải thích phát triển Năng lượng tái tạo và Công nghiệp sản xuất sản phẩm điện tử, máy vi tính.',
      importance: 'trong_tam',
      sourceNote:
        'Đối chiếu Đề cương HK I Địa lí 12 – THPT Thái Phiên (Phần I C24–C32; Phần II C4; Phần III C4 [2024]; Đáp án Tự luận C1 & C2).',
      sortOrder: 10,
      status: 'published',
      changeNote: 'Biên soạn bám sát Đề cương & Đáp án Tự luận Câu 1, 2 THPT Thái Phiên',
      contentMd: `## A. Kiến thức trọng tâm

### 1. Đặc điểm chung & Chuyển dịch cơ cấu công nghiệp
- **Đặc điểm:** Công nghiệp nước ta có **nhiều ngành, cơ cấu tương đối đa dạng** và **phân bố ở nhiều nơi** trên cả nước.
- **Chuyển dịch theo NGÀNH:**
  - **Tăng tỉ trọng nhóm ngành công nghiệp chế biến, chế tạo** (động lực tăng trưởng chủ đạo), giảm tỉ trọng nhóm ngành khai khoáng.
  - Giảm các ngành sử dụng nhiều tài nguyên và lao động giản đơn; **tăng các ngành có hàm lượng công nghệ cao, giá trị gia tăng cao**, hình thành **công nghiệp hỗ trợ**, phát triển **công nghiệp xanh** phù hợp nền **kinh tế tri thức**.
  - **Đa dạng hóa sản phẩm**, nâng cao chất lượng để **phù hợp hơn với yêu cầu thị trường** trong nước và xuất khẩu.
- **Chuyển dịch theo THÀNH PHẦN KINH TẾ:**
  - Phù hợp cơ chế thị trường và nền kinh tế mở: **tỉ trọng khu vực có vốn đầu tư nước ngoài (FDI) tăng mạnh**, khu vực ngoài Nhà nước phát triển nhanh; **khu vực kinh tế Nhà nước giảm mạnh và KHÔNG chiếm tỉ trọng lớn nhất** trong công nghiệp.
- **Chuyển dịch theo LÃNH THỔ:**
  - **KHÔNG phát triển dàn đều giữa các địa phương**; tập trung theo lợi thế vào các vùng động lực (Đông Nam Bộ, Đồng bằng sông Hồng – phụ cận), làm thay đổi tỉ trọng giá trị sản xuất giữa các vùng và phát triển các hình thức tổ chức lãnh thổ mới (**khu công nghiệp, khu công nghệ cao, trung tâm công nghiệp**).

### 2. Công nghiệp năng lượng & Đẩy mạnh năng lượng tái tạo (Trọng tâm Tự luận Câu 1)
- **Quy mô điện năm 2024 (Đề cương Phần III Câu 4):** Sản lượng điện đạt **244,9 tỉ kWh**, dân số **101,3 triệu người** → bình quân đầu người đạt **2 418 kWh/người**.
- **4 lí do đẩy mạnh phát triển nguồn năng lượng tái tạo (đáp án chính thức Tự luận Câu 1):**
  1. Nguồn nhiên liệu hóa thạch (**than, dầu, khí đốt**) đang dần cạn kiệt.
  2. Nước ta có **nhiều tiềm năng tự nhiên** để phát triển (năng lượng **mặt trời, gió, thủy triều...**).
  3. Năng lượng tái tạo **thân thiện với môi trường**, giảm phát thải khí nhà kính.
  4. Thúc đẩy **phát triển bền vững, hội nhập quốc tế và thu hút vốn FDI vào năng lượng xanh**.

### 3. Công nghiệp sản xuất sản phẩm điện tử, máy vi tính (Trọng tâm Tự luận Câu 2)
- Là ngành công nghiệp mũi nhọn có tốc độ tăng trưởng nhanh, giá trị xuất khẩu hàng đầu, tập trung mạnh nhất ở **Đồng bằng sông Hồng – phụ cận** và **Đông Nam Bộ**.
- **Nguyên nhân phát triển mạnh (đáp án chính thức Tự luận Câu 2):**
  1. **Thu hút mạnh nguồn vốn đầu tư trực tiếp nước ngoài (FDI)** từ các tập đoàn công nghệ lớn.
  2. **Nguồn lao động trẻ**, trình độ người lao động ngày càng được nâng cao.
  3. **Chính sách ưu tiên phát triển**, mở cửa, hội nhập quốc tế.
  4. Tác động mạnh mẽ của **cuộc Cách mạng khoa học – công nghệ lần thứ tư (CMCN 4.0)**.

---

## B. Bảng hệ thống hóa chuyển dịch công nghiệp & Công thức tính

| Chiều chuyển dịch | Xu hướng ĐÚNG | Bẫy SAI thường gặp (Câu 30–32 Đề cương) |
|---|---|---|
| **Theo NGÀNH** | Tăng **chế biến, chế tạo**, công nghệ cao, công nghiệp hỗ trợ, đa dạng sản phẩm | "Tăng khai khoáng", "tăng ngành sử dụng nhiều lao động giản đơn", "tăng xuất khẩu thô" |
| **Theo THÀNH PHẦN** | Tăng **FDI** & ngoài Nhà nước; phù hợp kinh tế mở & thị trường | "**Kinh tế Nhà nước chiếm tỉ trọng lớn nhất**" |
| **Theo LÃNH THỔ** | Phù hợp chuyển dịch ngành; hình thức mới (KCN, KCNC); thay đổi tỉ trọng vùng | "**Phát triển dàn đều giữa các địa phương**" |

> **Công thức tính (Phần III Câu 4 Đề cương):**
> \`Sản lượng điện bình quân (kWh/người) = Sản lượng điện (triệu kWh) / Tổng dân số (triệu người)\`
> *(Đổi: 1 tỉ kWh = 1 000 triệu kWh)*
> *Ví dụ năm 2024:* \`(244,9 × 1 000) / 101,3 = 244 900 / 101,3 ≈ 2 418 kWh/người\`.

---

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm 1 – Vai trò Nhà nước trong CÔNG NGHIỆP (Phần I Câu 30):** Dù kinh tế Nhà nước giữ vai trò chủ đạo trong toàn bộ nền kinh tế, nhưng xét riêng **cơ cấu công nghiệp**, khu vực Nhà nước **KHÔNG chiếm tỉ trọng lớn nhất**!

> **Dễ nhầm 2 – Phân bố công nghiệp "ở nhiều nơi" vs "dàn đều":** Công nghiệp nước ta *"phân bố ở nhiều nơi"* là **ĐÚNG** (Câu 25), nhưng *"phát triển dàn đều giữa các địa phương"* là **SAI** (Câu 31)!

> **Dễ nhầm 3 – "Sử dụng nhiều lao động":** Chuyển dịch công nghiệp hiện nay hướng tới **giảm** tỉ trọng ngành thâm dụng lao động giản đơn, **tăng** ngành công nghệ cao, hàm lượng tri thức cao (Câu 32).

---

## D. Ghi nhớ nhanh

- **Năng lượng tái tạo (4 ý):** *Hóa thạch cạn kiệt · Tiềm năng mặt trời/gió/thủy triều · Thân thiện môi trường · Bền vững & hút FDI xanh*.
- **Điện tử – máy vi tính (4 ý):** *Vốn FDI mạnh · Lao động trẻ trình độ cao · Chính sách mở cửa · CMCN 4.0*.
- **Mốc điện 2024:** **244,9 tỉ kWh** · **2 418 kWh/người**.`,
    },
    {
      id: 'dl12-tu-nhien-nen',
      subject: 'dia-ly-12',
      chapterId: 'ch-dl-nen',
      lessonKey: 'dia-tu-nhien',
      title: 'Bản nháp kiến thức nền: Điều kiện tự nhiên Việt Nam gắn với kinh tế',
      summary:
        'Tóm tắt ngắn các yếu tố tự nhiên nền tảng hỗ trợ hiểu Nông – Lâm – Thủy sản & Năng lượng tái tạo (ngoài phạm vi kiểm tra trực tiếp HK I; đang ở trạng thái Draft).',
      importance: 'kien_thuc_nen',
      sourceNote:
        'Bản nháp tổng hợp kiến thức nền tự nhiên GDPT 2018 (ngoài phạm vi câu hỏi trong Đề cương HK I THPT Thái Phiên). Đang để trạng thái Draft để Admin rà soát trước khi công khai.',
      sortOrder: 10,
      status: 'draft',
      changeNote: 'Tạo bản nháp kiến thức nền tự nhiên (chưa công khai)',
      contentMd: `## A. Kiến thức nền liên hệ trực tiếp với Địa lí kinh tế

- **Khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh ở phía Bắc:** Cho phép phát triển nền nông nghiệp nhiệt đới đa dạng (lúa, cây công nghiệp nhiệt đới lâu năm như cà phê, cao su, hồ tiêu ở phía Nam và chè, cây cận nhiệt ở phía Bắc); số giờ nắng và bức xạ cao tạo tiềm năng lớn cho **điện mặt trời**.
- **Đường bờ biển dài >3 260 km & vùng biển rộng:** Gió mùa và gió biển tạo tiềm năng **điện gió ven bờ – ngoài khơi**; vũng vịnh, đầm phá, bãi triều, rừng ngập mặn thuận lợi nuôi trồng thủy sản nước mặn – lợ; các ngư trường giàu sinh vật thuận lợi khai thác hải sản.
- **Mạng lưới sông ngòi dày đặc & địa hình đồi núi chiếm 3/4 diện tích:** Sông lớn giàu thủy năng (thủy điện), hệ thống sông – ao hồ đồng bằng thuận lợi nuôi thủy sản nước ngọt; đất feralit đồi núi thuận lợi lâm nghiệp và cây công nghiệp lâu năm.`,
    },
  ],
};

// ==================== VALIDATE KNOWLEDGE SEED ====================
const errors: string[] = [];
const chapterMap = new Map(knowledgeSeed.chapters.map((c) => [c.id, c]));
const lessonIds = new Set<string>();

for (const ls of knowledgeSeed.lessons) {
  if (lessonIds.has(ls.id)) errors.push(`Duplicate lesson ID: ${ls.id}`);
  lessonIds.add(ls.id);
  const ch = chapterMap.get(ls.chapterId);
  if (!ch) errors.push(`${ls.id}: missing chapter ${ls.chapterId}`);
  else if (ch.subject !== ls.subject) errors.push(`${ls.id}: subject mismatch with chapter ${ls.chapterId}`);
  if (ls.contentMd.trim().length < 100) errors.push(`${ls.id}: content too short`);
}

// Verify 100% of approved questions in History AND Geography map to a PUBLISHED knowledge lesson!
const histSeed: Question[] = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'data', 'seed-questions.json'), 'utf8'),
);
const geoSeed: Question[] = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'data', 'seed-geography-questions.json'), 'utf8'),
);

const publishedKeys = new Set(
  knowledgeSeed.lessons
    .filter((l) => l.status === 'published' && l.lessonKey)
    .map((l) => `${l.subject}:${l.lessonKey}`),
);

for (const q of [...histSeed, ...geoSeed].filter((x) => x.reviewStatus === 'approved')) {
  const pair = `${q.subject}:${q.lesson}`;
  if (!publishedKeys.has(pair)) {
    errors.push(`Approved question ${q.id} (${pair}) has NO published knowledge lesson!`);
  }
}

if (errors.length > 0) {
  console.error('KNOWLEDGE SEED ERRORS:\n' + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}

const outPath = path.resolve(process.cwd(), 'data', 'seed-knowledge.json');
fs.writeFileSync(outPath, `${JSON.stringify(knowledgeSeed, null, 2)}\n`, 'utf8');

const pubHist = knowledgeSeed.lessons.filter((l) => l.subject === 'lich-su-12' && l.status === 'published').length;
const nonPubHist = knowledgeSeed.lessons.filter((l) => l.subject === 'lich-su-12' && l.status !== 'published').length;
const pubGeo = knowledgeSeed.lessons.filter((l) => l.subject === 'dia-ly-12' && l.status === 'published').length;
const nonPubGeo = knowledgeSeed.lessons.filter((l) => l.subject === 'dia-ly-12' && l.status !== 'published').length;

console.log(`Knowledge Seed VALIDATED & saved to ${outPath}`);
console.log(`Chapters: ${knowledgeSeed.chapters.length} | Lessons: ${knowledgeSeed.lessons.length}`);
console.log(`History 12: ${pubHist} Published, ${nonPubHist} Reviewed/Draft`);
console.log(`Geography 12: ${pubGeo} Published, ${nonPubGeo} Reviewed/Draft`);
console.log(`100% of 180 approved questions (100 History + 80 Geography) linked to Published lessons!`);
