<template>
  <e-chart ref="lineCharts" class="echarts_style_261 p-4" :options="lineChartsOptions"></e-chart>
</template>

<script>
import ECharts from 'vue-echarts'
import 'echarts/lib/chart/line' // line 차트 사용
import 'echarts/lib/component/tooltip' // 툴팁을 표시하기 위해서 import
import 'echarts/lib/component/legend' // legend 표시하기 위해서 import
import 'echarts/lib/component/title' // title 표시하기 위해서 import
import OnWindowResize from '@/mixins/OnWindowResize' // window 크기 변경 감지

export default {
  name: 'ChartCompE',
  components: {
    eChart: ECharts
  },
  mixins: [
    OnWindowResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  data() {
    return {
      refs: ['lineCharts'],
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
.echarts_style_261 {
  height: 261px;
  width: 100%;
}
</style>
