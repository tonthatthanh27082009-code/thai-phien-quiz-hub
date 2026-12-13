import type { Question } from '../../shared/types.js';

const TS = '2026-12-13T12:30:00.000Z';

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

// BÀI 10: KHÁI QUÁT VỀ CÔNG CUỘC ĐỔI MỚI TỪ NĂM 1986 ĐẾN NAY (16 TN + 4 Đ/S = 20 CÂU TRỌNG TÂM)
// Phân bố đáp án TN trong file này: A = 4, B = 5, C = 3, D = 4 (cộng với Bài 4–9 thành đúng 20/20/20/20)
export const BAI10_QUESTIONS: Question[] = makeApproved([
  {
    id: 'LS12-B10-001',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Đại hội đại biểu toàn quốc nào của Đảng Cộng sản Việt Nam (tháng 12/1986) đã chính thức đề ra đường lối Đổi mới toàn diện đất nước?',
    passage: null,
    options: {
      A: 'Đại hội đại biểu toàn quốc lần thứ IV.',
      B: 'Đại hội đại biểu toàn quốc lần thứ VI.',
      C: 'Đại hội đại biểu toàn quốc lần thứ V.',
      D: 'Đại hội đại biểu toàn quốc lần thứ VIII.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (12/1986) là bước ngoặt lịch sử, chính thức khởi xướng đường lối Đổi mới toàn diện đất nước.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-002',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Bối cảnh trong nước trực tiếp đặt ra yêu cầu cấp bách phải tiến hành công cuộc Đổi mới ở Việt Nam vào năm 1986 là gì?',
    passage: null,
    options: {
      A: 'Đất nước lâm vào tình trạng khủng hoảng kinh tế – xã hội trầm trọng, đời sống nhân dân gặp nhiều khó khăn.',
      B: 'Việt Nam vừa hoàn thành cuộc Tổng tiến công và nổi dậy Xuân 1975 nhưng chưa thống nhất về mặt nhà nước.',
      C: 'Nền kinh tế Việt Nam đã phát triển công nghiệp hóa hiện đại nhưng thiếu thị trường tiêu thụ.',
      D: 'Việt Nam vừa gia nhập Tổ chức Thương mại Thế giới (WTO) và cần điều chỉnh luật pháp.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Sau 10 năm xây dựng đất nước (1976–1985), do hậu quả chiến tranh, bao vây cấm vận và sai lầm kéo dài của cơ chế tập trung quan liêu, bao cấp, Việt Nam lâm vào khủng hoảng kinh tế – xã hội nghiêm trọng.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-003',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Trong đường lối Đổi mới do Đại hội VI (12/1986) xác định, Đảng chủ trương đổi mới toàn diện và đồng bộ, nhưng lấy đổi mới lĩnh vực nào làm trọng tâm?',
    passage: null,
    options: {
      A: 'Quốc phòng – an ninh.',
      B: 'Văn hóa – giáo dục.',
      C: 'Cải cách thể chế chính trị đa nguyên.',
      D: 'Kinh tế.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Đảng xác định đổi mới phải toàn diện và đồng bộ từ kinh tế, chính trị đến văn hóa, xã hội, đối ngoại, trong đó đổi mới kinh tế là trọng tâm để tháo gỡ khó khăn và tạo nền tảng phát triển.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-004',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Nội dung cốt lõi trong đổi mới cơ chế quản lí kinh tế của Việt Nam từ Đại hội VI (12/1986) là xóa bỏ cơ chế tập trung quan liêu, bao cấp để chuyển sang:',
    passage: null,
    options: {
      A: 'nền kinh tế tự cấp, tự túc hoàn toàn đóng cửa với bên ngoài.',
      B: 'nền kinh tế chỉ do thành phần kinh tế nhà nước độc quyền quản lí mọi khâu.',
      C: 'cơ chế thị trường có sự quản lí của Nhà nước theo định hướng xã hội chủ nghĩa.',
      D: 'cơ chế thị trường tự do tuyệt đối, không có sự điều tiết của Nhà nước.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Chuyển từ cơ chế kế hoạch hóa tập trung quan liêu, bao cấp sang cơ chế thị trường có sự quản lí của Nhà nước theo định hướng XHCN là bước đột phá tư duy kinh tế của công cuộc Đổi mới.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-005',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Trong giai đoạn khởi đầu Đổi mới (1986–1995), Đại hội VI đã đề ra và tập trung thực hiện Ba chương trình kinh tế lớn nào?',
    passage: null,
    options: {
      A: 'Công nghiệp nặng, năng lượng hạt nhân và giao thông hàng không.',
      B: 'Lương thực – thực phẩm, hàng tiêu dùng và hàng xuất khẩu.',
      C: 'Thương mại điện tử, kinh tế số và du lịch quốc tế.',
      D: 'Khai khoáng, luyện kim và chế tạo máy hạng nặng.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Đại hội VI (12/1986) xác định tập trung sức người, sức của thực hiện Ba chương trình kinh tế lớn: Lương thực – thực phẩm, Hàng tiêu dùng và Hàng xuất khẩu để giải quyết nhu cầu cấp thiết của nhân dân và mở rộng xuất khẩu.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-006',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Trong giai đoạn 1986–1995, chủ trương đổi mới cơ cấu kinh tế của Đảng xác định xây dựng nền kinh tế như thế nào?',
    passage: null,
    options: {
      A: 'Nền kinh tế hàng hóa nhiều thành phần, trong đó kinh tế nhà nước giữ vai trò chủ đạo.',
      B: 'Nền kinh tế thuần nhất chỉ gồm kinh tế quốc doanh và hợp tác xã.',
      C: 'Nền kinh tế tư bản tư nhân chi phối toàn bộ các ngành then chốt.',
      D: 'Nền kinh tế chỉ tập trung sản xuất nông nghiệp, tạm dừng phát triển công nghiệp.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Đảng chủ trương phát triển nền kinh tế hàng hóa nhiều thành phần (kinh tế nhà nước, kinh tế tập thể, kinh tế tư nhân, có vốn đầu tư nước ngoài...), trong đó kinh tế nhà nước giữ vai trò chủ đạo.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-007',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Trong giai đoạn 1986–1995, đường lối đối ngoại mới của Việt Nam được định hướng theo phương châm nào?',
    passage: null,
    options: {
      A: 'Chỉ duy trì quan hệ ngoại giao với các nước thuộc hệ thống xã hội chủ nghĩa.',
      B: 'Hạn chế tối đa tiếp xúc với các nước tư bản phát triển để bảo vệ sản xuất trong nước.',
      C: 'Tham gia liên minh quân sự khu vực để phá thế bao vây kinh tế.',
      D: 'Độc lập, tự chủ, đa phương hóa, đa dạng hóa quan hệ quốc tế; Việt Nam muốn là bạn với tất cả các nước.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Đại hội VII (1991) khẳng định mạnh mẽ đường lối đối ngoại độc lập, tự chủ, đa phương hóa, đa dạng hóa với phương châm “Việt Nam muốn là bạn với tất cả các nước trong cộng đồng thế giới, phấn đấu vì hòa bình, độc lập và phát triển”.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-008',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Một trong những nội dung cơ bản về đổi mới chính trị của Việt Nam trong công cuộc Đổi mới từ năm 1986 đến nay là:',
    passage: null,
    options: {
      A: 'Chuyển đổi thể chế sang chế độ đa nguyên chính trị, đa đảng đối lập.',
      B: 'Xây dựng Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân, vì nhân dân.',
      C: 'Giải thể các tổ chức chính trị – xã hội trong hệ thống chính trị.',
      D: 'Tách rời hoàn toàn chức năng quản lí của Nhà nước khỏi hoạt động kinh tế.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Đổi mới chính trị ở Việt Nam giữ vững định hướng XHCN và sự lãnh đạo của Đảng, tập trung xây dựng Nhà nước pháp quyền XHCN của dân, do dân, vì dân, cải cách hành chính và phát huy quyền làm chủ của nhân dân.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-009',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Theo SGK Lịch sử 12 (bộ Kết nối tri thức với cuộc sống), công cuộc Đổi mới ở Việt Nam từ năm 1986 đến nay được phân chia thành ba giai đoạn lớn nào?',
    passage: null,
    options: {
      A: 'Giai đoạn 1986–1995, giai đoạn 1996–2006 và giai đoạn từ năm 2006 đến nay.',
      B: 'Giai đoạn 1975–1986, giai đoạn 1986–2000 và giai đoạn từ năm 2000 đến nay.',
      C: 'Giai đoạn 1986–1991, giai đoạn 1991–2010 và giai đoạn từ năm 2010 đến nay.',
      D: 'Giai đoạn 1986–2000, giai đoạn 2000–2015 và giai đoạn từ năm 2015 đến nay.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'SGK Lịch sử 12 – Kết nối tri thức (Bài 10) chia công cuộc Đổi mới thành 3 giai đoạn: (1) Khởi đầu Đổi mới (1986–1995), (2) Đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế (1996–2006), (3) Tiếp tục đẩy mạnh CNH, HĐH và hội nhập quốc tế sâu rộng (từ năm 2006 đến nay).',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-010',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Đại hội đại biểu toàn quốc lần thứ VIII của Đảng (tháng 6/1996) đánh dấu Việt Nam chuyển sang thời kì mới nào của công cuộc Đổi mới?',
    passage: null,
    options: {
      A: 'Thời kì khôi phục kinh tế ngay sau khi thống nhất đất nước.',
      B: 'Thời kì thí điểm xóa bỏ cơ chế bao cấp trong nông nghiệp.',
      C: 'Thời kì đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế.',
      D: 'Thời kì hoàn thành phổ cập chuyển đổi số trên toàn quốc.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Sau khi đất nước ra khỏi khủng hoảng kinh tế – xã hội, Đại hội VIII (6/1996) khẳng định đất nước chuyển sang thời kì phát triển mới: đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-011',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Tiền đề quan trọng nhất giúp Việt Nam bước sang giai đoạn đẩy mạnh công nghiệp hóa, hiện đại hóa từ năm 1996 là:',
    passage: null,
    options: {
      A: 'Việt Nam đã hoàn tất đàm phán và trở thành thành viên chính thức của WTO.',
      B: 'Liên Xô và hệ thống xã hội chủ nghĩa ở Đông Âu đã khôi phục lại viện trợ.',
      C: 'Nước ta đã trở thành quốc gia phát triển có thu nhập cao hàng đầu châu Á.',
      D: 'Đất nước đã cơ bản thoát khỏi khủng hoảng kinh tế – xã hội, ổn định chính trị và đời sống nhân dân được cải thiện.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Thành tựu của 10 năm đầu Đổi mới (1986–1995) đã đẩy lùi lạm phát, đưa đất nước thoát khỏi khủng hoảng kinh tế – xã hội, tạo thế và lực vững chắc cho giai đoạn 1996–2006.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-012',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Trong quá trình hội nhập kinh tế quốc tế giai đoạn 1996–2006, Việt Nam đã chính thức gia nhập diễn đàn liên kết kinh tế nào ở khu vực châu Á – Thái Bình Dương vào tháng 11/1998?',
    passage: null,
    options: {
      A: 'AFTA (Khu vực mậu dịch tự do ASEAN).',
      B: 'APEC (Diễn đàn Hợp tác Kinh tế châu Á – Thái Bình Dương).',
      C: 'EU (Liên minh châu Âu).',
      D: 'WTO (Tổ chức Thương mại Thế giới).',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Ngày 15/11/1998, Việt Nam chính thức trở thành thành viên của Diễn đàn Hợp tác Kinh tế châu Á – Thái Bình Dương (APEC), mở rộng hội nhập kinh tế khu vực châu Á – Thái Bình Dương.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương THPT Thái Phiên – Phần I, Câu 15 (chuẩn hóa ngữ cảnh Bài 10)',
  },
  {
    id: 'LS12-B10-013',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Trong chủ trương đẩy mạnh công nghiệp hóa, hiện đại hóa (1996–2006), Đảng và Nhà nước Việt Nam xác định lĩnh vực nào là “quốc sách hàng đầu”?',
    passage: null,
    options: {
      A: 'Giáo dục – đào tạo và khoa học – công nghệ.',
      B: 'Khai thác tài nguyên khoáng sản thô.',
      C: 'Phát triển nông nghiệp thủ công truyền thống.',
      D: 'Xuất khẩu lao động phổ thông.',
    },
    statements: null,
    correctAnswer: 'A',
    explanation:
      'Đại hội VIII (1996) và các văn kiện giai đoạn 1996–2006 khẳng định coi phát triển giáo dục – đào tạo cùng với khoa học và công nghệ là quốc sách hàng đầu, nền tảng và động lực cho công nghiệp hóa, hiện đại hóa.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-014',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Đại hội đại biểu toàn quốc lần thứ X của Đảng (tháng 4/2006) mở đầu giai đoạn từ năm 2006 đến nay với chủ trương lớn nào?',
    passage: null,
    options: {
      A: 'Bắt đầu xóa bỏ cơ chế bao cấp và triển khai Ba chương trình kinh tế lớn.',
      B: 'Tập trung khôi phục kinh tế sau chiến tranh và cải cách ruộng đất.',
      C: 'Tiếp tục đẩy mạnh toàn diện công cuộc Đổi mới, công nghiệp hóa, hiện đại hóa và hội nhập quốc tế sâu rộng.',
      D: 'Thu hẹp quan hệ kinh tế đối ngoại để ưu tiên thị trường nội địa.',
    },
    statements: null,
    correctAnswer: 'C',
    explanation:
      'Từ Đại hội X (2006) và các kì Đại hội XI, XII, XIII đến nay, Việt Nam chủ trương tiếp tục đẩy mạnh toàn diện, đồng bộ công cuộc Đổi mới, sớm ra khỏi tình trạng kém phát triển và chủ động hội nhập quốc tế sâu rộng.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-015',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'So với giai đoạn 1996–2006, bước phát triển mới về tư duy đối ngoại của Việt Nam trong giai đoạn từ năm 2006 đến nay là chuyển từ “hội nhập kinh tế quốc tế” sang:',
    passage: null,
    options: {
      A: 'chỉ hội nhập song phương với các nước láng giềng Đông Nam Á.',
      B: 'chủ động, tích cực hội nhập quốc tế toàn diện và sâu rộng trên nhiều lĩnh vực.',
      C: 'tham gia các liên minh quân sự nhằm nâng cao vị thế an ninh.',
      D: 'giới hạn hợp tác ở lĩnh vực trao đổi văn hóa và du lịch.',
    },
    statements: null,
    correctAnswer: 'B',
    explanation:
      'Từ giai đoạn 2006 đến nay (khẳng định rõ tại Đại hội XI – 2011 và các đại hội tiếp theo), Việt Nam chuyển từ “hội nhập kinh tế quốc tế” sang “chủ động, tích cực hội nhập quốc tế” toàn diện cả kinh tế, chính trị, văn hóa, quốc phòng – an ninh.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-016',
    lesson: 'bai-10',
    questionType: 'mcq',
    questionText:
      'Nhận định nào sau đây phản ánh đúng bản chất và nguyên tắc xuyên suốt của công cuộc Đổi mới ở Việt Nam từ năm 1986 đến nay?',
    passage: null,
    options: {
      A: 'Từ bỏ hoàn toàn mục tiêu chủ nghĩa xã hội để xây dựng kinh tế tư bản chủ nghĩa.',
      B: 'Sao chép nguyên mẫu mô hình cải tổ chính trị của Liên Xô và các nước Đông Âu.',
      C: 'Chỉ đổi mới kinh tế mà giữ nguyên toàn bộ bộ máy hành chính và đường lối đối ngoại cũ.',
      D: 'Không thay đổi mục tiêu chủ nghĩa xã hội mà làm cho mục tiêu ấy được thực hiện hiệu quả hơn bằng quan niệm, hình thức và bước đi phù hợp.',
    },
    statements: null,
    correctAnswer: 'D',
    explanation:
      'Đổi mới ở Việt Nam kiên định mục tiêu độc lập dân tộc và chủ nghĩa xã hội, đổi mới toàn diện, đồng bộ, có bước đi vững chắc phù hợp thực tiễn Việt Nam và xu thế thời đại.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-017',
    lesson: 'bai-10',
    questionType: 'true_false',
    questionText:
      'Đọc đoạn tư liệu tóm lược sau về giai đoạn khởi đầu Đổi mới (1986–1995) và chọn Đúng hoặc Sai:',
    passage:
      '“Trước tình trạng khủng hoảng kinh tế – xã hội trầm trọng trong nước và những biến động lớn trên thế giới, Đại hội VI của Đảng (12/1986) đã đề ra đường lối Đổi mới toàn diện đất nước với tinh thần nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật. Trọng tâm giai đoạn 1986–1995 là đổi mới kinh tế, xóa bỏ cơ chế bao cấp, phát triển kinh tế hàng hóa nhiều thành phần và mở rộng quan hệ đối ngoại.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 10)',
    options: null,
    statements: {
      a: 'Đại hội VI (12/1986) đã mở đầu công cuộc Đổi mới toàn diện ở Việt Nam trên cơ sở nhìn thẳng vào thực trạng đất nước.',
      b: 'Trong giai đoạn 1986–1995, Việt Nam chỉ thực hiện đổi mới kinh tế, hoàn toàn không tiến hành đổi mới về chính trị và đối ngoại.',
      c: 'Phát triển nền kinh tế hàng hóa nhiều thành phần và thực hiện Ba chương trình kinh tế lớn là trọng tâm đổi mới kinh tế giai đoạn 1986–1995.',
      d: 'Thắng lợi bước đầu của giai đoạn 1986–1995 đã đưa Việt Nam cơ bản thoát khỏi khủng hoảng kinh tế – xã hội.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'a) Đúng: Đại hội VI (12/1986) mở đầu đường lối Đổi mới toàn diện. b) Sai: Đổi mới kinh tế là trọng tâm nhưng vẫn gắn đồng bộ với đổi mới chính trị (xây dựng Nhà nước pháp quyền XHCN), văn hóa – xã hội và đối ngoại (đa phương hóa, đa dạng hóa). c) Đúng: Nêu trực tiếp trong nội dung Đổi mới 1986–1995. d) Đúng: Đến năm 1995–1996 nước ta cơ bản ra khỏi khủng hoảng kinh tế – xã hội.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-018',
    lesson: 'bai-10',
    questionType: 'true_false',
    questionText:
      'Đọc đoạn tư liệu tóm lược sau về giai đoạn 1996–2006 và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      '“Từ Đại hội VIII (1996) đến trước Đại hội X (2006), Việt Nam bước vào thời kì đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế. Nhà nước tiếp tục hoàn thiện thể chế kinh tế thị trường định hướng xã hội chủ nghĩa, phát huy nội lực kết hợp thu hút nguồn lực bên ngoài, đẩy mạnh mở cửa hội nhập khu vực và toàn cầu.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 10)',
    options: null,
    statements: {
      a: 'Đại hội VIII (1996) xác định đất nước chuyển sang thời kì đẩy mạnh công nghiệp hóa, hiện đại hóa.',
      b: 'Trong giai đoạn 1996–2006, Việt Nam xóa bỏ hoàn toàn vai trò chủ đạo của kinh tế nhà nước.',
      c: 'Giai đoạn 1996–2006 gắn với nhiều bước tiến hội nhập kinh tế quốc tế quan trọng như gia nhập APEC (1998) và kí Hiệp định thương mại Việt – Mỹ (2000).',
      d: 'Công nghiệp hóa, hiện đại hóa trong giai đoạn này chỉ tập trung vào công nghiệp nặng ở đô thị, bỏ qua nông nghiệp và nông thôn.',
    },
    correctAnswer: { a: true, b: false, c: true, d: false },
    explanation:
      'a) Đúng: Đây là dấu mốc lớn của Đại hội VIII (6/1996). b) Sai: Mô hình kinh tế thị trường định hướng XHCN luôn khẳng định kinh tế nhà nước giữ vai trò chủ đạo, đồng thời khuyến khích các thành phần kinh tế phát triển bình đẳng. c) Đúng: Các mốc đối ngoại – hội nhập tiêu biểu giai đoạn 1996–2006 gồm gia nhập APEC (1998), kí BTA Việt – Mỹ (2000) và đẩy nhanh đàm phán WTO. d) Sai: Đảng đặc biệt coi trọng công nghiệp hóa, hiện đại hóa nông nghiệp, nông thôn.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-019',
    lesson: 'bai-10',
    questionType: 'true_false',
    questionText:
      'Đọc đoạn tư liệu tóm lược sau về giai đoạn từ năm 2006 đến nay và chọn Đúng hoặc Sai:',
    passage:
      '“Từ Đại hội X (2006) qua các Đại hội XI, XII, XIII đến nay, Việt Nam tiếp tục đẩy mạnh toàn diện, đồng bộ công cuộc Đổi mới, cơ cấu lại nền kinh tế gắn với đổi mới mô hình tăng trưởng, chú trọng phát triển bền vững, chuyển đổi số và chủ động, tích cực hội nhập quốc tế sâu rộng, toàn diện.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 10)',
    options: null,
    statements: {
      a: 'Từ năm 2006 đến nay, Việt Nam thu hẹp hội nhập quốc tế chỉ còn trong phạm vi thương mại song phương.',
      b: 'Việc Việt Nam trở thành thành viên chính thức của Tổ chức Thương mại Thế giới (WTO) vào năm 2007 đánh dấu bước hội nhập sâu vào kinh tế toàn cầu.',
      c: 'Trong giai đoạn này, Việt Nam gắn tăng trưởng kinh tế với tiến bộ, công bằng xã hội, bảo vệ môi trường và chuyển đổi số.',
      d: 'Từ năm 2006 đến nay, hội nhập quốc tế của Việt Nam chỉ giới hạn trong lĩnh vực kinh tế, chưa mở rộng sang chính trị hay quốc phòng – an ninh.',
    },
    correctAnswer: { a: false, b: true, c: true, d: false },
    explanation:
      'a) Sai: Việt Nam mở rộng hội nhập đa phương sâu rộng, kí kết nhiều hiệp định thương mại tự do thế hệ mới (CPTPP, EVFTA...). b) Đúng: Ngày 11/1/2007, Việt Nam chính thức trở thành thành viên thứ 150 của WTO. c) Đúng: Phát triển nhanh gắn với bền vững, công bằng xã hội, kinh tế xanh và chuyển đổi số là định hướng lớn của giai đoạn này. d) Sai: Việt Nam chuyển sang hội nhập quốc tế toàn diện trên tất cả các lĩnh vực kinh tế, chính trị, văn hóa, quốc phòng – an ninh.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
  {
    id: 'LS12-B10-020',
    lesson: 'bai-10',
    questionType: 'true_false',
    questionText:
      'Đọc nhận định khái quát sau về tiến trình Đổi mới từ năm 1986 đến nay và chọn Đúng hoặc Sai:',
    passage:
      '“Qua gần bốn thập kỉ tiến hành Đổi mới (từ năm 1986 đến nay), Việt Nam đã vượt qua khủng hoảng, ra khỏi tình trạng kém phát triển, giữ vững ổn định chính trị – xã hội, nâng cao đời sống nhân dân và không ngừng mở rộng vị thế, uy tín trên trường quốc tế.” (Tóm lược theo SGK Lịch sử 12 – Kết nối tri thức, Bài 10)',
    options: null,
    statements: {
      a: 'Công cuộc Đổi mới ở Việt Nam được tiến hành toàn diện, có trọng tâm, với bước đi vững chắc phù hợp thực tiễn đất nước.',
      b: 'Một trong những thành công lớn của Đổi mới là kết hợp phát huy sức mạnh nội lực dân tộc với tranh thủ nguồn lực, cơ hội từ hội nhập quốc tế.',
      c: 'Đổi mới kinh tế sang cơ chế thị trường đồng nghĩa với việc từ bỏ vai trò lãnh đạo của Đảng và định hướng xã hội chủ nghĩa.',
      d: 'Thắng lợi của công cuộc Đổi mới đã góp phần củng cố vững chắc độc lập, chủ quyền và nâng cao vị thế quốc tế của Việt Nam.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      'a) Đúng: Đổi mới toàn diện, đồng bộ nhưng có trọng tâm, bước đi phù hợp đã giúp Việt Nam giữ vững ổn định chính trị và phát triển. b) Đúng: Kết hợp nội lực (quyết định) với ngoại lực (quan trọng) là bài học lớn của Đổi mới. c) Sai: Việt Nam xây dựng kinh tế thị trường định hướng XHCN dưới sự lãnh đạo của Đảng Cộng sản Việt Nam. d) Đúng: Tiềm lực kinh tế, quốc phòng và vị thế đối ngoại của Việt Nam ngày càng được nâng cao.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – SGK Lịch sử 12 (KNTT), Bài 10',
  },
]);
