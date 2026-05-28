<template>
  <!-- 실시간 차트 영역 -->
  <div class="w-full">
    <!-- 차트 -->
    <e-chart ref="dynamicCharts" class="echarts_style" :options="dynamicChartsOptions"></e-chart>
  </div>
</template>

<script>
// 스크립트를 정의하는 부분
// 개발자 작업 영역
import ECharts from 'vue-echarts'
import 'echarts/lib/chart/line' // line 차트 사용
import 'echarts/lib/component/tooltip' // 툴팁을 표시하기 위해서 import
import OnWindowResize from '@/mixins/OnWindowResize' // window 크기 변경 감지

// [ECMA6] export default 된 부분이 외부에서 import로 사용할 수 있게 된다.
export default {
  name: 'EchartDynamic',
  components: {
    eChart: ECharts
  },
  mixins: [
    OnWindowResize() // window 사이즈 변경시 Echart resize 가 자동으로 되지 않아 mixins 에 있는 windowResize 이벤트 사용
  ],
  data() {
    return {
      refs: ['dynamicCharts'],
      loopHandler: '',
      chartData: [],
      now: +new Date(2000, 9, 3),
      oneDay: 24 * 3600 * 1000,
      value: Math.random() * 1000,
      dynamicChartsOptions: {
        // 실시간 차트 옵션
        tooltip: {
          trigger: 'axis',
          formatter: this.tooltipGetDate,
          axisPointer: {
            animation: false
          }
        },
        xAxis: {
          type: 'time',
          splitLine: {
            show: false
          }
        },
        yAxis: {
          type: 'value',
          boundaryGap: [0, '100%'],
          splitLine: {
            show: false
          }
        },
        color: ['#37a2da', '#32c5e9', '#67e0e3', '#9fe6b8', '#ffdb5c'],
        series: [
          {
            name: '실시간 차트',
            type: 'line',
            showSymbol: false,
            hoverAnimation: false,
            data: this.chartData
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
    let data = []
    for (let i = 0; i < 1000; i++) {
      data.push(this.randomData())
    }
    this.chartData = data

    this.loopHandler = setInterval(() => {
      for (var i = 0; i < 5; i++) {
        this.chartData.shift()
        this.chartData.push(this.randomData())
      }

      this.$refs.dynamicCharts.mergeOptions({
        series: [
          {
            data: this.chartData
          }
        ]
      })
    }, 1000)
  },
  computed: {
    // 값이 자주 변경됨에 따라, 관련되어 데이터 혹은 view가 바뀌어야 할 경우 사용
    // method를 바로 연결하면 tic 단위로 계속 실행되기 때문에, 값이 변경할 때만 수행되고,
    // cache로 남는 computed를 활용하는 것이 성능에 좋음
  },
  methods: {
    // .vue 내부에서 사용되는 함수를 정의한다.
    // 이벤트에 따라 실행하거나, 내부적으로 사용되는 함수들을 정의한다.
    onWindowResize() {
      this.refs.forEach(key => {
        this.$refs[key].resize()
      })
    },
    tooltipGetDate(params) {
      params = params[0]
      var date = new Date(params.name)
      return (
        date.getDate() +
        '/' +
        (date.getMonth() + 1) +
        '/' +
        date.getFullYear() +
        ' : ' +
        params.value[1]
      )
    },
    randomData() {
      this.now = new Date(+this.now + this.oneDay)
      this.value = this.value + Math.random() * 21 - 10
      return {
        name: this.now.toString(),
        value: [
          [
            this.now.getFullYear(),
            this.now.getMonth() + 1,
            this.now.getDate()
          ].join('/'),
          Math.round(this.value)
        ]
      }
    }
  },
  beforeDestroy() {
    clearTimeout(this.loopHandler)
  }
}
</script>

<style lang="less" scoped>
.echarts_style {
  height: 350px;
  width: 100%;
}
</style>
