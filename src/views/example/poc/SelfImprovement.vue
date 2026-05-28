<template>
  <div>
    <h2>POC - Charts</h2>
    <div class="w-full lg:w-1/2 xl:w-1/2">
      <div class="uiframe_box mr-0 lg:mr-2 xl:mr-2">
        <!-- 차트 헤더 -->
        <div class="w-full">
          <h3
            class="pt-4 pb-4 border-b border-solid border_color_gray text-xl font-bold text-left"
          >Bar Chart PoC</h3>
        </div>
        <!-- 차트 -->
        <e-chart ref="lineCharts" class="echarts_style adjust_echart" :options="chartOption"></e-chart>
      </div>
    </div>
  </div>
</template>

<script>
import ECharts from 'vue-echarts'
import 'echarts/lib/chart/bar' // bar 차트 사용
import 'echarts/lib/component/tooltip' // 툴팁을 표시하기 위해서 import
import 'echarts/lib/component/legend' // legend 표시하기 위해서 import
import 'echarts/lib/component/markLine'
import OnWindowResize from '@/mixins/OnWindowResize' // window 크기 변경 감지

export default {
  name: 'SelfImprovement_poc',
  components: {
    eChart: ECharts
  },
  mixins: [
    OnWindowResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  data() {
    return {
      chartOption: {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        legend: {
          data: ['실적', '남은 계획 시간']
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'value',
          offset: 0,
          min: 0,
          max: 100
        },
        yAxis: {
          type: 'category',
          data: ['본인']
        },
        series: [
          {
            name: '실적',
            type: 'bar',
            stack: '개발시간',
            label: {
              normal: {
                show: true,
                position: 'insideRight'
              }
            },
            data: [60],
            markLine: {
              lineStyle: {
                normal: {
                  type: 'solid'
                }
              },
              symbol: 'none',
              data: [{ xAxis: 64, name: '자기계획달성목표 (64hr)' }],
              label: {
                formatter: '{b}'
              }
            }
          },
          {
            name: '남은 계획 시간',
            type: 'bar',
            stack: '개발시간',
            label: {
              normal: {
                show: true,
                position: 'insideRight'
              }
            },
            data: [12]
          }
        ]
      }
    }
  }
}
</script>

<style scoped>
.adjust_echart {
  height: 200px;
}
</style>
