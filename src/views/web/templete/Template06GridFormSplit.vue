<!--
  템플릿 06 - 그리드(좌) + 상세 폼(우). 마스터와 동일: 저장/엑셀/업로드.
  - 행 선택은 단일 선택·폼 동기화용(삭제 체크박스 컬럼 없음). API 에러는 빈 .catch 금지.
-->
<template>
  <div>
    <!-- ① 액션 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 06 - 그리드 + 상세폼 (좌우)</h2>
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
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">검색어</span></label>
          </div>
          <div class="w-2/3">
            <input type="text" class="uiframe_txt w-full" v-model="searchData.keyword" placeholder="검색어" />
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 그리드 + 상세 폼 -->
    <div class="flex flex-row w-full gap-4 items-stretch">
      <div class="w-full lg:w-1/2" style="min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">목록</h3>
        </div>
        <ag-grid
          ref="mainGrid"
          :columns="gridColumns"
          :height="480"
          :options="gridOption"
          @grid-ready="onGridReady"
        ></ag-grid>
      </div>

      <div class="w-full lg:w-1/2 uiframe_box" style="min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-4">
          <h3 class="uiframe_tlt_pnl">상세 입력</h3>
        </div>
        <p v-if="!selectedId" class="text-gray-500 mb-4">행을 선택하거나「추가」로 새 행을 만든 뒤 입력하세요.</p>

        <div class="flex flex-wrap w-full mb-3">
          <div class="w-1/3 text-left pr-2">
            <label class="uiframe_lbl"><span class="icon_lbl">코드</span></label>
          </div>
          <div class="w-2/3">
            <input type="text" class="uiframe_txt w-full" v-model="formModel.code" :disabled="!selectedId" />
          </div>
        </div>
        <div class="flex flex-wrap w-full mb-3">
          <div class="w-1/3 text-left pr-2">
            <label class="uiframe_lbl"><span class="icon_lbl">이름</span></label>
          </div>
          <div class="w-2/3">
            <input type="text" class="uiframe_txt w-full" v-model="formModel.name" :disabled="!selectedId" />
          </div>
        </div>
        <div class="flex flex-wrap w-full mb-3">
          <div class="w-1/3 text-left pr-2">
            <label class="uiframe_lbl"><span class="icon_lbl">부서</span></label>
          </div>
          <div class="w-2/3">
            <input type="text" class="uiframe_txt w-full" v-model="formModel.deptName" :disabled="!selectedId" />
          </div>
        </div>
        <div class="flex flex-wrap w-full mb-3">
          <div class="w-1/3 text-left pr-2">
            <label class="uiframe_lbl"><span class="icon_lbl">금액</span></label>
          </div>
          <div class="w-2/3">
            <input type="number" class="uiframe_txt w-full" v-model.number="formModel.amount" :disabled="!selectedId" />
          </div>
        </div>
        <div class="flex flex-wrap w-full mb-3">
          <div class="w-1/3 text-left pr-2 align-top">
            <label class="uiframe_lbl"><span class="icon_lbl">비고</span></label>
          </div>
          <div class="w-2/3">
            <textarea class="uiframe_txt w-full" rows="4" v-model="formModel.remark" :disabled="!selectedId"></textarea>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Template06 — 목록 선택 시 우측 폼 바인딩, 폼 수정 시 행 반영.
 * 저장 API 연동 후 성공 콜백에서 retrieveGrid() 로 서버와 맞출 것.
 */
import AgGrid from '@/components/grid/AgGrid'
import * as XLSX from 'xlsx'
import { exportGridRowsToExcel } from '@/utils/excel'
import { collectGridRowsForSave } from '@/utils/gridSavePayload'
import { getTemplateProgramList, saveTemplateProgramList } from '@/api/web/templete/templatePrograms'

let _idSeq = 100

function nextTempId() {
  _idSeq += 1
  return `TMP-${_idSeq}`
}

export default {
  name: 'Template06GridFormSplit',
  components: { AgGrid },
  data() {
    return {
      searchData: { keyword: '' },
      selectedId: null,
      syncingFromGrid: false,
      formModel: {
        code: '',
        name: '',
        deptName: '',
        amount: 0,
        remark: ''
      },
      gridColumns: [],
      gridOption: {
        rowSelection: 'single',
        suppressRowClickSelection: false,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      }
    }
  },
  watch: {
    formModel: {
      deep: true,
      handler() {
        if (this.syncingFromGrid || !this.selectedId) return
        this.applyFormToGridRow()
      }
    }
  },
  mounted() {
    // 컬럼만 초기화; 그리드 데이터·선택은 onGridReady 에서 처리
    this.initGrid()
  },
  methods: {
    initGrid() {
      const cols = [
        { field: 'code', headerName: '코드', flex: 1 },
        { field: 'name', headerName: '이름', flex: 1.2 },
        { field: 'deptName', headerName: '부서', flex: 1 },
        {
          field: 'amount',
          headerName: '금액',
          flex: 1,
          valueFormatter: (p) => (p.value == null ? '' : Number(p.value).toLocaleString())
        },
        { field: 'remark', headerName: '비고', flex: 1.5 }
      ]
      this.gridColumns = cols
    },
    buildMockRows() {
      return [
        {
          id: 'M-001',
          code: 'EMP001',
          name: '김더미',
          deptName: '인사팀',
          amount: 5200000,
          remark: '더미 행 1'
        },
        {
          id: 'M-002',
          code: 'EMP002',
          name: '이샘플',
          deptName: '총무팀',
          amount: 4800000,
          remark: '더미 행 2'
        },
        {
          id: 'M-003',
          code: 'EMP003',
          name: '박예제',
          deptName: 'IT운영',
          amount: 6100000,
          remark: '더미 행 3'
        }
      ]
    },
    bindDummyRows() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      api.setRowData(this.buildMockRows())
    },
    onGridReady() {
      this.$nextTick(() => {
        this.bindDummyRows()
        const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
        if (api) {
          api.addEventListener('selectionChanged', this.onSelectionChanged)
        }
        const rows = this.buildMockRows()
        if (rows.length) {
          this.$nextTick(() => this.selectRowById(rows[0].id))
        }
      })
    },
    onSelectionChanged() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const nodes = api.getSelectedNodes()
      if (!nodes.length) {
        this.clearForm()
        return
      }
      const data = nodes[0].data
      this.syncingFromGrid = true
      this.selectedId = data.id
      this.formModel = {
        code: data.code || '',
        name: data.name || '',
        deptName: data.deptName || '',
        amount: data.amount != null ? data.amount : 0,
        remark: data.remark || ''
      }
      this.$nextTick(() => {
        this.syncingFromGrid = false
      })
    },
    clearForm() {
      this.syncingFromGrid = true
      this.selectedId = null
      this.formModel = {
        code: '',
        name: '',
        deptName: '',
        amount: 0,
        remark: ''
      }
      this.$nextTick(() => {
        this.syncingFromGrid = false
      })
    },
    selectRowById(id) {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      api.deselectAll()
      api.forEachNode((node) => {
        if (node.data && node.data.id === id) {
          node.setSelected(true, true)
        }
      })
    },
    applyFormToGridRow() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api || !this.selectedId) return
      api.forEachNode((node) => {
        if (!node.data || node.data.id !== this.selectedId) return
        const updated = {
          ...node.data,
          code: this.formModel.code,
          name: this.formModel.name,
          deptName: this.formModel.deptName,
          amount: this.formModel.amount,
          remark: this.formModel.remark
        }
        node.setData(updated)
      })
      api.refreshCells({ force: true })
    },
    addRow() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const id = nextTempId()
      const newRow = {
        id,
        code: '',
        name: '',
        deptName: '',
        amount: 0,
        remark: ''
      }
      api.applyTransaction({ add: [newRow] })
      this.$nextTick(() => {
        this.selectRowById(id)
      })
    },
    retrieveGrid() {
      const params = {
        keyword: this.searchData.keyword || ''
      }
      getTemplateProgramList('Template06GridFormSplit', params)
        .then((rows) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (!api) return
          if (Array.isArray(rows) && rows.length) {
            api.setRowData(rows)
            this.clearForm()
            this.$nextTick(() => {
              const first = rows[0]
              if (first && first.id) this.selectRowById(first.id)
            })
            return
          }
          this.bindDummyRows()
          this.$nextTick(() => {
            const first = this.buildMockRows()[0]
            if (first) this.selectRowById(first.id)
          })
        })
        .catch(() => {
          this.bindDummyRows()
          this.$nextTick(() => {
            const first = this.buildMockRows()[0]
            if (first) this.selectRowById(first.id)
          })
        })
    },
    /**
     * 저장: 폼에 수정 중인 내용을 먼저 그리드 행에 반영한 뒤, 그리드 전체 행을 API 파라미터로 전달
     */
    saveData() {
      this.applyFormToGridRow()
      const list = collectGridRowsForSave(this.$refs.mainGrid)
      /** glUnivMst 기준: 저장 시 searchData는 spread 없이 명시 키만 전달한다. */
      const searchData = {
        keyword: this.searchData.keyword || ''
      }
      const payload = { list, searchData }
      saveTemplateProgramList('Template06GridFormSplit', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template06] 저장 실패', err)
        })
    },
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'Template06_GridFormSplit.xlsx',
        sheetName: 'Template06',
        rowMapper: (row) => ({
          id: row.id || '',
          code: row.code || '',
          name: row.name || '',
          deptName: row.deptName || '',
          amount: row.amount != null ? row.amount : '',
          remark: row.remark || ''
        })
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
          const parsed = rows.map((row, idx) => ({
            id: row.id || row['ID'] || `UP-${Date.now()}-${idx}`,
            code: row.code || row['코드'] || '',
            name: row.name || row['이름'] || '',
            deptName: row.deptName || row['부서'] || '',
            amount: Number(row.amount || row['금액'] || 0),
            remark: row.remark || row['비고'] || ''
          }))
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(parsed)
          this.clearForm()
          if (parsed.length) {
            this.$nextTick(() => this.selectRowById(parsed[0].id))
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
