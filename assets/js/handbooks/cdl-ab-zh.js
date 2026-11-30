(function () {
  'use strict';
  var data = {
    title: 'CDL Class A & B 商业驾驶员手册',
    subtitle: '加州商业驾驶员手册（California Commercial Driver Handbook，DL 650）6 章核心内容摘要',
    chapters: [
      {
        id: 'ch1',
        title: '第 1 章：CDL 驾照类别与加州基本规定',
        blocks: [
          {
            heading: 'CDL Class A 与 Class B 的区别',
            body: 'CDL Class A 适用于驾驶组合总重额定值（GCWR）达到或超过 26,001 磅、且所牵引拖车的总车重额定值（GVWR）超过 10,000 磅的组合车辆（Combination Vehicles）。CDL Class B 适用于驾驶 GVWR 达到或超过 26,001 磅的单体车辆，或牵引 GVWR 不超过 10,000 磅拖车的车辆。'
          },
          {
            heading: '特殊签注（Endorsements）与限制条款',
            body: '除 Class A 或 B 之外，驾驶员可能还需考取附加签注，例如：T（双节/三节拖车，Double/Triple Trailers）、P（客运，Passenger，设计载客 16 人及以上含驾驶员）、N（罐车，Tank Vehicles）、H（危险品，Hazardous Materials）以及 S（校车，School Bus）。若路考使用自动挡车辆，驾照上将被标注限制条款 E（Restriction E），禁止驾驶手动挡商业车辆。'
          },
          {
            heading: '加州商业车辆 DUI 法规与最高限速',
            body: 'CDL 持有人驾驶商业车辆时，血液酒精浓度（BAC）达到或超过 0.04% 即构成酒驾（比普通私家车的 0.08% 更严格）。首次违规将被吊扣 CDL 至少 1 年（若运输危险品则至少 3 年）。在加州高速公路上，3 轴及以上卡车以及所有牵引拖车的车辆最高限速均为 55 英里/小时（mph）。'
          }
        ]
      },
      {
        id: 'ch2',
        title: '第 2 章：七步出车前检查（7-Step Pre-Trip Inspection）',
        blocks: [
          {
            heading: '系统化七步检查流程',
            body: '1）车辆整体概览（检查有无漏液、车身倾斜）；2）发动机舱检查（机油油位、冷却液、转向助力液、皮带、软管）；3）启动发动机并检查驾驶室内部（气压表、警示灯、喇叭、雨刮器、后视镜）；4）车外照明与信号灯；5）绕车检查（轮胎、轮毂、悬挂系统、制动器、车架）；6）检查信号灯与拖车制动系统；7）制动测试（行车制动 Service Brake、驻车制动 Parking Brake 及拖车制动 Trailer Brake）。'
          },
          {
            heading: '轮胎花纹深度与车轮标准（Tires & Wheels）',
            body: '转向轮/前轮（Steer Tires）的胎纹深度不得小于 4/32 英寸，其余车轮的胎纹深度不得小于 2/32 英寸。客车前轮严禁使用翻新胎或重新刻槽胎（Recapped/Regrooved），同一车轴上禁止混装子午线轮胎与斜交轮胎（Bias-ply）。检查车轮螺母是否紧固，确认无表明螺母松动的锈迹流痕。'
          },
          {
            heading: '方向盘自由行程与应急设备',
            body: '方向盘自由行程（Steering Wheel Play）不得超过 10 度，在直径 20 英寸的方向盘上约合 2 英寸。每辆商业车辆必须配备应急设备：状态良好的灭火器、备用保险丝（若使用可更换保险丝），以及 3 个反光三角警示牌（或警示照明弹/烟火棒），紧急停车时须按 10 英尺、100 英尺和 200 英尺的距离摆放。'
          }
        ]
      },
      {
        id: 'ch3',
        title: '第 3 章：气压制动系统（Air Brakes）',
        blocks: [
          {
            heading: '空气压缩机与调压器（Governor）的工作机制',
            body: '空气压缩机（Air Compressor）负责向储气筒泵入压缩空气，由调压器（Air Compressor Governor）控制压力：当气压达到约 125 psi（范围 120–135 psi）时停止打气（Cut-out），当气压降至约 100 psi（范围 85–100 psi）时重新打气（Cut-in）。系统还配有安全阀（Safety Valve），设定在气压升至 150 psi 时自动泄压。'
          },
          {
            heading: '低气压警报与弹簧制动器（Spring Brakes）',
            body: '当储气筒气压降至 60 psi 以下之前（约 55–60 psi），低气压警报（警示灯与蜂鸣声）必须启动。若气压继续下降至 20–45 psi 区间，牵引车保护阀（Tractor Protection Valve）和驻车制动阀（Parking Brake Valve）将自动弹出，弹簧制动器（Spring Brakes）随即抱死车轮实现紧急制动。'
          },
          {
            heading: '气压泄漏测试（Air Leakage Test）与制动技巧',
            body: '踩踏制动泄漏测试（Applied Leakage Test：熄火、松开驻车制动，待气压稳定后踩住刹车保持 1 分钟）：单体车辆（Single Vehicle）漏气量不得超过 3 psi/分钟，组合车辆（Combination）不得超过 4 psi/分钟（不踩刹车时：单体车辆不超过 2 psi/分钟，组合车辆不超过 3 psi/分钟）。紧急制动时应采用受控制动法（Controlled Braking：在车轮不抱死的前提下尽可能用力踩刹车）或点刹法（Stab Braking：全力踩下直至抱死后立即松开，待车轮恢复滚动后再踩）。'
          }
        ]
      },
      {
        id: 'ch4',
        title: '第 4 章：组合车辆与挂接操作（Combination Vehicles）',
        blocks: [
          {
            heading: '挂接（Coupling）与摘挂（Uncoupling）',
            body: '倒牵引车接入第五轮（Fifth Wheel）前，须确认锁爪处于打开状态以迎接牵引销（Kingpin），且拖车高度略低于第五轮鞍座以便鞍座托起承接。挂接完成后必须执行拉拽测试（Tug Test）：拉出拖车供气阀（Trailer Air Supply Valve）锁住拖车刹车，挂低速挡轻轻向前拉拽测试；随后下车目视检查锁爪（Locking Jaws）是否完全扣紧牵引销颈部，且鞍座与拖车底板（Apron）之间无缝隙。'
          },
          {
            heading: '行车气管（Service Line）与应急气管（Emergency Line）',
            body: '拖车通过接头（Glad Hands）连接两条气管：蓝色为行车气管（Service Line，踩下脚刹时输送气压），红色为应急/供气气管（Emergency/Supply Line，向拖车储气筒供气并控制应急制动）。若行驶中红色气管断裂漏气，牵引车保护阀将关闭，拖车应急制动会立即启动。'
          },
          {
            heading: '防范折头（Jackknife）与拖车甩尾（Trailer Swing）',
            body: '组合车辆重心较高，更易侧翻。在湿滑路面上急转或急刹可能导致牵引车驱动轮打滑引发牵引车折头（Tractor Jackknife，处置方法为松开刹车并反向回正方向盘），或拖车车轮抱死引发拖车甩尾（Trailer Swing）。预防措施包括：入弯前提前减速，保持至少每 10 英尺车长 1 秒的跟车距离（时速超过 40 mph 时再加 1 秒），以及切勿在湿滑路面上用拖车手刹阀（Trailer Hand Valve）代替主刹车减速。'
          }
        ]
      },
      {
        id: 'ch5',
        title: '第 5 章：货物装载与固定（Cargo Securement）',
        blocks: [
          {
            heading: '重量分配与重心控制原则',
            body: '重型货物必须放置在最低位置，并保持左右和前后重量均衡。前部过重会导致转向轴（Steering Axle）超载并使转向困难；后部过重则会降低前轮附着力导致转向失控，并增加车尾摇摆风险。'
          },
          {
            heading: '捆绑带（Tie-downs）与挡块支撑（Blocking & Bracing）',
            body: '所有捆绑带的额定工作载荷（Working Load Limit）总和必须至少达到货物总重量的一半。长度不超过 5 英尺的货物至少需使用 1 条捆绑带（若重量超过 1,100 磅则至少需 2 条）；长度超过 5 英尺至 10 英尺的货物至少需 2 条，此后每增加 10 英尺需再增加 1 条。同时须使用挡块与支撑（Blocking & Bracing）防止货物前后左右移动。出发后前 50 英里内以及此后每行驶 3 小时或 150 英里均须重新检查捆绑情况。'
          }
        ]
      },
      {
        id: 'ch6',
        title: '第 6 章：服务工时（HOS）与坡道/铁道口安全驾驶',
        blocks: [
          {
            heading: '货运驾驶员服务工时规定（Hours of Service - Property-Carrying）',
            body: '连续休息至少 10 小时后，货运驾驶员最多可驾驶 11 小时，且全部驾驶必须在开始值勤后的连续 14 小时窗口内（14-hour window）完成。累计驾驶满 8 小时须休息至少 30 分钟；连续 7 天内执勤不得超过 60 小时，或连续 8 天内不得超过 70 小时（可通过连续 34 小时休息重置周工时，即 34-hour restart）。'
          },
          {
            heading: '下长陡坡驾驶（Mountain Driving）',
            body: '下长陡坡前必须预先换入低速挡（选择几乎无需踩刹车即可稳控车速的挡位）。采用间歇点刹法（Snub Braking）：踩刹车将车速降至低于安全速度（Safe Speed）约 5 mph 后松开，让刹车冷却。严禁全程轻踩磨刹车（Riding the Brakes），以免刹车过热失效（Brake Fade）。'
          },
          {
            heading: '铁路道口安全（Railroad Crossings）',
            body: '驶越铁轨时严禁换挡，以防车辆熄火或卡挡停在铁轨上。通过前须评估车长及对侧空间，确保整车能够完全驶离铁轨。客运巴士和运输危险品的车辆必须在距离铁轨 15–50 英尺处停车，打开车门或摇下车窗倾听火车声，并向左右张望确认安全后再通行。'
          }
        ]
      }
    ]
  };
  if (typeof window.registerHandbookTranslation === 'function') {
    window.registerHandbookTranslation('cdl-ab', 'zh', data);
  } else {
    window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
    window.DMV_HANDBOOK_I18N['cdl-ab'] = window.DMV_HANDBOOK_I18N['cdl-ab'] || {};
    window.DMV_HANDBOOK_I18N['cdl-ab']['zh'] = data;
  }
})();
