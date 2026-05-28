<template>
  <div class="p-4">
    <e-chart ref="lineAreaStyCharts" class="echarts_style" :options="lineAreaStyleCharts"></e-chart>
  </div>
</template>

<script>
import ECharts from 'vue-echarts'
import 'echarts/lib/chart/line' // line 차트 사용
import 'echarts/lib/component/tooltip' // 툴팁을 표시하기 위해서 import
import 'echarts/lib/component/legend' // legend 표시하기 위해서 import
import 'echarts/lib/component/title' // title 표시하기 위해서 import
import OnWindowResize from '@/mixins/OnWindowResize' // window 크기 변경 감지

export default {
  name: 'ChartCompB',
  components: {
    eChart: ECharts
  },
  mixins: [
    OnWindowResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  data() {
    return {
      refs: ['lineAreaStyCharts'],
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
      }
    }
  },
  methods: {
    onWindowResize() {
      this.$refs[this.refs].resize()
    }
  }
}
</script>

<style lang="less" scoped>
.echarts_style {
  height: 400px;
  width: 100%;
}
</style>
