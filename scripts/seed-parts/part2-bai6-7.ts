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

// BÀI 7 (16 TN + 4 Đ/S = 20 CÂU TRỌNG TÂM)
// (Bài 6 đã được rút gọn về 6 câu bổ trợ trong part1-support.ts theo đúng phân bổ Bài 7–10 trọng tâm)
export const BAI6_BAI7_QUESTIONS: Question[] = makeApproved([
  // ==================== BÀI 7: KHÁNG CHIẾN CHỐNG THỰC DÂN PHÁP 1945–1954 (16 TN + 4 Đ/S) ====================
  {
    id: 'LS12-B7-001',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Giữa thực dân Pháp và chính phủ Trung Hoa Dân Quốc đã kí thỏa thuận nào liên quan đến lãnh thổ Việt Nam đầu năm 1946?',
    passage: null,
    options: {
      A: 'Hiệp định Sơ bộ (28/2/1946).',
      B: 'Hiệp ước Hoa – Pháp (28/2/1946).',
      C: 'Hiệp định Sơ bộ (6/3/1946).',
      D: 'Hiệp ước Hoa – Pháp (27/2/1946).',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Ngày 28/2/1946, Pháp và Trung Hoa Dân Quốc kí Hiệp ước Hoa – Pháp tại Trùng Khánh, thỏa thuận để quân Pháp ra miền Bắc thay quân Trung Hoa Dân Quốc giải giáp quân Nhật.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 1',
  },
  {
    id: 'LS12-B7-002',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Quyết định nào của Hội nghị Pôt-xđam (7/1945) tạo ra những khó khăn mới cho cách mạng Đông Dương sau Chiến tranh thế giới thứ hai?',
    passage: null,
    options: {
      A: 'Sau khi tiêu diệt phát xít Đức, Liên Xô trực tiếp vào giải giáp quân Nhật ở toàn Đông Dương.',
      B: 'Trao quyền độc lập ngay lập tức cho ba nước Việt Nam, Lào và Cam-pu-chia.',
      C: 'Quân Trung Hoa Dân Quốc vào phía Bắc vĩ tuyến 16, quân Anh vào phía Nam vĩ tuyến 16 giải giáp quân Nhật ở Đông Dương.',
      D: 'Phân chia Đông Nam Á thành hai khu vực ảnh hưởng giữa Mỹ và Liên Xô.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Theo thỏa thuận Hội nghị Pôt-xđam (7/1945), việc giải giáp quân Nhật ở Đông Dương được giao cho quân Trung Hoa Dân Quốc từ vĩ tuyến 16 trở ra Bắc và quân Anh từ vĩ tuyến 16 trở vào Nam, tạo điều kiện cho các thế lực ngoại xâm và tay sai uy hiếp chính quyền non trẻ.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 8 (giao thoa Bài 2 & Bài 7)',
  },
  {
    id: 'LS12-B7-003',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Theo thỏa thuận của Hội nghị Pôt-xđam (7/1945), quân đội quốc gia châu Âu nào vào làm nhiệm vụ giải giáp quân Nhật ở phía Nam vĩ tuyến 16 tại Đông Dương?',
    passage: null,
    options: {
      A: 'Đức.',
      B: 'Hà Lan.',
      C: 'Pháp.',
      D: 'Anh.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Quân đội Anh (thuộc châu Âu) được phân công giải giáp quân Nhật ở phía Nam vĩ tuyến 16 và sau đó đã tạo điều kiện cho thực dân Pháp quay trở lại xâm lược Nam Bộ.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 18 (giao thoa Bài 2 & Bài 7)',
  },
  {
    id: 'LS12-B7-004',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Bối cảnh chủ quan thuận lợi đối với nước Việt Nam Dân chủ Cộng hòa ngay sau Cách mạng tháng Tám năm 1945 là:',
    passage: null,
    options: {
      A: 'Nền kinh tế đã phát triển hiện đại, không bị chiến tranh tàn phá.',
      B: 'Trật tự hai cực I-an-ta và Chiến tranh lạnh tác động trực tiếp đến Việt Nam.',
      C: 'Chính quyền cách mạng đã vững mạnh tuyệt đối, lực lượng vũ trang trang bị tối tân.',
      D: 'Nhân dân ta đã giành quyền làm chủ đất nước, tin tưởng và ủng hộ cách mạng, chế độ mới.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Thuận lợi cơ bản nhất sau Cách mạng tháng Tám là nhân dân đã giành quyền làm chủ, phấn khởi gắn bó với chế độ mới dưới sự lãnh đạo của Đảng và Chủ tịch Hồ Chí Minh.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 30',
  },
  {
    id: 'LS12-B7-005',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Sự kiện đánh dấu thực dân Pháp chính thức mở đầu cuộc chiến tranh xâm lược nước ta lần thứ hai là:',
    passage: null,
    options: {
      A: 'Đêm 21 rạng sáng 22/9/1945, Pháp đánh úp trụ sở Ủy ban hành chính Nam Bộ.',
      B: 'Đêm 22 rạng sáng 23/9/1945, Pháp đánh úp trụ sở Ủy ban nhân dân Nam Bộ và cơ quan tự vệ thành phố Sài Gòn.',
      C: 'Chính phủ Pháp cử Đác-giăng-li-ơ sang làm Cao ủy Đông Dương.',
      D: 'Đêm 20 rạng sáng 21/9/1945, Pháp đổ bộ trực tiếp lên cảng Hải Phòng.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Được quân Anh giúp sức, đêm 22 rạng sáng 23/9/1945, thực dân Pháp đánh úp trụ sở Ủy ban nhân dân (hành chính) Nam Bộ và cơ quan tự vệ thành phố Sài Gòn, mở đầu xâm lược Việt Nam lần thứ hai.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 12 (bổ sung rõ tháng 9/1945)',
  },
  {
    id: 'LS12-B7-006',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Ý nào sau đây KHÔNG phải là nội dung đường lối kháng chiến chống thực dân Pháp (1945–1954) của Đảng?',
    passage: null,
    options: {
      A: 'Đánh nhanh, thắng nhanh, chỉ dựa vào quân chủ lực.',
      B: 'Tranh thủ sự ủng hộ quốc tế.',
      C: 'Kháng chiến trường kì, tự lực cánh sinh.',
      D: 'Kháng chiến toàn dân, toàn diện.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Đường lối kháng chiến chống thực dân Pháp của Đảng là: toàn dân, toàn diện, trường kì, tự lực cánh sinh và tranh thủ sự ủng hộ của quốc tế. “Đánh nhanh, thắng nhanh” là âm mưu của thực dân Pháp.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 40 & ĐMH Câu 7',
  },
  {
    id: 'LS12-B7-007',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Kết quả, ý nghĩa lớn nhất của quân dân ta trong Chiến dịch Việt Bắc thu – đông năm 1947 là gì?',
    passage: null,
    options: {
      A: 'Giải phóng hoàn toàn vùng biên giới Việt – Trung dài hàng trăm ki-lô-mét.',
      B: 'Giành quyền chủ động trên chiến trường chính Bắc Bộ.',
      C: 'Làm phá sản hoàn toàn kế hoạch “đánh nhanh, thắng nhanh” của thực dân Pháp.',
      D: 'Buộc thực dân Pháp phải kí Hiệp định Giơ-ne-vơ chấm dứt chiến tranh.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Chiến thắng Việt Bắc thu – đông 1947 đã bảo vệ an toàn cơ quan đầu não kháng chiến và làm phá sản hoàn toàn kế hoạch “đánh nhanh, thắng nhanh”, buộc Pháp phải chuyển sang đánh lâu dài với ta.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 14',
  },
  {
    id: 'LS12-B7-008',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Chiến dịch tiến công lớn đầu tiên của bộ đội chủ lực Việt Nam trong cuộc kháng chiến chống thực dân Pháp là:',
    passage: null,
    options: {
      A: 'Chiến dịch Tây Bắc thu – đông 1952.',
      B: 'Chiến dịch Hòa Bình (1951–1952).',
      C: 'Chiến dịch Việt Bắc thu – đông 1947.',
      D: 'Chiến dịch Biên giới thu – đông 1950.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Chiến dịch Biên giới thu – đông 1950 là chiến dịch tiến công lớn đầu tiên do quân ta chủ động mở (khác với Việt Bắc 1947 là chiến dịch phản công).',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 34',
  },
  {
    id: 'LS12-B7-009',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Trong các nội dung sau, kết quả trực tiếp nào gắn với Chiến dịch Biên giới thu – đông năm 1950?',
    passage: null,
    options: {
      A: 'Làm phá sản kế hoạch Rơ-ve của thực dân Pháp, khai thông biên giới Việt – Trung.',
      B: 'Làm phá sản kế hoạch “đánh nhanh, thắng nhanh” của Pháp ngay từ năm đầu.',
      C: 'Đập tan hoàn toàn kế hoạch Na-va có sự hậu thuẫn của Mỹ.',
      D: 'Mở đầu phong trào Đồng khởi trên toàn miền Nam.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Thắng lợi của Chiến dịch Biên giới thu – đông 1950 đã làm phá sản kế hoạch Rơ-ve, khai thông biên giới Việt – Trung, phá thế bao vây căn cứ địa Việt Bắc và giúp ta giành thế chủ động trên chiến trường chính Bắc Bộ.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 23',
  },
  {
    id: 'LS12-B7-010',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Ngày 3/3/1951, Mặt trận Liên hiệp quốc dân Việt Nam (Mặt trận Liên Việt) ra đời trên cơ sở hợp nhất hai tổ chức nào?',
    passage: null,
    options: {
      A: 'Mặt trận Việt Minh và Hội Cứu quốc.',
      B: 'Mặt trận Việt Minh và Hội Liên Việt.',
      C: 'Mặt trận Thống nhất dân tộc phản đế Đông Dương và Mặt trận Việt Minh.',
      D: 'Mặt trận Việt Minh và Liên minh nhân dân Việt – Miên – Lào.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Ngày 3/3/1951, Mặt trận Việt Minh và Hội Liên Việt hợp nhất thành Mặt trận Liên hiệp quốc dân Việt Nam (gọi tắt là Mặt trận Liên Việt), củng cố khối đại đoàn kết toàn dân kháng chiến.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 28',
  },
  {
    id: 'LS12-B7-011',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Được sự thỏa thuận và hậu thuẫn của Mỹ, thực dân Pháp đã đề ra kế hoạch quân sự nào vào tháng 7/1953?',
    passage: null,
    options: {
      A: 'Kế hoạch “bình định cấp tốc”.',
      B: 'Kế hoạch Rơ-ve.',
      C: 'Kế hoạch Na-va.',
      D: 'Kế hoạch Đờ Lát đơ Tát-xi-nhi.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Tháng 5/1953 Pháp cử tướng Na-va sang làm Tổng chỉ huy; đến tháng 7/1953, với sự thỏa thuận và viện trợ của Mỹ, Pháp đề ra Kế hoạch Na-va hòng giành thắng lợi quyết định trong 18 tháng.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 41 & Câu 33',
  },
  {
    id: 'LS12-B7-012',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Chiến thắng nào của nhân dân Việt Nam “được ghi vào lịch sử dân tộc như một Bạch Đằng, một Chi Lăng hay một Đống Đa của thế kỉ XX”?',
    passage: null,
    options: {
      A: 'Chiến dịch Điện Biên Phủ năm 1954.',
      B: 'Chiến dịch Biên giới thu – đông 1950.',
      C: 'Chiến dịch Việt Bắc thu – đông 1947.',
      D: 'Chiến dịch Tây Bắc thu – đông 1952.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Nhận định kinh điển này đánh giá tầm vóc lịch sử vĩ đại của Chiến thắng Điện Biên Phủ (7/5/1954), “lừng lẫy năm châu, chấn động địa cầu”.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 10',
  },
  {
    id: 'LS12-B7-013',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Chiến dịch Điện Biên Phủ (1954) toàn thắng có tác dụng trực tiếp nào trên mặt trận đấu tranh ngoại giao?',
    passage: null,
    options: {
      A: 'Buộc chính quyền Mỹ phải kí kết Hiệp định Pa-ri về Việt Nam.',
      B: 'Tạo cơ sở quyết định cho việc đàm phán và kí kết Hiệp định Giơ-ne-vơ về Đông Dương.',
      C: 'Giúp Việt Nam thiết lập quan hệ ngoại giao với Liên Xô và Trung Quốc lần đầu tiên.',
      D: 'Buộc quân Trung Hoa Dân Quốc rút toàn bộ lực lượng khỏi miền Bắc.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Ngày 7/5/1954, Điện Biên Phủ toàn thắng; ngay ngày 8/5/1954 Hội nghị Giơ-ne-vơ bước vào bàn về vấn đề Đông Dương và đi đến kí kết Hiệp định Giơ-ne-vơ (21/7/1954), buộc Pháp rút quân về nước.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 46, Câu 17 & ĐMH Câu 8',
  },
  {
    id: 'LS12-B7-014',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Ý nào sau đây KHÔNG phải là nguyên nhân thắng lợi của cuộc kháng chiến chống thực dân Pháp (1945–1954)?',
    passage: null,
    options: {
      A: 'Sự ủng hộ, giúp đỡ của Liên Xô, Trung Quốc và các nước xã hội chủ nghĩa.',
      B: 'Sự lãnh đạo sáng suốt của Đảng, đứng đầu là Chủ tịch Hồ Chí Minh với đường lối đúng đắn.',
      C: 'Tinh thần đoàn kết, yêu nước của nhân dân ta được phát huy sáng tạo.',
      D: 'Sở hữu tiềm lực kinh tế và vũ khí, phương tiện chiến tranh hiện đại vượt trội đối phương.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Trong kháng chiến chống Pháp, vũ khí và phương tiện chiến tranh của ta còn thô sơ, kém xa Pháp (được Mỹ viện trợ). Thắng lợi bắt nguồn từ đường lối đúng đắn, sức mạnh đại đoàn kết, hậu phương vững chắc và đoàn kết quốc tế.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 42',
  },
  {
    id: 'LS12-B7-015',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Ngày 19/12/1946 gắn với sự kiện trọng đại nào trong cuộc kháng chiến chống thực dân Pháp?',
    passage: null,
    options: {
      A: 'Chủ tịch Hồ Chí Minh kí Tạm ước Việt – Pháp tại Pa-ri.',
      B: 'Đại hội đại biểu toàn quốc lần thứ II của Đảng khai mạc tại Tuyên Quang.',
      C: 'Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến.',
      D: 'Bộ đội ta mở màn chiến dịch tiến công tập đoàn cứ điểm Điện Biên Phủ.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Trước hành động bội ước, gửi tối hậu thư đòi tước vũ khí tự vệ Hà Nội của Pháp, tối 19/12/1946, Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến, mở đầu kháng chiến toàn quốc chống thực dân Pháp.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 7',
  },
  {
    id: 'LS12-B7-016',
    lesson: 'bai-7',
    questionType: 'mcq',
    questionText:
      'Trong cuộc tiến công chiến lược Đông – Xuân 1953–1954, điểm cốt lõi trong nghệ thuật chỉ đạo của Bộ Chính trị nhằm làm phá sản bước đầu Kế hoạch Na-va là:',
    passage: null,
    options: {
      A: 'Tập trung toàn bộ quân chủ lực đánh thẳng vào trung tâm Hà Nội và Hải Phòng.',
      B: 'Tiến công vào những hướng quan trọng về chiến lược mà địch tương đối yếu để buộc chúng phân tán lực lượng.',
      C: 'Phòng ngự bị động ở đồng bằng Bắc Bộ chờ đối phương tự rút lui.',
      D: 'Rút toàn bộ lực lượng vũ trang sang vùng căn cứ phía Bắc để tránh giao chiến.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Với phương châm “tích cực, chủ động, cơ động, linh hoạt”, ta tiến công vào các hướng chiến lược địch yếu (Tây Bắc, Trung Lào, Thượng Lào, Bắc Tây Nguyên), buộc khối quân cơ động của Na-va bị phân tán thành 5 nơi tập trung lớn.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 7',
  },
  {
    id: 'LS12-B7-017',
    lesson: 'bai-7',
    questionType: 'true_false',
    questionText: 'Cho đoạn tư liệu sau đây và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Trên thực tế, khi nổ súng tiến công Điện Biên Phủ, quân ta đã tập trung cao độ sức mạnh hiệp đồng binh chủng để đánh chiếm các cứ điểm phía bắc và khống chế các cứ điểm phía đông, mở toang cánh cửa, nhanh chóng đưa lực lượng thọc sâu vào trong lòng tập đoàn cứ điểm, phát triển trận địa tiến công, chia cắt địch, thắt chặt vòng vây, khống chế đi đến triệt hẳn tiếp tế và tiếp viện của địch. Với cách đánh hiểm ấy, tập đoàn cứ điểm của địch sớm bị phong tỏa, bị cô lập, bị chia cắt và nhanh chóng bị bóp nghẹt vì thiếu đạn dược, thiếu thuốc men, nhất là thiếu nước, lâm vào một tình trạng căng thẳng khủng khiếp.” (Phan Ngọc Liên tuyển chọn, Chiến thắng Điện Biên Phủ toàn thư, NXB Từ điển bách khoa, tr.79)',
    options: null,
    statements: {
      a: 'Trước khi mở chiến dịch Điện Biên Phủ, quân dân Việt Nam đã xây dựng hậu phương toàn diện để hạn chế tất cả các điểm mạnh của đối phương đáp ứng yêu cầu của chiến dịch.',
      b: 'Trong chiến dịch Điện Biên Phủ, quân dân ta thực hiện bao vây, đánh lấn, kết hợp tiến công quân sự với nổi dậy của quần chúng làm cho tập đoàn cứ điểm của địch sớm bị phong tỏa, cô lập.',
      c: 'Theo tư liệu, khi đánh ở Điện Biên Phủ, quân ta đã tập trung cao độ sức mạnh hiệp đồng binh chủng để đánh chiếm các cứ điểm của địch.',
      d: 'Chiến dịch Điện Biên Phủ là sự kết tinh của nghệ thuật chỉ đạo và tổ chức tiến hành chiến tranh nhân dân Việt Nam trong cuộc kháng chiến chống thực dân Pháp.',
    },
    correctAnswer: { a: false, b: false, c: true, d: true },
    explanation:
      'a) Sai: Không thể “hạn chế tất cả các điểm mạnh” (ví dụ ưu thế về không quân, hỏa lực hiện đại của Pháp – Mỹ). b) Sai: Điện Biên Phủ là chiến dịch tiến công quân sự hiệp đồng binh chủng vào tập đoàn cứ điểm, không kết hợp với nổi dậy của quần chúng. c) Đúng: Tư liệu nêu rõ “tập trung cao độ sức mạnh hiệp đồng binh chủng để đánh chiếm các cứ điểm”. d) Đúng: Đây là đỉnh cao nghệ thuật quân sự và chiến tranh nhân dân trong kháng chiến chống Pháp.',
    difficulty: 'van_dung',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần II, Câu 6',
  },
  {
    id: 'LS12-B7-018',
    lesson: 'bai-7',
    questionType: 'true_false',
    questionText: 'Đọc đoạn tư liệu sau và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Đường lối kháng chiến chống thực dân Pháp là toàn dân, toàn diện, trường kì, tự lực cánh sinh và tranh thủ sự ủng hộ quốc tế. Chiến thắng Điện Biên Phủ năm 1954 tạo cơ sở cho việc kí Hiệp định Giơ-ne-vơ về Đông Dương.”',
    options: null,
    statements: {
      a: 'Kháng chiến toàn dân thể hiện vai trò của đông đảo nhân dân trong sự nghiệp kháng chiến.',
      b: 'Đường lối kháng chiến xác định chỉ sử dụng đấu tranh quân sự, không kết hợp các mặt trận khác.',
      c: 'Chiến thắng Điện Biên Phủ góp phần quyết định tạo cơ sở cho việc kí Hiệp định Giơ-ne-vơ.',
      d: 'Thắng lợi của cuộc kháng chiến chống Pháp không có tác động đối với phong trào giải phóng dân tộc trên thế giới.',
    },
    correctAnswer: { a: true, b: false, c: true, d: false },
    explanation:
      'a) Đúng: Toàn dân tham gia kháng chiến theo khả năng của mình. b) Sai: Kháng chiến “toàn diện” kết hợp quân sự, chính trị, kinh tế, văn hóa, giáo dục và ngoại giao. c) Đúng: Tạo cơ sở quyết định đi đến kí kết Hiệp định Giơ-ne-vơ (7/1954). d) Sai: Thắng lợi này giáng đòn mạnh vào chủ nghĩa thực dân cũ và cổ vũ to lớn phong trào giải phóng dân tộc ở châu Á, châu Phi, Mỹ La-tinh.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Đề minh họa, Câu 14',
  },
  {
    id: 'LS12-B7-019',
    lesson: 'bai-7',
    questionType: 'true_false',
    questionText: 'Đọc đoạn tư liệu tóm lược sau về giai đoạn 1945–1946 và chọn Đúng hoặc Sai:',
    passage:
      '“Hơn một năm đầu sau Cách mạng tháng Tám (9/1945 – 12/1946), nước Việt Nam Dân chủ Cộng hòa đứng trước tình thế “ngàn cân treo sợi tóc”: giặc đói, giặc dốt, tài chính kiệt quệ và các thế lực ngoại xâm kéo vào. Trước Hiệp ước Hoa – Pháp (28/2/1946), Chính phủ ta kí với Pháp Hiệp định Sơ bộ (6/3/1946) và Tạm ước (14/9/1946).” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 7)',
    options: null,
    statements: {
      a: 'Ngay khi Pháp nổ súng đánh úp Sài Gòn (23/9/1945), quân dân Nam Bộ đã anh dũng đứng lên kháng chiến bảo vệ độc lập.',
      b: 'Việc kí Hiệp định Sơ bộ (6/3/1946) giúp ta loại bớt kẻ thù, đuổi nhanh quân Trung Hoa Dân Quốc về nước và có thêm thời gian hòa bình để chuẩn bị lực lượng.',
      c: 'Hiệp định Sơ bộ (6/3/1946) đã buộc thực dân Pháp công nhận Việt Nam là quốc gia hoàn toàn độc lập, thống nhất và rút ngay toàn bộ quân về nước.',
      d: 'Khi Pháp cố tình gây hấn, xâm lược cả nước, tối 19/12/1946 cuộc kháng chiến toàn quốc chính thức bùng nổ.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      'a) Đúng: Cuộc kháng chiến chống Pháp của nhân dân Nam Bộ bắt đầu từ ngày 23/9/1945. b) Đúng: Đây là sách lược “hòa để tiến” mềm dẻo, sáng suốt của Đảng và Chủ tịch Hồ Chí Minh. c) Sai: Pháp chỉ công nhận Việt Nam là một “quốc gia tự do” nằm trong Liên hiệp Pháp và được đưa 15.000 quân ra Bắc giải giáp quân Nhật. d) Đúng: Tối 19/12/1946, cả nước bước vào toàn quốc kháng chiến.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 7',
  },
  {
    id: 'LS12-B7-020',
    lesson: 'bai-7',
    questionType: 'true_false',
    questionText: 'Đọc đoạn tư liệu tóm lược sau về bước phát triển mới của kháng chiến (1950–1954):',
    passage:
      '“Từ năm 1950 đến năm 1954, cuộc kháng chiến chống thực dân Pháp phát triển toàn diện. Đầu năm 1950, Trung Quốc, Liên Xô và nhiều nước xã hội chủ nghĩa thiết lập quan hệ ngoại giao với Việt Nam. Tháng 2/1951, Đại hội đại biểu toàn quốc lần thứ II của Đảng quyết định đưa Đảng ra hoạt động công khai với tên gọi Đảng Lao động Việt Nam.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 7)',
    options: null,
    statements: {
      a: 'Việc Trung Quốc, Liên Xô đặt quan hệ ngoại giao đầu năm 1950 giúp Việt Nam bước đầu phá vỡ thế bị bao vây, cô lập về ngoại giao.',
      b: 'Tại Đại hội II (2/1951), ba nước Đông Dương tiếp tục hợp nhất dưới sự lãnh đạo chung của một đảng duy nhất là Đảng Cộng sản Đông Dương.',
      c: 'Trong kháng chiến chống Pháp, quân dân Việt Nam đã phối hợp chiến đấu cùng quân dân Lào trong các chiến dịch như Thượng Lào (1953).',
      d: 'Hiệp định Giơ-ne-vơ (7/1954) công nhận các quyền dân tộc cơ bản của nhân dân ba nước Đông Dương, nhưng nước ta tạm thời bị chia cắt ở vĩ tuyến 17.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'a) Đúng: Cách mạng Việt Nam từ đây có sự liên hệ, ủng hộ trực tiếp của các nước xã hội chủ nghĩa. b) Sai: Đại hội II chủ trương tách Đảng Cộng sản Đông Dương để mỗi nước Việt Nam, Lào, Cam-pu-chia thành lập một đảng Mác – Lê-nin riêng; ở Việt Nam lấy tên là Đảng Lao động Việt Nam. c) Đúng: Chiến dịch Thượng Lào (Xuân – hè 1953) thể hiện liên minh chiến đấu Việt – Lào. d) Đúng: Miền Bắc được hoàn toàn giải phóng, miền Nam tạm dưới quyền quản lí của đối phương chờ tổng tuyển cử.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 7',
  },
]);
