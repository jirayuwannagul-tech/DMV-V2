(function () {
  'use strict';

  var data = {
    title: 'Sổ Tay Người Lái Xe Thương Mại CDL Hạng A & B',
    subtitle: 'Tóm tắt 6 chương trọng tâm từ Sổ Tay Người Lái Xe Thương Mại California (California Commercial Driver Handbook — DL 650)',
    chapters: [
      {
        id: 'ch1',
        title: 'Chương 1: Các Hạng Bằng Lái CDL và Quy Định Cơ Bản Tại California',
        blocks: [
          {
            heading: 'Sự Khác Biệt Giữa CDL Hạng A và Hạng B',
            body: 'Bằng CDL Hạng A dùng để điều khiển tổ hợp xe kéo rơ-moóc (Combination Vehicles) có tổng trọng lượng thiết kế tổ hợp (GCWR) từ 26,001 pound trở lên, trong đó rơ-moóc được kéo có tổng trọng lượng thiết kế (GVWR) trên 10,000 pound. Bằng CDL Hạng B dùng để điều khiển phương tiện đơn chiếc có GVWR từ 26,001 pound trở lên, hoặc kéo theo rơ-moóc có GVWR không quá 10,000 pound.'
          },
          {
            heading: 'Chứng Chỉ Bổ Sung (Endorsements) và Hạn Chế (Restrictions)',
            body: 'Ngoài Hạng A hoặc B, tài xế có thể cần thi thêm các chứng chỉ bổ sung (Endorsements) như: T (Rơ-moóc đôi/ba — Double/Triple Trailers), P (Chở hành khách cho xe từ 16 người trở lên tính cả tài xế), N (Xe bồn — Tank Vehicles), H (Vật liệu nguy hiểm — Hazardous Materials) và S (Xe buýt trường học — School Bus). Người thi thực hành bằng xe số tự động sẽ bị ghi hạn chế (Restriction E), cấm lái xe số sàn.'
          },
          {
            heading: 'Luật DUI và Tốc Độ Tối Đa Tại California',
            body: 'Người có bằng CDL khi lái xe thương mại không được có nồng độ cồn trong máu (BAC) từ 0.04% trở lên (nghiêm ngặt hơn mức 0.08% của xe cá nhân). Vi phạm lần đầu sẽ bị đình chỉ bằng CDL ít nhất 1 năm (hoặc 3 năm nếu đang chở vật liệu nguy hiểm). Tốc độ tối đa cho xe tải từ 3 trục trở lên hoặc mọi loại xe kéo rơ-moóc trên đường cao tốc California là 55 dặm/giờ (mph).'
          }
        ]
      },
      {
        id: 'ch2',
        title: 'Chương 2: Quy Trình Kiểm Tra Xe Trước Chuyến Đi 7 Bước (7-Step Pre-Trip Inspection)',
        blocks: [
          {
            heading: 'Nguyên Tắc Kiểm Tra 7 Bước Có Hệ Thống',
            body: '1) Quan sát tổng thể xe (kiểm tra rò rỉ, độ nghiêng); 2) Khoang động cơ (mức dầu máy, nước làm mát, dầu trợ lực lái, dây đai, ống dẫn); 3) Khởi động máy và kiểm tra trong cabin (đồng hồ áp suất hơi, đèn cảnh báo, còi, cần gạt nước, gương); 4) Đèn chiếu sáng bên ngoài; 5) Đi bộ kiểm tra quanh xe (lốp, moay-ơ, hệ thống treo, phanh, khung gầm); 6) Kiểm tra đèn tín hiệu và hệ thống phanh rơ-moóc; 7) Thử nghiệm hệ thống phanh (Phanh chân Service Brake, Phanh đỗ Parking Brake và Phanh rơ-moóc Trailer Brake).'
          },
          {
            heading: 'Tiêu Chuẩn Độ Sâu Gai Lốp và Bánh Xe (Tires & Wheels)',
            body: 'Lốp trước (Steer Tires) phải có độ sâu gai lốp tối thiểu 4/32 inch; các lốp bánh xe khác phải có độ sâu gai lốp tối thiểu 2/32 inch. Cấm sử dụng lốp đắp lại hoặc xẻ lại gai (Recapped/Regrooved) ở bánh trước của xe buýt, và cấm lắp lẫn lốp bố thép (Radial) với lốp bố vải chéo (Bias-ply) trên cùng một trục. Kiểm tra đai ốc bánh xe không bị lỏng và không có vệt gỉ sét chảy ra báo hiệu ốc bị tuột.'
          },
          {
            heading: 'Độ Rơ Vô-Lăng và Thiết Bị Khẩn Cấp',
            body: 'Độ rơ của vô-lăng (Steering Wheel Play) không được vượt quá 10 độ, tương đương khoảng 2 inch trên vô-lăng đường kính 20 inch. Mọi xe thương mại phải có trang bị khẩn cấp gồm: bình chữa cháy sẵn sàng sử dụng, cầu chì dự phòng (nếu xe dùng loại cầu chì tháo lắp) và 3 biển tam giác phản quang (hoặc pháo sáng/ngòi cháy) phải đặt ở khoảng cách 10 feet, 100 feet và 200 feet khi dừng đỗ khẩn cấp.'
          }
        ]
      },
      {
        id: 'ch3',
        title: 'Chương 3: Hệ Thống Phanh Hơi (Air Brakes)',
        blocks: [
          {
            heading: 'Hoạt Động Của Máy Nén Khí và Bộ Điều Áp (Governor)',
            body: 'Máy nén khí (Air Compressor) bơm khí vào bình chứa, trong đó Bộ điều áp (Air Compressor Governor) kiểm soát áp suất để ngắt bơm (Cut-out) ở khoảng 125 psi (dải 120–135 psi) và bắt đầu bơm lại (Cut-in) khi áp suất giảm xuống khoảng 100 psi (dải 85–100 psi). Ngoài ra còn có van an toàn (Safety Valve) được cài đặt để xả khí nếu áp suất tăng vọt lên 150 psi.'
          },
          {
            heading: 'Cảnh Báo Áp Suất Thấp và Phanh Lò Xo (Spring Brakes)',
            body: 'Tín hiệu cảnh báo áp suất khí thấp (gồm cả đèn và âm thanh) phải kích hoạt trước khi áp suất trong bình giảm xuống dưới 60 psi (khoảng 55–60 psi). Nếu áp suất tiếp tục giảm xuống ngưỡng 20–45 psi, Van bảo vệ đầu kéo (Tractor Protection Valve) và nút Phanh đỗ (Parking Brake Valve) sẽ tự động bật ra, khiến phanh lò xo (Spring Brakes) khóa chặt bánh xe để dừng khẩn cấp.'
          },
          {
            heading: 'Kiểm Tra Rò Rỉ Khí (Air Leakage Test) và Kỹ Thuật Phanh',
            body: 'Khi thực hiện bài kiểm tra rò rỉ có đạp phanh (Applied Leakage Test — tắt máy, nhả phanh đỗ và đạp giữ phanh chân trong 1 phút sau khi áp suất ổn định): xe đơn chiếc (Single Vehicle) không được rò quá 3 psi/phút và xe kéo rơ-moóc (Combination) không quá 4 psi/phút (nếu không đạp phanh: xe đơn không quá 2 psi/phút, xe tổ hợp không quá 3 psi/phút). Khi phanh khẩn cấp, áp dụng Phanh có kiểm soát (Controlled Braking — đạp mạnh nhất có thể mà không khóa bánh) hoặc Phanh nhấp nhả (Stab Braking — đạp hết lực cho đến khi bánh khóa rồi nhả ngay, khi bánh lăn lại thì đạp tiếp).'
          }
        ]
      },
      {
        id: 'ch4',
        title: 'Chương 4: Xe Tổ Hợp và Nối/Tháo Rơ-Moóc (Combination Vehicles)',
        blocks: [
          {
            heading: 'Nối Rơ-Moóc (Coupling) và Tháo Rơ-Moóc (Uncoupling)',
            body: 'Trước khi lùi đầu kéo vào mâm xoay (Fifth Wheel), cần kiểm tra hàm khóa đã mở sẵn để đón chốt kéo (Kingpin) và kiểm tra chiều cao rơ-moóc thấp hơn mặt mâm xoay một chút để mâm đỡ trượt vào khít. Sau khi nối, phải kiểm tra kéo thử (Tug Test) bằng cách giữ chốt phanh rơ-moóc (Trailer Air Supply Valve) đóng rồi vào số tiến nhẹ; sau đó xuống xe kiểm tra trực quan xem hàm khóa (Locking Jaws) đã ôm chặt cổ Kingpin chưa và không còn khe hở giữa mâm xoay với tấm đế (Apron).'
          },
          {
            heading: 'Ống Dẫn Khí Service Line và Emergency Line',
            body: 'Rơ-moóc sử dụng 2 ống dẫn khí nối qua đầu nối Glad Hands: ống màu xanh dương là Service Line (truyền khí khi đạp phanh chân) và ống màu đỏ là Emergency/Supply Line (cấp khí nuôi bình hơi rơ-moóc và điều khiển phanh khẩn cấp). Nếu ống màu đỏ bị đứt khi đang chạy, khí sẽ thoát ra khiến Tractor Protection Valve đóng ngắt và phanh khẩn cấp của rơ-moóc lập tức kích hoạt.'
          },
          {
            heading: 'Phòng Tránh Gập Đầu Kéo (Jackknife) và Văng Rơ-Moóc (Trailer Swing)',
            body: 'Xe kéo rơ-moóc có trọng tâm cao hơn nên dễ bị lật hơn. Đánh lái gấp hoặc phanh mạnh trên đường trơn có thể làm trượt bánh đầu kéo gây Tractor Jackknife (xử lý bằng cách nhả phanh và đánh lái trả ngược) hoặc khóa bánh rơ-moóc gây Trailer Swing. Cách phòng tránh là giảm tốc trước khi vào cua, giữ khoảng cách theo sau ít nhất 1 giây cho mỗi 10 feet chiều dài xe (cộng thêm 1 giây nếu chạy trên 40 mph) và không dùng cần phanh tay rơ-moóc (Trailer Hand Valve) thay cho phanh chính trên đường trơn.'
          }
        ]
      },
      {
        id: 'ch5',
        title: 'Chương 5: Sắp Xếp và Chằng Buộc Hàng Hóa (Cargo Securement)',
        blocks: [
          {
            heading: 'Nguyên Tắc Phân Bổ Trọng Lượng và Trọng Tâm',
            body: 'Hàng hóa nặng phải đặt ở vị trí thấp nhất có thể và phân bổ cân bằng giữa hai bên trái-phải cũng như trước-sau. Nếu chất hàng quá nặng về phía trước sẽ làm quá tải trục lái (Steering Axle) gây khó điều khiển; nếu chất quá nặng về phía sau sẽ làm giảm lực bám của bánh trước khiến mất khả năng đánh lái và tăng nguy cơ văng đuôi xe.'
          },
          {
            heading: 'Dây Chằng (Tie-downs) và Chèn Chống (Blocking & Bracing)',
            body: 'Tổng tải trọng làm việc giới hạn (Working Load Limit) của các dây chằng phải đạt ít nhất một nửa tổng trọng lượng hàng hóa. Phải dùng ít nhất 1 dây chằng cho kiện hàng dài không quá 5 feet (nếu nặng trên 1,100 pound phải dùng 2 dây) và ít nhất 2 dây cho kiện hàng dài từ trên 5 đến 10 feet, sau đó cứ tăng thêm 10 feet lại thêm 1 dây chằng. Ngoài ra cần sử dụng Blocking và Bracing để ngăn hàng hóa trượt về phía trước, phía sau và sang hai bên. Phải kiểm tra lại dây chằng trong vòng 50 dặm đầu tiên sau khi khởi hành và định kỳ mỗi 3 giờ hoặc 150 dặm.'
          }
        ]
      },
      {
        id: 'ch6',
        title: 'Chương 6: Giờ Lái Xe (HOS), Lái Xe Đường Đèo và Đường Ray Xe Lửa',
        blocks: [
          {
            heading: 'Quy Định Giờ Lái Xe (Hours of Service — Chở Hàng Hóa)',
            body: 'Tài xế chở hàng hóa được lái xe tối đa 11 giờ sau khi đã nghỉ liên tục ít nhất 10 giờ, trong khung thời gian làm việc không vượt quá 14 giờ liên tục kể từ khi bắt đầu ca (14-hour window). Phải nghỉ giải lao ít nhất 30 phút sau khi lái tích lũy đủ 8 giờ, và không được lái vượt quá 60 giờ trong 7 ngày liên tiếp hoặc 70 giờ trong 8 ngày liên tiếp (có thể đặt lại chu kỳ tuần bằng đợt nghỉ 34 giờ liên tục — 34-hour restart).'
          },
          {
            heading: 'Kỹ Thuật Đổ Đèo Dốc (Mountain Driving)',
            body: 'Trước khi xuống dốc dài, phải chuyển về số thấp (số cho phép kiểm soát tốc độ mà hầu như không cần đạp phanh). Sử dụng kỹ thuật Snub Braking: đạp phanh vừa đủ để giảm tốc độ xuống thấp hơn khoảng 5 mph so với tốc độ an toàn (Safe Speed) rồi nhả phanh để phanh nguội bớt. Tuyệt đối không rà phanh liên tục (Riding the Brakes) vì sẽ làm cháy phanh và mất lực phanh (Brake Fade).'
          },
          {
            heading: 'An Toàn Tại Giao Cắt Đường Ray Xe Lửa (Railroad Crossings)',
            body: 'Tuyệt đối không được sang số khi đang chạy qua đường ray xe lửa để tránh chết máy hoặc kẹt số trên đường ray. Trước khi băng qua, phải ước lượng chiều dài xe và khoảng trống phía bên kia để chắc chắn toàn bộ xe qua hẳn đường ray. Xe buýt chở khách và xe chở vật liệu nguy hiểm phải dừng cách đường ray từ 15–50 feet, mở cửa/hạ kính để lắng nghe tiếng tàu và quan sát kỹ hai bên trái-phải trước khi đi qua.'
          }
        ]
      }
    ]
  };

  if (typeof window.registerHandbookTranslation === 'function') {
    window.registerHandbookTranslation('cdl-ab', 'vi', data);
  } else {
    window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
    window.DMV_HANDBOOK_I18N['cdl-ab'] = window.DMV_HANDBOOK_I18N['cdl-ab'] || {};
    window.DMV_HANDBOOK_I18N['cdl-ab']['vi'] = data;
  }
})();
