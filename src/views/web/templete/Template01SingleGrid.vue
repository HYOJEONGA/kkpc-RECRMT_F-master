<!--
  템플릿 01 - 단일 그리드 (마스터 화면 패턴 기준: krUnivMst.vue 와 동일 구조)
  - 조회/추가/저장/엑셀 다운로드·업로드
  - API 연동 시: 개발 프록시 대상 WAS 미기동이면 ECONNREFUSED → axios reject, @/utils/request 인터셉터 공통 에러.
    retrieveGrid 의 .catch 에서 그리드 비우기 등 후처리 권장.
-->
<template>
  <div>
    <!-- ① 페이지 제목 + 우측 액션 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 01 - 단일 그리드</h2>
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

    <!-- ② 검색 조건 — v-model 은 searchData 와 연결, retrieveGrid 에서 API 파라미터로 전달 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">검색어</span></label>
          </div>
          <div class="w-2/3">
            <input type="text" class="uiframe_txt w-full" v-model="searchData.keyword" placeholder="검색어를 입력하세요" />
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 단일 그리드: grid-ready 후 onAgGridReady 에서 첫 데이터 바인딩 -->
    <div class="w-full" style="min-height: 300px; width: 100%;">
      <ag-grid
        ref="mainGrid"
        :columns="gridColumns"
        :height="500"
        :options="gridOption"
        @grid-ready="onAgGridReady"
      />
    </div>
  </div>
</template>

<script>
/**
 * Template01 - 단일 그리드 화면
 *
 * 용도: 상단 조회조건 + 단일 그리드(목록) 패턴의 기준 템플릿 (krUnivMst 와 동일 UX 뼈대).
 * 신규 화면 절차(요약):
 * 1) 이 파일을 복사하여 views/web/... 경로에 업무용 .vue 생성
 * 2) name, 제목, searchData, gridColumns, retrieveGrid/saveData 에 API 연동
 * 3) src/router/modules/webList.js 에 path·name·component 라우트 추가
 * 4) 메뉴: src/api/common/menu.js 의 webMenus(및 서버 메뉴가 있으면 동일 경로) 등록
 * 5) 필요 시 src/api/... 에 조회/저장 함수 분리 후 화면에서 import
 *
 * 에러 처리
 * - API 모듈에서 .catch(() => {}) 로 삼키면 화면 .catch 가 호출되지 않음.
 * - 네트워크/프록시 실패 시 axios reject → request.js 인터셉터가 공통 메시지·로딩 해제.
 */
import AgGrid from '@/components/grid/AgGrid'
import * as XLSX from 'xlsx'
import { exportGridRowsToExcel } from '@/utils/excel'
import {
  collectGridRowsForSave,
  applyGridCheckboxSelectionDelete,
  GRID_DELETE_SELECTION_TEMPLATE_OPTS
} from '@/utils/gridSavePayload'
import { getTemplateProgramList, saveTemplateProgramList } from '@/api/web/templete/templatePrograms'

/** 이 템플릿 데모 그리드의 컬럼 수 (col1 ~ colN) */
const DEMO_COL_COUNT = 10

export default {
  name: 'Template01SingleGrid',
  components: {
    AgGrid
  },
  data() {
    return {
      /** 조회조건 — retrieveGrid 시 서버로 보낼 파라미터 객체로 확장 */
      searchData: {
        keyword: ''
      },
      /** ag-grid 컬럼 정의는 initGrid 에서 채움 */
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
    // 컬럼만 먼저 세팅; 데이터는 그리드 ready 후 onAgGridReady → bindDummyRows / retrieveGrid
    this.initGrid()
  },
  methods: {
    /**
     * 컬럼 정의
     * - 첫 컬럼: 삭제 체크박스
     * - 이후 field 는 API DTO 키와 맞출 것
     */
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
        { field: 'col1', headerName: '컬럼 1', flex: 1, editable: false },
        { field: 'col2', headerName: '컬럼 2', flex: 1, editable: false },
        { field: 'col3', headerName: '컬럼 3', flex: 1, editable: false },
        { field: 'col4', headerName: '컬럼 4', flex: 1, editable: false },
        { field: 'col5', headerName: '컬럼 5', flex: 1, editable: false },
        { field: 'col6', headerName: '컬럼 6', flex: 1, editable: false },
        { field: 'col7', headerName: '컬럼 7', flex: 1, editable: false },
        { field: 'col8', headerName: '컬럼 8', flex: 1, editable: false },
        { field: 'col9', headerName: '컬럼 9', flex: 1, editable: false },
        { field: 'col10', headerName: '컬럼 10', flex: 1, editable: false }
      ]
    },
    /** 데모용 더미 행 — API 연동 후 제거 또는 개발 모드 전용 */
    buildMockRows(rowCount = 4) {
      const mockData = []
      for (let i = 1; i <= rowCount; i++) {
        const row = {}
        for (let j = 1; j <= DEMO_COL_COUNT; j++) {
          row[`col${j}`] = `데이터 ${i}-${j}`
        }
        mockData.push(row)
      }
      return mockData
    },
    bindDummyRows() {
      if (this.$refs.mainGrid && this.$refs.mainGrid.gridApi) {
        this.$refs.mainGrid.gridApi.setRowData(this.buildMockRows(4))
      }
    },
    /** 그리드 API 준비 완료: 삭제 selection 리스너 등록 후 초기 데이터 */
    onAgGridReady() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        api.addEventListener('selectionChanged', this.handleDeleteSelectionChanged)
      }
      this.bindDummyRows()
    },
    /**
     * 조회: API 연동 시 getXxx(params).then(list => setRowData).catch(err => { 그리드 비움; console.error })
     * 데모는 더미 바인딩만 수행.
     */
    retrieveGrid() {
      const params = {
        keyword: this.searchData.keyword || ''
      }
      getTemplateProgramList('Template01SingleGrid', params)
        .then((rows) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (!api) return
          if (Array.isArray(rows) && rows.length) {
            api.setRowData(rows)
            return
          }
          this.bindDummyRows()
        })
        .catch(() => {
          this.bindDummyRows()
        })
    },
    /**
     * 저장: API 연동 시 saveXxx(list).then(() => this.retrieveGrid()).catch(...)
     * 데모는 콘솔 로그 후 목록 갱신만 수행.
     */
    saveData() {
      const grid = this.$refs.mainGrid
      if (!grid || typeof grid.getAllRows !== 'function') return
      const list = collectGridRowsForSave(grid)
      /** glUnivMst 기준: API/저장 payload의 searchData는 spread 없이 키를 명시한다. */
      const searchData = {
        keyword: this.searchData.keyword || ''
      }
      const payload = { list, searchData }
      saveTemplateProgramList('Template01SingleGrid', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template01] 저장 실패', err)
        })
    },
    /** 신규 빈 행 추가 — 저장 시 서버 일괄 반영 */
    addRow() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const empty = {}
      for (let j = 1; j <= DEMO_COL_COUNT; j++) {
        empty[`col${j}`] = ''
      }
      api.applyTransaction({ add: [empty] })
    },
    /** 삭제 체크박스 selectionChanged — 템플릿 옵션: DEL_YN 없는 행은 그리드에서만 제거 */
    handleDeleteSelectionChanged() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      applyGridCheckboxSelectionDelete(api, GRID_DELETE_SELECTION_TEMPLATE_OPTS)
    },
    /** 현재 그리드 행을 xlsx 로 내보내기 */
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'Template01_SingleGrid.xlsx',
        sheetName: 'Template01'
      })
    },
    /** 숨김 file input 으로 엑셀 업로드 */
    triggerExcelUpload() {
      const input = this.$refs.excelInput
      if (input) input.click()
    },
    /**
     * 첫 시트 → JSON, 영문 필드명 또는 `컬럼 n` 한글 헤더 매핑 후 setRowData.
     * 업로드만으로 DB 반영 안 됨 — 저장 API 호출 필요.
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
          const parsed = rows.map((row) => {
            const out = {}
            for (let j = 1; j <= DEMO_COL_COUNT; j++) {
              const key = `col${j}`
              out[key] = row[key] || row[`컬럼 ${j}`] || ''
            }
            return out
          })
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
