<!--
  템플릿 12 - 메인 그리드 더블클릭 → 탭 상세 (krUnivMst 와 동일한 상단 버튼: 조회/추가/저장/엑셀/업로드)
-->
<template>
  <div>
    <!-- ① 액션 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 12 - 더블클릭 탭 상세</h2>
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

    <!-- ③ 메인 그리드 -->
    <ag-grid
      ref="mainGrid"
      :columns="gridColumns"
      :height="360"
      :options="gridOption"
      @grid-ready="onGridReady"
      @row-double-click="openDetailTab"
    />

    <div class="uiframe_box mt-4">
      <div class="uiframe_tlt_pnl_linep mb-2">
        <h3 class="uiframe_tlt_pnl">상세 탭</h3>
      </div>
      <div class="tpl-tabs mb-2">
        <button
          v-for="tab in detailTabs"
          :key="tab.tabId"
          type="button"
          class="uiframe_btn btn_con_clr1 mr-1"
          @click="activeTabId = tab.tabId"
        >
          {{ tab.title }}
        </button>
      </div>
      <div v-if="activeTab" class="tpl-detail-panel">
        <p><strong>문서번호:</strong> {{ activeTab.row.docNo }}</p>
        <p><strong>제목:</strong> {{ activeTab.row.title }}</p>
        <p><strong>작성자:</strong> {{ activeTab.row.writer }}</p>
        <p><strong>상태:</strong> {{ activeTab.row.status }}</p>
        <p><strong>상세내용:</strong> {{ activeTab.row.detail }}</p>
      </div>
      <p v-else class="text-gray-500">그리드 행을 더블클릭하면 탭 상세가 열립니다.</p>
    </div>
  </div>
</template>

<script>
/**
 * Template12 — 그리드 더블클릭으로 탭 상세. 삭제 시 detailTabs 동기화를 위해 afterDelete 사용.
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
  name: 'Template12GridDoubleClickTabDetail',
  components: { AgGrid },
  data() {
    return {
      detailTabs: [],
      activeTabId: '',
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
  computed: {
    activeTab() {
      return this.detailTabs.find((tab) => tab.tabId === this.activeTabId) || null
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
        { field: 'docNo', headerName: '문서번호', minWidth: 120 },
        { field: 'title', headerName: '제목', minWidth: 180 },
        { field: 'writer', headerName: '작성자', minWidth: 120 },
        { field: 'status', headerName: '상태', minWidth: 120 },
        { field: 'detail', headerName: '상세내용', minWidth: 220 }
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
        afterDelete: () => this.syncMainGridRowsFromApi(api)
      })
    },
    syncMainGridRowsFromApi(api) {
      const rows = []
      if (!api) return
      api.forEachNode((n) => {
        if (n.data) rows.push(n.data)
      })
      this.gridRows = rows
      const ids = new Set(rows.map((r) => r.id))
      this.detailTabs = this.detailTabs.filter((t) => t.row && ids.has(t.row.id))
      if (!this.detailTabs.find((t) => t.tabId === this.activeTabId)) {
        this.activeTabId = this.detailTabs.length ? this.detailTabs[0].tabId : ''
      }
    },
    retrieveGrid() {
      this.gridRows = [
        { id: '1', docNo: 'T12-001', title: '채용계획 승인', writer: '김인사', status: '진행', detail: '2026년 상반기 채용계획' },
        { id: '2', docNo: 'T12-002', title: '면접관 배정', writer: '이채용', status: '완료', detail: '1차 면접관 배정 완료' },
        { id: '3', docNo: 'T12-003', title: '합격자 발표', writer: '박관리', status: '작성중', detail: '발표문 작성 중' }
      ]
      getTemplateProgramList('Template12GridDoubleClickTabDetail', {})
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
      saveTemplateProgramList('Template12GridDoubleClickTabDetail', { list })
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template12] 저장 실패', err)
        })
    },
    addRow() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const id = `n-${Date.now()}`
      api.applyTransaction({
        add: [
          {
            id,
            docNo: '',
            title: '',
            writer: '',
            status: '',
            detail: '',
            __rowState: 'C'
          }
        ]
      })
      this.syncMainGridRowsFromApi(api)
    },
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'Template12_GridDoubleClickTab.xlsx',
        sheetName: 'Template12'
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
          let seq = Date.now()
          const parsed = rows.map((row, idx) => ({
            id: String(row.id || row['ID'] || `up-${seq}-${idx}`),
            docNo: row.docNo || row['문서번호'] || '',
            title: row.title || row['제목'] || '',
            writer: row.writer || row['작성자'] || '',
            status: row.status || row['상태'] || '',
            detail: row.detail || row['상세내용'] || ''
          }))
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) {
            api.setRowData(parsed)
            this.syncMainGridRowsFromApi(api)
          }
        } catch (err) {
          alert('엑셀 업로드 중 오류가 발생했습니다.')
        } finally {
          event.target.value = ''
        }
      }
      reader.readAsArrayBuffer(file)
    },
    openDetailTab(row) {
      if (!row || !row.id) return
      const tabId = `detail-${row.id}`
      const exist = this.detailTabs.find((tab) => tab.tabId === tabId)
      if (!exist) {
        this.detailTabs.push({
          tabId,
          title: `${row.docNo}`,
          row: { ...row }
        })
      }
      this.activeTabId = tabId
    }
  }
}
</script>
