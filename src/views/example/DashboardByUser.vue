<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full mb-4 text-left">
      <h2 class="uiframe_tlt_page">Personalization Dashboard</h2>
    </div>
    <div class="w-full text-right">
      <button
        type="button"
        class="btn_pg_clr2 my-2 btn-add focus:outline-none"
        @click="addWidgetPane"
      >
        <i class="mr-1 text-sm" :class="{'el-icon-plus': addWidgetPane}"></i>
        {{addWidgetPaneButtonTitle}}
      </button>
    </div>
    <div class="flex flex-wrap">
      <!-- 그리드 레이아웃이 들어가는 전체 영역  -->
      <vue-scroll :ops="widgetBoxOps">
        <div class="w-full iotframe_box" style="min-width: 1000px;">
          <grid-layout
            :layout.sync="userWidgetList"
            :col-num="gridLayoutOption.colNum"
            :row-height="gridLayoutOption.rowHeight"
            :is-draggable="gridLayoutOption.isDraggable"
            :is-resizable="gridLayoutOption.isResizable"
            :is-mirrored="gridLayoutOption.isMirrored"
            :vertical-compact="gridLayoutOption.verticalCompact"
            :margin="gridLayoutOption.margin"
            :use-css-transforms="gridLayoutOption.useCssTransforms"
            :responsive="gridLayoutOption.responsive"
            :autoSize="true"
            @layout-updated="layoutUpdatedEvent"
          >
            <!-- 각 아이템(위젯)영역 -->
            <grid-item
              v-for="item in userWidgetList"
              :key="`grid_item_${item.i}`"
              class="iotframe_border_color border border-solid p-2"
              :x="item.x"
              :y="item.y"
              :w="item.w"
              :h="item.h"
              :i="item.i"
              :minW="item.minW"
              :minH="item.minH"
              @resized="resizedEvent"
            >
              <grid-element
                :item="item"
                :isWidgetPane="isWidgetPane"
                :title="item.title"
                :option="item.option"
                :data="item.data"
                @deleteItem="callRemoveWidget"
                @sendData="setData"
              />
            </grid-item>
          </grid-layout>
        </div>
      </vue-scroll>
      <!-- 편집 버튼 클릭시 등장하는 우측 리스트 영역 -->
      <div
        v-if="isWidgetPane"
        v-draggable
        class="border border-solid widget_add_pane iotframe_border_color"
        @close="isWidgetPane = false"
      >
        <div class="flex iotframe_tlt_pnl_line overflow-hidden pt-4 mx-4">
          <div class="w-1/2">
            <h3 class="iotframe_tlt_pnl h-8">
              <i class="el-icon-plus text-sm"></i>
              &nbsp;&nbsp;{{$t('dashboardByUser.lable.add-widget')}}
            </h3>
          </div>
          <div class="w-1/2 text-right">
            <button
              @click="saveWidgetPane"
              class="text-blue focus:outline-none h-8 overflow-hidden whitespace-no-wrap mr-2 widget_pane_btn"
            >
              <i class="el-icon-check mr-1"></i>
              {{$t('common.button.save')}}
            </button>
            <button
              @click="addWidgetPane"
              class="text-black focus:outline-none h-8 overflow-hidden whitespace-no-wrap widget_pane_btn"
            >
              <i class="el-icon-close mr-1"></i>
              {{$t('common.button.cancel')}}
            </button>
          </div>
        </div>
        <div class="iotframe_tlt_pnl_line overflow-hidden search_section_style mx-4">
          <div class="text-center w-full px-3">
            <input
              type="text"
              v-model="searchWord"
              class="iotframe_txt w-full sm:iotframe_w_sm lg:iotframe_txt_w focus:outline-none"
            >
          </div>
        </div>
        <!-- 위젯 리스트 스크롤 -->
        <vue-scroll :ops="widgetListOps">
          <div class="iotframe_cont widget_list_height text-left mt-4 mx-5">
            <div class="item px-1">
              <div v-if="blankwidgetList" class="text-center">
                <p>{{$t('dashboardByUser.lable.no-widget-add')}}</p>
              </div>
              <div
                v-for="(widget, idx) in exceptWidgetList"
                class="iotframe_box w-full mb-2 p-2 flex flex-wrap"
                :key="`widget_${idx}`"
                :value="widget.widget_id"
              >
                <div class="w-2/3 p-2">{{widget.title}}</div>
                <div class="text-right w-1/3">
                  <button
                    type="button"
                    class="m-2 text-right focus:outline-none hover:text-blue widget_add_btn"
                    @click="callAddWidget(widget)"
                  >
                    <i class="el-icon-plus text-sm"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </vue-scroll>
      </div>
    </div>
  </div>
</template>

<script>
import VueGridLayout from 'vue-grid-layout'
import DispatchResize from '@/mixins/DispatchResize' // 강제로 resize 이벤트를 발생 시킴. Highchart 등 솔루션에서 바로 인식을 위함
import {
  getWidgetListByUser,
  getAllWidgetList,
  saveWidget
} from '@/api/common/userPersonalization'
import GridElement from './elements'
import logger from '@/utils/log'
import Message from '@/utils/message'
import { getScrollOption } from '@/utils/scroll'

const uuidv4 = require('uuid/v4')

export default {
  name: 'DashboardByUser',
  components: {
    GridLayout: VueGridLayout.GridLayout,
    GridItem: VueGridLayout.GridItem,
    GridElement
  },
  mixins: [DispatchResize()],
  data() {
    return {
      // 사용자가 추가한 widget 리스트
      userWidgetList: [],
      // 변경된 layout 데이터
      updatedLayoutData: [],
      // 우측 widget 추가 패널 visible 여부
      isWidgetPane: false,
      // 한번이래도, 추가/수정/삭제일 경우 출력됨
      // true 상태로 변경되어야 저장이 가능
      isInited: false,
      // 그리드 레이아웃 옵션 (레이아웃 수정여부 등)
      gridLayoutOption: {
        colNum: 12,
        rowHeight: 30,
        isDraggable: false,
        isResizable: false,
        isMirrored: false,
        verticalCompact: true,
        margin: [10, 10],
        useCssTransforms: true,
        responsive: false
      },
      // 우측 위젯 추가 패널에 표시될 리스트
      exceptWidgetList: [],
      // 전체 위젯에서 사용자 위젯을 제외한 나머지 리스트의 원본 값 (검색기능 사용 위해 원본 값 저장해둠)
      exceptWidgetListOrigin: [],
      allWidgetList: [], // 전체 위젯 리스트
      addWidgetPaneButtonTitle: this.$t('common.button.editing'), // 우측 위젯 패널 버튼 타이틀
      searchWord: '', // 검색어
      flag: {
        widget: ''
      },
      // 컨텐츠 팝업 가로
      contentPopupWidths: {
        widthLg: 'w-2/5',
        widthXl: 'w-2/5'
      },
      // 컨텐츠 팝업 높이
      contentPopupHeights: {
        heightLg: 'con_popup_h_50',
        heightXl: 'con_popup_h_50'
      },
      // 편집 팝업 출력 시, 노출되는 Input data
      editWidgetFormList: [],
      // 위젯 추가 세로 스크롤 스타일
      widgetListOps: {},
      // 위젯 박스 가로 스크롤 스타일
      widgetBoxOps: {}
    }
  },
  watch: {
    // 사용자 위젯 리스트가 변하면 제외 위젯 리스트도 갱신된다.
    userWidgetList(newVal, oldVal) {
      // console.log('change userWidgetList', newVal)
      this.getExceptWidget(newVal)
    },
    // 검색어를 입력하면 해당 값을 포함하는 위젯만 보여준다.
    searchWord: _.debounce(function(newVal) {
      this.searchWidget(newVal)
    }, 300)
  },
  computed: {
    // 추가할 위젯이 있는 여부를 확인한다.
    blankwidgetList() {
      return this.exceptWidgetList.length === 0
    }
  },
  created() {
    this.boxScrollOps() // 위젯 박스 가로 스크롤 스타일
    this.listScrollOps() // 위젯 추가 세로 스크롤 스타일
    // 전체 위젯 리스트를 가져온다.
    this.getAllWidget()
  },
  mounted() {
    // 사용자 위젯 리스트를 가져온다.
    // vue grid layout 내부적으로 .sync 바인딩 되는 부분은 자동으로 Layout에 업데이트를 하는데,
    // 시점이 애매하면 값을 집어 넣어도 [] 값이 들어가게 된다.
    // mounted 부분에 적용
    this.getUserWidget()
    // 조회 후 하이차트 등이 로드되는 시간 이후 강제 resize 이벤트 호출
    setTimeout(() => {
      this.dispatchResize()
    }, 500)
  },
  methods: {
    boxScrollOps() {
      let ops = {
        scrollPanel: {
          scrollingY: false,
          scrollingX: true
        }
      }
      this.widgetBoxOps = getScrollOption(ops)
    },
    listScrollOps() {
      let ops = {
        bar: {
          opacity: 0.2,
          size: '3px'
        }
      }
      this.widgetListOps = getScrollOption(ops)
    },
    // 그리드 아이템의 사이즈가 변경될 경우 호출되는 이벤트
    resizedEvent() {
      this.dispatchResize()
    },
    // layout 이 변할때 호출되는 이벤트
    layoutUpdatedEvent(newLayout) {
      // 새로 업데이트 된 레이아웃 데이터를 변수에 담아준다. 저장시 보내는 데이터
      this.updatedLayoutData = newLayout
      this.isInited = true
    },
    // 전체 위젯 리스트를 가져온다.
    getAllWidget() {
      getAllWidgetList().then(res => {
        this.allWidgetList = res.map(widget => {
          // 기본 값 셋팅
          widget.i = widget.widget_id
          // 기본 사이즈 설정
          widget.w = widget.minW
          widget.h = widget.minH
          widget.x = widget.y = 0
          return widget
        })
      }).catch(() => {})
    },
    // 사용자 위젯 리스트를 가져온다
    getUserWidget() {
      getWidgetListByUser().then(res => {
        this.$nextTick(() => {
          this.userWidgetList = res.map(widget => {
            widget.i = widget.widget_id
            return widget
          })
        })
      }).catch(() => {})
    },
    // 유저 위젯 리스트를 제외한 나머지 리스트 (우측 패널이 열리면 표시되는 리스트)
    // 유저 위젯 리스트가 업데이트 되면 제외 리스트도 업데이트 된다.
    getExceptWidget(newUserWidgetList) {
      // 제외 위젯 리스트 초기화
      var exceptWidgetListArray = []
      // FIX:2019.05.07, 위젯이 추가되어도 전체 위젯 리스트는 그대로 두기로 함
      // let usedWidgetIdList = newUserWidgetList.map(widget => widget.widget_id)
      // 전체 위젯 리스트에서 사용자 widget 을 제외한 리스트를 만든다.
      // exceptWidgetListArray = this.allWidgetList.filter(widget => {
      //   return usedWidgetIdList.indexOf(widget.widget_id) === -1
      // })
      exceptWidgetListArray = [...this.allWidgetList]
      // 제외 위젯 리스트를 변수에 저장한다.
      // this.exceptWidgetList = exceptWidgetListArray
      this.exceptWidgetListOrigin = exceptWidgetListArray
      // console.log('exceptWidgetListOrigin', this.exceptWidgetListOrigin)
      this.searchWidget('')
    },
    searchWidget(newVal) {
      this.exceptWidgetList = this.exceptWidgetListOrigin.filter(
        exceptWidget => {
          if (exceptWidget.title.includes(newVal)) return exceptWidget
        }
      )
    },
    // 편집 버튼 클릭 시 호출
    addWidgetPane() {
      // 위젯 추가 패널 정리
      this.searchWord = ''
      this.exceptWidgetList = this.exceptWidgetListOrigin
      // layout 의 drag 가능 여부
      this.gridLayoutOption.isDraggable = !this.gridLayoutOption.isDraggable
      // layout 의 resize 가능 여부
      this.gridLayoutOption.isResizable = !this.gridLayoutOption.isResizable
      // 우측 패널 visible 여부
      this.isWidgetPane = !this.isWidgetPane
    },
    // 위젯 추가시 호출되는 함수
    callAddWidget(widgetOrigin) {
      // 수정 된 내역이 있으면 먼저 저장하고 위젯 추가 로직 수행
      // 신규로 사용되는 Widget의 ID 채번은 UI에서 이뤄진다.
      let widget = _.cloneDeep(widgetOrigin)
      let widgetId = uuidv4()
      widget.widget_id = widget.i = widgetId
      this.userWidgetList.push(widget)
      logger.info('callAddWidget, widget', widget, this.userWidgetList)
      this.$nextTick(() => {
        this.dispatchResize()
        this.layoutUpdatedEvent([...this.userWidgetList])
        this.isInited = true
      })
    },
    // 각 그리드 아이템의 x 버튼 클릭시 호출
    callRemoveWidget(widgetId) {
      // 사용자 위젯 리스트에서 제거하려는 위젯 데이터를 가져옴
      this.userWidgetList = this.userWidgetList.filter(widget => {
        return widget.widget_id !== widgetId
      })
      this.$nextTick(() => {
        this.dispatchResize()
        // 삭제시에는 수정 이벤트가 출력되지 않아 직접 함수 실행
        this.layoutUpdatedEvent([...this.userWidgetList])
        this.isInited = true
      })
    },
    // 수정된 내역을 저장할 때 호출되는 함수
    saveWidgetPane() {
      if (!this.isInited) {
        Message.warn(this.$t('msg.warn.never-been-modified'))
        return
      }
      this.$confirm(this.$t('msg.common.question.save'), 'Info', {
        confirmButtonText: this.$t('label.check'),
        cancelButtonText: this.$t('label.cancel'),
        type: 'info'
      })
        .then(() => {
          // 수정된 내역은 전체 서버로 전송된다.
          // 서버에서 API는 Delete and Insert 방식으로 구성하면 된다.
          saveWidget(this.updatedLayoutData).then(response => {
            // 저장이 성공하면 사용자 위젯 리스트 재조회 및 업데이트 정보 초기화
            this.getUserWidget()
            this.updatedLayoutData = []
            Message.success(this.$t('msg.save'))
          })
        })
        .catch(() => {})
    },
    setData(resData, item) {
      item.data = resData
      this.layoutUpdatedEvent([...this.userWidgetList])
      this.isInited = true
    }
  }
}
</script>

<style lang="less" scoped>
.simple_popup_body {
  .widget_add_pane {
    right: 5.5%;
  }
}
.widget_add_pane {
  position: fixed;
  background: #ffffff;
  width: 250px;
  right: 15px;
  z-index: 2;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}
.search_section_style {
  height: 50px;
  padding: 8px 0px;
}
.widget_list_height {
  height: 265px;
}
// 위젯 추가 버튼 스타일(저장, 닫기)
.widget_pane_btn {
  width: 17.5px;
  -webkit-transition: width 300ms ease;
  transition: width 300ms ease;
  &:hover {
    width: 46px;
  }
}
.widget_add_btn {
  i {
    display: block;
    height: 16px;
    line-height: 16px;
    &:hover {
      font-weight: 700;
    }
  }
}
</style>
