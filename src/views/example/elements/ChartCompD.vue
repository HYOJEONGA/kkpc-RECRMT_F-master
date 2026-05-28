<template>
  <div class="p-4 lg:section_h_400">
    <h3
      class="pb-2 mb-2 border-b border-solid border_color_gray text-xl font-normal text-left"
    >공조설비 온도</h3>
    <e-chart ref="gaugeCharts" class="echarts_style" :options="gaugeChartsOptions"></e-chart>
  </div>
</template>

<script>
import ECharts from 'vue-echarts'
import 'echarts/lib/chart/gauge' // gauge 차트 사용
import 'echarts/lib/component/tooltip' // 툴팁을 표시하기 위해서 import
import 'echarts/lib/component/legend' // legend 표시하기 위해서 import
import 'echarts/lib/component/title' // title 표시하기 위해서 import
import OnWindowResize from '@/mixins/OnWindowResize' // window 크기 변경 감지

export default {
  name: 'ChartCompD',
  components: {
    eChart: ECharts
  },
  mixins: [
    OnWindowResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  data() {
    return {
      refs: ['gaugeCharts'],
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
