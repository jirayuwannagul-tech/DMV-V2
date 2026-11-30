(function () {
  'use strict';

  var data = {
    title: 'Sổ Tay Người Lái Xe Hạng M2 (Xe Gắn Máy & Xe Đạp Điện)',
    subtitle: 'Tóm tắt 6 chương trọng tâm từ Sổ Tay Mô Tô & Người Lái Xe California (California Motorcycle & Driver Handbook)',
    chapters: [
      {
        id: 'ch1',
        title: 'Chương 1: Tìm Hiểu Bằng Lái Hạng M2 và Các Loại Phương Tiện',
        blocks: [
          {
            heading: 'Phạm Vi Của Bằng Lái Hạng M2',
            body: 'Bằng lái Hạng M2 của tiểu bang California cho phép bạn điều khiển xe đạp gắn máy (Motorized Bicycle / Moped), xe tay ga gắn máy (Motorized Scooter) và xe đạp điện (E-Bike) theo quy định của pháp luật. Tuy nhiên, bằng M2 không cho phép điều khiển xe mô tô thông thường (Motorcycle) hoặc xe gắn động cơ (Motor-Driven Cycle) có công suất vượt mức quy định (các loại xe này yêu cầu bằng lái Hạng M1).'
          },
          {
            heading: 'Độ Tuổi Tối Thiểu và Giấy Phép Tập Lái (Permit)',
            body: 'Người nộp đơn phải đủ ít nhất 16 tuổi. Nếu dưới 21 tuổi, bạn phải giữ Giấy phép Tập lái (Instruction Permit) ít nhất 6 tháng và phải hoàn thành khóa đào tạo an toàn mô tô được CHP chứng nhận (CMSP) trước khi được cấp bằng lái chính thức. Người giữ Giấy phép Tập lái không được lái xe vào ban đêm, không được chạy trên đường cao tốc (freeway) và không được chở theo người ngồi sau.'
          },
          {
            heading: 'Sự Khác Biệt Giữa Moped, Motor-Driven Cycle và Scooter',
            body: 'Moped (Xe đạp gắn máy / Motorized Bicycle) là xe hai hoặc ba bánh có bàn đạp hoặc hộp số tự động, công suất tối đa không quá 4 mã lực (Gross Brake Horsepower) và tốc độ tối đa không vượt quá 30 dặm/giờ (mph). Motor-Driven Cycle là xe mô tô có dung tích xi-lanh không quá 149 cc, yêu cầu bằng lái M1 và bị cấm lên đường cao tốc nếu công suất động cơ thấp hơn mức luật định. Trong khi đó, Motorized Scooter có tốc độ tối đa trên đường bộ không quá 15 dặm/giờ.'
          }
        ]
      },
      {
        id: 'ch2',
        title: 'Chương 2: Luật Xe Đạp Điện (E-Bike Loại 1, 2, 3) và Xe Tay Ga Gắn Máy',
        blocks: [
          {
            heading: 'Phân Loại Xe Đạp Điện (E-Bike)',
            body: 'Tiểu bang California phân loại xe đạp điện có động cơ không quá 750 watt thành 3 loại: Loại 1 (Class 1) hỗ trợ đạp (Pedal-assist) với tốc độ tối đa 20 mph; Loại 2 (Class 2) có tay ga chạy không cần đạp (Throttle) với tốc độ tối đa 20 mph; và Loại 3 (Class 3) chỉ hỗ trợ đạp (Pedal-assist) với tốc độ tối đa 28 mph và có trang bị đồng hồ đo tốc độ.'
          },
          {
            heading: 'Quy Định Về Độ Tuổi và Đội Mũ Bảo Hiểm Cho E-Bike',
            body: 'Người điều khiển xe E-Bike Loại 3 phải đủ ít nhất 16 tuổi, và mọi người lái xe Loại 3 (ở mọi lứa tuổi) đều bắt buộc phải đội mũ bảo hiểm xe đạp đạt chuẩn. Đối với Loại 1 và Loại 2, tiểu bang không quy định độ tuổi tối thiểu, nhưng tất cả người lái và người ngồi sau dưới 18 tuổi đều bắt buộc phải đội mũ bảo hiểm mọi lúc.'
          },
          {
            heading: 'Sử Dụng Làn Xe Đạp (Bike Lane) và Vỉa Hè',
            body: 'Xe Moped và E-Bike Loại 1, 2, 3 được phép chạy trên làn xe đạp (Bike Lane) trên đường bộ, trừ khi có biển báo địa phương cấm. Tuy nhiên, E-Bike Loại 3 bị cấm chạy trên đường dành riêng cho xe đạp tách biệt khỏi đường bộ (Class I Bike Path / Trail), trừ khi cơ quan địa phương có quy định cho phép riêng. Đối với Motorized Scooter, tuyệt đối cấm chạy trên vỉa hè.'
          }
        ]
      },
      {
        id: 'ch3',
        title: 'Chương 3: Mũ Bảo Hiểm, Trang Bị Bảo Hộ và Thiết Bị Bắt Buộc Trên Xe',
        blocks: [
          {
            heading: 'Luật Mũ Bảo Hiểm Đạt Chuẩn U.S. DOT',
            body: 'Mọi người lái và người ngồi sau trên xe Moped, Motor-Driven Cycle và xe mô tô tại California đều bắt buộc phải đội mũ bảo hiểm đạt tiêu chuẩn an toàn của Bộ Giao thông Vận tải Hoa Kỳ (U.S. DOT), đồng thời cài dây quai cằm chắc chắn và vừa vặn suốt quá trình di chuyển. Mũ bảo hiểm trùm cả đầu (Full-face) mang lại khả năng bảo vệ tốt nhất cho đầu, mặt và cằm.'
          },
          {
            heading: 'Trang Phục và Bảo Vệ Mắt',
            body: 'Bạn nên mặc áo khoác, quần dài, đeo găng tay kín ngón và đi giày kín mũi cao cổ che mắt cá chân để giảm ma sát nếu xảy ra tai nạn. Nên sử dụng kính chắn gió mũ bảo hiểm (Face shield) hoặc kính bảo hộ chống va đập, chọn loại kính trong suốt khi lái xe ban đêm, và mặc trang phục sáng màu hoặc có dải phản quang để các phương tiện khác dễ dàng nhìn thấy bạn.'
          },
          {
            heading: 'Thiết Bị Bắt Buộc Trên Moped và Motorized Scooter',
            body: 'Xe Moped phải có đèn pha, đèn hậu, đèn phanh, tấm phản quang, ít nhất 1 gương chiếu hậu, còi và hệ thống phanh hoạt động tốt. Ngoài ra, xe Moped phải được đăng ký và gắn biển số riêng cho Moped do DMV cấp (đóng phí một lần). Đối với Motorized Scooter, xe phải có đèn pha trắng, đèn hậu hoặc tấm phản quang đỏ phía sau và phanh có khả năng dừng hẳn xe trên mặt đường khô ráo.'
          }
        ]
      },
      {
        id: 'ch4',
        title: 'Chương 4: Vị Trí Trong Làn Đường, Tầm Nhìn và Kiểm Soát Xe',
        blocks: [
          {
            heading: 'Chọn Vị Trí Trong Làn Đường (Vị Trí 1, 2, 3)',
            body: 'Mỗi làn đường giao thông được chia thành 3 vị trí chính: trái (1), giữa (2) và phải (3). Thông thường, vị trí 1 (vệt bánh xe bên trái) giúp người lái dễ quan sát phía trước và nằm rõ trong gương chiếu hậu của ô tô đi trước. Vị trí 2 (chính giữa làn đường) thường tích tụ vết dầu loang và bụi bẩn, nên tránh khi đường trơn trượt hoặc khi dừng chờ đèn đỏ.'
          },
          {
            heading: 'Phanh và Vào Cua An Toàn',
            body: 'Phanh trước cung cấp khoảng 70% tổng lực dừng của xe. Bạn nên sử dụng cả phanh trước và phanh sau cùng lúc một cách êm ái, đồng thời giảm tốc độ đầy đủ trước khi vào cua. Không phanh gấp giữa khúc cua vì có thể làm bánh xe bị trượt. Khi cần đi qua đường ray xe lửa hoặc lưới thép trên mặt đường, hãy băng qua theo góc càng gần vuông góc càng tốt trong phạm vi an toàn.'
          },
          {
            heading: 'Khoảng Cách An Toàn và Đường Trơn Ướt',
            body: 'Duy trì khoảng cách theo sau xe phía trước ít nhất 2 giây trong điều kiện thời tiết bình thường, và tăng lên từ 3–4 giây trở lên khi đường ướt, tầm nhìn kém hoặc khi điều khiển phương tiện có khả năng phanh hạn chế. Khoảng 15–30 phút đầu tiên sau khi trời bắt đầu mưa là lúc mặt đường trơn trượt nhất do nước mưa hòa lẫn với vết dầu trên mặt đường.'
          }
        ]
      },
      {
        id: 'ch5',
        title: 'Chương 5: Luật Giao Thông, Giao Lộ, Biển Báo và Tín Hiệu Đèn',
        blocks: [
          {
            heading: 'Giao Lộ và Nguy Hiểm Từ Xe Rẽ Trái',
            body: 'Phần lớn các vụ tai nạn liên quan đến xe hai bánh xảy ra tại các giao lộ, đặc biệt là khi ô tô rẽ trái cắt ngang đầu xe vì không nhìn thấy phương tiện nhỏ hơn. Người lái xe M2 cần giảm tốc độ, sẵn sàng phanh, giao tiếp bằng ánh mắt với các tài xế khác và không bao giờ mặc định rằng họ đã nhìn thấy bạn.'
          },
          {
            heading: 'Đèn Tín Hiệu Giao Thông và Biển Báo Quan Trọng',
            body: 'Đèn đỏ nhấp nháy (Flashing Red) có ý nghĩa tương tự biển STOP: phải dừng hẳn trước khi đi vào giao lộ. Đèn vàng nhấp nháy (Flashing Yellow) có nghĩa là giảm tốc độ và hết sức cẩn trọng. Biển hình bát giác màu đỏ là STOP (Dừng lại), biển hình tam giác ngược là YIELD (Nhường đường), biển hình thoi màu vàng là biển cảnh báo nguy hiểm, và biển màu cam báo hiệu khu vực thi công đường bộ.'
          },
          {
            heading: 'Đỗ Xe và Quy Định Màu Lề Đường (Curb Colors)',
            body: 'Lề đường màu đỏ: cấm dừng hoặc đỗ trong mọi trường hợp; màu vàng: dừng đón trả hành khách hoặc bốc dỡ hàng hóa theo khung giờ quy định; màu trắng: dừng tạm thời để đón trả hành khách hoặc bỏ thư; màu xanh lá: được đỗ trong thời gian giới hạn theo biển báo; màu xanh dương: chỉ dành cho người khuyết tật có thẻ hoặc biển số hợp lệ. Ngoài ra, cấm đỗ xe trong phạm vi 15 feet tính từ trụ cứu hỏa.'
          }
        ]
      },
      {
        id: 'ch6',
        title: 'Chương 6: Rượu Bia, Chất Kích Thích và Trách Nhiệm Pháp Lý',
        blocks: [
          {
            heading: 'Giới Hạn Nồng Độ Cồn Trong Máu (BAC) và Luật Không Khoan Nhượng',
            body: 'Người lái xe từ 21 tuổi trở lên bị cấm lái xe khi có nồng độ cồn trong máu (BAC) từ 0.08% trở lên. Đối với người dưới 21 tuổi, tiểu bang California áp dụng Luật Không Khoan Nhượng (Zero Tolerance), cấm lái xe với mức BAC từ 0.01% trở lên. Luật lái xe khi say xỉn (DUI) cũng áp dụng cho xe Moped, Motor-Driven Cycle và Motorized Scooter, bao gồm cả việc lái xe dưới ảnh hưởng của cần sa hoặc các loại thuốc gây buồn ngủ.'
          },
          {
            heading: 'Luật Đồng Ý Ngầm Định (Implied Consent)',
            body: 'Khi bạn điều khiển phương tiện cơ giới trên đường công cộng tại California, bạn được mặc định là đồng ý cho cơ quan chức năng kiểm tra nồng độ cồn hoặc chất kích thích (qua hơi thở, máu hoặc nước tiểu) nếu bị bắt vì nghi ngờ DUI. Việc từ chối kiểm tra sẽ dẫn đến việc bị đình chỉ hoặc thu hồi bằng lái ngay lập tức trong ít nhất 1 năm.'
          },
          {
            heading: 'Bảo Hiểm và Báo Cáo Tai Nạn (Mẫu SR-1)',
            body: 'Người điều khiển phương tiện cơ giới thuộc diện phải đăng ký (bao gồm cả Moped) phải luôn mang theo bằng chứng trách nhiệm tài chính (bảo hiểm tối thiểu theo luật định) khi lái xe. Nếu xảy ra tai nạn có người bị thương, tử vong hoặc thiệt hại tài sản vượt quá $1,000, bạn bắt buộc phải nộp mẫu đơn SR-1 cho DMV trong vòng 10 ngày.'
          }
        ]
      }
    ]
  };

  if (typeof window.registerHandbookTranslation === 'function') {
    window.registerHandbookTranslation('m2', 'vi', data);
  } else {
    window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
    window.DMV_HANDBOOK_I18N['m2'] = window.DMV_HANDBOOK_I18N['m2'] || {};
    window.DMV_HANDBOOK_I18N['m2']['vi'] = data;
  }
})();
