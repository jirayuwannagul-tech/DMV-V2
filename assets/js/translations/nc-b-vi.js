(function () {
  var data = {
    1: {
      question: "Bằng lái xe Hạng B Phi thương mại (Noncommercial Class B) của California được dùng để điều khiển loại xe nào?",
      choices: [
        "Xe nhà di động (housecar/motorhome) dài hơn 40 feet, tối đa 45 feet",
        "Xe tải chở hàng thương mại cỡ lớn vận chuyển hàng hóa liên bang có thu phí",
        "Xe mô tô cỡ lớn có động cơ trên 500 cc"
      ],
      answerText: "Xe nhà di động (housecar/motorhome) dài hơn 40 feet, tối đa 45 feet",
      explanation: "Bằng lái xe Hạng B Phi thương mại được cấp cho người lái điều khiển xe nhà di động (housecar/motorhome) tư nhân có chiều dài hơn 40 feet, tối đa 45 feet."
    },
    2: {
      question: "Trọng lượng tối đa của rơ-moóc hoặc xe khác mà người có bằng lái xe Hạng B Phi thương mại được phép kéo là bao nhiêu?",
      choices: [
        "Tối đa 5,000 pound GVWR",
        "Tối đa 10,000 pound GVWR",
        "Tối đa 26,000 pound GVWR"
      ],
      answerText: "Tối đa 10,000 pound GVWR",
      explanation: "Bằng lái xe Hạng B Phi thương mại cho phép bạn kéo một xe hoặc rơ-moóc có Tổng Trọng Lượng Xe Cho Phép (GVWR) từ 10,000 pound trở xuống."
    },
    3: {
      question: "Độ tuổi tối thiểu để nộp đơn xin bằng lái xe Hạng B Phi thương mại tại California là bao nhiêu?",
      choices: [
        "16 tuổi",
        "21 tuổi",
        "18 tuổi"
      ],
      answerText: "18 tuổi",
      explanation: "Người nộp đơn xin bằng lái xe Hạng B Phi thương mại tại California phải đủ ít nhất 18 tuổi."
    },
    4: {
      question: "Người nộp đơn xin bằng lái xe Hạng B Phi thương mại phải nộp mẫu đơn nào cho DMV để đánh giá sức khỏe?",
      choices: [
        "Báo cáo Sức khỏe của Bác sĩ (DL 546A)",
        "Thông báo Thay đổi Địa chỉ (DMV 14)",
        "Đơn Xin Cấp Chủ Quyền hoặc Đăng Ký Xe (REG 343)"
      ],
      answerText: "Báo cáo Sức khỏe của Bác sĩ (DL 546A)",
      explanation: "Người nộp đơn xin bằng Hạng B Phi thương mại phải nộp Báo cáo Sức khỏe của Bác sĩ (DL 546A) để xác nhận đủ điều kiện thể chất điều khiển an toàn xe nhà di động cỡ lớn."
    },
    5: {
      question: "Nếu bạn muốn lái một chiếc xe nhà di động dài 42 feet cho kỳ nghỉ gia đình, hạng bằng lái tối thiểu bắt buộc là gì?",
      choices: [
        "Bằng lái xe Hạng C tiêu chuẩn",
        "Bằng lái xe Hạng B Phi thương mại",
        "Bằng lái xe Hạng M1"
      ],
      answerText: "Bằng lái xe Hạng B Phi thương mại",
      explanation: "Xe nhà di động dài hơn 40 feet (như 42 feet) vượt quá giới hạn của bằng Hạng C và yêu cầu tối thiểu bằng lái xe Hạng B Phi thương mại."
    },
    6: {
      question: "Phát biểu nào sau đây đúng về việc sử dụng bằng lái xe Hạng B Phi thương mại?",
      choices: [
        "Có thể dùng để lái xe buýt công cộng có thu phí",
        "Có thể dùng để lái xe đầu kéo thương mại chở hàng hóa",
        "Chỉ dành cho mục đích cá nhân và giải trí, không được sử dụng cho mục đích thương mại"
      ],
      answerText: "Chỉ dành cho mục đích cá nhân và giải trí, không được sử dụng cho mục đích thương mại",
      explanation: "Phi thương mại (Noncommercial) có nghĩa là xe chỉ được vận hành thuần túy cho mục đích cá nhân hoặc giải trí, không được dùng để kinh doanh vận tải hay chở thuê."
    },
    7: {
      question: "Nếu người có bằng lái xe Hạng B Phi thương mại muốn kéo một rơ-moóc nặng 12,000 pound GVWR, họ phải làm gì?",
      choices: [
        "Nâng cấp lên bằng lái xe Hạng A Phi thương mại hoặc bằng lái xe Hạng A Thương mại",
        "Kéo ngay bằng bằng lái xe Hạng B Phi thương mại",
        "Chỉ cần dán nhãn cảnh báo ở phía sau rơ-moóc"
      ],
      answerText: "Nâng cấp lên bằng lái xe Hạng A Phi thương mại hoặc bằng lái xe Hạng A Thương mại",
      explanation: "Bằng lái xe Hạng B Phi thương mại chỉ giới hạn kéo xe hoặc rơ-moóc từ 10,000 pound GVWR trở xuống; kéo rơ-moóc nặng hơn cần có bằng Hạng A."
    },
    8: {
      question: "Hạng bằng lái nào đủ điều kiện để lái một chiếc xe nhà di động (housecar/motorhome) dài từ 40 feet trở xuống?",
      choices: [
        "Chỉ bằng Hạng A",
        "Bằng lái xe Hạng C tiêu chuẩn",
        "Chỉ bằng Hạng B Phi thương mại"
      ],
      answerText: "Bằng lái xe Hạng C tiêu chuẩn",
      explanation: "Xe nhà di động dài từ 40 feet trở xuống có thể được điều khiển bằng bằng lái xe Hạng C tiêu chuẩn của California."
    },
    9: {
      question: "Người nộp đơn phải vượt qua những bài thi nào để được cấp bằng lái xe Hạng B Phi thương mại?",
      choices: [
        "Chỉ kiểm tra thị lực",
        "Chỉ thi lý thuyết viết, không cần thi lái xe",
        "Kiểm tra thị lực, thi lý thuyết viết và thi thực hành lái xe trên xe nhà di động dài 40–45 feet"
      ],
      answerText: "Kiểm tra thị lực, thi lý thuyết viết và thi thực hành lái xe trên xe nhà di động dài 40–45 feet",
      explanation: "DMV yêu cầu người nộp đơn vượt qua bài kiểm tra thị lực, bài thi lý thuyết viết và bài thi kỹ năng lái xe thực tế trên xe nhà di động phù hợp dài 40–45 feet."
    },
    10: {
      question: "Nhìn chung, bằng lái xe Hạng B Phi thương mại của California có hiệu lực trong bao nhiêu năm cho mỗi lần gia hạn?",
      choices: [
        "5 năm",
        "1 năm",
        "10 năm"
      ],
      answerText: "5 năm",
      explanation: "Bằng lái xe California nhìn chung có hiệu lực 5 năm, kèm theo việc cập nhật hồ sơ y tế/sức khỏe theo quy định."
    },
    11: {
      question: "Xe nhà di động dài hơn 40 feet (tối đa 45 feet) được phép lưu thông trên những tuyến đường nào tại California?",
      choices: [
        "Trên mọi tuyến đường và đường nhánh khu dân cư không giới hạn",
        "Chỉ trên mạng lưới đường cao tốc STAA và các tuyến đường được Caltrans hoặc địa phương phê duyệt",
        "Chỉ vào ban đêm"
      ],
      answerText: "Chỉ trên mạng lưới đường cao tốc STAA và các tuyến đường được Caltrans hoặc địa phương phê duyệt",
      explanation: "Xe nhà di động dài hơn 40 feet (tối đa 45 feet) bị giới hạn lưu thông trên mạng lưới đường cao tốc STAA và các tuyến đường chỉ định được Caltrans hoặc địa phương phê duyệt."
    },
    12: {
      question: "Khi lái xe nhà di động dài 45 feet trên đường cao tốc được phê duyệt, bạn được phép rời khỏi tuyến đường chính trong trường hợp nào?",
      choices: [
        "Để đi tắt qua các con đường khu dân cư nhằm tránh kẹt xe",
        "Để đi ngắm cảnh trên các con đường núi hẹp",
        "Để tiếp cận trạm nhiên liệu, thức ăn, nơi lưu trú hoặc khu cắm trại trong khoảng cách pháp luật cho phép"
      ],
      answerText: "Để tiếp cận trạm nhiên liệu, thức ăn, nơi lưu trú hoặc khu cắm trại trong khoảng cách pháp luật cho phép",
      explanation: "Luật California cho phép rời khỏi đường cao tốc được phê duyệt trong phạm vi giới hạn để tiếp cận các dịch vụ thiết yếu như nhiên liệu, thức ăn, nơi lưu trú và khu cắm trại."
    },
    13: {
      question: "Nếu bạn gặp biển báo \"Cấm xe dài trên 40 feet\" (No Vehicles Over 40 Feet) hoặc biển báo giới hạn chiều dài phía trước khi đang lái xe nhà di động dài 44 feet, bạn nên làm gì?",
      choices: [
        "Tuyệt đối không đi vào; hãy chọn tuyến đường thay thế được phê duyệt",
        "Cẩn thận lái xe đi qua khu vực bị hạn chế",
        "Chỉ đi vào vào ban ngày"
      ],
      answerText: "Tuyệt đối không đi vào; hãy chọn tuyến đường thay thế được phê duyệt",
      explanation: "Biển báo giới hạn chiều dài có hiệu lực pháp lý bắt buộc; các phương tiện vượt quá giới hạn chiều dài niêm yết bị cấm đi vào tuyến đường đó."
    },
    14: {
      question: "Chiều dài hợp pháp tối đa cho một chiếc xe nhà di động (housecar/motorhome) đơn lẻ tại California là bao nhiêu?",
      choices: [
        "40 feet",
        "45 feet",
        "53 feet"
      ],
      answerText: "45 feet",
      explanation: "Theo luật California, một chiếc xe nhà di động (housecar/motorhome) đơn lẻ không được dài quá 45 feet."
    },
    15: {
      question: "Tại sao luật California hạn chế các tuyến đường mà xe nhà di động dài hơn 40 feet được phép đi qua?",
      choices: [
        "Để giúp người lái tiết kiệm nhiên liệu",
        "Để giảm lưu lượng giao thông trong thành phố vào các ngày lễ",
        "Vì một số tuyến đường có khúc cua gắt, lề đường hẹp hoặc thiết kế không thể đáp ứng bán kính quay vòng của xe dài"
      ],
      answerText: "Vì một số tuyến đường có khúc cua gắt, lề đường hẹp hoặc thiết kế không thể đáp ứng bán kính quay vòng của xe dài",
      explanation: "Xe dài 40–45 feet có bán kính quay vòng rộng và độ lệch quỹ đạo bánh sau (off-tracking) lớn; đường hẹp và cua gắt có thể khiến xe bị mắc kẹt hoặc gây tai nạn."
    },
    16: {
      question: "Trước khi lái xe nhà di động dài 45 feet đến công viên quốc gia hoặc vùng núi, bạn nên kiểm tra điều gì trước tiên?",
      choices: [
        "Các tuyến đường được Caltrans phê duyệt cho xe dài 45 feet và mọi giới hạn chiều dài xe của công viên",
        "Chỉ kiểm tra giá nhiên liệu",
        "Chỉ kiểm tra số lượng nhà hàng dọc đường"
      ],
      answerText: "Các tuyến đường được Caltrans phê duyệt cho xe dài 45 feet và mọi giới hạn chiều dài xe của công viên",
      explanation: "Nhiều công viên quốc gia và đường cao tốc vùng núi cấm xe dài hơn 30–40 feet, vì vậy hãy luôn lên kế hoạch lộ trình trước."
    },
    17: {
      question: "Ký hiệu \"STAA\" trên bản đồ tuyến đường của Caltrans là viết tắt của từ gì và đại diện cho điều gì?",
      choices: [
        "Các tuyến đường cấm toàn bộ xe tải và xe nhà di động",
        "Mạng lưới đường cao tốc quốc gia được phê duyệt cho xe cỡ lớn (bao gồm xe nhà di động dài 45 feet)",
        "Khu vực dừng đỗ tạm thời khi xe bị hỏng bên đường"
      ],
      answerText: "Mạng lưới đường cao tốc quốc gia được phê duyệt cho xe cỡ lớn (bao gồm xe nhà di động dài 45 feet)",
      explanation: "STAA (Đạo luật Hỗ trợ Giao thông Đường bộ - Surface Transportation Assistance Act) chỉ định mạng lưới đường cao tốc quốc gia được phê duyệt cho xe cỡ lớn đạt tiêu chuẩn liên bang."
    },
    18: {
      question: "Khi lái xe nhà di động dài 43 feet vào một thành phố xa lạ, bạn nên sử dụng loại hệ thống định vị nào?",
      choices: [
        "GPS tiêu chuẩn dành cho xe du lịch cài đặt tuyến đường ngắn nhất",
        "Chỉ cần chạy theo một chiếc taxi địa phương phía trước bạn",
        "GPS chuyên dụng cho RV hoặc xe tải được cài đặt chính xác chiều cao, chiều dài và trọng lượng xe của bạn"
      ],
      answerText: "GPS chuyên dụng cho RV hoặc xe tải được cài đặt chính xác chiều cao, chiều dài và trọng lượng xe của bạn",
      explanation: "Ứng dụng GPS thông thường cho xe hơi có thể dẫn bạn vào đường hẹp hoặc cầu thấp, trong khi GPS dành cho RV sẽ tránh các tuyến đường bị giới hạn kích thước và trọng lượng."
    },
    19: {
      question: "Nếu một chiếc xe nhà di động dài 45 feet đang kéo theo một xe du lịch phía sau, tổng chiều dài tổ hợp tối đa thông thường được phép tại California là bao nhiêu?",
      choices: [
        "65 feet",
        "45 feet",
        "85 feet"
      ],
      answerText: "65 feet",
      explanation: "Tại California, tổng chiều dài tổ hợp của xe nhà di động cộng với xe hoặc rơ-moóc được kéo nhìn chung bị giới hạn ở mức 65 feet."
    },
    20: {
      question: "Khi lái xe nhà di động dài 45 feet, các biển báo \"KPRA\" (Khoảng cách từ chốt kéo đến trục sau - Kingpin-to-Rear-Axle) trên một số đường cao tốc liên quan đến điều gì?",
      choices: [
        "Giới hạn tốc độ tối đa trong khu vực trường học",
        "Các quy định giới hạn khoảng cách trục và bán kính quay vòng cho xe dài trên một số tuyến đường nhất định",
        "Các trạm thu phí tự động"
      ],
      answerText: "Các quy định giới hạn khoảng cách trục và bán kính quay vòng cho xe dài trên một số tuyến đường nhất định",
      explanation: "Caltrans đặt biển báo cảnh báo/giới hạn KPRA và chiều dài để báo hiệu các khúc cua phía trước quá hẹp đối với xe có chiều dài cơ sở lớn."
    },
    21: {
      question: "Chiều cao hợp pháp tối đa của xe nhà di động (bao gồm cả thiết bị gắn trên nóc) tại California là bao nhiêu?",
      choices: [
        "12 feet",
        "13 feet 6 inch",
        "14 feet"
      ],
      answerText: "14 feet",
      explanation: "Luật California quy định chiều cao hợp pháp tối đa của phương tiện là 14 feet."
    },
    22: {
      question: "Chiều rộng hợp pháp tối đa của xe nhà di động tại California (không tính gương chiếu hậu bên hông và thiết bị an toàn) là bao nhiêu?",
      choices: [
        "102 inch (8.5 feet)",
        "96 inch (8 feet)",
        "120 inch (10 feet)"
      ],
      answerText: "102 inch (8.5 feet)",
      explanation: "Chiều rộng hợp pháp tối đa là 102 inch (8.5 feet), không bao gồm gương chiếu hậu bên hông, mái hiên đã thu gọn và thiết bị an toàn được phê duyệt."
    },
    23: {
      question: "Cần phải tính đến yếu tố nào khi đo chiều cao thực tế của xe nhà di động?",
      choices: [
        "Chỉ chiều cao thân xe, không tính phần nóc",
        "Chiều cao từ mặt đất đến điểm cao nhất của mọi thiết bị gắn trên nóc, như máy điều hòa, chảo vệ tinh và ăng-ten",
        "Chỉ chiều cao của kính chắn gió"
      ],
      answerText: "Chiều cao từ mặt đất đến điểm cao nhất của mọi thiết bị gắn trên nóc, như máy điều hòa, chảo vệ tinh và ăng-ten",
      explanation: "Hãy đo từ mặt đất đến phụ kiện cao nhất trên nóc và ghi lại thông số này ở vị trí dễ nhìn trong khoang lái."
    },
    24: {
      question: "Khi tiến gần một cây cầu có biển báo \"Chiều cao thông thủy thấp\" (Low Clearance) ghi đúng bằng chiều cao xe nhà di động của bạn, bạn nên làm gì?",
      choices: [
        "Tăng tốc để đi qua gầm cầu càng nhanh càng tốt",
        "Lái qua bình thường vì các con số bằng nhau",
        "Dừng lại và tránh tuyến đường này, vì việc trải lại mặt đường hoặc độ nhún của hệ thống treo có thể làm giảm khoảng sáng thực tế"
      ],
      answerText: "Dừng lại và tránh tuyến đường này, vì việc trải lại mặt đường hoặc độ nhún của hệ thống treo có thể làm giảm khoảng sáng thực tế",
      explanation: "Lớp nhựa đường mới trải, tuyết, băng hoặc dao động của hệ thống treo có thể khiến chiều cao thông thủy thực tế thấp hơn biển báo, vì vậy không bao giờ mạo hiểm đi qua nếu chiều cao niêm yết bằng hoặc sát với chiều cao xe bạn."
    },
    25: {
      question: "Những chướng ngại vật nào tại trạm xăng hoặc bãi đậu xe thường gây hư hại cho nóc hoặc hông xe nhà di động nhất?",
      choices: [
        "Mái che trạm bơm xăng, biển hiệu cửa hàng và cành cây vươn ra thấp",
        "Vạch sơn kẻ ô đậu xe",
        "Nắp cống thoát nước mưa"
      ],
      answerText: "Mái che trạm bơm xăng, biển hiệu cửa hàng và cành cây vươn ra thấp",
      explanation: "Các vật cản trên cao và bên hông như mái che trạm xăng, cột chắn bảo vệ, biển hiệu và cành cây thấp là nguyên nhân hàng đầu gây trầy xước và va chạm cho xe RV."
    },
    26: {
      question: "Trước khi lái xe đi qua gầm cầu dạng vòm, yếu tố quan trọng nào cần chú ý?",
      choices: [
        "Màu sơn của cây cầu",
        "Khoảng sáng gầm cầu ở gần hai mép ngoài của vòm luôn thấp hơn ở chính giữa",
        "Số lượng xe đậu gần đó"
      ],
      answerText: "Khoảng sáng gầm cầu ở gần hai mép ngoài của vòm luôn thấp hơn ở chính giữa",
      explanation: "Cầu dạng vòm có chiều cao lớn nhất ở giữa và thấp dần về hai mép, khiến hai góc trên cùng của xe nhà di động có nguy cơ va đập vào vòm cầu."
    },
    27: {
      question: "Bạn nên dán thông số chiều cao và chiều dài xe nhà di động ở đâu để có thể kiểm tra ngay lập tức?",
      choices: [
        "Cất trong vali ở khoang hành lý phía sau",
        "Trên cản sau của xe",
        "Trên bảng điều khiển (dashboard) hoặc tấm che nắng ở vị trí dễ nhìn của người lái"
      ],
      answerText: "Trên bảng điều khiển (dashboard) hoặc tấm che nắng ở vị trí dễ nhìn của người lái",
      explanation: "Ghi sẵn chiều cao và chiều dài xe ở vị trí dễ quan sát giúp bạn đưa ra quyết định nhanh chóng, an toàn khi gặp biển báo giới hạn chiều cao hoặc chiều dài."
    },
    28: {
      question: "Mái hiên bên hông và bậc lên xuống phải ở trạng thái nào trước khi bạn lái xe nhà di động?",
      choices: [
        "Luôn được thu gọn hoàn toàn và khóa chặt an toàn mọi lúc",
        "Có thể để mở miễn là bạn lái dưới 35 mph",
        "Chỉ cần thu gọn khi đi vào đường cao tốc"
      ],
      answerText: "Luôn được thu gọn hoàn toàn và khóa chặt an toàn mọi lúc",
      explanation: "Mái hiên hoặc bậc lên xuống không được khóa chặt có thể bung ra khi xe đang chạy và va vào cột, biển báo hoặc xe khác, gây hư hại nghiêm trọng."
    },
    29: {
      question: "Khi lái xe nhà di động gần mép đường có hàng cây lớn, bạn nên cảnh giác nhất với điều gì?",
      choices: [
        "Lá cây rơi xuống kính chắn gió",
        "Các cành cây sà thấp có thể va vào nóc xe, máy điều hòa hoặc gương chiếu hậu bên hông",
        "Rễ cây trên vỉa hè"
      ],
      answerText: "Các cành cây sà thấp có thể va vào nóc xe, máy điều hòa hoặc gương chiếu hậu bên hông",
      explanation: "Xe nhà di động cao và rộng hơn nhiều so với xe du lịch; những cành cây mà xe hơi đi qua dễ dàng có thể gây hư hỏng nặng cho nóc và thiết bị trên nóc xe RV."
    },
    30: {
      question: "Nếu bạn lái xe nhà di động vào đường cụt hoặc gặp cây cầu phía trước quá thấp không thể đi qua, bạn nên làm gì?",
      choices: [
        "Cố gắng từ từ lách qua bên dưới",
        "Xả hết hơi lốp xe để hạ thấp gầm xe rồi chạy qua",
        "Dừng lại, bật đèn cảnh báo nguy hiểm và nhờ cơ quan thực thi pháp luật hoặc người quan sát hỗ trợ lùi xe ra an toàn"
      ],
      answerText: "Dừng lại, bật đèn cảnh báo nguy hiểm và nhờ cơ quan thực thi pháp luật hoặc người quan sát hỗ trợ lùi xe ra an toàn",
      explanation: "Không bao giờ cố gắng đi qua gầm cầu quá thấp. Hãy dừng xe an toàn và nhờ người quan sát hoặc cảnh sát hỗ trợ để lùi ra."
    },
    31: {
      question: "\"GVWR\" (Tổng Trọng Lượng Xe Cho Phép - Gross Vehicle Weight Rating) có nghĩa là gì?",
      choices: [
        "Tổng trọng lượng tối đa do nhà sản xuất quy định, bao gồm cả xe, hành khách, nước, nhiên liệu và toàn bộ hành lý/hàng hóa",
        "Trọng lượng rỗng của xe khi không có nhiên liệu hoặc hành khách",
        "Chỉ trọng lượng tối đa của rơ-moóc được kéo"
      ],
      answerText: "Tổng trọng lượng tối đa do nhà sản xuất quy định, bao gồm cả xe, hành khách, nước, nhiên liệu và toàn bộ hành lý/hàng hóa",
      explanation: "GVWR là tổng trọng lượng có tải an toàn tối đa của phương tiện theo quy định của nhà sản xuất."
    },
    32: {
      question: "\"GAWR\" (Tổng Trọng Lượng Trục Cho Phép - Gross Axle Weight Rating) có nghĩa là gì?",
      choices: [
        "Chỉ trọng lượng của động cơ",
        "Trọng lượng tối đa mà mỗi trục riêng lẻ (trục trước hoặc trục sau) được thiết kế để chịu tải",
        "Trọng lượng của bình nước sạch trên xe nhà di động"
      ],
      answerText: "Trọng lượng tối đa mà mỗi trục riêng lẻ (trục trước hoặc trục sau) được thiết kế để chịu tải",
      explanation: "Ngay cả khi tổng trọng lượng xe thấp hơn GVWR, việc xếp quá nhiều đồ nặng ở phía sau có thể khiến trục sau bị quá tải vượt mức GAWR."
    },
    33: {
      question: "\"GCWR\" (Tổng Trọng Lượng Tổ Hợp Cho Phép - Gross Combined Weight Rating) có nghĩa là gì?",
      choices: [
        "Tổng trọng lượng của bình gas LP và nhiên liệu động cơ",
        "Trọng lượng hành lý chất trên nóc xe",
        "Tổng trọng lượng kết hợp tối đa cho phép của xe nhà di động cộng với bất kỳ rơ-moóc hoặc xe nào được kéo theo"
      ],
      answerText: "Tổng trọng lượng kết hợp tối đa cho phép của xe nhà di động cộng với bất kỳ rơ-moóc hoặc xe nào được kéo theo",
      explanation: "GCWR là tổng trọng lượng tối đa cho phép của nhà sản xuất đối với toàn bộ tổ hợp xe khi kéo."
    },
    34: {
      question: "Hậu quả của việc chất tải cho xe nhà di động vượt quá GVWR hoặc GAWR là gì?",
      choices: [
        "Gây quá tải cho phanh, hệ thống treo, trục và lốp xe, làm tăng nguy cơ nổ lốp và mất phanh",
        "Giúp động cơ tiết kiệm nhiên liệu hơn",
        "Không có tác động tiêu cực miễn là bạn lái từ 55 mph trở xuống"
      ],
      answerText: "Gây quá tải cho phanh, hệ thống treo, trục và lốp xe, làm tăng nguy cơ nổ lốp và mất phanh",
      explanation: "Quá tải làm tăng đáng kể nguy cơ nổ lốp, gãy trục, kéo dài quãng đường dừng xe và mất kiểm soát phương tiện."
    },
    35: {
      question: "Cách chất hành lý/hàng hóa nặng bên trong xe nhà di động đúng cách là gì?",
      choices: [
        "Đặt đồ nặng vào các tủ treo cao nhất để tiết kiệm diện tích sàn",
        "Đặt đồ nặng ở vị trí thấp, sát sàn xe và phân bổ trọng lượng đều từ trước ra sau cũng như hai bên",
        "Đặt toàn bộ đồ nặng ở tận phía sau, càng xa người lái càng tốt"
      ],
      answerText: "Đặt đồ nặng ở vị trí thấp, sát sàn xe và phân bổ trọng lượng đều từ trước ra sau cũng như hai bên",
      explanation: "Giữ hàng hóa nặng ở vị trí thấp và cân bằng giúp hạ thấp trọng tâm, giảm lắc ngang thân xe và tránh quá tải cho bất kỳ trục nào."
    },
    36: {
      question: "Nhãn thông số trọng lượng GVWR và GAWR của xe nhà di động thường nằm ở đâu?",
      choices: [
        "Bên dưới khung gầm gần ống xả",
        "Trên cửa kính sau",
        "Trên khung cửa bên người lái hoặc trong sổ tay hướng dẫn sử dụng xe"
      ],
      answerText: "Trên khung cửa bên người lái hoặc trong sổ tay hướng dẫn sử dụng xe",
      explanation: "Nhãn Chứng nhận Liên bang ghi thông số GVWR và GAWR thường được dán trên khung cửa bên người lái hoặc cạnh ghế lái."
    },
    37: {
      question: "Xe nhà di động cá nhân phi thương mại có bắt buộc phải dừng tại các trạm cân xe thương mại trên đường cao tốc không?",
      choices: [
        "Nhìn chung là không, xe RV cá nhân không cần vào trạm cân thương mại trừ khi có biển báo chỉ dẫn cụ thể",
        "Có, bắt buộc phải dừng ở mọi trạm cân giống như xe đầu kéo 18 bánh",
        "Chỉ khi trời mưa"
      ],
      answerText: "Nhìn chung là không, xe RV cá nhân không cần vào trạm cân thương mại trừ khi có biển báo chỉ dẫn cụ thể",
      explanation: "Xe nhà di động giải trí cá nhân thường được miễn vào trạm cân thương mại, tuy nhiên người lái nên cân xe khi đã chất đủ tải tại các trạm cân công cộng (như CAT Scales) để kiểm tra trọng lượng thực tế."
    },
    38: {
      question: "1 gallon nước sạch trong bình chứa của xe nhà di động nặng xấp xỉ bao nhiêu?",
      choices: [
        "Khoảng 2 pound",
        "Khoảng 8.3 pound",
        "Khoảng 20 pound"
      ],
      answerText: "Khoảng 8.3 pound",
      explanation: "Nước nặng khoảng 8.34 pound mỗi gallon; bình chứa 100 gallon nước đầy sẽ tăng thêm khoảng 834 pound vào trọng lượng xe."
    },
    39: {
      question: "Việc chất quá tải ở phía sau xe nhà di động ảnh hưởng thế nào đến bánh trước?",
      choices: [
        "Tăng độ bám đường của lốp trước",
        "Không ảnh hưởng gì đến bánh trước",
        "Làm giảm trọng lượng đè lên trục trước, làm suy giảm hiệu quả đánh lái và phanh của bánh trước"
      ],
      answerText: "Làm giảm trọng lượng đè lên trục trước, làm suy giảm hiệu quả đánh lái và phanh của bánh trước",
      explanation: "Trọng lượng quá mức ở phía sau hoạt động như một đòn bẩy nhấc phần đầu xe lên, làm giảm độ bám của lốp trước và khả năng điều khiển tay lái."
    },
    40: {
      question: "Tại sao phải chốt chặt cửa tủ lạnh, ngăn kéo và đồ đạc bên trong trước khi lái xe nhà di động?",
      choices: [
        "Để ngăn đồ vật bay về phía trước gây thương tích cho hành khách hoặc rơi xuống kẹt dưới bàn đạp phanh hay chân ga",
        "Chỉ để giữ cho nội thất trông gọn gàng",
        "Để tăng tốc độ tối đa của xe"
      ],
      answerText: "Để ngăn đồ vật bay về phía trước gây thương tích cho hành khách hoặc rơi xuống kẹt dưới bàn đạp phanh hay chân ga",
      explanation: "Khi phanh gấp hoặc vào cua gắt, các đồ vật không được cố định có thể trở thành vật bay nguy hiểm hoặc làm kẹt bàn đạp chân."
    },
    41: {
      question: "Trong hệ thống phanh hơi (air brake), bộ phận nào bơm khí nén vào các bình chứa khí?",
      choices: [
        "Két nước làm mát (radiator)",
        "Máy nén khí (air compressor)",
        "Máy phát điện (alternator)"
      ],
      answerText: "Máy nén khí (air compressor)",
      explanation: "Máy nén khí được dẫn động bởi động cơ và bơm khí nén vào các bình chứa khí."
    },
    42: {
      question: "Thiết bị nào trong hệ thống phanh hơi điều khiển thời điểm máy nén khí bơm khí vào các bình chứa?",
      choices: [
        "Van phanh đậu xe",
        "Bầu phanh (brake chamber)",
        "Bộ điều chỉnh máy nén khí (air compressor governor)"
      ],
      answerText: "Bộ điều chỉnh máy nén khí (air compressor governor)",
      explanation: "Bộ điều chỉnh (governor) sẽ ngắt máy nén khí (cut-out) khi đạt áp suất tối đa và khởi động lại (cut-in) khi áp suất giảm xuống mức tối thiểu."
    },
    43: {
      question: "Bộ điều chỉnh máy nén khí thường ngắt (ngừng bơm) ở mức áp suất xấp xỉ bao nhiêu?",
      choices: [
        "Khoảng 125 psi (120–135 psi)",
        "Khoảng 60 psi",
        "Khoảng 250 psi"
      ],
      answerText: "Khoảng 125 psi (120–135 psi)",
      explanation: "Bộ điều chỉnh phanh hơi tiêu chuẩn thường ngắt ở khoảng 125 psi và bơm lại khi áp suất giảm xuống khoảng 100 psi."
    },
    44: {
      question: "Tại sao người lái xe trang bị phanh hơi phải thường xuyên xả nước trong các bình chứa khí nén?",
      choices: [
        "Để lấy nước rửa kính chắn gió",
        "Vì khí nén chứa hơi nước và dầu máy nén, có thể đóng băng khi trời lạnh hoặc làm hỏng các van phanh",
        "Để giảm trọng lượng của xe"
      ],
      answerText: "Vì khí nén chứa hơi nước và dầu máy nén, có thể đóng băng khi trời lạnh hoặc làm hỏng các van phanh",
      explanation: "Nước và dầu tích tụ trong bình chứa khí có thể gây ăn mòn, làm hỏng van hoặc đóng băng đường ống khí khiến phanh mất tác dụng."
    },
    45: {
      question: "\"Độ trễ phanh\" (brake lag) trong hệ thống phanh hơi có nghĩa là gì?",
      choices: [
        "Phanh bị kẹt ngay sau khi khởi động động cơ",
        "Tiếng rít phát ra từ má phanh bị ướt",
        "Khoảng trễ ngắn (khoảng nửa giây) từ lúc bạn đạp bàn đạp phanh cho đến khi khí nén truyền qua đường ống để ép phanh tại các bánh xe"
      ],
      answerText: "Khoảng trễ ngắn (khoảng nửa giây) từ lúc bạn đạp bàn đạp phanh cho đến khi khí nén truyền qua đường ống để ép phanh tại các bánh xe",
      explanation: "Vì khí nén cần thời gian di chuyển qua đường ống đến các bầu phanh, xe dùng phanh hơi có tổng quãng đường dừng xe dài hơn một chút so với xe dùng phanh thủy lực."
    },
    46: {
      question: "Ba hệ thống phanh chính nào được tích hợp trong một hệ thống phanh hơi hiện đại?",
      choices: [
        "Phanh chính (service brake), phanh đậu xe (parking brake) và phanh khẩn cấp (emergency brake)",
        "Phanh trước, phanh động cơ và phanh tay dây cáp",
        "Phanh thủy lực, phanh điện và phanh từ"
      ],
      answerText: "Phanh chính (service brake), phanh đậu xe (parking brake) và phanh khẩn cấp (emergency brake)",
      explanation: "Hệ thống phanh hơi tích hợp phanh chính (bàn đạp chân), phanh đậu xe và phanh khẩn cấp (kích hoạt khi mất áp suất khí)."
    },
    47: {
      question: "Thiết bị nào tự động xả khí nếu áp suất trong bình chứa tăng lên mức nguy hiểm (khoảng 150 psi)?",
      choices: [
        "Van một chiều (check valve)",
        "Van xả an toàn (safety relief valve)",
        "Đồng hồ đo áp suất khí"
      ],
      answerText: "Van xả an toàn (safety relief valve)",
      explanation: "Van xả an toàn bảo vệ bình chứa khí và hệ thống khỏi bị nổ nếu bộ điều chỉnh hỏng và máy nén tiếp tục bơm."
    },
    48: {
      question: "Trên bảng điều khiển của xe nhà di động dùng phanh hơi, bạn phải liên tục theo dõi đồng hồ nào?",
      choices: [
        "Đồng hồ nhiệt độ máy điều hòa trên nóc",
        "Đồng hồ đo mức bể chứa nước thải",
        "Đồng hồ áp suất khí cấp (và đồng hồ áp suất phanh tác động, nếu được trang bị)"
      ],
      answerText: "Đồng hồ áp suất khí cấp (và đồng hồ áp suất phanh tác động, nếu được trang bị)",
      explanation: "Đồng hồ áp suất khí cấp hiển thị lượng áp suất khí có trong bình chứa để bạn biết mình có đủ khí nén phanh an toàn hay không."
    },
    49: {
      question: "Nếu xe nhà di động dùng phanh hơi được trang bị hệ thống chống bó cứng phanh (ABS), chức năng chính của nó là gì?",
      choices: [
        "Ngăn bánh xe bị bó cứng khi phanh gấp, giúp bạn duy trì khả năng đánh lái kiểm soát xe",
        "Tăng áp suất bình chứa khí lên 200 psi",
        "Đảm bảo xe có thể dừng hẳn trong phạm vi 1 foot"
      ],
      answerText: "Ngăn bánh xe bị bó cứng khi phanh gấp, giúp bạn duy trì khả năng đánh lái kiểm soát xe",
      explanation: "ABS ngăn ngừa bó cứng bánh xe và trượt bánh để bạn tiếp tục điều khiển tay lái, nhưng không thay thế cho việc giữ khoảng cách an toàn."
    },
    50: {
      question: "Mối nguy hiểm của việc đạp và nhả bàn đạp phanh hơi liên tục (\"fanning\" the brakes) khi đang lái xe là gì?",
      choices: [
        "Làm đầy bình chứa khí nhanh hơn",
        "Làm cạn kiệt áp suất khí trong bình nhanh hơn tốc độ máy nén có thể bơm lại, gây nguy cơ mất phanh hoàn toàn",
        "Giúp làm mát má phanh nhanh chóng"
      ],
      answerText: "Làm cạn kiệt áp suất khí trong bình nhanh hơn tốc độ máy nén có thể bơm lại, gây nguy cơ mất phanh hoàn toàn",
      explanation: "Mỗi lần nhả phanh sẽ xả bớt khí nén; việc nhấp nhả phanh liên tục có thể làm cạn bình khí và khiến phanh lò xo bất ngờ khóa cứng."
    },
    51: {
      question: "Tín hiệu cảnh báo áp suất khí thấp trong xe dùng phanh hơi phải kích hoạt ở mức áp suất khí nào?",
      choices: [
        "Dưới 120 psi",
        "Dưới 10 psi",
        "Trước khi áp suất khí giảm xuống dưới 60 psi (khoảng 55–60 psi)"
      ],
      answerText: "Trước khi áp suất khí giảm xuống dưới 60 psi (khoảng 55–60 psi)",
      explanation: "Theo luật, đèn và còi cảnh báo áp suất khí thấp phải kích hoạt trước khi áp suất trong bình chứa giảm xuống dưới 60 psi."
    },
    52: {
      question: "Nếu đèn hoặc còi cảnh báo áp suất khí thấp bật sáng khi bạn đang lái xe trên đường cao tốc, điều đầu tiên bạn phải làm là gì?",
      choices: [
        "Tấp vào lề đường an toàn và dừng lại ngay lập tức để kiểm tra hệ thống khí",
        "Tiếp tục lái đến đích và sửa chữa sau",
        "Tắt còi cảnh báo để tránh bị phân tâm"
      ],
      answerText: "Tấp vào lề đường an toàn và dừng lại ngay lập tức để kiểm tra hệ thống khí",
      explanation: "Nếu áp suất khí tiếp tục giảm, phanh lò xo sẽ tự động khóa cứng các bánh xe ngay giữa dòng giao thông, vì vậy bạn phải tấp vào lề và dừng an toàn ngay lập tức."
    },
    53: {
      question: "Phanh lò xo (spring brakes) hoạt động như thế nào trong hệ thống phanh hơi?",
      choices: [
        "Áp suất khí liên tục đẩy má phanh ép vào các bánh xe",
        "Các lò xo cơ khí cực mạnh sẽ khóa bánh xe khi mất áp suất khí, và áp suất khí giữ các lò xo nén lại khi xe đang chạy",
        "Chỉ hoạt động khi lái xe lùi"
      ],
      answerText: "Các lò xo cơ khí cực mạnh sẽ khóa bánh xe khi mất áp suất khí, và áp suất khí giữ các lò xo nén lại khi xe đang chạy",
      explanation: "Phanh lò xo sử dụng các lò xo lực mạnh để làm phanh đậu xe và phanh khẩn cấp; nếu áp suất khí giảm quá thấp, lò xo sẽ tự động bung ra và khóa cứng bánh xe."
    },
    54: {
      question: "Phanh lò xo sẽ tự động kích hoạt và khóa cứng bánh xe ở mức áp suất khí xấp xỉ bao nhiêu?",
      choices: [
        "90–100 psi",
        "75–85 psi",
        "20–45 psi"
      ],
      answerText: "20–45 psi",
      explanation: "Khi áp suất khí giảm xuống mức 20–45 psi, van điều khiển phanh đậu xe sẽ tự bật ra và phanh lò xo tự động kích hoạt."
    },
    55: {
      question: "Trong quá trình kiểm tra rò rỉ khí khi đạp phanh (applied air leakage check) trên xe nhà di động đơn lẻ (không kéo rơ-moóc), khi tắt động cơ và giữ bàn đạp phanh trong 1 phút, áp suất khí không được giảm quá:",
      choices: [
        "3 psi trong 1 phút",
        "15 psi trong 1 phút",
        "30 psi trong 1 phút"
      ],
      answerText: "3 psi trong 1 phút",
      explanation: "Đối với xe đơn lẻ trong bài kiểm tra rò rỉ khí khi đạp phanh, độ sụt áp không được vượt quá 3 psi trong 1 phút (và không quá 2 psi mỗi phút khi nhả phanh)."
    },
    56: {
      question: "Trước khi lái xe nhà di động dùng phanh hơi, bình chứa khí phải đạt áp suất tối thiểu bao nhiêu (khi đèn cảnh báo áp suất thấp đã tắt)?",
      choices: [
        "50 psi",
        "Ít nhất 100 psi (dải hoạt động bình thường là 100–125 psi)",
        "30 psi"
      ],
      answerText: "Ít nhất 100 psi (dải hoạt động bình thường là 100–125 psi)",
      explanation: "Hãy đợi cho đến khi áp suất khí đạt dải hoạt động bình thường (100–125 psi) và mọi cảnh báo áp suất thấp đều tắt trước khi nhả phanh đậu xe."
    },
    57: {
      question: "Ưu điểm chính của hệ thống phanh hơi kép (dual air brake system) là gì?",
      choices: [
        "Cho phép xe chạy nhanh gấp đôi",
        "Loại bỏ nhu cầu thay thế má phanh",
        "Tách khí nén thành hai mạch độc lập (chính và phụ) để nếu một mạch bị hỏng, mạch còn lại vẫn có thể giúp dừng xe"
      ],
      answerText: "Tách khí nén thành hai mạch độc lập (chính và phụ) để nếu một mạch bị hỏng, mạch còn lại vẫn có thể giúp dừng xe",
      explanation: "Hệ thống phanh hơi kép sử dụng hai mạch bình chứa và đường ống khí riêng biệt nhằm cung cấp khả năng phanh dự phòng an toàn nếu một mạch bị rò rỉ."
    },
    58: {
      question: "Khi nào bạn nên tránh kéo phanh đậu xe hơi ngay lập tức?",
      choices: [
        "Khi phanh đang rất nóng sau khi xuống dốc dài, vì điều đó có thể làm cong vênh trống phanh hoặc khiến má phanh bị dính chặt",
        "Khi đậu xe trên mặt đất bằng phẳng trong bãi đậu xe",
        "Khi đậu xe qua đêm tại khu cắm trại"
      ],
      answerText: "Khi phanh đang rất nóng sau khi xuống dốc dài, vì điều đó có thể làm cong vênh trống phanh hoặc khiến má phanh bị dính chặt",
      explanation: "Nếu phanh quá nóng, hãy dùng cục chèn bánh xe (wheel chocks) và để phanh nguội trước khi gài phanh đậu xe để tránh làm hỏng trống phanh."
    },
    59: {
      question: "Khi đạp nhả phanh để hạ áp suất khí nhằm kiểm tra cảnh báo áp suất thấp và cơ chế tự bật của phanh lò xo, bạn nên đặt gì ở bánh xe để đảm bảo an toàn?",
      choices: [
        "Cọc tiêu giao thông phía trước xe",
        "Cục chèn bánh xe (wheel chocks)",
        "Không cần gì; chỉ cần chuyển sang số N (Neutral)"
      ],
      answerText: "Cục chèn bánh xe (wheel chocks)",
      explanation: "Luôn chèn bánh xe trước khi nhả phanh đậu xe hoặc kiểm tra hệ thống phanh hơi để ngăn xe bị trôi."
    },
    60: {
      question: "Núm van điều khiển phanh đậu xe cho một chiếc xe đơn lẻ dùng phanh hơi có màu sắc và hình dạng như thế nào?",
      choices: [
        "Màu đỏ, hình bát giác",
        "Màu xanh dương, hình tròn",
        "Màu vàng, hình thoi"
      ],
      answerText: "Màu vàng, hình thoi",
      explanation: "Núm đẩy-kéo màu vàng hình thoi điều khiển phanh đậu xe của xe (kéo ra để gài phanh, đẩy vào để nhả phanh)."
    },
    61: {
      question: "Sự khác biệt chính giữa phanh thủy lực và phanh hơi là gì?",
      choices: [
        "Phanh thủy lực sử dụng dầu phanh cho phản hồi tức thì, trong khi phanh hơi sử dụng khí nén và có một độ trễ phanh nhẹ",
        "Phanh thủy lực chỉ được sử dụng trên rơ-moóc",
        "Phanh hơi không sử dụng guốc phanh hoặc trống phanh"
      ],
      answerText: "Phanh thủy lực sử dụng dầu phanh cho phản hồi tức thì, trong khi phanh hơi sử dụng khí nén và có một độ trễ phanh nhẹ",
      explanation: "Vì dầu phanh không bị nén, phanh thủy lực phản hồi ngay lập tức, còn phanh hơi cần một khoảng thời gian ngắn để áp suất khí truyền trong đường ống."
    },
    62: {
      question: "Nguyên nhân gây ra hiện tượng \"mất lực phanh do quá nhiệt\" (brake fade) là gì?",
      choices: [
        "Lái xe qua vũng nước nông",
        "Tích tụ nhiệt quá mức do phanh liên tục, làm má phanh và trống/đĩa phanh bị mất ma sát",
        "Đổ quá đầy bình dầu phanh"
      ],
      answerText: "Tích tụ nhiệt quá mức do phanh liên tục, làm má phanh và trống/đĩa phanh bị mất ma sát",
      explanation: "Phanh quá nóng làm trống phanh giãn nở và má phanh mất ma sát, dẫn đến giảm hoặc mất hoàn toàn lực dừng xe."
    },
    63: {
      question: "Làm thế nào để thực hiện kỹ thuật \"phanh ngắt quãng\" (snub braking) đúng cách trên dốc xuống đứng?",
      choices: [
        "Rà nhẹ bàn đạp phanh suốt quãng đường xuống dốc",
        "Chuyển về số N (Neutral) và dùng phanh đậu xe",
        "Đi số thấp và đạp phanh dứt khoát để giảm tốc độ xuống khoảng 5 mph dưới tốc độ an toàn, sau đó nhả phanh để phanh nguội, lặp lại khi cần"
      ],
      answerText: "Đi số thấp và đạp phanh dứt khoát để giảm tốc độ xuống khoảng 5 mph dưới tốc độ an toàn, sau đó nhả phanh để phanh nguội, lặp lại khi cần",
      explanation: "Kết hợp đi số thấp với kỹ thuật phanh ngắt quãng giúp ngăn phanh quá nhiệt và bảo toàn áp suất khí nén."
    },
    64: {
      question: "Nếu bạn đang lái xe nhà di động không có ABS và bánh xe bị bó cứng khi phanh khẩn cấp, kỹ thuật \"phanh có kiểm soát\" (controlled braking) là gì?",
      choices: [
        "Đạp phanh mạnh nhất có thể mà không làm bó cứng bánh xe; nếu bánh xe bắt đầu bó cứng, nhả nhẹ rồi đạp lại",
        "Đánh lái gắt qua lại theo hình zíc-zắc",
        "Đạp chân ga để giữ cho bánh xe tiếp tục quay"
      ],
      answerText: "Đạp phanh mạnh nhất có thể mà không làm bó cứng bánh xe; nếu bánh xe bắt đầu bó cứng, nhả nhẹ rồi đạp lại",
      explanation: "Phanh có kiểm soát mang lại quãng đường dừng ngắn nhất đồng thời cho phép bạn duy trì khả năng điều khiển tay lái."
    },
    65: {
      question: "Bạn nên đạp phanh như thế nào khi dừng khẩn cấp trên xe nhà di động có trang bị ABS?",
      choices: [
        "Nhấp nhả bàn đạp phanh liên tục thật nhanh",
        "Đạp và giữ bàn đạp phanh thật chắc và liên tục, để hệ thống ABS ngăn bánh xe bị bó cứng",
        "Kéo phanh đậu xe thay vì dùng phanh chân"
      ],
      answerText: "Đạp và giữ bàn đạp phanh thật chắc và liên tục, để hệ thống ABS ngăn bánh xe bị bó cứng",
      explanation: "Với xe có ABS, không bao giờ nhấp nhả phanh—hãy giữ lực đạp chắc chắn, ổn định lên bàn đạp trong khi đánh lái tránh chướng ngại vật."
    },
    66: {
      question: "Nếu xe nhà di động dùng phanh thủy lực của bạn chạy qua vùng nước sâu và cảm thấy phanh bị yếu, bạn nên làm gì?",
      choices: [
        "Tăng tốc để gió làm khô phanh",
        "Tắt động cơ ngay lập tức",
        "Lái chậm ở số thấp và rà nhẹ bàn đạp phanh để tạo nhiệt làm khô má phanh"
      ],
      answerText: "Lái chậm ở số thấp và rà nhẹ bàn đạp phanh để tạo nhiệt làm khô má phanh",
      explanation: "Rà nhẹ phanh ở tốc độ chậm tạo ra nhiệt ma sát giúp làm khô má phanh bị ướt và khôi phục lực phanh."
    },
    67: {
      question: "Trên xe nhà di động dùng phanh thủy lực, nếu bàn đạp phanh lún gần sát sàn mà xe không giảm tốc, nguyên nhân có thể là gì?",
      choices: [
        "Rò rỉ dầu phanh, mất áp suất thủy lực hoặc hỏng xi-lanh phanh chính (master cylinder)",
        "Lốp trước bị bơm quá căng",
        "Bóng đèn xi-nhan bị cháy"
      ],
      answerText: "Rò rỉ dầu phanh, mất áp suất thủy lực hoặc hỏng xi-lanh phanh chính (master cylinder)",
      explanation: "Bàn đạp bị lún báo hiệu mất áp suất thủy lực; hãy thử nhấp phanh, về số thấp và tìm nơi an toàn để dừng xe ngay lập tức."
    },
    68: {
      question: "Tổng quãng đường dừng xe bao gồm những thành phần nào?",
      choices: [
        "Chỉ quãng đường phanh",
        "Quãng đường nhận biết + quãng đường phản ứng + quãng đường phanh (+ quãng đường độ trễ phanh đối với phanh hơi)",
        "Gấp đôi chiều dài của xe"
      ],
      answerText: "Quãng đường nhận biết + quãng đường phản ứng + quãng đường phanh (+ quãng đường độ trễ phanh đối với phanh hơi)",
      explanation: "Tổng quãng đường dừng xe là tổng khoảng cách xe đi được trong lúc bạn nhìn thấy nguy hiểm, phản ứng, tạo áp suất khí (nếu có) và phanh đến khi dừng hẳn."
    },
    69: {
      question: "Khi tốc độ của xe nhà di động tăng gấp đôi từ 30 mph lên 60 mph, quãng đường phanh của xe tăng lên bao nhiêu lần?",
      choices: [
        "Giữ nguyên không đổi",
        "2 lần",
        "4 lần"
      ],
      answerText: "4 lần",
      explanation: "Động năng tăng theo bình phương tốc độ, vì vậy tăng gấp đôi tốc độ sẽ làm tăng gấp 4 lần quãng đường phanh."
    },
    70: {
      question: "Thao tác nào sau đây là một phần của việc kiểm tra phanh thủy lực trước chuyến đi?",
      choices: [
        "Kiểm tra mức dầu phanh, quan sát gầm xe xem có rò rỉ không và đạp bàn đạp phanh để đảm bảo cảm giác chắc chắn, không bị lún",
        "Chỉ kiểm tra màu sắc của cùm phanh",
        "Châm thêm nước thường vào bình dầu phanh"
      ],
      answerText: "Kiểm tra mức dầu phanh, quan sát gầm xe xem có rò rỉ không và đạp bàn đạp phanh để đảm bảo cảm giác chắc chắn, không bị lún",
      explanation: "Kiểm tra mức dầu, tìm dấu hiệu rò rỉ và thử độ chắc của bàn đạp phanh trước khi lái giúp ngăn ngừa sự cố mất phanh trên đường."
    },
    71: {
      question: "Hiện tượng \"văng đuôi\" (tail swing) ở xe nhà di động cỡ lớn là gì?",
      choices: [
        "Phần đầu xe bị trượt ra ngoài khúc cua",
        "Phần đuôi xe nhô ra phía sau văng rộng ra ngoài theo hướng ngược lại với hướng rẽ",
        "Bánh trước bị rung lắc khi phanh"
      ],
      answerText: "Phần đuôi xe nhô ra phía sau văng rộng ra ngoài theo hướng ngược lại với hướng rẽ",
      explanation: "Xe nhà di động có phần đuôi dài sẽ văng sang trái khi rẽ phải (và ngược lại), có thể va vào cột điện hoặc xe ở làn bên cạnh."
    },
    72: {
      question: "\"Lệch quỹ đạo bánh sau\" (off-tracking) có nghĩa là gì khi rẽ xe nhà di động?",
      choices: [
        "Lái chệch khỏi tuyến đường GPS đã định",
        "Bánh trước đi theo vòng cung hẹp hơn bánh sau",
        "Bánh sau đi theo đường vòng hẹp hơn, sát vào phía trong khúc cua hơn so với bánh trước, dễ có nguy cơ leo lên lề đường"
      ],
      answerText: "Bánh sau đi theo đường vòng hẹp hơn, sát vào phía trong khúc cua hơn so với bánh trước, dễ có nguy cơ leo lên lề đường",
      explanation: "Xe có chiều dài cơ sở lớn có độ lệch quỹ đạo bánh sau đáng kể, khiến bánh sau cắt vào phía trong quỹ đạo của bánh trước."
    },
    73: {
      question: "Cách rẽ phải đúng kỹ thuật bằng xe nhà di động dài 45 feet để vừa không leo lên lề đường vừa ngăn xe nhỏ len vào bên phải là gì?",
      choices: [
        "Giữ phần đuôi xe sát lề phải khi tiến gần giao lộ, tiến đủ xa vào giao lộ rồi mới đánh lái rẽ phải gắt (rẽ kiểu móc khuy - buttonhook turn)",
        "Mở cua rộng sang trái trước khi đến giao lộ, sau đó rẽ phải",
        "Đánh hết lái sang phải ngay khi cản trước vừa chạm góc cua"
      ],
      answerText: "Giữ phần đuôi xe sát lề phải khi tiến gần giao lộ, tiến đủ xa vào giao lộ rồi mới đánh lái rẽ phải gắt (rẽ kiểu móc khuy - buttonhook turn)",
      explanation: "Bám sát bên phải trước khi rẽ và mở cua rộng trong giao lộ (rẽ kiểu buttonhook) giúp ngăn ô tô hoặc xe máy len vào bên phải xe bạn."
    },
    74: {
      question: "Khi lái xe rời khỏi trạm xăng có các cột chắn bảo vệ cạnh trụ bơm, bạn phải chú ý điều gì nhất?",
      choices: [
        "Chỉ chú ý cản trước",
        "Hiện tượng văng đuôi (tail swing) khiến đuôi xe nhà di động quẹt vào cột chắn hoặc trụ bơm ở phía đối diện",
        "Tăng tốc thoát ra càng nhanh càng tốt"
      ],
      answerText: "Hiện tượng văng đuôi (tail swing) khiến đuôi xe nhà di động quẹt vào cột chắn hoặc trụ bơm ở phía đối diện",
      explanation: "Đánh lái quá sớm khi rời khỏi khu vực trụ bơm thường khiến phần đuôi xe văng ngang đập vào trụ bơm hoặc cột chắn bảo vệ."
    },
    75: {
      question: "Khi rẽ trái tại giao lộ có hai làn rẽ trái, bạn nên chọn làn nào?",
      choices: [
        "Luôn chọn làn trong cùng",
        "Bất kỳ làn nào, chạy đè lên cả hai làn",
        "Làn rẽ trái ngoài cùng (bên phải nhất) để chừa không gian cho bánh sau lệch quỹ đạo mà không lấn sang làn trong"
      ],
      answerText: "Làn rẽ trái ngoài cùng (bên phải nhất) để chừa không gian cho bánh sau lệch quỹ đạo mà không lấn sang làn trong",
      explanation: "Sử dụng làn rẽ trái phía ngoài giúp bánh sau của bạn không bị lệch quỹ đạo lấn sang làn của các xe đang rẽ bên trái bạn."
    },
    76: {
      question: "Trước khi bắt đầu rẽ trái hoặc rẽ phải, người lái xe nhà di động nên quan sát gương chiếu hậu bên nào?",
      choices: [
        "Cả hai bên—bên phía rẽ để theo dõi độ lệch quỹ đạo bánh sau, và bên đối diện để theo dõi hiện tượng văng đuôi",
        "Chỉ bên phía bạn sắp rẽ",
        "Không cần nhìn gương; chỉ nhìn thẳng về phía trước"
      ],
      answerText: "Cả hai bên—bên phía rẽ để theo dõi độ lệch quỹ đạo bánh sau, và bên đối diện để theo dõi hiện tượng văng đuôi",
      explanation: "Xe nhà di động cỡ lớn đòi hỏi phải quan sát cả hai gương khi rẽ để theo dõi khoảng cách lề đường/xe len vào ở phía trong và phần đuôi văng ra ở phía ngoài."
    },
    77: {
      question: "Nếu khi đang rẽ phải trong thành phố, bạn thấy bánh sau sắp leo lên lề đường nơi có người đi bộ hoặc cột điện, bạn nên làm gì?",
      choices: [
        "Tăng ga vượt qua khúc cua",
        "Dừng lại ngay lập tức, kiểm tra xung quanh xe và điều chỉnh lại vị trí an toàn thay vì cố chạy leo lên lề",
        "Bấm còi yêu cầu người đi bộ tránh ra"
      ],
      answerText: "Dừng lại ngay lập tức, kiểm tra xung quanh xe và điều chỉnh lại vị trí an toàn thay vì cố chạy leo lên lề",
      explanation: "Cố lái xe nhà di động leo qua lề đường có thể gây nổ lốp, hỏng hệ thống treo hoặc va chạm vào cột điện và người đi bộ."
    },
    78: {
      question: "Tại sao bạn nên tránh đánh lái sang trái lấn vào làn bên cạnh trước khi rẽ phải (kiểu rẽ \"jug-handle\")?",
      choices: [
        "Vì hành động này vi phạm luật bật đèn xi-nhan",
        "Vì nó làm tay lái nặng hơn",
        "Vì người lái phía sau có thể tưởng bạn đang rẽ trái và cố vượt lên bên phải bạn, gây va chạm khi bạn rẽ phải"
      ],
      answerText: "Vì người lái phía sau có thể tưởng bạn đang rẽ trái và cố vượt lên bên phải bạn, gây va chạm khi bạn rẽ phải",
      explanation: "Tạo khoảng trống bên phải trước khi rẽ sẽ khiến các xe nhỏ len vào điểm mù của bạn đúng lúc bạn đánh lái rẽ phải."
    },
    79: {
      question: "Bạn nên bật đèn xi-nhan trước bao lâu hoặc bao xa khi rẽ hoặc chuyển làn?",
      choices: [
        "Ít nhất 100 feet trước khi rẽ (hoặc khoảng 5 giây trên đường cao tốc)",
        "Đúng ngay khoảnh khắc bạn xoay vô-lăng",
        "Chỉ khi có cảnh sát ở gần"
      ],
      answerText: "Ít nhất 100 feet trước khi rẽ (hoặc khoảng 5 giây trên đường cao tốc)",
      explanation: "Luật California yêu cầu bật tín hiệu rẽ ít nhất 100 feet trước khi rẽ, và bạn nên bật sớm hơn nữa (khoảng 5 giây) khi chuyển làn trên đường cao tốc."
    },
    80: {
      question: "Vào cua quá nhanh trên xe nhà di động có trọng tâm cao sẽ tạo ra nguy cơ lớn nhất là gì?",
      choices: [
        "Máy điều hòa trên nóc bị tắt",
        "Mất ổn định và bị lật xe",
        "Hết nhiên liệu"
      ],
      answerText: "Mất ổn định và bị lật xe",
      explanation: "Vì xe nhà di động cao và nặng, hãy luôn giảm tốc độ trước khi vào cua thay vì phanh gấp giữa khúc cua."
    },
    81: {
      question: "Quy tắc số một trước khi lùi một chiếc xe nhà di động cỡ lớn là gì?",
      choices: [
        "Mở lớn radio để nghe tiếng động cơ rõ hơn",
        "Bật đèn pha chiếu xa",
        "Xuống xe kiểm tra khu vực phía sau và phía trên xe (G.O.A.L. — Get Out And Look) và nhờ người quan sát (spotter)"
      ],
      answerText: "Xuống xe kiểm tra khu vực phía sau và phía trên xe (G.O.A.L. — Get Out And Look) và nhờ người quan sát (spotter)",
      explanation: "Ngay cả khi có camera lùi, bạn vẫn có thể bỏ sót điểm mù và vật cản trên cao; xuống xe quan sát và dùng người hướng dẫn là biện pháp an toàn nhất."
    },
    82: {
      question: "Người quan sát (spotter) nên đứng ở đâu khi hướng dẫn bạn lùi xe nhà di động?",
      choices: [
        "Ở vị trí mà bạn luôn nhìn thấy họ rõ ràng qua gương chiếu hậu bên hông (thường ở gần phía sau bên phía người lái)",
        "Ngay chính giữa phía sau đuôi xe nhà di động trong điểm mù của bạn",
        "Ngồi bên trong xe nhà di động"
      ],
      answerText: "Ở vị trí mà bạn luôn nhìn thấy họ rõ ràng qua gương chiếu hậu bên hông (thường ở gần phía sau bên phía người lái)",
      explanation: "Người quan sát tuyệt đối không được đứng trực tiếp phía sau xe ngoài tầm nhìn; họ nên đứng lệch sang một bên để duy trì liên lạc qua gương liên tục."
    },
    83: {
      question: "Nếu bạn đột nhiên mất dấu người quan sát trong gương khi đang lùi xe, bạn phải làm gì?",
      choices: [
        "Tiếp tục lùi chậm cho đến khi họ bước lại vào tầm nhìn",
        "Dừng lại ngay lập tức cho đến khi bạn nhìn thấy người quan sát hoặc liên lạc rõ ràng trở lại",
        "Nhấn giữ còi và tiếp tục lùi"
      ],
      answerText: "Dừng lại ngay lập tức cho đến khi bạn nhìn thấy người quan sát hoặc liên lạc rõ ràng trở lại",
      explanation: "Nếu bạn không nhìn thấy người quan sát, hãy dừng xe ngay lập tức để tránh gây va chạm hoặc thương tích."
    },
    84: {
      question: "Tại sao lùi xe vào chỗ đậu từ phía bên người lái (sight-side backing) lại an toàn hơn so với phía bên hành khách?",
      choices: [
        "Vì vô-lăng quay nhẹ hơn",
        "Vì tiêu tốn ít nhiên liệu hơn",
        "Vì người lái có tầm nhìn rõ ràng hơn nhiều về hướng đi và đuôi xe qua cửa sổ và gương bên lái so với phía hành khách có nhiều điểm mù"
      ],
      answerText: "Vì người lái có tầm nhìn rõ ràng hơn nhiều về hướng đi và đuôi xe qua cửa sổ và gương bên lái so với phía hành khách có nhiều điểm mù",
      explanation: "Lùi xe về phía tầm nhìn (bên người lái) giúp giảm đáng kể điểm mù so với lùi về phía điểm mù (bên hành khách)."
    },
    85: {
      question: "Lợi ích và lưu ý khi sử dụng gương chiếu hậu cầu lồi (convex mirrors) là gì?",
      choices: [
        "Chúng cung cấp góc nhìn rộng hơn để giảm điểm mù, nhưng vật thể trông nhỏ hơn và xa hơn so với thực tế",
        "Chúng thay thế hoàn toàn gương phẳng bên hông mà không cần điều chỉnh",
        "Chúng làm vật thể trông lớn hơn và gần hơn so với thực tế"
      ],
      answerText: "Chúng cung cấp góc nhìn rộng hơn để giảm điểm mù, nhưng vật thể trông nhỏ hơn và xa hơn so với thực tế",
      explanation: "Gương cầu lồi giúp xóa điểm mù, nhưng vì chúng làm sai lệch khoảng cách nên hãy luôn đối chiếu lại với gương phẳng."
    },
    86: {
      question: "Tại sao bạn nên hạ kính cửa sổ bên người lái và tắt radio khi lùi xe nhà di động?",
      choices: [
        "Để thông thoáng khoang lái",
        "Để bạn có thể nghe rõ tiếng hô cảnh báo của người quan sát, tiếng còi hoặc tiếng va quẹt",
        "Để nhìn đèn hậu rõ hơn"
      ],
      answerText: "Để bạn có thể nghe rõ tiếng hô cảnh báo của người quan sát, tiếng còi hoặc tiếng va quẹt",
      explanation: "Loại bỏ tiếng ồn bên trong xe và mở cửa sổ giúp bạn nghe thấy các tín hiệu cảnh báo ngay lập tức khi đang lùi."
    },
    87: {
      question: "Trước khi bắt đầu lùi xe nhà di động, bạn nên thống nhất điều gì với người quan sát?",
      choices: [
        "Mấy giờ sẽ ăn tối",
        "Không cần gì; cứ đoán ý họ",
        "Các tín hiệu tay rõ ràng, thống nhất (dừng lại, rẽ trái, rẽ phải, tiếp tục lùi), đặc biệt là tín hiệu \"dừng lại\""
      ],
      answerText: "Các tín hiệu tay rõ ràng, thống nhất (dừng lại, rẽ trái, rẽ phải, tiếp tục lùi), đặc biệt là tín hiệu \"dừng lại\"",
      explanation: "Hiểu lầm tín hiệu tay giữa người lái và người quan sát là nguyên nhân phổ biến gây tai nạn khi lùi xe."
    },
    88: {
      question: "Bạn nên lùi một chiếc xe nhà di động dài 45 feet vào vị trí cắm trại với tốc độ bao nhiêu?",
      choices: [
        "Chậm nhất có thể (bò từng chút một) và luôn sẵn sàng phanh ngay lập tức",
        "Khoảng 15–20 mph để vào bãi nhanh chóng",
        "Đạp ga từng nhịp ngắn"
      ],
      answerText: "Chậm nhất có thể (bò từng chút một) và luôn sẵn sàng phanh ngay lập tức",
      explanation: "Lùi xe cực chậm giúp bạn có đủ thời gian điều chỉnh tay lái và dừng lại trước khi chạm vào bất kỳ vật cản nào."
    },
    89: {
      question: "Những khu vực nào xung quanh xe nhà di động được coi là điểm mù (No-Zones)?",
      choices: [
        "Chỉ ngay phía trước kính chắn gió",
        "Ngay phía sau xe, dọc theo hai bên hông bên dưới gương chiếu hậu và ngay sát phía trước cản trước",
        "Không có điểm mù nếu xe có camera lùi"
      ],
      answerText: "Ngay phía sau xe, dọc theo hai bên hông bên dưới gương chiếu hậu và ngay sát phía trước cản trước",
      explanation: "Xe nhà di động cỡ lớn có các vùng điểm mù (No-Zones) rất rộng ở phía trước, phía sau và hai bên hông, đòi hỏi phải đặc biệt cảnh giác với người đi bộ và xe nhỏ."
    },
    90: {
      question: "Gương chiếu hậu phẳng bên hông trên xe nhà di động nên được điều chỉnh như thế nào cho đúng?",
      choices: [
        "Sao cho thân xe nhà di động chiếm một nửa mặt gương",
        "Sao cho chủ yếu nhìn thấy bầu trời",
        "Sao cho chỉ nhìn thấy một dải hẹp phần hông xe (khoảng 10–15%) làm điểm mốc, tối đa hóa tầm nhìn các làn bên cạnh và phía sau"
      ],
      answerText: "Sao cho chỉ nhìn thấy một dải hẹp phần hông xe (khoảng 10–15%) làm điểm mốc, tối đa hóa tầm nhìn các làn bên cạnh và phía sau",
      explanation: "Chỉ để lộ mép thân xe RV giúp tạo mốc ước lượng khoảng cách trong khi dành phần lớn diện tích gương để quan sát giao thông ở các làn kế bên."
    },
    91: {
      question: "Trước khi lái xe nhà di động xuống một con dốc dài và đứng, bạn nên chuẩn bị như thế nào ở đỉnh dốc?",
      choices: [
        "Giảm tốc độ và về số thấp trước khi bắt đầu xuống dốc",
        "Đợi xe tăng tốc đến nửa dốc rồi mới về số thấp",
        "Chuyển sang số N (Neutral) để tiết kiệm nhiên liệu"
      ],
      answerText: "Giảm tốc độ và về số thấp trước khi bắt đầu xuống dốc",
      explanation: "Luôn chọn số thấp ngay tại đỉnh dốc; khi xe đã trôi nhanh trên dốc xuống, việc về số thấp sẽ rất khó khăn và có thể làm hỏng hộp số."
    },
    92: {
      question: "Tại sao bạn tuyệt đối không được thả trôi ở số N (Neutral) khi lái xe nhà di động xuống dốc?",
      choices: [
        "Vì điều đó làm máy điều hòa ngừng làm mát",
        "Vì bạn mất lực hãm bằng động cơ, dồn toàn bộ tải trọng lên phanh chính và gây nguy cơ quá nhiệt hoặc mất phanh",
        "Vì việc đó chỉ bất hợp pháp vào ban đêm"
      ],
      answerText: "Vì bạn mất lực hãm bằng động cơ, dồn toàn bộ tải trọng lên phanh chính và gây nguy cơ quá nhiệt hoặc mất phanh",
      explanation: "Thả trôi xuống dốc ở số N là hành vi phạm luật và cực kỳ nguy hiểm vì xe RV nặng sẽ tăng tốc rất nhanh và làm cháy/quá nhiệt phanh."
    },
    93: {
      question: "Quy tắc chung để chọn số phù hợp khi xuống một con dốc đứng là gì?",
      choices: [
        "Luôn sử dụng số cao nhất",
        "Sử dụng cùng số với các xe du lịch chạy phía sau bạn",
        "Nhìn chung sử dụng cùng số mà bạn cần để leo lên một con dốc có độ dốc tương đương (hoặc thấp hơn một số)"
      ],
      answerText: "Nhìn chung sử dụng cùng số mà bạn cần để leo lên một con dốc có độ dốc tương đương (hoặc thấp hơn một số)",
      explanation: "Quy tắc tiêu chuẩn cho xe nặng khi xuống dốc là dùng đúng số đã dùng để leo dốc đó, hoặc thấp hơn một số."
    },
    94: {
      question: "Các thiết bị phanh phụ trợ như phanh khí xả (exhaust brake) hoặc bộ hãm động cơ (engine retarder) hỗ trợ thế nào khi xuống dốc?",
      choices: [
        "Chúng sử dụng lực cản của động cơ để làm chậm xe, giảm việc sử dụng phanh chính và ngăn phanh bị quá nhiệt",
        "Chúng làm tăng áp suất lốp xe",
        "Chúng tăng công suất động cơ để vượt xe"
      ],
      answerText: "Chúng sử dụng lực cản của động cơ để làm chậm xe, giảm việc sử dụng phanh chính và ngăn phanh bị quá nhiệt",
      explanation: "Phanh động cơ và phanh khí xả giúp kiểm soát tốc độ xuống dốc mà không làm nóng phanh chính, nhưng nên tắt chúng trên đường rất trơn trượt (băng/tuyết) để tránh trượt bánh."
    },
    95: {
      question: "Mục đích của đường lánh nạn (runaway truck ramp / escape ramp) là gì?",
      choices: [
        "Khu vực dã ngoại và dừng nghỉ ngắm cảnh",
        "Đường dốc khẩn cấp rải sỏi hoặc cát được thiết kế để giảm tốc và dừng an toàn các xe nặng bị mất phanh",
        "Khu vực quay đầu xe trên đường cao tốc"
      ],
      answerText: "Đường dốc khẩn cấp rải sỏi hoặc cát được thiết kế để giảm tốc và dừng an toàn các xe nặng bị mất phanh",
      explanation: "Đường lánh nạn được thiết kế chuyên biệt để dừng các xe mất kiểm soát an toàn; không bao giờ đậu xe trong hoặc chắn lối vào đường lánh nạn."
    },
    96: {
      question: "Nếu bạn đang lái xe nhà di động chạy chậm lên đường núi hai làn xe và có từ 5 xe trở lên xếp hàng phía sau bạn, luật California yêu cầu gì?",
      choices: [
        "Tiếp tục lái bình thường và phớt lờ các xe phía sau",
        "Dừng lại giữa làn đường để các xe khác vượt qua vạch liền",
        "Tấp vào khu vực tránh xe (turnout) chỉ định bất cứ khi nào an toàn để nhường cho các xe phía sau vượt lên"
      ],
      answerText: "Tấp vào khu vực tránh xe (turnout) chỉ định bất cứ khi nào an toàn để nhường cho các xe phía sau vượt lên",
      explanation: "Theo Bộ luật Giao thông California (CVC 21656), xe chạy chậm có từ 5 xe trở lên bám theo trên đường cao tốc hai làn phải sử dụng các điểm tránh xe (turnout) bất cứ khi nào an toàn."
    },
    97: {
      question: "Nếu động cơ xe nhà di động bắt đầu quá nhiệt khi đang leo dốc đứng, bạn nên làm gì?",
      choices: [
        "Tấp vào lề đường an toàn, để động cơ chạy không tải một lúc (hoặc tắt điều hòa và bật sưởi để giúp tản nhiệt), và tuyệt đối không mở nắp két nước khi đang nóng",
        "Mở nắp két nước ngay lập tức và đổ nước lạnh vào",
        "Đạp ga mạnh hơn để nước làm mát tuần hoàn nhanh hơn"
      ],
      answerText: "Tấp vào lề đường an toàn, để động cơ chạy không tải một lúc (hoặc tắt điều hòa và bật sưởi để giúp tản nhiệt), và tuyệt đối không mở nắp két nước khi đang nóng",
      explanation: "Mở nắp két nước đang nóng có thể làm nước làm mát sôi và hơi nước áp suất cao phun ra gây bỏng nặng."
    },
    98: {
      question: "Trên đường núi rất hẹp nơi hai xe không thể tránh nhau, nếu xe nhà di động của bạn đang đi xuống dốc và gặp một xe đang đi lên dốc, nhìn chung ai nên nhường đường?",
      choices: [
        "Xe đi lên dốc luôn phải lùi lại",
        "Nhìn chung, xe đi xuống dốc nên nhường cho xe đi lên dốc (trừ khi xe lên dốc ở gần chỗ tránh hơn nhiều), vì khởi hành lại khi đang lên dốc khó hơn",
        "Cả hai xe dừng lại chờ cho đến khi bên kia bỏ cuộc"
      ],
      answerText: "Nhìn chung, xe đi xuống dốc nên nhường cho xe đi lên dốc (trừ khi xe lên dốc ở gần chỗ tránh hơn nhiều), vì khởi hành lại khi đang lên dốc khó hơn",
      explanation: "Xe đang lên dốc có nguy cơ bị trôi lùi cao hơn khi phải dừng lại và khởi hành tiếp trên dốc đứng, do đó xe xuống dốc thường nhường đường."
    },
    99: {
      question: "Nếu bạn ngửi thấy mùi khét hoặc thấy khói bốc ra từ bánh xe khi đang xuống dốc, bạn nên làm gì?",
      choices: [
        "Tiếp tục lái xuống hết dốc rồi kiểm tra sau",
        "Dội nước lạnh ngay lập tức vào moay-ơ bánh xe",
        "Tấp vào nơi an toàn dừng lại ngay lập tức (hoặc vào đường lánh nạn nếu mất phanh) và để phanh nguội hoàn toàn trước khi đi tiếp"
      ],
      answerText: "Tấp vào nơi an toàn dừng lại ngay lập tức (hoặc vào đường lánh nạn nếu mất phanh) và để phanh nguội hoàn toàn trước khi đi tiếp",
      explanation: "Mùi khét hoặc khói báo hiệu phanh đã quá nhiệt và sắp mất tác dụng. Không bao giờ dội nước lạnh lên phanh nóng vì có thể làm nứt trống hoặc đĩa phanh."
    },
    100: {
      question: "Biển cảnh báo xuống dốc ghi \"6% Grade - 5 Miles\" (Độ dốc 6% - Dài 5 dặm) có nghĩa là gì?",
      choices: [
        "Có một đoạn dốc xuống liên tục với độ dốc 6% kéo dài trong 5 dặm tới; hãy giảm tốc độ và chuyển sang số thấp",
        "Giới hạn tốc độ tối đa là 65 mph",
        "Có trạm xăng cách 6 dặm phía trước"
      ],
      answerText: "Có một đoạn dốc xuống liên tục với độ dốc 6% kéo dài trong 5 dặm tới; hãy giảm tốc độ và chuyển sang số thấp",
      explanation: "Độ dốc 6% kéo dài 5 dặm là một con dốc đứng và dài đối với xe nhà di động 40–45 feet, đòi hỏi phải về số thấp trước khi bắt đầu xuống dốc."
    },
    101: {
      question: "Tại sao xe nhà di động dài 40–45 feet bị ảnh hưởng bởi gió ngang (crosswinds) nhiều hơn nhiều so với xe du lịch thông thường?",
      choices: [
        "Vì xe nhà di động có động cơ nhỏ hơn",
        "Vì xe nhà di động có thành xe lớn, cao và phẳng hoạt động như một cánh buồm hứng các cơn gió giật mạnh",
        "Vì xe nhà di động có nhiều bánh xe hơn"
      ],
      answerText: "Vì xe nhà di động có thành xe lớn, cao và phẳng hoạt động như một cánh buồm hứng các cơn gió giật mạnh",
      explanation: "Thân xe cao và dài của xe nhà di động rất dễ bị gió ngang tác động, có thể đẩy xe chệch khỏi làn đường."
    },
    102: {
      question: "Những cơn gió ngang mạnh và bất ngờ dễ xảy ra nhất ở đâu khi lái xe nhà di động?",
      choices: [
        "Bên trong hầm gửi xe ngầm",
        "Trong các khu phố đông đúc có nhà cao tầng che chắn",
        "Trên cầu cao, lối ra khỏi đường hầm, đèo núi và các khu vực trống trải rộng lớn"
      ],
      answerText: "Trên cầu cao, lối ra khỏi đường hầm, đèo núi và các khu vực trống trải rộng lớn",
      explanation: "Khi đi ra khỏi vật chắn gió như đường hầm hoặc băng qua cầu cao, đèo núi trống trải, xe nhà di động có thể chịu gió ngang mạnh bất ngờ."
    },
    103: {
      question: "Khi một chiếc xe đầu kéo cỡ lớn (18 bánh) vượt qua hoặc chạy ngược chiều lại gần xe nhà di động của bạn, luồng gió xoáy (buffeting) tác động như thế nào?",
      choices: [
        "Áp suất không khí ban đầu đẩy đầu xe nhà di động ra xa, tiếp theo là lực hút kéo xe về phía xe tải khi nó chạy ngang qua",
        "Không có lực gió đáng kể nào xảy ra",
        "Làm xe nhà di động dừng lại ngay lập tức"
      ],
      answerText: "Áp suất không khí ban đầu đẩy đầu xe nhà di động ra xa, tiếp theo là lực hút kéo xe về phía xe tải khi nó chạy ngang qua",
      explanation: "Hãy giữ chắc tay lái bằng cả hai tay, giảm nhẹ tốc độ và giữ xe hơi lệch về phía bên phải làn đường để tối đa hóa khoảng cách an toàn bên hông."
    },
    104: {
      question: "Nếu gió giật mạnh đến mức bạn không thể giữ xe nhà di động đi an toàn trong làn đường, bạn nên làm gì?",
      choices: [
        "Tăng tốc để thoát khỏi khu vực có gió càng nhanh càng tốt",
        "Giảm tốc độ an toàn và tấp vào bãi đậu xe an toàn tránh xa dòng xe cộ, cây cối và biển hiệu lớn cho đến khi gió dịu xuống",
        "Mở tất cả cửa sổ để gió thổi xuyên qua"
      ],
      answerText: "Giảm tốc độ an toàn và tấp vào bãi đậu xe an toàn tránh xa dòng xe cộ, cây cối và biển hiệu lớn cho đến khi gió dịu xuống",
      explanation: "Dừng chờ cơn gió giật mạnh đi qua ở nơi an toàn (hướng đầu xe đón gió nếu có thể) an toàn hơn nhiều so với việc cố chống chọi gió lớn trên đường cao tốc."
    },
    105: {
      question: "Hiện tượng trượt nước (hydroplaning) dễ xảy ra nhất khi nào?",
      choices: [
        "Khi lái chậm hơn 15 mph trên mặt đường khô",
        "Khi đậu xe trên đường sỏi",
        "Khi lái quá nhanh trên mặt đường đọng nước, khiến lốp xe nổi lên trên lớp nước và mất độ bám đường"
      ],
      answerText: "Khi lái quá nhanh trên mặt đường đọng nước, khiến lốp xe nổi lên trên lớp nước và mất độ bám đường",
      explanation: "Mặt đường trơn trượt nhất khi trời mới bắt đầu mưa và nước hòa lẫn với dầu nhớt, bụi bẩn; hãy giảm tốc độ và tránh phanh gấp."
    },
    106: {
      question: "Nếu xe nhà di động bắt đầu bị trượt nước (hydroplane) trong trời mưa lớn, bạn nên làm gì?",
      choices: [
        "Từ từ nhả chân ga, giữ thẳng vô-lăng và tránh phanh gấp cho đến khi lốp xe lấy lại độ bám đường",
        "Đạp phanh thật mạnh hết cỡ",
        "Đánh lái gắt sang trái và sang phải"
      ],
      answerText: "Từ từ nhả chân ga, giữ thẳng vô-lăng và tránh phanh gấp cho đến khi lốp xe lấy lại độ bám đường",
      explanation: "Phanh gấp hoặc đánh lái đột ngột khi đang trượt nước có thể khiến xe bị văng trượt hoặc mất kiểm soát."
    },
    107: {
      question: "Khi lái xe nhà di động trong sương mù dày đặc, bạn nên sử dụng loại đèn pha nào?",
      choices: [
        "Đèn pha chiếu xa (high beams)",
        "Đèn pha chiếu gần (low beams) và đèn sương mù (nếu có)",
        "Tắt hết đèn pha và bật đèn cảnh báo nguy hiểm liên tục khi lái"
      ],
      answerText: "Đèn pha chiếu gần (low beams) và đèn sương mù (nếu có)",
      explanation: "Đèn chiếu xa sẽ phản xạ ngược lại từ các hạt sương mù gây chói mắt bạn; đèn chiếu gần chiếu sáng mặt đường hiệu quả hơn nhiều."
    },
    108: {
      question: "Trong điều kiện đường có tuyết hoặc băng tại California, luật pháp có thể yêu cầu trang bị gì trên xe nhà di động của bạn?",
      choices: [
        "Đèn nhấp nháy màu đỏ trên nóc xe",
        "Tháo bỏ gương chiếu hậu bên hông",
        "Lắp xích chống trượt cho lốp xe (tire chains) theo đúng yêu cầu kiểm soát xích của Caltrans được niêm yết"
      ],
      answerText: "Lắp xích chống trượt cho lốp xe (tire chains) theo đúng yêu cầu kiểm soát xích của Caltrans được niêm yết",
      explanation: "Tại các khu vực núi có tuyết ở California, xe nhà di động phải mang theo và lắp xích lốp theo các mức kiểm soát xích R-1, R-2 hoặc R-3 được niêm yết."
    },
    109: {
      question: "Thực hành nào được khuyến nghị khi lái xe nhà di động trong trời mưa lớn?",
      choices: [
        "Giảm tốc độ, tăng gấp đôi khoảng cách theo sau và bật đèn pha",
        "Bật hệ thống kiểm soát hành trình (cruise control) để giữ tốc độ ổn định",
        "Chạy bám sát phía sau một chiếc xe tải lớn để tránh mưa"
      ],
      answerText: "Giảm tốc độ, tăng gấp đôi khoảng cách theo sau và bật đèn pha",
      explanation: "Không bao giờ dùng cruise control trên đường ướt, có băng hoặc tuyết vì hệ thống có thể khiến xe tăng tốc bất ngờ nếu lốp bị mất độ bám."
    },
    110: {
      question: "Tại sao cầu và cầu vượt đóng băng sớm hơn mặt đường thông thường khi trời lạnh?",
      choices: [
        "Vì chúng được trải bằng loại nhựa đường đặc biệt",
        "Vì không khí lạnh lưu thông cả bên trên lẫn bên dưới mặt cầu, khiến băng hình thành sớm hơn",
        "Vì chúng không có đèn đường"
      ],
      answerText: "Vì không khí lạnh lưu thông cả bên trên lẫn bên dưới mặt cầu, khiến băng hình thành sớm hơn",
      explanation: "Hãy đặc biệt cảnh giác với băng đen (black ice) trên cầu và cầu vượt bất cứ khi nào nhiệt độ xuống gần mức đóng băng."
    },
    111: {
      question: "Quy tắc khoảng cách theo sau an toàn tối thiểu cho xe nhà di động cỡ lớn dài 40–45 feet khi chạy dưới 40 mph là gì?",
      choices: [
        "1 giây",
        "2 giây, giống như xe du lịch",
        "Ít nhất 1 giây cho mỗi 10 feet chiều dài xe (khoảng 4–5 giây)"
      ],
      answerText: "Ít nhất 1 giây cho mỗi 10 feet chiều dài xe (khoảng 4–5 giây)",
      explanation: "Xe dài 40–45 feet cần khoảng cách theo sau ít nhất 4–5 giây khi chạy dưới 40 mph, cộng thêm 1 giây nữa khi chạy trên 40 mph."
    },
    112: {
      question: "Khi lái xe nhà di động dài 45 feet ở tốc độ 55 mph trên đường khô, bạn nên duy trì khoảng cách theo sau tối thiểu là bao nhiêu?",
      choices: [
        "Ít nhất 5–6 giây trở lên",
        "2 giây",
        "3 giây"
      ],
      answerText: "Ít nhất 5–6 giây trở lên",
      explanation: "Với chiều dài 45 feet (4.5–5 giây) cộng thêm 1 giây cho tốc độ trên 40 mph, hãy duy trì khoảng cách theo sau ít nhất 5–6 giây."
    },
    113: {
      question: "Khi vượt một chiếc xe tải lớn trên đường cao tốc bằng xe nhà di động, khi nào thì an toàn để quay trở lại làn đường ban đầu?",
      choices: [
        "Ngay khi cản trước của bạn vừa vượt qua cản trước của xe tải 1 foot",
        "Khi bạn nhìn thấy rõ cả hai đèn pha của xe tải đó trong gương chiếu hậu bên hông của mình",
        "Khi xe tải bấm còi báo hiệu cho bạn"
      ],
      answerText: "Khi bạn nhìn thấy rõ cả hai đèn pha của xe tải đó trong gương chiếu hậu bên hông của mình",
      explanation: "Nhìn thấy cả hai đèn pha của xe bị vượt trong gương chiếu hậu xác nhận rằng đã có khoảng cách an toàn trước khi nhập lại làn."
    },
    114: {
      question: "Khi một xe khác đang vượt xe nhà di động của bạn, bạn nên làm gì?",
      choices: [
        "Tăng tốc để ngăn họ vượt",
        "Nháy đèn pha chiếu xa vào họ",
        "Giữ tốc độ ổn định hoặc giảm nhẹ tốc độ và đi sát về bên phải làn đường để họ vượt an toàn"
      ],
      answerText: "Giữ tốc độ ổn định hoặc giảm nhẹ tốc độ và đi sát về bên phải làn đường để họ vượt an toàn",
      explanation: "Tạo điều kiện cho xe đang vượt hoàn thành thao tác nhanh chóng giúp giảm nguy cơ va chạm đối đầu hoặc va quẹt hông."
    },
    115: {
      question: "Tại sao việc quan sát trước 12–15 giây (khoảng 1/4 dặm trên đường cao tốc) lại đặc biệt quan trọng đối với người lái xe nhà di động?",
      choices: [
        "Giúp bạn phát hiện sớm mối nguy hiểm để giảm tốc hoặc chuyển làn êm ái, vì xe nặng cần quãng đường dừng rất dài",
        "Để bạn có thể đọc các biển quảng cáo nhà hàng",
        "Để tiết kiệm điện đèn pha"
      ],
      answerText: "Giúp bạn phát hiện sớm mối nguy hiểm để giảm tốc hoặc chuyển làn êm ái, vì xe nặng cần quãng đường dừng rất dài",
      explanation: "Quan sát trước 12–15 giây giúp tránh phải phanh gấp hoặc đánh lái đột ngột trên một chiếc xe nhà di động nặng."
    },
    116: {
      question: "Bạn nên làm gì trước khi chuyển làn trên đường cao tốc bằng xe nhà di động dài 45 feet?",
      choices: [
        "Đánh lái sang làn kế bên ngay lập tức rồi mới bật xi-nhan",
        "Bật xi-nhan từ sớm, kiểm tra cả gương phẳng lẫn gương cầu lồi, kiểm tra điểm mù và di chuyển chậm rãi, êm ái sang làn mới",
        "Bấm còi liên tục trong khi chuyển làn"
      ],
      answerText: "Bật xi-nhan từ sớm, kiểm tra cả gương phẳng lẫn gương cầu lồi, kiểm tra điểm mù và di chuyển chậm rãi, êm ái sang làn mới",
      explanation: "Xe nhà di động dài 45 feet cần khoảng trống lớn ở làn bên cạnh và tín hiệu sớm để các tài xế xung quanh nhận biết ý định của bạn."
    },
    117: {
      question: "Tại sao chạy bám đuôi (tailgating) đặc biệt nguy hiểm khi lái xe nhà di động?",
      choices: [
        "Làm máy điều hòa hoạt động vất vả hơn",
        "Làm bánh sau quay nhanh hơn",
        "Che khuất tầm nhìn phía trước của bạn và không đủ quãng đường dừng nếu xe phía trước phanh đột ngột"
      ],
      answerText: "Che khuất tầm nhìn phía trước của bạn và không đủ quãng đường dừng nếu xe phía trước phanh đột ngột",
      explanation: "Xe nhà di động nặng cần quãng đường dừng dài hơn nhiều so với xe hơi; chạy bám đuôi làm tăng đáng kể nguy cơ va chạm từ phía sau nghiêm trọng."
    },
    118: {
      question: "Trên đường cao tốc nhiều làn có biển báo \"Xe chạy chậm đi làn phải\" (Slower Traffic Keep Right), xe nhà di động chạy chậm hơn nên đi ở làn nào?",
      choices: [
        "Làn ngoài cùng bên phải",
        "Luôn đi ở làn ngoài cùng bên trái",
        "Chạy đè lên vạch kẻ làn đường"
      ],
      answerText: "Làn ngoài cùng bên phải",
      explanation: "Xe chạy chậm và xe cỡ lớn nên đi ở làn bên phải để các xe nhanh hơn có thể vượt an toàn ở bên trái."
    },
    119: {
      question: "Khi tiến gần khu vực nhập làn đường cao tốc nơi các xe đang tăng tốc đi vào từ đường dẫn (on-ramp), bạn nên làm gì?",
      choices: [
        "Tăng tốc để khép khoảng trống khiến họ không thể nhập vào",
        "Nếu an toàn, chuyển sang một làn bên trái để nhường chỗ, hoặc điều chỉnh tốc độ để họ nhập làn êm ái",
        "Dừng hẳn lại trên đường cao tốc"
      ],
      answerText: "Nếu an toàn, chuyển sang một làn bên trái để nhường chỗ, hoặc điều chỉnh tốc độ để họ nhập làn êm ái",
      explanation: "Tạo khoảng trống cho xe nhập làn giúp tránh va quẹt bên hông và phanh gấp tại các lối vào đường cao tốc."
    },
    120: {
      question: "Tại sao bạn không được lái xe vào làn Carpool / HOV nếu xe nhà di động của bạn đang kéo theo rơ-moóc?",
      choices: [
        "Vì mặt đường làn HOV quá mềm",
        "Vì đèn pha bị cấm sử dụng trong làn HOV",
        "Vì luật California giới hạn các xe kéo rơ-moóc chỉ được đi ở các làn bên phải chỉ định (và tốc độ tối đa 55 mph), cấm đi vào làn ngoài cùng bên trái"
      ],
      answerText: "Vì luật California giới hạn các xe kéo rơ-moóc chỉ được đi ở các làn bên phải chỉ định (và tốc độ tối đa 55 mph), cấm đi vào làn ngoài cùng bên trái",
      explanation: "Tại California, bất kỳ xe nào kéo rơ-moóc đều bị giới hạn tốc độ 55 mph và phải đi ở các làn bên phải chỉ định, không được vào làn ngoài cùng bên trái hay làn HOV."
    },
    121: {
      question: "Thời điểm tốt nhất để kiểm tra áp suất lốp xe nhà di động là khi nào?",
      choices: [
        "Khi lốp còn nguội, trước khi lái xe hoặc sau khi đã đậu ít nhất 3 giờ",
        "Ngay sau khi lái ở tốc độ cao tốc trong 2 giờ",
        "Trong lúc đổ xăng giữa hành trình"
      ],
      answerText: "Khi lốp còn nguội, trước khi lái xe hoặc sau khi đã đậu ít nhất 3 giờ",
      explanation: "Việc lái xe làm nóng lốp và tạm thời tăng áp suất hơi; thông số áp suất của nhà sản xuất được quy định cho lốp nguội."
    },
    122: {
      question: "Nếu một lốp trước trên xe nhà di động bất ngờ bị nổ khi đang lái, điều đầu tiên bạn nên làm là gì?",
      choices: [
        "Đạp phanh gấp ngay lập tức",
        "Giữ chặt vô-lăng để giữ xe đi thẳng và từ từ nhả chân ga để giảm tốc độ dần dần",
        "Chuyển sang số N (Neutral) và tắt khóa điện ngay lập tức"
      ],
      answerText: "Giữ chặt vô-lăng để giữ xe đi thẳng và từ từ nhả chân ga để giảm tốc độ dần dần",
      explanation: "Phanh gấp khi nổ lốp trước có thể giật mạnh xe nhà di động sang một bên và gây lật xe; hãy ưu tiên giữ kiểm soát tay lái trước rồi giảm tốc từ từ."
    },
    123: {
      question: "Mối nguy hiểm lớn nhất khi lái xe nhà di động với lốp bị non hơi là gì?",
      choices: [
        "Xe có thể vô tình tăng tốc",
        "Điều hòa bên trong xe trở nên quá lạnh",
        "Thành lốp bị biến dạng quá mức gây tích tụ nhiệt cực cao, dẫn đến nổ lốp"
      ],
      answerText: "Thành lốp bị biến dạng quá mức gây tích tụ nhiệt cực cao, dẫn đến nổ lốp",
      explanation: "Lốp non hơi là nguyên nhân số một gây nổ lốp xe RV do tải trọng nặng và nhiệt độ tăng nhanh."
    },
    124: {
      question: "Độ sâu gai lốp an toàn tối thiểu thường được yêu cầu cho lốp trước (lốp dẫn hướng) của xe nhà di động cỡ lớn là bao nhiêu?",
      choices: [
        "Ít nhất 4/32 inch",
        "Ít nhất 1/32 inch",
        "Không yêu cầu độ sâu gai lốp"
      ],
      answerText: "Ít nhất 4/32 inch",
      explanation: "Lốp dẫn hướng phía trước rất quan trọng cho khả năng điều khiển và cần có độ sâu gai ít nhất 4/32 inch (và ít nhất 2/32 inch cho tất cả các lốp còn lại)."
    },
    125: {
      question: "Đối với xe nhà di động đậu ngoài trời nắng trong thời gian dài, bạn nên kiểm tra điều gì trên lốp ngay cả khi gai lốp vẫn còn dày?",
      choices: [
        "Chỉ tên thương hiệu lốp",
        "Vết nứt thành lốp (lão hóa khô - dry rot) và tuổi thọ lốp qua mã tuần/năm sản xuất DOT",
        "Độ bóng của cao su"
      ],
      answerText: "Vết nứt thành lốp (lão hóa khô - dry rot) và tuổi thọ lốp qua mã tuần/năm sản xuất DOT",
      explanation: "Lốp xe RV thường bị lão hóa hết hạn trước khi mòn hết gai; hãy thay lốp sau 5–7 năm theo khuyến cáo của nhà sản xuất ngay cả khi gai lốp trông còn tốt."
    },
    126: {
      question: "Nếu bạn thấy vệt rỉ sét hoặc mạt kim loại sáng bóng quanh các đai ốc bánh xe (lug nuts) của xe nhà di động, điều này có thể báo hiệu điều gì?",
      choices: [
        "Bánh xe sạch sẽ",
        "Áp suất lốp lý tưởng",
        "Các đai ốc bánh xe có thể bị lỏng và cọ xát vào vành bánh xe, cần kiểm tra và siết lại đúng lực ngay lập tức"
      ],
      answerText: "Các đai ốc bánh xe có thể bị lỏng và cọ xát vào vành bánh xe, cần kiểm tra và siết lại đúng lực ngay lập tức",
      explanation: "Vệt rỉ sét quanh đai ốc bánh xe là dấu hiệu cảnh báo điển hình của ốc bị lỏng, có thể dẫn đến rơi bánh xe khi đang chạy."
    },
    127: {
      question: "Trên xe nhà di động có bánh sau kép (dual rear wheels), bạn phải thực hiện kiểm tra bổ sung nào giữa cặp lốp?",
      choices: [
        "Đảm bảo không có đá hoặc vật lạ kẹt giữa hai lốp kép và hai lốp không cọ vào nhau",
        "Bơm lốp trong bằng một nửa áp suất của lốp ngoài",
        "Lắp trộn lẫn các kích cỡ lốp khác nhau trên cùng một trục"
      ],
      answerText: "Đảm bảo không có đá hoặc vật lạ kẹt giữa hai lốp kép và hai lốp không cọ vào nhau",
      explanation: "Đá kẹt giữa hai lốp kép có thể văng ra trúng xe khác hoặc làm hỏng thành lốp gây nổ lốp."
    },
    128: {
      question: "Tại sao không nên sử dụng lốp đắp lại (retreaded hoặc recapped tires) trên trục trước (trục lái) của xe nhà di động?",
      choices: [
        "Vì chúng quá đắt",
        "Vì lớp gai lốp có thể bị bong tách ở tốc độ cao tốc gây mất kiểm soát tay lái ngay lập tức",
        "Vì chúng không lắp vừa vành bánh trước"
      ],
      answerText: "Vì lớp gai lốp có thể bị bong tách ở tốc độ cao tốc gây mất kiểm soát tay lái ngay lập tức",
      explanation: "Luôn sử dụng lốp mới, đúng chỉ số chịu tải trên trục lái phía trước để đảm bảo an toàn và khả năng điều khiển tối đa."
    },
    129: {
      question: "Khi đậu xe nhà di động trên dốc để thay lốp hoặc bảo dưỡng, bạn nên đặt cục chèn bánh xe (wheel chocks) như thế nào?",
      choices: [
        "Chỉ đặt phía trước hai bánh trước",
        "Không cần cục chèn nếu đã kéo phanh đậu xe",
        "Đặt cả phía trước lẫn phía sau bánh xe ở phía đối diện với bên đang kích xe để ngăn xe bị trôi"
      ],
      answerText: "Đặt cả phía trước lẫn phía sau bánh xe ở phía đối diện với bên đang kích xe để ngăn xe bị trôi",
      explanation: "Chèn bánh xe đúng cách ngăn chiếc xe nhà di động nặng bị trôi trượt khỏi kích trong quá trình sửa chữa."
    },
    130: {
      question: "Nếu một lốp trong cặp bánh sau kép bị nổ và bạn vẫn giữ được kiểm soát xe, bạn nên làm gì tiếp theo?",
      choices: [
        "Giảm tốc độ êm ái và tấp vào lề an toàn; tuyệt đối không tiếp tục lái với một lốp kép bị xẹp vì có thể làm quá tải lốp còn lại, hỏng vành hoặc gây cháy",
        "Tiếp tục lái đến đích vì lốp còn lại vẫn nguyên vẹn",
        "Tăng tốc để đến lối ra tiếp theo nhanh hơn"
      ],
      answerText: "Giảm tốc độ êm ái và tấp vào lề an toàn; tuyệt đối không tiếp tục lái với một lốp kép bị xẹp vì có thể làm quá tải lốp còn lại, hỏng vành hoặc gây cháy",
      explanation: "Lái xe với một lốp kép bị xẹp sẽ nhân đôi tải trọng lên lốp kế bên và tạo nhiệt ma sát có thể gây cháy lốp."
    },
    131: {
      question: "Trước khi lái xe nhà di động vào trạm xăng để đổ nhiên liệu, bạn phải làm gì với hệ thống khí hóa lỏng LP (propane)?",
      choices: [
        "Để bếp gas propane hoạt động bình thường",
        "Khóa van bình gas LP chính và tắt tất cả ngọn lửa mồi (pilot lights) trên các thiết bị dùng gas",
        "Luôn để tủ lạnh chạy ở chế độ gas propane"
      ],
      answerText: "Khóa van bình gas LP chính và tắt tất cả ngọn lửa mồi (pilot lights) trên các thiết bị dùng gas",
      explanation: "Ngọn lửa mồi hoặc bộ đánh lửa của các thiết bị dùng gas LP có thể bắt cháy hơi xăng hoặc nhiên liệu tại trụ bơm và gây nổ."
    },
    132: {
      question: "Quy định an toàn nào áp dụng cho bình gas LP (propane) khi lên phà hoặc lái xe qua một số đường hầm?",
      choices: [
        "Tháo bình gas propane bỏ lại",
        "Để mở van gas propane chính",
        "Khóa hoàn toàn van bình gas LP chính và kiểm tra quy định hạn chế vì một số đường hầm và phà cấm xe mang gas LP"
      ],
      answerText: "Khóa hoàn toàn van bình gas LP chính và kiểm tra quy định hạn chế vì một số đường hầm và phà cấm xe mang gas LP",
      explanation: "Nhiều đường hầm và phà áp dụng quy định nghiêm ngặt về gas LP nhằm phòng ngừa cháy nổ trong không gian kín."
    },
    133: {
      question: "Cách an toàn nhất để kiểm tra rò rỉ đường ống và khớp nối gas LP (propane) là gì?",
      choices: [
        "Bôi nước xà phòng lên các mối nối và quan sát xem có bọt khí nổi lên không",
        "Đưa bật lửa lại gần các mối nối để kiểm tra ngọn lửa",
        "Ngửi mùi ở gần ống xả"
      ],
      answerText: "Bôi nước xà phòng lên các mối nối và quan sát xem có bọt khí nổi lên không",
      explanation: "Tuyệt đối không dùng ngọn lửa trần để kiểm tra rò rỉ gas propane; luôn dùng dung dịch nước xà phòng hoặc dung dịch phát hiện rò rỉ chuyên dụng."
    },
    134: {
      question: "Nếu bạn ngửi thấy mùi gas LP (propane, có mùi như trứng thối) bên trong xe nhà di động, bạn phải làm gì ngay lập tức?",
      choices: [
        "Bật đèn nội thất để tìm chỗ rò rỉ",
        "Không chạm vào bất kỳ công tắc điện hay ngọn lửa nào; dập tắt mọi ngọn lửa trần, mở cửa ra vào và cửa sổ, sơ tán khỏi xe RV và khóa van gas propane chính",
        "Bật quạt hút điện ngay lập tức"
      ],
      answerText: "Không chạm vào bất kỳ công tắc điện hay ngọn lửa nào; dập tắt mọi ngọn lửa trần, mở cửa ra vào và cửa sổ, sơ tán khỏi xe RV và khóa van gas propane chính",
      explanation: "Thao tác bất kỳ công tắc điện hoặc quạt nào đều có thể phát ra tia lửa điện làm bùng cháy khí propane tích tụ."
    },
    135: {
      question: "Đặc điểm của khí carbon monoxide (CO) là gì và tại sao nó lại cực kỳ nguy hiểm?",
      choices: [
        "Có màu đen với mùi hắc rất nồng",
        "Vô hại đối với con người",
        "Không màu, không mùi, không vị và có thể gây bất tỉnh hoặc tử vong mà không có dấu hiệu báo trước"
      ],
      answerText: "Không màu, không mùi, không vị và có thể gây bất tỉnh hoặc tử vong mà không có dấu hiệu báo trước",
      explanation: "Khí carbon monoxide sinh ra từ khí thải động cơ, máy phát điện và các thiết bị đốt nhiên liệu; luôn duy trì máy dò khí CO hoạt động tốt bên trong xe RV."
    },
    136: {
      question: "Tình huống nào tạo ra nguy cơ ngộ độc khí carbon monoxide nghiêm trọng bên trong xe nhà di động?",
      choices: [
        "Chạy máy phát điện khi đậu sát cạnh một xe khác hoặc gần cửa sổ và lỗ thông gió đang mở",
        "Lắp đặt máy dò khí CO với pin mới",
        "Kiểm tra hệ thống ống xả định kỳ"
      ],
      answerText: "Chạy máy phát điện khi đậu sát cạnh một xe khác hoặc gần cửa sổ và lỗ thông gió đang mở",
      explanation: "Khí thải từ máy phát điện hoặc xe đậu gần đó có thể dễ dàng luồn qua cửa sổ mở, lỗ thông gió hoặc khe hở vào khoang xe."
    },
    137: {
      question: "Nếu chuông báo của máy dò khí carbon monoxide (CO) kêu lên bên trong xe nhà di động, bạn nên làm gì?",
      choices: [
        "Tháo pin máy dò và đi ngủ tiếp",
        "Mở cửa ra vào và cửa sổ, sơ tán mọi người ra ngoài không khí trong lành ngay lập tức, đồng thời tắt động cơ, máy phát điện và mọi thiết bị dùng gas",
        "Bật điều hòa mạnh hơn và đóng kín cửa sổ"
      ],
      answerText: "Mở cửa ra vào và cửa sổ, sơ tán mọi người ra ngoài không khí trong lành ngay lập tức, đồng thời tắt động cơ, máy phát điện và mọi thiết bị dùng gas",
      explanation: "Không bao giờ phớt lờ báo động khí CO; tìm kiếm hỗ trợ y tế ngay lập tức nếu có ai bị đau đầu, buồn nôn hoặc chóng mặt."
    },
    138: {
      question: "Các bình gas LP (propane) di động phải được cất giữ và vận chuyển như thế nào?",
      choices: [
        "Đặt nằm ngang dưới ghế bên trong khu vực sinh hoạt",
        "Đặt tự do không buộc chặt trên nóc xe",
        "Đặt thẳng đứng và cố định chắc chắn trong khoang chứa bên ngoài có thông gió ra ngoài—tuyệt đối không để trong khoang hành khách kín"
      ],
      answerText: "Đặt thẳng đứng và cố định chắc chắn trong khoang chứa bên ngoài có thông gió ra ngoài—tuyệt đối không để trong khoang hành khách kín",
      explanation: "Khí propane nặng hơn không khí và sẽ đọng sát mặt sàn nếu rò rỉ, vì vậy bình gas phải được đặt thẳng đứng trong khoang thông gió ra bên ngoài."
    },
    139: {
      question: "Loại bình chữa cháy nào phải luôn được trang bị và sẵn sàng sử dụng trên xe nhà di động?",
      choices: [
        "Bình chữa cháy loại ABC (dùng cho chất cháy thông thường, chất lỏng dễ cháy và cháy thiết bị điện)",
        "Một xô nước duy nhất",
        "Bình chữa cháy đã hết hạn sử dụng"
      ],
      answerText: "Bình chữa cháy loại ABC (dùng cho chất cháy thông thường, chất lỏng dễ cháy và cháy thiết bị điện)",
      explanation: "Bình chữa cháy loại ABC xử lý được tất cả các loại đám cháy phổ biến trên xe RV và nên được gắn ở vị trí dễ lấy gần cửa ra vào."
    },
    140: {
      question: "Bạn có nên bật bếp nấu dùng gas propane hoặc máy sưởi ngọn lửa trần khi xe nhà di động đang di chuyển trên đường không?",
      choices: [
        "Có, miễn là có người trông chừng",
        "Tuyệt đối không; rung lắc và phanh xe có thể gây hỏa hoạn hoặc rò rỉ gas",
        "Có, miễn là bạn lái chậm hơn 45 mph"
      ],
      answerText: "Tuyệt đối không; rung lắc và phanh xe có thể gây hỏa hoạn hoặc rò rỉ gas",
      explanation: "Để đảm bảo an toàn, hãy khóa van gas LP và tắt tất cả thiết bị có ngọn lửa trần bất cứ khi nào xe nhà di động di chuyển."
    },
    141: {
      question: "Mục đích chính của việc đi vòng quanh kiểm tra xe trước chuyến đi (pre-trip walk-around inspection) là gì?",
      choices: [
        "Để đánh bóng bên ngoài xe RV",
        "Để giết thời gian trong lúc chờ hành khách",
        "Để phát hiện các khiếm khuyết về an toàn (lốp, phanh, đèn, dây cáp, chốt cửa chưa khóa) trước khi chúng gây tai nạn hoặc hỏng hóc trên đường"
      ],
      answerText: "Để phát hiện các khiếm khuyết về an toàn (lốp, phanh, đèn, dây cáp, chốt cửa chưa khóa) trước khi chúng gây tai nạn hoặc hỏng hóc trên đường",
      explanation: "Kiểm tra kỹ lưỡng trước chuyến đi là cách hiệu quả nhất để ngăn ngừa hỏng hóc cơ khí và tai nạn giao thông."
    },
    142: {
      question: "Những hạng mục nào bạn phải kiểm tra chắc chắn đã được ngắt kết nối và thu gọn trước khi lái xe nhà di động rời khỏi khu cắm trại?",
      choices: [
        "Dây điện nguồn ngoài (shore power), ống nước sạch, ống xả nước thải, ăng-ten TV, bậc lên xuống và chân chống cân bằng (leveling jacks)",
        "Chỉ biển số xe",
        "Chỉ tấm thảm chùi chân"
      ],
      answerText: "Dây điện nguồn ngoài (shore power), ống nước sạch, ống xả nước thải, ăng-ten TV, bậc lên xuống và chân chống cân bằng (leveling jacks)",
      explanation: "Quên ngắt dây điện ngoài, ống nước/nước thải hoặc quên thu chân chống cân bằng là một trong những sự cố thường gặp nhất ở xe RV."
    },
    143: {
      question: "Những đèn ngoại thất nào trên xe nhà di động phải được kiểm tra trước khi lái?",
      choices: [
        "Chỉ đèn pha",
        "Đèn pha chiếu xa/gần, đèn xi-nhan, đèn phanh, đèn cảnh báo nguy hiểm, đèn lùi và đèn định vị/đèn kích thước (clearance/marker lights)",
        "Chỉ đèn trong phòng tắm"
      ],
      answerText: "Đèn pha chiếu xa/gần, đèn xi-nhan, đèn phanh, đèn cảnh báo nguy hiểm, đèn lùi và đèn định vị/đèn kích thước (clearance/marker lights)",
      explanation: "Xe rộng hơn 80 inch phải có đèn kích thước và đèn định vị hoạt động tốt để các tài xế khác nhận diện kích thước xe RV trong bóng tối."
    },
    144: {
      question: "Thiết bị cảnh báo khẩn cấp nào nên luôn được mang theo trên xe nhà di động cỡ lớn?",
      choices: [
        "Một lá cờ trắng",
        "Đèn pin không có pin",
        "Ba tam giác phản quang cảnh báo, đèn pin hoạt động tốt, cục chèn bánh xe và bộ sơ cứu y tế"
      ],
      answerText: "Ba tam giác phản quang cảnh báo, đèn pin hoạt động tốt, cục chèn bánh xe và bộ sơ cứu y tế",
      explanation: "Ba tam giác phản quang rất cần thiết để cảnh báo các phương tiện đang tiến tới nếu xe nhà di động của bạn bị hỏng bên lề đường."
    },
    145: {
      question: "Bạn nên tìm kiếm điều gì khi kiểm tra bên dưới gầm xe nhà di động trước chuyến đi?",
      choices: [
        "Vết rò rỉ dầu động cơ, dầu hộp số, nước làm mát hoặc vũng nước, cũng như các bộ phận hệ thống treo hay ống xả bị lỏng",
        "Màu sắc của mặt đường",
        "Không cần phải nhìn xuống gầm xe"
      ],
      answerText: "Vết rò rỉ dầu động cơ, dầu hộp số, nước làm mát hoặc vũng nước, cũng như các bộ phận hệ thống treo hay ống xả bị lỏng",
      explanation: "Phát hiện sớm các vết rò rỉ chất lỏng hoặc bộ phận bị xệ trước khi lái giúp tránh hư hỏng nghiêm trọng cho động cơ, hộp số hoặc khung gầm trên cao tốc."
    },
    146: {
      question: "Cửa các khoang chứa đồ bên ngoài và cửa kiểm tra động cơ nên được kiểm tra như thế nào trước khi lái?",
      choices: [
        "Để hé mở một chút cho thoáng khí",
        "Đóng kín hoàn toàn và chốt/khóa chặt chẽ tất cả mọi khoang",
        "Không cần kiểm tra vì nam châm sẽ giữ chúng đóng"
      ],
      answerText: "Đóng kín hoàn toàn và chốt/khóa chặt chẽ tất cả mọi khoang",
      explanation: "Cửa khoang chứa đồ không chốt chặt có thể bật tung ra ở tốc độ cao tốc, va trúng xe bên cạnh hoặc làm rơi đồ đạc xuống đường."
    },
    147: {
      question: "Cần gạt nước kính chắn gió và dung dịch rửa kính phải ở tình trạng nào trước khi khởi hành?",
      choices: [
        "Chỉ kiểm tra vào mùa mưa",
        "Luôn có thể dùng nước thường pha nước rửa chén vào mùa đông",
        "Lưỡi gạt nước nguyên vẹn, gạt sạch và bình nước rửa kính đầy (dùng dung dịch chống đóng băng ở vùng lạnh)"
      ],
      answerText: "Lưỡi gạt nước nguyên vẹn, gạt sạch và bình nước rửa kính đầy (dùng dung dịch chống đóng băng ở vùng lạnh)",
      explanation: "Tầm nhìn rõ ràng qua kính chắn gió cỡ lớn của xe nhà di động là yếu tố sống còn trong mọi điều kiện thời tiết."
    },
    148: {
      question: "Nếu xe nhà di động của bạn có trang bị khoang mở rộng trượt ra (slide-outs), bạn phải làm gì trước khi di chuyển xe?",
      choices: [
        "Luôn thu gọn hoàn toàn tất cả các khoang trượt và xác nhận chúng đã khóa chặt vào vị trí mọi lúc",
        "Có thể lái khi khoang trượt đang mở miễn là tốc độ dưới 25 mph",
        "Chỉ cần thu gọn khoang trượt bên phía người lái"
      ],
      answerText: "Luôn thu gọn hoàn toàn tất cả các khoang trượt và xác nhận chúng đã khóa chặt vào vị trí mọi lúc",
      explanation: "Không bao giờ di chuyển xe nhà di động khi khoang trượt đang mở; xe sẽ vượt quá giới hạn chiều rộng hợp pháp và va vào các vật thể ven đường."
    },
    149: {
      question: "Độ rơ bình thường tối đa của vô-lăng (free play) trên xe nhà di động là bao nhiêu?",
      choices: [
        "Nửa vòng quay trước khi bánh xe bắt đầu chuyển hướng",
        "Không quá khoảng 2 inch (hoặc 10 độ) tính tại vành vô-lăng",
        "Một vòng quay đầy đủ"
      ],
      answerText: "Không quá khoảng 2 inch (hoặc 10 độ) tính tại vành vô-lăng",
      explanation: "Độ rơ vô-lăng quá lớn cho thấy các bộ phận hệ thống lái bị mòn hoặc lỏng và phải được sửa chữa trước khi lái."
    },
    150: {
      question: "Hành khách bên trong xe nhà di động phải làm gì khi xe đang di chuyển trên đường?",
      choices: [
        "Tự do đi lại hoặc nấu ăn tùy thích",
        "Ngủ trên giường phía sau mà không cần thắt dây an toàn",
        "Ngồi yên tại các ghế chỉ định có trang bị dây an toàn và thắt dây an toàn theo đúng quy định pháp luật"
      ],
      answerText: "Ngồi yên tại các ghế chỉ định có trang bị dây an toàn và thắt dây an toàn theo đúng quy định pháp luật",
      explanation: "Đi lại hoặc nằm không có dây bảo vệ khi xe nhà di động đang chạy là cực kỳ nguy hiểm nếu xảy ra phanh gấp hoặc va chạm."
    },
    151: {
      question: "Tổng Trọng Lượng Xe Cho Phép (GVWR) tối đa của một chiếc xe hơi hoặc rơ-moóc mà người có bằng lái xe Hạng B Phi thương mại được phép kéo sau xe nhà di động là bao nhiêu?",
      choices: [
        "10,000 pound GVWR trở xuống",
        "20,000 pound GVWR trở xuống",
        "Không giới hạn trọng lượng"
      ],
      answerText: "10,000 pound GVWR trở xuống",
      explanation: "Bằng lái xe Hạng B Phi thương mại cho phép kéo một xe hoặc rơ-moóc có GVWR từ 10,000 pound trở xuống."
    },
    152: {
      question: "Xích an toàn (safety chains) phải được nối đúng cách như thế nào giữa xe nhà di động và rơ-moóc hoặc thanh kéo?",
      choices: [
        "Gắn thẳng và song song, thõng đủ thấp để kéo lê trên mặt đường",
        "Bắt chéo thành hình chữ \"X\" bên dưới thanh lưỡi kéo rơ-moóc để đỡ lấy thanh kéo và giữ nó không chạm đất nếu móc kéo bị tuột",
        "Chỉ gắn một sợi xích duy nhất ở bên phải"
      ],
      answerText: "Bắt chéo thành hình chữ \"X\" bên dưới thanh lưỡi kéo rơ-moóc để đỡ lấy thanh kéo và giữ nó không chạm đất nếu móc kéo bị tuột",
      explanation: "Bắt chéo xích an toàn bên dưới thanh kéo tạo thành một giá đỡ giữ thanh kéo không cắm xuống mặt đường nếu khớp nối bị tách rời."
    },
    153: {
      question: "Chức năng của dây cáp công tắc phanh tự động khi tách rời (trailer breakaway switch cable) là gì?",
      choices: [
        "Bật đèn pha của rơ-moóc",
        "Mở khóa cửa rơ-moóc",
        "Tự động kích hoạt và khóa phanh của rơ-moóc nếu rơ-moóc bị tách rời khỏi xe nhà di động khi đang chạy"
      ],
      answerText: "Tự động kích hoạt và khóa phanh của rơ-moóc nếu rơ-moóc bị tách rời khỏi xe nhà di động khi đang chạy",
      explanation: "Gắn trực tiếp dây cáp breakaway vào khung xe nhà di động (không gắn vào xích an toàn) để nó giật chốt và kích hoạt phanh rơ-moóc nếu xảy ra tách rời."
    },
    154: {
      question: "Tại California, rơ-moóc có tổng trọng lượng vượt quá bao nhiêu pound thì bắt buộc phải có hệ thống phanh hoạt động riêng?",
      choices: [
        "Trên 1,500 pound tổng trọng lượng",
        "Chỉ trên 10,000 pound",
        "Rơ-moóc không bao giờ bắt buộc phải có phanh"
      ],
      answerText: "Trên 1,500 pound tổng trọng lượng",
      explanation: "Theo Bộ luật Giao thông California (CVC 26303), bất kỳ rơ-moóc nào có tổng trọng lượng trên 1,500 pound đều phải được trang bị phanh rơ-moóc hoạt động tốt."
    },
    155: {
      question: "Khi kéo phẳng (flat-towing) một chiếc xe du lịch với cả bốn bánh chạm đất phía sau xe nhà di động bằng thanh kéo (tow bar), bạn có thể lùi xe không?",
      choices: [
        "Có, bạn có thể lùi quãng đường dài như xe bình thường",
        "Không, bạn không nên lùi xe vì hai bánh trước của xe được kéo có thể bị gập ngang (jackknife) và làm hư hỏng nặng thanh kéo hoặc cản xe",
        "Có, chỉ khi rẽ trái"
      ],
      answerText: "Không, bạn không nên lùi xe vì hai bánh trước của xe được kéo có thể bị gập ngang (jackknife) và làm hư hỏng nặng thanh kéo hoặc cản xe",
      explanation: "Không bao giờ lùi xe khi đang kéo phẳng bằng thanh kéo; nếu bắt buộc phải lùi, hãy tháo rời xe được kéo ra trước."
    },
    156: {
      question: "Đối với một chiếc rơ-moóc tiêu chuẩn, khoảng bao nhiêu phần trăm tổng trọng lượng rơ-moóc nên đặt lên đầu bi kéo (trọng lượng lưỡi kéo - tongue weight)?",
      choices: [
        "1–2%",
        "40–50%",
        "10–15% tổng trọng lượng rơ-moóc"
      ],
      answerText: "10–15% tổng trọng lượng rơ-moóc",
      explanation: "Trọng lượng lưỡi kéo quá nhẹ sẽ khiến rơ-moóc mất ổn định và dễ bị lắc đuôi nguy hiểm (trailer sway) ở tốc độ cao tốc."
    },
    157: {
      question: "Nếu rơ-moóc bạn đang kéo bắt đầu lắc mạnh sang hai bên (trailer sway), bạn nên làm gì?",
      choices: [
        "Nhả chân ga, giữ thẳng vô-lăng và kéo tay bộ điều khiển phanh rơ-moóc (trailer brake controller) để giảm tốc và kéo thẳng rơ-moóc lại (không đạp mạnh phanh chân của xe nhà di động hay tăng ga)",
        "Đánh lái gắt ngược lại hướng lắc",
        "Tăng ga thật mạnh để kéo thẳng rơ-moóc"
      ],
      answerText: "Nhả chân ga, giữ thẳng vô-lăng và kéo tay bộ điều khiển phanh rơ-moóc (trailer brake controller) để giảm tốc và kéo thẳng rơ-moóc lại (không đạp mạnh phanh chân của xe nhà di động hay tăng ga)",
      explanation: "Kích hoạt riêng phanh rơ-moóc tạo ra lực kéo căng nhẹ nhàng giúp đưa rơ-moóc thẳng hàng trở lại và chấm dứt hiện tượng lắc."
    },
    158: {
      question: "Sau khi móc nối rơ-moóc hoặc xe được kéo vào xe nhà di động, bạn phải kiểm tra những đèn nào trên xe/rơ-moóc được kéo trước khi lái?",
      choices: [
        "Chỉ đèn trần nội thất",
        "Đèn hậu, đèn phanh, đèn xi-nhan trái/phải và đèn cảnh báo nguy hiểm—xác nhận tất cả hoạt động đồng bộ với xe nhà di động",
        "Không cần kiểm tra vì xe nhà di động đã che khuất chúng"
      ],
      answerText: "Đèn hậu, đèn phanh, đèn xi-nhan trái/phải và đèn cảnh báo nguy hiểm—xác nhận tất cả hoạt động đồng bộ với xe nhà di động",
      explanation: "Tất cả đèn tín hiệu và đèn phanh phía sau trên xe hoặc rơ-moóc được kéo phải hoạt động đúng cách để các tài xế phía sau biết ý định của bạn."
    },
    159: {
      question: "Trước khi kéo phẳng (flat-towing) một chiếc xe hơi cá nhân phía sau xe nhà di động, bạn phải kiểm tra thông tin gì trong sổ tay hướng dẫn sử dụng của chiếc xe được kéo?",
      choices: [
        "Màu sắc của ghế bọc nội thất xe",
        "Kích thước màn hình bảng điều khiển",
        "Liệu nhà sản xuất có cho phép kéo phẳng cả bốn bánh chạm đất hay không và quy trình chính xác để cài đặt hộp số cũng như vô-lăng (ví dụ: số N / chế độ Accessory)"
      ],
      answerText: "Liệu nhà sản xuất có cho phép kéo phẳng cả bốn bánh chạm đất hay không và quy trình chính xác để cài đặt hộp số cũng như vô-lăng (ví dụ: số N / chế độ Accessory)",
      explanation: "Nhiều xe hộp số tự động và xe dẫn động 4 bánh toàn thời gian (AWD) không thể kéo phẳng mà không làm hỏng hộp số, và bắt buộc phải dùng rơ-moóc hoặc giá kéo hai bánh (tow dolly)."
    },
    160: {
      question: "Xích an toàn được gắn đúng cách nên có độ chùng như thế nào?",
      choices: [
        "Đủ chùng để cho phép rẽ gắt hết cỡ mà không bị căng vướng, nhưng đủ ngắn để không bao giờ kéo lê xuống mặt đường",
        "Kéo căng hoàn toàn để rơ-moóc không thể xoay",
        "Đủ dài để kéo lê trên mặt đường và tạo ra tia lửa"
      ],
      answerText: "Đủ chùng để cho phép rẽ gắt hết cỡ mà không bị căng vướng, nhưng đủ ngắn để không bao giờ kéo lê xuống mặt đường",
      explanation: "Xích quá dài sẽ bị mài mòn khi kéo lê trên mặt đường, trong khi xích quá ngắn sẽ bị căng cứng gây cản trở khi vào cua gắt."
    },
    161: {
      question: "Giới hạn tốc độ hợp pháp tối đa tại California cho xe nhà di động đang kéo rơ-moóc hoặc kéo một xe khác trên đường cao tốc là bao nhiêu?",
      choices: [
        "65 mph",
        "55 mph",
        "70 mph"
      ],
      answerText: "55 mph",
      explanation: "Bộ luật Giao thông California (CVC 22406) quy định tốc độ tối đa là 55 mph cho bất kỳ phương tiện nào đang kéo rơ-moóc hoặc xe khác, ngay cả khi biển báo tốc độ trên đường cao hơn."
    },
    162: {
      question: "Theo luật \"Tránh sang làn khác / Giảm tốc độ\" (Move Over / Slow Down) của California, khi tiến gần xe cảnh sát, xe cứu hỏa, xe cứu thương hoặc xe Caltrans/xe cứu hộ đang dừng bên lề đường có bật đèn nhấp nháy, bạn phải làm gì?",
      choices: [
        "Tiếp tục giữ nguyên tốc độ ở làn sát lề đường",
        "Bấm còi chào và tăng tốc vượt qua",
        "Chuyển sang một làn khác cách xa xe đang dừng nếu an toàn, hoặc giảm xuống tốc độ an toàn nếu không thể chuyển làn"
      ],
      answerText: "Chuyển sang một làn khác cách xa xe đang dừng nếu an toàn, hoặc giảm xuống tốc độ an toàn nếu không thể chuyển làn",
      explanation: "Luật Move Over bảo vệ lực lượng ứng cứu khẩn cấp, nhân viên cứu hộ và công nhân đường bộ khỏi các vụ va chạm bên lề đường."
    },
    163: {
      question: "Khi tiến gần đường ngang giao cắt đường sắt không có rào chắn hay đèn tín hiệu bằng xe nhà di động dài 45 feet, bạn phải thực hiện biện pháp phòng ngừa đặc biệt nào?",
      choices: [
        "Giảm tốc độ, quan sát cả hai phía, lắng nghe tiếng tàu và đảm bảo phía bên kia có đủ khoảng trống cho toàn bộ chiếc xe dài 45 feet vượt qua hoàn toàn đường ray trước khi băng qua",
        "Chạy bám sát phía sau xe đi trước để băng qua đường ray",
        "Dừng ngay trên đường ray nếu dòng xe phía trước đang dừng đèn đỏ"
      ],
      answerText: "Giảm tốc độ, quan sát cả hai phía, lắng nghe tiếng tàu và đảm bảo phía bên kia có đủ khoảng trống cho toàn bộ chiếc xe dài 45 feet vượt qua hoàn toàn đường ray trước khi băng qua",
      explanation: "Không bao giờ đi vào giao lộ đường sắt trừ khi toàn bộ chiếc xe dài 45 feet có thể thoát hẳn khỏi đường ray, và cần đề phòng các đoạn đường ray gồ cao có thể làm kẹt gầm xe."
    },
    164: {
      question: "Khi tiến gần một chiếc xe buýt trường học đang dừng và nhấp nháy đèn đỏ trên con đường không có dải phân cách, người lái xe nhà di động phải làm gì?",
      choices: [
        "Giảm tốc xuống 25 mph và cẩn thận vượt qua",
        "Dừng lại hoàn toàn ở cả hai chiều xe chạy và chờ cho đến khi đèn đỏ ngừng nhấp nháy và xe buýt di chuyển hoặc trẻ em đã rời khỏi khu vực an toàn",
        "Vượt qua xe buýt ở phía bên trái"
      ],
      answerText: "Dừng lại hoàn toàn ở cả hai chiều xe chạy và chờ cho đến khi đèn đỏ ngừng nhấp nháy và xe buýt di chuyển hoặc trẻ em đã rời khỏi khu vực an toàn",
      explanation: "Không dừng lại khi xe buýt trường học bật đèn đỏ nhấp nháy là hành vi vi phạm nghiêm trọng bị phạt rất nặng tại California."
    },
    165: {
      question: "Luật California quy định như thế nào về việc sử dụng điện thoại di động khi lái xe nhà di động?",
      choices: [
        "Được phép cầm tay gọi điện nếu xe dài hơn 40 feet",
        "Được phép nhắn tin khi dừng đèn đỏ",
        "Nghiêm cấm cầm điện thoại di động để gọi điện hoặc nhắn tin; chỉ được phép sử dụng chế độ rảnh tay (hands-free)"
      ],
      answerText: "Nghiêm cấm cầm điện thoại di động để gọi điện hoặc nhắn tin; chỉ được phép sử dụng chế độ rảnh tay (hands-free)",
      explanation: "Luật California cấm cầm hoặc thao tác điện thoại trên tay khi lái xe, kể cả lúc đang dừng chờ đèn đỏ."
    },
    166: {
      question: "Ở mức Nồng độ Cồn trong Máu (BAC) nào thì người lái xe phi thương mại từ 21 tuổi trở lên bị coi là vi phạm luật lái xe khi say rượu (DUI) tại California?",
      choices: [
        "0.08% trở lên",
        "0.15% trở lên",
        "0.20% trở lên"
      ],
      answerText: "0.08% trở lên",
      explanation: "Đối với người lái phi thương mại từ 21 tuổi trở lên, nồng độ cồn BAC từ 0.08% trở lên là vi phạm DUI (và bạn vẫn có thể bị bắt ở mức dưới 0.08% nếu khả năng lái xe bị suy giảm)."
    },
    167: {
      question: "Trên đường cao tốc California có từ 4 làn xe trở lên theo cùng một chiều, xe nhà di động đang kéo rơ-moóc (giới hạn 55 mph) được phép đi ở những làn nào?",
      choices: [
        "Làn ngoài cùng bên trái để vượt tất cả các xe",
        "Chủ yếu ở làn ngoài cùng bên phải, và làn kế tiếp bên trái khi vượt xe",
        "Bất kỳ làn nào tùy ý"
      ],
      answerText: "Chủ yếu ở làn ngoài cùng bên phải, và làn kế tiếp bên trái khi vượt xe",
      explanation: "Các phương tiện chịu giới hạn tốc độ kéo 55 mph phải đi ở làn ngoài cùng bên phải và chỉ sử dụng làn thứ hai tính từ bên phải để vượt trên đường cao tốc có từ 4 làn trở lên mỗi chiều."
    },
    168: {
      question: "Nếu xe nhà di động của bạn va chạm với một chiếc xe đang đậu không có người trông coi và bạn không thể tìm thấy chủ xe, bạn phải làm gì?",
      choices: [
        "Lái xe bỏ đi nếu vết trầy xước nhỏ",
        "Chờ 5 phút rồi rời đi",
        "Để lại giấy ghi chú ở vị trí dễ thấy trên xe đó kèm tên, địa chỉ, số điện thoại và chi tiết sự việc của bạn, đồng thời trình báo với cảnh sát hoặc CHP"
      ],
      answerText: "Để lại giấy ghi chú ở vị trí dễ thấy trên xe đó kèm tên, địa chỉ, số điện thoại và chi tiết sự việc của bạn, đồng thời trình báo với cảnh sát hoặc CHP",
      explanation: "Rời khỏi hiện trường mà không để lại thông tin và trình báo là tội hình sự bỏ trốn sau va chạm (hit-and-run), ngay cả khi chỉ va quẹt nhẹ vào xe đang đậu."
    },
    169: {
      question: "Khi lái xe nhà di động đi qua khu vực công trường đường bộ có công nhân đang làm việc, mức phạt chạy quá tốc độ thay đổi như thế nào?",
      choices: [
        "Mức phạt tăng gấp đôi",
        "Mức phạt giảm một nửa",
        "Không có hình phạt bổ sung nào"
      ],
      answerText: "Mức phạt tăng gấp đôi",
      explanation: "Khu vực công trường có làn đường hẹp và công nhân làm việc sát dòng xe; mức phạt được nhân đôi để bắt buộc giảm tốc độ và tăng cường thận trọng."
    },
    170: {
      question: "Nếu xe nhà di động của bạn liên quan đến một vụ tai nạn tại California gây thương tích, tử vong hoặc thiệt hại tài sản trên $1,000, bạn phải nộp mẫu đơn DMV nào trong vòng 10 ngày?",
      choices: [
        "Mẫu DL 546A",
        "Mẫu SR-1 (Báo cáo Tai nạn Giao thông Xảy ra tại California)",
        "Mẫu REG 156"
      ],
      answerText: "Mẫu SR-1 (Báo cáo Tai nạn Giao thông Xảy ra tại California)",
      explanation: "Luật California yêu cầu nộp Mẫu SR-1 cho DMV trong vòng 10 ngày kể từ bất kỳ vụ va chạm nào thuộc diện quy định, bất kể lỗi thuộc về ai."
    },
    171: {
      question: "Nếu động cơ xe nhà di động bị chết máy hoặc hỏng hóc trên đường cao tốc, điều đầu tiên bạn nên làm là gì?",
      choices: [
        "Bật đèn cảnh báo nguy hiểm và lái xe vào lề đường bên phải càng xa các làn xe chạy càng tốt một cách an toàn",
        "Để xe ngay giữa làn đường đang chạy và bỏ đi bộ",
        "Bước ngay ra làn xe chạy để vẫy tay ra hiệu cho các xe khác"
      ],
      answerText: "Bật đèn cảnh báo nguy hiểm và lái xe vào lề đường bên phải càng xa các làn xe chạy càng tốt một cách an toàn",
      explanation: "Bật đèn cảnh báo nguy hiểm ngay lập tức và đưa xe nhà di động ra khỏi mặt đường hoàn toàn vào lề phải nếu có thể."
    },
    172: {
      question: "Khi xe nhà di động của bạn bị hỏng trên lề đường của một con đường hai làn, hai chiều, bạn nên đặt ba tam giác phản quang cảnh báo ở đâu?",
      choices: [
        "Cả ba đặt chụm lại cách đuôi xe RV 1 foot",
        "Một chiếc cách đuôi xe 10 feet, một chiếc cách đuôi xe 100 feet và một chiếc cách đầu xe 100 feet (để cảnh báo xe đi ngược chiều)",
        "Cách xe một dặm"
      ],
      answerText: "Một chiếc cách đuôi xe 10 feet, một chiếc cách đuôi xe 100 feet và một chiếc cách đầu xe 100 feet (để cảnh báo xe đi ngược chiều)",
      explanation: "Trên đường hai làn không có dải phân cách, đặt tam giác cả phía sau và phía trước xe: 10 feet phía sau, 100 feet phía sau và 100 feet phía trước."
    },
    173: {
      question: "Khi xe nhà di động của bạn bị hỏng trên lề đường một chiều hoặc đường cao tốc có dải phân cách, bạn nên đặt ba tam giác phản quang cảnh báo ở đâu?",
      choices: [
        "Cả ba đặt ở phía trước xe",
        "Chỉ đặt cạnh cửa người lái",
        "Đặt phía sau xe ở các khoảng cách 10 feet, 100 feet và 200 feet hướng về phía dòng xe đang tiến tới"
      ],
      answerText: "Đặt phía sau xe ở các khoảng cách 10 feet, 100 feet và 200 feet hướng về phía dòng xe đang tiến tới",
      explanation: "Trên đường một chiều hoặc đường cao tốc có dải phân cách, đặt cả ba tam giác cảnh báo phía sau xe ở các mốc 10, 100 và 200 feet theo hướng xe đang chạy tới."
    },
    174: {
      question: "Khi đi bộ đặt các tam giác phản quang cảnh báo dọc theo lề đường, bạn nên cầm chúng như thế nào để bảo vệ an toàn cho bản thân?",
      choices: [
        "Cầm tam giác phía trước ngực giữa cơ thể bạn và dòng xe đang tiến tới trong khi đi dọc lề đường ngược chiều xe chạy",
        "Đi quay lưng lại với dòng xe đang tiến tới và nhìn xuống đất",
        "Chạy qua chạy lại băng ngang các làn xe"
      ],
      answerText: "Cầm tam giác phía trước ngực giữa cơ thể bạn và dòng xe đang tiến tới trong khi đi dọc lề đường ngược chiều xe chạy",
      explanation: "Cầm tam giác trước mặt và đi ngược chiều xe chạy giúp tăng khả năng nhận diện và cho phép bạn phản ứng kịp nếu có xe lấn vào lề đường."
    },
    175: {
      question: "Nếu xảy ra cháy trong khoang động cơ xe nhà di động, tại sao bạn nên tránh mở tung nắp ca-pô ngay lập tức?",
      choices: [
        "Vì nắp ca-pô quá nặng",
        "Vì mở rộng nắp ca-pô sẽ làm luồng oxy tràn vào nuôi ngọn lửa, khiến đám cháy bùng phát dữ dội hơn",
        "Vì điều đó sẽ làm cạn bình ắc-quy"
      ],
      answerText: "Vì mở rộng nắp ca-pô sẽ làm luồng oxy tràn vào nuôi ngọn lửa, khiến đám cháy bùng phát dữ dội hơn",
      explanation: "Tắt động cơ, sơ tán hành khách ra xa xe an toàn, và chỉ hé nhẹ nắp ca-pô (hoặc xịt qua hốc bánh xe/khe thông gió) nếu dùng bình chữa cháy."
    },
    176: {
      question: "Nếu các bánh bên phải của xe nhà di động bị sụp khỏi mặt đường nhựa xuống lề đất thấp hơn, bạn nên đưa xe trở lại mặt đường như thế nào?",
      choices: [
        "Giật mạnh vô-lăng sang trái ngay lập tức ở tốc độ cao tốc",
        "Đạp phanh khóa cứng bánh xe",
        "Giữ chặt vô-lăng, nhả chân ga để giảm tốc độ xuống đáng kể (khoảng 15–20 mph), rồi nhẹ nhàng đánh lái trở lại mặt đường khi giao thông thông thoáng"
      ],
      answerText: "Giữ chặt vô-lăng, nhả chân ga để giảm tốc độ xuống đáng kể (khoảng 15–20 mph), rồi nhẹ nhàng đánh lái trở lại mặt đường khi giao thông thông thoáng",
      explanation: "Cố đánh lái gắt trở lại mặt đường ở tốc độ cao có thể khiến xe nhà di động lao sang làn ngược chiều hoặc bị lật."
    },
    177: {
      question: "Nếu xe nhà di động bị trượt bánh sau (rear-wheel skid) trên mặt đường ướt, bạn nên xử lý để lấy lại kiểm soát như thế nào?",
      choices: [
        "Nhả chân ga và đánh lái theo hướng đuôi xe đang trượt (đánh lái theo hướng trượt) cho đến khi xe thẳng lại",
        "Đạp phanh gấp và đánh lái ngược chiều trượt",
        "Đạp ga mạnh hết cỡ"
      ],
      answerText: "Nhả chân ga và đánh lái theo hướng đuôi xe đang trượt (đánh lái theo hướng trượt) cho đến khi xe thẳng lại",
      explanation: "Nhả chân ga và đánh lái theo hướng trượt giúp lốp sau lấy lại độ bám đường và đưa xe thẳng lại theo quỹ đạo mong muốn."
    },
    178: {
      question: "Nếu tình huống khẩn cấp buộc bạn phải dừng xe nhà di động trên lề đường cao tốc vào ban đêm, hành khách nên chờ ở đâu?",
      choices: [
        "Đứng tụ tập ngay phía sau đuôi xe nhà di động",
        "Ở một vị trí an toàn cách xa dòng xe (như phía bên phải đằng sau lan can bảo vệ, hoặc ngồi bên trong xe RV có thắt dây an toàn nếu an toàn hơn đứng gần mặt đường)—tuyệt đối không đứng phía làn xe chạy",
        "Đi bộ dọc theo vạch phân làn đường"
      ],
      answerText: "Ở một vị trí an toàn cách xa dòng xe (như phía bên phải đằng sau lan can bảo vệ, hoặc ngồi bên trong xe RV có thắt dây an toàn nếu an toàn hơn đứng gần mặt đường)—tuyệt đối không đứng phía làn xe chạy",
      explanation: "Lề đường cao tốc cực kỳ nguy hiểm; không bao giờ đứng ở phía có xe chạy qua hoặc đứng sau đuôi xe RV đối diện dòng xe đang lao tới."
    },
    179: {
      question: "Cách an toàn nhất để xử lý đám cháy lốp xe trên xe nhà di động là gì?",
      choices: [
        "Đổ một cốc nước lên lốp",
        "Tiếp tục lái để gió thổi tắt ngọn lửa",
        "Tấp vào khu vực an toàn tránh xa tòa nhà hoặc bụi cây, sơ tán tất cả mọi người và gọi 911, vì cháy lốp rất dễ bùng phát trở lại ngay cả sau khi đã dùng bình chữa cháy"
      ],
      answerText: "Tấp vào khu vực an toàn tránh xa tòa nhà hoặc bụi cây, sơ tán tất cả mọi người và gọi 911, vì cháy lốp rất dễ bùng phát trở lại ngay cả sau khi đã dùng bình chữa cháy",
      explanation: "Cao su quá nóng giữ lượng nhiệt bên trong rất lớn và có thể bùng cháy lại nhiều lần; hãy đưa mọi người ra khoảng cách an toàn và để lính cứu hỏa xử lý."
    },
    180: {
      question: "Tại sao bạn nên tránh đốt pháo sáng cảnh báo (road flares) gần xe nhà di động bị tai nạn hoặc nghi ngờ có rò rỉ nhiên liệu/gas LP?",
      choices: [
        "Vì tia lửa hoặc ngọn lửa từ pháo sáng có thể kích nổ hơi nhiên liệu hoặc khí propane bị rò rỉ; hãy dùng tam giác phản quang thay thế",
        "Vì pháo sáng quá chói",
        "Vì pháo sáng quá nặng"
      ],
      answerText: "Vì tia lửa hoặc ngọn lửa từ pháo sáng có thể kích nổ hơi nhiên liệu hoặc khí propane bị rò rỉ; hãy dùng tam giác phản quang thay thế",
      explanation: "Tam giác phản quang an toàn hơn nhiều so với pháo sáng có lửa xung quanh xe nhà di động vốn mang cả nhiên liệu động cơ lẫn bình gas LP."
    },
    181: {
      question: "\"Lái nhanh vượt quá tầm chiếu sáng của đèn pha\" (overdriving your headlights) khi lái xe ban đêm có nghĩa là gì?",
      choices: [
        "Bật đèn pha chiếu xa suốt đêm",
        "Lái quá nhanh đến mức không thể dừng lại trong phạm vi khoảng cách được đèn pha chiếu sáng",
        "Lắp thêm đèn chiếu sáng phụ trên nóc xe"
      ],
      answerText: "Lái quá nhanh đến mức không thể dừng lại trong phạm vi khoảng cách được đèn pha chiếu sáng",
      explanation: "Vì xe nhà di động nặng cần quãng đường dừng rất dài, hãy giữ tốc độ ban đêm đủ thấp để có thể dừng an toàn trong tầm chiếu sáng của đèn pha."
    },
    182: {
      question: "Theo luật California, khi cách xe phía trước trong phạm vi bao nhiêu feet vào ban đêm thì bạn phải hạ đèn pha chiếu xa xuống đèn chiếu gần?",
      choices: [
        "100 feet",
        "200 feet",
        "300 feet (và trong phạm vi 500 feet đối với xe đi ngược chiều)"
      ],
      answerText: "300 feet (và trong phạm vi 500 feet đối với xe đi ngược chiều)",
      explanation: "Hãy hạ đèn pha chiếu xa khi cách xe chạy cùng chiều phía trước trong vòng 300 feet và cách xe đi ngược chiều trong vòng 500 feet để tránh làm chói mắt người lái khác."
    },
    183: {
      question: "Nếu đèn pha chiếu xa của xe đi ngược chiều chiếu thẳng gây chói mắt bạn vào ban đêm, bạn nên nhìn về hướng nào để tránh bị lóa mắt?",
      choices: [
        "Liếc nhẹ về phía vạch kẻ mép đường bên phải thay vì nhìn chằm chằm vào đèn pha xe ngược chiều",
        "Nhìn thẳng ngược lại vào đèn pha xe ngược chiều",
        "Nhắm mắt lại trong 3 giây"
      ],
      answerText: "Liếc nhẹ về phía vạch kẻ mép đường bên phải thay vì nhìn chằm chằm vào đèn pha xe ngược chiều",
      explanation: "Dùng mép đường bên phải làm điểm dẫn hướng giúp bạn giữ xe an toàn trong làn mà không bị mù tạm thời do ánh đèn chói."
    },
    184: {
      question: "Những dấu hiệu cảnh báo nào cho thấy người lái bị mệt mỏi trong chuyến đi dài bằng xe nhà di động, nghĩa là bạn phải tấp vào nghỉ ngơi ngay lập tức?",
      choices: [
        "Cảm thấy tỉnh táo và tập trung tốt",
        "Ngáp liên tục, mí mắt nặng trĩu, không nhớ vài dặm đường vừa lái qua hoặc xe bị lạng qua vạch kẻ làn",
        "Có thể hát theo nhạc trên radio"
      ],
      answerText: "Ngáp liên tục, mí mắt nặng trĩu, không nhớ vài dặm đường vừa lái qua hoặc xe bị lạng qua vạch kẻ làn",
      explanation: "Khi cơn mệt mỏi ập đến, giải pháp thực sự duy nhất là tấp vào trạm dừng nghỉ an toàn để chợp mắt—caffeine và nhạc lớn không thể chữa buồn ngủ."
    },
    185: {
      question: "Khi lái xe nhà di động dài 45 feet trên hành trình dài, bạn nên lên kế hoạch dừng nghỉ, duỗi người và kiểm tra xe bao lâu một lần?",
      choices: [
        "Mỗi 10 giờ",
        "Không bao giờ dừng cho đến khi cạn bình nhiên liệu",
        "Mỗi 2–3 giờ (hoặc khoảng mỗi 100–150 dặm)"
      ],
      answerText: "Mỗi 2–3 giờ (hoặc khoảng mỗi 100–150 dặm)",
      explanation: "Nghỉ ngơi mỗi 2–3 giờ giúp chống mệt mỏi và tạo cơ hội kiểm tra định kỳ lốp xe, phanh và các khớp nối kéo."
    },
    186: {
      question: "Tại sao việc bật đèn trong khoang xe hoặc để đèn bảng điều khiển quá sáng lại gây nguy hiểm khi lái xe ban đêm?",
      choices: [
        "Làm co đồng tử mắt và tạo ánh chói phản xạ trên kính chắn gió, làm giảm khả năng quan sát con đường tối phía trước",
        "Làm động cơ bị chết máy",
        "Làm tắt đèn hậu"
      ],
      answerText: "Làm co đồng tử mắt và tạo ánh chói phản xạ trên kính chắn gió, làm giảm khả năng quan sát con đường tối phía trước",
      explanation: "Hãy chỉnh đèn bảng điều khiển ở mức dịu mắt và tắt đèn chiếu sáng bên trong khoang xe khi lái ban đêm."
    },
    187: {
      question: "Khi nào luật California yêu cầu bạn phải bật đèn pha?",
      choices: [
        "Chỉ sau nửa đêm",
        "Từ 30 phút sau khi mặt trời lặn cho đến 30 phút trước khi mặt trời mọc, và bất cứ khi nào phải bật cần gạt nước kính chắn gió liên tục hoặc tầm nhìn dưới 1,000 feet",
        "Chỉ bên trong đường hầm"
      ],
      answerText: "Từ 30 phút sau khi mặt trời lặn cho đến 30 phút trước khi mặt trời mọc, và bất cứ khi nào phải bật cần gạt nước kính chắn gió liên tục hoặc tầm nhìn dưới 1,000 feet",
      explanation: "Luật California yêu cầu bật đèn pha (không chỉ đèn đỗ xe) bất cứ khi nào mưa, sương mù hoặc thời tiết buộc phải dùng cần gạt nước liên tục."
    },
    188: {
      question: "Điều gì giúp cải thiện tầm nhìn điểm mù vào ban đêm khi chuyển làn hoặc rẽ xe nhà di động?",
      choices: [
        "Gập hai gương chiếu hậu bên hông vào trong",
        "Tăng tốc chuyển làn càng nhanh càng tốt",
        "Giữ kính cửa sổ và cả hai gương chiếu hậu sạch sẽ, đồng thời đảm bảo tất cả đèn định vị bên hông sáng rõ và hoạt động tốt"
      ],
      answerText: "Giữ kính cửa sổ và cả hai gương chiếu hậu sạch sẽ, đồng thời đảm bảo tất cả đèn định vị bên hông sáng rõ và hoạt động tốt",
      explanation: "Bụi bẩn và xác côn trùng bám trên kính sẽ tán xạ ánh đèn pha từ xe phía sau vào ban đêm, khiến gương rất khó quan sát."
    },
    189: {
      question: "Việc uống thuốc kháng histamine (thuốc dị ứng), thuốc cảm cúm hoặc các thuốc gây buồn ngủ khác trước khi lái xe nhà di động có thể ảnh hưởng đến bạn như thế nào?",
      choices: [
        "Làm chậm thời gian phản xạ, gây buồn ngủ và tăng nguy cơ tai nạn (và về mặt pháp lý có thể bị coi là lái xe trong tình trạng suy giảm năng lực)",
        "Giúp bạn lái xe được lâu hơn",
        "Không có ảnh hưởng gì khi lái xe cỡ lớn"
      ],
      answerText: "Làm chậm thời gian phản xạ, gây buồn ngủ và tăng nguy cơ tai nạn (và về mặt pháp lý có thể bị coi là lái xe trong tình trạng suy giảm năng lực)",
      explanation: "Ngay cả thuốc không kê đơn cũng có thể làm suy giảm nghiêm trọng sự tỉnh táo và phản xạ; luôn đọc kỹ nhãn cảnh báo trước khi lái xe."
    },
    190: {
      question: "Tại sao tai nạn thường hay xảy ra vào lúc bình minh và hoàng hôn khi ánh sáng yếu?",
      choices: [
        "Vì mặt đường trơn trượt hơn ban ngày",
        "Vì mắt thích nghi chậm với sự thay đổi ánh sáng và một số tài xế chưa bật đèn pha, khiến việc ước lượng khoảng cách trở nên khó khăn",
        "Vì đèn tín hiệu giao thông bị tắt"
      ],
      answerText: "Vì mắt thích nghi chậm với sự thay đổi ánh sáng và một số tài xế chưa bật đèn pha, khiến việc ước lượng khoảng cách trở nên khó khăn",
      explanation: "Bật đèn pha xe nhà di động sớm vào lúc chạng vạng hoặc rạng đông giúp các tài xế khác dễ dàng nhìn thấy chiếc xe cỡ lớn của bạn hơn nhiều."
    },
    191: {
      question: "Tình huống: Bạn đang lái một chiếc xe nhà di động dài 44 feet dùng phanh hơi tiến gần một con dốc xuống có độ dốc 7% dài 4 dặm. Bạn nên làm gì ở đỉnh dốc?",
      choices: [
        "Xuống dốc ở số Drive (D) bình thường và rà phanh liên tục",
        "Chuyển sang số N (Neutral) để thả trôi êm ái xuống dốc",
        "Giảm tốc độ, về số thấp, bật phanh khí xả (nếu mặt đường khô) và sử dụng kỹ thuật phanh ngắt quãng (snub braking) để kiểm soát tốc độ"
      ],
      answerText: "Giảm tốc độ, về số thấp, bật phanh khí xả (nếu mặt đường khô) và sử dụng kỹ thuật phanh ngắt quãng (snub braking) để kiểm soát tốc độ",
      explanation: "Chọn số thấp tại đỉnh dốc và kết hợp phanh khí xả với kỹ thuật phanh ngắt quãng là quy trình chuẩn an toàn nhất cho dốc xuống đứng."
    },
    192: {
      question: "Tình huống: Bạn đang lái xe nhà di động dài 43 feet kéo theo một chiếc xe du lịch nặng 4,000 pound trên đường cao tốc California có biển giới hạn tốc độ 70 mph. Tốc độ hợp pháp tối đa của bạn là bao nhiêu?",
      choices: [
        "55 mph theo luật giới hạn tốc độ khi kéo xe của California",
        "70 mph theo biển báo trên đường cao tốc",
        "65 mph"
      ],
      answerText: "55 mph theo luật giới hạn tốc độ khi kéo xe của California",
      explanation: "Tại California, bất kỳ phương tiện nào kéo theo xe khác hoặc rơ-moóc đều bị giới hạn tốc độ tối đa 55 mph bất kể biển báo trên đường ghi cao hơn."
    },
    193: {
      question: "Tình huống: Khi đang lái xe nhà di động dùng phanh hơi trên đường cao tốc, đèn và còi cảnh báo áp suất khí thấp bất ngờ kích hoạt ở mức 58 psi. Bạn nên làm gì?",
      choices: [
        "Lái thêm 30 dặm nữa về nhà để sửa chữa",
        "Bật xi-nhan, giảm tốc độ và tấp vào lề đường dừng lại an toàn ngay lập tức trước khi áp suất tụt thêm và phanh lò xo khóa cứng bánh xe giữa dòng giao thông",
        "Tăng ga để máy nén bơm khí nhanh hơn"
      ],
      answerText: "Bật xi-nhan, giảm tốc độ và tấp vào lề đường dừng lại an toàn ngay lập tức trước khi áp suất tụt thêm và phanh lò xo khóa cứng bánh xe giữa dòng giao thông",
      explanation: "Cảnh báo áp suất thấp ở khoảng 60 psi là tín hiệu khẩn cấp buộc bạn phải dừng an toàn trước khi áp suất tụt xuống 20–45 psi và phanh lò xo tự động khóa cứng."
    },
    194: {
      question: "Tình huống: Bạn cần rẽ phải vào một con đường hẹp bằng xe nhà di động dài 45 feet có phần đuôi nhô dài trong khi có một chiếc xe du lịch đang dừng chờ ở làn bên trái sát cạnh bạn. Bạn phải cảnh giác điều gì nhất?",
      choices: [
        "Chỉ cản trước của xe",
        "Tăng tốc qua khúc cua càng nhanh càng tốt",
        "Cả phần đuôi bên trái văng ra va vào chiếc xe đang chờ (văng đuôi - tail swing) lẫn bánh sau bên phải leo lên lề đường (lệch quỹ đạo - off-tracking)"
      ],
      answerText: "Cả phần đuôi bên trái văng ra va vào chiếc xe đang chờ (văng đuôi - tail swing) lẫn bánh sau bên phải leo lên lề đường (lệch quỹ đạo - off-tracking)",
      explanation: "Người lái xe nhà di động phải quan sát cả hai gương khi vào cua hẹp để đồng thời đề phòng hiện tượng văng đuôi phía ngoài và lệch quỹ đạo phía trong."
    },
    195: {
      question: "Tình huống: Xe nhà di động của bạn cao 13 feet 2 inch, và bạn thấy cây cầu phía trước ghi biển \"Clearance 13 FT 2 IN\" (Chiều cao thông thủy 13 feet 2 inch). Bạn nên làm gì?",
      choices: [
        "Không cố đi qua bên dưới; việc trải lại mặt đường hoặc độ nhún hệ thống treo có thể gây va chạm—hãy dừng lại và tìm tuyến đường thay thế",
        "Lái thẳng qua vì thông số khớp chính xác",
        "Bám sát mép ngoài của vòm cầu để đi qua"
      ],
      answerText: "Không cố đi qua bên dưới; việc trải lại mặt đường hoặc độ nhún hệ thống treo có thể gây va chạm—hãy dừng lại và tìm tuyến đường thay thế",
      explanation: "Luôn chừa một khoảng dự phòng an toàn phía trên nóc xe RV; không bao giờ đánh cược với biển báo chiều cao bằng đúng chiều cao xe."
    },
    196: {
      question: "Tình huống: Bạn đang lùi xe nhà di động vào ô đậu xe với một người bạn làm người quan sát (spotter), bất ngờ người bạn đó bước khuất sau một góc ngoài tầm nhìn trong gương của bạn. Bạn phải làm gì?",
      choices: [
        "Tiếp tục lùi chậm thêm một chút nữa",
        "Dừng lại ngay lập tức cho đến khi bạn của bạn bước trở lại vào tầm nhìn rõ ràng trong gương chiếu hậu bên hông",
        "Chỉ dựa vào camera lùi và tiếp tục lùi"
      ],
      answerText: "Dừng lại ngay lập tức cho đến khi bạn của bạn bước trở lại vào tầm nhìn rõ ràng trong gương chiếu hậu bên hông",
      explanation: "Quy tắc vàng khi có người quan sát hướng dẫn là: nếu bạn mất dấu người quan sát, hãy dừng xe ngay lập tức."
    },
    197: {
      question: "Tình huống: Bạn đang lái xe nhà di động vào trạm nhiên liệu để đổ dầu diesel trong khi trên xe có mang theo bình gas LP (propane). Bạn phải làm gì trước khi tiến vào trụ bơm?",
      choices: [
        "Để tủ lạnh tiếp tục chạy bằng gas propane để giữ lạnh thức ăn",
        "Để máy phát điện chạy suốt thời gian đổ dầu",
        "Khóa van bình gas LP chính, tắt tất cả ngọn lửa mồi của các thiết bị dùng gas propane và tắt động cơ khi đổ nhiên liệu"
      ],
      answerText: "Khóa van bình gas LP chính, tắt tất cả ngọn lửa mồi của các thiết bị dùng gas propane và tắt động cơ khi đổ nhiên liệu",
      explanation: "Luôn khóa hệ thống gas LP chính, dập tắt mọi ngọn lửa mồi và tắt động cơ trước khi tiếp nhiên liệu tại bất kỳ trạm xăng dầu nào."
    },
    198: {
      question: "Tình huống: Lốp trước bên phải của xe nhà di động bất ngờ nổ lớn ở tốc độ 55 mph và xe bắt đầu bị kéo lệch sang phải. Bạn nên làm gì?",
      choices: [
        "Giữ chặt vô-lăng bằng cả hai tay để giữ xe trong làn đường, nhả chân ga để xe chậm lại tự nhiên mà không đạp phanh gấp, rồi nhẹ nhàng lái vào lề đường",
        "Đạp phanh sát sàn để dừng lại nhanh nhất có thể",
        "Giật mạnh vô-lăng hết cỡ sang trái ngay lập tức"
      ],
      answerText: "Giữ chặt vô-lăng bằng cả hai tay để giữ xe trong làn đường, nhả chân ga để xe chậm lại tự nhiên mà không đạp phanh gấp, rồi nhẹ nhàng lái vào lề đường",
      explanation: "Duy trì kiểm soát tay lái vững chắc và tránh phanh gấp là chìa khóa để xử lý an toàn khi bị nổ lốp trước."
    },
    199: {
      question: "Tình huống: Bạn có bằng lái xe Hạng B Phi thương mại và một người bạn đề nghị trả tiền để bạn lái chiếc xe nhà di động dài 42 feet của họ chở hàng hóa thương mại đến thành phố khác. Việc này có hợp pháp không?",
      choices: [
        "Có, vì chiếc xe dài dưới 45 feet",
        "Không, vì bằng lái xe Hạng B Phi thương mại chỉ dành riêng cho mục đích cá nhân và giải trí, không được dùng để chở thuê hay vận tải thương mại",
        "Có, nếu bạn chỉ lái vào cuối tuần"
      ],
      answerText: "Không, vì bằng lái xe Hạng B Phi thương mại chỉ dành riêng cho mục đích cá nhân và giải trí, không được dùng để chở thuê hay vận tải thương mại",
      explanation: "Điều khiển phương tiện cỡ lớn để chở thuê hoặc vận tải thương mại đòi hỏi phải có Bằng lái xe Thương mại (CDL)."
    },
    200: {
      question: "Tình huống: Bạn có bằng lái xe Hạng B Phi thương mại và muốn kéo một rơ-moóc chở thuyền có GVWR là 8,500 pound phía sau chiếc xe nhà di động dài 42 feet của mình. Việc này có được phép không?",
      choices: [
        "Không, bắt buộc phải có bằng lái xe Hạng A",
        "Chỉ được phép trên đường phố nội thành, không được đi trên đường cao tốc",
        "Có, vì rơ-moóc có GVWR từ 10,000 pound trở xuống, miễn là bạn không vượt quá GCWR của xe nhà di động và tuân thủ giới hạn tốc độ 55 mph khi kéo"
      ],
      answerText: "Có, vì rơ-moóc có GVWR từ 10,000 pound trở xuống, miễn là bạn không vượt quá GCWR của xe nhà di động và tuân thủ giới hạn tốc độ 55 mph khi kéo",
      explanation: "Bằng lái xe Hạng B Phi thương mại cho phép điều khiển xe nhà di động dài 40–45 feet đồng thời kéo rơ-moóc có GVWR từ 10,000 pound trở xuống, miễn là không vượt quá GCWR và tuân thủ tốc độ tối đa 55 mph khi kéo."
    }
  };

  if (typeof window.registerQuestionTranslations === 'function') {
    window.registerQuestionTranslations('nc-b', 'vi', data);
  } else {
    window.QUESTION_I18N = window.QUESTION_I18N || {};
    window.QUESTION_I18N['nc-b'] = window.QUESTION_I18N['nc-b'] || {};
    Object.keys(data).forEach(function (id) {
      window.QUESTION_I18N['nc-b'][id] = window.QUESTION_I18N['nc-b'][id] || {};
      window.QUESTION_I18N['nc-b'][id].vi = data[id];
    });
  }
})();
