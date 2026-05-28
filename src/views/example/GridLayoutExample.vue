<template>
  <div>
    <h2 class="uiframe_tlt_page mb-4 text-left">Draggable Grid Layout</h2>
    <grid-layout
      :layout.sync="layout"
      :col-num="12"
      :row-height="30"
      :is-draggable="true"
      :is-resizable="true"
      :is-mirrored="false"
      :vertical-compact="true"
      :margin="[10, 10]"
      :use-css-transforms="true"
      :responsive="true"
      @layout-updated="layoutUpdatedEvent"
    >
      <grid-item
        v-for="item in layout"
        :key="`grid_item_${item.i}`"
        class="uiframe_box"
        :x="item.x"
        :y="item.y"
        :w="item.w"
        :h="item.h"
        :i="item.i"
        :minW="item.minW"
        :minH="item.minH"
        @resized="resizedEvent"
      >
        {{item.i}}
        <form-comp-a v-if="item.i === '0'"/>
        <chart-comp-a v-if="item.i === '1'"/>
        <table-comp-a v-if="item.i === '2'" :lists="lists"/>
      </grid-item>
    </grid-layout>
  </div>
</template>

<script>
import VueGridLayout from 'vue-grid-layout'
import DispatchResize from '@/mixins/DispatchResize' // 강제로 resize 이벤트를 발생 시킴. Highchart 등 솔루션에서 바로 인식을 위함
import FormCompA from './elements/FormCompA'
import ChartCompA from './elements/ChartCompA'
import TableCompA from './elements/TableCompA'

export default {
  name: 'GridLayoutExample',
  components: {
    GridLayout: VueGridLayout.GridLayout,
    GridItem: VueGridLayout.GridItem,
    FormCompA,
    ChartCompA,
    TableCompA
  },
  mixins: [DispatchResize()],
  data () {
    return {
      layout: [
        { x: 0, y: 0, w: 6, h: 8, i: '0', minW: 6, minH: 8, moved: false },
        { x: 6, y: 0, w: 6, h: 12, i: '1', minW: 5, minH: 12, moved: false },
        { x: 0, y: 8, w: 5, h: 4, i: '2', minW: 5, minH: 4, moved: false },
        { x: 0, y: 14, w: 4, h: 5, i: '3', moved: false },
        { x: 8, y: 12, w: 2, h: 3, i: '4', moved: false },
        { x: 5, y: 12, w: 2, h: 3, i: '5', moved: false },
        { x: 10, y: 17, w: 2, h: 5, i: '6', moved: false },
        { x: 10, y: 12, w: 2, h: 5, i: '7', moved: false },
        { x: 4, y: 15, w: 4, h: 5, i: '8', moved: false },
        { x: 0, y: 19, w: 2, h: 4, i: '9', moved: false },
        { x: 2, y: 19, w: 2, h: 4, i: '10', moved: false }
      ],
      lists: [
        { id: '1', userId: 'user', msg: '기준 정보 관리', location: '01.00000.0', Col3: 'root' },
        { id: '2', userId: 'user', msg: '기준 정보 관리', location: '01.00000.0', Col3: 'root' }
      ]
    }
  },
  mounted () {
    this.dispatchResize()
  },
  methods: {
    layoutUpdatedEvent (newLayout) {
      console.log('Updated layout: ', JSON.stringify(newLayout))
    },
    resizedEvent () {
      this.dispatchResize()
    }
  }
}
</script>

<style lang="less">
.table_basic tbody td {
  text-align: center;
}
.highcharts-title {
  letter-spacing: -.5px;
  font-weight: 700;
}
.vue-grid-item>.vue-resizable-handle {
  right: 5px;
  bottom: 5px;
  opacity: 0.5;
}
.icon_lbl::before {
  border-radius: 50%;
}
</style>
