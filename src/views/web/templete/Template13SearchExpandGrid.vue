<!--
  템플릿 13 - 접기/펼치기 조회 + 단일 그리드 (마스터 패턴: krUnivMst 와 동일 버튼·엑셀 업로드 구조)
  - API 연동 시 프록시/WAS 오류는 request.js 인터셉터 + retrieveGrid .catch 로 그리드 정리 권장.
-->
<template>
  <div>
    <!-- ① 페이지 제목 + 우측 액션 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 13 - 조회조건 접기·펼치기 + 단일 그리드</h2>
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

    <!-- ② 검색 조건: 상시 4건 + 펼치기 시 6건 — searchData 에 바인딩 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div
          v-for="item in visibleSearchFields"
          :key="item.key"
          class="flex flex-wrap w-full sm:w-1/2 lg:w-1/4 lg:pr-4 mb-2 lg:mb-2"
        >
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">{{ item.label }}</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData[item.key]" type="text" class="uiframe_txt w-full" :placeholder="item.placeholder" />
          </div>
        </div>

        <div class="w-full flex justify-center lg:justify-end mt-2 mb-1">
          <button
            type="button"
            class="uiframe_btn btn_pg_clr1 inline-flex items-center"
            :aria-expanded="searchExpanded ? 'true' : 'false'"
            @click="toggleSearchExpanded"
          >
            <span>{{ searchExpanded ? '추가 조회조건 접기' : '추가 조회조건 펼치기' }}</span>
            <i :class="searchExpanded ? 'el-icon-arrow-up ml-2' : 'el-icon-arrow-down ml-2'" aria-hidden="true"></i>
          </button>
        </div>

        <div v-show="searchExpanded" class="flex flex-wrap w-full border-t border-solid uiframe_border_color pt-4 mt-2">
          <div
            v-for="item in expandedOnlySearchFields"
            :key="item.key"
            class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2"
          >
            <div class="w-1/3 text-left">
              <label class="uiframe_lbl"><span class="icon_lbl">{{ item.label }}</span></label>
            </div>
            <div class="w-2/3">
              <input v-model="searchData[item.key]" type="text" class="uiframe_txt w-full" :placeholder="item.placeholder" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 단일 그리드 -->
    <div class="w-full" style="min-height: 300px; width: 100%;">
      <ag-grid
        ref="mainGrid"
        :columns="gridColumns"
        :height="480"
        :options="gridOption"
        @grid-ready="onAgGridReady"
      />
    </div>
  </div>
</template>

<script>
/**
 * Template13 — 조회조건 일부만 노출 + 펼치기로 추가 조건 표시 + 단일 그리드
 *
 * 신규 화면으로 복사 시 visibleSearchFields / expandedOnlySearchFields / searchData 키를 API 규격에 맞게 수정.
 *
 * 에러 처리: API 모듈에서 빈 .catch 로 삼키지 말 것. retrieveGrid 연동 시 .catch 에서 setRowData([]) 등.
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

const DEMO_COL_COUNT = 8

/** 상시 보이는 조건 메타 (4개) */
const VISIBLE_FIELD_META = [
  { key: 'cond01', label: '조건1', placeholder: '조건1' },
  { key: 'cond02', label: '조건2', placeholder: '조건2' },
  { key: 'cond03', label: '조건3', placeholder: '조건3' },
  { key: 'cond04', label: '조건4', placeholder: '조건4' }
]

/** 펼쳤을 때만 보이는 조건 메타 (6개) */
const EXPANDED_FIELD_META = [
  { key: 'cond05', label: '조건5', placeholder: '조건5' },
  { key: 'cond06', label: '조건6', placeholder: '조건6' },
  { key: 'cond07', label: '조건7', placeholder: '조건7' },
  { key: 'cond08', label: '조건8', placeholder: '조건8' },
  { key: 'cond09', label: '조건9', placeholder: '조건9' },
  { key: 'cond10', label: '조건10', placeholder: '조건10' }
]

export default {
  name: 'Template13SearchExpandGrid',
  components: {
    AgGrid
  },
  data() {
    return {
      searchExpanded: false,
      searchData: {
        cond01: '',
        cond02: '',
        cond03: '',
        cond04: '',
        cond05: '',
        cond06: '',
        cond07: '',
        cond08: '',
        cond09: '',
        cond10: ''
      },
      visibleSearchFields: VISIBLE_FIELD_META,
      expandedOnlySearchFields: EXPANDED_FIELD_META,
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
    toggleSearchExpanded() {
      this.searchExpanded = !this.searchExpanded
    },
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
    buildMockRows(rowCount = 6) {
      const mockData = []
      for (let r = 1; r <= rowCount; r++) {
        const row = {}
        for (let c = 1; c <= DEMO_COL_COUNT; c++) {
          row[`col${c}`] = `행${r}-열${c}`
        }
        mockData.push(row)
      }
      return mockData
    },
    bindDummyRows() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        api.setRowData(this.buildMockRows(6))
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
      /**
       * glUnivMst 기준: searchData spread 금지, 조회 키를 명시하고 빈 값은 ''로 고정.
       * (searchData 필드명은 cond01~cond10 과 data() 정의를 일치시킨다.)
       */
      const params = {
        cond01: this.searchData.cond01 || '',
        cond02: this.searchData.cond02 || '',
        cond03: this.searchData.cond03 || '',
        cond04: this.searchData.cond04 || '',
        cond05: this.searchData.cond05 || '',
        cond06: this.searchData.cond06 || '',
        cond07: this.searchData.cond07 || '',
        cond08: this.searchData.cond08 || '',
        cond09: this.searchData.cond09 || '',
        cond10: this.searchData.cond10 || ''
      }
      getTemplateProgramList('Template13SearchExpandGrid', params)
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
      const searchData = {
        cond01: this.searchData.cond01 || '',
        cond02: this.searchData.cond02 || '',
        cond03: this.searchData.cond03 || '',
        cond04: this.searchData.cond04 || '',
        cond05: this.searchData.cond05 || '',
        cond06: this.searchData.cond06 || '',
        cond07: this.searchData.cond07 || '',
        cond08: this.searchData.cond08 || '',
        cond09: this.searchData.cond09 || '',
        cond10: this.searchData.cond10 || ''
      }
      const payload = { list, searchData }
      saveTemplateProgramList('Template13SearchExpandGrid', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template13] 저장 실패', err)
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
        fileName: 'Template13_SearchExpandGrid.xlsx',
        sheetName: 'Template13'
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
