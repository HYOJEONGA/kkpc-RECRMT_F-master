<template>
  <div class="flex flex-wrap">
    <!-- 메뉴 헤더 영역 -->
    <div class="w-full text-left mb-4">
      <h2 class="uiframe_tlt_page">TUI Grid 반응형 샘플</h2>
    </div>
    <!-- 메뉴 설명 -->
    <div class="w-full">
      <div class="text-left bg-grey-lighter">
        <div class="px-2 py-3">
          <i class="el-icon-info"></i> 화면 사이즈에 따라 변하는 TUI Grid 컬럼을 확인하는 화면
        </div>
      </div>
    </div>
    <!-- 버튼 영역 -->
    <div class="w-full text-right mt-2 pr-3">
      <button type="button" class="btn_srch1" @click="retrieveSample">조회</button>
    </div>
    <!-- tuiGrid -->
    <div class="mt-2 w-full">
      <grid
        ref="tuiGrid"
        :rowData="rows"
        :columnData="columns"
        :options="options"
        @click="cellClick"
      ></grid>
    </div>
    <!-- 그리드 하단 Paging -->
    <div class="tui_pagination_box">
      <div ref="pagination" class="tui-pagination w-full mt-2"></div>
    </div>
  </div>
</template>

<script>
// tuigrid를 쓰기위해 필요한 import
import Grid from '@/components/grid/TuiGrid'
import OnWindowResize from '@/mixins/OnWindowResize' // window 사이즈 변경시 호출될 handler
import { getSample01PerPage, getSample01Count } from '@/api/common/sample' // sample 데이터 API
// tui-pagination
import Pagination from 'tui-pagination'
import 'tui-pagination/dist/tui-pagination.css'

export default {
  name: 'TuiGridResponsive',
  components: {
    Grid
  },
  data() {
    return {
      paginationInstance: null,
      itemPerPageList: [5, 10, 15, 30, 50, 100], // 페이지 셀렉트박스
      totalItems: 0, // 총 게시물 수
      isPaging: false, // 페이지 표시 여부
      // 사용자 조회시 넘어가는 파라미터 (조회조건)
      retrieveData: {
        id: '',
        name: '',
        recentDt: '',
        title: '',
        email: '',
        phoneNumber: '',
        text: '',
        itemsPerPage: 10,
        currentPage: 1 // 현재 페이지
      },
      // 그리드 기본 데이터
      rows: [],
      // 그리드 컬럼 데이터
      columns: [],
      // xl 사이즈일 때 보일 전체 컬럼
      xlVisibleColumn: [
        'id',
        'name',
        'recentDt',
        'title',
        'email',
        'phoneNumber',
        'text'
      ],
      // 창 크기에 따라 사라질 컬럼 지정
      lgInvisibleColumn: ['phoneNumber', 'text'],
      mdInvisibleColumn: ['email', 'phoneNumber', 'text'],
      smInvisibleColumn: ['title', 'email', 'phoneNumber', 'text'],
      mobileInvisibleColumn: [
        'recentDt',
        'title',
        'email',
        'phoneNumber',
        'text'
      ],
      // 그리드 만드는데 필요한 옵션값을 담아둔다.
      options: {
        rowHeaders: ['checkbox'],
        header: { height: 30 }, // 헤더 높이
        scrollY: true,
        rowHeight: 30, // 각행의 높이
        minRowHeight: 30, // 각행의 최소 높이
        bodyHeight: 'auto' // 그리드 높이
      },
      // 버튼 disabled를 위한 변수
      flags: {
        inited: false
      },
      // className 바인딩 후 필요한 tailwindcss추가
      className: 'text-left',
      // 직접적으로 스타일 추가
      style: 'font-size: 13px;'
    }
  },
  // vue 컴포넌트에 재사용 가능한 옵션을 주입하는 방법
  // 컴포넌트 고유 옵션과 mixin 의 옵션을 혼합한다.
  mixins: [OnWindowResize()],
  created() {},
  mounted() {
    // 사이즈 변경시 발생하는 이벤트 호출
    // 화면 로드시의 사이즈를 감지해 컬럼 visible 적용을 위해
    this.onWindowResize()
    this.initGrid()
  },
  computed: {},
  methods: {
    // 그리드 헤더를 조회하는 함수
    initGrid() {
      // 그리드 컬럼데이터 세팅
      var newColumns = [
        {
          title: 'ID',
          name: 'id',
          width: 20
        },
        {
          title: '이름',
          name: 'name'
        },
        {
          title: '날짜',
          name: 'recentDt'
        },
        {
          title: '제목',
          name: 'title'
        },
        {
          title: '이메일',
          name: 'email'
        },
        {
          title: '연락처',
          name: 'phoneNumber'
        },
        {
          title: '텍스트',
          name: 'text'
        }
      ]
      // 위에서 만든 컬럼데이터를 넣는다.
      this.columns = newColumns
    },
    // 그리드 데이터를 조회하는 메서드
    retrieveSample() {
      getSample01PerPage().then(response => {
        // 그리드에 조회한 데이터를 넣는다.
        this.rows = response
        // 한번이라도 조회시 flag 값 true
        this.flags.inited = true
      }).catch(() => {})
      // 조회를 한번이라도 하면 페이지를 표시한다.
      if (!this.isPaging) {
        this.initPagination()
        this.isPaging = true
      }
    },
    // 그리드 페이지를 조회하는 함수
    initPagination() {
      // 페이징 처리를 진행한다. 데이터 총갯수를 조회한 이후 처리한다.
      getSample01Count().then(response => {
        // 그리드에 조회한 데이터를 넣는다.
        this.totalItems = response
        // 현재 페이지 초기화
        this.retrieveData.currentPage = 1

        this.paginationInstance = new Pagination(this.$refs.pagination, {
          totalItems: this.totalItems, // 총 게시물 수
          itemsPerPage: this.retrieveData.itemsPerPage, // 페이지 당 개수
          visiblePages: 10 // 페이지표시갯수
        })
        this.retrieveSample()

        // 페이지처리 버튼 클릭시 이벤트
        this.paginationInstance.on(
          'afterMove',
          function(event) {
            // 대상 페이지 번호
            this.retrieveData.currentPage = event.page
            // 그리드 데이터를 재 조회
            this.retrieveSample()
          }.bind(this)
        )
      }).catch(() => {})
    },
    // 그리드에 출력될 item 개수 조정시 실행
    changeItemsPerPage() {
      this.initPagination()
    },
    // 그리드 셀 클릭시 호출되는 함수
    cellClick(cell) {
      // 선택된 행을 데이터셋에 넣어둔다.
      this.selectData = cell
    },
    // mixin 으로 정의 된 OnWindowResize 함수가 호출 되면
    // OnWindowResize 내부에서 onWindowResize 함수를 호출한다.
    onWindowResize() {
      // 스크린 넓이를 가져온다.
      var screenWidth = window.innerWidth
      // DOM이 다 그려지지 않으면 return
      if (!screenWidth) return

      if (screenWidth >= 1200) {
        // 화면 길이가 xl 일때
        // 전체 컬럼 보여줌
        this.xlVisibleColumn.forEach(col => {
          this.$refs.tuiGrid.invoke('showColumn', col)
        })
      } else if (screenWidth >= 992 && screenWidth < 1200) {
        // 화면 길이가 lg 일때
        this.lgInvisibleColumn.forEach(col => {
          this.$refs.tuiGrid.invoke('hideColumn', col)
        })
      } else if (screenWidth >= 769 && screenWidth < 992) {
        // 화면 길이가 md 일때
        this.mdInvisibleColumn.forEach(col => {
          this.$refs.tuiGrid.invoke('hideColumn', col)
        })
      } else if (screenWidth >= 576 && screenWidth < 769) {
        // 화면 길이가 sm 일때
        this.smInvisibleColumn.forEach(col => {
          this.$refs.tuiGrid.invoke('hideColumn', col)
        })
      } else {
        // 화면 길이가 sm 보다 작을 때 (모바일)
        this.mobileInvisibleColumn.forEach(col => {
          this.$refs.tuiGrid.invoke('hideColumn', col)
        })
      }
    }
  }
}
</script>

<style lang="less" scoped>
</style>
