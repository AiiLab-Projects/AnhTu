export const lessonGrades = [1, 2, 3, 4, 5] as const;
export type LessonGrade = (typeof lessonGrades)[number];

export type Lesson = {
  slug: string;
  number: number;
  title: string;
  summary: string;
  icon: string;
  tone: "blue" | "purple" | "pink" | "orange" | "green" | "yellow";
  category: string;
  /** Lớp 1–5 mà bài dành cho. Bỏ trống thì bài chỉ hiện ở tab "Tất cả" của trang Bài học. */
  grade?: LessonGrade;
  intro: string;
  points: { title: string; body: string; example: string }[];
  check: { question: string; options: string[]; answer: number; explanation: string };
  /** Thẻ chữ tập viết theo nét (SVG, có hoạt ảnh). Nét vẽ của từng chữ nằm ở `letter-strokes.ts`. */
  letterCard?: {
    letters: { upper: string; lower: string; say: string }[];
    tip: string;
    toneMarks?: { mark: "huyen" | "sac"; name: string; example: string; tip: string }[];
  };
  /** Thẻ tranh từ vựng; chữ trong `focus` được tô màu nổi bật. */
  pictureWords?: { title: string; focus: string[]; note: string; words: { word: string; emoji: string }[] };
  /** Truyện tranh ngắn, mỗi khung có một câu; `retell` là câu hỏi gợi ý để em kể lại. */
  story?: { title: string; note: string; frames: { scene: string; text: string; image?: string; alt?: string }[]; retell: string[] };
  /** Trò chơi nhỏ: bấm vào tranh đúng với yêu cầu. */
  game?: { prompt: string; options: { word: string; emoji: string }[]; answer: number; explanation: string };
  /** Truyện tranh bổ sung, hiện sau `story`. */
  moreStories?: NonNullable<Lesson["story"]>[];
  /** Trò chơi "Tìm trứng": chọn mọi tiếng có chứa chữ cần tìm (`has` = tiếng đó có chữ ấy). */
  findLetter?: { title: string; note: string; letter: string; goal: string; image?: string; imageAlt?: string; words: { word: string; has: boolean }[] };
  /** Hướng dẫn viết vào vở: ảnh nét chữ, vở mẫu và các bước. */
  writing?: { title: string; note: string; images: { src: string; alt: string; caption: string }[]; steps: string[] };
};

// Lộ trình bổ trợ theo các kĩ năng đọc, viết, nói, nghe của môn Tiếng Việt tiểu học.
// Thứ tự bài học do Cô Tú biên soạn; không thay thế thứ tự của một bộ sách giáo khoa.
// `grade` là phân lớp ĐỀ XUẤT theo mức độ của Chương trình GDPT 2018 môn Tiếng Việt (chữ cái, vần,
// dấu thanh → lớp 1; chính tả, từ vựng, câu → lớp 2; đọc hiểu, câu hỏi → lớp 3; từ loại → lớp 4;
// miêu tả người → lớp 5). Cô Tú điều chỉnh lại cho phù hợp lớp mình dạy.
export const lessons: Lesson[] = [
  // Năm bài đầu lớp 1 (#29): học vần theo thứ tự a → b, dấu huyền → c, dấu sắc → e, ê → ôn tập và kể chuyện.
  // Nội dung do Cô Tú soạn lại, không chép văn bản hay tranh của sách giáo khoa; tiếng ở bài sau chỉ dùng chữ, dấu đã học đến bài đó.
  // Như các bài khác, đây là tài liệu bổ trợ theo GDPT 2018, không phải thứ tự của một bộ sách giáo khoa.
  {
    slug: "bai-1-a-a", number: 1, title: "A a",
    summary: "Làm quen chữ a, nghe âm a và tập viết theo từng nét.",
    icon: "🅰️", tone: "blue", category: "Học vần lớp 1", grade: 1,
    intro: "Hôm nay em làm quen với chữ a. Chữ A in hoa và chữ a viết thường cùng ghi âm a. Em nhìn, nghe rồi viết theo nét nhé!",
    letterCard: { letters: [{ upper: "A", lower: "a", say: "a" }], tip: "Bắt đầu từ nét số 1, đi theo màu rồi sang nét số 2." },
    pictureWords: {
      title: "Tìm chữ a trong tiếng", focus: ["a"],
      note: "Cô đọc mẫu cả tiếng. Em chỉ cần nhận ra chữ a màu nổi bật.",
      words: [{ word: "ba", emoji: "👨" }, { word: "ca", emoji: "🥛" }, { word: "na", emoji: "🍈" }],
    },
    story: {
      title: "Chữ a quanh em",
      note: "Em nhìn tranh, nghe cô đọc rồi tìm tiếng a trong từng câu.",
      frames: [
        { scene: "🎤", image: "/img/bai-1/ca-hat.webp", alt: "Nam và Hà đứng trên sân khấu ca hát", text: "Nam và Hà ca hát: a, a, a." },
        { scene: "🪁", image: "/img/bai-1/dieu-bay.webp", alt: "Các bạn nhỏ thả diều trên bãi cỏ", text: "A, diều của Nam bay lên rồi kìa!" },
        { scene: "🛝", image: "/img/bai-1/thich-qua.webp", alt: "Hai bạn nhỏ trượt cầu trượt nước", text: "A, thích quá!" },
        { scene: "🛵", image: "/img/bai-1/chao-bo.webp", alt: "Bạn nhỏ chào bố trước cổng trường", text: "Con chào bố ạ!" },
        { scene: "👩‍🏫", image: "/img/bai-1/chao-co.webp", alt: "Bạn nhỏ chào cô giáo ở cửa lớp", text: "Em chào cô ạ!" },
      ],
      retell: ["Nam và Hà đang làm gì?", "Khi thấy diều bay, bạn nhỏ nói gì?", "Em chào bố, chào cô thế nào?"],
    },
    points: [
      { title: "Nhìn chữ a", body: "Chữ A in hoa có hai nét xiên và một nét ngang. Chữ a viết thường có vòng tròn và một nét sổ ngắn.", example: "A · a" },
      { title: "Nghe âm a", body: "Em mở miệng rộng và đọc: a. Chữ a ghi âm a.", example: "a · a · a" },
      { title: "Tìm a trong tiếng", body: "Nghe cô đọc rồi chỉ vào chữ a nằm cuối mỗi tiếng.", example: "ba · ca · na" },
      { title: "Viết chữ a", body: "Viết nét cong kín trước, rồi kéo nét móc ngược bên phải. Chữ a cao 2 ô li.", example: "a · a · a" },
      { title: "Nói lời chào", body: "Gặp người thân, thầy cô, em chào thật lễ phép, cuối câu có tiếng ạ.", example: "Con chào bố ạ!" },
    ],
    findLetter: {
      title: "Tìm trứng cho ngỗng",
      note: "Ngỗng chỉ nhận trứng ghi tiếng có chứa chữ a. Em bấm chọn các trứng đó rồi bấm Kiểm tra nhé.",
      letter: "a", goal: "các tiếng có chữ a", image: "/img/bai-1/tim-tieng-a.webp", imageAlt: "Chữ a ở giữa, quanh có gà, cá, cà, nhà, lá, thỏ",
      words: [
        { word: "a", has: true }, { word: "thỏ", has: false }, { word: "cà", has: true }, { word: "bà", has: true },
        { word: "na", has: true }, { word: "bi", has: false }, { word: "vịt", has: false }, { word: "có", has: false }, { word: "hát", has: true },
      ],
    },
    writing: {
      title: "Tập viết chữ a vào vở",
      note: "Em xem nét chữ, rồi viết vào vở ô li theo hàng mẫu.",
      images: [
        { src: "/img/bai-1/net-viet-a.webp", alt: "Chữ a viết thường với nét 1 là nét cong kín, nét 2 là nét móc ngược", caption: "Nét 1: cong kín. Nét 2: móc ngược." },
        { src: "/img/bai-1/vo-tap-viet.webp", alt: "Vở ô li có các hàng chữ a, ca và c để viết theo", caption: "Hàng mẫu trong vở: a, ca, c." },
      ],
      steps: ["Nét 1: viết nét cong kín, cao 2 ô li, rộng khoảng 1,5 ô li.", "Nét 2: từ điểm đầu nét cong, kéo thẳng xuống rồi hất nhẹ nét móc ngược.", "Viết đủ một hàng chữ a, rồi viết tiếng ca."],
    },
    game: { prompt: "Bấm vào tranh quả na.", options: [{ word: "ba", emoji: "👨" }, { word: "na", emoji: "🍈" }, { word: "ca", emoji: "🥛" }], answer: 1, explanation: "Đúng rồi, đây là na." },
    check: { question: "Chữ a viết thường là chữ nào?", options: ["A", "a", "ba"], answer: 1, explanation: "Chữ a viết thường tròn và có nét sổ ngắn bên phải." },
  },
  {
    slug: "bai-2-b-dau-huyen", number: 2, title: "B b, dấu huyền",
    summary: "Học chữ b và dấu huyền, ghép thành ba, bà.",
    icon: "🅱️", tone: "purple", category: "Học vần lớp 1", grade: 1,
    intro: "Em học thêm chữ b và dấu huyền. Đặt chữ b trước chữ a em được tiếng ba. Thêm dấu huyền trên chữ a em được tiếng bà.",
    letterCard: {
      letters: [{ upper: "B", lower: "b", say: "bờ" }],
      tip: "Chữ b có nét sổ cao rồi mới đến vòng tròn bên phải.",
      toneMarks: [{ mark: "huyen", name: "Dấu huyền", example: "bà", tip: "Nét nghiêng xuống, đặt trên chữ a. Đọc hạ giọng xuống." }],
    },
    pictureWords: {
      title: "Ghép b với a", focus: ["b", "à"],
      note: "Chữ b và chữ a có dấu huyền được tô màu nổi bật.",
      words: [{ word: "ba", emoji: "👨" }, { word: "bà", emoji: "👵" }, { word: "ba ba", emoji: "🐢" }],
    },
    points: [
      { title: "Chữ b", body: "Chữ b có một nét sổ cao và một vòng tròn bên phải. Chữ b đọc là bờ.", example: "b · ba · ba ba" },
      { title: "Dấu huyền", body: "Dấu huyền là nét nghiêng xuống, đặt phía trên chữ a. Đọc tiếng có dấu huyền thì hạ giọng.", example: "a · à · bà" },
      { title: "Ghép tiếng", body: "Chữ b ghép với chữ a được tiếng ba. Thêm dấu huyền được tiếng bà.", example: "b + a = ba · ba + dấu huyền = bà" },
      { title: "Nói về gia đình", body: "Nhìn tranh, em kể trong nhà có những ai. Em dùng các tiếng ba, bà để giới thiệu người thân.", example: "ba · bà" },
    ],
    story: {
      title: "Bà và bé",
      note: "Em nhìn tranh, nghe cô đọc rồi tìm tiếng có dấu huyền trong từng câu.",
      frames: [
        { scene: "🎎", image: "/img/bai-2/ba-cho-be.webp", alt: "Bà đưa búp bê cho bé ở bàn", text: "Bà cho bé búp bê." },
        { scene: "👵", image: "/img/bai-2/a-ba.webp", alt: "Bé chạy ra đón bà đi chợ về", text: "A, bà!" },
        { scene: "🏠", image: "/img/bai-2/gia-dinh.webp", alt: "Cả nhà quây quần trong phòng khách", text: "Cả nhà vui vẻ bên ba, bà." },
      ],
      retell: ["Bà cho bé món đồ chơi gì?", "Thấy bà về, bé nói gì?", "Trong nhà em có những ai?"],
    },
    findLetter: {
      title: "Tìm tiếng có dấu huyền",
      note: "Ngỗng chỉ nhận trứng ghi tiếng có dấu huyền. Em bấm chọn các trứng đó rồi bấm Kiểm tra nhé.",
      letter: "huyền", goal: "các tiếng có dấu huyền",
      words: [{ word: "bà", has: true }, { word: "bi", has: false }, { word: "bè", has: true }, { word: "bờ", has: true }, { word: "bự", has: false }],
    },
    writing: {
      title: "Tập viết chữ b vào vở",
      note: "Em xem hàng chữ mẫu rồi viết chữ b và tiếng bà vào vở ô li.",
      images: [{ src: "/img/bai-2/vo-tap-viet-b.webp", alt: "Vở ô li có các hàng chữ b và tiếng bà để viết theo", caption: "Hàng mẫu trong vở: b, bà." }],
      steps: ["Viết nét khuyết cao, rồi nối sang nét cong tròn bên phải.", "Viết đủ một hàng chữ b trong vở.", "Viết tiếng bà: chữ b, chữ a, rồi đặt dấu huyền nghiêng xuống phía trên chữ a."],
    },
    game: { prompt: "Bấm vào tranh có dấu huyền.", options: [{ word: "ba", emoji: "👨" }, { word: "bà", emoji: "👵" }, { word: "ba ba", emoji: "🐢" }], answer: 1, explanation: "Đúng rồi, bà có dấu huyền trên chữ a." },
    check: { question: "Tiếng nào có dấu huyền?", options: ["ba", "bà", "ba ba"], answer: 1, explanation: "Tiếng bà có dấu huyền trên chữ a." },
  },
  {
    slug: "bai-3-c-dau-sac", number: 3, title: "C c, dấu sắc",
    summary: "Học chữ c và dấu sắc, đọc ca, cà, cá.",
    icon: "🐟", tone: "pink", category: "Học vần lớp 1", grade: 1,
    intro: "Em học thêm chữ c và dấu sắc. Chữ c ghép với chữ a được tiếng ca. Thêm dấu sắc được tiếng cá. Em so sánh ca, cà, cá nhé!",
    letterCard: {
      letters: [{ upper: "C", lower: "c", say: "cờ" }],
      tip: "Chữ c là một nét cong mở sang bên phải, giống vầng trăng khuyết.",
      toneMarks: [{ mark: "sac", name: "Dấu sắc", example: "cá", tip: "Nét nghiêng lên, đặt trên chữ a. Đọc lên giọng." }],
    },
    pictureWords: {
      title: "Ca, cà, cá", focus: ["c", "à", "á"],
      note: "Cùng một chữ c, đổi dấu thanh là đổi cả tiếng.",
      words: [{ word: "ca", emoji: "🥛" }, { word: "cà", emoji: "🍆" }, { word: "cá", emoji: "🐟" }],
    },
    points: [
      { title: "Chữ c", body: "Chữ c là một nét cong mở sang bên phải. Chữ c đọc là cờ.", example: "c · ca · cà" },
      { title: "Dấu sắc", body: "Dấu sắc là nét nghiêng lên, đặt phía trên chữ a. Đọc tiếng có dấu sắc thì lên giọng.", example: "a · á · cá" },
      { title: "Ghép tiếng", body: "Chữ c ghép với chữ a được tiếng ca. Thêm dấu huyền được cà, thêm dấu sắc được cá.", example: "ca · cà · cá" },
    ],
    game: { prompt: "Bấm vào tranh có dấu sắc.", options: [{ word: "ca", emoji: "🥛" }, { word: "cà", emoji: "🍆" }, { word: "cá", emoji: "🐟" }], answer: 2, explanation: "Đúng rồi, cá có dấu sắc trên chữ a." },
    check: { question: "Tiếng nào có dấu sắc?", options: ["ca", "cà", "cá"], answer: 2, explanation: "Tiếng cá có dấu sắc trên chữ a." },
  },
  {
    slug: "bai-4-e-ee", number: 4, title: "E e, Ê ê",
    summary: "Phân biệt e và ê, đọc bé, bè, bê, bế.",
    icon: "🐄", tone: "orange", category: "Học vần lớp 1", grade: 1,
    intro: "Chữ ê giống chữ e nhưng có thêm dấu mũ ở trên đầu. Em nhìn dấu mũ, nghe cô đọc rồi tập viết cả hai chữ nhé!",
    letterCard: {
      letters: [{ upper: "E", lower: "e", say: "e" }, { upper: "Ê", lower: "ê", say: "ê" }],
      tip: "Chữ e có nét ngang ở giữa. Thêm dấu mũ nhỏ ở trên là thành chữ ê.",
    },
    pictureWords: {
      title: "Bé, bè, bê, bế", focus: ["e", "é", "è", "ê", "ế"],
      note: "Các chữ e và ê được tô màu nổi bật. Em nhìn xem có mũ hay không có mũ nhé.",
      words: [{ word: "bé", emoji: "👶" }, { word: "bè", emoji: "🛶" }, { word: "bê", emoji: "🐄" }, { word: "bế", emoji: "👵👶" }],
    },
    points: [
      { title: "Chữ e", body: "Chữ e có một nét ngang ở giữa. Khi đọc, miệng mở vừa.", example: "e · bé · bè" },
      { title: "Chữ ê", body: "Chữ ê giống chữ e nhưng có dấu mũ. Khi đọc, miệng khép hơn.", example: "ê · bê · bế" },
      { title: "So sánh e và ê", body: "Nhìn dấu mũ trước khi đọc: không mũ là e, có mũ là ê.", example: "bé · bế · bê" },
      { title: "Ghép b với e, ê", body: "Chữ b ghép với e được tiếng be, thêm dấu sắc được bé. Chữ b ghép với ê được tiếng bê, thêm dấu sắc được bế.", example: "be · bé · bê · bế" },
    ],
    story: {
      title: "Bà bế bé",
      note: "Em nhìn tranh, nghe cô đọc rồi tìm chữ e, ê trong từng câu.",
      frames: [
        { scene: "🛶", image: "/img/bai-4/be-ke-me.webp", alt: "Chiếc bè, em bé ngồi chơi và người mẹ bế em bé", text: "Bé kể mẹ nghe về bạn bè." },
        { scene: "👵", image: "/img/bai-4/ba-be-be.webp", alt: "Bà ngồi ghế bế em bé", text: "Bà bế bé." },
      ],
      retell: ["Bà đang làm gì?", "Em bé nằm trong tay ai?", "Em thấy những tiếng nào có chữ ê?"],
    },
    findLetter: {
      title: "Tìm trứng cho ngỗng",
      note: "Ngỗng chỉ nhận trứng ghi tiếng có chữ e, không có dấu mũ. Em bấm chọn các trứng đó rồi bấm Kiểm tra nhé.",
      letter: "e", goal: "các tiếng có chữ e",
      words: [{ word: "bé", has: true }, { word: "bà", has: false }, { word: "bế", has: false }, { word: "bè", has: true }, { word: "bê", has: false }],
    },
    writing: {
      title: "Tập viết chữ e, ê vào vở",
      note: "Em xem hàng chữ mẫu rồi viết chữ e, chữ ê và tiếng bè vào vở ô li.",
      images: [{ src: "/img/bai-4/vo-tap-viet-e.webp", alt: "Vở ô li có các hàng chữ e, ê và tiếng bè để viết theo", caption: "Hàng mẫu trong vở: e, ê, bè." }],
      steps: ["Viết đủ một hàng chữ e.", "Viết đủ một hàng chữ ê: giống chữ e, thêm dấu mũ nhỏ ở trên đầu.", "Viết tiếng bè: chữ b, chữ e, rồi dấu huyền ở trên chữ e."],
    },
    game: { prompt: "Bấm vào tranh có chữ ê.", options: [{ word: "bé", emoji: "👶" }, { word: "bè", emoji: "🛶" }, { word: "bê", emoji: "🐄" }], answer: 2, explanation: "Đúng rồi, bê có chữ ê với dấu mũ." },
    check: { question: "Tiếng nào có chữ ê?", options: ["bế", "bé", "bè"], answer: 0, explanation: "Tiếng bế có chữ ê với dấu mũ." },
  },
  {
    slug: "bai-5-on-tap-ke-chuyen", number: 5, title: "Ôn tập và kể chuyện",
    summary: "Ôn a, b, c, e, ê, dấu huyền, dấu sắc và đọc truyện tranh ngắn.",
    icon: "📖", tone: "green", category: "Học vần lớp 1", grade: 1,
    intro: "Em đã học chữ a, b, c, e, ê, dấu huyền và dấu sắc. Hôm nay em ôn lại, rồi đọc một truyện tranh ngắn và kể lại bằng lời của em.",
    letterCard: {
      letters: [
        { upper: "A", lower: "a", say: "a" }, { upper: "B", lower: "b", say: "bờ" }, { upper: "C", lower: "c", say: "cờ" },
        { upper: "E", lower: "e", say: "e" }, { upper: "Ê", lower: "ê", say: "ê" },
      ],
      tip: "Bấm Viết lại để xem cả năm chữ được viết từng nét.",
      toneMarks: [
        { mark: "huyen", name: "Dấu huyền", example: "bà", tip: "Nét nghiêng xuống." },
        { mark: "sac", name: "Dấu sắc", example: "cá", tip: "Nét nghiêng lên." },
      ],
    },
    story: {
      title: "Cả nhà bé", note: "Bê trong truyện nghĩa là bưng, mang bằng hai tay.",
      frames: [
        { scene: "👶🍆", text: "Bé bê cà." },
        { scene: "👨🐟", text: "Ba bê cá." },
        { scene: "👵👶", text: "Bà bế bé." },
        { scene: "🎶👨👵👶", text: "Ba, bà, bé ca." },
      ],
      retell: ["Ai bê cà?", "Ba bê gì?", "Ai bế bé?", "Cả nhà làm gì ở khung cuối?"],
    },
    points: [
      { title: "Ôn chữ cái", body: "Em đọc lại năm chữ a, b, c, e, ê và chỉ ra chữ nào có dấu mũ.", example: "a · b · c · e · ê" },
      { title: "Ôn dấu thanh", body: "Dấu huyền hạ giọng, dấu sắc lên giọng. Em nghe cô đọc rồi đọc theo.", example: "ba · bà · ca · cá" },
      { title: "Đọc câu ngắn", body: "Đọc từng tiếng, rồi đọc liền cả câu. Dừng lại một chút ở dấu chấm.", example: "Bà bế bé." },
      { title: "Bảng ghép tiếng", body: "Chữ b, chữ c ghép với a, e, ê tạo thành các tiếng em đã học. Em ghép rồi đọc to.", example: "ba · be · ca" },
    ],
    moreStories: [{
      title: "Búp bê và dế mèn",
      note: "Em xem ba bức tranh theo thứ tự (1), (2), (3) rồi kể lại câu chuyện.",
      frames: [
        { scene: "🧹", image: "/img/bai-5/bup-be-quet-nha.webp", alt: "Búp bê quét nhà", text: "Búp bê quét nhà, rửa bát, nấu cơm." },
        { scene: "🦗", image: "/img/bai-5/de-men-hat.webp", alt: "Dế mèn ngồi trên cành cây hát bên cửa sổ", text: "Dế mèn hát tặng búp bê." },
        { scene: "😊", image: "/img/bai-5/bup-be-het-met.webp", alt: "Búp bê mỉm cười nghe dế mèn hát", text: "Búp bê hết mệt khi nghe dế mèn hát." },
      ],
      retell: ["Búp bê làm những việc gì?", "Vì sao dế mèn hát tặng búp bê?", "Búp bê thấy thế nào khi nghe dế mèn hát?", "Qua câu chuyện, em học được điều gì?"],
    }],
    findLetter: {
      title: "Tìm trứng cho ngỗng",
      note: "Ngỗng chỉ nhận trứng ghi tiếng có chữ ê. Em bấm chọn các trứng đó rồi bấm Kiểm tra nhé.",
      letter: "ê", goal: "các tiếng có chữ ê",
      words: [{ word: "bế", has: true }, { word: "bé", has: false }, { word: "bè", has: false }, { word: "bê", has: true }, { word: "ca", has: false }, { word: "cá", has: false }],
    },
    writing: {
      title: "Tập viết vào vở",
      note: "Em xem các dòng mẫu rồi viết vào vở ô li.",
      images: [{ src: "/img/bai-5/vo-tap-viet-be.webp", alt: "Vở ô li có các dòng bế bé, bè cá, Ba bế bé để viết theo", caption: "Dòng mẫu trong vở: bế bé, bè cá, Ba bế bé." }],
      steps: ["Viết hai tiếng: bế bé.", "Viết hai tiếng: bè cá.", "Viết cả câu: Ba bế bé. Nhớ viết hoa chữ cái đầu câu và chấm cuối câu."],
    },
    game: { prompt: "Trong truyện, ai bế bé? Bấm vào tranh đó.", options: [{ word: "Ba", emoji: "👨" }, { word: "Bà", emoji: "👵" }, { word: "Bé", emoji: "👶" }], answer: 1, explanation: "Đúng rồi, bà bế bé." },
    check: { question: "Tiếng nào có chữ ê và dấu sắc?", options: ["bế", "bé", "bè"], answer: 0, explanation: "Tiếng bế có chữ ê và dấu sắc." },
  },
  // Bốn bài học vần tiếp theo (#31): t, tr → th, ia → ua, ưa → ôn tập và kể chuyện. Cũng do Cô Tú soạn lại như năm bài trên.
  {
    slug: "bai-6-t-tr", number: 6, title: "T t, Tr tr",
    summary: "Học chữ t và chữ tr, đọc tô, tổ, tre, trà.",
    icon: "🎋", tone: "yellow", category: "Học vần lớp 1", grade: 1,
    intro: "Em học chữ t và chữ tr. Chữ t đọc là tờ, có trong tiếng tô, tổ. Chữ t đứng liền chữ r thành tr, đọc là trờ, có trong tiếng tre, trà. Em nhìn, nghe rồi viết theo nét nhé!",
    letterCard: {
      letters: [{ upper: "T", lower: "t", say: "tờ" }, { upper: "Tr", lower: "tr", say: "trờ" }],
      tip: "Chữ t có nét sổ và nét ngang ngắn. Chữ tr viết chữ t trước rồi viết tiếp chữ r.",
    },
    pictureWords: {
      title: "Tô, tổ, tre, trà", focus: ["t", "r"],
      note: "Chữ t và chữ r được tô màu nổi bật. Em nghe xem tiếng nào đọc tờ, tiếng nào đọc trờ nhé.",
      words: [{ word: "tô", emoji: "🥣" }, { word: "tổ", emoji: "🪺" }, { word: "tre", emoji: "🎋" }, { word: "trà", emoji: "🍵" }],
    },
    points: [
      { title: "Chữ t", body: "Chữ t có một nét sổ và một nét ngang ngắn. Chữ t đọc là tờ.", example: "t · tô · tổ · ti vi" },
      { title: "Chữ tr", body: "Chữ tr gồm chữ t và chữ r đứng liền nhau. Khi đọc, em uốn lưỡi lên: trờ.", example: "tr · tre · trà · cá trê" },
      { title: "Phân biệt t và tr", body: "Nhìn xem sau chữ t có chữ r hay không. Có chữ r thì đọc là trờ.", example: "ta · tra · tê · trê" },
    ],
    game: { prompt: "Bấm vào tranh có chữ tr.", options: [{ word: "tô", emoji: "🥣" }, { word: "tre", emoji: "🎋" }, { word: "tổ", emoji: "🪺" }], answer: 1, explanation: "Đúng rồi, tre có chữ tr." },
    check: { question: "Tiếng nào bắt đầu bằng chữ tr?", options: ["tô", "trà", "ti"], answer: 1, explanation: "Tiếng trà bắt đầu bằng chữ tr." },
  },
  {
    slug: "bai-7-th-ia", number: 7, title: "Th th, ia",
    summary: "Học chữ th và vần ia, đọc thỏ, thư, mía, tía tô.",
    icon: "🐰", tone: "blue", category: "Học vần lớp 1", grade: 1,
    intro: "Em học chữ th và vần ia. Chữ th gồm chữ t và chữ h, đọc là thờ, có trong tiếng thỏ. Vần ia có chữ i đứng trước, chữ a đứng sau, có trong tiếng mía. Em cùng học nhé!",
    letterCard: {
      letters: [{ upper: "Th", lower: "th", say: "thờ" }, { upper: "Ia", lower: "ia", say: "ia" }],
      tip: "Chữ th viết chữ t rồi viết tiếp chữ h. Vần ia viết chữ i rồi đến chữ a.",
    },
    pictureWords: {
      title: "Thỏ, thư, mía, tía tô", focus: ["t", "h", "i", "í", "a"],
      note: "Chữ th và vần ia được tô màu nổi bật. Em đọc chậm từng tiếng nhé.",
      words: [{ word: "thỏ", emoji: "🐰" }, { word: "thư", emoji: "✉️" }, { word: "mía", emoji: "🎋" }, { word: "tía tô", emoji: "🌿" }],
    },
    points: [
      { title: "Chữ th", body: "Chữ th gồm chữ t và chữ h đứng liền nhau. Chữ th đọc là thờ.", example: "th · thỏ · thư · thả" },
      { title: "Vần ia", body: "Vần ia có chữ i đứng trước, chữ a đứng sau. Em đọc i trước rồi lướt nhẹ sang a.", example: "ia · mía · tía · chia" },
      { title: "Ghép tiếng", body: "Ghép chữ đầu với vần ia, rồi thêm dấu thanh để được tiếng mới.", example: "m + ia = mia · mia + dấu sắc = mía" },
    ],
    game: { prompt: "Bấm vào tranh con thỏ.", options: [{ word: "thư", emoji: "✉️" }, { word: "thỏ", emoji: "🐰" }, { word: "mía", emoji: "🎋" }], answer: 1, explanation: "Đúng rồi, đây là con thỏ." },
    check: { question: "Tiếng nào có vần ia?", options: ["thỏ", "mía", "tre"], answer: 1, explanation: "Tiếng mía có vần ia và dấu sắc." },
  },
  {
    slug: "bai-8-ua-ua", number: 8, title: "ua, ưa",
    summary: "Học hai vần ua và ưa, đọc cua, rùa, dưa, mưa.",
    icon: "🦀", tone: "purple", category: "Học vần lớp 1", grade: 1,
    intro: "Em học hai vần ua và ưa. Vần ua có trong tiếng cua, rùa. Vần ưa có trong tiếng dưa, mưa. Em nhìn kĩ chữ ư có dấu móc nhé!",
    letterCard: {
      letters: [{ upper: "Ua", lower: "ua", say: "ua" }, { upper: "Ưa", lower: "ưa", say: "ưa" }],
      tip: "Hai vần đều kết thúc bằng chữ a. Vần ưa có thêm dấu móc nhỏ ở chữ ư.",
    },
    pictureWords: {
      title: "Cua, rùa, dưa, mưa", focus: ["u", "ù", "ư", "a"],
      note: "Vần ua và vần ưa được tô màu nổi bật. Em tìm xem chữ nào có dấu móc nhé.",
      words: [{ word: "cua", emoji: "🦀" }, { word: "rùa", emoji: "🐢" }, { word: "dưa", emoji: "🍉" }, { word: "mưa", emoji: "🌧️" }],
    },
    points: [
      { title: "Vần ua", body: "Vần ua có chữ u đứng trước, chữ a đứng sau. Em đọc u rồi lướt nhẹ sang a.", example: "ua · cua · rùa · mua" },
      { title: "Vần ưa", body: "Vần ưa có chữ ư đứng trước, chữ a đứng sau. Chữ ư có dấu móc.", example: "ưa · dưa · mưa · cửa" },
      { title: "So sánh ua và ưa", body: "Nhìn chữ đầu vần: không có dấu móc là ua, có dấu móc là ưa.", example: "cua · cửa · mua · mưa" },
    ],
    game: { prompt: "Bấm vào tranh có vần ưa.", options: [{ word: "cua", emoji: "🦀" }, { word: "dưa", emoji: "🍉" }, { word: "rùa", emoji: "🐢" }], answer: 1, explanation: "Đúng rồi, dưa có vần ưa." },
    check: { question: "Tiếng nào có vần ua?", options: ["mưa", "rùa", "dưa"], answer: 1, explanation: "Tiếng rùa có vần ua và dấu huyền." },
  },
  {
    slug: "bai-9-on-tap-ke-chuyen", number: 9, title: "Ôn tập và kể chuyện",
    summary: "Ôn t, tr, th, các vần ia, ua, ưa và đọc truyện tranh Thỏ và rùa.",
    icon: "📚", tone: "green", category: "Học vần lớp 1", grade: 1,
    intro: "Em đã học chữ t, tr, th và ba vần ia, ua, ưa. Hôm nay em ôn lại, rồi đọc truyện tranh Thỏ và rùa và kể lại bằng lời của em.",
    letterCard: {
      letters: [
        { upper: "T", lower: "t", say: "tờ" }, { upper: "Tr", lower: "tr", say: "trờ" }, { upper: "Th", lower: "th", say: "thờ" },
        { upper: "Ia", lower: "ia", say: "ia" }, { upper: "Ua", lower: "ua", say: "ua" }, { upper: "Ưa", lower: "ưa", say: "ưa" },
      ],
      tip: "Bấm Viết lại để xem các chữ và vần được viết từng nét.",
    },
    story: {
      title: "Thỏ và rùa", note: "Trú mưa nghĩa là tìm chỗ có mái che để không bị ướt.",
      frames: [
        { scene: "🐰🍉", text: "Thỏ mua dưa." },
        { scene: "🐢🎋", text: "Rùa có mía." },
        { scene: "🌧️🏡", text: "Trời mưa, thỏ và rùa trú mưa." },
        { scene: "🐰🍉🎋🐢", text: "Thỏ chia dưa, rùa chia mía." },
      ],
      retell: ["Thỏ mua gì?", "Rùa có gì?", "Khi trời mưa, thỏ và rùa làm gì?", "Ở khung cuối, hai bạn chia gì cho nhau?"],
    },
    points: [
      { title: "Ôn chữ t, tr, th", body: "Em đọc lại chữ t, tr, th. Nhìn chữ đứng sau t để đọc cho đúng.", example: "tô · tre · thỏ" },
      { title: "Ôn vần ia, ua, ưa", body: "Em đọc lại ba vần và tìm tiếng có vần đó.", example: "mía · cua · dưa" },
      { title: "Đọc câu ngắn", body: "Đọc từng tiếng rồi đọc liền cả câu. Nghỉ một chút ở dấu phẩy và dấu chấm.", example: "Thỏ chia dưa, rùa chia mía." },
    ],
    game: { prompt: "Trong truyện, ai mua dưa? Bấm vào tranh đó.", options: [{ word: "Rùa", emoji: "🐢" }, { word: "Thỏ", emoji: "🐰" }, { word: "Cua", emoji: "🦀" }], answer: 1, explanation: "Đúng rồi, thỏ mua dưa." },
    check: { question: "Tiếng nào có chữ th và vần ưa?", options: ["thưa", "thỏ", "mưa"], answer: 0, explanation: "Tiếng thưa có chữ th và vần ưa." },
  },
  // Bốn bài học vần tiếp theo: ui, ưi → ao, eo → au, âu, êu → iu, ưu. Cô Tú soạn lại theo bộ slide bài 41–44;
  // truyện và câu đọc là câu mới, không chép văn bản hay tranh của sách giáo khoa.
  {
    slug: "bai-10-ui-ui", number: 10, title: "ui, ưi",
    summary: "Học hai vần ui và ưi, đọc núi, túi, gửi, ngửi.",
    icon: "⛰️", tone: "pink", category: "Học vần lớp 1", grade: 1,
    intro: "Em học hai vần ui và ưi. Vần ui có trong tiếng núi, túi. Vần ưi có trong tiếng gửi, ngửi. Em nhìn kĩ chữ ư có dấu móc nhé!",
    letterCard: {
      letters: [{ upper: "Ui", lower: "ui", say: "ui" }, { upper: "Ưi", lower: "ưi", say: "ưi" }],
      tip: "Hai vần đều kết thúc bằng chữ i. Vần ưi có thêm dấu móc nhỏ ở chữ ư.",
    },
    pictureWords: {
      title: "Núi, túi, bụi cỏ, ngửi", focus: ["u", "ú", "ụ", "ư", "ử", "i"],
      note: "Vần ui và vần ưi được tô màu nổi bật. Em tìm xem chữ nào có dấu móc nhé.",
      words: [{ word: "núi", emoji: "⛰️" }, { word: "túi", emoji: "👜" }, { word: "bụi cỏ", emoji: "🌿" }, { word: "ngửi", emoji: "👃" }],
    },
    story: {
      title: "Thư gửi bà", note: "Chân núi là chỗ thấp nhất, ở dưới cùng của ngọn núi.",
      frames: [
        { scene: "👧✉️", text: "Bé gửi thư cho bà." },
        { scene: "⛰️🏡", text: "Nhà bà ở chân núi." },
        { scene: "👵🌸", text: "Bà đọc thư, bà vui lắm." },
        { scene: "👵🎁", text: "Bà gửi cho bé một túi na." },
      ],
      retell: ["Bé gửi gì cho bà?", "Nhà bà ở đâu?", "Đọc thư xong, bà thấy thế nào?", "Bà gửi gì cho bé?"],
    },
    points: [
      { title: "Vần ui", body: "Vần ui có chữ u đứng trước, chữ i đứng sau. Em đọc u rồi lướt nhẹ sang i.", example: "ui · núi · túi · bụi cỏ" },
      { title: "Vần ưi", body: "Vần ưi có chữ ư đứng trước, chữ i đứng sau. Chữ ư có dấu móc.", example: "ưi · gửi · ngửi · cửi" },
      { title: "So sánh ui và ưi", body: "Nhìn chữ đầu vần: không có dấu móc là ui, có dấu móc là ưi.", example: "túi · gửi · núi · ngửi" },
      { title: "Nói lời xin phép", body: "Khi muốn đi đâu hay mượn đồ, em xin phép người lớn thật lễ phép.", example: "Mẹ ơi, con xin phép ra sân chơi ạ." },
    ],
    findLetter: {
      title: "Tìm trứng cho ngỗng",
      note: "Ngỗng chỉ nhận trứng ghi tiếng có vần ưi. Em bấm chọn các trứng đó rồi bấm Kiểm tra nhé.",
      letter: "ưi", goal: "các tiếng có vần ưi",
      words: [
        { word: "gửi", has: true }, { word: "núi", has: false }, { word: "ngửi", has: true }, { word: "túi", has: false },
        { word: "cửi", has: true }, { word: "mũi", has: false }, { word: "vui", has: false },
      ],
    },
    game: { prompt: "Bấm vào tranh có vần ưi.", options: [{ word: "núi", emoji: "⛰️" }, { word: "ngửi", emoji: "👃" }, { word: "túi", emoji: "👜" }], answer: 1, explanation: "Đúng rồi, ngửi có vần ưi." },
    check: { question: "Tiếng nào có vần ưi?", options: ["túi", "gửi", "núi"], answer: 1, explanation: "Tiếng gửi có vần ưi và dấu hỏi." },
  },
  {
    slug: "bai-11-ao-eo", number: 11, title: "ao, eo",
    summary: "Học hai vần ao và eo, đọc sao, táo, kẹo, mèo.",
    icon: "⭐", tone: "orange", category: "Học vần lớp 1", grade: 1,
    intro: "Em học hai vần ao và eo. Vần ao có trong tiếng sao, táo. Vần eo có trong tiếng kẹo, mèo. Em nhìn kĩ chữ đứng đầu vần nhé!",
    letterCard: {
      letters: [{ upper: "Ao", lower: "ao", say: "ao" }, { upper: "Eo", lower: "eo", say: "eo" }],
      tip: "Hai vần đều kết thúc bằng chữ o. Vần ao viết chữ a trước, vần eo viết chữ e trước.",
    },
    pictureWords: {
      title: "Sao, táo, kẹo, mèo", focus: ["a", "á", "e", "ẹ", "è", "o"],
      note: "Vần ao và vần eo được tô màu nổi bật. Em đọc chậm từng tiếng nhé.",
      words: [{ word: "sao", emoji: "⭐" }, { word: "táo", emoji: "🍎" }, { word: "kẹo", emoji: "🍬" }, { word: "mèo", emoji: "🐱" }],
    },
    story: {
      title: "Mèo và sáo", note: "Véo von là tiếng hót cao, trong và nghe rất vui tai.",
      frames: [
        { scene: "🌳🐦", text: "Trên cây cao, chú sáo hót véo von." },
        { scene: "🐱🌳", text: "Mèo con nghe thấy, leo lên cây." },
        { scene: "🐦💨", text: "Sáo sợ quá, bay vụt đi." },
        { scene: "🐱💬", text: "Mèo gọi: Sáo ơi, mình chỉ muốn nghe hát thôi!" },
      ],
      retell: ["Chú sáo đang làm gì?", "Mèo con làm gì?", "Vì sao sáo bay đi?", "Mèo con muốn gì?"],
    },
    points: [
      { title: "Vần ao", body: "Vần ao có chữ a đứng trước, chữ o đứng sau. Em mở miệng đọc a rồi tròn môi sang o.", example: "ao · sao · táo · chào" },
      { title: "Vần eo", body: "Vần eo có chữ e đứng trước, chữ o đứng sau. Em đọc e rồi tròn môi sang o.", example: "eo · kẹo · mèo · leo" },
      { title: "So sánh ao và eo", body: "Hai vần cùng có chữ o ở cuối. Em nhìn chữ đứng trước là a hay e.", example: "táo · kẹo · chào · mèo" },
      { title: "Nói về loài chim", body: "Em kể tên một loài chim em thích và nói vì sao.", example: "Em thích chim sáo vì sáo hót hay." },
    ],
    findLetter: {
      title: "Tìm trứng cho ngỗng",
      note: "Ngỗng chỉ nhận trứng ghi tiếng có vần eo. Em bấm chọn các trứng đó rồi bấm Kiểm tra nhé.",
      letter: "eo", goal: "các tiếng có vần eo",
      words: [
        { word: "kẹo", has: true }, { word: "sao", has: false }, { word: "mèo", has: true }, { word: "leo", has: true },
        { word: "táo", has: false }, { word: "chào", has: false }, { word: "dẻo", has: true }, { word: "dao", has: false },
      ],
    },
    game: { prompt: "Bấm vào tranh có vần ao.", options: [{ word: "mèo", emoji: "🐱" }, { word: "táo", emoji: "🍎" }, { word: "kẹo", emoji: "🍬" }], answer: 1, explanation: "Đúng rồi, táo có vần ao." },
    check: { question: "Tiếng nào có vần eo?", options: ["sao", "kẹo", "táo"], answer: 1, explanation: "Tiếng kẹo có vần eo và dấu nặng." },
  },
  {
    slug: "bai-12-au-au-eu", number: 12, title: "au, âu, êu",
    summary: "Học ba vần au, âu, êu, đọc rau, trâu, cầu, lều.",
    icon: "🐃", tone: "blue", category: "Học vần lớp 1", grade: 1,
    intro: "Em học ba vần au, âu và êu. Vần au có trong tiếng rau. Vần âu có trong tiếng trâu, cầu. Vần êu có trong tiếng lều, kêu. Em nhìn kĩ dấu mũ nhé!",
    letterCard: {
      letters: [{ upper: "Au", lower: "au", say: "au" }, { upper: "Âu", lower: "âu", say: "âu" }, { upper: "Êu", lower: "êu", say: "êu" }],
      tip: "Ba vần đều kết thúc bằng chữ u. Nhìn chữ đứng trước: a, â có dấu mũ hay ê có dấu mũ.",
    },
    pictureWords: {
      title: "Rau, trâu, cầu, lều", focus: ["a", "â", "ầ", "ê", "ề", "u"],
      note: "Vần au, âu, êu được tô màu nổi bật. Em tìm xem chữ nào có dấu mũ nhé.",
      words: [{ word: "rau", emoji: "🥬" }, { word: "trâu", emoji: "🐃" }, { word: "cầu", emoji: "🌉" }, { word: "lều", emoji: "⛺" }],
    },
    story: {
      title: "Gấu con đi chợ", note: "Ộp ộp là tiếng kêu của chú ếch.",
      frames: [
        { scene: "🐻🧺", text: "Gấu con đi chợ mua rau." },
        { scene: "🐻🌉", text: "Gấu đi qua cây cầu nhỏ." },
        { scene: "🐸🎶", text: "Ếch ngồi bên bờ, kêu ộp ộp." },
        { scene: "🐻🥬🏡", text: "Gấu mang rau về, mẹ khen gấu giỏi." },
      ],
      retell: ["Gấu con đi đâu?", "Gấu đi qua chỗ nào?", "Gấu nghe thấy tiếng gì?", "Về nhà, mẹ nói gì với gấu?"],
    },
    points: [
      { title: "Vần au", body: "Vần au có chữ a đứng trước, chữ u đứng sau.", example: "au · rau · cau · tàu" },
      { title: "Vần âu", body: "Vần âu có chữ â đứng trước, chữ u đứng sau. Chữ â có dấu mũ.", example: "âu · trâu · gấu · cầu" },
      { title: "Vần êu", body: "Vần êu có chữ ê đứng trước, chữ u đứng sau. Chữ ê có dấu mũ.", example: "êu · lều · kêu · rêu" },
      { title: "So sánh au, âu, êu", body: "Ba vần cùng có chữ u ở cuối. Em nhìn chữ đứng trước để đọc cho đúng.", example: "sau · sâu · sếu" },
    ],
    findLetter: {
      title: "Tìm trứng cho ngỗng",
      note: "Ngỗng chỉ nhận trứng ghi tiếng có vần âu. Em bấm chọn các trứng đó rồi bấm Kiểm tra nhé.",
      letter: "âu", goal: "các tiếng có vần âu",
      words: [
        { word: "trâu", has: true }, { word: "rau", has: false }, { word: "gấu", has: true }, { word: "kêu", has: false },
        { word: "cầu", has: true }, { word: "tàu", has: false }, { word: "sâu", has: true }, { word: "lều", has: false },
      ],
    },
    game: { prompt: "Bấm vào tranh có vần êu.", options: [{ word: "rau", emoji: "🥬" }, { word: "lều", emoji: "⛺" }, { word: "trâu", emoji: "🐃" }], answer: 1, explanation: "Đúng rồi, lều có vần êu." },
    check: { question: "Tiếng nào có vần au?", options: ["trâu", "rau", "kêu"], answer: 1, explanation: "Tiếng rau có vần au." },
  },
  {
    slug: "bai-13-iu-uu", number: 13, title: "iu, ưu",
    summary: "Học hai vần iu và ưu, đọc rìu, líu lo, cừu, nghỉ hưu.",
    icon: "🐑", tone: "purple", category: "Học vần lớp 1", grade: 1,
    intro: "Em học hai vần iu và ưu. Vần iu có trong tiếng rìu, líu lo. Vần ưu có trong tiếng cừu, lựu. Em nhìn kĩ chữ ư có dấu móc nhé!",
    letterCard: {
      letters: [{ upper: "Iu", lower: "iu", say: "iu" }, { upper: "Ưu", lower: "ưu", say: "ưu" }],
      tip: "Hai vần đều kết thúc bằng chữ u. Vần iu viết chữ i trước, vần ưu viết chữ ư có dấu móc trước.",
    },
    pictureWords: {
      title: "Rìu, líu lo, cừu, nghỉ hưu", focus: ["i", "ì", "í", "ư", "ừ", "u"],
      note: "Vần iu và vần ưu được tô màu nổi bật. Em đọc chậm từng tiếng nhé.",
      words: [{ word: "rìu", emoji: "🪓" }, { word: "líu lo", emoji: "🐦" }, { word: "cừu", emoji: "🐑" }, { word: "nghỉ hưu", emoji: "👵" }],
    },
    story: {
      title: "Bà và đàn cừu", note: "Nghỉ hưu là khi người lớn tuổi thôi đi làm và nghỉ ngơi ở nhà.",
      frames: [
        { scene: "👵🏡", text: "Bà đã nghỉ hưu, bà ở quê." },
        { scene: "👵🐑", text: "Sáng sáng, bà cho đàn cừu ăn cỏ." },
        { scene: "🌳🐦", text: "Trên cành, chim hót líu lo." },
        { scene: "👵👧", text: "Bé ngồi nghe bà kể chuyện, lời bà dịu êm." },
      ],
      retell: ["Bà ở đâu?", "Sáng sáng, bà làm gì?", "Chim hót thế nào?", "Lời bà kể chuyện ra sao?"],
    },
    points: [
      { title: "Vần iu", body: "Vần iu có chữ i đứng trước, chữ u đứng sau. Em đọc i rồi tròn môi sang u.", example: "iu · rìu · địu · xíu" },
      { title: "Vần ưu", body: "Vần ưu có chữ ư đứng trước, chữ u đứng sau. Chữ ư có dấu móc.", example: "ưu · cừu · lựu · nghỉ hưu" },
      { title: "So sánh iu và ưu", body: "Hai vần cùng có chữ u ở cuối. Em nhìn chữ đứng trước là i hay ư.", example: "rìu · cừu · dịu · lựu" },
      { title: "Nói về bà em", body: "Em kể bà thường làm gì cho em và em yêu bà thế nào.", example: "Bà em hay kể chuyện cho em nghe." },
    ],
    findLetter: {
      title: "Tìm trứng cho ngỗng",
      note: "Ngỗng chỉ nhận trứng ghi tiếng có vần ưu. Em bấm chọn các trứng đó rồi bấm Kiểm tra nhé.",
      letter: "ưu", goal: "các tiếng có vần ưu",
      words: [
        { word: "cừu", has: true }, { word: "rìu", has: false }, { word: "lựu", has: true }, { word: "hưu", has: true },
        { word: "xíu", has: false }, { word: "địu", has: false }, { word: "cứu", has: true }, { word: "dịu", has: false },
      ],
    },
    game: { prompt: "Bấm vào tranh có vần iu.", options: [{ word: "cừu", emoji: "🐑" }, { word: "rìu", emoji: "🪓" }, { word: "rau", emoji: "🥬" }], answer: 1, explanation: "Đúng rồi, rìu có vần iu." },
    check: { question: "Tiếng nào có vần ưu?", options: ["rìu", "cừu", "dịu"], answer: 1, explanation: "Tiếng cừu có vần ưu và dấu huyền." },
  },
  {
    slug: "nguyen-am-phu-am", number: 14, title: "Nguyên âm và phụ âm là gì?",
    summary: "Làm quen với chữ cái và cách ghép chúng thành tiếng.",
    icon: "🔤", tone: "blue", category: "Làm quen chữ cái", grade: 1,
    intro: "Bảng chữ cái tiếng Việt có 29 chữ. Ta sẽ nhận ra chữ ghi nguyên âm và chữ ghi phụ âm để tập đọc tiếng.",
    points: [
      { title: "Chữ ghi nguyên âm", body: "Khi phát âm, luồng hơi đi ra khá tự do. Một số nguyên âm có thêm dấu mũ hoặc dấu móc.", example: "a · ă · â · e · ê · i · o · ô · ơ · u · ư · y" },
      { title: "Chữ ghi phụ âm", body: "Nhiều chữ ghi phụ âm đứng trước nguyên âm để tạo thành tiếng.", example: "b trong ba · m trong me" },
      { title: "Ghép để đọc", body: "Nhìn chữ đầu, đọc phần vần rồi đọc liền mạch cả tiếng.", example: "b + a = ba · m + e = me" },
    ],
    check: { question: "Chữ nào là chữ ghi nguyên âm?", options: ["b", "a", "m"], answer: 1, explanation: "Chữ a ghi một nguyên âm." },
  },
  {
    slug: "nhom-a", number: 15, title: "Nhóm A — A, Ă, Â",
    summary: "Nhận ra a, ă, â và đọc các tiếng quen thuộc.",
    icon: "🌙", tone: "purple", category: "Nhóm nguyên âm", grade: 1,
    intro: "Ba chữ a, ă, â có hình gần giống nhau. Hãy nhìn dấu trên đầu và nghe cách đọc từng chữ.",
    points: [
      { title: "Chữ a", body: "Chữ a không có dấu trên đầu; mở miệng khi đọc.", example: "ba · ca · lá" },
      { title: "Chữ ă", body: "Chữ ă có dấu râu cong nhỏ ở trên.", example: "ăn · khăn · trăng" },
      { title: "Chữ â", body: "Chữ â có dấu mũ ở trên.", example: "ân · sân · cân" },
    ],
    check: { question: "Tiếng nào có chữ ă?", options: ["cá", "trăng", "sân"], answer: 1, explanation: "Tiếng trăng có chữ ă." },
  },
  {
    slug: "nhom-e", number: 16, title: "Nhóm E — E, Ê",
    summary: "Đọc e và ê qua những tiếng gần gũi.",
    icon: "🚲", tone: "pink", category: "Nhóm nguyên âm", grade: 1,
    intro: "Chữ ê có thêm dấu mũ so với chữ e. Quan sát và đọc thành tiếng để phân biệt nhé.",
    points: [
      { title: "Chữ e", body: "Chữ e không có dấu mũ.", example: "em · xe · me" },
      { title: "Chữ ê", body: "Chữ ê có dấu mũ. Khi đọc, miệng khép hơn âm e.", example: "ê · ghế · lê" },
      { title: "So sánh", body: "Nhìn dấu mũ trước khi đọc hoặc viết.", example: "e trong xe · ê trong ghế" },
    ],
    check: { question: "Tiếng nào có chữ ê?", options: ["xe", "em", "ghế"], answer: 2, explanation: "Tiếng ghế có chữ ê." },
  },
  {
    slug: "nhom-o", number: 17, title: "Nhóm O — O, Ô, Ơ",
    summary: "Phân biệt ba chữ o, ô, ơ bằng hình chữ và tiếng mẫu.",
    icon: "🐄", tone: "orange", category: "Nhóm nguyên âm", grade: 1,
    intro: "O, ô, ơ là ba chữ ghi ba nguyên âm khác nhau. Dấu mũ và dấu móc giúp em nhận ra chúng.",
    points: [
      { title: "Chữ o", body: "Chữ o không có dấu trên đầu. Môi tròn khi đọc.", example: "o · bò · con" },
      { title: "Chữ ô", body: "Chữ ô có dấu mũ. Môi vẫn tròn, cách đọc khác o.", example: "ô · cô · bố" },
      { title: "Chữ ơ", body: "Chữ ơ có dấu móc ở bên phải. Hãy nghe và đọc riêng âm này.", example: "ơ · mơ · cờ" },
    ],
    check: { question: "Tiếng nào có chữ ơ?", options: ["cô", "mơ", "con"], answer: 1, explanation: "Tiếng mơ có chữ ơ với dấu móc." },
  },
  {
    slug: "nhom-u", number: 18, title: "Nhóm U — U, Ư",
    summary: "Nhận biết u và ư qua dấu móc và ví dụ.",
    icon: "🧢", tone: "green", category: "Nhóm nguyên âm", grade: 1,
    intro: "U và ư nhìn rất gần nhau. Dấu móc ở bên phải sẽ giúp em tìm chữ ư.",
    points: [
      { title: "Chữ u", body: "Chữ u không có dấu móc; môi tròn khi đọc.", example: "u · thu · mũ" },
      { title: "Chữ ư", body: "Chữ ư có dấu móc; đọc khác u, môi ít tròn hơn.", example: "ư · thư · sư" },
      { title: "Luyện phân biệt", body: "Quan sát chữ, nghe mẫu rồi đọc lại.", example: "u trong thu · ư trong thư" },
    ],
    check: { question: "Tiếng nào có chữ ư?", options: ["thu", "thư", "mũ"], answer: 1, explanation: "Tiếng thư có chữ ư." },
  },
  {
    slug: "nhom-i-y", number: 19, title: "Nhóm I — I, Y",
    summary: "Nhận ra i và y trong những tiếng thường gặp.",
    icon: "🩺", tone: "yellow", category: "Nhóm nguyên âm", grade: 1,
    intro: "I và y đều có thể ghi âm /i/ trong một số tiếng. Cách viết từng từ cần được ghi nhớ khi đọc và viết.",
    points: [
      { title: "Chữ i", body: "Chữ i xuất hiện trong nhiều tiếng quen thuộc.", example: "bi · đi · im" },
      { title: "Chữ y", body: "Chữ y có trong một số từ; không tự ý đổi y thành i khi viết.", example: "y tá · yêu · uy" },
      { title: "Nhìn cả từ", body: "Đọc và chép đúng chữ xuất hiện trong từ mẫu.", example: "y tá · đi học" },
    ],
    check: { question: "Từ nào viết bằng chữ y?", options: ["đi", "y tá", "bi"], answer: 1, explanation: "Từ y tá bắt đầu bằng chữ y." },
  },
  {
    slug: "phu-am-dau", number: 20, title: "Phụ âm đầu",
    summary: "Làm quen 17 chữ cái phụ âm và cách chúng đứng đầu tiếng.",
    icon: "🍎", tone: "blue", category: "Phụ âm", grade: 1,
    intro: "Ta cùng nhận diện 17 chữ cái thuộc nhóm phụ âm: b, c, d, đ, g, h, k, l, m, n, p, q, r, s, t, v, x. Một số chữ thường đi cùng chữ khác khi ghi âm đầu.",
    points: [
      { title: "Những chữ quen thuộc", body: "Nhiều chữ đứng đầu tiếng rồi ghép với vần.", example: "b + a = ba · m + e = me" },
      { title: "Nhìn chữ đầu", body: "Đọc từ trái sang phải để tìm phần đầu của tiếng.", example: "c trong cá · t trong táo" },
      { title: "Có chữ đi thành cặp", body: "P thường đi với h; q thường đi với u trong các tiếng thông dụng.", example: "phở · quả" },
    ],
    check: { question: "Chữ đầu của tiếng mèo là gì?", options: ["m", "e", "o"], answer: 0, explanation: "Tiếng mèo bắt đầu bằng chữ m." },
  },
  {
    slug: "phu-am-b-c-d-d", number: 21, title: "Phụ âm B · C · D · Đ",
    summary: "Nghe, đọc và ghép tiếng với b, c, d, đ.",
    icon: "🐐", tone: "purple", category: "Phụ âm", grade: 1,
    intro: "Bốn chữ b, c, d, đ có hình và cách đọc khác nhau. Bấm từng ví dụ để nghe, rồi đọc theo.",
    points: [
      { title: "B và C", body: "Ghép chữ đầu với vần để tạo tiếng.", example: "b + a = ba · c + a = ca" },
      { title: "D và Đ", body: "D không có gạch ngang; đ có gạch ngang. Đọc để phân biệt.", example: "dê · đê · da · đa" },
      { title: "Đọc từ quen", body: "Tìm chữ đầu và đọc cả từ.", example: "bé · cá · dê · đèn" },
    ],
    check: { question: "Tiếng nào bắt đầu bằng chữ đ?", options: ["dê", "đèn", "cá"], answer: 1, explanation: "Đèn bắt đầu bằng chữ đ có gạch ngang." },
  },
  {
    slug: "phu-am-g-h-k-l", number: 22, title: "Phụ âm G · H · K · L",
    summary: "Tập đọc các tiếng mở đầu bằng g, h, k, l.",
    icon: "🐔", tone: "pink", category: "Phụ âm", grade: 1,
    intro: "Cùng nghe bốn chữ đầu g, h, k, l trong những từ quen thuộc. Chữ k thường đứng trước e, ê, i.",
    points: [
      { title: "G và H", body: "Nhìn chữ đứng đầu rồi đọc tiếng.", example: "gà · gỗ · hoa · hổ" },
      { title: "K và L", body: "K thường gặp trước e, ê, i; l có trong nhiều từ quen.", example: "kê · kì · lá · lê" },
      { title: "Nghe và chỉ", body: "Bấm nghe, sau đó chỉ đúng chữ đầu.", example: "gà — g · hoa — h · kẹo — k · lá — l" },
    ],
    check: { question: "Tiếng kẹo bắt đầu bằng chữ nào?", options: ["c", "k", "l"], answer: 1, explanation: "Kẹo bắt đầu bằng chữ k." },
  },
  {
    slug: "phu-am-m-n-p-q", number: 23, title: "Phụ âm M · N · P · Q",
    summary: "Học m, n và các cặp chữ thường gặp ph, qu.",
    icon: "🍜", tone: "orange", category: "Phụ âm", grade: 1,
    intro: "M và n thường đứng riêng ở đầu tiếng. Trong từ thông dụng, p hay đi với h, q hay đi với u.",
    points: [
      { title: "M và N", body: "Đọc hai chữ đầu qua từ gần gũi.", example: "mẹ · mèo · na · nón" },
      { title: "P đi với H", body: "Cặp ph ghi âm đầu của nhiều tiếng.", example: "phở · phố · phim" },
      { title: "Q đi với U", body: "Cặp qu thường xuất hiện ở đầu tiếng.", example: "quả · quê · quạt" },
    ],
    check: { question: "Tiếng quả bắt đầu bằng cặp chữ nào?", options: ["ph", "qu", "ng"], answer: 1, explanation: "Quả bắt đầu bằng qu." },
  },
  {
    slug: "phu-am-r-s-t-v-x", number: 24, title: "Phụ âm R · S · T · V · X",
    summary: "Hoàn thành nhóm chữ phụ âm qua năm chữ cuối.",
    icon: "🐘", tone: "green", category: "Phụ âm", grade: 1,
    intro: "Cùng đọc r, s, t, v, x qua các tiếng quen. Em hãy nghe mẫu rồi đọc lại thật rõ.",
    points: [
      { title: "R và S", body: "Tìm chữ đầu trong từ.", example: "rổ · rau · sao · sách" },
      { title: "T và V", body: "Đọc chậm từng tiếng, rồi đọc liền từ.", example: "tay · táo · voi · vở" },
      { title: "Chữ X", body: "Chữ x xuất hiện trong nhiều từ em gặp ở trường.", example: "xe · xanh · xinh" },
    ],
    check: { question: "Từ nào bắt đầu bằng x?", options: ["sách", "xe", "rau"], answer: 1, explanation: "Xe bắt đầu bằng chữ x." },
  },
  {
    slug: "phu-am-ghep", number: 25, title: "Phụ âm ghép",
    summary: "Đọc các tổ hợp chữ đầu như ch, nh, ph, th và qu.",
    icon: "🐇", tone: "yellow", category: "Phụ âm", grade: 1,
    intro: "Một số tiếng bắt đầu bằng hai hoặc ba chữ viết liền. Hãy nhìn cả nhóm chữ trước khi đọc.",
    points: [
      { title: "Nhóm quen thuộc", body: "Đọc cả nhóm chữ đầu, không tách từng chữ khi đọc tiếng.", example: "chó · khăn · nhà · phở · thỏ · tre" },
      { title: "Nhóm có g và ng", body: "Gh, ngh thường đứng trước e, ê, i; ng đứng trước các nguyên âm khác.", example: "ghế · nghe · nghi · ngô" },
      { title: "Cặp qu", body: "Qu là tổ hợp chữ thường gặp ở đầu tiếng; đọc trọn tiếng để nhớ.", example: "quả · quê · quạt" },
    ],
    check: { question: "Từ nào bắt đầu bằng nh?", options: ["nhà", "chó", "thỏ"], answer: 0, explanation: "Nhà bắt đầu bằng nh." },
  },
  {
    slug: "dau-thanh-la-gi", number: 26, title: "Dấu thanh là gì?",
    summary: "Khám phá vì sao đổi thanh có thể làm đổi nghĩa của tiếng.",
    icon: "🎼", tone: "blue", category: "Dấu thanh", grade: 1,
    intro: "Tiếng Việt có sáu thanh. Thanh ngang không có dấu viết; năm thanh còn lại có dấu thanh.",
    points: [
      { title: "Nghe giọng cao thấp", body: "Cùng một phần chữ, thay đổi thanh thì cách đọc thay đổi.", example: "ma · má · mà" },
      { title: "Đổi thanh, đổi nghĩa", body: "Hãy nghe và xem mỗi tiếng chỉ điều gì.", example: "ba (bố) · bà (người thân)" },
      { title: "Nhìn dấu khi đọc", body: "Quan sát dấu trên hoặc dưới chữ để đọc đúng.", example: "cá · cả · cạ" },
    ],
    check: { question: "Tiếng nào có dấu sắc?", options: ["ma", "má", "mà"], answer: 1, explanation: "Má mang dấu sắc." },
  },
  {
    slug: "sau-dau-thanh", number: 27, title: "6 Dấu thanh",
    summary: "Học sáu thanh: ngang, huyền, sắc, hỏi, ngã, nặng.",
    icon: "🎵", tone: "purple", category: "Dấu thanh", grade: 1,
    intro: "Có sáu thanh nhưng chỉ năm dấu thanh được viết: huyền, sắc, hỏi, ngã, nặng. Thanh ngang không ghi dấu.",
    points: [
      { title: "Ngang, huyền, sắc", body: "Ngang không ghi dấu; huyền có nét nghiêng xuống; sắc có nét nghiêng lên.", example: "ma · mà · má" },
      { title: "Hỏi và ngã", body: "Dấu hỏi cong; dấu ngã lượn sóng. Nghe và đọc để phân biệt.", example: "mả · mã" },
      { title: "Dấu nặng", body: "Dấu nặng là chấm đặt bên dưới chữ ghi nguyên âm.", example: "mạ · mẹ · nụ" },
    ],
    check: { question: "Tiếng nào mang dấu nặng?", options: ["má", "mạ", "mã"], answer: 1, explanation: "Mạ có dấu nặng ở dưới." },
  },
  {
    slug: "quy-tac-chinh-ta", number: 28, title: "Quy tắc chính tả c/k, g/gh, ng/ngh",
    summary: "Nhớ cách viết k, gh, ngh trước e, ê, i.",
    icon: "✍️", tone: "pink", category: "Chính tả", grade: 2,
    intro: "Trước e, ê, i, ta thường dùng k, gh, ngh để ghi những âm đầu tương ứng. Hãy học qua từ mẫu.",
    points: [
      { title: "C và K", body: "Viết k trước e, ê, i; viết c trước nhiều nguyên âm khác.", example: "kẻ · kê · kim · cá · cô" },
      { title: "G và GH", body: "Viết gh trước e, ê, i; viết g trước các nguyên âm khác.", example: "ghe · ghế · ghi · gà · gỗ" },
      { title: "NG và NGH", body: "Viết ngh trước e, ê, i; viết ng trước các nguyên âm khác.", example: "nghe · nghề · nghỉ · nga · ngủ" },
    ],
    check: { question: "Cách viết nào đúng?", options: ["nge", "nghe", "ngê"], answer: 1, explanation: "Trước e, ta viết ngh: nghe." },
  },
  {
    slug: "ghep-van", number: 29, title: "Ghép vần",
    summary: "Ghép âm đầu với vần và dấu thanh để đọc tiếng.",
    icon: "🧩", tone: "orange", category: "Luyện đọc", grade: 1,
    intro: "Khi đã biết chữ và dấu, em hãy ghép âm đầu với vần rồi đọc trọn tiếng.",
    points: [
      { title: "Tìm âm đầu", body: "Âm đầu đứng trước phần vần của nhiều tiếng.", example: "b trong ba · c trong cam" },
      { title: "Đọc phần vần", body: "Nhìn phần phía sau âm đầu rồi nối hai phần lại.", example: "b + a = ba · c + am = cam" },
      { title: "Thêm thanh", body: "Đọc lại cả tiếng sau khi thêm dấu thanh.", example: "b + an + huyền = bàn" },
    ],
    check: { question: "Ghép c + am được tiếng nào?", options: ["cam", "căm", "câm"], answer: 0, explanation: "C cộng vần am tạo tiếng cam." },
  },
  {
    slug: "van-thuong-gap", number: 30, title: "Vần thường gặp",
    summary: "Luyện đọc an, ăn, ân, on, ơn, ang, ong và nhiều vần khác.",
    icon: "🎈", tone: "green", category: "Luyện đọc", grade: 1,
    intro: "Nhận ra vần giúp em đọc nhanh hơn. Cùng nghe, đọc và tìm vần giống nhau trong các tiếng.",
    points: [
      { title: "Vần kết thúc bằng n", body: "Nhìn nguyên âm đứng trước n để phân biệt vần.", example: "an: bàn · ăn: khăn · ân: sân · on: con" },
      { title: "Vần kết thúc bằng ng", body: "Đọc cả vần rồi ghép với âm đầu.", example: "ang: vàng · ăng: trăng · ong: bóng" },
      { title: "Tìm vần giống nhau", body: "Hai tiếng có thể cùng một vần dù âm đầu khác nhau.", example: "ban – lan cùng vần an" },
    ],
    check: { question: "Tiếng nào có vần an?", options: ["lan", "lên", "lơn"], answer: 0, explanation: "Lan có vần an." },
  },
  {
    slug: "doc-hieu", number: 31, title: "Đọc hiểu",
    summary: "Đọc đoạn ngắn và trả lời câu hỏi về nội dung.",
    icon: "📖", tone: "yellow", category: "Đọc hiểu", grade: 3,
    intro: "Đọc không chỉ là phát âm đúng. Em còn cần hiểu ai, việc gì và điều gì xảy ra trong đoạn văn.",
    points: [
      { title: "Đọc chậm, rõ", body: "Đọc từng câu và dừng ở dấu chấm. Đoạn mẫu: “Lan có một chú mèo. Mèo tên là Miu. Mỗi chiều, Lan cho Miu ăn.”", example: "Lan có một chú mèo. Mèo tên là Miu." },
      { title: "Tìm thông tin", body: "Hỏi: Ai có mèo? Mèo tên gì? Em hãy tìm câu chứa câu trả lời.", example: "Lan có mèo. Mèo tên là Miu." },
      { title: "Nói bằng lời của em", body: "Dựa vào đoạn đọc để trả lời bằng một câu trọn ý.", example: "Mỗi chiều, Lan cho Miu ăn." },
    ],
    check: { question: "Trong đoạn đọc, chú mèo tên là gì?", options: ["Lan", "Miu", "Bông"], answer: 1, explanation: "Đoạn văn nói: Mèo tên là Miu." },
  },
  {
    slug: "tu-vung-theo-chu-de", number: 32, title: "Từ vựng theo chủ đề",
    summary: "Gọi tên con vật, màu sắc và đồ ăn quanh em.",
    icon: "🖼️", tone: "blue", category: "Từ vựng", grade: 2,
    intro: "Nhóm các từ theo chủ đề giúp em nhớ và dùng từ khi nói, đọc, viết.",
    points: [
      { title: "Con vật", body: "Đọc tên và nói một đặc điểm của từng con vật.", example: "mèo 🐱 · chó 🐶 · cá 🐟" },
      { title: "Màu sắc", body: "Nhìn đồ vật thật quanh em rồi gọi tên màu.", example: "đỏ 🔴 · xanh 🔵 · vàng 🟡" },
      { title: "Đồ ăn", body: "Nói tên món ăn em biết, rồi đặt câu ngắn.", example: "cơm · bánh · chuối · Em thích ăn chuối." },
    ],
    check: { question: "Từ nào gọi tên con vật?", options: ["xanh", "mèo", "bánh"], answer: 1, explanation: "Mèo là tên một con vật." },
  },
  {
    slug: "tu-vung-gia-dinh", number: 33, title: "Từ vựng gia đình",
    summary: "Gọi tên người thân và nói một câu về gia đình.",
    icon: "👨‍👩‍👧‍👦", tone: "purple", category: "Từ vựng", grade: 2,
    intro: "Mỗi gia đình có thể khác nhau. Hãy học cách gọi những người thân quen của em.",
    points: [
      { title: "Ông bà", body: "Tập gọi tên người lớn tuổi trong gia đình.", example: "ông · bà · ông nội · bà ngoại" },
      { title: "Bố mẹ và anh chị em", body: "Đọc tên các vai trò trong gia đình.", example: "bố · mẹ · anh · chị · em" },
      { title: "Đặt câu", body: "Nói một câu đúng với gia đình của em; em có thể chọn người thân mình muốn kể.", example: "Em cùng bà tưới cây." },
    ],
    check: { question: "Từ nào gọi tên người trong gia đình?", options: ["chị", "bàn", "xanh"], answer: 0, explanation: "Chị là cách gọi một người trong gia đình." },
  },
  {
    slug: "tu-vung-co-the", number: 34, title: "Từ vựng cơ thể",
    summary: "Nhận biết và gọi tên các bộ phận cơ thể.",
    icon: "🧍", tone: "pink", category: "Từ vựng", grade: 2,
    intro: "Em hãy chỉ vào bộ phận trên cơ thể mình hoặc tranh minh họa và đọc tên bộ phận đó.",
    points: [
      { title: "Trên đầu", body: "Gọi tên các bộ phận giúp em nhìn, nghe, ngửi và nói.", example: "đầu · mắt · tai · mũi · miệng" },
      { title: "Tay và chân", body: "Dùng từ đúng khi kể về hoạt động hằng ngày.", example: "tay cầm bút · chân bước đi" },
      { title: "Giữ gìn cơ thể", body: "Đặt câu về một thói quen tốt.", example: "Em rửa tay trước khi ăn." },
    ],
    check: { question: "Em dùng bộ phận nào để nghe?", options: ["tai", "chân", "tay"], answer: 0, explanation: "Tai giúp em nghe." },
  },
  {
    slug: "tu-vung-truong-hoc", number: 35, title: "Từ vựng trường học",
    summary: "Đọc tên đồ dùng học tập và đặt câu ngắn.",
    icon: "🎒", tone: "orange", category: "Từ vựng", grade: 2,
    intro: "Lớp học có nhiều đồ vật quen thuộc. Hãy tìm chúng quanh em rồi gọi tên.",
    points: [
      { title: "Đồ dùng của em", body: "Chỉ và đọc tên những vật em mang theo.", example: "cặp · sách · vở · bút" },
      { title: "Trong lớp học", body: "Gọi tên đồ vật chung của lớp.", example: "bảng · bàn · ghế · cửa sổ" },
      { title: "Nói thành câu", body: "Dùng một từ vừa học trong câu đủ ý.", example: "Em cất bút vào cặp." },
    ],
    check: { question: "Vật nào dùng để viết?", options: ["bút", "cửa", "ghế"], answer: 0, explanation: "Bút là đồ dùng để viết." },
  },
  {
    slug: "tu-vung-nghe-nghiep", number: 36, title: "Từ vựng nghề nghiệp",
    summary: "Gọi tên một số nghề và công việc của họ.",
    icon: "👷", tone: "green", category: "Từ vựng", grade: 2,
    intro: "Mỗi nghề đều có công việc có ích. Cùng tập nói về những người em gặp trong cuộc sống.",
    points: [
      { title: "Nghề chăm sóc, dạy học", body: "Nói tên nghề và việc họ làm.", example: "bác sĩ khám bệnh · giáo viên dạy học" },
      { title: "Nghề làm ra sản phẩm", body: "Tìm hiểu một công việc quen thuộc.", example: "nông dân trồng lúa · thợ may may áo" },
      { title: "Ước mơ của em", body: "Nói một câu về nghề em muốn tìm hiểu.", example: "Em muốn tìm hiểu nghề phi công." },
    ],
    check: { question: "Ai thường khám bệnh cho người bệnh?", options: ["bác sĩ", "phi công", "thợ may"], answer: 0, explanation: "Bác sĩ khám bệnh và chăm sóc sức khỏe." },
  },
  {
    slug: "thoi-tiet-mua", number: 37, title: "Thời tiết & mùa",
    summary: "Nói về nắng, mưa, gió và tên các mùa.",
    icon: "🌦️", tone: "yellow", category: "Từ vựng", grade: 2,
    intro: "Quan sát bầu trời hôm nay rồi dùng từ phù hợp để kể về thời tiết. Các vùng ở Việt Nam có đặc điểm mùa khác nhau.",
    points: [
      { title: "Thời tiết hôm nay", body: "Chọn từ mô tả điều em thấy hoặc cảm nhận.", example: "nắng · mưa · gió · nóng · lạnh" },
      { title: "Tên bốn mùa", body: "Đọc tên các mùa thường gặp trong sách và câu chuyện.", example: "xuân · hạ · thu · đông" },
      { title: "Nói về nơi em ở", body: "Dùng một câu kể đúng thời tiết ở địa phương em.", example: "Hôm nay trời mưa." },
    ],
    check: { question: "Từ nào nói về thời tiết?", options: ["mưa", "quyển vở", "bác sĩ"], answer: 0, explanation: "Mưa là một hiện tượng thời tiết." },
  },
  {
    slug: "so-dem-1-20", number: 38, title: "Số đếm 1–20",
    summary: "Đọc và viết bằng chữ các số từ một đến hai mươi.",
    icon: "🔢", tone: "blue", category: "Giao tiếp", grade: 2,
    intro: "Em hãy vừa đếm đồ vật, vừa đọc tên số bằng tiếng Việt.",
    points: [
      { title: "Từ 1 đến 10", body: "Đếm lần lượt từ một đến mười.", example: "một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười" },
      { title: "Từ 11 đến 20", body: "Tập đọc tiếp, chú ý cách gọi mười lăm.", example: "mười một, mười hai, mười ba, mười bốn, mười lăm, mười sáu, mười bảy, mười tám, mười chín, hai mươi" },
      { title: "Đếm đồ vật", body: "Nhìn quanh và nói số lượng bằng một câu.", example: "Em có ba quyển vở." },
    ],
    check: { question: "Số 15 đọc là gì?", options: ["mười năm", "mười lăm", "năm mươi"], answer: 1, explanation: "15 đọc là mười lăm." },
  },
  {
    slug: "ngay-thang", number: 39, title: "Ngày tháng",
    summary: "Đọc thứ trong tuần và tháng trong năm.",
    icon: "📅", tone: "purple", category: "Giao tiếp", grade: 2,
    intro: "Biết đọc thứ và ngày tháng giúp em theo dõi lịch học, ngày sinh nhật và các hoạt động gia đình.",
    points: [
      { title: "Các thứ trong tuần", body: "Một tuần có bảy ngày. Đọc lần lượt từ thứ Hai đến Chủ nhật.", example: "thứ Hai · thứ Ba · thứ Tư · thứ Năm · thứ Sáu · thứ Bảy · Chủ nhật" },
      { title: "Các tháng", body: "Một năm có mười hai tháng; có thể gọi tháng bằng số.", example: "tháng Một · tháng Hai · tháng Ba · … · tháng Mười Hai" },
      { title: "Nói về lịch của em", body: "Đặt câu có tên thứ hoặc tháng.", example: "Thứ Hai em đi học." },
    ],
    check: { question: "Ngày nào đứng sau thứ Hai?", options: ["thứ Ba", "thứ Sáu", "Chủ nhật"], answer: 0, explanation: "Sau thứ Hai là thứ Ba." },
  },
  {
    slug: "mo-ta-nguoi", number: 40, title: "Mô tả người",
    summary: "Chọn từ chỉ đặc điểm và nói câu lịch sự về một người.",
    icon: "👤", tone: "pink", category: "Nói và viết", grade: 5,
    intro: "Khi tả người, em có thể nói về dáng vẻ, mái tóc hoặc việc làm của họ bằng lời thân thiện.",
    points: [
      { title: "Dáng vẻ", body: "Chọn từ phù hợp, tránh chê bai người khác.", example: "cao · thấp · tóc dài · tóc ngắn" },
      { title: "Tính cách, việc làm", body: "Kể điều em quan sát được một cách cụ thể.", example: "vui vẻ · chăm chỉ · hay giúp bạn" },
      { title: "Tả bằng câu", body: "Ghép đặc điểm với tên người để thành câu trọn ý.", example: "Bạn Lan có mái tóc ngắn và rất vui vẻ." },
    ],
    check: { question: "Từ nào chỉ đặc điểm mái tóc?", options: ["tóc dài", "chạy", "quyển sách"], answer: 0, explanation: "Tóc dài là một đặc điểm có thể dùng khi tả người." },
  },
  {
    slug: "danh-tu-dong-tu-tinh-tu", number: 41, title: "Danh từ – Động từ – Tính từ",
    summary: "Phân biệt từ gọi tên, từ chỉ hoạt động và từ chỉ đặc điểm.",
    icon: "🧱", tone: "orange", category: "Kiến thức tiếng Việt", grade: 4,
    intro: "Ba nhóm từ này giúp em hiểu câu và chọn từ phù hợp khi viết. Trước tiên hãy nhìn ý nghĩa của từ.",
    points: [
      { title: "Danh từ", body: "Thường gọi tên người, vật hoặc sự vật.", example: "học sinh · cây · quyển sách" },
      { title: "Động từ", body: "Thường chỉ hoạt động hoặc trạng thái.", example: "đọc · chạy · ngủ" },
      { title: "Tính từ", body: "Thường chỉ đặc điểm, tính chất.", example: "đẹp · cao · xanh" },
    ],
    check: { question: "Từ nào chỉ hoạt động?", options: ["bút", "đọc", "xanh"], answer: 1, explanation: "Đọc là một hoạt động." },
  },
  {
    slug: "dat-cau-hoi", number: 42, title: "Đặt câu hỏi",
    summary: "Tập hỏi bằng ai, gì, ở đâu, khi nào, vì sao, thế nào.",
    icon: "❓", tone: "green", category: "Nói và viết", grade: 3,
    intro: "Khi muốn biết thêm điều gì, em hãy chọn từ hỏi đúng và kết thúc câu bằng dấu hỏi.",
    points: [
      { title: "Hỏi người và vật", body: "Dùng ai cho người, cái gì cho sự vật.", example: "Ai đang đọc sách? · Đây là cái gì?" },
      { title: "Hỏi nơi chốn, thời gian", body: "Dùng ở đâu và khi nào để biết địa điểm, thời điểm.", example: "Em học ở đâu? · Khi nào em đi học?" },
      { title: "Hỏi nguyên nhân, cách thức", body: "Dùng vì sao và thế nào khi muốn hiểu thêm.", example: "Vì sao cây cần nước? · Em làm bài thế nào?" },
    ],
    check: { question: "Muốn hỏi địa điểm, em dùng từ nào?", options: ["ai", "ở đâu", "vì sao"], answer: 1, explanation: "Ở đâu dùng để hỏi về địa điểm." },
  },
  {
    slug: "hoi-thoai-co-ban", number: 43, title: "Hội thoại cơ bản",
    summary: "Chào hỏi, giới thiệu và lắng nghe người đối thoại.",
    icon: "💬", tone: "yellow", category: "Nói và nghe", grade: 2,
    intro: "Một cuộc trò chuyện vui bắt đầu bằng lời chào, câu giới thiệu rõ ràng và sự lắng nghe.",
    points: [
      { title: "Chào hỏi", body: "Chọn lời chào phù hợp với người em gặp.", example: "Em chào cô ạ. · Chào bạn!" },
      { title: "Giới thiệu bản thân", body: "Nói tên và một điều em thích bằng câu ngắn.", example: "Mình tên là An. Mình thích đọc sách." },
      { title: "Đáp lời", body: "Nghe người kia nói hết rồi mới trả lời; có thể hỏi thêm một câu.", example: "Rất vui được gặp bạn. Bạn thích đọc sách gì?" },
    ],
    check: { question: "Câu nào là lời giới thiệu bản thân?", options: ["Mình tên là An.", "Quyển sách ở đâu?", "Trời đang mưa."], answer: 0, explanation: "Mình tên là An là câu tự giới thiệu." },
  },
  {
    slug: "viet-doan-van-ngan", number: 44, title: "Viết đoạn văn ngắn",
    summary: "Viết khoảng năm câu giới thiệu bản thân và đọc lại để sửa.",
    icon: "📝", tone: "blue", category: "Luyện viết", grade: 3,
    intro: "Em sẽ viết một đoạn ngắn bằng những câu của chính mình. Có thể viết tên, lớp, sở thích và điều em muốn chia sẻ.",
    points: [
      { title: "Lập ý", body: "Nghĩ trước: em tên gì, học lớp nào, thích gì, làm gì cùng người thân hoặc bạn bè?", example: "Tên: An · Lớp: 2A · Sở thích: đọc sách" },
      { title: "Viết năm câu", body: "Mỗi câu nói một ý. Viết hoa chữ đầu câu và dùng dấu chấm cuối câu.", example: "Em tên là An. Em học lớp 2A. Em thích đọc sách. Mỗi tối, em đọc truyện cùng mẹ. Em rất vui khi tìm được một câu chuyện hay." },
      { title: "Đọc và sửa", body: "Đọc lại để kiểm tra chữ viết, dấu thanh và câu có đủ ý.", example: "Em thích đọc sách." },
    ],
    check: { question: "Khi viết xong đoạn văn, em nên làm gì?", options: ["Đọc lại và sửa lỗi", "Bỏ dấu chấm", "Viết liền không ngắt câu"], answer: 0, explanation: "Đọc lại giúp em phát hiện và sửa lỗi." },
  },
];

/** Chuỗi Cô Tú đọc ở đầu bài; chỉ thêm dấu chấm khi tiêu đề chưa có dấu kết câu. */
export function lessonIntroSpeech(lesson: Pick<Lesson, "title" | "intro">) {
  return `${lesson.title}${/[.?!]$/.test(lesson.title) ? "" : "."} ${lesson.intro}`;
}

export const storyFullText = (story: NonNullable<Lesson["story"]>) => story.frames.map((frame) => frame.text).join(" ");

/** Mọi chuỗi mà trang bài học gọi `speakVietnamese`; `scripts/prepare-voice.mjs` dùng chính hàm này để sinh giọng đọc. */
export function lessonSpeechLines(lesson: Lesson) {
  const lines = [lessonIntroSpeech(lesson), ...lesson.points.map((point) => point.example)];
  if (lesson.letterCard) {
    lines.push(...lesson.letterCard.letters.map((letter) => letter.say));
    for (const mark of lesson.letterCard.toneMarks ?? []) lines.push(mark.example);
  }
  if (lesson.pictureWords) lines.push(...lesson.pictureWords.words.map((item) => item.word));
  if (lesson.game) lines.push(...lesson.game.options.map((option) => option.word));
  for (const extra of lesson.moreStories ?? []) lines.push(...extra.frames.map((frame) => frame.text), storyFullText(extra));
  if (lesson.findLetter) lines.push(...lesson.findLetter.words.map((item) => item.word));
  if (lesson.story) lines.push(...lesson.story.frames.map((frame) => frame.text), storyFullText(lesson.story));
  return lines;
}
