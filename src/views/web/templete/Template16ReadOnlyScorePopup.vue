<!--
  템플릿 16 - 조회 전용 점수 화면 템플릿.
  - Template04 레이아웃을 참고하되 삭제 체크박스/행 추가를 제거했다.
  - 점수 컬럼 더블클릭 시 상세 팝업을 띄우는 기본 패턴을 제공한다.
-->
<template>
  <div>
    <!-- ① 페이지 제목/액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left"><h2 class="uiframe_tlt_page">템플릿 16 - 조회 전용 점수 팝업</h2></div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">검색</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadExcel">엑셀다운로드</button>
      </div>
    </div>

    <!-- ② 검색조건 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
        <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">공고번호</span></label></div>
        <div class="w-2/3"><input v-model="searchData.applRegno" type="text" class="uiframe_txt w-full" /></div>
      </div>
    </div>

    <!-- ③ 메인/상세 -->
    <ag-grid ref="mainGrid" :columns="mainColumns" :height="320" :options="gridOption" @grid-ready="onMainGridReady" />
    <el-dialog :visible.sync="popupVisible" append-to-body width="780px" top="10vh" @opened="onDialogOpened">
      <span slot="title">상세 점수 데이터</span>
      <ag-grid ref="detailGrid" :columns="detailColumns" :height="280" :options="gridOption" />
    </el-dialog>
  </div>
</template>

<script>
/**
 * Template16ReadOnlyScorePopup.
 * - 조회 전용 템플릿 예시로 점수 더블클릭 팝업 패턴만 최소 구현한다.
 */
import AgGrid from '@/components/grid/AgGrid'
import { exportGridRowsToExcel } from '@/utils/excel'
import { createUnderlineTextRenderer } from '@/utils/gridCellRenderers'
import { getTemplateProgramList } from '@/api/web/templete/templatePrograms'

export default {
  name: 'Template16ReadOnlyScorePopup',
  components: { AgGrid },
  data() {
    return {
      searchData: { applRegno: '' },
      mainColumns: [
        { field: 'APPL_REGNO', headerName: '공고번호', flex: 1 },
        { field: 'APPL_BUKRS', headerName: '지원회사', flex: 1 },
        { field: 'APPL_NO', headerName: '지원번호', flex: 1 },
        { field: 'APPL_DST_CD', headerName: '지원전형', flex: 1 },
        { field: 'TOTAL_SCORE', headerName: '점수', flex: 0.8, cellRenderer: createUnderlineTextRenderer() }
      ],
      detailColumns: [
        { field: 'schoolScore', headerName: '학교점수', flex: 1 },
        { field: 'majorScore', headerName: '전공점수', flex: 1 },
        { field: 'gpaScore', headerName: '학점점수', flex: 1 },
        { field: 'langScore', headerName: '어학점수', flex: 1 }
      ],
      gridOption: { rowSelection: 'single', suppressRowClickSelection: true, alwaysShowHorizontalScroll: true },
      popupVisible: false,
      popupRows: []
    }
  },
  methods: {
    /** 그리드 준비 후 점수 더블클릭 이벤트를 등록한다. */
    onMainGridReady() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      api.addEventListener('cellDoubleClicked', (event) => {
        if (event.colDef && event.colDef.field === 'TOTAL_SCORE' && event.data) {
          this.popupRows = [{ ...event.data }]
          this.popupVisible = true
        }
      })
      this.retrieveGrid()
    },
    /** 템플릿 샘플 데이터 조회 */
    retrieveGrid() {
      const rows = [
        { APPL_REGNO: '2715', APPL_BUKRS: '금호석유', APPL_NO: '1912', APPL_DST_CD: '하반기 신입 채용', TOTAL_SCORE: 100, schoolScore: 1, majorScore: 1, gpaScore: 1, langScore: 1 }
      ]
      const params = {
        applRegno: this.searchData.applRegno || ''
      }
      getTemplateProgramList('Template16ReadOnlyScorePopup', params)
        .then((serverRows) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (!api) return
          if (Array.isArray(serverRows) && serverRows.length) {
            api.setRowData(serverRows)
            return
          }
          api.setRowData(rows)
        })
        .catch(() => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(rows)
        })
    },
    /** 템플릿 메인 데이터를 엑셀로 다운로드한다. */
    downloadExcel() {
      exportGridRowsToExcel({ gridRef: this.$refs.mainGrid, fileName: 'Template16_ReadOnly.xlsx', sheetName: 'Template16' })
    },
    /** 상세 팝업이 열린 후 데이터를 바인딩한다. */
    onDialogOpened() {
      this.$nextTick(() => {
        const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
        if (api) api.setRowData(this.popupRows)
      })
    }
  }
}
</script>
