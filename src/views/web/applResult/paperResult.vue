<!--
  자동계산 1차 화면.
  - Template16(조회 전용) 패턴으로 구성한 메인 그리드 + 점수 더블클릭 상세 팝업.
  - 데이터 소스: applStatic 전체(학력/전공/학점/어학/자격증/인턴/기타).
  - 계산 버튼: POST /api/web/applResult/paper_result/calc 후 목록 재조회.
-->
<template>
  <div>
    <!-- ① 페이지 제목/액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">1차 자동계산 데이터</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="calcData">계산</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadExcel">다운로드</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">검색</button>
      </div>
    </div>

    <!-- ② 검색조건 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">공고번호</span></label></div>
          <div class="w-2/3"><input v-model="searchData.applRegno" type="text" class="uiframe_txt w-full" /></div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원전형</span></label></div>
          <div class="w-2/3"><input v-model="searchData.applDstCd" type="text" class="uiframe_txt w-full" /></div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원회사</span></label></div>
          <div class="w-2/3"><input v-model="searchData.applBukrs" type="text" class="uiframe_txt w-full" /></div>
        </div>
      </div>
    </div>

    <!-- ③ 메인/상세 그리드 -->
    <div class="uiframe_tlt_pnl_linep mb-2">
      <h3 class="uiframe_tlt_pnl">서류전형 데이터</h3>
    </div>
    <ag-grid ref="mainGrid" :columns="mainColumns" :height="320" :options="mainGridOption" @grid-ready="onMainGridReady" />

    <el-dialog :visible.sync="detailPopup.visible" append-to-body width="1120px" top="8vh" @opened="onDetailDialogOpened" @close="closeDetailPopup">
      <span slot="title">팝업 상세 데이터 {{ detailPopup.totalScore }}</span>
      <div class="uiframe_tlt_pnl_linep mb-2">
        <h3 class="uiframe_tlt_pnl">팝업 상세 데이터 {{ detailPopup.rowCount }} 건</h3>
      </div>
      <ag-grid ref="detailGrid" :columns="detailColumns" :height="300" :options="detailGridOption" />
    </el-dialog>
  </div>
</template>

<script>
/**
 * paperResult 모듈.
 * - 점수 컬럼 더블클릭 시 상세 점수 항목 팝업을 열어 이미지 요구 컬럼을 표시한다.
 * - 이 화면은 조회용이므로 행 삭제 체크박스/추가 기능을 포함하지 않는다.
 */
import AgGrid from '@/components/grid/AgGrid'
import { exportGridRowsToExcel } from '@/utils/excel'
import { getPaperResultList, savePaperResultList, calcPaperResult } from '@/api/web/applResult/paperResult'
import { createUnderlineTextRenderer } from '@/utils/gridCellRenderers'

export default {
  name: 'paperResult',
  components: { AgGrid },
  data() {
    return {
      searchData: {
        stdSeq: '',
        bukrs: '',
        applYm: '',
        applNo: '',
        applRegno: '',
        applDstCd: ''
      },
      mainColumns: [],
      detailColumns: [],
      mainGridOption: {
        rowSelection: 'single',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true
      },
      detailGridOption: {
        rowSelection: 'single',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        suppressHorizontalScroll: false,
        showRowStateColumn: false,
        showRowNumberColumn: false
      },
      detailPopup: {
        visible: false,
        totalScore: '',
        rowCount: 0,
        rows: []
      },
      mainCellDblUnsub: null
    }
  },
  computed: {
    /** 메인 그리드에 표시 중인 데이터 건수 계산 */
    mainCount() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      return api ? api.getDisplayedRowCount() : 0
    }
  },
  mounted() {
    this.initColumns()
  },
  beforeDestroy() {
    if (typeof this.mainCellDblUnsub === 'function') this.mainCellDblUnsub()
  },
  methods: {
    /** 메인/상세 컬럼 정의: 점수는 링크 스타일로 표시해서 클릭 유도 */
    initColumns() {
      this.mainColumns = [
        { field: 'STD_SEQ', headerName: '기준차수', flex: 0.7 },
        { field: 'BUKRS', headerName: '회사코드', flex: 0.8 },
        { field: 'APPL_YM', headerName: '지원연월', flex: 0.9 },
        { field: 'APPL_NO', headerName: '공고번호', flex: 1 },
        { field: 'APPL_REGNO', headerName: '지원등록번호', flex: 1 },
        { field: 'APPL_DST_CD', headerName: '지원모집구분', flex: 1 },
        { field: 'EVAL_CATEGORY', headerName: '평가카테고리', flex: 1 },
        { field: 'EVAL_TYPE_CD', headerName: '평가타입', flex: 1 },
        { field: 'CUTOFF_CD', headerName: '컷오프', flex: 0.7 },
        { field: 'PART_SCORE', headerName: '부문점수', flex: 0.8 },
        {
          field: 'FINAL_SCORE',
          headerName: '최종점수',
          flex: 0.8,
          cellRenderer: createUnderlineTextRenderer()
        },
        { field: 'NOTS', headerName: '비고', flex: 1.2 }
      ]

      this.detailColumns = [
        { field: 'PART_SCORE', headerName: '부문점수', flex: 1 },
        { field: 'FINAL_SCORE', headerName: '최종점수', flex: 1 },
        { field: 'CUTOFF_CD', headerName: '컷오프', flex: 1 },
        { field: 'NOTS', headerName: '비고', flex: 1 }
      ].map((col) => ({
        ...col,
        flex: 0,
        width: 140,
        minWidth: 140
      }))
    },
    /** 메인 그리드 준비 후 점수 더블클릭 이벤트 연결 및 초기 조회 실행 */
    onMainGridReady() {
      /**
       * 이벤트 중복 등록 방지:
       * - 재진입/재렌더로 onMainGridReady가 다시 호출될 수 있으므로
       *   기존에 등록해 둔 클릭 이벤트 해제 함수가 있으면 먼저 실행한다.
       */
      if (typeof this.mainCellDblUnsub === 'function') this.mainCellDblUnsub()

      /** AgGrid 래퍼에서 실제 gridApi 참조를 가져온다. */
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return

      /**
       * 셀 클릭 핸들러:
       * - 점수(TOTAL_SCORE) 컬럼을 클릭한 경우에만 상세 팝업을 연다.
       * - event.data(행 원본 데이터)를 그대로 넘겨 팝업 데이터로 사용한다.
       */
      const handler = (event) => {
        if (event.colDef && event.colDef.field === 'FINAL_SCORE' && event.data) {
          this.openDetailPopup(event.data)
        }
      }

      /** 단일 클릭 기준으로 이벤트를 등록한다. */
      api.addEventListener('cellClicked', handler)

      /**
       * 해제 함수를 보관:
       * - beforeDestroy 또는 다음 onMainGridReady 호출 시
       *   동일 핸들러를 정확히 removeEventListener 하기 위해 저장한다.
       */
      this.mainCellDblUnsub = () => api.removeEventListener('cellClicked', handler)
      this.retrieveGrid()
    },
    /** 검색조건으로 1차 자동계산 데이터 조회 후 메인 그리드에 바인딩 */
    retrieveGrid() {
      /**
       * glUnivMst 기준 파라미터 처리:
       * - 검색 입력값이 비어 있어도 API 파라미터 키를 명시적으로 유지한다.
       * - 화면 searchData를 그대로 spread 하지 않고, 서버 계약 키만 골라서 전달한다.
       */
      const params = {
        stdSeq: this.searchData.stdSeq || '',
        bukrs: this.searchData.bukrs || '',
        applYm: this.searchData.applYm || '',
        applNo: this.searchData.applNo || '',
        applRegno: this.searchData.applRegno || '',
        applDstCd: this.searchData.applDstCd || ''
      }

      getPaperResultList(params)
        .then((list) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(Array.isArray(list) ? list : [])
        })
        .catch(() => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData([])
        })
    },
    /** 조회용 화면의 저장 버튼 이벤트: 백엔드 저장 연결 전 안내만 제공 */
    saveData() {
      /**
       * 저장 버튼: 화면에서 편집 기능은 제공하지 않지만,
       * 요구사항에 맞춰 백엔드 저장 API(POST) 호출만 수행할 수 있게 연결한다.
       */
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const list = []
      api.forEachNode((node) => {
        if (node && node.data) list.push(node.data)
      })
      savePaperResultList(list).then(() => {
        this.retrieveGrid()
      })
    },
    /**
     * 계산 버튼: 서버 `calc` API로 1차 자동계산을 수행한 뒤,
     * 동일 검색조건으로 목록을 다시 조회해 그리드를 갱신한다.
     */
    calcData() {
      /**
       * retrieveGrid와 동일한 규칙으로 계산 API 파라미터를 명시적으로 구성한다.
       * - 검색조건 키 누락/undefined 전달을 방지해 서버 파라미터 해석을 안정화한다.
       */
      const params = {
        stdSeq: this.searchData.stdSeq || '',
        bukrs: this.searchData.bukrs || '',
        applYm: this.searchData.applYm || '',
        applNo: this.searchData.applNo || '',
        applRegno: this.searchData.applRegno || '',
        applDstCd: this.searchData.applDstCd || ''
      }
      calcPaperResult(params).then(() => {
        this.retrieveGrid()
      })
    },
    /** 메인 그리드 데이터를 엑셀 파일로 다운로드 */
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'paper_result.xlsx',
        sheetName: 'round1'
      })
    },
    /** 선택된 행의 점수 상세를 팝업 데이터로 준비하고 다이얼로그를 연다 */
    openDetailPopup(row) {
      this.detailPopup.totalScore = row.FINAL_SCORE
      this.detailPopup.rows = [{ ...row }]
      this.detailPopup.rowCount = 1
      this.detailPopup.visible = true
    },
    /** 팝업 오픈 후 상세 그리드에 데이터 반영 */
    onDetailDialogOpened() {
      this.$nextTick(() => {
        const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
        if (api) api.setRowData(this.detailPopup.rows)
      })
    },
    /** 팝업 닫기 처리 */
    closeDetailPopup() {
      this.detailPopup.visible = false
    }
  }
}
</script>
