import fs from 'node:fs';
import path from 'node:path';
import type {
  DifficultyLevel,
  GeographyLessonId,
  McqOptionKey,
  McqOptions,
  Question,
  QuestionSource,
  ReviewStatus,
  StatementKey,
  TfAnswer,
  TfStatements,
} from '../shared/types.js';

const NOW = '2026-12-13T16:00:00.000Z';

interface RawMcq {
  id: string;
  lesson: GeographyLessonId;
  questionText: string;
  passage?: string | null;
  options: McqOptions;
  correctAnswer: McqOptionKey;
  explanation: string;
  difficulty: DifficultyLevel;
  source: QuestionSource;
  sourceRef: string;
  reviewStatus?: ReviewStatus;
  reviewNote?: string | null;
}

interface RawTf {
  id: string;
  lesson: GeographyLessonId;
  questionText: string;
  passage: string;
  statements: TfStatements;
  correctAnswer: TfAnswer;
  explanation: string;
  difficulty: DifficultyLevel;
  source: QuestionSource;
  sourceRef: string;
  reviewStatus?: ReviewStatus;
  reviewNote?: string | null;
}

function makeMcq(r: RawMcq): Question {
  return {
    id: r.id,
    subject: 'dia-ly-12',
    lesson: r.lesson,
    questionType: 'mcq',
    questionText: r.questionText,
    passage: r.passage ?? null,
    options: r.options,
    statements: null,
    correctAnswer: r.correctAnswer,
    explanation: r.explanation,
    difficulty: r.difficulty,
    source: r.source,
    sourceRef: r.sourceRef,
    reviewStatus: r.reviewStatus ?? 'approved',
    reviewNote: r.reviewNote ?? null,
    createdAt: NOW,
    updatedAt: NOW,
  };
}

function makeTf(r: RawTf): Question {
  return {
    id: r.id,
    subject: 'dia-ly-12',
    lesson: r.lesson,
    questionType: 'true_false',
    questionText: r.questionText,
    passage: r.passage,
    options: null,
    statements: r.statements,
    correctAnswer: r.correctAnswer,
    explanation: r.explanation,
    difficulty: r.difficulty,
    source: r.source,
    sourceRef: r.sourceRef,
    reviewStatus: r.reviewStatus ?? 'approved',
    reviewNote: r.reviewNote ?? null,
    createdAt: NOW,
    updatedAt: NOW,
  };
}

// ==================== 1. LAO ĐỘNG & VIỆC LÀM (10 câu: 8 MCQ + 2 Đ/S) ====================
const laoDongMcq: RawMcq[] = [
  {
    id: 'DL12-LD-001',
    lesson: 'dia-lao-dong',
    questionText: 'Lao động ở nước ta hiện nay có đặc điểm nào sau đây?',
    options: {
      A: 'Chỉ sản xuất nông nghiệp.',
      B: 'Có tác phong công nghiệp rất cao.',
      C: 'Số lượng ngày càng tăng.',
      D: 'Phân bố đều giữa các vùng.',
    },
    correctAnswer: 'C',
    explanation:
      'Do quy mô dân số đông và cơ cấu dân số trong độ tuổi lao động lớn nên lực lượng lao động nước ta có số lượng dồi dào và ngày càng tăng (năm 2023 đạt 51,3 triệu người). Tác phong công nghiệp còn hạn chế và phân bố lao động không đều giữa các vùng.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 1',
  },
  {
    id: 'DL12-LD-002',
    lesson: 'dia-lao-dong',
    questionText: 'Nguồn lao động ở nước ta hiện nay KHÔNG có đặc điểm nào sau đây?',
    options: {
      A: 'Lao động dồi dào, tăng nhanh.',
      B: 'Chất lượng lao động ngày càng tăng lên.',
      C: 'Cơ cấu sử dụng lao động có sự thay đổi.',
      D: 'Phần lớn tập trung ở khu vực thành thị.',
    },
    correctAnswer: 'D',
    explanation:
      'Phần lớn lao động nước ta hiện nay vẫn tập trung ở khu vực nông thôn (khoảng trên 60%), khu vực thành thị tuy tăng nhưng chưa chiếm phần lớn.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 2',
  },
  {
    id: 'DL12-LD-003',
    lesson: 'dia-lao-dong',
    questionText: 'Phát biểu nào sau đây đúng với đặc điểm lao động ở nước ta hiện nay?',
    options: {
      A: 'Chất lượng ngày càng tăng lên.',
      B: 'Phần lớn đã qua đào tạo có bằng cấp, chứng chỉ.',
      C: 'Nhiều kinh nghiệm nhất trong lĩnh vực dịch vụ cao cấp.',
      D: 'Phân bố đồng đều giữa đồng bằng và miền núi.',
    },
    correctAnswer: 'A',
    explanation:
      'Nhờ thành tựu phát triển giáo dục, y tế và đào tạo nghề, chất lượng nguồn lao động nước ta ngày càng tăng. Tuy nhiên, tỉ lệ lao động qua đào tạo có bằng, chứng chỉ vẫn chưa chiếm phần lớn và phân bố không đều.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 3',
  },
  {
    id: 'DL12-LD-004',
    lesson: 'dia-lao-dong',
    questionText:
      'Năm 2023, dân số nước ta là 100,3 triệu người, lực lượng lao động là 51,3 triệu người. Tỉ lệ lực lượng lao động so với tổng số dân năm 2023 (làm tròn đến một chữ số thập phân) là bao nhiêu?',
    options: {
      A: '48,9%.',
      B: '51,1%.',
      C: '53,4%.',
      D: '45,6%.',
    },
    correctAnswer: 'B',
    explanation:
      'Áp dụng công thức: Tỉ lệ lao động = (Lực lượng lao động / Tổng dân số) × 100% = (51,3 / 100,3) × 100% ≈ 51,146% → làm tròn đến một chữ số thập phân là 51,1%.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần III Câu 1 (chuyển sang ABCD)',
  },
  {
    id: 'DL12-LD-005',
    lesson: 'dia-lao-dong',
    questionText:
      'Cơ cấu lao động theo ngành kinh tế ở nước ta hiện nay đang chuyển dịch theo xu hướng nào sau đây?',
    options: {
      A: 'Tăng nhanh tỉ trọng lao động nông, lâm nghiệp và thủy sản.',
      B: 'Giảm tỉ trọng lao động công nghiệp, xây dựng và dịch vụ.',
      C: 'Giữ nguyên tỉ trọng lao động giữa các khu vực kinh tế.',
      D: 'Giảm tỉ trọng nông, lâm, thủy sản; tăng công nghiệp, xây dựng và dịch vụ.',
    },
    correctAnswer: 'D',
    explanation:
      'Gắn với quá trình công nghiệp hóa, hiện đại hóa, tỉ trọng lao động trong khu vực nông – lâm – thủy sản giảm dần, trong khi tỉ trọng lao động trong công nghiệp – xây dựng và dịch vụ tăng lên.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Lao động & Việc làm)',
  },
  {
    id: 'DL12-LD-006',
    lesson: 'dia-lao-dong',
    questionText:
      'Trong cơ cấu lao động theo thành phần kinh tế ở nước ta hiện nay, khu vực nào thu hút nhiều lao động nhất?',
    options: {
      A: 'Khu vực kinh tế ngoài Nhà nước.',
      B: 'Khu vực kinh tế Nhà nước.',
      C: 'Khu vực có vốn đầu tư nước ngoài.',
      D: 'Các cơ quan quản lí hành chính Nhà nước.',
    },
    correctAnswer: 'A',
    explanation:
      'Khu vực kinh tế ngoài Nhà nước (kinh tế hộ gia đình, kinh tế tư nhân, tập thể...) thu hút phần lớn lực lượng lao động cả nước; khu vực có vốn đầu tư nước ngoài tăng nhanh tỉ trọng nhưng quy mô lao động vẫn nhỏ hơn khu vực ngoài Nhà nước.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Lao động & Việc làm)',
  },
  {
    id: 'DL12-LD-007',
    lesson: 'dia-lao-dong',
    questionText:
      'Hạn chế lớn nhất của nguồn lao động nước ta hiện nay trong quá trình hội nhập và công nghiệp hóa là gì?',
    options: {
      A: 'Quy mô lực lượng lao động quá nhỏ và đang giảm nhanh.',
      B: 'Người lao động thiếu cần cù, khó tiếp thu khoa học kĩ thuật.',
      C: 'Tỉ lệ lao động đã qua đào tạo còn thấp, tác phong công nghiệp còn hạn chế.',
      D: 'Không có lao động trong độ tuổi thanh niên và trung niên.',
    },
    correctAnswer: 'C',
    explanation:
      'Tuy lao động nước ta đông, cần cù, sáng tạo và nhanh nhạy tiếp thu khoa học kĩ thuật, nhưng hạn chế nổi bật là tỉ lệ lao động qua đào tạo có bằng cấp, chứng chỉ còn thấp, thể lực và tác phong công nghiệp còn hạn chế.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Lao động & Việc làm)',
  },
  {
    id: 'DL12-LD-008',
    lesson: 'dia-lao-dong',
    questionText:
      'Giải pháp căn bản và lâu dài nhất để giải quyết việc làm và nâng cao năng suất lao động ở nước ta hiện nay là gì?',
    options: {
      A: 'Hạn chế ứng dụng máy móc, công nghệ tự động hóa vào sản xuất.',
      B: 'Phát triển kinh tế, đa dạng hóa ngành nghề gắn với đẩy mạnh đào tạo nghề.',
      C: 'Chỉ tập trung phát triển nông nghiệp thuần túy ở vùng nông thôn.',
      D: 'Cắt giảm toàn bộ lao động ở khu vực thành thị để chuyển về nông thôn.',
    },
    correctAnswer: 'B',
    explanation:
      'Phát triển mạnh các ngành kinh tế, đa dạng hóa hoạt động sản xuất – dịch vụ, hoàn thiện thị trường lao động và nâng cao chất lượng giáo dục – đào tạo nghề là giải pháp căn bản tạo việc làm bền vững.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Lao động & Việc làm)',
  },
];

const laoDongTf: RawTf[] = [
  {
    id: 'DL12-LD-009',
    lesson: 'dia-lao-dong',
    questionText: 'Đọc đoạn thông tin sau về nguồn lao động Việt Nam và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Năm 2023, dân số Việt Nam đạt 100,3 triệu người, trong đó lực lượng lao động từ 15 tuổi trở lên đạt 51,3 triệu người (chiếm 51,1% tổng dân số). Người lao động nước ta cần cù, sáng tạo, có kinh nghiệm sản xuất nông – lâm – ngư nghiệp và khả năng tiếp thu nhanh khoa học kĩ thuật. Tuy nhiên, phần lớn lao động vẫn ở nông thôn và tỉ lệ lao động qua đào tạo có bằng cấp, chứng chỉ cần tiếp tục nâng cao.',
    statements: {
      a: 'Lực lượng lao động nước ta dồi dào, chiếm hơn một nửa tổng dân số năm 2023.',
      b: 'Hiện nay, phần lớn lực lượng lao động nước ta tập trung ở khu vực thành thị.',
      c: 'Lao động nước ta có ưu thế về sự cần cù, sáng tạo và tiếp thu nhanh khoa học kĩ thuật.',
      d: 'Nâng cao chất lượng đào tạo nghề và kĩ năng công nghiệp là yêu cầu quan trọng để nâng cao năng lực cạnh tranh của lao động Việt Nam.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'a) Đúng: 51,3 / 100,3 = 51,1% (>50% dân số). b) Sai: Phần lớn lao động vẫn tập trung ở khu vực nông thôn. c) Đúng: Phản ánh chính xác ưu thế nêu trong đoạn thông tin. d) Đúng: Đẩy mạnh đào tạo nghề khắc phục điểm yếu về bằng cấp và tác phong công nghiệp.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung từ số liệu Đề cương HK I THPT Thái Phiên (Phần III Câu 1)',
  },
  {
    id: 'DL12-LD-010',
    lesson: 'dia-lao-dong',
    questionText: 'Đọc nhận định sau về sử dụng lao động và việc làm ở nước ta và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Quá trình công nghiệp hóa, hiện đại hóa và mở cửa hội nhập đã làm thay đổi mạnh mẽ cơ cấu sử dụng lao động của nước ta theo ngành kinh tế, thành phần kinh tế và giữa thành thị với nông thôn. Đồng thời, vấn đề việc làm vẫn đặt ra nhiều yêu cầu mới về năng suất và kĩ năng nghề nghiệp.',
    statements: {
      a: 'Tỉ trọng lao động làm việc trong ngành công nghiệp – xây dựng và dịch vụ có xu hướng tăng lên.',
      b: 'Khu vực có vốn đầu tư nước ngoài hiện thu hút tỉ trọng lao động lớn hơn khu vực ngoài Nhà nước.',
      c: 'Tình trạng thiếu việc làm thường phổ biến hơn ở khu vực nông thôn, còn tỉ lệ thất nghiệp thường cao hơn ở khu vực thành thị.',
      d: 'Đẩy mạnh xuất khẩu lao động kết hợp phát triển ngành nghề dịch vụ, công nghiệp là những hướng góp phần giải quyết việc làm.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'a) Đúng: Xu hướng chuyển dịch cơ cấu lao động gắn với CNH-HĐH. b) Sai: Khu vực ngoài Nhà nước mới thu hút tỉ trọng lao động lớn nhất cả nước. c) Đúng: Đặc điểm cơ bản của thị trường lao động nông thôn (tính mùa vụ) và thành thị. d) Đúng: Kết hợp tạo việc làm trong nước và mở rộng thị trường lao động ngoài nước.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Lao động & Việc làm)',
  },
];

// ==================== 2. ĐÔ THỊ HÓA (10 câu: 8 MCQ + 2 Đ/S) ====================
const doThiMcq: RawMcq[] = [
  {
    id: 'DL12-DT-001',
    lesson: 'dia-do-thi-hoa',
    questionText: 'Tỉ lệ dân thành thị ở nước ta hiện nay có đặc điểm nào sau đây?',
    options: {
      A: 'Lớn hơn rất nhiều so với nông thôn.',
      B: 'Không có sự thay đổi qua các năm.',
      C: 'Gia tăng đều nhau ở khắp tất cả các vùng.',
      D: 'Còn thấp so với mức trung bình của thế giới và nhiều nước trong khu vực.',
    },
    correctAnswer: 'D',
    explanation:
      'Tỉ lệ dân thành thị nước ta tăng liên tục (đạt 38,5% năm 2024 theo số liệu trong đề cương), tuy nhiên vẫn còn thấp hơn khu vực nông thôn và thấp hơn mức trung bình thế giới.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 4',
  },
  {
    id: 'DL12-DT-002',
    lesson: 'dia-do-thi-hoa',
    questionText: 'Đô thị hóa ở nước ta hiện nay có đặc điểm nào sau đây?',
    options: {
      A: 'Trình độ đô thị hóa rất cao trên phạm vi cả nước.',
      B: 'Số dân thành thị liên tục giảm mạnh.',
      C: 'Chức năng đô thị có sự thay đổi theo hướng đa chức năng.',
      D: 'Số lượng đô thị luôn cố định qua các thời kì.',
    },
    correctAnswer: 'C',
    explanation:
      'Cùng với sự phát triển kinh tế – xã hội, các đô thị nước ta mở rộng quy mô, số lượng tăng và chức năng đô thị ngày càng đa dạng (kinh tế, dịch vụ, công nghiệp, du lịch, tài chính...).',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 5',
  },
  {
    id: 'DL12-DT-003',
    lesson: 'dia-do-thi-hoa',
    questionText: 'Các đô thị của nước ta hiện nay có đặc điểm nào sau đây?',
    options: {
      A: 'Phân bố chủ yếu trên các cao nguyên và núi cao.',
      B: 'Đều chỉ phát triển chức năng du lịch nghỉ dưỡng.',
      C: 'Tạo ra động lực quan trọng thúc đẩy tăng trưởng kinh tế.',
      D: 'Chủ yếu là các đô thị loại đặc biệt.',
    },
    correctAnswer: 'C',
    explanation:
      'Các đô thị nước ta đóng góp tỉ trọng rất lớn vào GDP, thu ngân sách, thu hút đầu tư và tạo động lực tăng trưởng cho vùng và cả nước. Cả nước chỉ có 2 đô thị loại đặc biệt (Hà Nội và TP. Hồ Chí Minh).',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 6',
  },
  {
    id: 'DL12-DT-004',
    lesson: 'dia-do-thi-hoa',
    questionText:
      'Năm 2024, số dân thành thị ở nước ta là 39,0 triệu người, chiếm tỉ lệ 38,5% tổng dân số. Tổng số dân nước ta năm 2024 (làm tròn đến hàng đơn vị) là bao nhiêu?',
    options: {
      A: '101 triệu người.',
      B: '96 triệu người.',
      C: '105 triệu người.',
      D: '98 triệu người.',
    },
    correctAnswer: 'A',
    explanation:
      'Áp dụng công thức: Tổng số dân = Số dân thành thị / Tỉ lệ dân thành thị = 39,0 / 0,385 ≈ 101,299 triệu người → làm tròn đến hàng đơn vị là 101 triệu người.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần III Câu 6 (chuyển sang ABCD)',
  },
  {
    id: 'DL12-DT-005',
    lesson: 'dia-do-thi-hoa',
    questionText: 'Hai đô thị loại đặc biệt của nước ta hiện nay là:',
    options: {
      A: 'Hà Nội và Hải Phòng.',
      B: 'Hà Nội và Thành phố Hồ Chí Minh.',
      C: 'Đà Nẵng và Thành phố Hồ Chí Minh.',
      D: 'Hà Nội và Đà Nẵng.',
    },
    correctAnswer: 'B',
    explanation:
      'Theo hệ thống phân loại đô thị Việt Nam, cả nước có 2 đô thị loại đặc biệt là Thủ đô Hà Nội và Thành phố Hồ Chí Minh – hai trung tâm kinh tế, chính trị, văn hóa, khoa học kĩ thuật lớn nhất cả nước.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Đô thị hóa)',
  },
  {
    id: 'DL12-DT-006',
    lesson: 'dia-do-thi-hoa',
    questionText:
      'Vùng nào sau đây ở nước ta có tỉ lệ dân thành thị cao nhất và tập trung các đô thị lớn năng động bậc nhất cả nước?',
    options: {
      A: 'Trung du và miền núi phía Bắc.',
      B: 'Bắc Trung Bộ.',
      C: 'Tây Nguyên.',
      D: 'Đông Nam Bộ.',
    },
    correctAnswer: 'D',
    explanation:
      'Đông Nam Bộ là vùng có trình độ công nghiệp hóa, phát triển dịch vụ cao nhất cả nước với hạt nhân là Thành phố Hồ Chí Minh cùng các đô thị lớn như Biên Hòa, Thủ Dầu Một, Vũng Tàu nên có tỉ lệ dân thành thị cao nhất cả nước.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Đô thị hóa)',
  },
  {
    id: 'DL12-DT-007',
    lesson: 'dia-do-thi-hoa',
    questionText:
      'Nguyên nhân chủ yếu làm cho tỉ lệ dân thành thị ở nước ta tăng nhanh trong những năm gần đây là gì?',
    options: {
      A: 'Đẩy mạnh công nghiệp hóa, hiện đại hóa và mở rộng không gian đô thị.',
      B: 'Tỉ suất gia tăng dân số tự nhiên ở thành thị luôn cao vượt trội so với nông thôn.',
      C: 'Diện tích đất nông nghiệp ở các vùng núi bị thu hẹp hoàn toàn.',
      D: 'Chính sách bắt buộc chuyển toàn bộ dân cư nông thôn vào các thành phố lớn.',
    },
    correctAnswer: 'A',
    explanation:
      'Sự phát triển mạnh của công nghiệp, dịch vụ tạo nhiều việc làm, thu hút lao động nhập cư vào đô thị cùng với việc nâng cấp, mở rộng địa giới hành chính đô thị đã thúc đẩy tỉ lệ dân thành thị tăng nhanh.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Đô thị hóa)',
  },
  {
    id: 'DL12-DT-008',
    lesson: 'dia-do-thi-hoa',
    questionText:
      'Hạn chế và thách thức chủ yếu do quá trình đô thị hóa nhanh chưa đồng bộ với hạ tầng ở các đô thị lớn nước ta gây ra là gì?',
    options: {
      A: 'Thiếu hụt hoàn toàn lực lượng lao động phổ thông.',
      B: 'Gây áp lực lên giao thông, nhà ở, môi trường và các dịch vụ xã hội.',
      C: 'Làm giảm hoàn toàn khả năng thu hút đầu tư nước ngoài.',
      D: 'Làm chậm tốc độ chuyển dịch cơ cấu ngành kinh tế.',
    },
    correctAnswer: 'B',
    explanation:
      'Đô thị hóa nhanh tập trung cao ở một số đô thị lớn gây sức ép lớn về ùn tắc giao thông, ngập úng, ô nhiễm không khí – nguồn nước, quá tải trường học, bệnh viện và nhà ở.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Đô thị hóa)',
  },
];

const doThiTf: RawTf[] = [
  {
    id: 'DL12-DT-009',
    lesson: 'dia-do-thi-hoa',
    questionText: 'Đọc đoạn thông tin sau về đô thị hóa ở Việt Nam và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Từ sau Đổi mới đến nay, quá trình đô thị hóa ở nước ta diễn ra ngày càng nhanh gắn với công nghiệp hóa và phát triển dịch vụ. Năm 2024, số dân thành thị đạt 39,0 triệu người, chiếm 38,5% tổng số dân cả nước. Mạng lưới đô thị mở rộng rộng khắp với nhiều cấp độ từ đô thị loại V đến 2 đô thị loại đặc biệt là Hà Nội và Thành phố Hồ Chí Minh.',
    statements: {
      a: 'Số dân thành thị và tỉ lệ dân thành thị ở nước ta đều có xu hướng tăng lên.',
      b: 'Năm 2024, số dân thành thị nước ta đã vượt qua số dân nông thôn.',
      c: 'Mạng lưới đô thị phân bố đồng đều giữa đồng bằng, ven biển và miền núi.',
      d: 'Các đô thị là hạt nhân thúc đẩy chuyển dịch cơ cấu kinh tế và lan tỏa lối sống văn minh.',
    },
    correctAnswer: { a: true, b: false, c: false, d: true },
    explanation:
      'a) Đúng: Số dân và tỉ lệ dân thành thị tăng liên tục sau Đổi mới. b) Sai: Tỉ lệ dân thành thị năm 2024 là 38,5% (<50%), dân nông thôn vẫn chiếm 61,5%. c) Sai: Đô thị tập trung dày đặc hơn ở các vùng đồng bằng, ven biển và Đông Nam Bộ; thưa hơn ở miền núi. d) Đúng: Vai trò tích cực quan trọng của đô thị hóa.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung từ số liệu Đề cương HK I THPT Thái Phiên (Phần III Câu 6)',
  },
  {
    id: 'DL12-DT-010',
    lesson: 'dia-do-thi-hoa',
    questionText: 'Đọc nhận định sau về tác động của đô thị hóa ở nước ta và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Đô thị hóa ở nước ta tạo ra động lực tăng trưởng kinh tế mạnh mẽ, đóng góp lớn vào GDP và thu hút vốn đầu tư, đồng thời đặt ra yêu cầu cao về quy hoạch đô thị xanh, thông minh và phát triển hạ tầng bền vững.',
    statements: {
      a: 'Các đô thị lớn tạo ra thị trường tiêu thụ hàng hóa rộng lớn và thu hút nhiều vốn đầu tư trong, ngoài nước.',
      b: 'Đô thị hóa chỉ mang lại tác động tích cực và không gây sức ép nào tới môi trường tự nhiên.',
      c: 'Phát triển hệ thống đô thị vệ tinh và hạ tầng giao thông công cộng giúp giảm áp lực cho khu vực nội đô.',
      d: 'Trình độ đô thị hóa ở nước ta hiện nay đã ngang bằng với các nước phát triển hàng đầu châu Âu.',
    },
    correctAnswer: { a: true, b: false, c: true, d: false },
    explanation:
      'a) Đúng: Đô thị là thị trường tiêu thụ và trung tâm thu hút đầu tư lớn. b) Sai: Đô thị hóa thiếu quy hoạch gây ô nhiễm môi trường, ùn tắc, ngập úng, quá tải hạ tầng. c) Đúng: Đô thị vệ tinh và giao thông công cộng là giải pháp giãn dân và phát triển bền vững. d) Sai: Tỉ lệ dân thành thị và chất lượng hạ tầng đô thị nước ta vẫn thấp hơn nhiều nước phát triển.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Đô thị hóa)',
  },
];

// ==================== 3. CHUYỂN DỊCH CƠ CẤU KINH TẾ (12 câu: 10 MCQ + 2 Đ/S) ====================
const coCauMcq: RawMcq[] = [
  {
    id: 'DL12-CC-001',
    lesson: 'dia-co-cau-kinh-te',
    questionText:
      'Trong cơ cấu thành phần kinh tế ở nước ta, thành phần nào có vai trò quan trọng trong việc thu hút vốn nước ngoài, công nghệ và thúc đẩy xuất khẩu?',
    options: {
      A: 'Kinh tế Nhà nước.',
      B: 'Kinh tế có vốn đầu tư nước ngoài.',
      C: 'Kinh tế ngoài Nhà nước.',
      D: 'Kinh tế tập thể.',
    },
    correctAnswer: 'B',
    explanation:
      'Khu vực kinh tế có vốn đầu tư nước ngoài (FDI) có tỉ trọng tăng nhanh, đóng vai trò quan trọng trong thu hút nguồn vốn lớn, chuyển giao công nghệ hiện đại, kinh nghiệm quản lí và thúc đẩy mạnh xuất khẩu.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 7',
  },
  {
    id: 'DL12-CC-002',
    lesson: 'dia-co-cau-kinh-te',
    questionText: 'Biểu hiện nào sau đây thuộc về chuyển dịch cơ cấu NGÀNH kinh tế của nước ta?',
    options: {
      A: 'Các vùng sản xuất chuyên canh nông nghiệp được mở rộng.',
      B: 'Phát triển nhiều khu công nghiệp tập trung.',
      C: 'Các vùng kinh tế trọng điểm được hình thành.',
      D: 'Tăng tỉ trọng của khu vực công nghiệp và xây dựng.',
    },
    correctAnswer: 'D',
    explanation:
      'Tăng tỉ trọng công nghiệp – xây dựng và dịch vụ, giảm tỉ trọng nông – lâm – thủy sản là biểu hiện của chuyển dịch cơ cấu theo NGÀNH. Các phương án A, B, C đều là biểu hiện của chuyển dịch cơ cấu theo LÃNH THỔ.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 8',
  },
  {
    id: 'DL12-CC-003',
    lesson: 'dia-co-cau-kinh-te',
    questionText:
      'Thành phần kinh tế nào giữ vai trò chủ đạo, định hướng phát triển trong nền kinh tế Việt Nam?',
    options: {
      A: 'Kinh tế có vốn đầu tư nước ngoài.',
      B: 'Kinh tế ngoài Nhà nước.',
      C: 'Kinh tế Nhà nước.',
      D: 'Kinh tế tư nhân.',
    },
    correctAnswer: 'C',
    explanation:
      'Dù tỉ trọng trong GDP có xu hướng giảm khi các thành phần khác mở rộng, Kinh tế Nhà nước vẫn nắm giữ các ngành, lĩnh vực then chốt và giữ vai trò chủ đạo, định hướng, điều tiết vĩ mô nền kinh tế.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 9',
  },
  {
    id: 'DL12-CC-004',
    lesson: 'dia-co-cau-kinh-te',
    questionText:
      'Năm 2024, GDP của nước ta là 11 512 nghìn tỉ đồng, trong đó khu vực nông – lâm – thủy sản chiếm 11,9%. Giá trị GDP của khu vực nông – lâm – thủy sản năm 2024 (làm tròn đến hàng đơn vị) là bao nhiêu?',
    options: {
      A: '1 370 nghìn tỉ đồng.',
      B: '1 190 nghìn tỉ đồng.',
      C: '1 482 nghìn tỉ đồng.',
      D: '1 255 nghìn tỉ đồng.',
    },
    correctAnswer: 'A',
    explanation:
      'Giá trị GDP nông – lâm – thủy sản = 11 512 × 11,9% = 1 369,928 nghìn tỉ đồng → làm tròn đến hàng đơn vị là 1 370 nghìn tỉ đồng.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần III Câu 5 (chuyển sang ABCD)',
  },
  {
    id: 'DL12-CC-005',
    lesson: 'dia-co-cau-kinh-te',
    questionText:
      'Xét về ý nghĩa KINH TẾ, sự chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hóa, hiện đại hóa ở nước ta có tác dụng chủ yếu nào sau đây?',
    options: {
      A: 'Làm giảm hoàn toàn sự tham gia của kinh tế tư nhân và đầu tư nước ngoài.',
      B: 'Khai thác, sử dụng hiệu quả các nguồn lực, ứng dụng khoa học – công nghệ và thúc đẩy tăng trưởng.',
      C: 'Duy trì mãi tỉ trọng lớn nhất của sản xuất nông nghiệp truyền thống.',
      D: 'Tách biệt nền kinh tế trong nước khỏi chuỗi giá trị toàn cầu.',
    },
    correctAnswer: 'B',
    explanation:
      'Theo đáp án Tự luận Câu 3 trong đề cương THPT Thái Phiên: về kinh tế, chuyển dịch cơ cấu giúp khai thác và sử dụng hiệu quả nguồn lực (tài nguyên, lao động, vốn), đẩy mạnh ứng dụng KH–CN và thúc đẩy tăng trưởng kinh tế.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần Tự luận Câu 3',
  },
  {
    id: 'DL12-CC-006',
    lesson: 'dia-co-cau-kinh-te',
    questionText:
      'Xét về ý nghĩa XÃ HỘI, sự chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hóa, hiện đại hóa mang lại kết quả quan trọng nào sau đây?',
    options: {
      A: 'Thu hẹp thị trường việc làm ở các vùng đô thị.',
      B: 'Hạn chế cơ hội học tập và đào tạo nghề của người lao động.',
      C: 'Nâng cao trình độ lao động, tăng thu nhập và cải thiện chất lượng cuộc sống dân cư.',
      D: 'Giảm tỉ lệ lao động làm việc trong các ngành dịch vụ và công nghệ.',
    },
    correctAnswer: 'C',
    explanation:
      'Theo đáp án Tự luận Câu 3 đề cương THPT Thái Phiên: về xã hội, chuyển dịch cơ cấu kinh tế góp phần nâng cao trình độ người lao động, tạo việc làm có thu nhập cao hơn và nâng cao chất lượng cuộc sống dân cư.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần Tự luận Câu 3',
  },
  {
    id: 'DL12-CC-007',
    lesson: 'dia-co-cau-kinh-te',
    questionText:
      'Trong nội bộ khu vực nông – lâm – thủy sản ở nước ta hiện nay, cơ cấu ngành đang chuyển dịch theo xu hướng nào sau đây?',
    options: {
      A: 'Giảm tỉ trọng thủy sản, tăng mạnh tỉ trọng nông nghiệp thuần túy.',
      B: 'Chỉ phát triển lâm nghiệp khai thác gỗ tự nhiên.',
      C: 'Giữ nguyên tỉ trọng giữa trồng trọt, chăn nuôi và thủy sản.',
      D: 'Giảm tỉ trọng nông nghiệp, tăng tỉ trọng ngành thủy sản.',
    },
    correctAnswer: 'D',
    explanation:
      'Trong nội bộ khu vực I, ngành thủy sản (đặc biệt là nuôi trồng và xuất khẩu) tăng trưởng rất nhanh nên tỉ trọng ngày càng tăng, còn tỉ trọng ngành nông nghiệp giảm dần (nhưng giá trị tuyệt đối vẫn tăng).',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chuyển dịch cơ cấu kinh tế)',
  },
  {
    id: 'DL12-CC-008',
    lesson: 'dia-co-cau-kinh-te',
    questionText:
      'Trong cơ cấu GDP theo thành phần kinh tế ở nước ta hiện nay, khu vực nào chiếm tỉ trọng lớn nhất?',
    options: {
      A: 'Kinh tế ngoài Nhà nước.',
      B: 'Kinh tế Nhà nước.',
      C: 'Kinh tế có vốn đầu tư nước ngoài.',
      D: 'Kinh tế hợp tác xã nông nghiệp.',
    },
    correctAnswer: 'A',
    explanation:
      'Kinh tế ngoài Nhà nước chiếm tỉ trọng lớn nhất trong cơ cấu GDP của nước ta (khoảng trên 50%), thể hiện sức năng động của khu vực tư nhân và hộ sản xuất kinh doanh trong nền kinh tế thị trường.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chuyển dịch cơ cấu kinh tế)',
  },
  {
    id: 'DL12-CC-009',
    lesson: 'dia-co-cau-kinh-te',
    questionText:
      'Biểu hiện nào sau đây phản ánh sự chuyển dịch cơ cấu kinh tế theo LÃNH THỔ ở nước ta?',
    options: {
      A: 'Tăng tỉ trọng khu vực có vốn đầu tư nước ngoài trong GDP.',
      B: 'Hình thành các vùng động lực, vùng chuyên canh nông nghiệp và khu công nghiệp tập trung.',
      C: 'Tăng tỉ trọng ngành công nghiệp chế biến, chế tạo.',
      D: 'Giảm tỉ trọng khu vực kinh tế Nhà nước trong tổng sản phẩm.',
    },
    correctAnswer: 'B',
    explanation:
      'Chuyển dịch theo lãnh thổ gắn với phân bố không gian sản xuất: hình thành các vùng kinh tế – xã hội, vùng động lực phát triển, khu công nghiệp, khu kinh tế ven biển và vùng chuyên canh nông nghiệp.',
    difficulty: 'thong_hieu',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chuyển dịch cơ cấu kinh tế)',
  },
  {
    id: 'DL12-CC-010',
    lesson: 'dia-co-cau-kinh-te',
    questionText:
      'Trong cơ cấu kinh tế nước ta hiện nay, khu vực dịch vụ đang chuyển dịch tích cực theo hướng nào sau đây?',
    options: {
      A: 'Chỉ phát triển thương mại bán lẻ truyền thống ở nông thôn.',
      B: 'Thu hẹp các ngành tài chính, ngân hàng và viễn thông.',
      C: 'Ngừng phát triển du lịch và logistics để dồn vốn cho khai khoáng.',
      D: 'Đa dạng hóa, đẩy mạnh các ngành có hàm lượng tri thức, công nghệ cao như tài chính, viễn thông, logistics, du lịch.',
    },
    correctAnswer: 'D',
    explanation:
      'Khu vực dịch vụ ngày càng mở rộng về quy mô và chất lượng, ưu tiên phát triển các ngành dịch vụ hiện đại, kinh tế số, tài chính – ngân hàng, viễn thông, vận tải – logistics và du lịch.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chuyển dịch cơ cấu kinh tế)',
  },
];

const coCauTf: RawTf[] = [
  {
    id: 'DL12-CC-011',
    lesson: 'dia-co-cau-kinh-te',
    questionText: 'Cho bảng số liệu tốc độ tăng trưởng GDP năm 2022 và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'TỐC ĐỘ TĂNG TRƯỞNG GDP VÀ CÁC KHU VỰC KINH TẾ Ở NƯỚC TA NĂM 2022 (Đơn vị: %)\n• Tổng GDP: 8,02%\n• Nông, lâm, ngư nghiệp: 3,36%\n• Công nghiệp – xây dựng: 8,10%\n• Dịch vụ: 9,99%\n(Nguồn: Tổng cục Thống kê Việt Nam, NXB Thống kê, 2023)',
    statements: {
      a: 'Năm 2022, tốc độ tăng trưởng GDP của nước ta đạt mức khá cao (8,02%).',
      b: 'Hai khu vực công nghiệp – xây dựng và dịch vụ có tốc độ tăng trưởng cao hơn tốc độ tăng trưởng chung của GDP.',
      c: 'Do có tốc độ tăng trưởng thấp nhất trong ba khu vực nên ngành nông – lâm – ngư nghiệp không còn vai trò quan trọng đối với nền kinh tế.',
      d: 'Sự chênh lệch tốc độ tăng trưởng giữa các khu vực (công nghiệp – xây dựng và dịch vụ tăng nhanh hơn nông – lâm – ngư nghiệp) góp phần thúc đẩy chuyển dịch cơ cấu ngành kinh tế.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      'a) Đúng: GDP tăng 8,02% là mức tăng trưởng cao. b) Đúng: Công nghiệp – xây dựng (8,10%) và Dịch vụ (9,99%) đều cao hơn 8,02%. c) Sai: Nông – lâm – ngư nghiệp vẫn là trụ đỡ quan trọng bảo đảm an ninh lương thực, xuất khẩu và sinh kế. d) Đúng: Các khu vực phi nông nghiệp tăng nhanh hơn làm tỉ trọng của chúng tăng lên trong GDP.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Chuẩn hóa từ Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 6',
  },
  {
    id: 'DL12-CC-012',
    lesson: 'dia-co-cau-kinh-te',
    questionText: 'Đọc đoạn thông tin về chuyển dịch cơ cấu kinh tế Việt Nam và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hóa, hiện đại hóa giúp Việt Nam sử dụng hiệu quả hơn các nguồn lực tự nhiên, lao động và vốn, tăng cường ứng dụng khoa học – công nghệ, bảo vệ môi trường hướng tới phát triển bền vững và tham gia sâu hơn vào chuỗi giá trị toàn cầu.',
    statements: {
      a: 'Chuyển dịch cơ cấu kinh tế góp phần nâng cao năng lực cạnh tranh quốc gia và đẩy mạnh hội nhập quốc tế.',
      b: 'Chuyển dịch cơ cấu theo hướng công nghiệp hóa, hiện đại hóa đồng nghĩa với việc xóa bỏ hoàn toàn vai trò của kinh tế Nhà nước.',
      c: 'Hướng tới kinh tế xanh, công nghệ sạch trong chuyển dịch cơ cấu góp phần bảo vệ môi trường và phát triển bền vững.',
      d: 'Trong cơ cấu thành phần kinh tế, khu vực có vốn đầu tư nước ngoài có vai trò quan trọng trong thu hút vốn, công nghệ và mở rộng xuất khẩu.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'a) Đúng: Khớp ý nghĩa hội nhập trong đáp án Tự luận Câu 3 THPT Thái Phiên. b) Sai: Kinh tế Nhà nước vẫn giữ vai trò chủ đạo, định hướng. c) Đúng: Khớp ý nghĩa môi trường và phát triển bền vững. d) Đúng: Khớp nội dung Phần I Câu 7 đề cương.',
    difficulty: 'van_dung',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên (từ Tự luận Câu 3 & Phần I Câu 7, 9)',
  },
];

// ==================== 4. NÔNG NGHIỆP & TRANG TRẠI (16 câu: 13 MCQ + 3 Đ/S) ====================
const nongNghiepMcq: RawMcq[] = [
  {
    id: 'DL12-NN-001',
    lesson: 'dia-nong-nghiep',
    questionText: 'Cây nào sau đây ở nước ta thuộc nhóm cây công nghiệp hằng năm?',
    options: {
      A: 'Hồ tiêu.',
      B: 'Dừa.',
      C: 'Mía.',
      D: 'Cà phê.',
    },
    correctAnswer: 'C',
    explanation:
      'Mía là cây công nghiệp hằng năm (cùng với lạc, đậu tương, thuốc lá, bông...). Hồ tiêu, dừa và cà phê đều là cây công nghiệp lâu năm.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 10',
  },
  {
    id: 'DL12-NN-002',
    lesson: 'dia-nong-nghiep',
    questionText:
      'Nhóm cây nào sau đây chiếm tỉ trọng lớn nhất trong cơ cấu diện tích trồng trọt ở nước ta hiện nay?',
    options: {
      A: 'Cây lương thực.',
      B: 'Cây công nghiệp lâu năm.',
      C: 'Cây ăn quả.',
      D: 'Cây công nghiệp hằng năm.',
    },
    correctAnswer: 'A',
    explanation:
      'Mặc dù tỉ trọng diện tích có xu hướng giảm dần do chuyển đổi cơ cấu cây trồng, nhóm cây lương thực (chủ yếu là lúa) vẫn chiếm tỉ trọng lớn nhất trong cơ cấu diện tích trồng trọt nước ta.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 11',
  },
  {
    id: 'DL12-NN-003',
    lesson: 'dia-nong-nghiep',
    questionText: 'Cây nào sau đây ở nước ta thuộc nhóm cây công nghiệp lâu năm?',
    options: {
      A: 'Lạc.',
      B: 'Cao su.',
      C: 'Mía.',
      D: 'Thuốc lá.',
    },
    correctAnswer: 'B',
    explanation:
      'Cao su là cây công nghiệp lâu năm chủ lực của nước ta (trồng nhiều ở Đông Nam Bộ, Tây Nguyên). Lạc, mía và thuốc lá là các cây công nghiệp hằng năm.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 12',
  },
  {
    id: 'DL12-NN-004',
    lesson: 'dia-nong-nghiep',
    questionText: 'Ngành chăn nuôi nước ta hiện nay có xu hướng phát triển nào sau đây?',
    options: {
      A: 'Tập trung hoàn toàn vào nuôi bò sữa.',
      B: 'Chỉ phát triển nhỏ lẻ theo hộ gia đình.',
      C: 'Tiến mạnh lên sản xuất hàng hóa.',
      D: 'Phân bố hầu hết ở các vùng núi cao.',
    },
    correctAnswer: 'C',
    explanation:
      'Ngành chăn nuôi nước ta đang tiến mạnh lên sản xuất hàng hóa, đẩy mạnh mô hình trang trại tập trung, ứng dụng công nghệ cao và liên kết với công nghiệp chế biến.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 13',
  },
  {
    id: 'DL12-NN-005',
    lesson: 'dia-nong-nghiep',
    questionText: 'Chăn nuôi gia cầm ở nước ta hiện nay có đặc điểm nào sau đây?',
    options: {
      A: 'Chỉ phát triển theo hình thức trang trại quy mô lớn.',
      B: 'Tập trung hoàn toàn ở khu vực đồi núi.',
      C: 'Chưa có sự liên kết với công nghiệp chế biến.',
      D: 'Chịu sự tác động rõ rệt của nhân tố thị trường.',
    },
    correctAnswer: 'D',
    explanation:
      'Chăn nuôi gia cầm nước ta phát triển mạnh cả theo quy mô trang trại lẫn hộ gia đình, phân bố rộng (nhiều nhất ở các đồng bằng lớn) và chịu tác động trực tiếp của nhu cầu, giá cả thị trường.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 14',
  },
  {
    id: 'DL12-NN-006',
    lesson: 'dia-nong-nghiep',
    questionText: 'Chăn nuôi gia súc ở nước ta hiện nay có đặc điểm nào sau đây?',
    options: {
      A: 'Chỉ phục vụ cho nhu cầu tiêu dùng tại chỗ trong nước.',
      B: 'Phát triển mạnh hình thức trang trại.',
      C: 'Ít chịu tác động bởi yếu tố thị trường và dịch bệnh.',
      D: 'Chủ yếu sử dụng nguồn thức ăn khai thác từ thủy sản.',
    },
    correctAnswer: 'B',
    explanation:
      'Chăn nuôi gia súc (lợn, bò thịt, bò sữa...) ngày càng chuyển dịch mạnh từ chăn nuôi nhỏ lẻ sang hình thức trang trại tập trung, ứng dụng công nghệ và kiểm soát an toàn sinh học.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 15',
  },
  {
    id: 'DL12-NN-007',
    lesson: 'dia-nong-nghiep',
    questionText:
      'Loại hình trang trại chiếm tỉ trọng lớn nhất trong tổng số trang trại nông nghiệp ở nước ta hiện nay là:',
    options: {
      A: 'Trang trại trồng trọt.',
      B: 'Trang trại chăn nuôi.',
      C: 'Trang trại nuôi trồng thủy sản.',
      D: 'Trang trại lâm nghiệp.',
    },
    correctAnswer: 'B',
    explanation:
      'Trong cơ cấu các loại hình trang trại nông nghiệp của cả nước hiện nay, trang trại chăn nuôi chiếm tỉ trọng lớn nhất (trên 50% tổng số trang trại cả nước).',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 22',
  },
  {
    id: 'DL12-NN-008',
    lesson: 'dia-nong-nghiep',
    questionText: 'Vùng nào sau đây ở nước ta có số lượng trang trại chăn nuôi nhiều nhất?',
    options: {
      A: 'Trung du và miền núi phía Bắc.',
      B: 'Đồng bằng sông Hồng.',
      C: 'Bắc Trung Bộ.',
      D: 'Đông Nam Bộ.',
    },
    correctAnswer: 'B',
    explanation:
      'Đồng bằng sông Hồng là vùng dẫn đầu cả nước về số lượng trang trại chăn nuôi nhờ thị trường tiêu thụ đông dân, nguồn thức ăn dồi dào và cơ sở vật chất – kĩ thuật thuận lợi.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 23',
  },
  {
    id: 'DL12-NN-009',
    lesson: 'dia-nong-nghiep',
    questionText:
      'Năm 2024, diện tích gieo trồng lúa của nước ta là 7 119,3 nghìn ha, sản lượng lúa là 43 497,7 nghìn tấn. Năng suất lúa của nước ta năm 2024 (làm tròn đến hàng đơn vị) là bao nhiêu?',
    options: {
      A: '61 tạ/ha.',
      B: '58 tạ/ha.',
      C: '65 tạ/ha.',
      D: '54 tạ/ha.',
    },
    correctAnswer: 'A',
    explanation:
      'Đổi đơn vị: 43 497,7 nghìn tấn = 434 977 nghìn tạ. Năng suất = Sản lượng / Diện tích = 434 977 / 7 119,3 ≈ 61,098 tạ/ha → làm tròn đến hàng đơn vị là 61 tạ/ha.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần III Câu 3 (chuyển sang ABCD)',
  },
  {
    id: 'DL12-NN-010',
    lesson: 'dia-nong-nghiep',
    questionText:
      'Năm 2024, vụ lúa đông xuân nước ta có diện tích 2 954,1 nghìn ha và sản lượng 20 333,9 nghìn tấn; vụ hè thu có diện tích 2 627,1 nghìn ha và sản lượng 15 353,0 nghìn tấn. Năng suất lúa vụ hè thu thấp hơn vụ đông xuân bao nhiêu tạ/ha (làm tròn đến một chữ số thập phân)?',
    options: {
      A: '8,6 tạ/ha.',
      B: '12,1 tạ/ha.',
      C: '10,4 tạ/ha.',
      D: '9,2 tạ/ha.',
    },
    correctAnswer: 'C',
    explanation:
      'Năng suất vụ đông xuân = (20 333,9 × 10) / 2 954,1 ≈ 68,83 tạ/ha. Năng suất vụ hè thu = (15 353,0 × 10) / 2 627,1 ≈ 58,44 tạ/ha. Hiệu số = 68,833 - 58,441 = 10,392 ≈ 10,4 tạ/ha.',
    difficulty: 'van_dung',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần III Câu 7 (chuyển sang ABCD)',
  },
  {
    id: 'DL12-NN-011',
    lesson: 'dia-nong-nghiep',
    questionText:
      'Năm 2010, sản lượng lúa nước ta là 40 005,6 nghìn tấn và dân số là 87 067,3 nghìn người; năm 2024 tương ứng là 43 475,3 nghìn tấn và 101 340,1 nghìn người. Bình quân sản lượng lúa theo đầu người năm 2024 giảm so với năm 2010 bao nhiêu kg/người (làm tròn đến một chữ số thập phân)?',
    options: {
      A: '25,8 kg/người.',
      B: '34,2 kg/người.',
      C: '28,0 kg/người.',
      D: '30,5 kg/người.',
    },
    correctAnswer: 'D',
    explanation:
      'Bình quân 2010 = (40 005,6 × 1000) / 87 067,3 ≈ 459,48 kg/người. Bình quân 2024 = (43 475,3 × 1000) / 101 340,1 ≈ 429,00 kg/người. Mức giảm = 459,479 - 429,004 = 30,475 ≈ 30,5 kg/người.',
    difficulty: 'van_dung',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần III Câu 8 (chuyển sang ABCD)',
  },
  {
    id: 'DL12-NN-012',
    lesson: 'dia-nong-nghiep',
    questionText:
      'Nguyên nhân chủ yếu làm cho diện tích gieo trồng lúa ở nước ta giai đoạn 2017 – 2024 có xu hướng giảm là gì?',
    options: {
      A: 'Chuyển đổi mục đích sử dụng đất và chuyển đổi cơ cấu cây trồng sang cây giá trị cao hơn.',
      B: 'Nước ta không còn nhu cầu xuất khẩu gạo ra thị trường thế giới.',
      C: 'Toàn bộ diện tích đồng bằng bị hoang mạc hóa không thể canh tác.',
      D: 'Lao động nông thôn không còn biết kĩ thuật trồng lúa nước.',
    },
    correctAnswer: 'A',
    explanation:
      'Theo đáp án Tự luận Câu 5 đề cương THPT Thái Phiên: diện tích lúa giảm chủ yếu do chuyển đổi mục đích sử dụng đất (công nghiệp, đô thị, hạ tầng) và chuyển đổi cơ cấu cây trồng (sang cây ăn quả, thủy sản...).',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần Tự luận Câu 5',
  },
  {
    id: 'DL12-NN-013',
    lesson: 'dia-nong-nghiep',
    questionText:
      'Mặc dù diện tích gieo trồng lúa giảm (từ 7,7 triệu ha năm 2017 xuống 7,1 triệu ha năm 2024), sản lượng lúa nước ta vẫn tăng nhờ nguyên nhân chủ yếu nào?',
    options: {
      A: 'Tăng mạnh diện tích trồng lúa nương ở các vùng núi cao.',
      B: 'Nhập khẩu toàn bộ giống lúa từ châu Âu và giảm số vụ gieo trồng.',
      C: 'Đẩy mạnh thâm canh, ứng dụng khoa học kĩ thuật và sử dụng các giống lúa mới năng suất cao.',
      D: 'Bãi bỏ hoàn toàn việc sử dụng phân bón và hệ thống thủy lợi.',
    },
    correctAnswer: 'C',
    explanation:
      'Theo đáp án Tự luận Câu 5 đề cương THPT Thái Phiên: năng suất và sản lượng lúa tăng nhờ đẩy mạnh thâm canh, ứng dụng tiến bộ khoa học kĩ thuật và đưa vào sản xuất nhiều giống lúa mới ngắn ngày, năng suất và chất lượng cao.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần Tự luận Câu 5',
  },
];

const nongNghiepTf: RawTf[] = [
  {
    id: 'DL12-NN-014',
    lesson: 'dia-nong-nghiep',
    questionText: 'Cho bảng số liệu diện tích và sản lượng lúa nước ta (2017 – 2024) và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'DIỆN TÍCH VÀ SẢN LƯỢNG LÚA CỦA NƯỚC TA GIAI ĐOẠN 2017 – 2024\n• Năm 2017: Diện tích 7,7 triệu ha | Sản lượng 42,7 triệu tấn\n• Năm 2019: Diện tích 7,5 triệu ha | Sản lượng 43,5 triệu tấn\n• Năm 2020: Diện tích 7,3 triệu ha | Sản lượng 42,8 triệu tấn\n• Năm 2024: Diện tích 7,1 triệu ha | Sản lượng 43,5 triệu tấn\n(Nguồn: Cục Thống kê Việt Nam, 2025)',
    statements: {
      a: 'Giai đoạn 2017 – 2024, diện tích gieo trồng lúa của nước ta giảm liên tục từ 7,7 triệu ha xuống 7,1 triệu ha.',
      b: 'Sản lượng lúa nước ta năm 2024 tăng so với năm 2017 dù diện tích gieo trồng giảm.',
      c: 'Năng suất lúa nước ta năm 2024 thấp hơn năng suất lúa năm 2017.',
      d: 'Việc ứng dụng khoa học kĩ thuật, giống mới và thâm canh là yếu tố quan trọng giúp tăng năng suất và giữ vững sản lượng lúa.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      'a) Đúng: 7,7 → 7,5 → 7,3 → 7,1 triệu ha. b) Đúng: 42,7 triệu tấn (2017) tăng lên 43,5 triệu tấn (2024). c) Sai: Năng suất 2017 ≈ 55,5 tạ/ha, năm 2024 ≈ 61,3 tạ/ha (tăng mạnh). d) Đúng: Khớp trực tiếp đáp án Tự luận Câu 5 của THPT Thái Phiên.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần Tự luận Câu 5 (chuyển thành Đ/S)',
  },
  {
    id: 'DL12-NN-015',
    lesson: 'dia-nong-nghiep',
    questionText: 'Đọc đoạn thông tin về chuyển dịch trồng trọt ở nước ta và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Trồng trọt là ngành sản xuất chính trong nông nghiệp nước ta. Hiện nay, ngành trồng trọt đang phát triển theo hướng sản xuất hàng hóa tập trung quy mô lớn, chuyển dịch cơ cấu cây trồng, tăng cường ứng dụng khoa học – công nghệ và tham gia ngày càng sâu vào chuỗi giá trị toàn cầu.',
    statements: {
      a: 'Cơ cấu cây trồng đang chuyển dịch theo hướng giảm tỉ trọng diện tích cây lương thực, tăng tỉ trọng cây ăn quả và cây công nghiệp có giá trị cao.',
      b: 'Trong cơ cấu giá trị sản xuất nông nghiệp, tỉ trọng ngành trồng trọt có xu hướng tăng lên, còn chăn nuôi giảm xuống.',
      c: 'Đẩy mạnh chế biến sâu, nâng cao chất lượng, đạt tiêu chuẩn xuất khẩu và xây dựng thương hiệu là giải pháp trọng tâm nâng cao giá trị nông sản xuất khẩu.',
      d: 'Khoa học – công nghệ giúp ngành trồng trọt nâng cao năng suất, chất lượng sản phẩm và mở rộng thị trường tiêu thụ.',
    },
    correctAnswer: { a: true, b: false, c: true, d: true },
    explanation:
      'a) Đúng: Xu hướng chuyển đổi cơ cấu cây trồng sang nhóm có hiệu quả kinh tế cao hơn. b) Sai: Tỉ trọng trồng trọt giảm dần, tỉ trọng chăn nuôi và dịch vụ nông nghiệp tăng lên. c) Đúng: Nâng cao giá trị xuất khẩu đòi hỏi chế biến sâu, chuẩn hóa chất lượng và thương hiệu. d) Đúng: Khớp trực tiếp nhận định về vai trò KH-CN.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Chuẩn hóa từ Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 3',
  },
  {
    id: 'DL12-NN-016',
    lesson: 'dia-nong-nghiep',
    questionText: 'Đọc đoạn thông tin về chăn nuôi và trang trại ở nước ta và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Kinh tế trang trại phát triển mạnh góp phần thúc đẩy nông nghiệp Việt Nam chuyển nhanh sang sản xuất hàng hóa tập trung. Các loại hình trang trại đa dạng gồm trang trại chăn nuôi, trồng trọt, nuôi trồng thủy sản, lâm nghiệp và tổng hợp, có sự khác biệt rõ rệt giữa các vùng kinh tế.',
    statements: {
      a: 'Trang trại chăn nuôi hiện chiếm tỉ trọng lớn nhất trong tổng số trang trại nông nghiệp của cả nước.',
      b: 'Đồng bằng sông Hồng là vùng có số lượng trang trại chăn nuôi lớn nhất cả nước.',
      c: 'Chăn nuôi gia súc, gia cầm hiện nay không chịu ảnh hưởng của nhân tố thị trường và công nghiệp chế biến.',
      d: 'Hình thức tổ chức trang trại giúp tạo khối lượng nông sản hàng hóa lớn, thuận lợi áp dụng khoa học kĩ thuật.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      'a) Đúng: Trang trại chăn nuôi dẫn đầu về tỉ trọng trên cả nước. b) Đúng: Khớp nội dung Phần I Câu 23 đề cương. c) Sai: Thị trường và công nghiệp chế biến tác động rất mạnh tới phát triển chăn nuôi. d) Đúng: Vai trò cốt lõi của hình thức tổ chức lãnh thổ trang trại.',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung từ Đề cương HK I THPT Thái Phiên (Phần I Câu 13–15, 22–23)',
  },
];

// ==================== 5. LÂM NGHIỆP & THỦY SẢN (16 câu: 12 MCQ + 4 Đ/S) ====================
const lamThuySanMcq: RawMcq[] = [
  {
    id: 'DL12-LTS-001',
    lesson: 'dia-lam-thuy-san',
    questionText:
      'Thuận lợi chủ yếu của vùng biển nước ta đối với phát triển NUÔI TRỒNG thủy sản là có:',
    options: {
      A: 'Vùng biển rộng, độ sâu trung bình.',
      B: 'Rừng ngập mặn, các bãi triều rộng, đầm phá và vũng vịnh ven bờ.',
      C: 'Đường bờ biển dài, nhiều bãi tắm cát trắng.',
      D: 'Các ngư trường xa bờ rộng lớn, giàu sinh vật.',
    },
    correctAnswer: 'B',
    explanation:
      'Rừng ngập mặn, bãi triều rộng, đầm phá, vũng vịnh ven biển là điều kiện tự nhiên thuận lợi trực tiếp cho nuôi trồng thủy sản nước lợ, nước mặn. Các ngư trường lớn là thuận lợi chủ yếu cho KHAI THÁC thủy sản.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 16',
  },
  {
    id: 'DL12-LTS-002',
    lesson: 'dia-lam-thuy-san',
    questionText:
      'Thuận lợi chủ yếu của vùng biển nước ta đối với KHAI THÁC thủy sản là có:',
    options: {
      A: 'Các ngư trường lớn, nguồn lợi sinh vật phong phú.',
      B: 'Nhiều bãi tắm đẹp phục vụ du lịch.',
      C: 'Nhiều đồng bằng châu thổ rộng lớn.',
      D: 'Rừng ngập mặn và các bãi triều ven bờ.',
    },
    correctAnswer: 'A',
    explanation:
      'Nước ta có vùng biển rộng giàu sinh vật (>2.000 loài cá, nhiều loài tôm, mực) và các ngư trường trọng điểm lớn, tạo điều kiện hàng đầu cho hoạt động khai thác hải sản.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 17',
  },
  {
    id: 'DL12-LTS-003',
    lesson: 'dia-lam-thuy-san',
    questionText:
      'Thuận lợi tự nhiên chủ yếu của nước ta để phát triển nuôi trồng thủy sản NƯỚC NGỌT là:',
    options: {
      A: 'Có các vịnh biển sâu và quần đảo xa bờ.',
      B: 'Có nhiều bãi triều rộng và đầm phá ven biển.',
      C: 'Mạng lưới sông ngòi dày đặc, nhiều ao hồ và kênh rạch.',
      D: 'Các rừng ngập mặn rộng lớn ven cửa biển.',
    },
    correctAnswer: 'C',
    explanation:
      'Mạng lưới sông ngòi dày đặc, kênh rạch, ao hồ, hồ thủy điện và ô trũng ở đồng bằng cung cấp diện tích mặt nước ngọt dồi dào cho nuôi trồng thủy sản nước ngọt.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 18',
  },
  {
    id: 'DL12-LTS-004',
    lesson: 'dia-lam-thuy-san',
    questionText: 'Hoạt động đánh bắt xa bờ của nước ta hiện nay có đặc điểm nào sau đây?',
    options: {
      A: 'Tập trung chủ yếu ở sát bờ biển và cửa sông.',
      B: 'Có toàn bộ sản phẩm chỉ dùng cho tiêu dùng nội địa.',
      C: 'Được quan tâm đầu tư, khuyến khích phát triển.',
      D: 'Sử dụng hoàn toàn phương tiện thủ công, công suất nhỏ.',
    },
    correctAnswer: 'C',
    explanation:
      'Đánh bắt xa bờ được Nhà nước quan tâm khuyến khích, đầu tư tàu thuyền công suất lớn và ngư cụ hiện đại nhằm nâng cao hiệu quả khai thác, giảm áp lực lên nguồn lợi ven bờ và góp phần bảo vệ chủ quyền biển đảo.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 19',
  },
  {
    id: 'DL12-LTS-005',
    lesson: 'dia-lam-thuy-san',
    questionText: 'Phát biểu nào sau đây đúng với ngành lâm nghiệp ở nước ta hiện nay?',
    options: {
      A: 'Hoạt động lâm sinh có mặt ở tất cả các vùng trên cả nước.',
      B: 'Phát triển mạnh và hoàn toàn đồng đều giữa tất cả các vùng.',
      C: 'Đẩy mạnh khai thác triệt để gỗ ở rừng tự nhiên.',
      D: 'Tăng cường xuất khẩu gỗ tròn và gỗ xẻ thô chưa qua chế biến.',
    },
    correctAnswer: 'A',
    explanation:
      'Hoạt động lâm sinh (trồng rừng, khoanh nuôi, bảo vệ rừng) được triển khai ở tất cả các vùng (từ vùng núi đến rừng ngập mặn ven biển). Nhà nước hạn chế/đóng cửa khai thác gỗ rừng tự nhiên và hạn chế xuất khẩu gỗ thô.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 20',
  },
  {
    id: 'DL12-LTS-006',
    lesson: 'dia-lam-thuy-san',
    questionText: 'Hoạt động lâm nghiệp của nước ta hiện nay có đặc điểm nào sau đây?',
    options: {
      A: 'Chiếm hầu hết kim ngạch xuất khẩu của cả nước.',
      B: 'Gồm có các ngành sản xuất khác nhau (lâm sinh và khai thác, chế biến lâm sản).',
      C: 'Chỉ thực hiện duy nhất ở các địa phương miền núi cao.',
      D: 'Hoàn toàn thuộc về khu vực kinh tế Nhà nước.',
    },
    correctAnswer: 'B',
    explanation:
      'Ngành lâm nghiệp bao gồm hai nhóm hoạt động sản xuất chính: lâm sinh (trồng, chăm sóc, bảo vệ rừng) và khai thác, chế biến gỗ cùng các lâm sản ngoài gỗ.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 21',
  },
  {
    id: 'DL12-LTS-007',
    lesson: 'dia-lam-thuy-san',
    questionText:
      'Năm 2024, diện tích rừng trồng của nước ta là 4,8 triệu ha, diện tích rừng tự nhiên là 10,1 triệu ha. Tỉ lệ diện tích rừng tự nhiên so với tổng diện tích rừng năm 2024 (làm tròn đến một chữ số thập phân) là bao nhiêu?',
    options: {
      A: '32,2%.',
      B: '65,4%.',
      C: '71,5%.',
      D: '67,8%.',
    },
    correctAnswer: 'D',
    explanation:
      'Tổng diện tích rừng = 4,8 + 10,1 = 14,9 triệu ha. Tỉ lệ rừng tự nhiên = (10,1 / 14,9) × 100% ≈ 67,785% → làm tròn đến một chữ số thập phân là 67,8%.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần III Câu 2 (chuyển sang ABCD)',
  },
  {
    id: 'DL12-LTS-008',
    lesson: 'dia-lam-thuy-san',
    questionText:
      'Sản lượng gỗ khai thác ở nước ta giai đoạn 2010 – 2024 tăng rất nhanh (từ 4,0 triệu m³ lên 18,4 triệu m³) chủ yếu nhờ nguồn cung từ đâu?',
    options: {
      A: 'Đẩy mạnh khai thác gỗ từ rừng trồng sản xuất.',
      B: 'Khai thác ồ ạt gỗ quý ở các vườn quốc gia.',
      C: 'Phá bỏ toàn bộ rừng phòng hộ ven biển để lấy gỗ.',
      D: 'Đẩy mạnh chặt hạ rừng tự nhiên đầu nguồn.',
    },
    correctAnswer: 'A',
    explanation:
      'Nhờ đẩy mạnh trồng rừng sản xuất (diện tích rừng trồng tăng từ 3,1 lên 4,8 triệu ha giai đoạn 2010–2024) đi đôi với chủ trương đóng cửa rừng tự nhiên, sản lượng gỗ khai thác chủ yếu đến từ rừng trồng.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên (từ Phần II Câu 2)',
  },
  {
    id: 'DL12-LTS-009',
    lesson: 'dia-lam-thuy-san',
    questionText:
      'Nguyên nhân chủ yếu làm cho nguồn lợi thủy sản ven bờ ở nước ta bị suy giảm là gì?',
    options: {
      A: 'Tàu thuyền đánh bắt xa bờ hoạt động quá ít.',
      B: 'Khai thác quá mức, ô nhiễm môi trường biển và tác động của biến đổi khí hậu.',
      C: 'Ngành nuôi trồng thủy sản nước ngọt phát triển mạnh ở đồng bằng.',
      D: 'Thị trường xuất khẩu thủy sản bị thu hẹp hoàn toàn.',
    },
    correctAnswer: 'B',
    explanation:
      'Theo thông tin Phần II Câu 5 đề cương THPT Thái Phiên: nguồn lợi thủy sản ven bờ bị cạn kiệt chủ yếu do khai thác quá mức (kể cả phương tiện tận diệt), ô nhiễm môi trường và biến đổi khí hậu.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 5',
  },
  {
    id: 'DL12-LTS-010',
    lesson: 'dia-lam-thuy-san',
    questionText:
      'Trong cơ cấu sản lượng thủy sản nước ta giai đoạn 2010 – 2024, nhận xét nào sau đây là ĐÚNG?',
    options: {
      A: 'Sản lượng khai thác luôn lớn hơn và tăng nhanh hơn sản lượng nuôi trồng.',
      B: 'Cả khai thác và nuôi trồng đều giảm liên tục.',
      C: 'Sản lượng nuôi trồng lớn hơn và có tốc độ tăng nhanh hơn sản lượng khai thác.',
      D: 'Sản lượng nuôi trồng chỉ bằng một nửa sản lượng khai thác.',
    },
    correctAnswer: 'C',
    explanation:
      'Theo bảng số liệu Cục Thống kê (2011, 2016, 2025) trong đề cương: nuôi trồng tăng từ 2,7 lên 5,8 triệu tấn (tăng 2,15 lần), luôn cao hơn và tăng nhanh hơn khai thác (2,5 lên 3,9 triệu tấn, tăng 1,56 lần).',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 1 & Tự luận Câu 4',
  },
  {
    id: 'DL12-LTS-011',
    lesson: 'dia-lam-thuy-san',
    questionText:
      'Yếu tố kinh tế – xã hội quan trọng thúc đẩy ngành nuôi trồng thủy sản nước ta phát triển mạnh hiện nay là gì?',
    options: {
      A: 'Thu hẹp diện tích ao hồ và ngừng xuất khẩu sang thị trường nước ngoài.',
      B: 'Chỉ dựa vào giống tự nhiên đánh bắt ngoài biển mà không áp dụng kĩ thuật.',
      C: 'Hạn chế phát triển công nghiệp chế biến thực phẩm.',
      D: 'Thị trường tiêu thụ mở rộng, công nghiệp chế biến phát triển, ứng dụng khoa học – công nghệ và chính sách khuyến khích.',
    },
    correctAnswer: 'D',
    explanation:
      'Khớp trực tiếp đáp án Tự luận Câu 4 đề cương THPT Thái Phiên: nuôi trồng thủy sản phát triển mạnh nhờ điều kiện tự nhiên thuận lợi, ứng dụng KH–CN, đa dạng đối tượng nuôi, thị trường mở rộng, công nghiệp chế biến phát triển và chính sách khuyến khích.',
    difficulty: 'van_dung',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần Tự luận Câu 4',
  },
  {
    id: 'DL12-LTS-012',
    lesson: 'dia-lam-thuy-san',
    questionText:
      'Việc phân chia rừng nước ta thành ba loại (rừng phòng hộ, rừng đặc dụng, rừng sản xuất) nhằm mục đích chủ yếu nào sau đây?',
    options: {
      A: 'Quản lí, bảo vệ và sử dụng hợp lí tài nguyên rừng gắn với phát triển bền vững.',
      B: 'Chuyển toàn bộ rừng phòng hộ và rừng đặc dụng sang khai thác gỗ thương mại.',
      C: 'Chỉ tập trung bảo vệ các loài động vật ở đồng bằng.',
      D: 'Thu hẹp diện tích rừng trồng để mở rộng đất canh tác lúa.',
    },
    correctAnswer: 'A',
    explanation:
      'Phân loại rừng theo chức năng giúp bảo vệ đa dạng sinh học (rừng đặc dụng), chống xói mòn – thiên tai – điều tiết nước (rừng phòng hộ) và cung cấp nguyên liệu gỗ – lâm sản bền vững (rừng sản xuất).',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Lâm nghiệp)',
  },
];

const lamThuySanTf: RawTf[] = [
  {
    id: 'DL12-LTS-013',
    lesson: 'dia-lam-thuy-san',
    questionText: 'Cho bảng số liệu sản lượng thủy sản nước ta (2010 – 2024) và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'SẢN LƯỢNG THỦY SẢN KHAI THÁC VÀ NUÔI TRỒNG Ở NƯỚC TA (Đơn vị: triệu tấn)\n• Năm 2010: Khai thác 2,5 | Nuôi trồng 2,7\n• Năm 2015: Khai thác 3,2 | Nuôi trồng 3,5\n• Năm 2024: Khai thác 3,9 | Nuôi trồng 5,8\n(Nguồn: Cục Thống kê Việt Nam, 2011, 2016 và 2025)',
    statements: {
      a: 'Tổng sản lượng thủy sản khai thác và nuôi trồng nước ta tăng liên tục.',
      b: 'Thủy sản khai thác luôn chiếm tỉ trọng cao nhất trong tổng sản lượng thủy sản.',
      c: 'Sản lượng khai thác tăng chủ yếu do đẩy mạnh đánh bắt ven bờ.',
      d: 'Sản lượng thủy sản nuôi trồng tăng nhanh chủ yếu do áp dụng tiến bộ khoa học kĩ thuật và đa dạng đối tượng nuôi trồng.',
    },
    correctAnswer: { a: true, b: false, c: false, d: true },
    explanation:
      'a) Đúng: Tổng tăng từ 5,2 triệu tấn (2010) → 6,7 (2015) → 9,7 triệu tấn (2024). b) Sai: Nuôi trồng luôn cao hơn khai thác ở cả 3 năm (2,7>2,5; 3,5>3,2; 5,8>3,9). c) Sai: Khai thác tăng nhờ đầu tư tàu công suất lớn đẩy mạnh đánh bắt xa bờ; ven bờ đang suy giảm. d) Đúng: Áp dụng KHKT, giống mới, đa dạng đối tượng nuôi giúp nuôi trồng tăng nhanh.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 1',
  },
  {
    id: 'DL12-LTS-014',
    lesson: 'dia-lam-thuy-san',
    questionText: 'Cho bảng số liệu rừng và sản lượng gỗ khai thác (2010 – 2024) và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'DIỆN TÍCH RỪNG VÀ SẢN LƯỢNG GỖ KHAI THÁC CỦA NƯỚC TA GIAI ĐOẠN 2010 – 2024\n• Tổng diện tích rừng (triệu ha): 13,4 (2010) | 14,1 (2015) | 14,9 (2024)\n• Trong đó — Rừng tự nhiên (triệu ha): 10,3 (2010) | 10,2 (2015) | 10,1 (2024)\n• Trong đó — Rừng trồng (triệu ha): 3,1 (2010) | 3,9 (2015) | 4,8 (2024)\n• Sản lượng gỗ khai thác (triệu m³): 4,0 (2010) | 11,4 (2015) | 18,4 (2024)\n(Nguồn: Niên giám thống kê Việt Nam năm 2011, 2025)',
    statements: {
      a: 'Tổng diện tích rừng, rừng tự nhiên và rừng trồng đều tăng trong giai đoạn 2010 – 2024.',
      b: 'Chất lượng rừng ở nước ta đã phục hồi hoàn toàn, rừng trồng phục hồi nhanh nhất.',
      c: 'Sản lượng gỗ khai thác tăng nhanh, chủ yếu là khai thác ở rừng tự nhiên.',
      d: 'Diện tích rừng trồng tăng liên tục chứng tỏ hoạt động lâm sinh được chú trọng phát triển.',
    },
    correctAnswer: { a: false, b: false, c: false, d: true },
    explanation:
      'a) Sai: Rừng tự nhiên giảm nhẹ (10,3 → 10,2 → 10,1 triệu ha), không tăng. b) Sai: Tuy độ che phủ tăng nhưng chất lượng rừng vẫn chưa phục hồi hoàn toàn (tỉ lệ rừng giàu còn thấp). c) Sai: Gỗ khai thác tăng nhanh chủ yếu từ rừng trồng sản xuất do chính sách đóng cửa rừng tự nhiên. d) Đúng: Rừng trồng tăng 1,7 triệu ha cho thấy công tác trồng và chăm sóc rừng (lâm sinh) được đẩy mạnh.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 2',
  },
  {
    id: 'DL12-LTS-015',
    lesson: 'dia-lam-thuy-san',
    questionText: 'Đọc đoạn thông tin về điều kiện phát triển ngành thủy sản và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Nước ta có đường bờ biển dài hơn 3 260 km, vùng biển rộng, sinh vật biển đa dạng với hơn 2 000 loài cá, 100 loài tôm, vài chục loài mực... Vùng biển nước ta có hơn 4 000 đảo lớn nhỏ, ven biển có nhiều vũng, vịnh, đầm phá, bãi triều, rừng ngập mặn. Nước ta còn có mạng lưới sông ngòi dày đặc, nhiều kênh rạch, ao hồ, ô trũng ở đồng bằng. Đây là những điều kiện để nước ta phát triển ngành thủy sản.',
    statements: {
      a: 'Vùng biển rộng với nguồn lợi thủy sản phong phú thuận lợi để đánh bắt hải sản.',
      b: 'Ven biển có nhiều vũng, vịnh, đầm phá, bãi triều, rừng ngập mặn là cơ sở để phát triển nuôi trồng thủy sản nước lợ, nước ngọt.',
      c: 'Diện tích mặt nước nuôi trồng thủy sản nước ngọt hạn chế nên ngành nuôi thủy sản nước ngọt kém phát triển.',
      d: 'Nguồn lợi thủy sản ven bờ đang bị cạn kiệt chủ yếu do khai thác quá mức, ô nhiễm môi trường và biến đổi khí hậu.',
    },
    correctAnswer: { a: true, b: false, c: false, d: true },
    explanation:
      'a) Đúng: Khớp trực tiếp điều kiện vùng biển rộng, nguồn lợi phong phú. b) Sai: Vũng, vịnh, đầm phá, bãi triều, rừng ngập mặn ven biển là cơ sở nuôi trồng thủy sản nước mặn và nước lợ, KHÔNG phải nước ngọt. c) Sai: Nước ta có mạng lưới sông ngòi, kênh rạch, ao hồ, ô trũng rất dày đặc nên diện tích mặt nước ngọt rất lớn. d) Đúng: Ba nguyên nhân chính gây suy giảm nguồn lợi ven bờ.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 5',
  },
  {
    id: 'DL12-LTS-016',
    lesson: 'dia-lam-thuy-san',
    questionText: 'Đọc bảng số liệu thủy sản 2010 – 2024 (từ Tự luận Câu 4) và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'SẢN LƯỢNG THỦY SẢN NƯỚC TA GIAI ĐOẠN 2010 – 2024 (Đơn vị: triệu tấn)\n• Năm 2010: Tổng số 5,20 | Khai thác 2,47 | Nuôi trồng 2,73\n• Năm 2024: Tổng số 9,65 | Khai thác 3,83 | Nuôi trồng 5,82\n(Nguồn: Niên giám thống kê Việt Nam năm 2011, 2025)',
    statements: {
      a: 'Giai đoạn 2010 – 2024, tổng sản lượng thủy sản nước ta tăng thêm 4,45 triệu tấn.',
      b: 'Năm 2024, tỉ trọng sản lượng thủy sản nuôi trồng đạt trên 60% tổng sản lượng thủy sản.',
      c: 'Tỉ trọng thủy sản khai thác tăng từ năm 2010 đến năm 2024.',
      d: 'Công nghiệp chế biến phát triển và thị trường xuất khẩu mở rộng là động lực kinh tế quan trọng thúc đẩy nuôi trồng thủy sản.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      'a) Đúng: 9,65 - 5,20 = 4,45 triệu tấn. b) Đúng: (5,82 / 9,65) × 100% ≈ 60,31% (>60%). c) Sai: Tỉ trọng khai thác giảm từ 47,5% (2010) xuống 39,7% (2024) do nuôi trồng tăng nhanh hơn. d) Đúng: Khớp đáp án Tự luận Câu 4 của THPT Thái Phiên.',
    difficulty: 'van_dung',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần Tự luận Câu 4 (chuyển thành Đ/S)',
  },
];

// ==================== 6. CÔNG NGHIỆP (16 câu: 13 MCQ + 3 Đ/S) ====================
const congNghiepMcq: RawMcq[] = [
  {
    id: 'DL12-CN-001',
    lesson: 'dia-cong-nghiep',
    questionText: 'Công nghiệp nước ta hiện nay có đặc điểm nào sau đây?',
    options: {
      A: 'Chỉ có các ngành khai thác tài nguyên.',
      B: 'Có nhiều ngành, cơ cấu ngày càng đa dạng.',
      C: 'Chỉ tập trung hoàn toàn ở các vùng miền núi.',
      D: 'Sản phẩm rất ít đa dạng.',
    },
    correctAnswer: 'B',
    explanation:
      'Hệ thống công nghiệp Việt Nam hiện nay có cơ cấu ngành đa dạng (gồm khai khoáng, chế biến chế tạo, sản xuất và phân phối điện – khí đốt, cung cấp nước và xử lí rác thải) với nhiều sản phẩm phong phú.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 24 & Câu 26 (chuẩn hóa chống trùng)',
  },
  {
    id: 'DL12-CN-002',
    lesson: 'dia-cong-nghiep',
    questionText: 'Về phân bố không gian, hoạt động công nghiệp của nước ta hiện nay:',
    options: {
      A: 'Chỉ có ở khu vực đồi núi.',
      B: 'Chỉ có ở dải ven biển.',
      C: 'Chỉ tập trung trên các đảo xa bờ.',
      D: 'Phân bố ở nhiều nơi trên cả nước (mức độ tập trung khác nhau giữa các vùng).',
    },
    correctAnswer: 'D',
    explanation:
      'Hoạt động công nghiệp nước ta phân bố rộng ở nhiều địa phương trên cả nước nhưng không dàn đều mà tập trung cao tại các vùng động lực (Đông Nam Bộ, Đồng bằng sông Hồng, các khu công nghiệp, trung tâm công nghiệp).',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 25',
  },
  {
    id: 'DL12-CN-003',
    lesson: 'dia-cong-nghiep',
    questionText: 'Chuyển dịch cơ cấu ngành công nghiệp nước ta hiện nay có xu hướng nổi bật nào?',
    options: {
      A: 'Giảm thu hút vốn đầu tư nước ngoài.',
      B: 'Giảm các sản phẩm có chất lượng và hàm lượng công nghệ cao.',
      C: 'Tăng mạnh xuất khẩu nguyên liệu và khoáng sản thô.',
      D: 'Tăng tỉ trọng nhóm ngành công nghiệp chế biến, chế tạo.',
    },
    correctAnswer: 'D',
    explanation:
      'Xu hướng cốt lõi trong chuyển dịch cơ cấu ngành công nghiệp là giảm tỉ trọng khai khoáng, tăng nhanh tỉ trọng công nghiệp chế biến, chế tạo có giá trị gia tăng cao.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 27',
  },
  {
    id: 'DL12-CN-004',
    lesson: 'dia-cong-nghiep',
    questionText: 'Cơ cấu sản xuất công nghiệp của nước ta hiện nay đang chuyển dịch theo hướng:',
    options: {
      A: 'Tăng tỉ trọng các sản phẩm chất lượng thấp.',
      B: 'Đa dạng hóa sản phẩm công nghiệp.',
      C: 'Tăng tỉ trọng công nghiệp khai thác khoáng sản.',
      D: 'Giảm tỉ trọng công nghiệp chế biến.',
    },
    correctAnswer: 'B',
    explanation:
      'Sản xuất công nghiệp chuyển dịch theo hướng đa dạng hóa sản phẩm, nâng cao chất lượng và năng lực cạnh tranh để đáp ứng tốt hơn thị trường trong nước và xuất khẩu.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 28',
  },
  {
    id: 'DL12-CN-005',
    lesson: 'dia-cong-nghiep',
    questionText: 'Công nghiệp nước ta hiện nay đang chuyển dịch theo hướng nào sau đây?',
    options: {
      A: 'Chỉ tập trung phục vụ tiêu dùng ở thị trường nội địa.',
      B: 'Ưu tiên dồn toàn bộ vốn đầu tư cho các vùng núi cao hiểm trở.',
      C: 'Tăng nhanh tỉ trọng các ngành khai khoáng thô.',
      D: 'Phù hợp hơn với yêu cầu của thị trường trong nước và quốc tế.',
    },
    correctAnswer: 'D',
    explanation:
      'Gắn với nền kinh tế thị trường định hướng XHCN và hội nhập sâu rộng, cơ cấu công nghiệp nước ta chuyển dịch linh hoạt, phù hợp hơn với nhu cầu thị trường và chuỗi cung ứng toàn cầu.',
    difficulty: 'nhan_biet',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 29',
  },
  {
    id: 'DL12-CN-006',
    lesson: 'dia-cong-nghiep',
    questionText:
      'Đặc điểm nào sau đây KHÔNG đúng với cơ cấu công nghiệp theo thành phần kinh tế ở nước ta hiện nay?',
    options: {
      A: 'Chuyển dịch phù hợp với nền kinh tế mở.',
      B: 'Khu vực kinh tế Nhà nước chiếm tỉ trọng lớn nhất.',
      C: 'Tỉ trọng khu vực có vốn đầu tư nước ngoài tăng mạnh.',
      D: 'Chuyển dịch phù hợp với cơ chế kinh tế thị trường.',
    },
    correctAnswer: 'B',
    explanation:
      'Trong cơ cấu giá trị sản xuất công nghiệp nước ta hiện nay, tỉ trọng khu vực Nhà nước giảm mạnh và KHÔNG chiếm tỉ trọng lớn nhất; khu vực có vốn đầu tư nước ngoài và khu vực ngoài Nhà nước mới chiếm tỉ trọng áp đảo.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 30',
  },
  {
    id: 'DL12-CN-007',
    lesson: 'dia-cong-nghiep',
    questionText:
      'Sự chuyển dịch cơ cấu công nghiệp theo lãnh thổ ở nước ta hiện nay KHÔNG theo xu hướng nào sau đây?',
    options: {
      A: 'Phát triển dàn đều như nhau giữa tất cả các địa phương.',
      B: 'Phù hợp với xu hướng chuyển dịch cơ cấu ngành công nghiệp.',
      C: 'Phát triển các hình thức tổ chức lãnh thổ mới như khu công nghiệp, khu công nghệ cao.',
      D: 'Làm thay đổi tỉ trọng giá trị sản xuất công nghiệp giữa các vùng.',
    },
    correctAnswer: 'A',
    explanation:
      'Công nghiệp không phát triển dàn đều mà tập trung theo lợi thế vị trí, hạ tầng, lao động, hình thành các khu công nghiệp, khu công nghệ cao và các vùng động lực kinh tế.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 31',
  },
  {
    id: 'DL12-CN-008',
    lesson: 'dia-cong-nghiep',
    questionText: 'Cơ cấu công nghiệp của nước ta hiện nay KHÔNG chuyển dịch theo hướng nào sau đây?',
    options: {
      A: 'Hình thành và phát triển công nghiệp hỗ trợ.',
      B: 'Tăng tỉ trọng các ngành sử dụng nhiều lao động giản đơn, công nghệ lạc hậu.',
      C: 'Tăng tỉ trọng các ngành có hàm lượng công nghệ và giá trị gia tăng cao.',
      D: 'Phù hợp với sự phát triển của nền kinh tế tri thức và công nghiệp xanh.',
    },
    correctAnswer: 'B',
    explanation:
      'Định hướng chuyển dịch công nghiệp nước ta là giảm dần các ngành thâm dụng tài nguyên và lao động giản đơn, tăng nhanh tỉ trọng các ngành công nghệ cao, giá trị gia tăng lớn và công nghiệp hỗ trợ.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần I Câu 32',
  },
  {
    id: 'DL12-CN-009',
    lesson: 'dia-cong-nghiep',
    questionText:
      'Năm 2024, tổng số dân nước ta là 101,3 triệu người và sản lượng điện đạt 244,9 tỉ kWh. Sản lượng điện bình quân đầu người năm 2024 (làm tròn đến hàng đơn vị) là bao nhiêu?',
    options: {
      A: '2 418 kWh/người.',
      B: '2 148 kWh/người.',
      C: '2 590 kWh/người.',
      D: '2 285 kWh/người.',
    },
    correctAnswer: 'A',
    explanation:
      'Đổi đơn vị: 244,9 tỉ kWh = 244 900 triệu kWh. Điện bình quân đầu người = 244 900 / 101,3 ≈ 2 417,57 kWh/người → làm tròn đến hàng đơn vị là 2 418 kWh/người.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần III Câu 4 (chuyển sang ABCD)',
  },
  {
    id: 'DL12-CN-010',
    lesson: 'dia-cong-nghiep',
    questionText:
      'Ý nào sau đây KHÔNG phải là lí do khiến nước ta hiện nay đẩy mạnh phát triển các nguồn năng lượng tái tạo (điện mặt trời, điện gió...)?',
    options: {
      A: 'Nguồn nhiên liệu hóa thạch như than, dầu, khí đốt đang dần cạn kiệt.',
      B: 'Nước ta có tiềm năng tự nhiên dồi dào về bức xạ mặt trời, gió và thủy triều.',
      C: 'Năng lượng tái tạo thân thiện với môi trường, góp phần thu hút vốn FDI xanh.',
      D: 'Chi phí đầu tư ban đầu bằng không và không phụ thuộc vào lưới điện truyền tải.',
    },
    correctAnswer: 'D',
    explanation:
      'Theo đáp án Tự luận Câu 1 đề cương THPT Thái Phiên: nước ta đẩy mạnh năng lượng tái tạo vì nhiên liệu hóa thạch dần cạn kiệt, tiềm năng tự nhiên lớn, thân thiện môi trường và thúc đẩy phát triển bền vững, thu hút FDI xanh. Tuy nhiên, năng lượng tái tạo vẫn cần vốn đầu tư lớn và hạ tầng lưới điện truyền tải đồng bộ.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần Tự luận Câu 1',
  },
  {
    id: 'DL12-CN-011',
    lesson: 'dia-cong-nghiep',
    questionText:
      'Nhân tố nào sau đây thúc đẩy ngành công nghiệp sản xuất sản phẩm điện tử, máy vi tính ở nước ta phát triển rất mạnh trong những năm gần đây?',
    options: {
      A: 'Trữ lượng quặng sắt và than đá lớn nhất Đông Nam Á.',
      B: 'Thu hút mạnh vốn FDI, lao động trẻ trình độ nâng cao, chính sách mở cửa và tác động của CMCN 4.0.',
      C: 'Diện tích rừng trồng nguyên liệu giấy rộng lớn ở khắp các vùng.',
      D: 'Chỉ tập trung sản xuất bằng lao động thủ công truyền thống không cần công nghệ.',
    },
    correctAnswer: 'B',
    explanation:
      'Khớp trực tiếp đáp án Tự luận Câu 2 đề cương THPT Thái Phiên: công nghiệp điện tử, máy vi tính phát triển mạnh nhờ thu hút mạnh vốn FDI, lao động trẻ có trình độ ngày càng nâng cao, chính sách ưu tiên mở cửa hội nhập và tác động của cuộc CMKHCN lần thứ 4.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần Tự luận Câu 2',
  },
  {
    id: 'DL12-CN-012',
    lesson: 'dia-cong-nghiep',
    questionText:
      'Trong cơ cấu công nghiệp nước ta hiện nay, nhóm ngành nào đóng vai trò là động lực tăng trưởng chủ yếu và chiếm tỉ trọng lớn nhất trong giá trị sản xuất công nghiệp?',
    options: {
      A: 'Công nghiệp khai khoáng.',
      B: 'Cung cấp nước và xử lí nước thải.',
      C: 'Công nghiệp chế biến, chế tạo.',
      D: 'Khai thác than và dầu thô.',
    },
    correctAnswer: 'C',
    explanation:
      'Công nghiệp chế biến, chế tạo (điện tử – máy vi tính, dệt may, giày dép, chế biến thực phẩm, cơ khí...) chiếm tỉ trọng lớn nhất và là động lực tăng trưởng chủ đạo của toàn ngành công nghiệp Việt Nam.',
    difficulty: 'nhan_biet',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Công nghiệp)',
  },
  {
    id: 'DL12-CN-013',
    lesson: 'dia-cong-nghiep',
    questionText:
      'Hai vùng tập trung phát triển mạnh công nghiệp sản xuất sản phẩm điện tử, máy vi tính hàng đầu ở nước ta hiện nay là:',
    options: {
      A: 'Đồng bằng sông Hồng (cùng phụ cận phía Bắc) và Đông Nam Bộ.',
      B: 'Tây Nguyên và Duyên hải Nam Trung Bộ.',
      C: 'Bắc Trung Bộ và Đồng bằng sông Cửu Long.',
      D: 'Tây Bắc và Tây Nguyên.',
    },
    correctAnswer: 'A',
    explanation:
      'Ngành điện tử, máy vi tính yêu cầu hạ tầng hiện đại, lao động kĩ thuật, cảng biển/sân bay quốc tế và mạng lưới khu công nghiệp FDI nên tập trung mạnh nhất ở Đồng bằng sông Hồng – phụ cận (Hà Nội, Bắc Ninh, Thái Nguyên, Hải Phòng...) và Đông Nam Bộ (TP.HCM, Bình Dương, Đồng Nai...).',
    difficulty: 'van_dung',
    source: 'bo_sung',
    sourceRef: 'Bổ sung – Chương trình GDPT 2018 Địa lí 12 (Chủ đề Công nghiệp)',
  },
];

const congNghiepTf: RawTf[] = [
  {
    id: 'DL12-CN-014',
    lesson: 'dia-cong-nghiep',
    questionText: 'Đọc đoạn thông tin về chuyển dịch cơ cấu ngành công nghiệp và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Cơ cấu ngành công nghiệp nước ta hiện nay tương đối đa dạng, chuyển dịch rõ nét theo hướng giảm tỉ trọng công nghiệp khai khoáng và tăng nhanh tỉ trọng công nghiệp chế biến, chế tạo. Xu hướng này gắn liền với quá trình công nghiệp hóa, hiện đại hóa, nội địa hóa sản phẩm, phát triển công nghiệp xanh và hội nhập sâu vào nền kinh tế thế giới.',
    statements: {
      a: 'Cơ cấu công nghiệp đang chuyển dịch theo hướng giảm các ngành sử dụng nhiều tài nguyên và tăng tỉ trọng các ngành có hàm lượng công nghệ, giá trị gia tăng cao.',
      b: 'Tỉ trọng công nghiệp chế biến, chế tạo tăng nhờ đẩy mạnh thu hút đầu tư, ứng dụng công nghệ tiên tiến và mở rộng thị trường tiêu thụ.',
      c: 'Chuyển dịch cơ cấu công nghiệp nước ta hiện nay hướng tới phát triển các ngành công nghiệp mũi nhọn chỉ để tiêu dùng nội địa, không phục vụ xuất khẩu.',
      d: 'Hình thành công nghiệp hỗ trợ giúp nâng cao tỉ lệ nội địa hóa và tham gia sâu hơn vào chuỗi giá trị toàn cầu.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      'a) Đúng: Xu hướng tăng ngành công nghệ cao, giá trị gia tăng lớn và giảm ngành thâm dụng tài nguyên. b) Đúng: Đầu tư (đặc biệt FDI), công nghệ hiện đại và thị trường là động lực chính. c) Sai: Các ngành mũi nhọn (như điện tử, máy vi tính) phục vụ mạnh mẽ cho xuất khẩu và hội nhập toàn cầu, không phải chỉ tiêu dùng nội địa. d) Đúng: Công nghiệp hỗ trợ là mắt xích cốt lõi để tăng nội địa hóa.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Chuẩn hóa từ Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 4',
  },
  {
    id: 'DL12-CN-015',
    lesson: 'dia-cong-nghiep',
    questionText: 'Đọc đoạn thông tin về phát triển năng lượng tái tạo ở nước ta và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Trong cơ cấu nguồn điện ở nước ta những năm gần đây, bên cạnh thủy điện và nhiệt điện, các nguồn năng lượng tái tạo như điện mặt trời, điện gió phát triển rất nhanh. Năm 2024, sản lượng điện cả nước đạt 244,9 tỉ kWh với bình quân đầu người khoảng 2 418 kWh/người.',
    statements: {
      a: 'Nguồn than, dầu mỏ và khí đốt tự nhiên là tài nguyên không tái tạo và đang dần cạn kiệt nên cần phát triển năng lượng tái tạo.',
      b: 'Nước ta có tiềm năng tự nhiên thuận lợi về bức xạ mặt trời, gió ven biển và thủy triều để phát triển năng lượng sạch.',
      c: 'Phát triển năng lượng tái tạo làm gia tăng phát thải khí nhà kính và cản trở thu hút vốn đầu tư xanh.',
      d: 'Đẩy mạnh năng lượng tái tạo góp phần thực hiện mục tiêu phát triển bền vững và hội nhập quốc tế về chuyển dịch năng lượng.',
    },
    correctAnswer: { a: true, b: true, c: false, d: true },
    explanation:
      'a) Đúng: Khớp đáp án Tự luận Câu 1 THPT Thái Phiên. b) Đúng: Khớp đáp án Tự luận Câu 1 (tiềm năng mặt trời, gió, thủy triều). c) Sai: Năng lượng tái tạo thân thiện môi trường, giảm phát thải và thu hút mạnh vốn FDI xanh. d) Đúng: Góp phần đảm bảo an ninh năng lượng và cam kết phát triển bền vững.',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên (từ Tự luận Câu 1 & Phần III Câu 4)',
  },
  {
    id: 'DL12-CN-016',
    lesson: 'dia-cong-nghiep',
    questionText: 'Đọc đoạn thông tin về công nghiệp điện tử, máy vi tính ở nước ta và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Công nghiệp sản xuất sản phẩm điện tử, máy vi tính là một trong những ngành công nghiệp mũi nhọn có tốc độ tăng trưởng nhanh và đóng góp kim ngạch xuất khẩu hàng đầu của Việt Nam hiện nay.',
    statements: {
      a: 'Thu hút mạnh vốn đầu tư trực tiếp nước ngoài (FDI) từ các tập đoàn công nghệ lớn là nhân tố quan trọng thúc đẩy ngành này phát triển.',
      b: 'Ngành điện tử, máy vi tính ít đòi hỏi trình độ lao động và hầu như không chịu tác động của cuộc Cách mạng công nghiệp lần thứ tư.',
      c: 'Chính sách mở cửa, ưu đãi đầu tư và hội nhập kinh tế quốc tế tạo điều kiện thuận lợi cho ngành tham gia chuỗi cung ứng toàn cầu.',
      d: 'Trong cơ cấu công nghiệp theo thành phần kinh tế, khu vực Nhà nước hiện chiếm tỉ trọng lớn nhất trong sản xuất điện tử, máy vi tính.',
    },
    correctAnswer: { a: true, b: false, c: true, d: false },
    explanation:
      'a) Đúng: Khớp đáp án Tự luận Câu 2 THPT Thái Phiên. b) Sai: Ngành đòi hỏi lao động trẻ có trình độ ngày càng cao và chịu tác động trực tiếp của CMCN 4.0. c) Đúng: Chính sách mở cửa hội nhập là điều kiện then chốt. d) Sai: Khu vực có vốn đầu tư nước ngoài (FDI) giữ vai trò chi phối trong sản xuất điện tử, máy vi tính.',
    difficulty: 'van_dung',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên (từ Tự luận Câu 2 & Phần I Câu 30)',
  },
];

// ==================== HÀNG ĐỢI CẦN KIỂM TRA (3 CÂU Đ/S NGUYÊN VĂN TỪ ĐỀ CƯƠNG CÓ Ý GÂY TRANH LUẬN) ====================
const needsReviewItems: Question[] = [
  makeTf({
    id: 'DL12-REV-001',
    lesson: 'dia-nong-nghiep',
    questionText: '[Bản gốc đề cương – Cần kiểm tra] Đọc thông tin sau và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Trồng trọt là ngành sản xuất chính trong sản xuất nông nghiệp nước ta, giá trị sản xuất không ngừng tăng lên. Hiện nay, ngành đang phát triển theo hướng sản xuất hàng hóa tập trung quy mô lớn, tăng cường ứng dụng khoa học – công nghệ, tham gia ngày càng sâu vào chuỗi giá trị toàn cầu.',
    statements: {
      a: 'Cơ cấu cây trồng có sự chuyển dịch theo hướng giảm tỉ trọng diện tích cây lương thực và tăng nhanh tỉ trọng cây ăn quả.',
      b: 'Trong cơ cấu giá trị sản xuất nông nghiệp, ngành trồng trọt có xu hướng tăng tỉ trọng.',
      c: 'Giải pháp chủ yếu để nâng cao giá trị xuất khẩu các sản phẩm ngành trồng trọt là mở rộng diện tích vùng chuyên canh, nâng cao năng suất sản phẩm.',
      d: 'Khoa học công nghệ đã làm cho trồng trọt của nước ta có năng suất ngày càng cao, gia tăng giá trị sản phẩm, mở rộng thị trường.',
    },
    correctAnswer: { a: true, b: false, c: false, d: true },
    explanation:
      'Bản gốc Phần II Câu 3 đề cương THPT Thái Phiên. Lưu ý ý c): trong chuẩn thi THPT Quốc gia, giải pháp chủ yếu nâng cao GIÁ TRỊ XUẤT KHẨU là đẩy mạnh chế biến sâu, nâng cao chất lượng và xây dựng thương hiệu (mở rộng diện tích/năng suất chủ yếu tăng sản lượng). Đã tách vào hàng đợi needs_review để giáo viên đối chiếu đáp án gốc của trường (đã có bản chuẩn hóa DL12-NN-015 trong ngân hàng chính thức).',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 3 (bản gốc)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Cần giáo viên đối chiếu đáp án gốc ý c) ("mở rộng diện tích, nâng cao năng suất" để tăng giá trị xuất khẩu — theo chuẩn Địa lí 12 thường là Sai vì thiếu chế biến sâu và nâng cao chất lượng).',
  }),
  makeTf({
    id: 'DL12-REV-002',
    lesson: 'dia-cong-nghiep',
    questionText: '[Bản gốc đề cương – Cần kiểm tra] Đọc thông tin sau và chọn Đúng hoặc Sai cho mỗi ý:',
    passage:
      'Cơ cấu ngành công nghiệp nước ta hiện nay tương đối đa dạng, có sự chuyển dịch theo hướng giảm tỉ trọng nhóm công nghiệp khai khoáng, tăng tỉ trọng nhóm ngành chế biến, chế tạo. Xu hướng này phù hợp với chiến lược phát triển kinh tế theo hướng công nghiệp hóa, hiện đại hóa và nền kinh tế tri thức.',
    statements: {
      a: 'Cơ cấu ngành công nghiệp nước ta hiện nay đang chuyển dịch theo hướng giảm các ngành sử dụng nhiều tài nguyên, tăng các ngành sử dụng nhiều lao động.',
      b: 'Tỉ trọng giá trị sản xuất của nhóm ngành công nghiệp chế biến, chế tạo tăng chủ yếu do đẩy mạnh đầu tư, ứng dụng công nghệ tiên tiến, hiện đại và mở rộng thị trường tiêu thụ.',
      c: 'Sự chuyển dịch cơ cấu công nghiệp theo ngành ở nước ta hiện nay là kết quả của quá trình công nghiệp hóa, nội địa hóa sản phẩm, phát triển công nghiệp xanh và hội nhập quốc tế.',
      d: 'Xu hướng chuyển dịch cơ cấu ngành công nghiệp nước ta hiện nay chú trọng phát triển các ngành mũi nhọn để đáp ứng nhu cầu trong nước.',
    },
    correctAnswer: { a: false, b: true, c: true, d: false },
    explanation:
      'Bản gốc Phần II Câu 4 đề cương THPT Thái Phiên. Lưu ý ý d): cụm "để đáp ứng nhu cầu trong nước" không có từ "chỉ" nhưng thu hẹp mục tiêu xuất khẩu/hội nhập quốc tế nên dễ gây hai cách hiểu. Đã tách vào hàng đợi needs_review để giáo viên xác nhận (đã có bản chuẩn hóa DL12-CN-014 trong ngân hàng chính thức).',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 4 (bản gốc)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Cần giáo viên xác nhận đáp án gốc ý d) ("phát triển các ngành mũi nhọn để đáp ứng nhu cầu trong nước" — thiếu mục tiêu xuất khẩu, dễ gây hai cách hiểu do không có từ "chỉ").',
  }),
  makeTf({
    id: 'DL12-REV-003',
    lesson: 'dia-co-cau-kinh-te',
    questionText: '[Bản gốc đề cương – Cần kiểm tra] Cho bảng số liệu tốc độ tăng trưởng GDP năm 2022:',
    passage:
      'Tốc độ tăng trưởng GDP và các khu vực kinh tế ở nước ta năm 2022 (%): GDP: 8,02 | Nông, lâm, ngư nghiệp: 3,36 | Công nghiệp – xây dựng: 8,10 | Dịch vụ: 9,99. (Nguồn: Tổng cục Thống kê Việt Nam, NXB Thống kê, 2023)',
    statements: {
      a: 'Tốc độ tăng trưởng GDP của nước ta khá cao.',
      b: 'Nước ta đẩy mạnh công nghiệp và dịch vụ tạo động lực cho phát triển kinh tế.',
      c: 'Ngành nông nghiệp – lâm nghiệp – thủy sản có tốc độ tăng trưởng thấp nhất nên không có vai trò quan trọng trong nền kinh tế.',
      d: 'Tốc độ tăng trưởng các ngành đều đạt mức cao đã thúc đẩy cơ cấu kinh tế nước ta chuyển dịch mạnh mẽ.',
    },
    correctAnswer: { a: true, b: true, c: false, d: false },
    explanation:
      'Bản gốc Phần II Câu 6 đề cương THPT Thái Phiên. Lưu ý ý d): nông – lâm – ngư nghiệp chỉ tăng 3,36% (không phải "đều đạt mức cao") và chuyển dịch cơ cấu là do sự chênh lệch tốc độ tăng trưởng giữa các ngành. Tách vào hàng đợi needs_review để giáo viên xác nhận đáp án gốc (đã có bản chuẩn hóa DL12-CC-011 trong ngân hàng chính thức).',
    difficulty: 'thong_hieu',
    source: 'de_cuong',
    sourceRef: 'Đề cương HK I Địa lí 12 – THPT Thái Phiên, Phần II Câu 6 (bản gốc)',
    reviewStatus: 'needs_review',
    reviewNote:
      'Cần giáo viên đối chiếu đáp án gốc ý d) ("các ngành đều đạt mức cao" trong khi NLTS chỉ 3,36%, dễ gây tranh luận).',
  }),
];

const allApproved: Question[] = [
  ...laoDongMcq.map(makeMcq),
  ...laoDongTf.map(makeTf),
  ...doThiMcq.map(makeMcq),
  ...doThiTf.map(makeTf),
  ...coCauMcq.map(makeMcq),
  ...coCauTf.map(makeTf),
  ...nongNghiepMcq.map(makeMcq),
  ...nongNghiepTf.map(makeTf),
  ...lamThuySanMcq.map(makeMcq),
  ...lamThuySanTf.map(makeTf),
  ...congNghiepMcq.map(makeMcq),
  ...congNghiepTf.map(makeTf),
];

const allQuestions: Question[] = [...allApproved, ...needsReviewItems];

// ==================== VALIDATION ====================
const errors: string[] = [];
const idSet = new Set<string>();
const textSet = new Set<string>();
const mcqDist: Record<McqOptionKey, number> = { A: 0, B: 0, C: 0, D: 0 };
let tfTrue = 0;
let tfFalse = 0;

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFC')
    .replace(/[“”"'.,:;?!()–—\-\n\r\t]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

for (const q of allQuestions) {
  if (idSet.has(q.id)) errors.push(`Duplicate ID: ${q.id}`);
  idSet.add(q.id);
  if (q.subject !== 'dia-ly-12') errors.push(`${q.id}: invalid subject`);

  if (q.questionType === 'mcq') {
    const vals = (['A', 'B', 'C', 'D'] as McqOptionKey[]).map((k) => norm(q.options?.[k] ?? ''));
    if (vals.some((v) => !v) || new Set(vals).size !== 4) {
      errors.push(`${q.id}: invalid or duplicate MCQ options`);
    }
    if (q.reviewStatus === 'approved') {
      mcqDist[q.correctAnswer as McqOptionKey] += 1;
    }
  } else {
    const vals = (['a', 'b', 'c', 'd'] as StatementKey[]).map((k) => norm(q.statements?.[k] ?? ''));
    if (vals.some((v) => !v) || new Set(vals).size !== 4) {
      errors.push(`${q.id}: invalid or duplicate T/F statements`);
    }
    if (q.reviewStatus === 'approved') {
      const ans = q.correctAnswer as TfAnswer;
      for (const k of ['a', 'b', 'c', 'd'] as StatementKey[]) {
        if (ans[k]) tfTrue += 1;
        else tfFalse += 1;
      }
    }
  }

  if (q.reviewStatus === 'approved') {
    const fp =
      q.questionType === 'mcq'
        ? norm(q.questionText)
        : norm(`${q.passage ?? ''} ${Object.values(q.statements ?? {}).join(' ')}`);
    if (textSet.has(fp)) errors.push(`${q.id}: duplicate approved content`);
    textSet.add(fp);
  }
}

const approved = allQuestions.filter((q) => q.reviewStatus === 'approved');
const needsRev = allQuestions.filter((q) => q.reviewStatus === 'needs_review');
const approvedMcq = approved.filter((q) => q.questionType === 'mcq');
const approvedTf = approved.filter((q) => q.questionType === 'true_false');

const byLessonOrder: Array<{ id: GeographyLessonId; name: string }> = [
  { id: 'dia-lao-dong', name: 'Lao động và việc làm' },
  { id: 'dia-do-thi-hoa', name: 'Đô thị hóa' },
  { id: 'dia-co-cau-kinh-te', name: 'Chuyển dịch cơ cấu kinh tế' },
  { id: 'dia-nong-nghiep', name: 'Phát triển nông nghiệp & Trang trại' },
  { id: 'dia-lam-thuy-san', name: 'Phát triển lâm nghiệp và thủy sản' },
  { id: 'dia-cong-nghiep', name: 'Cơ cấu & một số ngành công nghiệp' },
];

const rows: string[] = [];
for (const l of byLessonOrder) {
  const list = approved.filter((q) => q.lesson === l.id);
  const mcq = list.filter((q) => q.questionType === 'mcq').length;
  const tf = list.filter((q) => q.questionType === 'true_false').length;
  const dc = list.filter((q) => q.source === 'de_cuong').length;
  const bs = list.filter((q) => q.source === 'bo_sung').length;
  const rv = needsRev.filter((q) => q.lesson === l.id).length;
  rows.push(`| ${l.name} (\`${l.id}\`) | ${mcq} | ${tf} | **${list.length}** | ${dc} | ${bs} | ${rv} |`);
}

if (errors.length > 0) {
  console.error('GEOGRAPHY BANK ERRORS:\n' + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}

const outPath = path.resolve(process.cwd(), 'data', 'seed-geography-questions.json');
fs.writeFileSync(outPath, `${JSON.stringify(allQuestions, null, 2)}\n`, 'utf8');

const totalDc = approved.filter((q) => q.source === 'de_cuong').length;
const totalBs = approved.filter((q) => q.source === 'bo_sung').length;
const diffCount = {
  nhan_biet: approved.filter((q) => q.difficulty === 'nhan_biet').length,
  thong_hieu: approved.filter((q) => q.difficulty === 'thong_hieu').length,
  van_dung: approved.filter((q) => q.difficulty === 'van_dung').length,
};

const report = `# Báo cáo kiểm định ngân hàng câu hỏi Địa lí 12

- **Tài liệu nguồn thực tế:** \`ĐỀ CƯƠNG ÔN TẬP_ĐỊA 12.docx\` (Trường THPT Thái Phiên — gồm 32 câu TN ABCD, 6 câu Đúng/Sai, 8 câu trả lời ngắn có số liệu Cục/Tổng cục Thống kê 2011–2025, 5 câu Tự luận kèm đáp án chính thức của trường).
- **Ghi chú minh bạch về bộ SGK:** File đề cương Địa lí 12 không in tên bộ sách (KNTT/CTST/Cánh diều); mạch chuyên đề (tách riêng Trang trại/Tổ chức lãnh thổ nông nghiệp, Chuyển dịch cơ cấu công nghiệp, Năng lượng tái tạo, Điện tử – máy vi tính) tương đồng với SGK Kết nối tri thức cùng trường THPT Thái Phiên dùng cho môn Lịch sử 12. Tuy nhiên do không có file PDF SGK Địa lí 12 gốc trong workspace, các bài được đặt tên theo đúng **chủ đề chuẩn Chương trình GDPT 2018** và toàn bộ số liệu đều lấy nguyên nguồn từ đề cương của trường (không tự bịa số liệu).
- **Tổng số câu chính thức (\`approved\`):** **${approved.length} câu** (${approvedMcq.length} Trắc nghiệm ABCD + ${approvedTf.length} Đúng/Sai = ${approvedTf.length * 4} ý độc lập).
- **Hàng đợi kiểm duyệt (\`needs_review\`):** **${needsRev.length} câu** (3 câu Đúng/Sai bản gốc trong đề cương có 1 ý dễ gây hai cách hiểu — đã tách riêng cho giáo viên chốt đáp án và chuẩn hóa phiên bản rõ nghĩa đưa vào ngân hàng chính thức).
- **Nguồn câu hỏi (\`approved\`):** **${totalDc}** câu từ đề cương THPT Thái Phiên (gồm TN, Đ/S, 8 câu tính toán Phần III chuyển sang ABCD và câu chuyển hóa từ đáp án Tự luận chính thức) · **${totalBs}** câu bổ sung chuẩn chương trình GDPT 2018.
- **Mức độ nhận thức:** Nhận biết: **${diffCount.nhan_biet}** · Thông hiểu: **${diffCount.thong_hieu}** · Vận dụng: **${diffCount.van_dung}**.
- **Phân bố đáp án ABCD (${approvedMcq.length} câu):** A = **${mcqDist.A}**, B = **${mcqDist.B}**, C = **${mcqDist.C}**, D = **${mcqDist.D}**.
- **Phân bố nhận định Đúng/Sai (${tfTrue + tfFalse} ý):** Đúng = **${tfTrue}**, Sai = **${tfFalse}**.

## Phân bổ theo 6 chủ đề trọng tâm HK I (xác định từ đề cương)

| Chủ đề trọng tâm HK I | TN ABCD | Đúng / Sai | Tổng duyệt | Từ đề cương | Bổ sung | Cần kiểm tra |
|---|---:|---:|---:|---:|---:|---:|
${rows.join('\n')}
| **TỔNG CỘNG** | **${approvedMcq.length}** | **${approvedTf.length}** | **${approved.length}** | **${totalDc}** | **${totalBs}** | **${needsRev.length}** |
`;

const reportPath = path.resolve(process.cwd(), 'data', 'geography-review-report.md');
fs.writeFileSync(reportPath, report, 'utf8');

console.log(`Geography Approved: ${approved.length} (MCQ: ${approvedMcq.length}, TF: ${approvedTf.length})`);
console.log(`Sources: de_cuong=${totalDc}, bo_sung=${totalBs}`);
console.log(`Difficulty: NB=${diffCount.nhan_biet}, TH=${diffCount.thong_hieu}, VD=${diffCount.van_dung}`);
console.log(`MCQ balance: A=${mcqDist.A}, B=${mcqDist.B}, C=${mcqDist.C}, D=${mcqDist.D}`);
console.log(`TF balance: True=${tfTrue}, False=${tfFalse}`);
console.log(`Needs review: ${needsRev.length}`);
console.log(`Saved to ${outPath} & ${reportPath}`);
