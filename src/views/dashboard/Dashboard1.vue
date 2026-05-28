<template>
  <div class="flex flex-wrap">
    <!-- 타이틀, 셀렉트박스 -->
    <div class="flex w-full mb-2">
      <div class="w-10 m-2">
        <h3 class="w-full text-left text-black leading-loose">SITE</h3>
      </div>
      <div class="w-24 lg:w-32 m-2">
        <select v-model="target.channel" @change="changChannel" class="uiframe_cbo w-full">
          <option
            v-for="channel in target.channels"
            :value="channel.channel"
            :key="'channel-'+channel.channel"
          >{{ channel.name }}</option>
        </select>
      </div>
      <div class="w-24 lg:w-32 m-2">
        <select
          v-model="refreshIntervalTime"
          @change="changIntervalTime"
          class="uiframe_cbo w-full"
        >
          <option
            v-for="intervalTime in intervalTimes"
            :value="intervalTime.time"
            :key="'timer-'+intervalTime.time"
          >{{ intervalTime.text }}</option>
        </select>
      </div>
    </div>
    <!-- 발전정보 영역 -->
    <div class="w-full lg:w-1/3 xl:w-1/6">
      <div class="uiframe_box full_style lg:mr-2">
        <!-- 타이틀 -->
        <div class="label_section_style">
          <h2 class="text-center mb-1 text-2xl">발전정보</h2>
        </div>
        <!-- PV PLANT 테이블 -->
        <div class="multi_table_style w-full">
          <h3 class="text-left pl-3 mb-2">PV PLANT</h3>
          <table class="tbl_box">
            <tr>
              <th>전월발전량</th>
              <td>{{devInfo.pvPlant.prevMonth}} MVh</td>
            </tr>
            <tr>
              <th>당월발전량</th>
              <td>{{devInfo.pvPlant.currentMonth}} MVh</td>
            </tr>
            <tr>
              <th>누적발전량</th>
              <td>{{devInfo.pvPlant.accumulateMonth}} MVh</td>
            </tr>
          </table>
        </div>
        <!-- ESS 테이블 -->
        <div class="multi_table_style w-full">
          <h3 class="text-left pl-3 mb-2">ESS</h3>
          <table class="tbl_box">
            <tr>
              <th>전월발전량</th>
              <td>{{devInfo.ess.prevMonth}} MVh</td>
            </tr>
            <tr>
              <th>당월발전량</th>
              <td>{{devInfo.ess.currentMonth}} MVh</td>
            </tr>
            <tr>
              <th>누적발전량</th>
              <td>{{devInfo.ess.accumulateMonth}} MVh</td>
            </tr>
          </table>
        </div>
        <!-- 온도, 일사량 테이블 -->
        <div class="multi_table_style w-full">
          <h3 class="text-left pl-3 mb-2">온도 &#183; 일사량</h3>
          <table class="tbl_box">
            <tr>
              <th>외기온도</th>
              <td>{{devInfo.tempAndIrradiationAmount.outTemp}} ℃</td>
            </tr>
            <tr>
              <th>모듈표면온도</th>
              <td>{{devInfo.tempAndIrradiationAmount.serfaceTemp}} ℃</td>
            </tr>
            <tr>
              <th>수평일사량</th>
              <td>{{devInfo.tempAndIrradiationAmount.levelIrradiationAmount}} W/㎥</td>
            </tr>
            <tr>
              <th>경사일사량</th>
              <td>{{devInfo.tempAndIrradiationAmount.slopeIrradiationAmount}} W/㎥</td>
            </tr>
          </table>
        </div>
      </div>
    </div>
    <!-- 배터리 영역 -->
    <div class="w-full lg:w-1/3 xl:w-1/6">
      <div class="uiframe_box full_style lg:mr-2">
        <!-- 타이틀 -->
        <div class="label_section_style">
          <h2 class="text-center mb-1 text-2xl">배터리</h2>
          <h3 class="text-center text-lg">SOC</h3>
        </div>
        <!-- 이차트 -->
        <e-chart ref="batteryGaugeCharts" class="echarts_style" :options="battery.aChartOptions"></e-chart>
        <!--이차트 텍스트 -->
        <div class="h1_section_style">
          <h3 class="text-center text-3xl">{{battery.batteryState}}</h3>
          <h3 class="text-center mb-5 text-3xl">{{battery.batteryValue}} kW</h3>
        </div>
        <!-- 상세 테이블 -->
        <div class="table_section_style w-full">
          <table class="tbl_box">
            <tr>
              <th>SOC</th>
              <td>{{battery.table.soc}} %</td>
            </tr>
            <tr>
              <th>SOH</th>
              <td>{{battery.table.soh}} %</td>
            </tr>
            <tr>
              <th>배터리전압</th>
              <td>{{battery.table.batteryBalance}}</td>
            </tr>
            <tr>
              <th>배터리전류</th>
              <td>{{battery.table.batteryElectricCurrent}} A</td>
            </tr>
            <tr>
              <th>렉최고온도</th>
              <td>{{battery.table.rakeMaxTemp}} ℃</td>
            </tr>
            <tr>
              <th>렉최저온도</th>
              <td>{{battery.table.rakeMinTemp}} ℃</td>
            </tr>
          </table>
        </div>
        <!-- 운행정보 -->
        <div>
          <h3 class="text-left mb-2 pl-3">운행정보</h3>
          <traffic-light :raceInfo="battery.raceInfo"/>
        </div>
      </div>
    </div>
    <!-- 태양광인버터 영역 -->
    <div class="w-full lg:w-1/3 xl:w-1/6">
      <div class="uiframe_box full_style lg:mr-2">
        <!-- 타이틀 -->
        <div class="label_section_style">
          <h2 class="text-center mb-1 text-2xl">태양광인버터</h2>
          <h3 class="text-center text-lg">현재발전량</h3>
        </div>
        <!-- 이차트 -->
        <e-chart
          ref="solarInverterGaugeCharts"
          class="echarts_style"
          :options="solarInverter.aChartOptions"
        ></e-chart>
        <!-- 이차트 텍스트 -->
        <div class="h1_section_style">
          <h3 class="text-center mb-5 text-3xl">{{solarInverter.value}} kW</h3>
        </div>
        <!-- 상세 테이블 -->
        <div class="table_section_style w-full">
          <table class="tbl_box">
            <tr>
              <th>입력전력</th>
              <td>{{solarInverter.table.inputPower}} kW</td>
            </tr>
            <tr>
              <th>출력전력</th>
              <td>{{solarInverter.table.outputPower}} kW</td>
            </tr>
            <tr>
              <th>일간누적발전량</th>
              <td>{{solarInverter.table.dayAccumulateDev}} kWh</td>
            </tr>
            <tr>
              <th>일간누적시간</th>
              <td>{{solarInverter.table.dayAccumulateTime}} h1</td>
            </tr>
            <tr>
              <th>총누적발전량</th>
              <td>{{solarInverter.table.allAccumulateDev}} MWh</td>
            </tr>
          </table>
        </div>
        <!-- 운행정보 -->
        <div>
          <h3 class="text-left mb-2 pl-3">운행정보</h3>
          <traffic-light :raceInfo="solarInverter.raceInfo"/>
        </div>
      </div>
    </div>
    <!-- ESS 인버터 영역 -->
    <div class="w-full lg:w-1/3 xl:w-1/6">
      <div class="uiframe_box full_style lg:mr-2">
        <!-- 타이블 -->
        <div class="label_section_style">
          <h2 class="text-center mb-1 text-2xl">ESS 인버터</h2>
          <h3 class="text-center text-lg">현재 충 &#183; 방전력</h3>
        </div>
        <!-- 이차트 -->
        <e-chart
          ref="essInverterGaugeCharts"
          class="echarts_style"
          :options="essInverter.aChartOptions"
        ></e-chart>
        <!-- 이차트 텍스트 -->
        <div class="h1_section_style">
          <h3 class="text-center text-3xl">{{essInverter.essState}}</h3>
          <h3 class="text-center mb-5 text-3xl">{{essInverter.essValue}} kW</h3>
        </div>
        <!-- 상세 테이블 -->
        <div class="table_section_style w-full">
          <table class="tbl_box">
            <tr>
              <th>입력전력</th>
              <td>{{essInverter.table.inputPower}} kW</td>
            </tr>
            <tr>
              <th>출력전력</th>
              <td>{{essInverter.table.outputPower}} kW</td>
            </tr>
            <tr>
              <th>일간누적충전량</th>
              <td>{{essInverter.table.dayAccumulateCharge}} kWh</td>
            </tr>
            <tr>
              <th>일간누적방전량</th>
              <td>{{essInverter.table.dayAccumulateDischarge}} kWh</td>
            </tr>
            <tr>
              <th>총누적충전량</th>
              <td>{{essInverter.table.allAccumulateCharge}} MWh</td>
            </tr>
            <tr>
              <th>총누적방전량</th>
              <td>{{essInverter.table.allAccumulateDischarge}} MWh</td>
            </tr>
          </table>
        </div>
        <!-- 운행정보 -->
        <div>
          <h3 class="text-left mb-2 pl-3">운행정보</h3>
          <traffic-light :raceInfo="essInverter.raceInfo"/>
        </div>
      </div>
    </div>
    <!-- 계통 영역 -->
    <div class="w-full lg:w-1/3 xl:w-1/6">
      <div class="uiframe_box full_style lg:mr-2">
        <!-- 타이틀 -->
        <div class="label_section_style">
          <h2 class="text-center mb-1 text-2xl">계통</h2>
          <h3 class="text-center text-lg">현재발전량</h3>
        </div>
        <!-- 이차트 -->
        <e-chart ref="systemGaugeCharts" class="echarts_style" :options="system.aChartOptions"></e-chart>
        <!-- 이차트 텍스트 -->
        <div class="h1_section_style">
          <h3 class="text-center mb-5 text-3xl">{{system.value}} kW</h3>
        </div>
        <!-- 상세테이블 -->
        <div class="table_section_style w-full">
          <table class="tbl_box">
            <tr>
              <th>SOC</th>
              <td>{{system.table.availableElec}} kW</td>
            </tr>
            <tr>
              <th>SOH</th>
              <td>{{system.table.invalidityElec}} kW</td>
            </tr>
            <tr>
              <th>배터리전압</th>
              <td>{{system.table.frequency}} Hz</td>
            </tr>
            <tr>
              <th>배터리전류</th>
              <td>{{system.table.powerFactor}} %</td>
            </tr>
            <tr>
              <th>렉최고온도</th>
              <td>{{system.table.allAccumulateDev}} MWh</td>
            </tr>
          </table>
        </div>
        <!-- 운행정보 -->
        <div>
          <h3 class="text-left mb-2 pl-3">운행정보</h3>
          <traffic-light :raceInfo="system.raceInfo"/>
        </div>
      </div>
    </div>
    <!-- 공조설비 영역 -->
    <div class="w-full lg:w-1/3 xl:w-1/6">
      <div class="uiframe_box full_style lg:mr-2">
        <!-- 타이틀 -->
        <div class="label_section_style">
          <h2 class="text-center mb-1 text-2xl">공조설비</h2>
        </div>
        <!-- 이차트 -->
        <e-chart
          ref="airConditioningEquipGaugeCharts"
          class="echarts_style"
          :options="airConditioningEquip.aChartOptions"
        ></e-chart>
        <!-- 이차트 텍스트 -->
        <div class="h1_section_style">
          <h3 class="text-center text-3xl">{{airConditioningEquip.airConditioningType}}</h3>
          <h3 class="text-center mb-5 text-3xl">{{airConditioningEquip.airConditioningValue}} ℃</h3>
        </div>
        <!-- 상세 테이블 -->
        <div class="table_section_style w-full">
          <table class="tbl_box">
            <tr>
              <th>SOC</th>
              <td>{{airConditioningEquip.table.setTemp}} %</td>
            </tr>
            <tr>
              <th>SOH</th>
              <td>{{airConditioningEquip.table.panSpeed}} %</td>
            </tr>
            <tr>
              <th>배터리전압</th>
              <td>{{airConditioningEquip.table.mode}}</td>
            </tr>
          </table>
        </div>
        <!-- 운행정보 -->
        <div>
          <h3 class="text-left mb-2 pl-3">운행정보</h3>
          <traffic-light :raceInfo="airConditioningEquip.raceInfo"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import TrafficLight from '@/components/dashboard/TrafficLight'
import greenSampleApi from '@/api/common/greenSample'
import { mergeDeep } from '@/utils/merge'
// Echarts 에서 사용할 chart type 등에 관한 lib 임포트
// 다른 차트 타입을 사용할 경우 해당 타입 import 시켜줘야함
import ECharts from 'vue-echarts'
import 'echarts/lib/chart/gauge' // gauge 차트 사용
import 'echarts/lib/component/legend' // legend 표시하기 위해서 import
import OnWindowResize from '@/mixins/OnWindowResize' // window 크기 변경 감지

function createChartOption({ name, min, max, suffix, value }) {
  return {
    tooltip: {
      formatter: '{a} <br/>{b} : {c}kW'
    },
    toolbox: {
      feature: {
        restore: {},
        saveAsImage: {}
      }
    },
    series: [
      {
        name: name,
        type: 'gauge',
        detail: {
          formatter: '{value}' + suffix,
          fontSize: 20,
          padding: [80, 0, 0, 0]
        },
        data: [{ value: value, name: '배터리' }],
        title: {
          fontSize: 20
        },
        min: min,
        max: max,
        axisLine: {
          lineStyle: {
            color: [[0.2, '#1c99dc'], [0.8, '#2f4554'], [1, '#08a7c5']]
          }
        }
      }
    ]
  }
}

export default {
  name: 'Dashboard1',
  components: {
    TrafficLight,
    eChart: ECharts
  },
  mixins: [
    OnWindowResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  data() {
    return {
      target: {
        channels: [], // 채널 리스트가 이곳에 들어감
        channel: 'ESS_Nedong01',
        device: 'PMS'
      },
      devInfo: {
        // 발전정보
        pvPlant: {
          prevMonth: 0,
          currentMonth: 165.7,
          accumulateMonth: 19455.555
        },
        ess: {
          prevMonth: 0,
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
      battery: {
        // 배터리
        raceInfo: 'green', // 하단 신호등 data(red, yellow, green)
        batteryState: '방전',
        batteryValue: 30.6,
        table: {
          soc: 33.5,
          soh: 100,
          batteryBalance: 709.2,
          batteryElectricCurrent: -43.1,
          rakeMaxTemp: 30.6,
          rakeMinTemp: 25.4
        },
        aChartOptions: createChartOption({
          name: 'batteryGaugeCharts',
          min: 0,
          max: 200,
          suffix: 'kW',
          value: this.batteryValue
        })
      },
      solarInverter: {
        // 태양광 인버터
        raceInfo: 'red', // 하단 신호등 data(red, yellow, green)
        value: 88.9,
        table: {
          inputPower: 88.9,
          outputPower: 88,
          dayAccumulateDev: 1655.9,
          dayAccumulateTime: 4.8,
          allAccumulateDev: 19194.8
        },
        aChartOptions: createChartOption({
          name: 'solarInverterGaugeCharts',
          min: 0,
          max: 200,
          suffix: 'kW',
          value: this.value
        })
      },
      essInverter: {
        // ESS 인버터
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
        aChartOptions: createChartOption({
          name: 'essInverterGaugeCharts',
          min: 0,
          max: 200,
          suffix: 'kW',
          value: this.essValue
        })
      },
      system: {
        // 계통
        raceInfo: 'green', // 하단 신호등 data(red, yellow, green)
        value: 111,
        table: {
          availableElec: 111,
          invalidityElec: 6,
          frequency: 60,
          powerFactor: 99.9,
          allAccumulateDev: 19554.8
        },
        aChartOptions: createChartOption({
          name: 'systemGaugeCharts',
          min: 0,
          max: 200,
          suffix: 'kW',
          value: this.value
        })
      },
      airConditioningEquip: {
        // 공조설비
        raceInfo: 'yellow', // 하단 신호등 data(red, yellow, green)
        airConditioningType: '온도',
        airConditioningValue: 21,
        table: {
          setTemp: 22,
          panSpeed: '1EKS',
          mode: 'Cooling'
        },
        aChartOptions: createChartOption({
          name: 'airConditioningEquipGaugeCharts',
          min: 0,
          max: 100,
          suffix: '℃',
          value: this.airConditioningValue
        })
      },
      intervalHandler: null,
      refreshIntervalTime: 10000, // 화면 재시작 타임은 10000ms
      intervalTimes: [
        // 우 상단 Select에 들어가는 interval Time 리스트
        { time: 5000, text: '5초' },
        { time: 10000, text: '10초' },
        { time: 15000, text: '15초' },
        { time: 30000, text: '30초' },
        { time: 60000, text: '60초' }
      ],
      // refs 리스트, 이차트에 접급하기 위한 ref들
      refs: [
        'batteryGaugeCharts',
        'solarInverterGaugeCharts',
        'essInverterGaugeCharts',
        'systemGaugeCharts',
        'airConditioningEquipGaugeCharts'
      ]
    }
  },
  created: function() {
    this.getChannels()
  },
  mounted: function() {
    // 대시보드 기본 target으로 Data 셋팅
    this.getDatas()
    this.startTimer()
  },
  computed: {},
  methods: {
    getChannels() {
      // 대시보드 화면 상단 Channel 리스트를 출력할 정보를 가져온다.
      greenSampleApi.getChannels().then(res => {
        this.target.channels = res
      }).catch(() => {})
    },
    getDatas() {
      greenSampleApi.getDevInfo(this.target).then(res => {
        // mergeDeep 유틸리티를 이용하여 오브젝트 값을 넣습니다.
        mergeDeep(this.devInfo, res)
      }).catch(() => {})

      greenSampleApi.getBattery(this.target).then(res => {
        mergeDeep(this.battery, res)
        // 차트는 이렇게 따로 집어 넣어야 합니다.
        // 기본 구조가 다르기 때문입니다.
        this.battery.aChartOptions.series[0].data = [res.batteryValue]
      }).catch(() => {})

      greenSampleApi.getSolarInverter(this.target).then(res => {
        mergeDeep(this.solarInverter, res)
        this.solarInverter.aChartOptions.series[0].data = [res.value]
      }).catch(() => {})

      greenSampleApi.getEssInverter(this.target).then(res => {
        mergeDeep(this.essInverter, res)
        this.essInverter.aChartOptions.series[0].data = [res.essValue]
      }).catch(() => {})

      greenSampleApi.getSystem(this.target).then(res => {
        mergeDeep(this.system, res)
        this.system.aChartOptions.series[0].data = [res.value]
      }).catch(() => {})

      greenSampleApi.getAirConditioningEquip(this.target).then(res => {
        mergeDeep(this.airConditioningEquip, res)
        this.airConditioningEquip.aChartOptions.series[0].data = [
          res.airConditioningValue
        ]
      }).catch(() => {})
    },
    changChannel() {
      // 대시보드 화면 상단 Channel 리스트 변경 시, 기준 target 값이 변경되어 화면이 재 셋팅 되어야 함
      this.refreshTimer()
    },
    changIntervalTime() {
      // 조회 Interval 시간 변경 시, 다시 타이머가 구성된다.
      this.refreshTimer()
    },
    refreshTimer() {
      this.stopTimer()
      // 변경된 값으로 재 요청
      this.getDatas()
      // 타이머 재 시작
      this.startTimer()
    },
    startTimer() {
      this.intervalHandler = setInterval(() => {
        this.getDatas()
      }, this.refreshIntervalTime)
    },
    stopTimer() {
      if (this.intervalHandler) clearInterval(this.intervalHandler)
      this.intervalHandler = null
    },
    onWindowResize() {
      this.refs.forEach(key => {
        this.$refs[key].resize()
      })
    }
  },
  beforeDestroy() {
    if (this.intervalHandler) clearInterval(this.intervalHandler)
    this.intervalHandler = null
  }
}
</script>

<style lang="less" scoped>
// 각 영역의 전체 스타일
.full_style {
  height: 715px;
  padding: 15px;
}
// 하이차트 하단부 h1 태그로 정의된 영역 스타일
.h1_section_style {
  height: 80px;
  h3 {
    height: 32px;
    line-height: 32px;
  }
}
// 6개 영역 내 상단 라벨 스타일
.label_section_style {
  padding-top: 5px;
  margin-bottom: 10px;
  height: 45px;
  h2 {
    height: 24px;
    line-height: 24px;
  }
  h3 {
    height: 18px;
    line-height: 18px;
  }
}
// table 영역 스타일
.table_section_style {
  border-left: 20px;
  border-right: 20px;
  margin-bottom: 20px;
  height: 222px;
}
// 테이블만 여러개 있는 경우 스타일
.multi_table_style {
  border-left: 20px;
  border-right: 20px;
  margin-bottom: 10px;
  height: 190px;
  h3 {
    height: 18px;
    line-height: 18px;
  }
}

table tr {
  line-height: 16px;
}

// table 태그 아래의 th 태그 스타일
table th {
  text-align: left;
  border-bottom: 1px solid #757984;
  padding: 10px;
  word-break: keep-all;
}
// table 태그 아래의 td 태그 스타일
table td {
  text-align: right;
  border-bottom: 1px solid #757984;
  padding: 10px;
}
// 이차트 영역 스타일
.echarts_style {
  height: 240px;
  width: 100%;
}
</style>
