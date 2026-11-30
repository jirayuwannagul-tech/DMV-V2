(function () {
  var data = {
    1: {
      question: "Giấy phép lái xe Hạng M2 của California cho phép quý vị điều khiển những loại xe nào?",
      choices: [
        "Xe đạp gắn máy (moped) và xe trượt gắn máy (motorized scooter)",
        "Xe mô-tô phân khối lớn ở mọi dung tích xi-lanh trên đường cao tốc",
        "Xe hơi chở khách và xe tải nhẹ"
      ],
      answerText: "Xe đạp gắn máy (moped) và xe trượt gắn máy (motorized scooter)",
      explanation: "Giấy phép lái xe Hạng M2 được thiết kế cho xe đạp gắn máy (moped) và xe trượt gắn máy (motorized scooter). Giấy phép này không bao gồm xe mô-tô tiêu chuẩn (cần giấy phép Hạng M1)."
    },
    2: {
      question: "Độ tuổi tối thiểu để nộp đơn xin giấy phép lái xe Hạng M2 tại California là bao nhiêu?",
      choices: [
        "15 tuổi",
        "16 tuổi",
        "18 tuổi"
      ],
      answerText: "16 tuổi",
      explanation: "Người nộp đơn xin giấy phép lái xe Hạng M2 phải đủ ít nhất 16 tuổi mới đủ điều kiện."
    },
    3: {
      question: "Nếu quý vị dưới 21 tuổi và nộp đơn xin giấy phép Hạng M2, quý vị phải giữ giấy phép tập lái (instruction permit) trong bao lâu?",
      choices: [
        "1 tháng",
        "3 tháng",
        "6 tháng"
      ],
      answerText: "6 tháng",
      explanation: "Luật California yêu cầu người nộp đơn dưới 21 tuổi phải giữ giấy phép tập lái xe mô-tô/Hạng M2 ít nhất 6 tháng trước khi được cấp giấy phép lái xe."
    },
    4: {
      question: "Điều nào sau đây bị cấm đối với người giữ giấy phép tập lái Hạng M2?",
      choices: [
        "Lái xe vào ban đêm, lái trên đường cao tốc và chở hành khách",
        "Lái xe trên đường phố trong thành phố vào ban ngày",
        "Đội mũ bảo hiểm đạt tiêu chuẩn U.S. DOT"
      ],
      answerText: "Lái xe vào ban đêm, lái trên đường cao tốc và chở hành khách",
      explanation: "Người giữ giấy phép tập lái có ba hạn chế chính: không được lái xe vào ban đêm, không được lái trên đường cao tốc (freeway) và không được chở hành khách."
    },
    5: {
      question: "Làm thế nào để người nộp đơn dưới 21 tuổi được miễn bài thi thực hành lái xe tại DMV?",
      choices: [
        "Nộp giấy xác nhận kỹ năng lái xe có chữ ký của cha mẹ hoặc người giám hộ",
        "Hoàn thành khóa đào tạo thuộc Chương trình An toàn Xe máy California (CMSP) do CHP phê duyệt",
        "Giữ giấy phép lái xe Hạng C ít nhất 1 năm"
      ],
      answerText: "Hoàn thành khóa đào tạo thuộc Chương trình An toàn Xe máy California (CMSP) do CHP phê duyệt",
      explanation: "Tất cả người nộp đơn dưới 21 tuổi phải hoàn thành khóa học CMSP để nhận Giấy chứng nhận Hoàn thành Đào tạo Xe máy (DL 389), giúp miễn bài thi thực hành tại DMV."
    },
    6: {
      question: "Nếu quý vị đã có giấy phép Hạng M1, quý vị có được phép điều khiển các loại xe Hạng M2 không?",
      choices: [
        "Không, quý vị phải thi một bài thi riêng",
        "Có, nhưng chỉ vào ban ngày",
        "Có, vì quyền lợi của Hạng M1 bao gồm tất cả các loại xe Hạng M2"
      ],
      answerText: "Có, vì quyền lợi của Hạng M1 bao gồm tất cả các loại xe Hạng M2",
      explanation: "Giấy phép Hạng M1 bao gồm tất cả các loại xe mô-tô (kể cả xe gắn máy motor-driven cycle) cũng như tất cả các loại xe Hạng M2 (xe đạp gắn máy và xe trượt gắn máy)."
    },
    7: {
      question: "Người chỉ có giấy phép lái xe Hạng C có được điều khiển xe đạp gắn máy (moped) trên đường công cộng ở California không?",
      choices: [
        "Không, điều khiển xe đạp gắn máy (moped) đòi hỏi giấy phép Hạng M1 hoặc M2",
        "Có, miễn là họ lái với tốc độ từ 20 dặm/giờ (mph) trở xuống",
        "Có, nhưng chỉ trong làn đường dành cho xe đạp"
      ],
      answerText: "Không, điều khiển xe đạp gắn máy (moped) đòi hỏi giấy phép Hạng M1 hoặc M2",
      explanation: "Việc điều khiển xe đạp gắn máy (moped) đòi hỏi giấy phép Hạng M1 hoặc M2. Tuy nhiên, xe trượt gắn máy (motorized scooter) có thể được điều khiển bằng bất kỳ giấy phép lái xe California hợp lệ nào (bao gồm Hạng C, M1 hoặc M2)."
    },
    8: {
      question: "Quý vị phải làm những bài thi viết nào khi xin giấy phép Hạng M2 nếu chưa có giấy phép Hạng C?",
      choices: [
        "Chỉ bài thi luật giao thông xe đạp",
        "Cả bài thi kiến thức lái xe cơ bản và bài thi kiến thức xe mô-tô/Hạng M2",
        "Không cần thi viết nếu quý vị trên 18 tuổi"
      ],
      answerText: "Cả bài thi kiến thức lái xe cơ bản và bài thi kiến thức xe mô-tô/Hạng M2",
      explanation: "Nếu quý vị chưa có hạng giấy phép lái xe California nào khác, quý vị phải vượt qua cả bài thi luật giao thông cơ bản (kiến thức lái xe) và bài thi kiến thức Hạng M1/M2."
    },
    9: {
      question: "Phát biểu nào sau đây đúng về việc điều khiển xe gắn máy (motor-driven cycle, 149 cc trở xuống)?",
      choices: [
        "Giấy phép Hạng M2 cho phép quý vị lái mọi dung tích động cơ",
        "Không cần giấy phép khi lái trong khu vực thành phố",
        "Cần giấy phép Hạng M1; không thể sử dụng giấy phép Hạng M2"
      ],
      answerText: "Cần giấy phép Hạng M1; không thể sử dụng giấy phép Hạng M2",
      explanation: "Theo luật California, xe gắn máy (motor-driven cycle, 149 cc trở xuống) được xếp vào loại xe mô-tô và yêu cầu giấy phép Hạng M1."
    },
    10: {
      question: "Nếu quý vị có giấy phép Hạng M2, quý vị có được phép hợp pháp điều khiển xe trượt gắn máy (motorized scooter) không?",
      choices: [
        "Có, quý vị được phép điều khiển hợp pháp",
        "Không, cần có giấy phép Hạng A",
        "Chỉ được phép đi trên vỉa hè"
      ],
      answerText: "Có, quý vị được phép điều khiển hợp pháp",
      explanation: "Bất kỳ ai có giấy phép lái xe hoặc giấy phép tập lái California hợp lệ (bao gồm Hạng M2, M1 hoặc Hạng C) đều có thể điều khiển xe trượt gắn máy một cách hợp pháp."
    },
    11: {
      question: "Theo luật California, tốc độ tối đa của xe đạp gắn máy (moped) trên mặt đường bằng phẳng là bao nhiêu?",
      choices: [
        "20 dặm/giờ (mph)",
        "30 dặm/giờ (mph)",
        "45 dặm/giờ (mph)"
      ],
      answerText: "30 dặm/giờ (mph)",
      explanation: "Luật California định nghĩa xe đạp gắn máy (moped) có tốc độ tối đa không quá 30 dặm/giờ (mph) trên mặt đường bằng phẳng."
    },
    12: {
      question: "Theo định nghĩa của DMV, công suất mã lực phanh tổng tối đa của xe đạp gắn máy (moped) là bao nhiêu?",
      choices: [
        "2 mã lực",
        "10 mã lực",
        "4 mã lực"
      ],
      answerText: "4 mã lực",
      explanation: "Xe đạp gắn máy (moped) phải có động cơ tạo ra công suất dưới 4 mã lực phanh tổng (gross brake horsepower - bhp)."
    },
    13: {
      question: "Đặc điểm nào sau đây mô tả đúng hệ thống truyền động hợp pháp của xe đạp gắn máy (moped)?",
      choices: [
        "Được trang bị hộp số tự động và/hoặc bàn đạp hoạt động được",
        "Phải có hộp số sàn côn tay 5 cấp",
        "Phải có 4 bánh xe"
      ],
      answerText: "Được trang bị hộp số tự động và/hoặc bàn đạp hoạt động được",
      explanation: "Xe đạp gắn máy (moped) là phương tiện 2 hoặc 3 bánh có bàn đạp hoạt động được hoặc hộp số tự động, công suất dưới 4 mã lực phanh tổng và tốc độ tối đa 30 dặm/giờ (mph)."
    },
    14: {
      question: "Xe đạp gắn máy (moped) có phải đăng ký với DMV và gắn biển số không?",
      choices: [
        "Không cần đăng ký hay gắn biển số",
        "Có, cần đóng lệ phí đăng ký một lần và gắn biển số đặc biệt dành cho xe đạp gắn máy",
        "Phải gia hạn đăng ký mỗi 6 tháng"
      ],
      answerText: "Có, cần đóng lệ phí đăng ký một lần và gắn biển số đặc biệt dành cho xe đạp gắn máy",
      explanation: "Xe đạp gắn máy (moped) phải đăng ký với DMV với một khoản lệ phí đóng một lần và phải gắn biển số nhận dạng xe đạp gắn máy đặc biệt ở phía sau."
    },
    15: {
      question: "Người lái xe đạp gắn máy (moped) có được phép lái trên đường cao tốc (freeway) không?",
      choices: [
        "Có, nếu chạy sát lề đường bên phải",
        "Có, trong lúc kẹt xe nặng",
        "Không, xe đạp gắn máy bị nghiêm cấm trên đường cao tốc"
      ],
      answerText: "Không, xe đạp gắn máy bị nghiêm cấm trên đường cao tốc",
      explanation: "Vì xe đạp gắn máy có tốc độ tối đa 30 dặm/giờ (mph), chúng bị cấm lưu thông trên đường cao tốc (freeway) và đường tốc hành nơi hạn chế phương tiện tốc độ thấp."
    },
    16: {
      question: "Xe đạp gắn máy (moped) có được phép chạy trong làn đường dành cho xe đạp không?",
      choices: [
        "Có, trừ khi bị cấm bởi quy định địa phương hoặc biển báo",
        "Không, trong mọi trường hợp",
        "Chỉ khi tắt động cơ và tự đạp"
      ],
      answerText: "Có, trừ khi bị cấm bởi quy định địa phương hoặc biển báo",
      explanation: "Luật California cho phép xe đạp gắn máy chạy trong làn đường dành cho xe đạp trừ khi bị cấm bởi sắc lệnh địa phương hoặc biển báo, và người lái phải điều khiển hết sức thận trọng."
    },
    17: {
      question: "Có cần bằng chứng bảo hiểm (trách nhiệm tài chính) khi điều khiển xe đạp gắn máy (moped) trên đường công cộng không?",
      choices: [
        "Không, vì đây là phương tiện tốc độ thấp",
        "Có, luật pháp yêu cầu bằng chứng bảo hiểm hoặc trách nhiệm tài chính",
        "Chỉ khi chở thêm hành khách"
      ],
      answerText: "Có, luật pháp yêu cầu bằng chứng bảo hiểm hoặc trách nhiệm tài chính",
      explanation: "Xe đạp gắn máy lưu thông trên đường công cộng phải mang theo bằng chứng trách nhiệm tài chính (bảo hiểm trách nhiệm dân sự) theo luật California, giống như các loại xe cơ giới khác."
    },
    18: {
      question: "Người lái xe đạp gắn máy (moped) 30 tuổi có bắt buộc phải đội mũ bảo hiểm đạt chuẩn U.S. DOT không?",
      choices: [
        "Không, vì họ đã trên 18 tuổi",
        "Chỉ khi chạy với tốc độ trên 20 dặm/giờ (mph)",
        "Có, luật yêu cầu tất cả người lái xe đạp gắn máy ở mọi lứa tuổi phải đội mũ bảo hiểm mọi lúc"
      ],
      answerText: "Có, luật yêu cầu tất cả người lái xe đạp gắn máy ở mọi lứa tuổi phải đội mũ bảo hiểm mọi lúc",
      explanation: "Luật đội mũ bảo hiểm đạt chuẩn U.S. DOT của California áp dụng cho tất cả người lái và hành khách đi xe đạp gắn máy bất kể độ tuổi."
    },
    19: {
      question: "Nếu một xe hai bánh chạy điện hoặc xăng tạo ra hơn 4 mã lực hoặc vượt quá 30 dặm/giờ (mph), xe đó được phân loại như thế nào?",
      choices: [
        "Là xe mô-tô hoặc xe gắn máy (motor-driven cycle), đòi hỏi giấy phép Hạng M1",
        "Vẫn là xe đạp gắn máy (moped) miễn là có bàn đạp",
        "Là xe đạp điện (e-bike) Hạng 3"
      ],
      answerText: "Là xe mô-tô hoặc xe gắn máy (motor-driven cycle), đòi hỏi giấy phép Hạng M1",
      explanation: "Bất kỳ phương tiện nào vượt quá giới hạn của xe đạp gắn máy (4 mã lực phanh tổng hoặc 30 dặm/giờ) đều được phân loại là xe gắn máy hoặc xe mô-tô và yêu cầu giấy phép Hạng M1."
    },
    20: {
      question: "Khi lái xe đạp gắn máy (moped) trên đường một làn với tốc độ chậm hơn dòng xe thông thường, quý vị nên làm gì?",
      choices: [
        "Lái ở giữa đường để chặn các xe khác vượt qua",
        "Lái sát lề đường bên phải hoặc mép đường nhất có thể trong phạm vi an toàn, hoặc sử dụng làn xe đạp nơi được phép",
        "Chuyển sang chạy trên vỉa hè"
      ],
      answerText: "Lái sát lề đường bên phải hoặc mép đường nhất có thể trong phạm vi an toàn, hoặc sử dụng làn xe đạp nơi được phép",
      explanation: "Các phương tiện di chuyển chậm hơn nên đi sát về bên phải nhất có thể trong phạm vi an toàn để xe nhanh hơn có thể vượt qua, và việc lái xe trên vỉa hè bị cấm."
    },
    21: {
      question: "Tại California, công suất động cơ tối đa của xe đạp điện (e-bike) Hạng 1, 2 và 3 là bao nhiêu?",
      choices: [
        "500 watt",
        "1.000 watt",
        "750 watt"
      ],
      answerText: "750 watt",
      explanation: "Theo luật California, tất cả các hạng xe đạp điện (e-bike) phải có bàn đạp hoạt động đầy đủ và động cơ điện có công suất từ 750 watt trở xuống."
    },
    22: {
      question: "Xe đạp điện (e-bike) Hạng 1 hoạt động như thế nào?",
      choices: [
        "Động cơ chỉ hỗ trợ khi người lái đang đạp (trợ lực bàn đạp) và ngừng hỗ trợ ở mức 20 dặm/giờ (mph)",
        "Xe có tay ga giúp đẩy xe chạy mà không cần đạp lên tới 28 dặm/giờ (mph)",
        "Xe không có bàn đạp và đạt tốc độ tối đa 30 dặm/giờ (mph)"
      ],
      answerText: "Động cơ chỉ hỗ trợ khi người lái đang đạp (trợ lực bàn đạp) và ngừng hỗ trợ ở mức 20 dặm/giờ (mph)",
      explanation: "Xe đạp điện Hạng 1 chỉ có chế độ trợ lực bàn đạp (pedal-assist), trong đó động cơ ngừng cung cấp trợ lực khi xe đạt tốc độ 20 dặm/giờ (mph)."
    },
    23: {
      question: "Xe đạp điện (e-bike) Hạng 2 khác với xe đạp điện Hạng 1 ở điểm nào?",
      choices: [
        "Xe đạp điện Hạng 2 có thể đạt tốc độ trợ lực lên tới 28 dặm/giờ (mph)",
        "Xe đạp điện Hạng 2 có tay ga giúp đẩy xe chạy mà không cần đạp, với trợ lực động cơ ngắt ở mức 20 dặm/giờ (mph)",
        "Xe đạp điện Hạng 2 đòi hỏi giấy phép Hạng M1"
      ],
      answerText: "Xe đạp điện Hạng 2 có tay ga giúp đẩy xe chạy mà không cần đạp, với trợ lực động cơ ngắt ở mức 20 dặm/giờ (mph)",
      explanation: "Xe đạp điện Hạng 2 có hỗ trợ tay ga và có thể dùng riêng tay ga để đẩy xe chạy mà không cần đạp, với động cơ ngừng trợ lực ở mức 20 dặm/giờ (mph)."
    },
    24: {
      question: "Tốc độ trợ lực tối đa của xe đạp điện (e-bike) Hạng 3 là bao nhiêu và luật yêu cầu trang bị thêm thiết bị gì?",
      choices: [
        "Tối đa 20 dặm/giờ (mph) và gương chiếu hậu",
        "Tối đa 35 dặm/giờ (mph) và biển số xe",
        "Tối đa 28 dặm/giờ (mph) (trợ lực bàn đạp) và đồng hồ đo tốc độ"
      ],
      answerText: "Tối đa 28 dặm/giờ (mph) (trợ lực bàn đạp) và đồng hồ đo tốc độ",
      explanation: "Xe đạp điện Hạng 3 chỉ có trợ lực bàn đạp, ngừng hỗ trợ động cơ ở mức 28 dặm/giờ (mph) và luật pháp yêu cầu phải trang bị đồng hồ đo tốc độ (speedometer)."
    },
    25: {
      question: "Độ tuổi tối thiểu để điều khiển xe đạp điện (e-bike) Hạng 3 là bao nhiêu?",
      choices: [
        "16 tuổi",
        "14 tuổi",
        "Không có yêu cầu độ tuổi tối thiểu"
      ],
      answerText: "16 tuổi",
      explanation: "Luật California yêu cầu người điều khiển xe đạp điện Hạng 3 phải đủ ít nhất 16 tuổi."
    },
    26: {
      question: "Luật pháp yêu cầu ai phải đội mũ bảo hiểm khi đi xe đạp điện (e-bike) Hạng 3?",
      choices: [
        "Chỉ người lái dưới 18 tuổi",
        "Tất cả người lái ở mọi lứa tuổi",
        "Không cần đội mũ bảo hiểm khi chạy trong làn xe đạp"
      ],
      answerText: "Tất cả người lái ở mọi lứa tuổi",
      explanation: "Mọi người điều khiển và hành khách đi xe đạp điện Hạng 3, bất kể độ tuổi, đều phải đội mũ bảo hiểm xe đạp vừa vặn và cài quai đúng cách."
    },
    27: {
      question: "Đối với xe đạp điện (e-bike) Hạng 1 và Hạng 2, ai bắt buộc phải đội mũ bảo hiểm theo luật?",
      choices: [
        "Không ai bắt buộc, kể cả người lái dưới 18 tuổi",
        "Chỉ người lớn từ 21 tuổi trở lên",
        "Tất cả người lái và hành khách dưới 18 tuổi"
      ],
      answerText: "Tất cả người lái và hành khách dưới 18 tuổi",
      explanation: "Đối với xe đạp điện Hạng 1 và Hạng 2 (cũng như xe đạp thường), tất cả người điều khiển và hành khách dưới 18 tuổi phải đội mũ bảo hiểm xe đạp được phê duyệt."
    },
    28: {
      question: "Xe đạp điện (e-bike) Hạng 1, 2 hoặc 3 có cần giấy phép lái xe hoặc đăng ký DMV tại California không?",
      choices: [
        "Không cần giấy phép lái xe hay đăng ký (nếu xe đạp điện đáp ứng định nghĩa ≤ 750W)",
        "Cần giấy phép Hạng M2 và biển số cho tất cả các loại xe đạp điện",
        "Chỉ yêu cầu đăng ký đối với xe đạp điện Hạng 1"
      ],
      answerText: "Không cần giấy phép lái xe hay đăng ký (nếu xe đạp điện đáp ứng định nghĩa ≤ 750W)",
      explanation: "Xe đạp điện Hạng 1, 2 và 3 đáp ứng định nghĩa pháp lý (750W trở xuống và có bàn đạp hoạt động được) không yêu cầu giấy phép lái xe, đăng ký DMV hay bảo hiểm xe cơ giới."
    },
    29: {
      question: "Phát biểu nào sau đây đúng về nhãn phân loại trên xe đạp điện (e-bike)?",
      choices: [
        "Không cần dán nhãn trên khung xe",
        "Nhà sản xuất phải gắn nhãn cố định ghi rõ số hạng (1, 2 hoặc 3), tốc độ trợ lực tối đa và công suất động cơ",
        "Phải gắn biển số DMV màu vàng"
      ],
      answerText: "Nhà sản xuất phải gắn nhãn cố định ghi rõ số hạng (1, 2 hoặc 3), tốc độ trợ lực tối đa và công suất động cơ",
      explanation: "Luật California yêu cầu nhà sản xuất xe đạp điện phải gắn một nhãn cố định ghi rõ hạng xe đạp điện, tốc độ trợ lực tối đa và công suất động cơ."
    },
    30: {
      question: "Xe đạp điện (e-bike) Hạng 3 có được phép chạy trên đường xe đạp tách biệt ngoài lòng đường hoặc đường mòn (Class I Bike Path / Trail) không?",
      choices: [
        "Có, mọi lúc không hạn chế",
        "Có, nhưng chỉ vào ban đêm",
        "Không, trừ khi được cơ quan địa phương hoặc cơ quan quản lý cho phép cụ thể"
      ],
      answerText: "Không, trừ khi được cơ quan địa phương hoặc cơ quan quản lý cho phép cụ thể",
      explanation: "Xe đạp điện Hạng 3 bị cấm trên đường xe đạp Hạng I, đường mòn đi bộ đường dài hoặc đường mòn cưỡi ngựa trừ khi đường đó nằm sát lòng đường hoặc được sắc lệnh địa phương cho phép rõ ràng."
    },
    31: {
      question: "Tốc độ tối đa hợp pháp khi điều khiển xe trượt gắn máy (motorized scooter) trên đường công cộng tại California là bao nhiêu?",
      choices: [
        "15 dặm/giờ (mph)",
        "25 dặm/giờ (mph)",
        "30 dặm/giờ (mph)"
      ],
      answerText: "15 dặm/giờ (mph)",
      explanation: "Luật California giới hạn tốc độ tối đa của xe trượt gắn máy ở mức 15 dặm/giờ (mph), bất kể giới hạn tốc độ niêm yết trên đường có cao hơn."
    },
    32: {
      question: "Quý vị có thể lái xe trượt gắn máy (motorized scooter) trên vỉa hè không?",
      choices: [
        "Có, nếu quý vị chạy chậm hơn người đi bộ",
        "Không, trừ khi cần thiết để đi vào hoặc rời khỏi khu vực liền kề như lối ra vào nhà (driveway)",
        "Có, chỉ dành cho người lái dưới 16 tuổi"
      ],
      answerText: "Không, trừ khi cần thiết để đi vào hoặc rời khỏi khu vực liền kề như lối ra vào nhà (driveway)",
      explanation: "Việc điều khiển xe trượt gắn máy trên vỉa hè bị cấm, ngoại trừ khi băng qua vỉa hè để đi vào hoặc ra khỏi lối xe vào nhà hay bất động sản liền kề."
    },
    33: {
      question: "Theo luật California, người lái xe trượt gắn máy (motorized scooter) 25 tuổi có bắt buộc phải đội mũ bảo hiểm không?",
      choices: [
        "Có, bắt buộc đội mũ bảo hiểm U.S. DOT mọi lúc",
        "Chỉ khi lái xe vào ban đêm",
        "Luật chỉ bắt buộc đội mũ bảo hiểm đối với người lái dưới 18 tuổi (mặc dù rất khuyến khích đối với người lớn)"
      ],
      answerText: "Luật chỉ bắt buộc đội mũ bảo hiểm đối với người lái dưới 18 tuổi (mặc dù rất khuyến khích đối với người lớn)",
      explanation: "Luật California hiện hành yêu cầu người lái xe trượt gắn máy dưới 18 tuổi phải đội mũ bảo hiểm xe đạp được phê duyệt. Người từ 18 tuổi trở lên không bắt buộc theo luật, nhưng rất được khuyến khích."
    },
    34: {
      question: "Xe trượt gắn máy (motorized scooter) có được phép chạy trên đường có giới hạn tốc độ trên 25 dặm/giờ (mph) không?",
      choices: [
        "Không, trừ khi đường có làn xe đạp Hạng II hoặc cơ quan địa phương cho phép chạy trên đường có giới hạn tới 35 dặm/giờ (mph)",
        "Có, trên mọi con đường kể cả đường cao tốc",
        "Có, nếu bật đèn báo nguy hiểm liên tục"
      ],
      answerText: "Không, trừ khi đường có làn xe đạp Hạng II hoặc cơ quan địa phương cho phép chạy trên đường có giới hạn tới 35 dặm/giờ (mph)",
      explanation: "Nói chung, xe trượt gắn máy không được phép chạy trên đường có giới hạn tốc độ trên 25 dặm/giờ (mph) trừ khi chạy trong làn xe đạp Hạng II hoặc được quy định địa phương cho phép trên đường có giới hạn tới 35 dặm/giờ (mph)."
    },
    35: {
      question: "Theo luật California, dung tích xi-lanh động cơ của xe gắn máy (motor-driven cycle) là bao nhiêu?",
      choices: [
        "50 cc trở xuống",
        "149 cc trở xuống",
        "250 cc trở lên"
      ],
      answerText: "149 cc trở xuống",
      explanation: "Xe gắn máy (motor-driven cycle) được định nghĩa là bất kỳ xe mô-tô nào có động cơ dung tích từ 149 phân khối (cc) trở xuống."
    },
    36: {
      question: "Khi nào xe gắn máy (motor-driven cycle, 149 cc trở xuống) bị cấm lưu thông trên đường cao tốc (freeway)?",
      choices: [
        "Tất cả các xe gắn máy đều được phép đi trên đường cao tốc",
        "Chỉ vào các ngày cuối tuần",
        "Bất cứ khi nào có biển báo cấm hoặc khi xe không đáp ứng ngưỡng tốc độ/công suất theo luật (chẳng hạn ≤ 149 cc / dưới 5 mã lực phanh)"
      ],
      answerText: "Bất cứ khi nào có biển báo cấm hoặc khi xe không đáp ứng ngưỡng tốc độ/công suất theo luật (chẳng hạn ≤ 149 cc / dưới 5 mã lực phanh)",
      explanation: "Xe gắn máy có động cơ từ 149 cc trở xuống (hoặc dưới mức công suất tối thiểu) bị cấm đi trên đường cao tốc và đường tốc hành nơi có biển báo cấm."
    },
    37: {
      question: "Việc chở hành khách trên xe trượt gắn máy (motorized scooter) có hợp pháp không?",
      choices: [
        "Không, việc chở bất kỳ hành khách nào trên xe trượt gắn máy đều bị nghiêm cấm",
        "Có, nếu hành khách đội mũ bảo hiểm",
        "Có, nếu tổng trọng lượng dưới 300 pound"
      ],
      answerText: "Không, việc chở bất kỳ hành khách nào trên xe trượt gắn máy đều bị nghiêm cấm",
      explanation: "Luật California nghiêm cấm việc điều khiển xe trượt gắn máy khi có chở bất kỳ hành khách nào."
    },
    38: {
      question: "Điều gì xảy ra nếu quý vị độ chế xe trượt gắn máy hoặc xe đạp điện vượt quá giới hạn tốc độ hoặc công suất hợp pháp?",
      choices: [
        "Không có ảnh hưởng pháp lý nào miễn là quý vị lái chậm",
        "Phương tiện có thể bị phân loại lại thành xe đạp gắn máy (moped) hoặc xe mô-tô, đòi hỏi giấy phép lái xe, đăng ký, bảo hiểm và mũ bảo hiểm U.S. DOT",
        "Nó giúp cải thiện hiệu suất năng lượng mà không vi phạm luật nào"
      ],
      answerText: "Phương tiện có thể bị phân loại lại thành xe đạp gắn máy (moped) hoặc xe mô-tô, đòi hỏi giấy phép lái xe, đăng ký, bảo hiểm và mũ bảo hiểm U.S. DOT",
      explanation: "Việc mở khóa tốc độ cao hơn hoặc tăng công suất động cơ vượt quá 750W làm mất tư cách xe đạp điện và có thể dẫn đến vé phạt vì điều khiển xe cơ giới không bằng lái, không đăng ký và không bảo hiểm."
    },
    39: {
      question: "Quý vị phải rẽ trái trên đường nhiều làn như thế nào khi đang đi xe trượt gắn máy (motorized scooter)?",
      choices: [
        "Cắt ngang trực tiếp qua tất cả các làn xe từ lề bên phải",
        "Bật xi-nhan và tăng tốc vào làn ngoài cùng bên trái",
        "Xuống xe và dắt xe đi bộ qua vạch qua đường như người đi bộ"
      ],
      answerText: "Xuống xe và dắt xe đi bộ qua vạch qua đường như người đi bộ",
      explanation: "Luật California yêu cầu người đi xe trượt gắn máy phải dừng lại, xuống xe và dắt xe qua đường trong lối đi bộ qua đường (crosswalk) khi rẽ trái trên đường nhiều làn."
    },
    40: {
      question: "Hành vi nào sau đây là bất hợp pháp khi điều khiển xe trượt gắn máy (motorized scooter)?",
      choices: [
        "Mang vác vật cản trở việc giữ ít nhất một tay trên tay lái, hoặc bám kéo vào phương tiện khác",
        "Chạy trong làn đường dành cho xe đạp",
        "Sử dụng đèn pha vào ban đêm"
      ],
      answerText: "Mang vác vật cản trở việc giữ ít nhất một tay trên tay lái, hoặc bám kéo vào phương tiện khác",
      explanation: "Người lái phải luôn giữ ít nhất một tay trên tay lái (không mang vác đồ đạc làm cản trở việc điều khiển) và bị cấm bám hoặc gắn mình hay xe vào một phương tiện đang di chuyển khác."
    },
    41: {
      question: "Theo luật California, mũ bảo hiểm dành cho người đi xe đạp gắn máy (moped) và xe gắn máy phải đáp ứng tiêu chuẩn an toàn nào?",
      choices: [
        "Tiêu chuẩn của Bộ Giao thông Vận tải Hoa Kỳ (U.S. DOT)",
        "Tiêu chuẩn mũ bảo hộ công trường (OSHA)",
        "Tiêu chuẩn mũ bảo hiểm xe đạp giải trí thông thường"
      ],
      answerText: "Tiêu chuẩn của Bộ Giao thông Vận tải Hoa Kỳ (U.S. DOT)",
      explanation: "Luật California yêu cầu người đi xe đạp gắn máy và xe mô-tô phải đội mũ bảo hiểm tuân thủ tiêu chuẩn an toàn U.S. DOT (FMVSS 218)."
    },
    42: {
      question: "Loại mũ bảo hiểm nào mang lại sự bảo vệ tốt nhất cho đầu, mặt và cằm?",
      choices: [
        "Mũ bảo hiểm nửa đầu (half-shell)",
        "Mũ bảo hiểm trùm kín đầu (full-face)",
        "Mũ bảo hiểm 3/4 (hở mặt) không có kính chắn gió"
      ],
      answerText: "Mũ bảo hiểm trùm kín đầu (full-face)",
      explanation: "Mũ bảo hiểm trùm kín đầu (full-face) bảo vệ hộp sọ, khuôn mặt và cằm—những vùng thường xuyên bị va đập nhất trong một vụ tai nạn."
    },
    43: {
      question: "Quai cài cằm của mũ bảo hiểm phải được cài như thế nào khi đang lái xe?",
      choices: [
        "Để lỏng để quý vị có thể thở dễ dàng",
        "Không cần cài cho những chuyến đi ngắn",
        "Luôn cài chắc chắn và vừa khít để mũ không bị văng ra khi va chạm"
      ],
      answerText: "Luôn cài chắc chắn và vừa khít để mũ không bị văng ra khi va chạm",
      explanation: "Mũ bảo hiểm không cài quai hoặc cài lỏng có thể bị văng ra trong lúc va chạm và không thể bảo vệ đầu quý vị."
    },
    44: {
      question: "Khi nào quý vị nên thay mũ bảo hiểm ngay cả khi bên ngoài trông vẫn còn nguyên vẹn?",
      choices: [
        "Sau khi mũ bị rơi mạnh hoặc từng xảy ra va chạm",
        "Khi lớp sơn hơi bị phai màu",
        "Mỗi 3 tháng sử dụng"
      ],
      answerText: "Sau khi mũ bị rơi mạnh hoặc từng xảy ra va chạm",
      explanation: "Lớp xốp hấp thụ xung lực bên trong mũ bảo hiểm chỉ được thiết kế cho một lần va chạm duy nhất. Ngay cả khi vỏ ngoài trông vẫn ổn, khả năng bảo vệ bên trong có thể đã bị suy giảm."
    },
    45: {
      question: "Hạn chế khi sử dụng kính chắn mặt hoặc kính bảo hộ có màu tối (tinted) là gì?",
      choices: [
        "Không sử dụng vào những ngày nắng",
        "Không sử dụng vào ban đêm hoặc trong điều kiện thiếu sáng vì chúng làm giảm tầm nhìn",
        "Không sử dụng với mũ bảo hiểm trùm kín đầu"
      ],
      answerText: "Không sử dụng vào ban đêm hoặc trong điều kiện thiếu sáng vì chúng làm giảm tầm nhìn",
      explanation: "Kính chắn mặt và kính bảo hộ có màu tối làm giảm đáng kể lượng ánh sáng vào mắt quý vị. Luôn sử dụng kính trong suốt vào ban đêm."
    },
    46: {
      question: "Loại giày dép nào là tốt nhất khi lái xe đạp gắn máy (moped) hoặc xe gắn máy?",
      choices: [
        "Dép xăng-đan hoặc dép xỏ ngón để linh hoạt",
        "Giày thể thao cổ thấp đế mỏng",
        "Giày bốt hoặc giày kín mũi chắc chắn, cao qua mắt cá chân và có đế chống trượt"
      ],
      answerText: "Giày bốt hoặc giày kín mũi chắc chắn, cao qua mắt cá chân và có đế chống trượt",
      explanation: "Giày chắc chắn cao qua mắt cá chân giúp bảo vệ bàn chân và cổ chân khỏi va đập, sức nóng từ ống xả và tránh trượt chân khi chống chân xuống đường."
    },
    47: {
      question: "Quý vị nên đeo loại găng tay nào khi điều khiển xe hai bánh?",
      choices: [
        "Găng tay kín ngón làm bằng da hoặc vật liệu chống mài mòn",
        "Găng tay cotton mỏng hở ngón",
        "Không đeo găng tay vì chúng làm giảm độ bám tay lái"
      ],
      answerText: "Găng tay kín ngón làm bằng da hoặc vật liệu chống mài mòn",
      explanation: "Găng tay kín ngón bằng da hoặc găng tay lái xe bền chắc giúp cải thiện độ bám, bảo vệ tay khỏi thời tiết và chống trầy xước khi ngã."
    },
    48: {
      question: "Tại sao nên mặc áo khoác và quần dài ngay cả trong thời tiết ấm áp?",
      choices: [
        "Để trông gọn gàng và lịch sự hơn",
        "Để bảo vệ da khỏi trầy xước do mặt đường (road rash), cháy nắng và mất nước do gió",
        "Để tăng trọng lượng cơ thể giúp giữ thăng bằng tốt hơn"
      ],
      answerText: "Để bảo vệ da khỏi trầy xước do mặt đường (road rash), cháy nắng và mất nước do gió",
      explanation: "Quần áo bảo hộ thoáng khí giúp bảo vệ da khỏi các vết trầy xước nghiêm trọng khi ngã và ngăn ngừa cháy nắng cũng như mất nước do gió nóng."
    },
    49: {
      question: "Có được đội mũ bảo hiểm \"kiểu thời trang/đồ chơi\" (novelty helmet) không có nhãn chứng nhận U.S. DOT khi lái xe đạp gắn máy trên đường California không?",
      choices: [
        "Có, nếu quai cằm chắc chắn",
        "Có, ở tốc độ từ 15 dặm/giờ (mph) trở xuống",
        "Không, điều đó vi phạm luật mũ bảo hiểm của California và có thể bị phạt"
      ],
      answerText: "Không, điều đó vi phạm luật mũ bảo hiểm của California và có thể bị phạt",
      explanation: "Mũ bảo hiểm kiểu thời trang không có lớp lót hấp thụ xung lực theo tiêu chuẩn U.S. DOT FMVSS 218 và là bất hợp pháp khi đội để lái xe đạp gắn máy hoặc xe mô-tô tại California."
    },
    50: {
      question: "Mũ bảo hiểm dành cho người đi xe đạp điện (e-bike) dưới 18 tuổi phải đáp ứng tiêu chuẩn an toàn nào?",
      choices: [
        "Mũ bảo hiểm xe đạp được chứng nhận bởi CPSC, Snell hoặc ASTM",
        "Chỉ mũ bảo hiểm đua xe ô tô Công thức 1",
        "Bất kỳ mũ vải thông thường nào cũng đủ"
      ],
      answerText: "Mũ bảo hiểm xe đạp được chứng nhận bởi CPSC, Snell hoặc ASTM",
      explanation: "Luật California yêu cầu người đi xe đạp, xe đạp điện và xe trượt gắn máy thuộc diện bắt buộc đội mũ bảo hiểm phải đội mũ đạt tiêu chuẩn CPSC, Snell hoặc ASTM."
    },
    51: {
      question: "Mỗi làn đường giao thông được chia thành bao nhiêu vị trí làn đường chính dành cho người điều khiển xe hai bánh?",
      choices: [
        "2 vị trí (trái và phải)",
        "3 vị trí (trái, giữa và phải)",
        "4 vị trí"
      ],
      answerText: "3 vị trí (trái, giữa và phải)",
      explanation: "Sổ tay Hướng dẫn Lái xe Mô-tô California chia mỗi làn đường thành ba phần: Vị trí 1 (trái), Vị trí 2 (giữa) và Vị trí 3 (phải)."
    },
    52: {
      question: "Nói chung, vị trí làn đường nào mang lại cho người lái tầm nhìn phía trước tốt nhất và giúp tài xế đi trước dễ nhìn thấy quý vị nhất?",
      choices: [
        "Vị trí 2 (giữa làn đường)",
        "Vị trí 3 (bên phải gần lề đường)",
        "Vị trí 1 (bên trái làn đường, theo vết bánh xe bên trái của ô tô)"
      ],
      answerText: "Vị trí 1 (bên trái làn đường, theo vết bánh xe bên trái của ô tô)",
      explanation: "Vị trí 1 (vết bánh xe bên trái) thường mang lại tầm nhìn tốt nhất đối với dòng xe đi ngược chiều và giúp quý vị dễ được nhìn thấy qua gương chiếu hậu bên trái và gương trong xe của tài xế phía trước."
    },
    53: {
      question: "Tại sao người lái thường nên tránh Vị trí 2 (giữa làn đường), đặc biệt là khi trời mới bắt đầu mưa hoặc gần giao lộ?",
      choices: [
        "Nơi này tích tụ nhiều dầu nhớt và mỡ rò rỉ từ ô tô nhất",
        "Xe hai bánh bị cấm chạy ở vị trí này theo luật",
        "Nơi này có gió tạt ngang mạnh nhất"
      ],
      answerText: "Nơi này tích tụ nhiều dầu nhớt và mỡ rò rỉ từ ô tô nhất",
      explanation: "Dầu nhớt và mỡ từ các phương tiện nhỏ giọt xuống giữa làn đường, khiến mặt đường cực kỳ trơn trượt, đặc biệt khi trộn lẫn với nước mưa."
    },
    54: {
      question: "Mục đích của việc chọn vị trí xe để \"chặn làn\" hoặc khẳng định quyền sử dụng làn đường của quý vị là gì?",
      choices: [
        "Để chạy nhanh hơn giới hạn tốc độ quy định",
        "Để ngăn các tài xế khác cố chen vào và đi chung làn đường với quý vị",
        "Để tiết kiệm nhiên liệu"
      ],
      answerText: "Để ngăn các tài xế khác cố chen vào và đi chung làn đường với quý vị",
      explanation: "Chọn vị trí làn đường ngăn chặn việc đi chung làn sẽ giúp các tài xế ô tô không hiểu nhầm rằng còn đủ chỗ để lấn vào làn đường của quý vị."
    },
    55: {
      question: "Quần áo và mũ bảo hiểm có màu sắc nào giúp các tài xế khác dễ nhìn thấy quý vị nhất vào ban ngày?",
      choices: [
        "Toàn màu đen hoặc xám đậm",
        "Màu xanh dương đậm hoặc nâu",
        "Các màu sáng, dễ nhận diện như vàng huỳnh quang, cam hoặc trắng"
      ],
      answerText: "Các màu sáng, dễ nhận diện như vàng huỳnh quang, cam hoặc trắng",
      explanation: "Trang phục lái xe có màu sáng hoặc huỳnh quang giúp tăng khoảng cách mà các tài xế có thể nhận ra quý vị, từ đó giảm nguy cơ va chạm do không nhường đường."
    },
    56: {
      question: "Điểm mù của ô tô nằm ở đâu và người đi xe hai bánh nên xử lý như thế nào?",
      choices: [
        "Ở hai bên hông và hơi chếch về phía sau ô tô; không nên di chuyển lâu trong khu vực này",
        "Ngay phía trước chính giữa đầu xe ô tô",
        "Ô tô hiện đại không có điểm mù"
      ],
      answerText: "Ở hai bên hông và hơi chếch về phía sau ô tô; không nên di chuyển lâu trong khu vực này",
      explanation: "Điểm mù của ô tô nằm ở hai bên phía sau nơi gương chiếu hậu không thể nhìn thấy. Hãy nhanh chóng vượt qua hoặc giảm tốc độ lùi lại để thoát khỏi điểm mù của xe khác."
    },
    57: {
      question: "Lợi ích của việc bật đèn pha xe đạp gắn máy (moped) vào ban ngày là gì?",
      choices: [
        "Nó làm cạn bình ắc-quy nhanh chóng và không cần thiết",
        "Nó giúp các tài xế đi ngược chiều và xe phía trước dễ dàng nhận thấy quý vị hơn nhiều",
        "Nó giúp chiếu sáng mặt đường vào buổi trưa"
      ],
      answerText: "Nó giúp các tài xế đi ngược chiều và xe phía trước dễ dàng nhận thấy quý vị hơn nhiều",
      explanation: "Vì xe hai bánh có kích thước hẹp, việc bật đèn pha vào ban ngày là một trong những cách tốt nhất giúp người khác nhìn thấy quý vị."
    },
    58: {
      question: "Khi lái xe đi ngang qua một hàng ô tô đậu song song bên lề đường, quý vị nên chọn vị trí làn đường nào?",
      choices: [
        "Vị trí 3, càng sát các xe đang đậu càng tốt",
        "Bất kỳ vị trí nào quý vị thích",
        "Vị trí 1 (bên trái làn đường) để tránh xa các cửa xe ô tô mở ra bất ngờ"
      ],
      answerText: "Vị trí 1 (bên trái làn đường) để tránh xa các cửa xe ô tô mở ra bất ngờ",
      explanation: "Chạy ở phía bên trái làn đường tạo ra khoảng đệm an toàn tránh cửa xe ô tô bất ngờ mở ra hoặc xe đang đậu đột ngột lăn bánh ra đường."
    },
    59: {
      question: "Khi tiến gần một xe tải lớn đang đi ngược chiều trên đường hai làn, vị trí làn đường nào là an toàn nhất?",
      choices: [
        "Vị trí 3 (phần bên phải làn đường của quý vị) để tránh luồng gió tạt và tăng khoảng cách an toàn",
        "Vị trí 1, sát ngay vạch tim đường",
        "Tấp vào lề đường và dừng lại mỗi lần gặp xe tải"
      ],
      answerText: "Vị trí 3 (phần bên phải làn đường của quý vị) để tránh luồng gió tạt và tăng khoảng cách an toàn",
      explanation: "Di chuyển sang phần bên phải làn đường khi đi ngang xe tải lớn ngược chiều giúp giảm tác động của luồng gió xoáy và tạo thêm không gian an toàn."
    },
    60: {
      question: "Quy tắc cơ bản quan trọng nhất về việc chọn vị trí trong làn đường là gì?",
      choices: [
        "Giữ nguyên một vị trí làn đường duy nhất trong suốt chuyến đi",
        "Không có một vị trí làn đường nào luôn tốt nhất; hãy điều chỉnh vị trí dựa trên giao thông, điều kiện mặt đường và tầm nhìn",
        "Luôn chạy trực tiếp trên các vạch kẻ làn đường"
      ],
      answerText: "Không có một vị trí làn đường nào luôn tốt nhất; hãy điều chỉnh vị trí dựa trên giao thông, điều kiện mặt đường và tầm nhìn",
      explanation: "Người lái nên liên tục điều chỉnh vị trí trong làn đường để tối đa hóa khoảng đệm an toàn, tránh điểm mù và sớm phát hiện các mối nguy hiểm."
    },
    61: {
      question: "Loại đường xe đạp nào nằm trên lòng đường ngay cạnh làn xe cơ giới và được ngăn cách bằng vạch trắng liền nét (Làn Xe đạp Hạng II - Class II Bike Lane)?",
      choices: [
        "Làn đường dành cho xe đạp trên lòng đường (on-street bicycle lane)",
        "Đường mòn xe đạp trong công viên tách biệt lòng đường (Class I Bike Path)",
        "Vỉa hè"
      ],
      answerText: "Làn đường dành cho xe đạp trên lòng đường (on-street bicycle lane)",
      explanation: "Làn xe đạp Hạng II là làn đường có kẻ vạch nằm trên lòng đường, dành riêng cho xe đạp, xe đạp điện, xe trượt gắn máy và xe đạp gắn máy (nơi không bị cấm)."
    },
    62: {
      question: "Khi điều khiển xe đạp điện hoặc xe đạp gắn máy trong làn đường dành cho xe đạp trên lòng đường, quý vị phải đi theo hướng nào?",
      choices: [
        "Đi ngược chiều giao thông để có thể nhìn thấy ô tô đang tới",
        "Luôn đi cùng chiều với dòng xe cơ giới liền kề",
        "Đi theo bất kỳ hướng nào thuận tiện hơn"
      ],
      answerText: "Luôn đi cùng chiều với dòng xe cơ giới liền kề",
      explanation: "Luật California yêu cầu người sử dụng làn xe đạp phải đi cùng chiều với dòng xe lưu thông trên đường. Đi ngược chiều là bất hợp pháp và nguy hiểm."
    },
    63: {
      question: "Khi lái xe đạp gắn máy đến gần giao lộ nơi có ô tô đang chuẩn bị rẽ phải, quý vị cần đề phòng điều gì?",
      choices: [
        "Tăng tốc và vượt qua xe đang rẽ ở phía bên phải",
        "Bấm còi để buộc ô tô phải dừng lại",
        "Đề phòng tình huống ô tô \"cắt ngang rẽ phải\" (right hook) qua làn xe đạp và nhường đường cho các xe đã nhập vào làn rẽ phải"
      ],
      answerText: "Đề phòng tình huống ô tô \"cắt ngang rẽ phải\" (right hook) qua làn xe đạp và nhường đường cho các xe đã nhập vào làn rẽ phải",
      explanation: "Tài xế ô tô muốn rẽ phải phải nhập vào làn xe đạp (tại đoạn vạch đứt nét) trước khi rẽ. Không bao giờ cố vượt một chiếc ô tô đang rẽ phải ở phía bên phải của nó."
    },
    64: {
      question: "Xe mô-tô tiêu chuẩn và xe gắn máy không thuộc diện miễn trừ có được chạy trong làn xe đạp để tránh kẹt xe không?",
      choices: [
        "Không, xe mô-tô bị cấm chạy trong làn xe đạp ngoại trừ khi băng qua để rẽ hoặc đậu xe",
        "Có, nếu chạy với tốc độ từ 20 dặm/giờ (mph) trở xuống",
        "Có, nhưng chỉ trong giờ cao điểm"
      ],
      answerText: "Không, xe mô-tô bị cấm chạy trong làn xe đạp ngoại trừ khi băng qua để rẽ hoặc đậu xe",
      explanation: "Xe mô-tô tiêu chuẩn không được lưu thông hoặc vượt trong làn xe đạp; chỉ xe đạp, xe đạp điện, xe trượt gắn máy và xe đạp gắn máy đủ điều kiện mới được sử dụng."
    },
    65: {
      question: "Tại sao vạch trắng liền nét của làn đường dành cho xe đạp lại chuyển thành vạch đứt nét trước giao lộ?",
      choices: [
        "Để đánh dấu khu vực chờ cho xe đạp tại đèn đỏ",
        "Để cho phép xe cơ giới nhập sang phải một cách an toàn trước khi rẽ phải",
        "Để cảnh báo mặt đường phía trước chưa được trải nhựa"
      ],
      answerText: "Để cho phép xe cơ giới nhập sang phải một cách an toàn trước khi rẽ phải",
      explanation: "Vạch đứt nét trong phạm vi 200 feet trước giao lộ chỉ ra nơi các tài xế rẽ phải nên nhập vào làn xe đạp để tránh cắt đầu người đi xe đạp."
    },
    66: {
      question: "Quý vị có được phép lái xe đạp gắn máy (moped) trên vỉa hè không?",
      choices: [
        "Có, nếu không có người đi bộ gần đó",
        "Có, khi trời mưa to",
        "Không, việc lái xe đạp gắn máy trên vỉa hè bị cấm"
      ],
      answerText: "Không, việc lái xe đạp gắn máy trên vỉa hè bị cấm",
      explanation: "Vỉa hè dành riêng cho người đi bộ. Lái xe đạp gắn máy hoặc xe cơ giới trên vỉa hè là bất hợp pháp, trừ khi băng qua lối xe vào nhà (driveway)."
    },
    67: {
      question: "Khi đang chạy xe đạp điện hoặc xe đạp gắn máy trong làn xe đạp và gặp chướng ngại vật như xe tải giao hàng đang đậu, quý vị nên làm gì?",
      choices: [
        "Kiểm tra gương chiếu hậu, ngoái đầu nhìn qua vai để kiểm tra điểm mù, bật xi-nhan và nhập vào làn xe cơ giới một cách an toàn",
        "Đánh lái ngay lập tức sang làn ô tô mà không cần ra tín hiệu",
        "Leo lên vỉa hè để đi tiếp"
      ],
      answerText: "Kiểm tra gương chiếu hậu, ngoái đầu nhìn qua vai để kiểm tra điểm mù, bật xi-nhan và nhập vào làn xe cơ giới một cách an toàn",
      explanation: "Trước khi rời làn xe đạp để nhập vào làn xe cơ giới, luôn kiểm tra phía sau, ngoái đầu kiểm tra điểm mù, ra tín hiệu và chỉ nhập làn khi đường trống."
    },
    68: {
      question: "Quý vị nên điều khiển xe như thế nào trên đường hỗn hợp dùng chung với người đi bộ?",
      choices: [
        "Bấm còi thật to để người đi bộ tránh ra",
        "Giảm tốc độ, nhường đường cho người đi bộ và phát tín hiệu âm thanh cảnh báo trước khi vượt",
        "Chạy ở tốc độ tối đa của xe"
      ],
      answerText: "Giảm tốc độ, nhường đường cho người đi bộ và phát tín hiệu âm thanh cảnh báo trước khi vượt",
      explanation: "Người đi bộ luôn có quyền ưu tiên trên đường dùng chung. Hãy giảm tốc độ, báo hiệu lịch sự và vượt an toàn ở phía bên trái."
    },
    69: {
      question: "Nếu một làn xe đạp hoặc đường mòn có biển báo \"NO MOPEDS\" (Cấm xe đạp gắn máy) hoặc \"NO MOTORIZED VEHICLES\" (Cấm xe cơ giới), người lái xe đạp gắn máy phải làm gì?",
      choices: [
        "Đi vào làn đó bằng cách tắt máy và tự đạp",
        "Tiếp tục chạy miễn là giữ tốc độ dưới 15 dặm/giờ (mph)",
        "Không đi vào làn đường hoặc đường mòn đó; sử dụng làn đường thông thường thay thế"
      ],
      answerText: "Không đi vào làn đường hoặc đường mòn đó; sử dụng làn đường thông thường thay thế",
      explanation: "Chính quyền địa phương có thể cấm xe đạp gắn máy trên một số tuyến đường xe đạp cụ thể. Người lái phải tuân thủ mọi biển báo niêm yết."
    },
    70: {
      question: "Ký hiệu \"sharrows\" (vạch làn dùng chung có hình xe đạp kèm hai mũi tên chữ V) có nghĩa là gì?",
      choices: [
        "Làn đường được dùng chung cho xe cơ giới và xe đạp/xe đạp gắn máy, và người đi xe hai bánh có thể chiếm toàn bộ làn khi cần thiết",
        "Chỉ dành cho việc đậu xe đạp",
        "Xe cơ giới bị nghiêm cấm"
      ],
      answerText: "Làn đường được dùng chung cho xe cơ giới và xe đạp/xe đạp gắn máy, và người đi xe hai bánh có thể chiếm toàn bộ làn khi cần thiết",
      explanation: "Ký hiệu sharrows cảnh báo tài xế ô tô phải chia sẻ làn đường với người đi xe hai bánh và giúp hướng dẫn người lái đi ở vị trí an toàn tránh xa cửa xe đang đậu."
    },
    71: {
      question: "Khoảng bao nhiêu phần trăm tổng lực phanh (thắng) của xe hai bánh đến từ phanh trước?",
      choices: [
        "Khoảng 30%",
        "Khoảng 70%",
        "Khoảng 10%"
      ],
      answerText: "Khoảng 70%",
      explanation: "Phanh trước cung cấp khoảng 70% tổng lực phanh vì trọng lượng xe dồn về bánh trước trong quá trình phanh."
    },
    72: {
      question: "Cách phanh an toàn và hiệu quả nhất để dừng xe bình thường trên xe hai bánh là gì?",
      choices: [
        "Chỉ sử dụng phanh sau mọi lúc",
        "Bóp phanh trước thật mạnh một mình",
        "Sử dụng đồng thời cả phanh trước và phanh sau một cách êm ái và tăng lực dần dần"
      ],
      answerText: "Sử dụng đồng thời cả phanh trước và phanh sau một cách êm ái và tăng lực dần dần",
      explanation: "Sử dụng kết hợp cả phanh trước và phanh sau một cách êm ái mang lại quãng đường dừng ngắn nhất và độ ổn định tốt nhất."
    },
    73: {
      question: "Bốn bước đúng khi vào cua (Slow, Look, Press, Roll - Giảm tốc, Quan sát, Ấn tay lái, Lên ga) là gì?",
      choices: [
        "Giảm tốc độ trước khi vào cua, nhìn xuyên qua khúc cua về phía lối ra, ấn tay lái để nghiêng xe và vặn ga êm ái",
        "Tăng tốc khi vào cua và phanh gấp ở giữa khúc cua",
        "Nhìn thẳng xuống mặt đường ngay trước bánh xe và bẻ gắt tay lái"
      ],
      answerText: "Giảm tốc độ trước khi vào cua, nhìn xuyên qua khúc cua về phía lối ra, ấn tay lái để nghiêng xe và vặn ga êm ái",
      explanation: "Kỹ thuật Giảm tốc, Quan sát, Ấn tay lái, Lên ga (Slow, Look, Press, Roll) đảm bảo vào cua mượt mà, kiểm soát tốt mà không bị văng ra ngoài làn đường."
    },
    74: {
      question: "Quý vị nên hoàn tất việc giảm tốc độ trước khúc cua vào lúc nào?",
      choices: [
        "Tại điểm giữa của khúc cua",
        "Trước khi quý vị bắt đầu nghiêng xe vào cua",
        "Sau khi thoát khỏi khúc cua"
      ],
      answerText: "Trước khi quý vị bắt đầu nghiêng xe vào cua",
      explanation: "Hãy hoàn tất việc phanh khi xe vẫn đang thẳng đứng trước khi vào cua. Phanh gấp khi xe đang nghiêng có thể gây trượt bánh."
    },
    75: {
      question: "Quý vị nên nhìn vào đâu khi đang chạy qua một khúc cua?",
      choices: [
        "Nhìn vào bánh xe trước của quý vị",
        "Nhìn vào mép ngoài của khúc cua",
        "Nhìn xuyên qua khúc cua hướng về quỹ đạo dự định hoặc lối ra của khúc cua"
      ],
      answerText: "Nhìn xuyên qua khúc cua hướng về quỹ đạo dự định hoặc lối ra của khúc cua",
      explanation: "Xe của quý vị có xu hướng đi theo hướng mắt nhìn. Nhìn xa về phía trước qua khúc cua giúp quý vị duy trì quỹ đạo mượt mà và chính xác."
    },
    76: {
      question: "Nếu bánh trước bị khóa cứng (trượt) trong khi phanh khẩn cấp trên đường thẳng, quý vị nên làm gì?",
      choices: [
        "Nhả phanh trước ngay lập tức để bánh xe lăn trở lại, sau đó bóp phanh lại một cách êm ái",
        "Bóp phanh trước mạnh hơn nữa",
        "Nhảy ra khỏi xe ngay lập tức"
      ],
      answerText: "Nhả phanh trước ngay lập tức để bánh xe lăn trở lại, sau đó bóp phanh lại một cách êm ái",
      explanation: "Bánh trước bị khóa cứng gây mất kiểm soát lái ngay lập tức. Hãy nhanh chóng nhả phanh trước để khôi phục độ bám đường, rồi bóp phanh lại một cách êm ái."
    },
    77: {
      question: "Nếu bánh sau bị khóa cứng trong khi phanh khẩn cấp trên đường thẳng, quý vị nên làm gì?",
      choices: [
        "Nhả phanh sau ngay lập tức ngay cả khi xe đang bị văng ngang",
        "Giữ nguyên phanh sau cho đến khi xe dừng hẳn nếu xe đang thẳng đứng và đi thẳng (hoặc chỉ nhả nếu đuôi xe bắt đầu văng ngang)",
        "Vặn ga mở hết cỡ"
      ],
      answerText: "Giữ nguyên phanh sau cho đến khi xe dừng hẳn nếu xe đang thẳng đứng và đi thẳng (hoặc chỉ nhả nếu đuôi xe bắt đầu văng ngang)",
      explanation: "Theo Sổ tay Mô-tô California (DL 600M), nếu bánh sau bị khóa trên đường thẳng, hãy giữ nguyên phanh và giữ xe thẳng đứng cho đến khi dừng hẳn—việc nhả phanh khi xe bị lệch trục có thể gây tai nạn hất văng (highside)."
    },
    78: {
      question: "Nếu quý vị bắt buộc phải phanh khi đang ở trong khúc cua, kỹ thuật an toàn nhất là gì?",
      choices: [
        "Bóp hết phanh trước khi xe đang nghiêng ở góc tối đa",
        "Chỉ khóa cứng phanh sau",
        "Dựng thẳng xe lên trước nếu có thể, sau đó sử dụng cả hai phanh một cách êm ái"
      ],
      answerText: "Dựng thẳng xe lên trước nếu có thể, sau đó sử dụng cả hai phanh một cách êm ái",
      explanation: "Lốp xe có độ bám đường giới hạn. Dựng thẳng xe trước giúp dành nhiều độ bám đường hơn cho việc phanh mà không bị trượt."
    },
    79: {
      question: "Kỹ thuật đánh lái ngược (countersteering) khi rẽ ở tốc độ trung bình đến cao là gì?",
      choices: [
        "Ấn nhẹ tay lái về phía trước ở bên mà quý vị muốn rẽ (ví dụ: ấn bên trái để rẽ trái)",
        "Bẻ tay lái sang phải để rẽ trái ở mọi tốc độ",
        "Kéo lê chân trên mặt đường"
      ],
      answerText: "Ấn nhẹ tay lái về phía trước ở bên mà quý vị muốn rẽ (ví dụ: ấn bên trái để rẽ trái)",
      explanation: "Ở tốc độ trên khoảng 15 dặm/giờ (mph), ấn tay lái về phía trước theo hướng muốn rẽ (\"ấn trái, rẽ trái\") sẽ tạo ra độ nghiêng cần thiết để xe chuyển hướng."
    },
    80: {
      question: "Quý vị nên giữ thăng bằng như thế nào khi thực hiện các cú rẽ hẹp ở tốc độ rất chậm hoặc quay đầu xe (U-turn)?",
      choices: [
        "Đối trọng bằng cách giữ cơ thể thẳng đứng hoặc nghiêng nhẹ ngược chiều rẽ trong khi nghiêng xe, giữ tốc độ ổn định và nhìn về hướng muốn đi",
        "Bóp mạnh phanh trước trong suốt quá trình rẽ",
        "Nhìn xuống bánh trước suốt thời gian rẽ"
      ],
      answerText: "Đối trọng bằng cách giữ cơ thể thẳng đứng hoặc nghiêng nhẹ ngược chiều rẽ trong khi nghiêng xe, giữ tốc độ ổn định và nhìn về hướng muốn đi",
      explanation: "Khi rẽ hẹp ở tốc độ chậm, việc dùng cơ thể làm đối trọng và giữ ga ổn định giúp xe không bị đổ."
    },
    81: {
      question: "Trong điều kiện đường khô ráo và thời tiết bình thường, khoảng cách theo sau tối thiểu sau xe phía trước là bao nhiêu?",
      choices: [
        "1 giây",
        "2 giây",
        "10 giây"
      ],
      answerText: "2 giây",
      explanation: "Khoảng cách theo sau tối thiểu 2 giây là quy tắc cơ bản trong điều kiện lý tưởng, giúp quý vị đủ thời gian phản ứng và dừng xe an toàn."
    },
    82: {
      question: "Khi mặt đường ướt, tầm nhìn bị giảm do sương mù, hoặc quý vị đang đi sau một xe lớn che khuất tầm nhìn, quý vị nên tăng khoảng cách theo sau lên:",
      choices: [
        "1 giây",
        "Giữ nguyên 2 giây",
        "Ít nhất 3 đến 4 giây hoặc hơn"
      ],
      answerText: "Ít nhất 3 đến 4 giây hoặc hơn",
      explanation: "Mặt đường trơn trượt và tầm nhìn kém làm tăng quãng đường dừng xe, do đó quý vị nên tăng khoảng cách theo sau lên ít nhất 3–4 giây hoặc hơn."
    },
    83: {
      question: "Khi trời mưa, mặt đường thường trơn trượt nhất vào thời điểm nào?",
      choices: [
        "Trong 15 đến 30 phút đầu tiên sau khi mưa bắt đầu",
        "Sau 3 giờ mưa lớn liên tục",
        "Sau khi mặt đường đã khô hoàn toàn"
      ],
      answerText: "Trong 15 đến 30 phút đầu tiên sau khi mưa bắt đầu",
      explanation: "Khi mưa mới bắt đầu, nước hòa lẫn với dầu nhớt và bụi bẩn tích tụ trên mặt đường tạo thành một lớp màng rất trơn trước khi mưa lớn rửa trôi chúng."
    },
    84: {
      question: "Quý vị nên chạy qua đường ray xe lửa cắt chéo qua mặt đường như thế nào?",
      choices: [
        "Chạy song song với đường ray rồi từ từ băng qua",
        "Giảm tốc độ và điều chỉnh góc tiếp cận để băng qua càng gần góc vuông (90 độ) càng tốt trong phạm vi an toàn của làn đường",
        "Phanh gấp khi lốp xe đang nằm trực tiếp trên thanh ray thép"
      ],
      answerText: "Giảm tốc độ và điều chỉnh góc tiếp cận để băng qua càng gần góc vuông (90 độ) càng tốt trong phạm vi an toàn của làn đường",
      explanation: "Băng qua đường ray cắt chéo ở góc càng gần 90 độ càng tốt trong phạm vi an toàn giúp lốp xe hẹp không bị kẹt vào rãnh ray hoặc bị trượt."
    },
    85: {
      question: "Quý vị nên làm gì khi chạy qua mặt cầu có lưới thép (metal grating)?",
      choices: [
        "Lắc tay lái qua lại liên tục",
        "Giữ nhẹ phanh trước",
        "Duy trì tốc độ ổn định, thả lỏng tay cầm và để xe tự lăn êm ái mà không gồng chống lại tay lái"
      ],
      answerText: "Duy trì tốc độ ổn định, thả lỏng tay cầm và để xe tự lăn êm ái mà không gồng chống lại tay lái",
      explanation: "Mặt cầu lưới thép gây ra cảm giác hơi lắc nhẹ, điều này là bình thường. Hãy nhìn thẳng về phía trước, giữ tốc độ ổn định và tránh bẻ lái đột ngột."
    },
    86: {
      question: "Quý vị nên làm gì khi gặp sỏi đá rời, cát hoặc lá ướt trên mặt đường?",
      choices: [
        "Giảm tốc độ từ trước, hạn chế nghiêng xe và tránh phanh gấp hoặc tăng tốc đột ngột trên bề mặt đó",
        "Tăng ga thật mạnh để vượt qua nhanh nhất có thể",
        "Nghiêng xe sâu hơn bình thường khi vào cua"
      ],
      answerText: "Giảm tốc độ từ trước, hạn chế nghiêng xe và tránh phanh gấp hoặc tăng tốc đột ngột trên bề mặt đó",
      explanation: "Sỏi, cát và lá ướt làm giảm nghiêm trọng độ bám đường. Hãy giữ xe thẳng đứng nhất có thể và tránh thay đổi tốc độ hoặc hướng đi đột ngột."
    },
    87: {
      question: "Nếu quý vị không thể tránh việc chạy qua một chướng ngại vật nhỏ trên đường (như khúc gỗ hoặc ổ gà nông), quý vị nên làm gì?",
      choices: [
        "Ngồi yên trên yên xe và bóp chặt cả hai phanh khi va chạm",
        "Giảm tốc độ trước đó, giữ xe thẳng đứng, nhổm nhẹ người lên khỏi yên và nhả phanh ngay trước khi va chạm",
        "Đánh lái gắt trong khi nghiêng xe"
      ],
      answerText: "Giảm tốc độ trước đó, giữ xe thẳng đứng, nhổm nhẹ người lên khỏi yên và nhả phanh ngay trước khi va chạm",
      explanation: "Nhổm nhẹ khỏi yên cho phép đầu gối hấp thụ lực chấn động, và việc nhả phanh ngay trước khi va chạm giúp phuộc trước giãn ra để giảm xóc."
    },
    88: {
      question: "Các vạch sơn trên mặt đường (như lối đi bộ qua đường hoặc mũi tên chỉ làn) gây ra mối nguy hiểm gì khi đường ướt?",
      choices: [
        "Chúng làm tăng độ bám đường cho lốp xe",
        "Chúng không ảnh hưởng gì đến việc lái xe",
        "Chúng trơn trượt hơn nhiều so với mặt nhựa đường thông thường và có thể gây trượt ngã"
      ],
      answerText: "Chúng trơn trượt hơn nhiều so với mặt nhựa đường thông thường và có thể gây trượt ngã",
      explanation: "Các vạch sơn và nắp cống kim loại trở nên rất trơn khi ướt. Hãy tránh phanh gấp hoặc nghiêng xe mạnh khi đi qua chúng trong trời mưa."
    },
    89: {
      question: "Hiện tượng trượt nước (hydroplaning) xảy ra như thế nào?",
      choices: [
        "Khi lốp xe không kịp thoát nước, khiến bánh xe lướt trên bề mặt lớp nước và mất độ bám đường",
        "Khi lái xe dưới 10 dặm/giờ (mph) trên đường khô",
        "Khi lốp xe bơm quá căng trên đường đất"
      ],
      answerText: "Khi lốp xe không kịp thoát nước, khiến bánh xe lướt trên bề mặt lớp nước và mất độ bám đường",
      explanation: "Nước đọng kết hợp với tốc độ quá cao khiến lốp xe mất tiếp xúc với mặt đường, làm mất khả năng điều khiển lái và phanh. Hãy giảm tốc độ và giữ gai lốp tốt."
    },
    90: {
      question: "Khi dừng chờ đèn đỏ phía sau một chiếc ô tô, quý vị nên đặt vị trí xe như thế nào?",
      choices: [
        "Dừng càng sát cản sau của ô tô phía trước càng tốt",
        "Giữ khoảng đệm an toàn và đậu lệch về bên trái hoặc bên phải làn đường với một lối thoát phòng trường hợp xe phía sau không kịp dừng",
        "Tắt máy và xuống xe"
      ],
      answerText: "Giữ khoảng đệm an toàn và đậu lệch về bên trái hoặc bên phải làn đường với một lối thoát phòng trường hợp xe phía sau không kịp dừng",
      explanation: "Quan sát gương chiếu hậu và chừa sẵn lối thoát giúp bảo vệ quý vị khỏi bị đâm từ phía sau và kẹp vào xe phía trước."
    },
    91: {
      question: "Phần lớn các vụ va chạm nghiêm trọng giữa xe ô tô và xe hai bánh (xe đạp gắn máy/xe mô-tô) xảy ra ở đâu?",
      choices: [
        "Trên đường cao tốc (freeway)",
        "Trong bãi đậu xe",
        "Tại các giao lộ"
      ],
      answerText: "Tại các giao lộ",
      explanation: "Giao lộ là nơi xảy ra nhiều vụ va chạm nhất, thường do các tài xế ô tô rẽ cắt ngang trước mặt người đi xe hai bánh hoặc không nhìn thấy họ."
    },
    92: {
      question: "Tình huống va chạm phổ biến nhất tại giao lộ giữa ô tô và xe hai bánh là gì?",
      choices: [
        "Một ô tô đi ngược chiều rẽ trái cắt ngang hướng đi thẳng của người lái xe hai bánh",
        "Một xe hai bánh lùi đâm vào ô tô",
        "Một ô tô đang đậu bên lề đường"
      ],
      answerText: "Một ô tô đi ngược chiều rẽ trái cắt ngang hướng đi thẳng của người lái xe hai bánh",
      explanation: "Các tài xế ô tô thường đánh giá sai tốc độ của xe hai bánh nhỏ hơn hoặc hoàn toàn không nhận thấy nó, dẫn đến rẽ trái ngay trước mặt người lái."
    },
    93: {
      question: "Khi hai xe đến một giao lộ có biển báo dừng 4 hướng (4-way stop) cùng một lúc, xe nào có quyền ưu tiên?",
      choices: [
        "Xe ở bên trái",
        "Xe ở bên phải",
        "Xe lớn hơn"
      ],
      answerText: "Xe ở bên phải",
      explanation: "Theo quy tắc quyền ưu tiên của California, khi hai xe đến giao lộ dừng 4 hướng cùng lúc, tài xế ở bên phải có quyền ưu tiên."
    },
    94: {
      question: "Khi xe buýt trường học dừng lại với đèn đỏ nhấp nháy và thanh biển báo STOP mở ra, quý vị phải làm gì?",
      choices: [
        "Giảm tốc độ và cẩn thận vượt qua xe buýt",
        "Bấm còi cảnh báo trẻ em và vượt ở làn kế bên",
        "Dừng hẳn hoàn toàn từ cả hai chiều cho đến khi đèn đỏ ngừng nhấp nháy (trừ khi được ngăn cách bởi dải phân cách của đường đôi)"
      ],
      answerText: "Dừng hẳn hoàn toàn từ cả hai chiều cho đến khi đèn đỏ ngừng nhấp nháy (trừ khi được ngăn cách bởi dải phân cách của đường đôi)",
      explanation: "Quý vị phải dừng lại và giữ nguyên vị trí cho đến khi đèn đỏ nhấp nháy tắt, trừ khi quý vị đang ở chiều ngược lại của đường đôi có dải phân cách hoặc đường nhiều làn có từ hai làn trở lên mỗi chiều."
    },
    95: {
      question: "Khi có người đi bộ đang băng qua đường tại lối đi bộ qua đường có kẻ vạch hoặc không kẻ vạch ở giao lộ, quý vị phải làm gì?",
      choices: [
        "Luôn nhường quyền ưu tiên cho người đi bộ",
        "Bấm còi để người đi bộ dừng chờ",
        "Tăng tốc vòng qua phía sau người đi bộ"
      ],
      answerText: "Luôn nhường quyền ưu tiên cho người đi bộ",
      explanation: "Người đi bộ có quyền ưu tiên tại tất cả các lối đi bộ qua đường có kẻ vạch và không kẻ vạch. Luôn giảm tốc độ hoặc dừng lại để họ băng qua an toàn."
    },
    96: {
      question: "Khi quý vị nghe thấy tiếng còi hú và thấy đèn đỏ/xanh nhấp nháy của xe cấp cứu/khẩn cấp đang tiến tới, quý vị phải làm gì?",
      choices: [
        "Tăng tốc để chạy trước nó",
        "Nhường quyền ưu tiên bằng cách tấp sát về lề phải nhất có thể một cách an toàn và dừng lại cho đến khi xe đó đi qua",
        "Dừng ngay lập tức ở giữa giao lộ"
      ],
      answerText: "Nhường quyền ưu tiên bằng cách tấp sát về lề phải nhất có thể một cách an toàn và dừng lại cho đến khi xe đó đi qua",
      explanation: "Tấp sát lề phải và dừng lại cho đến khi xe khẩn cấp đi qua. Không bao giờ chạy theo sau xe khẩn cấp đang làm nhiệm vụ trong phạm vi 300 feet."
    },
    97: {
      question: "Khi đi vào vòng xoay (roundabout), ai có quyền ưu tiên?",
      choices: [
        "Các xe chuẩn bị đi vào vòng xoay",
        "Bất kỳ xe nào đang di chuyển nhanh hơn",
        "Các phương tiện đang lưu thông sẵn bên trong vòng xoay"
      ],
      answerText: "Các phương tiện đang lưu thông sẵn bên trong vòng xoay",
      explanation: "Các phương tiện chuẩn bị vào vòng xoay phải giảm tốc độ và nhường đường cho tất cả các xe đang lưu thông bên trong vòng xoay."
    },
    98: {
      question: "Việc rẽ phải khi đèn đỏ đứng yên (solid red light) có được phép tại California không?",
      choices: [
        "Có, sau khi dừng hẳn hoàn toàn, xác nhận không có biển cấm và nhường đường cho tất cả xe cộ và người đi bộ",
        "Không, điều đó là bất hợp pháp ở mọi tiểu bang Hoa Kỳ",
        "Có, mà không cần dừng hẳn"
      ],
      answerText: "Có, sau khi dừng hẳn hoàn toàn, xác nhận không có biển cấm và nhường đường cho tất cả xe cộ và người đi bộ",
      explanation: "Tại California, quý vị có thể rẽ phải khi đèn đỏ sau khi dừng hẳn hoàn toàn, kiểm tra đường thông thoáng và xác nhận không có biển báo \"NO TURN ON RED\" (Cấm rẽ khi đèn đỏ)."
    },
    99: {
      question: "Quý vị phải xử lý như thế nào tại giao lộ mà tất cả đèn tín hiệu giao thông đều tắt hoàn toàn?",
      choices: [
        "Chạy thẳng qua mà không dừng lại",
        "Coi giao lộ đó như giao lộ có biển dừng 4 hướng (all-way stop)",
        "Chờ cho đến khi kỹ thuật viên sửa xong đèn tín hiệu"
      ],
      answerText: "Coi giao lộ đó như giao lộ có biển dừng 4 hướng (all-way stop)",
      explanation: "Khi đèn tín hiệu giao thông bị tắt, mọi tài xế đều phải dừng hẳn hoàn toàn và tuân theo quy tắc quyền ưu tiên của giao lộ dừng mọi hướng."
    },
    100: {
      question: "Tại sao quý vị không bao giờ nên tin tưởng 100% vào \"ánh mắt giao tiếp\" (eye contact) với tài xế ô tô tại giao lộ như bằng chứng rằng họ đã nhìn thấy quý vị?",
      choices: [
        "Tài xế có thể nhìn xuyên qua quý vị mà não bộ không ghi nhận một chiếc xe hai bánh nhỏ",
        "Kính chắn gió ô tô khiến tài xế không thể nhìn thấy người đi xe hai bánh",
        "Giao tiếp bằng mắt là vi phạm pháp luật"
      ],
      answerText: "Tài xế có thể nhìn xuyên qua quý vị mà não bộ không ghi nhận một chiếc xe hai bánh nhỏ",
      explanation: "Ngay cả khi tài xế trông như đang nhìn về phía quý vị, não của họ có thể chỉ đang tìm kiếm ô tô và bỏ sót xe đạp gắn máy hoặc xe trượt. Luôn sẵn sàng phanh."
    },
    101: {
      question: "Đối với người lái xe từ 21 tuổi trở lên, mức nồng độ cồn trong máu (BAC) nào bị coi là vi phạm luật lái xe khi say rượu (DUI) tại California?",
      choices: [
        "0,05% trở lên",
        "0,08% trở lên",
        "0,10% trở lên"
      ],
      answerText: "0,08% trở lên",
      explanation: "Bất kỳ người nào từ 21 tuổi trở lên điều khiển phương tiện với nồng độ cồn trong máu (BAC) từ 0,08% trở lên đều là hành vi bất hợp pháp."
    },
    102: {
      question: "Đối với người lái xe dưới 21 tuổi, mức BAC tối thiểu nào vi phạm luật Không Khoan Nhượng (Zero Tolerance) của California?",
      choices: [
        "0,08% trở lên",
        "0,04% trở lên",
        "0,01% trở lên"
      ],
      answerText: "0,01% trở lên",
      explanation: "Luật Không Khoan Nhượng (Zero Tolerance) của California nghiêm cấm bất kỳ ai dưới 21 tuổi lái xe với nồng độ cồn trong máu (BAC) từ 0,01% trở lên."
    },
    103: {
      question: "Luật Lái xe Dưới Ảnh hưởng của Rượu bia/Chất kích thích (DUI) của California có áp dụng cho xe đạp gắn máy (moped), xe gắn máy và xe trượt gắn máy không?",
      choices: [
        "Có, áp dụng hoàn toàn—lái xe khi say xỉn là tội hình sự giống như lái ô tô",
        "Không, vì chúng là các phương tiện nhỏ",
        "Chỉ áp dụng cho xe cơ giới bốn bánh"
      ],
      answerText: "Có, áp dụng hoàn toàn—lái xe khi say xỉn là tội hình sự giống như lái ô tô",
      explanation: "Luật DUI áp dụng cho tất cả các phương tiện có động cơ, bao gồm xe đạp gắn máy và xe trượt gắn máy, và California cũng thực thi luật đạp xe khi say xỉn (CUI) đối với xe đạp."
    },
    104: {
      question: "Luật \"Ngầm Đồng Ý\" (Implied Consent) của California có nghĩa là gì?",
      choices: [
        "Quý vị có thể từ chối kiểm tra nồng độ cồn mà không bị phạt",
        "Bằng việc lái xe tại California, quý vị đồng ý thực hiện xét nghiệm hóa chất tìm cồn/ma túy nếu bị bắt vì DUI; việc từ chối sẽ dẫn đến đình chỉ giấy phép lái xe",
        "Quý vị đồng ý cho bạn bè mượn xe của mình"
      ],
      answerText: "Bằng việc lái xe tại California, quý vị đồng ý thực hiện xét nghiệm hóa chất tìm cồn/ma túy nếu bị bắt vì DUI; việc từ chối sẽ dẫn đến đình chỉ giấy phép lái xe",
      explanation: "Từ chối kiểm tra hơi thở hoặc máu sau khi bị bắt vì DUI sẽ dẫn đến việc DMV tự động đình chỉ giấy phép lái xe ít nhất 1 năm."
    },
    105: {
      question: "Lái xe đạp gắn máy hoặc xe đạp điện dưới ảnh hưởng của cần sa hoặc thuốc kháng histamine gây buồn ngủ có bất hợp pháp không?",
      choices: [
        "Không, vì cần sa hợp pháp tại California",
        "Không, nếu quý vị có đơn thuốc của bác sĩ",
        "Có, điều khiển phương tiện khi bị suy giảm khả năng do ma túy hoặc thuốc là hành vi vi phạm DUI"
      ],
      answerText: "Có, điều khiển phương tiện khi bị suy giảm khả năng do ma túy hoặc thuốc là hành vi vi phạm DUI",
      explanation: "Ngay cả khi cần sa hoặc thuốc kê đơn/không kê đơn là hợp pháp, việc điều khiển phương tiện khi khả năng lái xe an toàn bị suy giảm vẫn là bất hợp pháp (DUI)."
    },
    106: {
      question: "Điều nào sau đây thực sự làm giảm nồng độ cồn trong máu (BAC) của quý vị trước khi lái xe?",
      choices: [
        "Chỉ có thời gian (để cơ thể chuyển hóa cồn một cách tự nhiên)",
        "Uống cà phê đen đậm đặc",
        "Tắm nước lạnh"
      ],
      answerText: "Chỉ có thời gian (để cơ thể chuyển hóa cồn một cách tự nhiên)",
      explanation: "Cà phê, tắm nước lạnh và tập thể dục không giúp quý vị tỉnh táo hay giảm BAC. Chỉ có thời gian mới giúp gan xử lý và đào thải cồn ra khỏi máu."
    },
    107: {
      question: "Người lái dưới 21 tuổi có được mang đồ uống có cồn đã mở hoặc chưa mở trong cốp xe đạp gắn máy không?",
      choices: [
        "Có, miễn là chai/lon vẫn còn nguyên niêm phong",
        "Không, người dưới 21 tuổi không được mang theo rượu bia trên xe trừ khi có cha mẹ/người giám hộ đi cùng hoặc đang làm công việc hợp pháp",
        "Có, nhưng chỉ vào ban ngày"
      ],
      answerText: "Không, người dưới 21 tuổi không được mang theo rượu bia trên xe trừ khi có cha mẹ/người giám hộ đi cùng hoặc đang làm công việc hợp pháp",
      explanation: "Luật California cấm bất kỳ ai dưới 21 tuổi vận chuyển hoặc tàng trữ rượu bia trên xe mà không có cha mẹ/người giám hộ hoặc trường hợp ngoại lệ do công việc hợp pháp."
    },
    108: {
      question: "Rượu bia ảnh hưởng đầu tiên đến người điều khiển xe hai bánh (xe đạp gắn máy/xe trượt) như thế nào?",
      choices: [
        "Cải thiện khả năng giữ thăng bằng",
        "Giúp tầm nhìn ban đêm sắc nét hơn",
        "Làm suy giảm khả năng phán đoán, ước lượng khoảng cách và giữ thăng bằng ngay cả với lượng nhỏ"
      ],
      answerText: "Làm suy giảm khả năng phán đoán, ước lượng khoảng cách và giữ thăng bằng ngay cả với lượng nhỏ",
      explanation: "Xe hai bánh đòi hỏi khả năng giữ thăng bằng và phối hợp cao hơn ô tô, nên ngay cả một lượng nhỏ rượu bia cũng làm tăng mạnh nguy cơ tai nạn."
    },
    109: {
      question: "Nếu người lái từ 21 tuổi trở lên mang theo hộp/chai đồ uống có cồn đã mở trên xe khi lưu thông trên đường công cộng, điều đó có bất hợp pháp không?",
      choices: [
        "Có, việc có chai/lon đồ uống có cồn đã mở nắp trong khu vực người lái/hành khách trên đường công cộng là bất hợp pháp",
        "Không, miễn là quý vị chưa uống từ chai/lon đó",
        "Không, nếu chạy chậm hơn 20 dặm/giờ (mph)"
      ],
      answerText: "Có, việc có chai/lon đồ uống có cồn đã mở nắp trong khu vực người lái/hành khách trên đường công cộng là bất hợp pháp",
      explanation: "Luật Vật chứa Đã mở (Open Container) của California cấm mang theo bất kỳ chai hoặc lon rượu bia nào đã bị phá niêm phong trên xe khi đi trên đường công cộng."
    },
    110: {
      question: "Nếu quý vị uống loại thuốc có nhãn \"Có thể gây buồn ngủ\" (May cause drowsiness) trước khi lái xe đạp gắn máy, quý vị nên làm gì?",
      choices: [
        "Lái xe như bình thường và nghe nhạc để tỉnh táo",
        "Tránh lái xe và tìm một phương tiện di chuyển thay thế an toàn hơn",
        "Uống nước tăng lực và lái xe ngay lập tức"
      ],
      answerText: "Tránh lái xe và tìm một phương tiện di chuyển thay thế an toàn hơn",
      explanation: "Các loại thuốc gây buồn ngủ làm chậm thời gian phản xạ và suy giảm khả năng giữ thăng bằng, khiến việc điều khiển xe hai bánh trở nên đặc biệt nguy hiểm."
    },
    111: {
      question: "Xe đạp gắn máy (moped) lưu thông trên đường công cộng phải được trang bị ít nhất bao nhiêu gương chiếu hậu?",
      choices: [
        "Ít nhất 1 gương (ở bên trái)",
        "Không bắt buộc phải có gương",
        "Ít nhất 3 gương"
      ],
      answerText: "Ít nhất 1 gương (ở bên trái)",
      explanation: "Luật California yêu cầu xe mô-tô và xe đạp gắn máy lưu thông hợp pháp trên đường phải có ít nhất một gương chiếu hậu (mặc dù hai gương được khuyến khích mạnh mẽ)."
    },
    112: {
      question: "Khi lưu thông vào ban đêm, xe trượt gắn máy (motorized scooter) phải có những thiết bị chiếu sáng và phản quang nào?",
      choices: [
        "Đèn pha màu đỏ và đèn hậu màu trắng",
        "Đèn pha phía trước màu trắng (nhìn thấy từ khoảng cách 300 feet), đèn phản quang/đèn hậu màu đỏ phía sau và tấm phản quang hai bên",
        "Không cần đèn nếu đường có đèn đường"
      ],
      answerText: "Đèn pha phía trước màu trắng (nhìn thấy từ khoảng cách 300 feet), đèn phản quang/đèn hậu màu đỏ phía sau và tấm phản quang hai bên",
      explanation: "Khi vận hành vào ban đêm, xe trượt gắn máy và xe đạp điện phải được trang bị đèn pha trắng phía trước, tấm phản quang đỏ phía sau và tấm phản quang trắng hoặc vàng ở hai bên."
    },
    113: {
      question: "Luật California quy định thế nào về việc đeo tai nghe chụp tai hoặc tai nghe nhét tai khi lái xe đạp gắn máy, xe đạp điện hoặc xe trượt gắn máy?",
      choices: [
        "Quý vị có thể đeo cả hai tai để nghe nhạc",
        "Bị cấm hoàn toàn, ngay cả khi chỉ đeo một bên tai",
        "Không được đeo tai nghe che kín hoặc nhét vào cả hai tai (chỉ được phép đeo một bên tai)"
      ],
      answerText: "Không được đeo tai nghe che kín hoặc nhét vào cả hai tai (chỉ được phép đeo một bên tai)",
      explanation: "Luật California cấm đeo tai nghe hoặc nút bịt tai ở cả hai tai khi đang điều khiển phương tiện để quý vị có thể nghe thấy tiếng còi xe và còi hú khẩn cấp (được phép đeo một bên tai)."
    },
    114: {
      question: "Tại sao đèn xi-nhan lại quan trọng trên xe đạp gắn máy và quý vị phải làm gì nếu đèn không hoạt động?",
      choices: [
        "Sử dụng tín hiệu bằng tay cho đến khi đèn xi-nhan được sửa chữa",
        "Không cần phải ra tín hiệu",
        "Bấm còi thay cho việc bật xi-nhan"
      ],
      answerText: "Sử dụng tín hiệu bằng tay cho đến khi đèn xi-nhan được sửa chữa",
      explanation: "Xe mô-tô và xe đạp gắn máy sản xuất sau năm 1973 phải có đèn xi-nhan hoạt động tốt. Nếu đèn bị hỏng—hoặc khi đi xe đạp điện hay xe trượt không có xi-nhan—quý vị phải ra tín hiệu bằng tay trước khi rẽ hoặc chuyển làn."
    },
    115: {
      question: "Tín hiệu bằng tay đúng chuẩn California để báo rẽ trái là gì?",
      choices: [
        "Cánh tay trái gập hướng lên trên một góc 90 độ",
        "Cánh tay trái duỗi thẳng ngang tầm vai",
        "Cánh tay trái chỉ thẳng xuống mặt đất"
      ],
      answerText: "Cánh tay trái duỗi thẳng ngang tầm vai",
      explanation: "Tín hiệu bằng tay tiêu chuẩn: tay trái duỗi thẳng ngang = rẽ trái; tay trái gập hướng lên trên = rẽ phải; tay trái gập hướng xuống dưới = giảm tốc độ hoặc dừng lại."
    },
    116: {
      question: "Quý vị ra tín hiệu bằng tay để báo rẽ phải bằng cánh tay trái như thế nào?",
      choices: [
        "Duỗi thẳng cánh tay trái sang ngang",
        "Chỉ thẳng cánh tay trái xuống mặt đất",
        "Đưa cánh tay trái sang ngang và gập khuỷu tay hướng lên trên một góc 90 độ với bàn tay hướng lên (hoặc duỗi thẳng tay phải sang ngang khi đi xe đạp)"
      ],
      answerText: "Đưa cánh tay trái sang ngang và gập khuỷu tay hướng lên trên một góc 90 độ với bàn tay hướng lên (hoặc duỗi thẳng tay phải sang ngang khi đi xe đạp)",
      explanation: "Người lái có thể báo rẽ phải bằng cách gập cánh tay trái hướng lên góc 90 độ; người đi xe đạp và xe đạp điện cũng có thể duỗi thẳng cánh tay phải sang bên phải."
    },
    117: {
      question: "Tín hiệu bằng tay đúng để báo giảm tốc độ hoặc dừng lại là gì?",
      choices: [
        "Đưa cánh tay trái ra ngoài và gập hướng xuống mặt đất với lòng bàn tay hướng về phía sau",
        "Vẫy tay trái trên đỉnh đầu",
        "Chỉ thẳng cánh tay trái về phía trước"
      ],
      answerText: "Đưa cánh tay trái ra ngoài và gập hướng xuống mặt đất với lòng bàn tay hướng về phía sau",
      explanation: "Gập cánh tay trái hướng xuống dưới giúp cảnh báo các tài xế phía sau rằng quý vị đang giảm tốc độ hoặc sắp dừng lại."
    },
    118: {
      question: "Theo luật, xe đạp gắn máy (moped) phải có những thiết bị nào sau đây đang hoạt động tốt?",
      choices: [
        "Đài FM và giá đỡ cốc",
        "Còi nghe rõ và ống giảm thanh (muffler) tuân thủ giới hạn tiếng ồn theo luật",
        "Đèn sương mù màu xanh nhấp nháy"
      ],
      answerText: "Còi nghe rõ và ống giảm thanh (muffler) tuân thủ giới hạn tiếng ồn theo luật",
      explanation: "Theo luật California, xe đạp gắn máy phải được trang bị còi, phanh, đèn, gương chiếu hậu hoạt động tốt và ống giảm thanh đúng quy định."
    },
    119: {
      question: "Trong danh sách kiểm tra trước khi khởi hành \"T-CLOCS\", chữ \"T\" và \"C\" đại diện cho điều gì?",
      choices: [
        "Thời gian (Time) và Màu sắc (Color)",
        "Chỉ Rẽ (Turn) và Côn (Clutch)",
        "Lốp/Bánh xe (Tires/Wheels) và Bộ phận điều khiển (Controls, như tay ga, phanh và dây cáp)"
      ],
      answerText: "Lốp/Bánh xe (Tires/Wheels) và Bộ phận điều khiển (Controls, như tay ga, phanh và dây cáp)",
      explanation: "T-CLOCS là viết tắt của Tires & Wheels (Lốp & Bánh xe), Controls (Bộ phận điều khiển), Lights & Electrics (Đèn & Điện), Oil & Other Fluids (Dầu & Chất lỏng), Chassis (Khung gầm) và Stands (Chân chống)—một quy trình kiểm tra an toàn kỹ lưỡng trước khi chạy."
    },
    120: {
      question: "Những mối nguy hiểm khi lái xe đạp gắn máy với lốp non hơi hoặc gai lốp quá mòn là gì?",
      choices: [
        "Khó điều khiển, quãng đường dừng dài hơn, nguy cơ nổ lốp cao hơn và dễ trượt trên đường ướt",
        "Cải thiện mức tiết kiệm nhiên liệu",
        "Khả năng vào cua nhanh hơn"
      ],
      answerText: "Khó điều khiển, quãng đường dừng dài hơn, nguy cơ nổ lốp cao hơn và dễ trượt trên đường ướt",
      explanation: "Áp suất lốp không đúng và gai lốp mòn làm giảm nghiêm trọng độ bám đường và khả năng thoát nước, làm tăng nguy cơ mất lái."
    },
    121: {
      question: "Quý vị phải làm gì khi đến gần đèn giao thông màu đỏ nhấp nháy tại giao lộ?",
      choices: [
        "Giảm tốc độ và đi qua mà không cần dừng lại",
        "Dừng hẳn hoàn toàn, kiểm tra xe cộ và người đi bộ, và chỉ tiếp tục khi an toàn (giống như biển báo STOP)",
        "Chờ cho đến khi đèn chuyển sang màu xanh"
      ],
      answerText: "Dừng hẳn hoàn toàn, kiểm tra xe cộ và người đi bộ, và chỉ tiếp tục khi an toàn (giống như biển báo STOP)",
      explanation: "Đèn đỏ nhấp nháy có ý nghĩa giống hệt biển báo STOP—quý vị phải dừng hẳn phía sau vạch giới hạn (limit line) trước khi đi tiếp khi đường trống."
    },
    122: {
      question: "Đèn giao thông màu vàng nhấp nháy có nghĩa là gì?",
      choices: [
        "Luôn luôn dừng hẳn hoàn toàn",
        "Cấm rẽ phải",
        "Giảm tốc độ và đi qua giao lộ với sự thận trọng đặc biệt"
      ],
      answerText: "Giảm tốc độ và đi qua giao lộ với sự thận trọng đặc biệt",
      explanation: "Đèn vàng nhấp nháy cảnh báo quý vị giảm tốc độ, chú ý các phương tiện cắt ngang và đi qua một cách thận trọng."
    },
    123: {
      question: "Biển báo giao thông hình bát giác (8 cạnh) màu đỏ luôn có nghĩa là:",
      choices: [
        "DỪNG LẠI (STOP - dừng hẳn hoàn toàn)",
        "NHƯỜNG ĐƯỜNG (YIELD)",
        "CẤM VÀO (DO NOT ENTER)"
      ],
      answerText: "DỪNG LẠI (STOP - dừng hẳn hoàn toàn)",
      explanation: "Hình bát giác màu đỏ được sử dụng độc quyền cho biển báo STOP để người lái xe có thể nhận diện ngay cả từ phía sau hoặc trong điều kiện tầm nhìn kém."
    },
    124: {
      question: "Biển báo hình tam giác đỏ-trắng chĩa mũi xuống dưới có nghĩa là gì?",
      choices: [
        "Khu vực trường học",
        "NHƯỜNG ĐƯỜNG (YIELD - giảm tốc độ và nhường quyền ưu tiên cho xe cộ hoặc người đi bộ trên đường chính)",
        "Đường sắt giao nhau"
      ],
      answerText: "NHƯỜNG ĐƯỜNG (YIELD - giảm tốc độ và nhường quyền ưu tiên cho xe cộ hoặc người đi bộ trên đường chính)",
      explanation: "Biển báo YIELD yêu cầu quý vị giảm tốc độ và sẵn sàng dừng lại để nhường xe cộ và người đi bộ trên đường chính đi qua trước."
    },
    125: {
      question: "Biển báo màu đỏ-trắng \"WRONG WAY\" (Đi ngược chiều) hoặc \"DO NOT ENTER\" (Cấm vào) có nghĩa là gì?",
      choices: [
        "Công trường sửa đường phía trước",
        "Chỉ dành cho xe hai bánh",
        "Không được đi vào con đường đó trong bất kỳ trường hợp nào vì quý vị sẽ đi ngược chiều dòng xe đang lao tới"
      ],
      answerText: "Không được đi vào con đường đó trong bất kỳ trường hợp nào vì quý vị sẽ đi ngược chiều dòng xe đang lao tới",
      explanation: "Biển DO NOT ENTER và WRONG WAY cảnh báo quý vị đang đối mặt với dòng xe một chiều đi thẳng về phía mình; tuyệt đối không được đi vào."
    },
    126: {
      question: "Khi đèn tín hiệu giao thông chuyển từ xanh sang vàng đứng yên (solid yellow), quý vị nên làm gì?",
      choices: [
        "Dừng lại an toàn trước vạch giới hạn nếu quý vị có thể làm vậy mà không cần phanh gấp",
        "Luôn tăng tốc để vượt qua trước khi đèn đỏ",
        "Phanh gấp dừng ngay giữa giao lộ"
      ],
      answerText: "Dừng lại an toàn trước vạch giới hạn nếu quý vị có thể làm vậy mà không cần phanh gấp",
      explanation: "Đèn vàng đứng yên cảnh báo đèn sắp chuyển sang đỏ. Hãy dừng lại an toàn trước giao lộ nếu có thể."
    },
    127: {
      question: "Các biển báo quy định (regulatory signs) như biển Giới hạn Tốc độ (Speed Limit) có hình dạng và màu sắc như thế nào?",
      choices: [
        "Hình thoi màu vàng chữ đen",
        "Hình chữ nhật đứng màu trắng chữ đen",
        "Hình tròn màu cam"
      ],
      answerText: "Hình chữ nhật đứng màu trắng chữ đen",
      explanation: "Các biển báo quy định (như Speed Limit và No U-Turn) là hình chữ nhật màu trắng có chữ và viền màu đen."
    },
    128: {
      question: "Giới hạn tốc độ mặc định (prima facie) tại California trong khu vực trường học khi có trẻ em ở gần lòng đường là bao nhiêu?",
      choices: [
        "15 dặm/giờ (mph)",
        "35 dặm/giờ (mph)",
        "25 dặm/giờ (mph) (trừ khi có biển báo tốc độ thấp hơn)"
      ],
      answerText: "25 dặm/giờ (mph) (trừ khi có biển báo tốc độ thấp hơn)",
      explanation: "Giới hạn tốc độ tiêu chuẩn trong khu vực trường học khi có trẻ em là 25 dặm/giờ (mph) (hoặc 15 mph ở những nơi có biển báo cụ thể)."
    },
    129: {
      question: "Đèn tín hiệu mũi tên màu xanh lá cây có nghĩa là gì?",
      choices: [
        "Quý vị được rẽ có bảo vệ theo hướng mũi tên trong khi dòng xe ngược chiều bị đèn đỏ chặn lại (nhưng vẫn phải nhường đường cho người đi bộ trong lối qua đường)",
        "Không được phép rẽ theo hướng đó",
        "Dừng lại và chờ cho đến khi đèn mũi tên tắt"
      ],
      answerText: "Quý vị được rẽ có bảo vệ theo hướng mũi tên trong khi dòng xe ngược chiều bị đèn đỏ chặn lại (nhưng vẫn phải nhường đường cho người đi bộ trong lối qua đường)",
      explanation: "Mũi tên màu xanh chỉ ra lượt rẽ có bảo vệ, nhưng quý vị vẫn phải xác nhận giao lộ thông thoáng và nhường đường cho bất kỳ người đi bộ hoặc phương tiện nào đang ở sẵn trong giao lộ."
    },
    130: {
      question: "Nếu đèn giao thông của quý vị màu xanh, nhưng dòng xe phía trước đang bị ùn tắc khiến quý vị không thể đi qua hoàn toàn giao lộ, quý vị phải làm gì?",
      choices: [
        "Đi vào và dừng lại ở giữa giao lộ",
        "Chờ phía sau vạch giới hạn cho đến khi có đủ không gian ở phía bên kia để xe quý vị đi qua hoàn toàn giao lộ",
        "Bấm còi thúc giục các xe phía trước"
      ],
      answerText: "Chờ phía sau vạch giới hạn cho đến khi có đủ không gian ở phía bên kia để xe quý vị đi qua hoàn toàn giao lộ",
      explanation: "Luật chống kẹt giao lộ (anti-gridlock) của California cấm đi vào giao lộ trừ khi có đủ không gian để thoát ra hoàn toàn, ngay cả khi đèn xanh."
    },
    131: {
      question: "Biển báo giao thông hình thoi màu vàng thuộc nhóm biển báo nào?",
      choices: [
        "Biển báo quy định",
        "Biển chỉ dẫn du lịch",
        "Biển cảnh báo thông báo cho quý vị về các mối nguy hiểm hoặc điều kiện đường phía trước"
      ],
      answerText: "Biển cảnh báo thông báo cho quý vị về các mối nguy hiểm hoặc điều kiện đường phía trước",
      explanation: "Biển báo hình thoi màu vàng cảnh báo về các mối nguy hiểm phía trước như khúc cua, giao lộ hoặc mặt đường trơn trượt."
    },
    132: {
      question: "Các biển báo giao thông màu cam cho biết điều gì?",
      choices: [
        "Khu vực thi công hoặc bảo trì đường bộ, nơi tiền phạt vi phạm giao thông bị tăng gấp đôi",
        "Khu vực đậu xe miễn phí",
        "Tuyến đường xe đạp ngắm cảnh"
      ],
      answerText: "Khu vực thi công hoặc bảo trì đường bộ, nơi tiền phạt vi phạm giao thông bị tăng gấp đôi",
      explanation: "Biển báo màu cam đánh dấu khu vực công trường và bảo trì đường bộ. Hãy giảm tốc độ, chú ý công nhân và mặt đường gồ ghề, đồng thời lưu ý mức phạt vi phạm sẽ bị nhân đôi."
    },
    133: {
      question: "Biển báo hình ngũ giác (5 cạnh) màu vàng-xanh lá huỳnh quang cảnh báo điều gì?",
      choices: [
        "Đoạn đường đèo dốc phía trước",
        "Khu vực trường học hoặc lối qua đường cho học sinh phía trước",
        "Trạm dừng nghỉ ven đường"
      ],
      answerText: "Khu vực trường học hoặc lối qua đường cho học sinh phía trước",
      explanation: "Biển báo hình ngũ giác màu vàng hoặc vàng-xanh lá huỳnh quang cảnh báo về khu vực trường học và lối qua đường dành cho học sinh."
    },
    134: {
      question: "Biển báo hình tròn màu vàng có ký hiệu \"R X R\" màu đen có nghĩa là gì?",
      choices: [
        "Khu vực cấm đậu xe",
        "Được phép quay đầu xe phía trước",
        "Cảnh báo trước sắp đến nơi đường bộ giao nhau với đường sắt"
      ],
      answerText: "Cảnh báo trước sắp đến nơi đường bộ giao nhau với đường sắt",
      explanation: "Biển tròn màu vàng có chữ R X R cảnh báo quý vị đang tiến gần đến đường giao cắt với đường sắt; hãy giảm tốc độ và sẵn sàng dừng lại nhường tàu hỏa."
    },
    135: {
      question: "Biển báo chữ X màu trắng ghi \"RAILROAD CROSSING\" (biển crossbuck) được đặt ở đâu?",
      choices: [
        "Ngay tại điểm giao cắt với đường sắt, nơi quý vị luôn phải nhường đường cho tàu hỏa",
        "Cách đường ray xe lửa 5 dặm",
        "Chỉ đặt bên trong các nhà ga tàu hỏa"
      ],
      answerText: "Ngay tại điểm giao cắt với đường sắt, nơi quý vị luôn phải nhường đường cho tàu hỏa",
      explanation: "Biển chữ X (crossbuck) đánh dấu chính xác vị trí đường sắt giao nhau và có tác dụng như biển NHƯỜNG ĐƯỜNG. Nếu có tàu đang tới, hãy dừng cách đường ray gần nhất ít nhất 15 feet."
    },
    136: {
      question: "Các biển chỉ dẫn màu xanh lá, xanh dương và nâu khác nhau về ý nghĩa như thế nào?",
      choices: [
        "Xanh lá = điểm du lịch; Xanh dương = đường cao tốc",
        "Xanh lá = phương hướng và khoảng cách; Xanh dương = dịch vụ cho người đi đường (trạm xăng, bệnh viện); Nâu = công viên, khu giải trí và di tích lịch sử",
        "Cả ba màu đều có thể dùng thay thế cho nhau"
      ],
      answerText: "Xanh lá = phương hướng và khoảng cách; Xanh dương = dịch vụ cho người đi đường (trạm xăng, bệnh viện); Nâu = công viên, khu giải trí và di tích lịch sử",
      explanation: "Màu biển báo tiêu chuẩn Hoa Kỳ: xanh lá chỉ dẫn hướng đi/tên đường, xanh dương chỉ dịch vụ cho người đi đường và chỗ đậu xe cho người khuyết tật, và nâu chỉ khu giải trí/văn hóa."
    },
    137: {
      question: "Biển cảnh báo màu vàng có hình ô tô trượt bánh (\"Slippery When Wet\" - Trơn khi ướt) cảnh báo người lái điều gì?",
      choices: [
        "Có chốt kiểm tra cảnh sát phía trước",
        "Đường một chiều phía trước",
        "Mặt đường trở nên đặc biệt trơn trượt khi ướt; hãy giảm tốc độ và tránh phanh gấp hoặc nghiêng xe gắt"
      ],
      answerText: "Mặt đường trở nên đặc biệt trơn trượt khi ướt; hãy giảm tốc độ và tránh phanh gấp hoặc nghiêng xe gắt",
      explanation: "Biển Slippery When Wet cảnh báo người lái giảm tốc độ và tăng khoảng cách theo sau khi trời mưa hoặc đường ướt."
    },
    138: {
      question: "Biển cảnh báo hình thoi màu vàng \"Two-Way Traffic\" (Giao thông hai chiều - hai mũi tên lên và xuống) có nghĩa là gì?",
      choices: [
        "Đoạn đường phía trước chuyển từ đường một chiều sang đường hai làn có xe đi ngược chiều",
        "Được phép vượt xe trong khu vực hẹp",
        "Đoạn đường phía trước bị đóng"
      ],
      answerText: "Đoạn đường phía trước chuyển từ đường một chiều sang đường hai làn có xe đi ngược chiều",
      explanation: "Biển này cảnh báo quý vị sắp rời khỏi đường một chiều và đi vào đường có xe lưu thông hai chiều; hãy giữ vững ở làn bên phải."
    },
    139: {
      question: "Biển cảnh báo \"Soft Shoulder\" (Lề đường mềm) chỉ ra mối nguy hiểm gì đối với xe hai bánh?",
      choices: [
        "Mặt nhựa đường mới trải cực kỳ êm phía trước",
        "Lề đường là đất mềm, cát hoặc sỏi rời có thể khiến lốp xe hẹp bị lún và gây tai nạn nếu quý vị chạy ra khỏi mặt nhựa",
        "Trạm dừng nghỉ ven đường phía trước"
      ],
      answerText: "Lề đường là đất mềm, cát hoặc sỏi rời có thể khiến lốp xe hẹp bị lún và gây tai nạn nếu quý vị chạy ra khỏi mặt nhựa",
      explanation: "Xe hai bánh có lốp hẹp rất dễ bị lún vào lề đường đất mềm hoặc sỏi rời, dẫn đến té ngã."
    },
    140: {
      question: "Một tấm bảng nhỏ hình chữ nhật màu vàng có ghi con số như \"25 MPH\" gắn bên dưới biển cảnh báo khúc cua có nghĩa là gì?",
      choices: [
        "Tốc độ tối thiểu bắt buộc khi vào cua",
        "Khúc cua ở cách phía trước 25 dặm",
        "Tốc độ tối đa được khuyến nghị (tốc độ tư vấn) để vào khúc cua phía trước một cách an toàn"
      ],
      answerText: "Tốc độ tối đa được khuyến nghị (tốc độ tư vấn) để vào khúc cua phía trước một cách an toàn",
      explanation: "Bảng tốc độ khuyến nghị (advisory speed) cho biết tốc độ an toàn cao nhất cho khúc cua sắp tới, điều mà người lái xe hai bánh cần tuân thủ cẩn thận."
    },
    141: {
      question: "Lề đường sơn màu đỏ có nghĩa là gì?",
      choices: [
        "Cấm dừng, đỗ tạm hoặc đậu xe vào mọi lúc (trừ xe buýt tại trạm xe buýt)",
        "Được phép đậu xe tối đa 5 phút",
        "Chỉ dành cho xe hai bánh đậu"
      ],
      answerText: "Cấm dừng, đỗ tạm hoặc đậu xe vào mọi lúc (trừ xe buýt tại trạm xe buýt)",
      explanation: "Lề đường sơn đỏ cấm dừng, đỗ tạm hoặc đậu xe trong mọi trường hợp."
    },
    142: {
      question: "Ai được phép đậu xe tại lề đường sơn màu xanh dương?",
      choices: [
        "Chỉ xe cảnh sát",
        "Chỉ người khuyết tật có treo thẻ đậu xe cho người khuyết tật hợp lệ hoặc gắn biển số đặc biệt",
        "Xe điện và xe đạp điện"
      ],
      answerText: "Chỉ người khuyết tật có treo thẻ đậu xe cho người khuyết tật hợp lệ hoặc gắn biển số đặc biệt",
      explanation: "Lề đường màu xanh dương chỉ dành riêng cho phương tiện có thẻ hoặc biển số đậu xe người khuyết tật hợp lệ; hành vi vi phạm bị phạt rất nặng."
    },
    143: {
      question: "Lề đường sơn màu xanh lá cây có nghĩa là gì?",
      choices: [
        "Đậu xe miễn phí cả ngày",
        "Cấm đậu xe mọi lúc",
        "Được phép đậu xe trong khoảng thời gian ngắn giới hạn theo biển báo hoặc chữ sơn trên lề đường"
      ],
      answerText: "Được phép đậu xe trong khoảng thời gian ngắn giới hạn theo biển báo hoặc chữ sơn trên lề đường",
      explanation: "Lề đường màu xanh lá cho phép đậu xe ngắn hạn chỉ trong giới hạn thời gian ghi trên lề hoặc biển báo kế bên (ví dụ: 10, 15 hoặc 30 phút)."
    },
    144: {
      question: "Lề đường sơn màu trắng và lề đường sơn màu vàng được quy định cho mục đích gì?",
      choices: [
        "Màu trắng: dừng nhanh để đón/trả hành khách hoặc bỏ thư; Màu vàng: lên/xuống hành khách hoặc bốc dỡ hàng hóa trong khung giờ niêm yết",
        "Cả hai đều cho phép đậu xe qua đêm",
        "Màu trắng chỉ dành cho xe mô-tô; màu vàng chỉ dành cho taxi"
      ],
      answerText: "Màu trắng: dừng nhanh để đón/trả hành khách hoặc bỏ thư; Màu vàng: lên/xuống hành khách hoặc bốc dỡ hàng hóa trong khung giờ niêm yết",
      explanation: "Lề trắng dùng để đón/trả khách ngay lập tức (không rời khỏi xe), và lề vàng dùng để lên/xuống khách hoặc bốc dỡ hàng trong khung giờ quy định."
    },
    145: {
      question: "Theo luật California, quý vị không được đậu xe trong phạm vi bao nhiêu feet tính từ trụ cứu hỏa?",
      choices: [
        "5 feet",
        "15 feet",
        "30 feet"
      ],
      answerText: "15 feet",
      explanation: "Cấm đậu xe trong phạm vi 15 feet tính từ trụ cứu hỏa trừ khi có tài xế có bằng lái ngồi sẵn trên xe và sẵn sàng di chuyển xe ngay lập tức."
    },
    146: {
      question: "Cách tốt nhất để đậu xe hai bánh (xe đạp gắn máy/xe mô-tô) tại chỗ đậu ven lề đường là gì?",
      choices: [
        "Đậu chắn ngang lối đi bộ qua đường",
        "Đậu trên vỉa hè ngay trước cửa hàng",
        "Đậu theo góc nghiêng với bánh sau chạm lề đường (hoặc trong ô dành riêng cho xe mô-tô) để quý vị dễ dàng chạy thẳng ra đường"
      ],
      answerText: "Đậu theo góc nghiêng với bánh sau chạm lề đường (hoặc trong ô dành riêng cho xe mô-tô) để quý vị dễ dàng chạy thẳng ra đường",
      explanation: "Đưa bánh sau sát lề đường theo góc nghiêng giúp quý vị quan sát rõ dòng xe đang tới và chạy thẳng ra mà không cần đẩy lùi xe ra lòng đường."
    },
    147: {
      question: "Khi đậu xe đạp gắn máy trên đồi hoặc mặt đường dốc, quý vị nên đặt hướng xe như thế nào?",
      choices: [
        "Hướng đầu xe lên dốc để chân chống không bị gập lại làm xe trôi về phía trước",
        "Luôn hướng đầu xe xuống dốc",
        "Đậu trên cát mềm để lốp xe lún xuống"
      ],
      answerText: "Hướng đầu xe lên dốc để chân chống không bị gập lại làm xe trôi về phía trước",
      explanation: "Đậu xe quay đầu xuống dốc khiến trọng lực đẩy xe trôi về phía trước làm gập chân chống nghiêng; hãy luôn hướng bánh trước lên dốc."
    },
    148: {
      question: "Quý vị có được phép đậu xe trượt gắn máy (motorized scooter) trên vỉa hè không?",
      choices: [
        "Có, bất cứ chỗ nào giữa vỉa hè",
        "Chỉ khi đậu sao cho không cản trở lối đi bộ, lối vào tòa nhà hoặc đường dốc lề đường dành cho người khuyết tật (ADA)",
        "Việc đậu xe nơi công cộng bị cấm hoàn toàn"
      ],
      answerText: "Chỉ khi đậu sao cho không cản trở lối đi bộ, lối vào tòa nhà hoặc đường dốc lề đường dành cho người khuyết tật (ADA)",
      explanation: "Luật California cấm để xe trượt gắn máy hoặc xe đạp trên vỉa hè theo cách cản trở lối đi đủ rộng cho người đi bộ hoặc đường dốc cho xe lăn."
    },
    149: {
      question: "Theo Luật Mở rộng Tầm nhìn (Daylighting Law - AB 413) của California, cấm đậu xe trong phạm vi bao nhiêu feet ở phía tiếp cận của lối đi bộ qua đường có kẻ vạch hoặc không kẻ vạch?",
      choices: [
        "5 feet",
        "10 feet",
        "20 feet (hoặc 15 feet nếu có phần lề đường mở rộng)"
      ],
      answerText: "20 feet (hoặc 15 feet nếu có phần lề đường mở rộng)",
      explanation: "Luật Daylighting của California cấm đậu xe trong phạm vi 20 feet tính từ bất kỳ lối đi bộ qua đường nào (15 feet nếu có phần lề mở rộng) để giúp tài xế đang tới nhìn thấy rõ người đi bộ."
    },
    150: {
      question: "Quý vị nên chú ý điều gì về chân chống khi đậu xe trên mặt nhựa đường nóng vào mùa hè?",
      choices: [
        "Chân chống có thể lún xuống mặt nhựa đường mềm và làm đổ xe; hãy đặt một miếng đệm phẳng, cứng dưới chân chống",
        "Chân chống có thể bị đổi màu",
        "Nhiệt độ không ảnh hưởng đến nhựa đường"
      ],
      answerText: "Chân chống có thể lún xuống mặt nhựa đường mềm và làm đổ xe; hãy đặt một miếng đệm phẳng, cứng dưới chân chống",
      explanation: "Thời tiết nóng làm mềm nhựa đường đủ để chân chống hẹp bị lún xuống. Đặt một nắp kim loại phẳng hoặc miếng lót chân chống bên dưới sẽ giúp tránh bị đổ xe."
    },
    151: {
      question: "Trước khi chuyển làn đường, người điều khiển xe hai bánh phải thực hiện chuỗi hành động nào?",
      choices: [
        "Bật xi-nhan, kiểm tra gương chiếu hậu và quay đầu nhìn qua vai (head check) để kiểm tra điểm mù",
        "Đánh lái sang làn kế bên trước rồi mới bật xi-nhan",
        "Chỉ cần nhìn gương chiếu hậu"
      ],
      answerText: "Bật xi-nhan, kiểm tra gương chiếu hậu và quay đầu nhìn qua vai (head check) để kiểm tra điểm mù",
      explanation: "Gương chiếu hậu có điểm mù. Hãy luôn quay đầu nhìn nhanh qua vai để xác nhận làn đường kế bên thông thoáng trước khi chuyển làn."
    },
    152: {
      question: "Việc chạy xen giữa các hàng xe (lane splitting) có hợp pháp tại California không?",
      choices: [
        "Bất hợp pháp trong mọi tình huống tại California",
        "Hợp pháp đối với xe hai bánh tại California khi thực hiện an toàn và có trách nhiệm (mặc dù xe đạp gắn máy chạy chậm nên tránh làm vậy trong dòng xe tốc độ cao)",
        "Chỉ hợp pháp vào các ngày lễ công cộng"
      ],
      answerText: "Hợp pháp đối với xe hai bánh tại California khi thực hiện an toàn và có trách nhiệm (mặc dù xe đạp gắn máy chạy chậm nên tránh làm vậy trong dòng xe tốc độ cao)",
      explanation: "California là tiểu bang đầu tiên chính thức công nhận việc chạy xen làn (lane splitting), nhưng CHP khuyến cáo hết sức thận trọng, giữ mức chênh lệch tốc độ thấp và tôn trọng giới hạn vận hành của xe đạp gắn máy."
    },
    153: {
      question: "Vượt một chiếc ô tô phía trước bằng cách đi chung trong cùng một làn đường có an toàn không?",
      choices: [
        "Có, luôn luôn an toàn",
        "Có, nhưng chỉ ở phía bên phải",
        "Không—rất nguy hiểm vì tài xế ô tô có thể đánh lái vào quý vị; hãy chuyển hoàn toàn sang làn đường kế bên để vượt"
      ],
      answerText: "Không—rất nguy hiểm vì tài xế ô tô có thể đánh lái vào quý vị; hãy chuyển hoàn toàn sang làn đường kế bên để vượt",
      explanation: "Luôn chuyển sang làn đường khác để vượt xe phía trước. Không bao giờ chen vượt một chiếc ô tô đang chạy trong cùng một làn đường."
    },
    154: {
      question: "Khi vượt một phương tiện chạy chậm hơn trên đường hai làn có xe đi ngược chiều, hành vi nào sau đây bị cấm?",
      choices: [
        "Vượt khi có vạch tim đường màu vàng liền nét ở phía làn của quý vị, hoặc gần giao lộ, đỉnh dốc hay khúc cua bị khuất tầm nhìn",
        "Bật đèn xi-nhan trong khi vượt",
        "Vượt ở phía bên trái"
      ],
      answerText: "Vượt khi có vạch tim đường màu vàng liền nét ở phía làn của quý vị, hoặc gần giao lộ, đỉnh dốc hay khúc cua bị khuất tầm nhìn",
      explanation: "Vạch vàng liền nét ở phía làn của quý vị đánh dấu khu vực cấm vượt, và quý vị luôn phải có tầm nhìn rõ ràng, không bị che khuất đối với dòng xe ngược chiều trước khi vượt."
    },
    155: {
      question: "Sau khi vượt một phương tiện khác, khi nào thì an toàn để quay trở lại làn đường ban đầu của quý vị?",
      choices: [
        "Ngay khoảnh khắc bánh trước của quý vị vừa vượt qua cản trước của xe kia",
        "Khi quý vị có thể nhìn thấy rõ cả hai đèn pha của xe vừa vượt trong gương chiếu hậu",
        "Sau khi đã chạy vượt xe đó 1 dặm"
      ],
      answerText: "Khi quý vị có thể nhìn thấy rõ cả hai đèn pha của xe vừa vượt trong gương chiếu hậu",
      explanation: "Nhìn thấy cả hai đèn pha của xe vừa vượt trong gương xác nhận quý vị đã chừa đủ khoảng cách để nhập làn lại an toàn mà không cắt đầu xe đó."
    },
    156: {
      question: "Khi một phương tiện khác đang vượt quý vị ở phía bên trái, vị trí làn đường nào thường an toàn nhất?",
      choices: [
        "Vị trí 1, sát vạch tim đường",
        "Vị trí 3, ở mép ngoài cùng bên phải làn đường",
        "Vị trí 2 (giữa làn đường) để giữ khoảng đệm với cả xe đang vượt ở bên trái lẫn mép đường ở bên phải"
      ],
      answerText: "Vị trí 2 (giữa làn đường) để giữ khoảng đệm với cả xe đang vượt ở bên trái lẫn mép đường ở bên phải",
      explanation: "Chạy ở giữa làn đường khi bị vượt giúp giảm luồng gió tạt từ xe đang vượt và ngăn tài xế kia nhập lại vào làn của quý vị quá sớm."
    },
    157: {
      question: "Sự khác biệt giữa vạch tim đường màu vàng đứt nét và vạch tim đường màu vàng kép liền nét là gì?",
      choices: [
        "Vàng đứt nét: được phép vượt khi an toàn; Vàng kép liền nét: cấm vượt và cấm lấn qua (trừ khi rẽ trái vào lối xe vào nhà hoặc đường tư nhân)",
        "Vàng đứt nét nghiêm cấm vượt xe",
        "Cả hai đều cấm rẽ trái vào lối xe vào nhà"
      ],
      answerText: "Vàng đứt nét: được phép vượt khi an toàn; Vàng kép liền nét: cấm vượt và cấm lấn qua (trừ khi rẽ trái vào lối xe vào nhà hoặc đường tư nhân)",
      explanation: "Vạch màu vàng phân cách hai chiều xe ngược nhau. Vạch vàng kép liền nét nghiêm cấm băng qua để vượt xe."
    },
    158: {
      question: "Tại sao người lái xe đạp gắn máy (moped) phải đặc biệt thận trọng trước khi cố vượt một phương tiện khác?",
      choices: [
        "Vì đèn xi-nhan của xe đạp gắn máy quá sáng",
        "Vì xe đạp gắn máy có tốc độ tối đa giới hạn (30 dặm/giờ) và khả năng tăng tốc khiêm tốn, đòi hỏi nhiều thời gian và quãng đường hơn ở làn ngược chiều",
        "Vì xe đạp gắn máy bị luật cấm vượt mọi phương tiện"
      ],
      answerText: "Vì xe đạp gắn máy có tốc độ tối đa giới hạn (30 dặm/giờ) và khả năng tăng tốc khiêm tốn, đòi hỏi nhiều thời gian và quãng đường hơn ở làn ngược chiều",
      explanation: "Công suất hạn chế của xe đạp gắn máy đồng nghĩa với việc vượt xe tốn nhiều thời gian và khoảng trống hơn đáng kể so với xe mô-tô cỡ lớn."
    },
    159: {
      question: "Quý vị có được phép chạy trên lề đường (shoulder) để vượt dòng xe đang dừng hoặc chạy chậm không?",
      choices: [
        "Có, nếu bật đèn báo nguy hiểm",
        "Có, đối với tất cả các loại xe đạp gắn máy",
        "Không, chạy trên lề đường để vượt là bất hợp pháp (lề đường chỉ dành cho việc dừng khẩn cấp)"
      ],
      answerText: "Không, chạy trên lề đường để vượt là bất hợp pháp (lề đường chỉ dành cho việc dừng khẩn cấp)",
      explanation: "Vượt xe trên lề đường là bất hợp pháp, và lề đường thường tích tụ mảnh kính vỡ, đinh và sỏi rời dễ gây nổ lốp hoặc tai nạn."
    },
    160: {
      question: "Quý vị nên xử lý như thế nào khi đi vào làn đường nhập làn (merging lane)?",
      choices: [
        "Quan sát dòng xe phía trước từ sớm, điều chỉnh tốc độ cho phù hợp với dòng xe và nhập làn êm ái vào một khoảng trống an toàn",
        "Luôn dừng hẳn trong làn nhập làn ngay cả khi không có xe nào tới",
        "Không bật xi-nhan và ép xe khác để nhập vào"
      ],
      answerText: "Quan sát dòng xe phía trước từ sớm, điều chỉnh tốc độ cho phù hợp với dòng xe và nhập làn êm ái vào một khoảng trống an toàn",
      explanation: "Điều chỉnh tốc độ khớp với dòng xe trên làn chính và bật xi-nhan sớm giúp quý vị nhập làn an toàn và dễ đoán."
    },
    161: {
      question: "Đội hình an toàn nhất cho một nhóm xe hai bánh khi chạy trên đường thẳng là gì?",
      choices: [
        "Đội hình chạy song song hàng ngang",
        "Đội hình so le (staggered formation)",
        "Đội hình một hàng dọc bám sát đuôi nhau"
      ],
      answerText: "Đội hình so le (staggered formation)",
      explanation: "Đội hình so le mang lại cho mỗi người lái khoảng đệm an toàn ở hai bên, phía trước và phía sau đồng thời vẫn giữ được tầm nhìn thoáng về phía trước."
    },
    162: {
      question: "Trong đội hình so le, người dẫn đầu nên chạy ở đâu và các thành viên cần giữ khoảng cách như thế nào?",
      choices: [
        "Người dẫn đầu ở vị trí ngoài cùng bên phải với khoảng cách 0,5 giây",
        "Người dẫn đầu ở giữa làn đường với khoảng cách 5 giây",
        "Người dẫn đầu ở vị trí bên trái (1), người tiếp theo ở vị trí bên phải (3), giữ ít nhất 2 giây sau người đi thẳng phía trước và 1 giây sau người đi so le"
      ],
      answerText: "Người dẫn đầu ở vị trí bên trái (1), người tiếp theo ở vị trí bên phải (3), giữ ít nhất 2 giây sau người đi thẳng phía trước và 1 giây sau người đi so le",
      explanation: "Đội hình so le duy trì khoảng cách theo sau 2 giây với người đi cùng vệt bánh và khoảng đệm 1 giây với người đi so le phía trước."
    },
    163: {
      question: "Khi một nhóm lái xe đi vào khúc cua hoặc đoạn đường hẹp, họ nên chuyển sang đội hình nào?",
      choices: [
        "Đội hình một hàng dọc (single-file)",
        "Đội hình song song hàng ngang",
        "Vượt lẫn nhau ngay trong khúc cua"
      ],
      answerText: "Đội hình một hàng dọc (single-file)",
      explanation: "Chuyển sang một hàng dọc khi vào cua, rẽ hoặc gặp mặt đường xấu cho phép mỗi người lái chọn quỹ đạo an toàn nhất qua khúc cua."
    },
    164: {
      question: "Luật California yêu cầu trang bị gì trên xe đạp gắn máy (moped) hoặc xe mô-tô để được chở hành khách?",
      choices: [
        "Mái che nắng",
        "Yên riêng cho hành khách, chỗ để chân cho hành khách và mũ bảo hiểm đạt chuẩn U.S. DOT cho hành khách",
        "Không cần chỗ để chân nếu hành khách có chân dài"
      ],
      answerText: "Yên riêng cho hành khách, chỗ để chân cho hành khách và mũ bảo hiểm đạt chuẩn U.S. DOT cho hành khách",
      explanation: "Quý vị không được chở hành khách trừ khi xe được trang bị yên và chỗ để chân cho hành khách, đồng thời hành khách phải đội mũ bảo hiểm U.S. DOT."
    },
    165: {
      question: "Hành khách nên ngồi và nghiêng người như thế nào khi xe hai bánh chạy qua khúc cua?",
      choices: [
        "Nghiêng ngược hướng với người lái để giữ đối trọng",
        "Dịch chuyển trọng lượng qua lại liên tục trong suốt khúc cua",
        "Ngồi sát người lái, bám chắc vào eo/hông người lái hoặc tay nắm, và nghiêng cùng hướng với người lái"
      ],
      answerText: "Ngồi sát người lái, bám chắc vào eo/hông người lái hoặc tay nắm, và nghiêng cùng hướng với người lái",
      explanation: "Hành khách nên di chuyển đồng nhất với người lái, nhìn qua vai phía trong của người lái khi vào cua và luôn giữ cả hai chân trên chỗ để chân."
    },
    166: {
      question: "Việc chở hành khách hoặc hàng hóa ảnh hưởng như thế nào đến khả năng điều khiển của xe đạp gắn máy?",
      choices: [
        "Làm tăng quãng đường dừng, chậm khả năng tăng tốc và nâng đầu xe lên, đòi hỏi thêm khoảng cách phanh và điều chỉnh lốp/hệ thống treo phù hợp",
        "Làm rút ngắn quãng đường dừng",
        "Không ảnh hưởng gì đến việc điều khiển xe"
      ],
      answerText: "Làm tăng quãng đường dừng, chậm khả năng tăng tốc và nâng đầu xe lên, đòi hỏi thêm khoảng cách phanh và điều chỉnh lốp/hệ thống treo phù hợp",
      explanation: "Trọng lượng tăng thêm ảnh hưởng trực tiếp đến quãng đường phanh, khả năng tăng tốc và trọng tâm của xe."
    },
    167: {
      question: "Người giữ giấy phép tập lái Hạng M2 có được chở hành khách không?",
      choices: [
        "Có, nếu hành khách có giấy phép Hạng M1 hoặc M2",
        "Không, người giữ giấy phép tập lái bị nghiêm cấm chở hành khách",
        "Có, nhưng chỉ vào ban ngày"
      ],
      answerText: "Không, người giữ giấy phép tập lái bị nghiêm cấm chở hành khách",
      explanation: "Cấm chở hành khách là một trong những hạn chế chính đối với giấy phép tập lái xe mô-tô/Hạng M2 của California."
    },
    168: {
      question: "Cách an toàn nhất để chở hàng hóa trên xe đạp gắn máy (moped) là gì?",
      choices: [
        "Treo túi xách lên cả hai bên tay lái",
        "Chất đồ cao ở phía trước cho đến khi che khuất đồng hồ tốc độ",
        "Buộc chặt hàng hóa, đặt trọng lượng thấp và gần trọng tâm xe (ngay trên hoặc phía trước trục bánh sau) và cân bằng đều hai bên trái phải"
      ],
      answerText: "Buộc chặt hàng hóa, đặt trọng lượng thấp và gần trọng tâm xe (ngay trên hoặc phía trước trục bánh sau) và cân bằng đều hai bên trái phải",
      explanation: "Treo túi lên tay lái làm cản trở việc điều khiển và dây đeo có thể cuốn vào bánh xe. Luôn giữ hàng hóa thấp, cân bằng và buộc chắc chắn."
    },
    169: {
      question: "Người lái ít kinh nghiệm nhất nên được xếp ở vị trí nào trong nhóm lái xe?",
      choices: [
        "Ngay phía sau người dẫn đầu (vị trí thứ hai) để họ không phải chạy nhanh đuổi kịp và người dẫn đầu có thể quan sát họ",
        "Ở vị trí cuối cùng của nhóm",
        "Làm người dẫn đầu phía trước"
      ],
      answerText: "Ngay phía sau người dẫn đầu (vị trí thứ hai) để họ không phải chạy nhanh đuổi kịp và người dẫn đầu có thể quan sát họ",
      explanation: "Xếp người ít kinh nghiệm nhất ngay sau người dẫn đầu giúp cả nhóm duy trì tốc độ thoải mái và an toàn."
    },
    170: {
      question: "Quy mô tối đa được khuyến nghị cho một nhóm xe hai bánh đi cùng nhau là bao nhiêu?",
      choices: [
        "20 người lái",
        "4 đến 5 người lái (nhóm lớn hơn nên tách thành các nhóm nhỏ hơn)",
        "50 người lái"
      ],
      answerText: "4 đến 5 người lái (nhóm lớn hơn nên tách thành các nhóm nhỏ hơn)",
      explanation: "Giữ nhóm ở mức 4–5 người lái giúp đội hình không bị kéo dài quá mức và tránh bị tách rời tại các đèn giao thông hoặc giao lộ."
    },
    171: {
      question: "Người điều khiển xe hai bánh cần áp dụng biện pháp phòng ngừa tốc độ nào khi lái xe vào ban đêm?",
      choices: [
        "Giảm tốc độ để quý vị không chạy vượt quá tầm chiếu sáng của đèn pha",
        "Chạy nhanh hơn để sớm về đến nhà",
        "Chạy đúng cùng tốc độ như ban ngày"
      ],
      answerText: "Giảm tốc độ để quý vị không chạy vượt quá tầm chiếu sáng của đèn pha",
      explanation: "Nếu quý vị chạy nhanh hơn khoảng cách được đèn pha chiếu sáng, quý vị sẽ không thể dừng kịp khi gặp chướng ngại vật trong bóng tối."
    },
    172: {
      question: "Khi lái xe vào ban đêm, quý vị phải hạ đèn pha (chiếu xa) xuống đèn cốt (chiếu gần) trong phạm vi bao nhiêu feet khi gặp xe đi ngược chiều?",
      choices: [
        "100 feet",
        "500 feet (và trong phạm vi 300 feet khi chạy theo sau một phương tiện khác)",
        "1.000 feet"
      ],
      answerText: "500 feet (và trong phạm vi 300 feet khi chạy theo sau một phương tiện khác)",
      explanation: "Luật California yêu cầu hạ đèn pha xuống đèn cốt trong phạm vi 500 feet khi gặp xe đi ngược chiều và trong phạm vi 300 feet khi chạy sau xe khác."
    },
    173: {
      question: "Quý vị nên sử dụng chế độ đèn pha nào khi lái xe trong sương mù dày đặc?",
      choices: [
        "Bật đèn chiếu xa (high beams) hết công suất",
        "Tắt toàn bộ đèn pha",
        "Bật đèn chiếu gần (low beams) đồng thời giảm tốc độ đáng kể"
      ],
      answerText: "Bật đèn chiếu gần (low beams) đồng thời giảm tốc độ đáng kể",
      explanation: "Đèn chiếu xa phản xạ từ các hạt sương mù dội ngược vào mắt quý vị, làm tầm nhìn tệ hơn. Luôn sử dụng đèn chiếu gần trong sương mù."
    },
    174: {
      question: "Ngoài ban đêm, luật California yêu cầu bật đèn pha vào những lúc nào nữa?",
      choices: [
        "Bất cứ khi nào điều kiện thời tiết buộc phải dùng cần gạt nước liên tục, hoặc khi tầm nhìn dưới 1.000 feet",
        "Chỉ vào các ngày thứ Hai và thứ Sáu",
        "Chỉ khi đi bên trong các đường hầm có đèn sáng"
      ],
      answerText: "Bất cứ khi nào điều kiện thời tiết buộc phải dùng cần gạt nước liên tục, hoặc khi tầm nhìn dưới 1.000 feet",
      explanation: "Luật California yêu cầu bật đèn pha từ 30 phút sau khi mặt trời lặn đến 30 phút trước khi mặt trời mọc, và bất cứ khi nào có mưa, sương mù hoặc tầm nhìn kém (< 1.000 feet) (và người đi xe hai bánh nên bật đèn pha mọi lúc)."
    },
    175: {
      question: "Làm thế nào quý vị có thể phát hiện ổ gà hoặc chướng ngại vật trên đường tốt hơn vào ban đêm khi đang đi sau một chiếc ô tô?",
      choices: [
        "Nhìn chằm chằm trực tiếp vào đèn hậu màu đỏ của ô tô",
        "Tận dụng ánh đèn pha của ô tô phía trước để soi đường và quan sát đèn hậu của nó xem có bị nảy lên khi đi qua gờ hoặc ổ gà hay không",
        "Tắt đèn pha của xe mình"
      ],
      answerText: "Tận dụng ánh đèn pha của ô tô phía trước để soi đường và quan sát đèn hậu của nó xem có bị nảy lên khi đi qua gờ hoặc ổ gà hay không",
      explanation: "Đèn pha của ô tô sáng hơn nhiều so với xe đạp gắn máy. Quan sát mặt đường được chiếu sáng phía trước và chuyển động đèn hậu của ô tô giúp cảnh báo sớm mặt đường gồ ghề."
    },
    176: {
      question: "Quý vị nên xử lý như thế nào khi gặp gió tạt ngang mạnh lúc đang lái xe?",
      choices: [
        "Lái bằng một tay và để tay lái tự trôi theo gió",
        "Tăng ga lên tốc độ tối đa",
        "Giảm tốc độ, giữ chặt tay lái nhưng vẫn thả lỏng cơ tay và nghiêng nhẹ về phía ngược chiều gió để giữ xe trong làn đường"
      ],
      answerText: "Giảm tốc độ, giữ chặt tay lái nhưng vẫn thả lỏng cơ tay và nghiêng nhẹ về phía ngược chiều gió để giữ xe trong làn đường",
      explanation: "Gió tạt ngang có thể ập đến bất ngờ khi đi ngang xe tải lớn hoặc qua cầu. Nghiêng nhẹ người ngược hướng gió giúp giữ xe đi thẳng."
    },
    177: {
      question: "Lái xe trong thời tiết lạnh gây ra rủi ro gì cho người đi xe hai bánh?",
      choices: [
        "Gió lạnh nhanh chóng làm hạ thân nhiệt (hypothermia) và gây tê cóng tay chân, làm suy giảm khả năng phanh và điều khiển ga; hãy mặc nhiều lớp quần áo chắn gió",
        "Làm tăng độ bám đường của lốp cao hơn mức bình thường",
        "Giúp xe chạy nhanh hơn"
      ],
      answerText: "Gió lạnh nhanh chóng làm hạ thân nhiệt (hypothermia) và gây tê cóng tay chân, làm suy giảm khả năng phanh và điều khiển ga; hãy mặc nhiều lớp quần áo chắn gió",
      explanation: "Ngay cả ở tốc độ 30 dặm/giờ (mph), gió lạnh khiến không khí có cảm giác lạnh hơn nhiều so với nhiệt độ thực tế. Trang phục chắn gió nhiều lớp và găng tay ấm là rất cần thiết."
    },
    178: {
      question: "Quý vị nên làm gì khi lái xe lúc hoàng hôn có ánh nắng chói gắt?",
      choices: [
        "Nhắm mắt lại trong chốc lát khi đang lái",
        "Giảm tốc độ, đeo kính râm hoặc dùng kính chắn màu tối (chỉ khi trời còn nắng) và đề phòng những tài xế có thể không nhìn thấy quý vị vì bị chói nắng",
        "Tăng tốc để vượt qua thật nhanh"
      ],
      answerText: "Giảm tốc độ, đeo kính râm hoặc dùng kính chắn màu tối (chỉ khi trời còn nắng) và đề phòng những tài xế có thể không nhìn thấy quý vị vì bị chói nắng",
      explanation: "Khi mặt trời thấp ở phía sau lưng quý vị, các tài xế đi ngược chiều sẽ bị chói mắt và có thể hoàn toàn không nhìn thấy quý vị. Hãy cảnh giác cao độ và giảm tốc độ."
    },
    179: {
      question: "Sau khi chạy qua một vũng nước đọng nông trong hoặc sau cơn mưa lớn, quý vị nên làm gì ngay lập tức?",
      choices: [
        "Vặn ga tăng tốc hết cỡ",
        "Tắt động cơ",
        "Rà phanh nhẹ nhàng để làm khô má phanh và đĩa phanh nhằm khôi phục hoàn toàn lực phanh"
      ],
      answerText: "Rà phanh nhẹ nhàng để làm khô má phanh và đĩa phanh nhằm khôi phục hoàn toàn lực phanh",
      explanation: "Má phanh bị ướt sẽ tạm thời giảm lực phanh. Rà nhẹ phanh tạo ra nhiệt giúp làm khô hơi ẩm trên bề mặt phanh."
    },
    180: {
      question: "Nên dán băng phản quang hoặc mặc áo phản quang ở vị trí nào để tối đa hóa khả năng được nhìn thấy vào ban đêm?",
      choices: [
        "Trên mũ bảo hiểm, tay áo/lưng áo khoác, và hai bên hông cũng như phía sau xe",
        "Bên dưới gầm khung xe ở chỗ khuất tầm nhìn",
        "Chỉ ở dưới đế giày của quý vị"
      ],
      answerText: "Trên mũ bảo hiểm, tay áo/lưng áo khoác, và hai bên hông cũng như phía sau xe",
      explanation: "Đặt vật liệu phản quang xung quanh trang phục và xe giúp phản chiếu ánh đèn pha từ các phương tiện khác từ mọi góc độ, giúp quý vị được nhìn thấy từ khoảng cách xa hơn nhiều."
    },
    181: {
      question: "Nếu lốp trước hoặc lốp sau đột ngột bị xẹp hoặc nổ khi đang lái xe, quý vị nên làm gì trước tiên?",
      choices: [
        "Bóp phanh thật mạnh vào bánh xe bị xẹp",
        "Giữ chặt tay lái, giữ xe đi thẳng, từ từ nhả ga để xe giảm tốc theo quán tính và phanh nhẹ bánh xe còn tốt để tấp vào lề",
        "Đánh lái gắt sang trái và phải"
      ],
      answerText: "Giữ chặt tay lái, giữ xe đi thẳng, từ từ nhả ga để xe giảm tốc theo quán tính và phanh nhẹ bánh xe còn tốt để tấp vào lề",
      explanation: "Phanh gấp bánh bị xẹp có thể làm tuột lốp khỏi vành và gây tai nạn. Hãy giữ chắc tay lái, giữ thẳng xe và giảm tốc từ từ bằng phanh của bánh không bị hỏng."
    },
    182: {
      question: "Nếu tay ga bị kẹt mở và xe cứ tiếp tục tăng tốc, quý vị nên làm gì?",
      choices: [
        "Nhảy ra khỏi xe ngay lập tức",
        "Nhấn giữ còi và tiếp tục chạy",
        "Sử dụng công tắc ngắt động cơ (engine cut-off switch) hoặc tắt khóa điện trong khi bóp phanh để tấp xe vào lề an toàn"
      ],
      answerText: "Sử dụng công tắc ngắt động cơ (engine cut-off switch) hoặc tắt khóa điện trong khi bóp phanh để tấp xe vào lề an toàn",
      explanation: "Bật công tắc ngắt động cơ (và bóp côn nếu xe có côn) sẽ lập tức ngắt lực kéo để quý vị có thể phanh và tấp vào lề an toàn."
    },
    183: {
      question: "Quý vị nên phản ứng như thế nào nếu tay lái đột nhiên bị rung lắc dữ dội (wobble) khi đang chạy?",
      choices: [
        "Giữ chắc tay lái nhưng không gồng chống lại độ rung, từ từ nhả ga (không phanh gấp) và hơi dồn trọng lượng cơ thể về phía trước",
        "Tăng ga nhanh hơn để cố thoát khỏi tình trạng rung lắc",
        "Buông cả hai tay khỏi tay lái"
      ],
      answerText: "Giữ chắc tay lái nhưng không gồng chống lại độ rung, từ từ nhả ga (không phanh gấp) và hơi dồn trọng lượng cơ thể về phía trước",
      explanation: "Tăng tốc hoặc phanh gấp khi xe đang rung lắc sẽ làm tình trạng tệ hơn. Hãy từ từ nhả ga và tấp vào lề an toàn để kiểm tra xe."
    },
    184: {
      question: "Kỹ thuật an toàn nhất khi một con chó chạy ra đuổi theo xe của quý vị lúc đang lái là gì?",
      choices: [
        "Đá vào con chó trong khi nghiêng xe",
        "Giảm tốc độ nhẹ khi tiến lại gần, sau đó tăng ga vượt qua để làm lệch nhịp đón đầu của con chó",
        "Đánh lái ngay sang làn ngược chiều mà không cần quan sát"
      ],
      answerText: "Giảm tốc độ nhẹ khi tiến lại gần, sau đó tăng ga vượt qua để làm lệch nhịp đón đầu của con chó",
      explanation: "Chó thường ước lượng tốc độ của quý vị để chạy đón đầu. Giảm tốc rồi tăng ga sẽ làm thay đổi thời điểm dự đoán của nó, giúp quý vị vượt qua an toàn mà không mất thăng bằng."
    },
    185: {
      question: "Khi quý vị phải đánh lái đột ngột (swerve) để tránh chướng ngại vật và không thể dừng kịp, quy trình đúng là gì?",
      choices: [
        "Phanh thật mạnh đồng thời đánh lái tránh cùng một lúc",
        "Nhắm mắt lại và cầu mong điều tốt đẹp",
        "Tách riêng việc phanh và đánh lái: phanh trước rồi nhả phanh trước khi đánh lái, hoặc đánh lái tránh trước rồi mới phanh"
      ],
      answerText: "Tách riêng việc phanh và đánh lái: phanh trước rồi nhả phanh trước khi đánh lái, hoặc đánh lái tránh trước rồi mới phanh",
      explanation: "Phanh gấp trong khi đánh lái làm quá tải độ bám của lốp và gây trượt ngã ngay lập tức. Luôn thực hiện phanh và đánh lái tách biệt nhau."
    },
    186: {
      question: "Quý vị nên làm gì nếu dây xích truyền động bị đứt hoặc tuột khi đang lái xe?",
      choices: [
        "Nhả ga và phanh êm ái để tấp vào lề đường an toàn (đồng thời cảnh giác trường hợp dây xích làm kẹt cứng bánh sau)",
        "Vặn hết tay ga",
        "Cúi xuống nắm lấy dây xích khi xe đang chạy"
      ],
      answerText: "Nhả ga và phanh êm ái để tấp vào lề đường an toàn (đồng thời cảnh giác trường hợp dây xích làm kẹt cứng bánh sau)",
      explanation: "Dây xích bị đứt hoặc tuột làm mất lực truyền động và có thể làm kẹt bánh sau. Hãy giữ bình tĩnh, nhả ga và phanh êm ái để tấp vào lề."
    },
    187: {
      question: "Quý vị nên làm gì nếu đèn pha đột ngột bị tắt khi đang lái xe vào ban đêm?",
      choices: [
        "Tiếp tục lái suốt quãng đường về nhà mà không có đèn pha",
        "Bật đèn xi-nhan/đèn báo nguy hiểm (nếu có), tận dụng đèn đường hoặc ánh đèn của xe gần đó để định hướng, giảm tốc độ và tấp vào lề đường an toàn ngay lập tức",
        "Tăng tốc để đến nơi nhanh hơn"
      ],
      answerText: "Bật đèn xi-nhan/đèn báo nguy hiểm (nếu có), tận dụng đèn đường hoặc ánh đèn của xe gần đó để định hướng, giảm tốc độ và tấp vào lề đường an toàn ngay lập tức",
      explanation: "Lái xe không có đèn pha vào ban đêm vừa bất hợp pháp vừa cực kỳ nguy hiểm. Hãy tấp xe khỏi lòng đường vào vị trí an toàn ngay lập tức."
    },
    188: {
      question: "Khi đi ngang qua hiện trường một vụ tai nạn giao thông mà quý vị không liên quan, quý vị nên làm gì?",
      choices: [
        "Chạy chậm lại để nhìn ngó và chụp ảnh (rubbernecking)",
        "Chạy vào bên trong khu vực phong tỏa của cảnh sát",
        "Tập trung vào việc lái xe của mình, tuân theo hướng dẫn của cảnh sát và đi qua êm ái mà không đi chậm làm cản trở giao thông"
      ],
      answerText: "Tập trung vào việc lái xe của mình, tuân theo hướng dẫn của cảnh sát và đi qua êm ái mà không đi chậm làm cản trở giao thông",
      explanation: "Việc chậm lại để nhìn ngó (rubbernecking) gây ra các vụ va chạm thứ cấp và làm chậm trễ lực lượng cứu hộ tiếp cận hiện trường."
    },
    189: {
      question: "Nếu quý vị bắt gặp một người đi xe hai bánh bị bất tỉnh nằm trên đường sau tai nạn, điều gì quý vị TUYỆT ĐỐI KHÔNG ĐƯỢC làm trừ khi có mối nguy hiểm đe dọa tính mạng ngay lập tức (như cháy nổ)?",
      choices: [
        "Tuyệt đối không tự ý tháo mũ bảo hiểm của nạn nhân, vì điều đó có thể làm nặng thêm chấn thương cổ hoặc tủy sống",
        "Không bao giờ gọi 911",
        "Không bao giờ cảnh báo xe đang lao tới"
      ],
      answerText: "Tuyệt đối không tự ý tháo mũ bảo hiểm của nạn nhân, vì điều đó có thể làm nặng thêm chấn thương cổ hoặc tủy sống",
      explanation: "Hãy để việc tháo mũ bảo hiểm cho nhân viên y tế cấp cứu được đào tạo (EMT/paramedics) nhằm tránh gây liệt do chấn thương cột sống cổ."
    },
    190: {
      question: "Quý vị nên làm gì khi lái xe vào ban đêm tại khu vực có động vật hoang dã có thể băng qua đường?",
      choices: [
        "Tăng tốc và giữ nguyên đèn chiếu xa ngay cả khi có xe đi ngược chiều",
        "Giảm tốc độ, quan sát ven đường tìm ánh phản chiếu từ mắt động vật và nhớ rằng động vật hiếm khi đi một mình",
        "Luôn đánh lái lao ra lề đường để tránh bất kỳ con vật nhỏ nào"
      ],
      answerText: "Giảm tốc độ, quan sát ven đường tìm ánh phản chiếu từ mắt động vật và nhớ rằng động vật hiếm khi đi một mình",
      explanation: "Động vật hoang dã như hươu nai thường đi theo bầy—nếu quý vị thấy một con băng qua đường, hãy giảm tốc độ và đề phòng những con khác chạy theo sau."
    },
    191: {
      question: "Sau một vụ va chạm giao thông tại California có thương tích, tử vong hoặc thiệt hại tài sản vượt quá 1.000 đô la, quý vị phải nộp Báo cáo Tai nạn Giao thông (SR-1) cho DMV trong vòng bao nhiêu ngày?",
      choices: [
        "Trong vòng 10 ngày",
        "Trong vòng 30 ngày",
        "Trong vòng 60 ngày"
      ],
      answerText: "Trong vòng 10 ngày",
      explanation: "Luật California yêu cầu nộp mẫu đơn SR-1 cho DMV trong vòng 10 ngày, bất kể ai là người có lỗi và ngay cả khi cảnh sát đã lập biên bản tại hiện trường."
    },
    192: {
      question: "Điều gì sẽ xảy ra nếu quý vị không nộp báo cáo SR-1 cho DMV sau một vụ va chạm thuộc diện phải báo cáo có thương tích hoặc tử vong?",
      choices: [
        "Không bị phạt gì cả",
        "DMV sẽ đình chỉ giấy phép lái xe của quý vị",
        "Quý vị được giảm giá khi gia hạn giấy phép lái xe"
      ],
      answerText: "DMV sẽ đình chỉ giấy phép lái xe của quý vị",
      explanation: "Không nộp mẫu SR-1—hoặc không có bảo hiểm tại thời điểm xảy ra tai nạn phải báo cáo—sẽ dẫn đến việc DMV đình chỉ giấy phép lái xe."
    },
    193: {
      question: "Quý vị phải xuất trình những giấy tờ nào cho cảnh sát nếu bị dừng xe khi đang lái xe đạp gắn máy (moped)?",
      choices: [
        "Chỉ thẻ sinh viên",
        "Chỉ bản sao hóa đơn điện nước",
        "Giấy phép lái xe hợp lệ (Hạng M1/M2), giấy đăng ký xe và bằng chứng bảo hiểm (trách nhiệm tài chính)"
      ],
      answerText: "Giấy phép lái xe hợp lệ (Hạng M1/M2), giấy đăng ký xe và bằng chứng bảo hiểm (trách nhiệm tài chính)",
      explanation: "Người lái xe đạp gắn máy phải mang theo giấy phép Hạng M1 hoặc M2 hợp lệ, giấy đăng ký xe đạp gắn máy và bằng chứng trách nhiệm tài chính (bảo hiểm) bất cứ khi nào lái trên đường công cộng."
    },
    194: {
      question: "Nếu quý vị chuyển đến địa chỉ mới tại California, quý vị phải thông báo cho DMV trong vòng bao nhiêu ngày?",
      choices: [
        "Trong vòng 10 ngày",
        "Trong vòng 90 ngày",
        "Trong vòng 1 năm"
      ],
      answerText: "Trong vòng 10 ngày",
      explanation: "Luật California yêu cầu thông báo cho DMV về việc thay đổi địa chỉ trong vòng 10 ngày kể từ khi chuyển nhà."
    },
    195: {
      question: "Theo Hệ thống Xử lý Người Lái xe Cẩu thả (NOTS) của DMV, tích lũy bao nhiêu điểm trong vòng 12 tháng có thể dẫn đến việc bị đình chỉ giấy phép lái xe?",
      choices: [
        "2 điểm",
        "4 điểm (hoặc 6 điểm trong 24 tháng, hoặc 8 điểm trong 36 tháng)",
        "10 điểm"
      ],
      answerText: "4 điểm (hoặc 6 điểm trong 24 tháng, hoặc 8 điểm trong 36 tháng)",
      explanation: "Tích lũy 4 điểm trong 12 tháng, 6 điểm trong 24 tháng hoặc 8 điểm trong 36 tháng sẽ khiến quý vị bị xếp vào diện người lái xe cẩu thả và bị đình chỉ giấy phép lái xe."
    },
    196: {
      question: "Hành vi vi phạm nào sau đây lập tức cộng thêm 2 điểm vào hồ sơ lái xe DMV California của quý vị?",
      choices: [
        "Chạy quá tốc độ nhẹ",
        "Quên bật đèn xi-nhan",
        "Lái xe khi say rượu/chất kích thích (DUI) hoặc gây tai nạn rồi bỏ trốn (hit-and-run)"
      ],
      answerText: "Lái xe khi say rượu/chất kích thích (DUI) hoặc gây tai nạn rồi bỏ trốn (hit-and-run)",
      explanation: "Các vi phạm nghiêm trọng như DUI, lái xe liều lĩnh và gây tai nạn rồi bỏ trốn đều bị tính 2 điểm vào hồ sơ lái xe DMV của quý vị."
    },
    197: {
      question: "Khi quý vị bán hoặc chuyển nhượng quyền sở hữu một chiếc xe đạp gắn máy đã đăng ký, quý vị phải nộp Thông báo Chuyển nhượng và Miễn trừ Trách nhiệm (NRL) cho DMV trong vòng bao nhiêu ngày?",
      choices: [
        "Trong vòng 5 ngày",
        "Trong vòng 30 ngày",
        "Trong vòng 6 tháng"
      ],
      answerText: "Trong vòng 5 ngày",
      explanation: "Người bán phải thông báo cho DMV trong vòng 5 ngày bằng mẫu NRL để được miễn trừ trách nhiệm đối với các vé phạt hoặc tai nạn trong tương lai."
    },
    198: {
      question: "Việc sử dụng điện thoại di động cầm tay khi đang lái xe đạp gắn máy, xe đạp điện hoặc xe trượt gắn máy có bất hợp pháp không?",
      choices: [
        "Không, nếu chạy dưới 20 dặm/giờ (mph)",
        "Có, cầm và thao tác điện thoại di động khi đang lái xe là bất hợp pháp (và người lái dưới 18 tuổi không được dùng điện thoại ngay cả chế độ rảnh tay)",
        "Không, nếu chỉ gửi một tin nhắn ngắn"
      ],
      answerText: "Có, cầm và thao tác điện thoại di động khi đang lái xe là bất hợp pháp (và người lái dưới 18 tuổi không được dùng điện thoại ngay cả chế độ rảnh tay)",
      explanation: "Luật California cấm sử dụng điện thoại cầm tay khi đang điều khiển phương tiện, và người lái dưới 18 tuổi không được dùng điện thoại ngay cả ở chế độ rảnh tay trừ trường hợp gọi khẩn cấp 911."
    },
    199: {
      question: "Nếu giấy phép lái xe Hạng M2 của quý vị đang bị đình chỉ, quý vị có còn được phép lái xe đạp gắn máy trên đường công cộng không?",
      choices: [
        "Có, nhưng chỉ để đi làm hoặc đi học",
        "Có, nếu quý vị giữ tốc độ dưới 15 dặm/giờ (mph)",
        "Không, điều khiển xe cơ giới khi giấy phép bị đình chỉ hoặc thu hồi là tội hình sự, bị phạt tiền, phạt tù và tịch thu xe"
      ],
      answerText: "Không, điều khiển xe cơ giới khi giấy phép bị đình chỉ hoặc thu hồi là tội hình sự, bị phạt tiền, phạt tù và tịch thu xe",
      explanation: "Điều khiển bất kỳ phương tiện cơ giới nào đòi hỏi giấy phép lái xe trong khi giấy phép đang bị đình chỉ hoặc thu hồi là hành vi nghiêm cấm theo pháp luật."
    },
    200: {
      question: "Nguyên tắc bao quát quan trọng nhất để điều khiển xe Hạng M2 (xe đạp gắn máy hoặc xe đạp điện) an toàn trên đường công cộng là gì?",
      choices: [
        "Luôn đội mũ bảo hiểm, giúp người khác dễ nhìn thấy mình, tuân thủ giới hạn tốc độ và luật giao thông, đồng thời dự đoán sớm các mối nguy hiểm (lái xe phòng thủ)",
        "Chạy nhanh hết mức có thể để luôn đi trước ô tô",
        "Trông cậy vào việc các tài xế ô tô sẽ luôn chú ý và nhường đường cho quý vị"
      ],
      answerText: "Luôn đội mũ bảo hiểm, giúp người khác dễ nhìn thấy mình, tuân thủ giới hạn tốc độ và luật giao thông, đồng thời dự đoán sớm các mối nguy hiểm (lái xe phòng thủ)",
      explanation: "Lái xe phòng thủ, trang bị đồ bảo hộ đúng cách, đảm bảo khả năng được nhìn thấy và tuân thủ nghiêm ngặt luật giao thông là chìa khóa giúp giảm nguy cơ tai nạn."
    }
  };
  if (typeof window.registerQuestionTranslations === 'function') {
    window.registerQuestionTranslations('m2', 'vi', data);
  } else {
    window.QUESTION_I18N = window.QUESTION_I18N || {};
    window.QUESTION_I18N['m2'] = window.QUESTION_I18N['m2'] || {};
    Object.keys(data).forEach(function (id) {
      window.QUESTION_I18N['m2'][id] = window.QUESTION_I18N['m2'][id] || {};
      window.QUESTION_I18N['m2'][id]['vi'] = data[id];
    });
  }
})();
