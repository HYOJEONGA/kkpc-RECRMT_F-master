export default function () {
  return {
    devInfo: { // 발전정보
      pvPlant: {
        prevMonth: _.random(0, 200),
        currentMonth: 165.7,
        accumulateMonth: 19455.555
      },
      ess: {
        prevMonth: _.random(0, 200),
        currentMonth: 165.7,
        accumulateMonth: 19455.555
      },
      tempAndIrradiationAmount: {
        outTemp: 24.7,
        serfaceTemp: 30.6,
        levelIrradiationAmount: 274,
        slopeIrradiationAmount: 233
      }
    },
    battery: { // 배터리
      raceInfo: 'green', // 하단 신호등 data(red, yellow, green)
      batteryState: '방전',
      batteryValue: 30.6,
      table: {
        soc: _.random(0, 100),
        soh: 100,
        batteryBalance: 709.2,
        batteryElectricCurrent: -43.1,
        rakeMaxTemp: 30.6,
        rakeMinTemp: 25.4
      },
      chart: _.random(0, 200)
    },
    solarInverter: { // 태양광 인버터
      raceInfo: 'red', // 하단 신호등 data(red, yellow, green)
      value: 88.9,
      table: {
        inputPower: 88.9,
        outputPower: 88,
        dayAccumulateDev: 1655.9,
        dayAccumulateTime: 4.8,
        allAccumulateDev: 19194.8
      },
      chart: _.random(0, 200)
    },
    essInverter: { // ESS 인버터
      raceInfo: 'red', // 하단 신호등 data(red, yellow, green)
      essState: '방전',
      essValue: 30,
      table: {
        inputPower: 30,
        outputPower: -30,
        dayAccumulateCharge: 27,
        dayAccumulateDischarge: 14,
        allAccumulateCharge: 0,
        allAccumulateDischarge: 0
      },
      chart: _.random(0, 200)
    },
    system: { // 계통
      raceInfo: 'green', // 하단 신호등 data(red, yellow, green)
      value: 111,
      table: {
        availableElec: 111,
        invalidityElec: 6,
        frequency: 60,
        powerFactor: 99.9,
        allAccumulateDev: 19554.8
      },
      chart: _.random(0, 200)
    },
    airConditioningEquip: { // 공조설비
      raceInfo: 'yellow', // 하단 신호등 data(red, yellow, green)
      airConditioningType: '온도',
      airConditioningValue: 21,
      table: {
        setTemp: 22,
        panSpeed: '1EKS',
        mode: 'Cooling'
      },
      chart: _.random(0, 100)
    },
    channel: [ // 대시보드에서 사용하는 Select box에 들어가는 요소 값
      {
        channel: 'ESS_Jangsu',
        name: '장수'
      },
      {
        channel: 'ESS_Nedong01',
        name: '내동'
      },
      {
        channel: 'ESS_Hanlight01',
        name: '한빛'
      }
    ]
  }
}
