(function () {
  var data = {
    1: {
      question: "Bạn phải thông báo cho DMV trong vòng 5 ngày nếu bạn:",
      choices: [
        "Bán hoặc chuyển nhượng xe của bạn",
        "Sơn lại xe của bạn sang màu khác",
        "Nhận giấy phạt vi phạm giao thông"
      ],
      answerText: "Bán hoặc chuyển nhượng xe của bạn"
    },
    2: {
      question: "Người từ 21 tuổi trở lên lái xe với nồng độ cồn trong máu (BAC) từ ____ trở lên là bất hợp pháp.",
      choices: [
        "0.08% — tám phần trăm của một phần trăm",
        "0.10% — một phần mười của một phần trăm",
        "0.05% — năm phần trăm của một phần trăm"
      ],
      answerText: "0.08% — tám phần trăm của một phần trăm"
    },
    3: {
      question: "Bạn đang lái xe chậm ở làn xe nhanh trên xa lộ bốn làn và có xe phía sau trong làn của bạn. Tài xế phía sau muốn chạy nhanh hơn. Bạn nên:",
      choices: [
        "Không chuyển làn nếu bạn đang chạy đúng giới hạn tốc độ",
        "Chuyển sang làn bên phải khi an toàn",
        "Chỉ chuyển làn nếu có từ năm xe trở lên phía sau bạn"
      ],
      answerText: "Chuyển sang làn bên phải khi an toàn"
    },
    4: {
      question: "Điều nào sau đây là đúng về các tài xế khác:",
      choices: [
        "Tài xế luôn tuân thủ biển báo và tín hiệu giao thông",
        "Tài xế bật đèn xi-nhan luôn rẽ theo hướng đã báo",
        "Không bao giờ cho rằng tài xế khác sẽ nhường quyền ưu tiên cho bạn"
      ],
      answerText: "Không bao giờ cho rằng tài xế khác sẽ nhường quyền ưu tiên cho bạn"
    },
    5: {
      question: "Xoay bánh trước hướng vào lề đường khi bạn đậu xe:",
      choices: [
        "Quay đầu xuống dốc",
        "Quay đầu lên dốc",
        "Trên đường bằng phẳng"
      ],
      answerText: "Quay đầu xuống dốc"
    },
    6: {
      question: "Khi quan sát phía trước xe trong lúc lái xe, bạn nên nhìn:",
      choices: [
        "Thẳng về phía trước mọi lúc",
        "Chỉ nhìn vào chiếc xe ngay phía trước bạn",
        "Qua lại, cả gần lẫn xa"
      ],
      answerText: "Qua lại, cả gần lẫn xa"
    },
    7: {
      question: "Biển báo hình chữ nhật màu đen có mũi tên màu trắng chỉ sang phải có nghĩa là:",
      choices: [
        "Đường một chiều; giao thông di chuyển sang phải",
        "Đường một làn đi sang phải",
        "Tất cả các xe phải rẽ phải phía trước"
      ],
      answerText: "Đường một chiều; giao thông di chuyển sang phải"
    },
    8: {
      question: "Khi dừng lại tại đường ray xe lửa có nhiều đường ray, chỉ băng qua:",
      choices: [
        "Chỉ khi bạn có thể nhìn rõ cả hai hướng",
        "Ngay khi tàu vừa đi qua đường",
        "Chỉ khi các xe khác bắt đầu băng qua"
      ],
      answerText: "Chỉ khi bạn có thể nhìn rõ cả hai hướng"
    },
    9: {
      question: "Bạn không được vượt qua vạch vàng đôi liền nét ở giữa đường để:",
      choices: [
        "Vượt một xe khác",
        "Rẽ trái",
        "Đi vào lối vào nhà riêng"
      ],
      answerText: "Vượt một xe khác"
    },
    10: {
      question: "Sử dụng đèn pha chiếu xa vào ban đêm:",
      choices: [
        "Ít nhất có thể",
        "Chỉ trên những con đường không có đèn đường",
        "Bất cứ khi nào hợp pháp và an toàn"
      ],
      answerText: "Bất cứ khi nào hợp pháp và an toàn"
    },
    11: {
      question: "Biển báo hình thoi màu vàng có hai mũi tên nhập lại với nhau có nghĩa là:",
      choices: [
        "Các làn đường nhập lại phía trước",
        "Xa lộ có dải phân cách phía trước",
        "Chướng ngại vật trên đường phía trước"
      ],
      answerText: "Các làn đường nhập lại phía trước"
    },
    12: {
      question: "Bạn muốn lùi xe ra khỏi chỗ đậu xe chéo góc. Bạn phải luôn lùi chậm và nhìn:",
      choices: [
        "Vào gương chiếu hậu trong xe khi lùi",
        "Vào gương chiếu hậu hai bên khi lùi",
        "Qua vai phải của bạn khi lùi"
      ],
      answerText: "Qua vai phải của bạn khi lùi"
    },
    13: {
      question: "Bạn nên dừng xe ở đâu nếu không có lối đi dành cho người đi bộ hoặc vạch giới hạn:",
      choices: [
        "Quá góc đường",
        "Tại góc đường",
        "Cách góc đường hai mươi feet"
      ],
      answerText: "Tại góc đường"
    },
    14: {
      question: "Bạn có thể bị phạt tới $1,000 và phạt tù sáu tháng nếu bị lập biên bản vì:",
      choices: [
        "Vứt bỏ hoặc bỏ rơi động vật trên xa lộ",
        "Quay đầu xe từ làn rẽ trái ở giữa",
        "Đậu xe trong làn đường dành cho xe đạp"
      ],
      answerText: "Vứt bỏ hoặc bỏ rơi động vật trên xa lộ"
    },
    15: {
      question: "Trừ khi có biển báo khác, giới hạn tốc độ trong khu dân cư hoặc khu thương mại là:",
      choices: [
        "25 mph",
        "35 mph",
        "30 mph"
      ],
      answerText: "25 mph"
    },
    16: {
      question: "Lề đường sơn màu xanh dương có nghĩa là đậu xe:",
      choices: [
        "Được phép không quá 15 phút",
        "Chỉ để đón và trả hành khách",
        "Dành cho người khuyết tật có thẻ hoặc biển số đặc biệt"
      ],
      answerText: "Dành cho người khuyết tật có thẻ hoặc biển số đặc biệt"
    },
    17: {
      question: "Lời khuyên tốt nhất khi lái xe trong sương mù hoặc bụi dày đặc là:",
      choices: [
        "Cố gắng không lái xe cho đến khi điều kiện cải thiện",
        "Không lái quá chậm vì các tài xế khác có thể đâm vào bạn",
        "Chuyển đổi qua lại giữa đèn pha và đèn cốt để nhìn rõ hơn"
      ],
      answerText: "Cố gắng không lái xe cho đến khi điều kiện cải thiện"
    },
    18: {
      question: "Nếu một xe đi ngược chiều đã bắt đầu rẽ trái ngay trước mặt bạn:",
      choices: [
        "Bấm còi cảnh báo tài xế đó và giữ nguyên tốc độ",
        "Giữ nguyên tốc độ và giành quyền ưu tiên của bạn",
        "Giảm tốc độ hoặc dừng xe để tránh va chạm"
      ],
      answerText: "Giảm tốc độ hoặc dừng xe để tránh va chạm"
    },
    19: {
      question: "Lái xe chậm hơn dòng giao thông xung quanh có xu hướng:",
      choices: [
        "Giảm nguy cơ va chạm",
        "Làm tăng khả năng xảy ra va chạm",
        "Không làm thay đổi khả năng va chạm"
      ],
      answerText: "Làm tăng khả năng xảy ra va chạm"
    },
    20: {
      question: "Bạn thấy một người đi bộ cầm gậy trắng ở góc đường chuẩn bị băng qua đường. Người đó lùi lại một bước và thu gậy vào. Bạn nên:",
      choices: [
        "Chạy qua giao lộ vì người đó chưa sẵn sàng băng qua",
        "Dừng cách lối đi dành cho người đi bộ ít nhất sáu feet và chờ người đó băng qua",
        "Bấm còi để báo cho người đó biết khi nào nên băng qua"
      ],
      answerText: "Dừng cách lối đi dành cho người đi bộ ít nhất sáu feet và chờ người đó băng qua"
    },
    21: {
      question: "Khi bạn đang ở trong làn rẽ riêng có mũi tên màu xanh lá điều khiển, điều nào sau đây là đúng:",
      choices: [
        "Mọi xe cộ hoặc người đi bộ trong giao lộ phải nhường quyền ưu tiên cho bạn",
        "Tất cả các xe ngược chiều và người đi bộ đều đang bị chặn bởi đèn đỏ",
        "Bạn có thể rẽ theo hướng mũi tên mà không cần kiểm tra giao thông"
      ],
      answerText: "Tất cả các xe ngược chiều và người đi bộ đều đang bị chặn bởi đèn đỏ"
    },
    22: {
      question: "Bạn phải nhường quyền ưu tiên cho xe khẩn cấp bằng cách:",
      choices: [
        "Lái xe sát mép phải của mặt đường nhất có thể và dừng lại",
        "Chuyển sang làn bên phải và chạy chậm cho đến khi xe đó đi qua",
        "Dừng ngay lập tức, ngay cả khi bạn đang ở trong giao lộ"
      ],
      answerText: "Lái xe sát mép phải của mặt đường nhất có thể và dừng lại"
    },
    23: {
      question: "Tại khúc cua gấp, bạn nên dùng phanh để giảm tốc độ xe:",
      choices: [
        "Ngay khi bạn vừa vào khúc cua",
        "Trong suốt thời gian bạn chạy qua khúc cua",
        "Trước khi bạn vào khúc cua"
      ],
      answerText: "Trước khi bạn vào khúc cua"
    },
    24: {
      question: "Biển báo quy định màu trắng có mũi tên rẽ trái và biểu tượng quay đầu xe có nghĩa là:",
      choices: [
        "Bạn bắt buộc phải rẽ trái hoặc quay đầu xe",
        "Được phép rẽ trái hoặc quay đầu xe khi đèn xanh",
        "Được phép rẽ trái hoặc quay đầu xe khi có mũi tên màu xanh lá"
      ],
      answerText: "Được phép rẽ trái hoặc quay đầu xe khi có mũi tên màu xanh lá"
    },
    25: {
      question: "Chỉ có một làn đường theo hướng bạn đi và xe phía trước thường xuyên giảm tốc độ mà không có lý do rõ ràng. Trong tình huống này, bạn nên:",
      choices: [
        "Tăng tốc để vượt xe đó càng nhanh càng tốt",
        "Tăng khoảng cách an toàn giữa bạn và tài xế phía trước",
        "Nháy đèn pha nhanh để cảnh báo tài xế đó"
      ],
      answerText: "Tăng khoảng cách an toàn giữa bạn và tài xế phía trước"
    },
    26: {
      question: "Trên đường ba làn, một xe tải lớn đang chạy ở làn giữa. Bạn muốn vượt chiếc xe tải đó. Cách vượt tốt nhất là:",
      choices: [
        "Vượt nhanh ở bên trái và chạy lên phía trước nó",
        "Vượt thật chậm ở bên trái và chạy lên phía trước nó",
        "Vượt thật nhanh ở bên phải và chạy lên phía trước nó"
      ],
      answerText: "Vượt nhanh ở bên trái và chạy lên phía trước nó"
    },
    27: {
      question: "Nếu bạn bị kết tội lái xe với nồng độ cồn trong máu (BAC) bằng hoặc vượt quá giới hạn pháp luật:",
      choices: [
        "Bạn có thể bị tòa án tuyên phạt tiền",
        "Chỉ riêng kết quả đo hơi thở không thể dùng để kết tội bạn",
        "Bằng lái xe của bạn sẽ tự động bị thu hồi bất kể tình trạng hiện tại"
      ],
      answerText: "Bạn có thể bị tòa án tuyên phạt tiền"
    },
    28: {
      question: "Bạn đang lái xe trên đường có dải phân cách với nhiều làn theo hướng bạn đi. Nếu cần quay đầu xe, bạn nên bắt đầu từ đâu:",
      choices: [
        "Tại khoảng hở của dải phân cách giữa",
        "Trên lề đường",
        "Ở làn bên trái"
      ],
      answerText: "Tại khoảng hở của dải phân cách giữa"
    },
    29: {
      question: "Nếu bạn liên quan đến một vụ va chạm, bạn phải trao đổi với các tài xế khác thông tin bằng lái xe của mình và:",
      choices: [
        "Chỉ giấy chứng nhận bảo hiểm",
        "Chỉ giấy chứng nhận bảo hiểm và giấy đăng ký xe",
        "Giấy chứng nhận bảo hiểm, giấy đăng ký xe và địa chỉ hiện tại"
      ],
      answerText: "Giấy chứng nhận bảo hiểm, giấy đăng ký xe và địa chỉ hiện tại"
    },
    30: {
      question: "Bạn đang đến gần một giao lộ nơi đèn giao thông màu đỏ đang nhấp nháy. Bạn nên:",
      choices: [
        "Chạy qua giao lộ một cách thận trọng",
        "Dừng lại trước khi vào giao lộ, sau đó đi tiếp khi an toàn",
        "Dừng lại trước khi vào giao lộ và chờ đèn xanh"
      ],
      answerText: "Dừng lại trước khi vào giao lộ, sau đó đi tiếp khi an toàn"
    },
    31: {
      question: "Một xe buýt trường học phía trước cùng làn với bạn đang dừng và bật đèn đỏ nhấp nháy. Bạn nên:",
      choices: [
        "Dừng lại, sau đó đi tiếp khi bạn thấy an toàn",
        "Dừng lại chừng nào đèn đỏ vẫn còn nhấp nháy",
        "Dừng lại cho đến khi tất cả trẻ em đã băng qua làn của bạn"
      ],
      answerText: "Dừng lại chừng nào đèn đỏ vẫn còn nhấp nháy"
    },
    32: {
      question: "Trước khi rẽ, bạn nên quan sát kỹ xem có xe mô tô không vì:",
      choices: [
        "Xe mô tô được quyền sử dụng trọn một làn đường",
        "Xe mô tô có quyền ưu tiên tại các giao lộ",
        "Kích thước nhỏ hơn khiến chúng khó nhìn thấy hơn"
      ],
      answerText: "Kích thước nhỏ hơn khiến chúng khó nhìn thấy hơn"
    },
    33: {
      question: "Bỏ lại trẻ em từ sáu tuổi trở xuống không có người trông coi trong xe là bất hợp pháp:",
      choices: [
        "Khi chìa khóa vẫn còn cắm trong ổ khóa điện",
        "Nếu trẻ ở cùng anh/chị 12 tuổi",
        "Vào ngày trời lạnh, mưa khi tất cả cửa sổ đều đóng kín"
      ],
      answerText: "Khi chìa khóa vẫn còn cắm trong ổ khóa điện"
    },
    34: {
      question: "Mũi tên màu xanh lá chỉ sang trái trên đèn giao thông có nghĩa là bạn có thể:",
      choices: [
        "Thực hiện cú rẽ được bảo vệ theo hướng đó",
        "Rẽ trái hoặc tiếp tục đi thẳng",
        "Chỉ rẽ theo hướng đó sau khi dừng hẳn"
      ],
      answerText: "Thực hiện cú rẽ được bảo vệ theo hướng đó"
    },
    35: {
      question: "Bạn đang lái xe trên xa lộ năm làn ở làn sát dải phân cách giữa nhất. Để ra khỏi xa lộ bên phải, bạn nên:",
      choices: [
        "Cẩn thận băng qua tất cả các làn cùng một lúc",
        "Chuyển từng làn một cho đến khi vào đúng làn cần thiết",
        "Giảm tốc độ trước khi bắt đầu chuyển từng làn một"
      ],
      answerText: "Chuyển từng làn một cho đến khi vào đúng làn cần thiết"
    },
    36: {
      question: "Bạn nên lái xe đặc biệt thận trọng khi bạn:",
      choices: [
        "Ở gần trường học, sân chơi hoặc khu dân cư",
        "Vượt một xe tải lớn trên xa lộ",
        "Muốn nhìn một hiện trường va chạm đã được kiểm soát"
      ],
      answerText: "Ở gần trường học, sân chơi hoặc khu dân cư"
    },
    37: {
      question: "Bạn phải bật đèn xi-nhan liên tục trong khi rẽ vì:",
      choices: [
        "Tắt đèn xi-nhan trước khi hoàn tất cú rẽ là bất hợp pháp",
        "Điều đó giúp các tài xế khác biết ý định của bạn",
        "Tắt đèn xi-nhan trước khi hoàn tất cú rẽ luôn không an toàn"
      ],
      answerText: "Điều đó giúp các tài xế khác biết ý định của bạn"
    },
    38: {
      question: "Biển báo màu trắng KEEP RIGHT có nghĩa là:",
      choices: [
        "Đi về phía bên phải",
        "Nhường quyền ưu tiên cho xe rẽ phải",
        "Xe chạy chậm hơn nên đi bên phải"
      ],
      answerText: "Đi về phía bên phải"
    },
    39: {
      question: "Khi lái xe trên xa lộ, bạn nên nhìn xa hơn so với khi lái trên đường phố trong thành phố:",
      choices: [
        "Để phát hiện sớm các mối nguy hiểm tiềm ẩn",
        "Vì cần 1/4 dặm để dừng hẳn xe của bạn",
        "Vì điều đó giúp bạn chạy theo kịp dòng giao thông"
      ],
      answerText: "Để phát hiện sớm các mối nguy hiểm tiềm ẩn"
    },
    40: {
      question: "Khu vực an toàn (safety zone) là khu vực được đánh dấu đặc biệt cho hành khách lên hoặc xuống xe buýt hoặc xe điện. Bạn không được lái xe qua khu vực an toàn:",
      choices: [
        "Chỉ khi có xe buýt hoặc xe điện ở đó",
        "Chỉ khi xe buýt hoặc xe điện đang trả khách",
        "Vào bất kỳ lúc nào hoặc vì bất kỳ lý do gì"
      ],
      answerText: "Vào bất kỳ lúc nào hoặc vì bất kỳ lý do gì"
    },
    41: {
      question: "Để tránh bị trượt bánh trên đường ướt, bạn nên:",
      choices: [
        "Về số thấp hơn sau khi bắt đầu xuống dốc cao",
        "Tăng tốc khi vào khúc cua và giảm tốc khi ra khỏi khúc cua",
        "Giảm tốc độ trước khi vào khúc cua và giao lộ"
      ],
      answerText: "Giảm tốc độ trước khi vào khúc cua và giao lộ"
    },
    42: {
      question: "Phát biểu nào sau đây là đúng về tốc độ lái xe:",
      choices: [
        "California không có luật tốc độ tối thiểu",
        "Bạn lái càng nhanh thì khả năng kiểm soát xe càng giảm",
        "Được phép vượt quá giới hạn tốc độ quy định để vượt xe khác"
      ],
      answerText: "Bạn lái càng nhanh thì khả năng kiểm soát xe càng giảm"
    },
    43: {
      question: "Biển hình tam giác màu cam và đỏ gắn trên một chiếc xe luôn có nghĩa là:",
      choices: [
        "Chiếc xe đó luôn có quyền ưu tiên",
        "Xe di chuyển chậm",
        "Đang sửa chữa lề đường phía trước"
      ],
      answerText: "Xe di chuyển chậm"
    },
    44: {
      question: "Bạn đang rời xa lộ trên một lối ra có khúc cua đổ dốc. Bạn nên:",
      choices: [
        "Giảm xuống tốc độ an toàn trước khi vào khúc cua",
        "Chỉ giảm xuống giới hạn tốc độ quy định của xa lộ",
        "Chờ đến khi đã vào khúc cua mới đạp phanh"
      ],
      answerText: "Giảm xuống tốc độ an toàn trước khi vào khúc cua"
    },
    45: {
      question: "Điều nào sau đây là đúng về việc uống rượu bia và lái xe:",
      choices: [
        "Nếu bạn có thể đi thẳng hàng sau khi uống rượu bia thì vẫn an toàn để lái xe",
        "Nếu nồng độ cồn trong máu (BAC) dưới mức giới hạn pháp luật thì khả năng lái xe của bạn không bị ảnh hưởng",
        "Rượu bia ảnh hưởng đến khả năng phán đoán và tự chủ, những yếu tố cần thiết để lái xe an toàn"
      ],
      answerText: "Rượu bia ảnh hưởng đến khả năng phán đoán và tự chủ, những yếu tố cần thiết để lái xe an toàn"
    },
    46: {
      question: "Bạn có thể rẽ trái khi đèn đỏ từ:",
      choices: [
        "Đường một chiều vào đường hai chiều",
        "Đường một chiều vào đường một chiều",
        "Đường hai chiều vào đường một chiều"
      ],
      answerText: "Đường một chiều vào đường một chiều"
    },
    47: {
      question: "Một người đi bộ bắt đầu băng qua đường sau khi tín hiệu \"Don't Walk\" bắt đầu nhấp nháy. Người đi bộ đang ở giữa đường khi đèn tín hiệu của bạn chuyển sang xanh. Bạn nên:",
      choices: [
        "Tiếp tục đi nếu bạn có quyền ưu tiên",
        "Tiếp tục đi nếu người đi bộ không ở trong làn của bạn",
        "Chờ cho đến khi người đi bộ băng qua hết đường rồi mới đi tiếp"
      ],
      answerText: "Chờ cho đến khi người đi bộ băng qua hết đường rồi mới đi tiếp"
    },
    48: {
      question: "Bạn có đèn xanh, nhưng xe cộ đang làm tắc nghẽn giao lộ. Điều tốt nhất nên làm là:",
      choices: [
        "Tiến một phần vào giao lộ để xác lập quyền ưu tiên của bạn",
        "Không đi vào giao lộ cho đến khi bạn có thể đi qua hoàn toàn",
        "Tiếp tục vào giao lộ và chờ giao thông thông thoáng"
      ],
      answerText: "Không đi vào giao lộ cho đến khi bạn có thể đi qua hoàn toàn"
    },
    49: {
      question: "Bạn đang lái xe trên xa lộ có biển giới hạn 65 mph. Giao thông đông đúc và di chuyển ở tốc độ 35 mph. Tốc độ tốt nhất cho xe của bạn là:",
      choices: [
        "25 mph",
        "35 mph",
        "30 mph"
      ],
      answerText: "35 mph"
    },
    50: {
      question: "Bạn có thể lái xe ra khỏi phần đường trải nhựa để vượt xe khác:",
      choices: [
        "Nếu xe phía trước đang rẽ trái",
        "Nếu có từ hai làn trở lên theo hướng bạn đi",
        "Không trong bất kỳ trường hợp nào"
      ],
      answerText: "Không trong bất kỳ trường hợp nào"
    },
    51: {
      question: "Người đi bộ khiếm thị lắng nghe âm thanh giao thông trước khi băng qua đường. Nếu bạn thấy người đi bộ có chó dẫn đường hoặc gậy trắng đang chờ băng qua ở góc đường, bạn nên:",
      choices: [
        "Dừng tại lối đi dành cho người đi bộ và bấm còi",
        "Chạy vào trong lối đi dành cho người đi bộ để người đó nghe thấy tiếng động cơ của bạn",
        "Tiến sát đến lối đi dành cho người đi bộ để người đó nghe thấy tiếng động cơ của bạn"
      ],
      answerText: "Tiến sát đến lối đi dành cho người đi bộ để người đó nghe thấy tiếng động cơ của bạn"
    },
    52: {
      question: "Tài xế xe tải lớn thường chừa một khoảng trống lớn phía trước xe của họ. Khoảng trống thêm này cần thiết để:",
      choices: [
        "Các tài xế khác sử dụng khi nhập vào lối ra xa lộ",
        "Tài xế xe tải có đủ khoảng cách để dừng xe",
        "Các tài xế khác sử dụng khi muốn giảm tốc độ"
      ],
      answerText: "Tài xế xe tải có đủ khoảng cách để dừng xe"
    },
    53: {
      question: "Ba thời điểm quan trọng nhất để kiểm tra giao thông phía sau bạn là trước khi:",
      choices: [
        "Lùi xe, rẽ gấp hoặc băng qua giao lộ",
        "Lùi xe, chuyển làn hoặc giảm tốc độ đột ngột",
        "Chuyển làn, băng qua giao lộ hoặc giảm tốc độ đột ngột"
      ],
      answerText: "Lùi xe, chuyển làn hoặc giảm tốc độ đột ngột"
    },
    54: {
      question: "Biển báo màu trắng DO NOT PASS có nghĩa là không được vượt:",
      choices: [
        "Cho đến sau khi bạn đi qua biển báo",
        "Cho đến khi có vẻ an toàn để vượt",
        "Các xe khác vì bất kỳ lý do gì"
      ],
      answerText: "Các xe khác vì bất kỳ lý do gì"
    },
    55: {
      question: "Vào một ngày lạnh giá, ẩm ướt, mặt đường nào sau đây có nhiều khả năng ẩn chứa các mảng băng nhất:",
      choices: [
        "Mặt đường gần đỉnh đồi",
        "Mặt đường trên cầu và cầu vượt",
        "Mặt đường trải nhựa đường"
      ],
      answerText: "Mặt đường trên cầu và cầu vượt"
    },
    56: {
      question: "Vạch kẻ màu vàng phân chia:",
      choices: [
        "Các làn đường trên đường một chiều",
        "Giao thông di chuyển ngược chiều nhau trên đường hai chiều",
        "Tất cả các làn đi chung xe (carpool) với làn giao thông thông thường"
      ],
      answerText: "Giao thông di chuyển ngược chiều nhau trên đường hai chiều"
    },
    57: {
      question: "Bỏ lại trẻ em từ sáu tuổi trở xuống không có người trông coi trong xe vào ngày nóng là bất hợp pháp:",
      choices: [
        "Ngay cả khi trẻ đã được thắt chặt trong ghế an toàn trẻ em",
        "Nếu trẻ được trông coi bởi người từ mười hai tuổi trở lên",
        "Chỉ khi chìa khóa còn cắm trong ổ khóa điện"
      ],
      answerText: "Ngay cả khi trẻ đã được thắt chặt trong ghế an toàn trẻ em"
    },
    58: {
      question: "Mũi tên màu đỏ chỉ sang phải trên đèn giao thông có nghĩa là bạn:",
      choices: [
        "Có thể rẽ theo hướng đó sau khi giảm tốc độ và quan sát giao thông",
        "Không được rẽ theo hướng đó cho đến khi đèn chuyển sang xanh",
        "Có thể rẽ theo hướng đó sau khi bạn dừng hẳn"
      ],
      answerText: "Không được rẽ theo hướng đó cho đến khi đèn chuyển sang xanh"
    },
    59: {
      question: "Bạn phải chú ý quan sát người đi xe đạp trong cùng làn đường với xe cơ giới vì họ:",
      choices: [
        "Phải đạp xe ngược chiều giao thông",
        "Chia sẻ làn đường trái phép với xe cơ giới",
        "Có quyền chia sẻ mặt đường với bạn"
      ],
      answerText: "Có quyền chia sẻ mặt đường với bạn"
    },
    60: {
      question: "Khi một xe buýt trường học bật đèn đỏ nhấp nháy đang dừng phía trước cùng chiều với bạn, bạn phải:",
      choices: [
        "Dừng lại cho đến khi tất cả trẻ em đã xuống xe buýt",
        "Dừng lại cho đến khi đèn ngừng nhấp nháy",
        "Chuyển làn, lái chậm và vượt qua cẩn thận"
      ],
      answerText: "Dừng lại cho đến khi đèn ngừng nhấp nháy"
    },
    61: {
      question: "Bật đèn khẩn cấp (hazard flashers) nếu bạn:",
      choices: [
        "Cần cảnh báo các tài xế khác về một vụ va chạm phía trước",
        "Đậu tạm thời trong làn giao thông để giao hàng",
        "Đang lùi ra khỏi chỗ đậu xe"
      ],
      answerText: "Cần cảnh báo các tài xế khác về một vụ va chạm phía trước"
    },
    62: {
      question: "Một chiếc xe bất ngờ \"tạt đầu\" ngay trước xe bạn. Bạn nên làm gì đầu tiên:",
      choices: [
        "Bấm còi và đạp phanh thật mạnh",
        "Nhấc chân khỏi bàn đạp ga",
        "Đánh lái sang làn bên cạnh"
      ],
      answerText: "Nhấc chân khỏi bàn đạp ga"
    },
    63: {
      question: "Bạn phải thông báo cho cơ quan thực thi pháp luật và nộp Báo Cáo Tai Nạn Giao Thông Xảy Ra Tại California (SR 1) cho DMV khi:",
      choices: [
        "Bạn dự định nộp Giấy Chứng Nhận Không Hoạt Động cho xe của mình",
        "Xe của bạn bị kéo đi vì đậu xe trái phép",
        "Bạn bị va chạm và có người bị thương hoặc tử vong"
      ],
      answerText: "Bạn bị va chạm và có người bị thương hoặc tử vong"
    },
    64: {
      question: "Sau khi vượt một xe khác, thời điểm an toàn để quay lại làn đường của bạn là khi:",
      choices: [
        "Tài xế xe bạn vừa vượt ra hiệu cho bạn quay lại làn",
        "Bạn bật đèn xi-nhan trong ba giây để báo ý định quay lại làn",
        "Bạn nhìn thấy đèn pha của chiếc xe vừa vượt trong gương chiếu hậu"
      ],
      answerText: "Bạn nhìn thấy đèn pha của chiếc xe vừa vượt trong gương chiếu hậu"
    },
    65: {
      question: "Giảm tốc độ chỉ để nhìn các vụ va chạm, công trình sửa đường hoặc xe hỏng bên lề đường:",
      choices: [
        "Gây tắc nghẽn giao thông",
        "Ngăn ngừa va chạm từ phía sau",
        "Cải thiện lưu thông bằng cách ngăn ngừa va chạm"
      ],
      answerText: "Gây tắc nghẽn giao thông"
    },
    66: {
      question: "Khi đậu xe hướng lên dốc trên đường hai chiều không có lề đường, bánh trước của bạn nên:",
      choices: [
        "Xoay sang trái (hướng ra khỏi mép đường)",
        "Đậu hơi chéo góc với bánh sau sát mép đường hơn",
        "Xoay sang phải (hướng về phía mép đường)"
      ],
      answerText: "Xoay sang phải (hướng về phía mép đường)"
    },
    67: {
      question: "Bạn đang lái xe với dòng xe ngược chiều bên trái và một hàng xe đang đậu bên phải. Bạn nên lái xe:",
      choices: [
        "Sát các xe ngược chiều hơn so với các xe đang đậu",
        "Sát các xe đang đậu hơn so với các xe ngược chiều",
        "Đi theo đường chính giữa hai hàng xe ngược chiều và xe đang đậu"
      ],
      answerText: "Đi theo đường chính giữa hai hàng xe ngược chiều và xe đang đậu"
    },
    68: {
      question: "Khi nào bạn nên nhường quyền ưu tiên hợp pháp của mình:",
      choices: [
        "Thường xuyên, ngay cả tại các giao lộ có đèn tín hiệu",
        "Khi điều đó giúp ngăn ngừa va chạm",
        "Không bao giờ, vì điều đó làm các tài xế khác bối rối"
      ],
      answerText: "Khi điều đó giúp ngăn ngừa va chạm"
    },
    69: {
      question: "Bạn phải chú ý và nhường đường cho người đi xe đạp trong cùng làn đường vì người đi xe đạp:",
      choices: [
        "Thường đi trên đường dành riêng cho xe đạp của họ",
        "Luôn chạy chậm hơn xe cơ giới",
        "Có quyền sử dụng trọn một làn đường giống như xe cơ giới"
      ],
      answerText: "Có quyền sử dụng trọn một làn đường giống như xe cơ giới"
    },
    70: {
      question: "Bạn phải nhường quyền ưu tiên cho xe khẩn cấp (đang bật đèn và còi hú) bằng cách:",
      choices: [
        "Lái xe sát mép phải của mặt đường nhất có thể và dừng lại",
        "Chuyển sang làn bên phải và chạy chậm cho đến khi xe đó đi qua",
        "Dừng ngay lập tức, ngay cả khi bạn đang ở trong giao lộ"
      ],
      answerText: "Lái xe sát mép phải của mặt đường nhất có thể và dừng lại"
    },
    71: {
      question: "Nếu bạn bị kết tội lái xe với nồng độ cồn trong máu (BAC) quá mức quy định, bạn có thể bị tuyên phạt:",
      choices: [
        "Lên đến sáu tháng tù giam",
        "Lên đến mười hai tháng tù giam",
        "Không bị phạt tù, nhưng phải nộp phạt $500"
      ],
      answerText: "Lên đến sáu tháng tù giam"
    },
    72: {
      question: "Quay đầu xe trong khu thương mại là:",
      choices: [
        "Luôn bất hợp pháp vì nguy hiểm",
        "Hợp pháp bất cứ khi nào xe ngược chiều không gây nguy hiểm",
        "Chỉ hợp pháp tại các giao lộ, trừ khi có biển báo cấm"
      ],
      answerText: "Chỉ hợp pháp tại các giao lộ, trừ khi có biển báo cấm"
    },
    73: {
      question: "Khi nào được phép lái xe vòng qua hoặc chui dưới thanh chắn đường ray xe lửa:",
      choices: [
        "Không trong bất kỳ trường hợp nào",
        "Khi bạn có thể nhìn rõ cả hai hướng",
        "Khi đèn cảnh báo không nhấp nháy"
      ],
      answerText: "Không trong bất kỳ trường hợp nào"
    },
    74: {
      question: "Vào ban đêm, một xe đi ngược chiều bật đèn pha chiếu xa làm bạn khó nhìn đường phía trước. Bạn nên:",
      choices: [
        "Nhìn về phía trước hướng về mép trái làn đường của bạn",
        "Nhìn về phía trước hướng về mép phải làn đường của bạn",
        "Nhìn thẳng về phía trước trong làn đường của bạn"
      ],
      answerText: "Nhìn về phía trước hướng về mép phải làn đường của bạn"
    },
    75: {
      question: "Bật cần gạt nước kính chắn gió và sử dụng đèn pha vào những ngày mưa, tuyết hoặc sương mù:",
      choices: [
        "Ở chế độ đèn pha chiếu xa",
        "Để các tài xế khác có thể nhìn thấy bạn",
        "Chỉ khi lái xe trên xa lộ"
      ],
      answerText: "Để các tài xế khác có thể nhìn thấy bạn"
    },
    76: {
      question: "Bạn đang đến gần một giao lộ khuất tầm nhìn không có tín hiệu giao thông và bạn không thể nhìn thấy xe cắt ngang cho đến khi gần tới giao lộ. Giới hạn tốc độ là:",
      choices: [
        "15 mph",
        "25 mph",
        "20 mph"
      ],
      answerText: "15 mph"
    },
    77: {
      question: "Biển báo quy định màu trắng có mũi tên rẽ trái và biểu tượng YIELD (Nhường đường) có nghĩa là bạn:",
      choices: [
        "Chỉ được rẽ trái khi có mũi tên xanh lá",
        "Có thể rẽ trái khi đèn xanh nếu an toàn",
        "Phải chờ cho đến khi đèn xanh sáng liên tục mới được rẽ trái"
      ],
      answerText: "Có thể rẽ trái khi đèn xanh nếu an toàn"
    },
    78: {
      question: "Nếu xe của bạn bắt đầu mất độ bám đường do nước trên mặt đường (trượt nước / hydroplaning), bạn nên:",
      choices: [
        "Giữ nguyên tốc độ đều để lấy lại độ bám đường tốt hơn",
        "Đạp phanh thật mạnh để ngăn xe bị trượt",
        "Giảm tốc độ từ từ và không đạp phanh"
      ],
      answerText: "Giảm tốc độ từ từ và không đạp phanh"
    },
    79: {
      question: "Khi đậu xe hướng xuống dốc, bạn nên xoay bánh trước theo hướng nào:",
      choices: [
        "Hướng vào lề đường",
        "Hướng ra khỏi lề đường",
        "Song song với lề đường"
      ],
      answerText: "Hướng vào lề đường"
    },
    80: {
      question: "Khi lái xe, bạn nên quan sát trước mặt từ 10 đến 15 giây:",
      choices: [
        "Và tập trung nhìn vào giữa đường",
        "Vì pháp luật quy định như vậy",
        "Để phát hiện sớm các mối nguy hiểm tiềm ẩn"
      ],
      answerText: "Để phát hiện sớm các mối nguy hiểm tiềm ẩn"
    },
    81: {
      question: "Biển báo màu cam trong khu vực công trường có nghĩa là:",
      choices: [
        "Công trình sửa đường phía trước",
        "Bạn phải chuyển làn phía trước",
        "Đường vòng phía trước"
      ],
      answerText: "Công trình sửa đường phía trước"
    },
    82: {
      question: "Đi vào giao lộ là bất hợp pháp khi:",
      choices: [
        "Bạn không thể đi qua hết giao lộ trước khi đèn chuyển sang đỏ",
        "Đèn vàng đang nhấp nháy và bạn không dừng lại trước",
        "Đèn chuyển sang vàng và bạn không thể dừng lại an toàn"
      ],
      answerText: "Bạn không thể đi qua hết giao lộ trước khi đèn chuyển sang đỏ"
    },
    83: {
      question: "Khi nào được phép lái xe chỉ bật đèn đậu xe (parking lights):",
      choices: [
        "30 phút sau khi mặt trời lặn hoặc 30 phút trước khi mặt trời mọc",
        "Không trong bất kỳ trường hợp nào",
        "Vào những ngày sương mù khi tầm nhìn kém"
      ],
      answerText: "Không trong bất kỳ trường hợp nào"
    },
    84: {
      question: "Bạn bị cấm đậu xe vào bất kỳ lúc nào ở đâu:",
      choices: [
        "Cạnh lề đường sơn màu đỏ",
        "Cạnh lề đường sơn màu vàng",
        "Trước trường học khi có trẻ em"
      ],
      answerText: "Cạnh lề đường sơn màu đỏ"
    },
    85: {
      question: "Biển báo hình thoi màu vàng có mũi tên rẽ trái gấp có nghĩa là:",
      choices: [
        "Khúc cua gấp sang trái phía trước",
        "Làn đường này chỉ dành cho xe rẽ trái",
        "Chỉ được rẽ trái khi có mũi tên màu xanh lá"
      ],
      answerText: "Khúc cua gấp sang trái phía trước"
    },
    86: {
      question: "Cách nào sau đây là cách chuyển làn đúng:",
      choices: [
        "Bật đèn xi-nhan, kiểm tra gương, rồi chuyển làn",
        "Bật đèn xi-nhan, kiểm tra gương và ngoái nhìn qua vai trước khi chuyển làn",
        "Kiểm tra gương, ngoái nhìn qua vai, rồi chuyển làn"
      ],
      answerText: "Bật đèn xi-nhan, kiểm tra gương và ngoái nhìn qua vai trước khi chuyển làn"
    },
    87: {
      question: "Bạn nên tăng khoảng cách giữa xe của bạn và xe phía trước khi bạn:",
      choices: [
        "Đang chạy sau một xe du lịch nhỏ",
        "Đang bị một tài xế khác bám sát đuôi xe",
        "Đang chạy chậm hơn giới hạn tốc độ quy định"
      ],
      answerText: "Đang bị một tài xế khác bám sát đuôi xe"
    },
    88: {
      question: "Bạn đang lái 55 mph ở làn ngoài cùng bên trái (làn nhanh) của xa lộ có biển giới hạn 65 mph. Bạn có thể bị phạt vì lái quá chậm:",
      choices: [
        "Nếu điều kiện đường sá hoặc thời tiết đòi hỏi phải chạy chậm hơn",
        "Nếu bạn cản trở dòng giao thông bình thường và hợp lý",
        "Không bao giờ, vì chạy chậm hơn xe khác luôn an toàn hơn"
      ],
      answerText: "Nếu bạn cản trở dòng giao thông bình thường và hợp lý"
    },
    89: {
      question: "Bạn đang dừng và muốn rẽ trái, nhưng xe ngược chiều đang tiến đến rất gần. Bạn nên:",
      choices: [
        "Bật đèn xi-nhan và rẽ ngay lập tức",
        "Nhường quyền ưu tiên cho các xe đi ngược chiều",
        "Giành quyền ưu tiên bằng cách chạy cắt ngang trước dòng xe ngược chiều"
      ],
      answerText: "Nhường quyền ưu tiên cho các xe đi ngược chiều"
    },
    90: {
      question: "Điều nào sau đây là đúng về điểm mù:",
      choices: [
        "Bạn chỉ cần nhìn qua vai phải cho cả chuyển làn phải và chuyển làn trái",
        "Nhìn qua vai phải khi chuyển làn sang phải và nhìn qua vai trái khi chuyển làn sang trái",
        "Xe có hai gương chiếu hậu bên ngoài thì không có điểm mù"
      ],
      answerText: "Nhìn qua vai phải khi chuyển làn sang phải và nhìn qua vai trái khi chuyển làn sang trái"
    },
    91: {
      question: "Bạn phải nộp báo cáo bằng văn bản (SR 1) cho DMV khi:",
      choices: [
        "Xe của bạn không đạt kiểm tra khí thải",
        "Xe của bạn liên quan đến một vụ va chạm và có người bị thương",
        "Bạn thay đổi công ty bảo hiểm"
      ],
      answerText: "Xe của bạn liên quan đến một vụ va chạm và có người bị thương"
    },
    92: {
      question: "Khi đến gần lối đi dành cho người đi bộ nơi có người đi bộ khiếm thị đang chờ băng qua, bạn phải dừng:",
      choices: [
        "Cách lối đi dành cho người đi bộ hơn năm feet để tiếng động cơ của bạn không làm phiền người đó",
        "Tại lối đi dành cho người đi bộ và chờ người đó băng qua đường",
        "Tại lối đi dành cho người đi bộ, sau đó nói cho người đó biết khi nào an toàn để băng qua"
      ],
      answerText: "Tại lối đi dành cho người đi bộ và chờ người đó băng qua đường"
    },
    93: {
      question: "Bạn đang lái xe trên đường hai chiều có làn rẽ trái ở giữa. Làn ở giữa này được dùng để:",
      choices: [
        "Bắt đầu hoặc kết thúc cú rẽ trái, hoặc bắt đầu quay đầu xe ở nơi được phép",
        "Làm làn đường chạy xe thông thường vào giờ cao điểm",
        "Vượt các xe chạy chậm hơn"
      ],
      answerText: "Bắt đầu hoặc kết thúc cú rẽ trái, hoặc bắt đầu quay đầu xe ở nơi được phép"
    },
    94: {
      question: "Bạn có thể đậu xe hợp pháp:",
      choices: [
        "Trong lối đi dành cho người đi bộ không kẻ vạch",
        "Bên lề đường hướng mặt ngược chiều giao thông",
        "Trên lề đường xa lộ trong trường hợp khẩn cấp"
      ],
      answerText: "Trên lề đường xa lộ trong trường hợp khẩn cấp"
    },
    95: {
      question: "Trừ khi có biển báo khác, giới hạn tốc độ trong khu dân cư là:",
      choices: [
        "35 mph",
        "30 mph",
        "25 mph"
      ],
      answerText: "25 mph"
    },
    96: {
      question: "Điều nào sau đây là đúng về xe mô tô:",
      choices: [
        "Xe mô tô nhỏ và dễ dàng được các tài xế khác nhìn thấy",
        "Xe mô tô không thể chia sẻ cùng làn đường với bạn",
        "Giữ khoảng cách theo sau xa hơn đối với xe mô tô"
      ],
      answerText: "Giữ khoảng cách theo sau xa hơn đối với xe mô tô"
    },
    97: {
      question: "Điều nào sau đây là đúng về xe tải lớn:",
      choices: [
        "Chúng cần quãng đường dài hơn để dừng lại so với xe du lịch",
        "Tất cả đều có phanh hơi giúp chúng dừng lại nhanh chóng",
        "Chúng dễ điều khiển hơn xe du lịch"
      ],
      answerText: "Chúng cần quãng đường dài hơn để dừng lại so với xe du lịch"
    },
    98: {
      question: "Hai cặp vạch vàng đôi liền nét cách nhau từ hai feet trở lên:",
      choices: [
        "Chỉ được vượt qua để rẽ trái hoặc quay đầu xe",
        "Phải được xem như một bức tường chắn và không được vượt qua",
        "Có thể dùng để bắt đầu hoặc kết thúc cú rẽ trái"
      ],
      answerText: "Phải được xem như một bức tường chắn và không được vượt qua"
    },
    99: {
      question: "Khi có đèn giao thông màu vàng nhấp nháy tại giao lộ, bạn nên:",
      choices: [
        "Giữ nguyên tốc độ nhưng quan sát các xe khác",
        "Dừng lại trước khi vào giao lộ",
        "Giảm tốc độ và băng qua giao lộ cẩn thận"
      ],
      answerText: "Giảm tốc độ và băng qua giao lộ cẩn thận"
    },
    100: {
      question: "Một người có thể ngồi hợp pháp ở thùng sau xe bán tải khi:",
      choices: [
        "Thành thùng xe bán tải cao ít nhất 24 inch",
        "Thùng sau xe bán tải có nắp che thùng (camper shell)",
        "Ngồi trên ghế được gắn chắc chắn và thắt dây an toàn đạt chuẩn"
      ],
      answerText: "Ngồi trên ghế được gắn chắc chắn và thắt dây an toàn đạt chuẩn"
    },
    101: {
      question: "Để lùi xe an toàn, bạn nên làm tất cả những điều sau đây NGOẠI TRỪ:",
      choices: [
        "Ngoái nhìn qua vai phải khi lùi xe",
        "Kiểm tra phía sau xe trước khi lên xe",
        "Bấm còi trước khi lùi xe"
      ],
      answerText: "Bấm còi trước khi lùi xe"
    },
    102: {
      question: "Tại đèn đỏ, bạn đang chờ rẽ phải. Một người đi bộ bên phải bạn đang chờ băng qua con đường bạn muốn rẽ vào. Ai có quyền ưu tiên khi đèn chuyển sang xanh:",
      choices: [
        "Người đi bộ có quyền ưu tiên",
        "Bạn có quyền ưu tiên chỉ khi lối đi dành cho người đi bộ không có vạch kẻ",
        "Bạn có quyền ưu tiên vì đèn của bạn màu xanh"
      ],
      answerText: "Người đi bộ có quyền ưu tiên"
    },
    103: {
      question: "Khi đang lái xe, bạn thấy biển báo STOP hình bát giác màu đỏ. Bạn phải:",
      choices: [
        "Giảm tốc độ và đi tiếp cẩn thận",
        "Dừng hẳn tại vạch giới hạn, nhường đường cho các xe và người đi bộ đến trước, sau đó đi tiếp khi an toàn",
        "Chỉ dừng lại nếu có xe khác đang tiến vào giao lộ"
      ],
      answerText: "Dừng hẳn tại vạch giới hạn, nhường đường cho các xe và người đi bộ đến trước, sau đó đi tiếp khi an toàn"
    },
    104: {
      question: "Biển báo YIELD hình tam giác màu đỏ và trắng có nghĩa là:",
      choices: [
        "Luôn dừng hẳn lại trước",
        "Giảm tốc độ và nhường quyền ưu tiên cho các xe và người đi bộ đến trước",
        "Bạn có quyền ưu tiên hơn tất cả các xe khác"
      ],
      answerText: "Giảm tốc độ và nhường quyền ưu tiên cho các xe và người đi bộ đến trước"
    },
    105: {
      question: "Biển báo hình thoi màu cam trong khu vực công trường có nghĩa là:",
      choices: [
        "Bạn có thể tiếp tục lái xe ở tốc độ bình thường",
        "Đặc biệt thận trọng; mức phạt tăng lên trong khu vực công trường",
        "Luôn dừng hẳn khi bạn nhìn thấy biển báo này"
      ],
      answerText: "Đặc biệt thận trọng; mức phạt tăng lên trong khu vực công trường"
    },
    106: {
      question: "Biển báo màu trắng SPEED LIMIT 65 có nghĩa là:",
      choices: [
        "Bạn có thể lái nhanh hơn một chút trong điều kiện thời tiết tốt",
        "Tốc độ tối đa hợp pháp trong điều kiện lý tưởng là 65 mph",
        "Tốc độ tối thiểu là 65 mph"
      ],
      answerText: "Tốc độ tối đa hợp pháp trong điều kiện lý tưởng là 65 mph"
    },
    107: {
      question: "Biển báo hình tròn màu vàng có chữ X màu đen và hai chữ R (RR) báo hiệu:",
      choices: [
        "Đường ray xe lửa cắt ngang phía trước",
        "Giao lộ phía trước",
        "Cấm đi vào"
      ],
      answerText: "Đường ray xe lửa cắt ngang phía trước"
    },
    108: {
      question: "Biển báo màu trắng có vòng tròn đỏ và thanh ngang màu trắng (DO NOT ENTER) có nghĩa là:",
      choices: [
        "Cấm đi vào — bạn sắp đi vào con đường có xe chạy ngược chiều",
        "Giảm tốc độ — có xe đang rẽ ra",
        "Chú ý — đường hẹp lại phía trước"
      ],
      answerText: "Cấm đi vào — bạn sắp đi vào con đường có xe chạy ngược chiều"
    },
    109: {
      question: "Biển báo WRONG WAY có nghĩa là:",
      choices: [
        "Bạn đang lái ngược chiều giao thông; quay đầu lại hoặc thoát ra ngay khi an toàn",
        "Con đường phía trước dẫn sai hướng",
        "Cấm quay đầu xe"
      ],
      answerText: "Bạn đang lái ngược chiều giao thông; quay đầu lại hoặc thoát ra ngay khi an toàn"
    },
    110: {
      question: "Biển báo hình thoi màu vàng là:",
      choices: [
        "Biển báo quy định bắt buộc luôn phải tuân theo",
        "Biển báo cảnh báo thông báo về tình trạng đường sá hoặc nguy hiểm phía trước",
        "Biển báo dịch vụ chỉ trạm xăng hoặc nơi lưu trú"
      ],
      answerText: "Biển báo cảnh báo thông báo về tình trạng đường sá hoặc nguy hiểm phía trước"
    },
    111: {
      question: "Biển báo màu xanh lá trên xa lộ chỉ dẫn:",
      choices: [
        "Lối thoát hiểm",
        "Lối vào xa lộ, lối ra hoặc chỉ dẫn phương hướng",
        "Bạn phải dừng lại để trả phí cầu đường"
      ],
      answerText: "Lối vào xa lộ, lối ra hoặc chỉ dẫn phương hướng"
    },
    112: {
      question: "Biển báo NO PARKING có nghĩa là:",
      choices: [
        "Bạn có thể đậu tạm thời tối đa 5 phút",
        "Cấm đậu xe tại khu vực này trong mọi trường hợp",
        "Chỉ xe khẩn cấp mới được đậu ở đây"
      ],
      answerText: "Cấm đậu xe tại khu vực này trong mọi trường hợp"
    },
    113: {
      question: "Biển báo hình chữ nhật màu xanh dương trên xa lộ chỉ dẫn:",
      choices: [
        "Quy định giới hạn tốc độ",
        "Các dịch vụ dành cho người đi đường như trạm xăng, ăn uống hoặc nơi lưu trú",
        "Cảnh báo nguy hiểm"
      ],
      answerText: "Các dịch vụ dành cho người đi đường như trạm xăng, ăn uống hoặc nơi lưu trú"
    },
    114: {
      question: "Biển báo màu nâu trên đường cao tốc chỉ dẫn:",
      choices: [
        "Khu công nghiệp",
        "Khu giải trí công cộng, công viên hoặc điểm tham quan văn hóa, lịch sử",
        "Khu vực ngập lụt"
      ],
      answerText: "Khu giải trí công cộng, công viên hoặc điểm tham quan văn hóa, lịch sử"
    },
    115: {
      question: "Vạch kẻ màu trắng trên mặt đường phân chia:",
      choices: [
        "Giao thông di chuyển ngược chiều nhau",
        "Các làn giao thông di chuyển cùng chiều",
        "Chỉ các làn đường dành cho xe đạp"
      ],
      answerText: "Các làn giao thông di chuyển cùng chiều"
    },
    116: {
      question: "Vạch trắng đứt nét trên mặt đường có nghĩa là:",
      choices: [
        "Cấm vượt",
        "Bạn có thể chuyển làn hoặc vượt khi an toàn",
        "Mép đường"
      ],
      answerText: "Bạn có thể chuyển làn hoặc vượt khi an toàn"
    },
    117: {
      question: "Biển báo SCHOOL ZONE (Khu vực trường học) có nghĩa là:",
      choices: [
        "Bạn có thể lái ở tốc độ giới hạn thông thường mọi lúc",
        "Giảm tốc độ và quan sát cẩn thận; giới hạn tốc độ trong khu vực trường học là 25 mph",
        "Bạn luôn có thể đậu xe trước trường học"
      ],
      answerText: "Giảm tốc độ và quan sát cẩn thận; giới hạn tốc độ trong khu vực trường học là 25 mph"
    },
    118: {
      question: "Biển báo cảnh báo màu vàng có hình hai người đang đi bộ (PED XING) có nghĩa là:",
      choices: [
        "Lối qua đường dành cho người đi bộ phía trước",
        "Cấm người đi bộ băng qua đường",
        "Đường chỉ dành cho người đi bộ"
      ],
      answerText: "Lối qua đường dành cho người đi bộ phía trước"
    },
    119: {
      question: "Biển báo ONE WAY có mũi tên có nghĩa là:",
      choices: [
        "Bạn có thể lái theo cả hai chiều",
        "Giao thông trên đường này chỉ di chuyển theo hướng mũi tên",
        "Bạn chỉ được rẽ theo hướng mũi tên"
      ],
      answerText: "Giao thông trên đường này chỉ di chuyển theo hướng mũi tên"
    },
    120: {
      question: "Lề đường sơn màu vàng có nghĩa là:",
      choices: [
        "Cấm đậu xe trong mọi trường hợp",
        "Chỉ dừng tạm thời để đón trả hành khách hoặc bốc dỡ hàng hóa",
        "Được phép đậu xe tối đa 30 phút"
      ],
      answerText: "Chỉ dừng tạm thời để đón trả hành khách hoặc bốc dỡ hàng hóa"
    },
    121: {
      question: "Tài xế từ 18 tuổi trở lên có thể sử dụng điện thoại di động hợp pháp khi đang lái xe ở California bằng cách nào?",
      choices: [
        "Sử dụng bình thường, miễn là cuộc gọi ngắn",
        "Chỉ sử dụng ở chế độ rảnh tay, chẳng hạn như dùng Bluetooth",
        "Nghiêm cấm sử dụng điện thoại di động trong mọi trường hợp"
      ],
      answerText: "Chỉ sử dụng ở chế độ rảnh tay, chẳng hạn như dùng Bluetooth"
    },
    122: {
      question: "Tài xế dưới 18 tuổi có được sử dụng điện thoại di động khi đang lái xe không?",
      choices: [
        "Có, nếu sử dụng thiết bị rảnh tay",
        "Có, chỉ trong các tình huống khẩn cấp",
        "Không, bị nghiêm cấm ngay cả khi dùng thiết bị rảnh tay"
      ],
      answerText: "Không, bị nghiêm cấm ngay cả khi dùng thiết bị rảnh tay"
    },
    123: {
      question: "Tại California, tài xế dưới 21 tuổi lái xe với nồng độ cồn trong máu (BAC) ở mức nào là bất hợp pháp:",
      choices: [
        "0.01% trở lên",
        "0.05% trở lên",
        "0.08% trở lên"
      ],
      answerText: "0.01% trở lên"
    },
    124: {
      question: "Tại California, tài xế xe thương mại lái xe với nồng độ cồn trong máu (BAC) ở mức nào là bất hợp pháp:",
      choices: [
        "0.04% trở lên",
        "0.06% trở lên",
        "0.08% trở lên"
      ],
      answerText: "0.04% trở lên"
    },
    125: {
      question: "Trẻ em dưới 2 tuổi hoặc nặng dưới 40 pound phải ngồi trong:",
      choices: [
        "Ghế an toàn trẻ em quay mặt về phía trước ở hàng ghế sau",
        "Ghế an toàn trẻ em quay mặt về phía sau ở hàng ghế sau",
        "Hàng ghế sau thông thường có thắt dây an toàn"
      ],
      answerText: "Ghế an toàn trẻ em quay mặt về phía sau ở hàng ghế sau"
    },
    126: {
      question: "Trẻ em phải được ngồi trong ghế an toàn trẻ em hoặc ghế nâng (booster seat) cho đến khi:",
      choices: [
        "Đủ 6 tuổi",
        "Đủ 8 tuổi hoặc cao 4 feet 9 inch",
        "Đủ 12 tuổi"
      ],
      answerText: "Đủ 8 tuổi hoặc cao 4 feet 9 inch"
    },
    127: {
      question: "Trong 12 tháng đầu tiên, tài xế dưới 18 tuổi có bằng lái tạm thời không được lái xe vào khung giờ nào (trừ khi có người lớn có bằng lái đi cùng)?",
      choices: [
        "Từ 10:00 tối đến 5:00 sáng",
        "Từ 11:00 tối đến 5:00 sáng",
        "Từ 12:00 đêm đến 6:00 sáng"
      ],
      answerText: "Từ 11:00 tối đến 5:00 sáng"
    },
    128: {
      question: "Trong 12 tháng đầu tiên, tài xế dưới 18 tuổi có bằng lái tạm thời có được chở hành khách dưới 20 tuổi không?",
      choices: [
        "Có, tối đa 1 hành khách",
        "Có, nếu là anh chị em trong gia đình",
        "Không, trừ khi có người lớn từ 25 tuổi trở lên có bằng lái đi cùng"
      ],
      answerText: "Không, trừ khi có người lớn từ 25 tuổi trở lên có bằng lái đi cùng"
    },
    129: {
      question: "Bạn phải đậu xe cách trụ nước cứu hỏa ít nhất bao nhiêu feet?",
      choices: [
        "10 feet",
        "15 feet",
        "20 feet"
      ],
      answerText: "15 feet"
    },
    130: {
      question: "Bạn phải đậu xe cách lối đi dành cho người đi bộ tại giao lộ ít nhất bao nhiêu feet?",
      choices: [
        "15 feet",
        "20 feet",
        "25 feet"
      ],
      answerText: "20 feet"
    },
    131: {
      question: "Tại California, làn HOV (Xe Chở Nhiều Người) hoặc làn đi chung xe (carpool) thường yêu cầu mỗi xe phải có ít nhất bao nhiêu người trên xe (tính cả tài xế)?",
      choices: [
        "1 người",
        "2 người",
        "3 người"
      ],
      answerText: "2 người"
    },
    132: {
      question: "Nếu lốp xe bị nổ khi bạn đang lái ở tốc độ cao, bạn nên:",
      choices: [
        "Đạp phanh ngay lập tức và tấp nhanh vào lề đường",
        "Giữ chặt vô lăng, giảm tốc độ từ từ và tấp vào lề đường chậm rãi",
        "Đánh lái gấp theo hướng ngược lại để giữ thăng bằng"
      ],
      answerText: "Giữ chặt vô lăng, giảm tốc độ từ từ và tấp vào lề đường chậm rãi"
    },
    133: {
      question: "Nếu phanh xe của bạn đột ngột mất tác dụng, bạn nên:",
      choices: [
        "Kéo phanh tay ngay lập tức hết lực",
        "Tắt động cơ để làm chậm xe",
        "Nhấp phanh liên tục, về số thấp hơn và sử dụng lề đường nếu cần"
      ],
      answerText: "Nhấp phanh liên tục, về số thấp hơn và sử dụng lề đường nếu cần"
    },
    134: {
      question: "\"Luật Tốc Độ Cơ Bản\" (Basic Speed Law) của California có nghĩa là gì?",
      choices: [
        "Bạn luôn phải lái đúng giới hạn tốc độ ghi trên biển báo",
        "Bạn phải lái ở tốc độ an toàn cho điều kiện đường sá và thời tiết hiện tại, ngay cả khi thấp hơn giới hạn tốc độ quy định",
        "Bạn có thể chạy quá giới hạn tốc độ 10 mph trong những trường hợp đặc biệt"
      ],
      answerText: "Bạn phải lái ở tốc độ an toàn cho điều kiện đường sá và thời tiết hiện tại, ngay cả khi thấp hơn giới hạn tốc độ quy định"
    },
    135: {
      question: "Sổ Tay Lái Xe California khuyến nghị phương pháp nào để kiểm tra khoảng cách theo sau an toàn?",
      choices: [
        "Luôn giữ khoảng cách bằng 1 đến 2 thân xe",
        "Sử dụng quy tắc 3 giây — chờ xe phía trước đi qua một vật cố định, rồi đếm 3 giây",
        "Duy trì khoảng cách ít nhất 100 feet"
      ],
      answerText: "Sử dụng quy tắc 3 giây — chờ xe phía trước đi qua một vật cố định, rồi đếm 3 giây"
    },
    136: {
      question: "Nếu một tài xế khác lái xe hung hăng và bám theo bạn một cách đe dọa (nổi nóng khi lái xe / road rage), bạn nên:",
      choices: [
        "Dừng lại và đối chất với tài xế đó để giải quyết vấn đề",
        "Tăng tốc để thoát khỏi họ càng nhanh càng tốt",
        "Không đôi co; lái xe đến đồn cảnh sát hoặc khu vực công cộng đông người"
      ],
      answerText: "Không đôi co; lái xe đến đồn cảnh sát hoặc khu vực công cộng đông người"
    },
    137: {
      question: "Tại California, khi nào bạn bắt buộc phải bật đèn pha?",
      choices: [
        "Chỉ giữa lúc mặt trời lặn và mặt trời mọc",
        "Khi tầm nhìn dưới 1,000 feet, hoặc giữa lúc mặt trời lặn và mặt trời mọc",
        "Khi tầm nhìn dưới 500 feet, hoặc giữa lúc mặt trời lặn và mặt trời mọc"
      ],
      answerText: "Khi tầm nhìn dưới 1,000 feet, hoặc giữa lúc mặt trời lặn và mặt trời mọc"
    },
    138: {
      question: "Tại California, loại bảo hiểm tối thiểu mà mọi tài xế bắt buộc phải có theo pháp luật là gì?",
      choices: [
        "Bảo hiểm toàn diện (Comprehensive insurance)",
        "Bảo hiểm trách nhiệm (Liability insurance)",
        "Bảo hiểm va chạm (Collision insurance)"
      ],
      answerText: "Bảo hiểm trách nhiệm (Liability insurance)"
    },
    139: {
      question: "Nếu xe của bạn bắt đầu bị trượt bánh, bạn nên:",
      choices: [
        "Đạp phanh gấp ngay lập tức để dừng xe",
        "Đánh lái ngược chiều với hướng xe bị trượt",
        "Nhả nhẹ chân ga và đánh lái theo hướng bạn muốn xe đi"
      ],
      answerText: "Nhả nhẹ chân ga và đánh lái theo hướng bạn muốn xe đi"
    },
    140: {
      question: "Giới hạn tốc độ tối đa trong hẻm (alley) tại California là bao nhiêu?",
      choices: [
        "10 mph",
        "15 mph",
        "25 mph"
      ],
      answerText: "15 mph"
    },
    141: {
      question: "Giới hạn tốc độ tại giao lộ khuất tầm nhìn nơi bạn không thể nhìn thấy xe cắt ngang là bao nhiêu?",
      choices: [
        "25 mph",
        "15 mph",
        "20 mph"
      ],
      answerText: "15 mph"
    },
    142: {
      question: "Khi ở trong phạm vi 100 feet tính từ đường ray xe lửa nơi bạn không thể nhìn rõ 400 feet về cả hai hướng, giới hạn tốc độ là bao nhiêu?",
      choices: [
        "25 mph",
        "20 mph",
        "15 mph"
      ],
      answerText: "15 mph"
    },
    143: {
      question: "Giới hạn tốc độ tối đa trên xa lộ California khi không có biển báo giới hạn tốc độ là bao nhiêu?",
      choices: [
        "55 mph",
        "65 mph",
        "70 mph"
      ],
      answerText: "65 mph"
    },
    144: {
      question: "Giới hạn tốc độ tối đa hợp pháp khi lái xe gần trường học lúc có trẻ em là bao nhiêu?",
      choices: [
        "15 mph",
        "35 mph",
        "25 mph"
      ],
      answerText: "25 mph"
    },
    145: {
      question: "Khi nào mặt đường có khả năng trơn trượt nhất?",
      choices: [
        "Trong lúc mưa lớn liên tục",
        "Trong cơn mưa đầu tiên sau một đợt khô hạn kéo dài",
        "Sau khi trời đã mưa được một lúc"
      ],
      answerText: "Trong cơn mưa đầu tiên sau một đợt khô hạn kéo dài"
    },
    146: {
      question: "Bạn phải bật đèn xi-nhan ít nhất bao nhiêu feet trước khi rẽ?",
      choices: [
        "50 feet",
        "100 feet",
        "200 feet"
      ],
      answerText: "100 feet"
    },
    147: {
      question: "Khi đến gần một khúc cua gấp, bạn nên giảm tốc độ khi nào?",
      choices: [
        "Trước khi vào khúc cua",
        "Trong lúc đang chạy qua khúc cua",
        "Sau khi đã đi được nửa khúc cua"
      ],
      answerText: "Trước khi vào khúc cua"
    },
    148: {
      question: "Khi vượt người đi xe đạp trên đường, luật California yêu cầu bạn phải giữ khoảng cách ngang ít nhất là bao nhiêu?",
      choices: [
        "2 feet",
        "3 feet",
        "4 feet"
      ],
      answerText: "3 feet"
    },
    149: {
      question: "Bạn chỉ được đi vào làn đường dành cho xe đạp để chuẩn bị rẽ phải khi bạn ở:",
      choices: [
        "Trong phạm vi 100 feet trước chỗ rẽ",
        "Trong phạm vi 200 feet trước chỗ rẽ",
        "Trong phạm vi 300 feet trước chỗ rẽ"
      ],
      answerText: "Trong phạm vi 200 feet trước chỗ rẽ"
    },
    150: {
      question: "Trước khi vượt một xe bên trái trên đường hai làn, bạn phải có tầm nhìn thông thoáng phía trước ít nhất là:",
      choices: [
        "100 feet",
        "400 feet",
        "1/3 dặm (khoảng 1,760 feet)"
      ],
      answerText: "1/3 dặm (khoảng 1,760 feet)"
    },
    151: {
      question: "Tại ngã ba chữ T không có biển báo hoặc đèn giao thông, ai có quyền ưu tiên?",
      choices: [
        "Xe chạy trên đường đi thẳng xuyên qua",
        "Xe chạy trên con đường kết thúc tại ngã ba chữ T",
        "Xe nào đến trước"
      ],
      answerText: "Xe chạy trên đường đi thẳng xuyên qua"
    },
    152: {
      question: "Khi hai xe đến một giao lộ không có biển báo hay đèn tín hiệu cùng một lúc, bạn phải nhường quyền ưu tiên cho:",
      choices: [
        "Xe ở bên trái bạn",
        "Xe ở bên phải bạn",
        "Xe lớn hơn"
      ],
      answerText: "Xe ở bên phải bạn"
    },
    153: {
      question: "Khi thực hiện cú rẽ trái không được bảo vệ ở đèn xanh tròn (không phải mũi tên xanh), bạn phải:",
      choices: [
        "Chờ mũi tên màu xanh lá rồi mới rẽ",
        "Tiến vào giao lộ và nhường đường cho xe đi ngược chiều",
        "Rẽ ngay lập tức vì bạn đang có đèn xanh"
      ],
      answerText: "Tiến vào giao lộ và nhường đường cho xe đi ngược chiều"
    },
    154: {
      question: "Khi đi từ lối vào nhà riêng hoặc bãi đậu xe ra đường công cộng, bạn phải:",
      choices: [
        "Chạy ra càng nhanh càng tốt để không cản trở giao thông",
        "Nhường quyền ưu tiên cho các xe trên đường và người đi bộ",
        "Bấm còi để cảnh báo các tài xế khác"
      ],
      answerText: "Nhường quyền ưu tiên cho các xe trên đường và người đi bộ"
    },
    155: {
      question: "Khi đi vào vòng xoay (bùng binh), bạn phải nhường quyền ưu tiên cho:",
      choices: [
        "Các xe đi vào vòng xoay cùng lúc",
        "Xe cộ đang lưu thông sẵn bên trong vòng xoay",
        "Các xe đang đi ra khỏi vòng xoay"
      ],
      answerText: "Xe cộ đang lưu thông sẵn bên trong vòng xoay"
    },
    156: {
      question: "Khi nào bạn được phép vượt hợp pháp một xe ở bên phải?",
      choices: [
        "Khi xe phía trước đang hoặc sắp rẽ trái",
        "Khi xe phía trước đang hoặc sắp rẽ phải",
        "Chỉ trên những con đường có từ ba làn trở lên"
      ],
      answerText: "Khi xe phía trước đang hoặc sắp rẽ trái"
    },
    157: {
      question: "Bạn có được lái xe ra khỏi phần đường trải nhựa để vượt xe khác không?",
      choices: [
        "Có, nếu xe phía trước đang rẽ trái và lề đường đủ rộng",
        "Có, nếu có thể thực hiện an toàn",
        "Không, trong bất kỳ trường hợp nào"
      ],
      answerText: "Không, trong bất kỳ trường hợp nào"
    },
    158: {
      question: "Nếu nhân viên cảnh sát giao thông ra hiệu cho bạn chạy qua đèn đỏ, bạn nên làm gì?",
      choices: [
        "Chờ đèn chuyển sang xanh rồi mới đi",
        "Đi tiếp thận trọng trong khi quan sát xe cắt ngang",
        "Tuân theo hiệu lệnh của nhân viên cảnh sát"
      ],
      answerText: "Tuân theo hiệu lệnh của nhân viên cảnh sát"
    },
    159: {
      question: "Bạn đang đến gần một đèn giao thông đã bật xanh từ lâu (stale green light). Bạn nên:",
      choices: [
        "Tăng tốc để vượt qua trước khi đèn chuyển màu",
        "Chuẩn bị sẵn sàng để giảm tốc độ hoặc dừng lại",
        "Giữ nguyên tốc độ vì đèn vẫn đang xanh"
      ],
      answerText: "Chuẩn bị sẵn sàng để giảm tốc độ hoặc dừng lại"
    },
    160: {
      question: "Mũi tên màu vàng nhấp nháy trên đèn giao thông dành cho làn rẽ có nghĩa là:",
      choices: [
        "Bạn có thể rẽ ngay lập tức mà không cần nhường đường",
        "Không được rẽ; chờ đèn tín hiệu màu xanh",
        "Bạn có thể rẽ sau khi nhường đường cho xe ngược chiều và người đi bộ"
      ],
      answerText: "Bạn có thể rẽ sau khi nhường đường cho xe ngược chiều và người đi bộ"
    },
    161: {
      question: "Lề đường sơn màu xanh lá có nghĩa là:",
      choices: [
        "Cấm đậu xe trong mọi trường hợp",
        "Được phép đậu xe trong thời gian giới hạn (thường ghi trên biển báo hoặc sơn trên lề đường)",
        "Chỗ đậu xe dành riêng cho người khuyết tật có thẻ đặc biệt"
      ],
      answerText: "Được phép đậu xe trong thời gian giới hạn (thường ghi trên biển báo hoặc sơn trên lề đường)"
    },
    162: {
      question: "Bạn có thể cất giữ hợp pháp chai rượu chưa mở nắp ở đâu trong xe?",
      choices: [
        "Bất cứ đâu bên trong xe",
        "Trong ngăn đựng đồ có khóa",
        "Trong cốp xe, hoặc phía sau hàng ghế dựng thẳng cuối cùng nơi không có hành khách ngồi"
      ],
      answerText: "Trong cốp xe, hoặc phía sau hàng ghế dựng thẳng cuối cùng nơi không có hành khách ngồi"
    },
    163: {
      question: "Lượng cồn trong 1.5 ounce rượu mạnh 80-proof (một ly nhỏ) tương đương với bao nhiêu ounce bia?",
      choices: [
        "24 ounce",
        "36 ounce",
        "12 ounce"
      ],
      answerText: "12 ounce"
    },
    164: {
      question: "Theo luật \"Nhường Làn\" (Move Over) của California, khi thấy xe khẩn cấp hoặc xe kéo đang dừng bên lề đường với đèn nhấp nháy, bạn phải:",
      choices: [
        "Chuyển sang làn bên cạnh và giảm tốc độ",
        "Dừng hẳn cho đến khi đèn tắt",
        "Chỉ áp dụng quy tắc này trên xa lộ"
      ],
      answerText: "Chuyển sang làn bên cạnh và giảm tốc độ"
    },
    165: {
      question: "Bạn không được chạy bám theo trong phạm vi bao nhiêu feet phía sau xe khẩn cấp đang bật đèn nhấp nháy và còi hú?",
      choices: [
        "200 feet",
        "300 feet",
        "500 feet"
      ],
      answerText: "300 feet"
    },
    166: {
      question: "Nếu một hành khách dưới 16 tuổi trong xe bạn không thắt dây an toàn, ai sẽ nhận giấy phạt?",
      choices: [
        "Hành khách đó",
        "Tài xế",
        "Cha mẹ hoặc người giám hộ của hành khách đó"
      ],
      answerText: "Tài xế"
    },
    167: {
      question: "Luật California quy định thế nào về việc xe mô tô \"len lỏi giữa các làn xe\" (lane splitting)?",
      choices: [
        "Bất hợp pháp trong mọi trường hợp",
        "Chỉ hợp pháp khi toàn bộ xe cộ đã dừng hẳn",
        "Hợp pháp (xe mô tô có thể chạy giữa các làn xe)"
      ],
      answerText: "Hợp pháp (xe mô tô có thể chạy giữa các làn xe)"
    },
    168: {
      question: "Khi chạy theo sau một xe mô tô, bạn nên giữ khoảng cách theo sau ít nhất bao nhiêu giây?",
      choices: [
        "2 giây",
        "3 giây",
        "4 giây"
      ],
      answerText: "4 giây"
    },
    169: {
      question: "Bạn nên xử lý thế nào đối với hai cặp vạch vàng đôi liền nét cách nhau từ 2 feet trở lên?",
      choices: [
        "Chỉ được vượt qua để rẽ vào lối vào nhà dân hoặc cơ sở kinh doanh",
        "Xem chúng như một bức tường chắn; không được vượt qua vì bất kỳ lý do gì",
        "Có thể vượt qua khi đường vắng và tầm nhìn tốt"
      ],
      answerText: "Xem chúng như một bức tường chắn; không được vượt qua vì bất kỳ lý do gì"
    },
    170: {
      question: "Một xe buýt trường học dừng phía trước đang bật đèn cảnh báo màu vàng nhấp nháy (chưa chuyển sang đỏ). Bạn nên làm gì?",
      choices: [
        "Dừng lại ngay lập tức",
        "Giảm tốc độ và chuẩn bị dừng lại",
        "Vượt cẩn thận ở bên trái"
      ],
      answerText: "Giảm tốc độ và chuẩn bị dừng lại"
    },
    171: {
      question: "Tại một giao lộ có vỉa hè nhưng không sơn vạch qua đường (lối đi dành cho người đi bộ không kẻ vạch), tài xế phải làm gì?",
      choices: [
        "Không cần dừng vì không có vạch sơn; người đi bộ phải chờ",
        "Nhường quyền ưu tiên cho người đi bộ giống như tại lối đi có kẻ vạch",
        "Giảm tốc độ một chút và tiếp tục chạy qua"
      ],
      answerText: "Nhường quyền ưu tiên cho người đi bộ giống như tại lối đi có kẻ vạch"
    },
    172: {
      question: "Bạn đang rẽ phải khi đèn xanh và có một người đi bộ đang băng qua con đường bạn sắp rẽ vào. Bạn nên làm gì?",
      choices: [
        "Hoàn tất cú rẽ vì bạn đang có đèn xanh",
        "Bấm còi cảnh báo người đi bộ và rẽ cẩn thận",
        "Dừng lại và nhường quyền ưu tiên cho người đi bộ"
      ],
      answerText: "Dừng lại và nhường quyền ưu tiên cho người đi bộ"
    },
    173: {
      question: "Bạn đang rẽ trái khi đèn xanh và có một người đi bộ đang băng qua con đường bạn sắp rẽ vào. Bạn phải:",
      choices: [
        "Rẽ ngay lập tức vì bạn có đèn xanh và xe cộ được ưu tiên",
        "Dừng lại và nhường quyền ưu tiên cho người đi bộ",
        "Bấm còi cảnh báo người đi bộ và rẽ cẩn thận"
      ],
      answerText: "Dừng lại và nhường quyền ưu tiên cho người đi bộ"
    },
    174: {
      question: "Một người đi bộ đang băng qua đường ngoài lối đi quy định (băng ẩu / jaywalking). Bạn nên làm gì?",
      choices: [
        "Tiếp tục lái vì pháp luật cho tài xế quyền ưu tiên",
        "Bấm còi và vượt qua cẩn thận",
        "Luôn thận trọng hết mức và làm mọi cách có thể để tránh va chạm"
      ],
      answerText: "Luôn thận trọng hết mức và làm mọi cách có thể để tránh va chạm"
    },
    175: {
      question: "Bạn đang lùi ra khỏi chỗ đậu trong bãi đậu xe và thấy một người đi bộ đang đi phía sau xe bạn. Bạn phải:",
      choices: [
        "Bấm còi và tiếp tục lùi chậm",
        "Dừng lại và để người đi bộ đi qua trước",
        "Lùi chậm vì người đi bộ lẽ ra đã nhìn thấy xe bạn"
      ],
      answerText: "Dừng lại và để người đi bộ đi qua trước"
    },
    176: {
      question: "Tài xế phải nhường quyền ưu tiên cho người đi bộ:",
      choices: [
        "Chỉ khi người đi bộ ở trong lối đi có sơn vạch",
        "Chỉ khi đèn tín hiệu dành cho người đi bộ màu xanh",
        "Tại cả lối đi dành cho người đi bộ có kẻ vạch và không kẻ vạch"
      ],
      answerText: "Tại cả lối đi dành cho người đi bộ có kẻ vạch và không kẻ vạch"
    },
    177: {
      question: "Xe phía trước bạn dừng lại tại lối đi dành cho người đi bộ để nhường cho người đi bộ băng qua. Bạn nên làm gì?",
      choices: [
        "Vượt chiếc xe đang dừng ở bên phải và tiếp tục đi",
        "Bấm còi để tài xế phía trước biết bạn đang vội",
        "Dừng lại theo; không bao giờ vượt một chiếc xe đã dừng để nhường người đi bộ"
      ],
      answerText: "Dừng lại theo; không bao giờ vượt một chiếc xe đã dừng để nhường người đi bộ"
    },
    178: {
      question: "Đèn giao thông của bạn chuyển sang xanh, nhưng một người đi bộ vẫn đang băng qua trong làn đường của bạn. Bạn phải làm gì?",
      choices: [
        "Đi tiếp vì bạn có đèn xanh",
        "Bấm còi nhẹ để thúc giục người đi bộ đi nhanh hơn",
        "Chờ cho đến khi người đi bộ đã ra khỏi làn đường của bạn"
      ],
      answerText: "Chờ cho đến khi người đi bộ đã ra khỏi làn đường của bạn"
    },
    179: {
      question: "Một người đi bộ cao tuổi đang chậm rãi băng qua đường trong lối đi dành cho người đi bộ khi đèn của bạn chuyển sang xanh. Bạn phải:",
      choices: [
        "Đi tiếp vì bạn có đèn xanh",
        "Bấm còi nhẹ để họ biết đèn đã chuyển xanh",
        "Chờ cho đến khi người đi bộ đã băng qua đường an toàn"
      ],
      answerText: "Chờ cho đến khi người đi bộ đã băng qua đường an toàn"
    },
    180: {
      question: "Điều nào sau đây chính xác nhất về quyền ưu tiên của người đi bộ tại California?",
      choices: [
        "Tài xế luôn có quyền ưu tiên khi họ có đèn xanh",
        "Người đi bộ chỉ có quyền ưu tiên tại lối qua đường có đèn tín hiệu",
        "Tài xế luôn phải nhường quyền ưu tiên cho người đi bộ tại cả lối đi có kẻ vạch và không kẻ vạch"
      ],
      answerText: "Tài xế luôn phải nhường quyền ưu tiên cho người đi bộ tại cả lối đi có kẻ vạch và không kẻ vạch"
    },
    181: {
      question: "Phát biểu nào sau đây là đúng về dây an toàn?",
      choices: [
        "Hành khách ngồi ghế sau trên 16 tuổi không cần thắt dây an toàn",
        "Tài xế chịu trách nhiệm bảo đảm tất cả hành khách dưới 16 tuổi đều thắt dây an toàn",
        "Dây an toàn chỉ bắt buộc ở hàng ghế trước"
      ],
      answerText: "Tài xế chịu trách nhiệm bảo đảm tất cả hành khách dưới 16 tuổi đều thắt dây an toàn"
    },
    182: {
      question: "Phát biểu nào sau đây là đúng về việc đi vào xa lộ?",
      choices: [
        "Xe đang chạy sẵn trên xa lộ phải giảm tốc độ và nhường đường cho xe đi vào từ lối vào",
        "Bạn nên điều chỉnh tốc độ khớp với dòng xe trên xa lộ trước khi nhập làn",
        "Bạn có thể dừng ở cuối lối vào để chờ khoảng trống trên xa lộ"
      ],
      answerText: "Bạn nên điều chỉnh tốc độ khớp với dòng xe trên xa lộ trước khi nhập làn"
    },
    183: {
      question: "Phát biểu nào sau đây là đúng về việc sử dụng đèn pha khi trời mưa hoặc sương mù?",
      choices: [
        "Sử dụng đèn pha chiếu xa trong sương mù để nhìn rõ hơn",
        "Không cần bật đèn pha khi trời mưa nhỏ",
        "Bất cứ khi nào phải bật cần gạt nước kính chắn gió, bạn cũng phải bật đèn pha"
      ],
      answerText: "Bất cứ khi nào phải bật cần gạt nước kính chắn gió, bạn cũng phải bật đèn pha"
    },
    184: {
      question: "Phát biểu nào sau đây là đúng về việc chuyển làn an toàn?",
      choices: [
        "Nếu bạn bật đèn xi-nhan, bạn không cần kiểm tra điểm mù",
        "Bạn không cần bật đèn xi-nhan nếu không thấy xe nào gần đó",
        "Luôn bật đèn xi-nhan, kiểm tra gương và kiểm tra điểm mù trước mỗi lần chuyển làn"
      ],
      answerText: "Luôn bật đèn xi-nhan, kiểm tra gương và kiểm tra điểm mù trước mỗi lần chuyển làn"
    },
    185: {
      question: "Phát biểu nào sau đây là đúng về việc lái xe trong trạng thái buồn ngủ?",
      choices: [
        "Mở nhạc lớn hoặc uống cà phê giúp hết buồn ngủ hiệu quả",
        "Lái xe khi buồn ngủ cũng nguy hiểm như lái xe khi say rượu",
        "Lái nhanh hơn giúp cơ thể tỉnh táo hơn"
      ],
      answerText: "Lái xe khi buồn ngủ cũng nguy hiểm như lái xe khi say rượu"
    },
    186: {
      question: "Phát biểu nào sau đây là đúng về tác động của rượu bia đối với việc lái xe?",
      choices: [
        "Ăn trước khi uống giúp ngăn rượu bia ảnh hưởng đến khả năng lái xe của bạn",
        "Uống cà phê hoặc tắm nước lạnh giúp giảm nồng độ cồn trong máu nhanh hơn",
        "Ngay cả một lượng nhỏ rượu bia cũng ảnh hưởng đến khả năng phán đoán và sự tập trung cần thiết để lái xe"
      ],
      answerText: "Ngay cả một lượng nhỏ rượu bia cũng ảnh hưởng đến khả năng phán đoán và sự tập trung cần thiết để lái xe"
    },
    187: {
      question: "Phát biểu nào sau đây là đúng về việc chia sẻ đường với người đi xe đạp?",
      choices: [
        "Người đi xe đạp chỉ được đi trên lề đường và không được dùng làn xe cơ giới",
        "Bạn có thể vượt người đi xe đạp trong cùng làn đường nếu thấy đường đủ rộng",
        "Người đi xe đạp có quyền sử dụng làn xe cơ giới và bạn phải đối xử với họ như các xe khác"
      ],
      answerText: "Người đi xe đạp có quyền sử dụng làn xe cơ giới và bạn phải đối xử với họ như các xe khác"
    },
    188: {
      question: "Phát biểu nào sau đây là đúng về giao lộ dừng bốn hướng (four-way stop)?",
      choices: [
        "Xe đến sau trên đường chính có quyền ưu tiên",
        "Xe đến trước đi trước; nếu hai xe đến cùng lúc, nhường cho xe ở bên phải bạn",
        "Xe đi theo hướng bắc hoặc nam có quyền ưu tiên hơn xe đi hướng đông-tây"
      ],
      answerText: "Xe đến trước đi trước; nếu hai xe đến cùng lúc, nhường cho xe ở bên phải bạn"
    },
    189: {
      question: "Phát biểu nào sau đây là đúng về việc bám sát đuôi xe trước (tailgating)?",
      choices: [
        "Bám sát đuôi xe giúp tiết kiệm nhiên liệu nhờ giảm sức cản gió",
        "Bám sát đuôi xe là một trong những nguyên nhân hàng đầu gây ra va chạm từ phía sau",
        "Nếu bạn lái chậm hơn 25 mph thì không cần giữ nhiều khoảng cách theo sau"
      ],
      answerText: "Bám sát đuôi xe là một trong những nguyên nhân hàng đầu gây ra va chạm từ phía sau"
    },
    190: {
      question: "Phát biểu nào sau đây là đúng về việc lái xe dưới trời mưa?",
      choices: [
        "Giảm tốc độ một chút và giữ nguyên khoảng cách theo sau",
        "Mặt đường ướt giúp lốp bám đường tốt hơn, rút ngắn quãng đường phanh",
        "Giảm tốc độ và tăng khoảng cách theo sau vì đường ướt khiến việc dừng xe khó hơn"
      ],
      answerText: "Giảm tốc độ và tăng khoảng cách theo sau vì đường ướt khiến việc dừng xe khó hơn"
    },
    191: {
      question: "Cách đậu xe song song đúng là:",
      choices: [
        "Chạy thẳng vào chỗ đậu mà không dừng lại",
        "Dừng song song với xe phía trước chỗ trống, sau đó lùi vào chỗ đậu",
        "Dừng song song với xe phía sau chỗ trống, sau đó tiến tới vào chỗ đậu"
      ],
      answerText: "Dừng song song với xe phía trước chỗ trống, sau đó lùi vào chỗ đậu",
      explanation: "Để đậu xe song song đúng cách, hãy dừng song song với chiếc xe phía trước chỗ trống rồi lùi chéo vào chỗ đậu thay vì tiến đầu xe vào trước.",
      tip: "Quy tắc dễ nhớ: Dừng ngang xe phía trước, rồi lùi vào."
    },
    192: {
      question: "Bạn phải hạ đèn pha chiếu xa xuống đèn cốt trong phạm vi bao nhiêu feet tính từ xe đi ngược chiều?",
      choices: [
        "900 feet",
        "500 feet",
        "700 feet"
      ],
      answerText: "500 feet",
      explanation: "Luật California yêu cầu hạ đèn pha xuống đèn cốt trong phạm vi 500 feet tính từ xe đi ngược chiều và trong phạm vi 300 feet khi chạy sau xe khác.",
      tip: "Ngược chiều = 500 feet / Chạy phía sau = 300 feet.",
      terms: {
        "Đèn pha (High beam)": "Đèn chiếu xa sáng mạnh dùng trên đường tối, vắng không có xe gần",
        "Đèn cốt (Low beam)": "Đèn chiếu gần dùng khi có xe ngược chiều hoặc xe chạy gần"
      }
    },
    193: {
      question: "Khi bạn đến gần một giao lộ và có người dùng xe lăn điện đang băng qua lối đi dành cho người đi bộ, bạn nên:",
      choices: [
        "Tiếp tục dừng sau vạch lối đi cho đến khi xe lăn băng qua đường an toàn",
        "Chỉ dừng cho đến khi xe lăn đi qua khỏi phần đường của xe bạn",
        "Đi tiếp nếu xe lăn dừng lại giữa chừng"
      ],
      answerText: "Tiếp tục dừng sau vạch lối đi cho đến khi xe lăn băng qua đường an toàn",
      explanation: "Tài xế phải kiên nhẫn dừng sau vạch lối đi cho đến khi người sử dụng xe lăn hoặc thiết bị hỗ trợ di chuyển băng qua hoàn toàn, không chỉ mới qua khỏi làn của bạn.",
      tip: "Người dùng xe lăn = chờ họ băng qua hết 100%.",
      terms: {
        "Xe lăn điện (Motorized wheelchair)": "Thiết bị di chuyển chạy bằng động cơ dành cho người khuyết tật"
      }
    },
    194: {
      question: "Nguyên nhân phổ biến nhất gây ra các vụ va chạm giao thông là gì?",
      choices: [
        "Chú ý quá nhiều đến xung quanh",
        "Dòng giao thông lưu thông trôi chảy hơn",
        "Sự mất tập trung của tài xế"
      ],
      answerText: "Sự mất tập trung của tài xế",
      explanation: "Sự lơ là và mất tập trung của tài xế — như dùng điện thoại, ăn uống hoặc nói chuyện với hành khách — là nguyên nhân hàng đầu dẫn đến tai nạn giao thông.",
      tip: "Tài xế mất tập trung = mối nguy hiểm số 1 trên đường."
    },
    195: {
      question: "Tài xế cố ý bỏ chạy khỏi nhân viên cảnh sát và gây thương tích nghiêm trọng cho người khác có thể bị phạt:",
      choices: [
        "Phạt tù tại nhà tù tiểu bang lên đến bảy năm",
        "Phạt tiền không quá $1,000",
        "Bắt buộc tham gia lớp học kiểm soát cơn giận"
      ],
      answerText: "Phạt tù tại nhà tù tiểu bang lên đến bảy năm",
      explanation: "Theo luật California, cố ý trốn chạy nhân viên cảnh sát và gây thương tích nghiêm trọng cho người khác là trọng tội có thể bị phạt lên đến bảy năm tù tại nhà tù tiểu bang.",
      tip: "Bỏ chạy cảnh sát + gây thương tích nặng = tối đa 7 năm tù tiểu bang."
    },
    196: {
      question: "Ngoài việc kéo phanh tay, bạn còn nên làm gì khác khi đậu xe trên dốc?",
      choices: [
        "Đảm bảo bánh trước song song với mặt đường",
        "Để xe ở số mo (neutral)",
        "Chuyển xe về số đậu (Park) (hoặc cài số đối với xe số sàn)"
      ],
      answerText: "Chuyển xe về số đậu (Park) (hoặc cài số đối với xe số sàn)",
      explanation: "Khi đậu xe trên dốc, luôn kéo phanh tay và chuyển sang số Park (P) để chống trôi xe. Với xe số sàn, cài số 1 hoặc số lùi.",
      tip: "Đậu trên dốc = phanh tay + số Park (không bao giờ để số mo).",
      terms: {
        "Số Park (P)": "Số trên hộp số tự động giúp khóa bánh xe chủ động",
        "Phanh tay (Parking brake)": "Phanh khẩn cấp/phanh đỗ dùng để giữ xe đứng yên khi đậu"
      }
    },
    197: {
      question: "Khi hoàn tất cú rẽ phải, bạn nên kết thúc ở làn đường nào?",
      choices: [
        "Bất kỳ làn trống nào",
        "Làn sát lề đường bên trái nhất",
        "Làn sát lề đường bên phải nhất"
      ],
      answerText: "Làn sát lề đường bên phải nhất",
      explanation: "Bắt đầu rẽ phải từ làn ngoài cùng bên phải và kết thúc ở làn sát lề đường bên phải nhất, không đánh vòng rộng sang làn bên trái.",
      tip: "Rẽ phải = bắt đầu bên phải, kết thúc bên phải."
    },
    198: {
      question: "Khi nào bạn phải tuân theo chỉ dẫn của nhân viên hướng dẫn băng qua đường tại trường học (school crossing guard)?",
      choices: [
        "Mọi lúc",
        "Chỉ trong giờ học",
        "Chỉ khi có trẻ em đứng trước trường học"
      ],
      answerText: "Mọi lúc",
      explanation: "Nhân viên hướng dẫn băng qua đường có thẩm quyền pháp lý điều khiển giao thông. Tài xế luôn phải tuân theo chỉ dẫn của họ, bất kể lúc đó có nhìn thấy trẻ em hay không.",
      tip: "Nhân viên hướng dẫn băng qua đường = luôn tuân theo (cùng thẩm quyền như cảnh sát).",
      terms: {
        "Nhân viên hướng dẫn băng qua đường (Crossing guard)": "Người có thẩm quyền điều tiết giao thông tại lối qua đường, thường ở gần trường học"
      }
    },
    199: {
      question: "Điều nào sau đây là bất hợp pháp khi đang lái xe tại California?",
      choices: [
        "Đeo tai nghe chụp tai hoặc nút tai che kín cả hai tai",
        "Đeo tai nghe hoặc nút tai chỉ che một bên tai",
        "Sử dụng chế độ ga tự động (cruise control) trên đường khu dân cư"
      ],
      answerText: "Đeo tai nghe chụp tai hoặc nút tai che kín cả hai tai",
      explanation: "Luật California cấm đeo tai nghe hoặc nút tai che cả hai tai khi lái xe vì chúng cản trở âm thanh giao thông quan trọng; đeo một bên tai được phép.",
      tip: "Che cả hai tai = bất hợp pháp / Một bên tai = hợp pháp."
    },
    200: {
      question: "Giao thông đang đông đúc và di chuyển chậm, và bạn phải băng qua đường ray xe lửa trước giao lộ phía trước. Bạn nên:",
      choices: [
        "Bắt đầu băng qua ngay khi xe phía trước bắt đầu qua đường ray",
        "Dừng trên đường ray cho đến khi đèn giao lộ chuyển sang xanh",
        "Chờ cho đến khi bạn chắc chắn toàn bộ xe của mình có thể đi qua hẳn khỏi đường ray"
      ],
      answerText: "Chờ cho đến khi bạn chắc chắn toàn bộ xe của mình có thể đi qua hẳn khỏi đường ray",
      explanation: "Không bao giờ dừng trên đường ray xe lửa, ngay cả khi kẹt xe. Hãy bảo đảm có đủ khoảng trống phía bên kia cho toàn bộ chiếc xe của bạn thoát hẳn đường ray trước khi băng qua.",
      tip: "Trước khi qua đường ray = bảo đảm đủ chỗ cho cả chiếc xe ở phía bên kia."
    },
    201: {
      question: "Bạn thấy nhân viên điều khiển giao thông (flagger) phía trước trong khu vực công trường sửa đường. Bạn phải tuân theo chỉ dẫn của họ:",
      choices: [
        "Chỉ khi thấy các chóp nón giao thông màu cam trên đường",
        "Ngoại trừ khi trái ngược với biển báo hoặc đèn tín hiệu sẵn có",
        "Mọi lúc"
      ],
      answerText: "Mọi lúc",
      explanation: "Nhân viên điều khiển giao thông tại công trường có thẩm quyền pháp lý điều tiết xe cộ. Bạn luôn phải tuân theo chỉ dẫn của họ, ngay cả khi khác với biển báo hoặc đèn tín hiệu cố định.",
      tip: "Nhân viên điều khiển giao thông = luôn tuân theo (ưu tiên hơn biển báo và đèn tín hiệu).",
      terms: {
        "Nhân viên điều khiển giao thông (Signal person)": "Người cầm cờ hướng dẫn xe cộ đi qua an toàn trong khu vực sửa đường hoặc công trường"
      }
    },
    202: {
      question: "Bạn khó nhìn thấy các xe khác vì bụi hoặc khói đang bay ngang qua đường. Bạn nên bật:",
      choices: [
        "Đèn đậu xe (Parking lights)",
        "Đèn khẩn cấp (Hazard lights)",
        "Đèn pha (Headlights)"
      ],
      answerText: "Đèn pha (Headlights)",
      explanation: "Bất cứ khi nào tầm nhìn bị giảm do bụi, khói, sương mù hoặc mưa, luôn bật đèn pha — không chỉ bật đèn đậu xe hay đèn khẩn cấp.",
      tip: "Tầm nhìn kém = bật đèn pha (không chỉ bật đèn đậu xe).",
      terms: {
        "Đèn đậu xe (Parking lights)": "Đèn định vị ánh sáng yếu dùng khi đậu xe, không thể thay thế cho đèn pha"
      }
    },
    203: {
      question: "Một vạch vàng liền nét nằm cạnh một vạch vàng đứt nét có nghĩa là:",
      choices: [
        "Xe đi cả hai chiều đều được vượt",
        "Xe ở bên phía vạch đứt nét có thể vượt khi an toàn",
        "Xe ở bên phía vạch liền nét có thể vượt khi an toàn"
      ],
      answerText: "Xe ở bên phía vạch đứt nét có thể vượt khi an toàn",
      explanation: "Vạch liền nét nghĩa là cấm vượt, còn vạch đứt nét nghĩa là được phép vượt khi an toàn. Chỉ xe ở bên phía vạch đứt nét mới được vượt.",
      tip: "Nhìn phía bên bạn: vạch liền = cấm vượt / vạch đứt = được phép vượt.",
      terms: {
        "Vạch liền nét (Solid line)": "Vạch kẻ đường cấm vượt hoặc cấm lấn qua",
        "Vạch đứt nét (Broken line)": "Vạch kẻ đường nét đứt cho phép vượt khi an toàn"
      }
    },
    204: {
      question: "Bạn đang lái xe trên xa lộ phía sau một xe tải lớn. Bạn nên:",
      choices: [
        "Chạy sát phía sau xe tải vì tài xế xe tải có thể nhìn xa hơn",
        "Giữ khoảng cách theo sau xa hơn so với khi chạy sau xe du lịch",
        "Giữ khoảng cách trong vòng một thân xe để tài xế xe tải nhìn thấy bạn"
      ],
      answerText: "Giữ khoảng cách theo sau xa hơn so với khi chạy sau xe du lịch",
      explanation: "Xe tải lớn có điểm mù rộng và cần quãng đường phanh dài hơn, vì vậy bạn nên giữ khoảng cách theo sau lớn hơn so với khi chạy sau xe hơi thông thường.",
      tip: "Xe tải lớn = giữ khoảng cách theo sau xa hơn (điểm mù lớn + quãng đường phanh dài)."
    },
    205: {
      question: "Lề đường sơn màu đỏ có nghĩa là:",
      choices: [
        "Được phép đậu xe không quá 15 phút",
        "Chỉ để đón và trả hành khách",
        "Không dừng, không đỗ chờ và không đậu xe vào bất kỳ lúc nào"
      ],
      answerText: "Không dừng, không đỗ chờ và không đậu xe vào bất kỳ lúc nào",
      explanation: "Lề đường màu đỏ nghiêm cấm dừng, đỗ chờ hoặc đậu xe vào bất kỳ lúc nào — kể cả dừng ngắn để đón hoặc trả hành khách.",
      tip: "Lề đỏ = cấm dừng hoàn toàn (khác với lề vàng cho phép đón trả/bốc dỡ ngắn).",
      terms: {
        "Lề đường màu đỏ": "Không dừng, không đỗ chờ và không đậu xe vào bất kỳ lúc nào",
        "Lề đường màu vàng": "Chỉ dừng tạm thời để đón trả hành khách hoặc bốc dỡ hàng hóa"
      }
    }
  };
  if (typeof window.registerQuestionTranslations === 'function') {
    window.registerQuestionTranslations('car', 'vi', data);
  } else {
    window.QUESTION_I18N = window.QUESTION_I18N || {};
    window.QUESTION_I18N['car'] = window.QUESTION_I18N['car'] || {};
    Object.keys(data).forEach(function (id) {
      window.QUESTION_I18N['car'][id] = window.QUESTION_I18N['car'][id] || {};
      window.QUESTION_I18N['car'][id]['vi'] = data[id];
    });
  }
})();
