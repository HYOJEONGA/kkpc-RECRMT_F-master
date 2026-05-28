<template>
  <div>
    <!-- HTML 정의하는 부분 -->
    <!-- 1차 퍼블리셔가 작업 영역 -->
    <!-- 2차 개발자가 Template 화 작업 진행-->
    <!-- 헤더 영역 -->
    <div class="w-full mb-4 text-left">
      <h2 class="uiframe_tlt_page">ECharts</h2>
    </div>
    <!-- contents 영역 -->
    <div class="flex flex-wrap">
      <div class="flex flex-wrap w-full">
        <!-- line 차트 영역 -->
        <div class="w-full lg:w-1/2 xl:w-1/2">
          <div class="uiframe_box mr-0 lg:mr-2 xl:mr-2">
            <!-- 차트 헤더 -->
            <div class="w-full">
              <h3
                class="pt-4 pb-4 border-b border-solid border_color_gray text-xl font-bold text-left"
              >Line Chart</h3>
            </div>
            <!-- 차트 -->
            <e-chart ref="lineCharts" class="echarts_style" :options="lineChartsOptions"></e-chart>
          </div>
        </div>
        <!-- polar Bar 차트 영역 -->
        <div class="w-full lg:w-1/2 xl:w-1/2">
          <div class="uiframe_box ml-0 lg:ml-2 xl:ml-2">
            <!-- 차트 헤더 -->
            <div class="w-full">
              <h3
                class="pt-4 pb-4 border-b border-solid border_color_gray text-xl font-bold text-left"
              >Polar Bar Chart</h3>
            </div>
            <!-- 차트 -->
            <e-chart ref="polarBarCharts" class="echarts_style" :options="polarBarChartsOptions"></e-chart>
          </div>
        </div>
      </div>
      <div class="w-full">
        <!-- bar 차트 영역 -->
        <div class="uiframe_box">
          <!-- 차트 헤더 -->
          <div class="w-full">
            <h3
              class="pt-4 pb-4 border-b border-solid border_color_gray text-xl font-bold text-left"
            >Bar Chart</h3>
          </div>
          <!-- 차트 -->
          <e-chart ref="barCharts" class="echarts_style" :options="barChartsOptions"></e-chart>
        </div>
      </div>
      <div class="flex flex-wrap w-full">
        <!-- gauge 차트 영역 -->
        <div class="w-full lg:w-1/2 xl:w-1/2">
          <div class="uiframe_box mr-0 lg:mr-2 xl:mr-2">
            <!-- 차트 헤더 -->
            <div class="w-full">
              <h3
                class="w-full pt-4 pb-4 border-b border-solid border_color_gray text-xl font-bold text-left"
              >Gauge Chart</h3>
            </div>
            <!-- 차트 -->
            <e-chart ref="gaugeCharts" class="echarts_style" :options="gaugeChartsOptions"></e-chart>
          </div>
        </div>
        <!-- pie Bar 차트 영역 -->
        <div class="w-full lg:w-1/2 xl:w-1/2">
          <div class="uiframe_box ml-0 lg:ml-2 xl:ml-2">
            <!-- 차트 헤더 -->
            <div class="w-full">
              <h3
                class="pt-4 pb-4 border-b border-solid border_color_gray text-xl font-bold text-left"
              >Pie Chart</h3>
            </div>
            <!-- 차트 -->
            <e-chart ref="pieCharts" class="echarts_style" :options="pieChartsOptions"></e-chart>
          </div>
        </div>
      </div>
      <!-- 실시간 차트 영역 -->
      <div class="w-full">
        <div class="uiframe_box">
          <!-- 차트 헤더 -->
          <div class="w-full">
            <h3
              class="pt-4 pb-4 border-b border-solid border_color_gray text-xl font-bold text-left"
            >Dynamic Chart</h3>
          </div>
          <!-- 차트 -->
          <echart-dynamic/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// 스크립트를 정의하는 부분
// 개발자 작업 영역
// Echarts 에서 사용할 chart type 등에 관한 lib 임포트
// 다른 차트 타입을 사용할 경우 해당 타입 import 시켜줘야함
import ECharts from 'vue-echarts'
import 'echarts/lib/chart/line' // line 차트 사용
import 'echarts/lib/chart/bar' // bar 차트 사용
import 'echarts/lib/chart/gauge' // gauge 차트 사용
import 'echarts/lib/chart/pie' // 파이 차트 사용
import 'echarts/lib/component/polar' // 원형으로 나오는 차트 위해 import
import 'echarts/lib/component/tooltip' // 툴팁을 표시하기 위해서 import
import 'echarts/lib/component/legend' // legend 표시하기 위해서 import
import OnWindowResize from '@/mixins/OnWindowResize' // window 크기 변경 감지
import EchartDynamic from '@/components/EchartDynamic'

export default {
  name: 'EchartExample',
  components: {
    eChart: ECharts,
    EchartDynamic
  },
  mixins: [
    OnWindowResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  // .vue 내부에서 사용되는 model
  // model 기반으로 vue는 동작된다.
  data() {
    return {
      // refs 리스트, 이차트에 접급하기 위한 ref들
      refs: [
        'lineCharts',
        'polarBarCharts',
        'barCharts',
        'gaugeCharts',
        'pieCharts'
      ],
      lineChartsOptions: {
        // line 차트 옵션
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: [
            'category1',
            'category2',
            'category3',
            'category4',
            'category5'
          ]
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
          data: ['1월', '2월', '3월', '4월', '5월', '6월', '7월']
        },
        yAxis: {
          type: 'value'
        },
        color: [
          '#37a2da',
          '#32c5e9',
          '#67e0e3',
          '#9fe6b8',
          '#ffdb5c',
          '#ff9f7f',
          '#867fe4',
          '#96bfff',
          '#3167a2',
          '#150922',
          '#cacaca'
        ],
        series: [
          {
            name: 'category1',
            type: 'line',
            data: [120, 132, 101, 134, 90, 230, 210]
          },
          {
            name: 'category2',
            type: 'line',
            data: [220, 182, 191, 234, 290, 330, 310]
          },
          {
            name: 'category3',
            type: 'line',
            data: [150, 232, 201, 154, 190, 330, 410]
          },
          {
            name: 'category4',
            type: 'line',
            data: [320, 332, 301, 334, 390, 330, 320]
          },
          {
            name: 'category5',
            type: 'line',
            data: [820, 932, 901, 934, 1290, 1330, 1320]
          }
        ]
      },
      polarBarChartsOptions: {
        // polar 바 차트 옵션
        angleAxis: {},
        radiusAxis: {
          type: 'category',
          data: ['category1', 'category2', 'category3', 'category4'],
          z: 10
        },
        // polar 옵션 빈값으로라도 넣어야 동그란 모양으로 출력됨
        polar: {
          center: ['50%', '55%']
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
            type: 'bar',
            data: [1, 2, 3, 4],
            coordinateSystem: 'polar',
            name: 'category1',
            stack: 'a'
          },
          {
            type: 'bar',
            data: [2, 4, 7, 8],
            coordinateSystem: 'polar',
            name: 'category2',
            stack: 'a'
          },
          {
            type: 'bar',
            data: [1, 2, 3, 4],
            coordinateSystem: 'polar',
            name: 'category3',
            stack: 'a'
          },
          {
            type: 'bar',
            data: [1, 2, 3, 4],
            coordinateSystem: 'polar',
            name: 'category4',
            stack: 'a'
          }
        ],
        legend: {
          show: true,
          data: ['category1', 'category2', 'category3', 'category4']
        }
      },
      barChartsOptions: {
        // 일반 바 차트 옵션
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        legend: {
          data: ['City Alpha', 'City Beta', 'City Gamma']
        },
        grid: {
          left: 100
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: {}
          }
        },
        xAxis: {
          type: 'value',
          name: 'Days',
          axisLabel: {
            formatter: '{value}'
          }
        },
        yAxis: {
          type: 'category',
          inverse: true,
          data: ['Sunny', 'Cloudy', 'Showers'],
          axisLabel: {
            formatter: function(value) {
              return '{' + value + '| }\n{value|' + value + '}'
            },
            margin: 20,
            rich: {
              value: {
                lineHeight: 30,
                align: 'center'
              },
              Sunny: {
                height: 40,
                align: 'center'
              },
              Cloudy: {
                height: 40,
                align: 'center'
              },
              Showers: {
                height: 40,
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
            name: 'City Alpha',
            type: 'bar',
            data: [165, 170, 30],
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
            name: 'City Beta',
            type: 'bar',
            label: {
              normal: {
                show: true,
                textBorderColor: '#333',
                textBorderWidth: 2
              }
            },
            data: [150, 105, 110]
          },
          {
            name: 'City Gamma',
            type: 'bar',
            label: {
              normal: {
                show: true,
                textBorderColor: '#333',
                textBorderWidth: 2
              }
            },
            data: [220, 82, 63]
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
              formatter: '{value}kW',
              fontSize: 20
            },
            data: [{ value: 75.5, name: '배터리' }],
            title: {
              fontSize: 14
            },
            itemStyle: {
              color: '#cccccc'
            },
            axisLine: {
              lineStyle: {
                color: [[0.2, '#1c99dc'], [0.8, '#2f4554'], [1, '#08a7c5']]
              }
            }
          }
        ]
      },
      pieChartsOptions: {
        // 파이 차트 옵션
        title: {
          text: 'ESS 인버터',
          subtext: '현재 충/방전량',
          x: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c} ({d}kW)'
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          data: [
            'category1',
            'category2',
            'category3',
            'category4',
            'category5'
          ]
        },
        color: [
          '#37a2da',
          '#96bfff',
          '#968ff5',
          '#ff9f7f',
          '#ffdb5c',
          '#32c5e9',
          '#867fe4',
          '#9fe6b8',
          '#3167a2',
          '#150922',
          '#cacaca'
        ],
        series: [
          {
            name: 'pieSample',
            type: 'pie',
            radius: '65%',
            center: ['50%', '50%'],
            data: [
              { value: 335, name: 'category1' },
              { value: 310, name: 'category2' },
              { value: 234, name: 'category3' },
              { value: 135, name: 'category4' },
              { value: 1548, name: 'category5' }
            ],
            itemStyle: {
              emphasis: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      }
    }
  },
  created() {
    // DOM이 만들어 지기 전 실행 되는 곳
    // Data를 사전에 준비할 경우 사용된다.
  },
  mounted() {
    // DOM에 해당 .vue가 들어가게 되면 실행 되는 곳
    // onload 상태와 동일하다. DOM 이후에 조작할 경우 이곳에서 수행
  },
  computed: {
    // 값이 자주 변경됨에 따라, 관련되어 데이터 혹은 view가 바뀌어야 할 경우 사용
    // method를 바로 연결하면 tic 단위로 계속 실행되기 때문에, 값이 변경할 때만 수행되고,
    // cache로 남는 computed를 활용하는 것이 성능에 좋음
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
  },
  beforeDestroy() {
    // 종료 전에 e차트가 사용한 리소스를 해제해야 하는 작업
    this.refs.forEach(key => {
      this.$refs[key].clear()
      this.$refs[key].dispose()
    })
  }
}
</script>

<style lang="less" scoped>
/* css 혹은 less로 스타일 정의하는 부분 */
/* 퍼블리셔 작업 영역 */

// lang="less"로 <style> 태그에 속성으로 넣어야 less를 사용할 수 있다.
// echart 기본값, width 를 100% 한 이유는 반응형을 위해서임
.echarts_style {
  height: 350px;
  width: 100%;
}
</style>
