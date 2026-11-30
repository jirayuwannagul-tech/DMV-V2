(function () {
  'use strict';
  var data = {
    title: 'Class M2 驾驶执照手册（轻便摩托车与电动自行车）',
    subtitle: '加州摩托车与驾驶员手册（California Motorcycle & Driver Handbook）6 章核心内容摘要',
    chapters: [
      {
        id: 'ch1',
        title: '第 1 章：认识 Class M2 驾驶执照与车辆类型',
        blocks: [
          {
            heading: 'Class M2 驾驶执照的适用范围',
            body: '加州 Class M2 驾驶执照允许驾驶机动自行车/轻便摩托车（Motorized Bicycle / Moped）、机动滑板车（Motorized Scooter）以及法律规定的电动自行车（E-Bike）。但不能用于驾驶普通摩托车（Motorcycle）或功率超过标准的机动两轮车（Motor-Driven Cycle），后者需要持有 Class M1 驾驶执照。'
          },
          {
            heading: '最低年龄要求与练习许可证（Permit）',
            body: '申请人必须年满 16 周岁。若未满 21 周岁，必须先持有学习许可证（Instruction Permit）至少 6 个月，并完成加州公路巡警（CHP）认证的加州摩托车安全课程（CMSP），方可获得正式驾驶执照。学习许可证持有人禁止在夜间驾驶、禁止驶上高速公路（Freeway），且禁止载客。'
          },
          {
            heading: 'Moped、Motor-Driven Cycle 与 Scooter 的区别',
            body: '轻便摩托车（Moped / Motorized Bicycle）是指带有脚踏板或自动变速器的两轮或三轮车辆，发动机总制动马力（Gross Brake Horsepower）不超过 4 马力，最高时速不超过 30 英里/小时（mph）。机动两轮车（Motor-Driven Cycle）是指气缸排量不超过 149 cc 的摩托车，必须持有 M1 驾照，若发动机功率低于法定标准则禁止驶上高速公路。机动滑板车（Motorized Scooter）在道路上的最高行驶速度不得超过 15 英里/小时（mph）。'
          }
        ]
      },
      {
        id: 'ch2',
        title: '第 2 章：电动自行车（E-Bike Class 1、2、3）与滑板车法规',
        blocks: [
          {
            heading: '电动自行车（E-Bike）的分类',
            body: '加州将电机功率不超过 750 瓦的电动自行车分为 3 类：Class 1 为脚踏助力型（Pedal-assist），最高助力时速 20 mph；Class 2 配备油门转把，无需踩踏即可行驶（Throttle），最高时速 20 mph；Class 3 仅为脚踏助力型（Pedal-assist），最高助力时速 28 mph，并配备车速表。'
          },
          {
            heading: 'E-Bike 的年龄限制与头盔规定',
            body: 'Class 3 电动自行车骑行者必须年满 16 周岁，且所有年龄段的 Class 3 骑行者均必须佩戴符合安全标准的自行车头盔。Class 1 和 Class 2 在州级层面没有最低年龄限制，但所有未满 18 周岁的骑行者和乘客在每次骑行时都必须佩戴头盔。'
          },
          {
            heading: '自行车道（Bike Lane）与人行道的使用规定',
            body: '轻便摩托车（Moped）以及 Class 1、2、3 电动自行车均可使用道路上的自行车道（Bike Lane），除非当地标志明确禁止。但 Class 3 电动自行车禁止在独立于机动车道之外的专用自行车道/步道（Class I Bike Path / Trail）上骑行，除非地方政府特别允许。机动滑板车（Motorized Scooter）严禁在人行道上行驶。'
          }
        ]
      },
      {
        id: 'ch3',
        title: '第 3 章：安全头盔、防护装备与车辆必备装置',
        blocks: [
          {
            heading: '符合美国交通部（U.S. DOT）标准的头盔法规',
            body: '在加州，所有驾驶或乘坐轻便摩托车（Moped）、机动两轮车（Motor-Driven Cycle）及摩托车的人员，都必须佩戴符合美国交通部（U.S. DOT）安全标准的头盔，且下颌带必须始终扣紧贴合。全盔（Full-face）能够为头部、面部和下巴提供最佳保护。'
          },
          {
            heading: '骑行穿着与眼部防护',
            body: '建议穿着夹克、长裤、全指手套以及包覆脚踝的包头鞋，以在发生事故时减少摩擦伤害。应佩戴抗冲击面罩（Face shield）或护目镜，夜间骑行时须使用透明镜片；并尽量穿着亮色或带有反光条的衣物，以便其他车辆清晰看到您。'
          },
          {
            heading: 'Moped 与 Motorized Scooter 的法定必备装置',
            body: '轻便摩托车（Moped）必须配备前照灯、尾灯、刹车灯、反光器、至少 1 个后视镜、喇叭以及功能完好的制动系统。此外，Moped 必须向 DMV 办理登记并悬挂专属 Moped 牌照（一次性缴费）。机动滑板车（Motorized Scooter）必须配备白色前灯、红色尾灯/后反光器以及能在干燥路面上使车辆完全停稳的刹车装置。'
          }
        ]
      },
      {
        id: 'ch4',
        title: '第 4 章：车道位置、可见度与车辆操控',
        blocks: [
          {
            heading: '选择车道位置（Lane Positions 1、2、3）',
            body: '每条行车道分为 3 个主要位置：左侧（1）、中间（2）和右侧（3）。通常，位置 1（左侧车轮轨迹）最有利于观察前方路况，也便于前方汽车驾驶员通过后视镜清楚看到您。位置 2（车道中央）常积聚油渍和杂物，在路面湿滑或红灯后停车时应尽量避开。'
          },
          {
            heading: '安全制动与转弯技巧',
            body: '前刹提供约 70% 的总制动力。制动时应平稳地同时使用前后刹车，并在进入弯道前提前减速，切勿在弯道中紧急刹车，以免车轮打滑。需要跨越铁轨或金属格栅时，应在确保安全的前提下尽量保持垂直角度通过。'
          },
          {
            heading: '安全跟车距离与湿滑路面应对',
            body: '在正常天气条件下，与前车至少保持 2 秒的跟车距离；在路面湿滑、能见度不佳或驾驶制动性能有限的车辆时，应增至 3–4 秒以上。开始下雨后的最初 15–30 分钟路面最为湿滑，因为雨水会与路面上的油渍混合。'
          }
        ]
      },
      {
        id: 'ch5',
        title: '第 5 章：交通法规、交叉路口、标志与信号灯',
        blocks: [
          {
            heading: '交叉路口与左转车辆的危险',
            body: '绝大多数两轮车事故发生在交叉路口，尤其是汽车左转时因未注意到小型车辆而切入您的行进路线。M2 驾驶员应提前减速、做好随时刹车的准备、与其他驾驶员进行眼神交流，切勿想当然地认为对方一定看见了您。'
          },
          {
            heading: '交通信号灯与重要标志',
            body: '闪烁红灯（Flashing Red）含义与停车标志（STOP）相同，进入路口前必须完全停车；闪烁黄灯（Flashing Yellow）表示减速并格外谨慎通行。红色八角形标志为停车（STOP），倒三角形标志为让行（YIELD），黄色菱形标志为危险警告标志，橙色标志表示道路施工区。'
          },
          {
            heading: '停车规定与路缘石颜色规则（Curb Colors）',
            body: '红色路缘：任何情况下禁止停车或泊车；黄色路缘：仅限在规定时间内上下乘客或装卸货物；白色路缘：仅限短暂上下乘客或投递邮件；绿色路缘：按标志规定限时停车；蓝色路缘：仅限持有残障停车证的车辆停放。此外，禁止在距离消防栓 15 英尺以内停车。'
          }
        ]
      },
      {
        id: 'ch6',
        title: '第 6 章：酒精、药物与法律责任',
        blocks: [
          {
            heading: '血液酒精浓度（BAC）限制与零容忍法（Zero Tolerance）',
            body: '年满 21 周岁的驾驶员，血液酒精浓度（BAC）达到或超过 0.08% 即属违法酒驾；未满 21 周岁的驾驶员适用加州零容忍法（Zero Tolerance），BAC 达到或超过 0.01% 即属违法。酒驾（DUI）法规同样适用于轻便摩托车（Moped）、机动两轮车（Motor-Driven Cycle）和机动滑板车（Motorized Scooter），且同样禁止在大麻或致困药物影响下驾驶。'
          },
          {
            heading: '默示同意法（Implied Consent）',
            body: '在加州公共道路上驾驶机动车辆，即视为您已默示同意在因涉嫌 DUI 被捕时接受执法人员的酒精或药物检测（呼气、血液或尿液检测）。拒绝接受检测将导致驾驶执照被立即吊扣或吊销至少 1 年。'
          },
          {
            heading: '车辆保险与事故报告（SR-1）',
            body: '驾驶须登记的机动车辆（包括 Moped）时，必须随身携带财务责任证明（法定最低责任保险）。如发生导致人员受伤、死亡或财产损失超过 $1,000 的交通事故，必须在 10 天内向 DMV 提交 SR-1 事故报告表。'
          }
        ]
      }
    ]
  };
  if (typeof window.registerHandbookTranslation === 'function') {
    window.registerHandbookTranslation('m2', 'zh', data);
  } else {
    window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
    window.DMV_HANDBOOK_I18N['m2'] = window.DMV_HANDBOOK_I18N['m2'] || {};
    window.DMV_HANDBOOK_I18N['m2']['zh'] = data;
  }
})();
