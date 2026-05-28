<template>
  <div>
    <!-- 상단 배너영역 -->
    <div class="flex flex-wrap">
      <!-- 배너 1 -->
      <div class="w-full lg:w-2/3 lg:h-32 flex flex-wrap">
        <div class="uiframe_box flex w-full rounded-lg lg:mr-2 text-center text-lg">
          <div class="w-1/3">
            <dl>
              <dt class="txt_color_gray01">Station</dt>
              <dd class="txt_color_gray02 text-4xl">{{devInfo.topInfo.station}}</dd>
            </dl>
          </div>
          <div class="w-1/3 border-l border-r border-solid border_color_gray">
            <dl>
              <dt class="txt_color_gray01">
                <span class="hidden lg:inline-block">New</span> Message
              </dt>
              <dd class="txt_color_gray02 text-4xl">{{devInfo.topInfo.message}}</dd>
            </dl>
          </div>
          <div class="w-1/3">
            <dl>
              <dt class="txt_color_gray01">To do list</dt>
              <dd class="txt_color_gray02 text-4xl">{{devInfo.topInfo.toDoList}}</dd>
            </dl>
          </div>
        </div>
      </div>
      <!-- 배너 2 -->
      <div class="w-full lg:w-1/3 lg:h-32 flex flex-wrap">
        <div
          class="uiframe_box flex w-full rounded-lg text-center text-lg text-white banner_bg_color"
        >
          <div class="w-1/2 leading-normal">
            <p class="text-4xl lg:text-5xl border-r border-solid border-green-lightest">
              {{devInfo.topInfo.weather}}
              <span class="text-base ml-1">℃</span>
            </p>
          </div>
          <div class="w-1/2 leading-normal">
            <p class="text-4xl lg:text-5xl">
              {{devInfo.topInfo.solarPowerGeneration}}
              <span class="text-base ml-1">㎍/㎥</span>
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- 이차트 1 -->
    <div class="uiframe_box rounded-lg">
      <e-chart ref="lineAreaStyCharts" class="echarts_style" :options="lineAreaStyleCharts"></e-chart>
    </div>
    <!-- 테이블, 이차트 영역 -->
    <div class="flex flex-wrap">
      <!-- 이차트 1 -->
      <div class="w-full lg:w-1/3">
        <div class="uiframe_box rounded-lg lg:mr-2 lg:section_h_400">
          <h3
            class="pb-2 mb-2 border-b border-solid border_color_gray text-xl font-normal text-left"
          >발전정보</h3>
          <e-chart ref="barCharts" class="echarts_style" :options="barChartsOptions"></e-chart>
        </div>
      </div>
      <!-- 이차트 2 -->
      <div class="w-full lg:w-1/3">
        <div class="uiframe_box rounded-lg lg:mr-2 lg:section_h_400">
          <h3
            class="pb-2 mb-2 border-b border-solid border_color_gray text-xl font-normal text-left"
          >공조설비 온도</h3>
          <e-chart ref="gaugeCharts" class="echarts_style" :options="gaugeChartsOptions"></e-chart>
        </div>
      </div>
      <!-- 테이블 -->
      <div class="w-full lg:w-1/3">
        <div
          class="uiframe_box rounded-lg text-white banner_bg_color lg:section_h_400 text-left lg:text-lg"
        >
          <h3
            class="pb-2 border-b border-solid border-white text-lg lg:text-xl font-normal"
          >계통 현재발전량</h3>
          <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
            <dt class="w-1/3">SOvC</dt>
            <dd class="w-2/3 text-right">{{devInfo.currentGenerationOfSystem.sovc}} kW</dd>
          </dl>
          <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
            <dt class="w-1/3">SOH</dt>
            <dd class="w-2/3 text-right">{{devInfo.currentGenerationOfSystem.soh}} kW</dd>
          </dl>
          <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
            <dt class="w-1/3">배터리전압</dt>
            <dd class="w-2/3 text-right">{{devInfo.currentGenerationOfSystem.batteryVoltage}} Hz</dd>
          </dl>
          <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
            <dt class="w-1/3">배터리전류</dt>
            <dd class="w-2/3 text-right">{{devInfo.currentGenerationOfSystem.batteryCurrent}} %</dd>
          </dl>
          <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
            <dt class="w-1/3">렉최고온도</dt>
            <dd
              class="w-2/3 text-right"
            >{{devInfo.currentGenerationOfSystem.rackMaximumTemperature}} MWh</dd>
          </dl>
        </div>
      </div>
    </div>
    <!-- 캘린더, 이차트 영역 -->
    <div class="flex flex-wrap">
      <!-- 하이차트 -->
      <div class="w-full lg:w-2/3">
        <div class="uiframe_box rounded-lg lg:mr-2">
          <e-chart ref="lineCharts" class="echarts_style_268" :options="lineChartsOptions"></e-chart>
        </div>
      </div>
      <!-- 캘린더 -->
      <div class="w-full lg:w-1/3">
        <div class="calendar_frame_box rounded-lg main_sec_calendar lg:section_h_305">
          <div class="calendar_area">
            <div class="calendar_head rounded-t-lg md:calendar_head_md">
              <button
                type="button"
                class="btn_direction btn_prev_year inline-block whitespace-no-wrap bg-no-repeat bg-center"
              >이전 년도</button>
              <button
                type="button"
                class="btn_direction btn_prev_month inline-block whitespace-no-wrap bg-no-repeat bg-center"
              >이전 월</button>
              <h3 class="title inline-block md:title_md">2019 February</h3>
              <button
                type="button"
                class="btn_direction btn_next_month inline-block whitespace-no-wrap bg-no-repeat bg-center"
              >다음 월</button>
              <button
                type="button"
                class="btn_direction btn_next_year inline-block whitespace-no-wrap bg-no-repeat bg-center"
              >다음 년도</button>
            </div>
            <div class="calendar_body md:calendar_body_md">
              <table class="table_calendar w-full md:table_calendar_md">
                <caption class="tts">달력</caption>
                <thead>
                  <tr>
                    <th scope="col">Sun</th>
                    <th scope="col">Mon</th>
                    <th scope="col">Tue</th>
                    <th scope="col">Wed</th>
                    <th scope="col">Thu</th>
                    <th scope="col">Fri</th>
                    <th scope="col">Sat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="prev_month">27</td>
                    <td class="prev_month">28</td>
                    <td class="prev_month">29</td>
                    <td class="prev_month">30</td>
                    <td class="prev_month">31</td>
                    <td>1</td>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>4</td>
                    <td>5</td>
                    <td>6</td>
                    <td>7</td>
                    <td>8</td>
                    <td>9</td>
                  </tr>
                  <tr>
                    <td>10</td>
                    <td>11</td>
                    <td>12</td>
                    <td>13</td>
                    <td>14</td>
                    <td class="today">15</td>
                    <td>16</td>
                  </tr>
                  <tr>
                    <td>17</td>
                    <td>18</td>
                    <td>19</td>
                    <td>20</td>
                    <td>21</td>
                    <td>22</td>
                    <td>23</td>
                  </tr>
                  <tr>
                    <td>24</td>
                    <td>25</td>
                    <td>26</td>
                    <td>27</td>
                    <td>28</td>
                    <td class="next_month">1</td>
                    <td class="next_month">2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Echarts 에서 사용할 chart type 등에 관한 lib 임포트
// 다른 차트 타입을 사용할 경우 해당 타입 import 시켜줘야함
import ECharts from 'vue-echarts'
import 'echarts/lib/chart/line' // line 차트 사용
import 'echarts/lib/chart/bar' // bar 차트 사용
import 'echarts/lib/chart/gauge' // gauge 차트 사용
import 'echarts/lib/component/tooltip' // 툴팁을 표시하기 위해서 import
import 'echarts/lib/component/legend' // legend 표시하기 위해서 import
import 'echarts/lib/component/title' // title 표시하기 위해서 import
import OnWindowResize from '@/mixins/OnWindowResize' // window 크기 변경 감지

export default {
  name: 'Dashboard3',
  components: {
    eChart: ECharts
  },
  mixins: [
    OnWindowResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  data() {
    return {
      // refs 리스트, 이차트에 접급하기 위한 ref들
      refs: ['lineAreaStyCharts', 'barCharts', 'gaugeCharts', 'lineCharts'],
      lineAreaStyleCharts: {
        // line 차트 옵션
        title: {
          text: '발전 추세'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            label: {
              backgroundColor: '#6a7985'
            }
          }
        },
        legend: {
          data: ['ABACUS1', 'ABACUS2', 'ABACUS3'],
          top: 25,
          right: 0
        },
        toolbox: {
          feature: {
            saveAsImage: {}
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday'
          ]
        },
        yAxis: {
          type: 'value'
        },
        color: [
          '#ffb121',
          '#f872a1',
          '#968ff5',
          '#32c5e9',
          '#ffdb5c',
          '#ff9f7f',
          '#867fe4',
          '#37a2da',
          '#9fe6b8',
          '#150922',
          '#cacaca'
        ],
        series: [
          {
            name: 'ABACUS1',
            type: 'line',
            smooth: true,
            areaStyle: {},
            data: [3, 4, 3, 5, 4, 10, 12]
          },
          {
            name: 'ABACUS2',
            type: 'line',
            smooth: true,
            areaStyle: {},
            data: [1, 3, 4, 3, 3, 5, 4]
          },
          {
            name: 'ABACUS3',
            type: 'line',
            smooth: true,
            areaStyle: {},
            data: [5, 1, 1, 4, 2, 1, 2]
          }
        ]
      },
      barChartsOptions: {
        // bar 차트 영역
        title: {
          text: 'Historic World Population by Region',
          textStyle: {
            fontSize: 14
          },
          subtext: 'Source: Wikipedia.org',
          sublink: 'https://en.wikipedia.org/wiki/World_population',
          subtextStyle: {
            fontSize: 12
          }
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        legend: {
          data: ['SYSTEM', 'PV PLANT', 'ESS'],
          bottom: 10
        },
        grid: {
          left: 90
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: {}
          }
        },
        xAxis: {
          type: 'value',
          axisLabel: {
            formatter: '{value}'
          }
        },
        yAxis: {
          type: 'category',
          inverse: true,
          data: ['전월발전량', '당월발전량', '누적발전량'],
          axisLabel: {
            formatter: function(value) {
              return value
            },
            margin: 20,
            rich: {
              value: {
                lineHeight: 30,
                align: 'center'
              }
            }
          }
        },
        color: [
          '#ffb121',
          '#f872a1',
          '#968ff5',
          '#32c5e9',
          '#ffdb5c',
          '#ff9f7f',
          '#867fe4',
          '#37a2da',
          '#9fe6b8',
          '#150922',
          '#cacaca'
        ],
        series: [
          {
            name: 'SYSTEM',
            type: 'bar',
            data: [107, 31, 635],
            label: {
              normal: {
                show: true,
                textBorderColor: '#333',
                textBorderWidth: 2
              }
            },
            markPoint: {
              symbolSize: 1,
              symbolOffset: [0, '50%'],
              label: {
                normal: {
                  formatter: '{a|{a}\n}{b|{b} }{c|{c}}',
                  backgroundColor: 'rgb(242,242,242)',
                  borderColor: '#aaa',
                  borderWidth: 1,
                  borderRadius: 4,
                  padding: [4, 10],
                  lineHeight: 26,
                  position: 'right',
                  distance: 20,
                  rich: {
                    a: {
                      align: 'center',
                      color: '#fff',
                      fontSize: 18,
                      textShadowBlur: 2,
                      textShadowColor: '#000',
                      textShadowOffsetX: 0,
                      textShadowOffsetY: 1,
                      textBorderColor: '#333',
                      textBorderWidth: 2
                    },
                    b: {
                      color: '#333'
                    },
                    c: {
                      color: '#ff8811',
                      textBorderColor: '#000',
                      textBorderWidth: 1,
                      fontSize: 22
                    }
                  }
                }
              },
              data: [
                { type: 'max', name: 'max days: ' },
                { type: 'min', name: 'min days: ' }
              ]
            }
          },
          {
            name: 'PV PLANT',
            type: 'bar',
            label: {
              normal: {
                show: true,
                textBorderColor: '#333',
                textBorderWidth: 2
              }
            },
            data: [133, 156, 947]
          },
          {
            name: 'ESS',
            type: 'bar',
            label: {
              normal: {
                show: true,
                textBorderColor: '#333',
                textBorderWidth: 2
              }
            },
            data: [814, 841, 714]
          }
        ]
      },
      gaugeChartsOptions: {
        // gauge 차트 옵션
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
            name: 'gaugeSample',
            type: 'gauge',
            detail: {
              formatter: '{value}℃',
              fontSize: 20,
              padding: [80, 0, 0, 0]
            },
            data: [{ value: 80, name: '온도' }],
            title: {
              fontSize: 14
            },
            axisLine: {
              lineStyle: {
                color: [[0.2, '#1c99dc'], [0.8, '#2f4554'], [1, '#08a7c5']]
              }
            }
          }
        ]
      },
      lineChartsOptions: {
        title: {
          text: 'Monthly Average Temperature',
          textStyle: {
            fontSize: 14
          },
          subtext: 'Source: Wikipedia.org',
          subtextStyle: {
            fontSize: 12
          }
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ['Usan', 'Goliat', 'Shawe', 'Chevron', 'Statoil'],
          right: 0,
          top: 24
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        toolbox: {
          feature: {
            saveAsImage: {}
          }
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec'
          ]
        },
        yAxis: {
          type: 'value'
        },
        color: [
          '#ffb121',
          '#f872a1',
          '#968ff5',
          '#32c5e9',
          '#ffdb5c',
          '#ff9f7f',
          '#867fe4',
          '#37a2da',
          '#9fe6b8',
          '#150922',
          '#cacaca'
        ],
        series: [
          {
            name: 'Usan',
            type: 'line',
            data: [
              7.0,
              6.9,
              9.5,
              14.5,
              18.4,
              21.5,
              25.2,
              26.5,
              23.3,
              18.3,
              13.9,
              9.6
            ]
          },
          {
            name: 'Goliat',
            type: 'line',
            data: [
              3.9,
              4.2,
              5.7,
              8.5,
              11.9,
              15.2,
              17.0,
              16.6,
              14.2,
              10.3,
              6.6,
              4.8
            ]
          },
          {
            name: 'Shawe',
            type: 'line',
            data: [
              38.9,
              34.2,
              32.7,
              30.5,
              25.9,
              26.2,
              27.0,
              28.6,
              29.2,
              32.3,
              36.6,
              38.8
            ]
          },
          {
            name: 'Chevron',
            type: 'line',
            data: [
              31.9,
              34.2,
              35.7,
              38.5,
              38.9,
              38.9,
              39.0,
              38.6,
              38.2,
              38.1,
              35.6,
              34.8
            ]
          },
          {
            name: 'Statoil',
            type: 'line',
            data: [
              36.9,
              34.2,
              35.7,
              38.5,
              31.9,
              35.2,
              27.0,
              26.6,
              24.2,
              20.3,
              26.6,
              24.8
            ]
          }
        ]
      },
      devInfo: {
        topInfo: {
          station: 20,
          message: 47,
          toDoList: 570,
          weather: 8,
          solarPowerGeneration: 47
        },
        currentGenerationOfSystem: {
          sovc: 111,
          soh: 35,
          batteryVoltage: 60,
          batteryCurrent: 99.9,
          rackMaximumTemperature: 132456.8
        }
      }
    }
  },
  methods: {
    // .vue 내부에서 사용되는 함수를 정의한다.
    // 이벤트에 따라 실행하거나, 내부적으로 사용되는 함수들을 정의한다.
    // windowResize 이벤트가 발생하면 Echart도 resize 해준다.
    onWindowResize() {
      this.refs.forEach(key => {
        this.$refs[key].resize()
      })
    }
  }
}
</script>

<style lang="less" scoped>
// echart 기본값, width 를 100% 한 이유는 반응형을 위해서임
.echarts_style {
  height: 350px;
  width: 100%;
}
.echarts_style_268 {
  height: 268px;
  width: 100%;
}
</style>
