<!--
  지원동적 - appl_ai
  - 조회/저장/엑셀 업·다운로드, 공고번호 기준 전체삭제·엑셀 업로드 시 기존 데이터 물리 삭제
-->
<template>
  <div>
    <!-- ① 페이지 제목/액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">지원자 AI</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="deleteAll">전체삭제</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadExcel">엑셀다운로드</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="triggerExcelUpload">업로드</button>
        <input ref="excelInput" type="file" accept=".xlsx,.xls" style="display: none" @change="handleExcelUpload" />
      </div>
    </div>
    <!-- ② 검색 영역 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">공고번호</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.applNo" type="text" class="uiframe_txt w-full" />
          </div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">지원회사</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.applBukrs" type="text" class="uiframe_txt w-full" />
          </div>
        </div>
      </div>
    </div>
    <!-- ③ 메인 그리드 -->
    <div class="w-full" style="min-height: 300px; width: 100%">
      <ag-grid ref="mainGrid" :columns="gridColumns" :height="540" :options="gridOption" @grid-ready="onAgGridReady" />
    </div>
  </div>
</template>
<script>
/**
 * appl_ai 화면
 * - 저장: collectGridRowsForSave + saveApplAiList
 * - 전체삭제/엑셀 업로드: 프로그램 전용 deleteAllApplAi (공고번호 기준 물리 DELETE)
 */
import AgGrid from '@/components/grid/AgGrid'
import { getApplAiList, saveApplAiList, deleteAllApplAi } from '@/api/web/applDyn/applAi'
import { confirmGridSave } from '@/utils/gridSavePayload'
import { filterApplDataColumns, downloadApplGridExcel } from '@/utils/applGridSupport'
import applSingleGridMixin from '@/mixins/applSingleGridMixin'

export default {
  name: 'applAi',
  components: {
    AgGrid
  },
  mixins: [applSingleGridMixin],
  data() {
    return {
      applDeleteAllApi: deleteAllApplAi,
      searchData: {
        applNo: '',
        applBukrs: ''
      },
      gridColumns: [],
      gridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      }
    }
  },
  mounted() {
    this.initGrid()
  },
  methods: {
    /** 서버 DTO 필드와 1:1 매핑되는 컬럼 정의(행 삭제 체크박스 없음) */
    initGrid() {
      this.gridColumns = filterApplDataColumns([
        { field: 'APPL_NO', headerName: '공고번호', flex: 1, editable: true, required: true },
        { field: 'APPL_BUKRS', headerName: '지원회사', flex: 1, editable: true },
        { field: 'APPL_REG_NO', headerName: '지원번호', flex: 1, editable: true },
        { field: 'APPL_DST_CD', headerName: '지원모집구분', flex: 1, editable: true },
        { field: 'TOT_DEF_CNT', headerName: '전체결함건수', flex: 1, editable: true },
        { field: 'MAJOR_DEF_CNT', headerName: '중대결함건수', flex: 1, editable: true },
        { field: 'POTENTIAL_DEF_CNT', headerName: '의심결함건수', flex: 1, editable: true },
        { field: 'REF_DEF_CNT', headerName: '참고결함건수', flex: 1, editable: true },
        { field: 'REP_WORD_CNT', headerName: '반복단어건수', flex: 1, editable: true },
        { field: 'REP_SENTE_CNT', headerName: '반복문장건수', flex: 1, editable: true },
        { field: 'REP_ITM_CNT', headerName: '반복문항건수', flex: 1, editable: true },
        { field: 'QUEST_REP_CNT', headerName: '질문반복건수', flex: 1, editable: true },
        { field: 'CONTENT_LOW_CNT', headerName: '내용부족건수', flex: 1, editable: true },
        { field: 'SPELL_ERR_CNT', headerName: '맞춤법오류건수', flex: 1, editable: true },
        { field: 'SLANG_CNT', headerName: '비속어건수', flex: 1, editable: true },
        { field: 'OTH_CMPN_CNT', headerName: '타기업언급건수', flex: 1, editable: true },
        { field: 'WRONG_CMPN_CNT', headerName: '자사명오기재건수', flex: 1, editable: true },
        { field: 'BP_SCORE', headerName: 'BP평가점수', flex: 1, editable: true },
        { field: 'RP_SCROE', headerName: 'RP매칭점수', flex: 1, editable: true },
        { field: 'TOT_PLAG_RATE', headerName: '전체표절률', flex: 1, editable: true },
        { field: 'FRST_PLAG_RATE', headerName: '첫번째표절률', flex: 1, editable: true },
        { field: 'SCND_PLAG_RATE', headerName: '두번째표절률', flex: 1, editable: true },
        { field: 'THRD_PLAG_RATE', headerName: '세번째표절률', flex: 1, editable: true },
        { field: 'FRTH_PLAG_RATE', headerName: '네번째표절률', flex: 1, editable: true },
        { field: 'FIFT_PLAG_RATE', headerName: '다섯번째표절률', flex: 1, editable: true },
        { field: 'SXTH_PLAG_RATE', headerName: '여섯번째표절률', flex: 1, editable: true },
        { field: 'WRTE_DT', headerName: '생성일자', flex: 1, editable: false },
        { field: 'WRTE_EMP_NO', headerName: '생성자', flex: 1, editable: false },
        { field: 'MODI_DT', headerName: '수정일자', flex: 1, editable: false },
        { field: 'MODI_EMP_NO', headerName: '수정자', flex: 1, editable: false }
      ])
    },
    /** 그리드 준비 후 초기 조회 */
    onAgGridReady() {
      this.retrieveGrid()
    },
    /** 조회조건(searchData) 기준으로 목록을 재조회하여 그리드에 바인딩 */
    retrieveGrid() {
      return getApplAiList({
        applNo: this.searchData.applNo || '',
        applBukrs: this.searchData.applBukrs || ''
      })
        .then((list) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(Array.isArray(list) ? list : [])
        })
        .catch(() => {})
    },
    /** 공통 저장 payload 생성 + 필수값 검증 후 저장 API 호출 */
    saveData() {
      const grid = this.$refs.mainGrid
      if (!grid || typeof grid.getAllRows !== 'function') return
      confirmGridSave(grid)
        .then((list) => saveApplAiList(list))
        .then(() => {
          this.retrieveGrid()
        })
        .catch(() => {})
    },
    /** 현재 그리드 데이터를 엑셀 파일로보냄 */
    downloadExcel() {
      downloadApplGridExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'appl_ai.xlsx',
        sheetName: 'appl_ai'
      })
    }
  }
}
</script>
