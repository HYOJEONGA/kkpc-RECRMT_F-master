<!--
  템플릿 05 - 서류전형 점수. 공통: applyGridCheckboxSelectionDelete, exportGridRowsToExcel, collectGridRowsForSave.
  API 연동 시 axios 에러 전파·retrieveGrid .catch 권장.
-->
<template>
  <div>
    <!-- ① 액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 05 - 서류전형 점수(클릭 시 상세 팝업)</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">검색</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="autoCalc">자동 계산</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="manualCalc">수동 계산</button>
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

    <!-- ② 조회 조건 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">기준년월</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.baseYm" type="month" class="uiframe_txt w-full" />
          </div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">지원전형</span></label>
          </div>
          <div class="w-2/3">
            <common-select-filter
              v-model="searchData.appTypes"
              :options="appTypeOptions"
              :multiple="true"
              :include-all-option="true"
              placeholder="지원전형"
            />
          </div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">지원회사</span></label>
          </div>
          <div class="w-2/3">
            <common-select-filter
              v-model="searchData.companies"
              :options="companyOptions"
              :multiple="true"
              :include-all-option="true"
              placeholder="지원회사"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 메인 그리드 -->
    <div class="w-full" style="min-height: 300px;">
      <div class="uiframe_tlt_pnl_linep mb-2">
        <h3 class="uiframe_tlt_pnl">서류전형 데이터 {{ mainCount }} 건</h3>
      </div>
      <ag-grid
        ref="mainGrid"
        :columns="mainColumns"
        :height="520"
        :options="mainGridOption"
        @grid-ready="onMainGridReady"
      />
    </div>

    <!-- 점수 클릭 시 상세: body로 붙는 다이얼로그 -->
    <el-dialog
      :visible.sync="scorePopup.visible"
      append-to-body
      width="1100px"
      top="5vh"
      custom-class="tpl-recruit-dialog tpl-recruit-dialog--score"
      @opened="onScoreDialogOpened"
      @close="closeScorePopup"
    >
      <span slot="title">팝업 상세 데이터 — 총점 {{ scorePopup.total }} ({{ scorePopup.subTitle }})</span>
      <div class="uiframe_tlt_pnl_linep mb-2">
        <h3 class="uiframe_tlt_pnl">점수 항목별 내역 1 건</h3>
      </div>
      <ag-grid
        ref="breakdownGrid"
        :columns="breakdownColumns"
        :height="220"
        :options="breakdownGridOption"
        @grid-ready="onBreakdownGridReady"
      />
      <span slot="footer">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="closeScorePopup">닫기</button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
/**
 * Template05 — 메인 그리드 + 점수 클릭 시 브레이크다운 팝업. 저장/조회 API 연동 시 저장 성공 후 retrieveGrid().
 */
import AgGrid from '@/components/grid/AgGrid'
import { tplGridDeleteColumn } from './tplGridDeleteSupport.js'
import CommonSelectFilter from '@/components/CommonSelectFilter'
import * as XLSX from 'xlsx'
import { exportGridRowsToExcel } from '@/utils/excel'
import { createUnderlineTextRenderer, createCheckboxRenderer } from '@/utils/gridCellRenderers'
import {
  collectGridRowsForSave,
  applyGridCheckboxSelectionDelete,
  GRID_DELETE_SELECTION_TEMPLATE_OPTS
} from '@/utils/gridSavePayload'
import { getTemplateProgramList, saveTemplateProgramList } from '@/api/web/templete/templatePrograms'

function getTodayYearMonth() {
  const today = new Date()
  const yyyy = String(today.getFullYear())
  const mm = String(today.getMonth() + 1).padStart(2, '0')
  return `${yyyy}-${mm}`
}

export default {
  name: 'Template05RecruitDocScreeningScorePopup',
  components: { AgGrid, CommonSelectFilter },
  data() {
    return {
      searchData: {
        baseYm: getTodayYearMonth(),
        appTypes: ['전체'],
        companies: ['전체']
      },
      appTypeOptions: ['하반기 신입 채용', '상반기 신입 채용'],
      companyOptions: ['금호석유', '금호타이어'],
      mainColumns: [],
      breakdownColumns: [],
      mainGridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      },
      breakdownGridOption: {
        rowSelection: 'single',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      },
      scorePopup: {
        visible: false,
        total: '',
        subTitle: '',
        breakdown: null
      },
      mainCellUnsub: null
    }
  },
  computed: {
    mainCount() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return 0
      return api.getDisplayedRowCount()
    }
  },
  mounted() {
    this.initColumns()
  },
  beforeDestroy() {
    if (typeof this.mainCellUnsub === 'function') this.mainCellUnsub()
  },
  methods: {
    initColumns() {
      this.mainColumns = [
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
        { field: 'baseYm', headerName: '기준년월', flex: 1, minWidth: 100 },
        { field: 'company', headerName: '지원회사', flex: 1, minWidth: 100 },
        { field: 'appNo', headerName: '지원번호', flex: 1, minWidth: 110 },
        { field: 'appType', headerName: '지원전형', flex: 1.2, minWidth: 130 },
        {
          field: 'totalScore',
          headerName: '점수',
          flex: 0.7,
          minWidth: 72,
          sortable: false,
          filter: false,
          cellRenderer: createUnderlineTextRenderer({ color: '#0b5cab' })
        },
        { field: 'rank', headerName: '순위', flex: 0.6, minWidth: 64 },
        { field: 'passYn', headerName: '합격 여부', flex: 0.9, minWidth: 90 },
        {
          field: 'addPass',
          headerName: '추가합격',
          flex: 0.8,
          minWidth: 88,
          cellRenderer: createCheckboxRenderer({ targetField: 'addPass' })
        }
      ]

      const scoreFields = [
        { field: 'schoolScore', headerName: '학교점수' },
        { field: 'majorScore', headerName: '전공점수' },
        { field: 'gpaScore', headerName: '학점점수' },
        { field: 'langScore', headerName: '어학점수' },
        { field: 'certScore', headerName: '자격증 점수' },
        { field: 'certExtraScore', headerName: '추가 자격증 점수' },
        { field: 'internScore', headerName: '인턴십 점수' },
        { field: 'militaryScore', headerName: '병역점수' },
        { field: 'veteranScore', headerName: '보훈점수' },
        { field: 'aiBp', headerName: 'AI자소서_BP' }
      ]
      this.breakdownColumns = scoreFields.map((c) => ({
        ...c,
        flex: 1,
        minWidth: 110,
        editable: false
      }))
    },
    onMainGridReady() {
      if (typeof this.mainCellUnsub === 'function') this.mainCellUnsub()
      const api = this.$refs.mainGrid.gridApi
      if (!api) return
      const handler = (ev) => {
        if (ev.colDef && ev.colDef.field === 'totalScore' && ev.data) {
          this.openScorePopup(ev.data)
        }
      }
      api.addEventListener('cellClicked', handler)
      this.mainCellUnsub = () => api.removeEventListener('cellClicked', handler)
      api.addEventListener('selectionChanged', () => {
        applyGridCheckboxSelectionDelete(api, GRID_DELETE_SELECTION_TEMPLATE_OPTS)
      })
      this.retrieveGrid()
    },
    onBreakdownGridReady() {
      const bApi = this.$refs.breakdownGrid && this.$refs.breakdownGrid.gridApi
      if (bApi && this.scorePopup.breakdown) {
        bApi.setRowData([this.scorePopup.breakdown])
      }
    },
    onScoreDialogOpened() {
      this.$nextTick(() => {
        const grid = this.$refs.breakdownGrid
        const bApi = grid && grid.gridApi
        if (bApi && this.scorePopup.breakdown) {
          bApi.setRowData([this.scorePopup.breakdown])
          if (typeof grid.sizeColumnsToFit === 'function') {
            grid.sizeColumnsToFit()
          }
        }
      })
    },
    openScorePopup(row) {
      this.scorePopup.total = row.totalScore != null ? String(row.totalScore) : ''
      this.scorePopup.subTitle = `${row.appNo || ''} · ${row.company || ''}`
      this.scorePopup.breakdown = row.scoreBreakdown || this.defaultBreakdownRow()
      this.scorePopup.visible = true
    },
    defaultBreakdownRow() {
      return {
        schoolScore: 1,
        majorScore: 1,
        gpaScore: 1,
        langScore: 1,
        certScore: 1,
        certExtraScore: 1,
        internScore: 1,
        militaryScore: 1,
        veteranScore: 1,
        aiBp: '-'
      }
    },
    closeScorePopup() {
      this.scorePopup.visible = false
    },
    retrieveGrid() {
      const baseYm = this.searchData.baseYm || getTodayYearMonth()
      const breakdown = this.defaultBreakdownRow()
      const mock = [
        {
          baseYm,
          company: '금호석유',
          appNo: '2026-0001',
          appType: '하반기 신입 채용',
          totalScore: 100,
          rank: 1,
          passYn: '합격',
          addPass: false,
          scoreBreakdown: { ...breakdown }
        },
        {
          baseYm,
          company: '금호석유',
          appNo: '2026-0002',
          appType: '상반기 신입 채용',
          totalScore: 88,
          rank: 2,
          passYn: '불합격',
          addPass: false,
          scoreBreakdown: {
            ...breakdown,
            schoolScore: 2,
            gpaScore: 2,
            aiBp: 5
          }
        },
        {
          baseYm,
          company: '금호타이어',
          appNo: '2026-0003',
          appType: '하반기 신입 채용',
          totalScore: 92,
          rank: 3,
          passYn: '합격',
          addPass: true,
          scoreBreakdown: {
            ...breakdown,
            langScore: 3,
            certScore: 2,
            internScore: 2
          }
        },
        {
          baseYm,
          company: '금호타이어',
          appNo: '2026-0004',
          appType: '상반기 신입 채용',
          totalScore: 76,
          rank: 4,
          passYn: '불합격',
          addPass: false,
          scoreBreakdown: {
            ...breakdown,
            majorScore: 2,
            militaryScore: 2,
            veteranScore: 1
          }
        }
      ]
      const selectedAppTypes = this.normalizeMultiSelect(this.searchData.appTypes)
      const selectedCompanies = this.normalizeMultiSelect(this.searchData.companies)
      const filtered = mock.filter((row) => {
        const matchAppType = !selectedAppTypes.length || selectedAppTypes.includes(row.appType)
        const matchCompany = !selectedCompanies.length || selectedCompanies.includes(row.company)
        return matchAppType && matchCompany
      })
      const params = {
        baseYm: this.searchData.baseYm || '',
        appTypes: Array.isArray(this.searchData.appTypes) ? this.searchData.appTypes.slice() : [],
        companies: Array.isArray(this.searchData.companies) ? this.searchData.companies.slice() : []
      }
      getTemplateProgramList('Template05RecruitDocScreeningScorePopup', params)
        .then((rows) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (!api) return
          if (Array.isArray(rows) && rows.length) {
            api.setRowData(rows)
            return
          }
          api.setRowData(filtered)
        })
        .catch(() => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(filtered)
        })
    },
    saveData() {
      const list = collectGridRowsForSave(this.$refs.mainGrid)
      /** glUnivMst 기준: searchData spread 금지 — 화면 계약 필드만 명시적으로 복사한다. */
      const searchData = {
        baseYm: this.searchData.baseYm || '',
        appTypes: Array.isArray(this.searchData.appTypes) ? this.searchData.appTypes.slice() : [],
        companies: Array.isArray(this.searchData.companies) ? this.searchData.companies.slice() : []
      }
      const payload = { list, searchData }
      saveTemplateProgramList('Template05RecruitDocScreeningScorePopup', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template05] 저장 실패', err)
        })
    },
    autoCalc() {
      console.log('자동 계산 — API 연결 필요')
    },
    manualCalc() {
      console.log('수동 계산 — API 연결 필요')
    },
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'Template05_DocScreeningScore.xlsx',
        sheetName: 'Template05',
        rowMapper: (row) => ({
          baseYm: row.baseYm || '',
          company: row.company || '',
          appNo: row.appNo || '',
          appType: row.appType || '',
          totalScore: row.totalScore != null ? row.totalScore : '',
          rank: row.rank != null ? row.rank : '',
          passYn: row.passYn || '',
          addPass: !!row.addPass
        })
      })
    },
    triggerExcelUpload() {
      const input = this.$refs.excelInput
      if (input) input.click()
    },
    normalizeBool(value) {
      if (typeof value === 'boolean') return value
      const text = String(value || '').trim().toLowerCase()
      return text === 'y' || text === 'yes' || text === 'true' || text === '1' || text === '합격'
    },
    normalizeMultiSelect(selectedValues) {
      if (!Array.isArray(selectedValues) || !selectedValues.length) return []
      if (selectedValues.includes('전체')) return []
      return selectedValues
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
            baseYm: row.baseYm || row['기준년월'] || this.searchData.baseYm || '',
            company: row.company || row['지원회사'] || '',
            appNo: row.appNo || row['지원번호'] || '',
            appType: row.appType || row['지원전형'] || '',
            totalScore: Number(row.totalScore || row['점수'] || 0),
            rank: Number(row.rank || row['순위'] || 0),
            passYn: row.passYn || row['합격 여부'] || '불합격',
            addPass: this.normalizeBool(row.addPass || row['추가합격']),
            scoreBreakdown: this.defaultBreakdownRow()
          }))
          const appTypeSet = new Set(parsed.map((row) => row.appType).filter(Boolean))
          const companySet = new Set(parsed.map((row) => row.company).filter(Boolean))
          this.appTypeOptions = Array.from(appTypeSet)
          this.companyOptions = Array.from(companySet)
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

<style scoped>
::v-deep .ag-header-cell-label {
  justify-content: center !important;
}
</style>
