<template>
  <div class="relative">
    <div class="absolute z-20 widget_box right_40">
      <!-- {{item.i}} -->
      <button
        v-show="showEditButton"
        class="el-icon-edit float-right text-grey-darkest focus:outline-none widget_btn"
        @click="callEditWidget(item.widget_id)"
      ></button>
    </div>
    <div class="absolute z-20 widget_box right_7">
      <!-- {{item.i}} -->
      <button
        v-show="isWidgetPane"
        class="el-icon-close float-right text-grey-darkest focus:outline-none widget_btn"
        @click="callRemoveWidget(item.widget_id)"
      ></button>
    </div>
    <component
      ref="dashboardComponent"
      :title="send.title"
      :option="send.option"
      :data="send.data"
      :is="item.type"
      @sendData="relayData"
    ></component>
  </div>
</template>

<script>
import logger from '@/utils/log'
import BlankA from './BlankA'
import FormCompA from './FormCompA'
import ChartCompA from './ChartCompA'
import ChartCompB from './ChartCompB'
import ChartCompC from './ChartCompC'
import ChartCompD from './ChartCompD'
import ChartCompE from './ChartCompE'
import TableCompA from './TableCompA'
import TableCompB from './TableCompB'
import BannerA from './BannerA'
import BannerB from './BannerB'
import BannerC from './BannerC'
import BannerD from './BannerD'
import CalenderComp from './CalenderComp'
import BlankKkpcA from './BlankKkpcA'

export default {
  name: 'GridItemIndex',
  components: {
    blank: BlankA,
    'form-a': FormCompA,
    'banner-a': BannerA,
    'banner-b': BannerB,
    'banner-c': BannerC,
    'banner-d': BannerD,
    'chart-a': ChartCompA,
    'chart-b': ChartCompB,
    'chart-c': ChartCompC,
    'chart-d': ChartCompD,
    'chart-e': ChartCompE,
    'table-a': TableCompA,
    'table-b': TableCompB,
    blankKkpcA: BlankKkpcA,
    calender: CalenderComp
  },
  props: {
    item: Object,
    isWidgetPane: Boolean,
    title: String,
    option: {
      type: String,
      default: ''
    },
    data: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      send: {
        title: '',
        option: '',
        data: ''
      },
      // 내부 컴포넌트안에 수정을 위한 팝업 여부를 판단하여 저장한다.
      hasPopup: false
    }
  },
  watch: {
    data(newValue, oldValue) {
      this.send.data = newValue
    }
  },
  computed: {
    // 컴포넌트 내 수정 팝업을 호출하는 수정 버튼은 위젯 추가 상태 및 컴포넌트 내 팝업의 유무에 따라 출력을 정한다.
    showEditButton() {
      return this.isWidgetPane && this.hasPopup
    }
  },
  created() {
    // 부여된 title 값을 확인하고 연결된 컴포넌트에 전달할 수 있게 한다.
    // logger.info('Make Widget', this.title)
    this.send.title = this.title
    this.send.data = this.data
    this.setOption()
  },
  mounted() {
    this.hasPopup =
      typeof this.$refs.dashboardComponent.callPopup === 'function'
  },
  methods: {
    // 최초 실행 시, option 값을 셋팅할때 사용
    setOption() {
      try {
        // test=4;er=3 형식의 데이터를 JSON 형식으로 변경
        this.send.option = jglib.makeObject(this.option)
      } catch (e) {
        logger.info('(option) Parsing error', this.title, e)
      }
    },
    // 삭제 요청
    callRemoveWidget(targetId) {
      this.$emit('deleteItem', targetId)
    },
    // 컴포넌트의 팝업을 출력하는 요청
    callEditWidget(targetId) {
      this.$refs.dashboardComponent.callPopup()
    },
    relayData(resStr) {
      // 컴포넌트에서 받아온 String data 값을 부모로 전달한다.
      this.$emit('sendData', resStr, this.item)
    }
  }
}
</script>

<style lang="less" scoped>
.widget_box {
  width: 26px;
  height: 26px;
  top: 7px;
  font-size: 16px;
  .widget_btn {
    width: 100%;
    height: 100%;
    line-height: 26px;
    background: #fefefe;
    border-radius: 50%;
    -webkit-box-shadow: 0px 3px 6px 2px rgba(0, 0, 0, 0.1);
    box-shadow: 0px 3px 6px 2px rgba(0, 0, 0, 0.1);
    font-weight: bold;
  }
}
.right_7 {
  right: 7px;
}
.right_40 {
  right: 40px;
}
</style>
