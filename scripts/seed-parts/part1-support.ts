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

// NHÓM BỔ TRỢ (20 CÂU): BÀI 4 (6 TN + 1 Đ/S = 7), BÀI 5 (5 TN + 2 Đ/S = 7), BÀI 6 (5 TN + 1 Đ/S = 6)
// Không đưa Bài 1 và Bài 2 vào ngân hàng ôn tập.
export const SUPPORT_QUESTIONS: Question[] = makeApproved([
  // ==================== BÀI 4: SỰ RA ĐỜI VÀ PHÁT TRIỂN CỦA ASEAN (6 TN + 1 Đ/S) ====================
  {
    id: 'LS12-B4-001',
    lesson: 'bai-4',
    questionType: 'mcq',
    questionText:
      'Đóng góp quan trọng nhất của ASEAN trong quá trình thành lập và phát triển hơn 50 năm qua là gì?',
    passage: null,
    options: {
      A: 'Nâng cao uy tín của ASEAN trên các diễn đàn tài chính toàn cầu.',
      B: 'Xây dựng môi trường hòa bình, ổn định ở khu vực Đông Nam Á.',
      C: 'Đưa toàn bộ các nước châu Á tham gia vào một tổ chức khu vực.',
      D: 'Hình thành một liên minh quân sự chung đủ sức răn đe bên ngoài.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Từ một khu vực chia rẽ, đối đầu trong Chiến tranh lạnh, đóng góp nổi bật và quan trọng nhất của ASEAN là xây dựng được môi trường hòa bình, ổn định và hợp tác ở Đông Nam Á.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 45',
  },
  {
    id: 'LS12-B4-002',
    lesson: 'bai-4',
    questionType: 'mcq',
    questionText:
      'Ngày 8/8/1967, Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập tại Băng Cốc với năm nước sáng lập là:',
    passage: null,
    options: {
      A: 'In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Bru-nây.',
      B: 'Thái Lan, Xin-ga-po, Ma-lai-xi-a, Mi-an-ma, Phi-líp-pin.',
      C: 'In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan.',
      D: 'In-đô-nê-xi-a, Thái Lan, Việt Nam, Xin-ga-po, Ma-lai-xi-a.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Năm nước sáng lập ASEAN (ASEAN-5) năm 1967 gồm: In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po và Thái Lan.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 4',
  },
  {
    id: 'LS12-B4-003',
    lesson: 'bai-4',
    questionType: 'mcq',
    questionText: 'Văn kiện nào sau đây tuyên bố chính thức sự ra đời của tổ chức ASEAN (8/8/1967)?',
    passage: null,
    options: {
      A: 'Tuyên bố Băng Cốc.',
      B: 'Tuyên bố Ba-li I.',
      C: 'Hiến chương ASEAN.',
      D: 'Tuyên bố Cua-la Lăm-pơ.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Ngày 8/8/1967, Bộ trưởng Ngoại giao 5 nước Đông Nam Á đã kí Tuyên bố Băng Cốc, chính thức thành lập ASEAN.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 4',
  },
  {
    id: 'LS12-B4-004',
    lesson: 'bai-4',
    questionType: 'mcq',
    questionText:
      'Văn kiện nào được kí kết năm 1976 đã xác lập các nguyên tắc cơ bản trong quan hệ ứng xử giữa các nước ASEAN, tạo bước ngoặt trong sự phát triển của tổ chức?',
    passage: null,
    options: {
      A: 'Tầm nhìn ASEAN 2020.',
      B: 'Hiệp định Khu vực mậu dịch tự do ASEAN (AFTA).',
      C: 'Hiến chương Liên hợp quốc.',
      D: 'Hiệp ước Thân thiện và Hợp tác ở Đông Nam Á (Hiệp ước Ba-li).',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Tháng 2/1976, tại Hội nghị cấp cao ASEAN lần thứ nhất ở Ba-li (In-đô-nê-xi-a), các nước kí Hiệp ước Thân thiện và Hợp tác ở Đông Nam Á (TAC / Hiệp ước Ba-li), đề ra các nguyên tắc cơ bản điều chỉnh quan hệ khu vực.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 4',
  },
  {
    id: 'LS12-B4-005',
    lesson: 'bai-4',
    questionType: 'mcq',
    questionText:
      'Ngày 28/7/1995, quốc gia nào chính thức trở thành thành viên thứ 7 của tổ chức ASEAN?',
    passage: null,
    options: {
      A: 'Bru-nây.',
      B: 'Việt Nam.',
      C: 'Lào.',
      D: 'Cam-pu-chia.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Thứ tự mở rộng ASEAN: Bru-nây (thứ 6, năm 1984), Việt Nam (thứ 7, ngày 28/7/1995), Lào và Mi-an-ma (thứ 8 và 9, năm 1997), Cam-pu-chia (thứ 10, năm 1999).',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 4',
  },
  {
    id: 'LS12-B4-006',
    lesson: 'bai-4',
    questionType: 'mcq',
    questionText:
      'Sự kiện kết nạp Cam-pu-chia vào tổ chức ASEAN tháng 4/1999 mang ý nghĩa quan trọng nào sau đây?',
    passage: null,
    options: {
      A: 'Chính thức khai sinh Cộng đồng Kinh tế ASEAN.',
      B: 'Mở đầu xu thế hòa hoãn giữa Liên Xô và Mỹ ở châu Á.',
      C: 'Hoàn thành quá trình mở rộng từ ASEAN-5 lên ASEAN-10, hiện thực hóa ý tưởng ASEAN bao trùm 10 nước Đông Nam Á.',
      D: 'Đưa ASEAN trở thành tổ chức liên minh chính trị duy nhất tại châu Á.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Ngày 30/4/1999, Cam-pu-chia trở thành thành viên thứ 10, hoàn tất quá trình mở rộng ASEAN-5 lên ASEAN-10, chuyển trọng tâm sang hợp tác phát triển sâu rộng.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 4',
  },
  {
    id: 'LS12-B4-007',
    lesson: 'bai-4',
    questionType: 'true_false',
    questionText: 'Đọc đoạn tư liệu tóm lược sau và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Sau khi thành lập năm 1967 trong bối cảnh Chiến tranh lạnh và nhu cầu hợp tác phát triển sau độc lập, ASEAN từng bước mở rộng từ 5 nước lên 10 nước vào năm 1999. Đến tháng 11/2007, các nước thành viên kí Hiến chương ASEAN (có hiệu lực từ ngày 15/12/2008), tạo cơ sở pháp lí và thể chế vững chắc cho tổ chức.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 4)',
    options: null,
    statements: {
      a: 'Một trong những lí do thúc đẩy các nước Đông Nam Á thành lập ASEAN là nhu cầu hợp tác phát triển kinh tế – xã hội và hạn chế ảnh hưởng của các cường quốc bên ngoài.',
      b: 'Ngay khi thành lập năm 1967, ASEAN đã kết nạp đầy đủ cả 10 quốc gia Đông Nam Á.',
      c: 'Lào và Mi-an-ma gia nhập ASEAN cùng năm 1997, sau khi Việt Nam đã trở thành thành viên.',
      d: 'Hiến chương ASEAN (2007) đặt nền tảng pháp lí và thể chế để ASEAN hướng tới xây dựng Cộng đồng ASEAN.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'a) Đúng: Các nước Đông Nam Á sau độc lập cần hợp tác phát triển và hạn chế sự can thiệp của cường quốc trong Chiến tranh lạnh. b) Sai: Năm 1967 chỉ có 5 nước sáng lập (ASEAN-5). c) Đúng: Việt Nam gia nhập năm 1995; Lào và Mi-an-ma gia nhập năm 1997. d) Đúng: Hiến chương ASEAN kí tháng 11/2007, hiệu lực 15/12/2008, tạo cơ sở pháp lí và tư cách pháp nhân cho ASEAN.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 4',
  },

  // ==================== BÀI 5: CỘNG ĐỒNG ASEAN (5 TN + 2 Đ/S) ====================
  {
    id: 'LS12-B5-001',
    lesson: 'bai-5',
    questionType: 'mcq',
    questionText: 'Một trong ba trụ cột của Cộng đồng ASEAN là:',
    passage: null,
    options: {
      A: 'Cộng đồng Quân sự – Quốc phòng.',
      B: 'Cộng đồng Tiền tệ – Tài chính.',
      C: 'Cộng đồng Năng lượng – Môi trường.',
      D: 'Cộng đồng Chính trị – An ninh.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Ba trụ cột của Cộng đồng ASEAN gồm: Cộng đồng Chính trị – An ninh (APSC), Cộng đồng Kinh tế (AEC) và Cộng đồng Văn hóa – Xã hội (ASCC).',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Đề minh họa, Câu 1',
  },
  {
    id: 'LS12-B5-002',
    lesson: 'bai-5',
    questionType: 'mcq',
    questionText: 'Một trong những mục tiêu tổng quát của việc xây dựng Cộng đồng ASEAN là:',
    passage: null,
    options: {
      A: 'Hình thành một liên minh quân sự thống nhất trong toàn khu vực.',
      B: 'Xây dựng một cộng đồng gắn kết và hợp tác sâu rộng trên ba trụ cột.',
      C: 'Xóa bỏ hoàn toàn chủ quyền của từng quốc gia thành viên.',
      D: 'Thống nhất một bộ máy nhà nước và chính sách quốc phòng chung.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Cộng đồng ASEAN là tổ chức liên kết liên chính phủ (không xóa bỏ chủ quyền quốc gia), hướng tới sự gắn kết, hợp tác sâu rộng trên ba trụ cột APSC, AEC và ASCC.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Đề minh họa, Câu 4',
  },
  {
    id: 'LS12-B5-003',
    lesson: 'bai-5',
    questionType: 'mcq',
    questionText:
      'Ý tưởng xây dựng Cộng đồng ASEAN lần đầu tiên được chính thức đề xuất trong văn kiện nào năm 1997?',
    passage: null,
    options: {
      A: 'Tầm nhìn ASEAN 2020.',
      B: 'Tuyên bố Băng Cốc.',
      C: 'Tuyên bố Hòa hợp ASEAN II (Ba-li II).',
      D: 'Tầm nhìn Cộng đồng ASEAN 2025.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Tháng 12/1997, tại Hội nghị cấp cao ASEAN không chính thức lần thứ 2 ở Ma-lai-xi-a, các nước thông qua Tầm nhìn ASEAN 2020, lần đầu chính thức đề xuất ý tưởng xây dựng Cộng đồng ASEAN.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 5',
  },
  {
    id: 'LS12-B5-004',
    lesson: 'bai-5',
    questionType: 'mcq',
    questionText: 'Cộng đồng ASEAN chính thức được thành lập vào ngày tháng năm nào?',
    passage: null,
    options: {
      A: 'Ngày 8/8/2007.',
      B: 'Ngày 15/12/2008.',
      C: 'Ngày 31/12/2015.',
      D: 'Ngày 1/1/2020.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Theo Tuyên bố Cua-la Lăm-pơ (22/11/2015), Cộng đồng ASEAN chính thức có hiệu lực thành lập từ ngày 31/12/2015.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 5',
  },
  {
    id: 'LS12-B5-005',
    lesson: 'bai-5',
    questionType: 'mcq',
    questionText:
      'Trụ cột nào của Cộng đồng ASEAN hướng tới xây dựng một thị trường đơn nhất và cơ sở sản xuất chung, thúc đẩy lưu chuyển tự do hàng hóa, dịch vụ, đầu tư và lao động có tay nghề?',
    passage: null,
    options: {
      A: 'Cộng đồng Chính trị – An ninh ASEAN (APSC).',
      B: 'Cộng đồng Kinh tế ASEAN (AEC).',
      C: 'Cộng đồng Văn hóa – Xã hội ASEAN (ASCC).',
      D: 'Diễn đàn Khu vực ASEAN (ARF).',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Cộng đồng Kinh tế ASEAN (AEC) nhằm tạo ra thị trường chung và cơ sở sản xuất thống nhất, nâng cao năng lực cạnh tranh và hội nhập kinh tế toàn cầu.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 5',
  },
  {
    id: 'LS12-B5-006',
    lesson: 'bai-5',
    questionType: 'true_false',
    questionText: 'Đọc đoạn tư liệu tóm lược sau và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Quá trình xây dựng Cộng đồng ASEAN trải qua nhiều dấu mốc: khởi nguồn từ Tuyên bố Băng Cốc (1967), chính thức đề xuất trong Tầm nhìn ASEAN 2020 (1997), khẳng định quyết tâm thành lập với ba trụ cột trong Tuyên bố Ba-li II (2003), triển khai Lộ trình xây dựng (2009–2015) và chính thức hình thành vào ngày 31/12/2015.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 5)',
    options: null,
    statements: {
      a: 'Tuyên bố Ba-li II (2003) đã xác định Cộng đồng ASEAN sẽ được xây dựng dựa trên ba trụ cột chính.',
      b: 'Cộng đồng ASEAN hình thành đột ngột vào năm 2015 mà không có lộ trình chuẩn bị trước.',
      c: 'Sau khi thành lập năm 2015, ASEAN tiếp tục triển khai Tầm nhìn Cộng đồng ASEAN 2025 để làm sâu sắc hơn liên kết khu vực.',
      d: 'Sự ra đời của Cộng đồng ASEAN đã thay thế hoàn toàn vai trò, luật pháp riêng của mỗi nhà nước thành viên như một nhà nước liên bang.',
    },
    correctAnswer: { a: true, b: false, c: true, d: false },
    explanation:
      'a) Đúng: Tuyên bố Ba-li II (10/2003) đề ra mục tiêu thành lập Cộng đồng ASEAN trên 3 trụ cột. b) Sai: Có quá trình chuẩn bị dài, trực tiếp là Lộ trình xây dựng Cộng đồng ASEAN 2009–2015. c) Đúng: ASEAN thông qua Tầm nhìn Cộng đồng ASEAN 2025 cùng ngày kí Tuyên bố Cua-la Lăm-pơ (2015). d) Sai: ASEAN là tổ chức liên chính phủ, tôn trọng độc lập, chủ quyền và không can thiệp công việc nội bộ, không phải nhà nước liên bang.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 5',
  },
  {
    id: 'LS12-B5-007',
    lesson: 'bai-5',
    questionType: 'true_false',
    questionText: 'Đọc nhận định tóm lược sau về ba trụ cột và thách thức của Cộng đồng ASEAN:',
    passage:
      '“Ba trụ cột của Cộng đồng ASEAN (APSC, AEC, ASCC) có mối quan hệ gắn bó, bổ trợ chặt chẽ lẫn nhau. Tuy nhiên, trong quá trình phát triển, Cộng đồng ASEAN vẫn đối mặt với nhiều thách thức từ bên trong lẫn bên ngoài khu vực.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 5)',
    options: null,
    statements: {
      a: 'Cộng đồng Chính trị – An ninh ASEAN (APSC) hướng tới xây dựng một môi trường hòa bình, an ninh và đề cao vai trò trung tâm của ASEAN ở khu vực.',
      b: 'Cộng đồng Văn hóa – Xã hội ASEAN (ASCC) lấy con người làm trung tâm, thúc đẩy phúc lợi xã hội, bảo vệ môi trường và tôn trọng bản sắc văn hóa đa dạng.',
      c: 'Một trong những thách thức nội khối của ASEAN là sự chênh lệch về trình độ phát triển kinh tế và đa dạng về thể chế chính trị giữa các nước thành viên.',
      d: 'Việt Nam chỉ tham gia trụ cột Kinh tế (AEC), chưa tham gia hai trụ cột còn lại của Cộng đồng ASEAN.',
    },
    correctAnswer: { a: true, b: true, c: true, d: false },
    explanation:
      'a) Đúng: Đây là mục tiêu cốt lõi của APSC. b) Đúng: ASCC lấy con người làm trung tâm, hướng tới phát triển bền vững và gắn kết xã hội. c) Đúng: Chênh lệch phát triển kinh tế, đa dạng chính trị – văn hóa và các vấn đề an ninh phi truyền thống là thách thức lớn của ASEAN. d) Sai: Việt Nam là thành viên tích cực, tham gia đầy đủ cả ba trụ cột APSC, AEC và ASCC.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 5',
  },

  // ==================== BÀI 6: CÁCH MẠNG THÁNG TÁM NĂM 1945 (5 TN + 1 Đ/S = 6 CÂU BỔ TRỢ) ====================
  {
    id: 'LS12-B6-001',
    lesson: 'bai-6',
    questionType: 'mcq',
    questionText:
      'Trong Cách mạng tháng Tám năm 1945, những địa phương cuối cùng trong cả nước giành được chính quyền vào ngày nào?',
    passage: null,
    options: {
      A: 'Ngày 18/8/1945.',
      B: 'Ngày 28/8/1945.',
      C: 'Ngày 19/8/1945.',
      D: 'Ngày 25/8/1945.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Ngày 28/8/1945, hai tỉnh cuối cùng là Đồng Nai Thượng và Hà Tiên giành được chính quyền, đánh dấu thắng lợi của Tổng khởi nghĩa trên phạm vi cả nước.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 9',
  },
  {
    id: 'LS12-B6-002',
    lesson: 'bai-6',
    questionType: 'mcq',
    questionText:
      'Nguyên nhân khách quan góp phần làm nên thắng lợi của Cách mạng tháng Tám năm 1945 là:',
    passage: null,
    options: {
      A: 'Thắng lợi của lực lượng Đồng minh và Hồng quân Liên Xô trong cuộc chiến chống phát xít.',
      B: 'Sự lãnh đạo sáng suốt của Đảng, đứng đầu là Chủ tịch Hồ Chí Minh.',
      C: 'Quá trình chuẩn bị lực lượng lâu dài, chu đáo trong suốt 15 năm.',
      D: 'Truyền thống yêu nước nồng nàn, nhân dân đoàn kết, đồng lòng đứng lên cứu nước.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Thắng lợi của phe Đồng minh và Hồng quân Liên Xô đánh bại phát xít Nhật (8/1945) là nguyên nhân khách quan trực tiếp tạo ra thời cơ thuận lợi. Các ý B, C, D đều là nguyên nhân chủ quan.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 16 (đã sửa lỗi chính tả)',
  },
  {
    id: 'LS12-B6-003',
    lesson: 'bai-6',
    questionType: 'mcq',
    questionText:
      'Cho các sự kiện sau trong tháng 8/1945:\n1. Hội nghị toàn quốc của Đảng họp tại Tân Trào.\n2. Nhật Bản tuyên bố đầu hàng Đồng minh.\n3. Đại hội Quốc dân họp tại Tân Trào.\n4. Ủy ban Khởi nghĩa toàn quốc được thành lập.\nSắp xếp các sự kiện trên theo đúng trình tự thời gian:',
    passage: null,
    options: {
      A: '4, 3, 2, 1.',
      B: '1, 2, 3, 4.',
      C: '3, 4, 1, 2.',
      D: '4, 1, 2, 3.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Trình tự: (4) Ủy ban Khởi nghĩa toàn quốc thành lập đêm 13/8 → (1) Hội nghị toàn quốc của Đảng khai mạc 14/8 (14–15/8) → (2) Trưa 15/8 Nhật tuyên bố đầu hàng Đồng minh không điều kiện → (3) Đại hội Quốc dân họp 16–17/8/1945.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 25',
  },
  {
    id: 'LS12-B6-004',
    lesson: 'bai-6',
    questionType: 'mcq',
    questionText:
      'Trong hai ngày 16–17/8/1945, Đại hội Quốc dân tại Tân Trào (Sơn Dương, Tuyên Quang) đã thực hiện nội dung nào sau đây?',
    passage: null,
    options: {
      A: 'Thông qua bản Luận cương chính trị đầu tiên của Đảng.',
      B: 'Ban bố Quân lệnh số 1, thành lập Ủy ban Khởi nghĩa toàn quốc.',
      C: 'Tán thành chủ trương Tổng khởi nghĩa của Đảng, thông qua 10 chính sách của Việt Minh.',
      D: 'Kí kết Hiệp định Sơ bộ với đại diện Chính phủ Pháp.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Đại hội Quốc dân tại Tân Trào (16–17/8/1945) tán thành chủ trương Tổng khởi nghĩa của Đảng, thông qua 10 chính sách lớn của Việt Minh và cử ra Ủy ban Dân tộc giải phóng Việt Nam do Hồ Chí Minh làm Chủ tịch.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 38',
  },
  {
    id: 'LS12-B6-005',
    lesson: 'bai-6',
    questionType: 'mcq',
    questionText:
      'Thắng lợi của cuộc khởi nghĩa giành chính quyền ở Hà Nội, Huế và Sài Gòn trong tháng 8/1945 có tác dụng quan trọng nào?',
    passage: null,
    options: {
      A: 'Tạo điều kiện thuận lợi và cổ vũ mạnh mẽ các địa phương còn lại trong cả nước giành chính quyền.',
      B: 'Buộc thực dân Pháp phải kí Hiệp định Giơ-ne-vơ về Đông Dương.',
      C: 'Chấm dứt hoàn toàn sự can thiệp của các nước đế quốc vào Việt Nam.',
      D: 'Đưa Việt Nam chính thức gia nhập Liên hợp quốc.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8) là ba trung tâm chính trị, kinh tế lớn nhất cả nước. Thắng lợi ở ba đô thị này đã tác động quyết định, thúc đẩy các địa phương khác nhanh chóng giành chính quyền.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Đề minh họa, Câu 6',
  },
  {
    id: 'LS12-B6-006',
    lesson: 'bai-6',
    questionType: 'true_false',
    questionText: 'Cho đoạn tư liệu sau đây và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Trước thắng lợi vĩ đại của Liên Xô đánh tan đạo quân Quan Đông của phát xít Nhật, buộc Nhật phải đầu hàng không điều kiện, Đảng ta đã kịp thời nắm lấy thời cơ có một không hai đó để phát động cao trào tổng khởi nghĩa, dựa vào lực lượng chính trị của đông đảo quần chúng ở thành thị và nông thôn kết hợp với các lực lượng vũ trang cách mạng, đập tan các cơ quan đầu não của địch ở thủ đô và các thành phố, xóa bỏ hoàn toàn hệ thống cai trị của địch ở nông thôn, giành chính quyền trong phạm vi cả nước.” (Lê Duẩn, Dưới lá cờ vẻ vang của Đảng, vì độc lập, tự do, vì chủ nghĩa xã hội, tiến lên giành những thắng lợi mới, NXB Sự thật, Hà Nội, 1976, tr.48)',
    options: null,
    statements: {
      a: 'Trong Cách mạng tháng Tám (1945), lực lượng chính trị giữ vai trò quyết định, lực lượng vũ trang giữ vai trò quan trọng đưa cách mạng giành thắng lợi.',
      b: 'Kẻ thù chính của nhân dân Việt Nam trong Cách mạng tháng Tám là thực dân Pháp và phát xít Nhật.',
      c: 'Theo đoạn tư liệu, Nhật đầu hàng Đồng minh không điều kiện là “thời cơ có một không hai” để Đảng phát động tổng khởi nghĩa giành chính quyền.',
      d: 'Đặc điểm nổi bật về phương thức giành chính quyền trong Cách mạng tháng Tám (1945) ở Việt Nam là cách mạng bạo lực, có kết hợp đấu tranh chính trị và vũ trang.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'a) Đúng: Lực lượng chính trị quần chúng đông đảo đóng vai trò quyết định, lực lượng vũ trang đóng vai trò xung kích, quan trọng. b) Sai: Sau cuộc đảo chính ngày 9/3/1945, thực dân Pháp bị lật đổ, kẻ thù chính trực tiếp trong Cách mạng tháng Tám là phát xít Nhật và tay sai. c) Đúng: Tư liệu khẳng định rõ ý này. d) Đúng: Cách mạng sử dụng bạo lực cách mạng của quần chúng, kết hợp đấu tranh chính trị và vũ trang.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần II, Câu 2',
  },
]);
