(function () {
  'use strict';
  var data = {
    title: '非商业 Class A 驾驶执照手册（拖挂房车与拖车）',
    subtitle: '加州房车与拖车手册（California RV & Trailers Handbook，DL 648）6 章核心内容摘要',
    chapters: [
      {
        id: 'ch1',
        title: '第 1 章：非商业 Class A 驾驶执照与重量标准',
        blocks: [
          {
            heading: '何时需要非商业 Class A 驾驶执照',
            body: '在加州，如果您驾驶私人非商业用途的车辆，牵引总车重额定值（GVWR）超过 10,000 磅的旅行拖车（Travel Trailer），或牵引 GVWR 超过 15,000 磅的鹅颈式/第五轮拖车（Fifth-Wheel Trailer），就必须持有非商业 Class A（Non-commercial Class A）驾驶执照。'
          },
          {
            heading: '与 Class C 及非商业 Class B 驾驶执照的区别',
            body: '普通 Class C 驾驶执照可牵引 GVWR 不超过 10,000 磅的旅行拖车，或 GVWR 不超过 15,000 磅的第五轮拖车。非商业 Class B 驾驶执照则用于驾驶长度超过 40 英尺（但不超过 45 英尺）或较重的单体房车（Housecar/Motorhome）。'
          },
          {
            heading: '关键重量术语（GVWR、GCWR、GAWR）',
            body: 'GVWR（总车重额定值，Gross Vehicle Weight Rating）是制造商规定的车辆或拖车含载重在内的最大安全总重量；GCWR（组合总重额定值，Gross Combination Weight Rating）是牵引车与拖车合并后的最大允许总重量；GAWR 是每根车轴可承受的最大重量。严禁超出制造商规定的任何额定值。'
          },
          {
            heading: '考试要求与健康证明',
            body: '申请非商业 Class A 驾驶执照必须通过笔试（Knowledge Test）、视力检查以及使用实际牵引车与拖车进行的路考（Behind-the-Wheel Driving Test），并按 DMV 要求提交健康问卷表（DL 546A）。'
          }
        ]
      },
      {
        id: 'ch2',
        title: '第 2 章：拖车尺寸限制、限速法规与车道使用',
        blocks: [
          {
            heading: '尺寸限制（长度、宽度与高度）',
            body: '牵引车与拖车的组合总长度（Combination Length）不得超过 65 英尺，其中单辆拖车长度不得超过 40 英尺。车身及装载物的最大宽度不得超过 102 英寸（8.5 英尺），后视镜和部分安全装置除外；最大高度距地面不得超过 14 英尺。'
          },
          {
            heading: '牵引拖车时的最高限速',
            body: '加州法律规定，所有牵引拖车的车辆最高限速为 55 英里/小时（55 mph），即使高速公路标志对普通小客车标注的限速为 65 或 70 mph 亦然。牵引拖车时超过 55 mph 不仅违法，还会大幅增加拖车甩尾摇摆的风险。'
          },
          {
            heading: '正确的车道选择',
            body: '牵引拖车的车辆必须在最右侧车道（Right-hand lane）或指定的卡车/拖车专用车道行驶。在同向有 4 条及以上车道的道路上，仅可使用最右侧车道或右数第二条车道超车，禁止驶入最左侧快车道（Fast lane），除非准备左转或避让障碍物。'
          },
          {
            heading: '保持跟车距离与让后车超车',
            body: '正常路况下应与前车至少保持 4 秒以上的跟车距离，遇雨天或路面湿滑时应进一步拉大距离。在双向两车道道路上慢速行驶且后方有 5 辆及以上车辆排队跟随，法律规定必须在安全情况下驶入避让港湾（Turnout），让后方车辆超越。'
          }
        ]
      },
      {
        id: 'ch3',
        title: '第 3 章：拖车挂接、安全链与紧急制动系统',
        blocks: [
          {
            heading: '拖车钩（Hitch）与挂钩压重（Tongue Weight）',
            body: '必须选用尺寸和额定载重与拖车连接器（Coupler）相匹配的拖车钩和牵引球。对于一般旅行拖车，适当的挂钩压重（Tongue Weight）应为拖车满载总重的 10% 至 15%。压重过轻容易导致拖车甩尾摇摆，过重则会使牵引车尾部下沉、转向发飘。'
          },
          {
            heading: '挂接安全链（Safety Chains）',
            body: '拖车（第五轮拖车除外）必须始终将安全链固定在牵引车车架上，并须在拖车牵引杆下方交叉呈 X 形（Crossed under the tongue），以便在拖车钩意外脱开时托住牵引杆防止其砸地。安全链应留出适当余量以方便转弯，但不可拖地。'
          },
          {
            heading: '紧急断离制动开关（Breakaway Switch）',
            body: '配备制动系统的拖车必须安装断离开关（Breakaway Switch），并将其拉索固定在牵引车车架上（切勿挂在安全链或可拆卸部件上）。一旦拖车与牵引车脱离，拉索会拉出开关插销，触发拖车自带电池立即锁死拖车刹车。'
          },
          {
            heading: '拖车电路与制动系统',
            body: '检查 7 针或 4 针电源线插头是否连接牢固，确保刹车灯、转向灯、尾灯和牌照灯全部正常工作，并根据载重情况调校驾驶室内的拖车制动控制器（Trailer Brake Controller）。'
          }
        ]
      },
      {
        id: 'ch4',
        title: '第 4 章：装载配重、车辆稳定与拖车摇摆控制',
        blocks: [
          {
            heading: '装载重量分配原则',
            body: '重物应尽量放在最低位置，并置于车轴正上方或略微偏前的位置。约 60% 的货物重量应分布在拖车前半部分。避免将重物堆放在拖车最后端，否则会减小挂钩压重并引发剧烈摇摆。'
          },
          {
            heading: '固定货物与轮胎气压检查',
            body: '拖车内所有物品必须固定牢靠，防止制动或转弯时滑动移位。出发前应在轮胎冷却状态下检查牵引车和拖车的胎压（Cold inflation pressure），确保符合胎侧或车辆标牌上的规定值，同时检查胎纹深度和车轮螺母。'
          },
          {
            heading: '拖车摇摆（Trailer Sway）的成因与处置',
            body: '拖车摇摆通常由车速过快、侧风、大型卡车产生的气流吸力或挂钩压重不足引起。如果拖车开始摇摆，切勿猛踩牵引车刹车，也不要大幅度反打方向盘。应松开油门、稳住方向盘，并轻按驾驶室内的手动拖车制动控制器（Manual Trailer Brake），将拖车拉直。'
          }
        ]
      },
      {
        id: 'ch5',
        title: '第 5 章：驾驶技巧、转弯、倒车与坡道行驶',
        blocks: [
          {
            heading: '大半径转弯与内轮差（Off-Tracking）',
            body: '拖车车轮在转弯时所走的轨迹比牵引车更靠内侧（Off-tracking）。因此右转或左转时必须比平时留出更大的转弯半径，提前开启转向灯，并持续观察两侧后视镜，防止拖车车轮压上路缘、撞到灯柱或刮擦相邻车道车辆。'
          },
          {
            heading: '后视镜与后方视野',
            body: '牵引车两侧必须配备延伸足够长度的后视镜，确保清晰看到拖车两侧及后方路况（通常要求至少能看清车后 200 英尺范围）。如果拖车宽度大于牵引车，必须加装拖车专用延伸后视镜（Towing Mirrors）。'
          },
          {
            heading: '倒车技巧与指挥员（Spotter）配合',
            body: '倒拖车时可将一只手握在方向盘最底部（6 点钟位置）：想让拖车尾部向左移动，就将手向左转；想让尾部向右移动，就将手向右转。倒车时最好有指挥员（Spotter）站在驾驶员通过后视镜始终可见的位置，并在倒车前约定好明确的手势信号。'
          },
          {
            heading: '上下陡坡与山路行驶（Mountain Grades）',
            body: '驶下长陡坡前，应提前换入低速挡利用发动机制动（Engine Braking）控制车速并减轻刹车负担。采用点刹/间歇制动法（Snub Braking），避免全程持续轻踩刹车，以防刹车过热失效（Brake Fade）。'
          }
        ]
      },
      {
        id: 'ch6',
        title: '第 6 章：行前检查与交通安全法规',
        blocks: [
          {
            heading: '出发前车辆检查（Pre-Trip Inspection）',
            body: '每次出发前应绕车一周检查（Walk-around）：确认拖车钩、锁止销、安全链、电源线、断离制动拉索、胎压、车轮螺母、刹车系统及后视镜均处于良好状态，并收起稳定千斤顶（Stabilizer Jacks）与拖车登车踏板。'
          },
          {
            heading: '酒精、药物及拖车乘员法规',
            body: '年满 21 周岁的普通驾驶员血液酒精浓度（BAC）不得达到 0.08%（未满 21 周岁适用零容忍法，不得超过 0.01%），驾驶室内严禁存放已开封的含酒精饮料容器。此外，加州法律禁止拖车在道路上被牵引行驶时有乘客坐在旅行拖车（Travel Trailer）内；第五轮拖车（Fifth-Wheel Trailer）仅在配备与驾驶员的通话装置、安全玻璃以及内外均可开启的紧急出口时才允许载人。'
          },
          {
            heading: '坡道停车与应急装备',
            body: '在坡道停放拖车或摘挂时，务必在拖车车轮前后放置轮挡（Wheel Chocks）。如车辆在路肩抛锚，应立即开启危险警示灯并在安全距离外摆放反光三角警示牌。'
          }
        ]
      }
    ]
  };
  if (typeof window.registerHandbookTranslation === 'function') {
    window.registerHandbookTranslation('nc-a', 'zh', data);
  } else {
    window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
    window.DMV_HANDBOOK_I18N['nc-a'] = window.DMV_HANDBOOK_I18N['nc-a'] || {};
    window.DMV_HANDBOOK_I18N['nc-a']['zh'] = data;
  }
})();
