<!--
  템플릿 09 - 콤보(셀렉트) 편집 그리드 (krUnivMst 와 동일: 저장/엑셀/업로드 버튼 패턴)
  - 조회조건 없는 단일 그리드 예시. API 연동 시 request.js / retrieveGrid .catch 참고.
-->
<template>
  <div>
    <!-- ① 제목 + 액션 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 09 - 콤보박스 포함 그리드</h2>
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

    <!-- ③ 단일 그리드 (② 검색 영역 없음 — 필요 시 uiframe_box 블록 추가) -->
    <div class="w-full" style="min-height: 300px;">
      <ag-grid
        ref="mainGrid"
        :columns="gridColumns"
        :height="560"
        :options="gridOption"
        @grid-ready="onGridReady"
      />
    </div>
  </div>
</template>

<script>
/**
 * Template09 — 셀렉트 에디터가 있는 단일 그리드
 * 삭제 체크 후 gridRows 동기화가 필요해 afterDelete 에 syncGridRowsFromApi 연결.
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

export default {
  name: 'Template09GridWithCombo',
  components: { AgGrid },
  data() {
    return {
      gridColumns: [],
      gridRows: [],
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
    this.initColumns()
  },
  methods: {
    initColumns() {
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
        { field: 'docNo', headerName: '문서번호', minWidth: 130, editable: true },
        { field: 'title', headerName: '제목', minWidth: 180, editable: true },
        {
          field: 'status',
          headerName: '상태',
          minWidth: 120,
          editable: true,
          cellEditor: 'agSelectCellEditor',
          cellEditorParams: {
            values: ['작성중', '승인요청', '승인완료', '반려']
          }
        },
        {
          field: 'priority',
          headerName: '우선순위',
          minWidth: 120,
          editable: true,
          cellEditor: 'agSelectCellEditor',
          cellEditorParams: {
            values: ['낮음', '보통', '높음']
          }
        },
        { field: 'writer', headerName: '작성자', minWidth: 120, editable: true },
        { field: 'remark', headerName: '비고', minWidth: 220, editable: true }
      ]
    },
    onGridReady() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        api.addEventListener('selectionChanged', this.handleDeleteSelectionChanged)
      }
      this.retrieveGrid()
    },
    handleDeleteSelectionChanged() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      applyGridCheckboxSelectionDelete(api, {
        ...GRID_DELETE_SELECTION_TEMPLATE_OPTS,
        afterDelete: () => this.syncGridRowsFromApi(api)
      })
    },
    syncGridRowsFromApi(api) {
      const rows = []
      if (!api) return
      api.forEachNode((n) => {
        if (n.data) rows.push(n.data)
      })
      this.gridRows = rows
    },
    retrieveGrid() {
      this.gridRows = [
        { docNo: 'D-2026-001', title: '채용공고 검토', status: '작성중', priority: '보통', writer: '김인사', remark: '' },
        { docNo: 'D-2026-002', title: '면접평가 확정', status: '승인요청', priority: '높음', writer: '이채용', remark: '' },
        { docNo: 'D-2026-003', title: '신입교육 일정', status: '승인완료', priority: '낮음', writer: '박관리', remark: '' }
      ]
      getTemplateProgramList('Template09GridWithCombo', {})
        .then((rows) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (!api) return
          if (Array.isArray(rows) && rows.length) {
            this.gridRows = rows
            api.setRowData(rows)
            return
          }
          api.setRowData(this.gridRows)
        })
        .catch(() => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(this.gridRows)
        })
    },
    saveData() {
      const grid = this.$refs.mainGrid
      if (!grid || typeof grid.getAllRows !== 'function') return
      const list = collectGridRowsForSave(grid)
      saveTemplateProgramList('Template09GridWithCombo', { list })
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template09] 저장 실패', err)
        })
    },
    addRow() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      api.applyTransaction({
        add: [
          {
            docNo: '',
            title: '',
            status: '작성중',
            priority: '보통',
            writer: '',
            remark: '',
            __rowState: 'C'
          }
        ]
      })
      this.syncGridRowsFromApi(api)
    },
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'Template09_GridWithCombo.xlsx',
        sheetName: 'Template09'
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
          const parsed = rows.map((row) => ({
            docNo: row.docNo || row['문서번호'] || '',
            title: row.title || row['제목'] || '',
            status: row.status || row['상태'] || '작성중',
            priority: row.priority || row['우선순위'] || '보통',
            writer: row.writer || row['작성자'] || '',
            remark: row.remark || row['비고'] || ''
          }))
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) {
            api.setRowData(parsed)
            this.syncGridRowsFromApi(api)
          }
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
