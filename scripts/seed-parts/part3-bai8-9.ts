import type { Question } from '../../shared/types.js';

const TS = '2026-12-11T16:30:00.000Z';

type DraftQuestion = Omit<
  Question,
  'subject' | 'reviewStatus' | 'reviewNote' | 'createdAt' | 'updatedAt'
>;

function makeApproved(items: DraftQuestion[]): Question[] {
  return items.map((item) => ({
    ...item,
    subject: 'lich-su-12',
    reviewStatus: 'approved',
    reviewNote: null,
    createdAt: TS,
    updatedAt: TS,
  }));
}

// BÀI 8 (16 TN + 4 Đ/S = 20) + BÀI 9 (16 TN + 4 Đ/S = 20) = 40 CÂU TRỌNG TÂM
// Phân bố đáp án TN trong file này: A = 9, B = 5, C = 9, D = 9 (cộng phần 1 & 2 thành đúng 20/20/20/20)
export const BAI8_BAI9_QUESTIONS: Question[] = makeApproved([
  // ==================== BÀI 8: KHÁNG CHIẾN CHỐNG MỸ, CỨU NƯỚC 1954–1975 (16 TN + 4 Đ/S) ====================
  // TN target Bài 8: A=4, B=3, C=5, D=4
  {
    id: 'LS12-B8-001',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Trên mặt trận quân sự, chiến thắng nào mở ra khả năng đánh bại chiến thuật “trực thăng vận”, “thiết xa vận” của Mỹ – chính quyền Sài Gòn trong “Chiến tranh đặc biệt”?',
    passage: null,
    options: {
      A: 'Chiến thắng Đồng Xoài (Bình Phước).',
      B: 'Chiến thắng Ấp Bắc (Mỹ Tho).',
      C: 'Chiến thắng An Lão (Bình Định).',
      D: 'Chiến thắng Ba Gia (Quảng Ngãi).',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Chiến thắng Ấp Bắc (2/1/1963, Mỹ Tho) chứng minh quân dân miền Nam hoàn toàn có khả năng đánh bại chiến thuật “trực thăng vận”, “thiết xa vận” và chiến lược “Chiến tranh đặc biệt” của Mỹ.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 2',
  },
  {
    id: 'LS12-B8-002',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText: 'Sự kiện “Vịnh Bắc Bộ” (8/1964) do Mỹ dựng lên đã đánh dấu:',
    passage: null,
    options: {
      A: 'Mỹ mở rộng chiến tranh phá hoại bằng không quân và hải quân ra miền Bắc Việt Nam.',
      B: 'Mỹ đưa toàn bộ quân viễn chinh vào miền Bắc Việt Nam bằng đường bộ.',
      C: 'Mỹ chấm dứt hoàn toàn sự dính líu quân sự tại miền Nam Việt Nam.',
      D: 'Mỹ chấp nhận kí kết Hiệp định Pa-ri về lập lại hòa bình ở Việt Nam.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Tháng 8/1964, Mỹ dựng lên sự kiện “Vịnh Bắc Bộ”, cho không quân ném bom bắn phá một số nơi ở miền Bắc, mở đầu cuộc chiến tranh phá hoại lần thứ nhất bằng không quân và hải quân ra miền Bắc (từ 7/2/1965 đánh phá thường xuyên).',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 3',
  },
  {
    id: 'LS12-B8-003',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Chiến thắng mở màn khẳng định khả năng đánh thắng quân viễn chinh Mỹ của quân dân miền Nam trong chiến lược “Chiến tranh cục bộ” (8/1965) là:',
    passage: null,
    options: {
      A: 'Chiến thắng Bình Giã (Bà Rịa – Vũng Tàu).',
      B: 'Chiến thắng Đồng Xoài (Bình Phước).',
      C: 'Chiến thắng Vạn Tường (Quảng Ngãi).',
      D: 'Chiến thắng Ấp Bắc (Mỹ Tho).',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Chiến thắng Vạn Tường (8/1965, Quảng Ngãi) được coi là “Ấp Bắc” đối với quân Mỹ, mở đầu cao trào “Tìm Mỹ mà đánh, lùng ngụy mà diệt” và thể hiện ý chí quyết chiến, quyết thắng giặc Mỹ xâm lược.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 4',
  },
  {
    id: 'LS12-B8-004',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText: 'Ý nào sau đây KHÔNG phải là nhiệm vụ của miền Bắc trong giai đoạn 1969–1973?',
    passage: null,
    options: {
      A: 'Tiến hành khôi phục và phát triển kinh tế – xã hội.',
      B: 'Tiếp tục làm nghĩa vụ hậu phương lớn cho tiền tuyến miền Nam.',
      C: 'Đánh bại cuộc chiến tranh phá hoại lần thứ hai của Mỹ.',
      D: 'Tiến hành cải cách ruộng đất, thực hiện khẩu hiệu “người cày có ruộng”.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Cải cách ruộng đất ở miền Bắc được hoàn thành trong giai đoạn 1954–1957 (khôi phục kinh tế, hàn gắn vết thương chiến tranh), không phải giai đoạn 1969–1973.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 5',
  },
  {
    id: 'LS12-B8-005',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Khẩu hiệu cách mạng nào đã được hiện thực hóa ở miền Bắc thông qua cải cách ruộng đất giai đoạn 1954–1957?',
    passage: null,
    options: {
      A: '“Người cày có ruộng”.',
      B: '“Đánh đổ đế quốc Mỹ, thống nhất đất nước”.',
      C: '“Tất cả vì chiến trường Điện Biên Phủ”.',
      D: '“Không có gì quý hơn độc lập, tự do”.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Hoàn thành cải cách ruộng đất (1954–1957) đã xóa bỏ triệt để chế độ chiếm hữu ruộng đất phong kiến ở miền Bắc, hiện thực hóa khẩu hiệu “người cày có ruộng”.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 19',
  },
  {
    id: 'LS12-B8-006',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Đại hội đại biểu toàn quốc lần thứ III của Đảng Lao động Việt Nam (9/1960) diễn ra tại đâu?',
    passage: null,
    options: {
      A: 'Tân Trào (Tuyên Quang).',
      B: 'Chiêm Hóa (Tuyên Quang).',
      C: 'Thủ đô Hà Nội.',
      D: 'Thái Nguyên.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Đại hội III (9/1960) diễn ra tại Thủ đô Hà Nội (trong khi Đại hội II tháng 2/1951 diễn ra tại Chiêm Hóa, Tuyên Quang), đề ra đường lối cách mạng hai miền Nam – Bắc.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 20',
  },
  {
    id: 'LS12-B8-007',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Sau Hiệp định Giơ-ne-vơ năm 1954, miền Bắc hoàn toàn giải phóng tiến lên thực hiện nhiệm vụ chiến lược nào?',
    passage: null,
    options: {
      A: 'Tiếp tục kháng chiến trực tiếp đánh đổ chế độ thực dân Pháp.',
      B: 'Tiến hành chiến tranh du kích lật đổ chính quyền Ngô Đình Diệm.',
      C: 'Xây dựng chế độ quân chủ lập hiến.',
      D: 'Xây dựng chủ nghĩa xã hội.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Sau năm 1954, đất nước tạm thời bị chia cắt làm hai miền: miền Bắc hoàn toàn giải phóng, từng bước quá độ lên xây dựng chủ nghĩa xã hội và làm hậu phương lớn cho cả nước.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 27',
  },
  {
    id: 'LS12-B8-008',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Sau Hiệp định Giơ-ne-vơ năm 1954, nhân dân miền Nam phải tiếp tục thực hiện nhiệm vụ cách mạng nào?',
    passage: null,
    options: {
      A: 'Cách mạng dân tộc dân chủ nhân dân.',
      B: 'Cách mạng công nghiệp lần thứ hai.',
      C: 'Công cuộc Đổi mới kinh tế thị trường.',
      D: 'Cách mạng xã hội chủ nghĩa.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Do Mỹ dựng lên chính quyền Ngô Đình Diệm, phá hoại tổng tuyển cử thống nhất đất nước, nhân dân miền Nam phải tiếp tục cuộc cách mạng dân tộc dân chủ nhân dân, đánh đuổi Mỹ – tay sai để giải phóng miền Nam.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 49',
  },
  {
    id: 'LS12-B8-009',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Trọng tâm tiến công của cuộc Tổng tiến công và nổi dậy Xuân Mậu Thân năm 1968 là địa bàn nào?',
    passage: null,
    options: {
      A: 'Vùng nông thôn đồng bằng.',
      B: 'Vùng rừng núi Tây Nguyên.',
      C: 'Các đô thị trên toàn miền Nam.',
      D: 'Vùng biên giới Tây Nam.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Cuộc Tổng tiến công và nổi dậy Xuân Mậu Thân (1968) diễn ra bất ngờ, đồng loạt trên toàn miền Nam với trọng tâm đánh thẳng vào các cơ quan đầu não địch ở các đô thị lớn như Sài Gòn, Huế, Đà Nẵng.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 37',
  },
  {
    id: 'LS12-B8-010',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Cuộc Tổng tiến công và nổi dậy Xuân Mậu Thân năm 1968 đã tạo ra chuyển biến quan trọng nào?',
    passage: null,
    options: {
      A: 'Buộc Mỹ rút hết toàn bộ quân đội khỏi miền Nam ngay trong năm 1968.',
      B: 'Làm lung lay ý chí xâm lược của Mỹ, buộc Mỹ chấp nhận đàm phán tại Pa-ri.',
      C: 'Kết thúc hoàn toàn cuộc kháng chiến chống Mỹ, cứu nước.',
      D: 'Làm thất bại hoàn toàn chiến lược “Việt Nam hóa chiến tranh”.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Xuân Mậu Thân 1968 làm phá sản chiến lược “Chiến tranh cục bộ”, lung lay ý chí xâm lược của Mỹ, buộc Mỹ tuyên bố “phi Mỹ hóa” chiến tranh, chấm dứt ném bom miền Bắc và ngồi vào bàn đàm phán Pa-ri.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Đề minh họa, Câu 9',
  },
  {
    id: 'LS12-B8-011',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Chiến thắng “Điện Biên Phủ trên không” (12/1972) của quân dân miền Bắc có ý nghĩa quyết định trực tiếp nào?',
    passage: null,
    options: {
      A: 'Buộc Mỹ phải chấm dứt chiến tranh phá hoại miền Bắc lần thứ nhất (1968).',
      B: 'Trực tiếp giải phóng hoàn toàn thành phố Sài Gòn – Gia Định.',
      C: 'Buộc Mỹ phải ngừng ném bom, quay lại bàn đàm phán và kí Hiệp định Pa-ri (1/1973).',
      D: 'Mở đầu phong trào Đồng khởi trên toàn miền Nam.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Đánh bại cuộc tập kích đường không chiến lược bằng máy bay B-52 của Mỹ trong 12 ngày đêm cuối năm 1972 đã buộc Mỹ tuyên bố ngừng ném bom và kí Hiệp định Pa-ri (27/1/1973).',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 36',
  },
  {
    id: 'LS12-B8-012',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Nội dung nào sau đây phản ánh đúng một kết quả trọng yếu của Hiệp định Pa-ri về Việt Nam (27/1/1973)?',
    passage: null,
    options: {
      A: 'Buộc Mỹ phải rút hết quân viễn chinh Mỹ và quân đồng minh về nước.',
      B: 'Chấm dứt ngay lập tức mọi hoạt động quân sự của chính quyền Sài Gòn.',
      C: 'Hoàn thành ngay việc thống nhất đất nước về mặt nhà nước.',
      D: 'Chấm dứt ách đô hộ của thực dân Pháp tại Đông Dương.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Hiệp định Pa-ri (27/1/1973) buộc Mỹ công nhận các quyền dân tộc cơ bản của nhân dân Việt Nam và rút hết quân Mỹ cùng quân đồng minh (tạo thế “đánh cho Mỹ cút”), mở ra thời cơ thuận lợi “đánh cho ngụy nhào”.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Đề minh họa, Câu 10',
  },
  {
    id: 'LS12-B8-013',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Cuối năm 1974 – đầu năm 1975, thắng lợi quân sự nào của quân dân miền Nam được xem là trận “trinh sát chiến lược”, mang tính bước ngoặt trước Tổng tiến công Xuân 1975?',
    passage: null,
    options: {
      A: 'Chiến dịch Huế.',
      B: 'Chiến dịch Đà Nẵng.',
      C: 'Chiến dịch Đường 9 – Nam Lào.',
      D: 'Chiến dịch Đường 14 – Phước Long.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Chiến thắng Đường 14 – Phước Long (12/1974 – 1/1975) giải phóng hoàn toàn tỉnh Phước Long, cho thấy quân đội Sài Gòn suy yếu rõ rệt và Mỹ khó có khả năng quay lại can thiệp quân sự.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 35',
  },
  {
    id: 'LS12-B8-014',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Trong phong trào “Đồng khởi” (1959–1960), thắng lợi của phong trào đã đánh dấu bước ngoặt lớn nào của cách mạng miền Nam?',
    passage: null,
    options: {
      A: 'Đánh bại hoàn toàn chiến lược “Chiến tranh cục bộ” của đế quốc Mỹ.',
      B: 'Chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công.',
      C: 'Buộc Mỹ phải ngồi vào bàn đàm phán chính thức tại Hội nghị Pa-ri.',
      D: 'Giải phóng hoàn toàn các đô thị lớn trên toàn miền Nam.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Phong trào “Đồng khởi” (1959–1960), tiêu biểu là Bến Tre (17/1/1960), giáng đòn nặng nề vào chính sách thực dân mới của Mỹ, làm lung lay tận gốc chính quyền Ngô Đình Diệm, đưa cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 8',
  },
  {
    id: 'LS12-B8-015',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Trong giai đoạn chống chiến lược “Việt Nam hóa chiến tranh” (1969–1973), quân đội Việt Nam phối hợp với quân dân Lào giành thắng lợi lớn trong chiến dịch nào năm 1971?',
    passage: null,
    options: {
      A: 'Chiến dịch Thượng Lào (Xuân – hè 1953).',
      B: 'Chiến dịch Điện Biên Phủ.',
      C: 'Chiến dịch Đường 9 – Nam Lào.',
      D: 'Chiến dịch Tây Bắc.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Tháng 2–3/1971, quân dân Việt – Lào đập tan cuộc hành quân “Lam Sơn 719” trong Chiến dịch Đường 9 – Nam Lào, giữ vững tuyến hành lang chiến lược Trường Sơn. (Chiến dịch Thượng Lào 1953 thuộc kháng chiến chống Pháp).',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 8 (làm rõ mốc so với ĐC Câu 21)',
  },
  {
    id: 'LS12-B8-016',
    lesson: 'bai-8',
    questionType: 'mcq',
    questionText:
      'Ba chiến dịch lớn nối tiếp nhau đưa cuộc Tổng tiến công và nổi dậy Xuân năm 1975 đến toàn thắng theo đúng trình tự thời gian là:',
    passage: null,
    options: {
      A: 'Huế – Đà Nẵng → Tây Nguyên → Hồ Chí Minh.',
      B: 'Đường 14 – Phước Long → Tây Nguyên → Huế – Đà Nẵng.',
      C: 'Tây Nguyên → Hồ Chí Minh → Huế – Đà Nẵng.',
      D: 'Tây Nguyên → Huế – Đà Nẵng → Hồ Chí Minh.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Tổng tiến công và nổi dậy Xuân 1975 diễn ra qua 3 chiến dịch lớn: Chiến dịch Tây Nguyên (4/3–24/3), Chiến dịch Huế – Đà Nẵng (21/3–29/3) và Chiến dịch Hồ Chí Minh (26/4–30/4/1975).',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 8',
  },
  {
    id: 'LS12-B8-017',
    lesson: 'bai-8',
    questionType: 'true_false',
    questionText: 'Cho đoạn tư liệu sau đây và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Từ năm 1961 đến năm 1968 là khoảng thời gian đế quốc Mỹ lần lượt triển khai hai chiến lược chiến tranh hòng tiếp tục âm mưu xâm lược và thống trị miền Nam bằng chủ nghĩa thực dân kiểu mới. Cuộc chiến leo thang với quy mô ngày càng mở rộng và cường độ ngày càng khốc liệt trên cả hai miền Nam, Bắc trở thành cuộc đụng đầu lịch sử giữa nhân dân Việt Nam với đế quốc Mỹ xâm lược. Trong cuộc đụng đầu lịch sử đó, dưới sự lãnh đạo của Đảng Lao động Việt Nam, đứng đầu là Chủ tịch Hồ Chí Minh, toàn dân, toàn quân ta đã triển khai và thực hiện có hiệu quả đường lối chiến tranh nhân dân của Đảng, đẩy mạnh chiến lược tiến công, đương đầu và đánh thắng các bước leo thang chiến tranh.” (Viện Lịch sử quân sự Việt Nam, Lịch sử quân sự Việt Nam, Tập 11, NXB Chính trị quốc gia Sự thật, Hà Nội, 2019, tr.281)',
    options: null,
    statements: {
      a: 'Từ năm 1961 đến năm 1968, đế quốc Mỹ lần lượt triển khai hai chiến lược chiến tranh ở miền Nam Việt Nam là “Chiến tranh đặc biệt” và “Chiến tranh cục bộ”.',
      b: 'Nhân dân Việt Nam đánh thắng các bước leo thang chiến tranh của Mỹ (1961–1968) góp phần làm phá sản chiến lược toàn cầu “Phản ứng linh hoạt” dưới thời Tổng thống Tru-man.',
      c: 'Các chiến lược chiến tranh Mỹ thực hiện ở miền Nam Việt Nam đều nhằm ngăn chặn ảnh hưởng của chủ nghĩa xã hội xuống khu vực Đông Nam Á.',
      d: 'Theo đoạn tư liệu, Mỹ thực hiện âm mưu xâm lược và thống trị miền Nam Việt Nam bằng chủ nghĩa thực dân kiểu mới.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'a) Đúng: “Chiến tranh đặc biệt” (1961–1965) và “Chiến tranh cục bộ” (1965–1968). b) Sai: Chiến lược toàn cầu “Phản ứng linh hoạt” được triển khai dưới thời Tổng thống Ken-nơ-đi và Giôn-xơn, không phải Tru-man. c) Đúng: Đây là một mục tiêu chiến lược của Mỹ trong bối cảnh Chiến tranh lạnh. d) Đúng: Được nêu trực tiếp ở câu đầu đoạn tư liệu.',
    difficulty: 'van_dung',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần II, Câu 1 (đã sửa lỗi chính tả)',
  },
  {
    id: 'LS12-B8-018',
    lesson: 'bai-8',
    questionType: 'true_false',
    questionText: 'Đọc đoạn tư liệu sau và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Cuộc Tổng tiến công và nổi dậy Xuân Mậu Thân năm 1968 làm lung lay ý chí xâm lược của Mỹ, buộc Mỹ phải điều chỉnh chiến lược, chấm dứt chiến tranh phá hoại miền Bắc và chấp nhận ngồi vào bàn đàm phán tại Pa-ri.”',
    options: null,
    statements: {
      a: 'Xuân Mậu Thân 1968 là một bước ngoặt của cuộc kháng chiến chống Mỹ, cứu nước.',
      b: 'Sau Xuân Mậu Thân 1968, Mỹ lập tức rút toàn bộ quân đội khỏi miền Nam Việt Nam.',
      c: 'Thắng lợi năm 1968 có tác động quan trọng đến mặt trận ngoại giao.',
      d: 'Sự kiện này đánh dấu kết thúc hoàn toàn cuộc kháng chiến chống Mỹ, cứu nước.',
    },
    correctAnswer: { a: true, b: false, c: true, d: false },
    explanation:
      'a) Đúng: Mở ra bước ngoặt “vừa đánh, vừa đàm”. b) Sai: Mỹ chỉ bắt đầu điều chỉnh chiến lược sang “Việt Nam hóa chiến tranh”, đến sau Hiệp định Pa-ri (3/1973) mới rút hết quân. c) Đúng: Buộc Mỹ chấp nhận đàm phán chính thức với ta tại Pa-ri (từ 5/1968). d) Sai: Kháng chiến chống Mỹ kết thúc thắng lợi hoàn toàn vào ngày 30/4/1975.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Đề minh họa, Câu 15',
  },
  {
    id: 'LS12-B8-019',
    lesson: 'bai-8',
    questionType: 'true_false',
    questionText: 'Cho đoạn tư liệu sau đây và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Cuộc chiến tranh cách mạng ở miền Nam không những đã bước vào giai đoạn phát triển nhảy vọt, mà thời cơ để mở tổng tiến công và nổi dậy tại Sài Gòn – Gia Định đã chín muồi. Từ giờ phút này, trận quyết chiến chiến lược cuối cùng của quân và dân ta đã bắt đầu […] Cách mạng nước ta đang phát triển với nhịp độ “một ngày bằng hai mươi năm”. Do vậy, Bộ Chính trị quyết định: Chúng ta phải nắm vững thời cơ chiến lược, quyết tâm thực hiện tổng tiến công và nổi dậy, kết thúc thắng lợi chiến tranh giải phóng trong thời gian ngắn nhất. Tốt hơn cả là bắt đầu và kết thúc trong tháng 4 năm nay, không để chậm. Phải hành động “thần tốc, táo bạo, bất ngờ”.” (Điện của Bộ Chính trị ngày 1/4/1975, Văn kiện Đảng toàn tập, Tập 36, NXB Chính trị quốc gia, 2004, tr.95)',
    options: null,
    statements: {
      a: 'Sau thắng lợi của Chiến dịch Tây Nguyên và Chiến dịch Huế – Đà Nẵng, Bộ Chính trị chủ trương kết thúc cuộc kháng chiến trong tháng 4 để xoay chuyển cục diện trên bàn đàm phán.',
      b: 'Chiến thắng Điện Biên Phủ năm 1954 và Chiến dịch Hồ Chí Minh năm 1975 đã phát huy cao nhất sức mạnh nội lực, đánh dấu sự ra đời, phát triển của truyền thống yêu nước Việt Nam.',
      c: '“Trận quyết chiến chiến lược cuối cùng của quân và dân ta” được nhắc đến trong tư liệu trên là Chiến dịch giải phóng Sài Gòn – Gia Định.',
      d: 'Chủ trương của Bộ Chính trị được đề ra trong bối cảnh thế và lực cách mạng ở miền Nam áp đảo, Mỹ và chính quyền Ngô Đình Diệm phản ứng yếu ớt, từng bước đầu hàng.',
    },
    correctAnswer: { a: false, b: false, c: true, d: false },
    explanation:
      'a) Sai: Chủ trương nhằm giải phóng hoàn toàn miền Nam, kết thúc thắng lợi chiến tranh bằng tổng tiến công và nổi dậy, không phải để đàm phán. b) Sai: Truyền thống yêu nước Việt Nam đã ra đời từ hàng nghìn năm dựng nước và giữ nước, không phải đến năm 1954 hay 1975 mới ra đời. c) Đúng: Chiến dịch giải phóng Sài Gòn – Gia Định (từ 14/4/1975 mang tên Chiến dịch Hồ Chí Minh). d) Sai: Năm 1975 là chính quyền Nguyễn Văn Thiệu (Ngô Đình Diệm đã bị lật đổ năm 1963) và quân Mỹ đã rút năm 1973.',
    difficulty: 'van_dung',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần II, Câu 5',
  },
  {
    id: 'LS12-B8-020',
    lesson: 'bai-8',
    questionType: 'true_false',
    questionText:
      'Đọc đoạn nhận định tóm lược sau về đường lối Đại hội III (9/1960) và chọn Đúng hoặc Sai:',
    passage:
      '“Đặc điểm lớn nhất của cách mạng Việt Nam giai đoạn 1954–1975 là một Đảng lãnh đạo nhân dân tiến hành đồng thời hai nhiệm vụ chiến lược ở hai miền có chế độ chính trị khác nhau: cách mạng xã hội chủ nghĩa ở miền Bắc và cách mạng dân tộc dân chủ nhân dân ở miền Nam, nhằm mục tiêu chung là hòa bình, thống nhất Tổ quốc.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 8)',
    options: null,
    statements: {
      a: 'Trong giai đoạn 1954–1975, miền Bắc hoàn toàn đứng ngoài chiến tranh và không bị quân đội Mỹ đánh phá.',
      b: 'Theo Đại hội III (9/1960), cách mạng xã hội chủ nghĩa ở miền Bắc giữ vai trò quyết định nhất đối với sự phát triển của toàn bộ cách mạng Việt Nam.',
      c: 'Hai nhiệm vụ chiến lược ở hai miền Nam – Bắc tách rời hoàn toàn, không có sự chi viện hay tác động qua lại lẫn nhau.',
      d: 'Cách mạng dân tộc dân chủ nhân dân ở miền Nam giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam.',
    },
    correctAnswer: { a: false, b: true, c: false, d: true },
    explanation:
      'a) Sai: Miền Bắc hai lần hứng chịu chiến tranh phá hoại bằng không quân và hải quân của Mỹ (1964–1968 và 1972). b) Đúng: Miền Bắc xây dựng CNXH là hậu phương lớn, giữ vai trò quyết định nhất đối với sự nghiệp cách mạng cả nước. c) Sai: Hai miền gắn bó mật thiết; miền Bắc chi viện sức người, sức của cho miền Nam, còn miền Nam chiến đấu bảo vệ miền Bắc. d) Đúng: Đây là khẳng định cốt lõi trong Nghị quyết Đại hội III (9/1960).',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 8',
  },

  // ==================== BÀI 9: BẢO VỆ TỔ QUỐC SAU 4/1975 & BÀI HỌC LỊCH SỬ (16 TN + 4 Đ/S) ====================
  // TN target Bài 9: A=5, B=2, C=4, D=5 (tổng với Bài 8: A=9, B=5, C=9, D=9)
  {
    id: 'LS12-B9-001',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Cuộc chiến đấu bảo vệ biên giới Tây Nam của nhân dân Việt Nam sau tháng 4/1975 gắn với hành động xâm lược của lực lượng nào?',
    passage: null,
    options: {
      A: 'Quân đội Mỹ.',
      B: 'Chính quyền Pôn Pốt (Khơ-me Đỏ).',
      C: 'Thực dân Pháp.',
      D: 'Phát xít Nhật.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Ngay từ tháng 5/1975 và quy mô lớn từ 30/4/1977, chính quyền Pôn Pốt ở Cam-pu-chia đã cho quân khiêu khích, tấn công lấn chiếm và tàn sát dân thường ở các tỉnh biên giới Tây Nam nước ta.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 50 & ĐMH Câu 11',
  },
  {
    id: 'LS12-B9-002',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Ngày 22/12/1978, chính quyền Pôn Pốt huy động 19 sư đoàn bộ binh cùng pháo binh, xe tăng tấn công quy mô lớn vào địa bàn tỉnh nào ở Việt Nam?',
    passage: null,
    options: {
      A: 'Vĩnh Long.',
      B: 'Trà Vinh.',
      C: 'An Giang.',
      D: 'Tây Ninh.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Theo SGK Lịch sử 12 – Kết nối tri thức (tr.55), ngày 22/12/1978 quân Pôn Pốt huy động 19 sư đoàn tấn công quy mô lớn vào Tây Ninh, mở đường tiến sâu vào lãnh thổ Việt Nam.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 51',
  },
  {
    id: 'LS12-B9-003',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Sau khi đẩy lùi quân xâm lược khỏi biên giới Tây Nam, quân tình nguyện Việt Nam tiếp tục cùng quân dân Cam-pu-chia đánh đổ chính quyền Pôn Pốt dựa trên cơ sở nào?',
    passage: null,
    options: {
      A: 'Theo yêu cầu của Mặt trận Đoàn kết dân tộc cứu nước Cam-pu-chia.',
      B: 'Do sự ủy nhiệm quân sự trực tiếp của Hội đồng Bảo an Liên hợp quốc.',
      C: 'Do lo sợ quân Pôn Pốt tiến công trực tiếp vào miền Bắc Việt Nam bằng đường biển.',
      D: 'Theo hiệp ước liên minh quân sự được kí kết với tổ chức ASEAN năm 1978.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Thực hiện quyền tự vệ chính đáng và đáp lại lời kêu gọi, yêu cầu của Mặt trận Đoàn kết dân tộc cứu nước Cam-pu-chia, quân tình nguyện Việt Nam cùng nhân dân Cam-pu-chia đánh đổ chế độ diệt chủng Pôn Pốt.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 59 (chuẩn hóa đáp án nhiễu)',
  },
  {
    id: 'LS12-B9-004',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Ngày 7/1/1979 gắn với thắng lợi lịch sử nào trong cuộc chiến đấu bảo vệ biên giới Tây Nam và làm nghĩa vụ quốc tế của Việt Nam?',
    passage: null,
    options: {
      A: 'Việt Nam và Trung Quốc kí hiệp ước phân định biên giới trên đất liền.',
      B: 'Hội đồng Bảo an Liên hợp quốc ra nghị quyết đình chiến ở Đông Nam Á.',
      C: 'Thủ đô Phnôm Pênh (Cam-pu-chia) được hoàn toàn giải phóng, lật đổ chế độ diệt chủng Pôn Pốt.',
      D: 'Quân đội Việt Nam rút toàn bộ khỏi biên giới Tây Nam ngay trong ngày.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Ngày 7/1/1979, quân tình nguyện Việt Nam cùng lực lượng vũ trang cách mạng Cam-pu-chia giải phóng thủ đô Phnôm Pênh, đánh đổ hoàn toàn chế độ diệt chủng Pôn Pốt.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 9 (tr.55)',
  },
  {
    id: 'LS12-B9-005',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Ý nào sau đây KHÔNG thể hiện tình trạng căng thẳng trong quan hệ Việt – Trung những năm sau 1975 (1975–1979)?',
    passage: null,
    options: {
      A: 'Trung Quốc mở lại đường biên giới giao thương bình thường với Việt Nam.',
      B: 'Trung Quốc đơn phương chấm dứt viện trợ kinh tế, kĩ thuật và rút chuyên gia.',
      C: 'Trung Quốc đưa quân đội tiến công dọc toàn tuyến biên giới phía Bắc.',
      D: 'Xảy ra nhiều hoạt động khiêu khích, xung đột ở khu vực biên giới phía Bắc.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Cuối thập niên 1970, quan hệ Việt – Trung xấu đi nghiêm trọng (rút chuyên gia, cắt viện trợ, khiêu khích biên giới và tiến công 2/1979). Việc bình thường hóa và mở lại giao thương diễn ra từ tháng 11/1991.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 54',
  },
  {
    id: 'LS12-B9-006',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Tình hình quan hệ giữa Việt Nam và Trung Quốc trong những năm cuối thập niên 70 của thế kỉ XX diễn ra trong trạng thái nào?',
    passage: null,
    options: {
      A: 'Hòa hảo, hợp tác toàn diện.',
      B: 'Liên minh quân sự chặt chẽ.',
      C: 'Căng thẳng, xung đột biên giới.',
      D: 'Liên kết kinh tế khu vực sâu rộng.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Từ sau năm 1975 đến cuối thập niên 1970, quan hệ Việt – Trung xuất hiện nhiều bất đồng và trở nên căng thẳng, dẫn đến cuộc chiến đấu bảo vệ biên giới phía Bắc (1979–1989).',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 56',
  },
  {
    id: 'LS12-B9-007',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Ngày 17/2/1979 đánh dấu sự kiện nào ở vùng biên giới phía Bắc Việt Nam?',
    passage: null,
    options: {
      A: 'Hai nước Việt Nam – Trung Quốc tuyên bố bình thường hóa quan hệ ngoại giao.',
      B: 'Việt Nam chính thức hoàn thành cắm mốc biên giới trên đất liền.',
      C: 'Trung Quốc đơn phương rút toàn bộ lực lượng khỏi 6 tỉnh biên giới.',
      D: 'Trung Quốc huy động lực lượng lớn tiến công dọc toàn tuyến biên giới phía Bắc Việt Nam.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Sáng 17/2/1979, Trung Quốc huy động lực lượng quân sự lớn tiến công đồng loạt dọc tuyến biên giới phía Bắc từ Lai Châu đến Quảng Ninh; quân dân Việt Nam kiên cường chiến đấu bảo vệ Tổ quốc.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 9',
  },
  {
    id: 'LS12-B9-008',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Trong giai đoạn 1984–1989 của cuộc chiến đấu bảo vệ biên giới phía Bắc, mặt trận nào diễn ra chiến sự ác liệt và kéo dài nhất?',
    passage: null,
    options: {
      A: 'Mặt trận Vị Xuyên (Hà Giang).',
      B: 'Mặt trận Đường 9 – Khe Sanh (Quảng Trị).',
      C: 'Mặt trận Tây Nguyên.',
      D: 'Mặt trận Ấp Bắc (Mỹ Tho).',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Từ năm 1984 đến năm 1989, mặt trận Vị Xuyên (Hà Giang) là điểm nóng ác liệt nhất trong cuộc chiến đấu bảo vệ biên giới phía Bắc trước khi tình hình dần ổn định vào cuối năm 1989.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 9 (làm rõ mốc so với ĐC Câu 57)',
  },
  {
    id: 'LS12-B9-009',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Tháng 3/1988, quân đội Trung Quốc đã tấn công lực lượng Hải quân Việt Nam tại khu vực ba bãi đá nào thuộc quần đảo Trường Sa?',
    passage: null,
    options: {
      A: 'Gạc Ma, Cô Lin, Phú Quý.',
      B: 'Gạc Ma, Sinh Tồn, Song Tử Tây.',
      C: 'Gạc Ma, Song Tử Tây, Len Đao.',
      D: 'Gạc Ma, Cô Lin, Len Đao.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Ngày 14/3/1988, quân đội Trung Quốc nổ súng tấn công bộ đội Hải quân Việt Nam đang làm nhiệm vụ bảo vệ chủ quyền tại ba bãi đá Gạc Ma, Cô Lin và Len Đao thuộc quần đảo Trường Sa (Việt Nam giữ vững Cô Lin, Len Đao; 64 chiến sĩ anh dũng hi sinh tại Gạc Ma).',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 55 (gộp chống trùng Câu 53)',
  },
  {
    id: 'LS12-B9-010',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Trong các hoạt động sau đây, hoạt động nào KHÔNG phải là việc thực thi chủ quyền trực tiếp trên các đảo thuộc quần đảo Hoàng Sa và Trường Sa?',
    passage: null,
    options: {
      A: 'Khai thác dầu mỏ trên vùng biển Việt Nam.',
      B: 'Xây dựng bia chủ quyền trên các đảo.',
      C: 'Đưa dân ra sinh sống ổn định trên các đảo.',
      D: 'Thiết lập ngọn đèn biển, khảo sát điều kiện thổ nhưỡng trên đảo.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Các hoạt động xây bia chủ quyền, lập đơn vị hành chính, đưa dân ra sinh sống, dựng hải đăng và khảo sát thổ nhưỡng diễn ra trực tiếp trên đảo; còn khai thác dầu mỏ là hoạt động phát triển kinh tế biển tại vùng thềm lục địa.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 52',
  },
  {
    id: 'LS12-B9-011',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Từ năm 1989, để tăng cường quản lí, kiểm soát và bảo vệ chủ quyền vùng biển, thềm lục địa phía Nam, Nhà nước Việt Nam đã xây dựng hệ thống công trình nào?',
    passage: null,
    options: {
      A: 'Tuyến đường sắt xuyên Biển Đông.',
      B: 'Hệ thống cụm kinh tế – khoa học – dịch vụ (Nhà giàn DK1).',
      C: 'Căn cứ không quân chung với tổ chức ASEAN.',
      D: 'Kênh đào nối vịnh Bắc Bộ với vịnh Thái Lan.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Tháng 7/1989, Việt Nam quyết định thành lập Cụm kinh tế – khoa học – dịch vụ (gọi tắt là Nhà giàn DK1) trên thềm lục địa phía Nam nhằm bảo vệ chủ quyền và hỗ trợ hoạt động kinh tế biển.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 9',
  },
  {
    id: 'LS12-B9-012',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Hai nhiệm vụ chiến lược của cách mạng Việt Nam được xác định từ sau năm 1975 đến thời đại hiện nay là:',
    passage: null,
    options: {
      A: 'Kết hợp sức mạnh dân tộc với sức mạnh thời đại.',
      B: 'Chỉ tập trung phát triển công nghiệp nặng và quốc phòng.',
      C: 'Xây dựng và bảo vệ Tổ quốc.',
      D: 'Đấu tranh ngoại giao và giữ nguyên trạng nền kinh tế.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Trong thời kì xây dựng chủ nghĩa xã hội từ sau 1975 đến nay, Đảng và Nhà nước luôn kiên định hai nhiệm vụ chiến lược có quan hệ chặt chẽ là xây dựng và bảo vệ vững chắc Tổ quốc Việt Nam xã hội chủ nghĩa.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 61',
  },
  {
    id: 'LS12-B9-013',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Một trong những bài học lịch sử quan trọng được rút ra từ các cuộc kháng chiến bảo vệ Tổ quốc từ năm 1945 đến nay là:',
    passage: null,
    options: {
      A: 'Chỉ chú trọng sức mạnh quân sự, xem nhẹ mặt trận ngoại giao.',
      B: 'Tách rời nhiệm vụ xây dựng đất nước với bảo vệ Tổ quốc.',
      C: 'Thu hẹp khối đại đoàn kết toàn dân tộc trong thời bình.',
      D: 'Kết hợp sức mạnh dân tộc với sức mạnh thời đại.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Các bài học lớn gồm: không ngừng phát huy tinh thần yêu nước; củng cố khối đại đoàn kết toàn dân tộc; kết hợp sức mạnh dân tộc với sức mạnh thời đại; phát triển nghệ thuật quân sự, chiến tranh nhân dân; tăng cường sự lãnh đạo của Đảng.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Đề minh họa, Câu 12',
  },
  {
    id: 'LS12-B9-014',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Ngay sau đại thắng mùa Xuân năm 1975, khó khăn nghiêm trọng về đối ngoại – an ninh mà Việt Nam phải đối mặt là:',
    passage: null,
    options: {
      A: 'Chính sách bao vây, cấm vận của Mỹ và những diễn biến phức tạp trong quan hệ với Trung Quốc, Cam-pu-chia.',
      B: 'Sự quay trở lại tái chiếm của quân đội thực dân Pháp ở Nam Bộ.',
      C: 'Quân phát xít Nhật từ chối giải giáp tại phía Bắc vĩ tuyến 16.',
      D: 'Liên Xô và toàn bộ các nước Đông Âu chấm dứt mọi quan hệ ngoại giao năm 1975.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Sau năm 1975, cùng với hậu quả nặng nề của chiến tranh, Việt Nam bị Mỹ bao vây, cấm vận và đối mặt với tình hình căng thẳng ở biên giới Tây Nam (Pôn Pốt) cũng như trong quan hệ với Trung Quốc.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 9 (chuẩn hóa từ ý ĐC Câu 13)',
  },
  {
    id: 'LS12-B9-015',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Thắng lợi của quân tình nguyện Việt Nam cùng quân dân Cam-pu-chia đánh đổ chính quyền Pôn Pốt (1/1979) có ý nghĩa quốc tế nhân đạo sâu sắc nào?',
    passage: null,
    options: {
      A: 'Chấm dứt hoàn toàn cuộc Chiến tranh lạnh giữa hai siêu cường Xô – Mỹ.',
      B: 'Đưa Cam-pu-chia trở thành thành viên đầu tiên của tổ chức ASEAN.',
      C: 'Cứu nhân dân Cam-pu-chia thoát khỏi thảm họa diệt chủng và góp phần ổn định khu vực.',
      D: 'Buộc chính quyền Mỹ dỡ bỏ lệnh cấm vận đối với Việt Nam ngay năm 1979.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Sự giúp đỡ chí tình của quân tình nguyện Việt Nam đã cứu nhân dân Cam-pu-chia khỏi thảm họa diệt chủng Khơ-me Đỏ, tạo điều kiện hồi sinh đất nước Cam-pu-chia và đóng góp cho hòa bình khu vực.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 9',
  },
  {
    id: 'LS12-B9-016',
    lesson: 'bai-9',
    questionType: 'mcq',
    questionText:
      'Trong công cuộc bảo vệ chủ quyền biển, đảo hiện nay, Việt Nam kiên trì vận dụng bài học kết hợp sức mạnh dân tộc với sức mạnh thời đại theo chủ trương nào?',
    passage: null,
    options: {
      A: 'Sử dụng biện pháp quân sự trước tiên để giải quyết mọi tranh chấp.',
      B: 'Đóng cửa giao lưu quốc tế, không hợp tác với bất kì tổ chức khu vực nào.',
      C: 'Nhượng bộ chủ quyền biển, đảo để đổi lấy viện trợ kinh tế.',
      D: 'Kiên quyết, kiên trì bảo vệ chủ quyền bằng biện pháp hòa bình, trên cơ sở luật pháp quốc tế (UNCLOS 1982).',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Việt Nam nhất quán chủ trương kiên quyết, kiên trì đấu tranh bảo vệ vững chắc độc lập, chủ quyền biển, đảo bằng biện pháp hòa bình, phù hợp với Hiến chương Liên hợp quốc và Công ước Liên hợp quốc về Luật Biển năm 1982 (UNCLOS 1982).',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 9',
  },
  {
    id: 'LS12-B9-017',
    lesson: 'bai-9',
    questionType: 'true_false',
    questionText: 'Đọc đoạn tư liệu sau đây và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Giai đoạn 1 (từ ngày 30/4/1977 đến ngày 5/1/1978): Quân Pôn Pốt tấn công nhiều tuyến biên giới, tàn sát dân thường ... Cùng với việc tổ chức lực lượng vũ trang đánh lui quân địch, Đảng và Nhà nước Việt Nam nỗ lực hoạt động ngoại giao nhằm tìm kiếm giải pháp hòa bình. Giai đoạn 2 (từ ngày 6/1/1978 đến ngày 7/1/1979): Quân Pôn Pốt tiến hành xâm lược trên toàn tuyến biên giới Tây Nam. Ngày 22/12/1978, quân Pôn Pốt huy động 19 sư đoàn bộ binh cùng nhiều đơn vị pháo binh, xe tăng tấn công quy mô lớn vào Tây Ninh. Thực hiện quyền tự vệ chính đáng, quân dân Việt Nam mở cuộc tổng phản công, làm tan rã đại bộ phận quân chủ lực đối phương. Theo yêu cầu của Mặt trận Đoàn kết dân tộc cứu nước Cam-pu-chia, quân tình nguyện Việt Nam cùng quân dân Cam-pu-chia đánh đổ chính quyền Pôn Pốt. Ngày 7/1/1979, thủ đô Phnôm Pênh (Cam-pu-chia) được hoàn toàn giải phóng.” (SGK – KNTT Lịch sử 12, trang 55)',
    options: null,
    statements: {
      a: 'Tư liệu trên nói về cuộc chiến đấu bảo vệ biên giới Tây Nam của Việt Nam.',
      b: 'Cuộc chiến đấu chống Pôn Pốt của Việt Nam được toàn thể thế giới hết sức ủng hộ.',
      c: 'Trận Vị Xuyên góp phần quyết định đến thắng lợi của quân tình nguyện Việt Nam và nhân dân Cam-pu-chia trước quân Khơ-me Đỏ.',
      d: 'Cuộc chiến đấu bảo vệ biên giới Tây Nam đã bảo vệ vững chắc biên giới Tổ quốc.',
    },
    correctAnswer: { a: true, b: false, c: false, d: true },
    explanation:
      'a) Đúng: Nội dung tư liệu trình bày 2 giai đoạn của cuộc chiến đấu bảo vệ biên giới Tây Nam. b) Sai: Do bối cảnh Chiến tranh lạnh và thông tin sai lệch, một số nước và thế lực thù địch đã phản đối, tiếp tục bao vây cấm vận Việt Nam. c) Sai: Mặt trận Vị Xuyên (Hà Giang) thuộc cuộc chiến đấu bảo vệ biên giới phía Bắc, không phải Tây Nam. d) Đúng: Thắng lợi đã đập tan cuộc xâm lược, bảo vệ vững chắc chủ quyền biên giới Tây Nam.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần II, Câu 7 (đã sửa lỗi chính tả)',
  },
  {
    id: 'LS12-B9-018',
    lesson: 'bai-9',
    questionType: 'true_false',
    questionText: 'Đọc đoạn tư liệu sau và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Các cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4/1975 góp phần bảo vệ vững chắc Tổ quốc, bảo vệ cuộc sống của nhân dân; đồng thời để lại những bài học về phát huy tinh thần yêu nước, củng cố khối đại đoàn kết toàn dân và kết hợp sức mạnh dân tộc với sức mạnh thời đại.”',
    options: null,
    statements: {
      a: 'Các cuộc đấu tranh bảo vệ Tổ quốc sau năm 1975 chỉ có ý nghĩa đối với nhiệm vụ bảo vệ biên giới.',
      b: 'Một trong những ý nghĩa là góp phần bảo vệ hòa bình, ổn định ở khu vực và trên thế giới.',
      c: 'Củng cố khối đại đoàn kết toàn dân là một bài học lịch sử quan trọng.',
      d: 'Bài học kết hợp sức mạnh dân tộc với sức mạnh thời đại không còn giá trị trong hiện nay.',
    },
    correctAnswer: { a: false, b: true, c: true, d: false },
    explanation:
      'a) Sai: Còn có ý nghĩa bảo vệ độc lập, chủ quyền biển đảo, bảo vệ chế độ, cuộc sống nhân dân, làm tròn nghĩa vụ quốc tế và giữ vững hòa bình khu vực. b) Đúng: Đặc biệt là giúp giải phóng Cam-pu-chia khỏi diệt chủng và giữ ổn định Đông Nam Á. c) Đúng: Nêu trực tiếp trong tư liệu. d) Sai: Bài học này vẫn giữ nguyên giá trị trong sự nghiệp hội nhập quốc tế và bảo vệ Tổ quốc hiện nay.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Đề minh họa, Câu 16',
  },
  {
    id: 'LS12-B9-019',
    lesson: 'bai-9',
    questionType: 'true_false',
    questionText:
      'Đọc đoạn tư liệu tóm lược sau về bảo vệ biên giới phía Bắc và chủ quyền biển, đảo:',
    passage:
      '“Trong các năm 1979–1989, quân dân Việt Nam đã kiên cường chiến đấu bảo vệ toàn tuyến biên giới phía Bắc, ác liệt nhất là mặt trận Vị Xuyên (Hà Giang) giai đoạn 1984–1989. Trên Biển Đông, Việt Nam tiếp tục đấu tranh giữ vững chủ quyền đối với hai quần đảo Hoàng Sa và Trường Sa, điển hình là sự hi sinh anh dũng của các chiến sĩ Hải quân tháng 3/1988 và việc xây dựng Nhà giàn DK1 năm 1989.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 9)',
    options: null,
    statements: {
      a: 'Cuộc chiến đấu bảo vệ biên giới phía Bắc diễn ra không chỉ trong tháng 2–3/1979 mà còn kéo dài với nhiều xung đột đến năm 1989.',
      b: 'Sau tháng 3/1988, Việt Nam đã rút khỏi toàn bộ quần đảo Trường Sa và ngừng thực thi chủ quyền.',
      c: 'Hai quần đảo Hoàng Sa và Trường Sa là bộ phận lãnh thổ thiêng liêng không thể tách rời của Việt Nam.',
      d: 'Hệ thống Nhà giàn DK1 được xây dựng nhằm mục đích duy nhất là khai thác du lịch nghỉ dưỡng.',
    },
    correctAnswer: { a: true, b: false, c: true, d: false },
    explanation:
      'a) Đúng: Sau đợt tiến công 17/2/1979, xung đột biên giới vẫn tiếp diễn, đặc biệt gay go ở Vị Xuyên (1984–1989). b) Sai: Bộ đội Hải quân ta đã kiên quyết giữ vững Cô Lin, Len Đao và tiếp tục quản lí, bảo vệ các đảo, điểm đóng quân tại Trường Sa. c) Đúng: Việt Nam có đầy đủ cơ sở lịch sử và pháp lí khẳng định chủ quyền với Hoàng Sa và Trường Sa. d) Sai: Nhà giàn DK1 là cụm kinh tế – khoa học – dịch vụ gắn với nhiệm vụ trọng yếu bảo vệ chủ quyền vùng biển, thềm lục địa phía Nam.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 9',
  },
  {
    id: 'LS12-B9-020',
    lesson: 'bai-9',
    questionType: 'true_false',
    questionText:
      'Đọc nhận định tóm lược sau về các bài học lịch sử từ năm 1945 đến nay và chọn Đúng hoặc Sai:',
    passage:
      '“Từ Cách mạng tháng Tám năm 1945, kháng chiến chống thực dân Pháp (1945–1954), kháng chiến chống Mỹ, cứu nước (1954–1975) đến các cuộc chiến đấu bảo vệ Tổ quốc từ sau tháng 4/1975, dân tộc Việt Nam đã đúc kết nhiều bài học lịch sử quý giá, tạo nền tảng tư tưởng cho công cuộc xây dựng và bảo vệ đất nước hiện nay.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 9)',
    options: null,
    statements: {
      a: 'Các bài học kinh nghiệm của chiến tranh giải phóng dân tộc chỉ có ý nghĩa tham khảo lịch sử, không thể áp dụng vào thời bình.',
      b: 'Sự lãnh đạo đúng đắn, sáng suốt của Đảng là nhân tố hàng đầu bảo đảm mọi thắng lợi của cách mạng Việt Nam từ năm 1945 đến nay.',
      c: 'Phát triển nghệ thuật quân sự, chiến tranh nhân dân chỉ cần dựa vào vũ khí hiện đại nhập khẩu mà không cần xây dựng thế trận lòng dân.',
      d: 'Xây dựng khối đại đoàn kết toàn dân tộc giúp phát huy tối đa sức mạnh nội lực trong cả kháng chiến trước đây lẫn phát triển kinh tế – xã hội hiện nay.',
    },
    correctAnswer: { a: false, b: true, c: false, d: true },
    explanation:
      'a) Sai: Các bài học về yêu nước, đại đoàn kết, đối ngoại độc lập tự chủ và kết hợp sức mạnh dân tộc với thời đại vẫn rất thiết thực trong thời bình. b) Đúng: Đây là nhân tố quyết định hàng đầu xuyên suốt các giai đoạn cách mạng. c) Sai: Nền tảng của nền quốc phòng toàn dân và chiến tranh nhân dân là “thế trận lòng dân” và sức mạnh toàn dân. d) Đúng: Đại đoàn kết dân tộc luôn là nguồn lực nội sinh to lớn nhất của đất nước.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 9',
  },
]);
