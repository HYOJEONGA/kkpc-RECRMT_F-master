<template>
  <div class="p-4 lg:mr-2 lg:section_h_400">
    <h3 class="pb-2 mb-2 border-b border-solid border_color_gray text-xl font-normal text-left">발전정보</h3>
    <e-chart ref="barCharts" class="echarts_style" :options="barChartsOptions"></e-chart>
  </div>
</template>

<script>
import ECharts from 'vue-echarts'
import 'echarts/lib/chart/bar' // bar 차트 사용
import 'echarts/lib/component/tooltip' // 툴팁을 표시하기 위해서 import
import 'echarts/lib/component/legend' // legend 표시하기 위해서 import
import 'echarts/lib/component/title' // title 표시하기 위해서 import
import OnWindowResize from '@/mixins/OnWindowResize' // window 크기 변경 감지

export default {
  name: 'ChartCompC',
  components: {
    eChart: ECharts
  },
  mixins: [
    OnWindowResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  data() {
    return {
      refs: ['barCharts'],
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
          // width: '100%',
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
      }
    }
  },
  methods: {
    // windowResize 이벤트가 발생하면 Echart도 resize 해준다.
    onWindowResize() {
      this.$refs[this.refs].resize()
    }
  }
}
</script>

<style lang="less" scoped>
.echarts_style {
  height: 310px;
  width: 100%;
}
</style>
