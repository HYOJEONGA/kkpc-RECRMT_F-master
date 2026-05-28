<template>
  <div>
    <div class="content_head">
      <div class="text-left">
        <h2 class="uiframe_tlt_page">{{ $t('CommonBoard.title.noticeBoard')}}</h2>
      </div>
    </div>
    <!-- pc contents 영역 -->
    <div v-show="!isMobile" class="flex flex-wrap">
      <div class="bbs_search w-1/3 mb-2 text-left">
        <select
          class="uiframe_cbo align-middle tui_select lg:uiframe_cbo_lg"
          title="페이지 당 열 개수"
          v-model="retrieveData.itemsPerPage"
          @change="changeItemsPerPage"
        >
          <option v-for="cnt in itemPerPageList" :key="`cnt_${cnt}`" :value="cnt">{{ cnt }}</option>
        </select>
      </div>
      <div class="bbs_search w-2/3 mb-2 text-right lg:mb-3">
        <select class="uiframe_cbo tui_select align-top lg:uiframe_cbo_lg" title="검색구분">
          <option value>{{ $t('common.label.all')}}</option>
        </select>
        <input
          type="text"
          class="uiframe_txt tui_select lg:uiframe_txt_lg"
          title="검색어"
          v-model="retrieveData.title"
        >
        <button
          type="button"
          class="uiframe_btn btn_con_clr1 align-top lg:uiframe_btn_srch_lg"
          @click="retrieveBoard"
        >{{ $t('common.button.search')}}</button>
      </div>
      <!-- 그리드 영역 rowData :데이터-->
      <div class="w-full">
        <grid
          ref="tuiGrid"
          :rowData="boardData"
          :columnData="columns"
          :options="options"
          @click="onClick"
        ></grid>
      </div>
    </div>

    <!-- mobile contents 영역 -->
    <div v-show="isMobile" class="flex flex-wrap">
      <ul class="bbs_list w-full">
        <li v-for="(item, idx) in boardData" :key="`board-item-${idx}`">
          <div class="bbs_subject">
            <a href="#" @click="moveDetail(item.id)">{{ item.title }}</a>
          </div>
          <div class="bbs_info">
            <span>{{ item.create_user_name }}</span>
            <span>{{ item.create_date }}</span>
          </div>
        </li>
      </ul>
    </div>
    <div class="flex flex-wrap tuigrid_paging_section">
      <div class="btn_area w-full mt-10 text-right">
        <button
          type="button"
          class="btn_srch1"
          @click="createItem"
          :disabled="!flags.inited"
        >{{ $t('common.button.regist')}}</button>
      </div>
      <div ref="pagination" class="tui-pagination w-full mt-4 lg:-mt-2"></div>
    </div>
  </div>
</template>

<script>
// tuigrid를 쓰기위해 필요한 import
import Grid from '@/components/grid/TuiGrid'
import { isMobile } from '@/utils/check'
import { getCommonBoard, getCommonCount } from '@/api/common/commonBoard'
// tui-pagination
import Pagination from 'tui-pagination'
import 'tui-pagination/dist/tui-pagination.css'

export default {
  name: 'CommonBoard',
  // model 기반으로 vue는 동작된다.
  data() {
    return {
      paginationInstance: null,
      itemPerPageList: [5, 10, 15, 30, 50, 100],
      // 사용자 조회시 넘어가는 파라미터 (조회조건)
      retrieveData: {
        title: '', // 제목
        contents: '', // 상세내용
        create_user_name: '', // 작성자
        itemsPerPage: 10,
        currentPage: 1 // 현재 페이지
      },
      totalItems: 0, // 총 게시물 수
      // 그리드 기본 데이터
      boardData: [],
      // 그리드 컬럼 데이터
      columns: [],
      // 그리드 만드는데 필요한 옵션값을 담아둔다.
      options: {
        header: { height: 30 }, // 헤더 높이
        scrollY: false,
        rowHeight: 30, // 각행의 높이
        minRowHeight: 30, // 각행의 최소 높이
        bodyHeight: 'auto' // 그리드 높이
      },
      // 선택된 셀의 데이터를 담아둔다.
      selectData: {},
      flags: {
        inited: false // 한번이라도 조회하면 true로 변경된다. (버튼 컨트롤 위함)
      },
      isMobile: isMobile()
    }
  },
  mounted: function() {
    // 그리드를 생성한다.
    this.initGrid()
    // 게시판 데이터를 조회합니다.
    this.retrieveBoard()
    this.initPagination()
  },
  methods: {
    initGrid() {
      // 그리드 컬럼데이터 세팅
      var newColumns = [
        {
          title: 'No',
          name: 'number',
          align: 'center',
          width: 55
        },
        {
          title: '제목',
          name: 'title',
          minWidth: 170,
          formatter: function(value, rowData) {
            return value
          }
        },
        {
          title: '작성자',
          name: 'create_user_name',
          align: 'center',
          width: 150
        },
        {
          title: '작성일',
          name: 'create_date',
          align: 'center',
          width: 170
        },
        {
          title: '조회수',
          name: 'searchCnt',
          align: 'center',
          width: 85
        }
      ]
      // 위에서 만든 컬럼데이터를 넣는다.
      this.columns = newColumns
    },
    initPagination() {
      // 페이징 처리를 진행한다. 데이터 총갯수를 조회한 이후 처리한다.
      getCommonCount(this.retrieveData).then(response => {
        // tuigrid에 조회한 데이터를 넣는다.
        this.totalItems = response

        // 현재 페이지 초기화
        this.retrieveData.currentPage = 1

        this.paginationInstance = new Pagination(this.$refs.pagination, {
          totalItems: this.totalItems, // 총 게시물 수
          itemsPerPage: this.retrieveData.itemsPerPage, // 페이지 당 개수
          visiblePages: 5 // 페이지표시갯수
        })
        // 최초 한번 조회 시, 실행되지 않지만, 그 이후 변경 간에 해당 기능 적용
        if (this.flags.inited) {
          this.retrieveBoard()
        }
        // 페이지처리 버튼 클릭시 이벤트
        this.paginationInstance.on(
          'afterMove',
          function(event) {
            // 대상 페이지 번호
            this.retrieveData.currentPage = event.page
            // 그리드 데이터를 재 조회
            this.retrieveBoard()
          }.bind(this)
        )
      }).catch(() => {})
    },
    retrieveBoard() {
      getCommonBoard(this.retrieveData).then(response => {
        // tuigrid에 조회한 데이터를 넣는다.
        this.boardData = response
        // 추가, 삭제, 저장 활성화
        this.flags.inited = true
      }).catch(() => {})
    },
    // 게시판에 출력될 item 개수 조정시 실행
    changeItemsPerPage() {
      this.initPagination()
    },
    // 셀을 클릭할때 실행됨
    onClick(cell) {
      // 선택된 행을 데이터셋에 넣어둔다.
      this.selectData = cell
      // 컬럼명이 title인 컬럼만 이동
      if (this.selectData.columnName === 'title') {
        // 선택행의 로우값을 가져온다.
        var getRow = this.$refs.tuiGrid.invoke('getRow', this.selectData.rowKey)
        this.moveDetail(getRow.id)
      }
    },
    moveDetail(id) {
      // 상세화면으로 페이지 이동한다.
      this.$router.push('/example/common-detail/' + id)
    },
    createItem() {
      // 상세페이지로 이동합니다.
      this.$router.push('/example/common-detail/create')
    },
    // 페이지이동시 함수
    beforeDestroy: function() {
      // grid 초기화
      this.$refs.tuiGrid.invoke('destroy')
    }
  },
  components: {
    Grid
  }
}
</script>

<style lang="less" scoped>
/* css 혹은 less로 스타일 정의하는 부분 */
// lang="less"로 <style> 태그에 속성으로 넣어야 less를 사용할 수 있다.
.bbs_search .uiframe_cbo {
  margin-right: 5px;
}
</style>
