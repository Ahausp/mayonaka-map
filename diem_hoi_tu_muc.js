/* =====================================================================
   DỮ LIỆU CỦA TRANG "ĐIỂM HỘI TỤ"
   Trang đọc file này mỗi lần mở. Muốn thêm, sửa hay bỏ mục: chỉ sửa ở đây.

   CÁCH GẮN MỤC NHANH
   1. Trên trang, bấm "Gắn mục", điền rồi bấm "Lưu mục", sau đó "Chép mã".
   2. Dán đoạn mã vào ngay dưới dòng "DÁN MỤC MỚI VÀO DƯỚI DÒNG NÀY".
   3. Bấm "Commit changes". Khoảng một, hai phút sau ai mở trang cũng thấy.

   MỖI MỤC GỒM
     id     tên ngắn, không dấu, không trùng (dùng cho đường dẫn #muc=...)
     mach   mục thuộc mạch nào (xem MACH ở dưới)
     chap   số chap; bỏ trống ("") nếu là chuyện chưa xảy ra
     moc    chữ ngắn thay cho số chap khi chưa có chap, ví dụ "Trước đại học"
     trang  trang truyện để đối chiếu, ví dụ "17–18"
     loai   "truyen" = thấy trên trang truyện   "doc"  = cách đọc, diễn giải
            "doan"   = dự đoán                  "phan" = phản biện, bằng chứng ngược
     ten    tên mục
     tom    nội dung; xuống dòng bằng \n
     bac    điều gì sẽ bác bỏ mục này (không bắt buộc)
     ket    chỉ cho dự đoán: "cho" = đang chờ, "dung" = đã đúng, "sai" = đã sai
     lk     đường dẫn bài viết đầy đủ (Notion, Facebook, trang khác)
     lkTen  chữ hiện trên đường dẫn
   ===================================================================== */

/* Chap mới nhất đã đọc. Đổi số này khi có chap mới: vạch "hiện tại" sẽ tự dời. */
window.CHAP_MOI_NHAT = 141;

/* Các mạch, theo thứ tự từ trên xuống. Thêm mạch mới: thêm một dòng. */
window.MACH = [
  { id: "lagrange", ten: "Điểm Lagrange",    mau: "#f0d264", ta: "Ai đứng ở điểm nào quanh Mặt Trăng, đọc từ hình vẽ của Rikka ở chap 105 và lời Apollo ở chap 107.", lk: "https://ahausp.github.io/langrage_point/", lkTen: "Mở mô phỏng điểm Lagrange" },
  { id: "phuongan", ten: "Bốn phương án",    mau: "#5cc8e6", ta: "Bốn cách NASA từng tính để lên Mặt Trăng, đặt cạnh cách bốn cô gái đi tới Arisu và tới nghề của mình.", lk: "https://ahausp.github.io/Apollo-mission/", lkTen: "Mở mô phỏng bốn phương án" },
  { id: "vokich",   ten: "As You Like It",   mau: "#f2a65a", ta: "Vở kịch câu lạc bộ đọc ở chap 60–69, và khả năng cả bộ truyện đang đi theo năm hồi của nó.", lk: "https://app.notion.com/p/3df6029a753480de9975ef6f5ca99a78", lkTen: "Đọc bài về vở kịch lớn" },
  { id: "vo",       ten: "Người vợ",         mau: "#ff8fa3", ta: "Các cảnh cưới và cảnh tương lai. Mạch này được tìm trước, vì manh mối về cô dâu khó chia đều cho cả bốn người.", lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc bài về Apollo và người vợ" },
  { id: "apollo",   ten: "Ai là Apollo",     mau: "#d99bf2", ta: "Manh mối trực tiếp về danh tính Apollo, gồm cả những manh mối đang chỉ sang cô gái khác.", lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc bài về Apollo và người vợ" },
  { id: "sunghiep", ten: "Sự nghiệp ba cô",  mau: "#6fd08c", ta: "Đường lên chuyên nghiệp của Nene, Rikka và Iko, cùng chỗ đứng của Shinobu bên cạnh ba arc đó.", lk: "https://app.notion.com/p/3df6029a753480ae9d98f2a8a2fb8c63", lkTen: "Đọc bài về arc sự nghiệp" }
];

/* Điểm cuối, nơi các mạch gặp nhau */
window.DIEM_CUOI = {
  ten: "Điểm hội tụ",
  ngan: "Phương án được chọn, cô dâu và Apollo là cùng một người?",
  tom: "Nếu cách đọc này đúng, ba câu hỏi lớn của truyện có chung một câu trả lời.",
  ve: [
    { ten: "Phương án được chọn là LOR, tức Shinobu", tu: "Bốn phương án" },
    { ten: "Cô dâu trong ảnh cưới là Shinobu", tu: "Người vợ và As You Like It" },
    { ten: "Apollo và cô dâu là một người", tu: "Ba điểm neo: chap 5, 114 và 141" }
  ],
  neuSai: [
    "Apollo là một cô gái khác: phép ghép mỗi cô với một phương án vẫn đứng riêng được, nhưng kết luận Arisu chọn Shinobu phải bỏ.",
    "Apollo và người vợ là hai người tách biệt: tiền đề của cả trang này sụp."
  ],
  lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc lập luận đầy đủ"
};

window.MUC = [
  /* ↓↓↓ DÁN MỤC MỚI VÀO DƯỚI DÒNG NÀY ↓↓↓ */


  /* ---------- Điểm Lagrange ---------- */
  { id: "rikka-ve-5-diem", mach: "lagrange", chap: 105, loai: "truyen", ten: "Rikka vẽ năm điểm Lagrange",
    tom: "Rikka dùng cành cây vẽ sơ đồ để ví cả nhóm như các điểm cân bằng lực. Lúc cô vẽ, cả bốn cô đều ngồi đó, nên cành cây ở chap 107 không tự chỉ ra ai.",
    lk: "https://ahausp.github.io/langrage_point/#chap=105", lkTen: "Xem trên mô phỏng" },
  { id: "bon-diem-bon-co", mach: "lagrange", chap: 107, trang: "17–18", loai: "truyen", ten: "Bốn điểm là bốn cô, L3 là Arisu",
    tom: "Đứng trước hình vẽ đó, Apollo nói: nếu bốn điểm này là chúng mình (「この4つの点が私たちだとしたら」), thì điểm khuất không nhìn thấy được là Arisu.",
    lk: "https://app.notion.com/p/3ca6029a753480eb9f14eb027a4453a3", lkTen: "Đọc bài phân tích vị trí đứng" },
  { id: "shinobu-l1", mach: "lagrange", chap: 107, loai: "doc", ten: "Chỗ còn lại cho Shinobu là L1",
    tom: "Rikka ở L5, Nene ở L4, Iko ở L2 thì quanh Mặt Trăng chỉ còn L1. Đó cũng là điểm bị che khuất đối diện Arisu, chỗ của Apollo trong cảnh này. Đây là phép loại trừ, chưa có cảnh nào vẽ riêng Shinobu ở L1.",
    bac: "Truyện đặt Shinobu ở một điểm khác, hoặc vị trí của một trong ba cô kia thay đổi.",
    lk: "https://ahausp.github.io/langrage_point/#chap=107", lkTen: "Xem trên mô phỏng" },
  { id: "apollo-l1", mach: "lagrange", chap: 116, loai: "doc", ten: "Apollo tỏ tình ở L1",
    tom: "Apollo xác nhận những câu “I love you” cuối buổi phát thanh chỉ dành cho Arisu. Chỗ đứng trong khung hình ứng với L1. Nếu coi cây đèn giao thông giữa hai người như thiên thể chắn ở giữa thì thành L3.",
    lk: "https://app.notion.com/p/3ca6029a753480fa8343fa3b2e37e715", lkTen: "Đọc bài Lagrange của Apollo" },

  /* ---------- Bốn phương án ---------- */
  { id: "chap50-bon-phuong-an", mach: "phuongan", chap: 50, trang: "19", loai: "truyen", ten: "Có bốn phương án, Rikka chỉ gọi tên ba",
    tom: "Rikka kể ban đầu có bốn cách lên Mặt Trăng nhưng chỉ một được chọn, rồi tả ba cách: bay bằng nhiều tên lửa, một mình ôm hết mà bay, và hai tên lửa riêng gặp lại trong vũ trụ. Cách thứ tư, ghép nối trên bề mặt, không được nhắc.",
    lk: "https://app.notion.com/p/3eb6029a753481d9b15eee6b4cbd04c1", lkTen: "Đọc sơ đồ ghép ban đầu" },
  { id: "nene-lsr", mach: "phuongan", chap: 126, loai: "doc", ten: "Nene được tiếp sức tại chỗ (LSR)",
    tom: "Cả nhóm dựng sẵn một buổi phát thanh thật để Nene quay bài dự thi, giống tàu hàng đáp trước rồi tiếp nhiên liệu ngay trên bề mặt. Đây là mắt xích mỏng nhất, vì LSR không được gọi tên ở chap 50.",
    lk: "https://app.notion.com/p/4156029a7534809d8548cb5138becd76", lkTen: "Đọc Arc Nene" },
  { id: "shinobu-duoi-theo", mach: "phuongan", chap: 131, trang: "20", loai: "doc", ten: "Tách ra, đuổi theo, gặp lại (LOR)",
    tom: "Sô-cô-la bị quên, Arisu rời đi, Shinobu chạy theo và trao ngoài khung tranh. Người đọc chỉ biết việc đã xong khi thấy hộp thứ tư trên bàn. Trong bốn cô, chỉ Shinobu trao quà theo trình tự tách rồi gặp lại.",
    bac: "Sự nghiệp của Shinobu về sau lại do cả câu lạc bộ xúm vào giải quyết như ba cô kia.",
    lk: "https://app.notion.com/p/3e96029a753481bf98a0f6b80a61ca7c", lkTen: "Đọc bốn cách tặng sô-cô-la" },
  { id: "rikka-eor", mach: "phuongan", chap: 133, loai: "doc", ten: "Rikka gom nhiều mảnh nhỏ (EOR)",
    tom: "Không bán nổi vé một mình, Rikka được cả nhóm tách ra nhiều nơi bán hộ và hết vé trong một ngày. Arisu chỉ điều phối. Chính Rikka ở chap 50 gọi cách này là bay bằng nhiều tên lửa.",
    lk: "https://app.notion.com/p/4156029a7534805abcb1e1cb53572a01", lkTen: "Đọc Arc Rikka" },
  { id: "iko-da", mach: "phuongan", chap: 140, trang: "6–9", loai: "doc", ten: "Iko tự gánh một mình (DA)",
    tom: "Ba cô kia chỉ đóng giả anti-fan để Iko luyện, không góp gì vào bài thi thật. Cô nhắm thẳng BLUE-BOX, không qua chặng trung gian.",
    bac: "Kết quả vòng 2 do Ao, Arisu hoặc câu lạc bộ định đoạt thay vì Iko.",
    lk: "https://app.notion.com/p/4316029a75348105a0e6f17349014f8e", lkTen: "Đọc Arc Iko" },
  { id: "iko-vong-2", mach: "phuongan", chap: 142, loai: "doan", ket: "cho", ten: "Iko tự lực ở vòng 2",
    tom: "Vòng 2 bắt đầu từ chap 142, khi Iko chưa biết gì về chuyện giữa Arisu và Ao. Nếu phép ghép với Direct Ascent đúng, kết quả phải do chính màn thể hiện của cô quyết định.",
    bac: "Ao, Arisu hoặc câu lạc bộ can thiệp trực tiếp vào kết quả.",
    lk: "https://app.notion.com/p/4316029a75348105a0e6f17349014f8e", lkTen: "Đọc Arc Iko" },
  { id: "chon-truoc-dai-hoc", mach: "phuongan", chap: "", moc: "Trước đại học", loai: "doan", ket: "cho", ten: "Arisu chọn trước khi vào đại học",
    tom: "NASA chốt LOR năm 1962, trước khi có chuyến bay nào. Tương tự, lựa chọn của Arisu nhiều khả năng lộ rõ trước khi cậu và Shinobu vào đại học.",
    lk: "https://app.notion.com/p/3eb6029a753481d9b15eee6b4cbd04c1", lkTen: "Đọc sơ đồ ghép ban đầu" },

  /* ---------- As You Like It ---------- */
  { id: "ba-cau-the-mo", mach: "vokich", chap: 67, trang: "6–7", loai: "truyen", ten: "Ba câu thề cưới bị làm mờ",
    tom: "Chap 67 có bốn lần chữ mờ. Lần đầu là câu đã nói rõ ở chap 66. Ba lần còn lại lấy từ Hồi 5 cảnh 4 của vở kịch, cảnh đám cưới thật, và trước đó chưa nhân vật nào nói ra.",
    lk: "https://app.notion.com/p/3d56029a753480c396c7c0d20b035862", lkTen: "Đọc bài về cú ad-lib" },
  { id: "escher-itamae", mach: "vokich", chap: 131, trang: "10–11", loai: "truyen", ten: "Thính giả Escher Itamae là Shinobu",
    tom: "Radio đọc tin nhắn của 〈エッシャー板前〉. Arisu buột miệng 「俺この人 好きなんだよ」 (tôi thích người này) mà không biết đó là Shinobu đang ngồi cạnh. Cô đáp hộ rằng chắc cô ấy cũng thích cậu rồi, như Rosalind nói về mình dưới lốt Ganymede.",
    lk: "https://app.notion.com/p/3e56029a753481568f53e9588f8bd8f3", lkTen: "Đọc bài về chap 131" },
  { id: "cau-hat-mo", mach: "vokich", chap: 133, loai: "truyen", ten: "Câu hát chap 17 quay lại dưới dạng chữ mờ",
    tom: "Câu Rikka hát rõ ở chap 17 xuất hiện lại ở chap 133 và bị làm mờ. Đây là trường hợp đối chứng cho quy tắc: câu đã nói rõ một lần, khi quay lại ở thời điểm khác thì bị mờ.",
    lk: "https://app.notion.com/p/3d56029a753480c396c7c0d20b035862", lkTen: "Đọc bài về cú ad-lib" },
  { id: "lo-ten-escher", mach: "vokich", chap: "", moc: "Lộ tên thật", loai: "doan", ket: "cho", ten: "Arisu biết Escher Itamae là Shinobu",
    tom: "Ứng với Hồi 5, khi Rosalind bỏ lốt Ganymede.",
    bac: "Danh tính này lộ ra như một chi tiết hài thoáng qua, quan hệ hai người không đổi gì.",
    lk: "https://app.notion.com/p/3e56029a753481568f53e9588f8bd8f3", lkTen: "Đọc bài về chap 131" },
  { id: "ba-cau-the-ro", mach: "vokich", chap: "", moc: "Lễ cưới", loai: "doan", ket: "cho", ten: "Ba câu thề được nói rõ ở một lễ cưới thật",
    tom: "Theo quy tắc chữ mờ, ba câu ở chap 67 phải có một lần được nói rõ. Trước chap 67 không có, nên lần đó nằm ở tương lai.",
    bac: "Một nhân vật khác nói rõ ba câu này, hoặc truyện kết thúc mà chúng không quay lại.",
    lk: "https://app.notion.com/p/3d56029a753480c396c7c0d20b035862", lkTen: "Đọc bài về cú ad-lib" },

  /* ---------- Người vợ ---------- */
  { id: "anh-cuoi", mach: "vo", chap: 5, trang: "21–22", loai: "truyen", ten: "Ảnh cưới thiếu mặt cô dâu",
    tom: "Trong buổi phát sóng cuối, Apollo ngồi ở căn phòng có ảnh cưới của Arisu. Phần đầu cô dâu bị xóa trắng. Buổi phát khép lại bằng câu 「愛してるよ 山吹くん」.",
    lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc ba điểm neo" },
  { id: "nguoi-ra-don", mach: "vo", chap: 66, trang: "17–20", loai: "truyen", ten: "Người đội mũ rơm ra đón Arisu",
    tom: "Khung hình cắt từ gương mặt Shinobu trong buổi đọc kịch sang Arisu trưởng thành vừa về nước. Người phỏng vấn hỏi có phải vợ cậu cũng quen ở câu lạc bộ phát thanh không, cậu né. Cuối chap, một phụ nữ đội mũ rơm, quay lưng về phía người đọc, ra đón cậu.",
    lk: "https://app.notion.com/p/3d76029a7534803a8ee7f593db9ca5bc", lkTen: "Đọc bài về chap 66" },
  { id: "mu-rom-chap-88", mach: "vo", chap: 88, trang: "10", loai: "doc", ten: "Shinobu cải trang bằng mũ rơm",
    tom: "Ở Osaka, Shinobu đội đúng kiểu mũ mà người ra đón ở chap 66 đã đội.",
    lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc các manh mối người vợ" },
  { id: "manh-moi-cuoi-khac", mach: "vo", chap: 90, loai: "phan", ten: "Rikka và Nene cũng có manh mối cưới",
    tom: "Rikka hôn má Arisu ở lễ hội văn hóa (chap 68), khớp với lời Arisu ở chap 66 về nụ hôn đầu. Nene có chi tiết 「婚姻色」, màu mùa kết đôi của loài cá, ở thủy cung chap 90. Hai chi tiết này cần được đặt cạnh nhánh Shinobu, không bỏ qua.",
    lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc các manh mối người vợ" },
  { id: "honeymoon", mach: "vo", chap: 114, trang: "9", loai: "truyen", ten: "Apollo giải thích chữ honeymoon",
    tom: "Apollo nói về nguồn gốc chữ honeymoon, bên cạnh khung hình vẽ nhẫn cưới, rồi thêm rằng mình cũng muốn thật ngọt ngào bên người mình thích.",
    lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc ba điểm neo" },
  { id: "may-ghi-am", mach: "vo", chap: 127, trang: "19–20", loai: "truyen", ten: "Chiếc máy ghi âm của người ở rất xa",
    tom: "Cảnh tương lai: Shinobu vẫn giữ chiếc máy ghi âm có giọng của “người quan trọng”, người đang ở một nơi rất xa.",
    lk: "https://app.notion.com/p/3f76029a753481b5a14add23203d009c", lkTen: "Đọc bài Shinobu và LOR tương lai" },
  { id: "mu-rom-la-shinobu", mach: "vo", chap: "", moc: "Về nước", loai: "doan", ket: "cho", ten: "Người đội mũ rơm là vợ Arisu, và là Shinobu",
    tom: "Ghép chap 66 (người ra đón), chap 88 (chiếc mũ) và chap 127 (người ở xa) thành một cuộc tách ra rồi gặp lại.",
    bac: "Gương mặt cô dâu lộ ra là một người khác.",
    lk: "https://app.notion.com/p/3f76029a753481b5a14add23203d009c", lkTen: "Đọc bài Shinobu và LOR tương lai" },

  /* ---------- Ai là Apollo ---------- */
  { id: "nguoi-ngoai-cua", mach: "apollo", chap: 13, trang: "20", loai: "phan", ten: "Có người khác đứng ngoài cửa",
    tom: "Shinobu ngồi trong phòng cầm một đầu điện thoại dây, đầu kia có người khác lên tiếng muốn tỏ tình. Nếu người đó là Apollo thì Shinobu bị loại. Đây là điểm vướng lớn nhất của cả lập luận.",
    lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc phần nhân vật ngoài cửa" },
  { id: "loi-bi-cat-ngang", mach: "apollo", chap: 16, trang: "11–12", loai: "truyen", ten: "Lời thú nhận bị cắt ngang",
    tom: "Shinobu xin lỗi Arisu vì đã nói dối, vừa nhắc tới lúc tỏ tình hộ thì bị cắt ngang. Đến chap 141 bí mật này vẫn chưa được kể nốt.",
    lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc phần nhân vật ngoài cửa" },
  { id: "chia-deu-bon-co", mach: "apollo", chap: 19, loai: "truyen", ten: "Manh mối được chia đều cho bốn cô",
    tom: "Màu trắng về Shinobu, thú bông về Iko, takoyaki về Nene, ban nhạc về Rikka. Vì chia đều như vậy, tìm Apollo trực tiếp khó hơn tìm người vợ.",
    lk: "https://app.notion.com/p/3df6029a753480de9975ef6f5ca99a78", lkTen: "Đọc phần chap 19" },
  { id: "viewer-2-la-ao", mach: "apollo", chap: 140, loai: "doan", ket: "dung", ten: "Viewer 2 là Ao Momotose",
    tom: "Viết sau chap 140: Ao biết tên Arisu và biết chương trình radio. Chap 141 xác nhận cô chính là lượt xem thứ hai của đoạn video ở chap 116.",
    lk: "https://app.notion.com/p/4316029a7534814087e1d7517f86a698", lkTen: "Đọc bài Viewer 2 và Ao" },
  { id: "tinh-cam-khong-doi", mach: "apollo", chap: 141, trang: "9", loai: "truyen", ten: "Tình cảm của Arisu với Apollo không đổi",
    tom: "Arisu nói đến giờ tình cảm của mình vẫn không thay đổi: 「今でも 俺の思いは変わらないからだ」. Nếu Apollo và người vợ là hai người, truyện phải giải thích vì sao cậu buông được tình cảm này.",
    lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc ba điểm neo" },
  { id: "ao-tin-la-iko", mach: "apollo", chap: 141, trang: "18–20", loai: "phan", ten: "Ao tin Iko là Apollo",
    tom: "Ao nhớ lại Apollo từng kể các nghề có thể theo, rồi nhìn Iko và nghĩ Apollo cũng chọn làm VTuber như mình. Đây là manh mối rất mạnh cho Iko. Chỗ hở: tất cả chỉ là suy nghĩ của Ao, và danh sách nghề ở chap 1 có đủ nghề của cả bốn cô.",
    lk: "https://app.notion.com/p/4316029a7534814087e1d7517f86a698", lkTen: "Đọc bài Viewer 2 và Ao" },
  { id: "ke-not-chap-16", mach: "apollo", chap: "", moc: "Kể nốt chap 16", loai: "doan", ket: "cho", ten: "Shinobu kể nốt bí mật ở chap 16",
    tom: "Dự đoán: lúc tỏ tình hộ, Shinobu đã nói lòng mình thay cho lời của người nhờ. Khi đó người đứng ngoài cửa ở chap 13 không phải là Apollo.",
    bac: "Truyện xác nhận Apollo là Iko, Rikka hoặc Nene.",
    lk: "https://app.notion.com/p/3ca6029a75348050b5e1f1b91bfde22a", lkTen: "Đọc các mốc dự đoán" },

  /* ---------- Sự nghiệp ba cô ---------- */
  { id: "nene-vong-video", mach: "sunghiep", chap: 126, trang: "8–11", loai: "truyen", ten: "Nene qua vòng video nhờ có người giúp",
    tom: "Arisu ghi công Shinobu: 「雨月のおかげで」. Shinobu còn giúp soạn tài liệu cho vòng cuối.",
    lk: "https://app.notion.com/p/3eb6029a75348140888fe1a98eae75e8", lkTen: "Đọc bài Shinobu trong arc sụp đổ" },
  { id: "khong-buong-tay", mach: "sunghiep", chap: 132, loai: "truyen", ten: "Shinobu không buông tay Rikka",
    tom: "Rikka có gạt tay ra, Shinobu cũng không buông. Trong ba arc sự nghiệp, cô là người ở lại giữ những người khác.",
    lk: "https://app.notion.com/p/3eb6029a75348140888fe1a98eae75e8", lkTen: "Đọc bài Shinobu trong arc sụp đổ" },
  { id: "rikka-debut", mach: "sunghiep", chap: 138, loai: "truyen", ten: "Ban nhạc của Rikka được nhận debut",
    tom: "Buổi pre-debut mở đầu ảm đạm, bùng lên ở bài cuối khi Aiko bước vào, và ban nhạc được chấp nhận.",
    lk: "https://app.notion.com/p/4156029a7534805abcb1e1cb53572a01", lkTen: "Đọc Arc Rikka" },
  { id: "iko-qua-vong-1", mach: "sunghiep", chap: 140, trang: "17", loai: "truyen", ten: "Iko qua vòng 1 nhờ Ao âm thầm giúp",
    tom: "Tóm tắt đầu chap ghi Iko qua vòng 1 mà “chẳng hiểu vì sao”. Khi Arisu hỏi thẳng, Ao thừa nhận mình đã giúp.",
    lk: "https://app.notion.com/p/4316029a75348105a0e6f17349014f8e", lkTen: "Đọc Arc Iko" },
  { id: "ket-qua-sat-nhau", mach: "sunghiep", chap: "", moc: "Kết quả vòng cuối", loai: "doan", ket: "cho", ten: "Kết quả của Nene và Iko rơi sát nhau",
    tom: "Nene đã thi vòng cuối và đang chờ, Iko sắp vào vòng 2. Dự đoán hai kết quả đến gần như cùng lúc, và thành công nhờ người khác giúp khó đứng vững ở cửa cuối.",
    lk: "https://app.notion.com/p/3df6029a753480ae9d98f2a8a2fb8c63", lkTen: "Đọc bài về arc sự nghiệp" }
];
