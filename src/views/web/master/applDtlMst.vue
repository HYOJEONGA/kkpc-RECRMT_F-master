<!--
  공고상세마스터(APPL_DTL_MST)
  - Template01SingleGrid / krUnivMst 마스터 패턴: 조회·추가·저장·엑셀 다운로드·업로드
  - PK: 공고번호 + 지원모집구분 + 지원분야코드 / 삭제: DEL_YN 논리삭제(체크박스)
  - 개발 시 프록시(예: 8080 → 8095) 대상 WAS가 꺼져 있으면 ECONNREFUSED; axios는 reject 되며
    @/utils/request 인터셉터에서 공통 에러 창이 뜸. 호출부 .catch에서 그리드 정리 등 후처리 가능.
-->
<template>
  <div>
    <!-- ① 페이지 제목 + 우측 액션 버튼 (조회·추가·저장·엑셀·업로드) -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">공고상세마스터</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="addRow">추가</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadExcel">엑셀다운로드</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="triggerExcelUpload">업로드</button>
        <input
          ref="excelInput"
          type="file"
          accept=".xlsx,.xls"
          style="display: none;"
          @change="handleExcelUpload"
        />
      </div>
    </div>

    <!-- ② 검색 조건: 공고번호·지원모집구분·지원분야코드 — v-model은 searchData와 연결 -->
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
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">지원모집구분</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.applDstCd" type="text" class="uiframe_txt w-full" />
          </div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">지원분야코드</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.applTypeCd" type="text" class="uiframe_txt w-full" />
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 단일 그리드: grid-ready 후 onAgGridReady에서 첫 조회 -->
    <div class="w-full" style="min-height: 300px; width: 100%;">
      <ag-grid
        ref="mainGrid"
        :columns="gridColumns"
        :height="540"
        :options="gridOption"
        @grid-ready="onAgGridReady"
      />
    </div>
  </div>
</template>

<script>
/**
 * 공고상세마스터 화면
 *
 * 데이터 흐름
 * - 조회: getApplDtlMstList → GET /api/web/master/applDtlMst (개발 시 webpack devServer 프록시 경유)
 * - 저장: saveApplDtlMstList → POST 동일 URL, 본문 { list: [...] }
 *
 * 에러 처리
 * - API 모듈에서 .catch로 에러를 삼키면 호출부 .then만 실행되고 .catch는 호출되지 않음.
 * - 네트워크/프록시 실패 시 axios가 reject; request.js response 인터셉터가 공통 메시지·로딩 해제 처리.
 */
import AgGrid from '@/components/grid/AgGrid'
import * as XLSX from 'xlsx'
import { exportGridRowsToExcel } from '@/utils/excel'
import { getApplDtlMstList, saveApplDtlMstList } from '@/api/web/master/applDtlMst'
import { confirmGridSave, applyGridCheckboxSelectionDelete } from '@/utils/gridSavePayload'

export default {
  name: 'applDtlMst',
  components: {
    AgGrid
  },
  data() {
    return {
      /** 조회 조건: 공고번호·지원모집구분·지원분야코드 (빈 값이면 해당 조건 미적용) */
      searchData: {
        applNo: '',
        applDstCd: '',
        applTypeCd: ''
      },
      /** ag-grid 컬럼 정의는 initGrid에서 채움 */
      gridColumns: [],
      gridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 130
        }
      }
    }
  },
  mounted() {
    // 컬럼 정의만 먼저 세팅; 실제 데이터 로드는 그리드 ready 후 onAgGridReady → retrieveGrid
    this.initGrid()
  },
  methods: {
    /** 그리드 컬럼·체크박스 삭제 컬럼 구성 (서버 APPL_DTL_MST 필드명과 매핑) */
    initGrid() {
      this.gridColumns = [
        {
          colId: 'tplRowSelect',
          headerName: '삭제',
          width: 110,
          maxWidth: 120,
          minWidth: 100,
          flex: 0,
          sortable: false,
          filter: false,
          resizable: false,
          suppressMenu: true,
          checkboxSelection: true,
          headerCheckboxSelection: true,
          headerCheckboxSelectionFilteredOnly: false
        },
        { field: 'APPL_NO', headerName: '공고번호', flex: 1, editable: true },
        { field: 'APPL_DST_CD', headerName: '지원모집구분', flex: 1, editable: true },
        { field: 'APPL_TYPE_CD', headerName: '지원분야코드', flex: 1, editable: true },
        { field: 'APPL_TYPE_NM', headerName: '지원분야명', flex: 1.2, editable: true },
        { field: 'LANG_ADV_YN', headerName: '어학우대여부', flex: 0.9, editable: true },
        { field: 'LANG_CD', headerName: '언어코드', flex: 0.8, editable: true },
        { field: 'MEMO', headerName: '비고', flex: 1.4, editable: true },
        { field: 'DEL_YN', headerName: '삭제유무', flex: 0.8, editable: true },
        { field: 'WRTE_DT', headerName: '생성일자', flex: 1.1, editable: false },
        { field: 'WRTE_EMP_NO', headerName: '생성자', flex: 1, editable: false },
        { field: 'MODI_DT', headerName: '수정일자', flex: 1.1, editable: false },
        { field: 'MODI_EMP_NO', headerName: '수정자', flex: 1, editable: false }
      ]
    },
    /** 그리드 API 준비 완료: 삭제용 selection 리스너 등록 후 초기 조회 */
    onAgGridReady() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        api.addEventListener('selectionChanged', this.handleDeleteSelectionChanged)
      }
      this.retrieveGrid()
    },
    /**
     * 조회 버튼·그리드 ready 시 공통 호출.
     * 성공 시 행 데이터 반영; 실패 시 reject → catch에서 그리드 비움.
     */
    retrieveGrid() {
      const params = {
        applNo: this.searchData.applNo || '',
        applDstCd: this.searchData.applDstCd || '',
        applTypeCd: this.searchData.applTypeCd || ''
      }
      getApplDtlMstList(params)
        .then((list) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(Array.isArray(list) ? list : [])
        })
        .catch((err) => {
          // 공통 에러 UI는 @/utils/request 인터셉터에서 처리됨. 여기서는 화면 상태만 정리.
          console.error('[applDtlMst] 조회 실패', err)
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData([])
        })
    },
    /** confirmGridSave로 변경 행 수집 후 서버 저장, 성공 시 재조회 */
    saveData() {
      const grid = this.$refs.mainGrid
      if (!grid || typeof grid.getAllRows !== 'function') return
      confirmGridSave(grid)
        .then((list) => saveApplDtlMstList(list))
        .then(() => {
          this.retrieveGrid()
        })
        .catch(() => {})
    },
    /** 신규 행 추가(클라이언트만); 저장 시 서버로 일괄 전송 */
    addRow() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      api.applyTransaction({
        add: [
          {
            APPL_NO: '',
            APPL_DST_CD: '',
            APPL_TYPE_CD: '',
            APPL_TYPE_NM: '',
            LANG_ADV_YN: '',
            LANG_CD: '',
            MEMO: '',
            DEL_YN: 'N',
            WRTE_DT: '',
            WRTE_EMP_NO: '',
            MODI_DT: '',
            MODI_EMP_NO: ''
          }
        ]
      })
    },
    /** 삭제 체크박스 selectionChanged — 공통: applyGridCheckboxSelectionDelete */
    handleDeleteSelectionChanged() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      applyGridCheckboxSelectionDelete(api)
    },
    /** 현재 그리드 행을 xlsx로보내기 */
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'applDtlMst.xlsx',
        sheetName: 'applDtlMst'
      })
    },
    /** 숨김 file input 클릭으로 엑셀 업로드 시작 */
    triggerExcelUpload() {
      const input = this.$refs.excelInput
      if (input) input.click()
    },
    /**
     * 첫 시트를 JSON으로 읽어 필드명 또는 한글 헤더로 매핑 후 setRowData.
     * 업로드만으로 DB 반영되지 않음; 저장 버튼으로 서버 전송.
     */
    handleExcelUpload(event) {
      const file = event.target.files && event.target.files[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = e.target && e.target.result
          const workbook = XLSX.read(data, { type: 'array' })
          const sheetName = workbook.SheetNames[0]
          if (!sheetName) return
          const sheet = workbook.Sheets[sheetName]
          const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' })
          const parsed = rows.map((row) => ({
            APPL_NO: row.APPL_NO || row['공고번호'] || '',
            APPL_DST_CD: row.APPL_DST_CD || row['지원모집구분'] || '',
            APPL_TYPE_CD: row.APPL_TYPE_CD || row['지원분야코드'] || '',
            APPL_TYPE_NM: row.APPL_TYPE_NM || row['지원분야명'] || '',
            LANG_ADV_YN: row.LANG_ADV_YN || row['어학우대여부'] || '',
            LANG_CD: row.LANG_CD || row['언어코드'] || '',
            MEMO: row.MEMO || row['비고'] || '',
            DEL_YN: row.DEL_YN || row['삭제유무'] || 'N',
            WRTE_DT: row.WRTE_DT || row['생성일자'] || '',
            WRTE_EMP_NO: row.WRTE_EMP_NO || row['생성자'] || '',
            MODI_DT: row.MODI_DT || row['수정일자'] || '',
            MODI_EMP_NO: row.MODI_EMP_NO || row['수정자'] || ''
          }))
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(parsed)
        } catch (err) {
          alert('엑셀 업로드 중 오류가 발생했습니다.')
        } finally {
          event.target.value = ''
        }
      }
      reader.readAsArrayBuffer(file)
    }
  }
}
</script>
