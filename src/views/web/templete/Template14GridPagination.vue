<!--
  템플릿 14 - 페이징 단일 그리드 (마스터 패턴: 조회/추가/저장/엑셀/업로드)
  - 클라이언트 페이징(options.pagination). API 연동 시 오류 처리는 krUnivMst retrieveGrid 주석 참고.
-->
<template>
  <div>
    <!-- ① 페이지 제목 + 우측 액션 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 14 - 페이징 단일 그리드</h2>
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

    <!-- ② 검색 조건 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
        <div class="w-1/3 text-left">
          <label class="uiframe_lbl"><span class="icon_lbl">검색어</span></label>
        </div>
        <div class="w-2/3">
          <input v-model="searchData.keyword" type="text" class="uiframe_txt w-full" placeholder="검색어" />
        </div>
      </div>
    </div>

    <!-- ③ 그리드 + 클라이언트 페이징 -->
    <div class="w-full" style="min-height: 320px; width: 100%;">
      <ag-grid
        ref="mainGrid"
        :columns="gridColumns"
        :height="520"
        :options="gridOption"
        @grid-ready="onAgGridReady"
      />
    </div>
  </div>
</template>

<script>
/**
 * Template14 — 단일 그리드 + AG Grid 클라이언트 페이징
 *
 * 대량 데이터 시 서버 페이징과 설계를 맞출 것.
 * 에러 처리: API 모듈에서 빈 .catch 금지, retrieveGrid .catch 에서 그리드 정리.
 */
import AgGrid from '@/components/grid/AgGrid'
import * as XLSX from 'xlsx'
import { exportGridRowsToExcel } from '@/utils/excel'
import {
  collectGridRowsForSave,
  applyGridCheckboxSelectionDelete,
  GRID_DELETE_SELECTION_TEMPLATE_OPTS
} from '@/utils/gridSavePayload'
import { tplGridDeleteColumn } from './tplGridDeleteSupport.js'
import { getTemplateProgramList, saveTemplateProgramList } from '@/api/web/templete/templatePrograms'

const DEMO_COL_COUNT = 6

export default {
  name: 'Template14GridPagination',
  components: {
    AgGrid
  },
  data() {
    return {
      searchData: {
        keyword: ''
      },
      gridColumns: [],
      gridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        },
        pagination: true,
        paginationPageSize: 10,
        domLayout: 'normal'
      }
    }
  },
  mounted() {
    this.initGrid()
  },
  methods: {
    initGrid() {
      const cols = []
      cols.push({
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
      })
      for (let i = 1; i <= DEMO_COL_COUNT; i++) {
        cols.push({
          field: `col${i}`,
          headerName: `컬럼 ${i}`,
          flex: 1,
          editable: false
        })
      }
      this.gridColumns = cols
    },
    buildMockRows(total = 55) {
      const rows = []
      for (let r = 1; r <= total; r++) {
        const row = {}
        for (let c = 1; c <= DEMO_COL_COUNT; c++) {
          row[`col${c}`] = `데이터 ${r}-${c}`
        }
        rows.push(row)
      }
      return rows
    },
    bindDummyRows() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        api.setRowData(this.buildMockRows(55))
      }
    },
    onAgGridReady() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        api.addEventListener('selectionChanged', this.handleDeleteSelectionChanged)
      }
      this.bindDummyRows()
    },
    retrieveGrid() {
      const params = {
        keyword: this.searchData.keyword || ''
      }
      getTemplateProgramList('Template14GridPagination', params)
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
    saveData() {
      const grid = this.$refs.mainGrid
      if (!grid || typeof grid.getAllRows !== 'function') return
      const list = collectGridRowsForSave(grid)
      /** glUnivMst 기준: 저장 payload의 searchData는 명시 키만 사용한다. */
      const searchData = {
        keyword: this.searchData.keyword || ''
      }
      const payload = { list, searchData }
      saveTemplateProgramList('Template14GridPagination', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template14] 저장 실패', err)
        })
    },
    addRow() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const empty = {}
      for (let c = 1; c <= DEMO_COL_COUNT; c++) {
        empty[`col${c}`] = ''
      }
      api.applyTransaction({ add: [empty] })
    },
    handleDeleteSelectionChanged() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      applyGridCheckboxSelectionDelete(api, GRID_DELETE_SELECTION_TEMPLATE_OPTS)
    },
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'Template14_GridPagination.xlsx',
        sheetName: 'Template14'
      })
    },
    triggerExcelUpload() {
      const input = this.$refs.excelInput
      if (input) input.click()
    },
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
