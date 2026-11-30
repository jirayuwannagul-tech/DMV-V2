(function () {
  var data = {
    1: {
      question: "Tại California, người lái xe phải có bằng lái Hạng A Phi thương mại (Noncommercial Class A) khi kéo rơ-moóc du lịch có Tổng Trọng lượng Định mức của Xe (GVWR) là bao nhiêu?",
      choices: [
        "Trên 10.000 pound",
        "Trên 5.000 pound",
        "Trên 8.000 pound"
      ],
      answerText: "Trên 10.000 pound",
      explanation: "Luật California yêu cầu phải có bằng lái Hạng A Phi thương mại khi kéo rơ-moóc du lịch có GVWR trên 10.000 pound cho mục đích cá nhân, phi thương mại."
    },
    2: {
      question: "Đối với rơ-moóc du lịch loại khớp nối bánh xe thứ năm (fifth-wheel), GVWR phải vượt quá mức trọng lượng nào thì mới cần bằng lái Hạng A Phi thương mại?",
      choices: [
        "Trên 10.000 pound",
        "Trên 15.000 pound",
        "Trên 20.000 pound"
      ],
      answerText: "Trên 15.000 pound",
      explanation: "Bằng lái Hạng C cho phép kéo rơ-moóc du lịch loại fifth-wheel có GVWR tối đa 15.000 pound. Nếu GVWR trên 15.000 pound, cần phải có bằng lái Hạng A Phi thương mại."
    },
    3: {
      question: "GVWR tối đa của một rơ-moóc du lịch mà người có bằng lái Hạng C thông thường được phép kéo cho mục đích cá nhân là bao nhiêu?",
      choices: [
        "6.000 pound trở xuống",
        "15.000 pound trở xuống",
        "10.000 pound trở xuống"
      ],
      answerText: "10.000 pound trở xuống",
      explanation: "Người có bằng lái Hạng C có thể kéo rơ-moóc du lịch có GVWR từ 10.000 pound trở xuống mà không cần bằng lái Hạng A Phi thương mại."
    },
    4: {
      question: "Bằng lái Hạng A Phi thương mại khác với bằng lái Hạng A Thương mại (CDL) như thế nào?",
      choices: [
        "Dùng để kéo các rơ-moóc cỡ lớn cho mục đích cá nhân, phi thương mại thay vì mục đích thương mại",
        "Chỉ dùng để lái xe taxi và xe buýt chở khách",
        "Không yêu cầu thi lái xe thực hành tại DMV"
      ],
      answerText: "Dùng để kéo các rơ-moóc cỡ lớn cho mục đích cá nhân, phi thương mại thay vì mục đích thương mại",
      explanation: "Bằng lái Hạng A Phi thương mại dành cho người lái xe tư nhân kéo xe nhà di động (RV) hoặc rơ-moóc cỡ lớn vượt quá giới hạn Hạng C mà không nhận thù lao hay vận chuyển thương mại."
    },
    5: {
      question: "Nếu bạn muốn lái một xe nhà di động (housecar/motorhome) dài 43 feet mà không kéo theo rơ-moóc, bạn cần loại bằng lái nào?",
      choices: [
        "Hạng C",
        "Hạng B Phi thương mại",
        "Hạng M1 cho xe mô tô"
      ],
      answerText: "Hạng B Phi thương mại",
      explanation: "Xe nhà di động dài trên 40 feet nhưng không quá 45 feet yêu cầu bằng lái Hạng B Phi thương mại (bằng lái Hạng A Phi thương mại cũng bao gồm quyền lái loại xe này)."
    },
    6: {
      question: "Khi nộp đơn xin bằng lái Hạng A Phi thương mại, DMV yêu cầu loại giấy chứng nhận sức khỏe nào?",
      choices: [
        "Giấy chứng nhận kiểm định sơn xe",
        "Hóa đơn mua nhiên liệu",
        "Mẫu đơn DL 546A (Bảng Câu hỏi Sức khỏe)"
      ],
      answerText: "Mẫu đơn DL 546A (Bảng Câu hỏi Sức khỏe)",
      explanation: "Người nộp đơn xin bằng lái Hạng A Phi thương mại phải nộp Bảng Câu hỏi Sức khỏe (Mẫu đơn DL 546A) để xác nhận đủ điều kiện thể chất để lái xe."
    },
    7: {
      question: "Khi tham gia bài thi lái xe thực hành cho bằng lái Hạng A Phi thương mại, bạn phải mang loại xe nào đến dự thi?",
      choices: [
        "Tổ hợp xe kéo và rơ-moóc đáp ứng các tiêu chuẩn về kích thước và trọng lượng của bằng lái Hạng A Phi thương mại",
        "Xe sedan cỡ nhỏ",
        "Xe mô tô hai bánh"
      ],
      answerText: "Tổ hợp xe kéo và rơ-moóc đáp ứng các tiêu chuẩn về kích thước và trọng lượng của bằng lái Hạng A Phi thương mại",
      explanation: "Bài thi lái xe thực hành Hạng A Phi thương mại phải được thực hiện trên tổ hợp xe kéo và rơ-moóc đủ điều kiện của hạng bằng lái này."
    },
    8: {
      question: "Ý nghĩa đúng của từ 'Phi thương mại' (Noncommercial) trong bằng lái Hạng A Phi thương mại là gì?",
      choices: [
        "Chỉ được lái xe vào ban ngày",
        "Lái xe cho mục đích giải trí hoặc cá nhân, không dùng cho thương mại hay chở thuê",
        "Chỉ được lái xe trong phạm vi thành phố"
      ],
      answerText: "Lái xe cho mục đích giải trí hoặc cá nhân, không dùng cho thương mại hay chở thuê",
      explanation: "Phi thương mại có nghĩa là sử dụng cho mục đích cá nhân hoặc giải trí, không liên quan đến việc vận chuyển hàng hóa hoặc hành khách thương mại để lấy tiền công."
    },
    9: {
      question: "Nếu người có bằng lái Hạng C kéo một rơ-moóc chở gia súc có GVWR 12.000 pound cho mục đích cá nhân, nhận định nào sau đây là đúng?",
      choices: [
        "Được phép kéo hợp pháp bằng bằng lái Hạng C",
        "Cần có bằng lái Hạng M2",
        "Cần có bằng lái Hạng A Phi thương mại"
      ],
      answerText: "Cần có bằng lái Hạng A Phi thương mại",
      explanation: "Bất kỳ rơ-moóc nào không phải loại fifth-wheel (bao gồm rơ-moóc chở gia súc hoặc rơ-moóc du lịch) có GVWR trên 10.000 pound đều yêu cầu bằng lái Hạng A Phi thương mại."
    },
    10: {
      question: "Trước khi bắt đầu bài thi lái xe thực hành Hạng A Phi thương mại, giám khảo DMV sẽ kiểm tra điều gì đầu tiên?",
      choices: [
        "Giấy đăng ký xe, bằng chứng bảo hiểm và các thiết bị an toàn cơ bản trên xe kéo và rơ-moóc",
        "Độ sạch sẽ của hàng ghế sau",
        "Thương hiệu của hệ thống âm thanh"
      ],
      answerText: "Giấy đăng ký xe, bằng chứng bảo hiểm và các thiết bị an toàn cơ bản trên xe kéo và rơ-moóc",
      explanation: "Giám khảo DMV kiểm tra giấy đăng ký xe, bằng chứng trách nhiệm tài chính (bảo hiểm) và các thiết bị an toàn (đèn, phanh, lốp, móc kéo) trước khi bắt đầu bài thi lái xe."
    },
    11: {
      question: "Chiều dài tổng hợp tối đa theo luật California cho một tổ hợp xe kéo và rơ-moóc là bao nhiêu?",
      choices: [
        "55 feet",
        "65 feet",
        "75 feet"
      ],
      answerText: "65 feet",
      explanation: "Tổng chiều dài kết hợp của xe kéo và rơ-moóc tại California không được vượt quá 65 feet."
    },
    12: {
      question: "Chiều dài tối đa theo luật California cho một rơ-moóc đơn lẻ là bao nhiêu?",
      choices: [
        "35 feet",
        "48 feet",
        "40 feet"
      ],
      answerText: "40 feet",
      explanation: "Một rơ-moóc đơn lẻ tại California không được dài quá 40 feet (trừ một số ngoại lệ cụ thể theo luật định cho một số loại rơ-moóc nhất định)."
    },
    13: {
      question: "Chiều rộng tối đa hợp pháp đối với rơ-moóc bao gồm cả hàng hóa trên đường bộ California (không tính gương chiếu hậu bên hông) là bao nhiêu?",
      choices: [
        "102 inch (8,5 feet)",
        "96 inch (8 feet)",
        "120 inch (10 feet)"
      ],
      answerText: "102 inch (8,5 feet)",
      explanation: "Chiều rộng tối đa hợp pháp của xe và hàng hóa tại California là 102 inch, tương đương 8,5 feet."
    },
    14: {
      question: "Chiều cao tối đa hợp pháp cho xe kéo và rơ-moóc tại California là bao nhiêu?",
      choices: [
        "12 feet",
        "14 feet",
        "13 feet 6 inch"
      ],
      answerText: "14 feet",
      explanation: "Chiều cao tối đa hợp pháp của xe và hàng hóa tại California là 14 feet tính từ mặt đường."
    },
    15: {
      question: "GVWR (Tổng Trọng lượng Định mức của Xe) có nghĩa là gì?",
      choices: [
        "Trọng lượng rỗng của xe không tính nhiên liệu",
        "Chỉ tính trọng lượng của trục trước",
        "Tổng trọng lượng an toàn tối đa của xe, bao gồm hàng hóa và hành khách, theo quy định của nhà sản xuất"
      ],
      answerText: "Tổng trọng lượng an toàn tối đa của xe, bao gồm hàng hóa và hành khách, theo quy định của nhà sản xuất",
      explanation: "GVWR là mức tổng trọng lượng toàn tải tối đa mà nhà sản xuất thiết kế để xe hoặc rơ-moóc có thể chở một cách an toàn."
    },
    16: {
      question: "GCWR (Tổng Trọng lượng Định mức Tổ hợp Xe) có nghĩa là gì?",
      choices: [
        "Tổng trọng lượng kết hợp tối đa cho phép của cả xe kéo và rơ-moóc, bao gồm toàn bộ hàng hóa",
        "Chỉ tính trọng lượng của bộ móc kéo",
        "Trọng lượng của bình nước và bình gas propane trong rơ-moóc"
      ],
      answerText: "Tổng trọng lượng kết hợp tối đa cho phép của cả xe kéo và rơ-moóc, bao gồm toàn bộ hàng hóa",
      explanation: "GCWR là tổng trọng lượng kết hợp tối đa của xe kéo và rơ-moóc được kéo mà xe kéo có thể kéo và phanh một cách an toàn."
    },
    17: {
      question: "GAWR (Tổng Trọng lượng Định mức Trục Xe) là gì?",
      choices: [
        "Mức tiêu thụ nhiên liệu của xe",
        "Trọng lượng tối đa mà từng trục xe riêng lẻ có thể chịu tải an toàn",
        "Chiều dài cơ sở của rơ-moóc"
      ],
      answerText: "Trọng lượng tối đa mà từng trục xe riêng lẻ có thể chịu tải an toàn",
      explanation: "GAWR quy định khả năng chịu tải an toàn tối đa cho từng trục trước hoặc trục sau nhằm ngăn ngừa gãy trục hoặc nổ lốp."
    },
    18: {
      question: "Nếu nhãn VIN/chứng nhận trên rơ-moóc ghi GVWR là 12.000 pound, nhưng trọng lượng cân thực tế là 13.000 pound, bạn nên làm gì?",
      choices: [
        "Tiếp tục lái xe miễn là lốp được bơm căng đầy đủ",
        "Tăng tốc lên 65 dặm/giờ để đến nơi nhanh hơn",
        "Dỡ bớt hàng hóa cho đến khi trọng lượng thực tế không vượt quá 12.000 pound"
      ],
      answerText: "Dỡ bớt hàng hóa cho đến khi trọng lượng thực tế không vượt quá 12.000 pound",
      explanation: "Không bao giờ vượt quá GVWR của nhà sản xuất. Hệ thống phanh, trục và khung gầm không được thiết kế để chịu tải an toàn vượt quá giới hạn đó."
    },
    19: {
      question: "Thiết bị nào được pháp luật cho phép nhô ra ngoài giới hạn chiều rộng tối đa 102 inch của xe?",
      choices: [
        "Gương chiếu hậu bên hông và các thiết bị an toàn bắt buộc trong giới hạn luật định",
        "Hộp dụng cụ gắn bên hông",
        "Bậc lên xuống bên hông chưa gập lại"
      ],
      answerText: "Gương chiếu hậu bên hông và các thiết bị an toàn bắt buộc trong giới hạn luật định",
      explanation: "Luật California cho phép gương chiếu hậu bên hông và một số đèn hoặc thiết bị an toàn bắt buộc nhô ra ngoài giới hạn 102 inch trong phạm vi quy định."
    },
    20: {
      question: "Tại sao việc biết chính xác chiều cao của rơ-moóc (bao gồm cả máy điều hòa gắn trên nóc) trước khi khởi hành lại quan trọng?",
      choices: [
        "Để tính phí cầu đường",
        "Để tránh va chạm vào cầu vượt thấp, cành cây hoặc mái che trạm xăng",
        "Để điều chỉnh gương chiếu hậu trong xe"
      ],
      answerText: "Để tránh va chạm vào cầu vượt thấp, cành cây hoặc mái che trạm xăng",
      explanation: "Biết chính xác chiều cao rơ-moóc giúp phòng tránh va chạm với cầu thấp, mái che trạm xăng và biển báo phía trên cao."
    },
    21: {
      question: "Giới hạn tốc độ tối đa theo luật California đối với bất kỳ xe nào kéo rơ-moóc trên đường cao tốc là bao nhiêu?",
      choices: [
        "65 dặm/giờ",
        "70 dặm/giờ",
        "55 dặm/giờ"
      ],
      answerText: "55 dặm/giờ",
      explanation: "Tại California, mọi xe kéo rơ-moóc đều bị giới hạn tốc độ tối đa là 55 dặm/giờ, ngay cả khi có biển báo tốc độ cao hơn dành cho xe du lịch."
    },
    22: {
      question: "Khi kéo rơ-moóc trên đường cao tốc nhiều làn, bạn phải lái xe ở làn nào?",
      choices: [
        "Làn ngoài cùng bên phải hoặc làn được chỉ định cho xe tải và xe kéo rơ-moóc",
        "Làn ngoài cùng bên trái (làn chạy nhanh)",
        "Bất kỳ làn nào bạn thích"
      ],
      answerText: "Làn ngoài cùng bên phải hoặc làn được chỉ định cho xe tải và xe kéo rơ-moóc",
      explanation: "Xe kéo rơ-moóc phải đi ở làn ngoài cùng bên phải và chỉ được dùng làn ngay bên trái kế tiếp để vượt trên đường cao tốc có từ bốn làn trở lên cùng chiều."
    },
    23: {
      question: "Trên đường cao tốc có từ bốn làn trở lên cùng chiều, xe kéo rơ-moóc được phép sử dụng làn nào để vượt?",
      choices: [
        "Làn ngoài cùng bên trái",
        "Làn ngay bên trái của làn ngoài cùng bên phải (làn thứ hai tính từ bên phải)",
        "Lề đường bên phải"
      ],
      answerText: "Làn ngay bên trái của làn ngoài cùng bên phải (làn thứ hai tính từ bên phải)",
      explanation: "Trên đường cao tốc có từ bốn làn trở lên cùng chiều, xe kéo rơ-moóc phải đi ở làn bên phải và chỉ được dùng làn ngay bên trái của làn đó khi vượt."
    },
    24: {
      question: "Trên đường cao tốc hai làn, nếu có bao nhiêu xe trở lên nối đuôi phía sau tổ hợp xe kéo của bạn thì bạn phải tấp vào làn nhường đường (turnout) để cho họ vượt?",
      choices: [
        "3 xe trở lên",
        "10 xe trở lên",
        "5 xe trở lên"
      ],
      answerText: "5 xe trở lên",
      explanation: "Luật California yêu cầu xe chạy chậm trên đường cao tốc hai làn phải tấp vào làn nhường đường khi an toàn mỗi khi có từ 5 xe trở lên xếp hàng phía sau."
    },
    25: {
      question: "Khi kéo rơ-moóc trong điều kiện đường sá bình thường, khoảng cách bám đuôi tối thiểu bạn nên duy trì phía sau xe đi trước là bao nhiêu?",
      choices: [
        "4 giây trở lên",
        "2 giây",
        "1 giây"
      ],
      answerText: "4 giây trở lên",
      explanation: "Tổ hợp xe kéo nặng hơn nhiều và cần quãng đường dừng dài hơn, vì vậy bạn nên duy trì khoảng cách tối thiểu 4 giây và tăng thêm trên đường trơn trượt."
    },
    26: {
      question: "Khi kéo rơ-moóc đi qua khu vực công trường hoặc nơi có biển báo giới hạn tốc độ thấp hơn 55 dặm/giờ, chẳng hạn 45 dặm/giờ, bạn phải làm gì?",
      choices: [
        "Bạn luôn được phép chạy 55 dặm/giờ",
        "Tuân thủ giới hạn tốc độ thấp hơn trên biển báo (45 dặm/giờ)",
        "Lái ở làn ngoài cùng bên trái với tốc độ 50 dặm/giờ"
      ],
      answerText: "Tuân thủ giới hạn tốc độ thấp hơn trên biển báo (45 dặm/giờ)",
      explanation: "55 dặm/giờ là giới hạn tốc độ tối đa hợp pháp khi kéo rơ-moóc; bất cứ khi nào có biển báo giới hạn tốc độ thấp hơn, bạn phải luôn tuân thủ mức giới hạn thấp hơn đó."
    },
    27: {
      question: "Trong trường hợp nào xe kéo rơ-moóc được phép tạm thời đi vào làn ngoài cùng bên trái trên đường cao tốc nhiều làn?",
      choices: [
        "Khi bạn muốn chạy nhanh hơn ở mức 65 dặm/giờ",
        "Khi không có xe nào phía sau",
        "Khi chuẩn bị rẽ trái hoặc tránh vật cản hay mối nguy hiểm ở làn bên phải"
      ],
      answerText: "Khi chuẩn bị rẽ trái hoặc tránh vật cản hay mối nguy hiểm ở làn bên phải",
      explanation: "Xe kéo rơ-moóc bị cấm đi vào làn bên trái trừ khi chuẩn bị rẽ trái, rẽ ra lối thoát bên trái hoặc tránh mối nguy hiểm trên đường một cách an toàn."
    },
    28: {
      question: "Tại sao luật California giới hạn tốc độ tối đa của xe kéo rơ-moóc ở mức 55 dặm/giờ?",
      choices: [
        "Để rút ngắn quãng đường phanh, ngăn ngừa rơ-moóc bị lắc ngang và duy trì khả năng kiểm soát xe",
        "Để giảm chi phí thuế đường bộ",
        "Để xe tải dễ vượt hơn"
      ],
      answerText: "Để rút ngắn quãng đường phanh, ngăn ngừa rơ-moóc bị lắc ngang và duy trì khả năng kiểm soát xe",
      explanation: "Lái xe vượt quá 55 dặm/giờ làm tăng đáng kể nguy cơ rơ-moóc bị lắc ngang và kéo dài quãng đường phanh một cách nguy hiểm."
    },
    29: {
      question: "Khi thấy biển báo ghi 'Trucks and Trailers Use Right Lane' (Xe tải và Rơ-moóc đi làn bên phải), bạn nên làm gì?",
      choices: [
        "Bật đèn cảnh báo khẩn cấp và đi ở làn giữa",
        "Chuyển sang làn ngoài cùng bên phải theo chỉ dẫn của biển báo",
        "Tăng tốc để vượt qua biển báo nhanh nhất có thể"
      ],
      answerText: "Chuyển sang làn ngoài cùng bên phải theo chỉ dẫn của biển báo",
      explanation: "Biển báo hiệu lệnh này yêu cầu xe tải và xe kéo rơ-moóc phải đi ở làn bên phải để đảm bảo an toàn và lưu thông giao thông."
    },
    30: {
      question: "Khi kéo rơ-moóc trong mưa lớn hoặc sương mù dày đặc, bạn nên điều chỉnh khoảng cách bám đuôi như thế nào?",
      choices: [
        "Giảm xuống còn 2 giây",
        "Giữ nguyên ở mức 3 giây",
        "Tăng khoảng cách bám đuôi lớn hơn nhiều so với bình thường (chẳng hạn 6 giây trở lên)"
      ],
      answerText: "Tăng khoảng cách bám đuôi lớn hơn nhiều so với bình thường (chẳng hạn 6 giây trở lên)",
      explanation: "Mặt đường ướt và tầm nhìn hạn chế làm tăng mạnh quãng đường dừng xe, đòi hỏi khoảng không gian an toàn phía trước lớn hơn nhiều."
    },
    31: {
      question: "Xích an toàn của rơ-moóc phải được gắn vào xe kéo như thế nào?",
      choices: [
        "Bắt chéo hình chữ X bên dưới thanh kéo của rơ-moóc",
        "Gắn thẳng và song song với nhau",
        "Cuộn gọn trên rơ-moóc mà không cần gắn vào xe kéo"
      ],
      answerText: "Bắt chéo hình chữ X bên dưới thanh kéo của rơ-moóc",
      explanation: "Bắt chéo xích an toàn bên dưới thanh kéo tạo thành một giá đỡ giúp hứng lấy thanh kéo và ngăn nó đập xuống mặt đường nếu khớp nối bị tuột."
    },
    32: {
      question: "Dây cáp của công tắc phanh tự động khi đứt móc (breakaway brake switch) phải được gắn vào đâu trên xe kéo?",
      choices: [
        "Kẹp vào xích an toàn",
        "Gắn trực tiếp vào khung gầm xe kéo hoặc điểm neo cố định, tách biệt với xích an toàn",
        "Quấn quanh bi kéo"
      ],
      answerText: "Gắn trực tiếp vào khung gầm xe kéo hoặc điểm neo cố định, tách biệt với xích an toàn",
      explanation: "Dây cáp phanh khẩn cấp khi đứt móc phải được cố định trực tiếp vào khung gầm xe kéo—không bao giờ gắn vào xích an toàn hay bộ phận tháo rời—để kích hoạt ngay lập tức nếu rơ-moóc tách rời."
    },
    33: {
      question: "Chức năng của công tắc phanh tự động khi đứt móc (breakaway brake switch) là gì?",
      choices: [
        "Bật đèn cảnh báo khẩn cấp khi đỗ xe",
        "Ngắt dầu động cơ của xe kéo",
        "Kích hoạt ắc-quy của rơ-moóc để hãm và khóa phanh rơ-moóc ngay lập tức nếu rơ-moóc tách khỏi xe kéo"
      ],
      answerText: "Kích hoạt ắc-quy của rơ-moóc để hãm và khóa phanh rơ-moóc ngay lập tức nếu rơ-moóc tách khỏi xe kéo",
      explanation: "Nếu rơ-moóc bị tuột khỏi xe kéo, dây cáp sẽ giật chốt công tắc, tự động cấp điện từ ắc-quy rơ-moóc cho hệ thống phanh để dừng rơ-moóc lại."
    },
    34: {
      question: "Xích an toàn của rơ-moóc nên có độ chùng bao nhiêu?",
      choices: [
        "Đủ chùng để cho phép rẽ gắt hết cỡ mà không bị căng vướng, nhưng không quá lỏng đến mức kéo lê trên mặt đường",
        "Kéo căng hoàn toàn để rơ-moóc không thể xoay",
        "Đủ lỏng để kéo lê nhẹ trên mặt đường"
      ],
      answerText: "Đủ chùng để cho phép rẽ gắt hết cỡ mà không bị căng vướng, nhưng không quá lỏng đến mức kéo lê trên mặt đường",
      explanation: "Xích quá lỏng có thể kéo lê trên mặt đường và bị mài mòn đứt, trong khi xích quá căng sẽ cản trở khi vào cua gắt."
    },
    35: {
      question: "Yếu tố quan trọng nhất khi ghép nối bi kéo (hitch ball) và khớp nối rơ-moóc (coupler) là gì?",
      choices: [
        "Màu sắc của chúng phải khớp với xe",
        "Đường kính bi kéo và định mức chịu tải phải khớp chính xác với yêu cầu của khớp nối và rơ-moóc",
        "Dùng bi kéo nhỏ hơn một chút để khớp nối dễ trượt vào"
      ],
      answerText: "Đường kính bi kéo và định mức chịu tải phải khớp chính xác với yêu cầu của khớp nối và rơ-moóc",
      explanation: "Bi kéo và khớp nối phải khớp chính xác về đường kính và có định mức chịu tải tối thiểu bằng GVWR của rơ-moóc, nếu không rơ-moóc có thể bị tuột khi đang chạy."
    },
    36: {
      question: "Mục đích của móc kéo phân bổ trọng lượng (weight-distributing hitch) là gì?",
      choices: [
        "Để tăng tốc độ tối đa của xe",
        "Để thay thế hoàn toàn xích an toàn",
        "Để phân bổ đều trọng lượng thanh kéo sang trục trước của xe kéo và các trục của rơ-moóc"
      ],
      answerText: "Để phân bổ đều trọng lượng thanh kéo sang trục trước của xe kéo và các trục của rơ-moóc",
      explanation: "Móc kéo phân bổ trọng lượng giúp ngăn phần đuôi xe kéo bị xệ xuống và phần đầu xe bị nhổng lên, từ đó cải thiện khả năng đánh lái và phanh."
    },
    37: {
      question: "Sau khi hạ khớp nối xuống bi kéo và gài chốt khóa, bạn nên kiểm tra như thế nào để chắc chắn khớp nối đã khóa chặt?",
      choices: [
        "Quay kích thanh kéo lên nhẹ một chút để xác nhận khớp nối vẫn khóa chặt vào bi kéo mà không bị tách rời",
        "Tăng tốc mạnh ngay lập tức",
        "Buộc một sợi dây thừng lên khớp nối"
      ],
      answerText: "Quay kích thanh kéo lên nhẹ một chút để xác nhận khớp nối vẫn khóa chặt vào bi kéo mà không bị tách rời",
      explanation: "Nâng nhẹ bằng kích thanh kéo và cắm chốt an toàn của khớp nối giúp xác minh khớp nối đã ngậm chặt hoàn toàn quanh bi kéo."
    },
    38: {
      question: "Loại rơ-moóc nào thường được miễn sử dụng xích an toàn bắt chéo?",
      choices: [
        "Rơ-moóc chở thuyền",
        "Rơ-moóc du lịch loại khớp nối bánh xe thứ năm (fifth-wheel)",
        "Rơ-moóc chở hàng đa dụng cỡ nhỏ"
      ],
      answerText: "Rơ-moóc du lịch loại khớp nối bánh xe thứ năm (fifth-wheel)",
      explanation: "Rơ-moóc loại fifth-wheel kết nối bằng chốt kéo (kingpin) và mâm kéo gắn trên thùng xe bán tải thay vì khớp nối bi kéo thông thường có xích an toàn."
    },
    39: {
      question: "Đầu nối điện 7 chân (7-pin) giữa xe kéo và rơ-moóc cấp nguồn cho những hệ thống nào?",
      choices: [
        "Chỉ đèn pha của xe kéo",
        "Chỉ máy điều hòa của rơ-moóc",
        "Đèn hậu, đèn phanh, đèn xi-nhan, phanh điện rơ-moóc và sạc ắc-quy rơ-moóc"
      ],
      answerText: "Đèn hậu, đèn phanh, đèn xi-nhan, phanh điện rơ-moóc và sạc ắc-quy rơ-moóc",
      explanation: "Đầu nối 7 chân kết nối toàn bộ các tín hiệu đèn bắt buộc cũng như phanh điện rơ-moóc và nguồn phụ 12 volt để sạc ắc-quy cho rơ-moóc."
    },
    40: {
      question: "Nếu bạn phát hiện dây cáp công tắc phanh tự động khi đứt móc quá dài và gần chạm đất, bạn nên làm gì?",
      choices: [
        "Cuộn vòng hoặc điều chỉnh độ dài dây cáp phù hợp mà không để rối vào xích an toàn",
        "Cắt ngắn dây cáp",
        "Tạm thời tháo dây cáp ra"
      ],
      answerText: "Cuộn vòng hoặc điều chỉnh độ dài dây cáp phù hợp mà không để rối vào xích an toàn",
      explanation: "Điều chỉnh dây cáp sao cho không bị kéo lê trên đường, đồng thời vẫn đủ độ chùng để không vô tình bị giật ra khi vào cua gắt."
    },
    41: {
      question: "Trọng lượng thanh kéo (tongue weight) được khuyến nghị cho một rơ-moóc du lịch thông thường chiếm bao nhiêu phần trăm tổng trọng lượng toàn tải của rơ-moóc?",
      choices: [
        "1% – 5%",
        "10% – 15%",
        "30% – 40%"
      ],
      answerText: "10% – 15%",
      explanation: "Trọng lượng thanh kéo nên chiếm khoảng 10% đến 15% tổng trọng lượng rơ-moóc để duy trì độ ổn định và giúp ngăn ngừa hiện tượng lắc ngang."
    },
    42: {
      question: "Điều gì xảy ra khi đang lái xe nếu trọng lượng thanh kéo của rơ-moóc quá nhẹ (ví dụ dưới 10%)?",
      choices: [
        "Tiết kiệm nhiên liệu hơn",
        "Phần đầu xe kéo bị chúi xuống quá thấp",
        "Rơ-moóc rất dễ bị lắc ngang và trở nên khó kiểm soát"
      ],
      answerText: "Rơ-moóc rất dễ bị lắc ngang và trở nên khó kiểm soát",
      explanation: "Trọng lượng thanh kéo không đủ khiến phần đuôi rơ-moóc nặng hơn, gây ra hiện tượng văng đuôi hoặc lắc ngang nguy hiểm ở tốc độ cao."
    },
    43: {
      question: "Trọng lượng thanh kéo quá nặng ảnh hưởng đến xe kéo như thế nào?",
      choices: [
        "Đuôi xe bị xệ, đầu xe bị nhổng lên, tay lái trở nên nhẹ bất thường và hiệu quả phanh bánh trước giảm sút",
        "Rơ-moóc bị nhấc bổng khỏi mặt đường",
        "Đèn hậu của rơ-moóc sáng hơn"
      ],
      answerText: "Đuôi xe bị xệ, đầu xe bị nhổng lên, tay lái trở nên nhẹ bất thường và hiệu quả phanh bánh trước giảm sút",
      explanation: "Quá nhiều trọng lượng đè lên phía sau xe kéo làm nhấc trục trước lên, giảm độ bám đường của lốp trước khi đánh lái và phanh, đồng thời làm đèn pha chiếu quá cao."
    },
    44: {
      question: "Cách chất hàng nặng đúng kỹ thuật bên trong rơ-moóc là gì?",
      choices: [
        "Đặt ở sát phía cuối đuôi rơ-moóc",
        "Đặt càng thấp càng tốt, ngay phía trên hoặc hơi nhích về phía trước các trục của rơ-moóc",
        "Cất trong các tủ treo cao nhất phía trên"
      ],
      answerText: "Đặt càng thấp càng tốt, ngay phía trên hoặc hơi nhích về phía trước các trục của rơ-moóc",
      explanation: "Xếp đồ nặng ở vị trí thấp và hơi lệch về phía trước trục bánh xe giúp giữ trọng tâm thấp và đạt được trọng lượng thanh kéo phù hợp."
    },
    45: {
      question: "Theo nguyên tắc chất hàng chung, khoảng bao nhiêu phần trăm trọng lượng hàng hóa nên được đặt ở nửa phía trước của rơ-moóc?",
      choices: [
        "Khoảng 20%",
        "Khoảng 90%",
        "Khoảng 60%"
      ],
      answerText: "Khoảng 60%",
      explanation: "Đặt khoảng 60% trọng lượng hàng hóa ở nửa phía trước rơ-moóc giúp tạo trọng lượng thanh kéo hợp lý và giảm nguy cơ lắc ngang."
    },
    46: {
      question: "Tại sao bạn nên tránh chở hàng nặng trên nóc của xe kéo hoặc rơ-moóc?",
      choices: [
        "Nó làm nâng cao trọng tâm, tăng nguy cơ lật xe khi vào cua hoặc gặp gió ngang",
        "Nó làm biển báo giao thông khó đọc hơn",
        "Nó khiến máy điều hòa phải hoạt động mạnh hơn"
      ],
      answerText: "Nó làm nâng cao trọng tâm, tăng nguy cơ lật xe khi vào cua hoặc gặp gió ngang",
      explanation: "Hàng nặng trên nóc làm nâng cao trọng tâm, khiến xe mất ổn định và dễ bị lật hơn nhiều."
    },
    47: {
      question: "Trọng lượng nên được phân bổ từ trái sang phải trong rơ-moóc như thế nào?",
      choices: [
        "Chỉ tập trung đồ nặng sang bên phải",
        "Phân bổ trọng lượng càng đều càng tốt giữa bên trái và bên phải",
        "Chỉ tập trung đồ nặng sang bên trái"
      ],
      answerText: "Phân bổ trọng lượng càng đều càng tốt giữa bên trái và bên phải",
      explanation: "Chất hàng cân bằng giữa hai bên giúp lốp và hệ thống treo mòn đều, đồng thời mang lại cảm giác lái ổn định khi vào cua."
    },
    48: {
      question: "Đối với rơ-moóc du lịch loại fifth-wheel, bao nhiêu phần trăm tổng trọng lượng rơ-moóc thường đè lên thùng xe bán tải (trọng lượng chốt kéo / pin weight)?",
      choices: [
        "5% – 8%",
        "45% – 50%",
        "15% – 25%"
      ],
      answerText: "15% – 25%",
      explanation: "Rơ-moóc loại fifth-wheel được thiết kế để đặt khoảng 15% đến 25% tổng trọng lượng của nó lên thùng xe bán tải kéo dưới dạng trọng lượng chốt kéo."
    },
    49: {
      question: "Mối nguy hiểm lớn nhất khi không chằng buộc cố định hàng hóa bên trong rơ-moóc là gì?",
      choices: [
        "Hàng hóa có thể xê dịch khi phanh hoặc rẽ, làm thay đổi đột ngột trọng tâm xe",
        "Sơn bên ngoài rơ-moóc sẽ nhanh phai màu hơn",
        "Ắc-quy sẽ nhanh hết điện hơn"
      ],
      answerText: "Hàng hóa có thể xê dịch khi phanh hoặc rẽ, làm thay đổi đột ngột trọng tâm xe",
      explanation: "Các vật nặng không được cố định có thể trượt hoặc lăn khi vào cua hay phanh gấp, đột ngột làm lệch cân bằng trọng lượng và gây mất lái."
    },
    50: {
      question: "Bình nước sạch và bình chứa nước thải ảnh hưởng thế nào đến tải trọng của rơ-moóc?",
      choices: [
        "Không có ảnh hưởng gì vì chúng chứa chất lỏng",
        "Chúng tạo thêm trọng lượng đáng kể có thể dao động sóng sánh và phải được tính vào GVWR của bạn",
        "Chúng luôn giúp ngăn ngừa rơ-moóc bị lắc ngang"
      ],
      answerText: "Chúng tạo thêm trọng lượng đáng kể có thể dao động sóng sánh và phải được tính vào GVWR của bạn",
      explanation: "Nước nặng khoảng 8,3 pound mỗi gallon, vì vậy bình đầy có thể nặng thêm hàng trăm pound và phải được tính vào giới hạn GVWR của rơ-moóc."
    },
    51: {
      question: "Khi rơ-moóc bắt đầu bị lắc ngang (sway) trong lúc đang lái xe, bạn KHÔNG BAO GIỜ được làm điều gì?",
      choices: [
        "Từ từ nhả chân ga",
        "Giữ vô-lăng vững và thẳng",
        "Đạp phanh gấp của xe kéo hoặc đánh lái mạnh ngược chiều lắc"
      ],
      answerText: "Đạp phanh gấp của xe kéo hoặc đánh lái mạnh ngược chiều lắc",
      explanation: "Phanh gấp bằng xe kéo hoặc đánh lái trả ngược đột ngột sẽ làm tình trạng lắc ngang nghiêm trọng hơn và có thể khiến tổ hợp xe bị gập ngang (jackknife)."
    },
    52: {
      question: "Cách an toàn và hiệu quả nhất để khắc phục khi rơ-moóc bị lắc ngang là gì?",
      choices: [
        "Nhả chân ga, giữ vô-lăng vững và bóp nhẹ cần điều khiển phanh rơ-moóc thủ công",
        "Tăng tốc nhanh để vượt qua cơn lắc",
        "Chuyển ngay sang số N (số mo)"
      ],
      answerText: "Nhả chân ga, giữ vô-lăng vững và bóp nhẹ cần điều khiển phanh rơ-moóc thủ công",
      explanation: "Giảm tốc bằng cách nhả chân ga và rà nhẹ chỉ riêng phanh rơ-moóc sẽ kéo thẳng rơ-moóc lại phía sau xe kéo."
    },
    53: {
      question: "Nguyên nhân phổ biến nhất gây ra hiện tượng rơ-moóc bị lắc ngang là gì?",
      choices: [
        "Lái xe quá chậm ở làn bên phải",
        "Trọng lượng thanh kéo không đủ hoặc chất quá nhiều hàng nặng ở phía đuôi rơ-moóc",
        "Bật đèn xi-nhan quá sớm"
      ],
      answerText: "Trọng lượng thanh kéo không đủ hoặc chất quá nhiều hàng nặng ở phía đuôi rơ-moóc",
      explanation: "Chất hàng nặng ở phía đuôi làm giảm trọng lượng thanh kéo xuống dưới 10%, đây là nguyên nhân hàng đầu gây ra hiện tượng lắc ngang."
    },
    54: {
      question: "Khi một xe đầu kéo cỡ lớn vượt qua rơ-moóc của bạn ở tốc độ cao, luồng nhiễu động không khí của nó có thể gây ra tác động gì?",
      choices: [
        "Phanh rơ-moóc tự động bị khóa cứng",
        "Động cơ xe kéo tắt máy ngay lập tức",
        "Rơ-moóc có thể bị hút về phía xe tải hoặc đẩy dạt sang một bên, khởi phát hiện tượng lắc ngang"
      ],
      answerText: "Rơ-moóc có thể bị hút về phía xe tải hoặc đẩy dạt sang một bên, khởi phát hiện tượng lắc ngang",
      explanation: "Sóng gió và lực hút không khí từ xe đầu kéo vượt qua có thể làm rơ-moóc mất cân bằng; hãy giữ chắc vô-lăng và hơi nhả nhẹ chân ga."
    },
    55: {
      question: "Thiết bị chống lắc ngang gắn ở móc kéo (sway control device) hoạt động như thế nào?",
      choices: [
        "Sử dụng lực ma sát hoặc cơ cấu cam để giảm chấn chuyển động xoay ngang tại điểm móc kéo",
        "Khóa cứng vô-lăng theo hướng thẳng",
        "Tự động tăng áp suất lốp"
      ],
      answerText: "Sử dụng lực ma sát hoặc cơ cấu cam để giảm chấn chuyển động xoay ngang tại điểm móc kéo",
      explanation: "Bộ chống lắc giúp giảm chuyển động ngang giữa xe kéo và rơ-moóc, nhưng không thể thay thế cho việc phân bổ trọng lượng đúng cách."
    },
    56: {
      question: "Nếu rơ-moóc vẫn tiếp tục bị lắc ngang ngay cả sau khi bạn đã giảm tốc độ, bạn nên làm gì tiếp theo?",
      choices: [
        "Tiếp tục lái cho đến khi tới nơi",
        "Tấp vào nơi an toàn để kiểm tra áp suất lốp, thiết lập móc kéo và sắp xếp lại trọng lượng hàng hóa",
        "Tăng tốc lên 60 dặm/giờ"
      ],
      answerText: "Tấp vào nơi an toàn để kiểm tra áp suất lốp, thiết lập móc kéo và sắp xếp lại trọng lượng hàng hóa",
      explanation: "Hiện tượng lắc ngang kéo dài cho thấy có vấn đề về áp suất lốp, điều chỉnh móc kéo hoặc phân bổ hàng hóa cần phải khắc phục trước khi đi tiếp."
    },
    57: {
      question: "Tình trạng lốp rơ-moóc nào làm tăng nguy cơ lắc ngang nhiều nhất?",
      choices: [
        "Gai lốp còn mới",
        "Lốp được bơm đúng áp suất theo thông số của nhà sản xuất",
        "Lốp non hơi hoặc áp suất lốp hai bên không đều nhau"
      ],
      answerText: "Lốp non hơi hoặc áp suất lốp hai bên không đều nhau",
      explanation: "Lốp non hơi khiến thành lốp bị uốn cong quá mức, làm rơ-moóc dễ bị chao đảo hoặc lắc ngang ở tốc độ đường cao tốc."
    },
    58: {
      question: "Tại sao kéo rơ-moóc chạy nhanh hơn 55 dặm/giờ lại làm tăng khả năng bị lắc ngang?",
      choices: [
        "Lực khí động học và quán tính ngang tăng lên đột ngột, vượt quá khả năng ổn định của hệ thống treo",
        "Dầu động cơ bị sôi",
        "Đèn hậu của rơ-moóc bị tắt"
      ],
      answerText: "Lực khí động học và quán tính ngang tăng lên đột ngột, vượt quá khả năng ổn định của hệ thống treo",
      explanation: "Tốc độ cao làm giảm độ ổn định đến mức chỉ một cơn gió giật nhỏ hoặc gờ giảm tốc cũng có thể gây lắc ngang dữ dội, mất kiểm soát."
    },
    59: {
      question: "Bạn nên làm gì khi kéo rơ-moóc đi qua khu vực có gió ngang mạnh?",
      choices: [
        "Tăng tốc để đi qua khu vực đó nhanh nhất có thể",
        "Giảm tốc độ, giữ chắc vô-lăng bằng cả hai tay và dự đoán trước các cơn gió giật",
        "Chuyển sang làn ngoài cùng bên trái"
      ],
      answerText: "Giảm tốc độ, giữ chắc vô-lăng bằng cả hai tay và dự đoán trước các cơn gió giật",
      explanation: "Diện tích mặt hông lớn của rơ-moóc rất dễ bị gió ngang tạt; giảm tốc độ giúp bạn kiểm soát tay lái tốt hơn nhiều."
    },
    60: {
      question: "Mục đích chính của cần gạt kích hoạt thủ công (manual override lever) trên bộ điều khiển phanh điện rơ-moóc là gì?",
      choices: [
        "Để đỗ rơ-moóc trên mặt phẳng",
        "Để thay thế phanh đỗ (phanh tay) của xe kéo",
        "Để kiểm tra phanh rơ-moóc và kích hoạt độc lập phanh rơ-moóc nhằm kéo thẳng rơ-moóc khi bị lắc ngang"
      ],
      answerText: "Để kiểm tra phanh rơ-moóc và kích hoạt độc lập phanh rơ-moóc nhằm kéo thẳng rơ-moóc khi bị lắc ngang",
      explanation: "Cần gạt thủ công cho phép người lái chỉ kích hoạt riêng phanh rơ-moóc để kiểm tra hoạt động phanh hoặc kéo nhẹ rơ-moóc đang bị lắc trở lại thẳng hàng."
    },
    61: {
      question: "Khi sắp xuống một con dốc dài và dốc đứng trong lúc kéo rơ-moóc, bạn nên làm gì trước khi bắt đầu đổ dốc?",
      choices: [
        "Chuyển về số thấp để sử dụng lực hãm của động cơ trước khi bắt đầu xuống dốc",
        "Chuyển sang số mo (N) để tiết kiệm nhiên liệu",
        "Rà chân phanh liên tục suốt quãng đường xuống dốc"
      ],
      answerText: "Chuyển về số thấp để sử dụng lực hãm của động cơ trước khi bắt đầu xuống dốc",
      explanation: "Chọn số thấp trước khi xuống dốc cho phép lực hãm động cơ kiểm soát tốc độ và ngăn ngừa phanh bị quá nhiệt."
    },
    62: {
      question: "Mối nguy hiểm nào có thể xảy ra khi rà phanh liên tục trong lúc xuống dốc đứng?",
      choices: [
        "Động cơ trở nên quá nguội",
        "Phanh bị quá nhiệt, làm giảm lực phanh hoặc mất phanh hoàn toàn (mất tác dụng phanh / brake fade)",
        "Lốp rơ-moóc trở nên cứng hơn"
      ],
      answerText: "Phanh bị quá nhiệt, làm giảm lực phanh hoặc mất phanh hoàn toàn (mất tác dụng phanh / brake fade)",
      explanation: "Nhiệt độ quá cao khiến má phanh và tang trống hoặc đĩa phanh mất ma sát (brake fade), có thể dẫn đến mất phanh hoàn toàn."
    },
    63: {
      question: "Kỹ thuật phanh nào được khuyến nghị khi kéo rơ-moóc xuống dốc đứng?",
      choices: [
        "Đạp nhẹ và đều chân phanh không nhả ra",
        "Kéo nhẹ phanh tay giữ ở trạng thái hãm một phần",
        "Đạp phanh dứt khoát và đều trong vài giây để giảm tốc khoảng 5 dặm/giờ, sau đó nhả ra để phanh nguội (kỹ thuật phanh nhấp thả / snub braking)"
      ],
      answerText: "Đạp phanh dứt khoát và đều trong vài giây để giảm tốc khoảng 5 dặm/giờ, sau đó nhả ra để phanh nguội (kỹ thuật phanh nhấp thả / snub braking)",
      explanation: "Kỹ thuật phanh nhấp thả giúp kiểm soát tốc độ đồng thời cho phanh có thời gian tản nhiệt giữa các lần phanh."
    },
    64: {
      question: "Khi bộ điều khiển phanh rơ-moóc được điều chỉnh đúng cách, cảm giác phanh bình thường sẽ như thế nào?",
      choices: [
        "Rơ-moóc giảm tốc êm ái cùng với xe kéo mà không bị giật cục hay đẩy vào đuôi xe kéo",
        "Các bánh xe rơ-moóc khóa cứng mỗi khi bạn chạm vào bàn đạp phanh",
        "Rơ-moóc đẩy phần đuôi xe kéo lao về phía trước"
      ],
      answerText: "Rơ-moóc giảm tốc êm ái cùng với xe kéo mà không bị giật cục hay đẩy vào đuôi xe kéo",
      explanation: "Độ nhạy phanh được chỉnh đúng giúp phanh rơ-moóc tự hãm trọng lượng của nó một cách mượt mà, không bị khóa bánh hay đẩy xe kéo."
    },
    65: {
      question: "Sau khi lái tổ hợp xe kéo đi qua vùng nước ngập sâu, bạn nên làm gì?",
      choices: [
        "Tăng tốc ngay lập tức",
        "Đạp nhẹ phanh trong khi chạy chậm để làm khô phanh và kiểm tra lại khả năng phanh bình thường",
        "Tắt động cơ"
      ],
      answerText: "Đạp nhẹ phanh trong khi chạy chậm để làm khô phanh và kiểm tra lại khả năng phanh bình thường",
      explanation: "Phanh bị ướt sẽ giảm lực hãm; đạp nhẹ bàn đạp phanh tạo nhiệt nhẹ giúp làm khô má phanh và xác nhận phanh hoạt động tốt."
    },
    66: {
      question: "Tại California, rơ-moóc có tổng trọng lượng từ bao nhiêu trở lên nói chung bị luật yêu cầu phải có hệ thống phanh riêng?",
      choices: [
        "500 pound trở lên",
        "Chỉ từ 10.000 pound trở lên",
        "1.500 pound trở lên (và các rơ-moóc lớn hơn sản xuất sau năm 1966)"
      ],
      answerText: "1.500 pound trở lên (và các rơ-moóc lớn hơn sản xuất sau năm 1966)",
      explanation: "Luật California nhìn chung yêu cầu rơ-moóc có tổng trọng lượng từ 1.500 pound trở lên phải được trang bị phanh có thể điều khiển từ xe kéo (với một số ngoại lệ nhất định)."
    },
    67: {
      question: "Tại sao quãng đường dừng của xe kéo rơ-moóc lại dài hơn nhiều so với xe du lịch thông thường?",
      choices: [
        "Vì tổng khối lượng lớn hơn nhiều tạo ra động lượng cao hơn đáng kể",
        "Vì lốp rơ-moóc nhỏ hơn",
        "Vì vô-lăng nặng hơn"
      ],
      answerText: "Vì tổng khối lượng lớn hơn nhiều tạo ra động lượng cao hơn đáng kể",
      explanation: "Khối lượng cộng thêm của rơ-moóc làm tăng đáng kể động năng mà hệ thống phanh phải hấp thụ, dẫn đến quãng đường phanh dài hơn nhiều."
    },
    68: {
      question: "Phanh quán tính (surge brakes) trên rơ-moóc hoạt động như thế nào?",
      choices: [
        "Bằng tín hiệu điện từ đèn phanh",
        "Tự động kích hoạt khi xe kéo giảm tốc và lực đẩy về phía trước của rơ-moóc nén một bộ truyền động thủy lực trong thanh kéo",
        "Bằng khí nén từ động cơ"
      ],
      answerText: "Tự động kích hoạt khi xe kéo giảm tốc và lực đẩy về phía trước của rơ-moóc nén một bộ truyền động thủy lực trong thanh kéo",
      explanation: "Phanh quán tính tận dụng chính động lượng tiến về trước của rơ-moóc khi phanh để nén xi-lanh thủy lực trong khớp nối, đẩy dầu phanh đến phanh rơ-moóc."
    },
    69: {
      question: "Nếu hệ thống phanh bị hỏng khi đang đổ đèo dốc đứng, lựa chọn khẩn cấp an toàn nhất của bạn là gì?",
      choices: [
        "Nhảy ra khỏi xe",
        "Tắt khóa điện ngay lập tức khi xe đang chạy",
        "Sử dụng đường lánh nạn cho xe mất phanh (runaway truck ramp) hoặc lái vào khu vực thoát hiểm an toàn hay đoạn đường lên dốc"
      ],
      answerText: "Sử dụng đường lánh nạn cho xe mất phanh (runaway truck ramp) hoặc lái vào khu vực thoát hiểm an toàn hay đoạn đường lên dốc",
      explanation: "Đường lánh nạn dùng lớp sỏi dày để dừng an toàn các xe mất phanh. Không bao giờ tắt động cơ khi xe đang chạy vì bạn sẽ mất trợ lực lái."
    },
    70: {
      question: "Quy tắc kinh nghiệm quan trọng khi chọn số để đi xuống một con dốc đứng là gì?",
      choices: [
        "Sử dụng cùng cấp số (hoặc số thấp hơn) mà bạn cần để leo lên con dốc đó",
        "Luôn sử dụng số cao nhất",
        "Sử dụng số lùi"
      ],
      answerText: "Sử dụng cùng cấp số (hoặc số thấp hơn) mà bạn cần để leo lên con dốc đó",
      explanation: "Xuống dốc bằng cùng cấp số (hoặc thấp hơn) cần dùng để leo dốc đảm bảo đủ lực hãm động cơ nhằm kiểm soát tốc độ an toàn."
    },
    71: {
      question: "Thuật ngữ 'bánh sau cắt cua vào trong' (off-tracking) khi kéo rơ-moóc có nghĩa là gì?",
      choices: [
        "Rơ-moóc rời hẳn khỏi mặt đường",
        "Các bánh xe của rơ-moóc chạy theo quỹ đạo hẹp hơn (cắt vào phía trong hơn) so với bánh xe của xe kéo khi rẽ",
        "Hai bánh trước bị trượt ngang"
      ],
      answerText: "Các bánh xe của rơ-moóc chạy theo quỹ đạo hẹp hơn (cắt vào phía trong hơn) so với bánh xe của xe kéo khi rẽ",
      explanation: "Khi vào cua, bánh sau và bánh rơ-moóc cắt vào phía trong đường chạy của bánh trước, làm tăng nguy cơ leo lên lề đường hoặc va vào chướng ngại vật."
    },
    72: {
      question: "Bạn nên rẽ phải tại một giao lộ hẹp như thế nào khi đang kéo rơ-moóc?",
      choices: [
        "Áp sát lề đường bên phải nhất có thể và đánh lái gắt ngay lập tức",
        "Rẽ mà không cần quan sát gương chiếu hậu bên hông",
        "Mở rộng vòng cua bằng cách tiến quá góc cua một chút trước khi rẽ, đồng thời quan sát các xe có thể chen vào bên phải"
      ],
      answerText: "Mở rộng vòng cua bằng cách tiến quá góc cua một chút trước khi rẽ, đồng thời quan sát các xe có thể chen vào bên phải",
      explanation: "Tiến sâu hơn vào giao lộ trước khi đánh lái giúp bánh rơ-moóc tránh được lề đường bên phải, trong khi quan sát gương giúp tránh va chạm với xe đi bên phải bạn."
    },
    73: {
      question: "Mối nguy hiểm phổ biến nhất khi người lái xe đánh rộng sang bên trái trước khi rẽ phải là gì?",
      choices: [
        "Các tài xế phía sau có thể tưởng bạn sắp rẽ trái hoặc cố chen vào khoảng trống bên phải xe bạn",
        "Đèn xi-nhan sẽ tự động tắt",
        "Động cơ sẽ bị giảm công suất"
      ],
      answerText: "Các tài xế phía sau có thể tưởng bạn sắp rẽ trái hoặc cố chen vào khoảng trống bên phải xe bạn",
      explanation: "Tránh đánh rộng sang trái trước khi rẽ phải bất cứ khi nào có thể; thay vào đó, hãy giữ phần đuôi sát lề phải, bật xi-nhan phải và mở rộng vòng cua khi đi vào con đường đích."
    },
    74: {
      question: "Khi rẽ trái tại giao lộ có hai làn rẽ trái song song, bạn nên chọn làn nào khi kéo rơ-moóc?",
      choices: [
        "Làn rẽ trái phía trong (ngoài cùng bên trái)",
        "Làn rẽ trái phía ngoài (bên phải hơn) để rơ-moóc có đủ khoảng trống cắt cua mà không lấn sang làn bên trong",
        "Làn đi thẳng ở giữa"
      ],
      answerText: "Làn rẽ trái phía ngoài (bên phải hơn) để rơ-moóc có đủ khoảng trống cắt cua mà không lấn sang làn bên trong",
      explanation: "Đi ở làn rẽ trái phía ngoài tạo thêm khoảng trống cho rơ-moóc cắt cua vào trong mà không chèn ép các xe đang rẽ song song bên cạnh bạn."
    },
    75: {
      question: "Yếu tố nào làm tăng mức độ cắt cua vào trong (off-tracking) khi rẽ?",
      choices: [
        "Tốc độ gió",
        "Màu sơn của rơ-moóc",
        "Chiều dài cơ sở dài hơn và tổng chiều dài rơ-moóc lớn hơn"
      ],
      answerText: "Chiều dài cơ sở dài hơn và tổng chiều dài rơ-moóc lớn hơn",
      explanation: "Rơ-moóc càng dài và khoảng cách từ móc kéo đến trục bánh rơ-moóc càng lớn thì bánh rơ-moóc càng cắt sâu vào phía trong cua."
    },
    76: {
      question: "Bạn cần chú ý điều gì liên quan đến phần đuôi vươn dài sau trục (tail swing) khi rẽ gắt với rơ-moóc?",
      choices: [
        "Phần đuôi kéo dài phía sau trục bánh xe có thể văng ra theo hướng ngược lại và va vào xe hoặc vật cản gần đó",
        "Phần đuôi xe sẽ nhấc bổng khỏi mặt đường",
        "Đèn hậu sẽ nhấp nháy nhanh hơn"
      ],
      answerText: "Phần đuôi kéo dài phía sau trục bánh xe có thể văng ra theo hướng ngược lại và va vào xe hoặc vật cản gần đó",
      explanation: "Rơ-moóc có phần đuôi vươn dài sau trục sẽ văng ra ngoài theo hướng ngược lại khi rẽ gắt, đặc biệt là khi rời khỏi chỗ đỗ xe hoặc trụ bơm xăng."
    },
    77: {
      question: "Khi rẽ vào đường nhánh hoặc giao lộ với rơ-moóc, bạn cần đặc biệt theo dõi gương nào?",
      choices: [
        "Chỉ gương chiếu hậu trong xe",
        "Gương bên hông ở phía bên trong vòng cua để theo dõi vị trí bánh rơ-moóc so với lề đường",
        "Không cần nhìn gương khi đang rẽ"
      ],
      answerText: "Gương bên hông ở phía bên trong vòng cua để theo dõi vị trí bánh rơ-moóc so với lề đường",
      explanation: "Quan sát gương bên hông phía trong vòng cua giúp bạn xác nhận bánh rơ-moóc không va vào lề đường, cột điện hay xe đang đỗ."
    },
    78: {
      question: "Bạn nên đi qua vòng xoay (bùng binh) như thế nào khi đang kéo rơ-moóc?",
      choices: [
        "Chạy nhanh để thoát khỏi vòng xoay càng sớm càng tốt",
        "Đi ngược chiều cho thuận tiện",
        "Giảm tốc độ, nhường đường cho xe đang ở trong vòng xoay và chừa đủ không gian rẽ để bánh rơ-moóc không leo lên đảo trung tâm"
      ],
      answerText: "Giảm tốc độ, nhường đường cho xe đang ở trong vòng xoay và chừa đủ không gian rẽ để bánh rơ-moóc không leo lên đảo trung tâm",
      explanation: "Vòng xoay có bán kính cong hẹp, đòi hỏi phải giảm tốc và căn làn cẩn thận để bù trừ cho độ cắt cua vào trong của rơ-moóc."
    },
    79: {
      question: "Trước khi lái xe kéo rơ-moóc vào trạm xăng hoặc bãi đỗ xe, bạn nên kiểm tra điều gì trước tiên?",
      choices: [
        "Xem có đủ không gian để quay đầu hoặc chạy thẳng xuyên qua hay không, cũng như chiều cao mái che phía trên",
        "Giá đồ ăn nhẹ trong cửa hàng tiện lợi",
        "Màu sắc của trụ bơm nhiên liệu"
      ],
      answerText: "Xem có đủ không gian để quay đầu hoặc chạy thẳng xuyên qua hay không, cũng như chiều cao mái che phía trên",
      explanation: "Đi vào bãi hẹp không có lối chạy xuyên qua hoặc có mái che thấp có thể khiến rơ-moóc bị kẹt và cực kỳ khó lùi ra."
    },
    80: {
      question: "Tại sao bạn phải ước lượng khoảng cách cẩn thận trước khi băng qua đường sắt khi đang kéo rơ-moóc?",
      choices: [
        "Đường sắt làm tắt đèn pha",
        "Tổ hợp xe dài cần nhiều thời gian hơn để băng qua; không bao giờ bắt đầu băng qua trừ khi phía bên kia đủ chỗ cho cả xe kéo và rơ-moóc thoát hẳn khỏi đường ray",
        "Bạn phải bấm còi liên tục suốt quá trình băng qua"
      ],
      answerText: "Tổ hợp xe dài cần nhiều thời gian hơn để băng qua; không bao giờ bắt đầu băng qua trừ khi phía bên kia đủ chỗ cho cả xe kéo và rơ-moóc thoát hẳn khỏi đường ray",
      explanation: "Không bao giờ dừng trên đường ray xe lửa. Luôn đảm bảo có đủ khoảng trống phía bên kia đường ray cho toàn bộ tổ hợp xe kéo và rơ-moóc trước khi băng qua."
    },
    81: {
      question: "Để đánh lái dễ dàng và đỡ nhầm lẫn hơn khi lùi rơ-moóc, bạn nên đặt tay ở vị trí nào trên vô-lăng?",
      choices: [
        "Ở đỉnh vô-lăng (vị trí 12 giờ)",
        "Bắt chéo hai tay qua chấu vô-lăng",
        "Ở đáy vô-lăng (vị trí 6 giờ)"
      ],
      answerText: "Ở đáy vô-lăng (vị trí 6 giờ)",
      explanation: "Khi đặt tay ở vị trí 6 giờ, đẩy tay sang trái sẽ đưa đuôi rơ-moóc sang trái, và đẩy tay sang phải sẽ đưa đuôi rơ-moóc sang phải."
    },
    82: {
      question: "Khi đặt tay ở vị trí 6 giờ trong lúc lùi xe, bạn nên di chuyển tay theo hướng nào để đuôi rơ-moóc đi sang trái?",
      choices: [
        "Di chuyển tay sang trái",
        "Di chuyển tay sang phải",
        "Xoay vô-lăng qua lại thật nhanh"
      ],
      answerText: "Di chuyển tay sang trái",
      explanation: "Khi cầm ở phần dưới vô-lăng (vị trí 6 giờ), hãy nhớ quy tắc: 'tay đi trái, rơ-moóc đi trái.'"
    },
    83: {
      question: "Khi nhờ người xi-nhan (người quan sát hỗ trợ) giúp lùi rơ-moóc, người đó nên đứng ở đâu?",
      choices: [
        "Ngay chính giữa phía sau đuôi rơ-moóc nơi bạn không thể nhìn thấy họ",
        "Ở vị trí mà họ vừa nhìn thấy phía sau rơ-moóc VỪA luôn nằm trong tầm nhìn qua gương chiếu hậu bên hông của bạn",
        "Ở phía trước đầu xe kéo"
      ],
      answerText: "Ở vị trí mà họ vừa nhìn thấy phía sau rơ-moóc VỪA luôn nằm trong tầm nhìn qua gương chiếu hậu bên hông của bạn",
      explanation: "Nếu bạn không còn nhìn thấy người hỗ trợ trong gương bên hông, hãy dừng xe ngay lập tức—không bao giờ đoán mò hoặc tiếp tục lùi mù."
    },
    84: {
      question: "Trong khi đang lùi rơ-moóc, bạn phải làm gì nếu mất tầm nhìn với người hỗ trợ xi-nhan?",
      choices: [
        "Tiếp tục lùi chậm cho đến khi người hỗ trợ bước trở lại vào tầm nhìn",
        "Bấm còi để họ di chuyển",
        "Dừng xe ngay lập tức cho đến khi bạn nhìn thấy người hỗ trợ và nhận được tín hiệu rõ ràng trở lại"
      ],
      answerText: "Dừng xe ngay lập tức cho đến khi bạn nhìn thấy người hỗ trợ và nhận được tín hiệu rõ ràng trở lại",
      explanation: "Dừng xe ngay khi mất liên lạc bằng mắt với người hỗ trợ giúp tránh đâm vào chướng ngại vật hoặc gây thương tích cho người hỗ trợ."
    },
    85: {
      question: "Nguyên tắc 'GOAL' (Get Out And Look – Bước ra ngoài và quan sát) khi lùi rơ-moóc có nghĩa là gì?",
      choices: [
        "Bước ra khỏi xe và trực tiếp kiểm tra khu vực xung quanh và phía sau rơ-moóc trước và trong khi lùi bất cứ khi nào bạn không chắc chắn",
        "Tăng ga vượt qua điểm mù",
        "Hạ cửa kính và hét hỏi người đứng xung quanh"
      ],
      answerText: "Bước ra khỏi xe và trực tiếp kiểm tra khu vực xung quanh và phía sau rơ-moóc trước và trong khi lùi bất cứ khi nào bạn không chắc chắn",
      explanation: "Bước xuống kiểm tra trực tiếp giúp bạn phát hiện các vật cản thấp, cành cây, cột trụ hoặc hố sâu mà gương chiếu hậu không thể thấy."
    },
    86: {
      question: "Bất cứ khi nào có thể, lùi rơ-moóc về phía nào là an toàn nhất và có tầm nhìn tốt nhất?",
      choices: [
        "Lùi về phía ghế hành khách (lùi phía mù / blind-side backing)",
        "Lùi về phía người lái (lùi phía thuận mắt / sight-side backing)",
        "Lùi thẳng vào khoảng hẹp mà không kiểm tra góc"
      ],
      answerText: "Lùi về phía người lái (lùi phía thuận mắt / sight-side backing)",
      explanation: "Lùi về phía người lái cho bạn tầm nhìn trực tiếp và qua gương rõ ràng hơn nhiều đối với quỹ đạo và các góc sau của rơ-moóc so với lùi phía mù."
    },
    87: {
      question: "Bạn nên thống nhất điều gì với người hỗ trợ trước khi bắt đầu lùi xe?",
      choices: [
        "Tốc độ đi bộ",
        "Kế hoạch ăn tối",
        "Các tín hiệu tay rõ ràng (như tiến lên, lùi lại, rẽ trái/phải và dừng lại)"
      ],
      answerText: "Các tín hiệu tay rõ ràng (như tiến lên, lùi lại, rẽ trái/phải và dừng lại)",
      explanation: "Thống nhất trước các tín hiệu tay rõ ràng—hoặc sử dụng bộ đàm hay điện thoại—giúp tránh hiểu nhầm và va chạm khi lùi."
    },
    88: {
      question: "Khi đang lùi rơ-moóc, nếu góc giữa xe kéo và rơ-moóc trở nên quá gắt và sắp bị gập ngang (jackknife), bạn nên làm gì?",
      choices: [
        "Dừng lại, chạy tiến lên một chút để kéo thẳng tổ hợp xe, rồi mới tiếp tục lùi",
        "Tiếp tục lùi và xoay vô-lăng thêm nữa",
        "Đạp mạnh chân ga"
      ],
      answerText: "Dừng lại, chạy tiến lên một chút để kéo thẳng tổ hợp xe, rồi mới tiếp tục lùi",
      explanation: "Tiến lên để căn thẳng lại xe kéo và rơ-moóc là cách đúng để ngăn rơ-moóc gập ngang đâm vào đuôi xe kéo."
    },
    89: {
      question: "Tốc độ phù hợp khi lùi rơ-moóc là bao nhiêu?",
      choices: [
        "Tốc độ vừa phải khoảng 15 dặm/giờ",
        "Càng chậm càng tốt trong khi vẫn duy trì kiểm soát mượt mà",
        "Đủ nhanh để rơ-moóc không bị kẹt"
      ],
      answerText: "Càng chậm càng tốt trong khi vẫn duy trì kiểm soát mượt mà",
      explanation: "Lùi thật chậm giúp bạn có thời gian điều chỉnh tay lái nhẹ nhàng và phản ứng ngay lập tức trước mọi nguy hiểm hay tín hiệu dừng."
    },
    90: {
      question: "Ngoài việc quan sát phần đuôi rơ-moóc khi đang lùi, bạn cũng phải chú ý đến bộ phận nào của xe kéo?",
      choices: [
        "Cần gạt nước kính chắn gió",
        "Ăng-ten radio",
        "Phần đầu xe kéo (độ văng đầu xe / front-end swing), có thể quét trúng xe hoặc cột ở gần khi đánh lái gắt"
      ],
      answerText: "Phần đầu xe kéo (độ văng đầu xe / front-end swing), có thể quét trúng xe hoặc cột ở gần khi đánh lái gắt",
      explanation: "Khi đánh lái gắt ở số lùi, hai góc đầu xe kéo sẽ văng ra ngoài theo hướng ngược lại và có thể va vào vật cản bên cạnh."
    },
    91: {
      question: "Theo luật California, gương chiếu hậu bên hông trên xe kéo rơ-moóc phải cung cấp tầm nhìn rõ ràng về phía sau đường cao tốc với khoảng cách tối thiểu là bao nhiêu?",
      choices: [
        "200 feet",
        "100 feet",
        "50 feet"
      ],
      answerText: "200 feet",
      explanation: "Luật California yêu cầu xe kéo rơ-moóc phải có gương ở cả hai bên mang lại tầm nhìn rõ ràng về phía sau tối thiểu 200 feet."
    },
    92: {
      question: "Nếu rơ-moóc rộng hơn xe kéo và che khuất tầm nhìn từ gương chiếu hậu tiêu chuẩn, bạn phải làm gì?",
      choices: [
        "Tiếp tục lái và nhìn qua kính sau thay thế",
        "Lắp gương chiếu hậu kéo dài (towing mirrors) ở cả hai bên",
        "Tháo bỏ gương chiếu hậu tiêu chuẩn"
      ],
      answerText: "Lắp gương chiếu hậu kéo dài (towing mirrors) ở cả hai bên",
      explanation: "Cần lắp gương kéo dài để bạn có thể quan sát dọc hai bên hông rơ-moóc và theo dõi giao thông ở các làn bên cạnh."
    },
    93: {
      question: "Cách tốt nhất để điều chỉnh gương chiếu hậu bên hông khi kéo rơ-moóc là gì?",
      choices: [
        "Chỉnh hướng lên trên để thấy chủ yếu bầu trời",
        "Gập gương vào trong để giảm lực cản gió",
        "Chỉnh sao cho vừa đủ thấy mép hông rơ-moóc trong khi mở tối đa tầm nhìn ra các làn bên cạnh và con đường phía sau"
      ],
      answerText: "Chỉnh sao cho vừa đủ thấy mép hông rơ-moóc trong khi mở tối đa tầm nhìn ra các làn bên cạnh và con đường phía sau",
      explanation: "Chỉ giữ lại một dải nhỏ hông rơ-moóc trong gương làm điểm mốc giúp mở rộng tối đa tầm nhìn sang các làn xe xung quanh."
    },
    94: {
      question: "Những loại đèn nào của rơ-moóc bắt buộc theo luật phải hoạt động tốt trước khi bạn lái xe trên đường cao tốc?",
      choices: [
        "Đèn hậu, đèn phanh, đèn xi-nhan trái phải và đèn soi biển số",
        "Chỉ đèn pha của xe kéo",
        "Chỉ đèn chiếu sáng bên trong khoang rơ-moóc"
      ],
      answerText: "Đèn hậu, đèn phanh, đèn xi-nhan trái phải và đèn soi biển số",
      explanation: "Tất cả các đèn chiếu sáng và đèn tín hiệu bên ngoài bắt buộc trên rơ-moóc phải hoạt động đồng bộ với xe kéo."
    },
    95: {
      question: "Rơ-moóc rộng từ 80 inch trở lên bị pháp luật yêu cầu phải có thêm loại đèn nào?",
      choices: [
        "Đèn sương mù màu xanh dương",
        "Đèn định vị kích thước (clearance lights) và đèn đánh dấu bên hông (side marker lights)",
        "Đèn còi hú màu đỏ"
      ],
      answerText: "Đèn định vị kích thước (clearance lights) và đèn đánh dấu bên hông (side marker lights)",
      explanation: "Rơ-moóc rộng từ 80 inch trở lên phải được trang bị đèn định vị kích thước và đèn đánh dấu hông để các tài xế khác nhận biết chiều rộng và chiều dài của xe vào ban đêm."
    },
    96: {
      question: "Đèn phản quang và đèn đánh dấu ở phía trước và mặt hông phía trước của rơ-moóc phải có màu gì?",
      choices: [
        "Đỏ",
        "Xanh lá cây",
        "Vàng hổ phách (amber)"
      ],
      answerText: "Vàng hổ phách (amber)",
      explanation: "Tiêu chuẩn chiếu sáng quy định đèn đánh dấu và đèn phản quang ở phía trước và hông trước phải có màu vàng hổ phách, trong khi ở phía sau và hông sau có màu đỏ."
    },
    97: {
      question: "Đèn hậu và đèn phản quang phía sau trên rơ-moóc phải có màu gì?",
      choices: [
        "Đỏ",
        "Xanh dương",
        "Trắng"
      ],
      answerText: "Đỏ",
      explanation: "Đèn hậu, đèn phanh và đèn phản quang phía sau phải có màu đỏ (đèn lùi màu trắng, còn đèn xi-nhan sau có thể màu đỏ hoặc vàng hổ phách)."
    },
    98: {
      question: "Tại sao bạn nên kiểm tra đèn phanh và đèn xi-nhan của rơ-moóc mỗi khi cắm lại phích cắm dây điện?",
      choices: [
        "Để làm ấm ắc-quy",
        "Vì các chân cắm có thể bị ăn mòn hoặc lỏng, hoặc bóng đèn có thể đã cháy mà bạn không biết",
        "Để đặt lại đồng hồ công-tơ-mét"
      ],
      answerText: "Vì các chân cắm có thể bị ăn mòn hoặc lỏng, hoặc bóng đèn có thể đã cháy mà bạn không biết",
      explanation: "Kiểm tra toàn bộ đèn rơ-moóc trước mỗi chuyến đi đảm bảo các phương tiện khác nhìn rõ ý định phanh và rẽ của bạn."
    },
    99: {
      question: "Khi kéo rơ-moóc vào ban đêm, nếu đèn pha xe kéo chiếu quá cao và làm chói mắt xe ngược chiều, nguyên nhân khả dĩ nhất là gì?",
      choices: [
        "Điện áp ắc-quy quá cao",
        "Lốp rơ-moóc bị bơm quá căng",
        "Trọng lượng thanh kéo quá nặng đang đè đuôi xe kéo xuống và làm phần đầu xe ngóc lên"
      ],
      answerText: "Trọng lượng thanh kéo quá nặng đang đè đuôi xe kéo xuống và làm phần đầu xe ngóc lên",
      explanation: "Đuôi xe bị xệ khiến đèn pha chiếu hướng lên trên; hãy phân bổ lại trọng lượng hàng hóa hoặc dùng móc kéo phân bổ trọng lượng được chỉnh đúng để cân bằng xe."
    },
    100: {
      question: "Theo luật California, khi trời mưa đòi hỏi phải bật cần gạt nước kính chắn gió liên tục, bạn cũng phải bật loại đèn nào?",
      choices: [
        "Đèn pha",
        "Đèn nháy cảnh báo khẩn cấp",
        "Đèn trần bên trong xe"
      ],
      answerText: "Đèn pha",
      explanation: "Luật California yêu cầu bạn phải bật đèn pha bất cứ khi nào điều kiện thời tiết đòi hỏi phải sử dụng cần gạt nước liên tục."
    },
    101: {
      question: "Thời điểm tốt nhất để kiểm tra áp suất hơi lốp trên cả xe kéo và rơ-moóc là khi nào?",
      choices: [
        "Ngay sau khi chạy đường dài ở tốc độ cao tốc",
        "Khi lốp còn nguội, trước khi bắt đầu chuyến đi",
        "Chỉ khi nhìn bằng mắt thấy lốp bị xẹp"
      ],
      answerText: "Khi lốp còn nguội, trước khi bắt đầu chuyến đi",
      explanation: "Lái xe làm lốp nóng lên và tạm thời tăng áp suất hơi, dẫn đến kết quả đo không chính xác; luôn kiểm tra áp suất lốp khi lốp còn nguội."
    },
    102: {
      question: "Trong quá trình kiểm tra trước chuyến đi, bạn nên kiểm tra các đai ốc bánh xe (lug nuts) như thế nào?",
      choices: [
        "Sơn phủ lên chúng trước mỗi chuyến đi",
        "Tháo ra và lắp lại mỗi ngày",
        "Quan sát trực quan để chắc chắn tất cả đai ốc đều đầy đủ, vặn chặt và không có vệt gỉ sét hay dấu hiệu dịch chuyển"
      ],
      answerText: "Quan sát trực quan để chắc chắn tất cả đai ốc đều đầy đủ, vặn chặt và không có vệt gỉ sét hay dấu hiệu dịch chuyển",
      explanation: "Các vệt gỉ sét hoặc mạt kim loại sáng bóng quanh đai ốc bánh xe cho thấy đai ốc bị lỏng và phải được siết đúng lực ngay lập tức."
    },
    103: {
      question: "Trước khi di chuyển rơ-moóc ra khỏi vị trí đỗ, bạn phải xác nhận những bộ phận nâng đỡ nào đã được thu gọn và cất hẳn?",
      choices: [
        "Chân chống cân bằng (stabilizer jacks), kích thanh kéo (tongue jack) và bậc lên xuống",
        "Xích an toàn",
        "Phanh rơ-moóc"
      ],
      answerText: "Chân chống cân bằng (stabilizer jacks), kích thanh kéo (tongue jack) và bậc lên xuống",
      explanation: "Quên thu chân chống cân bằng, kích thanh kéo hoặc bậc lên xuống có thể gây hư hỏng kết cấu nghiêm trọng ngay khi bạn cho xe tiến lên."
    },
    104: {
      question: "Tại sao bạn nên tránh thay thế lốp chuyên dụng cho rơ-moóc (ST) bằng lốp xe du lịch thông thường (P-metric) khi chưa có sự chấp thuận của nhà sản xuất?",
      choices: [
        "Lốp P-metric luôn đắt hơn",
        "Lốp ST được chế tạo với thành lốp cứng hơn, thiết kế riêng để chịu tải trọng thẳng đứng nặng và lực kéo ngang",
        "Lốp ST luôn có độ sâu gai lốp nông hơn"
      ],
      answerText: "Lốp ST được chế tạo với thành lốp cứng hơn, thiết kế riêng để chịu tải trọng thẳng đứng nặng và lực kéo ngang",
      explanation: "Lốp chuyên dụng cho rơ-moóc (ST) được thiết kế đặc biệt cho tải trọng trục rơ-moóc và lực miết ngang khi vào cua."
    },
    105: {
      question: "Tình trạng lốp nào đòi hỏi phải thay lốp rơ-moóc ngay lập tức trước khi lái xe?",
      choices: [
        "Chữ trên thành lốp bị mờ",
        "Có bụi hoặc bùn đất bám trên lốp",
        "Thành lốp bị nứt sâu (lão hóa khô / dry rot), phồng rộp hoặc gai lốp mòn chạm vạch báo mòn"
      ],
      answerText: "Thành lốp bị nứt sâu (lão hóa khô / dry rot), phồng rộp hoặc gai lốp mòn chạm vạch báo mòn",
      explanation: "Lốp rơ-moóc thường xuống cấp do tuổi thọ và phơi nắng trước khi mòn hết gai; vết nứt hoặc chỗ phồng tạo nguy cơ nổ lốp rất cao."
    },
    106: {
      question: "Độ sâu gai lốp tối thiểu an toàn và hợp pháp đối với lốp rơ-moóc tại California là bao nhiêu?",
      choices: [
        "Ít nhất 2/32 inch (khoảng 1,6 mm)",
        "Ít nhất 1/64 inch",
        "Không có yêu cầu về độ sâu gai lốp"
      ],
      answerText: "Ít nhất 2/32 inch (khoảng 1,6 mm)",
      explanation: "Lốp có độ sâu gai dưới 2/32 inch không thể thoát nước hiệu quả và là bất hợp pháp (mức 4/32 inch thường được khuyến nghị cho lốp lái phía trước trên xe cỡ lớn)."
    },
    107: {
      question: "Mỗi khi rời khỏi trạm dừng nghỉ hoặc trạm xăng khi đang kéo rơ-moóc, bạn nên duy trì thói quen nào trước khi quay lại cầm lái?",
      choices: [
        "Bật máy điều hòa lên mức tối đa",
        "Đi một vòng 360 độ quanh xe để kiểm tra móc kéo, xích, lốp xe và bất kỳ chướng ngại vật nào xung quanh xe",
        "Bấm còi một lần kéo dài vài giây"
      ],
      answerText: "Đi một vòng 360 độ quanh xe để kiểm tra móc kéo, xích, lốp xe và bất kỳ chướng ngại vật nào xung quanh xe",
      explanation: "Việc đi vòng quanh kiểm tra giúp bạn phát hiện chốt móc kéo bị tác động, lốp xẹp, hoặc người và vật cản ở gần hay bên dưới rơ-moóc."
    },
    108: {
      question: "Trong các lần dừng nghỉ dọc đường, tại sao bạn nên cẩn thận kiểm tra nhiệt độ gần moay-ơ bánh xe rơ-moóc bằng mu bàn tay?",
      choices: [
        "Để kiểm tra xem bánh xe sạch đến đâu",
        "Để kiểm tra áp suất hơi lốp",
        "Để phát hiện nhiệt độ bất thường do vòng bi bánh xe bị hỏng hoặc phanh bị bó kẹt"
      ],
      answerText: "Để phát hiện nhiệt độ bất thường do vòng bi bánh xe bị hỏng hoặc phanh bị bó kẹt",
      explanation: "Moay-ơ bánh xe nóng bất thường cho thấy vòng bi bị khô hay sắp hỏng hoặc phanh bị bó, cần xử lý trước khi gây cháy bánh xe hoặc kẹt cứng."
    },
    109: {
      question: "Trước khi bắt đầu chuyến đi, có cần thiết phải kiểm tra các chốt khóa cửa khoang chứa đồ bên ngoài, cửa ra vào và ăng-ten trên nóc rơ-moóc không?",
      choices: [
        "Có, để ngăn cửa bật mở hoặc thiết bị bung rơi khi đang lái xe",
        "Không, vì áp lực gió sẽ giữ chúng đóng chặt",
        "Chỉ cần kiểm tra khi đỗ qua đêm"
      ],
      answerText: "Có, để ngăn cửa bật mở hoặc thiết bị bung rơi khi đang lái xe",
      explanation: "Cửa khoang đồ chưa chốt hoặc ăng-ten chưa hạ có thể bật tung hoặc gãy rơi ở tốc độ cao tốc và va trúng xe khác."
    },
    110: {
      question: "Khi kiểm tra mức dung dịch trong xe kéo trước một chuyến đi kéo rơ-moóc đường dài, những loại dung dịch nào cần đặc biệt chú ý?",
      choices: [
        "Chỉ nước rửa kính chắn gió",
        "Dầu động cơ, nước làm mát, dầu hộp số và dầu phanh",
        "Chỉ mức nhiên liệu"
      ],
      answerText: "Dầu động cơ, nước làm mát, dầu hộp số và dầu phanh",
      explanation: "Việc kéo rơ-moóc tạo áp lực nhiệt rất lớn lên động cơ, hộp số và hệ thống phanh, vì vậy tất cả các dung dịch thiết yếu phải ở đúng mức quy định."
    },
    111: {
      question: "Đối với người lái xe Hạng A Phi thương mại từ 21 tuổi trở lên, luật California cấm lái xe với Nồng độ Cồn trong Máu (BAC) từ mức nào trở lên?",
      choices: [
        "0,15% trở lên",
        "0,10% trở lên",
        "0,08% trở lên"
      ],
      answerText: "0,08% trở lên",
      explanation: "Đối với người lái xe phi thương mại từ 21 tuổi trở lên, lái xe với BAC từ 0,08% trở lên là bất hợp pháp (và bạn vẫn có thể bị bắt vì tội lái xe khi say rượu/DUI ở mức thấp hơn nếu khả năng lái bị suy giảm)."
    },
    112: {
      question: "Theo luật Không Dung Thứ (Zero Tolerance) của California, giới hạn BAC nào khiến người lái xe dưới 21 tuổi bị coi là vi phạm pháp luật khi lái xe?",
      choices: [
        "0,01% trở lên là bất hợp pháp",
        "Lên đến 0,05%",
        "0,08%"
      ],
      answerText: "0,01% trở lên là bất hợp pháp",
      explanation: "Người lái xe dưới 21 tuổi bị cấm lái xe với nồng độ cồn trong máu (BAC) từ 0,01% trở lên."
    },
    113: {
      question: "Luật California có cho phép hành khách ngồi bên trong một rơ-moóc du lịch thông thường khi nó đang được kéo trên đường cao tốc không?",
      choices: [
        "Có, nếu họ thắt dây an toàn",
        "Không, nghiêm cấm hành khách ngồi bên trong rơ-moóc du lịch khi nó đang được kéo",
        "Có, nhưng chỉ vào ban ngày"
      ],
      answerText: "Không, nghiêm cấm hành khách ngồi bên trong rơ-moóc du lịch khi nó đang được kéo",
      explanation: "Luật California cấm bất kỳ ai ngồi bên trong rơ-moóc du lịch thông thường hoặc toa kéo nhà ở khi xe đang được kéo trên đường cao tốc."
    },
    114: {
      question: "Trong những điều kiện nào luật California cho phép hành khách ngồi bên trong rơ-moóc du lịch loại fifth-wheel khi đang được kéo?",
      choices: [
        "Bất cứ lúc nào mà không cần yêu cầu đặc biệt",
        "Miễn là tất cả các cửa sổ đều được mở",
        "Xe phải được trang bị thiết bị liên lạc hai chiều với người lái, kính an toàn và lối thoát hiểm có thể mở được từ cả bên trong lẫn bên ngoài"
      ],
      answerText: "Xe phải được trang bị thiết bị liên lạc hai chiều với người lái, kính an toàn và lối thoát hiểm có thể mở được từ cả bên trong lẫn bên ngoài",
      explanation: "Hành khách chỉ được phép ngồi trong rơ-moóc fifth-wheel nếu xe có kính an toàn, hệ thống liên lạc bằng âm thanh hoặc hình ảnh với người lái và lối thoát hiểm không thể bị khóa chặt từ bên ngoài."
    },
    115: {
      question: "Nhận định nào là đúng về Luật Đựng Đồ Uống Có Cồn Đã Mở Nắp (Open Container Law) của California trong xe kéo và xe nhà di động (RV)?",
      choices: [
        "Cấm để đồ uống có cồn đã mở nắp trong khoang hành khách của xe kéo",
        "Có thể để một chai bia đã mở nắp cạnh người lái miễn là không ai uống",
        "Hành khách có thể uống rượu bên trong rơ-moóc thông thường khi xe đang chạy"
      ],
      answerText: "Cấm để đồ uống có cồn đã mở nắp trong khoang hành khách của xe kéo",
      explanation: "Đồ uống có cồn đã mở nắp không bao giờ được để trong khu vực người lái hoặc hành khách của xe đang di chuyển; chúng phải được cất trong cốp xe hoặc khoang chứa phía sau không thể với tới."
    },
    116: {
      question: "Nếu bạn đã uống thuốc kháng histamin hoặc thuốc kê đơn có nhãn cảnh báo 'có thể gây buồn ngủ', bạn nên làm gì?",
      choices: [
        "Uống cà phê đặc và tiếp tục kéo rơ-moóc",
        "Không lái tổ hợp xe kéo cho đến khi hết tác dụng của thuốc và bạn hoàn toàn tỉnh táo",
        "Lái chậm lại ở mức 40 dặm/giờ"
      ],
      answerText: "Không lái tổ hợp xe kéo cho đến khi hết tác dụng của thuốc và bạn hoàn toàn tỉnh táo",
      explanation: "Lái xe dưới ảnh hưởng của bất kỳ loại thuốc nào gây buồn ngủ hoặc làm chậm phản xạ là vi phạm luật (DUI) và đặc biệt nguy hiểm khi kéo rơ-moóc lớn."
    },
    117: {
      question: "Hình phạt hành chính tiêu chuẩn nếu người lái xe dưới 21 tuổi bị bắt gặp lái xe với BAC từ 0,01% trở lên là gì?",
      choices: [
        "Chỉ bị cảnh cáo bằng lời nói",
        "Phạt tiền 10 đô la",
        "Đình chỉ hoặc thu hồi bằng lái xe trong 1 năm"
      ],
      answerText: "Đình chỉ hoặc thu hồi bằng lái xe trong 1 năm",
      explanation: "Theo luật Không Dung Thứ của California, người lái xe dưới 21 tuổi có BAC từ 0,01% trở lên sẽ bị đình chỉ bằng lái tự động trong 1 năm."
    },
    118: {
      question: "Luật Đồng Ý Ngầm Định (Implied Consent Law) của California có nghĩa là gì?",
      choices: [
        "Bằng việc lái xe tại California, bạn đồng ý thực hiện xét nghiệm hóa học qua hơi thở hoặc máu nếu bị bắt hợp pháp vì tội DUI",
        "Cảnh sát có thể tịch thu rơ-moóc của bạn mà không cần lý do",
        "Bạn có thể đỗ xe qua đêm trên bất kỳ lề đường cao tốc nào"
      ],
      answerText: "Bằng việc lái xe tại California, bạn đồng ý thực hiện xét nghiệm hóa học qua hơi thở hoặc máu nếu bị bắt hợp pháp vì tội DUI",
      explanation: "Từ chối xét nghiệm hóa học sau khi bị bắt hợp pháp vì DUI sẽ dẫn đến việc bị đình chỉ bằng lái tự động và chịu thêm các hình phạt khác."
    },
    119: {
      question: "Sử dụng cần sa (cannabis/marijuana) trước khi lái xe kéo rơ-moóc tại California có bất hợp pháp không?",
      choices: [
        "Không, vì cần sa là hợp pháp tại California",
        "Có, lái xe dưới ảnh hưởng của cần sa là tội DUI, và việc hút hoặc sử dụng cần sa khi đang lái xe hoặc ngồi trên xe là bất hợp pháp",
        "Được phép ở ngoài phạm vi thành phố"
      ],
      answerText: "Có, lái xe dưới ảnh hưởng của cần sa là tội DUI, và việc hút hoặc sử dụng cần sa khi đang lái xe hoặc ngồi trên xe là bất hợp pháp",
      explanation: "Mặc dù việc sử dụng cần sa cho người lớn là hợp pháp ở California, lái xe khi bị ảnh hưởng bởi cần sa vẫn là tội hình sự DUI."
    },
    120: {
      question: "Khi đi du lịch cùng thú cưng trên xe kéo và rơ-moóc, cách làm an toàn nhất là gì?",
      choices: [
        "Để chó ngồi trên đùi người lái xe",
        "Nhốt thú cưng trong phòng tắm của rơ-moóc du lịch khi tắt điều hòa",
        "Cố định thú cưng bằng dây đai an toàn dành cho thú cưng hoặc lồng vận chuyển được chằng chắc trong xe kéo để không làm người lái mất tập trung"
      ],
      answerText: "Cố định thú cưng bằng dây đai an toàn dành cho thú cưng hoặc lồng vận chuyển được chằng chắc trong xe kéo để không làm người lái mất tập trung",
      explanation: "Thú cưng không được cố định có thể nhảy xuống bàn đạp hoặc che khuất tầm nhìn của bạn, tạo ra nguy cơ tai nạn nghiêm trọng."
    },
    121: {
      question: "Khi đang kéo rơ-moóc leo một con dốc núi đứng, đồng hồ nhiệt độ động cơ tăng sát vùng đỏ. Bạn nên làm gì?",
      choices: [
        "Tắt máy điều hòa, bật máy sưởi trong cabin, giảm tốc độ hoặc tấp vào lề an toàn và mở nắp ca-pô (không bao giờ mở nắp két nước khi đang nóng)",
        "Đạp ga mạnh hơn để lên đỉnh dốc nhanh nhất có thể",
        "Tháo nắp két nước ngay lập tức để châm thêm nước lạnh"
      ],
      answerText: "Tắt máy điều hòa, bật máy sưởi trong cabin, giảm tốc độ hoặc tấp vào lề an toàn và mở nắp ca-pô (không bao giờ mở nắp két nước khi đang nóng)",
      explanation: "Tắt điều hòa giúp giảm tải cho động cơ, bật sưởi giúp rút bớt nhiệt từ hệ thống làm mát, và không bao giờ mở nắp két nước đang nóng giúp tránh bị bỏng hơi nước nghiêm trọng."
    },
    122: {
      question: "Biển cảnh báo hình thoi màu vàng vẽ hình xe tải đang xuống dốc kèm dòng chữ '6% GRADE' có nghĩa là gì?",
      choices: [
        "Giới hạn tốc độ là 6 dặm/giờ",
        "Phía trước có dốc xuống đứng độ dốc 6%; hãy chuyển về số thấp và kiểm tra phanh trước khi xuống dốc",
        "Cấm các xe nặng trên 6 tấn"
      ],
      answerText: "Phía trước có dốc xuống đứng độ dốc 6%; hãy chuyển về số thấp và kiểm tra phanh trước khi xuống dốc",
      explanation: "Con số phần trăm cho biết độ dốc của đoạn đường xuống dốc; hãy giảm tốc độ và chọn số thấp trước khi bắt đầu đổ dốc."
    },
    123: {
      question: "Hiện tượng trượt nước (hydroplaning) dễ xảy ra nhất khi nào trong lúc kéo rơ-moóc?",
      choices: [
        "Trên đường sỏi khô ráo",
        "Khi đang dừng chờ đèn đỏ",
        "Trong 10 đến 15 phút đầu tiên của cơn mưa lớn trên mặt đường đọng nước khi chạy quá nhanh"
      ],
      answerText: "Trong 10 đến 15 phút đầu tiên của cơn mưa lớn trên mặt đường đọng nước khi chạy quá nhanh",
      explanation: "Vết dầu trên đường hòa với nước mưa vào đầu cơn mưa khiến mặt đường trơn nhất, và tốc độ quá cao khiến lốp không kịp thoát nước."
    },
    124: {
      question: "Nếu tổ hợp xe kéo của bạn bắt đầu bị trượt nước (hydroplaning), bạn nên làm gì?",
      choices: [
        "Từ từ nhả chân ga, giữ vô-lăng thẳng và tránh đánh lái đột ngột hoặc phanh gấp cho đến khi lốp lấy lại độ bám",
        "Đạp bàn đạp phanh sát sàn ngay lập tức",
        "Đánh mạnh vô-lăng sang trái"
      ],
      answerText: "Từ từ nhả chân ga, giữ vô-lăng thẳng và tránh đánh lái đột ngột hoặc phanh gấp cho đến khi lốp lấy lại độ bám",
      explanation: "Phanh gấp hoặc đánh lái đột ngột khi lốp đang trượt trên lớp nước có thể làm xe quay vòng hoặc khiến rơ-moóc bị gập ngang."
    },
    125: {
      question: "Khi kéo rơ-moóc đi vào khu vực sương mù dày đặc, bạn nên sử dụng loại đèn pha nào?",
      choices: [
        "Đèn chiếu xa (pha)",
        "Đèn chiếu gần (cốt) và đèn sương mù nếu xe có trang bị",
        "Tắt toàn bộ đèn pha"
      ],
      answerText: "Đèn chiếu gần (cốt) và đèn sương mù nếu xe có trang bị",
      explanation: "Đèn chiếu xa sẽ phản xạ vào các hạt sương mù dội ngược lại mắt bạn làm giảm tầm nhìn; luôn dùng đèn chiếu gần trong sương mù."
    },
    126: {
      question: "Khi lái xe qua khu vực 'Kiểm soát Xích chống trượt' (Chain Control) trong điều kiện có tuyết, rơ-moóc có phanh có bắt buộc phải lắp xích lốp không?",
      choices: [
        "Không, chỉ xe kéo mới cần lắp xích",
        "Có thể quấn dây nilon quanh lốp để thay thế",
        "Kiểm tra quy định của Caltrans; rơ-moóc có trang bị phanh thường bắt buộc phải lắp xích trên ít nhất một trục"
      ],
      answerText: "Kiểm tra quy định của Caltrans; rơ-moóc có trang bị phanh thường bắt buộc phải lắp xích trên ít nhất một trục",
      explanation: "Trong các khu vực kiểm soát xích của California, rơ-moóc có phanh nói chung phải lắp xích trên ít nhất một trục để ngăn rơ-moóc trượt văng vượt qua xe kéo."
    },
    127: {
      question: "Tại sao cầu và cầu vượt lại bị đóng băng (hình thành băng đen) sớm hơn mặt đường thông thường vào mùa đông?",
      choices: [
        "Không khí lạnh lưu thông cả bên trên lẫn bên dưới mặt cầu, làm mặt cầu lạnh đi nhanh hơn mặt đường có nền đất bên dưới",
        "Cầu được sơn màu tối hơn",
        "Ít xe chạy trên cầu hơn"
      ],
      answerText: "Không khí lạnh lưu thông cả bên trên lẫn bên dưới mặt cầu, làm mặt cầu lạnh đi nhanh hơn mặt đường có nền đất bên dưới",
      explanation: "Cầu không có lớp đất cách nhiệt giữ ấm bên dưới nên băng hình thành trên cầu trước tiên; hãy giảm tốc và tránh phanh gấp trên cầu."
    },
    128: {
      question: "Khi kéo rơ-moóc ra khỏi hẻm núi hoặc đường hầm vào khu vực trống trải dễ có gió giật đột ngột, bạn nên chuẩn bị như thế nào?",
      choices: [
        "Mở cửa sổ trời để giảm áp suất không khí",
        "Giữ chắc vô-lăng bằng cả hai tay và giảm tốc độ một chút",
        "Chuyển ngay sang làn ngoài cùng bên trái"
      ],
      answerText: "Giữ chắc vô-lăng bằng cả hai tay và giảm tốc độ một chút",
      explanation: "Cửa đường hầm, đèo núi và cầu cao thường khiến rơ-moóc gặp gió ngang đột ngột, đòi hỏi tay lái vững và tốc độ thấp hơn."
    },
    129: {
      question: "Khi kéo rơ-moóc leo dốc đứng trên đường cao tốc và bạn không thể chạy theo kịp tốc độ dòng xe, bạn nên làm gì?",
      choices: [
        "Nháy đèn pha vào xe phía trước",
        "Chạy đè lên vạch phân làn",
        "Sử dụng làn dành cho xe chạy chậm (làn xe tải leo dốc) ở ngoài cùng bên phải"
      ],
      answerText: "Sử dụng làn dành cho xe chạy chậm (làn xe tải leo dốc) ở ngoài cùng bên phải",
      explanation: "Nhiều đoạn đường đèo ở California có thêm làn leo dốc ngoài cùng bên phải để xe chạy chậm và xe kéo rơ-moóc không cản trở dòng xe chạy nhanh."
    },
    130: {
      question: "Nếu bạn gặp bão bụi làm giảm tầm nhìn xuống gần như bằng không khi đang kéo rơ-moóc, bạn nên làm gì?",
      choices: [
        "Tấp ra càng xa mặt đường càng tốt một cách an toàn, tắt toàn bộ đèn (đèn pha và đèn hậu), và nhấc chân khỏi bàn đạp phanh để các xe phía sau không chạy theo đèn của bạn mà đâm vào",
        "Bật đèn cảnh báo khẩn cấp và tiếp tục chạy chậm trong làn đường",
        "Dừng lại giữa làn bên phải và bật đèn pha chiếu xa"
      ],
      answerText: "Tấp ra càng xa mặt đường càng tốt một cách an toàn, tắt toàn bộ đèn (đèn pha và đèn hậu), và nhấc chân khỏi bàn đạp phanh để các xe phía sau không chạy theo đèn của bạn mà đâm vào",
      explanation: "Trong bão bụi mù mịt, để đèn sáng khi đang đỗ có thể đánh lừa tài xế khác tưởng bạn đang chạy và khiến họ đâm vào đuôi xe bạn ('Pull Aside, Stay Alive')."
    },
    131: {
      question: "Trước khi chuyển làn khi đang kéo rơ-moóc, sau khi bật xi-nhan và quan sát gương, bạn phải chắc chắn điều gì?",
      choices: [
        "Tài xế phía sau đã bấm còi",
        "Có đủ khoảng trống cho cả xe kéo lẫn toàn bộ rơ-moóc, cộng thêm khoảng cách an toàn phía trước và phía sau",
        "Chỉ cần bánh trước của xe kéo vượt qua xe bên cạnh là đủ"
      ],
      answerText: "Có đủ khoảng trống cho cả xe kéo lẫn toàn bộ rơ-moóc, cộng thêm khoảng cách an toàn phía trước và phía sau",
      explanation: "Luôn tính đến toàn bộ chiều dài của rơ-moóc để bạn không tạt đầu hoặc quẹt hông các xe ở làn muốn chuyển sang."
    },
    132: {
      question: "Bạn phải cẩn trọng nhất về điều gì khi vượt xe khác trong lúc đang kéo rơ-moóc?",
      choices: [
        "Không bao giờ bật đèn xi-nhan khi vượt",
        "Rơ-moóc giúp xe bạn tăng tốc nhanh hơn bình thường",
        "Khả năng tăng tốc chậm hơn nhiều và tổ hợp xe dài hơn nhiều, nên cần thời gian và quãng đường lớn hơn đáng kể để vượt an toàn"
      ],
      answerText: "Khả năng tăng tốc chậm hơn nhiều và tổ hợp xe dài hơn nhiều, nên cần thời gian và quãng đường lớn hơn đáng kể để vượt an toàn",
      explanation: "Hãy chừa quãng đường vượt rộng rãi và đợi đến khi thấy trọn phần đầu của xe vừa vượt trong gương bên hông rồi mới quay lại làn."
    },
    133: {
      question: "Bạn nên nhập làn vào đường cao tốc (freeway) như thế nào khi đang kéo rơ-moóc?",
      choices: [
        "Dùng làn tăng tốc để đạt tốc độ gần bằng dòng xe làn bên phải, bật xi-nhan sớm và nhập vào một khoảng trống đủ lớn",
        "Luôn dừng hẳn lại ở cuối đường dẫn lên cao tốc",
        "Cắt ngang ngay lập tức sang làn giữa"
      ],
      answerText: "Dùng làn tăng tốc để đạt tốc độ gần bằng dòng xe làn bên phải, bật xi-nhan sớm và nhập vào một khoảng trống đủ lớn",
      explanation: "Khớp tốc độ với dòng xe làn phải trên làn tăng tốc giúp nhập làn mượt mà và an toàn mà không buộc xe khác phải phanh gấp."
    },
    134: {
      question: "Theo luật 'Nhường Làn' (Move Over) của California, bạn phải làm gì khi tiến gần một xe cứu hộ, xe cảnh sát hoặc xe Caltrans đang dừng bên lề có đèn nhấp nháy?",
      choices: [
        "Tăng tốc để vượt qua thật nhanh",
        "Chuyển sang làn cách xa lề đường nếu an toàn, hoặc giảm tốc độ đáng kể nếu không thể chuyển làn an toàn",
        "Dừng lại bên lề đường để quan sát"
      ],
      answerText: "Chuyển sang làn cách xa lề đường nếu an toàn, hoặc giảm tốc độ đáng kể nếu không thể chuyển làn an toàn",
      explanation: "Luật Nhường Làn / Giảm Tốc (Move Over / Slow Down) của California nhằm bảo vệ lực lượng cứu hộ, nhân viên xe kéo và công nhân đường bộ ven đường."
    },
    135: {
      question: "Khi đi chung đường với xe mô tô và xe đạp trong lúc kéo rơ-moóc, bạn cần đặc biệt đề phòng điều gì?",
      choices: [
        "Xe đạp được phép chạy trên mọi đường cao tốc",
        "Xe mô tô luôn cần quãng đường dừng dài hơn rơ-moóc",
        "Điểm mù lớn xung quanh rơ-moóc và luồng gió nhiễu động từ rơ-moóc có thể làm xe hai bánh mất thăng bằng"
      ],
      answerText: "Điểm mù lớn xung quanh rơ-moóc và luồng gió nhiễu động từ rơ-moóc có thể làm xe hai bánh mất thăng bằng",
      explanation: "Xe mô tô và xe đạp rất dễ khuất trong điểm mù của rơ-moóc và rất nhạy cảm với luồng gió tạt từ các xe cỡ lớn chạy qua."
    },
    136: {
      question: "Khi vượt người đi xe đạp trên đường, luật California yêu cầu chừa khoảng cách tối thiểu là bao nhiêu (và chuyển làn khi có thể)?",
      choices: [
        "Ít nhất 3 feet (và chuyển sang làn liền kề nếu có làn trống)",
        "Ít nhất 1 foot",
        "Ít nhất 6 inch"
      ],
      answerText: "Ít nhất 3 feet (và chuyển sang làn liền kề nếu có làn trống)",
      explanation: "Theo Đạo luật Ba Feet An Toàn (Three Feet for Safety Act) và AB 1909 của California, tài xế phải chuyển sang làn bên cạnh nếu có thể hoặc giữ khoảng cách ít nhất 3 feet khi vượt xe đạp."
    },
    137: {
      question: "Những vùng điểm mù lớn xung quanh xe đầu kéo thương mại nơi tài xế xe tải không thể nhìn thấy xe bạn được gọi là gì?",
      choices: [
        "Vùng Xanh (Green Zones)",
        "Vùng Cấm (No-Zones – các điểm mù lớn phía trước, dọc hai bên hông và ngay phía sau xe tải)",
        "Làn An Toàn (Safe Lanes)"
      ],
      answerText: "Vùng Cấm (No-Zones – các điểm mù lớn phía trước, dọc hai bên hông và ngay phía sau xe tải)",
      explanation: "Tránh chạy nán lại trong các Vùng Cấm (No-Zones) của xe tải lớn, nơi tài xế xe tải không thể nhìn thấy bạn qua gương chiếu hậu."
    },
    138: {
      question: "Khi một xe khác đang vượt tổ hợp xe kéo của bạn, bạn có thể giúp việc vượt diễn ra an toàn hơn bằng cách nào?",
      choices: [
        "Tăng tốc để ngăn không cho họ vượt",
        "Đánh lái ra lề đường ở tốc độ 55 dặm/giờ",
        "Giữ tốc độ ổn định hoặc giảm nhẹ tốc độ và đi gọn giữa làn bên phải"
      ],
      answerText: "Giữ tốc độ ổn định hoặc giảm nhẹ tốc độ và đi gọn giữa làn bên phải",
      explanation: "Giữ tốc độ ổn định hoặc nhả ga nhẹ giúp tài xế đang vượt nhanh chóng vượt qua rơ-moóc của bạn một cách an toàn."
    },
    139: {
      question: "Nếu một xe khác đang bám sát đuôi rơ-moóc của bạn, cách xử lý an toàn nhất là gì?",
      choices: [
        "Tăng khoảng cách với xe phía trước, hoặc tấp vào làn nhường đường để cho xe bám đuôi vượt lên",
        "Đạp phanh gấp để dọa họ (brake check)",
        "Tăng tốc lên 70 dặm/giờ để bỏ xa"
      ],
      answerText: "Tăng khoảng cách với xe phía trước, hoặc tấp vào làn nhường đường để cho xe bám đuôi vượt lên",
      explanation: "Tăng khoảng trống phía trước giúp bạn phanh từ từ mà không bị đâm đuôi, còn tấp vào lề giúp xe bám đuôi vượt qua an toàn."
    },
    140: {
      question: "Khi xe buýt trường học dừng lại với đèn đỏ nhấp nháy và thanh biển STOP vươn ra trên đường không có dải phân cách, bạn phải làm gì?",
      choices: [
        "Giảm tốc độ và cẩn thận chạy ngang qua",
        "Dừng hẳn lại ở cả hai chiều xe chạy cho đến khi đèn đỏ ngừng nhấp nháy và thanh STOP thu lại",
        "Bấm còi cảnh báo trẻ em rồi vượt qua"
      ],
      answerText: "Dừng hẳn lại ở cả hai chiều xe chạy cho đến khi đèn đỏ ngừng nhấp nháy và thanh STOP thu lại",
      explanation: "Luật California yêu cầu xe ở cả hai chiều (trừ chiều ngược lại trên đường cao tốc có dải phân cách) phải dừng lại khi xe buýt trường học bật đèn đỏ nhấp nháy."
    },
    141: {
      question: "Trước khi tháo rời rơ-moóc khỏi xe kéo, bước đầu tiên bạn bắt buộc phải làm để giữ rơ-moóc không bị trôi là gì?",
      choices: [
        "Tháo xích an toàn trước",
        "Rút phích cắm dây điện trước",
        "Chèn cục kê bánh xe (wheel chocks) chắc chắn ở cả phía trước và phía sau bánh xe rơ-moóc"
      ],
      answerText: "Chèn cục kê bánh xe (wheel chocks) chắc chắn ở cả phía trước và phía sau bánh xe rơ-moóc",
      explanation: "Chèn cả phía trước và phía sau bánh rơ-moóc giúp ngăn rơ-moóc tự lăn trôi sau khi tách khỏi xe kéo."
    },
    142: {
      question: "Khi đỗ xe lên dốc sát lề đường có bó vỉa, bạn nên xoay bánh trước của xe kéo theo hướng nào?",
      choices: [
        "Xoay bánh trước hướng ra xa lề đường",
        "Xoay bánh trước hướng vào phía lề đường",
        "Luôn giữ bánh xe thẳng"
      ],
      answerText: "Xoay bánh trước hướng ra xa lề đường",
      explanation: "Khi đỗ xe lên dốc có lề đường, xoay bánh trước ra xa lề giúp phần sau của lốp trước tì vào bó vỉa nếu xe bị trôi lùi."
    },
    143: {
      question: "Khi đỗ xe xuống dốc sát lề đường có bó vỉa, bạn nên xoay bánh trước của xe kéo theo hướng nào?",
      choices: [
        "Xoay bánh trước hướng ra xa lề đường",
        "Xoay bánh trước hướng vào phía lề đường",
        "Giữ bánh xe thẳng"
      ],
      answerText: "Xoay bánh trước hướng vào phía lề đường",
      explanation: "Khi đỗ xe xuống dốc có lề đường, xoay bánh trước vào phía lề giúp bó vỉa chặn bánh xe lại nếu xe bắt đầu trôi về phía trước."
    },
    144: {
      question: "Nếu xe kéo hoặc rơ-moóc bị hỏng và bạn phải dừng khẩn cấp bên vệ đường, bạn nên đặt các biển tam giác phản quang cảnh báo như thế nào?",
      choices: [
        "Chỉ đặt một tam giác ngay sát cản sau",
        "Đặt chúng lên nóc rơ-moóc",
        "Bật đèn cảnh báo khẩn cấp và đặt 3 tam giác phản quang cách quãng phía sau rơ-moóc (và cả phía trước trên đường hai làn) để cảnh báo dòng xe đang tới"
      ],
      answerText: "Bật đèn cảnh báo khẩn cấp và đặt 3 tam giác phản quang cách quãng phía sau rơ-moóc (và cả phía trước trên đường hai làn) để cảnh báo dòng xe đang tới",
      explanation: "Đặt tam giác cảnh báo ở khoảng cách thích hợp (ví dụ cách phía sau 10 feet, 100 feet và 200 feet trên đường cao tốc có phân cách) giúp tài xế đang tới kịp thời né tránh."
    },
    145: {
      question: "Nếu một lốp rơ-moóc đột ngột bị nổ khi bạn đang lái xe ở tốc độ 55 dặm/giờ, bạn nên làm gì?",
      choices: [
        "Giữ chắc vô-lăng, không phanh gấp, từ từ nhả chân ga và lái êm vào lề đường",
        "Đạp phanh gấp ngay lập tức",
        "Đánh lái ngoặt ra khỏi đường ngay lập tức"
      ],
      answerText: "Giữ chắc vô-lăng, không phanh gấp, từ từ nhả chân ga và lái êm vào lề đường",
      explanation: "Phanh gấp khi nổ lốp có thể gây mất lái ngay lập tức; hãy giữ tổ hợp xe đi thẳng và để xe giảm tốc từ từ."
    },
    146: {
      question: "Hướng dẫn an toàn quan trọng về bình chữa cháy trong xe nhà di động (motorhome) hoặc rơ-moóc du lịch là gì?",
      choices: [
        "Cất trong khoang sau cùng bên dưới đồ đạc nặng",
        "Mang theo bình chữa cháy loại ABC còn đầy áp suất, gắn ở vị trí dễ lấy",
        "Không cần bình chữa cháy trong rơ-moóc"
      ],
      answerText: "Mang theo bình chữa cháy loại ABC còn đầy áp suất, gắn ở vị trí dễ lấy",
      explanation: "Bình chữa cháy loại ABC dập được đám cháy chất rắn thông thường, chất lỏng/khí dễ cháy và cháy điện; hãy kiểm tra đồng hồ áp suất thường xuyên."
    },
    147: {
      question: "Nếu xảy ra đám cháy nhỏ tại bánh xe hoặc phanh rơ-moóc liên quan đến mỡ bôi trơn hoặc dầu phanh, bạn KHÔNG nên dùng gì để dập lửa?",
      choices: [
        "Bình chữa cháy bột khô loại ABC",
        "Chất chữa cháy dạng bột khô",
        "Nước, vì nước có thể làm lan rộng dầu mỡ đang cháy và làm nứt các bộ phận phanh đang nóng"
      ],
      answerText: "Nước, vì nước có thể làm lan rộng dầu mỡ đang cháy và làm nứt các bộ phận phanh đang nóng",
      explanation: "Đám cháy dầu mỡ và dầu phanh phải được dập bằng bình chữa cháy bột khô, không bao giờ dùng nước."
    },
    148: {
      question: "Khi dừng nghỉ tại trạm dừng chân trên đường cao tốc với rơ-moóc, loại chỗ đỗ nào an toàn và dễ rời đi nhất?",
      choices: [
        "Chỗ đỗ chạy xuyên qua (pull-through space – cho phép bạn chạy thẳng vào và chạy thẳng ra mà không cần lùi)",
        "Chặn ngay lối vào trạm",
        "Ô đỗ tiêu chuẩn dành cho xe du lịch cỡ nhỏ"
      ],
      answerText: "Chỗ đỗ chạy xuyên qua (pull-through space – cho phép bạn chạy thẳng vào và chạy thẳng ra mà không cần lùi)",
      explanation: "Chỗ đỗ chạy xuyên qua dành cho RV/rơ-moóc giúp loại bỏ các rủi ro khi phải lùi xe ở khu vực đông đúc."
    },
    149: {
      question: "Nếu bạn phải xử lý lốp rơ-moóc bị xẹp dọc theo một con đường cao tốc đông xe, quy tắc an toàn quan trọng nhất là gì?",
      choices: [
        "Thay lốp ở phía sát làn xe chạy mà không đặt tam giác cảnh báo",
        "Tấp xe ra càng xa mặt đường càng tốt lên nền đất bằng phẳng, cứng chắc, chèn bánh phía đối diện và gọi cứu hộ đường bộ nếu không an toàn khi thao tác gần dòng xe",
        "Kích rơ-moóc lên mà không cần dùng cục chèn bánh xe"
      ],
      answerText: "Tấp xe ra càng xa mặt đường càng tốt lên nền đất bằng phẳng, cứng chắc, chèn bánh phía đối diện và gọi cứu hộ đường bộ nếu không an toàn khi thao tác gần dòng xe",
      explanation: "An toàn tính mạng của bạn là trên hết; không bao giờ làm việc ở phía hướng ra dòng xe đang chạy tốc độ cao trên cao tốc."
    },
    150: {
      question: "Sau khi tháo móc kéo và trước khi lái xe kéo rời khỏi rơ-moóc, bạn phải thực hiện kiểm tra cuối cùng nào?",
      choices: [
        "Nâng kích thanh kéo lên khỏi mặt đất hoàn toàn",
        "Để đèn xi-nhan của rơ-moóc tiếp tục nhấp nháy",
        "Xác nhận phích cắm dây điện và dây cáp phanh đứt móc đã được tháo rời hoàn toàn và các bánh rơ-moóc đã được chèn chắc chắn"
      ],
      answerText: "Xác nhận phích cắm dây điện và dây cáp phanh đứt móc đã được tháo rời hoàn toàn và các bánh rơ-moóc đã được chèn chắc chắn",
      explanation: "Lái xe đi trong khi dây điện hoặc dây cáp phanh đứt móc vẫn còn gắn sẽ lập tức làm giật đứt và hư hỏng hệ thống dây."
    },
    151: {
      question: "Các bộ phận khớp nối chính dùng để kết nối rơ-moóc du lịch loại fifth-wheel với xe bán tải là gì?",
      choices: [
        "Chốt kéo (kingpin) và mâm kéo fifth-wheel (fifth-wheel hitch)",
        "Khớp nối bi kéo (ball coupler)",
        "Móc kéo vòng (pintle hook)"
      ],
      answerText: "Chốt kéo (kingpin) và mâm kéo fifth-wheel (fifth-wheel hitch)",
      explanation: "Rơ-moóc loại fifth-wheel sử dụng chốt kéo hướng xuống dưới khóa chặt vào mâm kéo fifth-wheel gắn trên thùng xe bán tải."
    },
    152: {
      question: "Sau khi lùi xe bán tải vào chốt kéo của rơ-moóc fifth-wheel để ghép nối, bạn thực hiện 'bài kiểm tra kéo thử' (tug test) như thế nào?",
      choices: [
        "Lắc thân rơ-moóc bằng tay",
        "Khi bánh xe rơ-moóc vẫn đang được chèn, vào số tiến (Drive) và cho xe kéo nhẹ về phía trước mà không đạp ga để xác nhận ngàm khóa đã khóa chắc chắn",
        "Lái ra đường cao tốc chính ngay lập tức ở tốc độ 40 dặm/giờ"
      ],
      answerText: "Khi bánh xe rơ-moóc vẫn đang được chèn, vào số tiến (Drive) và cho xe kéo nhẹ về phía trước mà không đạp ga để xác nhận ngàm khóa đã khóa chắc chắn",
      explanation: "Kéo thử nhẹ nhàng—kết hợp với việc kiểm tra bằng mắt ngàm khóa và chốt an toàn—xác nhận mâm kéo fifth-wheel đã khóa hoàn toàn."
    },
    153: {
      question: "Ngoài việc thực hiện bài kiểm tra kéo thử, bạn phải luôn thực hiện kiểm tra bằng mắt nào sau khi ghép nối rơ-moóc fifth-wheel?",
      choices: [
        "Kiểm tra mức dầu động cơ",
        "Kiểm tra màu sơn của thùng xe bán tải",
        "Quan sát trực tiếp để chắc chắn ngàm khóa đã đóng kín quanh chốt kéo và không có khe hở giữa mặt mâm kéo với hộp chốt kéo"
      ],
      answerText: "Quan sát trực tiếp để chắc chắn ngàm khóa đã đóng kín quanh chốt kéo và không có khe hở giữa mặt mâm kéo với hộp chốt kéo",
      explanation: "Kiểm tra trực quan giúp tránh lỗi 'móc cao' (high hitching), khi chốt kéo chỉ nằm gác lên trên mặt mâm kéo thay vì khóa chặt bên trong ngàm."
    },
    154: {
      question: "Khi kéo rơ-moóc fifth-wheel bằng xe bán tải thùng ngắn, bạn phải đề phòng mối nguy hiểm nào khi rẽ gắt hoặc lùi xe?",
      choices: [
        "Góc trước của rơ-moóc có thể va vào kính sau hoặc cabin của xe bán tải (khoảng hở cabin / cab clearance)",
        "Hai bánh trước sẽ nhấc bổng khỏi mặt đường",
        "Phần đuôi rơ-moóc sẽ bị lắc ngang quá mức"
      ],
      answerText: "Góc trước của rơ-moóc có thể va vào kính sau hoặc cabin của xe bán tải (khoảng hở cabin / cab clearance)",
      explanation: "Xe bán tải thùng ngắn thường cần mâm kéo fifth-wheel dạng trượt (sliding hitch) để dời điểm xoay về phía sau, đảm bảo khoảng hở cabin khi rẽ gắt."
    },
    155: {
      question: "Sau khi ghép nối rơ-moóc fifth-wheel và trước khi lái đi, chân chống trước (landing gear) phải ở vị trí nào?",
      choices: [
        "Chạm nhẹ xuống mặt đất để đỡ bớt trọng lượng",
        "Thu gọn hoàn toàn lên cao và cố định bằng các chốt khóa",
        "Tháo rời ra và đặt lên thùng xe bán tải"
      ],
      answerText: "Thu gọn hoàn toàn lên cao và cố định bằng các chốt khóa",
      explanation: "Chân chống trước phải được nâng lên hoàn toàn trước khi di chuyển, nếu không chúng sẽ quệt đất và hư hỏng nặng khi đi qua gờ hay chỗ trũng."
    },
    156: {
      question: "Tại sao rơ-moóc loại fifth-wheel nhìn chung chống lắc ngang tốt hơn rơ-moóc du lịch kéo sau cản (bumper-pull)?",
      choices: [
        "Vì chúng không cần phanh",
        "Vì chúng luôn nhẹ hơn rơ-moóc du lịch thông thường",
        "Vì trọng lượng chốt kéo đặt trực tiếp phía trên hoặc hơi nhích về trước trục sau của xe bán tải thay vì phía sau cản sau"
      ],
      answerText: "Vì trọng lượng chốt kéo đặt trực tiếp phía trên hoặc hơi nhích về trước trục sau của xe bán tải thay vì phía sau cản sau",
      explanation: "Đặt điểm xoay trong thùng xe bán tải phía trên trục sau giúp cải thiện cân bằng trọng lượng và giảm đáng kể đòn bẩy gây lắc ngang."
    },
    157: {
      question: "Nếu một rơ-moóc du lịch loại fifth-wheel có GVWR là 14.500 pound, người lái xe có được phép kéo nó cho mục đích cá nhân bằng bằng lái Hạng C không?",
      choices: [
        "Có, vì rơ-moóc fifth-wheel có GVWR từ 15.000 pound trở xuống được phép kéo bằng bằng lái Hạng C",
        "Không, luôn bắt buộc phải có bằng lái Hạng A Phi thương mại",
        "Không, cần có bằng lái Hạng M1"
      ],
      answerText: "Có, vì rơ-moóc fifth-wheel có GVWR từ 15.000 pound trở xuống được phép kéo bằng bằng lái Hạng C",
      explanation: "Bằng lái Hạng A Phi thương mại chỉ bắt buộc cho rơ-moóc du lịch fifth-wheel có GVWR trên 15.000 pound; mức 15.000 pound trở xuống nằm trong phạm vi bằng Hạng C."
    },
    158: {
      question: "Bạn phải làm gì trước khi lùi xe bán tải vào dưới rơ-moóc fifth-wheel để ghép nối?",
      choices: [
        "Luôn đóng kín và gài chốt cửa thùng sau (tailgate)",
        "Hạ xuống hoặc tháo cửa thùng sau để không vướng chốt kéo và tránh làm hỏng cửa thùng",
        "Xả bớt một nửa hơi lốp sau"
      ],
      answerText: "Hạ xuống hoặc tháo cửa thùng sau để không vướng chốt kéo và tránh làm hỏng cửa thùng",
      explanation: "Luôn hạ cửa thùng sau trước khi lùi vào dưới rơ-moóc fifth-wheel, và nhớ đóng khóa lại sau khi đã ghép nối xong."
    },
    159: {
      question: "Sau khi ghép nối rơ-moóc fifth-wheel, bạn có vẫn phải kết nối phích cắm điện 7 chân và dây cáp phanh đứt móc không?",
      choices: [
        "Không, vì rơ-moóc fifth-wheel không có phanh",
        "Chỉ cần cắm phích điện; dây cáp phanh đứt móc không cần thiết",
        "Có, cả đầu nối điện 7 chân lẫn dây cáp phanh đứt móc đều phải được kết nối đúng cách với xe bán tải"
      ],
      answerText: "Có, cả đầu nối điện 7 chân lẫn dây cáp phanh đứt móc đều phải được kết nối đúng cách với xe bán tải",
      explanation: "Rơ-moóc fifth-wheel yêu cầu kết nối điện 7 chân và hệ thống phanh tự động khi đứt móc hoạt động đầy đủ giống như rơ-moóc du lịch thông thường."
    },
    160: {
      question: "Bạn cần quan sát kỹ khoảng hở nào khi kéo rơ-moóc fifth-wheel đi qua chỗ trũng dốc, lối ra vào dốc hoặc địa hình gồ ghề?",
      choices: [
        "Khoảng hở giữa mép trên thành thùng xe bán tải và mặt dưới phần đầu nhô ra của rơ-moóc",
        "Tăng tốc nhanh nhất có thể khi đi qua chỗ trũng",
        "Mở cửa xe bán tải trong lúc đi qua"
      ],
      answerText: "Khoảng hở giữa mép trên thành thùng xe bán tải và mặt dưới phần đầu nhô ra của rơ-moóc",
      explanation: "Sự thay đổi độ dốc đột ngột làm thay đổi góc giữa xe bán tải và rơ-moóc; khoảng hở thành thùng không đủ có thể ép móp hai bên thành thùng xe."
    },
    161: {
      question: "Khi bạn thấy biển báo 'Low Clearance 12 FT 6 IN' (Chiều cao tĩnh không thấp 12 feet 6 inch) phía trước mà rơ-moóc của bạn cao 13 feet 2 inch, bạn phải làm gì?",
      choices: [
        "Thử chạy chậm qua bên dưới xem biển báo có chừa dư chiều cao không",
        "Không cố gắng đi qua bên dưới; dừng xe an toàn và tìm tuyến đường thay thế",
        "Xả hết hơi tất cả các lốp rồi chạy qua"
      ],
      answerText: "Không cố gắng đi qua bên dưới; dừng xe an toàn và tìm tuyến đường thay thế",
      explanation: "Không bao giờ cố lái qua bất kỳ cầu vượt hay công trình nào có chiều cao tĩnh không thấp hơn chiều cao xe bạn, vì sẽ gây hư hại va chạm nghiêm trọng."
    },
    162: {
      question: "Biển báo trạm cân 'ALL TRUCKS STOP AT SCALES' (Tất cả xe tải dừng tại trạm cân) có áp dụng cho người lái xe Hạng A Phi thương mại kéo RV hoặc rơ-moóc du lịch cá nhân không?",
      choices: [
        "Có, mọi xe RV cá nhân luôn phải dừng tại trạm cân thương mại",
        "Chỉ áp dụng vào Chủ nhật",
        "Nói chung, xe giải trí phi thương mại và rơ-moóc cá nhân được miễn trừ khi biển báo chỉ định rõ tất cả rơ-moóc phải vào hoặc có cảnh sát ra hiệu yêu cầu vào"
      ],
      answerText: "Nói chung, xe giải trí phi thương mại và rơ-moóc cá nhân được miễn trừ khi biển báo chỉ định rõ tất cả rơ-moóc phải vào hoặc có cảnh sát ra hiệu yêu cầu vào",
      explanation: "Trạm cân của CHP dành cho xe thương mại; tuy nhiên, tất cả các loại xe bao gồm cả RV đều phải dừng tại Trạm Kiểm dịch Nông nghiệp California."
    },
    163: {
      question: "Khi đến gần Trạm Kiểm dịch Nông nghiệp California (California Agricultural Inspection Station) trong lúc kéo rơ-moóc, bạn phải làm gì?",
      choices: [
        "Giảm tốc độ và dừng lại theo hướng dẫn để kiểm tra nông sản, cây trồng hoặc các mặt hàng bị hạn chế",
        "Chạy thẳng qua làn ưu tiên mà không dừng",
        "Tháo rơ-moóc để bên ngoài trạm"
      ],
      answerText: "Giảm tốc độ và dừng lại theo hướng dẫn để kiểm tra nông sản, cây trồng hoặc các mặt hàng bị hạn chế",
      explanation: "Tất cả các phương tiện, bao gồm RV cá nhân và rơ-moóc, đều bắt buộc phải dừng theo hướng dẫn tại Trạm Kiểm dịch Nông nghiệp California."
    },
    164: {
      question: "Biển cảnh báo hình thoi màu vàng vẽ hình xe tải nghiêng sắp lật ở khúc cua kèm biển phụ '35 MPH' có nghĩa là gì?",
      choices: [
        "Tốc độ tối thiểu là 35 dặm/giờ",
        "Tốc độ khuyến nghị an toàn tối đa cho khúc cua phía trước là 35 dặm/giờ",
        "Mặt đường phía trước rộng 35 feet"
      ],
      answerText: "Tốc độ khuyến nghị an toàn tối đa cho khúc cua phía trước là 35 dặm/giờ",
      explanation: "Biển tốc độ khuyến nghị màu vàng cảnh báo khúc cua gắt; tổ hợp xe kéo có trọng tâm cao nên vào cua ở mức bằng hoặc thấp hơn tốc độ khuyến nghị."
    },
    165: {
      question: "Bạn thấy biển 'NO VEHICLES OVER 10,000 LBS' (Cấm xe trên 10.000 pound) trên một con đường phụ khi đang lái tổ hợp xe bán tải và rơ-moóc nặng 18.000 pound. Bạn phải làm gì?",
      choices: [
        "Cứ đi vào vì đây là xe cá nhân",
        "Chỉ đi vào con đường đó vào ban đêm",
        "Không đi vào con đường đó; chọn tuyến đường thay thế phù hợp với tải trọng của bạn"
      ],
      answerText: "Không đi vào con đường đó; chọn tuyến đường thay thế phù hợp với tải trọng của bạn",
      explanation: "Biển giới hạn tải trọng bảo vệ đường và cầu khỏi hư hại kết cấu và áp dụng cho trọng lượng thực tế của xe hoặc tổ hợp xe của bạn."
    },
    166: {
      question: "Biển hiệu lệnh màu trắng ghi 'SLOWER TRAFFIC KEEP RIGHT' (Xe chạy chậm đi bên phải) có nghĩa là gì?",
      choices: [
        "Các xe chạy chậm hơn dòng giao thông phải đi ở làn ngoài cùng bên phải để xe nhanh hơn vượt ở bên trái",
        "Tất cả các xe phải đỗ trên lề đường bên phải",
        "Cấm vượt ở bên trái"
      ],
      answerText: "Các xe chạy chậm hơn dòng giao thông phải đi ở làn ngoài cùng bên phải để xe nhanh hơn vượt ở bên trái",
      explanation: "Xe kéo rơ-moóc (bị giới hạn ở mức 55 dặm/giờ) phải đi ở làn bên phải để tuân thủ quy định này."
    },
    167: {
      question: "Khi bạn thấy các biển cảnh báo màu cam trong khu vực công trường đường bộ, bạn phải đề phòng những điều kiện đặc biệt nào?",
      choices: [
        "Bạn có thể tăng tốc để thoát khỏi khu vực đó nhanh hơn",
        "Làn đường hẹp hơn, làn bị chuyển hướng và mức phạt vi phạm tốc độ tăng gấp đôi",
        "Tất cả đèn tín hiệu giao thông đều bị tắt"
      ],
      answerText: "Làn đường hẹp hơn, làn bị chuyển hướng và mức phạt vi phạm tốc độ tăng gấp đôi",
      explanation: "Rơ-moóc rộng có rất ít khoảng hở an toàn bên cạnh rào chắn bê tông (K-rails) trong khu vực công trường, và tiền phạt vi phạm bị nhân đôi."
    },
    168: {
      question: "Xe kéo rơ-moóc có được phép sử dụng làn HOV (làn đi chung xe / carpool) có biển '2+ Persons Only' không?",
      choices: [
        "Có, chỉ vào cuối tuần",
        "Có, bất cứ khi nào trên xe có từ 2 người trở lên",
        "Không, xe kéo rơ-moóc bị cấm đi vào làn ngoài cùng bên trái/làn HOV theo quy định hạn chế làn của California (trừ khi có biển báo cho phép cụ thể)"
      ],
      answerText: "Không, xe kéo rơ-moóc bị cấm đi vào làn ngoài cùng bên trái/làn HOV theo quy định hạn chế làn của California (trừ khi có biển báo cho phép cụ thể)",
      explanation: "Bộ luật Phương tiện California (CVC 22348/21655) giới hạn xe kéo rơ-moóc đi ở làn bên phải và cấm sử dụng làn HOV ngoài cùng bên trái."
    },
    169: {
      question: "Khi đi vào đường dẫn lên cao tốc có đèn điều tiết lưu lượng (metering lights) trong lúc kéo rơ-moóc, bạn nên làm gì khi đèn chuyển sang xanh?",
      choices: [
        "Tiến lên khi đèn xanh (thường mỗi lượt đèn xanh một xe, hoặc theo biển báo) và tăng tốc êm ái trên làn nhập làn",
        "Tăng tốc ngay lập tức bất kể xe phía trước",
        "Vượt đèn đỏ vì xe của bạn dài"
      ],
      answerText: "Tiến lên khi đèn xanh (thường mỗi lượt đèn xanh một xe, hoặc theo biển báo) và tăng tốc êm ái trên làn nhập làn",
      explanation: "Xe kéo và rơ-moóc gắn theo được tính là một tổ hợp xe duy nhất và cùng di chuyển qua khi đèn xanh."
    },
    170: {
      question: "Biển báo hình chữ X màu đen trắng (Crossbuck) tại giao cắt đường sắt biểu thị điều gì?",
      choices: [
        "Phía trước có ngã tư đường bộ",
        "Giao cắt đường sắt; bạn phải giảm tốc độ, quan sát và lắng nghe tàu hỏa trước khi băng qua",
        "Trạm dừng nghỉ trên đường cao tốc"
      ],
      answerText: "Giao cắt đường sắt; bạn phải giảm tốc độ, quan sát và lắng nghe tàu hỏa trước khi băng qua",
      explanation: "Biển chữ X đường sắt phải được tuân thủ tương tự như biển NHƯỜNG ĐƯỜNG (YIELD)—luôn nhường đường cho tàu hỏa đang tới."
    },
    171: {
      question: "Tại sao ắc-quy phanh khẩn cấp khi đứt móc (breakaway battery) trên rơ-moóc lại quan trọng đến vậy?",
      choices: [
        "Nó cấp nguồn cho đèn pha của xe kéo",
        "Nó khởi động động cơ của xe kéo",
        "Nó là nguồn điện duy nhất kích hoạt phanh điện của rơ-moóc nếu rơ-moóc tách rời khỏi xe kéo"
      ],
      answerText: "Nó là nguồn điện duy nhất kích hoạt phanh điện của rơ-moóc nếu rơ-moóc tách rời khỏi xe kéo",
      explanation: "Nếu ắc-quy phanh đứt móc bị hết điện hoặc ngắt kết nối, công tắc phanh đứt móc sẽ không thể hãm phanh rơ-moóc trong tình huống khẩn cấp khi bị tuột móc."
    },
    172: {
      question: "Trước khi lái xe kéo rơ-moóc vào trạm xăng để đổ nhiên liệu, hoặc trước khi đi vào đường hầm cấm khí gas propane, bạn phải làm gì với các bình gas propane (LPG)?",
      choices: [
        "Khóa van chính của bình gas propane và tắt toàn bộ đèn mồi lửa cũng như các thiết bị có ngọn lửa trần",
        "Mở nguyên van gas propane để tủ lạnh vẫn giữ lạnh",
        "Tháo bình gas propane ra và để bên vệ đường"
      ],
      answerText: "Khóa van chính của bình gas propane và tắt toàn bộ đèn mồi lửa cũng như các thiết bị có ngọn lửa trần",
      explanation: "Đèn mồi lửa trên tủ lạnh hoặc máy nước nóng của RV có thể kích nổ hơi xăng tại trạm xăng và gây hỏa hoạn hoặc cháy nổ."
    },
    173: {
      question: "Bao lâu thì nên kiểm tra và tra lại mỡ cho vòng bi bánh xe rơ-moóc?",
      choices: [
        "Không bao giờ, chúng bền suốt vòng đời của rơ-moóc",
        "Theo chu kỳ khuyến nghị của nhà sản xuất (thường sau mỗi 12.000 dặm hoặc mỗi năm một lần)",
        "Chỉ sau khi bánh xe bị rơi ra"
      ],
      answerText: "Theo chu kỳ khuyến nghị của nhà sản xuất (thường sau mỗi 12.000 dặm hoặc mỗi năm một lần)",
      explanation: "Vòng bi bánh xe bị khô hoặc mòn sẽ nóng lên rất nhanh và có thể gây bó cứng bánh xe, gãy trục hoặc cháy nổ."
    },
    174: {
      question: "Trước khi khởi hành, bạn phải kiểm tra điều gì ở mái hiên bên hông (side awning) của RV hoặc rơ-moóc du lịch?",
      choices: [
        "Kéo nhẹ mái hiên ra để che nắng cho lốp xe",
        "Tháo bạt mái hiên ra trước mỗi chuyến đi",
        "Đảm bảo mái hiên đã được cuộn gọn hoàn toàn và tất cả chốt khóa hành trình hoặc dây đai đều được cố định chắc chắn ở cả hai đầu"
      ],
      answerText: "Đảm bảo mái hiên đã được cuộn gọn hoàn toàn và tất cả chốt khóa hành trình hoặc dây đai đều được cố định chắc chắn ở cả hai đầu",
      explanation: "Mái hiên không được khóa chặt có thể bị gió thổi bung ra ở tốc độ cao tốc, gây hư hại nghiêm trọng hoặc tai nạn."
    },
    175: {
      question: "Điều gì có thể xảy ra nếu bạn để mở cửa thông gió trên nóc (roof vents) trong lúc kéo rơ-moóc?",
      choices: [
        "Gió có thể giật tung nắp cửa thông gió, làm tăng lực cản khí động học hoặc vướng vào cành cây thấp",
        "Rơ-moóc sẽ chạy nhanh hơn",
        "Phanh sẽ hoạt động tốt hơn"
      ],
      answerText: "Gió có thể giật tung nắp cửa thông gió, làm tăng lực cản khí động học hoặc vướng vào cành cây thấp",
      explanation: "Luôn đóng kín các cửa thông gió trên nóc và hạ ăng-ten TV/radio trước khi lái xe để tránh hư hại do gió hoặc va quệt phía trên."
    },
    176: {
      question: "Bạn nên bảo quản lốp rơ-moóc như thế nào khi cất giữ rơ-moóc trong thời gian dài?",
      choices: [
        "Đỗ trực tiếp dưới ánh nắng mặt trời và xả xẹp lốp",
        "Dùng tấm che lốp chống tia UV, giữ lốp bơm đúng áp suất khuyến nghị và thỉnh thoảng di chuyển rơ-moóc để tránh biến dạng mặt lốp",
        "Quét sơn gốc dầu lên thành lốp"
      ],
      answerText: "Dùng tấm che lốp chống tia UV, giữ lốp bơm đúng áp suất khuyến nghị và thỉnh thoảng di chuyển rơ-moóc để tránh biến dạng mặt lốp",
      explanation: "Tia UV từ ánh nắng mặt trời và tầng ozone gây lão hóa khô và nứt thành lốp ngay cả khi gai lốp vẫn còn sâu."
    },
    177: {
      question: "Khi nào bạn nên kiểm tra máy dò khí carbon monoxide (CO) và chuông báo khói bên trong rơ-moóc du lịch?",
      choices: [
        "Tháo pin của chúng ra để tiết kiệm điện",
        "Không bao giờ, vì chúng không thể hỏng",
        "Nhấn nút kiểm tra trước mỗi chuyến đi và thay pin đúng định kỳ"
      ],
      answerText: "Nhấn nút kiểm tra trước mỗi chuyến đi và thay pin đúng định kỳ",
      explanation: "Máy phát điện và thiết bị dùng gas propane có thể sinh ra khí carbon monoxide không màu, không mùi nhưng gây chết người, nên máy báo động hoạt động tốt là thiết yếu."
    },
    178: {
      question: "Nếu bạn phát hiện lớp gỉ xanh hoặc oxy hóa trên các tiếp điểm của phích cắm điện 7 chân của rơ-moóc, bạn nên làm gì?",
      choices: [
        "Làm sạch các tiếp điểm và xịt dung dịch vệ sinh tiếp điểm điện",
        "Cứ để nguyên và lắc mạnh dây cắm",
        "Bôi kín mỡ vòng bi dày lên toàn bộ phích cắm"
      ],
      answerText: "Làm sạch các tiếp điểm và xịt dung dịch vệ sinh tiếp điểm điện",
      explanation: "Các chân tiếp xúc bị ăn mòn khiến đèn chập chờn và làm yếu hoặc mất tác dụng hệ thống phanh điện của rơ-moóc."
    },
    179: {
      question: "Khi đi qua khu vực có nhiệt độ đóng băng, bạn nên bảo vệ hệ thống nước của rơ-moóc bằng cách nào?",
      choices: [
        "Đổ đầy nước nóng vào bình nước sạch",
        "Xả cạn hoàn toàn hệ thống nước hoặc xử lý chống đông bằng dung dịch chống đông chuyên dụng cho RV để tránh vỡ đường ống và máy bơm",
        "Mở tất cả các vòi nước chảy suốt chuyến đi"
      ],
      answerText: "Xả cạn hoàn toàn hệ thống nước hoặc xử lý chống đông bằng dung dịch chống đông chuyên dụng cho RV để tránh vỡ đường ống và máy bơm",
      explanation: "Nước giãn nở khi đóng băng, có thể làm nứt vỡ đường ống dẫn nước, van và bình đun nước nóng."
    },
    180: {
      question: "Cách đúng để kiểm tra công tắc phanh tự động khi đứt móc (breakaway brake switch) của rơ-moóc trước chuyến đi là gì?",
      choices: [
        "Dùng búa gõ vào vỏ công tắc",
        "Cắt dây cáp rồi nối lại",
        "Rút nhẹ chốt công tắc trong chốc lát, kéo thử nhẹ về phía trước để xác nhận phanh rơ-moóc khóa chặt, sau đó cắm chốt lại chắc chắn"
      ],
      answerText: "Rút nhẹ chốt công tắc trong chốc lát, kéo thử nhẹ về phía trước để xác nhận phanh rơ-moóc khóa chặt, sau đó cắm chốt lại chắc chắn",
      explanation: "Kiểm tra chốt phanh đứt móc xác nhận công tắc, ắc-quy phanh đứt móc và hệ thống dây phanh rơ-moóc đều hoạt động bình thường."
    },
    181: {
      question: "Khi thực hành lái xe phòng vệ trên đường cao tốc trong lúc kéo rơ-moóc, bạn nên quan sát con đường phía trước ít nhất bao xa?",
      choices: [
        "12 – 15 giây phía trước",
        "2 – 3 giây phía trước",
        "1 – 2 mét phía trước cản xe"
      ],
      answerText: "12 – 15 giây phía trước",
      explanation: "Quan sát trước 12 đến 15 giây giúp bạn sớm nhận biết đèn tín hiệu, giao lộ hoặc tình trạng ùn tắc để phù hợp với quãng đường phanh dài hơn của tổ hợp xe."
    },
    182: {
      question: "Lợi ích của việc quan sát gương chiếu hậu bên hông đều đặn mỗi 5 đến 8 giây khi đang kéo rơ-moóc là gì?",
      choices: [
        "Giúp bạn không nhắm mắt",
        "Giúp bạn theo dõi giao thông xung quanh, sớm phát hiện rơ-moóc bị lắc ngang và nhận ra ngay nếu có khói hoặc lốp bị xẹp",
        "Giúp giảm mức tiêu thụ nhiên liệu"
      ],
      answerText: "Giúp bạn theo dõi giao thông xung quanh, sớm phát hiện rơ-moóc bị lắc ngang và nhận ra ngay nếu có khói hoặc lốp bị xẹp",
      explanation: "Thường xuyên nhìn gương giúp bạn duy trì nhận thức liên tục về tình huống xung quanh rơ-moóc để xử lý sớm các sự cố."
    },
    183: {
      question: "Khi tiến gần giao lộ có 'đèn xanh đã bật lâu' (stale green light), bạn nên chuẩn bị thế nào khi đang kéo rơ-moóc?",
      choices: [
        "Tăng tốc để vượt đèn trước khi chuyển màu",
        "Nhắm mắt và chạy thẳng qua",
        "Sẵn sàng giảm tốc và dừng lại (đặt hờ chân lên bàn đạp phanh), vì tổ hợp xe kéo cần quãng đường dài hơn để dừng nếu đèn chuyển vàng"
      ],
      answerText: "Sẵn sàng giảm tốc và dừng lại (đặt hờ chân lên bàn đạp phanh), vì tổ hợp xe kéo cần quãng đường dài hơn để dừng nếu đèn chuyển vàng",
      explanation: "Đèn xanh đã bật lâu có thể chuyển vàng bất cứ lúc nào; chuẩn bị sẵn sàng dừng lại giúp tránh phải phanh gấp hoặc vượt đèn đỏ."
    },
    184: {
      question: "Sự mệt mỏi của người lái ảnh hưởng như thế nào khi kéo rơ-moóc trên hành trình dài?",
      choices: [
        "Làm chậm thời gian phản xạ, suy giảm khả năng phán đoán và tăng nguy cơ ngủ gật sau tay lái",
        "Giúp đánh lái mượt mà hơn",
        "Không có ảnh hưởng gì nếu bạn mở nhạc thật to"
      ],
      answerText: "Làm chậm thời gian phản xạ, suy giảm khả năng phán đoán và tăng nguy cơ ngủ gật sau tay lái",
      explanation: "Kéo rơ-moóc đòi hỏi sự tập trung cao độ; hãy nghỉ ngơi sau mỗi 2 giờ hoặc mỗi 100 dặm và không bao giờ lái xe khi buồn ngủ."
    },
    185: {
      question: "Khi kéo rơ-moóc vào ban đêm và gặp xe ngược chiều bật đèn pha chiếu xa sáng chói, bạn nên nhìn vào đâu?",
      choices: [
        "Nhìn thẳng vào đèn pha của xe ngược chiều để cảnh báo",
        "Nhìn hơi chếch xuống và hướng về mép đường bên phải (vạch kẻ trắng liền ở mép đường) cho đến khi xe đó đi qua",
        "Tạm thời tắt đèn pha của chính xe bạn"
      ],
      answerText: "Nhìn hơi chếch xuống và hướng về mép đường bên phải (vạch kẻ trắng liền ở mép đường) cho đến khi xe đó đi qua",
      explanation: "Căn theo vạch mép đường bên phải giúp bạn giữ xe đi đúng làn đồng thời bảo vệ thị lực ban đêm khỏi bị lóa mắt."
    },
    186: {
      question: "Tại sao KHÔNG khuyến nghị sử dụng hệ thống kiểm soát hành trình (cruise control) khi kéo rơ-moóc trên đường ướt hoặc đèo dốc đứng?",
      choices: [
        "Nó khiến đèn phanh sáng liên tục",
        "Kiểm soát hành trình chỉ hoạt động trên xe sedan",
        "Nó có thể làm xe tăng ga đột ngột hoặc quay trượt bánh trên mặt đường trơn và làm giảm khả năng kiểm soát chân ga trực tiếp của người lái"
      ],
      answerText: "Nó có thể làm xe tăng ga đột ngột hoặc quay trượt bánh trên mặt đường trơn và làm giảm khả năng kiểm soát chân ga trực tiếp của người lái",
      explanation: "Trên mặt đường trơn trượt hoặc địa hình đồi dốc, bạn luôn cần trực tiếp kiểm soát chân ga và cấp số bằng tay."
    },
    187: {
      question: "Nếu một chướng ngại vật hoặc con vật bất ngờ lao ra ngay trước tổ hợp xe kéo nặng ở cự ly gần, hành động nào là nguy hiểm nhất?",
      choices: [
        "Đánh lái né gấp dữ dội, điều có thể khiến rơ-moóc bị lật hoặc gập ngang (jackknife)",
        "Bật đèn cảnh báo khẩn cấp",
        "Bấm còi"
      ],
      answerText: "Đánh lái né gấp dữ dội, điều có thể khiến rơ-moóc bị lật hoặc gập ngang (jackknife)",
      explanation: "Đánh lái ngoặt đột ngột với rơ-moóc có trọng tâm cao thường gây lật xe hoặc đâm vào xe ở làn bên cạnh; hãy phanh có kiểm soát trong làn đường của mình."
    },
    188: {
      question: "Luật California quy định thế nào về việc sử dụng điện thoại di động cầm tay khi đang lái xe kéo rơ-moóc?",
      choices: [
        "Được phép khi kẹt xe đông đúc",
        "Bất hợp pháp theo Luật Rảnh Tay (Hands-Free Law) của California nếu cầm điện thoại để gọi hoặc nhắn tin khi đang lái xe",
        "Chỉ được phép trên đường cao tốc"
      ],
      answerText: "Bất hợp pháp theo Luật Rảnh Tay (Hands-Free Law) của California nếu cầm điện thoại để gọi hoặc nhắn tin khi đang lái xe",
      explanation: "Luật California cấm cầm hoặc thao tác trên điện thoại cầm tay khi đang lái xe—kể cả lúc dừng chờ đèn đỏ; người lớn chỉ được phép dùng chế độ rảnh tay."
    },
    189: {
      question: "Khi lái xe qua con phố hẹp trong thành phố hoặc giao lộ có xe đỗ che khuất tầm nhìn, bạn nên đặt chân phải ở đâu?",
      choices: [
        "Đặt trên bàn đạp ga",
        "Nhấc hẳn lên khỏi sàn xe",
        "Đặt hờ phía trên bàn đạp phanh (cover the brake) để sẵn sàng dừng lại ngay lập tức"
      ],
      answerText: "Đặt hờ phía trên bàn đạp phanh (cover the brake) để sẵn sàng dừng lại ngay lập tức",
      explanation: "Đặt hờ chân trên bàn đạp phanh rút ngắn đáng kể thời gian phản xạ nếu người đi bộ hoặc xe khác bất ngờ băng ra trước mặt bạn."
    },
    190: {
      question: "Bạn nên chuẩn bị như thế nào trước khi kéo rơ-moóc trên một tuyến đường lạ?",
      choices: [
        "Kiểm tra trước bằng ứng dụng lập lộ trình dành cho RV/xe cỡ lớn để nắm rõ chiều cao cầu thấp, dốc đứng và các hạn chế về trọng lượng hoặc chiều dài",
        "Chỉ dựa hoàn toàn vào GPS tiêu chuẩn dành cho xe du lịch",
        "Cứ đi theo bất kỳ xe đầu kéo nào bạn thấy"
      ],
      answerText: "Kiểm tra trước bằng ứng dụng lập lộ trình dành cho RV/xe cỡ lớn để nắm rõ chiều cao cầu thấp, dốc đứng và các hạn chế về trọng lượng hoặc chiều dài",
      explanation: "GPS thông thường cho xe hơi có thể dẫn bạn vào đường cụt, hầm chui thấp hoặc đường cấm rơ-moóc; luôn lên lộ trình an toàn cho RV."
    },
    191: {
      question: "Bạn đang kéo một rơ-moóc du lịch có GVWR 11.500 pound sau xe bán tải trên đường cao tốc California có biển báo 65 dặm/giờ. Nhận định nào hoàn toàn chính xác?",
      choices: [
        "Bạn có thể dùng bằng lái Hạng C và chạy 65 dặm/giờ ở làn bên trái",
        "Bạn phải có bằng lái Hạng A Phi thương mại, chạy không quá 55 dặm/giờ và đi ở làn bên phải",
        "Bạn phải có bằng lái Hạng B Phi thương mại và chạy không quá 60 dặm/giờ"
      ],
      answerText: "Bạn phải có bằng lái Hạng A Phi thương mại, chạy không quá 55 dặm/giờ và đi ở làn bên phải",
      explanation: "Rơ-moóc du lịch có GVWR trên 10.000 pound yêu cầu bằng lái Hạng A Phi thương mại, tốc độ tối đa 55 dặm/giờ và đi ở làn bên phải."
    },
    192: {
      question: "Rơ-moóc du lịch thông thường đã chất tải của bạn nặng 10.000 pound. Khoảng trọng lượng thanh kéo (tongue weight) lý tưởng là bao nhiêu?",
      choices: [
        "300 – 500 pound",
        "3.000 – 4.000 pound",
        "1.000 – 1.500 pound"
      ],
      answerText: "1.000 – 1.500 pound",
      explanation: "Trọng lượng thanh kéo khuyến nghị là 10% đến 15% tổng trọng lượng toàn tải của rơ-moóc, tương đương 1.000 đến 1.500 pound đối với rơ-moóc nặng 10.000 pound."
    },
    193: {
      question: "Khi đang xuống một con dốc cao tốc đứng, rơ-moóc bắt đầu hơi lắc ngang và tốc độ của bạn tăng vượt quá 55 dặm/giờ. Trình tự xử lý đúng là gì?",
      choices: [
        "Nhả chân ga, bóp nhẹ phanh rơ-moóc thủ công để kéo thẳng rơ-moóc, sau đó về số thấp và dùng kỹ thuật phanh nhấp thả (snub braking)",
        "Đạp phanh gấp của xe kéo và đánh lái mạnh sang trái phải",
        "Tăng ga để vượt xe phía trước nhằm kéo thẳng rơ-moóc"
      ],
      answerText: "Nhả chân ga, bóp nhẹ phanh rơ-moóc thủ công để kéo thẳng rơ-moóc, sau đó về số thấp và dùng kỹ thuật phanh nhấp thả (snub braking)",
      explanation: "Bóp nhẹ phanh rơ-moóc thủ công giúp dập tắt hiện tượng lắc ngang, và về số thấp kết hợp phanh nhấp thả giúp kiểm soát tốc độ đổ dốc an toàn."
    },
    194: {
      question: "Hành động nào sau đây là một vi phạm an toàn nghiêm trọng khi móc rơ-moóc du lịch?",
      choices: [
        "Bắt chéo xích an toàn hình chữ X bên dưới thanh kéo",
        "Gắn dây cáp phanh đứt móc vào xích an toàn thay vì gắn trực tiếp vào khung gầm xe kéo",
        "Kiểm tra đèn phanh và đèn xi-nhan trước khi lái"
      ],
      answerText: "Gắn dây cáp phanh đứt móc vào xích an toàn thay vì gắn trực tiếp vào khung gầm xe kéo",
      explanation: "Nếu xích an toàn bị tuột hoặc đứt, dây cáp phanh đứt móc kẹp vào xích sẽ không giật được chốt và phanh khẩn cấp của rơ-moóc sẽ không kích hoạt."
    },
    195: {
      question: "Tổ hợp xe kéo và rơ-moóc của bạn có tổng chiều dài 62 feet, chiều rộng 100 inch và chiều cao 13 feet 6 inch. Nó có tuân thủ giới hạn kích thước tối đa của California không?",
      choices: [
        "Không, vì vượt quá chiều dài 60 feet",
        "Không, vì vượt quá chiều cao 13 feet",
        "Có, nó đáp ứng tất cả các giới hạn luật định (không quá 65 feet dài, 102 inch rộng và 14 feet cao)"
      ],
      answerText: "Có, nó đáp ứng tất cả các giới hạn luật định (không quá 65 feet dài, 102 inch rộng và 14 feet cao)",
      explanation: "Giới hạn kích thước tối đa hợp pháp tại California là tổng chiều dài tổ hợp 65 feet, chiều rộng 102 inch và chiều cao 14 feet."
    },
    196: {
      question: "Gia đình bạn muốn ngồi bên trong rơ-moóc du lịch thông thường trong chuyến cắm trại với lý do ghế sofa có dây an toàn. Câu trả lời đúng theo luật California là gì?",
      choices: [
        "Nghiêm cấm hoàn toàn; luật California cấm bất kỳ hành khách nào ngồi bên trong rơ-moóc du lịch khi nó đang được kéo",
        "Được phép miễn là mọi người đều thắt dây an toàn",
        "Chỉ được phép cho người lớn"
      ],
      answerText: "Nghiêm cấm hoàn toàn; luật California cấm bất kỳ hành khách nào ngồi bên trong rơ-moóc du lịch khi nó đang được kéo",
      explanation: "Không ai được phép ngồi bên trong rơ-moóc du lịch thông thường khi nó đang được kéo trên đường cao tốc (chỉ rơ-moóc fifth-wheel được trang bị đúng quy định mới có ngoại lệ)."
    },
    197: {
      question: "Khi đang lùi vào một ô cắm trại chật hẹp với một người bạn hỗ trợ xi-nhan, bạn đột nhiên không còn nhìn thấy bạn mình trong gương chiếu hậu bên hông. Bạn phải làm gì?",
      choices: [
        "Hạ kính xe, gọi to và tiếp tục lùi chậm",
        "Dừng xe ngay lập tức cho đến khi bạn nhìn thấy người hỗ trợ trong gương trở lại hoặc tự bước xuống xe quan sát",
        "Bấm còi và lùi nhanh hơn"
      ],
      answerText: "Dừng xe ngay lập tức cho đến khi bạn nhìn thấy người hỗ trợ trong gương trở lại hoặc tự bước xuống xe quan sát",
      explanation: "Nguyên tắc vàng khi lùi xe có người hỗ trợ là: nếu bạn không nhìn thấy người hỗ trợ, hãy dừng lại ngay lập tức."
    },
    198: {
      question: "Bạn đang kéo rơ-moóc ở tốc độ 40 dặm/giờ trên đường đèo hai làn với 6 xe nối đuôi phía sau và bạn thấy biển báo làn tấp lề nhường đường (turnout) phía trước. Bạn phải làm gì?",
      choices: [
        "Tiếp tục chạy 40 dặm/giờ cho đến khi ra tới đường cao tốc",
        "Dừng lại giữa làn bên phải",
        "Bật xi-nhan phải và tấp vào làn nhường đường khi an toàn để cho cả 6 xe vượt qua"
      ],
      answerText: "Bật xi-nhan phải và tấp vào làn nhường đường khi an toàn để cho cả 6 xe vượt qua",
      explanation: "Luật California yêu cầu xe chạy chậm trên đường cao tốc hai làn có từ 5 xe trở lên phía sau phải tấp vào làn nhường đường để cho dòng xe vượt qua."
    },
    199: {
      question: "Khi rẽ phải vào đường nhánh trong lúc kéo rơ-moóc, bánh sau của rơ-moóc chạy theo quỹ đạo thế nào so với bánh trước của xe kéo?",
      choices: [
        "Chúng cắt vào phía trong quỹ đạo của bánh trước xe kéo (off-tracking), đòi hỏi phải mở rộng vòng cua",
        "Chúng văng rộng ra phía ngoài hơn so với bánh trước của xe kéo",
        "Chúng luôn đi trùng khít chính xác theo vết bánh trước"
      ],
      answerText: "Chúng cắt vào phía trong quỹ đạo của bánh trước xe kéo (off-tracking), đòi hỏi phải mở rộng vòng cua",
      explanation: "Hiện tượng cắt cua vào trong (off-tracking) khiến bánh rơ-moóc chạy theo cung tròn hẹp hơn phía trong, vì vậy bạn phải tiến quá góc cua một chút và mở rộng vòng cua để tránh lề đường."
    },
    200: {
      question: "Nội dung nào sau đây là bản tóm tắt đầy đủ và chính xác nhất của quy trình kiểm tra an toàn kéo rơ-moóc trước chuyến đi?",
      choices: [
        "Đổ đầy bình nhiên liệu và lái đi ngay lập tức",
        "Kiểm tra móc kéo, chốt khóa khớp nối, xích an toàn bắt chéo, dây cáp phanh đứt móc, phích cắm đèn, áp suất lốp khi nguội, gương chiếu hậu, chân chống đã thu gọn và thử phanh rơ-moóc",
        "Chỉ kiểm tra máy điều hòa và hệ thống âm thanh"
      ],
      answerText: "Kiểm tra móc kéo, chốt khóa khớp nối, xích an toàn bắt chéo, dây cáp phanh đứt móc, phích cắm đèn, áp suất lốp khi nguội, gương chiếu hậu, chân chống đã thu gọn và thử phanh rơ-moóc",
      explanation: "Kiểm tra kỹ lưỡng trước chuyến đi đối với mọi bộ phận móc kéo, hệ thống điện, lốp xe, gương và phanh là điều thiết yếu để kéo rơ-moóc an toàn theo cẩm nang DL 648 của California."
    }
  };

  if (typeof window.registerQuestionTranslations === 'function') {
    window.registerQuestionTranslations('nc-a', 'vi', data);
  } else {
    window.QUESTION_I18N = window.QUESTION_I18N || {};
    window.QUESTION_I18N['nc-a'] = window.QUESTION_I18N['nc-a'] || {};
    Object.keys(data).forEach(function (id) {
      window.QUESTION_I18N['nc-a'][id] = window.QUESTION_I18N['nc-a'][id] || {};
      window.QUESTION_I18N['nc-a'][id].vi = data[id];
    });
  }
})();
