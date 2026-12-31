const lessons = [
    {
        "word": "男性",
        "reading": "だんせい",
        "meaning": "nam giới; đàn ông",
        "before": "理想の",
        "after": "と結婚する。",
        "translation": "Kết hôn với người đàn ông lý tưởng."
    },
    {
        "word": "女性",
        "reading": "じょせい",
        "meaning": "nữ giới; phụ nữ",
        "before": "あの",
        "after": "はだれですか。",
        "translation": "Người phụ nữ kia là ai?"
    },
    {
        "word": "高齢",
        "reading": "こうれい",
        "meaning": "tuổi cao; cao tuổi",
        "before": "祖母は",
        "after": "だが、まだとても元気だ。",
        "translation": "Bà tôi đã cao tuổi nhưng vẫn còn rất khỏe."
    },
    {
        "word": "年上",
        "reading": "としうえ",
        "meaning": "lớn tuổi hơn",
        "before": "彼女は私より三つ",
        "after": "だ。",
        "translation": "Cô ấy lớn hơn tôi ba tuổi."
    },
    {
        "word": "目上",
        "reading": "めうえ",
        "meaning": "người bề trên; người có địa vị cao hơn",
        "before": "",
        "after": "の人には敬語で話したほうがいい。",
        "translation": "Nên nói chuyện bằng kính ngữ với người bề trên."
    },
    {
        "word": "先輩",
        "reading": "せんぱい",
        "meaning": "tiền bối; người đi trước",
        "before": "田中さんと私は同じ年だが、職場では彼のほうが",
        "after": "だ。",
        "translation": "Tôi và anh Tanaka bằng tuổi nhau, nhưng ở nơi làm việc anh ấy là tiền bối của tôi."
    },
    {
        "word": "後輩",
        "reading": "こうはい",
        "meaning": "hậu bối; người đi sau",
        "before": "",
        "after": "",
        "translation": ""
    },
    {
        "word": "上司",
        "reading": "じょうし",
        "meaning": "cấp trên; sếp",
        "before": "",
        "after": "に相談してから決定する。",
        "translation": "Tôi sẽ trao đổi với cấp trên rồi mới quyết định."
    },
    {
        "word": "相手",
        "reading": "あいて",
        "meaning": "đối phương; người đối diện; đối tác",
        "before": "今度の試合の",
        "after": "は強そうだ。",
        "translation": "Đối thủ của trận đấu lần này có vẻ mạnh."
    },
    {
        "word": "知り合い",
        "reading": "しりあい",
        "meaning": "người quen",
        "before": "",
        "after": "に息子の写真を見せる。",
        "translation": "Tôi cho người quen xem ảnh con trai mình."
    },
    {
        "word": "友人",
        "reading": "ゆうじん",
        "meaning": "bạn bè; bạn",
        "before": "学生時代の",
        "after": "です。",
        "translation": "Đó là người bạn của tôi từ thời sinh viên."
    },
    {
        "word": "仲",
        "reading": "なか",
        "meaning": "mối quan hệ; tình cảm giữa người với người",
        "before": "私は山本さんと",
        "after": "がいい。",
        "translation": "Tôi có quan hệ rất tốt với anh Yamamoto."
    },
    {
        "word": "生年月日",
        "reading": "せいねんがっぴ",
        "meaning": "ngày tháng năm sinh",
        "before": "書類に",
        "after": "を記入する。",
        "translation": "Điền ngày tháng năm sinh vào giấy tờ."
    },
    {
        "word": "誕生",
        "reading": "たんじょう",
        "meaning": "sự ra đời; sự sinh ra",
        "before": "新しい命の",
        "after": "を祝う。",
        "translation": "Chúc mừng sự ra đời của một sinh mệnh mới."
    },
    {
        "word": "年",
        "reading": "とし",
        "meaning": "năm; tuổi",
        "before": "",
        "after": "の初めに１年の計画を立てる。",
        "translation": "Vào đầu năm, tôi lập kế hoạch cho cả năm."
    },
    {
        "word": "出身",
        "reading": "しゅっしん",
        "meaning": "quê quán; xuất thân",
        "before": "ご",
        "after": "はどちらですか。",
        "translation": "Quê của bạn ở đâu?"
    },
    {
        "word": "故郷",
        "reading": "こきょう",
        "meaning": "quê hương; quê nhà",
        "before": "仕事が忙しくて、もう何年も",
        "after": "に帰っていない。",
        "translation": "Công việc bận rộn nên đã nhiều năm rồi tôi chưa về quê."
    },
    {
        "word": "成長",
        "reading": "せいちょう",
        "meaning": "sự trưởng thành; phát triển",
        "before": "子どもの",
        "after": "を喜ぶ。",
        "translation": "Vui mừng trước sự trưởng thành của con trẻ."
    },
    {
        "word": "成人",
        "reading": "せいじん",
        "meaning": "người trưởng thành; thành niên",
        "before": "日本では二十歳以上の人を",
        "after": "という。",
        "translation": "Ở Nhật Bản, người từ 20 tuổi trở lên được gọi là người trưởng thành."
    },
    {
        "word": "合格",
        "reading": "ごうかく",
        "meaning": "đỗ; trúng tuyển",
        "before": "入学試験に",
        "after": "する。",
        "translation": "Đỗ kỳ thi tuyển sinh."
    },
    {
        "word": "進学",
        "reading": "しんがく",
        "meaning": "học lên; vào học bậc cao hơn",
        "before": "子どもの",
        "after": "について考える。",
        "translation": "Suy nghĩ về việc học lên bậc cao hơn của con."
    },
    {
        "word": "退学",
        "reading": "たいがく",
        "meaning": "thôi học; bỏ học",
        "before": "病気で大学を",
        "after": "した。",
        "translation": "Tôi đã phải thôi học đại học vì bệnh."
    },
    {
        "word": "就職",
        "reading": "しゅうしょく",
        "meaning": "xin được việc; đi làm",
        "before": "会社に",
        "after": "する。",
        "translation": "Bắt đầu làm việc tại công ty."
    },
    {
        "word": "退職",
        "reading": "たいしょく",
        "meaning": "nghỉ việc; thôi việc",
        "before": "長年勤めた会社を",
        "after": "した。",
        "translation": "Tôi đã nghỉ việc ở công ty mà mình làm việc lâu năm."
    },
    {
        "word": "失業",
        "reading": "しつぎょう",
        "meaning": "thất nghiệp",
        "before": "会社が倒産して",
        "after": "した。",
        "translation": "Công ty phá sản nên tôi thất nghiệp."
    },
    {
        "word": "残業",
        "reading": "ざんぎょう",
        "meaning": "làm thêm giờ; tăng ca",
        "before": "",
        "after": "が多くて疲れた。",
        "translation": "Tôi mệt vì phải làm thêm giờ quá nhiều."
    },
    {
        "word": "生活",
        "reading": "せいかつ",
        "meaning": "cuộc sống; sinh hoạt",
        "before": "健康的な",
        "after": "を送る。",
        "translation": "Có một cuộc sống lành mạnh."
    },
    {
        "word": "通勤",
        "reading": "つうきん",
        "meaning": "đi làm hằng ngày; đi làm (từ nhà đến nơi làm việc)",
        "before": "私は毎日１時間かけて",
        "after": "している。",
        "translation": "Tôi mất một tiếng mỗi ngày để đi làm."
    },
    {
        "word": "学歴",
        "reading": "がくれき",
        "meaning": "học vấn; trình độ học vấn",
        "before": "",
        "after": "が高くても、実力があるかどうかはわからない。",
        "translation": "Dù có học vấn cao cũng không thể biết được người đó có năng lực thực sự hay không."
    },
    {
        "word": "給料",
        "reading": "きゅうりょう",
        "meaning": "tiền lương",
        "before": "会社から",
        "after": "をもらう。",
        "translation": "Nhận lương từ công ty."
    },
    {
        "word": "面接",
        "reading": "めんせつ",
        "meaning": "phỏng vấn",
        "before": "きょう、会社の人との",
        "after": "がある。",
        "translation": "Hôm nay tôi có buổi phỏng vấn với người của công ty."
    },
    {
        "word": "休憩",
        "reading": "きゅうけい",
        "meaning": "nghỉ giải lao; nghỉ ngơi",
        "before": "ではここで、10分間の",
        "after": "です。",
        "translation": "Vậy chúng ta nghỉ giải lao 10 phút tại đây."
    },
    {
        "word": "観光",
        "reading": "かんこう",
        "meaning": "tham quan; du lịch ngắm cảnh",
        "before": "京都を",
        "after": "してまわった。",
        "translation": "Tôi đã đi tham quan khắp Kyoto."
    },
    {
        "word": "帰国",
        "reading": "きこく",
        "meaning": "về nước",
        "before": "今度の正月には",
        "after": "するつもりだ。",
        "translation": "Tôi dự định sẽ về nước vào dịp Tết năm nay."
    },
    {
        "word": "帰省",
        "reading": "きせい",
        "meaning": "về quê (thăm gia đình)",
        "before": "お盆にはふるさとに",
        "after": "する日本人が多い。",
        "translation": "Có nhiều người Nhật về quê vào dịp lễ Obon."
    },
    {
        "word": "帰宅",
        "reading": "きたく",
        "meaning": "về nhà",
        "before": "毎日忙しくて",
        "after": "が遅い。",
        "translation": "Ngày nào tôi cũng bận nên về nhà muộn."
    },
    {
        "word": "参加",
        "reading": "さんか",
        "meaning": "tham gia",
        "before": "ボランティア活動に",
        "after": "する。",
        "translation": "Tham gia hoạt động tình nguyện."
    },
    {
        "word": "出席",
        "reading": "しゅっせき",
        "meaning": "tham dự; có mặt",
        "before": "ミーティングに",
        "after": "する。",
        "translation": "Tham dự cuộc họp."
    },
    {
        "word": "欠席",
        "reading": "けっせき",
        "meaning": "vắng mặt; nghỉ (buổi học/cuộc họp)",
        "before": "授業を",
        "after": "する。",
        "translation": "Nghỉ học; vắng mặt trong buổi học."
    },
    {
        "word": "遅刻",
        "reading": "ちこく",
        "meaning": "đến muộn; trễ giờ",
        "before": "面接では１分の",
        "after": "も許されない。",
        "translation": "Trong buổi phỏng vấn, đến muộn dù chỉ một phút cũng không được chấp nhận."
    },
    {
        "word": "化粧",
        "reading": "けしょう",
        "meaning": "trang điểm",
        "before": "あなたは毎日、お",
        "after": "に何分ぐらいかけていますか。",
        "translation": "Mỗi ngày bạn dành khoảng bao nhiêu phút để trang điểm?"
    },
    {
        "word": "計算",
        "reading": "けいさん",
        "meaning": "tính toán; phép tính",
        "before": "旅行にいくらかかるか",
        "after": "する。",
        "translation": "Tính xem chuyến đi tốn bao nhiêu tiền."
    },
    {
        "word": "計画",
        "reading": "けいかく",
        "meaning": "kế hoạch; lập kế hoạch",
        "before": "来年の",
        "after": "を立てる。",
        "translation": "Lập kế hoạch cho năm sau."
    },
    {
        "word": "成功",
        "reading": "せいこう",
        "meaning": "thành công",
        "before": "実験に",
        "after": "する。",
        "translation": "Thành công trong thí nghiệm."
    },
    {
        "word": "失敗",
        "reading": "しっぱい",
        "meaning": "thất bại; sai lầm",
        "before": "このパソコンを買ったのは",
        "after": "だった。",
        "translation": "Mua chiếc máy tính này đúng là một sai lầm."
    },
    {
        "word": "準備",
        "reading": "じゅんび",
        "meaning": "chuẩn bị",
        "before": "引っ越しの",
        "after": "が終わった。",
        "translation": "Việc chuẩn bị chuyển nhà đã xong."
    },
    {
        "word": "整理",
        "reading": "せいり",
        "meaning": "sắp xếp; chỉnh lý",
        "before": "勉強の前に机の上を",
        "after": "する。",
        "translation": "Sắp xếp mặt bàn trước khi học."
    },
    {
        "word": "注文",
        "reading": "ちゅうもん",
        "meaning": "gọi món; đặt hàng",
        "before": "喫茶店でコーヒーを",
        "after": "する。",
        "translation": "Gọi cà phê ở quán."
    },
    {
        "word": "貯金",
        "reading": "ちょきん",
        "meaning": "tiết kiệm tiền; khoản tiền tiết kiệm",
        "before": "銀行にボーナスを",
        "after": "する。",
        "translation": "Gửi tiền thưởng vào ngân hàng để tiết kiệm."
    },
    {
        "word": "徹夜",
        "reading": "てつや",
        "meaning": "thức trắng đêm",
        "before": "",
        "after": "で勉強する。",
        "translation": "Thức trắng đêm để học."
    },
    {
        "word": "引っ越し",
        "reading": "ひっこし",
        "meaning": "chuyển nhà",
        "before": "東京から横浜へ",
        "after": "する。",
        "translation": "Chuyển nhà từ Tokyo đến Yokohama."
    },
    {
        "word": "身長",
        "reading": "しんちょう",
        "meaning": "chiều cao (cơ thể)",
        "before": "姉は",
        "after": "が高い。",
        "translation": "Chị gái tôi cao."
    },
    {
        "word": "体重",
        "reading": "たいじゅう",
        "meaning": "cân nặng; trọng lượng cơ thể",
        "before": "私の",
        "after": "は60キロだ。",
        "translation": "Cân nặng của tôi là 60 kg."
    },
    {
        "word": "けが",
        "reading": "けが",
        "meaning": "vết thương; chấn thương",
        "before": "転んで足に",
        "after": "をした。",
        "translation": "Tôi bị thương ở chân do ngã."
    },
    {
        "word": "会",
        "reading": "かい",
        "meaning": "buổi gặp mặt; buổi tiệc; hội",
        "before": "忘年",
        "after": "を開く。",
        "translation": "Tổ chức tiệc tất niên."
    },
    {
        "word": "趣味",
        "reading": "しゅみ",
        "meaning": "sở thích; thú vui",
        "before": "",
        "after": "は読書です。",
        "translation": "Sở thích của tôi là đọc sách."
    },
    {
        "word": "興味",
        "reading": "きょうみ",
        "meaning": "sự quan tâm; hứng thú",
        "before": "私は歴史に",
        "after": "がある。",
        "translation": "Tôi có hứng thú với lịch sử."
    },
    {
        "word": "思い出",
        "reading": "おもいで",
        "meaning": "kỷ niệm; hồi ức",
        "before": "日本で富士山に登ったのは、いい",
        "after": "だ。",
        "translation": "Việc leo núi Phú Sĩ ở Nhật là một kỷ niệm đẹp."
    },
    {
        "word": "冗談",
        "reading": "じょうだん",
        "meaning": "lời nói đùa; chuyện đùa",
        "before": "",
        "after": "を言ったら、みんなが笑いだした。",
        "translation": "Khi tôi nói đùa, mọi người đều bật cười."
    },
    {
        "word": "目的",
        "reading": "もくてき",
        "meaning": "mục đích",
        "before": "日本に来た",
        "after": "は大学への入学だ。",
        "translation": "Mục đích tôi đến Nhật là nhập học đại học."
    },
    {
        "word": "約束",
        "reading": "やくそく",
        "meaning": "lời hứa; cuộc hẹn",
        "before": "彼と結婚の",
        "after": "をした。",
        "translation": "Tôi đã hứa sẽ kết hôn với anh ấy."
    },
    {
        "word": "おしゃべり",
        "reading": "おしゃべり",
        "meaning": "tán gẫu; nói chuyện phiếm",
        "before": "授業中に隣の人と",
        "after": "していて、先生に叱られた。",
        "translation": "Trong giờ học, tôi mải tán gẫu với người bên cạnh nên bị giáo viên mắng."
    },
    {
        "word": "遠慮",
        "reading": "えんりょ",
        "meaning": "ngại ngùng; giữ ý; khách sáo",
        "before": "",
        "after": "しないで食べてください。",
        "translation": "Xin đừng khách sáo, cứ ăn đi."
    },
    {
        "word": "我慢",
        "reading": "がまん",
        "meaning": "chịu đựng; nhẫn nhịn",
        "before": "痛くても",
        "after": "する。",
        "translation": "Dù đau cũng phải chịu đựng."
    },
    {
        "word": "迷惑",
        "reading": "めいわく",
        "meaning": "phiền toái; làm phiền",
        "before": "人に",
        "after": "をかけてはいけない。",
        "translation": "Không được gây phiền toái cho người khác."
    },
    {
        "word": "希望",
        "reading": "きぼう",
        "meaning": "hy vọng; mong muốn",
        "before": "私はふるさとでの就職を",
        "after": "している。",
        "translation": "Tôi mong muốn được làm việc tại quê nhà."
    },
    {
        "word": "夢",
        "reading": "ゆめ",
        "meaning": "giấc mơ; ước mơ",
        "before": "きのう、こわい",
        "after": "を見た。",
        "translation": "Hôm qua tôi đã gặp một cơn ác mộng."
    },
    {
        "word": "賛成",
        "reading": "さんせい",
        "meaning": "tán thành; đồng ý",
        "before": "私はその提案に",
        "after": "だ。",
        "translation": "Tôi tán thành đề xuất đó."
    },
    {
        "word": "反対",
        "reading": "はんたい",
        "meaning": "phản đối; trái ngược",
        "before": "彼の意見には",
        "after": "だ。",
        "translation": "Tôi phản đối ý kiến của anh ấy."
    },
    {
        "word": "想像",
        "reading": "そうぞう",
        "meaning": "tưởng tượng",
        "before": "100年後の未来を",
        "after": "する。",
        "translation": "Tưởng tượng về tương lai 100 năm sau."
    },
    {
        "word": "努力",
        "reading": "どりょく",
        "meaning": "nỗ lực; cố gắng",
        "before": "一生懸命、",
        "after": "をする。",
        "translation": "Nỗ lực hết mình."
    },
    {
        "word": "太陽",
        "reading": "たいよう",
        "meaning": "mặt trời",
        "before": "",
        "after": "が昇って、暖かくなった。",
        "translation": "Mặt trời mọc lên và trời trở nên ấm áp."
    },
    {
        "word": "地球",
        "reading": "ちきゅう",
        "meaning": "Trái Đất",
        "before": "",
        "after": "の環境が悪化している。",
        "translation": "Môi trường Trái Đất đang xấu đi."
    },
    {
        "word": "温度",
        "reading": "おんど",
        "meaning": "nhiệt độ",
        "before": "",
        "after": "を測る。",
        "translation": "Đo nhiệt độ."
    },
    {
        "word": "湿度",
        "reading": "しつど",
        "meaning": "độ ẩm",
        "before": "今年の夏は特に",
        "after": "が高い。",
        "translation": "Mùa hè năm nay độ ẩm đặc biệt cao."
    },
    {
        "word": "湿気",
        "reading": "しっけ",
        "meaning": "hơi ẩm; độ ẩm trong không khí",
        "before": "日本の夏は",
        "after": "が多い。",
        "translation": "Mùa hè ở Nhật Bản có nhiều hơi ẩm."
    },
    {
        "word": "梅雨",
        "reading": "つゆ",
        "meaning": "mùa mưa (đầu hè ở Nhật Bản)",
        "before": "6月から7月は",
        "after": "の時期だ。",
        "translation": "Từ tháng 6 đến tháng 7 là mùa mưa."
    },
    {
        "word": "かび",
        "reading": "かび",
        "meaning": "nấm mốc",
        "before": "梅雨の時期は",
        "after": "が生えやすい。",
        "translation": "Vào mùa mưa, nấm mốc dễ phát triển."
    },
    {
        "word": "暖房",
        "reading": "だんぼう",
        "meaning": "máy/sự sưởi ấm; hệ thống sưởi",
        "before": "寒いので",
        "after": "をつける。",
        "translation": "Vì trời lạnh nên bật máy sưởi."
    },
    {
        "word": "皮",
        "reading": "かわ",
        "meaning": "vỏ; da",
        "before": "りんごの",
        "after": "をむいて食べる。",
        "translation": "Gọt vỏ táo rồi ăn."
    },
    {
        "word": "缶",
        "reading": "かん",
        "meaning": "lon; hộp kim loại",
        "before": "お菓子を",
        "after": "に入れて保存する。",
        "translation": "Cho bánh kẹo vào hộp thiếc để bảo quản."
    },
    {
        "word": "画面",
        "reading": "がめん",
        "meaning": "màn hình",
        "before": "パソコンの",
        "after": "をずっと見ていると、目が疲れる。",
        "translation": "Nhìn màn hình máy tính liên tục sẽ khiến mắt mỏi."
    },
    {
        "word": "番組",
        "reading": "ばんぐみ",
        "meaning": "chương trình (truyền hình/phát thanh)",
        "before": "テレビの",
        "after": "を見る。",
        "translation": "Xem chương trình truyền hình."
    },
    {
        "word": "記事",
        "reading": "きじ",
        "meaning": "bài báo; bài viết",
        "before": "この",
        "after": "によると、日本に住む外国人が増えているそうだ。",
        "translation": "Theo bài báo này, số người nước ngoài sống ở Nhật đang tăng lên."
    },
    {
        "word": "近所",
        "reading": "きんじょ",
        "meaning": "vùng lân cận; hàng xóm",
        "before": "私はよく",
        "after": "の公園を散歩する。",
        "translation": "Tôi thường đi dạo ở công viên gần nhà."
    },
    {
        "word": "警察",
        "reading": "けいさつ",
        "meaning": "cảnh sát",
        "before": "自転車を盗まれたので、",
        "after": "に届けた。",
        "translation": "Vì bị mất trộm xe đạp nên tôi đã trình báo cảnh sát."
    },
    {
        "word": "犯人",
        "reading": "はんにん",
        "meaning": "thủ phạm; tội phạm",
        "before": "事件の",
        "after": "をつかまえる。",
        "translation": "Bắt thủ phạm của vụ án."
    },
    {
        "word": "小銭",
        "reading": "こぜに",
        "meaning": "tiền lẻ",
        "before": "バスに乗ってから",
        "after": "がないことに気がつき、とても困った。",
        "translation": "Sau khi lên xe buýt, tôi mới nhận ra mình không có tiền lẻ nên rất lúng túng."
    },
    {
        "word": "ごちそう",
        "reading": "ごちそう",
        "meaning": "món ăn thịnh soạn; chiêu đãi",
        "before": "家族みんなで",
        "after": "を食べて、父の誕生日を祝った。",
        "translation": "Cả gia đình cùng ăn một bữa thịnh soạn và chúc mừng sinh nhật bố."
    },
    {
        "word": "作者",
        "reading": "さくしゃ",
        "meaning": "tác giả (người sáng tác)",
        "before": "「ハムレット」の",
        "after": "はシェイクスピアです。",
        "translation": "Tác giả của “Hamlet” là Shakespeare."
    },
    {
        "word": "作品",
        "reading": "さくひん",
        "meaning": "tác phẩm",
        "before": "学生の",
        "after": "をロビーに展示する。",
        "translation": "Trưng bày tác phẩm của sinh viên ở sảnh."
    },
    {
        "word": "制服",
        "reading": "せいふく",
        "meaning": "đồng phục",
        "before": "日本の中学校には",
        "after": "のある学校が多い。",
        "translation": "Ở Nhật Bản, nhiều trường trung học cơ sở có đồng phục."
    },
    {
        "word": "洗剤",
        "reading": "せんざい",
        "meaning": "chất tẩy rửa; bột/nước giặt rửa",
        "before": "",
        "after": "で皿を洗う。",
        "translation": "Rửa bát bằng chất tẩy rửa."
    },
    {
        "word": "底",
        "reading": "そこ",
        "meaning": "đáy; phần dưới cùng",
        "before": "くつの",
        "after": "に穴があく。",
        "translation": "Đế giày bị thủng một lỗ."
    },
    {
        "word": "地下",
        "reading": "ちか",
        "meaning": "dưới lòng đất; tầng hầm",
        "before": "大都市は",
        "after": "の開発が進んでいる。",
        "translation": "Việc phát triển các công trình dưới lòng đất ở những thành phố lớn đang tiến triển."
    },
    {
        "word": "寺",
        "reading": "てら",
        "meaning": "chùa; ngôi chùa Phật giáo",
        "before": "",
        "after": "にお参りする。",
        "translation": "Đến chùa lễ Phật."
    },
    {
        "word": "道路",
        "reading": "どうろ",
        "meaning": "đường sá; con đường",
        "before": "",
        "after": "が込む。",
        "translation": "Đường bị tắc nghẽn."
    },
    {
        "word": "坂",
        "reading": "さか",
        "meaning": "con dốc; dốc đường",
        "before": "",
        "after": "を下る。",
        "translation": "Đi xuống dốc."
    },
    {
        "word": "煙",
        "reading": "けむり",
        "meaning": "khói",
        "before": "火事のときは、",
        "after": "に注意して逃げてください。",
        "translation": "Khi có hỏa hoạn, hãy chú ý khói và chạy thoát ra ngoài."
    },
    {
        "word": "灰",
        "reading": "はい",
        "meaning": "tro",
        "before": "たばこの",
        "after": "。",
        "translation": "Tro thuốc lá."
    },
    {
        "word": "判",
        "reading": "はん",
        "meaning": "con dấu; dấu xác nhận",
        "before": "書類に",
        "after": "を押す。",
        "translation": "Đóng dấu lên giấy tờ."
    },
    {
        "word": "名刺",
        "reading": "めいし",
        "meaning": "danh thiếp",
        "before": "",
        "after": "を交換する。",
        "translation": "Trao đổi danh thiếp."
    },
    {
        "word": "免許",
        "reading": "めんきょ",
        "meaning": "giấy phép; chứng chỉ hành nghề",
        "before": "レストランを開くには、調理師の",
        "after": "が必要だ。",
        "translation": "Để mở nhà hàng thì cần có giấy phép/chứng chỉ đầu bếp."
    },
    {
        "word": "多く",
        "reading": "おおく",
        "meaning": "nhiều; phần lớn",
        "before": "オリンピックには",
        "after": "の国が参加した。",
        "translation": "Nhiều quốc gia đã tham gia Thế vận hội."
    },
    {
        "word": "前半",
        "reading": "ぜんはん",
        "meaning": "nửa đầu; phần đầu",
        "before": "映画の",
        "after": "は退屈だったが、後半はおもしろかった。",
        "translation": "Nửa đầu bộ phim khá nhàm chán, nhưng nửa sau thì thú vị."
    },
    {
        "word": "後半",
        "reading": "こうはん",
        "meaning": "nửa sau; phần sau",
        "before": "映画の前半は退屈だったが、",
        "after": "はおもしろかった。",
        "translation": "Nửa đầu bộ phim khá nhàm chán, nhưng nửa sau thì thú vị."
    },
    {
        "word": "最高",
        "reading": "さいこう",
        "meaning": "cao nhất; tuyệt nhất",
        "before": "この店はきのう、開店以来",
        "after": "の売り上げを記録した。",
        "translation": "Hôm qua cửa hàng này ghi nhận doanh thu cao nhất kể từ khi khai trương."
    },
    {
        "word": "最低",
        "reading": "さいてい",
        "meaning": "thấp nhất; tệ nhất",
        "before": "クラスで",
        "after": "の点を取ってしまった。",
        "translation": "Tôi đã bị điểm thấp nhất lớp."
    },
    {
        "word": "最初",
        "reading": "さいしょ",
        "meaning": "đầu tiên; ban đầu",
        "before": "",
        "after": "にひらがなを、次にカタカナを勉強した。",
        "translation": "Đầu tiên tôi học hiragana, sau đó học katakana."
    },
    {
        "word": "最後",
        "reading": "さいご",
        "meaning": "cuối cùng; sau cùng",
        "before": "あとから来た人は列の",
        "after": "に並んでください。",
        "translation": "Những người đến sau vui lòng xếp ở cuối hàng."
    },
    {
        "word": "自動",
        "reading": "じどう",
        "meaning": "tự động",
        "before": "このドアは",
        "after": "だから、手で開けなくてもいい。",
        "translation": "Cánh cửa này tự động nên không cần dùng tay mở."
    },
    {
        "word": "種類",
        "reading": "しゅるい",
        "meaning": "loại; chủng loại",
        "before": "形容詞には２",
        "after": "ある。",
        "translation": "Có hai loại tính từ."
    },
    {
        "word": "性格",
        "reading": "せいかく",
        "meaning": "tính cách",
        "before": "あの人は",
        "after": "がいいので、みんなに好かれている。",
        "translation": "Người đó có tính cách tốt nên được mọi người yêu quý."
    },
    {
        "word": "性質",
        "reading": "せいしつ",
        "meaning": "tính chất; bản chất; đặc tính",
        "before": "羊はおとなしい",
        "after": "の動物だ。",
        "translation": "Cừu là loài động vật có tính tình hiền lành."
    },
    {
        "word": "順番",
        "reading": "じゅんばん",
        "meaning": "thứ tự; lượt",
        "before": "発表の",
        "after": "を決める。",
        "translation": "Quyết định thứ tự thuyết trình."
    },
    {
        "word": "番",
        "reading": "ばん",
        "meaning": "lượt; phiên; đến lượt",
        "before": "次は私の",
        "after": "だ。",
        "translation": "Tiếp theo là lượt của tôi."
    },
    {
        "word": "方法",
        "reading": "ほうほう",
        "meaning": "phương pháp; cách thức",
        "before": "いろいろな",
        "after": "を試す。",
        "translation": "Thử nhiều phương pháp khác nhau."
    },
    {
        "word": "製品",
        "reading": "せいひん",
        "meaning": "sản phẩm; hàng hóa được sản xuất",
        "before": "完成した",
        "after": "を検査する。",
        "translation": "Kiểm tra sản phẩm đã hoàn thành."
    },
    {
        "word": "値上がり",
        "reading": "ねあがり",
        "meaning": "sự tăng giá",
        "before": "食料品の",
        "after": "。",
        "translation": "Việc giá thực phẩm tăng lên."
    },
    {
        "word": "生",
        "reading": "なま",
        "meaning": "tươi; sống; chưa qua chế biến",
        "before": "",
        "after": "の魚を食べる。",
        "translation": "Ăn cá sống."
    },
    {
        "word": "渇く",
        "reading": "かわく",
        "meaning": "khát; khô (cổ họng)",
        "before": "のどが",
        "after": "いた。",
        "translation": "Tôi khát nước."
    },
    {
        "word": "嗅ぐ",
        "reading": "かぐ",
        "meaning": "ngửi",
        "before": "においを",
        "after": "。",
        "translation": "Ngửi mùi."
    },
    {
        "word": "叩く",
        "reading": "たたく",
        "meaning": "đập; gõ; vỗ",
        "before": "子どものおしりを",
        "after": "。",
        "translation": "Vỗ vào mông đứa trẻ."
    },
    {
        "word": "殴る",
        "reading": "なぐる",
        "meaning": "đấm; đánh",
        "before": "彼は怒ると",
        "after": "ったりけったりする。",
        "translation": "Khi nổi giận, anh ấy đấm đá lung tung."
    },
    {
        "word": "蹴る",
        "reading": "ける",
        "meaning": "đá",
        "before": "ボールを",
        "after": "。",
        "translation": "Đá quả bóng."
    },
    {
        "word": "抱く",
        "reading": "だく",
        "meaning": "ôm;抱 lấy",
        "before": "子どもを両手でしっかりと",
        "after": "。",
        "translation": "Ôm đứa trẻ thật chặt bằng cả hai tay."
    },
    {
        "word": "倒れる",
        "reading": "たおれる",
        "meaning": "đổ; ngã; gục",
        "before": "台風で木が",
        "after": "た。",
        "translation": "Cây bị đổ do bão."
    },
    {
        "word": "倒す",
        "reading": "たおす",
        "meaning": "làm đổ; đánh bại",
        "before": "花びんを",
        "after": "して割ってしまった。",
        "translation": "Tôi làm đổ chiếc bình hoa và khiến nó vỡ."
    },
    {
        "word": "起きる／起こる",
        "reading": "おきる／おこる",
        "meaning": "thức dậy; xảy ra",
        "before": "きょうは８時に起き",
        "after": "た。",
        "translation": "Hôm nay tôi thức dậy lúc 8 giờ."
    },
    {
        "word": "起こす",
        "reading": "おこす",
        "meaning": "đánh thức; làm thức dậy; gây ra",
        "before": "うちの子は朝",
        "after": "してもなかなか起きない。",
        "translation": "Buổi sáng dù tôi đánh thức con ở nhà nhưng nó vẫn mãi không dậy."
    },
    {
        "word": "尋ねる",
        "reading": "たずねる",
        "meaning": "hỏi; hỏi thăm",
        "before": "駅員に市役所までの道を",
        "after": "た。",
        "translation": "Tôi hỏi nhân viên nhà ga đường đến tòa thị chính."
    },
    {
        "word": "呼ぶ",
        "reading": "よぶ",
        "meaning": "gọi; mời; gọi tên",
        "before": "タクシーを",
        "after": "。",
        "translation": "Gọi taxi."
    },
    {
        "word": "叫ぶ",
        "reading": "さけぶ",
        "meaning": "la hét; kêu lên",
        "before": "大声で",
        "after": "んだが、相手は気づかずに行ってしまった。",
        "translation": "Tôi đã hét lớn nhưng người kia không nhận ra và cứ thế đi mất."
    },
    {
        "word": "黙る",
        "reading": "だまる",
        "meaning": "im lặng; nín thinh",
        "before": "授業中",
        "after": "って教室を出てはいけない。",
        "translation": "Không được im lặng rồi tự ý rời khỏi lớp trong giờ học."
    },
    {
        "word": "飼う",
        "reading": "かう",
        "meaning": "nuôi (động vật)",
        "before": "猫かペットを",
        "after": "いたいと思っている。",
        "translation": "Tôi muốn nuôi mèo hoặc một con thú cưng."
    },
    {
        "word": "数える",
        "reading": "かぞえる",
        "meaning": "đếm",
        "before": "数を",
        "after": "る。",
        "translation": "Đếm số lượng."
    },
    {
        "word": "乾く",
        "reading": "かわく",
        "meaning": "khô; khô ráo",
        "before": "外に干した洗濯物はすぐに",
        "after": "いた。",
        "translation": "Quần áo đem phơi bên ngoài đã khô ngay."
    },
    {
        "word": "乾かす",
        "reading": "かわかす",
        "meaning": "làm khô; hong khô",
        "before": "ドライヤーでぬれた髪を",
        "after": "した。",
        "translation": "Tôi dùng máy sấy để làm khô tóc ướt."
    },
    {
        "word": "畳む",
        "reading": "たたむ",
        "meaning": "gấp (quần áo, đồ vật)",
        "before": "洗濯物を",
        "after": "む。",
        "translation": "Gấp quần áo đã giặt."
    },
    {
        "word": "誘う",
        "reading": "さそう",
        "meaning": "rủ; mời",
        "before": "友だちを",
        "after": "って映画を見に行った。",
        "translation": "Tôi rủ bạn đi xem phim."
    },
    {
        "word": "おごる／奢る",
        "reading": "おごる",
        "meaning": "đãi; trả tiền cho người khác",
        "before": "きのうは後輩に",
        "after": "った。",
        "translation": "Hôm qua tôi đã đãi đàn em."
    },
    {
        "word": "預かる",
        "reading": "あずかる",
        "meaning": "trông nom; nhận giữ hộ",
        "before": "旅行に行く友だちから犬を",
        "after": "ることになった。",
        "translation": "Tôi sẽ trông chó giúp người bạn đi du lịch."
    },
    {
        "word": "預ける",
        "reading": "あずける",
        "meaning": "gửi; giao cho giữ hộ",
        "before": "保育園に子どもを",
        "after": "て働く。",
        "translation": "Gửi con ở nhà trẻ rồi đi làm."
    },
    {
        "word": "決まる",
        "reading": "きまる",
        "meaning": "được quyết định; được định đoạt",
        "before": "旅行の行き先は北海道に",
        "after": "った。",
        "translation": "Điểm đến của chuyến du lịch đã được quyết định là Hokkaido."
    },
    {
        "word": "決める",
        "reading": "きめる",
        "meaning": "quyết định; định ra",
        "before": "朝はパンにコーヒーと",
        "after": "めている。",
        "translation": "Tôi đã quyết định buổi sáng sẽ ăn bánh mì và uống cà phê."
    },
    {
        "word": "写る",
        "reading": "うつる",
        "meaning": "được chụp; hiện lên trong ảnh",
        "before": "このカメラは暗いところでもよく",
        "after": "る。",
        "translation": "Máy ảnh này chụp khá rõ ngay cả ở nơi tối."
    },
    {
        "word": "写す",
        "reading": "うつす",
        "meaning": "chụp; sao chép; chép lại",
        "before": "黒板の字をノートに",
        "after": "した。",
        "translation": "Tôi chép chữ trên bảng vào vở."
    },
    {
        "word": "思い出す",
        "reading": "おもいだす",
        "meaning": "nhớ lại; hồi tưởng",
        "before": "最近、人の名前がなかなか",
        "after": "せない。",
        "translation": "Gần đây tôi khó nhớ lại tên người khác."
    },
    {
        "word": "教わる",
        "reading": "おそわる",
        "meaning": "được dạy; học từ (ai)",
        "before": "この料理の作り方は母から",
        "after": "りました。",
        "translation": "Tôi đã học cách nấu món này từ mẹ."
    },
    {
        "word": "申し込む",
        "reading": "もうしこむ",
        "meaning": "đăng ký; nộp đơn; ngỏ lời",
        "before": "パーティーに参加を",
        "after": "し込む。",
        "translation": "Đăng ký tham gia bữa tiệc."
    },
    {
        "word": "断る",
        "reading": "ことわる",
        "meaning": "từ chối",
        "before": "頼まれた仕事を",
        "after": "った。",
        "translation": "Tôi đã từ chối công việc được nhờ."
    },
    {
        "word": "見つかる",
        "reading": "みつかる",
        "meaning": "được tìm thấy; bị phát hiện",
        "before": "なくなったと思っていた指輪が、ソファーの下で",
        "after": "かった。",
        "translation": "Chiếc nhẫn tôi tưởng đã mất được tìm thấy dưới ghế sofa."
    },
    {
        "word": "見つける",
        "reading": "みつける",
        "meaning": "tìm thấy; phát hiện",
        "before": "なくなったと思っていた指輪を、ソファーの下で",
        "after": "けた。",
        "translation": "Tôi tìm thấy chiếc nhẫn mà mình tưởng đã mất ở dưới ghế sofa."
    },
    {
        "word": "つかまる",
        "reading": "つかまる",
        "meaning": "bám vào; nắm lấy; bị bắt",
        "before": "電車で立っているときはいつもつり革に",
        "after": "まっている。",
        "translation": "Khi đứng trên tàu điện, tôi luôn bám vào quai treo."
    },
    {
        "word": "捕まえる",
        "reading": "つかまえる",
        "meaning": "bắt; tóm lấy",
        "before": "警察が泥棒を",
        "after": "まえた。",
        "translation": "Cảnh sát đã bắt tên trộm."
    },
    {
        "word": "乗る",
        "reading": "のる",
        "meaning": "lên (xe); đi (phương tiện)",
        "before": "通学で、電車に",
        "after": "って学校に通っている。",
        "translation": "Tôi đi học bằng tàu điện."
    },
    {
        "word": "乗せる",
        "reading": "のせる",
        "meaning": "cho lên xe; chở",
        "before": "子どもを車に",
        "after": "せて、学校まで送って行った。",
        "translation": "Tôi cho con lên xe rồi đưa đến trường."
    },
    {
        "word": "降りる／下りる",
        "reading": "おりる",
        "meaning": "xuống (xe); đi xuống",
        "before": "電車を",
        "after": "りる。",
        "translation": "Xuống tàu điện."
    },
    {
        "word": "降ろす／下ろす",
        "reading": "おろす",
        "meaning": "cho xuống; hạ xuống; rút (tiền)",
        "before": "「あの建物の前で",
        "after": "ろしてください。」",
        "translation": "“Xin hãy cho tôi xuống trước tòa nhà kia.”"
    },
    {
        "word": "直る",
        "reading": "なおる",
        "meaning": "được sửa; được khắc phục; khỏi (tật)",
        "before": "こわれたパソコンが",
        "after": "った。",
        "translation": "Chiếc máy tính bị hỏng đã được sửa xong."
    },
    {
        "word": "直す",
        "reading": "なおす",
        "meaning": "sửa; chỉnh lại",
        "before": "こわれた時計を",
        "after": "す。",
        "translation": "Sửa chiếc đồng hồ bị hỏng."
    },
    {
        "word": "治る",
        "reading": "なおる",
        "meaning": "khỏi bệnh; lành (vết thương)",
        "before": "なかなか頭痛が",
        "after": "らない。",
        "translation": "Cơn đau đầu mãi vẫn không khỏi."
    },
    {
        "word": "治す",
        "reading": "なおす",
        "meaning": "chữa trị; chữa khỏi",
        "before": "よく休んで早くかぜを",
        "after": "してください。",
        "translation": "Hãy nghỉ ngơi đầy đủ và nhanh chóng chữa khỏi cảm lạnh."
    },
    {
        "word": "亡くなる",
        "reading": "なくなる",
        "meaning": "qua đời; mất",
        "before": "社長が90歳で",
        "after": "くなった。",
        "translation": "Giám đốc đã qua đời ở tuổi 90."
    },
    {
        "word": "亡くす",
        "reading": "なくす",
        "meaning": "mất (người thân); mất đi",
        "before": "彼は子どものとき、父親を",
        "after": "くした。",
        "translation": "Anh ấy mất cha khi còn nhỏ."
    },
    {
        "word": "生まれる",
        "reading": "うまれる",
        "meaning": "được sinh ra; chào đời",
        "before": "先月子どもが",
        "after": "まれた。",
        "translation": "Tháng trước một em bé đã chào đời."
    },
    {
        "word": "産む／生む",
        "reading": "うむ",
        "meaning": "sinh con; tạo ra; sản sinh",
        "before": "妻が元気な女の子を",
        "after": "んだ。",
        "translation": "Vợ tôi đã sinh một bé gái khỏe mạnh."
    },
    {
        "word": "出会う",
        "reading": "であう",
        "meaning": "gặp gỡ; tình cờ gặp",
        "before": "駅で留学時代の友人に偶然",
        "after": "った。",
        "translation": "Tôi tình cờ gặp người bạn thời du học ở nhà ga."
    },
    {
        "word": "訪ねる",
        "reading": "たずねる",
        "meaning": "đến thăm; ghé thăm",
        "before": "友人の家を",
        "after": "ねた。",
        "translation": "Tôi đã đến thăm nhà bạn."
    },
    {
        "word": "付き合う",
        "reading": "つきあう",
        "meaning": "qua lại; giao du; hẹn hò",
        "before": "彼らは",
        "after": "き合って５年目に結婚した。",
        "translation": "Họ kết hôn sau năm năm hẹn hò."
    },
    {
        "word": "効く",
        "reading": "きく",
        "meaning": "có tác dụng; có hiệu quả",
        "before": "この薬は頭痛によく",
        "after": "く。",
        "translation": "Thuốc này có tác dụng tốt với chứng đau đầu."
    },
    {
        "word": "流行る",
        "reading": "はやる",
        "meaning": "thịnh hành; phổ biến; đang có dịch",
        "before": "この冬は赤い靴が",
        "after": "やっている。",
        "translation": "Mùa đông này giày đỏ đang thịnh hành."
    },
    {
        "word": "経つ",
        "reading": "たつ",
        "meaning": "trôi qua; qua (thời gian)",
        "before": "日本へ来てから10年が",
        "after": "った。",
        "translation": "Đã 10 năm trôi qua kể từ khi tôi đến Nhật."
    },
    {
        "word": "間に合う",
        "reading": "まにあう",
        "meaning": "kịp; đúng giờ; đủ để đáp ứng",
        "before": "駅から走って、なんとか授業に",
        "after": "に合った。",
        "translation": "Tôi chạy từ nhà ga và cuối cùng cũng kịp giờ học."
    },
    {
        "word": "間に合わせる",
        "reading": "まにあわせる",
        "meaning": "xoay xở cho kịp; hoàn thành đúng hạn",
        "before": "レポートを、がんばって締め切りに",
        "after": "に合わせた。",
        "translation": "Tôi đã cố gắng xoay xở để hoàn thành báo cáo đúng hạn."
    },
    {
        "word": "通う",
        "reading": "かよう",
        "meaning": "đi đi về về thường xuyên; theo học; lui tới",
        "before": "毎週ピアノのレッスンに",
        "after": "よっている。",
        "translation": "Tôi đến lớp piano mỗi tuần."
    },
    {
        "word": "込む",
        "reading": "こむ",
        "meaning": "đông đúc; chật kín",
        "before": "電車が",
        "after": "む。",
        "translation": "Tàu điện đông đúc."
    },
    {
        "word": "すれ違う",
        "reading": "すれちがう",
        "meaning": "đi lướt qua nhau; tránh nhau khi đi ngược chiều",
        "before": "この道はせまいので、自動車が",
        "after": "うのは大変だ。",
        "translation": "Con đường này hẹp nên ô tô rất khó tránh nhau khi đi ngược chiều."
    },
    {
        "word": "掛かる",
        "reading": "かかる",
        "meaning": "tốn (thời gian/tiền); mắc vào; phủ lên",
        "before": "この調理には時間と費用が",
        "after": "かる。",
        "translation": "Việc chế biến này tốn thời gian và chi phí."
    },
    {
        "word": "掛ける",
        "reading": "かける",
        "meaning": "rưới; phủ; treo; nhân (toán học)",
        "before": "料理にしょうゆを",
        "after": "けて食べる。",
        "translation": "Rưới nước tương lên món ăn rồi ăn."
    },
    {
        "word": "動く",
        "reading": "うごく",
        "meaning": "chuyển động; hoạt động; di chuyển",
        "before": "スイッチを入れても機械が",
        "after": "かない。",
        "translation": "Dù bật công tắc nhưng máy vẫn không hoạt động."
    },
    {
        "word": "動かす",
        "reading": "うごかす",
        "meaning": "di chuyển; làm cho hoạt động; lay động",
        "before": "ひどいけがをして、体を",
        "after": "かすこともできない。",
        "translation": "Tôi bị thương nặng đến mức không thể cử động cơ thể."
    },
    {
        "word": "離れる",
        "reading": "はなれる",
        "meaning": "rời xa; cách xa; tách khỏi",
        "before": "今、家族と",
        "after": "れて暮らしている。",
        "translation": "Hiện tại tôi đang sống xa gia đình."
    },
    {
        "word": "離す",
        "reading": "はなす",
        "meaning": "tách ra; buông ra; rời tay",
        "before": "子どもと歩くときは、手を",
        "after": "さないようにしている。",
        "translation": "Khi đi bộ cùng trẻ nhỏ, tôi cố gắng không buông tay chúng."
    },
    {
        "word": "ぶつかる",
        "reading": "ぶつかる",
        "meaning": "va vào; đâm vào; xung đột",
        "before": "道で自転車に",
        "after": "かってけがをした。",
        "translation": "Tôi bị thương vì va vào xe đạp trên đường."
    },
    {
        "word": "ぶつける",
        "reading": "ぶつける",
        "meaning": "làm va đập; đập vào",
        "before": "運転していて、車を電柱に",
        "after": "つけてしまった。",
        "translation": "Khi đang lái xe, tôi đã đâm xe vào cột điện."
    },
    {
        "word": "こぼれる",
        "reading": "こぼれる",
        "meaning": "bị đổ; tràn ra; rơi vãi",
        "before": "手が震えてお茶が",
        "after": "ぼれてしまった。",
        "translation": "Tay tôi run khiến trà bị đổ ra ngoài."
    },
    {
        "word": "こぼす",
        "reading": "こぼす",
        "meaning": "làm đổ; làm rơi vãi",
        "before": "コップを倒して水を",
        "after": "ぼしてしまった。",
        "translation": "Tôi làm đổ cốc và khiến nước tràn ra."
    },
    {
        "word": "拭く",
        "reading": "ふく",
        "meaning": "lau; chùi; lau khô",
        "before": "汗を",
        "after": "く。",
        "translation": "Lau mồ hôi."
    },
    {
        "word": "片付く",
        "reading": "かたづく",
        "meaning": "được dọn dẹp; được giải quyết xong",
        "before": "大掃除をして、やっと部屋が",
        "after": "たづいた。",
        "translation": "Sau khi tổng vệ sinh, cuối cùng căn phòng cũng đã được dọn dẹp xong."
    },
    {
        "word": "片付ける",
        "reading": "かたづける",
        "meaning": "dọn dẹp; thu xếp; giải quyết",
        "before": "机の上を",
        "after": "たづける。",
        "translation": "Dọn dẹp mặt bàn."
    },
    {
        "word": "包む",
        "reading": "つつむ",
        "meaning": "gói; bọc",
        "before": "プレゼントをきれいな紙で",
        "after": "む。",
        "translation": "Gói quà bằng giấy đẹp."
    },
    {
        "word": "張る",
        "reading": "はる",
        "meaning": "dán; căng; giăng",
        "before": "壁にポスターを",
        "after": "る。",
        "translation": "Dán áp phích lên tường."
    },
    {
        "word": "無くなる",
        "reading": "なくなる",
        "meaning": "bị mất; biến mất; hết",
        "before": "部屋のかぎが",
        "after": "くなってしまった。",
        "translation": "Chìa khóa phòng đã bị mất."
    },
    {
        "word": "無くす",
        "reading": "なくす",
        "meaning": "làm mất; đánh mất",
        "before": "パスポートを",
        "after": "くして困っている。",
        "translation": "Tôi làm mất hộ chiếu và đang rất khổ sở."
    },
    {
        "word": "足りる",
        "reading": "たりる",
        "meaning": "đủ; vừa đủ",
        "before": "この収入では生活するのに全然",
        "after": "りない。",
        "translation": "Với mức thu nhập này thì hoàn toàn không đủ để sinh sống."
    },
    {
        "word": "残る",
        "reading": "のこる",
        "meaning": "còn lại; sót lại",
        "before": "料理を作りすぎて、たくさん",
        "after": "ってしまった。",
        "translation": "Tôi nấu quá nhiều món ăn nên còn thừa lại rất nhiều."
    },
    {
        "word": "残す",
        "reading": "のこす",
        "meaning": "để lại; bỏ thừa; lưu lại",
        "before": "ごはんを",
        "after": "こしてしまった。",
        "translation": "Tôi đã ăn thừa cơm."
    },
    {
        "word": "腐る",
        "reading": "くさる",
        "meaning": "bị hỏng; ôi thiu; thối rữa",
        "before": "",
        "after": "ったものを食べて、おなかを壊してしまった。",
        "translation": "Tôi ăn phải đồ ôi thiu nên bị đau bụng."
    },
    {
        "word": "むける",
        "reading": "むける",
        "meaning": "bong ra; tróc ra; lột ra",
        "before": "海で日焼けをして、背中の皮が",
        "after": "けた。",
        "translation": "Tôi bị cháy nắng ở biển nên da lưng bị bong ra."
    },
    {
        "word": "むく",
        "reading": "むく",
        "meaning": "gọt; lột vỏ",
        "before": "物の皮を",
        "after": "く。",
        "translation": "Gọt vỏ đồ vật/thực phẩm."
    },
    {
        "word": "滑る",
        "reading": "すべる",
        "meaning": "trượt; trơn; trượt ngã",
        "before": "新しいスケート場はきれいで、楽しく",
        "after": "べることができた。",
        "translation": "Sân trượt băng mới rất đẹp nên tôi đã có thể trượt băng vui vẻ."
    },
    {
        "word": "積もる",
        "reading": "つもる",
        "meaning": "tích tụ; chất đống; phủ đầy (tuyết/bụi)",
        "before": "きのう降った雪が",
        "after": "もっている。",
        "translation": "Tuyết rơi hôm qua đang phủ thành lớp."
    },
    {
        "word": "積む",
        "reading": "つむ",
        "meaning": "chất lên; xếp chồng; tích lũy",
        "before": "車に荷物を",
        "after": "む。",
        "translation": "Chất hành lý lên xe."
    },
    {
        "word": "空く",
        "reading": "あく",
        "meaning": "trống; còn chỗ; rảnh",
        "before": "「その席、",
        "after": "いていますか。」",
        "translation": "“Chỗ ngồi đó còn trống không?”"
    },
    {
        "word": "空ける",
        "reading": "あける",
        "meaning": "để trống; chừa ra; mở (khoảng trống)",
        "before": "電車でお年寄りのために席を",
        "after": "けた。",
        "translation": "Tôi đã nhường chỗ trên tàu điện cho người cao tuổi."
    },
    {
        "word": "下がる",
        "reading": "さがる",
        "meaning": "giảm; hạ xuống; đi xuống",
        "before": "熱が",
        "after": "がる。",
        "translation": "Cơn sốt giảm xuống."
    },
    {
        "word": "下げる",
        "reading": "さげる",
        "meaning": "hạ xuống; giảm xuống; kéo xuống",
        "before": "値段を",
        "after": "げる。",
        "translation": "Hạ giá."
    },
    {
        "word": "冷える",
        "reading": "ひえる",
        "meaning": "lạnh đi; trở lạnh",
        "before": "寒いところに長くいたので、手足が",
        "after": "えてしまった。",
        "translation": "Vì ở nơi lạnh quá lâu nên tay chân tôi đã lạnh cóng."
    },
    {
        "word": "冷やす",
        "reading": "ひやす",
        "meaning": "làm lạnh; ướp lạnh",
        "before": "この料理は",
        "after": "やして食べたほうがおいしい。",
        "translation": "Món ăn này ngon hơn khi được làm lạnh rồi ăn."
    },
    {
        "word": "冷める",
        "reading": "さめる",
        "meaning": "nguội đi; giảm nhiệt; nguội lạnh",
        "before": "この料理は",
        "after": "めるとおいしくない。",
        "translation": "Món ăn này sẽ không ngon khi nguội đi."
    },
    {
        "word": "冷ます",
        "reading": "さます",
        "meaning": "để nguội; làm nguội",
        "before": "少し",
        "after": "ましてから入ろう。",
        "translation": "Hãy để nguội một chút rồi hãy vào."
    },
    {
        "word": "燃える",
        "reading": "もえる",
        "meaning": "cháy; bốc cháy; bùng lên",
        "before": "紙が",
        "after": "える。",
        "translation": "Giấy cháy."
    },
    {
        "word": "燃やす",
        "reading": "もやす",
        "meaning": "đốt; làm cháy; khơi dậy",
        "before": "メンバー全員が試合にファイトを",
        "after": "やしている。",
        "translation": "Tất cả thành viên đang dồn hết nhiệt huyết vào trận đấu."
    },
    {
        "word": "沸く",
        "reading": "わく",
        "meaning": "sôi; sôi lên; phấn khích",
        "before": "お湯が",
        "after": "く。",
        "translation": "Nước sôi."
    },
    {
        "word": "沸かす",
        "reading": "わかす",
        "meaning": "đun sôi",
        "before": "お湯を",
        "after": "かす。",
        "translation": "Đun sôi nước."
    },
    {
        "word": "鳴る",
        "reading": "なる",
        "meaning": "kêu; reo; vang lên",
        "before": "授業中に携帯電話が",
        "after": "って先生に怒られた。",
        "translation": "Điện thoại di động reo trong giờ học nên tôi bị giáo viên mắng."
    },
    {
        "word": "鳴らす",
        "reading": "ならす",
        "meaning": "làm cho kêu; rung chuông; bấm còi",
        "before": "ブザーを",
        "after": "らす。",
        "translation": "Bấm chuông báo động."
    },
    {
        "word": "役立つ／役に立つ",
        "reading": "やくだつ／やくにたつ",
        "meaning": "có ích; hữu ích",
        "before": "インターネットの情報は、勉強や仕事に",
        "after": "立つ。",
        "translation": "Thông tin trên Internet có ích cho việc học tập và công việc."
    },
    {
        "word": "役立てる／役に立てる",
        "reading": "やくだてる／やくにたてる",
        "meaning": "tận dụng; sử dụng có ích",
        "before": "インターネットの情報を、勉強や仕事に",
        "after": "立てる。",
        "translation": "Tận dụng thông tin trên Internet cho việc học tập và công việc."
    },
    {
        "word": "飾り",
        "reading": "かざり",
        "meaning": "đồ trang trí; vật trang hoàng",
        "before": "クリスマスの",
        "after": "を買った。",
        "translation": "Tôi đã mua đồ trang trí Giáng sinh."
    },
    {
        "word": "遊び",
        "reading": "あそび",
        "meaning": "trò chơi; sự vui chơi",
        "before": "かくれんぼは子どもの",
        "after": "だ。",
        "translation": "Trốn tìm là trò chơi của trẻ con."
    },
    {
        "word": "集まり",
        "reading": "あつまり",
        "meaning": "buổi tụ họp; cuộc gặp mặt",
        "before": "あした、マンションの住人の",
        "after": "がある。",
        "translation": "Ngày mai cư dân trong khu chung cư sẽ có buổi tụ họp."
    },
    {
        "word": "教え",
        "reading": "おしえ",
        "meaning": "lời dạy; giáo huấn",
        "before": "母の",
        "after": "を今でも思い出す。",
        "translation": "Đến bây giờ tôi vẫn nhớ lời mẹ dạy."
    },
    {
        "word": "踊り",
        "reading": "おどり",
        "meaning": "điệu nhảy; điệu múa",
        "before": "留学生が各国の",
        "after": "を踊った。",
        "translation": "Các du học sinh đã múa điệu múa của nhiều quốc gia."
    },
    {
        "word": "思い",
        "reading": "おもい",
        "meaning": "suy nghĩ; tình cảm; tâm tư",
        "before": "あの人に私の",
        "after": "が届いた。",
        "translation": "Tâm tư của tôi đã đến được với người ấy."
    },
    {
        "word": "考え",
        "reading": "かんがえ",
        "meaning": "suy nghĩ; ý tưởng; quan điểm",
        "before": "私にいい",
        "after": "がある。",
        "translation": "Tôi có một ý tưởng hay."
    },
    {
        "word": "片付け",
        "reading": "かたづけ",
        "meaning": "việc dọn dẹp; thu xếp",
        "before": "私は",
        "after": "が苦手だ。",
        "translation": "Tôi không giỏi việc dọn dẹp."
    },
    {
        "word": "手伝い",
        "reading": "てつだい",
        "meaning": "sự giúp đỡ; việc phụ giúp",
        "before": "引っ越しの",
        "after": "をする。",
        "translation": "Giúp đỡ việc chuyển nhà."
    },
    {
        "word": "働き",
        "reading": "はたらき",
        "meaning": "hoạt động; chức năng; tác dụng",
        "before": "血液の",
        "after": "の一つは、体に栄養を運ぶことだ。",
        "translation": "Một trong những chức năng của máu là vận chuyển chất dinh dưỡng đến cơ thể."
    },
    {
        "word": "決まり",
        "reading": "きまり",
        "meaning": "quy định; luật lệ",
        "before": "学校で新しい",
        "after": "が作られた。",
        "translation": "Một quy định mới đã được đặt ra ở trường."
    },
    {
        "word": "騒ぎ",
        "reading": "さわぎ",
        "meaning": "sự ồn ào; vụ náo loạn",
        "before": "きのう、駅前で",
        "after": "があった。",
        "translation": "Hôm qua đã xảy ra một vụ náo loạn trước nhà ga."
    },
    {
        "word": "知らせ",
        "reading": "しらせ",
        "meaning": "tin báo; thông báo; tin tức",
        "before": "父が入院したという",
        "after": "があった。",
        "translation": "Tôi nhận được tin báo rằng bố đã nhập viện."
    },
    {
        "word": "頼み",
        "reading": "たのみ",
        "meaning": "lời nhờ vả; yêu cầu; điều nhờ cậy",
        "before": "あなたに",
        "after": "があるんです。",
        "translation": "Tôi có việc muốn nhờ bạn."
    },
    {
        "word": "疲れ",
        "reading": "つかれ",
        "meaning": "sự mệt mỏi; kiệt sức",
        "before": "仕事で",
        "after": "がたまっている。",
        "translation": "Sự mệt mỏi do công việc đang tích tụ."
    },
    {
        "word": "違い",
        "reading": "ちがい",
        "meaning": "sự khác biệt; điểm khác nhau",
        "before": "この二つの",
        "after": "がわからない。",
        "translation": "Tôi không hiểu sự khác nhau giữa hai thứ này."
    },
    {
        "word": "始め",
        "reading": "はじめ",
        "meaning": "bắt đầu; phần đầu",
        "before": "本を",
        "after": "から終わりまで全部読んだ。",
        "translation": "Tôi đã đọc hết cuốn sách từ đầu đến cuối."
    },
    {
        "word": "続き",
        "reading": "つづき",
        "meaning": "phần tiếp theo; đoạn tiếp nối",
        "before": "早く本の",
        "after": "が読みたい。",
        "translation": "Tôi muốn đọc phần tiếp theo của cuốn sách sớm."
    },
    {
        "word": "暮れ",
        "reading": "くれ",
        "meaning": "cuối năm; lúc cuối (ngày/năm)",
        "before": "年の",
        "after": "は忙しい。",
        "translation": "Cuối năm rất bận rộn."
    },
    {
        "word": "行き",
        "reading": "いき",
        "meaning": "chiều đi; lượt đi; hướng đến",
        "before": "旅行は、",
        "after": "は新幹線、帰りは飛行機だった。",
        "translation": "Trong chuyến du lịch, lượt đi tôi đi bằng Shinkansen, còn lượt về bằng máy bay."
    },
    {
        "word": "帰り",
        "reading": "かえり",
        "meaning": "chiều về; đường về",
        "before": "会社の行き",
        "after": "にコンビニに寄る。",
        "translation": "Trên đường đi làm về, tôi ghé cửa hàng tiện lợi."
    },
    {
        "word": "急ぎ",
        "reading": "いそぎ",
        "meaning": "việc gấp; sự khẩn cấp",
        "before": "",
        "after": "の仕事が入った。",
        "translation": "Có một công việc gấp được giao đến."
    },
    {
        "word": "遅れ",
        "reading": "おくれ",
        "meaning": "sự chậm trễ; sự trễ giờ",
        "before": "電車に３分の",
        "after": "が出た。",
        "translation": "Tàu điện bị chậm ba phút."
    },
    {
        "word": "貸し",
        "reading": "かし",
        "meaning": "khoản cho vay; món nợ người khác nợ mình",
        "before": "あの人には10万円の",
        "after": "がある。",
        "translation": "Người đó còn nợ tôi 100.000 yên."
    },
    {
        "word": "借り",
        "reading": "かり",
        "meaning": "khoản nợ; món vay",
        "before": "",
        "after": "は返さなければならない。",
        "translation": "Đã vay thì phải trả."
    },
    {
        "word": "勝ち",
        "reading": "かち",
        "meaning": "chiến thắng; phần thắng",
        "before": "きょうの試合はAチームの",
        "after": "だった。",
        "translation": "Trận đấu hôm nay, đội A đã thắng."
    },
    {
        "word": "負け",
        "reading": "まけ",
        "meaning": "thất bại; trận thua",
        "before": "",
        "after": "が続いて、いやになった。",
        "translation": "Thất bại liên tiếp khiến tôi chán nản."
    },
    {
        "word": "迎え",
        "reading": "むかえ",
        "meaning": "việc đón; người/xe đến đón",
        "before": "",
        "after": "の車がなかなか来ない。",
        "translation": "Xe đến đón mãi vẫn chưa tới."
    },
    {
        "word": "始まり",
        "reading": "はじまり",
        "meaning": "sự bắt đầu; phần mở đầu",
        "before": "映画の",
        "after": "に間に合わなかった。",
        "translation": "Tôi đã không kịp giờ bắt đầu bộ phim."
    },
    {
        "word": "終わり",
        "reading": "おわり",
        "meaning": "sự kết thúc; phần cuối",
        "before": "夏休みはもうすぐ",
        "after": "だ。",
        "translation": "Kỳ nghỉ hè sắp kết thúc."
    },
    {
        "word": "戻り",
        "reading": "もどり",
        "meaning": "sự quay về; lượt trở lại",
        "before": "きょうの",
        "after": "は３時ごろになります。",
        "translation": "Hôm nay tôi sẽ quay lại vào khoảng 3 giờ."
    },
    {
        "word": "別れ",
        "reading": "わかれ",
        "meaning": "sự chia tay; ly biệt",
        "before": "日本では３月は",
        "after": "の季節だ。",
        "translation": "Ở Nhật Bản, tháng 3 là mùa chia tay."
    },
    {
        "word": "喜び",
        "reading": "よろこび",
        "meaning": "niềm vui; sự vui mừng",
        "before": "優勝できて、",
        "after": "でいっぱいだ。",
        "translation": "Tôi tràn ngập niềm vui vì đã giành được chức vô địch."
    },
    {
        "word": "楽しみ",
        "reading": "たのしみ",
        "meaning": "niềm vui mong đợi; điều háo hức",
        "before": "来週のパーティーが",
        "after": "だ。",
        "translation": "Tôi rất mong chờ bữa tiệc tuần sau."
    },
    {
        "word": "笑い",
        "reading": "わらい",
        "meaning": "tiếng cười; sự cười",
        "before": "彼の冗談で会場に",
        "after": "が起きた。",
        "translation": "Lời nói đùa của anh ấy khiến cả hội trường bật cười."
    },
    {
        "word": "驚き",
        "reading": "おどろき",
        "meaning": "sự ngạc nhiên; sự kinh ngạc",
        "before": "この大きな家がたったの100万円とは",
        "after": "だ。",
        "translation": "Thật đáng ngạc nhiên khi căn nhà lớn này chỉ có giá một triệu yên."
    },
    {
        "word": "怒り",
        "reading": "いかり",
        "meaning": "cơn giận; sự tức giận",
        "before": "殺人のニュースに",
        "after": "を感じた。",
        "translation": "Tôi cảm thấy tức giận trước tin tức về vụ giết người."
    },
    {
        "word": "悲しみ",
        "reading": "かなしみ",
        "meaning": "nỗi buồn; sự đau buồn",
        "before": "愛犬を亡くした",
        "after": "が消えない。",
        "translation": "Nỗi buồn vì mất chú chó yêu quý vẫn không nguôi ngoai."
    },
    {
        "word": "幸せな",
        "reading": "しあわせな",
        "meaning": "hạnh phúc",
        "before": "私は",
        "after": "だ。",
        "translation": "Tôi hạnh phúc."
    },
    {
        "word": "得意な",
        "reading": "とくいな",
        "meaning": "giỏi; có sở trường",
        "before": "彼女は料理が",
        "after": "だ。",
        "translation": "Cô ấy nấu ăn rất giỏi."
    },
    {
        "word": "苦手な",
        "reading": "にがてな",
        "meaning": "kém; không giỏi; không thích",
        "before": "私は数学が",
        "after": "です。",
        "translation": "Tôi không giỏi toán."
    },
    {
        "word": "熱心な",
        "reading": "ねっしんな",
        "meaning": "nhiệt tình; say mê",
        "before": "彼女は子どもの教育に",
        "after": "だ。",
        "translation": "Cô ấy rất tâm huyết với việc giáo dục trẻ em."
    },
    {
        "word": "夢中な",
        "reading": "むちゅうな",
        "meaning": "mê mẩn; say mê",
        "before": "子どものころSF小説に",
        "after": "になった。",
        "translation": "Hồi nhỏ tôi mê tiểu thuyết khoa học viễn tưởng."
    },
    {
        "word": "退屈な",
        "reading": "たいくつな",
        "meaning": "nhàm chán; buồn tẻ",
        "before": "私には",
        "after": "映画だった。",
        "translation": "Đối với tôi, đó là một bộ phim nhàm chán."
    },
    {
        "word": "健康な",
        "reading": "けんこうな",
        "meaning": "khỏe mạnh",
        "before": "毎日運動をしていたら、とても",
        "after": "になった。",
        "translation": "Nhờ tập thể dục mỗi ngày, tôi đã trở nên rất khỏe mạnh."
    },
    {
        "word": "苦しい",
        "reading": "くるしい",
        "meaning": "khó khăn; đau khổ; khổ sở",
        "before": "経営がうまくいかず、社長は",
        "after": "立場に置かれた。",
        "translation": "Việc kinh doanh không thuận lợi khiến giám đốc rơi vào tình thế khó khăn."
    },
    {
        "word": "平気な",
        "reading": "へいきな",
        "meaning": "bình thản; không hề hấn; không ngại",
        "before": "体力があるので10キロぐらい歩くのは",
        "after": "だ。",
        "translation": "Vì có thể lực nên đi bộ khoảng 10 km cũng không thành vấn đề."
    },
    {
        "word": "悔しい",
        "reading": "くやしい",
        "meaning": "ấm ức; tiếc nuối; cay cú",
        "before": "たった1点差で試合に負けて",
        "after": "思いをした。",
        "translation": "Tôi cảm thấy rất ấm ức vì thua trận chỉ với cách biệt một điểm."
    },
    {
        "word": "うらやましい",
        "reading": "うらやましい",
        "meaning": "đáng ghen tị; ghen tị",
        "before": "才能の豊かな人が",
        "after": "。",
        "translation": "Tôi ghen tị với những người có nhiều tài năng."
    },
    {
        "word": "かゆい",
        "reading": "かゆい",
        "meaning": "ngứa",
        "before": "蚊に刺されて",
        "after": "。",
        "translation": "Tôi bị muỗi đốt nên ngứa."
    },
    {
        "word": "おとなしい",
        "reading": "おとなしい",
        "meaning": "hiền lành; trầm tính; ngoan ngoãn",
        "before": "うちの犬は",
        "after": "くて人にほえない。",
        "translation": "Con chó nhà tôi rất hiền và không sủa người."
    },
    {
        "word": "我慢強い",
        "reading": "がまんづよい",
        "meaning": "kiên nhẫn; chịu đựng giỏi",
        "before": "チャンスがやって来るのを",
        "after": "待つ。",
        "translation": "Kiên nhẫn chờ cơ hội đến."
    },
    {
        "word": "正直な",
        "reading": "しょうじきな",
        "meaning": "thật thà; trung thực",
        "before": "彼は",
        "after": "人だからうそをつくことができない。",
        "translation": "Anh ấy là người thật thà nên không thể nói dối."
    },
    {
        "word": "けちな",
        "reading": "けちな",
        "meaning": "keo kiệt; bủn xỉn",
        "before": "あの人はとても",
        "after": "だ。",
        "translation": "Người đó rất keo kiệt."
    },
    {
        "word": "わがままな",
        "reading": "わがままな",
        "meaning": "ích kỷ; tùy tiện; bướng bỉnh",
        "before": "彼女は",
        "after": "だ。",
        "translation": "Cô ấy rất ích kỷ."
    },
    {
        "word": "積極的な",
        "reading": "せっきょくてきな",
        "meaning": "tích cực; chủ động",
        "before": "日本語を身につけるため、",
        "after": "に日本人の友だちを作った。",
        "translation": "Để thành thạo tiếng Nhật, tôi đã chủ động kết bạn với người Nhật."
    },
    {
        "word": "消極的な",
        "reading": "しょうきょくてきな",
        "meaning": "tiêu cực; thụ động; thiếu chủ động",
        "before": "今の若者は教育問題に",
        "after": "だ。",
        "translation": "Giới trẻ hiện nay khá thụ động với các vấn đề giáo dục."
    },
    {
        "word": "満足な",
        "reading": "まんぞくな",
        "meaning": "hài lòng; thỏa mãn",
        "before": "アルバイトだけでは",
        "after": "収入は得られない。",
        "translation": "Chỉ làm thêm thì không thể có được thu nhập đủ đáp ứng mong muốn."
    },
    {
        "word": "不満な",
        "reading": "ふまんな",
        "meaning": "không hài lòng; bất mãn",
        "before": "この仕事に",
        "after": "点はない。",
        "translation": "Không có điểm nào khiến tôi bất mãn với công việc này."
    },
    {
        "word": "不安な",
        "reading": "ふあんな",
        "meaning": "bất an; lo lắng",
        "before": "新しい仕事がなかなか見つからず",
        "after": "毎日を過ごしている。",
        "translation": "Tôi trải qua những ngày bất an vì mãi không tìm được công việc mới."
    },
    {
        "word": "大変な",
        "reading": "たいへんな",
        "meaning": "vất vả; nghiêm trọng; khó khăn",
        "before": "火事に間に遅れたら",
        "after": "だから、急いで行こう。",
        "translation": "Nếu đến muộn và lỡ vụ hỏa hoạn thì sẽ rất nguy hiểm, nên hãy nhanh lên."
    },
    {
        "word": "無理な",
        "reading": "むりな",
        "meaning": "quá sức; vô lý; không thể",
        "before": "たった100万円で家を建てるなんて",
        "after": "話だ。",
        "translation": "Xây nhà chỉ với một triệu yên đúng là chuyện không thể."
    },
    {
        "word": "不注意な",
        "reading": "ふちゅういな",
        "meaning": "bất cẩn; thiếu chú ý",
        "before": "疲れると",
        "after": "ミスが多くなる。",
        "translation": "Khi mệt, những lỗi bất cẩn sẽ tăng lên."
    },
    {
        "word": "楽な",
        "reading": "らくな",
        "meaning": "thoải mái; nhàn; dễ dàng",
        "before": "もう少し",
        "after": "暮らしがしたい。",
        "translation": "Tôi muốn có một cuộc sống thoải mái hơn một chút."
    },
    {
        "word": "面倒な",
        "reading": "めんどうな",
        "meaning": "phiền phức; rắc rối",
        "before": "料理を作るのが",
        "after": "になった。",
        "translation": "Tôi cảm thấy việc nấu ăn trở nên phiền phức."
    },
    {
        "word": "失礼な",
        "reading": "しつれいな",
        "meaning": "thất lễ; bất lịch sự",
        "before": "あいさつしても返事もしない、なんて",
        "after": "人だろう。",
        "translation": "Đến chào mà cũng không đáp lại, đúng là người bất lịch sự."
    },
    {
        "word": "当然な",
        "reading": "とうぜんな",
        "meaning": "đương nhiên; tất nhiên",
        "before": "お金を借りたら返すのが",
        "after": "だ。",
        "translation": "Đã vay tiền thì trả lại là chuyện đương nhiên."
    },
    {
        "word": "意外な",
        "reading": "いがいな",
        "meaning": "bất ngờ; ngoài dự kiến",
        "before": "事実を調査するうちに",
        "after": "事実がわかった。",
        "translation": "Trong quá trình điều tra, chúng tôi phát hiện ra một sự thật bất ngờ."
    },
    {
        "word": "結構な",
        "reading": "けっこうな",
        "meaning": "tốt; khá; đủ rồi (từ chối)",
        "before": "「お味はいかがですか」「大変",
        "after": "です」",
        "translation": "“Mùi vị thế nào ạ?” “Rất ngon.”"
    },
    {
        "word": "派手な",
        "reading": "はでな",
        "meaning": "sặc sỡ; phô trương",
        "before": "この服は",
        "after": "すぎる。",
        "translation": "Bộ quần áo này quá sặc sỡ."
    },
    {
        "word": "地味な",
        "reading": "じみな",
        "meaning": "giản dị; kín đáo",
        "before": "あの人は若いのに、",
        "after": "格好ばかりしている。",
        "translation": "Người đó còn trẻ nhưng lúc nào cũng ăn mặc giản dị."
    },
    {
        "word": "おしゃれな",
        "reading": "おしゃれな",
        "meaning": "sành điệu; có gu ăn mặc",
        "before": "彼女はとても",
        "after": "だ。",
        "translation": "Cô ấy rất sành điệu."
    },
    {
        "word": "変な",
        "reading": "へんな",
        "meaning": "kỳ lạ; khác thường",
        "before": "",
        "after": "メールが届いたのですぐに消した。",
        "translation": "Tôi nhận được một email kỳ lạ nên đã xóa ngay."
    },
    {
        "word": "不思議な",
        "reading": "ふしぎな",
        "meaning": "bí ẩn; kỳ diệu; khó hiểu",
        "before": "この村には",
        "after": "話が伝わっている。",
        "translation": "Trong ngôi làng này lưu truyền một câu chuyện kỳ bí."
    },
    {
        "word": "ましな",
        "reading": "ましな",
        "meaning": "đỡ hơn; khá hơn; ít tệ hơn",
        "before": "何もしないよりは",
        "after": "だ。",
        "translation": "Làm gì đó vẫn tốt hơn là không làm gì."
    },
    {
        "word": "無駄な",
        "reading": "むだな",
        "meaning": "vô ích; lãng phí",
        "before": "必要ないものを買ってお金を",
        "after": "に使ってしまった。",
        "translation": "Tôi đã mua những thứ không cần thiết và tiêu tiền một cách lãng phí."
    },
    {
        "word": "自由な",
        "reading": "じゆうな",
        "meaning": "tự do",
        "before": "ここにあるパソコンはご",
        "after": "にお使いください。",
        "translation": "Xin cứ tự do sử dụng máy tính ở đây."
    },
    {
        "word": "不自由な",
        "reading": "ふじゆうな",
        "meaning": "bất tiện; thiếu thốn",
        "before": "パソコンがないと仕事をするのに",
        "after": "だ。",
        "translation": "Không có máy tính thì công việc trở nên bất tiện."
    },
    {
        "word": "暖まる／温まる",
        "reading": "あたたまる",
        "meaning": "ấm lên; được làm ấm",
        "before": "お風呂に入ると体が",
        "after": "。",
        "translation": "Ngâm mình trong bồn tắm thì cơ thể sẽ ấm lên."
    },
    {
        "word": "暖める／温める",
        "reading": "あたためる",
        "meaning": "làm ấm; hâm nóng",
        "before": "エアコンをつけて部屋を",
        "after": "。",
        "translation": "Bật điều hòa để làm ấm căn phòng."
    },
    {
        "word": "高まる",
        "reading": "たかまる",
        "meaning": "tăng lên; dâng cao",
        "before": "著者の政治への関心が",
        "after": "っている。",
        "translation": "Sự quan tâm của tác giả đối với chính trị đang tăng lên."
    },
    {
        "word": "高める",
        "reading": "たかめる",
        "meaning": "nâng cao; tăng cường",
        "before": "コミュニケーション能力を",
        "after": "必要がある。",
        "translation": "Cần nâng cao năng lực giao tiếp."
    },
    {
        "word": "強まる",
        "reading": "つよまる",
        "meaning": "mạnh lên; tăng cường độ",
        "before": "台風の勢力はますます",
        "after": "っている。",
        "translation": "Sức mạnh của cơn bão ngày càng tăng."
    },
    {
        "word": "強める",
        "reading": "つよめる",
        "meaning": "làm mạnh hơn; tăng cường",
        "before": "火の勢いを",
        "after": "。",
        "translation": "Tăng độ mạnh của ngọn lửa."
    },
    {
        "word": "弱まる",
        "reading": "よわまる",
        "meaning": "yếu đi; suy yếu",
        "before": "疲れていると抵抗力が",
        "after": "って風邪にかかりやすくなる。",
        "translation": "Khi mệt, sức đề kháng suy yếu và dễ bị cảm hơn."
    },
    {
        "word": "弱める",
        "reading": "よわめる",
        "meaning": "làm yếu đi; giảm bớt",
        "before": "材料がやわらかくなったら、火を",
        "after": "てゆっくり煮込んでください。",
        "translation": "Khi nguyên liệu mềm ra, hãy giảm lửa và ninh từ từ."
    },
    {
        "word": "広まる",
        "reading": "ひろまる",
        "meaning": "lan rộng; phổ biến",
        "before": "そのうわさは1日で全社中に",
        "after": "った。",
        "translation": "Tin đồn đó đã lan khắp công ty chỉ trong một ngày."
    },
    {
        "word": "広める",
        "reading": "ひろめる",
        "meaning": "làm lan rộng; phổ biến",
        "before": "日本に西洋文化を",
        "after": "た。",
        "translation": "Đã truyền bá văn hóa phương Tây đến Nhật Bản."
    },
    {
        "word": "深まる",
        "reading": "ふかまる",
        "meaning": "sâu sắc hơn; trở nên sâu đậm",
        "before": "子どもができて二人の愛情はますます",
        "after": "った。",
        "translation": "Sau khi có con, tình cảm của hai người càng sâu đậm hơn."
    },
    {
        "word": "深める",
        "reading": "ふかめる",
        "meaning": "làm sâu sắc; tăng cường",
        "before": "世界各国との友好関係を",
        "after": "たい。",
        "translation": "Tôi muốn thắt chặt quan hệ hữu nghị với các quốc gia trên thế giới."
    },
    {
        "word": "世話",
        "reading": "せわ",
        "meaning": "sự chăm sóc; giúp đỡ",
        "before": "病人の",
        "after": "をする。",
        "translation": "Chăm sóc người bệnh."
    },
    {
        "word": "家庭",
        "reading": "かてい",
        "meaning": "gia đình; tổ ấm",
        "before": "温かい",
        "after": "を持ちたい。",
        "translation": "Tôi muốn có một mái ấm gia đình hạnh phúc."
    },
    {
        "word": "協力",
        "reading": "きょうりょく",
        "meaning": "sự hợp tác; phối hợp",
        "before": "家族で",
        "after": "して母の介護をした。",
        "translation": "Cả gia đình cùng hợp tác chăm sóc mẹ."
    },
    {
        "word": "感謝",
        "reading": "かんしゃ",
        "meaning": "sự biết ơn; cảm kích",
        "before": "アドバイスしてくれた先生に、とても",
        "after": "している。",
        "translation": "Tôi vô cùng biết ơn thầy cô đã cho mình lời khuyên."
    },
    {
        "word": "お礼",
        "reading": "おれい",
        "meaning": "lời cảm ơn; sự đáp lễ",
        "before": "お世話になった方に",
        "after": "をした。",
        "translation": "Tôi đã gửi lời cảm ơn đến người từng giúp đỡ mình."
    },
    {
        "word": "おわび",
        "reading": "おわび",
        "meaning": "lời xin lỗi; sự tạ lỗi",
        "before": "お",
        "after": "をする。",
        "translation": "Gửi lời xin lỗi."
    },
    {
        "word": "おじぎ",
        "reading": "おじぎ",
        "meaning": "cái cúi chào; cúi đầu",
        "before": "お客様にはていねいに",
        "after": "をしましょう。",
        "translation": "Chúng ta hãy cúi chào khách hàng một cách lịch sự."
    },
    {
        "word": "握手",
        "reading": "あくしゅ",
        "meaning": "bắt tay",
        "before": "コンサートで歌手と",
        "after": "した。",
        "translation": "Tôi đã bắt tay với ca sĩ tại buổi hòa nhạc."
    },
    {
        "word": "いじわる",
        "reading": "いじわる",
        "meaning": "sự trêu chọc; ác ý",
        "before": "好きな子にはつい",
        "after": "してしまう。",
        "translation": "Tôi cứ vô tình trêu chọc người mình thích."
    },
    {
        "word": "いたずら",
        "reading": "いたずら",
        "meaning": "trò nghịch ngợm; trò phá phách",
        "before": "",
        "after": "をして、先生に怒られた。",
        "translation": "Tôi nghịch phá nên bị giáo viên mắng."
    },
    {
        "word": "節約",
        "reading": "せつやく",
        "meaning": "sự tiết kiệm",
        "before": "電気や水を",
        "after": "する。",
        "translation": "Tiết kiệm điện và nước."
    },
    {
        "word": "経営",
        "reading": "けいえい",
        "meaning": "sự quản lý; điều hành kinh doanh",
        "before": "秋はスーパーを",
        "after": "している。",
        "translation": "Mùa thu, tôi đang điều hành một siêu thị."
    },
    {
        "word": "反省",
        "reading": "はんせい",
        "meaning": "sự kiểm điểm; nhìn nhận lại",
        "before": "1日の",
        "after": "を日記に書く。",
        "translation": "Viết lại việc nhìn nhận, kiểm điểm một ngày vào nhật ký."
    },
    {
        "word": "実行",
        "reading": "じっこう",
        "meaning": "sự thực hiện; thi hành",
        "before": "計画を",
        "after": "する。",
        "translation": "Thực hiện kế hoạch."
    },
    {
        "word": "進歩",
        "reading": "しんぽ",
        "meaning": "sự tiến bộ",
        "before": "科学技術が",
        "after": "する。",
        "translation": "Khoa học kỹ thuật tiến bộ."
    },
    {
        "word": "変化",
        "reading": "へんか",
        "meaning": "sự thay đổi; biến đổi",
        "before": "",
        "after": "が起きる。",
        "translation": "Có sự thay đổi xảy ra."
    },
    {
        "word": "発達",
        "reading": "はったつ",
        "meaning": "sự phát triển",
        "before": "体や心が",
        "after": "する。",
        "translation": "Cơ thể và tinh thần phát triển."
    },
    {
        "word": "体力",
        "reading": "たいりょく",
        "meaning": "thể lực",
        "before": "たくさん食べて、",
        "after": "をつけてください。",
        "translation": "Hãy ăn nhiều để tăng cường thể lực."
    },
    {
        "word": "出場",
        "reading": "しゅつじょう",
        "meaning": "sự tham gia thi đấu; ra sân",
        "before": "オリンピックへの",
        "after": "が決まった。",
        "translation": "Việc tham gia Olympic đã được quyết định."
    },
    {
        "word": "活躍",
        "reading": "かつやく",
        "meaning": "sự hoạt động tích cực; thành tích nổi bật",
        "before": "友だちは運動会で大",
        "after": "した。",
        "translation": "Bạn tôi đã hoạt động rất nổi bật tại hội thao."
    },
    {
        "word": "競争",
        "reading": "きょうそう",
        "meaning": "sự cạnh tranh; thi đua",
        "before": "どちらがいい成績を取るか、友だちと",
        "after": "した。",
        "translation": "Tôi đã cạnh tranh với bạn xem ai đạt thành tích tốt hơn."
    },
    {
        "word": "応援",
        "reading": "おうえん",
        "meaning": "sự cổ vũ; ủng hộ",
        "before": "自分の学校のチームを",
        "after": "する。",
        "translation": "Cổ vũ đội của trường mình."
    },
    {
        "word": "拍手",
        "reading": "はくしゅ",
        "meaning": "tiếng vỗ tay; sự vỗ tay",
        "before": "ゲストを",
        "after": "で迎える。",
        "translation": "Đón tiếp khách mời bằng những tràng pháo tay."
    },
    {
        "word": "人気",
        "reading": "にんき",
        "meaning": "sự nổi tiếng; mức độ được yêu thích",
        "before": "彼はクラスで一番",
        "after": "がある。",
        "translation": "Anh ấy được yêu thích nhất lớp."
    },
    {
        "word": "うわさ",
        "reading": "うわさ",
        "meaning": "tin đồn; lời đồn",
        "before": "消費税が上がるという",
        "after": "がある。",
        "translation": "Có tin đồn rằng thuế tiêu dùng sẽ tăng."
    },
    {
        "word": "情報",
        "reading": "じょうほう",
        "meaning": "thông tin",
        "before": "テレビからいろいろな",
        "after": "を得る。",
        "translation": "Tiếp nhận nhiều thông tin từ truyền hình."
    },
    {
        "word": "交換",
        "reading": "こうかん",
        "meaning": "sự trao đổi; thay thế",
        "before": "プレゼントや情報を",
        "after": "する。",
        "translation": "Trao đổi quà tặng và thông tin."
    },
    {
        "word": "流行",
        "reading": "りゅうこう",
        "meaning": "xu hướng; mốt; dịch bệnh lây lan",
        "before": "インフルエンザが",
        "after": "する。",
        "translation": "Bệnh cúm lan truyền."
    },
    {
        "word": "宣伝",
        "reading": "せんでん",
        "meaning": "sự quảng cáo; tuyên truyền",
        "before": "新品をテレビで",
        "after": "する。",
        "translation": "Quảng cáo sản phẩm mới trên truyền hình."
    },
    {
        "word": "広告",
        "reading": "こうこく",
        "meaning": "quảng cáo",
        "before": "新聞に新製品の",
        "after": "がのっていた。",
        "translation": "Quảng cáo sản phẩm mới được đăng trên báo."
    },
    {
        "word": "注目",
        "reading": "ちゅうもく",
        "meaning": "sự chú ý",
        "before": "新しいファッションに",
        "after": "する。",
        "translation": "Chú ý đến xu hướng thời trang mới."
    },
    {
        "word": "通訳",
        "reading": "つうやく",
        "meaning": "phiên dịch (nói)",
        "before": "英語を日本語に",
        "after": "する。",
        "translation": "Phiên dịch tiếng Anh sang tiếng Nhật."
    },
    {
        "word": "翻訳",
        "reading": "ほんやく",
        "meaning": "dịch thuật (văn bản)",
        "before": "日本語の小説を中国語に",
        "after": "する。",
        "translation": "Dịch tiểu thuyết tiếng Nhật sang tiếng Trung."
    },
    {
        "word": "伝言",
        "reading": "でんごん",
        "meaning": "lời nhắn; thông điệp",
        "before": "留守番電話に",
        "after": "を残す。",
        "translation": "Để lại lời nhắn trong hộp thư thoại."
    },
    {
        "word": "報告",
        "reading": "ほうこく",
        "meaning": "báo cáo; sự báo cáo",
        "before": "学校に試験の結果を",
        "after": "する。",
        "translation": "Báo cáo kết quả kỳ thi cho nhà trường."
    },
    {
        "word": "録画",
        "reading": "ろくが",
        "meaning": "việc ghi hình; bản ghi video",
        "before": "テレビ番組をビデオに",
        "after": "する。",
        "translation": "Ghi chương trình truyền hình vào băng video."
    },
    {
        "word": "混雑",
        "reading": "こんざつ",
        "meaning": "sự đông đúc; chen chúc",
        "before": "デパートは大勢の人で",
        "after": "している。",
        "translation": "Cửa hàng bách hóa đang đông nghịt người."
    },
    {
        "word": "渋滞",
        "reading": "じゅうたい",
        "meaning": "tắc nghẽn giao thông",
        "before": "道路が",
        "after": "していて、会議に遅刻した。",
        "translation": "Đường bị tắc nên tôi đã đến cuộc họp muộn."
    },
    {
        "word": "衝突",
        "reading": "しょうとつ",
        "meaning": "sự va chạm; xung đột",
        "before": "バスがトラックと",
        "after": "した。",
        "translation": "Xe buýt đã va chạm với xe tải."
    },
    {
        "word": "被害",
        "reading": "ひがい",
        "meaning": "thiệt hại; tổn thất",
        "before": "地震で大きな",
        "after": "が出る。",
        "translation": "Trận động đất gây ra thiệt hại lớn."
    },
    {
        "word": "事故",
        "reading": "じこ",
        "meaning": "tai nạn; sự cố",
        "before": "",
        "after": "の原因を調べる。",
        "translation": "Điều tra nguyên nhân vụ tai nạn."
    },
    {
        "word": "事件",
        "reading": "じけん",
        "meaning": "vụ việc; vụ án; sự kiện",
        "before": "近所で子どもが次々といなくなるという",
        "after": "があった。",
        "translation": "Trong khu phố đã xảy ra vụ việc trẻ em lần lượt mất tích."
    },
    {
        "word": "故障",
        "reading": "こしょう",
        "meaning": "hỏng hóc; trục trặc",
        "before": "洗たく機が",
        "after": "したので、コインランドリーへ行った。",
        "translation": "Máy giặt bị hỏng nên tôi đã đến tiệm giặt tự động."
    },
    {
        "word": "修理",
        "reading": "しゅうり",
        "meaning": "sự sửa chữa",
        "before": "パソコンがこわれたので、",
        "after": "に出した。",
        "translation": "Máy tính bị hỏng nên tôi đem đi sửa."
    },
    {
        "word": "停電",
        "reading": "ていでん",
        "meaning": "mất điện; cúp điện",
        "before": "雷が落ちて",
        "after": "した。",
        "translation": "Sét đánh gây mất điện."
    },
    {
        "word": "調子",
        "reading": "ちょうし",
        "meaning": "tình trạng; trạng thái; phong độ",
        "before": "最近",
        "after": "がいい。",
        "translation": "Gần đây tình trạng rất tốt."
    },
    {
        "word": "緊張",
        "reading": "きんちょう",
        "meaning": "sự căng thẳng; hồi hộp",
        "before": "面接では",
        "after": "して、うまく答えられなかった。",
        "translation": "Trong buổi phỏng vấn, tôi căng thẳng nên không trả lời tốt."
    },
    {
        "word": "自信",
        "reading": "じしん",
        "meaning": "sự tự tin",
        "before": "料理に",
        "after": "がある。",
        "translation": "Tôi tự tin về khả năng nấu ăn."
    },
    {
        "word": "自慢",
        "reading": "じまん",
        "meaning": "sự tự hào; khoe khoang",
        "before": "私は体がじょうぶなのが",
        "after": "だ。",
        "translation": "Tôi tự hào vì có cơ thể khỏe mạnh."
    },
    {
        "word": "感心",
        "reading": "かんしん",
        "meaning": "sự khâm phục; thán phục",
        "before": "チンさんの進歩の速さに",
        "after": "した。",
        "translation": "Tôi khâm phục tốc độ tiến bộ của bạn Chin."
    },
    {
        "word": "感動",
        "reading": "かんどう",
        "meaning": "sự xúc động",
        "before": "私はピカソの絵に",
        "after": "し、自分も画家になりたいと思った。",
        "translation": "Tôi xúc động trước tranh của Picasso và cũng muốn trở thành họa sĩ."
    },
    {
        "word": "興奮",
        "reading": "こうふん",
        "meaning": "sự phấn khích; kích động",
        "before": "試合を見ていた観客たちは",
        "after": "して大声を出した。",
        "translation": "Khán giả xem trận đấu phấn khích và hét lớn."
    },
    {
        "word": "感想",
        "reading": "かんそう",
        "meaning": "cảm tưởng; nhận xét",
        "before": "「ご",
        "after": "はいかがですか」「すばらしかったです」",
        "translation": "“Cảm tưởng của bạn thế nào?” “Tuyệt vời.”"
    },
    {
        "word": "予想",
        "reading": "よそう",
        "meaning": "dự đoán; dự liệu",
        "before": "選挙の結果を",
        "after": "する。",
        "translation": "Dự đoán kết quả bầu cử."
    },
    {
        "word": "専門",
        "reading": "せんもん",
        "meaning": "chuyên môn; chuyên ngành",
        "before": "",
        "after": "知識",
        "translation": "Kiến thức chuyên môn."
    },
    {
        "word": "研究",
        "reading": "けんきゅう",
        "meaning": "nghiên cứu",
        "before": "私は大学で日本の政治を",
        "after": "している。",
        "translation": "Tôi đang nghiên cứu chính trị Nhật Bản tại trường đại học."
    },
    {
        "word": "調査",
        "reading": "ちょうさ",
        "meaning": "điều tra; khảo sát",
        "before": "学生の希望を",
        "after": "する。",
        "translation": "Khảo sát nguyện vọng của sinh viên."
    },
    {
        "word": "原因",
        "reading": "げんいん",
        "meaning": "nguyên nhân",
        "before": "警察が事故の",
        "after": "を調べている。",
        "translation": "Cảnh sát đang điều tra nguyên nhân vụ tai nạn."
    },
    {
        "word": "結果",
        "reading": "けっか",
        "meaning": "kết quả",
        "before": "1位になりたかったが、",
        "after": "は3位だった。",
        "translation": "Tôi muốn đứng thứ nhất nhưng kết quả lại là thứ ba."
    },
    {
        "word": "解決",
        "reading": "かいけつ",
        "meaning": "giải quyết; sự giải quyết",
        "before": "トラブルを",
        "after": "する。",
        "translation": "Giải quyết rắc rối."
    },
    {
        "word": "確認",
        "reading": "かくにん",
        "meaning": "xác nhận; kiểm tra",
        "before": "まちがいがないかどうか",
        "after": "する。",
        "translation": "Kiểm tra xem có sai sót hay không."
    },
    {
        "word": "利用",
        "reading": "りよう",
        "meaning": "sử dụng; tận dụng",
        "before": "通学に電車を",
        "after": "する。",
        "translation": "Sử dụng tàu điện để đi học."
    },
    {
        "word": "理解",
        "reading": "りかい",
        "meaning": "sự hiểu; hiểu rõ",
        "before": "内容を深く",
        "after": "する。",
        "translation": "Hiểu sâu nội dung."
    },
    {
        "word": "発見",
        "reading": "はっけん",
        "meaning": "phát hiện",
        "before": "新しい植物を",
        "after": "した。",
        "translation": "Đã phát hiện một loài thực vật mới."
    },
    {
        "word": "発明",
        "reading": "はつめい",
        "meaning": "phát minh",
        "before": "ベルは電話を",
        "after": "した。",
        "translation": "Bell đã phát minh ra điện thoại."
    },
    {
        "word": "関係",
        "reading": "かんけい",
        "meaning": "quan hệ; liên quan",
        "before": "あの人がどうなっても、私には",
        "after": "がない。",
        "translation": "Dù người đó có thế nào thì cũng không liên quan đến tôi."
    },
    {
        "word": "団体",
        "reading": "だんたい",
        "meaning": "đoàn thể; tổ chức; nhóm",
        "before": "博物館で",
        "after": "のチケットを買う。",
        "translation": "Mua vé nhóm tại bảo tàng."
    },
    {
        "word": "選挙",
        "reading": "せんきょ",
        "meaning": "bầu cử",
        "before": "1月に",
        "after": "が行われる。",
        "translation": "Cuộc bầu cử sẽ được tổ chức vào tháng Một."
    },
    {
        "word": "税金",
        "reading": "ぜいきん",
        "meaning": "thuế",
        "before": "毎年",
        "after": "を払う。",
        "translation": "Đóng thuế hằng năm."
    },
    {
        "word": "責任",
        "reading": "せきにん",
        "meaning": "trách nhiệm",
        "before": "部長は会社の",
        "after": "をとって辞めた。",
        "translation": "Trưởng phòng đã từ chức và nhận trách nhiệm về công ty."
    },
    {
        "word": "書類",
        "reading": "しょるい",
        "meaning": "giấy tờ; tài liệu",
        "before": "留学の手続きに必要な",
        "after": "を準備する。",
        "translation": "Chuẩn bị giấy tờ cần thiết cho thủ tục du học."
    },
    {
        "word": "題名",
        "reading": "だいめい",
        "meaning": "tựa đề; tiêu đề",
        "before": "コンクールに出す作品に",
        "after": "をつける。",
        "translation": "Đặt tiêu đề cho tác phẩm dự thi."
    },
    {
        "word": "条件",
        "reading": "じょうけん",
        "meaning": "điều kiện",
        "before": "このアルバイトは",
        "after": "がいい。",
        "translation": "Công việc bán thời gian này có điều kiện tốt."
    },
    {
        "word": "締め切り",
        "reading": "しめきり",
        "meaning": "hạn chót; thời hạn cuối",
        "before": "レポートの",
        "after": "は30日です。",
        "translation": "Hạn nộp báo cáo là ngày 30."
    },
    {
        "word": "期間",
        "reading": "きかん",
        "meaning": "khoảng thời gian; thời hạn",
        "before": "申し込み",
        "after": "は12月1日から3日までです。",
        "translation": "Thời gian đăng ký kéo dài từ ngày 1 đến ngày 3 tháng 12."
    },
    {
        "word": "倍",
        "reading": "ばい",
        "meaning": "gấp; lần",
        "before": "値段が",
        "after": "になる。",
        "translation": "Giá tăng gấp đôi."
    },
    {
        "word": "くじ",
        "reading": "くじ",
        "meaning": "xổ số; bốc thăm",
        "before": "スーパーで買い物をして",
        "after": "を引いたら、テレビが当たった。",
        "translation": "Tôi mua sắm ở siêu thị, bốc thăm và trúng một chiếc TV."
    },
    {
        "word": "近道",
        "reading": "ちかみち",
        "meaning": "đường tắt; đi đường tắt",
        "before": "駅への",
        "after": "を通る。",
        "translation": "Đi đường tắt đến nhà ga."
    },
    {
        "word": "中心",
        "reading": "ちゅうしん",
        "meaning": "trung tâm; trọng tâm",
        "before": "月は地球を",
        "after": "に回っている。",
        "translation": "Mặt trăng quay quanh Trái Đất."
    },
    {
        "word": "辺り",
        "reading": "あたり",
        "meaning": "khu vực xung quanh; vùng lân cận",
        "before": "この",
        "after": "は、10年前までは林だった。",
        "translation": "Khu vực này cho đến 10 năm trước vẫn là rừng."
    },
    {
        "word": "周り／回り",
        "reading": "まわり",
        "meaning": "xung quanh; vòng quanh",
        "before": "池の",
        "after": "を歩く。",
        "translation": "Đi bộ quanh hồ."
    },
    {
        "word": "穴",
        "reading": "あな",
        "meaning": "cái lỗ; hang; hố",
        "before": "地面に",
        "after": "を掘る。",
        "translation": "Đào một cái hố trên mặt đất."
    },
    {
        "word": "列",
        "reading": "れつ",
        "meaning": "hàng; dãy; hàng người",
        "before": "入り口の前には長い",
        "after": "ができていた。",
        "translation": "Một hàng dài đã hình thành trước lối vào."
    },
    {
        "word": "幅",
        "reading": "はば",
        "meaning": "chiều rộng; biên độ",
        "before": "道の",
        "after": "が広い。",
        "translation": "Con đường rộng."
    },
    {
        "word": "範囲",
        "reading": "はんい",
        "meaning": "phạm vi",
        "before": "試験の",
        "after": "",
        "translation": "phạm vi bài thi"
    },
    {
        "word": "内容",
        "reading": "ないよう",
        "meaning": "nội dung",
        "before": "このレポートは",
        "after": "はよいが、形式は少し直したほうがいい。",
        "translation": "Nội dung báo cáo này tốt, nhưng nên chỉnh sửa hình thức một chút."
    },
    {
        "word": "中身",
        "reading": "なかみ",
        "meaning": "bên trong; nội dung bên trong",
        "before": "箱を開けて",
        "after": "を見る。",
        "translation": "Mở hộp và xem bên trong."
    },
    {
        "word": "特徴",
        "reading": "とくちょう",
        "meaning": "đặc điểm; nét đặc trưng",
        "before": "商品の",
        "after": "を確かめる。",
        "translation": "Kiểm tra đặc điểm của sản phẩm."
    },
    {
        "word": "普通",
        "reading": "ふつう",
        "meaning": "bình thường; thông thường",
        "before": "私は",
        "after": "、朝食にはパンを食べる。",
        "translation": "Thông thường tôi ăn bánh mì vào bữa sáng."
    },
    {
        "word": "当たり前",
        "reading": "あたりまえ",
        "meaning": "đương nhiên; lẽ thường",
        "before": "そんなひどいことを言われたら、怒るのが",
        "after": "だ。",
        "translation": "Bị nói những lời tồi tệ như vậy thì tức giận là chuyện đương nhiên."
    },
    {
        "word": "偽",
        "reading": "にせ",
        "meaning": "giả; giả mạo",
        "before": "",
        "after": "の銀行員にだまされてお金を取られた。",
        "translation": "Tôi bị kẻ giả danh nhân viên ngân hàng lừa và lấy mất tiền."
    },
    {
        "word": "別",
        "reading": "べつ",
        "meaning": "khác; riêng; phân biệt",
        "before": "恋愛と結婚は",
        "after": "だ。",
        "translation": "Tình yêu và hôn nhân là hai chuyện khác nhau."
    },
    {
        "word": "国籍",
        "reading": "こくせき",
        "meaning": "quốc tịch",
        "before": "彼はずっとアメリカで暮らしているが、",
        "after": "は日本だ。",
        "translation": "Anh ấy sống ở Mỹ từ lâu nhưng quốc tịch là Nhật Bản."
    },
    {
        "word": "東洋",
        "reading": "とうよう",
        "meaning": "phương Đông",
        "before": "",
        "after": "と西洋の文化を比べる。",
        "translation": "So sánh văn hóa phương Đông và phương Tây."
    },
    {
        "word": "西洋",
        "reading": "せいよう",
        "meaning": "phương Tây",
        "before": "東洋と",
        "after": "の文化を比べる。",
        "translation": "So sánh văn hóa phương Đông và phương Tây."
    },
    {
        "word": "国際",
        "reading": "こくさい",
        "meaning": "quốc tế",
        "before": "日本企業の海外支社でのトラブルが",
        "after": "問題に発展した。",
        "translation": "Rắc rối tại chi nhánh ở nước ngoài của một công ty Nhật đã phát triển thành vấn đề quốc tế."
    },
    {
        "word": "自然",
        "reading": "しぜん",
        "meaning": "tự nhiên; thiên nhiên",
        "before": "山や海へ行って、",
        "after": "の中で過ごす。",
        "translation": "Đi đến núi và biển, rồi dành thời gian giữa thiên nhiên."
    },
    {
        "word": "景色",
        "reading": "けしき",
        "meaning": "phong cảnh; cảnh vật",
        "before": "初めて日本の山に行った。すばらしい",
        "after": "だった。",
        "translation": "Tôi lần đầu đến vùng núi Nhật Bản. Phong cảnh thật tuyệt vời."
    },
    {
        "word": "宗教",
        "reading": "しゅうきょう",
        "meaning": "tôn giáo",
        "before": "世界にはいろいろな",
        "after": "がある。",
        "translation": "Trên thế giới có nhiều tôn giáo khác nhau."
    },
    {
        "word": "愛",
        "reading": "あい",
        "meaning": "tình yêu; yêu thương",
        "before": "私は家族を",
        "after": "している。",
        "translation": "Tôi yêu gia đình mình."
    },
    {
        "word": "届く",
        "reading": "とどく",
        "meaning": "được gửi đến; đến nơi; với tới",
        "before": "父から手紙が",
        "after": "いた。",
        "translation": "Tôi nhận được thư từ bố."
    },
    {
        "word": "届ける",
        "reading": "とどける",
        "meaning": "gửi; mang đến; giao đến",
        "before": "隣の家に旅行のおみやげを",
        "after": "た。",
        "translation": "Tôi đã mang quà lưu niệm từ chuyến du lịch đến nhà hàng xóm."
    },
    {
        "word": "掻く",
        "reading": "かく",
        "meaning": "gãi; đổ (mồ hôi); chịu (xấu hổ)",
        "before": "頭を",
        "after": "く。",
        "translation": "Gãi đầu."
    },
    {
        "word": "つかむ",
        "reading": "つかむ",
        "meaning": "nắm; chộp lấy; nắm bắt",
        "before": "電車で突然腕を",
        "after": "まれてびっくりした。",
        "translation": "Tôi giật mình khi bất ngờ bị nắm lấy cánh tay trên tàu."
    },
    {
        "word": "握る",
        "reading": "にぎる",
        "meaning": "nắm; siết; cầm",
        "before": "子どもはこわがって母親の手を強く",
        "after": "った。",
        "translation": "Đứa trẻ sợ hãi và nắm chặt tay mẹ."
    },
    {
        "word": "押さえる",
        "reading": "おさえる",
        "meaning": "giữ; đè; chặn; ấn",
        "before": "後ろの人のためにドアを",
        "after": "えて待った。",
        "translation": "Tôi giữ cửa chờ để người phía sau đi qua."
    },
    {
        "word": "近づく",
        "reading": "ちかづく",
        "meaning": "đến gần; tiến lại gần",
        "before": "台風が日本列島に",
        "after": "く。",
        "translation": "Cơn bão tiến gần quần đảo Nhật Bản."
    },
    {
        "word": "近づける",
        "reading": "ちかづける",
        "meaning": "đưa lại gần",
        "before": "顔を絵に",
        "after": "けてよく見る。",
        "translation": "Đưa mặt lại gần bức tranh để nhìn kỹ."
    },
    {
        "word": "合う",
        "reading": "あう",
        "meaning": "hợp; vừa; khớp; gặp nhau",
        "before": "このスーツに",
        "after": "うネクタイがほしい。",
        "translation": "Tôi muốn một chiếc cà vạt hợp với bộ vest này."
    },
    {
        "word": "合わせる",
        "reading": "あわせる",
        "meaning": "kết hợp; điều chỉnh; làm cho khớp",
        "before": "みんなで力を",
        "after": "わせてがんばりましょう。",
        "translation": "Mọi người hãy cùng hợp sức và cố gắng."
    },
    {
        "word": "当たる",
        "reading": "あたる",
        "meaning": "trúng; va vào; chiếu vào",
        "before": "宝くじが",
        "after": "たる。",
        "translation": "Trúng xổ số."
    },
    {
        "word": "当てる",
        "reading": "あてる",
        "meaning": "đánh trúng; đoán đúng; áp vào",
        "before": "クイズの答えを",
        "after": "てる。",
        "translation": "Đoán đáp án câu đố."
    },
    {
        "word": "比べる",
        "reading": "くらべる",
        "meaning": "so sánh",
        "before": "東京と大阪の人口を",
        "after": "べる。",
        "translation": "So sánh dân số Tokyo và Osaka."
    },
    {
        "word": "似合う",
        "reading": "にあう",
        "meaning": "hợp; phù hợp (quần áo/vẻ ngoài)",
        "before": "彼には似合いそうなネクタイを",
        "after": "がした。",
        "translation": "Tôi tìm một chiếc cà vạt có vẻ hợp với anh ấy."
    },
    {
        "word": "似る",
        "reading": "にる",
        "meaning": "giống; tương tự",
        "before": "彼女は弟とよく",
        "after": "ている。",
        "translation": "Cô ấy rất giống em trai mình."
    },
    {
        "word": "似せる",
        "reading": "にせる",
        "meaning": "làm cho giống; bắt chước",
        "before": "歌手に声を",
        "after": "せて歌う。",
        "translation": "Hát với giọng bắt chước ca sĩ."
    },
    {
        "word": "分かれる",
        "reading": "わかれる",
        "meaning": "chia ra; phân chia; bất đồng",
        "before": "クラスで二つのチームに",
        "after": "かれてサッカーをした。",
        "translation": "Cả lớp chia thành hai đội để chơi bóng đá."
    },
    {
        "word": "分ける",
        "reading": "わける",
        "meaning": "chia; phân chia",
        "before": "クラスを二つのチームに",
        "after": "けてサッカーをした。",
        "translation": "Chia lớp thành hai đội để chơi bóng đá."
    },
    {
        "word": "足す",
        "reading": "たす",
        "meaning": "cộng; thêm vào",
        "before": "4に6を",
        "after": "すと10になる。",
        "translation": "Cộng 4 với 6 sẽ bằng 10."
    },
    {
        "word": "引く",
        "reading": "ひく",
        "meaning": "trừ; kéo; kẻ (đường)",
        "before": "10から8を",
        "after": "くと2になる。",
        "translation": "Lấy 10 trừ 8 còn 2."
    },
    {
        "word": "増える",
        "reading": "ふえる",
        "meaning": "tăng lên; gia tăng",
        "before": "貯金が",
        "after": "える。",
        "translation": "Tiền tiết kiệm tăng lên."
    },
    {
        "word": "増やす",
        "reading": "ふやす",
        "meaning": "làm tăng; tăng thêm",
        "before": "貯金を",
        "after": "やす。",
        "translation": "Tăng tiền tiết kiệm."
    },
    {
        "word": "減る",
        "reading": "へる",
        "meaning": "giảm xuống; ít đi",
        "before": "貯金が",
        "after": "る。",
        "translation": "Tiền tiết kiệm giảm đi."
    },
    {
        "word": "減らす",
        "reading": "へらす",
        "meaning": "làm giảm; cắt giảm",
        "before": "貯金を",
        "after": "らす。",
        "translation": "Giảm tiền tiết kiệm."
    },
    {
        "word": "変わる",
        "reading": "かわる",
        "meaning": "thay đổi; biến đổi (nội động từ)",
        "before": "信号が青から赤に",
        "after": "わった。",
        "translation": "Đèn tín hiệu đã chuyển từ xanh sang đỏ."
    },
    {
        "word": "変える",
        "reading": "かえる",
        "meaning": "thay đổi; biến đổi (ngoại động từ)",
        "before": "今の人生を",
        "after": "えたい。",
        "translation": "Tôi muốn thay đổi cuộc sống hiện tại."
    },
    {
        "word": "代わる／替わる／換わる",
        "reading": "かわる",
        "meaning": "được thay thế; đổi chỗ; thay ca",
        "before": "4月に店長が",
        "after": "わった。",
        "translation": "Tháng Tư, quản lý cửa hàng đã được thay đổi."
    },
    {
        "word": "代える／替える／換える",
        "reading": "かえる",
        "meaning": "thay thế; đổi; hoán đổi",
        "before": "古くなった電球を新しいのと",
        "after": "えた。",
        "translation": "Tôi đã thay bóng đèn cũ bằng bóng mới."
    },
    {
        "word": "返る",
        "reading": "かえる",
        "meaning": "được trả lại; quay trở lại",
        "before": "友だちに貸したお金が",
        "after": "ってきた。",
        "translation": "Số tiền tôi cho bạn mượn đã được trả lại."
    },
    {
        "word": "返す",
        "reading": "かえす",
        "meaning": "trả lại",
        "before": "この本は2週間以内に図書館に",
        "after": "さなければならない。",
        "translation": "Cuốn sách này phải được trả cho thư viện trong vòng hai tuần."
    },
    {
        "word": "譲る",
        "reading": "ゆずる",
        "meaning": "nhường; nhượng lại; chuyển nhượng",
        "before": "電車の中で、お年寄りに席を",
        "after": "った。",
        "translation": "Tôi đã nhường chỗ cho người cao tuổi trên tàu điện."
    },
    {
        "word": "助かる",
        "reading": "たすかる",
        "meaning": "được cứu; được giúp đỡ; may quá",
        "before": "火事が起きたが、3人が",
        "after": "かった。",
        "translation": "Hỏa hoạn xảy ra nhưng ba người đã được cứu."
    },
    {
        "word": "助ける",
        "reading": "たすける",
        "meaning": "cứu; giúp đỡ",
        "before": "川に落ちた子どもを",
        "after": "けた。",
        "translation": "Tôi đã cứu đứa trẻ rơi xuống sông."
    },
    {
        "word": "いじめる",
        "reading": "いじめる",
        "meaning": "bắt nạt; ức hiếp",
        "before": "子どもを",
        "after": "じめる。",
        "translation": "Bắt nạt trẻ em."
    },
    {
        "word": "だます",
        "reading": "だます",
        "meaning": "lừa; đánh lừa",
        "before": "彼は「独身だ」と",
        "after": "まして5人の女性とつきあっていた。",
        "translation": "Anh ta lừa rằng mình độc thân và hẹn hò với năm phụ nữ."
    },
    {
        "word": "盗む",
        "reading": "ぬすむ",
        "meaning": "ăn trộm; đánh cắp",
        "before": "お金を",
        "after": "まれてしまった。",
        "translation": "Tiền đã bị đánh cắp mất."
    },
    {
        "word": "刺さる",
        "reading": "ささる",
        "meaning": "bị đâm; mắc vào",
        "before": "指にとげが",
        "after": "さって痛い。",
        "translation": "Một cái gai đâm vào ngón tay khiến tôi đau."
    },
    {
        "word": "刺す",
        "reading": "さす",
        "meaning": "đâm; chích",
        "before": "背にとげを",
        "after": "してしまった。",
        "translation": "Tôi đã bị một cái gai đâm vào lưng."
    },
    {
        "word": "殺す",
        "reading": "ころす",
        "meaning": "giết",
        "before": "戦争で多くの人が",
        "after": "された。",
        "translation": "Nhiều người đã thiệt mạng trong chiến tranh."
    },
    {
        "word": "隠れる",
        "reading": "かくれる",
        "meaning": "ẩn nấp; trốn",
        "before": "逃げた犯人は家に",
        "after": "くれていた。",
        "translation": "Tên tội phạm bỏ trốn đã ẩn náu trong nhà."
    },
    {
        "word": "隠す",
        "reading": "かくす",
        "meaning": "giấu; che giấu",
        "before": "お金を引き出しの奥に",
        "after": "した。",
        "translation": "Tôi giấu tiền ở sâu trong ngăn kéo."
    },
    {
        "word": "埋まる",
        "reading": "うまる",
        "meaning": "bị lấp; bị chôn vùi; được lấp đầy",
        "before": "山がくずれて家が",
        "after": "まってしまった。",
        "translation": "Núi sạt lở và căn nhà bị vùi lấp."
    },
    {
        "word": "埋める",
        "reading": "うめる",
        "meaning": "chôn; lấp; điền vào",
        "before": "土を入れて穴を",
        "after": "めた。",
        "translation": "Cho đất vào và lấp cái hố."
    },
    {
        "word": "囲む",
        "reading": "かこむ",
        "meaning": "bao quanh; vây quanh",
        "before": "テーブルを",
        "after": "んで座る。",
        "translation": "Ngồi quây quần quanh bàn."
    },
    {
        "word": "詰まる",
        "reading": "つまる",
        "meaning": "bị nhét đầy; bị tắc; bị rút ngắn",
        "before": "かばんにたくさん荷物が",
        "after": "まっていて重い。",
        "translation": "Trong túi nhét đầy đồ nên rất nặng."
    },
    {
        "word": "詰める",
        "reading": "つめる",
        "meaning": "nhét đầy; đóng gói; rút ngắn",
        "before": "かばんに荷物を",
        "after": "める。",
        "translation": "Nhét hành lý vào túi."
    },
    {
        "word": "開く",
        "reading": "ひらく",
        "meaning": "mở; nở; tổ chức (sự kiện)",
        "before": "ドアが",
        "after": "く。",
        "translation": "Cánh cửa mở ra."
    },
    {
        "word": "閉じる",
        "reading": "とじる",
        "meaning": "đóng; khép lại",
        "before": "エレベーターのドアが",
        "after": "じた。",
        "translation": "Cửa thang máy đã đóng lại."
    },
    {
        "word": "飛ぶ",
        "reading": "とぶ",
        "meaning": "bay; nhảy vọt; mất dữ liệu",
        "before": "鳥が空を",
        "after": "んでいる。",
        "translation": "Chim đang bay trên trời."
    },
    {
        "word": "飛ばす",
        "reading": "とばす",
        "meaning": "làm bay; bỏ qua; phóng nhanh",
        "before": "一行",
        "after": "ばして読んでしまった。",
        "translation": "Tôi đã đọc bỏ qua một dòng."
    },
    {
        "word": "振る",
        "reading": "ふる",
        "meaning": "vẫy; lắc; hất; từ chối",
        "before": "この飲み物は、よく",
        "after": "ってからお飲みください。",
        "translation": "Hãy lắc kỹ thức uống này trước khi uống."
    },
    {
        "word": "めくる",
        "reading": "めくる",
        "meaning": "lật (trang); giở",
        "before": "カレンダーを",
        "after": "くる。",
        "translation": "Lật tờ lịch."
    },
    {
        "word": "見かける",
        "reading": "みかける",
        "meaning": "bắt gặp; tình cờ nhìn thấy",
        "before": "駅で偶然、昔の友だちを",
        "after": "かけた。",
        "translation": "Tôi tình cờ gặp lại người bạn cũ ở nhà ga."
    },
    {
        "word": "確かめる",
        "reading": "たしかめる",
        "meaning": "xác nhận; kiểm tra cho chắc",
        "before": "ファックスが届いたかどうか、相手に電話して",
        "after": "かめた。",
        "translation": "Tôi gọi điện cho đối phương để xác nhận xem fax đã đến chưa."
    },
    {
        "word": "試す",
        "reading": "ためす",
        "meaning": "thử; kiểm nghiệm",
        "before": "自分の力を",
        "after": "すために、テストを受けた。",
        "translation": "Tôi làm bài kiểm tra để thử năng lực của bản thân."
    },
    {
        "word": "繰り返す",
        "reading": "くりかえす",
        "meaning": "lặp lại; nhắc lại",
        "before": "同じ失敗を",
        "after": "り返してはいけません。",
        "translation": "Không được lặp lại cùng một lỗi."
    },
    {
        "word": "訳す",
        "reading": "やくす",
        "meaning": "dịch (ngôn ngữ)",
        "before": "文章を日本語に",
        "after": "す。",
        "translation": "Dịch đoạn văn sang tiếng Nhật."
    },
    {
        "word": "行う",
        "reading": "おこなう",
        "meaning": "tiến hành; tổ chức; thực hiện",
        "before": "試験を",
        "after": "う。",
        "translation": "Tiến hành kỳ thi."
    },
    {
        "word": "間違う",
        "reading": "まちがう",
        "meaning": "nhầm; sai (nội động từ)",
        "before": "この計算は",
        "after": "っている。",
        "translation": "Phép tính này sai."
    },
    {
        "word": "間違える",
        "reading": "まちがえる",
        "meaning": "nhầm lẫn; làm sai (ngoại động từ)",
        "before": "テストの答えを",
        "after": "違えた。",
        "translation": "Tôi đã trả lời sai câu hỏi trong bài kiểm tra."
    },
    {
        "word": "許す",
        "reading": "ゆるす",
        "meaning": "tha thứ; cho phép",
        "before": "子どもには、1日1時間だけゲームをすることを",
        "after": "している。",
        "translation": "Tôi chỉ cho phép trẻ chơi game một tiếng mỗi ngày."
    },
    {
        "word": "慣れる",
        "reading": "なれる",
        "meaning": "quen; thích nghi",
        "before": "日本へ来て半年たって、生活にも",
        "after": "れた。",
        "translation": "Sau nửa năm đến Nhật, tôi đã quen với cuộc sống ở đây."
    },
    {
        "word": "慣らす",
        "reading": "ならす",
        "meaning": "làm quen; tập cho quen",
        "before": "運動をして体を",
        "after": "らしてからプールに入ったほうがいい。",
        "translation": "Nên vận động để làm quen cơ thể trước khi xuống hồ bơi."
    },
    {
        "word": "立つ",
        "reading": "たつ",
        "meaning": "đứng; mọc/lắp dựng lên",
        "before": "名前を呼ばれたら",
        "after": "ってください。",
        "translation": "Khi được gọi tên, hãy đứng lên."
    },
    {
        "word": "立てる",
        "reading": "たてる",
        "meaning": "dựng; dựng lên; đặt đứng",
        "before": "屋根の上にアンテナを",
        "after": "てる。",
        "translation": "Dựng ăng-ten trên mái nhà."
    },
    {
        "word": "建つ",
        "reading": "たつ",
        "meaning": "được xây dựng; mọc lên",
        "before": "家の前に大きなマンションが",
        "after": "った。",
        "translation": "Một tòa chung cư lớn đã được xây trước nhà."
    },
    {
        "word": "建てる",
        "reading": "たてる",
        "meaning": "xây dựng",
        "before": "都心に家を",
        "after": "てるのは大変だ。",
        "translation": "Xây nhà ở trung tâm thành phố rất vất vả."
    },
    {
        "word": "育つ",
        "reading": "そだつ",
        "meaning": "lớn lên; trưởng thành",
        "before": "親は子どもが立派に",
        "after": "つのを望んでいる。",
        "translation": "Cha mẹ mong con cái trưởng thành tốt đẹp."
    },
    {
        "word": "育てる",
        "reading": "そだてる",
        "meaning": "nuôi dưỡng; trồng; đào tạo",
        "before": "あの会社は人材を",
        "after": "てるのがうまい。",
        "translation": "Công ty đó rất giỏi đào tạo nhân tài."
    },
    {
        "word": "生える",
        "reading": "はえる",
        "meaning": "mọc; mọc lên",
        "before": "ひげが",
        "after": "える。",
        "translation": "Râu mọc lên."
    },
    {
        "word": "生やす",
        "reading": "はやす",
        "meaning": "để mọc; nuôi (râu/tóc)",
        "before": "ひげを",
        "after": "やす。",
        "translation": "Nuôi râu."
    },
    {
        "word": "汚れる",
        "reading": "よごれる",
        "meaning": "bị bẩn; vấy bẩn",
        "before": "泥遊びをして服が",
        "after": "れた。",
        "translation": "Chơi nghịch bùn nên quần áo bị bẩn."
    },
    {
        "word": "汚す",
        "reading": "よごす",
        "meaning": "làm bẩn; làm vấy bẩn",
        "before": "泥遊びをして服を",
        "after": "した。",
        "translation": "Chơi nghịch bùn và làm bẩn quần áo."
    },
    {
        "word": "壊れる",
        "reading": "こわれる",
        "meaning": "bị hỏng; bị vỡ",
        "before": "時計が",
        "after": "れた。",
        "translation": "Đồng hồ bị hỏng."
    },
    {
        "word": "壊す",
        "reading": "こわす",
        "meaning": "làm hỏng; phá hỏng",
        "before": "子どもは新しいおもちゃをすぐに",
        "after": "してしまう。",
        "translation": "Trẻ con thường nhanh chóng làm hỏng đồ chơi mới."
    },
    {
        "word": "割れる",
        "reading": "われる",
        "meaning": "bị vỡ; nứt; chia rẽ",
        "before": "ガラスのコップが",
        "after": "れた。",
        "translation": "Chiếc cốc thủy tinh bị vỡ."
    },
    {
        "word": "割る",
        "reading": "わる",
        "meaning": "làm vỡ; chia; chia (số)",
        "before": "卵を",
        "after": "ってボウルに入れる。",
        "translation": "Đập trứng vào bát."
    },
    {
        "word": "折れる",
        "reading": "おれる",
        "meaning": "bị gãy; bị bẻ cong",
        "before": "強い風で枝が",
        "after": "れた。",
        "translation": "Cành cây bị gãy do gió mạnh."
    },
    {
        "word": "折る",
        "reading": "おる",
        "meaning": "bẻ; gấp",
        "before": "メキシコで足の骨を",
        "after": "ってしまった。",
        "translation": "Tôi đã bị gãy xương chân ở Mexico."
    },
    {
        "word": "破れる",
        "reading": "やぶれる",
        "meaning": "bị rách; bị xé",
        "before": "シャツが",
        "after": "れた。",
        "translation": "Chiếc áo sơ mi bị rách."
    },
    {
        "word": "破る",
        "reading": "やぶる",
        "meaning": "xé; phá vỡ (kỷ lục/quy tắc)",
        "before": "紙を",
        "after": "る。",
        "translation": "Xé giấy."
    },
    {
        "word": "曲がる",
        "reading": "まがる",
        "meaning": "cong; rẽ; ngoặt",
        "before": "この角を右に",
        "after": "がって50メートルほど行くと、銀行があります。",
        "translation": "Rẽ phải ở góc này và đi khoảng 50 mét sẽ thấy ngân hàng."
    },
    {
        "word": "曲げる",
        "reading": "まげる",
        "meaning": "bẻ cong; uốn cong",
        "before": "針金を",
        "after": "げる。",
        "translation": "Uốn cong sợi dây kim loại."
    },
    {
        "word": "外れる",
        "reading": "はずれる",
        "meaning": "tuột ra; lệch; không trúng",
        "before": "ボタンが",
        "after": "ずれる。",
        "translation": "Cái cúc bị tuột."
    },
    {
        "word": "外す",
        "reading": "はずす",
        "meaning": "tháo ra; bỏ ra; loại ra",
        "before": "メガネを",
        "after": "ずす。",
        "translation": "Tháo kính ra."
    },
    {
        "word": "揺れる",
        "reading": "ゆれる",
        "meaning": "rung; lắc; dao động",
        "before": "風で木の葉が",
        "after": "れている。",
        "translation": "Lá cây đang rung theo gió."
    },
    {
        "word": "揺らす",
        "reading": "ゆらす",
        "meaning": "làm rung; đung đưa",
        "before": "子どもの乗ったブランコを",
        "after": "らして遊ばせた。",
        "translation": "Tôi đẩy chiếc xích đu có đứa trẻ ngồi để nó chơi."
    },
    {
        "word": "流れる",
        "reading": "ながれる",
        "meaning": "chảy; trôi; được phát (nhạc/tin)",
        "before": "川にたくさんのごみが",
        "after": "れている。",
        "translation": "Có rất nhiều rác đang trôi trên sông."
    },
    {
        "word": "流す",
        "reading": "ながす",
        "meaning": "làm chảy; xả; phát (nhạc/tin)",
        "before": "トイレの水を",
        "after": "す。",
        "translation": "Xả nước bồn cầu."
    },
    {
        "word": "濡れる",
        "reading": "ぬれる",
        "meaning": "bị ướt",
        "before": "雨に",
        "after": "れて、かぜをひいた。",
        "translation": "Tôi bị ướt mưa nên bị cảm."
    },
    {
        "word": "濡らす",
        "reading": "ぬらす",
        "meaning": "làm ướt",
        "before": "水をこぼして、服を",
        "after": "らしてしまった。",
        "translation": "Tôi làm đổ nước và khiến quần áo bị ướt."
    },
    {
        "word": "迷う",
        "reading": "まよう",
        "meaning": "lạc đường; phân vân",
        "before": "日本で就職するか、国に帰るか",
        "after": "っている。",
        "translation": "Tôi đang phân vân không biết nên tìm việc ở Nhật hay trở về nước."
    },
    {
        "word": "悩む",
        "reading": "なやむ",
        "meaning": "lo lắng; trăn trở; phiền muộn",
        "before": "彼女は難しい恋に",
        "after": "んでいる。",
        "translation": "Cô ấy đang đau khổ vì một mối tình trắc trở."
    },
    {
        "word": "慌てる",
        "reading": "あわてる",
        "meaning": "hoảng hốt; cuống quýt",
        "before": "学校に遅れそうになって、",
        "after": "て家を出た。",
        "translation": "Sắp muộn học nên tôi cuống cuồng rời khỏi nhà."
    },
    {
        "word": "冷める／覚める",
        "reading": "さめる",
        "meaning": "nguội đi; tỉnh giấc; hết say",
        "before": "夜中に何度も目が",
        "after": "めた。",
        "translation": "Tôi tỉnh giấc nhiều lần giữa đêm."
    },
    {
        "word": "冷ます／覚ます",
        "reading": "さます",
        "meaning": "làm nguội; làm tỉnh táo",
        "before": "少し酔いを",
        "after": "ましてから帰ろう。",
        "translation": "Hãy tỉnh rượu một chút rồi hãy về."
    },
    {
        "word": "眠る",
        "reading": "ねむる",
        "meaning": "ngủ; chìm vào giấc ngủ",
        "before": "入試の前の日、緊張してよく",
        "after": "れなかった。",
        "translation": "Đêm trước kỳ thi tuyển sinh, tôi căng thẳng nên không ngủ ngon."
    },
    {
        "word": "祈る",
        "reading": "いのる",
        "meaning": "cầu nguyện; cầu mong",
        "before": "家族の健康を神に",
        "after": "った。",
        "translation": "Tôi cầu Chúa ban sức khỏe cho gia đình."
    },
    {
        "word": "祝う",
        "reading": "いわう",
        "meaning": "chúc mừng; kỷ niệm",
        "before": "友人の成功を",
        "after": "って乾杯した。",
        "translation": "Chúng tôi chúc mừng thành công của bạn và nâng ly."
    },
    {
        "word": "感じる",
        "reading": "かんじる",
        "meaning": "cảm thấy; cảm nhận",
        "before": "寒さや痛みを",
        "after": "じる。",
        "translation": "Cảm nhận cái lạnh và cơn đau."
    },
    {
        "word": "クラスメート",
        "reading": "クラスメート",
        "meaning": "bạn cùng lớp",
        "before": "",
        "after": "と仲よくする。",
        "translation": "Hòa đồng với bạn cùng lớp."
    },
    {
        "word": "グループ",
        "reading": "グループ",
        "meaning": "nhóm",
        "before": "3人の",
        "after": "で旅行をする。",
        "translation": "Đi du lịch theo nhóm ba người."
    },
    {
        "word": "チーム",
        "reading": "チーム",
        "meaning": "đội; nhóm",
        "before": "私たちの",
        "after": "が勝った。",
        "translation": "Đội của chúng tôi đã thắng."
    },
    {
        "word": "プロフェッショナル／プロ",
        "reading": "プロフェッショナル／プロ",
        "meaning": "người chuyên nghiệp; chuyên gia",
        "before": "",
        "after": "のサッカー選手になりたい。",
        "translation": "Tôi muốn trở thành cầu thủ bóng đá chuyên nghiệp."
    },
    {
        "word": "アマチュア／アマ",
        "reading": "アマチュア／アマ",
        "meaning": "nghiệp dư; không chuyên",
        "before": "この絵は",
        "after": "の作品とは思えないほどすばらしい。",
        "translation": "Bức tranh này tuyệt vời đến mức khó tin là tác phẩm của một người nghiệp dư."
    },
    {
        "word": "トレーニング",
        "reading": "トレーニング",
        "meaning": "luyện tập; rèn luyện",
        "before": "勝つためには毎日の",
        "after": "が必要だ。",
        "translation": "Để chiến thắng, cần luyện tập mỗi ngày."
    },
    {
        "word": "マッサージ",
        "reading": "マッサージ",
        "meaning": "mát-xa; xoa bóp",
        "before": "頭を",
        "after": "してもらうと気持ちがいい。",
        "translation": "Được mát-xa đầu thì cảm thấy rất dễ chịu."
    },
    {
        "word": "アドバイス",
        "reading": "アドバイス",
        "meaning": "lời khuyên; tư vấn",
        "before": "後輩に仕事のやり方について",
        "after": "をする。",
        "translation": "Đưa lời khuyên cho đàn em về cách làm việc."
    },
    {
        "word": "アイデア／アイディア",
        "reading": "アイデア／アイディア",
        "meaning": "ý tưởng",
        "before": "いい",
        "after": "が浮かんだ。",
        "translation": "Tôi nảy ra một ý tưởng hay."
    },
    {
        "word": "トップ",
        "reading": "トップ",
        "meaning": "đứng đầu; hàng đầu; vị trí đầu tiên",
        "before": "彼はクラスで",
        "after": "の成績だ。",
        "translation": "Anh ấy có thành tích đứng đầu lớp."
    },
    {
        "word": "スピード",
        "reading": "スピード",
        "meaning": "tốc độ",
        "before": "先生の話す",
        "after": "が速すぎて理解できない。",
        "translation": "Tốc độ nói của giáo viên quá nhanh nên tôi không hiểu được."
    },
    {
        "word": "ラッシュ",
        "reading": "ラッシュ",
        "meaning": "giờ cao điểm; sự ùn tắc",
        "before": "年末年始は、帰省",
        "after": "でチケットがとりにくい。",
        "translation": "Vào dịp cuối năm đầu năm, vé khó mua do cao điểm về quê."
    },
    {
        "word": "バイク",
        "reading": "バイク",
        "meaning": "xe máy",
        "before": "",
        "after": "に乗る。",
        "translation": "Đi xe máy."
    },
    {
        "word": "ヘルメット",
        "reading": "ヘルメット",
        "meaning": "mũ bảo hiểm",
        "before": "バイクに乗るときは、",
        "after": "をかぶる。",
        "translation": "Khi đi xe máy, hãy đội mũ bảo hiểm."
    },
    {
        "word": "コンタクトレンズ／コンタクト",
        "reading": "コンタクトレンズ／コンタクト",
        "meaning": "kính áp tròng",
        "before": "",
        "after": "をする。",
        "translation": "Đeo kính áp tròng."
    },
    {
        "word": "ガラス",
        "reading": "ガラス",
        "meaning": "kính; thủy tinh",
        "before": "ボールをぶつけて窓",
        "after": "を割ってしまった。",
        "translation": "Tôi ném bóng trúng và làm vỡ kính cửa sổ."
    },
    {
        "word": "プラスチック",
        "reading": "プラスチック",
        "meaning": "nhựa",
        "before": "「",
        "after": "製品は生ごみの中に入れないでください」",
        "translation": "“Xin đừng bỏ sản phẩm nhựa vào rác hữu cơ.”"
    },
    {
        "word": "ベランダ",
        "reading": "ベランダ",
        "meaning": "ban công",
        "before": "",
        "after": "に洗たく物を干す。",
        "translation": "Phơi quần áo trên ban công."
    },
    {
        "word": "ペット",
        "reading": "ペット",
        "meaning": "thú cưng",
        "before": "アパートなので、",
        "after": "が飼えない。",
        "translation": "Vì ở căn hộ nên tôi không thể nuôi thú cưng."
    },
    {
        "word": "ベンチ",
        "reading": "ベンチ",
        "meaning": "ghế băng",
        "before": "公園の",
        "after": "で休む。",
        "translation": "Nghỉ ngơi trên ghế băng trong công viên."
    },
    {
        "word": "デザイン",
        "reading": "デザイン",
        "meaning": "thiết kế; kiểu dáng",
        "before": "あのドレスは色も",
        "after": "もいい。",
        "translation": "Chiếc váy đó có màu sắc và thiết kế đều đẹp."
    },
    {
        "word": "バーゲンセール／バーゲン／セール",
        "reading": "バーゲンセール／バーゲン／セール",
        "meaning": "đợt giảm giá; đợt bán hàng khuyến mãi",
        "before": "デパートで今",
        "after": "をしている。",
        "translation": "Hiện tại cửa hàng bách hóa đang có đợt giảm giá."
    },
    {
        "word": "パート",
        "reading": "パート",
        "meaning": "việc làm bán thời gian",
        "before": "母は週三日、スーパーで",
        "after": "をしている。",
        "translation": "Mẹ tôi làm bán thời gian ở siêu thị ba ngày một tuần."
    },
    {
        "word": "コンビニエンスストア／コンビニ",
        "reading": "コンビニエンスストア／コンビニ",
        "meaning": "cửa hàng tiện lợi",
        "before": "",
        "after": "",
        "translation": ""
    },
    {
        "word": "レジ",
        "reading": "レジ",
        "meaning": "quầy thu ngân; máy tính tiền",
        "before": "スーパーで",
        "after": "のアルバイトをしている。",
        "translation": "Tôi làm thêm ở quầy thu ngân siêu thị."
    },
    {
        "word": "レシート",
        "reading": "レシート",
        "meaning": "hóa đơn (mua hàng)",
        "before": "レジでお金を払って、",
        "after": "を受け取る。",
        "translation": "Trả tiền ở quầy thu ngân và nhận hóa đơn."
    },
    {
        "word": "インスタント",
        "reading": "インスタント",
        "meaning": "ăn liền; hòa tan",
        "before": "",
        "after": "食品は便利だ。",
        "translation": "Thực phẩm ăn liền rất tiện lợi."
    },
    {
        "word": "ファストフード",
        "reading": "ファストフード",
        "meaning": "đồ ăn nhanh",
        "before": "そばは江戸時代の",
        "after": "だった。",
        "translation": "Mì soba từng là món ăn nhanh vào thời Edo."
    },
    {
        "word": "フルーツ",
        "reading": "フルーツ",
        "meaning": "trái cây",
        "before": "暖かいところには、いろいろな",
        "after": "がある。",
        "translation": "Ở những nơi ấm áp có nhiều loại trái cây."
    },
    {
        "word": "デザート",
        "reading": "デザート",
        "meaning": "món tráng miệng",
        "before": "",
        "after": "にアイスクリームを食べる。",
        "translation": "Ăn kem làm món tráng miệng."
    },
    {
        "word": "インターネット",
        "reading": "インターネット",
        "meaning": "Internet",
        "before": "",
        "after": "で世界の環境問題について調べた。",
        "translation": "Tôi đã tìm hiểu về các vấn đề môi trường thế giới trên Internet."
    },
    {
        "word": "チャイム",
        "reading": "チャイム",
        "meaning": "chuông báo; chuông cửa",
        "before": "授業が始まるとき、",
        "after": "が鳴る。",
        "translation": "Chuông reo khi giờ học bắt đầu."
    },
    {
        "word": "アナウンス",
        "reading": "アナウンス",
        "meaning": "thông báo; phát thanh",
        "before": "電車の中で",
        "after": "を聞く。",
        "translation": "Nghe thông báo trên tàu điện."
    },
    {
        "word": "メッセージ",
        "reading": "メッセージ",
        "meaning": "tin nhắn; thông điệp",
        "before": "電話に",
        "after": "を残す。",
        "translation": "Để lại tin nhắn qua điện thoại."
    },
    {
        "word": "パンフレット",
        "reading": "パンフレット",
        "meaning": "tờ giới thiệu; tập gấp quảng cáo",
        "before": "旅行会社で",
        "after": "をたくさんもらってきた。",
        "translation": "Tôi đã lấy nhiều tờ giới thiệu ở công ty du lịch."
    },
    {
        "word": "カード",
        "reading": "カード",
        "meaning": "thẻ; thiệp; card",
        "before": "",
        "after": "を使う。",
        "translation": "Sử dụng thẻ."
    },
    {
        "word": "インタビュー",
        "reading": "インタビュー",
        "meaning": "cuộc phỏng vấn; phỏng vấn",
        "before": "勝ったチームの選手に",
        "after": "する。",
        "translation": "Phỏng vấn cầu thủ của đội chiến thắng."
    },
    {
        "word": "アンケート",
        "reading": "アンケート",
        "meaning": "bảng câu hỏi; khảo sát",
        "before": "「",
        "after": "にご協力ください」",
        "translation": "“Xin vui lòng hợp tác trả lời bảng khảo sát.”"
    },
    {
        "word": "データ",
        "reading": "データ",
        "meaning": "dữ liệu",
        "before": "研究のために、",
        "after": "を集めている。",
        "translation": "Tôi đang thu thập dữ liệu để nghiên cứu."
    },
    {
        "word": "パーセント",
        "reading": "パーセント",
        "meaning": "phần trăm",
        "before": "利用者の80",
        "after": "。",
        "translation": "80 phần trăm người dùng."
    },
    {
        "word": "濃い",
        "reading": "こい",
        "meaning": "đậm; đặc; nồng",
        "before": "コーヒーの味が",
        "after": "。",
        "translation": "Vị cà phê đậm."
    },
    {
        "word": "薄い",
        "reading": "うすい",
        "meaning": "nhạt; loãng; mỏng",
        "before": "この本は字が",
        "after": "。",
        "translation": "Chữ trong cuốn sách này nhạt."
    },
    {
        "word": "酸っぱい",
        "reading": "すっぱい",
        "meaning": "chua",
        "before": "レモンは",
        "after": "。",
        "translation": "Chanh thì chua."
    },
    {
        "word": "臭い",
        "reading": "くさい",
        "meaning": "hôi; có mùi khó chịu",
        "before": "魚を焼いたので台所が",
        "after": "くなった。",
        "translation": "Vì nướng cá nên nhà bếp trở nên bốc mùi."
    },
    {
        "word": "おかしい",
        "reading": "おかしい",
        "meaning": "buồn cười; kỳ lạ; bất thường",
        "before": "パソコンの調子が",
        "after": "。",
        "translation": "Máy tính có vẻ bất thường."
    },
    {
        "word": "かっこいい",
        "reading": "かっこいい",
        "meaning": "đẹp; ngầu; phong độ",
        "before": "あの先輩は",
        "after": "ので人気がある。",
        "translation": "Anh/chị khóa trên đó rất ngầu nên được yêu thích."
    },
    {
        "word": "うまい",
        "reading": "うまい",
        "meaning": "ngon; giỏi; khéo",
        "before": "母は料理が",
        "after": "。",
        "translation": "Mẹ tôi nấu ăn rất ngon."
    },
    {
        "word": "親しい",
        "reading": "したしい",
        "meaning": "thân thiết; thân mật",
        "before": "私は田中さんと",
        "after": "。",
        "translation": "Tôi thân với anh Tanaka."
    },
    {
        "word": "詳しい",
        "reading": "くわしい",
        "meaning": "chi tiết; am hiểu",
        "before": "この地図はとても",
        "after": "。",
        "translation": "Bản đồ này rất chi tiết."
    },
    {
        "word": "細かい",
        "reading": "こまかい",
        "meaning": "nhỏ; chi tiết; tiền lẻ",
        "before": "玉ねぎを",
        "after": "くきざんだ。",
        "translation": "Tôi thái hành tây thật nhỏ."
    },
    {
        "word": "浅い",
        "reading": "あさい",
        "meaning": "nông; cạn; hời hợt",
        "before": "この川は",
        "after": "ので、子どもが泳いでも危なくない。",
        "translation": "Con sông này nông nên trẻ em bơi cũng không nguy hiểm."
    },
    {
        "word": "固い／硬い",
        "reading": "かたい",
        "meaning": "cứng; chắc; kiên định",
        "before": "このパンはとても",
        "after": "い。",
        "translation": "Bánh mì này rất cứng."
    },
    {
        "word": "ぬるい",
        "reading": "ぬるい",
        "meaning": "âm ấm; không đủ nóng",
        "before": "",
        "after": "コーヒーはおいしくない。",
        "translation": "Cà phê âm ấm thì không ngon."
    },
    {
        "word": "まぶしい",
        "reading": "まぶしい",
        "meaning": "chói mắt; sáng chói",
        "before": "カーテンを開けたら、太陽が",
        "after": "かった。",
        "translation": "Khi mở rèm, mặt trời chói chang."
    },
    {
        "word": "蒸し暑い",
        "reading": "むしあつい",
        "meaning": "oi bức; nóng ẩm",
        "before": "日本の夏は",
        "after": "。",
        "translation": "Mùa hè ở Nhật Bản rất oi bức."
    },
    {
        "word": "清潔な",
        "reading": "せいけつな",
        "meaning": "sạch sẽ; vệ sinh",
        "before": "トイレはいつも",
        "after": "にしておきたい。",
        "translation": "Tôi muốn giữ nhà vệ sinh luôn sạch sẽ."
    },
    {
        "word": "新鮮な",
        "reading": "しんせんな",
        "meaning": "tươi; mới mẻ",
        "before": "山で",
        "after": "な空気を胸一杯に吸いこんだ。",
        "translation": "Tôi hít căng lồng ngực bầu không khí trong lành trên núi."
    },
    {
        "word": "豊かな",
        "reading": "ゆたかな",
        "meaning": "phong phú; giàu có; dồi dào",
        "before": "このあたりは、国でもっとも",
        "after": "な地方だ。",
        "translation": "Khu vực này là vùng trù phú nhất cả nước."
    },
    {
        "word": "立派な",
        "reading": "りっぱな",
        "meaning": "xuất sắc; đáng kính; tuyệt vời",
        "before": "彼は最後まで",
        "after": "にリーダーとしての役目を果たした。",
        "translation": "Anh ấy đã hoàn thành xuất sắc vai trò lãnh đạo đến cùng."
    },
    {
        "word": "正確な",
        "reading": "せいかくな",
        "meaning": "chính xác",
        "before": "計算は答えを",
        "after": "に出さなければならない。",
        "translation": "Phép tính phải đưa ra đáp án chính xác."
    },
    {
        "word": "確かな",
        "reading": "たしかな",
        "meaning": "chắc chắn; đáng tin; xác thực",
        "before": "新聞は",
        "after": "な事実だけを伝えなければならない。",
        "translation": "Báo chí phải chỉ truyền tải những sự thật xác thực."
    },
    {
        "word": "重要な",
        "reading": "じゅうような",
        "meaning": "quan trọng",
        "before": "きょうは午後から",
        "after": "な会議がある。",
        "translation": "Chiều nay có một cuộc họp quan trọng."
    },
    {
        "word": "必要な",
        "reading": "ひつような",
        "meaning": "cần thiết",
        "before": "子どもに",
        "after": "なのは、親の温かい愛情だ。",
        "translation": "Điều cần thiết đối với trẻ em là tình yêu thương ấm áp của cha mẹ."
    },
    {
        "word": "もったいない",
        "reading": "もったいない",
        "meaning": "lãng phí; đáng tiếc",
        "before": "まだ着られる服を捨てるのは",
        "after": "。",
        "translation": "Vứt bỏ quần áo vẫn còn mặc được thì thật lãng phí."
    },
    {
        "word": "すごい",
        "reading": "すごい",
        "meaning": "tuyệt vời; đáng kinh ngạc; dữ dội",
        "before": "「コンテストで優勝したんです」「それは",
        "after": "！」",
        "translation": "“Tôi đã giành chiến thắng trong cuộc thi.” “Thật tuyệt vời!”"
    },
    {
        "word": "ひどい",
        "reading": "ひどい",
        "meaning": "tồi tệ; khủng khiếp; quá đáng",
        "before": "一人を大勢でいじめるとは",
        "after": "。",
        "translation": "Bắt nạt một người bằng cả một nhóm đông người thật quá đáng."
    },
    {
        "word": "激しい",
        "reading": "はげしい",
        "meaning": "mãnh liệt; dữ dội",
        "before": "台風の風が",
        "after": "。",
        "translation": "Gió bão rất dữ dội."
    },
    {
        "word": "そっくりな",
        "reading": "そっくりな",
        "meaning": "giống hệt; y như đúc",
        "before": "妹は母に顔も声も",
        "after": "だ。",
        "translation": "Em gái tôi giống hệt mẹ cả khuôn mặt lẫn giọng nói."
    },
    {
        "word": "急な",
        "reading": "きゅうな",
        "meaning": "đột ngột; gấp; dốc",
        "before": "",
        "after": "用事ができて、国へ帰ることになった。",
        "translation": "Có việc đột xuất nên tôi phải về nước."
    },
    {
        "word": "適当な",
        "reading": "てきとうな",
        "meaning": "phù hợp; thích hợp; tùy tiện",
        "before": "家政婦を探しているが、",
        "after": "人がなかなかいない。",
        "translation": "Tôi đang tìm người giúp việc nhưng mãi không tìm được người phù hợp."
    },
    {
        "word": "特別な",
        "reading": "とくべつな",
        "meaning": "đặc biệt",
        "before": "彼女には音楽家としての",
        "after": "な才能がある。",
        "translation": "Cô ấy có tài năng đặc biệt với tư cách là một nhạc sĩ."
    },
    {
        "word": "完全な",
        "reading": "かんぜんな",
        "meaning": "hoàn toàn; hoàn chỉnh",
        "before": "準備は",
        "after": "だったのに、結果はよくなかった。",
        "translation": "Dù việc chuẩn bị đã hoàn hảo nhưng kết quả lại không tốt."
    },
    {
        "word": "盛んな",
        "reading": "さかんな",
        "meaning": "thịnh hành; phát triển mạnh",
        "before": "私のふるさとは農業が",
        "after": "だ。",
        "translation": "Quê tôi có nền nông nghiệp phát triển mạnh."
    },
    {
        "word": "様々な",
        "reading": "さまざまな",
        "meaning": "đa dạng; đủ loại",
        "before": "インターネットから",
        "after": "な情報が得られる。",
        "translation": "Có thể thu thập nhiều loại thông tin khác nhau từ Internet."
    },
    {
        "word": "可能な",
        "reading": "かのうな",
        "meaning": "có thể; khả thi",
        "before": "この成績なら希望の大学に合格することは十分",
        "after": "だ。",
        "translation": "Với thành tích này, việc đỗ vào trường đại học mong muốn là hoàn toàn khả thi."
    },
    {
        "word": "不可能な",
        "reading": "ふかのうな",
        "meaning": "không thể; bất khả thi",
        "before": "1カ月でこの実験を終わらせるのは",
        "after": "だ。",
        "translation": "Hoàn thành thí nghiệm này trong một tháng là điều không thể."
    },
    {
        "word": "基本的な",
        "reading": "きほんてきな",
        "meaning": "cơ bản",
        "before": "パソコンの",
        "after": "な使い方はマニュアルに書いてある。",
        "translation": "Cách sử dụng máy tính cơ bản được ghi trong sách hướng dẫn."
    },
    {
        "word": "国際的な",
        "reading": "こくさいてきな",
        "meaning": "mang tính quốc tế",
        "before": "東京で",
        "after": "なアニメフェスティバルが開かれた。",
        "translation": "Một lễ hội anime quốc tế đã được tổ chức ở Tokyo."
    },
    {
        "word": "ばらばらな",
        "reading": "ばらばらな",
        "meaning": "rời rạc; lộn xộn; tách rời",
        "before": "みんなの意見が",
        "after": "で、なかなか結論が出ない。",
        "translation": "Ý kiến của mọi người rời rạc nên mãi không đi đến kết luận."
    },
    {
        "word": "ぼろぼろな",
        "reading": "ぼろぼろな",
        "meaning": "rách nát; tơi tả; kiệt quệ",
        "before": "ひどい目にあって身も心も",
        "after": "になってしまった。",
        "translation": "Sau khi trải qua chuyện kinh khủng, cả thể xác lẫn tinh thần tôi đều kiệt quệ."
    },
    {
        "word": "非常に",
        "reading": "ひじょうに",
        "meaning": "vô cùng; cực kỳ",
        "before": "これは",
        "after": "高価なものですので、気をつけて運んでください。",
        "translation": "Đây là món đồ rất đắt tiền nên hãy cẩn thận khi vận chuyển."
    },
    {
        "word": "大変（に）",
        "reading": "たいへん（に）",
        "meaning": "rất; vô cùng; vất vả",
        "before": "私は電車が",
        "after": "込むので疲れる。",
        "translation": "Tôi mệt vì tàu điện rất đông."
    },
    {
        "word": "ほとんど",
        "reading": "ほとんど",
        "meaning": "hầu hết; gần như",
        "before": "準備は",
        "after": "できた。",
        "translation": "Việc chuẩn bị gần như đã xong."
    },
    {
        "word": "大体",
        "reading": "だいたい",
        "meaning": "đại khái; khoảng; phần lớn",
        "before": "きょうの試験は",
        "after": "できた。",
        "translation": "Bài thi hôm nay tôi làm được phần lớn."
    },
    {
        "word": "かなり",
        "reading": "かなり",
        "meaning": "khá; tương đối; đáng kể",
        "before": "薬を飲んだら、30分ぐらいで",
        "after": "よくなった。",
        "translation": "Sau khi uống thuốc, khoảng 30 phút sau tôi đã khá hơn nhiều."
    },
    {
        "word": "ずいぶん",
        "reading": "ずいぶん",
        "meaning": "rất; đáng kể; hơn nhiều so với dự kiến",
        "before": "しばらく会わない間に、チンさんは",
        "after": "日本語が上手になっていた。",
        "translation": "Trong thời gian không gặp nhau, tiếng Nhật của Chin đã tiến bộ đáng kể."
    },
    {
        "word": "結構",
        "reading": "けっこう",
        "meaning": "khá; tương đối; đủ rồi",
        "before": "初めて作った料理だが、",
        "after": "おいしくできた。",
        "translation": "Đây là món ăn lần đầu tôi nấu nhưng đã làm khá ngon."
    },
    {
        "word": "だいぶ／だいぶん",
        "reading": "だいぶ／だいぶん",
        "meaning": "khá nhiều; đáng kể",
        "before": "病気は",
        "after": "よくなった。",
        "translation": "Bệnh tình đã khá hơn nhiều."
    },
    {
        "word": "もっと",
        "reading": "もっと",
        "meaning": "hơn nữa; thêm nữa",
        "before": "これだけでは足りない。",
        "after": "ほしい。",
        "translation": "Chỉ chừng này thì không đủ. Tôi muốn thêm nữa."
    },
    {
        "word": "すっかり",
        "reading": "すっかり",
        "meaning": "hoàn toàn; hết sạch",
        "before": "友人との約束を",
        "after": "忘れていた。",
        "translation": "Tôi đã hoàn toàn quên mất lời hẹn với bạn."
    },
    {
        "word": "いっぱい",
        "reading": "いっぱい",
        "meaning": "đầy; nhiều; hết mức",
        "before": "会場には子どもたちが",
        "after": "いて、とてもにぎやかだった。",
        "translation": "Trong hội trường có rất nhiều trẻ em nên rất náo nhiệt."
    },
    {
        "word": "ぎりぎり",
        "reading": "ぎりぎり",
        "meaning": "sát giờ; vừa kịp; giới hạn",
        "before": "",
        "after": "まで待ったが、田中さんは来なかった。",
        "translation": "Tôi đợi đến phút cuối nhưng anh Tanaka vẫn không đến."
    },
    {
        "word": "ぴったり",
        "reading": "ぴったり",
        "meaning": "vừa khít; chính xác; hoàn toàn phù hợp",
        "before": "二人の意見は",
        "after": "一致した。",
        "translation": "Ý kiến của hai người hoàn toàn trùng khớp."
    },
    {
        "word": "たいてい",
        "reading": "たいてい",
        "meaning": "thường thường; hầu hết",
        "before": "日曜日は",
        "after": "うちにいます。",
        "translation": "Chủ nhật tôi thường ở nhà."
    },
    {
        "word": "同時に",
        "reading": "どうじに",
        "meaning": "đồng thời; cùng lúc",
        "before": "二人は",
        "after": "ゴールした。",
        "translation": "Hai người cùng về đích một lúc."
    },
    {
        "word": "前もって",
        "reading": "まえもって",
        "meaning": "trước; từ trước",
        "before": "もし欠席する場合は、",
        "after": "ご連絡します。",
        "translation": "Nếu vắng mặt, tôi sẽ liên lạc trước."
    },
    {
        "word": "すぐ（に）",
        "reading": "すぐ（に）",
        "meaning": "ngay lập tức; gần",
        "before": "チャイムを鳴らすと、",
        "after": "ドアが開いた。",
        "translation": "Khi chuông reo, cánh cửa lập tức mở ra."
    },
    {
        "word": "もうすぐ",
        "reading": "もうすぐ",
        "meaning": "sắp; chẳng bao lâu nữa",
        "before": "日本へ来て、",
        "after": "3年になる。",
        "translation": "Tôi sắp tròn ba năm kể từ khi đến Nhật."
    },
    {
        "word": "突然",
        "reading": "とつぜん",
        "meaning": "đột nhiên; bất ngờ",
        "before": "友人が亡くなった。",
        "after": "のことで、まだ信じられない。",
        "translation": "Bạn tôi qua đời. Đó là chuyện đột ngột nên tôi vẫn chưa thể tin được."
    },
    {
        "word": "あっという間（に）",
        "reading": "あっというま（に）",
        "meaning": "trong chớp mắt; thoáng cái",
        "before": "子どもの成長は早い。",
        "after": "、もう小学生だ。",
        "translation": "Trẻ con lớn rất nhanh. Thoáng cái đã thành học sinh tiểu học."
    },
    {
        "word": "いつの間にか",
        "reading": "いつのまにか",
        "meaning": "lúc nào không hay; chẳng biết từ khi nào",
        "before": "",
        "after": "外は暗くなっていた。",
        "translation": "Ngoài trời đã tối lúc nào không hay."
    },
    {
        "word": "しばらく",
        "reading": "しばらく",
        "meaning": "một lúc; một thời gian",
        "before": "「ただ今窓口が込んでいますので、",
        "after": "お待ちください」",
        "translation": "“Hiện tại quầy đang đông, xin vui lòng đợi một lát.”"
    },
    {
        "word": "ずっと",
        "reading": "ずっと",
        "meaning": "suốt; luôn; hơn hẳn",
        "before": "私は小さいころから",
        "after": "ピアノを習っている。",
        "translation": "Tôi học piano liên tục từ khi còn nhỏ."
    },
    {
        "word": "相変わらず",
        "reading": "あいかわらず",
        "meaning": "vẫn như mọi khi; vẫn không thay đổi",
        "before": "あの女優は、年を取った今も",
        "after": "きれいだ。",
        "translation": "Nữ diễn viên đó dù đã lớn tuổi nhưng vẫn xinh đẹp như trước."
    },
    {
        "word": "次々に／次々と",
        "reading": "つぎつぎに／つぎつぎと",
        "meaning": "liên tiếp; lần lượt",
        "before": "新しいタイプのインスタント食品が",
        "after": "発売されている。",
        "translation": "Các loại thực phẩm ăn liền kiểu mới đang lần lượt được tung ra thị trường."
    },
    {
        "word": "どんどん",
        "reading": "どんどん",
        "meaning": "liên tục; nhanh chóng; mỗi lúc một",
        "before": "きょうは体調もよく、仕事が",
        "after": "進んだ。",
        "translation": "Hôm nay sức khỏe tốt nên công việc tiến triển nhanh chóng."
    },
    {
        "word": "ますます",
        "reading": "ますます",
        "meaning": "càng ngày càng; hơn nữa",
        "before": "午後になると雨は",
        "after": "強くなった。",
        "translation": "Đến buổi chiều, mưa càng lúc càng nặng hạt."
    },
    {
        "word": "やっと",
        "reading": "やっと",
        "meaning": "cuối cùng; mãi mới",
        "before": "30分も待って、",
        "after": "バスが来た。",
        "translation": "Đợi đến tận 30 phút, cuối cùng xe buýt cũng đến."
    },
    {
        "word": "とうとう",
        "reading": "とうとう",
        "meaning": "cuối cùng; rốt cuộc (kết quả cuối cùng)",
        "before": "長い間使っていた洗濯機が",
        "after": "壊れてしまった。",
        "translation": "Chiếc máy giặt đã dùng lâu năm cuối cùng cũng bị hỏng."
    },
    {
        "word": "ついに",
        "reading": "ついに",
        "meaning": "cuối cùng; rốt cuộc (thường trong văn viết)",
        "before": "長い間の夢を",
        "after": "実現することができた。",
        "translation": "Cuối cùng tôi cũng có thể thực hiện ước mơ ấp ủ bấy lâu."
    },
    {
        "word": "もちろん",
        "reading": "もちろん",
        "meaning": "đương nhiên; tất nhiên",
        "before": "マンションを買った。",
        "after": "、ローンでだ。",
        "translation": "Tôi đã mua căn hộ. Tất nhiên là mua bằng khoản vay."
    },
    {
        "word": "やはり／やっぱり",
        "reading": "やはり／やっぱり",
        "meaning": "quả nhiên; vẫn; đúng như dự đoán",
        "before": "",
        "after": "Aチームが勝った。予想通りだった。",
        "translation": "Quả nhiên đội A đã thắng. Đúng như dự đoán."
    },
    {
        "word": "きっと",
        "reading": "きっと",
        "meaning": "chắc chắn; nhất định",
        "before": "あなたなら、",
        "after": "成功できますよ。",
        "translation": "Nếu là bạn thì nhất định sẽ thành công."
    },
    {
        "word": "ぜひ",
        "reading": "ぜひ",
        "meaning": "nhất định; rất mong (dùng khi mời/đề nghị)",
        "before": "日本へいらっしゃったら、",
        "after": "私のうちに泊まってください。",
        "translation": "Khi đến Nhật, nhất định hãy ở nhà tôi nhé."
    },
    {
        "word": "なるべく",
        "reading": "なるべく",
        "meaning": "cố gắng hết mức có thể; càng... càng tốt",
        "before": "",
        "after": "辞書を見ないで、この本を読んでみてください。",
        "translation": "Hãy cố gắng đọc cuốn sách này mà không tra từ điển."
    },
    {
        "word": "案外",
        "reading": "あんがい",
        "meaning": "ngoài dự đoán; bất ngờ",
        "before": "道が込んでいたが、",
        "after": "早く着いた。",
        "translation": "Đường đông nhưng tôi đến nơi sớm ngoài dự kiến."
    },
    {
        "word": "もしかすると／もしかしたら／もしかして",
        "reading": "もしかすると／もしかしたら／もしかして",
        "meaning": "có lẽ; biết đâu; có thể",
        "before": "体調が悪いので、",
        "after": "あした休むかもしれません。",
        "translation": "Vì sức khỏe không tốt nên có lẽ ngày mai tôi sẽ nghỉ."
    },
    {
        "word": "まさか",
        "reading": "まさか",
        "meaning": "không thể nào; chẳng lẽ",
        "before": "",
        "after": "あんなに仲がよかったのに。",
        "translation": "Không thể nào, dù họ thân thiết đến vậy cơ mà."
    },
    {
        "word": "うっかり",
        "reading": "うっかり",
        "meaning": "vô ý; sơ ý; đãng trí",
        "before": "買い物に行くのに、",
        "after": "財布を忘れて出かけてしまった。",
        "translation": "Tôi sơ ý quên ví khi đi mua sắm."
    },
    {
        "word": "つい",
        "reading": "つい",
        "meaning": "lỡ; vô tình; không kìm được",
        "before": "疲れていたので、会議中に",
        "after": "居眠りしてしまった。",
        "translation": "Vì mệt nên tôi đã lỡ ngủ gật trong cuộc họp."
    },
    {
        "word": "思わず",
        "reading": "おもわず",
        "meaning": "bất giác; không kìm được",
        "before": "夜道で急に肩をたたかれ、",
        "after": "「ワーッ」と叫んでしまった。",
        "translation": "Bị vỗ vai bất ngờ trên đường đêm, tôi đã bất giác hét lên."
    },
    {
        "word": "ほっと",
        "reading": "ほっと",
        "meaning": "nhẹ nhõm; thở phào",
        "before": "試験が終わって、",
        "after": "した。",
        "translation": "Thi xong, tôi thở phào nhẹ nhõm."
    },
    {
        "word": "いらいら",
        "reading": "いらいら",
        "meaning": "bực bội; sốt ruột",
        "before": "急いでいるのにバスがなかなか来なくて",
        "after": "した。",
        "translation": "Tôi đang vội mà xe buýt mãi không đến nên cảm thấy bực bội."
    },
    {
        "word": "のんびり",
        "reading": "のんびり",
        "meaning": "thư thả; thong thả; nhàn nhã",
        "before": "温泉へでも行って",
        "after": "したい。",
        "translation": "Tôi muốn đi suối nước nóng đâu đó để thư giãn."
    },
    {
        "word": "実は",
        "reading": "じつは",
        "meaning": "thực ra; thật ra",
        "before": "きのう言ったことは、",
        "after": "うそなんです。",
        "translation": "Thực ra, điều tôi nói hôm qua là nói dối."
    },
    {
        "word": "読書",
        "reading": "どくしょ",
        "meaning": "đọc sách",
        "before": "休日に",
        "after": "をする。",
        "translation": "Đọc sách vào ngày nghỉ."
    },
    {
        "word": "演奏",
        "reading": "えんそう",
        "meaning": "biểu diễn nhạc; chơi nhạc cụ",
        "before": "楽器を",
        "after": "する。",
        "translation": "Chơi nhạc cụ."
    },
    {
        "word": "芸術",
        "reading": "げいじゅつ",
        "meaning": "nghệ thuật",
        "before": "美術、音楽、文学、演劇などは、みな、",
        "after": "の一種であると言える。",
        "translation": "Mỹ thuật, âm nhạc, văn học, kịch nghệ... đều có thể được xem là một loại hình nghệ thuật."
    },
    {
        "word": "検査",
        "reading": "けんさ",
        "meaning": "kiểm tra; xét nghiệm",
        "before": "病院で血液の",
        "after": "を受けた。",
        "translation": "Tôi đã làm xét nghiệm máu ở bệnh viện."
    },
    {
        "word": "血液",
        "reading": "けつえき",
        "meaning": "máu; huyết dịch",
        "before": "体の中を",
        "after": "が流れている。",
        "translation": "Máu lưu thông trong cơ thể."
    },
    {
        "word": "治療",
        "reading": "ちりょう",
        "meaning": "điều trị; chữa trị",
        "before": "虫歯の",
        "after": "を受けた。",
        "translation": "Tôi đã được điều trị sâu răng."
    },
    {
        "word": "症状",
        "reading": "しょうじょう",
        "meaning": "triệu chứng",
        "before": "かぜの",
        "after": "は、熱、せき、鼻水などだ。",
        "translation": "Triệu chứng cảm cúm là sốt, ho, sổ mũi, v.v."
    },
    {
        "word": "予防",
        "reading": "よぼう",
        "meaning": "phòng ngừa; dự phòng",
        "before": "かぜの",
        "after": "をする。",
        "translation": "Phòng ngừa cảm cúm."
    },
    {
        "word": "栄養",
        "reading": "えいよう",
        "meaning": "dinh dưỡng",
        "before": "健康のために、",
        "after": "に気をつけましょう。",
        "translation": "Để giữ gìn sức khỏe, hãy chú ý đến dinh dưỡng."
    },
    {
        "word": "手術",
        "reading": "しゅじゅつ",
        "meaning": "phẫu thuật; ca mổ",
        "before": "歯の",
        "after": "を受けた。",
        "translation": "Tôi đã trải qua phẫu thuật răng."
    },
    {
        "word": "死亡",
        "reading": "しぼう",
        "meaning": "tử vong; qua đời",
        "before": "事故で3名",
        "after": "した。",
        "translation": "Ba người đã tử vong trong vụ tai nạn."
    },
    {
        "word": "命",
        "reading": "いのち",
        "meaning": "mạng sống; sinh mạng",
        "before": "",
        "after": "は大切にしなければならない。",
        "translation": "Phải trân trọng mạng sống."
    },
    {
        "word": "一生",
        "reading": "いっしょう",
        "meaning": "cả đời; suốt đời",
        "before": "幸せな",
        "after": "を送る。",
        "translation": "Sống một cuộc đời hạnh phúc."
    },
    {
        "word": "誤解",
        "reading": "ごかい",
        "meaning": "hiểu lầm; sự hiểu lầm",
        "before": "",
        "after": "がないようにするには、よく話し合うことが大切だ。",
        "translation": "Để không xảy ra hiểu lầm, điều quan trọng là phải trao đổi kỹ với nhau."
    },
    {
        "word": "後悔",
        "reading": "こうかい",
        "meaning": "hối hận; nuối tiếc",
        "before": "私は若いころに勉強しなかったことを、とても",
        "after": "している。",
        "translation": "Tôi rất hối hận vì đã không học hành khi còn trẻ."
    },
    {
        "word": "訳",
        "reading": "わけ",
        "meaning": "lý do; nguyên do; ý nghĩa",
        "before": "遅刻した",
        "after": "を話す。",
        "translation": "Nói lý do đến muộn."
    },
    {
        "word": "態度",
        "reading": "たいど",
        "meaning": "thái độ",
        "before": "あの学生は、授業中の",
        "after": "が悪い。",
        "translation": "Thái độ của sinh viên đó trong giờ học không tốt."
    },
    {
        "word": "癖",
        "reading": "くせ",
        "meaning": "thói quen; tật",
        "before": "私の",
        "after": "は、困ったとき頭をかくことだ。",
        "translation": "Tật của tôi là gãi đầu khi gặp khó khăn."
    },
    {
        "word": "礼儀",
        "reading": "れいぎ",
        "meaning": "lễ nghi; phép lịch sự",
        "before": "目上の人への",
        "after": "を大切にする。",
        "translation": "Coi trọng phép lịch sự với người lớn tuổi/cấp trên."
    },
    {
        "word": "文句",
        "reading": "もんく",
        "meaning": "lời phàn nàn; lời than phiền",
        "before": "店に商品について",
        "after": "を言う。",
        "translation": "Phàn nàn với cửa hàng về sản phẩm."
    },
    {
        "word": "表情",
        "reading": "ひょうじょう",
        "meaning": "biểu cảm; nét mặt",
        "before": "あの人は",
        "after": "が豊かだ。",
        "translation": "Người đó có biểu cảm phong phú."
    },
    {
        "word": "表面",
        "reading": "ひょうめん",
        "meaning": "bề mặt; vẻ bề ngoài",
        "before": "水の",
        "after": "。",
        "translation": "Bề mặt nước."
    },
    {
        "word": "禁煙",
        "reading": "きんえん",
        "meaning": "cấm hút thuốc; cai thuốc",
        "before": "「この部屋は",
        "after": "です」",
        "translation": "“Phòng này cấm hút thuốc.”"
    },
    {
        "word": "禁止",
        "reading": "きんし",
        "meaning": "cấm; sự cấm đoán",
        "before": "美術館の中では、写真を撮ることは",
        "after": "されている。",
        "translation": "Trong bảo tàng, việc chụp ảnh bị cấm."
    },
    {
        "word": "完成",
        "reading": "かんせい",
        "meaning": "hoàn thành; hoàn thiện",
        "before": "作品が",
        "after": "した。",
        "translation": "Tác phẩm đã hoàn thành."
    },
    {
        "word": "課題",
        "reading": "かだい",
        "meaning": "bài tập; nhiệm vụ; vấn đề cần giải quyết",
        "before": "学生には毎週",
        "after": "が出される。",
        "translation": "Sinh viên được giao bài tập mỗi tuần."
    },
    {
        "word": "例外",
        "reading": "れいがい",
        "meaning": "ngoại lệ",
        "before": "どんな規則にも",
        "after": "がある。",
        "translation": "Quy tắc nào cũng có ngoại lệ."
    },
    {
        "word": "基本",
        "reading": "きほん",
        "meaning": "cơ bản; nền tảng",
        "before": "料理の練習でも、",
        "after": "が大切だ。",
        "translation": "Ngay cả khi luyện nấu ăn, nền tảng cũng rất quan trọng."
    },
    {
        "word": "記録",
        "reading": "きろく",
        "meaning": "ghi chép; kỷ lục",
        "before": "この事件を",
        "after": "に残す必要がある。",
        "translation": "Cần lưu vụ việc này vào hồ sơ."
    },
    {
        "word": "状態",
        "reading": "じょうたい",
        "meaning": "trạng thái; tình trạng",
        "before": "あの会社は、いま経営の",
        "after": "がよくない。",
        "translation": "Tình hình kinh doanh của công ty đó hiện không tốt."
    },
    {
        "word": "出来事",
        "reading": "できごと",
        "meaning": "sự việc; sự kiện",
        "before": "毎日の",
        "after": "をブログに書く。",
        "translation": "Viết các sự việc hằng ngày lên blog."
    },
    {
        "word": "場面",
        "reading": "ばめん",
        "meaning": "cảnh; tình huống",
        "before": "ドラマの",
        "after": "が変わる。",
        "translation": "Cảnh trong bộ phim truyền hình thay đổi."
    },
    {
        "word": "機会",
        "reading": "きかい",
        "meaning": "cơ hội; dịp",
        "before": "バレンタインデーは愛の告白のいい",
        "after": "だ。",
        "translation": "Ngày Valentine là dịp tốt để tỏ tình."
    },
    {
        "word": "距離",
        "reading": "きょり",
        "meaning": "khoảng cách",
        "before": "ここから学校までは、かなり",
        "after": "がある。",
        "translation": "Từ đây đến trường còn khá xa."
    },
    {
        "word": "提案",
        "reading": "ていあん",
        "meaning": "đề xuất; kiến nghị",
        "before": "会議で新しい計画を",
        "after": "する。",
        "translation": "Đề xuất kế hoạch mới trong cuộc họp."
    },
    {
        "word": "やり取り",
        "reading": "やりとり",
        "meaning": "trao đổi; giao tiếp qua lại",
        "before": "友だちとメールを",
        "after": "する。",
        "translation": "Trao đổi email với bạn bè."
    },
    {
        "word": "知識",
        "reading": "ちしき",
        "meaning": "kiến thức",
        "before": "本を読んで",
        "after": "を身につける。",
        "translation": "Đọc sách để trang bị kiến thức."
    },
    {
        "word": "実力",
        "reading": "じつりょく",
        "meaning": "năng lực thực tế; thực lực",
        "before": "試験で",
        "after": "を出す。",
        "translation": "Thể hiện thực lực trong kỳ thi."
    },
    {
        "word": "手段",
        "reading": "しゅだん",
        "meaning": "phương tiện; biện pháp",
        "before": "問題を解決するために必要な",
        "after": "をとる。",
        "translation": "Thực hiện biện pháp cần thiết để giải quyết vấn đề."
    },
    {
        "word": "代表",
        "reading": "だいひょう",
        "meaning": "đại diện; tiêu biểu",
        "before": "クラスの",
        "after": "として会議に参加する。",
        "translation": "Tham gia cuộc họp với tư cách đại diện của lớp."
    },
    {
        "word": "影響",
        "reading": "えいきょう",
        "meaning": "ảnh hưởng; tác động",
        "before": "両親の",
        "after": "で、私も子どものころから絵をかき始めた。",
        "translation": "Do ảnh hưởng từ cha mẹ, tôi cũng bắt đầu vẽ từ khi còn nhỏ."
    },
    {
        "word": "効果",
        "reading": "こうか",
        "meaning": "hiệu quả; tác dụng",
        "before": "この薬を飲んだら、すぐに",
        "after": "が出た。",
        "translation": "Uống thuốc này xong thì có hiệu quả ngay."
    },
    {
        "word": "印象",
        "reading": "いんしょう",
        "meaning": "ấn tượng",
        "before": "彼女と初めて会ったとき、優しそうな人だという",
        "after": "を受けた。",
        "translation": "Khi lần đầu gặp cô ấy, tôi có ấn tượng cô ấy là người có vẻ dịu dàng."
    },
    {
        "word": "しるし",
        "reading": "しるし",
        "meaning": "dấu hiệu; dấu; biểu tượng",
        "before": "地図の目的地に",
        "after": "をつける。",
        "translation": "Đánh dấu điểm đến trên bản đồ."
    },
    {
        "word": "合図",
        "reading": "あいず",
        "meaning": "tín hiệu; ra hiệu",
        "before": "友だちに目で",
        "after": "する。",
        "translation": "Ra hiệu bằng mắt với bạn."
    },
    {
        "word": "共通",
        "reading": "きょうつう",
        "meaning": "điểm chung; chung",
        "before": "二人の",
        "after": "の趣味は音楽だ。",
        "translation": "Sở thích chung của hai người là âm nhạc."
    },
    {
        "word": "強調",
        "reading": "きょうちょう",
        "meaning": "nhấn mạnh; nhấn mạnh lên",
        "before": "大事な点を",
        "after": "して説明する。",
        "translation": "Nhấn mạnh điểm quan trọng khi giải thích."
    },
    {
        "word": "省略",
        "reading": "しょうりゃく",
        "meaning": "lược bỏ; rút gọn",
        "before": "くわしい説明を",
        "after": "して簡単に話す。",
        "translation": "Lược bỏ phần giải thích chi tiết và nói ngắn gọn."
    },
    {
        "word": "挑戦",
        "reading": "ちょうせん",
        "meaning": "thử thách; thách thức",
        "before": "難しい課題に",
        "after": "する。",
        "translation": "Thử sức với nhiệm vụ khó."
    },
    {
        "word": "やる気",
        "reading": "やるき",
        "meaning": "động lực; ý chí làm việc",
        "before": "ほめられて",
        "after": "になる。",
        "translation": "Được khen khiến tôi có thêm động lực."
    },
    {
        "word": "勇気",
        "reading": "ゆうき",
        "meaning": "dũng khí; can đảm",
        "before": "",
        "after": "を出してプロポーズする。",
        "translation": "Lấy hết can đảm để cầu hôn."
    },
    {
        "word": "資格",
        "reading": "しかく",
        "meaning": "tư cách; chứng chỉ; điều kiện",
        "before": "看護師の",
        "after": "を取る。",
        "translation": "Lấy chứng chỉ điều dưỡng."
    },
    {
        "word": "申請",
        "reading": "しんせい",
        "meaning": "đăng ký; nộp đơn; xin cấp",
        "before": "大使館でビザを",
        "after": "する。",
        "translation": "Nộp đơn xin visa tại đại sứ quán."
    },
    {
        "word": "本人",
        "reading": "ほんにん",
        "meaning": "chính người đó; bản thân đương sự",
        "before": "通帳は預金をする",
        "after": "が作らなければならない。",
        "translation": "Sổ ngân hàng phải do chính người gửi tiền lập."
    },
    {
        "word": "契約",
        "reading": "けいやく",
        "meaning": "hợp đồng; ký kết",
        "before": "アパートを2年借りる",
        "after": "をした。",
        "translation": "Tôi đã ký hợp đồng thuê căn hộ trong hai năm."
    },
    {
        "word": "証明",
        "reading": "しょうめい",
        "meaning": "chứng minh; giấy chứng nhận",
        "before": "事実を",
        "after": "する。",
        "translation": "Chứng minh sự thật."
    },
    {
        "word": "変更",
        "reading": "へんこう",
        "meaning": "thay đổi; điều chỉnh",
        "before": "定期計画の",
        "after": "を行う。",
        "translation": "Tiến hành thay đổi kế hoạch định kỳ."
    },
    {
        "word": "保存",
        "reading": "ほぞん",
        "meaning": "lưu trữ; bảo quản",
        "before": "パソコンにデータを",
        "after": "する。",
        "translation": "Lưu dữ liệu vào máy tính."
    },
    {
        "word": "保護",
        "reading": "ほご",
        "meaning": "bảo vệ; sự bảo hộ",
        "before": "自然を",
        "after": "する。",
        "translation": "Bảo vệ thiên nhiên."
    },
    {
        "word": "環境",
        "reading": "かんきょう",
        "meaning": "môi trường",
        "before": "今より、",
        "after": "のいい郊外に住みたい。",
        "translation": "Tôi muốn sống ở vùng ngoại ô có môi trường tốt hơn hiện tại."
    },
    {
        "word": "資源",
        "reading": "しげん",
        "meaning": "tài nguyên",
        "before": "",
        "after": "を有効に利用する。",
        "translation": "Sử dụng tài nguyên một cách hiệu quả."
    },
    {
        "word": "不足",
        "reading": "ふそく",
        "meaning": "thiếu; thiếu hụt",
        "before": "野菜が",
        "after": "した。",
        "translation": "Rau bị thiếu hụt."
    },
    {
        "word": "平均",
        "reading": "へいきん",
        "meaning": "trung bình; bình quân",
        "before": "テストの点を",
        "after": "する。",
        "translation": "Tính điểm trung bình của bài kiểm tra."
    },
    {
        "word": "割合",
        "reading": "わりあい",
        "meaning": "tỷ lệ; phần trăm",
        "before": "日本では10％の",
        "after": "で売り上げが伸びている。",
        "translation": "Doanh số đang tăng với tỷ lệ 10% ở Nhật Bản."
    },
    {
        "word": "商売",
        "reading": "しょうばい",
        "meaning": "kinh doanh; buôn bán",
        "before": "父は衣料品の",
        "after": "をしている。",
        "translation": "Bố tôi kinh doanh hàng may mặc."
    },
    {
        "word": "商品",
        "reading": "しょうひん",
        "meaning": "sản phẩm; hàng hóa",
        "before": "店に",
        "after": "を並べる。",
        "translation": "Bày hàng hóa trong cửa hàng."
    },
    {
        "word": "質",
        "reading": "しつ",
        "meaning": "chất lượng; phẩm chất",
        "before": "このメーカーの製品は",
        "after": "がいい。",
        "translation": "Sản phẩm của nhà sản xuất này có chất lượng tốt."
    },
    {
        "word": "型",
        "reading": "かた",
        "meaning": "kiểu; mẫu; dạng",
        "before": "新しい",
        "after": "のパソコンを買った。",
        "translation": "Tôi đã mua một chiếc máy tính kiểu mới."
    },
    {
        "word": "生産",
        "reading": "せいさん",
        "meaning": "sản xuất",
        "before": "工場でカメラを",
        "after": "する。",
        "translation": "Sản xuất máy ảnh trong nhà máy."
    },
    {
        "word": "消費",
        "reading": "しょうひ",
        "meaning": "tiêu thụ; tiêu dùng",
        "before": "運動してカロリーを",
        "after": "する。",
        "translation": "Vận động để tiêu hao calo."
    },
    {
        "word": "物価",
        "reading": "ぶっか",
        "meaning": "giá cả; mức giá sinh hoạt",
        "before": "東京は",
        "after": "が高い。",
        "translation": "Giá cả ở Tokyo cao."
    },
    {
        "word": "倒産",
        "reading": "とうさん",
        "meaning": "phá sản",
        "before": "会社が",
        "after": "する。",
        "translation": "Công ty phá sản."
    },
    {
        "word": "携帯",
        "reading": "けいたい",
        "meaning": "mang theo; cầm theo",
        "before": "外国人はいつも外国人登録証を",
        "after": "していなければならない。",
        "translation": "Người nước ngoài luôn phải mang theo thẻ đăng ký người nước ngoài."
    },
    {
        "word": "現代",
        "reading": "げんだい",
        "meaning": "hiện đại; thời hiện đại",
        "before": "",
        "after": "は情報の時代だと言われている。",
        "translation": "Người ta nói thời hiện đại là thời đại thông tin."
    },
    {
        "word": "世紀",
        "reading": "せいき",
        "meaning": "thế kỷ",
        "before": "21",
        "after": "が始まった。",
        "translation": "Thế kỷ 21 đã bắt đầu."
    },
    {
        "word": "文化",
        "reading": "ぶんか",
        "meaning": "văn hóa",
        "before": "日本の",
        "after": "が発達する。",
        "translation": "Văn hóa Nhật Bản phát triển."
    },
    {
        "word": "都市",
        "reading": "とし",
        "meaning": "đô thị; thành phố",
        "before": "",
        "after": "に人口が集中する。",
        "translation": "Dân số tập trung ở các đô thị."
    },
    {
        "word": "地方",
        "reading": "ちほう",
        "meaning": "địa phương; vùng miền",
        "before": "雨が多い",
        "after": "では、植物がよく育つ。",
        "translation": "Ở những địa phương có nhiều mưa, cây cối phát triển tốt."
    },
    {
        "word": "戦争",
        "reading": "せんそう",
        "meaning": "chiến tranh",
        "before": "A国とB国の間で",
        "after": "が起きた。",
        "translation": "Chiến tranh đã nổ ra giữa nước A và nước B."
    },
    {
        "word": "平和",
        "reading": "へいわ",
        "meaning": "hòa bình; yên bình",
        "before": "世界の",
        "after": "を守る。",
        "translation": "Bảo vệ hòa bình thế giới."
    },
    {
        "word": "上る",
        "reading": "のぼる",
        "meaning": "đi lên; tăng lên; đạt đến",
        "before": "東京タワーに",
        "after": "る。",
        "translation": "Đi lên tháp Tokyo."
    },
    {
        "word": "下る",
        "reading": "くだる",
        "meaning": "đi xuống; xuống dốc",
        "before": "坂を",
        "after": "る。",
        "translation": "Đi xuống dốc."
    },
    {
        "word": "進む",
        "reading": "すすむ",
        "meaning": "tiến lên; tiến triển; tiến hành",
        "before": "工事は予定通り",
        "after": "んでいる。",
        "translation": "Công trình đang tiến triển đúng theo kế hoạch."
    },
    {
        "word": "進める",
        "reading": "すすめる",
        "meaning": "thúc đẩy; tiến hành; đẩy lên",
        "before": "会議の準備を",
        "after": "める。",
        "translation": "Tiến hành chuẩn bị cho cuộc họp."
    },
    {
        "word": "通る",
        "reading": "とおる",
        "meaning": "đi qua; thông qua; được chấp nhận",
        "before": "この道は車がたくさん",
        "after": "る。",
        "translation": "Có rất nhiều xe đi qua con đường này."
    },
    {
        "word": "通す",
        "reading": "とおす",
        "meaning": "cho đi qua; xuyên qua; thông qua",
        "before": "この布は空気は",
        "after": "すが水は通さない。",
        "translation": "Loại vải này cho không khí đi qua nhưng không cho nước thấm qua."
    },
    {
        "word": "越える／超える",
        "reading": "こえる",
        "meaning": "vượt qua; vượt quá",
        "before": "テストの平均点は80点を",
        "after": "えた。",
        "translation": "Điểm trung bình bài kiểm tra đã vượt quá 80 điểm."
    },
    {
        "word": "過ぎる",
        "reading": "すぎる",
        "meaning": "đi qua; trôi qua; quá mức",
        "before": "東京に来てから10年が",
        "after": "ぎた。",
        "translation": "Đã 10 năm trôi qua kể từ khi tôi đến Tokyo."
    },
    {
        "word": "過ごす",
        "reading": "すごす",
        "meaning": "trải qua; trải nghiệm; dành thời gian",
        "before": "日曜日は家でテレビを見て",
        "after": "ごすことが多い。",
        "translation": "Tôi thường dành ngày Chủ nhật ở nhà xem TV."
    },
    {
        "word": "移る／うつる",
        "reading": "うつる",
        "meaning": "di chuyển; chuyển sang; lây",
        "before": "日本の首都は19世紀後半に京都から東京に",
        "after": "った。",
        "translation": "Thủ đô Nhật Bản đã chuyển từ Kyoto đến Tokyo vào nửa sau thế kỷ 19."
    },
    {
        "word": "移す",
        "reading": "うつす",
        "meaning": "di chuyển; chuyển; lây truyền",
        "before": "本社を大阪から東京に",
        "after": "した。",
        "translation": "Chuyển trụ sở chính từ Osaka đến Tokyo."
    },
    {
        "word": "連れる",
        "reading": "つれる",
        "meaning": "dẫn theo; đưa theo",
        "before": "子どもを動物園へ",
        "after": "れて行った。",
        "translation": "Tôi đã đưa trẻ con đến sở thú."
    },
    {
        "word": "寄る",
        "reading": "よる",
        "meaning": "ghé qua; tiến lại gần",
        "before": "会社からの帰りに、本屋へ",
        "after": "った。",
        "translation": "Trên đường từ công ty về, tôi ghé hiệu sách."
    },
    {
        "word": "寄せる",
        "reading": "よせる",
        "meaning": "đưa lại gần; dồn; gom",
        "before": "地震のときは、車を道の左側に",
        "after": "せて止めなければならない。",
        "translation": "Khi có động đất, phải đưa xe sát về bên trái đường rồi dừng lại."
    },
    {
        "word": "与える",
        "reading": "あたえる",
        "meaning": "trao; ban; gây ra",
        "before": "影響を",
        "after": "える。",
        "translation": "Gây ảnh hưởng."
    },
    {
        "word": "得る",
        "reading": "える",
        "meaning": "đạt được; thu được; nhận được",
        "before": "収入や情報を",
        "after": "る。",
        "translation": "Thu nhập và thông tin."
    },
    {
        "word": "向く",
        "reading": "むく",
        "meaning": "hướng về; phù hợp",
        "before": "私の部屋は南に",
        "after": "いている。",
        "translation": "Phòng tôi hướng về phía nam."
    },
    {
        "word": "向ける",
        "reading": "むける",
        "meaning": "hướng về; quay về phía",
        "before": "赤ちゃんは音のするほうへ顔を",
        "after": "けた。",
        "translation": "Em bé quay mặt về phía phát ra âm thanh."
    },
    {
        "word": "勧める",
        "reading": "すすめる",
        "meaning": "khuyên; đề nghị; mời",
        "before": "ダイエットしている友人に、いっしょにウォーキングをしようと",
        "after": "めた。",
        "translation": "Tôi khuyên người bạn đang ăn kiêng cùng đi bộ với mình."
    },
    {
        "word": "薦める",
        "reading": "すすめる",
        "meaning": "tiến cử; giới thiệu; đề xuất",
        "before": "先生に",
        "after": "められた本を買った。",
        "translation": "Tôi đã mua cuốn sách được giáo viên giới thiệu."
    },
    {
        "word": "任せる",
        "reading": "まかせる",
        "meaning": "giao phó; ủy thác",
        "before": "仕事の難しい部分を新人に",
        "after": "せてみた。",
        "translation": "Tôi thử giao phần việc khó cho nhân viên mới."
    },
    {
        "word": "守る",
        "reading": "まもる",
        "meaning": "bảo vệ; tuân thủ; giữ lời",
        "before": "環境を",
        "after": "る。",
        "translation": "Bảo vệ môi trường."
    },
    {
        "word": "争う",
        "reading": "あらそう",
        "meaning": "tranh giành; cạnh tranh; tranh cãi",
        "before": "山田選手と高橋選手がトップを",
        "after": "っている。",
        "translation": "Vận động viên Yamada và Takahashi đang cạnh tranh vị trí dẫn đầu."
    },
    {
        "word": "望む",
        "reading": "のぞむ",
        "meaning": "mong muốn; hy vọng",
        "before": "卒業後は教師になることを",
        "after": "んでいる。",
        "translation": "Sau khi tốt nghiệp, tôi mong muốn trở thành giáo viên."
    },
    {
        "word": "信じる",
        "reading": "しんじる",
        "meaning": "tin; tin tưởng",
        "before": "がんばれば成功すると",
        "after": "じている。",
        "translation": "Tôi tin rằng nếu cố gắng thì sẽ thành công."
    },
    {
        "word": "通じる",
        "reading": "つうじる",
        "meaning": "thông; truyền đạt; hiểu được",
        "before": "私の日本語が",
        "after": "じるかどうか心配だった。",
        "translation": "Tôi đã lo lắng không biết tiếng Nhật của mình có truyền đạt được hay không."
    },
    {
        "word": "飽きる",
        "reading": "あきる",
        "meaning": "chán; ngán",
        "before": "好きなものでも、毎日食べると",
        "after": "きてしまう。",
        "translation": "Dù là món mình thích nhưng ăn mỗi ngày cũng sẽ chán."
    },
    {
        "word": "思いつく",
        "reading": "おもいつく",
        "meaning": "nghĩ ra; nảy ra ý tưởng",
        "before": "いい表現がなかなか",
        "after": "いつかない。",
        "translation": "Mãi mà tôi không nghĩ ra được cách diễn đạt hay."
    },
    {
        "word": "思いやる",
        "reading": "おもいやる",
        "meaning": "quan tâm; nghĩ cho người khác",
        "before": "その言葉には子どもを",
        "after": "る気持ちが表れていた。",
        "translation": "Trong lời nói đó thể hiện sự quan tâm đến trẻ em."
    },
    {
        "word": "熱中する",
        "reading": "ねっちゅうする",
        "meaning": "say mê; đắm chìm",
        "before": "側でカラオケに",
        "after": "中している。",
        "translation": "Đang say mê hát karaoke."
    },
    {
        "word": "暮らす",
        "reading": "くらす",
        "meaning": "sống; sinh sống; trải qua cuộc sống",
        "before": "都会で",
        "after": "すのは便利だが、お金がかかる。",
        "translation": "Sống ở thành phố thì tiện lợi nhưng tốn tiền."
    },
    {
        "word": "巻く",
        "reading": "まく",
        "meaning": "quấn; cuốn; quàng",
        "before": "マフラーを首に",
        "after": "く。",
        "translation": "Quàng khăn quanh cổ."
    },
    {
        "word": "結ぶ",
        "reading": "むすぶ",
        "meaning": "buộc; thắt; kết nối",
        "before": "くつのひもを",
        "after": "ぶ。",
        "translation": "Buộc dây giày."
    },
    {
        "word": "済む",
        "reading": "すむ",
        "meaning": "xong; kết thúc; được giải quyết",
        "before": "きょうの昼食は300円で",
        "after": "んだ。",
        "translation": "Bữa trưa hôm nay chỉ tốn 300 yên."
    },
    {
        "word": "済ませる／済ます",
        "reading": "すませる／すます",
        "meaning": "hoàn tất; giải quyết xong",
        "before": "朝はパンと牛乳で",
        "after": "ませる。",
        "translation": "Bữa sáng chỉ dùng bánh mì và sữa là xong."
    },
    {
        "word": "出来る",
        "reading": "できる",
        "meaning": "hoàn thành; hình thành; có thể",
        "before": "台風のあとに新しいスーパーが",
        "after": "きた。",
        "translation": "Sau cơn bão, một siêu thị mới đã được xây dựng."
    },
    {
        "word": "切れる",
        "reading": "きれる",
        "meaning": "bị đứt; hết hạn; cạn",
        "before": "電池が",
        "after": "れて、ラジオが聞こえなくなった。",
        "translation": "Pin hết nên không nghe được radio nữa."
    },
    {
        "word": "切らす",
        "reading": "きらす",
        "meaning": "để hết; dùng hết; thiếu",
        "before": "うっかりしていて、石けんを",
        "after": "らしてしまった。",
        "translation": "Tôi sơ ý để hết xà phòng."
    },
    {
        "word": "伝わる",
        "reading": "つたわる",
        "meaning": "được truyền lại; lan truyền",
        "before": "仏教は中国から",
        "after": "わってきた。",
        "translation": "Phật giáo được truyền từ Trung Quốc sang."
    },
    {
        "word": "伝える",
        "reading": "つたえる",
        "meaning": "truyền đạt; thông báo; truyền lại",
        "before": "電話で用事を",
        "after": "える。",
        "translation": "Thông báo việc cần làm qua điện thoại."
    },
    {
        "word": "続く",
        "reading": "つづく",
        "meaning": "tiếp tục; kéo dài",
        "before": "雨の日が",
        "after": "く。",
        "translation": "Những ngày mưa kéo dài."
    },
    {
        "word": "続ける",
        "reading": "つづける",
        "meaning": "tiếp tục; duy trì",
        "before": "日本語の勉強を",
        "after": "けてください。",
        "translation": "Hãy tiếp tục học tiếng Nhật."
    },
    {
        "word": "つながる",
        "reading": "つながる",
        "meaning": "được nối; kết nối; liên quan",
        "before": "本州と四国は橋で",
        "after": "がっている。",
        "translation": "Honshu và Shikoku được nối với nhau bằng cây cầu."
    },
    {
        "word": "つなぐ",
        "reading": "つなぐ",
        "meaning": "nối; kết nối; nắm tay",
        "before": "この橋は本州と四国を",
        "after": "いでいる。",
        "translation": "Cây cầu này nối Honshu với Shikoku."
    },
    {
        "word": "つなげる",
        "reading": "つなげる",
        "meaning": "kết nối; liên kết với",
        "before": "このチャンスをぜひ成功に",
        "after": "なげたい。",
        "translation": "Tôi nhất định muốn biến cơ hội này thành thành công."
    },
    {
        "word": "伸びる",
        "reading": "のびる",
        "meaning": "dài ra; tăng lên; phát triển",
        "before": "売り上げが",
        "after": "びる。",
        "translation": "Doanh số tăng lên."
    },
    {
        "word": "伸ばす",
        "reading": "のばす",
        "meaning": "kéo dài; làm tăng; duỗi ra",
        "before": "髪を",
        "after": "ばす。",
        "translation": "Nuôi tóc dài."
    },
    {
        "word": "延びる",
        "reading": "のびる",
        "meaning": "được kéo dài; bị hoãn",
        "before": "レポートの締め切りが",
        "after": "びてよかった。",
        "translation": "Thật may vì hạn nộp báo cáo được gia hạn."
    },
    {
        "word": "延ばす",
        "reading": "のばす",
        "meaning": "kéo dài; gia hạn; hoãn",
        "before": "帰国の日を",
        "after": "ばした。",
        "translation": "Tôi đã hoãn ngày về nước."
    },
    {
        "word": "重なる",
        "reading": "かさなる",
        "meaning": "chồng lên; trùng nhau",
        "before": "紙が2枚",
        "after": "なって出てきた。",
        "translation": "Hai tờ giấy chồng lên nhau được đưa ra."
    },
    {
        "word": "重ねる",
        "reading": "かさねる",
        "meaning": "chồng lên; xếp lớp; lặp lại",
        "before": "セーターを2枚",
        "after": "ねて着た。",
        "translation": "Tôi mặc chồng hai chiếc áo len."
    },
    {
        "word": "広がる",
        "reading": "ひろがる",
        "meaning": "lan rộng; mở rộng",
        "before": "火事がどんどん",
        "after": "がっている。",
        "translation": "Đám cháy đang lan rộng nhanh chóng."
    },
    {
        "word": "広げる",
        "reading": "ひろげる",
        "meaning": "mở rộng; trải ra",
        "before": "新聞を",
        "after": "げて読む。",
        "translation": "Mở rộng tờ báo ra để đọc."
    },
    {
        "word": "乗る",
        "reading": "のる",
        "meaning": "lên (xe); đi; được đăng",
        "before": "この荷物は大きすぎて、私の席に",
        "after": "らないだろう。",
        "translation": "Hành lý này quá lớn nên có lẽ không vừa chỗ ngồi của tôi."
    },
    {
        "word": "乗せる",
        "reading": "のせる",
        "meaning": "cho lên; đặt lên; đăng tải",
        "before": "棚に荷物を",
        "after": "せる。",
        "translation": "Đặt hành lý lên kệ."
    },
    {
        "word": "そろう",
        "reading": "そろう",
        "meaning": "đủ; tập hợp đầy đủ; đồng đều",
        "before": "全員が",
        "after": "ったら出発しましょう。",
        "translation": "Khi tất cả mọi người đã có mặt đầy đủ, chúng ta hãy xuất phát."
    },
    {
        "word": "そろえる",
        "reading": "そろえる",
        "meaning": "sắp xếp cho đồng bộ; chuẩn bị đủ",
        "before": "料理の前に材料を",
        "after": "ろえておく。",
        "translation": "Chuẩn bị đầy đủ nguyên liệu trước khi nấu."
    },
    {
        "word": "まとまる",
        "reading": "まとまる",
        "meaning": "được thống nhất; được tập hợp; gọn lại",
        "before": "3時間話し合って、やっとクラスの意見が",
        "after": "まった。",
        "translation": "Sau ba giờ thảo luận, cuối cùng ý kiến của cả lớp cũng được thống nhất."
    },
    {
        "word": "まとめる",
        "reading": "まとめる",
        "meaning": "tổng hợp; sắp xếp; thu dọn",
        "before": "話す前に考えを",
        "after": "とめておく。",
        "translation": "Sắp xếp suy nghĩ trước khi nói."
    },
    {
        "word": "付く",
        "reading": "つく",
        "meaning": "dính; được gắn; có thêm",
        "before": "新しいバッグにすぐ傷が",
        "after": "いた。",
        "translation": "Chiếc túi mới nhanh chóng bị trầy xước."
    },
    {
        "word": "付ける",
        "reading": "つける",
        "meaning": "gắn; thêm; bôi; trang bị",
        "before": "パンにジャムを",
        "after": "ける。",
        "translation": "Phết mứt lên bánh mì."
    },
    {
        "word": "たまる",
        "reading": "たまる",
        "meaning": "tích tụ; đọng lại; gom lại",
        "before": "お金が",
        "after": "まる。",
        "translation": "Tiền được tích lũy."
    },
    {
        "word": "ためる",
        "reading": "ためる",
        "meaning": "tích lũy; để dành; làm dồn lại",
        "before": "お金を",
        "after": "める。",
        "translation": "Để dành tiền."
    },
    {
        "word": "交じる／混じる",
        "reading": "まじる",
        "meaning": "lẫn vào; xen vào",
        "before": "女の子が男の子に",
        "after": "じってサッカーをしている。",
        "translation": "Các bé gái đang chơi bóng đá lẫn với các bé trai."
    },
    {
        "word": "交ざる／混ざる",
        "reading": "まざる",
        "meaning": "được trộn lẫn; hòa lẫn",
        "before": "材料が十分",
        "after": "ざっていないと、おいしいケーキはできない。",
        "translation": "Nếu nguyên liệu không được trộn đều thì không thể làm bánh ngon."
    },
    {
        "word": "交ぜる／混ぜる",
        "reading": "まぜる",
        "meaning": "trộn; khuấy; pha",
        "before": "赤と青を",
        "after": "ぜるとオレンジ色になる。",
        "translation": "Trộn màu đỏ với màu xanh sẽ tạo thành màu cam."
    },
    {
        "word": "解ける／溶ける",
        "reading": "とける",
        "meaning": "được giải; tan chảy; hòa tan",
        "before": "長い間の疑問が",
        "after": "けた。",
        "translation": "Thắc mắc lâu nay cuối cùng đã được giải đáp."
    },
    {
        "word": "解く／溶く",
        "reading": "とく／とかす",
        "meaning": "giải (bài); hòa tan; làm tan chảy",
        "before": "コーヒーに砂糖を",
        "after": "かす。",
        "translation": "Hòa tan đường vào cà phê."
    },
    {
        "word": "含む",
        "reading": "ふくむ",
        "meaning": "chứa; bao gồm",
        "before": "この食品には消費税が",
        "after": "まれている。",
        "translation": "Thực phẩm này đã bao gồm thuế tiêu dùng."
    },
    {
        "word": "含める",
        "reading": "ふくめる",
        "meaning": "bao gồm; tính cả",
        "before": "うちの家族は、私を",
        "after": "めて5人です。",
        "translation": "Gia đình tôi có tổng cộng năm người, tính cả tôi."
    },
    {
        "word": "抜ける",
        "reading": "ぬける",
        "meaning": "tuột ra; rụng; bị thiếu",
        "before": "この書類は3ページ目が",
        "after": "けている。",
        "translation": "Tài liệu này bị thiếu trang thứ ba."
    },
    {
        "word": "抜く",
        "reading": "ぬく",
        "meaning": "rút ra; nhổ; vượt qua",
        "before": "マラソンで前の3人を",
        "after": "いて、トップになった。",
        "translation": "Tôi vượt qua ba người phía trước trong cuộc đua marathon và vươn lên dẫn đầu."
    },
    {
        "word": "現れる",
        "reading": "あらわれる",
        "meaning": "xuất hiện; hiện ra",
        "before": "犯人は金を取りに",
        "after": "れたところを逮捕された。",
        "translation": "Tên tội phạm bị bắt ngay khi xuất hiện để lấy tiền."
    },
    {
        "word": "現す",
        "reading": "あらわす",
        "meaning": "làm lộ ra; thể hiện (sự thật/hiệu quả)",
        "before": "新しい薬がすぐに効果を",
        "after": "した。",
        "translation": "Loại thuốc mới đã phát huy tác dụng ngay."
    },
    {
        "word": "表れる",
        "reading": "あらわれる",
        "meaning": "được thể hiện; hiện rõ (cảm xúc/kết quả)",
        "before": "彼の顔には合格した喜びが",
        "after": "れていた。",
        "translation": "Niềm vui đỗ đạt hiện rõ trên gương mặt anh ấy."
    },
    {
        "word": "表す",
        "reading": "あらわす",
        "meaning": "biểu thị; thể hiện; diễn đạt",
        "before": "気持ちを言葉で",
        "after": "す。",
        "translation": "Thể hiện cảm xúc bằng lời nói."
    },
    {
        "word": "散る",
        "reading": "ちる",
        "meaning": "rụng; rơi; phân tán",
        "before": "風で花が",
        "after": "ってしまった。",
        "translation": "Hoa đã bị gió thổi bay."
    },
    {
        "word": "散らす",
        "reading": "ちらす",
        "meaning": "làm rơi rụng; làm phân tán",
        "before": "風が桜の花を",
        "after": "らしてしまった。",
        "translation": "Gió đã làm hoa anh đào rụng tả tơi."
    },
    {
        "word": "明ける",
        "reading": "あける",
        "meaning": "bắt đầu; kết thúc (đêm/mùa mưa/năm)",
        "before": "梅雨が",
        "after": "ける。",
        "translation": "Mùa mưa kết thúc."
    },
    {
        "word": "差す",
        "reading": "さす",
        "meaning": "chiếu; rọi; giương (ô)",
        "before": "雨がやんで、日が",
        "after": "してきた。",
        "translation": "Mưa tạnh và ánh nắng bắt đầu chiếu xuống."
    },
    {
        "word": "パートナー",
        "reading": "パートナー",
        "meaning": "đối tác; bạn đồng hành; người cộng tác",
        "before": "あの人は仕事のいい",
        "after": "だ。",
        "translation": "Người đó là một đối tác tốt trong công việc."
    },
    {
        "word": "リーダー",
        "reading": "リーダー",
        "meaning": "người lãnh đạo; trưởng nhóm",
        "before": "グループの",
        "after": "を決める。",
        "translation": "Chọn trưởng nhóm."
    },
    {
        "word": "ボランティア",
        "reading": "ボランティア",
        "meaning": "tình nguyện; hoạt động tình nguyện",
        "before": "老人ホームで",
        "after": "をしている。",
        "translation": "Tôi đang làm tình nguyện tại viện dưỡng lão."
    },
    {
        "word": "コミュニケーション",
        "reading": "コミュニケーション",
        "meaning": "giao tiếp; sự trao đổi",
        "before": "同僚とはじゅうぶん",
        "after": "をとったほうがよい。",
        "translation": "Nên giao tiếp đầy đủ với đồng nghiệp."
    },
    {
        "word": "ユーモア",
        "reading": "ユーモア",
        "meaning": "khiếu hài hước; sự hài hước",
        "before": "",
        "after": "がある彼はクラスのだ。",
        "translation": "Anh ấy có khiếu hài hước và là người nổi tiếng trong lớp."
    },
    {
        "word": "ショック",
        "reading": "ショック",
        "meaning": "cú sốc; sự bàng hoàng",
        "before": "親友の突然の死に",
        "after": "を受けた。",
        "translation": "Tôi bị sốc trước cái chết đột ngột của người bạn thân."
    },
    {
        "word": "ストレス",
        "reading": "ストレス",
        "meaning": "căng thẳng; áp lực",
        "before": "",
        "after": "がたまったときは、カラオケに行く。",
        "translation": "Khi căng thẳng tích tụ, tôi đi hát karaoke."
    },
    {
        "word": "バランス",
        "reading": "バランス",
        "meaning": "sự cân bằng",
        "before": "栄養の",
        "after": "がいい食事をする。",
        "translation": "Ăn uống cân bằng dinh dưỡng."
    },
    {
        "word": "レベル",
        "reading": "レベル",
        "meaning": "trình độ; cấp độ",
        "before": "マリアさんは日本語の",
        "after": "が高い。",
        "translation": "Trình độ tiếng Nhật của Maria cao."
    },
    {
        "word": "アップ",
        "reading": "アップ",
        "meaning": "tăng lên; nâng cao",
        "before": "時給が",
        "after": "した。",
        "translation": "Lương theo giờ đã tăng."
    },
    {
        "word": "ダウン",
        "reading": "ダウン",
        "meaning": "giảm xuống; suy sụp",
        "before": "給料が",
        "after": "で生活が苦しい。",
        "translation": "Cuộc sống khó khăn vì lương giảm."
    },
    {
        "word": "プラス",
        "reading": "プラス",
        "meaning": "cộng; lợi ích; tích cực",
        "before": "まじめに働いていたら、時給が20円",
        "after": "された。",
        "translation": "Vì làm việc chăm chỉ nên lương theo giờ đã được cộng thêm 20 yên."
    },
    {
        "word": "マイナス",
        "reading": "マイナス",
        "meaning": "âm; trừ; bất lợi",
        "before": "今月の収支は",
        "after": "だった。",
        "translation": "Thu chi tháng này bị âm."
    },
    {
        "word": "イメージ",
        "reading": "イメージ",
        "meaning": "hình ảnh; ấn tượng; hình dung",
        "before": "私はこの映画から広い海を",
        "after": "した。",
        "translation": "Tôi hình dung ra biển rộng khi xem bộ phim này."
    },
    {
        "word": "コンテスト",
        "reading": "コンテスト",
        "meaning": "cuộc thi",
        "before": "スピーチの",
        "after": "で優勝した。",
        "translation": "Tôi đã giành chiến thắng trong cuộc thi hùng biện."
    },
    {
        "word": "マスコミ",
        "reading": "マスコミ",
        "meaning": "truyền thông đại chúng; báo chí",
        "before": "このニュースは",
        "after": "に注目されている。",
        "translation": "Tin tức này đang thu hút sự chú ý của truyền thông đại chúng."
    },
    {
        "word": "プライバシー",
        "reading": "プライバシー",
        "meaning": "quyền riêng tư; đời tư",
        "before": "現代社会では個人の",
        "after": "が守られないことが多い。",
        "translation": "Trong xã hội hiện đại, quyền riêng tư cá nhân thường không được bảo vệ."
    },
    {
        "word": "オフィス",
        "reading": "オフィス",
        "meaning": "văn phòng",
        "before": "新しい",
        "after": "ビルで働いている。",
        "translation": "Tôi làm việc trong một tòa nhà văn phòng mới."
    },
    {
        "word": "ルール",
        "reading": "ルール",
        "meaning": "quy tắc; luật lệ",
        "before": "サッカーの",
        "after": "を覚える。",
        "translation": "Học các quy tắc bóng đá."
    },
    {
        "word": "マナー",
        "reading": "マナー",
        "meaning": "phép lịch sự; quy tắc ứng xử",
        "before": "フランス料理の",
        "after": "は難しい。",
        "translation": "Phép tắc khi ăn món Pháp khá khó."
    },
    {
        "word": "ミス",
        "reading": "ミス",
        "meaning": "lỗi; sai sót",
        "before": "試験で",
        "after": "をして、負けてしまった。",
        "translation": "Tôi mắc lỗi trong kỳ thi nên đã thua."
    },
    {
        "word": "スケジュール",
        "reading": "スケジュール",
        "meaning": "lịch trình; thời gian biểu",
        "before": "今週の",
        "after": "を確認する。",
        "translation": "Xác nhận lịch trình tuần này."
    },
    {
        "word": "タイトル",
        "reading": "タイトル",
        "meaning": "tiêu đề; tên tác phẩm",
        "before": "文章を読む前に",
        "after": "をよく見る。",
        "translation": "Nhìn kỹ tiêu đề trước khi đọc văn bản."
    },
    {
        "word": "テーマ",
        "reading": "テーマ",
        "meaning": "chủ đề; đề tài",
        "before": "この映画の",
        "after": "は「愛」だ。",
        "translation": "Chủ đề của bộ phim này là “tình yêu”."
    },
    {
        "word": "ストーリー",
        "reading": "ストーリー",
        "meaning": "cốt truyện; câu chuyện",
        "before": "あの映画の",
        "after": "を教えてください。",
        "translation": "Hãy kể cho tôi cốt truyện của bộ phim đó."
    },
    {
        "word": "ヒット",
        "reading": "ヒット",
        "meaning": "thành công lớn; ăn khách; cú đánh trúng",
        "before": "あの歌手の新曲は",
        "after": "している。",
        "translation": "Ca khúc mới của ca sĩ đó đang rất ăn khách."
    },
    {
        "word": "ブランド",
        "reading": "ブランド",
        "meaning": "thương hiệu; nhãn hiệu",
        "before": "海外で",
        "after": "のバッグを買った。",
        "translation": "Tôi đã mua một chiếc túi hàng hiệu ở nước ngoài."
    },
    {
        "word": "レンタル",
        "reading": "レンタル",
        "meaning": "thuê; cho thuê",
        "before": "パーティードレスは",
        "after": "することにした。",
        "translation": "Tôi quyết định thuê váy dự tiệc."
    },
    {
        "word": "リサイクル",
        "reading": "リサイクル",
        "meaning": "tái chế",
        "before": "古くなった服を",
        "after": "に出した。",
        "translation": "Tôi đem quần áo cũ đi tái chế."
    },
    {
        "word": "ラベル",
        "reading": "ラベル",
        "meaning": "nhãn; mác",
        "before": "ビンの",
        "after": "をはがして、リサイクルに出す。",
        "translation": "Bóc nhãn chai rồi đem đi tái chế."
    },
    {
        "word": "タイプ",
        "reading": "タイプ",
        "meaning": "kiểu; loại; mẫu người",
        "before": "このクラスにはいろいろな",
        "after": "の学生がいる。",
        "translation": "Lớp này có nhiều kiểu sinh viên khác nhau."
    },
    {
        "word": "スタイル",
        "reading": "スタイル",
        "meaning": "dáng vóc; phong cách",
        "before": "彼女は",
        "after": "を気にしてダイエットしている。",
        "translation": "Cô ấy ăn kiêng vì quan tâm đến vóc dáng."
    },
    {
        "word": "セット",
        "reading": "セット",
        "meaning": "bộ; bộ sản phẩm; cài đặt",
        "before": "テーブルといすを",
        "after": "で買う。",
        "translation": "Mua bàn và ghế theo bộ."
    },
    {
        "word": "ウイルス",
        "reading": "ウイルス",
        "meaning": "vi-rút",
        "before": "",
        "after": "が入ってパソコンが故障した。",
        "translation": "Máy tính bị hỏng do nhiễm vi-rút."
    },
    {
        "word": "ロボット",
        "reading": "ロボット",
        "meaning": "rô-bốt",
        "before": "",
        "after": "は危険な作業をする。",
        "translation": "Rô-bốt thực hiện những công việc nguy hiểm."
    },
    {
        "word": "エネルギー",
        "reading": "エネルギー",
        "meaning": "năng lượng",
        "before": "機械を動かすには",
        "after": "が必要だ。",
        "translation": "Cần năng lượng để vận hành máy móc."
    },
    {
        "word": "デジタル",
        "reading": "デジタル",
        "meaning": "kỹ thuật số",
        "before": "アナログの時計より",
        "after": "の時計は見やすい。",
        "translation": "Đồng hồ kỹ thuật số dễ nhìn hơn đồng hồ analog."
    },
    {
        "word": "マイク／マイクロホン",
        "reading": "マイク／マイクロホン",
        "meaning": "micro; micrô",
        "before": "みんなの前で",
        "after": "を持って話す。",
        "translation": "Cầm micro và nói trước mọi người."
    },
    {
        "word": "ブレーキ",
        "reading": "ブレーキ",
        "meaning": "phanh; thắng",
        "before": "",
        "after": "を踏んでスピードをとした。",
        "translation": "Tôi đạp phanh để giảm tốc độ."
    },
    {
        "word": "ペンキ",
        "reading": "ペンキ",
        "meaning": "sơn",
        "before": "壁に",
        "after": "を塗る。",
        "translation": "Sơn lên tường."
    },
    {
        "word": "炊ける",
        "reading": "たける",
        "meaning": "được nấu chín (cơm)",
        "before": "ごはんが",
        "after": "た。",
        "translation": "Cơm đã chín."
    },
    {
        "word": "炊く",
        "reading": "たく",
        "meaning": "nấu (cơm)",
        "before": "ごはんを",
        "after": "く。",
        "translation": "Nấu cơm."
    },
    {
        "word": "煮える",
        "reading": "にえる",
        "meaning": "được nấu chín; sôi nhừ",
        "before": "野菜が",
        "after": "えたら、塩で味をつけてください。",
        "translation": "Khi rau đã chín, hãy nêm muối."
    },
    {
        "word": "煮る",
        "reading": "にる",
        "meaning": "ninh; hầm; luộc",
        "before": "この野菜をスープで",
        "after": "てください。",
        "translation": "Hãy ninh loại rau này trong súp."
    },
    {
        "word": "炒める",
        "reading": "いためる",
        "meaning": "xào",
        "before": "フライパンに油をひいて、肉と野菜を",
        "after": "める。",
        "translation": "Cho dầu vào chảo rồi xào thịt và rau."
    },
    {
        "word": "焼ける",
        "reading": "やける",
        "meaning": "được nướng/chín; cháy",
        "before": "よく",
        "after": "けていない豚肉は食べないほうがいい。",
        "translation": "Không nên ăn thịt lợn chưa được nướng chín kỹ."
    },
    {
        "word": "焼く",
        "reading": "やく",
        "meaning": "nướng; rán; đốt",
        "before": "フライパンでオムレツを",
        "after": "く。",
        "translation": "Rán món trứng omelet trên chảo."
    },
    {
        "word": "ゆでる／茹でる",
        "reading": "ゆでる",
        "meaning": "luộc",
        "before": "熱い湯で卵を",
        "after": "でる。",
        "translation": "Luộc trứng trong nước nóng."
    },
    {
        "word": "揚げる",
        "reading": "あげる",
        "meaning": "chiên ngập dầu",
        "before": "油で天ぷらを",
        "after": "げる。",
        "translation": "Chiên tempura trong dầu."
    },
    {
        "word": "蒸す",
        "reading": "むす",
        "meaning": "hấp",
        "before": "湯をわかして、その湯気でギョーザを",
        "after": "す。",
        "translation": "Đun sôi nước rồi dùng hơi nước đó để hấp há cảo."
    },
    {
        "word": "ぐっすり",
        "reading": "ぐっすり",
        "meaning": "ngủ say; ngủ sâu",
        "before": "子どもは",
        "after": "眠っていて、起こしてもなかなか起きなかった。",
        "translation": "Đứa trẻ ngủ say, dù có đánh thức cũng mãi không chịu dậy."
    },
    {
        "word": "きちんと",
        "reading": "きちんと",
        "meaning": "ngay ngắn; chỉnh tề; đúng cách; đầy đủ",
        "before": "鈴木さんはいつも言われたことを",
        "after": "やる人だ。",
        "translation": "Anh/chị Kutsuki luôn làm đúng những điều được dặn."
    },
    {
        "word": "しっかり",
        "reading": "しっかり",
        "meaning": "vững vàng; chắc chắn; kỹ lưỡng; đáng tin cậy",
        "before": "まず基礎を",
        "after": "（と）身につけることが大切だ。",
        "translation": "Trước hết, điều quan trọng là phải nắm vững những kiến thức cơ bản."
    },
    {
        "word": "はっきり",
        "reading": "はっきり",
        "meaning": "rõ ràng; minh bạch",
        "before": "富士山が",
        "after": "見える。",
        "translation": "Có thể nhìn thấy núi Phú Sĩ rất rõ."
    },
    {
        "word": "じっと",
        "reading": "じっと",
        "meaning": "chăm chú; bất động; yên một chỗ",
        "before": "小さい子どもはなかなか",
        "after": "していない。",
        "translation": "Trẻ nhỏ thường khó ngồi yên một chỗ."
    },
    {
        "word": "そっと",
        "reading": "そっと",
        "meaning": "nhẹ nhàng; khẽ khàng; lặng lẽ",
        "before": "寝ている人を起こさないように、",
        "after": "部屋を出た。",
        "translation": "Tôi khẽ rời khỏi phòng để không đánh thức người đang ngủ."
    },
    {
        "word": "別々に",
        "reading": "べつべつに",
        "meaning": "riêng biệt; tách riêng; mỗi người/mỗi thứ một cách",
        "before": "チョコレートとクッキーは",
        "after": "包んでください。",
        "translation": "Vui lòng gói sô-cô-la và bánh quy riêng ra."
    },
    {
        "word": "それぞれ",
        "reading": "それぞれ",
        "meaning": "mỗi người; mỗi thứ; tương ứng từng người/từng thứ",
        "before": "みんなは",
        "after": "意見を言った。",
        "translation": "Mọi người lần lượt đưa ra ý kiến của mình."
    },
    {
        "word": "互いに",
        "reading": "たがいに",
        "meaning": "lẫn nhau; với nhau",
        "before": "彼らは",
        "after": "はげまし合って練習した。",
        "translation": "Họ động viên lẫn nhau và cùng luyện tập."
    },
    {
        "word": "直接",
        "reading": "ちょくせつ",
        "meaning": "trực tiếp",
        "before": "新聞記者は、関係者から",
        "after": "話を聞く必要がある。",
        "translation": "Nhà báo cần trực tiếp nghe thông tin từ những người có liên quan."
    },
    {
        "word": "本当に",
        "reading": "ほんとうに",
        "meaning": "thật sự; thực sự; quả thật",
        "before": "成功できて、",
        "after": "うれしい。",
        "translation": "Tôi thực sự vui vì đã thành công."
    },
    {
        "word": "必ず",
        "reading": "かならず",
        "meaning": "nhất định; chắc chắn; không quên làm",
        "before": "この書類はあした",
        "after": "出してください。",
        "translation": "Nhất định hãy nộp tài liệu này vào ngày mai."
    },
    {
        "word": "絶対（に）",
        "reading": "ぜったい（に）",
        "meaning": "tuyệt đối; nhất định; bằng mọi giá",
        "before": "あしたは大事な試験だから、",
        "after": "遅刻できない。",
        "translation": "Ngày mai có kỳ thi quan trọng nên tuyệt đối không được đến muộn."
    },
    {
        "word": "特に",
        "reading": "とくに",
        "meaning": "đặc biệt là; nhất là",
        "before": "くだものは何でも好きですが、",
        "after": "メロンが好きです。",
        "translation": "Tôi thích tất cả các loại trái cây, nhưng đặc biệt thích dưa lưới."
    },
    {
        "word": "ただ",
        "reading": "ただ",
        "meaning": "chỉ; đơn thuần; miễn phí",
        "before": "私は",
        "after": "、あなたを助けたいと思って手伝ったのです。",
        "translation": "Tôi giúp bạn chỉ vì muốn giúp bạn mà thôi."
    },
    {
        "word": "少なくとも",
        "reading": "すくなくとも",
        "meaning": "ít nhất; tối thiểu",
        "before": "ここから駅まで歩いたら、",
        "after": "30分はかかるだろう。",
        "translation": "Nếu đi bộ từ đây đến nhà ga thì chắc sẽ mất ít nhất 30 phút."
    },
    {
        "word": "決して",
        "reading": "けっして",
        "meaning": "nhất định không; tuyệt đối không (thường đi với phủ định)",
        "before": "最後まで",
        "after": "あきらめるな。",
        "translation": "Đừng bao giờ bỏ cuộc cho đến phút cuối."
    },
    {
        "word": "少しも",
        "reading": "すこしも",
        "meaning": "chút nào cũng không; hoàn toàn không (đi với phủ định)",
        "before": "毎日運動しているのに、",
        "after": "体重が減らない。",
        "translation": "Dù ngày nào tôi cũng tập thể dục, cân nặng vẫn chẳng giảm chút nào."
    },
    {
        "word": "ちっとも",
        "reading": "ちっとも",
        "meaning": "chẳng… chút nào; hoàn toàn không (khẩu ngữ, đi với phủ định)",
        "before": "まわりがうるさいので、",
        "after": "勉強が進まない。",
        "translation": "Xung quanh ồn ào nên tôi chẳng thể học hành tiến triển chút nào."
    },
    {
        "word": "全く",
        "reading": "まったく",
        "meaning": "hoàn toàn; chẳng… chút nào; thật là (tùy ngữ cảnh)",
        "before": "この二つは",
        "after": "同じように見えるが、実はこちらは偽物なのだ。",
        "translation": "Hai thứ này trông hoàn toàn giống nhau, nhưng thực ra cái này là hàng giả."
    },
    {
        "word": "とても",
        "reading": "とても",
        "meaning": "rất; vô cùng; (trong câu phủ định) không thể nào",
        "before": "このレポートは",
        "after": "よく書けている。",
        "translation": "Bản báo cáo này được viết rất tốt."
    },
    {
        "word": "どんなに",
        "reading": "どんなに",
        "meaning": "dù… đến đâu; biết bao; như thế nào",
        "before": "",
        "after": "がんばってもあの人には勝てない。",
        "translation": "Dù có cố gắng đến đâu cũng không thể thắng người đó."
    },
    {
        "word": "どうしても",
        "reading": "どうしても",
        "meaning": "dù thế nào cũng; nhất định; không thể nào (trong câu phủ định)",
        "before": "このレポートは",
        "after": "あしたまでに完成させなければならない。",
        "translation": "Bản báo cáo này nhất định phải hoàn thành trước ngày mai."
    },
    {
        "word": "まるで",
        "reading": "まるで",
        "meaning": "y như; hệt như; hoàn toàn (thường đi với ようだ／みたいだ hoặc phủ định)",
        "before": "まだ5月なのに、",
        "after": "真夏のように暑い。",
        "translation": "Mới tháng Năm mà trời nóng hệt như giữa mùa hè."
    },
    {
        "word": "一体",
        "reading": "いったい",
        "meaning": "rốt cuộc; thực sự (dùng để nhấn mạnh câu hỏi)",
        "before": "あの人は",
        "after": "何をしているのだろう。",
        "translation": "Rốt cuộc người đó đang làm gì vậy nhỉ?"
    },
    {
        "word": "別に",
        "reading": "べつに",
        "meaning": "không… đặc biệt; không có gì (thường đi với phủ định)",
        "before": "",
        "after": "用はなかったが、声が聞きたくなって彼に電話した。",
        "translation": "Tôi chẳng có việc gì đặc biệt, nhưng vì muốn nghe giọng anh ấy nên đã gọi điện."
    },
    {
        "word": "たった",
        "reading": "たった",
        "meaning": "chỉ; vỏn vẹn; có mỗi",
        "before": "5,000人の会場に、",
        "after": "100人しかお客さんが来なかった。",
        "translation": "Trong hội trường có sức chứa 5.000 người, chỉ có vỏn vẹn 100 khách đến."
    },
    {
        "word": "ほんの",
        "reading": "ほんの",
        "meaning": "chỉ là; vỏn vẹn; một chút",
        "before": "ここから隣町まで、バスでは",
        "after": "5分しかかからない。",
        "translation": "Từ đây đến thị trấn bên cạnh đi xe buýt chỉ mất vỏn vẹn 5 phút."
    },
    {
        "word": "それで",
        "reading": "それで",
        "meaning": "vì vậy; do đó; thế rồi",
        "before": "けさ駅で事故があった。",
        "after": "、2〜3時間電車が遅れた。",
        "translation": "Sáng nay đã xảy ra tai nạn ở nhà ga. Vì vậy, tàu đã bị trễ từ hai đến ba tiếng."
    },
    {
        "word": "そこで",
        "reading": "そこで",
        "meaning": "vì vậy; do đó; thế là (dẫn đến hành động/biện pháp tiếp theo)",
        "before": "新しいパソコンが必要になった。",
        "after": "、銀行から貯金を少しおろすことにした。",
        "translation": "Tôi cần một chiếc máy tính mới. Vì vậy, tôi quyết định rút một ít tiền tiết kiệm ở ngân hàng."
    },
    {
        "word": "そのうえ",
        "reading": "そのうえ",
        "meaning": "hơn nữa; thêm vào đó; vả lại",
        "before": "彼女は優秀な研究者だ。",
        "after": "、性格もいいので、みんなから尊敬されている。",
        "translation": "Cô ấy là một nhà nghiên cứu xuất sắc. Hơn nữa, tính cách còn tốt nên được mọi người kính trọng."
    },
    {
        "word": "また",
        "reading": "また",
        "meaning": "cũng; lại; ngoài ra",
        "before": "彼は行員で、",
        "after": "、有名な作家でもある。",
        "translation": "Anh ấy là nhân viên ngân hàng, đồng thời cũng là một nhà văn nổi tiếng."
    },
    {
        "word": "または",
        "reading": "または",
        "meaning": "hoặc; hay là",
        "before": "この書類は、黒",
        "after": "青のペンで書くこと。",
        "translation": "Tài liệu này phải được viết bằng bút mực đen hoặc xanh."
    },
    {
        "word": "それとも",
        "reading": "それとも",
        "meaning": "hay là; hoặc là (dùng trong câu hỏi lựa chọn)",
        "before": "コーヒーにしますか、",
        "after": "紅茶にしますか。",
        "translation": "Bạn chọn cà phê hay trà?"
    },
    {
        "word": "つまり",
        "reading": "つまり",
        "meaning": "nói cách khác; tức là; có nghĩa là",
        "before": "彼は、父の妹の息子、",
        "after": "私のいとこにあたる。",
        "translation": "Anh ấy là con trai của em gái bố tôi, tức là anh họ/em họ của tôi."
    }
]